













(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
const { r6, fS, QN, QR, QX, QSet, QP, GR } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const TR = (v, m) => ({ v, m });
const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const rt = (f) => () => { for (let k = 0; k < 60; k++) { const q = f(); if (q) return q; } return null; };
const L12 = {}, T12 = {}, C12 = {};
const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 12); };
const fx = (t) => t;
const C12q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [12], q: fx(q.q), sol: fx(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: fx(g.ask), sol: fx(g.sol) })); return o; };

const HORS12 = /\bmatrices?\b|nombres? complexes?|\\equiv|\bcongru|\bmodulo\b|\bgraphe orienté|\bJass\b|\bjass\b/;
const ST12 = { profile: { system: "FR", grade: 12, track: "college" } };
const horsFR12 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST12, id, h); } catch (e) { return false; } };
const okId = (id, q) => !!q && !HORS12.test(String(q.q) + " " + String(q.sol || "")) && !horsFR12(id, q);
let CUR = null;
const FN12 = {};
const add = (id, lv, fns) => { (FN12[id] = FN12[id] || {})[lv] = fns; (L12[id] = L12[id] || {})[lv] = C12q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E12 = globalThis.__E12 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR || id, q)) return q; } return null; };
const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: fS(v) });
const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide: guide || [], traps: traps || [] });
const VS = (q, vals, sol, ctx, guide) => QSet(q, vals, sol, { ctx, guide: guide || [], traps: [] });
const VP = (q, vals, sol, ctx, guide, traps) => QP(q, vals, sol, { ctx, guide: guide || [], traps: traps || [] });
const choose = (q, opts, sol, ctx, guide) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), guide: guide || [], traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T12[id] = tech; C12[id] = comps; };


const limRefInf = () => { const a = pk([1, -1]) * ri(1, 5), k = pk([1, -1]) * ri(1, 9), sq = R.rand() < 0.4, right = R.rand() < 0.5;
const den = sq ? "(x" + sg(-a) + ")^2" : "x" + sg(-a), side = sq ? "" : ",\\; x " + (right ? "\\gt" : "\\lt") + " " + a;
const sDen = sq ? 1 : right ? 1 : -1, pos = k * sDen > 0;
const opts = [["\\(+\\infty\\)", pos, "Regarde le signe du dénominateur près de " + a + " (" + (sq ? "un carré est positif" : "x " + (right ? "&gt;" : "&lt;") + " " + a + ", donc x" + sg(-a) + (right ? " &gt; 0" : " &lt; 0")) + ") et celui de " + k + "."],
["\\(-\\infty\\)", !pos, "Regarde le signe du dénominateur près de " + a + " et celui de " + k + "."], ["\\(0\\)", false, "Le dénominateur tend vers 0 : le quotient ne tend pas vers 0, il devient très grand en valeur absolue."], ["\\(" + k + "\\)", false, "Le dénominateur ne tend pas vers 1 : il tend vers 0."]];
return choose("Que vaut " + M("\\lim_{x \\to " + a + side + "} \\frac{" + k + "}{" + den + "}") + " ?", opts,
"Le numérateur vaut " + M(k) + " et le dénominateur tend vers 0 en restant " + (sDen > 0 ? "positif" : "négatif") + " : la limite est " + M(pos ? "+\\infty" : "-\\infty") + ".", "reference-inf",
[GR("Le dénominateur tend vers 0 par valeurs positives (tape 1) ou négatives (tape −1) ?", sDen, sq ? "Un carré est positif." : (right ? "x &gt; " : "x &lt; ") + a + ", donc " + M("x" + sg(-a)) + (right ? " &gt; 0." : " &lt; 0."))]); };
const limRefSomme = () => { const a = pk([1, -1]) * ri(1, 9), b = pk([1, -1]) * ri(2, 9), t = ri(0, 2), B = Math.abs(b);
const eB = ["\\frac{" + B + "}{x}", B + "\\mathrm{e}^{-x}", "\\frac{" + B + "}{\\sqrt{x}}"][t], why = ["\\frac{1}{x}", "\\mathrm{e}^{-x}", "\\frac{1}{\\sqrt{x}}"][t];
return V("Calcule " + M("\\lim_{x \\to +\\infty} \\left(" + a + (b < 0 ? " - " : " + ") + eB + "\\right)") + ".", a,
M(why) + " tend vers 0 quand " + M("x \\to +\\infty") + ", donc " + M(eB) + " aussi : la limite est " + M(a) + ".", "reference-somme",
[GR("Vers quoi tend " + M(eB) + " ?", 0, M(why + " \\to 0") + ", donc " + M(eB + " \\to 0") + ".")], [TR(a + b, "Le second terme ne tend pas vers " + b + " : il tend vers 0."), TR(b, "C'est la constante " + a + " qui reste.")]); };


const limTaux = () => { const q = limTaux0(); return q ? Object.assign(q, { shownOk: true }) : q; };
const limTaux0 = () => { const t = ri(0, 2);
if (t === 0) { const k = pk([2, 3, 4, 5, -2, -3, 0.5]); return V("Calcule " + M("\\lim_{x \\to 0} \\frac{\\mathrm{e}^{" + (k === 0.5 ? "\\frac{x}{2}" : N(k) + "x") + "} - 1}{x}") + ".", k,
"On sait que " + M("\\lim_{X \\to 0} \\frac{\\mathrm{e}^{X} - 1}{X} = 1") + " (nombre dérivé de exp en 0). Avec " + M("X = " + (k === 0.5 ? "\\frac{x}{2}" : N(k) + "x")) + " : " + M("\\frac{\\mathrm{e}^{X} - 1}{x} = " + N(k) + " \\times \\frac{\\mathrm{e}^{X} - 1}{X} \\to " + N(k)) + ".", "taux-exp",
[GR("Que vaut " + M("\\lim_{X \\to 0} \\frac{\\mathrm{e}^{X} - 1}{X}") + " ?", 1, M("1") + " : c'est le nombre dérivé de exp en 0."), GR("Limite cherchée ?", k, M(N(k)) + ".")],
[TR(1, "Il faut faire apparaître X = " + N(k) + "x au dénominateur : on multiplie par " + N(k) + "."), TR(0, "Forme 0/0 : ce n'est pas 0, on reconnaît un taux d'accroissement."), TR(r6(1 / k), "On multiplie par " + N(k) + ", on ne divise pas.")]); }
if (t === 1) { const a = pk([2, 3, 4, 5, -2, -3]); return V("Calcule " + M("\\lim_{h \\to 0} \\frac{(" + N(a) + " + h)^2 - " + NP(a) + "^2}{h}") + ".", 2 * a,
M("(" + N(a) + " + h)^2 - " + NP(a) + "^2 = " + N(2 * a) + "h + h^2") + ", donc " + M("\\frac{" + N(2 * a) + "h + h^2}{h} = " + N(2 * a) + " + h \\to " + N(2 * a)) + " (c'est le nombre dérivé de " + M("x \\mapsto x^2") + " en " + M(N(a)) + ").", "taux-carre",
[GR("Après développement, coefficient de " + M("h") + " au numérateur ?", 2 * a, M(N(2 * a)) + "."), GR("Limite ?", 2 * a, M(N(2 * a)) + ".")],
[TR(a * a, "On cherche la limite du taux d'accroissement, pas la valeur de x² en " + N(a) + "."), TR(a, "La dérivée de x² est 2x."), TR(0, "Forme 0/0 : développe et simplifie par h.")]); }
const k = pk([2, 3, 4, 5]); return V("Calcule " + M("\\lim_{x \\to 0} \\frac{\\ln(1 + " + k + "x)}{x}") + ".", k,
"On sait que " + M("\\lim_{X \\to 0} \\frac{\\ln(1 + X)}{X} = 1") + " (nombre dérivé de ln en 1). Avec " + M("X = " + k + "x") + " : " + M("\\frac{\\ln(1 + " + k + "x)}{x} = " + k + " \\times \\frac{\\ln(1 + X)}{X} \\to " + k) + ".", "taux-ln",
[GR("Que vaut " + M("\\lim_{X \\to 0} \\frac{\\ln(1 + X)}{X}") + " ?", 1, M("1") + "."), GR("Limite cherchée ?", k, M(k) + ".")],
[TR(1, "Fais apparaître X = " + k + "x : on multiplie par " + k + "."), TR(0, "Forme 0/0 : on reconnaît un taux d'accroissement."), TR(r6(1 / k), "On multiplie par " + k + ", on ne divise pas.")]); };

const limComparaison = () => { let a, b, c, d; do { a = ri(2, 9); c = ri(2, 7); b = pk([1, -1]) * ri(2, 6); d = pk([1, -1]) * ri(1, 9); } while (a % c === 0 || c % a === 0 || Math.abs(b) === a);
const v = a / c, B = Math.abs(b), s = b < 0 ? " - " : " + ", t = (b < 0 ? "-" : "") + "\\frac{" + B + "\\cos x}{x}", f = "\\frac{" + a + "x" + s + B + "\\cos x}{" + c + "x" + sg(d) + "}";
return VF("Calcule " + M("\\lim_{x \\to +\\infty} " + f) + " (fraction acceptée).", v,
"Pour " + M("x > 0") + ", " + M("-1 \\le \\cos x \\le 1") + " donne " + M("-\\frac{" + B + "}{x} \\le " + t + " \\le \\frac{" + B + "}{x}") + " ; par encadrement (gendarmes), " + M(t + " \\to 0") + ". En divisant numérateur et dénominateur par " + M("x") + " : " + M("\\frac{" + a + s + "\\frac{" + B + "\\cos x}{x}}{" + c + (d < 0 ? " - " : " + ") + "\\frac{" + Math.abs(d) + "}{x}} \\to \\frac{" + a + "}{" + c + "}") + ".", "comparaison-cos",
[GR("Vers quoi tend " + M(t) + " quand " + M("x \\to +\\infty") + " ? (encadre " + M("\\cos x") + " entre −1 et 1)", 0, "Encadré entre " + M("-\\frac{" + B + "}{x}") + " et " + M("\\frac{" + B + "}{x}") + ", qui tendent vers 0 : il tend vers 0."),
GR("Limite du quotient ? (fraction acceptée)", v, M("\\frac{" + a + "}{" + c + "}") + ".")],
[TR((a + b) / c, "Le cosinus n'a pas de limite en +∞ : on ne le remplace pas par 1, on l'encadre."), TR((a - b) / c, "Le cosinus ne tend vers aucune valeur : encadre-le, le terme en cos x / x tend vers 0."), TR(c / a, "C'est le coefficient du numérateur sur celui du dénominateur, dans cet ordre.")]); };

const asParam = () => { let a, c, b, y0; do { a = pk([1, -1]) * ri(2, 6); c = pk([1, -1]) * ri(2, 6); b = pk([1, -1]) * ri(1, 9) * Math.abs(c); y0 = b / -c; } while (b === -a * c || !Number.isInteger(y0) || y0 === 0 || y0 === a || y0 === b || b === a);

return V("La fonction " + M("f(x) = \\frac{ax + b}{x + k}") + " a pour asymptotes les droites d'équations " + M("x = " + c) + " et " + M("y = " + a) + ", et sa courbe coupe l'axe des ordonnées au point " + M("(0\\,;\\," + y0 + ")") + ". Que vaut " + M("b") + " ?", b,
"Asymptote verticale " + M("x = " + c) + " : le dénominateur s'annule en " + c + ", donc " + M("k = " + -c) + ". Asymptote horizontale " + M("y = " + a) + " : en l'infini, " + M("f(x) \\to a") + ", donc " + M("a = " + a) + ". Enfin " + M("f(0) = \\frac{b}{" + -c + "} = " + y0) + ", donc " + M("b = " + b) + ".", "parametres-asymptotes",
[GR("Que vaut " + M("k") + " ? (le dénominateur s'annule en " + c + ")", -c, M(c + sg(-c) + " = 0") + ", donc " + M("k = " + -c) + "."), GR("Que vaut " + M("a") + " ? (limite de f en l'infini)", a, M("\\frac{ax + b}{x + k} \\to a") + ", donc " + M("a = " + a) + "."), GR("Que vaut " + M("b") + " ? (utilise " + M("f(0) = " + y0) + ")", b, M("\\frac{b}{" + -c + "} = " + y0) + ", " + M("b = " + b) + ".")],
[TR(y0, "C'est f(0) ; on cherche b, avec f(0) = b / k."), TR(y0 * c, "Le dénominateur vaut k = " + -c + " en 0, pas " + c + "."), TR(a, "a est le coefficient de x ; b est le terme constant.")]); };

