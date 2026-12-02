






(() => {
const VA = (id, lv, g, ...fns) => { const w = fns.map((f) => () => { const q = f(); if (q) q.co = g; return q; }); VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat(w); };
const PX = (id, g, f) => { (PROBX[id] = PROBX[id] || []).push(() => Object.assign(f(), { co: g })); };
const PR = (q, parts, hints, sol, o = {}) => Object.assign({ q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol }, o);
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const D = (v) => dec(r6(v));
const rd = (v, s) => Math.round(v / s) * s;
const A = (v, s) => D(rd(v, s));
const who = () => pk([["Lina", "elle"], ["Noé", "il"], ["Inès", "elle"], ["Yanis", "il"], ["Mia", "elle"], ["Sam", "il"], ["Léa", "elle"], ["Tom", "il"]]);
const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [9, 40, 41], [12, 16, 20]];

const figPoteaux = (h1, h2, d) => GEO().pt("A", 0, 0, false).pt("B", d, 0, false).pt("C", d, h2, false).pt("E", 0, h1, false)
.seg([-d * 0.08, 0], [d * 1.08, 0]).seg("A", "E", { w: 3 }).seg("B", "C", { w: 3 }).seg("E", "C", { cls: "f-accent" })
.side("A", "E", N10(h1) + " m").side("B", "C", N10(h2) + " m").side("A", "B", N10(d) + " m").raw((T) => { const ex = T.X([0, h1]), ey = T.Y([0, h1]), cx = T.X([d, h2]), cy = T.Y([d, h2]), m = (cy - ey) / (cx - ex || 1);
return T.txt((ex + cx) / 2, (ey + cy) / 2 - 7 - Math.abs(m) * 30, "câble ?"); }).svg("deux poteaux reliés par un câble");
const figTrapR = (B, b, h, s) => GEO().pt("A", 0, 0, false).pt("B", B, 0, false).pt("C", b, h, false).pt("E", 0, h, false).poly(["A", "B", "C", "E"]).right("A", "B", "E").right("E", "A", "C")
.side("A", "B", N10(B) + " cm").side("E", "C", N10(b) + " cm").side("B", "C", N10(s) + " cm").svg("trapèze rectangle");
function N10(v) { return String(r6(v)).replace(".", ","); }


VA("pyth", 1, [10],
() => { const h = pk([4, 4.5, 5, 6, 3.6]), d = pk([1.2, 1.5, 1.8, 2]), L = Math.sqrt(h * h + d * d);
return QV("Pour atteindre une fenêtre située à " + M(D(h) + "\\ \\text{m}") + " du sol, on appuie une échelle contre le mur (vertical) : son sommet arrive juste sous la fenêtre et son pied est à " + M(D(d) + "\\ \\text{m}") + " du mur. Quelle doit être la longueur de l'échelle (en m, arrondie au centième) ?", L,
"L'échelle est l'hypoténuse du triangle rectangle (mur, sol, échelle) : " + M("L^2 = " + D(h) + "^2 + " + D(d) + "^2 = " + D(h * h) + " + " + D(d * d) + " = " + D(h * h + d * d)) + ", donc " + M("L = \\sqrt{" + D(h * h + d * d) + "} \\approx " + A(L, 0.01)) + " m.",
{ round: 0.01, ctx: "echelle-fenetre", guide: [GS("L'échelle est l'hypoténuse (en face de l'angle droit entre le mur et le sol). " + M(D(h) + "^2 + " + D(d) + "^2") + " = ?", r6(h * h + d * d), M(D(h * h) + " + " + D(d * d) + " = " + D(h * h + d * d)) + "."), GS("Racine carrée, arrondie au centième ?", L, M("\\sqrt{" + D(h * h + d * d) + "} \\approx " + A(L, 0.01)) + " m.", 0.01)],
traps: [TRAP(h + d, "On n'additionne pas les longueurs : on additionne leurs carrés, puis on prend la racine."), TRAP(r6(h * h + d * d), "C'est " + M("L^2") + " : il manque la racine carrée."), TRAP(Math.sqrt(h * h - d * d), "L'échelle est le plus grand côté (l'hypoténuse) : on additionne les carrés.")] }); },
() => { const [a, b] = pk([[2.4, 1.8], [3.2, 1.5], [1.6, 2.7], [4.5, 2.2], [3.5, 1.2], [2.8, 3.6]]), d = Math.sqrt(a * a + b * b), [w, il] = who();
return QV(w + " marche " + M(D(a) + "\\ \\text{km}") + " vers le nord, puis " + M(D(b) + "\\ \\text{km}") + " vers l'est. À quelle distance de son point de départ se trouve-t-" + il + ", à vol d'oiseau ? (en km, arrondie au dixième)", d,
"Le nord et l'est forment un angle droit : la distance cherchée est l'hypoténuse. " + M("d^2 = " + D(a) + "^2 + " + D(b) + "^2 = " + D(a * a + b * b)) + ", donc " + M("d \\approx " + A(d, 0.1)) + " km.",
{ round: 0.1, ctx: "rando", guide: [GS("Nord puis est : un angle droit. " + M(D(a) + "^2 + " + D(b) + "^2") + " = ?", r6(a * a + b * b), M(D(a * a) + " + " + D(b * b) + " = " + D(a * a + b * b)) + "."), GS("Distance (racine, au dixième) ?", d, M("\\approx " + A(d, 0.1)) + " km.", 0.1)],
traps: [TRAP(a + b, "C'est le chemin parcouru, pas la distance à vol d'oiseau : on additionne les carrés, puis on prend la racine."), TRAP(r6(a * a + b * b), "C'est " + M("d^2") + " : prends la racine.")] }); },
);

VA("pyth", 2, [10],
() => { const [d, D0, C] = pk([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [10, 24, 26], [12, 35, 37], [12, 16, 20]]), h2 = pk([3, 4, 5, 6]), h1 = h2 + d;
return QV("Une tyrolienne relie le sommet de deux poteaux verticaux, de " + M(h1 + "\\ \\text{m}") + " et " + M(h2 + "\\ \\text{m}") + " de haut, plantés à " + M(D0 + "\\ \\text{m}") + " l'un de l'autre sur un sol horizontal. Quelle est la longueur du câble, supposé bien tendu (en m) ?", C,
"La différence de hauteur vaut " + M(h1 + " - " + h2 + " = " + d) + " m. Le câble est l'hypoténuse d'un triangle rectangle de cathètes " + M(D0) + " m et " + M(d) + " m : " + M("L^2 = " + D0 + "^2 + " + d + "^2 = " + C * C) + ", donc " + M("L = " + C) + " m.",
{ ctx: "tyrolienne", fig: figPoteaux(h1, h2, D0), guide: [GS("Différence de hauteur entre les deux sommets (en m) ?", d, M(h1 + " - " + h2 + " = " + d) + " m."), GS("Triangle rectangle : " + M(D0 + "^2 + " + d + "^2") + " = ?", C * C, M(D0 * D0 + " + " + d * d + " = " + C * C) + "."), GS("Longueur du câble ?", C, M("\\sqrt{" + C * C + "} = " + C) + " m.")],
traps: [TRAP(Math.sqrt(D0 * D0 + h1 * h1), "Le câble ne descend pas jusqu'au sol : la cathète verticale est la différence des hauteurs, " + M(d) + " m."), TRAP(D0 + d, "On additionne les carrés, puis on prend la racine."), TRAP(C * C, "C'est " + M("L^2") + ".")] }); },
() => { const L = pk([5, 6, 7.5, 8, 10]), h = pk([24, 30, 36, 40, 45].filter((v) => v <= 8 * L)), H = h / 100, x = Math.sqrt(L * L - H * H);
return QV("Une rampe d'accès pour fauteuils roulants mesure " + M(D(L) + "\\ \\text{m}") + " de long (la pente) et permet de monter de " + M(h + "\\ \\text{cm}") + ". Quelle longueur occupe-t-elle au sol, horizontalement (en m, arrondie au centième) ?", x,
"La rampe est l'hypoténuse ; la hauteur " + M(h + "\\ \\text{cm} = " + D(H) + "\\ \\text{m}") + " et la longueur au sol sont les cathètes : " + M("x^2 = " + D(L) + "^2 - " + D(H) + "^2 = " + D(L * L) + " - " + D(H * H) + " = " + D(L * L - H * H)) + ", donc " + M("x \\approx " + A(x, 0.01)) + " m.",
{ round: 0.01, ctx: "rampe-sol", guide: [GS("La hauteur en mètres ?", H, M(h + "\\ \\text{cm} = " + D(H)) + " m."), GS("La rampe est l'hypoténuse : on soustrait. " + M(D(L) + "^2 - " + D(H) + "^2") + " = ?", r6(L * L - H * H), M(D(L * L - H * H)) + "."), GS("Longueur au sol (au centième) ?", x, M("\\approx " + A(x, 0.01)) + " m.", 0.01)],
traps: [TRAP(Math.sqrt(L * L + H * H), "La rampe est l'hypoténuse (le plus grand côté) : pour une cathète, on soustrait les carrés."), TRAP(L - H, "On soustrait les carrés, pas les longueurs."), TRAP(L * L - H * H, "C'est " + M("x^2") + " : prends la racine.")] }); },
);

VA("pyth", 3, [10],
() => { const [a, b, c] = pk(TRIP.filter((t) => t[2] <= 30)), k = pk([1, 2]), [AC, BC, AB] = [a * k, b * k, c * k], h = (AC * BC) / AB;
return QV("Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AC = " + AC) + " cm et " + M("AB = " + AB) + " cm. Calcule la hauteur issue de " + M("C") + " (perpendiculaire à " + M("[AB]") + "), en cm, arrondie au centième.", h,
M("BC^2 = " + AB + "^2 - " + AC + "^2 = " + BC * BC) + ", donc " + M("BC = " + BC) + " cm. Aire : " + M("\\frac{" + AC + " \\cdot " + BC + "}{2} = " + (AC * BC) / 2) + " cm², mais aussi " + M("\\frac{" + AB + " \\cdot h}{2}") + " : " + M("h = \\frac{" + AC * BC + "}{" + AB + "} \\approx " + A(h, 0.01)) + " cm.",
{ round: 0.01, ctx: "hauteur-angle-droit", fig: GF.rightTri(BC, AC, { la: "", lb: AC + " cm", lc: AB + " cm" }), guide: [GS("L'hypoténuse est " + M("AB") + ". " + M("BC") + " = ?", BC, M("\\sqrt{" + AB * AB + " - " + AC * AC + "} = " + BC) + " cm."), GS("Aire du triangle avec les cathètes (en cm²) ?", (AC * BC) / 2, M("\\frac{" + AC + " \\cdot " + BC + "}{2} = " + (AC * BC) / 2) + " cm²."), GS("La même aire vaut " + M("\\frac{" + AB + " \\cdot h}{2}") + ". Hauteur " + M("h") + " (au centième) ?", h, M("h = \\frac{2 \\cdot " + (AC * BC) / 2 + "}{" + AB + "} \\approx " + A(h, 0.01)) + " cm.", 0.01)],
traps: [TRAP(BC, "C'est la cathète " + M("BC") + " ; la hauteur issue de " + M("C") + " tombe perpendiculairement sur l'hypoténuse."), TRAP((AC * BC) / 2, "C'est l'aire ; la hauteur vaut 2 · aire ÷ " + M("AB") + "."), TRAP((AC * BC) / (2 * AB), "Aire = base · hauteur ÷ 2 : la hauteur vaut 2 · aire ÷ base.")] }); },
() => { const [t, k, n] = pk([[[3, 4, 5], 30, 6], [[3, 4, 5], 40, 12], [[3, 4, 5], 50, 18], [[3, 4, 5], 30, 12], [[8, 15, 17], 10, 20], [[5, 12, 13], 10, 15]]), [a, b, c] = t.map((v) => v * k), Pr = 2 * (a + b), Pt = a + b + c, m = (n * Pr) / Pt, [w] = who();
return QV("Un terrain rectangulaire mesure " + M(b + "\\ \\text{m}") + " sur " + M(a + "\\ \\text{m}") + ". " + w + " court autour du terrain (le long des quatre côtés) ; Malik court sur un circuit triangulaire : deux côtés du terrain et une diagonale. Ils courent à la même vitesse, pendant le même temps. " + w + " fait " + n + " tours : combien de tours fait Malik ?", m,
"Diagonale : " + M("\\sqrt{" + b + "^2 + " + a + "^2} = \\sqrt{" + c * c + "} = " + c) + " m. Un tour de " + w + " : " + M("2 \\cdot (" + b + " + " + a + ") = " + Pr) + " m, donc " + M(n + " \\cdot " + Pr + " = " + n * Pr) + " m en tout. Un tour de Malik : " + M(b + " + " + a + " + " + c + " = " + Pt) + " m, donc " + M(n * Pr + " : " + Pt + " = " + m) + " tours.",
{ ctx: "jogging", guide: [GS("Longueur de la diagonale (en m) ?", c, M("\\sqrt{" + b * b + " + " + a * a + "} = " + c) + " m."), GS("Distance parcourue par " + w + " (en m) ?", n * Pr, M(n + " \\cdot " + Pr + " = " + n * Pr) + " m."), GS("Longueur d'un tour de Malik (en m) ?", Pt, M(Pt) + " m."), GS("Nombre de tours de Malik ?", m, M(n * Pr + " : " + Pt + " = " + m) + ".")],
traps: [TRAP(n, "Le circuit de Malik est plus court (la diagonale raccourcit) : il fait plus de tours."), TRAP((n * Pt) / Pr, "Le circuit de Malik est plus court : il fait plus de tours que " + w + ", pas moins (distance totale ÷ longueur d'un tour).")] }); },
);

