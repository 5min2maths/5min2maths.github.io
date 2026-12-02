// Chantier 1re Collège (19.11) : tests de préparation de qualité pour 7. Degré 2, 4. Fonctions, 8. De Thalès à
// Pythagore, 10. Trigonométrie (exercices en situation, plusieurs étapes, interprétation) + raisonnements.
// Même format que riche_11b.js / riche_11c.js.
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
  // ===================== 7. Degré 2 =====================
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
  // ===================== 4. Fonctions =====================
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
  // ===================== 8. De Thalès à Pythagore =====================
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
  // ===================== 10. Trigonométrie =====================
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
  // ===================== 1. Nombres =====================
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
    // 23.11 : racines carrées et cubiques (racprop, reprise de 11e en 1re)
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
  // ===================== 2. Ensembles =====================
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
  // ===================== 3. Argumenter =====================
  // 24.11 (agent niv1c, audit de niveau : tools/niveau_1c.md) : exercices de 1re (implication, contre-exemple, démonstration),
  // rattachés aux notions de src/ch1c_arg.js ; divcrit et tradexpr (niveau 9e) ne sont plus le contenu du chapitre.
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
  /* 01.12 : banques du Collège (paquet « 12s », jamais chargé en 9e–11e) : réservées à partir de la 1re en Suisse (min, richChapter) ;
     avant, les sources les proposaient à un élève du CO (empreinte de tools/poids.py ordre : no1c en 9e, fct1c en 10e). */
  for (const k of ["no1c", "fct1c", "geo1c", "trig1c", "deg2c", "ens1c", "arg1c"]) RICH[k].min = 12;
})();

