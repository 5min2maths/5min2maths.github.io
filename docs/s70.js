
(function () {
if (typeof VARX === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const den = (v) => { for (let d = 1; d <= 400; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-7) return d; return 0; };
const DEC = [1, 2, 5, 10, 20, 25, 50, 100];
const dT = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };

const kT = (v) => { const d = den(v); if (DEC.includes(d) || !d) return dT(v); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const kS = (v) => { const d = den(v); return DEC.includes(d) || !d ? String(r6(v)).replace(".", ",") : Math.round(v * d) + "/" + d; };
const fS = (v) => { const d = den(v); return d === 1 ? String(Math.round(v)) : DEC.includes(d) ? String(r6(v)) : Math.round(v * d) + "/" + d; };
const pK = (v) => (v < 0 ? "(" + kT(v) + ")" : kT(v));
const XY = (n, p) => M(n + "(" + p.map(dT).join(" \\,;\\, ") + ")");
const pr = (p) => M("(" + p.map(dT).join(" \\,;\\, ") + ")");
const H = (O, k) => M("H(" + O + " \\,;\\, " + kT(k) + ")");
const who = () => pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Maël", "Zoé"]);
const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.map(r6) }, sol });
const img = (O, k, A) => [r6(O[0] + k * (A[0] - O[0])), r6(O[1] + k * (A[1] - O[1]))];
const isInt = (p) => p.every((v) => Number.isInteger(r6(v)));
const inBox = (ps, m = 8) => ps.every((p) => Math.abs(p[0]) <= m && Math.abs(p[1]) <= m);
const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
const base = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, co: [11] }; for (const f of ["fig", "canon", "shownOk", "hk"]) if (o[f] !== undefined) x[f] = o[f]; return x; };
const vis = (x) => (x && typeof answerShown === "function" && (answerShown(x) || trivialQ(x, 0)) ? null : x);
const Qv = (q, v, sol, o = {}) => vis(QvR(q, v, sol, o));
const QvR = (q, v, sol, o = {}) => { const seen = new Set(), V = DEC.includes(den(r6(v))) ? r6(v) : v;
return (Object.assign(base(q, { kind: "value", value: V }, sol, Object.assign({ canon: DEC.includes(den(V)) ? undefined : fS(V) }, o)), { traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - V) > 1e-7 && !seen.has(r6(t.v)) && seen.add(r6(t.v))) })); };
const Qp = (q, vals, sol, o = {}) => { const k = (V) => V.map((v) => r6(v)).join(";"), seen = new Set([k(vals)]);
return Object.assign(base(q, { kind: "pair", values: vals.map(r6) }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o)), { traps: (o.traps || []).filter((t) => t.spec.values.every(isFinite) && !seen.has(k(t.spec.values)) && seen.add(k(t.spec.values))) }); };
const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
return Object.assign(QvR(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
{ ctx: o.ctx, fig: o.fig, hk: o.hk, shownOk: true, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };



const grille = (pts, o = {}) => { const all = pts.concat(o.voir || []), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
const xr = [Math.min(-1, ...xs) - 1, Math.max(1, ...xs) + 1], yr = [Math.min(-1, ...ys) - 1, Math.max(1, ...ys) + 1];
return FIG.plot([], pts, Object.assign({ numbers: true, xr, yr, step: xr[1] - xr[0] > 13 || yr[1] - yr[0] > 13 ? 2 : 1, maxH: 330 }, o)); };

const ligne = (P, dims) => { const xs = P.map((p) => p[1]), lo = Math.min(...xs), hi = Math.max(...xs), span = hi - lo || 1, h = span * 0.1, g = GEO();
g.seg([lo - span * 0.08, 0], [hi + span * 0.08, 0]);
P.forEach(([n, x]) => { g.pt(n, x, 0, false); g.dot([x, 0]); g.text([x, 0], n, 0, 19); });
dims.forEach(([a, b, s, e]) => { const y = h * e; g.seg([a, y], [b, y]); g.seg([a, y - h * 0.3], [a, y + h * 0.3]); g.seg([b, y - h * 0.3], [b, y + h * 0.3]); g.text([(a + b) / 2, y], s, 0, -5); g.add([a, y + h * 0.9]); });
g.add([lo, -h * 1.1]);
return g.svg("points alignés", 300, 150); };


const nomLibre = (g, P, nm, arms) => g.raw((T) => { const x = T.X(P), y = T.Y(P), a = arms.map((Q) => Math.atan2(T.Y(Q) - y, T.X(Q) - x)).sort((u, v) => u - v);
let best = 0, th = 0; a.forEach((u, i) => { const v = i + 1 < a.length ? a[i + 1] : a[0] + 2 * Math.PI; if (v - u > best) { best = v - u; th = (u + v) / 2; } });
return '<circle cx="' + x + '" cy="' + y + '" r="3" class="f-dot"/>' + T.txt(x + Math.cos(th) * 15, y + Math.sin(th) * 15 + 4, nm); });

const KD = [2, 3, 1.5, 2.5, 0.5, -2, -3, -1.5, -0.5, 2 / 3, -3 / 4, 4 / 3, -2 / 3, 3 / 4, -2.5];
const rapportDist = () => { const k = pk(KD), m = den(k), d = m === 1 ? R.int(2, 7) : m * R.int(1, m === 2 ? 4 : 2), D = r6(Math.abs(k) * d), same = k > 0;
const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], same ? [[0, d, d + " cm", 1], [0, k * d, dT(D) + " cm", k > 1 ? 2 : 2]] : [[0, d, d + " cm", 1], [k * d, 0, dT(D) + " cm", 1]]);
return Qv("Les points " + M("O") + ", " + M("A") + " et " + M("A'") + " sont alignés, " + M("A'") + (same ? " du même côté de " + M("O") + " que " + M("A") : " de l'autre côté de " + M("O") + " que " + M("A")) + " ; " + M("OA = " + d) + " cm et " + M("OA' = " + dT(D)) + " cm. Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("A'") + " ?", k,
M("\\frac{OA'}{OA} = \\frac{" + dT(D) + "}{" + d + "} = " + kT(Math.abs(k))) + (same ? " ; " + M("A'") + " est du même côté de " + M("O") + " que " + M("A") + " : rapport positif, " + M("k = " + kT(k)) + "." : " ; " + M("O") + " est entre " + M("A") + " et " + M("A'") + " : rapport négatif, " + M("k = " + kT(k)) + "."),
{ ctx: "rapport-dist", fig, hk: { O: "O", k, pairs: [["A", "A'"]], len: [["O", "A", d], ["O", "A'", D]] },
guide: [GS("Quotient " + M("OA' \\div OA") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Signe : " + (same ? "même côté, rapport positif" : "côtés opposés, rapport négatif") + ". Rapport " + M("k") + " ?", k, M(kT(k)) + ".")],
traps: [TR(r6(1 / k), "Le rapport, c'est OA' ÷ OA (image ÷ point de départ), pas l'inverse."), TR(-k, same ? "A' est du même côté de O que A : le rapport est positif." : "O est entre A et A' : le rapport est négatif."), TR(r6(D - d), "C'est une différence de longueurs ; le rapport est un quotient.")] }); };
const rapportClasse = () => { const k = pk([3, 2.5, 2, 0.5, 1 / 3, 0.4, -0.5, -1 / 3, -0.4, -2, -2.5, -3]), d = 3, c = k > 1 ? 0 : k > 0 ? 1 : k > -1 ? 2 : 3;
const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], []);
const why = ["A' est sur la demi-droite [OA), plus loin de O que A.", "A' est sur la demi-droite [OA), entre O et A.", "A' est de l'autre côté de O, plus près de O que A.", "A' est de l'autre côté de O, plus loin de O que A."];
return choose("Sur la figure (à l'échelle), " + M("A'") + " est l'image de " + M("A") + " par une homothétie de centre " + M("O") + " et de rapport " + M("k") + ". Que peut-on dire de " + M("k") + " ?",
[[M("k > 1"), c === 0, why[c]], [M("0 < k < 1"), c === 1, why[c]], [M("-1 < k < 0"), c === 2, why[c]], [M("k < -1"), c === 3, why[c]]],
why[c].replace("A'", M("A'")).replace(/\bO\b/g, M("O")) + " (Ici " + M("k = " + kT(k)) + ".)",
{ ctx: "rapport-classe", fig, hk: { O: "O", k, pairs: [["A", "A'"]] },
guide: [GS(M("A'") + " est-il du même côté de " + M("O") + " que " + M("A") + " ? (1 = oui, 2 = non)", k > 0 ? 1 : 2, k > 0 ? "Oui : rapport positif." : "Non : rapport négatif."), GS(M("OA'") + " est-il plus grand que " + M("OA") + " ? (1 = oui, 2 = non)", Math.abs(k) > 1 ? 1 : 2, Math.abs(k) > 1 ? "Oui : |k| > 1 (agrandissement)." : "Non : |k| < 1 (réduction).")] }); };
const rapportGrille = () => { const k = pk([-2, -3, 0.5, -0.5, 1.5, -1.5, 3, 2 / 3, -2 / 3]), m = den(k), O = [R.int(-3, 3), R.int(-3, 2)], v = [m * nz(-2, 2), m * nz(-2, 2)];
if (m === 1 && (Math.abs(v[0]) > 2 || Math.abs(v[1]) > 2)) return null;
const A = [O[0] + v[0], O[1] + v[1]], A2 = img(O, k, A); if (!inBox([A, A2], 9) || same(A, A2)) return null;
return Qv("Sur le quadrillage, " + M("A'") + " est l'image de " + M("A") + " par une homothétie de centre " + M("O") + ". Quel est son rapport ?", k,
"De " + M("O") + " à " + M("A") + " : " + pr(v) + " ; de " + M("O") + " à " + M("A'") + " : " + pr([A2[0] - O[0], A2[1] - O[1]]) + " = " + M(kT(k)) + " · " + pr(v) + ". " + (k < 0 ? M("A'") + " est de l'autre côté de " + M("O") + " : " : "") + M("k = " + kT(k)) + ".",
{ ctx: "rapport-grille", fig: grille([[O[0], O[1], "O"], [A[0], A[1], "A"], [A2[0], A2[1], "A'"]]), hk: { O, k, pairs: [["A", "A'"]] },
guide: [GS("Déplacement horizontal de " + M("O") + " à " + M("A") + " ?", v[0], M(dT(v[0])) + "."), GS("Et de " + M("O") + " à " + M("A'") + " ?", A2[0] - O[0], M(dT(A2[0] - O[0])) + "."), GS("Rapport (quotient, avec son signe) ?", k, M(kT(k)) + ".")],
traps: [TR(-k, k < 0 ? "A' est de l'autre côté de O : rapport négatif." : "A' est du même côté de O que A : rapport positif."), TR(r6(1 / k), "Image ÷ départ : OA' ÷ OA, pas l'inverse.")] }); };

