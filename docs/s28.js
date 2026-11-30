


(function () {
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const u = (s) => ("\\ \\text{" + s.replace(/\^([23])/, "}^$1\\text{") + "}").replace(/\\text\{\}$/, "");
const Q = (v, s) => M(N(v) + u(s));
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const g2 = (a, b) => (b ? g2(b, a % b) : Math.abs(a));
const F = (n, d) => { const g = g2(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const pd = (t) => colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg, i) => (i % 2 ? seg : seg.replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"))).join(""));
const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)) }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);
const P1 = (n) => (n === 1 ? "" : "s");
const D = Math.PI / 180;

const EX2 = [
() => { const v = pk([15, 20, 25]), h0 = pk([1, 2]);
return X({ id: "f2", lv: 1, titre: "Le lancer franc", q: "La hauteur (en m) d'un ballon est " + M("h(t) = -5t^2 + " + v + "t + " + h0) + ", où " + M("t") + " est le temps en secondes.",
parts: [{ label: "À quel instant le ballon est-il au plus haut ?", pts: 1 }, { label: "Quelle est la hauteur maximale ?", pts: 1 }, { label: "Le ballon touche-t-il un plafond situé à " + Q(v * v / 20 + h0 - 1, "m") + " ? Justifie.", pts: 1 }],
sol: ul([M("t = -\\frac{" + v + "}{2 \\cdot (-5)} = " + N(v / 10)) + " s.", M("h(" + N(v / 10) + ") = " + N(v * v / 20 + h0)) + " m.", "Oui : la hauteur maximale dépasse le plafond de 1 m."]) }); },
() => { const p = pk([-3, -2, -1]), q = pk([2, 3, 4, 5]);
return X({ id: "f2formes", lv: 2, titre: "Trois écritures d'une même parabole", q: "Soit " + M("f(x) = (x " + (p < 0 ? "+ " + -p : "- " + p) + ")(x - " + q + ")") + ".",
parts: [{ label: "Donne les zéros et l'ordonnée à l'origine.", pts: 1 }, { label: "Écris la forme développée.", pts: 1 }, { label: "Écris la forme canonique et donne le sommet.", pts: 2 }],
sol: ul([M(p) + " et " + M(q) + " ; " + M("f(0) = " + p * q) + ".", M("x^2 " + (-(p + q) < 0 ? "- " + (p + q) : "+ " + -(p + q)) + "x " + (p * q < 0 ? "- " + -p * q : "+ " + p * q)) + ".", "Sommet au milieu des zéros : " + M("x_S = " + N((p + q) / 2)) + ", " + M("f(x_S) = " + N(-(((q - p) / 2) ** 2))) + " ; " + M("f(x) = (x - " + N((p + q) / 2) + ")^2 - " + N(((q - p) / 2) ** 2)) + "."]) }); },
() => { const L = pk([20, 24, 40]);
return X({ id: "optim", lv: 2, titre: "L'enclos le long du mur", q: "Avec " + Q(L, "m") + " de grillage, on fabrique un enclos rectangulaire adossé à un mur (le mur remplace un côté). On note " + M("x") + " la largeur (côtés perpendiculaires au mur).",
parts: [{ label: "Exprime la longueur, puis l'aire " + M("A(x)") + ".", pts: 2 }, { label: "Quelle largeur donne l'aire maximale ? Quelle est cette aire ?", pts: 2 }],
sol: ul(["Longueur " + M(L + " - 2x") + " ; " + M("A(x) = x(" + L + " - 2x) = -2x^2 + " + L + "x") + ".", M("x = \\frac{" + L + "}{4} = " + N(L / 4)) + " m ; " + M("A = " + N(L * L / 8)) + " m²."]) }); },
() => { const a = pk([1, 2]), p = pk([-1, 1, 2]), q = p + pk([3, 4]);
return X({ id: "ineq2", lv: 3, titre: "Quand la fonction est-elle positive ?", q: "Soit " + M("f(x) = " + (a === 1 ? "" : a) + "x^2 " + (-(p + q) * a < 0 ? "- " + (p + q) * a : "+ " + -(p + q) * a) + "x " + (a * p * q < 0 ? "- " + -a * p * q : "+ " + a * p * q)) + " et " + M("g(x) = " + (a === 1 ? "" : a) + "x " + (a * p > 0 ? "- " + a * p : "+ " + -a * p)) + ".",
parts: [{ label: "Résous " + M("f(x) = 0") + ".", pts: 1 }, { label: "Résous " + M("f(x) > 0") + " (tableau de signes ou parabole).", pts: 1 }, { label: "Résous " + M("f(x) \\le g(x)") + ".", pts: 2 }],
sol: ul([M(p) + " et " + M(q) + ".", M("x < " + p) + " ou " + M("x > " + q) + ".", M("f(x) - g(x) = " + a + "(" + "x - " + p + ")(x - " + (q + 1) + ")").replace(/- -/g, "+ ") + " ≤ 0 : " + M("[" + p + " \\,;\\, " + (q + 1) + "]") + "."]) }); },
];
const RAISON2 = [
() => X({ id: "eq2", lv: 1, titre: "Trouve l'erreur", q: who() + " résout " + M("x^2 = 5x") + " en divisant par " + M("x") + " : « " + M("x = 5") + " ».", parts: [{ label: "Quelle solution a été perdue ? Pourquoi ?", pts: 1 }, { label: "Résous correctement.", pts: 1 }], sol: ul(["x = 0 : on ne peut pas diviser par x s'il peut être nul.", M("x(x - 5) = 0") + " : " + M("x = 0") + " ou " + M("x = 5") + "."]) }),
() => X({ id: "eq2disc", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« x² + 4 = 0 n'a pas de solution réelle. »", pts: 1 }, { label: "« Si a et c sont de signes contraires, ax² + bx + c = 0 a deux solutions. »", pts: 1 }], sol: ul(["<b>Vrai</b> : un carré n'est jamais égal à −4.", "<b>Vrai</b> : " + M("\\Delta = b^2 - 4ac > 0") + " car " + M("-4ac > 0") + "."]) }),
];

const EXF = [
() => { const F = pk([8, 10, 12]), p = pk([0.5, 0.8]);
return X({ id: "modaff", lv: 1, titre: "La location de trottinette", q: "Une trottinette coûte " + Q(F, "CHF") + " de déblocage, puis " + Q(p, "CHF") + " par minute. Un vélo électrique se loue sans frais de déblocage, à " + Q(p + 0.5, "CHF") + " par minute.",
parts: [{ label: "Écris les prix " + M("T(x)") + " et " + M("V(x)") + " pour " + M("x") + " minutes.", pts: 1 }, { label: "À partir de combien de minutes la trottinette est-elle moins chère ?", pts: 2 }],
sol: ul([M("T(x) = " + F + " + " + N(p) + "x") + " ; " + M("V(x) = " + N(p + 0.5) + "x") + ".", M(F + " + " + N(p) + "x < " + N(p + 0.5) + "x \\iff x > " + 2 * F) + " : dès " + (2 * F + 1) + " minutes."]) }); },
() => { const a = pk([2, 3]), b = pk([-1, 1, 4]);
return X({ id: "transf", lv: 2, titre: "Déplacer une parabole", q: "On part de " + M("f(x) = x^2") + " et on construit " + M("g(x) = (x - " + a + ")^2 " + (b < 0 ? "- " + -b : "+ " + b)) + ".",
parts: [{ label: "Décris les déplacements qui envoient le graphe de f sur celui de g.", pts: 1 }, { label: "Donne le sommet de g et l'image du point " + M("(1 \\,;\\, 1)") + " de f.", pts: 2 }],
sol: ul([a + " vers la droite et " + Math.abs(b) + " vers le " + (b > 0 ? "haut" : "bas") + ".", "Sommet " + M("(" + a + " \\,;\\, " + b + ")") + " ; point " + M("(" + (1 + a) + " \\,;\\, " + (1 + b) + ")") + "."]) }); },
() => { const r = pk([2, 3, 4]);
return X({ id: "domaine", lv: 2, titre: "Où la fonction existe-t-elle ?", q: "Soit " + M("f(x) = \\frac{\\sqrt{x + " + r + "}}{x - 1}") + ".",
parts: [{ label: "Quelle condition impose la racine ?", pts: 1 }, { label: "Quelle valeur est interdite par le dénominateur ?", pts: 1 }, { label: "Écris le domaine de définition et calcule " + M("f(" + (r * r - r) + ")") + ".", pts: 2 }],
sol: ul([M("x \\ge -" + r) + ".", M("x \\ne 1") + ".", M("D = [-" + r + " \\,;\\, 1[ \\cup ]1 \\,;\\, +\\infty[") + " ; " + M("f(" + (r * r - r) + ") = \\frac{" + r + "}{" + (r * r - r - 1) + "}") + "."]) }); },
() => { const k = pk([12, 18, 24]);
return X({ id: "racinv", lv: 3, titre: "Partager un gâteau", q: "Un gâteau de " + Q(k, "parts") + " est partagé équitablement entre " + M("x") + " personnes : chacune reçoit " + M("f(x) = \\frac{" + k + "}{x}") + " parts.",
parts: [{ label: "Calcule f(2), f(3) et f(6). Comment évolue f(x) quand x augmente ?", pts: 2 }, { label: "Combien de personnes pour que chacune ait 1,5 part ?", pts: 1 }, { label: "Pourquoi " + M("x = 0") + " est-il interdit ?", pts: 1 }],
sol: ul([N(k / 2) + ", " + N(k / 3) + ", " + N(k / 6) + " : f diminue (fonction inverse).", M("\\frac{" + k + "}{x} = 1{,}5 \\iff x = " + N(k / 1.5)) + ".", "On ne peut pas diviser par 0 (et partager entre 0 personne n'a pas de sens)."]) }); },
];
const RAISONF = [
() => X({ id: "fimg", lv: 1, titre: "Image ou antécédent ?", q: who() + " lit sur un graphique : « f(2) = 5, donc l'image de 5 est 2 ».", parts: [{ label: "Corrige la phrase.", pts: 1 }, { label: "Combien d'antécédents un nombre peut-il avoir ? Et d'images ?", pts: 1 }], sol: ul(["L'image de 2 est 5 ; 2 est un antécédent de 5.", "Un nombre a au plus une image, mais peut avoir plusieurs antécédents."]) }),
() => X({ id: "transf", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« Le graphe de f(x − 3) est celui de f décalé de 3 vers la gauche. »", pts: 1 }, { label: "« Le graphe de −f(x) est le symétrique de celui de f par rapport à l'axe des x. »", pts: 1 }], sol: ul(["<b>Faux</b> : vers la DROITE.", "<b>Vrai</b> : les ordonnées changent de signe."]) }),
];

const EXG = [
() => { const [p, q] = pk([[9, 16], [4, 9], [3.6, 6.4]]), h = Math.sqrt(p * q);
return X({ id: "euclide", lv: 1, titre: "Le pont suspendu", q: "Un câble vertical relie le sommet de l'angle droit d'un triangle rectangle à son hypoténuse ; il la découpe en " + Q(p, "m") + " et " + Q(q, "m") + ".",
parts: [{ label: "Calcule la longueur du câble.", pts: 1 }, { label: "Calcule les deux autres côtés du triangle.", pts: 2 }],
sol: ul([M("h = \\sqrt{" + N(p) + " \\cdot " + N(q) + "} = " + N(h)) + " m.", M("\\sqrt{" + N(p) + " \\cdot " + N(p + q) + "} = " + N(Math.sqrt(p * (p + q)))) + " m et " + M(N(Math.sqrt(q * (p + q)))) + " m."]) }); },
() => { const k = pk([2, 3, 4]);
return X({ id: "exactes", lv: 2, titre: "Le carré et son cercle", q: "Un carré a un côté de " + Q(2 * k, "cm") + ".",
parts: [{ label: "Calcule la valeur exacte de sa diagonale.", pts: 1 }, { label: "Calcule le rayon et l'aire (valeur exacte) du cercle circonscrit.", pts: 2 }],
sol: ul([M(2 * k + "\\sqrt{2}") + " cm.", "Rayon " + M(k + "\\sqrt{2}") + " ; aire " + M("\\pi (" + k + "\\sqrt{2})^2 = " + 2 * k * k + "\\pi") + " cm²."]) }); },
() => { const [B, b, l, h] = pk([[14, 8, 5, 4], [20, 10, 13, 12]]);
return X({ id: "geocomb", lv: 2, titre: "Le bac à fleurs", q: "La section d'un bac à fleurs est un trapèze isocèle : bases " + Q(B, "dm") + " et " + Q(b, "dm") + ", côtés obliques " + Q(l, "dm") + ". Le bac est long de " + Q(10, "dm") + ".",
parts: [{ label: "Calcule la hauteur du trapèze.", pts: 2 }, { label: "Calcule le volume de terre (en L).", pts: 2 }],
sol: ul([M("\\sqrt{" + l + "^2 - " + (B - b) / 2 + "^2} = " + h) + " dm.", "Aire " + M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + ((B + b) * h) / 2) + " dm² ; volume " + M(((B + b) * h) / 2 * 10) + " L."]) }); },
() => { const m = pk([9, 12, 15]);
return X({ id: "droitesrem", lv: 3, titre: "Le centre de gravité", q: "Une plaque triangulaire ABC est rectangle en C, avec " + M("AC = " + (m === 9 ? 6 : m === 12 ? 9 : 12)) + " cm et " + M("BC = " + (m === 9 ? 8 : m === 12 ? 12 : 16)) + " cm.",
parts: [{ label: "Calcule AB et la médiane issue de C.", pts: 2 }, { label: "À quelle distance de C se trouve le centre de gravité ?", pts: 1 }],
sol: ul(["AB = " + M(m === 9 ? 10 : m === 12 ? 15 : 20) + " cm ; médiane = AB/2 = " + M(N((m === 9 ? 10 : m === 12 ? 15 : 20) / 2)) + " cm (milieu de l'hypoténuse).", M("\\frac{2}{3}") + " de la médiane : " + M(N(((m === 9 ? 10 : m === 12 ? 15 : 20) / 2) * 2 / 3)) + " cm."]) }); },
];
const RAISONG = [
() => X({ id: "pythrec", lv: 1, titre: "Trouve l'erreur", q: who() + " affirme : « 4² + 5² = 41 et 6² = 36, donc le triangle 4-5-6 est presque rectangle, on peut appliquer Pythagore ».", parts: [{ label: "Pourquoi est-ce faux ?", pts: 1 }, { label: "Le triangle a-t-il un angle aigu ou obtus face au côté 6 ?", pts: 1 }], sol: ul(["Pythagore exige l'égalité exacte : 41 ≠ 36, le triangle n'est pas rectangle.", "36 < 41 : l'angle face au côté 6 est aigu."]) }),
() => X({ id: "euclide", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« Dans un triangle rectangle, h² = p · q. »", pts: 1 }, { label: "« La médiane issue de l'angle droit vaut la moitié de l'hypoténuse. »", pts: 1 }], sol: ul(["<b>Vrai</b> (théorème de la hauteur).", "<b>Vrai</b> : le milieu de l'hypoténuse est le centre du cercle circonscrit."]) }),
];

const EXT = [
() => { const a = pk([30, 35, 40]), d = pk([20, 30, 40]);
return X({ id: "trigo", lv: 1, titre: "La hauteur de l'arbre", q: "À " + Q(d, "m") + " d'un arbre, on voit son sommet sous un angle de " + M(a + "°") + " (yeux à " + Q(1.6, "m") + ").",
parts: [{ label: "Fais un croquis et nomme les côtés (opposé, adjacent).", pts: 1 }, { label: "Calcule la hauteur de l'arbre (au cm).", pts: 2 }],
sol: ul(["La distance est adjacente à l'angle, la hauteur cherchée opposée.", M(d + " \\cdot \\tan " + a + "° + 1{,}6 \\approx " + N(Math.round((d * Math.tan(a * D) + 1.6) * 100) / 100)) + " m."]) }); },
() => { const [L, h] = pk([[4, 3.7], [5, 4.6], [6, 5.5], [5, 4.2], [4, 3.5]]);
return X({ id: "trigo", lv: 2, titre: "L'échelle de sécurité", q: "Une échelle de " + Q(L, "m") + " doit faire un angle entre 65° et 75° avec le sol. On l'appuie pour atteindre " + Q(h, "m") + " de haut.",
parts: [{ label: "Calcule l'angle avec le sol (au dixième).", pts: 2 }, { label: "Est-ce sûr ? Justifie.", pts: 1 }],
sol: ul([M("\\sin \\alpha = \\frac{" + N(h) + "}{" + L + "}") + ", " + M("\\alpha \\approx " + N(Math.round((Math.asin(h / L) / D) * 10) / 10) + "°") + ".", (Math.asin(h / L) / D >= 65 && Math.asin(h / L) / D <= 75 ? "Oui, l'angle est dans l'intervalle." : "Non, l'angle est hors de l'intervalle 65°–75°.")]) }); },
() => { const p = pk([8, 10, 12]);
return X({ id: "trigexact", lv: 2, titre: "La route de col", q: "Un panneau annonce une pente de " + M(p + "\\,\\%") + " sur " + Q(3, "km") + " (distance horizontale).",
parts: [{ label: "Quel dénivelé (en m) ?", pts: 1 }, { label: "Quel angle avec l'horizontale (au dixième) ?", pts: 1 }, { label: "Une pente de 100 % correspond à quel angle ?", pts: 1 }],
sol: ul([M("3000 \\cdot " + N(p / 100) + " = " + 30 * p) + " m.", M("\\tan^{-1}(" + N(p / 100) + ") \\approx " + N(Math.round((Math.atan(p / 100) / D) * 10) / 10) + "°") + ".", M("45°") + " (tan 45° = 1)."]) }); },
() => { const [o, h] = pk([[3, 5], [5, 13], [8, 17]]);
return X({ id: "trigrel", lv: 3, titre: "Sans calculatrice", q: "Un angle aigu " + M("\\alpha") + " vérifie " + M("\\sin \\alpha = \\frac{" + o + "}{" + h + "}") + ".",
parts: [{ label: "Calcule " + M("\\cos \\alpha") + " (valeur exacte).", pts: 2 }, { label: "Calcule " + M("\\tan \\alpha") + ".", pts: 1 }],
sol: ul([M("\\cos \\alpha = \\sqrt{1 - \\frac{" + o * o + "}{" + h * h + "}} = \\frac{" + Math.sqrt(h * h - o * o) + "}{" + h + "}") + ".", M("\\tan \\alpha = \\frac{" + o + "}{" + Math.sqrt(h * h - o * o) + "}") + "."]) }); },
];
const RAISONT = [
() => X({ id: "trigo", lv: 1, titre: "Trouve l'erreur", q: who() + " calcule le côté opposé à 40° avec une hypoténuse de 10 cm : « " + M("10 \\cdot \\cos 40° \\approx 7{,}66") + " cm ».", parts: [{ label: "Quelle est l'erreur ?", pts: 1 }, { label: "Calcule correctement.", pts: 1 }], sol: ul(["Le côté opposé va avec le sinus.", M("10 \\sin 40° \\approx 6{,}43") + " cm."]) }),
() => X({ id: "trigexact", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« sin 30° = cos 60°. »", pts: 1 }, { label: "« Une pente de 50 % correspond à un angle de 45°. »", pts: 1 }], sol: ul(["<b>Vrai</b> : les deux valent 1/2 (angles complémentaires).", "<b>Faux</b> : 45° donne 100 % ; 50 % donne environ 26,6°."]) }),
];

RICH.deg2c = { ids: ["bicarre", "eq2", "eq2disc", "eq2fact", "eq3", "eqirr", "f2", "f2expr", "f2formes", "f2trois", "ineq2", "ineqfrac", "inter", "interpar", "optim", "probeq2", "trinfact"], label: "Degré 2", ex: EX2, raison: RAISON2, minutes: 45 };
RICH.fct1c = { ids: ["absval", "domaine", "fimg", "lectgraph", "modaff", "morceaux", "racinv", "tabval", "transf"], label: "Fonctions", ex: EXF, raison: RAISONF, minutes: 45 };
RICH.geo1c = { ids: ["droitesrem", "euclide", "exactes", "geocomb", "pyth", "pythfig", "pythrec", "simil", "thales"], label: "De Thalès à Pythagore", ex: EXG, raison: RAISONG, minutes: 45 };
RICH.trig1c = { ids: ["trigexact", "trigo", "trigrel"], label: "Trigonométrie du triangle rectangle", ex: EXT, raison: RAISONT, minutes: 45 };

const EXN = [
() => { const P0 = pk([80, 120, 200]), a = pk([20, 25]), b = pk([10, 20]);
return X({ id: "pct", lv: 1, titre: "Hausse puis baisse", q: "Un article coûte " + Q(P0, "CHF") + ". Son prix augmente de " + a + " %, puis baisse de " + b + " %.",
parts: [{ label: "Calcule le prix final.", pts: 2 }, { label: "Quel est le pourcentage de variation global ?", pts: 1 }],
sol: ul([M(N(P0) + " \\cdot " + N(1 + a / 100) + " \\cdot " + N(1 - b / 100) + " = " + N(P0 * (1 + a / 100) * (1 - b / 100))) + " CHF.", M(N(r6(((1 + a / 100) * (1 - b / 100) - 1) * 100))) + " %."]) }); },
() => { const e = pk([8, 9]), n = pk([3, 4, 6]);
return X({ id: "scicalc", lv: 2, titre: "Les étoiles de la galaxie", q: "Notre galaxie compte environ " + M(n + " \\cdot 10^{11}") + " étoiles. Un ordinateur en recense " + M("2 \\cdot 10^{" + e + "}") + " par jour.",
parts: [{ label: "Combien de jours faut-il ? (notation scientifique)", pts: 2 }, { label: "Combien d'années environ (365 jours) ?", pts: 1 }],
sol: ul([M("\\frac{" + n + " \\cdot 10^{11}}{2 \\cdot 10^{" + e + "}} = " + N(n / 2) + " \\cdot 10^{" + (11 - e) + "}") + " jours.", "Environ " + M(N(Math.round((n / 2) * 10 ** (11 - e) / 365 * 10) / 10)) + " ans."]) }); },
() => { const k = pk([2, 3, 5]);
return X({ id: "rac", lv: 2, titre: "Simplifier pour comparer", q: "On compare " + M("A = \\sqrt{" + 12 * k * k + "}") + " et " + M("B = " + k + "\\sqrt{3} + \\sqrt{" + 3 * k * k + "}") + ".",
parts: [{ label: "Écris A sous la forme " + M("a\\sqrt{3}") + ".", pts: 1 }, { label: "Écris B sous la même forme.", pts: 1 }, { label: "Conclus.", pts: 1 }],
sol: ul([M("A = " + 2 * k + "\\sqrt{3}") + ".", M("B = " + k + "\\sqrt{3} + " + k + "\\sqrt{3} = " + 2 * k + "\\sqrt{3}") + ".", "A = B."]) }); },

() => { const k = pk([2, 3, 4]), n = pk([2, 3, 5]), V = k ** 3 * n, lo = Math.floor(k * Math.cbrt(n)), k2 = pk([3, 4, 5]), m = pk([3, 5, 7]), a = k2 * k2 * m;
return X({ id: "racprop", lv: 2, titre: "La boîte cubique", q: "Une boîte en forme de cube a un volume de " + Q(V, "cm^3") + ". Calculatrice non autorisée.",
parts: [{ label: "Écris la longueur exacte de l'arête sous la forme " + M("a\\sqrt[3]{b}") + ", " + M("b") + " le plus petit possible.", pts: 1 }, { label: "Encadre l'arête entre deux entiers consécutifs.", pts: 1 }, { label: "On double l'arête. Par combien le volume est-il multiplié ? Vérifie avec la racine cubique.", pts: 1 }, { label: "Le couvercle d'une autre boîte est un carré d'aire " + Q(a, "cm^2") + ". Écris son côté et sa diagonale sous forme exacte simplifiée.", pts: 2 }],
sol: ul([M("\\sqrt[3]{" + V + "} = \\sqrt[3]{" + k ** 3 + " \\cdot " + n + "} = " + k + "\\sqrt[3]{" + n + "}") + " cm.", M(lo + "^3 = " + lo ** 3 + " \\lt " + V + " \\lt " + (lo + 1) ** 3 + " = " + (lo + 1) + "^3") + " : l'arête est entre " + lo + " et " + (lo + 1) + " cm.", "Par " + M("2^3 = 8") + " : " + M("\\sqrt[3]{8 \\cdot " + V + "} = 2 \\cdot " + k + "\\sqrt[3]{" + n + "} = " + 2 * k + "\\sqrt[3]{" + n + "}") + ".", "Côté " + M("\\sqrt{" + a + "} = \\sqrt{" + k2 * k2 + " \\cdot " + m + "} = " + k2 + "\\sqrt{" + m + "}") + " cm ; diagonale " + M(k2 + "\\sqrt{" + m + "} \\cdot \\sqrt{2} = " + k2 + "\\sqrt{" + 2 * m + "}") + " cm."]),
chk: [[Math.cbrt(V), k + "*" + n + "^(1/3)"], [Math.sqrt(a), k2 + "√" + m], [Math.sqrt(a) * Math.SQRT2, k2 + "√" + 2 * m]] }); },
() => { const [a, b, c, d] = pk([[1, 2, 1, 3], [2, 3, 1, 4], [3, 4, 1, 6]]);
return X({ id: "fracops", lv: 3, titre: "Le dosage du sirop", q: "Un sirop se dilue : " + M("\\frac{" + a + "}{" + b + "}") + " de la bouteille pour un jus, et on en a déjà utilisé " + M("\\frac{" + c + "}{" + d + "}") + ". Il reste " + M("\\frac{" + (b * d - b * c - a * d) + "}{" + b * d + "}").replace(/\\frac\{-/, "-\\frac{") + " de la bouteille après le jus.",
parts: [{ label: "Vérifie ce reste par un calcul.", pts: 2 }, { label: "Combien de jus identiques peut-on encore faire avec ce reste ?", pts: 1 }],
sol: ul([M("1 - \\frac{" + c + "}{" + d + "} - \\frac{" + a + "}{" + b + "} = \\frac{" + (b * d - b * c - a * d) + "}{" + b * d + "}") + ".", (b * d - b * c - a * d) >= 0 ? M(Math.floor((b * d - b * c - a * d) / (a * d))) + " jus." : "Le reste est négatif : il n'y avait pas assez de sirop pour ce jus."]) }); },
];
const RAISONN = [
() => { const [c, r] = pk([[-8, -2], [-27, -3], [-125, -5], [-64, -4]]), w = who();
return X({ id: "racprop", lv: 1, titre: "Trouve l'erreur", q: w + " affirme : « " + M("\\sqrt[3]{" + c + "}") + " n'existe pas, car on ne peut pas prendre la racine d'un nombre négatif ».",
parts: [{ label: "Calcule " + M("(" + r + ")^3") + ". Que peux-tu conclure ?", pts: 1 }, { label: "Pour quelle sorte de racine la remarque de " + w + " est-elle juste ? Donne un exemple.", pts: 1 }],
sol: ul([M("(" + r + ")^3 = " + c) + " : donc " + M("\\sqrt[3]{" + c + "} = " + r) + ". La racine cubique d'un nombre négatif existe.", "Pour la racine carrée : " + M("\\sqrt{" + -c + "}") + " existe, mais pas " + M("\\sqrt{" + c + "}") + " (un carré n'est jamais négatif)."]),
chk: [[Math.cbrt(c), String(r)]] }); },
() => X({ id: "puiss", lv: 1, titre: "Trouve l'erreur", q: who() + " écrit : « " + M("2^3 \\cdot 2^4 = 4^7") + " ».", parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Calcule correctement.", pts: 1 }], sol: ul(["On garde la base 2 et on additionne les exposants.", M("2^7 = 128") + "."]) }),
() => X({ id: "pct", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« Deux hausses de 10 % font une hausse de 21 %. »", pts: 1 }, { label: "« √(a + b) = √a + √b. »", pts: 1 }], sol: ul(["<b>Vrai</b> : " + M("1{,}1^2 = 1{,}21") + ".", "<b>Faux</b> : " + M("\\sqrt{9 + 16} = 5 \\ne 7") + "."]) }),
];

const EXE = [
() => { const a = pk([-3, -2]), b = pk([4, 5]), c = pk([1, 2]), d = pk([7, 8]);
return X({ id: "ensembles", lv: 1, titre: "Horaires d'ouverture", q: "Une piscine est ouverte de " + (a + 10) + " h à " + (b + 10) + " h (intervalle " + M("A = [" + (a + 10) + " \\,;\\, " + (b + 10) + "]") + ") ; le sauna de " + (c + 10) + " h à " + (d + 10) + " h (" + M("B = [" + (c + 10) + " \\,;\\, " + (d + 10) + "]") + ").",
parts: [{ label: "Écris " + M("A \\cap B") + ". Que représente-t-il ?", pts: 2 }, { label: "Écris " + M("A \\cup B") + ".", pts: 1 }],
sol: ul([M("[" + (c + 10) + " \\,;\\, " + (b + 10) + "]") + " : les heures où les deux sont ouverts.", M("[" + (a + 10) + " \\,;\\, " + (d + 10) + "]") + "."]) }); },
() => X({ id: "ensembles", lv: 2, titre: "La bonne température", q: "Un aquarium doit rester entre 24 °C et 28 °C (bornes comprises). Le thermomètre affiche " + M("T") + ".",
parts: [{ label: "Écris la condition avec une double inégalité, puis un intervalle.", pts: 1 }, { label: "Écris la condition avec une valeur absolue " + M("|T - c| \\le r") + ".", pts: 2 }],
sol: ul([M("24 \\le T \\le 28") + " ; " + M("T \\in [24 \\,;\\, 28]") + ".", M("|T - 26| \\le 2") + "."]) }),
() => { const n = pk([20, 30]);
return X({ id: "ensembles", lv: 2, titre: "Les sports de la classe", q: "Dans une classe de " + n + " élèves, " + (n / 2) + " font du foot, " + (n / 2 - 4) + " du basket, et 3 les deux.",
parts: [{ label: "Combien font au moins un des deux sports ?", pts: 1 }, { label: "Combien ne font ni l'un ni l'autre ?", pts: 1 }, { label: "Représente la situation par un diagramme de Venn.", pts: 1 }],
sol: ul([M(n / 2 + " + " + (n / 2 - 4) + " - 3 = " + (n - 7)) + ".", M(n + " - " + (n - 7) + " = 7") + ".", "Deux ensembles qui se chevauchent : 3 dans l'intersection."]) }); },
() => X({ id: "ensembles", lv: 3, titre: "Nombres et ensembles", q: "On considère les nombres " + M("-3") + ", " + M("0{,}5") + ", " + M("\\sqrt{16}") + ", " + M("\\frac{2}{3}") + ", " + M("\\sqrt{2}") + ", " + M("\\pi") + ".",
parts: [{ label: "Lesquels sont des entiers (ℤ) ?", pts: 1 }, { label: "Lesquels sont rationnels (ℚ) ?", pts: 1 }, { label: "Lesquels sont irrationnels ?", pts: 1 }],
sol: ul([M("-3") + " et " + M("\\sqrt{16} = 4") + ".", M("-3") + ", " + M("0{,}5") + ", " + M("4") + ", " + M("\\frac{2}{3}") + ".", M("\\sqrt{2}") + " et " + M("\\pi") + "."]) }),
];
const RAISONE = [
() => X({ id: "ensembles", lv: 1, titre: "Trouve l'erreur", q: who() + " écrit : « " + M("]2 \\,;\\, 5]") + " contient 2, 3, 4 et 5 ».", parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Combien d'entiers contient-il ?", pts: 1 }], sol: ul(["Le crochet est tourné vers l'extérieur en 2 : 2 est exclu.", "3 entiers : 3, 4, 5."]) }),
() => X({ id: "ensembles", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. »", pts: 1 }, { label: "« [1 ; 3] ∩ [3 ; 5] est vide. »", pts: 1 }], sol: ul(["<b>Vrai</b>.", "<b>Faux</b> : il contient 3."]) }),
];



const EXR = [
() => { const [a, b] = pk([[12, 4], [18, 6], [15, 5], [20, 4]]);
return X({ id: "implication", lv: 1, titre: "Réciproque et contraposée", q: "On considère l'implication « si " + M("n") + " est un multiple de " + M(a) + ", alors " + M("n") + " est un multiple de " + M(b) + " » (" + M("n") + " entier).",
parts: [{ label: "Est-elle vraie ? Justifie.", pts: 1 }, { label: "Énonce sa réciproque. Est-elle vraie ?", pts: 2 }, { label: "Énonce sa contraposée. Est-elle vraie ?", pts: 2 }],
sol: ul(["Vraie : " + M("n = " + a + "k = " + b + " \\cdot " + a / b + "k") + ".", "« Si " + M("n") + " est un multiple de " + M(b) + ", alors c'est un multiple de " + M(a) + " » : fausse, contre-exemple " + M(b) + ".", "« Si " + M("n") + " n'est pas un multiple de " + M(b) + ", alors ce n'est pas un multiple de " + M(a) + " » : vraie, comme l'implication."]) }); },
() => { const n = pk([3, 4, 5]);
return X({ id: "tradalg", lv: 2, titre: "Le tour de magie", q: "Pense à un nombre. Ajoute " + n + ", multiplie par 2, soustrais " + 2 * n + ", puis divise par 2.",
parts: [{ label: "Essaie avec deux nombres. Que remarques-tu ?", pts: 1 }, { label: "Prouve-le en appelant " + M("x") + " le nombre de départ.", pts: 2 }],
sol: ul(["On retrouve le nombre de départ.", M("\\frac{2(x + " + n + ") - " + 2 * n + "}{2} = \\frac{2x}{2} = x") + "."]) }); },
() => X({ id: "demoalg", lv: 2, titre: "Cinq entiers consécutifs", q: "On additionne cinq nombres entiers consécutifs.",
parts: [{ label: "Essaie avec deux exemples. Que remarques-tu ?", pts: 1 }, { label: "Démontre que la somme est toujours un multiple de 5.", pts: 2 }, { label: "Et pour quatre entiers consécutifs ? Justifie.", pts: 2 }],
sol: ul(["1 + 2 + 3 + 4 + 5 = 15, 10 + … + 14 = 60 : des multiples de 5.", M("n + (n + 1) + (n + 2) + (n + 3) + (n + 4) = 5n + 10 = 5(n + 2)") + ".", "Faux : " + M("1 + 2 + 3 + 4 = 10") + " n'est pas un multiple de 4 (" + M("4n + 6") + ")."]) }),
() => X({ id: "demoalg", lv: 3, titre: "Pair ou impair ?", q: "On s'intéresse aux nombres impairs.",
parts: [{ label: "Écris un nombre impair à l'aide d'un entier " + M("k") + ".", pts: 1 }, { label: "Démontre que le carré d'un impair est impair.", pts: 2 }, { label: "Démontre que la différence des carrés de deux impairs consécutifs est un multiple de 8.", pts: 2 }],
sol: ul([M("2k + 1") + ".", M("(2k + 1)^2 = 2(2k^2 + 2k) + 1") + " : impair.", M("(2k + 3)^2 - (2k + 1)^2 = 8k + 8 = 8(k + 1)") + "."]) }),
];
const RAISONR = [
() => X({ id: "implication", lv: 1, titre: "Trouve l'erreur", q: who() + " dit : « tout multiple de 6 est un multiple de 3, donc tout multiple de 3 est un multiple de 6 ».", parts: [{ label: "Quelle erreur de logique commet-on ?", pts: 1 }, { label: "Donne un contre-exemple.", pts: 1 }], sol: ul(["On confond une implication et sa réciproque.", "9 est un multiple de 3 mais pas de 6."]) }),
() => X({ id: "contrex", lv: 2, titre: "Un exemple suffit-il ?", q: who() + " vérifie que " + M("n^2 + n + 41") + " est premier pour n = 1, 2, 3, 4 et conclut : « c'est toujours un nombre premier ».", parts: [{ label: "Des exemples peuvent-ils prouver une propriété générale ?", pts: 1 }, { label: "Teste n = 40.", pts: 1 }], sol: ul(["Non : il faut une démonstration ; un seul contre-exemple suffit à réfuter.", M("40^2 + 40 + 41 = 1681 = 41^2") + " : pas premier."]) }),
];

RICH.no1c = { ids: ["arith", "fracops", "pct", "puiss", "rac", "racenc", "racprop", "ratden", "fracper", "rel", "sci", "scicalc"], label: "Nombres", ex: EXN, raison: RAISONN, minutes: 45 };
RICH.ens1c = { ids: ["ensembles"], label: "Ensembles", ex: EXE, raison: RAISONE, minutes: 45 };
RICH.arg1c = { ids: ["tradalg", "contrex", "demoalg", "implication"], label: "Argumenter", ex: EXR, raison: RAISONR, minutes: 45 };
})();



(function () {
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const T = (v) => M(N(v));
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const pd = (t) => colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg, i) => (i % 2 ? seg : seg.replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"))).join(""));
const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)) }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
const sys = (...r) => M("\\begin{cases} " + r.join(" \\\\ ") + " \\end{cases}");
const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);

const EX = [

() => { const fa = pk([10, 15, 20]), pa = pk([0.1, 0.2]), pb = pk([0.4, 0.5]), x0 = r6(fa / (pb - pa));
return X({ id: "affine", lv: 1, titre: "Deux forfaits",
q: "Forfait A : " + fa + " CHF par mois plus " + N(pa).replace("{,}", ",") + " CHF la minute. Forfait B : " + N(pb).replace("{,}", ",") + " CHF la minute, sans abonnement. On note " + M("x") + " le nombre de minutes par mois.",
parts: [{ label: "Écris le coût " + M("A(x)") + " et le coût " + M("B(x)") + ".", pts: 1 }, { label: "Pour combien de minutes les deux forfaits coûtent-ils la même chose ?", pts: 2 }, { label: who() + " téléphone environ 2 h par mois. Quel forfait lui conseilles-tu ? Justifie.", pts: 1 }],
sol: ul([M("A(x) = " + N(pa) + "x + " + fa) + ", " + M("B(x) = " + N(pb) + "x") + ".", M(N(pa) + "x + " + fa + " = " + N(pb) + "x") + ", " + M("x = " + N(x0)) + " minutes.", "120 min : A coûte " + M(N(r6(pa * 120 + fa))) + " CHF, B " + M(N(r6(pb * 120))) + " CHF : " + (pa * 120 + fa < pb * 120 ? "le forfait A." : "le forfait B.")]) }); },

() => { const l = R.int(8, 20), p = R.int(10, 30), t = l + p, pa = 4 * l + 2 * p;
return X({ id: "sysprob", lv: 1, titre: "La ferme",
q: "Dans une ferme, on compte " + t + " têtes et " + pa + " pattes. Il n'y a que des poules et des lapins.",
parts: [{ label: "Choisis deux inconnues et écris un système.", pts: 1 }, { label: "Résous-le.", pts: 2 }, { label: "Vérifie ta réponse dans l'énoncé.", pts: 1 }],
sol: ul([sys("p + \\ell = " + t, "2p + 4\\ell = " + pa) + " (" + M("p") + " poules, " + M("\\ell") + " lapins).", M("2p + 2\\ell = " + 2 * t) + " ; on soustrait : " + M("2\\ell = " + (pa - 2 * t)) + ", " + M("\\ell = " + l) + ", " + M("p = " + p) + ".", M(p + " + " + l + " = " + t) + " têtes et " + M(2 * p + " + " + 4 * l + " = " + pa) + " pattes ✓."]) }); },

() => { const [v, c] = pk([[12, 2], [15, 3], [18, 2], [18, 3]]);
const D = (v + c) * 2, t2 = D / (v - c);
return X({ id: "sysprob", lv: 2, titre: "Le bateau et le courant",
q: "Un bateau descend une rivière : il parcourt " + D + " km en 2 h. Il remonte ensuite la même distance en " + T(r6(t2)) + " h.",
parts: [{ label: "Calcule sa vitesse en descendant et en remontant.", pts: 1 }, { label: "En notant " + M("v") + " la vitesse du bateau en eau calme et " + M("c") + " celle du courant, écris un système et résous-le.", pts: 2 }, { label: "Combien de temps lui faudrait-il pour parcourir " + D + " km sur un lac (sans courant) ?", pts: 1 }],
sol: ul([M(D + " : 2 = " + (v + c)) + " km/h et " + M(D + " : " + N(r6(t2)) + " = " + (v - c)) + " km/h.", sys("v + c = " + (v + c), "v - c = " + (v - c)) + " : " + M("v = " + v) + ", " + M("c = " + c) + ".", M(D + " : " + v + " \\approx " + N(Math.round((D / v) * 100) / 100)) + " h."]) }); },

() => { const a = pk([1, 2]), b = pk([-1, 1, 2]), c = pk([-1, -2]), e = pk([5, 4, 7]), x0 = (e - b) / (a - c), y0 = a * x0 + b;
return X({ id: "sysgraph", lv: 2, titre: "Deux droites",
q: "On considère les droites " + M("d_1 : y = " + (a === 1 ? "" : a) + "x" + (b < 0 ? " - " + -b : " + " + b)) + " et " + M("d_2 : y = " + (c === -1 ? "-" : c) + "x + " + e) + ".",
parts: [{ label: "Calcule les coordonnées de leur point d'intersection.", pts: 2 }, { label: "Écris l'équation d'une droite " + M("d_3") + " qui n'a aucun point commun avec " + M("d_1") + ".", pts: 1 }, { label: "Le système formé par " + M("d_1") + " et " + M("2y = " + 2 * a + "x" + (2 * b < 0 ? " - " + -2 * b : " + " + 2 * b)) + " a-t-il une, aucune ou une infinité de solutions ? Explique.", pts: 1 }],
sol: ul([M(a + "x" + (b < 0 ? " - " + -b : " + " + b) + " = " + c + "x + " + e) + ", " + M("x = " + N(r6(x0))) + ", " + M("y = " + N(r6(y0))) + ".", "Une droite parallèle : même pente " + M(a) + ", autre ordonnée à l'origine, par exemple " + M("y = " + (a === 1 ? "" : a) + "x + " + (b + 5)) + ".", "Une infinité : en divisant par 2, c'est la même équation (droites confondues)."]) }); },

() => { const a = pk([1, -1, 2]), b = pk([-2, 0, 3]), c = pk([1, -3, 4]), ys = [-1, 0, 1].map((x) => a * x * x + b * x + c);
return X({ id: "sys3", lv: 3, titre: "La parabole cachée",
q: "Une parabole " + M("y = ax^2 + bx + c") + " passe par " + M("A(-1 \\,;\\, " + ys[0] + ")") + ", " + M("B(0 \\,;\\, " + ys[1] + ")") + " et " + M("C(1 \\,;\\, " + ys[2] + ")") + ".",
parts: [{ label: "Écris le système de trois équations.", pts: 1 }, { label: "Résous-le.", pts: 2 }, { label: "La parabole passe-t-elle par " + M("D(2 \\,;\\, " + (4 * a + 2 * b + c + 1) + ")") + " ? Justifie.", pts: 1 }],
sol: ul([sys("a - b + c = " + ys[0], "c = " + ys[1], "a + b + c = " + ys[2]), M("c = " + c) + " ; en additionnant la 1re et la 3e : " + M("2a + 2c = " + (ys[0] + ys[2])) + ", " + M("a = " + a) + " ; puis " + M("b = " + b) + ".", "Non : pour " + M("x = 2") + ", " + M("y = " + (4 * a + 2 * b + c)) + ", pas " + (4 * a + 2 * b + c + 1) + "."]) }); },

() => { const B = pk([600, 750, 900]), car = pk([240, 300]), p = pk([12, 15]), mn = pk([10, 12, 15]), mx = Math.floor((B - car) / p);
return X({ id: "sysineq", lv: 2, titre: "La sortie de classe",
q: "Pour une sortie, la classe dispose de " + B + " CHF. Le car coûte " + car + " CHF et l'entrée " + p + " CHF par élève. Il faut au moins " + mn + " élèves pour que le car soit réservé. On note " + M("x") + " le nombre d'élèves.",
parts: [{ label: "Écris un système de deux inéquations.", pts: 1 }, { label: "Résous-le.", pts: 2 }, { label: "Combien de nombres d'élèves sont possibles ?", pts: 1 }],
sol: ul([sys(car + " + " + p + "x \\le " + B, "x \\ge " + mn), M(p + "x \\le " + (B - car)) + ", " + M("x \\le " + N(r6((B - car) / p))) + " ; avec " + M("x \\ge " + mn) + " : " + M("S = [" + mn + " \\,;\\, " + N(r6((B - car) / p)) + "]") + ".", "Les entiers de " + mn + " à " + mx + " : " + (mx - mn + 1) + " possibilités."]) }); },

() => { let z, a, k, b; do { z = pk([2, 3, 4]); a = pk([-3, -2, 2, 3]); k = R.int(-6, 6); b = (a * z + k) / (a - 1); } while (!Number.isInteger(b) || k === 0);
const gk = k < 0 ? " - " + -k : " + " + k, op = a - 1 < 0 ? "\\le" : "\\ge";
return X({ id: "affzero", lv: 2, titre: "Étude de signe",
q: "Soit " + M("f(x) = " + a + "x " + (-a * z < 0 ? "- " + a * z : "+ " + -a * z)) + " et " + M("g(x) = x" + gk) + ".",
parts: [{ label: "Calcule le zéro de " + M("f") + " et dresse le tableau de signes de " + M("f") + ".", pts: 2 }, { label: "Résous " + M("f(x) \\ge g(x)") + ".", pts: 2 }],
sol: ul(["Zéro : " + M("x = " + z) + ". " + (a > 0 ? "Pente positive : " + M("f") + " négative avant " + z + ", positive après." : "Pente négative : " + M("f") + " positive avant " + z + ", négative après."), M((a - 1) + "x \\ge " + (a * z + k)) + (a - 1 < 0 ? " ; on divise par un négatif, le sens change" : "") + " : " + M("x " + op + " " + b) + "."]) }); },

() => { const h1 = pk([2, 3]), h2 = h1 + pk([2, 3]), t = pk([75, 80, 90]), dpl = pk([50, 60, 70]);
return X({ id: "affine", lv: 2, titre: "La facture du plombier",
q: "Un plombier facture un déplacement fixe et un tarif horaire. Pour " + h1 + " h de travail, il demande " + (dpl + t * h1) + " CHF ; pour " + h2 + " h, " + (dpl + t * h2) + " CHF.",
parts: [{ label: "Calcule le tarif horaire.", pts: 1 }, { label: "Calcule le prix du déplacement et écris la fonction " + M("P(h)") + ".", pts: 2 }, { label: "Un client a payé " + N(dpl + t * 4.5) + " CHF. Combien de temps le plombier a-t-il travaillé ?", pts: 1 }],
sol: ul([M("\\frac{" + (dpl + t * h2) + " - " + (dpl + t * h1) + "}{" + (h2 - h1) + "} = " + t) + " CHF/h.", M((dpl + t * h1) + " - " + t + " \\cdot " + h1 + " = " + dpl) + " ; " + M("P(h) = " + t + "h + " + dpl) + ".", M(t + "h + " + dpl + " = " + N(dpl + t * 4.5)) + ", " + M("h = 4{,}5") + " : 4 h 30."]) }); },
];
const RAISON = [
() => { const w = who();
return X({ id: "sys2", lv: 1, titre: "Trouve l'erreur",
q: w + " résout " + sys("x + y = 10", "x - y = 4") + " et répond « " + M("x = 7") + " ».",
parts: [{ label: "Vérifie la valeur de " + w + ". Que manque-t-il à sa réponse ?", pts: 1 }, { label: "Donne la solution complète.", pts: 1 }],
sol: ul([M("x = 7") + " est juste, mais la solution d'un système est un <b>couple</b> : il manque " + M("y") + ".", M("y = 10 - 7 = 3") + " ; " + M("S = \\{(7 \\,;\\, 3)\\}") + ", vérifié : " + M("7 - 3 = 4") + "."]) }); },
() => { const S = [["« Deux droites de même pente n'ont jamais de point commun. »", false, "Si elles ont aussi la même ordonnée à l'origine, elles sont confondues (une infinité de points communs)."], ["« Un système de deux équations du 1er degré peut avoir exactement deux solutions. »", false, "Deux droites distinctes se coupent en un point au plus ; sinon aucune ou une infinité."], ["« Si a < 0, la fonction f(x) = ax + b est positive avant son zéro. »", true, "Elle est décroissante : positive avant le zéro, négative après."], ["« Le système x > 3 et x < 1 n'a aucune solution. »", true, "Aucun nombre n'est à la fois plus grand que 3 et plus petit que 1."]];
return X({ id: "sysgraph", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie (exemple, contre-exemple ou propriété).",
parts: S.map((s) => ({ label: s[0], pts: 1 })), sol: ul(S.map((s) => "<b>" + (s[1] ? "Vrai" : "Faux") + "</b>. " + s[2])) }); },
() => { const w = who();
return X({ id: "sysineq", lv: 2, titre: "Trouve l'erreur",
q: w + " résout " + sys("-2x + 1 > 7", "x + 5 \\ge 0") + " : « " + M("-2x > 6") + ", donc " + M("x > -3") + " ; et " + M("x \\ge -5") + ". Donc " + M("S = \\,]-3 \\,;\\, +\\infty[") + " ».",
parts: [{ label: "Teste " + M("x = 0") + " dans la première inéquation. Que constates-tu ?", pts: 1 }, { label: "Corrige l'erreur et donne l'ensemble des solutions.", pts: 2 }],
sol: ul([M("-2 \\cdot 0 + 1 = 1") + ", et " + M("1 > 7") + " est faux : 0 n'est pas solution, alors que " + w + " l'incluait.", "En divisant par " + M("-2") + ", on retourne le sens : " + M("x < -3") + ". Avec " + M("x \\ge -5") + " : " + M("S = [-5 \\,;\\, -3[") + "."]) }); },
() => X({ id: "affine", lv: 2, titre: "Construis un exemple",
q: "Réponds à chaque demande par un exemple, et justifie.",
parts: [{ label: "Une fonction affine dont le zéro est 4 et qui est croissante.", pts: 1 }, { label: "Un système de deux équations qui a pour unique solution " + M("(2 \\,;\\, -1)") + ".", pts: 1 }, { label: "Un système de deux équations sans solution.", pts: 1 }],
sol: ul(["Par exemple " + M("f(x) = x - 4") + " (pente 1 > 0, " + M("f(4) = 0") + ").", "Par exemple " + sys("x + y = 1", "x - y = 3") + " (vérifié : " + M("2 - 1 = 1") + ", " + M("2 + 1 = 3") + ").", "Par exemple " + sys("x + y = 1", "x + y = 2") + " : droites parallèles."]) }),
];
RICH.sys1c = { ids: ["sys2", "sysprob", "sysgraph", "sys3", "affine", "affzero", "sysineq"], label: "Systèmes et fonctions affines", ex: EX, raison: RAISON, minutes: 45 };
})();

