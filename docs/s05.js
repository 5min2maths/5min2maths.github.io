




(() => {


const VA = (id, lv, g, ...fns) => { const w = fns.map((f) => () => { const q = f(); if (q) q.co = g; return q; }); for (const l of lv === 3 ? [3, 4] : [lv]) { VARX[id] = VARX[id] || {}; VARX[id][l] = (VARX[id][l] || []).concat(w); } };
const who = () => R.pick(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam", "Léa", "Tom"]);
const cx = (c, v) => (c === 1 ? v : c === -1 ? "-" + v : c + v);
const sg = (c, v) => (c < 0 ? " - " + cx(-c, v) : " + " + cx(c, v));
const ex = (A, B) => A + "*x^2" + (B < 0 ? "-" + -B : "+" + B) + "*x";
const ex1 = (A, B) => A + "*x" + (B < 0 ? "-" + -B : "+" + B);
const QXt = (q, e, sol, o) => Object.assign(QX(q, e, sol, o), o.traps ? { traps: o.traps } : {});
const GE = (ask, e, sol) => ({ ask, spec: { kind: "expr", expr: e, form: "reduced" }, sol });


VA("valnum", 3, [9, 10],
() => clean(() => { const a = R.pick([0.5, 1.5, 2.5, 1.2]), b = R.int(2, 9), c1 = R.int(2, 4), c2 = R.int(2, 5), a2 = r6(a * a), v = r6(c1 * a2 + c2 * a * b);
return QV("Calcule " + M(c1 + "a^2 + " + c2 + "ab") + " pour " + M("a = " + dec(a)) + " et " + M("b = " + b) + ".", v,
M(c1 + " \\cdot " + dec(a) + "^2 + " + c2 + " \\cdot " + dec(a) + " \\cdot " + b + " = " + c1 + " \\cdot " + dec(a2) + " + " + dec(r6(c2 * a * b)) + " = " + dec(v)) + ".",
{ ctx: "dec2", guide: [GS(M(dec(a) + "^2") + " = ?", a2, M(dec(a) + " \\cdot " + dec(a) + " = " + dec(a2)) + "."), GS(M(c1 + " \\cdot " + dec(a2)) + " = ?", r6(c1 * a2), M(dec(r6(c1 * a2))) + "."), GS(M(c2 + " \\cdot " + dec(a) + " \\cdot " + b) + " = ?", r6(c2 * a * b), M(dec(r6(c2 * a * b))) + "."), GS("Total ?", v, M(dec(v)) + ".")],
traps: [TRAP(r6(c1 * 2 * a + c2 * a * b), M("a^2 = a \\cdot a") + ", pas " + M("2 \\cdot a") + "."), TRAP(r6((c1 * a) ** 2 + c2 * a * b), "Le carré ne porte que sur " + M("a") + " : calcule " + M("a^2") + ", puis multiplie par " + c1 + ".")] }); }),
() => clean(() => { const a = R.pick([2.5, 1.5, 3.5, 4.5]), b = R.int(3, 8), c = R.pick([1.2, 0.8, 2, 0.5]), ab = r6(a * b), bc = r6(b * c), ac = r6(a * c), v = r6(2 * (ab + bc + ac));
return QV("L'aire totale d'un pavé droit de dimensions " + M("a") + ", " + M("b") + " et " + M("c") + " vaut " + M("A = 2(ab + bc + ac)") + ". Calcule " + M("A") + " pour " + M("a = " + dec(a)) + " cm, " + M("b = " + b) + " cm et " + M("c = " + dec(c)) + " cm (en cm²).", v,
M("A = 2(" + dec(ab) + " + " + dec(bc) + " + " + dec(ac) + ") = 2 \\cdot " + dec(r6(ab + bc + ac)) + " = " + dec(v)) + " cm².",
{ ctx: "formule-pave", guide: [GS(M("ab") + " = ?", ab, M(dec(ab)) + "."), GS(M("bc") + " = ?", bc, M(dec(bc)) + "."), GS(M("ac") + " = ?", ac, M(dec(ac)) + "."), GS(M("A = 2(ab + bc + ac)") + " = ?", v, M(dec(v)) + " cm².")],
traps: [TRAP(r6(ab + bc + ac), "N'oublie pas le facteur 2 : chaque face a sa face opposée."), TRAP(r6(a * b * c), "Ça, c'est le volume.")] }); }),
() => clean(() => { const x = R.pick([0.5, 1.5, 2.5]), k = R.pick([2, 4]), m = R.int(1, 5), n = R.int(2, 6), in1 = r6(k * x + m), v = r6(in1 * in1 - n * x);
return QV("Calcule " + M("(" + k + "x + " + m + ")^2 - " + n + "x") + " pour " + M("x = " + dec(x)) + ".", v,
M("(" + k + " \\cdot " + dec(x) + " + " + m + ")^2 - " + n + " \\cdot " + dec(x) + " = " + dec(in1) + "^2 - " + dec(r6(n * x)) + " = " + dec(r6(in1 * in1)) + " - " + dec(r6(n * x)) + " = " + dec(v)) + ".",
{ ctx: "carre-dec", guide: [GS("La parenthèse d'abord : " + M(k + " \\cdot " + dec(x) + " + " + m) + " = ?", in1, M(dec(in1)) + "."), GS("Son carré ?", r6(in1 * in1), M(dec(in1) + "^2 = " + dec(r6(in1 * in1))) + "."), GS("Résultat ?", v, M(dec(v)) + ".")],
traps: [TRAP(r6((k * x) ** 2 + m * m - n * x), "Le carré d'une somme n'est pas la somme des carrés : calcule d'abord la parenthèse."), TRAP(r6(2 * in1 - n * x), "Le carré : la parenthèse multipliée par elle-même, pas par 2.")] }); }),
);

VA("prio", 3, [9, 10],
() => clean(() => { let a, b, c; do { a = R.int(30, 90); b = R.int(5, 9); c = R.int(2, 4); } while (a <= (b - c) ** 2); const v = a - (b - c) ** 2;
return QV("Calcule : " + M(a + " - (" + b + " - " + c + ")^2"), v, M(a + " - " + (b - c) + "^2 = " + a + " - " + (b - c) ** 2 + " = " + v) + ".",
{ ctx: "carre-pos", guide: [GS("La parenthèse : " + M(b + " - " + c) + " = ?", b - c, M(b - c) + "."), GS("Son carré ?", (b - c) ** 2, M((b - c) + "^2 = " + (b - c) ** 2) + "."), GS("Résultat ?", v, M(v) + ".")],
traps: [TRAP(a - b * b + c * c, "On calcule d'abord la parenthèse, puis son carré."), TRAP((a - b + c) ** 2, "La puissance passe avant la soustraction.")] }); }),
() => { let a, b, s, j, k; do { a = R.int(1, 4); b = R.int(1, 4); s = (a + b) ** 2; j = R.int(3, 9); k = R.int(1, j - 2); } while (a === b || [a, b, k].includes(j - k)); const m = j * s;
return QV("Calcule : " + M(m + " : (" + a + " + " + b + ")^2 - " + k), j - k, M(m + " : " + (a + b) + "^2 - " + k + " = " + m + " : " + s + " - " + k + " = " + j + " - " + k + " = " + (j - k)) + ".",
{ ctx: "quotient-carre", guide: [GS(M("(" + a + " + " + b + ")^2") + " = ?", s, M((a + b) + "^2 = " + s) + "."), GS(M(m + " : " + s) + " = ?", j, M(j) + "."), GS("Résultat ?", j - k, M(j - k) + ".")],
traps: [TRAP(m / (a * a + b * b) - k, M("(a + b)^2") + " n'est pas " + M("a^2 + b^2") + " : calcule d'abord la parenthèse."),
TRAP(m / (a + b) - k, "Le carré porte sur la parenthèse : divise par " + M((a + b) + "^2 = " + s) + ", pas par " + (a + b) + "."), TRAP(m / (s - k), "La division passe avant la soustraction : " + M(m + " : " + s) + " d'abord.")].filter((t) => Number.isInteger(t.v) && t.v !== j - k) }); },
() => clean(() => { const x = R.pick([1.5, 2.5, 0.5, 1.2]), c = R.int(2, 4), d = R.int(2, 5), y = R.pick([0.4, 0.6, 0.8, 1.5]), e = R.int(4, 9), x2 = r6(x * x), v = r6(c * x2 + d * (e - y));
return QV("Calcule : " + M(c + " \\cdot " + dec(x) + "^2 + " + d + " \\cdot (" + e + " - " + dec(y) + ")"), v, M(c + " \\cdot " + dec(x2) + " + " + d + " \\cdot " + dec(r6(e - y)) + " = " + dec(r6(c * x2)) + " + " + dec(r6(d * (e - y))) + " = " + dec(v)) + ".",
{ ctx: "puiss-dec", guide: [GS(M(dec(x) + "^2") + " = ?", x2, M(dec(x2)) + "."), GS("La parenthèse : " + M(e + " - " + dec(y)) + " = ?", r6(e - y), M(dec(r6(e - y))) + "."), GS("Résultat ?", v, M(dec(v)) + ".")],
traps: [TRAP(r6((c * x) ** 2 + d * (e - y)), "La puissance ne porte que sur " + M(dec(x)) + " : calcule " + M(dec(x) + "^2") + " puis multiplie par " + c + "."), TRAP(r6(c * 2 * x + d * (e - y)), M(dec(x) + "^2 = " + dec(x) + " \\cdot " + dec(x)) + ", pas " + M("2 \\cdot " + dec(x)) + ".")] }); }),
);

VA("angtri", 3, [9],
() => { let a; do a = R.int(55, 125); while (a === 90); return QV("Un trapèze rectangle a deux angles droits. Un autre de ses angles mesure " + a + "°. Combien mesure le quatrième (en degrés) ?", 180 - a, M("360° - 90° - 90° - " + a + "° = " + (180 - a) + "°") + ".",
{ ctx: "trapeze", guide: [GS("Somme des angles d'un quadrilatère (en degrés) ?", 360, "360°."), GS("Quatrième angle ?", 180 - a, M("360° - 180° - " + a + "° = " + (180 - a) + "°") + ".")], traps: [TRAP(360 - a, "Il y a aussi les deux angles droits à retirer."), TRAP(90 - a > 0 ? 90 - a : 270 - a, "Somme des angles d'un quadrilatère : 360°.")] }); },
() => { let a; do a = R.int(72, 98); while (a === 90); return QV("Un quadrilatère a trois angles égaux de " + a + "° chacun. Combien mesure le quatrième (en degrés) ?", 360 - 3 * a, M("360° - 3 \\cdot " + a + "° = " + (360 - 3 * a) + "°") + ".",
{ ctx: "trois-egaux", guide: [GS("Somme des trois angles égaux ?", 3 * a, M("3 \\cdot " + a + "° = " + 3 * a + "°") + "."), GS("Quatrième angle ?", 360 - 3 * a, M("360° - " + 3 * a + "° = " + (360 - 3 * a) + "°") + ".")], traps: [TRAP(180 - 3 * a > 0 ? 180 - 3 * a : 360 - a, "Quadrilatère : la somme des angles vaut 360°."), TRAP(360 - a, "Il y a trois angles de " + a + "° à retirer.")] }); },
() => { let x, d, e; do { x = R.int(30, 50); d = R.int(5, 25); e = 180 - 3 * x - d; } while (e < 5 || e > 40 || e === d);
return QV("Dans un triangle, un angle mesure " + d + "° de plus que le plus petit, et le troisième " + e + "° de plus que le plus petit. Combien mesure le plus petit angle (en degrés) ?", x, M("x + (x + " + d + ") + (x + " + e + ") = 180") + ", " + M("3x = " + (180 - d - e)) + ", " + M("x = " + x) + "°.",
{ ctx: "ecarts", guide: [GS("Retire les écarts à 180° : " + M("180 - " + d + " - " + e) + " = ?", 180 - d - e, M(180 - d - e) + "°."), GS("Partage en trois angles égaux : le plus petit ?", x, M((180 - d - e) + " : 3 = " + x) + "°.")], traps: [TRAP(60, "Les trois angles ne sont pas égaux : retire d'abord les écarts."), TRAP(x + e, "C'est le plus grand angle.")] }); },
);

VA("fracadd", 3, [9, 10],
() => clean(() => { let b, d, f, a, c, g, n, D; do { [b, d, f] = R.pick([[6, 4, 3], [4, 6, 12], [3, 4, 6], [5, 10, 4], [8, 6, 3], [9, 6, 4]]); a = R.int(1, b - 1); c = R.int(1, d - 1); g = R.int(1, f - 1); D = b * d * f / gcd(b * d * f, 1); n = a / b - c / d + g / f; } while (n <= 0 || gcd(a, b) !== 1 || gcd(c, d) !== 1 || gcd(g, f) !== 1);
const L = [b, d, f].reduce((p, q) => (p * q) / gcd(p, q)), N = Math.round(n * L), G = gcd(N, L);
return QV("Calcule et donne le résultat sous forme de fraction irréductible : " + M("\\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + d + "} + \\frac{" + g + "}{" + f + "}"), n,
"Dénominateur commun " + L + " : " + M("\\frac{" + (a * L) / b + "}{" + L + "} - \\frac{" + (c * L) / d + "}{" + L + "} + \\frac{" + (g * L) / f + "}{" + L + "} = \\frac{" + N + "}{" + L + "}" + (G > 1 ? " = \\frac{" + N / G + "}{" + L / G + "}" : "")) + ".",
{ ctx: "trois-pos", guide: [GS("Plus petit dénominateur commun ?", L, M(L) + "."), GS("Numérateur sur " + L + " ?", N, M((a * L) / b + " - " + (c * L) / d + " + " + (g * L) / f + " = " + N) + "."), GS("Résultat (fraction irréductible) ?", n, M((G > 1 ? "\\frac{" + N / G + "}{" + L / G + "}" : "\\frac{" + N + "}{" + L + "}")) + ".")],
traps: [TRAP((a - c + g) / (b + d + f), "On n'additionne pas les dénominateurs : on met au même dénominateur."), TRAP(a / b + c / d + g / f, "Attention au signe − devant " + M("\\frac{" + c + "}{" + d + "}") + ".")] }); }),
() => clean(() => { const e = R.int(2, 4), [b, d] = R.pick([[4, 6], [3, 4], [6, 8], [4, 10], [3, 5]]), a = R.int(1, b - 1), c = R.int(1, d - 1), v = e - a / b - c / d, L = (b * d) / gcd(b, d), N = Math.round(v * L), G = gcd(N, L);
return QV("Calcule et donne le résultat sous forme de fraction irréductible : " + M(e + " - \\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + d + "}"), v,
M(e + " = \\frac{" + e * L + "}{" + L + "}") + " ; " + M("\\frac{" + e * L + " - " + (a * L) / b + " - " + (c * L) / d + "}{" + L + "} = \\frac{" + N + "}{" + L + "}" + (G > 1 ? " = \\frac{" + N / G + "}{" + L / G + "}" : "")) + ".",
{ ctx: "entier-moins", guide: [GS("Dénominateur commun ?", L, M(L) + "."), GS(M(e) + " écrit sur " + L + " : numérateur ?", e * L, M(e * L) + "."), GS("Résultat (fraction irréductible) ?", v, M(G > 1 ? "\\frac{" + N / G + "}{" + L / G + "}" : "\\frac{" + N + "}{" + L + "}") + ".")],
traps: [TRAP((e - a - c) / L, "L'entier " + e + " s'écrit aussi sur " + L + " : " + M("\\frac{" + e * L + "}{" + L + "}") + "."), TRAP(e - a / b + c / d, "Les deux fractions sont retirées.")] }); }),
);

VA("quadri", 3, [9],
() => { const x = 2 * R.int(19, 41), v = (180 - x) / 2;
return QV("Dans un rectangle " + M("ABCD") + ", les diagonales se coupent en " + M("O") + " et l'angle " + M("\\widehat{AOB}") + " mesure " + x + "°. Combien mesure l'angle " + M("\\widehat{OAB}") + " (en degrés) ?", v,
"Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu : " + M("OA = OB") + ", le triangle " + M("AOB") + " est isocèle. " + M("\\widehat{OAB} = (180° - " + x + "°) : 2 = " + v + "°") + ".",
{ ctx: "rect-diag", guide: [GS("Le triangle AOB est isocèle en O. Somme de ses deux angles à la base (en degrés) ?", 180 - x, M("180° - " + x + "° = " + (180 - x) + "°") + "."), GS(M("\\widehat{OAB}") + " = ?", v, M((180 - x) + "° : 2 = " + v + "°") + ".")],
traps: [TRAP(180 - x, "Les deux angles à la base se partagent ce reste : divise par 2."), TRAP(90 - x / 2 === v ? x / 2 : 90 - x / 2, "Utilise le triangle isocèle AOB.")] }); },
() => { const a = 2 * R.int(28, 62), v = (180 - a) / 2;
return QV("Dans un losange " + M("ABCD") + ", l'angle " + M("\\widehat{ABC}") + " mesure " + a + "°. Combien mesure l'angle " + M("\\widehat{BAC}") + " entre le côté " + M("[AB]") + " et la diagonale " + M("[AC]") + " (en degrés) ?", v,
"Les côtés d'un losange sont égaux : " + M("BA = BC") + ", le triangle " + M("ABC") + " est isocèle en " + M("B") + ". " + M("\\widehat{BAC} = (180° - " + a + "°) : 2 = " + v + "°") + ".",
{ ctx: "losange-diag", guide: [GS("Le triangle ABC est isocèle en B. Que mesurent ensemble ses deux autres angles (en degrés) ?", 180 - a, M("180° - " + a + "° = " + (180 - a) + "°") + "."), GS(M("\\widehat{BAC}") + " = ?", v, M((180 - a) + "° : 2 = " + v + "°") + ".")],
traps: [TRAP(a / 2, "C'est la moitié de l'angle en B ; l'angle cherché est en A, dans le triangle isocèle ABC."), TRAP(180 - a, "Les deux angles à la base se partagent ce reste : divise par 2.")] }); },
);

VA("litelab", 3, [9, 10],
() => { const k = R.int(2, 7), m = R.int(3, 9), e = m + "*x*(x+" + k + ")";
return QXt("Un pavé droit a pour dimensions " + M("x") + ", " + M("x + " + k) + " et " + M(m) + " (en cm). Écris son volume.", e, M("V = " + m + "x(x + " + k + ")") + " cm³ (ou, développé, " + M(m + "x^2 + " + m * k + "x") + ").",
{ ctx: "pave", guide: [{ ask: "Volume = produit des trois dimensions. Écris-le (avec des parenthèses autour de " + M("x + " + k) + ").", spec: { kind: "expr", expr: e }, sol: M(m + "x(x + " + k + ")") + "." }], traps: [{ e: "x+x+" + k + "+" + m, m: "Le volume est un produit, pas une somme." }, { e: m + "*x*x+" + k, m: "Il faut des parenthèses : c'est toute la longueur " + M("x + " + k) + " qui est multipliée." }] }); },
);



const PX = (id, g, f) => { (PROBX[id] = PROBX[id] || []).push(() => Object.assign(f(), { co: g })); };
const PB = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
PX("angtri", [9], () => { const a = R.pick([20, 28, 36, 44, 52, 68, 76, 84, 92, 100]), b = (180 - a) / 2, h = b / 2, d = 180 - a - h;
return PB("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " et l'angle au sommet " + M("\\widehat{BAC}") + " mesure " + a + "°. La bissectrice de l'angle " + M("\\widehat{ABC}") + " coupe le côté " + M("[AC]") + " en " + M("D") + ".",
[["a) Angle " + M("\\widehat{ABC}") + " (en degrés)", b], ["b) Angle " + M("\\widehat{ABD}") + " (en degrés)", h], ["c) Angle " + M("\\widehat{ADB}") + " (en degrés)", d]],
["Isocèle en A : les angles en B et en C sont égaux ; ensemble, ils font 180° − " + a + "°.", "La bissectrice partage l'angle en B en deux angles égaux ; puis somme des angles du triangle ABD."],
"a) " + M("(180° - " + a + "°) : 2 = " + b + "°") + ". b) " + M(b + "° : 2 = " + h + "°") + ". c) Dans le triangle " + M("ABD") + " : " + M("180° - " + a + "° - " + h + "° = " + d + "°") + "."); });
PX("distrib", [10], () => { const a = R.int(2, 7), b = R.int(3, 6), c = R.int(2, 5), n = R.int(3, 8), A1 = b * (n + a), T = n * n + (b + c) * n + a * b;
return PB("Une figure est formée de deux rectangles accolés : le premier mesure " + M("x + " + a) + " sur " + M(b) + ", le second " + M("x") + " sur " + M("x + " + c) + " (en m).",
[["a) Aire du premier rectangle pour " + M("x = " + n) + " (m²)", A1], ["b) L'aire totale, développée et réduite, s'écrit " + M("x^2 + \\ldots x + \\ldots") + " : coefficient de " + M("x"), b + c], ["c) Terme constant de cette aire totale", a * b], ["d) Aire totale pour " + M("x = " + n) + " (m²)", T]],
["Premier rectangle : " + b + "(x + " + a + ") ; second : x(x + " + c + "). Développe chacun (simple distributivité).", "Additionne et regroupe les termes semblables, puis remplace x par " + n + "."],
M(b + "(x + " + a + ") + x(x + " + c + ") = " + b + "x + " + a * b + " + x^2 + " + c + "x = x^2 + " + (b + c) + "x + " + a * b) + ". a) " + M(b + " \\cdot " + (n + a) + " = " + A1) + " m². d) " + M(n * n + " + " + (b + c) * n + " + " + a * b + " = " + T) + " m²."); });
PX("echelle", [10], () => { const E = R.pick([25000, 50000, 20000]), t = [R.int(21, 69) / 10, R.int(21, 69) / 10, R.int(11, 49) / 10], L = r6(t[0] + t[1] + t[2]), km = r6((L * E) / 100000), E2 = E === 50000 ? 25000 : 50000, L2 = r6((L * E) / E2);
return PB("Sur une carte au " + M("1\\,:\\," + mille(E)) + ", un itinéraire de randonnée compte trois tronçons de " + M(dec(t[0])) + " cm, " + M(dec(t[1])) + " cm et " + M(dec(t[2])) + " cm.",
[["a) Longueur de l'itinéraire sur la carte (cm)", L], ["b) Longueur réelle (km)", km], ["c) Longueur de cet itinéraire sur une carte au " + M("1\\,:\\," + mille(E2)) + " (cm)", L2]],
["Longueur réelle en cm = longueur sur la carte · " + mille(E) + ", puis 1 km = 100'000 cm.", "Sur l'autre carte : longueur réelle en cm divisée par " + mille(E2) + "."],
"a) " + M(dec(L)) + " cm. b) " + M(dec(L) + " \\cdot " + mille(E) + " = " + mille(r6(L * E))) + " cm = " + M(dec(km)) + " km. c) " + M(mille(r6(L * E)) + " \\div " + mille(E2) + " = " + dec(L2)) + " cm."); });

VA("distrib", 2, [10],
() => { let a, b, c, d, e, f; do { a = R.int(2, 6); b = R.int(2, 5); c = R.int(1, 9); d = R.int(2, 6); e = R.int(1, 5); f = R.int(1, 9); } while (a * b === d * e || d * f === a * c);
const A = a * b - d * e, B = d * f - a * c;
return QXt("Développe et réduis : " + M(a + "(" + b + "x - " + c + ") - " + d + "(" + cx(e, "x") + " - " + f + ")") + ".", ex1(A, B), M(cx(a * b, "x") + " - " + a * c + " - " + cx(d * e, "x") + " + " + d * f + " = " + cx(A, "x") + (B < 0 ? " - " + -B : " + " + B)) + ".",
{ form: "reduced", ctx: "deuxsimples", guide: [GE("Développe " + M(a + "(" + b + "x - " + c + ")") + " :", ex1(a * b, -a * c), M(cx(a * b, "x") + " - " + a * c) + "."), GE("Développe " + M("-" + d + "(" + cx(e, "x") + " - " + f + ")") + " (attention au signe −) :", ex1(-d * e, d * f), M(cx(-d * e, "x") + " + " + d * f) + "."), GE("Réduis le tout :", ex1(A, B), M(cx(A, "x") + (B < 0 ? " - " + -B : " + " + B)) + ".")],
traps: [{ e: ex1(A, -a * c - d * f), m: "Le signe − devant " + M(d) + " porte sur tout le contenu de la parenthèse : " + M("-" + d + " \\cdot (-" + f + ") = +" + d * f) + "." }] }); },
);
VA("distrib", 3, [10],
() => { let a, b, c, d, e, f, g, A, B; do { a = R.int(2, 4); b = R.int(2, 5); c = R.int(1, 6); d = R.int(1, 3); e = R.int(1, 4); f = R.int(1, 6); g = R.int(2, 9); A = a * b - d * e; B = -a * c - d * f + g; } while (A === 0 || B === 0);
const t = cx(a, "x") + "(" + b + "x - " + c + ") - " + cx(d, "x") + "(" + cx(e, "x") + " + " + f + ") + " + g + "x";
return QXt("Développe et réduis : " + M(t) + ".", ex(A, B), M(a * b + "x^2 - " + a * c + "x - " + cx(d * e, "x^2") + " - " + cx(d * f, "x") + " + " + g + "x = " + cx(A, "x^2") + sg(B, "x")) + ".",
{ form: "reduced", ctx: "troisdev", guide: [GE("Développe " + M(cx(a, "x") + "(" + b + "x - " + c + ")") + " :", ex(a * b, -a * c), M(a * b + "x^2 - " + a * c + "x") + "."), GE("Développe " + M("-" + cx(d, "x") + "(" + cx(e, "x") + " + " + f + ")") + " :", ex(-d * e, -d * f), M("-" + cx(d * e, "x^2") + " - " + cx(d * f, "x")) + "."), GE("Ajoute " + M(g + "x") + " et réduis :", ex(A, B), M(cx(A, "x^2") + sg(B, "x")) + ".")],
traps: [{ e: ex(a * b + d * e, B), m: "Le signe − devant " + M(cx(d, "x")) + " change le signe de " + M(cx(d * e, "x^2")) + "." }, { e: ex(A, -a * c + d * f + g), m: M("-" + cx(d, "x") + " \\cdot " + f + " = -" + cx(d * f, "x")) + " : le signe − porte sur les deux termes." }] }); },
);


VA("eq1", 3, [10],
() => { let a, b, c, d, e, f, x0, g, k; do { a = R.int(3, 8); b = R.int(1, 6); c = R.int(2, 5); d = R.int(1, 6); e = R.int(2, 4); f = R.int(1, 6); x0 = R.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]); k = a - c - e; g = a * (x0 - b) - c * (x0 + d) - e * (x0 - f); } while (k === 0 || g === 0 || Math.abs(g) > 60 || a === c);
const L0 = -a * b - c * d, R0 = -e * f + g, xw = (-e * f + g + a * b - c * d) / (a - c - e);

return QV("Résous l'équation :<br>" + M(a + "(x - " + b + ") - " + c + "(x + " + d + ") = " + e + "(x - " + f + ")" + (g < 0 ? " - " + -g : " + " + g)) + ".", x0,
"Gauche : " + M(cx(a - c, "x") + (L0 < 0 ? " - " + -L0 : L0 ? " + " + L0 : ""))  + " ; droite : " + M(cx(e, "x") + (R0 < 0 ? " - " + -R0 : R0 ? " + " + R0 : "")) + ". Donc " + M(cx(k, "x") + " = " + (R0 - L0)) + " et " + M("x = " + x0) + ".",
{ ctx: "paren3", guide: [GS("Développe et réduis le membre de gauche. Coefficient de " + M("x") + " ?", a - c, M(cx(a - c, "x")) + "."), GS("Et son nombre (terme constant) ?", L0, M(-a * b + " - " + c * d + " = " + L0) + "."), GS("Développe le membre de droite : terme constant ?", R0, M(-e * f + (g < 0 ? " - " + -g : " + " + g) + " = " + R0) + "."), GS("Solution " + M("x") + " ?", x0, M(cx(k, "x") + " = " + (R0 - L0)) + ", " + M("x = " + x0) + ".")],
traps: Number.isFinite(xw) ? [TRAP(xw, "Le signe − devant " + M(c) + " porte sur les deux termes : " + M("-" + c + "(x + " + d + ") = -" + c + "x - " + c * d) + ".")] : [] }); },
() => { let p, q, b, x0, r; do { p = R.pick([1.5, 2.5, 0.5, 1.2, 3.5]); q = R.pick([0.5, 0.3, 2, 0.8, 1.5]); b = R.int(2, 6); x0 = R.int(2, 14); r = r6(p * (x0 - b) - q * x0); } while (p === q || r === 0 || x0 === b || Math.abs(r * 100 - Math.round(r * 100)) > 1e-6);
const xw = r6((r + b) / (p - q));
return QV("Résous : " + M(dec(p) + "(x - " + b + ") = " + dec(q) + "x" + (r < 0 ? " - " + dec(-r) : " + " + dec(r))) + ".", x0,
M(dec(p) + "x - " + dec(r6(p * b)) + " = " + dec(q) + "x" + (r < 0 ? " - " + dec(-r) : " + " + dec(r))) + ", donc " + M(dec(r6(p - q)) + "x = " + dec(r6(r + p * b))) + " et " + M("x = " + x0) + ".",
{ ctx: "decparen", guide: [GS("Développe : " + M(dec(p) + " \\cdot " + b) + " = ?", r6(p * b), M(dec(r6(p * b))) + "."), GS("Après avoir regroupé les " + M("x") + " à gauche : coefficient de " + M("x") + " ?", r6(p - q), M(dec(p) + " - " + dec(q) + " = " + dec(r6(p - q))) + "."), GS("Solution " + M("x") + " ?", x0, M("x = " + dec(r6(r + p * b)) + " \\div " + dec(r6(p - q)) + " = " + x0) + ".")],
traps: xw !== x0 ? [TRAP(xw, "Développe toute la parenthèse : " + M(dec(p) + " \\cdot " + b) + " aussi.")] : [] }); },
);


VA("echelle", 2, [10],
() => { const E = R.pick([25000, 50000, 20000, 100000]), c = R.pick([3.4, 4.6, 7.2, 5.8, 9.5, 12.4]), v = r6((c * E) / 100000);
return QV("Sur une carte au " + M("1\\,:\\," + mille(E)) + ", un lac mesure " + M(dec(c)) + " cm de long. Quelle est sa longueur réelle, en km ?", v, M(dec(c) + " \\cdot " + mille(E) + " = " + mille(r6(c * E))) + " cm = " + M(dec(v)) + " km.",
{ ctx: "carte-reel", guide: [GS("Longueur réelle en cm ?", r6(c * E), M(mille(r6(c * E))) + " cm."), GS("En km (1 km = 100'000 cm) ?", v, M(dec(v)) + " km.")], traps: [TRAP(r6((c * E) / 1000), "1 km = 100'000 cm, pas 1'000 cm."), TRAP(r6((c * E) / 100), "Ça, ce sont des mètres.")] }); },
() => { const E = R.pick([25000, 50000, 20000, 40000]), c = R.pick([4, 6, 8, 12, 14, 18]), km = r6((c * E) / 100000);
return QV("Un sentier de " + M(dec(km)) + " km mesure " + M(c) + " cm sur une carte. L'échelle de la carte est " + M("1\\,:\\,n") + ". Que vaut " + M("n") + " ?", E, M(dec(km) + " \\text{ km} = " + mille(r6(km * 100000)) + "\\text{ cm}") + " ; " + M(mille(r6(km * 100000)) + " \\div " + c + " = " + mille(E)) + ".",
{ ctx: "trouver-n", guide: [GS("Longueur réelle en cm ?", r6(km * 100000), M(mille(r6(km * 100000))) + " cm."), GS(M("n") + " = ?", E, M(mille(r6(km * 100000)) + " \\div " + c + " = " + mille(E)) + ".")], traps: [TRAP(r6((km * 1000) / c), "Convertis d'abord les km en cm (même unité sur la carte et en réalité)."), TRAP(r6(E / 100), "1 km = 100'000 cm.")] }); },
);
VA("echelle", 3, [10],
() => { let E1, E2, c, v; do { [E1, E2] = R.pick([[25000, 50000], [50000, 25000], [20000, 50000], [50000, 20000], [10000, 25000], [25000, 10000], [100000, 25000]]); c = R.pick([4, 6, 8, 10, 12, 14]); v = r6((c * E1) / E2); } while (Math.abs(v * 10 - Math.round(v * 10)) > 1e-9);
return QV("Sur une carte au " + M("1\\,:\\," + mille(E1)) + ", deux refuges sont à " + M(c) + " cm l'un de l'autre. À quelle distance sont-ils sur une carte au " + M("1\\,:\\," + mille(E2)) + " (en cm) ?", v,
"Distance réelle : " + M(c + " \\cdot " + mille(E1) + " = " + mille(c * E1)) + " cm ; sur l'autre carte : " + M(mille(c * E1) + " \\div " + mille(E2) + " = " + dec(v)) + " cm.",
{ ctx: "deux-cartes", guide: [GS("Distance réelle en cm ?", c * E1, M(mille(c * E1)) + " cm."), GS("Sur la carte au " + M("1\\,:\\," + mille(E2)) + " (en cm) ?", v, M(dec(v)) + " cm.")], traps: [TRAP(r6((c * E2) / E1), "Plus le nombre n de l'échelle est grand, plus la carte est réduite : la distance y est " + (E2 > E1 ? "plus petite" : "plus grande") + ".")] }); },
() => { const E = R.pick([50, 100, 125]), [Lp, lp] = R.pick([[6.4, 4.5], [5.6, 3.2], [8, 4.4], [4.8, 3.6], [7.2, 5.4]]), Lr = r6((Lp * E) / 100), v = r6((lp * E) / 100);
return QV("Sur le plan d'un appartement, le salon mesure " + M(dec(Lp)) + " cm sur " + M(dec(lp)) + " cm. En réalité, sa longueur est de " + M(dec(Lr)) + " m. Quelle est sa largeur réelle (en m) ?", v,
"Échelle : " + M(dec(Lr) + " \\text{ m} = " + dec(r6(Lr * 100)) + "\\text{ cm}") + ", " + M(dec(r6(Lr * 100)) + " \\div " + dec(Lp) + " = " + E) + " : " + M("1\\,:\\," + E) + ". Largeur : " + M(dec(lp) + " \\cdot " + E + " = " + dec(r6(lp * E))) + " cm = " + M(dec(v)) + " m.",
{ ctx: "plan", guide: [GS("Échelle " + M("1\\,:\\,n") + " : que vaut " + M("n") + " ?", E, M(dec(r6(Lr * 100)) + " \\div " + dec(Lp) + " = " + E) + "."), GS("Largeur réelle en cm ?", r6(lp * E), M(dec(r6(lp * E))) + " cm."), GS("En m ?", v, M(dec(v)) + " m.")], traps: [TRAP(r6(lp * E), "Ça, ce sont des cm : divise par 100.")] }); },
() => { const n = R.pick([87, 160, 45, 220, 32]), c = R.int(Math.ceil(1200 / n), Math.floor(2500 / n)), m = r6((c * n) / 100);
return QV("Une locomotive réelle mesure " + M(dec(m)) + " m de long ; sa maquette mesure " + M(c) + " cm. L'échelle de la maquette est " + M("1\\,:\\,n") + ". Que vaut " + M("n") + " ?", n, M(dec(m) + " \\text{ m} = " + dec(r6(m * 100)) + "\\text{ cm}") + " ; " + M(dec(r6(m * 100)) + " \\div " + c + " = " + n) + ".",
{ ctx: "maquette-n", guide: [GS("Longueur réelle en cm ?", r6(m * 100), M(dec(r6(m * 100))) + " cm."), GS(M("n") + " = ?", n, M(dec(r6(m * 100)) + " \\div " + c + " = " + n) + ".")], traps: [TRAP(r6(m / c), "Mets les deux longueurs dans la même unité (cm) avant de diviser.")] }); },
);




const fr = (n, d) => (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";
const frac0 = () => { let a, b; do { b = R.int(3, 9); a = R.int(1, 2 * b - 1); } while (gcd(a, b) !== 1 || a === b); return [a, b]; };
const PI1 = (v) => dec(+v.toFixed(1));
const QVpi = (q, value, sol, o) => { const x = QV(q, value, sol, Object.assign({ round: 0.1 }, o)); x.spec.exactOk = true; return x; };

VA("fracrep", 2, [10],
() => { let a, b, c, d; do { [a, b] = frac0(); [c, d] = frac0(); } while (b === d || a * d === b * c || Math.abs(a / b - c / d) > 0.3);
const big = R.rand() < 0.5, x = -a / b, y = -c / d, ans = big ? Math.max(x, y) : Math.min(x, y), oth = ans === x ? y : x, L = (b * d) / gcd(b, d);
return QV("Quelle est la plus " + (big ? "grande" : "petite") + " de ces deux fractions : " + M(fr(-a, b)) + " ou " + M(fr(-c, d)) + " ?", ans,
"Sur le dénominateur " + L + " : " + M(fr(-a, b) + " = " + fr(-a * L / b, L)) + " et " + M(fr(-c, d) + " = " + fr(-c * L / d, L)) + ". Entre deux négatifs, le plus grand est le plus proche de 0 : la plus " + (big ? "grande" : "petite") + " est " + M(ans === x ? fr(-a, b) : fr(-c, d)) + ".",
{ ctx: "neg-compare", guide: [GS("Dénominateur commun le plus petit ?", L, M(L) + "."), GS("Numérateur de " + M(fr(-a, b)) + " sur " + L + " ?", -a * L / b, M(fr(-a * L / b, L)) + "."), GS("Numérateur de " + M(fr(-c, d)) + " sur " + L + " ?", -c * L / d, M(fr(-c * L / d, L)) + "."),
GS("La plus " + (big ? "grande" : "petite") + " des deux fractions (écrite comme dans l'énoncé) ?", ans, M(ans === x ? fr(-a, b) : fr(-c, d)) + ".")],
traps: [TRAP(oth, "Entre deux nombres négatifs, le plus grand est celui qui est le plus proche de 0 : l'ordre est inversé par rapport à " + M(fr(a, b)) + " et " + M(fr(c, d)) + "."), TRAP(-ans, "Garde le signe − : les deux fractions sont négatives.")] }); },
() => { let f; do f = [frac0(), frac0(), frac0()]; while (new Set(f.map(([a, b]) => a / b)).size < 3 || f.some(([a, b]) => a > b));
const twoNeg = R.rand() < 0.5, sgn = twoNeg ? [-1, -1, 1] : [-1, 1, 1], v = f.map(([a, b], i) => sgn[i] * a / b), tx = f.map(([a, b], i) => fr(sgn[i] * a, b));
const o = [0, 1, 2].sort((i, j) => v[i] - v[j]), mid = o[1], ord = shuffle([0, 1, 2]);
return QV("On range dans l'ordre croissant " + ord.map((i) => M(tx[i])).join(", ") + ". Quelle fraction est au milieu ?", v[mid],
"Ordre croissant : " + M(o.map((i) => tx[i]).join(" < ")) + ". " + (twoNeg ? "Le positif est le plus grand ; entre les deux négatifs, le plus grand est le plus proche de 0." : "Le négatif est le plus petit ; on compare ensuite les deux positifs."),
{ ctx: "neg-ranger", guide: [GS("Combien de ces fractions sont négatives ?", twoNeg ? 2 : 1, M(twoNeg ? 2 : 1) + "."), GS("La fraction du milieu (écrite comme dans l'énoncé) ?", v[mid], M(tx[mid]) + ".")],
traps: [TRAP(-v[mid], "Garde le signe de la fraction."), TRAP(twoNeg ? Math.min(v[0], v[1]) : Math.max(v[1], v[2]), twoNeg ? "Entre deux négatifs, le plus petit est le plus éloigné de 0." : "Compare les deux positifs : au même dénominateur.")] }); },
);

VA("fracrep", 3, [10],
() => { let n, d; do { d = R.int(3, 9); n = R.int(d + 1, 6 * d); } while (n % d === 0 || gcd(n, d) !== 1); const f = Math.floor(n / d), lo = -(f + 1);
return QV("La fraction " + M(fr(-n, d)) + " est comprise entre deux entiers consécutifs. Quel est le plus petit des deux ?", lo,
M(n + " = " + f + " \\cdot " + d + " + " + (n - f * d)) + ", donc " + M(f + " < " + fr(n, d) + " < " + (f + 1)) + " et " + M(lo + " < " + fr(-n, d) + " < " + -f) + ".",
{ ctx: "neg-encadrer", guide: [GS("D'abord " + M(fr(n, d)) + " : combien de fois " + d + " entre-t-il dans " + n + " ?", f, M(n + " = " + f + " \\cdot " + d + " + " + (n - f * d)) + "."), GS("Le plus petit des deux entiers qui encadrent " + M(fr(-n, d)) + " ?", lo, M(lo + " < " + fr(-n, d) + " < " + -f) + ".")],
traps: [TRAP(-f, "Pour un nombre négatif, l'entier juste en dessous est plus loin de 0 : " + M(lo) + ", pas " + M(-f) + "."), TRAP(f, "La fraction est négative : les entiers qui l'encadrent aussi.")] }); },
() => { let n1, d1, n2, d2; do { d1 = R.int(2, 7); n1 = R.int(d1 + 1, 5 * d1); d2 = R.int(2, 7); n2 = R.int(d2 + 1, 5 * d2); } while (n1 % d1 === 0 || n2 % d2 === 0 || gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1 || d1 === d2);
const lo = -Math.floor(n1 / d1), hi = Math.floor(n2 / d2), v = hi - lo + 1;
return QV("Combien de nombres entiers sont strictement compris entre " + M(fr(-n1, d1)) + " et " + M(fr(n2, d2)) + " ?", v,
M(-(Math.floor(n1 / d1) + 1) + " < " + fr(-n1, d1) + " < " + lo) + " et " + M(hi + " < " + fr(n2, d2) + " < " + (hi + 1)) + " : les entiers de " + M(lo) + " à " + M(hi) + ", zéro compris, soit " + M(v) + ".",
{ ctx: "neg-compter", guide: [GS("Le plus petit entier strictement supérieur à " + M(fr(-n1, d1)) + " ?", lo, M(lo) + "."), GS("Le plus grand entier strictement inférieur à " + M(fr(n2, d2)) + " ?", hi, M(hi) + "."), GS("Combien d'entiers de " + M(lo) + " à " + M(hi) + " (zéro compris) ?", v, M(hi + " - (" + lo + ") + 1 = " + v) + ".")],
traps: [TRAP(v - 1, "N'oublie pas de compter 0."), TRAP(hi + Math.floor(n1 / d1), "Compte aussi 0 : de " + lo + " à " + hi + ", il y a " + v + " entiers.")] }); },
);

VA("solides", 2, [10],
() => { const n = R.int(4, 10), [nm, v, f, w, fw] = R.pick([["faces", n + 1, "n + 1", n + 2, "n + 2"], ["sommets", n + 1, "n + 1", 2 * n, "2n"], ["arêtes", 2 * n, "2n", 3 * n, "3n"]]);
return QV("Une pyramide a pour base un polygone à " + M(n) + " côtés. Combien " + (nm === "arêtes" ? "d'" : "de ") + nm + " possède-t-elle ?", v,
"Pyramide dont la base a " + M(n) + " côtés : " + (nm === "faces" ? M(n) + " faces triangulaires et la base, " : nm === "sommets" ? M(n) + " sommets de la base et le sommet principal, " : M(n) + " arêtes de la base et " + M(n) + " arêtes latérales, ") + M((nm === "arêtes" ? "2 \\cdot " + n : n + " + 1") + " = " + v) + " " + nm + ".",
{ ctx: "pyr-" + (nm === "arêtes" ? "aretes" : nm), guide: nm === "faces" ? [GS("Faces triangulaires (une par côté de la base) ?", n, M(n) + "."), GS("Avec la base : combien de faces ?", n + 1, M(n + " + 1 = " + (n + 1)) + ".")]
: nm === "sommets" ? [GS("Sommets de la base ?", n, M(n) + "."), GS("Avec le sommet de la pyramide ?", n + 1, M(n + " + 1 = " + (n + 1)) + ".")]
: [GS("Arêtes de la base ?", n, M(n) + "."), GS("Arêtes latérales (du sommet vers chaque sommet de la base) ?", n, M(n) + "."), GS("Total ?", 2 * n, M(n + " + " + n + " = " + 2 * n) + ".")],
traps: [TRAP(w, "Ça, c'est pour un prisme droit (" + fw + "). Une pyramide n'a qu'une base.")] }); },
);
VA("solides", 3, [10],
() => { const n = R.int(5, 12), E = 2 * n;
return QV("Une pyramide a " + M(E) + " arêtes. Combien de faces a-t-elle ?", n + 1, "Pyramide : " + M("2n") + " arêtes, donc " + M("n = " + E + " : 2 = " + n) + " côtés à la base, et " + M(n + " + 1 = " + (n + 1)) + " faces.",
{ ctx: "pyr-inverse-faces", guide: [GS("Une pyramide dont la base a n côtés a 2n arêtes. Combien de côtés a la base ?", n, M(E + " : 2 = " + n) + "."), GS("Nombre de faces (n faces latérales + la base) ?", n + 1, M(n + 1) + ".")],
traps: [TRAP(n, "C'est le nombre de côtés de la base ; il faut ajouter la base elle-même."), TRAP(E / 3 + 2 === Math.round(E / 3 + 2) ? E / 3 + 2 : n + 2, "Ça, ce serait un prisme (3n arêtes, n + 2 faces).")] }); },
() => { const n = R.int(5, 12), S = n + 1;
return QV("Une pyramide a " + M(S) + " sommets. Combien d'arêtes a-t-elle ?", 2 * n, "Un sommet en haut et " + M(n) + " sommets à la base : la base a " + M(n) + " côtés. Arêtes : " + M(n + " + " + n + " = " + 2 * n) + ".",
{ ctx: "pyr-inverse-aretes", guide: [GS("Sommets de la base (sans le sommet principal) ?", n, M(S + " - 1 = " + n) + "."), GS("Arêtes : celles de la base plus les arêtes latérales ?", 2 * n, M(n + " + " + n + " = " + 2 * n) + ".")],
traps: [TRAP(2 * S, "Le sommet principal n'est pas sur la base : la base a " + n + " sommets, pas " + S + "."), TRAP(3 * n, "Ça, ce serait un prisme droit (3n arêtes).")] }); },
);

VA("aire3", 2, [10],
() => { const L = R.pick([60, 80, 100, 120]), H = 10 * R.int(9, 15), r = L / 2, A1 = L * H, A2 = (Math.PI * r * r) / 2, v = A1 + A2;
return QVpi("Une fenêtre a la forme d'un rectangle de " + M(L) + " cm de large et " + M(H) + " cm de haut, surmonté d'un demi-disque de " + M(L) + " cm de diamètre. Quelle est l'aire de la vitre (en cm², valeur exacte avec π ou arrondie au dixième) ?", v,
"Rectangle : " + M(L + " \\cdot " + H + " = " + mille(A1)) + " cm² ; demi-disque de rayon " + M(r) + " cm : " + M("\\frac{\\pi \\cdot " + r + "^2}{2} = " + mille(r * r / 2) + "\\pi") + " cm². Total : " + M(mille(A1) + " + " + mille(r * r / 2) + "\\pi \\approx " + PI1(v)) + " cm².",
{ ctx: "demi-disque-fenetre", guide: [GS("Aire du rectangle (en cm²) ?", A1, M(mille(A1)) + " cm²."), GS("Rayon du demi-disque (en cm) ?", r, M(L + " : 2 = " + r) + " cm."), GS("Aire du demi-disque (en cm², au dixième) ?", A2, M("\\frac{\\pi \\cdot " + r + "^2}{2} \\approx " + PI1(A2)) + " cm².", 0.1), GS("Aire totale (au dixième) ?", v, M(PI1(v)) + " cm².", 0.1)],
traps: [TRAP(A1 + 2 * A2, "C'est un demi-disque : divise l'aire du disque par 2."), TRAP(A1 + (Math.PI * L * L) / 2, "Le rayon est la moitié du diamètre : " + r + " cm.")] }); },
() => { const a = 10 * R.int(2, 6), A1 = a * a, A2 = (Math.PI * a * a) / 4, v = A1 - A2;
return QVpi("Dans une plaque carrée de " + M(a) + " cm de côté, on découpe un quart de disque : son centre est un sommet du carré et son rayon mesure " + M(a) + " cm. Quelle est l'aire de la plaque qui reste (en cm², valeur exacte avec π ou arrondie au dixième) ?", v,
"Carré : " + M(a + "^2 = " + mille(A1)) + " cm² ; quart de disque : " + M("\\frac{\\pi \\cdot " + a + "^2}{4} = " + mille(A1 / 4) + "\\pi") + " cm². Reste : " + M(mille(A1) + " - " + mille(A1 / 4) + "\\pi \\approx " + PI1(v)) + " cm².",
{ ctx: "quart-disque", guide: [GS("Aire du carré (en cm²) ?", A1, M(mille(A1)) + " cm²."), GS("Aire du quart de disque (en cm², au dixième) ?", A2, M("\\frac{\\pi \\cdot " + a + "^2}{4} \\approx " + PI1(A2)) + " cm².", 0.1), GS("Aire qui reste (au dixième) ?", v, M(PI1(v)) + " cm².", 0.1)],
traps: [TRAP(A1 - 4 * A2, "On retire un QUART de disque, pas un disque entier."), TRAP(A2, "Ça, c'est l'aire découpée ; on demande ce qui reste.")] }); },
);
VA("aire3", 3, [10],
() => { const L = 10 * R.int(8, 11), l = 10 * R.int(5, 7), v = 2 * L + Math.PI * l;
return QVpi("Une piste d'athlétisme est formée de deux lignes droites de " + M(L) + " m et de deux demi-cercles de " + M(l) + " m de diamètre, un à chaque bout. Quelle est la longueur d'un tour de piste (en m, valeur exacte avec π ou arrondie au dixième) ?", v,
"Deux droites : " + M("2 \\cdot " + L + " = " + 2 * L) + " m ; deux demi-cercles = un cercle entier : " + M("\\pi \\cdot " + l + " = " + l + "\\pi") + " m. Tour : " + M(2 * L + " + " + l + "\\pi \\approx " + PI1(v)) + " m.",
{ ctx: "stade-perim", guide: [GS("Longueur des deux lignes droites (en m) ?", 2 * L, M(2 * L) + " m."), GS("Les deux demi-cercles forment un cercle de diamètre " + l + " m : sa longueur (au dixième) ?", Math.PI * l, M(l + "\\pi \\approx " + PI1(Math.PI * l)) + " m.", 0.1), GS("Un tour de piste (au dixième) ?", v, M(PI1(v)) + " m.", 0.1)],
traps: [TRAP(2 * L + 2 * l, "Les bouts sont des demi-cercles, pas des segments."), TRAP(2 * L + 2 * Math.PI * l, "Deux demi-cercles font UN cercle entier (" + M("\\pi \\cdot d") + ").")] }); },
() => { const L = 10 * R.int(8, 11), l = 10 * R.int(5, 7), r = l / 2, v = L * l + Math.PI * r * r;
return QVpi("La pelouse d'un stade est formée d'un rectangle de " + M(L) + " m sur " + M(l) + " m et de deux demi-disques de " + M(l) + " m de diamètre accolés à ses petits côtés. Quelle est l'aire de la pelouse (en m², valeur exacte avec π ou arrondie au dixième) ?", v,
"Rectangle : " + M(L + " \\cdot " + l + " = " + mille(L * l)) + " m² ; deux demi-disques = un disque de rayon " + M(r) + " m : " + M("\\pi \\cdot " + r + "^2 = " + mille(r * r) + "\\pi") + " m². Total : " + M(mille(L * l) + " + " + mille(r * r) + "\\pi \\approx " + PI1(v)) + " m².",
{ ctx: "stade-aire", guide: [GS("Aire du rectangle (en m²) ?", L * l, M(mille(L * l)) + " m²."), GS("Les deux demi-disques forment un disque de rayon " + r + " m : son aire (au dixième) ?", Math.PI * r * r, M(mille(r * r) + "\\pi \\approx " + PI1(Math.PI * r * r)) + " m².", 0.1), GS("Aire de la pelouse (au dixième) ?", v, M(PI1(v)) + " m².", 0.1)],
traps: [TRAP(L * l + Math.PI * l * l, "Le rayon est la moitié du diamètre : " + r + " m."), TRAP(L * l + (Math.PI * r * r) / 2, "Il y a DEUX demi-disques : ensemble, un disque entier.")] }); },
);

VA("valnum", 1, [10],
() => { let a, b, c, x; do { a = R.int(2, 5); c = R.pick([2, 3, 4, 5]); x = -R.int(2, 7); b = R.nz(-9, 9); } while ((a * x + b) % c !== 0 || a * x + b === 0);
const n = a * x + b, v = n / c;
return QV("Calcule " + M("\\frac{" + a + "x" + (b < 0 ? " - " + -b : " + " + b) + "}{" + c + "}") + " pour " + M("x = " + x) + ".", v, M("\\frac{" + a + " \\cdot (" + x + ")" + (b < 0 ? " - " + -b : " + " + b) + "}{" + c + "} = \\frac{" + n + "}{" + c + "} = " + v) + ".",
{ ctx: "quot-rel", guide: [GS("Numérateur : " + M(a + " \\cdot (" + x + ")" + (b < 0 ? " - " + -b : " + " + b)) + " = ?", n, M(n) + "."), GS("Divise par " + c + " :", v, M(v) + ".")],
traps: [TRAP((-a * x + b) / c, M(a + " \\cdot (" + x + ") = " + a * x) + " : un produit d'un positif et d'un négatif est négatif."), TRAP(a * x + b / c, "La barre de fraction porte sur tout le numérateur.")] }); },
() => { let a, b, x; do { a = R.int(2, 6); b = R.int(2, 9); x = -R.int(2, 8); } while (x === -b);
const v = a * (x - b);
return QV("Calcule " + M(a + "(x - " + b + ")") + " pour " + M("x = " + x) + ".", v, M(a + " \\cdot (" + x + " - " + b + ") = " + a + " \\cdot (" + (x - b) + ") = " + v) + ".",
{ ctx: "paren-rel", guide: [GS("La parenthèse : " + M(x + " - " + b) + " = ?", x - b, M(x - b) + "."), GS("Multiplie par " + a + " :", v, M(v) + ".")],
traps: [TRAP(a * x - b, "Le facteur " + a + " multiplie toute la parenthèse."), TRAP(-v, "Un positif fois un négatif donne un négatif.")] }); },
);




const dx = (c, v = "x") => (c === 1 ? v : c === -1 ? "-" + v : dec(c) + v);
const dl = (a, b, v = "x") => dx(a, v) + (b < 0 ? " - " + dec(-b) : b > 0 ? " + " + dec(b) : "");
const pl = (a, b, v = "x") => a + "*" + v + (b < 0 ? "-" + -b : "+" + b);

VA("litelab", 2, [10],
() => { const p = R.pick([10, 20, 25, 30, 40]), L = R.pick([6.5, 8, 9.5, 12]), k = r6(1 - p / 100), e = pl(k, L);
return QXt("Un article coûte " + M("x") + " CHF. En solde, son prix baisse de " + p + " %, puis on paie " + M(chf(L)) + " CHF de livraison. Écris le prix total à payer en fonction de " + M("x") + ", sous forme réduite.", e,
"Payer " + (100 - p) + " % du prix, c'est le multiplier par " + M(dec(k)) + " ; puis on ajoute la livraison : " + M(dl(k, L)) + " (en CHF).",
{ form: "reduced", ctx: "solde", guide: [GS("Après une baisse de " + p + " %, le prix est multiplié par… ?", k, M("100\\,\\% - " + p + "\\,\\% = " + (100 - p) + "\\,\\%") + ", soit " + M(dec(k)) + "."), GE("Écris le prix soldé, puis ajoute la livraison :", e, M(dl(k, L)) + ".")],
traps: [{ e: "x-" + p + "+" + L, m: "Une baisse de " + p + " % n'enlève pas " + p + " CHF : on paie " + (100 - p) + " % du prix, " + M(dec(k) + "x") + "." }, { e: pl(r6(p / 100), L), m: "Ça, c'est le montant de la baisse ; on paie ce qui reste, " + M(dec(k) + "x") + "." }] }); },
() => { const imp = R.rand() < 0.5, c = imp ? 9 : 6, e = "6*n+" + c, t = imp ? "impair" : "pair", s0 = imp ? "2n + 1" : "2n";
return QXt("Avec " + M("n") + " un nombre entier, " + M(s0) + " est un nombre " + t + ". Écris la somme de ce nombre " + t + " et des deux nombres " + t + "s qui le suivent, sous forme réduite.", e,
M(imp ? "(2n + 1) + (2n + 3) + (2n + 5) = 6n + 9" : "2n + (2n + 2) + (2n + 4) = 6n + 6") + " : deux nombres " + t + "s qui se suivent diffèrent de 2.",
{ form: "reduced", ctx: "pairs", guide: [GE("Le nombre " + t + " qui suit " + M(s0) + " ?", imp ? "2*n+3" : "2*n+2", M(imp ? "2n + 3" : "2n + 2") + " (on ajoute 2)."), GE("Et le suivant ?", imp ? "2*n+5" : "2*n+4", M(imp ? "2n + 5" : "2n + 4") + "."), GE("La somme des trois, réduite :", e, M("6n + " + c) + ".")],
traps: [{ e: imp ? "6*n+6" : "6*n+3", m: "Deux nombres " + t + "s qui se suivent diffèrent de 2, pas de 1 : " + M(s0) + ", " + M(imp ? "2n + 3" : "2n + 2") + ", " + M(imp ? "2n + 5" : "2n + 4") + "." }, { e: imp ? "2*n+5" : "2*n+4", m: "On demande la somme des trois nombres, pas le troisième." }] }); },
() => { const [a, b] = R.pick([["Mia", "son frère"], ["Noé", "sa sœur"], ["Lina", "son cousin"]]), d = R.int(2, 5), k = R.int(4, 6), n = R.int(2, 10), C = 3 * n - d, sn = (c) => (c < 0 ? "-" + -c : c > 0 ? "+" + c : ""), e = (k + 2) + "*x" + sn(C);
return QXt(a + " a " + M("x") + " ans. " + b.charAt(0).toUpperCase() + b.slice(1) + " a " + d + " ans de moins, et leur grand-mère a " + k + " fois l'âge de " + a + ". Écris la somme de leurs trois âges <b>dans " + n + " ans</b>, sous forme réduite.", e,
"Dans " + n + " ans : " + M("x + " + n) + ", " + M("x - " + d + " + " + n) + " et " + M(k + "x + " + n) + " ; somme " + M((k + 2) + "x " + (C < 0 ? "- " + -C : "+ " + C)) + ".",
{ form: "reduced", ctx: "ages-futur", guide: [GE("Âge de " + a + " dans " + n + " ans ?", "x+" + n, M("x + " + n) + "."), GE("Âge de " + b + " dans " + n + " ans ?", "x" + sn(n - d), M("x - " + d + " + " + n + " = x" + (n - d < 0 ? " - " + (d - n) : n - d > 0 ? " + " + (n - d) : "")) + "."), GE("Âge de la grand-mère dans " + n + " ans ?", k + "*x+" + n, M(k + "x + " + n) + " (elle a " + k + "x ans aujourd'hui)."), GE("Somme réduite :", e, M((k + 2) + "x " + (C < 0 ? "- " + -C : "+ " + C)) + ".")],
traps: [{ e: (k + 2) + "*x" + sn(n - d), m: "Dans " + n + " ans, chacun des trois a " + n + " ans de plus : ajoute " + n + " trois fois." }, { e: (k + 2) + "*x-" + d, m: "Il faut ajouter les " + n + " ans pour chacun." }, { e: (k + 2) + "*x+" + (3 * n + d), m: a + " est plus âgé" + (a === "Noé" ? "" : "e") + " : " + b + " a " + M("x - " + d) + " ans." }] }); },
);

VA("valnum", 2, [10],
() => { const a = R.int(2, 6), b = R.int(2, 7), c = R.int(1, 9), v = -a * a - a * b - c;
return QV("Calcule " + M("-x^2 + " + b + "x - " + c) + " pour " + M("x = -" + a) + ".", v,
M("-(-" + a + ")^2 + " + b + " \\cdot (-" + a + ") - " + c + " = -" + a * a + " - " + a * b + " - " + c + " = " + v) + ".",
{ ctx: "moins-carre", guide: [GS(M("x^2") + " pour " + M("x = -" + a) + " ?", a * a, M("(-" + a + ")^2 = " + a * a) + "."), GS("Donc " + M("-x^2") + " = ?", -a * a, M("-" + a * a) + " (le signe − est devant le carré)."), GS(M(b + "x") + " = ?", -a * b, M(b + " \\cdot (-" + a + ") = -" + a * b) + "."), GS("Total ?", v, M(v) + ".")],
traps: [TRAP(a * a - a * b - c, M("-x^2 = -(x^2)") + " : pour " + M("x = -" + a) + ", " + M("x^2 = " + a * a) + " et " + M("-x^2 = -" + a * a) + "."), TRAP(-a * a + a * b - c, M(b + " \\cdot (-" + a + ")") + " est négatif : " + M("-" + a * b) + ".")] }); },
() => { let a, b, v; do { a = R.nz(-9, 9); b = R.nz(-6, 6); v = a + b !== 0 ? (a - 2 * b) / (a + b) : 0.5; } while (!Number.isInteger(v) || Math.abs(v) < 2 || (a > 0 && b > 0));
const w = (a + 2 * b) / (a + b), pa = (t) => (t < 0 ? "(" + t + ")" : t);
return QV("Calcule " + M("\\frac{a - 2b}{a + b}") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v,
M("\\frac{" + a + " - 2 \\cdot " + pa(b) + "}{" + a + " + " + pa(b) + "} = \\frac{" + (a - 2 * b) + "}{" + (a + b) + "} = " + v) + ".",
{ ctx: "quot-deux", guide: [GS("Numérateur " + M("a - 2b") + " ?", a - 2 * b, M(a + " - 2 \\cdot " + pa(b) + " = " + (a - 2 * b)) + "."), GS("Dénominateur " + M("a + b") + " ?", a + b, M(a + " + " + pa(b) + " = " + (a + b)) + "."), GS("Quotient ?", v, M((a - 2 * b) + " \\div " + pa(a + b) + " = " + v) + ".")],
traps: Number.isFinite(w) && w !== v ? [TRAP(w, "Attention au signe : " + M("2b = 2 \\cdot " + pa(b) + " = " + 2 * b) + ", et " + M("a - " + pa(2 * b)) + ".")] : [] }); },
);

VA("reduire", 2, [10],
() => { let p, q, r, c1, c2, A, B; do { p = d1(0.5, 4.5); q = d1(0.2, 2.5); r = d1(1.1, 5.5); c1 = R.int(2, 9); c2 = d1(0.5, 6.5); A = r6(p + q - r); B = r6(-c1 + c2); } while (Math.abs(A) < 0.15 || Math.abs(Math.abs(A) - 1) < 1e-9 || Math.abs(B) < 0.1 || Number.isInteger(p) || Number.isInteger(r));
const e = pl(A, B);
return QXt("Réduis : " + M(dx(p) + " - " + c1 + " + " + dx(q) + " + " + dec(c2) + " - " + dx(r)) + ".", e,
"Termes en " + M("x") + " : " + M(dec(p) + " + " + dec(q) + " - " + dec(r) + " = " + dec(A)) + " ; nombres : " + M("-" + c1 + " + " + dec(c2) + " = " + dec(B)) + ". Résultat : " + M(dl(A, B)) + ".",
{ form: "reduced", ctx: "decimaux", guide: [GS("Coefficient de " + M("x") + " : " + M(dec(p) + " + " + dec(q) + " - " + dec(r)) + " = ?", A, M(dec(A)) + "."), GS("Nombres : " + M("-" + c1 + " + " + dec(c2)) + " = ?", B, M(dec(B)) + "."), GE("Expression réduite :", e, M(dl(A, B)) + ".")],
traps: [{ e: pl(r6(p + q + r), B), m: "Le terme " + M("-" + dx(r)) + " est soustrait : son coefficient est " + M("-" + dec(r)) + "." }, { e: pl(A, r6(c1 + c2)), m: "Le nombre " + c1 + " est précédé d'un « − »." }] }); },
);

VA("distrib", 3, [10],
() => { let p, q, a, b, c, d, A, B; do { p = R.pick([0.5, 1.5, 2.5]); q = R.pick([0.5, 1.5, 2.5]); a = R.int(2, 6); b = R.int(1, 8); c = R.int(2, 6); d = R.int(1, 8); A = r6(p * a - q * c); B = r6(-p * b + q * d); } while (Math.abs(A) < 0.1 || Math.abs(B) < 0.1 || Math.abs(Math.abs(A) - 1) < 1e-9 || (p === q && a === c) || r6(-b + d) === B);
const e = pl(A, B), t = dec(p) + "(" + a + "x - " + b + ") - " + dec(q) + "(" + c + "x - " + d + ")";
return QXt("Développe et réduis : " + M(t) + ".", e,
M(dx(r6(p * a)) + " - " + dec(r6(p * b)) + " - " + dx(r6(q * c)) + " + " + dec(r6(q * d)) + " = " + dl(A, B)) + ".",
{ form: "reduced", ctx: "dec-deux", guide: [GE("Développe " + M(dec(p) + "(" + a + "x - " + b + ")") + " :", pl(r6(p * a), r6(-p * b)), M(dl(r6(p * a), r6(-p * b))) + "."), GE("Développe " + M("-" + dec(q) + "(" + c + "x - " + d + ")") + " (attention au signe −) :", pl(r6(-q * c), r6(q * d)), M(dl(r6(-q * c), r6(q * d))) + "."), GE("Réduis le tout :", e, M(dl(A, B)) + ".")],
traps: [{ e: pl(A, r6(-p * b - q * d)), m: M("-" + dec(q) + " \\cdot (-" + d + ") = +" + dec(r6(q * d))) + " : moins par moins donne plus." }, { e: pl(r6(p * a - q * c), r6(-b + d)), m: "Le facteur multiplie aussi le nombre de la parenthèse." }] }); },
() => { const k1 = R.int(2, 4), m = R.int(2, 5), k2 = R.int(2, 4), n = R.int(2, 5), A = k1 * m, Bc = k1 + k2, C = k2 * n, e = A + "*a^2-" + Bc + "*a*b+" + C + "*b^2";
return QXt("Développe et réduis : " + M(k1 + "a(" + m + "a - b) - " + k2 + "b(a - " + n + "b)") + ".", e,
M(A + "a^2 - " + k1 + "ab - " + k2 + "ab + " + C + "b^2 = " + A + "a^2 - " + Bc + "ab + " + C + "b^2") + " (" + M("ba = ab") + " : les deux termes en " + M("ab") + " sont semblables).",
{ form: "reduced", ctx: "deuxlettres", guide: [GE("Développe " + M(k1 + "a(" + m + "a - b)") + " :", A + "*a^2-" + k1 + "*a*b", M(A + "a^2 - " + k1 + "ab") + "."), GE("Développe " + M("-" + k2 + "b(a - " + n + "b)") + " :", "-" + k2 + "*a*b+" + C + "*b^2", M("-" + k2 + "ab + " + C + "b^2") + "."), GE("Réduis (les termes en " + M("ab") + " sont semblables) :", e, M(A + "a^2 - " + Bc + "ab + " + C + "b^2") + ".")],
traps: [{ e: A + "*a^2-" + Bc + "*a*b-" + C + "*b^2", m: M("-" + k2 + "b \\cdot (-" + n + "b) = +" + C + "b^2") + " : moins par moins donne plus." }].concat(k1 !== k2 ? [{ e: A + "*a^2" + (k2 - k1 < 0 ? "-" + (k1 - k2) : "+" + (k2 - k1)) + "*a*b+" + C + "*b^2", m: "Le « − » devant " + M(k2 + "b") + " porte sur toute la parenthèse : " + M("-" + k2 + "b \\cdot a = -" + k2 + "ab") + "." }] : [], [{ e: A + "*a-" + Bc + "*a*b+" + C + "*b", m: M("a \\cdot a = a^2") + ", pas " + M("a") + "." }]) }); },
);

const EXS = (expr) => ({ kind: "expr", expr, form: "reduced" });
PX("litelab", [10], () => { let m, M2, p, a, x0; do { m = R.pick([3, 4, 5]); M2 = R.pick([2, 3]); p = R.pick([2, 3]); a = R.int(2, 7); x0 = R.int(3, 12); } while (M2 * m - p < 2 || -4 * p + M2 * a === 0 || Math.abs(-4 * p + M2 * a) === 1);
const s = M2 * m - p, q = M2 * a, r = p * x0 + q, f = (t) => p * t + q;
return { q: "Programme de calcul : « Choisis un nombre. Multiplie-le par " + m + ". Ajoute " + a + ". Multiplie le résultat par " + M2 + ". Retranche " + s + " fois le nombre choisi. »", ctx: "programme",
parts: [{ label: "a) Résultat quand on choisit 5", spec: { kind: "value", value: f(5) } }, { label: "b) Résultat quand on choisit " + M("-4"), spec: { kind: "value", value: f(-4) } },
{ label: "c) Avec " + M("x") + " le nombre choisi, le résultat sous forme réduite", spec: EXS(p + "*x+" + q) }, { label: "d) Avec l'expression réduite : résultat quand on choisit " + M(10), spec: { kind: "value", value: f(10) } }],
hints: ["a) Applique les étapes dans l'ordre : 5 · " + m + ", puis + " + a + ", puis · " + M2 + ", puis − " + s + " · 5.", "c) Écris chaque étape avec x : " + m + "x, puis " + m + "x + " + a + ", puis " + M2 + "(" + m + "x + " + a + "), puis retire " + s + "x. Développe et réduis.", "d) Remplace x par 10 dans " + p + "x + " + q + "."],
sol: M("x \\to " + m + "x \\to " + m + "x + " + a + " \\to " + M2 + "(" + m + "x + " + a + ") = " + M2 * m + "x + " + q + " \\to " + M2 * m + "x + " + q + " - " + s + "x = " + p + "x + " + q) + ". a) " + M(p + " \\cdot 5 + " + q + " = " + f(5)) + ". b) " + M(p + " \\cdot (-4) + " + q + " = " + f(-4)) + ". c) " + M(p + "x + " + q) + ". d) " + M(p + " \\cdot 10 + " + q + " = " + f(10)) + "." }; });
PX("distrib", [10], () => { const L = R.pick([8, 10, 12, 15]), w = R.pick([1, 2]), X0 = L + R.pick([4, 6, 10]), x0 = R.int(L + 2, 30), Lt = L + 2 * w, cA = 2 * w, kA = 2 * w * Lt, A0 = cA * x0 + kA;
return { q: "Un jardin rectangulaire mesure " + M("x") + " m de long et " + M(L) + " m de large. On l'entoure d'une allée de " + M(w) + " m de large tout autour (jardin et allée forment un grand rectangle).", ctx: "allee",
parts: [{ label: "a) Aire du grand rectangle (jardin et allée), développée (en m²)", spec: EXS(Lt + "*x+" + Lt * 2 * w) }, { label: "b) Aire de l'allée seule, réduite (en m²)", spec: EXS(cA + "*x+" + kA) },
{ label: "c) Aire de l'allée pour un jardin de " + M(X0) + " m de long (m²)", spec: { kind: "value", value: cA * X0 + kA } }, { label: "d) De combien de m² l'aire de l'allée augmente-t-elle quand le jardin s'allonge de " + M(1) + " m ?", spec: { kind: "value", value: cA } }],
hints: ["a) Le grand rectangle mesure " + M("(x + " + 2 * w + ")") + " m sur " + M(Lt) + " m : son aire est " + M(Lt + "(x + " + 2 * w + ")") + ". Développe (simple distributivité).", "b) Aire de l'allée = aire du grand rectangle − aire du jardin (" + M(L + "x") + ").", "d) Compare l'aire de l'allée pour x et pour x + 1 : c'est le coefficient de x."],
sol: "a) " + M(Lt + "(x + " + 2 * w + ") = " + Lt + "x + " + Lt * 2 * w) + ". b) " + M(Lt + "x + " + Lt * 2 * w + " - " + L + "x = " + cA + "x + " + kA) + ". c) " + M(cA + " \\cdot " + X0 + " + " + kA + " = " + (cA * X0 + kA)) + " m². d) " + M(cA) + " m² : le coefficient de " + M("x") + " dans " + M(cA + "x + " + kA) + "." }; });






const xb = (a, b) => cx(a, "x") + (b < 0 ? " - " + -b : b > 0 ? " + " + b : "");
const xd = (a, b) => (a === 1 ? "x" : a === -1 ? "-x" : dec(a) + "x") + (b < 0 ? " - " + dec(-b) : b > 0 ? " + " + dec(b) : "");
const pa = (v) => (v < 0 ? "(" + v + ")" : String(v));
const ASKS = " Écris la solution, « aucune » s'il n'y en a pas, ou « tous » si tout nombre est solution.";
const QSet = (q, all, sol, o) => Object.assign({ q, spec: Object.assign({ kind: "set", values: [] }, all ? { all: true } : {}), sol }, o);
const ok = (v, s) => Number.isFinite(v) && Math.abs(v - s) > 1e-9;
const TR = (L) => L.filter((t, i) => ok(t.v, t.s) && L.findIndex((u) => Math.abs(u.v - t.v) < 1e-9) === i).map((t) => TRAP(t.v, t.m));

VA("eq1", 2, [10],
() => { let p, q, k, m, n, r, t, A, s; do { k = R.int(2, 4); m = R.int(1, 3); n = R.int(1, 5); r = R.int(1, 5); t = R.int(1, 9); p = R.int(1, 6); A = p - (k * m - r); s = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]); q = k * n - t - A * s; } while (Math.abs(A) < 2 || q === 0 || Math.abs(q) > 30 || k * m === r);
const B = k * m - r, C = k * n - t;
return QV("Résous : " + M(xb(p, q) + " = " + k + "(" + xb(m, n) + ") - (" + xb(r, t) + ")") + ".", s,
"On développe le membre de droite : " + M(xb(k * m, k * n) + " - " + xb(r, t)) + " (le « − » change les deux signes) " + M("= " + xb(B, C)) + ". Puis " + M(xb(A, 0) + " = " + C + " - " + pa(q) + " = " + A * s) + ", donc " + M("x = " + s) + ".",
{ ctx: "moins-paren", guide: [GS("Développe " + M(k + "(" + xb(m, n) + ") - (" + xb(r, t) + ")") + " : quel est le nombre seul ?", C, M(k * n + " - " + t + " = " + C) + " : le « − » devant la parenthèse change aussi le signe de " + t + "."), GS("Et le coefficient de " + M("x") + " ?", B, M(k * m + " - " + r + " = " + B) + "."), GS("Regroupe les " + M("x") + " à gauche, les nombres à droite : " + M(xb(A, 0) + " = \\ ?"), A * s, M(C + " - " + pa(q) + " = " + A * s) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: TR([{ v: (k * n + t - q) / A, s, m: "Le « − » devant " + M("(" + xb(r, t) + ")") + " change le signe de <b>chaque</b> terme : " + M("-(" + xb(r, t) + ") = " + xb(-r, -t)) + "." }, { v: (n - t - q) / A, s, m: "Le facteur " + k + " multiplie aussi le " + n + " : " + M(k + "(" + xb(m, n) + ") = " + xb(k * m, k * n)) + "." }, { v: (C - q) / (p - k * m - r), s, m: M("-(" + xb(r, t) + ")") + " donne " + M(cx(-r, "x")) + " : le coefficient de " + M("x") + " à droite est " + M(B) + "." }]) }); },
() => { const imp = R.rand() < 0.5, k = R.int(2, 5), m = R.int(1, 6), e = R.int(2, 5), f = R.int(2, 6), n = k * m + R.pick([-3, -2, 2, 3, 5]);
if (imp) return QSet("Résous : " + M(k + "(x + " + m + ") - x = " + xb(k - 1, n)) + "." + ASKS, false,
M(xb(k, k * m) + " - x = " + xb(k - 1, k * m)) + " ; on soustrait " + M(xb(k - 1, 0)) + " des deux membres : " + M(k * m + " = " + n) + ", faux. Aucun nombre ne convient : " + M("S = \\varnothing") + ".",
{ ctx: "impossible", guide: [GS("Développe et réduis le membre de gauche : quel est le nombre seul ?", k * m, M(k + "(x + " + m + ") - x = " + xb(k - 1, k * m)) + "."), GS("Soustrais " + M(xb(k - 1, 0)) + " des deux membres : il reste " + M(k * m + " = \\ ?") + " (le nombre du membre de droite)", n, M(k * m + " = " + n) + " : c'est faux."), { ask: "Solutions ?", spec: { kind: "set", values: [] }, sol: "Aucune : l'égalité est fausse pour tout " + M("x") + "." }],
traps: [{ all: true, m: "Il reste " + M(k * m + " = " + n) + ", une égalité <b>fausse</b> : aucun nombre ne convient." }, { s: [0], m: "Teste " + M("x = 0") + " : " + M(k * m) + " d'un côté, " + M(n) + " de l'autre. « Aucune solution » n'est pas « la solution 0 »." }] });
return QSet("Résous : " + M(e + "(x - " + f + ") + 2x = x - " + e * f + " + " + (e + 1) + "x") + "." + ASKS, true,
M(e + "x - " + e * f + " + 2x = " + xb(e + 2, -e * f)) + " et " + M("x - " + e * f + " + " + (e + 1) + "x = " + xb(e + 2, -e * f)) + " : les deux membres sont égaux, il reste " + M("0 = 0") + ". Tous les nombres sont solutions.",
{ ctx: "indeterminee", guide: [GS("Développe et réduis le membre de gauche : coefficient de " + M("x") + " ?", e + 2, M(e + "x + 2x = " + (e + 2) + "x") + "."), GS("Réduis le membre de droite : coefficient de " + M("x") + " ?", e + 2, M("x + " + (e + 1) + "x = " + (e + 2) + "x") + " : les deux membres valent " + M(xb(e + 2, -e * f)) + "."), { ask: "Solutions ?", spec: { kind: "set", values: [], all: true }, sol: "Tous les nombres (écris « tous »)." }],
traps: [{ none: true, m: "Il reste " + M("0 = 0") + ", une égalité <b>vraie</b> pour tout " + M("x") + " : tous les nombres sont solutions." }, { s: [0], m: M("x = 0") + " convient, mais 1, 5, −3… aussi : teste-les." }] }); },
() => { let k, m, e, A, s; do { k = R.int(2, 5); m = R.int(1, 6); e = R.int(1, 9); A = k * m - e; s = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]); } while (Math.abs(A) < 2);
const n = A * s;
return QV("Résous : " + M(k + "x(x + " + m + ") - " + (e === 1 ? "" : e) + "x = " + k + "x^2" + (n < 0 ? " - " + -n : " + " + n)) + ".", s,
M(k + "x^2 + " + k * m + "x - " + (e === 1 ? "" : e) + "x = " + k + "x^2" + (n < 0 ? " - " + -n : " + " + n)) + " ; on soustrait " + M(k + "x^2") + " des deux membres : " + M(xb(A, 0) + " = " + n) + ", donc " + M("x = " + s) + ". L'équation avait l'air du 2e degré, mais les " + M("x^2") + " s'annulent.",
{ ctx: "carres-simples", guide: [GS("Développe " + M(k + "x(x + " + m + ")") + " : coefficient de " + M("x") + " ?", k * m, M(k + "x \\cdot x + " + k + "x \\cdot " + m + " = " + k + "x^2 + " + k * m + "x") + "."), GS("Soustrais " + M(k + "x^2") + " des deux membres : coefficient de " + M("x") + " à gauche ?", A, M(k * m + " - " + e + " = " + A) + "."), GS(M("x = \\ ?"), s, M("x = " + n + " : " + pa(A) + " = " + s) + ".")],
traps: TR([{ v: n / (k * m + e), s, m: "Le terme " + M("-" + (e === 1 ? "" : e) + "x") + " est soustrait : " + M(k * m + " - " + e + " = " + A) + "." }, { v: n / (m - e), s, m: "Le facteur " + M(k + "x") + " multiplie aussi le " + m + " : " + M(k + "x \\cdot " + m + " = " + k * m + "x") + "." }]) }); },
);

