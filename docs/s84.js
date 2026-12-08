










(function () {
if (typeof VARX === "undefined" || typeof FIG === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const nz = (a, b) => R.nz(a, b);
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const rT = (v) => ratT(v);
const D = (v) => nb(Math.round(v * 1e6) / 1e6);
const sqf = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
const radT = (n) => { const [k, m] = sqf(n); return m === 1 ? String(k) : (k === 1 ? "" : k) + "\\sqrt{" + m + "}"; };
const radC = (n) => { const [k, m] = sqf(n); return m === 1 ? String(k) : (k === 1 ? "" : k) + "√" + m; };
const TR = (v, m) => ({ v, m });
const keep = (value, traps) => (traps || []).filter((t) => t && (t.spec || (isFinite(t.v) && Math.abs(t.v - value) > 1e-6)));
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [12] }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; if (o.choix) x.choix = o.choix; return x; };
const QP = (q, vals, sol, o = {}) => { const x = { q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.map(rT).join(" ; ") }; if (o.fig) x.fig = o.fig; return x; };
const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
return Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
{ ctx: o.ctx, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ").")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean), shownOk: true, choix: opts.length }); };
const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
const O = (id, lv, ...ctxs) => ctxs.map((c) => old(id, lv, [c]));
const L12 = {}, T12 = {}, C12L = {};
const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41]];


const echelleGlisse = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk([[7, 24, 25], [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), k = pk([0.1, 0.2, 0.25, 0.5]), L = c * k, x0 = a * k, h0 = b * k, dh = pk([0.2, 0.3, 0.4, 0.5]); const h1 = h0 - dh; if (h1 <= x0) continue;
const x1 = Math.sqrt(L * L - h1 * h1), v = Math.round((x1 - x0) * 100) / 100; if (v <= 0.05) continue;
return Qv("Une échelle de " + M(D(L) + "\\ \\text{m}") + " est appuyée contre un mur vertical, son pied à " + M(D(x0) + "\\ \\text{m}") + " du mur. Le haut de l'échelle glisse de " + M(D(dh) + "\\ \\text{m}") + " vers le bas. De combien le pied de l'échelle s'éloigne-t-il du mur (en m, au centième) ?", v,
"Avant : hauteur " + M("\\sqrt{" + D(L) + "^2 - " + D(x0) + "^2} = " + D(h0)) + " m. Après : hauteur " + M(D(h1)) + " m, pied à " + M("\\sqrt{" + D(L) + "^2 - " + D(h1) + "^2} \\approx " + D(Math.round(x1 * 100) / 100)) + " m. Écart " + M("\\approx " + D(v)) + " m.",
{ ctx: "echelle-glisse", round: 0.011, fig: FIG.rightTriangle(["pied : " + D(x0) + " m", "mur", D(L) + " m"]), guide: [GS("Hauteur atteinte au départ (en m) ?", h0, M(D(h0)) + "."), GS("Distance du pied au mur après le glissement (en m, au centième) ?", Math.round(x1 * 100) / 100, M(D(Math.round(x1 * 100) / 100)) + ".", 0.011), GS("Écart (en m) ?", v, M(D(v)) + ".", 0.011)],
traps: [TR(dh, "Le pied ne recule pas d'autant que le haut descend : recalcule avec Pythagore."), TR(Math.round(x1 * 100) / 100, "C'est la nouvelle distance au mur ; on demande de combien elle a augmenté.")] }); } return null; };
const repereParam = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk(TRIPLES.slice(0, 6)), x1 = nz(-4, 4), y1 = nz(-4, 4), sw = R.rand() < 0.5, dx = sw ? b : a, dy = sw ? a : b, y = y1 + dy;
return Qv("Dans un repère orthonormé, " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + (x1 + dx) + " \\,;\\, y)") + ", avec " + M("y > " + y1) + ". Pour quelle valeur de " + M("y") + " a-t-on " + M("AB = " + c) + " ?", y,
M("AB^2 = " + dx + "^2 + (y - " + par(y1) + ")^2 = " + c * c) + ", donc " + M("(y - " + par(y1) + ")^2 = " + dy * dy) + ", " + M("y - " + par(y1) + " = " + dy) + " (car " + M("y > " + y1) + ") : " + M("y = " + y) + ".",
{ ctx: "repere-param", guide: [GS("Écart vertical " + M("y - " + par(y1)) + " ?", dy, M("\\sqrt{" + c * c + " - " + dx * dx + "} = " + dy) + "."), GS(M("y") + " = ?", y, M(y) + ".")], traps: [TR(y1 - dy, "On cherche y > " + y1 + "."), TR(dy, "C'est l'écart vertical ; ajoute " + y1 + ".")] }); } return null; };
const repereIsocele = () => { for (let t = 0; t < 30; t++) { const ax = nz(-5, 5), ay = nz(-5, 5), dx = ri(1, 5), dy = ri(1, 5); if (dx === dy) continue; const n = dx * dx + dy * dy;
return Qv("Dans un repère orthonormé (unité : 1 cm), " + M("A(" + ax + " \\,;\\, " + ay + ")") + ", " + M("B(" + (ax + dx) + " \\,;\\, " + (ay + dy) + ")") + " et " + M("C(" + (ax + dx) + " \\,;\\, " + (ay - dy) + ")") + ". Le triangle " + M("ABC") + " est isocèle. Longueur de ses deux côtés égaux (valeur exacte, touche √, en cm) ?", Math.sqrt(n),
M("AB^2 = " + dx + "^2 + " + dy + "^2 = " + n) + " et " + M("AC^2 = " + dx + "^2 + " + par(-dy) + "^2 = " + n) + " : " + M("AB = AC = " + radT(n)) + " cm (et " + M("BC = " + 2 * dy) + " cm).",
{ ctx: "repere-isocele", radical: true, canon: radC(n), guide: [GS(M("AB^2") + " = ?", n, M(n) + "."), GS(M("AB") + " (valeur exacte) ?", Math.sqrt(n), M(radT(n)) + ".")], traps: [TR(2 * dy, "BC est la base ; les côtés égaux sont AB et AC."), TR(n, "C'est AB² ; prends la racine.")] }); } return null; };
add("pyth", 1, O("pyth", 2, "hyp-exact", "cath-exact", "repere", "erreur", "rampe-sol", "parc"));
add("pyth", 2, O("pyth", 2, "tyrolienne", "terrain").concat(O("pyth", 3, "jogging", "perimetre", "isorect", "rampe", "toboggan"), [repereIsocele]));
add("pyth", 3, O("pyth", 3, "hauteur-angle-droit", "carrecercle").concat([echelleGlisse, repereParam]));
T12.pyth = [["Calculer un côté (valeur exacte), repérer l'hypoténuse", ["hyp-exact", "cath-exact", "erreur"]], ["Distance dans un repère", ["repere", "repere-isocele", "repere-param"]], ["Problèmes concrets (rampe, parc, câble, échelle)", ["rampe-sol", "parc", "tyrolienne", "terrain", "jogging", "rampe", "toboggan", "echelle-glisse"]], ["Figures (isocèle rectangle, hauteur, carré inscrit, périmètre)", ["perimetre", "isorect", "hauteur-angle-droit", "carrecercle"]]];
C12L.pyth = ["Côté exact, hypoténuse, distance dans un repère, raccourci", "Câble, terrains, périmètre, isocèle rectangle, triangle isocèle dans un repère", "Hauteur relative à l'hypoténuse, carré inscrit, échelle qui glisse, point à distance donnée"];