const coutMoyen = () => { const [a, x0] = pk([[0.5, pk([4, 6, 8, 10])], [2, pk([3, 4, 5, 6])], [1, pk([5, 6, 7, 8, 9])]]), b = a * x0 * x0, c = ri(3, 12), m = 2 * a * x0 + c;
const C = N(a) + "x + " + c + " + \\frac{" + N(b) + "}{x}";
return V("Une entreprise fabrique " + M("x") + " centaines d'objets (" + M("1 \\le x \\le 20") + "). Le coût moyen d'un objet, en euros, vaut " + M("C_M(x) = " + C) + ". Quel est le coût moyen minimal, en euros ?", m,
M("C_M'(x) = " + N(a) + " - \\frac{" + N(b) + "}{x^2} = \\frac{" + N(a) + "x^2 - " + N(b) + "}{x^2}") + ", négative puis positive : elle s'annule en " + M("x = " + x0) + " (car " + M("x^2 = " + x0 * x0) + "). Minimum : " + M("C_M(" + x0 + ") = " + N(a * x0) + " + " + c + " + " + N(b / x0) + " = " + N(m)) + " €.", "cout-moyen",
[GR("Pour quelle valeur de " + M("x") + " la dérivée " + M("C_M'(x) = " + N(a) + " - \\frac{" + N(b) + "}{x^2}") + " s'annule-t-elle ?", x0, M(N(a) + "x^2 = " + N(b)) + ", " + M("x^2 = " + x0 * x0) + ", " + M("x = " + x0) + " (x > 0)."), GR("Que vaut " + M("C_M(" + x0 + ")") + " ?", m, M(N(a * x0) + " + " + c + " + " + N(b / x0) + " = " + N(m)) + ".")],
[TR(x0, "C'est la quantité qui rend le coût minimal ; la question demande le coût lui-même, " + M("C_M(" + x0 + ")") + "."), TR(a * x0 + c, "Tu as oublié le terme " + N(b) + "/x, qui vaut " + N(b / x0) + " en x = " + x0 + "."), TR(c, "Le terme constant n'est pas le minimum : calcule \\(C_M\\) au point où la dérivée s'annule.")]); };
own("suitelim", { 1: [old("suitelim", 1, ["quotient-puissance"]), old("suitelim", 1, ["quotient-affine"]), old("suitelim", 1, ["geo-limite"])],
2: [old("suitelim", 2, ["quotient-carre"]), old("suitelim", 2, ["balle"]), old("suitelim", 2, ["arith-geo"]), old("suitelim", 2, ["doses"])],
3: [old("suitelim", 3, ["croissance-comparee"]), old("suitelim", 3, ["seuil-limite"]), old("suitelim", 3, ["suite-auxiliaire"])] },
[["Limite d'une suite par opérations (quotients, termes dominants)", ["quotient-puissance", "quotient-affine", "quotient-carre"]], ["Limite d'une suite géométrique q^n", ["geo-limite", "balle", "doses"]], ["Suite arithmético-géométrique, suite auxiliaire", ["arith-geo", "suite-auxiliaire"]], ["Croissances comparées, seuil", ["croissance-comparee", "seuil-limite"]]],
["Limite d'une suite par opérations (quotients, termes dominants) ; Limite d'une suite géométrique q^n", "Limite d'une suite par opérations (quotients, termes dominants) ; Limite d'une suite géométrique q^n ; Suite arithmético-géométrique, suite auxiliaire", "Croissances comparées, seuil ; Suite arithmético-géométrique, suite auxiliaire"]);
own("recurrence", { 1: [old("recurrence", 1, ["heredite-somme-carres"]), old("recurrence", 1, ["heredite-geometrique"]), old("recurrence", 1, ["conjecture-formule"]), old("recurrence", 1, ["heredite-somme-impairs"]), old("recurrence", 1, ["heredite-somme-entiers"])],
2: [old("recurrence", 2, ["majorant-racine6"]), old("recurrence", 2, ["conjecture-arithmetico"]), old("recurrence", 2, ["majorant-racine10"]), old("recurrence", 2, ["majorant-racine8"]), old("recurrence", 2, ["majorant-affine"])],
3: [old("recurrence", 3, ["borne-minorant"]), old("recurrence", 3, ["borne-majorant"]), old("recurrence", 3, ["suite-auxiliaire"]), old("recurrence", 3, ["rang-initial-2n-n2"]), old("recurrence", 3, ["rang-initial-3n-n3"]), old("recurrence", 3, ["rang-initial-2n-n3"]), old("recurrence", 3, ["rang-initial-fact"])] },
[["Hérédité d'une formule (somme, terme général)", ["heredite-geometrique", "heredite-somme-carres", "heredite-somme-entiers", "heredite-somme-impairs"]], ["Conjecturer une formule à partir des premiers termes", ["conjecture-arithmetico", "conjecture-formule"]], ["Majorer, minorer une suite par récurrence", ["majorant-affine", "majorant-racine10", "majorant-racine6", "majorant-racine8", "borne-majorant", "borne-minorant"]], ["Rang initial, suite auxiliaire", ["rang-initial-2n-n2", "rang-initial-2n-n3", "rang-initial-3n-n3", "rang-initial-fact", "suite-auxiliaire"]]],
["Hérédité d'une formule (somme, terme général) ; Conjecturer une formule à partir des premiers termes", "Majorer, minorer une suite par récurrence ; Conjecturer une formule à partir des premiers termes", "Majorer, minorer une suite par récurrence ; Rang initial, suite auxiliaire"]);
own("limites", { 1: [old("limites", 1, ["lecture-gauche"]), old("limites", 1, ["lecture-droite"]), limRefInf, () => { const q = limRefSomme(); return q && Object.assign(q, { shownOk: true }); } ],
2: [old("limites", 2, ["deux-factorisations"]), rt(limTaux), old("limites", 2, ["factorisation"])],
3: [old("limites", 3, ["parametre"]), old("limites", 3, ["conjuguee"]), old("limites", 3, ["fractions-etagees"])] },
[["Lire une limite sur un graphique", ["lecture-gauche", "lecture-droite"]], ["Limites des fonctions de référence, opérations", ["reference-inf", "reference-somme"]], ["Lever une forme 0/0 en factorisant", ["deux-factorisations", "factorisation", "fractions-etagees"]], ["Limite d'un taux d'accroissement (nombre dérivé)", ["taux-exp", "taux-carre", "taux-ln"]], ["Lever une forme indéterminée par la quantité conjuguée", ["conjuguee"]], ["Limite avec paramètre", ["parametre"]]],
["Lire une limite sur un graphique ; Limites des fonctions de référence, opérations", "Lever une forme 0/0 en factorisant ; Limite d'un taux d'accroissement (nombre dérivé)", "Limite avec paramètre ; Lever une forme indéterminée par la quantité conjuguée ; Lever une forme 0/0 en factorisant"]);
own("limitinf", { 1: [old("limitinf", 1, ["degres-egaux"]), old("limitinf", 1, ["concentration"]), old("limitinf", 1, ["parachutiste"]), old("limitinf", 1, ["tableau-valeurs"]), old("limitinf", 1, ["abonnes"])],
2: [old("limitinf", 2, ["produit"]), old("limitinf", 2, ["carre"]), old("limitinf", 2, ["difference"])],
3: [old("limitinf", 3, ["parametre-infini"]), old("limitinf", 3, ["conjuguee-infini"]), limComparaison] },
[["Limite à l'infini : termes de plus haut degré", ["degres-egaux", "produit", "carre", "difference"]], ["Limite d'un modèle (concentration, vitesse, abonnés)", ["concentration", "parachutiste", "abonnes", "tableau-valeurs"]], ["Quantité conjuguée à l'infini", ["conjuguee-infini"]], ["Paramètre fixé par une limite", ["parametre-infini"]], ["Théorèmes de comparaison (encadrement)", ["comparaison-cos"]]],
["Limite à l'infini : termes de plus haut degré ; Limite d'un modèle (concentration, vitesse, abonnés)", "Limite à l'infini : termes de plus haut degré", "Paramètre fixé par une limite ; Quantité conjuguée à l'infini ; Théorèmes de comparaison (encadrement)"]);
own("asymptotes", { 1: [old("asymptotes", 1, ["horizontale"]), old("asymptotes", 1, ["verticale"]), old("asymptotes", 1, ["lecture-horizontale"]), old("asymptotes", 1, ["lecture-verticale"])],
2: [old("asymptotes", 2, ["centre"]), old("asymptotes", 2, ["trou"]), old("asymptotes", 2, ["deux-verticales"])],
3: [old("asymptotes", 3, ["une-seule-verticale"]), old("asymptotes", 3, ["croise"]), asParam] },
[["Asymptote horizontale", ["horizontale", "lecture-horizontale", "croise"]], ["Asymptote verticale", ["verticale", "lecture-verticale", "deux-verticales", "une-seule-verticale", "trou"]], ["Centre de symétrie, intersection des asymptotes", ["centre"]], ["Retrouver une fonction à partir de ses asymptotes", ["parametres-asymptotes"]]],
["Asymptote horizontale ; Asymptote verticale", "Centre de symétrie, intersection des asymptotes ; Asymptote verticale", "Asymptote verticale ; Asymptote horizontale ; Retrouver une fonction à partir de ses asymptotes"]);
own("continuite", { 1: [old("continuite", 1, ["affine-morceaux"]), old("continuite", 1, ["prolongement"]), old("continuite", 1, ["lecture-saut"]), old("continuite", 1, ["lecture-hauteur"])],
2: [old("continuite", 2, ["parametre-deux-cotes"]), old("continuite", 2, ["tarif-Go"]), old("continuite", 2, ["parabole-droite"]), old("continuite", 2, ["tarif-kWh"]), old("continuite", 2, ["tarif-km"]), old("continuite", 2, ["tarif-h"])],
3: [old("continuite", 3, ["trois-morceaux"]), old("continuite", 3, ["prolongement-racine"]), old("continuite", 3, ["parametre-carres"])] },
[["Continuité lue sur un graphique", ["lecture-saut", "lecture-hauteur"]], ["Fonction définie par morceaux : continuité en un point", ["affine-morceaux", "parabole-droite", "trois-morceaux"]], ["Paramètre qui rend la fonction continue (tarifs)", ["parametre-deux-cotes", "parametre-carres", "tarif-Go", "tarif-h", "tarif-kWh", "tarif-km"]], ["Prolongement par continuité", ["prolongement", "prolongement-racine"]]],
["Fonction définie par morceaux : continuité en un point ; Prolongement par continuité ; Continuité lue sur un graphique", "Paramètre qui rend la fonction continue (tarifs) ; Fonction définie par morceaux : continuité en un point", "Fonction définie par morceaux : continuité en un point ; Prolongement par continuité ; Paramètre qui rend la fonction continue (tarifs)"]);
own("tvi", { 1: [old("tvi", 1, ["entiers-atteints"]), old("tvi", 1, ["encadrement-cube"]), old("tvi", 1, ["dichotomie"])],
2: [old("tvi", 2, ["balayage"]), old("tvi", 2, ["tableau-limites"]), old("tvi", 2, ["encadrement-exp"])],
3: [old("tvi", 3, ["ln-x"]), old("tvi", 3, ["nb-cubique"]), old("tvi", 3, ["point-fixe"])] },
[["Théorème des valeurs intermédiaires : valeurs atteintes", ["entiers-atteints", "tableau-limites"]], ["Encadrer une solution (balayage, dichotomie)", ["encadrement-cube", "dichotomie", "balayage", "encadrement-exp"]], ["Nombre de solutions d'une équation f(x) = k", ["nb-cubique", "ln-x"]], ["Point fixe d'une suite récurrente", ["point-fixe"]]],
["Théorème des valeurs intermédiaires : valeurs atteintes ; Encadrer une solution (balayage, dichotomie)", "Encadrer une solution (balayage, dichotomie) ; Théorème des valeurs intermédiaires : valeurs atteintes", "Nombre de solutions d'une équation f(x) = k ; Point fixe d'une suite récurrente"]);
own("compo", { 1: [old("compo", 1, ["v27-compo-tab"]), gen("compo", 1, "compo-image"), old("compo", 1, ["v27-compo-temp"]), old("compo", 1, ["v27-compo-expr"])],
2: [old("compo", 2, ["compo-n3-0"]), old("compo", 2, ["compo-n2-0"]), old("compo", 2, ["v27-compo-ff"])],
3: [old("compo", 3, ["domaine-racine"]), old("compo", 3, ["domaine-composee"]), old("compo", 3, ["homographique-affine"])] },
[["Calculer une image par une composée", ["v27-compo-tab", "v27-compo-temp", "compo-image", "compo-n3-0"]], ["Expression d'une composée", ["v27-compo-expr", "compo-n2-0", "v27-compo-ff", "homographique-affine"]], ["Ensemble de définition d'une composée", ["domaine-racine", "domaine-composee"]]],
["Calculer une image par une composée ; Expression d'une composée", "Calculer une image par une composée ; Expression d'une composée", "Ensemble de définition d'une composée ; Expression d'une composée"]);
own("derivcomp", { 1: [old("derivcomp", 1, ["racine-affine"]), old("derivcomp", 1, ["trigo-sin"]), old("derivcomp", 1, ["puissance-affine"]), old("derivcomp", 1, ["trigo-cos"])],
2: [old("derivcomp", 2, ["racine-carre"]), old("derivcomp", 2, ["puissance-carre"]), old("derivcomp", 2, ["inverse-puissance"])],
3: [old("derivcomp", 3, ["racine-expression"]), old("derivcomp", 3, ["produit-composee"]), old("derivcomp", 3, ["grande-roue"]), old("derivcomp", 3, ["maree"])] },
[["Dériver √(u), uⁿ avec u affine", ["racine-affine", "puissance-affine"]], ["Dériver cos(u), sin(u)", ["trigo-sin", "trigo-cos", "grande-roue", "maree"]], ["Dériver √(u), uⁿ, 1/uⁿ dans le cas général", ["racine-carre", "puissance-carre", "inverse-puissance", "racine-expression"]], ["Produit et composée", ["produit-composee"]]],
["Dériver √(u), uⁿ avec u affine ; Dériver cos(u), sin(u)", "Dériver √(u), uⁿ, 1/uⁿ dans le cas général", "Dériver √(u), uⁿ, 1/uⁿ dans le cas général ; Produit et composée ; Dériver cos(u), sin(u)"]);
own("derivseconde", { 1: [old("derivseconde", 1, ["lecture-seconde"]), old("derivseconde", 1, ["valeur-seconde"]), old("derivseconde", 1, ["inflexion-cubique"])],
2: [old("derivseconde", 2, ["concave-cubique"]), old("derivseconde", 2, ["point-inflexion"]), old("derivseconde", 2, ["convexe-cubique"]), old("derivseconde", 2, ["inflexion-quartique"])],
3: [old("derivseconde", 3, ["inflexion-cloche"]), old("derivseconde", 3, ["tangente-inflexion"]), old("derivseconde", 3, ["parametre-inflexion"])] },
[["Lire, calculer une dérivée seconde", ["lecture-seconde", "valeur-seconde"]], ["Convexité, concavité", ["concave-cubique", "convexe-cubique", "inflexion-cloche"]], ["Point d'inflexion", ["inflexion-cubique", "point-inflexion", "inflexion-quartique", "parametre-inflexion"]], ["Tangente au point d'inflexion, position de la courbe", ["tangente-inflexion"]]],
["Lire, calculer une dérivée seconde ; Point d'inflexion", "Convexité, concavité ; Point d'inflexion", "Convexité, concavité ; Tangente au point d'inflexion, position de la courbe ; Point d'inflexion"]);
own("etudefct", { 1: [old("etudefct", 1, ["domaine"]), old("etudefct", 1, ["maximum-cubique"]), old("etudefct", 1, ["zeros-cubique"])],
2: [old("etudefct", 2, ["bicarree"]), old("etudefct", 2, ["rationnelle-bosse"]), old("etudefct", 2, ["x-plus-inverse"])],
3: [old("etudefct", 3, ["nombre-solutions"]), old("etudefct", 3, ["quartique-palier"]), coutMoyen] },
[["Ensemble de définition, racines", ["domaine", "zeros-cubique"]], ["Variations, extremums, optimisation", ["cout-moyen", "maximum-cubique", "bicarree", "rationnelle-bosse", "x-plus-inverse", "quartique-palier"]], ["Nombre de solutions de f(x) = k", ["nombre-solutions"]]],
["Ensemble de définition, racines ; Variations, extremums, optimisation", "Variations, extremums, optimisation", "Nombre de solutions de f(x) = k ; Variations, extremums, optimisation"]);
own("lnfr", { 1: [old("lnfr", 1, ["proprietes"]), old("lnfr", 1, ["ln-egal"]), old("lnfr", 1, ["exp-egal"])],
2: [old("lnfr", 2, ["puissance"]), old("lnfr", 2, ["ln-affine"]), old("lnfr", 2, ["seuil-abonnes"]), old("lnfr", 2, ["seuil-capital"]), old("lnfr", 2, ["seuil-population"])],
3: [old("lnfr", 3, ["changement-variable"]), old("lnfr", 3, ["domaine-equation"]), old("lnfr", 3, ["seuil-medicament"]), old("lnfr", 3, ["seuil-lac"]), old("lnfr", 3, ["seuil-voiture"])] },
[["Propriétés algébriques du logarithme", ["proprietes", "puissance"]], ["Équations ln(a) = ln(b), eˣ = k", ["ln-egal", "exp-egal", "ln-affine", "domaine-equation", "changement-variable"]], ["Seuil avec le logarithme", ["seuil-abonnes", "seuil-capital", "seuil-lac", "seuil-medicament", "seuil-population", "seuil-voiture"]]],
["Propriétés algébriques du logarithme ; Équations ln(a) = ln(b), eˣ = k", "Propriétés algébriques du logarithme ; Équations ln(a) = ln(b), eˣ = k ; Seuil avec le logarithme", "Équations ln(a) = ln(b), eˣ = k ; Seuil avec le logarithme"]);
own("lnexp", { 1: [old("lnexp", 1, ["derivee-ln"]), old("lnexp", 1, ["integrale-inverse"]), old("lnexp", 1, ["ln-puissance"]), old("lnexp", 1, ["exp-affine"]), old("lnexp", 1, ["derivee-exp"]), old("lnexp", 1, ["exp-simple"]), old("lnexp", 1, ["ln-affine"]), old("lnexp", 1, ["integrale-exp"])],
2: [old("lnexp", 2, ["produit-ln"]), old("lnexp", 2, ["produit-exp"]), old("lnexp", 2, ["ln-somme"]), old("lnexp", 2, ["ln-compose"]), old("lnexp", 1, ["ln-affine"]), old("lnexp", 2, ["exp-quadratique"]), old("lnexp", 2, ["exp-compose"]), old("lnexp", 2, ["produit-x2ln"])],
3: [old("lnexp", 3, ["minimum-ln"]), old("lnexp", 3, ["maximum-exp"]), old("lnexp", 3, ["tangente-ln"]), old("lnexp", 3, ["tangente-exp"]), old("lnexp", 3, ["ln-sur-x"]), old("lnexp", 3, ["u-prime-exp"]), old("lnexp", 3, ["u-prime-sur-u"])] },
[["Dériver ln, exp et leurs composées", ["derivee-ln", "derivee-exp", "ln-compose", "exp-compose", "exp-quadratique", "produit-ln", "produit-exp", "produit-x2ln"]], ["Équations et expressions avec ln et exp", ["ln-puissance", "exp-affine", "exp-simple", "ln-affine", "ln-somme"]], ["Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ", ["integrale-inverse", "integrale-exp", "u-prime-exp", "u-prime-sur-u"]], ["Extremum, tangente", ["minimum-ln", "maximum-exp", "tangente-ln", "tangente-exp", "ln-sur-x"]]],
["Dériver ln, exp et leurs composées ; Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ ; Équations et expressions avec ln et exp", "Dériver ln, exp et leurs composées ; Équations et expressions avec ln et exp", "Extremum, tangente ; Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ"]);
own("etudelnexp", { 1: [old("etudelnexp", 1, ["lim-ln-x"]), old("etudelnexp", 1, ["zero-ln"]), old("etudelnexp", 1, ["lim-exp-puissance"]), old("etudelnexp", 1, ["domaine-ln"])],
2: [old("etudelnexp", 2, ["min-affine-exp"]), old("etudelnexp", 2, ["max-ln-sur-x"]), old("etudelnexp", 2, ["min-xlnx"])],
3: [old("etudelnexp", 3, ["min-exp-param"]), old("etudelnexp", 3, ["zero-ln-quadratique"]), old("etudelnexp", 3, ["min-xn-ln"])] },
[["Limites avec ln et exp (croissances comparées)", ["lim-ln-x", "lim-exp-puissance"]], ["Ensemble de définition, racine avec ln", ["domaine-ln", "zero-ln", "zero-ln-quadratique"]], ["Extremum d'une fonction avec ln ou exp", ["min-affine-exp", "max-ln-sur-x", "min-xlnx", "min-exp-param", "min-xn-ln"]]],
["Limites avec ln et exp (croissances comparées) ; Ensemble de définition, racine avec ln", "Extremum d'une fonction avec ln ou exp", "Extremum d'une fonction avec ln ou exp ; Ensemble de définition, racine avec ln"]);
own("croissance", { 1: [old("croissance", 1, ["demi-vie-jours"]), old("croissance", 1, ["demi-vie-ans"]), old("croissance", 1, ["vitesse-bacteries"]), old("croissance", 1, ["vitesse-placement"]), old("croissance", 1, ["taux-doublement"]), old("croissance", 1, ["vitesse-ville"]), old("croissance", 1, ["doublement"]), old("croissance", 1, ["demi-vie-heures"])],
2: [old("croissance", 2, ["seuil"]), old("croissance", 2, ["carbone14"]), old("croissance", 2, ["taux-bactéries"]), old("croissance", 2, ["taux-levures"]), old("croissance", 2, ["taux-abonnés"]), old("croissance", 2, ["medicament-temps"])],
3: [old("croissance", 3, ["doublement-annuel"]), old("croissance", 3, ["limitee-valeur-ventes"]), old("croissance", 3, ["limitee-ventes"]), old("croissance", 3, ["taux-continu"]), old("croissance", 3, ["refroidissement-temperature"]), old("croissance", 3, ["limitee-rumeur"]), old("croissance", 3, ["refroidissement-temps"]), old("croissance", 3, ["limitee-valeur-mots"]), old("croissance", 3, ["limitee-valeur-rumeur"]), old("croissance", 3, ["limitee-mots"])] },
[["Demi-vie, temps de doublement", ["demi-vie-ans", "demi-vie-heures", "demi-vie-jours", "doublement", "taux-doublement", "doublement-annuel", "carbone14"]], ["Taux, vitesse de croissance d'un modèle exponentiel", ["vitesse-bacteries", "vitesse-placement", "vitesse-ville", "taux-abonnés", "taux-bactéries", "taux-continu", "taux-levures"]], ["Seuil dans un modèle", ["seuil", "medicament-temps", "refroidissement-temps"]], ["Croissance limitée, refroidissement", ["limitee-mots", "limitee-rumeur", "limitee-valeur-mots", "limitee-valeur-rumeur", "limitee-valeur-ventes", "limitee-ventes", "refroidissement-temperature"]]],
["Demi-vie, temps de doublement ; Taux, vitesse de croissance d'un modèle exponentiel", "Seuil dans un modèle ; Demi-vie, temps de doublement ; Taux, vitesse de croissance d'un modèle exponentiel", "Demi-vie, temps de doublement ; Croissance limitée, refroidissement ; Taux, vitesse de croissance d'un modèle exponentiel ; Seuil dans un modèle"]);
own("trigfr", { 1: [old("trigfr", 1, ["valeur"]), old("trigfr", 1, ["derivee"]), old("trigfr", 1, ["equation-sin"])],
2: [old("trigfr", 2, ["inequation-sin"]), old("trigfr", 2, ["derivee-compose-cos"]), old("trigfr", 2, ["periode-sin"]), old("trigfr", 2, ["periode-cos"]), old("trigfr", 2, ["inequation-cos"]), old("trigfr", 2, ["derivee-compose-sin"])],
3: [old("trigfr", 3, ["etude"]), old("trigfr", 3, ["nb-solutions-sin"]), old("trigfr", 3, ["nb-solutions-cos"]), old("trigfr", 3, ["limite"])] },
[["Valeurs, périodicité de sin et cos", ["valeur", "periode-sin", "periode-cos", "limite"]], ["Dériver sin, cos et leurs composées", ["derivee", "derivee-compose-cos", "derivee-compose-sin", "etude"]], ["Équations, inéquations trigonométriques", ["equation-sin", "inequation-sin", "inequation-cos", "nb-solutions-sin", "nb-solutions-cos"]]],
["Valeurs, périodicité de sin et cos ; Dériver sin, cos et leurs composées ; Équations, inéquations trigonométriques", "Équations, inéquations trigonométriques ; Dériver sin, cos et leurs composées ; Valeurs, périodicité de sin et cos", "Dériver sin, cos et leurs composées ; Équations, inéquations trigonométriques ; Valeurs, périodicité de sin et cos"]);
own("primitives", { 1: [old("primitives", 1, ["condition"]), old("primitives", 1, ["verifier"]), old("primitives", 1, ["polynome"])],
2: [old("primitives", 2, ["inverse-carre"]), old("primitives", 2, ["affine-puissance"]), old("primitives", 2, ["cosinus"])],
3: [old("primitives", 3, ["pente-donnee"]), old("primitives", 3, ["simplifier"]), old("primitives", 3, ["position-drone"]), old("primitives", 3, ["cout-marginal"]), old("primitives", 3, ["position-ascenseur"]), old("primitives", 3, ["position-chariot"])] },
[["Vérifier qu'une fonction est une primitive", ["verifier"]], ["Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme", ["polynome", "affine-puissance", "simplifier"]], ["Primitives de 1/x², de cos, de sin", ["inverse-carre", "cosinus"]], ["Primitive vérifiant une condition", ["condition", "pente-donnee"]], ["Position à partir de la vitesse, coût marginal", ["position-ascenseur", "position-chariot", "position-drone", "cout-marginal"]]],
["Primitive vérifiant une condition ; Vérifier qu'une fonction est une primitive ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme", "Primitives de 1/x², de cos, de sin ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme", "Primitive vérifiant une condition ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme ; Position à partir de la vitesse, coût marginal"]);
own("eqdiff", { 1: [old("eqdiff", 1, ["y-egal-ky"]), old("eqdiff", 1, ["verifier"]), old("eqdiff", 1, ["trouver-k"])],
2: [old("eqdiff", 2, ["equilibre"]), old("eqdiff", 2, ["ay-plus-f-donnee"]), old("eqdiff", 2, ["ay-plus-b"])],
3: [old("eqdiff", 3, ["chute"]), old("eqdiff", 3, ["ay-plus-f-affine"]), old("eqdiff", 3, ["refroidissement"]), old("eqdiff", 3, ["ay-plus-f-exp"])] },
[["Solutions de y' = ay", ["y-egal-ky", "trouver-k"]], ["Vérifier une solution", ["verifier"]], ["y' = ay + b : solution constante, solutions", ["equilibre", "ay-plus-b", "chute", "refroidissement"]], ["y' = ay + f : à partir d'une solution particulière", ["ay-plus-f-affine", "ay-plus-f-donnee", "ay-plus-f-exp"]]],
["Solutions de y' = ay ; Vérifier une solution", "y' = ay + b : solution constante, solutions ; y' = ay + f : à partir d'une solution particulière", "y' = ay + b : solution constante, solutions ; y' = ay + f : à partir d'une solution particulière"]);
own("integrale", { 1: [old("integrale", 1, ["aire-trapeze"]), old("integrale", 1, ["polynome"]), old("integrale", 1, ["chasles"]), old("integrale", 1, ["bornes-inversees"]), old("integrale", 1, ["linearite"]), old("integrale", 1, ["constante"])],
2: [old("integrale", 2, ["moyenne-temperature"]), old("integrale", 2, ["racine"]), old("integrale", 2, ["inverse-carre"]), old("integrale", 2, ["moyenne"]), old("integrale", 2, ["cosinus-constante"]), old("integrale", 2, ["sinus"]), old("integrale", 2, ["cosinus-2x"])],
3: [old("integrale", 3, ["freinage"]), old("integrale", 3, ["debit"]), old("integrale", 3, ["affine-puissance"]), old("integrale", 3, ["borne-quadratique"]), old("integrale", 3, ["borne-cube"])] },
[["Intégrale et aire (figures simples)", ["aire-trapeze", "constante"]], ["Calculer une intégrale avec une primitive", ["polynome", "racine", "inverse-carre", "cosinus-constante", "sinus", "cosinus-2x", "affine-puissance"]], ["Linéarité, Chasles, bornes", ["chasles", "bornes-inversees", "linearite", "borne-quadratique", "borne-cube"]], ["Valeur moyenne ; intégrale en contexte", ["moyenne", "moyenne-temperature", "freinage", "debit"]]],
["Intégrale et aire (figures simples) ; Calculer une intégrale avec une primitive ; Linéarité, Chasles, bornes", "Valeur moyenne ; intégrale en contexte ; Calculer une intégrale avec une primitive", "Valeur moyenne ; intégrale en contexte ; Calculer une intégrale avec une primitive ; Linéarité, Chasles, bornes"]);
own("aireint", { 1: [old("aireint", 1, ["sous-courbe"]), old("aireint", 1, ["droite-parabole"]), old("aireint", 1, ["parabole-axe"])],
2: [old("aireint", 2, ["changement-signe"]), old("aireint", 2, ["cubique-impaire"]), old("aireint", 2, ["deux-paraboles"]), old("aireint", 2, ["parabole-droite"])],
3: [old("aireint", 3, ["racine-droite"]), old("aireint", 3, ["parametre-borne"]), old("aireint", 3, ["corde"]), old("aireint", 3, ["parametre-droite"])] },
[["Aire sous une courbe", ["sous-courbe", "parabole-axe"]], ["Aire d'un domaine où la fonction change de signe", ["changement-signe", "cubique-impaire"]], ["Aire entre deux courbes", ["droite-parabole", "deux-paraboles", "parabole-droite", "racine-droite", "corde"]], ["Aire avec paramètre", ["parametre-borne", "parametre-droite"]]],
["Aire sous une courbe ; Aire entre deux courbes", "Aire d'un domaine où la fonction change de signe ; Aire entre deux courbes", "Aire entre deux courbes ; Aire avec paramètre"]);
own("intparties", { 1: [old("intparties", 1, ["primitive-x-exp"]), old("intparties", 1, ["x-exp"]), old("intparties", 1, ["ln-seul"])],
2: [old("intparties", 2, ["x-sin"]), old("intparties", 2, ["x-exp-neg"]), old("intparties", 2, ["affine-exp"]), old("intparties", 2, ["x-cos"])],
3: [old("intparties", 3, ["x2-exp"]), old("intparties", 3, ["xn-ln"]), old("intparties", 3, ["exp-sin"])] },
[["Primitive de x·eˣ, de ln", ["primitive-x-exp", "ln-seul"]], ["Une intégration par parties", ["x-exp", "x-sin", "x-cos", "x-exp-neg", "affine-exp", "xn-ln"]], ["Deux intégrations par parties", ["x2-exp", "exp-sin"]]],
["Primitive de x·eˣ, de ln ; Une intégration par parties", "Une intégration par parties", "Deux intégrations par parties ; Une intégration par parties"]);
own("intmaj", { 1: [old("intmaj", 1, ["encadrement-min"]), old("intmaj", 1, ["encadrement-max"]), old("intmaj", 1, ["monotone-rac9"]), old("intmaj", 1, ["monotone-rac16"]), old("intmaj", 1, ["valeur-moyenne"]), old("intmaj", 1, ["monotone-rac25"]), old("intmaj", 1, ["monotone-rac36"]), old("intmaj", 1, ["monotone-inverse"])],
2: [old("intmaj", 2, ["decroissante-max"]), old("intmaj", 2, ["comparer-ex2"]), old("intmaj", 2, ["comparer-inv"]), old("intmaj", 2, ["comparer-ex3"]), old("intmaj", 2, ["comparer-rac"]), old("intmaj", 2, ["majorer-exp-sin"]), old("intmaj", 2, ["decroissante-min"])],
3: [old("intmaj", 3, ["rectangles-gauche"]), old("intmaj", 3, ["rectangles-droite"]), old("intmaj", 3, ["majorant-xn-max"]), old("intmaj", 3, ["majorant-xn-min"]), old("intmaj", 3, ["seuil"])] },
[["Encadrer une intégrale par un encadrement de la fonction", ["encadrement-min", "encadrement-max", "monotone-inverse", "monotone-rac16", "monotone-rac25", "monotone-rac36", "monotone-rac9", "decroissante-max", "decroissante-min"]], ["Valeur moyenne", ["valeur-moyenne"]], ["Comparer deux intégrales (positivité)", ["comparer-ex2", "comparer-ex3", "comparer-inv", "comparer-rac", "majorer-exp-sin", "majorant-xn-max", "majorant-xn-min"]], ["Méthode des rectangles, seuil", ["rectangles-gauche", "rectangles-droite", "seuil"]]],
["Encadrer une intégrale par un encadrement de la fonction ; Valeur moyenne", "Encadrer une intégrale par un encadrement de la fonction ; Comparer deux intégrales (positivité)", "Méthode des rectangles, seuil ; Comparer deux intégrales (positivité)"]);
own("suiteint", { 1: [old("suiteint", 1, ["difference"]), old("suiteint", 1, ["puissance"]), old("suiteint", 1, ["exponentielle"])],
2: [old("suiteint", 2, ["somme-consecutifs"]), old("suiteint", 2, ["beta"]), old("suiteint", 2, ["ipp-recurrence"])],
3: [old("suiteint", 3, ["seuil-exp"]), old("suiteint", 3, ["limite-nIn-ex"]), old("suiteint", 3, ["limite-nIn-inv"]), old("suiteint", 3, ["wallis"]), old("suiteint", 3, ["limite-nIn-emx"])] },
[["Calculer les premiers termes", ["puissance", "exponentielle"]], ["Sens de variation par la différence", ["difference", "seuil-exp"]], ["Relation de récurrence (linéarité, parties)", ["somme-consecutifs", "beta", "ipp-recurrence", "wallis"]], ["Limite d'une suite d'intégrales", ["limite-nIn-emx", "limite-nIn-ex", "limite-nIn-inv"]]],
["Sens de variation par la différence ; Calculer les premiers termes", "Relation de récurrence (linéarité, parties)", "Sens de variation par la différence ; Limite d'une suite d'intégrales ; Relation de récurrence (linéarité, parties)"]);