VA("eq1", 3, [10],
() => { let p, q, a, b, r, A, s, c; do { p = R.pick([0.5, 1.5, 2.5, 1.2]); q = R.pick([0.5, 1.5, 0.8, 2]); a = R.int(1, 6); b = R.int(1, 6); r = R.int(1, 4); A = r6(p - q - r); s = R.pick([-6, -4, -3, -2, 2, 3, 4, 5, 6, 8]); c = r6(A * s - p * a - q * b); } while (p === q || Math.abs(A) < 0.4 || Math.abs(Math.abs(A) - 1) < 1e-9 || Math.abs(c) < 0.5 || Math.abs(c * 100 - Math.round(c * 100)) > 1e-6);
const K = r6(-p * a - q * b);
return QV("Résous : " + M(dec(p) + "(x - " + a + ") - " + dec(q) + "(x + " + b + ") = " + xd(r, c)) + ".", s,
M(xd(p, r6(-p * a)) + " - " + xd(q, r6(q * b)).replace(/ \+ /, " - ") + " = " + xd(r, c)) + " (attention au « − » devant " + M(dec(q) + "(x + " + b + ")") + "), soit " + M(xd(r6(p - q), K) + " = " + xd(r, c)) + " ; " + M(xd(A, 0) + " = " + dec(r6(c - K))) + ", donc " + M("x = " + s) + ".",
{ ctx: "dec-deuxparen", guide: [GS("Développe le membre de gauche : quel est le nombre seul (" + M("-" + dec(p) + " \\cdot " + a + " - " + dec(q) + " \\cdot " + b) + ") ?", K, M(dec(K)) + "."), GS("Coefficient de " + M("x") + " après avoir regroupé les " + M("x") + " à gauche (" + M(dec(p) + " - " + dec(q) + " - " + r) + ") ?", A, M(dec(A)) + "."), GS(M("x = \\ ?"), s, M(xd(A, 0) + " = " + dec(r6(c - K))) + ", " + M("x = " + s) + ".")],
traps: TR([{ v: (c + p * a - q * b) / A, s, m: "Le « − » devant " + M(dec(q) + "(x + " + b + ")") + " porte sur les deux termes : " + M("-" + dec(q) + " \\cdot " + b + " = -" + dec(r6(q * b))) + "." }, { v: (c + a + q * b) / A, s, m: "Le facteur " + M(dec(p)) + " multiplie aussi le " + a + "." }, { v: (c - K) / (p - q + r), s, m: "Pour regrouper les " + M("x") + ", on soustrait " + M(cx(r, "x")) + " des deux membres." }]) }); },
() => { const [a, b, c, d] = R.pick([[2, 3, 3, 2], [6, 1, 2, 3], [4, 3, 6, 2], [2, 6, 4, 3], [3, 4, 6, 2], [2, 5, 5, 2]]); const m = R.int(1, 5), n = R.int(1, 5), s = R.pick([-4, -3, -2, 2, 3, 4, 5]), D = -(a * m + c * n);
const E = D * s;
return QV("Résous : " + M(a + "x(" + cx(b, "x") + " - " + m + ") = " + c + "x(" + cx(d, "x") + " + " + n + ")" + (E < 0 ? " - " + -E : " + " + E)) + ".", s,
M(a * b + "x^2 - " + a * m + "x = " + c * d + "x^2 + " + c * n + "x" + (E < 0 ? " - " + -E : " + " + E)) + " ; les " + M(a * b + "x^2") + " s'annulent : " + M("-" + a * m + "x - " + c * n + "x = " + E) + ", " + M(D + "x = " + E) + ", donc " + M("x = " + s) + ".",
{ ctx: "carres-deux", guide: [GS("Développe le membre de gauche : coefficient de " + M("x^2") + " ?", a * b, M(a + "x \\cdot " + cx(b, "x") + " = " + a * b + "x^2") + " ; à droite aussi " + M(c * d + "x^2") + " : ils s'annulent."), GS("Regroupe les " + M("x") + " à gauche : coefficient ?", D, M("-" + a * m + " - " + c * n + " = " + D) + "."), GS(M("x = \\ ?"), s, M("x = " + E + " : (" + D + ") = " + s) + ".")],
traps: TR([{ v: E / (c * n - a * m), s, m: M(a + "x \\cdot (-" + m + ") = -" + a * m + "x") + " : le signe « − » reste." }, { v: -s, s, m: "Attention au signe en divisant par " + M(D) + "." }]) }); },
);