const paveInconnue = () => { const [a, b, d, h, L] = pk([[6, 8, 10, 24, 26], [3, 4, 5, 12, 13], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [12, 16, 20, 15, 25]]);
return Qv("Un pavé droit a une base rectangulaire de " + M(a) + " cm sur " + M(b) + " cm, et sa grande diagonale (d'un sommet au sommet opposé) mesure " + M(L) + " cm. Calcule sa hauteur (en cm).", h,
"Diagonale de la base : " + M("\\sqrt{" + a + "^2 + " + b + "^2} = " + d) + " ; puis " + M("h = \\sqrt{" + L + "^2 - " + d + "^2} = " + h) + " cm.",
{ ctx: "pave-inconnue", fig: FIG.box(a + " cm", b + " cm", "?"), guide: [GS("Diagonale de la base (en cm) ?", d, M(d) + "."), GS("Hauteur (en cm) ?", h, M(h) + ".")], traps: [TR(Math.sqrt(L * L - a * a), "Il faut d'abord la diagonale de la base, puis le triangle rectangle vertical.")] }); };
add("pythfig", 1, O("pythfig", 2, "rect-exact", "equi", "pave", "cube").concat(O("pythfig", 3, "conegen")));
add("pythfig", 2, O("pythfig", 2, "trapeze-rect", "armoire").concat(O("pythfig", 3, "hexagone", "pave-exact", "conehaut")));
add("pythfig", 3, O("pythfig", 3, "chalet", "louvre", "pyrhaut").concat([paveInconnue]));
T12.pythfig = [["Figures planes (rectangle, triangle équilatéral, trapèze, hexagone, façade)", ["rect-exact", "equi", "trapeze-rect", "hexagone", "chalet"]], ["Diagonales d'un pavé, d'un cube", ["pave", "cube", "pave-exact", "armoire", "pave-inconnue"]], ["Cône et pyramide (hauteur, génératrice, apothème)", ["conegen", "conehaut", "pyrhaut", "louvre"]]];
C12L.pythfig = ["Diagonales (rectangle, pavé, cube), équilatéral, génératrice", "Trapèze rectangle, armoire, hexagone, pavé exact, hauteur du cône", "Façade de chalet, Louvre, hauteur de pyramide, hauteur d'un pavé"];


const papillonPerim = () => { for (let t = 0; t < 30; t++) { const k = pk([1.5, 2, 2.5, 3, 0.5]), CD = ri(3, 9), CE = ri(3, 9), DE = ri(3, 9); if (CD + CE <= DE || CD + DE <= CE || CE + DE <= CD) continue; const CA = CD * k, CB = CE * k, AB = DE * k;
return Qv("Les droites " + M("(AD)") + " et " + M("(BE)") + " se coupent en " + M("C") + " (configuration papillon), et " + M("(DE) \\parallel (AB)") + ". On donne " + M("CA = " + D(CA)) + ", " + M("CB = " + D(CB)) + ", " + M("AB = " + D(AB)) + " et " + M("CD = " + CD) + " (en cm). Calcule le périmètre du triangle " + M("CDE") + " (en cm).", CD + CE + DE,
"Rapport " + M("\\frac{CD}{CA} = \\frac{" + CD + "}{" + D(CA) + "} = " + rT(1 / k)) + " ; " + M("CE = " + D(CB) + " \\cdot " + rT(1 / k) + " = " + CE) + ", " + M("DE = " + D(AB) + " \\cdot " + rT(1 / k) + " = " + DE) + ". Périmètre " + M(CD + " + " + CE + " + " + DE + " = " + (CD + CE + DE)) + " cm.",
{ ctx: "papillon-perimetre", guide: [GS("Rapport " + M("\\frac{CD}{CA}") + " ?", 1 / k, M(rT(1 / k)) + "."), GS(M("CE") + " ?", CE, M(CE) + "."), GS(M("DE") + " ?", DE, M(DE) + "."), GS("Périmètre ?", CD + CE + DE, M(CD + CE + DE) + ".")],
traps: [TR(CA + CB + AB, "C'est le périmètre de CAB ; on demande celui de CDE."), TR((CA + CB + AB) * k, "Le petit triangle a des côtés DIVISÉS par " + D(k) + ".")] }); } return null; };
const reciproque = () => { for (let t = 0; t < 30; t++) { const AD = ri(2, 8), DB = ri(2, 10), AE = ri(2, 8), par2 = R.rand() < 0.5, EC = par2 ? (AE * DB) / AD : (AE * DB) / AD + pk([-1, 1]); if (!Number.isInteger(EC * 2) || EC <= 0 || AD === AE) continue;
return choose("Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + " et " + M("E \\in [AC]") + ", avec " + M("AD = " + AD) + ", " + M("DB = " + DB) + ", " + M("AE = " + AE) + " et " + M("EC = " + D(EC)) + " (en cm). Les droites " + M("(DE)") + " et " + M("(BC)") + " sont-elles parallèles ?",
[["Oui, car " + M("\\frac{AD}{AB} = \\frac{AE}{AC}"), par2, "les rapports " + M("\\frac{AD}{AB}") + " et " + M("\\frac{AE}{AC}") + " sont différents."], ["Non, car " + M("\\frac{AD}{AB} \\neq \\frac{AE}{AC}"), !par2, "les rapports sont égaux : réciproque de Thalès."], ["On ne peut pas savoir sans mesurer un angle", false, "la réciproque de Thalès suffit : on compare les rapports."]],
M("\\frac{AD}{AB} = \\frac{" + AD + "}{" + (AD + DB) + "}") + " et " + M("\\frac{AE}{AC} = \\frac{" + AE + "}{" + D(AE + EC) + "}") + " : " + (par2 ? "égaux, donc parallèles (réciproque de Thalès)." : "différents, donc pas parallèles (sinon Thalès donnerait l'égalité)."),
{ ctx: "reciproque", fig: FIG.thales([]), guide: [GS(M("\\frac{AD}{AB}") + " (valeur) ?", AD / (AD + DB), M(rT(AD / (AD + DB))) + ".")] }); } return null; };
const thalesEq2 = () => { for (let t = 0; t < 30; t++) { const x = ri(2, 9), c = ri(1, 5), AE = ri(2, 9), DB = (x * (x + c)) / AE; if (!Number.isInteger(DB) || DB === x) continue;
return Qv("Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On a " + M("AD = x") + ", " + M("DB = " + DB) + ", " + M("AE = " + AE) + " et " + M("EC = x + " + c) + " (en cm). Calcule " + M("x") + " (" + M("x > 0") + ").", x,
"Thalès : " + M("\\frac{AD}{DB} = \\frac{AE}{EC}") + ", " + M("\\frac{x}{" + DB + "} = \\frac{" + AE + "}{x + " + c + "}") + ", donc " + M("x(x + " + c + ") = " + DB * AE) + ", " + M("x^2 + " + c + "x - " + DB * AE + " = 0") + " : " + M("x = " + x) + " (l'autre solution est négative).",
{ ctx: "thales-eq2", fig: FIG.thales([]), guide: [GS("Produit en croix : " + M("x(x + " + c + ")") + " = ?", DB * AE, M(DB + " \\cdot " + AE + " = " + DB * AE) + "."), GS(M("x") + " (positif) ?", x, M(x) + ".")], traps: [TR(-(x + c), "Une longueur est positive.")] }); } return null; };
add("thales", 1, O("thales", 2, "decimal", "semblables-aire", "erreur", "DB", "papillon-dec", "homme-ombre"));
add("thales", 2, O("thales", 3, "trapeze", "equation", "riviere", "etang", "papillon-somme"));
add("thales", 3, O("thales", 3, "puits").concat([papillonPerim, reciproque, thalesEq2]));
T12.thales = [["Triangles emboîtés : calculer une longueur", ["decimal", "DB", "erreur", "trapeze", "equation", "thales-eq2"]], ["Configuration papillon", ["papillon-dec", "papillon-somme", "papillon-perimetre"]], ["Mesures indirectes (ombre, rivière, étang, puits)", ["homme-ombre", "riviere", "etang", "puits"]], ["Triangles semblables : aires", ["semblables-aire"]], ["Réciproque : droites parallèles ?", ["reciproque"]]];
C12L.thales = ["Emboîtés, papillon, ombre, aires de triangles semblables, erreur", "Trapèze, équation, rivière, étang, papillon en deux étapes", "Puits, papillon et périmètre (E8.1), réciproque, équation du 2e degré"];