const { GP, TP } = TRX;
const P3 = (A) => "(" + A.map(N).join(" \\,;\\, ") + ")", V3c = (u) => "\\begin{pmatrix} " + u.map(N).join(" \\\\ ") + " \\end{pmatrix}";
const dot3 = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], add3 = (A, u, t) => A.map((x, i) => x + t * u[i]);
const plE = (n, d) => { let o = ""; [[n[0], "x"], [n[1], "y"], [n[2], "z"], [d, ""]].forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), t = (a === 1 && v ? "" : N(a)) + v; o += o ? (c < 0 ? " - " : " + ") + t : (c < 0 ? "-" : "") + t; }); return o + " = 0"; };
const cmpT = (a, b, t) => (!b ? N(a) : (a ? N(a) + (b < 0 ? " - " : " + ") : b < 0 ? "-" : "") + (Math.abs(b) === 1 ? "" : N(Math.abs(b))) + t);
const parD = (A, u, t = "t") => "\\begin{cases} x = " + cmpT(A[0], u[0], t) + " \\\\ y = " + cmpT(A[1], u[1], t) + " \\\\ z = " + cmpT(A[2], u[2], t) + " \\end{cases}";
const NNORM = [[1, 2, 2, 3], [2, 1, 2, 3], [2, 2, 1, 3], [1, -2, 2, 3], [2, -1, -2, 3], [-2, 2, 1, 3], [2, 3, 6, 7], [3, -6, 2, 7], [6, 2, -3, 7], [2, -3, 6, 7], [1, 4, 8, 9], [4, -4, 7, 9], [8, 1, -4, 9]];
const rpt = () => [ri(-5, 5), ri(-5, 5), ri(-5, 5)];
const FT = (v) => { const f = fS(v); if (!f.includes("/")) return N(v); const [u, w] = f.replace("-", "").split("/"); return (v < 0 ? "-" : "") + "\\frac{" + u + "}{" + w + "}"; };

const hid = (v, arr) => Math.abs(v) < 2 || !Number.isInteger(v) || !arr.some((x) => Math.abs(x) === Math.abs(v));
const rvec = () => { let u; do { u = [ri(-4, 4), ri(-4, 4), ri(-4, 4)]; } while (u.filter((x) => x).length < 2); return u; };

const colin3 = (w, n) => w[0] * n[1] === w[1] * n[0] && w[1] * n[2] === w[2] * n[1] && w[0] * n[2] === w[2] * n[0];
const plNormalLu = () => { const n = rvec(), d = R.nz(-9, 9); if (n.some((x) => Math.abs(x) === Math.abs(d))) return null;
const k = pk([1, 2, -1, 3]), good = n.map((x) => k * x), wrong = [[n[0], n[1], d], [n[1], n[2], n[0]], n.map((x, i) => (i === 0 ? -x : x))];
if (wrong.some((w) => colin3(w, n) || w.every((x) => !x)) || new Set(wrong.map(String)).size < 3) return null;
const opts = sh([[M(V3c(good)), true], [M(V3c(wrong[0])), false, "Les coordonnées d'un vecteur normal sont les coefficients de x, y et z ; le terme constant n'en fait pas partie."], [M(V3c(wrong[1])), false, "Respecte l'ordre : coefficient de x, puis de y, puis de z."], [M(V3c(wrong[2])), false, "Attention au signe de chaque coefficient."]]);
return choose("Le plan " + M("\\mathcal{P}") + " a pour équation " + M(plE(n, d)) + ". Lequel de ces vecteurs est normal à " + M("\\mathcal{P}") + " ?", opts,
"Le plan d'équation " + M("ax + by + cz + d = 0") + " a pour vecteur normal " + M("\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}") + " : ici " + M(V3c(n)) + ". Tout vecteur colinéaire non nul convient" + (k === 1 ? "" : " : " + M(V3c(good) + " = " + N(k) + " \\times " + V3c(n))) + ".", "normal-lu",
[GR("Coefficient de " + M("z") + " dans l'équation (troisième coordonnée d'un vecteur normal) ?", n[2], M(N(n[2])) + ".")]); };

const plOrthoDroite = () => { const u = rvec(), B = rpt(), A = rpt(), d = -dot3(u, A); if (!d || Math.abs(d) > 40 || !hid(d, [...u, ...B, ...A])) return null;
return V("La droite " + M("\\Delta") + " a pour représentation paramétrique " + M(parD(B, u)) + " (" + M("t \\in \\mathbb{R}") + "). Le plan " + M("\\mathcal{P}") + " passe par " + M("A" + P3(A)) + " et est orthogonal à " + M("\\Delta") + ". Une équation de " + M("\\mathcal{P}") + " s'écrit " + M(plE(u, 0).replace(" = 0", "") + " + d = 0") + ". Que vaut " + M("d") + " ?", d,
"Un vecteur directeur de " + M("\\Delta") + " (coefficients de " + M("t") + ") est normal à " + M("\\mathcal{P}") + " : " + M("\\vec{n}" + V3c(u)) + ". " + M("A \\in \\mathcal{P}") + " : " + M(u.map((c, i) => NP(c) + " \\times " + NP(A[i])).join(" + ") + " + d = 0") + ", donc " + M("d = " + N(d)) + ".", "orthogonal-droite",
[GP("Vecteur directeur de " + M("\\Delta") + " (coefficients de t), réponds « a ; b ; c » ?", u, M(V3c(u)) + "."), GR(M(u.map((c, i) => NP(c) + " \\times " + NP(A[i])).join(" + ")) + " = ?", -d, M(N(-d)) + "."), GR(M("d") + " ?", d, M("d = " + N(d)) + ".")],
[TR(-d, "d est l'opposé de \\(a·x_A + b·y_A + c·z_A\\)."), TR(-dot3(u, B), "Le plan passe par A, pas par le point de la droite."), TR(dot3(u, A), "\\(a·x_A + b·y_A + c·z_A + d = 0\\) : d change de signe.")]); };

const plPerp = () => { const n1 = rvec(), j = ri(0, 2), oth = [0, 1, 2].filter((i) => i !== j); if (!n1[j]) return null;
const n2 = [0, 0, 0]; oth.forEach((i) => (n2[i] = R.nz(-4, 4))); const s = n1[oth[0]] * n2[oth[0]] + n1[oth[1]] * n2[oth[1]], m = -s / n1[j]; if (!Number.isInteger(m) || !m || Math.abs(m) > 12 || !s) return null; n2[j] = m;
const d1 = R.nz(-8, 8), d2 = R.nz(-8, 8), L = ["x", "y", "z"]; if (!hid(m, [...n1, ...oth.map((i) => n2[i]), d1, d2])) return null;
let e2 = ""; [0, 1, 2].forEach((i) => { const t = i === j ? "m" + L[i] : (Math.abs(n2[i]) === 1 ? "" : N(Math.abs(n2[i]))) + L[i]; e2 += i === j ? (e2 ? " + " : "") + t : e2 ? (n2[i] < 0 ? " - " : " + ") + t : (n2[i] < 0 ? "-" : "") + t; }); e2 += (d2 < 0 ? " - " : " + ") + N(Math.abs(d2)) + " = 0";
const n2t = "\\begin{pmatrix} " + [0, 1, 2].map((i) => (i === j ? "m" : N(n2[i]))).join(" \\\\ ") + " \\end{pmatrix}", cj = n1[j] === 1 ? " + m" : n1[j] === -1 ? " - m" : (n1[j] < 0 ? " - " : " + ") + N(Math.abs(n1[j])) + "m";
return V("Les plans " + M("\\mathcal{P}_1 : " + plE(n1, d1)) + " et " + M("\\mathcal{P}_2 : " + e2) + " sont perpendiculaires. Que vaut " + M("m") + " ?", m,
"Deux plans sont perpendiculaires quand leurs vecteurs normaux sont orthogonaux : " + M("\\vec{n_1}" + V3c(n1)) + ", " + M("\\vec{n_2}" + n2t) + ". " + M("\\vec{n_1} \\cdot \\vec{n_2} = " + N(s) + cj + " = 0") + ", donc " + M("m = " + N(m)) + ".", "plans-perpendiculaires",
[GR("Partie connue de " + M("\\vec{n_1} \\cdot \\vec{n_2}") + " (sans le terme en m) ?", s, M(N(s)) + "."), GR(M("m") + " ?", m, M("m = " + N(m)) + ".")],
[TR(-m, "Attention au signe : " + N(n1[j]) + "m = " + N(-s) + "."), TR(s, "Il reste à isoler m : le produit scalaire des vecteurs normaux doit être nul.")]); };

const plMediateur = () => { const A = rpt(), w = rvec().map((x) => 2 * x), B = add3(A, w, 1), I = add3(A, w, 0.5), d = -dot3(w, I); if (B.some((x) => Math.abs(x) > 9) || !d || !hid(d, [...A, ...B, ...w])) return null;
const ctx = pk([["", ""], ["Deux antennes sont placées en ", " (unités en km). Les points de l'espace à égale distance des deux antennes forment un plan. "]]);
return V((ctx[0] ? ctx[0] + M("A" + P3(A)) + " et " + M("B" + P3(B)) + ctx[1] : "Soient " + M("A" + P3(A)) + " et " + M("B" + P3(B)) + ". ") + "Le plan médiateur de " + M("[AB]") + " admet une équation de la forme " + M(plE(w, 0).replace(" = 0", "") + " + d = 0") + ". Que vaut " + M("d") + " ?", d,
"Le plan médiateur de " + M("[AB]") + " passe par le milieu " + M("I" + P3(I)) + " et a pour vecteur normal " + M("\\overrightarrow{AB}" + V3c(w)) + ". " + M("I") + " vérifie l'équation : " + M(w.map((c, i) => NP(c) + " \\times " + NP(I[i])).join(" + ") + " + d = 0") + ", donc " + M("d = " + N(d)) + ".", ctx[0] ? "mediateur-antennes" : "mediateur",
[GP("Coordonnées du milieu " + M("I") + " de " + M("[AB]") + " (« x ; y ; z ») ?", I, M(P3(I)) + "."), GR(M("d") + " ?", d, M("d = " + N(d)) + ".")],
[TR(-dot3(w, A), "Le plan médiateur passe par le milieu de [AB], pas par A."), TR(-dot3(w, B), "Le plan médiateur passe par le milieu de [AB], pas par B."), TR(-d, "d est l'opposé de \\(a·x_I + b·y_I + c·z_I\\).")]); };

const prSetup0 = () => { const [a, b, c, nn] = pk(NNORM), e = pk([1, -1]), p = sh([0, 1, 2]), n = p.map((i) => e * [a, b, c][i]), H = rpt(), t = pk([-2, -1, 1, 2]), A = add3(H, n, -t), d = -dot3(n, H);
if (A.some((x) => Math.abs(x) > 14) || !d) return null; return { n, nn, H, t, A, d }; };
const prS = () => { for (let k = 0; k < 80; k++) { const S = prSetup0(); if (S) return S; } return null; };
const prDonne = () => { const S = prS(); if (!S) return null; const { n, nn, H, t, A, d } = S, L = Math.abs(t) * nn; if (!hid(L, [...A, ...H, ...n, d])) return null;
return V("Le point " + M("H" + P3(H)) + " est le projeté orthogonal du point " + M("A" + P3(A)) + " sur le plan " + M("\\mathcal{P} : " + plE(n, d)) + ". Quelle est la distance du point " + M("A") + " au plan " + M("\\mathcal{P}") + " ?", L,
"La distance de " + M("A") + " au plan est la distance " + M("AH") + " (le projeté orthogonal est le point du plan le plus proche de A) : " + M("\\overrightarrow{AH}" + V3c(n.map((x) => t * x))) + ", " + M("AH = \\sqrt{" + n.map((x) => NP(t * x) + "^2").join(" + ") + "} = \\sqrt{" + L * L + "} = " + L) + ".", "projete-donne",
[GP("Coordonnées de " + M("\\overrightarrow{AH}") + " (« a ; b ; c ») ?", n.map((x) => t * x), M(V3c(n.map((x) => t * x))) + "."), GR(M("AH") + " ?", L, M(L) + ".")],
[TR(L * L, "N'oublie pas la racine carrée."), TR(Math.sqrt(dot3(A, A)), "C'est la distance OA ; on cherche AH."), TR(Math.abs(t * (n[0] + n[1] + n[2])), "La norme d'un vecteur est √(a² + b² + c²), pas la somme des coordonnées.")]); };
const prT = () => { const [a0, b0, c0] = pk(NNORM.filter((x) => x[3] === 3)), e = pk([1, -1]), p = sh([0, 1, 2]), n = p.map((i) => e * [a0, b0, c0][i]), nn = 3, A = rpt(), t = pk([-5, -4, -2, -1, 1, 2, 4, 5]) / 3, s = -9 * t, d = s - dot3(n, A);
if (!d || Math.abs(d) > 40) return null;
return VF("Soit le plan " + M("\\mathcal{P} : " + plE(n, d)) + " et le point " + M("A" + P3(A)) + ". La droite passant par " + M("A") + " et orthogonale à " + M("\\mathcal{P}") + " a pour représentation paramétrique " + M(parD(A, n)) + ". Pour quelle valeur de " + M("t") + " coupe-t-elle le plan " + M("\\mathcal{P}") + " ? (fraction acceptée)", t,
"On remplace " + M("x, y, z") + " dans l'équation de " + M("\\mathcal{P}") + " : " + M(N(s) + (nn * nn === 1 ? " + t" : " + " + nn * nn + "t") + " = 0") + " (car " + M(n.map((x) => NP(x) + "^2").join(" + ") + " = " + nn * nn) + "), donc " + M("t = " + FT(t)) + ".", "projete-t",
[GR("Coefficient de " + M("t") + " après remplacement (" + M("a^2 + b^2 + c^2") + ") ?", nn * nn, M(nn * nn) + "."), GR("Terme constant après remplacement (on remplace A dans le membre de gauche) ?", s, M(N(s)) + "."), GR(M("t") + " ?", t, M("t = " + FT(t)) + ".")],
[TR(-t, "Attention au signe : " + nn * nn + "t = " + N(-s) + "."), TR(r6(-s / nn), "Le coefficient de t est a² + b² + c² = " + nn * nn + ", pas la norme."), TR(-s, "Divise par le coefficient de t.")]); };
const prH = () => { const S = prS(); if (!S) return null; const { n, nn, H, t, A, d } = S, s = dot3(n, A) + d;
return VP("Détermine les coordonnées du projeté orthogonal " + M("H") + " du point " + M("A" + P3(A)) + " sur le plan " + M("\\mathcal{P} : " + plE(n, d)) + ". Réponds « x ; y ; z ».", H,
"La droite orthogonale à " + M("\\mathcal{P}") + " passant par " + M("A") + " est dirigée par " + M("\\vec{n}" + V3c(n)) + " : " + M(parD(A, n)) + ". Dans l'équation de " + M("\\mathcal{P}") + " : " + M(N(s) + " + " + nn * nn + "t = 0") + ", " + M("t = " + N(t)) + ", d'où " + M("H" + P3(H)) + ".", "projete-H",
[GP("Vecteur normal " + M("\\vec{n}") + " de " + M("\\mathcal{P}") + " (« a ; b ; c ») ?", n, M(V3c(n)) + "."), GR("Valeur de " + M("t") + " pour laquelle " + M("A + t\\vec{n}") + " est dans " + M("\\mathcal{P}") + " ?", t, M("t = " + N(t)) + "."), GP(M("H") + " (« x ; y ; z ») ?", H, M(P3(H)) + ".")],
[TP(add3(A, n, -t), "Le signe de t compte : vérifie que H est bien dans le plan."), TP(add3(A, n, 1), "t n'est pas forcément 1 : on le trouve en remplaçant dans l'équation du plan.")]); };
const prDist = () => { const S = prS(); if (!S) return null; const { n, nn, H, t, A, d } = S, s = dot3(n, A) + d, L = Math.abs(t) * nn; if (!hid(L, [...A, ...n, d])) return null;
const ctx = pk([["", "plan"], ["Un drone est au point " + M("A" + P3(A)) + " (unités en m) au-dessus d'une pente modélisée par le plan " + M("\\mathcal{P} : " + plE(n, d)) + ". ", "drone"], ["Une lampe est fixée au point " + M("A" + P3(A)) + " (unités en dm) face à un panneau incliné contenu dans le plan " + M("\\mathcal{P} : " + plE(n, d)) + ". ", "lampe"]]);
return V((ctx[0] || "Soit le point " + M("A" + P3(A)) + " et le plan " + M("\\mathcal{P} : " + plE(n, d)) + ". ") + "En passant par le projeté orthogonal " + M("H") + " de " + M("A") + " sur " + M("\\mathcal{P}") + ", calcule la distance " + (ctx[0] ? "entre " + M("A") + " et le plan" : "du point " + M("A") + " au plan " + M("\\mathcal{P}")) + ".", L,
"Droite orthogonale au plan passant par " + M("A") + " : " + M(parD(A, n)) + ". Dans l'équation : " + M(N(s) + " + " + nn * nn + "t = 0") + ", " + M("t = " + N(t)) + ", " + M("H" + P3(H)) + ". " + M("AH = |t| \\times \\|\\vec{n}\\| = " + Math.abs(t) + " \\times " + nn + " = " + L) + ".", "projete-distance-" + ctx[1],
[GR("Valeur de " + M("t") + " pour laquelle " + M("A + t\\vec{n}") + " est dans " + M("\\mathcal{P}") + " ?", t, M("t = " + N(t)) + "."), GP("Projeté " + M("H") + " (« x ; y ; z ») ?", H, M(P3(H)) + "."), GR("Distance " + M("AH") + " ?", L, M(L) + ".")],
[TR(L * L, "N'oublie pas la racine carrée : AH² = " + L * L + "."), TR(Math.abs(t), "La distance est |t| × ‖n‖, pas |t| seul."), TR(Math.abs(s), "Il faut d'abord trouver H (valeur de t), puis calculer AH.")]); };

const prTetra = () => { const S = prS(); if (!S) return null; const { n, nn, H, t, A, d } = S, L = Math.abs(t) * nn, B = 3 * ri(2, 8), V0 = (B * L) / 3, s = dot3(n, A) + d; if (!hid(V0, [...A, ...n, d, B])) return null;
return V("Le triangle " + M("BCD") + " est contenu dans le plan " + M("\\mathcal{P} : " + plE(n, d)) + " et a pour aire " + M(B) + ". On donne " + M("A" + P3(A)) + ". Calcule le volume du tétraèdre " + M("ABCD") + " (la hauteur issue de A est AH, avec H le projeté orthogonal de A sur " + M("\\mathcal{P}") + ").", V0,
"Droite passant par " + M("A") + " de vecteur directeur " + M("\\vec{n}" + V3c(n)) + " : dans l'équation de " + M("\\mathcal{P}") + ", " + M(N(s) + " + " + nn * nn + "t = 0") + ", " + M("t = " + N(t)) + ", " + M("H" + P3(H)) + ", " + M("AH = " + L) + ". " + M("V = \\frac{1}{3} \\times " + B + " \\times " + L + " = " + N(V0)) + ".", "tetraedre-projete",
[GR("Valeur de " + M("t") + " (projeté) ?", t, M("t = " + N(t)) + "."), GR("Hauteur " + M("AH") + " ?", L, M(L) + "."), GR("Volume ?", V0, M(N(V0)) + ".")],
[TR(B * L, "Volume d'un tétraèdre (pyramide) : aire de la base × hauteur ÷ 3."), TR((B * L) / 2, "On divise par 3, pas par 2."), TR((B * L * L) / 3, "La hauteur est AH = " + L + ", pas AH².")]); };


(function () { const DF = frDefis(12);
DF.PX("distances", () => { const S = prS(); if (!S) return null; const { n, nn, H, t, A, d } = S, s0 = dot3(n, A) + d, L = Math.abs(t) * nn;
const C = pk([["Une antenne est fixée au point " + M("A" + P3(A)) + " (unités en m) au-dessus d'un toit plat incliné contenu dans le plan " + M("\\mathcal{P} : " + plE(n, d)) + ".", "antenne", "longueur du plus court câble reliant A au toit (m)"],
["Dans un repère orthonormé, on donne le point " + M("A" + P3(A)) + " et le plan " + M("\\mathcal{P} : " + plE(n, d)) + ".", "repere", "rayon de la sphère de centre A tangente au plan " + M("\\mathcal{P}")],
["Une caméra est au point " + M("A" + P3(A)) + " (unités en m) face à un mur incliné contenu dans le plan " + M("\\mathcal{P} : " + plE(n, d)) + ".", "camera", "distance entre la caméra et le mur (m)"]]);
return DF.PB("projete-" + C[1], C[0] + " On note " + M("H") + " le projeté orthogonal de " + M("A") + " sur " + M("\\mathcal{P}") + ".",
[["a) Valeur de " + M("t") + " pour laquelle le point " + M("A + t\\vec{n}") + " est dans " + M("\\mathcal{P}") + " (" + M("\\vec{n}") + " vecteur normal lu sur l'équation)", t], ["b) Cote (z) du point " + M("H"), H[2]], ["c) " + C[2][0].toUpperCase() + C[2].slice(1), L]],
["La droite passant par A et orthogonale au plan a pour vecteur directeur un vecteur normal du plan : on remplace \\(x = x_A + a t\\), \\(y = y_A + b t\\), \\(z = z_A + c t\\) dans l'équation.", "La distance cherchée est AH = |t| × ‖n‖."],
"a) " + M("\\vec{n}" + V3c(n)) + " ; " + M(N(s0) + " + " + nn * nn + "t = 0") + ", " + M("t = " + N(t)) + ". b) " + M("H" + P3(H)) + ", cote " + M(N(H[2])) + ". c) " + M("AH = |t| \\times \\|\\vec{n}\\| = " + Math.abs(t) + " \\times " + nn + " = " + L) + ".");
});
})();
own("vect3d", { 1: [old("vect3d", 1, ["milieu"]), old("vect3d", 1, ["composantes"]), old("vect3d", 1, ["combinaison"])],
2: [old("vect3d", 2, ["parallelogramme"]), old("vect3d", 2, ["norme"]), old("vect3d", 2, ["chasles"])],
3: [old("vect3d", 3, ["norme-inconnue"]), old("vect3d", 3, ["centre-gravite"]), old("vect3d", 3, ["symetrique"])] },
[["Coordonnées d'un vecteur, d'un milieu", ["milieu", "composantes", "symetrique"]], ["Combinaison linéaire, relation de Chasles", ["combinaison", "chasles", "parallelogramme", "centre-gravite"]], ["Norme d'un vecteur", ["norme", "norme-inconnue"]]],
["Coordonnées d'un vecteur, d'un milieu ; Combinaison linéaire, relation de Chasles", "Combinaison linéaire, relation de Chasles ; Norme d'un vecteur", "Norme d'un vecteur ; Combinaison linéaire, relation de Chasles ; Coordonnées d'un vecteur, d'un milieu"]);
own("colin", { 1: [old("colin", 1, ["facteur"]), old("colin", 1, ["colin-m"]), old("colin", 1, ["alignes"])],
2: [old("colin", 2, ["decomposition"]), old("colin", 2, ["alignes-deux"]), old("colin", 2, ["coplanaires"])],
3: [old("colin", 3, ["laser"]), old("colin", 3, ["coplanaires-x"]), old("colin", 3, ["colin-parametre"])] },
[["Vecteurs colinéaires", ["facteur", "colin-m", "colin-parametre"]], ["Points alignés", ["alignes", "alignes-deux", "laser"]], ["Coplanarité, décomposition", ["decomposition", "coplanaires", "coplanaires-x"]]],
["Vecteurs colinéaires ; Points alignés", "Coplanarité, décomposition ; Points alignés", "Points alignés ; Coplanarité, décomposition ; Vecteurs colinéaires"]);
own("droite3d", { 1: [old("droite3d", 1, ["parametre"]), old("droite3d", 1, ["point-t"]), old("droite3d", 1, ["equation-AB"])],
2: [old("droite3d", 2, ["parallele"]), old("droite3d", 2, ["coordonnee-manquante"]), old("droite3d", 2, ["plan-coord"])],
3: [old("droite3d", 3, ["intersection"]), old("droite3d", 3, ["avion"]), old("droite3d", 3, ["parametre-direction"])] },
[["Représentation paramétrique d'une droite", ["parametre", "equation-AB", "parametre-direction"]], ["Point d'une droite (paramètre t)", ["point-t", "coordonnee-manquante", "avion"]], ["Droites parallèles, intersection avec un plan de coordonnées", ["parallele", "plan-coord", "intersection"]]],
["Représentation paramétrique d'une droite ; Point d'une droite (paramètre t)", "Droites parallèles, intersection avec un plan de coordonnées ; Point d'une droite (paramètre t)", "Droites parallèles, intersection avec un plan de coordonnées ; Point d'une droite (paramètre t) ; Représentation paramétrique d'une droite"]);
own("plans", { 1: [old("plans", 1, ["point-plan-m"]), rt(plNormalLu), old("plans", 1, ["trace-axe"])],
2: [old("plans", 2, ["trace-plan"]), old("plans", 2, ["parallele"]), rt(plOrthoDroite), rt(plPerp)],
3: [old("plans", 3, ["toit"]), rt(plMediateur), old("plans", 3, ["trois-points"])] },
[["Point d'un plan, vecteur normal", ["point-plan-m", "normal-lu"]], ["Traces d'un plan, plan parallèle ou perpendiculaire", ["trace-axe", "trace-plan", "parallele", "plans-perpendiculaires"]], ["Équation cartésienne d'un plan (point et vecteur normal)", ["toit", "orthogonal-droite", "mediateur", "mediateur-antennes", "trois-points"]]],
["Point d'un plan, vecteur normal ; Traces d'un plan, plan parallèle ou perpendiculaire", "Équation cartésienne d'un plan (point et vecteur normal) ; Traces d'un plan, plan parallèle ou perpendiculaire", "Équation cartésienne d'un plan (point et vecteur normal)"]);