VA("eqverif", 2, [10],
() => { const m = R.int(2, 6), n = R.int(2, 7), L = [R.pick([-5, -3, -2]), 0, R.pick([1.5, 2.5]), R.pick([4, 6, 10])];
return QV("Combien des nombres " + L.map((v) => M(dec(v))).join(" ; ") + " sont solutions de l'équation " + M(m + "(x - " + n + ") + x = " + (m + 1) + "x - " + m * n) + " ?", 4,
"En développant, " + M(m + "x - " + m * n + " + x = " + (m + 1) + "x - " + m * n) + " : les deux membres sont égaux pour tout " + M("x") + ". Les 4 nombres sont solutions.",
{ ctx: "verif-tous", guide: [GS("Membre de gauche pour " + M("x = " + L[0]) + " ?", m * (L[0] - n) + L[0], M(m + " \\cdot " + pa(L[0] - n) + " + " + pa(L[0]) + " = " + (m * (L[0] - n) + L[0])) + "."), GS("Membre de droite pour " + M("x = " + L[0]) + " ?", (m + 1) * L[0] - m * n, M((m + 1) * L[0] - m * n) + " : égal. Développe le membre de gauche : il vaut toujours le membre de droite."), GS("Nombre de solutions parmi les quatre ?", 4, "Les 4 : tous les nombres sont solutions.")],
traps: [TRAP(1, "Teste les quatre nombres : ils conviennent tous (développe le membre de gauche)."), TRAP(3, "0 aussi est solution : " + M(m + " \\cdot (-" + n + ") + 0 = -" + m * n) + ".")] }); },
() => { let t, k, e, c; do { t = R.pick([-5, -4, -3, -2]); k = R.int(2, 6); e = R.int(1, 9); c = k * t + e - t; } while (Math.abs(c) < 2 || c === e);
return QV("Le nombre " + M(t) + " est solution de l'équation " + M(xb(k, e) + " = x + c") + ". Que vaut " + M("c") + " ?", c,
"On remplace " + M("x") + " par " + M(t) + " : " + M(k + " \\cdot (" + t + ") + " + e + " = " + (k * t + e)) + " et " + M("(" + t + ") + c") + ". Donc " + M("c = " + (k * t + e) + " - (" + t + ") = " + c) + ".",
{ ctx: "verif-trouve", guide: [GS("Membre de gauche pour " + M("x = " + t) + " ?", k * t + e, M(k + " \\cdot (" + t + ") + " + e + " = " + (k * t + e)) + "."), GS("Il doit être égal à " + M("(" + t + ") + c") + ". Donc " + M("c") + " = ?", c, M((k * t + e) + " - (" + t + ") = " + c) + ".")],
traps: TR([{ v: k * t + e + t, s: c, m: "Soustraire " + M("(" + t + ")") + ", c'est ajouter " + -t + "." }, { v: -k * t + e - t, s: c, m: M(k + " \\cdot (" + t + ") = " + k * t) + " : le produit est négatif." }, { v: k * t + e, s: c, m: "C'est le membre de gauche ; il faut encore retirer " + M("x = " + t) + "." }]) }); },
() => { let t, E, nb; do { t = R.pick([-4, -3, -2, 2, 3, 5]); E = [0, 1, 2, 3].map(() => { let a, c; do { a = R.int(2, 7); c = R.int(-4, 5); } while (a === c || c === 0); const b = R.int(-9, 9), sat = R.rand() < 0.5, d = (a - c) * t + b + (sat ? 0 : R.pick([-3, -2, 2, 3])); return { a, b, c, d, sat }; }); nb = E.filter((x) => x.sat).length; } while (nb < 1 || nb > 3);
const tx = (x) => M(xb(x.a, x.b) + " = " + xb(x.c, x.d)), gl = (x) => x.a * t + x.b, dr = (x) => x.c * t + x.d;
return Object.assign(QV("Combien de ces équations ont pour solution " + M("x = " + t) + " ? " + E.map((x, i) => String.fromCharCode(97 + i) + ") " + tx(x)).join(" ; "), nb,
E.map((x, i) => String.fromCharCode(97 + i) + ") " + M(gl(x)) + " et " + M(dr(x)) + (x.sat ? " : oui" : " : non")).join(" ; ") + ". Réponse : " + nb + ".",
{ ctx: "verif-combien", guide: [GS("Équation a) : membre de gauche pour " + M("x = " + t) + " ?", gl(E[0]), M(x0s(E[0].a, t) + (E[0].b < 0 ? " - " + -E[0].b : " + " + E[0].b) + " = " + gl(E[0])) + "."), GS("Équation a) : membre de droite ?", dr(E[0]), M(dr(E[0])) + (E[0].sat ? " : égal, oui." : " : différent, non.")), GS("Fais de même pour les autres. Combien d'équations sont vérifiées ?", nb, nb + ".")],
traps: [TRAP(4 - nb, "Tu as compté celles qui ne sont <b>pas</b> vérifiées."), TRAP(4, "Pour chaque équation, calcule les <b>deux</b> membres.")].filter((x) => x.v !== nb && x.v > 0) }), { shownOk: true }); },
);
function x0s(a, t) { return a + " \\cdot (" + t + ")"; }