const volumeLongueur = () => { const [p, q] = pk([[2, 3], [3, 5], [2, 5], [3, 4], [4, 5]]), u = ri(2, 6), H = q * u * pk([1, 2]), V = q ** 3 * pk([2, 4, 10]), v = (V * p ** 3) / q ** 3, h = (H * p) / q;
return Qv("Deux statuettes semblables ont des volumes de " + M(D(V) + "\\ \\text{cm}^3") + " et " + M(D(v) + "\\ \\text{cm}^3") + ". La grande mesure " + M(H) + " cm de haut. Quelle est la hauteur de la petite (en cm) ?", h,
"Rapport des volumes " + M("k^3 = \\frac{" + D(v) + "}{" + D(V) + "} = \\frac{" + p ** 3 + "}{" + q ** 3 + "}") + ", donc " + M("k = \\frac{" + p + "}{" + q + "}") + " ; hauteur " + M(H + " \\cdot \\frac{" + p + "}{" + q + "} = " + D(h)) + " cm.",
{ ctx: "volume-longueur", guide: [GS("Rapport des longueurs " + M("k") + " (petite / grande) ?", p / q, M("\\sqrt[3]{\\frac{" + p ** 3 + "}{" + q ** 3 + "}} = \\frac{" + p + "}{" + q + "}") + "."), GS("Hauteur de la petite (en cm) ?", h, M(D(h)) + ".")], traps: [TR((H * p ** 3) / q ** 3, "Le rapport des volumes est k³ : il faut la racine cubique pour les longueurs."), TR((H * p * p) / (q * q), "k² est le rapport des aires.")] }); };
const aireVolume = () => { const [p, q] = pk([[2, 3], [3, 5], [3, 4], [1, 2], [2, 5]]), Ap = p * p * pk([1, 2, 3]), Aq = (Ap * q * q) / (p * p), vp = p ** 3 * pk([2, 3, 5]), vq = (vp * q ** 3) / p ** 3;
return Qv("Deux récipients semblables ont des bases d'aires " + M(D(Ap) + "\\ \\text{cm}^2") + " et " + M(D(Aq) + "\\ \\text{cm}^2") + ". Le petit contient " + M(D(vp) + "\\ \\text{cm}^3") + ". Combien contient le grand (en cm³) ?", vq,
M("k^2 = \\frac{" + D(Aq) + "}{" + D(Ap) + "} = \\frac{" + q * q + "}{" + p * p + "}") + ", " + M("k = \\frac{" + q + "}{" + p + "}") + ", " + M("k^3 = \\frac{" + q ** 3 + "}{" + p ** 3 + "}") + " : " + M(D(vp) + " \\cdot \\frac{" + q ** 3 + "}{" + p ** 3 + "} = " + D(vq)) + " cm³.",
{ ctx: "aire-volume", guide: [GS("Rapport des longueurs " + M("k") + " (grand / petit) ?", q / p, M(rT(q / p)) + "."), GS("Volume du grand (en cm³) ?", vq, M(D(vq)) + ".")], traps: [TR((vp * q * q) / (p * p), "Les volumes sont multipliés par k³, pas par k² (rapport des aires).")] }); };
const homRepere = () => { for (let t = 0; t < 30; t++) { const cx = nz(-3, 3), cy = nz(-3, 3), k = pk([2, 3, -2, -1, -3]), ax = cx + nz(-2, 2), ay = cy + nz(-2, 2), bx = cx + nz(-3, 3), by = cy + nz(-3, 3); if (ax === bx && ay === by) continue;
const A2 = [cx + k * (ax - cx), cy + k * (ay - cy)], B2 = [cx + k * (bx - cx), cy + k * (by - cy)];
return QP("Une homothétie de centre " + M("C(" + cx + " \\,;\\, " + cy + ")") + " envoie " + M("A(" + ax + " \\,;\\, " + ay + ")") + " sur " + M("A'(" + A2[0] + " \\,;\\, " + A2[1] + ")") + ". Quelle est l'image " + M("B'") + " de " + M("B(" + bx + " \\,;\\, " + by + ")") + " ? Réponds « x ; y ».", B2,
"Rapport : " + M("\\overrightarrow{CA'} = (" + (A2[0] - cx) + " \\,;\\, " + (A2[1] - cy) + ") = " + k + " \\cdot (" + (ax - cx) + " \\,;\\, " + (ay - cy) + ")") + ", donc " + M("k = " + k) + ". " + M("\\overrightarrow{CB} = (" + (bx - cx) + " \\,;\\, " + (by - cy) + ")") + " : " + M("B' = (" + cx + " + " + par(k * (bx - cx)) + " \\,;\\, " + cy + " + " + par(k * (by - cy)) + ") = (" + B2[0] + " \\,;\\, " + B2[1] + ")") + ".",
{ ctx: "hom-repere", guide: [GS("Rapport " + M("k") + " ?", k, M(k) + "."), { ask: "Coordonnées de " + M("B'") + " ?", spec: { kind: "pair", values: B2 }, sol: M("(" + B2[0] + " ; " + B2[1] + ")") + "." }], traps: [{ spec: { kind: "pair", values: [k * bx, k * by] }, m: "Le centre n'est pas l'origine : on part de C." }] }); } return null; };
add("simil", 1, O("simil", 2, "perimetre", "aire", "erreur", "hom-longueur", "hom-neg", "hom-centre"));
add("simil", 2, O("simil", 2, "kdepuisaire", "erreur").concat(O("simil", 3, "hom-kneg", "homothetie", "hom-aire", "aire-perimetre", "hom-trouve-centre")));
add("simil", 3, O("simil", 3, "maquette").concat([volumeLongueur, aireVolume, homRepere]));
T12.simil = [["Rapport et longueurs (agrandissement, homothétie)", ["perimetre", "hom-longueur", "kdepuisaire", "hom-kneg", "homothetie", "volume-longueur"]], ["Aires et volumes (k², k³)", ["aire", "erreur", "hom-aire", "aire-perimetre", "maquette", "aire-volume"]], ["Homothétie dans un repère", ["hom-neg", "hom-centre", "hom-trouve-centre", "hom-repere"]]];
C12L.simil = ["Périmètre, aire, erreur, homothétie (longueur, image)", "k depuis les aires, k négatif, AA', aire de l'image, centre", "Maquette, volumes → longueurs, aires → volumes, image dans un repère"];