// @paquet 12o — 02.12 (/contenu, 1re Collège « prête pour le test ») : formes de 1re par niveau (VARX f.co = [12], f.only), 1re Collège seule
/* 02.12 (/contenu, mission « 1re Collège prête pour le test », chapitre par chapitre dans l'ordre du cours ; rapport
   tools/archive/contenu_1c_02-12.md). Même mécanisme que la 11e (NO11, src/riche_11c.js) : une entrée VARX par niveau,
   réservée à la 1re Collège (f.co = [12], f.only : grade 12, filière gymnasiale, ni MP ni 2e–4e Collège) ; niveaux =
   difficulté (1 = automatismes de 1re, 2 = enchaînement, 3 = niveau d'une épreuve de 1re), chaque niveau mélange au moins
   3 techniques (TECH de 1re par accesseurs) ; formes existantes reprises par leur ctx (old). Ces notions ne montent plus de
   niveau en 1re (UPC, UPC_MIN, UP2 : PRET12, src/engine.js). Étalons : tools/niveau_1c.md (Sésamath Ma1, épreuves regroupées
   de 1re, épreuve 1MA2 d'un collègue). Figures : aucune ici (calcul numérique). */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}, o.sci ? { sci: true } : {}, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [12] }; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; return x; };
  const Qp = (q, vals, sol, o = {}) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: "(" + vals.join(" ; ") + ")" });
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  // ---------- fractions : [n, d] irréductibles, d > 0 ----------
  const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; };
  const fa = (x, y) => F(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), fs = (x, y) => F(x[0] * y[1] - y[0] * x[1], x[1] * y[1]), fm = (x, y) => F(x[0] * y[0], x[1] * y[1]), fd = (x, y) => F(x[0] * y[1], x[1] * y[0]);
  const fp = (x, e) => { let r = [1, 1]; const b = e < 0 ? [x[1], x[0]] : x; for (let i = 0; i < Math.abs(e); i++) r = fm(r, b); return F(r[0], r[1]); };
  const fv = (x) => x[0] / x[1];
  const fT = (x) => (x[0] < 0 ? "-" : "") + (x[1] === 1 ? Math.abs(x[0]) : "\\frac{" + Math.abs(x[0]) + "}{" + x[1] + "}");
  const fP = (x) => (x[0] < 0 ? "\\left(" + fT(x) + "\\right)" : fT(x)); // entre parenthèses si négatif
  const fC = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]); // canon
  const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
  // ---------- radicaux ----------
  const sqf = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
  const rT = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k === -1 ? "-" : k) + "\\sqrt{" + m + "}");
  /* (p + q√r) / d simplifié, en TeX et en valeur */
  const radT = (p, q, r, d) => { if (d < 0) { p = -p; q = -q; d = -d; } const g = g2(g2(p, q), d) || 1; p /= g; q /= g; d /= g;
    const num = q === 0 ? String(p) : p === 0 ? rT(q, r) : p + (q < 0 ? " - " : " + ") + rT(Math.abs(q), r);
    return d === 1 ? num : "\\frac{" + num + "}{" + d + "}"; };
  const radC = (p, q, r, d) => { if (d < 0) { p = -p; q = -q; d = -d; } const g = g2(g2(p, q), d) || 1; p /= g; q /= g; d /= g;
    const num = q === 0 ? String(p) : p === 0 ? (Math.abs(q) === 1 ? (q < 0 ? "-" : "") : q) + "√" + r : p + (q < 0 ? "-" : "+") + (Math.abs(q) === 1 ? "" : Math.abs(q)) + "√" + r;
    return d === 1 ? num : "(" + num + ")/" + d; };
  const L12 = {}, T12 = {}, C12L = {};
  const C12 = (f) => () => { const q = f(); if (q) q.co = [12]; return q; };
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = C12(() => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return q; } return GEN[id](lv); }); };

  /* =================== rel : calculs avec des relatifs, parenthèses imbriquées (Ma1 ch. 1, Échauffement 1–2) =================== */
  const imbrique = () => { for (let t = 0; t < 40; t++) { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 12), e = ri(2, 4), f = ri(1, 9), g = ri(2, 5), h = ri(2, 5), i = ri(2, 5), j = ri(1, 4), k = ri(2, 6), l = ri(1, 3);
      const i1 = i * -j - (-k) * (-l), i2 = f - g * h - i1, i3 = -b - (c - d) - e * i2, E = a + i3; if (Math.abs(E) > 150 || i2 === 0) continue;
      const tex = "-(" + -a + ") + \\left(" + -b + " - (" + c + " - " + d + ") - " + e + " \\cdot \\left[" + f + " - " + g + " \\cdot " + h + " - \\left(" + i + " \\cdot (" + -j + ") - (" + -k + ") \\cdot (" + -l + ")\\right)\\right]\\right)";
      return Qv("Calcule sans calculatrice : " + M(tex), E, "Parenthèse la plus intérieure : " + M(i + " \\cdot (" + -j + ") - (" + -k + ") \\cdot (" + -l + ") = " + -i * j + " - " + k * l + " = " + i1) + " ; crochet : " + M(f + " - " + g * h + " - " + par(i1) + " = " + i2) + " ; grande parenthèse : " + M(-b + " - " + par(c - d) + " - " + e + " \\cdot " + par(i2) + " = " + i3) + " ; enfin " + M(a + " + " + par(i3) + " = " + E) + ".",
        { ctx: "imbrique", guide: [GS("Parenthèse la plus intérieure " + M(i + " \\cdot (" + -j + ") - (" + -k + ") \\cdot (" + -l + ")") + " ?", i1, M(-i * j + " - " + k * l + " = " + i1) + "."), GS("Crochet ?", i2, M(f + " - " + g * h + " - " + par(i1) + " = " + i2) + "."), GS("Grande parenthèse ?", i3, M(i3) + "."), GS("Résultat ?", E, M(-a < 0 ? "-(" + -a + ") = " + a : "") + " ; " + M(a + " + " + par(i3) + " = " + E) + ".")],
          traps: [TR(-a + i3, M("-(" + -a + ") = +" + a) + " : moins devant un nombre négatif."), TR(a + (-b - (c - d) - e * (f - g * h - (i * -j + k * l))), M("(" + -k + ") \\cdot (" + -l + ") = +" + k * l) + " : on le SOUSTRAIT.")] }); } return null; };
  const placerPar = () => { for (let t = 0; t < 40; t++) { const a = R.nz(-9, 9), b = ri(2, 7), c = R.nz(-6, 6), d = R.nz(-6, 6), base = a - b * c + d;
      const op = [["(" + a + " - " + b + ") \\cdot " + par(c) + " + " + par(d), (a - b) * c + d], [a + " - " + b + " \\cdot (" + c + " + " + par(d) + ")", a - b * (c + d)], ["(" + a + " - " + b + ") \\cdot (" + c + " + " + par(d) + ")", (a - b) * (c + d)], [a + " - (" + b + " \\cdot " + par(c) + " + " + par(d) + ")", a - (b * c + d)]];
      const vals = op.map((x) => x[1]); if (new Set(vals.concat([base])).size < 5) continue; const k = ri(0, 3), Rv = vals[k];
      return choose("On ajoute des parenthèses dans le calcul " + M(a + " - " + b + " \\cdot " + par(c) + " + " + par(d)) + " pour que son résultat devienne " + M(Rv) + ". Quelle écriture convient ?", op.map((x, i) => [M(x[0].replace(/\(-/g, "(-")), i === k, "ce calcul donne " + x[1] + "."]),
        M(op[k][0] + " = " + Rv) + ". Sans parenthèses, on obtiendrait " + M(base) + ".", { ctx: "placer-par", guide: [GS("Sans parenthèses, que vaut le calcul ?", base, M(a + " - " + b * c + " + " + par(d) + " = " + base) + ".")] }); } return null; };
  const puissSignes = (hard) => () => { if (!hard) { const a = ri(2, 3), n = ri(11, 99), s = n % 2 ? -1 : 1, E = -(a ** 4) + (-a) ** 3 - s;
      return Qv("Calcule : " + M("-" + a + "^{4} + (-" + a + ")^{3} - (-1)^{" + n + "}"), E, M("-" + a + "^{4} = " + -(a ** 4)) + " (le signe « − » n'est pas élevé à la puissance) ; " + M("(-" + a + ")^{3} = " + (-a) ** 3) + " ; " + M("(-1)^{" + n + "} = " + s) + " (exposant " + (s < 0 ? "impair" : "pair") + "). Total : " + M(-(a ** 4) + " " + ((-a) ** 3 < 0 ? "- " + a ** 3 : "+ " + a ** 3) + (s < 0 ? " + 1" : " - 1") + " = " + E) + ".",
        { ctx: "puiss-signes", guide: [GS(M("-" + a + "^{4}") + " = ?", -(a ** 4), M(-(a ** 4)) + "."), GS(M("(-" + a + ")^{3}") + " = ?", (-a) ** 3, M((-a) ** 3) + "."), GS(M("(-1)^{" + n + "}") + " = ?", s, M(s) + "."), GS("Résultat ?", E, M(E) + ".")],
          traps: [TR(a ** 4 + (-a) ** 3 - s, M("-" + a + "^{4} = -(" + a + "^{4})") + " : le carré ne porte que sur " + a + "."), TR(-(a ** 4) + (-a) ** 3 + s, M("(-1)^{" + n + "} = " + s) + " : on le soustrait.")] }); }
    const n = ri(2001, 2099), s = n % 2 ? -1 : 1, a = ri(2, 5), b = ri(2, 4), c = ri(1, 3), E = s * a * a + b + 2 * c ** 3;
    return Qv("Calcule sans calculatrice : " + M("(-1)^{" + n + "} \\cdot (-" + a + ")^{2} - (-" + b + "^{3}) : (-" + b + ")^{2} - 2 \\cdot (-" + c + ")^{3}"), E,
      M("(-1)^{" + n + "} = " + s) + ", " + M("(-" + a + ")^2 = " + a * a) + " ; " + M("(-" + b + "^{3}) : (-" + b + ")^{2} = " + -(b ** 3) + " : " + b * b + " = " + -b) + " ; " + M("2 \\cdot (-" + c + ")^{3} = " + -2 * c ** 3) + ". Total : " + M(s * a * a + " - (" + -b + ") - (" + -2 * c ** 3 + ") = " + E) + ".",
      { ctx: "puiss-signes3", guide: [GS(M("(-1)^{" + n + "} \\cdot (-" + a + ")^{2}") + " = ?", s * a * a, M(s + " \\cdot " + a * a + " = " + s * a * a) + "."), GS(M("(-" + b + "^{3}) : (-" + b + ")^{2}") + " = ?", -b, M(-(b ** 3) + " : " + b * b + " = " + -b) + "."), GS(M("2 \\cdot (-" + c + ")^{3}") + " = ?", -2 * c ** 3, M(-2 * c ** 3) + "."), GS("Résultat ?", E, M(E) + ".")],
        traps: [TR(-s * a * a + b + 2 * c ** 3, M("(-1)^{" + n + "}") + " : exposant " + (s < 0 ? "impair, donc −1." : "pair, donc 1.")), TR(s * a * a - b + 2 * c ** 3, "Moins un nombre négatif : on ajoute."), TR(s * a * a + b - 2 * c ** 3, M("(-" + c + ")^{3}") + " est négatif.")] }); };
  const valeurAB = () => { const a = -ri(2, 5), b = ri(2, 5), T = pk([0, 1, 2]);
    const E = [a * a * b - 2 * a * b * b, (a - b) ** 2 - a * b, a ** 3 - 3 * a * b + b * b][T], ex = ["a^2 b - 2ab^2", "(a - b)^2 - ab", "a^3 - 3ab + b^2"][T];
    const det = [M(par(a) + "^2 \\cdot " + b + " - 2 \\cdot " + par(a) + " \\cdot " + b + "^2 = " + a * a * b + " - (" + 2 * a * b * b + ")"), M("(" + a + " - " + b + ")^2 - " + par(a) + " \\cdot " + b + " = " + (a - b) ** 2 + " - (" + a * b + ")"), M(par(a) + "^3 - 3 \\cdot " + par(a) + " \\cdot " + b + " + " + b + "^2 = " + a ** 3 + " + " + -3 * a * b + " + " + b * b)][T];
    return Qv("Calcule " + M(ex) + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", E, det + " " + M("= " + E) + ".", { ctx: "valeur-ab", guide: [GS("Remplace (avec parenthèses autour de " + M(a) + ") et calcule :", E, det + " " + M("= " + E) + ".")],
      traps: [TR([-a * a * b - 2 * a * b * b, (a + b) ** 2 - a * b, -(a ** 3) - 3 * a * b + b * b][T], "Mets " + M(a) + " entre parenthèses avant de l'élever à la puissance.")] }); };
  const valeurFrac = () => { for (let t = 0; t < 30; t++) { const a = R.nz(-6, 6), b = R.nz(-6, 6); if (a + b === 0 || a === b || a > 0 === b > 0) continue;
      const v = fs(F(a - 2 * b, a + b), F(b, a)); if (v[1] === 1 || v[1] > 60) continue;
      return Qv("Calcule " + M("\\frac{a - 2b}{a + b} - \\frac{b}{a}") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ". Donne une fraction irréductible.", fv(v),
        M("\\frac{" + a + " - 2 \\cdot " + par(b) + "}{" + a + " + " + par(b) + "} - \\frac{" + b + "}{" + a + "} = " + fT(F(a - 2 * b, a + b)) + " - " + fP(F(b, a)) + " = " + fT(v)) + ".", { ctx: "valeur-frac", canon: fC(v),
          guide: [GS("Première fraction " + M("\\frac{a - 2b}{a + b}") + " ?", fv(F(a - 2 * b, a + b)), M(fT(F(a - 2 * b, a + b))) + "."), GS("Deuxième fraction " + M("\\frac{b}{a}") + " ?", b / a, M(fT(F(b, a))) + "."), GS("Différence (fraction irréductible) ?", fv(v), M(fT(v)) + ".")],
          traps: [TR(fv(fa(F(a - 2 * b, a + b), F(b, a))), "Moins une fraction négative : attention aux signes."), TR(fv(fs(F(a + 2 * b, a + b), F(b, a))), M("-2b") + " avec " + M("b = " + b) + " : " + M("-2 \\cdot " + par(b) + " = " + -2 * b) + ".")] }); } return null; };
  add("rel", 1, [old("rel", 3, ["gauche-droite"]), old("rel", 3, ["puiss-prio"]), old("rel", 2, ["puiss-par", "puiss-sans-par"]), old("rel", 3, ["valeur-x"])]);
  add("rel", 2, [old("rel", 3, ["crochets"]), old("rel", 3, ["fraction-rel"]), puissSignes(false), valeurAB]);
  add("rel", 3, [imbrique, placerPar, puissSignes(true), valeurFrac]);
  T12.rel = [["Priorités, parenthèses et crochets imbriqués", ["gauche-droite", "crochets", "imbrique", "placer-par"]], ["Puissances de nombres relatifs (signe, parité de l'exposant)", ["puiss-par", "puiss-sans-par", "puiss-prio", "puiss-signes", "puiss-signes3"]], ["Valeur d'une expression littérale pour des relatifs", ["valeur-x", "valeur-ab", "valeur-frac"]], ["Quotients de relatifs", ["fraction-rel"]]];
  C12L.rel = ["Priorités, puissances de relatifs, valeur pour x", "Crochets, signes des puissances, deux lettres", "Parenthèses imbriquées, (−1)ⁿ, fractions littérales"];

  /* =================== arith : PGDC, PPMC, division euclidienne, fractions irréductibles (Ma1 ch. 1, théorie 1–4) =================== */
  const PR = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [5, 6], [5, 7], [6, 7], [3, 8], [5, 8], [7, 8], [4, 9], [5, 9], [7, 9], [8, 9]];
  const decT = (n) => { const fs = []; let m = n; for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++; } if (e) fs.push(p + (e > 1 ? "^{" + e + "}" : "")); } if (m > 1) fs.push(String(m)); return fs.join(" \\cdot "); };
  const pgdc = () => { for (let t = 0; t < 30; t++) { const [m, n] = pk(PR), g = ri(12, 60), a = g * m, b = g * n; if (b > 999) continue;
      return Qv("Calcule le PGDC de " + M(a) + " et " + M(b) + ".", g, M(a + " = " + decT(a)) + ", " + M(b + " = " + decT(b)) + " : PGDC " + M("= " + decT(g) + " = " + g) + " (facteurs communs, plus petit exposant).", { ctx: "pgdc",
        guide: [GS("Décompose " + M(a) + " : combien de facteurs premiers distincts ?", decT(a).split("\\cdot").length, M(a + " = " + decT(a)) + "."), GS("PGDC (facteurs communs, plus petit exposant) ?", g, M(decT(g) + " = " + g) + ".")],
        traps: [TR(g * m * n, "C'est le PPMC (le plus petit multiple commun) ; le PGDC divise les deux nombres."), TR(b - a, "La différence n'est pas forcément un diviseur commun.")] }); } return null; };
  const ppmc = () => { for (let t = 0; t < 30; t++) { const [m, n] = pk(PR), g = ri(4, 18), a = g * m, b = g * n; if (a * b / g > 2000 || g === a) continue; const P = g * m * n;
      return Qv("Calcule le PPMC de " + M(a) + " et " + M(b) + ".", P, M(a + " = " + decT(a)) + ", " + M(b + " = " + decT(b)) + " : PPMC " + M("= " + decT(P) + " = " + D(P)) + " (tous les facteurs, plus grand exposant).", { ctx: "ppmc",
        guide: [GS("PGDC de " + M(a) + " et " + M(b) + " ?", g, M(g) + "."), GS("PPMC " + M("= \\frac{" + a + " \\cdot " + b + "}{\\text{PGDC}}") + " ?", P, M(D(a * b) + " : " + g + " = " + D(P)) + ".")],
        traps: [TR(a * b, "Le produit est un multiple commun, mais pas le plus petit : divise par le PGDC."), TR(g, "C'est le PGDC.")] }); } return null; };
  const diveucl = () => { const d = ri(7, 29), q = ri(40, 400), r = ri(1, d - 1), N = d * q + r, ask = R.rand() < 0.5;
    return Qv("Effectue la division euclidienne de " + M(D(N)) + " par " + M(d) + ". Quel est " + (ask ? "le reste" : "le quotient") + " ?", ask ? r : q, M(D(N) + " = " + d + " \\cdot " + q + " + " + r) + " avec " + M("0 \\le " + r + " < " + d) + " : quotient " + M(q) + ", reste " + M(r) + ".",
      { ctx: "div-eucl", guide: [GS("Quotient (partie entière de " + M(D(N) + " : " + d) + ") ?", q, M(q) + "."), GS("Reste " + M(D(N) + " - " + d + " \\cdot " + q) + " ?", r, M(r) + "."), GS((ask ? "Reste" : "Quotient") + " ?", ask ? r : q, M(ask ? r : q) + ".")],
        traps: ask ? [TR(Math.round((N / d - q) * 100), "Le reste n'est pas la partie décimale du quotient : " + M(D(N) + " - " + d + " \\cdot " + q) + ".")] : [TR(q + 1, "Le reste doit être positif : " + M(d + " \\cdot " + (q + 1) + " > " + D(N)) + ".")] }); };
  const irred = (big) => () => { for (let t = 0; t < 40; t++) { const [m, n] = pk(PR.concat([[7, 11], [9, 11], [8, 13], [11, 12]])), g = big ? pk([22, 33, 34, 38, 39, 46, 51, 57, 68, 69, 74, 87, 91]) : ri(6, 24), a = g * m, b = g * n; if (!big && b > 400) continue;
      return Qv("Écris " + M("\\frac{" + D(a) + "}{" + D(b) + "}") + " sous forme de fraction irréductible" + (big ? " (sans calculatrice : cherche le PGDC)." : "."), m / n, "PGDC " + M("(" + a + " \\,;\\, " + b + ") = " + g) + " : " + M("\\frac{" + a + "}{" + b + "} = \\frac{" + m + " \\cdot " + g + "}{" + n + " \\cdot " + g + "} = \\frac{" + m + "}{" + n + "}") + ".",
        { ctx: big ? "irred-grand" : "irred", canon: m + "/" + n, guide: [GS("PGDC de " + M(a) + " et " + M(b) + " ?", g, M(a + " = " + decT(a)) + ", " + M(b + " = " + decT(b)) + " : PGDC " + M(g) + "."), GS("Fraction irréductible ?", m / n, M("\\frac{" + m + "}{" + n + "}") + ".")] }); } return null; };
  const pgdcDecomp = (ppm) => () => { for (let t = 0; t < 40; t++) { const e = [ri(0, 4), ri(0, 3), ri(0, 2), ri(0, 1)], f = [ri(0, 4), ri(0, 3), ri(0, 2), ri(0, 1)], P = [2, 3, 5, 7];
      if (e.filter(Boolean).length < 2 || f.filter(Boolean).length < 2 || e.join() === f.join()) continue;
      const tx = (x) => P.map((p, i) => (x[i] ? p + (x[i] > 1 ? "^{" + x[i] + "}" : "") : "")).filter(Boolean).join(" \\cdot "), val = (x) => P.reduce((s, p, i) => s * p ** x[i], 1);
      const gg = P.map((p, i) => Math.min(e[i], f[i])), pp = P.map((p, i) => Math.max(e[i], f[i])), G = val(gg), Pm = val(pp); if (G < 4 || Pm > 200000) continue;
      const v = ppm ? Pm : G, w = ppm ? tx(pp) : tx(gg);
      return Qv("On donne " + M("A = " + tx(e)) + " et " + M("B = " + tx(f)) + ". Calcule le " + (ppm ? "PPMC" : "PGDC") + " de " + M("A") + " et " + M("B") + " (résultat en nombre entier).", v, (ppm ? "PPMC : tous les facteurs, avec le plus GRAND exposant : " : "PGDC : facteurs communs, avec le plus PETIT exposant : ") + M(w + " = " + D(v)) + ".",
        { ctx: ppm ? "ppmc-decomp" : "pgdc-decomp", guide: [GS("Exposant de 2 dans le " + (ppm ? "PPMC" : "PGDC") + " ?", ppm ? pp[0] : gg[0], M(ppm ? pp[0] : gg[0]) + "."), GS("Exposant de 3 ?", ppm ? pp[1] : gg[1], M(ppm ? pp[1] : gg[1]) + "."), GS((ppm ? "PPMC" : "PGDC") + " ?", v, M(w + " = " + D(v)) + ".")],
          traps: [TR(ppm ? G : Pm, ppm ? "Plus petit exposant : c'est le PGDC." : "Plus grand exposant : c'est le PPMC.")] }); } return null; };
  const ppmc3 = () => { for (let t = 0; t < 40; t++) { const a = pk([4, 6, 8, 9, 10, 12, 14, 15, 18, 20]), b = pk([6, 8, 9, 10, 12, 15, 16, 18, 21, 24]), c = pk([10, 14, 15, 20, 21, 25, 27, 28, 30]); if (new Set([a, b, c]).size < 3) continue;
      const l = (x, y) => (x * y) / g2(x, y), P = l(l(a, b), c); if (P === a * b * c || P > 3000 || [a, b, c].includes(P)) continue;
      return Qv("Calcule le PPMC de " + M(a) + ", " + M(b) + " et " + M(c) + ".", P, M(a + " = " + decT(a)) + ", " + M(b + " = " + decT(b)) + ", " + M(c + " = " + decT(c)) + " : PPMC " + M("= " + decT(P) + " = " + D(P)) + ".",
        { ctx: "ppmc3", guide: [GS("PPMC de " + M(a) + " et " + M(b) + " ?", l(a, b), M(l(a, b)) + "."), GS("PPMC de ce nombre et de " + M(c) + " ?", P, M(D(P)) + ".")], traps: [TR(a * b * c, "Le produit est un multiple commun, pas le plus petit."), TR(l(a, b), "Il faut aussi un multiple de " + c + ".")] }); } return null; };
  const pralines = () => { const d = pk([12, 16, 18, 20, 24, 30, 36]), q = ri(400, 2400), r = ri(1, d - 1), N = d * q + r, ask = R.rand() < 0.5;
    return Qv("Un chocolatier a confectionné " + M(D(N)) + " pralinés identiques. Il les range dans des boîtes de " + M(d) + ". " + (ask ? "Combien de pralinés restera-t-il hors des boîtes pleines ?" : "Combien de boîtes pleines remplira-t-il ?"), ask ? r : q,
      "Division euclidienne : " + M(D(N) + " = " + d + " \\cdot " + D(q) + " + " + r) + " : " + M(D(q)) + " boîtes pleines, " + M(r) + " pralinés restants.", { ctx: "pralines",
        guide: [GS("Nombre de boîtes pleines (quotient) ?", q, M(D(q)) + "."), GS("Pralinés restants (reste) ?", r, M(D(N) + " - " + d + " \\cdot " + D(q) + " = " + r) + "."), GS(ask ? "Pralinés restants ?" : "Boîtes pleines ?", ask ? r : q, M(ask ? r : D(q)) + ".")],
        traps: ask ? [TR(d - r, "C'est ce qu'il manque pour remplir une boîte de plus, pas ce qui reste.")] : [TR(q + 1, "La dernière boîte n'est pas pleine.")] }); };
  const phares = () => { for (let t = 0; t < 30; t++) { const a = ri(6, 20), b = ri(8, 30); if (a === b || a % b === 0 || b % a === 0) continue; const P = (a * b) / g2(a, b); if (P === a * b && R.rand() < 0.6) continue; if (P > 400) continue;
      const [x, y] = pk([["Un phare émet un éclair toutes les " + a + " secondes, un autre toutes les " + b + " secondes. Ils viennent d'émettre un éclair en même temps.", "Dans combien de secondes émettront-ils de nouveau un éclair ensemble ?"], ["Deux feux de signalisation passent au vert, l'un toutes les " + a + " s, l'autre toutes les " + b + " s. Ils passent au vert ensemble à midi.", "Dans combien de secondes passeront-ils de nouveau au vert en même temps ?"]]);
      return Qv(x + " " + y, P, "Le premier instant commun est un multiple commun de " + M(a) + " et " + M(b) + ", le plus petit : PPMC " + M("= " + P) + " s.", { ctx: "phares", guide: [GS("PGDC de " + M(a) + " et " + M(b) + " ?", g2(a, b), M(g2(a, b)) + "."), GS("PPMC ?", P, M(a + " \\cdot " + b + " : " + g2(a, b) + " = " + P) + ".")], traps: [TR(g2(a, b), "Se retrouver ensemble : un MULTIPLE commun (PPMC), pas un diviseur."), TR(a + b, "On ne les additionne pas : il faut un multiple des deux durées.")] }); } return null; };
  const bouquets = () => { for (let t = 0; t < 30; t++) { const [m, n] = pk(PR), g = ri(6, 24), a = g * m, b = g * n, ask = pk(["nb", "roses"]);
      const v = ask === "nb" ? g : m;
      return Qv("Une fleuriste a " + M(a) + " roses et " + M(b) + " tulipes. Elle veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. " + (ask === "nb" ? "Combien de bouquets ?" : "Combien de roses y aura-t-il dans chaque bouquet ?"), v,
        "Le nombre de bouquets divise " + M(a) + " et " + M(b) + " : c'est le PGDC " + M("= " + g) + ". Chaque bouquet : " + M(a + " : " + g + " = " + m) + " roses et " + M(b + " : " + g + " = " + n) + " tulipes.", { ctx: "bouquets",
          guide: [GS("Nombre de bouquets (PGDC de " + M(a) + " et " + M(b) + ") ?", g, M(g) + "."), GS(ask === "nb" ? "Nombre de bouquets ?" : "Roses par bouquet ?", v, M(v) + ".")], traps: [TR((a * b) / g, "Partager en parts égales : un DIVISEUR commun (PGDC), pas un multiple."), TR(ask === "nb" ? m : g, ask === "nb" ? "C'est le nombre de roses par bouquet." : "C'est le nombre de bouquets.")] }); } return null; };
  const carrelage = () => { for (let t = 0; t < 30; t++) { const [m, n] = pk(PR), g = pk([15, 20, 25, 30, 40, 45, 50, 60]), L = g * n, l = g * m; if (L > 900) continue; const N = m * n;
      return Qv("Une pièce rectangulaire mesure " + M(D(L)) + " cm sur " + M(D(l)) + " cm. On la pave avec des dalles carrées identiques, les plus grandes possible, sans découpe. Combien de dalles faut-il ?", N,
        "Côté de la dalle = PGDC " + M("(" + L + " \\,;\\, " + l + ") = " + g) + " cm ; " + M(L + " : " + g + " = " + n) + " dalles sur la longueur, " + M(l + " : " + g + " = " + m) + " sur la largeur : " + M(n + " \\cdot " + m + " = " + N) + " dalles.",
        { ctx: "carrelage", guide: [GS("Côté de la dalle (PGDC) en cm ?", g, M(g) + " cm."), GS("Dalles sur la longueur ?", n, M(n) + "."), GS("Nombre de dalles ?", N, M(N) + ".")], traps: [TR(g, "C'est le côté d'une dalle ; on demande leur nombre."), TR(m + n, "Les dalles couvrent un rectangle : on multiplie.")] }); } return null; };
  const engrenage = () => { for (let t = 0; t < 30; t++) { const a = ri(12, 30), b = ri(32, 72); const P = (a * b) / g2(a, b); if (P === a * b || P > 1500 || P / a < 3) continue;
      return Qv("Deux roues dentées s'engrènent : la petite a " + M(a) + " dents, la grande " + M(b) + ". Combien de tours la petite roue fait-elle, au minimum, avant que les deux roues reviennent ensemble à leur position de départ ?", P / a,
        "Il passe un même nombre de dents : un multiple de " + M(a) + " et de " + M(b) + ", le plus petit, PPMC " + M("= " + P) + " ; la petite roue fait " + M(P + " : " + a + " = " + P / a) + " tours.", { ctx: "engrenage",
          guide: [GS("Nombre de dents qui passent (PPMC de " + M(a) + " et " + M(b) + ") ?", P, M(P) + "."), GS("Tours de la petite roue ?", P / a, M(P + " : " + a + " = " + P / a) + ".")], traps: [TR(P / b, "C'est le nombre de tours de la GRANDE roue."), TR(b, "Après " + b + " tours, ça marche, mais ce n'est pas le minimum.")] }); } return null; };
  const resteKn = () => { for (let t = 0; t < 30; t++) { const d = ri(7, 19), r = ri(2, d - 1), k = ri(2, 5), c = ri(1, 9), v = (k * r + c) % d; if (k * r + c < d || v === 0) continue;
      return Qv("Dans la division euclidienne d'un entier " + M("n") + " par " + M(d) + ", le reste est " + M(r) + ". Quel est le reste de la division de " + M(k + "n + " + c) + " par " + M(d) + " ?", v,
        M("n = " + d + "q + " + r) + ", donc " + M(k + "n + " + c + " = " + k * d + "q + " + (k * r + c) + " = " + d + "(" + k + "q + " + Math.floor((k * r + c) / d) + ") + " + v) + " ; comme " + M("0 \\le " + v + " < " + d) + ", le reste est " + M(v) + ".",
        { ctx: "reste-kn", guide: [GS("Écris " + M("n = " + d + "q + " + r) + ". Alors " + M(k + "n + " + c + " = " + k * d + "q + \\ldots") + " ?", k * r + c, M(k + " \\cdot " + r + " + " + c + " = " + (k * r + c)) + "."), GS("Reste de " + M(k * r + c) + " dans la division par " + M(d) + " ?", v, M((k * r + c) + " = " + d + " \\cdot " + Math.floor((k * r + c) / d) + " + " + v) + ".")],
          traps: [TR(k * r + c, "Ce nombre dépasse " + d + " : ce n'est pas encore un reste."), TR(k * r, "Il faut aussi ajouter " + c + ".")] }); } return null; };
  add("arith", 1, [pgdc, ppmc, diveucl, irred(false)]);
  add("arith", 2, [pgdcDecomp(false), pralines, irred(true), phares, ppmc3]);
  add("arith", 3, [pgdcDecomp(true), resteKn, bouquets, carrelage, engrenage]);
  T12.arith = [["PGDC et PPMC (décomposition en facteurs premiers)", ["pgdc", "ppmc", "pgdc-decomp", "ppmc-decomp", "ppmc3"]], ["Division euclidienne (quotient, reste)", ["div-eucl", "pralines", "reste-kn"]], ["Fraction irréductible (simplifier par le PGDC)", ["irred", "irred-grand"]], ["Problèmes de PGDC ou de PPMC", ["phares", "bouquets", "carrelage", "engrenage"]]];
  C12L.arith = ["PGDC, PPMC, division euclidienne, fraction irréductible", "Décompositions, trois nombres, grandes fractions, problèmes", "Reste de kn + c, problèmes de partage et d'engrenages"];

  /* =================== fracper : nombres périodiques ↔ fractions (Ma1 ch. 1, théorie 7–8 ; E1.5) =================== */
  const decs = (p, q, n) => { const out = []; let r = p % q; for (let i = 0; i < n; i++) { r *= 10; out.push(Math.floor(r / q)); r %= q; } return out; };
  const perLen = (p, q) => { let r = p % q; const seen = {}; for (let i = 0; i < 200; i++) { if (seen[r] !== undefined) return i - seen[r]; seen[r] = i; r = (r * 10) % q; } return 0; };
  const OV = (s) => "\\overline{" + s + "}";
  const periode = () => { for (let t = 0; t < 30; t++) { const q = pk([7, 11, 13, 21, 27, 33, 37, 41]), p = ri(1, q - 1); if (g2(p, q) > 1) continue; const L = perLen(p, q); if (L < 2) continue;
      return Qv("Combien de chiffres compte la période de l'écriture décimale de " + M("\\frac{" + p + "}{" + q + "}") + " ?", L, M("\\frac{" + p + "}{" + q + "} = 0{,}" + OV(decs(p, q, L).join(""))) + " : la période compte " + M(L) + " chiffres.", { ctx: "periode",
        guide: [GS("Les restes de la division de " + M(p) + " par " + M(q) + " reviennent : après combien de chiffres ?", L, "Les chiffres " + decs(p, q, L).join("") + " se répètent : " + M(L) + " chiffres.")], traps: [TR(q - 1, "Au plus " + (q - 1) + " restes possibles, mais la période peut être plus courte.")] }); } return null; };
  const chiffreN = (big) => () => { for (let t = 0; t < 30; t++) { const q = pk([7, 13, 27, 37, 11]), p = ri(1, q - 1); if (g2(p, q) > 1) continue; const L = perLen(p, q); if (L < 2) continue; const n = big ? ri(100, 999) : ri(15, 60), ds = decs(p, q, L), v = ds[(n - 1) % L]; if (n % L === 0 && !big) continue;
      return Qv("Quel est le " + M(n) + "e chiffre après la virgule dans l'écriture décimale de " + M("\\frac{" + p + "}{" + q + "}") + " ?", v, M("\\frac{" + p + "}{" + q + "} = 0{,}" + OV(ds.join(""))) + " (période de " + L + " chiffres). " + M(n + " = " + L + " \\cdot " + Math.floor((n - 1) / L) + " + " + ((n - 1) % L + 1)) + " : c'est le " + ((n - 1) % L + 1) + "e chiffre de la période, " + M(v) + ".",
        { ctx: big ? "chiffre-n2" : "chiffre-n", shownOk: true, guide: [GS("Longueur de la période ?", L, M(L) + " chiffres : " + ds.join("") + "."), GS("Rang dans la période (de 1 à " + L + ") ?", (n - 1) % L + 1, "Reste de la division de " + n + " par " + L + (n % L === 0 ? " nul : dernier chiffre." : ".")), GS("Chiffre ?", v, M(v) + ".")], traps: [TR(ds[n % L], "Décalage d'un rang : le 1er chiffre après la virgule a le rang 1.")] }); } return null; };
  const perPur = () => { for (let t = 0; t < 30; t++) { const two = R.rand() < 0.75, ab = two ? ri(10, 98) : ri(1, 8), den = two ? 99 : 9, f = F(ab, den); if (two && ab % 11 === 0) continue; if (f[1] === den && two && R.rand() < 0.5) continue;
      const s = two ? String(ab).padStart(2, "0") : String(ab);
      return Qv("Écris " + M("0{," + "}" + OV(s)) + " sous forme de fraction irréductible.", fv(f), M("x = 0{,}" + OV(s)) + " ; " + M((two ? "100" : "10") + "x = " + s + "{,}" + OV(s)) + " ; en soustrayant : " + M(den + "x = " + ab) + ", " + M("x = \\frac{" + ab + "}{" + den + "}" + (f[1] !== den ? " = " + fT(f) : "")) + ".",
        { ctx: "per-pur", canon: fC(f), guide: [GS("Par quelle puissance de 10 multiplier " + M("x = 0{,}" + OV(s)) + " pour décaler une période ?", two ? 100 : 10, M(two ? 100 : 10) + "."), GS("Alors " + M((two ? 99 : 9) + "x") + " = ?", ab, M(ab) + "."), GS("Fraction irréductible ?", fv(f), M(fT(f)) + ".")],
          traps: [TR(ab / (two ? 100 : 10), "C'est la valeur décimale limitée " + M("0{,}" + s) + " : les chiffres se répètent à l'infini."), TR(ab / (two ? 90 : 90), "Pour une période de " + (two ? 2 : 1) + " chiffre(s), on divise par " + den + ".")] }); } return null; };
  const perMixte = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 9), b = ri(1, 9); if (a === b) continue; const f = F(10 * a + b - a, 90);
      return Qv("Écris " + M("0{," + "}" + a + OV(b)) + " sous forme de fraction irréductible.", fv(f), M("x = 0{,}" + a + OV(b)) + " ; " + M("100x = " + a + b + "{,}" + OV(b)) + " et " + M("10x = " + a + "{,}" + OV(b)) + " ; " + M("90x = " + (10 * a + b - a)) + ", " + M("x = \\frac{" + (10 * a + b - a) + "}{90} = " + fT(f)) + ".",
        { ctx: "per-mixte", canon: fC(f), guide: [GS(M("100x - 10x") + " = ?", 10 * a + b - a, M(a * 10 + b + " - " + a + " = " + (9 * a + b))), GS("Fraction irréductible ?", fv(f), M(fT(f)) + ".")], traps: [TR((10 * a + b) / 99, "La période ne commence pas juste après la virgule : " + M("0{,}" + a + OV(b) + " \\ne 0{,}" + OV(String(a) + b)) + "."), TR((10 * a + b) / 90, "On soustrait " + M("10x = " + a + "{,}" + OV(b)) + " : le numérateur est " + (9 * a + b) + ".")] }); } return null; };
  const perEntier = () => { for (let t = 0; t < 30; t++) { const e = ri(1, 4), ab = ri(10, 98); if (ab % 11 === 0) continue; const f = F(99 * e + ab, 99); if (f[1] === 1) continue;
      return Qv("Écris " + M(e + "{," + "}" + OV(ab)) + " sous forme de fraction irréductible.", fv(f), M(e + "{,}" + OV(ab) + " = " + e + " + \\frac{" + ab + "}{99} = \\frac{" + (99 * e + ab) + "}{99}" + (f[1] !== 99 ? " = " + fT(f) : "")) + ".",
        { ctx: "per-entier", canon: fC(f), guide: [GS(M("0{,}" + OV(ab)) + " en fraction : numérateur sur 99 ?", ab, M("\\frac{" + ab + "}{99}") + "."), GS("Fraction irréductible du nombre entier ?", fv(f), M(fT(f)) + ".")], traps: [TR(e + ab / 100, "Les chiffres " + ab + " se répètent à l'infini.")] }); } return null; };
  const calcPer = (lv) => () => { for (let t = 0; t < 30; t++) {
      if (lv === 1) { const a = ri(1, 8), b = ri(1, 8); if (a + b === 9) continue; const v = F(a + b, 9);
        return Qv("Calcule " + M("0{,}" + OV(a) + " + 0{,}" + OV(b)) + " et donne une fraction irréductible.", fv(v), M("\\frac{" + a + "}{9} + \\frac{" + b + "}{9} = " + fT(v)) + ".", { ctx: "calc-per", canon: fC(v), guide: [GS(M("0{,}" + OV(a)) + " en fraction ?", a / 9, M("\\frac{" + a + "}{9}") + "."), GS("Somme ?", fv(v), M(fT(v)) + ".")], traps: [TR((a + b) / 10, M("0{,}" + OV(a)) + " n'est pas " + M("0{," + "}" + a) + ".")] }); }
      if (lv === 2) { const a = ri(4, 8), b = ri(1, 5), c = ri(2, 8), x = F(a, 9), y = fm(F(b, 9), F(c, 9)), v = fs(x, y); if (v[0] <= 0) continue;
        return Qv("Calcule " + M("0{,}" + OV(a) + " - 0{,}" + OV(b) + " \\cdot 0{,}" + OV(c)) + " et donne une fraction irréductible.", fv(v), M("\\frac{" + a + "}{9} - \\frac{" + b + "}{9} \\cdot \\frac{" + c + "}{9} = " + fT(x) + " - " + fT(y) + " = " + fT(v)) + ".",
          { ctx: "calc-per2", canon: fC(v), guide: [GS("Produit " + M("0{,}" + OV(b) + " \\cdot 0{,}" + OV(c)) + " ?", fv(y), M(fT(y)) + "."), GS("Résultat ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fm(fs(F(a, 9), F(b, 9)), F(c, 9))), "Priorité : la multiplication avant la soustraction.")] }); }
      const a = ri(1, 8), b = ri(1, 8), c = ri(2, 8), e = ri(1, 2), x = fa(F(a, 9), F(9 * e + b, 9)), v = fd(x, F(c, 9)); if (a + b === 9 || v[1] > 30) continue;
      return Qv("Calcule " + M("\\left(0{,}" + OV(a) + " + " + e + "{,}" + OV(b) + "\\right) : 0{,}" + OV(c)) + " et donne une fraction irréductible.", fv(v), M("\\left(\\frac{" + a + "}{9} + \\frac{" + (9 * e + b) + "}{9}\\right) : \\frac{" + c + "}{9} = " + fT(x) + " \\cdot \\frac{9}{" + c + "} = " + fT(v)) + ".",
        { ctx: "calc-per3", canon: fC(v), guide: [GS(M(e + "{,}" + OV(b)) + " en fraction ?", (9 * e + b) / 9, M("\\frac{" + (9 * e + b) + "}{9}") + "."), GS("Somme dans la parenthèse ?", fv(x), M(fT(x)) + "."), GS("Résultat ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fd(fa(F(a, 10), F(10 * e + b, 10)), F(c, 10))), "Les chiffres se répètent à l'infini : " + M("0{,}" + OV(a) + " = \\frac{" + a + "}{9}") + ".")] }); } return null; };
  const perMixte3 = () => { for (let t = 0; t < 30; t++) { const e = ri(1, 3), a = ri(1, 9), bc = ri(10, 98); if (bc % 11 === 0) continue; const N = e * 1000 + a * 100 + bc - (e * 10 + a), f = F(N, 990); if (f[1] === 1) continue;
      return Qv("Écris " + M(e + "{," + "}" + a + OV(bc)) + " sous forme de fraction irréductible.", fv(f), M("x = " + e + "{,}" + a + OV(bc)) + " ; " + M("1000x = " + (e * 1000 + a * 100 + bc) + "{,}" + OV(bc)) + " et " + M("10x = " + (e * 10 + a) + "{,}" + OV(bc)) + " ; " + M("990x = " + N) + ", " + M("x = \\frac{" + N + "}{990} = " + fT(f)) + ".",
        { ctx: "per-mixte3", canon: fC(f), guide: [GS(M("1000x - 10x = 990x") + " = ?", N, M((e * 1000 + a * 100 + bc) + " - " + (e * 10 + a) + " = " + N) + "."), GS("Fraction irréductible ?", fv(f), M(fT(f)) + ".")], traps: [TR((e * 1000 + a * 100 + bc - e * 10 - a) / 999, "La période commence au 2e chiffre après la virgule : on soustrait 10x, et 1000x − 10x = 990x.")] }); } return null; };
  const sommeChiffres = () => { for (let t = 0; t < 30; t++) { const q = pk([7, 13, 27, 37]), p = ri(1, q - 1); if (g2(p, q) > 1) continue; const L = perLen(p, q), ds = decs(p, q, L), n = ri(3, 9) * L + ri(1, L - 1), S = decs(p, q, n).reduce((s, x) => s + x, 0), sp = ds.reduce((s, x) => s + x, 0), k = Math.floor(n / L), rr = n % L;
      return Qv("Calcule la somme des " + M(n) + " premiers chiffres après la virgule dans l'écriture décimale de " + M("\\frac{" + p + "}{" + q + "}") + ".", S,
        M("\\frac{" + p + "}{" + q + "} = 0{,}" + OV(ds.join(""))) + " : période de " + L + " chiffres, de somme " + M(sp) + ". " + M(n + " = " + L + " \\cdot " + k + " + " + rr) + " : " + M(k + " \\cdot " + sp + " + (" + ds.slice(0, rr).join(" + ") + ") = " + S) + ".",
        { ctx: "somme-chiffres", guide: [GS("Somme des chiffres d'une période ?", sp, ds.join(" + ") + " = " + sp + "."), GS("Nombre de périodes complètes ?", k, M(n + " = " + L + " \\cdot " + k + " + " + rr) + "."), GS("Somme totale ?", S, M(S) + ".")], traps: [TR(k * sp, "Il reste " + rr + " chiffre(s) après les périodes complètes."), TR((k + 1) * sp, "La dernière période n'est pas complète.")] }); } return null; };
  const comparerPer = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 8), b = ri(1, 9); if (a === b) continue;
      const opts = [[M("0{,}" + OV(String(a) + b)), (10 * a + b) / 99], [M("0{,}" + a + OV(b)), (9 * a + b) / 90], [M("0{,}" + a + b), (10 * a + b) / 100], [M("0{,}" + OV(a)), a / 9]];
      const vs = opts.map((o) => o[1]); if (new Set(vs.map(r6)).size < 4) continue; const big = Math.max(...vs), k = vs.indexOf(big);
      return choose("Lequel de ces nombres est le plus grand ?", opts.map((o, i) => [o[0], i === k, "plus petit (compare chiffre à chiffre en écrivant les décimales)."]), opts[k][0] + " = " + D(Math.floor(big * 1e5) / 1e5) + "… est le plus grand (écris quelques décimales de chacun).",
        { ctx: "comparer-per", guide: [GS("Troisième chiffre après la virgule de " + M("0{,}" + a + OV(b)) + " ?", b, M("0{,}" + a + b + b + b + "\\ldots") + ".")] }); } return null; };
  add("fracper", 1, [periode, chiffreN(false), perPur, calcPer(1)]);
  add("fracper", 2, [chiffreN(true), perMixte, perEntier, calcPer(2)]);
  add("fracper", 3, [sommeChiffres, perMixte3, calcPer(3), comparerPer]);
  T12.fracper = [["Fraction → écriture décimale (période, n-ième chiffre)", ["periode", "chiffre-n", "chiffre-n2", "somme-chiffres"]], ["Nombre périodique → fraction irréductible", ["per-pur", "per-mixte", "per-entier", "per-mixte3"]], ["Calculer avec des nombres périodiques", ["calc-per", "calc-per2", "calc-per3"]], ["Comparer des écritures périodiques", ["comparer-per"]]];
  C12L.fracper = ["Période, n-ième chiffre, 0,ab… en fraction", "Périodes qui ne commencent pas tout de suite, calculs", "Somme de chiffres, a,b(cd) en fraction, comparer"];

  /* =================== puiss : puissances d'exposant entier (Ma1 ch. 1, théorie 9–11 ; E1.2) =================== */
  const baseCommune = (hard) => () => { for (let t = 0; t < 40; t++) { const B = pk([2, 3]), a = R.nz(-4, 5), b = R.nz(-3, 3), c = R.nz(-3, 3);
      if (!hard) { const E = a + 2 * b - 3 * c; if (Math.abs(E) > 12 || Math.abs(a) === 1) continue;
        return Qv("Écris " + M("\\frac{" + B + "^{" + a + "} \\cdot " + B * B + "^{" + b + "}}{" + B ** 3 + "^{" + c + "}}") + " sous la forme d'une puissance de " + M(B) + ". Quel est l'exposant ?", E,
          M(B * B + " = " + B + "^2") + ", " + M(B ** 3 + " = " + B + "^3") + " : " + M("\\frac{" + B + "^{" + a + "} \\cdot " + B + "^{" + 2 * b + "}}{" + B + "^{" + 3 * c + "}} = " + B + "^{" + a + " + " + par(2 * b) + " - " + par(3 * c) + "} = " + B + "^{" + E + "}") + ".",
          { ctx: "base-commune", guide: [GS(M(B * B + "^{" + b + "}") + " = " + M(B + "^{?}"), 2 * b, M("(" + B + "^2)^{" + b + "} = " + B + "^{" + 2 * b + "}") + "."), GS(M(B ** 3 + "^{" + c + "}") + " = " + M(B + "^{?}"), 3 * c, M(B + "^{" + 3 * c + "}") + "."), GS("Exposant final ?", E, M(E) + ".")],
            traps: [TR(a + b - c, M(B * B) + " n'est pas " + M(B) + " : " + M(B * B + " = " + B + "^2") + "."), TR(a + 2 * b + 3 * c, "Diviser : on SOUSTRAIT l'exposant du dénominateur.")] }); }
      const E = a + 4 * b - 2 * c; if (Math.abs(E) > 15 || Math.abs(E) < 2 || Math.abs(a) === 1 || Math.abs(c) === 1) continue;
      return Qv("Écris " + M("\\frac{0{,}5^{" + -a + "} \\cdot 16^{" + b + "}}{\\left(\\frac{1}{4}\\right)^{" + -c + "}}") + " sous la forme d'une puissance de 2. Quel est l'exposant ?", E,
        M("0{,}5 = 2^{-1}") + ", " + M("16 = 2^4") + ", " + M("\\frac{1}{4} = 2^{-2}") + " : " + M("\\frac{2^{" + a + "} \\cdot 2^{" + 4 * b + "}}{2^{" + 2 * c + "}} = 2^{" + E + "}") + ".",
        { ctx: "base-commune3", guide: [GS(M("0{,}5^{" + -a + "}") + " = " + M("2^{?}"), a, M("(2^{-1})^{" + -a + "} = 2^{" + a + "}") + "."), GS(M("\\left(\\frac{1}{4}\\right)^{" + -c + "}") + " = " + M("2^{?}"), 2 * c, M("(2^{-2})^{" + -c + "} = 2^{" + 2 * c + "}") + "."), GS("Exposant final ?", E, M(a + " + " + par(4 * b) + " - " + par(2 * c) + " = " + E) + ".")],
          traps: [TR(-a + 4 * b - 2 * c, M("0{,}5 = 2^{-1}") + " : l'exposant change de signe."), TR(a + 4 * b + 2 * c, "Diviser : on SOUSTRAIT l'exposant du dénominateur.")] }); } return null; };
  const lettres = (quot) => () => { for (let t = 0; t < 40; t++) {
      if (!quot) { const m = R.nz(-3, 4), n = R.nz(-3, 3), k = ri(2, 3), p = R.nz(-5, 4), q = R.nz(-4, 5), A = m * k + p, B = n * k + q; if ([m, n, p, q].includes(1) || A === 0 || B === 0 || Math.abs(A) === 1) continue;
        return Qp("Simplifie " + M("\\left(a^{" + m + "} b^{" + n + "}\\right)^{" + k + "} \\cdot a^{" + p + "} b^{" + q + "}") + " (" + M("a") + " et " + M("b") + " non nuls) et écris-le sous la forme " + M("a^{m} b^{n}") + ". Donne " + M("(m \\,;\\, n)") + ".", [A, B],
          M("a^{" + m * k + "} b^{" + n * k + "} \\cdot a^{" + p + "} b^{" + q + "} = a^{" + A + "} b^{" + B + "}") + " : " + M("(m \\,;\\, n) = (" + A + " \\,;\\, " + B + ")") + ".", { ctx: "lettres",
            guide: [GS("Exposant de " + M("a") + " dans " + M("\\left(a^{" + m + "}\\right)^{" + k + "}") + " ?", m * k, M(m + " \\cdot " + k + " = " + m * k) + "."), GS("Exposant de " + M("a") + " au total ?", A, M(m * k + " + " + par(p) + " = " + A) + "."), GS("Exposant de " + M("b") + " au total ?", B, M(n * k + " + " + par(q) + " = " + B) + ".")] }); }
      const m = R.nz(-3, 3), n = R.nz(-2, 4), k = ri(2, 3), p = R.nz(-3, 4), q = R.nz(-3, 3), A = m * k - p, B = n * k - q; if ([m, n, p, q].includes(1) || A === 0 || B === 0) continue;
      return Qp("Simplifie " + M("\\frac{\\left(a^{" + m + "} b^{" + n + "}\\right)^{" + k + "}}{a^{" + p + "} b^{" + q + "}}") + " (" + M("a") + " et " + M("b") + " non nuls) et écris-le sous la forme " + M("a^{m} b^{n}") + ". Donne " + M("(m \\,;\\, n)") + ".", [A, B],
        M("\\frac{a^{" + m * k + "} b^{" + n * k + "}}{a^{" + p + "} b^{" + q + "}} = a^{" + m * k + " - " + par(p) + "} b^{" + n * k + " - " + par(q) + "} = a^{" + A + "} b^{" + B + "}") + ".", { ctx: "lettres-quot",
          guide: [GS("Exposant de " + M("a") + " au numérateur ?", m * k, M(m * k) + "."), GS("Exposant de " + M("a") + " après division ?", A, M(m * k + " - " + par(p) + " = " + A) + "."), GS("Exposant de " + M("b") + " après division ?", B, M(n * k + " - " + par(q) + " = " + B) + ".")] }); } return null; };
  const sommeEgale = () => { const B = pk([2, 3, 5]), n = ri(5, 30), k = B;
    return Qv("Complète : " + M(Array(k).fill(B + "^{" + n + "}").join(" + ") + " = " + B + "^{\\square}") + ". Quel est l'exposant ?", n + 1, M(k + " \\cdot " + B + "^{" + n + "} = " + B + " \\cdot " + B + "^{" + n + "} = " + B + "^{" + (n + 1) + "}") + ".",
      { ctx: "somme-egale", guide: [GS("Combien de termes " + M(B + "^{" + n + "}") + " ?", k, M(k) + ", c'est-à-dire " + M(B) + "."), GS("Exposant ?", n + 1, M(B + " \\cdot " + B + "^{" + n + "} = " + B + "^{" + (n + 1) + "}") + ".")], traps: [TR(n * k, "On additionne des puissances égales : " + k + " fois la même, pas une puissance de puissance."), TR(n, "La somme n'est pas égale à un seul terme.")] }); };
  const miseEnEvidence = () => { const B = pk([2, 3]), n = ri(5, 40), a = ri(1, 3), b = pk([-1, 1]), c = ri(1, 2), num = B ** (a + c) + b * B ** c, v = num; // (B^{n+a} ± B^n) / B^{n-c}
    return Qv("Calcule sans calculatrice : " + M("\\frac{" + B + "^{" + (n + a) + "} " + (b < 0 ? "-" : "+") + " " + B + "^{" + n + "}}{" + B + "^{" + (n - c) + "}}"), v,
      "On met " + M(B + "^{" + n + "}") + " en évidence : " + M("\\frac{" + B + "^{" + n + "}(" + B + "^{" + a + "} " + (b < 0 ? "-" : "+") + " 1)}{" + B + "^{" + (n - c) + "}} = " + B + "^{" + c + "} \\cdot " + (B ** a + b) + " = " + v) + ".",
      { ctx: "mise-en-evidence", guide: [GS("Mets " + M(B + "^{" + n + "}") + " en évidence : " + M(B + "^{" + a + "} " + (b < 0 ? "-" : "+") + " 1") + " = ?", B ** a + b, M(B ** a + b) + "."), GS(M("\\frac{" + B + "^{" + n + "}}{" + B + "^{" + (n - c) + "}}") + " = ?", B ** c, M(B + "^{" + c + "} = " + B ** c) + "."), GS("Résultat ?", v, M(v) + ".")],
        traps: [TR(B ** (a + c), "On ne peut pas simplifier terme à terme : mets d'abord en évidence."), TR(B ** a + b, "Il reste " + M(B + "^{" + n + "} : " + B + "^{" + (n - c) + "} = " + B ** c) + ".")] }); };
  const inverseSomme = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 5), b = ri(2, 6), e = pk([-1, -2]); if (a === b) continue; const s = fa(F(1, a), F(1, b)), v = fp(s, e); if (v[0] > 400 || v[1] > 400) continue;
      return Qv("Calcule " + M("\\left(" + a + "^{-1} + " + b + "^{-1}\\right)^{" + e + "}") + " et donne une fraction irréductible.", fv(v), M(a + "^{-1} + " + b + "^{-1} = \\frac{1}{" + a + "} + \\frac{1}{" + b + "} = " + fT(s)) + " ; " + M("\\left(" + fT(s) + "\\right)^{" + e + "} = " + (e === -1 ? fT(F(s[1], s[0])) : "\\left(\\frac{" + s[1] + "}{" + s[0] + "}\\right)^{2} = " + fT(v))) + ".",
        { ctx: "inverse-somme", canon: fC(v), guide: [GS("Somme " + M(a + "^{-1} + " + b + "^{-1}") + " ?", fv(s), M(fT(s)) + "."), GS("Résultat ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fp(F(a + b, 1), -e)), M("(" + a + "^{-1} + " + b + "^{-1})^{-1} \\ne " + a + " + " + b) + " : calcule d'abord la somme."), TR(fv(fp(s, -e)), "Exposant négatif : on prend l'INVERSE.")] }); } return null; };
  add("puiss", 1, [old("puiss", 2, ["dix", "quotneg"]), old("puiss", 2, ["negexp"]), old("puiss", 2, ["astuce"]), old("puiss", 2, ["erreur"])]);
  add("puiss", 2, [old("puiss", 3, ["mix"]), baseCommune(false), old("puiss", 3, ["sommeneg", "fracneg"]), old("puiss", 3, ["decomp"]), sommeEgale, lettres(false)]);
  add("puiss", 3, [baseCommune(true), lettres(true), miseEnEvidence, inverseSomme]);
  T12.puiss = [["Propriétés : produit, quotient, puissance d'une puissance, même base", ["dix", "quotneg", "erreur", "mix", "base-commune", "base-commune3"]], ["Exposants négatifs", ["negexp", "sommeneg", "fracneg", "inverse-somme"]], ["Calculer astucieusement (décomposer, mettre en évidence)", ["astuce", "decomp", "somme-egale", "mise-en-evidence"]], ["Puissances littérales", ["lettres", "lettres-quot"]]];
  C12L.puiss = ["Propriétés, exposants négatifs, calcul astucieux", "Changer de base, sommes de puissances, lettres", "Bases 0,5 et 1/4, quotients littéraux, mise en évidence"];

  /* =================== sci : écriture scientifique (Ma1 ch. 1, théorie 10) =================== */
  const sciT = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = r6(v / 10 ** e); return D(m) + " \\cdot 10^{" + e + "}"; };
  const sciC = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = r6(v / 10 ** e); return String(m).replace(".", ",") + "*10^" + e; };
  const produitSci = () => { for (let t = 0; t < 30; t++) { const a = pk([1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8]), b = pk([2, 3, 4, 5, 6, 8, 1.2]), m = R.nz(-9, 9), n = R.nz(-9, 9), v = a * b * 10 ** (m + n); if (a * b === 10 || Math.abs(m + n) < 2) continue;
      return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + D(a) + " \\cdot 10^{" + m + "}) \\cdot (" + D(b) + " \\cdot 10^{" + n + "})"), v, M(D(a) + " \\cdot " + D(b) + " = " + D(a * b)) + " et " + M("10^{" + m + "} \\cdot 10^{" + n + "} = 10^{" + (m + n) + "}") + " : " + M(D(a * b) + " \\cdot 10^{" + (m + n) + "}" + (a * b >= 10 ? " = " + sciT(v) : "")) + ".",
        { ctx: "produit", canon: sciC(v), guide: [GS("Produit des mantisses " + M(D(a) + " \\cdot " + D(b)) + " ?", a * b, M(D(a * b)) + "."), GS("Exposant de 10 du résultat final (notation scientifique) ?", Math.floor(Math.log10(v) + 1e-9), M(sciT(v)) + "."), GS("Résultat ?", v, M(sciT(v)) + ".")] }); } return null; };
  const quotSci = (hard) => () => { for (let t = 0; t < 40; t++) {
      if (!hard) { const a = pk([3, 4, 6, 8, 9, 12]), b = pk([2, 5, 1.5, 4]), c = pk([2, 3, 4, 6]), m = R.nz(-8, 6), n = R.nz(-5, 9), p = R.nz(-6, 6), v = (a * b / c) * 10 ** (m + n - p); if (!Number.isInteger(a * b / c * 100) || Math.abs(m + n - p) < 2) continue;
        return Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : " + M("\\frac{(" + D(a) + " \\cdot 10^{" + m + "}) \\cdot (" + D(b) + " \\cdot 10^{" + n + "})}{" + c + " \\cdot 10^{" + p + "}}"), v,
          M("\\frac{" + D(a) + " \\cdot " + D(b) + "}{" + c + "} = " + D(a * b / c)) + " et " + M("10^{" + m + " + " + par(n) + " - " + par(p) + "} = 10^{" + (m + n - p) + "}") + " : " + M(sciT(v)) + ".",
          { ctx: "quotient", canon: sciC(v), guide: [GS("Mantisses : " + M("\\frac{" + D(a) + " \\cdot " + D(b) + "}{" + c + "}") + " ?", a * b / c, M(D(a * b / c)) + "."), GS("Exposant de 10 avant de rectifier ?", m + n - p, M(m + n - p) + "."), GS("Exposant final ?", Math.floor(Math.log10(v) + 1e-9), M(sciT(v)) + "."), GS("Résultat ?", v, M(sciT(v)) + ".")] }); }
      const a = pk([2, 3, 4, 5, 6]), m = R.nz(-5, 4), b = pk([2, 3, 4, 5, 6]), n = R.nz(-6, 6), c = pk([2, 3, 4, 8]), p = R.nz(-8, 5), mm = (a * a * b) / c, v = mm * 10 ** (2 * m + n - p); if (!Number.isInteger(mm * 100) || Math.abs(2 * m + n - p) < 2) continue;
      return Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : " + M("\\frac{(" + a + " \\cdot 10^{" + m + "})^{2} \\cdot " + b + " \\cdot 10^{" + n + "}}{" + c + " \\cdot 10^{" + p + "}}"), v,
        M("(" + a + " \\cdot 10^{" + m + "})^{2} = " + a * a + " \\cdot 10^{" + 2 * m + "}") + " ; mantisses " + M("\\frac{" + a * a + " \\cdot " + b + "}{" + c + "} = " + D(mm)) + " ; exposant " + M(2 * m + " + " + par(n) + " - " + par(p) + " = " + (2 * m + n - p)) + " : " + M(D(mm) + " \\cdot 10^{" + (2 * m + n - p) + "} = " + sciT(v)) + ".",
        { ctx: "calc-carre", canon: sciC(v), guide: [GS(M("(" + a + " \\cdot 10^{" + m + "})^{2}") + " : exposant de 10 ?", 2 * m, M(2 * m) + " (on multiplie les exposants)."), GS("Mantisse " + M("\\frac{" + a * a + " \\cdot " + b + "}{" + c + "}") + " ?", mm, M(D(mm)) + "."), GS("Exposant final (notation scientifique) ?", Math.floor(Math.log10(v) + 1e-9), M(sciT(v)) + "."), GS("Résultat ?", v, M(sciT(v)) + ".")],
          traps: [TR(a * b / c * 10 ** (2 * m + n - p), "Le carré porte aussi sur " + a + " : " + M(a + "^2 = " + a * a) + ".")] }); } return null; };
  const FOIS = [["Un globule rouge a un diamètre d'environ", 7e-6, "m", "un virus de la grippe, environ", 1e-7, "m"], ["La masse de la Terre vaut environ", 5.97e24, "kg", "celle de la Lune environ", 7.35e22, "kg"], ["Un cheveu a une épaisseur d'environ", 8e-5, "m", "une bactérie, environ", 2e-6, "m"], ["Le Soleil a un diamètre d'environ", 1.39e9, "m", "la Terre environ", 1.27e7, "m"], ["Un grain de sable fin mesure environ", 2.5e-4, "m", "un grain d'argile environ", 2e-6, "m"], ["La distance Terre–Soleil vaut environ", 1.5e8, "km", "la distance Terre–Lune environ", 3.84e5, "km"]];
  const foisPlus = () => { const [a, x, u, b, y] = pk(FOIS), v = Math.round(x / y);
    return Qv(a + " " + M(sciT(x)) + " " + u + ", " + b + " " + M(sciT(y)) + " " + u + ". Combien de fois plus grand est le premier ? Arrondis à l'unité.", v, M("\\frac{" + sciT(x) + "}{" + sciT(y) + "} \\approx " + v) + " : environ " + M(D(v)) + " fois.",
      { ctx: "fois-plus", round: 1, guide: [GS("Quotient des mantisses ?", r6(x / 10 ** Math.floor(Math.log10(x) + 1e-9) / (y / 10 ** Math.floor(Math.log10(y) + 1e-9))), "On divise les mantisses."), GS("Résultat arrondi à l'unité ?", v, M(v) + ".", 1)], traps: [TR(Math.round(y / x * 1e6) / 1e6, "On divise le PLUS GRAND par le plus petit.")] }); };
  const lumiere = () => { const [nom, d] = pk([["le Soleil", 1.5e8], ["Mars (au plus proche)", 5.4e7], ["Jupiter (au plus proche)", 6.3e8], ["la Lune", 3.84e5], ["Vénus (au plus proche)", 4.2e7]]), c = 3e5, v = d / c, rd = v < 10 ? 0.1 : 1, vv = v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
    return Qv("La lumière parcourt environ " + M("3 \\cdot 10^{5}") + " km par seconde. La distance de la Terre à " + nom + " vaut environ " + M(sciT(d)) + " km. Combien de secondes la lumière met-elle pour parcourir cette distance ? " + (v < 10 ? "Arrondis au dixième." : "Arrondis à l'unité."), vv,
      M("t = \\frac{d}{v} = \\frac{" + sciT(d) + "}{3 \\cdot 10^{5}} \\approx " + D(vv)) + " s.", { ctx: "lumiere", round: rd, guide: [GS("Durée = distance : vitesse, en secondes ?", vv, M(D(vv)) + " s.", rd)], traps: [TR(Math.round(d / 3e8 * 1000) / 1000, "Distance en km et vitesse en km/s : pas de conversion en mètres.")] }); };
  const convVitesse = () => { const [nom, x] = pk([["La lumière se déplace à environ", 3e8], ["Le son se propage dans l'air à environ", 3.4e2], ["La Terre tourne autour du Soleil à environ", 3e4], ["Un signal nerveux se propage à environ", 1.2e2]]), v = x * 3.6;
    return Qv(nom + " " + M(sciT(x)) + " m/s. Exprime cette vitesse en km/h, en notation scientifique.", v, M("1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}") + " : " + M(sciT(x) + " \\cdot 3{,}6 = " + sciT(v)) + " km/h.", { ctx: "conv-vitesse", canon: sciC(v), guide: [GS("Combien de km/h pour 1 m/s ?", 3.6, M("\\frac{3600}{1000} = 3{,}6") + "."), GS("Mantisse du résultat ?", r6(v / 10 ** Math.floor(Math.log10(v) + 1e-9)), M(sciT(v)) + "."), GS("Résultat (km/h) ?", v, M(sciT(v)) + " km/h.")], traps: [TR(x / 3.6, "Des m/s aux km/h, on MULTIPLIE par 3,6.")] }); };
  add("sci", 1, [old("sci", 2, ["renorm"]), old("sci", 2, ["comparer"]), old("sci", 2, ["mg", "um", "nm"]), produitSci]);
  add("sci", 2, [old("sci", 3, ["renorm-petit"]), old("sci", 3, ["somme"]), quotSci(false), old("sci", 3, ["km3", "cm3", "mm2"]), foisPlus]);
  add("sci", 3, [quotSci(true), lumiere, convVitesse, foisPlus]);
  T12.sci = [["Écrire en notation scientifique", ["renorm", "renorm-petit"]], ["Convertir des unités (longueurs, aires, volumes, vitesses)", ["mg", "um", "nm", "km3", "cm3", "mm2", "conv-vitesse"]], ["Calculer sans calculatrice (produit, quotient, somme, carré)", ["produit", "somme", "quotient", "calc-carre"]], ["Comparer, combien de fois plus", ["comparer", "fois-plus"]], ["Problèmes (vitesse de la lumière)", ["lumiere"]]];
  C12L.sci = ["Écrire, comparer, convertir, produit", "Quotients, sommes, volumes, rapports", "Carrés, vitesse de la lumière, km/h"];

  /* =================== racprop : racines carrées et cubiques (Ma1 ch. 1, théorie 12–13 ; E1.3) =================== */
  const devCarre = (hard) => () => { for (let t = 0; t < 40; t++) {
      if (!hard) { const a = ri(2, 6), b = pk([2, 3, 5, 6, 7]), s = pk([1, -1]), p = a * a + b, q = 2 * a * s;
        return Qv("Développe et réduis " + M("(" + a + (s > 0 ? " + " : " - ") + "\\sqrt{" + b + "})^2") + " (valeur exacte).", p + q * Math.sqrt(b), M(a + "^2 " + (s > 0 ? "+" : "-") + " 2 \\cdot " + a + " \\cdot \\sqrt{" + b + "} + (\\sqrt{" + b + "})^2 = " + radT(p, q, b, 1)) + ".",
          { ctx: "dev-carre", radical: true, canon: radC(p, q, b, 1), guide: [GS("Partie sans racine " + M(a + "^2 + (\\sqrt{" + b + "})^2") + " ?", p, M(a * a + " + " + b + " = " + p) + "."), GSR("Résultat ?", p + q * Math.sqrt(b), M(radT(p, q, b, 1)) + ".")],
            traps: [TR(a * a + b, "Identité remarquable : il manque le double produit " + M("2 \\cdot " + a + " \\cdot \\sqrt{" + b + "}") + "."), TR(a * a + q * Math.sqrt(b) + b * b, M("(\\sqrt{" + b + "})^2 = " + b) + ".")] }); }
      const a = ri(2, 4), b = pk([2, 3, 5]), c = ri(1, 3), d = pk([2, 3, 6, 10]), s = pk([1, -1]); if (b === d) continue; const [k, r] = sqf(b * d); if (r === 1) continue; const p = a * a * b + c * c * d, q = 2 * a * c * k * s;
      return Qv("Développe et réduis " + M("(" + a + "\\sqrt{" + b + "}" + (s > 0 ? " + " : " - ") + (c === 1 ? "" : c) + "\\sqrt{" + d + "})^2") + " (valeur exacte, racine simplifiée).", p + q * Math.sqrt(r),
        M("(" + a + "\\sqrt{" + b + "})^2 = " + a * a * b) + ", " + M("(" + (c === 1 ? "" : c) + "\\sqrt{" + d + "})^2 = " + c * c * d) + ", double produit " + M((s > 0 ? "" : "-") + "2 \\cdot " + a + " \\cdot " + c + " \\sqrt{" + b * d + "} = " + rT(q, r)) + " : " + M(radT(p, q, r, 1)) + ".",
        { ctx: "dev-carre2", radical: true, canon: radC(p, q, r, 1), guide: [GS("Somme des deux carrés ?", p, M(a * a * b + " + " + c * c * d + " = " + p) + "."), GSR("Double produit (racine simplifiée) ?", q * Math.sqrt(r), M(rT(q, r)) + "."), GSR("Résultat ?", p + q * Math.sqrt(r), M(radT(p, q, r, 1)) + ".")],
          traps: [TR(p, "Il manque le double produit."), TR(a * a * b + c * c * d + 2 * a * c * Math.sqrt(b * d) * -s, "Attention au signe du double produit.")] }); } return null; };
  const produitSomme = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 5), b = R.nz(-3, 3), c = pk([2, 3, 5, 7]), d = ri(1, 5), e = R.nz(-3, 3); const p = a * d + b * e * c, q = a * e + b * d; if (q === 0 || p === 0 || Math.abs(b) === 1 && Math.abs(e) === 1 && a === d) continue;
      const tx = (x, y) => "(" + x + (y < 0 ? " - " : " + ") + (Math.abs(y) === 1 ? "" : Math.abs(y)) + "\\sqrt{" + c + "})";
      return Qv("Développe et réduis " + M(tx(a, b) + tx(d, e)) + " (valeur exacte).", p + q * Math.sqrt(c), M(a * d + (b * d < 0 ? " - " : " + ") + rT(Math.abs(b * d), c) + (a * e < 0 ? " - " : " + ") + rT(Math.abs(a * e), c) + (b * e * c < 0 ? " - " : " + ") + Math.abs(b * e * c) + " = " + radT(p, q, c, 1)) + ".",
        { ctx: "produit-somme", radical: true, canon: radC(p, q, c, 1), guide: [GS("Produit des deux racines " + M(rT(b, c) + " \\cdot " + rT(e, c)) + " ?", b * e * c, M(b * e * c) + " (car " + M("\\sqrt{" + c + "}^2 = " + c) + ")."), GS("Partie sans racine ?", p, M(a * d + " + " + par(b * e * c) + " = " + p) + "."), GSR("Résultat ?", p + q * Math.sqrt(c), M(radT(p, q, c, 1)) + ".")],
          traps: [TR(a * d + b * e * c, "Il manque les termes avec " + M("\\sqrt{" + c + "}") + "."), TR(a * d + b * e + q * Math.sqrt(c), M("\\sqrt{" + c + "} \\cdot \\sqrt{" + c + "} = " + c) + ".")] }); } return null; };
  const hypExacte = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 4), b = pk([2, 3, 5, 6]), c = ri(1, 4), d = pk([2, 3, 5, 7, 10]); if (b === d) continue; const S = a * a * b + c * c * d, [k, r] = sqf(S); if (k === 1 || r === 1) continue;
      return Qv("Un triangle rectangle a des côtés de l'angle droit de " + M(rT(a, b)) + " cm et " + M(rT(c, d)) + " cm. Calcule l'hypoténuse, en valeur exacte simplifiée.", k * Math.sqrt(r),
        M("h^2 = (" + rT(a, b) + ")^2 + (" + rT(c, d) + ")^2 = " + a * a * b + " + " + c * c * d + " = " + S) + ", " + M("h = \\sqrt{" + S + "} = " + rT(k, r)) + " cm.", { ctx: "hyp-exacte", radical: true, canon: k + "√" + r,
          guide: [GS(M("(" + rT(a, b) + ")^2") + " = ?", a * a * b, M(a * a * b) + "."), GS(M("h^2") + " = ?", S, M(S) + "."), GSR("h (simplifiée) ?", k * Math.sqrt(r), M(rT(k, r)) + " cm.")], traps: [TR(a * Math.sqrt(b) + c * Math.sqrt(d), "On n'additionne pas les longueurs : Pythagore additionne les CARRÉS."), TR(Math.sqrt(a * b + c * d), "Le coefficient devant la racine est aussi élevé au carré.")] }); } return null; };
  const aireConj = () => { for (let t = 0; t < 30; t++) { const a = ri(3, 9), b = pk([2, 3, 5, 6, 7]); if (a * a <= b) continue; const A = a * a - b;
      return Qv("Un rectangle mesure " + M("(" + a + " + \\sqrt{" + b + "})") + " cm sur " + M("(" + a + " - \\sqrt{" + b + "})") + " cm. Calcule son aire exacte (en cm²).", A, M("(" + a + " + \\sqrt{" + b + "})(" + a + " - \\sqrt{" + b + "}) = " + a + "^2 - (\\sqrt{" + b + "})^2 = " + a * a + " - " + b + " = " + A) + " cm².",
        { ctx: "aire-conj", guide: [GS("Identité " + M("(x + y)(x - y) = x^2 - y^2") + " : " + M("(\\sqrt{" + b + "})^2") + " = ?", b, M(b) + "."), GS("Aire ?", A, M(A) + " cm².")], traps: [TR(a * a + b, "C'est une DIFFÉRENCE de carrés."), TR(a * a - b * b, M("(\\sqrt{" + b + "})^2 = " + b) + ", pas " + b * b + ".")] }); } return null; };
  const somme4 = () => { for (let t = 0; t < 40; t++) { const b = pk([2, 3, 5]), ks = [ri(2, 5), ri(2, 5), ri(2, 6), ri(1, 4)], cs = [R.nz(-3, 3), R.nz(-3, 3), R.nz(-2, 2), R.nz(-3, 3)]; const tot = ks.reduce((s, k, i) => s + k * cs[i], 0); if (tot === 0 || Math.abs(tot) === 1 || new Set(ks).size < 4) continue;
      const tx = ks.map((k, i) => (i === 0 ? (cs[i] < 0 ? "-" : "") : cs[i] < 0 ? " - " : " + ") + (Math.abs(cs[i]) === 1 ? "" : Math.abs(cs[i])) + "\\sqrt{" + k * k * b + "}").join("");
      return Qv("Écris " + M(tx) + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", tot * Math.sqrt(b), ks.map((k, i) => M("\\sqrt{" + k * k * b + "} = " + rT(k, b))).join(", ") + " : " + M(ks.map((k, i) => (i ? (cs[i] * k < 0 ? " - " : " + ") : cs[i] * k < 0 ? "-" : "") + Math.abs(cs[i] * k) + "\\sqrt{" + b + "}").join("") + " = " + rT(tot, b)) + ".",
        { ctx: "somme4", radical: true, canon: tot + "√" + b, guide: [GS("Extrais " + M("\\sqrt{" + ks[0] * ks[0] * b + "}") + " = " + M("a\\sqrt{" + b + "}") + " : a ?", ks[0], M(rT(ks[0], b)) + "."), GS("Coefficient total devant " + M("\\sqrt{" + b + "}") + " ?", tot, M(tot) + "."), GSR("Résultat ?", tot * Math.sqrt(b), M(rT(tot, b)) + ".")],
          traps: [TR(cs.reduce((s, c) => s + c, 0) * Math.sqrt(b), "Extrais d'abord chaque racine : les coefficients changent."), TR(Math.sqrt(ks.reduce((s, k, i) => s + cs[i] * k * k * b, 0) > 0 ? ks.reduce((s, k, i) => s + cs[i] * k * k * b, 0) : 2), "On ne peut pas additionner sous la racine.")] }); } return null; };
  add("racprop", 1, [old("racprop", 2, ["simplifier", "extraire-grand"]), old("racprop", 2, ["quotient"]), old("racprop", 3, ["somme"]), old("racprop", 2, ["extraire-cubique", "extraire-cubique-neg"]), old("racprop", 2, ["encadrer-cubique"])]);
  add("racprop", 2, [old("racprop", 3, ["somme-coef"]), old("racprop", 3, ["produit-radicaux", "quotient-radicaux"]), devCarre(false), old("racprop", 3, ["hauteur", "diag-carre"]), old("racprop", 3, ["carree-cubique", "produit-cubique"])]);
  add("racprop", 3, [devCarre(true), produitSomme, hypExacte, aireConj, somme4]);
  T12.racprop = [["Extraire et simplifier une racine, un quotient de racines", ["simplifier", "extraire-grand", "quotient"]], ["Sommes de radicaux", ["somme", "somme-coef", "somme4"]], ["Produits de radicaux, développer (identités, conjugués)", ["produit-radicaux", "quotient-radicaux", "dev-carre", "dev-carre2", "produit-somme", "aire-conj"]], ["Racines cubiques", ["extraire-cubique", "extraire-cubique-neg", "encadrer-cubique", "carree-cubique", "produit-cubique"]], ["Longueurs exactes (Pythagore, figures)", ["hauteur", "diag-carre", "hyp-exacte"]]];
  C12L.racprop = ["Extraire, quotients, sommes simples, racines cubiques", "Sommes avec coefficients, produits, (a + √b)², longueurs", "(a√b ± c√d)², produits de sommes, hypoténuse exacte"];

  /* =================== fracops : fractions, priorités, fractions étagées (Ma1 ch. 1, Souvenirs 3 ; E1.1) =================== */
  const rf = (lo, hi) => { for (;;) { const d = ri(2, hi), n = R.nz(lo, d * 2); const x = F(n, d); if (x[1] > 1) return x; } };
  const etageeSimple = () => { for (let t = 0; t < 30; t++) { const a = F(ri(1, 5), ri(2, 7)), b = F(ri(1, 5), ri(2, 7)); if (a[1] === 1 || b[1] === 1 || fv(a) >= 1) continue; const N = fs([1, 1], a), Dn = fa([1, 1], b), v = fd(N, Dn); if (v[1] === 1 || v[1] > 50) continue;
      return Qv("Calcule et simplifie : " + M("\\dfrac{1 - " + fT(a) + "}{1 + " + fT(b) + "}") + " (fraction irréductible).", fv(v), M("1 - " + fT(a) + " = " + fT(N)) + ", " + M("1 + " + fT(b) + " = " + fT(Dn)) + " : " + M(fT(N) + " : " + fT(Dn) + " = " + fT(N) + " \\cdot " + fT(F(Dn[1], Dn[0])) + " = " + fT(v)) + ".",
        { ctx: "etagee-simple", canon: fC(v), guide: [GS("Numérateur " + M("1 - " + fT(a)) + " ?", fv(N), M(fT(N)) + "."), GS("Dénominateur " + M("1 + " + fT(b)) + " ?", fv(Dn), M(fT(Dn)) + "."), GS("Quotient ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fm(N, Dn)), "Diviser par une fraction : multiplier par son INVERSE.")] }); } return null; };
  const e11 = () => { for (let t = 0; t < 40; t++) { const a = rf(1, 6), b = rf(1, 6), c = F(ri(1, 5), pk([2, 3, 4, 5, 6, 8])); if (c[1] === 1) continue; const P = fs(a, b), Q = fa([1, 1], c); if (P[0] === 0 || fv(P) > 0 && R.rand() < 0.6) continue; const v = fd(P, Q); if (v[1] > 40 || Math.abs(v[0]) > 40) continue;
      return Qv("Calcule sans calculatrice et donne une fraction irréductible : " + M("\\left(" + fT(a) + " - " + fP(b) + "\\right) : \\left(1 + " + fT(c) + "\\right)"), fv(v),
        M(fT(a) + " - " + fP(b) + " = " + fT(P)) + " ; " + M("1 + " + fT(c) + " = " + fT(Q)) + " ; " + M(fP(P) + " : " + fT(Q) + " = " + fP(P) + " \\cdot " + fT(F(Q[1], Q[0])) + " = " + fT(v)) + ".",
        { ctx: "quotient-parentheses", canon: fC(v), guide: [GS("Première parenthèse ?", fv(P), M(fT(P)) + "."), GS("Deuxième parenthèse ?", fv(Q), M(fT(Q)) + "."), GS("Quotient ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fm(P, Q)), "Diviser par " + M(fT(Q)) + " : multiplier par " + M(fT(F(Q[1], Q[0]))) + "."), TR(fv(fd(fa(a, b), Q)), "Attention au signe : " + M("- " + fP(b)) + ".")] }); } return null; };
  const puissFrac = (hard) => () => { for (let t = 0; t < 40; t++) { const x = F(R.nz(-4, 4), ri(2, 5)), y = F(ri(1, 4), ri(2, 5)), z = F(ri(1, 9), ri(2, 9)); if (x[1] === 1 || y[1] === 1 || z[1] === 1 || Math.abs(x[0]) === x[1]) continue;
      const e = hard ? -2 : pk([-1, -2]), A = fp(x, e), B = fm(fp(y, 2), z), v = hard ? fd(fs(A, B), fa([1, 1], F(1, ri(2, 5)))) : fs(A, B); if (Math.abs(v[0]) > 99 || v[1] > 60 || v[0] === 0) continue;
      if (!hard) return Qv("Calcule et donne une fraction irréductible : " + M("\\left(" + fT(x) + "\\right)^{" + e + "} - \\left(" + fT(y) + "\\right)^{2} \\cdot " + fT(z)), fv(v),
        M("\\left(" + fT(x) + "\\right)^{" + e + "} = " + fT(A)) + " (inverse" + (e === -2 ? " au carré" : "") + ") ; " + M("\\left(" + fT(y) + "\\right)^{2} \\cdot " + fT(z) + " = " + fT(B)) + " ; " + M(fT(A) + " - " + fP(B) + " = " + fT(v)) + ".",
        { ctx: "puiss-frac", canon: fC(v), guide: [GS(M("\\left(" + fT(x) + "\\right)^{" + e + "}") + " = ?", fv(A), M(fT(A)) + "."), GS("Produit ?", fv(B), M(fT(B)) + "."), GS("Différence ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fs(fp(x, -e), B)), "Exposant négatif : on prend l'INVERSE de la fraction."), TR(fv(fs(fm(x, F(e, 1)), B)), "Une puissance n'est pas un produit par l'exposant.")] });
      const dd = fa([1, 1], F(1, 3)), vv = fd(fs(A, B), dd); if (Math.abs(vv[0]) > 99 || vv[1] > 60) continue;
      return Qv("Calcule et donne une fraction irréductible : " + M("\\left[\\left(" + fT(x) + "\\right)^{-2} - \\left(" + fT(y) + "\\right)^{2} \\cdot " + fT(z) + "\\right] : \\left(1 + \\frac{1}{3}\\right)"), fv(vv),
        M("\\left(" + fT(x) + "\\right)^{-2} = " + fT(A)) + " ; " + M("\\left(" + fT(y) + "\\right)^{2} \\cdot " + fT(z) + " = " + fT(B)) + " ; crochet " + M("= " + fT(fs(A, B))) + " ; " + M(fP(fs(A, B)) + " : \\frac{4}{3} = " + fT(vv)) + ".",
        { ctx: "puiss-frac3", canon: fC(vv), guide: [GS(M("\\left(" + fT(x) + "\\right)^{-2}") + " = ?", fv(A), M(fT(A)) + "."), GS("Crochet ?", fv(fs(A, B)), M(fT(fs(A, B))) + "."), GS("Résultat ?", fv(vv), M(fT(vv)) + ".")], traps: [TR(fv(fd(fs(fp(x, 2), B), dd)), "Exposant −2 : l'INVERSE au carré."), TR(fv(fm(fs(A, B), dd)), "Diviser par 4/3 : multiplier par 3/4.")] }); } return null; };
  const etageeDouble = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 5), b = ri(2, 6), c = ri(1, 4); const in1 = fa([1, 1], F(1, b)), in2 = fs([a, 1], fd([1, 1], in1)), v = fd([c, 1], in2); if (in2[0] === 0 || v[1] === 1 || v[1] > 60 || Math.abs(v[0]) > 99) continue;
      return Qv("Calcule et donne une fraction irréductible : " + M("\\dfrac{" + c + "}{" + a + " - \\dfrac{1}{1 + \\frac{1}{" + b + "}}}"), fv(v),
        M("1 + \\frac{1}{" + b + "} = " + fT(in1)) + " ; " + M("\\frac{1}{" + fT(in1) + "} = " + fT(F(in1[1], in1[0]))) + " ; " + M(a + " - " + fT(F(in1[1], in1[0])) + " = " + fT(in2)) + " ; " + M(c + " : " + fP(in2) + " = " + fT(v)) + ".",
        { ctx: "etagee-double", canon: fC(v), guide: [GS("Étage le plus bas " + M("1 + \\frac{1}{" + b + "}") + " ?", fv(in1), M(fT(in1)) + "."), GS("Son inverse ?", in1[1] / in1[0], M(fT(F(in1[1], in1[0]))) + "."), GS("Dénominateur " + M(a + " - \\ldots") + " ?", fv(in2), M(fT(in2)) + "."), GS("Résultat ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fd([c, 1], fs([a, 1], in1))), "Il faut l'INVERSE de " + M(fT(in1)) + ".")] }); } return null; };
  const longue = () => { for (let t = 0; t < 40; t++) { const x = F(-ri(1, 4), ri(2, 5)), y = F(ri(1, 7), ri(2, 8)), u = F(ri(1, 4), ri(2, 5)), w = F(ri(1, 5), ri(2, 6)); if ([x, y, u, w].some((f) => f[1] === 1)) continue;
      const A = fs(fp(x, 2), y), Bq = fs([1, 1], fm(u, w)); if (A[0] === 0 || Bq[0] === 0) continue; const v = fd(A, Bq); if (v[1] > 60 || Math.abs(v[0]) > 99 || v[1] === 1) continue;
      return Qv("Calcule sans calculatrice et donne une fraction irréductible : " + M("\\left[\\left(" + fT(x) + "\\right)^{2} - " + fT(y) + "\\right] : \\left(1 - " + fT(u) + " \\cdot " + fT(w) + "\\right)"), fv(v),
        M("\\left(" + fT(x) + "\\right)^{2} = " + fT(fp(x, 2))) + " ; crochet " + M("= " + fT(A)) + " ; parenthèse " + M("1 - " + fT(fm(u, w)) + " = " + fT(Bq)) + " ; " + M(fP(A) + " : " + fP(Bq) + " = " + fT(v)) + ".",
        { ctx: "longue", canon: fC(v), guide: [GS("Crochet ?", fv(A), M(fT(fp(x, 2)) + " - " + fT(y) + " = " + fT(A)) + "."), GS("Parenthèse (priorité : le produit d'abord) ?", fv(Bq), M(fT(Bq)) + "."), GS("Quotient ?", fv(v), M(fT(v)) + ".")], traps: [TR(fv(fd(fs(fm(x, [-1, 1]), y), Bq)), M("\\left(" + fT(x) + "\\right)^{2}") + " est positif."), TR(fv(fd(A, fm(fs([1, 1], u), w))), "Priorité : la multiplication avant la soustraction.")] }); } return null; };
  const heritage = () => { for (let t = 0; t < 40; t++) { const a = F(1, ri(3, 5)), b = F(ri(1, 2), ri(3, 5)); if (b[1] === 1 || fv(b) >= 1) continue; const rest = fm(fs([1, 1], a), fs([1, 1], b)), X = ri(4, 30) * 1000; const T = X / fv(rest); if (!Number.isInteger(T) || T > 300000) continue;
      return Qv("Un héritage est partagé entre trois personnes. La première reçoit " + M(fT(a)) + " de l'héritage, la deuxième " + M(fT(b)) + " de ce qui reste, la troisième le reste, soit " + M(D(X)) + " CHF. Quel est le montant de l'héritage (en CHF) ?", T,
        "Après la première : " + M("1 - " + fT(a) + " = " + fT(fs([1, 1], a))) + " ; la troisième reçoit " + M(fT(fs([1, 1], b)) + " \\cdot " + fT(fs([1, 1], a)) + " = " + fT(rest)) + " de l'héritage. Héritage : " + M(D(X) + " : " + fT(rest) + " = " + D(T)) + " CHF.",
        { ctx: "heritage", guide: [GS("Fraction de l'héritage qui reste après la première ?", fv(fs([1, 1], a)), M(fT(fs([1, 1], a))) + "."), GS("Fraction de l'héritage reçue par la troisième ?", fv(rest), M(fT(rest)) + "."), GS("Héritage (CHF) ?", T, M(D(T)) + " CHF.")], traps: [TR(Math.round(X / fv(fs(fs([1, 1], a), b))), "La deuxième reçoit " + fT(b) + " du RESTE, pas de l'héritage.")] }); } return null; };
  add("fracops", 1, [old("fracops", 2, ["priorite"]), old("fracops", 2, ["parenthese"]), old("fracops", 3, ["carre"]), etageeSimple]);
  add("fracops", 2, [e11, old("fracops", 3, ["fraction-etagee"]), puissFrac(false), old("fracops", 3, ["reservoir"]), old("fracops", 2, ["div-entier"])]);
  add("fracops", 3, [longue, etageeDouble, puissFrac(true), heritage]);
  T12.fracops = [["Priorités et parenthèses avec des fractions", ["priorite", "parenthese", "div-entier", "quotient-parentheses", "longue"]], ["Fractions étagées", ["etagee-simple", "fraction-etagee", "etagee-double"]], ["Puissances de fractions (exposants négatifs)", ["carre", "puiss-frac", "puiss-frac3"]], ["Problèmes (fraction d'un reste)", ["reservoir", "heritage"]]];
  C12L.fracops = ["Priorités, parenthèses, carrés, fraction étagée simple", "Quotients de parenthèses, exposants négatifs, problèmes", "Longs calculs, fractions à deux étages, héritage"];

  /* =================== ratden : rendre rationnel le dénominateur (Ma1 ch. 1, Activité 9.5 ; E1.4) =================== */
  const coefDen = (ctx) => () => { for (let t = 0; t < 30; t++) { const b = ri(2, 6), c = pk([2, 3, 5, 6, 7]), a = ri(2, 30); const g = g2(a, b * c); if (g === a || a % c === 0 && a / c % b === 0) continue; const p = a / g, d = b * c / g;
      const tx = (d === 1 ? rT(p, c) : "\\frac{" + rT(p, c) + "}{" + d + "}"), val = a / (b * Math.sqrt(c));
      if (ctx === "coef-den") return Qv("Rends rationnel le dénominateur : " + M("\\frac{" + a + "}{" + b + "\\sqrt{" + c + "}}") + " (valeur exacte simplifiée).", val, M("\\frac{" + a + "}{" + b + "\\sqrt{" + c + "}} \\cdot \\frac{\\sqrt{" + c + "}}{\\sqrt{" + c + "}} = \\frac{" + a + "\\sqrt{" + c + "}}{" + b * c + "} = " + tx) + ".",
        { ctx, radical: true, canon: (d === 1 ? p + "√" + c : p + "√" + c + "/" + d), guide: [GS("Dénominateur après multiplication par " + M("\\sqrt{" + c + "}") + " ?", b * c, M(b + " \\cdot " + c + " = " + b * c) + "."), GSR("Résultat simplifié ?", val, M(tx) + ".")], traps: [TR(a * Math.sqrt(c) / b, M("\\sqrt{" + c + "} \\cdot \\sqrt{" + c + "} = " + c) + " : le dénominateur devient " + b * c + ".")] });
      const A = a * pk([2, 3]); const g3 = g2(A, b * c), p3 = A / g3, d3 = b * c / g3, val3 = A / (b * Math.sqrt(c)), tx3 = d3 === 1 ? rT(p3, c) : "\\frac{" + rT(p3, c) + "}{" + d3 + "}";
      return Qv("Un rectangle a une aire de " + M(A) + " cm² et une longueur de " + M(b + "\\sqrt{" + c + "}") + " cm. Calcule sa largeur, en valeur exacte, sans racine au dénominateur.", val3, M("\\ell = \\frac{" + A + "}{" + b + "\\sqrt{" + c + "}} = \\frac{" + A + "\\sqrt{" + c + "}}{" + b * c + "} = " + tx3) + " cm.",
        { ctx, radical: true, canon: (d3 === 1 ? p3 + "√" + c : p3 + "√" + c + "/" + d3), guide: [GS("Largeur = aire : longueur ; dénominateur après multiplication par " + M("\\sqrt{" + c + "}") + " ?", b * c, M(b * c) + "."), GSR("Largeur ?", val3, M(tx3) + " cm.")], traps: [TR(A * b * Math.sqrt(c), "Largeur = aire DIVISÉE par la longueur.")] }); } return null; };
  const conjSimple = () => { for (let t = 0; t < 30; t++) { const b = ri(1, 4), a = b * b + 1, s = pk([1, -1]); const val = 1 / (Math.sqrt(a) - s * b), res = Math.sqrt(a) + s * b;
      return Qv("Rends rationnel le dénominateur de " + M("\\frac{1}{\\sqrt{" + a + "} " + (s > 0 ? "-" : "+") + " " + b + "}") + " (valeur exacte).", val, "On multiplie par le conjugué " + M("\\sqrt{" + a + "} " + (s > 0 ? "+" : "-") + " " + b) + " : dénominateur " + M("(\\sqrt{" + a + "})^2 - " + b + "^2 = " + a + " - " + b * b + " = 1") + ", donc " + M("\\sqrt{" + a + "} " + (s > 0 ? "+" : "-") + " " + b) + ".",
        { ctx: "conj-simple", radical: true, canon: "√" + a + (s > 0 ? "+" : "-") + b, guide: [GS("Dénominateur après multiplication par le conjugué ?", 1, M(a + " - " + b * b + " = 1") + "."), GSR("Résultat ?", res, M("\\sqrt{" + a + "} " + (s > 0 ? "+" : "-") + " " + b) + ".")], traps: [TR(Math.sqrt(a) - s * b, "On multiplie par le CONJUGUÉ : le signe change.")] }); } return null; };
  const conjCoef = () => { for (let t = 0; t < 40; t++) { const a = ri(2, 6), b = pk([2, 3, 5, 6, 7, 10, 11]), d = a * a - b; if (d === 0 || Math.abs(d) > 12) continue; const k = Math.abs(d) * ri(1, 3), s = pk([1, -1]); const val = k / (a - s * Math.sqrt(b)), p = k * a, q = k * s;
      return Qv("Rends rationnel le dénominateur et simplifie : " + M("\\frac{" + k + "}{" + a + (s > 0 ? " - " : " + ") + "\\sqrt{" + b + "}}") + " (valeur exacte).", val,
        "Conjugué " + M(a + (s > 0 ? " + " : " - ") + "\\sqrt{" + b + "}") + " : " + M("\\frac{" + k + "(" + a + (s > 0 ? " + " : " - ") + "\\sqrt{" + b + "})}{" + a * a + " - " + b + "} = \\frac{" + k + "(" + a + (s > 0 ? " + " : " - ") + "\\sqrt{" + b + "})}{" + d + "} = " + radT(p, q, b, d)) + ".",
        { ctx: "conj-coef", radical: true, canon: radC(p, q, b, d), guide: [GS("Dénominateur " + M("(" + a + ")^2 - (\\sqrt{" + b + "})^2") + " ?", d, M(a * a + " - " + b + " = " + d) + "."), GSR("Résultat simplifié ?", val, M(radT(p, q, b, d)) + ".")], traps: [TR(k * (a + s * Math.sqrt(b)) / (a * a + b), M("(x - y)(x + y) = x^2 - y^2") + " : on SOUSTRAIT."), TR(k * (a - s * Math.sqrt(b)) / d, "On multiplie par le CONJUGUÉ (signe opposé).")] }); } return null; };
  const inverseSommeRad = () => { for (let t = 0; t < 30; t++) { const a = pk([3, 5, 6, 7, 10, 11]), b = pk([2, 3, 5, 6]); if (a <= b) continue; const d = a - b, val = 1 / (Math.sqrt(a) + Math.sqrt(b)) + 1 / (Math.sqrt(a) - Math.sqrt(b));
      return Qv("Calcule et simplifie " + M("\\frac{1}{\\sqrt{" + a + "} + \\sqrt{" + b + "}} + \\frac{1}{\\sqrt{" + a + "} - \\sqrt{" + b + "}}") + " (valeur exacte, sans racine au dénominateur).", val,
        "Dénominateur commun " + M("(\\sqrt{" + a + "})^2 - (\\sqrt{" + b + "})^2 = " + d) + " ; numérateur " + M("(\\sqrt{" + a + "} - \\sqrt{" + b + "}) + (\\sqrt{" + a + "} + \\sqrt{" + b + "}) = 2\\sqrt{" + a + "}") + " : " + M(radT(0, 2, a, d)) + ".",
        { ctx: "inverse-somme-rad", radical: true, canon: radC(0, 2, a, d), guide: [GS("Dénominateur commun ?", d, M(a + " - " + b + " = " + d) + "."), GSR("Numérateur ?", 2 * Math.sqrt(a), M("2\\sqrt{" + a + "}") + " (les " + M("\\sqrt{" + b + "}") + " s'annulent)."), GSR("Résultat ?", val, M(radT(0, 2, a, d)) + ".")], traps: [TR(2 * Math.sqrt(b) / d, "Ce sont les " + M("\\sqrt{" + b + "}") + " qui s'annulent.")] }); } return null; };
  const conjRacines = () => { for (let t = 0; t < 30; t++) { const a = pk([3, 5, 6, 7, 10]), b = pk([2, 3, 5]); if (a <= b) continue; const [k, r] = sqf(a * b); if (r === 1) continue; const d = a - b, val = (Math.sqrt(a) + Math.sqrt(b)) / (Math.sqrt(a) - Math.sqrt(b)), p = a + b, q = 2 * k;
      return Qv("Rends rationnel le dénominateur de " + M("\\frac{\\sqrt{" + a + "} + \\sqrt{" + b + "}}{\\sqrt{" + a + "} - \\sqrt{" + b + "}}") + " et simplifie (valeur exacte).", val,
        "On multiplie par " + M("\\sqrt{" + a + "} + \\sqrt{" + b + "}") + " : numérateur " + M("(\\sqrt{" + a + "} + \\sqrt{" + b + "})^2 = " + a + " + " + b + " + 2\\sqrt{" + a * b + "} = " + radT(p, q, r, 1)) + ", dénominateur " + M(a + " - " + b + " = " + d) + " : " + M(radT(p, q, r, d)) + ".",
        { ctx: "conj-racines", radical: true, canon: radC(p, q, r, d), guide: [GS("Dénominateur ?", d, M(d) + "."), GSR("Numérateur développé ?", p + q * Math.sqrt(r), M(radT(p, q, r, 1)) + "."), GSR("Résultat ?", val, M(radT(p, q, r, d)) + ".")], traps: [TR((a + b) / d, "Le carré d'une somme a un double produit " + M("2\\sqrt{" + a * b + "}") + ".")] }); } return null; };
  add("ratden", 1, [old("ratden", 1, ["simple", "fraction"]), coefDen("coef-den"), old("ratden", 1, ["carre"]), conjSimple]);
  add("ratden", 2, [old("ratden", 2, ["rectangle"]), old("ratden", 2, ["conjugue"]), conjCoef, old("ratden", 2, ["somme"])]);
  add("ratden", 3, [old("ratden", 3, ["simplifier"]), old("ratden", 3, ["somme-conj"]), inverseSommeRad, conjRacines, coefDen("largeur-exacte")]);
  T12.ratden = [["Dénominateur a√b (multiplier par √b)", ["simple", "fraction", "coef-den", "rectangle", "largeur-exacte"]], ["Dénominateur a ± √b (multiplier par le conjugué)", ["conj-simple", "conjugue", "conj-coef", "conj-racines", "somme-conj"]], ["Calculer avec des quotients de radicaux (carrés, sommes)", ["carre", "somme", "simplifier", "inverse-somme-rad"]]];
  C12L.ratden = ["Dénominateur √m ou a√m, conjugué simple", "Conjugué avec coefficient, longueurs, sommes", "Sommes de conjugués, (√a + √b)/(√a − √b), largeur exacte"];

  /* ---------- registres : niveaux de 1re (VARX), TECH et COMPS de 1re (accesseurs), notions sans montée de niveau ---------- */
  globalThis.NO12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => NO12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  /* accesseur : le profil de 1re lit ses techniques ; les autres classes lisent la valeur précédente, y compris l'accesseur d'une
     autre classe déjà posé (11e : NO11 pour rel, puiss, sci, racprop, fracops), délégué tel quel */
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C12L[id]); }
})();
/* 02.12 (/contenu, 1re Collège « prête pour le test ») : 2. Ensembles et 3. Argumenter. Ensembles (Ma1 ch. 2 ; E2.1–E2.3) :
   différence A \ B d'intervalles, ensembles de nombres ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (classer, rationnel ou non), diagrammes de Venn
   (dénombrer, |A ∪ B| = |A| + |B| − |A ∩ B|) ajoutés aux formes du 24.11, réparties par difficulté. Argumenter (Ma1 ch. 3,
   cours 1MA2 ch. 6) : formes du 24.11 réparties par technique (TECH de 1re) ; demoalg ne monte plus de niveau en 1re (le
   niveau 1 tirait le 2, le 2 le 3 : niveaux 2 et 3 identiques) : 1 = preuves par mise en évidence et identités, 2 = critères,
   programmes, diviseur toujours présent, 3 = absurde, critère par 7, programmes de calcul. */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const inf = (v) => (v === Infinity ? "+\\infty" : v === -Infinity ? "-\\infty" : String(v));
  const IT = (ivs) => ivs.map(([a, ac, b, bc]) => (ac ? "[" : "]") + inf(a) + " \\,;\\, " + inf(b) + (bc ? "]" : "[")).join(" \\cup ");
  const TR = (v, m) => ({ v, m });
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx, co: [12] }; if (o.shownOk) x.shownOk = true; return x; };
  const QS = (q, ivs, sol, o = {}) => ({ q, spec: solsetSpec(ivs), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: SolSet.show(ivs, false) });
  const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
  const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };

  /* ---------- ensembles ---------- */
  const difference = () => { for (let t = 0; t < 30; t++) { const a = ri(-9, -2), b = a + ri(5, 10), c = a + ri(1, 4), d = c + ri(1, 3), ac = R.rand() < 0.5, bc = R.rand() < 0.5, cc = R.rand() < 0.5, dc = R.rand() < 0.5; if (d >= b) continue;
      const A = [a, ac, b, bc], B = [c, cc, d, dc], res = [[a, ac, c, !cc], [d, !dc, b, bc]];
      return QS("On donne " + M("A = " + IT([A])) + " et " + M("B = " + IT([B])) + ". Écris " + M("A \\setminus B") + " (les éléments de " + M("A") + " qui ne sont pas dans " + M("B") + ") à l'aide d'intervalles.", res,
        "On enlève " + M("B") + " du milieu de " + M("A") + " : il reste deux morceaux, " + M(IT(res)) + " ; les bornes de " + M("B") + " changent de crochet.",
        { ctx: "difference", guide: [GSS("Morceau de gauche ?", [res[0]], M(IT([res[0]])) + "."), GSS("Réponse (les deux morceaux, avec ∪) ?", res, M(IT(res)) + ".")], traps: [TS([B], "Ça, c'est " + M("B") + " (ou " + M("A \\cap B") + ") : on veut ce qui RESTE de " + M("A") + "."), TS([[a, ac, c, cc], [d, dc, b, bc]], "Les bornes de " + M("B") + " appartiennent à " + M("B") + " : elles sont retirées de " + M("A") + " (crochet tourné vers l'extérieur) si " + M("B") + " les contient.")] }); } return null; };
  const NOMBRES = [["-3", "Z"], ["0{,}5", "Q"], ["\\sqrt{16}", "N"], ["\\frac{2}{3}", "Q"], ["\\sqrt{2}", "R"], ["\\pi", "R"], ["-\\frac{12}{4}", "Z"], ["0{,}\\overline{3}", "Q"], ["\\sqrt{7}", "R"], ["-\\sqrt{9}", "Z"], ["\\frac{22}{7}", "Q"], ["1{,}414", "Q"], ["\\sqrt{0{,}25}", "Q"], ["\\frac{\\sqrt{8}}{\\sqrt{2}}", "N"], ["2\\pi", "R"], ["-0{,}\\overline{12}", "Q"], ["\\sqrt{50}", "R"], ["\\frac{18}{6}", "N"], ["1 + \\sqrt{3}", "R"], ["-\\frac{7}{2}", "Q"]];
  const RANG = { N: 0, Z: 1, Q: 2, R: 3 }, NOMSET = { N: "\\mathbb{N}", Z: "\\mathbb{Z}", Q: "\\mathbb{Q}" };
  const classer = (lv) => () => { const L = sh(NOMBRES).slice(0, lv === 1 ? 5 : 6), set = lv === 1 ? pk(["N", "Z"]) : pk(["Q", "Z"]), ins = L.filter((x) => RANG[x[1]] <= RANG[set]), irr = L.filter((x) => x[1] === "R");
    const ask = lv === 1 ? "appartiennent à " + M(NOMSET[set]) : pk([0, 1]) ? "appartiennent à " + M(NOMSET[set]) : "sont irrationnels (dans " + M("\\mathbb{R} \\setminus \\mathbb{Q}") + ")", irrQ = /irrationnels/.test(ask), v = irrQ ? irr.length : ins.length;
    if (v < 1 || v === L.length) return null;
    return Qv("Parmi les nombres " + L.map((x) => M(x[0])).join(" ; ") + ", combien " + ask + " ?", v, (irrQ ? "Irrationnels : " + (irr.map((x) => M(x[0])).join(", ") || "aucun") : "Dans " + M(NOMSET[set]) + " : " + ins.map((x) => M(x[0])).join(", ")) + ", soit " + M(v) + " nombre" + (v > 1 ? "s" : "") + ". Simplifie d'abord (" + M("\\sqrt{16} = 4") + ", " + M("-\\frac{12}{4} = -3") + "…) ; un nombre périodique est rationnel ; " + M("\\sqrt{2}") + ", " + M("\\pi") + " ne le sont pas.",
      { ctx: lv === 1 ? "classer" : "classer2", shownOk: true, guide: [Qv("Combien ?", v, M(v) + ".")].map((g) => ({ ask: "Combien ?", spec: g.spec, sol: g.sol })),
        traps: [TR(irrQ ? irr.length + L.filter((x) => /overline/.test(x[0])).length : L.filter((x) => RANG[x[1]] <= RANG[set] && !/sqrt|frac/.test(x[0])).length, irrQ ? "Un nombre périodique est rationnel (c'est une fraction)." : "Simplifie d'abord : " + M("\\sqrt{16}") + " ou " + M("\\frac{18}{6}") + " sont des entiers.")] }); };
  const VENN = [[20, 30, (n) => "Dans une classe de " + n + " élèves", "font du football", "font du ski", "font les deux", "ne font ni l'un ni l'autre", "ne font ni football ni ski"],
    [30, 80, (n) => "Un club de musique compte " + n + " membres", "jouent du piano", "chantent dans le chœur", "font les deux", "ne font ni l'un ni l'autre", "ne font ni piano ni chant"],
    [80, 200, (n) => "On a interrogé " + n + " personnes", "parlent anglais", "parlent allemand", "parlent les deux langues", "ne parlent aucune des deux", "ne parlent ni anglais ni allemand"],
    [120, 400, (n) => "Dans un collège de " + n + " élèves", "ont un vélo", "ont une trottinette", "ont les deux", "n'ont ni l'un ni l'autre", "n'ont ni vélo ni trottinette"]];
  const venn = (lv) => () => { for (let t = 0; t < 40; t++) { const [lo, hi, intro, A, B, both, none2, none3] = pk(VENN);
      const n = ri(lo, hi), a = ri(Math.ceil(n / 4), Math.floor(n * 0.7)), b = ri(Math.ceil(n / 5), Math.floor(n * 0.6)), x = ri(2, Math.min(a, b) - 2), none = n - (a + b - x); if (none < 1 || x >= Math.min(a, b) || a === b) continue;
      if (lv === 2) return Qv(intro(n) + " : " + a + " " + A + ", " + b + " " + B + " et " + x + " " + both + ". Combien " + none2 + " ?", none,
        "Au moins l'un des deux : " + M(a + " + " + b + " - " + x + " = " + (a + b - x)) + " (les " + x + " sont comptés deux fois dans " + M(a + " + " + b) + ") ; " + M(n + " - " + (a + b - x) + " = " + none) + ".",
        { ctx: "venn", guide: [GS("Combien seulement dans le premier groupe ?", a - x, M(a + " - " + x + " = " + (a - x)) + "."), GS("Combien dans au moins un des deux groupes ?", a + b - x, M((a - x) + " + " + b + " = " + (a + b - x)) + "."), GS("Ni l'un ni l'autre ?", none, M(none) + ".")],
          traps: [TR(n - a - b, "Les " + x + " qui sont dans les deux groupes ont été retirés deux fois."), TR(n - a - b - x, "On AJOUTE l'intersection, comptée deux fois dans " + a + " + " + b + ".")] });
      return Qv(intro(n) + " : " + a + " " + A + ", " + b + " " + B + " et " + none + " " + none3 + ". Combien " + both + " ?", x,
        "Au moins l'un des deux : " + M(n + " - " + none + " = " + (n - none)) + " ; " + M("|A \\cup B| = |A| + |B| - |A \\cap B|") + " donne " + M("|A \\cap B| = " + a + " + " + b + " - " + (n - none) + " = " + x) + ".",
        { ctx: "venn-deux", guide: [GS("Combien dans au moins un des deux groupes ?", n - none, M(n + " - " + none + " = " + (n - none)) + "."), GS("Dans les deux ?", x, M(a + " + " + b + " - " + (n - none) + " = " + x) + ".")],
          traps: [TR(a + b - n, "Il faut d'abord retirer ceux qui ne sont dans aucun groupe."), TR(n - none - a, "On cherche l'intersection : " + M("|A| + |B| - |A \\cup B|") + ".")] }); } return null; };
  add("ensembles", 1, [old("ensembles", 1, ["ecrire-int"]), old("ensembles", 1, ["compte-ferme", "compte-ouvert"]), old("ensembles", 1, ["plus-grand-entier", "plus-petit-entier"]), old("ensembles", 2, ["inter"]), classer(1)]);
  add("ensembles", 2, [old("ensembles", 2, ["union", "complement"]), old("ensembles", 2, ["inter-compte"]), difference, classer(2), venn(2), old("ensembles", 3, ["double-ineq"])]);
  add("ensembles", 3, [old("ensembles", 3, ["distance"]), old("ensembles", 3, ["double-ineq"]), old("ensembles", 3, ["inter-infini"]), venn(3)]);
  T12.ensembles = [["Intervalles : écrire, lire, compter les entiers", ["ecrire-int", "compte-ferme", "compte-ouvert", "plus-grand-entier", "plus-petit-entier"]], ["Intersection, réunion, différence, complémentaire", ["inter", "inter-compte", "union", "complement", "difference", "inter-infini"]], ["Inégalités et distance → intervalle", ["double-ineq", "distance"]], ["Ensembles de nombres ℕ, ℤ, ℚ, ℝ", ["classer", "classer2"]], ["Diagrammes de Venn (dénombrer)", ["venn", "venn-deux"]]];
  C12L.ensembles = ["Intervalles, intersection, ℕ et ℤ", "Réunion, différence A \\ B, ℚ et irrationnels, Venn", "Distance, inégalités doubles, intersection de Venn"];

  /* ---------- argumenter : niveaux de demoalg en 1re, TECH de tradalg, contrex, implication ---------- */
  add("demoalg", 1, [old("demoalg", 2, ["impairs-somme", "impairs-trois", "carres-ecart", "diff-carres-a"]), old("demoalg", 2, ["carre-b", "carre-exemple"]), old("demoalg", 2, ["divbank-*"])]);
  add("demoalg", 2, [old("demoalg", 3, ["critere-11"]), old("demoalg", 3, ["carre-produit", "prog-constant"]), old("demoalg", 3, ["critere-9"]), old("demoalg", 2, ["divbank-*"])]);
  add("demoalg", 3, [old("demoalg", 3, ["absurde-*"]), old("demoalg", 3, ["critere-7"]), old("demoalg", 3, ["prog-carres"]), old("demoalg", 2, ["divbank-*"])]);
  T12.demoalg = [["Démontrer une divisibilité en mettant en évidence", ["impairs-somme", "impairs-trois", "carres-ecart", "diff-carres-a", "critere-11"]], ["Démontrer avec une identité (carré, programme de calcul)", ["carre-b", "carre-exemple", "carre-produit", "prog-carres", "prog-constant"]], ["Trouver et démontrer un diviseur toujours présent", ["divbank-*"]], ["Démontrer un critère de divisibilité, raisonner par l'absurde", ["critere-7", "critere-9", "absurde-*"]]];
  C12L.demoalg = ["Mise en évidence, identités, diviseur toujours présent", "Critères par 9 et 11, programmes de calcul", "Irrationalité par l'absurde, critère par 7"];
  /* tradalg et contrex : formes du 24.11 réparties pour que chaque niveau mélange au moins 3 techniques (une forme du niveau
     voisin de même difficulté : nombres renversés au niveau 2, « combien de contre-exemples de 1 à 9 » au niveau 1, « plus petit
     premier p » au niveau 3) ; implication : techniques seulement (niveaux du 24.11 inchangés). */
  const TA = ["consecutifs-petit", "consecutifs-grand", "consecutifs-milieu", "carre-impair", "double-impair", "pair-impair", "produit-pairs", "impairs-consecutifs", "carre-pair"];
  add("tradalg", 1, [old("tradalg", 1, TA), old("tradalg", 1, ["reste"]), old("tradalg", 1, ["unites"])]);
  add("tradalg", 2, [old("tradalg", 2, ["moyenne-consecutifs", "multiples-consecutifs"]), old("tradalg", 2, ["diff-carres"]), old("tradalg", 2, ["reste-double"]), old("tradalg", 3, ["diff-renverse2", "somme-renverse"])]);
  add("tradalg", 3, [old("tradalg", 3, ["quotient-reste-max", "quotient-reste-nb"]), old("tradalg", 3, ["diff-renverse2", "diff-renverse3", "somme-renverse"]), old("tradalg", 3, ["impairs-somme", "trois-chiffres"])]);
  add("contrex", 1, [old("contrex", 1, ["premier-*", "multiple-produit"]), old("contrex", 1, ["lequel-*"]), old("contrex", 2, ["compter-ce-*"])]);
  add("contrex", 2, [old("contrex", 2, ["compter-ce-*"]), old("contrex", 2, ["si-premier-*"]), old("contrex", 2, ["lesquelles-fausses"])]);
  add("contrex", 3, [old("contrex", 3, ["ce-cxx", "ce-cx", "ce-x3"]), old("contrex", 3, ["m-consecutifs"]), old("contrex", 3, ["existe-*"]), old("contrex", 2, ["si-premier-*"])]);
  const TT = {
    tradalg: [["Écrire un pair, un impair, des consécutifs avec une lettre (et réduire)", TA.concat(["moyenne-consecutifs", "multiples-consecutifs", "diff-carres"])],
      ["Restes de divisions euclidiennes en langage algébrique", ["reste", "reste-double", "quotient-reste-max", "quotient-reste-nb"]],
      ["Chiffre des unités, nombres renversés (10k + c, 10a + b)", ["unites", "diff-renverse2", "diff-renverse3", "somme-renverse"]],
      ["Résoudre un problème d'entiers en le traduisant", ["impairs-somme", "trois-chiffres"]]],
    contrex: [["Trouver le plus petit contre-exemple", ["premier-*", "multiple-produit", "si-premier-*"]], ["Reconnaître un contre-exemple, des conjectures fausses", ["lequel-*", "lesquelles-fausses"]], ["Compter ou décrire tous les contre-exemples", ["compter-ce-*", "ce-cxx", "ce-cx", "ce-x3", "m-consecutifs"]], ["Existe-t-il ? Prouver ou réfuter", ["existe-*"]]],
    implication: [["Réciproque et contraposée : les écrire, compter les vraies", ["reconnaitre-rec", "reconnaitre-contra", "compte-*"]], ["Quelles implications sont vraies ? (équivalence)", ["sens-*", "multiples-ab", "reels-*"]], ["Raisonnements de la vie courante", ["vie-*"]], ["Nier une proposition (et, ou, si… alors)", ["negation-*"]], ["Contre-exemple à une réciproque, démontrer par la contraposée", ["ce-reciproque", "contraposee-*"]]] };
  for (const id of Object.keys(TT)) T12[id] = TT[id];

  globalThis.NO12B = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => NO12B(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
/* 02.12 (/contenu, 1re Collège « prête pour le test ») : 4. Fonctions (Ma1 ch. 4 ; référentiel 1.FO.01–04, 1.FO.10–12 ; E4.1–E4.4).
   Formes du 24.11 réparties par difficulté pour que chaque niveau mélange au moins 3 techniques (TECH de 1re), formes de
   9e–10e retirées du niveau 1 de 1re (absval : distance sur une droite graduée, altitude, température), 8 formes nouvelles :
   tabval image d'une fraction et tableau de f(x) = ax² + c, domaine √ et quotient du 2e degré, racinv préimage par √, 1/x
   décalée, a/x = bx + c à solutions fractionnaires, modaff expression à partir de deux tarifs, transf sommet après étirement.
   Les rattachements du référentiel (fimg@3 = préimages, racinv@2 = √x = ax + b, racinv@3 = 1/x = ax + b) restent vrais. */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; };
  const fT = (x) => (x[0] < 0 ? "-" : "") + (x[1] === 1 ? Math.abs(x[0]) : "\\frac{" + Math.abs(x[0]) + "}{" + x[1] + "}");
  const fC = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]);
  const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
  const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
  const TR = (v, m) => ({ v, m });
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx, co: [12] }; if (o.canon) x.canon = o.canon; if (o.fig) x.fig = o.fig; if (o.shownOk) x.shownOk = true; return x; };
  const QS = (q, ivs, sol, o = {}) => ({ q, spec: solsetSpec(ivs), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: SolSet.show(ivs, false) });
  const QSet = (q, vals, sol, o = {}) => ({ q, spec: { kind: "set", values: [...new Set(vals)] }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12] });
  const QP = (q, vals, sol, o = {}) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.join(" ; ") });
  const QX = (q, expr, sol, o = {}) => ({ q, spec: { kind: "expr", expr }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: o.canon || expr });
  const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
  const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };

  /* ---------- formes nouvelles ---------- */
  const imageRat = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 3), c = R.nz(-5, 5), b = ri(1, 3), d = R.nz(-4, 4), x = F(R.nz(-3, 3), pk([2, 3])); if (x[1] === 1) continue;
      const num = F(a * x[0] * x[0] + c * x[1] * x[1], x[1] * x[1]), den = F(b * x[0] + d * x[1], x[1]); if (den[0] === 0 || num[0] === 0) continue; const v = F(num[0] * den[1], num[1] * den[0]); if (Math.abs(v[0]) > 60 || v[1] > 40) continue;
      const fx = "\\frac{" + (a === 1 ? "" : a) + "x^2" + sg(c) + "}{" + (b === 1 ? "" : b) + "x" + sg(d) + "}";
      return Qv("Soit " + M("f(x) = " + fx) + ". Calcule " + M("f\\left(" + fT(x) + "\\right)") + " (fraction irréductible).", v[0] / v[1],
        "Numérateur " + M((a === 1 ? "" : a + " \\cdot ") + "\\left(" + fT(x) + "\\right)^2" + sg(c) + " = " + fT(num)) + " ; dénominateur " + M((b === 1 ? "" : b + " \\cdot ") + "\\left(" + fT(x) + "\\right)" + sg(d) + " = " + fT(den)) + " ; " + M("f\\left(" + fT(x) + "\\right) = " + fT(num) + " : " + (den[0] < 0 ? "\\left(" + fT(den) + "\\right)" : fT(den)) + " = " + fT(v)) + ".",
        { ctx: "image-rat", canon: fC(v), guide: [GS("Numérateur ?", num[0] / num[1], M(fT(num)) + "."), GS("Dénominateur ?", den[0] / den[1], M(fT(den)) + "."), GS("Image (fraction irréductible) ?", v[0] / v[1], M(fT(v)) + ".")],
          traps: [TR((a * -x[0] * x[0] / x[1] / x[1] + c) / (b * x[0] / x[1] + d), "Le carré d'un nombre négatif est positif : " + M("\\left(" + fT(x) + "\\right)^2 > 0") + ".")] }); } return null; };
  const tableauQuad = () => { for (let t = 0; t < 30; t++) { const a = R.nz(-3, 3), c = ri(-9, 9), x1 = ri(1, 3), x2 = x1 + ri(1, 2), k = ri(4, 7); if (Math.abs(a) === 1 && c === 0) continue; const v = a * k * k + c;
      return Qv("Ce tableau est celui d'une fonction " + M("f(x) = ax^2 + c") + " :<br>" + M("\\begin{array}{c|c|c} x & " + x1 + " & " + x2 + " \\\\ \\hline f(x) & " + (a * x1 * x1 + c) + " & " + (a * x2 * x2 + c) + " \\end{array}") + "<br>Calcule " + M("f(" + k + ")") + ".", v,
        M(a * x2 * x2 + c + " - " + par(a * x1 * x1 + c) + " = a(" + x2 * x2 + " - " + x1 * x1 + ")") + " donne " + M("a = " + a) + " ; puis " + M("c = " + c) + " ; " + M("f(" + k + ") = " + a + " \\cdot " + k * k + sg(c) + " = " + v) + ".",
        { ctx: "tableau-quad", guide: [GS("Coefficient " + M("a") + " (soustrais les deux lignes) ?", a, M("a = " + a) + "."), GS(M("c") + " ?", c, M(c) + "."), GS(M("f(" + k + ")") + " ?", v, M(v) + ".")], traps: [TR(a * k + c, "C'est " + M("x^2") + " qui est multiplié par " + M("a") + ".")] }); } return null; };
  const racineFrac2 = () => { for (let t = 0; t < 30; t++) { const a = ri(-6, 3), b = ri(1, 5); if (-b <= a && b <= a) continue; const cut = [-b, b].filter((v) => v > a).sort((p, q) => p - q), ivs = []; let lo = a, lc = true;
      for (const v of cut) { ivs.push([lo, lc, v, false]); lo = v; lc = false; } ivs.push([lo, lc, Infinity, false]); if (cut.length === 0) continue;
      return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{\\sqrt{x" + sg(-a) + "}}{x^2 - " + b * b + "}") + ".", ivs,
        "Racine : " + M("x" + sg(-a) + " \\ge 0 \\iff x \\ge " + a) + " ; dénominateur : " + M("x^2 \\neq " + b * b + " \\iff x \\neq \\pm " + b) + " ; dans " + M("[" + a + " \\,;\\, +\\infty[") + " on retire " + cut.map((v) => M(v)).join(" et ") + " : " + M(SolSet.show(ivs, true)) + ".",
        { ctx: "racine-frac2", guide: [GSS("Condition de la racine ?", [[a, true, Infinity, false]], M("x \\ge " + a) + "."), GSet("Valeurs interdites du dénominateur ?", [-b, b], M("\\pm " + b) + "."), GSS("Domaine ?", ivs, M(SolSet.show(ivs, true)) + ".")],
          traps: [{ spec: solsetSpec([[a, true, Infinity, false]]), m: "Le dénominateur s'annule aussi : retire " + cut.join(" et ") + "." }] }); } return null; };
  const preimageSqrt = () => { for (let t = 0; t < 30; t++) { const a = pk([2, 3, 4]), b = R.nz(-5, 5), c = R.nz(-3, 3), k = ri(2, 5), y = k + c, x = F(k * k - b, a); if (x[0] / x[1] < -10) continue;
      return Qv("Soit " + M("f(x) = \\sqrt{" + a + "x" + sg(b) + "}" + sg(c)) + ". Détermine la préimage de " + M(y) + " (fraction acceptée).", x[0] / x[1],
        M("\\sqrt{" + a + "x" + sg(b) + "}" + sg(c) + " = " + y + " \\iff \\sqrt{" + a + "x" + sg(b) + "} = " + k + " \\iff " + a + "x" + sg(b) + " = " + k * k + " \\iff x = " + fT(x)) + " (" + M(k) + " est positif : la solution convient).",
        { ctx: "preimage-sqrt", canon: fC(x), guide: [GS("Valeur de la racine " + M("\\sqrt{" + a + "x" + sg(b) + "}") + " ?", k, M(y + sg(-c) + " = " + k) + "."), GS("En élevant au carré : " + M(a + "x" + sg(b)) + " = ?", k * k, M(k * k) + "."), GS(M("x") + " ?", x[0] / x[1], M(fT(x)) + ".")],
          traps: [TR((y * y - b) / a, "Isole d'abord la racine (enlève " + c + ") avant d'élever au carré."), TR((k - b) / a, "Il faut élever au carré pour enlever la racine.")] }); } return null; };
  const invAff2 = () => { for (let t = 0; t < 40; t++) { const p = R.nz(-4, 4), q = pk([2, 3]), r = R.nz(-5, 5); // solutions p/q et r : (qx − p)(x − r) = 0 → q x² − (qr + p) x + pr = 0 ; a/x = bx + c avec b = q, c = −(qr + p), a = −pr ... x(bx + c) = a
      const b = q, c = -(q * r + p), a = -p * r; if (a === 0 || g2(p, q) !== 1 || r * q === p) continue; const s1 = F(p, q);
      return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + a + "}{x}") + " et " + M("g(x) = " + b + "x" + (c ? sg(c) : "")) + " se coupent-ils ? Sépare-les par « ; » (fractions acceptées).", [s1[0] / s1[1], r],
        M("\\frac{" + a + "}{x} = " + b + "x" + (c ? sg(c) : "")) + " ; on multiplie par " + M("x \\neq 0") + " : " + M(b + "x^2" + (c ? sg(c) + "x" : "") + sg(-a) + " = 0") + ", soit " + M("(" + q + "x" + sg(-p) + ")(x" + sg(-r) + ") = 0") + " : " + M("x = " + fT(s1)) + " ou " + M("x = " + r) + " (non nuls : ils conviennent).",
        { ctx: "inv-aff2", guide: [{ ask: "Équation du 2e degré obtenue : coefficient de " + M("x") + " ?", spec: { kind: "value", value: c }, sol: M(b + "x^2" + (c ? sg(c) + "x" : "") + sg(-a) + " = 0") + "." }, GSet("Solutions ?", [s1[0] / s1[1], r], M(fT(s1) + " \\,;\\, " + r) + ".")] }); } return null; };
  const invFrac = () => { for (let t = 0; t < 30; t++) { const a = pk([4, 6, 8, 12, 10]), h = R.nz(-4, 4), c = R.nz(-3, 3), dv = pk([1, 2, 3, 4, 6].filter((d) => a % d === 0)) * pk([1, -1]), y = dv + c, x = a / dv + h;
      return Qv("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-h) + "}" + sg(c)) + ". Détermine la préimage de " + M(y) + ".", x,
        M("\\frac{" + a + "}{x" + sg(-h) + "} = " + y + sg(-c) + " = " + dv) + " ; " + M("x" + sg(-h) + " = \\frac{" + a + "}{" + dv + "} = " + a / dv) + " ; " + M("x = " + x) + ".",
        { ctx: "inv-frac", guide: [GS("Valeur de " + M("\\frac{" + a + "}{x" + sg(-h) + "}") + " ?", dv, M(dv) + "."), GS(M("x" + sg(-h)) + " ?", a / dv, M(a / dv) + "."), GS(M("x") + " ?", x, M(x) + ".")],
          traps: [TR(a / y + h, "Enlève d'abord " + c + " des deux côtés."), TR(a / dv - h, M("x" + sg(-h) + " = " + a / dv) + " : on " + (h > 0 ? "ajoute " + h : "soustrait " + -h) + ".")] }); } return null; };
  const exprDeuxPoints = () => { for (let t = 0; t < 30; t++) { const F0 = ri(4, 40), p = pk([1.5, 2, 2.5, 3, 4, 5, 6]), n1 = ri(2, 6), n2 = n1 + ri(3, 8), c1 = F0 + p * n1, c2 = F0 + p * n2, [obj, u] = pk([["Un loueur de kayaks", "heures"], ["Un service de livraison", "km"], ["Une salle de sport (entrées)", "entrées"], ["Un imprimeur", "affiches"]]);
      const D = (v) => String(v).replace(".", "{,}");
      return QX(obj + " facture " + M(D(c1)) + " CHF pour " + n1 + " " + u + " et " + M(D(c2)) + " CHF pour " + n2 + " " + u + " (part fixe + prix par unité). Écris le coût " + M("C(x)") + " pour " + M("x") + " " + u + ".", F0 + "+" + p + "*x",
        "Prix par unité " + M("\\frac{" + D(c2) + " - " + D(c1) + "}{" + n2 + " - " + n1 + "} = " + D(p)) + " ; part fixe " + M(D(c1) + " - " + D(p) + " \\cdot " + n1 + " = " + F0) + " : " + M("C(x) = " + F0 + " + " + D(p) + "x") + ".",
        { ctx: "expr-deux-points", canon: F0 + " + " + D(p) + "x", guide: [GS("Prix par unité (pente) ?", p, M(D(p)) + " CHF."), GS("Part fixe (ordonnée à l'origine) ?", F0, M(F0) + " CHF."), { ask: "Expression de " + M("C(x)"), spec: { kind: "expr", expr: F0 + "+" + p + "*x" }, sol: M(F0 + " + " + D(p) + "x") + "." }],
          traps: [{ e: (c1 / n1) + "*x", m: "Il y a une part fixe : le prix n'est pas proportionnel." }] }); } return null; };
  const etirementSommet = () => { for (let t = 0; t < 30; t++) { const h = R.nz(-4, 4), k = R.nz(-5, 5), a = pk([-3, -2, 2, 3]), u = R.nz(-3, 3), v = R.nz(-4, 4), X = h + u, Y = a * k + v;
      return QP("Soit " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + " et " + M("g(x) = " + a + "f(x" + sg(-u) + ")" + sg(v)) + ". Quel est le sommet de la parabole de " + M("g") + " ? Réponds « x ; y ».", [X, Y],
        "Sommet de " + M("f") + " : " + M("(" + h + " \\,;\\, " + k + ")") + ". " + M("f(x" + sg(-u) + ")") + " : décalage de " + M(u) + " horizontalement (" + M("x = " + X) + ") ; " + M(a + "f(\\ldots)" + sg(v)) + " : ordonnée " + M(a + " \\cdot " + par(k) + sg(v) + " = " + Y) + ". Sommet " + M("(" + X + " \\,;\\, " + Y + ")") + (a < 0 ? " (la parabole est retournée)." : "."),
        { ctx: "etirement-sommet", guide: [GS("Abscisse du sommet de " + M("g") + " ?", X, M(h + sg(u) + " = " + X) + "."), GS("Ordonnée du sommet de " + M("g") + " ?", Y, M(a + " \\cdot " + par(k) + sg(v) + " = " + Y) + ".")],
          traps: [{ spec: { kind: "pair", values: [h - u, Y] }, m: M("f(x" + sg(-u) + ")") + " décale de " + u + " (signe contraire de celui écrit dans la parenthèse)." }, { spec: { kind: "pair", values: [X, k + v] }, m: "Le facteur " + a + " multiplie aussi l'ordonnée du sommet." }] }); } return null; };

  const decalage = () => { for (let t = 0; t < 20; t++) { const h = pk([-5, -4, -3, -2, 2, 3, 4, 5]), k = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), [nom, f, g] = pk([["x^2", "f(x) = x^2", (s) => "(" + s + ")^2"], ["|x|", "f(x) = |x|", (s) => "|" + s + "|"], ["\\sqrt{x}", "f(x) = \\sqrt{x}", (s) => "\\sqrt{" + s + "}"], ["\\frac{1}{x}", "f(x) = \\frac{1}{x}", (s) => "\\frac{1}{" + s + "}"]]), hz = R.rand() < 0.6;
      return Qv("Le graphe de " + M("g(x) = " + g("x" + sg(-h)) + sg(k)) + " est celui de " + M(f) + " déplacé. " + (hz ? "De combien d'unités est-il décalé horizontalement (vers la droite : positif, vers la gauche : négatif) ?" : "De combien d'unités est-il décalé verticalement (vers le haut : positif) ?"), hz ? h : k,
        M("g(x) = f(x" + sg(-h) + ")" + sg(k)) + " : décalage horizontal de " + M(h) + " (" + (h > 0 ? "vers la droite" : "vers la gauche") + ", signe contraire de celui écrit dans la parenthèse), vertical de " + M(k) + ".",
        { ctx: "decalage", shownOk: true, guide: [GS(hz ? "Valeur de x qui annule la parenthèse ?" : "Nombre ajouté après la fonction ?", hz ? h : k, M(hz ? h : k) + ".")], traps: hz ? [TR(-h, "Dans " + M("x" + sg(-h)) + ", le décalage a le signe CONTRAIRE : " + M(h) + "."), TR(k, "Ça, c'est le décalage vertical.")] : [TR(h, "Ça, c'est le décalage horizontal.")] }); } return null; };

  /* ---------- niveaux et techniques ---------- */
  add("tabval", 1, [old("tabval", 2, ["second-degre", "location"]), old("tabval", 2, ["antecedent"]), old("tabval", 3, ["pente"])]);
  add("tabval", 2, [old("tabval", 3, ["produit"]), old("tabval", 2, ["tableau-lu"]), old("tabval", 2, ["deux-antecedents"]), old("tabval", 3, ["ordonnee"])]);
  add("tabval", 3, [imageRat, old("tabval", 3, ["antecedent-hors"]), old("tabval", 3, ["prolonger"]), tableauQuad]);
  T12.tabval = [["Calculer des images, compléter un tableau", ["second-degre", "location", "produit", "tableau-lu", "image-rat"]], ["Préimages dans un tableau ou sur le graphe", ["antecedent", "deux-antecedents", "antecedent-hors"]], ["Retrouver la fonction depuis un tableau ou une droite (pente, ordonnée, prolonger)", ["pente", "ordonnee", "prolonger", "tableau-quad"]]];
  C12L.tabval = ["Images, préimage, pente d'après un tableau", "Produits, lecture, deux préimages, ordonnée", "Image d'une fraction, f(x) = ax² + c, prolonger"];
  add("domaine", 1, [old("domaine", 1, ["frac", "frac-lin"]), old("domaine", 1, ["racine"]), old("domaine", 2, ["inv-racine"])]);
  add("domaine", 2, [old("domaine", 2, ["racine-neg"]), old("domaine", 2, ["frac-produit", "frac-carre"]), old("domaine", 3, ["racine-frac"])]);
  add("domaine", 3, [old("domaine", 3, ["racine-tri-ext", "racine-tri-int"]), old("domaine", 3, ["frac-tri"]), racineFrac2]);
  T12.domaine = [["Quotient : valeurs interdites", ["frac", "frac-lin", "frac-produit", "frac-carre", "frac-tri"]], ["Racine carrée : sous la racine ≥ 0", ["racine", "racine-neg", "racine-tri-ext", "racine-tri-int"]], ["Racine et quotient combinés (intervalles)", ["inv-racine", "racine-frac", "racine-frac2"]]];
  C12L.domaine = ["Fraction, racine, 1/√", "Racine de ax + b, deux valeurs interdites, √ sur quotient", "Trinômes sous la racine ou au dénominateur, √ et x² − b²"];
  T12.fimg = [["Calculer une image", ["image-poly", "image-racine", "erreur", "compose", "parametre"]], ["Préimages : résoudre f(x) = b", ["preimage-aff", "preimage-carre", "preimage-tri"]], ["Zéros et ordonnée à l'origine", ["ordonnee-origine", "zeros-calcul", "axes-triangle"]], ["Lire images et préimages sur le graphique", ["lire-image", "lire-preimages"]]];
  add("racinv", 1, [old("racinv", 1, ["image-inv", "preimage-inv"]), old("racinv", 1, ["image-sqrt"]), old("racinv", 2, ["sqrt-const"]), old("racinv", 2, ["inv-lin"])]);
  add("racinv", 2, [old("racinv", 2, ["sqrt-lin"]), preimageSqrt, old("racinv", 3, ["inv-aff"]), old("racinv", 2, ["inv-lin"])]);
  add("racinv", 3, [old("racinv", 3, ["sqrt-param"]), old("racinv", 3, ["inv-param"]), invAff2, invFrac]);
  T12.racinv = [["Images et préimages par √x et 1/x", ["image-inv", "preimage-inv", "image-sqrt", "preimage-sqrt", "inv-param", "inv-frac"]], ["Équations avec racine carrée (vérifier les solutions)", ["sqrt-const", "sqrt-lin", "sqrt-param"]], ["Équations avec 1/x : intersections (se ramener au 2e degré)", ["inv-lin", "inv-aff", "inv-aff2"]]];
  C12L.racinv = ["Images, préimages, √(x − a) = c, a/x = bx", "√x = x − c, préimage par √, a/x = x + c", "√(x + a) = x − b, a/x = bx + c, 1/x décalée"];
  add("absval", 1, [old("absval", 1, ["image", "calcul"]), old("absval", 1, ["eq-simple"]), old("absval", 3, ["distance-inf"])]);
  add("absval", 2, [old("absval", 2, ["isoler", "impossible", "eq-lin"]), old("absval", 2, ["preimage"]), old("absval", 3, ["inequation"])]);
  add("absval", 3, [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup"]), old("absval", 3, ["milieu", "verif"])]);
  T12.absval = [["Fonction valeur absolue : images, préimages", ["image", "calcul", "preimage"]], ["Équations avec valeur absolue", ["eq-simple", "isoler", "impossible", "eq-lin", "milieu", "verif"]], ["Inéquations (distance à un nombre)", ["distance-inf", "inequation", "distance-sup"]], ["Comparer deux distances", ["plus-proche"]]];
  C12L.absval = ["Images, |x − a| = b, |x − a| < r", "Isoler, aucune solution, |ax + b| = c, inéquation", "|x − a| ≤ |x − b|, |ax + b| ≥ c, vérifier"];
  add("lectgraph", 1, [old("lectgraph", 1, ["lire-antecedent", "zero", "lire-image"]), old("lectgraph", 2, ["valeur-min", "valeur-max"]), old("lectgraph", 2, ["nb-solutions"])]);
  add("lectgraph", 2, [old("lectgraph", 2, ["max-intervalle", "min-intervalle"]), old("lectgraph", 2, ["decroissance", "max-local", "symetrie"]), old("lectgraph", 1, ["nb-zeros", "ordonnee"]), old("lectgraph", 3, ["signe-graph"])]);
  add("lectgraph", 3, [old("lectgraph", 3, ["f-sup-g", "f-egal-g"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["f-de-f"])]);
  T12.lectgraph = [["Lire images, préimages, zéros, ordonnée à l'origine", ["lire-antecedent", "zero", "lire-image", "nb-zeros", "ordonnee", "f-de-f"]], ["Extremums, variations, symétrie", ["valeur-min", "valeur-max", "max-intervalle", "min-intervalle", "decroissance", "max-local", "symetrie", "variations"]], ["Résoudre graphiquement f(x) = k, f(x) < 0, f(x) > g(x)", ["nb-solutions", "signe-graph", "f-sup-g", "f-egal-g"]]];
  C12L.lectgraph = ["Images, préimages, zéros, minimum, nombre de solutions", "Extremums sur un intervalle, variations, signe", "f(x) > g(x), f(x) = g(x), intervalles de croissance, f(f(x))"];
  add("modaff", 1, [old("modaff", 1, ["piscine", "musique", "forfait"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 2, ["expr-km"])]);
  add("modaff", 2, [old("modaff", 1, ["taxi"]), old("modaff", 2, ["expr-seance"]), old("modaff", 2, ["abonnement", "location"]), old("modaff", 3, ["bougie"])]);
  add("modaff", 3, [old("modaff", 3, ["benefice"]), old("modaff", 3, ["reservoir"]), exprDeuxPoints, old("modaff", 3, ["bougie"])]);
  T12.modaff = [["Calculer un coût, un nombre d'unités", ["piscine", "musique", "forfait", "taxi", "reservoir"]], ["Retrouver le tarif à partir de deux points (pente, part fixe)", ["velos", "cartes", "bougie"]], ["Écrire l'expression de la fonction", ["expr-km", "expr-seance", "expr-deux-points"]], ["Comparer deux offres, seuil de rentabilité", ["abonnement", "location", "benefice"]]];
  C12L.modaff = ["Coût total, tarif d'après deux points, expression", "Budget, expression, comparer deux offres, bougie", "Seuil de rentabilité, réservoir, expression d'après deux tarifs"];
  add("morceaux", 1, [old("morceaux", 1, ["tarif-*", "image"]), old("morceaux", 1, ["lecture"]), old("morceaux", 2, ["tarifinv-*"])]);
  add("morceaux", 2, [old("morceaux", 2, ["equation"]), old("morceaux", 2, ["absmorceaux"]), old("morceaux", 2, ["tarifinv-*"]), old("morceaux", 3, ["fof"])]);
  add("morceaux", 3, [old("morceaux", 3, ["continuite"]), old("morceaux", 3, ["deux-affines"]), old("morceaux", 3, ["fof"]), old("morceaux", 2, ["equation"])]);
  T12.morceaux = [["Calculer une image (tarifs par paliers, f définie par morceaux)", ["tarif-*", "image", "fof"]], ["Lire sur le graphique", ["lecture"]], ["Résoudre f(x) = k", ["tarifinv-*", "equation", "deux-affines"]], ["Écrire sans valeur absolue, raccorder les morceaux", ["absmorceaux", "continuite"]]];
  C12L.morceaux = ["Tarifs par paliers, image, lecture, tarif inverse", "Équation, |x − a| par morceaux, f(f(x))", "Continuité, deux morceaux affines, f(f(x))"];
  add("transf", 1, [old("transf", 1, ["ecrire-g"]), old("transf", 1, ["sommet"]), decalage, old("transf", 2, ["point"])]);
  add("transf", 2, [old("transf", 2, ["abs-xmin", "sommet-compose", "abs-min"]), old("transf", 2, ["point"]), old("transf", 3, ["canonique"])]);
  add("transf", 3, [old("transf", 3, ["point-k", "calcul-g"]), old("transf", 3, ["canonique"]), etirementSommet]);
  T12.transf = [["Écrire l'expression après translation, forme canonique", ["ecrire-g", "canonique"]], ["Sommet, minimum après translation ou étirement", ["sommet", "sommet-compose", "abs-xmin", "abs-min", "etirement-sommet"]], ["Image d'un point, valeur de g", ["point", "point-k", "calcul-g"]], ["Lire un décalage (x², |x|, √x, 1/x)", ["decalage"]]];
  C12L.transf = ["Écrire g, sommet, décalage, image d'un point", "Sommet ou minimum après deux translations, forme canonique", "Étirement : point, valeur de g, sommet"];
  add("graphefct", 1, [old("graphefct", 1, ["quatre-courbes", "droite-verticale"]), old("graphefct", 1, ["couples"]), old("graphefct", 2, ["demi-cercle"])]);
  add("graphefct", 2, [old("graphefct", 2, ["cercle-verticales"]), old("graphefct", 2, ["equations"]), old("graphefct", 2, ["demi-cercle"]), old("graphefct", 3, ["parabole-couchee"])]);
  add("graphefct", 3, [old("graphefct", 3, ["raccord", "demi-cercle-domaine"]), old("graphefct", 3, ["parabole-couchee"]), old("graphefct", 2, ["cercle-verticales"])]);
  T12.graphefct = [["Reconnaître un graphe de fonction (droites verticales)", ["quatre-courbes", "droite-verticale", "cercle-verticales"]], ["Tableaux de couples, équations qui définissent une fonction", ["couples", "equations", "parabole-couchee"]], ["Demi-cercles, raccords, ensemble de définition", ["demi-cercle", "demi-cercle-domaine", "raccord"]]];

  globalThis.FCT12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => FCT12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
/* 02.12 (/contenu, 1re Collège « prête pour le test ») : 5. Degrés 0 et 1 (Ma1 ch. 5 ; référentiel 1.AL.04a–e, 1.AL.07a–e,
   1.FO.05–06 ; épreuves regroupées de 1re : E5.1–E5.5). Les notions reprises du CO (eq1, eqfrac, probeq, affine, formule, ineq,
   sysprob) ne montent plus de niveau en 1re (UPC : niveaux 2 et 3 identiques) : formes du 24.11 réparties par difficulté,
   chaque niveau mélange au moins 3 techniques ; 9 formes nouvelles : équation à trois fractions (E5.1), réservoir aux 3/4,
   échange de pièces (E5.4), droite perpendiculaire (E5.5), formule du trapèze, nombre à deux chiffres, inéquation à fractions,
   zéro d'une somme de fractions, double inégalité à fraction. Systèmes directs triviaux (« x > 2 et x ≤ 4 ») retirés en 1re. */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; };
  const fT = (x) => (x[0] < 0 ? "-" : "") + (x[1] === 1 ? Math.abs(x[0]) : "\\frac{" + Math.abs(x[0]) + "}{" + x[1] + "}");
  const fC = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]);
  const fv = (x) => x[0] / x[1];
  const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
  const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
  const D = (v) => String(Math.round(v * 1e6) / 1e6).replace(".", "{,}").replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}");
  const TR = (v, m) => ({ v, m });
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx, co: [12] }; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; return x; };
  const QS = (q, ivs, sol, o = {}) => ({ q, spec: solsetSpec(ivs), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: SolSet.show(ivs, false) });
  const QX = (q, expr, sol, o = {}) => ({ q, spec: { kind: "expr", expr }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: o.canon || expr });
  const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };

  /* ---------- formes nouvelles ---------- */
  const troisFractions = () => { for (let t = 0; t < 60; t++) { const [d1, d2, d3] = pk([[2, 3, 4], [3, 4, 6], [2, 5, 10], [4, 6, 3], [2, 3, 6], [3, 5, 15]]), b = ri(1, 4), c = R.nz(-3, 3), e = ri(1, 3), k = ri(1, 2);
      // x/d1 − (x − b)/d2 = k + (e x + c)/d3  →  L = mult. commun
      const L = (d1 * d2 * d3) / g2(d1 * d2, d3) / (g2(d1, d2) || 1), m = [d1, d2, d3].reduce((a, x) => (a * x) / g2(a, x)); const A = m / d1 - m / d2 - (e * m) / d3, B = k * m + (c * m) / d3 - (b * m) / d2; void L; if (A === 0) continue; const x = F(B, A); if (x[1] > 12 || Math.abs(x[0]) > 40 || x[1] === 1 && R.rand() < 0.5) continue;
      return Qv("Résous : " + M("\\frac{x}{" + d1 + "} - \\frac{x - " + b + "}{" + d2 + "} = " + k + " + \\frac{" + lin(e, c) + "}{" + d3 + "}") + " (valeur exacte).", fv(x),
        "Dénominateur commun " + M(m) + " : " + M((m / d1) + "x - " + (m / d2) + "(x - " + b + ") = " + k * m + " + " + (m / d3) + "(" + lin(e, c) + ")") + " ; " + M((m / d1 - m / d2) + "x + " + (b * m) / d2 + " = " + (k * m + (c * m) / d3) + sg((e * m) / d3).replace(/^ \+ /, " + ") + "x") + " ; " + M(A + "x = " + B) + ", " + M("x = " + fT(x)) + ".",
        { ctx: "trois-fractions", canon: fC(x), guide: [GS("Dénominateur commun ?", m, M(m) + "."), GS("Après multiplication par " + M(m) + " et réduction : coefficient de " + M("x") + " (tout à gauche) ?", A, M(A) + "."), GS("Solution ?", fv(x), M(fT(x)) + ".")],
          traps: [TR(fv(F(B + 2 * (b * m) / d2, A)), "Le « − » devant la fraction porte sur tout le numérateur : " + M("-(x - " + b + ") = -x + " + b) + "."), TR(fv(F(B - k * m + k, A)), "Le " + k + " est aussi multiplié par " + m + ".")] }); } return null; };
  const reservoirFrac = () => { for (let t = 0; t < 40; t++) { const [p, q] = pk([[3, 4], [2, 3], [3, 5], [5, 8], [1, 2]]), [r, s] = pk([[7, 8], [5, 6], [4, 5], [9, 10], [3, 4]]); const d = F(r * q - p * s, q * s); if (d[0] <= 0) continue; const V = d[1] * ri(2, 12) * 10, add = (V * d[0]) / d[1]; if (!Number.isInteger(add) || V > 2000) continue;
      const [obj, u] = pk([["Une citerne", "L"], ["Un réservoir de mazout", "L"], ["Une cuve à vin", "L"]]);
      return Qv(obj + " est remplie aux " + M("\\frac{" + p + "}{" + q + "}") + ". On y ajoute " + M(D(add)) + " " + u + " : elle est alors remplie aux " + M("\\frac{" + r + "}{" + s + "}") + ". Quelle est sa contenance (en " + u + ") ?", V,
        "Avec " + M("x") + " la contenance : " + M("\\frac{" + p + "}{" + q + "}x + " + add + " = \\frac{" + r + "}{" + s + "}x") + ", donc " + M(fT(d) + "x = " + add) + " et " + M("x = " + D(V)) + " " + u + ".",
        { ctx: "reservoir-frac", guide: [GS("Fraction de la cuve que représentent les " + D(add) + " " + u + " ajoutés (" + M("\\frac{" + r + "}{" + s + "} - \\frac{" + p + "}{" + q + "}") + ") ?", fv(d), M(fT(d)) + "."), GS("Contenance ?", V, M(add + " : " + fT(d) + " = " + D(V)) + " " + u + ".")],
          traps: [TR(add * s / r, "Les " + add + " " + u + " ne remplissent que la DIFFÉRENCE des deux fractions.")] }); } return null; };
  const echangePieces = () => { for (let t = 0; t < 40; t++) { const [a, b] = pk([[2, 5], [1, 2], [2, 5], [1, 5], [5, 10]]), n = ri(20, 150), S = (n * a * b) / (b - a); if (!Number.isInteger(S) || S % b || S > 2000) continue;
      return Qv("On échange une somme d'argent en pièces de " + M(a) + " CHF contre des pièces de " + M(b) + " CHF. On a alors " + M(n) + " pièces de moins. Quelle est cette somme (en CHF) ?", S,
        "Avec " + M("x") + " la somme : " + M((a === 1 ? "x" : "\\frac{x}{" + a + "}") + " - \\frac{x}{" + b + "} = " + n) + ", soit " + M("\\frac{" + (b - a) + "x}{" + a * b + "} = " + n) + " et " + M("x = " + D(S)) + " CHF (" + S / a + " pièces de " + a + ", " + S / b + " pièces de " + b + ").",
        { ctx: "echange-pieces", guide: [GS("Équation " + M((a === 1 ? "x" : "\\frac{x}{" + a + "}") + " - \\frac{x}{" + b + "} = " + n) + " : coefficient de " + M("x") + " (fraction) ?", (b - a) / (a * b), M("\\frac{1}{" + a + "} - \\frac{1}{" + b + "} = \\frac{" + (b - a) + "}{" + a * b + "}") + "."), GS("Somme ?", S, M(D(S)) + " CHF.")],
          traps: [TR(n * (b - a), "Chaque pièce de " + b + " CHF remplace " + b / a + " pièces de " + a + " CHF : pose une équation."), TR(n * a * b, "On divise par " + (b - a) + ".")] }); } return null; };
  const perpendiculaire = () => { for (let t = 0; t < 40; t++) { const m = pk([2, -2, 3, -3, 4, -4, F(1, 2), F(-1, 2), F(2, 3), F(-2, 3), F(3, 2), F(-3, 2)].map((x) => (Array.isArray(x) ? x : F(x)))), h = R.nz(-5, 5), P = [R.nz(-6, 6), R.nz(-5, 5)], mp = F(-m[1], m[0]);
      const bb = F(P[1] * mp[1] - mp[0] * P[0], mp[1]); if (Math.abs(bb[0] / bb[1]) > 12 || bb[1] > 3) continue;
      const mT = fT(m), mpT = fT(mp), e = "(" + mp[0] + "/" + mp[1] + ")*x+(" + bb[0] + "/" + bb[1] + ")", show = (mpT === "1" ? "" : mpT === "-1" ? "-" : mpT) + "x" + (bb[0] ? (bb[0] < 0 ? " - " + fT([-bb[0], bb[1]]) : " + " + fT(bb)) : "");
      return QX("Écris l'expression de la fonction affine dont la droite est perpendiculaire à celle de " + M("g(x) = " + (mT === "1" ? "" : mT === "-1" ? "-" : mT) + "x" + sg(h)) + " et passe par " + M("P(" + P[0] + " \\,;\\, " + P[1] + ")") + ".", e,
        "Droites perpendiculaires : pentes de produit " + M("-1") + ", donc " + M("m = " + mpT) + ". " + M(P[1] + " = " + mpT + " \\cdot (" + P[0] + ") + h") + " donne " + M("h = " + fT(bb)) + " : " + M("f(x) = " + show) + ".",
        { ctx: "perpendiculaire", canon: show.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2"), guide: [GS("Pente de la perpendiculaire ?", fv(mp), M(mpT) + " (" + M(mT + " \\cdot " + (mp[0] < 0 ? "\\left(" + mpT + "\\right)" : mpT) + " = -1") + ")."), GS("Ordonnée à l'origine ?", fv(bb), M(fT(bb)) + "."), { ask: "Expression de " + M("f(x)"), spec: { kind: "expr", expr: e }, sol: M(show) + "." }],
          traps: [{ e: "(" + m[0] + "/" + m[1] + ")*x+(" + (P[1] * m[1] - m[0] * P[0]) + "/" + m[1] + ")", m: "Ça, c'est la PARALLÈLE (même pente) ; la perpendiculaire a la pente " + M("-\\frac{1}{m}") + "." }] }); } return null; };
  const trapezeFormule = () => { const [f, v, e, sol, c] = pk([["S = \\frac{(a + c) \\cdot h}{2}", "c", "2*s/h-a", "c = \\frac{2S}{h} - a", "trapeze-formule"], ["S = \\frac{(a + c) \\cdot h}{2}", "h", "2*s/(a+c)", "h = \\frac{2S}{a + c}", "trapeze-formule"], ["E = m g h + \\frac{m v^2}{2}", "h", "(e-m*v^2/2)/(m*g)", "h = \\frac{E - \\frac{mv^2}{2}}{mg}", "energie-formule"], ["C = k(1 + t)^2", "t", "sqrt(c/k)-1", "t = \\sqrt{\\frac{C}{k}} - 1", "interets-formule"]]);
    return Object.assign(QX("Dans la formule " + M(f) + ", exprime " + M(v) + " en fonction des autres lettres. (Écris par exemple « " + v + " = … » ou seulement l'expression ; toutes les grandeurs sont positives.)", e, M(sol) + ".",
      { ctx: c, guide: [{ ask: "Expression de " + M(v), spec: { kind: "expr", expr: e, pos: true }, sol: M(sol) + "." }] }), { spec: { kind: "expr", expr: e, pos: true } }); };
  const chiffres3 = () => { for (let t = 0; t < 40; t++) { const u = ri(1, 9), k = ri(1, 3), dd = ri(-1, 2), d = k * u + dd; if (d < 1 || d > 9 || d === u) continue; const N = 10 * d + u, diff = 9 * (d - u);
      return Qv("Un nombre de deux chiffres est tel que son chiffre des dizaines vaut " + (k === 1 ? "celui des unités" : (k === 2 ? "le double de" : "le triple de") + " celui des unités") + (dd ? (dd > 0 ? " augmenté de " + dd : " diminué de " + -dd) : "") + ". Si on permute ses deux chiffres, le nombre " + (diff > 0 ? "diminue" : "augmente") + " de " + M(Math.abs(diff)) + ". Quel est ce nombre ?", N,
        "Avec " + M("d") + " et " + M("u") + " : " + M("d = " + (k === 1 ? "" : k) + "u" + (dd ? sg(dd) : "")) + " et " + M("(10d + u) - (10u + d) = 9(d - u) = " + diff) + ", donc " + M("d - u = " + (d - u)) + " ; " + M("u = " + u) + ", " + M("d = " + d) + " : le nombre est " + M(N) + ".",
        { ctx: "chiffres3", guide: [GS("Que vaut " + M("d - u") + " ?", d - u, M(diff + " : 9 = " + (d - u)) + "."), GS("Chiffre des unités ?", u, M(u) + "."), GS("Nombre ?", N, M(N) + ".")], traps: [TR(10 * u + d, "C'est le nombre permuté.")] }); } return null; };
  const ineqFrac2 = () => { for (let t = 0; t < 60; t++) { const [d1, d2] = pk([[3, 4], [2, 3], [4, 6], [3, 5], [2, 5]]), b = R.nz(-4, 4), c = ri(1, 3), e = R.nz(-4, 4), r = F(R.nz(-3, 3), pk([1, 2])), m = (d1 * d2) / g2(d1, d2), A = m / d1 - (c * m) / d2, Bn = r[0] * m - b * (m / d1) * r[1] + e * (m / d2) * r[1]; if (A === 0 || Math.abs(A) === 1 && R.rand() < 0.3) continue;
      const x = F(Bn, A * r[1]), op = pk(["\\ge", "<"]), flip = A < 0, finalOp = (op === "<") !== flip ? "<" : ">", strict = op === "<", ivs = finalOp === "<" ? [[-Infinity, false, fv(x), !strict]] : [[fv(x), !strict, Infinity, false]]; if (x[1] > 12 || Math.abs(x[0]) > 40) continue;
      return QS("Résous " + M("\\frac{" + lin(1, b) + "}{" + d1 + "} - \\frac{" + lin(c, e) + "}{" + d2 + "} " + op + " " + fT(r)) + ". Donne l'ensemble des solutions (intervalle ; fraction acceptée).", ivs,
        "On multiplie par " + M(m) + " (positif, le sens ne change pas) : " + M((m / d1) + "(" + lin(1, b) + ") - " + (m / d2) + "(" + lin(c, e) + ") " + op + " " + fT(F(r[0] * m, r[1]))) + ", donc " + M(A + "x " + op + " " + fT(F(Bn, r[1]))) + (flip ? " ; on divise par " + M(A) + ", négatif : le sens change" : "") + " : " + M(SolSet.show(ivs, true)) + ".",
        { ctx: "ineq-frac2", guide: [GS("Dénominateur commun ?", m, M(m) + "."), GS("Coefficient de " + M("x") + " après réduction ?", A, M(A) + "."), GSS("Solutions ?", ivs, M(SolSet.show(ivs, true)) + ".")],
          traps: [{ spec: solsetSpec(finalOp === "<" ? [[fv(x), !strict, Infinity, false]] : [[-Infinity, false, fv(x), !strict]]), m: flip ? "On divise par un nombre négatif : le sens de l'inégalité change." : "Le sens ne change que si on multiplie ou divise par un nombre négatif." }] }); } return null; };
  const zeroFrac2 = () => { for (let t = 0; t < 40; t++) { const [d1, d2] = pk([[5, 2], [3, 4], [6, 4], [3, 2], [5, 3]]), a = ri(1, 4), b = R.nz(-5, 5), c = ri(1, 3), e = R.nz(-4, 4), s0 = pk([1, -1]), m = (d1 * d2) / g2(d1, d2), A = (a * m) / d1 + (s0 * c * m) / d2, B = (b * m) / d1 + (s0 * e * m) / d2; if (A === 0) continue; const z = F(-B, A); if (z[1] === 1 && R.rand() < 0.6 || z[1] > 15) continue;
      return Qv("Détermine le zéro de " + M("f(x) = \\frac{" + lin(a, b) + "}{" + d1 + "} " + (s0 > 0 ? "+" : "-") + " \\frac{" + lin(c, e) + "}{" + d2 + "}") + " (fraction acceptée).", fv(z),
        M("f(x) = 0 \\iff " + (m / d1) + "(" + lin(a, b) + ") " + (s0 > 0 ? "+" : "-") + " " + (m / d2) + "(" + lin(c, e) + ") = 0 \\iff " + A + "x" + sg(B) + " = 0 \\iff x = " + fT(z)) + ".",
        { ctx: "zero-frac2", canon: fC(z), guide: [GS("On multiplie par le dénominateur commun : lequel ?", m, M(m) + "."), GS("Coefficient de " + M("x") + " ?", A, M(A) + "."), GS("Zéro ?", fv(z), M(fT(z)) + ".")], traps: [TR(fv(F(B, A)), "Le zéro de " + M("Ax + B") + " est " + M("-\\frac{B}{A}") + ".")] }); } return null; };
  const doubleFrac = () => { for (let t = 0; t < 40; t++) { const a = ri(2, 5), b = pk([-1, -2, -3, 2, 3]), d = pk([2, 3, 4, 5]), lo = R.nz(-3, 2), hi = lo + ri(1, 3); // lo ≤ (a + b x)/d < hi
      const x1 = F(lo * d - a, b), x2 = F(hi * d - a, b); if (x1[1] > 6 || x2[1] > 6) continue; const neg = b < 0, ivs = neg ? [[fv(x2), false, fv(x1), true]] : [[fv(x1), true, fv(x2), false]];
      return QS("Résous " + M(lo + " \\le \\dfrac{" + a + sg(b).replace(/ ([+-]) (\d+)$/, " $1 $2x").replace(/x$/, "x") + "}{" + d + "} < " + hi) + ". Donne l'ensemble des solutions (intervalle ; fraction acceptée).", ivs,
        "On multiplie par " + M(d) + " : " + M(lo * d + " \\le " + a + sg(b) + "x < " + hi * d) + " ; on soustrait " + M(a) + " : " + M((lo * d - a) + " \\le " + b + "x < " + (hi * d - a)) + " ; on divise par " + M(b) + (neg ? " (négatif : les sens changent)" : "") + " : " + M(SolSet.show(ivs, true)) + ".",
        { ctx: "double-frac", guide: [GS("Borne de gauche pour " + M(b + "x") + " ?", lo * d - a, M(lo * d - a) + "."), GSS("Solutions ?", ivs, M(SolSet.show(ivs, true)) + ".")], traps: neg ? [{ spec: solsetSpec([[fv(x2), true, fv(x1), false]]), m: "On divise par un nombre négatif : les sens des inégalités changent, la borne comprise passe de l'autre côté." }] : [] }); } return null; };

  /* ---------- niveaux et techniques ---------- */
  add("eq1", 1, [old("eq1", 2, ["moins-paren", "parentheses", "erreur"]), old("eq1", 2, ["decimaux"]), old("eq1", 2, ["carres-simples"]), old("eq1", 2, ["impossible", "indeterminee"])]);
  add("eq1", 2, [old("eq1", 3, ["paren3"]), old("eq1", 3, ["decparen"]), old("eq1", 2, ["carres-elimines"]), old("eq1", 3, ["lit-a", "lit-b"])]);
  add("eq1", 3, [old("eq1", 3, ["dec-deuxparen"]), old("eq1", 3, ["carres-deux", "identites"]), old("eq1", 3, ["lit-c", "lit-d", "lit-e"]), old("eq1", 3, ["parametre"])]);
  T12.eq1 = [["Parenthèses, « − » devant une parenthèse (ax + b = cx + d)", ["moins-paren", "parentheses", "paren3", "erreur"]], ["Coefficients décimaux", ["decimaux", "decparen", "dec-deuxparen"]], ["Carrés qui s'éliminent, identités", ["carres-simples", "carres-elimines", "carres-deux", "identites"]], ["Équation impossible ou indéterminée", ["impossible", "indeterminee"]], ["Équations littérales, paramètre", ["lit-a", "lit-b", "lit-c", "lit-d", "lit-e", "parametre"]]];
  C12L.eq1 = ["Parenthèses, décimaux, carrés qui s'éliminent", "Trois parenthèses, décimaux, littérales simples", "Deux parenthèses décimales, identités, littérales, paramètre"];
  add("eqfrac", 1, [old("eqfrac", 2, ["croix", "xdeuxcotes"]), old("eqfrac", 2, ["deuxfractions"]), old("eqfrac", 2, ["troupeau"])]);
  add("eqfrac", 2, [old("eqfrac", 3, ["deuxnumerateurs", "sommefractions"]), reservoirFrac, old("eqfrac", 3, ["erreur"])]);
  add("eqfrac", 3, [troisFractions, old("eqfrac", 3, ["sommefractions"]), reservoirFrac, old("eqfrac", 3, ["erreur"])]);
  T12.eqfrac = [["Une fraction de chaque côté (produit en croix)", ["croix", "xdeuxcotes"]], ["Plusieurs fractions : dénominateur commun", ["deuxfractions", "deuxnumerateurs", "sommefractions", "trois-fractions"]], ["Problèmes (fractions d'un tout)", ["troupeau", "reservoir-frac"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.eqfrac = ["Produit en croix, deux fractions, berger", "Numérateurs à parenthèses, réservoir, erreur", "Trois fractions (épreuve), réservoir, erreur"];
  add("probeq", 1, [old("probeq", 2, ["ferme", "entrees", "tirelire"]), old("probeq", 2, ["angles-rect", "angles"]), old("probeq", 2, ["fractions", "reduction"])]);
  add("probeq", 2, [old("probeq", 2, ["trapeze"]), old("probeq", 2, ["suite"]), old("probeq", 3, ["ages-capitaine", "tarifs"]), old("probeq", 3, ["billets"])]);
  add("probeq", 3, [old("probeq", 3, ["partage"]), old("probeq", 3, ["poursuite", "salaire"]), old("probeq", 3, ["restaurant"]), echangePieces]);
  T12.probeq = [["Totaux (têtes et pattes, pièces, entrées, billets)", ["ferme", "entrees", "tirelire", "billets", "restaurant", "echange-pieces"]], ["Géométrie (angles, aires)", ["angles-rect", "angles", "trapeze"]], ["Fractions et pourcentages", ["fractions", "reduction", "partage"]], ["Âges, suites, tarifs, poursuites", ["suite", "ages-capitaine", "tarifs", "poursuite", "salaire"]]];
  C12L.probeq = ["Têtes et pattes, angles, fractions d'un tout", "Trapèze, suite, âges, tarifs, billets", "Partage, poursuite, salaire, échange de pièces"];
  add("affine", 1, [old("affine", 2, ["graphe", "pente-fraction"]), old("affine", 2, ["expression"]), old("affine", 2, ["antecedent"])]);
  add("affine", 2, [old("affine", 2, ["expression-lue"]), old("affine", 3, ["parallele"]), old("affine", 3, ["f-sup-g-droites"]), old("affine", 3, ["forfaits"])]);
  add("affine", 3, [old("affine", 3, ["expression-fraction"]), perpendiculaire, old("affine", 3, ["temperature"]), old("affine", 3, ["f-sup-g-droites"])]);
  T12.affine = [["Lire pente et ordonnée à l'origine sur le graphe", ["graphe", "pente-fraction", "expression-lue", "expression-fraction"]], ["Expression par deux points, parallèle, perpendiculaire", ["expression", "parallele", "perpendiculaire"]], ["Préimage, comparer deux fonctions (f(x) ≤ g(x))", ["antecedent", "f-sup-g-droites"]], ["Modéliser (températures, forfaits)", ["temperature", "forfaits"]]];
  C12L.affine = ["Pente lue, expression par deux points, préimage", "Expression lue, parallèle, f(x) ≤ g(x), forfaits", "Ordonnée fractionnaire, perpendiculaire, °C → °F"];
  add("formule", 1, [old("formule", 2, ["triangle", "milieu", "rectangle", "acceleration"]), old("formule", 2, ["vitesse"]), old("formule", 2, ["temperature"])]);
  add("formule", 2, [old("formule", 2, ["gaz"]), old("formule", 3, ["cone"]), old("formule", 2, ["chaleur"]), old("formule", 3, ["disque", "puissance"]), old("formule", 2, ["erreur"])]);
  add("formule", 3, [old("formule", 3, ["sphere", "cinetique", "chute", "pythagore"]), old("formule", 3, ["lentille"]), trapezeFormule]);
  T12.formule = [["Isoler une lettre (produits, quotients, sommes)", ["triangle", "milieu", "rectangle", "acceleration", "gaz", "cone"]], ["Lettre dans une parenthèse, formules à deux termes", ["chaleur", "temperature", "trapeze-formule", "energie-formule", "interets-formule"]], ["Lettre au carré (racine carrée)", ["sphere", "cinetique", "puissance", "pythagore", "chute", "disque"]], ["Lettre au dénominateur, inverses", ["vitesse", "lentille"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.formule = ["Isoler en une ou deux opérations, d/t, °C", "Gaz parfait, cône, chaleur, disque, erreur", "Carrés et racines, lentille, trapèze, énergie"];
  add("sys2", 1, [old("sys2", 1, ["verif"]), old("sys2", 1, ["subst", "subst-x", "cinema", "piscine"]), old("sys2", 1, ["addition"])]);
  add("sys2", 2, [old("sys2", 2, ["special"]), old("sys2", 2, ["subst-isoler"]), old("sys2", 2, ["combin", "fraction", "ordonner", "erreur"])]);
  add("sys2", 3, [old("sys2", 3, ["verif-param"]), old("sys2", 3, ["droite"]), old("sys2", 3, ["fracsys", "abonnement"])]);
  T12.sys2 = [["Vérifier un couple, nombre de solutions, paramètre", ["verif", "special", "verif-param"]], ["Résoudre par substitution", ["subst", "subst-x", "subst-isoler", "cinema", "piscine", "droite"]], ["Résoudre par combinaison (addition, multiplication)", ["addition", "combin", "fraction", "ordonner", "erreur", "fracsys", "abonnement"]]];
  add("sysprob", 1, [old("sysprob", 2, ["echange"]), old("sysprob", 2, ["melange"]), old("sysprob", 2, ["chiffres"]), old("sysprob", 2, ["courant"])]);
  add("sysprob", 2, [old("sysprob", 3, ["poches"]), old("sysprob", 3, ["fete"]), old("sysprob", 3, ["nombres"]), old("sysprob", 3, ["concentration"])]);
  add("sysprob", 3, [old("sysprob", 3, ["trains"]), old("sysprob", 3, ["concentration"]), chiffres3, old("sysprob", 3, ["poches"])]);
  T12.sysprob = [["Nombres (chiffres, sommes et différences)", ["chiffres", "nombres", "chiffres3"]], ["Quantités et prix (mélanges, concentrations, achats)", ["melange", "echange", "concentration", "fete"]], ["Situations qui changent (argent donné, vitesses)", ["courant", "trains", "poches"]]];
  C12L.sysprob = ["Commande inversée, mélange, chiffres, courant", "Argent donné, fête, nombres, concentrations", "Trains, concentrations, chiffres permutés"];
  add("sys3", 1, [old("sys3", 1, ["triangle", "chaine"]), old("sys3", 1, ["fratrie"]), old("sys3", 2, ["somme"])]);
  add("sys3", 2, [old("sys3", 2, ["gauss"]), old("sys3", 2, ["cafeteria"]), old("sys3", 3, ["parabole"]), old("sys3", 2, ["somme"])]);
  add("sys3", 3, [old("sys3", 3, ["gauss3"]), old("sys3", 3, ["basket"]), old("sys3", 3, ["parabole"]), old("sys3", 2, ["cafeteria"])]);
  T12.sys3 = [["Système triangulaire ou en chaîne (substitution)", ["triangle", "chaine"]], ["Élimination (Gauss), astuce de la somme", ["gauss", "gauss3", "somme"]], ["Problèmes à trois inconnues", ["fratrie", "cafeteria", "basket"]], ["Parabole par trois points", ["parabole"]]];
  C12L.sys3 = ["Triangulaire, en chaîne, fratrie, somme", "Gauss, cafétéria, parabole", "Gauss à coefficients quelconques, basket, parabole"];
  add("ineq", 1, [old("ineq", 2, ["deux-membres", "erreur"]), old("ineq", 2, ["fractions"]), old("ineq", 3, ["aucune-tous"])]);
  add("ineq", 2, [old("ineq", 2, ["parentheses"]), old("ineq", 3, ["double-negatif"]), old("ineq", 3, ["offres"]), old("ineq", 2, ["erreur"])]);
  add("ineq", 3, [ineqFrac2, old("ineq", 3, ["offres"]), old("ineq", 3, ["double-negatif"]), old("ineq", 2, ["parentheses"])]);
  T12.ineq = [["Résoudre (coefficient négatif : le sens change)", ["deux-membres", "parentheses", "erreur"]], ["Inéquations à fractions", ["fractions", "ineq-frac2"]], ["Double inégalité, aucune ou toutes les solutions", ["double-negatif", "aucune-tous"]], ["Problèmes (comparer des offres)", ["offres"]]];
  C12L.ineq = ["Deux membres, fraction, aucune ou tous", "Parenthèses, double inégalité, offres", "Deux fractions, offres, double inégalité"];
  T12.sysgraph = [["Lire la solution sur le graphique", ["lecture-general", "lecture", "bougies", "trois-droites", "demi-unites", "concourantes-lues"]], ["Calculer le point d'intersection", ["egaliser", "egaliser-frac", "concourantes"]], ["Parallèles ou confondues : paramètre, nombre de solutions", ["paralleles", "pente-lue-parallele", "propor", "confondues", "unique", "confondues2"]]];
  add("eqspec", 1, [old("eqspec", 1, ["indeterminee", "impossible", "xzero"]), old("eqspec", 2, ["parentheses"]), old("eqspec", 2, ["erreur"])]);
  add("eqspec", 2, [old("eqspec", 2, ["identite", "produits"]), old("eqspec", 1, ["unique"]), old("eqspec", 3, ["param-aucune"])]);
  add("eqspec", 3, [old("eqspec", 3, ["produits-unique"]), old("eqspec", 3, ["param-tous", "param-aucune"]), old("eqspec", 2, ["erreur"])]);
  T12.eqspec = [["Aucune solution, tous les nombres, x = 0 (cas directs)", ["indeterminee", "impossible", "unique", "xzero"]], ["Après développement (parenthèses, produits, identités)", ["parentheses", "identite", "produits", "produits-unique"]], ["Paramètre : aucune ou toutes les solutions", ["param-tous", "param-aucune"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.eqspec = ["Aucune, tous, x = 0, parenthèses, erreur", "Identités, produits, paramètre", "Produits à solution unique, paramètre, erreur"];
  add("affzero", 1, [old("affzero", 1, ["zero"]), old("affzero", 1, ["signe+"]), old("affzero", 1, ["bougie", "reservoir"])]);
  add("affzero", 2, [old("affzero", 2, ["zerofrac"]), old("affzero", 2, ["signe-", "large"]), old("affzero", 3, ["fg"])]);
  add("affzero", 3, [old("affzero", 3, ["develop"]), old("affzero", 3, ["trottinette"]), zeroFrac2, old("affzero", 3, ["fg"])]);
  T12.affzero = [["Zéro d'une fonction affine", ["zero", "zerofrac", "zero-frac2"]], ["Signe : résoudre f(x) > 0, f(x) ≤ 0", ["signe+", "signe-", "large", "develop"]], ["Problèmes, comparer f(x) et g(x)", ["bougie", "reservoir", "trottinette", "fg"]]];
  C12L.affzero = ["Zéro, signe, bougie, réservoir", "Zéro fractionnaire, coefficient négatif, f(x) > g(x)", "Développer, trottinette, zéro d'une somme de fractions"];
  add("sysineq", 1, [old("sysineq", 1, ["simple", "vide"]), old("sysineq", 2, ["double"]), old("sysineq", 2, ["notes"])]);
  add("sysineq", 2, [old("sysineq", 2, ["negatif"]), old("sysineq", 2, ["double"]), old("sysineq", 2, ["notes"]), old("sysineq", 3, ["fractions"])]);
  add("sysineq", 3, [old("sysineq", 3, ["rectangle"]), old("sysineq", 3, ["fractions", "trois"]), doubleFrac]);
  T12.sysineq = [["Système de deux inéquations (intersection)", ["simple", "vide", "negatif"]], ["Double inégalité", ["double", "double-frac"]], ["Plusieurs inéquations, fractions", ["fractions", "trois"]], ["Problèmes (notes, rectangle)", ["notes", "rectangle"]]];
  C12L.sysineq = ["Deux inéquations, sans solution, double, notes", "Sens retourné, double, notes, fractions", "Rectangle, trois inéquations, double inégalité à fraction"];

  globalThis.DEG12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => DEG12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
/* 02.12 (/contenu, 1re Collège « prête pour le test ») : 6. Calcul littéral (Ma1 ch. 6 ; référentiel 1.AL.01–03 ; épreuve
   regroupée 1MA2 et épreuve « calcul algébrique » 1MA2 d'un collègue : E6.1–E6.3). reduire, monomes, parenth, distrib, idrem,
   factor ne montent plus de niveau en 1re (UPC : niveaux 2 et 3 identiques) ; formes du 24.11 réparties par difficulté
   (techniques mélangées) ; 9 formes nouvelles : crochets imbriqués, quotient de produits de monômes, (ax + b)(c − dx) + k(x + e)²
   (E6.1), (x − a)(x + a)(x² + a²) (E6.3), (pa + q)² − (pa − q)², (2a + 1)(4a² + 1)(2a − 1) (E6.1), facteur commun
   parenthèse puis trinôme ((2x − 1)² + (2x − 1)(x² − 14), E6.2), mise en évidence puis carré parfait (27x³ + 36x² + 12x, E6.2),
   différence de deux carrés de binômes ((x − 5)² − (3x + 2)², E6.2). Les rattachements du référentiel restent vrais
   (factor@1 = mise en évidence : 1.AL.03a limité à ses formes dans src/ref_formes.js ; factor@3 = trinômes ; factor2@3 = groupements). */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
  /* polynôme en x (coefficients du plus haut degré au plus bas) : TeX et expression */
  const pT = (cs, v = "x") => { const n = cs.length - 1; let s = ""; cs.forEach((c, i) => { if (!c) return; const e = n - i, a = Math.abs(c), m = e === 0 ? String(a) : (a === 1 ? "" : a) + v + (e > 1 ? "^{" + e + "}" : ""); s += s ? (c < 0 ? " - " : " + ") + m : (c < 0 ? "-" : "") + m; }); return s || "0"; };
  const pE = (cs, v = "x") => { const n = cs.length - 1, t = []; cs.forEach((c, i) => { if (!c) return; const e = n - i; t.push("(" + c + ")" + (e ? "*" + v + (e > 1 ? "^" + e : "") : "")); }); return t.join("+") || "0"; };
  const mul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => (r[i + j] += a * b))); return r; };
  const addP = (p, q) => { const n = Math.max(p.length, q.length), P = Array(n - p.length).fill(0).concat(p), Q = Array(n - q.length).fill(0).concat(q); return P.map((a, i) => a + Q[i]); };
  const trim = (p) => { while (p.length > 1 && p[0] === 0) p = p.slice(1); return p; };
  const bT = (a, b, v = "x") => "(" + pT([a, b], v) + ")";
  const QX = (q, expr, sol, o = {}) => ({ q, spec: Object.assign({ kind: "expr", expr, form: o.form || "reduced" }, o.minFactors ? { minFactors: o.minFactors } : {}), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: o.canon });
  const Qv = (q, value, sol, o = {}) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => Math.abs(t.v - value) > 1e-9), ctx: o.ctx, co: [12] });
  const GX = (ask, expr, sol, form) => ({ ask, spec: { kind: "expr", expr, form: form || "reduced" }, sol });
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };

  /* ---------- formes nouvelles ---------- */
  const crochets3 = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 6), b = ri(2, 5), c = ri(2, 9), d = ri(2, 5), e = ri(2, 4), f = ri(2, 6), kx = a - (b + d - 1 - e), k0 = -(e * f - c); if (!kx || !k0) continue;
      return QX("Réduis : " + M(a + "x - \\left[" + b + "x - (" + c + " - " + d + "x) - \\left(x - " + e + "(" + f + " - x)\\right)\\right]"), pE([kx, k0]),
        "De l'intérieur vers l'extérieur : " + M("x - " + e + "(" + f + " - x) = " + pT([1 + e, -e * f])) + " ; crochet " + M(b + "x - " + c + " + " + d + "x - (" + pT([1 + e, -e * f]) + ") = " + pT([b + d - 1 - e, e * f - c])) + " ; " + M(a + "x - (" + pT([b + d - 1 - e, e * f - c]) + ") = " + pT([kx, k0])) + ".",
        { ctx: "crochets3", canon: pT([kx, k0]), guide: [GX("Parenthèse intérieure " + M("x - " + e + "(" + f + " - x)"), pE([1 + e, -e * f]), M(pT([1 + e, -e * f])) + "."), GX("Crochet réduit", pE([b + d - 1 - e, e * f - c]), M(pT([b + d - 1 - e, e * f - c])) + "."), GX("Résultat", pE([kx, k0]), M(pT([kx, k0])) + ".")],
          traps: [{ e: pE([a - (b - d - 1 - e), -(e * f + c)]), m: "Un « − » devant une parenthèse change TOUS les signes à l'intérieur." }] }); } return null; };
  const monomeQuot2 = () => { for (let t = 0; t < 40; t++) { const p = ri(2, 6), m = ri(1, 3), n = ri(1, 2), q = pk([-3, -2, 2, 3]), r = ri(1, 2), s = 1, dd = pk([2, 3, 4, 6]), u = ri(1, 3), w = ri(1, 2);
      const C = (p * q * q) / dd, A = m + 2 * r - u, B = n + 2 * s - w; if (!Number.isInteger(C) || A < 1 || B < 1 || Math.abs(C) === 1) continue;
      const mono = (c, x, y) => (c === 1 ? "" : c === -1 ? "-" : c) + "a" + (x > 1 ? "^{" + x + "}" : "") + (y ? "b" + (y > 1 ? "^{" + y + "}" : "") : ""), monoE = (c, x, y) => c + "*a^" + x + (y ? "*b^" + y : "");
      return QX("Simplifie (" + M("a") + " et " + M("b") + " non nuls) : " + M("\\frac{" + mono(p, m, n) + " \\cdot (" + mono(q, r, s) + ")^2}{" + mono(dd, u, w) + "}"), monoE(C, A, B),
        M("(" + mono(q, r, s) + ")^2 = " + mono(q * q, 2 * r, 2 * s)) + " ; numérateur " + M(mono(p * q * q, m + 2 * r, n + 2 * s)) + " ; on divise : " + M(mono(C, A, B)) + ".",
        { ctx: "monome-quot2", canon: mono(C, A, B), guide: [GX("Carré " + M("(" + mono(q, r, s) + ")^2"), monoE(q * q, 2 * r, 2 * s), M(mono(q * q, 2 * r, 2 * s)) + "."), GX("Résultat", monoE(C, A, B), M(mono(C, A, B)) + ".")],
          traps: [{ e: monoE((p * q * 2) / dd, A, B), m: "Le carré porte aussi sur le coefficient : " + M(q + "^2 = " + q * q) + "." }] }); } return null; };
  const epreuveDev = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 4), b = R.nz(-3, 3), c = ri(1, 4), d = ri(2, 4), k = pk([2, 3, -2]), e = R.nz(-4, 4);
      const P1 = mul([a, b], [-d, c]), P2 = mul([k], mul([1, e], [1, e])), S = trim(addP(P1, P2)); if (S.some((x) => Math.abs(x) > 60) || S.length < 2) continue;
      return QX("Développe et réduis : " + M(bT(a, b) + "(" + c + " - " + d + "x) " + (k < 0 ? "- " + -k : "+ " + k) + "(" + pT([1, e]) + ")^2"), pE(S),
        M(bT(a, b) + "(" + c + " - " + d + "x) = " + pT(P1)) + " ; " + M((k < 0 ? "-" + -k : k) + "(" + pT([1, e]) + ")^2 = " + k + "(" + pT([1, 2 * e, e * e]) + ") = " + pT(P2)) + " ; somme : " + M(pT(S)) + ".",
        { ctx: "epreuve-dev", canon: pT(S), guide: [GX("Premier produit", pE(P1), M(pT(P1)) + "."), GX("Deuxième terme", pE(P2), M(pT(P2)) + "."), GX("Somme réduite", pE(S), M(pT(S)) + ".")],
          traps: [{ e: pE(trim(addP(P1, [k, 0, k * e * e]))), m: "Le carré d'une somme a un double produit : " + M("(x" + sg(e) + ")^2 = x^2" + sg(2 * e) + "x + " + e * e) + "." }] }); } return null; };
  const produitIdentites = () => { const a = ri(1, 4), v = pk(["x", "a", "y"]), A4 = a ** 4;
    return QX("Développe et réduis : " + M("(" + v + " - " + a + ")(" + v + " + " + a + ")(" + v + "^2 + " + a * a + ")"), "(" + v + ")^4-" + A4,
      M("(" + v + " - " + a + ")(" + v + " + " + a + ") = " + v + "^2 - " + a * a) + ", puis " + M("(" + v + "^2 - " + a * a + ")(" + v + "^2 + " + a * a + ") = " + v + "^4 - " + A4) + ".",
      { ctx: "produit-identites", canon: v + "^4 - " + A4, guide: [GX("Produit des deux premiers facteurs", v + "^2-" + a * a, M(v + "^2 - " + a * a) + "."), GX("Résultat", v + "^4-" + A4, M(v + "^4 - " + A4) + ".")], traps: [{ e: v + "^4+" + A4, m: "C'est encore une identité (a − b)(a + b) = a² − b² : le signe est « − »." }] }); };
  const idremLettres = () => { const p = ri(2, 5), q = ri(1, 4), [u, w] = pk([["a", "b"], ["x", "y"], ["m", "n"]]), k = 4 * p * q;
    return QX("Développe et réduis : " + M("(" + p + u + " + " + (q === 1 ? "" : q) + w + ")^2 - (" + p + u + " - " + (q === 1 ? "" : q) + w + ")^2"), k + "*" + u + "*" + w,
      M(p * p + u + "^2 + " + 2 * p * q + u + w + " + " + (q * q === 1 ? "" : q * q) + w + "^2 - (" + p * p + u + "^2 - " + 2 * p * q + u + w + " + " + (q * q === 1 ? "" : q * q) + w + "^2) = " + k + u + w) + ".",
      { ctx: "idrem-lettres", canon: k + u + w, guide: [GX("Développe " + M("(" + p + u + " + " + (q === 1 ? "" : q) + w + ")^2"), p * p + "*" + u + "^2+" + 2 * p * q + "*" + u + "*" + w + "+" + q * q + "*" + w + "^2", M(p * p + u + "^2 + " + 2 * p * q + u + w + " + " + (q * q === 1 ? "" : q * q) + w + "^2") + "."), GX("Résultat", k + "*" + u + "*" + w, M(k + u + w) + ".")],
        traps: [{ e: "0", m: "Les doubles produits ne s'annulent pas : ils sont de signes contraires, on les SOUSTRAIT." }] }); };
  const identiteTriple = () => { const p = ri(2, 4), q = ri(1, 3), v = pk(["a", "x"]), A = p ** 4, B = q ** 4;
    return QX("Développe et réduis : " + M("(" + p + v + " + " + q + ")(" + p * p + v + "^2 + " + q * q + ")(" + p + v + " - " + q + ")"), A + "*" + v + "^4-" + B,
      "On regroupe les facteurs conjugués : " + M("(" + p + v + " + " + q + ")(" + p + v + " - " + q + ") = " + p * p + v + "^2 - " + q * q) + ", puis " + M("(" + p * p + v + "^2 - " + q * q + ")(" + p * p + v + "^2 + " + q * q + ") = " + A + v + "^4 - " + B) + ".",
      { ctx: "identite-triple", canon: A + v + "^4 - " + B, guide: [GX("Produit des facteurs conjugués", p * p + "*" + v + "^2-" + q * q, M(p * p + v + "^2 - " + q * q) + "."), GX("Résultat", A + "*" + v + "^4-" + B, M(A + v + "^4 - " + B) + ".")], traps: [{ e: A + "*" + v + "^4+" + B, m: "Différence de deux carrés : le signe est « − »." }] }); };
  const parentheseMax = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 3), b = R.nz(-4, 4), r1 = R.nz(-6, 6), r2 = R.nz(-6, 6); if (r1 === r2 || r1 === -r2) continue; // (ax + b)² + (ax + b)(x² + px + q') = (ax + b)(x² + (p + a)x + q' + b) = (ax + b)(x − r1)(x − r2)
      const s = -(r1 + r2), pr = r1 * r2, p = s - a, qq = pr - b; if (!p || !qq) continue; const tri = [1, p, qq];
      const E = "(" + a + "*x+(" + b + "))*(x-(" + r1 + "))*(x-(" + r2 + "))";
      return QX("Factorise au maximum : " + M(bT(a, b) + "^2 + " + bT(a, b) + "(" + pT(tri) + ")"), E,
        "Facteur commun " + M(bT(a, b)) + " : " + M(bT(a, b) + "\\left[" + bT(a, b) + " + " + pT(tri) + "\\right] = " + bT(a, b) + "(" + pT([1, s, pr]) + ")") + " ; somme " + M(s) + ", produit " + M(pr) + " : " + M(bT(a, b) + bT(1, -r1) + bT(1, -r2)) + ".",
        { ctx: "parenthese-max", form: "product", minFactors: 3, canon: bT(a, b) + bT(1, -r1) + bT(1, -r2), guide: [GX("Après la mise en évidence de " + M(bT(a, b)) + ", deuxième facteur réduit", pE([1, s, pr]), M(pT([1, s, pr])) + "."), GX("Factorisation complète", E, M(bT(a, b) + bT(1, -r1) + bT(1, -r2)) + ".", "product")],
          traps: [{ e: "(" + a + "*x+(" + b + "))*(" + pE([1, s, pr]) + ")", m: "Le trinôme se factorise encore (somme et produit)." }] }); } return null; };
  const evidenceCarre = () => { for (let t = 0; t < 30; t++) { const k = ri(2, 4), a = ri(1, 3), b = R.nz(-3, 3), P = mul([k, 0], mul([a, b], [a, b])); if (a > 1 && b % a === 0 || a > 1 && a % Math.abs(b) === 0 && Math.abs(b) > 1) continue;
      return QX("Factorise au maximum : " + M(pT(P)), k + "*x*(" + a + "*x+(" + b + "))^2", "Mise en évidence de " + M(k + "x") + " : " + M(k + "x(" + pT([a * a, 2 * a * b, b * b]) + ")") + ", puis carré parfait : " + M(k + "x" + bT(a, b) + "^2") + ".",
        { ctx: "evidence-carre", form: "product", minFactors: 2, canon: k + "x" + bT(a, b) + "^2", guide: [GX("Facteur commun", k + "*x", M(k + "x") + ".", "product"), GX("Factorisation complète", k + "*x*(" + a + "*x+(" + b + "))^2", M(k + "x" + bT(a, b) + "^2") + ".", "product")],
          traps: [{ e: k + "*x*(" + pE([a * a, 2 * a * b, b * b]) + ")", m: "La parenthèse est un carré parfait : elle se factorise encore." }] }); } return null; };
  const diffCarresBinomes = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 3), b = R.nz(-6, 6), c = ri(1, 4), d = R.nz(-5, 5); if (a === c || b === d) continue; // (ax + b)² − (cx + d)² = ((a − c)x + b − d)((a + c)x + b + d)
      const f1 = [a - c, b - d], f2 = [a + c, b + d]; if (!f1[0] || !f2[1] || f1.every((x) => x % 2 === 0)) continue; const E = "(" + pE(f1) + ")*(" + pE(f2) + ")";
      return QX("Factorise : " + M(bT(a, b) + "^2 - " + bT(c, d) + "^2") + ". Réduis chaque facteur.", E,
        M("A^2 - B^2 = (A - B)(A + B)") + " : " + M("\\left[" + bT(a, b) + " - " + bT(c, d) + "\\right]\\left[" + bT(a, b) + " + " + bT(c, d) + "\\right] = (" + pT(f1) + ")(" + pT(f2) + ")") + ".",
        { ctx: "diff-carres-binomes", form: "product", canon: "(" + pT(f1) + ")(" + pT(f2) + ")", guide: [GX("Premier facteur " + M("A - B") + " réduit", pE(f1), M(pT(f1)) + "."), GX("Factorisation", E, M("(" + pT(f1) + ")(" + pT(f2) + ")") + ".", "product")],
          traps: [{ e: "(" + pE([a - c, b + d]) + ")*(" + pE(f2) + ")", m: "Dans " + M("A - B") + ", le « − » porte sur toute la parenthèse " + M(bT(c, d)) + "." }] }); } return null; };

  /* ---------- niveaux et techniques ---------- */
  add("reduire", 1, [old("reduire", 2, ["x2", "desordre"]), old("reduire", 2, ["decimaux"]), old("reduire", 2, ["xy"]), old("reduire", 3, ["fractions"])]);
  add("reduire", 2, [old("reduire", 3, ["erreur"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["fractions"]), old("reduire", 2, ["xy"])]);
  add("reduire", 3, [old("reduire", 3, ["fractions-binomes"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["erreur"]), crochets3]);
  T12.reduire = [["Réduire et ordonner (une lettre, décimaux)", ["x2", "desordre", "decimaux", "erreur", "crochets3"]], ["Plusieurs lettres", ["xy", "a2b"]], ["Fractions (une seule fraction)", ["fractions", "fractions-binomes"]]];
  C12L.reduire = ["Réduire, ordonner, deux lettres, fractions", "Erreur, a²b, fractions", "Une seule fraction, crochets imbriqués"];
  add("monomes", 1, [old("monomes", 2, ["deuxlettres", "carre"]), old("monomes", 3, ["quotient"]), old("monomes", 2, ["erreur"])]);
  add("monomes", 2, [old("monomes", 2, ["trois"]), old("monomes", 3, ["manquant"]), old("monomes", 3, ["racine"]), old("monomes", 3, ["quotient"])]);
  add("monomes", 3, [monomeQuot2, old("monomes", 3, ["racine"]), old("monomes", 2, ["trois"]), old("monomes", 3, ["manquant"])]);
  T12.monomes = [["Produits et puissances de monômes", ["deuxlettres", "carre", "trois"]], ["Quotients, monôme manquant", ["quotient", "manquant", "monome-quot2"]], ["Racine carrée d'un monôme", ["racine"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.monomes = ["Produits, carrés, quotient, erreur", "Trois facteurs, monôme manquant, racine", "Quotient d'un produit avec carré, racine"];
  add("parenth", 1, [old("parenth", 2, ["oppose", "opposes"]), old("parenth", 2, ["trois"]), old("parenth", 3, ["erreur"])]);
  add("parenth", 2, [old("parenth", 3, ["crochets", "emboite"]), old("parenth", 2, ["opposes"]), old("parenth", 3, ["erreur"])]);
  add("parenth", 3, [crochets3, old("parenth", 3, ["crochets", "emboite"]), old("parenth", 3, ["erreur"]), old("parenth", 2, ["opposes"])]);
  T12.parenth = [["Opposé d'une parenthèse", ["oppose", "opposes"]], ["Plusieurs parenthèses, crochets imbriqués", ["trois", "crochets", "emboite", "crochets3"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.parenth = ["Opposés, trois parenthèses, erreur", "Crochets, parenthèses emboîtées", "Crochets à trois étages"];
  add("distrib", 1, [old("distrib", 2, ["trinome", "erreur"]), old("distrib", 2, ["double", "double2"]), old("distrib", 2, ["deuxsimples"])]);
  add("distrib", 2, [old("distrib", 3, ["dec-deux", "troisdev"]), old("distrib", 3, ["deuxlettres"]), old("distrib", 3, ["difference"])]);
  add("distrib", 3, [old("distrib", 3, ["degre3"]), old("distrib", 3, ["deuxdev"]), old("distrib", 3, ["difference"]), epreuveDev]);
  T12.distrib = [["Simple distributivité", ["trinome", "erreur"]], ["Double distributivité", ["double", "double2"]], ["Développer et réduire une somme de produits", ["deuxsimples", "dec-deux", "troisdev", "deuxdev", "epreuve-dev"]], ["Plusieurs lettres, degré 3", ["deuxlettres", "degre3"]], ["Différence de deux produits", ["difference"]]];
  C12L.distrib = ["Simple et double distributivité, deux produits", "Décimaux, trois produits, deux lettres, différence", "Degré 3, produit et carré (épreuve), différence"];
  add("idrem", 1, [old("idrem", 2, ["diff2", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"])]);
  add("idrem", 2, [old("idrem", 2, ["deuxlettres"]), old("idrem", 3, ["mental", "racines"]), old("idrem", 3, ["diffcarres"])]);
  add("idrem", 3, [old("idrem", 3, ["racines"]), produitIdentites, idremLettres, old("idrem", 3, ["completer"])]);
  T12.idrem = [["Développer (a ± b)² et (a + b)(a − b)", ["diff2", "coef", "deuxlettres", "produit-identites"]], ["Calcul mental, racines", ["mental", "racines"]], ["Différence de carrés développée, compléter", ["diffcarres", "completer", "idrem-lettres"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.idrem = ["Carrés, conjugués, compléter, erreur", "Deux lettres, calcul mental, racines, différence", "Racines, (x − a)(x + a)(x² + a²), (pa + q)² − (pa − q)²"];
  add("polyop", 1, [old("polyop", 1, ["moins-parenthese", "double-distrib"]), old("polyop", 1, ["identite-carre", "identite-diff"]), old("polyop", 2, ["difference-carres"])]);
  add("polyop", 2, [old("polyop", 2, ["cubique"]), old("polyop", 2, ["erreur"]), old("polyop", 2, ["carre-moins-produit", "difference-carres"])]);
  add("polyop", 3, [old("polyop", 3, ["trois-facteurs"]), old("polyop", 3, ["cube", "identite-x2"]), identiteTriple, old("polyop", 2, ["erreur"])]);
  T12.polyop = [["Distributivité (simple, double, degré 3)", ["moins-parenthese", "double-distrib", "cubique"]], ["Identités remarquables", ["identite-carre", "identite-diff", "identite-x2", "cube", "identite-triple"]], ["Développer et réduire une combinaison", ["difference-carres", "carre-moins-produit", "trois-facteurs"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.polyop = ["Distributivité, identités, différence de carrés", "Degré 3, carré moins produit, erreur", "Trois facteurs, cubes, (2a + 1)(4a² + 1)(2a − 1)"];
  add("factor", 1, [old("factor", 2, ["lettre2", "parenthese"]), old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["carre2"]), old("factor", 2, ["trinome-pos", "trinome"]), old("factor", 2, ["methode", "erreur-mise"])]);
  add("factor", 2, [old("factor", 3, ["trinome-complete"]), old("factor", 3, ["maximal", "maximal-carre"]), old("factor", 3, ["erreur"]), old("factor", 2, ["parenthese"])]);
  add("factor", 3, [old("factor", 3, ["trinome-max"]), old("factor", 3, ["cube", "binome-identite"]), parentheseMax, old("factor", 3, ["erreur"])]);
  T12.factor = [["Mettre en évidence un facteur commun (monôme, parenthèse)", ["lettre2", "parenthese", "parenthese-max"]], ["Factoriser une différence de deux carrés", ["diffcarres2", "diffcarres-inv"]], ["Reconnaître et factoriser un carré parfait", ["carre2"]], ["Factoriser un trinôme x² + sx + p (somme et produit)", ["trinome-pos", "trinome", "trinome-complete"]], ["Factoriser au maximum (plusieurs étapes)", ["maximal", "maximal-carre", "trinome-max", "cube", "binome-identite"]], ["Choisir la méthode, trouver l'erreur", ["methode", "erreur-mise", "erreur"]]];
  C12L.factor = ["Facteur commun, identités, trinôme, quelle méthode ?", "Compléter un trinôme, factoriser au maximum, erreur", "Trinôme après mise en évidence, cubes, (A)² − B², parenthèse commune"];
  add("factor2", 1, [old("factor2", 1, ["mise-en-evidence"]), old("factor2", 1, ["diff-carres", "carre-parfait"]), old("factor2", 2, ["somme-produit"])]);
  add("factor2", 2, [old("factor2", 2, ["diff-carres-bloc"]), old("factor2", 2, ["evidence-puis-diff"]), old("factor2", 2, ["somme-produit"]), evidenceCarre]);
  add("factor2", 3, [old("factor2", 3, ["groupement"]), old("factor2", 3, ["non-unitaire"]), old("factor2", 3, ["x4"]), diffCarresBinomes]);
  T12.factor2 = [["Mise en évidence (puis identité)", ["mise-en-evidence", "evidence-puis-diff", "evidence-carre"]], ["Identités (différence de carrés, carré parfait)", ["diff-carres", "carre-parfait", "diff-carres-bloc", "x4", "diff-carres-binomes"]], ["Trinômes (somme-produit, coefficient non unitaire)", ["somme-produit", "non-unitaire"]], ["Groupements", ["groupement"]]];
  C12L.factor2 = ["Facteur commun, identités, somme-produit", "(A)² − c², évidence puis identité, 27x³ + 36x² + 12x", "Groupements, trinôme non unitaire, x⁴ − 1, (ax + b)² − (cx + d)²"];

  globalThis.LIT12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => LIT12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