VA("pythfig", 1, [10],
() => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), [d1, d2] = [2 * a, 2 * b], o = pk([["Un panneau de signalisation", "panneau"], ["Un carreau de vitrail", "vitrail"], ["Un carreau de céramique", "carreau"]]);
return QV(o[0] + " a la forme d'un losange dont les diagonales mesurent " + M(d1 + "\\ \\text{cm}") + " et " + M(d2 + "\\ \\text{cm}") + ". Calcule la longueur d'un côté du losange (en cm).", c,
"Les diagonales d'un losange se coupent en leur milieu, à angle droit : un côté est l'hypoténuse d'un triangle rectangle de cathètes " + M(a) + " et " + M(b) + " cm (les demi-diagonales). " + M("c^2 = " + a + "^2 + " + b + "^2 = " + c * c) + ", donc " + M("c = " + c) + " cm.",
{ ctx: "losange-" + o[1], guide: [GS("Les diagonales se coupent en leur milieu à angle droit. Demi-diagonales : " + M(d1 + " : 2") + " = ?", a, M(a) + " cm (et " + M(d2 + " : 2 = " + b) + " cm)."), GS(M(a + "^2 + " + b + "^2") + " = ?", c * c, M(a * a + " + " + b * b + " = " + c * c) + "."), GS("Côté ?", c, M(c) + " cm.")],
traps: [TRAP(Math.sqrt(d1 * d1 + d2 * d2), "Les cathètes sont les DEMI-diagonales : les diagonales se coupent en leur milieu."), TRAP(a + b, "On additionne les carrés des demi-diagonales, puis on prend la racine.")] }); },
);

