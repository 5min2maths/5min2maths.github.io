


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

