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
// @chapitre rel arith fracper puiss sci racprop fracops ratden — 1. Nombres (08.12, chapitres à la demande : build.py)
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
      return Qv("Quel est le " + M(n) + "e chiffre après la virgule dans l'écriture décimale de " + M("\\frac{" + p + "}{" + q + "}") + " ?", v, M("\\frac{" + p + "}{" + q + "} = 0{,}" + OV(ds.join(""))) + " (période de " + L + " chiffres). " + M(n + " = " + L + " \\cdot " + Math.floor(n / L) + " + " + (n % L)) + (n % L === 0 ? " : reste 0, c'est le dernier chiffre de la période, " : " : c'est le " + (n % L) + "e chiffre de la période, ") + M(v) + "." /* 13.12 (lecture critique 1re C ch. 1, n° 4) : vraie division euclidienne (reste < L), « 951 = 3 · 316 + 3 » avant */,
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
        { ctx: "per-mixte3", canon: fC(f), guide: [GS(M("1000x - 10x = 990x") + " = ?", N, M((e * 1000 + a * 100 + bc) + " - " + (e * 10 + a) + " = " + N) + "."), GS("Fraction irréductible ?", fv(f), M(fT(f)) + ".")], traps: [TR((e * 1000 + a * 100 + bc - e * 10 - a) / 999, "La période commence au 2e chiffre après la virgule : on soustrait \\(10x\\), et \\(1000x - 10x = 990x\\).")] }); } return null; };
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
  /* 02.12 (décision n° 2 de l'enseignant) : l'élève ÉCRIT l'expression a^m b^n (réponse expr réduite, exposants négatifs
     acceptés : a^-3 b^4), plus « (m ; n) ». */
  const QL = (q, A, B, sol, o) => { const E = "a^(" + A + ")*b^(" + B + ")", T = "a^{" + A + "} b^{" + B + "}";
    return { q, spec: { kind: "expr", expr: E, form: "reduced" }, sol, guide: o.guide.concat([{ ask: "Écris le résultat sous la forme " + M("a^{m} b^{n}") + " :", spec: { kind: "expr", expr: E, form: "reduced" }, sol: M(T) + "." }]), traps: o.traps || [], ctx: o.ctx, co: [12], canon: T }; };
  const lettres = (quot) => () => { for (let t = 0; t < 40; t++) {
      if (!quot) { const m = R.nz(-3, 4), n = R.nz(-3, 3), k = ri(2, 3), p = R.nz(-5, 4), q = R.nz(-4, 5), A = m * k + p, B = n * k + q; if ([m, n, p, q].includes(1) || A === 0 || B === 0 || Math.abs(A) === 1 || Math.abs(B) === 1) continue;
        return QL("Simplifie " + M("\\left(a^{" + m + "} b^{" + n + "}\\right)^{" + k + "} \\cdot a^{" + p + "} b^{" + q + "}") + " (" + M("a") + " et " + M("b") + " non nuls). Écris le résultat sous la forme " + M("a^{m} b^{n}") + " (exposants entiers, éventuellement négatifs).", A, B,
          M("a^{" + m * k + "} b^{" + n * k + "} \\cdot a^{" + p + "} b^{" + q + "} = a^{" + A + "} b^{" + B + "}") + ".", { ctx: "lettres",
            guide: [GS("Exposant de " + M("a") + " dans " + M("\\left(a^{" + m + "}\\right)^{" + k + "}") + " ?", m * k, M(m + " \\cdot " + k + " = " + m * k) + "."), GS("Exposant de " + M("a") + " au total ?", A, M(m * k + " + " + par(p) + " = " + A) + "."), GS("Exposant de " + M("b") + " au total ?", B, M(n * k + " + " + par(q) + " = " + B) + ".")],
            traps: [{ e: "a^(" + (m + k + p) + ")*b^(" + (n + k + q) + ")", m: "Puissance d'une puissance : on MULTIPLIE les exposants, " + M("\\left(a^{" + m + "}\\right)^{" + k + "} = a^{" + m * k + "}") + "." }] }); }
      const m = R.nz(-3, 3), n = R.nz(-2, 4), k = ri(2, 3), p = R.nz(-3, 4), q = R.nz(-3, 3), A = m * k - p, B = n * k - q; if ([m, n, p, q].includes(1) || A === 0 || B === 0 || Math.abs(A) === 1 || Math.abs(B) === 1) continue;
      return QL("Simplifie " + M("\\frac{\\left(a^{" + m + "} b^{" + n + "}\\right)^{" + k + "}}{a^{" + p + "} b^{" + q + "}}") + " (" + M("a") + " et " + M("b") + " non nuls). Écris le résultat sous la forme " + M("a^{m} b^{n}") + " (exposants entiers, éventuellement négatifs).", A, B,
        M("\\frac{a^{" + m * k + "} b^{" + n * k + "}}{a^{" + p + "} b^{" + q + "}} = a^{" + m * k + " - " + par(p) + "} b^{" + n * k + " - " + par(q) + "} = a^{" + A + "} b^{" + B + "}") + ".", { ctx: "lettres-quot",
          guide: [GS("Exposant de " + M("a") + " au numérateur ?", m * k, M(m * k) + "."), GS("Exposant de " + M("a") + " après division ?", A, M(m * k + " - " + par(p) + " = " + A) + "."), GS("Exposant de " + M("b") + " après division ?", B, M(n * k + " - " + par(q) + " = " + B) + ".")],
          traps: [{ e: "a^(" + (m * k + p) + ")*b^(" + (n * k + q) + ")", m: "Diviser par " + M("a^{" + p + "}") + " : on SOUSTRAIT son exposant." }] }); } return null; };
  const sommeEgale = () => { const B = pk([2, 3, 5]), n = ri(5, 30), k = B;
    return Qv("Complète : " + M(Array(k).fill(B + "^{" + n + "}").join(" + ") + " = " + B + "^{\\square}") + ". Quel est l'exposant ?", n + 1, M(k + " \\cdot " + B + "^{" + n + "} = " + B + " \\cdot " + B + "^{" + n + "} = " + B + "^{" + (n + 1) + "}") + ".",
      { ctx: "somme-egale", guide: [GS("Combien de termes " + M(B + "^{" + n + "}") + " ?", k, M(k) + ", c'est-à-dire " + M(B) + "."), GS("Exposant ?", n + 1, M(B + " \\cdot " + B + "^{" + n + "} = " + B + "^{" + (n + 1) + "}") + ".")], traps: [TR(n * k, "On additionne des puissances égales : " + k + " fois la même, pas une puissance de puissance."), TR(n, "La somme n'est pas égale à un seul terme.")] }); };
  const miseEnEvidence = () => { const B = pk([2, 3]), n = ri(5, 40), a = ri(1, 3), b = pk([-1, 1]), c = ri(1, 2), num = B ** (a + c) + b * B ** c, v = num; // (B^{n+a} ± B^n) / B^{n-c}
    return Qv("Calcule sans calculatrice : " + M("\\frac{" + B + "^{" + (n + a) + "} " + (b < 0 ? "-" : "+") + " " + B + "^{" + n + "}}{" + B + "^{" + (n - c) + "}}"), v,
      "On met " + M(B + "^{" + n + "}") + " en évidence : " + M("\\frac{" + B + "^{" + n + "}(" + B + "^{" + a + "} " + (b < 0 ? "-" : "+") + " 1)}{" + B + "^{" + (n - c) + "}} = " + B + "^{" + c + "} \\cdot " + (B ** a + b) + " = " + v) + ".",
      { ctx: "mise-en-evidence", guide: [GS("Mets " + M(B + "^{" + n + "}") + " en évidence : " + M(B + "^{" + a + "} " + (b < 0 ? "-" : "+") + " 1") + " = ?", B ** a + b, M(B ** a + b) + "."), GS(M("\\frac{" + B + "^{" + n + "}}{" + B + "^{" + (n - c) + "}}") + " = ?", B ** c, M(B + "^{" + c + "} = " + B ** c) + "."), GS("Résultat ?", v, M(v) + ".")],
        traps: [TR(B ** (a + c), "Tu as oublié un terme : le numérateur en a deux, et chacun se divise par " + M(B + "^{" + (n - c) + "}") + " (ou mets d'abord " + M(B + "^{" + n + "}") + " en évidence)."), /* 14.12 (lecteur critique 12 ch1) : « pas terme à terme » était faux, (a + b)/c = a/c + b/c */ TR(B ** a + b, "Il reste " + M(B + "^{" + n + "} : " + B + "^{" + (n - c) + "} = " + B ** c) + ".")] }); };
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
    return Qv("La lumière parcourt environ " + M("3 \\cdot 10^{5}") + " km par seconde. La distance de la Terre " + aArt(nom) + " vaut environ " + M(sciT(d)) + " km. Combien de secondes la lumière met-elle pour parcourir cette distance ? " + (v < 10 ? "Arrondis au dixième." : "Arrondis à l'unité."), vv,
      M("t = \\frac{d}{v} = \\frac{" + sciT(d) + "}{3 \\cdot 10^{5}} \\approx " + D(vv)) + " s.", { ctx: "lumiere", round: rd, guide: [GS("Durée = distance ÷ vitesse, en secondes ?", vv, M(D(vv)) + " s.", rd)], traps: [TR(Math.round(d / 3e8 * 1000) / 1000, "Distance en km et vitesse en km/s : pas de conversion en mètres.")] }); };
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
        { ctx, radical: true, canon: (d3 === 1 ? p3 + "√" + c : p3 + "√" + c + "/" + d3), guide: [GS("Largeur = aire ÷ longueur ; dénominateur après multiplication par " + M("\\sqrt{" + c + "}") + " ?", b * c, M(b * c) + "."), GSR("Largeur ?", val3, M(tx3) + " cm.")], traps: [TR(A * b * Math.sqrt(c), "Largeur = aire DIVISÉE par la longueur.")] }); } return null; };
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
// @chapitre ensembles tradalg contrex demoalg implication — 2. Ensembles, 3. Argumenter (08.12, chapitres à la demande : build.py)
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
  add("ensembles", 1, [old("ensembles", 1, ["ecrire-int"]), old("ensembles", 1, ["compte-ferme", "compte-ouvert"]), old("ensembles", 1, ["plus-grand-entier", "plus-petit-entier"]), old("ensembles", 2, ["inter"]), classer(1), old("ensembles", 2, ["union", "complement"])]); /* 13.12 (/contenu, audit 1re) : union, complement (une lecture) N2 → N1 ; venn (modéliser) N2 → N3 ; double-ineq seulement au N2 */
  add("ensembles", 2, [old("ensembles", 2, ["inter-compte"]), difference, classer(2), old("ensembles", 3, ["double-ineq"])]);
  /* 13.12 (/contenu, audit 1re, vrais N3) : problème inverse sur une intersection d'intervalles. */
  const interParam = () => { for (let t = 0; t < 30; t++) { const b = R.int(8, 14), c = R.int(-3, 3), n = R.int(4, 7), a = b - n + 1, d = b + R.int(3, 8); if (a <= c + 1) continue;
      return Qv("Pour quel entier " + M("a") + " (avec " + M("a > " + (c + 1)) + ") l'ensemble " + M("[a \\,;\\, " + b + "] \\cap \\,]" + c + " \\,;\\, " + d + "[") + " contient-il exactement " + M(n) + " nombres entiers ?", a,
        "Comme " + M("a > " + (c + 1)) + ", l'intersection est " + M("[a \\,;\\, " + b + "]") + " (" + M(b + " < " + d) + "). Elle contient les entiers de " + M("a") + " à " + M(b) + ", soit " + M(b + " - a + 1") + " entiers : " + M(b + " - a + 1 = " + n) + ", donc " + M("a = " + a) + ".",
        { ctx: "inter-param", guide: [GS("Plan : écrire l'intersection, puis compter ses entiers en fonction de " + M("a") + ". Borne de droite de l'intersection ?", b, M(b) + " (car " + M(b + " < " + d) + ")."), GS("Nombre d'entiers de " + M("a") + " à " + M(b) + " : " + M(b + " - a + 1 = " + n) + ". " + M("a") + " = ?", a, M("a = " + a) + ".")],
          traps: [TR(b - n, "De a à " + b + " compris, il y a " + b + " − a + 1 entiers (les deux bornes comptent)."), TR(d - n, "La borne de droite de l'intersection est " + b + ", pas " + d + ".")] }); } return null; };
  add("ensembles", 3, [old("ensembles", 3, ["distance"]), old("ensembles", 3, ["inter-infini"]), venn(3), venn(2), interParam]);
  T12.ensembles = [["Intervalles : écrire, lire, compter les entiers", ["ecrire-int", "compte-ferme", "compte-ouvert", "plus-grand-entier", "plus-petit-entier"]], ["Intersection, réunion, différence, complémentaire", ["inter", "inter-compte", "union", "complement", "difference", "inter-infini", "inter-param"]], ["Inégalités et distance → intervalle", ["double-ineq", "distance"]], ["Ensembles de nombres ℕ, ℤ, ℚ, ℝ", ["classer", "classer2"]], ["Diagrammes de Venn (dénombrer)", ["venn", "venn-deux"]]];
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
  add("tradalg", 1, [old("tradalg", 1, TA.filter((c) => !["carre-impair", "produit-pairs"].includes(c))), old("tradalg", 2, ["diff-carres"])]); /* 13.12 (/contenu, audit 1re) : diff-carres (expression donnée) N2 → N1 ; carre-impair, produit-pairs (traduire puis identité), reste, unites (deux étapes) N1 → N2 ; diff-renverse2 et somme-renverse seulement au N3 */
  add("tradalg", 2, [old("tradalg", 2, ["moyenne-consecutifs", "multiples-consecutifs"]), old("tradalg", 2, ["reste-double"]), old("tradalg", 1, ["carre-impair", "produit-pairs"]), old("tradalg", 1, ["reste"]), old("tradalg", 1, ["unites"])]);
  add("tradalg", 3, [old("tradalg", 3, ["quotient-reste-max", "quotient-reste-nb"]), old("tradalg", 3, ["diff-renverse2", "diff-renverse3", "somme-renverse"]), old("tradalg", 3, ["impairs-somme", "trois-chiffres"])]);
  /* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme ») : contrex au N1 = reconnaître un contre-exemple
     parmi quatre nombres (une vérification) ; chercher soi-même un contre-exemple ou compter les contre-exemples passe au N2. */
  const lequelContre = () => { const [aff, ok, bad, why] = pk([
      ["« Tout nombre premier est impair. »", 2, [3, 5, 7, 11, 13], "2 est premier et pair."],
      ["« Le carré d'un nombre est toujours plus grand que ce nombre. »", "\\frac{1}{2}", [2, 3, 5, 10], "(1/2)² = 1/4, plus petit que 1/2."],
      ["« Tout multiple de 3 est impair. »", 6, [3, 9, 15, 21], "6 est un multiple de 3, et il est pair."],
      ["« Un nombre divisible par 2 et par 4 est divisible par 8. »", 12, [8, 16, 24, 40], "12 est divisible par 2 et par 4, mais pas par 8."],
      ["« La somme de deux nombres premiers est paire. »", "2 + 3", ["3 + 5", "5 + 7", "3 + 7", "7 + 11"], "2 + 3 = 5 est impair."]]);
    const opts = sh([[ok, true]].concat(sh(bad.slice()).slice(0, 3).map((b) => [b, false])));
    const k = opts.findIndex((o) => o[1]) + 1;
    return Object.assign(Qv("Affirmation : " + aff + " Lequel de ces exemples est un contre-exemple ?" + opts.map((o, i) => "<br>(" + (i + 1) + ") " + M(String(o[0]))).join("") + "<br>Écris son numéro.", k,
      "Un contre-exemple vérifie l'hypothèse mais pas la conclusion : " + why, { ctx: "lequel-contre", traps: opts.map((o, i) => (o[1] ? null : TR(i + 1, "Cet exemple vérifie l'affirmation : ce n'est pas un contre-exemple."))).filter(Boolean) }), { choix: 4, shownOk: true }); };
  add("contrex", 1, [old("contrex", 1, ["lequel-pair4"]), old("contrex", 1, ["lequel-sq"]), lequelContre]); /* 13.12 soir : premier-*, multiple-produit, compter-ce-* → N2 */
  add("contrex", 2, [old("contrex", 2, ["compter-ce-*"]), old("contrex", 2, ["si-premier-*"]), old("contrex", 2, ["lesquelles-fausses"]), old("contrex", 1, ["premier-*", "multiple-produit"])]);
  add("contrex", 3, [old("contrex", 3, ["ce-cxx", "ce-cx", "ce-x3"]), old("contrex", 3, ["m-consecutifs"]), old("contrex", 3, ["existe-*"])]); /* 13.12 (/contenu, audit 1re) : si-premier-* (un contre-exemple, grille démonstration : N2) seulement au N2 */
  const TT = {
    tradalg: [["Écrire un pair, un impair, des consécutifs avec une lettre (et réduire)", TA.concat(["moyenne-consecutifs", "multiples-consecutifs", "diff-carres"])],
      ["Restes de divisions euclidiennes en langage algébrique", ["reste", "reste-double", "quotient-reste-max", "quotient-reste-nb"]],
      ["Chiffre des unités, nombres renversés (10k + c, 10a + b)", ["unites", "diff-renverse2", "diff-renverse3", "somme-renverse"]],
      ["Résoudre un problème d'entiers en le traduisant", ["impairs-somme", "trois-chiffres"]]],
    contrex: [["Trouver le plus petit contre-exemple", ["premier-*", "multiple-produit", "si-premier-*"]], ["Reconnaître un contre-exemple, des conjectures fausses", ["lequel-*", "lesquelles-fausses"]], ["Compter ou décrire tous les contre-exemples", ["compter-ce-*", "ce-cxx", "ce-cx", "ce-x3", "m-consecutifs"]], ["Existe-t-il ? Prouver ou réfuter", ["existe-*"]]],
    implication: [["Réciproque et contraposée : les écrire, compter les vraies", ["reconnaitre-rec", "reconnaitre-contra", "compte-*"]], ["Quelles implications sont vraies ? (équivalence)", ["sens-*", "multiples-ab", "reels-*"]], ["Raisonnements de la vie courante", ["vie-*"]], ["Nier une proposition (et, ou, si… alors)", ["negation-*"]], ["Contre-exemple à une réciproque, démontrer par la contraposée", ["ce-reciproque", "contraposee-*", "preuve-multiple"]]] };
  for (const id of Object.keys(TT)) T12[id] = TT[id];

  /* 18.12 (/contenu N3 1re, MUST 3 ; rapport tools/archive/contenu_n3_1c_18-12.md) : vrais N3 d'implication (aucun selon la règle : QCM ou deux
     étapes) : démonstration directe saisie par ses coefficients (E3.5), contre-exemples comptés (hypothèse « et » = multiple du PPMC ; réciproque).
     Plan en 1re étape ; entrée VARX de 1re (co [12]) au N3, à côté de GEN. */
  const PLN = (f, good, b1, b2) => () => { const q = f(); if (!q) return null; const o = [good, b1, b2].map((t) => [R.rand(), t]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = o.indexOf(good) + 1;
    q.guide = [{ ask: "Plan ? Tape " + o.map((t, i) => (i + 1) + " pour « " + t + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: "On " + good + "." }].concat(q.guide || []); return q; };
  const lcm2 = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return (a * b) / x; };
  const preuveMult = () => { const [m, r, s, t] = pk([[8, 3, 1, 1], [8, 5, 1, 3], [6, 5, 1, 4], [12, 5, 1, 2], [12, 7, 1, 4], [10, 4, 6, 1], [9, 4, 7, 1], [5, 2, -1, 1], [5, 3, -1, 2], [13, 5, -1, 2], [7, 3, 2, 1], [7, 4, 2, 2], [11, 4, 5, 1]]), a = 2 * r, ex = "n^2" + (s < 0 ? " + " + -s : " - " + s);
    return { q: "Démontre : « si " + M("n - " + r) + " est un multiple de " + M(m) + ", alors " + M(ex) + " est un multiple de " + M(m) + " » (" + M("n") + " entier). Écris " + M("n") + " avec un entier " + M("k") + ", développe, puis mets " + M(m) + " en évidence : " + M(ex + " = " + m + "(" + m + "k^2 + ak + b)") + ". Donne " + M("a") + " et " + M("b") + " : « a ; b ».",
      spec: { kind: "pair", values: [a, t] }, ctx: "preuve-multiple", co: [12], canon: a + " ; " + t,
      sol: "Hypothèse : " + M("n = " + m + "k + " + r) + ". " + M(ex + " = " + m * m + "k^2 + " + 2 * m * r + "k + " + r * r + (s < 0 ? " + " + -s : " - " + s) + " = " + m * m + "k^2 + " + 2 * m * r + "k + " + m * t + " = " + m + "(" + m + "k^2 + " + a + "k + " + t + ")") + " : c'est un multiple de " + M(m) + ". " + M("a = " + a) + ", " + M("b = " + t) + ".",
      guide: [{ ask: "Traduis l'hypothèse : " + M("n = " + m + "k + c") + ". " + M("c") + " = ?", spec: { kind: "value", value: r }, sol: M("n = " + m + "k + " + r) + "." }, GS("En développant " + M("(" + m + "k + " + r + ")^2" + (s < 0 ? " + " + -s : " - " + s)) + " : coefficient de " + M("k") + " ?", 2 * m * r, M(2 + " \\cdot " + m + " \\cdot " + r + " = " + 2 * m * r) + "."), { ask: "« a ; b » ?", spec: { kind: "pair", values: [a, t] }, sol: M(a + " \\,;\\, " + t) + "." }],
      traps: [{ spec: { kind: "pair", values: [r, t] }, m: "Le terme en " + M("k") + " vient du double produit : " + M("2 \\cdot " + m + "k \\cdot " + r) + "." }, { spec: { kind: "pair", values: [a, r * r] }, m: "N'oublie pas le " + M(s < 0 ? "+ " + -s : "- " + s) + " : le terme constant est " + M(r * r + (s < 0 ? " + " + -s : " - " + s)) + ", à diviser par " + M(m) + "." }, { spec: { kind: "pair", values: [2 * m * r, m * t] }, m: "Ce sont les coefficients avant la mise en évidence : divise par " + M(m) + "." }] }; };
  const compteEt = () => { for (let t = 0; t < 30; t++) { const [p, q] = pk([[3, 4], [5, 4], [3, 9], [7, 4], [5, 15], [3, 8], [5, 6]]), L = lcm2(2 * p, q), N = R.int(60, 150), n1 = Math.floor(N / (2 * p)), n2 = Math.floor(N / L), v = n1 - n2; if (v < 3 || L === 2 * p) continue;
      return { q: "Pour " + M("n") + " entier de 1 à " + M(N) + ", on considère l'implication « si " + M("n") + " est pair et multiple de " + M(p) + ", alors " + M("n") + " est un multiple de " + M(q) + " ». Combien de ces entiers sont des contre-exemples ?",
        spec: { kind: "value", value: v }, ctx: "compte-ce-et", co: [12],
        sol: "Contre-exemple : hypothèse vraie et conclusion fausse. « Pair et multiple de " + M(p) + " » = multiple de " + M(2 * p) + " : " + M(n1) + " entiers. Parmi eux, ceux qui sont aussi multiples de " + M(q) + " sont les multiples de " + M(L) + " (PPMC) : " + M(n2) + ". Contre-exemples : " + M(n1 + " - " + n2 + " = " + v) + ".",
        guide: [GS("L'hypothèse revient à : " + M("n") + " multiple de ?", 2 * p, M(2 * p) + "."), GS("Combien de multiples de " + M(2 * p) + " de 1 à " + M(N) + " ?", n1, M(n1) + "."), GS("Parmi eux, combien sont aussi des multiples de " + M(q) + " ?", n2, "Les multiples de " + M(L) + " : " + M(n2) + "."), GS("Contre-exemples ?", v, M(v) + ".")],
        traps: [TR(n1, "Un contre-exemple doit AUSSI rendre la conclusion fausse."), TR(n2, "Ceux-là vérifient la conclusion : ce ne sont pas des contre-exemples."), 2 * p * q !== L && Math.floor(N / (2 * p * q)) > 0 ? TR(n1 - Math.floor(N / (2 * p * q)), "Multiple de " + M(2 * p) + " et de " + M(q) + " : c'est un multiple de leur PPMC, pas de leur produit.") : null].filter(Boolean) }; } return null; };
  const compteRec = () => { for (let t = 0; t < 30; t++) { const [A, B, C] = pk([[24, 4, 6], [36, 4, 6], [30, 2, 5], [36, 6, 9], [40, 4, 10], [60, 6, 10], [48, 6, 8]]), L = lcm2(B, C), N = R.int(80, 200), n1 = Math.floor(N / L), n2 = Math.floor(N / A), v = n1 - n2; if (v < 3) continue;
      return { q: "L'implication « si " + M("n") + " est un multiple de " + M(A) + ", alors " + M("n") + " est un multiple de " + M(B) + " et de " + M(C) + " » est vraie. Pour " + M("n") + " entier de 1 à " + M(N) + ", combien d'entiers sont des contre-exemples à sa <b>réciproque</b> ?",
        spec: { kind: "value", value: v }, ctx: "compte-ce-rec", co: [12],
        sol: "Réciproque : « si " + M("n") + " est un multiple de " + M(B) + " et de " + M(C) + ", alors c'est un multiple de " + M(A) + " ». Contre-exemples : multiples de " + M(B) + " et de " + M(C) + ", c'est-à-dire de " + M(L) + " (PPMC), qui ne sont pas multiples de " + M(A) + " : " + M(n1 + " - " + n2 + " = " + v) + ".",
        guide: [GS("Hypothèse de la réciproque : " + M("n") + " multiple de " + M(B) + " et de " + M(C) + ", c'est-à-dire multiple de ?", L, M(L) + " (PPMC)."), GS("Combien de multiples de " + M(L) + " de 1 à " + M(N) + " ?", n1, M(n1) + "."), GS("Parmi eux, combien sont des multiples de " + M(A) + " ?", n2, M(n2) + "."), GS("Contre-exemples ?", v, M(v) + ".")],
        traps: [TR(0, "L'implication est vraie (aucun contre-exemple) ; on compte pour la RÉCIPROQUE."), TR(n1, "Un contre-exemple de la réciproque n'est PAS un multiple de " + M(A) + "."), B * C !== L && Math.floor(N / (B * C)) - n2 > 0 ? TR(Math.floor(N / (B * C)) - n2, "Multiple de " + M(B) + " et de " + M(C) + " : c'est un multiple de leur PPMC " + M(L) + ", pas de " + M(B * C) + ".") : null].filter(Boolean) }; } return null; };
  { const fs = [PLN(preuveMult, "écrire " + M("n") + " avec l'hypothèse, développer, puis mettre en évidence", "tester quelques valeurs de " + M("n"), "écrire la réciproque"), PLN(compteEt, "traduire l'hypothèse, compter les entiers qui la vérifient, puis retirer ceux qui vérifient la conclusion", "compter seulement les entiers qui vérifient l'hypothèse", "compter les multiples du produit des deux nombres"),
      PLN(compteRec, "écrire la réciproque, compter les entiers qui vérifient son hypothèse, puis retirer ceux qui vérifient sa conclusion", "compter les contre-exemples de l'implication", "compter les multiples du plus grand nombre")];
    const f = () => pk(fs)(); f.co = [12]; VARX.implication = VARX.implication || {}; VARX.implication[3] = (VARX.implication[3] || []).concat([f]); }
  globalThis.NO12B = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => NO12B(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre absval domaine fimg graphefct lectgraph modaff morceaux racinv tabval transf — 4. Fonctions (08.12, chapitres à la demande : build.py)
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
  /* 14.12 (commentaire de l'enseignant racinv-3-g3imty : « sur les pbs de fonctions, on est souvent sur des valeurs entières à diversifier ») :
     une fois sur deux, le quotient ne tombe pas juste (préimage fractionnaire, piège « fraction à l'envers ») */
  const invFrac = () => { for (let t = 0; t < 30; t++) { const a = pk([4, 6, 8, 12, 10, 9]), h = R.nz(-4, 4), c = R.nz(-3, 3), fr = R.rand() < 0.5, dv = pk([1, 2, 3, 4, 5, 6].filter((d) => (a % d !== 0) === fr)) * pk([1, -1]), y = dv + c, Q = F(a, dv), X = F(a + h * dv, dv), x = X[0] / X[1];
      if (y === 0) continue;
      return Qv("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-h) + "}" + sg(c)) + ". Détermine la préimage de " + M(y) + (fr ? " (valeur exacte)" : "") + ".", x,
        M("\\frac{" + a + "}{x" + sg(-h) + "} = " + y + sg(-c) + " = " + dv) + " ; " + M("x" + sg(-h) + " = " + ((dv < 0 ? "-" : "") + "\\frac{" + a + "}{" + Math.abs(dv) + "}" === fT(Q) ? fT(Q) : (dv < 0 ? "-" : "") + "\\frac{" + a + "}{" + Math.abs(dv) + "} = " + fT(Q))) + " ; " + M("x = " + fT(X)) + ".",
        { ctx: "inv-frac", guide: [GS("Valeur de " + M("\\frac{" + a + "}{x" + sg(-h) + "}") + " ?", dv, M(dv) + "."), GS(M("x" + sg(-h)) + " ?", Q[0] / Q[1], M(fT(Q)) + "."), GS(M("x") + " ?", x, M(fT(X)) + ".")],
          traps: [TR(a / y + h, "Enlève d'abord " + c + " des deux côtés."), TR(Q[0] / Q[1] - h, M("x" + sg(-h) + " = " + fT(Q)) + " : on " + (h > 0 ? "ajoute " + h : "soustrait " + -h) + "."), TR(dv / a + h, "Fraction à l'envers : pour isoler " + M("x") + " dans « " + M("a \\cdot x = b") + " », on divise " + M("b") + " par le coefficient " + M("a") + " de " + M("x") + ", pas " + M("a") + " par " + M("b") + ".")] }); } return null; };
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
  /* ---------- 18.12 (/contenu N3 1re, MUST 3) : vrais N3 de graphefct, lectgraph, racinv (règle tools/diff_attr.py ; rapport tools/archive/contenu_n3_1c_18-12.md).
     Plan en 1re étape (choix 1–3), l'élève produit l'étape clé ; lectgraph : le graphique est une DONNÉE à lire (problème avec le graphique,
     sans dire comment : grille, fonctions N3 ; même lecture que fctlec en 9e), les autres sans figure ; pièges qui nomment l'erreur. ---------- */
  const PLN = (f, good, b1, b2, sol) => () => { const q = f(); if (!q) return null; const o = [good, b1, b2].map((t) => [R.rand(), t]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = o.indexOf(good) + 1;
    q.guide = [{ ask: "Plan ? Tape " + o.map((t, i) => (i + 1) + " pour « " + t + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: sol || "On " + good + "." }].concat(q.guide || []); return q; };
  const rT = (v) => ratT(v), nT = (v) => nb(v), TSt = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m }), TSS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
  const TPp = (vals, m) => ({ spec: { kind: "pair", values: vals }, m }), keepP = (ans, ts) => ts.filter((t) => t && !t.spec.values.every((v, i) => Math.abs(v - ans[i]) < 1e-9));
  const sameSet = (a, b) => a.length === b.length && a.slice().sort((u, v) => u - v).every((x, i) => Math.abs(x - b.slice().sort((u, v) => u - v)[i]) < 1e-9);
  const keepS = (ans, ts) => ts.filter((t) => t && t.spec.values.length && !sameSet(t.spec.values, ans));
  /* graphefct : raccord de deux morceaux (parabole puis droite) : pour quelles valeurs de k la réunion est-elle un graphe de fonction ? */
  const raccordParam = () => { for (let t = 0; t < 60; t++) { const p = pk([-5, -3, -1, 1, 3, 5, 7]), r2 = R.nz(-4, 4), m = R.nz(-3, 3), n = R.nz(-5, 5); if (Math.abs(p / 2 - r2) < 1e-9) continue;
      const B = -(p + 2 * r2) + m, C = p * r2 + n, all = [p / 2, r2]; if (!B || Math.abs(B) > 14 || Math.abs(C) > 20) continue;
      return QSet("On trace " + M("y = " + poly([2, B, C])) + " pour " + M("x \\le k") + ", et " + M("y = " + poly([m, n])) + " pour " + M("x \\ge k") + ". Pour quelles valeurs de " + M("k") + " cette réunion est-elle le graphe d'une fonction ? Sépare-les par « ; » (fractions acceptées).", all,
        "En " + M("x = k") + ", les deux morceaux donnent chacun une image : elles doivent être égales (sinon la droite verticale " + M("x = k") + " coupe le graphe deux fois). " + M(poly([2, B, C], "k") + " = " + poly([m, n], "k")) + " ⇔ " + M(poly([2, B - m, C - n], "k") + " = 0") + " : " + M("k = " + rT(p / 2)) + " ou " + M("k = " + r2) + ".",
        { ctx: "raccord-param", guide: [GS("En " + M("x = k") + ", les deux images doivent être égales. Équation ramenée à 0 : " + M("2k^2 + bk + c = 0") + ". " + M("b") + " = ?", B - m, M("b = " + (B - m)) + "."), GSet("Valeurs de " + M("k") + " ? (fractions acceptées)", all, M(rT(p / 2) + " \\,;\\, " + r2) + ".")],
          traps: keepS(all, [TSt([r2], "L'équation du 2e degré a deux solutions : les deux valeurs conviennent."), TSt([p / 2], "L'équation du 2e degré a deux solutions : les deux valeurs conviennent."), TSt([-n / m], "On compare les deux morceaux en " + M("x = k") + " ; on ne cherche pas le zéro de la droite.")]) }); } return null; };
  /* graphefct : parabole « couchée » x = y² − 2sy + t ; sa partie y ≥ s (ou y ≤ s) est le graphe d'une fonction f : image d'un nombre */
  const coucheeBranche = () => { for (let t0 = 0; t0 < 40; t0++) { const s = R.nz(-3, 3), t = ri(-5, 6), r = pk([1, 1.5, 2, 2.5, 3, 3.5]), x0 = r * r + t - s * s, up = R.rand() < 0.6, v = up ? s + r : s - r; if (Math.abs(x0) > 20 || v === 0 || x0 === 0) continue;
      return Qv("La courbe d'équation " + M("x = " + poly([1, -2 * s, t], "y")) + " n'est pas le graphe d'une fonction de " + M("x") + ". Sa partie où " + M("y " + (up ? "\\ge " : "\\le ") + s) + " est le graphe d'une fonction " + M("f") + ". Calcule " + M("f(" + nT(x0) + ")") + " (fraction ou décimal).", v,
        M(nT(x0) + " = " + poly([1, -2 * s, t], "y")) + " ⇔ " + M("(y" + sg(-s) + ")^2 = " + nT(r * r)) + " ⇔ " + M("y = " + s + " \\pm " + nT(r)) + ". On garde " + M("y " + (up ? "\\ge " : "\\le ") + s) + " : " + M("f(" + nT(x0) + ") = " + nT(v)) + ".",
        { ctx: "couchee-branche", guide: [GSet("Ordonnées des points de la courbe d'abscisse " + M(nT(x0)) + " ?", [s - r, s + r], M(nT(s - r) + " \\,;\\, " + nT(s + r)) + "."), GS(M("f(" + nT(x0) + ")") + " = ?", v, M(nT(v)) + " (partie où " + M("y " + (up ? "\\ge " : "\\le ") + s) + ").")],
          traps: [TR(up ? s - r : s + r, "Ce point est sur l'autre partie de la courbe : garde celle où " + M("y " + (up ? "\\ge " : "\\le ") + s) + "."), TR(x0 * x0 - 2 * s * x0 + t, "Ici " + M("x") + " est donné : remplace " + M("x") + " par " + M(nT(x0)) + " et résous en " + M("y") + "."), TR(up ? r : -r, "N'oublie pas le décalage : " + M("(y" + sg(-s) + ")^2 = \\ldots") + ", puis reviens à " + M("y") + ".")] }); } return null; };
  /* lectgraph : fonction affine par morceaux tracée (sommets sur les nœuds) ; résoudre f(f(x)) = k en lisant deux fois */
  const pw = (X, Y) => (x) => { for (let i = 0; i < X.length - 1; i++) if (x <= X[i + 1] + 1e-12) return Y[i] + ((Y[i + 1] - Y[i]) * (x - X[i])) / (X[i + 1] - X[i]); return Y[Y.length - 1]; };
  const preS = (X, Y, k) => { const o = []; for (let i = 0; i < X.length - 1; i++) { const a = Y[i], b = Y[i + 1]; if (a === b) { if (a === k) return null; continue; } if ((k - a) * (k - b) <= 0) { const x = X[i] + ((k - a) * (X[i + 1] - X[i])) / (b - a); if (!o.some((u) => Math.abs(u - x) < 1e-9)) o.push(x); } } return o.sort((u, v) => u - v); };
  const ffEq = () => { for (let t = 0; t < 300; t++) { const X = [-5, pk([-4, -3]), pk([-1, 0]), pk([1, 2]), pk([3, 4]), 5], Y = X.map(() => ri(-4, 4)); if (Y.some((y, i) => i && y === Y[i - 1])) continue;
      const k = ri(-3, 3), S1 = preS(X, Y, k); if (!S1 || !S1.length || S1.length > 2 || !S1.every((u) => Number.isInteger(u))) continue;
      let S2 = [], ok = true; for (const u of S1) { const P = preS(X, Y, u); if (!P || !P.every((x) => Number.isInteger(x))) { ok = false; break; } S2 = S2.concat(P); } S2 = [...new Set(S2)].sort((u, v) => u - v);
      if (!ok || S2.length < 2 || S2.length > 4 || S1.length === 1 && preS(X, Y, S1[0]).length < 2) continue; const f = pw(X, Y), fk = f(k);
      return Object.assign(QSet("La courbe représente une fonction " + M("f") + " définie sur " + M("[-5 \\,;\\, 5]") + ". Résous " + M("f(f(x)) = " + k) + " en lisant le graphique. Sépare les solutions par « ; ».", S2,
        "D'abord " + M("f(u) = " + k) + " : " + M("u = " + S1.join(" \\text{ ou } u = ")) + ". Puis " + S1.map((u) => M("f(x) = " + u) + (preS(X, Y, u).length ? " donne " + M("x \\in \\{" + preS(X, Y, u).join(" \\,;\\, ") + "\\}") : " n'a aucune solution (" + M(u) + " n'est jamais atteint)")).join(" ; ") + ". " + M("S = \\{" + S2.join(" \\,;\\, ") + "\\}") + ".",
        { ctx: "ff-equation", guide: [GSet("Valeurs " + M("u") + " telles que " + M("f(u) = " + k) + " ?", S1, M(S1.join(" \\,;\\, ")) + "."), GSet("Solutions de " + M("f(f(x)) = " + k) + " ?", S2, M(S2.join(" \\,;\\, ")) + ".")],
          traps: keepS(S2, [TSt(S1, "Ce sont les valeurs de " + M("f(x)") + " ; il faut encore lire leurs préimages."), S1.length > 1 ? TSt(preS(X, Y, S1[0]), "Chaque valeur de " + M("f(x)") + " trouvée donne ses propres préimages : n'en oublie pas.") : null, Number.isInteger(fk) && Math.abs(fk) <= 5 && Number.isInteger(f(fk)) ? TSt([f(fk)], "On résout " + M("f(f(x)) = " + k) + " : on ne calcule pas " + M("f(f(" + k + "))") + ".") : null]) }), { fig: FIG.plot([{ f, from: -5, to: 5 }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6] }) }); } return null; };
  /* lectgraph : signe d'un produit f(x)·g(x) lu sur le graphique (zéros et signes des deux fonctions, tableau de signes) */
  const NEGOP = { "<": ">=", "<=": ">", ">": "<=", ">=": "<" }, OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
  const signeProduit = () => { for (let t = 0; t < 60; t++) { const p = ri(-4, 1), q = p + ri(2, 4), r = ri(-4, 4), a = pk([0.5, -0.5, 1, -1]), m = pk([1, -1, 0.5, -0.5, 2]); if (q > 4 || r === p || r === q) continue;
      const f = (x) => a * (x - p) * (x - q), g = (x) => m * (x - r), op = pk(["<", "<=", ">", ">="]), ivs = signSet((x) => f(x) * g(x), [p, q, r], [], op); if (!ivs.length || Math.abs(g(0)) > 5 || Math.abs(f(0)) > 6) continue;
      return Object.assign(QS("On a tracé les graphes de " + M("f") + " (parabole) et de " + M("g") + " (droite). Résous " + M("f(x) \\cdot g(x) " + OPT[op] + " 0") + " (ensemble des solutions, en intervalles).", ivs,
        "Zéros de " + M("f") + " : " + M(p) + " et " + M(q) + " ; zéro de " + M("g") + " : " + M(r) + ". Tableau de signes : " + M("f") + " est " + (a > 0 ? "positive à l'extérieur des zéros" : "positive entre les zéros") + ", " + M("g") + " est positive " + (m > 0 ? "après " : "avant ") + M(r) + " ; le produit a la règle des signes. " + M("S = " + SolSet.show(ivs, true)) + ".",
        { ctx: "signe-produit", guide: [GSet("Zéros de " + M("f") + " (parabole) ?", [p, q], M(p + " \\,;\\, " + q) + "."), GS("Zéro de " + M("g") + " (droite) ?", r, M(r) + "."), GSS("Ensemble des solutions ?", ivs, M(SolSet.show(ivs, true)) + ".")],
          traps: [TSS(signSet((x) => f(x) * g(x), [p, q, r], [], NEGOP[op]), "C'est l'ensemble où le produit a l'autre signe."), TSS(signSet(f, [p, q], [], op), "Tiens compte aussi du signe de " + M("g") + " : règle des signes du produit."), TSS(signSet((x) => f(x) * g(x), [p, q, r], [], { "<": "<=", "<=": "<", ">": ">=", ">=": ">" }[op]), op.length === 2 ? "Inégalité large : les zéros sont solutions." : "Inégalité stricte : les zéros ne sont pas solutions.")] }), { fig: FIG.plot([{ f }, { f: g }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6] }) }); } return null; };
  /* lectgraph : intervalle où f est à la fois positive (ou négative) et croissante (ou décroissante) : signe et variations lus */
  const croissPos = () => { for (let t = 0; t < 60; t++) { const p = ri(-5, 1), q = p + pk([2, 4, 6]), a = pk([0.5, -0.5, 1, -1]), h = (p + q) / 2; if (q > 5 || Math.abs(a * (h - p) * (h - q)) > 5.5) continue;
      const f = (x) => a * (x - p) * (x - q), pos = R.rand() < 0.5, inc = R.rand() < 0.5, up = a > 0;
      /* signe : up → positive à l'extérieur ; variations : up → décroissante sur ]−∞ ; h], croissante sur [h ; +∞[ */
      const sIv = up === pos ? [[-Infinity, false, p, false], [q, false, Infinity, false]] : [[p, false, q, false]], vIv = up === inc ? [h, true, Infinity, false] : [-Infinity, false, h, true];
      const ivs = []; for (const [a1, c1, b1, d1] of sIv) { const lo = Math.max(a1, vIv[0]), hi = Math.min(b1, vIv[2]); if (lo < hi) ivs.push([lo, lo === a1 ? c1 : vIv[1], hi, hi === b1 ? d1 : vIv[3]]); } if (!ivs.length) continue;
      return Object.assign(QS("La courbe représente une fonction " + M("f") + " (une parabole). Sur quel intervalle " + M("f") + " est-elle à la fois strictement " + (pos ? "positive" : "négative") + " et " + (inc ? "croissante" : "décroissante") + " ?", ivs,
        M("f") + " est strictement " + (pos ? "positive" : "négative") + " sur " + M(SolSet.show(sIv, true)) + " (zéros " + M(p) + " et " + M(q) + ") ; " + (inc ? "croissante" : "décroissante") + " sur " + M(SolSet.show([vIv], true)) + " (sommet en " + M("x = " + h) + "). Les deux à la fois : " + M(SolSet.show(ivs, true)) + ".",
        { ctx: "croissante-positive", guide: [GSS("Où " + M("f") + " est-elle strictement " + (pos ? "positive" : "négative") + " ?", sIv, M(SolSet.show(sIv, true)) + "."), GSS("Où est-elle " + (inc ? "croissante" : "décroissante") + " ?", [vIv], M(SolSet.show([vIv], true)) + "."), GSS("Les deux à la fois ?", ivs, M(SolSet.show(ivs, true)) + ".")],
          traps: [TSS(sIv, "C'est l'ensemble où " + M("f") + " a le bon signe ; il faut AUSSI qu'elle soit " + (inc ? "croissante" : "décroissante") + "."), TSS([vIv], "C'est l'intervalle de variation ; il faut AUSSI le bon signe."), TSS(ivs.map(([a1, c1, b1, d1]) => [a1, a1 === p || a1 === q ? true : c1, b1, b1 === p || b1 === q ? true : d1]), "Strictement " + (pos ? "positive" : "négative") + " : les zéros sont exclus.")] }), { fig: FIG.plot([{ f }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6] }) }); } return null; };
  /* racinv : intersections de a/x et d'une droite, puis milieu de [AB] (l'ordonnée du milieu n'est pas f(abscisse du milieu)) */
  const invMilieu = () => { for (let t = 0; t < 60; t++) { const b = pk([1, 2, -1, -2]), x1 = R.nz(-5, 5), x2 = R.nz(-5, 5); if (x1 === x2 || x1 + x2 === 0) continue; const c = -b * (x1 + x2), a = -b * x1 * x2, y1 = a / x1, y2 = a / x2; if (!c || Math.abs(a) > 30) continue;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, fx = (a < 0 ? "-" : "") + "\\frac{" + Math.abs(a) + "}{x}";
      return QP("Les graphes de " + M("f(x) = " + fx) + " et " + M("g(x) = " + poly([b, c])) + " se coupent en deux points " + M("A") + " et " + M("B") + ". Donne les coordonnées du milieu de " + M("[AB]") + " : « x ; y » (fractions acceptées).", [mx, my],
        M(fx + " = " + poly([b, c])) + " ⇔ " + M(poly([b, c, -a]) + " = 0") + " (" + M("x \\neq 0") + ") : " + M("x = " + x1) + " ou " + M("x = " + x2) + ", d'où " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Milieu : " + M("\\left(" + rT(mx) + " \\,;\\, " + rT(my) + "\\right)") + ".",
        { ctx: "inv-milieu", guide: [GSet("Abscisses de " + M("A") + " et " + M("B") + " ?", [x1, x2], M(x1 + " \\,;\\, " + x2) + "."), GSet("Leurs ordonnées ?", [y1, y2], M(y1 + " \\,;\\, " + y2) + "."), { ask: "Milieu « x ; y » ? (fractions acceptées)", spec: { kind: "pair", values: [mx, my] }, sol: M("\\left(" + rT(mx) + " \\,;\\, " + rT(my) + "\\right)") + "." }],
          traps: keepP([mx, my], [TPp([mx, a / mx], "L'ordonnée du milieu est la moyenne des ordonnées de " + M("A") + " et " + M("B") + ", pas l'image de l'abscisse du milieu."), TPp([x1 + x2, y1 + y2], "Le milieu : on divise les sommes par 2."), TPp([my, mx], "D'abord x, puis y.")]) }); } return null; };
  /* racinv : intersection de √(x + a) et d'une droite (élever au carré, solution parasite à écarter), point « x ; y » */
  const sqrtPoint = () => { for (let t = 0; t < 80; t++) { const m = pk([1, 0.5, 2]), s = pk([1, 1.5, 2, 2.5, 3, 4]), a = ri(-4, 6), x0 = s * s - a, n = s - m * x0; if (!a || Math.abs(n * 2 - Math.round(n * 2)) > 1e-9 || !n || Math.abs(n) > 12 || Math.abs(x0) > 16) continue;
      const S = (1 - 2 * m * n) / (m * m), x1 = S - x0; if (Math.abs(x1 - x0) < 1e-9 || x1 + a < 0 || m * x1 + n >= 0) continue;
      return QP("Les graphes de " + M("f(x) = \\sqrt{x" + sg(a) + "}") + " et " + M("g(x) = " + poly([m, n])) + " ont un seul point commun " + M("P") + ". Donne ses coordonnées « x ; y » (fractions acceptées).", [x0, s],
        M("\\sqrt{x" + sg(a) + "} = " + poly([m, n])) + " ; au carré : " + M("x" + sg(a) + " = \\left(" + poly([m, n]) + "\\right)^2") + ", d'où " + M("x = " + rT(x0)) + " ou " + M("x = " + rT(x1)) + ". Vérification : " + M("g(" + rT(x1) + ") = " + rT(m * x1 + n) + " < 0") + " alors qu'une racine carrée est positive : " + M(rT(x1)) + " est à écarter. " + M("P\\left(" + rT(x0) + " \\,;\\, " + rT(s) + "\\right)") + ".",
        { ctx: "sqrt-point", guide: [GSet("Solutions de l'équation élevée au carré ? (fractions acceptées)", [x0, x1], M(rT(x0) + " \\,;\\, " + rT(x1)) + "."), GS("Laquelle vérifie l'équation de départ ? " + M("x") + " =", x0, M(rT(x0)) + " (pour l'autre, " + M("g(x) < 0") + ")."), { ask: "Point « x ; y » ?", spec: { kind: "pair", values: [x0, s] }, sol: M("\\left(" + rT(x0) + " \\,;\\, " + rT(s) + "\\right)") + "." }],
          traps: keepP([x0, s], [TPp([x1, m * x1 + n], "Vérifie dans l'équation de départ : une racine carrée n'est jamais négative."), TPp([s, x0], "D'abord x, puis y."), TPp([x0, s * s], "L'ordonnée est la racine : " + M("y = \\sqrt{x" + sg(a) + "}") + ".")]) }); } return null; };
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
  T12.fimg = [["Calculer une image", ["image-poly", "image-racine", "erreur", "compose", "parametre"]], ["Préimages : résoudre f(x) = b", ["preimage-aff", "preimage-carre", "preimage-tri", "instants"]], ["Zéros et ordonnée à l'origine", ["ordonnee-origine", "zeros-calcul", "axes-triangle"]], ["Lire images et préimages sur le graphique", ["lire-image", "lire-preimages", "nb-preimages", "lire-toutes-preimages", "lire-vocab"]]];
  add("racinv", 1, [old("racinv", 1, ["image-inv", "preimage-inv"]), old("racinv", 1, ["image-sqrt"]), old("racinv", 2, ["sqrt-const"]), old("racinv", 2, ["inv-lin"])]);
  add("racinv", 2, [old("racinv", 2, ["sqrt-lin"]), preimageSqrt, old("racinv", 3, ["inv-aff"]), old("racinv", 2, ["inv-lin"])]);
  add("racinv", 3, [old("racinv", 3, ["sqrt-param"]), old("racinv", 3, ["inv-param"]), invAff2, invFrac, PLN(invMilieu, "résoudre l'équation des intersections (2e degré), calculer les ordonnées, puis le milieu", "calculer l'image de l'abscisse du milieu", "chercher les zéros des deux fonctions"),
    PLN(sqrtPoint, "élever au carré, résoudre, puis vérifier dans l'équation de départ", "remplacer " + M("x") + " par 0 dans les deux fonctions", "résoudre sans élever au carré, en devinant")]); /* 18.12 : vrais N3 (contenu_n3_1c_18-12.md) */
  T12.racinv = [["Images et préimages par √x et 1/x", ["image-inv", "preimage-inv", "image-sqrt", "preimage-sqrt", "inv-param", "inv-frac"]], ["Équations avec racine carrée (vérifier les solutions)", ["sqrt-const", "sqrt-lin", "sqrt-param", "sqrt-point"]], ["Équations avec 1/x : intersections (se ramener au 2e degré)", ["inv-lin", "inv-aff", "inv-aff2", "inv-milieu"]]];
  C12L.racinv = ["Images, préimages, √(x − a) = c, a/x = bx", "√x = x − c, préimage par √, a/x = x + c", "√(x + a) = x − b, a/x = bx + c, 1/x décalée"];
  add("absval", 1, [old("absval", 1, ["image", "calcul"]), old("absval", 1, ["eq-simple"]), old("absval", 3, ["distance-inf"])]);
  add("absval", 2, [old("absval", 2, ["isoler", "impossible", "eq-lin"]), old("absval", 2, ["preimage"]), old("absval", 3, ["inequation"])]);
  /* 13.12 (/contenu, audit 1re, vrais N3) : problème inverse (de l'intervalle à |x − a| ≤ r). */
  const absInverse = () => { for (let t = 0; t < 30; t++) { const u = R.int(-9, 3), v = u + 2 * R.int(2, 7), a = (u + v) / 2, r = (v - u) / 2; if (a === 0) continue;
      return QP("L'ensemble des solutions de " + M("|x - a| \\le r") + " est " + M("[" + u + " \\,;\\, " + v + "]") + ". Trouve " + M("a") + " et " + M("r") + ". Réponds « a ; r ».", [a, r],
        M("|x - a| \\le r") + " : distance à " + M("a") + " au plus " + M("r") + ", c'est " + M("[a - r \\,;\\, a + r]") + ". Centre " + M("a = \\frac{" + u + " + " + par(v) + "}{2} = " + a) + ", rayon " + M("r = \\frac{" + v + " - " + par(u) + "}{2} = " + r) + ".",
        { ctx: "abs-inverse", guide: [GS("Plan : l'intervalle est centré en " + M("a") + ", de demi-longueur " + M("r") + ". Centre " + M("a") + " = ?", a, M("\\frac{" + u + " + " + par(v) + "}{2} = " + a) + "."), GS(M("r") + " = ?", r, M(r) + " (demi-longueur).")],
          traps: [{ spec: { kind: "pair", values: [a, v - u] }, m: "r est la DEMI-longueur de l'intervalle." }, { spec: { kind: "pair", values: [-a, r] }, m: "|x − a| ≤ r est centré en +a." }] }); } return null; };
  add("absval", 3, [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup"]), old("absval", 3, ["milieu", "verif"]), absInverse]);
  T12.absval = [["Fonction valeur absolue : images, préimages", ["image", "calcul", "preimage"]], ["Équations avec valeur absolue", ["eq-simple", "isoler", "impossible", "eq-lin", "milieu", "verif"]], ["Inéquations (distance à un nombre)", ["distance-inf", "inequation", "distance-sup", "abs-inverse"]], ["Comparer deux distances", ["plus-proche"]]];
  C12L.absval = ["Images, |x − a| = b, |x − a| < r", "Isoler, aucune solution, |ax + b| = c, inéquation", "|x − a| ≤ |x − b|, |ax + b| ≥ c, vérifier"];
  add("lectgraph", 1, [old("lectgraph", 1, ["lire-antecedent", "zero", "lire-image"]), old("lectgraph", 2, ["valeur-min", "valeur-max"]), old("lectgraph", 2, ["nb-solutions"]), old("lectgraph", 1, ["nb-zeros", "ordonnee"]), old("lectgraph", 2, ["max-local"])]); /* 13.12 (/contenu, audit 1re) : nb-zeros, ordonnee, max-local (une lecture) N2 → N1 */
  add("lectgraph", 2, [old("lectgraph", 2, ["max-intervalle", "min-intervalle"]), old("lectgraph", 2, ["decroissance", "symetrie"]), old("lectgraph", 3, ["signe-graph"])]);
  add("lectgraph", 3, [old("lectgraph", 3, ["f-sup-g", "f-egal-g"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["f-de-f"]), PLN(ffEq, "résoudre d'abord " + M("f(u) = k") + ", puis " + M("f(x) = u") + " pour chaque valeur trouvée", "calculer " + M("f(f(k))"), "lire " + M("f(k)") + " une seule fois"),
    PLN(signeProduit, "lire les zéros et le signe de chaque fonction, puis faire un tableau de signes du produit", "multiplier les deux graphiques point par point", "lire seulement le signe de " + M("f")), PLN(croissPos, "lire où " + M("f") + " a le bon signe, puis où elle a le bon sens de variation, et garder ce qui est commun", "lire seulement le sommet", "lire seulement les zéros")]); /* 18.12 : vrais N3 */
  T12.lectgraph = [["Lire images, préimages, zéros, ordonnée à l'origine", ["lire-antecedent", "zero", "lire-image", "nb-zeros", "ordonnee", "f-de-f"]], ["Extremums, variations, symétrie", ["valeur-min", "valeur-max", "max-intervalle", "min-intervalle", "decroissance", "max-local", "symetrie", "variations", "croissante-positive"]], ["Résoudre graphiquement f(x) = k, f(x) < 0, f(x) > g(x)", ["nb-solutions", "signe-graph", "f-sup-g", "f-egal-g", "ff-equation", "signe-produit"]]];
  C12L.lectgraph = ["Images, préimages, zéros, minimum, nombre de solutions", "Extremums sur un intervalle, variations, signe", "f(x) > g(x), f(x) = g(x), intervalles de croissance, f(f(x))"];
  add("modaff", 1, [old("modaff", 1, ["piscine", "musique", "forfait"]), old("modaff", 2, ["expr-km", "expr-seance"])]); /* 13.12 (/contenu, audit 1re) : velos, cartes (pente à partir de deux tarifs) N1 → N2 ; expr-seance (doublon d'expr-km) N2 → N1 ; bougie seulement au N3 */
  add("modaff", 2, [old("modaff", 1, ["taxi"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 2, ["abonnement", "location"])]);
  add("modaff", 3, [old("modaff", 3, ["benefice"]), old("modaff", 3, ["reservoir"]), exprDeuxPoints, old("modaff", 3, ["bougie"])]);
  T12.modaff = [["Calculer un coût, un nombre d'unités", ["piscine", "musique", "forfait", "taxi", "reservoir"]], ["Retrouver le tarif à partir de deux points (pente, part fixe)", ["velos", "cartes", "bougie"]], ["Écrire l'expression de la fonction", ["expr-km", "expr-seance", "expr-deux-points"]], ["Comparer deux offres, seuil de rentabilité", ["abonnement", "location", "benefice"]]];
  C12L.modaff = ["Coût total, tarif d'après deux points, expression", "Budget, expression, comparer deux offres, bougie", "Seuil de rentabilité, réservoir, expression d'après deux tarifs"];
  /* 02.12 (décision n° 5 de l'enseignant : de vraies formes de niveau 3) : fonctions à trois morceaux. */
  const lT = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
  const P3 = (f1, c1, f2, c2, f3) => M("f(x) = \\begin{cases} " + f1 + " & \\text{si } x < " + c1 + " \\\\ " + f2 + " & \\text{si } " + c1 + " \\le x < " + c2 + " \\\\ " + f3 + " & \\text{si } x \\ge " + c2 + " \\end{cases}");
  const troisMorceaux = () => { for (let t = 0; t < 80; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), y = ri(-3, 8), r = ri(1, 4), e = y - r * r, a1 = R.nz(-3, 3), x1 = ri(-6, 1), b1 = y - a1 * x1, a3 = R.nz(-3, 3), x3 = ri(-1, 6), b3 = y - a3 * x3;
      if (Math.abs(b1) > 12 || Math.abs(b3) > 12 || e === 0) continue;
      const ok1 = x1 < c1, ok2 = [-r, r].filter((x) => x >= c1 && x < c2), ok3 = x3 >= c2, sols = [...new Set([...(ok1 ? [x1] : []), ...ok2, ...(ok3 ? [x3] : [])])].sort((u, v) => u - v), all = [...new Set([x1, -r, r, x3])];
      if (!sols.length || sols.length === all.length || all.length < 4) continue;
      const k1 = ok1 ? "gardé" : "rejeté, pas " + M("< " + c1), k3 = ok3 ? "gardé" : "rejeté, pas " + M("\\ge " + c2);
      return QSet("On donne " + P3(lT(a1, b1), c1, "x^2" + sg(e), c2, lT(a3, b3)) + ". Résous " + M("f(x) = " + y) + ". (Sépare les solutions par « ; ».)", sols,
        "Morceau 1 : " + M(lT(a1, b1) + " = " + y + " \\Rightarrow x = " + x1) + " (" + k1 + "). Morceau 2 : " + M("x^2 = " + r * r + " \\Rightarrow x = \\pm " + r) + ", on garde ceux de " + M("[" + c1 + " \\,;\\, " + c2 + "[") + ". Morceau 3 : " + M("x = " + x3) + " (" + k3 + "). " + M("S = \\{" + sols.join(" \\,;\\, ") + "\\}") + ".",
        { ctx: "trois-morceaux", guide: [GS("Morceau 1, " + M(lT(a1, b1) + " = " + y) + " : " + M("x") + " = ?", x1, M("x = " + x1) + " : " + k1 + "."), GS("Morceau 2 : " + M("x^2") + " = ?", r * r, M("x = \\pm " + r) + " ; on garde ceux de " + M("[" + c1 + " \\,;\\, " + c2 + "[") + "."), GS("Morceau 3, " + M(lT(a3, b3) + " = " + y) + " : " + M("x") + " = ?", x3, M("x = " + x3) + " : " + k3 + "."), GSet("Solutions retenues ?", sols, M("S = \\{" + sols.join(" \\,;\\, ") + "\\}") + ".")],
          traps: [{ spec: { kind: "set", values: all }, m: "Chaque solution doit être dans l'intervalle de son morceau." }] }); } return null; };
  const sommeImages = () => { for (let t = 0; t < 60; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), a1 = R.nz(-3, 3), b1 = ri(-5, 5), e = R.nz(-4, 4), a3 = R.nz(-3, 3), b3 = ri(-5, 5), u = ri(c2 + 1, c2 + 3);
      const f = (x) => (x < c1 ? a1 * x + b1 : x < c2 ? x * x + e : a3 * x + b3), v = f(c1) + f(c2) + f(u), w = (a1 * c1 + b1) + (c2 * c2 + e) + f(u);
      if (w === v || Math.abs(v) > 80) continue;
      return Qv("On donne " + P3(lT(a1, b1), c1, "x^2" + sg(e), c2, lT(a3, b3)) + ". Calcule " + M("f(" + c1 + ") + f(" + c2 + ") + f(" + u + ")") + ".", v,
        M(c1) + " est dans le 2e morceau (" + M(c1 + " \\le x") + ") : " + M("f(" + c1 + ") = " + f(c1)) + " ; " + M(c2) + " est dans le 3e (" + M("x \\ge " + c2) + ") : " + M("f(" + c2 + ") = " + f(c2)) + " ; " + M("f(" + u + ") = " + f(u)) + ". Somme : " + M(v) + ".",
        { ctx: "somme-images", guide: [GS(M("f(" + c1 + ")") + " (quel morceau ?) = ?", f(c1), "2e morceau : " + M(par(c1) + "^2" + sg(e) + " = " + f(c1)) + "."), GS(M("f(" + c2 + ")") + " = ?", f(c2), "3e morceau : " + M(f(c2)) + "."), GS(M("f(" + u + ")") + " = ?", f(u), M(f(u)) + "."), GS("Somme ?", v, M(v) + ".")],
          traps: [TR(w, "Aux frontières : « " + M("x < " + c1) + " » exclut " + c1 + ", et « " + M("x < " + c2) + " » exclut " + c2 + " : regarde où est le signe ≤.")] }); } return null; };
  const continuite2 = () => { for (let t = 0; t < 60; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), a1 = R.nz(-3, 3), e = R.nz(-4, 4), p = R.nz(-4, 4), m = c1 * c1 + e - a1 * c1, d = c2 * c2 + e - p * c2; if (!d || !m || Math.abs(m) > 20) continue; const cp = c2 === 1 ? "p" : c2 + "p";
      return QP("On donne " + P3(lT(a1, 0) + " + m", c1, "x^2" + sg(e), c2, "px" + sg(d)) + ". Trouve " + M("m") + " et " + M("p") + " pour que le graphe de " + M("f") + " soit continu (sans saut). Réponds « m ; p ».", [m, p],
        "En " + M("x = " + c1) + " : " + M((a1 === 1 ? "" : a1 === -1 ? "-" : a1 + " \\cdot ") + par(c1) + " + m = " + par(c1) + "^2" + sg(e) + " = " + (c1 * c1 + e)) + ", donc " + M("m = " + m) + ". En " + M("x = " + c2) + " : " + M(cp + sg(d) + " = " + c2 * c2 + sg(e) + " = " + (c2 * c2 + e)) + ", donc " + M("p = " + p) + ".",
        { ctx: "continuite2", guide: [GS("Hauteur du 2e morceau en " + M("x = " + c1) + " ?", c1 * c1 + e, M(c1 * c1 + e) + "."), GS(M("m") + " = ?", m, M("m = " + (c1 * c1 + e) + sg(-a1 * c1) + " = " + m) + "."), GS("Hauteur du 2e morceau en " + M("x = " + c2) + " ?", c2 * c2 + e, M(c2 * c2 + e) + "."), GS(M("p") + " = ?", p, M(cp + " = " + (c2 * c2 + e) + sg(-d) + " = " + p * c2) + ", " + M("p = " + p) + ".")],
          traps: [] }); } return null; };
  /* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme ») : morceaux au N1 = choisir la bonne expression
     et calculer une image (formule donnée) ; les tarifs (excédent puis total) et tarifs inverses passent au N2. */
  const morc = () => { const s = ri(-2, 4), a = pk([2, 3, -2, -1]), b = ri(-5, 6), c = pk([1, -1, 2]), d = ri(-4, 5);
    const f1 = (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : ""), f2 = (c === 1 ? "" : c === -1 ? "-" : c) + "x^2" + (d ? sg(d) : "");
    return { s, f1, f2, v1: (x) => a * x + b, v2: (x) => c * x * x + d, T: M("f(x) = \\begin{cases} " + f1 + " & \\text{si } x < " + s + " \\\\ " + f2 + " & \\text{si } x \\ge " + s + " \\end{cases}") }; };
  const imageBranche = () => { const F = morc(), m = pk([F.s - ri(1, 4), F.s + ri(1, 4)]), lo = m < F.s, v = lo ? F.v1(m) : F.v2(m);
    return Qv("Soit " + F.T + ". Calcule " + M("f(" + m + ")") + ".", v, M(m + (lo ? " < " : " \\ge ") + F.s) + " : on utilise " + M(lo ? F.f1 : F.f2) + ", donc " + M("f(" + m + ") = " + v) + ".",
      { ctx: "image-branche", traps: [TR(lo ? F.v2(m) : F.v1(m), "Regarde la condition : " + M(m + (lo ? " < " : " \\ge ") + F.s) + ", c'est l'autre expression.")] }); };
  const choixBranche = () => { const F = morc(), m = pk([F.s - ri(1, 4), F.s + ri(1, 4)]), lo = m < F.s;
    return Object.assign(Qv("Soit " + F.T + ". Pour calculer " + M("f(" + m + ")") + ", quelle expression utilise-t-on ?<br>(1) " + M(F.f1) + "<br>(2) " + M(F.f2) + "<br>Écris son numéro.", lo ? 1 : 2,
      M(m + (lo ? " < " : " \\ge ") + F.s) + " : c'est " + M(lo ? F.f1 : F.f2) + ".", { ctx: "choix-branche", traps: [TR(lo ? 2 : 1, "Compare " + M(m) + " à " + M(F.s) + " : la condition choisit l'expression.")] }), { choix: 2, shownOk: true }); };
  add("morceaux", 1, [old("morceaux", 1, ["lecture"]), old("morceaux", 1, ["image"]), imageBranche, choixBranche]); /* 13.12 soir : tarif-*, tarifinv-* → N2 */
  add("morceaux", 2, [old("morceaux", 2, ["equation"]), old("morceaux", 2, ["absmorceaux"]), old("morceaux", 2, ["tarifinv-*"]), old("morceaux", 3, ["fof"]), old("morceaux", 1, ["tarif-*"])]);
  add("morceaux", 3, [old("morceaux", 3, ["continuite"]), old("morceaux", 3, ["deux-affines"]), troisMorceaux, sommeImages, continuite2]);
  T12.morceaux = [["Calculer une image (tarifs par paliers, f définie par morceaux)", ["image-branche", "choix-branche", "tarif-*", "image", "fof", "somme-images"]], ["Lire sur le graphique", ["lecture"]], ["Résoudre f(x) = k", ["tarifinv-*", "equation", "deux-affines", "trois-morceaux"]], ["Écrire sans valeur absolue, raccorder les morceaux", ["absmorceaux", "continuite", "continuite2"]]];
  C12L.morceaux = ["Choisir l'expression, calculer une image, lecture", "Équation, |x − a| par morceaux, f(f(x)), tarifs par paliers, image", "Trois morceaux : équation, images aux frontières, continuité"];
  /* 13.12 (/contenu, audit 1re, vrais N3 : transf n'en avait aucun selon la règle) : problèmes inverses ; retrouver les
     paramètres d'une transformation à partir de propriétés du graphe (axe, point, deux images). */
  const axePoint = () => { for (let t = 0; t < 30; t++) { const h = R.nz(-4, 4), x0 = h + R.nz(-4, 4), y0 = ri(-8, 12), k = y0 - (x0 - h) ** 2; if (k === 0 || Math.abs(k) > 15) continue;
      return Qv("La parabole " + M("y = (x - h)^2 + k") + " est l'image de " + M("y = x^2") + " par une translation. Elle a pour axe de symétrie la droite " + M("x = " + h) + " et passe par le point " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ". Que vaut " + M("k") + " ?", k,
        "L'axe passe par le sommet : " + M("h = " + h) + ". Le point est sur la parabole : " + M(y0 + " = (" + x0 + sg(-h) + ")^2 + k = " + (x0 - h) ** 2 + " + k") + ", donc " + M("k = " + k) + ".",
        { ctx: "axe-point", guide: [GS("Plan : l'axe donne " + M("h") + ", puis le point donne " + M("k") + ". " + M("h") + " = ?", h, M("h = " + h) + " (l'axe passe par le sommet)."), GS(M("(" + x0 + " - h)^2") + " = ?", (x0 - h) ** 2, M((x0 - h) ** 2) + "."), GS(M("k") + " = ?", k, M("k = " + y0 + " - " + (x0 - h) ** 2 + " = " + k) + ".")],
          traps: [TR(y0 - (x0 + h) ** 2, M("y = (x - h)^2") + " : avec " + M("h = " + h) + ", on calcule " + M("(" + x0 + " - (" + h + "))^2") + "."), TR(y0 + (x0 - h) ** 2, "\\(k = y_0 - (x_0 - h)^2\\).")] }); } return null; };
  const absParam = () => { for (let t = 0; t < 30; t++) { const a = R.nz(-3, 3), h = R.nz(-3, 3), k = R.nz(-5, 5), x0 = h + R.nz(-4, 4), y0 = a * Math.abs(x0 - h) + k; if (Math.abs(a) === 1 || x0 === 0) continue;
      return Qv("Le graphe de " + M("g(x) = a\\,|x" + sg(-h) + "| " + (k < 0 ? "- " + -k : "+ " + k)) + " s'obtient à partir de celui de " + M("|x|") + " (étirement de facteur " + M("a") + ", puis translation). Il passe par le point " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ". Que vaut " + M("a") + " ?", a,
        M(y0 + " = a\\,|" + x0 + sg(-h) + "| " + sg(k).trim() + " = " + Math.abs(x0 - h) + "a " + sg(k).trim()) + ", donc " + M(Math.abs(x0 - h) + "a = " + (y0 - k)) + " et " + M("a = " + a) + (a < 0 ? " (négatif : le V est retourné, sommet en haut)." : "."),
        { ctx: "abs-param", guide: [GS("Plan : remplace " + M("x") + " et " + M("y") + " par les coordonnées du point. " + M("|" + x0 + sg(-h) + "|") + " = ?", Math.abs(x0 - h), M(Math.abs(x0 - h)) + "."), GS(M(Math.abs(x0 - h) + "a") + " = ?", y0 - k, M(y0 + sg(-k) + " = " + (y0 - k)) + "."), GS(M("a") + " = ?", a, M("a = " + a) + ".")],
          traps: [TR((y0 + k) / Math.abs(x0 - h), "On soustrait " + k + " des deux côtés."), TR(-a, "La valeur absolue est positive : le signe de a vient de y₀ − k.")] }); } return null; };
  const deuxImages = () => { for (let t = 0; t < 40; t++) { const h = R.nz(-4, 4), x1 = h + pk([-3, -2, 2, 3]), x2 = h + R.nz(-4, 4); const v1 = (x1 - h) ** 2, v2 = (x2 - h) ** 2;
      const h1 = [x1 - Math.sqrt(v1), x1 + Math.sqrt(v1)], h2 = [x2 - Math.sqrt(v2), x2 + Math.sqrt(v2)]; if (h1.filter((u) => h2.includes(u)).length !== 1 || x1 === x2 || v1 === v2) continue;
      return Qv("On translate horizontalement la parabole " + M("y = x^2") + " : on obtient " + M("g(x) = (x - h)^2") + ". On sait que " + M("g(" + x1 + ") = " + v1) + " et " + M("g(" + x2 + ") = " + v2) + ". Que vaut " + M("h") + " ?", h,
        M("(" + x1 + " - h)^2 = " + v1) + " donne " + M("h = " + h1[0]) + " ou " + M("h = " + h1[1]) + ". " + M("(" + x2 + " - h)^2 = " + v2) + " donne " + M("h = " + h2[0]) + " ou " + M("h = " + h2[1]) + ". Seule valeur commune : " + M("h = " + h) + ".",
        { ctx: "deux-images", guide: [GS("Plan : chaque condition donne deux valeurs de " + M("h") + " ; on garde la valeur commune. Avec " + M("g(" + x1 + ") = " + v1) + " : la plus grande valeur possible de " + M("h") + " ?", Math.max(...h1), M("h = " + h1[0]) + " ou " + M("h = " + h1[1]) + "."), GS("Avec " + M("g(" + x2 + ") = " + v2) + " : la plus grande valeur possible ?", Math.max(...h2), M("h = " + h2[0]) + " ou " + M("h = " + h2[1]) + "."), GS(M("h") + " (commune) = ?", h, M("h = " + h) + ".")],
          traps: [TR(h1.find((u) => u !== h), "Cette valeur vérifie la 1re condition, pas la 2e."), TR(h2.find((u) => u !== h), "Cette valeur vérifie la 2e condition, pas la 1re.")] }); } return null; };
  add("transf", 1, [old("transf", 1, ["ecrire-g"]), old("transf", 1, ["sommet"]), decalage, old("transf", 2, ["point"])]);
  add("transf", 2, [old("transf", 2, ["abs-xmin", "sommet-compose", "abs-min"]), old("transf", 2, ["point"]), old("transf", 3, ["canonique"])]);
  add("transf", 3, [old("transf", 3, ["point-k", "calcul-g"]), old("transf", 3, ["canonique"]), etirementSommet, axePoint, absParam, deuxImages]);
  T12.transf = [["Écrire l'expression après translation, forme canonique", ["ecrire-g", "canonique"]], ["Sommet, minimum après translation ou étirement", ["sommet", "sommet-compose", "abs-xmin", "abs-min", "etirement-sommet"]], ["Image d'un point, valeur de g", ["point", "point-k", "calcul-g"]], ["Retrouver un paramètre (axe, point, deux images)", ["axe-point", "abs-param", "deux-images"]], ["Lire un décalage (x², |x|, √x, 1/x)", ["decalage"]]];
  C12L.transf = ["Écrire g, sommet, décalage, image d'un point", "Sommet ou minimum après deux translations, forme canonique", "Étirement : point, valeur de g, sommet ; retrouver un paramètre (axe et point, V par un point, deux images)"];
  add("graphefct", 1, [old("graphefct", 1, ["quatre-courbes", "droite-verticale"]), old("graphefct", 1, ["couples"]), old("graphefct", 2, ["demi-cercle"])]);
  add("graphefct", 2, [old("graphefct", 2, ["cercle-verticales"]), old("graphefct", 2, ["equations"]), old("graphefct", 2, ["demi-cercle"]), old("graphefct", 3, ["parabole-couchee"])]);
  add("graphefct", 3, [old("graphefct", 3, ["raccord", "demi-cercle-domaine"]), old("graphefct", 3, ["parabole-couchee"]), old("graphefct", 2, ["cercle-verticales"]), PLN(raccordParam, "écrire que les deux morceaux ont la même image en " + M("x = k") + ", puis résoudre", "chercher les zéros de la parabole", "chercher le point où la droite coupe l'axe des " + M("y")),
    PLN(coucheeBranche, "remplacer " + M("x") + ", résoudre en " + M("y") + ", puis garder la partie demandée", "remplacer " + M("y") + " par le nombre donné", "lire l'ordonnée à l'origine")]); /* 18.12 : vrais N3 */
  T12.graphefct = [["Reconnaître un graphe de fonction (droites verticales)", ["quatre-courbes", "droite-verticale", "cercle-verticales"]], ["Tableaux de couples, équations qui définissent une fonction", ["couples", "equations", "parabole-couchee", "couchee-branche"]], ["Demi-cercles, raccords, ensemble de définition", ["demi-cercle", "demi-cercle-domaine", "raccord", "raccord-param"]]];

  globalThis.FCT12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => FCT12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre affine affzero eq1 eqfrac eqspec formule ineq probeq sys2 sys3 sysgraph sysineq sysprob — 5. Degrés 0 et 1 (08.12, chapitres à la demande : build.py)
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
  const chiffres3 = () => { for (let t = 0; t < 40; t++) { const u = ri(1, 9), k = ri(2, 3), /* 13.12 (lecture critique 1re C ch. 5, n° 1) : k = 1 retiré — « d = u + δ » rend la 2e information redondante (9(d − u) = 9δ), tous les nombres convenaient */ dd = ri(-1, 2), d = k * u + dd; if (d < 1 || d > 9 || d === u) continue; const N = 10 * d + u, diff = 9 * (d - u);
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
  T12.eq1 = [["Parenthèses, « − » devant une parenthèse (ax + b = cx + d)", ["moins-paren", "parentheses", "paren3", "erreur", "frac-direct", "frac-negatif", "frac-deuxcotes", "frac-paren", "frac-paren2"]], ["Coefficients décimaux", ["decimaux", "decparen", "dec-deuxparen"]], ["Carrés qui s'éliminent, identités", ["carres-simples", "carres-elimines", "carres-deux", "identites", "frac-identites"]], ["Équation impossible ou indéterminée", ["impossible", "indeterminee"]], ["Équations littérales, paramètre", ["lit-a", "lit-b", "lit-c", "lit-d", "lit-e", "parametre"]]];
  C12L.eq1 = ["Parenthèses, décimaux, carrés qui s'éliminent", "Trois parenthèses, décimaux, littérales simples", "Deux parenthèses décimales, identités, littérales, paramètre"];
  add("eqfrac", 1, [old("eqfrac", 2, ["croix", "xdeuxcotes"]), old("eqfrac", 2, ["deuxfractions"]), old("eqfrac", 2, ["troupeau"])]);
  add("eqfrac", 2, [old("eqfrac", 3, ["deuxnumerateurs", "sommefractions"]), reservoirFrac, old("eqfrac", 3, ["erreur"])]);
  add("eqfrac", 3, [troisFractions, old("eqfrac", 3, ["sommefractions"]), reservoirFrac, old("eqfrac", 3, ["erreur"])]);
  T12.eqfrac = [["Une fraction de chaque côté (produit en croix)", ["croix", "xdeuxcotes", "frac-croix", "frac-coef"]], ["Plusieurs fractions : dénominateur commun", ["deuxfractions", "deuxnumerateurs", "sommefractions", "trois-fractions", "frac-somme", "frac-moins", "frac-deuxnum", "frac-trois"]], ["Problèmes (fractions d'un tout)", ["troupeau", "reservoir-frac"]], ["Trouver l'erreur", ["erreur"]]];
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
  T12.sys2 = [["Vérifier un couple, nombre de solutions, paramètre", ["verif", "special", "verif-param"]], ["Résoudre par substitution", ["subst", "subst-x", "subst-isoler", "cinema", "piscine", "droite"]], ["Résoudre par combinaison (addition, multiplication)", ["addition", "combin", "fraction", "ordonner", "erreur", "fracsys", "abonnement", "frac-addition", "frac-combin", "frac-desordre"]]];
  add("sysprob", 1, [old("sysprob", 2, ["echange"]), old("sysprob", 2, ["melange"]), old("sysprob", 2, ["chiffres"]), old("sysprob", 2, ["courant"])]);
  add("sysprob", 2, [old("sysprob", 3, ["poches"]), old("sysprob", 3, ["fete"]), old("sysprob", 3, ["nombres"]), old("sysprob", 3, ["concentration"])]);
  add("sysprob", 3, [old("sysprob", 3, ["trains"]), old("sysprob", 3, ["concentration"]), chiffres3, old("sysprob", 3, ["poches"])]);
  T12.sysprob = [["Nombres (chiffres, sommes et différences)", ["chiffres", "nombres", "chiffres3"]], ["Quantités et prix (mélanges, concentrations, achats)", ["melange", "echange", "concentration", "fete"]], ["Situations qui changent (argent donné, vitesses)", ["courant", "trains", "poches"]]];
  C12L.sysprob = ["Commande inversée, mélange, chiffres, courant", "Argent donné, fête, nombres, concentrations", "Trains, concentrations, chiffres permutés"];
  /* 02.12 (décision n° 5 de l'enseignant : de vraies formes de niveau 3 au lieu de la cafétéria du niveau 2) */
  const Q3 = (q, vals, sol, o) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.join(" ; ") });
  const nombre3 = () => { for (let t = 0; t < 40; t++) { const c = ri(3, 9), u = ri(1, c - 1), d = c - u; if (d > 9 || d === u) continue; const S = c + d + u, N = 100 * c + 10 * d + u, Dm = 99 * (c - u);
      return Qv("Un nombre de trois chiffres a pour somme des chiffres " + M(S) + ". Son chiffre des centaines est égal à la somme des deux autres. Si on échange le chiffre des centaines et celui des unités, le nombre diminue de " + M(Dm) + ". Quel est ce nombre ?", N,
        "Chiffres " + M("c, d, u") + " : " + M("\\begin{cases} c + d + u = " + S + " \\\\ c = d + u \\\\ (100c + 10d + u) - (100u + 10d + c) = " + Dm + " \\end{cases}") + ". Les deux premières donnent " + M("2c = " + S + ", c = " + c) + " ; la troisième " + M("99(c - u) = " + Dm + ", c - u = " + (c - u) + ", u = " + u) + " ; puis " + M("d = " + d) + ". Nombre : " + M(N) + ".",
        { ctx: "nombre3", guide: [GS("Chiffre des centaines " + M("c") + " (remplace " + M("d + u") + " par " + M("c") + " dans la somme) ?", c, M("2c = " + S + ", c = " + c) + "."), GS("Après l'échange, la différence vaut " + M("99(c - u)") + ". Chiffre des unités " + M("u") + " ?", u, M("c - u = " + Dm + " : 99 = " + (c - u) + ", u = " + u) + "."), GS("Le nombre ?", N, M("d = " + c + " - " + u + " = " + d) + " : " + M(N) + ".")],
          traps: [TR(100 * u + 10 * d + c, "C'est le nombre APRÈS l'échange (il est plus petit).")] }); } return null; };
  const placements = () => { for (let t = 0; t < 40; t++) { const x = 1000 * ri(2, 8), y = 1000 * ri(1, 12), z = 2 * x, C = x + y + z, I = 0.02 * x + 0.03 * y + 0.05 * z; if (y === x || y === z) continue;
      return Q3("Un capital de " + M(D(C)) + " CHF est placé en trois parts, à " + M("2 \\,\\%") + ", " + M("3 \\,\\%") + " et " + M("5 \\,\\%") + " d'intérêt annuel. Les intérêts d'une année valent " + M(D(I)) + " CHF, et la part placée à " + M("5 \\,\\%") + " est le double de celle placée à " + M("2 \\,\\%") + ". Montant de chaque part ? Réponds « part à 2 % ; part à 3 % ; part à 5 % » (en CHF).", [x, y, z],
        M("\\begin{cases} x + y + z = " + D(C) + " \\\\ 0{,}02x + 0{,}03y + 0{,}05z = " + D(I) + " \\\\ z = 2x \\end{cases}") + " ; avec " + M("z = 2x") + " : " + M("3x + y = " + D(C)) + " et " + M("0{,}12x + 0{,}03y = " + D(I)) + ", soit " + M("4x + y = " + D(I / 0.03)) + " ; donc " + M("x = " + D(x)) + ", " + M("y = " + D(y)) + ", " + M("z = " + D(z)) + ".",
        { ctx: "placements", guide: [GS("Avec " + M("z = 2x") + ", la 1re équation devient " + M("3x + y = " + D(C)) + " et la 2e " + M("0{,}12x + 0{,}03y = " + D(I)) + ". Part à 2 % ?", x, M("x = " + D(x)) + " CHF."), GS("Part à 3 % ?", y, M("y = " + D(C) + " - 3 \\cdot " + D(x) + " = " + D(y)) + " CHF."), { ask: "Réponse « 2 % ; 3 % ; 5 % » ?", spec: { kind: "pair", values: [x, y, z] }, sol: M(D(x) + " ; " + D(y) + " ; " + D(z)) + "." }],
          traps: [{ spec: { kind: "pair", values: [z, y, x] }, m: "La part à 5 % est le DOUBLE de celle à 2 % : l'ordre est 2 %, 3 %, 5 %." }] }); } return null; };
  const parabole3 = () => { for (let t = 0; t < 60; t++) { const X = pk([[-2, 1, 3], [-1, 2, 4], [-3, -1, 2], [-2, 2, 3]]), a = R.nz(-3, 3), b = R.nz(-5, 5), c = R.nz(-6, 6), Y = X.map((x) => a * x * x + b * x + c); if (Y.some((y) => Math.abs(y) > 50)) continue;
      const row = (x, y) => (x * x === 1 ? "" : x * x) + "a" + (x === 1 ? " + b" : x === -1 ? " - b" : x < 0 ? " - " + -x + "b" : " + " + x + "b") + " + c = " + y;
      return Q3("Trouve " + M("a") + ", " + M("b") + " et " + M("c") + " pour que la parabole " + M("y = ax^2 + bx + c") + " passe par " + X.map((x, i) => M("(" + x + " \\,;\\, " + Y[i] + ")")).join(", ") + ". Réponds « a ; b ; c ».", [a, b, c],
        M("\\begin{cases} " + X.map((x, i) => row(x, Y[i])).join(" \\\\ ") + " \\end{cases}") + " ; en soustrayant les équations deux à deux, on élimine " + M("c") + ", puis " + M("b") + " : " + M("a = " + a) + ", " + M("b = " + b) + ", " + M("c = " + c) + ".",
        { ctx: "parabole3", guide: [GS("Soustrais la 1re équation de la 2e, puis la 2e de la 3e, et élimine " + M("b") + " : " + M("a") + " = ?", a, M("a = " + a) + "."), GS(M("b") + " = ?", b, M("b = " + b) + "."), { ask: "Réponse « a ; b ; c » ?", spec: { kind: "pair", values: [a, b, c] }, sol: M(a + " ; " + b + " ; " + c) + "." }],
          traps: [{ spec: { kind: "pair", values: [c, b, a] }, m: "Dans l'ordre \\(a\\) (coefficient de \\(x^2\\)), \\(b\\), \\(c\\)." }] }); } return null; };
  /* 13.12 soir (/contenu, règle « N1 = automatisme ») : sys3 au N1 = vérifier un triplet, remonter d'une substitution ;
     chaîne, fratrie et astuce de la somme (deux étapes, modéliser) passent au N2. */
  const verif3 = () => { const x = ri(-3, 5), y = ri(-3, 5), z = ri(-3, 5), c = [[1, 1, 1], [pk([1, 2]), -1, pk([1, 2])], [pk([1, 3]), pk([1, 2]), -1]];
    const rhs = c.map((r) => r[0] * x + r[1] * y + r[2] * z), bad = pk([0, 1, 2, -1]), r2 = rhs.map((v, i) => (i === bad ? v + pk([1, -1, 2]) : v)), ok = bad < 0;
    const eq = (r, v) => [["x", r[0]], ["y", r[1]], ["z", r[2]]].map(([l, k], i) => (i === 0 ? (k === 1 ? "" : k === -1 ? "-" : k) + l : (k < 0 ? " - " : " + ") + (Math.abs(k) === 1 ? "" : Math.abs(k)) + l)).join("") + " = " + v;
    return Object.assign(Qv("Le triplet " + M("(x \\,;\\, y \\,;\\, z) = (" + x + " \\,;\\, " + y + " \\,;\\, " + z + ")") + " est-il solution du système " + M("\\begin{cases} " + c.map((r, i) => eq(r, r2[i])).join(" \\\\ ") + " \\end{cases}") + " ?<br>(1) oui<br>(2) non<br>Écris son numéro.", ok ? 1 : 2,
      "On remplace dans chaque équation : " + c.map((r, i) => M(rhs[i] + (rhs[i] === r2[i] ? " = " : " \\ne ") + r2[i])).join(" ; ") + ". " + (ok ? "Les trois sont vérifiées : oui." : "Une équation n'est pas vérifiée : non."),
      { ctx: "verif3", traps: [TR(ok ? 2 : 1, "Le triplet doit vérifier LES TROIS équations.")] }), { choix: 2, shownOk: true }); };
  const remonter = () => { const z = R.nz(-4, 6), y = R.nz(-4, 6), x = ri(-4, 8), S = x + y + z; if (!S) return null; if (!x || x === y || x === z || x === S || x === -y || x === -z) return null;
    return Qv("Dans un système triangulaire, on a déjà trouvé " + M("z = " + z) + " et " + M("y = " + y) + ". La première équation est " + M("x + y + z = " + S) + ". Calcule " + M("x") + ".", x,
      "On remplace : " + M("x " + sg(y) + sg(z) + " = " + S) + ", donc " + M("x = " + S + sg(-y) + sg(-z) + " = " + x) + ".",
      { ctx: "remonter", traps: [TR(S + y + z, "On SOUSTRAIT y et z de " + S + ".")] }); };
  add("sys3", 1, [old("sys3", 1, ["triangle"]), verif3, remonter]); /* 13.12 soir : chaine, fratrie, somme → N2 */
  add("sys3", 2, [old("sys3", 2, ["gauss"]), old("sys3", 2, ["cafeteria"]), old("sys3", 3, ["parabole"]), old("sys3", 2, ["somme"]), old("sys3", 1, ["chaine"]), old("sys3", 1, ["fratrie"])]);
  add("sys3", 3, [old("sys3", 3, ["gauss3"]), old("sys3", 3, ["basket"]), parabole3, nombre3, placements]);
  T12.sys3 = [["Système triangulaire ou en chaîne (substitution)", ["triangle", "remonter", "verif3", "chaine", "frac-triangle"]], ["Élimination (Gauss), astuce de la somme", ["gauss", "gauss3", "somme", "frac-gauss", "frac-gauss3"]], ["Problèmes à trois inconnues", ["fratrie", "cafeteria", "basket", "nombre3", "placements"]], ["Parabole par trois points", ["parabole", "parabole3"]]];
  C12L.sys3 = ["Triangulaire, remonter une substitution, vérifier un triplet", "Gauss, cafétéria, parabole, en chaîne, fratrie, somme", "Gauss quelconque, basket, nombre à trois chiffres, placements, parabole"];
  /* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme », la carte 1 de l'audit 1re C n'est plus valable) :
     N1 en une étape, sans piège (division par un nombre POSITIF), données mâchées ; les anciens N1 à deux étapes ou à piège
     (deux membres, erreur, fractions ; système « simple » = deux résolutions) passent au niveau 2. */
  const OPN = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" }, I = Infinity;
  const ivOf = (op, v) => (op === "<" ? [[-I, false, v, false]] : op === "<=" ? [[-I, false, v, true]] : op === ">" ? [[v, false, I, false]] : [[v, true, I, false]]);
  const ouiNon = (q, oui, sol, ctx, m) => Object.assign(Qv(q + "<br>(1) oui<br>(2) non<br>Écris son numéro.", oui ? 1 : 2, sol, { ctx, traps: [TR(oui ? 2 : 1, m)] }), { choix: 2, shownOk: true });
  const ineqAx = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 9), s = R.nz(-8, 8), b = a * s, op = pk(["<", "<=", ">", ">="]), ivs = ivOf(op, s);
      return QS("Résous " + M(a + "x " + OPN[op] + " " + b) + ".", ivs, "On divise les deux membres par " + M(a) + ", positif : le sens ne change pas. " + M("x " + OPN[op] + " " + s) + ", " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "ax-positif", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec(ivOf(op, b - a)), m: "On divise par " + a + ", on ne soustrait pas." }] }); } return null; };
  const ineqXb = () => { for (let t = 0; t < 30; t++) { const b = R.nz(-9, 9), c = R.nz(-9, 9), s = c - b, op = pk(["<", "<=", ">", ">="]), ivs = ivOf(op, s); if (!s) continue;
      return QS("Résous " + M("x" + sg(b) + " " + OPN[op] + " " + c) + ".", ivs, "On " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " aux deux membres : " + M("x " + OPN[op] + " " + s) + ", " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "x-plus-b", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec(ivOf(op, c + b)), m: "Pour isoler x, on fait l'opération contraire : " + (b > 0 ? "on soustrait " + b : "on ajoute " + -b) + "." }] }); } return null; };
  const ineqVerif = () => { const a = ri(2, 5), b = R.nz(-6, 6), c = ri(-5, 15), op = pk(["<", "<=", ">", ">="]), m = R.nz(-5, 6), v = a * m + b, ok = op === "<" ? v < c : op === "<=" ? v <= c : op === ">" ? v > c : v >= c;
    if (v === c) return null;
    return ouiNon("Le nombre " + M(m) + " est-il solution de l'inéquation " + M(lin(a, b) + " " + OPN[op] + " " + c) + " ?", ok,
      "Pour " + M("x = " + m) + " : " + M(a + " \\cdot " + (m < 0 ? "(" + m + ")" : m) + sg(b) + " = " + v) + ", et " + M(v + " " + OPN[op] + " " + c) + " est " + (ok ? "vrai" : "faux") + ".", "verif", "Remplace x par " + m + " et compare le résultat à " + c + ".");
  };
  const sysInter = () => { for (let t = 0; t < 30; t++) { const p = R.nz(-6, 6), q = p + ri(2, 9), lo = pk([true, false]), hi = pk([true, false]), ivs = [[p, lo, q, hi]];
      return QS("Résous le système " + M("x " + (lo ? "\\ge" : ">") + " " + p) + " et " + M("x " + (hi ? "\\le" : "<") + " " + q) + ".", ivs, "Les solutions vérifient les DEUX inéquations : " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "inter-donnees", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec([[p, !lo, q, !hi]]), m: "Crochet fermé si l'inégalité est large (≤, ≥), ouvert si elle est stricte (<, >)." }] }); } return null; };
  const sysVerif = () => { const b = ri(1, 6), c = ri(3, 9), a = ri(2, 4), d = ri(6, 20), m = R.nz(-3, 9), ok1 = m + b > c, ok2 = a * m < d, ok = ok1 && ok2; if (m + b === c || a * m === d) return null;
    return ouiNon("Le nombre " + M(m) + " est-il solution du système " + M("x + " + b + " > " + c) + " et " + M(a + "x < " + d) + " ?", ok,
      M(m + " + " + b + " = " + (m + b)) + " : " + M((m + b) + " > " + c) + " est " + (ok1 ? "vrai" : "faux") + " ; " + M(a + " \\cdot " + (m < 0 ? "(" + m + ")" : m) + " = " + a * m) + " : " + M(a * m + " < " + d) + " est " + (ok2 ? "vrai" : "faux") + ". " + (ok ? "Les deux sont vraies : oui." : "Il faut que les DEUX soient vraies : non."), "verif-sys", "Une solution du système doit vérifier les deux inéquations.");
  };
  add("ineq", 1, [ineqAx, ineqXb, ineqVerif, old("ineq", 3, ["aucune-tous"])]); /* 13.12 soir : deux-membres, erreur, fractions → N2 */
  add("ineq", 2, [old("ineq", 2, ["parentheses"]), old("ineq", 3, ["double-negatif"]), old("ineq", 3, ["offres"]), old("ineq", 2, ["erreur"]), old("ineq", 2, ["deux-membres"]), old("ineq", 2, ["fractions"])]);
  /* 13.12 (/contenu, audit 1re, vrais N3) : problème inverse (le sens de l'inégalité impose le signe du coefficient). */
  const ineqParam = () => { for (let t = 0; t < 30; t++) { const k = R.int(1, 6), s = R.nz(-5, 5), A = -R.int(2, 5); // coefficient m − k = A < 0
      const mm = k + A, rhs = A * s; if (mm === 0 || rhs === 0) continue;
      return Qv("Pour quelle valeur de " + M("m") + " l'inéquation " + M("(m - " + k + ")x > " + rhs) + " a-t-elle pour solutions exactement les nombres " + M("x < " + s) + " ?", mm,
        "Le sens s'inverse : le coefficient " + M("m - " + k) + " est négatif. On divise : " + M("x < \\frac{" + rhs + "}{m - " + k + "}") + ", donc " + M("\\frac{" + rhs + "}{m - " + k + "} = " + s) + ", " + M("m - " + k + " = " + A) + " et " + M("m = " + mm) + " (bien " + M("m - " + k + " < 0") + ").",
        { ctx: "ineq-param", guide: [GS("Plan : le sens passe de « > » à « < » : le coefficient " + M("m - " + k) + " est négatif. Il vaut " + M("\\frac{" + rhs + "}{" + s + "}") + " = ?", A, M(A) + "."), GS(M("m") + " = ?", mm, M("m = " + k + sg(A) + " = " + mm) + ".")],
          traps: [TR(k - A, "Le coefficient doit être NÉGATIF (le sens s'inverse) : " + M("m - " + k + " = " + A) + "."), TR(A, "C'est " + M("m - " + k) + " ; on demande " + M("m") + ".")] }); } return null; };
  add("ineq", 3, [ineqFrac2, old("ineq", 3, ["offres"]), old("ineq", 3, ["double-negatif"]), old("ineq", 2, ["parentheses"]), ineqParam]);
  T12.ineq = [["Résoudre ax < b, x + b < c, vérifier une solution", ["ax-positif", "x-plus-b", "verif"]], ["Résoudre (coefficient négatif : le sens change)", ["deux-membres", "parentheses", "erreur"]], ["Inéquations à fractions", ["fractions", "ineq-frac2"]], ["Double inégalité, aucune ou toutes les solutions", ["double-negatif", "aucune-tous"]], ["Problèmes (comparer des offres)", ["offres", "ineq-param"]]];
  C12L.ineq = ["ax < b (a > 0), x + b < c, vérifier une solution, aucune ou tous", "Parenthèses, double inégalité, offres, deux membres, fraction", "Deux fractions, offres, double inégalité"];
  T12.sysgraph = [["Lire la solution sur le graphique", ["lecture-general", "lecture", "bougies", "trois-droites", "demi-unites", "concourantes-lues"]], ["Calculer le point d'intersection", ["egaliser", "egaliser-frac", "concourantes"]], ["Parallèles ou confondues : paramètre, nombre de solutions", ["paralleles", "pente-lue-parallele", "propor", "confondues", "unique", "confondues2"]]];
  /* 11.12 (/contenu N3 c, décision de l'enseignant) : sysgraph recomposé pour la 1re Collège SEULE (liste L12, co [12] ; MP, France
     et autres classes gardent ch1c_sys.js). Grille du 10.12 : N1 = une lecture ou un calcul direct, nombre de solutions de deux
     droites y = ax + b ; N2 = paramètre (deux étapes), point fractionnaire ; N3 = paramètre à deux valeurs (m² = …, une seule
     convient), point lu puis calculé, droites concourantes, demi-unités. ≥ 3 techniques et ≥ 4 formes par niveau (ref_matu). */
  const sysS = (...rows) => M("\\begin{cases} " + rows.join(" \\\\ ") + " \\end{cases}");
  const QL12 = (q, labs, k, sol, ctx, tr) => { const x = TRX.QN(q + "<br>Tape " + labs.map((l, i) => (i + 1) + " pour " + l).join(", ") + ".", k, sol + " Réponse : " + k + ".", { ctx, guide: [TRX.GR("Numéro ?", k, sol)], traps: tr || [] }); x.choix = labs.length; x.shownOk = true; x.co = [12]; return x; };
  const nbSol = () => { const t = R.int(0, 2), a = R.nz(-4, 4), b = R.int(-6, 6); let c = a, d = b;
    if (t === 0) { do d = R.int(-6, 6); while (d === b); } else if (t === 1) { do c = R.nz(-4, 4); while (c === a); d = R.int(-6, 6); }
    const e2 = t === 2 ? "y = " + (b ? b + (a < 0 ? " - " : " + ") + (Math.abs(a) === 1 ? "" : Math.abs(a)) + "x" : (a === -1 ? "-" : a === 1 ? "" : a) + "x") : "y = " + lin(c, d);
    const why = t === 0 ? "même pente " + M(a) + ", ordonnées à l'origine différentes : droites parallèles, aucune solution." : t === 1 ? "pentes différentes (" + M(a) + " et " + M(c) + ") : droites sécantes, une seule solution." : "c'est la même droite écrite autrement : une infinité de solutions.";
    return QL12("Combien de solutions le système " + sysS("y = " + lin(a, b), e2) + " a-t-il ?", ["aucune", "une seule", "une infinité"], t + 1, "Compare les pentes et les ordonnées à l'origine : " + why, "nb-sol",
      [TR(t === 1 ? 1 : 2, t === 1 ? "Les pentes sont différentes : les droites se coupent." : "Même pente : les droites ne se coupent pas en un seul point.")].filter((x) => x.v !== t + 1)); };
  const AB = [[2, 8, 4], [1, 9, 3], [1, 4, 2], [3, 12, 6], [2, 18, 6], [4, 9, 6], [3, 3, 3], [1, 16, 4], [2, 2, 2]];
  const paramCarre = () => { const [A, B, k] = pk(AB), sw = R.rand() < 0.5 ? 1 : -1, p = A * R.nz(-4, 5), q = sw * (k / A) * p, ask0 = R.rand() < 0.6; if (!Number.isInteger(q) || !p) return null;
    const none = -sw * k, inf = sw * k, v = ask0 ? none : inf;
    return Qv("Pour quelle valeur de " + M("m") + " le système " + sysS("mx + " + (A === 1 ? "" : A) + "y = " + p, B + "x + my = " + q) + (ask0 ? " n'a-t-il aucune solution ?" : " a-t-il une infinité de solutions ?"), v,
      "Pas de solution unique quand les coefficients de " + M("x") + " et de " + M("y") + " sont proportionnels : " + M("\\frac{m}{" + B + "} = \\frac{" + A + "}{m}") + ", donc " + M("m^2 = " + A * B) + " et " + M("m = " + k) + " ou " + M("m = -" + k) + ". Pour " + M("m = " + inf) + ", les membres de droite sont dans le même rapport : droites confondues (infinité) ; pour " + M("m = " + none) + ", ils ne le sont pas : droites parallèles (aucune solution).",
      { ctx: "param-carre", guide: [GS("Coefficients proportionnels : " + M("m \\cdot m = " + A + " \\cdot " + B) + ". Que vaut " + M("m^2") + " ?", A * B, M(A * B) + "."), GS("Valeur positive de " + M("m") + " ?", k, M(k) + " (ou " + M(-k) + ")."), GS("Pour " + M("m = " + inf) + ", la 2e équation est la 1re multipliée par " + M(fT(F(B, inf))) + ", membre de droite compris. Donc, pour " + (ask0 ? "aucune solution" : "une infinité") + ", " + M("m") + " = ?", v, M("m = " + v) + ".")],
        traps: [TR(-v, ask0 ? "Pour " + M("m = " + inf) + ", les deux équations sont proportionnelles en entier : droites confondues, une infinité de solutions." : "Pour " + M("m = " + none) + ", les membres de droite ne sont pas dans le même rapport : droites parallèles, aucune solution."), TR(A * B, "C'est " + M("m^2") + " ; prends la racine."), TR(Math.sqrt(A * B) * 2, M("m^2 = " + A * B) + " : " + M("m = \\pm " + k) + ".")] }); };
  const QP12 = (q, vals, sol, o) => ({ q, spec: { kind: "pair", values: vals.map(fv) }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, fig: o.fig, co: [12], canon: vals.map(fC).join(" ; ") });
  const lueCalc = () => { const s = pk([2, -2, 3, -1, 1, -3, 0.5, -0.5]), h = R.int(-3, 3), c = R.nz(-3, 3), e = R.int(-5, 5); if (c === s || h === 0 && s === 1) return null;
    const S = s === 0.5 ? F(1, 2) : s === -0.5 ? F(-1, 2) : F(s, 1), num = F((e - h) * S[1], S[0] - c * S[1]), x = num, y = F(S[0] * x[0] + h * S[1] * x[1], S[1] * x[1]); if (x[1] === 1 || x[1] > 7 || Math.abs(fv(x)) > 6 || Math.abs(fv(y)) > 8) return null;
    const sT = fT(S), dEq = "y = " + (S[1] === 1 ? lin(s, h) : (s < 0 ? "-" : "") + "\\frac{1}{2}x" + (h ? sg(h) : ""));
    return QP12("La droite " + M("(d)") + " est tracée. La droite " + M("(g)") + " a pour équation " + M("y = " + lin(c, e)) + ". Trouve l'équation de " + M("(d)") + " sur le graphique, puis calcule les coordonnées exactes du point d'intersection de " + M("(d)") + " et " + M("(g)") + " (fractions acceptées). Réponds « x ; y ».", [x, y],
      "Sur le graphique : " + M("(d)") + " coupe l'axe vertical en " + M(h) + " et a pour pente " + M(sT) + " : " + M(dEq) + ". On égalise : " + M(dEq.slice(4) + " = " + lin(c, e)) + ", " + M("x = " + fT(x)) + " ; " + M("y = " + fT(y)) + ".",
      { ctx: "lue-calculee", fig: FIG.plot([{ f: (t) => s * t + h }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "droite (d)" }),
        guide: [GS("Ordonnée à l'origine de " + M("(d)") + " (lue) ?", h, M(h) + "."), GS("Pente de " + M("(d)") + " (lue : de combien monte-t-elle quand on avance de 1) ?", s, M(sT) + "."), GS(M("x") + " du point d'intersection (fraction) ?", fv(x), M("x = " + fT(x)) + "."), { ask: "Point « x ; y » ?", spec: { kind: "pair", values: [fv(x), fv(y)] }, sol: M("(" + fT(x) + " \\,;\\, " + fT(y) + ")") + "." }],
        traps: [{ spec: { kind: "pair", values: [fv(y), fv(x)] }, m: "x d'abord, puis y." }, { spec: { kind: "pair", values: [Math.round(fv(x)), Math.round(fv(y))] }, m: "Le point n'est pas sur un nœud du quadrillage : calcule-le exactement." }] }); };
  const rt12 = (f) => () => { for (let i = 0; i < 40; i++) { const q = f(); if (q) return q; } return null; };
  /* N1 « mâché » (enseignant, 11.12) : données sur la figure, question d'une ligne ; bougies (situation), lecture et
     lecture-general (énoncés longs) au N2. */
  const lecture1 = () => { const x0 = R.int(-3, 3), y0 = R.int(-3, 3); if (x0 === y0 || !x0 && !y0) return null; let a, c; do { a = R.nz(-2, 2); c = R.nz(-2, 2); } while (a === c); const b = y0 - a * x0, d = y0 - c * x0; if (Math.abs(b) > 6 || Math.abs(d) > 6) return null;
    return QP12("Solution du système formé par les deux droites tracées ? Réponds « x ; y ».", [F(x0), F(y0)], "Les droites se coupent en " + M("(" + x0 + " \\,;\\, " + y0 + ")") + " : c'est la solution.",
      { ctx: "lecture-1", fig: FIG.plot([{ f: (x) => a * x + b }, { f: (x) => c * x + d, cls: "f-blue" }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6] }), guide: [{ ask: "Solution « x ; y » (point où les droites se coupent) ?", spec: { kind: "pair", values: [x0, y0] }, sol: M("(" + x0 + " \\,;\\, " + y0 + ")") + "." }],
        traps: [{ spec: { kind: "pair", values: [y0, x0] }, m: "x d'abord, puis y." }] }); };
  const verifPt = () => { const x0 = R.nz(-4, 4), y0 = R.nz(-5, 5), a = R.nz(-3, 3), c = R.nz(-3, 3); if (a === c) return null; const ok = R.rand() < 0.5, yy = ok ? y0 : y0 + R.nz(-2, 2), b = y0 - a * x0, d = yy - c * x0;
    return QL12("Le point " + M("(" + x0 + " \\,;\\, " + y0 + ")") + " est-il la solution du système " + sysS("y = " + lin(a, b), "y = " + lin(c, d)) + " ?", ["oui", "non"], ok ? 1 : 2,
      "1re équation : " + M(a + " \\cdot (" + x0 + ")" + (b ? sg(b) : "") + " = " + y0) + " ✓ ; 2e : " + M(c + " \\cdot (" + x0 + ")" + (d ? sg(d) : "") + " = " + (c * x0 + d)) + (ok ? " ✓ : oui." : " ≠ " + y0 + " : non."), "verif-point"); };
  add("sysgraph", 1, [rt12(lecture1), old("sysgraph", 1, ["egaliser"]), nbSol, rt12(verifPt)]);
  add("sysgraph", 2, [old("sysgraph", 1, ["lecture"]), old("sysgraph", 1, ["lecture-general"]), old("sysgraph", 1, ["bougies"]), old("sysgraph", 1, ["paralleles"]), old("sysgraph", 2, ["propor"]), old("sysgraph", 2, ["confondues"]), old("sysgraph", 2, ["egaliser-frac"]), old("sysgraph", 2, ["pente-lue-parallele"]), old("sysgraph", 2, ["trois-droites"])]);
  const PL12 = (f, ask, opts, k, sol) => () => { const q = f(); if (!q) return null; /* 11.12 (grille) : au N3, la 1re étape du pas à pas demande le plan */
    q.guide = [{ ask: ask + " Tape " + opts.map((o, i) => (i + 1) + " pour « " + o + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol }].concat(q.guide || []); return q; };
  add("sysgraph", 3, [PL12(rt12(paramCarre), "Plan ?", ["remplacer m par 0", "écrire que les coefficients de x et de y sont proportionnels", "résoudre par substitution"], 2, "Pas de solution unique : coefficients de x et de y proportionnels."),
    PL12(rt12(lueCalc), "Plan ?", ["lire l'équation de (d), puis égaliser les deux équations", "lire le point d'intersection sur le quadrillage", "additionner les deux équations"], 1, "Le point n'est pas sur un nœud : on lit l'équation de (d), puis on calcule."), old("sysgraph", 3, ["unique", "confondues2"]), old("sysgraph", 3, ["concourantes", "concourantes-lues"]), old("sysgraph", 3, ["demi-unites"])]);
  T12.sysgraph[1][1].push("lue-calculee"); T12.sysgraph[0][1].push("lecture-1"); T12.sysgraph[1][1].push("verif-point"); T12.sysgraph[2][1].push("nb-sol", "param-carre");
  C12L.sysgraph = ["Lire ou calculer un point d'intersection, nombre de solutions", "Paramètre (parallèles, confondues), point fractionnaire, trois droites", "Paramètre à deux valeurs, droite lue puis calcul exact, droites concourantes, demi-unités"];
  add("eqspec", 1, [old("eqspec", 1, ["indeterminee", "impossible", "xzero"]), old("eqspec", 2, ["parentheses"])]); /* 13.12 (/contenu, audit 1re) : erreur (trouver l'erreur : méthode à trouver) plus au N1 */
  add("eqspec", 2, [old("eqspec", 2, ["identite", "produits"]), old("eqspec", 1, ["unique"]), old("eqspec", 3, ["param-aucune"])]);
  /* 13.12 (/contenu, audit 1re, vrais N3) : problèmes inverses (paramètres) pour eqspec, sysineq, affzero. */
  const parN = (v) => (v < 0 ? "(" + v + ")" : String(v));
  const QP2 = (q, vals, sol, o) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.join(" ; ") });
  const paramAB = () => { for (let t = 0; t < 30; t++) { const k = R.nz(-6, 6), c = R.nz(-5, 5); if (Math.abs(k) === 1) continue;
      return QP2("Pour quelles valeurs de " + M("a") + " et " + M("b") + " l'équation " + M("a(x" + sg(c) + ") = " + k + "x + b") + " a-t-elle tous les nombres pour solutions ? Réponds « a ; b ».", [k, k * c],
        "Développé : " + M("ax" + sg(c) + "a = " + k + "x + b") + " pour tout " + M("x") + " : il faut les mêmes coefficients, " + M("a = " + k) + " et " + M("b = " + c + " \\cdot " + parN(k) + " = " + k * c) + ".",
        { ctx: "param-ab", guide: [GS("Plan : développer, puis identifier les coefficients de " + M("x") + " et les constantes. " + M("a") + " = ?", k, M("a = " + k) + " (coefficients de " + M("x") + ")."), GS(M("b") + " = ?", k * c, M("b = " + c + "a = " + k * c) + ".")],
          traps: [{ spec: { kind: "pair", values: [k, c] }, m: "La constante de gauche est " + c + "a, pas " + c + "." }, { spec: { kind: "pair", values: [k, -k * c] }, m: "Attention au signe de " + c + "a." }] }); } return null; };
  const sysParam = () => { for (let t = 0; t < 30; t++) { const b = R.int(3, 12), n = R.int(3, 6), a = b - n;
      return Qv("Pour quel entier " + M("a") + " le système " + M("\\begin{cases} x > a \\\\ x \\le " + b + " \\end{cases}") + " a-t-il exactement " + M(n) + " solutions entières ?", a,
        "Solutions : " + M("]a \\,;\\, " + b + "]") + ". Les entiers sont " + M("a + 1, \\ldots, " + b) + ", il y en a " + M(b + " - a") + " : " + M(b + " - a = " + n) + ", donc " + M("a = " + a) + " (entiers " + (a + 1) + " à " + b + ").",
        { ctx: "sys-param", guide: [GS("Plan : écrire l'ensemble des solutions, puis compter ses entiers. Le plus grand entier solution ?", b, M(b) + " (inclus)."), GS(M("a") + " = ?", a, M(b + " - a = " + n) + " : " + M("a = " + a) + " (" + M("a") + " est exclu).")],
          traps: [TR(a + 1, "x > a : a est exclu, les entiers vont de a + 1 à " + b + "."), TR(a - 1, "Compte les entiers de a + 1 à " + b + " : il y en a " + b + " − a.")] }); } return null; };
  const zeroParam = () => { for (let t = 0; t < 40; t++) { const z = R.nz(-4, 4), A = R.nz(-3, 3), B = R.nz(-4, 4); // f(x) = (m + A)x + Bm + 2 ; f(z) = 0 ⇔ m(z + B) = −(zA + 2)
      if (z + B === 0) continue; const num = -(z * A + 2), mm = num / (z + B); if (!Number.isInteger(mm) || Math.abs(mm) <= 1 || mm + A === 0) continue; /* 14.12 (robot, affzero-3-4rh : m = 1) */
      return Qv("Pour quelle valeur de " + M("m") + " la fonction " + M("f(x) = (m" + sg(A) + ")x" + (B === 1 ? " + m" : B === -1 ? " - m" : sg(B) + "m") + " + 2") + " a-t-elle pour zéro " + M("x = " + z) + " ?", mm,
        M("f(" + z + ") = 0") + " : " + M(parN(z) + "(m" + sg(A) + ")" + (B === 1 ? " + m" : B === -1 ? " - m" : sg(B) + "m") + " + 2 = 0") + ", " + M("(" + (z + B) + ")m" + sg(z * A + 2) + " = 0") + ", donc " + M("m = " + mm) + " (et " + M("m" + sg(A) + " = " + (mm + A) + " \\ne 0") + " : f est bien affine).",
        { ctx: "zero-param", guide: [GS("Plan : un zéro annule f. On remplace " + M("x") + " par " + M(z) + " : coefficient de " + M("m") + " dans " + M("f(" + z + ")") + " ?", z + B, M(z + B) + "."), GS(M("m") + " = ?", mm, M("m = " + mm) + ".")],
          traps: [TR(-mm, "Attention au signe en isolant m."), TR(z, "z est le zéro ; on cherche m.")] }); } return null; };
  add("eqspec", 3, [old("eqspec", 3, ["produits-unique"]), old("eqspec", 3, ["param-tous", "param-aucune"]), old("eqspec", 2, ["erreur"]), paramAB]);
  T12.eqspec = [["Aucune solution, tous les nombres, x = 0 (cas directs)", ["indeterminee", "impossible", "unique", "xzero"]], ["Après développement (parenthèses, produits, identités)", ["parentheses", "identite", "produits", "produits-unique"]], ["Paramètre : aucune ou toutes les solutions", ["param-tous", "param-aucune", "param-ab"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.eqspec = ["Aucune, tous, x = 0, parenthèses, erreur", "Identités, produits, paramètre", "Produits à solution unique, paramètre, erreur"];
  add("affzero", 1, [old("affzero", 1, ["zero"]), old("affzero", 1, ["signe+"]), old("affzero", 1, ["bougie", "reservoir"])]);
  add("affzero", 2, [old("affzero", 2, ["zerofrac"]), old("affzero", 2, ["signe-", "large"]), old("affzero", 3, ["fg"])]);
  add("affzero", 3, [old("affzero", 3, ["develop"]), old("affzero", 3, ["trottinette"]), zeroFrac2, old("affzero", 3, ["fg"]), zeroParam]);
  T12.affzero = [["Zéro d'une fonction affine", ["zero", "zerofrac", "zero-frac2", "zero-param"]], ["Signe : résoudre f(x) > 0, f(x) ≤ 0", ["signe+", "signe-", "large", "develop"]], ["Problèmes, comparer f(x) et g(x)", ["bougie", "reservoir", "trottinette", "fg"]]];
  C12L.affzero = ["Zéro, signe, bougie, réservoir", "Zéro fractionnaire, coefficient négatif, f(x) > g(x)", "Développer, trottinette, zéro d'une somme de fractions"];
  add("sysineq", 1, [old("sysineq", 1, ["vide"]), sysInter, sysVerif]); /* 13.12 soir (N1 = automatisme) : simple, double, notes → N2 */
  add("sysineq", 2, [old("sysineq", 2, ["negatif"]), old("sysineq", 2, ["double"]), old("sysineq", 2, ["notes"]), old("sysineq", 3, ["fractions"]), old("sysineq", 1, ["simple"])]);
  add("sysineq", 3, [old("sysineq", 3, ["rectangle"]), old("sysineq", 3, ["fractions", "trois"]), doubleFrac, sysParam]);
  T12.sysineq = [["Système de deux inéquations (intersection)", ["inter-donnees", "verif-sys", "simple", "vide", "negatif", "sys-param"]], ["Double inégalité", ["double", "double-frac"]], ["Plusieurs inéquations, fractions", ["fractions", "trois"]], ["Problèmes (notes, rectangle)", ["notes", "rectangle"]]];
  C12L.sysineq = ["Intersection donnée, vérifier une solution, sans solution", "Sens retourné, double, notes, fractions, deux inéquations à résoudre", "Rectangle, trois inéquations, double inégalité à fraction"];

  globalThis.DEG12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => DEG12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre distrib factor factor2 idrem monomes parenth polyop reduire — 6. Calcul littéral (08.12, chapitres à la demande : build.py)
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
      { ctx: "produit-identites", canon: v + "^4 - " + A4, guide: [GX("Produit des deux premiers facteurs", v + "^2-" + a * a, M(v + "^2 - " + a * a) + "."), GX("Résultat", v + "^4-" + A4, M(v + "^4 - " + A4) + ".")], traps: [{ e: v + "^4+" + A4, m: "C'est encore une identité \\((a - b)(a + b) = a^2 - b^2\\) : le signe est « − »." }] }); };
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
      const f1 = [a - c, b - d], f2 = [a + c, b + d]; const g2 = (x, y) => (y ? g2(y, x % y) : Math.abs(x)); if (!f1[0] || !f2[1] || g2(Math.abs(f1[0]), Math.abs(f1[1])) !== 1 || g2(Math.abs(f2[0]), Math.abs(f2[1])) !== 1) continue; /* 13.12 (lecture critique 1re C ch. 6) : facteurs sans diviseur commun (« (x − 2)(3x − 6) » = 3(x − 2)² avant) */ const E = "(" + pE(f1) + ")*(" + pE(f2) + ")";
      return QX("Factorise : " + M(bT(a, b) + "^2 - " + bT(c, d) + "^2") + ". Réduis chaque facteur.", E,
        M("A^2 - B^2 = (A - B)(A + B)") + " : " + M("\\left[" + bT(a, b) + " - " + bT(c, d) + "\\right]\\left[" + bT(a, b) + " + " + bT(c, d) + "\\right] = (" + pT(f1) + ")(" + pT(f2) + ")") + ".",
        { ctx: "diff-carres-binomes", form: "product", canon: "(" + pT(f1) + ")(" + pT(f2) + ")", guide: [GX("Premier facteur " + M("A - B") + " réduit", pE(f1), M(pT(f1)) + "."), GX("Factorisation", E, M("(" + pT(f1) + ")(" + pT(f2) + ")") + ".", "product")],
          traps: [{ e: "(" + pE([a - c, b + d]) + ")*(" + pE(f2) + ")", m: "Dans " + M("A - B") + ", le « − » porte sur toute la parenthèse " + M(bT(c, d)) + "." }] }); } return null; };

  /* 02.12 (décision n° 5 de l'enseignant : de vraies formes de niveau 3 pour reduire et parenth) */
  const gg = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const Fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gg(n, d) || 1; return [n / g, d / g]; };
  const frT = (f, lead) => { const a = Math.abs(f[0]), t = f[1] === 1 ? (a === 1 ? "" : String(a)) : "\\frac{" + a + "}{" + f[1] + "}"; return (f[0] < 0 ? (lead ? "-" : " - ") : lead ? "" : " + ") + t; };
  const frE = (f) => "(" + f[0] + "/" + f[1] + ")";
  const lettresFrac = () => { for (let t = 0; t < 40; t++) { const ds = pk([[2, 3, 6], [3, 4, 12], [2, 5, 10], [4, 6, 12], [3, 6, 2]]), c = [R.nz(-5, 5), R.nz(-5, 5), R.nz(-5, 5), R.nz(-5, 5)], d = [ds[0], ds[1], ds[2], ds[0]];
      const t1 = Fr(c[0], d[0]), t2 = Fr(c[1], d[1]), t3 = Fr(c[2], d[2]), t4 = Fr(c[3], d[3]); if ([t1, t2, t3, t4].some((x) => x[1] === 1)) continue;
      const A = Fr(t1[0] * t3[1] + t3[0] * t1[1], t1[1] * t3[1]), B = Fr(t2[0] * t4[1] + t4[0] * t2[1], t2[1] * t4[1]); if (!A[0] || !B[0] || A[1] === 1 && B[1] === 1) continue;
      const E = frE(A) + "*a^2*b+" + frE(B) + "*a*b^2", T = frT(A, true) + "a^{2}b" + frT(B) + "ab^{2}";
      return QX("Réduis : " + M(frT(t1, true) + "a^2b" + frT(t2) + "ab^2" + frT(t3) + "a^2b" + frT(t4) + "ab^2"), E, "On regroupe les termes semblables : " + M("\\left(" + frT(t1, true) + frT(t3) + "\\right)a^2b + \\left(" + frT(t2, true) + frT(t4) + "\\right)ab^2 = " + T) + " (" + M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables).",
        { ctx: "lettres-frac", canon: T, guide: [GS("Coefficient de " + M("a^2b") + " ?", A[0] / A[1], M(frT(t1, true) + frT(t3) + " = " + frT(A, true).replace(/^-?$/, (m) => m + "1")) + "."), GS("Coefficient de " + M("ab^2") + " ?", B[0] / B[1], M(frT(t2, true) + frT(t4) + " = " + frT(B, true).replace(/^-?$/, (m) => m + "1")) + "."), GX("Résultat réduit", E, M(T) + ".")],
          traps: [{ e: "(" + (A[0] * B[1] + B[0] * A[1]) + "/" + A[1] * B[1] + ")*a^2*b", m: M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables : on ne les additionne pas." }] }); } return null; };
  const reduireValeur = () => { for (let t = 0; t < 40; t++) { const p = R.nz(-4, 4), q = R.nz(-4, 4), r = R.nz(-4, 4), u = R.nz(-4, 4), w = R.nz(-4, 4), a = R.nz(-3, 3), b = R.nz(-3, 3);
      const k2 = p + r, k1 = q + u; if (!k2 || !k1 || w === 0) continue; const v = k2 * a * a * b + k1 * a * b * b + w * a * b; if (Math.abs(v) > 200 || a === b) continue;
      const mono = (c, m, first) => (c < 0 ? (first ? "-" : " - ") : first ? "" : " + ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + m;
      const ex = mono(p, "a^2b", true) + mono(q, "ab^2") + mono(w, "ab") + mono(r, "ba^2") + mono(u, "b^2a"), red = mono(k2, "a^2b", true) + mono(k1, "ab^2") + mono(w, "ab");
      return Qv("Réduis " + M("E = " + ex) + ", puis calcule " + M("E") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v,
        M("ba^2 = a^2b") + " et " + M("b^2a = ab^2") + " : " + M("E = " + red) + ". Pour " + M("a = " + a + ", b = " + b) + " : " + M(k2 + " \\cdot " + a * a + " \\cdot " + (b < 0 ? "(" + b + ")" : b) + " + " + (k1 < 0 ? "(" + k1 + ")" : k1) + " \\cdot " + (a < 0 ? "(" + a + ")" : a) + " \\cdot " + b * b + " + " + (w < 0 ? "(" + w + ")" : w) + " \\cdot " + (a < 0 ? "(" + a + ")" : a) + " \\cdot " + (b < 0 ? "(" + b + ")" : b) + " = " + v) + ".",
        { ctx: "reduire-valeur", guide: [GX("Forme réduite de " + M("E"), k2 + "*a^2*b+(" + k1 + ")*a*b^2+(" + w + ")*a*b", M(red) + "."), GS("Valeur pour " + M("a = " + a + ", b = " + b) + " ?", v, M(v) + ".")],
          traps: [{ v: -k2 * a * a * b + k1 * a * b * b + w * a * b, m: "Le carré d'un nombre négatif est positif : " + M("(" + -Math.abs(a) + ")^2 = " + a * a) + "." }].filter((x) => x.v !== v) }); } return null; };
  const opposeFrac = () => { for (let t = 0; t < 40; t++) { const [d1, d2] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 6]]), a1 = R.nz(-5, 5), b1 = R.nz(-5, 5), a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
      const x1 = Fr(a1, d1), c1 = Fr(b1, d2), x2 = Fr(a2, d2), c2 = Fr(b2, d1); if ([x1, c1, x2, c2].some((f) => f[1] === 1)) continue;
      const X = Fr(-x1[0] * x2[1] - x2[0] * x1[1], x1[1] * x2[1]), C = Fr(-c1[0] * c2[1] - c2[0] * c1[1], c1[1] * c2[1]); if (!X[0] || !C[0]) continue;
      const E = frE(X) + "*x+" + frE(C), T = frT(X, true) + "x" + (C[0] < 0 ? " - " : " + ") + (C[1] === 1 ? Math.abs(C[0]) : "\\frac{" + Math.abs(C[0]) + "}{" + C[1] + "}");
      const par = (u, v) => "\\left(" + frT(u, true) + "x" + (v[0] < 0 ? " - " : " + ") + "\\frac{" + Math.abs(v[0]) + "}{" + v[1] + "}\\right)";
      return QX("Réduis : " + M("-" + par(x1, c1) + " - " + par(x2, c2)), E, "Un « − » devant une parenthèse change tous les signes : on regroupe les " + M("x") + " (dénominateur commun " + M(x1[1] * x2[1] / gg(x1[1], x2[1])) + ") et les constantes : " + M(T) + ".",
        { ctx: "oppose-frac", canon: T, guide: [GS("Coefficient de " + M("x") + " ?", X[0] / X[1], M(frT(Fr(-x1[0], x1[1]), true) + frT(Fr(-x2[0], x2[1])) + " = " + frT(X, true).replace(/^-?$/, (m) => m + "1")) + "."), GS("Terme constant ?", C[0] / C[1], M(frT(Fr(-c1[0], c1[1]), true) + frT(Fr(-c2[0], c2[1])) + " = " + (C[1] === 1 ? C[0] : (C[0] < 0 ? "-" : "") + "\\frac{" + Math.abs(C[0]) + "}{" + C[1] + "}")) + "."), GX("Résultat réduit", E, M(T) + ".")],
          traps: [{ e: frE(X) + "*x+" + frE(Fr(c1[0] * c2[1] - c2[0] * c1[1], c1[1] * c2[1])), m: "Le « − » devant la première parenthèse change AUSSI le signe de la constante." }] }); } return null; };
  const crochetsAB = () => { for (let t = 0; t < 40; t++) { const p = ri(2, 6), q = ri(2, 5), r = ri(2, 4), s2 = ri(2, 5), u = ri(2, 4);
      // p a − [q b − (a − r b) − [s a − (b − u a)]]
      const inA = -1 - s2 - u, inB = q + r + 1; const A = p - inA, B = -inB; if (!A || !B) continue;
      const E = A + "*a+(" + B + ")*b", T = pT([A, 0]).replace("x", "a") + (B < 0 ? " - " + (B === -1 ? "" : -B) : " + " + B) + "b";
      return QX("Réduis : " + M(p + "a - \\left[" + q + "b - (a - " + r + "b) - \\left[" + s2 + "a - (b - " + u + "a)\\right]\\right]"), E,
        "De l'intérieur vers l'extérieur : " + M(s2 + "a - (b - " + u + "a) = " + (s2 + u) + "a - b") + " ; grand crochet " + M(q + "b - a + " + r + "b - " + (s2 + u) + "a + b = " + inA + "a + " + inB + "b") + " ; enfin " + M(p + "a - (" + inA + "a + " + inB + "b) = " + T) + ".",
        { ctx: "crochets-ab", canon: T, guide: [GX("Crochet intérieur " + M(s2 + "a - (b - " + u + "a)"), (s2 + u) + "*a-b", M((s2 + u) + "a - b") + "."), GX("Grand crochet réduit", inA + "*a+" + inB + "*b", M(inA + "a + " + inB + "b") + "."), GX("Résultat", E, M(T) + ".")],
          traps: [{ e: (p + inA) + "*a+(" + inB + ")*b", m: "Le « − » devant le grand crochet change TOUS ses signes." }] }); } return null; };
  const erreurEtape = () => { for (let t = 0; t < 40; t++) { const a = ri(2, 6), b = ri(2, 7), c = ri(2, 5), d = ri(1, 6), k = ri(1, 3);
      // a x − [b − (c x − d)] : étape 1 a x − [b − c x + d] ; étape 2 a x − b + c x − d ; étape 3 (a + c) x − b − d
      if (a === c || d === b) continue; const wrong = k, s1 = wrong === 1 ? a + "x - [" + b + " - " + c + "x - " + d + "]" : a + "x - [" + b + " - " + c + "x + " + d + "]";
      const s2 = wrong === 1 ? a + "x - " + b + " + " + c + "x + " + d : wrong === 2 ? a + "x - " + b + " - " + c + "x - " + d : a + "x - " + b + " + " + c + "x - " + d;
      const s3 = wrong === 1 ? pT([a + c, d - b]) : pT([a - c, -b - d]);
      const lines = ["\\text{Étape 1 : } " + s1.replace(/\[/g, "\\left[").replace(/\]/g, "\\right]"), "\\text{Étape 2 : } " + s2, "\\text{Étape 3 : } " + s3];
      const Rx = (a + c) + "*x-" + (b + d), RT = (a + c) + "x - " + (b + d);
      return { q: "Léo réduit " + M(a + "x - \\left[" + b + " - (" + c + "x - " + d + ")\\right]") + " :<br>" + lines.map((l) => M(l)).join("<br>") + "<br>Quelle étape contient la PREMIÈRE erreur ? Écris son numéro (1, 2 ou 3).",
        spec: { kind: "value", value: wrong }, sol: "Étape " + wrong + " : " + ["« " + M("-(" + c + "x - " + d + ")") + " » donne " + M("-" + c + "x + " + d) + ".", "le « − » devant le crochet change tous les signes : " + M(a + "x - " + b + " + " + c + "x - " + d) + ".", "on regroupe : " + M(a + "x + " + c + "x = " + (a + c) + "x") + " et " + M("-" + b + " - " + d + " = " + -(b + d)) + "."][wrong - 1] + " Résultat correct : " + M(RT) + ".",
        guide: [GX("Réduis toi-même " + M(a + "x - \\left[" + b + " - (" + c + "x - " + d + ")\\right]"), Rx, M(RT) + "."), GS("Première étape fausse ?", wrong, "Étape " + wrong + ".")], traps: [], ctx: "erreur-etape", co: [12], shownOk: true, choix: 3 }; } return null; };
  /* ---------- niveaux et techniques ---------- */
  add("reduire", 1, [old("reduire", 2, ["x2", "desordre"]), old("reduire", 2, ["decimaux"]), old("reduire", 2, ["xy"]), old("reduire", 3, ["fractions"])]);
  add("reduire", 2, [old("reduire", 3, ["erreur"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["fractions"]), old("reduire", 2, ["xy"])]);
  add("reduire", 3, [old("reduire", 3, ["fractions-binomes"]), lettresFrac, reduireValeur, crochets3]);
  T12.reduire = [["Réduire et ordonner (une lettre, décimaux)", ["x2", "desordre", "decimaux", "erreur", "crochets3"]], ["Plusieurs lettres", ["xy", "a2b", "lettres-frac", "reduire-valeur"]], ["Fractions (une seule fraction)", ["fractions", "fractions-binomes"]]];
  C12L.reduire = ["Réduire, ordonner, deux lettres, fractions", "Erreur, a²b, fractions", "Une seule fraction, coefficients fractionnaires, réduire puis calculer, crochets"];
  add("monomes", 1, [old("monomes", 2, ["deuxlettres", "carre"]), old("monomes", 3, ["quotient"]), old("monomes", 2, ["erreur"])]);
  add("monomes", 2, [old("monomes", 2, ["erreur"]), old("monomes", 2, ["trois"]), old("monomes", 3, ["manquant"]), old("monomes", 3, ["racine"]), old("monomes", 3, ["quotient"])]);
  add("monomes", 3, [monomeQuot2, old("monomes", 3, ["racine"]), old("monomes", 2, ["trois"]), old("monomes", 3, ["manquant"])]);
  T12.monomes = [["Produits et puissances de monômes", ["deuxlettres", "carre", "trois"]], ["Quotients, monôme manquant", ["quotient", "manquant", "monome-quot2"]], ["Racine carrée d'un monôme", ["racine"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.monomes = ["Produits, carrés, quotient, erreur", "Trois facteurs, monôme manquant, racine", "Quotient d'un produit avec carré, racine"];
  add("parenth", 1, [old("parenth", 2, ["oppose", "opposes"]), old("parenth", 2, ["trois"]), old("parenth", 3, ["erreur"])]);
  add("parenth", 2, [old("parenth", 3, ["crochets", "emboite"]), old("parenth", 2, ["opposes"]), old("parenth", 3, ["erreur"])]);
  add("parenth", 3, [crochets3, crochetsAB, opposeFrac, erreurEtape]);
  T12.parenth = [["Opposé d'une parenthèse", ["oppose", "opposes", "oppose-frac"]], ["Plusieurs parenthèses, crochets imbriqués", ["trois", "crochets", "emboite", "crochets3", "crochets-ab"]], ["Trouver l'erreur", ["erreur", "erreur-etape"]]];
  C12L.parenth = ["Opposés, trois parenthèses, erreur", "Crochets, parenthèses emboîtées", "Crochets à trois étages (une ou deux lettres), opposés à fractions, étape fausse"];
  add("distrib", 1, [old("distrib", 2, ["trinome", "erreur"]), old("distrib", 2, ["double", "double2"]), old("distrib", 2, ["deuxsimples"])]);
  add("distrib", 2, [old("distrib", 2, ["erreur"]), old("distrib", 3, ["dec-deux", "troisdev"]), old("distrib", 3, ["deuxlettres"]), old("distrib", 3, ["difference"])]);
  add("distrib", 3, [old("distrib", 3, ["degre3"]), old("distrib", 3, ["deuxdev"]), old("distrib", 3, ["difference"]), epreuveDev]);
  T12.distrib = [["Simple distributivité", ["trinome", "erreur"]], ["Double distributivité", ["double", "double2"]], ["Développer et réduire une somme de produits", ["deuxsimples", "dec-deux", "troisdev", "deuxdev", "epreuve-dev"]], ["Plusieurs lettres, degré 3", ["deuxlettres", "degre3"]], ["Différence de deux produits", ["difference"]]];
  C12L.distrib = ["Simple et double distributivité, deux produits", "Décimaux, trois produits, deux lettres, différence", "Degré 3, produit et carré (épreuve), différence"];
  add("idrem", 1, [old("idrem", 2, ["diff2", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"])]);
  /* 02.12 (suite complète du soir : trouve_erreur, parcours dec27 n° 22) : « Trouve l'erreur » (monomes, distrib, idrem) et
     « completer » (idrem, référentiel 1.AL.02b) aussi au niveau 2 de 1re ; le niveau 3 d'idrem ne reprend plus « completer »
     (décision n° 5) : carré parfait à compléter avec un coefficient fractionnaire. */
  const completerCarre = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 5), b = pk([1, 3, 5, 7]), v = pk(["x", "y"]); if (b % a === 0) continue; // (a v + b/2)² : a²v² + ab v + b²/4
      const c = (b * b) / 4;
      return Qv("Quel nombre " + M("c") + " faut-il ajouter à " + M(a * a + v + "^2 + " + a * b + v) + " pour obtenir le carré d'un binôme ? (fraction acceptée)", c,
        M(a * a + v + "^2 = (" + a + v + ")^2") + " et " + M(a * b + v + " = 2 \\cdot " + a + v + " \\cdot \\frac{" + b + "}{2}") + " : " + M("c = \\left(\\frac{" + b + "}{2}\\right)^2 = \\frac{" + b * b + "}{4}") + ", car " + M(a * a + v + "^2 + " + a * b + v + " + \\frac{" + b * b + "}{4} = \\left(" + a + v + " + \\frac{" + b + "}{2}\\right)^2") + ".",
        { ctx: "completer-carre", guide: [GS("Le binôme est " + M("(" + a + v + " + m)") + ". Que vaut " + M("m") + " (le double produit " + M("2 \\cdot " + a + v + " \\cdot m") + " doit valoir " + M(a * b + v) + ") ?", b / 2, M("m = \\frac{" + b + "}{2}") + "."), GS(M("c = m^2") + " = ?", c, M("\\frac{" + b * b + "}{4}") + ".")],
          traps: [{ v: b * b, m: "Le double produit vaut " + M("2 \\cdot " + a + v + " \\cdot m") + " : " + M("m = \\frac{" + b + "}{2}") + ", pas " + b + "." }, { v: (a * b / 2) ** 2, m: "On divise le coefficient de " + M(v) + " par " + M("2 \\cdot " + a) + ", pas seulement par 2." }] }); } return null; };
  add("idrem", 2, [old("idrem", 2, ["deuxlettres"]), old("idrem", 3, ["mental", "racines"]), old("idrem", 3, ["diffcarres"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"])]);
  /* 13.12 (/contenu, audit 1re, volume de « reconnaître une identité remarquable », 1.AL.02b) : problème inverse ; trouver le
     terme du milieu pour que le trinôme soit un carré (reconnaître a² et b², puis le double produit, signe compris). */
  const carreK = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 7), b = ri(2, 9), neg = R.rand() < 0.5, v = pk(["x", "y", "t"]); if (a === b) continue;
      const k = 2 * a * b;
      return Qv("Pour quelle valeur " + (neg ? "négative" : "positive") + " de " + M("k") + " l'expression " + M(a * a + v + "^2 + k" + v + " + " + b * b) + " est-elle le carré d'un binôme ?", neg ? -k : k,
        M(a * a + v + "^2 = (" + a + v + ")^2") + " et " + M(b * b + " = " + b + "^2") + " : c'est " + M("(" + a + v + (neg ? " - " : " + ") + b + ")^2 = " + a * a + v + "^2 " + (neg ? "- " : "+ ") + k + v + " + " + b * b) + ", donc " + M("k = " + (neg ? -k : k)) + " (double produit).",
        { ctx: "carre-k", guide: [GS("Plan : reconnaître " + M("a^2") + " et " + M("b^2") + ". " + M(a * a + v + "^2") + " est le carré de " + M("\\ldots " + v) + " : quel coefficient ?", a, M("(" + a + v + ")^2") + "."), GS(M(b * b) + " est le carré de ?", b, M(b) + "."), GS(M("k") + " (double produit, avec son signe) ?", neg ? -k : k, M("k = " + (neg ? "-" : "") + "2 \\cdot " + a + " \\cdot " + b + " = " + (neg ? -k : k)) + ".")],
          traps: [{ v: neg ? -a * b : a * b, m: "Il faut le DOUBLE produit : 2ab." }, { v: neg ? k : -k, m: "Le signe demandé est " + (neg ? "négatif" : "positif") + "." }, { v: a * a + b * b, m: "On n'additionne pas les carrés : le terme du milieu est le double produit 2ab." }] }); } return null; };
  add("idrem", 3, [old("idrem", 3, ["racines"]), produitIdentites, idremLettres, completerCarre, carreK]);
  T12.idrem = [["Développer (a ± b)² et (a + b)(a − b)", ["diff2", "coef", "deuxlettres", "produit-identites"]], ["Calcul mental, racines", ["mental", "racines"]], ["Différence de carrés développée, compléter", ["diffcarres", "completer", "idrem-lettres", "completer-carre", "carre-k"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.idrem = ["Carrés, conjugués, compléter, erreur", "Deux lettres, calcul mental, racines, différence", "Racines, (x − a)(x + a)(x² + a²), (pa + q)² − (pa − q)²"];
  add("polyop", 1, [old("polyop", 1, ["double-distrib"]), old("polyop", 1, ["identite-carre", "identite-diff"]), old("polyop", 2, ["cubique"]), old("polyop", 3, ["identite-x2"])]); /* 13.12 (/contenu, audit 1re) : identite-x2 (une identité) N3 → N1, cubique (une distributivité) N2 → N1, moins-parenthese (piège de signe) N1 → N2, difference-carres seulement au N2 */
  add("polyop", 2, [old("polyop", 1, ["moins-parenthese"]), old("polyop", 2, ["erreur"]), old("polyop", 2, ["carre-moins-produit", "difference-carres"])]);
  /* 13.12 (/contenu, audit 1re, vrais N3 : polyop n'en avait qu'un) : problèmes inverses sur le développement. */
  const identiteParam = () => { const a = R.int(2, 9), k = 4 * a, v = pk(["x", "y", "t"]);
    return Qv("Trouve le nombre " + M("a > 0") + " tel que, pour tout " + M(v) + ", " + M("(" + v + " + a)^2 - (" + v + " - a)^2 = " + k + v) + ".", a,
      M("(" + v + " + a)^2 - (" + v + " - a)^2 = (" + v + "^2 + 2a" + v + " + a^2) - (" + v + "^2 - 2a" + v + " + a^2) = 4a" + v) + ". Donc " + M("4a = " + k) + " et " + M("a = " + a) + ".",
      { ctx: "identite-param", guide: [GS("Plan : développer avec les identités, réduire, puis comparer à " + M(k + v) + ". Coefficient de " + M(v) + " après réduction : " + M("\\ldots \\cdot a") + " ?", 4, M("4a" + v) + " (les " + M(v + "^2") + " et " + M("a^2") + " s'éliminent)."), GS(M("a") + " = ?", a, M("4a = " + k) + ", " + M("a = " + a) + ".")],
        traps: [{ v: k / 2, m: "Les deux doubles produits s'ajoutent : \\(2a - (-2a) = 4a\\)." }, { v: Math.sqrt(k), m: "Les \\(a^2\\) s'éliminent : il reste " + M("4a" + v) + "." }].filter((x) => Number.isFinite(x.v) && x.v !== a) }); };
  const coefProduit = () => { for (let t = 0; t < 30; t++) { const p = R.int(2, 4), q = R.nz(-5, 5), k = R.nz(-5, 5), c = R.nz(-6, 6), c2 = p * k + q; if (c2 === 0 || Math.abs(c2) > 20) continue;
      return Qv("Dans le développement de " + M("(" + p + "x" + sg(q) + ")(x^2 + kx" + sg(c) + ")") + ", le coefficient de " + M("x^2") + " vaut " + M(c2) + ". Trouve " + M("k") + ".", k,
        "Les termes en " + M("x^2") + " viennent de " + M(p + "x \\cdot kx = " + p + "kx^2") + " et de " + M(par(q) + " \\cdot x^2") + " : coefficient " + M(p + "k" + sg(q)) + ". " + M(p + "k" + sg(q) + " = " + c2) + ", donc " + M("k = " + k) + ".",
        { ctx: "coef-produit", guide: [GS("Plan : repérer les deux produits qui donnent " + M("x^2") + ". Avec " + M("k") + " inconnu, le coefficient vaut " + M(p + "k + \\ldots") + " : quel nombre ?", q, M(par(q) + " \\cdot x^2") + " donne " + M(q) + "."), GS(M("k") + " = ?", k, M(p + "k = " + (c2 - q)) + ", " + M("k = " + k) + ".")],
          traps: [{ v: (c2 + q) / p, m: "On soustrait " + q + " des deux côtés." }, { v: c2 / p, m: "Il y a deux termes en x² : " + p + "x · kx et " + q + " · x²." }].filter((x) => Number.isFinite(x.v) && Math.abs(x.v - k) > 1e-9) }); } return null; };
  add("polyop", 3, [old("polyop", 3, ["trois-facteurs"]), old("polyop", 3, ["cube"]), identiteTriple, old("polyop", 2, ["erreur"]), identiteParam, coefProduit]);
  T12.polyop = [["Distributivité (simple, double, degré 3)", ["moins-parenthese", "double-distrib", "cubique", "coef-produit"]], ["Identités remarquables", ["identite-carre", "identite-diff", "identite-x2", "cube", "identite-triple", "identite-param"]], ["Développer et réduire une combinaison", ["difference-carres", "carre-moins-produit", "trois-facteurs"]], ["Trouver l'erreur", ["erreur"]]];
  C12L.polyop = ["Distributivité, identités, différence de carrés", "Degré 3, carré moins produit, erreur", "Trois facteurs, cubes, (2a + 1)(4a² + 1)(2a − 1)"];
  add("factor", 1, [old("factor", 2, ["lettre2", "parenthese"]), old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["carre2"]), old("factor", 2, ["trinome-pos", "trinome"]), old("factor", 2, ["methode", "erreur-mise"])]);
  add("factor", 2, [old("factor", 3, ["trinome-complete"]), old("factor", 3, ["maximal", "maximal-carre"]), old("factor", 3, ["erreur"]), old("factor", 2, ["parenthese"])]);
  add("factor", 3, [old("factor", 3, ["trinome-max"]), old("factor", 3, ["cube", "binome-identite"]), parentheseMax, old("factor", 3, ["erreur"])]);
  T12.factor = [["Mettre en évidence un facteur commun (monôme, parenthèse)", ["lettre2", "parenthese", "parenthese-max"]], ["Factoriser une différence de deux carrés", ["diffcarres2", "diffcarres-inv"]], ["Reconnaître et factoriser un carré parfait", ["carre2"]], ["Factoriser un trinôme x² + sx + p (somme et produit)", ["trinome-pos", "trinome", "trinome-complete"]], ["Factoriser au maximum (plusieurs étapes)", ["maximal", "maximal-carre", "trinome-max", "cube", "binome-identite"]], ["Choisir la méthode, trouver l'erreur", ["methode", "erreur-mise", "erreur"]]];
  C12L.factor = ["Facteur commun, identités, trinôme, quelle méthode ?", "Compléter un trinôme, factoriser au maximum, erreur", "Trinôme après mise en évidence, cubes, (A)² − B², parenthèse commune"];
  /* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme ») : factor2 au N1 = une seule identité, sans mise
     en évidence préalable ; les anciens N1 « factorise au maximum » (mise en évidence puis identité) passent au N2. */
  const xk = (k) => (k < 0 ? "x - " + -k : "x + " + k);
  const diffCarresSimple = () => { const k = ri(2, 12), e = "(x-" + k + ")*(x+" + k + ")";
    return QX("Factorise " + M("x^2 - " + k * k) + ".", e, "Différence de carrés " + M("a^2 - b^2 = (a - b)(a + b)") + " avec " + M("b = " + k) + " : " + M("(x - " + k + ")(x + " + k + ")") + ".",
      { ctx: "diff-carres-simple", form: "product", canon: "(x-" + k + ")(x+" + k + ")", guide: [GX("Factorisation ?", e, M("(x - " + k + ")(x + " + k + ")") + ".", "product")], traps: [{ e: "(x-" + k + ")^2", m: M("(x - " + k + ")^2") + " donne un double produit : ce n'est pas une différence de carrés." }] }); };
  const carreParfaitSimple = () => { const k = ri(2, 9) * pk([1, -1]), e = "(x" + (k < 0 ? "" : "+") + k + ")^2";
    return QX("Factorise " + M("x^2 " + (k < 0 ? "- " + -2 * k : "+ " + 2 * k) + "x + " + k * k) + ".", e, "Carré parfait " + M("a^2 " + (k < 0 ? "-" : "+") + " 2ab + b^2 = (a " + (k < 0 ? "-" : "+") + " b)^2") + " : " + M("(" + xk(k) + ")^2") + ".",
      { ctx: "carre-parfait-simple", form: "product", canon: "(" + xk(k).replace(/\s/g, "") + ")^2", guide: [GX("Factorisation ?", e, M("(" + xk(k) + ")^2") + ".", "product")], traps: [{ e: "(x-" + k + ")*(x+" + k + ")", m: "Il y a un terme en " + M("x") + " : c'est un carré parfait, pas une différence de carrés." }] }); };
  add("factor2", 1, [old("factor2", 1, ["mise-en-evidence"]), diffCarresSimple, carreParfaitSimple]); /* 13.12 soir : diff-carres, carre-parfait (au maximum), somme-produit → N2 */
  add("factor2", 2, [old("factor2", 2, ["diff-carres-bloc"]), old("factor2", 2, ["evidence-puis-diff"]), old("factor2", 2, ["somme-produit"]), evidenceCarre, old("factor2", 1, ["diff-carres", "carre-parfait"])]);
  /* 07.12 (/contenu, vision par compétence : 1.AL.03d « factoriser par groupements » n'avait qu'une forme). Modèles : épreuves de
     1re (tools/niveau_1c.md, factoriser au maximum) ; (ax + b)(x² + c) : le 2e facteur ne se factorise PAS (piège : différence
     de carrés) ; x² − a² + kx − ka : identité d'un côté, mise en évidence de l'autre. */
  const grpSomme = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 3), b = R.nz(-5, 5), c = pk([2, 3, 4, 5, 9]); if (gg(a, b) !== 1) continue;
      const P = mul([a, b], [1, 0, c]), E = "(" + pE([a, b]) + ")*(x^2+" + c + ")", F = bT(a, b) + "(x^2 + " + c + ")";
      return QX("Factorise au maximum : " + M(pT(P)) + ".", E, "Groupements : " + M("x^2" + bT(a, b) + " + " + c + bT(a, b) + " = " + F) + ". " + M("x^2 + " + c) + " est une SOMME (toujours positive) : elle ne se factorise pas.",
        { ctx: "groupement-somme", form: "product", minFactors: 2, canon: F, guide: [GX("Facteur commun de " + M(pT([P[0], P[1], 0, 0])) + " ?", "x^2", M("x^2") + "."), GX("Factorisation complète", E, M(F) + ".", "product")],
          traps: [{ e: "(" + pE([a, b]) + ")*(x^2-" + c + ")", m: "Vérifie le signe : " + M(pT([a * c, b * c])) + " = " + M("+" + c + bT(a, b)) + "." }].concat(c === 4 || c === 9 ? [{ e: "(" + pE([a, b]) + ")*(x-" + Math.sqrt(c) + ")*(x+" + Math.sqrt(c) + ")", m: M("x^2 + " + c) + " n'est pas une différence de carrés." }] : []) }); } return null; };
  const grpIdentite = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 7), k = R.nz(-6, 6); if (Math.abs(k) === a || a + k === 0 || k === -2 * a) continue;
      const E = "(x-" + a + ")*(" + pE([1, a + k]) + ")", F = "(x - " + a + ")" + bT(1, a + k), kx = pT([k, 0]), kc = -k * a;
      return QX("Factorise : " + M("x^2 - " + a * a + (k < 0 ? " - " : " + ") + Math.abs(k) + "x" + (kc < 0 ? " - " : " + ") + Math.abs(kc)) + " (regroupe les termes deux par deux).", E,
        M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")") + " et " + M(kx + (kc < 0 ? " - " : " + ") + Math.abs(kc) + " = " + (k === 1 ? "" : k === -1 ? "-" : k) + "(x - " + a + ")") + ", donc " + M(F) + ".",
        { ctx: "groupement-identite", form: "product", minFactors: 2, canon: F, guide: [GX("Factorise " + M("x^2 - " + a * a), "(x-" + a + ")*(x+" + a + ")", M("(x - " + a + ")(x + " + a + ")") + ".", "product"), GX("Factorisation complète", E, M(F) + ".", "product")],
          traps: [{ e: "(x-" + a + ")*(x+" + a + ")*(" + k + ")", m: "Mets " + M("(x - " + a + ")") + " en évidence dans la somme des deux groupes." }, { e: "(x-" + a + ")*(" + pE([1, a - k]) + ")", m: "Le facteur " + M(k) + " s'ajoute à " + M("x + " + a) + " avec son signe." }] }); } return null; };
  /* 13.12 (/contenu, audit 1re, vrais N3 : factor2 n'en avait aucun selon la règle, tous ses N3 étaient « factorise au
     maximum », R9 non tranchée) : problèmes inverses et situation. Paramètre pour que les groupements marchent, polynôme
     de zéros donnés, rectangle dont l'aire est un trinôme (factoriser pour trouver la longueur). */
  const grpParam = () => { for (let t = 0; t < 30; t++) { const a = R.nz(-6, 6), q = pk([4, 9, 16, 25]), c = -q * a; if (Math.abs(a) === Math.sqrt(q)) continue;
      return Qv("Pour quelle valeur de " + M("c") + " l'expression " + M("x^3" + sg(a) + "x^2 - " + q + "x + c") + " se factorise-t-elle par groupements, avec le facteur commun " + M("(x" + sg(a) + ")") + " ?", c,
        M("x^3" + sg(a) + "x^2 = x^2(x" + sg(a) + ")") + ". Pour que " + M("-" + q + "x + c") + " soit aussi un multiple de " + M("(x" + sg(a) + ")") + ", il faut " + M("-" + q + "x + c = -" + q + "(x" + sg(a) + ")") + ", donc " + M("c = " + c) + ". Alors l'expression vaut " + M("(x" + sg(a) + ")(x^2 - " + q + ") = (x" + sg(a) + ")(x - " + Math.sqrt(q) + ")(x + " + Math.sqrt(q) + ")") + ".",
        { ctx: "groupement-param", guide: [GS("Plan : le premier groupe donne le facteur " + M("(x" + sg(a) + ")") + ". Le second groupe doit s'écrire " + M("-" + q + "(x" + sg(a) + ")") + ". Que vaut alors " + M("c") + " ?", c, M("c = -" + q + " \\cdot " + (a < 0 ? "(" + a + ")" : a) + " = " + c) + ".")],
          traps: [{ v: -c, m: "Attention au signe : −" + q + " · (" + a + ")." }, { v: a, m: "c n'est pas a : le second groupe est −" + q + "(x + a)." }, { v: -q, m: "c est le terme constant de −" + q + "(x" + sg(a) + ")." }] }); } return null; };
  const zerosPoly = () => { for (let t = 0; t < 30; t++) { const z = [R.nz(-4, 4), R.nz(-4, 4), R.nz(-4, 4)]; if (new Set(z).size < 3) continue; z.sort((u, v) => u - v);
      const P = mul(mul([1, -z[0]], [1, -z[1]]), [1, -z[2]]), ask = pk([1, 2, 3]), nm = ["", "b", "c", "d"][ask], v = P[ask]; if (v === 0) continue;
      return Qv("Le polynôme " + M("P(x) = x^3 + bx^2 + cx + d") + " a exactement trois zéros : " + M(z[0]) + ", " + M(z[1]) + " et " + M(z[2]) + ". Que vaut " + M(nm) + " ?", v,
        "Forme factorisée : " + M("P(x) = (x" + sg(-z[0]) + ")(x" + sg(-z[1]) + ")(x" + sg(-z[2]) + ")") + ". En développant : " + M(pT(P)) + ", donc " + M(nm + " = " + v) + ".",
        { ctx: "zeros-poly", guide: [GS("Plan : écrire P sous forme factorisée, puis développer. Facteur qui s'annule en " + M(z[0]) + " : " + M("(x + \\ldots)") + " ?", -z[0], M("(x" + sg(-z[0]) + ")") + "."), GS(M(nm) + " (après développement) = ?", v, M(pT(P)) + " : " + M(nm + " = " + v) + ".")],
          traps: [{ v: -v, m: "Les facteurs sont (x − zéro) : attention aux signes." }, { v: ask === 3 ? z[0] * z[1] * z[2] : ask === 1 ? z[0] + z[1] + z[2] : NaN, m: "Développe (x − z₁)(x − z₂)(x − z₃) : les signes changent." }].filter((x) => isFinite(x.v) && x.v !== v) }); } return null; };
  const aireRect = () => { const p = ri(1, 6), q = ri(p + 1, 9), A = mul([1, p], [1, q]), m = 2 * (p + q);
    return Qv("Un rectangle a une aire de " + M("(" + pT(A) + ")") + " cm² et une largeur de " + M("(x + " + p + ")") + " cm. Son périmètre s'écrit " + M("4x + m") + " (en cm). Que vaut " + M("m") + " ?", m,
      M(pT(A) + " = (x + " + p + ")(x + " + q + ")") + " : la longueur est " + M("x + " + q) + ". Périmètre " + M("2(x + " + p + " + x + " + q + ") = 4x + " + m) + ", donc " + M("m = " + m) + ".",
      { ctx: "aire-rect", guide: [GS("Plan : factoriser l'aire pour trouver la longueur. Longueur " + M("x + \\ldots") + " ?", q, M("x + " + q) + " (somme " + (p + q) + ", produit " + p * q + ")."), GS(M("m") + " = ?", m, M("2(" + p + " + " + q + ") = " + m) + ".")],
        traps: [{ v: p + q, m: "Le périmètre compte chaque côté deux fois : 2(longueur + largeur)." }, { v: 2 * q, m: "La largeur compte aussi : 2(" + p + " + " + q + ")." }, { v: p * q, m: "C'est le terme constant de l'aire, pas du périmètre." }] }); };
  add("factor2", 3, [old("factor2", 3, ["groupement"]), old("factor2", 3, ["non-unitaire"]), old("factor2", 3, ["x4"]), diffCarresBinomes, grpSomme, grpIdentite, grpParam, zerosPoly, aireRect]);
  T12.factor2 = [["Mise en évidence (puis identité)", ["mise-en-evidence", "evidence-puis-diff", "evidence-carre"]], ["Identités (différence de carrés, carré parfait)", ["diff-carres-simple", "carre-parfait-simple", "diff-carres", "carre-parfait", "diff-carres-bloc", "x4", "diff-carres-binomes"]], ["Trinômes (somme-produit, coefficient non unitaire)", ["somme-produit", "non-unitaire"]], ["Groupements", ["groupement", "groupement-somme", "groupement-identite", "groupement-param"]], ["Forme factorisée en situation (zéros, aire)", ["zeros-poly", "aire-rect"]]];
  C12L.factor2 = ["Facteur commun, x² − b², carré parfait", "(A)² − c², évidence puis identité, 27x³ + 36x² + 12x, factoriser au maximum, somme-produit", "Groupements (identité, somme x² + c, paramètre), trinôme non unitaire, x⁴ − 1, (ax + b)² − (cx + d)², polynôme de zéros donnés, rectangle"];

  globalThis.LIT12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => LIT12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre bicarre eq2 eq2disc eq2fact eq3 eqirr f2 f2expr f2formes f2trois ineq2 ineqfrac inter interpar optim probeq2 trinfact — 7. Degré 2 (08.12, chapitres à la demande : build.py)
/* 02.12 (/contenu, 1re Collège « prête pour le test », 2e semestre) : 7. Degré 2 (Ma1 ch. 7 ; référentiel 1.AL.05–06,
   1.FO.07–09, 1.FO.12 ; épreuves regroupées de 1re : E7.1–E7.5). Niveaux = difficulté (1 = automatismes de 1re, 2–3 =
   épreuve de 1re), chaque niveau mélange au moins 3 techniques (TECH de 1re) et 4 formes, toutes de 1re (f.co = [12],
   f.only). eq2 ne monte plus de niveau en 1re (UPC). Formes nouvelles : produit nul avec quotient, carré et facteur commun,
   équation à solutions fractionnaires à construire (eq2) ; expression par le sommet, par des zéros fractionnaires, par le
   sommet et un zéro (f2expr) ; intersections à abscisses fractionnaires, milieu des points communs (inter) ; trinôme simple,
   produit signé −2(1 − 2x)(x − 3)² (E7.3), « vrai pour tout x » (ineq2) ; factorisations (trinfact) ; optimisation (7) ;
   bicarrées à facteur x et à X négatif ; formes canoniques ; trois points ; paraboles et hyperboles (E4.3) ; inéquations
   rationnelles ; équations irrationnelles (E4.4). Figures : celles des formes existantes (lecture de paraboles) ; aucune
   ajoutée (calcul algébrique). */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined" || typeof signSet === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const nz = (a, b) => R.nz(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
  const rT = (v) => ratT(v);
  const ASK = " Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
  const uniq = (vs) => { const m = new Map(); for (const v of vs) { const k = Math.round(v * 1e9); if (!m.has(k)) m.set(k, v); } return [...m.values()].sort((a, b) => a - b); };
  const setT = (vs) => (vs.length ? M("S = \\{" + uniq(vs).map(rT).join(" \\,;\\, ") + "\\}") : M("S = \\emptyset"));
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => (traps || []).filter((t) => t && (t.spec || t.e || (isFinite(t.v) && Math.abs(t.v - value) > 1e-9)));
  const Qv = (q, value, sol, o = {}) => ({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [12], fig: o.fig });
  const QSet = (q, vals, sol, o = {}) => ({ q: q + (o.noask ? "" : ASK), spec: { kind: "set", values: uniq(vals) }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], fig: o.fig });
  const QS = (q, ivs, sol, o = {}) => ({ q, spec: solsetSpec(ivs), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: SolSet.show(ivs, false) });
  const QP = (q, vals, sol, o = {}) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.map(rT).join(" ; ") });
  const QX = (q, expr, sol, o = {}) => ({ q, spec: Object.assign({ kind: "expr", expr }, o.form ? { form: o.form } : {}), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: o.canon || expr });
  const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: uniq(vals) }, sol });
  const GX = (ask, expr, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol });
  const TSet = (vals, m) => ({ spec: { kind: "set", values: uniq(vals) }, m });
  const pE = (cs) => cs.map((c, i) => "(" + c + ")" + (cs.length - 1 - i ? "*x" + (cs.length - 1 - i > 1 ? "^" + (cs.length - 1 - i) : "") : "")).join("+");
  const mul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => (r[i + j] += a * b))); return r; };
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };
  /* une forme existante par ctx (chacune tirée avec le même poids) */
  const O = (id, lv, ...ctxs) => ctxs.map((c) => old(id, lv, [c]));

  /* =================== eq2 : produit nul =================== */
  const quotientNul = () => { for (let t = 0; t < 40; t++) { const r = ri(2, 6), p = ri(2, 4), q = nz(-5, 5), s = pk([-1, 1]) * r; if (g2(p, q) !== 1 || Math.abs(Math.abs(q / p) - r) < 1e-9) continue;
      // (x² − r²)(px + q) / (x + s) = 0 : zéros ±r et −q/p, valeur interdite −s (un des ±r)
      const all = uniq([r, -r, -q / p]), S = all.filter((x) => Math.abs(x - -s) > 1e-9);
      return QSet("Résous : " + M("\\frac{(x^2 - " + r * r + ")(" + lin(p, q) + ")}{" + xm(-s) + "} = 0") + ".", S,
        "Un quotient est nul si son numérateur est nul ET son dénominateur non nul. Numérateur : " + M("(x - " + r + ")(x + " + r + ")(" + lin(p, q) + ") = 0") + ", d'où " + M("x = " + r) + ", " + M("x = -" + r) + ", " + M("x = " + rT(-q / p)) + " ; mais " + M("x = " + -s) + " annule le dénominateur : on le rejette. " + setT(S) + ".",
        { ctx: "quotient-nul", guide: [GSet("Zéros du numérateur ?", all, setT(all) + "."), GS("Valeur interdite (dénominateur nul) ?", -s, M("x = " + -s) + "."), GSet("Solutions ?", S, setT(S) + ".")], traps: [TSet(all, "La valeur " + -s + " annule le dénominateur : elle est interdite.")] }); } return null; };
  const carreFacteur = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 3), b = nz(-5, 5), c = ri(1, 3), d = nz(-6, 6); if (a === c || g2(a, b) !== 1) continue;
      // (ax + b)² = (ax + b)(cx + d) → (ax + b)((a − c)x + b − d) = 0
      const x1 = -b / a, x2 = (d - b) / (a - c); if (Math.abs(x1 - x2) < 1e-9 || !Number.isInteger(x2 * 2)) continue; const S = [x1, x2];
      return QSet("Résous : " + M("(" + lin(a, b) + ")^2 = (" + lin(a, b) + ")(" + lin(c, d) + ")") + ".", S,
        "Tout d'un côté, puis facteur commun " + M("(" + lin(a, b) + ")") + " : " + M("(" + lin(a, b) + ")\\left[(" + lin(a, b) + ") - (" + lin(c, d) + ")\\right] = (" + lin(a, b) + ")(" + lin(a - c, b - d) + ") = 0") + ". " + setT(S) + ".",
        { ctx: "carre-facteur", guide: [GX("Second facteur, réduit, après la mise en évidence de " + M("(" + lin(a, b) + ")"), pE([a - c, b - d]), M(lin(a - c, b - d)) + "."), GSet("Solutions ?", S, setT(S) + ".")],
          traps: [TSet([x2], "On ne divise pas par " + M("(" + lin(a, b) + ")") + " : il peut être nul, et on perd la solution " + M("x = " + rT(x1)) + ".")] }); } return null; };
  const construireFrac = () => { for (let t = 0; t < 40; t++) { const [p, q] = [nz(-5, 5), ri(2, 4)], [u, v] = [nz(-5, 5), ri(2, 5)]; if (g2(p, q) !== 1 || g2(u, v) !== 1 || q === v && p === u) continue;
      // (qx − p)(vx − u) = qv x² − (qu + pv) x + pu
      const A = q * v, B = -(q * u + p * v), C = p * u; if (!B) continue;
      return QP("Trouve " + M("b") + " et " + M("c") + " pour que l'équation " + M(A + "x^2 + bx + c = 0") + " ait pour solutions " + M(rT(p / q)) + " et " + M(rT(u / v)) + ". Réponds « b ; c ».", [B, C],
        M("x = " + rT(p / q)) + " vient du facteur " + M("(" + lin(q, -p) + ")") + ", " + M("x = " + rT(u / v)) + " de " + M("(" + lin(v, -u) + ")") + " : " + M("(" + lin(q, -p) + ")(" + lin(v, -u) + ") = " + poly([A, B, C])) + ", donc " + M("b = " + B) + " et " + M("c = " + C) + ".",
        { ctx: "construire-frac", guide: [GX("Facteur du 1er degré à coefficients entiers qui s'annule en " + M(rT(p / q)), q + "*x-(" + p + ")", M(lin(q, -p)) + "."), GS(M("c") + " (produit des termes constants) ?", C, M(par(-p) + " \\cdot " + par(-u) + " = " + C) + "."), { ask: "Réponse « b ; c » ?", spec: { kind: "pair", values: [B, C] }, sol: M(B + " ; " + C) + "." }],
          traps: [{ spec: { kind: "pair", values: [-B, C] }, m: "Le facteur qui s'annule en " + M(rT(p / q)) + " est " + M(lin(q, -p)) + " : attention au signe." }] }); } return null; };
  add("eq2", 1, O("eq2", 2, "carre-nul", "trois-facteurs", "facteur-positif", "difference-carres", "ramener-x", "erreur", "construire-eq"));
  add("eq2", 2, O("eq2", 3, "carre-ramener", "pas-zero", "trois-mix", "construire").concat(O("eq2", 2, "erreur"))); /* « Trouve l'erreur » aussi au niveau 2 (tests/trouve_erreur.html) */
  add("eq2", 3, [old("eq2", 3, ["simplifier-interdit"]), quotientNul, carreFacteur, construireFrac]);
  T12.eq2 = [["Produit nul : facteurs du 1er degré, quotient nul", ["carre-nul", "trois-facteurs", "quotient-nul", "frac-produit", "frac-xfacteur", "frac-trois"]], ["Facteurs du 2e degré (différence de carrés, facteur sans zéro)", ["facteur-positif", "difference-carres", "trois-mix"]], ["Ramener à un produit nul (tout d'un côté, facteur commun)", ["ramener-x", "erreur", "carre-ramener", "pas-zero", "simplifier-interdit", "carre-facteur", "frac-ramener", "frac-facteurcommun", "frac-carrefacteur"]], ["Construire une équation à partir de ses solutions", ["construire-eq", "construire", "construire-frac"]]];
  C12L.eq2 = ["Produit nul, facteurs du 2e degré, ramener à 0, construire", "Ramener à 0, produit ≠ 0, trois facteurs, construire", "Facteur commun, quotient nul, solutions fractionnaires"];

  /* =================== eq2disc, eq2fact, probeq2, eq3, f2 : formes existantes, techniques de 1re =================== */
  add("eq2disc", 1, O("eq2disc", 1, "formule-entiers", "ramener1", "nb-solutions", "delta", "delta-negatif"));
  add("eq2disc", 2, O("eq2disc", 2, "ramener", "parametre-b", "formule-a", "delta-nul"));
  add("eq2disc", 3, O("eq2disc", 3, "autre-solution", "racines", "parametre", "developper", "racines-a", "parametre-a", "viete"));
  T12.eq2disc = [["Formule de Viète (Δ > 0)", ["formule-entiers", "ramener1", "ramener", "formule-a", "developper"]], ["Discriminant : nombre de solutions", ["nb-solutions", "delta"]], ["Δ ≤ 0 : aucune ou une seule solution", ["delta-negatif", "delta-nul"]], ["Solutions avec racines", ["racines", "racines-a"]], ["Paramètre pour une solution unique", ["parametre-b", "parametre", "parametre-a"]], ["Somme et produit des solutions", ["autre-solution", "viete"]]];
  C12L.eq2disc = ["Formule, discriminant, nombre de solutions", "Ramener à 0, a ≠ 1, Δ = 0, paramètre b", "Racines, paramètre, développer, somme et produit"];
  add("eq2fact", 1, O("eq2fact", 1, "direct-plus", "evidence", "trinome-simple", "direct-frac", "diffcarres1", "direct"));
  add("eq2fact", 2, O("eq2fact", 2, "ramener-zero", "methode", "carre-parfait", "trinome", "evidence-frac", "carre-egal"));
  add("eq2fact", 3, O("eq2fact", 3, "carre-desordre", "frac-coef", "erreur", "carres-egaux", "facteur-num", "facteur-commun"));
  T12.eq2fact = [["x² = k, (x + a)² = k", ["direct-plus", "direct-frac", "direct", "carre-egal", "frac-coef", "frac-carre", "frac-carreegal"]], ["Mise en évidence", ["evidence", "evidence-frac", "facteur-commun", "frac-evidence"]], ["Identités (différence de carrés, carré parfait)", ["diffcarres1", "carre-parfait", "carre-desordre", "carres-egaux", "frac-carresegaux"]], ["Trinôme (somme et produit)", ["trinome-simple", "trinome", "ramener-zero", "facteur-num", "frac-trinome", "frac-ramener"]], ["Choisir la méthode, trouver l'erreur", ["methode", "erreur"]]];
  C12L.eq2fact = ["x² = k, mise en évidence, différence de carrés, trinôme", "Ramener à 0, carré parfait, (x + a)² = k, méthode", "Désordre, fractions, carrés égaux, facteur commun, erreur"];
  add("probeq2", 1, O("probeq2", 1, "bordure", "consecutifs", "pense-nombre", "chute", "nombres", "carre-agrandi", "rectangle"));
  add("probeq2", 2, O("probeq2", 2, "aire-perimetre", "pythagore", "trois-carres", "somme-produit", "balle", "cartes", "cadre"));
  add("probeq2", 3, O("probeq2", 3, "car-prix", "jardin", "carre-double", "inverse", "velo", "boite", "balle-formule"));
  T12.probeq2 = [["Problèmes de nombres", ["consecutifs", "pense-nombre", "nombres", "trois-carres", "somme-produit", "cartes", "inverse"]], ["Problèmes de géométrie (aires, Pythagore)", ["bordure", "carre-agrandi", "rectangle", "aire-perimetre", "pythagore", "cadre", "jardin", "carre-double", "boite"]], ["Mouvement (chute, lancer)", ["chute", "balle", "balle-formule"]], ["Partages et vitesses (équation à fractions)", ["car-prix", "velo"]]];
  C12L.probeq2 = ["Nombres, bordure, chute, rectangle", "Aire et périmètre, Pythagore, balle, poignées de main", "Partage, allées, vitesse, boîte, inverse"];
  /* =================== 18.12 (/contenu N3 1re, MUST 3) : vrais N3 de bicarre, eq3, f2, f2formes (règle tools/diff_attr.py) ===================
     Rapport tools/archive/contenu_n3_1c_18-12.md. Plan en 1re étape (choix 1–3), l'élève produit l'étape clé, pas de figure, pas de QCM ;
     pièges qui nomment l'erreur ; indices dans le bloc indicesForme (seul: 12). */
  const PLN = (f, good, b1, b2, sol) => () => { const q = f(); if (!q) return null; const o = [good, b1, b2].map((t) => [R.rand(), t]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = o.indexOf(good) + 1;
    q.guide = [{ ask: "Plan ? Tape " + o.map((t, i) => (i + 1) + " pour « " + t + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: sol || "On " + good + "." }].concat(q.guide || []); return q; };
  const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m }), keepP = (ans, ts) => ts.filter((t) => t && !t.spec.values.every((v, i) => Math.abs(v - ans[i]) < 1e-9));
  /* bicarre : rectangle dont on connaît l'aire et la diagonale (largeur = aire ÷ x, Pythagore → équation bicarrée) */
  const bicRect = () => { const [p, q, d, u] = pk([[6, 8, 10, "m"], [9, 12, 15, "m"], [5, 12, 13, "m"], [2.5, 6, 6.5, "m"], [4.5, 6, 7.5, "m"], [3.5, 12, 12.5, "m"], [1.5, 2, 2.5, "m"], [12, 16, 20, "cm"], [8, 15, 17, "cm"], [15, 20, 25, "cm"]]);
    const A = p * q, obj = u === "m" ? pk(["Un potager rectangulaire", "Une bâche rectangulaire", "Un terrain de pétanque rectangulaire"]) : pk(["L'écran rectangulaire d'une tablette", "Un cadre photo rectangulaire", "Un set de table rectangulaire"]), lg = R.rand() < 0.5, v = lg ? q : p;
    return Qv(obj + " a une aire de " + M(nb(A) + "\\ \\text{" + u + "}^2") + " et une diagonale de " + M(nb(d) + "\\ \\text{" + u + "}") + ". Quelle est sa " + (lg ? "longueur (le plus grand côté)" : "largeur (le plus petit côté)") + ", en " + u + " ?", v,
      "Avec " + M("x") + " un côté, l'autre vaut " + M("\\frac{" + nb(A) + "}{x}") + " ; Pythagore : " + M("x^2 + \\frac{" + nb(A * A) + "}{x^2} = " + nb(d * d)) + ", soit " + M("x^4 - " + nb(d * d) + "x^2 + " + nb(A * A) + " = 0") + ". Avec " + M("X = x^2") + " : " + M("X = " + nb(p * p)) + " ou " + M("X = " + nb(q * q)) + ", d'où les côtés " + M(nb(p)) + " et " + M(nb(q)) + " " + u + " ; " + (lg ? "longueur" : "largeur") + " " + M(nb(v)) + " " + u + ".",
      { ctx: "bic-rectangle", guide: [GS("Avec " + M("x") + " un côté, Pythagore donne " + M("x^4 - " + nb(d * d) + "x^2 + c = 0") + ". Que vaut " + M("c") + " ?", A * A, M(nb(A) + "^2 = " + nb(A * A)) + " (l'autre côté vaut " + M("\\frac{" + nb(A) + "}{x}") + ")."), GSet("Valeurs de " + M("X = x^2") + " ?", [p * p, q * q], M(nb(p * p) + " \\,;\\, " + nb(q * q)) + "."), GS((lg ? "Longueur" : "Largeur") + " (" + u + ") ?", v, M(nb(v)) + ".")],
        traps: [TR(lg ? q * q : p * p, "C'est " + M("x^2") + ", pas " + M("x") + " : prends la racine."), TR(lg ? p : q, "C'est l'autre côté : on demande " + (lg ? "le plus grand." : "le plus petit.")), TR(Math.sqrt(A), "Les côtés ne sont pas égaux : ce n'est pas un carré.")] }); };
  /* bicarre : une solution donnée → le coefficient constant, puis toutes les solutions (une valeur de X fractionnaire) */
  const bicParam = () => { for (let t = 0; t < 30; t++) { const d = pk([2, 3]), m = pk(d === 2 ? [1, 3, 5] : [1, 2, 4, 5]), q = ri(1, 3), r = m / d; if (Math.abs(r - q) < 1e-9) continue;
      const B = m * m + d * d * q * q, c = m * m * q * q, s0 = pk([q, -q]), all = [-q, q, -r, r];
      return QSet("L'équation " + M(d * d + "x^4 - " + B + "x^2 + c = 0") + " admet la solution " + M("x = " + s0) + ". Trouve " + M("c") + ", puis toutes les solutions (fractions acceptées).", all,
        "On remplace " + M("x") + " par " + M(s0) + " : " + M(d * d + " \\cdot " + q ** 4 + " - " + B + " \\cdot " + q * q + " + c = 0") + ", donc " + M("c = " + c) + ". Avec " + M("X = x^2") + " : " + M(d * d + "X^2 - " + B + "X + " + c + " = 0") + ", " + M("X = " + q * q) + " ou " + M("X = " + rT(r * r)) + ". " + setT(all) + ".",
        { ctx: "bic-param", noask: true, guide: [GS(M("c") + " = ?", c, M("c = " + B * q * q + " - " + d * d * q ** 4 + " = " + c) + "."), GSet("Valeurs de " + M("X = x^2") + " ? (fractions acceptées)", [q * q, r * r], M(q * q + " \\,;\\, " + rT(r * r)) + "."), GSet("Toutes les solutions en " + M("x") + " ?", all, setT(all) + ".")],
          traps: [TSet([q, r], "Chaque valeur positive de " + M("X = x^2") + " donne deux solutions opposées."), TSet([q * q, r * r], "Ce sont les valeurs de " + M("X = x^2") + " ; reviens à " + M("x") + "."), TSet([-q, q], "L'autre valeur de X donne aussi deux solutions.")] }); } return null; };
  /* eq3 : une solution entière donnée → le paramètre, mise en évidence de x, trinôme (une solution fractionnaire) */
  const eq3Param = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3, 4]), p = nz(-7, 7), r2 = nz(-4, 4); if (g2(p, a) !== 1 || Math.abs(p) === 1 && a === 1) continue; const r1 = p / a, mm = -(p + a * r2), C = p * r2; if (!mm || Math.abs(mm) > 20) continue;
      const all = [0, r2, r1], eq = a + "x^3 + mx^2" + sg(C) + "x = 0";
      return QSet("L'équation " + M(eq) + " admet la solution " + M("x = " + r2) + ". Trouve " + M("m") + ", puis toutes les solutions (fractions acceptées).", all,
        "On remplace " + M("x") + " par " + M(r2) + " : " + M(a + " \\cdot " + par(r2 ** 3) + " + m \\cdot " + r2 * r2 + sg(C * r2) + " = 0") + ", donc " + M("m = " + mm) + ". " + M("x(" + poly([a, mm, C]) + ") = 0") + " ; le trinôme s'annule en " + M(r2) + " et " + M(rT(r1)) + " (produit des solutions " + M(rT(C / a)) + "). " + setT(all) + ".",
        { ctx: "eq3-param", noask: true, guide: [GS(M("m") + " = ?", mm, M("m = " + mm) + "."), GSet("Solutions du trinôme " + M(poly([a, mm, C])) + " ? (fractions acceptées)", [r2, r1], M(r2 + " \\,;\\, " + rT(r1)) + "."), GSet("Toutes les solutions ?", all, setT(all) + ".")],
          traps: [TSet([r2, r1], "Le facteur " + M("x") + " donne aussi une solution."), TSet([0, r2], "Le trinôme a une deuxième solution : cherche-la."), TSet([0, r2, -r1], "Vérifie le signe de la solution fractionnaire en la remplaçant.")] }); } return null; };
  /* eq3 : ramener à 0, grouper deux par deux, différence de carrés (solution fractionnaire) */
  const eq3Grouper = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3, 4]), s = nz(-9, 9), k = ri(1, 3); if (g2(s, a) !== 1 || Math.abs(s / a) === k) continue; const r = s / a, all = [-k, k, r];
      const L = a + "x^3" + sg(s * k * k), Rt = (s === 1 ? "" : s === -1 ? "-" : s) + "x^2" + sg(a * k * k) + "x";
      return QSet("Résous : " + M(L + " = " + Rt) + " (fractions acceptées).", all,
        "On ramène à 0 : " + M(poly([a, -s, -a * k * k, s * k * k]) + " = 0") + ". Groupements : " + M("x^2(" + poly([a, -s]) + ")" + " - " + k * k + "(" + poly([a, -s]) + ") = (" + poly([a, -s]) + ")(x^2 - " + k * k + ") = (" + poly([a, -s]) + ")(x - " + k + ")(x + " + k + ")") + ". " + setT(all) + ".",
        { ctx: "eq3-grouper", noask: true, guide: [GS("Ramène à 0 et groupe les termes deux par deux : le facteur commun s'annule en " + M("x") + " = ? (fraction)", r, M("x = " + rT(r)) + "."), GSet("Le facteur qui reste s'annule en ?", [-k, k], M("x^2 = " + k * k) + " : " + M("\\pm " + k) + "."), GSet("Toutes les solutions ?", all, setT(all) + ".")],
          traps: [TSet([r], "Le second facteur donne aussi des solutions."), TSet([r, k], M("x^2 = " + k * k) + " a deux solutions opposées."), TSet([-r, -k, k], "Vérifie le signe : remplace la solution fractionnaire dans le facteur commun.")] }); } return null; };
  /* f2 : arche parabolique, camion centré (modéliser, a par le sommet, image) */
  const f2Arche = () => { for (let t = 0; t < 40; t++) { const L = pk([8, 10, 12, 16, 20]), H = pk([4, 5, 6, 7.5, 8, 9]), w = pk([2.5, 3, 3.5, 4, 5]); if (w > 0.6 * L) continue; const e = w / 2, a = -H / ((L / 2) ** 2), v = H + a * e * e; if (Math.abs(v * 1000 - Math.round(v * 1000)) > 1e-6 || Math.abs(v - Math.round(v)) < 1e-9 && R.rand() < 0.6) continue;
      const [obj, x] = pk([["Une arche de pont", "au-dessus de la route"], ["L'entrée d'un tunnel", "au-dessus de la chaussée"], ["Le portail d'un hangar", "au-dessus du sol"]]);
      return Qv(obj + " a la forme d'une parabole : elle mesure " + M(nb(L) + "\\ \\text{m}") + " de large au sol et " + M(nb(H) + "\\ \\text{m}") + " de haut en son milieu. Un camion de " + M(nb(w) + "\\ \\text{m}") + " de large passe exactement au milieu. Quelle hauteur maximale (en m) peut-il avoir, sans toucher l'arche avec ses coins ?", v,
        "Origine au milieu, au sol : " + M("f(x) = ax^2 + " + nb(H)) + " et " + M("f(" + nb(L / 2) + ") = 0") + ", donc " + M("a = -\\frac{" + nb(H) + "}{" + nb((L / 2) ** 2) + "}") + ". Les coins du camion sont à " + M(nb(e)) + " m du milieu : " + M("f(" + nb(e) + ") = " + nb(H) + " - \\frac{" + nb(H) + " \\cdot " + nb(e * e) + "}{" + nb((L / 2) ** 2) + "} = " + nb(v)) + " m.",
        { ctx: "f2-arche", guide: [GS("Origine au milieu, au sol : " + M("f(x) = ax^2 + " + nb(H)) + ". Coefficient " + M("a") + " ? (fraction acceptée)", a, M("a = -\\frac{" + nb(H) + "}{" + nb((L / 2) ** 2) + "}") + " (l'arche touche le sol à " + M(nb(L / 2)) + " m du milieu)."), GS("Distance d'un coin du camion au milieu (m) ?", e, M(nb(e)) + "."), GS("Hauteur maximale (m) ?", v, M(nb(v)) + ".")],
          traps: [TR(H, "C'est la hauteur au milieu ; le camion touche l'arche par ses coins."), TR(H + a * w * w, "Le camion est centré : ses coins sont à la moitié de sa largeur du milieu."), TR(H * (1 - w / L), "L'arche n'est pas un triangle : la hauteur suit une parabole.")] }); } return null; };
  /* f2 : jet parti du sol (zéros 0 et L, a par le sommet, f(x) = y : deux distances) */
  const f2Jet = () => { for (let t = 0; t < 60; t++) { const L = pk([6, 8, 10, 12]), x1 = pk([0.5, 1, 1.5, 2, 2.5, 3]), H = pk([2, 2.5, 3, 4, 5, 6]); if (x1 >= L / 2) continue; const a = -4 * H / (L * L), y = -a * x1 * (L - x1); if (Math.abs(y * 100 - Math.round(y * 100)) > 1e-6 || y < 0.5) continue;
      const [obj, dep] = pk([["Le jet d'eau d'un arrosage automatique part du sol", "du point de départ"], ["Un dauphin sort de l'eau et y retombe : sa trajectoire est une parabole qui part de la surface", "du point où il sort de l'eau"], ["Une balle frappée depuis le sol suit une parabole", "du point de frappe"]]);
      const all = [x1, L - x1];
      return QSet(obj + ", retombe à " + M(nb(L) + "\\ \\text{m}") + " et monte jusqu'à " + M(nb(H) + "\\ \\text{m}") + ". À quelles distances " + dep + " (horizontalement) est-il à " + M(nb(y) + "\\ \\text{m}") + " de haut ? Sépare les deux distances par « ; ».", all,
        M("f(x) = ax(x - " + L + ")") + " ; sommet en " + M("x = " + nb(L / 2)) + " : " + M("a \\cdot " + nb(L / 2) + " \\cdot (" + nb(-L / 2) + ") = " + nb(H)) + ", " + M("a = " + rT(a)) + ". " + M("f(x) = " + nb(y)) + " donne " + M("x^2 - " + L + "x + " + nb(x1 * (L - x1)) + " = 0") + " : " + M("x = " + nb(x1)) + " ou " + M("x = " + nb(L - x1)) + " m.",
        { ctx: "f2-jet", noask: true, guide: [GS("Avec " + M("f(x) = ax(x - " + L + ")") + " : " + M("a") + " = ? (fraction acceptée)", a, M("a = " + rT(a)) + " (le sommet est à " + M(nb(H)) + " m, au milieu)."), GS("L'équation " + M("f(x) = " + nb(y)) + " s'écrit " + M("x^2 - " + L + "x + c = 0") + " : " + M("c") + " = ?", x1 * (L - x1), M(nb(x1 * (L - x1))) + "."), GSet("Distances (m) ?", all, M(nb(x1) + " \\,;\\, " + nb(L - x1)) + ".")],
          traps: [TSet([x1], "La trajectoire est symétrique : il y a une seconde distance, en redescendant."), TSet([L / 2], "C'est le sommet ; il y est à " + M(nb(H)) + " m."), TSet([0, L], "Ce sont les points au sol (hauteur 0).")] }); } return null; };
  /* f2formes : zéros et ordonnée à l'origine → a, puis le sommet (fractions) */
  const canonZerosF0 = () => { for (let t = 0; t < 60; t++) { const p = nz(-6, 5), q = p + pk([1, 3, 5, 7]), a = pk([-2, -1, 1, 2, -0.5, 0.5]), c = a * p * q; if (!q || !Number.isInteger(c) || !c || Math.abs(c) > 30) continue; const h = (p + q) / 2, k = a * (h - p) * (h - q);
      return QP("Une parabole coupe l'axe des " + M("x") + " en " + M(p) + " et " + M(q) + ", et l'axe des " + M("y") + " en " + M(c) + ". Quel est son sommet ? Réponds « x ; y » (fractions acceptées).", [h, k],
        M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " et " + M("f(0) = a \\cdot " + par(-p) + " \\cdot " + par(-q) + " = " + c) + ", donc " + M("a = " + rT(a)) + ". " + M("h = \\frac{" + p + " + " + par(q) + "}{2} = " + rT(h)) + ", " + M("k = f(" + rT(h) + ") = " + rT(k)) + " : sommet " + M("\\left(" + rT(h) + " \\,;\\, " + rT(k) + "\\right)") + ".",
        { ctx: "canon-zeros-f0", guide: [GS(M("a") + " = ? (fraction acceptée)", a, M("a = \\frac{" + c + "}{" + p * q + "} = " + rT(a)) + "."), GS("Abscisse du sommet ? (fraction)", h, M(rT(h)) + " (milieu des zéros)."), GS("Ordonnée du sommet ? (fraction)", k, M(rT(k)) + ".")],
          traps: keepP([h, k], [TP([h, (h - p) * (h - q)], "Le coefficient " + M("a") + " n'est pas 1 : calcule-le avec l'ordonnée à l'origine."), TP([h, c], "C'est " + M("f(0)") + ", pas l'ordonnée du sommet."), TP([k, h], "D'abord x, puis y.")]) }); } return null; };
  /* f2formes : sommet et a donnés → b et c de la forme développée (inverse : développer la forme canonique) */
  const sommetCoefs = () => { for (let t = 0; t < 60; t++) { const a = pk([1, 2, -1, -2, 3]), b = nz(-9, 9), c = nz(-9, 9), h = -b / (2 * a), k = c - (b * b) / (4 * a); if (Number.isInteger(h) || Math.abs(k * 8 - Math.round(k * 8)) > 1e-9) continue;
      return QP("La parabole d'équation " + M("y = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x^2 + bx + c") + " a pour sommet " + M("S\\left(" + rT(h) + " \\,;\\, " + rT(k) + "\\right)") + ". Trouve " + M("b") + " et " + M("c") + " : réponds « b ; c ».", [b, c],
        M("y = " + (a === 1 ? "" : a === -1 ? "-" : a) + "\\left(x " + (h < 0 ? "+ " + rT(-h) : "- " + rT(h)) + "\\right)^2 " + (k < 0 ? "- " + rT(-k) : "+ " + rT(k))) + " ; on développe : " + M("b = -2 \\cdot " + par(a) + " \\cdot " + (h < 0 ? "\\left(" + rT(h) + "\\right)" : rT(h)) + " = " + b) + ", " + M("c = " + par(a) + " \\cdot \\left(" + rT(h) + "\\right)^2 " + (k < 0 ? "- " + rT(-k) : "+ " + rT(k)) + " = " + c) + ".",
        { ctx: "sommet-coefs", guide: [GS(M("b") + " = ?", b, M("b = -2ah = " + b) + "."), GS(M("c") + " = ?", c, M("c = ah^2 + k = " + c) + ".")],
          traps: keepP([b, c], [TP([-b, c], "En développant " + M("(x - h)^2") + ", le terme en " + M("x") + " est " + M("-2hx") + " : attention au signe."), TP([b, k], M("c") + " n'est pas " + M("k") + " : il faut ajouter " + M("ah^2") + "."), a !== 1 ? TP([b, h * h + k], "Le coefficient " + M("a") + " multiplie aussi " + M("h^2") + ".") : null]) }); } return null; };
  add("eq3", 1, O("eq3", 1, "evidence", "x2-evidence", "produit", "ramener"));
  add("eq3", 2, O("eq3", 2, "x2-ramener", "carre-parfait", "trinome", "facteur-positif"));
  add("eq3", 3, O("eq3", 3, "erreur", "racines", "facteur-num", "groupements").concat([PLN(eq3Param, "remplacer " + M("x") + " par la solution connue pour trouver " + M("m") + ", puis mettre " + M("x") + " en évidence", "diviser l'équation par " + M("x"), "appliquer la formule du discriminant à l'équation de degré 3"),
    PLN(eq3Grouper, "tout ramener à 0, grouper les termes deux par deux, puis factoriser", "diviser les deux membres par " + M("x"), "développer puis isoler " + M("x^3"))])); /* 18.12 : vrais N3 (contenu_n3_1c_18-12.md) */
  T12.eq3 = [["Mettre x en évidence", ["evidence", "x2-evidence", "facteur-positif", "facteur-num", "eq3-param"]], ["Ramener à 0 avant de factoriser (ne pas diviser par x)", ["ramener", "x2-ramener", "erreur"]], ["Produit de facteurs", ["produit", "racines"]], ["Mise en évidence puis trinôme ou identité", ["carre-parfait", "trinome"]], ["Groupements", ["groupements", "eq3-grouper"]]];
  C12L.eq3 = ["Mise en évidence, ramener à 0, produit", "x³ = kx², carré parfait, trinôme, facteur sans zéro", "Erreur (division par x), racines, facteur numérique, groupements"];
  add("f2", 1, O("f2", 1, "sommet-canon", "zeros-lus", "sommet-lu", "ordonnee")); /* 11.12 (grille de difficulté) : zéros calculés au niveau 2 */
  add("f2", 2, O("f2", 1, "zeros").concat(O("f2", 2, "equation-a", "sommet-dev", "axe-sym", "min", "max", "canonique-lue")));
  add("f2", 3, O("f2", 3, "sommet-frac", "a-sommet-point", "tangent-axe", "zeros-sommet", "a-zeros-f0").concat([PLN(f2Arche, "placer un repère, trouver " + M("a") + " avec le sommet et un zéro, puis calculer l'image au coin du camion", "faire une règle de trois entre la largeur et la hauteur", "soustraire la largeur du camion à la hauteur"),
    PLN(f2Jet, "écrire " + M("f") + " avec ses zéros, trouver " + M("a") + " avec le sommet, puis résoudre " + M("f(x) = h"), "diviser la hauteur par la distance", "calculer l'image de la hauteur donnée")])); /* 18.12 : vrais N3 */
  T12.f2 = [["Zéros (calcul ou lecture)", ["zeros-lus", "zeros", "equation-a", "zeros-sommet", "f2-jet"]], ["Sommet et axe de symétrie", ["sommet-canon", "sommet-lu", "sommet-dev", "axe-sym", "sommet-frac"]], ["Extremum, ordonnée à l'origine, contact avec l'axe", ["ordonnee", "min", "max", "tangent-axe"]], ["Retrouver l'expression sur un graphique", ["canonique-lue", "a-sommet-point", "a-zeros-f0", "f2-arche"]]];
  C12L.f2 = ["Sommet, zéros lus, ordonnée à l'origine", "Zéros calculés, sommet par la formule, axe, extremum, expression lue", "Sommet fractionnaire, a par un point, tangence, zéros"];

  /* =================== f2expr : expression d'une parabole =================== */
  const sommetAf = () => { for (let t = 0; t < 30; t++) { const h = nz(-4, 4), k = nz(-6, 6), a = pk([-3, -2, -1, 2, 3]), u = h + nz(-3, 3), v = a * (u - h) ** 2 + k;
      return Qv("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et pour coefficient dominant " + M("a = " + a) + ". Calcule " + M("f(" + u + ")") + ".", v,
        "Forme canonique : " + M("f(x) = " + (a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + sg(k)) + " ; " + M("f(" + u + ") = " + a + " \\cdot " + par(u - h) + "^2" + sg(k) + " = " + v) + ".",
        { ctx: "sommet-a-f", guide: [{ ask: "Forme canonique " + M("f(x) = a(x - h)^2 + k") + " :", spec: { kind: "expr", expr: a + "*(x-(" + h + "))^2+(" + k + ")" }, sol: M((a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + sg(k)) + "." }, GS(M("f(" + u + ")") + " = ?", v, M(v) + ".")],
          traps: [TR(a * (u + h) ** 2 + k, "Sommet " + M("S(" + h + " ; " + k + ")") + " : on écrit " + M("(x - " + par(h) + ")^2") + ".")] }); } return null; };
  const zerosFrac = () => { for (let t = 0; t < 30; t++) { const p = nz(-5, 5), q = 2, r = nz(-5, 5), a = pk([2, 4, -2, 6]); if (g2(p, q) !== 1 || a % q) continue;
      const cs = mul([a / q], mul([q, -p], [1, -r])); if (cs.some((c) => !Number.isInteger(c)) || Math.abs(p / q - r) < 1e-9) continue;
      return QX("Une fonction du 2e degré a pour zéros " + M(rT(p / q)) + " et " + M(r) + ", et pour coefficient dominant " + M(a) + ". Donne son expression développée.", pE(cs),
        "Forme factorisée : " + M("f(x) = " + a + "\\left(x - " + (p < 0 ? "\\left(" + rT(p / q) + "\\right)" : rT(p / q)) + "\\right)(" + xm(r) + ") = " + a / q + "(" + lin(q, -p) + ")(" + xm(r) + ") = " + poly(cs)) + ".",
        { ctx: "zeros-frac", form: "expanded", canon: poly(cs), guide: [GX("Produit " + M("(" + lin(q, -p) + ")(" + xm(r) + ")") + " développé", pE(mul([q, -p], [1, -r])), M(poly(mul([q, -p], [1, -r]))) + "."), GX("Expression développée de " + M("f(x)"), pE(cs), M(poly(cs)) + ".", "expanded")],
          traps: [{ e: pE(mul([a], mul([q, -p], [1, -r]))), m: "Le facteur " + M("x - " + rT(p / q)) + " vaut " + M("\\frac{1}{" + q + "}(" + lin(q, -p) + ")") + " : il reste " + M(a + " : " + q + " = " + a / q) + " devant." }] }); } return null; };
  const sommetZero = () => { for (let t = 0; t < 30; t++) { const h = nz(-4, 4), d = ri(1, 4), a = pk([-2, -1, 1, 2, 3]), k = -a * d * d, z = h + pk([-1, 1]) * d; const cs = [a, -2 * a * h, a * h * h + k];
      return QX("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et coupe l'axe des " + M("x") + " en " + M(z) + ". Donne l'expression développée de " + M("f(x)") + ".", pE(cs),
        M("f(x) = a(" + xm(h) + ")^2" + sg(k)) + " et " + M("f(" + z + ") = 0") + " : " + M("a \\cdot " + par(z - h) + "^2" + sg(k) + " = 0") + ", " + M("a = " + a) + ". Donc " + M("f(x) = " + poly(cs)) + " (l'autre zéro est " + M(2 * h - z) + ", symétrique par rapport à l'axe).",
        { ctx: "sommet-zero", form: "expanded", canon: poly(cs), guide: [GS(M("a") + " (utilise " + M("f(" + z + ") = 0") + ") ?", a, M(d * d + "a" + sg(k) + " = 0") + ", " + M("a = " + a) + "."), GX("Expression développée", pE(cs), M(poly(cs)) + ".", "expanded")],
          traps: [{ e: pE([-a, 2 * a * h, -a * h * h + k]), m: "Vérifie le signe de " + M("a") + " : le sommet est " + (k < 0 ? "sous" : "au-dessus de") + " l'axe et la parabole le coupe, donc elle est tournée vers le " + (k < 0 ? "haut" : "bas") + "." }] }); } return null; };
  const canonDonne = () => { const h = nz(-5, 5), k = nz(-6, 6), a = pk([-3, -2, -1, 2, 3, 4]), e = a + "*(x-(" + h + "))^2+(" + k + ")", t = (a === 1 ? "" : a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + (k < 0 ? " - " + -k : " + " + k);
    return QX("La parabole de " + M("f") + " a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et " + M("a = " + a) + ". Écris " + M("f(x)") + " sous forme canonique.", e,
      "Forme canonique " + M("f(x) = a(x - h)^2 + k") + " avec " + M("h = " + h) + " et " + M("k = " + k) + " : " + M("f(x) = " + t) + ".",
      { ctx: "canon-donne", canon: t.replace(/\s/g, ""), guide: [GX("Forme canonique ?", e, M(t) + ".")], traps: [{ e: a + "*(x+(" + h + "))^2+(" + k + ")", m: "Dans " + M("(x - h)^2") + ", on SOUSTRAIT l'abscisse du sommet." }] }); };
  const factDonne = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6), a = pk([-2, -1, 2, 3]); if (p >= q) continue; const e = a + "*(x-(" + p + "))*(x-(" + q + "))", tt = (a === -1 ? "-" : a) + "(" + xm(p) + ")(" + xm(q) + ")";
      return QX("Une parabole coupe l'axe des " + M("x") + " en " + M(p) + " et en " + M(q) + ", et " + M("a = " + a) + ". Écris " + M("f(x)") + " sous forme factorisée.", e,
        "Forme factorisée " + M("f(x) = a(x - x_1)(x - x_2)") + " : " + M("f(x) = " + tt) + ".",
        { ctx: "fact-donne", canon: tt.replace(/\s/g, ""), guide: [GX("Forme factorisée ?", e, M(tt) + ".")], traps: [{ e: a + "*(x+(" + p + "))*(x+(" + q + "))", m: "Un zéro " + M("x_1") + " donne le facteur " + M("(x - x_1)") + " : attention au signe." }] }); } return null; };
  const zeroDouble = () => { const r = nz(-5, 5), a = pk([-2, -1, 2, 3]), e = a + "*(x-(" + r + "))^2", tt = (a === -1 ? "-" : a) + "(" + xm(r) + ")^2";
    return QX("Une parabole touche l'axe des " + M("x") + " en un seul point, d'abscisse " + M(r) + " (zéro double), et " + M("a = " + a) + ". Écris " + M("f(x)") + ".", e,
      "Zéro double " + M(r) + " : " + M("f(x) = a(x - " + par(r) + ")^2 = " + tt) + " (le sommet est sur l'axe).",
      { ctx: "zero-double", canon: tt.replace(/\s/g, ""), guide: [GX(M("f(x)") + " ?", e, M(tt) + ".")], traps: [{ e: a + "*(x+(" + r + "))^2", m: "Le zéro " + M(r) + " donne le facteur " + M("(" + xm(r) + ")") + "." }] }); };
  add("f2expr", 1, [canonDonne, factDonne, zeroDouble]); /* 13.12 soir : anciens N1 (forme puis développement) → N2 */
  add("f2expr", 2, [old("f2expr", 2, ["sommet-point"]), old("f2expr", 2, ["zeros-point"]), old("f2expr", 2, ["graph-sommet"]), zerosFrac, old("f2expr", 1, ["sommet-a"]), sommetAf, old("f2expr", 1, ["zeros-a"]), old("f2expr", 1, ["zeros-ordonnee"])]);
  add("f2expr", 3, [old("f2expr", 3, ["trois-points"]), old("f2expr", 3, ["axe-point"]), old("f2expr", 3, ["zeros-extremum"]), sommetZero]);
  T12.f2expr = [["Expression à partir du sommet (forme canonique)", ["canon-donne", "sommet-a", "sommet-a-f", "graph-sommet"]], ["Expression à partir des zéros (forme factorisée)", ["fact-donne", "zero-double", "zeros-a", "zeros-frac", "zeros-extremum"]], ["Trouver a grâce à un point", ["zeros-ordonnee", "sommet-point", "zeros-point", "sommet-zero"]], ["Trois points, axe de symétrie (système)", ["trois-points", "axe-point"]]];
  C12L.f2expr = ["Écrire la forme : sommet et a, zéros et a, zéro double", "Sommet et point, zéros et point, sommet lu, zéro fractionnaire, forme développée (sommet et a, zéros et a, zéros et ordonnée)", "Trois points, axe et point, zéros et extremum, sommet et zéro"];

  /* =================== inter : intersections =================== */
  /* 13.12 soir : « delta » écrit ici. old("inter", 2, ["delta"]) n'était presque jamais servi (réponse 0, 1 ou 2 rejetée comme
     triviale) ; et compter 0, 1 ou 2 points se devine (règle oui / non ≤ 10 %) : l'élève calcule la valeur qui tranche, Δ. */
  const interDelta = () => { const sg = (v) => (v < 0 ? " - " + -v : " + " + v), m = pk([-4, -2, 2, 4]), c = ri(-4, 4), dl = pk([-12, -8, -4, 4, 8, 16, 20, 24]), kv = c - (m * m - dl) / 4, n = dl > 0 ? 2 : 0;
    return Qv("On cherche le nombre de points communs à la parabole " + M("y = x^2" + (c ? sg(c) : "")) + " et à la droite " + M("y = " + poly([m, kv])) + ". Calcule le discriminant " + M("\\Delta") + " de l'équation obtenue en égalant les deux expressions.", dl,
      M("x^2" + sg(-m) + "x" + (c - kv ? sg(c - kv) : "") + " = 0") + " : " + M("\\Delta = " + par(-m) + "^2 - 4 \\cdot " + par(c - kv) + " = " + dl) + (n === 2 ? " > 0 : deux points communs." : " < 0 : aucun point commun."),
      { ctx: "delta", traps: [TR(-dl, "Δ = b² − 4ac : attention aux signes."), TR(m * m + 4 * (c - kv), "Δ = b² − 4ac : on soustrait 4ac.")] }); };
  const interFrac = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3]), p = nz(-4, 4), r = nz(-4, 4), q = a; if (g2(p, q) !== 1) continue; // a(x − p/q)(x − r) = (qx − p)(x − r)
      const D = mul([q, -p], [1, -r]), m = nz(-4, 4), c = ri(-5, 5), f = [D[0], D[1] + m, D[2] + c];
      return QSet("Détermine les abscisses des points d'intersection de " + M("f(x) = " + poly(f)) + " et " + M("g(x) = " + poly([m, c])) + " (valeurs exactes).", [p / q, r],
        M("f(x) = g(x) \\iff " + poly(D) + " = 0") + " ; " + M("\\Delta = " + (D[1] ** 2 - 4 * D[0] * D[2])) + " : " + setT([p / q, r]) + ".", { ctx: "inter-frac", noask: true,
          guide: [GX("Équation ramenée à 0 : membre de gauche réduit", pE(D), M(poly(D) + " = 0") + "."), GSet("Abscisses ?", [p / q, r], setT([p / q, r]) + ".")], traps: [TSet([-p / q, -r], "Vérifie les signes dans la formule : " + M("x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}") + ".")] }); } return null; };
  const milieuInter = () => { for (let t = 0; t < 40; t++) { const p = nz(-5, 5), r = nz(-5, 5), m = nz(-3, 3), c = ri(-6, 6); if (p === r) continue; const D = [1, -(p + r), p * r], f = [1, D[1] + m, D[2] + c], X = (p + r) / 2, Y = m * X + c;
      return QP("La parabole " + M("y = " + poly(f)) + " et la droite " + M("y = " + poly([m, c])) + " se coupent en deux points " + M("A") + " et " + M("B") + ". Donne les coordonnées du milieu du segment " + M("[AB]") + ". Réponds « x ; y ».", [X, Y],
        M(poly(f) + " = " + poly([m, c]) + " \\iff " + poly(D) + " = 0") + ", d'où " + M("x = " + p) + " et " + M("x = " + r) + ". Points " + M("(" + p + " \\,;\\, " + (m * p + c) + ")") + " et " + M("(" + r + " \\,;\\, " + (m * r + c) + ")") + " ; milieu " + M("\\left(" + rT(X) + " \\,;\\, " + rT(Y) + "\\right)") + ".",
        { ctx: "milieu-inter", guide: [GSet("Abscisses des points communs ?", [p, r], setT([p, r]) + "."), GS("Abscisse du milieu ?", X, M("\\frac{" + p + " + " + par(r) + "}{2} = " + rT(X)) + "."), GS("Ordonnée du milieu (sur la droite) ?", Y, M(rT(Y)) + ".")],
          traps: [{ spec: { kind: "pair", values: [X, X * X + f[1] * X + f[2]] }, m: "Le milieu est sur la droite, pas sur la parabole : moyenne des ordonnées des deux points." }] }); } return null; };
  /* 13.12 soir (/contenu, règle « N1 = automatisme ») : inter et interpar au N1 = vérifier qu'un point est commun, écrire
     l'équation des abscisses communes (une étape) ; les anciens N1 (égaliser, résoudre, ordonnée) passent au N2. */
  const verifCommun = () => { for (let t = 0; t < 30; t++) { const m = nz(-3, 4), a = pk([1, -1, 2]), b = ri(-4, 4), c = ri(-5, 5), y1 = a * m * m + b * m + c, k = nz(-4, 4), ok = pk([true, false]), d = ok ? y1 - k * m : y1 - k * m + pk([1, -1, 2]);
      const y2 = k * m + d; if (y2 === y1 && !ok) continue;
      return Object.assign(Qv("Le point " + M("P(" + m + " \\,;\\, " + y1 + ")") + " est-il un point commun à la parabole " + M("y = " + poly([a, b, c])) + " et à la droite " + M("y = " + poly([k, d])) + " ?<br>(1) oui<br>(2) non<br>Écris son numéro.", y2 === y1 ? 1 : 2,
        "Parabole : " + M("y(" + m + ") = " + y1) + " ; droite : " + M(k + " \\cdot " + par(m) + sg(d) + " = " + y2) + ". " + (y2 === y1 ? "Les deux donnent " + M(y1) + " : oui." : M(y2 + " \\ne " + y1) + " : P n'est pas sur la droite, non."),
        { ctx: "verif-commun", traps: [TR(y2 === y1 ? 2 : 1, "Un point commun doit vérifier LES DEUX équations.")] }), { choix: 2, shownOk: true }); } return null; };
  const quelleEquation = () => { const a = pk([1, 2, -1]), a2 = pk([-1, 1, 3, -2]), b = ri(-5, 5), c = ri(-6, 6), k = ri(-4, 4), d = ri(-6, 6); if (a === a2) return null; const P1 = poly([a, b, c]), P2 = poly([a2, k, d]), lhs = poly([a - a2, b - k, c - d]);
    const opts = [[M(lhs + " = 0"), true], [M(poly([a + a2, b + k, c + d]) + " = 0"), false, "On soustrait les termes de la deuxième parabole, on ne les ajoute pas."], [M(P1 + " = 0"), false, "Ce sont les zéros de la première parabole, pas les points communs."], [M(poly([a - a2, b + k, c + d]) + " = 0"), false, "Tous les termes changent de signe en passant à gauche."]];
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    const kk = opts.findIndex((o) => o[1]) + 1;
    return Object.assign(Qv("Pour trouver les abscisses des points communs aux paraboles " + M("y = " + P1) + " et " + M("y = " + P2) + ", quelle équation résout-on ?" + opts.map((o, i) => "<br>(" + (i + 1) + ") " + o[0]).join("") + "<br>Écris son numéro.", kk,
      "On égalise : " + M(P1 + " = " + P2) + ", puis on ramène tout à gauche : " + M(lhs + " = 0") + ".",
      { ctx: "quelle-equation", traps: opts.map((o, i) => (o[1] ? null : TR(i + 1, o[2]))).filter(Boolean) }), { choix: 4, shownOk: true }); };
  add("inter", 1, O("inter", 1, "deux-droites-graphe", "x2-droite").concat([verifCommun])); /* 13.12 soir : point, deux-droites → N2 */
  add("inter", 2, O("inter", 2, "general", "point-droite").concat([interDelta, interFrac], O("inter", 1, "point", "deux-droites")));
  /* 13.12 (/contenu, audit 1re, vrais N3) : l'un des points d'intersection est donné, trouver l'autre. */
  const autrePoint = () => { for (let t = 0; t < 30; t++) { const x1 = R.nz(-4, 4), x2 = R.nz(-4, 4); if (x1 === x2 || -x1 === x2) continue; // x² = (x1 + x2)x − x1x2
      const m = x1 + x2; if (m === 0) continue;
      return Qv("La droite " + M("y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x + p") + " coupe la parabole " + M("y = x^2") + " au point d'abscisse " + M(x1) + ". Quelle est l'abscisse de l'autre point d'intersection ?", x2,
        "Le point d'abscisse " + M(x1) + " est sur la parabole : " + M("y = " + x1 * x1) + ". Sur la droite : " + M(x1 * x1 + " = " + m + " \\cdot " + (x1 < 0 ? "(" + x1 + ")" : x1) + " + p") + ", donc " + M("p = " + (x1 * x1 - m * x1)) + ". " + M("x^2 = " + m + "x" + sg(x1 * x1 - m * x1)) + " : " + M("x^2" + sg(-m) + "x" + sg(-(x1 * x1 - m * x1)) + " = 0") + ", solutions " + M(x1) + " et " + M(x2) + ".",
        { ctx: "autre-point", guide: [GS("Plan : trouver " + M("p") + " avec le point connu, puis résoudre l'équation d'intersection. " + M("p") + " = ?", x1 * x1 - m * x1, M("p = " + (x1 * x1 - m * x1)) + "."), GS("Autre abscisse ?", x2, M(x2) + " (le produit des solutions vaut " + M(-(x1 * x1 - m * x1)) + ").")],
          traps: [TR(-x1, "La parabole est symétrique, mais la droite ne l'est pas : résous l'équation."), TR(x1, "C'est le point donné ; on demande l'autre.")] }); } return null; };
  add("inter", 3, O("inter", 3, "tangente-h", "distance", "coef-a").concat([milieuInter, autrePoint]));
  T12.inter = [["Deux droites", ["deux-droites", "deux-droites-graphe"]], ["Parabole et droite : abscisses des points communs", ["x2-droite", "general", "coef-a", "inter-frac", "distance"]], ["Coordonnées des points communs", ["verif-commun", "point", "point-droite", "milieu-inter", "autre-point"]], ["Nombre de points communs, tangence (Δ)", ["delta", "tangente-h"]]];
  C12L.inter = ["Deux droites (graphe, calcul), x² et une droite, point", "Cas général, abscisses fractionnaires, point, Δ", "Tangence, distance, coefficient a, milieu des points communs"];

  /* =================== ineq2 : inéquations du 2e degré =================== */
  const OPS = ["<", "<=", ">", ">="];
  const trinomeSimple = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6), op = pk(OPS); if (p >= q) continue; const f = (x) => (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
      return QS("Résous " + M(poly([1, -(p + q), p * q]) + " " + OPT[op] + " 0") + ".", ivs, "Zéros " + M(p) + " et " + M(q) + " (somme " + M(p + q) + ", produit " + M(p * q) + ") ; " + M("a = 1 > 0") + " : négatif entre les zéros, positif à l'extérieur. " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "trinome-simple", guide: [GSet("Zéros du trinôme ?", [p, q], setT([p, q]) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet((x) => -f(x), [p, q], [], op)), m: "Avec " + M("a > 0") + ", le trinôme est NÉGATIF entre ses zéros." }] }); } return null; };
  const produitSigne = () => { for (let t = 0; t < 30; t++) { const k = pk([-2, -3, 2, 3]), r = nz(-4, 4), op = pk(OPS);
      // k(1 − 2x)(x − r)²
      const f = (x) => k * (1 - 2 * x) * (x - r) ** 2, ivs = signSet(f, [0.5, r], [], op); if (r === 0) continue;
      return QS("Résous " + M(k + "(1 - 2x)(" + xm(r) + ")^2 " + OPT[op] + " 0") + ".", ivs,
        "Zéros " + M("\\frac{1}{2}") + " et " + M(r) + " (double : " + M("(" + xm(r) + ")^2 \\ge 0") + " ne change pas de signe). Tableau de signes de " + M(k) + ", " + M("1 - 2x") + " et " + M("(" + xm(r) + ")^2") + " : " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "produit-signe", guide: [GSet("Zéros ?", [0.5, r], setT([0.5, r]) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet((x) => k * (1 - 2 * x), [0.5], [], op)), m: "Le carré " + M("(" + xm(r) + ")^2") + " s'annule en " + r + " : ce point compte (inclus pour ≤ ou ≥, exclu pour < ou >)." }] }); } return null; };
  const toujoursVrai = () => { const c = pk([1, 4, 9, 16, 25]), s = Math.sqrt(c), a = pk([1, -1]), ivs = [[-2 * s, false, 2 * s, false]];
    return QS("Pour quelles valeurs de " + M("k") + " l'inéquation " + M((a < 0 ? "-x^2 + kx - " + c + " < 0" : "x^2 + kx + " + c + " > 0")) + " est-elle vraie pour TOUT nombre réel " + M("x") + " ? Donne un intervalle.", ivs,
      "Le trinôme garde le signe de " + M("a") + " partout si et seulement si " + M("\\Delta < 0") + " : " + M("\\Delta = k^2 - " + 4 * c + " < 0 \\iff -" + 2 * s + " < k < " + 2 * s) + ". " + M("S = " + SolSet.show(ivs)) + ".",
      { ctx: "toujours-vrai", guide: [{ ask: "Discriminant en fonction de " + M("k") + " :", spec: { kind: "expr", expr: "k^2-" + 4 * c }, sol: M("\\Delta = k^2 - " + 4 * c) + "." }, GS("Plus grande valeur de " + M("k") + " (exclue) ?", 2 * s, M("k^2 < " + 4 * c + " \\iff |k| < " + 2 * s) + ".")],
        traps: [{ spec: solsetSpec([[-2 * s, true, 2 * s, true]]), m: "Si " + M("\\Delta = 0") + ", le trinôme s'annule en un point : l'inégalité stricte n'est plus vraie pour tout x." }] }); };
  /* 13.12 soir (/contenu ; enseignant : « applique la règle N1 = automatisme », la carte 1 de l'audit 1re C n'est plus valable) :
     N1 en une étape, données mâchées. ineq2 : les zéros sont donnés, il reste la règle du signe de a ; signe en un point.
     f2expr : sommet et a, zéros et a, zéro double et a donnés, il reste à écrire la forme. Les anciens N1 à deux étapes
     (zéros puis signe ; forme puis développement) passent au niveau 2. */
  const zerosDonnes = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6), a = pk([1, 1, -1]), op = pk(OPS); if (p >= q) continue;
      const f = (x) => a * (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
      return QS("Le trinôme " + M("f(x) = " + poly([a, -a * (p + q), a * p * q])) + " a pour zéros " + M(p) + " et " + M(q) + ". Résous " + M("f(x) " + OPT[op] + " 0") + ".", ivs,
        M("a = " + a + (a > 0 ? " > 0" : " < 0")) + " : le trinôme est " + (a > 0 ? "négatif entre les zéros et positif à l'extérieur" : "positif entre les zéros et négatif à l'extérieur") + ". " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "zeros-donnes", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet((x) => -f(x), [p, q], [], op)), m: "Avec " + M(a > 0 ? "a > 0" : "a < 0") + ", le trinôme est " + (a > 0 ? "NÉGATIF" : "POSITIF") + " entre ses zéros." }] }); } return null; };
  const facteursDonnes = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6), op = pk(OPS); if (p >= q) continue;
      const f = (x) => (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
      return QS("Résous " + M("(" + xm(p) + ")(" + xm(q) + ") " + OPT[op] + " 0") + " : les zéros sont " + M(p) + " et " + M(q) + ", et le coefficient de " + M("x^2") + " vaut 1.", ivs,
        M("a = 1 > 0") + " : négatif entre " + M(p) + " et " + M(q) + ", positif à l'extérieur. " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "facteurs-donnes", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet((x) => -f(x), [p, q], [], op)), m: "Avec " + M("a > 0") + ", le produit est NÉGATIF entre les zéros." }] }); } return null; };
  const signePoint = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6), a = pk([2, 3, -1, -2]); if (q - p < 3) continue;
      const m = pk([ri(p + 1, q - 1), p - ri(1, 4), q + ri(1, 4)]), s = a * (m - p) * (m - q) > 0 ? 1 : 2, opts = ["positif", "négatif"];
      return Object.assign(Qv("Un trinôme du 2e degré a pour zéros " + M(p) + " et " + M(q) + ", et son coefficient " + M("a = " + a) + ". Quel est le signe de " + M("f(" + m + ")") + " ?<br>(1) positif<br>(2) négatif<br>Écris son numéro.", s,
        M(m) + " est " + (m > p && m < q ? "entre" : "à l'extérieur des") + " zéros ; avec " + M("a " + (a > 0 ? "> 0" : "< 0")) + ", " + M("f(" + m + ")") + " est " + opts[s - 1] + ".",
        { ctx: "signe-point", traps: [TR(3 - s, "Entre les zéros, le trinôme a le signe CONTRAIRE de " + M("a") + " ; à l'extérieur, le signe de " + M("a") + ".")] }), { choix: 2, shownOk: true }); } return null; };
  add("ineq2", 1, [zerosDonnes, facteursDonnes, signePoint]); /* 13.12 soir : anciens N1 (deux étapes, piège) → N2 */
  add("ineq2", 2, O("ineq2", 2, "erreur", "coef-a", "carre-parfait", "delta-negatif").concat(O("ineq2", 1, "diff-carres", "carre-borne", "produit"), [trinomeSimple]));
  add("ineq2", 3, O("ineq2", 3, "compte-entiers", "rectangle", "f-g").concat([produitSigne, toujoursVrai]));
  T12.ineq2 = [["Produit de facteurs : tableau de signes", ["facteurs-donnes", "signe-point", "produit", "compte-entiers", "produit-signe"]], ["x² comparé à un nombre, différence de carrés", ["diff-carres", "carre-borne", "erreur"]], ["Trinôme : zéros et signe de a", ["zeros-donnes", "trinome-simple", "coef-a", "rectangle", "f-g"]], ["Δ ≤ 0 : signe constant", ["carre-parfait", "delta-negatif", "toujours-vrai"]]];
  C12L.ineq2 = ["Zéros donnés : signe de a ; signe en un point", "Erreur, coefficient a, carré parfait, Δ < 0, différence de carrés, x² < k, produit, trinôme simple", "Entiers, rectangle, f ≥ g, −2(1 − 2x)(x − 3)², vrai pour tout x"];

  /* =================== trinfact : factoriser un trinôme =================== */
  const evidenceTrinome = () => { for (let t = 0; t < 30; t++) { const k = pk([2, 3, -2, 5]), p = nz(-6, 6), q = nz(-6, 6); if (p === q || p === -q) continue; const cs = [k, -k * (p + q), k * p * q], E = k + "*(x-(" + p + "))*(x-(" + q + "))";
      return QX("Factorise : " + M(poly(cs)) + ".", E, "Mise en évidence de " + M(k) + " : " + M(k + "(" + poly([1, -(p + q), p * q]) + ")") + " ; somme " + M(p + q) + ", produit " + M(p * q) + " : " + M(k + "(" + xm(p) + ")(" + xm(q) + ")") + ".",
        { ctx: "evidence-trinome", form: "product", canon: k + "(" + xm(p) + ")(" + xm(q) + ")", guide: [GX("Trinôme après la mise en évidence de " + M(k), pE([1, -(p + q), p * q]), M(poly([1, -(p + q), p * q])) + "."), GX("Factorisation complète", E, M(k + "(" + xm(p) + ")(" + xm(q) + ")") + ".", "product")],
          traps: [{ e: k + "*(" + pE([1, -(p + q), p * q]) + ")", m: "Le trinôme entre parenthèses se factorise encore (somme et produit)." }] }); } return null; };
  const carreCoef = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 5), b = nz(-7, 7); if (g2(a, b) !== 1) continue; const cs = [a * a, 2 * a * b, b * b], E = "(" + a + "*x+(" + b + "))^2";
      return QX("Factorise : " + M(poly(cs)) + ".", E, M(a * a + "x^2 = (" + a + "x)^2") + ", " + M(b * b + " = " + Math.abs(b) + "^2") + " et " + M(Math.abs(2 * a * b) + "x = 2 \\cdot " + a + "x \\cdot " + Math.abs(b)) + " : carré parfait " + M("(" + lin(a, b) + ")^2") + ".",
        { ctx: "carre-coef", form: "product", canon: "(" + lin(a, b) + ")^2", guide: [GS("Le trinôme est un carré parfait " + M("(ax + b)^2") + " avec " + M("a > 0") + " : " + M("a") + " = ?", a, M(a * a + "x^2 = (" + a + "x)^2") + "."), GX("Factorisation", E, M("(" + lin(a, b) + ")^2") + ".", "product")],
          traps: [{ e: "(" + a + "*x+(" + -b + "))^2", m: "Le signe du terme en x donne le signe dans la parenthèse." }] }); } return null; };
  const deuxFracZeros = () => { for (let t = 0; t < 40; t++) { const p = ri(2, 3), q = nz(-5, 5), r = ri(2, 4), s = nz(-5, 5); if (g2(p, q) !== 1 || g2(r, s) !== 1 || p === r && q === s) continue; // (px + q)(rx + s)
      const cs = mul([p, q], [r, s]); if (g2(g2(cs[0], cs[1]), cs[2]) !== 1) continue; const E = "(" + p + "*x+(" + q + "))*(" + r + "*x+(" + s + "))";
      return QX("Factorise : " + M(poly(cs)) + " (tu peux chercher ses zéros avec la formule).", E, M("\\Delta = " + (cs[1] ** 2 - 4 * cs[0] * cs[2])) + ", zéros " + M(rT(-q / p)) + " et " + M(rT(-s / r)) + " : " + M(poly(cs) + " = " + cs[0] + "\\left(x - " + (q > 0 ? "\\left(" + rT(-q / p) + "\\right)" : rT(-q / p)) + "\\right)\\left(x - " + (s > 0 ? "\\left(" + rT(-s / r) + "\\right)" : rT(-s / r)) + "\\right) = (" + lin(p, q) + ")(" + lin(r, s) + ")") + ".",
        { ctx: "deux-frac-zeros", form: "product", canon: "(" + lin(p, q) + ")(" + lin(r, s) + ")", guide: [GSet("Zéros du trinôme ?", [-q / p, -s / r], setT([-q / p, -s / r]) + "."), GX("Factorisation à coefficients entiers", E, M("(" + lin(p, q) + ")(" + lin(r, s) + ")") + ".", "product")],
          traps: [{ e: "(x+(" + q / p + "))*(x+(" + s / r + "))", m: "N'oublie pas le coefficient dominant " + M(cs[0]) + " devant (ou réparti dans les facteurs)." }] }); } return null; };
  add("trinfact", 1, O("trinfact", 1, "double", "zeros", "unitaire").concat([carreCoef])); /* 13.12 (/contenu, audit 1re, règle de la grille) : carre-coef (une identité) N2 → N1, evidence-trinome (mise en évidence puis trinôme) N1 → N2 */
  add("trinfact", 2, O("trinfact", 2, "zero-fraction", "reconstruire", "coef-a").concat([evidenceTrinome]));
  /* 13.12 (/contenu, audit 1re, vrais N3) : retrouver le coefficient a par les zéros et un point. */
  const zerosPoint = () => { for (let t = 0; t < 30; t++) { const z1 = R.nz(-5, 5), z2 = R.nz(-5, 5), a = R.nz(-3, 3), x0 = pk([0, 1, -1, 2].filter((u) => u !== z1 && u !== z2)); if (z1 >= z2) continue; const y0 = a * (x0 - z1) * (x0 - z2); if (y0 === 0) continue;
      return Qv("Le trinôme " + M("f(x) = ax^2 + bx + c") + " a pour zéros " + M(z1) + " et " + M(z2) + ", et " + M("f(" + x0 + ") = " + y0) + ". Que vaut " + M("a") + " ?", a,
        "Forme factorisée : " + M("f(x) = a(x" + sg(-z1) + ")(x" + sg(-z2) + ")") + ". En " + M("x = " + x0) + " : " + M("a \\cdot " + (x0 - z1 < 0 ? "(" + (x0 - z1) + ")" : x0 - z1) + " \\cdot " + (x0 - z2 < 0 ? "(" + (x0 - z2) + ")" : x0 - z2) + " = " + y0) + ", donc " + M("a = " + a) + ".",
        { ctx: "zeros-point", guide: [GS("Plan : écrire f sous forme factorisée avec les zéros, puis utiliser le point. Produit " + M("(" + x0 + sg(-z1) + ")(" + x0 + sg(-z2) + ")") + " = ?", (x0 - z1) * (x0 - z2), M((x0 - z1) * (x0 - z2)) + "."), GS(M("a") + " = ?", a, M("a = \\frac{" + y0 + "}{" + (x0 - z1) * (x0 - z2) + "} = " + a) + ".")],
          traps: [TR(-a, "Les facteurs sont \\((x - \\text{zéro})\\) : attention aux signes."), TR(y0, "C'est " + M("f(" + x0 + ")") + " ; " + M("a = f(" + x0 + ")") + " divisé par le produit.")] }); } return null; };

  add("trinfact", 3, O("trinfact", 3, "double-coef", "deux-fractions", "discriminant").concat([deuxFracZeros, zerosPoint]));
  T12.trinfact = [["Somme et produit (a = 1), zéros", ["unitaire", "zeros"]], ["Identités (carré parfait, différence de carrés)", ["double", "carre-coef", "double-coef", "deux-fractions"]], ["Coefficient a ≠ 1 (mise en évidence, zéros par Δ)", ["evidence-trinome", "zero-fraction", "coef-a", "deux-frac-zeros"]], ["Reconstruire un trinôme, nombre de zéros", ["zeros-point", "reconstruire", "discriminant"]]];
  C12L.trinfact = ["Carré parfait, somme et produit, mise en évidence", "Zéro fractionnaire, reconstruire, a < 0, (ax + b)²", "Carré à coefficient, 4x² − 9, Δ, deux zéros fractionnaires"];

  /* =================== optim : optimisation =================== */
  /* 15.12 (commentaire de l'auteur sur racinv-3 : valeurs entières à diversifier dans les problèmes de fonctions) : abscisse du sommet
     non entière une fois sur trois (a = ±1, b impair : x = 5/2) */
  const abscisse = () => { const fr = R.rand() < 1 / 3, a = fr ? pk([-1, 1]) : pk([-3, -2, -1, 1, 2, 3]), h = fr ? (2 * ri(-5, 4) + 1) / 2 : nz(-6, 6), b = -2 * a * h, c = ri(-9, 9), mx = a < 0;
    return Qv("Pour quelle valeur de " + M("x") + " la fonction " + M("f(x) = " + poly([a, b, c])) + " atteint-elle son " + (mx ? "maximum" : "minimum") + " ?" + (fr ? " (fraction acceptée)" : ""), h, M("x = -\\frac{b}{2a} = -\\frac{" + b + "}{" + 2 * a + "} = " + rT(h)) + " (abscisse du sommet ; " + M("a " + (mx ? "< 0" : "> 0")) + " : " + (mx ? "maximum" : "minimum") + ").",
      { ctx: "abscisse", guide: [GS(M("-\\frac{b}{2a}") + " = ?", h, M(rT(h)) + ".")], traps: [TR(-h, M("x = -\\frac{b}{2a}") + " : attention au signe."), TR(a * h * h + b * h + c, "C'est la valeur de l'extremum ; on demande où il est atteint.")] }); };
  const valeurExt = () => { const a = pk([-3, -2, -1, 1, 2, 3]), h = nz(-5, 5), k = ri(-9, 12), b = -2 * a * h, c = a * h * h + k, mx = a < 0;
    return Qv("Quelle est la valeur " + (mx ? "maximale" : "minimale") + " de " + M("f(x) = " + poly([a, b, c])) + " ?", k, "Sommet en " + M("x = -\\frac{b}{2a} = " + h) + " ; " + M("f(" + h + ") = " + k) + ". C'est un " + (mx ? "maximum" : "minimum") + " car " + M("a " + (mx ? "< 0" : "> 0")) + ".",
      { ctx: "valeur-ext", guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GS("Valeur " + (mx ? "maximale" : "minimale") + " ?", k, M("f(" + h + ") = " + k) + ".")], traps: [TR(h, "C'est l'abscisse du sommet ; on demande la valeur f(" + h + ")."), TR(c, "C'est f(0), pas l'extremum.")] }); };
  const hauteurMax = () => { const v = pk([10, 20, 30, 40, 15, 25]) /* 15.12 : 15 et 25 m/s (instant 1,5 s, hauteur 11,25 m) */, h0 = pk([0, 1, 2, 5]), tm = v / 10, H = h0 + v * tm - 5 * tm * tm;
    return Qv("On lance une balle vers le haut. Sa hauteur (en m) après " + M("t") + " secondes est " + M("h(t) = -5t^2 + " + v + "t" + (h0 ? " + " + h0 : "")) + ". Quelle hauteur maximale atteint-elle (en m) ?", H,
      "Sommet en " + M("t = -\\frac{" + v + "}{2 \\cdot (-5)} = " + nb(tm)) + " s ; " + M("h(" + nb(tm) + ") = " + nb(H)) + " m.", { ctx: "hauteur-max", guide: [GS("Instant du maximum (en s) ?", tm, M("t = " + nb(tm)) + "."), GS("Hauteur maximale (en m) ?", H, M(nb(H)) + ".")], traps: [TR(tm, "C'est l'instant du maximum, pas la hauteur.")] }); };
  const produitSomme = () => { const S = R.rand() < 0.4 ? 2 * ri(6, 30) + 1 : 2 * ri(6, 30); /* 15.12 : somme impaire 2 fois sur 5 (produit 56,25) */
    return Qv("Deux nombres ont pour somme " + M(S) + ". Quel est le plus grand produit possible de ces deux nombres ?", (S / 2) ** 2, "Si l'un vaut " + M("x") + ", l'autre vaut " + M(S + " - x") + " : " + M("P(x) = x(" + S + " - x) = -x^2 + " + S + "x") + ", maximal au sommet " + M("x = " + nb(S / 2)) + " : " + M("P = " + nb(S / 2) + " \\cdot " + nb(S / 2) + " = " + nb((S / 2) ** 2)) + ".",
      { ctx: "produit-somme", guide: [{ ask: "Produit " + M("P(x)") + " si l'un des nombres vaut " + M("x") + " :", spec: { kind: "expr", expr: "x*(" + S + "-x)" }, sol: M("x(" + S + " - x)") + "." }, GS("Valeur de " + M("x") + " au sommet ?", S / 2, M(nb(S / 2)) + "."), GS("Produit maximal ?", (S / 2) ** 2, M(nb((S / 2) ** 2)) + ".")], traps: [TR(S / 2, "C'est la valeur de chaque nombre, pas le produit.")] }); };
  const rectMur = () => { const L = R.rand() < 0.4 ? 4 * ri(6, 30) + 2 : 4 * ri(6, 30), x = L / 4, A = x * (L - 2 * x); /* 15.12 : largeur 13,5 m 2 fois sur 5 */
    return Qv("On veut clôturer un enclos rectangulaire le long d'un mur (pas de clôture côté mur) avec " + M(L) + " m de grillage. On note " + M("x") + " la largeur (les deux côtés perpendiculaires au mur). Quelle largeur " + M("x") + " (en m) donne l'aire maximale ?", x,
      "Côté parallèle au mur : " + M(L + " - 2x") + " ; aire " + M("A(x) = x(" + L + " - 2x) = -2x^2 + " + L + "x") + ", maximale en " + M("x = -\\frac{" + L + "}{2 \\cdot (-2)} = " + nb(x)) + " m (aire " + M(nb(A)) + " m²).", { ctx: "rect-mur",
        guide: [{ ask: "Aire " + M("A(x)") + " :", spec: { kind: "expr", expr: "x*(" + L + "-2x)" }, sol: M("x(" + L + " - 2x)") + "." }, GS("Largeur optimale (en m) ?", x, M(nb(x)) + ".")], traps: [TR(L / 4 * 2, "Avec un mur, l'autre côté vaut " + L + " − 2x : la largeur optimale est le quart du grillage."), TR(A, "C'est l'aire maximale ; on demande la largeur.")] }); };
  const canonParam = () => { for (let t = 0; t < 20; t++) { const a = pk([-3, -2, -1]), h = nz(-4, 4), k = ri(-6, 12), b = -2 * a * h, c = a * h * h + k;
      return QP("La fonction " + M("f(x) = " + (a === -1 ? "-" : a) + "x^2 + bx + c") + " atteint son maximum " + M(k) + " en " + M("x = " + h) + ". Trouve " + M("b") + " et " + M("c") + ". Réponds « b ; c ».", [b, c],
        M("f(x) = " + (a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + sg(k) + " = " + poly([a, b, c])) + " : " + M("b = " + b) + ", " + M("c = " + c) + ".", { ctx: "canon-param",
          guide: [GS(M("b") + " (avec " + M("-\\frac{b}{2a} = " + h) + ") ?", b, M("b = -2a \\cdot " + par(h) + " = " + b) + "."), { ask: "Réponse « b ; c » ?", spec: { kind: "pair", values: [b, c] }, sol: M(b + " ; " + c) + "." }],
          traps: [{ spec: { kind: "pair", values: [-b, c] }, m: M("-\\frac{b}{2a} = " + h) + " avec " + M("a = " + a) + " : " + M("b = " + b) + "." }] }); } return null; };
  const valeurFrac = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, 3, -1, -2, -3]), b = nz(-7, 7), c = ri(-6, 6); if (b % (2 * a) === 0) continue; const h = -b / (2 * a), k = c - (b * b) / (4 * a), mx = a < 0;
      return Qv("Quelle est la valeur " + (mx ? "maximale" : "minimale") + " de " + M("f(x) = " + poly([a, b, c])) + " ? (fraction acceptée)", k,
        "Sommet en " + M("x = -\\frac{" + b + "}{" + 2 * a + "} = " + rT(h)) + " ; " + M("f\\left(" + rT(h) + "\\right) = " + rT(k)) + " (ou " + M("k = -\\frac{\\Delta}{4a} = " + rT(k)) + ").", { ctx: "valeur-frac",
          guide: [GS("Abscisse du sommet ?", h, M(rT(h)) + "."), GS("Extremum ?", k, M(rT(k)) + ".")], traps: [TR(h, "C'est l'abscisse du sommet ; on demande la valeur.")] }); } return null; };
  /* 13.12 soir (/contenu, règle « N1 = automatisme ») : optim au N1 = valeur de l'extremum quand son abscisse est donnée, max ou min selon a ;
     les anciens N1 (sommet puis valeur ; modéliser) passent au N2. */
  const extCanon = () => { for (let t = 0; t < 30; t++) { const a = pk([-3, -2, -1, 1, 2, 3]), h = nz(-4, 4), c = ri(-9, 9), b = -2 * a * h, v = a * h * h + b * h + c, mx = a < 0; if ([a, b, c, h].includes(v)) continue;
    return Qv("La fonction " + M("f(x) = " + poly([a, b, c])) + " atteint son " + (mx ? "maximum" : "minimum") + " en " + M("x = " + h) + ". Quelle est la valeur de ce " + (mx ? "maximum" : "minimum") + " ?", v,
      "On calcule l'image de l'abscisse du sommet : " + M("f(" + h + ") = " + v) + ".",
      { ctx: "valeur-sommet", traps: [TR(h, "C'est l'abscisse du sommet ; la valeur de l'extremum est " + M("f(" + h + ")") + "."), TR(c, "C'est " + M("f(0)") + " : remplace x par " + h + ".")] }); } return null; };
  const maxOuMin = () => { const a = nz(-4, 4), b = nz(-8, 8), c = ri(-9, 9), mx = a < 0;
    return Object.assign(Qv("La fonction " + M("f(x) = " + poly([a, b, c])) + " admet-elle un maximum ou un minimum ?<br>(1) un maximum<br>(2) un minimum<br>Écris son numéro.", mx ? 1 : 2,
      M("a = " + a + (mx ? " < 0" : " > 0")) + " : la parabole est tournée vers le " + (mx ? "bas, elle a un maximum" : "haut, elle a un minimum") + ".",
      { ctx: "max-ou-min", traps: [TR(mx ? 2 : 1, "C'est le signe de " + M("a") + " (coefficient de " + M("x^2") + ") qui décide.")] }), { choix: 2, shownOk: true }); };
  add("optim", 1, [abscisse, extCanon, maxOuMin]); /* 13.12 soir : valeur-ext, hauteur-max, produit-somme → N2 */
  add("optim", 2, O("optim", 2, "vertical", "cout", "recette", "benefice", "jet").concat([rectMur, valeurExt, hauteurMax, produitSomme]));
  add("optim", 3, O("optim", 3, "rect", "nombres", "verger", "prix").concat([canonParam, valeurFrac]));
  T12.optim = [["Où l'extremum est atteint (abscisse du sommet)", ["abscisse", "cout", "recette", "benefice", "canon-param"]], ["Valeur de l'extremum", ["valeur-sommet", "max-ou-min", "valeur-ext", "hauteur-max", "vertical", "jet", "valeur-frac"]], ["Modéliser puis optimiser", ["produit-somme", "rect-mur", "rect", "nombres", "verger", "prix"]]];
  C12L.optim = ["Abscisse du sommet, valeur en l'abscisse du sommet, maximum ou minimum", "Hauteur, coût, recette, bénéfice, jet, enclos contre un mur, valeur de l'extremum, produit maximal", "Enclos, produit minimal, rendement, prix, paramètres, extremum fractionnaire"];

  /* =================== bicarre =================== */
  const unXneg = () => { for (let t = 0; t < 20; t++) { const p = ri(2, 7), n = ri(1, 9); if (p * p === n) continue;
      return QSet("Résous : " + M(poly([1, 0, -(p * p - n), 0, -p * p * n]) + " = 0") + ".", [p, -p],
        "On pose " + M("X = x^2") + " : " + M("X^2" + sg(-(p * p - n)) + "X - " + p * p * n + " = (X - " + p * p + ")(X + " + n + ") = 0") + ". " + M("X = " + p * p) + " donne " + M("x = \\pm " + p) + " ; " + M("X = -" + n) + " est impossible (un carré n'est pas négatif). " + setT([p, -p]) + ".",
        { ctx: "un-x-negatif", guide: [GSet("Valeurs de " + M("X = x^2") + " ?", [p * p, -n], M("X = " + p * p + " \\text{ ou } X = -" + n) + "."), GSet("Solutions en " + M("x") + " ?", [p, -p], setT([p, -p]) + ".")], traps: [TSet([p * p, -n], "Ce sont les valeurs de X = x² : il faut revenir à x."), TSet([p, -p, Math.sqrt(n), -Math.sqrt(n)], M("x^2 = -" + n) + " n'a pas de solution réelle.")] }); } return null; };
  const evidenceBicarre = () => { for (let t = 0; t < 20; t++) { const p = ri(1, 3), q = ri(p + 1, 5); const cs = [1, 0, -(p * p + q * q), 0, p * p * q * q, 0];
      return QSet("Résous : " + M(poly(cs) + " = 0") + ".", [0, p, -p, q, -q], "Mise en évidence de " + M("x") + " : " + M("x(" + poly([1, 0, -(p * p + q * q), 0, p * p * q * q]) + ") = 0") + " ; bicarrée : " + M("X = x^2") + ", " + M("(X - " + p * p + ")(X - " + q * q + ") = 0") + ". " + setT([0, p, -p, q, -q]) + ".",
        { ctx: "evidence-bicarre", guide: [GSet("Valeurs de " + M("X = x^2") + " dans la parenthèse ?", [p * p, q * q], M("X = " + p * p + " \\text{ ou } " + q * q) + "."), GSet("Toutes les solutions ?", [0, p, -p, q, -q], setT([0, p, -p, q, -q]) + ".")], traps: [TSet([p, -p, q, -q], "Le facteur " + M("x") + " donne aussi la solution 0.")] }); } return null; };
  add("bicarre", 1, O("bicarre", 1, "evidence", "quatre", "puissance4").concat([unXneg]));
  add("bicarre", 2, O("bicarre", 2, "produit", "aucune", "un-negatif", "carre"));
  add("bicarre", 3, O("bicarre", 3, "erreur", "fractions", "racines", "substitution").concat([evidenceBicarre, PLN(bicRect, "exprimer l'autre côté avec l'aire, puis Pythagore : une équation bicarrée", "diviser l'aire par la diagonale", "prendre la racine carrée de l'aire"),
    PLN(bicParam, "remplacer " + M("x") + " par la solution connue pour trouver " + M("c") + ", puis poser " + M("X = x^2"), "diviser l'équation par " + M("x^2"), "remplacer " + M("x^2") + " par la solution connue")])); /* 18.12 : vrais N3 */
  T12.bicarre = [["x⁴ = k, mise en évidence", ["puissance4", "evidence", "un-negatif", "evidence-bicarre"]], ["Changement de variable X = x²", ["quatre", "carre", "fractions", "racines", "substitution", "bic-rectangle", "bic-param"]], ["Écarter les X négatifs", ["un-x-negatif", "produit", "aucune", "erreur"]]];
  C12L.bicarre = ["x⁴ = k, mise en évidence, X = x², X < 0", "Produit, aucune solution, x⁴ − 16, carré parfait", "Erreur, fractions, racines, substitution, x⁵"];

  /* =================== f2formes =================== */
  const factZeros = () => { const a = pk([-3, -2, 2, 3, -1]), p = nz(-6, 6), q = nz(-6, 6); if (p === q) return null;
    return QSet("Quels sont les zéros de " + M("f(x) = " + (a === -1 ? "-" : a) + "(" + xm(p) + ")(" + xm(q) + ")") + " ?", [p, q], "Forme factorisée : " + M("f(x) = 0 \\iff x = " + p + " \\text{ ou } x = " + q) + ". " + setT([p, q]) + ".",
      { ctx: "fact-zeros", noask: true, guide: [GSet("Zéros ?", [p, q], setT([p, q]) + ".")], traps: [TSet([-p, -q], "Le facteur " + M(xm(p)) + " s'annule en " + p + ", pas en " + -p + ".")] }); };
  const canonImage = () => { for (let t = 0; t < 20; t++) { const a = pk([-3, -2, 2, 3]), h = nz(-5, 5), k = ri(-8, 8), d = ri(1, 4), y = a * d * d + k;
      return QSet("Résous " + M((a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + sg(k) + " = " + y) + " (sans développer).", [h - d, h + d],
        M("(" + xm(h) + ")^2 = \\frac{" + y + sg(-k) + "}{" + a + "} = " + d * d) + ", donc " + M(xm(h) + " = \\pm " + d) + ". " + setT([h - d, h + d]) + ".",
        { ctx: "canon-image", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(d * d) + "."), GSet("Solutions ?", [h - d, h + d], setT([h - d, h + d]) + ".")], traps: [TSet([h + d], "Un carré égal à " + d * d + " : deux possibilités, " + M("\\pm " + d) + "."), TSet([-h - d, -h + d], M("x - " + par(h) + " = \\pm " + d) + " : on ajoute " + h + ".")] }); } return null; };
  const canonFrac = () => { for (let t = 0; t < 20; t++) { const b = pk([1, 3, 5, -1, -3, -5, 7]), c = ri(-6, 6), k = c - (b * b) / 4;
      return Qv("On écrit " + M(poly([1, b, c])) + " sous la forme " + M("(x - h)^2 + k") + ". Que vaut " + M("k") + " ? (fraction acceptée)", k,
        M(poly([1, b, c]) + " = \\left(x " + (b < 0 ? "-" : "+") + " \\frac{" + Math.abs(b) + "}{2}\\right)^2 - \\frac{" + b * b + "}{4}" + sg(c) + " = \\left(x " + (b < 0 ? "-" : "+") + " \\frac{" + Math.abs(b) + "}{2}\\right)^2 " + (k < 0 ? "- " + rT(-k) : "+ " + rT(k))) + ", donc " + M("k = " + rT(k)) + ".",
        { ctx: "canon-frac", guide: [GS(M("h") + " = ?", -b / 2, M("h = " + rT(-b / 2)) + "."), GS(M("k") + " = ?", k, M("k = " + rT(k)) + ".")], traps: [TR(c + (b * b) / 4, "En complétant le carré, on SOUSTRAIT " + M("\\left(\\frac{" + Math.abs(b) + "}{2}\\right)^2") + "."), TR(c, "c n'est pas k : il faut compléter le carré.")] }); } return null; };
  const canonOrd = () => { const a = pk([-3, -2, 2, 3, -1]), h = nz(-5, 5), k = nz(-8, 8), v = a * h * h + k;
    return Qv("Quelle est l'ordonnée à l'origine de la parabole " + M("f(x) = " + (a === -1 ? "-" : a) + "(" + xm(h) + ")^2" + sg(k)) + " ?", v, M("f(0) = " + a + " \\cdot " + par(-h) + "^2" + sg(k) + " = " + v) + ".",
      { ctx: "canon-ordonnee", guide: [GS(M("f(0)") + " = ?", v, M(v) + ".")], traps: [TR(k, "C'est l'ordonnée du sommet ; l'ordonnée à l'origine est f(0)."), TR(a * h + k, "Le carré porte sur " + M(par(-h)) + " : " + M(par(-h) + "^2 = " + h * h) + ".")] }); };
  add("f2formes", 1, O("f2formes", 1, "canon-dev", "lire-k").concat([factZeros, canonOrd]));
  add("f2formes", 2, O("f2formes", 2, "dev-k-a", "fact-k", "fact-sommet").concat([canonImage]));
  add("f2formes", 3, O("f2formes", 3, "canon-couple", "canon-zeros", "fact-dev").concat([canonFrac, PLN(canonZerosF0, "écrire la forme factorisée, trouver " + M("a") + " avec " + M("f(0)") + ", puis le sommet (milieu des zéros)", "prendre " + M("a = 1") + " et le milieu des zéros", "prendre l'ordonnée à l'origine comme ordonnée du sommet"),
    PLN(sommetCoefs, "écrire la forme canonique avec le sommet, puis la développer", "remplacer " + M("x") + " par l'abscisse du sommet seulement", "prendre " + M("b = h") + " et " + M("c = k"))])); /* 18.12 : vrais N3 */
  T12.f2formes = [["Exploiter la forme canonique (développer, f(0), résoudre)", ["canon-dev", "canon-ordonnee", "canon-image", "canon-zeros"]], ["Compléter le carré (développée → canonique)", ["lire-k", "dev-k-a", "canon-couple", "canon-frac", "sommet-coefs"]], ["Forme factorisée (zéros, sommet, développer)", ["fact-zeros", "fact-k", "fact-sommet", "fact-dev", "canon-zeros-f0"]]];
  C12L.f2formes = ["Développer, lire k, f(0), zéros de la forme factorisée", "Compléter le carré avec a, factorisée → canonique, sommet, résoudre", "Couple (h ; k), zéros, développer, k fractionnaire"];

  /* =================== f2trois : parabole par trois points =================== */
  const troisB = () => { for (let t = 0; t < 20; t++) { const a = nz(-3, 3), b = nz(-5, 5), c = ri(-6, 6), ys = [-1, 0, 1].map((x) => a * x * x + b * x + c);
      return Qv("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + M("(-1 \\,;\\, " + ys[0] + ")") + ", " + M("(0 \\,;\\, " + ys[1] + ")") + " et " + M("(1 \\,;\\, " + ys[2] + ")") + ". Que vaut " + M("b") + " ?", b,
        M("f(1) - f(-1) = (a + b + c) - (a - b + c) = 2b") + " : " + M("2b = " + ys[2] + " - " + par(ys[0]) + " = " + 2 * b) + ", " + M("b = " + b) + ".", { ctx: "b-0-1",
          guide: [GS(M("f(1) - f(-1)") + " = ?", 2 * b, M(ys[2] + " - " + par(ys[0]) + " = " + 2 * b) + "."), GS(M("b") + " = ?", b, M(b) + ".")], traps: [TR(2 * b, M("f(1) - f(-1) = 2b") + " : divise par 2."), TR(a, "C'est a.")] }); } return null; };
  const chiffreAffaires = () => { const a = pk([-2, -1, 1, 2]) * 5, b = ri(4, 12) * 5, c = ri(20, 80) * 5, ys = [0, 1, 2].map((x) => a * x * x + b * x + c), x4 = 4, v = a * 16 + b * 4 + c;
    return Qv("Le nombre d'abonnés d'un club suit une évolution du 2e degré : " + M(ys[0]) + " la 1re année (" + M("x = 0") + "), " + M(ys[1]) + " la 2e (" + M("x = 1") + "), " + M(ys[2]) + " la 3e (" + M("x = 2") + "). Si l'évolution continue, combien d'abonnés y aura-t-il en " + M("x = " + x4) + " ?", v,
      M("c = " + c) + " ; " + M("a + b = " + (a + b)) + " et " + M("4a + 2b = " + (4 * a + 2 * b)) + " : " + M("a = " + a + ", b = " + b) + ". " + M("f(" + x4 + ") = " + a + " \\cdot 16 + " + b + " \\cdot 4 + " + c + " = " + v) + ".",
      { ctx: "abonnes", guide: [GS(M("c") + " = ?", c, M("c = f(0) = " + c) + "."), GS(M("a") + " = ?", a, M("a = " + a) + "."), GS(M("f(" + x4 + ")") + " = ?", v, M(v) + ".")], traps: [TR(ys[2] + 2 * (ys[2] - ys[1]), "L'évolution n'est pas linéaire : les écarts changent d'une année à l'autre.")] }); };
  const troisC = () => { for (let t = 0; t < 20; t++) { const a = nz(-3, 3), b = nz(-5, 5), c = nz(-6, 6), X = pk([[1, 2, 3], [-2, -1, 1], [1, 3, 4]]), ys = X.map((x) => a * x * x + b * x + c);
      return Qv("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + X.map((x, i) => M("(" + x + " \\,;\\, " + ys[i] + ")")).join(", ") + ". Que vaut " + M("c") + " (son ordonnée à l'origine) ?", c,
        "Système " + M("\\begin{cases} " + X.map((x, i) => (x * x === 1 ? "" : x * x) + "a " + (x < 0 ? "- " + (x === -1 ? "" : -x) : "+ " + (x === 1 ? "" : x)) + "b + c = " + ys[i]).join(" \\\\ ") + " \\end{cases}") + " : " + M("a = " + a + ", b = " + b + ", c = " + c) + ".",
        { ctx: "c-sans-0", guide: [GS(M("a") + " = ?", a, M(a) + "."), GS(M("b") + " = ?", b, M(b) + "."), GS(M("c") + " = ?", c, M(c) + ".")], traps: [TR(ys[0], "Aucun des points n'a pour abscisse 0 : il faut résoudre le système.")] }); } return null; };
  /* 13.12 soir (/contenu, règle « N1 = automatisme ») : f2trois au N1 = traduire UN point en équation, vérifier qu'une parabole
     passe par un point ; résoudre le système des trois points (deux ou trois étapes) passe au N2. */
  const qcm4 = (q, opts, sol, ctx) => { const o = opts.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const k = o.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + o.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, sol, { ctx, traps: o.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) }), { choix: o.length, shownOk: true }); };
  const pointEquation = () => { const x = pk([-3, -2, 2, 3, 4]), y = nz(-9, 15), X2 = x * x;
    return qcm4("La parabole " + M("y = ax^2 + bx + c") + " passe par le point " + M("(" + x + " \\,;\\, " + y + ")") + ". Quelle équation obtient-on ?",
      [[M(X2 + "a " + (x < 0 ? "- " + -x : "+ " + x) + "b + c = " + y), true], [M(y + "a " + (x < 0 ? "- " + -x : "+ " + x) + "b + c = " + x), false, "On remplace x par " + x + " et y par " + y + ", pas l'inverse."], [M(2 * x + "a " + (x < 0 ? "- " + -x : "+ " + x) + "b + c = " + y), false, M("x^2 = " + X2) + ", pas " + 2 * x + "."], [M(X2 + "a " + (x < 0 ? "+ " + -x : "- " + x) + "b + c = " + y), false, "Attention au signe : " + M("b \\cdot " + par(x)) + "."]],
      "On remplace " + M("x") + " par " + M(x) + " et " + M("y") + " par " + M(y) + " : " + M(X2 + "a " + (x < 0 ? "- " + -x : "+ " + x) + "b + c = " + y) + ".", "point-equation"); };
  const passePar = () => { const a = pk([1, -1, 2, -2]), b = ri(-5, 5), c = ri(-6, 6), x = nz(-3, 3), v = a * x * x + b * x + c, ok = pk([true, false]), y = ok ? v : v + pk([1, -1, 2, -2]);
    return qcm4("La parabole " + M("y = " + poly([a, b, c])) + " passe-t-elle par le point " + M("(" + x + " \\,;\\, " + y + ")") + " ?", [["oui", ok, "Calcule l'image de " + x + " et compare-la à " + y + "."], ["non", !ok, "Calcule l'image de " + x + " et compare-la à " + y + "."]],
      "Image de " + M(x) + " : " + M(v + (ok ? " = " : " \\ne ") + y) + " : " + (ok ? "oui." : "non."), "passe-par"); };
  const pointAxe = () => { const c = nz(-9, 9);
    return qcm4("La parabole " + M("y = ax^2 + bx + c") + " coupe l'axe des " + M("y") + " au point " + M("(0 \\,;\\, " + c + ")") + ". Qu'en déduit-on ?",
      [[M("c = " + c), true], [M("a + b + c = " + c), false, "Pour " + M("x = 0") + ", les termes en a et b s'annulent."], [M("a = " + c), false, "Remplace x par 0 : il ne reste que c."], [M("b = " + c), false, "Remplace x par 0 : il ne reste que c."]],
      "Pour " + M("x = 0") + " : " + M("y = a \\cdot 0 + b \\cdot 0 + c = c") + ", donc " + M("c = " + c) + ".", "point-axe"); };
  add("f2trois", 1, [pointEquation, passePar, pointAxe]); /* 13.12 soir : a-0-1, expr-0-1, f2-0-1, b-0-1 (système des trois points) → N2 */
  add("f2trois", 2, O("f2trois", 2, "b-0-2", "expr-0-2", "balle").concat([chiffreAffaires], O("f2trois", 1, "a-0-1", "expr-0-1", "f2-0-1"), [troisB]));
  add("f2trois", 3, O("f2trois", 3, "expr-sans-0", "v27-f2-val", "sommet-3pts").concat([troisC]));
  T12.f2trois = [["Traduire un point, vérifier un point, point sur l'axe des y", ["point-equation", "passe-par", "point-axe"]], ["Calculer un coefficient (système)", ["a-0-1", "b-0-1", "b-0-2", "c-sans-0"]], ["Expression complète", ["expr-0-1", "expr-0-2", "expr-sans-0"]], ["Utiliser l'expression trouvée (image, sommet, modèle)", ["f2-0-1", "balle", "abonnes", "v27-f2-val", "sommet-3pts"]]];
  C12L.f2trois = ["Un point → une équation, vérifier un point, c lu sur l'axe des y", "Abscisses 0, 1, 2 : b, expression, balle, abonnés ; abscisses 0, 1, −1 : a, b, expression, image", "Sans abscisse 0 : c, expression, image, sommet"];

  /* =================== interpar : paraboles et hyperboles =================== */
  const pointSym = () => { const k = ri(2, 6), c = ri(-6, 6), d = 2 * k * k; // x² + c = −x² + c + 2k²
    return QP("Les paraboles " + M("f(x) = x^2" + sg(c)) + " et " + M("g(x) = -x^2" + sg(c + d)) + " se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».", [k, k * k + c],
      M("x^2" + sg(c) + " = -x^2" + sg(c + d) + " \\iff 2x^2 = " + d + " \\iff x = \\pm " + k) + " ; " + M("f(" + k + ") = " + (k * k + c)) + ".", { ctx: "point-sym",
        guide: [GS("Abscisse positive ?", k, M("x^2 = " + k * k) + ", " + M("x = " + k) + "."), GS("Ordonnée ?", k * k + c, M("f(" + k + ") = " + (k * k + c)) + ".")], traps: [{ spec: { kind: "pair", values: [k, -(k * k) + c + d + 2 * k * k] }, m: "Calcule l'ordonnée avec f ou g : les deux donnent " + (k * k + c) + "." }] }); };
  const hyperbolePoint = () => { for (let t = 0; t < 30; t++) { const p = ri(1, 5), q = -ri(1, 5); if (p === -q) continue; const k = p * q, m = -(p + q);
      return QP("Les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + poly([1, m])) + " se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».", [p, p + m],
        M("\\frac{" + -k + "}{x} = " + poly([1, m])) + " ; on multiplie par " + M("x \\neq 0") + " : " + M(poly([1, m, k]) + " = 0") + ", " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + ". Abscisse positive " + M(p) + ", ordonnée " + M("g(" + p + ") = " + (p + m)) + ".", { ctx: "hyperbole-point",
          guide: [GX("Équation du 2e degré obtenue (membre de gauche, = 0)", pE([1, m, k]), M(poly([1, m, k]) + " = 0") + "."), GS("Abscisse positive ?", p, M(p) + "."), GS("Ordonnée ?", p + m, M(-k + " : " + p + " = " + (p + m)) + ".")], traps: [{ spec: { kind: "pair", values: [p, -(p + m)] }, m: "Calcule l'ordonnée avec f ou g." }] }); } return null; };
  const parabolesFrac = () => { for (let t = 0; t < 40; t++) { const q = pk([2, 3]), p = nz(-5, 5), r = nz(-4, 4); if (g2(p, q) !== 1) continue; const D = mul([q, -p], [1, -r]), b2 = nz(-4, 4), c2 = ri(-5, 5), f = [D[0] + 1, D[1] + b2, D[2] + c2];
      return QSet("Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + poly(f)) + " et " + M("g(x) = " + poly([1, b2, c2])) + " (valeurs exactes).", [p / q, r],
        M("f(x) - g(x) = " + poly(D) + " = 0") + " : " + setT([p / q, r]) + ".", { ctx: "paraboles-frac", noask: true,
          guide: [GX(M("f(x) - g(x)") + " réduit", pE(D), M(poly(D)) + "."), GSet("Abscisses ?", [p / q, r], setT([p / q, r]) + ".")], traps: [TSet([-p / q, -r], "Attention aux signes dans la formule de Viète.")] }); } return null; };
  const hyperboleParam = () => { const c = pk([1, 4, 9]), s = Math.sqrt(c), K = 2 * s;
    return Qv("Pour quelle valeur positive de " + M("k") + " la droite " + M("y = -x + k") + " est-elle tangente à l'hyperbole " + M("y = \\frac{" + c + "}{x}") + " (un seul point commun) ?", K,
      M("\\frac{" + c + "}{x} = -x + k \\iff x^2 - kx + " + c + " = 0") + " ; un seul point commun si " + M("\\Delta = k^2 - " + 4 * c + " = 0") + ", " + M("k = " + K) + " (point de contact " + M("(" + s + " \\,;\\, " + s + ")") + ").",
      { ctx: "hyperbole-param", guide: [{ ask: "Discriminant de " + M("x^2 - kx + " + c + " = 0") + " en fonction de " + M("k") + " :", spec: { kind: "expr", expr: "k^2-" + 4 * c }, sol: M("k^2 - " + 4 * c) + "." }, GS(M("k") + " > 0 = ?", K, M("k^2 = " + 4 * c) + ", " + M("k = " + K) + ".")], traps: [TR(c, "Le discriminant doit être nul : " + M("k^2 = " + 4 * c) + "."), TR(4 * c, "C'est \\(k^2\\), pas \\(k\\).")] }); };
  add("interpar", 1, O("interpar", 1, "symetriques").concat(O("interpar", 2, "meme-a"), [quelleEquation])); /* 13.12 soir (N1 = automatisme) : point-sym, hyperbole-droite → N2 */ /* 13.12 (/contenu, audit 1re) : meme-a (degré 1) N2 → N1 ; opposees, coef2 (ramener à 0 puis trinôme) N1 → N2 ; hyperbolePoint (trois étapes) N2 → N3 */
  add("interpar", 2, O("interpar", 2, "hyperbole").concat([parabolesFrac], O("interpar", 1, "opposees", "coef2"), [pointSym], O("interpar", 2, "hyperbole-droite")));
  /* 13.12 (/contenu, audit 1re, vrais N3) : droite et hyperbole, un point donné, trouver l'autre. */
  const hypAutre = () => { for (let t = 0; t < 30; t++) { const k = pk([6, 8, 12, 18, 20, 24]), x1 = pk([1, 2, 3, 4, 6].filter((d) => k % d === 0)), b = R.nz(-4, 4), y1 = k / x1, a = (y1 - b) / x1;
      if (!Number.isInteger(a) || a === 0) continue; const D = b * b + 4 * a * k, sq = Math.sqrt(D); if (!Number.isInteger(sq)) continue; const xs = [(-b - sq) / (2 * a), (-b + sq) / (2 * a)], x2 = xs.find((u) => Math.abs(u - x1) > 1e-9); if (x2 === undefined || !Number.isInteger(x2)) continue;
      return Qv("La droite " + M("y = ax " + (b < 0 ? "- " + -b : "+ " + b)) + " coupe l'hyperbole " + M("y = \\frac{" + k + "}{x}") + " au point d'abscisse " + M(x1) + ". Quelle est l'abscisse de l'autre point d'intersection ?", x2,
        "Point de l'hyperbole : " + M("(" + x1 + " \\,;\\, " + y1 + ")") + ". Sur la droite : " + M(y1 + " = " + x1 + "a" + sg(b)) + ", " + M("a = " + a) + ". " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x" + sg(b) + " = \\frac{" + k + "}{x}") + " : " + M((a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + sg(b) + "x - " + k + " = 0") + ", solutions " + M(x1) + " et " + M(x2) + ".",
        { ctx: "hyperbole-autre", guide: [GS("Plan : trouver " + M("a") + " avec le point connu, puis résoudre l'équation d'intersection. " + M("a") + " = ?", a, M("a = " + a) + "."), GS("Autre abscisse ?", x2, M(x2) + ".")],
          traps: [TR(-x1, "Résous l'équation : l'autre point n'est pas le symétrique."), TR(x1, "C'est le point donné ; on demande l'autre.")] }); } return null; };
  add("interpar", 3, O("interpar", 3, "canon-symetrie", "delta-paraboles", "point-paraboles").concat([hyperboleParam, hyperbolePoint, hypAutre]));
  T12.interpar = [["Deux paraboles : abscisses des points communs", ["quelle-equation", "symetriques", "opposees", "coef2", "paraboles-frac", "canon-symetrie"]], ["Coordonnées d'un point commun", ["point-sym", "meme-a", "point-paraboles", "hyperbole-point"]], ["Hyperbole et droite", ["hyperbole-droite", "hyperbole-autre"]], ["Nombre de points communs, tangence (Δ)", ["hyperbole", "delta-paraboles", "hyperbole-param"]]];
  C12L.interpar = ["Deux paraboles, point commun, hyperbole et droite", "Même a, Δ, abscisses fractionnaires, point commun avec une hyperbole", "Symétrie, Δ, point commun, tangente à une hyperbole"];

  /* =================== ineqfrac : inéquations rationnelles =================== */
  const carreNum = () => { for (let t = 0; t < 30; t++) { const p = nz(-5, 5), q = nz(-5, 5), op = pk(OPS); if (p === -q) continue; const f = (x) => (x - p) ** 2 / (x + q), ivs = signSet(f, [p], [-q], op);
      return QS("Résous " + M("\\frac{(" + xm(p) + ")^2}{" + xm(-q) + "} " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "Le carré est positif, nul seulement en " + M(p) + " ; le signe est celui de " + M(xm(-q)) + " (valeur interdite " + M(-q) + "). " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "carre-num", guide: [GS("Valeur interdite ?", -q, M(-q) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet((x) => 1 / (x + q), [], [-q], op)), m: "Le numérateur s'annule en " + p + " : ce point compte selon le signe (≤, ≥ : inclus ; <, > : exclu)." }] }); } return null; };
  const comparer1 = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), op = pk(OPS); if (a === b) continue; // (x + a)/(x + b) op 1 ⇔ (a − b)/(x + b) op 0
      const f = (x) => (a - b) / (x + b), ivs = signSet(f, [], [-b], op);
      return QS("Résous " + M("\\frac{" + poly([1, a]) + "}{" + poly([1, b]) + "} " + OPT[op] + " 1") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "On compare à 0 : " + M("\\frac{" + poly([1, a]) + "}{" + poly([1, b]) + "} - 1 = \\frac{" + (a - b) + "}{" + poly([1, b]) + "}") + " ; le signe est celui de " + M(a - b) + " divisé par " + M(poly([1, b])) + ". " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "comparer-1", guide: [GS("Numérateur de " + M("\\frac{" + poly([1, a]) + "}{" + poly([1, b]) + "} - 1") + " (nombre) ?", a - b, M(a - b) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet((x) => (b - a) / (x + b), [], [-b], op)), m: "Numérateur : " + M("(" + poly([1, a]) + ") - (" + poly([1, b]) + ") = " + (a - b)) + " ; attention au signe." }] }); } return null; };
  const quotFrac = () => { for (let t = 0; t < 30; t++) { const p = pk([2, 3, 4]), q = nz(-7, 7), r = nz(-5, 5), op = pk(OPS); if (g2(p, q) !== 1 || Math.abs(q / p - r) < 1e-9) continue; // (px − q)/(r − x)
      const f = (x) => (p * x - q) / (r - x), ivs = signSet(f, [q / p], [r], op);
      return QS("Résous " + M("\\frac{" + poly([p, -q]) + "}{" + r + " - x} " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "Zéro du numérateur " + M(rT(q / p)) + ", valeur interdite " + M(r) + " ; attention, " + M(r + " - x") + " est positif À GAUCHE de " + M(r) + ". " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "quot-frac", guide: [GS("Zéro du numérateur ?", q / p, M(rT(q / p)) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet((x) => (p * x - q) / (x - r), [q / p], [r], op)), m: M(r + " - x") + " est négatif pour x > " + r + " : son signe est l'inverse de celui de x − " + r + "." }] }); } return null; };
  const trinomeQuot = () => { for (let t = 0; t < 30; t++) { const p = nz(-4, 4), q = nz(-4, 4), s = ri(1, 4), op = pk(OPS); if (p === q || [p, q].some((z) => Math.abs(z) === s)) continue;
      const f = (x) => ((x - p) * (x - q)) / (x * x - s * s), ivs = signSet(f, [p, q], [-s, s], op);
      return QS("Résous " + M("\\frac{" + poly([1, -(p + q), p * q]) + "}{x^2 - " + s * s + "} " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "Numérateur " + M("(" + xm(p) + ")(" + xm(q) + ")") + ", dénominateur " + M("(x - " + s + ")(x + " + s + ")") + " (valeurs interdites " + M("\\pm " + s) + "). Tableau de signes à quatre facteurs : " + M("S = " + SolSet.show(ivs)) + ".",
        { ctx: "trinome-quot", guide: [GSet("Zéros du numérateur ?", [p, q], setT([p, q]) + "."), GSet("Valeurs interdites ?", [-s, s], M("\\pm " + s) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet(f, [p, q, -s, s], [], op)), m: "Les valeurs ±" + s + " annulent le dénominateur : toujours exclues." }] }); } return null; };
  add("ineqfrac", 1, O("ineqfrac", 1, "numerateur-constant", "simple").concat([carreNum, comparer1, quotFrac])); /* 13.12 (/contenu, audit 1re) : quotFrac (un tableau de signes) N2 → N1, coef-negatif N1 → N2 */
  add("ineqfrac", 2, O("ineqfrac", 2, "comparer-k", "trois-facteurs", "diff-carres").concat(O("ineqfrac", 1, "coef-negatif")));
  add("ineqfrac", 3, O("ineqfrac", 3, "deux-fractions", "cout-moyen", "x-et-1sur-x").concat([trinomeQuot]));
  T12.ineqfrac = [["Quotient de facteurs du 1er degré (tableau de signes)", ["coef-negatif", "numerateur-constant", "simple", "quot-frac"]], ["Plusieurs facteurs, carré, trinôme", ["carre-num", "trois-facteurs", "diff-carres", "trinome-quot"]], ["Se ramener à 0 (comparer à un nombre, deux fractions)", ["comparer-1", "comparer-k", "deux-fractions", "x-et-1sur-x"]], ["Problème", ["cout-moyen"]]];
  C12L.ineqfrac = ["Quotient simple, numérateur constant, carré, comparer à 1", "Comparer à k, trois facteurs, différence de carrés, (px − q)/(r − x)", "Deux fractions, coût moyen, x < 9/x, trinôme sur x² − k"];

  /* =================== eqirr : équations irrationnelles =================== */
  const parasiteDirect = () => { for (let t = 0; t < 20; t++) { const r = ri(2, 6), s = ri(1, r - 1), c = r * s, k = r - s; // √(x + c)… x² = x + c avec racines r, −s : x² − (r − s)x − rs = 0
      return QSet("Résous : " + M("\\sqrt{" + (k === 1 ? "" : k) + "x + " + c + "} = x") + ".", [r], "On élève au carré : " + M("x^2 = " + (k === 1 ? "" : k) + "x + " + c) + ", " + M("(x - " + r + ")(x + " + s + ") = 0") + ". Vérification : " + M("x = -" + s) + " est rejeté (une racine carrée n'est pas négative). " + setT([r]) + ".",
        { ctx: "parasite-direct", guide: [GSet("Solutions de l'équation élevée au carré ?", [r, -s], setT([r, -s]) + "."), GSet("Solutions après vérification ?", [r], setT([r]) + ".")], traps: [TSet([r, -s], "Vérifie chaque candidat dans l'équation de départ : " + M("\\sqrt{\\ldots} = x") + " impose " + M("x \\ge 0") + ".")] }); } return null; };
  const aucuneSol = () => { const a = ri(1, 9), b = ri(3, 9), c = ri(1, b - 1);
    return QSet("Résous : " + M("\\sqrt{x - " + a + "} + " + b + " = " + c) + ".", [], M("\\sqrt{x - " + a + "} = " + (c - b)) + " : une racine carrée n'est jamais négative, donc aucune solution. " + M("S = \\emptyset") + ".",
      { ctx: "aucune-sol", guide: [GS("Que vaut " + M("\\sqrt{x - " + a + "}") + " après avoir isolé la racine ?", c - b, M(c - b) + " : négatif, impossible.")], traps: [TSet([a + (c - b) ** 2], "En élevant au carré, on obtient " + (a + (c - b) ** 2) + ", mais une racine ne vaut jamais " + (c - b) + ".")] }); };
  const rhsNegatif = () => { for (let t = 0; t < 30; t++) { const m = ri(3, 8), a = ri(1, 4); // √(x² + a) = x − m : x² + a = x² − 2mx + m² → x = (m² − a)/(2m), et x − m < 0
      const x = (m * m - a) / (2 * m); if (x >= m) continue;
      return QSet("Résous : " + M("\\sqrt{x^2 + " + a + "} = x - " + m) + ".", [], "Au carré : " + M("x^2 + " + a + " = x^2 - " + 2 * m + "x + " + m * m) + ", " + M("x = " + rT(x)) + ". Mais alors " + M("x - " + m + " = " + rT(x - m) + " < 0") + " : une racine ne peut pas valoir un nombre négatif. " + M("S = \\emptyset") + ".",
        { ctx: "rhs-negatif", guide: [GS("Candidat obtenu en élevant au carré ?", x, M("x = " + rT(x)) + "."), GS("Valeur de " + M("x - " + m) + " pour ce candidat ?", x - m, M(rT(x - m)) + " : négatif, candidat rejeté.")], traps: [TSet([x], "Vérifie le candidat : " + M("x - " + m) + " doit être positif ou nul.")] }); } return null; };
  add("eqirr", 1, O("eqirr", 1, "coefficient", "simple", "isoler", "negatif")); /* 13.12 (/contenu, audit 1re) : parasiteDirect (au carré, trinôme, vérification) N1 → N2 */
  add("eqirr", 2, O("eqirr", 2, "carres-elimines", "deux-racines", "parasite").concat([aucuneSol, parasiteDirect]));
  /* 13.12 (/contenu, audit 1re, vrais N3) : problème inverse (paramètre d'une équation irrationnelle). */
  const eqirrParam = () => { for (let t = 0; t < 30; t++) { const s = R.int(2, 9), b = R.int(1, 4), r = s - b, a = r * r - s; if (r < 1 || a === 0 || Math.abs(a) > 40) continue;
      return Qv("Pour quelle valeur de " + M("a") + " l'équation " + M("\\sqrt{x + a} = x - " + b) + " a-t-elle " + M("x = " + s) + " pour solution ?", a,
        "On remplace " + M("x") + " par " + M(s) + " : " + M("\\sqrt{" + s + " + a} = " + s + " - " + b + " = " + r) + ". Donc " + M(s + " + a = " + r * r) + " et " + M("a = " + a) + ". (Vérification : " + M("\\sqrt{" + (s + a) + "} = " + r) + ", et " + M(r + " \\ge 0") + ".)",
        { ctx: "param-solution", guide: [GS("Plan : remplacer " + M("x") + " par " + M(s) + ", puis élever au carré. Membre de droite pour " + M("x = " + s) + " ?", r, M(s + " - " + b + " = " + r) + "."), GS(M("a") + " = ?", a, M(r + "^2 - " + s + " = " + a) + ".")],
          traps: [TR(r - s, "On élève au carré : " + s + " + a = " + r + "², pas " + r + "."), TR(r * r + s, "a = " + r + "² − " + s + ".")] }); } return null; };
  add("eqirr", 3, O("eqirr", 3, "erreur", "coeff-parasite", "isoler-parasite", "deux-carres").concat([rhsNegatif, eqirrParam]));
  T12.eqirr = [["Une racine n'est jamais négative", ["negatif", "aucune-sol", "rhs-negatif"]], ["Isoler la racine puis élever au carré", ["simple", "coefficient", "isoler", "carres-elimines", "deux-racines", "deux-carres", "param-solution"]], ["Vérifier : solutions parasites", ["parasite-direct", "parasite", "erreur", "coeff-parasite", "isoler-parasite"]]];
  C12L.eqirr = ["√(…) = nombre, isoler, nombre négatif, √(x + c) = x", "√ = expression, deux racines, solution parasite, aucune solution", "Erreur, parasites, deux racines, membre de droite négatif"];

  globalThis.DEG2_12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => DEG2_12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O2, id, v12) => { if (!O2) return; const d0 = Object.getOwnPropertyDescriptor(O2, id), prev = () => (d0 ? (d0.get ? d0.get.call(O2) : d0.value) : undefined);
    Object.defineProperty(O2, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O2, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre droitesrem euclide exactes geocomb pyth pythfig pythrec simil thales — 8. De Thalès à Pythagore (08.12, chapitres à la demande : build.py)
/* 02.12 (/contenu, 1re Collège « prête pour le test », 2e semestre) : 8. De Thalès à Pythagore (Ma1 ch. 8 ; référentiel
   1.GE.02–04, 1.GE.06c ; épreuves regroupées de 1re : E8.1–E8.3). pyth, pythfig, thales, simil, pythrec, geocomb ne montent
   plus de niveau en 1re (UPC : niveaux 2 et 3 identiques) ; formes réparties par difficulté (1 = automatismes de 1re, 2–3 =
   épreuve), au moins 3 techniques et 4 formes par niveau. Formes nouvelles : échelle qui glisse, point à distance donnée,
   triangle isocèle dans un repère (pyth) ; hauteur d'un pavé (pythfig) ; papillon et périmètre (E8.1), réciproque, équation
   du 2e degré (thales) ; volumes et longueurs, aires et volumes, homothétie dans un repère (simil) ; réciproque : choix,
   sommet de l'angle droit, côtés x, x + 7, x + 8, triangle obtus ou aigu, cathètes par le périmètre (pythrec) ; Euclide et
   hauteur combinés (E8.3) ; cercle inscrit de l'équilatéral, angle d'une hauteur (droitesrem) ; 30°–60°–90°, côté par la
   hauteur, carré inscrit (exactes) ; figure inscrite dans un rectangle (E8.2), cerf-volant, Thalès puis Pythagore,
   apothème, diagonale du trapèze, losange (geocomb). Figures : schémas existants (FIG), sans la longueur cherchée. */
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
  /* 13.12 (/contenu, audit 1re, grille géométrie OBLIGATOIRE : « N3 = pas de figure, l'élève fait un croquis ») : N3S retire la figure des formes de N3 (énoncés déjà complets en texte). */
  const N3S = (fns) => fns.map((g) => () => { const q = g(); if (q) delete q.fig; return q; });
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41]];

  /* =================== pyth =================== */
  const echelleGlisse = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk([[7, 24, 25], [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), k = pk([0.1, 0.2, 0.25, 0.5]), L = c * k, x0 = a * k, h0 = b * k, dh = pk([0.2, 0.3, 0.4, 0.5]); const h1 = h0 - dh; if (h1 <= x0) continue;
      const x1 = Math.sqrt(L * L - h1 * h1), v = Math.round((x1 - x0) * 100) / 100; if (v <= 0.05) continue;
      return Qv("Une échelle de " + M(D(L) + "\\ \\text{m}") + " est appuyée contre un mur vertical, son pied à " + M(D(x0) + "\\ \\text{m}") + " du mur. Le haut de l'échelle glisse de " + M(D(dh) + "\\ \\text{m}") + " vers le bas. De combien le pied de l'échelle s'éloigne-t-il du mur (en m, au centième) ?", v,
        "Avant : hauteur " + M("\\sqrt{" + D(L) + "^2 - " + D(x0) + "^2} = " + D(h0)) + " m. Après : hauteur " + M(D(h1)) + " m, pied à " + M("\\sqrt{" + D(L) + "^2 - " + D(h1) + "^2} \\approx " + D(Math.round(x1 * 100) / 100)) + " m. Écart " + M("\\approx " + D(v)) + " m.",
        { ctx: "echelle-glisse", round: 0.011, fig: FIG.rightTriangle(["pied : " + D(x0) + " m", "mur", D(L) + " m"]), guide: [GS("Hauteur atteinte au départ (en m) ?", h0, M(D(h0)) + "."), GS("Distance du pied au mur après le glissement (en m, au centième) ?", Math.round(x1 * 100) / 100, M(D(Math.round(x1 * 100) / 100)) + ".", 0.011), GS("Écart (en m) ?", v, M(D(v)) + ".", 0.011)],
          traps: [TR(dh, "Le pied ne recule pas d'autant que le haut descend : recalcule avec Pythagore."), TR(Math.round(x1 * 100) / 100, "C'est la nouvelle distance au mur ; on demande de combien elle a augmenté.")] }); } return null; };
  const repereParam = () => { for (let t = 0; t < 30; t++) { const [a, b, c] = pk(TRIPLES.slice(0, 6)), x1 = nz(-4, 4), y1 = nz(-4, 4), sw = R.rand() < 0.5, dx = sw ? b : a, dy = sw ? a : b, y = y1 + dy;
      return Qv("Dans un repère orthonormé, " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + (x1 + dx) + " \\,;\\, y)") + ", avec " + M("y > " + y1) + ". Pour quelle valeur de " + M("y") + " a-t-on " + M("AB = " + c) + " ?", y,
        M("AB^2 = " + dx + "^2 + (y - " + par(y1) + ")^2 = " + c * c) + ", donc " + M("(y - " + par(y1) + ")^2 = " + dy * dy) + ", " + M("y - " + par(y1) + " = " + dy) + " (car " + M("y > " + y1) + ") : " + M("y = " + y) + ".",
        { ctx: "repere-param", guide: [GS("Écart vertical " + M("y - " + par(y1)) + " ?", dy, M("\\sqrt{" + c * c + " - " + dx * dx + "} = " + dy) + "."), GS(M("y") + " = ?", y, M(y) + ".")], traps: [TR(y1 - dy, "On cherche " + M("y > " + y1) + "."), TR(dy, "C'est l'écart vertical ; ajoute " + y1 + ".")] }); } return null; };
  const repereIsocele = () => { for (let t = 0; t < 30; t++) { const ax = nz(-5, 5), ay = nz(-5, 5), dx = ri(1, 5), dy = ri(1, 5); if (dx === dy) continue; const n = dx * dx + dy * dy;
      return Qv("Dans un repère orthonormé (unité : 1 cm), " + M("A(" + ax + " \\,;\\, " + ay + ")") + ", " + M("B(" + (ax + dx) + " \\,;\\, " + (ay + dy) + ")") + " et " + M("C(" + (ax + dx) + " \\,;\\, " + (ay - dy) + ")") + ". Le triangle " + M("ABC") + " est isocèle. Longueur de ses deux côtés égaux (valeur exacte, touche √, en cm) ?", Math.sqrt(n),
        M("AB^2 = " + dx + "^2 + " + dy + "^2 = " + n) + " et " + M("AC^2 = " + dx + "^2 + " + par(-dy) + "^2 = " + n) + " : " + M("AB = AC = " + radT(n)) + " cm (et " + M("BC = " + 2 * dy) + " cm).",
        { ctx: "repere-isocele", radical: true, canon: radC(n), guide: [GS(M("AB^2") + " = ?", n, M(n) + "."), GS(M("AB") + " (valeur exacte) ?", Math.sqrt(n), M(radT(n)) + ".")], traps: [TR(2 * dy, "BC est la base ; les côtés égaux sont AB et AC."), TR(n, "C'est AB² ; prends la racine.")] }); } return null; };
  add("pyth", 1, O("pyth", 2, "hyp-exact", "cath-exact", "repere", "erreur", "rampe-sol", "parc"));
  add("pyth", 2, O("pyth", 2, "tyrolienne", "terrain").concat(O("pyth", 3, "jogging", "perimetre", "isorect", "rampe", "toboggan"), [repereIsocele]));
  add("pyth", 3, O("pyth", 3, "hauteur-angle-droit", "carrecercle").concat([echelleGlisse, repereParam]));
  T12.pyth = [["Calculer un côté (valeur exacte), repérer l'hypoténuse", ["hyp-exact", "cath-exact", "erreur"]], ["Distance dans un repère", ["repere", "repere-isocele", "repere-param"]], ["Problèmes concrets (rampe, parc, câble, échelle)", ["rampe-sol", "parc", "tyrolienne", "terrain", "jogging", "rampe", "toboggan", "echelle-glisse"]], ["Figures (isocèle rectangle, hauteur, carré inscrit, périmètre)", ["perimetre", "isorect", "hauteur-angle-droit", "carrecercle"]]];
  C12L.pyth = ["Côté exact, hypoténuse, distance dans un repère, raccourci", "Câble, terrains, périmètre, isocèle rectangle, triangle isocèle dans un repère", "Hauteur relative à l'hypoténuse, carré inscrit, échelle qui glisse, point à distance donnée"];

  /* =================== pythfig =================== */
  const paveInconnue = () => { const [a, b, d, h, L] = pk([[6, 8, 10, 24, 26], [3, 4, 5, 12, 13], [9, 12, 15, 8, 17], [9, 12, 15, 20, 25], [12, 16, 20, 15, 25]]);
    return Qv("Un pavé droit a une base rectangulaire de " + M(a) + " cm sur " + M(b) + " cm, et sa grande diagonale (d'un sommet au sommet opposé) mesure " + M(L) + " cm. Calcule sa hauteur (en cm).", h,
      "Diagonale de la base : " + M("\\sqrt{" + a + "^2 + " + b + "^2} = " + d) + " ; puis " + M("h = \\sqrt{" + L + "^2 - " + d + "^2} = " + h) + " cm.",
      { ctx: "pave-inconnue", fig: FIG.box(a + " cm", b + " cm", "?"), guide: [GS("Diagonale de la base (en cm) ?", d, M(d) + "."), GS("Hauteur (en cm) ?", h, M(h) + ".")], traps: [TR(Math.sqrt(L * L - a * a), "Il faut d'abord la diagonale de la base, puis le triangle rectangle vertical.")] }); };
  add("pythfig", 1, O("pythfig", 2, "rect-exact", "equi", "pave", "cube").concat(O("pythfig", 3, "conegen")));
  add("pythfig", 2, O("pythfig", 2, "trapeze-rect", "armoire").concat(O("pythfig", 3, "hexagone", "pave-exact", "conehaut")));
  add("pythfig", 3, O("pythfig", 3, "chalet", "louvre", "pyrhaut").concat([paveInconnue]));
  T12.pythfig = [["Figures planes (rectangle, triangle équilatéral, trapèze, hexagone, façade)", ["rect-exact", "equi", "trapeze-rect", "hexagone", "chalet"]], ["Diagonales d'un pavé, d'un cube", ["pave", "cube", "pave-exact", "armoire", "pave-inconnue"]], ["Cône et pyramide (hauteur, génératrice, apothème)", ["conegen", "conehaut", "pyrhaut", "louvre"]]];
  C12L.pythfig = ["Diagonales (rectangle, pavé, cube), équilatéral, génératrice", "Trapèze rectangle, armoire, hexagone, pavé exact, hauteur du cône", "Façade de chalet, Louvre, hauteur de pyramide, hauteur d'un pavé"];

  /* =================== thales =================== */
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
  const thalesEq2 = () => { for (let t = 0; t < 30; t++) { const x = ri(2, 9), c = ri(1, 5), AE = ri(2, 9), DB = (x * (x + c)) / AE; if (!Number.isInteger(DB) || DB === x) continue; // x / DB = AE / (x + c)
      return Qv("Dans un triangle " + M("ABC") + ", " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On a " + M("AD = x") + ", " + M("DB = " + DB) + ", " + M("AE = " + AE) + " et " + M("EC = x + " + c) + " (en cm). Calcule " + M("x") + " (" + M("x > 0") + ").", x,
        "Thalès : " + M("\\frac{AD}{DB} = \\frac{AE}{EC}") + ", " + M("\\frac{x}{" + DB + "} = \\frac{" + AE + "}{x + " + c + "}") + ", donc " + M("x(x + " + c + ") = " + DB * AE) + ", " + M("x^2 + " + c + "x - " + DB * AE + " = 0") + " : " + M("x = " + x) + " (l'autre solution est négative).",
        { ctx: "thales-eq2", fig: FIG.thales([]), guide: [GS("Produit en croix : " + M("x(x + " + c + ")") + " = ?", DB * AE, M(DB + " \\cdot " + AE + " = " + DB * AE) + "."), GS(M("x") + " (positif) ?", x, M(x) + ".")], traps: [TR(-(x + c), "Une longueur est positive.")] }); } return null; };
  add("thales", 1, O("thales", 2, "decimal", "semblables-aire", "erreur", "DB", "papillon-dec", "homme-ombre"));
  add("thales", 2, O("thales", 3, "trapeze", "equation", "riviere", "etang", "papillon-somme"));
  add("thales", 3, O("thales", 3, "puits").concat([papillonPerim, reciproque, thalesEq2]));
  T12.thales = [["Triangles emboîtés : calculer une longueur", ["decimal", "DB", "erreur", "trapeze", "equation", "thales-eq2"]], ["Configuration papillon", ["papillon-dec", "papillon-somme", "papillon-perimetre"]], ["Mesures indirectes (ombre, rivière, étang, puits)", ["homme-ombre", "riviere", "etang", "puits"]], ["Triangles semblables : aires", ["semblables-aire"]], ["Réciproque : droites parallèles ?", ["reciproque"]]];
  C12L.thales = ["Emboîtés, papillon, ombre, aires de triangles semblables, erreur", "Trapèze, équation, rivière, étang, papillon en deux étapes", "Puits, papillon et périmètre (E8.1), réciproque, équation du 2e degré"];

  /* =================== simil =================== */
  const volumeLongueur = () => { const [p, q] = pk([[2, 3], [3, 5], [2, 5], [3, 4], [4, 5]]), u = ri(2, 6), H = q * u * pk([1, 2]), V = q ** 3 * pk([2, 4, 10]), v = (V * p ** 3) / q ** 3, h = (H * p) / q;
    return Qv("Deux statuettes semblables ont des volumes de " + M(D(V) + "\\ \\text{cm}^3") + " et " + M(D(v) + "\\ \\text{cm}^3") + ". La grande mesure " + M(H) + " cm de haut. Quelle est la hauteur de la petite (en cm) ?", h,
      "Rapport des volumes " + M("k^3 = \\frac{" + D(v) + "}{" + D(V) + "} = \\frac{" + p ** 3 + "}{" + q ** 3 + "}") + ", donc " + M("k = \\frac{" + p + "}{" + q + "}") + " ; hauteur " + M(H + " \\cdot \\frac{" + p + "}{" + q + "} = " + D(h)) + " cm.",
      { ctx: "volume-longueur", guide: [GS("Rapport des longueurs " + M("k") + " (petite / grande) ?", p / q, M("\\sqrt[3]{\\frac{" + p ** 3 + "}{" + q ** 3 + "}} = \\frac{" + p + "}{" + q + "}") + "."), GS("Hauteur de la petite (en cm) ?", h, M(D(h)) + ".")], traps: [TR((H * p ** 3) / q ** 3, "Le rapport des volumes est k³ : il faut la racine cubique pour les longueurs."), TR((H * p * p) / (q * q), "k² est le rapport des aires.")] }); };
  const aireVolume = () => { const [p, q] = pk([[2, 3], [3, 5], [3, 4], [1, 2], [2, 5]]), Ap = p * p * pk([1, 2, 3]), Aq = (Ap * q * q) / (p * p), vp = p ** 3 * pk([2, 3, 5]), vq = (vp * q ** 3) / p ** 3;
    return Qv("Deux récipients semblables ont des bases d'aires " + M(D(Ap) + "\\ \\text{cm}^2") + " et " + M(D(Aq) + "\\ \\text{cm}^2") + ". Le petit contient " + M(D(vp) + "\\ \\text{cm}^3") + ". Combien contient le grand (en cm³) ?", vq,
      M("k^2 = \\frac{" + D(Aq) + "}{" + D(Ap) + "} = \\frac{" + q * q + "}{" + p * p + "}") + ", " + M("k = \\frac{" + q + "}{" + p + "}") + ", " + M("k^3 = \\frac{" + q ** 3 + "}{" + p ** 3 + "}") + " : " + M(D(vp) + " \\cdot \\frac{" + q ** 3 + "}{" + p ** 3 + "} = " + D(vq)) + " cm³.",
      { ctx: "aire-volume", guide: [GS("Rapport des longueurs " + M("k") + " (grand / petit) ?", q / p, M(rT(q / p)) + "."), GS("Volume du grand (en cm³) ?", vq, M(D(vq)) + ".")], traps: [TR((vp * q * q) / (p * p), "Les volumes sont multipliés par \\(k^3\\), pas par \\(k^2\\) (rapport des aires).")] }); };
  const homRepere = () => { for (let t = 0; t < 30; t++) { const cx = nz(-3, 3), cy = nz(-3, 3), k = pk([2, 3, -2, -1, -3]), ax = cx + nz(-2, 2), ay = cy + nz(-2, 2), bx = cx + nz(-3, 3), by = cy + nz(-3, 3); if (ax === bx && ay === by) continue;
      const A2 = [cx + k * (ax - cx), cy + k * (ay - cy)], B2 = [cx + k * (bx - cx), cy + k * (by - cy)];
      return QP("Une homothétie de centre " + M("C(" + cx + " \\,;\\, " + cy + ")") + " envoie " + M("A(" + ax + " \\,;\\, " + ay + ")") + " sur " + M("A'(" + A2[0] + " \\,;\\, " + A2[1] + ")") + ". Quelle est l'image " + M("B'") + " de " + M("B(" + bx + " \\,;\\, " + by + ")") + " ? Réponds « x ; y ».", B2,
        "Rapport : " + M("\\overrightarrow{CA'} = (" + (A2[0] - cx) + " \\,;\\, " + (A2[1] - cy) + ") = " + k + " \\cdot (" + (ax - cx) + " \\,;\\, " + (ay - cy) + ")") + ", donc " + M("k = " + k) + ". " + M("\\overrightarrow{CB} = (" + (bx - cx) + " \\,;\\, " + (by - cy) + ")") + " : " + M("B' = (" + cx + " + " + par(k * (bx - cx)) + " \\,;\\, " + cy + " + " + par(k * (by - cy)) + ") = (" + B2[0] + " \\,;\\, " + B2[1] + ")") + ".",
        { ctx: "hom-repere", guide: [GS("Rapport " + M("k") + " ?", k, M(k) + "."), { ask: "Coordonnées de " + M("B'") + " ?", spec: { kind: "pair", values: B2 }, sol: M("(" + B2[0] + " ; " + B2[1] + ")") + "." }], traps: [{ spec: { kind: "pair", values: [k * bx, k * by] }, m: "Le centre n'est pas l'origine : on part de C." }] }); } return null; };
  /* 13.12 (/contenu, audit 1re, volume de « reconnaître des triangles semblables et leur rapport », 1.GE.03a, qui n'avait
     que des homothéties et des rapports d'aires) : vrais triangles semblables. N2 côtés donnés dans le désordre (ranger
     avant de diviser) ; N3 sans figure : angles donnés (trouver le troisième angle, puis la correspondance des sommets),
     triangles emboîtés « en antiparallèle » (angle commun, ce n'est PAS Thalès). */
  const semblablesCotes = () => { for (let t = 0; t < 30; t++) { const k = pk([1.5, 2.5, 3, 1.2, 0.5, 0.4]), s = [ri(3, 12), ri(3, 12), ri(3, 12)].sort((x, y) => x - y);
      if (s[0] === s[1] || s[1] === s[2] || s[0] + s[1] <= s[2]) continue;
      const big = s.map((x) => x * k); if (big.some((x) => !Number.isInteger(x * 10))) continue;
      const o = pk([[2, 0, 1], [1, 2, 0], [2, 1, 0]]).map((i) => big[i]), K = k >= 1 ? k : 1 / k, gS = k >= 1 ? big : s, pS = k >= 1 ? s : big;
      if (!Number.isInteger(K * 100)) continue;
      return Qv("Les côtés d'un triangle mesurent " + M(D(s[0])) + " cm, " + M(D(s[1])) + " cm et " + M(D(s[2])) + " cm ; ceux d'un triangle semblable mesurent " + M(D(o[0])) + " cm, " + M(D(o[1])) + " cm et " + M(D(o[2])) + " cm. Quel est le rapport de similitude (grand triangle / petit triangle) ?", K,
        "On associe les côtés rangés dans le même ordre (le plus petit avec le plus petit…) : " + [0, 1, 2].map((i) => M("\\frac{" + D(gS[i]) + "}{" + D(pS[i]) + "}")).join(" = ") + " " + M("= " + D(K)) + ".",
        { ctx: "semblables-cotes", guide: [GS("Range les côtés du grand triangle. Le plus petit mesure ?", Math.min(...gS), M(D(Math.min(...gS))) + " cm."), GS("Rapport (plus petit côté du grand / plus petit côté du petit) ?", K, M("\\frac{" + D(gS[0]) + "}{" + D(pS[0]) + "} = " + D(K)) + " (les trois quotients sont égaux).")],
          traps: [TR(o[0] / s[0], "Les côtés ne sont pas donnés dans le même ordre : range-les avant de diviser."), TR(1 / K, "Grand triangle / petit triangle : le rapport est plus grand que 1.")] }); } return null; };
  const semblablesAngles = () => { for (let t = 0; t < 30; t++) { const a = ri(35, 80), b = ri(30, 75), c = 180 - a - b; if (c < 25 || a === b || b === c || a === c) continue;
      const k = pk([1.5, 2, 2.5, 3, 0.5]), v = ri(4, 12), u = ri(4, 12); if (u === v) continue; const w = v * k, x = u * k; if (!Number.isInteger(w * 10) || !Number.isInteger(x * 10)) continue;
      return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + a + "°") + ", " + M("\\widehat{B} = " + b + "°") + ", " + M("AB = " + D(u)) + " cm et " + M("BC = " + D(v)) + " cm. Dans le triangle " + M("DEF") + ", " + M("\\widehat{D} = " + b + "°") + ", " + M("\\widehat{E} = " + c + "°") + " et " + M("DE = " + D(w)) + " cm. Calcule " + M("DF") + " (en cm). (Pas de figure : fais un croquis.)", x,
        "Troisième angles : " + M("\\widehat{C} = 180° - " + a + "° - " + b + "° = " + c + "°") + " et " + M("\\widehat{F} = 180° - " + b + "° - " + c + "° = " + a + "°") + ". Les angles sont égaux deux à deux : les triangles sont semblables, avec " + M("A \\leftrightarrow F") + ", " + M("B \\leftrightarrow D") + ", " + M("C \\leftrightarrow E") + ". Donc " + M("BC \\leftrightarrow DE") + " : " + M("k = \\frac{" + D(w) + "}{" + D(v) + "} = " + D(k)) + ", et " + M("AB \\leftrightarrow FD") + " : " + M("DF = " + D(u) + " \\cdot " + D(k) + " = " + D(x)) + " cm.",
        { ctx: "semblables-angles", guide: [GS("Plan : trouver les sommets qui se correspondent (mêmes angles). " + M("\\widehat{F}") + " = ?", a, M(a + "°") + " : " + M("F") + " correspond à " + M("A") + "."), GS("Le côté " + M("[DE]") + " correspond à quel côté de " + M("ABC") + " ? Sa longueur ?", v, M("[BC]") + " (" + M("D \\leftrightarrow B") + ", " + M("E \\leftrightarrow C") + "), " + M(D(v)) + " cm."), GS("Rapport " + M("k = \\frac{DE}{BC}") + " ?", k, M(D(k)) + "."), GS(M("DF") + " ?", x, M(D(x)) + " cm.")],
          traps: [TR(v * w / u, "Ce ne sont pas AB et DE qui se correspondent : compare les angles à leurs extrémités."), TR(u * v / w, "Le rapport est DE / BC (DEF par rapport à ABC).")] }); } return null; };
  const semblablesEmboites = () => { for (let t = 0; t < 40; t++) { const ac = ri(6, 15), ab = ri(6, 15), ad = ri(2, ab - 2); if (ab === ac) continue; const ae = (ad * ab) / ac;
      if (!Number.isInteger(ae * 10) || ae >= ac || ae <= 0.5 || Math.abs(ae - (ad * ac) / ab) < 0.3) continue;
      return Qv("Dans le triangle " + M("ABC") + ", " + M("AB = " + ab) + " cm et " + M("AC = " + ac) + " cm. Le point " + M("D") + " est sur " + M("[AB]") + ", avec " + M("AD = " + ad) + " cm, et le point " + M("E") + " sur " + M("[AC]") + ", de sorte que " + M("\\widehat{ADE} = \\widehat{ACB}") + ". Calcule " + M("AE") + " (en cm). (Pas de figure : fais un croquis.)", ae,
        "Les triangles " + M("ADE") + " et " + M("ACB") + " ont l'angle " + M("\\widehat{A}") + " en commun et " + M("\\widehat{ADE} = \\widehat{ACB}") + " : ils sont semblables, avec " + M("A \\leftrightarrow A") + ", " + M("D \\leftrightarrow C") + ", " + M("E \\leftrightarrow B") + ". Donc " + M("\\frac{AE}{AB} = \\frac{AD}{AC}") + ", " + M("AE = \\frac{" + ad + " \\cdot " + ab + "}{" + ac + "} = " + D(ae)) + " cm. Attention : " + M("(DE)") + " n'est pas parallèle à " + M("(BC)") + ", ce n'est pas Thalès.",
        { ctx: "semblables-emboites", guide: [GS("Plan : deux angles égaux, donc deux triangles semblables. " + M("D") + " correspond à quel sommet de " + M("ABC") + " ? (1 : B, 2 : C)", 2, M("C") + " (" + M("\\widehat{ADE} = \\widehat{ACB}") + ")."), GS("Rapport " + M("k = \\frac{AD}{AC}") + " ?", ad / ac, M("\\frac{" + ad + "}{" + ac + "}") + "."), GS(M("AE = k \\cdot AB") + " ?", ae, M(D(ae)) + " cm.")],
          traps: [TR((ad * ac) / ab, "Ce n'est pas Thalès : D correspond à C, pas à B (compare les angles)."), TR(ac - ad, "Les longueurs ne se soustraient pas : il faut le rapport de similitude.")] }); } return null; };
  add("simil", 1, O("simil", 2, "perimetre", "aire", "erreur", "hom-longueur", "hom-neg", "hom-centre"));
  add("simil", 2, O("simil", 2, "kdepuisaire", "erreur").concat(O("simil", 3, "hom-kneg", "homothetie", "hom-aire", "aire-perimetre", "hom-trouve-centre"), [semblablesCotes]));
  add("simil", 3, O("simil", 3, "maquette").concat([volumeLongueur, aireVolume, homRepere, semblablesAngles, semblablesEmboites]));
  T12.simil = [["Rapport et longueurs (agrandissement, homothétie)", ["perimetre", "hom-longueur", "kdepuisaire", "hom-kneg", "homothetie", "volume-longueur"]], ["Triangles semblables : correspondance des sommets et rapport", ["semblables-cotes", "semblables-angles", "semblables-emboites"]], ["Aires et volumes (k², k³)", ["aire", "erreur", "hom-aire", "aire-perimetre", "maquette", "aire-volume"]], ["Homothétie dans un repère", ["hom-neg", "hom-centre", "hom-trouve-centre", "hom-repere"]]];
  C12L.simil = ["Périmètre, aire, erreur, homothétie (longueur, image)", "k depuis les aires, k négatif, AA', aire de l'image, centre, côtés de triangles semblables", "Maquette, volumes → longueurs, aires → volumes, image dans un repère, triangles semblables (angles, emboîtés)"];

  /* =================== pythrec =================== */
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
  add("pythrec", 2, O("pythrec", 3, "cadre", "racines", "menuisier").map((g) => () => { const q = g(); if (q) delete q.fig; return q; }).concat([sommetDroit])); /* 02.12 (test figs_travail_eleve) : au niveau 2, les formes reprises du niveau 3 (cadre, racines, menuisier) sans leur figure (décision du 30.11 : pas de figure qui tranche en pythrec 1–2) */
  const repereK = () => { for (let t = 0; t < 40; t++) { const p = nz(-4, 4), q = nz(-4, 4), r = nz(-6, 6), k = (p * p + q * q - r * p) / q; if (!Number.isInteger(k) || r === p || Math.abs(k) > 12) continue;
      return Qv("Dans un repère, " + M("A(0 \\,;\\, 0)") + ", " + M("B(" + p + " \\,;\\, " + q + ")") + " et " + M("C(" + r + " \\,;\\, k)") + ". Pour quelle valeur de " + M("k") + " le triangle " + M("ABC") + " est-il rectangle en " + M("B") + " ?", k,
        "Rectangle en " + M("B") + " : " + M("AC^2 = AB^2 + BC^2") + ", " + M(r + "^2 + k^2 = " + (p * p + q * q) + " + " + par(r - p) + "^2 + (k - " + par(q) + ")^2") + " ; les " + M("k^2") + " s'éliminent : " + M(2 * q + "k = " + 2 * (p * p + q * q - r * p)) + ", " + M("k = " + k) + ".",
        { ctx: "repere-k", guide: [GS(M("AB^2") + " = ?", p * p + q * q, M(p * p + q * q) + "."), GS(M("k") + " = ?", k, M(k) + ".")], traps: [TR(-k, "Vérifie les signes en développant " + M("(k - " + par(q) + ")^2") + ".")] }); } return null; };
  add("pythrec", 3, [pythrecParam, obtus, perimHyp, repereK]);
  T12.pythrec = [["Tester si un triangle est rectangle (réciproque)", ["decimaux", "racines", "test-choix", "triangle-obtus"]], ["Dans un repère", ["repere", "sommet-droit", "repere-k"]], ["Problèmes (équerre, côté inconnu)", ["trouverx", "cadre", "menuisier", "pythrec-param", "perimetre-hyp"]]];
  C12L.pythrec = ["Décimaux, côté manquant, repère, quel triangle ?", "Cadre, racines, menuisier, sommet de l'angle droit", "Côtés x, x + a, x + b, aigu ou obtus, cathètes par le périmètre, sommet C à placer"];

  /* =================== euclide =================== */
  const EU = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17]];
  const pythEuclide = () => { const [a, b, c] = pk([[15, 20, 25], [6, 8, 10], [12, 16, 20], [9, 12, 15], [30, 40, 50]]), p = (a * a) / c;
    return Qv("Un triangle est rectangle ; son hypoténuse mesure " + M(c) + " cm et la projection d'une cathète " + M("a") + " sur l'hypoténuse " + M(D(p)) + " cm. Calcule l'AUTRE cathète " + M("b") + " (en cm).", b,
      "Euclide : " + M("a^2 = p \\cdot c = " + D(p) + " \\cdot " + c + " = " + a * a) + ", " + M("a = " + a) + " ; Pythagore : " + M("b = \\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " cm (ou " + M("b^2 = (c - p) \\cdot c") + ").",
      { ctx: "pyth-euclide", guide: [GS("Cathète " + M("a") + " ?", a, M(a) + "."), GS("Cathète " + M("b") + " ?", b, M(b) + ".")], traps: [TR(a, "C'est la cathète a ; on demande l'autre.")] }); };
  /* 13.12 (/contenu, audit 1re, vraisemblance) : hauteur et segments décimaux finis (5-12-13 et 8-15-17 donnaient 7,058824). */
  const EUd = EU.filter(([, , c]) => c % 13 && c % 17);
  const hauteurSegments = () => { const [a, b, c] = pk(EUd), k = pk([1, 2]), A = a * k, B = b * k, C = c * k, h = (A * B) / C, p = (A * A) / C, q = (B * B) / C;
    return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(D(C)) + " cm et la hauteur relative à l'hypoténuse " + M(D(h)) + " cm. Elle découpe l'hypoténuse en deux segments : combien mesure le plus court (en cm) ?", Math.min(p, q),
      "Segments " + M("p") + " et " + M(D(C) + " - p") + " : " + M("p(" + D(C) + " - p) = " + D(h) + "^2 = " + D(h * h)) + " (théorème de la hauteur), " + M("p^2 - " + D(C) + "p + " + D(h * h) + " = 0") + " : " + M("p = " + D(p)) + " ou " + M(D(q)) + ".",
      { ctx: "hauteur-segments", guide: [GS(M("h^2") + " = ?", h * h, M(D(h * h)) + "."), GS("Plus court segment ?", Math.min(p, q), M(D(Math.min(p, q))) + ".")], traps: [TR(Math.max(p, q), "C'est le plus long segment."), TR(C / 2, "Les deux segments ne sont égaux que si le triangle est isocèle.")] }); };
  const e83 = () => { const [a, b, c] = pk(EUd), k = pk([1, 2]), A = a * k, B = b * k, C = c * k, h = (A * B) / C, p = (A * A) / C, q = (B * B) / C;
    return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure " + M(D(h)) + " cm et découpe l'hypoténuse en deux segments dont l'un mesure " + M(D(q)) + " cm. Calcule la plus courte cathète (en cm).", A,
      "Hauteur : " + M("h^2 = p \\cdot q") + ", " + M("p = \\frac{" + D(h * h) + "}{" + D(q) + "} = " + D(p)) + " ; hypoténuse " + M(D(C)) + " ; Euclide : " + M("a^2 = p \\cdot c = " + D(p * C)) + ", " + M("a = " + D(A)) + " cm.",
      { ctx: "e83", guide: [GS("Autre segment " + M("p") + " ?", p, M(D(p)) + "."), GS("Hypoténuse ?", C, M(D(C)) + "."), GS("Plus courte cathète ?", A, M(D(A)) + ".")], traps: [TR(B, "C'est la plus longue cathète."), TR(p, "C'est le segment, pas la cathète.")] }); };
  const catheteQuad = () => { const [a, b, c] = pk(EU), k = pk([1, 2]), A = a * k, C = c * k, p = (A * A) / C, q = C - p;
    return Qv("Dans un triangle rectangle, une cathète mesure " + M(D(A)) + " cm. La hauteur relative à l'hypoténuse découpe celle-ci en deux segments ; celui qui n'est PAS la projection de cette cathète mesure " + M(D(q)) + " cm. Calcule l'hypoténuse (en cm).", C,
      "Projection " + M("p") + " de la cathète : Euclide " + M(D(A) + "^2 = p(p + " + D(q) + ")") + ", " + M("p^2 + " + D(q) + "p - " + D(A * A) + " = 0") + ", " + M("p = " + D(p)) + " ; hypoténuse " + M(D(p) + " + " + D(q) + " = " + D(C)) + " cm.",
      { ctx: "cathete-quad", guide: [GS("Projection " + M("p") + " (positive) ?", p, M(D(p)) + "."), GS("Hypoténuse ?", C, M(D(C)) + ".")], traps: [TR(p, "C'est la projection ; ajoute l'autre segment."), TR((A * A) / q, "La cathète se projette sur l'AUTRE segment : \\(a^2 = p \\cdot c\\), pas \\(a^2 = q \\cdot \\ldots\\).")] }); };
  add("euclide", 1, O("euclide", 1, "cathete", "projection", "hauteur").concat(O("euclide", 2, "hypotenuse"))); /* 13.12 (/contenu, audit 1re) : hypotenuse (c = a² ÷ p, une étape) N2 → N1, pythEuclide (deux cathètes, sans figure) N1 → N2 ; N3 sans figure */
  add("euclide", 2, O("euclide", 2, "h-aire", "segment").concat([hauteurSegments, pythEuclide]));
  add("euclide", 3, N3S(O("euclide", 3, "ecart", "aire", "perimetre").concat([e83, catheteQuad])));
  T12.euclide = [["Théorème d'Euclide (a² = p · c)", ["cathete", "projection", "hypotenuse", "cathete-quad"]], ["Théorème de la hauteur (h² = p · q)", ["hauteur", "segment", "hauteur-segments", "e83"]], ["Combiner avec Pythagore ou l'aire", ["pyth-euclide", "h-aire", "ecart", "aire", "perimetre"]]];
  C12L.euclide = ["Cathète, projection, hauteur, puis Pythagore", "Hypoténuse, hauteur par l'aire, segment, segments par l'équation", "Écart, aire, périmètre, hauteur et segment (E8.3), cathète et autre segment"];

  /* =================== droitesrem =================== */
  const hauteurAngle = () => { const A = ri(35, 80), B = ri(35, 80), C = 180 - A - B; if (C <= 20) return null;
    return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + " et " + M("\\widehat{B} = " + B + "°") + ". La hauteur issue de " + M("C") + " coupe " + M("[AB]") + " en " + M("H") + ". Que mesure " + M("\\widehat{ACH}") + " (en degrés) ?", 90 - A,
      "Le triangle " + M("ACH") + " est rectangle en " + M("H") + " : " + M("\\widehat{ACH} = 90° - " + A + "° = " + (90 - A) + "°") + ".", { ctx: "hauteur-angle", fig: GF.heightC(A, B, A + "°", B + "°", "?"), guide: [GS("Angle " + M("\\widehat{AHC}") + " ?", 90, "Droit : 90°."), GS(M("\\widehat{ACH}") + " ?", 90 - A, M((90 - A) + "°") + ".")], traps: [TR(90 - B, "C'est l'angle BCH."), TR(C, "C'est l'angle C entier.")] }); };
  const equiInscrit = () => { const c = 2 * ri(2, 9), v = (c * Math.sqrt(3)) / 6;
    // r = h/3 = c√3/6
    const g = g2(c, 6), num = c / g, den = 6 / g;
    return Qv("Un triangle équilatéral a des côtés de " + M(c) + " cm. Calcule le rayon de son cercle inscrit (valeur exacte, touche √, en cm).", v,
      "Hauteur " + M("h = \\frac{" + c + "\\sqrt{3}}{2}") + " ; le centre est aussi le centre de gravité, aux deux tiers de la hauteur depuis le sommet : " + M("r = \\frac{h}{3} = \\frac{" + c + "\\sqrt{3}}{6}" + (den === 1 ? " = " + num + "\\sqrt{3}" : g > 1 ? " = \\frac{" + (num === 1 ? "" : num) + "\\sqrt{3}}{" + den + "}" : "")) + " cm.",
      { ctx: "equi-inscrit", radical: true, guide: [GS("Hauteur (valeur exacte) ?", (c * Math.sqrt(3)) / 2, M("\\frac{" + c + "\\sqrt{3}}{2}") + "."), GS("Rayon du cercle inscrit ?", v, M("r = \\frac{h}{3} = \\frac{" + c + "\\sqrt{3}}{6}") + " (le centre est aux deux tiers de la hauteur depuis le sommet).")], traps: [TR((c * Math.sqrt(3)) / 3, "C'est le rayon du cercle CIRCONSCRIT (deux tiers de la hauteur)."), TR((c * Math.sqrt(3)) / 2, "C'est la hauteur.")] }); };
  add("droitesrem", 1, O("droitesrem", 1, "GM", "CG").concat(O("droitesrem", 2, "hauteur"), O("droitesrem", 3, "inscrit"))); /* 13.12 (/contenu, audit 1re) : inscrit (formule donnée) N3 → N1, hauteur (un angle) N2 → N1, circonscrit et hauteurAngle (deux étapes) N1 → N2 ; N3 sans figure */
  /* 13.12 (commentaire de l'auteur droitesrem-2 : « peut-être bien du niveau 3 ») : equi-inscrit (sans figure, deux étapes à radicaux) → N3 */
  add("droitesrem", 2, O("droitesrem", 2, "mediane", "bissectrices").concat([hauteurAngle], O("droitesrem", 1, "circonscrit")));
  add("droitesrem", 3, N3S(O("droitesrem", 3, "mediatrice-pythagore", "orthocentre", "AIB", "isocele-G", "equilateral-R").concat([equiInscrit])));
  T12.droitesrem = [["Centre de gravité (aux deux tiers de la médiane)", ["GM", "CG", "mediane", "isocele-G"]], ["Cercles circonscrit et inscrit, médiatrice", ["circonscrit", "equi-inscrit", "inscrit", "mediatrice-pythagore", "equilateral-R"]], ["Angles : hauteurs, bissectrices, orthocentre", ["hauteur-angle", "hauteur", "bissectrices", "orthocentre", "AIB"]]];
  C12L.droitesrem = ["Cercle circonscrit, centre de gravité, angle d'une hauteur", "Médiane, hauteur, bissectrices, cercle inscrit de l'équilatéral", "Cercle inscrit, médiatrice, orthocentre, angle AIB, isocèle, équilatéral"];

  /* =================== exactes =================== */
  const demiEqui = () => { const s = ri(2, 9), w = pk(["hyp", "long"]);
    return Qv("Un triangle rectangle a des angles de " + M("30°") + " et " + M("60°") + ". Son plus petit côté mesure " + M(s) + " cm. Calcule " + (w === "hyp" ? "son hypoténuse (en cm)." : "le troisième côté (valeur exacte, touche √, en cm)."), w === "hyp" ? 2 * s : s * Math.sqrt(3),
      "C'est un demi-triangle équilatéral de côté " + M(2 * s) + " : hypoténuse " + M(2 * s) + " cm, autre côté = hauteur de l'équilatéral " + M("\\sqrt{" + 2 * s + "^2 - " + s + "^2} = " + s + "\\sqrt{3}") + " cm.",
      { ctx: "demi-equi", radical: w !== "hyp", guide: [GS("Hypoténuse (double du plus petit côté) ?", 2 * s, M(2 * s) + ".")].concat(w === "hyp" ? [] : [GS("Troisième côté ?", s * Math.sqrt(3), M(s + "\\sqrt{3}") + ".")]), traps: [TR(s * Math.sqrt(2), "√2 correspond au demi-carré (45°), pas au 30°–60°–90°.")] }); };
  const coteDepuisH = () => { const k = ri(1, 6), h = 3 * k; // h = c√3/2 → c = 2h/√3 = 2k√3
    return Qv("La hauteur d'un triangle équilatéral mesure " + M(h) + " cm. Calcule son côté (valeur exacte, touche √, en cm).", 2 * k * Math.sqrt(3),
      M("h = \\frac{c\\sqrt{3}}{2}") + ", donc " + M("c = \\frac{2h}{\\sqrt{3}} = \\frac{" + 2 * h + "}{\\sqrt{3}} = \\frac{" + 2 * h + "\\sqrt{3}}{3} = " + (2 * k === 1 ? "" : 2 * k) + "\\sqrt{3}") + " cm.",
      { ctx: "cote-depuis-h", radical: true, guide: [GS("Côté (valeur exacte) ?", 2 * k * Math.sqrt(3), M(2 * k + "\\sqrt{3}") + ".")], traps: [TR((h * Math.sqrt(3)) / 2, "On divise par √3/2, on ne multiplie pas."), TR(2 * h, "Le côté n'est pas le double de la hauteur.")] }); };
  const carreCercleCote = () => { const r = ri(2, 9);
    return Qv("Un carré est inscrit dans un cercle de rayon " + M(r) + " cm. Calcule le côté du carré (valeur exacte, touche √, en cm).", r * Math.sqrt(2),
      "La diagonale du carré est un diamètre : " + M(2 * r) + " cm. Diagonale " + M("= c\\sqrt{2}") + ", donc " + M("c = \\frac{" + 2 * r + "}{\\sqrt{2}} = " + r + "\\sqrt{2}") + " cm.", { ctx: "carre-cercle-cote", radical: true,
        guide: [GS("Diagonale du carré ?", 2 * r, M(2 * r) + "."), GS("Côté ?", r * Math.sqrt(2), M(r + "\\sqrt{2}") + ".")], traps: [TR(2 * r * Math.sqrt(2), "La diagonale vaut c√2 : on DIVISE par √2."), TR(r, "Le rayon n'est pas le côté.")] }); };
  add("exactes", 1, O("exactes", 1, "cote-aire", "h-equi", "diag-carre").concat([demiEqui]));
  add("exactes", 2, O("exactes", 2, "aire-equi", "perim-diag", "diag-rect").concat([coteDepuisH]));
  add("exactes", 3, N3S(O("exactes", 3, "hexagone", "carre-disque", "cube").concat([carreCercleCote]))); /* 13.12 (/contenu, audit 1re) : N3 sans figure (grille géométrie : croquis) */
  T12.exactes = [["Carré : diagonale c√2", ["cote-aire", "diag-carre", "perim-diag", "carre-cercle-cote"]], ["Triangle équilatéral : hauteur c√3/2", ["h-equi", "aire-equi", "cote-depuis-h", "hexagone"]], ["Autres figures (30°–60°–90°, rectangle, cube, disque)", ["demi-equi", "diag-rect", "cube", "carre-disque"]]];
  C12L.exactes = ["Côté par l'aire, hauteur de l'équilatéral, diagonale, 30°–60°–90°", "Aire de l'équilatéral, périmètre par la diagonale, rectangle, côté par la hauteur", "Hexagone, carré et disque, cube, carré inscrit dans un cercle"];

  /* =================== geocomb =================== */
  const e82 = () => { for (let t = 0; t < 30; t++) { const [W, H] = pk([[8, 6], [16, 12], [24, 10], [30, 16], [24, 18], [18, 24], [24, 14]]); // losange par les milieux des côtés
      const side2 = (W / 2) ** 2 + (H / 2) ** 2, s = Math.sqrt(side2); if (!Number.isInteger(s)) continue;
      return Qv("Dans un rectangle de " + M(W) + " cm sur " + M(H) + " cm, on joint les milieux des quatre côtés : on obtient un losange. Calcule le périmètre du losange (en cm).", 4 * s,
        "Chaque côté du losange est l'hypoténuse d'un triangle rectangle de cathètes " + M(W / 2) + " et " + M(H / 2) + " : " + M("\\sqrt{" + W / 2 + "^2 + " + H / 2 + "^2} = " + s) + " cm ; périmètre " + M(4 * s) + " cm (son aire est la moitié de celle du rectangle).",
        { ctx: "e82", fig: FIG.rectFig(W, H, W + " cm", H + " cm"), guide: [GS("Côté du losange ?", s, M(s) + "."), GS("Périmètre ?", 4 * s, M(4 * s) + ".")], traps: [TR((W * H) / 2, "C'est l'aire du losange ; on demande le périmètre."), TR(W + H, "Ce n'est pas le demi-périmètre du rectangle.")] }); } return null; };
  const cerfVolant = () => { const [a, b, c, e, f] = pk([[8, 6, 10, 15, 17], [12, 5, 13, 16, 20], [12, 9, 15, 16, 20], [12, 5, 13, 9, 15], [24, 7, 25, 10, 26]]);
    return Qv("Un cerf-volant (deux côtés de " + M(c) + " cm, deux de " + M(f) + " cm) a des diagonales perpendiculaires ; l'une mesure " + M(2 * a) + " cm et est coupée en son milieu par l'autre. Calcule la longueur de l'autre diagonale (en cm).", b + e,
      "Demi-diagonale " + M(a) + " ; avec Pythagore, " + M("\\sqrt{" + c + "^2 - " + a + "^2} = " + b) + " et " + M("\\sqrt{" + f + "^2 - " + a + "^2} = " + e) + " : autre diagonale " + M(b + " + " + e + " = " + (b + e)) + " cm.",
      { ctx: "cerf-volant", guide: [GS("Morceau de l'autre diagonale du côté des côtés de " + M(c) + " cm ?", b, M("\\sqrt{" + c + "^2 - " + a + "^2} = " + b) + "."), GS("Morceau du côté des côtés de " + M(f) + " cm ?", e, M("\\sqrt{" + f + "^2 - " + a + "^2} = " + e) + "."), /* 14.12 (lecteur critique 12 ch8) : « premier morceau de la grande diagonale » désignait un morceau de l'AUTRE diagonale */ GS("Autre diagonale ?", b + e, M(b + e) + ".")], traps: [TR(2 * b, "Les deux morceaux de cette diagonale ne sont pas égaux (ce n'est pas un losange).")] }); };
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
      { ctx: "losange-aire", guide: [GS("Côté ?", c, M(c) + "."), GS("Autre demi-diagonale ?", b, M(b) + "."), GS("Aire ?", A, M(A) + ".")], traps: [TR(d * 2 * b, "L'aire d'un losange est le demi-produit des diagonales."), TR(a * b * 2 * 2, "Utilise les diagonales entières : \\(\\frac{d \\cdot D}{2}\\).")] }); };
  add("geocomb", 1, O("geocomb", 2, "losange", "toit", "carton").concat(O("geocomb", 3, "tuyau")));
  add("geocomb", 2, O("geocomb", 3, "trapeze", "cone").concat([e82, cerfVolant]));
  add("geocomb", 3, N3S([pythThales, apotheme, trapezeDiag, losangeAire])); /* 13.12 (/contenu, audit 1re) : N3 sans figure (grille géométrie : croquis) */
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
// @chapitre angles angtri cercthales trigexact trigo trigrel — 9. Cercles, 10. Trigonométrie (08.12, chapitres à la demande : build.py)
/* 02.12 (/contenu, 1re Collège « prête pour le test », 2e semestre) : 9. Cercles et 10. Trigonométrie du triangle rectangle
   (Ma1 ch. 9–10 ; référentiel 1.GE.01, 1.GE.05–06 ; épreuves regroupées de 1re : E9.1–E9.2, E10.1–E10.3). angtri, angles,
   cercthales ne montent plus de niveau en 1re (UPC : niveaux 2 et 3 identiques) ; niveaux = difficulté, au moins 3 techniques
   et 4 formes par niveau. Formes nouvelles : polygones (équation, angle intérieur et extérieur), isocèle et angle extérieur,
   quadrilatère en x (angtri) ; E9.1, bissectrice dans un isocèle (angles) ; cercle circonscrit, corde des points de contact
   (E9.2), hauteur dans le cercle de Thalès, rectangle inscrit (cercthales) ; angle par le cosinus, toboggan, ombre, deux
   visées (E10.1), périmètre d'un triangle rectangle (trigo) ; angles complémentaires, calcul exact, tan par cos (trigexact) ;
   cos(90° − α), sin + cos connu (trigrel). trigrel : la forme « angle obtus » (programme de 2e) n'est plus servie en 1re.
   Figures : schémas existants (FIG.trigTriangle), sans la valeur cherchée. Longueur d'arc et aire de secteur (E9.3) :
   toujours sans notion (voir rapport). */
(function () {
  if (typeof VARX === "undefined" || typeof FIG === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const rT = (v) => ratT(v);
  const DG = Math.PI / 180, sin = (a) => Math.sin(a * DG), cos = (a) => Math.cos(a * DG), tan = (a) => Math.tan(a * DG), deg = (x) => x / DG;
  const N = (v, k) => String(+(+v).toFixed(k)).replace(".", "{,}");
  const D = (v) => nb(Math.round(v * 1e6) / 1e6);
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps, tol) => (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > (tol || 1e-6));
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps, o.round ? 2 * o.round : 0), ctx: o.ctx, co: [12] }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
  const GSr = (ask, value, sol, round) => ({ ask, spec: Object.assign({ kind: "value", value }, round ? { round } : {}), sol });
  const F = (lab, ang) => FIG.trigTriangle(lab, ang);
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
  const O = (id, lv, ...ctxs) => ctxs.map((c) => old(id, lv, [c]));
  const L12 = {}, T12 = {}, C12L = {};
  const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };
  /* 13.12 (/contenu, audit 1re, grille géométrie OBLIGATOIRE : « N3 = pas de figure, l'élève fait un croquis ») : N3S retire la figure des formes de N3 (énoncés déjà complets en texte). */
  const N3S = (fns) => fns.map((g) => () => { const q = g(); if (q) delete q.fig; return q; });

  /* =================== angtri =================== */
  const polySomme = () => { const n = ri(5, 14), S = (n - 2) * 180;
    return Qv("La somme des angles intérieurs d'un polygone (convexe) vaut " + M(D(S) + "°") + ". Combien a-t-il de côtés ?", n, M("(n - 2) \\cdot 180° = " + D(S) + "°") + ", donc " + M("n - 2 = " + (n - 2)) + " et " + M("n = " + n) + ".",
      { ctx: "polygone-somme", guide: [GS(M("n - 2") + " = ?", n - 2, M(D(S) + " : 180 = " + (n - 2)) + "."), GS(M("n") + " = ?", n, M(n) + ".")], traps: [TR(n - 2, "C'est \\(n - 2\\) : ajoute 2."), TR(S / 180, "La somme vaut \\((n - 2) \\cdot 180°\\), pas \\(n \\cdot 180°\\).")] }); };
  const polyRapport = () => { const k = pk([2, 3, 4, 5, 8]), ext = 180 / (k + 1), n = 360 / ext; if (!Number.isInteger(n)) return null;
    return Qv("Dans un polygone régulier, chaque angle intérieur vaut " + M(k) + " fois l'angle extérieur. Combien le polygone a-t-il de côtés ?", n,
      "Intérieur + extérieur " + M("= 180°") + " : " + M((k + 1) + " \\cdot e = 180°") + ", " + M("e = " + D(ext) + "°") + " ; la somme des angles extérieurs vaut " + M("360°") + " : " + M("n = 360 : " + D(ext) + " = " + n) + ".",
      { ctx: "polygone-rapport", guide: [GS("Angle extérieur (en degrés) ?", ext, M(D(ext) + "°") + "."), GS("Nombre de côtés ?", n, M(n) + ".")], traps: [TR(k * ext, "C'est l'angle intérieur ; on demande le nombre de côtés.")] }); };
  const isoExt = () => { const b = ri(20, 80), e = 180 - b;
    return Qv("Dans un triangle isocèle " + M("ABC") + " de sommet principal " + M("A") + ", l'angle extérieur en " + M("B") + " (on prolonge " + M("[CB]") + " au-delà de " + M("B") + ") mesure " + M(e + "°") + ". Que mesure " + M("\\widehat{BAC}") + " (en degrés) ?", 180 - 2 * b,
      M("\\widehat{ABC} = 180° - " + e + "° = " + b + "°") + " ; isocèle : " + M("\\widehat{ACB} = " + b + "°") + " ; " + M("\\widehat{BAC} = 180° - 2 \\cdot " + b + "° = " + (180 - 2 * b) + "°") + ".",
      { ctx: "isocele-exterieur", guide: [GS(M("\\widehat{ABC}") + " ?", b, M(b + "°") + "."), GS(M("\\widehat{BAC}") + " ?", 180 - 2 * b, M((180 - 2 * b) + "°") + ".")], traps: [TR(180 - 2 * e, "L'angle extérieur n'est pas un angle du triangle : son supplémentaire l'est."), TR(e - b, "Angle extérieur = somme des deux angles NON adjacents : " + e + " = Â + Ĉ.")].filter((t) => t.v > 0) }); };
  const quadriEq = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 3), b = ri(1, 3), c = ri(-30, 40), d = ri(-20, 30), co = 1 + a + b + 1, cst = c + d, x = (360 - cst) / co; if (!Number.isInteger(x) || !cst) continue; const ang = [x, a * x, b * x + c, x + d]; if (ang.some((v) => v <= 10 || v >= 180)) continue; const mx = Math.max(...ang);
      const tx = ["x", (a === 1 ? "" : a) + "x", (b === 1 ? "" : b) + "x" + (c < 0 ? " - " + -c : " + " + c), "x" + (d < 0 ? " - " + -d : " + " + d)];
      return Qv("Les angles d'un quadrilatère mesurent " + tx.map((s) => M("(" + s + ")°")).join(", ") + ". Que mesure le plus grand (en degrés) ?", mx,
        "Somme " + M("360°") + " : " + M(co + "x " + (cst < 0 ? "- " + -cst : "+ " + cst) + " = 360") + ", " + M("x = " + x) + " ; angles " + M(ang.join("°, ") + "°") + " : le plus grand mesure " + M(mx + "°") + ".",
        { ctx: "quadri-equation", guide: [GS(M("x") + " = ?", x, M(x) + "."), GS("Plus grand angle ?", mx, M(mx + "°") + ".")], traps: [TR(x, "C'est x ; calcule chaque angle."), TR((180 - cst) / co, "La somme des angles d'un quadrilatère vaut 360°, pas 180°.")] }); } return null; };
  add("angtri", 1, O("angtri", 2, "sommet", "exterieur", "parallelogramme").concat(O("angtri", 3, "polygone")));
  add("angtri", 2, O("angtri", 3, "proportion", "ecarts", "trois-egaux", "trapeze", "nb-cotes"));
  add("angtri", 3, [polySomme, polyRapport, isoExt, quadriEq]);
  T12.angtri = [["Somme des angles d'un triangle (isocèle, angle extérieur, équation)", ["sommet", "exterieur", "proportion", "ecarts", "isocele-exterieur"]], ["Quadrilatères (360°, parallélogramme, trapèze)", ["parallelogramme", "trois-egaux", "trapeze", "quadri-equation"]], ["Polygones : somme (n − 2) · 180°, polygones réguliers", ["polygone", "nb-cotes", "polygone-somme", "polygone-rapport"]]];
  C12L.angtri = ["Isocèle, angle extérieur, parallélogramme, polygone régulier", "Angles proportionnels, écarts, quadrilatères, nombre de côtés", "Somme des angles d'un polygone, intérieur et extérieur, isocèle, quadrilatère en x"];

  /* =================== angles =================== */
  const e91 = () => { const c = ri(20, 70);
    return Qv("Les points " + M("A") + ", " + M("B") + ", " + M("C") + ", " + M("D") + " sont sur un cercle de centre " + M("O") + " ; " + M("C") + " et " + M("D") + " sont de part et d'autre de la corde " + M("[AB]") + " (" + M("O") + " du même côté que " + M("C") + "). " + M("\\widehat{ACB} = " + c + "°") + ". Que mesure " + M("\\widehat{ADB}") + " (en degrés) ?", 180 - c,
      "Angle au centre " + M("\\widehat{AOB} = 2 \\cdot " + c + "° = " + 2 * c + "°") + " (angle inscrit). " + M("ACBD") + " est inscrit dans le cercle : ses angles opposés sont supplémentaires, " + M("\\widehat{ADB} = 180° - " + c + "° = " + (180 - c) + "°") + " (il intercepte l'autre arc, de " + M((360 - 2 * c) + "°") + ").",
      { ctx: "e91", guide: [GS(M("\\widehat{AOB}") + " ?", 2 * c, M(2 * c + "°") + "."), GS("Arc intercepté par " + M("\\widehat{ADB}") + " (en degrés) ?", 360 - 2 * c, M((360 - 2 * c) + "°") + "."), GS(M("\\widehat{ADB}") + " ?", 180 - c, M((180 - c) + "°") + ".")], traps: [TR(c, "D est de l'autre côté de [AB] : il n'intercepte pas le même arc que C."), TR(2 * c, "C'est l'angle au centre.")] }); };
  const isoBiss = () => { for (let t = 0; t < 30; t++) { const A = 2 * ri(10, 40), B = (180 - A) / 2; if (!Number.isInteger(B / 2)) continue; const v = 180 - B / 2 - B;
      return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + ", avec " + M("\\widehat{BAC} = " + A + "°") + ". La bissectrice de l'angle " + M("\\widehat{ABC}") + " coupe " + M("[AC]") + " en " + M("D") + ". Que mesure " + M("\\widehat{BDC}") + " (en degrés) ?", v,
        M("\\widehat{ABC} = \\widehat{ACB} = \\frac{180° - " + A + "°}{2} = " + B + "°") + " ; " + M("\\widehat{DBC} = " + B / 2 + "°") + " ; dans " + M("BDC") + " : " + M("\\widehat{BDC} = 180° - " + B / 2 + "° - " + B + "° = " + v + "°") + ".",
        { ctx: "iso-bissectrice", guide: [GS(M("\\widehat{ABC}") + " ?", B, M(B + "°") + "."), GS(M("\\widehat{DBC}") + " ?", B / 2, M(B / 2 + "°") + "."), GS(M("\\widehat{BDC}") + " ?", v, M(v + "°") + ".")], traps: [TR(180 - v, "C'est l'angle ADB (supplémentaire)."), TR(180 - B - B, "La bissectrice ne prend que la moitié de l'angle B.")] }); } return null; };
  /* 10.12 (/contenu, « Je sais… » 1re Collège : justifier un calcul d'angle, 1.GE.01e, qui n'avait aucune question) : on ne
     demande plus seulement la mesure, mais la RAISON d'une étape. Trois formes : quelle propriété justifie l'étape
     (justif-propriete), l'hypothèse est-elle donnée (justif-hypothese : « ça se voit sur la figure » n'est jamais une raison),
     première étape fausse d'un raisonnement en trois étapes (justif-erreur). Étalons : épreuves regroupées de 1re (E9.1,
     « justifie chaque étape »), Sésamath Ma1 ch. 9. Réponse = numéro d'une proposition ou d'une étape. */
  const mixJ = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const chJ = (q, opts, sol, ctx, guide) => { const o = mixJ(opts), k = o.findIndex((x) => x[1]) + 1;
    const x = Qv(q + o.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx, guide: (guide || []).concat([GS("Numéro de la bonne proposition ?", k, k + ") " + o[k - 1][0].replace(/\.$/, "") + ".")]), traps: o.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) });
    return Object.assign(x, { choix: o.length, shownOk: true }); };
  const W = (s) => M("\\widehat{" + s + "}");
  const PJ = { AI: "les angles alternes-internes formés par deux parallèles et une sécante sont égaux",
    CO: "les angles correspondants formés par deux parallèles et une sécante sont égaux",
    OS: "deux angles opposés par le sommet sont égaux",
    SUP: "deux angles adjacents qui forment un angle plat sont supplémentaires (leur somme vaut 180°)",
    TRI: "la somme des angles d'un triangle vaut 180°",
    ISO: "les angles à la base d'un triangle isocèle sont égaux",
    CEN: "l'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc",
    ARC: "deux angles inscrits qui interceptent le même arc sont égaux",
    THA: "un angle inscrit dans un demi-cercle est droit (cercle de Thalès)",
    TAN: "la tangente à un cercle est perpendiculaire au rayon au point de contact",
    QIN: "les angles opposés d'un quadrilatère inscrit dans un cercle sont supplémentaires",
    RAY: "deux rayons d'un cercle ont la même longueur : le triangle est isocèle, ses angles à la base sont égaux" };
  /* pourquoi une propriété ne convient pas, selon l'étape (clé fausse → explication) */
  const NON = { AI: "Ce ne sont pas deux angles formés par deux parallèles et une sécante.", CO: "Les angles correspondants sont du même côté de la sécante, l'un « en haut », l'autre « en bas » de chaque droite : ce n'est pas la situation décrite.",
    OS: "Des angles opposés par le sommet ont le même sommet : ce n'est pas le cas ici.", SUP: "Il n'y a pas d'angle plat (trois points alignés) dans cette étape.",
    TRI: "On n'additionne pas les trois angles d'un triangle dans cette étape.", ISO: "Aucun triangle isocèle n'intervient dans cette étape.",
    CEN: "Il n'y a pas d'angle au centre (de sommet le centre du cercle) dans cette étape.", ARC: "Il n'y a pas deux angles inscrits qui interceptent le même arc dans cette étape.",
    THA: "Aucun diamètre n'intervient dans cette étape.", TAN: "Aucune tangente n'intervient dans cette étape.",
    QIN: "Il n'y a pas de quadrilatère inscrit dans cette étape.", RAY: "Les côtés égaux ne sont pas ici des rayons d'un cercle." };
  const justifProp = () => { const a = ri(25, 75), b = ri(30, 70), c = 180 - a - b;
    const S = pk([
      ["Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Une sécante les coupe en " + M("A") + " (sur " + M("d_1") + ") et en " + M("B") + " (sur " + M("d_2") + "). " + M("C") + " est sur " + M("d_1") + ", " + M("D") + " sur " + M("d_2") + ", de part et d'autre de la sécante. " + W("CAB") + " " + M("= " + a + "°") + ". On écrit : " + W("ABD") + " " + M("= " + a + "°") + ".", "AI", ["CO", "OS", "SUP"], { CO: "Les angles correspondants sont du même côté de la sécante ; ici " + M("C") + " et " + M("D") + " sont de part et d'autre, entre les deux droites : alternes-internes." }],
      ["Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Une sécante les coupe en " + M("A") + " (sur " + M("d_1") + ") et en " + M("B") + " (sur " + M("d_2") + ") ; " + M("E") + " est sur la sécante, au-delà de " + M("A") + ". " + M("C") + " (sur " + M("d_1") + ") et " + M("D") + " (sur " + M("d_2") + ") sont du même côté de la sécante. " + W("EAC") + " " + M("= " + a + "°") + ". On écrit : " + W("ABD") + " " + M("= " + a + "°") + ".", "CO", ["AI", "OS", "SUP"], { AI: "Les deux angles sont du même côté de la sécante, à la même place sur chaque droite : ils sont correspondants." }],
      ["Le triangle " + M("ABC") + " est isocèle en " + M("A") + " et " + W("ABC") + " " + M("= " + b + "°") + ". On écrit : " + W("ACB") + " " + M("= " + b + "°") + ".", "ISO", ["TRI", "OS", "ARC"], {}],
      ["Dans le triangle " + M("ABC") + ", " + W("BAC") + " " + M("= " + a + "°") + " et " + W("ABC") + " " + M("= " + b + "°") + ". On écrit : " + W("ACB") + " " + M("= 180° - " + a + "° - " + b + "° = " + c + "°") + ".", "TRI", ["SUP", "ISO", "QIN"], { SUP: "Les trois angles sont ceux d'un triangle, pas deux angles qui forment un angle plat." }],
      ["Les points " + M("A") + ", " + M("B") + ", " + M("C") + " sont sur un cercle de centre " + M("O") + " ; " + M("O") + " et " + M("C") + " sont du même côté de " + M("(AB)") + ". " + W("ACB") + " " + M("= " + b + "°") + ". On écrit : " + W("AOB") + " " + M("= " + 2 * b + "°") + ".", "CEN", ["ARC", "RAY", "THA"], { ARC: W("AOB") + " a son sommet au centre : ce n'est pas un angle inscrit, il vaut le double." }],
      ["Les points " + M("A") + ", " + M("B") + ", " + M("C") + ", " + M("D") + " sont sur un cercle ; " + M("C") + " et " + M("D") + " sont du même côté de " + M("(AB)") + ". " + W("ACB") + " " + M("= " + b + "°") + ". On écrit : " + W("ADB") + " " + M("= " + b + "°") + ".", "ARC", ["CEN", "QIN", "AI"], { QIN: M("C") + " et " + M("D") + " sont du même côté de " + M("(AB)") + " : les angles sont égaux, pas supplémentaires." }],
      [M("[AB]") + " est un diamètre d'un cercle et " + M("C") + " un point de ce cercle. On écrit : " + W("ACB") + " " + M("= 90°") + ".", "THA", ["TAN", "CEN", "TRI"], {}],
      ["La droite " + M("t") + " touche le cercle de centre " + M("O") + " en " + M("T") + " ; " + M("P") + " est un autre point de " + M("t") + ". On écrit : " + W("OTP") + " " + M("= 90°") + ".", "TAN", ["THA", "CEN", "SUP"], { THA: "Il n'y a pas de diamètre ni de point sur le cercle formant un angle inscrit : c'est la tangente qui est perpendiculaire au rayon." }],
      ["Le quadrilatère " + M("ABCD") + " est inscrit dans un cercle et " + W("ABC") + " " + M("= " + (a + 40) + "°") + ". On écrit : " + W("ADC") + " " + M("= " + (140 - a) + "°") + ".", "QIN", ["SUP", "ARC", "TRI"], { SUP: W("ABC") + " et " + W("ADC") + " ne sont pas adjacents : ce sont deux angles opposés du quadrilatère inscrit." }],
      ["Les points " + M("A") + " et " + M("B") + " sont sur un cercle de centre " + M("O") + " et " + W("OAB") + " " + M("= " + a + "°") + ". On écrit : " + W("OBA") + " " + M("= " + a + "°") + ".", "RAY", ["ARC", "CEN", "AI"], {}],
      [M("A") + ", " + M("B") + ", " + M("C") + " sont alignés dans cet ordre et " + M("D") + " n'est pas sur cette droite. " + W("ABD") + " " + M("= " + (a + 40) + "°") + ". On écrit : " + W("DBC") + " " + M("= " + (140 - a) + "°") + ".", "SUP", ["OS", "TRI", "QIN"], { OS: "Les deux angles ont le même sommet " + M("B") + ", mais ils sont adjacents et forment l'angle plat " + W("ABC") + "." }],
    ]);
    const [txt, good, bad, why] = S, opts = [[PJ[good][0].toUpperCase() + PJ[good].slice(1), true]].concat(bad.map((k) => [PJ[k][0].toUpperCase() + PJ[k].slice(1), false, why[k] || NON[k]]));
    return chJ(txt + " Quelle propriété justifie cette étape ?", opts, "Cette étape s'appuie sur la propriété : " + PJ[good] + ".", "justif-propriete"); };
  /* l'hypothèse nécessaire est-elle donnée ? « ça se voit sur la figure » n'est jamais une justification */
  const justifHyp = () => { const a = ri(28, 72), give = R.rand() < 0.5;
    const S = pk([
      { h: "Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. ", n: "Sur la figure, les droites " + M("d_1") + " et " + M("d_2") + " semblent parallèles. ", t: "Une sécante coupe " + M("d_1") + " et " + M("d_2") + " ; deux angles alternes-internes sont marqués, l'un mesure " + M(a + "°") + ". Peut-on affirmer que l'autre mesure aussi " + M(a + "°") + " ?", p: PJ.AI, m: "rien ne dit que " + M("d_1") + " et " + M("d_2") + " sont parallèles" },
      { h: "Le triangle " + M("ABC") + " est isocèle en " + M("A") + ". ", n: "Sur la figure, le triangle " + M("ABC") + " a l'air isocèle en " + M("A") + ". ", t: W("ABC") + " " + M("= " + a + "°") + ". Peut-on affirmer que " + W("ACB") + " " + M("= " + a + "°") + " ?", p: PJ.ISO, m: "rien ne dit que " + M("AB = AC") },
      { h: M("[AB]") + " est un diamètre du cercle et " + M("C") + " est sur le cercle. ", n: M("[AB]") + " est une corde du cercle (elle a l'air de passer par le centre) et " + M("C") + " est sur le cercle. ", t: "Peut-on affirmer que " + W("ACB") + " " + M("= 90°") + " ?", p: PJ.THA, m: "rien ne dit que " + M("[AB]") + " est un diamètre" },
      { h: "La droite " + M("t") + " est tangente en " + M("T") + " au cercle de centre " + M("O") + ". ", n: "La droite " + M("t") + " passe par le point " + M("T") + " du cercle de centre " + M("O") + " (elle a l'air de le toucher seulement en " + M("T") + "). ", t: M("P") + " est un autre point de " + M("t") + ". Peut-on affirmer que " + W("OTP") + " " + M("= 90°") + " ?", p: PJ.TAN, m: "rien ne dit que " + M("t") + " est tangente au cercle" },
      { h: "Les points " + M("A") + ", " + M("B") + ", " + M("C") + ", " + M("D") + " sont sur un cercle, " + M("C") + " et " + M("D") + " du même côté de " + M("(AB)") + ". ", n: "Les points " + M("A") + ", " + M("B") + ", " + M("C") + " sont sur un cercle ; le point " + M("D") + " semble aussi être sur ce cercle, du même côté de " + M("(AB)") + " que " + M("C") + ". ", t: W("ACB") + " " + M("= " + a + "°") + ". Peut-on affirmer que " + W("ADB") + " " + M("= " + a + "°") + " ?", p: PJ.ARC, m: "rien ne dit que " + M("D") + " est sur le cercle" },
    ]);
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const opts = [["Oui, car " + S.p + ".", give, give ? "" : "Il faudrait le savoir : " + S.m + ". Une impression sur la figure ne suffit pas."],
      ["Non : " + S.m + ".", !give, "C'est écrit dans l'énoncé : l'hypothèse est donnée, la propriété s'applique."],
      ["Oui, car cela se voit (ou se mesure) sur la figure.", false, "Une figure peut tromper : une justification s'appuie sur une hypothèse de l'énoncé et une propriété, jamais sur le dessin."]];
    return chJ((give ? S.h : S.n) + S.t, opts, give ? "L'hypothèse est donnée, donc oui : " + S.p + "." : cap(S.m) + " : on ne peut rien affirmer. Une figure n'est pas une preuve.", "justif-hypothese"); };
  /* raisonnement en trois étapes justifiées ; la première étape fausse (les suivantes enchaînent sur la valeur fausse) */
  const justifErr = () => { const e = ri(1, 3), K = pk(["centre", "paralleles", "thales"]);
    let st;
    if (K === "centre") { const a = ri(22, 38), v1 = e === 1 ? 90 - a : a, v2 = e === 2 ? 180 - v1 : 180 - a - v1, v3 = e === 3 ? v2 : v2 / 2;
      if (!Number.isInteger(v3)) return null;
      st = ["Les points " + M("A") + ", " + M("B") + ", " + M("C") + " sont sur un cercle de centre " + M("O") + " ; " + M("O") + " et " + M("C") + " sont du même côté de " + M("(AB)") + ". " + W("OAB") + " " + M("= " + a + "°") + ". On cherche " + W("ACB") + ".",
        [W("OBA") + " " + M("= " + v1 + "°") + (e === 1 ? " (la tangente est perpendiculaire au rayon)" : " (triangle isocèle, car " + M("OA = OB") + ")"),
          W("AOB") + " " + M("= " + v2 + "°") + (e === 2 ? " (angle plat)" : " (somme des angles du triangle " + M("OAB") + ")"),
          W("ACB") + " " + M("= " + v3 + "°") + (e === 3 ? " (l'angle inscrit est égal à l'angle au centre)" : " (l'angle inscrit vaut la moitié de l'angle au centre)")],
        ["Aucune tangente ici : " + M("OA = OB") + " (rayons), donc " + W("OBA") + " " + M("= " + a + "°") + ".", "Ce n'est pas un angle plat : dans le triangle " + M("OAB") + ", " + W("AOB") + " " + M("= 180° - 2 \\cdot " + a + "° = " + (180 - 2 * a) + "°") + ".", "L'angle inscrit vaut la MOITIÉ de l'angle au centre : " + W("ACB") + " " + M("= " + (90 - a) + "°") + "."], 90 - a, a]; }
    else if (K === "paralleles") { const x = ri(40, 75), y = ri(35, 70), v1 = e === 1 ? 180 - x : x, v2 = e === 2 ? 180 - y : y, v3 = e === 3 ? 180 - v1 + v2 : 180 - v1 - v2;
      if (v3 <= 0 || v3 >= 180) return null;
      st = ["Le triangle " + M("ABC") + " est donné ; la droite " + M("(DE)") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + " (" + M("D") + " du côté de " + M("B") + ", " + M("E") + " du côté de " + M("C") + "). " + W("DAB") + " " + M("= " + x + "°") + " et " + W("EAC") + " " + M("= " + y + "°") + ". On cherche " + W("BAC") + ".",
        [W("ABC") + " " + M("= " + v1 + "°") + (e === 1 ? " (angles supplémentaires)" : " (alternes-internes, " + M("(DE) \\parallel (BC)") + ")"),
          W("ACB") + " " + M("= " + v2 + "°") + (e === 2 ? " (angles supplémentaires)" : " (alternes-internes, " + M("(DE) \\parallel (BC)") + ")"),
          W("BAC") + " " + M("= " + v3 + "°") + (e === 3 ? " (angle plat en " + M("A") + ")" : " (somme des angles du triangle)")],
        [W("DAB") + " et " + W("ABC") + " sont alternes-internes : ils sont égaux, " + M(x + "°") + ".", W("EAC") + " et " + W("ACB") + " sont alternes-internes : " + M(y + "°") + ".", "Somme des angles : " + W("BAC") + " " + M("= 180° - " + x + "° - " + y + "° = " + (180 - x - y) + "°") + " (ou angle plat " + W("DAE") + ")."], 180 - x - y, x, y]; }
    else { const a = ri(25, 65), v1 = e === 1 ? 2 * a : 90, v2 = e === 2 ? 180 - a : 180 - a - v1, v3 = e === 3 ? 180 - 2 * v2 : v2;
      if (v2 <= 0 || v3 <= 0 || v3 >= 180) return null;
      st = [M("[AB]") + " est un diamètre d'un cercle de centre " + M("O") + " et " + M("C") + " est un point du cercle. " + W("CAB") + " " + M("= " + a + "°") + ". On cherche " + W("OCB") + ".",
        [W("ACB") + " " + M("= " + v1 + "°") + (e === 1 ? " (angle au centre double)" : " (cercle de Thalès)"),
          W("ABC") + " " + M("= " + v2 + "°") + (e === 2 ? " (angles supplémentaires)" : " (somme des angles du triangle " + M("ABC") + ")"),
          W("OCB") + " " + M("= " + v3 + "°") + (e === 3 ? " (somme des angles du triangle " + M("OBC") + ")" : " (triangle isocèle, car " + M("OB = OC") + ")")],
        [M("[AB]") + " est un diamètre : " + W("ACB") + " " + M("= 90°") + " (Thalès), pas " + M(2 * a + "°") + ".", "Dans le triangle " + M("ABC") + " : " + W("ABC") + " " + M("= 180° - 90° - " + a + "° = " + (90 - a) + "°") + ".", M("OB = OC") + " : " + W("OCB") + " " + M("= ") + W("OBC") + " " + M("= " + (90 - a) + "°") + "."], 90 - a]; }
    const [intro, steps, fix, juste] = st, ok = K === "centre" ? [st[4], 180 - 2 * st[4], juste] : K === "paralleles" ? [st[4], st[5], juste] : [90, juste, juste];
    return Object.assign(Qv(intro + " Voici le raisonnement d'un élève :" + steps.map((s, i) => "<br><b>Étape " + (i + 1) + ".</b>&nbsp; " + s).join("") + "<br>Quelle est la première étape fausse ? Tape son numéro.", e,
      "La première erreur est à l'étape " + e + ". " + fix[e - 1] + " Bonne réponse finale : " + M(juste + "°") + ".",
      { ctx: "justif-erreur", guide: [1, 2, 3].filter((k) => k <= e).map((k) => GS("Étape " + k + " : quelle est la bonne mesure de l'angle calculé (en degrés) ?", ok[k - 1], k < e ? "L'étape " + k + " est juste : " + M(ok[k - 1] + "°") + "." : fix[e - 1])).concat([GS("Première étape fausse ?", e, "L'étape " + e + ".")]),
        traps: [1, 2, 3].filter((k) => k !== e).map((k) => TR(k, k < e ? "L'étape " + k + " est juste : la propriété citée s'applique." : "Il y a une erreur avant l'étape " + k + " : cherche la PREMIÈRE étape fausse."))
      }), { choix: 3, shownOk: true }); };
  /* 13.12 (/contenu, audit 1re, volume) : « justifier un calcul d'angle » (1.GE.01e) et « angles opposés, alternes,
     correspondants » (1.GE.01a) n'avaient que 3 et 4 formes. Démonstration (grille) : N1 = compléter une démonstration à
     trous (la raison est écrite, une mesure manque) ; N2 = remettre les étapes dans l'ordre ; N3 = choisir soi-même les
     propriétés, sans figure. Parallèles au N3 : point entre deux parallèles (tracer la parallèle par M, à trouver) et
     trapèze en x (angles adjacents au même côté oblique : supplémentaires, puis équation). */
  const CHN = () => { const K = pk(["paralleles", "cercle", "thales", "isocele"]);
    if (K === "isocele") { const a = 2 * ri(15, 50), b = (180 - a) / 2;
      return { K, intro: "Le triangle " + M("ABC") + " est isocèle en " + M("A") + ", avec " + W("BAC") + " " + M("= " + a + "°") + ". Le point " + M("D") + " est sur la droite " + M("(BC)") + ", au-delà de " + M("B") + ". On cherche " + W("ABD") + ".",
        st: [[W("ABC") + " + " + W("ACB"), 180 - a, "somme des angles du triangle " + M("ABC")], [W("ABC"), b, "triangle isocèle en " + M("A") + " : ses angles à la base sont égaux"], [W("ABD"), 180 - b, "angles adjacents supplémentaires (" + M("D") + ", " + M("B") + ", " + M("C") + " alignés)"]], blanks: [2, 3], P: ["TRI", "ISO"] }; }
    if (K === "paralleles") { const x = ri(42, 74), y = ri(36, 68); if (180 - x - y < 28) return null;
      return { K, intro: "Le triangle " + M("ABC") + " est donné ; la droite " + M("(DE)") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + " (" + M("D") + " du côté de " + M("B") + ", " + M("E") + " du côté de " + M("C") + "). " + W("DAB") + " " + M("= " + x + "°") + " et " + W("EAC") + " " + M("= " + y + "°") + ". On cherche " + W("BAC") + ".",
        st: [[W("ABC"), x, "alternes-internes avec " + W("DAB") + ", car " + M("(DE) \\parallel (BC)")], [W("ACB"), y, "alternes-internes avec " + W("EAC")], [W("BAC"), 180 - x - y, "somme des angles du triangle " + M("ABC")]], blanks: [3], P: ["AI", "TRI"] }; }
    if (K === "cercle") { const a = ri(22, 40);
      return { K, intro: "Les points " + M("A") + ", " + M("B") + ", " + M("C") + " sont sur un cercle de centre " + M("O") + " ; " + M("O") + " et " + M("C") + " sont du même côté de " + M("(AB)") + ". " + W("OAB") + " " + M("= " + a + "°") + ". On cherche " + W("ACB") + ".",
        st: [[W("OBA"), a, "triangle " + M("OAB") + " isocèle, car " + M("OA = OB") + " (rayons)"], [W("AOB"), 180 - 2 * a, "somme des angles du triangle " + M("OAB")], [W("ACB"), 90 - a, "l'angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc"]], blanks: [2, 3], P: ["RAY", "TRI"] }; }
    const a = ri(24, 66);
    return { K, intro: M("[AB]") + " est un diamètre d'un cercle de centre " + M("O") + " et " + M("C") + " est un point du cercle. " + W("CAB") + " " + M("= " + a + "°") + ". On cherche " + W("BOC") + ".",
      st: [[W("ACB"), 90, "cercle de Thalès : " + M("[AB]") + " est un diamètre"], [W("ABC"), 90 - a, "somme des angles du triangle " + M("ABC")], [W("BOC"), 2 * a, "triangle " + M("OBC") + " isocèle, car " + M("OB = OC") + " (rayons), et somme de ses angles"]], blanks: [2, 3], P: ["THA", "TRI"] }; };
  const ligne = (s, trou) => s[0] + " " + M("= " + (trou ? "\\ldots" : s[1]) + "°") + " (" + s[2] + ")";
  const trou = (ctx) => () => { let c = null; for (let t = 0; t < 20 && !c; t++) { c = CHN(); if (c && ctx !== "trou-" + c.K) c = null; } if (!c) return null;
    const k = pk(c.blanks), s = c.st[k - 1];
    return Qv(c.intro + " Complète la démonstration :" + c.st.map((x, i) => "<br><b>" + (i + 1) + ".</b>&nbsp; " + ligne(x, i === k - 1)).join("") + "<br>Quelle mesure manque à l'étape " + k + " (en degrés) ?", s[1],
      "Étape " + k + " : " + ligne(s, false) + ".", { ctx, guide: [GS("La raison est écrite : " + s[2] + ". Mesure de " + s[0] + " (en degrés) ?", s[1], M(s[1] + "°") + ".")],
        traps: [TR(180 - s[1], "La raison écrite ne parle pas d'angles supplémentaires."), TR(2 * s[1], "Relis la raison de l'étape : elle dit comment calculer.")] }); };
  const justifOrdre = () => { const c = CHN(); if (!c || c.K === "paralleles") return null; /* parallèles : étapes 1 et 2 indépendantes, ordre non unique */
    const o = mixJ([0, 1, 2]), code = Number([0, 1, 2].map((i) => o.indexOf(i) + 1).join("")); if (code === 123) return null;
    return Object.assign(Qv(c.intro + " Voici les étapes de la démonstration, dans le désordre :" + o.map((i, j) => "<br><b>(" + (j + 1) + ")</b>&nbsp; " + ligne(c.st[i], false)).join("") + "<br>Dans quel ordre faut-il les écrire ? Tape les trois numéros à la suite (par exemple 231).", code,
      "Chaque étape utilise la mesure trouvée à l'étape d'avant : " + [0, 1, 2].map((i) => "(" + (o.indexOf(i) + 1) + ") " + c.st[i][0]).join(", puis ") + ". Ordre : " + code + ".",
      { ctx: "justif-ordre", guide: [GS("Quelle étape n'utilise que les données de l'énoncé ? Son numéro ?", o.indexOf(0) + 1, "(" + (o.indexOf(0) + 1) + ") " + c.st[0][0] + "."), GS("Ordre complet (trois numéros à la suite) ?", code, String(code) + ".")],
        traps: [TR(123, "C'est l'ordre de la liste, mélangée : cherche l'étape qui n'utilise que l'énoncé.")] }), { shownOk: true }); };
  const justifPlan = () => { const c = CHN(); if (!c || c.K === "paralleles" || c.K === "isocele") return null; /* isocèle : ISO puis TRI marche aussi, ordre non unique */
    const keys = mixJ(c.P.concat(mixJ(["AI", "CO", "OS", "SUP", "ISO", "CEN", "ARC", "THA", "TAN", "QIN", "RAY", "TRI"].filter((k) => !c.P.includes(k) && k !== "ISO" && !(c.K === "thales" && k === "CEN"))).slice(0, 3))); /* leurres jamais valables : ISO vaudrait RAY ; CEN donne aussi l'angle droit (angle au centre plat) */
    const n = c.P.map((k) => keys.indexOf(k) + 1), code = n[0] * 10 + n[1], cap = (s) => s[0].toUpperCase() + s.slice(1);
    const intro = c.K === "thales" ? c.intro.replace(" On cherche " + W("BOC") + ".", " On cherche " + W("ABC") + ".") : c.K === "cercle" ? c.intro.replace(" On cherche " + W("ACB") + ".", " On cherche " + W("AOB") + ".") : c.intro;
    return Object.assign(Qv(intro + " (Pas de figure : fais un croquis.) Quelles propriétés faut-il utiliser, et dans quel ordre ?" + keys.map((k, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + cap(PJ[k]) + ".").join("") + "<br>Tape les deux numéros à la suite, dans l'ordre (par exemple 41).", code,
      "D'abord " + PJ[c.P[0]] + " : " + ligne(c.st[0], false) + ". Puis " + PJ[c.P[1]] + " : " + ligne(c.st[1], false) + ". Réponse : " + code + ".",
      { ctx: "justif-plan", guide: [GS("Plan : quel angle peut-on calculer directement avec les données ? Quelle propriété le donne (numéro) ?", n[0], n[0] + ") " + cap(PJ[c.P[0]]) + " : " + ligne(c.st[0], false) + "."),
        GS("Avec cette mesure, quelle propriété donne l'angle cherché (numéro) ?", n[1], n[1] + ") " + cap(PJ[c.P[1]]) + " : " + ligne(c.st[1], false) + "."), GS("Réponse : les deux numéros à la suite ?", code, String(code) + ".")],
        traps: [TR(n[1] * 10 + n[0], "Bonnes propriétés, mais l'ordre compte : laquelle utilise seulement les données ?")] }), { shownOk: true }); };
  /* 13.12 : propriété directe ou réciproque ? (conclure au parallélisme, ou qu'un point est sur un cercle) */
  const justifRecip = () => { const a = ri(38, 76), S = pk([
      { t: "Une sécante coupe les droites " + M("d_1") + " et " + M("d_2") + ". Deux angles alternes-internes mesurent chacun " + M(a + "°") + ".", c: "les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles", r: "si deux droites coupées par une sécante forment des angles alternes-internes égaux, alors elles sont parallèles", d: "les angles alternes-internes formés par deux parallèles et une sécante sont égaux" },
      { t: "Une sécante coupe les droites " + M("d_1") + " et " + M("d_2") + ". Deux angles correspondants mesurent chacun " + M(a + "°") + ".", c: "les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles", r: "si deux droites coupées par une sécante forment des angles correspondants égaux, alors elles sont parallèles", d: "les angles correspondants formés par deux parallèles et une sécante sont égaux" },
      { t: "Dans le triangle " + M("ABC") + ", " + W("ACB") + " " + M("= 90°") + ".", c: "le point " + M("C") + " est sur le cercle de diamètre " + M("[AB]"), r: "si un triangle est rectangle, alors il est inscrit dans le cercle dont le diamètre est son hypoténuse (réciproque du cercle de Thalès)", d: "un angle inscrit dans un demi-cercle est droit (cercle de Thalès)" }]);
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const opts = [["Oui : " + S.c + ", car " + S.r + ".", true], ["Oui : " + S.c + ", car " + S.d + ".", false, "C'est la propriété directe : elle part de ce qu'on veut démontrer. Ici, on part des angles pour conclure : c'est la réciproque."],
      ["Oui : " + S.c + ", car cela se voit sur la figure.", false, "Une figure n'est pas une preuve : il faut une propriété."], ["Non, on ne peut rien conclure.", false, "Une propriété permet de conclure : " + S.r + "."]];
    return chJ(S.t + " Peut-on conclure que " + S.c + " ? Avec quelle justification ?", opts, cap(S.c) + " : " + S.r + ". (La propriété directe, « " + S.d + " », suppose déjà la conclusion.)", "justif-reciproque"); };
  const paraZigzag = () => { const a = ri(24, 68), b = ri(24, 68); if (a === b) return null;
    return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles et le point " + M("M") + " est situé entre elles. " + M("A") + " est sur " + M("d_1") + ", " + M("B") + " sur " + M("d_2") + " ; " + M("P") + " est un point de " + M("d_1") + " et " + M("Q") + " un point de " + M("d_2") + ", tous deux du même côté de la droite " + M("(AB)") + " que " + M("M") + ". " + W("PAM") + " " + M("= " + a + "°") + " et " + W("QBM") + " " + M("= " + b + "°") + ". Combien mesure " + W("AMB") + " (en degrés) ? (Pas de figure : fais un croquis.)", a + b,
      "On trace par " + M("M") + " la parallèle " + M("d") + " à " + M("d_1") + " (donc aussi à " + M("d_2") + "). Elle partage " + W("AMB") + " en deux angles : l'un est alterne-interne avec " + W("PAM") + " (" + M(a + "°") + "), l'autre avec " + W("QBM") + " (" + M(b + "°") + "). Donc " + W("AMB") + " " + M("= " + a + "° + " + b + "° = " + (a + b) + "°") + ".",
      { ctx: "para-zigzag", guide: [GS("Plan : on trace par " + M("M") + " la parallèle à " + M("d_1") + ". Elle fait avec " + M("[MA]") + " un angle alterne-interne avec " + W("PAM") + " : il mesure ?", a, M(a + "°") + "."), GS("Et avec " + M("[MB]") + " (alterne-interne avec " + W("QBM") + ") ?", b, M(b + "°") + "."), GS(W("AMB") + " = ?", a + b, M((a + b) + "°") + ".")],
        traps: [TR(180 - a - b, "Ce n'est pas un triangle : la parallèle par M partage l'angle AMB en deux angles alternes-internes."), TR(Math.abs(a - b), "Les deux morceaux s'ajoutent.")] }); };
  const trapezeX = () => { for (let t = 0; t < 40; t++) { const m = ri(2, 4), n = ri(2, 5), x = ri(12, 32), c1 = ri(-20, 25), c2 = 180 - (m + n) * x - c1, A = m * x + c1, Dg = n * x + c2;
      if (m === n || Math.abs(c2) > 45 || c2 === 0 || c1 === 0 || A < 35 || Dg < 35 || A > 145 || Dg > 145 || A === 90 || Dg === 90 || Math.abs(A - Dg) < 12) continue;
      const lin = (k, c) => k + "x " + (c < 0 ? "- " + -c : "+ " + c), xe = (c2 - c1) / (m - n);
      return Qv("Dans le trapèze " + M("ABCD") + ", les côtés " + M("[AB]") + " et " + M("[DC]") + " sont parallèles. " + W("DAB") + " " + M("= (" + lin(m, c1) + ")°") + " et " + W("ADC") + " " + M("= (" + lin(n, c2) + ")°") + ". Combien mesure " + W("ADC") + " (en degrés) ? (Pas de figure : fais un croquis.)", Dg,
        W("DAB") + " et " + W("ADC") + " sont du même côté de la sécante " + M("(AD)") + ", entre les parallèles " + M("(AB)") + " et " + M("(DC)") + " : ils sont supplémentaires. " + M("(" + lin(m, c1) + ") + (" + lin(n, c2) + ") = 180") + ", " + M((m + n) + "x = " + (m + n) * x) + ", " + M("x = " + x) + ", donc " + W("ADC") + " " + M("= " + n + " \\cdot " + x + (c2 < 0 ? " - " + -c2 : " + " + c2) + " = " + Dg + "°") + ".",
        { ctx: "trapeze-x", guide: [GS("Plan : " + W("DAB") + " et " + W("ADC") + " sont entre les parallèles, du même côté de " + M("(AD)") + ". Leur somme vaut ?", 180, M("180°") + " (angles supplémentaires)."), GS(M("x") + " = ?", x, M("x = " + x) + "."), GS(W("ADC") + " = ?", Dg, M(Dg + "°") + ".")],
          traps: [TR(x, "C'est x : on demande l'angle ADC."), TR(Number.isInteger(xe) ? n * xe + c2 : NaN, "Ces angles ne sont pas égaux : ils sont supplémentaires (somme 180°)."), TR(A, "C'est l'angle DAB.")] }); } return null; };
  add("angles", 1, O("angles", 2, "inscrit-base", "meme-arc-tri", "inscrit-obtus", "quadri-inscrit", "isocele", "para-triangle", "deux-etapes", "tri-exterieur").concat(O("angles", 1, "co-internes", "alternes-externes"), [trou("trou-paralleles"), trou("trou-cercle"), trou("trou-thales"), trou("trou-isocele")])); /* 13.12 : + co-internes, alternes-externes (11e, une propriété sur la figure), démonstrations à trous */
  add("angles", 2, O("angles", 3, "plat", "equation", "paralleles-ou-non", "para-iso", "chaine-diametre", "equation-cercle").concat([justifProp, justifHyp, justifOrdre, justifRecip]));
  add("angles", 3, O("angles", 3, "chaine-proprietes", "chaine-cercle").concat([e91, isoBiss, justifProp, justifErr, justifPlan, paraZigzag, trapezeX]));
  T12.angles = [["Parallèles et sécante (correspondants, alternes-internes, supplémentaires)", ["deux-etapes", "para-triangle", "co-internes", "alternes-externes", "plat", "equation", "paralleles-ou-non", "para-iso", "chaine-proprietes", "para-zigzag", "trapeze-x"]], ["Angle inscrit et angle au centre", ["inscrit-base", "meme-arc-tri", "inscrit-obtus", "quadri-inscrit", "isocele", "equation-cercle", "chaine-cercle", "e91"]], ["Triangles : somme des angles, angle extérieur, cercle de Thalès", ["tri-exterieur", "chaine-diametre", "iso-bissectrice"]], ["Justifier une étape (propriété, hypothèse, étape fausse)", ["justif-propriete", "justif-hypothese", "justif-erreur", "trou-paralleles", "trou-cercle", "trou-thales", "trou-isocele", "justif-ordre", "justif-plan", "justif-reciproque"]]];
  C12L.angles = ["Angle inscrit, angle au centre, parallèles, angle extérieur, démonstration à trous", "Angles en x (plat, alternes, inscrit), parallèles ou non, diamètre, justifier une étape, remettre une démonstration dans l'ordre", "Trois propriétés enchaînées, quadrilatère inscrit (E9.1), bissectrice, étape fausse, choisir les propriétés, point entre deux parallèles, trapèze en x"];

  /* =================== cercthales =================== */
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]];
  const circHyp = () => { const [a, b, c] = pk(TRI), k = pk([1, 2]), r = (c * k) / 2;
    return Qv("Un triangle rectangle est inscrit dans un cercle de rayon " + M(D(r)) + " cm. L'un des côtés de l'angle droit mesure " + M(a * k) + " cm. Calcule l'autre (en cm).", b * k,
      "L'hypoténuse est un diamètre (cercle de Thalès) : " + M(D(2 * r)) + " cm ; " + M("\\sqrt{" + D(2 * r) + "^2 - " + a * k + "^2} = " + b * k) + " cm.", { ctx: "circonscrit-hyp", guide: [GS("Hypoténuse (en cm) ?", 2 * r, M(D(2 * r)) + "."), GS("Autre côté ?", b * k, M(b * k) + ".")], traps: [TR(Math.sqrt(r * r - (a * k) ** 2) || NaN, "L'hypoténuse est le DIAMÈTRE, pas le rayon.")] }); };
  const e92 = () => { const [r, t, d] = pk([[9, 12, 15], [5, 12, 13], [6, 8, 10], [8, 15, 17], [3, 4, 5], [12, 16, 20]]), h = (r * t) / d, corde = 2 * h;
    return Qv("D'un point " + M("P") + " situé à " + M(d) + " cm du centre " + M("O") + " d'un cercle de rayon " + M(r) + " cm, on trace les deux tangentes, qui touchent le cercle en " + M("T") + " et " + M("T'") + ". Calcule la longueur de la corde " + M("[TT']") + " (en cm).", corde,
      M("PT = \\sqrt{" + d + "^2 - " + r + "^2} = " + t) + " (tangente ⟂ rayon). " + M("[TT']") + " est perpendiculaire à " + M("(OP)") + " ; dans le triangle rectangle " + M("OTP") + ", la hauteur issue de " + M("T") + " vaut " + M("\\frac{OT \\cdot PT}{OP} = \\frac{" + r + " \\cdot " + t + "}{" + d + "} = " + D(h)) + " ; corde " + M("2 \\cdot " + D(h) + " = " + D(corde)) + " cm.",
      { ctx: "e92", guide: [GS(M("PT") + " ?", t, M(t) + "."), GS("Demi-corde (hauteur du triangle " + M("OTP") + ") ?", h, M(D(h)) + "."), GS("Corde ?", corde, M(D(corde)) + ".")], traps: [TR(h, "C'est la demi-corde : double-la."), TR(2 * t, "TT' n'est pas la somme des tangentes.")] }); };
  const thalesHauteur = () => { const [a, b, c] = pk(TRI), k = pk([1, 2]), h = (a * b * k) / c;
    return Qv(M("[AB]") + " est un diamètre de " + M(c * k) + " cm d'un cercle, et " + M("C") + " un point du cercle tel que " + M("AC = " + a * k) + " cm. Calcule la distance de " + M("C") + " à la droite " + M("(AB)") + " (en cm).", h,
      "Rectangle en " + M("C") + " (Thalès) : " + M("BC = " + b * k) + " ; aire " + M("\\frac{AC \\cdot BC}{2} = \\frac{AB \\cdot h}{2}") + ", donc " + M("h = \\frac{" + a * k + " \\cdot " + b * k + "}{" + c * k + "} = " + D(h)) + " cm.",
      { ctx: "thales-hauteur", guide: [GS(M("BC") + " ?", b * k, M(b * k) + "."), GS("Distance de " + M("C") + " à " + M("(AB)") + " ?", h, M(D(h)) + ".")], traps: [TR(b * k, "C'est BC ; la distance à (AB) est la hauteur issue de C."), TR((c * k) / 2, "C'est le rayon.")] }); };
  const rectInscrit = () => { const [a, b, c] = pk(TRI), k = pk([1, 2]), r = (c * k) / 2;
    return Qv("Un rectangle est inscrit dans un cercle de rayon " + M(D(r)) + " cm ; un de ses côtés mesure " + M(a * k) + " cm. Calcule son aire (en cm²).", a * b * k * k,
      "Ses angles sont droits : ses diagonales sont des diamètres (" + M(D(2 * r)) + " cm). Autre côté " + M("\\sqrt{" + D(2 * r) + "^2 - " + a * k + "^2} = " + b * k) + " ; aire " + M(a * k + " \\cdot " + b * k + " = " + a * b * k * k) + " cm².",
      { ctx: "rect-inscrit", guide: [GS("Diagonale ?", 2 * r, M(D(2 * r)) + "."), GS("Autre côté ?", b * k, M(b * k) + "."), GS("Aire ?", a * b * k * k, M(a * b * k * k) + ".")], traps: [TR(2 * (a + b) * k, "C'est le périmètre.")] }); };
  add("cercthales", 1, O("cercthales", 2, "angle", "circonscrit", "tangente-angle", "rayon"));
  add("cercthales", 2, O("cercthales", 3, "aire", "decoupe", "tangentes-angle").concat([circHyp]));
  add("cercthales", 3, O("cercthales", 3, "deux-tangentes").concat([e92, thalesHauteur, rectInscrit]));
  T12.cercthales = [["Cercle de Thalès : angle droit inscrit", ["angle", "aire", "decoupe", "thales-hauteur"]], ["Cercle circonscrit d'un triangle rectangle, rectangle inscrit", ["circonscrit", "circonscrit-hyp", "rect-inscrit"]], ["Tangente perpendiculaire au rayon", ["tangente-angle", "rayon", "tangentes-angle", "deux-tangentes", "e92"]]];
  C12L.cercthales = ["Angle dans le cercle de Thalès, cercle circonscrit, tangente", "Aire, angle découpé, deux tangentes (angle), côté par le rayon", "Quadrilatère OTPT', corde des points de contact (E9.2), hauteur, rectangle inscrit"];

  /* =================== trigo =================== */
  const acosForm = () => { const h = ri(6, 15), a = ri(2, h - 1), v = deg(Math.acos(a / h)), gg = g2(a, h), fr = "\\frac{" + a / gg + "}{" + h / gg + "}";
    return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + M(h) + " cm et le côté adjacent à l'angle " + M("\\alpha") + " mesure " + M(a) + " cm. Calcule " + M("\\alpha") + " (au dixième de degré).", v,
      M("\\cos\\alpha = \\frac{" + a + "}{" + h + "}" + (gg > 1 ? " = " + fr : "")) + ", " + M("\\alpha = \\cos^{-1}\\left(" + fr + "\\right) \\approx " + N(v, 1) + "°") + ".",
      { ctx: "acos", round: 0.1, fig: F([a + " cm", "", h + " cm"], "α"), guide: [GSr(M("\\cos\\alpha") + " (fraction) ?", a / h, M("\\frac{" + a + "}{" + h + "}") + "."), GSr(M("\\alpha") + " (au dixième) ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR(deg(Math.asin(a / h)), "Adjacent et hypoténuse : c'est le COSINUS."), TR(90 - v + 0.0001 + 0, "")].filter((t) => t.m) }); };
  const toboggan = () => { const L = ri(3, 8), a = ri(25, 50), v = L * sin(a);
    return Qv("Un toboggan droit de " + M(L + "\\ \\text{m}") + " de long fait un angle de " + M(a + "°") + " avec le sol. De quelle hauteur part-il (au centième, en m) ?", v,
      M("\\sin " + a + "° = \\frac{h}{" + L + "}") + ", donc " + M("h = " + L + " \\cdot \\sin " + a + "° \\approx " + N(v, 2)) + " m.", { ctx: "toboggan", round: 0.01, fig: F(["", "h ?", L + " m"], a + "°"),
        guide: [GSr("Hauteur (au centième) ?", v, M(N(v, 2)) + " m.", 0.01)], traps: [TR(L * cos(a), "La hauteur est OPPOSÉE à l'angle au sol : sinus."), TR(L * tan(a), "La longueur du toboggan est l'hypoténuse : sinus, pas tangente.")] }); };
  const ombre = () => { const H = ri(6, 30), o = ri(5, 40), v = deg(Math.atan(H / o));
    return Qv("Un arbre de " + M(H + "\\ \\text{m}") + " projette sur un sol horizontal une ombre de " + M(o + "\\ \\text{m}") + ". Sous quel angle (au-dessus de l'horizontale) voit-on le soleil depuis l'extrémité de l'ombre (au dixième de degré) ?", v,
      M("\\tan\\alpha = \\frac{" + H + "}{" + o + "}") + ", " + M("\\alpha \\approx " + N(v, 1) + "°") + ".", { ctx: "ombre", round: 0.1, fig: F([o + " m", H + " m", ""], "α"),
        guide: [GSr(M("\\tan\\alpha") + " (fraction) ?", H / o, M("\\frac{" + H + "}{" + o + "}") + "."), GSr(M("\\alpha") + " ?", v, M(N(v, 1) + "°") + ".", 0.1)], traps: [TR(90 - v, "C'est l'angle au sommet de l'arbre : l'angle cherché est au sol, à l'extrémité de l'ombre.")] }); };
  const deuxVisees = () => { for (let t = 0; t < 30; t++) { const a = ri(40, 60), b = ri(25, a - 8), d = 10 * ri(3, 10), h = (d * tan(a) * tan(b)) / (tan(a) - tan(b)); if (h > 300) continue;
      return Qv("On voit le sommet d'une tour sous un angle de " + M(a + "°") + ", puis, après avoir reculé de " + M(d + "\\ \\text{m}") + " en ligne droite (sol horizontal, au pied de la tour), sous un angle de " + M(b + "°") + ". Calcule la hauteur de la tour (au dixième, en m).", h,
        "Si " + M("x") + " est la première distance au pied : " + M("h = x \\tan " + a + "° = (x + " + d + ")\\tan " + b + "°") + ", donc " + M("x = \\frac{" + d + " \\tan " + b + "°}{\\tan " + a + "° - \\tan " + b + "°} \\approx " + N(h / tan(a), 2)) + " m et " + M("h \\approx " + N(h, 1)) + " m.",
        { ctx: "deux-visees", round: 0.1, guide: [GSr("Première distance au pied de la tour (au centième, en m) ?", h / tan(a), M(N(h / tan(a), 2)) + ".", 0.05), GSr("Hauteur (au dixième, en m) ?", h, M(N(h, 1)) + ".", 0.1)], traps: [TR(d * tan(b), "La distance de " + d + " m n'est pas la distance au pied de la tour."), TR(d * tan(a), "Il faut deux équations : la tour est vue de deux endroits.")] }); } return null; };
  const perimTri = () => { const c = ri(6, 20), a = ri(20, 70), x = c * sin(a), y = c * cos(a), P = c + x + y;
    return Qv("Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AB = " + c) + " cm et " + M("\\widehat{A} = " + a + "°") + ". Calcule son périmètre (au dixième, en cm).", P,
      M("BC = " + c + " \\sin " + a + "° \\approx " + N(x, 2)) + ", " + M("AC = " + c + " \\cos " + a + "° \\approx " + N(y, 2)) + " ; périmètre " + M("\\approx " + N(P, 1)) + " cm.", { ctx: "perimetre-trig", round: 0.1,
        guide: [GSr(M("BC") + " (au centième) ?", x, M(N(x, 2)) + ".", 0.01), GSr(M("AC") + " (au centième) ?", y, M(N(y, 2)) + ".", 0.01), GSr("Périmètre (au dixième) ?", P, M(N(P, 1)) + ".", 0.1)], traps: [TR(x + y, "Le périmètre compte aussi l'hypoténuse.")] }); };
  /* 13.12 (/contenu, audit 1re, volume de « hauteur ou distance avec un angle » (1.GE.06a) et « relier une pente et un
     angle » (1.GE.06b), 5 formes chacune) : N1 sur la figure (angle d'élévation, fil de cerf-volant) ; N2 angle de
     dépression (il est à l'horizontale, en haut : alternes-internes), pente lue le long de la route, comparer une pente en %
     et un angle ; N3 sans figure : rampe pour fauteuil roulant (norme 6 %), sentier en deux tronçons (pente moyenne). */
  const elevation = () => { const d = 5 * ri(3, 12), a = ri(20, 55), v = d * tan(a);
    return Qv("Depuis le sol, à " + M(d + "\\ \\text{m}") + " du pied d'un pylône, on voit son sommet sous un angle d'élévation de " + M(a + "°") + ". Quelle est la hauteur du pylône (au dixième, en m) ?", v,
      M("\\tan " + a + "° = \\frac{h}{" + d + "}") + ", donc " + M("h = " + d + " \\cdot \\tan " + a + "° \\approx " + N(v, 1)) + " m.", { ctx: "elevation", round: 0.1, fig: F([d + " m", "h ?", ""], a + "°"),
        guide: [GSr("Côté opposé et côté adjacent : tangente. Hauteur (au dixième) ?", v, M(N(v, 1)) + " m.", 0.1)], traps: [TR(d * sin(a), "On connaît le côté ADJACENT (au sol) : tangente, pas sinus."), TR(d / tan(a), "h = d · tan α (on multiplie).")] }); };
  const cerfVolant = () => { const L = 5 * ri(6, 16), a = ri(28, 62), v = L * sin(a);
    return Qv("Le fil tendu d'un cerf-volant mesure " + M(L + "\\ \\text{m}") + " et fait un angle de " + M(a + "°") + " avec le sol (horizontal). À quelle hauteur au-dessus de la main vole le cerf-volant (au dixième, en m) ?", v,
      M("\\sin " + a + "° = \\frac{h}{" + L + "}") + ", donc " + M("h = " + L + " \\cdot \\sin " + a + "° \\approx " + N(v, 1)) + " m.", { ctx: "cerf-volant", round: 0.1, fig: F(["", "h ?", L + " m"], a + "°"),
        guide: [GSr("Le fil est l'hypoténuse : sinus. Hauteur (au dixième) ?", v, M(N(v, 1)) + " m.", 0.1)], traps: [TR(L * cos(a), "La hauteur est OPPOSÉE à l'angle : sinus."), TR(L * tan(a), "Le fil est l'hypoténuse : sinus, pas tangente.")] }); };
  const depression = () => { const H = ri(25, 90), a = ri(8, 25), v = H / tan(a);
    return Qv("Du haut d'une falaise de " + M(H + "\\ \\text{m}") + ", on voit un bateau sous un angle de dépression de " + M(a + "°") + " (angle entre l'horizontale et la direction du bateau). À quelle distance du pied de la falaise se trouve le bateau (au mètre près) ?", v,
      "L'angle de dépression et l'angle d'élévation vu du bateau sont alternes-internes (horizontales parallèles) : au bateau, l'angle vaut " + M(a + "°") + ". " + M("\\tan " + a + "° = \\frac{" + H + "}{d}") + ", " + M("d = \\frac{" + H + "}{\\tan " + a + "°} \\approx " + N(v, 0)) + " m.",
      { ctx: "depression", round: 1, guide: [GS("L'angle au bateau (entre la mer et la visée) mesure ?", a, M(a + "°") + " (alternes-internes avec l'angle de dépression)."), GSr("Distance (au mètre) ?", v, M(N(v, 0)) + " m.", 1)],
        traps: [TR(H * tan(a), "La hauteur est opposée à l'angle au bateau : d = H / tan α."), TR(H / tan(90 - a), "L'angle de dépression se mesure depuis l'horizontale : au bateau, l'angle vaut aussi " + a + "°.")] }); };
  const panneauRoute = () => { const p = pk([6, 8, 10, 12, 15, 18]), L = 50 * ri(4, 20), a = deg(Math.atan(p / 100)), v = L * sin(a);
    return Qv("Un panneau indique une pente de " + M(p + "\\,\\%") + ". Une cycliste parcourt " + M(L + "\\ \\text{m}") + " sur la route (le long de la pente). De combien de mètres s'est-elle élevée (au dixième) ?", v,
      "Pente " + M(p + "\\,\\% = \\tan\\alpha") + " : " + M("\\alpha \\approx " + N(a, 2) + "°") + ". Les " + M(L) + " m sont l'hypoténuse : " + M("h = " + L + " \\cdot \\sin\\alpha \\approx " + N(v, 1)) + " m.",
      { ctx: "panneau-route", round: 0.1, guide: [GSr("Angle de la route (au centième de degré) ?", a, M("\\tan^{-1}(0{,}" + String(p).padStart(2, "0") + ") \\approx " + N(a, 2) + "°") + ".", 0.01), GSr("Élévation (au dixième) ?", v, M(N(v, 1)) + " m.", 0.1)],
        traps: [TR((L * p) / 100, "La pente est un rapport à la distance HORIZONTALE ; ici, les " + L + " m sont mesurés le long de la route."), TR(L * cos(a), "Le dénivelé est opposé à l'angle : sinus.")] }); };
  const comparerPentes = () => { for (let t = 0; t < 30; t++) { const p = pk([9, 11, 14, 17, 21, 24]), b = ri(5, 14), a = deg(Math.atan(p / 100)); if (Math.abs(a - b) < 0.6) continue;
      const m = Math.max(a, b);
      return Qv("Route A : pente de " + M(p + "\\,\\%") + ". Route B : elle fait un angle de " + M(b + "°") + " avec l'horizontale. Quelle est la plus raide ? Donne l'angle avec l'horizontale de la plus raide (au dixième de degré).", m,
        "Route A : " + M("\\tan\\alpha = 0{,}" + String(p).padStart(2, "0")) + ", " + M("\\alpha \\approx " + N(a, 1) + "°") + " ; route B : " + M(b + "°") + " (pente " + M("\\tan " + b + "° \\approx " + N(100 * tan(b), 1) + "\\,\\%") + "). La plus raide : " + (a > b ? "A" : "B") + ", " + M(N(m, 1) + "°") + ".",
        { ctx: "comparer-pentes", round: 0.1, guide: [GSr("Angle de la route A (au dixième de degré) ?", a, M(N(a, 1) + "°") + ".", 0.1), GSr("Angle de la plus raide ?", m, M(N(m, 1) + "°") + ".", 0.1)],
          traps: [TR(p, "Une pente en % n'est pas un angle en degrés : α = tan⁻¹(" + p + " / 100)."), TR(Math.min(a, b), "C'est la moins raide.")] }); } return null; };
  const rampeNorme = () => { const h = pk([0.36, 0.42, 0.48, 0.54, 0.6, 0.72, 0.84]), p = 6, x = h / 0.06, L = Math.hypot(x, h);
    return Qv("Une rampe pour fauteuil roulant doit avoir une pente d'au plus " + M(p + "\\,\\%") + ". Elle doit permettre de monter une marche de " + M(N(h * 100, 0) + "\\ \\text{cm}") + ". Quelle est la longueur minimale de la rampe, mesurée le long de la pente (au centimètre, en m) ? (Pas de figure : fais un croquis.)", L,
      "Pente " + M("6\\,\\% = \\frac{" + N(h, 2) + "}{x}") + " : distance horizontale " + M("x = \\frac{" + N(h, 2) + "}{0{,}06} = " + N(x, 2)) + " m. La rampe est l'hypoténuse : " + M("\\sqrt{" + N(x, 2) + "^2 + " + N(h, 2) + "^2} \\approx " + N(L, 2)) + " m (ou " + M("\\alpha = \\tan^{-1}(0{,}06)") + ", " + M("L = \\frac{" + N(h, 2) + "}{\\sin\\alpha}") + ").",
      { ctx: "rampe-norme", round: 0.01, guide: [GS("Plan : la pente donne d'abord la distance HORIZONTALE, puis la rampe est l'hypoténuse. Hauteur en m ?", h, M(N(h, 2)) + " m."), GSr("Distance horizontale (en m) ?", x, M(N(x, 2)) + " m.", 0.01), GSr("Longueur de la rampe (au centimètre) ?", L, M(N(L, 2)) + " m.", 0.01)],
        traps: [TR(h * 100 / 6, "Convertis la hauteur en mètres : " + M(N(h * 100, 0)) + " cm = " + M(N(h, 2)) + " m."), TR(h * 0.06, "Pente = hauteur ÷ horizontale : horizontale = hauteur ÷ 0,06.")] }); };
  const deuxPentes = () => { for (let t = 0; t < 30; t++) { const d1 = 100 * ri(4, 12), d2 = 100 * ri(3, 10), p1 = pk([8, 10, 12, 15]), p2 = pk([18, 20, 22, 25]); const H = (d1 * p1 + d2 * p2) / 100, a = deg(Math.atan(H / (d1 + d2)));
      return Qv("Un sentier monte d'abord à " + M(p1 + "\\,\\%") + " sur " + M(nb(d1) + "\\ \\text{m}") + " mesurés à l'horizontale, puis à " + M(p2 + "\\,\\%") + " sur " + M(nb(d2) + "\\ \\text{m}") + " à l'horizontale. Quel angle avec l'horizontale ferait un sentier rectiligne reliant le départ et l'arrivée (au dixième de degré) ? (Pas de figure : fais un croquis.)", a,
        "Dénivelés : " + M(nb(d1) + " \\cdot 0{,}" + String(p1).padStart(2, "0") + " = " + N(d1 * p1 / 100, 0)) + " m et " + M(nb(d2) + " \\cdot 0{,}" + String(p2).padStart(2, "0") + " = " + N(d2 * p2 / 100, 0)) + " m, en tout " + M(N(H, 0)) + " m pour " + M(nb(d1 + d2)) + " m à l'horizontale : " + M("\\tan\\alpha = \\frac{" + N(H, 0) + "}{" + nb(d1 + d2) + "}") + ", " + M("\\alpha \\approx " + N(a, 1) + "°") + ".",
        { ctx: "deux-pentes", round: 0.1, guide: [GS("Plan : dénivelé total, puis distance horizontale totale, puis l'angle. Dénivelé total (en m) ?", H, M(N(H, 0)) + " m."), GS("Distance horizontale totale (en m) ?", d1 + d2, M(nb(d1 + d2)) + " m."), GSr(M("\\alpha") + " (au dixième de degré) ?", a, M(N(a, 1) + "°") + ".", 0.1)],
          traps: [TR(deg(Math.atan((p1 + p2) / 200)), "On ne fait pas la moyenne des deux pentes : les tronçons n'ont pas la même longueur."), TR((d1 * p1 + d2 * p2) / (d1 + d2), "C'est la pente moyenne en % ; on demande l'angle.")] }); } return null; };
  add("trigo", 1, O("trigo", 1, "tan-opp", "cos-adj", "sin-opp").concat([acosForm, toboggan, elevation, cerfVolant], O("trigo", 2, "asin", "atan"))); /* 13.12 (/contenu, audit 1re) : asin, atan N2 → N1 (une touche, comme acos) ; echelle N3 → N2 (une étape) ; N3 sans figure (grille géométrie : croquis) */
  add("trigo", 2, O("trigo", 2, "erreur", "hyp").concat([ombre, depression, panneauRoute, comparerPentes], O("trigo", 3, "echelle")));
  add("trigo", 3, N3S(O("trigo", 3, "route", "immeuble").concat([deuxVisees, perimTri, rampeNorme, deuxPentes])));
  T12.trigo = [["Calculer un côté (sinus, cosinus, tangente)", ["tan-opp", "cos-adj", "sin-opp", "hyp", "erreur", "perimetre-trig"]], ["Calculer un angle", ["acos", "asin", "atan", "route"]], ["Problèmes (toboggan, ombre, échelle, immeuble, deux visées, élévation, dépression)", ["toboggan", "ombre", "echelle", "immeuble", "deux-visees", "elevation", "cerf-volant", "depression"]], ["Pente en % et angle (calculatrice)", ["panneau-route", "comparer-pentes", "rampe-norme", "deux-pentes"]]];
  C12L.trigo = ["Un côté par sin, cos, tan ; angle par le cosinus ; toboggan, élévation, cerf-volant", "Angle par sin ou tan, hypoténuse, erreur, angle du soleil, dépression, pente le long de la route, comparer deux pentes", "Route, échelle, immeuble, deux visées (E10.1), périmètre, rampe aux normes, sentier en deux tronçons"];

  /* =================== trigexact =================== */
  const complExact = () => { const [f, a, g] = pk([["\\sin", 60, "\\cos"], ["\\cos", 60, "\\sin"], ["\\sin", 30, "\\cos"], ["\\cos", 45, "\\sin"], ["\\sin", 20, "\\cos"], ["\\cos", 35, "\\sin"], ["\\tan", 25, "\\tan"]]), v = 90 - a, inv = f === "\\tan";
    return Qv("Complète avec un angle aigu : " + M(f + " " + a + "° = " + (inv ? "\\frac{1}{\\tan \\square}" : g + " \\square")) + ". Quel angle (en degrés) ?", v,
      "Dans un triangle rectangle, les deux angles aigus sont complémentaires ; le côté opposé à l'un est adjacent à l'autre : " + M(f + " " + a + "° = " + (inv ? "\\frac{1}{\\tan " + v + "°}" : g + " " + v + "°")) + " : l'angle cherché vaut " + M(v + "°") + ".",
      { ctx: "complementaire", guide: [GS("Angle complémentaire de " + M(a + "°") + " ?", v, M(v + "°") + ".")], traps: [TR(a, (inv ? "tan α = 1/tan(90° − α)" : f + " et " + g + " échangent les angles complémentaires") + ", pas le même angle.")] }); };
  const calcExact = () => { const T = pk([[["\\sin^2 45°", 0.5], ["\\cos 60°", 0.5], ["\\tan 45°", 1]], [["\\cos^2 30°", 0.75], ["\\sin 30°", 0.5], ["\\tan^2 60°", 3]], [["\\sin^2 60°", 0.75], ["\\cos^2 45°", 0.5], ["\\tan^2 30°", 1 / 3]]]), op = pk([0, 1]);
    const v = op ? T[0][1] + T[1][1] * T[2][1] : T[0][1] - T[1][1] + T[2][1], ex = op ? T[0][0] + " + " + T[1][0] + " \\cdot " + T[2][0] : T[0][0] + " - " + T[1][0] + " + " + T[2][0];
    return Qv("Calcule sans calculatrice (valeur exacte) : " + M(ex) + ".", v, "Valeurs exactes : " + T.map((x) => M(x[0] + " = " + rT(x[1]))).join(", ") + " ; " + M("= " + rT(v)) + ".",
      { ctx: "calcul-exact", guide: T.map((x) => GS(M(x[0]) + " = ?", x[1], M(rT(x[1])) + ".")).concat([GS("Résultat ?", v, M(rT(v)) + ".")]), traps: [] }); };
  const tanParCos = () => { const [p, q] = pk([[1, 3], [1, 2], [2, 3], [1, 4], [2, 5], [3, 4]]), s2 = q * q - p * p, v = Math.sqrt(s2) / p;
    return Qv("L'angle " + M("\\alpha") + " est aigu et " + M("\\cos\\alpha = \\frac{" + p + "}{" + q + "}") + ". Calcule la valeur exacte de " + M("\\tan\\alpha") + " (touche √).", v,
      "Triangle rectangle d'adjacent " + M(p) + " et d'hypoténuse " + M(q) + " : opposé " + M("\\sqrt{" + q * q + " - " + p * p + "} = \\sqrt{" + s2 + "}") + " ; " + M("\\tan\\alpha = " + (p === 1 ? "\\sqrt{" + s2 + "}" : "\\frac{\\sqrt{" + s2 + "}}{" + p + "}")) + ".",
      { ctx: "tan-par-cos", radical: true, guide: [GS("Côté opposé (valeur exacte) ?", Math.sqrt(s2), M("\\sqrt{" + s2 + "}") + "."), GS(M("\\tan\\alpha") + " ?", v, M(p === 1 ? "\\sqrt{" + s2 + "}" : "\\frac{\\sqrt{" + s2 + "}}{" + p + "}") + ".")], traps: [TR(Math.sqrt(s2) / q, "C'est sin α ; tan α = opposé / adjacent."), TR(p / Math.sqrt(s2), "tan α = opposé / adjacent, pas l'inverse.")] }); };
  add("trigexact", 1, O("trigexact", 1, "sin30", "cos45", "pente-45", "pente-30", "pente-60").concat([complExact]));
  add("trigexact", 2, O("trigexact", 2, "pythagore-trig", "sin60", "angle-pente").concat([calcExact]));
  /* 13.12 (/contenu, audit 1re, vrais N3) : triangle isocèle d'angle au sommet 120°, sans figure (hauteur à tracer). */
  const iso120 = () => { const s = pk([2, 4, 6, 8, 10, 12]), b = s * Math.sqrt(3);
    return Qv("Un triangle isocèle a deux côtés de " + M(s) + " cm qui forment un angle de " + M("120°") + ". Calcule la longueur de sa base (valeur exacte, touche √, en cm). (Pas de figure : fais un croquis.)", b,
      "La hauteur issue du sommet partage le triangle en deux triangles rectangles d'angle " + M("60°") + " au sommet. Demi-base " + M(s + " \\cdot \\sin 60° = " + s + " \\cdot \\frac{\\sqrt{3}}{2} = " + (s === 2 ? "" : s / 2) + "\\sqrt{3}") + " ; base " + M((s === 1 ? "" : s) + "\\sqrt{3}") + " cm.",
      { ctx: "iso-120", radical: true, guide: [GS("Plan : tracer la hauteur issue du sommet ; elle coupe l'angle de 120° en deux. Angle au sommet de chaque triangle rectangle (en degrés) ?", 60, M("60°") + "."), GSr("Demi-base (" + M(s + " \\sin 60°") + ") ?", b / 2, M((s === 2 ? "" : s / 2) + "\\sqrt{3}") + ".", 0.01), GSr("Base ?", b, M(s + "\\sqrt{3}") + " cm.", 0.01)],
        traps: [TR(b / 2, "C'est la demi-base : double-la."), TR(s, "Le triangle n'est pas équilatéral (angle de 120°)."), TR(2 * s * 0.5, "La demi-base est opposée à l'angle de 60° : sinus, pas cosinus.")] }); };
  add("trigexact", 3, N3S(O("trigexact", 3, "tan30", "denivele", "aire-equi").concat([tanParCos, iso120]))); /* 13.12 (/contenu, audit 1re) : N3 sans figure (grille géométrie : croquis) */
  T12.trigexact = [["Valeurs exactes à 30°, 45°, 60°", ["sin30", "cos45", "sin60", "tan30", "aire-equi", "calcul-exact", "iso-120"]], ["Pente en % et angle", ["pente-45", "pente-30", "pente-60", "angle-pente", "denivele"]], ["Relations : angles complémentaires, sin² + cos² = 1", ["complementaire", "pythagore-trig", "tan-par-cos"]]];
  C12L.trigexact = ["sin 30°, cos 45°, pentes, angles complémentaires", "sin² + cos² = 1, sin 60°, angle d'une pente, calcul exact", "tan 30°, dénivelé, aire de l'équilatéral, tan par le cosinus"];

  /* =================== trigrel =================== */
  const complSimple = () => { const v = pk([0.28, 0.6, 0.8, 0.96, 0.35, 0.45]), f = pk(["sin", "cos"]), g = f === "sin" ? "cos" : "sin";
    return Qv("Pour un angle aigu " + M("\\alpha") + ", " + M("\\" + f + "\\alpha = " + N(v, 2)) + ". Que vaut " + M("\\" + g + "(90° - \\alpha)") + " ?", v,
      "Dans un triangle rectangle, l'autre angle aigu vaut " + M("90° - \\alpha") + " ; le côté opposé à l'un est adjacent à l'autre : " + M("\\" + g + "(90° - \\alpha) = \\" + f + "\\alpha = " + N(v, 2)) + ".",
      { ctx: "complement-simple", guide: [GS(M("\\" + g + "(90° - \\alpha)") + " = ?", v, M(N(v, 2)) + ".")], traps: [TR(Math.sqrt(1 - v * v), "Ce serait " + g + " α ; ici l'angle est 90° − α.")] }); };
  const complCalc = () => { const [p, q, r] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), s = p / r, c = q / r, v = s * s + c, vn = p * p + q * r, vd = r * r, vg = g2(vn, vd), vT = "\\frac{" + vn / vg + "}{" + vd / vg + "}";
    return Qv("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = \\frac{" + p + "}{" + r + "}") + ". Calcule " + M("\\sin\\alpha \\cdot \\cos(90° - \\alpha) + \\cos\\alpha") + " (fraction).", v,
      M("\\cos(90° - \\alpha) = \\sin\\alpha = \\frac{" + p + "}{" + r + "}") + " et " + M("\\cos\\alpha = \\sqrt{1 - \\frac{" + p * p + "}{" + r * r + "}} = \\frac{" + q + "}{" + r + "}") + " : " + M("\\frac{" + p * p + "}{" + r * r + "} + \\frac{" + q + "}{" + r + "} = " + vT) + ".",
      { ctx: "complement-calc", guide: [GS(M("\\cos(90° - \\alpha)") + " ?", s, M("\\frac{" + p + "}{" + r + "}") + "."), GS(M("\\cos\\alpha") + " ?", c, M("\\frac{" + q + "}{" + r + "}") + "."), GS("Résultat ?", v, M(vT) + ".")], traps: [TR(s * c + c, "cos(90° − α) = sin α, pas cos α.")] }); };
  const sommeSinCos = () => { const [p, q, r] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), S = (p + q) / r, big = q / r;
    return Qv("L'angle " + M("\\alpha") + " est aigu, " + M("\\sin\\alpha + \\cos\\alpha = \\frac{" + (p + q) + "}{" + r + "}") + " et " + M("\\sin\\alpha > \\cos\\alpha") + ". Calcule " + M("\\sin\\alpha") + " (fraction).", big,
      "Avec " + M("s = \\sin\\alpha") + " : " + M("\\cos\\alpha = \\frac{" + (p + q) + "}{" + r + "} - s") + " et " + M("s^2 + \\left(\\frac{" + (p + q) + "}{" + r + "} - s\\right)^2 = 1") + ", soit " + M("s = \\frac{" + p + "}{" + r + "}") + " ou " + M("s = \\frac{" + q + "}{" + r + "}") + " ; comme " + M("\\sin\\alpha > \\cos\\alpha") + " : " + M("\\sin\\alpha = \\frac{" + q + "}{" + r + "}") + ".",
      { ctx: "somme-sin-cos", guide: [GS("Produit " + M("\\sin\\alpha \\cos\\alpha") + " (développe " + M("(\\sin\\alpha + \\cos\\alpha)^2") + ") ?", (p * q) / (r * r), M("\\frac{(" + (p + q) + "/" + r + ")^2 - 1}{2} = " + rT((p * q) / (r * r))) + "."), GS(M("\\sin\\alpha") + " ?", big, M("\\frac{" + q + "}{" + r + "}") + ".")], traps: [TR(p / r, "C'est la plus petite des deux valeurs : cos α."), TR(S / 2, "sin α et cos α ne sont pas égaux.")] }); };
  add("trigrel", 1, O("trigrel", 1, "cos-vers-sin", "tan-quotient", "sin-vers-cos").concat([complSimple], O("trigrel", 2, "exacte"))); /* 13.12 (/contenu, audit 1re) : exacte (une relation) N2 → N1, decimal (carré d'un décimal, sur papier) N1 → N2 */
  add("trigrel", 2, O("trigrel", 2, "sin-vers-tan", "tan-vers-cos", "tan-vers-sin", "v27-trig-tri").concat([complCalc], O("trigrel", 1, "decimal")));
  /* 18.12 (/contenu N3 1re, MUST 3) : vrais N3 de trigrel (rapport tools/archive/contenu_n3_1c_18-12.md) : sans figure, plan en 1re étape. */
  const PLN = (f, good, b1, b2) => () => { const q = f(); if (!q) return null; const o = [good, b1, b2].map((t) => [R.rand(), t]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = o.indexOf(good) + 1;
    q.guide = [{ ask: "Plan ? Tape " + o.map((t, i) => (i + 1) + " pour « " + t + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: "On " + good + "." }].concat(q.guide || []); return q; };
  /* clôture d'un jardin en triangle rectangle : tan α donné, hypoténuse donnée → cos, sin, côtés, périmètre */
  const tanPerim = () => { for (let t = 0; t < 40; t++) { const [p0, q0, r] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), sw = R.rand() < 0.5, p = sw ? q0 : p0, q = sw ? p0 : q0, h = pk([6, 8, 10, 12, 15, 18, 20, 26, 34, 8.5, 12.5]), v = (h * (p + q + r)) / r;
      if (Math.abs(v * 100 - Math.round(v * 100)) > 1e-6 || Number.isInteger(h / r) && R.rand() < 0.7) continue; const ad = (h * q) / r, op = (h * p) / r;
      const [obj, quoi] = pk([["Un jardin a la forme d'un triangle rectangle", "Quelle longueur de clôture (en m) faut-il pour en faire le tour ?"], ["Une voile de bateau a la forme d'un triangle rectangle", "Quelle longueur de ruban (en m) faut-il pour border tout son tour ?"], ["Un panneau de signalisation a la forme d'un triangle rectangle", "Quel est son périmètre (en m) ?"]]);
      return Qv(obj + ". Son plus grand côté mesure " + M(D(h) + "\\ \\text{m}") + " et l'un de ses angles aigus, " + M("\\alpha") + ", vérifie " + M("\\tan\\alpha = \\frac{" + p + "}{" + q + "}") + ". " + quoi, v,
        M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}") + " et " + M("\\sin^2\\alpha + \\cos^2\\alpha = 1") + " donnent " + M("\\cos\\alpha = \\frac{" + q + "}{" + r + "}") + " et " + M("\\sin\\alpha = \\frac{" + p + "}{" + r + "}") + " (triangle " + p + "–" + q + "–" + r + "). Côtés de l'angle droit : " + M(D(h) + " \\cdot \\frac{" + q + "}{" + r + "} = " + D(ad)) + " et " + M(D(h) + " \\cdot \\frac{" + p + "}{" + r + "} = " + D(op)) + " ; périmètre " + M(D(h) + " + " + D(ad) + " + " + D(op) + " = " + D(v)) + " m.",
        { ctx: "tan-perimetre", guide: [GS(M("\\cos\\alpha") + " = ? (fraction)", q / r, M("\\frac{" + q + "}{" + r + "}") + " (avec " + M("\\sin\\alpha = \\frac{" + p + "}{" + q + "}\\cos\\alpha") + " et " + M("\\sin^2\\alpha + \\cos^2\\alpha = 1") + ")."), GS("Côté adjacent à " + M("\\alpha") + " (m) ?", ad, M(D(h) + " \\cdot \\cos\\alpha = " + D(ad)) + "."), GS("Côté opposé à " + M("\\alpha") + " (m) ?", op, M(D(h) + " \\cdot \\sin\\alpha = " + D(op)) + "."), GS("Périmètre (m) ?", v, M(D(v)) + ".")],
          traps: [TR(ad + op, "Le tour complet compte aussi le plus grand côté."), TR(h + (h * p) / q + (h * r) / q, "Le plus grand côté est l'hypoténuse, pas le côté adjacent à " + M("\\alpha") + "."), TR(h + p + q, M(p) + " et " + M(q) + " donnent seulement le rapport des côtés : il faut les longueurs réelles.")] }); } return null; };
  /* angles complémentaires : sin α donné (non pythagoricien) → tan β exact, β = 90° − α */
  const tanCompl = () => { for (let t = 0; t < 40; t++) { const q = ri(3, 9), p = ri(1, q - 1); if (g2(p, q) !== 1 || Number.isInteger(Math.sqrt(q * q - p * p))) continue; const r = q * q - p * p; let k = 1, m = r; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; }
      const g = g2(k, p), kk = k / g, pp = p / g, ex = (kk === 1 ? "" : kk) + "\\sqrt{" + m + "}", exf = pp === 1 ? ex : "\\frac{" + ex + "}{" + pp + "}", v = Math.sqrt(r) / p, rp = p === 1 ? "\\sqrt{" + r + "}" : "\\frac{\\sqrt{" + r + "}}{" + p + "}", cS = "\\frac{" + (k === 1 ? "" : k) + "\\sqrt{" + m + "}}{" + q + "}";
      return Qv("Dans un triangle rectangle, " + M("\\alpha") + " et " + M("\\beta") + " sont les deux angles aigus, et " + M("\\sin\\alpha = \\frac{" + p + "}{" + q + "}") + ". Calcule la valeur exacte de " + M("\\tan\\beta") + ".", v,
        M("\\cos\\alpha = \\sqrt{1 - \\frac{" + p * p + "}{" + q * q + "}} = \\frac{\\sqrt{" + r + "}}{" + q + "}" + (k > 1 ? " = " + cS : "")) + ". " + M("\\beta = 90° - \\alpha") + ", donc " + M("\\tan\\beta = \\frac{\\sin\\beta}{\\cos\\beta} = \\frac{\\cos\\alpha}{\\sin\\alpha} = " + rp + (rp !== exf ? " = " + exf : "")) + ".",
        { ctx: "tan-complement", radical: true, canon: (kk === 1 ? "" : kk) + "sqrt(" + m + ")" + (pp === 1 ? "" : "/" + pp), guide: [GSR(M("\\cos\\alpha") + " = ? (valeur exacte)", Math.sqrt(r) / q, M(cS) + "."), GS(M("\\cos\\beta") + " = ?", p / q, M("\\cos\\beta = \\sin\\alpha = \\frac{" + p + "}{" + q + "}") + " (angles complémentaires)."), GSR(M("\\tan\\beta") + " = ? (valeur exacte)", v, M(exf) + " (" + M("\\sin\\beta = \\cos\\alpha") + ", " + M("\\cos\\beta = \\sin\\alpha") + ").")],
          traps: [TR(p / Math.sqrt(r), "C'est " + M("\\tan\\alpha") + " ; pour " + M("\\beta = 90° - \\alpha") + ", sinus et cosinus s'échangent."), TR(Math.sqrt(r) / q, "C'est " + M("\\cos\\alpha") + ", c'est-à-dire " + M("\\sin\\beta") + " ; divise encore par " + M("\\cos\\beta") + "."), TR(r / p, "Prends la racine : " + M("\\cos^2\\alpha = \\frac{" + r + "}{" + q * q + "}") + ".")] }); } return null; };
  add("trigrel", 3, O("trigrel", 3, "tan-entier-sin", "simplifier", "tan-entier-cos", "complementaire").concat([sommeSinCos, PLN(tanPerim, "trouver " + M("\\cos\\alpha") + " et " + M("\\sin\\alpha") + " avec " + M("\\tan\\alpha") + ", puis les côtés, puis le périmètre", "multiplier l'hypoténuse par " + M("\\tan\\alpha"), "additionner les nombres de la fraction"),
    PLN(tanCompl, "calculer " + M("\\cos\\alpha") + ", puis utiliser " + M("\\beta = 90° - \\alpha") + " : " + M("\\tan\\beta = \\frac{\\cos\\alpha}{\\sin\\alpha}"), "calculer " + M("\\tan\\alpha"), "prendre " + M("\\tan\\beta = 1 - \\tan\\alpha"))])); /* 18.12 : vrais N3 (contenu_n3_1c_18-12.md) */
  T12.trigrel = [["sin² + cos² = 1", ["decimal", "cos-vers-sin", "sin-vers-cos", "exacte", "somme-sin-cos", "tan-perimetre"]], ["tan = sin / cos (triangle auxiliaire)", ["tan-quotient", "sin-vers-tan", "tan-vers-cos", "tan-vers-sin", "v27-trig-tri", "tan-entier-sin", "tan-entier-cos"]], ["Angles complémentaires, simplifier", ["complement-simple", "complement-calc", "simplifier", "complementaire", "tan-complement"]]];
  C12L.trigrel = ["cos par sin, sin par cos, tan = sin/cos, cos(90° − α)", "Valeur exacte, tan par sin, cos et sin par tan, complémentaire", "tan entier, simplifier, tan(90° − α), sin + cos connu"];

  globalThis.TRIG12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
  globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
  for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => TRIG12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
  const getter = (O2, id, v12) => { if (!O2) return; const d0 = Object.getOwnPropertyDescriptor(O2, id), prev = () => (d0 ? (d0.get ? d0.get.call(O2) : d0.value) : undefined);
    Object.defineProperty(O2, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O2, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();
// @chapitre ineq2 eq2disc polyop factor2 probeq2 — formes MA2 (après les chapitres 6 et 7) (08.12, chapitres à la demande : build.py)
/* 06.12 (enseignant : « fais en sorte que le niveau avancé se différencie TOUJOURS du niveau de base ») : formes réservées au
   MA2 de 1re (VARX f.ma2, src/engine.js : jamais tirées pour MA1 ni pour un profil sans choix), modelées sur l'épreuve 1MA2
   (tools/niveau_1c.md : E6.1, E6.2, E7.2, E7.3, E3.4 / E7.5). Niveau 3 : une fois sur deux la forme commune, une fois sur
   deux la forme MA2 (MA1 reçoit exactement ce qu'il recevait). ctx = une technique existante (TECH, Jour J). */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined" || typeof signSet === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const isInt = (v) => Math.abs(v - Math.round(v)) < 1e-9, rT = (v) => ratT(v);
  const L = (a, b, v = "x") => (a === 1 ? "" : a === -1 ? "-" : a) + v + (b ? (b > 0 ? " + " + b : " - " + -b) : "");
  const xm = (r) => (r > 0 ? "x - " + rT(r) : "x + " + rT(-r));
  const setT = (vs) => M("S = \\{" + vs.slice().sort((a, b) => a - b).map(rT).join(" \\,;\\, ") + "\\}");
  const ASK = " Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
  const TR = (v, m) => ({ v, m }), TSet = (vals, m) => ({ spec: { kind: "set", values: vals }, m });
  const Qv = (q, value, sol, o) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx });
  const GS = (ask, v, sol) => ({ ask, spec: { kind: "value", value: v }, sol });
  const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: vals }, sol });
  const GX = (ask, expr, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol });
  const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" }, FLIP = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };

  /* E7.3 (1MA2 ex. 4c) « 6x + 5 > 8x² » : trinôme à coefficient a ≠ 1, zéros fractionnaires, écrit dans le désordre */
  const ineqDesordre = () => { for (let t = 0; t < 80; t++) { const a = pk([4, 6, 8, 9, 10, 12]), dv = [2, 3, 4, 5, 6].filter((d) => a % d === 0).concat([1]);
      const r1 = nz(-6, 6) / pk(dv), r2 = nz(-6, 6) / pk(dv); if (r1 >= r2 || (isInt(r1) && isInt(r2))) continue;
      const b = -a * (r1 + r2), c = a * r1 * r2; if (!isInt(b) || !isInt(c) || Math.round(b) === 0 || Math.round(c) === 0 || Math.abs(b) > 30 || Math.abs(c) > 40) continue;
      const B = Math.round(b), C = Math.round(c), op = pk(Object.keys(OPT)), f = (x) => a * (x - r1) * (x - r2), ivs = signSet(f, [r1, r2], [], FLIP[op]);
      // a x² + Bx + C (op') 0  ⇔  −Bx − C (op) a x²
      return { q: "Résous " + M(L(-B, -C) + " " + OPT[op] + " " + a + "x^2") + ".", spec: solsetSpec(ivs), canon: SolSet.show(ivs, false), ctx: "coef-a",
        sol: "Tout du même côté : " + M(a + "x^2 " + (B > 0 ? "+ " : "- ") + Math.abs(B) + "x " + (C > 0 ? "+ " : "- ") + Math.abs(C) + " " + OPT[FLIP[op]] + " 0") + ". " + M("\\Delta = " + (B * B - 4 * a * C)) + ", zéros " + M(rT(r1)) + " et " + M(rT(r2)) + " ; " + M("a = " + a + " > 0") + " : négatif entre les zéros. " + M("S = " + SolSet.show(ivs)) + ".",
        guide: [GS("Tout à gauche, sous la forme " + M(a + "x^2 + bx + c") + " : que vaut " + M("b") + " ?", B, M("b = " + B) + "."), GSet("Zéros du trinôme ?", [r1, r2], setT([r1, r2]) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
        traps: [{ spec: solsetSpec(signSet((x) => -f(x), [r1, r2], [], FLIP[op])), m: "En passant " + M(a + "x^2") + " à gauche, le trinôme a " + M("a = " + a + " > 0") + " : il est négatif ENTRE ses zéros." }, { spec: solsetSpec(signSet((x) => a * (x + r1) * (x + r2), [-r2, -r1], [], FLIP[op])), m: "Vérifie le signe des zéros : remplace " + M("x") + " par " + M(rT(r1)) + " dans le trinôme, il doit s'annuler." }] }; } return null; };
  /* E7.2 (1MA2 ex. 3b) « 2(x − 1)² = 3x − 2 » : développer, tout d'un côté, Δ, deux solutions dont une fraction */
  const eqCarreDev = () => { for (let t = 0; t < 80; t++) { const a = pk([2, 3, 4]), p = nz(-3, 3), r1 = nz(-4, 4), r2 = nz(-7, 7) / a; if (isInt(r2) || r1 === r2) continue;
      const b = a * (r1 + r2) - 2 * a * p, c = a * p * p - a * r1 * r2; if (!isInt(b) || !isInt(c) || Math.round(b) === 0 || Math.round(c) === 0) continue;
      const B = Math.round(b), C = Math.round(c), b2 = -2 * a * p - B, c2 = a * p * p - C, D = b2 * b2 - 4 * a * c2;
      return { q: "Résous " + M(a + "(" + L(1, -p) + ")^2 = " + L(B, C)) + "." + ASK, spec: { kind: "set", values: [r1, r2] }, ctx: "developper",
        sol: "Développer : " + M(a + "x^2 " + (-2 * a * p > 0 ? "+ " : "- ") + Math.abs(2 * a * p) + "x + " + a * p * p + " = " + L(B, C)) + ", donc " + M(a + "x^2 " + (b2 > 0 ? "+ " : "- ") + Math.abs(b2) + "x " + (c2 > 0 ? "+ " : "- ") + Math.abs(c2) + " = 0") + " ; " + M("\\Delta = " + D) + " : " + setT([r1, r2]) + ".",
        guide: [GS("Après développement, tout à gauche (" + M(a + "x^2 + bx + c = 0") + ") : que vaut " + M("c") + " ?", c2, M("c = " + a * p * p + " - (" + C + ") = " + c2) + "."), GS(M("\\Delta") + " ?", D, M("\\Delta = " + D) + "."), GSet("Solutions ?", [r1, r2], setT([r1, r2]) + ".")],
        traps: [TSet([-r1, -r2], "Les solutions sont " + M("\\frac{-b \\pm \\sqrt{\\Delta}}{2a}") + " : attention au signe de " + M("-b") + "."), TSet([r1], "Il y a deux solutions (" + M("\\Delta > 0") + ").")] }; } return null; };
  /* E6.1 (1MA2 ex. 1) « (2a + 1)(4a² + 1)(2a − 1) » : deux différences de carrés enchaînées */
  const tripleProduit = () => { const k = pk([2, 3]), m = pk([1, 3, 5]), v = pk(["a", "x", "y"]), k2 = k * k, m2 = m * m;
    const e = k2 * k2 + "*" + v + "^4-" + m2 * m2;
    return { q: "Développe et réduis : " + M("(" + k + v + " + " + m + ")(" + k2 + v + "^2 + " + m2 + ")(" + k + v + " - " + m + ")") + ".", spec: { kind: "expr", expr: e, form: "reduced" }, canon: e, ctx: "trois-facteurs",
      sol: "On regroupe le 1er et le 3e facteur : " + M("(" + k + v + " + " + m + ")(" + k + v + " - " + m + ") = " + k2 + v + "^2 - " + m2) + " ; puis " + M("(" + k2 + v + "^2 - " + m2 + ")(" + k2 + v + "^2 + " + m2 + ") = " + k2 * k2 + v + "^4 - " + m2 * m2) + ".",
      guide: [GX("D'abord " + M("(" + k + v + " + " + m + ")(" + k + v + " - " + m + ")") + " ?", k2 + "*" + v + "^2-" + m2, M(k2 + v + "^2 - " + m2) + "."), GX("Résultat réduit ?", e, M(k2 * k2 + v + "^4 - " + m2 * m2) + ".")],
      traps: [{ e: k2 * k2 + "*" + v + "^4+" + m2 * m2, m: "Le produit " + M("(A - B)(A + B)") + " donne " + M("A^2 - B^2") + " : un « − »." }, m > 1 ? { e: k2 * k2 + "*" + v + "^4-" + m2, m: M("(" + m2 + ")^2 = " + m2 * m2) + "." } : null].filter(Boolean) }; };
  /* E6.2 (1MA2 ex. 2) « (2x − 1)² + (2x − 1)(x² − 14) » : facteur commun, puis somme-produit, au maximum */
  const evidenceTrinome = () => { for (let t = 0; t < 80; t++) { const u = pk([2, 3]), v = nz(-5, 5); if (g2(u, v) !== 1) continue; const r1 = nz(-6, 6), r2 = -u - r1; if (!r2 || r1 === r2 || r1 * u === -v || r2 * u === -v) continue;
      const e = r1 * r2 - v; if (!e) continue; const A = "(" + L(u, v) + ")", AF = "(" + u + "x" + (v > 0 ? "+" : "") + v + ")", fx = (r) => "(x" + (r > 0 ? "-" + r : "+" + -r) + ")", ans = AF + fx(r1) + fx(r2);
      return { q: "Factorise au maximum : " + M(A + "^2 + " + A + "(x^2 " + (e > 0 ? "+ " : "- ") + Math.abs(e) + ")") + ".", spec: { kind: "expr", expr: ans, form: "product", minFactors: 3 }, canon: ans, ctx: "mise-en-evidence",
        sol: "Facteur commun " + M(A) + " : " + M(A + "\\left[" + A + " + (x^2 " + (e > 0 ? "+ " : "- ") + Math.abs(e) + ")\\right] = " + A + "(x^2 + " + u + "x " + (v + e > 0 ? "+ " : "- ") + Math.abs(v + e) + ")") + " ; somme " + M(-u) + ", produit " + M(v + e) + " : " + M(A + "(" + xm(r1) + ")(" + xm(r2) + ")") + ".",
        guide: [GX("Après la mise en évidence de " + M(A), A + "*(x^2+" + u + "*x+(" + (v + e) + "))", M(A + "(x^2 + " + u + "x " + (v + e > 0 ? "+ " : "- ") + Math.abs(v + e) + ")") + ".", "product"), GX("Factorisation complète", ans, M(A + "(" + xm(r1) + ")(" + xm(r2) + ")") + ".", "product")],
        traps: [{ e: AF + fx(-r1) + fx(-r2), m: "Un zéro " + M("r") + " donne le facteur " + M("(x - r)") + "." }] }; } return null; };
  /* E3.4 (1MA2 ex. 6) / E7.5 : trois entiers consécutifs, équation du 2e degré, la solution négative écartée */
  const consecutifs = () => { const n = ri(3, 9);
    if (R.rand() < 0.5) { const k = n * n - 2 * n - 3;
      return Qv("Trois entiers naturels consécutifs sont tels que le carré du plus petit " + (k ? "dépasse de " + M(k) + " la somme des deux autres" : "est égal à la somme des deux autres") + ". Quel est le plus petit ?", n,
        "Avec " + M("n") + " le plus petit : " + M("n^2 = (n + 1) + (n + 2)" + (k ? " + " + k : "")) + ", " + M("n^2 - 2n - " + (3 + k) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - 2) + ") = 0") + " ; " + M(2 - n) + " n'est pas un entier naturel : " + M("n = " + n) + ".",
        { ctx: "consecutifs", guide: [GS("Équation " + M("n^2 - 2n - c = 0") + " : que vaut " + M("c") + " ?", 3 + k, M("c = " + (3 + k)) + "."), GS("Solution entière naturelle ?", n, M(n) + " (l'autre, " + M(2 - n) + ", est négative).")],
          traps: [TR(2 - n, "C'est l'autre solution de l'équation, mais elle est négative : pas un entier naturel."), TR(n + 1, "On demande le plus petit des trois.")] }); }
    const k = n * n - 2 * n - 6;
    return Qv("Trois entiers naturels consécutifs sont tels que le produit des deux plus petits " + (k > 0 ? "dépasse de " + M(k) + " le triple du plus grand" : k < 0 ? "est inférieur de " + M(-k) + " au triple du plus grand" : "est égal au triple du plus grand") + ". Quel est le plus petit ?", n,
      "Avec " + M("n") + " le plus petit : " + M("n(n + 1) = 3(n + 2)" + (k > 0 ? " + " + k : k < 0 ? " - " + -k : "")) + ", " + M("n^2 - 2n - " + (6 + k) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - 2) + ") = 0") + " : " + M("n = " + n) + ".",
      { ctx: "consecutifs", guide: [GS("Équation " + M("n^2 - 2n - c = 0") + " : que vaut " + M("c") + " ?", 6 + k, M("c = " + (6 + k)) + "."), GS("Solution entière naturelle ?", n, M(n) + ".")],
        traps: [TR(2 - n, "Solution négative : pas un entier naturel."), TR(n + 2, "On demande le plus petit des trois.")] }); };

  const MA2 = { ineq2: { 3: [ineqDesordre] }, eq2disc: { 3: [eqCarreDev] }, polyop: { 3: [tripleProduit] }, factor2: { 3: [evidenceTrinome] }, probeq2: { 3: [consecutifs] } };
  for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
    const base = ((VARX[id] && VARX[id][lv]) || []).find((f) => f.co && f.co.includes(12) && f.only); if (!base) continue;
    const f = () => { if (R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [12], ma2: true }); } return base(); };
    f.co = [12]; f.only = true; f.ma2 = true; VARX[id][lv] = VARX[id][lv].concat([f]);
  }
  globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { 12: Object.keys(MA2) });
})();
// @chapitre - — liens de compétences (REF_MATU, petit : au premier chargement) (08.12, chapitres à la demande : build.py)

/* 07.12 (/contenu, vision par compétence, phase 1 Suisse ; rapport tools/archive/contenu_competences_ch_07-12.md) : lignes de 1re dont les
   formes sont à d'autres niveaux (niveaux de 1re = difficulté) ou dans une notion voisine. Ici (morceau 12o, 1re seule) et non dans
   src/ref_formes.js (code commun : poids de toutes les classes). Lu par Referentiel.plan et Referentiel.note. */
(function () {
  if (typeof REF_MATU === "undefined") return;
  /* 07.12 nuit (/contenu, décision n° 7) : liens PAR FORMES comme en 11e (plus de « factor@1 », « fimg@12 »…) : chaque ligne prend
     toutes les questions de ses notions, filtrées par ses formes (REF_FORMES + F) ; les notes de compétence changent (accepté :
     l'enseignant est le seul utilisateur avant l'ouverture). */
  /* formes AJOUTÉES à celles de src/ref_formes.js */
  const F = {"1.AL.02b":{"factor":["carre2","methode","diffcarres-inv","diffcarres2","maximal","maximal-carre","binome-identite","cube"]},"1.AL.03a":{"factor":["erreur-mise"]},"1.AL.03c":{"factor2":["somme-produit"]},"1.AL.03d":{"factor2":["groupement-somme","groupement-identite"],"eq3":["groupements"]},"1.FO.04a":{"fctlec":["antecedents-lus","nb-antecedents"],"fimg":["nb-preimages","lire-toutes-preimages","lire-vocab"]},"1.FO.05b":{"affine":["expression-lue","pente-fraction"]},"1.FO.08a":{"f2expr":["zeros-point","zeros-frac","zeros-extremum"]},"1.FO.08b":{"f2expr":["sommet-a","sommet-a-f","sommet-zero","axe-point"]},"1.FO.09a":{"affine":["forfaits","f-sup-g-droites"]},"1.FO.11c":{"interpar":["hyperbole-param"],"inter":["tangente-h"]},"1.FO.10c":{"racinv":["image-sqrt","preimage-inv","image-inv","preimage-sqrt","inv-frac","inv-param"],"fimg":["image-racine"]},"1.FO.11b":{"interpar":["hyperbole-droite","hyperbole-point"],"racinv":["inv-milieu"]},"1.GE.05c":{"trigo":["acos","ombre","route"]},"1.AL.02a":{"polyop":["identite-carre","identite-diff"]},"1.FO.07b":{"f2":["sommet-lu","sommet-canon","f2-arche"]},"1.FO.09d":{"ineq2":["f-g","compte-entiers","rectangle","toujours-vrai","produit-signe"]},"1.GE.03c":{"simil":["aire-volume","volume-longueur"]},"1.AL.06a":{"eq3":["eq3-param"]},"1.AL.06b":{"eq3":["eq3-grouper"]},"1.FO.07a":{"f2":["f2-jet"]},"1.FO.03b":{"fimg":["instants"]},"1.FO.04b":{"lectgraph":["signe-produit"]},"1.FO.04c":{"lectgraph":["croissante-positive"]},"1.FO.04d":{"lectgraph":["ff-equation"]},"1.FO.11a":{"racinv":["sqrt-point"]}}, f = (REF_MATU.f = REF_MATU.f || {});
  for (const c in F) { f[c] = Object.assign({}, f[c]); for (const n in F[c]) f[c][n] = (f[c][n] || []).concat(F[c][n]); }
  Object.assign(REF_MATU.q, {"1.GE.01e":["angles"],"1.GE.06b":["trigexact","trigo"],"1.AL.02b":["idrem","factor"],"1.AL.03c":["factor","factor2"],"1.AL.03d":["factor2","eq3"],"1.FO.03b":["fimg"],"1.FO.04a":["fimg","fctlec"],"1.FO.05b":["affine"],"1.FO.08a":["f2expr"],"1.FO.08b":["f2expr"],"1.FO.09a":["inter","affine"],"1.FO.10c":["racinv","fimg"],"1.FO.11a":["racinv"],"1.FO.11b":["racinv","interpar"],"1.FO.11c":["interpar","inter"],"1.GE.05c":["trigo"],"1.AL.01c":["distrib","polyop"],"1.AL.02a":["idrem","polyop"],"1.AL.03a":["factor"],"1.AL.03b":["factor","factor2"],"1.FO.03a":["fimg"],"1.FO.03c":["fimg"],"1.FO.07a":["f2"],"1.FO.07b":["f2"],"1.FO.09b":["inter"],"1.FO.09d":["ineq2"],"1.GE.01a":["angles"],"1.GE.01c":["angles"],"1.GE.03a":["simil"],"1.GE.03c":["simil"],"1.GE.05b":["trigo"],"1.GE.06a":["trigo"]});
})();
// @chapitre fimg — formes de 1re de fimg (1.FO.04a) (08.12, chapitres à la demande : build.py)

/* 07.12 nuit (/contenu, décision n° 6 : 1.FO.04a « lire sur un graphique l'image et les préimages » n'avait que 2 formes de 1re) :
   nombre de préimages lu sur une parabole, toutes les préimages d'une image lue (la symétrique), vocabulaire image / préimage
   d'un point de la courbe. Formes de 1re seule (co [12]) ajoutées aux niveaux 1 et 2 de fimg ; rattachées à 1.FO.04a (F ci-dessus). */
(function () {
  if (typeof VARX === "undefined" || typeof FIG === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], TR = (v, m) => ({ v, m }), TS = (vals, m) => ({ spec: { kind: "set", values: vals }, m });
  const PL = (f, pts) => FIG.plot([{ f }], pts || [], { numbers: true, xr: [-6, 6], yr: [-6, 6] });
  const para = () => { const a = pk([1, -1, 0.5, -0.5]), h = R.int(-2, 2), m = a > 0 ? R.int(-4, 0) : R.int(0, 4); return { a, h, m, f: (x) => a * (x - h) * (x - h) + m }; };
  const nbPre = () => { for (let t = 0; t < 40; t++) { const P = para(), s = Math.sign(P.a), d = R.int(1, 3), c = pk([0, 1, 2]), k = c === 1 ? P.m : c === 2 ? P.m + s * d : P.m - s * d; if (Math.abs(k) > 5 || (c !== 1 && k === 0)) continue;
      const msg = "Les préimages de " + k + " sont les abscisses des points de la courbe à la hauteur " + k + " : imagine la droite " + M("y = " + k) + " et compte ses points communs avec la courbe (le sommet est à la hauteur " + P.m + ").";
      return { q: "La courbe est la parabole d'une fonction " + M("f") + " définie sur " + M("\\mathbb{R}") + " (elle continue au-delà du cadre). Combien de préimages le nombre " + M(k) + " a-t-il par " + M("f") + " ?",
        spec: { kind: "value", value: c }, ctx: "nb-preimages", co: [12], fig: PL(P.f), choix: 3, choix0: true, shownOk: true /* touches 0, 1, 2 (comme eq2disc) */,
        sol: "La droite " + M("y = " + k) + (c ? " coupe la courbe en " + (c > 1 ? "deux points" : "un seul point, le sommet") : " ne coupe pas la courbe : elle passe " + (s > 0 ? "sous le" : "au-dessus du") + " sommet") + " ; " + M(k) + (c ? " a " + c + " préimage" + (c > 1 ? "s" : "") : " n'a aucune préimage") + ".",
        guide: [GS("À quelle hauteur est le sommet de la parabole ?", P.m, M(P.m) + "."), GS("Combien de points de la courbe sont à la hauteur " + M(k) + " ?", c, M(c) + ".")],
        traps: [0, 1, 2].filter((v) => v !== c).map((v) => TR(v, msg)) }; } return null; };
  const toutes = () => { for (let t = 0; t < 40; t++) { const P = para(), x0 = R.int(-4, 4), x1 = 2 * P.h - x0, y = P.f(x0); if (x0 === P.h || Math.abs(x1) > 5 || !Number.isInteger(y) || Math.abs(y) > 5) continue;
      const L = [x0, x1].sort((u, v) => u - v);
      return { q: "La courbe est la parabole d'une fonction " + M("f") + ". Lis " + M("f(" + x0 + ")") + " sur le graphique, puis donne <b>toutes</b> les préimages de ce nombre.",
        spec: { kind: "set", values: L }, ctx: "lire-toutes-preimages", co: [12], fig: PL(P.f), canon: L.join(" ; "),
        sol: M("f(" + x0 + ") = " + y) + ". La droite " + M("y = " + y) + " coupe la parabole en deux points, symétriques par rapport à l'axe " + M("x = " + P.h) + " : les préimages de " + M(y) + " sont " + M(L[0]) + " et " + M(L[1]) + ".",
        guide: [GS("Lis " + M("f(" + x0 + ")") + " :", y, M(y) + "."), { ask: "Préimages de " + M(y) + " ?", spec: { kind: "set", values: L }, sol: M(L[0]) + " et " + M(L[1]) + " (" + M(x0) + " en est une, l'autre est sa symétrique)." }],
        traps: [TS([x1], M(x0) + " est aussi une préimage de " + M(y) + " : " + M("f(" + x0 + ") = " + y) + "."), TS([x0], "La parabole est symétrique : un autre point de la courbe est à la même hauteur."), TS([y], "On demande des abscisses x telles que f(x) = " + y + ", pas l'image.")] }; } return null; };
  const vocab = () => { for (let t = 0; t < 40; t++) { const P = para(), a = R.int(-4, 4), b = P.f(a); if (a === 0 || b === 0 || a === b || !Number.isInteger(b) || Math.abs(b) > 5 || Math.abs(P.f(b) - a) < 1e-9) continue;
      const vrai = pk([M("f(" + a + ") = " + b), M(b) + " est l'image de " + M(a), M(a) + " est une préimage de " + M(b)]), faux = [M("f(" + b + ") = " + a), M(a) + " est l'image de " + M(b), M(b) + " est une préimage de " + M(a)];
      const opts = [[vrai, true]].concat(faux.map((x) => [x, false])).map((o) => [R.rand(), o]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = opts.findIndex((o) => o[1]) + 1;
      return { q: "La courbe représente une fonction " + M("f") + " ; le point " + M("A") + " est sur la courbe. Laquelle de ces phrases est juste ?" + opts.map((o, i) => "<br>(" + (i + 1) + ") " + o[0]).join("") + "<br>Écris son numéro.",
        spec: { kind: "value", value: k }, ctx: "lire-vocab", co: [12], fig: PL(P.f, [[a, b, "A"]]), choix: 4, shownOk: true,
        sol: "Réponse (" + k + ") : " + M("A(" + a + " \\,;\\, " + b + ")") + ", donc " + M("f(" + a + ") = " + b) + " : " + M(b) + " est l'image de " + M(a) + ", et " + M(a) + " est une préimage de " + M(b) + ".",
        guide: [GS("Abscisse de " + M("A") + " ?", a, M(a) + "."), GS("Ordonnée de " + M("A") + " ?", b, M(b) + "."), GS("Numéro de la phrase juste ?", k, "(" + k + ").")],
        traps: opts.map((o, i) => (o[1] ? null : TR(i + 1, "L'image se lit sur l'axe vertical : " + M("f(" + a + ") = " + b) + " (abscisse " + a + ", ordonnée " + b + ")."))).filter(Boolean) }; } return null; };
  const reg = (lv, fn) => { const f = () => fn() || GEN.fimg(lv); f.co = [12]; VARX.fimg = VARX.fimg || {}; VARX.fimg[lv] = (VARX.fimg[lv] || []).concat([f]); };
  /* une entrée par niveau, tirée une fois sur deux (sinon GEN) : seule entrée VARX de fimg en 1re, elle aurait la moitié des tirages */
  reg(1, () => (R.rand() < 0.5 ? null : pk([vocab, nbPre])())); reg(2, () => (R.rand() < 0.5 ? null : pk([toutes, nbPre])()));
  /* 18.12 (/contenu N3 1re, MUST 3 ; rapport tools/archive/contenu_n3_1c_18-12.md) : vrai N3 de fimg, préimage en situation (équation
     du 2e degré, deux solutions, choisir celle qui répond à la question). Plan en 1re étape ; tiré une fois sur cinq environ au N3. */
  const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: vals }, sol });
  const PLN = (f, good, b1, b2) => () => { const q = f(); if (!q) return null; const o = [good, b1, b2].map((t) => [R.rand(), t]).sort((u, v) => u[0] - v[0]).map((u) => u[1]), k = o.indexOf(good) + 1;
    q.guide = [{ ask: "Plan ? Tape " + o.map((t, i) => (i + 1) + " pour « " + t + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: "On " + good + "." }].concat(q.guide || []); return q; };
  const instants = () => { for (let t = 0; t < 60; t++) { const [obj, cs, qui] = pk([["Un plongeur saute d'un tremplin : sa hauteur au-dessus de l'eau", [3, 5, 10], "il"], ["Une balle est lancée vers le haut depuis un balcon : sa hauteur au-dessus du sol", [4, 6, 8], "elle"], ["Un caillou est lancé vers le haut depuis un rocher : sa hauteur au-dessus de la rivière", [2, 6, 12], "il"]]);
      const c = pk(cs), t1 = pk([0.2, 0.4, 0.5, 0.6]), t2 = pk([0.8, 1, 1.2, 1.4, 1.5, 1.6, 1.8]), b = Math.round(5 * (t1 + t2) * 1e6) / 1e6, v = Math.round((c + 5 * t1 * t2) * 1e6) / 1e6; if (Math.abs(v - Math.round(v * 10) / 10) > 1e-9) continue;
      const tm = (t1 + t2) / 2, t0 = (b + Math.sqrt(b * b + 20 * c)) / 10, d = Math.round((c - v) * 1e6) / 1e6;
      return { q: obj + " (en m) est " + M("h(t) = -5t^2 + " + nb(b) + "t + " + nb(c)) + ", où " + M("t") + " est le temps en secondes depuis le départ. Au bout de combien de secondes est-" + qui + " à " + M(nb(v) + "\\ \\text{m}") + " de haut <b>en redescendant</b> ?",
        spec: { kind: "value", value: t2 }, ctx: "instants", co: [12],
        sol: M("-5t^2 + " + nb(b) + "t + " + nb(c) + " = " + nb(v)) + " ⇔ " + M("-5t^2 + " + nb(b) + "t - " + nb(-d) + " = 0") + " ⇔ " + M("t^2 - " + nb(b / 5) + "t + " + nb(-d / 5) + " = 0") + " : " + M("t = " + nb(t1)) + " (en montant) ou " + M("t = " + nb(t2)) + " (en redescendant). Réponse : " + M(nb(t2)) + " s.",
        guide: [GS("Équation " + M("h(t) = " + nb(v)) + " ramenée à 0 : " + M("-5t^2 + " + nb(b) + "t + c = 0") + ". " + M("c") + " = ?", d, M(nb(c) + " - " + nb(v) + " = " + nb(d)) + "."), GSet("Solutions (s) ?", [t1, t2], M(nb(t1) + " \\,;\\, " + nb(t2)) + "."), GS("Instant en redescendant (s) ?", t2, M(nb(t2)) + " (la plus grande).")],
        traps: [TR(t1, "C'est en montant ; en redescendant, c'est la plus grande solution."), TR(tm, "C'est l'instant où " + qui + " est au plus haut."), TR(Math.round(t0 * 1e4) / 1e4, "On cherche " + M("h(t) = " + nb(v)) + ", pas " + M("h(t) = 0") + ".")] }; } return null; };
  reg(3, () => (R.rand() < 0.55 ? null : PLN(instants, "écrire " + M("h(t) = h") + ", ramener à 0, résoudre, puis choisir l'instant qui convient", "calculer l'image de la hauteur donnée", "diviser la hauteur par le coefficient de " + M("t"))()));
})();
// @chapitre - — 14.12 (/contenu, synthèse b4) : indices propres aux formes de 1re (indicesForme, « seul: 12 » : morceau 12o, 1re Collège seule), en un seul bloc (mieux compressé qu'un bloc par chapitre)
/* 14.12 (/contenu, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("ratden", {
  "carre": "Élève au carré le numérateur et le dénominateur séparément.",
  "coef-den": "Multiplie le numérateur et le dénominateur par la racine qui est au dénominateur.",
  "conj-simple": "Multiplie le numérateur et le dénominateur par la quantité conjuguée du dénominateur.",
  "fraction": "Multiplie le numérateur et le dénominateur par la racine du dénominateur, puis simplifie.",
  "simple": "Multiplie le numérateur et le dénominateur par la racine du dénominateur, puis simplifie.",
  "conj-coef": "Multiplie le numérateur et le dénominateur par la quantité conjuguée du dénominateur, puis simplifie.",
  "conjugue": "Multiplie le numérateur et le dénominateur par la quantité conjuguée du dénominateur.",
  "rectangle": "Longueur = aire ÷ largeur ; puis enlève la racine du dénominateur.",
  "somme": "Rends d'abord le premier terme rationnel, puis additionne les racines semblables.",
  "conj-racines": "Multiplie le numérateur et le dénominateur par la quantité conjuguée du dénominateur ; développe le numérateur.",
  "inverse-somme-rad": "Mets au même dénominateur : le produit des deux dénominateurs est une différence de carrés.",
  "largeur-exacte": "Largeur = aire ÷ longueur ; puis enlève la racine du dénominateur et simplifie.",
  "simplifier": "Simplifie d'abord les facteurs identiques, puis rends rationnel le dénominateur qui reste.",
  "somme-conj": "Mets au même dénominateur : le produit des deux dénominateurs est une différence de carrés.",
}, { seul: 12 });
indicesForme("arith", {
  "div-eucl": "Combien de fois le diviseur tient-il dans le dividende ? Estime, puis vérifie avec le reste.",
  "irred": "Cherche le plus grand diviseur commun du numérateur et du dénominateur (décomposition en facteurs premiers).",
  "pgdc": "Décompose les deux nombres en facteurs premiers : le PGDC prend les facteurs communs, avec le plus petit exposant.",
  "ppmc": "Décompose les deux nombres en facteurs premiers : le PPMC prend tous les facteurs, avec le plus grand exposant.",
  "irred-grand": "Décompose numérateur et dénominateur en facteurs premiers, puis simplifie par les facteurs communs.",
  "pgdc-decomp": "Garde les facteurs premiers communs aux deux nombres, chacun avec le plus petit exposant.",
  "phares": "Les deux feux sont ensemble verts après un multiple commun des deux durées : lequel est le plus petit ?",
  "ppmc3": "Décompose les trois nombres : le PPMC prend tous les facteurs, chacun avec le plus grand exposant.",
  "pralines": "Le nombre de pralinés qui restent est le reste de la division euclidienne.",
  "bouquets": "Le nombre de bouquets divise à la fois le nombre de roses et celui de tulipes : c'est le plus grand diviseur commun.",
  "carrelage": "Le côté de la dalle divise les deux dimensions : c'est le plus grand diviseur commun.",
  "engrenage": "Les roues reviennent en position quand le même nombre de dents est passé : un multiple commun des deux nombres de dents.",
  "ppmc-decomp": "Prends tous les facteurs premiers des deux nombres, chacun avec le plus grand exposant.",
  "reste-kn": "Écris n avec le quotient et le reste donnés, remplace dans l'expression, puis sépare un multiple du diviseur et ce qui reste.",
}, { seul: 12 });
indicesForme("fracper", {
  "calc-per": "Écris chaque nombre périodique en fraction, puis calcule.",
  "chiffre-n": "Trouve la période (division posée), puis la position du chiffre dans la période (reste de la division du rang par la longueur).",
  "periode": "Pose la division : la période se termine quand un reste revient ; compte les chiffres.",
  "per-pur": "Pose x = le nombre ; multiplie par 10 puissance (longueur de la période), puis soustrais x.",
  "calc-per2": "Écris chaque nombre périodique en fraction, puis respecte les priorités.",
  "chiffre-n2": "Trouve la période, puis la position du chiffre dans la période (reste de la division du rang par la longueur).",
  "per-entier": "Sépare la partie entière, écris la partie périodique en fraction, puis additionne.",
  "per-mixte": "Pose x = le nombre ; multiplie pour amener la partie non périodique avant la virgule, puis encore d'une période, et soustrais.",
  "calc-per3": "Écris chaque nombre périodique en fraction, puis respecte les priorités.",
  "comparer-per": "Écris les premiers chiffres après la virgule de chaque nombre, puis compare chiffre par chiffre.",
  "per-mixte3": "Pose x = le nombre ; multiplie pour amener la partie non périodique avant la virgule, puis encore d'une période, et soustrais.",
  "somme-chiffres": "Trouve la période, puis combien de périodes complètes et de chiffres en plus tiennent dans les premiers chiffres demandés.",
}, { seul: 12 });
indicesForme("fracops", {
  "etagee-simple": "Calcule séparément le numérateur et le dénominateur, puis divise : diviser, c'est multiplier par l'inverse.",
  "puiss-frac": "Un exposant négatif inverse la fraction : commence par chaque puissance.",
  "quotient-parentheses": "Calcule d'abord la parenthèse (dénominateur commun), puis la division.",
  "etagee-double": "Commence par l'étage le plus bas et remonte.",
  "heritage": "Additionne d'abord les parts connues : la dernière personne reçoit ce qui reste de l'héritage entier.",
  "longue": "Priorités : d'abord les puissances et les parenthèses intérieures, puis les crochets.",
  "puiss-frac3": "Un exposant négatif inverse la fraction : calcule chaque puissance, puis le crochet.",
}, { seul: 12 });
indicesForme("puiss", {
  "base-commune3": "Écris chaque nombre comme une puissance de 2 (un nombre décimal ou une fraction donne un exposant négatif).",
}, { seul: 12 });
indicesForme("racprop", {
  "hyp-exacte": "Élève chaque côté au carré : (a√b)² = a²·b.",
}, { seul: 12 });
indicesForme("sci", {
  "fois-plus": "« Combien de fois » : divise la grande grandeur par la petite, coefficients et puissances de 10 séparément.",
  "lumiere": "Temps = distance divisée par vitesse : divise les coefficients et les puissances de 10 séparément.",
}, { seul: 12 });
indicesForme("demoalg", {
  "absurde-2": "Si un carré est pair, alors le nombre lui-même est pair : écris p = 2k et remplace.",
  "absurde-3": "Si un carré est multiple de 3, alors le nombre lui-même l'est : écris p = 3k et remplace.",
  "absurde-5": "Si un carré est multiple de 5, alors le nombre lui-même l'est : écris p = 5k et remplace.",
  "absurde-7": "Si un carré est multiple de 7, alors le nombre lui-même l'est : écris p = 7k et remplace.",
}, { seul: 12 });
indicesForme("absval", {
  "calcul": "Calcule d'abord ce qui est à l'intérieur de chaque valeur absolue ; une valeur absolue est toujours positive.",
  "distance-inf": "\\(|x - a| \\le r\\) : \\(x\\) est à une distance au plus \\(r\\) de \\(a\\) ; trouve les deux bornes.",
  "eq-simple": "\\(|x - a| = r\\) : \\(x\\) est à la distance \\(r\\) de \\(a\\), d'un côté ou de l'autre ; deux cas.",
  "image": "Remplace \\(x\\), calcule l'intérieur, prends sa valeur absolue, puis termine le calcul.",
  "eq-lin": "L'intérieur vaut le nombre ou son opposé : écris les deux équations.",
  "impossible": "Isole d'abord la valeur absolue : peut-elle être négative ?",
  "inequation": "\\(|x - a| < r\\) : \\(x\\) est à une distance de \\(a\\) plus petite que \\(r\\) ; trouve les deux bornes.",
  "isoler": "Isole d'abord la valeur absolue (enlève, puis divise), puis écris les deux cas.",
  "preimage": "Résous \\(f(x)\\) = la valeur donnée : isole la valeur absolue, puis deux cas.",
  "abs-inverse": "\\(a\\) est le centre de l'intervalle, r la moitié de sa longueur.",
  "distance-sup": "Résous d'abord l'égalité (deux cas) ; « > » donne les \\(x\\) à l'extérieur des deux solutions.",
  "milieu": "Le nombre cherché est à la même distance de deux nombres : où se trouve-t-il ?",
  "plus-proche": "\\(x\\) est plus proche d'un nombre que de l'autre : le point à égale distance (le milieu) sépare les solutions.",
  "verif": "Écris les deux cas, résous chacun, puis vérifie : le membre de droite doit être positif.",
}, { seul: 12 });
indicesForme("racinv", {
  "image-inv": "Remplace \\(x\\) par le nombre dans la fraction, puis simplifie.",
  "image-sqrt": "Remplace \\(x\\) par le nombre : calcule d'abord la racine.",
  "inv-lin": "Égale les deux expressions et multiplie par \\(x\\) : il reste une équation avec \\(x^2\\).",
  "preimage-inv": "Résous \\(f(x)\\) = la valeur donnée : multiplie par \\(x\\), puis isole \\(x\\).",
  "sqrt-const": "Élève les deux membres au carré, puis résous.",
  "inv-aff": "Égale les deux expressions et multiplie par \\(x\\) : une équation du 2e degré.",
  "preimage-sqrt": "Résous \\(f(x)\\) = la valeur donnée : isole la racine, puis élève au carré.",
  "sqrt-lin": "Élève au carré, résous, puis vérifie chaque solution : le membre de droite doit être positif.",
  "inv-aff2": "Égale les deux expressions et multiplie par \\(x\\) : une équation du 2e degré.",
  "inv-frac": "Isole d'abord la fraction, puis résous.",
  "inv-param": "Remplace les coordonnées de P pour trouver \\(a\\), puis calcule.",
  "sqrt-param": "Élève au carré, résous, puis vérifie chaque solution : le membre de droite doit être positif.",
}, { seul: 12 });
indicesForme("domaine", {
  "frac": "Une fraction n'existe pas quand son dénominateur vaut 0 : quelle valeur de \\(x\\) l'annule ?",
  "frac-lin": "Une fraction n'existe pas quand son dénominateur vaut 0 : résous dénominateur = 0.",
  "inv-racine": "La racine exige un contenu positif ou nul, et le dénominateur ne doit pas valoir 0 : contenu strictement positif.",
  "racine": "Une racine carrée exige un contenu positif ou nul : résous l'inéquation.",
  "frac-carre": "Le dénominateur s'annule pour deux valeurs : factorise-le.",
  "frac-produit": "Le dénominateur s'annule quand l'un de ses facteurs s'annule.",
  "racine-frac": "Deux conditions : contenu de la racine positif ou nul, et dénominateur différent de 0.",
  "racine-neg": "Une racine carrée exige un contenu positif ou nul : attention au coefficient négatif en divisant.",
  "frac-tri": "Factorise le dénominateur (mise en évidence) : il s'annule pour deux valeurs.",
  "racine-frac2": "Deux conditions : contenu de la racine positif ou nul, et dénominateur différent de 0 (deux valeurs interdites).",
  "racine-tri-ext": "Le contenu de la racine doit être positif ou nul : factorise et étudie son signe.",
  "racine-tri-int": "Le contenu de la racine doit être positif ou nul : étudie le signe du produit (attention au « − » devant).",
}, { seul: 12 });
indicesForme("fimg", {
  "lire-vocab": "Le point A a une abscisse et une ordonnée : l'image est l'ordonnée, la préimage est l'abscisse.",
  "nb-preimages": "Trace la droite horizontale à la hauteur du nombre : combien de fois coupe-t-elle la parabole ?",
  "image-racine": "Remplace \\(x\\) par le nombre, puis calcule la racine.",
  "lire-toutes-preimages": "Lis \\(f(0)\\), puis cherche tous les points de la courbe à cette hauteur (la parabole est symétrique).",
  "zeros-calcul": "Résous \\(f(x) = 0\\) : factorise le trinôme ou utilise le discriminant.",
  "axes-triangle": "Les zéros donnent les deux sommets sur l'axe horizontal, \\(f(0)\\) le troisième ; puis base et hauteur.",
  "compose": "Calcule d'abord l'image intérieure, puis applique \\(f\\) à ce résultat.",
}, { seul: 12 });
indicesForme("graphefct", {
  "couples": "Une fonction donne au plus une image à chaque \\(x\\) : un tableau avec deux points de même abscisse ne convient pas.",
  "demi-cercle": "Isole \\(y^2\\) dans l'équation du cercle ; la moitié inférieure correspond aux \\(y\\) négatifs.",
  "quatre-courbes": "Trace des droites verticales : coupent-elles la courbe au plus une fois ?",
  "cercle-verticales": "Une droite verticale coupe le cercle si elle est entre les abscisses extrêmes : centre moins rayon et centre plus rayon.",
  "equations": "Pour chaque équation, isole y : obtiens-tu une seule valeur de y pour chaque \\(x\\) ?",
  "parabole-couchee": "Remplace \\(x\\) par la valeur donnée, puis résous en \\(y\\) (deux valeurs opposées).",
  "demi-cercle-domaine": "Le contenu de la racine doit être positif ou nul : résous l'inéquation.",
  "raccord": "En \\(x = 1\\), les deux expressions doivent donner la même valeur.",
}, { seul: 12 });
indicesForme("lectgraph", {
  "max-local": "Repère le sommet de la « bosse », puis lis son abscisse.",
  "zero": "Les zéros sont les abscisses des points où la courbe coupe l'axe horizontal : prends le plus petit.",
  "decroissance": "Repère la partie où la courbe descend : lis les abscisses de ses extrémités.",
  "min-intervalle": "Regarde seulement la partie de la courbe sur l'intervalle : quel est son point le plus bas ?",
  "signe-graph": "Repère où la courbe est sous l'axe horizontal : lis les abscisses des points de coupure.",
  "symetrie": "La parabole est symétrique par rapport à son axe : l'autre point est aussi loin de l'axe, de l'autre côté.",
  "f-de-f": "Lis d'abord \\(f(0)\\) sur le graphique, puis lis l'image de ce nombre.",
  "f-sup-g": "Repère les points d'intersection, puis là où la courbe est sous la droite.",
  "variations": "Repère le sommet : de quel côté la courbe monte-t-elle ?",
}, { seul: 12 });
indicesForme("tabval", {
  "location": "Prix = prix fixe + prix par heure × nombre d'heures : applique-le à chaque colonne.",
  "pente": "Entre deux colonnes, divise la variation de \\(f(x)\\) par la variation de \\(x\\).",
  "second-degre": "Calcule d'abord le carré, puis la multiplication, puis l'addition.",
  "ordonnee": "Calcule d'abord la pente entre deux colonnes ; \\(b\\) est l'image de 0.",
  "produit": "Remplace \\(x\\) dans chaque parenthèse, en gardant les parenthèses autour du nombre négatif.",
  "tableau-lu": "Pour chaque \\(x\\), monte (ou descends) jusqu'à la courbe et lis la hauteur.",
  "image-rat": "Calcule séparément le numérateur et le dénominateur, puis divise.",
  "prolonger": "Lis deux points exacts pour trouver la pente et l'ordonnée à l'origine, puis écris \\(f(x)\\).",
  "tableau-quad": "Remplace \\(x\\) par chaque valeur : tu obtiens deux équations en \\(a\\) et \\(c\\) ; soustrais-les.",
}, { seul: 12 });
indicesForme("ineq", {
  "aucune-tous": "Développe et regroupe les \\(x\\) : s'ils disparaissent, l'inégalité qui reste est-elle toujours vraie ou toujours fausse ?",
  "ax-positif": "Divise par le coefficient de \\(x\\) ; il est positif : le sens ne change pas.",
  "verif": "Remplace \\(x\\) par le nombre : l'inégalité obtenue est-elle vraie ?",
  "x-plus-b": "Enlève le même nombre des deux côtés.",
  "deux-membres": "Regroupe les \\(x\\) d'un côté et les nombres de l'autre ; si tu divises par un nombre négatif, le sens change.",
  "double-negatif": "Fais la même opération sur les trois membres ; en divisant par un nombre négatif, les deux sens changent.",
  "erreur": "Regarde le moment où l'élève divise par un nombre négatif : qu'arrive-t-il au sens de l'inégalité ?",
  "fractions": "Multiplie tout par le dénominateur commun (positif : le sens ne change pas).",
  "offres": "Écris le prix de chaque formule en fonction du nombre d'entrées, puis l'inéquation qui dit que B est moins chère.",
  "parentheses": "Développe les deux membres, puis regroupe les \\(x\\) d'un côté.",
  "ineq-frac2": "Multiplie tout par le dénominateur commun (positif), en mettant les numérateurs entre parenthèses.",
  "ineq-param": "Les solutions sont « \\(x < \\ldots\\) » : il faut diviser par un nombre négatif ; trouve \\(m\\) pour que la borne soit la bonne.",
}, { seul: 12 });
indicesForme("sys3", {
  "remonter": "Remplace les valeurs déjà trouvées dans l'équation, puis isole \\(x\\).",
  "triangle": "Commence par la dernière ligne (une seule inconnue), puis remonte.",
  "verif3": "Remplace les trois valeurs dans chaque équation : toutes doivent être vraies.",
  "cafeteria": "Une inconnue par prix : une équation par commande ; élimine une inconnue en combinant deux équations.",
  "chaine": "Exprime deux inconnues en fonction de la troisième avec les équations simples, puis remplace dans la première.",
  "fratrie": "Appelle \\(x\\) l'âge du plus jeune, exprime les deux autres en fonction de \\(x\\), puis écris la somme.",
  "gauss": "Élimine une inconnue en additionnant ou soustrayant deux équations, puis recommence.",
  "parabole": "Remplace chaque point dans \\(ax^2 + bx + c\\) : trois équations ; soustrais-en deux pour éliminer \\(c\\).",
  "somme": "Additionne les trois équations : tu obtiens la somme des trois inconnues.",
  "basket": "Une inconnue par sorte de panier : une équation pour le nombre de paniers, une pour les points, une pour la condition.",
  "gauss3": "Élimine une inconnue en combinant les équations deux à deux, puis résous le système de deux équations qui reste.",
  "nombre3": "Appelle les chiffres \\(a\\), \\(b\\) et \\(c\\) : traduis chaque phrase par une équation (le nombre vaut \\(100a + 10b + c\\)).",
  "parabole3": "Remplace chaque point dans \\(ax^2 + bx + c\\) : trois équations ; soustrais-en deux pour éliminer \\(c\\).",
  "placements": "Une inconnue par part : une équation pour le capital, une pour les intérêts, une pour la condition donnée.",
}, { seul: 12 });
indicesForme("affzero", {
  "bougie": "Entièrement consumée : la hauteur vaut 0 ; résous \\(h(t) = 0\\).",
  "reservoir": "Vide : le volume vaut 0 ; résous \\(V(t) = 0\\).",
  "signe+": "Trouve le zéro de \\(f\\) ; la pente est positive : \\(f\\) est positive à droite du zéro.",
  "zero": "Le zéro est la valeur de \\(x\\) qui donne \\(f(x) = 0\\) : résous l'équation.",
  "fg": "Regroupe les \\(x\\) d'un côté et les nombres de l'autre ; attention au sens si tu divises par un nombre négatif.",
  "large": "Isole \\(x\\) ; « ≤ » : la borne est comprise.",
  "signe-": "Trouve le zéro de \\(f\\) ; la pente est négative : de quel côté du zéro \\(f\\) est-elle positive ?",
  "zerofrac": "Résous \\(f(x) = 0\\) : isole le terme en \\(x\\), puis divise par la fraction (multiplie par son inverse).",
  "develop": "Développe et réduis le membre de gauche, puis isole \\(x\\) (attention au signe du coefficient).",
  "trottinette": "Écris le prix de chaque formule en fonction du nombre de trajets, puis l'inéquation qui dit que A est moins chère.",
  "zero-frac2": "Résous \\(f(x) = 0\\) : multiplie tout par le dénominateur commun, en gardant les parenthèses.",
  "zero-param": "Un zéro annule \\(f\\) : remplace \\(x\\) par la valeur donnée et résous l'équation en \\(m\\).",
}, { seul: 12 });
indicesForme("eqspec", {
  "impossible": "Regroupe les \\(x\\) d'un côté : ils disparaissent ; l'égalité qui reste est-elle vraie ?",
  "indeterminee": "Développe et regroupe les \\(x\\) : ils disparaissent ; l'égalité qui reste est-elle vraie ?",
  "parentheses": "Développe et réduis le membre de gauche : que reste-t-il des \\(x\\) ?",
  "xzero": "Regroupe les \\(x\\) d'un côté et les nombres de l'autre.",
  "identite": "Développe le carré avec l'identité remarquable, puis compare les deux membres.",
  "param-aucune": "Développe et regroupe les \\(x\\) : aucune solution si le coefficient de \\(x\\) s'annule mais pas le reste.",
  "produits": "Développe les deux membres : les \\(x^2\\) s'éliminent.",
  "unique": "Développe, regroupe les \\(x\\) d'un côté et les nombres de l'autre.",
  "erreur": "L'égalité 0 = 0 est toujours vraie : quelles valeurs de \\(x\\) conviennent ?",
  "param-ab": "Développe : pour que tous les nombres soient solutions, les coefficients de \\(x\\) et les termes constants doivent être égaux.",
  "param-tous": "Développe et réduis : pour que tous les nombres soient solutions, les deux membres doivent être identiques.",
  "produits-unique": "Développe les deux membres : les \\(x^2\\) s'éliminent, il reste une équation du 1er degré.",
}, { seul: 12 });
indicesForme("affine", {
  "expression": "Commence par la pente : variation de \\(f(x)\\) divisée par la variation de \\(x\\) entre les deux valeurs données.",
  "graphe": "Choisis deux points de la droite placés exactement sur le quadrillage : de combien monte-t-on quand on avance d'une unité ?",
  "pente-fraction": "Choisis deux points de la droite placés exactement sur le quadrillage, puis divise le déplacement vertical par le déplacement horizontal.",
  "expression-lue": "L'ordonnée à l'origine se lit là où la droite coupe l'axe vertical ; la pente, entre deux points du quadrillage.",
  "forfaits": "Écris le prix de chaque forfait en fonction du nombre de minutes, puis cherche quand ils sont égaux.",
  "parallele": "Deux droites parallèles ont la même pente ; le point donné permet ensuite de trouver l'ordonnée à l'origine.",
  "expression-fraction": "Lis d'abord la pente entre deux points du quadrillage ; l'ordonnée à l'origine se calcule ensuite avec un de ces points.",
  "perpendiculaire": "Si deux droites sont perpendiculaires, alors le produit de leurs pentes vaut -1 : commence par la pente cherchée.",
  "temperature": "Les deux correspondances données sont deux points de la droite : calcule d'abord la pente.",
}, { seul: 12 });
indicesForme("eq1", {
  "lit-a": "Traite les lettres comme des nombres : isole d'abord le terme qui contient \\(x\\).",
  "lit-b": "Traite les lettres comme des nombres : commence par te débarrasser du facteur devant la parenthèse.",
  "lit-c": "Regroupe tous les termes en \\(x\\) du même côté, puis mets \\(x\\) en évidence.",
  "lit-d": "Développe la parenthèse, puis regroupe les termes en \\(x\\) d'un côté et mets \\(x\\) en évidence.",
  "lit-e": "Développe la parenthèse, puis regroupe les termes en \\(x\\) d'un côté et mets \\(x\\) en évidence.",
  "parametre": "Remplace \\(x\\) par la solution donnée : il reste une équation dont l'inconnue est \\(m\\).",
}, { seul: 12 });
indicesForme("eqfrac", {
  "reservoir-frac": "Appelle v la capacité : la quantité ajoutée correspond à la différence entre les deux fractions de v.",
  "trois-fractions": "Multiplie chaque terme par le dénominateur commun ; mets des parenthèses autour des numérateurs à plusieurs termes.",
}, { seul: 12 });
indicesForme("formule", {
  "erreur": "Pour isoler une lettre au dénominateur, multiplie d'abord les deux membres par cette lettre.",
  "energie-formule": "Isole d'abord le terme qui contient \\(h\\), puis divise par ce qui le multiplie.",
  "interets-formule": "Isole d'abord le carré, puis prends la racine carrée avant d'isoler \\(t\\).",
  "lentille": "Isole d'abord la fraction qui contient \\(q\\), puis mets les deux autres au même dénominateur.",
  "trapeze-formule": "Multiplie d'abord par 2, puis divise par \\(h\\) ; \\(c\\) se trouve ensuite dans la somme.",
}, { seul: 12 });
indicesForme("probeq", {
  "ferme": "Appelle \\(x\\) le nombre de poules : exprime le nombre de lapins, puis le nombre de pattes.",
  "echange-pieces": "Appelle s la somme : écris le nombre de pièces avant et après l'échange ; leur différence est donnée.",
}, { seul: 12 });
indicesForme("sysprob", {
  "chiffres3": "Appelle \\(d\\) le chiffre des dizaines et \\(u\\) celui des unités ; le nombre vaut \\(10d + u\\).",
}, { seul: 12 });
indicesForme("distrib", {
  "deuxsimples": "Développe chaque produit séparément ; attention au signe devant le deuxième produit.",
  "dec-deux": "Développe chaque produit séparément ; le signe moins devant le deuxième produit change tous ses signes.",
  "deuxlettres": "Développe chaque produit séparément, puis regroupe les termes semblables (même lettre, même exposant).",
  "troisdev": "Développe les deux produits un par un, puis regroupe les termes en \\(x^2\\) et les termes en \\(x\\).",
  "epreuve-dev": "Développe le premier produit terme à terme ; pour le carré, utilise une identité remarquable avant de multiplier.",
}, { seul: 12 });
indicesForme("factor", {
  "maximal": "Mets d'abord en évidence le facteur commun, puis regarde si ce qui reste est une identité remarquable.",
  "parenthese-max": "Mets la parenthèse commune en évidence, puis regarde si le facteur restant se factorise encore.",
}, { seul: 12 });
indicesForme("idrem", {
  "carre-k": "Le terme central est leur double produit.",
  "completer-carre": "Écris le premier terme comme un carré, puis lis le double produit dans le terme en \\(x\\).",
  "idrem-lettres": "Développe chaque carré avec son identité remarquable ; attention au signe moins devant le deuxième.",
  "produit-identites": "Multiplie d'abord les deux premiers facteurs avec une identité remarquable : le résultat appelle à nouveau une identité.",
}, { seul: 12 });
indicesForme("monomes", {
  "monome-quot2": "Calcule d'abord le carré du monôme (coefficient et exposants), puis le produit, puis simplifie la fraction.",
}, { seul: 12 });
indicesForme("parenth", {
  "crochets3": "Commence par la parenthèse la plus intérieure, puis remonte ; un signe moins devant une parenthèse change tous ses signes.",
  "crochets-ab": "Commence par le crochet le plus intérieur, puis remonte ; un signe moins devant change tous les signes.",
  "erreur-etape": "Compare l'étape 1 à l'expression de départ : un signe moins devant une parenthèse change tous ses signes.",
  "oppose-frac": "Supprime les parenthèses en changeant les signes, puis regroupe les termes en \\(x\\) (dénominateur commun).",
}, { seul: 12 });
indicesForme("reduire", {
  "decimaux": "Regroupe les termes en \\(x\\) entre eux et les nombres entre eux.",
  "a2b": "Deux termes sont semblables s'ils ont exactement les mêmes lettres avec les mêmes exposants.",
  "crochets3": "Commence par la parenthèse la plus intérieure, puis remonte ; un signe moins devant une parenthèse change tous ses signes.",
  "lettres-frac": "Regroupe les termes en \\(a^2b\\) et ceux en \\(ab^2\\), puis additionne les coefficients (dénominateur commun).",
  "reduire-valeur": "Réduis d'abord : \\(ba^2\\) et \\(a^2b\\) sont des termes semblables. Remplace ensuite.",
}, { seul: 12 });
indicesForme("eqirr", {
  "coefficient": "Élève les deux membres au carré, puis résous ; vérifie que la solution convient dans l'équation de départ.",
  "isoler": "Isole d'abord la racine, puis élève au carré.",
  "negatif": "Une racine carrée peut-elle être négative ?",
  "simple": "Élève les deux membres au carré, puis résous.",
  "aucune-sol": "Isole d'abord la racine : que vaut-elle ? Une racine peut-elle avoir cette valeur ?",
  "carres-elimines": "Élève au carré : les \\(x^2\\) s'éliminent ; vérifie ensuite la solution dans l'équation de départ.",
  "deux-racines": "Deux racines égales : leurs contenus sont égaux (et positifs) ; vérifie la solution.",
  "parasite": "Élève au carré, résous l'équation du 2e degré, puis vérifie chaque solution : le membre de droite doit être positif.",
  "parasite-direct": "Élève au carré, résous l'équation du 2e degré, puis vérifie chaque solution : \\(x\\) doit être positif.",
  "coeff-parasite": "Élève au carré, résous l'équation du 2e degré, puis vérifie chaque solution dans l'équation de départ.",
  "deux-carres": "Élève au carré (attention au double produit à droite), isole la racine qui reste, puis élève à nouveau.",
  "erreur": "Vérifie chaque solution de l'élève dans l'équation de départ : une racine carrée ne peut pas égaler un nombre négatif.",
  "isoler-parasite": "Isole d'abord la racine, élève au carré, puis vérifie chaque solution.",
  "param-solution": "Remplace \\(x\\) par la solution donnée : il reste une équation en \\(a\\).",
  "rhs-negatif": "Élève au carré et résous ; puis vérifie : le membre de droite doit être positif.",
}, { seul: 12 });
indicesForme("f2", {
  "ordonnee": "L'ordonnée à l'origine est \\(f(0)\\) : remplace \\(x\\) par 0.",
  "sommet-lu": "Le sommet est le point le plus haut ou le plus bas de la parabole : lis ses coordonnées.",
  "zeros-lus": "Les zéros sont les abscisses des points où la parabole coupe l'axe horizontal.",
  "axe-sym": "L'axe de symétrie passe au milieu des deux zéros.",
  "canonique-lue": "Lis le sommet \\((h\\,;\\,k)\\) et l'orientation (vers le haut : +, vers le bas : −), puis remplace dans l'expression.",
  "equation-a": "Divise d'abord par le facteur commun des coefficients, puis factorise ou utilise le discriminant.",
  "max": "La valeur maximale est atteinte au sommet : calcule son abscisse \\(-b \\div (2a)\\), puis \\(f\\) en ce point.",
  "min": "La valeur minimale est atteinte au sommet : calcule son abscisse \\(-b \\div (2a)\\), puis \\(f\\) en ce point.",
  "sommet-dev": "Abscisse du sommet : \\(-b \\div (2a)\\) ; puis calcule \\(f\\) en ce point.",
  "zeros": "Cherche deux nombres dont le produit est le terme constant et la somme l'opposé du coefficient de \\(x\\) (ou utilise le discriminant).",
  "a-sommet-point": "Lis le sommet et le point P, remplace dans \\(a(x - h)^2 + k\\) : il reste une équation en \\(a\\).",
  "a-zeros-f0": "Lis les zéros et l'ordonnée à l'origine, remplace \\(x\\) par 0 dans \\(a(x - x_1)(x - x_2)\\) : il reste une équation en \\(a\\).",
  "sommet-frac": "Abscisse du sommet : \\(-b \\div (2a)\\) (une fraction) ; puis calcule \\(f\\) en ce point.",
  "tangent-axe": "La parabole touche l'axe en un seul point : le discriminant est nul.",
  "zeros-sommet": "Écris la forme canonique avec le sommet et \\(a\\), puis résous \\(f(x) = 0\\).",
}, { seul: 12 });
indicesForme("f2expr", {
  "canon-donne": "Forme canonique : \\(a(x - h)^2 + k\\), avec \\((h\\,;\\,k)\\) le sommet ; attention au signe de \\(h\\).",
  "fact-donne": "Forme factorisée : \\(a(x - x_1)(x - x_2)\\), avec les zéros ; attention aux signes.",
  "zero-double": "Un zéro double donne la forme \\(a(x - x_0)^2\\).",
  "graph-sommet": "Lis le sommet ; même ouverture que \\(y = -x^2\\) : \\(a\\) vaut −1 ; écris la forme canonique, puis développe.",
  "sommet-a": "Écris la forme canonique avec le sommet et \\(a\\), puis développe.",
  "sommet-a-f": "Écris la forme canonique avec le sommet et \\(a\\), puis calcule l'image demandée.",
  "sommet-point": "Écris \\(a(x - h)^2 + k\\) avec le sommet, puis remplace par les coordonnées de P pour trouver \\(a\\).",
  "zeros-a": "Écris la forme factorisée avec les zéros et \\(a\\), puis développe.",
  "zeros-frac": "Écris la forme factorisée avec les zéros et \\(a\\), puis développe (le coefficient peut absorber la fraction).",
  "zeros-ordonnee": "Écris \\(a(x - x_1)(x - x_2)\\) avec les zéros, puis utilise \\(f(0)\\) pour trouver \\(a\\).",
  "zeros-point": "Écris \\(a(x - x_1)(x - x_2)\\) avec les zéros, puis remplace par les coordonnées du point pour trouver \\(a\\).",
  "axe-point": "L'axe donne \\(-b \\div (2a)\\) ; l'ordonnée à l'origine donne \\(c\\) ; le point donne une dernière équation.",
  "sommet-zero": "Écris \\(a(x - h)^2 + k\\) avec le sommet, puis utilise le zéro donné pour trouver \\(a\\).",
  "trois-points": "Remplace chaque point dans \\(ax^2 + bx + c\\) : trois équations ; soustrais-en deux pour éliminer \\(c\\).",
  "zeros-extremum": "Le sommet est au milieu des zéros ; sa valeur est le minimum : écris la forme factorisée et trouve \\(a\\).",
}, { seul: 12 });
indicesForme("f2trois", {
  "passe-par": "Remplace \\(x\\) par l'abscisse du point : obtiens-tu son ordonnée ?",
  "point-axe": "Le point est sur l'axe des \\(y\\) : remplace \\(x\\) par 0 dans l'équation.",
  "point-equation": "Remplace \\(x\\) et \\(y\\) par les coordonnées du point dans \\(y = ax^2 + bx + c\\).",
  "a-0-1": "Le point d'abscisse 0 donne \\(c\\) directement ; les deux autres donnent deux équations en \\(a\\) et \\(b\\).",
  "abonnes": "Remplace chaque année connue dans \\(ax^2 + bx + c\\) (\\(x = 0\\) donne \\(c\\)), trouve \\(a\\) et \\(b\\), puis calcule.",
  "b-0-1": "Le point d'abscisse 0 donne \\(c\\) ; les points d'abscisses 1 et −1 donnent deux équations : leur différence élimine \\(a\\).",
  "b-0-2": "Le point d'abscisse 0 donne \\(c\\) ; les deux autres donnent deux équations en \\(a\\) et \\(b\\).",
  "balle": "La hauteur au départ donne \\(c\\) ; les deux autres mesures donnent deux équations en \\(a\\) et \\(b\\).",
  "expr-0-1": "Le point d'abscisse 0 donne \\(c\\) ; les deux autres donnent deux équations en \\(a\\) et \\(b\\).",
  "expr-0-2": "Le point d'abscisse 0 donne \\(c\\) ; les deux autres donnent deux équations en \\(a\\) et \\(b\\).",
  "f2-0-1": "Trouve d'abord \\(a\\), \\(b\\) et \\(c\\) (le point d'abscisse 0 donne \\(c\\)), puis calcule.",
  "c-sans-0": "Écris trois équations ; soustrais-les deux à deux pour éliminer \\(c\\), puis trouve \\(a\\) et \\(b\\).",
  "expr-sans-0": "Écris trois équations ; soustrais-les deux à deux pour éliminer \\(c\\), puis trouve \\(a\\) et \\(b\\).",
  "sommet-3pts": "Deux points ont la même ordonnée : l'axe de symétrie passe à égale distance de leurs abscisses.",
  "v27-f2-val": "Écris trois équations avec les points, trouve \\(a\\), \\(b\\) et \\(c\\), puis calcule.",
}, { seul: 12 });
indicesForme("inter", {
  "deux-droites-graphe": "Le point d'intersection est là où les deux droites se croisent : lis ses coordonnées.",
  "verif-commun": "Remplace les coordonnées du point dans les deux équations : les deux doivent être vraies.",
  "x2-droite": "Égale les deux expressions et résous ; un carré a deux racines opposées.",
  "delta": "Égale les deux expressions, ramène tout d'un côté, puis calcule le discriminant.",
  "deux-droites": "Égale les deux expressions de y, résous en \\(x\\), puis calcule y.",
  "general": "Égale les deux expressions, ramène tout d'un côté, puis résous l'équation du 2e degré.",
  "inter-frac": "Égale les deux expressions, ramène tout d'un côté, puis résous avec le discriminant.",
  "point": "Égale les deux expressions, résous, garde l'abscisse positive, puis calcule son ordonnée.",
  "point-droite": "Égale les deux expressions, résous, garde la plus grande abscisse, puis calcule son ordonnée.",
  "autre-point": "Le point donné te permet de trouver \\(p\\) ; puis égale les deux expressions pour trouver l'autre abscisse.",
  "coef-a": "Égale les deux expressions, ramène tout d'un côté : il n'y a pas de terme constant, mets \\(x\\) en évidence.",
  "distance": "Égale les deux expressions et résous : la distance horizontale est l'écart entre les deux abscisses.",
  "milieu-inter": "Égale les deux expressions et résous ; le milieu a pour coordonnées les moyennes de celles de A et B.",
  "tangente-h": "Un seul point commun : l'équation \\(f(x) = k\\) a un discriminant nul (ou \\(k\\) est la valeur du sommet).",
}, { seul: 12 });
indicesForme("interpar", {
  "meme-a": "Égale les deux expressions : les \\(x^2\\) s'éliminent, il reste une équation du 1er degré.",
  "quelle-equation": "Les points communs ont la même ordonnée : égale les deux expressions et ramène tout d'un côté.",
  "symetriques": "Égale les deux expressions, puis isole \\(x^2\\).",
  "coef2": "Égale les deux expressions, ramène tout d'un côté, puis résous l'équation du 2e degré.",
  "hyperbole": "Égale les deux expressions et multiplie par \\(x\\) : une équation du 2e degré ; son discriminant donne le nombre de points.",
  "hyperbole-droite": "Égale les deux expressions et multiplie par \\(x\\) (\\(x \\ne 0\\)) : une équation du 2e degré.",
  "opposees": "Égale les deux expressions, ramène tout d'un côté, puis mets en évidence.",
  "paraboles-frac": "Égale les deux expressions, ramène tout d'un côté, puis résous avec le discriminant.",
  "point-sym": "Égale les deux expressions et isole \\(x^2\\) ; garde l'abscisse positive, puis calcule son ordonnée.",
  "canon-symetrie": "Écris les deux expressions sous forme canonique : les sommets sont l'un au-dessus de l'autre ; l'axe de symétrie est à égale distance des deux points.",
  "hyperbole-autre": "Le point donné te permet de trouver \\(a\\) ; puis égale les deux expressions pour trouver l'autre abscisse.",
  "hyperbole-param": "Égale les expressions et multiplie par \\(x\\) : une équation du 2e degré ; tangente si son discriminant est nul.",
  "hyperbole-point": "Égale les deux expressions et multiplie par \\(x\\) ; garde la bonne abscisse, puis calcule l'ordonnée.",
  "point-paraboles": "Égale les deux expressions, ramène tout d'un côté, résous, puis calcule l'ordonnée du point demandé.",
}, { seul: 12 });
indicesForme("trinfact", {
  "carre-coef": "Le premier et le dernier terme sont des carrés : le terme en \\(x\\) est-il leur double produit ?",
  "double": "C'est un carré parfait : le terme en \\(x\\) est le double produit.",
  "unitaire": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de \\(x\\).",
  "zeros": "Cherche deux nombres dont le produit est le terme constant et la somme l'opposé du coefficient de \\(x\\).",
  "coef-a": "Mets d'abord −1 en évidence (ou cherche les zéros avec le discriminant), puis factorise.",
  "evidence-trinome": "Mets d'abord en évidence le facteur commun (avec son signe), puis factorise le trinôme qui reste.",
  "reconstruire": "Écris la forme factorisée \\(a(x - x_1)(x - x_2)\\), puis développe.",
  "zero-fraction": "Cherche les zéros avec le discriminant, puis écris \\(a(x - x_1)(x - x_2)\\).",
  "deux-fractions": "Cherche les zéros avec le discriminant, puis écris \\(a(x - x_1)(x - x_2)\\) ; le coefficient peut absorber les dénominateurs.",
  "deux-frac-zeros": "Cherche les zéros avec la formule, puis écris \\(a(x - x_1)(x - x_2)\\) ; le coefficient peut absorber les dénominateurs.",
  "discriminant": "Calcule le discriminant \\(b^2 - 4ac\\) : son signe donne le nombre de zéros.",
  "double-coef": "Mets d'abord en évidence le facteur commun, puis reconnais un carré parfait.",
  "zeros-point": "Écris \\(f(x) = a(x - x_1)(x - x_2)\\) avec les zéros, puis utilise la valeur donnée pour trouver \\(a\\).",
}, { seul: 12 });
indicesForme("bicarre", {
  "evidence": "Mets \\(x^2\\) en évidence, puis utilise le produit nul.",
  "puissance4": "\\(x^4\\) est le carré de \\(x^2\\) : trouve d'abord \\(x^2\\), puis \\(x\\) (deux valeurs opposées).",
  "quatre": "Pose \\(t = x^2\\) : tu obtiens une équation du 2e degré en \\(t\\).",
  "aucune": "Pose \\(t = x^2\\) ; regarde le signe des solutions en \\(t\\) : un carré peut-il être négatif ?",
  "carre": "Pose \\(t = x^2\\) : l'équation en \\(t\\) est un carré parfait.",
  "produit": "Produit nul : résous chaque facteur ; un carré peut-il égaler un nombre négatif ?",
  "un-negatif": "Pose \\(t = x^2\\) ; une solution négative en \\(t\\) ne donne aucun \\(x\\).",
  "un-x-negatif": "Pose \\(t = x^2\\) ; une solution négative en \\(t\\) ne donne aucun \\(x\\).",
  "erreur": "L'élève a donné les solutions en \\(t\\) : il reste à revenir à \\(x\\) (\\(t = x^2\\), deux valeurs opposées).",
  "evidence-bicarre": "Mets \\(x\\) en évidence : il reste une équation bicarrée ; n'oublie pas \\(x = 0\\).",
  "fractions": "Pose \\(t = x^2\\) et résous avec le discriminant ; puis reviens à \\(x\\).",
  "racines": "Pose \\(t = x^2\\) ; puis \\(x\\) est la racine de \\(t\\) ou son opposé (valeurs exactes).",
  "substitution": "Pose \\(u\\) égal à la parenthèse : équation du 2e degré en \\(u\\) ; puis reviens à \\(x\\).",
}, { seul: 12 });
indicesForme("ineqfrac", {
  "quot-frac": "Cherche les zéros du numérateur et du dénominateur, puis fais un tableau des signes (attention au coefficient négatif).",
  "carre-num": "Un carré est toujours positif ou nul : seul le signe du dénominateur décide ; attention au zéro du carré.",
  "comparer-1": "Ne multiplie pas par le dénominateur : soustrais 1 et mets au même dénominateur.",
  "trinome-quot": "Factorise numérateur et dénominateur (zéros de chaque trinôme), puis fais un tableau des signes.",
}, { seul: 12 });
indicesForme("eq3", {
  "evidence": "Mets \\(x\\) en évidence, puis utilise le produit nul.",
  "produit": "Produit nul : résous chaque facteur ; le second est une différence de deux carrés.",
  "ramener": "Ramène tout d'un côté, mets en évidence, puis produit nul ; ne divise pas par \\(x\\).",
  "x2-evidence": "Mets \\(x^2\\) en évidence, puis utilise le produit nul.",
  "carre-parfait": "Mets \\(x\\) en évidence : il reste un carré parfait.",
  "facteur-positif": "Mets \\(x\\) en évidence : le facteur qui reste peut-il s'annuler ?",
  "trinome": "Mets \\(x\\) en évidence, puis factorise le trinôme qui reste.",
  "x2-ramener": "Ramène tout d'un côté et mets \\(x^2\\) en évidence ; ne divise pas par \\(x\\).",
  "erreur": "Diviser par \\(x\\) fait perdre une solution : laquelle ? Et l'autre racine du carré ?",
  "facteur-num": "Mets en évidence le facteur commun (nombre et x), puis factorise le trinôme qui reste.",
  "groupements": "Groupe les termes deux par deux et mets en évidence dans chaque groupe.",
  "racines": "Produit nul : résous chaque facteur ; un carré égal à un nombre positif a deux solutions opposées.",
}, { seul: 12 });
indicesForme("f2formes", {
  "canon-dev": "Développe d'abord le carré, puis multiplie par le coefficient et ajoute la constante.",
  "canon-ordonnee": "L'ordonnée à l'origine est \\(f(0)\\) : remplace \\(x\\) par 0.",
  "fact-zeros": "Produit nul : chaque facteur entre parenthèses donne un zéro (attention aux signes).",
  "canon-image": "Isole le carré, puis prends la racine (deux cas) ; un carré peut-il être négatif ?",
  "dev-k-a": "Trouve \\(h = -b \\div (2a)\\), puis \\(k = f(h)\\).",
  "fact-k": "\\(h\\) est au milieu des zéros ; \\(k\\) est l'image de \\(h\\).",
  "fact-sommet": "L'abscisse du sommet est au milieu des zéros ; son ordonnée est l'image de cette abscisse.",
  "lire-k": "\\(h\\) est la moitié du coefficient de \\(x\\) (au signe près) ; \\(k = f(h)\\).",
  "canon-couple": "Mets a en évidence dans les termes en \\(x\\), complète le carré ; ou \\(h = -b \\div (2a)\\) et \\(k = f(h)\\).",
  "canon-frac": "\\(h\\) est la moitié du coefficient de \\(x\\) (au signe près) ; \\(k = f(h)\\).",
  "canon-zeros": "Résous \\(f(x) = 0\\) : isole le carré, puis prends la racine (deux cas).",
  "fact-dev": "Développe d'abord le produit des deux parenthèses, puis multiplie par le coefficient.",
}, { seul: 12 });
indicesForme("eq2", {
  "carre-facteur": "Ne divise pas par la parenthèse commune : passe tout d'un côté et mets-la en évidence.",
  "construire-frac": "Si a et \\(b\\) sont solutions, alors l'équation peut s'écrire avec le produit \\((x - a)(x - b)\\) : n'oublie pas le coefficient devant \\(x^2\\).",
  "quotient-nul": "Un quotient est nul quand son numérateur est nul et son dénominateur ne l'est pas : vérifie chaque valeur trouvée.",
}, { seul: 12 });
indicesForme("eq2disc", {
  "viete": "Le produit (ou la somme) des solutions se lit sur les coefficients de l'équation.",
}, { seul: 12 });
indicesForme("probeq2", {
  "carre-agrandi": "Appelle \\(c\\) le côté : écris l'aire du grand carré moins l'aire du petit.",
}, { seul: 12 });
indicesForme("ineqfrac", {
  "simple": "Ne multiplie pas par le dénominateur (son signe peut changer) : cherche le zéro du numérateur et la valeur interdite, puis fais un tableau de signes.",
  "numerateur-constant": "Le numérateur ne change jamais de signe : seul le signe du dénominateur compte (valeur interdite exclue).",
  "coef-negatif": "Fais le tableau de signes facteur par facteur : un coefficient négatif devant \\(x\\) renverse le signe de son facteur.",
  "comparer-k": "Ne multiplie pas par le dénominateur : soustrais le nombre des deux côtés, puis mets tout sur un même dénominateur.",
  "trois-facteurs": "Une ligne par facteur dans le tableau de signes ; la valeur interdite reste exclue de la solution.",
  "diff-carres": "Factorise d'abord le numérateur (différence de deux carrés), puis fais le tableau de signes avec la valeur interdite.",
  "cout-moyen": "Le nombre de pièces est positif : tu peux multiplier par lui sans changer le sens de l'inégalité.",
  "x-et-1sur-x": "Ne multiplie pas par \\(x\\) (son signe est inconnu) : passe tout du même côté et mets sur un même dénominateur.",
  "deux-fractions": "Ne fais pas de produit en croix (signes inconnus) : soustrais, mets au même dénominateur, puis tableau de signes.",
}, { seul: 12 });
indicesForme("euclide", {
  "cathete": "Théorème d'Euclide : le carré d'une cathète vaut l'hypoténuse multipliée par la projection de cette cathète.",
  "hauteur": "Théorème de la hauteur : le carré de la hauteur vaut le produit des deux segments de l'hypoténuse.",
  "hypotenuse": "Théorème d'Euclide : le carré d'une cathète vaut l'hypoténuse multipliée par sa projection ; isole l'hypoténuse.",
  "projection": "Théorème d'Euclide : le carré d'une cathète vaut l'hypoténuse multipliée par sa projection ; isole la projection.",
  "h-aire": "Calcule l'aire de deux façons : avec les deux cathètes, puis avec l'hypoténuse et la hauteur.",
  "hauteur-segments": "Appelle \\(p\\) un segment : l'autre vaut l'hypoténuse moins \\(p\\) ; le théorème de la hauteur donne une équation du 2e degré.",
  "pyth-euclide": "Théorème d'Euclide pour la cathète, puis Pythagore pour l'autre côté.",
  "segment": "Théorème de la hauteur : le carré de la hauteur vaut le produit des deux segments.",
  "aire": "Trouve la hauteur avec le théorème de la hauteur, puis l'aire avec l'hypoténuse comme base.",
  "cathete-quad": "Appelle \\(p\\) la projection de la cathète : Euclide donne une équation du 2e degré en \\(p\\).",
  "e83": "Appelle les segments avec une inconnue, puis utilise le théorème de la hauteur.",
  "ecart": "Calcule l'hypoténuse (Pythagore), puis chaque segment avec le théorème d'Euclide.",
  "perimetre": "Additionne les segments pour l'hypoténuse, puis trouve chaque cathète avec le théorème d'Euclide.",
}, { seul: 12 });
indicesForme("geocomb", {
  "carton": "La plus longue baguette est la grande diagonale : diagonale de la base, puis Pythagore avec la hauteur.",
  "losange": "Les diagonales d'un losange se coupent en leur milieu à angle droit : un triangle rectangle avec les demi-diagonales.",
  "toit": "La hauteur coupe la base en deux : trouve-la avec Pythagore, puis l'aire.",
  "tuyau": "Le tuyau le plus court est la hauteur relative à l'hypoténuse : calcule l'aire de deux façons.",
  "cerf-volant": "La diagonale perpendiculaire est coupée en deux : deux triangles rectangles, Pythagore dans chacun.",
  "cone": "Trouve la génératrice g avec Pythagore (rayon et hauteur), puis l'aire latérale.",
  "e82": "Chaque côté du losange est l'hypoténuse d'un triangle rectangle formé par deux demi-côtés du rectangle.",
  "trapeze": "La différence des bases se partage des deux côtés : un triangle rectangle donne la hauteur avec Pythagore.",
  "apotheme": "L'apothème est la hauteur d'une face : Pythagore dans le triangle formé par l'arête latérale et la moitié du côté de base.",
  "losange-aire": "Le côté vient du périmètre ; la demi-diagonale inconnue vient de Pythagore ; aire = produit des diagonales ÷ 2.",
  "pyth-thales": "Calcule le côté qui manque avec Pythagore, puis utilise les parallèles (Thalès) avec le rapport des côtés.",
  "trapeze-diag": "Trouve d'abord la hauteur (Pythagore dans un triangle de côté), puis la diagonale (Pythagore à nouveau).",
}, { seul: 12 });
indicesForme("exactes", {
  "cote-aire": "Le côté est la racine de l'aire : simplifie la racine.",
  "demi-equi": "Le demi-triangle équilatéral : le plus petit côté est opposé à l'angle de 30°, il vaut la moitié de l'hypoténuse.",
  "diag-carre": "La diagonale coupe le carré en deux triangles rectangles isocèles : Pythagore.",
  "h-equi": "La hauteur coupe le triangle équilatéral en deux triangles rectangles : Pythagore avec la moitié du côté.",
  "aire-equi": "Calcule d'abord la hauteur (Pythagore avec la moitié du côté), puis l'aire.",
  "cote-depuis-h": "Dans un triangle équilatéral, la hauteur vaut le côté × √3 ÷ 2 : isole le côté.",
  "diag-rect": "La diagonale est l'hypoténuse d'un triangle rectangle : Pythagore.",
  "perim-diag": "La diagonale d'un carré vaut le côté × √2 : trouve le côté.",
  "carre-cercle-cote": "La diagonale du carré est un diamètre du cercle.",
  "carre-disque": "Le diamètre du disque est le côté du carré : aire du carré moins aire du disque.",
  "cube": "Calcule d'abord la diagonale d'une face, puis la diagonale de l'espace avec Pythagore.",
  "hexagone": "Calcule l'aire d'un triangle équilatéral (hauteur avec Pythagore), puis multiplie.",
}, { seul: 12 });
indicesForme("droitesrem", {
  "inscrit": "Repère quelle lettre de la formule désigne l'hypoténuse : c'est le plus grand côté.",
}, { seul: 12 });
indicesForme("pyth", {
  "rampe-sol": "Mets les deux longueurs dans la même unité ; la rampe est l'hypoténuse.",
  "jogging": "Le circuit triangulaire passe par une diagonale du terrain : calcule-la d'abord.",
  "repere-isocele": "Calcule les longueurs des côtés à partir des écarts entre les coordonnées.",
  "tyrolienne": "Dessine le triangle rectangle : un côté est l'écart de hauteur entre les poteaux, l'autre leur distance.",
  "echelle-glisse": "Calcule d'abord la hauteur atteinte par l'échelle avant qu'elle glisse.",
  "hauteur-angle-droit": "Calcule d'abord le troisième côté, puis écris l'aire de deux manières.",
  "repere-param": "Écris AB² avec les écarts entre les coordonnées : il reste une équation en \\(y\\).",
}, { seul: 12 });
indicesForme("pythfig", {
  "armoire": "Calcule la diagonale du côté sur lequel l'armoire pivote : c'est la hauteur dont elle a besoin.",
  "hexagone": "La hauteur d'un triangle équilatéral le coupe en deux triangles rectangles.",
  "trapeze-rect": "Trace la hauteur depuis le sommet de la petite base : elle forme un triangle rectangle.",
  "chalet": "Le toit forme deux triangles rectangles : la demi-largeur de la façade est un côté de l'angle droit.",
  "pave-inconnue": "Calcule d'abord la diagonale de la base, puis utilise le triangle rectangle qui contient la grande diagonale.",
}, { seul: 12 });
indicesForme("pythrec", {
  "test-choix": "Pour chaque triangle, compare le carré du plus grand côté à la somme des carrés des deux autres.",
  "trouverx": "Le plus grand côté est l'hypoténuse : écris l'égalité de Pythagore.",
  "sommet-droit": "Calcule les carrés des trois longueurs ; le sommet de l'angle droit est opposé au plus grand côté.",
  "perimetre-hyp": "Appelle \\(x\\) un côté de l'angle droit : l'autre vaut périmètre moins hypoténuse moins \\(x\\).",
  "pythrec-param": "Le plus grand côté est \\(x + 4\\) : écris l'égalité de Pythagore et développe.",
  "repere-k": "Rectangle en B : l'hypoténuse est le côté opposé à B. Écris l'égalité de Pythagore avec \\(k\\).",
  "triangle-obtus": "Compare le carré du plus grand côté à la somme des carrés des deux autres.",
}, { seul: 12 });
indicesForme("simil", {
  "semblables-cotes": "Range les côtés de chaque triangle dans l'ordre croissant pour les associer.",
  "semblables-angles": "Calcule le troisième angle de chaque triangle pour associer les sommets qui se correspondent.",
  "semblables-emboites": "Les triangles ADE et ACB ont l'angle en A commun et un autre angle égal : associe les sommets dans cet ordre.",
  "volume-longueur": "Si les longueurs sont multipliées par un nombre, alors les volumes sont multipliés par le cube de ce nombre.",
}, { seul: 12 });
indicesForme("thales", {
  "homme-ombre": "La personne et l'arbre sont verticaux, donc parallèles : écris l'égalité des rapports.",
  "papillon-dec": "Écris l'égalité des rapports de Thalès en partant du point d'intersection des deux droites.",
  "riviere": "Les droites parallèles donnent l'égalité des rapports de Thalès en partant de A.",
  "papillon-perimetre": "Trouve d'abord le rapport de réduction entre les triangles CDE et CAB.",
  "reciproque": "Compare les rapports AD/AB et AE/AC (calcule AB et AC d'abord).",
  "thales-eq2": "Écris l'égalité des rapports, puis fais le produit en croix : une équation du second degré apparaît.",
}, { seul: 12 });
indicesForme("trigo", {
  "acos": "Les côtés connus sont l'adjacent et l'hypoténuse : quel rapport trigonométrique les relie ?",
  "asin": "Les côtés connus sont l'opposé et l'hypoténuse : quel rapport trigonométrique les relie ?",
  "atan": "Les côtés connus sont les deux cathètes : quel rapport trigonométrique les relie ?",
  "cerf-volant": "Fais un croquis : le fil est l'hypoténuse, la hauteur est opposée à l'angle avec le sol.",
  "cos-adj": "On connaît l'hypoténuse et on cherche l'adjacent : quel rapport les relie ?",
  "elevation": "Fais un croquis : la distance au sol est adjacente à l'angle, la hauteur lui est opposée.",
  "sin-opp": "On connaît l'hypoténuse et on cherche l'opposé : quel rapport les relie ?",
  "tan-opp": "On connaît l'adjacent et on cherche l'opposé : quel rapport les relie ?",
  "toboggan": "Fais un croquis : le toboggan est l'hypoténuse, la hauteur est opposée à l'angle avec le sol.",
  "comparer-pentes": "Une pente en % est la tangente de l'angle (× 100) : trouve l'angle de la route A pour comparer.",
  "depression": "Fais un croquis : l'angle de dépression se retrouve au bateau (angles alternes-internes) ; la falaise est opposée à cet angle.",
  "echelle": "Fais un croquis : l'échelle est l'hypoténuse, la distance au mur est adjacente à l'angle avec le sol.",
  "erreur": "Repère le côté cherché par rapport à l'angle : opposé ou adjacent ? Quel rapport l'élève aurait-il dû utiliser ?",
  "hyp": "On connaît l'opposé et on cherche l'hypoténuse : quel rapport les relie ?",
  "ombre": "Fais un croquis : l'arbre et son ombre sont les deux cathètes ; quel rapport les relie à l'angle ?",
  "panneau-route": "La pente donne tan de l'angle ; trouve l'angle, puis la hauteur avec la distance parcourue (hypoténuse).",
  "deux-pentes": "Calcule la montée de chaque tronçon (pente × distance horizontale), puis l'angle du trajet total.",
  "deux-visees": "Écris la hauteur de la tour avec tan de l'angle dans chacun des deux triangles rectangles, puis égale-les.",
  "perimetre-trig": "Calcule les deux cathètes avec le sinus et le cosinus de l'angle connu, puis additionne les trois côtés.",
  "rampe-norme": "La pente maximale donne le rapport hauteur ÷ distance horizontale : déduis la distance horizontale.",
  "route": "La montée et la distance horizontale sont les deux cathètes : utilise tan (mêmes unités !).",
}, { seul: 12 });
indicesForme("trigexact", {
  "complementaire": "Deux angles complémentaires : le cosinus de l'un est le sinus de l'autre.",
  "cos45": "Les angles aigus d'un triangle rectangle isocèle mesurent 45° : utilise cos 45° avec l'hypoténuse.",
  "pente-30": "La pente en % est tan de l'angle, écrite en pourcentage.",
  "pente-45": "La pente en % est tan de l'angle, écrite en pourcentage.",
  "pente-60": "La pente en % est la tangente de l'angle, écrite en pourcentage.",
  "sin30": "On connaît l'hypoténuse et on cherche l'opposé : utilise le sinus de l'angle (valeur exacte).",
  "angle-pente": "La pente (en décimal) est tan de l'angle : utilise la fonction réciproque.",
  "calcul-exact": "Remplace chaque rapport par sa valeur exacte, puis élève au carré avant de multiplier.",
  "pythagore-trig": "Utilise \\(\\sin^2 + \\cos^2 = 1\\) ; l'angle est aigu, donc le cosinus est positif.",
  "sin60": "On connaît l'hypoténuse et on cherche l'opposé : utilise le sinus de l'angle (valeur exacte).",
  "aire-equi": "La hauteur est le côté multiplié par sin 60° ; puis aire = base × hauteur ÷ 2.",
  "denivele": "La pente (en décimal) multipliée par la distance horizontale donne la montée (mêmes unités).",
  "iso-120": "La hauteur issue du sommet coupe le triangle en deux triangles rectangles avec un angle de 60° au sommet.",
  "tan30": "On connaît l'adjacent et on cherche l'opposé : utilise tan de l'angle (valeur exacte).",
  "tan-par-cos": "Dessine un triangle rectangle qui a ce cosinus : calcule le côté opposé avec Pythagore, puis tan.",
}, { seul: 12 });
indicesForme("trigrel", {
  "complement-simple": "Deux angles complémentaires : le cosinus de l'un est le sinus de l'autre.",
  "exacte": "Utilise \\(\\sin^2 + \\cos^2 = 1\\) ; l'angle est aigu, donc le sinus est positif.",
  "sin-vers-cos": "Utilise \\(\\sin^2 + \\cos^2 = 1\\) ; l'angle est aigu, donc le cosinus est positif.",
  "tan-quotient": "tan est le quotient du sinus par le cosinus.",
  "complement-calc": "Remplace \\(\\cos(90° - \\alpha)\\) par \\(\\sin \\alpha\\), puis calcule \\(\\cos \\alpha\\) avec \\(\\sin^2 + \\cos^2 = 1\\).",
  "cos-vers-sin": "Utilise \\(\\sin^2 + \\cos^2 = 1\\) ; l'angle est aigu, donc le sinus est positif.",
  "decimal": "Utilise \\(\\sin^2 + \\cos^2 = 1\\) : calcule d'abord le carré du sinus.",
  "sin-vers-tan": "Calcule d'abord le cosinus avec \\(\\sin^2 + \\cos^2 = 1\\), puis \\(\\tan = \\sin \\div \\cos\\).",
  "tan-vers-cos": "Dessine un triangle rectangle avec cet opposé et cet adjacent : calcule l'hypoténuse avec Pythagore.",
  "tan-vers-sin": "Dessine un triangle rectangle avec cet opposé et cet adjacent : calcule l'hypoténuse avec Pythagore.",
  "v27-trig-tri": "Dessine un triangle rectangle qui a ce cosinus : calcule le côté opposé avec Pythagore, puis la tangente.",
  "complementaire": "La tangente de l'angle complémentaire est \\(\\cos \\alpha \\div \\sin \\alpha\\) : calcule d'abord \\(\\cos \\alpha\\).",
  "simplifier": "Simplifie avant de calculer : \\(\\sin^2 + \\cos^2\\) vaut 1, et \\(\\tan \\alpha \\cdot \\cos \\alpha\\) vaut \\(\\sin \\alpha\\).",
  "somme-sin-cos": "Élève la somme au carré : \\(\\sin^2 + \\cos^2 = 1\\) donne le produit \\(\\sin \\alpha \\cdot \\cos \\alpha\\) ; puis sin et cos sont solutions d'une équation du 2e degré.",
  "tan-entier-cos": "Un \\(\\tan\\alpha\\) entier, c'est opposé ÷ adjacent avec un adjacent égal à 1 : calcule l'hypoténuse avec Pythagore.",
  "tan-entier-sin": "Un tan entier est un quotient opposé ÷ adjacent avec adjacent 1 : calcule l'hypoténuse avec Pythagore.",
}, { seul: 12 });
indicesForme("angtri", {
  "exterieur": "L'angle extérieur et l'angle intérieur en C forment un angle plat ; ou : l'angle extérieur vaut la somme des deux autres angles.",
  "parallelogramme": "Deux angles consécutifs d'un parallélogramme sont supplémentaires.",
  "polygone": "Somme des angles d'un polygone à \\(n\\) côtés : \\((n - 2) \\times 180°\\) ; partage-la entre les angles égaux.",
  "sommet": "La somme des angles d'un triangle vaut 180° ; les deux angles à la base sont égaux.",
  "ecarts": "Appelle \\(x\\) le plus petit angle, écris les deux autres avec \\(x\\), puis la somme des angles.",
  "nb-cotes": "Calcule l'angle extérieur (180° moins l'angle) : les angles extérieurs font ensemble 360°.",
  "proportion": "Les 180° se partagent en parts proportionnelles : combien de parts en tout ?",
  "trapeze": "La somme des angles d'un quadrilatère vaut 360° ; deux angles sont droits.",
  "trois-egaux": "La somme des angles d'un quadrilatère vaut 360°.",
  "isocele-exterieur": "L'angle extérieur et l'angle intérieur en B sont supplémentaires ; les angles à la base sont égaux.",
  "polygone-rapport": "Angle intérieur + angle extérieur = 180° : trouve l'angle extérieur, puis combien en faut-il pour 360° ?",
  "polygone-somme": "Somme des angles = \\((n - 2) \\times 180°\\) : résous pour \\(n\\).",
  "quadri-equation": "La somme des angles d'un quadrilatère vaut 360° : additionne les expressions et résous.",
}, { seul: 12 });
indicesForme("angles", {
  "trou-cercle": "OA et OB sont deux rayons : le triangle OAB est isocèle en O.",
  "trou-isocele": "Le triangle est isocèle : ses angles à la base sont égaux ; puis l'angle cherché et l'angle en B sont supplémentaires.",
  "trou-thales": "Le triangle inscrit dans un demi-cercle est rectangle ; OA = OC : un triangle isocèle apparaît.",
  "justif-hypothese": "Une figure qui « a l'air » ne prouve rien : que dit l'énoncé exactement sur le triangle ?",
  "justif-ordre": "Quel angle faut-il trouver d'abord ? Utilise le triangle isocèle formé par deux rayons.",
  "justif-propriete": "Deux angles inscrits qui interceptent le même arc : quelle propriété les relie ?",
  "justif-reciproque": "On part d'angles égaux pour conclure au parallélisme : c'est la réciproque de quelle propriété ?",
  "justif-erreur": "Repère le triangle isocèle formé par deux rayons, puis l'angle au centre ; où l'élève s'est-il trompé ?",
  "trapeze-x": "Deux angles du trapèze du même côté d'un côté oblique sont supplémentaires (bases parallèles) : écris l'équation.",
}, { seul: 12 });
indicesForme("cercthales", {
  "rayon": "La tangente est perpendiculaire au rayon au point de contact : le triangle OTP est rectangle en T.",
  "tangente-angle": "La tangente est perpendiculaire au rayon (OT) : le triangle OPT est rectangle en T.",
  "circonscrit-hyp": "Si un triangle rectangle est inscrit dans un cercle, alors son hypoténuse est un diamètre.",
  "tangentes-angle": "Chaque tangente est perpendiculaire à son rayon : regarde le quadrilatère formé par P, T, O et T'.",
  "deux-tangentes": "Le triangle formé par O, P et un point de contact est rectangle au point de contact.",
  "e92": "Le triangle formé par O, P et un point de contact est rectangle au point de contact.",
  "rect-inscrit": "La diagonale d'un rectangle inscrit est un diamètre du cercle.",
  "thales-hauteur": "C est sur un cercle de diamètre [AB] : le triangle ABC est rectangle en C. Calcule d'abord le troisième côté.",
}, { seul: 12 });

// 14.12 soir : 233 indices de 1re en attente appliqués (décision de l'enseignant : plafond « 12, tous chapitres vus » + 5 Ko, tools/poids.md)
indicesForme("contrex", {
  "ce-cx": "Les contre-exemples sont les \\(x\\) pour lesquels l'inégalité est fausse : ramène tout d'un côté, factorise, puis étudie le signe.",
  "ce-cxx": "Les contre-exemples sont les \\(x\\) pour lesquels l'inégalité est fausse : ramène tout d'un côté, factorise, puis étudie le signe.",
  "ce-x3": "Les contre-exemples sont les \\(x\\) pour lesquels l'inégalité est fausse : ramène tout d'un côté, factorise, puis étudie le signe.",
  "compter-ce-2n21": "Calcule l'expression pour chaque entier de l'intervalle et teste si le résultat est premier.",
  "compter-ce-3n2": "Calcule l'expression pour chaque entier de l'intervalle et teste si le résultat est premier.",
  "compter-ce-n22": "Calcule l'expression pour chaque entier de l'intervalle et teste si le résultat est premier.",
  "compter-ce-n2n1": "Calcule l'expression pour chaque entier de l'intervalle et teste si le résultat est premier.",
  "existe-3": "Appelle le plus petit nombre avec une lettre, écris les suivants, puis l'équation de la somme : la solution convient-elle (entier, parité) ?",
  "existe-4": "Appelle le plus petit nombre \\(n\\), écris les suivants, puis l'équation de la somme : la solution est-elle un entier ?",
  "existe-5": "Appelle le plus petit nombre avec une lettre, écris les suivants, puis l'équation de la somme : la solution convient-elle (entier, parité) ?",
  "lequel-contre": "Un contre-exemple respecte les conditions de l'affirmation (deux nombres premiers) mais donne un résultat qui la contredit.",
  "lequel-pair4": "Un contre-exemple vérifie la condition « si … » mais pas la conclusion « alors … ».",
  "lequel-sq": "Un contre-exemple vérifie la condition « si … » mais pas la conclusion « alors … » : pense aux nombres négatifs.",
  "lesquelles-fausses": "Pour chaque conjecture, cherche un seul entier qui la contredit ; essaie de petites valeurs.",
  "m-consecutifs": "Écris la somme de \\(m\\) entiers consécutifs à partir de \\(n\\) : quand est-elle un multiple de \\(m\\) ? Teste de petites valeurs de \\(m\\).",
  "multiple-produit": "Quel est le plus petit multiple commun des deux nombres ? Est-il un multiple du produit ?",
  "premier-n2n1": "Teste \\(n = 0, 1, 2\\ldots\\) ; une valeur particulière rend l'expression divisible par son terme constant.",
  "si-premier-2p1": "Teste les nombres premiers dans l'ordre, à partir de 2, jusqu'à ce que le résultat ne soit pas premier.",
  "si-premier-4p1": "Teste les nombres premiers dans l'ordre, à partir de 2, jusqu'à ce que le résultat ne soit pas premier.",
  "si-premier-6p1": "Teste les nombres premiers dans l'ordre, à partir de 2, jusqu'à ce que le résultat ne soit pas premier.",
}, { seul: 12 });
indicesForme("ensembles", {
  "classer2": "Simplifie d'abord chaque nombre (racines, fractions, périodiques) : lesquels s'écrivent comme une fraction ?",
  "classer": "Simplifie d'abord chaque nombre (racines, fractions) : lesquels sont des entiers relatifs ?",
  "complement": "Le complémentaire contient tous les réels qui ne sont pas dans l'intervalle : attention à la borne, incluse d'un côté, exclue de l'autre.",
  "compte-ferme": "Les deux bornes sont comprises : compte les entiers de la borne de gauche à celle de droite, sans oublier 0.",
  "compte-ouvert": "Les bornes sont exclues : compte seulement les entiers strictement entre les deux, sans oublier 0.",
  "difference": "Dessine les deux intervalles sur une droite : enlève de A la partie qui est dans B (attention aux bornes).",
  "distance": "Une distance à un nombre plus petite que \\(r\\) : \\(x\\) est entre ce nombre moins r et ce nombre plus \\(r\\).",
  "double-ineq": "Divise les trois membres par le coefficient de \\(x\\) (positif : le sens ne change pas).",
  "ecrire-int": "Inégalités strictes : les bornes sont exclues, le crochet est tourné vers l'extérieur.",
  "inter-compte": "Trouve d'abord l'intersection (partie commune), puis compte ses entiers en tenant compte des bornes.",
  "inter-infini": "Trouve d'abord l'intersection, puis compte ses entiers en tenant compte des bornes exclues.",
  "inter": "L'intersection est la partie commune : prends la plus grande des bornes de gauche et la plus petite des bornes de droite.",
  "inter-param": "Écris l'intersection en fonction de \\(a\\), puis compte ses entiers : il en faut exactement le nombre voulu.",
  "plus-grand-entier": "Regarde la borne de droite : est-elle comprise ou exclue ?",
  "plus-petit-entier": "Regarde la borne de gauche : est-elle comprise ou exclue ?",
  "venn-deux": "Fais un diagramme : combien ont au moins un des deux ? Compare avec la somme des deux groupes.",
  "venn": "Fais un diagramme : ceux qui parlent les deux langues sont comptés dans les deux groupes.",
}, { seul: 12 });
indicesForme("factor2", {
  "aire-rect": "Factorise l'aire : l'autre facteur est la longueur. Puis écris le périmètre.",
  "carre-parfait": "Mets d'abord en évidence le facteur numérique commun, puis reconnais un carré parfait.",
  "carre-parfait-simple": "Le premier et le dernier terme sont des carrés : l'autre terme est-il leur double produit ?",
  "diff-carres-binomes": "C'est une différence de deux carrés de binômes : factorise avec \\(a^2 - b^2 = (a - b)(a + b)\\), puis réduis chaque facteur.",
  "diff-carres-bloc": "La parenthèse au carré joue le rôle de \\(a\\) : c'est une différence de deux carrés.",
  "diff-carres": "Mets d'abord en évidence le facteur numérique commun, puis reconnais une différence de deux carrés.",
  "diff-carres-simple": "C'est une différence de deux carrés : \\(a^2 - b^2 = (a - b)(a + b)\\).",
  "evidence-carre": "Mets d'abord en évidence le facteur commun, puis regarde ce qui reste : un carré parfait ?",
  "evidence-puis-diff": "Mets d'abord en évidence le facteur commun, puis regarde ce qui reste : une différence de deux carrés ?",
  "groupement": "Groupe les termes deux par deux et mets en évidence dans chaque groupe : un facteur commun apparaît.",
  "groupement-identite": "Factorise chaque paire séparément (identité remarquable d'un côté, mise en évidence de l'autre) : un facteur commun apparaît.",
  "groupement-param": "Factorise les deux premiers termes : le facteur commun doit aussi apparaître dans les deux derniers.",
  "groupement-somme": "Groupe les termes deux par deux et mets en évidence dans chaque groupe : un facteur commun apparaît.",
  "mise-en-evidence": "Cherche le plus grand facteur commun aux deux termes (nombre et lettre).",
  "non-unitaire": "Cherche les zéros du trinôme (discriminant), puis écris \\(a(x - x_1)(x - x_2)\\).",
  "somme-produit": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de \\(x\\).",
  "x4": "\\(x^4\\) est le carré de \\(x^2\\) : c'est une différence de deux carrés ; un des facteurs se factorise encore.",
  "zeros-poly": "Écris P sous forme factorisée avec ses trois zéros, puis cherche le terme constant.",
}, { seul: 12 });
indicesForme("implication", {
  "ce-reciproque": "Écris la réciproque, puis cherche le plus petit entier qui vérifie sa condition sans vérifier sa conclusion.",
  "compte-mult6": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-pair-carre": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-produit-nul": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-pythagore": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-somme-xy": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-termine-0": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "compte-xcx": "Une implication et sa contraposée ont toujours la même valeur : il suffit d'étudier l'implication et sa réciproque.",
  "contraposee-c2": "Un entier impair s'écrit 2k + 1 : calcule son carré et montre qu'il a la même forme.",
  "contraposee-c3a": "Un entier qui n'est pas un multiple de 3 s'écrit 3k + 1 ou 3k + 2 : calcule le carré dans chaque cas.",
  "contraposee-c3b": "Un entier qui n'est pas un multiple de 3 s'écrit 3k + 1 ou 3k + 2 : calcule le carré dans chaque cas.",
  "multiples-ab": "Teste chaque sens : un multiple de l'un est-il toujours un multiple de l'autre ? Cherche un contre-exemple.",
  "negation-et": "L'énoncé « A et B » est faux dès qu'une des deux conditions est fausse : compte plutôt ceux où il est vrai.",
  "negation-ou": "L'énoncé « A ou B » est faux seulement si les deux conditions sont fausses.",
  "negation-si3": "« Si …, alors … » est faux seulement quand la condition est vraie et la conséquence fausse.",
  "negation-si": "« Si …, alors … » est faux seulement quand la condition est vraie et la conséquence fausse.",
  "reconnaitre-contra": "La contraposée de « si P, alors Q » est « si non Q, alors non P » : nie les deux et échange-les.",
  "reconnaitre-rec": "La réciproque de « si P, alors Q » est « si Q, alors P » : on échange seulement.",
  "reels-abs": "Traduis la condition avec la valeur absolue en encadrement, puis compare les deux ensembles.",
  "reels-inv": "Teste chaque sens ; pense aux nombres négatifs pour l'inverse.",
  "reels-x2c": "Teste chaque sens ; pense aux nombres négatifs pour le carré.",
  "reels-x2cx": "Résous la première inégalité (ramène tout d'un côté, factorise), puis compare les deux ensembles.",
  "reels-x2lt": "Teste chaque sens ; pense aux nombres négatifs pour le carré.",
  "reels-x3": "La fonction cube est croissante sur tous les réels : que peut-on en déduire pour les deux sens ?",
  "sens-carre-losange": "Teste chaque sens : tout carré est-il un losange ? Tout losange est-il un carré ?",
  "sens-mult4-termine4": "Teste chaque sens avec des exemples : cherche un contre-exemple pour chaque implication.",
  "sens-mult6": "Teste chaque sens : être multiple de 6, est-ce la même chose qu'être pair et multiple de 3 ?",
  "sens-plus-grand": "Teste chaque sens ; pense aux nombres négatifs pour le carré.",
  "sens-produit-nul": "Teste chaque sens : un produit nul a-t-il toujours un facteur nul ? Et l'inverse ?",
  "sens-pythagore": "Le théorème de Pythagore donne un sens, sa réciproque l'autre : sont-ils vrais tous les deux ?",
  "vie-astronautes": "D'une phrase « si …, alors … », on conclut la conséquence quand la condition est vraie, et la négation de la condition quand la conséquence est fausse.",
  "vie-batterie": "D'une phrase « si …, alors … », on conclut la conséquence quand la condition est vraie, et la négation de la condition quand la conséquence est fausse.",
  "vie-jazz": "D'une phrase « si …, alors … », on conclut la conséquence quand la condition est vraie, et la négation de la condition quand la conséquence est fausse.",
  "vie-parapluie": "D'une phrase « si …, alors … », on conclut la conséquence quand la condition est vraie, et la négation de la condition quand la conséquence est fausse.",
  "vie-vitrine": "D'une phrase « si …, alors … », on conclut la conséquence quand la condition est vraie, et la négation de la condition quand la conséquence est fausse.",
}, { seul: 12 });
indicesForme("ineq2", {
  "carre-borne": "Ramène tout d'un côté et factorise ; attention, les nombres négatifs ont aussi de grands carrés.",
  "carre-parfait": "C'est un carré : peut-il être strictement négatif ?",
  "coef-a": "Trouve les zéros ; a est négatif : le trinôme est négatif à l'extérieur des zéros.",
  "compte-entiers": "Résous d'abord l'inéquation (zéros et signe), puis compte les entiers de l'intervalle obtenu.",
  "delta-negatif": "Calcule le discriminant : s'il est négatif, le trinôme garde toujours le signe de \\(a\\).",
  "diff-carres": "Factorise (différence de deux carrés), puis fais un tableau des signes.",
  "erreur": "Prendre la racine oublie les nombres négatifs : ramène tout d'un côté et factorise.",
  "facteurs-donnes": "Fais un tableau des signes avec les deux zéros ; le coefficient de \\(x^2\\) est positif : signe à l'extérieur des zéros ?",
  "f-g": "Ramène tout d'un côté : étudie le signe de \\(f(x) - g(x)\\).",
  "produit": "Les zéros se lisent sur les facteurs ; fais un tableau des signes.",
  "produit-signe": "Un carré est toujours positif ou nul : étudie le signe des autres facteurs, sans oublier le zéro du carré.",
  "rectangle": "Exprime l'autre côté avec le demi-périmètre, écris l'aire en fonction de \\(x\\), puis l'inéquation.",
  "signe-point": "Le trinôme a le signe de \\(a\\) à l'extérieur des zéros, le signe contraire entre eux : où est le nombre ?",
  "toujours-vrai": "Toujours négatif : a est négatif et le trinôme n'a pas de zéro ; que doit valoir le discriminant ?",
  "trinome-simple": "Trouve les zéros du trinôme, puis utilise le signe de \\(a\\) à l'extérieur des zéros.",
  "zeros-donnes": "Le trinôme a le signe de \\(a\\) à l'extérieur des zéros, le signe contraire entre eux.",
}, { seul: 12 });
indicesForme("modaff", {
  "abonnement": "Écris le prix avec et sans abonnement en fonction du nombre d'entrées, puis l'inéquation.",
  "benefice": "Écris le bénéfice : ce que rapporte chaque objet (vente moins coût) fois le nombre d'objets, moins les frais fixes.",
  "bougie": "Calcule de combien la bougie raccourcit par heure, puis sa hauteur au départ ; écris \\(h(t)\\), puis résous.",
  "cartes": "Entre les deux commandes, la part fixe ne change pas : de combien le prix augmente-t-il pour les unités en plus ?",
  "expr-deux-points": "Calcule le prix par unité avec la différence entre les deux commandes, puis la part fixe.",
  "expr-km": "Le coût = partie fixe + prix par km × nombre de km.",
  "expr-seance": "Le coût = partie fixe + prix par séance × nombre de séances.",
  "forfait": "Le prix = partie fixe + prix par unité × nombre d'unités.",
  "location": "Écris le prix de chaque offre en fonction du nombre de km, puis compare (égalité, puis inéquation).",
  "musique": "Le prix = inscription + prix par leçon × nombre de leçons.",
  "piscine": "Le prix = abonnement + prix par entrée × nombre d'entrées.",
  "reservoir": "Écris la quantité restante en fonction des km parcourus (consommation par km), puis résous.",
  "taxi": "Enlève la prise en charge de la somme disponible : combien de km le reste paie-t-il ? (km entiers)",
  "velos": "Entre les deux durées, la part fixe ne change pas : de combien le prix augmente-t-il pour les heures en plus ?",
}, { seul: 12 });
indicesForme("morceaux", {
  "absmorceaux": "Pour ces valeurs de \\(x\\), l'intérieur de la valeur absolue est-il positif ou négatif ? Teste avec un exemple.",
  "choix-branche": "Compare la valeur de \\(x\\) à la frontière pour savoir quelle ligne utiliser.",
  "continuite2": "À chaque frontière, les deux expressions voisines doivent donner la même valeur : deux équations.",
  "continuite": "Continu à la frontière : les deux expressions doivent donner la même valeur en ce point.",
  "deux-affines": "Résous l'équation avec chaque expression, puis garde seulement les solutions qui sont dans le bon intervalle.",
  "equation": "Résous l'équation avec chaque expression, puis garde seulement les solutions qui sont dans le bon intervalle.",
  "fof": "Calcule d'abord l'image intérieure, puis applique \\(f\\) à ce résultat (en choisissant à nouveau la bonne branche).",
  "image-branche": "Compare la valeur de \\(x\\) à la frontière pour choisir la bonne expression, puis calcule.",
  "image": "Compare la valeur de \\(x\\) à la frontière (attention à « ≤ » ou « < ») pour choisir la bonne expression.",
  "lecture": "Repère la valeur de \\(x\\) sur l'axe horizontal : sur quelle partie de la courbe tombes-tu ?",
  "somme-images": "Pour chaque valeur de \\(x\\), choisis d'abord la bonne branche, puis calcule.",
  "tarif-forfait": "Les premières unités sont dans le forfait : combien d'unités supplémentaires faut-il payer ?",
  "tarifinv-parking": "Enlève d'abord le forfait du montant payé : combien d'heures supplémentaires le reste paie-t-il ?",
  "tarifinv-taxi": "Enlève d'abord le forfait du montant payé : combien de kilomètres supplémentaires le reste paie-t-il ?",
  "tarif-parking": "Les premières heures sont dans le forfait : combien d'heures supplémentaires faut-il payer ?",
  "tarif-taxi": "Les premiers kilomètres sont dans le forfait : combien de kilomètres supplémentaires faut-il payer ?",
  "tarif-velo": "Les premières heures sont dans le forfait : combien d'heures supplémentaires faut-il payer ?",
  "trois-morceaux": "Résous l'équation avec chaque expression, puis garde seulement les solutions qui sont dans le bon intervalle.",
}, { seul: 12 });
indicesForme("optim", {
  "abscisse": "L'abscisse du sommet est \\(-b \\div (2a)\\).",
  "benefice": "Le bénéfice est maximal au sommet de la parabole : calcule son abscisse \\(-b \\div (2a)\\).",
  "canon-param": "L'abscisse du sommet \\(-b \\div (2a)\\) donne \\(b\\) ; la valeur du maximum donne ensuite \\(c\\).",
  "cout": "Le coût est minimal au sommet de la parabole : calcule son abscisse \\(-b \\div (2a)\\).",
  "jet": "Trouve l'abscisse du sommet \\(-b \\div (2a)\\), puis calcule la hauteur en ce point.",
  "max-ou-min": "Regarde le signe du coefficient de \\(x^2\\) : parabole tournée vers le haut ou vers le bas ?",
  "nombres": "Si l'un des nombres est \\(x\\), l'autre est la somme moins \\(x\\) : écris le produit, puis cherche son sommet.",
  "prix": "Appelle \\(x\\) le nombre de baisses : écris le prix et le nombre de joueurs en fonction de \\(x\\), puis la recette.",
  "produit-somme": "Si l'un des nombres est \\(x\\), l'autre est la somme moins \\(x\\) : écris le produit, puis cherche son sommet.",
  "recette": "La recette est maximale au sommet de la parabole : calcule son abscisse \\(-b \\div (2a)\\).",
  "rect": "Exprime l'autre côté avec la barrière restante (pas de barrière contre la façade), écris l'aire, puis cherche son sommet.",
  "rect-mur": "Exprime la longueur avec le grillage restant (deux largeurs seulement), écris l'aire en fonction de \\(x\\), puis cherche son sommet.",
  "valeur-ext": "Trouve l'abscisse du sommet \\(-b \\div (2a)\\), puis calcule \\(f\\) en ce point.",
  "valeur-frac": "Trouve l'abscisse du sommet \\(-b \\div (2a)\\) (une fraction), puis calcule \\(f\\) en ce point.",
  "valeur-sommet": "Remplace \\(x\\) par l'abscisse du sommet dans l'expression.",
  "verger": "Appelle \\(x\\) le nombre de plants ajoutés : écris le nombre de plants et le rendement par plant, puis la production totale.",
  "vertical": "Trouve l'instant du sommet \\(-b \\div (2a)\\), puis calcule la hauteur à cet instant.",
}, { seul: 12 });
indicesForme("polyop", {
  "carre-moins-produit": "Développe chaque partie avec son identité ; le « − » devant le produit change le signe de tous ses termes.",
  "cube": "Écris le cube comme carré × binôme ; développe chaque partie, puis soustrais (tous les signes changent).",
  "cubique": "Multiplie chaque terme du premier facteur par chaque terme du second, puis réduis.",
  "difference-carres": "Développe chaque carré, mets le second entre parenthèses : le « − » change tous ses signes.",
  "double-distrib": "Multiplie chaque terme du premier facteur par chaque terme du second, puis réduis.",
  "erreur": "Regarde le « − » devant le second carré : l'élève a-t-il changé le signe de tous les termes ?",
  "identite-carre": "Identité \\((a - b)^2\\) : n'oublie pas le double produit.",
  "identite-diff": "Identité \\((a - b)(a + b) = a^2 - b^2\\) : attention au carré du coefficient.",
  "identite-param": "Développe les deux carrés avec les identités, réduis, puis compare avec le membre de droite.",
  "identite-triple": "Multiplie d'abord les deux facteurs conjugués \\((a - b)(a + b)\\), puis le résultat par le troisième.",
  "identite-x2": "Identité \\((a - b)(a + b) = a^2 - b^2\\), avec a qui contient \\(x^2\\).",
  "moins-parenthese": "Développe chaque produit ; le facteur négatif change le signe des termes de sa parenthèse.",
  "trois-facteurs": "Développe d'abord deux facteurs, puis multiplie le résultat par le troisième.",
}, { seul: 12 });
indicesForme("sysgraph", {
  "bougies": "Les deux bougies ont la même hauteur au point où les courbes se croisent : lis-le sur le graphique.",
  "concourantes": "Calcule le point d'intersection des deux premières droites, puis impose que la troisième y passe.",
  "concourantes-lues": "Lis le point d'intersection, puis remplace ses coordonnées dans l'équation de la troisième droite.",
  "confondues": "Infinité de solutions : la deuxième équation doit être un multiple de la première, second membre compris.",
  "demi-unites": "Repère entre quelles lignes du quadrillage se trouve le point : ses coordonnées sont des demi-unités.",
  "egaliser": "Au point commun, les deux y sont égaux : égale les deux expressions et résous en \\(x\\).",
  "egaliser-frac": "Au point commun, les deux y sont égaux : égale les deux expressions et résous en \\(x\\).",
  "lecture-1": "La solution est le point où les deux droites se coupent : lis ses coordonnées.",
  "lecture-general": "La solution est le point où les deux droites se coupent : lis ses coordonnées, puis vérifie-les dans les équations.",
  "lecture": "La solution est le point où les deux droites se coupent : lis ses coordonnées, puis vérifie-les dans les équations.",
  "lue-calculee": "Lis l'ordonnée à l'origine et la pente de (d), écris son équation, puis égale les deux expressions.",
  "nb-sol": "Compare les pentes et les ordonnées à l'origine : droites sécantes, parallèles ou confondues ?",
  "paralleles": "Aucune solution : les droites sont parallèles et distinctes ; écris les deux équations sous la forme \\(y = mx + h\\).",
  "param-carre": "Aucune solution : les coefficients de \\(x\\) et \\(y\\) sont proportionnels ; écris cette condition, puis élimine la valeur qui rend les droites confondues.",
  "pente-lue-parallele": "Aucune solution : les droites sont parallèles ; lis la pente de la droite tracée.",
  "propor": "Aucune solution : les coefficients de \\(x\\) et \\(y\\) sont proportionnels, mais pas les seconds membres.",
  "trois-droites": "Reconnais chaque droite par son ordonnée à l'origine et sa pente, puis lis le point commun aux deux droites demandées.",
  "unique": "Pas une seule solution : les coefficients de \\(x\\) et \\(y\\) sont proportionnels.",
  "verif-point": "Remplace \\(x\\) et \\(y\\) par les coordonnées du point dans chaque équation : les deux doivent être vraies.",
}, { seul: 12 });
indicesForme("sysineq", {
  "double": "Fais la même opération sur les trois membres.",
  "double-frac": "Multiplie les trois membres par le dénominateur, puis isole \\(x\\) (attention au signe de son coefficient).",
  "fractions": "Résous chaque inéquation séparément (multiplie par le dénominateur positif), puis prends l'intersection.",
  "inter-donnees": "Les solutions doivent vérifier les deux conditions à la fois : c'est l'intersection.",
  "negatif": "Résous chaque inéquation séparément ; en divisant par un nombre négatif, le sens change.",
  "notes": "Écris la moyenne des trois notes en fonction de \\(x\\), puis l'inéquation ; garde aussi la condition sur les notes possibles.",
  "rectangle": "Exprime la longueur avec le demi-périmètre, puis écris une inéquation pour chaque condition.",
  "simple": "Résous chaque inéquation séparément, puis prends l'intersection.",
  "sys-param": "Les solutions entières vont de \\(a + 1\\) à 10 : combien y en a-t-il en fonction de \\(a\\) ?",
  "trois": "Résous chaque inéquation séparément, puis prends l'intersection des trois.",
  "verif-sys": "Remplace \\(x\\) par le nombre dans chaque inéquation : les deux doivent être vraies.",
  "vide": "Dessine les deux conditions sur une droite : ont-elles une partie commune ?",
}, { seul: 12 });
indicesForme("tradalg", {
  "carre-impair": "Écris le nombre impair, mets-le au carré, puis développe.",
  "carre-pair": "Écris le nombre pair, mets-le au carré, puis développe.",
  "consecutifs-grand": "Écris les nombres en partant du plus grand : \\(n,\\ n - 1,\\ \\ldots\\) puis additionne.",
  "consecutifs-milieu": "Écris les nombres autour du milieu : \\(n - 2,\\ n - 1,\\ n,\\ n + 1,\\ n + 2\\), puis additionne.",
  "consecutifs-petit": "Écris les nombres en partant du plus petit : \\(n,\\ n + 1,\\ \\ldots\\) puis additionne.",
  "diff-carres": "Écris le grand nombre en fonction de \\(n\\), développe son carré, puis soustrais \\(n^2\\).",
  "diff-renverse2": "Écris la différence avec les chiffres, réduis, puis mets en évidence le plus grand facteur commun.",
  "diff-renverse3": "Écris la différence avec les chiffres : le chiffre des dizaines disparaît ; mets en évidence le facteur commun.",
  "double-impair": "Écris le nombre impair, puis multiplie par 2.",
  "impairs-consecutifs": "Deux impairs consécutifs : le suivant vaut 2 de plus.",
  "impairs-somme": "Écris les trois impairs à partir de \\(2n + 1\\), additionne, puis résous l'équation.",
  "moyenne-consecutifs": "Écris l'impair suivant (2 de plus), additionne, puis divise par 2.",
  "multiples-consecutifs": "Les multiples suivants augmentent chaque fois du même nombre : écris-les avec la lettre, puis additionne.",
  "pair-impair": "Écris le nombre pair et le nombre impair qui le suit, puis additionne.",
  "produit-pairs": "Deux pairs consécutifs : le suivant vaut 2 de plus ; écris leur produit, puis développe.",
  "quotient-reste-max": "Si quotient et reste valent \\(q\\), alors \\(n = (\\text{diviseur}) \\times q + q\\) ; et le reste est plus petit que le diviseur.",
  "quotient-reste-nb": "Si quotient et reste valent \\(q\\), alors \\(n = (\\text{diviseur}) \\times q + q\\) ; quelles valeurs \\(q\\) peut-il prendre ?",
  "reste": "Découpe l'expression : un terme est un multiple du diviseur ; le reste vient de l'autre.",
  "reste-double": "Écris le double sous la forme (multiple du diviseur) + (reste) ; vérifie que le reste est plus petit que le diviseur.",
  "somme-renverse": "Écris la somme avec les chiffres, réduis, puis mets en évidence le facteur commun.",
  "trois-chiffres": "Multiple de 5 : le chiffre des unités est 0 ou 5 ; cherche ensuite les deux premiers chiffres.",
  "unites": "Développe le produit : la partie multiple de 10 ne change pas le chiffre des unités.",
}, { seul: 12 });
indicesForme("transf", {
  "abs-xmin": "Écris \\(g(x)\\) en remplaçant \\(x\\) par \\((x + 1)\\) dans \\(f\\), puis repère où la valeur absolue s'annule.",
  "axe-point": "L'axe de symétrie donne \\(h\\) ; le point donne ensuite \\(k\\).",
  "calcul-g": "Calcule d'abord la valeur à l'intérieur de \\(f\\), utilise la valeur connue, puis termine le calcul.",
  "canonique": "Écris l'expression sous forme canonique (complète le carré) : le sommet donne la translation.",
  "decalage": "Le nombre ajouté à \\(x\\) dans la valeur absolue décale le graphe horizontalement, dans le sens contraire de son signe.",
  "deux-images": "Remplace les deux valeurs dans \\((x - h)^2\\) : deux équations ; cherche \\(h\\) qui convient aux deux.",
  "ecrire-g": "Décaler vers la droite : on remplace \\(x\\) par \\((x - \\text{décalage})\\) ; vers le bas : on soustrait au résultat.",
  "etirement-sommet": "Repère le sommet de \\(f\\), puis applique les transformations : décalage horizontal, puis multiplication et décalage vertical.",
  "point": "\\(g(x) = f(x + c) + d\\) : le point se déplace de \\(-c\\) horizontalement et de \\(d\\) verticalement.",
  "point-k": "\\(g(x) = k \\cdot f(x + c) + d\\) : le point se déplace de \\(-c\\) horizontalement ; son ordonnée est multipliée par \\(k\\), puis on ajoute \\(d\\).",
  "sommet-compose": "Le sommet de \\(f\\) se déplace avec la transformation : horizontalement de l'opposé du nombre ajouté à \\(x\\), verticalement du nombre ajouté.",
  "sommet": "Forme \\((x - h)^2 + k\\) : le sommet est \\((h\\,;\\,k)\\) ; attention au signe de \\(h\\).",
}, { seul: 12 });
/* 18.12 (/contenu N3 1re, MUST 3 ; rapport tools/archive/contenu_n3_1c_18-12.md) : indices des vrais N3 neufs (premier pas, sans résultat). */
indicesForme("bicarre", { "bic-rectangle": "Note \\(x\\) un côté : l'autre vaut l'aire divisée par \\(x\\). Pythagore avec la diagonale, puis remplace \\(x^2\\) par une nouvelle inconnue : équation du 2e degré.", "bic-param": "Remplace \\(x\\) par la solution donnée pour trouver \\(c\\) ; puis remplace \\(x^2\\) par une nouvelle inconnue." }, { seul: 12 });
indicesForme("eq3", { "eq3-param": "Remplace \\(x\\) par la solution donnée : tu obtiens \\(m\\). Puis mets \\(x\\) en évidence.", "eq3-grouper": "Ramène tout dans un membre, puis groupe les deux premiers termes et les deux derniers : un facteur commun apparaît." }, { seul: 12 });
indicesForme("f2", { "f2-arche": "Place l'origine au milieu, au sol : le sommet est sur l'axe vertical, et l'arche touche le sol à une demi-largeur du milieu.", "f2-jet": "Le départ et l'arrivée sont les zéros ; le sommet est au milieu, à la hauteur maximale." }, { seul: 12 });
indicesForme("f2formes", { "canon-zeros-f0": "Forme factorisée avec les deux zéros ; \\(f(0)\\) donne \\(a\\) ; le sommet est au milieu des zéros.", "sommet-coefs": "Écris \\(a(x - h)^2 + k\\) avec le sommet, puis développe et compare." }, { seul: 12 });
indicesForme("fimg", { "instants": "Écris que \\(h(t)\\) vaut la hauteur donnée et ramène à 0 : deux instants, l'un en montant, l'autre en redescendant." }, { seul: 12 });
indicesForme("graphefct", { "raccord-param": "En \\(x = k\\), les deux morceaux doivent donner la même image : écris cette égalité.", "couchee-branche": "Remplace \\(x\\) par le nombre donné : équation du 2e degré en \\(y\\) ; garde la solution de la bonne partie." }, { seul: 12 });
indicesForme("lectgraph", { "ff-equation": "Pose \\(u = f(x)\\) : lis d'abord les \\(u\\) dont l'image est le nombre donné, puis les préimages de chaque \\(u\\).", "signe-produit": "Lis les zéros de chaque fonction et où chacune est positive ; un tableau de signes donne le signe du produit.", "croissante-positive": "Lis où la courbe est du bon côté de l'axe, puis où elle monte ou descend ; garde ce qui est commun." }, { seul: 12 });
indicesForme("racinv", { "inv-milieu": "Égale les deux expressions et multiplie par \\(x\\) : équation du 2e degré. Le milieu se calcule avec les coordonnées de \\(A\\) et de \\(B\\).", "sqrt-point": "Élève au carré pour enlever la racine, résous, puis vérifie chaque solution dans l'équation de départ." }, { seul: 12 });
indicesForme("implication", { "preuve-multiple": "Traduis l'hypothèse en écrivant \\(n\\) comme un multiple plus un reste, développe le carré, puis regroupe pour mettre le nombre en évidence.", "compte-ce-et": "Un contre-exemple vérifie l'hypothèse mais pas la conclusion. « Pair et multiple de… » : multiple de quel nombre ?", "compte-ce-rec": "Écris d'abord la réciproque ; un contre-exemple vérifie son hypothèse mais pas sa conclusion." }, { seul: 12 });
indicesForme("trigrel", { "tan-perimetre": "Avec \\(\\tan\\alpha\\) et \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\) (ou un triangle auxiliaire), trouve \\(\\cos\\alpha\\) et \\(\\sin\\alpha\\).", "tan-complement": "Calcule \\(\\cos\\alpha\\) avec \\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\) ; pour \\(\\beta = 90° - \\alpha\\), sinus et cosinus s'échangent." }, { seul: 12 });