const posOrthoM = () => { const n = rvec(), k = pk([2, -2, 3, -3, -1]), u = n.map((x) => k * x), nz = [0, 1, 2].filter((i) => n[i]);
if (nz.length < 2) return null; const j = pk(nz), i = pk(nz.filter((x) => x !== j)), m = u[j], B = rpt(), d = R.nz(-9, 9), L = ["x", "y", "z"];
if (!hid(m, [...n, d, ...B, ...u.filter((_, x) => x !== j)]) || Math.abs(m) > 16) return null;
const cm = (a) => (a ? N(a) + " + mt" : "mt"), rows = [0, 1, 2].map((x) => L[x] + " = " + (x === j ? cm(B[x]) : cmpT(B[x], u[x], "t")));
const ut = "\\begin{pmatrix} " + [0, 1, 2].map((x) => (x === j ? "m" : N(u[x]))).join(" \\\\ ") + " \\end{pmatrix}";
return V("La droite " + M("\\Delta") + " a pour représentation paramétrique " + M("\\begin{cases} " + rows.join(" \\\\ ") + " \\end{cases}") + " (" + M("t \\in \\mathbb{R}") + ") et le plan " + M("\\mathcal{P}") + " a pour équation " + M(plE(n, d)) + ". Pour quelle valeur de " + M("m") + " la droite " + M("\\Delta") + " est-elle orthogonale à " + M("\\mathcal{P}") + " ?", m,
M("\\Delta \\perp \\mathcal{P}") + " quand un vecteur directeur " + M("\\vec{u}" + ut) + " est colinéaire au vecteur normal " + M("\\vec{n}" + V3c(n)) + " : " + M("\\vec{u} = k\\,\\vec{n}") + ". La coordonnée en " + M(L[i]) + " donne " + M("k = \\frac{" + N(u[i]) + "}{" + N(n[i]) + "} = " + N(k)) + ", donc " + M("m = " + N(k) + " \\times " + NP(n[j]) + " = " + N(m)) + ".", "droite-orthogonale-m",
[GR("Coefficient " + M("k") + " tel que " + M("\\vec{u} = k\\,\\vec{n}") + " (lu sur la coordonnée en " + M(L[i]) + ") ?", k, M("k = " + N(k)) + "."), GR(M("m") + " ?", m, M("m = " + N(k) + " \\times " + NP(n[j]) + " = " + N(m)) + ".")],
[TR(n[j], "Il ne suffit pas de recopier la coordonnée de n : u = k·n, avec k = " + k + "."), TR(-m, "Attention au signe de k."), TR(n[j] ? -dot3(u.map((x, y) => (y === j ? 0 : x)), n) / n[j] : NaN, "Orthogonale au plan : u colinéaire à n, pas orthogonal à n (n · u = 0 donne une droite parallèle au plan).")]); };
if (typeof LESSON_FR_G !== "undefined") LESSON_FR_G.posrel = [{ g: [12], L: LFR("Positions relatives", "Se couper, être parallèles, être contenu, être orthogonaux.",
"Droite \\(\\Delta\\) de vecteur directeur \\(\\vec{u}\\) passant par \\(A\\), plan \\(\\mathcal{P}\\) de vecteur normal \\(\\vec{n}\\) : on remplace \\(x\\), \\(y\\), \\(z\\) de la représentation paramétrique dans l'équation du plan et on résout en \\(t\\). Si \\(\\vec{n} \\cdot \\vec{u} \\neq 0\\), la droite coupe le plan en un point ; si \\(\\vec{n} \\cdot \\vec{u} = 0\\), elle est parallèle au plan, et contenue dedans si \\(A\\) y est. Si \\(\\vec{u}\\) est colinéaire à \\(\\vec{n}\\), la droite est orthogonale au plan. Deux plans sont parallèles si leurs vecteurs normaux sont colinéaires ; sinon ils se coupent selon une droite.",
["\\(x = 1 + t\\), \\(y = 2t\\), \\(z = 3 - t\\) et \\(x + y + z - 7 = 0\\) : \\(4 + 2t = 7\\), \\(t = \\frac{3}{2}\\).", "\\(\\vec{u}\\begin{pmatrix} 2 \\\\ -4 \\\\ 6 \\end{pmatrix}\\) et \\(\\mathcal{P} : x - 2y + 3z + 1 = 0\\) : \\(\\vec{u} = 2\\,\\vec{n}\\), la droite est orthogonale au plan."],
"Parallèle au plan : \\(\\vec{u}\\) orthogonal à \\(\\vec{n}\\) ; orthogonale au plan : \\(\\vec{u}\\) colinéaire à \\(\\vec{n}\\).") }];
own("posrel", { 1: [old("posrel", 1, ["plans-paralleles"]), old("posrel", 1, ["droite-plan"]), old("posrel", 1, ["parallele-m"])],
2: [old("posrel", 2, ["deux-plans"]), old("posrel", 2, ["droite-contenue"]), old("posrel", 2, ["secantes-m"])],
3: [old("posrel", 3, ["ombre"]), old("posrel", 3, ["droite-AB-plan"]), rt(posOrthoM)] },
[["Plans parallèles ou sécants", ["plans-paralleles", "deux-plans"]], ["Droite et plan : intersection", ["droite-plan", "droite-AB-plan", "ombre"]], ["Parallélisme, orthogonalité, droite contenue, paramètre", ["parallele-m", "droite-contenue", "secantes-m", "droite-orthogonale-m"]]],
["Plans parallèles ou sécants ; Droite et plan : intersection ; Parallélisme, orthogonalité, droite contenue, paramètre", "Plans parallèles ou sécants ; Parallélisme, orthogonalité, droite contenue, paramètre", "Droite et plan : intersection ; Parallélisme, orthogonalité, droite contenue, paramètre"]);
own("pscal3d", { 1: [old("pscal3d", 1, ["calcul"]), old("pscal3d", 1, ["orthogonal-m"]), old("pscal3d", 1, ["angle"])],
2: [old("pscal3d", 2, ["rectangle-m"]), old("pscal3d", 2, ["angle-triangle"]), old("pscal3d", 2, ["projection-longueur"])],
3: [old("pscal3d", 3, ["pied-droite"]), old("pscal3d", 3, ["pave-arete"]), old("pscal3d", 3, ["projection-vecteur"]), old("pscal3d", 3, ["pave-base"]), old("pscal3d", 3, ["pave-face"])] },
[["Produit scalaire en coordonnées", ["calcul", "projection-longueur", "projection-vecteur"]], ["Orthogonalité", ["orthogonal-m", "rectangle-m", "pied-droite"]], ["Angles dans l'espace", ["angle", "angle-triangle"]], ["Produit scalaire dans un pavé", ["pave-arete", "pave-base", "pave-face"]]],
["Produit scalaire en coordonnées ; Orthogonalité ; Angles dans l'espace", "Orthogonalité ; Angles dans l'espace ; Produit scalaire en coordonnées", "Orthogonalité ; Produit scalaire dans un pavé ; Produit scalaire en coordonnées"]);
own("distances", { 1: [prDonne, old("distances", 1, ["aire-rectangle"]), prT],
2: [old("distances", 2, ["point-droite"]), old("distances", 2, ["aire-formule"]), prH],
3: [prTetra, prDist, old("distances", 3, ["cable"])] },
[["Projeté orthogonal d'un point sur un plan, distance", ["projete-donne", "projete-t", "projete-H", "projete-distance-plan", "projete-distance-drone", "projete-distance-lampe"]], ["Distance d'un point à une droite", ["point-droite", "cable"]], ["Aires et volumes", ["aire-rectangle", "aire-formule", "tetraedre-projete"]]],
["Projeté orthogonal d'un point sur un plan, distance ; Aires et volumes", "Projeté orthogonal d'un point sur un plan, distance ; Distance d'un point à une droite ; Aires et volumes", "Aires et volumes ; Projeté orthogonal d'un point sur un plan, distance ; Distance d'un point à une droite"]);
own("denombr", { 1: [old("denombr", 1, ["tenue"]), old("denombr", 1, ["pizza"]), old("denombr", 1, ["code"]), old("denombr", 1, ["glace"]), old("denombr", 1, ["cadenas"]), old("denombr", 1, ["trajet"]), old("denombr", 1, ["menu"])],
2: [old("denombr", 2, ["election"]), old("denombr", 2, ["file"]), old("denombr", 2, ["podium"]), old("denombr", 2, ["code-diff"]), old("denombr", 2, ["relais"]), old("denombr", 2, ["livres"])],
3: [old("denombr", 3, ["diagonales"]), old("denombr", 3, ["tournoi"]), old("denombr", 3, ["tournoi-ar"]), old("denombr", 3, ["complement"]), old("denombr", 3, ["poignees"])] },
[["Principe multiplicatif (listes, codes)", ["tenue", "pizza", "code", "glace", "cadenas", "trajet", "menu", "code-diff"]], ["Arrangements, permutations", ["election", "file", "podium", "relais", "livres"]], ["Combinaisons, complémentaire", ["diagonales", "tournoi", "tournoi-ar", "complement", "poignees"]]],
["Principe multiplicatif (listes, codes)", "Arrangements, permutations ; Principe multiplicatif (listes, codes)", "Combinaisons, complémentaire"]);
own("combi", { 1: [old("combi", 1, ["course"]), old("combi", 1, ["groupe-livres"]), old("combi", 1, ["podium"]), old("combi", 1, ["groupe-loto"]), old("combi", 1, ["bureau"]), old("combi", 1, ["etagere"]), old("combi", 1, ["tierce"]), old("combi", 1, ["photo"])],
2: [old("combi", 2, ["anagramme"]), old("combi", 2, ["puissance-qcm"]), old("combi", 2, ["combinaisons-pizza"]), old("combi", 2, ["puissance-code"]), old("combi", 2, ["combinaisons-mains"]), old("combi", 2, ["puissance-cadenas"]), old("combi", 2, ["combinaisons-deleg"])],
3: [old("combi", 3, ["comite-exact"]), old("combi", 3, ["poignees-inverse"]), old("combi", 3, ["cote-a-cote"]), old("combi", 3, ["au-moins-une"]), old("combi", 3, ["chiffres-distincts"])] },
[["Permutations, arrangements", ["course", "podium", "bureau", "etagere", "tierce", "photo", "anagramme", "cote-a-cote", "chiffres-distincts"]], ["Combinaisons", ["groupe-livres", "groupe-loto", "combinaisons-deleg", "combinaisons-mains", "combinaisons-pizza", "comite-exact", "poignees-inverse"]], ["k-uplets (puissances), au moins un", ["puissance-cadenas", "puissance-code", "puissance-qcm", "au-moins-une"]]],
["Permutations, arrangements ; Combinaisons", "Permutations, arrangements ; k-uplets (puissances), au moins un ; Combinaisons", "Combinaisons ; Permutations, arrangements ; k-uplets (puissances), au moins un"]);
own("binomiale", { 1: [old("binomiale", 1, ["esperance-lancers"]), old("binomiale", 1, ["esperance-graines"]), old("binomiale", 1, ["esperance-vols"]), old("binomiale", 1, ["au-moins-un-grele"]), old("binomiale", 1, ["au-moins-un-de"]), old("binomiale", 1, ["loi-germe"]), old("binomiale", 1, ["loi-touche"]), old("binomiale", 1, ["loi-réussit"]), old("binomiale", 1, ["au-moins-un-spam"]), old("binomiale", 1, ["esperance-questions"]), old("binom", 1, ["binomial-chemins"]), old("binom", 1, ["penalties-esperance"]), old("binom", 1, ["binomial-mains"]), old("binom", 1, ["controle-extreme"]), old("binom", 1, ["qcm-esperance"]), old("binom", 1, ["binomial-delegation"]), old("binom", 1, ["graines-esperance"]), old("binom", 1, ["penalties-extreme"]), old("binom", 1, ["vraifaux-extreme"]), old("binom", 1, ["vraifaux-esperance"]), old("binom", 1, ["qcm-extreme"]), old("binom", 1, ["graines-extreme"]), old("binom", 1, ["controle-esperance"])],
2: [old("binomiale", 2, ["au-plus-un"]), old("binomiale", 2, ["coefficient-buts"]), old("binomiale", 2, ["ecart-type"]), old("binomiale", 2, ["coefficient-réponses"]), old("binomiale", 2, ["coefficient-pile"]), old("binomiale", 2, ["au-moins-deux"]), old("binomiale", 2, ["variance"]), old("binom", 2, ["vraifaux-aumoins"]), old("binom", 2, ["controle-aumoins"]), old("binom", 2, ["controle-sigma"]), old("binom", 2, ["qcm-aumoins"]), old("binom", 2, ["qcm-pk"]), old("binom", 2, ["graines-pk"]), old("binom", 2, ["vraifaux-sigma"]), old("binom", 2, ["vraifaux-pk"]), old("binom", 2, ["penalties-aumoins"]), old("binom", 2, ["qcm-sigma"]), old("binom", 2, ["penalties-sigma"]), old("binom", 2, ["controle-pk"]), old("binom", 2, ["graines-sigma"]), old("binom", 2, ["penalties-pk"]), old("binom", 2, ["graines-aumoins"])],
3: [old("binomiale", 3, ["retrouver-p"]), old("binomiale", 3, ["taille-minimale"]), old("binomiale", 3, ["qcm-hasard"]), old("binomiale", 3, ["retrouver-n"]), old("binom", 3, ["qcm-auplus"]), old("binom", 3, ["grattage"]), old("binom", 3, ["graines-auplus"]), old("binom", 3, ["tennis"]), old("binom", 3, ["archer3"]), old("binom", 3, ["controle-auplus"]), old("binom", 3, ["serveur"]), old("binom", 3, ["flechettes"]), old("binom", 3, ["penalties-auplus"]), old("binom", 3, ["botanique"])] },
[["Reconnaître une loi binomiale, espérance", ["esperance-graines", "esperance-lancers", "esperance-questions", "esperance-vols", "loi-germe", "loi-réussit", "loi-touche", "controle-esperance", "graines-esperance", "penalties-esperance", "qcm-esperance", "vraifaux-esperance"]], ["P(X = k), coefficient binomial", ["coefficient-buts", "coefficient-pile", "coefficient-réponses", "binomial-chemins", "binomial-delegation", "binomial-mains", "controle-pk", "graines-pk", "penalties-pk", "qcm-pk", "vraifaux-pk", "controle-extreme", "graines-extreme", "penalties-extreme", "qcm-extreme", "vraifaux-extreme"]], ["Au moins, au plus", ["au-moins-deux", "au-moins-un-de", "au-moins-un-grele", "au-moins-un-spam", "au-plus-un", "controle-aumoins", "graines-aumoins", "penalties-aumoins", "qcm-aumoins", "vraifaux-aumoins", "controle-auplus", "graines-auplus", "penalties-auplus", "qcm-auplus", "grattage", "tennis", "archer3", "serveur", "flechettes", "botanique"]], ["Variance, écart type ; retrouver n ou p", ["variance", "ecart-type", "controle-sigma", "graines-sigma", "penalties-sigma", "qcm-sigma", "vraifaux-sigma", "retrouver-n", "retrouver-p", "taille-minimale", "qcm-hasard"]]],
["Reconnaître une loi binomiale, espérance ; Au moins, au plus ; P(X = k), coefficient binomial", "Au moins, au plus ; P(X = k), coefficient binomial ; Variance, écart type ; retrouver n ou p", "Variance, écart type ; retrouver n ou p ; Au moins, au plus"]);
own("sommeva", { 1: [old("sommeva", 1, ["moyenne-echantillon"]), old("sommeva", 1, ["esperance-somme"]), old("sommeva", 1, ["variance-somme"])],
2: [old("sommeva", 2, ["des-V"]), old("sommeva", 2, ["bernoulli-piece"]), old("sommeva", 2, ["bienayme"]), old("sommeva", 2, ["bernoulli-sondage"]), old("sommeva", 2, ["bernoulli-serveur"]), old("sommeva", 2, ["des-E"])],
3: [old("sommeva", 3, ["concentration-n"]), old("sommeva", 3, ["minoration"]), old("sommeva", 3, ["jeu-repete"])] },
[["Espérance et variance d'une somme", ["esperance-somme", "variance-somme", "des-V", "des-E"]], ["Moyenne d'un échantillon", ["moyenne-echantillon", "bernoulli-piece", "bernoulli-serveur", "bernoulli-sondage", "jeu-repete"]], ["Inégalité de Bienaymé-Tchebychev, concentration", ["bienayme", "concentration-n", "minoration"]]],
["Moyenne d'un échantillon ; Espérance et variance d'une somme", "Espérance et variance d'une somme ; Moyenne d'un échantillon ; Inégalité de Bienaymé-Tchebychev, concentration", "Inégalité de Bienaymé-Tchebychev, concentration ; Moyenne d'un échantillon"]);





const GX12 = TRX.GX;
const plus = (id, lv, fns, tech) => { const L = FN12[id] && FN12[id][lv]; if (!L) return; L.push(...fns); if (!tech) return;
const T = (T12[id] = T12[id] || []), g = T.find((x) => x[0] === tech[0]); if (g) tech[1].forEach((c) => g[1].includes(c) || g[1].push(c)); else T.push([tech[0], tech[1].slice()]);
if (C12[id] && typeof C12[id][lv - 1] === "string" && !C12[id][lv - 1].includes(tech[0])) C12[id][lv - 1] += " ; " + tech[0]; };
const opt = (ok, t, m) => [t, ok, m];
const PL = (v) => String(r6(v)).replace(".", ",");
const cf = (v, e) => (v === 1 ? e : v === -1 ? "-" + e : r6(v) + "*" + e);
const tabX = (xs, ys, f = "f(x)") => M("\\begin{array}{c|" + "c".repeat(xs.length) + "} x & " + xs.map(N).join(" & ") + " \\\\ \\hline " + f + " & " + ys.map(N).join(" & ") + " \\end{array}");