VA("probeq", 2, [10],
() => { const C = R.pick([["ferme", "Dans une ferme, il y a des poules et des lapins : on compte %n têtes et %T pattes. Combien y a-t-il de poules ?", "poules", "lapins", 2, 4, 14, 30], ["tirelire", "Une tirelire contient %n pièces, des pièces de 2 CHF et des pièces de 5 CHF, pour un total de %T CHF. Combien y a-t-il de pièces de 2 CHF ?", "pièces de 2 CHF", "pièces de 5 CHF", 2, 5, 18, 36], ["entrees", "Un spectacle a accueilli %n spectateurs : des enfants à 15 CHF et des adultes à 25 CHF. La recette est de %T CHF. Combien y avait-il d'enfants ?", "enfants", "adultes", 15, 25, 40, 120]]);
const [ctx, txt, A, B, a, b, n0, n1] = C, n = R.int(n0, n1), x = R.int(3, n - 3), T = a * x + b * (n - x);
return QV(txt.replace("%n", n).replace("%T", mille(T)), x,
"Avec " + M("x") + " le nombre de " + A + " : " + M(a + "x + " + b + "(" + n + " - x) = " + mille(T)) + ", " + M(a + "x + " + mille(b * n) + " - " + b + "x = " + mille(T)) + ", " + M("-" + (b - a) + "x = " + (T - b * n)) + ", " + M("x = " + x) + " (et " + (n - x) + " " + B + ").",
{ ctx, guide: [GS("Si " + M("x") + " est le nombre de " + A + ", il y a " + M(n + " - x") + " " + B + ". Équation : " + M(a + "x + " + b + "(" + n + " - x) = " + mille(T)) + ". En développant, quel est le nombre seul ?", b * n, M(b + " \\cdot " + n + " = " + mille(b * n)) + "."), GS("Coefficient de " + M("x") + " après réduction (" + M(a + " - " + b) + ") ?", a - b, M(a - b) + "."), GS(M("x = \\ ?"), x, M("(" + mille(T) + " - " + mille(b * n) + ") : (" + (a - b) + ") = " + x) + ".")],
traps: TR([{ v: n - x, s: x, m: "C'est le nombre " + (/^[aeiouéh]/.test(B) ? "d'" : "de ") + B + " ; on demande les " + A + "." }, { v: (T - b * n) / (a - 1), s: x, m: "Il faut des parenthèses : " + M(b + "(" + n + " - x) = " + mille(b * n) + " - " + b + "x") + ", pas " + M(mille(b * n) + " - x") + "." }]) }); },
() => { if (R.rand() < 0.5) { const k = R.pick([16, 20, 24, 28, 32, 36, 40]), x = (180 - k) / 4;
return QV("Dans un triangle " + M("ABC") + ", l'angle " + M("\\widehat{B}") + " mesure " + k + "° de plus que l'angle " + M("\\widehat{A}") + ", et l'angle " + M("\\widehat{C}") + " mesure le double de l'angle " + M("\\widehat{A}") + ". Combien mesure l'angle " + M("\\widehat{A}") + " (en degrés) ?", x,
M("x + (x + " + k + ") + 2x = 180") + ", " + M("4x = " + (180 - k)) + ", " + M("x = " + x) + "° (puis " + (x + k) + "° et " + 2 * x + "°).",
{ ctx: "angles", guide: [GS("Avec " + M("x") + " la mesure de " + M("\\widehat{A}") + ", la somme des angles s'écrit " + M("x + (x + " + k + ") + 2x") + ". Coefficient de " + M("x") + " ?", 4, M("4x + " + k) + "."), GS(M("4x + " + k + " = 180") + " : " + M("x = \\ ?"), x, M("x = " + (180 - k) + " : 4 = " + x) + ".")],
traps: TR([{ v: (180 + k) / 4, s: x, m: "On soustrait " + k + " des deux membres : " + M("4x = 180 - " + k) + "." }, { v: (180 - k) / 3, s: x, m: "L'angle " + M("\\widehat{C}") + " vaut " + M("2x") + " : il y a " + M("4x") + " en tout." }]) }); }
const t = R.pick([2, 3, 4, 5]), x = 90 / (t + 1);
return QV("Dans un triangle rectangle, un angle aigu mesure " + ["", "", "le double", "le triple", "le quadruple", "le quintuple"][t] + " de l'autre. Combien mesure le plus petit angle (en degrés) ?", x,
"Les deux angles aigus font " + M("90°") + " : " + M("x + " + t + "x = 90") + ", " + M(t + 1 + "x = 90") + ", " + M("x = " + dec(x)) + "°.",
{ ctx: "angles-rect", guide: [GS("Les deux angles aigus d'un triangle rectangle font ensemble combien de degrés ?", 90, "180° − 90° = 90°."), GS(M("x + " + t + "x = 90") + " : " + M("x = \\ ?"), x, M("x = 90 : " + (t + 1) + " = " + dec(x)) + "°.")],
traps: TR([{ v: 180 / (t + 1), s: x, m: "L'angle droit compte déjà 90° : les deux angles aigus font 90°." }, { v: 90 / t, s: x, m: M("x + " + t + "x = " + (t + 1) + "x") + "." }]) }); },
);

