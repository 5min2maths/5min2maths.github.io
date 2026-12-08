
(function (S) {
const { pk, nz, rnd, g2, den, N, NP, F, FS, sg, X, co, lin, linE, QN, QR, QX, QS, QSet, QP, GR, GX, GP, TR, TX, TS, P, reg, deg, rad, cm, m_, EUR, LF, CS, tri, cfg, TH, SC, fr, AD, PR, T, ADP } = S;

const PT = (x, y) => M("(" + N(x) + " \\,;\\, " + N(y) + ")");
const VG = {
1: [
() => { const A = [nz(-5, 5), nz(-5, 5)], B = [nz(-6, 6), nz(-6, 6)], C = [nz(-5, 5), nz(-5, 5)], D = [C[0] + B[0] - A[0], C[1] + B[1] - A[1]]; if (B[0] === A[0] && B[1] === A[1]) return null;
return QP("Dans un repère, " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + " et " + M("C") + PT(...C) + ". La translation qui transforme " + M("A") + " en " + M("B") + " transforme " + M("C") + " en " + M("D") + ". Donne les coordonnées de " + M("D") + ". Réponds « x ; y ».", D,
"Pour aller de " + M("A") + " à " + M("B") + ", on se déplace de " + M(N(B[0] - A[0])) + " en abscisse et de " + M(N(B[1] - A[1])) + " en ordonnée. On fait le même déplacement depuis " + M("C") + " : " + M("D") + PT(...D) + ". " + M("ABDC") + " est un parallélogramme.",
{ ctx: "translation", guide: [GP("Déplacement de " + M("A") + " à " + M("B") + " (abscisse ; ordonnée) ?", [B[0] - A[0], B[1] - A[1]], PT(B[0] - A[0], B[1] - A[1]) + "."), GP(M("D") + " ?", D, PT(...D) + ".")],
traps: [{ spec: { kind: "pair", values: [C[0] - B[0] + A[0], C[1] - B[1] + A[1]] }, m: "Le déplacement va de A vers B (pas de B vers A)." }, { spec: { kind: "pair", values: [B[0] - A[0], B[1] - A[1]] }, m: "C'est le déplacement : ajoute-le aux coordonnées de C." }] }); },
() => { const A = [nz(-5, 5), nz(-5, 5)], B = [nz(-5, 5), nz(-5, 5)], C = [nz(-5, 5), nz(-5, 5)], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; if ((A[0] - B[0]) * (C[1] - B[1]) === (A[1] - B[1]) * (C[0] - B[0])) return null;
return QP("Dans un repère, " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + " et " + M("C") + PT(...C) + ". Donne les coordonnées du point " + M("D") + " tel que " + M("ABCD") + " soit un parallélogramme (sommets dans cet ordre). Réponds « x ; y ».", D,
M("ABCD") + " est un parallélogramme si " + M("\\overrightarrow{AD} = \\overrightarrow{BC}") + " : le déplacement de " + M("B") + " à " + M("C") + " est " + PT(C[0] - B[0], C[1] - B[1]) + ", qu'on applique à " + M("A") + " : " + M("D") + PT(...D) + ".",
{ ctx: "parallelogramme", guide: [GP("Coordonnées de " + M("\\overrightarrow{BC}") + " (déplacement de B à C) ?", [C[0] - B[0], C[1] - B[1]], PT(C[0] - B[0], C[1] - B[1]) + "."), GP(M("D") + " ?", D, PT(...D) + ".")],
traps: [{ spec: { kind: "pair", values: [B[0] + C[0] - A[0], B[1] + C[1] - A[1]] }, m: "L'ordre des sommets compte : ABCD, donc AD = BC." }, { spec: { kind: "pair", values: [A[0] + B[0] - C[0], A[1] + B[1] - C[1]] }, m: "ABCD : D est en face de B, AD = BC." }] }); },
() => { const A = [nz(-5, 5), nz(-5, 5)], u = [nz(-5, 5), nz(-5, 5)], B = [A[0] + u[0], A[1] + u[1]];
return QP("Le vecteur " + M("\\overrightarrow{AB}") + " a pour coordonnées " + PT(...u) + " et " + M("A") + PT(...A) + ". Donne les coordonnées de " + M("B") + ". Réponds « x ; y ».", B,
M("x_B = x_A + " + NP(u[0]) + " = " + N(B[0])) + " et " + M("y_B = y_A + " + NP(u[1]) + " = " + N(B[1])) + ".",
{ ctx: "extremite", guide: [GR(M("x_B") + " ?", B[0], M(N(B[0])) + "."), GR(M("y_B") + " ?", B[1], M(N(B[1])) + "."), GP(M("B") + " ?", B, PT(...B) + ".")],
traps: [{ spec: { kind: "pair", values: [A[0] - u[0], A[1] - u[1]] }, m: "AB va de A vers B : on ajoute ses coordonnées à celles de A." }, { spec: { kind: "pair", values: u }, m: "Ce sont les coordonnées du vecteur, pas du point B." }] }); },
],
2: [
() => { const A = [nz(-4, 4), nz(-4, 4)], B = [nz(-4, 4), nz(-4, 4)], C = [nz(-4, 4), nz(-4, 4)], D = [nz(-4, 4), nz(-4, 4)], s = [B[0] - A[0] + D[0] - C[0], B[1] - A[1] + D[1] - C[1]];
return QP("Dans un repère, " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + ", " + M("C") + PT(...C) + " et " + M("D") + PT(...D) + ". Donne les coordonnées du vecteur " + M("\\overrightarrow{AB} + \\overrightarrow{CD}") + ". Réponds « x ; y ».", s,
M("\\overrightarrow{AB}") + PT(B[0] - A[0], B[1] - A[1]) + " et " + M("\\overrightarrow{CD}") + PT(D[0] - C[0], D[1] - C[1]) + " : la somme a pour coordonnées " + PT(...s) + ".",
{ ctx: "somme", guide: [GP(M("\\overrightarrow{AB}") + " ?", [B[0] - A[0], B[1] - A[1]], PT(B[0] - A[0], B[1] - A[1]) + "."), GP(M("\\overrightarrow{CD}") + " ?", [D[0] - C[0], D[1] - C[1]], PT(D[0] - C[0], D[1] - C[1]) + "."), GP("Somme ?", s, PT(...s) + ".")],
traps: [{ spec: { kind: "pair", values: [A[0] - B[0] + C[0] - D[0], A[1] - B[1] + C[1] - D[1]] }, m: "Coordonnées de AB : arrivée moins départ (\\(x_B - x_A\\))." }, { spec: { kind: "pair", values: [D[0] - A[0], D[1] - A[1]] }, m: "Chasles ne s'applique que si l'arrivée du premier est le départ du second : ici, calcule les deux vecteurs." }] }); },
() => { const A = [nz(-5, 5), nz(-5, 5)], I = [nz(-4, 4), nz(-4, 4)], B = [2 * I[0] - A[0], 2 * I[1] - A[1]];
return QP(M("I") + PT(...I) + " est le milieu du segment " + M("[AB]") + ", avec " + M("A") + PT(...A) + ". Donne les coordonnées de " + M("B") + ". Réponds « x ; y ».", B,
M("I") + " milieu de " + M("[AB]") + " : " + M("\\overrightarrow{AI} = \\overrightarrow{IB}") + ". " + M("\\overrightarrow{AI}") + PT(I[0] - A[0], I[1] - A[1]) + ", qu'on applique à " + M("I") + " : " + M("B") + PT(...B) + ".",
{ ctx: "milieu", guide: [GP(M("\\overrightarrow{AI}") + " ?", [I[0] - A[0], I[1] - A[1]], PT(I[0] - A[0], I[1] - A[1]) + "."), GP(M("B") + " ?", B, PT(...B) + ".")],
traps: [{ spec: { kind: "pair", values: [(A[0] + I[0]) / 2, (A[1] + I[1]) / 2] }, m: "I est le milieu de [AB] : B est au-delà de I, à la même distance que A." }, { spec: { kind: "pair", values: [I[0] - A[0], I[1] - A[1]] }, m: "C'est le vecteur AI : ajoute-le à I." }] }); },
() => { const M0 = [nz(-5, 5), nz(-5, 5)], u = [nz(-4, 4), nz(-4, 4)], v = [nz(-4, 4), nz(-4, 4)], P = [M0[0] + u[0] + v[0], M0[1] + u[1] + v[1]];
return QP("On applique au point " + M("M") + PT(...M0) + " la translation de vecteur " + M("\\vec{u}") + PT(...u) + ", puis celle de vecteur " + M("\\vec{v}") + PT(...v) + ". Où arrive le point ? Réponds « x ; y ».", P,
"Enchaîner deux translations revient à faire la translation de vecteur " + M("\\vec{u} + \\vec{v}") + PT(u[0] + v[0], u[1] + v[1]) + " : " + PT(...P) + ".",
{ ctx: "enchainement", guide: [GP("Après la première translation ?", [M0[0] + u[0], M0[1] + u[1]], PT(M0[0] + u[0], M0[1] + u[1]) + "."), GP("Point d'arrivée ?", P, PT(...P) + ".")],
traps: [{ spec: { kind: "pair", values: [M0[0] + u[0], M0[1] + u[1]] }, m: "Il reste la seconde translation." }, { spec: { kind: "pair", values: [u[0] + v[0], u[1] + v[1]] }, m: "C'est le vecteur u + v ; on l'applique au point M." }] }); },
],
3: [
() => { const A = [nz(-4, 4), nz(-4, 4)], B = [nz(-4, 4), nz(-4, 4)], C = [nz(-4, 4), nz(-4, 4)], m = nz(-5, 6), Dy = C[1] + B[1] - A[1], D = [C[0] + B[0] - A[0], Dy], k = R.rand() < 0.5;
if (A[0] === B[0] && A[1] === B[1]) return null;
const Dx = D[0] - m;
return QN("Dans un repère, " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + ", " + M("C") + PT(...C) + " et " + M("D(m" + sg(Dx) + " \\,;\\, " + N(Dy) + ")") + ". Pour quelle valeur de " + M("m") + " a-t-on " + M("\\overrightarrow{AB} = \\overrightarrow{CD}") + " ?", m,
M("\\overrightarrow{AB}") + PT(B[0] - A[0], B[1] - A[1]) + " ; " + M("\\overrightarrow{CD}(m" + sg(Dx - C[0]) + " \\,;\\, " + N(Dy - C[1]) + ")") + ". Les ordonnées sont égales ; les abscisses : " + M("m" + sg(Dx - C[0]) + " = " + N(B[0] - A[0])) + ", " + M("m = " + N(m)) + ".",
{ ctx: "parametre", guide: [GR("Abscisse de " + M("\\overrightarrow{AB}") + " ?", B[0] - A[0], M(N(B[0] - A[0])) + "."), GR(M("m") + " ?", m, M(N(m)) + ".")],
traps: [TR(D[0], "On cherche m, pas l'abscisse de D."), TR(m + 2 * Dx, M("x_D = m + " + Dx) + " : isole m.")] }); },
() => { const A = [nz(-4, 4), nz(-4, 4)], B = [nz(-4, 4), nz(-4, 4)], C = [nz(-4, 4), nz(-4, 4)], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
if ((A[0] - B[0]) * (C[1] - B[1]) === (A[1] - B[1]) * (C[0] - B[0])) return null;
return QP(M("ABCD") + " est un parallélogramme avec " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + " et " + M("C") + PT(...C) + ". Donne les coordonnées de son centre " + M("O") + " (fractions ou décimaux acceptés). Réponds « x ; y ».", O,
"Les diagonales d'un parallélogramme se coupent en leur milieu : " + M("O") + " est le milieu de " + M("[AC]") + ", " + PT(...O) + ". (Inutile de calculer " + M("D") + PT(...D) + ".)",
{ ctx: "centre", guide: [GP("Milieu de " + M("[AC]") + " ?", O, PT(...O) + ".")],
traps: [{ spec: { kind: "pair", values: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2] }, m: "Le centre est le milieu d'une diagonale ([AC] ou [BD]), pas d'un côté." }, { spec: { kind: "pair", values: D }, m: "C'est le quatrième sommet D, pas le centre." }] }); },
() => { const A = [nz(-4, 4), nz(-4, 4)], B = [nz(-4, 4), nz(-4, 4)], C = [nz(-4, 4), nz(-4, 4)], E = [B[0] + C[0] - A[0], B[1] + C[1] - A[1]];
return QP("Dans un repère, " + M("A") + PT(...A) + ", " + M("B") + PT(...B) + " et " + M("C") + PT(...C) + ". Le point " + M("E") + " vérifie " + M("\\overrightarrow{AE} = \\overrightarrow{AB} + \\overrightarrow{AC}") + ". Donne ses coordonnées. Réponds « x ; y ».", E,
M("\\overrightarrow{AB}") + PT(B[0] - A[0], B[1] - A[1]) + " et " + M("\\overrightarrow{AC}") + PT(C[0] - A[0], C[1] - A[1]) + " : " + M("\\overrightarrow{AE}") + PT(B[0] + C[0] - 2 * A[0], B[1] + C[1] - 2 * A[1]) + ", donc " + M("E") + PT(...E) + " (" + M("ABEC") + " est un parallélogramme).",
{ ctx: "regle-parallelogramme", guide: [GP(M("\\overrightarrow{AB} + \\overrightarrow{AC}") + " ?", [B[0] + C[0] - 2 * A[0], B[1] + C[1] - 2 * A[1]], PT(B[0] + C[0] - 2 * A[0], B[1] + C[1] - 2 * A[1]) + "."), GP(M("E") + " ?", E, PT(...E) + ".")],
traps: [{ spec: { kind: "pair", values: [B[0] + C[0] - 2 * A[0], B[1] + C[1] - 2 * A[1]] }, m: "C'est le vecteur AE ; ajoute-le aux coordonnées de A." }, { spec: { kind: "pair", values: [B[0] + C[0], B[1] + C[1]] }, m: "On ajoute des vecteurs, pas des points." }] }); },
],
};



const tvTex = (xs, ys) => M("\\begin{array}{c|" + "c".repeat(2 * xs.length - 1) + "} x & " + xs.map(N).join(" & & ") + " \\\\ \\hline f(x) & " + ys.map((y, i) => N(y) + (i < ys.length - 1 ? " & " + (ys[i + 1] > y ? "\\nearrow" : "\\searrow") : "")).join(" & ") + " \\end{array}");
const mkTab = (n, up0) => { const xs = [R.int(-6, -3)]; for (let i = 1; i < n; i++) xs.push(xs[i - 1] + R.int(2, 4)); const up = up0 === undefined ? R.rand() < 0.5 : up0, ys = [];
for (let i = 0; i < n; i++) ys.push(i === 0 ? nz(-5, 5) : ys[i - 1] + ((i % 2 === 1) === up ? 1 : -1) * R.int(2, 6)); return { xs, ys }; };
const INTRO = "Voici le tableau de variations d'une fonction " + M("f") + " : ";
const TV = {
1: [
() => { const { xs, ys } = mkTab(4), mx = Math.max(...ys), wantMax = R.rand() < 0.5, v = wantMax ? mx : Math.min(...ys);
return QN(INTRO + tvTex(xs, ys) + " Quel est le " + (wantMax ? "maximum" : "minimum") + " de " + M("f") + " sur " + M("[" + N(xs[0]) + " \\,;\\, " + N(xs[3]) + "]") + " ?", v,
"On compare les valeurs aux sommets des flèches et aux bornes : " + M(ys.map(N).join(" ; ")) + ". Le " + (wantMax ? "maximum" : "minimum") + " vaut " + M(N(v)) + ", atteint en " + M("x = " + N(xs[ys.indexOf(v)])) + ".",
{ ctx: wantMax ? "maximum" : "minimum", shownOk: true, guide: [GR("Le " + (wantMax ? "maximum" : "minimum") + " ?", v, M(N(v)) + ".")],
traps: [TR(xs[ys.indexOf(v)], "C'est l'abscisse où il est atteint ; on demande la valeur de f."), TR(wantMax ? Math.max(ys[1], ys[2]) === v ? Math.max(ys[0], ys[3]) : Math.max(ys[1], ys[2]) : Math.min(ys[1], ys[2]) === v ? Math.min(ys[0], ys[3]) : Math.min(ys[1], ys[2]), "Compare aussi les valeurs aux bornes de l'intervalle.")] }); },
() => { const dec = R.rand() < 0.5, { xs, ys } = mkTab(4, dec), i = 1, iv = [[xs[i], true, xs[i + 1], true]];
return QS(INTRO + tvTex(xs, ys) + " Sur quel intervalle " + M("f") + " est-elle " + (dec ? "décroissante" : "croissante") + " ?", iv,
"La flèche " + (dec ? "descend" : "monte") + " entre " + M(N(xs[i])) + " et " + M(N(xs[i + 1])) + " : " + M("f") + " est " + (dec ? "décroissante" : "croissante") + " sur " + M("[" + N(xs[i]) + " \\,;\\, " + N(xs[i + 1]) + "]") + ".",
{ ctx: dec ? "decroissante" : "croissante", guide: [{ ask: "Intervalle ?", spec: solsetSpec(iv), sol: M("[" + N(xs[i]) + " \\,;\\, " + N(xs[i + 1]) + "]") + "." }],
traps: [TS([[Math.min(ys[i], ys[i + 1]), true, Math.max(ys[i], ys[i + 1]), true]], "L'intervalle porte sur x (première ligne), pas sur les valeurs de f."), TS([[xs[0], true, xs[1], true]], "Regarde le sens de chaque flèche.")] }); },
() => { const { xs, ys } = mkTab(3), up = ys[1] > ys[0], a = xs[0] + 0.5, b = xs[1] - 0.5, big = up ? b : a;
return QN(INTRO + tvTex(xs, ys) + " Sans connaître " + M("f(" + N(a) + ")") + " ni " + M("f(" + N(b) + ")") + ", lequel de ces deux nombres est le plus grand ? Réponds " + M(N(a)) + " si c'est " + M("f(" + N(a) + ")") + ", " + M(N(b)) + " si c'est " + M("f(" + N(b) + ")") + ".", big,
M(N(a)) + " et " + M(N(b)) + " sont dans " + M("[" + N(xs[0]) + " \\,;\\, " + N(xs[1]) + "]") + ", où " + M("f") + " est " + (up ? "croissante : elle conserve l'ordre" : "décroissante : elle inverse l'ordre") + ". Donc " + M("f(" + N(big) + ")") + " est le plus grand.",
{ ctx: "comparer", shownOk: true, guide: [GR("Sur cet intervalle, " + M("f") + " est-elle croissante (1) ou décroissante (−1) ?", up ? 1 : -1, up ? "Croissante." : "Décroissante."), GR("Le plus grand est " + M("f(\\dots)") + " : tape le nombre entre parenthèses.", big, M("f(" + N(big) + ")") + ".")],
traps: [TR(up ? a : b, up ? "f croissante conserve l'ordre : le plus grand x donne la plus grande image." : "f décroissante inverse l'ordre.")] }); },
],
2: [
() => { const { xs, ys } = mkTab(4), lo = Math.min(...ys), hi = Math.max(...ys); let k = R.int(lo + 1, hi - 1); if (ys.includes(k)) k += 0.5;
let n = 0; for (let i = 0; i < 3; i++) if ((ys[i] - k) * (ys[i + 1] - k) < 0) n++;
return QN(INTRO + tvTex(xs, ys) + " Combien de solutions l'équation " + M("f(x) = " + N(k)) + " a-t-elle sur " + M("[" + N(xs[0]) + " \\,;\\, " + N(xs[3]) + "]") + " ?", n,
"Sur chaque intervalle où " + M("f") + " est monotone, la valeur " + M(N(k)) + " est atteinte au plus une fois, et elle l'est si elle est entre les valeurs aux extrémités. Ici : " + n + " intervalle" + (n > 1 ? "s" : "") + " sur 3.",
{ ctx: "nb-solutions", guide: [GR("Sur combien des trois intervalles " + M(N(k)) + " est-il compris entre les deux valeurs aux extrémités ?", n, M(n) + ".")],
traps: [TR(n === 1 ? 2 : 1, "Regarde chaque flèche : " + N(k).replace("{,}", ",") + " est-il entre la valeur de départ et la valeur d'arrivée ?"), TR(3, "Toutes les flèches ne passent pas par " + N(k).replace("{,}", ",") + ".")] }); },
() => { const { xs, ys } = mkTab(4), j = R.int(1, 2), sub = ys.slice(j), wantMax = R.rand() < 0.5, v = wantMax ? Math.max(...sub) : Math.min(...sub);
if (v === (wantMax ? Math.max(...ys) : Math.min(...ys))) return null;
return QN(INTRO + tvTex(xs, ys) + " Quel est le " + (wantMax ? "maximum" : "minimum") + " de " + M("f") + " sur l'intervalle " + M("[" + N(xs[j]) + " \\,;\\, " + N(xs[3]) + "]") + " ?", v,
"On ne regarde que la partie du tableau entre " + M(N(xs[j])) + " et " + M(N(xs[3])) + " : valeurs " + M(sub.map(N).join(" ; ")) + ". " + (wantMax ? "Maximum" : "Minimum") + " : " + M(N(v)) + ".",
{ ctx: "extremum-partiel", shownOk: true, guide: [GR("Valeurs de " + M("f") + " utiles (bornes et sommets) : la plus " + (wantMax ? "grande" : "petite") + " ?", v, M(N(v)) + ".")],
traps: [TR(wantMax ? Math.max(...ys) : Math.min(...ys), "Sur [" + xs[j] + " ; " + xs[3] + "] seulement : ignore le début du tableau.")] }); },
() => { const { xs, ys } = mkTab(4); if (ys.includes(0)) return null;
let n = 0; for (let i = 0; i < 3; i++) if (ys[i] * ys[i + 1] < 0) n++; if (!n) return null;
return QN(INTRO + tvTex(xs, ys) + " Combien de fois la courbe de " + M("f") + " coupe-t-elle l'axe des abscisses ?", n,
"La courbe coupe l'axe des abscisses quand " + M("f(x) = 0") + ", c'est-à-dire sur chaque flèche qui passe d'une valeur négative à une valeur positive (ou l'inverse) : " + n + " fois.",
{ ctx: "zeros", guide: [GR("Combien de flèches changent de signe ?", n, M(n) + ".")],
traps: [TR(n + 1, "Une flèche qui reste du même signe ne coupe pas l'axe."), TR(3, "Regarde le signe des valeurs aux deux bouts de chaque flèche.")] }); },
],
3: [
() => { const a = nz(-3, 3), b = nz(-6, 6), lo = a - R.int(1, 4), hi = a + R.int(1, 4), s = pk([1, -1]), vals = [lo, a, hi].map((x) => s * (x - a) ** 2 + b), v = s > 0 ? b : Math.max(...vals.filter((_, i) => i !== 1));
const askMin = s > 0;
return QN("Soit " + M("f(x) = " + (s < 0 ? "-" : "") + "(x" + sg(-a) + ")^2" + sg(b)) + " sur " + M("[" + N(lo) + " \\,;\\, " + N(hi) + "]") + ". Dresse son tableau de variations. Quel est son " + (askMin ? "minimum" : "maximum") + " sur cet intervalle ?", s > 0 ? b : b,
"Forme canonique : " + M("f") + " est " + (s > 0 ? "décroissante puis croissante" : "croissante puis décroissante") + ", avec un " + (s > 0 ? "minimum" : "maximum") + " en " + M("x = " + N(a)) + " : " + M("f(" + N(a) + ") = " + N(b)) + ". Tableau : " + tvTex([lo, a, hi], vals) + ".",
{ ctx: "canonique", guide: [GR("En quelle abscisse la flèche change-t-elle de sens ?", a, M("x = " + N(a)) + "."), GR((askMin ? "Minimum" : "Maximum") + " ?", b, M(N(b)) + ".")],
traps: [TR(a, "C'est l'abscisse ; on demande la valeur."), TR(-b, "f(" + a + ") = " + b + " : (x − " + a + ")² s'annule.")] }); },
() => { const { xs, ys } = mkTab(4), iv = [[Math.min(...ys), true, Math.max(...ys), true]];
return QS(INTRO + tvTex(xs, ys) + " Quand " + M("x") + " parcourt " + M("[" + N(xs[0]) + " \\,;\\, " + N(xs[3]) + "]") + ", dans quel intervalle " + M("f(x)") + " prend-elle ses valeurs ? Donne le plus petit intervalle possible.", iv,
M("f") + " est continue sur l'intervalle (pas de saut) : elle prend toutes les valeurs entre son minimum " + M(N(iv[0][0])) + " et son maximum " + M(N(iv[0][2])) + ", donc " + M("f(x) \\in [" + N(iv[0][0]) + " \\,;\\, " + N(iv[0][2]) + "]") + ".",
{ ctx: "image-intervalle", guide: [GR("Minimum ?", iv[0][0], M(N(iv[0][0])) + "."), GR("Maximum ?", iv[0][2], M(N(iv[0][2])) + "."), { ask: "Intervalle des valeurs ?", spec: solsetSpec(iv), sol: M("[" + N(iv[0][0]) + " \\,;\\, " + N(iv[0][2]) + "]") + "." }],
traps: [TS([[Math.min(ys[0], ys[3]), true, Math.max(ys[0], ys[3]), true]], "Les valeurs aux bornes ne suffisent pas : regarde aussi les sommets des flèches."), TS([[xs[0], true, xs[3], true]], "C'est l'intervalle des x ; on demande les valeurs de f.")] }); },
() => { const { xs, ys } = mkTab(4); let k = R.rand() < 0.5 ? ys[1] + (ys[2] > ys[1] ? 1 : -1) * 0.5 : (ys[2] + ys[3]) / 2, n = 0; for (let i = 1; i < 3; i++) if ((ys[i] - k) * (ys[i + 1] - k) < 0) n++;


if (ys.slice(1).includes(k)) return null;
return QN(INTRO + tvTex(xs, ys) + " Combien de solutions l'équation " + M("f(x) = " + N(k)) + " a-t-elle sur " + M("[" + N(xs[1]) + " \\,;\\, " + N(xs[3]) + "]") + " ?", n,
"On ne regarde que les flèches entre " + M(N(xs[1])) + " et " + M(N(xs[3])) + " : " + M(N(k)) + " est atteint une fois sur chaque flèche qui l'encadre, soit " + n + " solution" + (n > 1 ? "s" : "") + ".",
{ ctx: "nb-solutions-partiel", guide: [GR("Nombre de flèches (entre " + M(N(xs[1])) + " et " + M(N(xs[3])) + ") qui encadrent " + M(N(k)) + " ?", n, M(n) + ".")],
traps: [TR(n + ((ys[0] - k) * (ys[1] - k) < 0 ? 1 : 0), "Seulement sur [" + xs[1] + " ; " + xs[3] + "] : la première flèche ne compte pas."), TR(n + 1, "Compte les flèches qui encadrent " + N(k).replace("{,}", ",") + ".")] }); },
],
};

const nbSol = (ys, k) => { let n = 0; for (let i = 0; i + 1 < ys.length; i++) if ((k - ys[i]) * (k - ys[i + 1]) < 0) n++; return n; };
const pickK = (ys, want) => { const lo = Math.min(...ys) - 3, hi = Math.max(...ys) + 3; const ks = []; for (let k = lo; k <= hi; k++) if (!ys.includes(k) && (want === undefined || nbSol(ys, k) === want)) ks.push(k); return ks.length ? pk(ks) : null; };
const TVP = [() => {
const cx = pk(["fonction", "temperature", "altitude", "benefice"]);
if (cx === "fonction") {
let xs, ys, k1, k2; do { const x0 = R.int(-6, -1), x1 = x0 + R.int(2, 6), x2 = x1 + R.int(2, 6), dn = R.rand() < 0.5, y1 = R.int(-8, 8); xs = [x0, x1, x2]; ys = dn ? [y1 + R.int(2, 9), y1, y1 + R.int(2, 9)] : [y1 - R.int(2, 9), y1, y1 - R.int(2, 9)]; k1 = pickK(ys, 2); k2 = pickK(ys, 1); } while (k1 === null || k2 === null || ys[0] === ys[2]);
const dn = ys[1] < ys[0], ext = dn ? Math.min(...ys) : Math.max(...ys), [p, q] = pk([[k1, k2], [k2, k1]]);
return PR(cx, "Tableau de variations de f sur [" + T(xs[0]) + " ; " + T(xs[2]) + "] : f(" + T(xs[0]) + ") = " + T(ys[0]) + ", f(" + T(xs[1]) + ") = " + T(ys[1]) + ", f(" + T(xs[2]) + ") = " + T(ys[2]) + " ; f est " + (dn ? "décroissante" : "croissante") + " sur [" + T(xs[0]) + " ; " + T(xs[1]) + "], puis " + (dn ? "croissante" : "décroissante") + " sur [" + T(xs[1]) + " ; " + T(xs[2]) + "].",
[["a) " + (dn ? "Minimum" : "Maximum") + " de f sur [" + T(xs[0]) + " ; " + T(xs[2]) + "]", ext], ["b) Nombre de solutions de f(x) = " + T(p), nbSol(ys, p)], ["c) Nombre de solutions de f(x) = " + T(q), nbSol(ys, q)]],
["Une flèche va de " + T(ys[0]) + " à " + T(ys[1]) + ", l'autre de " + T(ys[1]) + " à " + T(ys[2]) + ".", "Sur une flèche, f prend une fois chaque valeur comprise entre ses deux extrémités."],
"a) " + M(N(ext)) + " en " + M("x = " + N(xs[1])) + " ; b) " + M(N(p)) + (nbSol(ys, p) === 2 ? " est sur les deux flèches : 2 solutions" : " n'est que sur une flèche : 1 solution") + " ; c) " + M(N(q)) + (nbSol(ys, q) === 2 ? " est sur les deux flèches : 2 solutions" : " n'est que sur une flèche : 1 solution") + ".");
}
if (cx === "temperature") {
let ys, h1, h2, k; do { const y0 = R.int(-3, 4), y1 = y0 - R.int(2, 6), y2 = y1 + R.int(5, 12), y3 = y2 - R.int(2, 7); ys = [y0, y1, y2, y3]; h1 = R.int(5, 8); h2 = R.int(13, 16); k = pickK(ys.slice(0, 4)); } while (k === null || nbSol(ys, k) === 0 || ys[3] === ys[1] || ys[0] === ys[2]);
const mn = Math.min(...ys), mx = Math.max(...ys), ville = pk(["Strasbourg", "Besançon", "Clermont-Ferrand", "Mouthe", "Nancy", "Lille", "Metz"]);
return PR(cx, "Un jour d'hiver à " + ville + ", la température (en °C) varie ainsi : de 0 h à " + h1 + " h, elle baisse de " + T(ys[0]) + " °C à " + T(ys[1]) + " °C ; de " + h1 + " h à " + h2 + " h, elle monte jusqu'à " + T(ys[2]) + " °C ; de " + h2 + " h à 24 h, elle baisse jusqu'à " + T(ys[3]) + " °C.",
[["a) Température minimale de la journée (°C)", mn], ["b) Nombre d'instants de la journée où la température vaut " + T(k) + " °C", nbSol(ys, k)], ["c) Écart entre la température maximale et la température minimale (°C)", mx - mn]],
["Fais le tableau de variations : trois flèches.", "Une valeur est atteinte une fois sur chaque flèche qui la « traverse »."],
"Tableau : " + M(N(ys[0]) + " \\searrow " + N(ys[1]) + " \\nearrow " + N(ys[2]) + " \\searrow " + N(ys[3])) + ". a) " + M(N(mn)) + " °C ; b) " + M(N(k)) + " °C est atteinte sur " + nbSol(ys, k) + " flèche" + (nbSol(ys, k) > 1 ? "s" : "") + " : " + nbSol(ys, k) + " instant" + (nbSol(ys, k) > 1 ? "s" : "") + " ; c) " + M(N(mx) + " - " + NP(mn) + " = " + N(mx - mn)) + " °C.");
}
if (cx === "altitude") {
let ys, ds, k; do { ys = [10 * R.int(40, 90), 10 * R.int(150, 260), 10 * R.int(50, 120), 10 * R.int(120, 210)]; const d1 = R.int(20, 60), d2 = d1 + R.int(15, 35), d3 = d2 + R.int(10, 25); ds = [0, d1, d2, d3]; k = 100 * R.int(Math.ceil(Math.min(...ys) / 100), Math.floor(Math.max(...ys) / 100)); } while (ys[2] >= ys[0] + 200 || ys[3] <= ys[2] + 300 || ys.includes(k) || nbSol(ys, k) < 1);
const mass = pk(["des Alpes", "des Pyrénées", "du Massif central"]), dp = ys[1] - ys[0] + ys[3] - ys[2];
return PR(cx, "Profil d'une étape de montagne du Tour de France " + mass + " : départ à " + T(ys[0]) + " m d'altitude ; la route monte jusqu'à un col à " + T(ys[1]) + " m (km " + ds[1] + "), descend jusqu'à la vallée à " + T(ys[2]) + " m (km " + ds[2] + "), puis monte jusqu'à l'arrivée à " + T(ys[3]) + " m (km " + ds[3] + ").",
[["a) Altitude maximale de l'étape (m)", Math.max(...ys)], ["b) Nombre de fois où les coureurs passent à " + T(k) + " m d'altitude", nbSol(ys, k)], ["c) Dénivelé positif total : somme des montées (m)", dp]],
["Tableau de variations de l'altitude en fonction de la distance : trois flèches.", "Dénivelé positif : on n'additionne que les montées."],
"Tableau : " + M(N(ys[0]) + " \\nearrow " + N(ys[1]) + " \\searrow " + N(ys[2]) + " \\nearrow " + N(ys[3])) + ". a) " + M(N(Math.max(...ys))) + " m ; b) " + M(N(k)) + " m est atteinte sur " + nbSol(ys, k) + " flèche" + (nbSol(ys, k) > 1 ? "s" : "") + " ; c) " + M("(" + N(ys[1]) + " - " + N(ys[0]) + ") + (" + N(ys[3]) + " - " + N(ys[2]) + ") = " + N(dp)) + " m.");
}
let ys, X, x1, k; do { X = pk([40, 50, 60, 80, 100]); x1 = Math.round(X * (0.35 + R.rand() * 0.3)); ys = [-100 * R.int(2, 8), 100 * R.int(4, 25), 100 * R.int(-6, 6)]; k = 100 * R.int(1, Math.floor(ys[1] / 100) - 1); } while (!ys[2] || ys[2] >= ys[1] || ys.includes(k) || ys.includes(0));
const [prod, reg2] = pk([["crêpières", "de Bretagne"], ["planches de surf", "des Landes"], ["paires de skis", "du Jura"], ["lampes de bureau", "de Normandie"], ["bicyclettes en bois", "de la Drôme"]]);
return PR(cx, "Une petite entreprise " + reg2 + " fabrique chaque mois entre 0 et " + X + " " + prod + ". Son bénéfice B(x) (en €) pour x objets est croissant sur [0 ; " + x1 + "] et décroissant sur [" + x1 + " ; " + X + "], avec B(0) = " + T(ys[0]) + ", B(" + x1 + ") = " + T(ys[1]) + " et B(" + X + ") = " + T(ys[2]) + ".",
[["a) Bénéfice maximal (€)", ys[1]], ["b) Nombre de quantités x pour lesquelles le bénéfice est nul", nbSol(ys, 0)], ["c) Nombre de quantités x pour lesquelles le bénéfice vaut " + T(k) + " €", nbSol(ys, k)]],
["Une flèche monte de " + T(ys[0]) + " à " + T(ys[1]) + ", l'autre descend jusqu'à " + T(ys[2]) + ".", "Pour b), regarde si 0 est entre les extrémités de chaque flèche."],
"Tableau : " + M(N(ys[0]) + " \\nearrow " + N(ys[1]) + " \\searrow " + N(ys[2])) + ". a) " + M(N(ys[1])) + " € pour " + x1 + " objets ; b) 0 est atteint sur " + nbSol(ys, 0) + " flèche" + (nbSol(ys, 0) > 1 ? "s" : "") + " : " + nbSol(ys, 0) + " ; c) " + M(N(k)) + " € : " + nbSol(ys, k) + ".");
}];
Object.assign(S, { PT, VG, tvTex, mkTab, INTRO, TV, nbSol, pickK, TVP });
})(FR3E);