const tviQcm = () => { const a = ri(-3, 1), b = a + ri(2, 5), k = pk([0, 0, ri(-5, 5)]), same = R.rand() < 0.35, p = k - ri(1, 6), q = k + ri(1, 6), [fa, fb] = same ? (R.rand() < 0.5 ? [k + ri(1, 4), k + ri(1, 5)] : [k - ri(1, 4), k - ri(1, 5)]) : R.rand() < 0.5 ? [p, q] : [q, p];
const eq = "f(x) = " + N(k), opts = sh([opt(!same, "L'équation " + M(eq) + " admet au moins une solution dans " + M("[" + N(a) + " \\,;\\, " + N(b) + "]") + ".", "Les valeurs " + PL(fa) + " et " + PL(fb) + " sont du même côté de " + PL(k) + " : le théorème ne s'applique pas."),
opt(false, "L'équation " + M(eq) + " admet exactement une solution dans " + M("[" + N(a) + " \\,;\\, " + N(b) + "]") + ".", "Sans stricte monotonie, on ne sait pas s'il y a une seule solution."),
opt(false, "L'équation " + M(eq) + " n'a aucune solution dans " + M("[" + N(a) + " \\,;\\, " + N(b) + "]") + ".", same ? "Le théorème ne permet pas de conclure qu'il n'y en a pas : une courbe continue peut descendre puis remonter." : PL(k) + " est entre f(a) et f(b) : il y a au moins une solution."),
opt(same, "On ne peut pas conclure avec le théorème des valeurs intermédiaires.", "Ici " + PL(k) + " est compris entre f(a) et f(b) : le théorème s'applique.")]);
return choose("La fonction " + M("f") + " est continue sur " + M("[" + N(a) + " \\,;\\, " + N(b) + "]") + ", avec " + M("f(" + N(a) + ") = " + N(fa)) + " et " + M("f(" + N(b) + ") = " + N(fb)) + ". Que peut-on affirmer ?", opts,
same ? M(N(k)) + " n'est pas compris entre " + M(N(fa)) + " et " + M(N(fb)) + " : le théorème des valeurs intermédiaires ne dit rien (il peut y avoir des solutions ou non)." : "f est continue et " + M(N(k)) + " est compris entre " + M(N(fa)) + " et " + M(N(fb)) + " : d'après le théorème des valeurs intermédiaires, l'équation a au moins une solution (une seule si f est en plus strictement monotone).", same ? "tvi-qcm-rien" : "tvi-qcm-au-moins",
[GR(M(N(k)) + " est-il compris entre " + M("f(" + N(a) + ")") + " et " + M("f(" + N(b) + ")") + " ? Tape 1 pour oui, 2 pour non.", same ? 2 : 1, same ? "Non." : "Oui.")]); };
const tviFams = [[(x) => x ** 3 + x, "x^3 + x", [3, 4, 5, 6, 7, 9, 11]], [(x) => Math.exp(x) + x, "\\mathrm{e}^{x} + x", [2, 3, 4, 5, 6]], [(x) => x ** 3 + 2 * x, "x^3 + 2x", [4, 5, 7, 8, 10, 13]]];
const solveInc = (f, c) => { let lo = -5, hi = 5; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) < c) lo = m; else hi = m; } return (lo + hi) / 2; };
const tviTable = () => { const [f, tx, cs] = pk(tviFams), c = pk(cs), al = solveInc(f, c), m = Math.floor(al * 10 + 1e-9) / 10; if (Math.abs(al * 10 - Math.round(al * 10)) < 0.08) return null;
const x0 = r6(m - 0.1 * ri(1, 3)), xs = [0, 1, 2, 3, 4, 5].map((i) => r6(x0 + 0.1 * i)), ys = xs.map((x) => r6(Math.round((f(x) - c) * 100) / 100)); if (!xs.includes(r6(m)) || !xs.includes(r6(m + 0.1)) || ys.some((y) => y === 0)) return null;
return V("La fonction " + M("g(x) = " + tx + " - " + c) + " est continue et strictement croissante sur " + M("\\mathbb{R}") + " ; l'équation " + M("g(x) = 0") + " a une unique solution " + M("\\alpha") + ". La calculatrice donne (valeurs arrondies au centième) : " + tabX(xs, ys, "g(x)") + " On a " + M("m < \\alpha < m + 0{,}1") + ". Que vaut " + M("m") + " ?", r6(m),
M("g(" + N(r6(m)) + ") \\approx " + N(ys[xs.indexOf(r6(m))]) + " < 0") + " et " + M("g(" + N(r6(m + 0.1)) + ") \\approx " + N(ys[xs.indexOf(r6(m + 0.1))]) + " > 0") + " : g change de signe, donc " + M(N(r6(m)) + " < \\alpha < " + N(r6(m + 0.1))) + " (TVI, g strictement croissante).", "tvi-tableau",
[GR("Dernière valeur de " + M("x") + " du tableau où " + M("g(x) < 0") + " ?", r6(m), M(N(r6(m))) + ".")], [TR(r6(m + 0.1), "C'est la borne de droite : α est juste avant, là où g change de signe."), TR(r6(m - 0.1), "Regarde où g passe du négatif au positif.")]); };
const tviArr = () => { const [f, tx, cs] = pk(tviFams), c = pk(cs), al = solveInc(f, c), fr = Math.abs(al * 100 - Math.floor(al * 100) - 0.5); if (fr < 0.12) return null;
return VR("La fonction " + M("x \\mapsto " + tx) + " est continue et strictement croissante sur " + M("\\mathbb{R}") + ". L'équation " + M(tx + " = " + c) + " admet une unique solution " + M("\\alpha") + ". Par balayage ou dichotomie à la calculatrice, donne l'arrondi de " + M("\\alpha") + " au centième.", al, 0.01,
"Fonction continue strictement croissante qui passe d'une valeur inférieure à " + c + " à une valeur supérieure : une seule solution. Balayage au pas de 0,01 : " + M("\\alpha \\approx " + N(Math.round(al * 100) / 100)) + ".", "tvi-arrondi",
[GR("Entier " + M("n") + " tel que " + M("n < \\alpha < n + 1") + " ?", Math.floor(al), M(Math.floor(al)) + "."), GR("Valeur au dixième par défaut ?", Math.floor(al * 10) / 10, M(N(Math.floor(al * 10) / 10)) + ".")],
[TR(r6(Math.floor(al * 10) / 10), "Au centième : deux chiffres après la virgule.")]); };
plus("tvi", 1, [rt(tviQcm)], ["Conclure avec le théorème des valeurs intermédiaires (QCM)", ["tvi-qcm-au-moins", "tvi-qcm-rien"]]);
plus("tvi", 2, [rt(tviTable)], ["Encadrer une solution à l'aide d'un tableau de valeurs", ["tvi-tableau"]]);
plus("tvi", 3, [rt(tviArr)], ["Valeur approchée d'une solution (balayage, dichotomie)", ["tvi-arrondi"]]);

const convSigne = () => { const r = ri(-4, 4), a = pk([1, 2, 3, 6, -1, -2, -3, -6]), pos = a > 0, I1 = "[" + N(r) + " \\,;\\, +\\infty[", I2 = "]-\\infty \\,;\\, " + N(r) + "]";
return choose("Pour tout réel " + M("x") + ", " + M("f''(x) = " + (a === 1 ? "" : a === -1 ? "-" : N(a)) + "(x" + sg(-r) + ")") + ". Quel est le plus grand intervalle sur lequel " + M("f") + " est convexe ?", sh([opt(true, M(pos ? I1 : I2)), opt(false, M(pos ? I2 : I1), "f est convexe là où f'' est positive : regarde le signe de " + PL(a) + "."), opt(false, M("\\mathbb{R}"), "f'' change de signe en " + PL(r) + "."), opt(false, M(r ? "[" + N(-r) + " \\,;\\, +\\infty[" : "[1 \\,;\\, +\\infty["), "La convexité se lit sur le signe de f'' : cherche où elle s'annule.")]),
"f est convexe là où " + M("f'' \\geq 0") + " : " + M(N(a) + "(x" + sg(-r) + ") \\geq 0") + " pour " + M(pos ? "x \\geq " + N(r) : "x \\leq " + N(r)) + ". f'' change de signe en " + M(N(r)) + " : la courbe a un point d'inflexion d'abscisse " + M(N(r)) + ".", "convexite-signe",
[GR("Valeur de " + M("x") + " où " + M("f''") + " s'annule ?", r, M(N(r)) + ".")]); };
const convIneg = () => { const t = ri(0, 3), a = ri(2, 4);
const D = [["\\mathrm{e}^{x}", "convexe", "y = x + 1", "\\mathrm{e}^{x} \\geq x + 1", "\\mathrm{e}^{x} \\leq x + 1", "\\mathrm{e}^{x} \\geq x + 2", "tout réel " + M("x")],
["\\ln x", "concave", "y = x - 1", "\\ln x \\leq x - 1", "\\ln x \\geq x - 1", "\\ln x \\leq x - 2", "tout réel " + M("x > 0")],
["x^2", "convexe", "y = " + 2 * a + "x - " + a * a, "x^2 \\geq " + 2 * a + "x - " + a * a, "x^2 \\leq " + 2 * a + "x - " + a * a, "x^2 \\geq " + 2 * a + "x", "tout réel " + M("x")],
["\\sqrt{x}", "concave", "y = \\frac{x + 1}{2}", "\\sqrt{x} \\leq \\frac{x + 1}{2}", "\\sqrt{x} \\geq \\frac{x + 1}{2}", "\\sqrt{x} \\leq \\frac{x}{2}", "tout réel " + M("x \\geq 0")]][t], at = t === 2 ? a : t === 0 ? 0 : 1;
return choose("La fonction " + M("x \\mapsto " + D[0]) + " est " + D[1] + " ; sa tangente au point d'abscisse " + M(at) + " a pour équation " + M(D[2]) + ". Quelle inégalité est vraie pour " + D[6] + " ?", sh([opt(true, M(D[3])), opt(false, M(D[4]), "Une fonction " + D[1] + " a sa courbe " + (D[1] === "convexe" ? "au-dessus" : "au-dessous") + " de ses tangentes."), opt(false, M(D[5]), "C'est la tangente elle-même qui sert de minorant ou de majorant.")]),
"Une fonction convexe a sa courbe au-dessus de ses tangentes, une fonction concave au-dessous : " + M(D[3]) + " (égalité au point de contact).", "inegalite-convexite-" + ["exp", "ln", "carre", "racine"][t],
[GR("La courbe d'une fonction " + D[1] + " est-elle au-dessus (tape 1) ou au-dessous (tape 2) de ses tangentes ?", D[1] === "convexe" ? 1 : 2, D[1] === "convexe" ? "Au-dessus." : "Au-dessous.")]); };
plus("derivseconde", 1, [rt(convSigne)], ["Convexité et point d'inflexion à partir du signe de f''", ["convexite-signe"]]);
plus("derivseconde", 3, [rt(convIneg)], ["Inégalité de convexité (position par rapport à une tangente)", ["inegalite-convexite-exp", "inegalite-convexite-ln", "inegalite-convexite-carre", "inegalite-convexite-racine"]]);

const edQcm = () => { const k = pk([2, 3, -2, -3, 0.5, 4, -4]), C = pk([2, 3, 5, -1, 4]), kt = k === 0.5 ? "\\frac{x}{2}" : N(k) + "x";
return choose("Laquelle de ces fonctions est solution sur " + M("\\mathbb{R}") + " de l'équation différentielle " + M("y' = " + N(k) + "y") + " ?", sh([opt(true, M("x \\mapsto " + N(C) + "\\mathrm{e}^{" + kt + "}")),
opt(false, M("x \\mapsto " + N(k) + "\\mathrm{e}^{x}"), "Sa dérivée est elle-même, pas " + PL(k) + " fois elle-même."), opt(false, M("x \\mapsto \\mathrm{e}^{" + kt + "} + 1"), "Avec le « + 1 », k × y a un terme constant en trop que la dérivée n'a pas."), opt(false, M("x \\mapsto \\mathrm{e}^{" + (k === 0.5 ? "2x" : "\\frac{x}{" + N(k) + "}") + "}"), "Les solutions de y' = ky sont C × exp(kx) : le nombre k multiplie x, il ne le divise pas.")]),
"Les solutions de " + M("y' = ky") + " sont les fonctions " + M("x \\mapsto C\\mathrm{e}^{kx}") + ". Vérification : " + M("(" + N(C) + "\\mathrm{e}^{" + kt + "})' = " + N(k) + " \\times " + N(C) + "\\mathrm{e}^{" + kt + "}") + ".", "solution-qcm",
[GR("Pour " + M("y = C\\mathrm{e}^{kx}") + ", par quel nombre multiplie-t-on " + M("y") + " pour obtenir " + M("y'") + " ? (ici)", k, M("k = " + N(k)) + ".")]); };
const edConst = () => { const a = pk([2, 3, -2, -3, 0.5, -0.5, 4, -4]), c = pk([-3, -2, 2, 3, 4, 5]), b = r6(-a * c); if (!Number.isFinite(b) || b === 0) return null;
return VF("On considère l'équation différentielle " + M("y' = " + N(a) + "y" + sg(b)) + ". Quelle est la solution constante " + M("y = c") + " ? Donne " + M("c") + ".", c,
"Une fonction constante a une dérivée nulle : " + M("0 = " + N(a) + "c" + sg(b)) + ", donc " + M("c = -\\frac{b}{a} = " + N(c)) + ". Les solutions sont alors " + M("x \\mapsto C\\mathrm{e}^{" + N(a) + "x} " + (c < 0 ? "- " + N(-c) : "+ " + N(c))) + ".", "solution-constante",
[GR("Que vaut " + M("y'") + " si " + M("y") + " est constante ?", 0, "0."), GR(M("c") + " ?", c, M(N(c)) + ".")], [TR(-c, "0 = ac + b donne c = −b/a : attention au signe."), TR(b, "Il faut diviser par a.")]); };
plus("eqdiff", 1, [rt(edQcm)], ["Reconnaître une solution de y' = ay", ["solution-qcm"]]);
plus("eqdiff", 2, [rt(edConst)], ["Solution constante de y' = ay + b", ["solution-constante"]]);

const priQcm = () => { const a = pk([3, 6, 9, -3]), b = pk([2, 4, -2, -4, 6]), c = R.nz(-5, 5), K = R.nz(-7, 7);
const F = (A, B, C, k) => M(A + "x^3" + sg(B) + "x^2" + sg(C) + "x" + sg(k));
return choose("Laquelle de ces fonctions est une primitive sur " + M("\\mathbb{R}") + " de " + M("f(x) = " + N(a) + "x^2" + sg(b) + "x" + sg(c)) + " ?", sh([opt(true, F(N(a / 3), r6(b / 2), c, K)), opt(false, M(N(2 * a) + "x" + sg(b)), "C'est la dérivée de f, pas une primitive."), opt(false, F(N(a), b, c, K), "Il faut diviser par l'exposant augmenté : x² a pour primitive x³/3."), opt(false, F(N(a / 3), b, c, K), "x a pour primitive x²/2.")]),
"On vérifie que " + M("F' = f") + " : " + M("(" + N(a / 3) + "x^3)' = " + N(a) + "x^2") + ", " + M("(" + N(r6(b / 2)) + "x^2)' = " + N(b) + "x") + ", " + M("(" + N(c) + "x)' = " + N(c)) + " ; la constante " + M(N(K)) + " a une dérivée nulle.", "primitive-qcm",
[GR("Coefficient de " + M("x^3") + " dans une primitive ?", r6(a / 3), M(N(a)) + " ÷ 3 = " + M(N(r6(a / 3))) + ".")]); };
const priU = () => { const t = ri(0, 1), k = t === 0 ? pk([4, 6, 3, 5, -4]) : pk([2, 4, 6, -2, 3]), c = pk([1, 2, 3, 4, 5]);
if (t === 0) return QX("Donne une primitive " + M("F") + " de " + M("f(x) = " + N(k) + "x\\,\\mathrm{e}^{x^2}") + " sur " + M("\\mathbb{R}") + " (tape « exp(…) »).", cf(r6(k / 2), "exp(x^2)"), "On reconnaît " + M("u'\\mathrm{e}^{u}") + " avec " + M("u(x) = x^2") + ", " + M("u'(x) = 2x") + " : " + M("f(x) = " + N(r6(k / 2)) + " \\times 2x\\,\\mathrm{e}^{x^2}") + ", donc " + M("F(x) = " + N(r6(k / 2)) + "\\mathrm{e}^{x^2}") + " (à une constante près).",
{ ctx: "primitive-u-exp", guide: [GR("Par quel nombre multiplie-t-on " + M("u'(x) = 2x") + " pour obtenir " + M(N(k) + "x") + " ?", r6(k / 2), M(N(r6(k / 2))) + "."), GX12("Primitive ?", cf(r6(k / 2), "exp(x^2)"), M(N(r6(k / 2)) + "\\mathrm{e}^{x^2}") + ".")], traps: [{ e: cf(k, "exp(x^2)"), m: "La dérivée de e^(x²) est 2x e^(x²) : il faut diviser par 2." }, { e: cf(r6(k / 2), "x^2*exp(x^2)"), m: "On reconnaît u'e^u : une primitive est e^u, sans facteur x²." }] });
return QX("Donne une primitive " + M("F") + " de " + M("f(x) = \\frac{" + N(2 * k) + "x}{x^2 + " + c + "}") + " sur " + M("\\mathbb{R}") + " (tape « ln(…) »).", cf(k, "ln(x^2+" + c + ")"), "On reconnaît " + M("\\frac{u'}{u}") + " avec " + M("u(x) = x^2 + " + c + " > 0") + ", " + M("u'(x) = 2x") + " : " + M("f = " + N(k) + " \\times \\frac{u'}{u}") + ", donc " + M("F(x) = " + N(k) + "\\ln(x^2 + " + c + ")") + ".",
{ ctx: "primitive-u-ln", guide: [GR("Par quel nombre multiplie-t-on " + M("\\frac{2x}{x^2 + " + c + "}") + " pour obtenir f ?", k, M(N(k)) + "."), GX12("Primitive ?", cf(k, "ln(x^2+" + c + ")"), M(N(k) + "\\ln(x^2 + " + c + ")") + ".")], traps: [{ e: cf(2 * k, "ln(x^2+" + c + ")"), m: "f = " + PL(k) + " × u'/u : le facteur 2x est déjà dans u'." }] }); };
plus("primitives", 1, [rt(priQcm)], ["Reconnaître une primitive (dériver pour vérifier)", ["primitive-qcm"]]);
plus("primitives", 2, [rt(priU)], ["Primitives de u'e^u et u'/u", ["primitive-u-exp", "primitive-u-ln"]]);

const ippChoix = () => { const t = ri(0, 2), k = pk([2, 3, 4]);
const D = [["x\\,\\mathrm{e}^{" + k + "x}", "u(x) = x", "v'(x) = \\mathrm{e}^{" + k + "x}", "u(x) = \\mathrm{e}^{" + k + "x}", "v'(x) = x", "x-exp"], ["x\\ln x", "u(x) = \\ln x", "v'(x) = x", "u(x) = x", "v'(x) = \\ln x", "x-ln"], ["x\\cos(" + k + "x)", "u(x) = x", "v'(x) = \\cos(" + k + "x)", "u(x) = \\cos(" + k + "x)", "v'(x) = x", "x-cos"]][t];
return choose("On veut calculer " + M("\\int_1^2 " + D[0] + "\\,\\mathrm{d}x") + " par une intégration par parties " + M("\\int u v' = [uv] - \\int u'v") + ". Quel choix est adapté ?", sh([opt(true, M(D[1]) + " et " + M(D[2])), opt(false, M(D[3]) + " et " + M(D[4]), t === 1 ? "Il faudrait une primitive de ln x : on dérive plutôt ln x (sa dérivée 1/x simplifie)." : "On dérive x (il devient 1) : l'intégrale restante est plus simple."), opt(false, M("u(x) = " + D[0]) + " et " + M("v'(x) = 1"), "On ne gagne rien : u' serait plus compliquée que u.")]),
t === 1 ? "On dérive " + M("\\ln x") + " (" + M("u' = \\frac{1}{x}") + ") et on intègre " + M("x") + " (" + M("v = \\frac{x^2}{2}") + ") : il reste " + M("\\int \\frac{x}{2}\\,\\mathrm{d}x") + ", immédiate." : "On dérive " + M("x") + " (" + M("u' = 1") + ") et on intègre l'autre facteur : l'intégrale restante n'a plus de " + M("x") + " en facteur.", "choix-uv-" + D[5],
[GR("Avec le bon choix, que vaut " + M("u'(2)") + " ?", t === 1 ? 0.5 : 1, t === 1 ? M("u'(x) = \\frac{1}{x}") + ", " + M("u'(2) = \\frac{1}{2}") + "." : M("u'(x) = 1") + ".")]); };
plus("intparties", 1, [rt(ippChoix)], ["Choisir u et v' dans une intégration par parties", ["choix-uv-x-exp", "choix-uv-x-ln", "choix-uv-x-cos"]]);

const lnIneq = () => { const t = ri(0, 2), a = pk([2, 3, 4, 0.5, 5]), k = pk([2, 3, 5, 7]);
const D = [["\\ln x < " + N(a), "]0 \\,;\\, \\mathrm{e}^{" + N(a) + "}[", "]-\\infty \\,;\\, \\mathrm{e}^{" + N(a) + "}[", "]\\mathrm{e}^{" + N(a) + "} \\,;\\, +\\infty[", "]0 \\,;\\, " + N(a) + "[", "ln est définie et croissante sur ]0 ; +∞[ : x < e^a, et x > 0."],
["\\ln x \\geq " + N(a), "[\\mathrm{e}^{" + N(a) + "} \\,;\\, +\\infty[", "]0 \\,;\\, \\mathrm{e}^{" + N(a) + "}]", "[" + N(a) + " \\,;\\, +\\infty[", "]-\\infty \\,;\\, \\mathrm{e}^{" + N(a) + "}]", "ln est croissante : ln x ≥ a équivaut à x ≥ e^a."],
["\\mathrm{e}^{x} > " + k, "]\\ln " + k + " \\,;\\, +\\infty[", "]-\\infty \\,;\\, \\ln " + k + "[", "]\\mathrm{e}^{" + k + "} \\,;\\, +\\infty[", "]" + k + " \\,;\\, +\\infty[", "exp est croissante et ln est sa réciproque : x > ln " + k + "."]][t];
return choose("Quel est l'ensemble des solutions de l'inéquation " + M(D[0]) + " ?", sh([opt(true, M(D[1])), opt(false, M(D[2]), "Regarde l'ensemble de définition et le sens de variation."), opt(false, M(D[3]), "Les fonctions ln et exp sont croissantes : le sens de l'inégalité est conservé."), opt(false, M(D[4]), "On applique la fonction réciproque (exp ou ln) aux deux membres.")]), D[5], "ineq-" + ["ln-inf", "ln-sup", "exp-sup"][t],
[GR("La fonction " + M(t === 2 ? "\\ln" : "\\exp") + ", appliquée aux deux membres, conserve-t-elle l'ordre ? (1 oui, 2 non)", 1, "Oui, elle est strictement croissante.")]); };
plus("lnfr", 1, [rt(lnIneq)], ["Inéquations avec ln ou exp : fonctions strictement croissantes", ["ineq-ln-inf", "ineq-ln-sup", "ineq-exp-sup"]]);

const trigPar = () => { const k = pk([2, 3]), L = [["x\\sin x", 1], ["x\\cos x", 2], ["\\sin x\\cos x", 2], ["\\cos(" + k + "x) + x^2", 1], ["\\sin^2 x", 1], ["\\sin x + \\cos x", 3], ["x + \\cos x", 3], ["\\frac{\\sin x}{x}", 1], ["x^3 - \\sin x", 2]], [f, p] = pk(L), lab = ["paire", "impaire", "ni paire ni impaire"];
return choose("La fonction " + M("f(x) = " + f) + " (définie sur " + M(f.includes("frac") ? "\\mathbb{R}^*" : "\\mathbb{R}") + ") est :", [opt(p === 1, "paire", "Calcule f(−x) avec cos(−x) = cos x et sin(−x) = −sin x."), opt(p === 2, "impaire", "Calcule f(−x) avec cos(−x) = cos x et sin(−x) = −sin x."), opt(p === 3, "ni paire ni impaire", "Compare f(−x) avec f(x) et avec −f(x).")],
M("\\cos(-x) = \\cos x") + ", " + M("\\sin(-x) = -\\sin x") + " : " + (p === 1 ? M("f(-x) = f(x)") + ", f est paire (courbe symétrique par rapport à l'axe des ordonnées)." : p === 2 ? M("f(-x) = -f(x)") + ", f est impaire (courbe symétrique par rapport à l'origine)." : M("f(-x)") + " n'est égal ni à " + M("f(x)") + " ni à " + M("-f(x)") + " : " + M("f(0) = 1 \\neq 0") + ", donc f n'est pas impaire, et " + M("f\\left(-\\frac{\\pi}{2}\\right) \\neq f\\left(\\frac{\\pi}{2}\\right)") + ", donc f n'est pas paire.") + (p === 3 ? " Elle n'est ni paire ni impaire." : " Elle est " + lab[p - 1] + "."), "parite-" + ["paire", "impaire", "ni"][p - 1]); };
plus("trigfr", 1, [rt(trigPar)], ["Parité d'une fonction trigonométrique", ["parite-paire", "parite-impaire", "parite-ni"]]);