VA("probeq", 3, [10],
() => { const half = R.rand() < 0.5; let F, S, x; do { F = R.int(32, 50); S = R.int(4, 12); x = half ? F - 2 * S : (F - 3 * S) / 2; } while (!Number.isInteger(x) || x < 2 || x > 30);
const w = R.pick([["Un père", "son fils", "du fils", "du père"], ["Une mère", "sa fille", "de la fille", "de la mère"]]), fr = half ? "à la moitié" : "au tiers", d = half ? 2 : 3;
return QV(w[0] + " a " + F + " ans et " + w[1] + " " + S + " ans. Dans combien d'années l'âge " + w[2] + " sera-t-il égal " + fr + " de l'âge " + w[3] + " ?", x,
M("\\frac{" + F + " + x}{" + d + "} = " + S + " + x") + ", " + M(F + " + x = " + d * S + " + " + d + "x") + (d > 2 ? ", " + M((d - 1) + "x = " + (F - d * S)) : "") + ", " + M("x = " + x) + " : dans " + x + " ans (" + (F + x) + " ans et " + (S + x) + " ans).",
{ ctx: "ages-capitaine", guide: [GS("Dans " + M("x") + " ans, l'équation est " + M("\\frac{" + F + " + x}{" + d + "} = " + S + " + x") + ". On multiplie les deux membres par " + d + " : coefficient de " + M("x") + " à droite ?", d, M(d + "(" + S + " + x) = " + d * S + " + " + d + "x") + "."), GS("Regroupe : " + M((d - 1) + "x = \\ ?"), F - d * S, M(F + " - " + d * S + " = " + (F - d * S)) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + ".")],
traps: TR([{ v: F / d - S, s: x, m: "Dans " + M("x") + " ans, le parent aussi a vieilli : on ajoute " + M("x") + " aux <b>deux</b> âges." }, { v: F - d * S, s: x, m: "En multipliant par " + d + ", " + M(d + "(" + S + " + x) = " + d * S + " + " + d + "x") + " : il reste " + M((d - 1) + "x") + "." }]) }); },
() => { let a, b, p, r2; do { a = R.pick([2, 3, 4]); b = a + R.pick([2, 3]); p = R.pick([12.5, 14.5, 15.5, 17.5, 18.5]); r2 = R.pick([6, 8, 9.5, 11]); } while (r2 >= p);
const r1 = r6(r2 + (b - a) * p), [w, P1, P2] = R.pick([["Vincent et Joël", "Le premier", "le second"], ["Léa et Inès", "La première", "la seconde"], ["Sam et Tom", "Le premier", "le second"]]);
return QV(w + " ont la même somme d'argent. " + P1 + " achète " + a + " billets pour un match et il lui reste " + M(chf(r1)) + " CHF ; " + P2 + " en achète " + b + ", au même prix, et il lui reste " + M(chf(r2)) + " CHF. Combien coûte un billet (en CHF) ?", p,
M(a + "x + " + dec(r1) + " = " + b + "x + " + dec(r2)) + ", " + M(dec(r6(r1 - r2)) + " = " + (b - a) + "x") + ", " + M("x = " + dec(p)) + " CHF.",
{ ctx: "billets", guide: [GS("Avec " + M("x") + " le prix d'un billet : " + M(a + "x + " + dec(r1) + " = " + b + "x + " + dec(r2)) + ". Combien de " + M("x") + " de plus à droite ?", b - a, M((b - a) + "x") + "."), GS("Nombres : " + M(dec(r1) + " - " + dec(r2)) + " = ?", r6(r1 - r2), M(dec(r6(r1 - r2))) + "."), GS(M("x = \\ ?"), p, M(dec(r6(r1 - r2)) + " : " + (b - a) + " = " + dec(p)) + ".")],
traps: TR([{ v: r6((r1 + r2) / (b - a)), s: p, m: "On soustrait " + M(dec(r2)) + " des deux membres : " + M(dec(r1) + " - " + dec(r2)) + "." }, { v: r6((r1 - r2) / (a + b)), s: p, m: "On soustrait " + M(a + "x") + " des deux membres : il reste " + M((b - a) + "x") + "." }]) }); },
);