const testChoix = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk(TRIPLES), k = pk([1, 2, 0.5]), ok = [a * k, b * k, c * k], bad1 = [a * k, b * k, c * k + 1], bad2 = [a * k + 1, b * k, c * k], o = [[ok, true], [bad1, false], [bad2, false]].sort(() => R.rand() - 0.5);
return choose("Lequel de ces triangles est rectangle ? (côtés en cm)", o.map(([s, y]) => [M(s.map(D).join(" \\,;\\, ")), y, M(D(s[0]) + "^2 + " + D(s[1]) + "^2 = " + D(s[0] ** 2 + s[1] ** 2) + " \\neq " + D(s[2] ** 2)) + "."]),
M(D(ok[0]) + "^2 + " + D(ok[1]) + "^2 = " + D(ok[2] ** 2) + " = " + D(ok[2]) + "^2") + " : réciproque de Pythagore.", { ctx: "test-choix", guide: [GS("Pour le triangle rectangle, carré du plus grand côté ?", ok[2] ** 2, M(D(ok[2] ** 2)) + ".")] }); } return null; };
const sommetDroit = () => { for (let t = 0; t < 30; t++) { const [a, b] = pk([[3, 4], [1, 2], [2, 3], [1, 3], [2, 4]]), x = nz(-4, 4), y = nz(-4, 4), k = ri(1, 2); const P = [[x, y], [x + a, y + b], [x + a - k * b, y + b + k * a]], perm = [0, 1, 2].sort(() => R.rand() - 0.5), N = ["A", "B", "C"], pts = perm.map((i) => P[i]), right = perm.indexOf(1) + 1;
return choose("Dans un repère, " + pts.map((p, i) => M(N[i] + "(" + p[0] + " \\,;\\, " + p[1] + ")")).join(", ") + ". Le triangle " + M("ABC") + " est rectangle : en quel sommet ?", N.map((n, i) => [M(n), i + 1 === right, "le côté opposé à " + n + " n'est pas le plus long (hypoténuse)."]),
"On calcule " + M("AB^2, BC^2, AC^2") + " ; le plus grand est la somme des deux autres : l'angle droit est en " + M(N[right - 1]) + " (sommet opposé à l'hypoténuse).", { ctx: "sommet-droit", guide: [] }); } return null; };
const pythrecParam = () => { for (let t = 0; t < 30; t++) { const [p, q] = pk([[2, 1], [3, 2], [4, 3], [3, 1], [4, 1], [5, 2]]), x = p * p - q * q, y = 2 * p * q, z = p * p + q * q, [s, m] = x < y ? [x, y] : [y, x], d1 = m - s, d2 = z - s;
return Qv("Un triangle a pour côtés " + M("x") + ", " + M("x + " + d1) + " et " + M("x + " + d2) + " (en cm). Pour quelle valeur de " + M("x") + " est-il rectangle ?", s,
"L'hypoténuse est le plus grand côté : " + M("x^2 + (x + " + d1 + ")^2 = (x + " + d2 + ")^2") + ", soit " + M(poly([1, 2 * d1 - 2 * d2, d1 * d1 - d2 * d2]) + " = 0") + " : " + M("x = " + s) + " (l'autre solution est négative ou nulle).",
{ ctx: "pythrec-param", guide: [{ ask: "Équation réduite (membre de gauche, = 0) :", spec: { kind: "expr", expr: "x^2+(" + (2 * d1 - 2 * d2) + ")*x+(" + (d1 * d1 - d2 * d2) + ")" }, sol: M(poly([1, 2 * d1 - 2 * d2, d1 * d1 - d2 * d2]) + " = 0") + "." }, GS(M("x") + " (positif) ?", s, M(s) + ".")], traps: [TR(d2, "Résous l'équation du 2e degré obtenue.")] }); } return null; };
const obtus = () => { for (let t = 0; t < 30; t++) { const a = ri(4, 12), b = ri(a, 15), c = ri(b + 1, a + b - 1), d = a * a + b * b - c * c; if (d === 0) continue;
return choose("Un triangle a pour côtés " + M(a) + ", " + M(b) + " et " + M(c) + " cm. Comment est son plus grand angle ?", [["aigu", d > 0, M(c + "^2 > " + a + "^2 + " + b + "^2") + " : l'angle est plus grand qu'un droit."], ["obtus", d < 0, M(c + "^2 < " + a + "^2 + " + b + "^2") + " : l'angle est plus petit qu'un droit."], ["droit", false, M(a + "^2 + " + b + "^2 \\neq " + c + "^2") + "."]],
M(a + "^2 + " + b + "^2 = " + (a * a + b * b)) + " et " + M(c + "^2 = " + c * c) + " : " + (d > 0 ? "le carré du plus grand côté est plus PETIT, l'angle opposé est aigu." : "le carré du plus grand côté est plus GRAND, l'angle opposé est obtus."),
{ ctx: "triangle-obtus", guide: [GS(M(a + "^2 + " + b + "^2 - " + c + "^2") + " = ?", d, M(d) + (d > 0 ? " > 0" : " < 0") + ".")] }); } return null; };
const perimHyp = () => { const [a, b, c] = pk(TRIPLES), k = pk([1, 2]), [A, B, C] = [a * k, b * k, c * k], P = A + B + C;
return Qv("Un triangle rectangle a un périmètre de " + M(P) + " cm et une hypoténuse de " + M(C) + " cm. Combien mesure son plus petit côté (en cm) ?", Math.min(A, B),
"Cathètes " + M("x") + " et " + M(P - C + " - x") + " : " + M("x^2 + (" + (P - C) + " - x)^2 = " + C + "^2") + ", " + M(poly([2, -2 * (P - C), (P - C) ** 2 - C * C]) + " = 0") + " : " + M("x = " + A) + " ou " + M("x = " + B) + ". Le plus petit : " + M(Math.min(A, B)) + " cm.",
{ ctx: "perimetre-hyp", guide: [GS("Somme des deux cathètes ?", P - C, M(P + " - " + C + " = " + (P - C)) + "."), GS("Plus petit côté ?", Math.min(A, B), M(Math.min(A, B)) + ".")], traps: [TR(Math.max(A, B), "C'est le plus grand côté de l'angle droit."), TR((P - C) / 2, "Les deux cathètes ne sont pas égales.")] }); };
add("pythrec", 1, O("pythrec", 2, "decimaux", "trouverx", "repere").concat([testChoix]));
add("pythrec", 2, O("pythrec", 3, "cadre", "racines", "menuisier").map((g) => () => { const q = g(); if (q) delete q.fig; return q; }).concat([sommetDroit]));
const repereK = () => { for (let t = 0; t < 40; t++) { const p = nz(-4, 4), q = nz(-4, 4), r = nz(-6, 6), k = (p * p + q * q - r * p) / q; if (!Number.isInteger(k) || r === p || Math.abs(k) > 12) continue;
return Qv("Dans un repère, " + M("A(0 \\,;\\, 0)") + ", " + M("B(" + p + " \\,;\\, " + q + ")") + " et " + M("C(" + r + " \\,;\\, k)") + ". Pour quelle valeur de " + M("k") + " le triangle " + M("ABC") + " est-il rectangle en " + M("B") + " ?", k,
"Rectangle en " + M("B") + " : " + M("AC^2 = AB^2 + BC^2") + ", " + M(r + "^2 + k^2 = " + (p * p + q * q) + " + " + par(r - p) + "^2 + (k - " + par(q) + ")^2") + " ; les " + M("k^2") + " s'éliminent : " + M(2 * q + "k = " + 2 * (p * p + q * q - r * p)) + ", " + M("k = " + k) + ".",
{ ctx: "repere-k", guide: [GS(M("AB^2") + " = ?", p * p + q * q, M(p * p + q * q) + "."), GS(M("k") + " = ?", k, M(k) + ".")], traps: [TR(-k, "Vérifie les signes en développant (k − " + q + ")².")] }); } return null; };
add("pythrec", 3, [pythrecParam, obtus, perimHyp, repereK]);
T12.pythrec = [["Tester si un triangle est rectangle (réciproque)", ["decimaux", "racines", "test-choix", "triangle-obtus"]], ["Dans un repère", ["repere", "sommet-droit", "repere-k"]], ["Problèmes (équerre, côté inconnu)", ["trouverx", "cadre", "menuisier", "pythrec-param", "perimetre-hyp"]]];
C12L.pythrec = ["Décimaux, côté manquant, repère, quel triangle ?", "Cadre, racines, menuisier, sommet de l'angle droit", "Côtés x, x + a, x + b, aigu ou obtus, cathètes par le périmètre, sommet C à placer"];