const agLim = () => { const [a, as] = pk([[0.5, "0{,}5"], [0.2, "0{,}2"], [0.8, "0{,}8"], [0.25, "0{,}25"], [0.75, "0{,}75"], [0.6, "0{,}6"]]), l = pk([1, -1]) * ri(2, 12), b = r6(l * (1 - a));
if (!Number.isInteger(b * 10) || Math.abs(b) < 1 || l === b) return null; const u0 = l + pk([-1, 1]) * ri(2, 6); if (u0 === 0 || Math.abs(u0) === Math.abs(l)) return null;
return Object.assign(V("La suite " + M("(u_n)") + " est définie par " + M("u_0 = " + N(u0)) + " et, pour tout entier naturel " + M("n") + ", " + M("u_{n+1} = " + as + "\\,u_n " + (b < 0 ? "- " + N(-b) : "+ " + N(b))) + ". On admet qu'elle converge vers un réel " + M("\\ell") + ". Que vaut " + M("\\ell") + " ?", l,
"Si " + M("u_n \\to \\ell") + ", alors " + M("u_{n+1} \\to \\ell") + " aussi, et la relation donne " + M("\\ell = " + as + "\\,\\ell " + (b < 0 ? "- " + N(-b) : "+ " + N(b))) + ", soit " + M(N(r6(1 - a)) + "\\,\\ell = " + N(b)) + ", donc " + M("\\ell = " + N(l)) + ".", "point-fixe-ag",
[GR("Équation vérifiée par " + M("\\ell") + " : " + M("\\ell = " + as + "\\,\\ell " + (b < 0 ? "- " + N(-b) : "+ " + N(b))) + ". Que vaut " + M("(1 - " + as + ")\\,\\ell") + " ?", b, M(N(b)) + "."), GR(M("\\ell") + " ?", l, M(N(l)) + ".")],
[{ e: u0, m: "La limite ne dépend pas du premier terme : on résout ℓ = aℓ + b." }, { e: b, m: "On divise encore par 1 − a." }]), { shownOk: true }); };
const monoQcm = () => { const t = ri(0, 2), m = pk([1, -1]) * ri(2, 9);
const D = [["croissante et majorée par " + M(N(m)), 1], ["décroissante et minorée par " + M(N(m)), 2], ["croissante et non majorée", 3]][t];
const O = [opt(t === 0, "Elle converge vers une limite " + M("\\ell \\leqslant " + N(m)) + ".", t === 1 ? "Décroissante minorée : la limite est supérieure ou égale au minorant." : "Une suite non majorée ne peut pas converger."),
opt(t === 1, "Elle converge vers une limite " + M("\\ell \\geqslant " + N(m)) + ".", t === 0 ? "Croissante majorée : la limite est inférieure ou égale au majorant." : "Une suite non majorée ne peut pas converger."),
opt(t === 2, "Elle tend vers " + M("+\\infty") + ".", t === 2 ? "" : "Une suite monotone et bornée de ce côté converge (théorème de convergence monotone)."),
opt(false, "Elle converge forcément vers " + M(t === 2 ? "0" : N(m)) + ".", t === 2 ? "Croissante non majorée : elle dépasse tout réel." : "Le majorant (ou minorant) n'est pas forcément la limite : il y en a une infinité.")];
return choose("Une suite " + M("(u_n)") + " est " + D[0] + ". Que peut-on affirmer ?", sh(O),
t === 2 ? "Une suite croissante non majorée tend vers " + M("+\\infty") + "." : "Théorème de convergence monotone : une suite " + (t === 0 ? "croissante majorée" : "décroissante minorée") + " converge, et sa limite est " + (t === 0 ? "inférieure" : "supérieure") + " ou égale à tout " + (t === 0 ? "majorant" : "minorant") + " (mais pas forcément égale).",
["convergence-monotone-maj", "convergence-monotone-min", "croissante-non-majoree"][t],
[GR("La suite est-elle " + (t === 1 ? "minorée" : "majorée") + " ? Tape 1 pour oui, 2 pour non.", t === 2 ? 2 : 1, t === 2 ? "Non." : "Oui.")]); };
plus("suitelim", 1, [rt(agLim), rt(monoQcm)], ["Limite d'une suite arithmético-géométrique ; théorème de convergence monotone", ["point-fixe-ag", "convergence-monotone-maj", "convergence-monotone-min", "croissante-non-majoree"]]);

const linVA = () => { const t = ri(0, 2), a = pk([2, 3, 4, 5, -2, -3]), b = pk([1, -1]) * ri(2, 15), E = pk([1, -1]) * ri(2, 12), Vx = ri(2, 9), sx = ri(2, 6);
const C = pk([["le gain (en euros) d'un joueur à un jeu de hasard", "Y = " + a + "X " + (b < 0 ? "- " + -b : "+ " + b)], ["le nombre de points marqués à un quiz", "Y = " + a + "X " + (b < 0 ? "- " + -b : "+ " + b)], ["la température relevée (en °C) par un capteur", "Y = " + a + "X " + (b < 0 ? "- " + -b : "+ " + b)]]);
if (t === 0) return V("Une variable aléatoire " + M("X") + " modélise " + C[0] + ", avec " + M("E(X) = " + N(E)) + ". On pose " + M(C[1]) + ". Calcule " + M("E(Y)") + ".", a * E + b,
"Linéarité de l'espérance : " + M("E(aX + b) = aE(X) + b = " + a + " \\times " + (E < 0 ? "(" + E + ")" : E) + " " + (b < 0 ? "- " + -b : "+ " + b) + " = " + N(a * E + b)) + ".", "lineaire-esperance",
[GR(M("a \\times E(X)") + " ?", a * E, M(N(a * E)) + "."), GR(M("E(Y)") + " ?", a * E + b, M(N(a * E + b)) + ".")], [{ e: a * E, m: "N'oublie pas d'ajouter b." }, { e: E + b, m: "L'espérance est aussi multipliée par a." }]);
if (t === 1) return V("Une variable aléatoire " + M("X") + " modélise " + C[0] + ", avec " + M("V(X) = " + Vx) + ". On pose " + M(C[1]) + ". Calcule " + M("V(Y)") + ".", a * a * Vx,
M("V(aX + b) = a^2 V(X)") + " : ajouter une constante ne change pas la dispersion. " + M("V(Y) = " + (a < 0 ? "(" + a + ")" : a) + "^2 \\times " + Vx + " = " + N(a * a * Vx)) + ".", "lineaire-variance",
[GR("Effet de " + M(String(b)) + " sur la variance ? Tape 0 si aucun.", 0, "Aucun."), GR(M("a^2") + " ?", a * a, M(String(a * a)) + "."), GR(M("V(Y)") + " ?", a * a * Vx, M(N(a * a * Vx)) + ".")],
[{ e: a * Vx, m: "La variance est multipliée par a², pas par a." }, { e: a * a * Vx + b, m: "Ajouter b ne change pas la variance." }, { e: a * Vx + b, m: "V(aX + b) = a²V(X)." }]);
return V("Une variable aléatoire " + M("X") + " modélise " + C[0] + ", avec un écart-type " + M("\\sigma(X) = " + sx) + ". On pose " + M(C[1]) + ". Calcule " + M("\\sigma(Y)") + ".", Math.abs(a) * sx,
M("\\sigma(aX + b) = |a|\\,\\sigma(X)") + " (racine de " + M("a^2V(X)") + ") : " + M("\\sigma(Y) = " + Math.abs(a) + " \\times " + sx + " = " + Math.abs(a) * sx) + ".", "lineaire-ecart-type",
[GR("Valeur absolue de " + M("a") + " ?", Math.abs(a), M(String(Math.abs(a))) + "."), GR(M("\\sigma(Y)") + " ?", Math.abs(a) * sx, M(String(Math.abs(a) * sx)) + ".")],
[{ e: a * a * sx, m: "C'est la variance qui est multipliée par a² ; l'écart-type, par |a|." }, { e: a * sx, m: "Un écart-type est positif : |a|." }, { e: Math.abs(a) * sx + b, m: "b ne change pas la dispersion." }]); };
plus("sommeva", 1, [rt(linVA)], ["Linéarité : E(aX + b), V(aX + b), σ(aX + b)", ["lineaire-esperance", "lineaire-variance", "lineaire-ecart-type"]]);

const varFp = () => { const a = pk([1, -1]) * ri(1, 5), k = pk([2, 3, 5, -2, -3]), ex = pk(["\\mathrm{e}^{x}", "\\mathrm{e}^{-x}", "\\mathrm{e}^{2x}"]), I1 = "]-\\infty \\,;\\, " + a + "]", I2 = "[" + a + " \\,;\\, +\\infty[";
const ok = k > 0 ? I2 : I1;
return choose("Une fonction " + M("f") + " est dérivable sur " + M("\\mathbb{R}") + ", avec " + M("f'(x) = " + k + "(x " + sg(-a) + ")\\," + ex) + ". Sur quel intervalle " + M("f") + " est-elle croissante ?",
sh([opt(true, M(ok)), opt(false, M(k > 0 ? I1 : I2), "Regarde le signe de " + k + "(x − a) : l'exponentielle est toujours positive."), opt(false, M("[" + -a + " \\,;\\, +\\infty[")), opt(false, M("\\mathbb{R}"), "f' change de signe en " + a + ".")]),
"Une exponentielle est strictement positive : " + M("f'(x)") + " a le signe de " + M(k + "(x " + sg(-a) + ")") + ", positif pour " + M("x " + (k > 0 ? "\\geqslant" : "\\leqslant") + " " + a) + ". Donc " + M("f") + " est croissante sur " + M(ok) + ".", "variation-fprime-exp",
[GR("Valeur de x où f' s'annule ?", a, M(String(a)) + "."), GR("Signe de " + M(ex) + " : tape 1 pour toujours positif, 2 sinon.", 1, "Toujours strictement positif.")]); };
const extFp = () => { const a = ri(-6, 2), b = a + ri(2, 6), k = pk([1, 1, 2, 3, -1, -2]), mx = R.rand() < 0.5; if (a === 0 || b === 0 || Math.abs(a) === 1 && Math.abs(b) === 1) return null;
const ans = k > 0 ? (mx ? a : b) : (mx ? b : a);
return Object.assign(V("Une fonction " + M("f") + " est dérivable sur " + M("\\mathbb{R}") + ", avec " + M("f'(x) = " + (k === 1 ? "" : k === -1 ? "-" : k) + "(x " + sg(-a) + ")(x " + sg(-b) + ")") + ". En quelle abscisse " + M("f") + " admet-elle un " + (mx ? "maximum" : "minimum") + " local ?", ans,
M("f'") + " est un trinôme de racines " + M(a + "") + " et " + M(b + "") + ", du signe de son coefficient dominant (" + M(String(k)) + ") à l'extérieur des racines. " + (k > 0 ? "f croît, décroît, puis croît : maximum local en " + M(String(a)) + ", minimum local en " + M(String(b)) : "f décroît, croît, puis décroît : minimum local en " + M(String(a)) + ", maximum local en " + M(String(b))) + ". Réponse : " + M(String(ans)) + ".", "extremum-fprime",
[GR("Plus petite racine de f' ?", a, M(String(a)) + "."), GR("Signe de f' entre les racines : tape 1 pour positif, 2 pour négatif.", k > 0 ? 2 : 1, k > 0 ? "Négatif (signe contraire du coefficient de x²)." : "Positif (signe contraire du coefficient de x²).")],
[{ e: ans === a ? b : a, m: "Dresse le tableau de signes de f' : un maximum est là où f' passe de + à −." }]), { shownOk: true }); };
plus("etudefct", 1, [rt(varFp), rt(extFp)], ["Variations et extremums lus sur f' factorisée", ["variation-fprime-exp", "extremum-fprime"]]);

const natUV = () => { const t = ri(0, 2), u = [ri(-4, 4), ri(-4, 4), ri(-4, 4)]; if (u.filter((x) => x === 0).length > 1) return null; let v;
if (t === 0) { const k = pk([2, 3, -2, -1]); v = u.map((x) => k * x); }
else if (t === 1) { for (let i = 0; i < 40 && !v; i++) { const w = [ri(-5, 5), ri(-5, 5), ri(-5, 5)]; if (dot3(u, w) === 0 && w.filter((x) => x === 0).length < 2 && !colin3(u, w)) v = w; } if (!v) return null; }
else { for (let i = 0; i < 40 && !v; i++) { const w = [ri(-5, 5), ri(-5, 5), ri(-5, 5)]; if (dot3(u, w) !== 0 && !colin3(u, w) && w.filter((x) => x === 0).length < 2) v = w; } if (!v) return null; }
const ps = dot3(u, v);
return choose("Dans un repère orthonormé de l'espace, " + M("\\vec{u}" + V3c(u)) + " et " + M("\\vec{v}" + V3c(v)) + ". Les vecteurs " + M("\\vec{u}") + " et " + M("\\vec{v}") + " sont :",
[opt(t === 0, "colinéaires", "Cherche un réel k tel que v = k·u : les rapports des coordonnées doivent être égaux."), opt(t === 1, "orthogonaux", "Calcule le produit scalaire : il vaut " + ps + "."), opt(t === 2, "ni colinéaires ni orthogonaux")],
"Produit scalaire : " + M("\\vec{u}\\cdot\\vec{v} = " + ps) + (t === 0 ? " ; et " + M("\\vec{v} = " + (v[0] / u[0] || v[1] / u[1] || v[2] / u[2]) + "\\,\\vec{u}") + " : colinéaires." : t === 1 ? " : orthogonaux (et non colinéaires, les coordonnées ne sont pas proportionnelles)." : " ≠ 0, et les coordonnées ne sont pas proportionnelles : ni l'un ni l'autre."), "nature-uv",
[GR("Produit scalaire " + M("\\vec{u}\\cdot\\vec{v}") + " ?", ps, M(String(ps)) + ".")]); };
plus("pscal3d", 1, [rt(natUV)], ["Reconnaître deux vecteurs orthogonaux ou colinéaires", ["nature-uv"]]);

const repP = (A, u) => { const c = (a, k) => (a === 0 ? (k < 0 ? "-" : "") + (Math.abs(k) === 1 ? "" : Math.abs(k)) : a + (k < 0 ? " - " : " + ") + (Math.abs(k) === 1 ? "" : Math.abs(k))) + "t";
return "\\begin{cases} x = " + c(A[0], u[0]) + " \\\\ y = " + c(A[1], u[1]) + " \\\\ z = " + c(A[2], u[2]) + " \\end{cases}"; };
const dirPts = () => { const A = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], u = [pk([1, 2, 3, -1, -2]), pk([1, 2, -1, -3, 2]), pk([1, 3, -2, -1, 2])], t = pk([2, -1, 3, -2]), P = add3(A, u, t);
const w1 = P.slice(), i1 = ri(0, 2); w1[i1] += pk([1, -1]); const w2 = add3(A, u, t).map((x, i) => (i === (i1 + 1) % 3 ? x + 2 : x)); const w3 = A.map((x, i) => x + (i === 0 ? u[1] : i === 1 ? u[0] : u[2]) * t);
if (colin3(add3(w3, A, -1), u) || [w1, w2, w3].some((w) => w.join() === P.join())) return null;
return choose("La droite " + M("d") + " a pour représentation paramétrique " + M(repP(A, u)) + " " + M("(t \\in \\mathbb{R})") + ". Lequel de ces points appartient à " + M("d") + " ?",
sh([opt(true, M(P3(P))), opt(false, M(P3(w1)), "Une seule valeur de t doit convenir pour les trois coordonnées."), opt(false, M(P3(w2)), "Vérifie la troisième équation avec le t trouvé."), opt(false, M(P3(w3)), "Chaque coordonnée a son propre coefficient de t.")]),
"Avec " + M("t = " + t) + " : " + M("x = " + P[0] + ",\\ y = " + P[1] + ",\\ z = " + P[2]) + ". Pour les autres points, la valeur de t tirée de la première équation ne convient pas aux deux autres.", "point-appartient",
[GR("Pour le point qui convient, valeur de " + M("t") + " ?", t, M("t = " + t) + ".")]); };
const dirVec = () => { const A = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], u = [pk([1, 2, 3, -1, -2]), pk([1, 2, -1, -3, 2]), pk([1, 3, -2, -1, 2])], k = pk([-1, 2, -2]); if (colin3(A, u) || A.every((x) => x === 0)) return null;
const ku = u.map((x) => k * x), sw = [u[1], u[0], u[2]]; if (colin3(sw, u)) return null;
return choose("La droite " + M("d") + " a pour représentation paramétrique " + M(repP(A, u)) + " " + M("(t \\in \\mathbb{R})") + ". Lequel de ces vecteurs est un vecteur directeur de " + M("d") + " ?",
sh([opt(true, M("\\vec{w}" + V3c(ku))), opt(false, M("\\vec{w}" + V3c(A)), "Ce sont les coordonnées d'un point de d (t = 0), pas d'un vecteur directeur."), opt(false, M("\\vec{w}" + V3c(sw)), "L'ordre des coordonnées compte."), opt(false, M("\\vec{w}" + V3c(add3(A, u, 1))), "C'est le point obtenu pour t = 1.")]),
"Les coefficients de " + M("t") + " donnent un vecteur directeur " + M("\\vec{u}" + V3c(u)) + " ; tout vecteur colinéaire non nul convient : " + M(V3c(ku) + " = " + k + "\\,\\vec{u}") + ".", "vecteur-directeur-qcm",
[GP("Vecteur directeur lu sur les coefficients de t (« a ; b ; c ») ?", u, M(V3c(u)) + ".")]); };
plus("droite3d", 1, [rt(dirPts), rt(dirVec)], ["Lire une représentation paramétrique (point, vecteur directeur)", ["point-appartient", "vecteur-directeur-qcm"]]);

const aireSig = () => { const a = ri(-3, 2), b = a + ri(2, 5), I = ri(3, 14), neg = R.rand() < 0.6;
return choose("Une fonction " + M("f") + " est continue et " + (neg ? "négative" : "positive") + " sur " + M("[" + a + " \\,;\\, " + b + "]") + ", et " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,\\mathrm{d}x = " + (neg ? -I : I)) + ". Quelle est l'aire, en unités d'aire, du domaine compris entre la courbe, l'axe des abscisses et les droites " + M("x = " + a) + " et " + M("x = " + b) + " ?",
sh([opt(true, M(I + "\\ \\text{u.a.}")), opt(false, M(-I + "\\ \\text{u.a.}"), "Une aire est positive."), opt(false, M(I * (b - a) + "\\ \\text{u.a.}"), "L'intégrale donne déjà l'aire (au signe près) : on ne multiplie pas par la longueur."), opt(false, M(Number.isInteger(I / (b - a)) ? I / (b - a) + "\\ \\text{u.a.}" : "\\frac{" + I + "}{" + (b - a) + "}\\ \\text{u.a.}"), "Ça, c'est la valeur moyenne de |f|.")]),
neg ? "f est négative : l'aire vaut " + M("-\\int_{" + a + "}^{" + b + "} f(x)\\,\\mathrm{d}x = " + I) + " u.a." : "f est positive : l'aire est égale à l'intégrale, " + M(String(I)) + " u.a.", neg ? "aire-signe-negative" : "aire-signe-positive",
[GR("Une aire peut-elle être négative ? Tape 1 pour oui, 2 pour non.", 2, "Non.")]); };
plus("aireint", 1, [rt(aireSig)], ["Aire toujours positive : signe de la fonction", ["aire-signe-negative", "aire-signe-positive"]]);

const decomp = () => { const a = pk([2, 3, 5, -2]), b = pk([1, -1]) * ri(1, 7), t = ri(0, 2), g = a + "x" + sg(b);
const F = [["\\sqrt{" + g + "}", "\\sqrt{x}", "racine"], ["\\mathrm{e}^{" + g + "}", "\\mathrm{e}^{x}", "exp"], ["(" + g + ")^{3}", "x^{3}", "cube"]][t];
const W = [["\\sqrt{x}", "x^{3}", "\\mathrm{e}^{x}"], ["\\mathrm{e}^{x}", "\\sqrt{x}", "x^{3}"], ["x^{3}", "\\sqrt{x}", "\\mathrm{e}^{x}"]][t];
return choose("On écrit " + M("h(x) = " + F[0]) + " sous la forme " + M("h = f \\circ g") + ", avec " + M("g(x) = " + g) + ". Quelle est la fonction " + M("f") + " ?",
sh([opt(true, M("f(x) = " + F[1])), opt(false, M("f(x) = " + W[1]), "f est la fonction appliquée en dernier."), opt(false, M("f(x) = " + W[2]), "f est la fonction appliquée en dernier."), opt(false, M("f(x) = " + g), "Ça, c'est g, la fonction appliquée en premier.")]),
M("h(x) = f(g(x))") + " : on calcule d'abord " + M("g(x) = " + g) + ", puis on applique " + M("f") + " au résultat, donc " + M("f(x) = " + F[1]) + ".", "decomposer-" + F[2],
[GR("Quelle fonction applique-t-on en premier ? Tape 1 pour g, 2 pour f.", 1, "g : on calcule d'abord " + M(g) + ".")]); };
plus("compo", 1, [rt(decomp)], ["Composer : reconnaître f et g dans h = f ∘ g", ["decomposer-racine", "decomposer-exp", "decomposer-cube"]]);
const crComp = () => { const n = pk([2, 3, 4]), k = pk([2, 3, 5]), L = [["\\frac{\\mathrm{e}^{x}}{x^{" + n + "}}", "+\\infty", "x \\to +\\infty", "exp-sur-puissance"], ["x^{" + n + "}\\,\\mathrm{e}^{-x}", "0", "x \\to +\\infty", "puissance-exp-moins"], ["\\frac{\\ln x}{x^{" + n + "}}", "0", "x \\to +\\infty", "ln-sur-puissance"], ["x\\ln x", "0", "x \\to 0^{+}", "x-ln-zero"], ["\\frac{" + k + "x}{\\mathrm{e}^{x}}", "0", "x \\to +\\infty", "x-sur-exp"]], [f, v, w, c] = pk(L);
return choose("Que vaut " + M("\\lim\\limits_{" + w + "} " + f) + " ?", sh([opt(v === "0", M("0"), "Ici l'exponentielle est au numérateur : elle l'emporte, la limite est +∞."), opt(v === "+\\infty", M("+\\infty"), "Le terme qui l'emporte (exponentielle, ou puissance de x face à ln) est au dénominateur : la limite est 0."), opt(false, M("1"), "Les deux termes ne « s'équilibrent » pas : l'un l'emporte."), opt(false, M("-\\infty"), "L'un des termes l'emporte : la limite est 0 ou +∞.")]),
"Croissances comparées : " + (c === "exp-sur-puissance" ? M("\\frac{\\mathrm{e}^{x}}{x^{n}} \\to +\\infty") + " (l'exponentielle l'emporte sur toute puissance)." : c === "ln-sur-puissance" ? M("\\frac{\\ln x}{x^{n}} \\to 0") + " (toute puissance de x l'emporte sur ln)." : c === "x-ln-zero" ? M("x\\ln x \\to 0") + " quand " + M("x \\to 0^{+}") + "." : M("x^{n}\\mathrm{e}^{-x} = \\frac{x^{n}}{\\mathrm{e}^{x}} \\to 0") + " (l'exponentielle l'emporte)."), "croissance-comparee-" + c,
[GR("Est-ce une forme indéterminée ? Tape 1 pour oui, 2 pour non.", 1, "Oui : on conclut avec les croissances comparées.")]); };
plus("limitinf", 1, [rt(crComp)], ["Croissances comparées : limite à l'infini (QCM)", ["croissance-comparee-exp-sur-puissance", "croissance-comparee-puissance-exp-moins", "croissance-comparee-ln-sur-puissance", "croissance-comparee-x-ln-zero", "croissance-comparee-x-sur-exp"]]);
const derEU = () => { const t = ri(0, 1), a = pk([2, 3, -2, 4]), b = pk([1, -1]) * ri(1, 7), c = ri(1, 9);
if (t === 0) return QX("Calcule la dérivée de " + M("f(x) = \\mathrm{e}^{" + a + "x^2" + sg(b) + "}") + " (tape « exp(…) »).", (2 * a) + "*x*exp(" + a + "*x^2" + (b < 0 ? "-" + -b : "+" + b) + ")",
M("(\\mathrm{e}^{u})' = u'\\mathrm{e}^{u}") + " avec " + M("u(x) = " + a + "x^2" + sg(b)) + ", " + M("u'(x) = " + 2 * a + "x") + " : " + M("f'(x) = " + 2 * a + "x\\,\\mathrm{e}^{" + a + "x^2" + sg(b) + "}") + ".",
{ ctx: "derivee-exp-u", guide: [GR(M("u'(x)") + " : coefficient de " + M("x") + " ?", 2 * a, M(2 * a + "x") + ".")], traps: [{ e: "exp(" + a + "*x^2" + (b < 0 ? "-" + -b : "+" + b) + ")", m: "On multiplie par u'." }, { e: (2 * a) + "*x*exp(" + (2 * a) + "*x)", m: "L'exposant ne change pas : on garde e^u." }] });
return QX("Calcule la dérivée de " + M("f(x) = \\ln(x^2 + " + c + ")") + " sur " + M("\\mathbb{R}") + ".", "2*x/(x^2+" + c + ")",
M("(\\ln u)' = \\frac{u'}{u}") + " avec " + M("u(x) = x^2 + " + c + " > 0") + ", " + M("u'(x) = 2x") + " : " + M("f'(x) = \\frac{2x}{x^2 + " + c + "}") + ".",
{ ctx: "derivee-ln-u", guide: [GR(M("u'(x)") + " : coefficient de " + M("x") + " ?", 2, M("2x") + ".")], traps: [{ e: "1/(x^2+" + c + ")", m: "(ln u)' = u'/u : multiplie par u'." }, { e: "1/(2*x)", m: "C'est u'/u, pas 1/u'." }] }); };
plus("derivcomp", 2, [rt(derEU)], ["Dériver e^u et ln u", ["derivee-exp-u", "derivee-ln-u"]]);
const CUBE = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const cubeC = () => { const S = pk([["FG", 0], ["CG", 0], ["EH", 0], ["BF", 0], ["EG", 1], ["BG", 1], ["DG", 1], ["FH", 1], ["CH", 1], ["BH", 2], ["AG", 2]]), P = CUBE[S[0][0]], Q = CUBE[S[0][1]], I = P.map((x, i) => (x + Q[i]) / 2);
if (I.filter((x) => x === 0.5).length === 0) return null;
return VP("On considère le cube " + M("ABCDEFGH") + " (face " + M("ABCD") + " en bas, " + M("E") + " au-dessus de " + M("A") + ", " + M("F") + " de " + M("B") + ", " + M("G") + " de " + M("C") + ", " + M("H") + " de " + M("D") + ") dans le repère " + M("(A \\,;\\, \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})") + ". Donne les coordonnées du milieu " + M("I") + " de " + M("[" + S[0] + "]") + " (« x ; y ; z »).", I,
M(S[0][0] + P3(P)) + " et " + M(S[0][1] + P3(Q)) + " : " + M("I") + " a pour coordonnées les moyennes, " + M("I" + P3(I)) + ".", ["cube-milieu-arete", "cube-centre-face", "cube-centre"][S[1]],
[GP("Coordonnées de " + M(S[0][0]) + " (« x ; y ; z ») ?", P, M(P3(P)) + "."), GP("Coordonnées de " + M(S[0][1]) + " ?", Q, M(P3(Q)) + ".")]); };
plus("vect3d", 1, [rt(cubeC)], ["Coordonnées dans un cube", ["cube-milieu-arete", "cube-centre-face", "cube-centre"]]);