VA("eqfrac", 2, [10],
() => { const [p, q, ta, tb] = R.pick([[3, 2, "au tiers", "la moitié"], [4, 3, "au quart", "le tiers"], [6, 3, "au sixième", "le tiers"], [4, 2, "au quart", "la moitié"]]), k = R.pick([6, 7, 8, 9, 12, 15]), Lc = p % q === 0 ? p : p * q, x = (Lc * k) / (Lc / q - Lc / p);
const [who0, obj] = R.pick([["Un berger", "moutons"], ["Une apicultrice", "ruches"], ["Un collectionneur", "timbres"]]);
return QV(who0 + " dit : « Ajoutez " + k + " " + obj + " " + ta + " de mes " + obj + ", et vous obtiendrez " + tb + " de mes " + obj + ". » Combien a-t-" + (who0.startsWith("Une") ? "elle" : "il") + " de " + obj + " ?", x,
M("\\frac{x}{" + p + "} + " + k + " = \\frac{x}{" + q + "}") + " ; on multiplie chaque terme par " + Lc + " : " + M(cx(Lc / p, "x") + " + " + Lc * k + " = " + cx(Lc / q, "x")) + ", " + M("x = " + x) + ".",
{ ctx: "troupeau", guide: [GS("L'équation est " + M("\\frac{x}{" + p + "} + " + k + " = \\frac{x}{" + q + "}") + ". Par quel nombre multiplier chaque terme pour supprimer les fractions (le plus petit) ?", Lc, M(Lc) + " est un multiple de " + p + " et de " + q + "."), GS("Après la multiplication par " + M(Lc) + ", combien de " + M("x") + " y a-t-il à droite ?", Lc / q, M(cx(Lc / q, "x")) + " (et " + M(cx(Lc / p, "x")) + " à gauche)."), GS(M("x = \\ ?"), x, M(cx(Lc / p, "x") + " + " + Lc * k + " = " + cx(Lc / q, "x")) + " (on multiplie aussi le nombre seul), donc " + M("x = " + x) + ".")],
traps: TR([{ v: k / (Lc / q - Lc / p), s: x, m: "Le nombre " + k + " doit aussi être multiplié par " + Lc + "." }, { v: x / p, s: x, m: "C'est " + ta.replace("au ", "le ") + " ; on demande le nombre total." }]) }); },
);