const EU = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17]];
const pythEuclide = () => { const [a, b, c] = pk([[15, 20, 25], [6, 8, 10], [12, 16, 20], [9, 12, 15], [30, 40, 50]]), p = (a * a) / c;
return Qv("Un triangle est rectangle ; son hypoténuse mesure " + M(c) + " cm et la projection d'une cathète " + M("a") + " sur l'hypoténuse " + M(D(p)) + " cm. Calcule l'AUTRE cathète " + M("b") + " (en cm).", b,
"Euclide : " + M("a^2 = p \\cdot c = " + D(p) + " \\cdot " + c + " = " + a * a) + ", " + M("a = " + a) + " ; Pythagore : " + M("b = \\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " cm (ou " + M("b^2 = (c - p) \\cdot c") + ").",
{ ctx: "pyth-euclide", guide: [GS("Cathète " + M("a") + " ?", a, M(a) + "."), GS("Cathète " + M("b") + " ?", b, M(b) + ".")], traps: [TR(a, "C'est la cathète a ; on demande l'autre.")] }); };
const hauteurSegments = () => { const [a, b, c] = pk(EU), k = pk([1, 2]), A = a * k, B = b * k, C = c * k, h = (A * B) / C, p = (A * A) / C, q = (B * B) / C;
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(D(C)) + " cm et la hauteur relative à l'hypoténuse " + M(D(h)) + " cm. Elle découpe l'hypoténuse en deux segments : combien mesure le plus court (en cm) ?", Math.min(p, q),
"Segments " + M("p") + " et " + M(D(C) + " - p") + " : " + M("p(" + D(C) + " - p) = " + D(h) + "^2 = " + D(h * h)) + " (théorème de la hauteur), " + M("p^2 - " + D(C) + "p + " + D(h * h) + " = 0") + " : " + M("p = " + D(p)) + " ou " + M(D(q)) + ".",
{ ctx: "hauteur-segments", guide: [GS(M("h^2") + " = ?", h * h, M(D(h * h)) + "."), GS("Plus court segment ?", Math.min(p, q), M(D(Math.min(p, q))) + ".")], traps: [TR(Math.max(p, q), "C'est le plus long segment."), TR(C / 2, "Les deux segments ne sont égaux que si le triangle est isocèle.")] }); };
const e83 = () => { const [a, b, c] = pk(EU), k = pk([1, 2]), A = a * k, B = b * k, C = c * k, h = (A * B) / C, p = (A * A) / C, q = (B * B) / C;
return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure " + M(D(h)) + " cm et découpe l'hypoténuse en deux segments dont l'un mesure " + M(D(q)) + " cm. Calcule la plus courte cathète (en cm).", A,
"Hauteur : " + M("h^2 = p \\cdot q") + ", " + M("p = \\frac{" + D(h * h) + "}{" + D(q) + "} = " + D(p)) + " ; hypoténuse " + M(D(C)) + " ; Euclide : " + M("a^2 = p \\cdot c = " + D(p * C)) + ", " + M("a = " + D(A)) + " cm.",
{ ctx: "e83", guide: [GS("Autre segment " + M("p") + " ?", p, M(D(p)) + "."), GS("Hypoténuse ?", C, M(D(C)) + "."), GS("Plus courte cathète ?", A, M(D(A)) + ".")], traps: [TR(B, "C'est la plus longue cathète."), TR(p, "C'est le segment, pas la cathète.")] }); };
const catheteQuad = () => { const [a, b, c] = pk(EU), k = pk([1, 2]), A = a * k, C = c * k, p = (A * A) / C, q = C - p;
return Qv("Dans un triangle rectangle, une cathète mesure " + M(D(A)) + " cm. La hauteur relative à l'hypoténuse découpe celle-ci en deux segments ; celui qui n'est PAS la projection de cette cathète mesure " + M(D(q)) + " cm. Calcule l'hypoténuse (en cm).", C,
"Projection " + M("p") + " de la cathète : Euclide " + M(D(A) + "^2 = p(p + " + D(q) + ")") + ", " + M("p^2 + " + D(q) + "p - " + D(A * A) + " = 0") + ", " + M("p = " + D(p)) + " ; hypoténuse " + M(D(p) + " + " + D(q) + " = " + D(C)) + " cm.",
{ ctx: "cathete-quad", guide: [GS("Projection " + M("p") + " (positive) ?", p, M(D(p)) + "."), GS("Hypoténuse ?", C, M(D(C)) + ".")], traps: [TR(p, "C'est la projection ; ajoute l'autre segment."), TR((A * A) / q, "La cathète se projette sur l'AUTRE segment : a² = p · c, pas a² = q · ….")] }); };
add("euclide", 1, O("euclide", 1, "cathete", "projection", "hauteur").concat([pythEuclide]));
add("euclide", 2, O("euclide", 2, "hypotenuse", "h-aire", "segment").concat([hauteurSegments]));
add("euclide", 3, O("euclide", 3, "ecart", "aire", "perimetre").concat([e83, catheteQuad]));
T12.euclide = [["Théorème d'Euclide (a² = p · c)", ["cathete", "projection", "hypotenuse", "cathete-quad"]], ["Théorème de la hauteur (h² = p · q)", ["hauteur", "segment", "hauteur-segments", "e83"]], ["Combiner avec Pythagore ou l'aire", ["pyth-euclide", "h-aire", "ecart", "aire", "perimetre"]]];
C12L.euclide = ["Cathète, projection, hauteur, puis Pythagore", "Hypoténuse, hauteur par l'aire, segment, segments par l'équation", "Écart, aire, périmètre, hauteur et segment (E8.3), cathète et autre segment"];


