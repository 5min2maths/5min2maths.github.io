

(function () {
const { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, X, ul, who, tab, VF, hm, dur, fmt, svg, tx, ln, pg, grid, bars } = RICHU;






const EXL9 = [

() => { const k = pk([3, 4, 6]), c = pk([4, 7, 9]), I = sh([3, 5, 7, 10, 12]).slice(0, 4).sort((x, y) => x - y), x1 = pk([2.5, 1.5, 3.5]), m = pk([2, 5]), n4 = pk([4, 6, 8]);
const T = (f) => tab(["nombre choisi", "résultat affiché"], I.map((v) => [String(v), N(f(v))]));
return X({ id: "litelab", lv: 1, titre: "Les machines à calculer",
q: "Trois machines transforment le nombre qu'on leur donne. Voici des essais.<br><b>Machine A</b>" + T((v) => k * v) + "<b>Machine B</b>" + T((v) => v + c) + "<b>Machine C</b>" + T((v) => v * v),
parts: [{ label: "Avec " + M("n") + " le nombre choisi, écris la formule de chaque machine.", pts: 3 }, { label: "Que donne chaque machine pour " + M("n = " + N(x1)) + " ?", pts: 2 },
{ label: "Une machine D multiplie le nombre par " + m + ", puis ajoute " + c + ". Écris sa formule et calcule son résultat pour " + M("n = " + n4) + ".", pts: 2 }],
sol: ul(["A : " + M(k + " \\cdot n = " + k + "n") + " ; B : " + M("n + " + c) + " ; C : " + M("n \\cdot n = n^2") + ".", "A : " + M(k + " \\cdot " + N(x1) + " = " + N(k * x1)) + " ; B : " + M(N(x1) + " + " + c + " = " + N(x1 + c)) + " ; C : " + M(N(x1) + "^2 = " + N(r6(x1 * x1))) + ".", M(m + "n + " + c) + " ; pour " + M("n = " + n4) + " : " + M(m + " \\cdot " + n4 + " + " + c + " = " + (m * n4 + c)) + "."]),
chk: [[I.length === 4, "4 essais"]], vals: [k * x1, x1 + c, r6(x1 * x1), m * n4 + c] }); },

() => { let p, q; do { p = R.int(2, 5); q = R.int(3, 9); } while (p === q);
const a0 = r6(q + pk([1.5, 2, 4, 2.5])), E = [["je le multiplie par " + p + ", puis j'ajoute " + q + " au résultat", p + " \\cdot a + " + q, p * a0 + q], ["je lui ajoute " + q + ", puis je multiplie le résultat par " + p, p + " \\cdot (a + " + q + ")", p * (a0 + q)], ["je lui ajoute le produit de " + p + " par " + q, "a + " + p + " \\cdot " + q, a0 + p * q], ["je lui enlève " + q + ", puis je multiplie le résultat par " + p, p + " \\cdot (a - " + q + ")", p * (a0 - q)], ["je l'élève au carré, puis j'ajoute " + q + " au résultat", "a^2 + " + q, a0 * a0 + q]];
const ex = sh(E.map((e, i) => [e[1], i]).concat([["(a + " + q + ")^2", -1]])), lab = (i) => String.fromCharCode(97 + ex.findIndex((e) => e[1] === i)), w = who();
return X({ id: "litelab", lv: 1, titre: "Phrases et expressions",
q: "Je choisis un nombre " + M("a") + ", puis : " + E.map((e, i) => "(" + (i + 1) + ") " + e[0]).join(" ; ") + ".<br>Expressions : " + ex.map((e, j) => String.fromCharCode(97 + j) + ") " + M(e[0])).join(" ; ") + ".",
parts: [{ label: "Associe chaque phrase à son expression (une expression est en trop).", pts: 2 }, { label: "Calcule les cinq résultats pour " + M("a = " + N(a0)) + ".", pts: 3 },
{ label: w.n + " affirme que les phrases (1) et (2) donnent toujours le même résultat. Montre par un exemple qu'" + w.il + " a tort.", pts: 1 }],
sol: ul([E.map((e, i) => "(" + (i + 1) + ") → " + lab(i)).join(", ") + ".", E.map((e, i) => "(" + (i + 1) + ") " + M(e[1].replace(/a/g, N(a0)) + " = " + N(r6(e[2])))).join(" ; ") + ".", "Pour " + M("a = " + N(a0)) + " : " + M(N(r6(E[0][2]))) + " et " + M(N(r6(E[1][2]))) + ". Dans (2), on multiplie aussi le " + q + " par " + p + "."]),
chk: [[a0 > q, "positif"], [E[0][2] !== E[1][2], "différents"]], vals: E.map((e) => r6(e[2])) }); },

() => { const k = pk([2, 3, 4]), x1 = pk([1.5, 2.5, 3.5]), x2 = pk([4, 5, 6]), w = who();
const fig = svg(250, 110, pg([[30, 15], [30 + 50 * k, 15], [30 + 50 * k, 65], [30, 65]], "f-shape2") + tx(30 + 25 * k, 85, k + "x", "f-txt", "middle", 13) + tx(18, 45, "x", "f-txt", "middle", 13), "rectangle de largeur x et de longueur " + k + "x");
return X({ id: "litelab", lv: 2, titre: "Le rectangle",
q: "La longueur d'un rectangle vaut " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de sa largeur " + M("x") + " (en cm)." + fig,
parts: [{ label: "Écris le périmètre du rectangle en fonction de " + M("x") + ".", pts: 1 }, { label: "Écris son aire en fonction de " + M("x") + ".", pts: 1 },
{ label: "Calcule le périmètre et l'aire pour " + M("x = " + N(x1)) + " cm, puis pour " + M("x = " + x2) + " cm.", pts: 2 },
{ label: w.n + " affirme : « Si la largeur double, l'aire double aussi. » Vérifie avec " + M("x = 2") + " et " + M("x = 4") + ".", pts: 1 }],
sol: ul([M("x + " + k + "x + x + " + k + "x") + ", qu'on peut écrire " + M(2 * (k + 1) + "x") + " (cm).", M(k + "x \\cdot x = " + k + "x^2") + " (cm²).",
M("x = " + N(x1)) + " : périmètre " + Q(2 * (k + 1) * x1, "cm") + ", aire " + M(k + " \\cdot " + N(x1) + "^2 = " + N(r6(k * x1 * x1))) + " cm² ; " + M("x = " + x2) + " : " + Q(2 * (k + 1) * x2, "cm") + " et " + Q(k * x2 * x2, "cm^2") + ".",
"Pour " + M("x = 2") + " : aire " + Q(4 * k, "cm^2") + " ; pour " + M("x = 4") + " : " + Q(16 * k, "cm^2") + ", 4 fois plus. " + w.n + " a tort (c'est le périmètre qui double)."]),
chk: [[k * 16 === 4 * (4 * k), "×4"]], vals: [2 * (k + 1) * x1, r6(k * x1 * x1), 2 * (k + 1) * x2, k * x2 * x2] }); },

() => { const a = pk([2.5, 1.5, 3.5, 4.5]), b = R.int(3, 8), c = pk([1.2, 0.8, 2, 0.5]), k = pk([2, 3, 5]), m = pk([3, 4]), x1 = pk([2.5, 1.5, 4]);
const V = r6(a * b * c), A2 = r6(2 * (a * b + b * c + a * c)), Vx = r6(m * x1 * (x1 + k));
return X({ id: "valnum", lv: 2, titre: "Le pavé droit",
q: "Pour un pavé droit de dimensions " + M("a") + ", " + M("b") + " et " + M("c") + ", le volume vaut " + M("V = a \\cdot b \\cdot c") + " et l'aire totale " + M("A = 2(ab + bc + ac)") + ".",
parts: [{ label: "Calcule le volume d'un pavé de " + Q(a, "cm") + " sur " + Q(b, "cm") + " sur " + Q(c, "cm") + ".", pts: 1 }, { label: "Calcule son aire totale.", pts: 2 },
{ label: "Un autre pavé mesure " + M("x") + ", " + M("x + " + k) + " et " + M(m) + " (en cm). Écris son volume en fonction de " + M("x") + ".", pts: 1 },
{ label: "Calcule ce volume pour " + M("x = " + N(x1)) + ".", pts: 1 }],
sol: ul([M(N(a) + " \\cdot " + b + " \\cdot " + N(c) + " = " + N(V)) + " cm³.", M("A = 2(" + N(r6(a * b)) + " + " + N(r6(b * c)) + " + " + N(r6(a * c)) + ") = 2 \\cdot " + N(r6(a * b + b * c + a * c)) + " = " + N(A2)) + " cm² (on calcule d'abord la parenthèse).",
M("V = x \\cdot (x + " + k + ") \\cdot " + m) + ", qu'on écrit " + M(m + "x(x + " + k + ")") + " (cm³) : la parenthèse est indispensable.",
M(m + " \\cdot " + N(x1) + " \\cdot (" + N(x1) + " + " + k + ") = " + m + " \\cdot " + N(x1) + " \\cdot " + N(x1 + k) + " = " + N(Vx)) + " cm³."]),
chk: [[V > 0 && A2 > 0, "positifs"]], vals: [V, A2, Vx] }); },

() => { const C1 = sh([15, 25, 35, 10]).slice(0, 2), Cs = pk([30, 40, 45]), ok = R.rand() < 0.5, Fs = (9 * Cs) / 5 + 32, claim = ok ? Cs : Cs + 5, w = who(), F = (t) => (9 * t) / 5 + 32;
return X({ id: "valnum", lv: 3, titre: "Degrés Fahrenheit",
q: "Aux États-Unis, on mesure la température en degrés Fahrenheit (°F). Pour passer des degrés Celsius aux degrés Fahrenheit, on utilise la formule " + M("F = \\frac{9 \\cdot C}{5} + 32") + ". Daniel Gabriel Fahrenheit a créé son échelle en 1724.",
parts: [{ label: "Calcule " + M("F") + " pour " + M("C = " + C1[0]) + ", " + M("C = " + C1[1]) + " et " + M("C = 37") + " (température du corps).", pts: 3 },
{ label: "Il fait " + Fs + " °F à Phoenix. " + w.n + " dit qu'il fait " + claim + " °C. Vérifie avec la formule.", pts: 1 },
{ label: "Pour " + M("C = 20") + ", Noé calcule d'abord " + M("20 : 5 = 4") + ", puis " + M("9 \\cdot 4 + 32") + ". Trouve-t-il le bon résultat ? Et Léa, qui calcule " + M("9 \\cdot (20 + 32) : 5") + " ?", pts: 2 },
{ label: "Quelle donnée de l'énoncé ne sert à rien ?", pts: 1 }],
sol: ul([C1.map((t) => M("\\frac{9 \\cdot " + t + "}{5} + 32 = " + N(F(t)))).join(" ; ") + " ; " + M("\\frac{9 \\cdot 37}{5} + 32 = " + N(F(37))) + " °F.",
M("\\frac{9 \\cdot " + claim + "}{5} + 32 = " + N(F(claim))) + (ok ? " : " + w.n + " a raison." : " et non " + Fs + " : " + w.n + " se trompe (il fait " + Cs + " °C)."),
"Noé : " + M("9 \\cdot 4 + 32 = 68") + ", juste (" + M("\\frac{9 \\cdot 20}{5} = 9 \\cdot \\frac{20}{5}") + "). Léa : " + M("9 \\cdot 52 : 5 = " + N((9 * 52) / 5)) + ", faux : elle ajoute 32 avant de diviser.",
"L'année 1724."]),
chk: [[F(Cs) === Fs && Number.isInteger(Fs), "Phoenix"], [F(20) === 68, "Noé"]], vals: [F(C1[0]), F(C1[1]), F(37), Fs] }); },

() => { const k = pk([6, 10, 12, 15]), n0 = pk([8, 9, 14, 25]), w = who();
return X({ id: "litelab", lv: 2, titre: "Les boîtes",
q: "Denis range des objets dans trois boîtes. La première contient " + M("n") + " objets, la deuxième en contient " + k + " de plus que la première, et la troisième contient le double de la première.",
parts: [{ label: "Écris, en fonction de " + M("n") + ", le nombre d'objets de chaque boîte.", pts: 2 }, { label: "Écris le nombre total d'objets en fonction de " + M("n") + ".", pts: 1 },
{ label: "La première boîte contient " + n0 + " objets. Combien y a-t-il d'objets en tout ?", pts: 1 },
{ label: w.n + " a écrit le total ainsi : " + M("n + " + k + " \\cdot 2n") + ". Explique son erreur.", pts: 1 }],
sol: ul([M("n") + " ; " + M("n + " + k) + " ; " + M("2 \\cdot n = 2n") + ".", M("n + (n + " + k + ") + 2n") + ", qu'on peut écrire " + M("4n + " + k) + ".", M(n0 + " + " + (n0 + k) + " + " + 2 * n0 + " = " + (4 * n0 + k)) + " objets.",
w.n + " a oublié la deuxième boîte (" + M("n + " + k) + ") et a multiplié " + k + " par " + M("2n") + " : il faut additionner les trois boîtes."]),
chk: [[4 * n0 + k === n0 + n0 + k + 2 * n0, "total"]], vals: [4 * n0 + k, n0 + k, 2 * n0] }); },
];
const RAISONL9 = [

() => { const pool = [
() => { const k = pk([3, 5, 7]), v = pk([2.5, 1.5]); return [M(k + "x") + " pour " + M("x = " + N(v)), M(k + N(v)), "On a collé " + k + " et " + N(v) + " : " + M(k + "x") + " veut dire " + M(k + " \\cdot x") + ".", M(k + " \\cdot " + N(v) + " = " + N(k * v))]; },
() => { const k = pk([2, 3, 5]), v = pk([3, 4, 6]); return [M(k + "x^2") + " pour " + M("x = " + v), M("(" + k + " \\cdot " + v + ")^2 = " + (k * v) ** 2), "Le carré ne porte que sur " + M("x") + ".", M(k + " \\cdot " + v + "^2 = " + k + " \\cdot " + v * v + " = " + k * v * v)]; },
() => { const a = pk([2, 4, 6]), k = pk([3, 5]), v = pk([3, 7]); return [M(a + " + " + k + "x") + " pour " + M("x = " + v), M("(" + a + " + " + k + ") \\cdot " + v + " = " + (a + k) * v), "La multiplication passe avant l'addition.", M(a + " + " + k + " \\cdot " + v + " = " + (a + k * v))]; },
() => { const v = pk([28, 35, 56]); return [M("x : 7 + 3") + " pour " + M("x = " + v), M(v + " : (7 + 3) = " + N(v / 10)), "La division passe avant l'addition.", M(v + " : 7 + 3 = " + (v / 7 + 3))]; },
() => { const a = pk([3, 4, 6]), b = pk([5, 7, 8]); return [M("ab") + " pour " + M("a = " + a) + " et " + M("b = " + b), M(String(a) + String(b)), M("ab") + " est un produit, pas un nombre à deux chiffres.", M(a + " \\cdot " + b + " = " + a * b)]; },
]; const L = sh(pool).slice(0, 3).map((f) => f()), w = who();
return X({ id: "valnum", lv: 1, titre: "Trouve l'erreur",
q: w.n + " a calculé la valeur de trois expressions. Chaque calcul est faux." + tab(["", "expression", "calcul de " + w.n], L.map((l, i) => [String.fromCharCode(65 + i), l[0], l[1]])),
parts: [{ label: "Explique l'erreur de chaque calcul.", pts: 2 }, { label: "Fais les trois calculs correctement.", pts: 2 }],
sol: ul([L.map((l, i) => String.fromCharCode(65 + i) + " : " + l[2]).join(" "), L.map((l, i) => String.fromCharCode(65 + i) + " : " + l[3]).join(" ; ") + "."]),
chk: [[L.length === 3, "3"]], vals: [] }); },

() => VF({ id: "litelab", titre: "Vrai ou faux ? Justifie" }, [
() => [M("a + a + a = a^3") + "", false, M("a + a + a = 3 \\cdot a = 3a") + " ; " + M("a^3 = a \\cdot a \\cdot a") + ". Pour " + M("a = 2") + " : 6 et 8."],
() => [M("3 + x \\cdot 2") + " peut s'écrire " + M("3 + 2x") + "", true, "On peut changer l'ordre d'un produit et supprimer le signe « · » devant une lettre."],
() => [M("x \\cdot x = 2x") + "", false, M("x \\cdot x = x^2") + " ; pour " + M("x = 3") + " : 9 et 6."],
() => { const q = pk([3, 4, 5]); return [M("(n + " + q + ") \\cdot 2") + " et " + M("n + " + q + " \\cdot 2") + " donnent toujours le même résultat »", false, "Pour " + M("n = 1") + " : " + M(2 * (1 + q)) + " et " + M(1 + 2 * q) + ". Dans la première, on ajoute d'abord " + q + "."]; },
() => ["Le nombre entier qui suit " + M("n") + " s'écrit " + M("n + 1"), true, "On ajoute 1 : après 7 vient 8."],
() => [M("x^2") + " est toujours plus grand que " + M("x") + "", false, "Pour " + M("x = 0{,}5") + " : " + M("0{,}5^2 = 0{,}25") + ", plus petit que " + M("0{,}5") + "."],
() => [M("5 \\cdot a \\cdot 2") + " peut s'écrire " + M("10a") + "", true, M("5 \\cdot 2 = 10") + " : on peut changer l'ordre des facteurs."],
]),

() => { const xs = [pk([1.5, 2.5]), 2, pk([3, 5])], E = [["2x", (v) => 2 * v], ["x^2", (v) => v * v], ["x + x", (v) => v + v], ["x \\cdot x", (v) => v * v]];
return X({ id: "valnum", lv: 2, titre: "Égales ?",
q: "On remplace " + M("x") + " par " + xs.map((v) => M(N(v))).join(", ") + " dans les expressions " + E.map((e) => M(e[0])).join(", ") + ".",
parts: [{ label: "Complète un tableau avec les douze résultats.", pts: 2 }, { label: "Quelles expressions donnent toujours le même résultat ? Explique.", pts: 2 },
{ label: "Pour " + M("x = 2") + ", " + M("2x") + " et " + M("x^2") + " valent tous deux 4. Sont-elles pour autant égales pour tous les nombres ?", pts: 1 }],
sol: ul([E.map((e) => M(e[0]) + " : " + xs.map((v) => M(N(r6(e[1](v))))).join(" ; ")).join(". ") + ".", M("2x") + " et " + M("x + x") + " (deux fois le même nombre) ; " + M("x^2") + " et " + M("x \\cdot x") + " (le nombre multiplié par lui-même).", "Non : pour " + M("x = " + xs[2]) + ", " + M("2x = " + 2 * xs[2]) + " mais " + M("x^2 = " + xs[2] * xs[2]) + ". Un seul contre-exemple suffit."]),
chk: [[xs[2] * xs[2] !== 2 * xs[2], "contre-exemple"]], vals: [2 * xs[0], 4, 2 * xs[2], xs[2] * xs[2]] }); },

() => { const a = pk([2.5, 1.5, 0.5]), b = pk([4, 6, 8]), E = [["a \\cdot (b + 3)", "produit", a * (b + 3)], ["a \\cdot b + 3", "somme", a * b + 3], ["(a + b) \\cdot (a + 3)", "produit", (a + b) * (a + 3)], ["a + b \\cdot 3", "somme", a + b * 3]], L = sh(E);
return X({ id: "valnum", lv: 1, titre: "Somme ou produit ?",
q: "On considère les expressions " + L.map((e, i) => "(" + (i + 1) + ") " + M(e[0])).join(" ; ") + ".",
parts: [{ label: "Pour chacune, dis si c'est une somme ou un produit (la dernière opération effectuée).", pts: 2 }, { label: "Calcule chacune pour " + M("a = " + N(a)) + " et " + M("b = " + b) + ".", pts: 2 }],
sol: ul([L.map((e, i) => "(" + (i + 1) + ") " + e[1]).join(", ") + ".", L.map((e, i) => "(" + (i + 1) + ") " + M(N(r6(e[2])))).join(" ; ") + "."]),
chk: [[L.length === 4, "4"]], vals: E.map((e) => r6(e[2])) }); },
];

RICH.litt9 = { ids: ["litelab", "valnum"], label: "Calcul littéral (9e)", ex: EXL9, raison: RAISONL9, minutes: 45, grades: [9] };

})();