const rapportPara = () => { const k = pk([1.5, 2, 2.5, 3, -1.5, -2, -2.5, -3, -0.5]), a = pk(Math.abs(k) % 1 ? [2, 4, 6] : [2, 3, 4, 5]), c = r6(Math.abs(k) * a), viaI = R.rand() < 0.4;
const A = [0, 0], B = [a, 0], O = [a * pk([0.3, 0.7, 1.1, -0.2]), (k > 0 ? 1 : -1) * a * pk([1, 1.2, 1.4])], C = img(O, k, A), D = img(O, k, B);
const I = [(D[0] + k * A[0]) / (1 + k), (D[1] + k * A[1]) / (1 + k)];
const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D);
g.seg("A", "B", { w: 2.4 }).seg("C", "D", { w: 2.4 }).side("A", "B", a + " cm").side("C", "D", dT(c) + " cm");
let q, kk, nm, prs;
if (!viaI) { g.pt("O", ...O, false); nomLibre(g, O, "O", k > 0 ? [A, B] : [A, B, C, D]); if (k > 0) g.seg("O", "C", { dash: true }).seg("O", "D", { dash: true }); else g.seg("A", "C", { dash: true }).seg("B", "D", { dash: true });
kk = k; nm = "O"; prs = [["A", "C"], ["B", "D"]];
q = "Les segments " + M("[AB]") + " et " + M("[CD]") + " sont parallèles, " + M("AB = " + a) + " cm et " + M("CD = " + dT(c)) + " cm. Les droites " + M("(AC)") + " et " + M("(BD)") + " se coupent en " + M("O") + ". Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("C") + " et " + M("B") + " sur " + M("D") + " ?";
} else { g.pt("I", ...I, false); nomLibre(g, I, "I", k > 0 ? [A, B, C, D] : [D, C]); g.seg("A", "D", { dash: true }).seg("B", "C", { dash: true }); if (k < 0) { g.seg("I", "A", { dash: true }).seg("I", "B", { dash: true }); }
kk = -k; nm = "I"; prs = [["A", "D"], ["B", "C"]];
q = "Les segments " + M("[AB]") + " et " + M("[CD]") + " sont parallèles, " + M("AB = " + a) + " cm et " + M("CD = " + dT(c)) + " cm. Les droites " + M("(AD)") + " et " + M("(BC)") + " se coupent en " + M("I") + ". Quel est le rapport de l'homothétie de centre " + M("I") + " qui envoie " + M("A") + " sur " + M("D") + " et " + M("B") + " sur " + M("C") + " ?"; }
const P2 = prs[0][1];
return Qv(q, kk, "Les longueurs sont multipliées par " + M("|k| = \\frac{" + dT(c) + "}{" + a + "} = " + kT(Math.abs(k))) + ". " + (kk > 0 ? M(P2) + " est sur la demi-droite " + M("[" + nm + "A)") + " : rapport positif, " : M(P2) + " n'est pas sur la demi-droite " + M("[" + nm + "A)") + " (" + M(nm) + " est entre " + M("A") + " et " + M(P2) + ") : rapport négatif, ") + M("k = " + kT(kk)) + ".",
{ ctx: "rapport-para", fig: g.svg("segments parallèles et centre d'homothétie", 300, 210), hk: { O: nm, k: kk, pairs: prs, len: [["A", "B", a], ["C", "D", c]] },
guide: [GS("Quotient " + M("\\frac{CD}{AB}") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Signe : " + M(P2) + " est-il sur la demi-droite " + M("[" + nm + "A)") + " ? Rapport ?", kk, M(kT(kk)) + ".")],
traps: [TR(-kk, kk > 0 ? M(P2) + " est du même côté de " + nm + " que A : rapport positif." : nm + " est entre A et " + P2 + " : rapport négatif."), TR(r6(1 / kk), "Image ÷ départ : CD ÷ AB."), TR(r6(c - a), "Le rapport est un quotient, pas une différence.")] }); };

const projection = () => { const c = pk(["projecteur", "ombre", "stenope"]);
let q, v, sol, guide, traps, d, D, h, k;
if (c === "projecteur") { const [hh, dd, kk] = pk([[3.6, 10, 50], [2.4, 8, 50], [2, 12, 40], [3, 10, 60], [2.4, 15, 30]]); h = hh; d = dd; k = kk; const Hh = r6(h * k); D = d * k; v = D / 100;
q = "La lampe d'un projecteur éclaire une diapositive de " + M(dT(h)) + " cm de haut, placée à " + M(d) + " cm de la lampe ; son image sur l'écran, parallèle à la diapositive, mesure " + M(dT(Hh / 100)) + " m de haut. À quelle distance de la lampe se trouve l'écran (en m) ?";
sol = "Homothétie de centre la lampe : rapport " + M("k = \\frac{" + dT(Hh) + "}{" + dT(h) + "} = " + k) + " (hauteurs en cm). Les distances à la lampe sont aussi multipliées par " + M(k) + " : " + M(d + " \\cdot " + k + " = " + D) + " cm " + M("= " + dT(v)) + " m.";
guide = [GS("Hauteur de l'image en cm ?", Hh, M(dT(Hh)) + " cm."), GS("Rapport " + M("k") + " = image ÷ diapositive ?", k, M(k) + "."), GS("Distance de l'écran (en m) ?", v, M(dT(v)) + " m.")];
traps = [TR(r6(D), "Convertis les cm en m."), TR(r6(Hh / 100 + d / 100), "Les distances sont multipliées par le rapport, on ne les additionne pas."), TR(r6(d / k), "Distance × k, pas ÷ k.")];
} else if (c === "ombre") { const [hh, dd, DD] = pk([[25, 1.2, 4.8], [30, 1.5, 4.5], [20, 0.8, 3.2], [40, 1.6, 4], [24, 1.5, 6]]); h = hh; d = dd; D = DD; k = r6(D / d); v = r6(h * k);
q = "Au théâtre d'ombres, une lampe éclaire une marionnette de " + M(h) + " cm de haut, placée à " + M(dT(d)) + " m de la lampe. Le mur, parallèle à la marionnette, est à " + M(dT(D)) + " m de la lampe. Quelle est la hauteur de l'ombre sur le mur (en cm) ?";
sol = "Homothétie de centre la lampe, de rapport " + M("k = \\frac{" + dT(D) + "}{" + dT(d) + "} = " + kT(k)) + " : l'ombre mesure " + M(h + " \\cdot " + kT(k) + " = " + dT(v)) + " cm.";
guide = [GS("Rapport " + M("k") + " = distance du mur ÷ distance de la marionnette ?", k, M(kT(k)) + "."), GS("Hauteur de l'ombre (cm) ?", v, M(dT(v)) + " cm.")];
traps = [TR(r6(h * (D - d)), "Le rapport est un quotient de distances, pas une différence."), TR(r6(h / k), "L'ombre est plus grande : on multiplie par k."), TR(r6(h + D * 100 - d * 100), "Les longueurs sont multipliées par le rapport.")];
} else { const [HH, DD, dd] = pk([[6, 30, 20], [12, 40, 15], [9, 45, 25], [8, 20, 10], [15, 50, 20]]); h = HH; D = DD; d = dd; k = -r6(d / (D * 100)); v = r6(HH * 100 * d / (D * 100));
q = "Dans une chambre noire (sténopé), un arbre de " + M(HH) + " m de haut, à " + M(DD) + " m du petit trou, donne une image renversée sur le fond de la boîte, à " + M(dd) + " cm du trou. Quelle est la hauteur de l'image (en cm) ?";
sol = "Homothétie de centre le trou, de rapport négatif (l'image est renversée) : " + M("|k| = \\frac{" + dd + "}{" + DD * 100 + "} = " + kT(-k)) + " (distances en cm). Image : " + M(HH * 100 + " \\cdot " + kT(-k) + " = " + dT(v)) + " cm.";
guide = [GS("Distance de l'arbre au trou en cm ?", DD * 100, M(DD * 100) + " cm."), GS("Hauteur de l'image (cm) ?", v, M(HH * 100 + " \\cdot \\frac{" + dd + "}{" + DD * 100 + "} = " + dT(v)) + " cm.")];
traps = [TR(-v, "Une hauteur est positive ; c'est le rapport qui est négatif."), TR(r6(HH * dd / DD), "Mets les distances dans la même unité (cm)."), TR(r6(HH * 100 * DD * 100 / dd / 100), "L'image est plus petite : on multiplie par dd ÷ DD.")]; }


const g = GEO();
if (c === "stenope") { const P = [-4, 1.6], Pp = img([0, 0], -0.4, P); g.pt("L", 0, 0, false).dot([0, 0]).text([0, 0], "trou", 0, -8).pt("P", ...P, false).pt("P'", ...Pp, false).seg([-4, 0], P, { w: 2.4 }).seg([Pp[0], 0], Pp, { w: 2.4 }).seg(P, Pp, { dash: true }).seg([-4.4, 0], [Pp[0] + 0.3, 0]).text(P, "arbre", 0, -8).text(Pp, "image", 0, 16);
return Qv(q + " (Schéma pas à l'échelle.)", v, sol, { ctx: "projection-stenope", fig: g.svg("chambre noire", 300, 170), hk: { O: "L", k: -0.4, pairs: [["P", "P'"]] }, guide, traps }); }
const dd = c === "projecteur" ? 1 : d, DD = c === "projecteur" ? 3.2 : D, kk = DD / dd, P = [dd, 0.5 * dd * (c === "projecteur" ? 1 : 0.6)], Pp = img([0, 0], kk, P);
g.pt("L", 0, 0, false).dot([0, 0]).text([0, 0], "lampe", -24, 4).pt("P", ...P, false).pt("P'", ...Pp, false).add([dd, -P[1]], [DD, -Pp[1]]);
g.seg([dd, -P[1]], P, { w: 2.4 }).seg([DD, -Pp[1]], Pp, { w: 2.6 }).seg([0, 0], Pp, { dash: true }).seg([0, 0], [DD, -Pp[1]], { dash: true });

const nom = (x, t) => g.raw((T) => T.txt(T.X([x, 0]) + 5, T.Y([x, 0]) + 4, t, "start"));
if (c === "ombre") { nom(dd, "marionnette"); nom(DD, "mur"); } else { nom(dd, "diapositive"); nom(DD, "écran"); }
return Qv(q + (c === "projecteur" ? " (Schéma pas à l'échelle.)" : ""), v, sol, { ctx: "projection-" + c, fig: g.svg("lampe, objet et image", 300, 170), hk: { O: "L", k: kk, pairs: [["P", "P'"]] }, guide, traps }); };


const centreGrille = () => { const k = pk([2, 3, -2, 0.5, -0.5, 1.5, -1.5]), m = den(k), C = [R.int(-3, 3), R.int(-3, 3)];
const u = [m * nz(-2, 2), m * nz(-2, 2)], w = [m * nz(-2, 2), m * nz(-2, 2)]; if (Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9) return null;
const A = [C[0] + u[0], C[1] + u[1]], B = [C[0] + w[0], C[1] + w[1]], A2 = img(C, k, A), B2 = img(C, k, B);
if (!inBox([A, B, A2, B2], 8) || same(A, B2) || same(B, A2)) return null;
const mid = [(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2];
return Qp("Sur le quadrillage, une homothétie envoie " + M("A") + " sur " + M("A'") + " et " + M("B") + " sur " + M("B'") + ". Quelles sont les coordonnées de son centre ? Réponds « x ; y ».", C,
"Le centre est sur la droite " + M("(AA')") + " et sur la droite " + M("(BB')") + " : on trace les deux droites, elles se coupent en " + pr(C) + ". (Le rapport vaut " + M(kT(k)) + ".)",
{ ctx: "centre-grille", fig: grille([[A[0], A[1], "A"], [B[0], B[1], "B"], [A2[0], A2[1], "A'"], [B2[0], B2[1], "B'"]], { voir: [C], segs: [[A[0], A[1], B[0], B[1]], [A2[0], A2[1], B2[0], B2[1]]] }), hk: { O: C, k, pairs: [["A", "A'"], ["B", "B'"]] },
guide: [GS("Le centre est-il sur la droite " + M("(AA')") + " ? (1 = oui, 2 = non)", 1, "Oui : un point, son image et le centre sont alignés."), GP("Intersection des droites " + M("(AA')") + " et " + M("(BB')") + " ?", C, pr(C) + ".")],
traps: [TP(mid, "Le milieu de [AA'] n'est le centre que pour une symétrie centrale (rapport −1)."), TP([0, 0], "Le centre n'est pas forcément l'origine : intersection de (AA') et (BB')."), TP([(B[0] + B2[0]) / 2, (B[1] + B2[1]) / 2], "Pas le milieu : le centre est l'intersection de (AA') et (BB').")] }); };
const centreCalc = () => { const k = pk([2, 3, -2, -3, 1.5, -0.5, -1.5]), m = den(k), O = [nz(-4, 4), nz(-4, 4)], A = [O[0] + m * nz(-2, 2), O[1] + m * nz(-2, 2)], A2 = img(O, k, A);
if (!inBox([A, A2], 9) || same(A2, [0, 0])) return null;
return Qp("Une homothétie de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + XY("A'", A2) + ". Quelles sont les coordonnées de son centre " + M("O") + " ? Réponds « x ; y ».", O,
"Le centre " + M("O(x \\,;\\, y)") + " vérifie " + M("x_{A'} - x = " + kT(k) + " \\cdot (x_A - x)") + " : " + M(dT(A2[0]) + " - x = " + pK(k) + " \\cdot (" + dT(A[0]) + " - x)") + ", d'où " + M("x = " + O[0]) + " ; de même " + M("y = " + O[1]) + ". Centre " + XY("O", O) + ".",
{ ctx: "centre-calc", fig: grille([[A[0], A[1], "A"], [A2[0], A2[1], "A'"]], { voir: [O] }), hk: { O, k, pairs: [["A", "A'"]] },
guide: [GS("Abscisse : résous " + M(dT(A2[0]) + " - x = " + pK(k) + " \\cdot (" + dT(A[0]) + " - x)") + ".", O[0], M("x = " + O[0]) + "."), GS("Ordonnée : résous " + M(dT(A2[1]) + " - y = " + pK(k) + " \\cdot (" + dT(A[1]) + " - y)") + ".", O[1], M("y = " + O[1]) + "."), GP("Centre ?", O, pr(O) + ".")],
traps: [TP([(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2], "Le milieu de [AA'] n'est le centre que pour le rapport −1."), TP([r6(A2[0] - k * A[0]), r6(A2[1] - k * A[1])], "Il reste à diviser par 1 − k = " + kS(r6(1 - k)) + "."), TP([0, 0], "Le centre n'est pas l'origine ici : calcule-le.")] }); };


const imageOrigine = () => { const k = pk([2, 3, -2, -3, 0.5, -0.5]), m = den(k), A = [m * nz(-3, 3), m * nz(-3, 3)], A2 = img([0, 0], k, A); if (!inBox([A2], 9) || (m === 2 && !inBox([A], 6))) return null;
return Qp("L'homothétie de centre " + XY("O", [0, 0]) + " et de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + M("A'") + ". Quelles sont les coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
"Centre à l'origine : on multiplie les deux coordonnées par " + M(kT(k)) + " : " + XY("A'", A2) + "." + (k < 0 ? " (Rapport négatif : " + M("A'") + " est de l'autre côté de " + M("O") + ".)" : ""),
{ ctx: "image-origine", fig: grille([[0, 0, "O"], [A[0], A[1], "A"]], { voir: [A2] }), hk: { O: [0, 0], k, pairs: [["A", "A'"]] },
guide: [GS("Abscisse de " + M("A'") + " : " + M(kT(k) + " \\cdot " + pK(A[0])) + " ?", A2[0], M(dT(A2[0])) + "."), GP(M("A'") + " ?", A2, pr(A2) + ".")],
traps: [TP(A.map((v) => r6(v + k)), "On multiplie les coordonnées par le rapport, on ne l'ajoute pas."), TP(A.map((v) => r6(v / k)), "On multiplie par " + kS(k) + ", on ne divise pas."), TP(A.map((v) => r6(-k * v)), k < 0 ? "Rapport négatif : les signes changent." : "Rapport positif : A' est du même côté de O que A.")] }); };
const imageCentre = () => { const k = pk([2, 3, -2, -0.5, 1.5, -1.5, 0.5]), m = den(k), C = [nz(-3, 3), nz(-3, 3)], A = [C[0] + m * nz(-2, 2), C[1] + m * nz(-2, 2)], A2 = img(C, k, A);
if (!inBox([A, A2], 8)) return null;
const v = [A[0] - C[0], A[1] - C[1]], kv = v.map((x) => r6(k * x));
return Qp("L'homothétie de centre " + XY("C", C) + " et de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + M("A'") + ". Quelles sont les coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
"De " + M("C") + " à " + M("A") + " : " + pr(v) + ". On multiplie ce déplacement par " + M(kT(k)) + " : " + pr(kv) + ", puis on part de " + M("C") + " : " + XY("A'", A2) + ".",
{ ctx: "image-centre", fig: grille([[C[0], C[1], "C"], [A[0], A[1], "A"]], { voir: [A2] }), hk: { O: C, k, pairs: [["A", "A'"]] },
guide: [GP("Déplacement de " + M("C") + " à " + M("A") + " ?", v, pr(v) + "."), GP("Multiplié par " + M(kT(k)) + " ?", kv, pr(kv) + "."), GP(M("A'") + " (en partant de " + M("C") + ") ?", A2, pr(A2) + ".")],
traps: [TP(A.map((x) => r6(k * x)), "Le centre n'est pas l'origine : on multiplie le déplacement de C à A, pas les coordonnées de A."), TP(kv, "Il faut partir du centre C : ajoute ses coordonnées."), TP([C[0] - kv[0], C[1] - kv[1]], "Attention au signe du rapport.")] }); };
const imageAntecedent = () => { const k = pk([2, 3, -2, -3, 1.5, -1.5, -0.5]), m = den(k), O = pk([[0, 0], [nz(-2, 2), nz(-2, 2)]]);
const A = [O[0] + m * nz(-3, 3), O[1] + m * nz(-3, 3)], A2 = img(O, k, A);
if (!isInt(A2) || !inBox([A, A2], 8)) return null;
const v2 = [A2[0] - O[0], A2[1] - O[1]], v = v2.map((x) => r6(x / k));
return Qp("Par l'homothétie de centre " + XY("O", O) + " et de rapport " + M(kT(k)) + ", le point " + M("A") + " a pour image " + XY("A'", A2) + ". Quelles sont les coordonnées de " + M("A") + " ? Réponds « x ; y ».", A,
"De " + M("O") + " à " + M("A'") + " : " + pr(v2) + " ; c'est " + M(kT(k)) + " fois le déplacement de " + M("O") + " à " + M("A") + ". On divise par " + M(kT(k)) + " : " + pr(v) + ", puis on part de " + M("O") + " : " + XY("A", A) + ".",
{ ctx: "image-antecedent", fig: grille([[O[0], O[1], "O"], [A2[0], A2[1], "A'"]], { voir: [A] }), hk: { O, k, pairs: [["A", "A'"]] },
guide: [GP("Déplacement de " + M("O") + " à " + M("A'") + " ?", v2, pr(v2) + "."), GP("Divisé par " + M(kT(k)) + " ?", v, pr(v) + "."), GP(M("A") + " ?", A, pr(A) + ".")],
traps: [TP(img(O, k, A2), "On cherche le point de départ : on divise par le rapport, on ne multiplie pas."), TP([O[0] - v[0], O[1] - v[1]], "Attention au signe du rapport."), TP(v, "Il faut partir du centre O.")] }); };
const distanceAA = () => { const k = pk([-2, -1.5, -0.5, -3, 2.5, 3, 0.5, 2 / 3, -2 / 3, 1.5]), m = den(k), d = m === 1 ? R.int(2, 7) : m * R.int(1, 3), D = r6(Math.abs(k) * d), AA = r6(Math.abs(k * d - d));
const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], [[0, d, d + " cm", k > 1 ? 1 : 2], [d, k * d, "?", k > 1 ? 2 : 1]]);
return Qv("Une homothétie de centre " + M("O") + " et de rapport " + M(kT(k)) + " envoie " + M("A") + " sur " + M("A'") + ". On sait que " + M("OA = " + d) + " cm. Quelle est la distance " + M("AA'") + " (en cm) ?", AA,
M("OA' = " + kT(Math.abs(k)) + " \\cdot " + d + " = " + dT(D)) + " cm. " + (k < 0 ? M("O") + " est entre " + M("A") + " et " + M("A'") + " : " + M("AA' = OA + OA' = " + d + " + " + dT(D) + " = " + dT(AA)) : k > 1 ? M("A") + " est entre " + M("O") + " et " + M("A'") + " : " + M("AA' = OA' - OA = " + dT(D) + " - " + d + " = " + dT(AA)) : M("A'") + " est entre " + M("O") + " et " + M("A") + " : " + M("AA' = OA - OA' = " + d + " - " + dT(D) + " = " + dT(AA))) + " cm.",
{ ctx: "distance-AA", fig, hk: { O: "O", k, pairs: [["A", "A'"]], len: [["O", "A", d]] },
guide: [GS(M("OA'") + " (en cm) ?", D, M(dT(D)) + " cm."), GS("Où est " + M("A'") + " ? Distance " + M("AA'") + " ?", AA, M(dT(AA)) + " cm.")],
traps: [TR(D, "C'est OA' ; on demande la distance AA'."), TR(k < 0 ? r6(Math.abs(D - d)) : r6(D + d), k < 0 ? "Rapport négatif : O est entre A et A', les distances s'additionnent." : "A et A' sont du même côté de O : on soustrait.")] }); };
const imageTriangle = () => { const k = pk([-0.5, 1.5, -1.5, -2, 0.5, 2]), m = den(k), O = [R.int(-2, 2), R.int(-2, 2)];
const T = [0, 1, 2].map(() => [O[0] + m * nz(-2, 2), O[1] + m * nz(-2, 2)]), I = T.map((p) => img(O, k, p));
const ar = Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2; if (ar < 2 || !inBox(T.concat(I), 8)) return null;
if (T.some((p, i) => T.some((q, j) => i < j && same(p, q))) || I.some((p) => T.some((q) => same(p, q)))) return null;
const j = R.int(1, 2), nm = ["A", "B", "C"][j], P2 = I[j], v = [T[j][0] - O[0], T[j][1] - O[1]];
return Qp("Le triangle " + M("ABC") + " et le point " + M("O") + " sont dessinés sur le quadrillage. On construit l'image " + M("A'B'C'") + " du triangle par l'homothétie " + H("O", k) + ". Quelles sont les coordonnées de " + M(nm + "'") + " ? Réponds « x ; y ».", P2,
"De " + M("O") + " à " + M(nm) + " : " + pr(v) + " ; multiplié par " + M(kT(k)) + " : " + pr(v.map((x) => r6(k * x))) + " ; depuis " + XY("O", O) + " : " + XY(nm + "'", P2) + ".",
{ ctx: "image-triangle", fig: grille([[O[0], O[1], "O"]].concat(T.map((p, i) => [p[0], p[1], "ABC"[i]])), { polys: [T], voir: I }), hk: { O, k, pairs: [] },
guide: [GP("Coordonnées de " + M(nm) + " (lis-les) ?", T[j], pr(T[j]) + "."), GP("Déplacement de " + M("O") + " à " + M(nm) + " ?", v, pr(v) + "."), GP(M(nm + "'") + " ?", P2, pr(P2) + ".")],
traps: [TP(T[j].map((x) => r6(k * x)), "Le centre est O, pas l'origine : on multiplie le déplacement de O à " + nm + "."), TP(img(O, -k, T[j]), "Attention au signe du rapport.")] }); };


const longueurImage = () => { const k = pk([-2, -3, -1.5, -0.5, -2.5, 2 / 3, -3 / 4, -4 / 3]), m = den(k), L = m === 1 ? R.int(2, 9) : m * R.int(1, m === 2 ? 5 : 3), v = r6(Math.abs(k) * L);
const [obj, lab] = pk([["le segment " + M("[AB]") + " sur " + M("[A'B']") + ". On sait que " + M("AB = " + L) + " cm", M("A'B'")], ["un cercle de rayon " + M(L) + " cm sur un cercle " + M("\\mathcal{C}'"), "le rayon de " + M("\\mathcal{C}'")], ["un carré de côté " + M(L) + " cm sur un carré " + M("A'B'C'D'"), "le côté de " + M("A'B'C'D'")]]);
return Qv("Une homothétie de rapport " + M(kT(k)) + " envoie " + obj + ". Combien mesure " + lab + " (en cm) ?", v,
"Les longueurs sont multipliées par " + M("|k| = " + kT(Math.abs(k))) + " (une longueur est positive) : " + M(kT(Math.abs(k)) + " \\cdot " + L + " = " + dT(v)) + " cm.",
{ ctx: "longueur-image", guide: [GS("Par quoi les longueurs sont-elles multipliées ? " + M("|k|") + " = ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Longueur cherchée ?", v, M(dT(v)) + " cm.")],
traps: [TR(r6(k * L), "Une longueur n'est jamais négative : on multiplie par |k|."), TR(r6(L / Math.abs(k)), "On multiplie par |k|, on ne divise pas."), TR(r6(k * k * L), "k², c'est pour les aires.")] }); };
const PROP = [
["Une homothétie conserve les mesures des angles.", true], ["L'image d'une droite par une homothétie est une droite parallèle.", true],
["Une homothétie de rapport " + M("k") + " multiplie les longueurs par " + M("|k|") + ".", true], ["Une homothétie de rapport " + M("-1") + " est une symétrie centrale.", true],
["Le centre d'une homothétie est sa propre image.", true], ["Une homothétie de rapport " + M("k") + " multiplie les aires par " + M("k^2") + ".", true],
["Une homothétie de rapport " + M("1") + " ne déplace aucun point.", true],
["Une homothétie de rapport " + M("2") + " conserve les longueurs.", false, "elle les multiplie par 2 (seul le rapport 1 ou −1 conserve les longueurs)."],
["Une homothétie de rapport " + M("-2") + " multiplie les aires par " + M("-4") + ".", false, "les aires sont multipliées par (−2)² = 4 : une aire n'est jamais négative."],
["Une homothétie de rapport " + M("3") + " multiplie les aires par " + M("3") + ".", false, "les aires sont multipliées par 3² = 9."],
["L'image d'une droite par une homothétie lui est perpendiculaire.", false, "elle lui est parallèle (les directions sont conservées)."],
["Une homothétie de rapport " + M("-3") + " multiplie les longueurs par " + M("-3") + ".", false, "une longueur est positive : elle est multipliée par |−3| = 3."],
["Une homothétie de rapport " + M("0{,}5") + " double les distances au centre.", false, "elle les divise par 2 (rapport 0,5)."]];
const proprietes = () => { const faux = R.rand() < 0.6, Tt = sh(PROP.filter((p) => p[1])), Ff = sh(PROP.filter((p) => !p[1]));
const L = faux ? sh(Tt.slice(0, 3).concat(Ff.slice(0, 1))) : sh(Ff.slice(0, 3).concat(Tt.slice(0, 1))), good = L.find((p) => p[1] !== faux);
return choose("Une seule de ces affirmations est " + (faux ? "fausse" : "vraie") + ". Laquelle ?", L.map((p) => [p[0], p === good, faux ? "elle est vraie." : "elle est fausse : " + p[2]]),
faux ? "elle est fausse : " + good[2] : "c'est une propriété des homothéties.", { ctx: "proprietes",
guide: [GS("Par combien une homothétie de rapport " + M("-2") + " multiplie-t-elle les aires ?", 4, M("(-2)^2 = 4") + " : une aire est toujours positive.")] }); };
const aireRetour = () => { const [k, A] = pk([[-2, R.int(3, 15)], [-3, R.int(2, 9)], [1.5, 4 * R.int(2, 8)], [-2.5, 4 * R.int(1, 6)], [2 / 3, 9 * R.int(1, 5)], [-0.5, R.int(10, 40)]]), A2 = r6(k * k * A);
const [fig] = pk([["un triangle", "triangle"], ["un hexagone", "hexagone"], ["une parcelle dessinée sur un plan", "dessin"], ["un logo", "logo"]]);
return Qv("Par une homothétie de rapport " + M(kT(k)) + ", " + fig + " a pour image une figure d'aire " + M(dT(A2)) + " cm². Quelle est l'aire de la figure de départ (en cm²) ?", A,
"Les aires sont multipliées par " + M("k^2 = " + kT(k * k)) + ". Pour revenir à la figure de départ, on divise : " + M(dT(A2) + " \\div " + kT(k * k) + " = " + dT(A)) + " cm².",
{ ctx: "aire-retour", guide: [GS(M("k^2") + " = ?", r6(k * k), M("(" + kT(k) + ")^2 = " + kT(k * k)) + "."), GS("Aire de départ (en cm²) ?", A, M(dT(A)) + " cm².")],
traps: [TR(r6(A2 * k * k), "On cherche la figure de DÉPART : on divise par k², on ne multiplie pas."), TR(r6(A2 / Math.abs(k)), "Les aires sont multipliées par k², pas par |k|."), TR(r6(-A), "Une aire est toujours positive.")] }); };


const TRI = [[4, 5, 6], [3, 5, 7], [5, 6, 8], [4, 6, 7], [6, 7, 9], [2, 3, 4], [5, 7, 8], [3, 4, 6]];
const triPts = (a, b, c, o) => { const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); return [[o, 0], [o + c, 0], [o + x, y]]; };
const semblables = () => { const [a, b, c] = pk(TRI), k = pk([1.5, 2]), yes = R.rand() < 0.55, S = [a, b, c].map((x) => r6(x * k));
if (!yes) { const i = R.int(0, 2); S[i] = r6(S[i] + pk([0.5, 1, -0.5, -1])); if (S[i] >= S.filter((_, j) => j !== i).reduce((s, x) => s + x, 0)) return null; }
const P1 = triPts(a, b, c, 0), P2 = triPts(S[0], S[1], S[2], c + 1.5 + 0.3 * S[2]), g = GEO(), V = {};
["A", "B", "C"].forEach((n, i) => { g.pt(n, ...P1[i]); V[n] = P1[i]; }); ["D", "E", "F"].forEach((n, i) => { g.pt(n, ...P2[i]); V[n] = P2[i]; });

const all = P1.concat(P2), C0 = [all.reduce((t, p) => t + p[0], 0) / 6, all.reduce((t, p) => t + p[1], 0) / 6];
const out = (u, w, lab, T) => { const A = V[u], B = V[w], G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nx = -(B[1] - A[1]), ny = B[0] - A[0];
g.side(u, w, lab, { inside: ((m[0] - C0[0]) * nx + (m[1] - C0[1]) * ny < 0) !== ((m[0] - G[0]) * nx + (m[1] - G[1]) * ny < 0) }); };
g.poly(["A", "B", "C"]).poly(["D", "E", "F"]); out("B", "C", dT(a), P1); out("A", "C", dT(b), P1); out("A", "B", dT(c), P1); out("E", "F", dT(S[0]), P2); out("D", "F", dT(S[1]), P2); out("D", "E", dT(S[2]), P2);
const wrong = r6(S[2] - c);
const opts = [["oui, " + M("DEF") + " est un agrandissement de rapport " + M(kT(k)), yes, yes ? "" : "les rapports " + M("\\frac{EF}{BC}") + ", " + M("\\frac{DF}{AC}") + ", " + M("\\frac{DE}{AB}") + " ne sont pas tous égaux."], ["oui, " + M("DEF") + " est un agrandissement de rapport " + M(dT(wrong)), false, "le rapport est un quotient de longueurs, pas une différence."], ["non : les côtés ne sont pas proportionnels", !yes, "les trois rapports valent " + kS(k) + " : les côtés sont proportionnels."]];
if (Math.abs(wrong - k) < 1e-9) return null;
const rs = [S[0] / a, S[1] / b, S[2] / c].map((x) => dT(Math.round(x * 1000) / 1000));
return choose("Les triangles " + M("ABC") + " et " + M("DEF") + " ont les côtés indiqués (en cm). Les triangles sont-ils semblables ?", opts,
"rapports " + M("\\frac{" + dT(S[0]) + "}{" + a + "}") + ", " + M("\\frac{" + dT(S[1]) + "}{" + b + "}") + ", " + M("\\frac{" + dT(S[2]) + "}{" + c + "}") + " : " + rs.join(" ; ") + (yes ? " : égaux, les triangles sont semblables (rapport " + kS(k) + ")." : " : pas tous égaux, les triangles ne sont pas semblables."),
{ ctx: "semblables-oui-non", fig: g.svg("deux triangles", 300, 170), hk: { sides: [["B", "C", a], ["A", "C", b], ["A", "B", c], ["E", "F", S[0]], ["D", "F", S[1]], ["D", "E", S[2]]] },
guide: [GS("Rapport " + M("\\frac{DE}{AB}") + " (au centième) ?", Math.round(S[2] / c * 100) / 100, M(dT(Math.round(S[2] / c * 100) / 100)) + ".", 0.01), GS("Rapport " + M("\\frac{EF}{BC}") + " (au centième) ?", Math.round(S[0] / a * 100) / 100, M(dT(Math.round(S[0] / a * 100) / 100)) + ".", 0.01)] }); };
const composee = (n) => () => { const K = [2, 3, -2, -3, 0.5, -0.5, 1.5, -1.5, 4, 1.2, 5, -4, 2.5];
for (let t = 0; t < 40; t++) { const ks = Array.from({ length: n }, () => pk(K)), p = r6(ks.reduce((s, x) => s * x, 1)), sm = r6(ks.reduce((s, x) => s + x, 0));
if (Math.abs(p) < 1.5 || Math.abs(p) > 150 || den(p) > 4 || Math.abs(sm - p) < 1e-9 || new Set(ks).size < n) continue;
const lst = ks.map((x) => M(kT(x))), txt = n === 2 ? "On applique à une figure l'homothétie de centre " + M("O") + " et de rapport " + lst[0] + ", puis l'homothétie de même centre " + M("O") + " et de rapport " + lst[1] + "."
: "On applique successivement à une figure " + n + " homothéties de même centre " + M("O") + ", de rapports " + lst.slice(0, -1).join(" ; ") + " et " + lst[n - 1] + ".";
return Qv(txt + " Par quelle seule homothétie de centre " + M("O") + " peut-on les remplacer ? Donne son rapport.", p,
"Les rapports se multiplient : " + M(ks.map(pK).join(" \\cdot ") + " = " + kT(p)) + ". On peut remplacer " + (n === 2 ? "les deux homothéties" : "les " + n + " homothéties") + " par " + H("O", p) + ".",
{ ctx: n === 2 ? "composee" : "composee-plus", guide: [GS("Les distances au centre sont multipliées par chaque rapport à la suite. Produit " + M(ks.slice(0, 2).map(pK).join(" \\cdot ")) + " ?", r6(ks[0] * ks[1]), M(kT(r6(ks[0] * ks[1]))) + ".")].concat(n > 2 ? [GS("Rapport total (produit de tous) ?", p, M(kT(p)) + ".")] : [GS("Rapport de l'homothétie unique ?", p, M(kT(p)) + ".")]),
traps: [TR(sm, "Les rapports se multiplient, ils ne s'additionnent pas."), TR(-p, "Attention aux signes : un nombre pair de rapports négatifs donne un rapport positif."), TR(r6(Math.abs(p)), "Le signe compte : il indique de quel côté du centre est l'image.")] }); }
return null; };
const simiRapport = () => { const k = pk([-2, 3, -3, 1.5, -1.5, 2.5, -0.5]), iso = pk(["une symétrie axiale", "une rotation de " + M("90°") + " autour d'un point", "une translation", "une symétrie centrale"]), aire = R.rand() < 0.6;
if (aire) { const A = Math.abs(k) % 1 ? 4 * R.int(2, 9) : R.int(3, 15), v = r6(k * k * A);
return Qv("Une figure d'aire " + M(A) + " cm² subit l'homothétie " + H("O", k) + ", puis " + iso + " (cette similitude donne une figure semblable). Quelle est l'aire de la figure finale (en cm²) ?", v,
"Une isométrie conserve les longueurs et les aires ; l'homothétie multiplie les aires par " + M("k^2 = " + kT(k * k)) + " : " + M(A + " \\cdot " + kT(k * k) + " = " + dT(v)) + " cm².",
{ ctx: "simi-rapport", guide: [GS("Après " + iso.replace(/\\\(.*?\\\)/, "90°") + ", l'aire est-elle multipliée par 1 ? (1 = oui, 2 = non)", 1, "Oui : une isométrie conserve les aires."), GS("Aire finale ?", v, M(dT(v)) + " cm².")],
traps: [TR(r6(Math.abs(k) * A), "Les aires sont multipliées par k², pas par |k|."), TR(r6(-v), "Une aire est positive : (" + kS(k) + ")² = " + kS(k * k) + "."), TR(r6(k * k * A * 2), "L'isométrie ne change pas l'aire.")] }); }
const L = R.int(3, 9) * (Math.abs(k) % 1 ? 2 : 1), v = r6(Math.abs(k) * L);
return Qv("Un segment de " + M(L) + " cm subit l'homothétie " + H("O", k) + ", puis " + iso + ". Combien mesure le segment final (en cm) ?", v,
"L'isométrie conserve les longueurs ; l'homothétie les multiplie par " + M("|k| = " + kT(Math.abs(k))) + " : " + M(kT(Math.abs(k)) + " \\cdot " + L + " = " + dT(v)) + " cm.",
{ ctx: "simi-rapport", guide: [GS("Facteur des longueurs de l'homothétie " + M("|k|") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Longueur finale ?", v, M(dT(v)) + " cm.")], traps: [TR(r6(k * L), "Une longueur est positive : × |k|."), TR(r6(k * k * L), "k², c'est pour les aires.")] }); };
const simiImage = () => { const k = pk([2, -2, 3, -0.5, 1.5, -1.5, 0.5]), m = den(k), A = [m * nz(-3, 3), m * nz(-3, 3)], A1 = img([0, 0], k, A);
const I = pk([["la symétrie d'axe " + M("Ox") + " (l'axe horizontal)", (p) => [p[0], -p[1]], "on change le signe de l'ordonnée"], ["la symétrie d'axe " + M("Oy") + " (l'axe vertical)", (p) => [-p[0], p[1]], "on change le signe de l'abscisse"], ["la translation de vecteur " + pr([2, -3]), (p) => [p[0] + 2, p[1] - 3], "on ajoute 2 à l'abscisse et on enlève 3 à l'ordonnée"], ["la translation de vecteur " + pr([-4, 1]), (p) => [p[0] - 4, p[1] + 1], "on enlève 4 à l'abscisse et on ajoute 1 à l'ordonnée"]]);
const A2 = I[1](A1).map(r6); if (!inBox([A1, A2], 9) || same(A2, A) || same(A2, A1)) return null;
return Qp("La similitude " + M("s") + " est formée de l'homothétie de centre " + XY("O", [0, 0]) + " et de rapport " + M(kT(k)) + ", suivie de " + I[0] + ". Quelles sont les coordonnées de l'image " + M("A''") + " du point " + XY("A", A) + " par " + M("s") + " ? Réponds « x ; y ».", A2,
"Homothétie : " + XY("A'", A1) + " (coordonnées multipliées par " + M(kT(k)) + ") ; puis " + I[2] + " : " + XY("A''", A2) + ".",
{ ctx: "simi-image", fig: grille([[0, 0, "O"], [A[0], A[1], "A"]], { voir: [A1, A2] }), hk: { O: [0, 0], k, pairs: [["A", "A'"]] },
guide: [GP("Image " + M("A'") + " par l'homothétie ?", A1, pr(A1) + "."), GP("Image " + M("A''") + " de " + M("A'") + " par " + I[0].replace(/ \(.*\)$/, "") + " ?", A2, pr(A2) + ".")],
traps: [TP(A1, "Ça, c'est seulement l'image par l'homothétie ; il reste l'isométrie."), TP(img([0, 0], k, I[1](A)), "L'ordre compte : d'abord l'homothétie, puis l'isométrie."), TP(I[1](A), "N'oublie pas l'homothétie de rapport " + kS(k) + ".")] }); };



const old = (lv, i, ctx) => () => { const S = globalThis.SIM11; if (!S || !S[lv] || !S[lv][i]) return null; const q = S[lv][i](); return q && q.ctx === ctx ? q : null; };
const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
const L11 = {};
const add = (lv, fns) => { L11[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return null; }); };
globalThis.TRF11 = (lv) => (L11[lv] ? L11[lv]() : null);
add(1, [rapportDist, rapportClasse, imageOrigine, longueurImage, proprietes, old(1, 0, "cote"), old(1, 1, "rapport"), old(2, 0, "aire")]);
add(2, [rapportGrille, rapportPara, centreGrille, imageCentre, imageAntecedent, distanceAA, semblables, composee(2), simiRapport, old(2, 1, "kdepuisaire"), old(2, 3, "erreur")]);
add(3, [centreCalc, projection, imageTriangle, aireRetour, simiImage, () => composee(R.rand() < 0.5 ? 3 : 4)(), old(3, 0, "maquette"), old(3, 1, "aire-perimetre")]);
const T11 = [
["Trouver le rapport d'une homothétie (valeur et signe)", ["rapport-dist", "rapport-classe", "rapport-grille", "rapport-para", "projection-projecteur", "projection-ombre", "projection-stenope"]],
["Trouver le centre d'une homothétie", ["centre-grille", "centre-calc"]],
["Construire l'image d'un point ou d'une figure par une homothétie", ["image-origine", "image-centre", "image-antecedent", "distance-AA", "image-triangle"]],
["Utiliser les propriétés : longueurs × |k|, aires × k², angles et directions conservés", ["longueur-image", "proprietes", "aire", "kdepuisaire", "erreur", "aire-retour", "maquette", "aire-perimetre"]],
["Décrire et utiliser une similitude (figures semblables, homothéties composées, homothétie puis isométrie)", ["cote", "rapport", "semblables-oui-non", "composee", "simi-rapport", "simi-image", "composee-plus"]]];
const C11L = ["Rapport, image d'un point, propriétés d'une homothétie", "Centre, image avec un centre quelconque, figures semblables, composée", "Centre par le calcul, projections, image par une similitude, problèmes"];
const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
if (typeof TECH !== "undefined") getter(TECH, "simil", T11);
if (typeof COMPS !== "undefined") getter(COMPS, "simil", C11L);
})();