own("factor", { 1: [old("factor", 2, ["lettre2"]), old("factor", 2, ["carre2"]), old("factor", 2, ["diffcarres-inv", "diffcarres2"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["trinome"])],
2: [old("factor", 2, ["trinome-pos"]), old("factor", 2, ["methode"]), old("factor", 2, ["erreur-mise"]), old("factor", 2, ["diffcarres2"]), old("factor", 3, ["maximal"])],
3: [old("factor", 3, ["maximal-carre"]), old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 3, ["cube"]), old("factor", 3, ["trinome-complete", "trinome-max"])] },
[["Facteur commun", ["nombre", "lettre", "lettre2", "erreur-mise", "parenthese", "maximal1", "maximal", "cube"]], ["Identité a² − b²", ["diffcarres", "diffcarres2", "diffcarres-inv", "erreur-id", "binome-identite"]], ["Carré parfait (a ± b)²", ["carre", "carre2", "maximal-carre"]], ["Trinôme : racines, méthode", ["trinome", "trinome-pos", "methode", "trinome-complete", "trinome-max", "erreur"]]],
["Facteur commun, a² − b², carré parfait, trinôme", "Trinôme, méthode, erreur, a² − b², facteur commun", "Factorisation complète, (x − 5)² − 4, x³ − 4x, trinôme"]);
own("distrib", { 1: [old("distrib", 2, ["double"]), old("distrib", 1, ["double1"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["deuxdev"])],
2: [old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"]), old("distrib", 3, ["degre3"])],
3: [old("distrib", 3, ["degre3"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"])] },
[["Simple distributivité, erreur de signe", ["trinome", "erreur", "simple", "negatif", "lettre", "deuxsimples"]], ["Double distributivité", ["double", "double1", "double2", "deuxlettres"]], ["Développer et réduire une somme de produits", ["difference", "deuxdev", "troisdev", "dec-deux"]], ["Produit de degré 3", ["degre3"]]],
["Double distributivité, différence de produits", "Différence de produits, erreur, degré 3", "Degré 3, différence de deux produits, erreur"]);
own("idrem", { 1: [old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["diff2"]), old("idrem", 2, ["erreur"]), old("idrem", 1, ["diff"])],
2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"]), old("idrem", 3, ["mental"])],
3: [old("idrem", 3, ["racines"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["diffcarres"]), old("idrem", 3, ["completer"])] },
[["(a + b)², (a − b)²", ["coef", "deuxlettres", "completer", "plus", "moins"]], ["(a + b)(a − b)", ["diff", "diff2", "diffcarres"]], ["Repérer une erreur", ["erreur"]], ["Calcul mental, radicaux", ["mental", "racines"]]],
["(3x − 2)², (2x + 5)(2x − 5), erreur", "Identités avec coefficients, compléter un carré, erreur, calcul mental", "Radicaux, 51², (x + 6)² − (x − 2)², compléter"]);
own("eq2", { 1: [old("eq2", 1, ["x-facteur"]), old("eq2", 1, ["facteur-frac", "a-moins-x"]), old("eq2", 1, ["deux-facteurs"]), old("eq2", 1, ["carre-nul1"])],
2: [old("eq2", 2, ["facteur-positif"]), old("eq2", 2, ["ramener-x"]), old("eq2", 2, ["carre-nul"]), old("eq2", 2, ["erreur"]), old("eq2", 2, ["trois-facteurs"]), old("eq2", 2, ["difference-carres"])],
3: [old("eq2", 3, ["trois-mix"]), old("eq2", 3, ["simplifier-interdit"]), old("eq2", 3, ["carre-ramener"]), old("eq2", 2, ["difference-carres"])] },
[["Produit nul : deux ou trois facteurs", ["x-facteur", "facteur-frac", "a-moins-x", "deux-facteurs", "trois-facteurs", "trois-mix", "facteur-positif"]], ["Se ramener à un produit nul (factoriser d'abord)", ["ramener-x", "difference-carres", "carre-ramener", "carre-nul1", "carre-nul", "simplifier-interdit"]], ["Repérer une erreur", ["erreur"]]],
["x(x − 3) = 0, (2x − 1)(x + 4) = 0, carré nul", "Facteur toujours positif, ramener à 0, trois facteurs, a² − b², erreur", "Trois facteurs, ne pas diviser par x, carré à ramener"]);
own("puiss", { 1: [old("puiss", 1, ["prod", "quot", "pp"]), old("puiss", 1, ["signe"]), old("puiss", 2, ["negexp"]), old("puiss", 2, ["dix", "quotneg"])],
2: [old("puiss", 2, ["dix", "quotneg"]), old("puiss", 2, ["erreur"]), old("puiss", 3, ["decomp"]), old("puiss", 3, ["fracneg"]), old("puiss", 2, ["astuce"])],
3: [old("puiss", 3, ["mix"]), old("puiss", 3, ["sommeneg"]), old("puiss", 3, ["fracneg"]), old("puiss", 3, ["decomp"])] },
[["Règles de calcul (produit, quotient, puissance de puissance, puissance de 10)", ["prod", "quot", "pp", "dix", "quotneg", "mix", "erreur"]], ["Exposants négatifs, inverses ; signe", ["negexp", "fracneg", "sommeneg", "signe"]], ["Calcul astucieux, décomposition", ["astuce", "decomp"]]],
["Produit, quotient, puissance de puissance, signe, exposant négatif", "Quotient de puissances, erreur, décomposition, (4/7)⁻³", "Puissances mêlées, 5⁻¹ + 2⁻², (4/7)⁻³, décomposition"]);
own("tabsignes", { 1: [old("tabsignes", 1, ["zero-affine", "signe-affine"]), old("tabsignes", 1, ["valeurs-ligne"]), old("tabsignes", 2, ["produit"]), old("tabsignes", 2, ["produit-negatif"])],
2: [old("tabsignes", 2, ["factoriser"]), old("tabsignes", 2, ["produit-negatif", "produit"]), old("tabsignes", 3, ["quotient"])],
3: [old("tabsignes", 3, ["quotient-negatif", "quotient"]), old("tabsignes", 3, ["ramener"]), old("tabsignes", 2, ["factoriser"])] },
[["Signe d'une fonction affine ; valeurs à placer", ["zero-affine", "signe-affine", "valeurs-ligne"]], ["Signe d'un produit", ["produit", "produit-negatif", "factoriser"]], ["Signe d'un quotient", ["quotient", "quotient-negatif"]], ["Se ramener à une comparaison à 0", ["ramener"]]],
["Racine et signe d'une fonction affine, valeurs à placer, signe d'un produit", "Factoriser puis étudier le signe, produit, quotient", "Quotient négatif, se ramener à 0, factoriser"]);




const recDiv = () => { const a = pk([3, 4, 5, 6, 7, 9, 11]);
return V("On démontre par récurrence que, pour tout entier naturel " + M("n") + ", " + M(a + "^n - 1") + " est un multiple d'un même entier " + M("d") + ". À l'étape d'hérédité, on écrit " + M(a + "^{n+1} - 1 = " + a + "\\left(" + a + "^n - 1\\right) + k") + ". Que vaut " + M("k") + " ? (c'est aussi l'entier " + M("d") + ")", a - 1,
M(a + "^{n+1} - 1 = " + a + " \\times " + a + "^n - " + a + " + " + a + " - 1 = " + a + "\\left(" + a + "^n - 1\\right) + " + (a - 1)) + " : si " + M(a + "^n - 1") + " est un multiple de " + M(a - 1) + ", la somme aussi. Donc " + M("k = " + (a - 1)) + ".", "divisibilite",
[GR("Développe " + M(a + "\\left(" + a + "^n - 1\\right)") + " : quel nombre soustrait-on à " + M(a + "^{n+1}") + " ?", a, M(a + "^{n+1} - " + a) + ".")],
[TR(-1, "Développe : " + a + "(" + a + "ⁿ − 1) = " + a + "ⁿ⁺¹ − " + a + " ; il faut ajouter " + (a - 1) + " pour retrouver " + a + "ⁿ⁺¹ − 1."), TR(a, "On a soustrait " + a + " en développant ; il manque " + a + " − 1."), TR(1, "Compare " + a + "ⁿ⁺¹ − " + a + " et " + a + "ⁿ⁺¹ − 1.")]); };
const recDiv2 = () => { const [a, b] = pk([[7, 3], [5, 2], [9, 5], [8, 3], [11, 4], [6, 1]]), d = a - b;
return V("On démontre par récurrence que " + M(a + "^n - " + (b === 1 ? "1" : b + "^n")) + " est un multiple d'un même entier " + M("d") + " pour tout entier naturel " + M("n") + ". À l'étape d'hérédité : " + M(a + "^{n+1} - " + (b === 1 ? "1" : b + "^{n+1}") + " = " + a + "\\left(" + a + "^n - " + (b === 1 ? "1" : b + "^n") + "\\right) + k" + (b === 1 ? "" : " \\times " + b + "^n")) + ". Que vaut " + M("k") + " ? (c'est aussi l'entier " + M("d") + ")", d,
M(a + "\\left(" + a + "^n - " + (b === 1 ? "1" : b + "^n") + "\\right) = " + a + "^{n+1} - " + a + (b === 1 ? "" : " \\times " + b + "^n")) + " ; pour retrouver " + M((b === 1 ? "-1" : "-" + b + "^{n+1} = -" + b + " \\times " + b + "^n")) + ", on ajoute " + M(d + (b === 1 ? "" : " \\times " + b + "^n")) + ". Donc " + M("k = " + a + " - " + b + " = " + d) + " : chaque terme est un multiple de " + M(d) + ".", "divisibilite-deux-bases",
[GR("En développant " + M(a + "\\left(" + a + "^n - " + (b === 1 ? "1" : b + "^n") + "\\right)") + ", par quel nombre est multiplié " + M(b === 1 ? "1" : b + "^n") + " ?", -a, M("-" + a) + ".")],
[TR(-d, "Attention au signe : il faut AJOUTER " + d + (b === 1 ? "" : " × " + b + "ⁿ") + "."), TR(a + b, "On passe de −" + a + " à −" + b + " : on ajoute " + a + " − " + b + "."), TR(b, "k = " + a + " − " + b + ".")]); };
const recEtape = () => { const ini = R.rand() < 0.5, u0 = ri(1, 4), a = pk([2, 3]), b = ri(1, 5);
const opts = sh([["On vérifie que la propriété est vraie au premier rang, ici " + M("u_0 \\geqslant 0") + ".", ini, "C'est l'initialisation : elle se fait au premier rang."],
["On suppose " + M("u_n \\geqslant 0") + " pour un entier " + M("n") + " fixé, et on montre " + M("u_{n+1} \\geqslant 0") + ".", !ini, "C'est l'hérédité : de P(n), supposée vraie pour un n fixé, on déduit P(n + 1)."],
["On suppose " + M("u_n \\geqslant 0") + " pour tout entier " + M("n") + ", et on conclut.", false, "Supposer la propriété vraie pour TOUT n, c'est supposer ce qu'on veut démontrer."],
["On montre que " + M("u_{n+1} \\geqslant 0") + " entraîne " + M("u_n \\geqslant 0") + ".", false, "C'est le sens inverse : l'hérédité va de n à n + 1."]]);
return choose("On veut démontrer par récurrence que la suite définie par " + M("u_0 = " + u0) + " et " + M("u_{n+1} = " + a + "u_n + " + b) + " vérifie " + M("u_n \\geqslant 0") + " pour tout " + M("n") + ". Laquelle de ces phrases décrit " + (ini ? "l'initialisation" : "l'hérédité") + " ?", opts,
ini ? "L'initialisation vérifie la propriété au premier rang : " + M("u_0 = " + u0 + " \\geqslant 0") + "." : "L'hérédité : on suppose " + M("u_n \\geqslant 0") + " pour un entier " + M("n") + " fixé ; alors " + M(a + "u_n + " + b + " \\geqslant " + b + " \\gt 0") + ", donc " + M("u_{n+1} \\geqslant 0") + ".", "qcm-etape"); };
const recOubli = () => { const [a, d, r] = pk([[4, 3, 2], [7, 3, 2], [5, 4, 2], [10, 3, 2], [7, 6, 2], [9, 4, 2]]), c = r - 1;
const opts = sh([["Vraie pour tout entier naturel " + M("n") + ".", false, "L'hérédité seule ne suffit pas : vérifie le premier rang, " + M(a + "^0 + " + c + " = " + r) + "."],
["Vraie à partir d'un certain rang.", false, "Calcule les premiers termes : " + M(a + "^0 + " + c + " = " + r) + ", " + M(a + " + " + c + " = " + (a + c)) + "… le reste de la division par " + d + " ne change jamais."],
["Fausse pour tout entier naturel " + M("n") + ".", true, ""],
["L'hérédité est fausse.", false, "L'hérédité est juste : " + M(a + "^{n+1} + " + c + " = " + a + "\\left(" + a + "^n + " + c + "\\right) - " + (a * c - c)) + ", et " + M(a * c - c) + " est un multiple de " + M(d) + "."]]);
return choose("Un élève affirme : « " + M(a + "^n + " + c) + " est divisible par " + M(d) + " ». Il démontre l'hérédité : si " + M(a + "^n + " + c) + " est un multiple de " + M(d) + ", alors " + M(a + "^{n+1} + " + c + " = " + a + "\\left(" + a + "^n + " + c + "\\right) - " + (a * c - c)) + " aussi. Que penser de la propriété ?", opts,
"L'hérédité est juste, mais l'initialisation échoue : " + M(a + "^0 + " + c + " = " + r) + " n'est pas divisible par " + M(d) + ". En fait " + M(a + "^n") + " a toujours pour reste " + M(1) + " dans la division par " + M(d) + ", donc " + M(a + "^n + " + c) + " a pour reste " + M(r) + " : la propriété est fausse pour tout " + M("n") + ". Sans initialisation, une hérédité ne prouve rien.", "initialisation-oubliee"); };
plus("recurrence", 1, [rt(recDiv), rt(recEtape)], ["Divisibilité, étapes d'une récurrence", ["divisibilite", "qcm-etape"]]);
plus("recurrence", 2, [rt(recDiv2), rt(recOubli)], ["Divisibilité, étapes d'une récurrence", ["divisibilite-deux-bases", "initialisation-oubliee"]]);
const asExp = () => { const m = pk([2, 3, 4, 5, -2, -3]), p = pk([2, 3, 4, 5]), k = pk([1, 2, 3, 0.5]), K = k === 1 ? "" : k === 0.5 ? "\\frac{1}{2}" : k, a = m * p;
if ([m, p, k].includes(Math.abs(a))) return null;
return V("La courbe de " + M("f(x) = " + m + "\\left(" + p + " - \\mathrm{e}^{-" + K + "x}\\right)") + " admet en " + M("+\\infty") + " une asymptote horizontale d'équation " + M("y = c") + ". Que vaut " + M("c") + " ?", a,
M("\\lim_{x \\to +\\infty} \\mathrm{e}^{-" + K + "x} = 0") + ", donc " + M("\\lim_{x \\to +\\infty} f(x) = " + m + " \\times " + p + " = " + a) + " : la droite " + M("y = " + a) + " est asymptote horizontale en " + M("+\\infty") + ".", "exp-horizontale",
[GR("Vers quoi tend " + M("\\mathrm{e}^{-" + K + "x}") + " quand " + M("x \\to +\\infty") + " ?", 0, M("0") + ".")], [TR(m * (p - 1), "\\(e^{-x}\\) tend vers 0, pas vers 1 (c'est en 0 qu'il vaut 1)."), TR(p, "N'oublie pas le facteur " + m + "."), TR(m, "La parenthèse tend vers " + p + ".")]); };
const asLn = () => { const d = pk([1, -1]) * ri(2, 8), a = pk([2, 3, 4, 5]), c = pk([1, -1]) * ri(1, 6), k = pk([1, 2, 3]), b = a * d;
if ([a, Math.abs(b), Math.abs(c), k].includes(Math.abs(d))) return null;
return V("La courbe de " + M("f(x) = " + c + " + " + (k === 1 ? "" : k) + "\\ln(" + a + "x" + (b < 0 ? " + " + -b : " - " + b) + ")") + " admet une asymptote verticale d'équation " + M("x = e") + ". Que vaut " + M("e") + " ?", d,
M("f") + " est définie pour " + M(a + "x" + (b < 0 ? " + " + -b : " - " + b) + " \\gt 0") + ", soit " + M("x \\gt " + d) + ". Quand " + M("x \\to " + d) + " avec " + M("x \\gt " + d) + ", " + M(a + "x" + (b < 0 ? " + " + -b : " - " + b) + " \\to 0^+") + " et " + M("\\ln") + " tend vers " + M("-\\infty") + " : la droite " + M("x = " + d) + " est asymptote verticale.", "ln-verticale",
[GR("En quelle valeur de " + M("x") + " le nombre " + M(a + "x" + (b < 0 ? " + " + -b : " - " + b)) + " s'annule-t-il ?", d, M("x = " + d) + ".")], [TR(b, "On résout " + a + "x − (" + b + ") = 0 : x = " + b + " ÷ " + a + "."), TR(-d, "Attention au signe : " + a + "x = " + b + "."), TR(c, c + " est la constante ajoutée : elle ne crée pas d'asymptote verticale.")]); };
const asQuot = () => { let a, b; do { a = pk([1, -1]) * ri(1, 6); b = pk([1, -1]) * ri(1, 6); } while (a === b); const A = a === 1 ? "" : a === -1 ? "-" : a;
return VP("Soit " + M("f(x) = \\frac{" + A + "\\mathrm{e}^{x}" + sg(b) + "}{\\mathrm{e}^{x} + 1}") + ". Sa courbe admet deux asymptotes horizontales, d'équations " + M("y = p") + " en " + M("-\\infty") + " et " + M("y = q") + " en " + M("+\\infty") + ". Donne « p ; q ».", [b, a],
"En " + M("-\\infty") + ", " + M("\\mathrm{e}^{x} \\to 0") + " : " + M("f(x) \\to \\frac{" + b + "}{1} = " + b) + ". En " + M("+\\infty") + ", on divise par " + M("\\mathrm{e}^{x}") + " : " + M("f(x) = \\frac{" + a + (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "\\mathrm{e}^{-x}}{1 + \\mathrm{e}^{-x}} \\to " + a) + ". Asymptotes : " + M("y = " + b) + " et " + M("y = " + a) + ".", "exp-quotient",
[GR("Limite en " + M("-\\infty") + " (" + M("\\mathrm{e}^{x} \\to 0") + ") ?", b, M(b) + "."), GR("Limite en " + M("+\\infty") + " (divise par " + M("\\mathrm{e}^{x}") + ") ?", a, M(a) + ".")], [{ v: [a, b], m: "Inversé : en −∞, eˣ → 0 et il reste " + b + " ; en +∞, il reste " + a + "." }]); };
const asLues = () => { let a, p; do { a = pk([1, -1]) * ri(1, 5); p = pk([1, -1]) * ri(1, 5); } while (a === p); const t = ri(0, 1);
const L = t ? [["+\\infty", M(p)], ["-\\infty", M("+\\infty")], [a + "^+", M("-\\infty")], [a + "^-", M("+\\infty")]] : [["+\\infty", M("-\\infty")], ["-\\infty", M(p)], [a + "^+", M("+\\infty")], [a + "^-", M("+\\infty")]];
const ok = "La droite " + M("x = " + a) + " et la droite " + M("y = " + p) + (t ? " (en " + M("+\\infty") + ")" : " (en " + M("-\\infty") + ")");
const opts = sh([[ok, true], ["La droite " + M("x = " + a) + " seulement", false, "Une limite finie " + p + " en l'infini donne aussi une asymptote horizontale."], ["La droite " + M("y = " + p) + " seulement", false, "Une limite infinie en " + a + " donne une asymptote verticale."], ["Les droites " + M("x = " + p) + " et " + M("y = " + a), false, "Limite finie en l'infini → asymptote HORIZONTALE (y = …) ; limite infinie en un réel → VERTICALE (x = …)."]]);
return choose("Une fonction " + M("f") + " définie sur " + M("\\mathbb{R} \\setminus \\{" + a + "\\}") + " vérifie : " + L.map(([x, l]) => M("\\lim_{x \\to " + x + "} f(x)") + " = " + l).join(" ; ") + ". Quelles asymptotes sa courbe admet-elle ?", opts,
"Limite infinie quand " + M("x \\to " + a) + " : asymptote verticale " + M("x = " + a) + ". Limite finie " + M(p) + " en " + (t ? M("+\\infty") : M("-\\infty")) + " : asymptote horizontale " + M("y = " + p) + ". Une limite infinie en l'infini ne donne pas d'asymptote parallèle aux axes.", "limites-lues"); };
plus("asymptotes", 2, [rt(asExp), rt(asLn)], ["Asymptotes avec exp et ln", ["exp-horizontale", "ln-verticale"]]);
plus("asymptotes", 3, [rt(asQuot), rt(asLues)], ["Asymptotes lues sur des limites, quotient d'exponentielles", ["exp-quotient", "limites-lues"]]);
const coExpLn = () => { const t = ri(0, 1);
if (t === 0) { const a = pk([2, 3, 4, 5]), b = ri(1, 9), c = ri(2, 6), k = b + 1, e = pk([1, 2, 3]);
return V("Pour quelle valeur de " + M("k") + " la fonction " + M("f(x) = \\begin{cases} k\\,\\mathrm{e}^{" + (e === 1 ? "" : e) + "x} - 1 & \\text{si } x \\le 0 \\\\ x^2 + " + c + "x + " + b + " & \\text{si } x \\gt 0 \\end{cases}") + " est-elle continue en " + M("0") + " ?", k,
"À gauche : " + M("f(0) = k\\,\\mathrm{e}^0 - 1 = k - 1") + ". À droite : " + M("\\lim_{x \\to 0^+} (x^2 + " + c + "x + " + b + ") = " + b) + ". Continuité : " + M("k - 1 = " + b) + ", donc " + M("k = " + k) + ".", "exp-ln-morceaux",
[GR("Que vaut " + M("\\mathrm{e}^{0}") + " ?", 1, M("1") + "."), GR("Limite à droite en 0 ?", b, M(b) + ".")], [TR(b, "k e⁰ − 1 = k − 1 : il faut k − 1 = " + b + "."), TR(b - 1, "k − 1 = " + b + " donne k = " + b + " + 1."), TR(b / e, "e⁰ = 1, quel que soit le coefficient de x.")]); }
const a = pk([2, 3, 4]), m = ri(1, 6), k = 1 - m;
return V("Pour quelle valeur de " + M("k") + " la fonction " + M("f(x) = \\begin{cases} x^2 - " + m + " & \\text{si } x \\lt 1 \\\\ k + " + a + "\\ln x & \\text{si } x \\geqslant 1 \\end{cases}") + " est-elle continue en " + M("1") + " ?", k,
"À droite : " + M("f(1) = k + " + a + "\\ln 1 = k") + ". À gauche : " + M("\\lim_{x \\to 1^-} (x^2 - " + m + ") = " + (1 - m)) + ". Continuité : " + M("k = " + k) + ".", "exp-ln-morceaux",
[GR("Que vaut " + M("\\ln 1") + " ?", 0, M("0") + "."), GR("Limite à gauche en 1 ?", 1 - m, M(1 - m) + ".")], [TR(1 - m - a, "ln 1 = 0 : le terme " + a + " ln x disparaît en 1."), TR(-m, "En x = 1, x² vaut 1 : 1 − " + m + " = " + (1 - m) + "."), TR(1 + m, "1 − " + m + " = " + (1 - m) + ".")]); };
const coSuite = () => { const a = pk([1, 2, 3, 4, -1, -2]), b = pk([1, 2, 3, 5]) * pk([1, -1]), t = ri(0, 2), F = ["x^2 + 1", "\\sqrt{x + 12}", "\\mathrm{e}^{x - " + a + "} + x"][t], v = [a * a + 1, Math.sqrt(a + 12), 1 + a][t];
if (t === 1 && !Number.isInteger(v)) return null;
return V("La suite " + M("(u_n)") + " est définie par " + M("u_n = " + a + (b < 0 ? " - " : " + ") + "\\frac{" + Math.abs(b) + "}{n + 1}") + " et " + M("f") + " est la fonction continue " + M("f(x) = " + F) + ". Que vaut " + M("\\lim_{n \\to +\\infty} f(u_n)") + " ?", v,
M("\\frac{" + Math.abs(b) + "}{n + 1} \\to 0") + ", donc " + M("u_n \\to " + a) + ". Comme " + M("f") + " est continue en " + M(a) + ", " + M("f(u_n) \\to f(" + a + ") = " + N(v)) + ".", "image-suite",
[GR("Limite de " + M("u_n") + " ?", a, M(a) + "."), GR("Que vaut " + M("f(" + a + ")") + " ?", v, M(N(v)) + ".")], [TR(a, "C'est la limite de " + M("u_n") + " ; on demande celle de " + M("f(u_n) = f(" + a + ")") + "."), TR([a * a + 1, Math.sqrt(a + 12), 1 + a][t] + b, "b/(n + 1) tend vers 0 : il ne compte pas.")]); };
const coEnt = () => { const lo = r6(ri(-4, 1) + pk([0.2, 0.5, 0.7])), hi = r6(lo + ri(3, 6) + pk([0.1, 0.3, 0.6])), n = Math.floor(hi) - Math.ceil(lo) + 1;
return V("La fonction partie entière " + M("E") + " associe à tout réel " + M("x") + " le plus grand entier inférieur ou égal à " + M("x") + " (" + M("E(2{,}7) = 2") + ", " + M("E(-1{,}3) = -2") + "). En combien de points de l'intervalle " + M("]" + N(lo) + " \\,;\\, " + N(hi) + "[") + " la fonction " + M("E") + " n'est-elle pas continue ?", n,
M("E") + " est constante sur chaque intervalle " + M("[k \\,;\\, k + 1[") + " et fait un saut de 1 en chaque entier : elle est discontinue en chaque entier. Entiers de " + M("]" + N(lo) + " \\,;\\, " + N(hi) + "[") + " : de " + M(Math.ceil(lo)) + " à " + M(Math.floor(hi)) + ", soit " + M(n) + " points.", "partie-entiere",
[GR("Plus petit entier de l'intervalle ?", Math.ceil(lo), M(Math.ceil(lo)) + "."), GR("Plus grand entier de l'intervalle ?", Math.floor(hi), M(Math.floor(hi)) + ".")], [TR(n - 1, "Compte les entiers de " + Math.ceil(lo) + " à " + Math.floor(hi) + " inclus : " + n + "."), TR(n + 1, "Seuls les entiers de l'intervalle comptent.")]); };
plus("continuite", 2, [rt(coExpLn), rt(coSuite)], ["Continuité avec exp, ln ; image d'une suite convergente", ["exp-ln-morceaux", "image-suite"]]);
plus("continuite", 3, [rt(coEnt), rt(coExpLn)], ["Continuité avec exp, ln ; partie entière", ["partie-entiere", "exp-ln-morceaux"]]);
const CUBEtxt = "On considère le cube " + M("ABCDEFGH") + " (face " + M("ABCD") + " en bas, " + M("E") + " au-dessus de " + M("A") + ", " + M("F") + " de " + M("B") + ", " + M("G") + " de " + M("C") + ", " + M("H") + " de " + M("D") + ")";
const VEC = (s) => "\\overrightarrow{" + s + "}", BASE = M(VEC("AB")) + ", " + M(VEC("AD")) + ", " + M(VEC("AE"));
const decCube = () => { const ks = Object.keys(CUBE); let P, Q; do { P = pk(ks); Q = pk(ks); } while (P === Q || P === "A"); const v = CUBE[Q].map((x, i) => x - CUBE[P][i]);
if (v.filter((x) => x !== 0).length < 2) return null;
return VP(CUBEtxt + ". Décompose " + M(VEC(P + Q)) + " dans la base (" + BASE + ") : " + M(VEC(P + Q) + " = a\\," + VEC("AB") + " + b\\," + VEC("AD") + " + c\\," + VEC("AE")) + ". Donne « a ; b ; c ».", v,
"Dans le repère " + M("(A \\,;\\, " + VEC("AB") + ", " + VEC("AD") + ", " + VEC("AE") + ")") + " : " + M(P + P3(CUBE[P])) + " et " + M(Q + P3(CUBE[Q])) + ", donc " + M(VEC(P + Q) + P3(v)) + " : " + M("a = " + v[0] + ",\\ b = " + v[1] + ",\\ c = " + v[2]) + ".", "decomposition-cube",
[GP("Coordonnées de " + M(P) + " (« x ; y ; z ») ?", CUBE[P], M(P3(CUBE[P])) + "."), GP("Coordonnées de " + M(Q) + " ?", CUBE[Q], M(P3(CUBE[Q])) + ".")], [{ v: v.map((x) => -x), m: "C'est le vecteur de " + P + " vers " + Q + " : extrémité − origine." }]); };
const decMil = () => { const S = pk([["F", "G"], ["E", "G"], ["C", "G"], ["B", "G"], ["D", "F"], ["E", "C"], ["H", "F"], ["B", "H"]]), I = CUBE[S[0]].map((x, i) => (x + CUBE[S[1]][i]) / 2), P = pk(["A", "B", "D", "E"]), v = I.map((x, i) => x - CUBE[P][i]);
if (v.every((x) => Number.isInteger(x))) return null;
return VP(CUBEtxt + ". " + M("I") + " est le milieu de " + M("[" + S[0] + S[1] + "]") + ". Décompose " + M(VEC(P + "I")) + " dans la base (" + BASE + ") : donne ses coefficients « a ; b ; c ».", v,
M(S[0] + P3(CUBE[S[0]])) + ", " + M(S[1] + P3(CUBE[S[1]])) + ", donc " + M("I" + P3(I)) + " (moyennes). " + M(P + P3(CUBE[P])) + " : " + M(VEC(P + "I") + P3(v)) + ", soit " + M(VEC(P + "I") + " = " + [[v[0], "AB"], [v[1], "AD"], [v[2], "AE"]].filter((x) => x[0]).map((x, k) => (k && x[0] > 0 ? "+ " : "") + (x[0] === 1 ? "" : x[0] === -1 ? "-" : N(x[0])) + VEC(x[1])).join(" ")) + ".", "decomposition-milieu",
[GP("Coordonnées de " + M("I") + " ?", I, M(P3(I)) + ".")], []); };
const baseQ = () => { const ks = ["B", "C", "D", "E", "F", "G", "H"], T = sh(ks).slice(0, 3), U = T.map((k) => CUBE[k]);
const det = U[0][0] * (U[1][1] * U[2][2] - U[1][2] * U[2][1]) - U[0][1] * (U[1][0] * U[2][2] - U[1][2] * U[2][0]) + U[0][2] * (U[1][0] * U[2][1] - U[1][1] * U[2][0]), base = det !== 0;
const opts = [["Oui : ils ne sont pas coplanaires, ils forment une base.", base, "Les points " + M("A") + ", " + T.join(", ") + " sont dans un même plan : les vecteurs sont coplanaires."], ["Non : ils sont coplanaires (les points " + M("A") + ", " + T.map((k) => M(k)).join(", ") + " sont dans un même plan).", !base, "Aucun plan ne contient les quatre points " + M("A") + ", " + T.join(", ") + "."]];
return choose(CUBEtxt + ". Les vecteurs " + T.map((k) => M(VEC("A" + k))).join(", ") + " forment-ils une base de l'espace ?", opts,
base ? "Les points " + M("A") + ", " + T.map((k) => M(k)).join(", ") + " ne sont pas dans un même plan : les trois vecteurs ne sont pas coplanaires, ils forment une base." : "Les points " + M("A") + ", " + T.map((k) => M(k)).join(", ") + " sont dans un même plan (une face ou un plan diagonal du cube) : les vecteurs sont coplanaires, ce n'est pas une base.", "base-cube"); };
plus("colin", 1, [rt(decCube), rt(baseQ)], ["Décomposer dans une base du cube ; reconnaître une base", ["decomposition-cube", "base-cube"]]);
plus("colin", 2, [rt(decMil), rt(decCube)], ["Décomposer dans une base du cube ; reconnaître une base", ["decomposition-milieu", "decomposition-cube"]]);

if (typeof REF_FR !== "undefined") {
const F = {
"Tle.SP.01": { "binomiale": ["binomial-chemins", "au-moins-un-de", "au-moins-un-grele", "au-moins-un-spam"] },
"Tle.SP.02": { "binomiale": ["loi-germe", "loi-réussit", "esperance-graines", "esperance-lancers", "esperance-questions", "esperance-vols", "controle-esperance", "graines-esperance", "qcm-esperance", "vraifaux-esperance", "variance", "ecart-type", "controle-sigma", "graines-sigma", "penalties-sigma", "qcm-sigma", "vraifaux-sigma"] },
"Tle.SP.03": { "binomiale": ["retrouver-n", "retrouver-p", "taille-minimale", "au-moins-deux", "graines-aumoins", "penalties-aumoins", "qcm-aumoins", "archer3", "botanique", "flechettes", "grattage", "serveur", "tennis"] },
"Tle.SP.04": { "binomiale": ["binomial-delegation", "binomial-mains", "coefficient-pile", "controle-pk", "graines-pk", "penalties-pk", "graines-extreme", "penalties-extreme", "qcm-extreme", "vraifaux-extreme", "au-plus-un", "controle-auplus", "graines-auplus", "penalties-auplus", "qcm-auplus"] },
"Tle.AG.03": { "vect3d": ["combinaison", "chasles", "parallelogramme", "centre-gravite"], "colin": ["decomposition", "decomposition-cube"] },
"Tle.AG.04": { "colin": ["decomposition", "coplanaires", "coplanaires-x", "decomposition-cube", "decomposition-milieu"] },
"Tle.AG.06": { "colin": ["facteur", "colin-m", "coplanaires", "coplanaires-x", "base-cube"] },
"Tle.AG.07": { "colin": ["decomposition", "decomposition-cube", "decomposition-milieu"] },
"Tle.AG.08": { "colin": ["alignes", "alignes-deux", "laser", "facteur", "colin-m", "colin-parametre", "coplanaires"], "vect3d": ["milieu", "composantes", "symetrique", "parallelogramme", "cube-milieu-arete", "cube-centre-face", "cube-centre", "norme", "norme-inconnue"] },
"Tle.AG.16": { "posrel": ["droite-plan", "droite-AB-plan", "secantes-m", "deux-plans", "droite-contenue"], "colin": ["coplanaires-x", "colin-parametre", "decomposition", "base-cube"] },
"Tle.AG.05": { "posrel": ["plans-paralleles", "deux-plans", "droite-plan", "droite-AB-plan", "ombre", "parallele-m", "droite-contenue", "secantes-m", "droite-orthogonale-m"] },
"Tle.AG.01": { "denombr": ["tenue", "glace", "menu", "trajet", "code", "cadenas", "complement", "diagonales"], "combi": ["puissance-cadenas", "puissance-code", "puissance-qcm", "au-moins-une", "cote-a-cote"] },
"Tle.AG.02": { "denombr": ["code-diff", "election", "file", "livres", "podium", "relais", "poignees", "tournoi", "tournoi-ar"], "combi": ["course", "podium", "bureau", "etagere", "tierce", "photo", "anagramme", "chiffres-distincts", "groupe-livres", "groupe-loto", "combinaisons-deleg", "combinaisons-mains", "combinaisons-pizza", "comite-exact", "poignees-inverse"] },
"Tle.AN.13": { "lnfr": ["proprietes", "puissance", "ln-egal", "exp-egal", "ln-affine", "domaine-equation", "changement-variable", "ineq-ln-inf", "ineq-ln-sup", "ineq-exp-sup"], "lnexp": ["exp-affine", "exp-simple", "ln-affine", "ln-puissance", "ln-somme"] },
"Tle.AN.14": { "lnfr": ["seuil-abonnes", "seuil-capital", "seuil-population", "seuil-lac", "seuil-medicament", "seuil-voiture"], "etudelnexp": ["zero-ln", "zero-ln-quadratique", "min-exp-param"] },
"Tle.AN.06": { "lnexp": ["derivee-exp", "derivee-ln", "exp-compose", "exp-quadratique", "ln-compose", "produit-exp", "produit-ln", "produit-x2ln"] },
"Tle.AN.07": { "etudelnexp": ["lim-exp-puissance", "lim-ln-x", "domaine-ln", "max-ln-sur-x", "min-affine-exp", "min-xlnx", "min-xn-ln", "min-exp-param"], "derivcomp": ["grande-roue", "maree", "produit-composee", "racine-expression"], "lnexp": ["minimum-ln", "maximum-exp", "ln-sur-x", "tangente-exp", "tangente-ln"] },
"Tle.AN.09": { "etudefct": ["variation-fprime-exp", "extremum-fprime", "maximum-cubique", "nombre-solutions", "quartique-palier"], "derivseconde": ["convexite-signe", "lecture-seconde", "concave-cubique", "convexe-cubique", "inflexion-cubique", "point-inflexion"] },
"Tle.AN.08": { "derivseconde": ["inegalite-convexite-carre", "inegalite-convexite-exp", "inegalite-convexite-ln", "inegalite-convexite-racine", "tangente-inflexion"] },
"Tle.AN.10": { "derivseconde": ["lecture-seconde", "valeur-seconde", "concave-cubique", "convexe-cubique", "inflexion-cloche", "inflexion-cubique", "point-inflexion", "inflexion-quartique", "parametre-inflexion", "convexite-signe"] },
"Tle.AG.09": { "pscal3d": ["calcul", "orthogonal-m", "rectangle-m", "angle", "angle-triangle", "pave-arete", "pave-base", "pave-face", "nature-uv", "projection-longueur"], "distances": ["aire-rectangle", "aire-formule", "cable"] },
"Tle.AG.10": { "distances": ["projete-distance-plan", "projete-distance-drone", "projete-distance-lampe", "point-droite", "cable", "projete-H"], "pscal3d": ["pied-droite", "projection-vecteur", "projection-longueur"] },
"Tle.AG.11": { "distances": ["aire-rectangle", "aire-formule", "tetraedre-projete", "cable"] },
"Tle.AG.15": { "distances": ["projete-donne", "projete-t", "projete-H"], "pscal3d": ["pied-droite", "projection-vecteur"] },
"Tle.AG.12": { "pscal3d": ["orthogonal-m", "rectangle-m", "nature-uv", "pave-arete", "pave-base", "pave-face"], "plans": ["mediateur", "mediateur-antennes", "orthogonal-droite", "plans-perpendiculaires"] },
"Tle.AG.14": { "plans": ["point-plan-m", "normal-lu", "trace-axe", "trace-plan", "parallele", "toit", "orthogonal-droite", "trois-points"] },
"Tle.AN.18": { "eqdiff": ["equilibre", "ay-plus-b", "chute", "refroidissement", "solution-constante", "y-egal-ky", "trouver-k", "solution-qcm", "verifier"] },
"Tle.AN.19": { "eqdiff": ["ay-plus-f-affine", "ay-plus-f-donnee", "ay-plus-f-exp", "verifier"] },
"Tle.AN.20": { "integrale": ["aire-trapeze", "constante", "moyenne", "moyenne-temperature"] },
"Tle.AN.21": { "integrale": ["polynome", "racine", "inverse-carre", "cosinus-constante", "sinus", "cosinus-2x", "affine-puissance", "chasles", "bornes-inversees", "linearite", "borne-quadratique", "borne-cube"], "lnexp": ["integrale-exp", "integrale-inverse"] },
"Tle.AN.25": { "integrale": ["moyenne", "moyenne-temperature", "freinage", "debit"] },
"Tle.AN.04": { "suitelim": ["quotient-affine", "quotient-puissance", "quotient-carre", "geo-limite", "croissance-comparee"] },
"Tle.AN.01": { "suitelim": ["convergence-monotone-maj", "convergence-monotone-min", "croissante-non-majoree", "geo-limite", "quotient-affine", "quotient-puissance", "quotient-carre", "croissance-comparee"] },
"Tle.AN.03": { "suitelim": ["balle", "doses", "arith-geo", "suite-auxiliaire", "point-fixe-ag", "seuil-limite"] },
"Tle.AN.12": { "tvi": ["point-fixe"], "suitelim": ["point-fixe-ag", "convergence-monotone-maj", "convergence-monotone-min", "arith-geo"], "continuite": ["image-suite"] },
"Tle.AN.11": { "tvi": ["entiers-atteints", "tableau-limites", "encadrement-cube", "dichotomie", "balayage", "encadrement-exp", "nb-cubique", "ln-x", "tvi-qcm-au-moins", "tvi-qcm-rien", "tvi-tableau", "tvi-arrondi"], "continuite": ["prolongement", "lecture-hauteur", "affine-morceaux", "lecture-saut", "parametre-deux-cotes", "parabole-droite", "tarif-kWh", "tarif-Go", "tarif-h", "tarif-km", "trois-morceaux", "parametre-carres", "prolongement-racine", "exp-ln-morceaux", "partie-entiere"] },
"Tle.SP.05": { "sommeva": ["esperance-somme", "variance-somme", "des-V", "des-E", "moyenne-echantillon", "bernoulli-piece", "bernoulli-serveur", "bernoulli-sondage", "jeu-repete"] },
"Tle.SP.06": { "sommeva": ["esperance-somme", "des-E", "lineaire-esperance", "moyenne-echantillon", "jeu-repete"] },
"Tle.SP.07": { "sommeva": ["variance-somme", "des-V", "lineaire-variance", "lineaire-ecart-type", "bienayme", "concentration-n", "minoration"] },
"Tle.AN.15": { "trigfr": ["equation-sin", "inequation-sin", "inequation-cos", "nb-solutions-sin", "nb-solutions-cos", "valeur"] },
"Tle.AN.16": { "trigfr": ["derivee", "derivee-compose-cos", "derivee-compose-sin", "etude", "periode-sin", "periode-cos", "parite-paire", "parite-impaire", "parite-ni", "limite"] },
"Tle.AN.17": { "lnexp": ["u-prime-exp", "u-prime-sur-u"] },
};
const Q = { "Tle.AN.07": ["lnexp"], "Tle.AN.17": ["lnexp"], "Tle.AN.21": ["lnexp"], "Tle.AN.11": ["continuite"], "Tle.AN.12": ["continuite"] };
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}



globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 12: ["binom", "autoea"] });






globalThis.FR_SHOW = Object.assign(globalThis.FR_SHOW || {}, { 12: ["factor", "distrib", "idrem", "eq2", "puiss", "tabsignes"] });
globalThis.NOFR12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
globalThis.TECH12 = T12; globalThis.COMPS12 = C12;
globalThis.PRETFR12 = (globalThis.PRETFR12 || []).concat(Object.keys(L12).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[12]) for (const id of Object.keys(L12)) delete UPFR[12][id];
for (const id of Object.keys(L12)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L12[id][lv]) continue; const f = () => NOFR12(id, lv); f.fr = [12]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined" && T12[id] && T12[id].length) getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12[id]) getter(COMPS, id, C12[id]); }
})();