VA("pythfig", 2, [10],
() => { const [p, h, s] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 6, 10], [12, 5, 13]]), b = pk([4, 5, 6, 7, 8, 10]), B = b + p, Ar = ((B + b) * h) / 2;
return QV("Un trapèze rectangle a deux angles droits (voir la figure). Ses bases mesurent " + M(B + "\\ \\text{cm}") + " et " + M(b + "\\ \\text{cm}") + ", et son côté oblique " + M(s + "\\ \\text{cm}") + ". Calcule son aire (en cm²).", Ar,
"En abaissant la hauteur depuis l'extrémité de la petite base, on obtient un triangle rectangle de cathètes " + M(B + " - " + b + " = " + p) + " et " + M("h") + ", d'hypoténuse " + M(s) + " : " + M("h = \\sqrt{" + s + "^2 - " + p + "^2} = " + h) + " cm. Aire : " + M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + Ar) + " cm².",
{ ctx: "trapeze-rect", fig: figTrapR(B, b, h, s), guide: [GS("Abaisse la hauteur depuis l'extrémité de la petite base. Le petit côté du triangle rectangle obtenu, au sol (en cm) ?", p, M(B + " - " + b + " = " + p) + " cm."), GS("Hauteur du trapèze : " + M(s + "^2 - " + p + "^2") + ", puis la racine ?", h, M("\\sqrt{" + s * s + " - " + p * p + "} = " + h) + " cm."), GS("Aire du trapèze (en cm²) ?", Ar, M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + Ar) + " cm².")],
traps: [TRAP(((B + b) * s) / 2, "Le côté oblique n'est pas la hauteur : calcule d'abord la hauteur avec Pythagore."), TRAP((B + b) * h, "Aire du trapèze : (grande base + petite base) · hauteur, divisé par 2."), TRAP(h, "C'est la hauteur ; on demande l'aire.")] }); },
() => { const H = pk([200, 210, 220, 236, 225]), p = pk([45, 55, 60, 65]), l = pk([80, 100, 120]), d = Math.sqrt(H * H + p * p);
return QV("On monte une armoire couchée sur le sol : hauteur " + M(H + "\\ \\text{cm}") + ", largeur " + M(l + "\\ \\text{cm}") + ", profondeur " + M(p + "\\ \\text{cm}") + ". Pour la redresser, elle pivote sur un de ses côtés : le coin le plus haut décrit la diagonale du côté (hauteur et profondeur). Calcule cette diagonale (en cm, à l'unité) : c'est la hauteur nécessaire pour la redresser.", d,
"Le côté de l'armoire est un rectangle de " + M(H) + " cm sur " + M(p) + " cm (la largeur ne sert pas) : " + M("d = \\sqrt{" + H + "^2 + " + p + "^2} = \\sqrt{" + (H * H + p * p) + "} \\approx " + Math.round(d)) + " cm : il faut au moins cette hauteur sous le plafond.",
{ round: 1, ctx: "armoire", guide: [GS("Quelles dimensions forment le côté qui pivote ? Somme des carrés de la hauteur et de la profondeur ?", H * H + p * p, M(H + "^2 + " + p + "^2 = " + (H * H + p * p)) + " (la largeur ne sert pas)."), GS("Diagonale (à l'unité) ?", d, M("\\approx " + Math.round(d)) + " cm.", 1)],
traps: [TRAP(Math.sqrt(H * H + l * l), "La largeur ne sert pas : l'armoire pivote sur le côté formé par la hauteur et la profondeur."), TRAP(Math.sqrt(H * H + l * l + p * p), "Ce n'est pas la grande diagonale du pavé : le côté qui pivote est un rectangle (hauteur × profondeur)."), TRAP(H + p, "On additionne les carrés, puis on prend la racine.")] }); },
);

