
(function (S) {
const { pk, nz, r6, den, c1v, fT, fS, par, sg, tp, mT, mS, lin, dT, dS, kx, cT, piT, RND, rd, QN, QR, QPi, QX, GX, GPi, TX, TR, P, QP2, GP2, TP2, PAIR2, chk, NEW } = S;



const VQ = "En tournant autour de l'axe des abscisses, ";
const VR = {
1: [
() => { const m = pk([1, 2, 3, 0.5]), h = pk([2, 3, 6]), c = (m * m * h ** 3) / 3;
return QPi(VQ + "le graphe de " + M("f(x) = " + (m === 1 ? "x" : fT(m) + "x")) + " entre " + M("x = 0") + " et " + M("x = " + h) + " engendre un cône. Calcule son volume (valeur exacte, avec " + M("\\pi") + ").", c,
M("V = \\pi\\int_0^{" + h + "} " + (m === 1 ? "" : fT(m * m)) + "x^2\\,dx = \\pi \\cdot " + fT(m * m) + " \\cdot \\frac{" + h ** 3 + "}{3} = " + piT(c)) + ".",
{ ctx: "cone", guide: [GX(M("f(x)^2") + " ?", mS(m * m, 2), M(mT(m * m, 2)) + "."), GS(M("\\int_0^{" + h + "} f(x)^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume " + M("V = \\pi \\int f^2") + " ?", c, M(piT(c)) + ".")],
traps: [TR(c, "N'oublie pas le facteur π : V = π∫f(x)² dx."), TR((Math.PI * m * h * h) / 2, "On intègre f(x)², pas f(x)."), TR(3 * c * Math.PI, "Primitive de x² : x³/3.")] }); },
() => { const k = pk([1, 2, 3, 4]), a = pk([2, 3, 4, 5]), c = (k * a * a) / 2;
return QPi(VQ + "le graphe de " + M("f(x) = \\sqrt{" + kx(k) + "}") + " entre " + M("x = 0") + " et " + M("x = " + a) + " engendre un solide (un paraboloïde). Calcule son volume (valeur exacte).", c,
M("V = \\pi\\int_0^{" + a + "} " + kx(k) + "\\,dx = \\pi \\cdot \\frac{" + k * a * a + "}{2} = " + piT(c)) + ".",
{ ctx: "paraboloide", guide: [GX(M("f(x)^2") + " ?", mS(k, 1), M(kx(k)) + "."), GS(M("\\int_0^{" + a + "} f(x)^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")],
traps: [TR(c, "N'oublie pas le facteur π."), TR(Math.PI * k * a, "Intègre kx : primitive kx²/2."), TR(Math.PI * (2 / 3) * Math.sqrt(k) * a ** 1.5, "On intègre f(x)², pas f(x).")] }); },
() => { if (R.rand() < 0.5) { const r = pk([2, 3, 4, 5]), h = pk([3, 4, 6, 10]), c = r * r * h;
return QPi(VQ + "le graphe de la fonction constante " + M("f(x) = " + r) + " entre " + M("x = 0") + " et " + M("x = " + h) + " engendre un cylindre. Calcule son volume avec une intégrale (valeur exacte).", c,
M("V = \\pi\\int_0^{" + h + "} " + r * r + "\\,dx = " + piT(c)) + " (on retrouve " + M("\\pi r^2 h") + ").",
{ ctx: "cylindre", guide: [GS(M("f(x)^2") + " ?", r * r, M(r * r) + "."), GPi("Volume ?", c, M(piT(c)) + ".")], traps: [TR(Math.PI * r * h, "On intègre f(x)² = " + r * r + ", pas f(x)."), TR(c, "N'oublie pas π."), TR(2 * Math.PI * r * h, "C'est l'aire latérale, pas le volume.")] }); }
const a = pk([1, 2]), b = a + pk([1, 2]), c = (b ** 3 - a ** 3) / 3;
return QPi(VQ + "le graphe de " + M("f(x) = x") + " entre " + M("x = " + a) + " et " + M("x = " + b) + " engendre un tronc de cône. Calcule son volume (valeur exacte).", c,
M("V = \\pi\\int_{" + a + "}^{" + b + "} x^2\\,dx = \\pi \\cdot \\frac{" + b ** 3 + " - " + a ** 3 + "}{3} = " + piT(c)) + ".",
{ ctx: "tronc-cone", guide: [GS(M("\\int_{" + a + "}^{" + b + "} x^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")], traps: [TR((Math.PI * (b * b - a * a)) / 2, "On intègre x², pas x."), TR(c, "N'oublie pas π."), TR((Math.PI * (b - a) ** 3) / 3, "F(" + b + ") − F(" + a + ") = (" + b + "³ − " + a + "³)/3.")] }); },
],
2: [
() => { const r = pk([2, 3, 4, 5, 6]), half = R.rand() < 0.5, c = ((half ? 2 : 4) * r ** 3) / 3, lo = half ? 0 : -r;
return QPi(VQ + "le graphe de " + M("f(x) = \\sqrt{" + r * r + " - x^2}") + " entre " + M("x = " + lo) + " et " + M("x = " + r) + " engendre " + (half ? "une demi-boule" : "une boule") + ". Calcule son volume (valeur exacte).", c,
M("V = \\pi\\int_{" + lo + "}^{" + r + "} (" + r * r + " - x^2)\\,dx = " + piT(c)) + (half ? "." : " : on retrouve " + M("\\frac{4}{3}\\pi r^3") + "."),
{ ctx: half ? "demi-boule" : "boule", guide: [GX(M("f(x)^2") + " ?", r * r + " - x^2", M(r * r + " - x^2") + "."), GS(M("\\int_{" + lo + "}^{" + r + "} f(x)^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")],
traps: [TR(4 * Math.PI * r * r, "C'est l'aire de la sphère, pas le volume."), TR(half ? (4 * Math.PI * r ** 3) / 3 : (2 * Math.PI * r ** 3) / 3, half ? "On intègre de 0 à " + r + " seulement : une demi-boule." : "On intègre de −" + r + " à " + r + " : la boule entière."), TR(c, "N'oublie pas π.")] }); },
() => { const k = pk([1, 2]), a = pk([1, 2]), c = (k * k * a ** 5) / 5;
return QPi(VQ + "le graphe de " + M("f(x) = " + mT(k, 2)) + " entre " + M("x = 0") + " et " + M("x = " + a) + " engendre un solide (une corolle). Calcule son volume (valeur exacte).", c,
M("V = \\pi\\int_0^{" + a + "} " + mT(k * k, 4) + "\\,dx = \\pi \\cdot \\frac{" + k * k * a ** 5 + "}{5} = " + piT(c)) + ".",
{ ctx: "corolle", guide: [GX(M("f(x)^2") + " ?", mS(k * k, 4), M(mT(k * k, 4)) + "."), GS(M("\\int_0^{" + a + "} f(x)^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")],
traps: [TR((Math.PI * k * a ** 3) / 3, "On intègre f(x)² = " + (k * k === 1 ? "" : k * k) + "x⁴, pas f(x)."), TR((Math.PI * k * k * a ** 5) / 4, "Primitive de x⁴ : x⁵/5."), TR(c, "N'oublie pas π.")] }); },
() => { const k = pk([1, 2, 3]), b = pk([2, 3, 4, 5]), c = k * k * (1 - 1 / b);
return QPi(VQ + "le graphe de " + M("f(x) = \\frac{" + k + "}{x}") + " entre " + M("x = 1") + " et " + M("x = " + b) + " engendre un pavillon de trompette. Calcule son volume (valeur exacte).", c,
M("V = \\pi\\int_1^{" + b + "} \\frac{" + k * k + "}{x^2}\\,dx = \\pi\\left[-\\frac{" + k * k + "}{x}\\right]_1^{" + b + "} = " + piT(c)) + ".",
{ ctx: "trompette", guide: [GX(M("f(x)^2") + " ?", k * k + "/x^2", M("\\frac{" + k * k + "}{x^2}") + "."), GS(M("\\int_1^{" + b + "} f(x)^2\\,dx") + " ?", c, M(fT(c)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")],
traps: [TR(Math.PI * k * Math.log(b), "On intègre f(x)² = " + k * k + "/x², pas f(x)."), TR(-Math.PI * c, "La primitive de 1/x² est −1/x : F(" + b + ") − F(1) > 0."), TR(c, "N'oublie pas π.")] }); },
],
3: [
() => { const a = pk([1, 2, 3]), c = (2 * a ** 5) / 15;
return QPi("Le domaine compris entre la droite " + M("y = " + kx(a)) + " et la parabole " + M("y = x^2") + " (pour " + M("0 \\leq x \\leq " + a) + ") tourne autour de l'axe des abscisses. Calcule le volume du solide obtenu (valeur exacte).", c,
"Solide creux : " + M("V = \\pi\\int_0^{" + a + "} \\left(" + (a === 1 ? "" : a * a) + "x^2 - x^4\\right) dx = \\pi\\left(" + fT(a ** 5 / 3) + " - " + fT(a ** 5 / 5) + "\\right) = " + piT(c)) + ".",
{ ctx: "anneau", guide: [GS("Volume du cône (droite) sans " + M("\\pi") + " : " + M("\\int_0^{" + a + "} " + (a === 1 ? "" : a * a) + "x^2\\,dx") + " ?", a ** 5 / 3, M(fT(a ** 5 / 3)) + "."), GS("Partie creuse (parabole) : " + M("\\int_0^{" + a + "} x^4\\,dx") + " ?", a ** 5 / 5, M(fT(a ** 5 / 5)) + "."), GPi("Volume ?", c, M(piT(c)) + ".")],
traps: [TR((Math.PI * a ** 5) / 30, "On soustrait les carrés (R² − r²), pas le carré de la différence (R − r)²."), TR(c, "N'oublie pas π."), TR((Math.PI * a ** 5) / 3, "Retire le volume creusé par la parabole.")] }); },
() => { const a = pk([2, 4, 6]), b = pk([4, 9, 16]), h = pk([10, 12, 15, 20]), I = (a * h * h) / 2 + b * h, V = Math.PI * I;
return QR("Un vase a la forme du solide obtenu en faisant tourner " + M("f(x) = \\sqrt{" + a + "x + " + b + "}") + " (en cm) autour de l'axe des abscisses, entre " + M("x = 0") + " et " + M("x = " + h) + ". Quel est son volume en cm³ (" + RND[1] + ") ?", V, 1,
M("V = \\pi\\int_0^{" + h + "} (" + a + "x + " + b + ")\\,dx = \\pi(" + nb((a * h * h) / 2) + " + " + nb(b * h) + ") = " + nb(I) + "\\pi \\approx " + nb(Math.round(V)) + tu("cm^3")) + ".",
{ ctx: "vase", guide: [GX(M("f(x)^2") + " ?", a + "x + " + b, M(a + "x + " + b) + "."), GS(M("\\int_0^{" + h + "} f(x)^2\\,dx") + " ?", I, M(nb(I)) + "."), GS("Volume (" + RND[1] + ") ?", V, M("\\approx " + nb(Math.round(V))) + " cm³.", 1)],
traps: [TR(I, "N'oublie pas le facteur π."), TR(Math.PI * Math.sqrt(a * h + b) ** 2 * h, "Le rayon change avec x : il faut intégrer, ce n'est pas un cylindre."), TR(Math.PI * (a * h * h + b * h), "Primitive de " + a + "x : " + a + "x²/2.")] }); },
() => { if (R.rand() < 0.5) { const a = pk([2, 4, 6]), c = (a * a) / 2;
return QN(VQ + "le graphe de " + M("f(x) = \\sqrt{x}") + " entre " + M("x = 0") + " et " + M("x = a") + " engendre un solide de volume " + M(piT(c)) + ". Que vaut " + M("a") + " ?", a,
M("V = \\pi\\int_0^a x\\,dx = \\frac{\\pi a^2}{2} = " + piT(c)) + " donne " + M("a^2 = " + a * a) + ", " + M("a = " + a) + ".",
{ ctx: "parametre-borne", guide: [GX("Volume en fonction de " + M("a") + ", divisé par " + M("\\pi") + " ?", "a^2/2", M("\\frac{a^2}{2}") + ".", true), GS(M("a^2") + " ?", a * a, M(a * a) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(a * a, "C'est a² : prends la racine."), TR(c, "V = πa²/2 : il reste à résoudre."), TR(r6(Math.sqrt(c)), "a²/2 = " + c + " : multiplie par 2 avant la racine.")] }); }
const m = pk([2, 3, 4]), h = 3, c = 9 * m * m;
return QN(VQ + "le graphe de " + M("f(x) = mx") + " (avec " + M("m > 0") + "), entre " + M("x = 0") + " et " + M("x = 3") + ", engendre un cône de volume " + M(piT(c)) + ". Que vaut " + M("m") + " ?", m,
M("V = \\pi\\int_0^3 m^2x^2\\,dx = 9\\pi m^2 = " + piT(c)) + " donne " + M("m^2 = " + m * m) + ", " + M("m = " + m) + ".",
{ ctx: "parametre-cone", guide: [GX("Volume en fonction de " + M("m") + ", divisé par " + M("\\pi") + " ?", "9m^2", M("9m^2") + ".", true), GS(M("m^2") + " ?", m * m, M(m * m) + "."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR(m * m, "C'est m² : prends la racine."), TR(r6(Math.sqrt(c / 3)), "∫₀³ x² dx = 9, pas 3."), TR(c / 9, "Il reste la racine carrée.")] }); },
],
};


const PCT = { 1: 68, 2: 95, 3: 99.7 }, HALF = { 1: 34, 2: 47.5, 3: 49.85 }, TAIL = { 1: 16, 2: 2.5, 3: 0.15 };
const NCTX = [["la taille (en cm) d'un élève de 4e pris au hasard", [168, 170, 172, 175], [6, 7, 8], "taille"],
["la durée de vie (en heures) d'une ampoule", [800, 900, 1200], [40, 50, 60], "ampoule"],
["la masse (en g) d'un paquet de pâtes", [500, 750], [4, 5, 6], "pates"],
["le temps de trajet (en minutes) d'une pendulaire", [30, 35, 42], [3, 4, 5], "trajet"],
["le QI d'une personne prise au hasard", [100], [15], "qi"],
["la note (sur 100) d'un candidat à un examen", [60, 62, 65], [8, 10], "examen"]];
const nPick = () => { const c = pk(NCTX); return { c, mu: pk(c[1]), s: pk(c[2]) }; };


const nIntro = (o, noParam, noRule) => "On note " + M("X") + " " + o.c[0] + (noParam ? " ; " + M("X") + " suit une loi normale. " : " ; " + M("X") + " suit une loi normale de moyenne " + M("\\mu = " + nb(o.mu)) + " et d'écart-type " + M("\\sigma = " + nb(o.s)) + ". ") + (noRule ? "" : "Utilise la règle 68-95-99,7. ");
const pc = (v) => M(nb(v) + "\\,\\%");
const kS = (k) => (k === 1 ? "un écart-type" : k + " écarts-types");
const NO = {
1: [
() => { const o = nPick(), k = pk([1, 2, 3]), a = o.mu - k * o.s, b = o.mu + k * o.s;
return QN(nIntro(o) + "Quelle est la probabilité, en %, que " + M(nb(a) + " \\le X \\le " + nb(b)) + " ?", PCT[k], M(nb(a)) + " et " + M(nb(b)) + " sont à " + kS(k) + " de la moyenne, de part et d'autre : " + M("P(\\mu - " + (k === 1 ? "" : k) + "\\sigma \\le X \\le \\mu + " + (k === 1 ? "" : k) + "\\sigma) \\approx " + nb(PCT[k]) + "\\,\\%") + ".",
{ ctx: "intervalle-centre-" + o.c[3], guide: [GS("À combien d'écarts-types de la moyenne se trouve " + M(nb(b)) + " ?", k, M("(" + nb(b) + " - " + nb(o.mu) + ") \\div " + nb(o.s) + " = " + k) + "."), GS("Probabilité de l'intervalle centré (en %) ?", PCT[k], pc(PCT[k]) + ".")],
traps: [TR(HALF[k], "C'est un seul côté : l'intervalle s'étend des deux côtés de la moyenne."), TR(100 - PCT[k], "C'est la probabilité d'être en dehors de l'intervalle."), TR(PCT[k === 3 ? 2 : k + 1], "Compte les écarts-types : " + k + " de chaque côté.")] }); },
() => { const o = nPick(), k = pk([1, 2]), up = R.rand() < 0.5, x = up ? o.mu + k * o.s : o.mu - k * o.s;
return QN(nIntro(o) + "Quelle est la probabilité, en %, que " + M("X " + (up ? "\\ge " : "\\le ") + nb(x)) + " ?", TAIL[k], M(nb(x)) + " est à " + kS(k) + " de la moyenne. Hors de l'intervalle centré : " + pc(100 - PCT[k]) + ", partagé également des deux côtés (symétrie) : " + pc(TAIL[k]) + ".",
{ ctx: "queue", guide: [GS("À combien d'écarts-types de la moyenne se trouve " + M(nb(x)) + " ?", k, M(k) + "."), GS("Probabilité d'être en dehors de l'intervalle centré, des deux côtés (en %) ?", 100 - PCT[k], pc(100 - PCT[k]) + "."), GS("D'un seul côté (en %) ?", TAIL[k], pc(TAIL[k]) + " (symétrie).")],
traps: [TR(100 - PCT[k], "Ce sont les deux côtés : par symétrie, divise par 2."), TR(PCT[k], "C'est la probabilité d'être dans l'intervalle centré."), TR(HALF[k], "C'est entre la moyenne et " + nb(x) + " ; on demande au-delà.")] }); },
() => { const o = nPick(), k = pk([1, 2, 3]), up = R.rand() < 0.5, x = up ? o.mu + k * o.s : o.mu - k * o.s;
return QN(nIntro(o) + "Quelle est la probabilité, en %, que " + M(up ? nb(o.mu) + " \\le X \\le " + nb(x) : nb(x) + " \\le X \\le " + nb(o.mu)) + " ?", HALF[k], "De la moyenne à " + kS(k) + " d'un seul côté : la moitié de " + pc(PCT[k]) + ", soit " + pc(HALF[k]) + ".",
{ ctx: "demi-intervalle", guide: [GS("À combien d'écarts-types de la moyenne se trouve " + M(nb(x)) + " ?", k, M(k) + "."), GS("Probabilité de l'intervalle centré correspondant (en %) ?", PCT[k], pc(PCT[k]) + "."), GS("La moitié (en %) ?", HALF[k], pc(HALF[k]) + ".")],
traps: [TR(PCT[k], "L'intervalle commence à la moyenne : un seul côté, divise par 2."), TR(TAIL[k], "C'est au-delà de " + nb(x) + " ; on demande entre la moyenne et " + nb(x) + "."), TR(50, "La moitié des valeurs dépasse la moyenne, mais pas toutes jusqu'à " + nb(x) + ".")] }); },
],
2: [
() => { const o = nPick(), [a, b] = pk([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), lo = o.mu - a * o.s, hi = o.mu + b * o.s, v = r6(HALF[a] + HALF[b]);
return QN(nIntro(o) + "Quelle est la probabilité, en %, que " + M(nb(lo) + " \\le X \\le " + nb(hi)) + " ?", v, "On coupe à la moyenne : " + pc(HALF[a]) + " à gauche (" + kS(a) + ") et " + pc(HALF[b]) + " à droite (" + kS(b) + "), en tout " + pc(v) + ".",
{ ctx: "intervalle-asymetrique", guide: [GS("Partie gauche, de " + M(nb(lo)) + " à la moyenne (en %) ?", HALF[a], pc(HALF[a]) + "."), GS("Partie droite, de la moyenne à " + M(nb(hi)) + " (en %) ?", HALF[b], pc(HALF[b]) + "."), GS("Total (en %) ?", v, pc(v) + ".")],
traps: [TR(PCT[Math.max(a, b)], "L'intervalle n'est pas centré : coupe-le à la moyenne."), TR(PCT[Math.min(a, b)], "L'intervalle n'est pas centré : coupe-le à la moyenne."), TR(PCT[a] + PCT[b], "Chaque côté ne compte que la moitié de l'intervalle centré.")] }); },
() => { const o = nPick(), N = pk([200, 400, 600, 800]), kd = pk([["en dehors de l'intervalle", 5, (o2) => M("X < " + nb(o2.mu - 2 * o2.s)) + " ou " + M("X > " + nb(o2.mu + 2 * o2.s))], ["au-dessus", 16, (o2) => M("X > " + nb(o2.mu + o2.s))], ["très au-dessus", 2.5, (o2) => M("X > " + nb(o2.mu + 2 * o2.s))], ["dans l'intervalle", 68, (o2) => M(nb(o2.mu - o2.s) + " \\le X \\le " + nb(o2.mu + o2.s))]]), p = kd[1], cnt = (N * p) / 100;
return chk(QN(nIntro(o) + "Sur " + M(N) + " observations indépendantes, combien de fois attend-on " + kd[2](o) + " ?", cnt, "Probabilité " + pc(p) + " (règle 68-95-99,7) ; " + M(N + " \\cdot " + nb(p / 100) + " = " + cnt) + ".",
{ ctx: "effectif", guide: [GS("Probabilité correspondante (en %) ?", p, pc(p) + "."), GS("Effectif attendu ?", cnt, M(N + " \\cdot " + nb(p / 100) + " = " + cnt) + ".")],
traps: [TR((N * (100 - p)) / 100, "C'est l'effectif de l'événement contraire."), TR(p, "Multiplie la probabilité par le nombre d'observations."), TR((N * p) / 200, "La probabilité est déjà celle de l'événement demandé : ne divise pas par 2.")] })); },
() => { const o = nPick(), k = pk([1, 2, 3]), a = o.mu - k * o.s, b = o.mu + k * o.s;
return chk(QN("On note " + M("X") + " " + o.c[0] + " ; " + M("X") + " suit une loi normale. Environ " + pc(PCT[k]) + " des valeurs se trouvent entre " + M(nb(a)) + " et " + M(nb(b)) + ", un intervalle centré sur la moyenne. Que vaut l'écart-type " + M("\\sigma") + " ?", o.s, "Moyenne au milieu : " + M("\\mu = " + nb(o.mu)) + ". " + pc(PCT[k]) + " correspond à " + M("\\mu \\pm " + (k === 1 ? "" : k) + "\\sigma") + " : " + M((k === 1 ? "" : k) + "\\sigma = " + nb(b - o.mu)) + ", " + M("\\sigma = " + nb(o.s)) + ".",
{ ctx: "trouver-sigma", guide: [GS("Moyenne " + M("\\mu") + " (milieu de l'intervalle) ?", o.mu, M(nb(o.mu)) + "."), GS("Demi-largeur de l'intervalle ?", k * o.s, M(nb(b) + " - " + nb(o.mu) + " = " + nb(k * o.s)) + "."), GS("Combien d'écarts-types dans cette demi-largeur ?", k, M(k) + "."), GS(M("\\sigma") + " ?", o.s, M(nb(o.s)) + ".")],
traps: [TR(k * o.s, "C'est " + kS(k) + " : divise par " + k + "."), TR(b - a, "C'est la largeur totale."), TR(((b - a) / 2) / (k === 2 ? 1 : 2), "Pour " + nb(PCT[k]) + " %, la demi-largeur vaut " + k + "σ.")] })); },
() => { const o = nPick(), z = pk([1.5, -1.5, 2.5, -2.5, 0.5, -0.5, 2, -2, 3]), x = o.mu + z * o.s; if (!Number.isInteger(x)) return null;
return chk(QN(nIntro(o, false, true) + "Calcule la valeur centrée réduite " + M("z = \\frac{x - \\mu}{\\sigma}") + " de " + M("x = " + nb(x)) + ". (décimal accepté)", z, M("z = \\frac{" + nb(x) + " - " + nb(o.mu) + "}{" + nb(o.s) + "} = \\frac{" + nb(x - o.mu) + "}{" + nb(o.s) + "} = " + nb(z)) + " : " + M(nb(x)) + " est à " + dS(Math.abs(z)) + " écart(s)-type(s) " + (z > 0 ? "au-dessus" : "en dessous") + " de la moyenne.",
{ ctx: "centrer-reduire", guide: [GS(M("x - \\mu") + " ?", x - o.mu, M(nb(x - o.mu)) + "."), GS(M("z") + " ?", z, M(nb(z)) + ".")],
traps: [TR(x - o.mu, "Divise encore par l'écart-type."), TR(-z, "Attention au signe : x − μ."), TR(r6(x / o.s - o.mu), "On centre d'abord (x − μ), puis on divise par σ.")] })); },
],
3: [
() => { const o = nPick(), [a, b] = pk([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), lo = o.mu - a * o.s, hi = o.mu + b * o.s, v = r6(TAIL[a] + TAIL[b]);
return QN(nIntro(o) + "Quelle est la probabilité, en %, que " + M("X \\le " + nb(lo)) + " ou " + M("X \\ge " + nb(hi)) + " ?", v, "Deux queues séparées : " + pc(TAIL[a]) + " sous " + M(nb(lo)) + " (" + kS(a) + ") et " + pc(TAIL[b]) + " au-dessus de " + M(nb(hi)) + " (" + kS(b) + "), en tout " + pc(v) + ".",
{ ctx: "union-queues", guide: [GS("Probabilité sous " + M(nb(lo)) + " (en %) ?", TAIL[a], pc(TAIL[a]) + "."), GS("Probabilité au-dessus de " + M(nb(hi)) + " (en %) ?", TAIL[b], pc(TAIL[b]) + "."), GS("Total (en %) ?", v, pc(v) + ".")],
traps: [TR(2 * TAIL[a], "Les deux bornes ne sont pas à la même distance de la moyenne."), TR(2 * TAIL[b], "Les deux bornes ne sont pas à la même distance de la moyenne."), TR(r6(HALF[a] + HALF[b]), "C'est la probabilité d'être entre les deux bornes : on demande en dehors.")] }); },
() => { const o = nPick(), k = pk([1, 2]), up = R.rand() < 0.5, x = up ? o.mu + k * o.s : o.mu - k * o.s;
return chk(QN("On note " + M("X") + " " + o.c[0] + " ; " + M("X") + " suit une loi normale d'écart-type " + M("\\sigma = " + nb(o.s)) + ". Environ " + pc(TAIL[k]) + " des valeurs sont " + (up ? "supérieures" : "inférieures") + " à " + M(nb(x)) + ". Que vaut la moyenne " + M("\\mu") + " ?", o.mu, pc(TAIL[k]) + " d'un seul côté correspond à " + kS(k) + " : " + M(nb(x) + " = \\mu " + (up ? "+" : "-") + " " + (k === 1 ? "" : k) + "\\sigma") + ", donc " + M("\\mu = " + nb(o.mu)) + ".",
{ ctx: "trouver-mu", guide: [GS("À combien d'écarts-types de la moyenne se trouve " + M(nb(x)) + " ?", k, M(k) + "."), GS("Moyenne " + M("\\mu") + " ?", o.mu, M(nb(x) + (up ? " - " : " + ") + nb(k * o.s) + " = " + nb(o.mu)) + ".")],
traps: [TR(up ? x + k * o.s : x - k * o.s, up ? "Les valeurs supérieures à " + nb(x) + " sont rares : la moyenne est en dessous." : "Les valeurs inférieures à " + nb(x) + " sont rares : la moyenne est au-dessus."), TR(up ? x - (3 - k) * o.s : x + (3 - k) * o.s, nb(TAIL[k]) + " % d'un côté correspond à " + kS(k) + ".")] })); },
() => { const o = nPick(), k = pk([1, 2, 3]), up = R.rand() < 0.5, x = up ? o.mu + k * o.s : o.mu - k * o.s;
return chk(QN(nIntro(o) + (up ? "Au-dessus de quelle valeur se trouvent les " + pc(TAIL[k]) + " des valeurs les plus grandes ?" : "En dessous de quelle valeur se trouvent les " + pc(TAIL[k]) + " des valeurs les plus petites ?"), x, pc(TAIL[k]) + " d'un seul côté : " + kS(k) + " de la moyenne, " + M(nb(o.mu) + (up ? " + " : " - ") + nb(k * o.s) + " = " + nb(x)) + ".",
{ ctx: "seuil", guide: [GS("Combien d'écarts-types correspondent à " + pc(TAIL[k]) + " d'un seul côté ?", k, M(k) + "."), GS("Seuil ?", x, M(nb(x)) + ".")],
traps: [TR(up ? o.mu - k * o.s : o.mu + k * o.s, "Les valeurs " + (up ? "les plus grandes" : "les plus petites") + " sont " + (up ? "au-dessus" : "en dessous") + " de la moyenne."), TR(up ? o.mu + (k === 1 ? 2 : 1) * o.s : o.mu - (k === 1 ? 2 : 1) * o.s, nb(TAIL[k]) + " % d'un côté correspond à " + kS(k) + ".")] })); },
() => { const o = nPick(), cs = pk([[1, 0, 16, 50, 32], [2, 0, 2.5, 50, 5], [2, 1, 2.5, 16, 15.625]]), [kn, kd, pn, pd, v] = cs, xn = o.mu + kn * o.s, xd = o.mu + kd * o.s;
return QR(nIntro(o) + "Sachant que " + M("X \\ge " + nb(xd)) + ", quelle est la probabilité, en %, que " + M("X \\ge " + nb(xn)) + " ? (" + RND[0.1] + ")", v, 0.1, M("P(X \\ge " + nb(xn) + " \\mid X \\ge " + nb(xd) + ") = \\frac{P(X \\ge " + nb(xn) + ")}{P(X \\ge " + nb(xd) + ")} = \\frac{" + nb(pn) + "}{" + nb(pd) + "}") + " ≈ " + pc(rd(v, 0.1)) + ".",
{ ctx: "conditionnelle", guide: [GS(M("P(X \\ge " + nb(xn) + ")") + " (en %) ?", pn, pc(pn) + "."), GS(M("P(X \\ge " + nb(xd) + ")") + " (en %) ?", pd, pc(pd) + "."), GS("Quotient, en % (" + RND[0.1] + ") ?", v, pc(rd(v, 0.1)) + ".", 0.1)],
traps: [TR(pn, "Sachant que… : divise par la probabilité de la condition."), TR(r6((pn * pd) / 100), "Probabilité conditionnelle : on divise, on ne multiplie pas.")] }); },
],
};


const mat = (a, b, c, d) => "\\begin{pmatrix} " + fT(a) + " & " + fT(b) + " \\\\ " + fT(c) + " & " + fT(d) + " \\end{pmatrix}";
const col = (x, y) => "\\begin{pmatrix} " + fT(x) + " \\\\ " + fT(y) + " \\end{pmatrix}";
const mm = (A, B) => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]];
const mv = (A, v) => [A[0] * v[0] + A[1] * v[1], A[2] * v[0] + A[3] * v[1]];
const dt = (A) => A[0] * A[3] - A[1] * A[2];
const mX = (A) => mat(...A);
const rnd4 = (lo = -5, hi = 5) => [nz(lo, hi), nz(lo, hi), nz(lo, hi), nz(lo, hi)];
const MA = {
1: [
() => { const A = rnd4(-6, 6), d = dt(A); if (Math.abs(d) < 2) return null;
return chk(QN("Calcule le déterminant de " + M("A = " + mX(A)) + ".", d, M("\\det A = " + par(A[0]) + " \\cdot " + par(A[3]) + " - " + par(A[1]) + " \\cdot " + par(A[2]) + " = " + (A[0] * A[3]) + " - " + par(A[1] * A[2]) + " = " + d) + ".",
{ ctx: "determinant", guide: [GS("Produit de la diagonale principale " + M("a \\cdot d") + " ?", A[0] * A[3], M(A[0] * A[3]) + "."), GS("Produit de l'autre diagonale " + M("b \\cdot c") + " ?", A[1] * A[2], M(A[1] * A[2]) + "."), GS(M("\\det A = ad - bc") + " ?", d, M(d) + ".")],
traps: [TR(A[0] * A[3] + A[1] * A[2], "On soustrait les deux produits : ad − bc."), TR(A[1] * A[2] - A[0] * A[3], "Diagonale principale moins l'autre : ad − bc."), TR(A[0] * A[1] - A[2] * A[3], "On multiplie en diagonale (a avec d, b avec c).")] })); },
() => { const A = rnd4(), B = rnd4(), al = pk([2, 3, -2]), be = pk([2, -3, 3]), r = R.int(0, 1), C = A.map((x, i) => al * x + be * B[i]), row = [C[2 * r], C[2 * r + 1]], nm = al + "A " + (be < 0 ? "- " + -be : "+ " + be) + "B";
return QP2("Avec " + M("A = " + mX(A)) + " et " + M("B = " + mX(B)) + ", donne la " + (r ? "deuxième" : "première") + " ligne de " + M(nm) + ". Réponds « a ; b ».", row, "Coefficient par coefficient : " + M(nm + " = " + mX(C)) + ".",
{ ctx: "combinaison", guide: [GS("Premier coefficient de la ligne ?", row[0], M(al + " \\cdot " + par(A[2 * r]) + " + " + par(be) + " \\cdot " + par(B[2 * r]) + " = " + row[0]) + "."), GS("Second coefficient ?", row[1], M(row[1]) + "."), GP2("Ligne ?", row, M("(" + row[0] + " \\,;\\, " + row[1] + ")") + ".")],
traps: [TP2([al * A[2 * r] + B[2 * r], al * A[2 * r + 1] + B[2 * r + 1]], "Le coefficient " + be + " multiplie aussi B."), TP2([C[2 * (1 - r)], C[2 * (1 - r) + 1]], "C'est l'autre ligne."), TP2([A[2 * r] + B[2 * r], A[2 * r + 1] + B[2 * r + 1]], "Multiplie d'abord A par " + al + " et B par " + be + ".")] }); },
() => { const A = rnd4(), v = [nz(-5, 5), nz(-5, 5)], w = mv(A, v); if (Math.abs(v[0]) === Math.abs(v[1])) return null;
return QP2("Calcule " + M(mX(A) + col(...v)) + "." + PAIR2, w, "Ligne par colonne : " + M(par(A[0]) + " \\cdot " + par(v[0]) + " + " + par(A[1]) + " \\cdot " + par(v[1]) + " = " + w[0]) + " et " + M(par(A[2]) + " \\cdot " + par(v[0]) + " + " + par(A[3]) + " \\cdot " + par(v[1]) + " = " + w[1]) + ".",
{ ctx: "matrice-vecteur", guide: [GS("Première ligne × vecteur ?", w[0], M(w[0]) + "."), GS("Seconde ligne × vecteur ?", w[1], M(w[1]) + "."), GP2("Résultat ?", w, M(col(...w)) + ".")],
traps: [TP2([A[0] * v[0] + A[2] * v[1], A[1] * v[0] + A[3] * v[1]], "On multiplie chaque ligne de la matrice par la colonne (pas les colonnes)."), TP2([A[0] * v[0], A[3] * v[1]], "Chaque ligne donne une somme de deux produits."), TP2([A[0] * v[0] + A[1] * v[0], A[2] * v[1] + A[3] * v[1]], "La première composante du vecteur va avec la première colonne.")] }); },
],
2: [
() => { const A = rnd4(-4, 4), B = rnd4(-4, 4), r = R.int(0, 1), C = mm(A, B), D = mm(B, A), row = [C[2 * r], C[2 * r + 1]]; if (row.includes(0) || (D[2 * r] === row[0] && D[2 * r + 1] === row[1])) return null;
return QP2("Avec " + M("A = " + mX(A)) + " et " + M("B = " + mX(B)) + ", donne la " + (r ? "deuxième" : "première") + " ligne du produit " + M("AB") + ". Réponds « a ; b ».", row, "Ligne " + (r + 1) + " de A par chaque colonne de B : " + M(par(A[2 * r]) + " \\cdot " + par(B[0]) + " + " + par(A[2 * r + 1]) + " \\cdot " + par(B[2]) + " = " + row[0]) + " et " + M(par(A[2 * r]) + " \\cdot " + par(B[1]) + " + " + par(A[2 * r + 1]) + " \\cdot " + par(B[3]) + " = " + row[1]) + ".",
{ ctx: "produit", guide: [GS("Ligne " + (r + 1) + " de A × colonne 1 de B ?", row[0], M(row[0]) + "."), GS("Ligne " + (r + 1) + " de A × colonne 2 de B ?", row[1], M(row[1]) + "."), GP2("Ligne de " + M("AB") + " ?", row, M("(" + row[0] + " \\,;\\, " + row[1] + ")") + ".")],
traps: [TP2([D[2 * r], D[2 * r + 1]], "C'est BA : en général AB ≠ BA."), TP2([A[2 * r] * B[2 * r], A[2 * r + 1] * B[2 * r + 1]], "Le produit matriciel ne se fait pas coefficient par coefficient : ligne × colonne."), TP2([A[2 * r] * B[0] + A[2 * r + 1] * B[1], A[2 * r] * B[2] + A[2 * r + 1] * B[3]], "Ligne de A par colonne de B (pas ligne par ligne).")] }); },
() => { const D = pk([1, -1, 2, -2, 3]), a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5); if ((D + b * c) % a) return null; const d = (D + b * c) / a; if (!d) return null; const A = [a, b, c, d], row = [r6(d / D), r6(-b / D)]; if (row.some((x) => !x || den(x) > 3)) return null;
return QP2("Donne la première ligne de l'inverse de " + M("A = " + mX(A)) + ". Réponds « a ; b » (fractions acceptées).", row, M("\\det A = " + D) + " ; " + M("A^{-1} = \\frac{1}{" + D + "}" + mat(d, -b, -c, a) + " = " + mat(row[0], row[1], r6(-c / D), r6(a / D))) + ".",
{ ctx: "inverse", guide: [GS(M("\\det A") + " ?", D, M(D) + "."), GP2("Première ligne de " + M("\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}") + " ?", [d, -b], M("(" + d + " \\,;\\, " + -b + ")") + "."), GP2("Divisée par le déterminant ?", row, M("(" + fT(row[0]) + " \\,;\\, " + fT(row[1]) + ")") + ".")],
traps: [TP2([d, -b], "Divise encore par le déterminant."), TP2([r6(a / D), r6(-b / D)], "On échange a et d (et on change le signe de b et c)."), TP2([r6(1 / a), r6(1 / b)], "L'inverse d'une matrice ne se calcule pas coefficient par coefficient.")] }); },
() => { const b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6); if ((b * c) % d) return null; const m = (b * c) / d; if (Math.abs(m) < 2) return null;
return chk(QN("Pour quelle valeur de " + M("m") + " la matrice " + M("\\begin{pmatrix} m & " + fT(b) + " \\\\ " + fT(c) + " & " + fT(d) + " \\end{pmatrix}") + " n'est-elle pas inversible ?", m, "Pas inversible quand le déterminant est nul : " + M(fT(d) + "m - " + par(b) + " \\cdot " + par(c) + " = 0") + ", " + M(fT(d) + "m = " + b * c) + ", " + M("m = " + m) + ".",
{ ctx: "non-inversible", guide: [GS(M("\\det = " + (d === 1 ? "" : d === -1 ? "-" : d) + "m - " + par(b) + " \\cdot " + par(c)) + " ; que vaut " + M(par(b) + " \\cdot " + par(c)) + " ?", b * c, M(b * c) + "."), GS(M("m") + " (déterminant nul) ?", m, M(b * c + " \\div " + par(d) + " = " + m) + ".")],
traps: [TR(-m, "Attention au signe : dm − bc = 0 donne dm = bc."), TR(b * c, "Divise encore par " + d + "."), TR(r6(d / (b * c)), "m = bc ÷ d.")] })); },
],
3: [
() => { const A = rnd4(-5, 5), D = dt(A), x0 = nz(-5, 5), y0 = nz(-5, 5); if (Math.abs(D) < 2 || x0 === y0) return null; const [e, f] = mv(A, [x0, y0]), Dx = e * A[3] - A[1] * f, Dy = A[0] * f - e * A[2];
return QP2("Résous avec les déterminants (Cramer) : " + M("\\begin{cases} " + tp([A[0], 0]) + (A[1] < 0 ? " - " : " + ") + (Math.abs(A[1]) === 1 ? "" : Math.abs(A[1])) + "y = " + e + " \\\\ " + tp([A[2], 0]) + (A[3] < 0 ? " - " : " + ") + (Math.abs(A[3]) === 1 ? "" : Math.abs(A[3])) + "y = " + f + " \\end{cases}") + "." + PAIR2, [x0, y0],
M("D = " + D) + ", " + M("D_x = " + Dx) + ", " + M("D_y = " + Dy) + " : " + M("x = \\frac{" + Dx + "}{" + D + "} = " + x0) + ", " + M("y = \\frac{" + Dy + "}{" + D + "} = " + y0) + ".",
{ ctx: "cramer", guide: [GS("Déterminant " + M("D") + " de la matrice des coefficients ?", D, M(D) + "."), GS(M("D_x") + " (colonne des x remplacée par le second membre) ?", Dx, M(Dx) + "."), GS(M("D_y") + " ?", Dy, M(Dy) + "."), GP2("Solution ?", [x0, y0], M("x = " + x0) + ", " + M("y = " + y0) + ".")],
traps: [TP2([Dx, Dy], "Divise \\(D_x\\) et \\(D_y\\) par D."), TP2([y0, x0], "\\(D_x\\) donne x, \\(D_y\\) donne y."), TP2([-x0, -y0], "Attention aux signes des déterminants.")] }); },
() => { const D = nz(-6, 6), k = pk([2, 3, -2]), t = R.int(0, 2), E = pk([2, 3, -2, 4]); if (Math.abs(D) < 2) return null; const v = [k * k * D, D * E, r6(1 / D)][t];
const q = ["On sait que " + M("\\det A = " + D) + " (matrice 2 × 2). Que vaut " + M("\\det(" + k + "A)") + " ?", "On sait que " + M("\\det A = " + D) + " et " + M("\\det B = " + E) + ". Que vaut " + M("\\det(AB)") + " ?", "On sait que " + M("\\det A = " + D) + ". Que vaut " + M("\\det(A^{-1})") + " ? (fraction acceptée)"][t];
const sol = [M("k A") + " multiplie les deux lignes par " + k + " : " + M("\\det(" + k + "A) = " + par(k) + "^2 \\cdot " + par(D) + " = " + v), M("\\det(AB) = \\det A \\cdot \\det B = " + par(D) + " \\cdot " + par(E) + " = " + v), M("\\det(A^{-1}) = \\frac{1}{\\det A} = " + fT(v))][t] + ".";
return chk(QN(q, v, sol, { ctx: ["det-multiple", "det-produit", "det-inverse"][t], guide: [GS(["Facteur " + M("k^2") + " ?", "Produit des déterminants ?", "Inverse de " + M("\\det A") + " ?"][t], [k * k, D * E, v][t], M(fT([k * k, D * E, v][t])) + "."), GS("Réponse ?", v, M(fT(v)) + ".")].slice(t ? 1 : 0),
traps: [[TR(k * D, "Chaque ligne est multipliée par " + dS(k) + " : le déterminant est multiplié par " + (k < 0 ? "(" + dS(k) + ")" : k) + "²."), TR(k + D, "On multiplie, on n'additionne pas.")], [TR(D + E, "Le déterminant d'un produit est le produit des déterminants."), TR(D, "N'oublie pas det B.")], [TR(-D, "C'est l'inverse, pas l'opposé."), TR(D, "det(A⁻¹) = 1 ÷ det A.")]][t] })); },
() => { const A = rnd4(-4, 4), C = mm(A, A), r = R.int(0, 1), row = [C[2 * r], C[2 * r + 1]]; if (row.includes(0)) return null;
return QP2("Avec " + M("A = " + mX(A)) + ", donne la " + (r ? "deuxième" : "première") + " ligne de " + M("A^2 = A \\cdot A") + ". Réponds « a ; b ».", row, M("A^2 = " + mX(C)) + " (ligne par colonne).",
{ ctx: "carre", guide: [GS("Ligne " + (r + 1) + " de A × colonne 1 de A ?", row[0], M(row[0]) + "."), GS("Ligne " + (r + 1) + " de A × colonne 2 de A ?", row[1], M(row[1]) + "."), GP2("Ligne de " + M("A^2") + " ?", row, M("(" + row[0] + " \\,;\\, " + row[1] + ")") + ".")],
traps: [TP2([A[2 * r] ** 2, A[2 * r + 1] ** 2], "On n'élève pas chaque coefficient au carré : A² = A · A, ligne × colonne."), TP2([2 * A[2 * r], 2 * A[2 * r + 1]], "A² n'est pas 2A.")] }); },
],
};


const TU = [["la rotation de 90° (sens trigonométrique) autour de l'origine", [0, -1, 1, 0], "rot90"], ["la rotation de −90° (sens horaire) autour de l'origine", [0, 1, -1, 0], "rot-90"],
["la symétrie d'axe Ox (l'axe des abscisses)", [1, 0, 0, -1], "symx"], ["la symétrie d'axe Oy (l'axe des ordonnées)", [-1, 0, 0, 1], "symy"], ["la symétrie d'axe la droite y = x", [0, 1, 1, 0], "symdiag"]];
const TL = {
1: [
() => { const A = rnd4(), P = [nz(-4, 4), nz(-4, 4)], Q = mv(A, P); if (Math.abs(P[0]) === Math.abs(P[1])) return null;
return QP2("La transformation linéaire " + M("f") + " a pour matrice " + M(mX(A)) + ". Donne l'image du point " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + "." + PAIR2, Q, M(mX(A) + col(...P) + " = " + col(...Q)) + " : " + M("f(P) = (" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".",
{ ctx: "image-point", guide: [GS("Abscisse de l'image (ligne 1 × coordonnées) ?", Q[0], M(par(A[0]) + " \\cdot " + par(P[0]) + " + " + par(A[1]) + " \\cdot " + par(P[1]) + " = " + Q[0]) + "."), GS("Ordonnée (ligne 2) ?", Q[1], M(Q[1]) + "."), GP2("Image ?", Q, M("(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".")],
traps: [TP2([A[0] * P[0] + A[2] * P[1], A[1] * P[0] + A[3] * P[1]], "Ligne de la matrice × colonne des coordonnées."), TP2([A[0] * P[0], A[3] * P[1]], "Chaque coordonnée de l'image est une somme de deux produits.")] }); },

() => { const t = pk(TU.filter((u) => u[2] !== "symx" && u[2] !== "symy")), k = R.rand() < 0.25 ? pk([2, 3, -2]) : 0, Mx = k ? [k, 0, 0, k] : t[1], P = [nz(-5, 5), nz(-5, 5)], Q = mv(Mx, P); if (Math.abs(P[0]) === Math.abs(P[1])) return null;
const nm = k ? "l'homothétie de centre O et de rapport " + k : t[0];
return QP2("Quelle est l'image du point " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + " par " + nm + " ?" + PAIR2, Q, "Matrice " + M(mX(Mx)) + " (colonnes : images de " + M("(1 \\,;\\, 0)") + " et de " + M("(0 \\,;\\, 1)") + ") : image " + M("(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".",
{ ctx: k ? "homothetie" : t[2], guide: [GP2("Image de " + M("(1 \\,;\\, 0)") + " (première colonne de la matrice) ?", [Mx[0], Mx[2]], M("(" + Mx[0] + " \\,;\\, " + Mx[2] + ")") + "."), GP2("Image de " + M("(0 \\,;\\, 1)") + " (seconde colonne) ?", [Mx[1], Mx[3]], M("(" + Mx[1] + " \\,;\\, " + Mx[3] + ")") + "."), GP2("Image de " + M("P") + " ?", Q, M("(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".")],
traps: [TP2([-Q[0], -Q[1]], "Vérifie le sens : c'est l'image par la transformation opposée (ou la symétrie centrale)."), TP2([P[1], P[0]], "Échanger les coordonnées, c'est la symétrie d'axe y = x."), TP2([-P[0], -P[1]], "C'est la symétrie centrale (rotation de 180°)."), TP2([-P[1], P[0]], "C'est la rotation de 90° dans le sens trigonométrique.")] }); },
() => { const A = rnd4(-5, 5), d = dt(A), S = pk([3, 4, 5, 6, 2.5, 7.5]); if (Math.abs(d) < 2) return null; const v = Math.abs(d) * S, fig = pk(["un triangle", "un carré", "un parallélogramme", "un logo"]);
return chk(QN(fig[0].toUpperCase() + fig.slice(1) + " d'aire " + M(nb(S)) + " unités² est transformé par l'application linéaire de matrice " + M(mX(A)) + ". Quelle est l'aire de son image ?", v, "Les aires sont multipliées par " + M("|\\det| = |" + d + "| = " + Math.abs(d)) + " : " + M(Math.abs(d) + " \\cdot " + nb(S) + " = " + nb(v)) + " unités².",
{ ctx: "aire-image", guide: [GS("Déterminant de la matrice ?", d, M(d) + "."), GS("Facteur des aires " + M("|\\det|") + " ?", Math.abs(d), M(Math.abs(d)) + "."), GS("Aire de l'image ?", v, M(nb(v)) + ".")],
traps: [TR(d * S, "Une aire est positive : on multiplie par la valeur absolue du déterminant."), TR(S * Math.abs(A[0] + A[3]), "Le facteur des aires est |det| = |ad − bc|."), TR(S / Math.abs(d), "L'aire est multipliée par |det| (pas divisée).")] })); },
],
2: [
() => { const A = rnd4(-4, 4), d = dt(A), P = [nz(-5, 5), nz(-5, 5)], Q = mv(A, P); if (Math.abs(d) < 1 || Math.abs(P[0]) === Math.abs(P[1])) return null;
return QP2("La transformation de matrice " + M(mX(A)) + " envoie le point " + M("P") + " sur " + M("Q(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ". Retrouve " + M("P") + "." + PAIR2, P, "On résout " + M(mX(A) + "\\begin{pmatrix} x \\\\ y \\end{pmatrix}" + " = " + col(...Q)) + " (ou " + M("P = A^{-1}Q") + ", " + M("\\det A = " + d) + ") : " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + ".",
{ ctx: "antecedent", guide: [GS(M("\\det A") + " ?", d, M(d) + "."), GS(M("x") + " (Cramer : " + M("\\frac{D_x}{D}") + ") ?", P[0], M(P[0]) + "."), GP2("Point " + M("P") + " ?", P, M("(" + P[0] + " \\,;\\, " + P[1] + ")") + ".")],
traps: [TP2(mv(A, Q), "C'est l'image de Q ; on cherche la préimage : P = A⁻¹Q." ), TP2([P[1], P[0]], "Attention à l'ordre : x puis y.")] }); },
() => { const A = rnd4(-3, 3), B = rnd4(-3, 3), P = [nz(-3, 3), nz(-3, 3)], Q1 = mv(A, P), Q = mv(B, Q1), W = mv(A, mv(B, P)); if (Q.includes(0) || (W[0] === Q[0] && W[1] === Q[1])) return null;
return QP2("On applique d'abord " + M("f") + " de matrice " + M(mX(A)) + ", puis " + M("g") + " de matrice " + M(mX(B)) + ". Image de " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + " par " + M("g \\circ f") + " ?" + PAIR2, Q, M("f(P) = (" + Q1[0] + " \\,;\\, " + Q1[1] + ")") + ", puis " + M("g(f(P)) = (" + Q[0] + " \\,;\\, " + Q[1] + ")") + ". (Matrice de " + M("g \\circ f") + " : " + M("BA") + ".)",
{ ctx: "composition", guide: [GP2("Image " + M("f(P)") + " ?", Q1, M("(" + Q1[0] + " \\,;\\, " + Q1[1] + ")") + "."), GP2("Puis " + M("g(f(P))") + " ?", Q, M("(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".")],
traps: [TP2(W, "L'ordre compte : d'abord f, puis g (matrice BA, pas AB)."), TP2(Q1, "C'est f(P) : applique encore g.")] }); },
() => { const c1 = [nz(-4, 4), nz(-4, 4)], c2 = [nz(-4, 4), nz(-4, 4)], A = [c1[0], c2[0], c1[1], c2[1]], P = [nz(-4, 4), nz(-4, 4)], Q = mv(A, P); if (dt(A) === 0 || Math.abs(P[0]) === Math.abs(P[1])) return null;
return QP2("Une application linéaire " + M("f") + " envoie " + M("(1 \\,;\\, 0)") + " sur " + M("(" + c1[0] + " \\,;\\, " + c1[1] + ")") + " et " + M("(0 \\,;\\, 1)") + " sur " + M("(" + c2[0] + " \\,;\\, " + c2[1] + ")") + ". Image de " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + " ?" + PAIR2, Q, "Les images sont les colonnes de la matrice " + M(mX(A)) + " : " + M("f(P) = " + par(P[0]) + col(...c1) + " + " + par(P[1]) + col(...c2) + " = " + col(...Q)) + ".",
{ ctx: "colonnes", guide: [GS("Abscisse de " + M("f(P)") + " ?", Q[0], M(par(P[0]) + " \\cdot " + par(c1[0]) + " + " + par(P[1]) + " \\cdot " + par(c2[0]) + " = " + Q[0]) + "."), GP2("Image ?", Q, M("(" + Q[0] + " \\,;\\, " + Q[1] + ")") + ".")],
traps: [TP2([P[0] * c1[0] + P[1] * c1[1], P[0] * c2[0] + P[1] * c2[1]], "Les images de (1 ; 0) et (0 ; 1) sont les colonnes (pas les lignes) de la matrice."), TP2([c1[0] + c2[0], c1[1] + c2[1]], "Multiplie chaque colonne par la coordonnée correspondante de P.")] }); },
],
3: [
() => { const th = pk([30, 45, 60, 120, 135, 150, 210, 300]), P = [nz(-4, 4), nz(-4, 4)], c = Math.cos(th / (180 / Math.PI)), s = Math.sin(th / (180 / Math.PI)), xr = P[0] * c - P[1] * s, yr = P[0] * s + P[1] * c, askX = R.rand() < 0.5, v = askX ? xr : yr; if (Math.abs(v) < 0.05) return null;
return QR("Par la rotation de centre O et d'angle " + M(th + "°") + ", quelle est " + (askX ? "l'abscisse" : "l'ordonnée") + " de l'image de " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + " ? (" + RND[0.01] + ")", v, 0.01,
"Matrice " + M("\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}") + " : " + (askX ? M("x' = x\\cos\\theta - y\\sin\\theta") : M("y' = x\\sin\\theta + y\\cos\\theta")) + " " + M("\\approx " + dT(v, 2)) + ".",
{ ctx: "rotation-angle", guide: [GS(M("\\cos " + th + "°") + " (" + RND[0.001] + ") ?", c, M(dT(c, 3)) + ".", 0.001), GS(M("\\sin " + th + "°") + " (" + RND[0.001] + ") ?", s, M(dT(s, 3)) + ".", 0.001), GS((askX ? M("x' = x\\cos\\theta - y\\sin\\theta") : M("y' = x\\sin\\theta + y\\cos\\theta")) + " (" + RND[0.01] + ") ?", v, M(dT(v, 2)) + ".", 0.01)],
traps: [TR(askX ? P[0] * c + P[1] * s : P[0] * s - P[1] * c, "Matrice de rotation : (cos θ ; −sin θ) sur la première ligne, (sin θ ; cos θ) sur la seconde."), TR(askX ? yr : xr, askX ? "C'est l'ordonnée de l'image." : "C'est l'abscisse de l'image.")] }); },
() => { const b = nz(-4, 4), c = nz(-4, 4), d = pk([2, 3, 4, -2]), k = pk([2, 3, 4, 5, -2, -3]), det = k * d - b * c, S = pk([2, 3, 4, 5]); if (det <= 1 || det === k) return null; const T = det * S;
return chk(QN("La matrice " + M("\\begin{pmatrix} k & " + fT(b) + " \\\\ " + fT(c) + " & " + fT(d) + " \\end{pmatrix}") + " a un déterminant positif. Elle transforme un carré d'aire " + M(S) + " en une figure d'aire " + M(T) + ". Que vaut " + M("k") + " ?", k, "Facteur des aires : " + M("\\det = " + T + " \\div " + S + " = " + det) + " ; " + M(fT(d) + "k - " + par(b) + " \\cdot " + par(c) + " = " + det) + ", " + M("k = " + k) + ".",
{ ctx: "aire-parametre", guide: [GS("Déterminant (rapport des aires) ?", det, M(T + " \\div " + S + " = " + det) + "."), GS(M("k") + " ?", k, M("(" + det + sg(b * c) + ") \\div " + par(d) + " = " + k) + ".")],
traps: [TR(r6((T + b * c) / d), "Le déterminant est le rapport des aires : divise d'abord " + T + " par " + S + "."), TR(r6((det - b * c) / d), "det = dk − bc : on ajoute bc avant de diviser.")] })); },
() => { const A = rnd4(-4, 4), B = rnd4(-4, 4), dA = dt(A), dB = dt(B), S = pk([2, 3, 1.5, 4]); if (Math.abs(dA) < 2 || Math.abs(dB) < 2) return null; const v = Math.abs(dA * dB) * S;
return chk(QN("Un triangle d'aire " + M(nb(S)) + " subit la transformation de matrice " + M(mX(A)) + ", puis celle de matrice " + M(mX(B)) + ". Quelle est l'aire de l'image finale ?", v, M("|\\det A| = " + Math.abs(dA)) + ", " + M("|\\det B| = " + Math.abs(dB)) + " : les aires sont multipliées par " + M(Math.abs(dA * dB)) + ", aire " + M(nb(v)) + ".",
{ ctx: "aire-composee", guide: [GS(M("\\det A") + " ?", dA, M(dA) + "."), GS(M("\\det B") + " ?", dB, M(dB) + "."), GS("Aire finale ?", v, M(Math.abs(dA * dB) + " \\cdot " + nb(S) + " = " + nb(v)) + ".")],
traps: [TR(Math.abs(dA + dB) * S, "Les facteurs des aires se multiplient (det(BA) = det B · det A)."), TR(Math.abs(dA) * S, "Applique aussi la seconde transformation."), TR(dA * dB * S, "Une aire est positive : valeur absolue.")] })); },
],
};




const vT = (v) => "(" + fT(v[0]) + " \\,;\\, " + fT(v[1]) + ")";
const sing = () => { const m = pk([-3, -2, 2, 3]), b = nz(-4, 4), a = -b * m, k = pk([-3, -2, 2, 3]); return { A: [a, b, k * a, k * b], m, k }; };
const AL = {
1: [
() => { const { A, m } = sing();
return chk(QN("La matrice " + M(mX(A)) + " n'est pas inversible. Son noyau est la droite des vecteurs " + M("\\vec v") + " tels que " + M("A\\vec v = \\vec 0") + " ; elle est engendrée par " + M("(1 \\,;\\, m)") + ". Que vaut " + M("m") + " ?", m,
"Première ligne : " + M(fT(A[0]) + " \\cdot 1 + " + par(A[1]) + " \\cdot m = 0") + ", donc " + M("m = " + m) + ". La seconde ligne est proportionnelle : elle donne la même condition.",
{ ctx: "noyau", guide: [GS("Équation donnée par la première ligne : " + M(fT(A[0]) + " + " + par(A[1]) + "m = 0") + ". " + M("m") + " = ?", m, M(m) + ".")], traps: [TR(-m, "Attention au signe : " + fT(A[0]) + " + " + par(A[1]) + "·m = 0."), TR(r6(1 / m), "Isole m : m = −" + par(A[0]) + " ÷ " + par(A[1]) + ".")] })); },
() => { const a = nz(-5, 5), c = pk([-3, -2, 2, 3]), k0 = nz(-4, 4), d = c * k0, k = r6(a * d / c); if (!Number.isInteger(k) || Math.abs(k) < 2 || Math.abs(a) < 2) return null;
return chk(QN("Pour quelle valeur de " + M("k") + " la matrice " + M("\\begin{pmatrix} " + fT(a) + " & k \\\\ " + fT(c) + " & " + fT(d) + " \\end{pmatrix}") + " a-t-elle un noyau non réduit à " + M("\\vec 0") + " (application non injective) ?", k,
"Noyau non nul ⇔ " + M("\\det = 0") + " : " + M(fT(a) + " \\cdot " + par(d) + " - " + fT(c) + "k = 0") + ", " + M("k = " + k) + ".",
{ ctx: "det-nul", guide: [GS("Le noyau n'est pas réduit à 0 exactement quand le déterminant vaut… ?", 0, "0."), GS(M("k") + " ?", k, M(fT(a * d) + " \\div " + par(c) + " = " + k) + ".")], traps: [TR(-k, "det = ad − kc : vérifie le signe."), TR(r6(c * d / a), "Le déterminant est " + fT(a) + "·" + par(d) + " − k·" + par(c) + ".")] })); },
() => { const u = [nz(-3, 3), nz(-3, 3)], v = [nz(-3, 3), nz(-3, 3)], al = nz(-4, 4), be = nz(-4, 4); if (u[0] * v[1] - u[1] * v[0] === 0 || Math.abs(al) === Math.abs(be)) return null; const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
return QP2("Dans la base " + M("\\mathcal B = (\\vec u \\,;\\, \\vec v)") + " avec " + M("\\vec u = " + vT(u)) + " et " + M("\\vec v = " + vT(v)) + ", le vecteur " + M("\\vec w") + " a pour composantes " + M(vT([al, be])) + ". Donne ses coordonnées dans la base canonique." + PAIR2, w,
M("\\vec w = " + (al === 1 ? "" : al === -1 ? "-" : fT(al)) + "\\vec u " + (be < 0 ? "- " + (be === -1 ? "" : fT(-be)) : "+ " + (be === 1 ? "" : fT(be))) + "\\vec v = " + vT(w))  + ".",
{ ctx: "composantes-vers-canonique", guide: [GP2(M(fT(al) + "\\vec u") + " ?", [al * u[0], al * u[1]], M(vT([al * u[0], al * u[1]])) + "."), GP2(M("\\vec w") + " ?", w, M(vT(w)) + ".")], traps: [TP2([al, be], "Ce sont les composantes dans la base B ; on demande les coordonnées usuelles."), TP2([al * u[0] + be * u[1], al * v[0] + be * v[1]], "Combine les vecteurs : al·u + be·v, coordonnée par coordonnée.")] }); },
],
2: [
() => { const a = nz(-4, 4), m = pk([-3, -2, 2, 3]), t = pk([-3, -2, 2, 3]), A = [a, t * a, m * a, t * m * a];
return chk(QN("L'application linéaire de matrice " + M(mX(A)) + " n'est pas inversible : son image est une droite passant par l'origine, d'équation " + M("y = mx") + ". Que vaut " + M("m") + " ?", m,
"Les deux colonnes " + M(col(A[0], A[2])) + " et " + M(col(A[1], A[3])) + " sont colinéaires : l'image est engendrée par " + M(vT([A[0], A[2]])) + ", donc " + M("m = " + fT(A[2]) + " \\div " + par(A[0]) + " = " + m) + ".",
{ ctx: "image", guide: [GP2("Un vecteur qui engendre l'image (première colonne) ?", [A[0], A[2]], M(vT([A[0], A[2]])) + "."), GS("Pente " + M("m") + " ?", m, M(m) + ".")], traps: [TR(t, "Ça, c'est le rapport entre les deux colonnes ; la pente de l'image est y ÷ x d'une colonne."), TR(r6(1 / m), "Pente = ordonnée ÷ abscisse.")] })); },
() => { const u = [nz(-3, 3), nz(-3, 3)], v = [nz(-3, 3), nz(-3, 3)], d = u[0] * v[1] - u[1] * v[0], al = nz(-4, 4), be = nz(-4, 4); if (d === 0 || Math.abs(al) === Math.abs(be)) return null; const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
return QP2("Base " + M("\\mathcal B") + " : " + M("\\vec u = " + vT(u)) + ", " + M("\\vec v = " + vT(v)) + ". Donne les composantes " + M("(\\alpha \\,;\\, \\beta)") + " de " + M("\\vec w = " + vT(w)) + " dans cette base, c'est-à-dire " + M("\\vec w = \\alpha\\vec u + \\beta\\vec v") + "." + PAIR2, [al, be],
"Système " + M(fT(u[0]) + "\\alpha " + (v[0] < 0 ? "- " + fT(-v[0]) : "+ " + fT(v[0])) + "\\beta = " + fT(w[0])) + " et " + M(fT(u[1]) + "\\alpha " + (v[1] < 0 ? "- " + fT(-v[1]) : "+ " + fT(v[1])) + "\\beta = " + fT(w[1])) + " (déterminant " + M(d) + ") : " + M("\\alpha = " + al) + ", " + M("\\beta = " + be) + ".",
{ ctx: "composantes", guide: [GS("Déterminant de " + M("(\\vec u \\,;\\, \\vec v)") + " (non nul : c'est bien une base) ?", d, M(d) + "."), GS(M("\\alpha") + " ?", al, M(al) + "."), GP2(M("(\\alpha \\,;\\, \\beta)") + " ?", [al, be], M(vT([al, be])) + ".")], traps: [TP2([be, al], "α est le coefficient de u, β celui de v."), TP2(w, "Ce sont les coordonnées usuelles de w.")] }); },
() => { const a = nz(-4, 4), m = pk([-3, -2, 2, 3]), t = pk([-3, -2, 2, 3]), A = [a, t * a, m * a, t * m * a], y = m * pk([2, 3, 4, -2, -3]), k = y / m;
return chk(QN("L'image de l'application de matrice " + M(mX(A)) + " est une droite. Pour quelle valeur de " + M("k") + " le vecteur " + M("(k \\,;\\, " + fT(y) + ")") + " appartient-il à l'image ?", k,
"L'image est la droite engendrée par " + M(vT([A[0], A[2]])) + ", d'équation " + M("y = " + m + "x") + " : " + M(fT(y) + " = " + m + "k") + ", " + M("k = " + k) + ".",
{ ctx: "image-appartient", guide: [GS("Pente de la droite image ?", m, M("y = " + m + "x") + "."), GS(M("k") + " ?", k, M(k) + ".")], traps: [TR(y * m, "Sur la droite y = mx : k = y ÷ m."), TR(-k, "Vérifie le signe.")] })); },
],
3: [
() => { const b = nz(-3, 3), m = pk([-3, -2, 2, 3]), a = -b * m, k = pk([-3, -2, 2, 3]), c = k * a, t = k * b;
return chk(QN("On considère " + M("\\begin{pmatrix} " + fT(a) + " & " + fT(b) + " \\\\ " + fT(c) + " & t \\end{pmatrix}") + ". Pour la valeur de " + M("t") + " qui rend la matrice non inversible, le noyau est engendré par " + M("(1 \\,;\\, m)") + ". Que vaut " + M("m") + " ?", m,
M("\\det = " + fT(a) + "t - " + par(b) + " \\cdot " + par(c) + " = 0") + " donne " + M("t = " + t) + ". Puis " + M(fT(a) + " + " + par(b) + "m = 0") + " : " + M("m = " + m) + ".",
{ ctx: "parametre-noyau", guide: [GS(M("t") + " (déterminant nul) ?", t, M(t) + "."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR(t, "Ça, c'est t ; on demande ensuite le noyau."), TR(-m, "Vérifie le signe : " + fT(a) + " + " + par(b) + "·m = 0.")] })); },
() => { const u = [nz(-3, 3), nz(-3, 3)], v = [nz(-3, 3), nz(-3, 3)], fu = [nz(-4, 4), nz(-4, 4)], fv = [nz(-4, 4), nz(-4, 4)], al = nz(-3, 3), be = nz(-3, 3); if (u[0] * v[1] - u[1] * v[0] === 0 || Math.abs(al) === Math.abs(be)) return null;
const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]], fw = [al * fu[0] + be * fv[0], al * fu[1] + be * fv[1]]; if (fw.includes(0)) return null;
return QP2("Une application linéaire " + M("f") + " vérifie " + M("f" + vT(u) + " = " + vT(fu)) + " et " + M("f" + vT(v) + " = " + vT(fv)) + ". Calcule " + M("f" + vT(w)) + "." + PAIR2, fw,
M(vT(w) + " = " + fT(al) + vT(u) + (be < 0 ? " - " + fT(-be) : " + " + fT(be)) + vT(v)) + " ; par linéarité " + M("f" + vT(w) + " = " + fT(al) + vT(fu) + (be < 0 ? " - " + fT(-be) : " + " + fT(be)) + vT(fv) + " = " + vT(fw)) + ".",
{ ctx: "image-par-base", guide: [GP2("Composantes de " + M(vT(w)) + " dans la base " + M("(" + vT(u) + " \\,;\\, " + vT(v) + ")") + " ?", [al, be], M(vT([al, be])) + "."), GP2("Image par linéarité ?", fw, M(vT(fw)) + ".")], traps: [TP2([al, be], "Ce sont les composantes ; applique ensuite f par linéarité."), TP2([w[0] * fu[0], w[1] * fv[1]], "On ne multiplie pas coordonnée par coordonnée : décompose d'abord w dans la base.")] }); },
() => { const u = [nz(-3, 3), nz(-3, 3)], v = [nz(-3, 3), nz(-3, 3)], p = [nz(-3, 3), nz(-3, 3)], q = [nz(-3, 3), nz(-3, 3)], al = nz(-3, 3), be = nz(-3, 3); if (u[0] * v[1] - u[1] * v[0] === 0 || p[0] * q[1] - p[1] * q[0] === 0 || Math.abs(al) === Math.abs(be)) return null;
const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]], D = p[0] * q[1] - p[1] * q[0], g = (w[0] * q[1] - w[1] * q[0]) / D, h = (p[0] * w[1] - p[1] * w[0]) / D; if (!Number.isInteger(g) || !Number.isInteger(h) || !g || !h || (g === al && h === be)) return null;
return QP2("Le vecteur " + M("\\vec w") + " a pour composantes " + M(vT([al, be])) + " dans la base " + M("(" + vT(u) + " \\,;\\, " + vT(v) + ")") + ". Quelles sont ses composantes dans la base " + M("(" + vT(p) + " \\,;\\, " + vT(q) + ")") + " ?" + PAIR2, [g, h],
"D'abord dans la base canonique : " + M("\\vec w = " + vT(w)) + ". Puis on résout " + M("\\gamma" + vT(p) + " + \\delta" + vT(q) + " = " + vT(w)) + " : " + M("(\\gamma \\,;\\, \\delta) = " + vT([g, h])) + ".",
{ ctx: "changement-base", guide: [GP2("Coordonnées de " + M("\\vec w") + " dans la base canonique ?", w, M(vT(w)) + "."), GP2("Composantes dans la nouvelle base ?", [g, h], M(vT([g, h])) + ".")], traps: [TP2(w, "Ce sont les coordonnées canoniques ; il faut encore les exprimer dans la nouvelle base."), TP2([al, be], "Ce sont les composantes dans l'ancienne base.")] }); },
],
};


const IS = {
1: [
() => { const a = pk([2, 3]), b = pk([1, 2, -1]), n = pk([2, 3]), [lo, hi] = pk([[0, 2], [1, 2], [1, 3]]), Ul = a * lo + b, Uh = a * hi + b, m = n + 1, v = (Uh ** m - Ul ** m) / (a * m);
return QN("Calcule " + M("\\int_{" + lo + "}^{" + hi + "} (" + lin(a, b) + ")^{" + n + "}\\,dx") + " avec la substitution " + M("u = " + lin(a, b)) + ".", v,
M("du = " + a + "\\,dx") + ", bornes " + M("u(" + lo + ") = " + Ul) + " et " + M("u(" + hi + ") = " + Uh) + " : " + M("\\frac{1}{" + a + "}\\int_{" + Ul + "}^{" + Uh + "} u^{" + n + "}\\,du = \\frac{1}{" + a + "}\\left[\\frac{u^{" + m + "}}{" + m + "}\\right]_{" + Ul + "}^{" + Uh + "} = " + fT(v)) + ".",
{ ctx: "affine-puissance",
guide: [GS("Nouvelle borne du bas " + M("u(" + lo + ")") + " ?", Ul, M(Ul) + "."), GS("Nouvelle borne du haut " + M("u(" + hi + ")") + " ?", Uh, M(Uh) + "."), GS(M("\\left[\\frac{u^{" + m + "}}{" + m + "}\\right]_{" + Ul + "}^{" + Uh + "}") + " ?", (Uh ** m - Ul ** m) / m, M(fT((Uh ** m - Ul ** m) / m)) + "."), GS("On divise par " + M(a) + " (car " + M("dx = \\frac{du}{" + a + "}") + ") : intégrale ?", v, M(fT(v)) + ".")],
traps: [TR((Uh ** m - Ul ** m) / m, "du = " + a + " dx : il faut diviser par " + a + "."), TR((hi ** m - lo ** m) / (a * m), "En changeant de variable, on change aussi les bornes : u va de " + Ul + " à " + Uh + "."), TR((Uh ** m - Ul ** m) / a, "Une primitive de uⁿ est uⁿ⁺¹ ÷ (n + 1).")] }); },
() => { const n = pk([2, 3]), c = n === 3 ? 2 : pk([2, 3]), b = pk([1, 2, 3]), U = c * c + b, m = n + 1, v = (U ** m - b ** m) / m;
return QN("Calcule " + M("\\int_0^{" + c + "} 2x\\left(x^2 + " + b + "\\right)^{" + n + "}\\,dx") + " avec la substitution " + M("u = x^2 + " + b) + ".", v,
M("du = 2x\\,dx") + ", bornes " + M("u(0) = " + b) + " et " + M("u(" + c + ") = " + U) + " : " + M("\\int_{" + b + "}^{" + U + "} u^{" + n + "}\\,du = \\frac{" + U + "^{" + m + "} - " + b + "^{" + m + "}}{" + m + "} = " + fT(v)) + ".",
{ ctx: "u-prime-puissance",
guide: [GX("Avec " + M("u = x^2 + " + b) + ", " + M("du = g(x)\\,dx") + ". Que vaut " + M("g(x)") + " ?", "2x", M("2x") + "."), GS("Borne du bas " + M("u(0)") + " ?", b, M(b) + "."), GS("Borne du haut " + M("u(" + c + ")") + " ?", U, M(U) + "."), GS("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(U ** m / m, "Il faut soustraire la valeur en u = " + b + "."), TR(v / 2, "2x dx est exactement du : pas de facteur 1/2."), TR((c ** m - 0) / m, "Les bornes changent : u va de " + b + " à " + U + ".")] }); },
() => { const [a, b, mm] = pk([[2, 1, 4], [3, 1, 5], [5, 1, 3], [4, 9, 4], [3, 4, 4], [2, 9, 8], [8, 1, 3], [3, 1, 8], [4, 1, 2], [6, 4, 2], [8, 9, 2]]), T = a * mm + b, s = Math.sqrt(T), r = Math.sqrt(b), W = (2 * (s ** 3 - r ** 3)) / 3, v = W / a;
return QN("Calcule " + M("\\int_0^{" + mm + "} \\sqrt{" + lin(a, b) + "}\\,dx") + " avec la substitution " + M("u = " + lin(a, b)) + ".", v,
M("du = " + a + "\\,dx") + ", " + M("u") + " va de " + M(b) + " à " + M(T) + " : " + M("\\frac{1}{" + a + "}\\left[\\frac{2}{3}u^{\\frac{3}{2}}\\right]_{" + b + "}^{" + T + "} = \\frac{2(" + s ** 3 + " - " + r ** 3 + ")}{" + 3 * a + "} = " + fT(v)) + ".",
{ ctx: "racine-affine",
guide: [GS("Borne du haut " + M("u(" + mm + ")") + " ?", T, M(T) + "."), GS(M("\\left[\\frac{2}{3}u^{\\frac{3}{2}}\\right]_{" + b + "}^{" + T + "}") + " ?", W, M("\\frac{2}{3}(" + s ** 3 + " - " + r ** 3 + ") = " + fT(W)) + "."), GS("On divise par " + M(a) + " : intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(W, "du = " + a + " dx : divise par " + a + "."), TR((2 * s ** 3) / (3 * a), "Il faut soustraire la valeur en u = " + b + "."), TR((3 * (s ** 3 - r ** 3)) / (2 * a), "Primitive de \\(u^{1/2}\\) : \\(u^{3/2} ÷ (3/2)\\), soit \\((2/3)u^{3/2}\\).")] }); },
],
2: [
() => { const c = pk([2, 3, 4]), q = pk([1, 2, 3, 5]), U = c * c + q, Rr = U / q, v = Math.log(Rr) / 2;
return QN("Calcule " + M("\\int_0^{" + c + "} \\frac{x}{x^2 + " + q + "}\\,dx") + " (valeur exacte).", v,
M("u = x^2 + " + q) + ", " + M("du = 2x\\,dx") + " : " + M("\\frac{1}{2}\\int_{" + q + "}^{" + U + "} \\frac{du}{u} = \\frac{1}{2}\\ln\\left(" + fT(Rr) + "\\right)") + ".",
{ ctx: "x-sur-quadratique", canon: "ln(" + fS(Rr) + ")/2",
guide: [GS("Avec " + M("u = x^2 + " + q) + " : borne du haut ?", U, M(U) + "."), GS(M("\\int_{" + q + "}^{" + U + "} \\frac{du}{u}") + " ?", Math.log(Rr), M("\\ln(" + U + ") - \\ln(" + q + ") = \\ln\\left(" + fT(Rr) + "\\right)") + "."), GS("Avec le facteur " + M("\\frac{1}{2}") + " (car " + M("x\\,dx = \\frac{du}{2}") + ") ?", v, M("\\frac{1}{2}\\ln\\left(" + fT(Rr) + "\\right)") + ".")],
traps: [TR(Math.log(Rr), "x dx = du ÷ 2 : il manque le facteur 1/2."), TR(Math.log(U) / 2, "Il faut soustraire ln(" + q + ")."), TR(2 * Math.log(Rr), "On divise par 2, on ne multiplie pas.")] }); },
() => { const k = pk([2, 4, 5, 7]), n = pk([2, 3, 4]); if (k % (n + 1) === 0) return null; const v = k / (n + 1);
return QN("Calcule " + M("\\int_0^{\\frac{\\pi}{2}} " + k + "\\sin^{" + n + "}(x)\\cos(x)\\,dx") + ".", v,
M("u = \\sin(x)") + ", " + M("du = \\cos(x)\\,dx") + " ; " + M("u") + " va de " + M("\\sin(0) = 0") + " à " + M("\\sin\\left(\\frac{\\pi}{2}\\right) = 1") + " : " + M("\\int_0^{1} " + k + "u^{" + n + "}\\,du = \\frac{" + k + "}{" + (n + 1) + "}") + ".",
{ ctx: "trigo",
guide: [GX("Avec " + M("u = \\sin(x)") + ", " + M("du = g(x)\\,dx") + ". Que vaut " + M("g(x)") + " ?", "cos(x)", M("\\cos(x)") + "."), GS("Borne du haut " + M("u\\left(\\frac{\\pi}{2}\\right)") + " ?", 1, M("\\sin\\left(\\frac{\\pi}{2}\\right) = 1") + "."), GS(M("\\int_0^{1} " + k + "u^{" + n + "}\\,du") + " ?", v, M(fT(v)) + ".")],
traps: [TR((k * (Math.PI / 2) ** (n + 1)) / (n + 1), "Les bornes changent : u = sin(x) va de 0 à 1, pas de 0 à π/2."), TR(k / n, "Primitive de uⁿ : uⁿ⁺¹ ÷ (n + 1)."), TR(-v, "du = cos(x) dx (pas −cos(x) dx) : le résultat est positif.")] }); },
() => { const k = pk([2, 3, 4, 5]), m = pk([1, 2, 3]), v = m * Math.log(k);
return QN("Calcule " + M("\\int_{e}^{e^{" + k + "}} \\frac{" + m + "}{x\\ln(x)}\\,dx") + " (valeur exacte).", v,
M("u = \\ln(x)") + ", " + M("du = \\frac{dx}{x}") + " ; " + M("u") + " va de " + M("\\ln(e) = 1") + " à " + M("\\ln(e^{" + k + "}) = " + k) + " : " + M("\\int_1^{" + k + "} \\frac{" + m + "}{u}\\,du = " + cT(m) + "\\ln(" + k + ")") + ".",
{ ctx: "un-sur-xlnx", canon: (m === 1 ? "" : m + "*") + "ln(" + k + ")",
guide: [GS("Avec " + M("u = \\ln(x)") + " : borne du bas " + M("u(e)") + " ?", 1, M("1") + "."), GS("Borne du haut " + M("u(e^{" + k + "})") + " ?", k, M(k) + "."), GS(M("\\int_1^{" + k + "} \\frac{" + m + "}{u}\\,du") + " ?", v, M(cT(m) + "\\ln(" + k + ")") + ".")],
traps: [TR(m * (k - 1), "La primitive de 1/u est ln(u), pas u."), TR(m * (1 - 1 / k), "La primitive de 1/u est ln(u) ; −1/u est celle de 1/u²."), TR(m * Math.log(k) - m, "ln(1) = 0 : rien à soustraire en bas.")] }); },
],
3: [
() => { const [c, q] = pk([[3, 16], [4, 9], [6, 64], [8, 36], [12, 25], [5, 144]]), U = c * c + q, s = Math.sqrt(U), r = Math.sqrt(q), v = (s ** 3 - r ** 3) / 3;
return QN("Calcule " + M("\\int_0^{" + c + "} x\\sqrt{x^2 + " + q + "}\\,dx") + ".", v,
M("u = x^2 + " + q) + ", " + M("x\\,dx = \\frac{du}{2}") + " ; " + M("u") + " va de " + M(q) + " à " + M(U) + " : " + M("\\frac{1}{2}\\left[\\frac{2}{3}u^{\\frac{3}{2}}\\right]_{" + q + "}^{" + U + "} = \\frac{" + s ** 3 + " - " + r ** 3 + "}{3} = " + fT(v)) + ".",
{ ctx: "x-racine",
guide: [GS("Borne du haut " + M("u(" + c + ")") + " ?", U, M(U) + "."), GS("Que vaut " + M("u^{\\frac{3}{2}}") + " en " + M("u = " + U) + " ?", s ** 3, M(s + "^3 = " + s ** 3) + "."), GS("Intégrale " + M("\\frac{1}{3}\\left[u^{\\frac{3}{2}}\\right]_{" + q + "}^{" + U + "}") + " ?", v, M(fT(v)) + ".")],
traps: [TR(2 * v, "x dx = du ÷ 2 : il manque le facteur 1/2."), TR(s ** 3 / 3, "Il faut soustraire la valeur en u = " + q + " : " + r + "³."), TR(((s ** 3 - r ** 3) * 3) / 4, "Primitive de √u : \\((2/3)u^{3/2}\\), pas \\((3/2)u^{3/2}\\).")] }); },
() => { const m = pk([2, 3, 5, 7]), q = pk([1, 2, 3]), Rr = (m + q) / (1 + q), v = Math.log(Rr);
return QN("Calcule " + M("\\int_0^{\\ln(" + m + ")} \\frac{e^{x}}{e^{x} + " + q + "}\\,dx") + " (valeur exacte).", v,
M("u = e^x + " + q) + ", " + M("du = e^x\\,dx") + " ; " + M("u") + " va de " + M("e^0 + " + q + " = " + (1 + q)) + " à " + M("e^{\\ln " + m + "} + " + q + " = " + (m + q)) + " : " + M("\\left[\\ln(u)\\right]_{" + (1 + q) + "}^{" + (m + q) + "} = \\ln\\left(" + fT(Rr) + "\\right)") + ".",
{ ctx: "exp-sur-exp", canon: "ln(" + fS(Rr) + ")",
guide: [GS("Avec " + M("u = e^x + " + q) + " : borne du bas ?", 1 + q, M("e^0 + " + q + " = " + (1 + q)) + "."), GS("Borne du haut ?", m + q, M(m + " + " + q + " = " + (m + q)) + "."), GS("Intégrale ?", v, M("\\ln\\left(" + fT(Rr) + "\\right)") + ".")],
traps: [TR(Math.log(m + q), "Il faut soustraire ln(" + (1 + q) + ")."), TR(Math.log((m + q) / q), "En x = 0, u = e⁰ + " + q + " = " + (1 + q) + " (e⁰ = 1, pas 0)."), TR(Math.log(m), "Les bornes changent avec u = eˣ + " + q + ".")] }); },
() => { const [c, q] = pk([[8, 36], [12, 25], [15, 64], [12, 81]]), k = pk([1, 3]), U = c * c + q, s = Math.sqrt(U), r = Math.sqrt(q), v = k * (s - r);
return QN("Calcule " + M("\\int_0^{" + c + "} \\frac{" + (k === 1 ? "" : k) + "x}{\\sqrt{x^2 + " + q + "}}\\,dx") + ".", v,
M("u = x^2 + " + q) + ", " + M("x\\,dx = \\frac{du}{2}") + " : " + M("\\frac{" + k + "}{2}\\int_{" + q + "}^{" + U + "} u^{-\\frac{1}{2}}\\,du = " + cT(k) + "\\left[\\sqrt{u}\\right]_{" + q + "}^{" + U + "} = " + (k === 1 ? "" : k) + "(" + s + " - " + r + ") = " + v) + ".",
{ ctx: "x-sur-racine",
guide: [GS("Borne du haut " + M("u(" + c + ")") + " ?", U, M(U) + "."), GS("Une primitive de " + M("\\frac{1}{2\\sqrt{u}}") + " est " + M("\\sqrt{u}") + ". Que vaut " + M("\\left[\\sqrt{u}\\right]_{" + q + "}^{" + U + "}") + " ?", s - r, M(s + " - " + r + " = " + (s - r)) + "."), GS("Intégrale ?", v, M(v) + ".")],
traps: [TR(2 * v, "x dx = du ÷ 2 : on divise par 2."), TR(k * s, "Il faut soustraire √" + q + " = " + r + "."), TR(v / 2, "Primitive de \\(u^{−1/2}\\) : 2√u ; avec le 1/2 de du, il reste √u.")] }); },
],
};






const SDC = [["le temps de trajet (en minutes) de", "élèves", "temps (min)", [5, 10], [5, 10, 15]], ["la masse (en g) de", "pommes", "masse (g)", [10, 20], [100, 120, 140]], ["la taille (en cm) de", "plants de tournesol", "taille (cm)", [20, 25], [100, 125, 150]], ["la durée (en minutes) de", "appels téléphoniques", "durée (min)", [2, 4], [0, 2, 4]]];
const sdClasses = () => { const c0 = pk(SDC), w = pk(c0[3]), a0 = pk(c0[4]), ns = [R.int(2, 9), R.int(5, 14), R.int(4, 12), R.int(1, 7)], c = c0;
const lo = ns.map((_, i) => a0 + i * w), ce = lo.map((a) => a + w / 2), N = ns.reduce((s, x) => s + x, 0), S = ce.reduce((s, x, i) => s + x * ns[i], 0), m = S / N;
const S2 = ce.reduce((s, x, i) => s + ns[i] * (x - m) ** 2, 0), sd = Math.sqrt(S2 / N);

const tab = "<br>" + M("\\begin{array}{c|c} \\text{" + c[2] + "} & \\text{effectif} \\\\ \\hline " + lo.map((a, i) => "[" + a + " \\,;\\, " + (a + w) + "[ & " + ns[i]).join(" \\\\ ") + " \\end{array}") + "<br>";
return { w, lo, ce, ns, N, S, m, sd, c, tab }; };
const SD = {
1: [
() => { const o = sdClasses(), v = o.m;
return chk(QR("On a relevé " + o.c[0] + " " + o.N + " " + o.c[1] + " : " + o.tab + " Calcule la moyenne de la série (avec les centres des classes, " + RND[0.01] + ").", v, 0.01,
"Centres : " + M(o.ce.map(nb).join(" ; ")) + ". " + M("\\bar x = \\frac{" + o.ce.map((x, i) => nb(x) + " \\cdot " + o.ns[i]).join(" + ") + "}{" + o.N + "} = \\frac{" + nb(o.S) + "}{" + o.N + "} \\approx " + dT(v, 2)) + ".",
{ ctx: "moyenne-classes", guide: [GS("Somme des produits centre × effectif ?", o.S, M(nb(o.S)) + "."), GS("Effectif total ?", o.N, M(o.N) + "."), GS("Moyenne (" + RND[0.01] + ") ?", v, M("\\approx " + dT(v, 2)) + ".", 0.01)],
traps: [TR(o.ce.reduce((s, x) => s + x, 0) / 4, "Chaque centre compte autant de fois que l'effectif de sa classe : moyenne pondérée."), TR(v - o.w / 2, "On prend le centre de chaque classe, pas sa borne inférieure."), TR(o.S / 4, "On divise par l'effectif total " + o.N + ", pas par le nombre de classes.")] })); },
() => { const c = pk([["Nombre de buts marqués par match", "buts", 0, 1, 3], ["Nombre de frères et sœurs des élèves d'une classe", "nombre", 0, 1, 3], ["Points obtenus à un test sur 20", "points", 6, 3, 6]]); let xs, ns, N, m, sd; do { const x0 = c[2] + R.int(0, 2); xs = [x0, x0 + R.int(1, c[3]), x0 + c[3] + R.int(1, c[4])]; ns = [R.int(1, 6), R.int(2, 8), R.int(1, 6)]; N = ns[0] + ns[1] + ns[2]; m = (xs[0] * ns[0] + xs[1] * ns[1] + xs[2] * ns[2]) / N; sd = Math.sqrt(xs.reduce((s, x, i) => s + ns[i] * (x - m) ** 2, 0) / N); } while (den(m) > 20 || den(m) === 0);
const V = sd * sd;
return chk(QR(c[0] + " : " + M("\\begin{array}{c|ccc} \\text{" + c[1] + "} & " + xs.join(" & ") + " \\\\ \\hline \\text{effectif} & " + ns.join(" & ") + " \\end{array}") + " Calcule l'écart-type " + M("\\sigma") + " de cette série (" + RND[0.01] + ").", sd, 0.01,
M("\\bar x = " + fT(m)) + " ; " + M("\\sigma^2 = \\frac{1}{" + N + "}\\sum n_i (x_i - \\bar x)^2 \\approx " + dT(V, 4)) + ", " + M("\\sigma \\approx " + dT(sd, 2)) + ".",
{ ctx: "ecart-type-" + c[1], guide: [GS("Moyenne " + M("\\bar x") + " ?", m, M(fT(m)) + "."), GS("Variance " + M("\\sigma^2") + " (" + RND[0.0001] + ") ?", V, M("\\approx " + dT(V, 4)) + ".", 0.0001), GS(M("\\sigma") + " (" + RND[0.01] + ") ?", sd, M("\\approx " + dT(sd, 2)) + ".", 0.01)],
traps: [TR(V, "C'est la variance σ² : prends la racine."), TR(Math.sqrt(V * N / (N - 1)), "Pour une série statistique, on divise par l'effectif N = " + N + " (pas N − 1)."), TR(Math.sqrt(xs.reduce((s, x) => s + (x - (xs[0] + xs[1] + xs[2]) / 3) ** 2, 0) / 3), "Chaque valeur compte autant de fois que son effectif.")] })); },
() => { const m = R.int(12, 60), s = R.int(2, 9), q = s * s + m * m, c = pk(["Une série de notes de concours", "Une série de masses (en g)", "Une série de températures (en °C)"]), ask = pk(["s", "V"]), v = ask === "s" ? s : s * s;
return chk(QN(c + " a pour moyenne " + M("\\bar x = " + m) + " ; la moyenne des carrés des valeurs vaut " + M("\\overline{x^2} = " + nb(q)) + ". Calcule " + (ask === "s" ? "son écart-type " + M("\\sigma") : "sa variance " + M("\\sigma^2")) + ".", v,
"Formule de König : " + M("\\sigma^2 = \\overline{x^2} - \\bar x^2 = " + nb(q) + " - " + nb(m * m) + " = " + s * s) + (ask === "s" ? ", donc " + M("\\sigma = " + s) : "") + ".",
{ ctx: "konig-" + ask, guide: [GS(M("\\bar x^2") + " ?", m * m, M(nb(m * m)) + "."), GS(M("\\sigma^2 = \\overline{x^2} - \\bar x^2") + " ?", s * s, M(s * s) + ".")].concat(ask === "s" ? [GS(M("\\sigma") + " ?", s, M(s) + ".")] : []),
traps: [TR(ask === "s" ? s * s : s, ask === "s" ? "C'est la variance : prends la racine." : "C'est l'écart-type ; on demande la variance."), TR(Math.sqrt(q) - m, "On soustrait les carrés : σ² = moyenne des carrés − carré de la moyenne."), TR(q - m, "Il faut le carré de la moyenne : " + m + "² = " + m * m + ".")] })); },
],
2: [
() => { const c = pk([["températures relevées à midi", "°C", "en °F", 1.8, 32, "On les convertit en degrés Fahrenheit : F = 1,8 C + 32."], ["salaires mensuels d'un atelier", "CHF", "en CHF", 1.02, 150, "Chaque salaire est augmenté de 2 %, puis d'une prime de 150 CHF."], ["résultats sur 50 points d'un test", "points", "sur l'échelle de 1 à 6", 0.1, 1, "On les convertit en notes de 1 à 6 : n = 0,1 · p + 1."]]);
const m = c[1] === "CHF" ? R.int(45, 70) * 100 : c[1] === "°C" ? R.int(12, 28) : R.int(30, 45), s = c[1] === "CHF" ? R.int(3, 9) * 100 : c[1] === "°C" ? pk([2.5, 3, 3.5, 4, 4.5]) : R.int(5, 12), ask = pk(["m", "s"]);
const v = ask === "m" ? r6(c[3] * m + c[4]) : r6(Math.abs(c[3]) * s);
return chk(QN("Les " + c[0] + " ont pour moyenne " + M(nb(m)) + " " + c[1] + " et pour écart-type " + M(nb(s)) + " " + c[1] + ". " + c[5] + " " + (ask === "m" ? "Quelle est la nouvelle moyenne" : "Quel est le nouvel écart-type") + " (" + c[2] + ") ?", v,
"Pour " + M("y = ax + b") + " : " + M("\\bar y = a\\bar x + b") + " et " + M("\\sigma_y = |a|\\,\\sigma_x") + " (ajouter " + M("b") + " décale tout, sans changer la dispersion). " + (ask === "m" ? M("\\bar y = " + nb(c[3]) + " \\cdot " + nb(m) + " + " + c[4] + " = " + nb(v)) : M("\\sigma_y = " + nb(c[3]) + " \\cdot " + nb(s) + " = " + nb(v))) + ".",
{ ctx: "affine-" + ask + "-" + c[1], guide: [GS("Coefficient " + M("a") + " de la transformation ?", c[3], M(nb(c[3])) + "."), GS(ask === "m" ? "Nouvelle moyenne ?" : "Nouvel écart-type ?", v, M(nb(v)) + ".")],
traps: ask === "m" ? [TR(r6(c[3] * m), "On ajoute aussi " + c[4] + " à la moyenne."), TR(r6(m + c[4]), "On multiplie aussi par " + dS(c[3]) + ".")] : [TR(r6(c[3] * s + c[4]), "Ajouter une constante ne change pas l'écart-type."), TR(s, "Multiplier par " + dS(c[3]) + " multiplie l'écart-type."), TR(r6(c[3] * c[3] * s), "C'est la variance qui est multipliée par a² ; l'écart-type, par |a|.")] })); },
() => { let xs, ns, k, m; for (let t = 0; t < 40; t++) { const x0 = R.int(1, 5); xs = [x0, x0 + R.int(1, 3), x0 + R.int(4, 7)]; ns = [R.int(3, 12), R.int(3, 12)]; k = R.int(2, 15); const N = ns[0] + ns[1] + k; m = (xs[0] * ns[0] + xs[1] * ns[1] + xs[2] * k) / N; if ([1, 2, 4, 5, 10, 20, 25].includes(den(m)) && k !== ns[0] && k !== ns[1]) break; m = null; }
if (m === null) return null; const S12 = xs[0] * ns[0] + xs[1] * ns[1];
return chk(QN("Notes d'une classe à un quiz (nombre de bonnes réponses) : " + M("\\begin{array}{c|ccc} \\text{note} & " + xs.join(" & ") + " \\\\ \\hline \\text{effectif} & " + ns[0] + " & " + ns[1] + " & k \\end{array}") + " La moyenne vaut " + M(nb(m)) + ". Que vaut l'effectif " + M("k") + " ?", k,
M("\\frac{" + S12 + " + " + xs[2] + "k}{" + (ns[0] + ns[1]) + " + k} = " + nb(m)) + " ⟺ " + M(S12 + " + " + xs[2] + "k = " + nb(r6(m * (ns[0] + ns[1]))) + " + " + nb(m) + "k") + " ⟺ " + M(nb(r6(xs[2] - m)) + "k = " + nb(r6(m * (ns[0] + ns[1]) - S12))) + ", donc " + M("k = " + k) + ".",
{ ctx: "effectif-inconnu", guide: [GS("Somme des notes des deux premières colonnes ?", S12, M(S12) + "."), GS("Coefficient de " + M("k") + " après regroupement (" + M(xs[2] + " - " + nb(m)) + ") ?", r6(xs[2] - m), M(nb(r6(xs[2] - m))) + "."), GS(M("k") + " ?", k, M(k) + ".")],
traps: [TR(Math.round((m * (ns[0] + ns[1] + 1) - S12) / xs[2]), "L'effectif total contient aussi k : N = " + (ns[0] + ns[1]) + " + k."), TR(r6((m * (ns[0] + ns[1]) - S12) / xs[2]), "Développe m(" + (ns[0] + ns[1]) + " + k) : le terme " + dS(m) + "k passe à gauche.")] })); },
() => { let o, half, i, F; for (let t = 0; t < 30; t++) { o = sdClasses(); if (o.N % 2) continue; half = o.N / 2; F = 0; i = 0; while (F + o.ns[i] < half) { F += o.ns[i]; i++; } if (F + o.ns[i] > half && F < half) break; o = null; }
if (!o) return null; const L = o.lo[i], v = L + ((half - F) / o.ns[i]) * o.w;
return chk(QR("On a relevé " + o.c[0] + " " + o.N + " " + o.c[1] + " : " + o.tab + " Estime la médiane par interpolation linéaire dans la classe médiane (" + RND[0.01] + ").", v, 0.01,
"Effectifs cumulés : " + M(o.ns.map((_, j) => o.ns.slice(0, j + 1).reduce((s, x) => s + x, 0)).join(" ; ")) + ". La " + M(half) + "e valeur est dans " + M("[" + L + " \\,;\\, " + (L + o.w) + "[") + " ; " + M(F) + " valeurs avant. " + M("Me \\approx " + L + " + \\frac{" + half + " - " + F + "}{" + o.ns[i] + "} \\cdot " + o.w + " \\approx " + dT(v, 2)) + ".",
{ ctx: "mediane-classes", guide: [GS("Borne inférieure de la classe médiane ?", L, M(L) + "."), GS("Effectif cumulé avant cette classe ?", F, M(F) + "."), GS("Médiane (" + RND[0.01] + ") ?", v, M("\\approx " + dT(v, 2)) + ".", 0.01)],
traps: [TR(L + o.w / 2, "Le centre de la classe médiane est une première idée ; l'interpolation est plus précise."), TR(L, "Il faut avancer dans la classe proportionnellement à (N/2 − " + F + ")."), TR(o.m, "C'est la moyenne, pas la médiane.")] })); },
],
3: [
() => { const n = pk([9, 11, 14, 19, 24]), m = R.int(20, 40), s = R.int(3, 8), vv = m + pk([-1, 1]) * R.int(s + 2, 3 * s), q = s * s + m * m, m2 = (n * m + vv) / (n + 1), q2 = (n * q + vv * vv) / (n + 1), v = Math.sqrt(q2 - m2 * m2);
return chk(QR("Une série de " + n + " valeurs a pour moyenne " + M(m) + " et pour écart-type " + M(s) + ". On ajoute la valeur " + M(vv) + ". Quel est le nouvel écart-type (" + RND[0.01] + ") ?", v, 0.01,
"Moyenne des carrés : " + M("\\overline{x^2} = \\sigma^2 + \\bar x^2 = " + nb(q)) + ". Après l'ajout : " + M("\\bar x' = \\frac{" + n + " \\cdot " + m + " + " + vv + "}{" + (n + 1) + "} \\approx " + dT(m2, 4)) + ", " + M("\\overline{x^2}' = \\frac{" + n + " \\cdot " + nb(q) + " + " + nb(vv * vv) + "}{" + (n + 1) + "} \\approx " + dT(q2, 4)) + ", " + M("\\sigma' = \\sqrt{\\overline{x^2}' - \\bar x'^2} \\approx " + dT(v, 2)) + ".",
{ ctx: "ajout-valeur", guide: [GS("Moyenne des carrés de la série initiale ?", q, M(nb(q)) + "."), GS("Nouvelle moyenne (" + RND[0.0001] + ") ?", m2, M("\\approx " + dT(m2, 4)) + ".", 0.0001), GS("Nouvel écart-type (" + RND[0.01] + ") ?", v, M("\\approx " + dT(v, 2)) + ".", 0.01)],
traps: [TR(s, "La valeur ajoutée est loin de la moyenne : l'écart-type change."), TR(Math.sqrt((n * s * s + (vv - m) ** 2) / (n + 1)), "La moyenne a changé aussi : passe par la moyenne des carrés."), TR((n * s + Math.abs(vv - m)) / (n + 1), "On ne fait pas la moyenne des écarts : on regroupe les carrés.")] })); },
() => { const n1 = R.int(12, 25), n2 = R.int(12, 25), m1 = R.int(40, 55), m2 = m1 + pk([-1, 1]) * R.int(4, 12), s1 = R.int(3, 8), s2 = R.int(3, 8), N = n1 + n2, mg = (n1 * m1 + n2 * m2) / N, qg = (n1 * (s1 * s1 + m1 * m1) + n2 * (s2 * s2 + m2 * m2)) / N, v = Math.sqrt(qg - mg * mg);
return chk(QR("Deux classes passent le même test. Classe A : " + n1 + " élèves, moyenne " + M(m1) + ", écart-type " + M(s1) + ". Classe B : " + n2 + " élèves, moyenne " + M(m2) + ", écart-type " + M(s2) + ". Quel est l'écart-type de l'ensemble des " + N + " élèves (" + RND[0.01] + ") ?", v, 0.01,
M("\\bar x = \\frac{" + n1 + " \\cdot " + m1 + " + " + n2 + " \\cdot " + m2 + "}{" + N + "} \\approx " + dT(mg, 4)) + ". Moyenne des carrés : " + M("\\frac{" + n1 + "(" + s1 * s1 + " + " + m1 * m1 + ") + " + n2 + "(" + s2 * s2 + " + " + m2 * m2 + ")}{" + N + "} \\approx " + dT(qg, 4)) + ". " + M("\\sigma = \\sqrt{" + dT(qg, 4) + " - " + dT(mg, 4) + "^2} \\approx " + dT(v, 2)) + ".",
{ ctx: "deux-groupes", guide: [GS("Moyenne de l'ensemble (" + RND[0.0001] + ") ?", mg, M("\\approx " + dT(mg, 4)) + ".", 0.0001), GS("Moyenne des carrés de l'ensemble (" + RND[0.0001] + ") ?", qg, M("\\approx " + dT(qg, 4)) + ".", 0.0001), GS("Écart-type (" + RND[0.01] + ") ?", v, M("\\approx " + dT(v, 2)) + ".", 0.01)],
traps: [TR((n1 * s1 + n2 * s2) / N, "On ne fait pas la moyenne des écarts-types : l'écart entre les deux moyennes ajoute de la dispersion."), TR(Math.sqrt((n1 * s1 * s1 + n2 * s2 * s2) / N), "Il manque la dispersion entre les groupes (les moyennes " + m1 + " et " + m2 + " diffèrent)."), TR((s1 + s2) / 2, "Les effectifs et l'écart entre les moyennes comptent.")] })); },
() => { const muA = R.int(40, 60), sA = R.int(4, 8), xA = muA + pk([-1, 1]) * R.int(1, 2 * sA), muB = R.int(60, 80), sB = pk([6, 9, 10, 12, 15].filter((x) => x !== sA)), z = (xA - muA) / sA, v = muB + sB * z, nmA = pk(["Léa", "Noé", "Inès"]);
if (Math.abs(z) < 0.2) return null;


const v1 = Math.round(+(v * 10).toFixed(6)) / 10;
return chk(QR(nmA + " obtient " + M(xA) + " points à un test A (moyenne " + M(muA) + ", écart-type " + M(sA) + "). Quel score au test B (moyenne " + M(muB) + ", écart-type " + M(sB) + ") correspond à la même position par rapport aux autres candidats, c'est-à-dire à la même valeur centrée réduite (" + RND[0.1] + ") ?", v1, 0.1,
M("z = \\frac{" + xA + " - " + muA + "}{" + sA + "} = " + fT(z)) + " ; au test B : " + M(muB + " + " + fT(z) + " \\cdot " + sB + " \\approx " + dT(v, 1)) + " points.",
{ ctx: "centree-reduite", guide: [GS("Valeur centrée réduite " + M("z") + " au test A ?", z, M(fT(z)) + "."), GS("Score équivalent au test B (" + RND[0.1] + ") ?", v1, M("\\approx " + dT(v, 1)) + ".", 0.1)],
traps: [TR(xA + muB - muA, "Il faut aussi tenir compte de la dispersion : z = (x − μ) ÷ σ."), TR((muB * xA) / muA, "Ce n'est pas une proportion : on garde le même nombre d'écarts-types."), TR(z, "C'est la valeur centrée réduite z ; convertis-la en score du test B.")] })); },
],
};





const pct = (v, k = 2) => dT(r6(v * 100), k) + "\\,\\%";

const lc = (cs, vs) => { let o = ""; cs.forEach((c, i) => { c = r6(c); if (!c) return; const a = Math.abs(c), t = (vs[i] && a === 1 ? "" : fT(a)) + vs[i]; o += o === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t; }); return o || "0"; };
const sysT = (rows, vs) => M("\\begin{cases} " + rows.map((r) => lc(r.slice(0, -1), vs) + " = " + fT(r[r.length - 1])).join(" \\\\ ") + " \\end{cases}");
const v2 = (u) => "\\begin{pmatrix} " + u.map(fT).join(" \\\\ ") + " \\end{pmatrix}";
const crs = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const dt3 = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
const m3 = (R3) => "\\begin{pmatrix} " + R3.map((r) => r.map(fT).join(" & ")).join(" \\\\ ") + " \\end{pmatrix}";
const lin3 = (al, U) => U[0].map((_, k) => al.reduce((s, a, j) => s + a * U[j][k], 0));
const TRI3 = " Réponds « x ; y ; z ».";


const BAY_ARBRE = [["Il pleut un jour donné avec la probabilité", "pluie", "l'application météo annonce la pluie", "l'application annonce la pluie", "qu'il pleuve vraiment", "meteo"],
["Un message reçu est un pourriel avec la probabilité", "pourriel", "le filtre le bloque", "le filtre bloque un message", "que ce soit un pourriel", "filtre"],
["Un athlète est dopé avec la probabilité", "dopé", "le contrôle est positif", "le contrôle d'un athlète est positif", "qu'il soit dopé", "dopage"],
["Un randonneur part sur une pente dangereuse avec la probabilité", "pente dangereuse", "son détecteur sonne", "le détecteur sonne", "que la pente soit dangereuse", "avalanche"]];
const BY = {
1: [
() => { const pa = pk([0.2, 0.3, 0.4, 0.6]), q1 = pk([0.5, 0.7, 0.8, 0.9]), q2 = pk([0.1, 0.2, 0.3]), pb = r6(pa * q1 + (1 - pa) * q2), v = (pa * q1) / pb;
return QR("On sait que " + M("P(A) = " + dT(pa)) + ", " + M("P_A(B) = " + dT(q1)) + " et " + M("P(B) = " + dT(pb)) + ". Calcule " + M("P_B(A)") + " (" + RND[0.01] + ").", v, 0.01,
"Bayes : " + M("P_B(A) = \\frac{P(A) \\cdot P_A(B)}{P(B)} = \\frac{" + dT(pa) + " \\cdot " + dT(q1) + "}{" + dT(pb) + "} = \\frac{" + dT(r6(pa * q1)) + "}{" + dT(pb) + "} \\approx " + dT(rd(v, 0.01))) + ".",
{ ctx: "formule", guide: [GS(M("P(A \\cap B) = P(A) \\cdot P_A(B)") + " ?", r6(pa * q1), M(dT(r6(pa * q1))) + "."), GS(M("P_B(A) = \\frac{P(A \\cap B)}{P(B)}") + " (" + RND[0.01] + ") ?", v, M("\\approx " + dT(rd(v, 0.01))) + ".", 0.01)],
traps: [TR(q1, "C'est \\(P_A(B)\\) : on demande la condition inverse, A sachant B."), TR(r6(pa * q1), "C'est P(A ∩ B) ; divise encore par P(B)."), TR(r6(pa * pb / q1), "Bayes : \\(P(A)·P_A(B) ÷ P(B)\\).")] }); },
() => { const c = pk([["un test rapide", "Malade", "Sain", "Positif", "Négatif", "le test est positif", "que la personne soit malade", "test"],
["un filtre à pourriels", "Pourriel", "Normal", "Bloqué", "Accepté", "le message est bloqué", "que ce soit un pourriel", "pourriel"],
["un détecteur de métaux à l'entrée d'un stade", "Objet interdit", "Rien", "Sonne", "Ne sonne pas", "le détecteur sonne", "que la personne porte un objet interdit", "stade"]]);
const a = R.int(12, 45), b = R.int(2, 9), cc = R.int(15, 60), d = R.int(150, 400);
const tab = M("\\begin{array}{l|c|c} & \\text{" + c[3] + "} & \\text{" + c[4] + "} \\\\ \\hline \\text{" + c[1] + "} & " + a + " & " + b + " \\\\ \\text{" + c[2] + "} & " + cc + " & " + d + " \\end{array}"), v = a / (a + cc);
return QN("Résultats d'" + c[0] + " sur " + (a + b + cc + d) + " cas :<br>" + tab + "<br>On sait que " + c[5] + ". Quelle est la probabilité " + c[6] + " ? (fraction acceptée)", v,
"Sachant que " + c[5] + ", on se place dans la colonne " + M("\\text{" + c[3] + "}") + " : " + M(a + cc) + " cas, dont " + M(a) + " favorables : " + M("\\frac{" + a + "}{" + (a + cc) + "}" + (den(v) < a + cc ? " = " + fT(v) : "")) + ". Ce n'est pas " + M("\\frac{" + a + "}{" + (a + b) + "}") + ", la probabilité dans l'autre sens.",
{ ctx: "tableau-" + c[7], guide: [GS("Nombre de cas dans la colonne « " + c[3] + " » ?", a + cc, M(a + cc) + "."), GS("Probabilité cherchée ?", v, M(fT(v)) + ".")],
traps: [TR(a / (a + b), "C'est la probabilité dans l'autre sens (" + c[3].toLowerCase() + " sachant " + c[1].toLowerCase() + ") : on se place dans la colonne."), TR(a / (a + b + cc + d), "On sait déjà dans quelle colonne on est : divise par son total."), TR(cc / (a + cc), "Tu as compté l'autre ligne.")] }); },
() => { const c = pk(BAY_ARBRE), p = pk([0.1, 0.2, 0.25, 0.3]), q1 = pk([0.8, 0.85, 0.9, 0.95]), q2 = pk([0.05, 0.1, 0.15, 0.2]), a = r6(p * q1), b = r6((1 - p) * q2), v = a / (a + b);
return QR(c[0] + " " + M(dT(p)) + ". Dans ce cas, " + c[2] + " avec la probabilité " + M(dT(q1)) + " ; sinon, avec la probabilité " + M(dT(q2)) + ". Sachant que " + c[3] + ", quelle est la probabilité " + c[4] + " (" + RND[0.01] + ") ?", v, 0.01,
"Arbre : " + M("P(" + "\\text{" + c[1] + "} \\cap \\text{alerte}) = " + dT(p) + " \\cdot " + dT(q1) + " = " + dT(a)) + " ; fausses alertes " + M(dT(r6(1 - p)) + " \\cdot " + dT(q2) + " = " + dT(b)) + ". Bayes : " + M("\\frac{" + dT(a) + "}{" + dT(a) + " + " + dT(b) + "} \\approx " + dT(rd(v, 0.01))) + ".",
{ ctx: "arbre-" + c[5], guide: [GS("Chemin « " + c[1] + " puis alerte » ?", a, M(dT(a)) + "."), GS("Chemin « pas " + c[1] + " puis alerte » ?", b, M(dT(b)) + "."), GS("Probabilité totale de l'alerte ?", r6(a + b), M(dT(r6(a + b))) + "."), GS("Probabilité cherchée (" + RND[0.01] + ") ?", v, M("\\approx " + dT(rd(v, 0.01))) + ".", 0.01)],
traps: [TR(q1, "C'est la probabilité de l'alerte sachant « " + c[1] + " » ; on cherche l'inverse."), TR(a, "C'est P(" + c[1] + " et alerte) ; divise par la probabilité totale de l'alerte."), TR(p, "C'est la probabilité avant l'alerte : l'alerte change l'information.")] }); },
],
2: [
() => { const c = pk([["Une entreprise achète ses puces à trois fournisseurs", "Une puce", "défectueuse", "F", "elle", "ils"], ["Une usine fabrique ses pièces dans trois ateliers", "Une pièce", "défectueuse", "A", "elle", "ils"], ["Une compagnie exploite trois lignes de bus", "Un trajet", "en retard", "L", "il", "elles"]]);
const S = pk([[0.5, 0.3, 0.2], [0.4, 0.35, 0.25], [0.45, 0.4, 0.15], [0.6, 0.25, 0.15]]), dd = [pk([0.01, 0.02, 0.03]), pk([0.04, 0.05]), pk([0.06, 0.08, 0.1])], k = R.int(0, 2);
const ab = S.map((s, i) => r6(s * dd[i])), tot = r6(ab[0] + ab[1] + ab[2]), v = ab[k] / tot, nm = c[3];
return QR(c[0] + " " + M(nm + "_1, " + nm + "_2, " + nm + "_3") + " : " + c[5] + " représentent " + S.map((s) => M(pct(s, 0))).join(", ") + " de l'ensemble, avec " + dd.map((x) => M(pct(x, 0))).join(", ") + " de cas « " + c[2] + " ». " + c[1] + " est " + c[2] + " : quelle est la probabilité qu'" + c[4] + " vienne de " + M(nm + "_" + (k + 1)) + " (" + RND[0.001] + ") ?", v, 0.001,
"Probabilités totales : " + M("P(D) = " + S.map((s, i) => dT(s) + " \\cdot " + dT(dd[i])).join(" + ") + " = " + dT(tot, 5)) + ". Bayes : " + M("\\frac{" + dT(ab[k], 5) + "}{" + dT(tot, 5) + "} \\approx " + dT(rd(v, 0.001))) + ".",
{ ctx: "trois-causes-" + nm, guide: [GS("Chemin passant par " + M(nm + "_" + (k + 1)) + " ?", ab[k], M(dT(ab[k], 5)) + "."), GS("Probabilité totale " + M("P(D)") + " (trois chemins) ?", tot, M(dT(tot, 5)) + "."), GS("Probabilité cherchée (" + RND[0.001] + ") ?", v, M("\\approx " + dT(rd(v, 0.001))) + ".", 0.001)],
traps: [TR(S[k], "C'est la part de " + nm + (k + 1) + " avant de savoir qu'il y a un problème."), TR(dd[k], "C'est la probabilité d'un problème sachant " + nm + (k + 1) + " : on cherche l'inverse."), TR(ab[k], "C'est P(" + nm + (k + 1) + " ∩ D) : divise par P(D).")] }); },
() => { const p = pk([0.02, 0.05, 0.1, 0.15]), se = pk([0.8, 0.85, 0.9]), sp = pk([0.9, 0.95, 0.98]), a = r6(p * (1 - se)), b = r6((1 - p) * sp), v = (100 * a) / (a + b);
return QR("Une maladie touche " + M(pct(p, 0)) + " d'une population. Le test détecte " + M(pct(se, 0)) + " des malades et il est négatif chez " + M(pct(sp, 0)) + " des personnes saines. Le test d'une personne est négatif : quelle est la probabilité qu'elle soit quand même malade (en %, " + RND[0.01] + ") ?", v, 0.01,
"Faux négatifs : " + M(dT(p) + " \\cdot " + dT(r6(1 - se)) + " = " + dT(a, 5)) + " ; vrais négatifs : " + M(dT(r6(1 - p)) + " \\cdot " + dT(sp) + " = " + dT(b, 5)) + ". Bayes : " + M("\\frac{" + dT(a, 5) + "}{" + dT(a, 5) + " + " + dT(b, 5) + "} \\approx " + dT(rd(v, 0.01)) + "\\,\\%") + ".",
{ ctx: "faux-negatif", guide: [GS("Probabilité « malade et test négatif » ?", a, M(dT(a, 5)) + "."), GS("Probabilité « sain et test négatif » ?", b, M(dT(b, 5)) + "."), GS("Probabilité cherchée, en % (" + RND[0.01] + ") ?", v, M("\\approx " + dT(rd(v, 0.01)) + "\\,\\%") + ".", 0.01)],
traps: [TR(100 * (1 - se), "C'est la probabilité d'un test négatif sachant malade : on cherche malade sachant négatif."), TR(100 * a, "C'est P(malade ∩ négatif) : divise par P(négatif)."), TR(100 * p, "C'est la proportion de malades avant le test.")] }); },
() => { const N = 10000, p = pk([0.01, 0.02, 0.04, 0.05]), se = pk([0.9, 0.95, 0.8]), fp = pk([0.02, 0.05, 0.1]), mal = N * p, vp = r6(mal * se), fpN = r6((N - mal) * fp), v = (100 * vp) / (vp + fpN);
return QR("On teste " + M("10\\text{'}000") + " personnes ; " + M(pct(p, 0)) + " sont malades. Le test est positif chez " + M(pct(se, 0)) + " des malades et chez " + M(pct(fp, 0)) + " des personnes saines. Parmi les personnes au test positif, quel pourcentage est vraiment malade (" + RND[0.1] + ") ?", v, 0.1,
"Malades : " + M(nb(mal)) + ", dont " + M(nb(vp)) + " positifs ; saines : " + M(nb(N - mal)) + ", dont " + M(nb(fpN)) + " positifs (faux positifs). " + M("\\frac{" + nb(vp) + "}{" + nb(vp) + " + " + nb(fpN) + "} \\approx " + dT(rd(v, 0.1)) + "\\,\\%") + ".",
{ ctx: "effectifs", guide: [GS("Nombre de malades au test positif ?", vp, M(nb(vp)) + "."), GS("Nombre de personnes saines au test positif ?", fpN, M(nb(fpN)) + "."), GS("Pourcentage cherché (" + RND[0.1] + ") ?", v, M("\\approx " + dT(rd(v, 0.1)) + "\\,\\%") + ".", 0.1)],
traps: [TR(100 * se, "C'est le pourcentage de positifs chez les malades : on cherche les malades parmi les positifs."), TR((100 * vp) / N, "Divise par le nombre de positifs, pas par 10'000."), TR(100 - 100 * fp, "Ce n'est pas lié qu'au taux de faux positifs : compte les deux groupes de positifs.")] }); },
],
3: [
() => { const p = pk([0.01, 0.02, 0.05]), se = pk([0.9, 0.95, 0.99]), fp = pk([0.05, 0.1]), a = p * se * se, b = (1 - p) * fp * fp, v = a / (a + b), v1 = (p * se) / (p * se + (1 - p) * fp);
return QR("Une maladie touche " + M(pct(p, 0)) + " de la population. Un test est positif chez " + M(pct(se, 0)) + " des malades et chez " + M(pct(fp, 0)) + " des personnes saines. Une personne passe deux fois le test (résultats indépendants) : deux fois positif. Quelle est la probabilité qu'elle soit malade (" + RND[0.001] + ") ?", v, 0.001,
"Après un test positif : " + M("\\frac{" + dT(p) + " \\cdot " + dT(se) + "}{" + dT(p) + " \\cdot " + dT(se) + " + " + dT(r6(1 - p)) + " \\cdot " + dT(fp) + "} \\approx " + dT(rd(v1, 0.001))) + " ; ce nombre sert de nouvelle probabilité de départ. Directement : " + M("\\frac{" + dT(p) + " \\cdot " + dT(se) + "^2}{" + dT(p) + " \\cdot " + dT(se) + "^2 + " + dT(r6(1 - p)) + " \\cdot " + dT(fp) + "^2} \\approx " + dT(rd(v, 0.001))) + ".",
{ ctx: "deux-tests", guide: [GS("Probabilité d'être malade après un seul test positif (" + RND[0.001] + ") ?", v1, M("\\approx " + dT(rd(v1, 0.001))) + ".", 0.001), GS(M("P(M \\cap ++) = " + dT(p) + " \\cdot " + dT(se) + "^2") + " (" + RND[0.0001] + ") ?", a, M("\\approx " + dT(rd(a, 0.0001))) + ".", 0.0001), GS("Probabilité cherchée (" + RND[0.001] + ") ?", v, M("\\approx " + dT(rd(v, 0.001))) + ".", 0.001)],
traps: [TR(v1, "C'est après un seul test : le second test positif renforce encore la probabilité."), TR(se * se, "C'est P(deux positifs sachant malade) ; on cherche malade sachant deux positifs."), TR(p * se * se, "C'est P(M ∩ deux positifs) : divise par la probabilité totale de deux positifs.")] }); },
() => { const se = pk([0.8, 0.9, 0.95, 0.99]), fp = pk([0.01, 0.02, 0.05, 0.1]), v = (100 * fp) / (se + fp);
return QR("Un test est positif chez " + M(pct(se, 0)) + " des malades et chez " + M(pct(fp, 0)) + " des personnes saines. Quelle devrait être la proportion de malades dans la population (en %, " + RND[0.01] + ") pour qu'une personne au test positif ait exactement une chance sur deux d'être malade ?", v, 0.01,
"Avec " + M("p") + " la proportion de malades : " + M("P_+(M) = \\frac{1}{2}") + " quand " + M(dT(se) + "p = " + dT(fp) + "(1 - p)") + ", soit " + M("p = \\frac{" + dT(fp) + "}{" + dT(se) + " + " + dT(fp) + "} \\approx " + dT(rd(v / 100, 0.0001))) + ", environ " + M(dT(rd(v, 0.01)) + "\\,\\%") + ".",
{ ctx: "prevalence", guide: [GS("Une chance sur deux : vrais positifs = faux positifs, " + M(dT(se) + "p = " + dT(fp) + "(1 - p)") + ". Coefficient de " + M("p") + " après regroupement ?", r6(se + fp), M(dT(se) + " + " + dT(fp) + " = " + dT(r6(se + fp))) + "."), GS("Proportion en % (" + RND[0.01] + ") ?", v, M("\\approx " + dT(rd(v, 0.01)) + "\\,\\%") + ".", 0.01)],
traps: [TR(100 * fp, "Les vrais positifs (" + dS(se) + "·p) doivent égaler les faux positifs (" + dS(fp) + "·(1 − p)) : résous l'équation."), TR(50, "C'est la probabilité visée après le test, pas la proportion de malades."), TR((100 * fp) / se, "N'oublie pas le facteur (1 − p) des personnes saines.")] }); },
() => { const pa = pk([0.3, 0.4, 0.6]), q1 = pk([0.2, 0.5, 0.7]), q2 = pk([0.1, 0.3, 0.4, 0.8]), pb = r6(pa * q1 + (1 - pa) * q2), v = ((1 - pa) * q2) / pb; if (q1 === q2) return null;
return QR("On sait que " + M("P(A) = " + dT(pa)) + ", " + M("P_A(B) = " + dT(q1)) + " et " + M("P(B) = " + dT(pb)) + ". Calcule " + M("P_B(\\overline{A})") + " (" + RND[0.01] + ").", v, 0.01,
M("P(\\overline{A} \\cap B) = P(B) - P(A \\cap B) = " + dT(pb) + " - " + dT(r6(pa * q1)) + " = " + dT(r6(pb - pa * q1))) + ", puis " + M("P_B(\\overline{A}) = \\frac{" + dT(r6(pb - pa * q1)) + "}{" + dT(pb) + "} \\approx " + dT(rd(v, 0.01))) + ". (Ou : " + M("1 - P_B(A)") + ".)",
{ ctx: "inconnue", guide: [GS(M("P(A \\cap B)") + " ?", r6(pa * q1), M(dT(r6(pa * q1))) + "."), GS(M("P(\\overline{A} \\cap B) = P(B) - P(A \\cap B)") + " ?", r6(pb - pa * q1), M(dT(r6(pb - pa * q1))) + "."), GS(M("P_B(\\overline{A})") + " (" + RND[0.01] + ") ?", v, M("\\approx " + dT(rd(v, 0.01))) + ".", 0.01)],
traps: [TR(q2, "C'est \\(P_{\\bar A}(B)\\) : on cherche Ā sachant B."), TR((pa * q1) / pb, "C'est \\(P_B(A)\\) ; on demande le contraire, Ā sachant B."), TR(r6(pb - pa * q1), "C'est P(Ā ∩ B) : divise par P(B).")] }); },
],
};


const SYS_VAR = ["x", "y"], SYS_VAR3 = ["x", "y", "z"];

const sys2r = () => { const A = rnd4(-6, 6), D = dt(A), x0 = nz(-6, 6), y0 = nz(-6, 6); if (Math.abs(D) < 2 || Math.abs(x0) === Math.abs(y0)) return null; const [e, f] = mv(A, [x0, y0]); if (!e || !f) return null; return { A, D, x0, y0, e, f, Dx: e * A[3] - A[1] * f, Dy: A[0] * f - e * A[2] }; };
const sysS = (o) => sysT([[o.A[0], o.A[1], o.e], [o.A[2], o.A[3], o.f]], SYS_VAR);
const SL = {
1: [
() => { const o = sys2r(); if (!o) return null;
return chk(QN("Le système " + sysS(o) + " s'écrit " + M("A\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} " + o.e + " \\\\ " + o.f + " \\end{pmatrix}") + ". Calcule " + M("\\det A") + ".", o.D,
M("A = " + mX(o.A)) + " (coefficients de x et de y), " + M("\\det A = " + par(o.A[0]) + " \\cdot " + par(o.A[3]) + " - " + par(o.A[1]) + " \\cdot " + par(o.A[2]) + " = " + o.D) + ". Il n'est pas nul : une seule solution.",
{ ctx: "det-systeme", guide: [GP2("Première ligne de " + M("A") + " (coefficients de x et de y) ?", [o.A[0], o.A[1]], M("(" + o.A[0] + " \\,;\\, " + o.A[1] + ")") + "."), GS(M("\\det A") + " ?", o.D, M(o.D) + ".")],
traps: [TR(o.A[0] * o.e - o.A[1] * o.f, "La matrice A ne contient que les coefficients de x et de y, pas le second membre."), TR(o.A[0] * o.A[3] + o.A[1] * o.A[2], "ad − bc : on soustrait."), TR(-o.D, "Diagonale principale moins l'autre.")] })); },
() => { const o = sys2r(); if (!o) return null; const X = R.rand() < 0.5, v = X ? o.Dx : o.Dy; if (Math.abs(v) < 2) return null;
return chk(QN("Pour résoudre " + sysS(o) + " par la règle de Cramer, calcule le déterminant " + M(X ? "D_x" : "D_y") + ".", v,
M(X ? "D_x" : "D_y") + " : on remplace la colonne des " + (X ? "x" : "y") + " par le second membre. " + M((X ? "D_x = " + mat(o.e, o.A[1], o.f, o.A[3]) + " = " + par(o.e) + " \\cdot " + par(o.A[3]) + " - " + par(o.A[1]) + " \\cdot " + par(o.f) : "D_y = " + mat(o.A[0], o.e, o.A[2], o.f) + " = " + par(o.A[0]) + " \\cdot " + par(o.f) + " - " + par(o.e) + " \\cdot " + par(o.A[2])) + " = " + v) + ".",
{ ctx: X ? "determinant-Dx" : "determinant-Dy", guide: [GP2("Première ligne de la matrice de " + M(X ? "D_x" : "D_y") + " ?", X ? [o.e, o.A[1]] : [o.A[0], o.e], M(X ? "(" + o.e + " \\,;\\, " + o.A[1] + ")" : "(" + o.A[0] + " \\,;\\, " + o.e + ")") + "."), GS(M(X ? "D_x" : "D_y") + " ?", v, M(v) + ".")],
traps: [TR(o.D, "C'est le déterminant D du système ; dans " + (X ? "Dx" : "Dy") + ", le second membre remplace la colonne des " + (X ? "x" : "y") + "."), TR(X ? o.Dy : o.Dx, "Tu as remplacé l'autre colonne."), TR(-v, "Attention à l'ordre : diagonale principale moins l'autre.")] })); },
() => { const o = sys2r(); if (!o) return null; const X = R.rand() < 0.5, v = X ? o.x0 : o.y0;
return QN("Résous " + sysS(o) + " avec la règle de Cramer et donne " + M(X ? "x" : "y") + ".", v,
M("D = " + o.D) + ", " + M((X ? "D_x = " + o.Dx : "D_y = " + o.Dy)) + ", donc " + M((X ? "x = \\frac{D_x}{D}" : "y = \\frac{D_y}{D}") + " = \\frac{" + (X ? o.Dx : o.Dy) + "}{" + o.D + "} = " + v) + ".",
{ ctx: "cramer-" + (X ? "x" : "y"), guide: [GS(M("D = \\det A") + " ?", o.D, M(o.D) + "."), GS(M(X ? "D_x" : "D_y") + " ?", X ? o.Dx : o.Dy, M(X ? o.Dx : o.Dy) + "."), GS(M(X ? "x" : "y") + " ?", v, M(v) + ".")],
traps: [TR(r6(o.D / (X ? o.Dx : o.Dy)), "C'est l'inverse : " + (X ? "Dx" : "Dy") + " ÷ D."), TR(X ? o.Dx : o.Dy, "Divise encore par D = " + o.D + "."), TR(X ? o.y0 : o.x0, "C'est l'autre inconnue.")] }); },
],
2: [
() => { const D = pk([1, -1]), a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5); if ((D + b * c) % a) return null; const d = (D + b * c) / a; if (!d) return null; const A = [a, b, c, d], inv = [d / D, -b / D, -c / D, a / D], x0 = nz(-6, 6), y0 = nz(-6, 6); if (Math.abs(x0) === Math.abs(y0)) return null; const [e, f] = mv(A, [x0, y0]); if (!e || !f) return null;
return QP2("Le système " + sysT([[a, b, e], [c, d, f]], SYS_VAR) + " s'écrit " + M("AX = B") + ". Calcule " + M("A^{-1}") + ", puis " + M("X = A^{-1}B") + "." + PAIR2, [x0, y0],
M("\\det A = " + D) + ", " + M("A^{-1} = " + mX(inv)) + " et " + M("X = " + mX(inv) + col(e, f) + " = " + col(x0, y0)) + ".",
{ ctx: "inverse", guide: [GS(M("\\det A") + " ?", D, M(D) + "."), GP2("Première ligne de " + M("A^{-1}") + " ?", [inv[0], inv[1]], M("(" + fT(inv[0]) + " \\,;\\, " + fT(inv[1]) + ")") + "."), GP2(M("X = A^{-1}B") + " ?", [x0, y0], M("(" + x0 + " \\,;\\, " + y0 + ")") + ".")],
traps: [TP2(mv(A, [e, f]), "On multiplie B par l'inverse A⁻¹, pas par A."), TP2([y0, x0], "x d'abord, puis y."), TP2(mv([a, -b, -c, d], [e, f]).map((t) => t / D), "Dans l'inverse, on échange a et d (et on change le signe de b et c).")] }); },
() => { const a = nz(-5, 5), b = nz(-6, 6), c = nz(-6, 6); if ((b * c) % a) return null; const m = (b * c) / a; if (Math.abs(m) < 2) return null; const e = nz(-9, 9), f = nz(-9, 9);
return chk(QN("Pour quelle valeur de " + M("m") + " le système " + M("\\begin{cases} " + lc([a, b], SYS_VAR) + " = " + e + " \\\\ " + lc([c], ["x"]) + " + my = " + f + " \\end{cases}") + " n'a-t-il pas une solution unique ?", m,
"Pas de solution unique quand le déterminant est nul : " + M(fT(a) + "m - " + par(b) + " \\cdot " + par(c) + " = 0") + ", donc " + M("m = \\frac{" + b * c + "}{" + a + "} = " + m) + ".",
{ ctx: "parametre-m", guide: [GS("Le déterminant vaut " + M(lc([a], ["m"]) + " - " + par(b) + " \\cdot " + par(c)) + ". Que vaut " + M(par(b) + " \\cdot " + par(c)) + " ?", b * c, M(b * c) + "."), GS(M("m") + " (déterminant nul) ?", m, M(m) + ".")],
traps: [TR(-m, "a·m − b·c = 0 donne a·m = b·c : attention au signe."), TR(b * c, "Divise encore par " + a + "."), TR(r6(a / (b * c)), "m = b·c ÷ a.")] })); },
() => { const A3 = [[nz(-3, 3), R.int(-3, 3), R.int(-3, 3)], [R.int(-3, 3), nz(-3, 3), R.int(-3, 3)], [R.int(-3, 3), R.int(-3, 3), nz(-3, 3)]], d = dt3(...A3); if (Math.abs(d) < 2) return null;
const p = A3[0][0] * A3[1][1] * A3[2][2] + A3[0][1] * A3[1][2] * A3[2][0] + A3[0][2] * A3[1][0] * A3[2][1], n = A3[0][2] * A3[1][1] * A3[2][0] + A3[0][0] * A3[1][2] * A3[2][1] + A3[0][1] * A3[1][0] * A3[2][2];
return chk(QN("Calcule le déterminant de la matrice des coefficients " + M(m3(A3)) + " (règle de Sarrus ou développement selon une ligne).", d,
"Sarrus : diagonales descendantes " + M(p) + ", montantes " + M(n) + " ; " + M("\\det = " + p + " - " + par(n) + " = " + d) + ".",
{ ctx: "det3", guide: [GS("Somme des trois produits « descendants » ?", p, M(p) + "."), GS("Somme des trois produits « montants » ?", n, M(n) + "."), GS("Déterminant ?", d, M(d) + ".")],
traps: [TR(p + n, "Sarrus : descendants MOINS montants."), TR(n - p, "Descendants moins montants, pas l'inverse."), TR(A3[0][0] * A3[1][1] * A3[2][2], "Il y a six produits (trois descendants, trois montants).")] })); },
],
3: [
() => { const A3 = [[nz(-3, 3), R.int(-2, 2), R.int(-2, 2)], [R.int(-2, 2), nz(-3, 3), R.int(-2, 2)], [R.int(-2, 2), R.int(-2, 2), nz(-3, 3)]], d = dt3(...A3), s = [nz(-4, 4), nz(-4, 4), nz(-4, 4)]; if (Math.abs(d) < 2 || new Set(s.map(Math.abs)).size < 3) return null;
const B = A3.map((r) => r[0] * s[0] + r[1] * s[1] + r[2] * s[2]); if (B.some((x) => !x)) return null; const Dx = dt3(...A3.map((r, i) => [B[i], r[1], r[2]]));
return QP2("Résous le système " + sysT(A3.map((r, i) => r.concat([B[i]])), SYS_VAR3) + " (règle de Cramer ou inverse)." + TRI3, s,
M("D = " + d) + ", " + M("D_x = " + Dx) + ", donc " + M("x = \\frac{" + Dx + "}{" + d + "} = " + s[0]) + " ; de même " + M("y = " + s[1]) + " et " + M("z = " + s[2]) + ". Vérifie dans les trois équations.",
{ ctx: "cramer3", guide: [GS(M("D") + " (déterminant des coefficients) ?", d, M(d) + "."), GS(M("D_x") + " (colonne des x remplacée par le second membre) ?", Dx, M(Dx) + "."), GS(M("x") + " ?", s[0], M(s[0]) + "."), GP2("Solution ?", s, M("(" + s.join(" \\,;\\, ") + ")") + ".")],
traps: [TP2([s[0], s[2], s[1]], "Respecte l'ordre x ; y ; z."), TP2([-s[0], -s[1], -s[2]], "Vérifie les signes dans une équation.")] }); },
() => { const c = pk([["Un cinéma vend des billets adultes et des billets enfants", "billets adultes", "billets enfants", "CHF", "billets vendus", "une recette"], ["Un fleuriste compose des bouquets avec des roses et des tulipes", "roses", "tulipes", "CHF", "fleurs", "un prix total"], ["Un traiteur prépare des plateaux salés et des plateaux sucrés", "plateaux salés", "plateaux sucrés", "CHF", "plateaux", "un montant"]]);
const p1 = pk([12, 14, 15, 18]), p2 = pk([6, 7, 8, 9]), x0 = R.int(25, 90), y0 = R.int(20, 80); if (x0 === y0) return null; const N = x0 + y0, T = p1 * x0 + p2 * y0, D = p2 - p1, Dx = N * p2 - T;
return QP2(c[0] + " : " + c[1] + " à " + p1 + " " + c[3] + ", " + c[2] + " à " + p2 + " " + c[3] + ". On a " + M(N) + " " + c[4] + " pour " + c[5] + " de " + M(nb(T)) + " " + c[3] + ". Combien de " + c[1] + " et de " + c[2] + " ? Réponds « x ; y » (x : " + c[1] + ").", [x0, y0],
M("\\begin{cases} x + y = " + N + " \\\\ " + p1 + "x + " + p2 + "y = " + T + " \\end{cases}") + " ; " + M("D = " + p2 + " - " + p1 + " = " + D) + ", " + M("D_x = " + N + " \\cdot " + p2 + " - " + T + " = " + Dx) + ", " + M("x = " + x0) + " et " + M("y = " + N + " - " + x0 + " = " + y0) + ".",
{ ctx: "probleme-" + c[4].split(" ")[0], guide: [GS("Déterminant " + M("D") + " du système " + M("x + y = " + N) + ", " + M(p1 + "x + " + p2 + "y = " + T) + " ?", D, M("1 \\cdot " + p2 + " - 1 \\cdot " + p1 + " = " + D) + "."), GS(M("D_x") + " ?", Dx, M(Dx) + "."), GP2("Solution ?", [x0, y0], M("(" + x0 + " \\,;\\, " + y0 + ")") + ".")],
traps: [TP2([y0, x0], "x désigne les " + c[1] + " : vérifie l'ordre."), TP2([Math.round(T / (p1 + p2)), N - Math.round(T / (p1 + p2))], "Ce n'est pas un partage : résous le système.")] }); },
() => { const a = pk([1, 2, -1]), b = nz(-4, 4), e = nz(-7, 7), k = pk([2, 3, -2, -3]), c = k * a, m = k * b, kk = k * e;
return QP2("Système " + M("\\begin{cases} " + lc([a, b], SYS_VAR) + " = " + e + " \\\\ " + lc([c], ["x"]) + " + my = k \\end{cases}") + ". Pour quelles valeurs de " + M("m") + " et de " + M("k") + " a-t-il une infinité de solutions ? Réponds « m ; k ».", [m, kk],
"Il faut " + M("\\det = 0") + " : " + M(fT(a) + "m - " + par(b) + " \\cdot " + par(c) + " = 0") + ", " + M("m = " + m) + " ; la seconde équation est alors " + M(k) + " fois la première, donc " + M("k = " + k + " \\cdot " + par(e) + " = " + kk) + " (sinon, aucune solution).",
{ ctx: "infinite", guide: [GS(M("m") + " (déterminant nul) ?", m, M(m) + "."), GS("Par quel nombre faut-il multiplier la première équation pour obtenir les coefficients de la seconde ?", k, M(k) + "."), GP2("Réponse « m ; k » ?", [m, kk], M("(" + m + " \\,;\\, " + kk + ")") + ".")],
traps: [TP2([m, e], "Le second membre doit aussi être multiplié par " + k + "."), TP2([-m, kk], "a·m − b·c = 0 : attention au signe."), TP2([m, -kk], "k = " + k + " · (" + e + ").")] }); },
],
};


const r3 = (k = 3) => [nz(-k, k), R.int(-k, k), nz(-k, k)];
const BA = {
1: [
() => { const u = [nz(-4, 4), nz(-4, 4)], v = [nz(-4, 4), nz(-4, 4)], D = u[0] * v[1] - u[1] * v[0]; if (Math.abs(D) < 2) return null; const al = nz(-4, 4), be = nz(-4, 4); if (Math.abs(al) === 1 && Math.abs(be) === 1) return null; const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
return QP2("Les vecteurs " + M("\\vec u = " + v2(u)) + " et " + M("\\vec v = " + v2(v)) + " forment une base du plan. Donne les composantes de " + M("\\vec w = " + v2(w)) + " dans cette base, c'est-à-dire " + M("(\\alpha \\,;\\, \\beta)") + " avec " + M("\\vec w = \\alpha\\vec u + \\beta\\vec v") + ". Réponds « α ; β ».", [al, be],
M("\\alpha" + v2(u) + " + \\beta" + v2(v) + " = " + v2(w)) + " donne un système ; Cramer (" + M("D = " + D) + ") : " + M("\\alpha = " + al) + ", " + M("\\beta = " + be) + ". Vérifie : " + M(al + v2(u) + (be < 0 ? " - " + -be : " + " + be) + v2(v) + " = " + v2(w)) + ".",
{ ctx: "composantes-plan", guide: [GS("Déterminant " + M("\\det(\\vec u \\,;\\, \\vec v)") + " ?", D, M(D) + "."), GS(M("\\alpha") + " ?", al, M(al) + "."), GP2("Composantes « α ; β » ?", [al, be], M("(" + al + " \\,;\\, " + be + ")") + ".")],
traps: [TP2(w, "Ce sont les coordonnées dans la base usuelle ; dans la base (u ; v), on résout αu + βv = w."), TP2([be, al], "α va avec u, β avec v.")] }); },
() => { const a = nz(-5, 5), b = nz(-5, 5), d = nz(-6, 6); if ((a * d) % b) return null; const m = (a * d) / b; if (Math.abs(m) < 2 || Math.abs(a) === Math.abs(b)) return null;
return chk(QN("Pour quelle valeur de " + M("m") + " les vecteurs " + M("\\vec u = " + v2([a, b])) + " et " + M("\\vec v = \\begin{pmatrix} m \\\\ " + d + " \\end{pmatrix}") + " sont-ils liés (ne forment pas une base) ?", m,
"Famille liée quand " + M("\\det(\\vec u \\,;\\, \\vec v) = 0") + " : " + M(par(a) + " \\cdot " + par(d) + " - " + par(b) + "m = 0") + ", donc " + M("m = \\frac{" + a * d + "}{" + b + "} = " + m) + " : " + M("\\vec v") + " est alors un multiple de " + M("\\vec u") + ".",
{ ctx: "liee-plan", guide: [GS("Le déterminant vaut " + M(par(a) + " \\cdot " + par(d) + " - " + par(b) + "m") + ". Que vaut " + M(par(a) + " \\cdot " + par(d)) + " ?", a * d, M(a * d) + "."), GS(M("m") + " ?", m, M(m) + ".")],
traps: [TR(-m, "a·d − b·m = 0 donne m = a·d ÷ b : attention au signe."), TR(r6((b * d) / a), "Les composantes doivent être proportionnelles : m ÷ " + a + " = " + d + " ÷ " + b + "."), TR(a * d, "Divise encore par " + b + ".")] })); },
() => { const u = [nz(-4, 4), nz(-4, 4)], v = [nz(-4, 4), nz(-4, 4)]; if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 1) return null; const al = nz(-4, 4), be = nz(-4, 4); if (Math.abs(al) === 1 && Math.abs(be) === 1) return null; const w = [al * u[0] + be * v[0], al * u[1] + be * v[1]]; if (w.some((x) => !x)) return null;
return QP2("Dans la base " + M("(\\vec u \\,;\\, \\vec v)") + " avec " + M("\\vec u = " + v2(u)) + " et " + M("\\vec v = " + v2(v)) + ", le vecteur " + M("\\vec w") + " a pour composantes " + M("(" + al + " \\,;\\, " + be + ")") + ". Donne ses coordonnées dans la base usuelle." + PAIR2, w,
M("\\vec w = " + c1v(al) + "\\vec u " + (be < 0 ? "- " + c1v(-be) : "+ " + c1v(be)) + "\\vec v = " + v2([al * u[0], al * u[1]]) + " + " + v2([be * v[0], be * v[1]]) + " = " + v2(w)) + ".",
{ ctx: "vers-usuelle", guide: [GP2("Coordonnées de " + M(al + "\\vec u") + " ?", [al * u[0], al * u[1]], M(v2([al * u[0], al * u[1]])) + "."), GP2("Coordonnées de " + M(be + "\\vec v") + " ?", [be * v[0], be * v[1]], M(v2([be * v[0], be * v[1]])) + "."), GP2(M("\\vec w") + " ?", w, M(v2(w)) + ".")],
traps: [TP2([al * u[0] + be * u[1], al * v[0] + be * v[1]], "On combine les vecteurs : α·u + β·v, composante par composante."), TP2([al, be], "Ce sont les composantes dans la base (u ; v) ; on demande les coordonnées usuelles.")] }); },
],
2: [
() => { const u = r3(), v = r3(), n = crs(u, v); if (!n[0] || n.every((x) => !x)) return null; const al = nz(-3, 3), be = nz(-3, 3), w = lin3([al, be], [u, v]); if (Math.abs(w[0]) < 2 || !w[1] || !w[2]) return null; const c1 = n[0];
const m = w[0];
return chk(QN("Pour quelle valeur de " + M("m") + " les vecteurs " + M("\\vec u = " + v2(u)) + ", " + M("\\vec v = " + v2(v)) + " et " + M("\\vec w = \\begin{pmatrix} m \\\\ " + w[1] + " \\\\ " + w[2] + " \\end{pmatrix}") + " sont-ils coplanaires (famille liée) ?", m,
"Famille liée quand " + M("\\det(\\vec u \\,;\\, \\vec v \\,;\\, \\vec w) = 0") + " : ce déterminant est du premier degré en " + M("m") + " (coefficient " + M(c1) + "), il s'annule pour " + M("m = " + m) + ". En effet " + M("\\vec w = " + c1v(al) + "\\vec u " + (be < 0 ? "- " + c1v(-be) : "+ " + c1v(be)) + "\\vec v") + ".",
{ ctx: "liee-espace", guide: [GS("Le coefficient de " + M("m") + " dans le déterminant (développement selon la colonne de " + M("\\vec w") + ") vaut " + M("u_2v_3 - u_3v_2") + ". Combien ?", c1, M(c1) + "."), GS(M("m") + " ?", m, M(m) + ".")],
traps: [TR(-m, "Vérifie le signe : avec cette valeur, le déterminant doit être nul."), TR(al + be, "Écris w = αu + βv avec les deux dernières composantes, puis calcule la première.")] })); },
() => { const U = [r3(2), r3(2), r3(2)], d = dt3(...U); if (Math.abs(d) < 1) return null; const s = [nz(-3, 3), nz(-3, 3), nz(-3, 3)]; if (new Set(s.map(Math.abs)).size < 2) return null; const t = lin3(s, U); if (t.some((x) => !x)) return null;
return QP2("Les vecteurs " + M("\\vec u = " + v2(U[0])) + ", " + M("\\vec v = " + v2(U[1])) + ", " + M("\\vec w = " + v2(U[2])) + " forment une base de l'espace. Donne les composantes de " + M("\\vec t = " + v2(t)) + " dans cette base. Réponds « α ; β ; γ ».", s,
M("\\alpha\\vec u + \\beta\\vec v + \\gamma\\vec w = \\vec t") + " : système de trois équations (" + M("D = " + d) + ") ; solution " + M("(" + s.join(" \\,;\\, ") + ")") + ".",
{ ctx: "composantes-espace", guide: [GS("Déterminant de la famille " + M("(\\vec u \\,;\\, \\vec v \\,;\\, \\vec w)") + " ?", d, M(d) + "."), GS(M("\\alpha") + " ?", s[0], M(s[0]) + "."), GP2("Composantes « α ; β ; γ » ?", s, M("(" + s.join(" \\,;\\, ") + ")") + ".")],
traps: [TP2(t, "Ce sont les coordonnées usuelles de t ; dans la base (u ; v ; w), résous αu + βv + γw = t."), TP2([s[2], s[1], s[0]], "α va avec u, β avec v, γ avec w.")] }); },
() => { const u = r3(), v = r3(); if (crs(u, v).every((x) => !x)) return null; const al = nz(-4, 4), be = nz(-4, 4); if (Math.abs(al) === Math.abs(be)) return null; const w = lin3([al, be], [u, v]); if (w.some((x) => !x)) return null;
return QP2("Les vecteurs " + M("\\vec u = " + v2(u)) + ", " + M("\\vec v = " + v2(v)) + " et " + M("\\vec w = " + v2(w)) + " sont coplanaires. Trouve " + M("\\alpha") + " et " + M("\\beta") + " tels que " + M("\\vec w = \\alpha\\vec u + \\beta\\vec v") + ". Réponds « α ; β ».", [al, be],
"Deux équations suffisent pour trouver " + M("\\alpha") + " et " + M("\\beta") + " ; la troisième sert de vérification : " + M("\\vec w = " + c1v(al) + "\\vec u " + (be < 0 ? "- " + c1v(-be) : "+ " + c1v(be)) + "\\vec v") + ".",
{ ctx: "combinaison-coplanaire", guide: [GS(M("\\alpha") + " ?", al, M(al) + "."), GS(M("\\beta") + " ?", be, M(be) + "."), GP2("Réponse « α ; β » ?", [al, be], M("(" + al + " \\,;\\, " + be + ")") + ".")],
traps: [TP2([be, al], "α multiplie u, β multiplie v."), TP2([-al, -be], "Vérifie les signes dans une équation.")] }); },
],
3: [
() => { const u = r3(), v = r3(); if (crs(u, v).every((x) => !x)) return null; const t = pk([2, 3]); let w;
if (t === 2) { const al = nz(-2, 2), be = nz(-2, 2); w = lin3([al, be], [u, v]); } else { w = r3(); if (!dt3(u, v, w)) return null; }
if (w.every((x) => !x)) return null;
return QN("Quelle est la dimension du sous-espace engendré par " + M("\\vec u = " + v2(u)) + ", " + M("\\vec v = " + v2(v)) + " et " + M("\\vec w = " + v2(w)) + " ?", t,
t === 3 ? M("\\det(\\vec u \\,;\\, \\vec v \\,;\\, \\vec w) = " + dt3(u, v, w) + " \\neq 0") + " : la famille est libre, c'est une base de l'espace, dimension 3." : M("\\det = 0") + " et " + M("\\vec u") + ", " + M("\\vec v") + " ne sont pas colinéaires : " + M("\\vec w") + " est une combinaison de " + M("\\vec u") + " et " + M("\\vec v") + " ; ils engendrent un plan, dimension 2.",
{ ctx: "dimension", guide: [GS("Déterminant " + M("\\det(\\vec u \\,;\\, \\vec v \\,;\\, \\vec w)") + " ?", dt3(u, v, w), M(dt3(u, v, w)) + "."), GS("Dimension ?", t, M(t) + ".")],
traps: [TR(t === 3 ? 2 : 3, t === 3 ? "Le déterminant n'est pas nul : la famille est libre." : "Le déterminant est nul : un des vecteurs est combinaison des autres."), TR(1, "u et v ne sont pas colinéaires : au moins un plan.")] }); },
() => { const u = r3(), v = r3(), n = crs(u, v); if (!n[2] || n.every((x) => !x)) return null; const al = nz(-3, 3), be = nz(-3, 3), w = lin3([al, be], [u, v]); if (w.some((x) => !x) || Math.abs(w[2]) < 2) return null;
return chk(QN("Pour quelle valeur de " + M("r") + " le vecteur " + M("\\begin{pmatrix} " + w[0] + " \\\\ " + w[1] + " \\\\ r \\end{pmatrix}") + " appartient-il au sous-espace engendré par " + M("\\vec u = " + v2(u)) + " et " + M("\\vec v = " + v2(v)) + " ?", w[2],
"Avec les deux premières composantes : " + M("\\alpha = " + al) + ", " + M("\\beta = " + be) + " ; la troisième vaut alors " + M(al + " \\cdot " + par(u[2]) + " + " + par(be) + " \\cdot " + par(v[2]) + " = " + w[2]) + ".",
{ ctx: "appartenance", guide: [GS(M("\\alpha") + " (deux premières composantes) ?", al, M(al) + "."), GS(M("\\beta") + " ?", be, M(be) + "."), GS(M("r") + " ?", w[2], M(w[2]) + ".")],
traps: [TR(u[2] + v[2], "Il faut d'abord trouver α et β avec les deux premières composantes."), TR(-w[2], "Vérifie le signe : r = α·u₃ + β·v₃.")] })); },
() => { const u = [nz(-3, 3), nz(-3, 3)], v = [nz(-3, 3), nz(-3, 3)]; if (Math.abs(u[0] * v[1] - u[1] * v[0]) < 1) return null; const ka = nz(-2, 2), kb = nz(-2, 2), u2 = [1, ka], v2v = [kb, 1 + ka * kb], Dd = 1;
const al = nz(-3, 3), be = nz(-3, 3), w = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
const g = (w[0] * v2v[1] - w[1] * v2v[0]) / Dd, h = (u2[0] * w[1] - u2[1] * w[0]) / Dd; if (!Number.isInteger(g) || !Number.isInteger(h) || (g === al && h === be)) return null;
return QP2("Le vecteur " + M("\\vec w") + " a pour composantes " + M("(" + al + " \\,;\\, " + be + ")") + " dans la base " + M("\\vec u = " + v2(u)) + ", " + M("\\vec v = " + v2(v)) + ". Donne ses composantes dans la base " + M("\\vec u' = " + v2(u2)) + ", " + M("\\vec v' = " + v2(v2v)) + ". Réponds « α' ; β' ».", [g, h],
"Coordonnées usuelles : " + M("\\vec w = " + v2(w)) + ". Puis " + M("\\alpha'\\vec u' + \\beta'\\vec v' = \\vec w") + " : " + M("\\beta' = " + h) + " (seconde ligne), " + M("\\alpha' = " + g) + ".",
{ ctx: "changement-base", guide: [GP2("Coordonnées usuelles de " + M("\\vec w") + " ?", w, M(v2(w)) + "."), GP2("Composantes dans " + M("(\\vec u' \\,;\\, \\vec v')") + " ?", [g, h], M("(" + g + " \\,;\\, " + h + ")") + ".")],
traps: [TP2(w, "Ce sont les coordonnées usuelles : il reste à les écrire dans la base (u' ; v')."), TP2([al, be], "Les composantes changent avec la base.")] }); },
],
};



const zT = (a, b) => { a = r6(a); b = r6(b); if (!b) return fT(a); const im = (Math.abs(b) === 1 ? "" : fT(Math.abs(b))) + "i"; if (!a) return (b < 0 ? "-" : "") + im; return fT(a) + (b < 0 ? " - " : " + ") + im; };
const zS = (a, b) => { a = r6(a); b = r6(b); const bb = Math.abs(b), im = bb === 1 ? "i" : Number.isInteger(bb) ? bb + "i" : "(" + fS(bb) + ")i"; if (!b) return fS(a); if (!a) return (b < 0 ? "-" : "") + im; return fS(a) + (b < 0 ? " - " : " + ") + im; };
const zP = (a, b) => (r6(a) && r6(b) ? "(" + zT(a, b) + ")" : r6(b) && r6(b) < 0 ? "(" + zT(a, b) + ")" : zT(a, b));
const zm = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
const zpow = (z, n) => { let p = [1, 0]; for (let k = 0; k < n; k++) p = zm(p, z); return p; };
const gz = () => [nz(-6, 6), nz(-6, 6)];
const QZ = (q, z, sol, o) => QX(q, zS(...z), sol, o);
const GZ = (ask, z, sol) => GX(ask, zS(...z), sol);
const TZ = (z, m) => TX(zS(...z), m);

const q12 = (c) => Math.round(c * 12) / 12;
const princ = (c) => { c = Math.round(c * 12); c = ((c % 24) + 24) % 24; if (c > 12) c -= 24; return c / 12; };
const ePi = (c) => (r6(c) ? "e^{" + (c < 0 ? "-" : "") + "i" + piT(Math.abs(c)).replace(/^\\frac\{\\pi\}/, "\\frac{\\pi}") + "}" : "");

const kq = (k, n) => (k === 1 ? "" : k) + "\\sqrt{" + n + "}", kqS = (k, n) => (k === 1 ? "" : k + "*") + "sqrt(" + n + ")";
const notable = (kMax = 3) => { const k = R.int(1, kMax), sx = pk([1, -1]), sy = pk([1, -1]), f = pk(["4", "6", "3"]);
if (f === "4") return { tex: zT(sx * k, sy * k), ex: zS(sx * k, sy * k), r: k * Math.SQRT2, rT: kq(k, 2), rS: kqS(k, 2), th: princ(sx > 0 ? sy * 0.25 : sy * 0.75), x: sx * k, y: sy * k, f };
if (f === "6") return { tex: (sx < 0 ? "-" : "") + kq(k, 3) + (sy < 0 ? " - " : " + ") + (k === 1 ? "" : k) + "i", ex: (sx < 0 ? "-" : "") + kqS(k, 3) + (sy < 0 ? " - " : " + ") + (k === 1 ? "" : k) + "i", r: 2 * k, rT: String(2 * k), rS: String(2 * k), th: princ(sx > 0 ? sy / 6 : sy * 5 / 6), x: sx * k * Math.sqrt(3), y: sy * k, f };
return { tex: fT(sx * k) + (sy < 0 ? " - " : " + ") + kq(k, 3) + "i", ex: fS(sx * k) + (sy < 0 ? " - " : " + ") + kqS(k, 3) + "*i", r: 2 * k, rT: String(2 * k), rS: String(2 * k), th: princ(sx > 0 ? sy / 3 : sy * 2 / 3), x: sx * k, y: sy * k * Math.sqrt(3), f }; };
const cosPi = (c) => r6(Math.cos(c * Math.PI)), sinPi = (c) => r6(Math.sin(c * Math.PI));


const CA = {
1: [
() => { const z = gz(), w = gz(), k = pk([2, 3, -2, -3]), r = [z[0] + k * w[0], z[1] + k * w[1]]; if (r.some((x) => !x)) return null;
return QZ("Avec " + M("z = " + zT(...z)) + " et " + M("w = " + zT(...w)) + ", donne " + M("z " + (k < 0 ? "- " + -k : "+ " + k) + "w") + " sous la forme " + M("a + bi") + ".", r,
"Parties réelles et parties imaginaires séparément : " + M(z[0] + " + " + par(k) + " \\cdot " + par(w[0]) + " = " + r[0]) + " et " + M(z[1] + " + " + par(k) + " \\cdot " + par(w[1]) + " = " + r[1]) + " : " + M(zT(...r)) + ".",
{ ctx: "somme", guide: [GS("Partie réelle ?", r[0], M(r[0]) + "."), GS("Partie imaginaire ?", r[1], M(r[1]) + "."), GZ("Résultat ?", r, M(zT(...r)) + ".")],
traps: [TZ([z[0] + w[0], z[1] + w[1]], "Multiplie aussi w par " + k + "."), TZ([z[0] + k * w[0], z[1] - k * w[1]], "Le facteur " + k + " multiplie aussi la partie imaginaire de w."), TZ([r[1], r[0]], "Partie réelle d'abord, puis partie imaginaire (le nombre devant i).")] }); },
() => { const z = gz(), w = gz(), p = zm(z, w); if (p.some((x) => !x)) return null;
return QZ("Calcule le produit " + M(zP(...z) + zP(...w)) + " et écris-le sous la forme " + M("a + bi") + ".", p,
"On développe : " + M(zP(...z) + zP(...w) + " = " + (z[0] * w[0]) + (z[0] * w[1] + z[1] * w[0] < 0 ? " - " : " + ") + Math.abs(z[0] * w[1] + z[1] * w[0]) + "i " + (z[1] * w[1] < 0 ? "- " : "+ ") + Math.abs(z[1] * w[1]) + "i^2") + ", et " + M("i^2 = -1") + " : " + M(zT(...p)) + ".",
{ ctx: "produit", guide: [GS("Produit des parties réelles " + M(par(z[0]) + " \\cdot " + par(w[0])) + " ?", z[0] * w[0], M(z[0] * w[0]) + "."), GS("Coefficient de " + M("i^2") + " (produit des parties imaginaires) ?", z[1] * w[1], M(z[1] * w[1]) + " ; avec " + M("i^2 = -1") + ", il passe dans la partie réelle avec le signe opposé."), GZ("Résultat ?", p, M(zT(...p)) + ".")],
traps: [TZ([z[0] * w[0], z[1] * w[1]], "On ne multiplie pas partie par partie : développe (quatre produits)."), TZ([z[0] * w[0] + z[1] * w[1], p[1]], "i² = −1 : le produit des parties imaginaires change de signe."), TZ([z[0] * w[0] - z[1] * w[1], z[0] * w[1] - z[1] * w[0]], "Les deux termes en i s'additionnent.")] }); },
() => { const t = R.rand() < 0.6, z = gz();
if (t) { const v = z[0] * z[0] + z[1] * z[1];
return QN("Soit " + M("z = " + zT(...z)) + ". Calcule " + M("z \\cdot \\bar z") + ".", v, M("\\bar z = " + zT(z[0], -z[1])) + " ; " + M("z\\bar z = " + par(z[0]) + "^2 + " + par(z[1]) + "^2 = " + v) + " : c'est un réel (le carré du module).",
{ ctx: "conjugue", guide: [GZ("Conjugué " + M("\\bar z") + " ?", [z[0], -z[1]], M(zT(z[0], -z[1])) + "."), GS(M("z\\bar z = a^2 + b^2") + " ?", v, M(v) + ".")],
traps: [TR(z[0] * z[0] - z[1] * z[1], "(a + bi)(a − bi) = a² − (bi)² = a² + b², car i² = −1."), TR(Math.abs(z[0]) + Math.abs(z[1]), "On additionne les carrés."), TR(Math.hypot(z[0], z[1]), "C'est le module |z| ; z·z̄ = |z|².")] }); }
const n = R.int(10, 99), r = n % 4, ans = [[1, 0], [0, 1], [-1, 0], [0, -1]][r]; if (!r) return null;
return QZ("Calcule " + M("i^{" + n + "}") + ".", ans, M(n + " = 4 \\cdot " + Math.floor(n / 4) + " + " + r) + " et " + M("i^4 = 1") + ", donc " + M("i^{" + n + "} = i^{" + r + "} = " + zT(...ans)) + ".",
{ ctx: "puissance-i", guide: [GS("Reste de la division de " + M(n) + " par 4 ?", r, M(r) + "."), GZ(M("i^{" + n + "}") + " ?", ans, M(zT(...ans)) + ".")],
traps: [TZ([[1, 0], [0, 1], [-1, 0], [0, -1]][(r + 2) % 4], "Les puissances de i se répètent de 4 en 4 : i, −1, −i, 1."), TZ([0, 1], "i^" + n + " ≠ i : regarde le reste de " + n + " ÷ 4."), TZ([0, -1], "i³ = −i, mais i² = −1 et i⁴ = 1.")] }); },
],
2: [
() => { const q = gz(), w = gz(), z = zm(q, w); if (q.some((x) => !x) || Math.abs(w[1]) === 0) return null; const n2 = w[0] * w[0] + w[1] * w[1], num = zm(z, [w[0], -w[1]]);
return QZ("Calcule " + M("\\frac{" + zT(...z) + "}{" + zT(...w) + "}") + " sous la forme " + M("a + bi") + ".", q,
"On multiplie en haut et en bas par le conjugué " + M(zT(w[0], -w[1])) + " : dénominateur " + M(n2) + ", numérateur " + M(zT(...num)) + " ; " + M("\\frac{" + zT(...num) + "}{" + n2 + "} = " + zT(...q)) + ".",
{ ctx: "quotient", guide: [GS("Dénominateur multiplié par son conjugué, " + M(par(w[0]) + "^2 + " + par(w[1]) + "^2") + " ?", n2, M(n2) + "."), GZ("Numérateur multiplié par " + M(zT(w[0], -w[1])) + " ?", num, M(zT(...num)) + "."), GZ("Quotient ?", q, M(zT(...q)) + ".")],
traps: [TZ([z[0] / w[0], z[1] / w[1]], "On ne divise pas partie par partie : multiplie par le conjugué du dénominateur."), TZ([q[0], -q[1]], "Le conjugué va au numérateur ET au dénominateur ; vérifie le signe de la partie imaginaire."), TZ(num, "Divise encore par " + n2 + ".")] }); },
() => { const a = gz(), zz = gz(), c = gz(), e = [zm(a, zz)[0] + c[0], zm(a, zz)[1] + c[1]]; if (e.some((x) => !x)) return null; const rhs = [e[0] - c[0], e[1] - c[1]];


return QZ("Résous dans " + M("\\mathbb{C}") + " : " + M(zP(...a) + "z " + (c[0] < 0 ? "- " + zT(-c[0], c[1]) : "+ " + zP(...c)) + " = " + zT(...e)) + ". Donne " + M("z") + " sous la forme " + M("a + bi") + ".", zz,
M(zP(...a) + "z = " + zT(...e) + " - " + zP(...c) + " = " + zT(...rhs)) + ", puis on divise par " + M(zT(...a)) + " (conjugué) : " + M("z = " + zT(...zz)) + ".",
{ ctx: "equation-lineaire", guide: [GZ("Isole le terme en z : " + M(zP(...a) + "z") + " = ?", rhs, M(zT(...rhs)) + "."), GZ(M("z") + " ?", zz, M(zT(...zz)) + ".")],
traps: [TZ(rhs, "Il reste à diviser par " + zT(...a) + "."), TZ([zz[0], -zz[1]], "Vérifie le signe de la partie imaginaire (le conjugué sert au dénominateur seulement)."), TZ(zm(rhs, a), "On divise par " + zT(...a) + ", on ne multiplie pas.")] }); },
() => { const z = gz(), n2 = z[0] * z[0] + z[1] * z[1], re = R.rand() < 0.5, v = re ? z[0] / n2 : -z[1] / n2;
return QN("Donne la partie " + (re ? "réelle" : "imaginaire") + " de " + M("\\frac{1}{" + zT(...z) + "}") + " (fraction acceptée).", v,
M("\\frac{1}{" + zT(...z) + "} = \\frac{" + zT(z[0], -z[1]) + "}{" + n2 + "}") + " : partie " + (re ? "réelle " + M(fT(v)) : "imaginaire " + M(fT(v))) + ".",
{ ctx: "inverse-" + (re ? "re" : "im"), guide: [GS(M("z \\bar z") + " ?", n2, M(n2) + "."), GS("Partie " + (re ? "réelle" : "imaginaire") + " ?", v, M(fT(v)) + ".")],
traps: [TR(re ? 1 / z[0] : 1 / z[1], "1 ÷ (a + bi) n'est pas 1/a + (1/b)i : multiplie par le conjugué."), TR(-v, "Le conjugué de " + zS(...z) + " est " + zS(z[0], -z[1]) + " : attention au signe."), TR(re ? z[0] : -z[1], "Divise encore par a² + b² = " + n2 + ".")] }); },
],
3: [
() => { const k = pk([2, 3, -2, -3]), x = nz(-6, 6), y = nz(-6, 6), rhs = [(1 + k) * x, (1 - k) * y], z = [x, y];
return QZ("Trouve le nombre complexe " + M("z") + " tel que " + M("z " + (k < 0 ? "- " + -k : "+ " + k) + "\\bar z = " + zT(...rhs)) + ".", z,
"Avec " + M("z = x + yi") + " : " + M("z " + (k < 0 ? "- " + -k : "+ " + k) + "\\bar z = " + (1 + k) + "x + " + par(1 - k) + "yi") + ". Donc " + M((1 + k) + "x = " + rhs[0]) + " et " + M(par(1 - k) + "y = " + rhs[1]) + " : " + M("z = " + zT(...z)) + ".",
{ ctx: "conjugue-equation", guide: [GS("Partie réelle de " + M("z " + (k < 0 ? "- " + -k : "+ " + k) + "\\bar z") + " : " + M("c \\cdot x") + ". Que vaut " + M("c") + " ?", 1 + k, M(1 + k) + "."), GS(M("x") + " ?", x, M(x) + "."), GS(M("y") + " ?", y, M(y) + "."), GZ(M("z") + " ?", z, M(zT(...z)) + ".")],
traps: [TZ([x, -y], "z̄ = x − yi : la partie imaginaire de z + k·z̄ est (1 − k)y."), TZ([rhs[0] / (1 + k), rhs[1] / (1 + k)], "Les parties réelle et imaginaire n'ont pas le même coefficient.")] }); },
() => { const z = [nz(-3, 3), nz(-3, 3)], c = zpow(z, 3); if (c.some((x) => !x)) return null; const s = zpow(z, 2);
return QZ("Calcule " + M("(" + zT(...z) + ")^3") + " sous la forme " + M("a + bi") + ".", c,
M("(" + zT(...z) + ")^2 = " + zT(...s)) + ", puis " + M("(" + zT(...s) + ")(" + zT(...z) + ") = " + zT(...c)) + ".",
{ ctx: "cube", guide: [GZ("Carré " + M("(" + zT(...z) + ")^2") + " ?", s, M(zT(...s)) + "."), GZ("Cube ?", c, M(zT(...c)) + ".")],
traps: [TZ([z[0] ** 3, z[1] ** 3], "(a + bi)³ ≠ a³ + b³i : développe (ou passe par le carré)."), TZ([z[0] ** 3 + 3 * z[0] * z[1] ** 2, 3 * z[0] ** 2 * z[1] + z[1] ** 3], "(bi)² = −b² et (bi)³ = −b³i : i² = −1."), TZ(s, "C'est le carré ; multiplie encore par " + zS(...z) + ".")] }); },
() => { const p = R.int(1, 5), q = nz(-5, 5); if (p === Math.abs(q)) return null; const w = zm([p, q], [p, q]);
return QZ("Trouve la racine carrée de " + M(zT(...w)) + " dont la partie réelle est positive : le nombre " + M("z = x + yi") + " tel que " + M("z^2 = " + zT(...w)) + " et " + M("x > 0") + ".", [p, q],
M("(x + yi)^2 = x^2 - y^2 + 2xyi") + " : " + M("x^2 - y^2 = " + w[0]) + " et " + M("2xy = " + w[1]) + " ; avec " + M("x^2 + y^2 = |z|^2 = " + (p * p + q * q)) + " : " + M("x^2 = " + p * p) + ", " + M("x = " + p) + ", " + M("y = " + q) + ", donc " + M("z = " + zT(p, q)) + ".",
{ ctx: "racine-carree", guide: [GS(M("x^2 + y^2 = |" + zT(...w) + "|") + " ?", p * p + q * q, M("\\sqrt{" + par(w[0]) + "^2 + " + par(w[1]) + "^2} = " + (p * p + q * q)) + "."), GS(M("x") + " (avec " + M("x^2 - y^2 = " + w[0]) + ") ?", p, M(p) + "."), GZ(M("z") + " ?", [p, q], M(zT(p, q)) + ".")],
traps: [TZ([-p, -q], "C'est l'autre racine : on veut x > 0."), TZ([p, -q], "2xy = " + w[1] + " fixe le signe de y."), TZ([q, p], "Partie réelle x, partie imaginaire y : vérifie x² − y² = " + w[0] + ".")] }); },
],
};


const CT = {
1: [
() => { const z = gz(), v = Math.hypot(...z); if (Math.abs(z[0]) === Math.abs(z[1])) return null;
return QN("Calcule le module de " + M("z = " + zT(...z)) + " (valeur exacte).", v, M("|z| = \\sqrt{" + par(z[0]) + "^2 + " + par(z[1]) + "^2} = \\sqrt{" + (z[0] * z[0] + z[1] * z[1]) + "}" + (Number.isInteger(r6(v)) ? " = " + v : "")) + ".",
{ ctx: "module", guide: [GS(M("a^2 + b^2") + " ?", z[0] * z[0] + z[1] * z[1], M(z[0] * z[0] + z[1] * z[1]) + "."), GS(M("|z|") + " ?", v, M(Number.isInteger(r6(v)) ? String(v) : "\\sqrt{" + (z[0] * z[0] + z[1] * z[1]) + "}") + ".")],
traps: [TR(Math.abs(z[0]) + Math.abs(z[1]), "Module = √(a² + b²), pas a + b."), TR(z[0] * z[0] + z[1] * z[1], "N'oublie pas la racine carrée."), TR(Math.sqrt(Math.abs(z[0] * z[0] - z[1] * z[1])), "On additionne les carrés (Pythagore).")] }); },
() => { const N = notable(); if (N.th === 1 || N.th === 0) return null;
return QPi("Donne l'argument principal (dans " + M("]-\\pi \\,;\\, \\pi]") + ") de " + M("z = " + N.tex) + ".", N.th,
M("|z| = " + N.rT) + " ; " + M("\\cos\\theta = " + (N.x < 0 ? "-" : "") + { 4: "\\frac{\\sqrt{2}}{2}", 6: "\\frac{\\sqrt{3}}{2}", 3: "\\frac{1}{2}" }[N.f]) + " et " + M("\\sin\\theta") + (N.y > 0 ? " > 0" : " < 0") + " : " + M("\\theta = " + piT(N.th)) + ", point du " + (N.x > 0 ? (N.y > 0 ? "1er" : "4e") : N.y > 0 ? "2e" : "3e") + " quadrant.",
{ ctx: "argument", guide: [GS("Module " + M("|z|") + " ?", N.r, M(N.rT) + "."), GPi("Argument principal ?", N.th, M(piT(N.th)) + ".")],
traps: [TR(-N.th * Math.PI, "Regarde le signe de la partie imaginaire : il donne le signe de l'argument."), TR(princ(N.th > 0 ? 1 - N.th : -1 - N.th) * Math.PI, "Regarde le signe de la partie réelle : quel quadrant ?"), TR(Math.atan(N.y / N.x), "arctan(b ÷ a) ne suffit pas quand a < 0 : place le point dans le bon quadrant.")] }); },
() => { const t = pk(["4", "3"]), sx = pk([1, -1]), sy = pk([1, -1]); let x, k, th, rT, ex, tx, tr1, tr2;
if (t === "4") { k = pk([2, 3, 4, 5]); th = princ(sx > 0 ? sy * 0.25 : sy * 0.75); rT = kq(k, 2); x = sx * k; ex = zS(x, sy * k); tx = zT(x, sy * k); tr1 = zS(x, -sy * k); tr2 = zS(-x, sy * k); }
else { k = pk([1, 2, 3]); th = princ(sx > 0 ? sy / 3 : sy * 2 / 3); rT = String(2 * k); x = sx * k; ex = fS(x) + (sy < 0 ? " - " : " + ") + kqS(k, 3) + "*i"; tx = fT(x) + (sy < 0 ? " - " : " + ") + kq(k, 3) + "i";
tr1 = (sx < 0 ? "-" : "") + kqS(k, 3) + (sy < 0 ? " - " : " + ") + (k === 1 ? "" : k + "*") + "i"; tr2 = fS(x) + (sy < 0 ? " + " : " - ") + kqS(k, 3) + "*i"; }
const c0 = t === "4" ? "\\frac{\\sqrt{2}}{2}" : "\\frac{1}{2}";
return QX("Écris " + M("z = " + rT + "\\left(\\cos\\left(" + piT(th) + "\\right) + i\\sin\\left(" + piT(th) + "\\right)\\right)") + " sous la forme " + M("a + bi") + ".", ex,
M("\\cos\\left(" + piT(th) + "\\right) = " + (sx < 0 ? "-" : "") + c0) + " et " + M("\\sin\\left(" + piT(th) + "\\right)") + (sy < 0 ? " est négatif" : " est positif") + " ; on multiplie par " + M(rT) + " : " + M("z = " + tx) + ".",
{ ctx: "forme-algebrique-" + t, guide: [GS("Partie réelle " + M(rT + "\\cos\\left(" + piT(th) + "\\right)") + " ?", x, M(fT(x)) + "."), GX(M("z") + " ?", ex, M(tx) + ".")],
traps: [TX(tr1, t === "4" ? "Vérifie le signe de sin θ." : "Partie réelle = r·cos θ, partie imaginaire = r·sin θ : ne les échange pas."), TX(tr2, t === "4" ? "Vérifie le signe de cos θ." : "Vérifie le signe de sin θ.")] }); },
],
2: [
() => { const b = pk([[1, 1], [1, -1], [-1, 1], [-1, -1]]), n = R.int(3, 10), p = zpow(b, n); if (!p[0] && !p[1]) return null;
return QZ("Calcule " + M("(" + zT(...b) + ")^{" + n + "}") + " sous la forme " + M("a + bi") + " (formule de Moivre).", p,
M(zT(...b) + " = \\sqrt{2}\\," + ePi(princ(b[0] > 0 ? b[1] * 0.25 : b[1] * 0.75))) + " ; " + M("(\\sqrt{2})^{" + n + "} = " + (n % 2 ? kq(2 ** ((n - 1) / 2), 2) : 2 ** (n / 2))) + " et l'argument est multiplié par " + M(n) + " : " + M(zT(...p)) + ".",
{ ctx: "moivre", guide: [GS("Module de " + M("(" + zT(...b) + ")^{" + n + "}") + " ?", Math.SQRT2 ** n, M(n % 2 ? kq(2 ** ((n - 1) / 2), 2) : String(2 ** (n / 2))) + "."), GPi("Argument principal de " + M("(" + zT(...b) + ")^{" + n + "}") + " ?", princ(n * (b[0] > 0 ? b[1] * 0.25 : b[1] * 0.75)), M(piT(princ(n * (b[0] > 0 ? b[1] * 0.25 : b[1] * 0.75)))) + "."), GZ("Résultat ?", p, M(zT(...p)) + ".")],
traps: [TZ([b[0] ** n, b[1] ** n], "(a + bi)ⁿ ≠ aⁿ + bⁿi : passe par le module et l'argument."), TZ([p[0], -p[1]], "Vérifie le signe : l'argument est multiplié par " + n + "."), TZ([-p[0], -p[1]], "Vérifie l'argument final (multiple de π/4).")] }); },
() => { const r1 = pk([2, 3, 4, 6]), r2 = pk([2, 3, 5]), c1 = pk([1 / 6, 1 / 4, 1 / 3, 2 / 3, 3 / 4, 5 / 6, -1 / 3, -3 / 4]), c2 = pk([1 / 6, 1 / 4, 1 / 3, 1 / 2, -1 / 6, -1 / 4, 2 / 3]), t = pk(["mod-prod", "arg-prod", "arg-quot", "mod-quot"]);
const z1 = M("z_1 = " + r1 + ePi(c1)), z2 = M("z_2 = " + r2 + ePi(c2)), prod = t.endsWith("prod"), arg = t.startsWith("arg"), ca = princ(prod ? c1 + c2 : c1 - c2), mod = prod ? r1 * r2 : r1 / r2;
if (arg && (ca === 0 || ca === 1)) return null; if (r1 === r2) return null;
const ex = prod ? "z_1 z_2" : "\\frac{z_1}{z_2}";
if (arg) return QPi("Avec " + z1 + " et " + z2 + ", donne l'argument principal de " + M(ex) + ".", ca, "Les arguments " + (prod ? "s'additionnent" : "se soustraient") + " : " + M(piT(c1) + (prod ? " + " : " - ") + "\\left(" + piT(c2) + "\\right)") + ", ramené dans " + M("]-\\pi \\,;\\, \\pi]") + " : " + M(piT(ca)) + ".",
{ ctx: prod ? "argument-produit" : "argument-quotient", guide: [GPi("Argument (pas encore ramené) ?", q12(prod ? c1 + c2 : c1 - c2), M(piT(q12(prod ? c1 + c2 : c1 - c2))) + "."), GPi("Argument principal ?", ca, M(piT(ca)) + ".")],
traps: [TR(princ(prod ? c1 - c2 : c1 + c2) * Math.PI, prod ? "Pour un produit, les arguments s'additionnent." : "Pour un quotient, les arguments se soustraient."), TR(princ(prod ? c1 * c2 : c1 / c2) * Math.PI, "On ne multiplie pas les arguments.")] });
return QN("Avec " + z1 + " et " + z2 + ", donne le module de " + M(ex) + ".", mod, "Les modules " + (prod ? "se multiplient" : "se divisent") + " : " + M(prod ? r1 + " \\cdot " + r2 + " = " + mod : "\\frac{" + r1 + "}{" + r2 + "}" + (den(mod) < r2 ? " = " + fT(mod) : "")) + ".",
{ ctx: prod ? "module-produit" : "module-quotient", guide: [GS("Module ?", mod, M(fT(mod)) + ".")], traps: [TR(prod ? r1 + r2 : r1 - r2, prod ? "Les modules se multiplient." : "Les modules se divisent."), TR(prod ? r1 / r2 : r1 * r2, prod ? "C'est un produit, pas un quotient." : "C'est un quotient.")] }); },
() => { const N = notable(2), n = R.int(3, 9), ca = princ(n * N.th); if (ca === 0 || ca === 1) return null;
return QPi("Donne l'argument principal de " + M("z^{" + n + "}") + " avec " + M("z = " + N.tex) + ".", ca,
M("\\arg z = " + piT(N.th)) + " ; " + M("\\arg z^{" + n + "} = " + n + " \\cdot " + "\\left(" + piT(N.th) + "\\right) = " + piT(q12(n * N.th))) + ", ramené dans " + M("]-\\pi \\,;\\, \\pi]") + " : " + M(piT(ca)) + ".",
{ ctx: "argument-puissance", guide: [GPi("Argument de " + M("z") + " ?", N.th, M(piT(N.th)) + "."), GPi(M(n) + " fois cet argument ?", q12(n * N.th), M(piT(q12(n * N.th))) + "."), GPi("Argument principal ?", ca, M(piT(ca)) + ".")],
traps: [TR(N.th * Math.PI, "L'argument de zⁿ est n fois celui de z."), TR(q12(n * N.th) * Math.PI, "Ramène dans ]−π ; π] en ajoutant ou retirant des multiples de 2π."), TR(-ca * Math.PI, "Vérifie le signe de l'argument de z.")] }); },
],
3: [
() => { const t = pk(["3", "6"]), n = R.int(4, 9), c = t === "3" ? 1 / 3 : 1 / 6, re = R.rand() < 0.6, v = r6(2 ** n * (re ? Math.cos(n * c * Math.PI) : Math.sin(n * c * Math.PI))); if (!v) return null;
const zz = t === "3" ? "1 + \\sqrt{3}i" : "\\sqrt{3} + i";
return QN("Donne la partie " + (re ? "réelle" : "imaginaire") + " de " + M("(" + zz + ")^{" + n + "}") + " (valeur exacte).", v,
M(zz + " = 2" + ePi(c)) + " ; Moivre : " + M("(" + zz + ")^{" + n + "} = 2^{" + n + "}" + ePi(princ(n * c))) + ", partie " + (re ? "réelle " + M("2^{" + n + "}\\cos\\left(" + piT(princ(n * c)) + "\\right)") : "imaginaire " + M("2^{" + n + "}\\sin\\left(" + piT(princ(n * c)) + "\\right)")) + " " + M("= " + (Number.isInteger(v) ? v : (v < 0 ? "-" : "") + kq(Math.round(Math.abs(v) / Math.sqrt(3)), 3))) + ".",
{ ctx: "partie-puissance-" + t, guide: [GS("Module de " + M(zz) + " ?", 2, M(2) + "."), GPi("Argument de " + M("(" + zz + ")^{" + n + "}") + " (ramené) ?", princ(n * c), M(piT(princ(n * c))) + "."), GS("Partie " + (re ? "réelle" : "imaginaire") + " ?", v, M(Number.isInteger(v) ? String(v) : "\\approx " + dT(v, 3)) + ".")],
traps: [TR(-v, "Vérifie le signe du " + (re ? "cosinus" : "sinus") + " de l'argument final."), TR(r6(2 ** n * (re ? Math.sin(n * c * Math.PI) : Math.cos(n * c * Math.PI))), re ? "Partie réelle : r·cos θ (pas sin θ)." : "Partie imaginaire : r·sin θ (pas cos θ)."), TR(2 ** n, "Le module est 2ⁿ, mais il faut encore le cosinus ou le sinus de l'argument.")] }); },
() => { const N = notable(2), pos = R.rand() < 0.5, p = Math.round(N.th * 12), g = (a, b) => (b ? g(b, a % b) : Math.abs(a)), d = 12 / g(p, 12), pn = p / g(p, 12), n = pos ? (Math.abs(pn) % 2 ? 2 * d : d) : d;
return QN("Quel est le plus petit entier " + M("n \\geq 1") + " tel que " + M("(" + N.tex + ")^n") + " soit un nombre réel" + (pos ? " positif" : "") + " ?", n,
M("\\arg = " + piT(N.th)) + " ; " + M("z^n") + " est réel" + (pos ? " positif" : "") + " quand " + M("n \\cdot " + piT(N.th)) + " est un multiple de " + M(pos ? "2\\pi" : "\\pi") + " : le plus petit " + M("n") + " est " + M(n) + ".",
{ ctx: pos ? "plus-petit-n-positif" : "plus-petit-n-reel", guide: [GPi("Argument de " + M(N.tex) + " ?", N.th, M(piT(N.th)) + "."), GS(M("n") + " ?", n, M(n) + ".")],
traps: [TR(pos ? (n === d ? 2 * d : d) : 2 * d, pos ? "Réel positif : l'argument doit être un multiple de 2π (réel seulement : multiple de π)." : "Réel : un multiple de π suffit (pas forcément 2π)."), TR(Math.abs(p), "Cherche n tel que n·θ soit un multiple de π.")] }); },
() => { const N1 = notable(1), N2 = notable(1), a = R.int(2, 4), b = R.int(2, 3), ca = princ(a * N1.th - b * N2.th); if (ca === 0 || ca === 1 || N1.tex === N2.tex) return null;
return QPi("Donne l'argument principal de " + M("\\frac{(" + N1.tex + ")^{" + a + "}}{(" + N2.tex + ")^{" + b + "}}") + ".", ca,
M("\\arg = " + a + " \\cdot \\left(" + piT(N1.th) + "\\right) - " + b + " \\cdot \\left(" + piT(N2.th) + "\\right) = " + piT(q12(a * N1.th - b * N2.th))) + ", ramené dans " + M("]-\\pi \\,;\\, \\pi]") + " : " + M(piT(ca)) + ".",
{ ctx: "argument-quotient-puissances", guide: [GPi("Argument de " + M(N1.tex) + " ?", N1.th, M(piT(N1.th)) + "."), GPi("Argument de " + M(N2.tex) + " ?", N2.th, M(piT(N2.th)) + "."), GPi("Argument principal du quotient ?", ca, M(piT(ca)) + ".")],
traps: [TR(princ(a * N1.th + b * N2.th) * Math.PI, "Pour un quotient, on soustrait l'argument du dénominateur."), TR(princ(N1.th - N2.th) * Math.PI, "Les exposants multiplient les arguments.")] }); },
],
};


const CE = {
1: [
() => { const sq = R.rand() < 0.5, k = R.int(2, 9), c = sq ? k * k : pk([2, 3, 5, 6, 7, 10, 11]), form = R.rand() < 0.5;
const ans = sq ? zS(0, k) : "sqrt(" + c + ")*i", aT = sq ? zT(0, k) : "\\sqrt{" + c + "}\\,i";
return QX("Résous " + M(form ? "z^2 + " + c + " = 0" : "z^2 = -" + c) + " dans " + M("\\mathbb{C}") + " et donne la solution de partie imaginaire positive.", ans,
M("z^2 = -" + c + " = (" + aT + ")^2") + " car " + M("i^2 = -1") + " : solutions " + M("\\pm " + aT) + ".",
{ ctx: "carre-negatif", guide: [GX("Solution de partie imaginaire positive ?", ans, M(aT) + ".")],
traps: [TX(sq ? String(k) : "sqrt(" + c + ")", "Dans ℝ, pas de solution ; dans ℂ, i² = −1 donne des solutions imaginaires."), TX(sq ? zS(0, -k) : "-sqrt(" + c + ")*i", "On demande la solution de partie imaginaire positive."), TX(zS(0, c), "N'oublie pas la racine carrée.")] }); },
() => { const p = nz(-5, 5), q = R.int(1, 5), b = -2 * p, c = p * p + q * q, D = b * b - 4 * c;
return chk(QN("Calcule le discriminant de " + M("z^2 " + (b < 0 ? "- " + (-b === 1 ? "" : -b) : "+ " + (b === 1 ? "" : b)) + "z + " + c + " = 0") + ".", D,
M("\\Delta = b^2 - 4ac = " + par(b) + "^2 - 4 \\cdot " + c + " = " + D) + " < 0 : deux solutions complexes conjuguées.",
{ ctx: "discriminant", guide: [GS(M("b^2") + " ?", b * b, M(b * b) + "."), GS(M("\\Delta") + " ?", D, M(D) + ".")],
traps: [TR(b * b + 4 * c, "Δ = b² − 4ac : on soustrait."), TR(-b * b - 4 * c, "b² est positif, même si b < 0."), TR(b * b - 2 * c, "Δ = b² − 4ac.")] })); },
() => { const p = nz(-5, 5), q = R.int(2, 6), b = -2 * p, c = p * p + q * q;
return QZ("Résous " + M("z^2 " + (b < 0 ? "- " + -b : "+ " + b) + "z + " + c + " = 0") + " dans " + M("\\mathbb{C}") + " et donne la solution de partie imaginaire positive.", [p, q],
M("\\Delta = " + b * b + " - " + 4 * c + " = " + (b * b - 4 * c) + " = (" + 2 * q + "i)^2") + " ; " + M("z = \\frac{" + -b + " \\pm " + 2 * q + "i}{2}") + ", soit " + M(zT(p, q)) + " et " + M(zT(p, -q)) + ".",
{ ctx: "trinome", guide: [GS(M("\\Delta") + " ?", b * b - 4 * c, M(b * b - 4 * c) + "."), GZ("Une racine carrée de " + M("\\Delta") + " (partie imaginaire positive) ?", [0, 2 * q], M(2 * q + "i") + "."), GZ("Solution ?", [p, q], M(zT(p, q)) + ".")],
traps: [TZ([p, -q], "On demande celle de partie imaginaire positive."), TZ([-p, q], "z = (−b ± √Δ) ÷ 2 : attention au signe de −b."), TZ([p, 2 * q], "Divise aussi la partie imaginaire par 2.")] }); },
],
2: [
() => { const a = pk([2, 3]), p = nz(-4, 4), q = R.int(1, 4), b = -2 * a * p, c = a * (p * p + q * q);
return QZ("Résous " + M(a + "z^2 " + (b < 0 ? "- " + -b : "+ " + b) + "z + " + c + " = 0") + " dans " + M("\\mathbb{C}") + " ; donne la solution de partie imaginaire positive.", [p, q],
M("\\Delta = " + b * b + " - " + 4 * a * c + " = " + (b * b - 4 * a * c) + " = (" + 2 * a * q + "i)^2") + ", " + M("z = \\frac{" + -b + " \\pm " + 2 * a * q + "i}{" + 2 * a + "} = " + zT(p, q) + " \\text{ ou } " + zT(p, -q)) + ".",
{ ctx: "trinome-a", guide: [GS(M("\\Delta") + " ?", b * b - 4 * a * c, M(b * b - 4 * a * c) + "."), GZ("Solution ?", [p, q], M(zT(p, q)) + ".")],
traps: [TZ([p * a, q * a], "Divise par 2a = " + 2 * a + ", pas par 2."), TZ([p, -q], "On demande la solution de partie imaginaire positive."), TZ([-p, q], "z = (−b ± √Δ) ÷ 2a : attention au signe.")] }); },
() => { const p = nz(-5, 5), q = nz(-5, 5), cAsk = R.rand() < 0.5, b = -2 * p, c = p * p + q * q, v = cAsk ? c : b; if (Math.abs(p) === Math.abs(q)) return null;
return chk(QN("Le nombre " + M(zT(p, q)) + " est solution de " + M("z^2 + bz + c = 0") + " avec " + M("b") + " et " + M("c") + " réels. Donne " + M(cAsk ? "c" : "b") + ".", v,
"Les coefficients sont réels : l'autre solution est le conjugué " + M(zT(p, -q)) + ". " + (cAsk ? "Produit des solutions : " + M("c = (" + zT(p, q) + ")(" + zT(p, -q) + ") = " + par(p) + "^2 + " + par(q) + "^2 = " + c) : "Somme des solutions : " + M("-b = " + 2 * p) + ", donc " + M("b = " + b)) + ".",
{ ctx: cAsk ? "coefficients-c" : "coefficients-b", guide: [GZ("Autre solution ?", [p, -q], M(zT(p, -q)) + "."), GS(cAsk ? "Produit des solutions (" + M("c") + ") ?" : M("b") + " (opposé de la somme) ?", v, M(v) + ".")],
traps: cAsk ? [TR(p * p - q * q, "(a + bi)(a − bi) = a² + b²."), TR(-c, "Le produit des solutions vaut c.")] : [TR(2 * p, "La somme des solutions vaut −b."), TR(-p, "La somme des deux solutions conjuguées vaut 2a.")] })); },
() => { const a = nz(-5, 5), b = nz(-5, 5), r = R.int(2, 6), t = R.rand() < 0.5;
if (t) { const v = a + r;
return chk(QN("Dans le plan complexe, l'ensemble des points d'affixe " + M("z") + " tels que " + M("|z - (" + zT(a, b) + ")| = " + r) + " est un cercle. Quelle est la plus grande partie réelle d'un point de ce cercle ?", v,
"Cercle de centre " + M("(" + a + " \\,;\\, " + b + ")") + " et de rayon " + M(r) + " : le point le plus à droite a pour partie réelle " + M(a + " + " + r + " = " + v) + ".",
{ ctx: "lieu-cercle", guide: [GS("Partie réelle du centre ?", a, M(a) + "."), GS("Plus grande partie réelle ?", v, M(v) + ".")],
traps: [TR(a - r, "C'est le point le plus à gauche."), TR(b + r, "La partie réelle se lit sur l'axe horizontal : centre " + a + "."), TR(-a + r, "|z − (a + bi)| : le centre est (a ; b), pas (−a ; −b).")] })); }
const c = nz(-5, 5), d = nz(-5, 5); if (d === b) return null; const k = ((c * c + d * d) - (a * a + b * b)) / 2, y0 = k / (d - b); if (c === a) return null;
return QN("L'ensemble des points d'affixe " + M("z") + " tels que " + M("|z - (" + zT(a, b) + ")| = |z - (" + zT(c, d) + ")|") + " est une droite. Donne son ordonnée à l'origine (fraction acceptée).", y0,
"C'est la médiatrice de " + M("A(" + a + " \\,;\\, " + b + ")") + " et " + M("B(" + c + " \\,;\\, " + d + ")") + " : " + M(lc([2 * (c - a), 2 * (d - b)], ["x", "y"]) + " = " + (2 * k)) + " ; pour " + M("x = 0") + " : " + M("y = " + fT(y0)) + ".",
{ ctx: "lieu-mediatrice", guide: [GS("Coefficient de " + M("y") + " dans l'équation " + M(lc([2 * (c - a)], ["x"]) + " + \\ldots y = " + 2 * k) + " ?", 2 * (d - b), M(2 * (d - b)) + "."), GS("Ordonnée à l'origine ?", y0, M(fT(y0)) + ".")],
traps: [TR((b + d) / 2, "La médiatrice passe par le milieu, mais elle n'est pas horizontale : écris son équation."), TR(-y0, "Développe |z − a|² = |z − b|² avec soin (signes).")] }); },
],
3: [
() => { const n = pk([3, 4, 5, 6]), s = pk([2, 3]), R0 = s ** n, phi = pk([0.5, 1, -0.5, 1 / 3, 2 / 3, 0.25]), mod = R.rand() < 0.35;
if (mod) return QN("On résout " + M("z^{" + n + "} = " + nb(R0) + ePi(phi)) + ". Quel est le module commun des solutions ?", s, "Chaque solution a pour module " + M("\\sqrt[" + n + "]{" + nb(R0) + "} = " + s) + ".",
{ ctx: "racines-n-module", guide: [GS("Module ?", s, M(s) + ".")], traps: [TR(R0 / n, "Le module est la racine " + n + "-ième, pas une division par " + n + "."), TR(R0, "Prends la racine " + n + "-ième du module.")] });
const th0 = phi / n, small = th0 > 0 ? th0 : th0 + 2 / n;
return QPi("On résout " + M("z^{" + n + "} = " + nb(R0) + ePi(phi)) + ". Parmi les " + n + " solutions, quel est le plus petit argument strictement positif ?", small,
"Solutions " + M("z_k = " + s + "e^{i\\left(" + piT(th0) + " + \\frac{2k\\pi}{" + n + "}\\right)}") + " ; arguments espacés de " + M(piT(2 / n)) + " : le plus petit positif est " + M(piT(small)) + ".",
{ ctx: "racines-n-argument", guide: [GPi("Argument divisé par " + M(n) + " ?", th0, M(piT(th0)) + "."), GPi("Écart entre deux solutions ?", r6(2 / n), M(piT(r6(2 / n))) + "."), GPi("Plus petit argument positif ?", small, M(piT(small)) + ".")],
traps: [TR(phi * Math.PI, "On divise l'argument par " + n + "."), TR(r6(2 / n) * Math.PI, "Les solutions sont espacées de 2π ÷ " + n + ", mais la première a l'argument φ ÷ " + n + "."), TR(r6(phi / n + 2 / n) * Math.PI, "Vérifie s'il existe un argument positif plus petit.")] }); },
() => { const k = R.int(2, 5), t = pk(["i", "-i", "1", "-1"]), K = k ** 3;
const rhs = t === "i" ? zT(0, K) : t === "-i" ? zT(0, -K) : t === "1" ? String(K) : String(-K), imag = t.includes("i"), ans = t === "i" ? [0, -k] : t === "-i" ? [0, k] : t === "1" ? [k, 0] : [-k, 0];
return QZ("Résous " + M("z^3 = " + rhs) + " dans " + M("\\mathbb{C}") + ". Donne la solution " + (imag ? "imaginaire pure" : "réelle") + ".", ans,
"Module " + M("\\sqrt[3]{" + K + "} = " + k) + " ; " + (imag ? M("(" + zT(...ans) + ")^3 = " + fT(ans[1] ** 3) + "i^3 = " + rhs) + " (car " + M("i^3 = -i") + ")" : M("(" + ans[0] + ")^3 = " + rhs)) + ", donc " + M("z = " + zT(...ans)) + ". Les deux autres solutions s'obtiennent en tournant de " + M("\\frac{2\\pi}{3}") + ".",
{ ctx: "racine-cubique", guide: [GS("Module des solutions ?", k, M(k) + "."), GZ("Solution " + (imag ? "imaginaire pure" : "réelle") + " ?", ans, M(zT(...ans)) + ".")],
traps: [TZ(ans.map((x) => -x), imag ? "i³ = −i : vérifie le signe en calculant le cube." : "Le cube d'un négatif est négatif."), TZ(imag ? [k, 0] : [0, k], imag ? "On cherche la solution imaginaire pure." : "On cherche la solution réelle.")] }); },
() => { const z1 = nz(-4, 4), z2 = [nz(-4, 4), nz(-4, 4)], S = [z1 + z2[0], z2[1]], Pp = [z1 * z2[0], z1 * z2[1]];
return QZ("Le nombre " + M(z1) + " est solution de " + M("z^2 - (" + zT(...S) + ")z + " + zP(...Pp) + " = 0") + ". Trouve l'autre solution.", z2,
"La somme des solutions vaut " + M(zT(...S)) + " (coefficient de z changé de signe) : l'autre solution est " + M(zT(...S) + " - " + par(z1) + " = " + zT(...z2)) + ". Vérifie : produit " + M(z1 + " \\cdot (" + zT(...z2) + ") = " + zT(...Pp)) + ".",
{ ctx: "autre-racine", guide: [GZ("Somme des deux solutions ?", S, M(zT(...S)) + "."), GZ("Autre solution ?", z2, M(zT(...z2)) + ".")],
traps: [TZ([z2[0], -z2[1]], "Les coefficients ne sont pas réels : l'autre solution n'est pas forcément le conjugué."), TZ([S[0] + z1, S[1]], "Somme des solutions = " + zS(...S) + " : on soustrait " + z1 + "."), TZ([-z2[0], -z2[1]], "z² − Sz + P : la somme vaut S (pas −S).")] }); },
],
};


const SG = {
1: [
() => { const u1 = R.int(-20, 40), r = pk([3, 4, 5, 7, -2, -3, -4, 2.5, 1.5]), n = R.int(15, 60), v = r6(u1 + (n - 1) * r); if (!u1) return null;
return QN("Suite arithmétique de premier terme " + M("u_1 = " + u1) + " et de raison " + M("r = " + dT(r)) + ". Calcule " + M("u_{" + n + "}") + ".", v,
M("u_n = u_1 + (n - 1)r") + " : " + M("u_{" + n + "} = " + u1 + " + " + (n - 1) + " \\cdot " + par(r) + " = " + dT(v)) + ".",
{ ctx: "arith-terme", guide: [GS("Combien de fois ajoute-t-on la raison pour aller de " + M("u_1") + " à " + M("u_{" + n + "}") + " ?", n - 1, M(n - 1) + "."), GS(M("u_{" + n + "}") + " ?", v, M(dT(v)) + ".")],
traps: [TR(r6(u1 + n * r), "De \\(u_1\\) à \\(u_{" + n + "}\\), on ajoute la raison " + (n - 1) + " fois (pas " + n + ")."), TR(r6(n * r), "N'oublie pas le premier terme."), TR(r6(u1 * r ** (n - 1)), "Suite arithmétique : on ajoute la raison, on ne multiplie pas.")] }); },
() => { const q = pk([2, 3, -2, 0.5]), n = q === 0.5 ? R.int(4, 7) : R.int(5, 9), u1 = q === 0.5 ? pk([3, 5, 7]) * 2 ** (n - 1) : pk([2, 3, 5, -3, 7]), v = r6(u1 * q ** (n - 1));
return QN("Suite géométrique de premier terme " + M("u_1 = " + nb(u1)) + " et de raison " + M("q = " + dT(q)) + ". Calcule " + M("u_{" + n + "}") + ".", v,
M("u_n = u_1 \\cdot q^{n - 1}") + " : " + M("u_{" + n + "} = " + nb(u1) + " \\cdot " + par(q) + "^{" + (n - 1) + "} = " + nb(v)) + ".",
{ ctx: "geo-terme", guide: [GS("Exposant de " + M("q") + " ?", n - 1, M(n - 1) + "."), GS(M("u_{" + n + "}") + " ?", v, M(nb(v)) + ".")],
traps: [TR(r6(u1 * q ** n), "De \\(u_1\\) à \\(u_{" + n + "}\\), on multiplie " + (n - 1) + " fois par q."), TR(r6(u1 + (n - 1) * q), "Suite géométrique : on multiplie par la raison."), TR(-v, "Avec une raison négative, le signe alterne : vérifie la parité de l'exposant.")] }); },
() => { const geo = R.rand() < 0.5;
if (geo) { const q = pk([2, 3, -2, -3]), a = R.int(1, 3), gap = pk([2, 3]), u1 = pk([1, 2, 3, 5]), ua = u1 * q ** (a - 1), ub = ua * q ** gap, v = q; if (gap === 2 && q < 0) return null;
return QN("Dans une suite géométrique, " + M("u_{" + a + "} = " + nb(ua)) + " et " + M("u_{" + (a + gap) + "} = " + nb(ub)) + ". Quelle est la raison " + M("q") + " ?", v,
M("u_{" + (a + gap) + "} = u_{" + a + "} \\cdot q^{" + gap + "}") + ", donc " + M("q^{" + gap + "} = \\frac{" + nb(ub) + "}{" + nb(ua) + "} = " + q ** gap) + " et " + M("q = " + q) + ".",
{ ctx: "raison-geo", guide: [GS(M("q^{" + gap + "}") + " ?", q ** gap, M(q ** gap) + "."), GS(M("q") + " ?", q, M(q) + ".")],
traps: [TR(q ** gap, "C'est \\(q^{" + gap + "}\\) : prends la racine."), TR(r6((ub - ua) / gap), "Suite géométrique : on divise les termes, on ne les soustrait pas."), TR(-q, "Vérifie le signe avec \\(u_{" + a + "}\\) et \\(u_{" + (a + gap) + "}\\).")] }); }
const r = pk([3, 4, 6, -5, 2.5]), a = R.int(2, 6), b = a + R.int(4, 9), ua = R.int(-10, 30), ub = r6(ua + (b - a) * r);
return QN("Dans une suite arithmétique, " + M("u_{" + a + "} = " + ua) + " et " + M("u_{" + b + "} = " + dT(ub)) + ". Quelle est la raison " + M("r") + " ?", r,
M("u_{" + b + "} - u_{" + a + "} = (" + b + " - " + a + ")r") + " : " + M("r = \\frac{" + dT(r6(ub - ua)) + "}{" + (b - a) + "} = " + dT(r)) + ".",
{ ctx: "raison-arith", guide: [GS(M("u_{" + b + "} - u_{" + a + "}") + " ?", r6(ub - ua), M(dT(r6(ub - ua))) + "."), GS(M("r") + " ?", r, M(dT(r)) + ".")],
traps: [TR(r6((ub - ua) / (b - a + 1)), "Entre \\(u_{" + a + "}\\) et \\(u_{" + b + "}\\), il y a " + (b - a) + " pas (pas " + (b - a + 1) + ")."), TR(r6(ub - ua), "Divise par le nombre de pas, " + (b - a) + ".")] }); },
],
2: [
() => { const c = pk([["Les gradins d'une salle : la première rangée compte", "places, chaque rangée en a", "de plus que la précédente. Combien de places en tout dans les", "rangées ?", "gradins"], ["Un coureur s'entraîne : le premier jour, il court", "minutes, puis chaque jour", "minutes de plus. Combien de minutes en tout sur les", "premiers jours ?", "course"], ["Une élève épargne : le premier mois, elle met de côté", "CHF, puis chaque mois", "CHF de plus. Combien a-t-elle épargné en tout après", "mois ?", "epargne"]]);
const u1 = R.int(12, 30), r = R.int(2, 5), n = R.int(12, 30), un = u1 + (n - 1) * r, S = (n * (u1 + un)) / 2;
return QN(c[0] + " " + u1 + " " + c[1] + " " + r + " " + c[2] + " " + n + " " + c[3], S,
"Suite arithmétique : " + M("u_{" + n + "} = " + u1 + " + " + (n - 1) + " \\cdot " + r + " = " + un) + " ; " + M("S = \\frac{" + n + "(u_1 + u_{" + n + "})}{2} = \\frac{" + n + " \\cdot " + (u1 + un) + "}{2} = " + nb(S)) + ".",
{ ctx: "somme-arith-" + c[4], guide: [GS("Dernier terme " + M("u_{" + n + "}") + " ?", un, M(un) + "."), GS("Somme ?", S, M(nb(S)) + ".")],
traps: [TR(n * u1, "Les termes augmentent : la somme est n × (premier + dernier) ÷ 2."), TR(n * (u1 + un), "N'oublie pas de diviser par 2."), TR((n * (u1 + u1 + n * r)) / 2, "Le dernier terme est u₁ + (n − 1)r.")] }); },
() => { const c = pk([["Un message est transféré : le premier jour,", "personnes le reçoivent ; chaque jour, chacune le transmet à", "nouvelles personnes. Combien de personnes l'ont reçu en tout après", "jours ?", "message"], ["Sur un échiquier, on pose", "grains sur la première case, puis on multiplie par", "à chaque case. Combien de grains en tout sur les", "premières cases ?", "grains"], ["Une plante a", "feuilles la première semaine ; leur nombre est multiplié par", "chaque semaine. Combien de feuilles sont apparues en tout en", "semaines ?", "plante"]]);
const u1 = pk([2, 3, 5]), q = pk([2, 3]), n = R.int(5, 9), S = (u1 * (q ** n - 1)) / (q - 1);
return QN(c[0] + " " + u1 + " " + c[1] + " " + q + " " + c[2] + " " + n + " " + c[3], S,
"Suite géométrique de raison " + M(q) + " : " + M("S = u_1 \\cdot \\frac{q^n - 1}{q - 1} = " + u1 + " \\cdot \\frac{" + q + "^{" + n + "} - 1}{" + (q - 1) + "} = " + nb(S)) + ".",
{ ctx: "somme-geo-" + c[4], guide: [GS(M(q + "^{" + n + "}") + " ?", q ** n, M(nb(q ** n)) + "."), GS("Somme ?", S, M(nb(S)) + ".")],
traps: [TR(u1 * q ** (n - 1), "C'est le dernier terme ; on demande la somme."), TR((u1 * (q ** (n + 1) - 1)) / (q - 1), "Il y a " + n + " termes : exposant " + n + "."), TR(u1 * n * q, "Suite géométrique : utilise la formule de la somme.")] }); },
() => { const u1 = pk([100, 200, 500, 800, 50]), q = pk([1.05, 1.08, 1.1, 1.2, 1.5, 2]), S = u1 * pk([3, 5, 10, 20]), n = Math.floor(Math.log(S / u1) / Math.log(q)) + 2; if (u1 * q ** (n - 2) > S || u1 * q ** (n - 1) <= S) return null;
return QN("Suite géométrique : " + M("u_1 = " + u1) + ", " + M("q = " + dT(q)) + ". À partir de quel rang " + M("n") + " a-t-on " + M("u_n > " + nb(S)) + " ?", n,
M(u1 + " \\cdot " + dT(q) + "^{n - 1} > " + nb(S) + " \\iff n - 1 > \\frac{\\ln(" + nb(S / u1) + ")}{\\ln(" + dT(q) + ")} \\approx " + dT(Math.log(S / u1) / Math.log(q), 2)) + " ; donc " + M("n = " + n) + ".",
{ ctx: "seuil", guide: [GS(M("\\frac{\\ln(" + nb(S / u1) + ")}{\\ln(" + dT(q) + ")}") + " (" + RND[0.01] + ") ?", Math.log(S / u1) / Math.log(q), M("\\approx " + dT(Math.log(S / u1) / Math.log(q), 2)) + ".", 0.01), GS("Rang " + M("n") + " ?", n, M(n) + ".")],
traps: [TR(n - 1, "C'est n − 1 qui dépasse " + dS(Math.log(S / u1) / Math.log(q), 2) + " : ajoute 1."), TR(n + 1, "Vérifie : \\(u_{" + n + "}\\) dépasse déjà " + S + "."), TR(Math.ceil(S / u1), "Utilise le logarithme pour isoler l'exposant.")] }); },
],
3: [
() => { const u1 = R.int(2, 9), r = pk([2, 3, 4]), n = R.int(10, 30), S = (n * (2 * u1 + (n - 1) * r)) / 2;
return QN("Suite arithmétique : " + M("u_1 = " + u1) + ", " + M("r = " + r) + ". Combien de termes faut-il additionner pour obtenir " + M("S_n = " + nb(S)) + " ?", n,
M("S_n = \\frac{n(2u_1 + (n - 1)r)}{2}") + " : " + M(r + "n^2" + (2 * u1 - r ? " + " + (2 * u1 - r) + "n" : "") + " - " + 2 * S + " = 0")  + " ; la solution positive est " + M("n = " + n) + ".",
{ ctx: "nombre-termes", guide: [GS("Équation " + M(r + "n^2" + (2 * u1 - r ? " + " + (2 * u1 - r) + "n" : "") + " - c = 0") + " : que vaut " + M("c = 2S_n") + " ?", 2 * S, M(nb(2 * S)) + "."), GS(M("n") + " (solution positive) ?", n, M(n) + ".")],
traps: [TR(Math.round(S / u1), "Les termes augmentent : résous l'équation du second degré."), TR(Math.round(Math.sqrt(S)), "Résous r·n² + (2u₁ − r)·n − 2S = 0."), TR(n + 1, "Vérifie avec la formule de la somme.")] }); },
() => { const D = pk([1000, 1200, 1500, 2000, 2400]), t = pk([0.01, 0.015, 0.02, 0.025]), n = R.int(5, 15), V = (D * ((1 + t) ** n - 1)) / t;
return QR("Chaque 1er janvier, on verse " + M(nb(D)) + " CHF sur un compte rémunéré à " + M(dT(t * 100) + "\\,\\%") + " par an (intérêts composés). Combien vaut le compte juste après le " + n + "e versement (" + RND[0.01] + ") ?", V, 0.01,
"Le premier versement a gagné des intérêts pendant " + M(n - 1) + " ans, …, le dernier pas encore : " + M("S = " + nb(D) + " \\cdot \\frac{" + dT(1 + t) + "^{" + n + "} - 1}{" + dT(t) + "} \\approx " + dT(rd(V, 0.01), 2)) + " CHF.",
{ ctx: "epargne", guide: [GS("Valeur du premier versement après " + M(n - 1) + " ans (" + RND[0.01] + ") ?", D * (1 + t) ** (n - 1), M("\\approx " + dT(rd(D * (1 + t) ** (n - 1), 0.01), 2)) + ".", 0.01), GS("Somme des " + M(n) + " termes (" + RND[0.01] + ") ?", V, M("\\approx " + dT(rd(V, 0.01), 2)) + ".", 0.01)],
traps: [TR(n * D, "Les intérêts s'ajoutent : c'est une somme géométrique de raison " + dS(1 + t) + "."), TR(D * (1 + t) ** n, "C'est la valeur d'un seul versement."), TR((D * ((1 + t) ** (n + 1) - 1)) / t, "Il y a " + n + " versements : exposant " + n + ".")] }); },
() => { const a = pk([2, 3, 0.5]), l = nz(-6, 6), u0 = l + nz(-4, 4) * (a === 0.5 ? 8 : 1), b = r6(l * (1 - a)), n = a === 0.5 ? R.int(2, 3) : R.int(3, 5), v = r6(l + (u0 - l) * a ** n); if (!b || u0 === l) return null;
return QN("On définit " + M("u_0 = " + u0) + " et " + M("u_{n + 1} = " + dT(a) + "u_n " + (b < 0 ? "- " + dT(-b) : "+ " + dT(b))) + ". En posant " + M("v_n = u_n - " + par(l)) + " (suite géométrique), calcule " + M("u_{" + n + "}") + ".", v,
"Point fixe " + M("\\ell = " + dT(a) + "\\ell " + (b < 0 ? "- " + dT(-b) : "+ " + dT(b)) + " \\iff \\ell = " + l) + " ; " + M("v_n = u_n - \\ell") + " est géométrique de raison " + M(dT(a)) + " et " + M("v_0 = " + (u0 - l)) + " : " + M("u_{" + n + "} = " + l + " + " + par(u0 - l) + " \\cdot " + dT(a) + "^{" + n + "} = " + dT(v)) + ".",
{ ctx: "arithmetico-geometrique", guide: [GS(M("v_0 = u_0 - " + par(l)) + " ?", u0 - l, M(u0 - l) + "."), GS(M("v_{" + n + "} = v_0 \\cdot " + dT(a) + "^{" + n + "}") + " ?", r6((u0 - l) * a ** n), M(dT(r6((u0 - l) * a ** n))) + "."), GS(M("u_{" + n + "}") + " ?", v, M(dT(v)) + ".")],
traps: [TR(r6((u0 - l) * a ** n), "C'est \\(v_{" + n + "}\\) : \\(u_n = v_n + " + l + "\\)."), TR(r6(u0 * a ** n), "La suite u n'est pas géométrique (à cause du + " + dS(b) + ") : passe par v."), TR(r6(l + (u0 - l) * a ** (n - 1)), "\\(v_n = v_0·q^n\\) (on part de l'indice 0).")] }); },
],
};


const SE = {
1: [
() => { const a = pk([2, 3, 4, 5, 6, 8, 9, 12]), q = pk([0.5, 0.25, 0.2, -0.5, 1 / 3, 2 / 3, 0.75, -1 / 3]), S = a / (1 - q);
return QN("Calcule la somme de la série géométrique " + M(a + " + " + par(a * q) + " + " + par(r6(a * q * q)) + " + \\ldots") + " (raison " + M(fT(q)) + ", fraction acceptée).", S,
M("|q| < 1") + " : la série converge et " + M("S = \\frac{u_0}{1 - q} = \\frac{" + a + "}{1 - " + par(q) + "} = " + fT(S)) + ".",
{ ctx: "somme-infinie", guide: [GS(M("1 - q") + " ?", r6(1 - q), M(fT(r6(1 - q))) + "."), GS("Somme ?", S, M(fT(S)) + ".")],
traps: [TR(a / (1 + q), "S = u₀ ÷ (1 − q)."), TR(a * q / (1 - q), "Le premier terme est " + a + " (il compte aussi)."), TR(a / q, "S = u₀ ÷ (1 − q).")] }); },
() => { const two = R.rand() < 0.6, ab = two ? R.int(10, 98) : R.int(1, 9); if (ab % 11 === 0 || (two && ab < 10)) return null; const pre = R.rand() < 0.4 ? R.int(1, 9) : 0, d = two ? 99 : 9, v = r6(pre / 10 + (pre ? ab / (10 * d) : ab / d));
const tx = pre ? "0{,}" + pre + "\\overline{" + ab + "}" : "0{,}\\overline{" + ab + "}";
return QN("Écris le nombre périodique " + M(tx) + " sous forme de fraction irréductible.", v,
M(pre ? tx + " = \\frac{" + pre + "}{10} + \\frac{1}{10} \\cdot 0{,}\\overline{" + ab + "}" : tx) + " ; " + M("0{,}\\overline{" + ab + "} = \\frac{" + ab + "}{" + nb(10 ** (two ? 2 : 1)) + "} \\cdot \\frac{1}{1 - \\frac{1}{" + nb(10 ** (two ? 2 : 1)) + "}} = \\frac{" + ab + "}{" + d + "}") + (pre ? "" : "") + " ; résultat " + M(fT(v)) + ".",
{ ctx: pre ? "periodique-decale" : "periodique", guide: [GS(M("0{,}\\overline{" + ab + "}") + " en fraction ?", ab / d, M(fT(ab / d)) + "."), GS("Résultat ?", v, M(fT(v)) + ".")],
traps: [TR(pre ? pre / 10 + ab / (10 * 10 ** (two ? 2 : 1)) : ab / 10 ** (two ? 2 : 1), "La période se répète sans fin : c'est une série géométrique de raison 1/" + (two ? 100 : 10) + "."), TR(pre ? pre / 10 + ab / d : ab / (d + 1), pre ? "La période commence au 2e chiffre après la virgule : divise aussi par 10." : "Divise par " + d + " (autant de 9 que de chiffres dans la période).")] }); },
() => { const h = pk([1, 1.5, 2, 3, 4]), q = pk([0.5, 0.6, 0.75, 0.8, 0.4]), D = h + (2 * h * q) / (1 - q);
return QN("On lâche une balle d'une hauteur de " + M(dT(h) + "\\text{ m}") + ". À chaque rebond, elle remonte à " + M(pct(q, 0)) + " de la hauteur précédente. Quelle distance totale (montées et descentes) parcourt-elle avant de s'arrêter (en m, fraction acceptée) ?", D,
"Descente " + M(dT(h)) + ", puis chaque rebond compte deux fois (montée et descente) : " + M(dT(h) + " + 2 \\cdot \\frac{" + dT(h) + " \\cdot " + dT(q) + "}{1 - " + dT(q) + "} = " + fT(D)) + " m.",
{ ctx: "balle", guide: [GS("Somme des hauteurs des rebonds " + M(dT(h * q) + " + " + dT(r6(h * q * q)) + " + \\ldots") + " ?", (h * q) / (1 - q), M(fT((h * q) / (1 - q))) + "."), GS("Distance totale ?", D, M(fT(D)) + " m.")],
traps: [TR(h / (1 - q), "Chaque rebond est parcouru deux fois (montée et descente)."), TR((2 * h) / (1 - q), "La première chute n'est parcourue qu'une fois."), TR((h * q) / (1 - q), "Ajoute la première chute et compte chaque rebond deux fois.")] }); },
],
2: [
() => { const k = pk([2, 3, 4, 5, 6]), S = pk([2, 3, 4, 5, 1.5, 2.5]), x = r6(k * (1 - 1 / S)); if (!x) return null;
return QN("Pour quelle valeur de " + M("x") + " (avec " + M("|x| < " + k) + ") a-t-on " + M("\\sum_{n = 0}^{+\\infty} \\left(\\frac{x}{" + k + "}\\right)^n = " + dT(S)) + " ? (fraction acceptée)", x,
"Série géométrique de raison " + M("\\frac{x}{" + k + "}") + " : " + M("\\frac{1}{1 - \\frac{x}{" + k + "}} = " + dT(S)) + ", donc " + M("1 - \\frac{x}{" + k + "} = " + fT(1 / S)) + " et " + M("x = " + fT(x)) + ".",
{ ctx: "parametre", guide: [GS("Raison " + M("\\frac{x}{" + k + "}") + " ?", r6(1 - 1 / S), M(fT(r6(1 - 1 / S))) + "."), GS(M("x") + " ?", x, M(fT(x)) + ".")],
traps: [TR(r6(1 - 1 / S), "C'est x ÷ " + k + " : multiplie par " + k + "."), TR(r6(k * (S - 1)), "Somme = 1 ÷ (1 − q) : isole q correctement."), TR(r6(k / S), "1 − x/" + k + " = 1/" + dS(S) + ".")] }); },
() => { const c = pk([2, 3, 4, 5]), d = pk([3, 5, 7, 2]), p = pk([1, 2, 3]), L = c / d; if (c === d || c % d === 0) return null;
return QN("Pour la série de terme général " + M("a_n = \\frac{n^{" + p + "} \\cdot " + c + "^n}{" + d + "^n}") + ", calcule " + M("\\lim_{n \\to +\\infty} \\frac{a_{n + 1}}{a_n}") + " (critère de d'Alembert ; fraction acceptée).", L,
M("\\frac{a_{n + 1}}{a_n} = \\left(\\frac{n + 1}{n}\\right)^{" + p + "} \\cdot \\frac{" + c + "}{" + d + "} \\to \\frac{" + c + "}{" + d + "}") + " ; " + (L < 1 ? "limite < 1 : la série converge." : "limite > 1 : la série diverge."),
{ ctx: "dalembert", guide: [GS("Limite de " + M("\\left(\\frac{n + 1}{n}\\right)^{" + p + "}") + " ?", 1, M(1) + "."), GS("Limite du quotient ?", L, M(fT(L)) + ".")],
traps: [TR(d / c, "\\(a_{n+1} ÷ a_n\\) : " + c + "ⁿ⁺¹ ÷ " + c + "ⁿ = " + c + " au numérateur."), TR(r6((2 ** p) * L), "(n + 1)/n tend vers 1, donc sa puissance aussi."), TR(0, "Le facteur polynomial tend vers 1 dans le quotient ; il reste " + c + "/" + d + ".")] }); },
() => { const a = pk([1, 2, 5, 10]), q = pk([0.5, 0.8, 0.9, 0.6, 0.75]), eps = pk([0.01, 0.001]), S = a / (1 - q), n = Math.ceil(Math.log((eps * (1 - q)) / a) / Math.log(q)); if (n < 2) return null;


const A0 = a === 1 ? "" : a + " \\cdot ", ec = (m) => (a * q ** m) / (1 - q), ke = eps === 0.01 ? 4 : 5;
return QN("Série " + M("\\sum_{k = 0}^{+\\infty} " + A0 + dT(q) + "^k") + " de somme " + M("S") + " ; " + M("S_n") + " est la somme de ses " + M("n") + " premiers termes (de " + M("k = 0") + " à " + M("k = n - 1") + "). L'écart entre la somme et cette somme partielle vaut " + M("S - S_n = \\frac{" + A0 + dT(q) + "^n}{1 - " + dT(q) + "}") + ". Quel est le plus petit " + M("n") + " pour lequel cet écart est inférieur à " + M(dT(eps)) + " ?", n,
M("S = \\frac{" + a + "}{1 - " + dT(q) + "} = " + dT(S, 2)) + ". On cherche " + M("n") + " tel que " + M("\\frac{" + A0 + dT(q) + "^n}{" + dT(r6(1 - q)) + "} < " + dT(eps) + " \\iff n > \\frac{\\ln(" + dT(r6((eps * (1 - q)) / a), 6) + ")}{\\ln(" + dT(q) + ")} \\approx " + dT(Math.log((eps * (1 - q)) / a) / Math.log(q), 2)) + " (on divise par " + M("\\ln(" + dT(q) + ") < 0") + " : le sens change) ; " + M("n = " + n) + ". Contrôle de l'écart : pour " + M("n = " + n) + ", " + M("S - S_{" + n + "} \\approx " + dT(ec(n), ke) + " < " + dT(eps)) + " ; pour " + M("n = " + (n - 1)) + ", " + M("S - S_{" + (n - 1) + "} \\approx " + dT(ec(n - 1), ke) + " \\geq " + dT(eps)) + ".",
{ ctx: "rang-precision", guide: [GS("Borne " + M("\\frac{\\ln(\\ldots)}{\\ln(" + dT(q) + ")}") + " (" + RND[0.01] + ") ?", Math.log((eps * (1 - q)) / a) / Math.log(q), M("\\approx " + dT(Math.log((eps * (1 - q)) / a) / Math.log(q), 2)) + ".", 0.01), GS(M("n") + " ?", n, M(n) + " : l'écart " + M("S - S_{" + n + "} \\approx " + dT(ec(n), ke)) + " est bien inférieur à " + M(dT(eps)) + ".")],
traps: [TR(n - 1, "Il faut un écart strictement inférieur : avec n − 1, l'écart vaut environ " + dS(ec(n - 1), ke) + "."), TR(Math.ceil(Math.log(eps / a) / Math.log(q)), "N'oublie pas le facteur 1 ÷ (1 − q)."), TR(n + 1, "n = " + n + " suffit déjà.")] }); },
],
3: [
() => { const koch = R.rand() < 0.5;
if (koch) { const A0 = pk([9, 18, 27, 45, 90]), A = (8 * A0) / 5;
return QN("Flocon de Koch : on part d'un triangle équilatéral d'aire " + M(A0 + "\\text{ cm}^2") + ". À chaque étape, sur chaque côté, on ajoute un triangle d'aire " + M("\\frac{1}{9}") + " de celle des triangles ajoutés à l'étape précédente, et le nombre de côtés est multiplié par 4. À la première étape, on ajoute 3 triangles d'aire " + M("\\frac{" + A0 + "}{9}") + ". Quelle est l'aire limite (en cm², fraction acceptée) ?", A,
"Aires ajoutées : " + M("\\frac{" + A0 + "}{3}\\left(1 + \\frac{4}{9} + \\left(\\frac{4}{9}\\right)^2 + \\ldots\\right) = \\frac{" + A0 + "}{3} \\cdot \\frac{9}{5} = " + fT((3 * A0) / 5)) + " ; total " + M(A0 + " + " + fT((3 * A0) / 5) + " = " + fT(A)) + ".",
{ ctx: "flocon", guide: [GS("Aire ajoutée à la première étape ?", A0 / 3, M(fT(A0 / 3)) + "."), GS("Raison de la suite des aires ajoutées ?", 4 / 9, M("\\frac{4}{9}") + " (4 fois plus de triangles, 9 fois plus petits)."), GS("Aire limite ?", A, M(fT(A)) + ".")],
traps: [TR(A0 + (A0 / 3) / (1 - 1 / 9), "Le nombre de triangles est multiplié par 4 : raison 4/9."), TR((A0 / 3) / (1 - 4 / 9), "Ajoute l'aire du triangle de départ."), TR(A0 / (1 - 4 / 9), "Le premier ajout vaut A₀ ÷ 3, puis raison 4/9.")] }); }
const c = pk([4, 6, 8, 10, 12]), A = 2 * c * c;
return QN("On dessine un carré de côté " + M(c + "\\text{ cm}") + ", puis le carré dont les sommets sont les milieux de ses côtés, et ainsi de suite sans fin. Quelle est la somme des aires de tous les carrés (en cm²) ?", A,
"Chaque carré a une aire deux fois plus petite que le précédent : " + M(c * c + " \\cdot \\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\ldots\\right) = " + c * c + " \\cdot 2 = " + A) + ".",
{ ctx: "carres-imbriques", guide: [GS("Aire du deuxième carré ?", (c * c) / 2, M(fT((c * c) / 2)) + "."), GS("Somme des aires ?", A, M(A) + ".")],
traps: [TR((4 * c * c) / 3, "Chaque aire est la moitié de la précédente (raison 1/2, pas 1/4)."), TR(c * c, "Additionne les aires de tous les carrés."), TR(4 * c * 2, "On additionne des aires, pas des périmètres.")] }); },
() => { const N = R.int(9, 99), two = R.rand() < 0.5, v = two ? 0.5 * (1.5 - 1 / (N + 1) - 1 / (N + 2)) : N / (N + 1);
return QN("Calcule " + M(two ? "\\sum_{n = 1}^{" + N + "} \\frac{1}{n(n + 2)}" : "\\sum_{n = 1}^{" + N + "} \\frac{1}{n(n + 1)}") + " (fraction acceptée).", v,
(two ? M("\\frac{1}{n(n + 2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)") + " : presque tout se simplifie, il reste " + M("\\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{" + (N + 1) + "} - \\frac{1}{" + (N + 2) + "}\\right)") : M("\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}") + " : somme télescopique, il reste " + M("1 - \\frac{1}{" + (N + 1) + "}")) + " " + M("= " + fT(v)) + ".",
{ ctx: two ? "telescopique-2" : "telescopique", guide: [GS(two ? "Coefficient " + M("c") + " dans " + M("\\frac{1}{n(n + 2)} = c\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)") + " ?" : "Premier terme qui reste, " + M("\\frac{1}{1}") + " ?", two ? 0.5 : 1, M(two ? "\\frac{1}{2}" : "1") + "."), GS("Somme ?", v, M(fT(v)) + ".")],
traps: [TR(two ? 1.5 - 1 / (N + 1) - 1 / (N + 2) : 1, two ? "N'oublie pas le facteur 1/2." : "C'est la somme infinie ; ici on s'arrête à n = " + N + "."), TR(two ? 0.75 : 1 / (N + 1), two ? "C'est la somme infinie ; ici on s'arrête à n = " + N + "." : "Il reste 1 − 1/(N + 1)."), TR(two ? 0.5 * (1 - 1 / (N + 2)) : (N - 1) / N, "Écris les premiers et derniers termes : lesquels ne se simplifient pas ?")] }); },
() => { const t = pk(["exp", "geo", "ln"]), a = pk([2, 3, -2, -3]), k = R.int(2, 5), fact = (m) => (m <= 1 ? 1 : m * fact(m - 1)); let v, fx, sol;
if (t === "exp") { v = a ** k / fact(k); fx = "e^{" + a + "x}"; sol = M("e^{u} = \\sum \\frac{u^k}{k!}") + " avec " + M("u = " + a + "x") + " : coefficient " + M("\\frac{" + par(a) + "^{" + k + "}}{" + k + "!} = " + fT(v)); }
else if (t === "geo") { v = a ** k; fx = "\\frac{1}{1 " + (a < 0 ? "+ " + -a : "- " + a) + "x}"; sol = M("\\frac{1}{1 - u} = 1 + u + u^2 + \\ldots") + " avec " + M("u = " + a + "x") + " : coefficient " + M(par(a) + "^{" + k + "} = " + v); }
else { v = ((-1) ** (k + 1) * a ** k) / k; fx = "\\ln(1 " + (a < 0 ? "- " + -a : "+ " + a) + "x)"; sol = M("\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\ldots") + " avec " + M("u = " + a + "x") + " : coefficient " + M(fT(v)); }
return QN("Dans le développement de Mac-Laurin de " + M("f(x) = " + fx) + ", quel est le coefficient de " + M("x^{" + k + "}") + " ? (fraction acceptée)", v, sol + ".",
{ ctx: "maclaurin-" + t, guide: [GS("Coefficient de " + M("x^{" + k + "}") + " ?", v, M(fT(v)) + ".")],
traps: [TR(t === "exp" ? a ** k : t === "geo" ? a ** k / fact(k) : a ** k / k, t === "exp" ? "N'oublie pas la factorielle : uᵏ/k!." : t === "geo" ? "Pour 1/(1 − u), les coefficients sont uᵏ, sans factorielle." : "Les signes alternent : (−1)ᵏ⁺¹·uᵏ/k."), TR(t === "exp" ? a / fact(k) : t === "geo" ? -(a ** k) : -v, "Le facteur " + a + " est élevé à la puissance " + k + "."), TR(t === "exp" ? 1 / fact(k) : t === "geo" ? a * k : a ** k / fact(k), "Remplace u par " + a + "x dans le développement connu.")] }); },
],
};

const PROBSX = {
statdesc: [() => { const o = sdClasses(); return P("On a relevé " + o.c[0] + " " + o.N + " " + o.c[1] + " (classes de largeur " + o.w + ").", [["a) Effectif total", o.N], ["b) Moyenne, avec les centres des classes (au centième)", rd(o.m, 0.01), 0.01], ["c) Écart-type (au centième)", rd(o.sd, 0.01), 0.01]],
["Centres des classes : " + o.ce.join(" ; ") + ".", "σ = √(moyenne des carrés − carré de la moyenne)."],
"a) " + M(o.N) + " ; b) " + M("\\bar x = \\frac{" + nb(o.S) + "}{" + o.N + "} \\approx " + dT(o.m, 2)) + " ; c) " + M("\\sigma \\approx " + dT(o.sd, 2)) + ".", o.tab); }],
intsubst: [() => { const T = pk([2, 3, 4]), q = pk([1, 4, 5, 9]), U = T * T + q, dT_ = (6 * T) / U, V = 3 * Math.log(U / q);
return P("Le débit d'une fuite vaut d(t) = 6t ÷ (t² + " + q + ") litres par minute. On calcule le volume perdu entre t = 0 et t = " + T + " minutes avec la substitution u = t² + " + q + ".", [["a) Débit à t = " + T + " (L/min, au centième)", dT_, 0.01], ["b) Borne du haut u(" + T + ")", U], ["c) Volume perdu (L, au centième)", V, 0.01]],
["du = 2t dt, donc 6t dt = 3 du.", "∫ 3 du/u = 3 ln(u)."],
"a) " + M("\\frac{" + 6 * T + "}{" + U + "} \\approx " + dT(rd(dT_, 0.01))) + " ; b) " + M(T + "^2 + " + q + " = " + U) + " ; c) " + M("3\\int_{" + q + "}^{" + U + "} \\frac{du}{u} = 3\\ln\\left(" + fT(U / q) + "\\right) \\approx " + dT(rd(V, 0.01))) + " L.");
}],

appllin: [() => { const b = pk([2, 3, -2]), m = pk([-3, -2, 2, 3]), a = -b * m, k = pk([2, 3, -2]);
return P("L'application linéaire " + M("f") + " a pour matrice " + M("A = \\begin{pmatrix} " + a + " & " + b + " \\\\ " + k * a + " & " + k * b + " \\end{pmatrix}") + "." , [["a) Le noyau est engendré par (1 ; m) : m", m], ["b) L'image est la droite y = px : p", k], ["c) Image de (1 ; 1) : première coordonnée", a + b], ["d) Image de (1 ; 1) : seconde coordonnée", k * (a + b)]], ["det A = 0 : les deux lignes sont proportionnelles.", "Noyau : " + a + " + (" + b + ")m = 0 ; image : engendrée par la première colonne (" + a + " ; " + k * a + ")."], "a) " + M(a + " + " + (b < 0 ? "(" + b + ")" : b) + " \\cdot m = 0") + ", donc " + M("m = " + m) + " ; b) " + M("p = " + k * a + " \\div " + (a < 0 ? "(" + a + ")" : a) + " = " + k) + " ; c) " + M("A\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} " + (a + b) + " \\\\ " + k * (a + b) + " \\end{pmatrix}") + " : première coordonnée " + M(a + b) + ", d) seconde " + M(k * (a + b)) + " : l'image est bien sur la droite " + M("y = " + k + "x") + ".");
}],
bayes: [() => { const rdd = (v, r) => +(Math.round(+(v / r).toFixed(8)) * r).toFixed(6), [cx, p, s, f, txt, c2] = pk([["depistage", pk([0.5, 1, 2]), pk([95, 98, 99]), pk([2, 3, 5]), "Un laboratoire teste un nouveau dépistage : # % de la population est porteuse d'un virus. Le test est positif chez # % des porteurs et chez # % des non-porteurs.", "Après un second test positif (indépendant), P(porteur) en % (au dixième)"],
["spam", pk([20, 30, 40]), pk([90, 95, 97]), pk([1, 2, 4]), "Dans une messagerie, # % des courriels reçus sont des spams. Le filtre marque comme spam # % des spams et, par erreur, # % des courriels normaux.", "Un second filtre indépendant, identique, marque aussi ce courriel : P(spam) en % (au dixième)"],
["qualite", pk([2, 3, 4]), pk([90, 95, 98]), pk([1, 2, 3]), "Dans une usine, # % des pièces sont défectueuses. Un détecteur signale # % des pièces défectueuses et, à tort, # % des pièces correctes.", "Un second détecteur indépendant, identique, signale aussi la pièce : P(défectueuse) en % (au dixième)"]]);
const P0 = p / 100, S = s / 100, F = f / 100, pos = P0 * S + (1 - P0) * F, b = (P0 * S) / pos, c = (P0 * S * S) / (P0 * S * S + (1 - P0) * F * F), qs = ["P(positif)", "P(porteur sachant positif)"], L = cx === "spam" ? ["P(marqué)", "P(spam sachant marqué)"] : cx === "qualite" ? ["P(signalée)", "P(défectueuse sachant signalée)"] : qs;
let i = 0; const q = txt.replace(/#/g, () => nb([p, s, f][i++]));
return Object.assign(P(q, [["a) " + L[0] + ", en % (au centième)", rdd(100 * pos, 0.01), 0.01], ["b) " + L[1] + ", en % (au dixième)", rdd(100 * b, 0.1), 0.1], ["c) " + c2, rdd(100 * c, 0.1), 0.1]],
["Probabilités totales : " + dT(P0) + " · " + dT(S).replace("{,}", ",") + " + " + dT(1 - P0).replace("{,}", ",") + " · " + dT(F).replace("{,}", ",") + ".", "Pour c), remplace la proportion de départ par le résultat de b), ou mets les deux probabilités au carré."].map((t) => t.replace(/\{,\}/g, ",")),
"a) " + M(dT(P0 * S, 6) + " + " + dT((1 - P0) * F, 6) + " = " + dT(pos, 6)) + ", soit " + M(dT(rdd(100 * pos, 0.01)) + "\\,\\%") + " ; b) " + M("\\frac{" + dT(P0 * S, 6) + "}{" + dT(pos, 6) + "} \\approx " + dT(rdd(100 * b, 0.1)) + "\\,\\%") + " ; c) " + M("\\frac{" + dT(P0) + " \\cdot " + dT(S) + "^2}{" + dT(P0) + " \\cdot " + dT(S) + "^2 + " + dT(1 - P0) + " \\cdot " + dT(F) + "^2} \\approx " + dT(rdd(100 * c, 0.1)) + "\\,\\%") + " : un seul signal ne suffit pas toujours, deux changent beaucoup."), { ctx: cx }); }],
syslin: [() => { const [cx, it, pr, tot] = pk([["boulangerie", [["croissant", "croissants"], ["pain au chocolat", "pains au chocolat"], ["tresse", "tresses"]], [1.5, 2, 2.5, 3, 3.5, 4], "CHF"],
["cinema", [["billet adulte", "billets adultes"], ["billet enfant", "billets enfants"], ["billet senior", "billets seniors"]], [10, 12, 14, 15, 16, 18], "CHF"],
["papeterie", [["cahier", "cahiers"], ["stylo", "stylos"], ["classeur", "classeurs"]], [1.5, 2, 2.5, 3, 4.5, 5], "CHF"]]);
let A, X, D; do { A = [0, 1, 2].map(() => [0, 1, 2].map(() => R.int(1, 4))); X = [pk(pr), pk(pr), pk(pr)]; D = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); } while (D === 0 || Math.abs(D) > 30 || new Set(X).size < 2);
const B = A.map((r) => r6(r[0] * X[0] + r[1] * X[1] + r[2] * X[2])), jr = ["Lundi", "mardi", "mercredi"], w = (n, k) => n + " " + (n > 1 ? it[k][1] : it[k][0]);
const ln = A.map((r, i) => jr[i] + " : " + w(r[0], 0) + ", " + w(r[1], 1) + " et " + w(r[2], 2) + " coûtent " + nb(B[i]) + " CHF").join(" ; "), mat = "\\begin{pmatrix} " + A.map((r) => r.join(" & ")).join(" \\\\ ") + " \\end{pmatrix}";
return Object.assign(P((cx === "cinema" ? "Un cinéma vend des billets adultes, enfants et seniors. " : cx === "papeterie" ? "Une papeterie vend des cahiers, des stylos et des classeurs. " : "Une boulangerie vend des croissants, des pains au chocolat et des tresses. ") + ln + ".",
[["a) Déterminant du système", D], ["b) Prix d'un " + it[0][0] + " (CHF)", X[0], 0.01], ["c) Prix d'un" + (cx === "boulangerie" ? "e " : " ") + it[2][0] + " (CHF)", X[2], 0.01]],
["Système 3 × 3 : x = " + it[0][0] + ", y = " + it[1][0] + ", z = " + it[2][0] + ".", "Cramer : x = Dx ÷ D."],
"a) " + M("\\det" + mat + " = " + D) + " ; b) " + M("x = \\frac{D_x}{D} = " + nb(X[0])) + " CHF ; c) " + M("z = \\frac{D_z}{D} = " + nb(X[2])) + " CHF (et " + M("y = " + nb(X[1])) + " CHF)."), { ctx: cx }); }],
bases: [() => { let u, v, w1, w3, al, be, ga, c0, cm; do { u = [R.int(-2, 3), R.int(-2, 3), R.int(-2, 3)]; v = [R.int(-2, 3), R.int(-2, 3), R.int(-2, 3)]; w1 = R.int(-2, 3); w3 = R.int(-2, 3);
cm = -(u[0] * v[2] - u[2] * v[0]); c0 = w1 * (u[1] * v[2] - u[2] * v[1]) + w3 * (u[0] * v[1] - u[1] * v[0]); al = R.int(-2, 3); be = R.int(-2, 3); ga = nz(-2, 3); } while (!cm || !c0 || !al || !be || u.every((t) => !t) || v.every((t) => !t));
const w = [w1, 0, w3], t = [0, 1, 2].map((i) => al * u[i] + be * v[i] + ga * w[i]), [k, nmK] = pk([[0, "α"], [1, "β"], [2, "γ"]]), V = (x) => "(" + x.join(" ; ") + ")";
return Object.assign(P("Dans l'espace, u = " + V(u) + ", v = " + V(v) + " et w = (" + w1 + " ; m ; " + w3 + ").", [["a) Coefficient de m dans det(u ; v ; w)", cm], ["b) Valeur de m pour laquelle la famille est liée (fraction acceptée)", -c0 / cm], ["c) Pour m = 0, composante " + nmK + " de t = " + V(t) + " dans la base (u ; v ; w), avec t = αu + βv + γw", [al, be, ga][k]]],
["Développe le déterminant selon la colonne de w : seul le terme en m dépend de m.", "Pour c), résous αu + βv + γw = t (trois équations)."],
"a) " + M("\\det(u ; v ; w) = " + (cm === 1 ? "" : cm === -1 ? "-" : cm) + "m" + (c0 < 0 ? " - " + -c0 : " + " + c0)) + " : coefficient " + M(cm) + " ; b) " + M("m = " + fT(-c0 / cm)) + " ; c) " + M("\\vec t = " + [[al, "\\vec u"], [be, "\\vec v"], [ga, "\\vec w"]].map(([c, n], i) => (i && c >= 0 ? " + " : c < 0 ? " - " : "") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + n).join("")) + ", donc " + M(nmK.replace("α", "\\alpha").replace("β", "\\beta").replace("γ", "\\gamma") + " = " + [al, be, ga][k]) + "."), { ctx: ["alpha", "beta", "gamma"][k] }); }],
cplxalg: [() => P("Soit z = 3 + 4i et w = 1 − 2i.", [["a) Partie réelle de z·w", 11], ["b) Partie imaginaire de z ÷ w", 2], ["c) z·z̄", 25]], ["(3 + 4i)(1 − 2i) = 3 − 6i + 4i − 8i².", "Multiplie z et w par le conjugué de w."], "a) " + M("(3 + 4i)(1 - 2i) = 11 - 2i") + " ; b) " + M("\\frac{(3 + 4i)(1 + 2i)}{5} = \\frac{-5 + 10i}{5} = -1 + 2i") + " ; c) " + M("9 + 16 = 25") + ".")],
cplxtrig: [() => P("Soit z = 1 − i.", [["a) Module de z, au carré", 2], ["b) Argument principal de z, en multiples de π (par exemple −0,25)", -0.25], ["c) Partie réelle de z¹⁰", 0]], ["\\(z = √2·e^{−iπ/4}\\).", "\\(z^{10} = 32·e^{−10iπ/4} = 32·e^{−iπ/2}\\)."], "a) " + M("|z|^2 = 2") + " ; b) " + M("-\\frac{\\pi}{4}") + ", soit " + M("-0{,}25") + " ; c) " + M("z^{10} = 32e^{-i\\frac{\\pi}{2}} = -32i") + " : partie réelle 0.")],
cplxeq: [() => P("On résout z² − 6z + 13 = 0 dans ℂ.", [["a) Discriminant Δ", -16], ["b) Partie imaginaire de la solution de partie imaginaire positive", 2], ["c) Module commun des deux solutions, au carré", 13]], ["Δ = 36 − 52.", "z = (6 ± 4i) ÷ 2 ; produit des solutions = 13."], "a) " + M("\\Delta = -16 = (4i)^2") + " ; b) " + M("z = 3 \\pm 2i") + " : 2 ; c) " + M("|3 + 2i|^2 = 9 + 4 = 13") + " (c'est aussi le produit des solutions).")],
suitegeom: [() => P("Une ville compte 12'000 habitants en 2026 ; sa population augmente de 2 % par an.", [["a) Population en 2031 (à l'unité)", 12000 * 1.02 ** 5, 1], ["b) Rang n (avec u₁ = 2026) de la première année où elle dépasse 15'000", 13], ["c) Somme des populations de 2026 à 2035 (à l'unité)", (12000 * (1.02 ** 10 - 1)) / 0.02, 1]], ["Suite géométrique de raison 1,02.", "Seuil : \\(1{,}02^{n − 1} > 1{,}25\\)."], "a) " + M("12\\text{'}000 \\cdot 1{,}02^5 \\approx 13\\text{'}249") + " ; b) " + M("n - 1 > \\frac{\\ln 1{,}25}{\\ln 1{,}02} \\approx 11{,}27") + ", donc " + M("n = 13") + " (l'an 2038) ; c) " + M("12\\text{'}000 \\cdot \\frac{1{,}02^{10} - 1}{0{,}02} \\approx 131\\text{'}397") + ".")],
serie: [() => P("Un médicament : on injecte 10 mg chaque jour ; d'un jour à l'autre, 40 % de la quantité présente reste dans le sang.", [["a) Quantité juste après la 2e injection (mg)", 14], ["b) Quantité juste après la 5e injection (mg, au centième)", (10 * (1 - 0.4 ** 5)) / 0.6, 0.01], ["c) Quantité limite juste après une injection (mg, fraction acceptée)", 50 / 3]], ["Juste après la n-ième injection : 10 + 10·0,4 + … + 10·0,4ⁿ⁻¹.", "Limite : série géométrique 10 ÷ (1 − 0,4)."], "a) " + M("10 + 4 = 14") + " ; b) " + M("10 \\cdot \\frac{1 - 0{,}4^5}{0{,}6} \\approx 16{,}50") + " ; c) " + M("\\frac{10}{0{,}6} = \\frac{50}{3} \\approx 16{,}67") + " mg.")],
};
const LVX = { volrev: VR, intsubst: IS, matrices: MA, translin: TL, appllin: AL, normale: NO, statdesc: SD, bayes: BY, syslin: SL, bases: BA, cplxalg: CA, cplxtrig: CT, cplxeq: CE, suitegeom: SG, serie: SE };

for (const n of NEW) {
const lv = LVX[n.id];
if (!lv) continue;
GEN[n.id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
HINTS_EXTRA[n.id] = n.hint;
LESSONS_EXTRA[n.id] = n.lesson;
if (typeof COMPS !== "undefined") COMPS[n.id] = n.comps;
if (typeof PROB_EXTRA !== "undefined") PROB_EXTRA[n.id] = PROBSX[n.id];
}
})(CH4C);









(function () {
if (typeof NOTIONS === "undefined" || typeof GEN === "undefined" || typeof TRX === "undefined") return;
const { pk, nz, r6, fT, fS, dT, rd, QN, QR, P, GR, GRad, TR, reg, W, toi, solid } = TRX;
const deg = (v) => (Math.atan(v) * 180) / Math.PI;
const cm = (v) => M(nb(v) + "\\text{ cm}");
const RS = (k, m) => (k === 1 ? "" : nb(k)) + "\\sqrt{" + m + "}", RC = (k, m) => (k === 1 ? "" : k) + "√" + m;

const PAVE = (a, b, c) => ({ A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], E: [0, 0, c], F: [a, 0, c], G: [a, b, c], H: [0, b, c] });
const PE = [["A", "B"], ["B", "C"], ["C", "D", 1], ["D", "A", 1], ["E", "F"], ["F", "G"], ["G", "H"], ["H", "E"], ["A", "E"], ["B", "F"], ["C", "G"], ["D", "H", 1]];
const paveFig = (a, b, c, o = {}) => solid(Object.assign({ pts: PAVE(a, b, c), edges: PE, lab: o.lab || "pavé droit ABCDEFGH" }, o));

const pyrFig = (c, h, o = {}) => { const pts = { A: [0, 0, 0], B: [c, 0, 0], C: [c, c, 0], D: [0, c, 0], S: [c / 2, c / 2, h], O: [c / 2, c / 2, 0] };
Object.assign(pts, o.more || {});
return solid({ pts, edges: [["A", "B"], ["B", "C"], ["C", "D", 1], ["D", "A", 1], ["S", "A"], ["S", "B"], ["S", "C"], ["S", "D", 1]], accent: o.accent || [["S", "O", 1]], polys: o.polys, marks: o.marks, labels: o.labels || ["A", "B", "C", "D", "S", "O"], lab: o.lab || "pyramide régulière SABCD" }); };


const QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [2, 5, 14, 15], [8, 9, 12, 17], [1, 12, 12, 17]];
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [4, 3, 5], [12, 5, 13], [12, 9, 15]];
const GE = {
1: [
() => { const q0 = pk(QUAD), k = q0[3] <= 9 ? pk([1, 2]) : 1, [a, b, c, d] = q0.map((v) => v * k), ord = pk([[a, b, c], [b, c, a], [c, a, b]]), [x, y, z] = ord, ac2 = x * x + y * y;
return QN("Un pavé droit " + M("ABCDEFGH") + " a pour dimensions " + M("AB = " + x) + " cm, " + M("BC = " + y) + " cm et " + M("AE = " + z) + " cm. Calcule la longueur de sa diagonale " + M("[AG]") + " (en cm).", d,
"Dans la base, " + M("AC^2 = " + x + "^2 + " + y + "^2 = " + ac2) + ". Le triangle " + M("ACG") + " est rectangle en " + M("C") + " : " + M("AG^2 = " + ac2 + " + " + z + "^2 = " + d * d) + ", donc " + M("AG = " + d) + " cm.",
{ ctx: "diag-pave", fig: paveFig(x, y, z, { accent: [["A", "G", 1], ["A", "C", 1]] }),
guide: [GR(M("AC^2") + " (diagonale de la base, au carré) ?", ac2, M(x + "^2 + " + y + "^2 = " + ac2) + "."), GR(M("AG^2") + " ?", d * d, M(ac2 + " + " + z * z + " = " + d * d) + "."), GR(M("AG") + " ?", d, M("\\sqrt{" + d * d + "} = " + d) + " cm.")],
traps: [TR(x + y + z, "La diagonale n'est pas la somme des arêtes : deux fois Pythagore."), TR(Math.sqrt(ac2), "Ça, c'est la diagonale de la base [AC] ; continue dans le triangle ACG."), TR(d * d, "C'est AG² : prends la racine.")] }); },
() => { const a = R.int(2, 12), v = a * Math.sqrt(3);
return QN("Un cube a des arêtes de " + M(a) + " cm. Calcule la longueur de sa grande diagonale (valeur exacte, touche √).", v,
"Diagonale d'une face : " + M(RS(a, 2)) + ". Puis " + M("d^2 = (" + RS(a, 2) + ")^2 + " + a + "^2 = " + 3 * a * a) + ", donc " + M("d = " + RS(a, 3)) + " cm (en général " + M("d = a\\sqrt{3}") + ").",
{ ctx: "diag-cube", radical: true, canon: RC(a, 3), fig: paveFig(a, a, a, { accent: [["A", "G", 1]], lab: "cube ABCDEFGH" }),
guide: [GRad("Diagonale d'une face (valeur exacte) ?", a * Math.SQRT2, M(RS(a, 2)) + " cm."), GR(M("d^2") + " ?", 3 * a * a, M(2 * a * a + " + " + a * a + " = " + 3 * a * a) + "."), GRad(M("d") + " (valeur exacte) ?", v, M(RS(a, 3)) + " cm.")],
traps: [TR(a * Math.SQRT2, "C'est la diagonale d'une face ; la grande diagonale traverse le cube."), TR(3 * a, "√(3a²) = a√3, pas 3a."), TR(3 * a * a, "C'est d² : prends la racine.")] }); },
() => { const [m, h, ap] = pk(TRI), c = 2 * m, v = (c * c * h) / 3;
return QN("Une pyramide régulière à base carrée a une base de côté " + M(c) + " cm. La hauteur de chaque face latérale (apothème, du sommet au milieu d'un côté de la base) mesure " + M(ap) + " cm. Calcule le volume de la pyramide (en cm³).", v,
"Le triangle formé par le sommet " + M("S") + ", le centre " + M("O") + " de la base et le milieu d'un côté est rectangle en " + M("O") + " : " + M("h^2 = " + ap + "^2 - " + m + "^2 = " + h * h) + ", " + M("h = " + h) + ". " + M("V = \\frac{" + c + "^2 \\cdot " + h + "}{3} = " + nb(v)) + " cm³.",
{ ctx: "vol-pyr-apotheme", fig: pyrFig(c, h, { more: { M: [c / 2, 0, 0] }, accent: [["S", "O", 1], ["S", "M"], ["O", "M", 1]], labels: ["A", "B", "C", "D", "S", "O", "M"] }),
guide: [GR("Hauteur " + M("h = SO") + " (Pythagore avec l'apothème et la demi-base) ?", h, M("\\sqrt{" + ap * ap + " - " + m * m + "} = " + h) + " cm."), GR("Aire de la base ?", c * c, M(c * c) + " cm²."), GR("Volume ?", v, M("\\frac{" + c * c + " \\cdot " + h + "}{3} = " + nb(v)) + " cm³.")],
traps: [TR((c * c * ap) / 3, "L'apothème n'est pas la hauteur de la pyramide : calcule SO avec Pythagore."), TR(c * c * h, "Volume d'une pyramide : aire de la base × hauteur ÷ 3."), TR((c * c * h) / 2, "On divise par 3, pas par 2.")] }); },
() => { const kk = pk([0.5, 0.6, 0.7]), L = kk === 0.5 ? pk([6, 8, 9, 10, 14]) : pk([5, 10, 15, 20]), m = r6(L * kk), real = R.rand() < 0.5;
const intro = "On dessine un pavé en perspective cavalière : la face avant est en vraie grandeur, les arêtes fuyantes sont tracées à 45° et réduites par le coefficient " + M(dT(kk)) + ". ";
return real
? QN(intro + "Sur le dessin, une arête fuyante mesure " + M(nb(m)) + " cm. Quelle est sa longueur réelle (en cm) ?", L, "Longueur dessinée = longueur réelle × " + String(kk).replace(".", ",") + ", donc " + M("\\text{réelle} = " + nb(m) + " \\div " + dT(kk) + " = " + L) + " cm.",
{ ctx: "perspective-reelle", fig: paveFig(4, 3, 2.5, { labels: [] }), guide: [GR("Longueur réelle = longueur dessinée ÷ coefficient ?", L, M(nb(m) + " \\div " + dT(kk) + " = " + L) + " cm.")],
traps: [TR(r6(m * kk), "Le dessin réduit les fuyantes : pour revenir à la réalité, on divise par le coefficient."), TR(r6(m * Math.SQRT2), "L'angle de 45° ne change pas la longueur : seul le coefficient de réduction compte.")] })
: QN(intro + "Une arête fuyante mesure " + M(L) + " cm en réalité. Quelle longueur a-t-elle sur le dessin (en cm) ?", m, "Longueur dessinée = " + M(L + " \\cdot " + dT(kk) + " = " + nb(m)) + " cm. Les arêtes de face, elles, gardent leur vraie longueur.",
{ ctx: "perspective-dessin", fig: paveFig(4, 3, 2.5, { labels: [] }), guide: [GR("Longueur dessinée = longueur réelle × coefficient ?", m, M(nb(m)) + " cm.")],
traps: [TR(r6(L / kk), "On multiplie par le coefficient (le dessin est plus petit), on ne divise pas."), TR(r6(L * Math.SQRT1_2), "45° est l'angle de tracé ; le coefficient est " + String(kk).replace(".", ",") + ".")] }); },
],
2: [
() => { const [a, b, d0] = pk(TRI), c = pk([2, 3, 4, 5, 6, 8]), v = deg(c / d0);
return QR("Un pavé droit " + M("ABCDEFGH") + " mesure " + M("AB = " + a) + " cm, " + M("BC = " + b) + " cm et " + M("AE = " + c) + " cm. Calcule l'angle entre la diagonale " + M("[AG]") + " et la base " + M("ABCD") + " (en degrés, au dixième).", v, 0.1,
"La projection de " + M("[AG]") + " sur la base est " + M("[AC]") + ", avec " + M("AC = \\sqrt{" + a + "^2 + " + b + "^2} = " + d0) + ". Dans le triangle " + M("ACG") + " rectangle en " + M("C") + " : " + M("\\tan\\alpha = \\frac{CG}{AC} = \\frac{" + c + "}{" + d0 + "}") + ", " + M("\\alpha \\approx " + dT(rd(v, 0.1), 1) + "°") + ".",
{ ctx: "angle-diag-base", fig: paveFig(a, b, c, { accent: [["A", "G", 1], ["A", "C", 1]] }),
guide: [GR(M("AC") + " (projection de la diagonale sur la base) ?", d0, M(d0) + " cm."), GR("Angle " + M("\\widehat{CAG}") + " (au dixième de degré) ?", v, M("\\arctan\\frac{" + c + "}{" + d0 + "} \\approx " + dT(rd(v, 0.1), 1) + "°") + ".", 0.1)],
traps: [TR(deg(c / a), "L'angle avec la base se mesure avec la projection [AC], pas avec l'arête [AB]."), TR(90 - v, "C'est l'angle avec l'arête verticale ; l'angle avec la base est son complément."), TR(deg(c / Math.hypot(d0, c)), "Dans ACG, la tangente est CG ÷ AC (côté opposé ÷ côté adjacent).")] }); },
() => { const c = pk([4, 6, 8, 10, 12]), h = pk([3, 4, 5, 6, 7, 9]), oa = (c * Math.SQRT2) / 2, v = deg(h / oa);
return QR("Une pyramide régulière " + M("SABCD") + " a une base carrée de côté " + M(c) + " cm et une hauteur " + M("SO = " + h) + " cm. Calcule l'angle entre l'arête " + M("[SA]") + " et la base (en degrés, au dixième).", v, 0.1,
M("O") + " est le centre du carré : " + M("OA = \\frac{" + c + "\\sqrt{2}}{2} \\approx " + dT(rd(oa, 0.01), 2)) + ". Dans " + M("SOA") + " rectangle en " + M("O") + " : " + M("\\tan\\alpha = \\frac{" + h + "}{OA}") + ", " + M("\\alpha \\approx " + dT(rd(v, 0.1), 1) + "°") + ".",
{ ctx: "angle-arete-base", fig: pyrFig(c, h, { accent: [["S", "O", 1], ["O", "A", 1]] }),
guide: [GR(M("OA") + " (demi-diagonale de la base, au centième) ?", oa, M("\\frac{" + c + "\\sqrt{2}}{2} \\approx " + dT(rd(oa, 0.01), 2)) + " cm.", 0.01), GR("Angle " + M("\\widehat{SAO}") + " (au dixième) ?", v, M("\\approx " + dT(rd(v, 0.1), 1) + "°") + ".", 0.1)],
traps: [TR(deg(h / (c / 2)), "Avec la demi-base, on obtient l'angle entre une face et la base ; pour l'arête, prends la demi-diagonale OA."), TR(90 - v, "C'est l'angle entre l'arête et la hauteur."), TR(deg(h / c), "La projection de [SA] sur la base est [OA], la demi-diagonale.")] }); },
() => { const a = R.int(2, 12), s = a * Math.SQRT2, v = (Math.sqrt(3) / 2) * a * a;
return QR("On coupe un cube " + M("ABCDEFGH") + " d'arête " + M(a) + " cm par le plan qui passe par les sommets " + M("B") + ", " + M("D") + " et " + M("E") + ". Calcule l'aire de la section (en cm², au centième).", v, 0.01,
"Les côtés " + M("[BD]") + ", " + M("[DE]") + ", " + M("[EB]") + " sont des diagonales de faces : " + M(RS(a, 2)) + " cm chacune. La section est un triangle équilatéral : " + M("\\mathcal{A} = \\frac{\\sqrt{3}}{4} \\cdot (" + RS(a, 2) + ")^2 = \\frac{\\sqrt{3}}{2} \\cdot " + a * a + " \\approx " + dT(rd(v, 0.01), 2)) + " cm².",
{ ctx: "section-triangle", fig: paveFig(a, a, a, { polys: [["B", "D", "E"]], accent: [["B", "D", 1], ["D", "E", 1], ["E", "B"]], lab: "cube coupé par le plan BDE" }),
guide: [GRad("Côté " + M("BD") + " de la section (valeur exacte) ?", s, M(RS(a, 2)) + " cm : c'est une diagonale de face."), GR("Aire du triangle équilatéral (au centième) ?", v, M("\\frac{\\sqrt{3}}{4} \\cdot " + 2 * a * a + " \\approx " + dT(rd(v, 0.01), 2)) + " cm².", 0.01)],
traps: [TR((a * a) / 2, "Le triangle BDE n'est pas rectangle : ses trois côtés sont des diagonales de faces, il est équilatéral."), TR((Math.sqrt(3) / 4) * a * a, "Le côté de la section est a√2, pas a."), TR(a * a * Math.SQRT2, "C'est l'aire du rectangle diagonal ; ici la section est un triangle.")] }); },
() => { const [a, b, d0] = pk(TRI), c = pk([3, 4, 5, 6, 7, 9, 10]), v = d0 * c;
return QN("Un pavé droit " + M("ABCDEFGH") + " mesure " + M("AB = " + a) + " cm, " + M("BC = " + b) + " cm et " + M("AE = " + c) + " cm. On le coupe par le plan qui contient les arêtes " + M("[AE]") + " et " + M("[CG]") + ". Calcule l'aire de la section (en cm²).", v,
"La section " + M("ACGE") + " est un rectangle de côtés " + M("AE = " + c) + " et " + M("AC = \\sqrt{" + a + "^2 + " + b + "^2} = " + d0) + " : " + M("\\mathcal{A} = " + d0 + " \\cdot " + c + " = " + v) + " cm².",
{ ctx: "section-diagonale", fig: paveFig(a, b, c, { polys: [["A", "C", "G", "E"]], accent: [["A", "C", 1], ["E", "G"]], lab: "pavé coupé par le plan ACGE" }),
guide: [GR("Nature de la section : un rectangle. Longueur de " + M("[AC]") + " ?", d0, M(d0) + " cm."), GR("Aire du rectangle " + M("ACGE") + " ?", v, M(d0 + " \\cdot " + c + " = " + v) + " cm².")],
traps: [TR(a * c, "Le rectangle a pour largeur la diagonale AC de la base, pas l'arête AB."), TR(a * b, "C'est l'aire de la base ; la section est verticale."), TR((d0 * c) / 2, "La section est un rectangle, pas un triangle.")] }); },
],
3: [
() => { const [h, t] = pk([[6, 2], [6, 4], [8, 2], [8, 6], [9, 3], [9, 6], [10, 5], [12, 4], [12, 8], [15, 5], [15, 10]]), c = pk([6, 9, 12, 15, 18]), kq = (h - t) / h, s = c * kq, v = s * s;
return QN("Une pyramide régulière à base carrée a une base de côté " + M(c) + " cm et une hauteur de " + M(h) + " cm. On la coupe par un plan parallèle à la base, à " + M(t) + " cm au-dessus de la base. Calcule l'aire de la section (en cm²).", r6(v),
"La section est un carré, réduction de la base de rapport " + M("k = \\frac{" + (h - t) + "}{" + h + "}" + (Number.isInteger(kq * 100) ? "" : "")) + " (distance au sommet ÷ hauteur). Côté " + M(nb(r6(s))) + " cm ; aire " + M(fT(r6(v))) + " cm² (" + M("= k^2 \\cdot " + c * c) + ").",
{ ctx: "section-parallele-pyr", fig: pyrFig(6, 6, { more: { A1: [3 * (1 - kq), 3 * (1 - kq), t * 6 / h], B1: [3 + 3 * kq, 3 * (1 - kq), t * 6 / h], C1: [3 + 3 * kq, 3 + 3 * kq, t * 6 / h], D1: [3 * (1 - kq), 3 + 3 * kq, t * 6 / h] }, polys: [["A1", "B1", "C1", "D1"]], labels: ["A", "B", "C", "D", "S", "O"], lab: "pyramide coupée parallèlement à sa base" }),
guide: [GR("Rapport de réduction " + M("k") + " (distance du sommet à la section ÷ hauteur) ?", kq, M("\\frac{" + (h - t) + "}{" + h + "} = " + fT(kq)) + "."), GR("Côté de la section (en cm) ?", s, M(fT(kq) + " \\cdot " + c + " = " + nb(r6(s))) + " cm."), GR("Aire de la section ?", v, M(fT(r6(v))) + " cm².")],
traps: [TR(c * c * kq, "Les aires sont multipliées par k², pas par k."), TR((c * t / h) ** 2, "Le rapport se mesure depuis le sommet : (" + h + " − " + t + ") ÷ " + h + "."), TR(c * c, "La section est plus petite que la base : c'est une réduction.")] }); },
() => { const r = pk([3, 4, 5, 6, 8, 10]), h = pk([6, 8, 9, 12, 15]), kq = pk([0.5, 1 / 3, 2 / 3]), Vb = (Math.PI * r * r * h) / 3, v = Vb * (1 - kq ** 3);
return QR("Un cône de révolution a un rayon de base de " + M(r) + " cm et une hauteur de " + M(h) + " cm. On le coupe par un plan parallèle à la base qui passe aux " + M(fT(kq)) + " de la hauteur en partant du sommet. Calcule le volume du tronc de cône restant sous le plan (en cm³, à l'unité).", v, 1,
"Petit cône : réduction de rapport " + M("k = " + fT(kq)) + ", son volume est " + M("k^3 = " + fT(r6(kq ** 3))) + " fois celui du grand. " + M("V_{\\text{grand}} = \\frac{\\pi \\cdot " + r * r + " \\cdot " + h + "}{3} \\approx " + dT(rd(Vb, 0.1), 1)) + " ; tronc " + M("\\approx " + dT(rd(Vb, 0.1), 1) + " \\cdot \\left(1 - " + fT(r6(kq ** 3)) + "\\right) \\approx " + nb(Math.round(v))) + " cm³.",
{ ctx: "tronc-cone", fig: FIG.cone ? FIG.cone("r = " + r + " cm", "h = " + h + " cm") : undefined,
guide: [GR("Volume du grand cône (au dixième) ?", Vb, M("\\approx " + dT(rd(Vb, 0.1), 1)) + " cm³.", 0.1), GR("Volume du petit cône (" + M("k^3") + " fois le grand, au dixième) ?", Vb * kq ** 3, M("\\approx " + dT(rd(Vb * kq ** 3, 0.1), 1)) + " cm³.", 0.1), GR("Volume du tronc (à l'unité) ?", v, M("\\approx " + nb(Math.round(v))) + " cm³.", 1)],
traps: [TR(Vb * (1 - kq), "Les volumes sont multipliés par k³ : le petit cône vaut k³ fois le grand."), TR(Vb * kq ** 3, "C'est le volume du petit cône ; on demande le tronc, ce qui reste."), TR(Vb * (1 - kq * kq), "Pour un volume, le rapport est au cube.")] }); },
() => { const a = 2 * R.int(1, 6), s = (a / 2) * Math.SQRT2, v = ((3 * Math.sqrt(3)) / 2) * s * s;
return QR("On coupe un cube d'arête " + M(a) + " cm par le plan qui passe par les milieux de six de ses arêtes (plan médiateur d'une grande diagonale). La section est un hexagone régulier. Calcule son aire (en cm², au centième).", v, 0.01,
"Chaque côté de l'hexagone joint les milieux de deux arêtes d'une même face : " + M("s = \\frac{" + a + "\\sqrt{2}}{2} = " + RS(a / 2, 2)) + ". Un hexagone régulier, c'est six triangles équilatéraux : " + M("\\mathcal{A} = 6 \\cdot \\frac{\\sqrt{3}}{4} s^2 = \\frac{3\\sqrt{3}}{2} \\cdot " + nb(r6(s * s)) + " \\approx " + dT(rd(v, 0.01), 2)) + " cm².",
{ ctx: "section-hexagone", fig: (() => { const h = a / 2, pts = Object.assign(PAVE(a, a, a), { I: [h, 0, 0], J: [a, 0, h], K: [a, h, a], L: [h, a, a], N: [0, a, h], Q: [0, h, 0] }); return solid({ pts, edges: PE, polys: [["I", "J", "K", "L", "N", "Q"]], labels: ["A", "B", "C", "D", "E", "F", "G", "H"], lab: "cube et section hexagonale" }); })(),
guide: [GRad("Côté de l'hexagone (valeur exacte) ?", s, M(RS(a / 2, 2)) + " cm."), GR("Aire d'un des six triangles équilatéraux (au centième) ?", (Math.sqrt(3) / 4) * s * s, M("\\frac{\\sqrt{3}}{4} \\cdot " + nb(r6(s * s)) + " \\approx " + dT(rd((Math.sqrt(3) / 4) * s * s, 0.01), 2)) + " cm².", 0.01), GR("Aire de l'hexagone (au centième) ?", v, M("\\approx " + dT(rd(v, 0.01), 2)) + " cm².", 0.01)],
traps: [TR(6 * s * s, "L'hexagone se découpe en six triangles équilatéraux, pas en six carrés."), TR(((3 * Math.sqrt(3)) / 2) * a * a, "Le côté de l'hexagone est la moitié d'une diagonale de face, pas l'arête du cube."), TR((Math.sqrt(3) / 4) * s * s, "C'est un seul des six triangles.")] }); },
() => { const c = pk([4, 6, 8, 10, 12]), h = pk([3, 4, 5, 6, 8]), v = deg(h / (c / 2));
return QR("Une pyramide régulière " + M("SABCD") + " a une base carrée de côté " + M(c) + " cm et une hauteur de " + M(h) + " cm. Calcule l'angle entre une face latérale et la base (en degrés, au dixième).", v, 0.1,
"Soit " + M("M") + " le milieu de " + M("[AB]") + " : " + M("(SM)") + " et " + M("(OM)") + " sont perpendiculaires à " + M("(AB)") + ", l'angle cherché est " + M("\\widehat{SMO}") + ". " + M("OM = " + nb(c / 2)) + " ; " + M("\\tan\\beta = \\frac{" + h + "}{" + nb(c / 2) + "}") + ", " + M("\\beta \\approx " + dT(rd(v, 0.1), 1) + "°") + ".",
{ ctx: "angle-faces", fig: pyrFig(c, h, { more: { M: [c / 2, 0, 0] }, accent: [["S", "O", 1], ["S", "M"], ["O", "M", 1]], labels: ["A", "B", "C", "D", "S", "O", "M"] }),
guide: [GR(M("OM") + " (centre de la base → milieu d'un côté) ?", c / 2, M(nb(c / 2)) + " cm."), GR("Angle " + M("\\widehat{SMO}") + " (au dixième) ?", v, M("\\arctan\\frac{" + h + "}{" + nb(c / 2) + "} \\approx " + dT(rd(v, 0.1), 1) + "°") + ".", 0.1)],
traps: [TR(deg(h / ((c * Math.SQRT2) / 2)), "Avec la demi-diagonale OA, c'est l'angle d'une arête avec la base ; pour une face, prends OM, perpendiculaire à l'arête de base."), TR(90 - v, "C'est l'angle entre la face et la hauteur."), TR(deg(h / c), "OM vaut la moitié du côté.")] }); },
],
};


const UNIF = [["Le temps d'attente d'un bus (en minutes) suit une loi uniforme sur", "attente"], ["L'heure d'arrivée d'un colis (en heures après 8 h) suit une loi uniforme sur", "colis"], ["La position (en m) d'une panne sur un câble suit une loi uniforme sur", "cable"]];
const EXPO = [["La durée de vie (en années) d'un composant électronique", "composant"], ["Le temps d'attente (en minutes) avant l'appel suivant dans un centre d'appels", "appels"], ["La distance (en centaines de km) parcourue par un vélo de location avant une crevaison" , "crevaison"]];
const DE = {
1: [
() => { const c0 = pk(UNIF), a = R.int(0, 4), L = pk([4, 5, 6, 8, 10, 12]), b = a + L; let c, d; do { c = R.int(a, b - 1); d = R.int(c + 1, b); } while (d - c === L || d - c === L / 2); const v = (d - c) / L;
return QN(c0[0] + " " + M("[" + a + " \\,;\\, " + b + "]") + ". Calcule " + M("P(" + c + " \\le X \\le " + d + ")") + " (fraction acceptée).", v,
"Densité constante " + M("f(x) = \\frac{1}{" + L + "}") + " sur l'intervalle : la probabilité est l'aire du rectangle " + M("(" + d + " - " + c + ") \\cdot \\frac{1}{" + L + "} = " + fT(v)) + ".",
{ ctx: "uniforme-" + c0[1], guide: [GR("Valeur de la densité " + M("f(x)") + " sur " + M("[" + a + " \\,;\\, " + b + "]") + " ?", 1 / L, M("\\frac{1}{" + L + "}") + " (aire totale 1)."), GR(M("P(" + c + " \\le X \\le " + d + ")") + " ?", v, M(fT(v)) + ".")],
traps: [TR(a ? (d - c) / b : 1 / L, a ? "On divise par la longueur de l'intervalle " + b + " − " + a + ", pas par " + b + "." : "C'est la densité ; multiplie par la longueur de l'intervalle."), TR(d / L, "La probabilité est proportionnelle à la longueur " + d + " − " + c + "."), TR(d - c, "Une probabilité est comprise entre 0 et 1 : divise par " + L + ".")] }); },
() => { const b = pk([2, 3, 4, 5, 6, 10]), v = 2 / (b * b);
return QN("Pour quelle valeur de " + M("k") + " la fonction " + M("f(x) = kx") + " sur " + M("[0 \\,;\\, " + b + "]") + " (et " + M("f(x) = 0") + " ailleurs) est-elle une densité de probabilité ? (fraction acceptée)", v,
"L'aire sous la courbe doit valoir 1 : " + M("\\int_0^{" + b + "} kx\\,dx = k \\cdot \\frac{" + b + "^2}{2} = " + fT(b * b / 2) + "k = 1") + ", donc " + M("k = " + fT(v)) + ".",
{ ctx: "constante-lineaire", guide: [GR(M("\\int_0^{" + b + "} x\\,dx") + " ?", (b * b) / 2, M("\\frac{" + b * b + "}{2} = " + fT(b * b / 2)) + "."), GR(M("k") + " ?", v, M("k = " + fT(v)) + ".")],
traps: [TR(1 / (b * b), "∫ x dx = x²/2 : n'oublie pas le facteur 1/2."), TR(1 / b, "Une densité linéaire n'est pas uniforme : écris que l'intégrale vaut 1."), TR((b * b) / 2, "C'est la valeur de l'intégrale ; k est son inverse.")] }); },
() => { const b = pk([2, 3, 4, 5, 6]), v = 3 / b ** 3;
return QN("Pour quelle valeur de " + M("k") + " la fonction " + M("f(x) = kx^2") + " sur " + M("[0 \\,;\\, " + b + "]") + " (et " + M("f(x) = 0") + " ailleurs) est-elle une densité de probabilité ? (fraction acceptée)", v,
M("\\int_0^{" + b + "} kx^2\\,dx = k \\cdot \\frac{" + b + "^3}{3} = 1") + ", donc " + M("k = \\frac{3}{" + b ** 3 + "} = " + fT(v)) + ".",
{ ctx: "constante-carre", guide: [GR(M("\\int_0^{" + b + "} x^2\\,dx") + " ?", b ** 3 / 3, M("\\frac{" + b ** 3 + "}{3}") + "."), GR(M("k") + " ?", v, M(fT(v)) + ".")],
traps: [TR(1 / b ** 3, "∫ x² dx = x³/3 : le 3 passe au numérateur de k."), TR(2 / (b * b), "C'est la constante pour kx ; ici la densité est kx²."), TR(b ** 3 / 3, "C'est l'intégrale ; k en est l'inverse.")] }); },
],
2: [
() => { const b = pk([4, 5, 6, 8, 10]); let c, d; do { c = R.int(0, b - 2); d = R.int(c + 1, b); } while (d === b && c === 0); const v = (d * d - c * c) / (b * b);
return QN("La variable aléatoire " + M("X") + " a pour densité " + M("f(x) = \\frac{2x}{" + b * b + "}") + " sur " + M("[0 \\,;\\, " + b + "]") + " (0 ailleurs). Calcule " + M("P(" + c + " \\le X \\le " + d + ")") + " (fraction acceptée).", v,
"Une primitive de " + M("f") + " est " + M("F(x) = \\frac{x^2}{" + b * b + "}") + " : " + M("P = F(" + d + ") - F(" + c + ") = \\frac{" + d * d + " - " + c * c + "}{" + b * b + "} = " + fT(v)) + ".",
{ ctx: "proba-lineaire", guide: [GR(M("F(" + d + ") = \\frac{" + d + "^2}{" + b * b + "}") + " ?", (d * d) / (b * b), M(fT((d * d) / (b * b))) + "."), GR(M("P(" + c + " \\le X \\le " + d + ")") + " ?", v, M(fT(v)) + ".")],
traps: [TR((d - c) / b, "La densité n'est pas constante : intègre f entre " + c + " et " + d + "."), TR((d * d - c * c) / (2 * b * b), "Primitive de 2x : x² (pas x²/2)."), TR(((d - c) * (d - c)) / (b * b), "F(" + d + ") − F(" + c + ") = (" + d + "² − " + c + "²) ÷ " + b * b + ", pas (" + d + " − " + c + ")².")] }); },
() => { const c0 = pk(EXPO), m = pk([2, 4, 5, 10, 20]), lam = 1 / m, t = pk([1, 2, 3]) * (m >= 10 ? m / 2 : 1), up = R.rand() < 0.5, e = Math.exp(-lam * t), v = up ? e : 1 - e;
return QR(c0[0] + " suit une loi exponentielle de densité " + M("f(x) = \\lambda e^{-\\lambda x}") + " (" + M("x \\ge 0") + "), avec " + M("\\lambda = " + fT(lam)) + ". Calcule " + M(up ? "P(X > " + nb(t) + ")" : "P(X \\le " + nb(t) + ")") + " (au millième).", v, 0.001,
M("P(X \\le t) = \\int_0^{t} \\lambda e^{-\\lambda x}dx = 1 - e^{-\\lambda t}") + ". Ici " + M("\\lambda t = " + fT(r6(lam * t))) + " : " + M((up ? "P(X > " + nb(t) + ") = e^{-" + fT(r6(lam * t)) + "}" : "1 - e^{-" + fT(r6(lam * t)) + "}") + " \\approx " + dT(rd(v, 0.001), 3)) + ".",
{ ctx: "exponentielle-" + c0[1], guide: [GR(M("\\lambda t") + " ?", lam * t, M(fT(r6(lam * t))) + "."), GR("Probabilité (au millième) ?", v, M("\\approx " + dT(rd(v, 0.001), 3)) + ".", 0.001)],
traps: [TR(up ? 1 - e : e, up ? "C'est P(X ≤ " + nb(t) + ") ; on demande le contraire." : "C'est P(X > " + nb(t) + ") = e^(−λt) ; P(X ≤ t) = 1 − e^(−λt)."), TR(lam * t, "Une probabilité se calcule avec l'exponentielle : 1 − e^(−λt)."), TR(up ? Math.exp(-t / lam) : 1 - Math.exp(-t / lam), "λ = " + fS(lam) + " multiplie t : e^(−λt).")] }); },
() => { const b = pk([3, 4, 5, 6, 9, 12]), v = (2 * b) / 3;
return QN("La variable aléatoire " + M("X") + " a pour densité " + M("f(x) = \\frac{2x}{" + b * b + "}") + " sur " + M("[0 \\,;\\, " + b + "]") + " (0 ailleurs). Calcule son espérance " + M("E(X)") + " (fraction acceptée).", v,
M("E(X) = \\int_0^{" + b + "} x f(x)\\,dx = \\frac{2}{" + b * b + "}\\int_0^{" + b + "} x^2\\,dx = \\frac{2}{" + b * b + "} \\cdot \\frac{" + b ** 3 + "}{3} = " + fT(v)) + ".",
{ ctx: "esperance-lineaire", guide: [GR(M("\\int_0^{" + b + "} x^2\\,dx") + " ?", b ** 3 / 3, M("\\frac{" + b ** 3 + "}{3}") + "."), GR(M("E(X)") + " ?", v, M(fT(v)) + ".")],
traps: [TR(b / 2, "Ce serait l'espérance d'une loi uniforme ; ici les grandes valeurs sont plus probables."), TR((2 * b * b) / 3, "E(X) = ∫ x·f(x) dx : simplifie par " + b * b + "."), TR(b / 3, "∫ x · 2x/" + b * b + " dx = 2" + b + "/3.")] }); },
() => { const b = pk([2, 4, 5, 6, 8, 10]), v = b / Math.SQRT2;
return QR("La variable aléatoire " + M("X") + " a pour densité " + M("f(x) = \\frac{2x}{" + b * b + "}") + " sur " + M("[0 \\,;\\, " + b + "]") + ". Calcule sa médiane " + M("m") + ", telle que " + M("P(X \\le m) = \\frac{1}{2}") + " (au centième).", v, 0.01,
M("P(X \\le m) = \\frac{m^2}{" + b * b + "} = \\frac{1}{2}") + ", donc " + M("m^2 = " + nb(b * b / 2)) + " et " + M("m = \\frac{" + b + "}{\\sqrt{2}} \\approx " + dT(rd(v, 0.01), 2)) + ".",
{ ctx: "mediane", guide: [GR(M("m^2") + " ?", (b * b) / 2, M(nb(b * b / 2)) + "."), GR(M("m") + " (au centième) ?", v, M("\\approx " + dT(rd(v, 0.01), 2)) + ".", 0.01)],
traps: [TR(b / 2, "La médiane n'est pas le milieu de l'intervalle : la densité n'est pas constante."), TR((2 * b) / 3, "C'est l'espérance ; la médiane partage l'aire en deux moitiés."), TR((b * b) / 2, "C'est m² : prends la racine.")] }); },
],
3: [
() => { const a = R.int(0, 6), L = pk([2, 3, 4, 6, 12]), b = a + L, E = (a + b) / 2, E2 = (a * a + a * b + b * b) / 3, v = (L * L) / 12;
return QN("La variable aléatoire " + M("X") + " suit une loi uniforme sur " + M("[" + a + " \\,;\\, " + b + "]") + ". Calcule sa variance " + M("V(X) = E(X^2) - E(X)^2") + " (fraction acceptée).", v,
M("E(X) = " + fT(E)) + " ; " + M("E(X^2) = \\frac{1}{" + L + "}\\int_{" + a + "}^{" + b + "} x^2\\,dx = \\frac{" + b ** 3 + " - " + a ** 3 + "}{" + 3 * L + "} = " + fT(E2)) + " ; " + M("V(X) = " + fT(E2) + " - " + fT(E * E) + " = " + fT(v)) + " (en général " + M("\\frac{(b - a)^2}{12}") + ").",
{ ctx: "variance-uniforme", guide: [GR(M("E(X)") + " ?", E, M(fT(E)) + "."), GR(M("E(X^2)") + " ?", E2, M(fT(E2)) + "."), GR(M("V(X)") + " ?", v, M(fT(v)) + ".")],
traps: [TR(E2, "C'est E(X²) ; retire encore E(X)²."), TR((L * L) / 4, "V = (b − a)² ÷ 12 pour une loi uniforme."), TR(L / 12, "La variance fait intervenir le carré de la longueur.")] }); },
() => { const c0 = pk(EXPO), m = pk([2, 4, 5, 8, 10]), v = m * Math.LN2;
return QR(c0[0] + " suit une loi exponentielle de moyenne " + M("E(X) = " + m) + ". Calcule sa médiane, la valeur " + M("t") + " telle que " + M("P(X \\le t) = \\frac{1}{2}") + " (au centième).", v, 0.01,
"Pour une loi exponentielle, " + M("E(X) = \\frac{1}{\\lambda}") + ", donc " + M("\\lambda = \\frac{1}{" + m + "}") + ". " + M("1 - e^{-\\lambda t} = \\frac{1}{2} \\iff t = \\frac{\\ln 2}{\\lambda} = " + m + "\\ln 2 \\approx " + dT(rd(v, 0.01), 2)) + " : la moitié des cas s'arrêtent avant la moyenne.",
{ ctx: "exponentielle-mediane-" + c0[1], guide: [GR(M("\\lambda") + " ?", 1 / m, M(fT(1 / m)) + "."), GR("Médiane (au centième) ?", v, M(m + "\\ln 2 \\approx " + dT(rd(v, 0.01), 2)) + ".", 0.01)],
traps: [TR(m, "La médiane d'une loi exponentielle est plus petite que la moyenne : t = ln 2 ÷ λ."), TR(m / 2, "Résous 1 − e^(−λt) = 1/2 avec ln."), TR(Math.LN2 / m, "λ = 1/" + m + " : t = ln 2 ÷ λ = " + m + " ln 2.")] }); },
() => { const b = pk([2, 3, 4, 6]), [fr, num] = pk([[3, 7 / 27], [4, 5 / 32]]), x0 = b / fr, k = 6 / b ** 3;
return QN("La variable aléatoire " + M("X") + " a pour densité " + M("f(x) = kx(" + b + " - x)") + " sur " + M("[0 \\,;\\, " + b + "]") + " (0 ailleurs). Calcule " + M("P(X \\le " + fT(x0) + ")") + " (fraction acceptée).", num,
M("\\int_0^{" + b + "} x(" + b + " - x)\\,dx = \\frac{" + b ** 3 + "}{6}") + ", donc " + M("k = " + fT(k)) + ". Puis " + M("P = k\\left[\\frac{" + b + "x^2}{2} - \\frac{x^3}{3}\\right]_0^{" + fT(x0) + "} = " + fT(num)) + ".",
{ ctx: "densite-parabole", guide: [GR(M("k") + " ?", k, M(fT(k)) + "."), GR(M("P(X \\le " + fT(x0) + ")") + " ?", num, M(fT(num)) + ".")],
traps: [TR(1 / fr, "La densité n'est pas constante : intègre f de 0 à " + fS(x0) + "."), TR(num * 2, "Vérifie k : l'aire totale doit valoir 1."), TR(1 - num, "C'est P(X > " + fS(x0) + ").")] }); },
() => { const c0 = pk(EXPO), lam = pk([0.1, 0.2, 0.25, 0.5]), s = pk([2, 3, 4]), t = pk([1, 2, 4]), v = Math.exp(-lam * t);
return QR(c0[0] + " suit une loi exponentielle de paramètre " + M("\\lambda = " + dT(lam)) + ". Sachant que " + M("X > " + s) + ", quelle est la probabilité que " + M("X > " + (s + t)) + " ? (au millième)", v, 0.001,
M("P_{X > " + s + "}(X > " + (s + t) + ") = \\frac{P(X > " + (s + t) + ")}{P(X > " + s + ")} = \\frac{e^{-" + dT(r6(lam * (s + t))) + "}}{e^{-" + dT(r6(lam * s)) + "}} = e^{-" + dT(r6(lam * t)) + "} \\approx " + dT(rd(v, 0.001), 3)) + " : la loi exponentielle est « sans mémoire ».",
{ ctx: "sans-memoire-" + c0[1], guide: [GR(M("P(X > " + (s + t) + ")") + " (au millième) ?", Math.exp(-lam * (s + t)), M("e^{-" + dT(r6(lam * (s + t))) + "} \\approx " + dT(rd(Math.exp(-lam * (s + t)), 0.001), 3)) + ".", 0.001), GR("Probabilité conditionnelle (au millième) ?", v, M("e^{-" + dT(r6(lam * t)) + "} \\approx " + dT(rd(v, 0.001), 3)) + ".", 0.001)],
traps: [TR(Math.exp(-lam * (s + t)), "C'est P(X > " + (s + t) + ") sans condition ; divise par P(X > " + s + ")."), TR(Math.exp(-lam * s), "Ce qui compte, c'est la durée supplémentaire " + t + ", pas " + s + "."), TR(1 - v, "On demande X > " + (s + t) + ", la survie.")] }); },
],
};



const Phi = (z) => { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; };
const ph4 = (z) => +Phi(z).toFixed(4);


const rd3 = (v) => Math.round(+(v * 1000).toFixed(6)) / 1000;

const tab = (zs) => "On donne " + [...new Set(zs.map((z) => r6(z)))].sort((a, b) => a - b).map((z) => M("\\Phi(" + dT(z, 3) + ") \\approx " + dT(ph4(z), 4))).join(" ; ") + ", où " + M("\\Phi(z) = P(Z \\le z)") + ".";

const NP = [[100, 0.5, 5, "On lance " + 100 + " fois une pièce équilibrée ; " + M("X") + " est le nombre de « pile »."], [400, 0.5, 10, "On lance 400 fois une pièce équilibrée ; " + M("X") + " est le nombre de « pile »."],
[625, 0.8, 10, "On sème 625 graines ; chacune germe avec la probabilité 0,8, indépendamment des autres ; " + M("X") + " est le nombre de graines qui germent."], [625, 0.2, 10, "625 élèves répondent au hasard à une même question à 5 choix ; "  + M("X") + " est le nombre de bonnes réponses."],
[1600, 0.5, 20, "Dans une ville, 50 % des habitants approuvent un projet ; on interroge 1'600 personnes au hasard ; " + M("X") + " compte celles qui l'approuvent."], [2500, 0.2, 20, "Un fabricant sait que 20 % de ses clients rappellent le service après-vente ; sur 2'500 clients, " + M("X") + " compte ceux qui rappellent."],
[25, 0.5, 2.5, "On lance 25 fois une pièce équilibrée ; " + M("X") + " est le nombre de « face »."]];


const NP2 = NP.filter((c) => c[2] <= 10);
const AN = {
1: [
() => { const C = pk([[100, 0.8, "On sème 100 graines qui germent chacune avec la probabilité 0,8"], [400, 0.8, "On sème 400 graines qui germent chacune avec la probabilité 0,8"], [400, 0.1, "Une machine produit 400 pièces, chacune défectueuse avec la probabilité 0,1"],
[900, 0.1, "Une machine produit 900 pièces, chacune défectueuse avec la probabilité 0,1"], [400, 0.9, "Une compagnie vend 400 billets ; chaque passager se présente avec la probabilité 0,9"], [48, 0.25, "Un QCM compte 48 questions à 4 choix, auxquelles on répond au hasard"], [100, 0.5, "On lance 100 fois une pièce équilibrée"]]), [n, p] = C, mu = n * p, V = n * p * (1 - p), s = Math.sqrt(V);
return QN(C[2] + ". Le nombre " + M("X") + " de succès suit la loi " + M("B(" + n + " \\,;\\, " + dT(p) + ")") + ", qu'on approche par une loi normale " + M("N(\\mu \\,;\\, \\sigma)") + ". Donne " + M("\\sigma") + ".", s,
M("\\mu = np = " + nb(mu)) + " ; " + M("\\sigma = \\sqrt{np(1 - p)} = \\sqrt{" + nb(mu) + " \\cdot " + dT(r6(1 - p)) + "} = \\sqrt{" + nb(r6(V)) + "} = " + nb(s)) + ".",
{ ctx: "parametres-sigma", guide: [GR(M("\\mu = np") + " ?", mu, M(nb(mu)) + "."), GR("Variance " + M("np(1 - p)") + " ?", V, M(nb(r6(V))) + "."), GR(M("\\sigma") + " ?", s, M(nb(s)) + ".")],
traps: [TR(V, "C'est la variance ; l'écart-type en est la racine."), TR(Math.sqrt(mu), "σ = √(np(1 − p)) : n'oublie pas le facteur 1 − p."), TR(mu, "C'est la moyenne μ.")] }); },
() => { const C = pk(NP), [n, p, s] = C, mu = n * p, [k, v, lab] = pk([[1, 84, "\\mu + \\sigma"], [2, 97.5, "\\mu + 2\\sigma"], [-1, 16, "\\mu - \\sigma"], [-2, 2.5, "\\mu - 2\\sigma"]]), b = mu + k * s;
return QN(C[3] + " On approche " + M("X") + " par une variable " + M("Y") + " de loi normale de même moyenne et de même écart-type. D'après la règle 68-95-99,7, que vaut environ " + M("P(Y \\le " + nb(b) + ")") + " (en %) ?", v,
M("\\mu = " + nb(mu)) + ", " + M("\\sigma = " + nb(s)) + " : " + M(nb(b) + " = " + lab) + ". " + (Math.abs(k) === 1 ? "68 % entre μ − σ et μ + σ, donc 34 % de chaque côté, et 50 % sous μ" : "95 % entre μ − 2σ et μ + 2σ, donc 47,5 % de chaque côté, et 50 % sous μ") + " : " + M(nb(v) + "\\,\\%") + ".",
{ ctx: "regle-68-95", guide: [GR("Combien d'écarts-types séparent " + M(nb(b)) + " de la moyenne " + M(nb(mu)) + " ? (signe compris)", k, M("\\frac{" + nb(b) + " - " + nb(mu) + "}{" + nb(s) + "} = " + k) + "."), GR(M("P(Y \\le " + nb(b) + ")") + " en % ?", v, M(nb(v) + "\\,\\%") + ".")],
traps: [TR(Math.abs(k) === 1 ? 68 : 95, "C'est la part de l'intervalle centré ; ici on veut tout ce qui est sous " + nb(b) + "."), TR(Math.abs(k) === 1 ? 34 : 47.5, "Ajoute la moitié sous la moyenne (50 %)."), TR(100 - v, "Tu as pris l'autre côté.")] }); },
() => { const C = pk(NP), [n, p, s] = C, mu = n * p, k = Math.floor(mu) + pk([1, 2, 3, 4]) * (s / 2.5), z = (k + 0.5 - mu) / s;
return QN(C[3] + " On approche " + M("P(X \\le " + k + ")") + " par " + M("P(Y \\le " + k + "{,}5)") + ", où " + M("Y") + " suit la loi normale de moyenne " + M("\\mu = np") + " et d'écart-type " + M("\\sigma = \\sqrt{np(1 - p)}") + " (correction de continuité). Calcule la valeur centrée réduite " + M("z = \\frac{" + k + "{,}5 - \\mu}{\\sigma}") + ".", z,
M("\\mu = " + nb(mu)) + ", " + M("\\sigma = " + nb(s)) + " : " + M("z = \\frac{" + nb(k + 0.5) + " - " + nb(mu) + "}{" + nb(s) + "} = " + nb(r6(z))) + ".",
{ ctx: "correction-z", guide: [GR(M("\\mu") + " ?", mu, M(nb(mu)) + "."), GR(M("\\sigma") + " ?", s, M(nb(s)) + "."), GR(M("z") + " ?", z, M(nb(r6(z))) + ".")],
traps: [TR((k - mu) / s, "Avec la correction de continuité, on part de " + k + ",5, pas de " + k + "."), TR((k - 0.5 - mu) / s, "Pour X ≤ " + k + ", on ajoute 0,5 (on englobe le bâton de " + k + ")."), TR(k + 0.5 - mu, "Divise par σ = " + String(s).replace(".", ",") + ".")] }); },
],
2: [
() => { const C = pk(NP2), [n, p, s] = C, mu = n * p, k = Math.floor(mu) + R.int(1, 3) * (s === 2.5 ? 1 : s / 5) * pk([1, 2]), zc = (k + 0.5 - mu) / s, v = ph4(zc);
return QR(C[3] + " On approche " + M("X") + " par une loi normale (avec correction de continuité). " + tab([zc, (k - mu) / s, (k - 0.5 - mu) / s]) + " Calcule une valeur approchée de " + M("P(X \\le " + k + ")") + " (au millième).", rd3(v), 0.001,
M("\\mu = " + nb(mu)) + ", " + M("\\sigma = " + nb(s)) + ". " + M("P(X \\le " + k + ") \\approx P(Y \\le " + nb(k + 0.5) + ") = \\Phi\\left(\\frac{" + nb(k + 0.5) + " - " + nb(mu) + "}{" + nb(s) + "}\\right) = \\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + ".",
{ ctx: "proba-inf", guide: [GR(M("z") + " (avec la correction de continuité) ?", zc, M(dT(zc, 3)) + "."), GR(M("P(X \\le " + k + ")") + " (au millième) ?", rd3(v), M("\\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + ".", 0.001)],
traps: [TR(ph4((k - mu) / s), "Correction de continuité : P(X ≤ " + k + ") ≈ P(Y ≤ " + k + ",5)."), TR(ph4((k - 0.5 - mu) / s), "Pour « ≤ " + k + " », on ajoute 0,5 : la valeur " + k + " est comprise."), TR(1 - v, "Φ donne la probabilité d'être en dessous de z.")] }); },
() => { const C = pk(NP2), [n, p, s] = C, mu = n * p, k = Math.floor(mu) + R.int(1, 3) * (s === 2.5 ? 1 : s / 5) * pk([1, 2]), zc = (k - 0.5 - mu) / s, v = 1 - ph4(zc);
return QR(C[3] + " On approche " + M("X") + " par une loi normale (avec correction de continuité). " + tab([zc, (k - mu) / s, (k + 0.5 - mu) / s]) + " Calcule une valeur approchée de " + M("P(X \\ge " + k + ")") + " (au millième).", rd3(v), 0.001,
M("P(X \\ge " + k + ") \\approx P(Y \\ge " + nb(k - 0.5) + ") = 1 - \\Phi(" + dT(zc, 3) + ") \\approx 1 - " + dT(ph4(zc), 4) + " = " + dT(r6(v), 4)) + ".",
{ ctx: "proba-sup", guide: [GR(M("z") + " pour la borne corrigée " + M(nb(k - 0.5)) + " ?", zc, M(dT(zc, 3)) + "."), GR(M("P(X \\ge " + k + ")") + " (au millième) ?", rd3(v), M("1 - " + dT(ph4(zc), 4) + " = " + dT(r6(v), 4)) + ".", 0.001)],
traps: [TR(ph4(zc), "Φ(z) est la probabilité d'être en dessous ; « au moins » : 1 − Φ(z)."), TR(1 - ph4((k + 0.5 - mu) / s), "Pour « ≥ " + k + " », la borne corrigée est " + k + " − 0,5."), TR(1 - ph4((k - mu) / s), "N'oublie pas la correction de continuité (" + k + " − 0,5).")] }); },
() => { const C = pk(NP2), [n, p, s] = C, mu = n * p, k = Math.floor(mu) + R.int(1, 3) * (s === 2.5 ? 1 : s / 5) * pk([1, 2]), zc = (k - 0.5 - mu) / s, v = ph4(zc);
return QR(C[3] + " On approche " + M("X") + " par une loi normale (avec correction de continuité). " + tab([zc, (k - mu) / s, (k + 0.5 - mu) / s]) + " Calcule une valeur approchée de " + M("P(X < " + k + ")") + " (au millième).", rd3(v), 0.001,
"Inégalité stricte : " + M("P(X < " + k + ") = P(X \\le " + (k - 1) + ") \\approx P(Y \\le " + nb(k - 0.5) + ") = \\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + ".",
{ ctx: "proba-stricte", guide: [GR("Plus grande valeur entière de " + M("X") + " permise ?", k - 1, M(k - 1) + "."), GR(M("z") + " (borne " + M(nb(k - 0.5)) + ") ?", zc, M(dT(zc, 3)) + "."), GR("Probabilité (au millième) ?", rd3(v), M("\\approx " + dT(v, 4)) + ".", 0.001)],
traps: [TR(ph4((k + 0.5 - mu) / s), "X < " + k + " exclut " + k + " : la borne corrigée est " + k + " − 0,5."), TR(ph4((k - mu) / s), "Applique la correction de continuité."), TR(1 - v, "On veut les valeurs inférieures à " + k + ".")] }); },
],
3: [
() => { const C = pk(NP2.filter((c) => Number.isInteger(c[0] * c[1]))) , [n, p, s] = C, mu = n * p, d = R.int(1, 3) * (s === 2.5 ? 1 : s / 5) * pk([1, 2]), zc = (d + 0.5) / s, v = r6(2 * ph4(zc) - 1);
return QR(C[3] + " On approche " + M("X") + " par une loi normale (avec correction de continuité). " + tab([zc, d / s, (d - 0.5) / s]) + " Calcule une valeur approchée de " + M("P(" + (mu - d) + " \\le X \\le " + (mu + d) + ")") + " (au millième).", rd3(v), 0.001,
M("P \\approx P(" + nb(mu - d - 0.5) + " \\le Y \\le " + nb(mu + d + 0.5) + ") = \\Phi(" + dT(zc, 3) + ") - \\Phi(-" + dT(zc, 3) + ") = 2\\Phi(" + dT(zc, 3) + ") - 1 \\approx " + dT(v, 4)) + ".",
{ ctx: "proba-intervalle", guide: [GR(M("z") + " pour la borne " + M(nb(mu + d + 0.5)) + " ?", zc, M(dT(zc, 3)) + "."), GR("Probabilité (au millième) ?", rd3(v), M("2 \\cdot " + dT(ph4(zc), 4) + " - 1 = " + dT(v, 4)) + ".", 0.001)],
traps: [TR(ph4(zc), "Φ(z) compte tout ce qui est sous " + nb(mu + d + 0.5) + " ; retire ce qui est sous " + nb(mu - d - 0.5) + "."), TR(r6(2 * ph4(d / s) - 1), "Correction de continuité : élargis l'intervalle de 0,5 de chaque côté."), TR(r6(ph4(zc) - 0.5), "Par symétrie, l'intervalle centré vaut 2Φ(z) − 1.")] }); },
() => { const [n, p, s] = pk([[400, 0.9, 6], [100, 0.5, 5], [400, 0.5, 10]]) , mu = n * p, S = mu + pk([1, 2]) * (s === 5 ? 5 : s / 2) + (s === 5 ? 0 : pk([0, s / 2])), zc = (S + 0.5 - mu) / s, v = r6(1 - ph4(zc));
const ctxT = p === 0.9 ? "Une compagnie vend " + nb(n) + " billets pour un vol de " + nb(S) + " places ; chaque passager se présente avec la probabilité 0,9, indépendamment des autres." : "Un atelier gratuit accepte " + nb(n) + " inscriptions pour " + nb(S) + " places, car en moyenne un inscrit sur deux ne vient pas : chaque inscrit vient avec la probabilité 0,5, indépendamment des autres." ;
return QR(ctxT + " " + tab([zc, (S - mu) / s, (S - 0.5 - mu) / s]) + " Avec l'approximation normale (correction de continuité), calcule la probabilité qu'il y ait plus de personnes que de places (au millième).", rd3(v), 0.001,
M("X \\sim B(" + n + " \\,;\\, " + dT(p) + ")") + ", " + M("\\mu = " + nb(mu)) + ", " + M("\\sigma = " + nb(s)) + ". Trop de monde : " + M("X \\ge " + (S + 1)) + ", soit " + M("P(Y \\ge " + nb(S + 0.5) + ") = 1 - \\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + ".",
{ ctx: "surreservation", guide: [GR(M("\\mu") + " ?", mu, M(nb(mu)) + "."), GR(M("\\sigma") + " ?", s, M(nb(s)) + "."), GR(M("z") + " pour la borne corrigée " + M(nb(S + 0.5)) + " ?", zc, M(dT(zc, 3)) + "."), GR("Probabilité (au millième) ?", rd3(v), M("\\approx " + dT(v, 4)) + ".", 0.001)],
traps: [TR(ph4(zc), "C'est la probabilité que tout le monde ait une place ; on demande le contraire."), TR(r6(1 - ph4((S - 0.5 - mu) / s)), "Trop de monde, c'est au moins " + (S + 1) + " personnes : borne corrigée " + S + ",5."), TR(r6(1 - ph4((S - mu) / s)), "Applique la correction de continuité.")] }); },
() => { const C = pk(NP), [n, p, s] = C, mu = n * p, b = mu + 1.96 * s - 0.5, k = Math.ceil(b - 1e-9);
return QN(C[3] + " On approche " + M("X") + " par une loi normale (avec correction de continuité) ; on donne " + M("\\Phi(1{,}96) \\approx 0{,}975") + ". Quel est le plus petit entier " + M("k") + " tel que " + M("P(X \\le k) \\ge 0{,}975") + " ?", k,
M("P(X \\le k) \\approx \\Phi\\left(\\frac{k + 0{,}5 - " + nb(mu) + "}{" + nb(s) + "}\\right) \\ge 0{,}975 \\iff k + 0{,}5 \\ge " + nb(mu) + " + 1{,}96 \\cdot " + nb(s) + " = " + nb(r6(mu + 1.96 * s))) + ", donc " + M("k \\ge " + nb(r6(b))) + " : " + M("k = " + k) + ".",
{ ctx: "seuil", guide: [GR(M("\\mu + 1{,}96\\sigma") + " ?", r6(mu + 1.96 * s), M(nb(r6(mu + 1.96 * s))) + "."), GR("Plus petit entier " + M("k") + " (" + M("k + 0{,}5") + " doit dépasser cette valeur) ?", k, M(k) + ".")],
traps: [TR(Math.ceil(mu + 1.96 * s), "Correction de continuité : c'est k + 0,5 qui doit atteindre μ + 1,96σ."), TR(Math.floor(b), "On cherche le plus petit entier au-dessus de " + String(r6(b)).replace(".", ",") + "."), TR(Math.ceil(mu + 2 * s - 0.5) === k ? Math.ceil(mu + s) : Math.ceil(mu + 2 * s - 0.5), "Utilise z = 1,96, la valeur de la table.")] }); },
],
};


const PROBS = {

geoesp: [() => { const [cx, nm, u, cs, hs] = pk([["tente", "Une tente a la forme d'une pyramide régulière à base carrée", "m", [2, 2.4, 3, 4], [1.5, 2, 2.5, 3]], ["toit", "Le toit d'une tour est une pyramide régulière à base carrée", "m", [4, 5, 6, 8], [3, 4, 5, 6, 7]],
["verre", "Un presse-papier en verre est une pyramide régulière à base carrée", "cm", [4, 5, 6, 8], [3, 4, 5, 6]]]), c = pk(cs), h = pk(hs), oa = (c * Math.SQRT2) / 2, sa = Math.hypot(h, oa), V = (c * c * h) / 3, ex = Number.isInteger(r6(V * 100)), ang = deg(h / (c / 2));
return Object.assign(P(nm + " de côté " + nb(c) + " " + u + " et de hauteur " + nb(h) + " " + u + ".", [["a) Longueur d'une arête latérale (" + u + ", au centième)", rd(sa, 0.01), 0.01], ["b) Angle entre une face et la base (°, au dixième)", rd(ang, 0.1), 0.1], ["c) Volume (" + u + "³" + (ex ? "" : ", au centième") + ")", ex ? r6(V) : rd(V, 0.01), ex ? 0 : 0.01]],
["Arête : Pythagore avec la hauteur et la demi-diagonale de la base (" + nb(c).replace("{,}", ",") + "√2 ÷ 2).", "Face : triangle rectangle formé par la hauteur et le milieu d'un côté de la base (à " + nb(c / 2).replace("{,}", ",") + " " + u + " du centre)."],
"a) " + M("\\sqrt{" + nb(h * h) + " + " + nb(r6(oa * oa)) + "} \\approx " + dT(rd(sa, 0.01), 2)) + " " + u + " ; b) " + M("\\arctan\\frac{" + nb(h) + "}{" + nb(c / 2) + "} \\approx " + dT(rd(ang, 0.1), 1) + "°") + " ; c) " + M("\\frac{" + nb(r6(c * c)) + " \\cdot " + nb(h) + "}{3} " + (ex ? "= " + nb(r6(V)) : "\\approx " + dT(rd(V, 0.01), 2))) + " " + u + "³.", pyrFig(c, h)), { ctx: cx }); }],
densite: [() => { const [cx, txt, u, bs] = pk([["appel", "La durée (en minutes) d'un appel suit la densité", "min", [4, 6, 8, 10, 12]], ["attente", "Le temps d'attente (en minutes) à un guichet suit la densité", "min", [5, 10, 15, 20]],
["cible", "Une fléchette tombe au hasard sur une cible de rayon # cm. Sa distance au centre (en cm) suit la densité", "cm", [10, 20, 30, 40]]]), b = pk(bs), t = pk([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8].map((z) => r6(z * b)).filter((z) => Number.isInteger(z * 2))), pt = r6((t * t) / (b * b));
return Object.assign(P(txt.replace("#", b) + " " + M("f(x) = kx") + " sur " + M("[0 \\,;\\, " + b + "]") + " (0 ailleurs).", [["a) Valeur de k (fraction acceptée)", 2 / (b * b)], ["b) P(X ≤ " + nb(t).replace("{,}", ",") + ") (fraction ou décimal)", pt], ["c) Valeur moyenne E(X) (" + u + ", fraction acceptée)", (2 * b) / 3]],
["Aire totale = 1 : ∫ de 0 à " + b + " de kx dx = k · " + b + "²/2.", "P(X ≤ t) = ∫ de 0 à t de kx dx ; E(X) = ∫ x f(x) dx."],
"a) " + M("k \\cdot \\frac{" + b * b + "}{2} = 1 \\iff k = \\frac{2}{" + b * b + "}" + (b % 2 ? "" : " = \\frac{1}{" + (b * b) / 2 + "}")) + " ; b) " + M("\\frac{" + nb(r6(t * t)) + "}{" + b * b + "} = " + fT(pt)) + (Number.isInteger(r6(pt * 10000)) ? " = " + M(nb(pt)) : "") + " ; c) " + M("\\int_0^{" + b + "} kx^2\\,dx = \\frac{2 \\cdot " + b + "}{3} = " + fT((2 * b) / 3)) + " " + u + "."), { ctx: cx }); }],




approxnorm: [
() => { const [n, mu, s, S] = pk([[100, 90, 3, 91], [100, 90, 3, 94], [100, 90, 3, 97], [400, 360, 6, 361], [400, 360, 6, 367], [400, 360, 6, 370]]), zc = (S + 0.5 - mu) / s, ph = ph4(zc), v = r6(1 - ph);
return Object.assign(P("Une compagnie vend " + n + " billets pour un vol de " + S + " places ; chaque passager se présente avec la probabilité 0,9, indépendamment des autres. On donne " + M("\\Phi(" + dT(zc, 3) + ") \\approx " + dT(ph, 4)) + ".", [["a) Nombre moyen de passagers μ", mu], ["b) Écart-type σ", s], ["c) Probabilité de surréservation (au dix-millième, avec la table)", v, 0.0001]],
["σ = √(" + n + " · 0,9 · 0,1).", "Trop de passagers : X ≥ " + (S + 1) + ", borne corrigée " + S + ",5."], "a) " + M(n + " \\cdot 0{,}9 = " + mu) + " ; b) " + M("\\sqrt{" + n + " \\cdot 0{,}9 \\cdot 0{,}1} = \\sqrt{" + s * s + "} = " + s) + " ; c) " + M("P(Y \\ge " + nb(S + 0.5) + ") = 1 - \\Phi\\left(\\frac{" + nb(S + 0.5) + " - " + mu + "}{" + s + "}\\right) = 1 - \\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + "."), { ctx: "surreservation" }); },
() => { const [n, mu, s, j] = pk([[100, 80, 4, 1], [100, 80, 4, 3], [100, 80, 4, 5], [100, 80, 4, 7], [625, 500, 10, 4], [625, 500, 10, 9], [625, 500, 10, 14], [625, 500, 10, 19]]), k = mu - j, zc = (mu - k + 0.5) / s, v = ph4(zc), qui = n === 100 ? "Un sachet contient 100 graines" : "Un maraîcher sème 625 graines";
return Object.assign(P(qui + " ; chacune germe avec la probabilité 0,8, indépendamment des autres. On approche le nombre X de graines qui germent par une loi normale (avec correction de continuité). On donne " + M("\\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + ".", [["a) Moyenne μ", mu], ["b) Écart-type σ", s], ["c) Probabilité qu'au moins " + k + " graines germent (au dix-millième, avec la table)", v, 0.0001]],
["σ = √(np(1 − p)).", "Au moins " + k + " : X ≥ " + k + ", borne corrigée " + (k - 1) + ",5 ; par symétrie, P(Z ≥ −z) = Φ(z)."],
"a) " + M(n + " \\cdot 0{,}8 = " + mu) + " ; b) " + M("\\sqrt{" + n + " \\cdot 0{,}8 \\cdot 0{,}2} = \\sqrt{" + s * s + "} = " + s) + " ; c) " + M("P(Y \\ge " + nb(k - 0.5) + ") = P\\left(Z \\ge -" + dT(zc, 3) + "\\right) = \\Phi(" + dT(zc, 3) + ") \\approx " + dT(v, 4)) + "."), { ctx: "germination" }); },
() => { const [n, mu, s, d, cx] = pk([[100, 50, 5, 2, 0], [100, 50, 5, 4, 0], [100, 50, 5, 7, 0], [400, 200, 10, 9, 0], [400, 200, 10, 14, 0], [1600, 800, 20, 19, 1], [1600, 800, 20, 39, 1]]), zc = (d + 0.5) / s, ph = ph4(zc), v = r6(2 * ph - 1);
const T = cx ? "Dans une ville, la moitié des habitants approuvent un projet. On interroge " + nb(n) + " personnes au hasard ; X compte celles qui l'approuvent." : "On lance " + n + " fois une pièce équilibrée ; X est le nombre de « pile ».";
return Object.assign(P(T + " On approche X par une loi normale (avec correction de continuité). On donne " + M("\\Phi(" + dT(zc, 3) + ") \\approx " + dT(ph, 4)) + ".", [["a) Moyenne μ", mu], ["b) Écart-type σ", s], ["c) " + M("P(" + (mu - d) + " \\le X \\le " + (mu + d) + ")") + " (au dix-millième, avec la table)", v, 0.0001]],
["σ = √(n · 0,5 · 0,5).", "Correction de continuité : on élargit l'intervalle de 0,5 de chaque côté ; par symétrie, P = 2Φ(z) − 1."],
"a) " + M(nb(n) + " \\cdot 0{,}5 = " + mu) + " ; b) " + M("\\sqrt{" + nb(n) + " \\cdot 0{,}25} = " + s) + " ; c) " + M("P(" + nb(mu - d - 0.5) + " \\le Y \\le " + nb(mu + d + 0.5) + ") = 2\\Phi(" + dT(zc, 3) + ") - 1 \\approx " + dT(v, 4)) + "."), { ctx: "intervalle-centre" }); },
],
};


reg([
{ id: "geoesp", theme: "es", label: "Géométrie dans l'espace : solides, sections", ex: "d = \\sqrt{a^2 + b^2 + c^2}", CH: [15], lv: GE, probs: PROBS.geoesp,
hint: "Ramène chaque calcul à un triangle rectangle : diagonale de la base, puis diagonale du solide (Pythagore deux fois). Angle avec un plan : angle avec la projection sur ce plan. Section parallèle à la base d'une pyramide ou d'un cône : réduction de rapport k (longueurs × k, aires × k², volumes × k³).",
lesson: ["Géométrie dans l'espace", "Trouver le bon triangle rectangle caché dans le solide.",
"Diagonale d'un pavé \\(a \\times b \\times c\\) : \\(d = \\sqrt{a^2 + b^2 + c^2}\\) (cube : \\(a\\sqrt{3}\\)). L'angle entre une droite et un plan est l'angle entre la droite et sa projection sur le plan : on le calcule dans un triangle rectangle (tangente, sinus ou cosinus). L'angle entre deux plans se mesure avec deux droites perpendiculaires à leur droite commune (pour une face de pyramide : la hauteur de la face et le segment du centre au milieu du côté). Section plane : on cherche les points où le plan coupe les arêtes ; sa nature (triangle, rectangle, hexagone…) se lit sur les longueurs. Un plan parallèle à la base d'une pyramide ou d'un cône donne une réduction de la base, de rapport \\(k\\) = distance au sommet ÷ hauteur. En perspective cavalière, la face avant est en vraie grandeur et les fuyantes sont réduites.",
["Pavé \\(2 \\times 3 \\times 6\\) : \\(d = \\sqrt{4 + 9 + 36} = 7\\)", "Pyramide de base \\(6 \\times 6\\), hauteur 4 : angle face-base \\(\\arctan\\frac{4}{3} \\approx 53{,}1°\\)"],
"L'angle avec la base se calcule avec la projection (diagonale de la base, demi-diagonale…), pas avec une arête quelconque."],
comps: ["Diagonales, volumes, perspective cavalière", "Angles dans un solide ; sections d'un cube ou d'un pavé", "Sections parallèles, tronc de cône, section hexagonale, angle entre deux faces"],
act: { retiens: { regle: "Diagonale d'un pavé : Pythagore deux fois, \\(d^2 = a^2 + b^2 + c^2\\). L'angle entre une droite et un plan se calcule avec sa projection sur le plan.", exemple: ["Pavé \\(2 \\times 3 \\times 6\\) : \\(d^2 = 4 + 9 + 36 = 49\\), \\(d = 7\\).", "Cube d'arête 4 : \\(d = 4\\sqrt{3} \\approx 6{,}93\\)."], piege: "La diagonale n'est pas la somme des arêtes, et l'angle avec la base se mesure avec la diagonale de la base, pas avec une arête." },
predict: { q: "Dans un cube d'arête 1, la grande diagonale mesure…", choices: ["environ 1,73 (√3)", "3", "environ 1,41 (√2)"], good: 0, why: "Diagonale d'une face : √2 ; puis √(2 + 1) = √3 ≈ 1,73. √2 est la diagonale d'une face seulement." },
defis: ["Un pavé mesure 2 cm × 3 cm × 6 cm. Tape la longueur de sa diagonale.", "Dans ce pavé, la diagonale de la base mesure √13 ≈ 3,61 cm. Tape l'angle (en degrés, à l'unité) entre la diagonale du pavé et la base."],
play: toi(["d² = 2² + 3² + 6²", "tan α = 6 ÷ √13"], [W(7, "√(4 + 9 + 36) = √49 = 7 cm."), W(59, "arctan(6 ÷ 3,61) ≈ 59° : la diagonale monte raide, car la hauteur 6 est grande.")]) } },
{ id: "densite", niv: "R", theme: "no", label: "Variables aléatoires continues (densité)", ex: "P(a \\le X \\le b) = \\int_a^b f(x)\\,dx", CH: [15], lv: DE, probs: PROBS.densite,
hint: "Une densité f est positive et son intégrale totale vaut 1 (ce qui fixe une constante k). P(a ≤ X ≤ b) = ∫ f de a à b (une aire) ; P(X = a) = 0. E(X) = ∫ x f(x) dx. Uniforme sur [a ; b] : f = 1/(b − a). Exponentielle : P(X ≤ t) = 1 − e^(−λt), E(X) = 1/λ.",
lesson: ["Variables aléatoires continues", "Quand X peut prendre toutes les valeurs d'un intervalle, la probabilité devient une aire.",
"Une densité \\(f\\) vérifie \\(f(x) \\ge 0\\) et \\(\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1\\). Alors \\(P(a \\le X \\le b) = \\int_a^b f(x)\\,dx\\) (et \\(P(X = a) = 0\\) : « \\(\\le\\) » ou « \\(<\\) », c'est pareil). Espérance \\(E(X) = \\int x f(x)\\,dx\\), variance \\(V(X) = E(X^2) - E(X)^2\\). Loi uniforme sur \\([a \\,;\\, b]\\) : \\(f = \\frac{1}{b - a}\\), \\(E = \\frac{a + b}{2}\\), \\(V = \\frac{(b - a)^2}{12}\\). Loi exponentielle de paramètre \\(\\lambda\\) : \\(f(x) = \\lambda e^{-\\lambda x}\\) (\\(x \\ge 0\\)), \\(P(X \\le t) = 1 - e^{-\\lambda t}\\), \\(E = \\frac{1}{\\lambda}\\) ; elle est « sans mémoire ».",
["\\(f(x) = kx\\) sur \\([0 \\,;\\, 4]\\) : \\(8k = 1\\), \\(k = \\frac{1}{8}\\).", "Exponentielle, \\(\\lambda = 0{,}5\\) : \\(P(X \\le 2) = 1 - e^{-1} \\approx 0{,}632\\)."],
"La densité n'est pas une probabilité : \\(f(x)\\) peut dépasser 1 ; seule l'aire sous la courbe compte."],
comps: ["Densité : trouver la constante ; loi uniforme", "Probabilités et espérance avec une densité ; loi exponentielle ; médiane", "Variance ; densité polynomiale ; médiane et absence de mémoire de la loi exponentielle"],
act: { retiens: { regle: "Une densité a une aire totale de 1 ; une probabilité est l'aire sous la courbe entre deux bornes.", exemple: ["\\(f(x) = kx\\) sur \\([0 \\,;\\, 4]\\) : \\(\\int_0^4 kx\\,dx = 8k = 1\\), \\(k = \\frac{1}{8}\\).", "Uniforme sur \\([0 \\,;\\, 10]\\) : \\(P(2 \\le X \\le 5) = \\frac{3}{10}\\)."], piege: "\\(f(x)\\) n'est pas \\(P(X = x)\\) : pour une variable continue, \\(P(X = x) = 0\\)." },
predict: { q: "Le temps d'attente d'un bus est uniforme entre 0 et 10 minutes. Probabilité d'attendre exactement 5 minutes (pile) ?", choices: ["0", "1/10", "1/2"], good: 0, why: "Une seule valeur n'a pas de largeur : l'aire au-dessus d'un point est nulle. On calcule des probabilités d'intervalles." },
defis: ["\\(f(x) = kx\\) sur \\([0 \\,;\\, 4]\\). Tape \\(k\\) pour que l'aire totale vaille 1.", "Avec cette densité, tape \\(P(X \\le 2)\\)."],
play: toi(["Aire du triangle sous kx entre 0 et 4 : 4 · 4k ÷ 2 = 8k", "Aire de 0 à 2 : 2 · 2k ÷ 2 avec k = 1/8"], [W(0.125, "8k = 1 donne k = 1/8.", 0.0005), W(0.25, "2 · (2/8) ÷ 2 = 1/4 : la moitié de l'intervalle ne porte qu'un quart de la probabilité.", 0.0005)]) } },
{ id: "approxnorm", niv: "R", theme: "no", label: "Approximation de la loi binomiale par la loi normale", ex: "B(n \\,;\\, p) \\approx N\\left(np \\,;\\, \\sqrt{np(1 - p)}\\right)", CH: [15], lv: AN, probs: PROBS.approxnorm,
hint: "μ = np, σ = √(np(1 − p)). Correction de continuité : P(X ≤ k) ≈ P(Y ≤ k + 0,5) ; P(X ≥ k) ≈ P(Y ≥ k − 0,5) ; P(X < k) = P(X ≤ k − 1). Puis z = (borne − μ) ÷ σ et Φ(z) dans la table.",
lesson: ["Approximation normale", "Pour n grand, l'histogramme d'une loi binomiale ressemble à une courbe en cloche.",
"Si \\(X \\sim B(n \\,;\\, p)\\) avec \\(np\\) et \\(n(1 - p)\\) assez grands (plus de 5), on approche \\(X\\) par \\(Y \\sim N(\\mu \\,;\\, \\sigma)\\) avec \\(\\mu = np\\) et \\(\\sigma = \\sqrt{np(1 - p)}\\). Correction de continuité : chaque valeur entière \\(k\\) occupe l'intervalle \\([k - 0{,}5 \\,;\\, k + 0{,}5]\\), donc \\(P(X \\le k) \\approx P(Y \\le k + 0{,}5)\\) et \\(P(X \\ge k) \\approx P(Y \\ge k - 0{,}5)\\). On centre et on réduit : \\(z = \\frac{x - \\mu}{\\sigma}\\), puis \\(P(Y \\le x) = \\Phi(z)\\) (table ou calculatrice), \\(\\Phi(-z) = 1 - \\Phi(z)\\).",
["\\(B(100 \\,;\\, 0{,}5)\\) : \\(\\mu = 50\\), \\(\\sigma = 5\\) ; \\(P(X \\le 57) \\approx \\Phi(1{,}5) \\approx 0{,}933\\)", "\\(P(X \\ge 57) \\approx 1 - \\Phi(1{,}3) \\approx 0{,}097\\)"],
"« Strictement moins de 57 », c'est « au plus 56 » : la borne corrigée est 56,5."],
comps: ["Paramètres μ et σ ; règle 68-95-99,7 ; valeur centrée réduite avec correction de continuité", "P(X ≤ k), P(X ≥ k), P(X < k) avec la table de Φ", "Intervalle centré ; surréservation ; seuil à 97,5 %"],
act: { retiens: { regle: "\\(X \\sim B(n \\,;\\, p)\\) s'approche par \\(N(np \\,;\\, \\sqrt{np(1 - p)})\\). Pour \\(P(X \\le k)\\), on prend \\(k + 0{,}5\\) (correction de continuité), puis \\(z = \\frac{k + 0{,}5 - \\mu}{\\sigma}\\).", exemple: ["\\(B(100 \\,;\\, 0{,}5)\\) : \\(\\mu = 50\\), \\(\\sigma = \\sqrt{25} = 5\\).", "\\(P(X \\le 57)\\) : \\(z = \\frac{57{,}5 - 50}{5} = 1{,}5\\)."], piege: "Sans le 0,5, on oublie la moitié du bâton de 57." },
predict: { q: "On lance 100 fois une pièce. Le nombre de « pile » est le plus souvent…", choices: ["proche de 50, à quelques unités près (écart-type 5)", "exactement 50", "n'importe quel nombre entre 0 et 100"], good: 0, why: "μ = 50 et σ = √(100 · 0,5 · 0,5) = 5 : environ 95 % des séries donnent entre 40 et 60 « pile »." },
defis: ["\\(X \\sim B(100 \\,;\\, 0{,}5)\\). Tape son écart-type \\(\\sigma\\).", "Avec la correction de continuité, tape la valeur \\(z\\) qui sert à calculer \\(P(X \\le 57)\\)."],
play: toi(["σ = √(n · p · (1 − p)) = √(100 · 0,5 · 0,5)", "z = (57 + 0,5 − 50) ÷ 5"], [W(5, "√25 = 5."), W(1.5, "z = 7,5 ÷ 5 = 1,5 ; P(X ≤ 57) ≈ Φ(1,5) ≈ 0,933.")]) } },
]);
if (typeof LESSON_FIGS !== "undefined") LESSON_FIGS.geoesp = () => paveFig(6, 3, 2, { accent: [["A", "G", 1], ["A", "C", 1]], lab: "pavé et sa diagonale" });
})();