const hauteurAngle = () => { const A = ri(35, 80), B = ri(35, 80), C = 180 - A - B; if (C <= 20) return null;
return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + " et " + M("\\widehat{B} = " + B + "°") + ". La hauteur issue de " + M("C") + " coupe " + M("[AB]") + " en " + M("H") + ". Que mesure " + M("\\widehat{ACH}") + " (en degrés) ?", 90 - A,
"Le triangle " + M("ACH") + " est rectangle en " + M("H") + " : " + M("\\widehat{ACH} = 90° - " + A + "° = " + (90 - A) + "°") + ".", { ctx: "hauteur-angle", guide: [GS("Angle " + M("\\widehat{AHC}") + " ?", 90, "Droit : 90°."), GS(M("\\widehat{ACH}") + " ?", 90 - A, M((90 - A) + "°") + ".")], traps: [TR(90 - B, "C'est l'angle BCH."), TR(C, "C'est l'angle C entier.")] }); };
const equiInscrit = () => { const c = 2 * ri(2, 9), v = (c * Math.sqrt(3)) / 6;

const g = g2(c, 6), num = c / g, den = 6 / g;
return Qv("Un triangle équilatéral a des côtés de " + M(c) + " cm. Calcule le rayon de son cercle inscrit (valeur exacte, touche √, en cm).", v,
"Hauteur " + M("h = \\frac{" + c + "\\sqrt{3}}{2}") + " ; le centre est aussi le centre de gravité, aux deux tiers de la hauteur depuis le sommet : " + M("r = \\frac{h}{3} = \\frac{" + c + "\\sqrt{3}}{6}" + (den === 1 ? " = " + num + "\\sqrt{3}" : g > 1 ? " = \\frac{" + (num === 1 ? "" : num) + "\\sqrt{3}}{" + den + "}" : "")) + " cm.",
{ ctx: "equi-inscrit", radical: true, guide: [GS("Hauteur (valeur exacte) ?", (c * Math.sqrt(3)) / 2, M("\\frac{" + c + "\\sqrt{3}}{2}") + "."), GS("Rayon du cercle inscrit ?", v, M("\\frac{h}{3}") + ".")], traps: [TR((c * Math.sqrt(3)) / 3, "C'est le rayon du cercle CIRCONSCRIT (deux tiers de la hauteur)."), TR((c * Math.sqrt(3)) / 2, "C'est la hauteur.")] }); };
add("droitesrem", 1, O("droitesrem", 1, "circonscrit", "GM", "CG").concat([hauteurAngle]));
add("droitesrem", 2, O("droitesrem", 2, "mediane", "hauteur", "bissectrices").concat([equiInscrit]));
add("droitesrem", 3, O("droitesrem", 3, "inscrit", "mediatrice-pythagore", "orthocentre", "AIB", "isocele-G", "equilateral-R"));
T12.droitesrem = [["Centre de gravité (aux deux tiers de la médiane)", ["GM", "CG", "mediane", "isocele-G"]], ["Cercles circonscrit et inscrit, médiatrice", ["circonscrit", "equi-inscrit", "inscrit", "mediatrice-pythagore", "equilateral-R"]], ["Angles : hauteurs, bissectrices, orthocentre", ["hauteur-angle", "hauteur", "bissectrices", "orthocentre", "AIB"]]];
C12L.droitesrem = ["Cercle circonscrit, centre de gravité, angle d'une hauteur", "Médiane, hauteur, bissectrices, cercle inscrit de l'équilatéral", "Cercle inscrit, médiatrice, orthocentre, angle AIB, isocèle, équilatéral"];