VA("pythfig", 3, [10],
() => { const W = pk([8, 9, 10, 12]), h = pk([2.4, 3, 3.2, 3.5, 4]), m = pk([2.5, 2.8, 3]), e = pk([0.4, 0.5, 0.6]), x = W / 2, L = Math.sqrt(x * x + h * h) + e;
return QV("La façade d'un chalet est un rectangle de " + M(W + "\\ \\text{m}") + " de large et " + M(D(m) + "\\ \\text{m}") + " de haut, surmonté d'un toit à deux pans égaux dont le faîte est à " + M(D(h) + "\\ \\text{m}") + " au-dessus des murs. Chaque chevron va du faîte au bord du mur et dépasse encore de " + M(D(e) + "\\ \\text{m}") + ". Quelle est la longueur d'un chevron (en m, arrondie au centième) ?", L,
"Le faîte est au-dessus du milieu de la façade : un pan est l'hypoténuse d'un triangle rectangle de cathètes " + M(N10(x).replace(",", "{,}")) + " m (demi-largeur) et " + M(D(h)) + " m. " + M("\\sqrt{" + D(x) + "^2 + " + D(h) + "^2} = \\sqrt{" + D(x * x + h * h) + "} \\approx " + A(Math.sqrt(x * x + h * h), 0.01)) + " m, plus le dépassement : " + M("\\approx " + A(L, 0.01)) + " m (la hauteur des murs ne sert pas).",
{ round: 0.01, ctx: "chalet", fig: GF.house(W, m, h, { a: N10(W) + " m", b: N10(m) + " m", h: N10(h) + " m" }), guide: [GS("Le faîte est au-dessus du milieu : demi-largeur (en m) ?", x, M(D(x)) + " m."), GS("Longueur d'un pan (au centième) : " + M("\\sqrt{" + D(x) + "^2 + " + D(h) + "^2}") + " ≈ ?", Math.sqrt(x * x + h * h), M("\\approx " + A(Math.sqrt(x * x + h * h), 0.01)) + " m.", 0.01), GS("Avec le dépassement (au centième) ?", L, M("\\approx " + A(L, 0.01)) + " m.", 0.01)],
traps: [TRAP(Math.sqrt(W * W + h * h) + e, "Le faîte est au milieu : la cathète horizontale est la DEMI-largeur."), TRAP(Math.sqrt(x * x + h * h), "N'oublie pas le dépassement du chevron."), TRAP(Math.sqrt(x * x + (h + m) ** 2) + e, "La hauteur des murs ne sert pas : on mesure le pan depuis le haut du mur.")] }); },
() => { const c = pk([4, 5, 6, 8, 10, 12]), h = Math.sqrt(c * c - (c / 2) ** 2), Ar = 3 * c * h;
return QV("Un hexagone régulier de côté " + M(c + "\\ \\text{cm}") + " se découpe en six triangles équilatéraux de côté " + M(c + "\\ \\text{cm}") + ". Calcule l'aire de l'hexagone (en cm², arrondie au dixième).", Ar,
"Hauteur d'un triangle équilatéral : elle coupe le côté en deux, " + M("h = \\sqrt{" + c + "^2 - " + D(c / 2) + "^2} = \\sqrt{" + D(c * c - c * c / 4) + "} \\approx " + A(h, 0.01)) + " cm. Aire d'un triangle : " + M("\\frac{" + c + " \\cdot h}{2}") + " ; hexagone : " + M("6 \\cdot \\frac{" + c + " \\cdot h}{2} = " + 3 * c + " \\cdot \\sqrt{" + D(c * c - c * c / 4) + "} \\approx " + A(Ar, 0.1)) + " cm².",
{ round: 0.1, ctx: "hexagone", guide: [GS("La hauteur d'un triangle équilatéral coupe le côté en deux : demi-côté ?", c / 2, M(D(c / 2)) + " cm."), GS("Hauteur (au centième) : " + M("\\sqrt{" + c + "^2 - " + D(c / 2) + "^2}") + " ≈ ?", h, M("\\approx " + A(h, 0.01)) + " cm.", 0.01), GS("Aire de l'hexagone : 6 triangles, " + M("6 \\cdot \\frac{" + c + " \\cdot h}{2}") + " (garde la valeur de " + M("h") + " de la calculatrice ; au dixième) ?", Ar, M("6 \\cdot \\frac{" + c + " \\cdot h}{2} \\approx " + A(Ar, 0.1)) + " cm².", 0.1)],
traps: [TRAP((6 * c * c) / 2, "La hauteur du triangle n'est pas son côté : calcule-la avec Pythagore (demi-côté)."), TRAP(6 * c * h, "Aire d'un triangle = base · hauteur ÷ 2."), TRAP(Math.sqrt(c * c + (c / 2) ** 2) * 3 * c, "Le côté du triangle est l'hypoténuse : pour la hauteur, on soustrait.")] }); },
);


