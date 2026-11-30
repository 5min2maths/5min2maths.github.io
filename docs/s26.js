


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


const EXN = [

() => { const [a, b, c, e] = pk([[2, 5, 1, 4], [1, 3, 1, 4], [3, 8, 1, 6], [2, 5, 1, 3]]), tot = pk([2400, 3600, 4800]), used = a / b + c / e, rn = (1 - used);
const L = (b * e) / g2(b, e), num = L - (a * L) / b - (c * L) / e;
return X({ id: "fracadd", lv: 1, titre: "Le budget de la course d'école",
q: "Pour la course d'école, la classe dispose de " + Q(tot, "CHF") + ". Le transport coûte les " + M(F(a, b)) + " du budget, l'hébergement les " + M(F(c, e)) + ", et le reste sert aux activités.",
parts: [{ label: "Quelle fraction du budget reste-t-il pour les activités ? (fraction irréductible)", pts: 2 }, { label: "Combien de francs cela représente-t-il ?", pts: 1 }, { label: "Une activité coûte " + Q(Math.round(tot * rn * 0.6), "CHF") + ". Quelle fraction du budget total est-ce ? Le reste suffit-il ?", pts: 1 }],
sol: ul([M("1 - \\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + e + "} = \\frac{" + num + "}{" + L + "}" + (g2(num, L) > 1 ? " = " + F(num, L) : "")) + ".", M(F(num, L) + " \\cdot " + N(tot) + " = " + N(tot * rn)) + " CHF.", M(F(Math.round(tot * rn * 0.6), tot)) + " du budget ; oui, c'est moins que les " + M(N(tot * rn)) + " CHF disponibles."]) }); },

() => { const [n0, n1] = pk([[4, 6], [6, 9], [4, 10], [6, 8]]), [lait, beurre] = pk([[[3, 4], [1, 5]], [[2, 3], [1, 4]], [[1, 2], [3, 10]]]);
const kL = [lait[0] * n1, lait[1] * n0], kB = [beurre[0] * n1, beurre[1] * n0];
return X({ id: "fracmul", lv: 1, titre: "La recette de crêpes",
q: "Une recette pour " + n0 + " personnes demande " + M(F(...lait)) + " L de lait et " + M(F(...beurre)) + " kg de farine. "  + who() + " cuisine pour " + n1 + " personnes.",
parts: [{ label: "Par quelle fraction faut-il multiplier les quantités ?", pts: 1 }, { label: "Quelle quantité de lait faut-il (fraction irréductible, en L) ?", pts: 1 }, { label: "Il reste les " + M(F(2, 3)) + " d'un paquet de farine de " + M(F(1, 2)) + " kg. Cela suffit-il ?", pts: 2 }],
sol: ul([M(F(n1, n0)) + ".", M(F(...lait) + " \\cdot " + F(n1, n0) + " = " + F(...kL)) + " L.", "Il reste " + M(F(2, 3) + " \\cdot " + F(1, 2) + " = " + F(1, 3)) + " kg ; il faut " + M(F(...kB)) + " kg : " + (kB[0] / kB[1] <= 1 / 3 ? "oui, cela suffit." : "non, cela ne suffit pas (" + M(F(...kB) + " > " + F(1, 3)) + ").")]) }); },

() => { const P = pk([80, 120, 150, 200]), p1 = pk([20, 30, 25]), p2 = pk([10, 15, 20]), f = (1 - p1 / 100) * (1 - p2 / 100), fin = P * f;
return X({ id: "fracconv", lv: 2, titre: "Soldes successifs",
q: "Un manteau coûte " + Q(P, "CHF") + ". En janvier, son prix baisse de " + p1 + " %. En février, le nouveau prix baisse encore de " + p2 + " %. Une affiche annonce : « −" + (p1 + p2) + " % au total ! »",
parts: [{ label: "Calcule le prix en janvier, puis en février.", pts: 2 }, { label: "De quel pourcentage le prix a-t-il baissé en tout ?", pts: 1 }, { label: "L'affiche a-t-elle raison ? Explique.", pts: 1 }],
sol: ul([M(N(P) + " \\cdot " + N(1 - p1 / 100) + " = " + N(P * (1 - p1 / 100))) + " CHF, puis " + M(N(P * (1 - p1 / 100)) + " \\cdot " + N(1 - p2 / 100) + " = " + N(fin)) + " CHF.", M("1 - " + N(r6(f)) + " = " + N(r6(1 - f))) + ", soit " + M(N(r6(100 * (1 - f))) + "\\,\\%") + ".", "Non : la deuxième baisse porte sur le prix déjà baissé, elle « rapporte » moins. La baisse totale (" + N(r6(100 * (1 - f))).replace("{,}", ",") + " %) est plus petite que " + (p1 + p2) + " %."]) }); },

() => { const a = pk([4, 5, 7, 2]), bc = pk([36, 18, 27, 45]);
return X({ id: "fracconv", lv: 2, titre: "Nombres périodiques",
q: "On note " + M("x = 0{,}\\overline{" + a + "}") + " (soit " + M("0{,}" + String(a).repeat(4) + "\\ldots") + ") et " + M("y = 0{,}\\overline{" + bc + "}") + ".",
parts: [{ label: "Calcule " + M("10x - x") + " et déduis-en " + M("x") + " sous forme de fraction.", pts: 2 }, { label: "Même méthode pour " + M("y") + " (choisis bien la puissance de 10).", pts: 2 }, { label: "Calcule " + M("x + y") + " en fraction irréductible.", pts: 1 }],
sol: ul([M("10x - x = " + a) + ", donc " + M("9x = " + a) + " et " + M("x = " + F(a, 9)) + ".", "Période de 2 chiffres : " + M("100y - y = " + bc) + ", " + M("y = \\frac{" + bc + "}{99} = " + F(bc, 99)) + ".", M(F(a, 9) + " + " + F(bc, 99) + " = \\frac{" + (11 * a + bc) + "}{99}" + (g2(11 * a + bc, 99) > 1 ? " = " + F(11 * a + bc, 99) : "")) + "."]) }); },

() => { const t = pk([30, 60]), n0 = pk([4, 8]);
return X({ id: "puiss", lv: 1, titre: "Les bactéries",
q: "Une population de bactéries double toutes les " + t + " minutes. Au départ, il y a " + n0 + " bactérie" + (n0 > 1 ? "s" : "") + ".",
parts: [{ label: "Combien y en a-t-il après 4 doublements ? Écris-le avec une puissance de 2.", pts: 1 }, { label: "Combien y en a-t-il après " + (10 * t) / 60 + " h ?", pts: 1 }, { label: "Après combien de doublements dépasse-t-on un million ?", pts: 2 }, { label: "Que représente " + M(n0 + " \\cdot 2^{-1}") + " dans cette situation ?", pts: 1 }],
sol: ul([M(n0 + " \\cdot 2^4 = " + n0 * 16) + ".", (10 * t) / 60 + " h = 10 doublements : " + M(n0 + " \\cdot 2^{10} = " + N(n0 * 1024)) + ".", M(n0 + " \\cdot 2^{" + Math.ceil(Math.log2(1e6 / n0)) + "} = " + N(n0 * 2 ** Math.ceil(Math.log2(1e6 / n0)))) + " : " + Math.ceil(Math.log2(1e6 / n0)) + " doublements (" + M(n0 + " \\cdot 2^{" + (Math.ceil(Math.log2(1e6 / n0)) - 1) + "}") + " est encore trop petit).", "Le nombre de bactéries " + t + " minutes <b>avant</b> le départ : " + M(N(n0 / 2)) + "."]) }); },

() => { const [star, al] = pk([["Proxima du Centaure", 4.2], ["Sirius", 8.6], ["Véga", 25]]);
return X({ id: "scicalc", lv: 2, titre: "Distances dans l'Univers",
q: "La lumière parcourt " + M("3 \\cdot 10^5") + " km par seconde. Une année compte environ " + M("3{,}15 \\cdot 10^7") + " s. L'étoile " + star + " est à " + T(al) + " années-lumière.",
parts: [{ label: "Calcule la distance parcourue par la lumière en un an (une année-lumière), en km, en notation scientifique.", pts: 2 }, { label: "Calcule la distance de " + star + " en km.", pts: 1 }, { label: "Une sonde voyage à " + M("6 \\cdot 10^4") + " km/h. Combien d'années lui faudrait-il ? (ordre de grandeur)", pts: 2 }],
sol: ul([M("3 \\cdot 10^5 \\cdot 3{,}15 \\cdot 10^7 = 9{,}45 \\cdot 10^{12}") + " km.", M(N(al) + " \\cdot 9{,}45 \\cdot 10^{12} \\approx " + A((al * 9.45) / (al * 9.45 >= 10 ? 10 : 1), 2) + " \\cdot 10^{" + (al * 9.45 >= 10 ? 13 : 12) + "}") + " km.", "Durée : " + M(A(al * 9.45, 2) + " \\cdot 10^{12} : (6 \\cdot 10^4) \\approx " + A((al * 9.45) / 6, 2) + " \\cdot 10^8") + " h, soit environ " + M(N(Math.round((al * 9.45e12) / 6e4 / 24 / 365 / 1000) * 1000)) + " ans."]) }); },

() => X({ id: "scicalc", lv: 2, titre: "Fourmis contre humains",
q: "On estime qu'il y a environ " + M("2 \\cdot 10^{16}") + " fourmis sur Terre, d'une masse moyenne de " + M("3 \\cdot 10^{-6}") + " kg. Il y a environ " + M("8 \\cdot 10^9") + " humains, d'une masse moyenne de " + M("60") + " kg.",
parts: [{ label: "Calcule la masse totale des fourmis (en kg, notation scientifique).", pts: 1 }, { label: "Calcule la masse totale des humains.", pts: 1 }, { label: "Qui pèse le plus en tout, et combien de fois plus ? (au dixième)", pts: 2 }],
sol: ul([M("2 \\cdot 10^{16} \\cdot 3 \\cdot 10^{-6} = 6 \\cdot 10^{10}") + " kg.", M("8 \\cdot 10^9 \\cdot 60 = 480 \\cdot 10^9 = 4{,}8 \\cdot 10^{11}") + " kg.", "Les humains : " + M("4{,}8 \\cdot 10^{11} : (6 \\cdot 10^{10}) = 8") + " fois plus."]) }),

() => { const k = pk([2, 3]);
return X({ id: "prio", lv: 3, titre: "Calculs en chaîne",
q: "Calcule sans calculatrice, en détaillant chaque étape.",
parts: [{ label: M("A = 5 - 2 \\cdot (3 - " + (k + 4) + ")^2"), pts: 1 }, { label: M("B = \\frac{2}{3} + \\frac{1}{4} \\cdot \\frac{8}{9}"), pts: 1 }, { label: M("C = \\frac{(-2)^3 + 4^2}{10^{-1} \\cdot 20}"), pts: 2 }, { label: "Place des parenthèses dans " + M("2 + 3 \\cdot 4 - 1") + " pour obtenir 15.", pts: 1 }],
sol: ul([M("5 - 2 \\cdot (-" + (k + 1) + ")^2 = 5 - 2 \\cdot " + (k + 1) ** 2 + " = " + (5 - 2 * (k + 1) ** 2)) + ".", M("\\frac{2}{3} + \\frac{2}{9} = \\frac{6}{9} + \\frac{2}{9} = \\frac{8}{9}") + " (la multiplication d'abord).", M("\\frac{-8 + 16}{0{,}1 \\cdot 20} = \\frac{8}{2} = 4") + ".", M("(2 + 3) \\cdot (4 - 1) = 15") + "."]) }); },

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
sol: (() => {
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

RICH.no11 = { ids: ["prio", "fracadd", "fracmul", "fracconv", "puiss", "sci", "scicalc"], label: "Nombres et opérations", ex: EXN, raison: RAISONN, minutes: 45, minA: 2 };
RICH.pyth11 = { ids: ["pyth", "pythfig", "pythrec"], label: "Théorème de Pythagore", ex: EXP, raison: RAISONP, minutes: 45, minA: 2 };
RICH.gm3d11 = { ids: ["vol", "volcone", "airepyr", "volcomp", "volmanq"], label: "Volumes et aires (3D)", ex: EX3, raison: RAISON3, minutes: 45, minA: 2 };
})();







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

() => { let r, V, h; do { r = pk([2, 2.5, 3, 3.5, 4]); V = 1.5 * R.int(2, 24); h = (3 * V) / (Math.PI * r * r); } while (h < 0.45 * r || h > 0.75 * r);
let H, W, rr; do { H = pk([10, 11, 12, 13]); W = pk([60, 75, 90, 100]); rr = Math.sqrt((3 * W) / (Math.PI * H)); } while (rr < 2 || rr > 3.5);
return X({ id: "formule", lv: 2, titre: "Isoler une variable : le cône",
q: "Le volume d'un cône de rayon " + M("r") + " et de hauteur " + M("h") + " vaut " + M("V = \\frac{\\pi r^2 h}{3}") + ".",
parts: [{ label: "Exprime " + M("h") + " en fonction de " + M("V") + " et de " + M("r") + ".", pts: 2 }, { label: "Un tas de sable en forme de cône a un rayon de " + M(N(r) + "\\ \\text{m}") + " et un volume de " + M(N(V) + "\\ \\text{m}^3") + ". Calcule sa hauteur, au centimètre.", pts: 1 },
{ label: "Exprime " + M("r") + " en fonction de " + M("V") + " et de " + M("h") + ".", pts: 2 }, { label: "Un cornet de glace conique de " + H + " cm de profondeur contient " + W + " cm³. Calcule le rayon de son ouverture, au millimètre.", pts: 1 }],
sol: ul([M("3V = \\pi r^2 h") + ", donc " + M("h = \\frac{3V}{\\pi r^2}") + ".", M("h = \\frac{3 \\cdot " + N(V) + "}{\\pi \\cdot " + N(r) + "^2} \\approx " + A(h, 2)) + " m.",
M("r^2 = \\frac{3V}{\\pi h}") + ", et " + M("r") + " est positif : " + M("r = \\sqrt{\\frac{3V}{\\pi h}}") + ".", M("r = \\sqrt{\\frac{3 \\cdot " + W + "}{\\pi \\cdot " + H + "}} \\approx " + A(rr, 2)) + " cm (environ " + A(rr * 10, 0) + " mm)."]),
chk: [[h > 0.5 && rr > 1, "grandeurs"]], vals: [+h.toFixed(2), +rr.toFixed(2)] }); },

() => { let x, k, d, L; do { x = R.int(8, 30); k = pk([2, 3]); d = R.int(2, 9); L = k * x - d; } while (L <= x + 2);
const Pm = 2 * (x + L); let b, s; do { b = R.int(10, 40); s = (Pm - b) / 2; } while (!Number.isInteger(2 * s) || s <= b / 2 + 1 || s === b);
return X({ id: "probeq", lv: 2, titre: "Le terrain et le triangle",
q: "La longueur d'un terrain rectangulaire mesure " + d + " m de moins que " + (k === 2 ? "le double" : "le triple") + " de sa largeur. Son périmètre est de " + M(N(Pm) + "\\ \\text{m}") + ".",
parts: [{ label: "On appelle " + M("x") + " la largeur, en m. Exprime la longueur en fonction de " + M("x") + ".", pts: 1 }, { label: "Écris une équation, puis calcule les dimensions du terrain.", pts: 2 }, { label: "Calcule l'aire du terrain.", pts: 1 },
{ label: "Un triangle isocèle a le même périmètre que le terrain et une base de " + b + " m. Combien mesurent ses deux côtés égaux ?", pts: 2 }],
sol: ul([M(lin(k, -d)) + ".", M("2(x + " + lin(k, -d) + ") = " + N(Pm)) + ", " + M(lin(2 * (k + 1), -2 * d) + " = " + N(Pm)) + ", " + M(cx(2 * (k + 1)) + " = " + N(Pm + 2 * d)) + ", " + M("x = " + x) + " : largeur " + x + " m, longueur " + L + " m.",
M(x + " \\cdot " + L + " = " + N(x * L)) + " m².", M("2y + " + b + " = " + N(Pm)) + ", " + M("y = " + N(s)) + " m."]),
chk: [[2 * (k + 1) * x - 2 * d === Pm, "périmètre"], [2 * s > b, "triangle"]], vals: [x, L, s] }); },

() => { const a = R.int(2, 5); let x1, Ar; do { x1 = R.int(5, 25); Ar = 2 * a * x1 + a * a; } while (Ar > 200);
const [b, c] = pk([[6, 3], [4, 2], [12, 4], [10, 5], [6, 4], [9, 6], [12, 8], [15, 10]]), x2 = (b * c) / (b - c);
return X({ id: "probeq", lv: 3, titre: "Le carré et le rectangle",
q: "Un carré a un côté de " + M("x") + " cm.",
parts: [{ label: "On allonge chaque côté de " + a + " cm. Écris l'aire du nouveau carré en fonction de " + M("x") + ", sous forme développée.", pts: 1 }, { label: "L'aire a augmenté de " + Ar + " cm². Écris une équation et trouve " + M("x") + ".", pts: 2 },
{ label: "Avec un autre carré de côté " + M("x") + ", un rectangle de longueur " + M("x + " + b) + " cm et de largeur " + M("x - " + c) + " cm a la même aire que lui. Écris une équation.", pts: 1 }, { label: "Résous-la et vérifie en calculant les deux aires.", pts: 2 }],
sol: ul([M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + ".", M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 = " + Ar) + " : les " + M("x^2") + " s'éliminent, " + M(2 * a + "x = " + (Ar - a * a)) + ", " + M("x = " + x1) + " cm.",
M("(x + " + b + ")(x - " + c + ") = x^2") + ".", M("x^2 + " + (b - c) + "x - " + b * c + " = x^2") + ", " + M(cx(b - c) + " = " + b * c) + ", " + M("x = " + x2) + " cm ; aires : " + M((x2 + b) + " \\cdot " + (x2 - c) + " = " + x2 * x2) + " et " + M(x2 + "^2 = " + x2 * x2) + " cm²."]),
chk: [[Number.isInteger(x2) && x2 > c, "rectangle"], [(x1 + a) ** 2 - x1 * x1 === Ar, "carré"]], vals: [x1, x2] }); },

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







const AG = typeof ANG11 !== "undefined" ? ANG11 : null;
const OCt = "Le point " + M("O") + " est le centre du cercle. ";
const EXA = [

() => { let g, a; do { g = R.int(40, 70); a = R.int(45, 78); } while (180 - a - g < 35 || 180 - a - g > 80 || a - (90 - g) < 12 || 90 - a < 10);
const x = a - (90 - g), b = 180 - a - g;
const fig = AG ? AG.circ({ A: 270 - g, B: 270 + g, C: 270 + g + 2 * a }, ["AB", "BC", "CA", "OA", "OB", "OC"], [["O", "A", "B", 2 * g + "°", 14], ["O", "B", "C", "γ", 22], ["A", "O", "C", x + "°", 30], ["A", "B", "O", "α", 18], ["C", "A", "B", "β"], ["B", "C", "O", "δ", 26]]) : "";
return X({ id: "angles", lv: 3, titre: "Angles dans un cercle",
q: OCt + "Le triangle " + M("ABC") + " est inscrit dans le cercle ; " + M("\\widehat{AOB} = " + 2 * g + "°") + " et " + M("\\widehat{OAC} = " + x + "°") + ". Détermine la mesure des angles indiqués. Cite chaque fois la propriété utilisée." + fig,
parts: [{ label: M("\\alpha = \\widehat{OAB}"), pts: 1 }, { label: M("\\beta = \\widehat{ACB}"), pts: 1 }, { label: M("\\gamma = \\widehat{BOC}"), pts: 1 }, { label: M("\\delta = \\widehat{OBC}"), pts: 1 }, { label: "Combien mesure " + M("\\widehat{ABC}") + " ? Contrôle avec la somme des angles du triangle " + M("ABC") + ".", pts: 1 }],
sol: ul([M("\\alpha = (180° - " + 2 * g + "°) \\div 2 = " + (90 - g) + "°") + " (triangle " + M("AOB") + " isocèle : " + M("OA = OB") + ", rayons).",
M("\\beta = " + 2 * g + "° \\div 2 = " + g + "°") + " (théorème de l'angle inscrit : même arc " + M("AB") + " que " + M("\\widehat{AOB}") + ").",
M("\\widehat{BAC} = " + (90 - g) + "° + " + x + "° = " + a + "°") + ", donc " + M("\\gamma = 2 \\cdot " + a + "° = " + 2 * a + "°") + " (angle au centre : même arc " + M("BC") + ").",
M("\\delta = (180° - " + 2 * a + "°) \\div 2 = " + (90 - a) + "°") + " (triangle " + M("BOC") + " isocèle).",
M("\\widehat{ABC} = \\widehat{ABO} + \\delta = " + (90 - g) + "° + " + (90 - a) + "° = " + b + "°") + " ; contrôle : " + M(a + "° + " + b + "° + " + g + "° = 180°") + "."]),
chk: [[a + b + g === 180 && 90 - g + 90 - a === b, "somme"]], vals: [90 - g, g, 2 * a, 90 - a, b] }); },

() => { let x, y; do { x = R.int(40, 72); y = pk([x, R.int(40, 72)]); } while (180 - x - y < 30);
const fig = AG ? AG.triBC(x, y, [["A", "L", "B", x + "°", 20], ["C", "A", "B", y + "°"], ["B", "C", "A", "α"], ["A", "B", "C", "β", 16], ["A", "K", "C", "γ", 22]], true) : "";
const iso = x === y;
return X({ id: "angles", lv: 2, titre: "Une parallèle à la base",
q: "La droite " + M("h") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + ". Détermine la mesure des angles indiqués, en citant la propriété utilisée." + fig,
parts: [{ label: M("\\alpha = \\widehat{ABC}"), pts: 1 }, { label: M("\\gamma") + " (entre " + M("h") + " et " + M("[AC]") + ")", pts: 1 }, { label: M("\\beta = \\widehat{BAC}"), pts: 1 }, { label: "De quel type est le triangle " + M("ABC") + " ? Justifie.", pts: 1 }],
sol: ul([M("\\alpha = " + x + "°") + " (alternes-internes, " + M("h \\parallel (BC)") + ").", M("\\gamma = " + y + "°") + " (alternes-internes avec " + M("\\widehat{ACB}") + ").",
M("\\beta = 180° - " + x + "° - " + y + "° = " + (180 - x - y) + "°") + " (les trois angles en " + M("A") + " forment un angle plat).",
iso ? "Isocèle en " + M("A") + " : deux angles égaux (" + x + "°), donc " + M("AB = AC") + "." : "Quelconque : trois angles différents (" + x + "°, " + y + "°, " + (180 - x - y) + "°)" + (180 - x - y === 90 ? ", mais rectangle en " + M("A") : "") + "."]),
vals: [x, y, 180 - x - y] }); },

() => { let c1, c2, c3, c4; do { c1 = 2 * R.int(25, 60); c2 = 2 * R.int(25, 60); c3 = 2 * R.int(25, 60); c4 = 360 - c1 - c2 - c3; } while (c4 < 50 || c4 > 140 || new Set([c1, c2, c3, c4]).size < 4);
const pA = 200, pB = pA + c1, pC = pB + c2, pD = pC + c3;
const fig = AG ? AG.circ({ A: pA, B: pB, C: pC, D: pD }, ["AB", "BC", "CD", "DA", "OA", "OB", "OC", "OD"], [["O", "A", "B", c1 + "°", 14], ["O", "B", "C", c2 + "°", 14], ["O", "C", "D", c3 + "°", 14]]) : "";
return X({ id: "angles", lv: 3, titre: "Un quadrilatère inscrit",
q: OCt + "Le quadrilatère " + M("ABCD") + " est inscrit dans le cercle, avec " + M("\\widehat{AOB} = " + c1 + "°") + ", " + M("\\widehat{BOC} = " + c2 + "°") + " et " + M("\\widehat{COD} = " + c3 + "°") + "." + fig,
parts: [{ label: "Calcule " + M("\\widehat{DOA}") + ".", pts: 1 }, { label: "Calcule les quatre angles du quadrilatère " + M("ABCD") + ". Cite la propriété utilisée.", pts: 3 }, { label: "Que remarques-tu sur deux angles opposés du quadrilatère ? Explique pourquoi.", pts: 1 }],
sol: ul([M("360° - " + c1 + "° - " + c2 + "° - " + c3 + "° = " + c4 + "°") + " (tour complet).",
"Chaque angle intercepte l'arc qui ne contient pas son sommet (théorème de l'angle inscrit) : " + M("\\widehat{A} = (" + c2 + "° + " + c3 + "°) \\div 2 = " + (c2 + c3) / 2 + "°") + ", " + M("\\widehat{B} = (" + c3 + "° + " + c4 + "°) \\div 2 = " + (c3 + c4) / 2 + "°") + ", " + M("\\widehat{C} = (" + c4 + "° + " + c1 + "°) \\div 2 = " + (c4 + c1) / 2 + "°") + ", " + M("\\widehat{D} = (" + c1 + "° + " + c2 + "°) \\div 2 = " + (c1 + c2) / 2 + "°") + ".",
"Deux angles opposés ont pour somme " + M("180°") + " (" + M((c2 + c3) / 2 + "° + " + (c4 + c1) / 2 + "° = 180°") + ") : leurs deux arcs font ensemble le tour complet, " + M("360° \\div 2 = 180°") + "."]),
chk: [[(c2 + c3) / 2 + (c4 + c1) / 2 === 180, "opposés"]], vals: [c4, (c2 + c3) / 2, (c3 + c4) / 2, (c4 + c1) / 2, (c1 + c2) / 2] }); },

() => { const a = R.int(24, 66), d = R.int(235, 305);
const fig = AG ? AG.circ({ A: 180, B: 0, C: 2 * a, D: d }, ["AB", "AC", "BC", "AD", "DC", "OC"], [["A", "B", "C", a + "°", 26], ["C", "A", "B", "α"], ["B", "C", "A", "β"], ["D", "A", "C", "γ"], ["O", "B", "C", "δ", 14]]) : "";
return X({ id: "angles", lv: 2, titre: "Un diamètre",
q: OCt + M("[AB]") + " est un diamètre ; " + M("C") + " et " + M("D") + " sont sur le cercle, et " + M("\\widehat{CAB} = " + a + "°") + ". Détermine la mesure des angles indiqués, en citant la propriété utilisée." + fig,
parts: [{ label: M("\\alpha = \\widehat{ACB}"), pts: 1 }, { label: M("\\beta = \\widehat{ABC}"), pts: 1 }, { label: M("\\gamma = \\widehat{ADC}"), pts: 1 }, { label: M("\\delta = \\widehat{BOC}"), pts: 1 }],
sol: ul([M("\\alpha = 90°") + " (cercle de Thalès : " + M("[AB]") + " est un diamètre).", M("\\beta = 180° - 90° - " + a + "° = " + (90 - a) + "°") + " (somme des angles du triangle).",
M("\\gamma = \\beta = " + (90 - a) + "°") + " (angles inscrits qui interceptent le même arc " + M("AC") + ").", M("\\delta = 2 \\cdot " + a + "° = " + 2 * a + "°") + " (angle au centre, même arc " + M("BC") + " que " + M("\\widehat{CAB}") + ")."]),
vals: [90, 90 - a, 90 - a, 2 * a] }); },
() => { const [d, c] = pk([[10, 6], [13, 5], [17, 8], [25, 7]]), b = Math.sqrt(d * d - c * c);
return X({ id: "cercthales", lv: 2, titre: "La table ronde",
q: "Une table ronde a un diamètre " + M("[AB]") + " de " + Q(d, "dm") + ". " + who() + " tend une ficelle de " + M("A") + " à un point " + M("C") + " du bord (" + Q(c, "dm") + "), puis de " + M("C") + " à " + M("B") + ".",
parts: [{ label: "Que vaut l'angle " + M("\\widehat{ACB}") + " ? Quelle propriété utilises-tu ?", pts: 1 }, { label: "Calcule la longueur " + M("CB") + ".", pts: 2 }, { label: "Calcule la longueur totale de ficelle.", pts: 1 }],
sol: ul([M("90°") + " : un triangle inscrit dans un demi-cercle est rectangle (cercle de Thalès).", "Pythagore : " + M("CB = \\sqrt{" + d + "^2 - " + c + "^2} = " + b) + " dm.", M(c + " + " + b + " = " + (c + b)) + " dm."]) }); },
() => { const t = pk([[3, 5, 4], [4, 5, 3], [5, 13, 12], [6, 10, 8]]);
return X({ id: "cercthales", lv: 2, titre: "La tangente au rond-point",
q: "Un rond-point circulaire a un rayon de " + Q(t[0], "dam") + ". Une route droite touche le rond-point en un seul point " + M("T") + " (elle est tangente). Une voiture sur cette route est en " + M("V") + ", à " + Q(t[1], "dam") + " du centre " + M("O") + ".",
parts: [{ label: "Quel angle font la route et le rayon " + M("[OT]") + " ?", pts: 1 }, { label: "Calcule la distance " + M("VT") + " entre la voiture et le point de contact.", pts: 2 }],
sol: ul([M("90°") + " : la tangente est perpendiculaire au rayon au point de contact.", M("VT = \\sqrt{" + t[1] + "^2 - " + t[0] + "^2} = " + t[2]) + " dam (Pythagore dans " + M("OTV") + ", rectangle en " + M("T") + ")."]) }); },
];
const RAISONA = [
() => X({ id: "angles", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Un triangle peut avoir deux angles obtus. »", pts: 1 }, { label: "« Si deux angles alternes-internes sont égaux, les droites sont parallèles. »", pts: 1 }, { label: "« Un triangle inscrit dans un cercle est toujours rectangle. »", pts: 1 }],
sol: ul(["<b>Faux</b> : deux angles de plus de 90° dépassent déjà 180°.", "<b>Vrai</b> : c'est la réciproque de la propriété des alternes-internes.", "<b>Faux</b> : seulement si l'un de ses côtés est un diamètre (cercle de Thalès)."]) }),
() => { const a = pk([40, 50, 70]), w = who();
return X({ id: "angles", lv: 2, titre: "Trouve l'erreur", q: "Dans un cercle, un angle au centre mesure " + M(a + "°") + ". " + w + " affirme : « l'angle inscrit qui intercepte le même arc mesure " + M(2 * a + "°") + " ».",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Donne la bonne mesure.", pts: 1 }],
sol: ul([w + " a doublé au lieu de diviser : c'est l'angle au centre qui vaut le double de l'angle inscrit.", M(a + "° \\div 2 = " + a / 2 + "°") + "."]) }); },

() => { let b, y; do { b = R.int(42, 72); y = R.int(42, 72); } while (180 - b - y < 30 || b === y);
const fig = AG ? AG.triBC(b, y, [["B", "C", "A", b + "°"], ["C", "A", "B", y + "°"], ["A", "B", "C", "?", 18]], true) : "";
const [n1, n2, n3] = pk([["Alex", "Bertrand", "Carlos"], ["Lina", "Noé", "Inès"], ["Mia", "Sam", "Yanis"]]);
return X({ id: "angles", lv: 2, titre: "Qui a raison ?",
q: "La droite " + M("h") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + " ; " + M("\\widehat{ABC} = " + b + "°") + " et " + M("\\widehat{ACB} = " + y + "°") + ". Trois élèves calculent " + M("\\widehat{BAC}") + "." + fig +
"<br>" + n1 + " : « Les angles en " + M("A") + " de part et d'autre de l'angle cherché mesurent " + b + "° et " + y + "° (alternes-internes), donc " + M("\\widehat{BAC} = 180° - " + b + "° - " + y + "° = " + (180 - b - y) + "°") + " (angle plat). »" +
"<br>" + n2 + " : « " + M("\\widehat{BAC} = " + b + "° + " + y + "° = " + (b + y) + "°") + " (angles correspondants). »" +
"<br>" + n3 + " : « " + M("\\widehat{BAC} = 180° - " + b + "° - " + y + "° = " + (180 - b - y) + "°") + " (angles opposés par le sommet). »",
parts: [{ label: "Qui a raison, avec une justification juste ?", pts: 1 }, { label: "Explique l'erreur de chacun des deux autres.", pts: 2 }, { label: "Trouve une autre justification juste, sans utiliser la droite " + M("h") + ".", pts: 1 }],
sol: ul([n1 + " : calcul et propriétés justes.", n2 + " additionne les deux angles au lieu de les soustraire de 180°, et ce ne sont pas des angles correspondants. " + n3 + " a le bon résultat, mais la justification est fausse : il n'y a pas d'angles opposés par le sommet ici (ce sont des alternes-internes, puis un angle plat).",
"Somme des angles du triangle " + M("ABC") + " : " + M("180° - " + b + "° - " + y + "° = " + (180 - b - y) + "°") + "."]),
vals: [180 - b - y] }); },
];


const EXT = [
() => { const b = pk([1.5, 2]), o = pk([1.2, 2.5, 3]), k = pk([8, 10, 12]);
return X({ id: "thales", lv: 1, titre: "La hauteur du clocher",
q: "À la même heure, un bâton vertical de " + Q(b, "m") + " a une ombre de " + Q(o, "m") + ", et l'ombre du clocher mesure " + Q(o * k, "m") + ".",
parts: [{ label: "Fais un schéma : quelles droites sont parallèles ?", pts: 1 }, { label: "Calcule la hauteur du clocher.", pts: 2 }],
sol: ul(["Les rayons du soleil sont parallèles (et le bâton et le clocher sont verticaux).", "Rapport " + M(N(o * k) + " : " + N(o) + " = " + k) + " ; hauteur " + M(N(b) + " \\cdot " + k + " = " + N(b * k)) + " m."]) }); },
() => { const [ad, db, ae, de] = pk([[3, 6, 4, 5], [2, 4, 3, 2.5], [4, 6, 6, 3], [5, 10, 4, 6]]), k = (ad + db) / ad;
return X({ id: "thales", lv: 1, titre: "Le chevalet du peintre",
q: "Sur un chevalet en forme de triangle " + M("ABC") + ", une traverse " + M("[DE]") + " est parallèle au sol " + M("[BC]") + ", avec " + M("D \\in [AB]") + " et " + M("E \\in [AC]") + ". On mesure " + M("AD = " + N(ad)) + " dm, " + M("DB = " + N(db)) + " dm, " + M("AE = " + N(ae)) + " dm et " + M("DE = " + N(de)) + " dm.",
parts: [{ label: "Calcule " + M("AB") + ", puis le rapport " + M("\\frac{AB}{AD}") + ".", pts: 1 }, { label: "Calcule l'écartement au sol " + M("BC") + ".", pts: 1 }, { label: "Calcule la longueur " + M("AC") + ".", pts: 1 }],
sol: ul([M("AB = " + N(ad + db)) + " dm ; rapport " + M(N(k)) + ".", M("BC = " + N(de) + " \\cdot " + N(k) + " = " + N(de * k)) + " dm.", M("AC = " + N(ae) + " \\cdot " + N(k) + " = " + N(ae * k)) + " dm."]) }); },
() => { const [ad, ab, ae, ac] = pk([[3, 7.5, 4, 10], [2.4, 6, 3, 7.5], [4, 10, 5, 12], [3, 8, 4.5, 12]]), ok = Math.abs(ad / ab - ae / ac) < 1e-9;
return X({ id: "thalesrec", lv: 2, titre: "L'étagère est-elle horizontale ?",
q: "Un menuisier vérifie une étagère " + M("[DE]") + " fixée entre deux montants " + M("[AB]") + " et " + M("[AC]") + " qui se rejoignent en " + M("A") + ". Le sol " + M("[BC]") + " est horizontal. Il mesure " + M("AD = " + N(ad)) + " dm, " + M("AB = " + N(ab)) + " dm, " + M("AE = " + N(ae)) + " dm et " + M("AC = " + N(ac)) + " dm.",
parts: [{ label: "Calcule " + M("\\frac{AD}{AB}") + " et " + M("\\frac{AE}{AC}") + " (en décimal).", pts: 2 }, { label: "L'étagère est-elle parallèle au sol ? Quelle propriété utilises-tu ?", pts: 1 }],
sol: ul([M("\\frac{" + N(ad) + "}{" + N(ab) + "} = " + N(ad / ab)) + " et " + M("\\frac{" + N(ae) + "}{" + N(ac) + "} = " + N(r6(ae / ac))) + ".", ok ? "Oui : les rapports sont égaux (réciproque du théorème de Thalès)." : "Non : les rapports sont différents (si elle était parallèle, ils seraient égaux, d'après le théorème de Thalès)."]) }); },
() => { const [ae, ec, de] = pk([[12, 30, 9], [15, 45, 10], [20, 60, 14]]), bc = de * (ae + ec) / ae;
return X({ id: "thales", lv: 2, titre: "La largeur de la rivière",
q: "Pour mesurer la largeur " + M("BC") + " d'une rivière, on plante des piquets : " + M("A") + ", " + M("E") + ", " + M("C") + " alignés et " + M("A") + ", " + M("D") + ", " + M("B") + " alignés, avec " + M("(DE) \\parallel (BC)") + ". On mesure " + M("AE = " + ae) + " m, " + M("EC = " + ec) + " m et " + M("DE = " + de) + " m.",
parts: [{ label: "Calcule " + M("AC") + ".", pts: 1 }, { label: "Calcule la largeur " + M("BC") + " (au dixième).", pts: 2 }],
sol: ul([M("AC = " + ae + " + " + ec + " = " + (ae + ec)) + " m.", M("BC = " + de + " \\cdot \\frac{" + (ae + ec) + "}{" + ae + "} = " + N(r6(bc))) + " m."]) }); },
() => { const k = pk([2, 3]), ao = pk([2, 3, 4]), ab = pk([3, 4, 5].filter((v) => v < 2 * ao + 1)) ;
return X({ id: "thalesrec", lv: 3, titre: "Le papillon",
q: "Les droites " + M("(AC)") + " et " + M("(BD)") + " se coupent en " + M("O") + ". On a " + M("OA = " + ao) + " cm, " + M("OC = " + ao * k) + " cm, " + M("OB = " + (ao + 1)) + " cm, " + M("OD = " + (ao + 1) * k) + " cm et " + M("AB = " + ab) + " cm.",
parts: [{ label: "Montre que " + M("(AB) \\parallel (CD)") + ".", pts: 2 }, { label: "Calcule " + M("CD") + ".", pts: 1 }, { label: "Par combien l'aire du triangle " + M("OAB") + " est-elle multipliée pour obtenir celle de " + M("OCD") + " ?", pts: 1 }],
sol: ul([M("\\frac{OC}{OA} = \\frac{OD}{OB} = " + k) + " et les points sont alignés dans le même ordre : réciproque de Thalès.", M("CD = " + ab + " \\cdot " + k + " = " + ab * k) + " cm.", "Par " + M(k + "^2 = " + k * k) + " (agrandissement de rapport " + k + ")."]) }); },


() => { const T = typeof TH11 !== "undefined" ? TH11 : null; const nm = pk([["A", "E", "B", "F", "C"], ["S", "M", "R", "N", "T"], ["I", "J", "L", "K", "N"]]);
const [zv, k, xz, xw] = pk([[20, 0.6, 15, 6], [18, 0.5, 12, 7], [25, 0.4, 10, 6], [16, 0.75, 12, 9], [24, 0.75, 16, 6]]), yw = zv * k, xy = r6(xz * k), xv = r6(xw / k), S = (r) => r.split("").map((x) => nm["XYZWV".indexOf(x)]).join("");
return X({ id: "thales", lv: 2, titre: "Deux longueurs",
q: "Sur la figure, " + M(nm[1] + " \\in [" + S("XZ") + "]") + ", " + M(nm[3] + " \\in [" + S("XV") + "]") + " et les droites " + M("(" + S("YW") + ")") + " et " + M("(" + S("ZV") + ")") + " sont parallèles. Données : " + M(S("XZ") + " = " + N(xz)) + " cm, " + M(S("ZV") + " = " + N(zv)) + " cm, " + M(S("YW") + " = " + N(yw)) + " cm et " + M(S("XW") + " = " + N(xw)) + " cm." + (T ? T.thf(nm, k, false, { XZ: N(xz).replace("{,}", ","), ZV: N(zv).replace("{,}", ","), YW: N(yw).replace("{,}", ","), XW: N(xw).replace("{,}", ",") }) : ""),
parts: [{ label: "Écris l'égalité de rapports de Thalès correspondant à la situation.", pts: 1 }, { label: "Calcule " + M(S("XY")) + ".", pts: 2 }, { label: "Calcule " + M(S("XV")) + ".", pts: 2 }],
sol: ul([M("\\frac{" + S("XY") + "}{" + S("XZ") + "} = \\frac{" + S("XW") + "}{" + S("XV") + "} = \\frac{" + S("YW") + "}{" + S("ZV") + "}") + " (petit triangle " + M(S("XYW")) + " en haut).",
M(S("XY") + " = " + N(xz) + " \\cdot \\frac{" + N(yw) + "}{" + N(zv) + "} = " + N(xy)) + " cm.", M(S("XV") + " = " + N(xw) + " \\cdot \\frac{" + N(zv) + "}{" + N(yw) + "} = " + N(xv)) + " cm."]),
vals: [xy, xv] }); },
() => { const T = typeof TH11 !== "undefined" ? TH11 : null; const nm = pk([["O", "B", "J", "C", "G"], ["A", "D", "B", "E", "C"], ["P", "U", "V", "R", "S"]]);
const [xy, xz, xw] = pk([[4, 6, 4.5], [3, 4.5, 4], [2, 5, 3], [4, 10, 3.6], [2.5, 4, 3]]), k = xz / xy, xv = r6(xw * k), yw = pk([3, 2.4, 2, 3.2]), zv = r6(yw * k), S = (r) => r.split("").map((x) => nm["XYZWV".indexOf(x)]).join("");
return X({ id: "thales", lv: 3, titre: "Le papillon",
q: "Les droites " + M("(" + S("YZ") + ")") + " et " + M("(" + S("WV") + ")") + " se coupent en " + M(nm[0]) + ", et " + M("(" + S("YW") + ") \\parallel (" + S("ZV") + ")") + ". Données : " + M(S("XY") + " = " + N(xy)) + " cm, " + M(S("XZ") + " = " + N(xz)) + " cm, " + M(S("XW") + " = " + N(xw)) + " cm et " + M(S("YW") + " = " + N(yw)) + " cm." + (T ? T.thf(nm, xy / xz, true, { XY: N(xy).replace("{,}", ","), XZ: N(xz).replace("{,}", ","), XW: N(xw).replace("{,}", ","), YW: N(yw).replace("{,}", ",") }) : ""),
parts: [{ label: "Calcule " + M(S("XV")) + ".", pts: 2 }, { label: "Calcule " + M(S("ZV")) + ".", pts: 2 }, { label: "Calcule la longueur totale " + M(S("WV")) + ".", pts: 1 }],
sol: ul([M(S("XV") + " = " + N(xw) + " \\cdot \\frac{" + N(xz) + "}{" + N(xy) + "} = " + N(xv)) + " cm (Thalès, papillon).", M(S("ZV") + " = " + N(yw) + " \\cdot \\frac{" + N(xz) + "}{" + N(xy) + "} = " + N(zv)) + " cm.",
M(nm[0]) + " est entre " + M(nm[3]) + " et " + M(nm[4]) + " : " + M(S("WV") + " = " + N(xw) + " + " + N(xv) + " = " + N(r6(xw + xv))) + " cm."]),
vals: [xv, zv, r6(xw + xv)] }); },
];
const RAISONT = [
() => { const w = who();
return X({ id: "thales", lv: 1, titre: "Trouve l'erreur", q: "Avec " + M("(DE) \\parallel (BC)") + ", " + M("AD = 4") + ", " + M("DB = 6") + " et " + M("DE = 3") + ", " + w + " écrit : « " + M("\\frac{AD}{DB} = \\frac{DE}{BC}") + ", donc " + M("BC = 4{,}5") + " ».",
parts: [{ label: "Quelle est l'erreur ?", pts: 1 }, { label: "Calcule " + M("BC") + " correctement.", pts: 1 }],
sol: ul(["Le rapport doit comparer les côtés des deux triangles " + M("ADE") + " et " + M("ABC") + " : " + M("\\frac{AD}{AB}") + ", pas " + M("\\frac{AD}{DB}") + ".", M("AB = 10") + ", " + M("BC = 3 \\cdot \\frac{10}{4} = 7{,}5") + "."]) }); },
() => X({ id: "thalesrec", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Si AD = 2, AB = 5, AE = 3 et AC = 7, alors (DE) ∥ (BC). »", pts: 1 }, { label: "« Thalès permet de calculer des longueurs ; sa réciproque sert à prouver un parallélisme. »", pts: 1 }],
sol: ul(["<b>Faux</b> : " + M("\\frac{2}{5} = 0{,}4") + " et " + M("\\frac{3}{7} \\approx 0{,}43") + " ; rapports différents.", "<b>Vrai</b>."]) }),
];





const SYS = (a, b) => M("\\begin{cases} " + a + " \\\\ " + b + " \\end{cases}");
const pT2 = (v) => (v < 0 ? "(" + v + ")" : String(v));
const sg = (v, t) => (v < 0 ? " - " : " + ") + (Math.abs(v) === 1 ? "" : Math.abs(v)) + t;
const EXSY = [
() => { let x, y, a, b, c, e; do { x = pk([-3, -2, 1, 2, 3, 4]); y = pk([-2, -1, 1, 2, 3]); a = pk([1, 2, 3]); b = pk([2, 3, 4, -2]); c = pk([2, 3, 4, 5]); e = pk([-1, -2, -3, -4]); } while (a * e - b * c === 0 || x === y);
const r1 = a * x + b * y, r2 = c * x + e * y, E1 = (a === 1 ? "" : a) + "x" + sg(b, "y") + " = " + r1, E2 = c + "x" + sg(e, "y") + " = " + r2;
return X({ id: "sys2", lv: 2, titre: "Deux méthodes",
q: "On considère le système " + SYS(E1, E2) + ".",
parts: [{ label: "Résous-le par substitution.", pts: 2 }, { label: "Résous-le par combinaison linéaire (élimination).", pts: 2 }, { label: "Vérifie ta solution dans les deux équations.", pts: 1 }],
sol: ul([(a === 1 ? "On isole " + M("x = " + r1 + sg(-b, "y")) + " dans la 1re et on remplace dans la 2e." : "On isole une inconnue dans une équation et on remplace dans l'autre.") + " Solution " + M("(" + x + " \\,;\\, " + y + ")") + ".",
"On multiplie la 1re par " + M(c) + " et la 2e par " + M(a) + ", puis on soustrait : " + M((b * c - e * a) + "y = " + (r1 * c - r2 * a)) + ", " + M("y = " + y) + ", puis " + M("x = " + x) + ".",
M(a + " \\cdot " + pT2(x) + (b < 0 ? " - " : " + ") + Math.abs(b) + " \\cdot " + pT2(y) + " = " + r1) + " et " + M(c + " \\cdot " + pT2(x) + (e < 0 ? " - " : " + ") + Math.abs(e) + " \\cdot " + pT2(y) + " = " + r2) + " : les deux égalités sont vraies."]), vals: [x, y] }); },
() => { const a = pk([2, 3, 4]), b = pk([-5, 5, -3, 3]), r = pk([1, 2, 7, -4]), k = pk([2, 3, 4]), d = pk([1, 2, -1, 3]);
return X({ id: "sys2", lv: 3, titre: "Combien de solutions ?",
q: "On considère les deux systèmes " + SYS(a + "x" + sg(b, "y") + " = " + r, k * a + "x" + sg(k * b, "y") + " = " + (k * r + d)) + " et " + SYS(a + "x" + sg(b, "y") + " = " + r, k * a + "x" + sg(k * b, "y") + " = " + k * r) + ".",
parts: [{ label: "Résous le premier système. Que se passe-t-il ?", pts: 2 }, { label: "Résous le second système. Que se passe-t-il ?", pts: 2 }, { label: "Quelle est la représentation graphique de chacun ?", pts: 1 }],
sol: ul(["La 2e équation est la 1re multipliée par " + M(k) + " à gauche, pas à droite : on arrive à " + M("0 = " + d) + ", impossible. Aucune solution.", "La 2e est exactement la 1re multipliée par " + M(k) + " : on arrive à " + M("0 = 0") + ". Une infinité de solutions (tous les couples de la droite " + M(a + "x" + sg(b, "y") + " = " + r) + ").", "Premier : deux droites parallèles (distinctes). Second : deux droites confondues."]) }); },
() => { const [v1, v2] = pk([[2, 5], [1, 2], [5, 10]]), n1 = R.int(30, 90), n2 = R.int(20, 70), n = n1 + n2, s = v1 * n1 + v2 * n2;
return X({ id: "sysprob", lv: 2, titre: "La tirelire",
q: "Dans ma tirelire, il y a " + M(n) + " pièces, toutes de " + v1 + " fr. ou de " + v2 + " fr. En tout, cela fait " + M(s) + " fr.",
parts: [{ label: "Définis clairement les inconnues " + M("x") + " et " + M("y") + ".", pts: 1 }, { label: "Pose un système de deux équations.", pts: 2 }, { label: "Résous-le avec la méthode de ton choix.", pts: 2 }, { label: "Réponds au problème par une phrase.", pts: 1 }],
sol: ul([M("x") + " = nombre de pièces de " + v1 + " fr., " + M("y") + " = nombre de pièces de " + v2 + " fr.", SYS("x + y = " + n, (v1 === 1 ? "" : v1) + "x + " + v2 + "y = " + s), M("x = " + n + " - y") + " : " + M(v1 * n + " + " + (v2 - v1) + "y = " + s) + ", " + M("y = " + n2) + ", " + M("x = " + n1) + ".", "J'ai " + n1 + " pièces de " + v1 + " fr. et " + n2 + " pièces de " + v2 + " fr."]), vals: [n1, n2] }); },
() => { const pa = pk([2.5, 3, 3.5]), pb = pa - pk([0.5, 1]), a = R.int(8, 12), b = R.int(4, 7), t1 = r6(a * pa + b * pb), d = r6((a - b) * (pa - pb)), w = who();
return X({ id: "sysprob", lv: 3, titre: "La commande inversée",
q: w + " commande " + a + " pains au chocolat et " + b + " croissants, et paie " + Q(t1, "fr.") + " Puis " + w + " se ravise et demande l'inverse : " + b + " pains au chocolat et " + a + " croissants. Le boulanger rend " + Q(d, "fr."),
parts: [{ label: "Définis les inconnues et pose un système.", pts: 2 }, { label: "Résous-le.", pts: 2 }, { label: "Réponds par une phrase, puis vérifie avec la monnaie rendue.", pts: 1 }],
sol: ul([M("x") + " = prix d'un pain au chocolat, " + M("y") + " = prix d'un croissant : " + SYS(a + "x + " + b + "y = " + N(t1), b + "x + " + a + "y = " + N(r6(t1 - d))), "En additionnant : " + M("x + y = " + N(r6(pa + pb))) + " ; en soustrayant : " + M("x - y = " + N(r6(pa - pb))) + " ; donc " + M("x = " + N(pa)) + ", " + M("y = " + N(pb)) + ".", "Un pain au chocolat coûte " + N(pa).replace("{,}", ",") + " fr. et un croissant " + N(pb).replace("{,}", ",") + " fr. ; " + M((a - b) + " \\cdot " + N(r6(pa - pb)) + " = " + N(d)) + " fr. rendus."]), vals: [pa, pb] }); },
];
const RAISONS2 = [
() => { const x = pk([2, 3, 4]), y = pk([-1, 1, 2]), b = pk([2, 3]), r1 = x - b * y, c = pk([2, 3]), e = pk([1, 2, 4]), r2 = c * x + e * y, w = who(), fy = (r2 - c * r1) / (e - c * b) ;
if (e === c * b || e + c * b === 0) return X({ id: "sys2", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.", parts: [{ label: "« Un système de deux équations a toujours une seule solution. »", pts: 1 }, { label: "« Si le couple vérifie la 1re équation, il est solution du système. »", pts: 1 }], sol: ul(["<b>Faux</b> : il peut n'en avoir aucune (droites parallèles) ou une infinité (droites confondues).", "<b>Faux</b> : il doit vérifier les DEUX équations."]) });
return X({ id: "sys2", lv: 2, titre: "Trouve l'erreur",
q: "Pour résoudre " + SYS("x" + sg(-b, "y") + " = " + r1, c + "x" + sg(e, "y") + " = " + r2) + ", " + w + " écrit : « " + M("x = " + r1 + sg(-b, "y")) + " ». Puis " + w + " remplace dans la 2e équation et trouve " + M("y \\approx " + N(Math.round(fy * 100) / 100)) + ".",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Résous correctement le système.", pts: 2 }],
sol: ul([w + " a isolé " + M("x") + " sans changer le signe : " + M("x" + sg(-b, "y") + " = " + r1) + " donne " + M("x = " + r1 + sg(b, "y")) + ".", M(c + "(" + r1 + sg(b, "y") + ")" + sg(e, "y") + " = " + r2) + ", " + M("y = " + y) + ", " + M("x = " + x) + "."]) }); },
() => X({ id: "sysprob", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Un système de deux équations a toujours une seule solution. »", pts: 1 }, { label: "« Si un couple vérifie la 1re équation, il est solution du système. »", pts: 1 }, { label: "« Deux droites parallèles distinctes correspondent à un système sans solution. »", pts: 1 }],
sol: ul(["<b>Faux</b> : aucune (droites parallèles) ou une infinité (droites confondues) sont possibles.", "<b>Faux</b> : il doit vérifier les DEUX équations.", "<b>Vrai</b> : les droites n'ont aucun point commun."]) }),
];
RICH.sys11 = { ids: ["sys2", "sysprob"], label: "Systèmes d'équations", ex: EXSY, raison: RAISONS2, minutes: 45, grades: [11] };






const fFr = (v) => { for (let d = 1; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-7) return F(Math.round(v * d), d); return N(v); };
const fSg = (v) => (v < 0 ? " - " + fFr(-v) : " + " + fFr(v));
const fL = (a, b) => (a === 0 ? fFr(b) : (a === 1 ? "" : a === -1 ? "-" : fFr(a)) + "x" + (b ? fSg(b) : ""));
const EXF = [
() => { const a1 = pk([-4, -3, 5]), a2 = pk([3, 2, -2]), b2 = pk([7, -5, 4]), c = pk([5, -11, 3]), [p, q] = pk([[3, 4], [-2, 3], [2, 5]]), [r, s] = pk([[-1, 2], [4, 5], [1, 3]]), k = pk([2, 3]);
const rows = [[fL(a1, 0), "linéaire", a1, 0], [fL(a2, b2), "affine", a2, b2], [fFr(c), "constante", 0, c], [fL(p / q, r / s), "affine", p / q, r / s]];
return X({ id: "affine", lv: 2, titre: "Le tableau des fonctions",
q: "Pour chaque fonction, donne son type, son coefficient (pente), son ordonnée à l'origine et l'image de " + M(k) + ".",
parts: rows.map((x) => ({ label: M("f : x \\mapsto " + x[0]), pts: 2 })),
sol: ul(rows.map((x) => x[1] + " ; pente " + M(fFr(x[2])) + " ; ordonnée à l'origine " + M(fFr(x[3])) + " ; image de " + M(k) + " : " + M(fFr(x[2] * k + x[3])) + ".")) }); },
() => { const [x0, y0] = pk([[5, 7], [3, 11], [4, 9]]), d = pk([7, 3, 9].filter((t) => t !== x0)), [h, b] = pk([[30, 20], [50, 50], [20, 25], [40, 25]]), co = r6((1 + h / 100) * (1 - b / 100)), y1 = r6(y0 * 0.3);
return X({ id: "tabval", lv: 2, titre: "Fonctions linéaires",
q: "On donne le tableau de valeurs d'une fonction linéaire " + M("f") + " : " + M("\\begin{array}{c|c|c|c} x & " + x0 + " & -\\frac{2}{" + d + "} & \\ldots \\\\ \\hline f(x) & " + y0 + " & \\ldots & " + N(y1) + " \\end{array}"),
parts: [{ label: "Détermine l'expression de " + M("f(x)") + ".", pts: 1 }, { label: "Complète le tableau.", pts: 2 }, { label: "On désigne par " + M("x") + " le prix initial d'un objet. Détermine la fonction linéaire " + M("k(x)") + " qui correspond à une hausse de " + h + " % suivie immédiatement d'une baisse de " + b + " %.", pts: 2 }],
sol: ul([M("f(x) = " + F(y0, x0) + "x") + ".", M("f\\left(-\\frac{2}{" + d + "}\\right) = " + F(-2 * y0, x0 * d)) + " ; " + M("x = " + N(y1) + " \\cdot " + F(x0, y0) + " = " + N(r6(0.3 * x0))) + ".", M("k(x) = " + N(1 + h / 100) + " \\cdot " + N(1 - b / 100) + "x = " + N(co) + "x") + (co < 1 ? " : le prix baisse au total." : co > 1 ? " : le prix augmente au total." : ".")]) }); },
() => { const pr = pk([4.4, 5.2, 3.8]), B = pk([12, 15, 9]), fr = pk(["poires", "pommes", "abricots"]);
return X({ id: "tabval", lv: 2, titre: "Expressions de fonctions",
q: "Dans chaque cas, détermine l'expression de la fonction.",
parts: [{ label: M("f(x)") + " désigne le périmètre (en cm) d'un cercle de rayon " + M("x") + " cm.", pts: 1 }, { label: M("g(x)") + " désigne le volume (en cm³) d'une boule de rayon " + M("x") + " cm.", pts: 1 }, { label: M("h(x)") + " désigne le prix (en CHF) de " + M("x") + " kg de " + fr + " vendues à " + Q(pr, "CHF") + " le kg.", pts: 1 }, { label: M("k(x)") + " désigne le volume (en cm³) d'une pyramide de hauteur " + M("x") + " cm dont la base a une aire de " + Q(B, "cm^2") + ".", pts: 1 }],
sol: ul([M("f(x) = 2\\pi x") + " (linéaire).", M("g(x) = \\frac{4}{3}\\pi x^3") + " (puissance 3).", M("h(x) = " + N(pr) + "x") + " (linéaire).", M("k(x) = \\frac{" + B + "x}{3} = " + B / 3 + "x") + " (linéaire)."]) }); },
() => { let a, b, x1; do { a = pk([-2, 3, -3, 2]); b = pk([7, 5, -4, 6]); x1 = pk([-4, -3, 2]); } while (Math.abs(a * x1 + b) < 2); let g1, g2, xa, xb; do { xa = pk([-1, -2]); xb = pk([1, 4, 3]); g1 = pk([7, 5, -2]); g2 = pk([8, 5, 2, -1]); } while (g1 === g2);
const ga = (g2 - g1) / (xb - xa), gb = g1 - ga * xa;
return X({ id: "affine", lv: 3, titre: "Deux images",
q: "On considère deux fonctions affines " + M("f") + " et " + M("g") + ".",
parts: [{ label: M("f(0) = " + b) + " et " + M("f(" + x1 + ") = " + (a * x1 + b)) + ". Détermine l'expression de " + M("f(x)") + ".", pts: 1 }, { label: M("g(" + xa + ") = " + g1) + " et " + M("g(" + xb + ") = " + g2) + ". Détermine l'expression de " + M("g(x)") + ".", pts: 2 }, { label: "Vérifie ton expression de " + M("g") + " avec les deux images données.", pts: 1 }],
sol: ul([M("b = " + b) + ", " + M("a = \\frac{" + (a * x1 + b) + " - " + (b < 0 ? "(" + b + ")" : b) + "}{" + x1 + "} = " + a) + " : " + M("f(x) = " + fL(a, b)) + ".", M("a = \\frac{" + g2 + " - " + (g1 < 0 ? "(" + g1 + ")" : g1) + "}{" + xb + " - (" + xa + ")} = " + fFr(ga)) + ", " + M("b = " + fFr(gb)) + " : " + M("g(x) = " + fL(ga, gb)) + ".", M("g(" + xa + ") = " + fFr(ga * xa + gb)) + " et " + M("g(" + xb + ") = " + fFr(ga * xb + gb)) + "."]) }); },
() => { const [b, c] = pk([[-2, 1], [-4, 4], [-2, -3], [2, -3], [-4, 3]]), f = (x) => x * x + b * x + c, h = -b / 2, xs = [h - 3, h - 2, h - 1, h, h + 1, h + 2, h + 3], z = xs.filter((x) => f(x) === 0);
return X({ id: "tabval", lv: 3, titre: "La parabole",
q: "On considère la fonction " + M("f : x \\mapsto x^2" + (b < 0 ? " - " + -b : " + " + b) + "x" + (c < 0 ? " - " + -c : " + " + c)) + ".",
parts: [{ label: "Quel est le type de cette fonction ?", pts: 1 }, { label: "Remplis un tableau de sept valeurs (de " + M("x = " + xs[0]) + " à " + M("x = " + xs[6]) + ") et de leurs images, puis construis sa représentation graphique.", pts: 3 }, { label: "Donne les coordonnées du point le plus bas de la courbe.", pts: 1 }, { label: z.length ? "Par lecture graphique, résous " + M("f(x) = 0") + "." : "Quelle image admet exactement une pré-image ?", pts: 1 }],
sol: ul(["Quadratique (degré 2).", xs.map((x) => M("f(" + x + ") = " + f(x))).join(" ; ") + " : courbe en U, symétrique autour de " + M("x = " + h) + ".", M("(" + h + " \\,;\\, " + f(h) + ")") + ".", z.length ? (z.length === 1 ? M("x = " + z[0]) + " (le sommet est sur l'axe)." : M("x = " + z[0]) + " ou " + M("x = " + z[1]) + ".") : M(f(h)) + " (ordonnée du sommet)."]) }); },
() => { const [a1, b1, a2, b2] = pk([[-1, 2, 1 / 2, -2], [-2, 3, 1 / 2, -1], [1, -1, -1 / 3, 3], [-1, 1, 1 / 2, -3]]), x = (b2 - b1) / (a1 - a2);
return X({ id: "fctlec", lv: 3, titre: "Résolution graphique",
q: "On donne les deux fonctions " + M("f : x \\mapsto " + fL(a1, b1)) + " et " + M("g : x \\mapsto " + fL(a2, b2)) + ".",
parts: [{ label: "Construis leurs représentations graphiques dans un même repère (indique laquelle est " + M("f") + ", laquelle est " + M("g") + ").", pts: 2 }, { label: "Par lecture graphique, donne une solution, la plus précise possible, de l'équation " + M(fL(a1, b1) + " = " + fL(a2, b2)) + ".", pts: 1 }, { label: "Vérifie ton résultat en résolvant l'équation de manière algébrique.", pts: 1 }],
sol: ul(["Deux droites : " + M("f") + " passe par " + M("(0 \\,;\\, " + b1 + ")") + " avec la pente " + M(fFr(a1)) + ", " + M("g") + " par " + M("(0 \\,;\\, " + b2 + ")") + " avec la pente " + M(fFr(a2)) + ".", "Elles se coupent vers " + M("x \\approx " + N(Math.round(x * 10) / 10)) + ".", M(fFr(r6(a1 - a2)) + "x = " + (b2 - b1)) + ", " + M("x = " + fFr(x)) + " (" + M("\\approx " + N(Math.round(x * 100) / 100)) + ")."]) }); },
() => { const [A, a, B, b, C] = pk([[600, 5, 300, 10, 20], [400, 4, 200, 9, 15], [500, 5, 200, 10, 20]]), n1 = (A - B) / (b - a), n2 = B / (C - b), n3 = A / (C - a);
return X({ id: "affine", lv: 3, titre: "Trois tarifs",
q: "Un éditeur vend des livres de trois façons : un abonnement annuel de " + Q(A, "CHF") + " plus " + Q(a, "CHF") + " par livre ; un abonnement de " + Q(B, "CHF") + " plus " + Q(b, "CHF") + " par livre ; pas d'abonnement mais " + Q(C, "CHF") + " par livre.",
parts: [{ label: "Écris le prix " + M("A(x)") + ", " + M("B(x)") + " et " + M("C(x)") + " de chaque formule pour " + M("x") + " livres.", pts: 1 }, { label: "Calcule pour quels nombres de livres deux formules coûtent le même prix.", pts: 2 }, { label: "Détermine la formule la plus avantageuse selon le nombre de livres prévu (méthode de ton choix).", pts: 2 }],
sol: ul([M("A(x) = " + A + " + " + a + "x") + ", " + M("B(x) = " + B + " + " + b + "x") + ", " + M("C(x) = " + C + "x") + ".", "B = C pour " + M("x = " + N(r6(n2))) + " ; A = B pour " + M("x = " + N(r6(n1))) + " ; A = C pour " + M("x = " + N(r6(n3))) + ".", "Jusqu'à " + M(N(Math.floor(n2))) + " livres environ : sans abonnement ; de " + M(N(Math.ceil(n2))) + " à " + M(N(n1)) + " : formule B ; au-delà de " + M(N(n1)) + " : formule A."]) }); },
() => { const H = pk([8, 9, 12]), [l, w] = pk([[5, 3], [6, 4], [4, 3]]);
return X({ id: "fctlec", lv: 3, titre: "Volumes égaux",
q: "Un solide est formé d'un parallélépipède rectangle (longueur " + Q(l, "cm") + ", largeur " + Q(w, "cm") + ", hauteur " + M("x") + ") surmonté d'une pyramide de même base. La hauteur totale du solide est " + Q(H, "cm") + ".",
parts: [{ label: "Exprime le volume " + M("V_1(x)") + " du parallélépipède et le volume " + M("V_2(x)") + " de la pyramide en fonction de " + M("x") + ".", pts: 2 }, { label: "Pour quelle valeur de " + M("x") + " les deux volumes sont-ils égaux ?", pts: 2 }],
sol: ul([M("V_1(x) = " + l * w + "x") + " ; " + M("V_2(x) = \\frac{" + l * w + "(" + H + " - x)}{3}") + ".", M(l * w + "x = \\frac{" + l * w + "(" + H + " - x)}{3} \\iff 3x = " + H + " - x \\iff x = " + N(H / 4)) + " cm."]) }); },
];
const RAISONF = [
() => X({ id: "tabval", lv: 1, titre: "Trouve l'erreur", q: "Pour " + M("f(x) = x^2 - 3x") + ", " + who() + " calcule " + M("f(-2) = -4 + 6 = 2") + ".",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Calcule " + M("f(-2)") + " correctement.", pts: 1 }],
sol: ul([M("(-2)^2 = 4") + ", pas " + M("-4") + " : il faut des parenthèses.", M("4 + 6 = 10") + "."]) }),
() => X({ id: "affine", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« f(x) = 3x est une fonction linéaire : son graphe passe par l'origine. »", pts: 1 }, { label: "« Le tableau x : 1, 2, 3 ; f(x) : 4, 6, 9 est celui d'une fonction affine. »", pts: 1 }, { label: "« f(x) = 2(x + 3) − 2x est une fonction affine. »", pts: 1 }],
sol: ul(["<b>Vrai</b> : " + M("f(0) = 0") + ".", "<b>Faux</b> : les accroissements (2, puis 3) ne sont pas constants.", "<b>Faux</b> : après réduction, " + M("f(x) = 6") + " : c'est une fonction constante."]) }),
() => { const p = pk([20, 10, 25]), w = who(); return X({ id: "tabval", lv: 2, titre: "Qui a raison ?", q: "Un prix augmente de " + p + " %, puis baisse de " + p + " %. " + w + " affirme : « On revient au prix de départ. »",
parts: [{ label: "Écris la fonction linéaire " + M("k(x)") + " qui donne le prix final en fonction du prix initial " + M("x") + ".", pts: 1 }, { label: w + " a-t-il raison ? Justifie.", pts: 1 }],
sol: ul([M("k(x) = " + N(1 + p / 100) + " \\cdot " + N(1 - p / 100) + "x = " + N(r6((1 + p / 100) * (1 - p / 100))) + "x") + ".", "Non : le coefficient est " + M(N(r6((1 + p / 100) * (1 - p / 100)))) + " < 1, le prix final est plus bas (la baisse porte sur un prix plus grand)."]) }); },
];







const kTs = (v) => { for (const d of [1, 2, 10]) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return N(v); for (let d = 3; d <= 12; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (v < 0 ? "-" : "") + "\\frac{" + Math.abs(Math.round(v * d)) + "}{" + d + "}"; return N(v); };
const pt = (n, p) => M(n + "(" + p.map(N).join(" \\,;\\, ") + ")");
const im = (k, p) => p.map((v) => r6(k * v));
const EXS = [
() => { const T = pk([[[2, 2], [4, -2], [-2, 4]], [[2, 4], [4, 0], [-2, 2]], [[-4, 2], [2, 4], [0, -2]], [[4, 2], [-2, 4], [2, -2]]]), k1 = pk([2, -2]), k2 = pk([-0.5, 0.5].filter((x) => x * k1 < 0 || R.rand() < 0.3));
const I1 = T.map((p) => im(k1, p)), I2 = T.map((p) => im(k2, p)), nm = ["A", "B", "C"];
return X({ id: "simil", lv: 2, titre: "Homothéties sur quadrillage", fig: FIG.plot([], [[0, 0, "O"]].concat(T.map((p, i) => [p[0], p[1], nm[i]])), { numbers: true, xr: [-9, 9], yr: [-9, 9], step: 2, maxH: 300, polys: [T] }),
q: "Le triangle " + M("ABC") + " a pour sommets " + T.map((p, i) => pt(nm[i], p)).join(", ") + " ; " + pt("O", [0, 0]) + " est l'origine.",
parts: [{ label: "Construis l'image " + M("A_1B_1C_1") + " de " + M("ABC") + " par " + M("H(O \\,;\\, " + kTs(k1) + ")") + " et donne les coordonnées de ses sommets.", pts: 2 }, { label: "Construis l'image " + M("A_2B_2C_2") + " de " + M("ABC") + " par " + M("H(O \\,;\\, " + kTs(k2) + ")") + " et donne les coordonnées de ses sommets.", pts: 2 },
{ label: "Par combien l'aire de " + M("ABC") + " est-elle multipliée dans chaque cas ?", pts: 1 }, { label: "Quelle homothétie envoie " + M("A_1B_1C_1") + " sur " + M("A_2B_2C_2") + " ? Donne son centre et son rapport.", pts: 1 }],
sol: ul([I1.map((p, i) => pt(nm[i] + "_1", p)).join(", ") + " (coordonnées × " + M(kTs(k1)) + ").", I2.map((p, i) => pt(nm[i] + "_2", p)).join(", ") + " (coordonnées × " + M(kTs(k2)) + ").", "× " + M(kTs(k1 * k1)) + " et × " + M(kTs(k2 * k2)) + " (aires × " + M("k^2") + ").", M("H(O \\,;\\, " + kTs(k2 / k1) + ")") + " : " + M(kTs(k2) + " \\div " + (k1 < 0 ? "(" + kTs(k1) + ")" : kTs(k1)) + " = " + kTs(k2 / k1)) + "."]) }); },
() => { const a = pk([2, 3, 4]), k = pk([1.5, 2, 2.5, 3]), c = r6(a * k), x = pk([2, 3, 4]);
const A = [0, 0], B = [a, 0], O = [a * 0.35, a * 0.8], C = [O[0] + k * (A[0] - O[0]), O[1] + k * (A[1] - O[1])], D = [O[0] + k * (B[0] - O[0]), O[1] + k * (B[1] - O[1])];
const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D).add(O).seg("A", "B", { w: 2.4 }).seg("C", "D", { w: 2.4 }).side("A", "B", a + " cm").side("C", "D", N(c) + " cm").seg(O, "C", { dash: true }).seg(O, "D", { dash: true }).seg("A", "D", { dash: true }).seg("B", "C", { dash: true });
return X({ id: "simil", lv: 3, titre: "Centres et rapports", fig: g.svg("segments parallèles", 300, 200),
q: "Sur la figure, les segments " + M("[AB]") + " et " + M("[CD]") + " sont parallèles ; " + M("AB = " + a) + " cm et " + M("CD = " + N(c)) + " cm.",
parts: [{ label: "On appelle " + M("O") + " le centre de l'homothétie qui envoie " + M("A") + " sur " + M("C") + " et " + M("B") + " sur " + M("D") + ". Où est " + M("O") + " ? Donne, en justifiant, le rapport de cette homothétie.", pts: 2 },
{ label: "On appelle " + M("I") + " le centre de l'homothétie qui envoie " + M("A") + " sur " + M("D") + " et " + M("B") + " sur " + M("C") + ". Où est " + M("I") + " ? Donne, en justifiant, son rapport.", pts: 2 },
{ label: "On mesure " + M("OA = " + x) + " cm. Calcule " + M("OC") + " et " + M("AC") + ".", pts: 2 }],
sol: ul([M("O") + " est l'intersection de " + M("(AC)") + " et " + M("(BD)") + ". " + M("C \\in [OA)") + " : rapport positif ; " + M("\\frac{CD}{AB} = \\frac{" + N(c) + "}{" + a + "} = " + N(k)) + " : " + M("k = " + N(k)) + ".", M("I") + " est l'intersection de " + M("(AD)") + " et " + M("(BC)") + ". " + M("D \\notin [IA)") + " (" + M("I") + " est entre " + M("A") + " et " + M("D") + ") : rapport négatif, " + M("k = -" + N(k)) + ".", M("OC = " + N(k) + " \\cdot " + x + " = " + N(k * x)) + " cm ; " + M("AC = OC - OA = " + N(r6(k * x - x))) + " cm."]) }); },
() => { const d = pk([4, 6]), L = d === 4 ? [[10, 1], [2, -1], [3, 1], [6, -1]] : [[15, 1], [3, -1], [4, 1], [9, -1]], ks = L.map(([D, sg]) => r6(sg * D / d));
return X({ id: "simil", lv: 1, titre: "Le signe et la taille du rapport",
q: "Une homothétie de centre " + M("O") + " envoie le point " + M("A") + " sur " + M("A'") + ", avec " + M("OA = " + d) + " cm. Dans chaque cas, donne le rapport " + M("k") + ", puis dis s'il est plus grand que 1, entre 0 et 1, entre −1 et 0 ou plus petit que −1.",
parts: L.map(([D, sg]) => ({ label: M("OA' = " + D) + " cm, " + M("A'") + (sg > 0 ? " sur la demi-droite " + M("[OA)") : " de l'autre côté de " + M("O")) + ".", pts: 1 })),
sol: ul(ks.map((k) => M("k = " + kTs(k)) + " : " + (k > 1 ? "plus grand que 1 (agrandissement)." : k > 0 ? "entre 0 et 1 (réduction)." : k > -1 ? "entre −1 et 0 (réduction, de l'autre côté de O)." : "plus petit que −1 (agrandissement, de l'autre côté de O)."))) }); },
() => { const A = pk([[1, 2], [2, 1], [-1, 2]]), B = [A[0] + 2, A[1]], C = [A[0], A[1] + pk([1, 2])], k = pk([-2, 2, 3, -3]), ax = pk(["Ox", "Oy"]);
const S = (p) => (ax === "Ox" ? [p[0], -p[1]] : [-p[0], p[1]]), T1 = [A, B, C].map((p) => im(k, p)), T2 = T1.map(S), ar = (2 * Math.abs(C[1] - A[1])) / 2, nm = ["A", "B", "C"];
return X({ id: "simil", lv: 3, titre: "Une similitude",
fig: FIG.plot([], [[0, 0, "O"]].concat([A, B, C].map((p, i) => [p[0], p[1], nm[i]])), { numbers: true, xr: [-Math.max(...T1.flat().map(Math.abs)) - 1, Math.max(...T1.flat().map(Math.abs)) + 1], yr: [-Math.max(...T1.flat().map(Math.abs)) - 1, Math.max(...T1.flat().map(Math.abs)) + 1], step: 2, maxH: 300, polys: [[A, B, C]] }),
q: "La similitude " + M("s") + " est formée de l'homothétie " + M("H(O \\,;\\, " + k + ")") + " (" + M("O") + " est l'origine), suivie de la symétrie d'axe " + M(ax) + ". On l'applique au triangle rectangle " + M("ABC") + " : " + [A, B, C].map((p, i) => pt(nm[i], p)).join(", ") + ".",
parts: [{ label: "Donne les coordonnées de " + M("A'") + ", " + M("B'") + ", " + M("C'") + ", images par l'homothétie.", pts: 2 }, { label: "Donne les coordonnées de " + M("A''") + ", " + M("B''") + ", " + M("C''") + ", images de " + M("A'B'C'") + " par la symétrie.", pts: 2 },
{ label: "Les triangles " + M("ABC") + " et " + M("A''B''C''") + " sont-ils semblables ? Si oui, avec quel rapport des longueurs ?", pts: 1 }, { label: "Calcule l'aire de " + M("ABC") + ", puis celle de " + M("A''B''C''") + ".", pts: 2 }],
sol: ul([T1.map((p, i) => pt(nm[i] + "'", p)).join(", ") + ".", T2.map((p, i) => pt(nm[i] + "''", p)).join(", ") + ".", "Oui : une similitude donne une figure semblable ; longueurs × " + M(Math.abs(k)) + ".", "Aire de " + M("ABC") + " : " + M("\\frac{2 \\cdot " + Math.abs(C[1] - A[1]) + "}{2} = " + ar) + " ; aire de " + M("A''B''C''") + " : " + M(ar + " \\cdot " + k * k + " = " + ar * k * k) + " (aires × " + M("k^2") + ")."]) }); },
() => { let ks; for (let t = 0; t < 60; t++) { ks = [pk([4, 2, 3]), pk([1.2, 1.5, 0.5]), pk([-3, -2]), pk([5, 2, -0.5])]; const p = r6(ks.reduce((a, b) => a * b, 1)); if (Math.abs(p) <= 200 && Number.isInteger(r6(p * 10))) break; }
const p = r6(ks.reduce((a, b) => a * b, 1)), sm = r6(ks.reduce((a, b) => a + b, 0)), L0 = pk([2, 3, 0.5]);
return X({ id: "simil", lv: 2, titre: "Quatre homothéties",
q: "On applique à une figure, à la suite, quatre homothéties de même centre " + M("O") + ", de rapports " + ks.slice(0, 3).map((x) => M(N(x))).join(" ; ") + " et " + M(N(ks[3])) + ".",
parts: [{ label: "Par quelle seule transformation peut-on remplacer ces quatre homothéties ? Précise.", pts: 2 }, { label: who() + " additionne les rapports et trouve " + M(N(sm)) + ". Explique son erreur.", pts: 1 }, { label: "Un segment de la figure mesure " + M(N(L0)) + " cm. Combien mesure son image finale ?", pts: 1 }, { label: "Par combien l'aire de la figure est-elle multipliée ?", pts: 1 }],
sol: ul([M("H(O \\,;\\, " + N(p) + ")") + " : les rapports se multiplient, " + M(ks.map((x) => (x < 0 ? "(" + N(x) + ")" : N(x))).join(" \\cdot ") + " = " + N(p)) + ".", "Chaque homothétie multiplie les distances au centre : les rapports se multiplient, ils ne s'additionnent pas.", M(N(Math.abs(p)) + " \\cdot " + N(L0) + " = " + N(r6(Math.abs(p) * L0))) + " cm (longueurs × " + M("|k|") + ").", "× " + M(N(r6(p * p))) + " (aires × " + M("k^2") + ")."]) }); },
() => { const [h, d, k] = pk([[3.6, 10, 50], [2.4, 8, 50], [3, 10, 60]]), Hh = r6(h * k), D = d * k;
return X({ id: "simil", lv: 3, titre: "Le projecteur",
q: "La lampe " + M("L") + " d'un projecteur éclaire une diapositive de " + Q(h, "cm") + " de haut placée à " + Q(d, "cm") + " de la lampe. L'écran est parallèle à la diapositive ; l'image projetée mesure " + Q(Hh / 100, "m") + " de haut.",
parts: [{ label: "Explique pourquoi on peut parler d'une homothétie. Quel est son centre ? Son rapport est-il positif ou négatif ?", pts: 1 }, { label: "Calcule le rapport de cette homothétie.", pts: 1 }, { label: "À quelle distance de la lampe se trouve l'écran (en m) ?", pts: 1 }, { label: "On recule l'écran de " + Q(1, "m") + ". Quelle est alors la hauteur de l'image (en m) ?", pts: 2 }],
sol: ul(["Les rayons partent tous de la lampe : centre " + M("L") + " ; l'image n'est pas renversée et elle est du même côté de " + M("L") + " : rapport positif.", M("k = \\frac{" + N(Hh) + "}{" + N(h) + "} = " + k) + ".", M(d + " \\cdot " + k + " = " + D) + " cm, soit " + M(N(D / 100)) + " m.", "Nouveau rapport " + M("\\frac{" + (D + 100) + "}{" + d + "} = " + N(r6((D + 100) / d))) + " : " + M(N(h) + " \\cdot " + N(r6((D + 100) / d)) + " = " + N(r6(h * (D + 100) / d))) + " cm ≈ " + M(N(Math.round(h * (D + 100) / d) / 100)) + " m."]) }); },
() => { const k = pk([2, 3]), V = pk([250, 330, 500]);
return X({ id: "simil", lv: 2, titre: "Le grand modèle de bouteille",
q: "Une publicité montre une bouteille géante, agrandissement de rapport " + M(k) + " d'une bouteille de " + Q(V, "mL") + ".",
parts: [{ label: "Par combien les longueurs sont-elles multipliées ? Les volumes ?", pts: 1 }, { label: "Quel serait le volume de la bouteille géante (en L) ?", pts: 2 }, { label: who() + " pense que la géante contient " + k + " fois plus. Explique son erreur.", pts: 1 }],
sol: ul(["Longueurs × " + M(k) + " ; volumes × " + M(k + "^3 = " + k ** 3) + ".", M(V + " \\cdot " + k ** 3 + " = " + V * k ** 3) + " mL = " + M(N(V * k ** 3 / 1000)) + " L.", "Les trois dimensions sont multipliées par " + k + " : le volume l'est par " + k ** 3 + "."]) }); },
];
const RAISONS = [
() => { const k = pk([-3, -2, -1.5]), L = pk([4, 6, 8]); return X({ id: "simil", lv: 1, titre: "Trouve l'erreur", q: "Par l'homothétie de rapport " + M(N(k)) + ", le segment " + M("[AB]") + " de " + Q(L, "cm") + " a pour image " + M("[A'B']") + ". " + who() + " écrit : « " + M("A'B' = " + N(k) + " \\cdot " + L + " = " + N(k * L)) + " cm ».",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Donne la bonne longueur.", pts: 1 }],
sol: ul(["Une longueur n'est jamais négative : on multiplie par " + M("|k| = " + N(-k)) + ". Le signe du rapport indique seulement que " + M("A'") + " est de l'autre côté du centre.", M(N(-k) + " \\cdot " + L + " = " + N(-k * L)) + " cm."]) }); },
() => X({ id: "simil", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Une homothétie de rapport −1 est une symétrie centrale. »", pts: 1 }, { label: "« Une homothétie conserve les longueurs. »", pts: 1 }, { label: "« L'image d'une droite par une homothétie est une droite parallèle. »", pts: 1 }, { label: "« Deux rectangles sont toujours semblables. »", pts: 1 }],
sol: ul(["<b>Vrai</b> : " + M("OA' = OA") + " et " + M("A'") + " de l'autre côté de " + M("O") + ".", "<b>Faux</b> : elle les multiplie par " + M("|k|") + " (sauf si " + M("k = 1") + " ou " + M("k = -1") + ").", "<b>Vrai</b> : une homothétie conserve les directions.", "<b>Faux</b> : 2 × 1 et 3 × 1 n'ont pas les mêmes proportions."]) }),
() => { const [a, b] = pk([[2, -3], [-2, 3], [3, -0.5], [-2, -2]]), w1 = who(); let w2 = who(); if (w2 === w1) w2 = "son voisin";
return X({ id: "simil", lv: 2, titre: "Qui a raison ?", q: "On applique l'homothétie " + M("H(O \\,;\\, " + N(a) + ")") + ", puis " + M("H(O \\,;\\, " + N(b) + ")") + ". " + w1 + " dit : « c'est l'homothétie de rapport " + M(N(a + b)) + " ». " + w2 + " dit : « c'est l'homothétie de rapport " + M(N(a * b)) + " ».",
parts: [{ label: "Qui a raison ? Justifie avec un point " + M("A") + " tel que " + M("OA = 2") + " cm.", pts: 2 }],
sol: ul([w2 + " : " + M("OA' = " + N(Math.abs(a)) + " \\cdot 2 = " + N(Math.abs(a) * 2)) + " cm, puis " + M("OA'' = " + N(Math.abs(b)) + " \\cdot " + N(Math.abs(a) * 2) + " = " + N(Math.abs(a * b) * 2)) + " cm ; " + (a * b > 0 ? M("A''") + " est du même côté que " + M("A") : M("A''") + " est de l'autre côté de " + M("O")) + " : rapport " + M(N(a * b)) + ". Les rapports se multiplient."]) }); },
];


const EXP = [
() => { const r = pk([3, 4, 5]), b = pk([2, 3]), v = pk([1, 2]), n = r + b + v;
return X({ id: "proba", lv: 1, titre: "Le sac de bonbons",
q: "Un sac contient " + r + " bonbons à la fraise, " + b + " à la menthe et " + v + " au citron. " + who() + " en prend un au hasard.",
parts: [{ label: "Quelle est la probabilité qu'il soit à la fraise ?", pts: 1 }, { label: "Quelle est la probabilité qu'il ne soit pas à la menthe ?", pts: 1 }, { label: "Combien de bonbons à la menthe faut-il ajouter pour que la menthe ait autant de chances que la fraise ?", pts: 1 }],
sol: ul([M(F(r, n)) + ".", M("1 - " + F(b, n) + " = " + F(n - b, n)) + ".", M(r - b) + " bonbon" + P1(r - b) + " (pour en avoir " + r + " de chaque)."]) }); },
() => { const [e, p, d] = pk([[3, 4, 2], [2, 5, 3], [4, 3, 2]]);
return X({ id: "denombr", lv: 1, titre: "Le menu de la cantine",
q: "La cantine propose " + e + " entrées, " + p + " plats et " + d + " desserts. Un menu comprend une entrée, un plat et un dessert.",
parts: [{ label: "Combien de menus différents existe-t-il ? (arbre)", pts: 2 }, { label: "Un élève choisit au hasard. Probabilité qu'il ait un menu donné ?", pts: 1 }],
sol: ul([M(e + " \\cdot " + p + " \\cdot " + d + " = " + e * p * d) + " menus.", M(F(1, e * p * d))]) }); },
() => { const s = pk([5, 6, 8, 9]), c = 6 - Math.abs(7 - s);
return X({ id: "proba", lv: 2, titre: "Le jeu de dés",
q: "On lance deux dés équilibrés et on additionne les points. On gagne si la somme vaut " + s + " ou 7.",
parts: [{ label: "Construis le tableau des 36 sommes.", pts: 1 }, { label: "Quelle est la probabilité d'obtenir " + s + " ? D'obtenir 7 ?", pts: 2 }, { label: "Quelle est la probabilité de gagner ?", pts: 1 }],
sol: ul(["Tableau 6 × 6 (sommes de 2 à 12).", M(F(c, 36)) + " et " + M(F(6, 36)) + ".", M(F(c + 6, 36)) + " (événements incompatibles : on additionne)."]) }); },
() => { const n = pk([6, 7, 8]);
return X({ id: "denombr", lv: 2, titre: "Le tournoi de ping-pong",
q: n + " amis organisent un tournoi : chacun joue une fois contre chacun des autres.",
parts: [{ label: "Combien de matchs chaque joueur joue-t-il ?", pts: 1 }, { label: "Combien de matchs y a-t-il en tout ? Explique pourquoi on divise par 2.", pts: 2 }, { label: "Ils veulent aussi un podium (or, argent, bronze). Combien de podiums possibles ?", pts: 1 }],
sol: ul([M(n - 1) + ".", M("\\frac{" + n + " \\cdot " + (n - 1) + "}{2} = " + n * (n - 1) / 2) + " : le match A–B est le même que B–A.", M(n + " \\cdot " + (n - 1) + " \\cdot " + (n - 2) + " = " + n * (n - 1) * (n - 2)) + "."]) }); },
() => { const r = pk([4, 5, 6]), v = pk([2, 3]), n = r + v;
return X({ id: "proba", lv: 3, titre: "Deux tirages sans remise",
q: "Une urne contient " + r + " boules rouges et " + v + " vertes. On tire une boule, on ne la remet pas, puis on en tire une deuxième.",
parts: [{ label: "Dessine l'arbre avec les probabilités sur chaque branche.", pts: 1 }, { label: "Probabilité de tirer deux boules rouges ?", pts: 1 }, { label: "Probabilité de tirer deux boules de couleurs différentes ?", pts: 2 }],
sol: ul(["1er tirage : " + M(F(r, n)) + " / " + M(F(v, n)) + " ; 2e tirage avec " + (n - 1) + " boules.", M(F(r, n) + " \\cdot " + F(r - 1, n - 1) + " = " + F(r * (r - 1), n * (n - 1))) + ".", M("2 \\cdot " + F(r, n) + " \\cdot " + F(v, n - 1) + " = " + F(2 * r * v, n * (n - 1))) + "."]) }); },
];
const RAISONP2 = [
() => X({ id: "proba", lv: 1, titre: "Trouve l'erreur", q: who() + " dit : « Avec deux dés, la somme peut valoir 2, 3, …, 12 : 11 résultats, donc la probabilité d'avoir 7 est " + M("\\frac{1}{11}") + " ».",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Donne la bonne probabilité.", pts: 1 }],
sol: ul(["Les 11 sommes ne sont pas équiprobables : il faut compter les 36 couples.", M("\\frac{6}{36} = \\frac{1}{6}") + "."]) }),
() => X({ id: "denombr", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Avec 3 chiffres différents parmi 1 à 5, on forme 5 · 4 · 3 = 60 codes. »", pts: 1 }, { label: "« Une probabilité peut valoir 1,2. »", pts: 1 }],
sol: ul(["<b>Vrai</b> : le nombre de choix diminue à chaque position.", "<b>Faux</b> : une probabilité est toujours entre 0 et 1."]) }),
];


const EXC = [
() => { const s = pk([12, 15, 18, 25]);
return X({ id: "carres", lv: 1, titre: "Le carrelage",
q: "Une terrasse carrée a une aire de " + Q(s * s, "m^2") + ". On la borde d'une bande de fleurs sur tout son tour.",
parts: [{ label: "Calcule la longueur du côté de la terrasse.", pts: 1 }, { label: "Calcule la longueur de la bande de fleurs (périmètre).", pts: 1 }, { label: "Une deuxième terrasse a une aire de " + Q(2 * s * s, "m^2") + ". Son côté est-il le double ? Calcule-le au cm près.", pts: 2 }],
sol: ul([M("\\sqrt{" + s * s + "} = " + s) + " m.", M("4 \\cdot " + s + " = " + 4 * s) + " m.", "Non : " + M("\\sqrt{" + 2 * s * s + "} = " + s + "\\sqrt{2} \\approx " + N(Math.round(s * Math.SQRT2 * 100) / 100)) + " m (côté × √2, aire × 2)."]) }); },
() => { const k = pk([7, 8, 9, 11]);
return X({ id: "carres", lv: 2, titre: "Encadrer sans calculatrice",
q: "Sans calculatrice, on veut situer " + M("\\sqrt{" + (k * k + k) + "}") + ".",
parts: [{ label: "Entre quels carrés parfaits consécutifs se trouve " + M(k * k + k) + " ?", pts: 1 }, { label: "Encadre " + M("\\sqrt{" + (k * k + k) + "}") + " entre deux entiers consécutifs.", pts: 1 }, { label: "Est-il plus proche de " + k + " ou de " + (k + 1) + " ? Justifie avec " + M(N(k + 0.5) + "^2") + ".", pts: 2 }],
sol: ul([M(k * k + " < " + (k * k + k) + " < " + (k + 1) * (k + 1)) + ".", M(k + " < \\sqrt{" + (k * k + k) + "} < " + (k + 1)) + ".", M(N(k + 0.5) + "^2 = " + N((k + 0.5) ** 2)) + " > " + M(k * k + k) + " : il est plus proche de " + k + "."]) }); },
() => { const e = pk([3, 4, 5]);
return X({ id: "puiss", lv: 2, titre: "La feuille pliée",
q: "On plie une feuille en deux, puis encore en deux, et ainsi de suite. Une feuille mesure " + Q(0.1, "mm") + " d'épaisseur.",
parts: [{ label: "Combien de couches y a-t-il après " + e + " pliages ? Écris-le comme une puissance.", pts: 1 }, { label: "Quelle est alors l'épaisseur (en mm) ?", pts: 1 }, { label: "Après combien de pliages dépasse-t-on 1 cm ?", pts: 2 }],
sol: ul([M("2^" + e + " = " + 2 ** e) + " couches.", M(2 ** e + " \\cdot 0{,}1 = " + N(2 ** e * 0.1)) + " mm.", "Il faut " + M("2^n \\cdot 0{,}1 > 10") + ", soit " + M("2^n > 100") + " : " + M("2^7 = 128") + ", donc 7 pliages."]) }); },
() => X({ id: "rac", lv: 3, titre: "Valeurs exactes",
q: "Un carré a un côté de " + Q(6, "cm") + ".",
parts: [{ label: "Calcule la valeur exacte de sa diagonale, sous la forme " + M("a\\sqrt{b}") + ".", pts: 2 }, { label: "Un carré a une aire de " + Q(72, "cm^2") + ". Écris son côté sous la forme " + M("a\\sqrt{b}") + ".", pts: 1 }, { label: "Compare les deux résultats. Que remarques-tu ?", pts: 1 }],
sol: ul([M("\\sqrt{36 + 36} = \\sqrt{72} = 6\\sqrt{2}") + " cm.", M("\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}") + " cm.", "Égaux : le carré construit sur la diagonale a une aire double (72 = 2 · 36)."]) }),


() => { const k = pk([4, 5, 6, 7, 8]);
return X({ id: "carres", lv: 2, titre: "L'aquarium cubique",
q: "Un aquarium cubique a une contenance de " + Q(k ** 3, "dm^3") + ".",
parts: [{ label: "Calcule la longueur d'une arête (en dm).", pts: 1 }, { label: "Calcule l'aire d'une face, puis l'aire totale des vitres si l'aquarium n'a pas de couvercle (en dm²).", pts: 2 }, { label: "Combien de litres contient-il ? Et combien de litres contiendrait un aquarium d'arête double ?", pts: 1 }],
sol: ul([M("\\sqrt[3]{" + k ** 3 + "} = " + k) + " dm.", "Une face : " + M(k + "^2 = " + k * k) + " dm² ; sans couvercle, 5 faces : " + M("5 \\cdot " + k * k + " = " + 5 * k * k) + " dm².", M(N(k ** 3)) + " L (1 dm³ = 1 L) ; arête double : volume × 8, soit " + M(N(8 * k ** 3)) + " L."]) }); },
() => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), m = pk([2, 3, 4]), n = pk([2, 3]), v1 = c * m, v2 = -(n ** 3) + Math.sqrt(49), e = pk([2, 3]);
return X({ id: "rac", lv: 3, titre: "Calculs enchaînés",
q: "Calcule sans calculatrice, en détaillant les étapes.",
parts: [{ label: M("\\sqrt{" + a + "^2 + " + b + "^2} \\cdot \\sqrt[3]{" + m ** 3 + "}"), pts: 1 }, { label: M("\\sqrt[3]{-" + n ** 3 + "} + \\sqrt{0{,}49} \\cdot 10"), pts: 1 }, { label: M("(-2)^" + (e * 2 + 1) + " + \\sqrt{" + (e * 6) ** 2 + "} \\div " + e), pts: 1 }, { label: M("\\left(\\sqrt{5}\\right)^2 + \\sqrt[3]{" + 1000 + "} - 2^4"), pts: 1 }],
sol: ul([M("\\sqrt{" + c * c + "} \\cdot " + m + " = " + c + " \\cdot " + m + " = " + v1) + ".", M("-" + n + " + 0{,}7 \\cdot 10 = -" + n + " + 7 = " + (7 - n)) + ".", M((-(2 ** (e * 2 + 1))) + " + " + e * 6 + " \\div " + e + " = " + (-(2 ** (e * 2 + 1))) + " + 6 = " + (-(2 ** (e * 2 + 1)) + 6)) + " (division avant addition).", M("5 + 10 - 16 = -1") + "."]) }); },
() => { const L = pk([2, 3, 4, 5]), c = 10 * L;
return X({ id: "carres", lv: 3, titre: "Le cube de sucres",
q: "Avec des morceaux de sucre cubiques de " + Q(1, "cm") + " d'arête, on construit un grand cube plein.",
parts: [{ label: "Le grand cube contient " + M(N(c ** 3)) + " morceaux. Combien de morceaux y a-t-il sur une arête ?", pts: 1 }, { label: "Combien de morceaux sont visibles sur une seule face ?", pts: 1 }, { label: "On ajoute une couche pour obtenir un cube d'arête " + (c + 1) + ". Combien de morceaux faut-il ajouter ?", pts: 2 }],
sol: ul([M("\\sqrt[3]{" + N(c ** 3) + "} = " + c) + " (car " + M(c + "^3 = " + N(c ** 3)) + ").", M(c + "^2 = " + N(c * c)) + ".", M((c + 1) + "^3 - " + c + "^3 = " + N((c + 1) ** 3) + " - " + N(c ** 3) + " = " + N((c + 1) ** 3 - c ** 3)) + "."]) }); },
() => { const e = pk([3, 4, 5, 6]), x = pk([2, 3, 4]);
return X({ id: "puiss", lv: 3, titre: "Puissances et racines mêlées",
q: "Simplifie, puis calcule.",
parts: [{ label: M("\\frac{" + x + "^{" + (e + 2) + "}}{" + x + "^{" + e + "}}"), pts: 1 }, { label: M("\\sqrt{" + x + "^{" + 2 * e + "}}") + " (écris-le comme une puissance de " + x + ")", pts: 1 }, { label: M("\\sqrt[3]{" + x + "^6} + \\sqrt{" + x + "^4}"), pts: 1 }, { label: M("10^3 \\cdot \\sqrt{0{,}01}"), pts: 1 }],
sol: ul([M(x + "^2 = " + x * x) + ".", M(x + "^{" + e + "} = " + N(x ** e)) + " (car " + M("(" + x + "^{" + e + "})^2 = " + x + "^{" + 2 * e + "}") + ").", M(x + "^2 + " + x + "^2 = " + 2 * x * x) + ".", M("1000 \\cdot 0{,}1 = 100") + "."]) }); },
];
const RAISONC = [
() => X({ id: "carres", lv: 1, titre: "Trouve l'erreur", q: who() + " écrit : « " + M("\\sqrt{16 + 9} = \\sqrt{16} + \\sqrt{9} = 7") + " ».",
parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Calcule correctement.", pts: 1 }],
sol: ul(["La racine d'une somme n'est pas la somme des racines.", M("\\sqrt{25} = 5") + "."]) }),
() => X({ id: "puiss", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« " + M("(-3)^2 = -9") + " »", pts: 1 }, { label: "« " + M("2^3 \\cdot 2^4 = 2^7") + " »", pts: 1 }, { label: "« " + M("0{,}2^2 = 0{,}4") + " »", pts: 1 }],
sol: ul(["<b>Faux</b> : " + M("(-3) \\cdot (-3) = 9") + ".", "<b>Vrai</b> : on additionne les exposants.", "<b>Faux</b> : " + M("0{,}2 \\cdot 0{,}2 = 0{,}04") + "."]) }),
() => X({ id: "carres", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« " + M("\\sqrt[3]{-8} = -2") + " »", pts: 1 }, { label: "« " + M("\\sqrt[3]{8 + 27} = \\sqrt[3]{8} + \\sqrt[3]{27} = 5") + " »", pts: 1 }, { label: "« Le cube d'un nombre est toujours plus grand que ce nombre. »", pts: 1 }],
sol: ul(["<b>Vrai</b> : " + M("(-2)^3 = -8") + ".", "<b>Faux</b> : " + M("\\sqrt[3]{35}") + " n'est pas entier (" + M("3^3 = 27 < 35 < 64 = 4^3") + ") ; la racine d'une somme n'est pas la somme des racines.", "<b>Faux</b> : " + M("0{,}5^3 = 0{,}125 < 0{,}5") + " (et pour les négatifs, " + M("(-2)^3 = -8 < -2") + ")."]) }),
];
const EXV = [
() => { const P0 = pk([60, 80, 120]), p = pk([15, 20, 25]);
return X({ id: "pctvar", lv: 1, titre: "Les soldes",
q: "Un sweat coûte " + Q(P0, "CHF") + ". Pendant les soldes, son prix baisse de " + p + " %.",
parts: [{ label: "Calcule le montant de la réduction.", pts: 1 }, { label: "Calcule le prix soldé, puis le coefficient multiplicateur utilisé.", pts: 2 }],
sol: ul([M(N(P0) + " \\cdot " + N(p / 100) + " = " + N(P0 * p / 100)) + " CHF.", M(N(P0 * (1 - p / 100))) + " CHF ; coefficient " + M(N(1 - p / 100)) + "."]) }); },
() => { const a = pk([40, 50, 80]), b = a * pk([1.2, 1.25, 1.5]);
return X({ id: "pctvar", lv: 2, titre: "L'abonnement augmente",
q: "L'abonnement de bus passe de " + Q(a, "CHF") + " à " + Q(b, "CHF") + " par mois.",
parts: [{ label: "Calcule le coefficient multiplicateur.", pts: 1 }, { label: "De quel pourcentage a-t-il augmenté ?", pts: 1 }, { label: "L'an prochain, il baisse du même pourcentage. Revient-il à " + Q(a, "CHF") + " ? Calcule.", pts: 2 }],
sol: ul([M(N(b) + " : " + a + " = " + N(b / a)) + ".", M(N(r6((b / a - 1) * 100))) + " %.", "Non : " + M(N(b) + " \\cdot " + N(r6(2 - b / a)) + " = " + N(r6(b * (2 - b / a)))) + " CHF : la baisse porte sur un montant plus grand."]) }); },
() => { const r = pk([3, 4, 5]), P0 = pk([200, 400, 500]);
return X({ id: "pctvar", lv: 2, titre: "Retrouver le prix de départ",
q: "Après une hausse de " + (r * 5) + " %, un vélo coûte " + Q(P0 * (1 + r * 5 / 100), "CHF") + ".",
parts: [{ label: "Quel coefficient correspond à une hausse de " + r * 5 + " % ?", pts: 1 }, { label: "Calcule le prix avant la hausse.", pts: 2 }, { label: who() + " a calculé " + M(N(P0 * (1 + r * 5 / 100)) + " \\cdot " + N(1 - r * 5 / 100)) + ". Pourquoi est-ce faux ?", pts: 1 }],
sol: ul([M(N(1 + r * 5 / 100)) + ".", M(N(P0 * (1 + r * 5 / 100)) + " : " + N(1 + r * 5 / 100) + " = " + P0) + " CHF.", "Le pourcentage portait sur le prix de départ : il faut diviser par le coefficient, pas enlever " + r * 5 + " % du nouveau prix."]) }); },
() => { const t = pk([2, 3]), p = pk([4, 5, 10]);
return X({ id: "pctvar", lv: 3, titre: "Hausses successives",
q: "Une population augmente de " + p + " % par an pendant " + t + " ans. Elle compte " + Q(10000, "habitants") + " au départ.",
parts: [{ label: "Quel est le coefficient multiplicateur sur " + t + " ans ?", pts: 2 }, { label: "Combien d'habitants y a-t-il à la fin (à l'unité) ?", pts: 1 }, { label: "Le pourcentage total d'augmentation vaut-il " + p * t + " % ? Explique.", pts: 1 }],
sol: ul([M(N(1 + p / 100) + "^" + t + " = " + N(r6((1 + p / 100) ** t))) + ".", M(N(Math.round(10000 * (1 + p / 100) ** t))) + " habitants.", "Non : " + M(N(r6(((1 + p / 100) ** t - 1) * 100))) + " %, un peu plus, car chaque hausse porte sur une population déjà augmentée."]) }); },
];
const RAISONV = [
() => X({ id: "pctvar", lv: 1, titre: "Trouve l'erreur", q: who() + " dit : « une hausse de 50 % puis une baisse de 50 %, ça revient au prix de départ ».",
parts: [{ label: "Teste avec un prix de 100 CHF.", pts: 1 }, { label: "Quel est le coefficient global ?", pts: 1 }],
sol: ul(["100 → 150 → 75 CHF.", M("1{,}5 \\cdot 0{,}5 = 0{,}75") + " : baisse de 25 %."]) }),
() => X({ id: "pctvar", lv: 2, titre: "Vrai ou faux ? Justifie", q: "Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie.",
parts: [{ label: "« Baisser de 20 %, c'est multiplier par 0,8. »", pts: 1 }, { label: "« Augmenter de 100 %, c'est doubler. »", pts: 1 }],
sol: ul(["<b>Vrai</b> : 1 − 0,2 = 0,8.", "<b>Vrai</b> : coefficient 2."]) }),
];

RICH.pr10 = { ids: ["carres", "puiss", "rac"], label: "Puissances et racines (révision de 10e)", ex: EXC, raison: RAISONC, minutes: 45 };
RICH.pct10 = { ids: ["pctvar"], label: "Pourcentages (révision de 10e)", ex: EXV, raison: RAISONV, minutes: 45 };
RICH.ang11 = { ids: ["angles", "cercthales"], label: "Angles", ex: EXA, raison: RAISONA, minutes: 45 };
RICH.thal11 = { ids: ["thales", "thalesrec"], label: "Théorème de Thalès", ex: EXT, raison: RAISONT, minutes: 45 };
RICH.fct11 = { ids: ["repere", "tabval", "affine", "fctlec"], label: "Fonctions", ex: EXF, raison: RAISONF, minutes: 45, minA: 2, grades: [11] };
RICH.simil11 = { ids: ["simil"], label: "Homothéties et similitudes", ex: EXS, raison: RAISONS, minutes: 45, grades: [11] };
RICH.proba11 = { ids: ["denombr", "proba"], label: "Probabilités", ex: EXP, raison: RAISONP2, minutes: 45 };
})();