PX("probeq", [10], () => { const [v1, v2] = R.pick([[20, 50], [10, 50], [50, 100]]), n = R.int(20, 45), x = R.int(5, n - 5), T = v1 * x + v2 * (n - x);
return { q: "Un coffre contient " + n + " billets, des billets de " + v1 + " CHF et des billets de " + v2 + " CHF, pour un total de " + M(mille(T)) + " CHF. On appelle " + M("x") + " le nombre de billets de " + v1 + " CHF.", ctx: "coffre",
parts: [{ label: "a) Nombre de billets de " + v2 + " CHF, en fonction de " + M("x"), spec: EXS(n + "-x") }, { label: "b) Nombre de billets de " + v1 + " CHF", spec: { kind: "value", value: x } },
{ label: "c) Nombre de billets de " + v2 + " CHF", spec: { kind: "value", value: n - x } }, { label: "d) Somme en billets de " + v2 + " CHF (CHF)", spec: { kind: "value", value: v2 * (n - x) } }],
hints: ["a) Il y a " + n + " billets en tout.", "b) Écris " + M(v1 + "x + " + v2 + "(" + n + " - x) = " + mille(T)) + ", développe (le " + v2 + " multiplie les deux termes), puis résous.", "d) Multiplie le nombre de billets de " + v2 + " CHF par " + v2 + "."],
sol: "a) " + M(n + " - x") + ". b) " + M(v1 + "x + " + mille(v2 * n) + " - " + v2 + "x = " + mille(T)) + ", " + M("-" + (v2 - v1) + "x = " + mille(T - v2 * n)) + ", " + M("x = " + x) + ". c) " + M(n + " - " + x + " = " + (n - x)) + ". d) " + M(v2 + " \\cdot " + (n - x) + " = " + mille(v2 * (n - x))) + " CHF ; vérification : " + M(mille(v1 * x) + " + " + mille(v2 * (n - x)) + " = " + mille(T)) + "." }; });
PX("eqfrac", [10], () => { const a = R.pick([4, 6, 9, 12, 14]), x = R.int(8, 40), N0 = (a + 1) * x + a * a;
return { q: "On partage le nombre " + M(N0) + " en deux parties : la première, augmentée de " + a + ", est égale au quotient de la seconde par " + a + ". On appelle " + M("x") + " la première partie.", ctx: "partage",
parts: [{ label: "a) La seconde partie, en fonction de " + M("x"), spec: EXS(N0 + "-x") }, { label: "b) La première partie", spec: { kind: "value", value: x } },
{ label: "c) La seconde partie", spec: { kind: "value", value: N0 - x } }, { label: "d) Le quotient de la seconde par " + a, spec: { kind: "value", value: x + a } }],
hints: ["a) Les deux parties font " + N0 + " ensemble.", "b) Équation : " + M("x + " + a + " = \\frac{" + N0 + " - x}{" + a + "}") + ". Multiplie <b>chaque terme</b> par " + a + ".", "d) C'est aussi la première partie augmentée de " + a + "."],
sol: "a) " + M(N0 + " - x") + ". b) " + M(a + "x + " + a * a + " = " + N0 + " - x") + ", " + M((a + 1) + "x = " + (N0 - a * a)) + ", " + M("x = " + x) + ". c) " + M(N0 - x) + ". d) " + M((N0 - x) + " : " + a + " = " + (x + a)) + " = " + M(x + " + " + a) + " ✓." }; });