const demiEqui = () => { const s = ri(2, 9), w = pk(["hyp", "long"]);
return Qv("Un triangle rectangle a des angles de " + M("30°") + " et " + M("60°") + ". Son plus petit côté mesure " + M(s) + " cm. Calcule " + (w === "hyp" ? "son hypoténuse (en cm)." : "le troisième côté (valeur exacte, touche √, en cm)."), w === "hyp" ? 2 * s : s * Math.sqrt(3),
"C'est un demi-triangle équilatéral de côté " + M(2 * s) + " : hypoténuse " + M(2 * s) + " cm, autre côté = hauteur de l'équilatéral " + M("\\sqrt{" + 2 * s + "^2 - " + s + "^2} = " + s + "\\sqrt{3}") + " cm.",
{ ctx: "demi-equi", radical: w !== "hyp", guide: [GS("Hypoténuse (double du plus petit côté) ?", 2 * s, M(2 * s) + ".")].concat(w === "hyp" ? [] : [GS("Troisième côté ?", s * Math.sqrt(3), M(s + "\\sqrt{3}") + ".")]), traps: [TR(s * Math.sqrt(2), "√2 correspond au demi-carré (45°), pas au 30°–60°–90°.")] }); };
const coteDepuisH = () => { const k = ri(1, 6), h = 3 * k;
return Qv("La hauteur d'un triangle équilatéral mesure " + M(h) + " cm. Calcule son côté (valeur exacte, touche √, en cm).", 2 * k * Math.sqrt(3),
M("h = \\frac{c\\sqrt{3}}{2}") + ", donc " + M("c = \\frac{2h}{\\sqrt{3}} = \\frac{" + 2 * h + "}{\\sqrt{3}} = \\frac{" + 2 * h + "\\sqrt{3}}{3} = " + (2 * k === 1 ? "" : 2 * k) + "\\sqrt{3}") + " cm.",
{ ctx: "cote-depuis-h", radical: true, guide: [GS("Côté (valeur exacte) ?", 2 * k * Math.sqrt(3), M(2 * k + "\\sqrt{3}") + ".")], traps: [TR((h * Math.sqrt(3)) / 2, "On divise par √3/2, on ne multiplie pas."), TR(2 * h, "Le côté n'est pas le double de la hauteur.")] }); };
const carreCercleCote = () => { const r = ri(2, 9);
return Qv("Un carré est inscrit dans un cercle de rayon " + M(r) + " cm. Calcule le côté du carré (valeur exacte, touche √, en cm).", r * Math.sqrt(2),
"La diagonale du carré est un diamètre : " + M(2 * r) + " cm. Diagonale " + M("= c\\sqrt{2}") + ", donc " + M("c = \\frac{" + 2 * r + "}{\\sqrt{2}} = " + r + "\\sqrt{2}") + " cm.", { ctx: "carre-cercle-cote", radical: true,
guide: [GS("Diagonale du carré ?", 2 * r, M(2 * r) + "."), GS("Côté ?", r * Math.sqrt(2), M(r + "\\sqrt{2}") + ".")], traps: [TR(2 * r * Math.sqrt(2), "La diagonale vaut c√2 : on DIVISE par √2."), TR(r, "Le rayon n'est pas le côté.")] }); };
add("exactes", 1, O("exactes", 1, "cote-aire", "h-equi", "diag-carre").concat([demiEqui]));
add("exactes", 2, O("exactes", 2, "aire-equi", "perim-diag", "diag-rect").concat([coteDepuisH]));
add("exactes", 3, O("exactes", 3, "hexagone", "carre-disque", "cube").concat([carreCercleCote]));
T12.exactes = [["Carré : diagonale c√2", ["cote-aire", "diag-carre", "perim-diag", "carre-cercle-cote"]], ["Triangle équilatéral : hauteur c√3/2", ["h-equi", "aire-equi", "cote-depuis-h", "hexagone"]], ["Autres figures (30°–60°–90°, rectangle, cube, disque)", ["demi-equi", "diag-rect", "cube", "carre-disque"]]];
C12L.exactes = ["Côté par l'aire, hauteur de l'équilatéral, diagonale, 30°–60°–90°", "Aire de l'équilatéral, périmètre par la diagonale, rectangle, côté par la hauteur", "Hexagone, carré et disque, cube, carré inscrit dans un cercle"];