PX("pyth", [10], () => { const H = pk([8, 9, 10, 12]), hA = pk([6, 7.5, 8]), d = pk([3, 4, 4.5, 5]), x = pk([12.5, 15, 18]), c = Math.sqrt(hA * hA + d * d), Lt = 3 * (c + 0.5);
return PR("Une antenne verticale de " + M(H + "\\ \\text{m}") + " est tenue par trois câbles identiques, attachés à " + M(D(hA) + "\\ \\text{m}") + " de hauteur et fixés au sol à " + M(D(d) + "\\ \\text{m}") + " du pied de l'antenne. On compte " + M("0{,}5\\ \\text{m}") + " de plus par câble pour les nœuds. Le câble coûte " + M(D(x) + "\\ \\text{CHF}") + " le mètre.",
[["a) Longueur d'un câble tendu, sans les nœuds (m, au centième)", c, 0.01], ["b) Longueur de câble à acheter pour les trois câbles (m, au dixième)", Lt, 0.1], ["c) Prix du câble (CHF, au franc près)", Lt * x, 1]],
["a) Le câble, l'antenne et le sol forment un triangle rectangle : la hauteur d'attache (pas la hauteur de l'antenne) et la distance au pied.", "b) 3 · (câble + 0,5 m).", "c) Longueur · prix du mètre."],
"a) " + M("\\sqrt{" + D(hA) + "^2 + " + D(d) + "^2} = \\sqrt{" + D(hA * hA + d * d) + "} \\approx " + A(c, 0.01)) + " m ; b) " + M("3 \\cdot (" + A(c, 0.01) + " + 0{,}5) \\approx " + A(Lt, 0.1)) + " m ; c) " + M("\\approx " + Math.round(Lt * x)) + " CHF (la hauteur de l'antenne, " + H + " m, ne sert pas).", { ctx: "antenne" }); });
PX("pythfig", [10], () => { const H = pk([210, 220, 230, 236]), p = pk([50, 55, 60]), P = 250, d = Math.sqrt(H * H + p * p), H2 = pk([235, 240, 242]), pm = Math.sqrt(P * P - H2 * H2);
return PR("Pour monter une armoire, on l'assemble couchée sur le sol, puis on la redresse en la faisant pivoter sur un de ses côtés. Le plafond de la chambre est à " + M(P + "\\ \\text{cm}") + ". Une première armoire mesure " + M(H + "\\ \\text{cm}") + " de haut, " + M("100\\ \\text{cm}") + " de large et " + M(p + "\\ \\text{cm}") + " de profondeur.",
[["a) Diagonale du côté qui pivote, hauteur × profondeur (cm, au dixième)", d, 0.1], ["b) Espace qui reste sous le plafond pendant la rotation (cm, au dixième)", P - d, 0.1], ["c) Une autre armoire mesure " + H2 + " cm de haut. Profondeur maximale pour pouvoir la redresser (cm, au dixième) ?", pm, 0.1]],
["a) Le côté qui pivote est un rectangle hauteur × profondeur : sa diagonale est l'hypoténuse.", "b) Plafond − diagonale.", "c) La diagonale doit valoir au plus " + P + " cm : profondeur² = " + P + "² − " + H2 + "²."],
"a) " + M("\\sqrt{" + H + "^2 + " + p + "^2} = \\sqrt{" + (H * H + p * p) + "} \\approx " + A(d, 0.1)) + " cm ; b) " + M(P + " - " + A(d, 0.1) + " \\approx " + A(P - d, 0.1)) + " cm ; c) " + M("\\sqrt{" + P + "^2 - " + H2 + "^2} = \\sqrt{" + (P * P - H2 * H2) + "} \\approx " + A(pm, 0.1)) + " cm (la largeur ne sert pas).", { ctx: "armoire" }); });
})();