const LIN = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b > 0 ? " + " + b : b < 0 ? " - " + -b : "");
const LX = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a + "*") + "x" + (b > 0 ? "+" + b : b < 0 ? String(b) : "");
const nT = (v) => { const [i, f] = String(r6(v)).split("."); return (i.replace("-", "").length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i) + (f ? "{,}" + f : ""); }, gcdV = gcd;
PX("reduire", [10], () => { let a, b, c, d, e, x0; do { a = R.int(2, 5); b = R.int(1, 9); c = R.int(1, 9); d = R.int(2, 9); e = R.pick([-1, -2, -3]); x0 = R.pick([-3, -2, 4, 5, 6]); } while (a + e === 0 || 2 * a + 1 + e === 0 || 2 * b + d === 0 || b === d || (2 * a + 1 + e) * x0 + 2 * b + d === 0);

const m1 = [a + 1, b], m2 = [a + e, b + d], t = [2 * a + 1 + e, 2 * b + d], tv = t[0] * x0 + t[1];

const bw = 96, bh = 34, mn = (t) => String(t).replace(/-/g, "−"), brick = (x, y, t, acc) => '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" class="' + (acc ? "f-accent" : "f-line") + '" fill="none"/><text x="' + (x + bw / 2) + '" y="' + (y + bh / 2 + 6) + '" text-anchor="middle" class="f-txt" font-size="16">' + t + "</text>";
const pyr = '<svg viewBox="0 0 300 116" width="300" role="img" aria-label="Pyramide de trois rangées de briques ; en bas x, ' + mn(LIN(a, b)) + ", " + mn(LIN(e, d)) + ' ; les autres briques sont à trouver">' + brick(6, 78, "x") + brick(102, 78, mn(LIN(a, b))) + brick(198, 78, mn(LIN(e, d))) + brick(54, 42, "?", 1) + brick(150, 42, "?", 1) + brick(102, 6, "?", 1) + "</svg>";
return { q: "Pyramide de briques : chaque brique contient la somme des deux briques sur lesquelles elle repose. La rangée du bas contient, de gauche à droite, " + M("x") + ", " + M(LIN(a, b)) + " et " + M(LIN(e, d)) + ".", ctx: "pyramide", fig: pyr,
parts: [{ label: "a) Brique du milieu à gauche, réduite", spec: EXS(LX(m1[0], m1[1])) }, { label: "b) Brique du milieu à droite, réduite", spec: EXS(LX(m2[0], m2[1])) },
{ label: "c) Brique du sommet, réduite", spec: EXS(LX(t[0], t[1])) }, { label: "d) Valeur du sommet pour " + M("x = " + x0), spec: { kind: "value", value: tv } }],
hints: ["a) " + M("x + (" + LIN(a, b) + ")") + " : regroupe les termes en " + M("x") + ", puis les nombres.", "c) Le sommet repose sur les deux briques du milieu : additionne tes réponses a) et b), puis réduis.", "d) Remplace " + M("x") + " par " + M(x0) + " dans l'expression réduite du sommet (parenthèses autour d'un nombre négatif)."],
sol: "a) " + M("x + " + LIN(a, b) + " = " + LIN(m1[0], m1[1])) + ". b) " + M(LIN(a, b) + " + (" + LIN(e, d) + ") = " + LIN(m2[0], m2[1])) + ". c) " + M(LIN(m1[0], m1[1]) + " + " + LIN(m2[0], m2[1]).replace(/^-/, "(-") + (m2[0] < 0 ? ")" : "") + " = " + LIN(t[0], t[1])) + ". d) " + M(t[0] + " \\cdot " + (x0 < 0 ? "(" + x0 + ")" : x0) + (t[1] < 0 ? " - " + -t[1] : " + " + t[1]) + " = " + tv) + "." }; });
PX("reduire", [10], () => { let a, b, c, d, e, f, x0; do { a = R.int(4, 8); b = 10 * R.int(3, 9); c = R.int(2, 5); d = 10 * R.int(1, 6); e = R.int(2, 6); f = 10 * R.int(2, 8); x0 = 10 * R.int(4, 12); } while (a === c || a === e || c === e || a - c <= 1 || b - d + f === 0);
const T = [a + c + e, b - d + f], D = [a - c, b + d];
return { q: "Un parcours de course à pied compte trois étapes. La première mesure " + M("(" + LIN(a, b) + ")") + " m, la deuxième " + M("(" + LIN(c, -d) + ")") + " m et la troisième " + M("(" + LIN(e, f) + ")") + " m, où " + M("x") + " dépend de la catégorie des coureurs.", ctx: "etapes",
parts: [{ label: "a) Longueur totale du parcours, réduite (m)", spec: EXS(LX(T[0], T[1])) }, { label: "b) De combien la première étape est-elle plus longue que la deuxième ? Expression réduite (m)", spec: EXS(LX(D[0], D[1])) },
{ label: "c) Longueur totale pour " + M("x = " + x0) + " (m)", spec: { kind: "value", value: T[0] * x0 + T[1] } }, { label: "d) Si " + M("x") + " augmente de " + M(10) + ", de combien de mètres le parcours total s'allonge-t-il ?", spec: { kind: "value", value: 10 * T[0] } }],
hints: ["a) Additionne les trois longueurs : regroupe les termes en " + M("x") + ", puis les nombres.", "b) Différence : " + M("(" + LIN(a, b) + ") - (" + LIN(c, -d) + ")") + ". Le « − » devant la parenthèse change le signe de CHAQUE terme.", "d) Seul le terme en " + M("x") + " change : compare les longueurs pour " + M("x") + " et pour " + M("x + 10") + "."],
sol:  "a) Longueur totale (m) : " + M(LIN(a, b) + " + " + LIN(c, -d) + " + " + LIN(e, f) + " = " + LIN(T[0], T[1])) + ". b) Différence (m) : " + M("(" + LIN(a, b) + ") - (" + LIN(c, -d) + ") = " + LIN(a, b) + " - " + c + "x + " + d + " = " + LIN(D[0], D[1])) + ". c) " + M(T[0] + " \\cdot " + x0 + (T[1] < 0 ? " - " + -T[1] : " + " + T[1]) + " = " + nT(T[0] * x0 + T[1])) + " m. d) " + M(T[0] + " \\cdot 10 = " + 10 * T[0]) + " m : le coefficient de " + M("x") + " dit de combien le total grandit quand " + M("x") + " augmente de 1." }; });
PX("eqfrac", [10], () => { const [p, q] = R.pick([[3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 8], [4, 6]]), lcd = p * q / (p === 4 && q === 6 ? 2 : 1), k = lcd * R.int(Math.ceil(36 / lcd), Math.floor(96 / lcd)), r = k - k / p - k / q;
const num = lcd / p + lcd / q, W = (n) => (n === 2 ? "la moitié" : "le " + NTH[n]), nm = R.pick(["Lina", "Noé", "Mia", "Yanis"]);
return { q: "Lors d'une randonnée de trois jours, " + nm + " parcourt le premier jour " + W(p) + " du trajet, le deuxième jour " + W(q) + " du trajet, et il lui reste " + M(r) + " km pour le troisième jour. On appelle " + M("x") + " la longueur du trajet (en km).", ctx: "randonnee",
parts: [{ label: "a) Quelle fraction du trajet a été parcourue les deux premiers jours ? (fraction)", spec: { kind: "value", value: num / lcd } }, { label: "b) Longueur du trajet (km)", spec: { kind: "value", value: k } },
{ label: "c) Distance parcourue le premier jour (km)", spec: { kind: "value", value: k / p } }, { label: "d) Distance parcourue le deuxième jour (km)", spec: { kind: "value", value: k / q } }],
hints: ["a) " + M("\\frac{1}{" + p + "} + \\frac{1}{" + q + "}") + " : même dénominateur " + lcd + ".", "b) Équation : " + M("\\frac{x}{" + p + "} + \\frac{x}{" + q + "} + " + r + " = x") + ". Multiplie <b>chaque terme</b> par " + lcd + ".", "c) et d) Remplace " + M("x") + " par ta réponse b)."],
sol: "a) " + M("\\frac{" + lcd / p + "}{" + lcd + "} + \\frac{" + lcd / q + "}{" + lcd + "} = \\frac{" + num + "}{" + lcd + "}" + (gcdV(num, lcd) > 1 ? " = \\frac{" + num / gcdV(num, lcd) + "}{" + lcd / gcdV(num, lcd) + "}" : "")) + ". b) " + M("\\frac{x}{" + p + "} + \\frac{x}{" + q + "} + " + r + " = x") + " ; " + M("\\cdot " + lcd) + " : " + M(lcd / p + "x + " + lcd / q + "x + " + nT(lcd * r) + " = " + lcd + "x") + ", " + M((lcd - num) + "x = " + nT(lcd * r)) + ", " + M("x = " + k) + " km. c) " + M(k + " : " + p + " = " + k / p) + " km. d) " + M(k + " : " + q + " = " + k / q) + " km. Contrôle : " + M(k / p + " + " + k / q + " + " + r + " = " + k) + " ✓." }; });
})();


