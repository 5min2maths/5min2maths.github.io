// Chantier 11e · 1. Nombres et opérations, 2. Pythagore, 3. 3D (17.11) : exercices riches et raisonnements du test de
// préparation, au niveau d'un vrai test de 11e (contexte, plusieurs étapes, interprétation), pas du drill.
// Même format que riche.js (RICH.<chapitre> = { ids, label, ex, raison, minutes }). Chargé après riche.js.
(function () {
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
  const T = (v) => M(N(v));
  const A = (v, k) => N(+(+v).toFixed(k));
  const u = (s) => ("\\ \\text{" + s.replace(/\^([23])/, "}^$1\\text{") + "}").replace(/\\text\{\}$/, "");
  const Q = (v, s) => M(N(v) + u(s));
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const g2 = (a, b) => (b ? g2(b, a % b) : Math.abs(a));
  const F = (n, d) => { const g = g2(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
  const pd = (t) => colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg, i) => (i % 2 ? seg : seg.replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"))).join(""));
  const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)) }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
  const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
  const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);

  // ===================== 11e · 1. Nombres et opérations =====================
  const EXN = [
    // Le budget de la course d'école (fractions)
    () => { const [a, b, c, e] = pk([[2, 5, 1, 4], [1, 3, 1, 4], [3, 8, 1, 6], [2, 5, 1, 3]]), tot = pk([2400, 3600, 4800]), used = a / b + c / e, rn = (1 - used);
      const L = (b * e) / g2(b, e), num = L - (a * L) / b - (c * L) / e;
      return X({ id: "fracadd", lv: 1, titre: "Le budget de la course d'école",
        q: "Pour la course d'école, la classe dispose de " + Q(tot, "CHF") + ". Le transport coûte les " + M(F(a, b)) + " du budget, l'hébergement les " + M(F(c, e)) + ", et le reste sert aux activités.",
        parts: [{ label: "Quelle fraction du budget reste-t-il pour les activités ? (fraction irréductible)", pts: 2 }, { label: "Combien de francs cela représente-t-il ?", pts: 1 }, { label: "Une activité coûte " + Q(Math.round(tot * rn * 0.6), "CHF") + ". Quelle fraction du budget total est-ce ? Le reste suffit-il ?", pts: 1 }],
        sol: ul([M("1 - \\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + e + "} = \\frac{" + num + "}{" + L + "}" + (g2(num, L) > 1 ? " = " + F(num, L) : "")) + ".", M(F(num, L) + " \\cdot " + N(tot) + " = " + N(tot * rn)) + " CHF.", M(F(Math.round(tot * rn * 0.6), tot)) + " du budget ; oui, c'est moins que les " + M(N(tot * rn)) + " CHF disponibles."]) }); },
    // La recette (multiplier des fractions)
    () => { const [n0, n1] = pk([[4, 6], [6, 9], [4, 10], [6, 8]]), [lait, beurre] = pk([[[3, 4], [1, 5]], [[2, 3], [1, 4]], [[1, 2], [3, 10]]]);
      const kL = [lait[0] * n1, lait[1] * n0], kB = [beurre[0] * n1, beurre[1] * n0];
      return X({ id: "fracmul", lv: 1, titre: "La recette de crêpes",
        q: "Une recette pour " + n0 + " personnes demande " + M(F(...lait)) + " L de lait et " + M(F(...beurre)) + " kg de farine. " /* 26.11 (vraisemblance) : 300 g de beurre pour 6 personnes, c'est beaucoup trop ; la farine a ces quantités */ + who() + " cuisine pour " + n1 + " personnes.",
        parts: [{ label: "Par quelle fraction faut-il multiplier les quantités ?", pts: 1 }, { label: "Quelle quantité de lait faut-il (fraction irréductible, en L) ?", pts: 1 }, { label: "Il reste les " + M(F(2, 3)) + " d'un paquet de farine de " + M(F(1, 2)) + " kg. Cela suffit-il ?", pts: 2 }],
        sol: ul([M(F(n1, n0)) + ".", M(F(...lait) + " \\cdot " + F(n1, n0) + " = " + F(...kL)) + " L.", "Il reste " + M(F(2, 3) + " \\cdot " + F(1, 2) + " = " + F(1, 3)) + " kg ; il faut " + M(F(...kB)) + " kg : " + (kB[0] / kB[1] <= 1 / 3 ? "oui, cela suffit." : "non, cela ne suffit pas (" + M(F(...kB) + " > " + F(1, 3)) + ").")]) }); },
    // Soldes successifs (pourcentages)
    () => { const P = pk([80, 120, 150, 200]), p1 = pk([20, 30, 25]), p2 = pk([10, 15, 20]), f = (1 - p1 / 100) * (1 - p2 / 100), fin = P * f;
      return X({ id: "fracconv", lv: 2, titre: "Soldes successifs",
        q: "Un manteau coûte " + Q(P, "CHF") + ". En janvier, son prix baisse de " + p1 + " %. En février, le nouveau prix baisse encore de " + p2 + " %. Une affiche annonce : « −" + (p1 + p2) + " % au total ! »",
        parts: [{ label: "Calcule le prix en janvier, puis en février.", pts: 2 }, { label: "De quel pourcentage le prix a-t-il baissé en tout ?", pts: 1 }, { label: "L'affiche a-t-elle raison ? Explique.", pts: 1 }],
        sol: ul([M(N(P) + " \\cdot " + N(1 - p1 / 100) + " = " + N(P * (1 - p1 / 100))) + " CHF, puis " + M(N(P * (1 - p1 / 100)) + " \\cdot " + N(1 - p2 / 100) + " = " + N(fin)) + " CHF.", M("1 - " + N(r6(f)) + " = " + N(r6(1 - f))) + ", soit " + M(N(r6(100 * (1 - f))) + "\\,\\%") + ".", "Non : la deuxième baisse porte sur le prix déjà baissé, elle « rapporte » moins. La baisse totale (" + N(r6(100 * (1 - f))).replace("{,}", ",") + " %) est plus petite que " + (p1 + p2) + " %."]) }); },
    // Nombres périodiques
    () => { const a = pk([4, 5, 7, 2]), bc = pk([36, 18, 27, 45]);
      return X({ id: "fracconv", lv: 2, titre: "Nombres périodiques",
        q: "On note " + M("x = 0{,}\\overline{" + a + "}") + " (soit " + M("0{,}" + String(a).repeat(4) + "\\ldots") + ") et " + M("y = 0{,}\\overline{" + bc + "}") + ".",
        parts: [{ label: "Calcule " + M("10x - x") + " et déduis-en " + M("x") + " sous forme de fraction.", pts: 2 }, { label: "Même méthode pour " + M("y") + " (choisis bien la puissance de 10).", pts: 2 }, { label: "Calcule " + M("x + y") + " en fraction irréductible.", pts: 1 }],
        sol: ul([M("10x - x = " + a) + ", donc " + M("9x = " + a) + " et " + M("x = " + F(a, 9)) + ".", "Période de 2 chiffres : " + M("100y - y = " + bc) + ", " + M("y = \\frac{" + bc + "}{99} = " + F(bc, 99)) + ".", M(F(a, 9) + " + " + F(bc, 99) + " = \\frac{" + (11 * a + bc) + "}{99}" + (g2(11 * a + bc, 99) > 1 ? " = " + F(11 * a + bc, 99) : "")) + "."]) }); },
    // Les bactéries (puissances de 2)
    () => { const t = pk([30, 60]), n0 = pk([4, 8]);
      return X({ id: "puiss", lv: 1, titre: "Les bactéries",
        q: "Une population de bactéries double toutes les " + t + " minutes. Au départ, il y a " + n0 + " bactérie" + (n0 > 1 ? "s" : "") + ".",
        parts: [{ label: "Combien y en a-t-il après 4 doublements ? Écris-le avec une puissance de 2.", pts: 1 }, { label: "Combien y en a-t-il après " + (10 * t) / 60 + " h ?", pts: 1 }, { label: "Après combien de doublements dépasse-t-on un million ?", pts: 2 }, { label: "Que représente " + M(n0 + " \\cdot 2^{-1}") + " dans cette situation ?", pts: 1 }],
        sol: ul([M(n0 + " \\cdot 2^4 = " + n0 * 16) + ".", (10 * t) / 60 + " h = 10 doublements : " + M(n0 + " \\cdot 2^{10} = " + N(n0 * 1024)) + ".", M(n0 + " \\cdot 2^{" + Math.ceil(Math.log2(1e6 / n0)) + "} = " + N(n0 * 2 ** Math.ceil(Math.log2(1e6 / n0)))) + " : " + Math.ceil(Math.log2(1e6 / n0)) + " doublements (" + M(n0 + " \\cdot 2^{" + (Math.ceil(Math.log2(1e6 / n0)) - 1) + "}") + " est encore trop petit).", "Le nombre de bactéries " + t + " minutes <b>avant</b> le départ : " + M(N(n0 / 2)) + "."]) }); },
    // Distances dans l'Univers (notation scientifique)
    () => { const [star, al] = pk([["Proxima du Centaure", 4.2], ["Sirius", 8.6], ["Véga", 25]]);
      return X({ id: "scicalc", lv: 2, titre: "Distances dans l'Univers",
        q: "La lumière parcourt " + M("3 \\cdot 10^5") + " km par seconde. Une année compte environ " + M("3{,}15 \\cdot 10^7") + " s. L'étoile " + star + " est à " + T(al) + " années-lumière.",
        parts: [{ label: "Calcule la distance parcourue par la lumière en un an (une année-lumière), en km, en notation scientifique.", pts: 2 }, { label: "Calcule la distance de " + star + " en km.", pts: 1 }, { label: "Une sonde voyage à " + M("6 \\cdot 10^4") + " km/h. Combien d'années lui faudrait-il ? (ordre de grandeur)", pts: 2 }],
        sol: ul([M("3 \\cdot 10^5 \\cdot 3{,}15 \\cdot 10^7 = 9{,}45 \\cdot 10^{12}") + " km.", M(N(al) + " \\cdot 9{,}45 \\cdot 10^{12} \\approx " + A((al * 9.45) / (al * 9.45 >= 10 ? 10 : 1), 2) + " \\cdot 10^{" + (al * 9.45 >= 10 ? 13 : 12) + "}") + " km.", "Durée : " + M(A(al * 9.45, 2) + " \\cdot 10^{12} : (6 \\cdot 10^4) \\approx " + A((al * 9.45) / 6, 2) + " \\cdot 10^8") + " h, soit environ " + M(N(Math.round((al * 9.45e12) / 6e4 / 24 / 365 / 1000) * 1000)) + " ans."]) }); },
    // Fourmis et humains (notation scientifique)
    () => X({ id: "scicalc", lv: 2, titre: "Fourmis contre humains",
        q: "On estime qu'il y a environ " + M("2 \\cdot 10^{16}") + " fourmis sur Terre, d'une masse moyenne de " + M("3 \\cdot 10^{-6}") + " kg. Il y a environ " + M("8 \\cdot 10^9") + " humains, d'une masse moyenne de " + M("60") + " kg.",
        parts: [{ label: "Calcule la masse totale des fourmis (en kg, notation scientifique).", pts: 1 }, { label: "Calcule la masse totale des humains.", pts: 1 }, { label: "Qui pèse le plus en tout, et combien de fois plus ? (au dixième)", pts: 2 }],
        sol: ul([M("2 \\cdot 10^{16} \\cdot 3 \\cdot 10^{-6} = 6 \\cdot 10^{10}") + " kg.", M("8 \\cdot 10^9 \\cdot 60 = 480 \\cdot 10^9 = 4{,}8 \\cdot 10^{11}") + " kg.", "Les humains : " + M("4{,}8 \\cdot 10^{11} : (6 \\cdot 10^{10}) = 8") + " fois plus."]) }),
    // Calcul en chaîne (priorités, fractions, puissances)
    () => { const k = pk([2, 3]);
      return X({ id: "prio", lv: 3, titre: "Calculs en chaîne",
        q: "Calcule sans calculatrice, en détaillant chaque étape.",
        parts: [{ label: M("A = 5 - 2 \\cdot (3 - " + (k + 4) + ")^2"), pts: 1 }, { label: M("B = \\frac{2}{3} + \\frac{1}{4} \\cdot \\frac{8}{9}"), pts: 1 }, { label: M("C = \\frac{(-2)^3 + 4^2}{10^{-1} \\cdot 20}"), pts: 2 }, { label: "Place des parenthèses dans " + M("2 + 3 \\cdot 4 - 1") + " pour obtenir 15.", pts: 1 }],
        sol: ul([M("5 - 2 \\cdot (-" + (k + 1) + ")^2 = 5 - 2 \\cdot " + (k + 1) ** 2 + " = " + (5 - 2 * (k + 1) ** 2)) + ".", M("\\frac{2}{3} + \\frac{2}{9} = \\frac{6}{9} + \\frac{2}{9} = \\frac{8}{9}") + " (la multiplication d'abord).", M("\\frac{-8 + 16}{0{,}1 \\cdot 20} = \\frac{8}{2} = 4") + ".", M("(2 + 3) \\cdot (4 - 1) = 15") + "."]) }); },
    // Calcul astucieux (puissances)
    () => X({ id: "puiss", lv: 3, titre: "Calcul astucieux",
        q: "Calcule astucieusement, sans calculatrice, en utilisant les propriétés des puissances.",
        parts: [{ label: M("2^{10} \\cdot 5^{8}"), pts: 1 }, { label: M("\\frac{6^5}{2^4 \\cdot 3^3}"), pts: 1 }, { label: M("0{,}25^{5} \\cdot 4^{6}"), pts: 1 }, { label: "Range dans l'ordre croissant : " + M("2^{30}") + ", " + M("3^{20}") + ", " + M("10^{9}") + " (indice : " + M("2^{10} \\approx 10^3") + ").", pts: 2 }],
        sol: ul([M("2^2 \\cdot (2 \\cdot 5)^8 = 4 \\cdot 10^8") + ".", M("2^{5-4} \\cdot 3^{5-3} = 2 \\cdot 9 = 18") + ".", M("(0{,}25 \\cdot 4)^5 \\cdot 4 = 1 \\cdot 4 = 4") + ".", M("2^{30} = (2^{10})^3 \\approx 1{,}07 \\cdot 10^9") + ", " + M("3^{20} = (3^{10})^2 \\approx 3{,}5 \\cdot 10^9") + " : " + M("10^9 < 2^{30} < 3^{20}") + "."]) }),
  ];
  const RAISONN = [
    () => { const [a, b, c, d] = pk([[2, 3, 1, 4], [1, 2, 1, 3], [3, 5, 1, 2]]), w = who();
      return X({ id: "fracadd", lv: 1, titre: "Trouve l'erreur",
        q: w + " écrit : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + d + "} = \\frac{" + (a + c) + "}{" + (b + d) + "}") + ".",
        parts: [{ label: "Sans calculer la bonne réponse, explique pourquoi c'est forcément faux (compare avec " + M("\\frac{" + a + "}{" + b + "}") + ").", pts: 1 }, { label: "Calcule correctement.", pts: 1 }],
        sol: ul([M("\\frac{" + (a + c) + "}{" + (b + d) + "} \\approx " + A((a + c) / (b + d), 2)) + " est plus petit que " + M("\\frac{" + a + "}{" + b + "} \\approx " + A(a / b, 2)) + " : en ajoutant un nombre positif, on ne peut pas obtenir moins.", M("\\frac{" + a * d + "}{" + b * d + "} + \\frac{" + c * b + "}{" + b * d + "} = " + F(a * d + c * b, b * d)) + "."]) }); },
    () => { const S = [["« " + M("(-2)^4 = -16") + " »", false, M("(-2)^4 = 16") + " : quatre facteurs négatifs, résultat positif."], ["« " + M("2^3 \\cdot 2^4 = 2^{12}") + " »", false, "On additionne les exposants : " + M("2^7") + "."], ["« " + M("10^{-2} = 0{,}01") + " »", true, M("10^{-2} = \\frac{1}{100}") + "."], ["« " + M("5^0 = 0") + " »", false, M("5^0 = 1") + " (" + M("5^1 : 5") + ")."]];
      return X({ id: "puiss", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
        parts: S.map((s) => ({ label: s[0], pts: 1 })), sol: ul(S.map((s) => "<b>" + (s[1] ? "Vrai" : "Faux") + "</b>. " + s[2])) }); },
    () => { const w = who();
      return X({ id: "scicalc", lv: 2, titre: "Trouve l'erreur",
        q: w + " calcule " + M("(3 \\cdot 10^4) \\cdot (4 \\cdot 10^{-7})") + " et écrit : « " + M("= 12 \\cdot 10^{-28}") + ", c'est en notation scientifique ».",
        parts: [{ label: "Trouve les deux erreurs de " + w + ".", pts: 2 }, { label: "Donne le bon résultat en notation scientifique.", pts: 1 }],
        sol: ul(["Les exposants s'<b>additionnent</b> (" + M("4 + (-7) = -3") + "), ils ne se multiplient pas ; et 12 n'est pas entre 1 et 10.", M("12 \\cdot 10^{-3} = 1{,}2 \\cdot 10^{-2}") + "."]) }); },
    () => { const p = pk([10, 20, 50]);
      return X({ id: "fracconv", lv: 2, titre: "Retour au prix de départ ?",
        q: "Un prix augmente de " + p + " %, puis le nouveau prix baisse de " + p + " %. " + who() + " affirme : « on revient au prix de départ ».",
        parts: [{ label: "Teste avec un prix de 100 CHF.", pts: 1 }, { label: "L'affirmation est-elle vraie ? Explique avec les coefficients multiplicateurs.", pts: 2 }],
        sol: ul([M("100 \\cdot " + N(1 + p / 100) + " = " + (100 + p)) + ", puis " + M((100 + p) + " \\cdot " + N(1 - p / 100) + " = " + N((100 + p) * (1 - p / 100))) + " CHF.", "Faux : " + M(N(1 + p / 100) + " \\cdot " + N(1 - p / 100) + " = " + N((1 + p / 100) * (1 - p / 100))) + ", le prix baisse de " + M(N((p * p) / 100) + "\\,\\%") + " au total. La baisse porte sur un prix plus grand."]) }); },
  ];

  // ===================== 11e · 2. Pythagore =====================
  const EXP = [
    () => { const [a, h, c] = pk([[6, 8, 10], [9, 12, 15], [7, 24, 25], [5, 12, 13]]), d2 = a + pk([1, 2]);
      return X({ id: "pyth", lv: 1, titre: "L'échelle des pompiers",
        q: "Une échelle de " + Q(c, "m") + " est appuyée contre une façade verticale. Son pied est à " + Q(a, "m") + " du mur.",
        parts: [{ label: "Fais un croquis et calcule la hauteur atteinte par le haut de l'échelle.", pts: 2 }, { label: "On recule le pied de l'échelle jusqu'à " + Q(d2, "m") + " du mur. De combien le haut descend-il ? (au cm)", pts: 2 }],
        sol: ul([M("h = \\sqrt{" + c + "^2 - " + a + "^2} = \\sqrt{" + h * h + "} = " + h) + " m.", "Nouvelle hauteur " + M("\\sqrt{" + c * c + " - " + d2 * d2 + "} \\approx " + A(Math.sqrt(c * c - d2 * d2), 2)) + " m : il descend d'environ " + M(A(h - Math.sqrt(c * c - d2 * d2), 2)) + " m."]) }); },
    () => { const a = pk([60, 80, 90]), b = pk([45, 60, 120]), d = Math.sqrt(a * a + b * b), v = pk([1.2, 1.5]);
      return X({ id: "pyth", lv: 1, titre: "Le raccourci",
        q: "Pour traverser un parc rectangulaire de " + Q(a, "m") + " sur " + Q(b, "m") + ", " + who() + " coupe en diagonale au lieu de longer deux côtés. On marche à " + Q(v, "m/s") + ".",
        parts: [{ label: "Calcule la longueur de la diagonale (au dixième).", pts: 2 }, { label: "Combien de mètres économise-t-on ?", pts: 1 }, { label: "Combien de secondes gagne-t-on ?", pts: 1 }],
        sol: ul([M("\\sqrt{" + a + "^2 + " + b + "^2} \\approx " + A(d, 1)) + " m.", M((a + b) + " - " + A(d, 1) + " \\approx " + A(a + b - d, 1)) + " m.", M(A(a + b - d, 1) + " : " + N(v) + " \\approx " + A((a + b - d) / v, 0)) + " s."]) }); },
    () => { const x0 = R.int(-3, 1), y0 = R.int(-3, 1), [p, q] = pk([[4, 2], [3, 1], [2, 4], [6, 3]]);
      const A0 = [x0, y0], B0 = [x0 + p, y0 + q], C0 = [x0 + p - q, y0 + q + p];
      const ab = p * p + q * q, bc = q * q + p * p, ac = (p - q) ** 2 + (q + p) ** 2;
      return X({ id: "pythrec", lv: 2, titre: "Un triangle dans un repère",
        q: "Dans un repère orthonormé (unité : 1 cm), on place " + M("A(" + A0.join(" \\,;\\, ") + ")") + ", " + M("B(" + B0.join(" \\,;\\, ") + ")") + " et " + M("C(" + C0.join(" \\,;\\, ") + ")") + ".",
        parts: [{ label: "Calcule " + M("AB^2") + ", " + M("BC^2") + " et " + M("AC^2") + ".", pts: 2 }, { label: "Le triangle " + M("ABC") + " est-il rectangle ? Justifie.", pts: 1 }, { label: "Calcule son aire.", pts: 1 }],
        sol: ul([M("AB^2 = " + p + "^2 + " + q + "^2 = " + ab) + ", " + M("BC^2 = " + q + "^2 + " + p + "^2 = " + bc) + ", " + M("AC^2 = " + Math.abs(p - q) + "^2 + " + (p + q) + "^2 = " + ac) + ".", M(ab + " + " + bc + " = " + (ab + bc) + " = AC^2") + " : rectangle en " + M("B") + " (réciproque de Pythagore), et isocèle.", M("\\frac{AB \\cdot BC}{2} = \\frac{" + ab + "}{2} = " + N(ab / 2)) + " cm² (car " + M("AB = BC") + ")."]) }); },
    () => { const [a, b, c, d] = pk([[30, 40, 120, 130], [20, 40, 40, 60], [10, 20, 20, 30], [40, 40, 70, 90]]), stick = pk([d - 5, d + 5]);
      return X({ id: "pythfig", lv: 2, titre: "Le bâton dans la boîte",
        q: "Une boîte en forme de pavé droit mesure " + a + " cm × " + b + " cm × " + c + " cm. On veut y ranger un bâton rigide de " + stick + " cm.",
        parts: [{ label: "Calcule la diagonale du fond " + a + " × " + b + ".", pts: 1 }, { label: "Calcule la grande diagonale de la boîte.", pts: 2 }, { label: "Le bâton entre-t-il dans la boîte ? Justifie.", pts: 1 }],
        sol: ul([M("\\sqrt{" + a + "^2 + " + b + "^2} \\approx " + A(Math.hypot(a, b), 2)) + " cm.", M("\\sqrt{" + a + "^2 + " + b + "^2 + " + c + "^2} = \\sqrt{" + d * d + "} = " + d) + " cm.", stick <= d ? "Oui : " + stick + " cm ≤ " + d + " cm, en le plaçant le long de la grande diagonale." : "Non : " + stick + " cm > " + d + " cm, la plus grande longueur possible dans la boîte."]) }); },
    () => { const r = pk([4, 5, 6]);
      return X({ id: "pythfig", lv: 3, titre: "Le carré dans le cercle",
        q: "Un carré " + M("ABCD") + " est inscrit dans un cercle de centre " + M("O") + " et de rayon " + Q(r, "cm") + ".",
        parts: [{ label: "Que représente la diagonale " + M("[AC]") + " pour le cercle ? Quelle est sa longueur ?", pts: 1 }, { label: "Calcule la valeur exacte du côté du carré.", pts: 2 }, { label: "Calcule l'aire du carré, puis le pourcentage du disque qu'il occupe (au %).", pts: 2 }],
        sol: ul(["Un diamètre : " + M(2 * r) + " cm.", M("c^2 + c^2 = " + 4 * r * r) + ", " + M("c^2 = " + 2 * r * r) + ", " + M("c = \\sqrt{" + 2 * r * r + "} = " + r + "\\sqrt{2}") + " cm.", "Aire " + M(2 * r * r) + " cm² ; disque " + M(r * r + "\\pi") + " ; " + M("\\frac{" + 2 * r * r + "}{" + r * r + "\\pi} = \\frac{2}{\\pi} \\approx 64\\,\\%") + "."]) }); },
    () => { const p = pk([32, 43, 55, 65]);
      return X({ id: "pyth", lv: 3, titre: "L'écran 16:9",
        q: "La taille d'un écran est la longueur de sa diagonale, en pouces (1 pouce = " + Q(2.54, "cm") + "). Un écran 16:9 a une largeur " + M("16k") + " et une hauteur " + M("9k") + ". On considère un écran de " + p + " pouces.",
        parts: [{ label: "Diagonale en cm (au dixième).", pts: 1 }, { label: "Montre que " + M("(16k)^2 + (9k)^2 = 337k^2") + " et calcule " + M("k") + " (au centième).", pts: 2 }, { label: "Calcule la largeur et la hauteur de l'écran (au cm).", pts: 2 }],
        sol: ul([M(p + " \\cdot 2{,}54 = " + A(p * 2.54, 1)) + " cm.", M("256k^2 + 81k^2 = 337k^2") + " ; " + M("k = \\frac{" + A(p * 2.54, 1) + "}{\\sqrt{337}} \\approx " + A((p * 2.54) / Math.sqrt(337), 2)) + ".", "Largeur " + M("\\approx " + A((16 * p * 2.54) / Math.sqrt(337), 0)) + " cm, hauteur " + M("\\approx " + A((9 * p * 2.54) / Math.sqrt(337), 0)) + " cm."]) }); },
  ];
  const RAISONP = [
    () => { const [a, b, c] = pk([[5, 12, 13], [6, 8, 10], [9, 12, 15]]), w = who();
      return X({ id: "pyth", lv: 1, titre: "Trouve l'erreur",
        q: "Dans un triangle rectangle de cathètes " + a + " cm et " + b + " cm, " + w + " écrit : « l'hypoténuse mesure " + (a + b) + " cm ».",
        parts: [{ label: "Explique pourquoi c'est impossible (pense aux côtés d'un triangle).", pts: 1 }, { label: "Calcule l'hypoténuse correctement.", pts: 1 }],
        sol: ul(["Dans un triangle, un côté est toujours plus court que la somme des deux autres (inégalité triangulaire) : " + (a + b) + " cm donnerait un triangle « aplati ».", M("\\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + " cm."]) }); },
    () => { const S = [["« Le triangle de côtés 5, 7 et 9 est rectangle. »", false, M("25 + 49 = 74 \\ne 81") + "."], ["« Le triangle de côtés 1,5 ; 2 et 2,5 est rectangle. »", true, M("2{,}25 + 4 = 6{,}25 = 2{,}5^2") + "."], ["« Dans un triangle rectangle, l'hypoténuse est le plus grand côté. »", true, M("c^2 = a^2 + b^2 > a^2") + ", donc " + M("c > a") + " (et de même " + M("c > b") + ")."], ["« Un triangle de côtés 3, 4 et 6 est rectangle, car 3 + 4 > 6. »", false, "Il faut comparer les carrés : " + M("9 + 16 = 25 \\ne 36") + "."]];
      return X({ id: "pythrec", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: S.map((s) => ({ label: s[0], pts: 1 })), sol: ul(S.map((s) => "<b>" + (s[1] ? "Vrai" : "Faux") + "</b>. " + s[2])) }); },
    () => { const [a, b, c] = pk([[60, 80, 100], [30, 40, 50], [90, 120, 150]]);
      return X({ id: "pythrec", lv: 2, titre: "L'équerre du maçon",
        q: "Pour tracer un angle droit sans équerre, un maçon marque " + a + " cm sur un mur et " + b + " cm sur l'autre, à partir du coin. Il mesure ensuite la distance entre les deux marques.",
        parts: [{ label: "Quelle distance doit-il trouver si l'angle est droit ? Justifie.", pts: 1 }, { label: "Il mesure " + (c + 3) + " cm. L'angle est-il droit ? Plus grand ou plus petit qu'un angle droit ?", pts: 2 }],
        sol: ul([M(c) + " cm, car " + M(a + "^2 + " + b + "^2 = " + c * c + " = " + c + "^2") + " (réciproque de Pythagore).", "Non : " + M((c + 3) + "^2 = " + (c + 3) ** 2 + " \\ne " + c * c) + ". La distance est trop grande : les murs sont plus écartés, l'angle est plus grand qu'un angle droit."]) }); },
    () => { const w = who();
      return X({ id: "pythfig", lv: 2, titre: "Trouve l'erreur",
        q: "Pour la hauteur d'un triangle isocèle de côtés 13 cm, 13 cm et de base 10 cm, " + w + " écrit : « " + M("h^2 = 13^2 - 10^2 = 69") + ", donc " + M("h \\approx 8{,}3") + " cm ».",
        parts: [{ label: "Quelle est l'erreur ? Fais un croquis.", pts: 1 }, { label: "Calcule la hauteur correctement.", pts: 1 }],
        sol: ul(["La hauteur coupe la base en son milieu : le triangle rectangle a pour côté la <b>demi</b>-base, 5 cm.", M("h = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12") + " cm."]) }); },
  ];

  // ===================== 11e · 3. 3D (volumes et aires) =====================
  const EX3 = [
    () => { const a = pk([60, 80, 100]), b = pk([30, 40]), c = pk([40, 50]), L = pk([30, 40, 60]);
      return X({ id: "vol", lv: 1, titre: "L'aquarium",
        q: "Un aquarium en forme de pavé mesure " + a + " cm de long, " + b + " cm de large et " + c + " cm de haut.",
        parts: [{ label: "Calcule son volume en cm³, puis sa contenance en litres.", pts: 2 }, { label: "On y verse " + L + " L d'eau. À quelle hauteur monte l'eau (au mm) ?", pts: 2 }],
        sol: ul([M(a + " \\cdot " + b + " \\cdot " + c + " = " + N(a * b * c)) + " cm³ = " + M(N((a * b * c) / 1000)) + " L.", M(L + "\\ \\text{L} = " + N(L * 1000)) + " cm³ ; " + M("h = " + N(L * 1000) + " : " + a * b + " \\approx " + A((L * 1000) / (a * b), 1)) + " cm."]) }); },
    () => { const r = pk([3.3, 3.2, 3]), V = 33;
      return X({ id: "vol", lv: 2, titre: "La canette",
        q: "Une canette cylindrique contient 33 cL. Son rayon intérieur est " + Q(r, "cm") + ".",
        parts: [{ label: "Exprime 33 cL en cm³.", pts: 1 }, { label: "Calcule la hauteur minimale de la canette (au mm supérieur : elle doit contenir les 33 cL).", pts: 2 }, { label: "Calcule l'aire totale de métal (disques et paroi), en cm², pour cette hauteur.", pts: 2 }],
        sol: (() => { /* 25.11 soir (revue d'un testeur) : hauteur MINIMALE = arrondi au mm supérieur, sinon la canette ne contient pas tout */
          const hx = 330 / (Math.PI * r * r), hm = Math.ceil(hx * 10 - 1e-9) / 10;
          return ul(["330 cm³.", M("h = \\frac{330}{\\pi \\cdot " + N(r) + "^2} \\approx " + A(hx, 3)) + " cm, donc au mm supérieur " + M(A(hm, 1)) + " cm (une hauteur plus petite ne contiendrait pas les 33 cL).", M("2\\pi \\cdot " + N(r) + "^2 + 2\\pi \\cdot " + N(r) + " \\cdot " + A(hm, 1) + " \\approx " + A(2 * Math.PI * r * r + 2 * Math.PI * r * hm, 1)) + " cm²."]); })() }); },
    () => X({ id: "airepyr", lv: 2, titre: "La pyramide du Louvre",
        q: "La pyramide du Louvre est une pyramide régulière à base carrée de côté " + Q(35.4, "m") + " et de hauteur " + Q(21.6, "m") + ". Ses quatre faces sont en verre.",
        parts: [{ label: "Calcule son volume (au m³).", pts: 1 }, { label: "Calcule son apothème (au cm).", pts: 2 }, { label: "Calcule la surface de verre (au m²).", pts: 2 }],
        sol: ul([M("\\frac{35{,}4^2 \\cdot 21{,}6}{3} \\approx 9\\text{'}023") + " m³.", M("\\sqrt{21{,}6^2 + 17{,}7^2} \\approx 27{,}93") + " m.", M("4 \\cdot \\frac{35{,}4 \\cdot 27{,}93}{2} \\approx 1\\text{'}977") + " m²."]) }),
    () => { const r = pk([2, 3]), h = pk([6, 8, 10]), rho = 0.8;
      return X({ id: "volcomp", lv: 2, titre: "Le silo à grains",
        q: "Un silo est formé d'un cylindre de rayon " + Q(r, "m") + " et de hauteur " + Q(h, "m") + ", surmonté d'une demi-boule de même rayon. Un mètre cube de blé pèse environ " + M("0{,}8") + " tonne.",
        parts: [{ label: "Calcule le volume exact du silo (avec " + M("\\pi") + ").", pts: 2 }, { label: "Donne une valeur arrondie au m³.", pts: 1 }, { label: "Quelle masse de blé contient-il quand il est plein ? (à la tonne)", pts: 1 }],
        sol: ul(["Cylindre " + M(r * r * h + "\\pi") + ", demi-boule " + M("\\frac{2}{3}\\pi \\cdot " + r + "^3 = " + F(2 * r ** 3, 3) + "\\pi") + " ; total " + M(F(3 * r * r * h + 2 * r ** 3, 3) + "\\pi") + " m³.", M("\\approx " + A(((3 * r * r * h + 2 * r ** 3) / 3) * Math.PI, 0)) + " m³.", M("\\approx " + A((((3 * r * r * h + 2 * r ** 3) / 3) * Math.PI * rho), 0)) + " t."]) }); },
    () => { const r = 3, L = pk([14, 16, 18]);
      return X({ id: "volcomp", lv: 3, titre: "La gélule",
        q: "Une gélule a la forme d'un cylindre terminé par deux demi-boules. Son diamètre est " + Q(2 * r, "mm") + " et sa longueur totale " + Q(L, "mm") + ".",
        parts: [{ label: "Quelle est la longueur de la partie cylindrique ?", pts: 1 }, { label: "Calcule le volume exact de la gélule (en mm³, avec " + M("\\pi") + ").", pts: 2 }, { label: "Combien de gélules peut-on remplir avec 1 cm³ de poudre ? (1 cm³ = 1000 mm³)", pts: 1 }],
        sol: ul([M(L + " - 2 \\cdot " + r + " = " + (L - 2 * r)) + " mm.", "Boule " + M("36\\pi") + " + cylindre " + M(9 * (L - 2 * r) + "\\pi") + " = " + M((36 + 9 * (L - 2 * r)) + "\\pi \\approx " + A((36 + 9 * (L - 2 * r)) * Math.PI, 1)) + " mm³.", M("1000 : " + A((36 + 9 * (L - 2 * r)) * Math.PI, 1) + " \\approx " + A(1000 / ((36 + 9 * (L - 2 * r)) * Math.PI), 1)) + " : " + Math.floor(1000 / ((36 + 9 * (L - 2 * r)) * Math.PI)) + " gélules complètes."]) }); },
    () => { const r = pk([3, 4]), h = pk([9, 12]);
      return X({ id: "volcone", lv: 1, titre: "Le cornet de glace",
        q: "Un cornet a la forme d'un cône de rayon " + Q(r, "cm") + " et de hauteur " + Q(h, "cm") + ". On le remplit de glace, puis on pose dessus une demi-boule de glace de même rayon.",
        parts: [{ label: "Calcule le volume du cône (valeur exacte).", pts: 1 }, { label: "Calcule le volume de la demi-boule (valeur exacte).", pts: 1 }, { label: "Quel volume de glace en tout ? Quelle part (en %) est dans le cône ?", pts: 2 }],
        sol: ul([M("\\frac{1}{3}\\pi \\cdot " + r + "^2 \\cdot " + h + " = " + (r * r * h) / 3 + "\\pi") + " cm³.", M("\\frac{2}{3}\\pi \\cdot " + r + "^3 = " + F(2 * r ** 3, 3) + "\\pi") + " cm³.", M(F(r * r * h + 2 * r ** 3, 3) + "\\pi \\approx " + A(((r * r * h + 2 * r ** 3) / 3) * Math.PI, 1)) + " cm³ ; dans le cône : " + M("\\approx " + A((100 * r * r * h) / (r * r * h + 2 * r ** 3), 0) + "\\,\\%") + "."]) }); },
    () => X({ id: "volcone", lv: 3, titre: "Variations",
        q: "On s'intéresse à l'effet d'un agrandissement sur les volumes.",
        parts: [{ label: "Une boule a un rayon de 3 cm. Calcule son volume (exact). Même question pour un rayon de 6 cm.", pts: 1 }, { label: "Par combien le volume est-il multiplié quand le rayon double ? Explique avec la formule.", pts: 1 }, { label: "Un cône a une hauteur de 6 cm et un rayon de 2 cm. Que devient son volume si on double le rayon seulement ? la hauteur seulement ?", pts: 2 }],
        sol: ul([M("36\\pi") + " et " + M("288\\pi") + " cm³.", "Par " + M("2^3 = 8") + " : " + M("\\frac{4}{3}\\pi (2r)^3 = 8 \\cdot \\frac{4}{3}\\pi r^3") + ".", "Rayon doublé : volume × 4 (" + M("r^2") + ") ; hauteur doublée : volume × 2."]) }),
    () => { const r = pk([4, 5, 6]), V = pk([20, 25, 30]);
      return X({ id: "volmanq", lv: 2, titre: "Le verre conique",
        q: "On veut fabriquer un verre en forme de cône de rayon " + Q(r, "cm") + " qui contienne exactement " + V + " cL.",
        parts: [{ label: "Exprime le volume en cm³.", pts: 1 }, { label: "Calcule la profondeur (hauteur) du verre, au mm.", pts: 2 }, { label: "On remplit le verre jusqu'à mi-hauteur : le liquide forme un cône deux fois plus petit. Quelle fraction du verre est remplie ?", pts: 1 }],
        sol: ul([M(V * 10) + " cm³.", M("h = \\frac{3 \\cdot " + V * 10 + "}{\\pi \\cdot " + r + "^2} \\approx " + A((3 * V * 10) / (Math.PI * r * r), 1)) + " cm.", "Toutes les longueurs divisées par 2, le volume par " + M("2^3 = 8") + " : " + M("\\frac{1}{8}") + " du verre seulement !"]) }); },
  ];
  const RAISON3 = [
    () => { const r = pk([3, 6]), h = pk([4, 5]), w = who();
      return X({ id: "volcone", lv: 1, titre: "Trouve l'erreur",
        q: w + " calcule le volume d'un cône de rayon " + r + " cm et de hauteur " + h + " cm : « " + M("V = \\pi \\cdot " + r + "^2 \\cdot " + h + " = " + r * r * h + "\\pi") + " cm³ ».",
        parts: [{ label: "Quelle est l'erreur ?", pts: 1 }, { label: "Calcule le bon volume.", pts: 1 }],
        sol: ul(["C'est le volume du cylindre ; le cône en vaut le tiers.", M("\\frac{" + r * r * h + "\\pi}{3} = " + (r * r * h) / 3 + "\\pi") + " cm³."]) }); },
    () => { const S = [["« Si on double le rayon d'une boule, son volume double. »", false, "Il est multiplié par " + M("2^3 = 8") + "."], ["« Une pyramide vaut le tiers du prisme de même base et même hauteur. »", true, M("V = \\frac{1}{3} A_{\\text{base}} \\cdot h") + "."], ["« 1 L = 100 cm³. »", false, M("1\\ \\text{L} = 1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3") + "."], ["« L'aire d'une sphère de rayon " + M("r") + " vaut " + M("4\\pi r^2") + ". »", true, "C'est la formule (4 fois l'aire d'un grand disque)."]];
      return X({ id: "volcone", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: S.map((s) => ({ label: s[0], pts: 1 })), sol: ul(S.map((s) => "<b>" + (s[1] ? "Vrai" : "Faux") + "</b>. " + s[2])) }); },
    () => { const d = pk([8, 10, 12]), h = pk([5, 7]), w = who();
      return X({ id: "vol", lv: 2, titre: "Trouve l'erreur",
        q: "Un cylindre a un diamètre de " + d + " cm et une hauteur de " + h + " cm. " + w + " écrit : « " + M("V = \\pi \\cdot " + d + "^2 \\cdot " + h + " = " + d * d * h + "\\pi") + " cm³ ».",
        parts: [{ label: "Quelle est l'erreur ? Par combien le résultat de " + w + " est-il trop grand ?", pts: 2 }, { label: "Calcule le bon volume.", pts: 1 }],
        sol: ul(["Il a pris le diamètre au lieu du rayon : le rayon est doublé, donc le volume est 4 fois trop grand.", M("\\pi \\cdot " + d / 2 + "^2 \\cdot " + h + " = " + (d * d * h) / 4 + "\\pi") + " cm³."]) }); },
    () => X({ id: "airepyr", lv: 2, titre: "Hauteur ou apothème ?",
        q: "Une pyramide régulière à base carrée a un côté de base de 12 cm et une hauteur de 8 cm. " + who() + " calcule son aire latérale : « " + M("4 \\cdot \\frac{12 \\cdot 8}{2} = 192") + " cm² ».",
        parts: [{ label: "Quelle longueur aurait-il fallu utiliser à la place de 8 cm ? Pourquoi ?", pts: 1 }, { label: "Calcule-la, puis calcule l'aire latérale correcte.", pts: 2 }],
        sol: ul(["L'apothème : c'est la hauteur des faces triangulaires, pas celle de la pyramide.", M("a = \\sqrt{8^2 + 6^2} = 10") + " cm ; aire latérale " + M("4 \\cdot \\frac{12 \\cdot 10}{2} = 240") + " cm²."]) }),
  ];

  RICH.no11 = { ids: ["prio", "fracadd", "fracmul", "fracconv", "puiss", "sci", "scicalc"], label: "Nombres et opérations", ex: EXN, raison: RAISONN, minutes: 45, minA: 2 }; /* 25.11 : automatismes au niveau 2 (audit de niveau 11e) */
  RICH.pyth11 = { ids: ["pyth", "pythfig", "pythrec"], label: "Théorème de Pythagore", ex: EXP, raison: RAISONP, minutes: 45, minA: 2 }; /* 25.11 : automatismes au niveau 2 (audit de niveau 11e) */
  RICH.gm3d11 = { ids: ["vol", "volcone", "airepyr", "volcomp", "volmanq"], label: "Volumes et aires (3D)", ex: EX3, raison: RAISON3, minutes: 45, minA: 2 }; /* 25.11 : automatismes au niveau 2 (audit de niveau 11e) */
})();

// ======================= 29.11 : 11e · 6. Équations 1 (sujet de préparation, /contenu lot A) =======================
// Test d'Équations 1 de 11e : 1er degré, fractions, formules, mise en équation. Modelé (jamais recopié) sur le MER 11e,
// ch. 11 « Équations » : FA253–FA255 et FA267 (dix équations, décimaux, cas particuliers), FA281 « Avec attention »,
// FA282 « Avec des fractions », FA279 et FA290 (carrés), FA284–FA285 (formules), FA239, FA259–FA266 (mise en équation),
// et la théorie de 11e (isoler une variable : cône). Pas encore de dossier d'exercices classe pilote sur les équations.
// Banque réservée à la 11e (grades : [11]) ; « 6. Équations » entier (avec le 2e degré) garde RICH.eq1c.
(function () {
  if (typeof RICH === "undefined") return;
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const N = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
  const A = (v, k) => N(+(+v).toFixed(k));
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pd = (t) => colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg, i) => (i % 2 ? seg : seg.replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"))).join(""));
  const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)), chk: [], vals: [] }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
  const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
  const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);
  const S0 = [-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9];
  const lin = (a, b, v = "x") => poly([a, b], v);
  const P = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const sgn = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
  const nz2 = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const cx = (c, v = "x") => (c === 1 ? v : c === -1 ? "-" + v : N(c) + v);

  const EX = [
    // Résous et vérifie (FA253, FA281, FA267) : décimaux, « − » devant une parenthèse, cas particulier
    () => { let p, q, s1, b, c; do { p = pk([2.5, 3.5, 4.5, 7.5]); q = pk([0.5, 1.5]); s1 = pk(S0); b = R.int(2, 9); c = r6((p - q) * s1 - b); } while (c === 0);
      let a, k, m, n, j, t, s2, Aq, Rr; do { a = R.int(3, 7); k = R.int(1, 5); m = R.int(2, 4); n = R.int(2, 4); j = R.int(1, 6); t = R.int(1, 3); s2 = pk(S0); Aq = a - m * n + t; Rr = Aq * s2 + a * k - m * j; } while (Math.abs(Aq) < 2 || Rr === 0 || Math.abs(Rr) > 60);
      const tous = R.rand() < 0.5, e = tous ? -3 : pk([-5, -1, 2, 4, 5]), w = who();
      return X({ id: "eq1", lv: 1, titre: "Résous et vérifie",
        q: "On considère les trois équations " + ul([M(N(p) + "x - " + b + " = " + N(c) + " + " + N(q) + "x"), M(a + "(" + k + " + x) - " + m + "(" + n + "x + " + j + ") = " + N(Rr) + " - " + cx(t)), M("x + (x - 1) + (x - 2) = 3x" + sgn(e))]).replace(/<ol type="a" class="mock-parts">/, "<ol type=\"1\" class=\"mock-parts\">"),
        parts: [{ label: "Résous l'équation 1.", pts: 2 }, { label: "Résous l'équation 2, puis vérifie ta solution.", pts: 3 }, { label: "Résous l'équation 3. Combien a-t-elle de solutions ?", pts: 2 }, { label: w + " affirme : « Une équation du 1er degré a toujours une seule solution. » Qu'en penses-tu ?", pts: 1 }],
        sol: ul([M(N(r6(p - q)) + "x = " + N(c) + " + " + b + " = " + N(r6(c + b))) + ", donc " + M("x = " + s1) + ".",
          M(a * k + " + " + a + "x - " + m * n + "x - " + m * j + " = " + N(Rr) + " - " + cx(t)) + " (le « − » change les deux signes), " + M(cx(Aq) + " = " + N(Rr) + " - " + a * k + " + " + m * j + " = " + N(Aq * s2)) + ", " + M("x = " + s2) + ". Vérification : les deux membres valent " + M(N(Rr - t * s2)) + ".",
          M("3x - 3 = 3x" + sgn(e)) + " : il reste " + M("-3 = " + N(e)) + (tous ? ", vrai : <b>tous les nombres</b> sont solutions." : ", faux : <b>aucune solution</b>."),
          "Non : l'équation 3 le montre (" + (tous ? "une infinité de solutions" : "aucune solution") + ") ; quand les " + M("x") + " disparaissent, il reste une égalité vraie (tous) ou fausse (aucune)."]),
        chk: [[Math.abs(p * s1 - b - (c + q * s1)) < 1e-9, "éq. 1"], [a * (k + s2) - m * (n * s2 + j) === Rr - t * s2, "éq. 2"]], vals: [s1, s2, Aq] }); },
    // Avec des fractions (FA282) : produit en croix, « − » devant une fraction, trouver l'erreur
    () => { let p, q, a, c, b, d, s1, K; for (let t = 0; t < 300; t++) { [p, q] = pk([[4, 5], [3, 5], [5, 4], [3, 4], [4, 3], [2, 5], [5, 3]]); a = R.int(2, 4); c = R.int(1, 3); b = R.int(1, 6); s1 = pk(S0); K = q * a - p * c; if (!K) continue; const n = K * s1 - q * b; if (n % p) continue; d = n / p; if (d !== 0 && Math.abs(d) <= 12) break; d = undefined; }
      if (d === undefined) { p = 2; q = 5; a = 1; c = 2; b = 1; s1 = 3; K = 1; d = -1; }
      const [pp, qq] = pk([[4, 2], [6, 3], [6, 2], [8, 4]]), L = pp, B = L / qq; let u, v, cc, s2; do { u = R.int(1, 9); v = R.int(1, 9); cc = nz2(-3, 4); s2 = (u + B * v - L * cc) / (B - 1); } while (!Number.isInteger(s2) || Math.abs(s2) < 2 || Math.abs(s2) > 40);
      const w = who(), wr = (L * cc - u + B * v) / (1 - B);
      return X({ id: "eqfrac", lv: 2, titre: "Avec des fractions",
        q: "On considère les équations " + ul([M("\\frac{" + lin(a, -b) + "}{" + p + "} = \\frac{" + lin(c, d) + "}{" + q + "}"), M("\\frac{x + " + u + "}{" + pp + "} - \\frac{x - " + v + "}{" + qq + "} = " + N(cc))]).replace(/<ol type="a" class="mock-parts">/, "<ol type=\"1\" class=\"mock-parts\">"),
        parts: [{ label: "Résous l'équation 1.", pts: 2 }, { label: "Résous l'équation 2.", pts: 2 }, { label: w + " a commencé l'équation 2 ainsi : " + M("x + " + u + " - " + B + "x - " + B * v + " = " + N(L * cc)) + ". Explique son erreur.", pts: 1 }],
        sol: ul(["Produit en croix : " + M(q + "(" + lin(a, -b) + ") = " + p + "(" + lin(c, d) + ")") + ", " + M(lin(q * a, -q * b) + " = " + lin(p * c, p * d)) + ", " + (K === 1 ? "" : M(cx(K) + " = " + N(p * d + q * b)) + ", ") + M("x = " + s1) + ".",
          "On multiplie chaque terme par " + L + " : " + M("x + " + u + " - " + B + "(x - " + v + ") = " + N(L * cc)) + ", " + M("x + " + u + " - " + B + "x + " + B * v + " = " + N(L * cc)) + ", " + M(cx(1 - B) + " = " + N(L * cc - u - B * v)) + ", " + M("x = " + s2) + ".",
          "Le « − » devant la deuxième fraction porte sur tout son numérateur : " + M("-" + B + "(x - " + v + ") = -" + B + "x + " + B * v) + " ; " + w + " a écrit " + M("-" + B * v) + " (on trouverait alors " + M("x = " + A(wr, 2)) + ", qui ne vérifie pas l'équation)."]),
        chk: [[Math.abs((a * s1 - b) / p - (c * s1 + d) / q) < 1e-9, "éq. 1"], [Math.abs((s2 + u) / pp - (s2 - v) / qq - cc) < 1e-9, "éq. 2"], [Math.abs(wr - s2) > 1e-9, "erreur"]], vals: [s1, s2] }); },
    // Isoler une variable : le cône (théorie de 11e, E-6-3)
    () => { let r, V, h; do { r = pk([2, 2.5, 3, 3.5, 4]); V = 1.5 * R.int(2, 24); h = (3 * V) / (Math.PI * r * r); } while (h < 0.45 * r || h > 0.75 * r); /* tas de sable : pente vraisemblable (h entre 0,45 r et 0,75 r) */
      let H, W, rr; do { H = pk([10, 11, 12, 13]); W = pk([60, 75, 90, 100]); rr = Math.sqrt((3 * W) / (Math.PI * H)); } while (rr < 2 || rr > 3.5);
      return X({ id: "formule", lv: 2, titre: "Isoler une variable : le cône",
        q: "Le volume d'un cône de rayon " + M("r") + " et de hauteur " + M("h") + " vaut " + M("V = \\frac{\\pi r^2 h}{3}") + ".",
        parts: [{ label: "Exprime " + M("h") + " en fonction de " + M("V") + " et de " + M("r") + ".", pts: 2 }, { label: "Un tas de sable en forme de cône a un rayon de " + M(N(r) + "\\ \\text{m}") + " et un volume de " + M(N(V) + "\\ \\text{m}^3") + ". Calcule sa hauteur, au centimètre.", pts: 1 },
          { label: "Exprime " + M("r") + " en fonction de " + M("V") + " et de " + M("h") + ".", pts: 2 }, { label: "Un cornet de glace conique de " + H + " cm de profondeur contient " + W + " cm³. Calcule le rayon de son ouverture, au millimètre.", pts: 1 }],
        sol: ul([M("3V = \\pi r^2 h") + ", donc " + M("h = \\frac{3V}{\\pi r^2}") + ".", M("h = \\frac{3 \\cdot " + N(V) + "}{\\pi \\cdot " + N(r) + "^2} \\approx " + A(h, 2)) + " m.",
          M("r^2 = \\frac{3V}{\\pi h}") + ", et " + M("r") + " est positif : " + M("r = \\sqrt{\\frac{3V}{\\pi h}}") + ".", M("r = \\sqrt{\\frac{3 \\cdot " + W + "}{\\pi \\cdot " + H + "}} \\approx " + A(rr, 2)) + " cm (environ " + A(rr * 10, 0) + " mm)."]),
        chk: [[h > 0.5 && rr > 1, "grandeurs"]], vals: [+h.toFixed(2), +rr.toFixed(2)] }); },
    // Le terrain et le triangle (FA239, FA262) : périmètres
    () => { let x, k, d, L; do { x = R.int(8, 30); k = pk([2, 3]); d = R.int(2, 9); L = k * x - d; } while (L <= x + 2);
      const Pm = 2 * (x + L); let b, s; do { b = R.int(10, 40); s = (Pm - b) / 2; } while (!Number.isInteger(2 * s) || s <= b / 2 + 1 || s === b);
      return X({ id: "probeq", lv: 2, titre: "Le terrain et le triangle",
        q: "La longueur d'un terrain rectangulaire mesure " + d + " m de moins que " + (k === 2 ? "le double" : "le triple") + " de sa largeur. Son périmètre est de " + M(N(Pm) + "\\ \\text{m}") + ".",
        parts: [{ label: "On appelle " + M("x") + " la largeur, en m. Exprime la longueur en fonction de " + M("x") + ".", pts: 1 }, { label: "Écris une équation, puis calcule les dimensions du terrain.", pts: 2 }, { label: "Calcule l'aire du terrain.", pts: 1 },
          { label: "Un triangle isocèle a le même périmètre que le terrain et une base de " + b + " m. Combien mesurent ses deux côtés égaux ?", pts: 2 }],
        sol: ul([M(lin(k, -d)) + ".", M("2(x + " + lin(k, -d) + ") = " + N(Pm)) + ", " + M(lin(2 * (k + 1), -2 * d) + " = " + N(Pm)) + ", " + M(cx(2 * (k + 1)) + " = " + N(Pm + 2 * d)) + ", " + M("x = " + x) + " : largeur " + x + " m, longueur " + L + " m.",
          M(x + " \\cdot " + L + " = " + N(x * L)) + " m².", M("2y + " + b + " = " + N(Pm)) + ", " + M("y = " + N(s)) + " m."]),
        chk: [[2 * (k + 1) * x - 2 * d === Pm, "périmètre"], [2 * s > b, "triangle"]], vals: [x, L, s] }); },
    // Le carré et le rectangle (FA279, FA290) : les x² s'éliminent
    () => { const a = R.int(2, 5); let x1, Ar; do { x1 = R.int(5, 25); Ar = 2 * a * x1 + a * a; } while (Ar > 200);
      const [b, c] = pk([[6, 3], [4, 2], [12, 4], [10, 5], [6, 4], [9, 6], [12, 8], [15, 10]]), x2 = (b * c) / (b - c);
      return X({ id: "probeq", lv: 3, titre: "Le carré et le rectangle",
        q: "Un carré a un côté de " + M("x") + " cm.",
        parts: [{ label: "On allonge chaque côté de " + a + " cm. Écris l'aire du nouveau carré en fonction de " + M("x") + ", sous forme développée.", pts: 1 }, { label: "L'aire a augmenté de " + Ar + " cm². Écris une équation et trouve " + M("x") + ".", pts: 2 },
          { label: "Avec un autre carré de côté " + M("x") + ", un rectangle de longueur " + M("x + " + b) + " cm et de largeur " + M("x - " + c) + " cm a la même aire que lui. Écris une équation.", pts: 1 }, { label: "Résous-la et vérifie en calculant les deux aires.", pts: 2 }],
        sol: ul([M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + ".", M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 = " + Ar) + " : les " + M("x^2") + " s'éliminent, " + M(2 * a + "x = " + (Ar - a * a)) + ", " + M("x = " + x1) + " cm.",
          M("(x + " + b + ")(x - " + c + ") = x^2") + ".", M("x^2 + " + (b - c) + "x - " + b * c + " = x^2") + ", " + M(cx(b - c) + " = " + b * c) + ", " + M("x = " + x2) + " cm ; aires : " + M((x2 + b) + " \\cdot " + (x2 - c) + " = " + x2 * x2) + " et " + M(x2 + "^2 = " + x2 * x2) + " cm²."]),
        chk: [[Number.isInteger(x2) && x2 > c, "rectangle"], [(x1 + a) ** 2 - x1 * x1 === Ar, "carré"]], vals: [x1, x2] }); },
    // La location de vélos (FA286 « Quel prix ! ») : deux tarifs, puis un forfait
    () => { let pA, qB, n, F, k, G; do { pA = pk([2, 3, 4]); qB = pk([6, 7, 8, 9]); n = pk([4, 5, 6, 8]); F = n * (qB - pA); k = n + pk([2, 3, 4, 6]); G = F + pA * k; } while (qB - pA < 3 || G > 90);
      const m = n + pk([2, 3]), w = who();
      return X({ id: "probeq", lv: 3, titre: "La location de vélos",
        q: "Pour louer un vélo électrique, l'agence A demande " + F + " CHF de frais fixes plus " + pA + " CHF par heure ; l'agence B demande " + qB + " CHF par heure, sans frais fixes. L'agence C propose un forfait de " + G + " CHF, quelle que soit la durée.",
        parts: [{ label: "Combien coûtent " + (n - 2) + " heures chez A ? chez B ?", pts: 1 }, { label: "Écris une équation pour trouver la durée pour laquelle A et B coûtent autant. Résous-la.", pts: 2 },
          { label: w + " veut louer " + m + " heures. Quelle agence, A ou B, est la moins chère ? Justifie.", pts: 1 }, { label: "À partir de combien d'heures le forfait C est-il plus avantageux que A ?", pts: 2 }],
        sol: ul(["A : " + M(F + " + " + pA + " \\cdot " + (n - 2) + " = " + (F + pA * (n - 2))) + " CHF ; B : " + M(qB + " \\cdot " + (n - 2) + " = " + qB * (n - 2)) + " CHF.",
          M(F + " + " + pA + "h = " + qB + "h") + ", " + M((qB - pA) + "h = " + F) + ", " + M("h = " + n) + " h.",
          "A : " + M(F + pA * m) + " CHF, B : " + M(qB * m) + " CHF : A est moins chère (au-delà de " + n + " h, les frais fixes sont « rattrapés »).",
          M(F + " + " + pA + "h = " + G) + " donne " + M("h = " + k) + " : au-delà de " + k + " h, le forfait C est plus avantageux."]),
        chk: [[F + pA * n === qB * n, "égalité"], [F + pA * m < qB * m, "A moins chère"], [F + pA * k === G, "forfait"]], vals: [n, k, F + pA * m] }); },
  ];
  const RAISON = [
    () => { const L = sh([
        () => { const a = R.int(2, 9), b = R.int(1, 9), c0 = b + R.int(1, 5); return ["L'équation " + M(a + "x + " + b + " = " + a + "x + " + c0) + " n'a aucune solution.", true, "En soustrayant " + M(a + "x") + " des deux membres, il reste " + M(b + " = " + c0) + ", une égalité fausse."]; },
        () => { const a = R.int(3, 9); return ["L'équation " + M(a + "x = 0") + " n'a pas de solution.", false, M("x = 0") + " est solution : " + M(a + " \\cdot 0 = 0") + "."]; },
        () => ["On peut multiplier les deux membres d'une équation par 0 sans changer ses solutions.", false, "Tout nombre vérifie alors " + M("0 = 0") + ", et l'on n'a plus la même équation. On multiplie seulement par un nombre non nul."],
        () => { const a = R.int(2, 7), b = R.int(2, 9); return [M(a + "(x + " + b + ") = " + a + "x + " + a * b) + " est vraie pour tout nombre " + M("x") + ".", true, "En développant, les deux membres sont égaux."]; },
        () => { const a = R.int(2, 6), c = R.int(2, 9); return ["Si " + M("\\frac{x}{" + a + "} = " + c) + ", alors " + M("x = \\frac{" + c + "}{" + a + "}") + ".", false, "On multiplie par " + a + " : " + M("x = " + a * c) + "."]; },
        () => { const a = R.int(2, 6), b = R.int(2, 9); return [M("-(" + a + "x - " + b + ") = -" + a + "x - " + b) + ".", false, "Le « − » change le signe de chaque terme : " + M("-" + a + "x + " + b) + "."]; },
        () => { const s = pk([2, 3, 4]), a = R.int(3, 7), b = R.int(1, 9), c = a - R.int(1, 2), d = (a - c) * s + b; return [M("x = " + s) + " est solution de " + M(a + "x + " + b + " = " + c + "x + " + d) + ".", true, "Les deux membres valent " + M(a * s + b) + "."]; }]).slice(0, 3).map((f) => f());
      return X({ id: "eq1", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, puis justifie (un calcul, un exemple ou un contre-exemple).",
        parts: L.map((x) => ({ label: "« " + x[0] + " »", pts: 1 })), sol: ul(L.map((x) => "<b>" + (x[1] ? "Vrai" : "Faux") + ".</b> " + x[2])), chk: L.map((x) => [typeof x[1] === "boolean", "VF"]) }); },
    () => { const w = who(), [f, x, bad, good, num] = pk([
        ["A = \\frac{(B + b) \\cdot h}{2}", "h", "h = 2A - (B + b)", "h = \\frac{2A}{B + b}", () => { const B0 = pk([8, 10, 12]), b0 = pk([4, 5, 6]), h0 = pk([3, 4, 5]); return ["un trapèze de bases " + B0 + " cm et " + b0 + " cm, d'aire " + M(N(((B0 + b0) * h0) / 2)) + " cm²", "h", h0, "cm"]; }],
        ["V = \\pi r^2 h", "h", "h = V - \\pi r^2", "h = \\frac{V}{\\pi r^2}", () => { const r0 = pk([3, 4, 5]), h0 = pk([6, 8, 10]); return ["un cylindre de rayon " + r0 + " cm et de volume " + r0 * r0 * h0 + "π cm³", "h", h0, "cm"]; }],
        ["P = 2(L + \\ell)", "\\ell", "\\ell = P - 2L", "\\ell = \\frac{P}{2} - L", () => { const L0 = pk([12, 15, 18]), l0 = pk([5, 7, 9]); return ["un rectangle de longueur " + L0 + " cm et de périmètre " + 2 * (L0 + l0) + " cm", "\\ell", l0, "cm"]; }]]), n = num();
      return X({ id: "formule", lv: 2, titre: "Trouve l'erreur",
        q: "Dans la formule " + M(f) + ", " + w + " isole " + M(x) + " et écrit : « " + M(bad) + " ».",
        parts: [{ label: "Explique l'erreur de " + w + ".", pts: 1 }, { label: "Écris la bonne formule.", pts: 1 }, { label: "Utilise-la pour calculer " + M(n[1]) + " dans le cas d'" + n[0] + ".", pts: 1 }],
        sol: ul([w + " a « déplacé » des termes en changeant d'opération : un facteur se défait en divisant, pas en soustrayant.", M(good) + ".", M(n[1] + " = " + n[2]) + " " + n[3] + "."]),
        chk: [[n[2] > 1, "valeur"]], vals: [n[2]] }); },
    () => { const a = R.int(1, 7), b = R.int(1, 7), w = who(), s = 4 * a + 3 * b, wr = a + b;
      return X({ id: "eqfrac", lv: 2, titre: "Trouve l'erreur",
        q: w + " résout " + M("\\frac{x - " + a + "}{3} = \\frac{x + " + b + "}{4}") + " : « produit en croix : " + M("4x - " + a + " = 3x + " + b) + ", donc " + M("x = " + wr) + " ».",
        parts: [{ label: "Vérifie la solution de " + w + " dans l'équation de départ.", pts: 1 }, { label: "Explique son erreur.", pts: 1 }, { label: "Résous correctement l'équation.", pts: 1 }],
        sol: ul(["Pour " + M("x = " + wr) + ", on obtient " + M("\\frac{" + (wr - a) + "}{3}") + " et " + M("\\frac{" + (wr + b) + "}{4}") + ", qui ne sont pas égaux.", "Le facteur 4 multiplie tout le numérateur : " + M("4(x - " + a + ") = 4x - " + 4 * a) + " ; de même " + M("3(x + " + b + ") = 3x + " + 3 * b) + ".", M("4x - " + 4 * a + " = 3x + " + 3 * b) + ", donc " + M("x = " + s) + "."]),
        chk: [[Math.abs((wr - a) / 3 - (wr + b) / 4) > 1e-9, "erreur"]], vals: [s, wr] }); },
  ];
  RICH.eq11 = { ids: ["eq1", "eqfrac", "formule", "probeq"], label: "Équations 1 (1er degré)", ex: EX, raison: RAISON, minutes: 45, grades: [11] };
})();