const e82 = () => { for (let t = 0; t < 30; t++) { const [W, H] = pk([[8, 6], [16, 12], [24, 10], [30, 16], [24, 18], [18, 24], [24, 14]]);
const side2 = (W / 2) ** 2 + (H / 2) ** 2, s = Math.sqrt(side2); if (!Number.isInteger(s)) continue;
return Qv("Dans un rectangle de " + M(W) + " cm sur " + M(H) + " cm, on joint les milieux des quatre côtés : on obtient un losange. Calcule le périmètre du losange (en cm).", 4 * s,
"Chaque côté du losange est l'hypoténuse d'un triangle rectangle de cathètes " + M(W / 2) + " et " + M(H / 2) + " : " + M("\\sqrt{" + W / 2 + "^2 + " + H / 2 + "^2} = " + s) + " cm ; périmètre " + M(4 * s) + " cm (son aire est la moitié de celle du rectangle).",
{ ctx: "e82", fig: FIG.rectFig(W, H, W + " cm", H + " cm"), guide: [GS("Côté du losange ?", s, M(s) + "."), GS("Périmètre ?", 4 * s, M(4 * s) + ".")], traps: [TR((W * H) / 2, "C'est l'aire du losange ; on demande le périmètre."), TR(W + H, "Ce n'est pas le demi-périmètre du rectangle.")] }); } return null; };
const cerfVolant = () => { const [a, b, c, e, f] = pk([[8, 6, 10, 15, 17], [12, 5, 13, 16, 20], [12, 9, 15, 16, 20], [12, 5, 13, 9, 15], [24, 7, 25, 10, 26]]);
return Qv("Un cerf-volant (deux côtés de " + M(c) + " cm, deux de " + M(f) + " cm) a des diagonales perpendiculaires ; l'une mesure " + M(2 * a) + " cm et est coupée en son milieu par l'autre. Calcule la longueur de l'autre diagonale (en cm).", b + e,
"Demi-diagonale " + M(a) + " ; avec Pythagore, " + M("\\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " et " + M("\\sqrt{" + f + "^2 - " + a + "^2} = " + e) + " : autre diagonale " + M(b + " + " + e + " = " + (b + e)) + " cm.",
{ ctx: "cerf-volant", guide: [GS("Premier morceau de la grande diagonale ?", b, M(b) + "."), GS("Second morceau ?", e, M(e) + "."), GS("Autre diagonale ?", b + e, M(b + e) + ".")], traps: [TR(2 * b, "Les deux morceaux de cette diagonale ne sont pas égaux (ce n'est pas un losange).")] }); };
const pythThales = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk([[6, 8, 10], [9, 12, 15], [12, 16, 20], [5, 12, 13], [15, 20, 25]]), k = pk([1 / 3, 1 / 2, 2 / 3, 1 / 4, 3 / 4]), AD = a * k; if (!Number.isInteger(AD * 2)) continue; const DE = b * k;
return Qv("Le triangle " + M("ABC") + " est rectangle en " + M("B") + ", avec " + M("AB = " + a) + " cm et " + M("AC = " + c) + " cm. Le point " + M("D") + " est sur " + M("[AB]") + " avec " + M("AD = " + D(AD)) + " cm, et la parallèle à " + M("(BC)") + " passant par " + M("D") + " coupe " + M("[AC]") + " en " + M("E") + ". Calcule " + M("DE") + " (en cm).", DE,
"Pythagore : " + M("BC = \\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " ; Thalès : " + M("DE = BC \\cdot \\frac{AD}{AB} = " + b + " \\cdot \\frac{" + D(AD) + "}{" + a + "} = " + D(DE)) + " cm.",
{ ctx: "pyth-thales", fig: FIG.thales([]), guide: [GS(M("BC") + " ?", b, M(b) + "."), GS(M("DE") + " ?", DE, M(D(DE)) + ".")], traps: [TR(c * k, "DE correspond à BC, pas à AC."), TR(b, "C'est BC ; applique encore Thalès.")] }); } return null; };
const apotheme = () => { const [h2, a2, l] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [12, 16, 20]]); const c = 2 * h2, ap = a2, Al = 2 * c * ap;
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et des arêtes latérales de " + M(l) + " cm. Calcule son aire latérale (les quatre faces, en cm²).", Al,
"Apothème (hauteur d'une face) : " + M("\\sqrt{" + l + "^2 - " + h2 + "^2} = " + ap) + " cm ; une face : " + M("\\frac{" + c + " \\cdot " + ap + "}{2} = " + (c * ap) / 2) + " cm² ; quatre faces : " + M(Al) + " cm².",
{ ctx: "apotheme", fig: FIG.pyramid(c + " cm", null, { apo: "?" }), guide: [GS("Apothème (en cm) ?", ap, M(ap) + "."), GS("Aire latérale (en cm²) ?", Al, M(Al) + ".")], traps: [TR(c * ap * 2 + c * c, "L'aire latérale ne compte pas la base."), TR(2 * c * l, "La hauteur d'une face est l'apothème, pas l'arête.")] }); };
const trapezeDiag = () => { for (let t = 0; t < 30; t++) { const [d, h, s] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]), b = ri(4, 14), B = b + 2 * d, n = (b + d) ** 2 + h * h;
return Qv("Un trapèze isocèle a des bases de " + M(B) + " cm et " + M(b) + " cm, et des côtés obliques de " + M(s) + " cm. Calcule la longueur d'une diagonale (valeur exacte, touche √, en cm).", Math.sqrt(n),
"Débord " + M("\\frac{" + B + " - " + b + "}{2} = " + d) + ", hauteur " + M("\\sqrt{" + s + "^2 - " + d + "^2} = " + h) + " ; la diagonale est l'hypoténuse d'un triangle rectangle de cathètes " + M(h) + " et " + M(B + " - " + d + " = " + (b + d)) + " : " + M("\\sqrt{" + (b + d) ** 2 + " + " + h * h + "} = " + radT(n)) + " cm.",
{ ctx: "trapeze-diag", radical: true, canon: radC(n), fig: FIG.trapezoid(B + " cm", b + " cm", ""), guide: [GS("Hauteur ?", h, M(h) + "."), GS("Diagonale ?", Math.sqrt(n), M(radT(n)) + ".")], traps: [TR(Math.sqrt(B * B + h * h), "La diagonale ne part pas du bout de la grande base jusqu'à l'aplomb de l'autre bout : la base horizontale vaut " + (b + d) + ".")] }); } return null; };
const losangeAire = () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), P = 4 * c, d = 2 * a, A = 2 * a * b;
return Qv("Un losange a un périmètre de " + M(P) + " cm et une diagonale de " + M(d) + " cm. Calcule son aire (en cm²).", A,
"Côté " + M(P + " : 4 = " + c) + " ; les diagonales se coupent en leur milieu à angle droit : demi-diagonale " + M("\\sqrt{" + c + "^2 - " + a + "^2} = " + b) + ", autre diagonale " + M(2 * b) + " ; aire " + M("\\frac{" + d + " \\cdot " + 2 * b + "}{2} = " + A) + " cm².",
{ ctx: "losange-aire", guide: [GS("Côté ?", c, M(c) + "."), GS("Autre demi-diagonale ?", b, M(b) + "."), GS("Aire ?", A, M(A) + ".")], traps: [TR(d * 2 * b, "L'aire d'un losange est le demi-produit des diagonales."), TR(a * b * 2 * 2, "Utilise les diagonales entières : d · D / 2.")] }); };
add("geocomb", 1, O("geocomb", 2, "losange", "toit", "carton").concat(O("geocomb", 3, "tuyau")));
add("geocomb", 2, O("geocomb", 3, "trapeze", "cone").concat([e82, cerfVolant]));
add("geocomb", 3, [pythThales, apotheme, trapezeDiag, losangeAire]);
T12.geocomb = [["Figures planes (losange, toit, trapèze, cerf-volant)", ["losange", "toit", "trapeze", "cerf-volant", "trapeze-diag", "losange-aire"]], ["Solides (carton, cône, pyramide)", ["carton", "cone", "apotheme"]], ["Plusieurs théorèmes enchaînés", ["tuyau", "e82", "pyth-thales"]]];
C12L.geocomb = ["Losange, toit, carton, plus court chemin", "Trapèze isocèle, cône, losange dans un rectangle (E8.2), cerf-volant", "Pythagore puis Thalès, aire latérale d'une pyramide, diagonale d'un trapèze, aire d'un losange"];

globalThis.GEO12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => GEO12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
const getter = (O2, id, v12) => { if (!O2) return; const d0 = Object.getOwnPropertyDescriptor(O2, id), prev = () => (d0 ? (d0.get ? d0.get.call(O2) : d0.value) : undefined);
Object.defineProperty(O2, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O2, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();

