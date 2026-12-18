// Chantier 11e (19.11) : exercices riches et raisonnements du test de préparation pour 7. Angles, 8. Thalès,
// 10. Fonctions, 11. Transformations (homothéties), 12. Probabilités — au niveau d'un vrai test de 11e (contexte,
// plusieurs étapes, interprétation), pas du drill. Même format que riche_11b.js. Chargé après riche.js.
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

  // ===================== 7. Angles =====================
  /* 30.11 (« prêt pour le test », ch. 7) : exercices au format de l'évaluation de 11e de l'enseignant (« Détermine la mesure de
     tous les angles indiqués », figure, « le point O est toujours le centre du cercle », citer la propriété) et du MER 11e
     (ES12–ES14 parallèle par un sommet, ES22 déductions dans un cercle, ES24 quadrilatère inscrit, ES13 discussion).
     Avant : passage piéton (un seul angle) et cerf-volant (somme des angles, 9e) — retirés. Figures : ANG11 (ch11_ang.js),
     construites à partir des valeurs (fidèles). */
  const AG = typeof ANG11 !== "undefined" ? ANG11 : null;
  const OCt = "Le point " + M("O") + " est le centre du cercle. ";
  const EXA = [
    // évaluation de 11e, question 2 : triangle inscrit, rayons, angle au centre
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
    // parallèle par un sommet (MER ES12–ES14) : alternes-internes, angle plat, type du triangle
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
    // quadrilatère inscrit (MER ES24) : angles au centre → angles du quadrilatère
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
    // diamètre : cercle de Thalès, somme, même arc, angle au centre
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
    // MER ES13 « Discussion autour d'un angle » : trois justifications, une seule est juste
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

  // ===================== 8. Thalès =====================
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
    () => { const k = pk([2, 3]), ao = pk([2, 3, 4]), ab = pk([3, 4, 5].filter((v) => v < 2 * ao + 1)) /* 26.11 : OA = 2, OB = 3, AB = 5 : triangle OAB aplati */;
      return X({ id: "thalesrec", lv: 3, titre: "Le papillon",
        q: "Les droites " + M("(AC)") + " et " + M("(BD)") + " se coupent en " + M("O") + ". On a " + M("OA = " + ao) + " cm, " + M("OC = " + ao * k) + " cm, " + M("OB = " + (ao + 1)) + " cm, " + M("OD = " + (ao + 1) * k) + " cm et " + M("AB = " + ab) + " cm.",
        parts: [{ label: "Montre que " + M("(AB) \\parallel (CD)") + ".", pts: 2 }, { label: "Calcule " + M("CD") + ".", pts: 1 }, { label: "Par combien l'aire du triangle " + M("OAB") + " est-elle multipliée pour obtenir celle de " + M("OCD") + " ?", pts: 1 }],
        sol: ul([M("\\frac{OC}{OA} = \\frac{OD}{OB} = " + k) + " et les points sont alignés dans le même ordre : réciproque de Thalès.", M("CD = " + ab + " \\cdot " + k + " = " + ab * k) + " cm.", "Par " + M(k + "^2 = " + k * k) + " (agrandissement de rapport " + k + ")."]) }); },
    /* 30.11 (« prêt pour le test », 8. Thalès) : deux exercices au format de l'évaluation de 11e (« Calcule les mesures de … et … »,
       lettres variées, figure), triangle puis papillon avec une longueur totale (CG = CO + OG). Figures : TH11 (ch11_thales.js). */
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

  // ===================== 9. Systèmes d'équations (30.11, « prêt pour le test ») =====================
  /* Modelé sur les évaluations « Systèmes » de 11e de l'enseignant (technique : même système par substitution puis par
     combinaison, système sans solution ou à une infinité, représentation graphique ; problèmes en quatre temps : inconnues,
     système, résolution, phrase réponse). Avant, la 11e tirait RICH.sys1c (1re Collège : systèmes à 3 inconnues, affines). */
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
    () => { const x = pk([2, 3, 4]), y = pk([-1, 1, 2]), b = pk([2, 3]), r1 = x - b * y, c = pk([2, 3]), e = pk([1, 2, 4]), r2 = c * x + e * y, w = who(), fy = (r2 - c * r1) / (e - c * b) /* erreur : x = r1 - by */;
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

  // ===================== 10. Fonctions =====================
  /* 30.11 (« prêt pour le test ») : sujet au format des évaluations « Fonctions » de 11e de l'enseignant (tableau type / pente /
     ordonnée à l'origine / image ; fonction linéaire d'un tableau ; hausse puis baisse ; expressions de situations ; f(0) et
     f(−4), deux images ; quadratique : type, tableau de valeurs, courbe ; résolution graphique vérifiée par le calcul ; trois
     tarifs ; volumes égaux). Avant : parking, plan de la ville (Pythagore), température en altitude, fitness. */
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

  // ===================== 11. Transformations (homothéties, similitudes) =====================
  /* 30.11 (« prêt pour le test ») : pas d'évaluation de 11e de l'enseignant sur ce chapitre ; exercices au format de ses évaluations
     (énoncé, figure, sous-questions a), b), c) notées) modelés sur les MER 11e (ES83 homothéties sur quadrillage, ES85 « Le K »,
     ES87 centre et rapport, ES99 composition), sur le polycopié de transformations 11e d'un collègue (similitude = homothétie puis
     isométrie ; quatre homothéties de même centre) et sur le contrôle « homothéties et Thalès » rangé avec la théorie de Thalès
     (segments parallèles, centres O et I, signe du rapport). Avant : maquette, photo, bouteille, une homothétie, rapport des aires. */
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

  // ===================== 12. Probabilités =====================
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
        q: "Une urne contient " + r + " boules rouges et " + v + " vertes. On tire au hasard une boule, on ne la remet pas, puis on en tire une deuxième.",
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

  // ===================== Révisions de 10e : 6. Puissances et racines, 10. Proportionnalité =====================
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
    // 20.11 (commentaires testeurs : « questions identiques », « manque les racines cubiques et des calculs plus complexes ») :
    // banque élargie de 4 à 8 exercices, dont racines cubiques et calculs enchaînés.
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
  RICH.fct11 = { ids: ["repere", "tabval", "affine", "fctlec"], label: "Fonctions", ex: EXF, raison: RAISONF, minutes: 45, minA: 2, grades: [11] }; /* 25.11 : automatismes au niveau 2 (audit de niveau 11e) ; 30.11 : format des évaluations de 11e, fctlec, 11e seulement */
  RICH.simil11 = { ids: ["simil"], label: "Homothéties et similitudes", ex: EXS, raison: RAISONS, minutes: 45, grades: [11] }; /* 30.11 : propre à la 11e */
  RICH.proba11 = { ids: ["denombr", "proba"], label: "Probabilités", ex: EXP, raison: RAISONP2, minutes: 45 };
})();
/* 17.12 (/contenu, sci 11e N3 : 2 formes seulement) : les 4 problèmes du N3 de notation scientifique de la 10e (convertir,
   puis écrire en notation scientifique : feuille, cheveu-pousse, plus-grand, coeur-annee) quittent le morceau « 10s » de
   src/riche_10.js (10e seule) pour ce morceau (paquet 10p : 10e et au-delà, jamais en 9e). Servis en 10e (grille10, riche_10.js)
   et en 11e (NO11, morceau 11o plus bas) par globalThis.SCI_N3 ; code et tirages de la 10e inchangés (mêmes outils recopiés). */
(function () {
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const r12 = (v) => Math.round(v * 1e12) / 1e12;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const nrm = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [r12(v / 10 ** e), e]; };
  const Sc = (m, e) => D(m) + " \\cdot 10^{" + e + "}";
  const GSci = (ask, value, sol) => ({ ask, spec: { kind: "value", value, sci: true }, sol });
  const Vsci = (ctx, q, v, sol, g, tr) => { const x = { q, spec: { kind: "value", value: v }, sol, guide: g, traps: keep(v, tr), ctx, co: [10] }; x.spec.sci = true; const [m, e] = nrm(v); x.canon = String(m).replace(".", ",") + "*10^" + e; return x; };
  const Hn = (q, h) => { if (q) q.hint = h; return q; };
  const feuille = () => { const [n, e] = pk([[500, 4], [500, 6], [500, 7], [250, 3], [200, 3], [400, 6]]), cm = r12(e / n), m = r12(cm / 100), [mm, ee] = nrm(m);
    return Hn(Vsci("feuille", "Une rame de " + M(n) + " feuilles de papier est épaisse de " + M(e) + " cm. Quelle est l'épaisseur d'une feuille, en mètres ? Réponds en notation scientifique.", m,
      "Plan : une feuille en cm, en m, puis la notation scientifique. " + M(e + " \\div " + n + " = " + D(cm)) + " cm = " + M(D(m)) + " m = " + M(Sc(mm, ee)) + " m.",
      [GS("Épaisseur d'une feuille (en cm) ?", cm, M(e + " \\div " + n + " = " + D(cm)) + " cm."), GS("En mètres (nombre décimal) ?", m, M(D(cm) + " \\div 100 = " + D(m)) + " m."), GSci("En notation scientifique ?", m, M(Sc(mm, ee)) + " m.")],
      [TR(cm, "C'est l'épaisseur en cm ; on la demande en mètres."), TR(r12((e * n) / 100), "On partage l'épaisseur entre les feuilles : on divise."), TR(r12(cm / 1000), "1 m = 100 cm (pas 1'000).")]),
      "Partage d'abord l'épaisseur de la rame entre ses feuilles."); };
  const cheveu = () => { const [p, j] = pk([[0.4, 365], [0.3, 30], [0.5, 30], [0.4, 30], [0.35, 100], [0.5, 365]]), mmv = r6(p * j), m = r12(mmv / 1000), [mm, ee] = nrm(m);
    return Hn(Vsci("cheveu-pousse", "Un cheveu pousse d'environ " + M(D(p)) + " mm par jour. De combien pousse-t-il en " + M(j) + " jours ? Réponds en mètres, en notation scientifique.", m,
      "Plan : pousse en mm, en m, puis la notation scientifique. " + M(D(p) + " \\cdot " + j + " = " + D(mmv)) + " mm = " + M(D(m)) + " m = " + M(Sc(mm, ee)) + " m.",
      [GS("Pousse en " + j + " jours (en mm) ?", mmv, M(D(p) + " \\cdot " + j + " = " + D(mmv)) + " mm."), GS("En mètres (nombre décimal) ?", m, M(D(mmv) + " \\div 1000 = " + D(m)) + " m."), GSci("En notation scientifique ?", m, M(Sc(mm, ee)) + " m.")],
      [TR(mmv, "C'est la pousse en mm ; on la demande en mètres."), TR(r12(mmv / 100), "1 m = 1'000 mm (pas 100)."), TR(r12(p / 1000), "C'est la pousse d'UN jour ; multiplie par le nombre de jours.")]),
      "Calcule d'abord la pousse totale en mm, puis convertis."); };
  const plusGrand = () => { const ms = [2, 3, 4, 5, 6, 7].sort(() => R.rand() - 0.5).slice(0, 3), [ma, mb, mc] = ms, vb = r12(mb * 1e-4), vc = r12(mc * 1e-4), va = r12(ma * 1e-4), mx = Math.max(ma, mb, mc), v = r12(mx * 1e-4);
    return Hn(Vsci("plus-grand", "Trois fils ont pour épaisseurs " + M("a = " + Sc(ma, -4) + "\\ \\text{m}") + ", " + M("b = " + D(mb / 10) + "\\ \\text{mm}") + " et " + M("c = " + Sc(mc, -2) + "\\ \\text{cm}") + ". Quelle est la plus grande ? Donne-la en mètres, en notation scientifique.", v,
      "Plan : tout en mètres, puis comparer. " + M("b = " + D(mb / 10) + "\\ \\text{mm} = " + Sc(mb, -4)) + " m ; " + M("c = " + Sc(mc, -2) + "\\ \\text{cm} = " + Sc(mc, -4)) + " m ; la plus grande : " + M(Sc(mx, -4)) + " m.",
      [GSci("Tout en mètres. b en m ?", vb, M(Sc(mb, -4)) + " m (1 mm = " + M("10^{-3}") + " m)."), GSci("c en m ?", vc, M(Sc(mc, -4)) + " m (1 cm = " + M("10^{-2}") + " m)."), GSci("La plus grande, en m ?", v, M(Sc(mx, -4)) + " m.")],
      [...[va, vb, vc].filter((x) => x !== v).map((x) => TR(x, "Ce n'est pas la plus grande : compare les trois en mètres.")), TR(r12(mb / 10), "b est en mm : convertis-la en m."), TR(r12(mc * 1e-2), "c est en cm : convertis-la en m.")]),
      "Pour comparer, écris les trois épaisseurs dans la même unité : le mètre."); };
  const coeurAn = () => { const b = pk([60, 65, 70, 75, 80]), h = b * 60, j = h * 24, an = j * 365, [mm, ee] = nrm(an);
    return Hn(Vsci("coeur-annee", "Au repos, un cœur bat environ " + M(b) + " fois par minute. Combien de battements fait-il en une année de " + M(365) + " jours ? Réponds en notation scientifique.", an,
      "Plan : par heure, par jour, puis par année. " + M(b + " \\cdot 60 = " + D(h)) + " ; " + M(D(h) + " \\cdot 24 = " + D(j)) + " ; " + M(D(j) + " \\cdot 365 = " + D(an) + " = " + Sc(mm, ee)) + ".",
      [GS("Battements en une heure ?", h, M(b + " \\cdot 60 = " + D(h)) + "."), GS("En un jour ?", j, M(D(h) + " \\cdot 24 = " + D(j)) + "."), GSci("En une année, en notation scientifique ?", an, M(D(j) + " \\cdot 365 = " + D(an) + " = " + Sc(mm, ee)) + ".")],
      [TR(b * 24 * 365, "Il y a 60 minutes dans une heure : multiplie aussi par 60."), TR(j, "C'est le nombre de battements en un jour ; on demande une année."), TR(h * 365, "Il y a 24 heures dans un jour : multiplie aussi par 24.")]),
      "Compte d'abord les battements en une heure, puis en un jour."); };
  globalThis.SCI_N3 = { feuille, cheveu, plusGrand, coeurAn };
})();
// @paquet 11o — 30.11 : à partir d'ici (EVACOM, formes de 11e Fonctions et Transformations), 11e seule ; le haut du fichier (banques RICH pr10, pct10, ang11, thal11, proba11…) reste commun

// ===================== Parcours EVACOM 11e (chantier L, 24.11 ; refait le 02.12) =====================
// Sujets blancs complets au format de l'évaluation bilan de 11e (fin mai ; analyse et sources : tools/evacom.md).
// 95 min : partie 1 (50 min, sans calculatrice) puis partie 2 (45 min, calculatrice). Pas de barème (décision de
// l'enseignant) : on compte les questions.
// 02.12 (commentaires de l'auteur du 01.12 : « pas tout à fait le niveau attendu, préparation basique mais pas
// suffisamment poussée » ; « pas plusieurs niveaux de difficulté ? ») : recalibré sur les épreuves 2018 à 2025
// (questions à plusieurs étapes, problèmes en contexte, justifications, preuves algébriques) et organisé, dans
// chaque partie, en trois niveaux de difficulté croissante : ★ application directe, ★★ enchaînements, ★★★ problèmes
// du niveau de l'épreuve ou au-dessus. 14 emplacements (un par thème), 7 par partie, chacun avec son niveau (n).
// Formes écrites à neuf, valeurs et contextes tirés : rien n'est recopié des épreuves.
// Une forme rend { id, also?, d, titre, q, parts: [énoncé de chaque sous-question], sol: [corrigé de chaque
// sous-question], fig?, chk? }. chk (contrôle des tests, jamais affiché) : ["eq" | "ne", A, B, env?] = égalité
// (ou non) des formules TeX A et B (variables tirées au hasard, sauf celles de env) ; ["iso", formule, solution].
// Ici dans le paquet 11 (riche_11c.js) : le parcours n'est proposé qu'aux élèves de 11e.
// 02.12 (/entretien poids) : le sujet blanc lui-même (EVACOM et ses écrans, ≈ 30 Ko gzip) est dans le paquet « x » de la
// version publiée (après le premier écran, ou à l'ouverture : evacomGo) ; restent ici la carte et ses contrôles.
function evacomOk() { return !!(typeof state !== "undefined" && state && state.profile && state.profile.system === "CH" && +state.profile.grade === 11); }
// Sujet en cours de la version actuelle (avant le paquet x, quelques instants après l'ouverture : version non vérifiée ;
// screenEvacom la revérifie).
const evacomCur = () => !!(state.evacom && state.evacom.items && (typeof EVACOM === "undefined" || state.evacom.v === EVACOM.V));
// 24.11 : en attente de relecture par l'enseignant (corrigés d'un contenu d'examen) : visible sur le site publié seulement
// en mode auteur (…/#auteur) ; partout ailleurs (pages de test, copie locale) comme prévu. Passer à true après relecture.
const EVACOM_OUVERT = false;
function evacomCard() {
  /* 01.12 (commentaire de l'auteur, Jour J : « ne pas mettre au format cantonal ») : plus de mention de l'épreuve cantonale */
  if (!evacomOk()) return "";
  if (!EVACOM_OUVERT && location.protocol === "https:" && !(typeof isAuthor === "function" && isAuthor())) return "";
  /* 01.12 (décision de l'enseignant) : sujet blanc proposé à partir d'avril seulement (évaluation bilan de fin mai), sauf en mode auteur */
  const mois = +String(day()).slice(5, 7);
  if (!(mois >= 4 && mois <= 7) && location.protocol === "https:" && !(typeof isAuthor === "function" && isAuthor())) return "";
  const E = state.evacom, cur = evacomCur(), last = E && E.runs && E.runs.length ? E.runs[E.runs.length - 1] : null, open = cur && !E.done;
  return `<div class="card flat stack evc-card"><div class="eyebrow">🎓 Évaluation bilan de 11e · fin d'année</div><h3>Sujet blanc d'évaluation bilan</h3>
    <p class="small muted">95 minutes : partie 1 sans calculatrice, partie 2 avec ; dans chaque partie, des questions de plus en plus difficiles (★ à ★★★). Un nouveau sujet à chaque fois, un corrigé détaillé, puis ce qu'il te reste à retravailler.</p>
    <button class="btn-sec" id="evacom">📝 ${open ? "Reprendre mon sujet blanc" : "Faire un sujet blanc"}</button>
    ${last ? `<p class="small muted">Dernier sujet blanc : ${last.juste} question${last.juste > 1 ? "s" : ""} juste${last.juste > 1 ? "s" : ""} sur ${last.n}${cur && E.done ? ` · <button type="button" class="btn-ghost small" id="evcbilan">voir le bilan</button>` : ""}</p>` : ""}</div>`;
}
function evacomGo(f) { if (typeof screenEvacom === "function") return f(); withX(f); }
// @paquet x — 02.12 (/entretien poids) : sujet blanc EVACOM et ses écrans, chargés à la demande (evacomGo)
const EVACOM = (function () {
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const N = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const A = (v, k) => N(+(+v).toFixed(k));
  const un = (s) => "\\ \\text{" + s.replace(/\^([23])/, "}^$1\\text{") + "}";
  const Q = (v, s) => M(N(v) + un(s).replace(/\\text\{\}$/, ""));
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const who = () => pk(["Léa", "Noé", "Lina", "Sam", "Yanis", "Inès", "Maël", "Zoé"]);
  // Rationnels [n, d] irréductibles.
  const qr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const qa = (a, b) => qr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), qs = (a, b) => qa(a, [-b[0], b[1]]);
  const qm = (a, b) => qr(a[0] * b[0], a[1] * b[1]), qd = (a, b) => qr(a[0] * b[1], a[1] * b[0]);
  const qt = (a) => frac(a[0], a[1]);
  const qp = (a) => (a[0] < 0 ? "\\left(" + qt(a) + "\\right)" : qt(a));
  const rf = (neg) => { for (;;) { const d = pk([2, 3, 4, 5, 6, 8, 9, 10]), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1) return qr(neg && R.rand() < 0.4 ? -n : n, d); } };
  const nice = (x) => x[1] <= 24 && Math.abs(x[0]) <= 60 && !(x[1] === 1 && Math.abs(x[0]) <= 1);
  // Polynômes en x, coefficients croissants [a0, a1, a2…].
  const pm = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
  const pa = (a, b, s = 1) => { const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) r.push((a[i] || 0) + s * (b[i] || 0)); return r; };
  const P = (a, v = "x") => poly(a.slice().reverse(), v);
  const L = (a, b, v = "x") => P([b, a], v); /* ax + b */
  const S = (vals) => "S = \\{" + vals.map((x) => (Array.isArray(x) ? qt(x) : N(x))).join(" ; ") + "\\}";
  const opts = (list) => "<div class=\"evc-opts\">" + list.map((o) => "<span class=\"evc-opt\">☐ " + o + "</span>").join("") + "</div>";
  const sg = (n) => (n < 0 ? "- " + -n : "+ " + n);
  const make = (f) => { for (let t = 0; t < 300; t++) { const x = f(); if (x) return x; } return null; };
  // 02.12 : polynômes à deux variables (monômes { c, x, y }), coefficients fractionnaires écrits en fraction.
  const rr = (v) => Math.round(v * 1e9) / 1e9;
  const fq = (v) => { const s = v < 0 ? "-" : ""; v = Math.abs(rr(v)); if (Math.abs(v - Math.round(v)) < 1e-9) return s + Math.round(v); for (let q = 2; q <= 400; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-6) return s + "\\frac{" + Math.round(v * q) + "}{" + q + "}"; return s + N(v); };
  const mo = (c, x = 0, y = 0) => ({ c, x, y });
  const mpN = (T) => { const m = new Map(); T.forEach((t) => { const k = t.x + "," + t.y; m.set(k, (m.get(k) || 0) + t.c); }); return [...m].map(([k, c]) => ({ c: rr(c), x: +k.split(",")[0], y: +k.split(",")[1] })).filter((t) => Math.abs(t.c) > 1e-9).sort((a, b) => b.x + b.y - (a.x + a.y) || b.x - a.x); };
  const mpM = (U, V) => U.flatMap((a) => V.map((b) => mo(a.c * b.c, a.x + b.x, a.y + b.y)));
  const mpT = (T, vx = "x", vy = "y", raw) => { const L0 = raw ? T : mpN(T); if (!L0.length) return "0"; return L0.map((t, i) => { const ab = Math.abs(t.c), vs = (t.x ? vx + (t.x > 1 ? "^" + t.x : "") : "") + (t.y ? vy + (t.y > 1 ? "^" + t.y : "") : ""), co = vs && Math.abs(ab - 1) < 1e-9 ? "" : fq(ab); return (i ? (t.c < 0 ? " - " : " + ") : t.c < 0 ? "-" : "") + co + vs; }).join(""); };
  // Notation scientifique : mantisse arrondie à k décimales.
  const sciT = (v, k = 2) => { let e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = +(v / 10 ** e).toFixed(k); if (Math.abs(m) >= 10) { m = +(m / 10).toFixed(k); e++; } return N(m) + " \\cdot 10^{" + e + "}"; };
  // Entier × 10^e, exactement, en notation scientifique.
  const sciI = (m, e) => { let s = String(m); while (s.length > 1 && s.endsWith("0")) { s = s.slice(0, -1); e++; } return s[0] + (s.length > 1 ? "{,}" + s.slice(1) : "") + " \\cdot 10^{" + (e + s.length - 1) + "}"; };
  // Décimal u · 10^(−m) écrit en entier (u entier) : 25, 6 → 0,000 025.
  const decS = (u, m) => { const s = String(u), z = "0".repeat(m - s.length) + s, g = z.replace(/(\d{3})(?=\d)/g, "$1\\,"); return "0{,}" + g; };
  // 02.12 après-midi (champ du 26.10 : « résultats intermédiaires et finaux sous forme de valeurs exactes ») : consigne des
  // problèmes ★★ et ★★★ de la partie 2 qui passent par π ou une racine ; π fois un rationnel ; racine carrée simplifiée.
  const VX = (k, pr) => "d'abord la valeur exacte (avec " + (k === "pi" ? M("\\pi") : k === "rac" ? "une racine" : M("\\pi") + " et une racine") + "), puis la valeur approchée " + pr;
  const piq = (q) => (q[1] === 1 ? (q[0] === 1 ? "" : q[0]) : qt(q)) + "\\pi";
  const rad = (n) => { let a = 1; for (let k = 2; k * k <= n; k++) while (n % (k * k) === 0) { n /= k * k; a *= k; } return n === 1 ? String(a) : (a > 1 ? a : "") + "\\sqrt{" + n + "}"; };
  const hm = (min) => { const h = Math.floor(min / 60 + 1e-9), mn = Math.round(min - 60 * h); return ((h ? h + " h " : "") + (mn ? String(mn).padStart(h ? 2 : 1, "0") + " min" : h ? "" : "0 min")).trim(); };

  // =============== PARTIE 1 · sans calculatrice ===============
  // ★ 1. Calculs : fractions, racines, priorités (fraction irréductible ou entier).
  const FR = {
    a: () => { const p1 = rf(), p2 = rf(true), p3 = rf(), pr = qm(p2, p3), r = qs(p1, pr); if (!nice(r) || pr[1] > 30 || p2[1] * p3[1] === pr[1]) return null;
      return { e: qt(p1) + " - " + qp(p2) + " \\cdot " + qt(p3), s: qt(p1) + " - " + qp(pr) + " = " + qt(r), w: "la multiplication d'abord" }; },
    b: () => { const p1 = rf(), p2 = rf(true), p3 = rf(), sm = qa(p1, p2), r = qd(sm, p3); if (!nice(r) || sm[0] === 0) return null;
      return { e: "\\left(" + qt(p1) + " + " + qp(p2) + "\\right) : " + qt(p3), s: qt(sm) + " \\cdot " + qt(qr(p3[1], p3[0])) + " = " + qt(r), w: "la parenthèse d'abord ; diviser, c'est multiplier par l'inverse" }; },
    d: () => { const a = R.int(2, 6), b = R.int(2, 4), c = R.int(2, 3), r = -a * a + a * a + b * c ** 3; return { e: "-" + a + "^2 + (-" + a + ")^2 - " + b + " \\cdot (-" + c + ")^3", s: "-" + a * a + " + " + a * a + " - " + b + " \\cdot (-" + c ** 3 + ") = " + r, w: M("-" + a + "^2 = -" + a * a) + " mais " + M("(-" + a + ")^2 = " + a * a) }; },
    e: () => { const p1 = rf(), p2 = rf(), p3 = rf(true), dv = qd(p1, [-p2[0], p2[1]]), r = qa(dv, p3); if (!nice(r)) return null;
      return { e: qt(p1) + " : \\left(-" + qt(p2) + "\\right) + " + qp(p3), s: qt(p1) + " \\cdot \\left(-" + qt(qr(p2[1], p2[0])) + "\\right) + " + qp(p3) + " = " + qt(dv) + " + " + qp(p3) + " = " + qt(r), w: "la division d'abord" }; },
    f: () => { const p1 = rf(), p2 = rf(), d0 = qs([1, 1], p1), sq = qm(d0, d0), r = qd(sq, p2); if (!nice(r) || d0[0] === 0) return null;
      return { e: "\\left(1 - " + qt(p1) + "\\right)^2 : " + qt(p2), s: qp(d0) + "^2 : " + qt(p2) + " = " + qt(sq) + " \\cdot " + qt(qr(p2[1], p2[0])) + " = " + qt(r), w: "la parenthèse, puis le carré" }; },
    // 02.12 : racines mêlées aux fractions (épreuves 2019 à 2025).
    r1: () => { const p = pk([2, 3, 5, 6, 7]), s = R.int(2, 4), f = rf(), r = qs([p * s, 1], f); if (!nice(r)) return null;
      return { e: "\\sqrt{" + p + "} \\cdot \\sqrt{" + p * s * s + "} - " + qt(f), s: "\\sqrt{" + p * p * s * s + "} - " + qt(f) + " = " + p * s + " - " + qt(f) + " = " + qt(r), w: M("\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}") + ", puis même dénominateur" }; },
    r2: () => { const c = pk([2, 3, 5, 6, 7]), a = R.int(1, 6), b = R.int(2, 6), f = rf(), mn = R.rand() < 0.5; if (a === b || gcd(a, b) > 1) return null; const r = mn ? qs([a, b], f) : qa([a, b], f); if (!nice(r) || !r[0]) return null; const o = mn ? " - " : " + ";
      return { e: "\\frac{\\sqrt{" + c * a * a + "}}{\\sqrt{" + c * b * b + "}}" + o + qt(f), s: "\\sqrt{\\frac{" + c * a * a + "}{" + c * b * b + "}}" + o + qt(f) + " = \\sqrt{\\frac{" + a * a + "}{" + b * b + "}}" + o + qt(f) + " = " + qt([a, b]) + o + qt(f) + " = " + qt(r), w: "on simplifie par " + c + " sous la racine" }; },
    r3: () => { const c = pk([2, 3, 4]), a = R.int(1, 4), b = R.int(2, 4), d = R.int(1, 9); if (a === b || gcd(a, b) > 1) return null; const dd = qr(d, 10), r = qa(dd, [a, b]); if (!nice(r)) return null;
      return { e: N(d / 10) + " + \\sqrt[3]{\\frac{" + c * a ** 3 + "}{" + c * b ** 3 + "}}", s: qt(dd) + " + \\sqrt[3]{\\frac{" + a ** 3 + "}{" + b ** 3 + "}} = " + qt(dd) + " + " + qt([a, b]) + " = " + qt(r), w: "on simplifie par " + c + " sous la racine cubique" }; },
    r4: () => { const a = R.int(2, 6), b = pk([2, 3, 5, 6, 7]), c = R.int(2, 9), r = a * a * b - c * c; if (!r) return null;
      return { e: "(" + a + "\\sqrt{" + b + "} + " + c + ")(" + a + "\\sqrt{" + b + "} - " + c + ")", s: "(" + a + "\\sqrt{" + b + "})^2 - " + c + "^2 = " + a * a + " \\cdot " + b + " - " + c * c + " = " + r, w: "identité " + M("(A + B)(A - B) = A^2 - B^2") }; },
    r5: () => { const d = R.int(1, 8), k = R.int(2, 4), r = qs(qr(d, 9), [k, 1]);
      return { e: "0{,}\\overline{" + d + "} - \\sqrt[3]{" + k ** 3 + "}", ce: "\\frac{" + d + "}{9} - \\sqrt[3]{" + k ** 3 + "}", s: qt(qr(d, 9)) + " - " + k + " = " + qt(r), w: M("0{,}\\overline{" + d + "} = \\frac{" + d + "}{9}") }; },
    r6: () => { const t = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 9, 15], [8, 15, 17]]), m = pk([1, 2]), a = t[0] * m, b = t[1] * m, c = t[2] * m, r = qr(c, a + b), f0 = "\\frac{" + c + "}{" + (a + b) + "}";
      return { e: "\\frac{\\sqrt{" + a * a + " + " + b * b + "}}{\\sqrt{" + a * a + "} + \\sqrt{" + b * b + "}}", s: "\\frac{\\sqrt{" + c * c + "}}{" + a + " + " + b + "} = " + f0 + (qt(r) === f0 ? "" : " = " + qt(r)), w: "la racine d'une somme n'est pas la somme des racines" }; },
    r7: () => { const f = rf(true), n = R.int(4, 15), mn = R.rand() < 0.5, sq = qm(f, f), r = qa(sq, [mn ? -n : n, 1]); if (!nice(r)) return null;
      return { e: "\\left(" + qt(f) + "\\right)^2 " + (mn ? "-" : "+") + " \\sqrt{" + n * n + "}", s: qt(sq) + (mn ? " - " : " + ") + n + " = " + qt(r), w: f[0] < 0 ? "le carré d'un nombre négatif est positif" : "on élève au carré le numérateur et le dénominateur" }; },
  };
  const calcQ = (keys) => () => { const xs = keys.map((k) => make(FR[k])); return { id: "fracops", also: ["racprop", "fracmul"], d: 2, titre: "Calculs",
    q: "Calcule et donne la réponse sous la forme d'une fraction irréductible ou d'un nombre entier.", parts: xs.map((x) => M(x.e)), sol: xs.map((x) => M(x.e + " = " + x.s) + " (" + x.w + ")."), chk: xs.map((x) => ["eq", x.ce || x.e, x.s.split(" = ").pop()]) }; };

  // ★ 2. Développer et réduire (deux variables, coefficients fractionnaires, puissances).
  const DV = [
    () => { const a = R.int(2, 4), b = R.int(1, 7), c = R.int(2, 4), d = R.int(1, 6), t1 = pm([-b, a], [-b, a]), t2 = pm([0, c], [-d, 1]); return { e: "(" + L(a, -b) + ")^2 - " + c + "x(" + L(1, -d) + ")", t: [t1, t2], r: pa(t1, t2, -1) }; },
    () => { const a = R.int(1, 8), b = R.int(1, 8), c = R.int(2, 6), t1 = pm([a, 1], [-b, 1]), t2 = pm([-c, 1], [c, 1]); return { e: "(" + L(1, a) + ")(" + L(1, -b) + ") - (" + L(1, -c) + ")(" + L(1, c) + ")", t: [t1, t2], r: pa(t1, t2, -1) }; },
    () => { const a = R.int(2, 4), b = R.int(1, 5), c = R.int(1, 3), d = R.int(1, 6), e = R.int(1, 5), t1 = pm([b, a], [-d, c]), t2 = pm([-e, 1], [-e, 1]); return { e: "(" + L(a, b) + ")(" + L(c, -d) + ") - (" + L(1, -e) + ")^2", t: [t1, t2], r: pa(t1, t2, -1) }; },
    () => { const k = R.int(2, 3), a = R.int(1, 5), b = R.int(2, 7), t1b = pm(pm([k], [a, 1]), [a, 1]), t2 = pm([-b, 1], [b, 1]); return { e: k + "(" + L(1, a) + ")^2 - (" + L(1, -b) + ")(" + L(1, b) + ")", t: [t1b, t2], r: pa(t1b, t2, -1) }; },
  ];
  const DV2 = {
    d1: () => { const a = R.int(2, 5), b = R.nz(-6, 6), c = R.nz(-6, 6), d = R.int(2, 7); if (a * c + b * d === 0 || (b > 0 && c > 0)) return null; const F1 = [mo(a, 1), mo(b, 0, 1)], F2 = [mo(c, 0, 1), mo(d, 1)];
      return { e: "(" + mpT(F1, "x", "y", 1) + ")(" + mpT(F2, "x", "y", 1) + ")", raw: mpT(mpM(F1, F2), "x", "y", 1), res: mpT(mpM(F1, F2)), w: "double distributivité, puis on réduit les termes en " + M("xy") }; },
    d2: () => { const a = R.int(2, 9), b = R.int(2, 9), F1 = [mo(1, 2), mo(-a)], F2 = [mo(b, 0, 1), mo(1, 1)];
      return { e: "(" + mpT(F1, "x", "y", 1) + ")(" + mpT(F2, "x", "y", 1) + ")", raw: mpT(mpM(F1, F2), "x", "y", 1), res: mpT(mpM(F1, F2)), w: "aucun terme semblable : il n'y a rien à réduire" }; },
    d3: () => { const dn = pk([2, 3, 4, 5]), nn = R.int(1, 2 * dn - 1), q = R.int(1, 6); if (gcd(nn, dn) > 1) return null; const p = nn / dn, F = [mo(p, 1), mo(-q, 0, 1)];
      return { e: "\\left(" + mpT(F, "x", "y", 1) + "\\right)^2", raw: "\\left(" + fq(p) + "x\\right)^2 - 2 \\cdot " + fq(p) + "x \\cdot " + (q === 1 ? "y" : q + "y") + " + " + (q === 1 ? "y^2" : "(" + q + "y)^2"), res: mpT(mpM(F, F)), w: "identité " + M("(a - b)^2 = a^2 - 2ab + b^2") }; },
    d4: () => { const x = DV[R.int(0, 3)](); if (!x.r.some((c, i) => i > 0 && c)) return null; return { e: x.e, raw: P(x.t[0]) + " - \\left(" + P(x.t[1]) + "\\right)", res: P(x.r), w: "identités remarquables ; attention au signe devant la parenthèse" }; },
    d5: () => { const k = R.int(2, 3) * R.sign(), c = R.int(2, 6), e = R.int(2, 6);
      return { e: "\\left(" + k + "a^2\\right)^3 + " + c + "a^2 \\cdot " + e + "a^3", raw: par(k) + "^3 \\cdot a^6 + " + c * e + "a^5", res: mpT([mo(k ** 3, 6), mo(c * e, 5)], "a"), w: "puissance d'un produit ; on additionne les exposants" }; },
    d6: () => { const fr = () => { const d = pk([2, 3, 4, 5, 6, 8, 10]), n = R.int(1, d - 1); return gcd(n, d) === 1 ? n / d : null; }, p1 = fr(), p2 = fr(), q1 = fr(), q2 = fr(); if ([p1, p2, q1, q2].includes(null) || Math.abs(p1 - p2) < 1e-9 || Math.abs(q1 - q2) < 1e-9) return null;
      const den = (v) => { for (let q = 1; q <= 400; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-6) return q; return 999; }; if (den(p1 + p2) > 24 || den(q2 - q1) > 24) return null; /* 02.12 : dénominateur commun raisonnable sans calculatrice */
      const T = [mo(p1, 1), mo(-q1, 0, 1), mo(p2, 1), mo(q2, 0, 1)]; if (mpN(T).length < 2) return null;
      return { e: mpT(T, "x", "y", 1), raw: mpT(T, "x", "y", 1), res: mpT(T), w: "on regroupe les termes en " + M("x") + " et en " + M("y") + ", au même dénominateur" }; },
  };
  const devQ = (keys) => () => { const xs = keys.map((k) => make(DV2[k])); return { id: "idrem", also: ["distrib", "reduire"], d: 2, titre: "Développer et réduire", q: "Développe, puis réduis.", parts: xs.map((x) => M(x.e)),
    sol: xs.map((x) => M(x.e + " = " + (x.raw !== x.e ? x.raw + " = " : "") + x.res) + " (" + x.w + ")."), chk: xs.flatMap((x) => [["eq", x.e, x.res], ["eq", x.raw, x.res]]) }; };

  // ★★ 3. Factoriser au maximum (mise en évidence puis identité, trinômes, coefficients fractionnaires).
  const FC = {
    f0: () => { let a, b; do { a = R.int(1, 5); b = R.int(1, 7); } while (gcd(a, b) > 1 || a === b); const k = R.int(2, 6); return { e: P([0, -k * b, k * a]), f: k + "x(" + L(a, -b) + ")", w: "mise en évidence de " + M(k + "x") }; },
    f1: () => { let a, b; do { a = R.int(1, 5); b = R.int(2, 9); } while (gcd(a, b) > 1); return { e: P([-b * b, 0, a * a]), f: "(" + L(a, -b) + ")(" + L(a, b) + ")", w: M("a^2 - b^2 = (a - b)(a + b)") }; },
    f2: () => { let a, b; do { a = R.int(1, 4); b = R.int(1, 7); } while (gcd(a, b) > 1); const s = R.sign(); return { e: P([b * b, 2 * a * b * s, a * a]), f: "(" + L(a, s * b) + ")^2", w: "carré parfait " + M("a^2 " + (s > 0 ? "+" : "-") + " 2ab + b^2") }; },
    f3: () => { let r1, r2; do { r1 = R.nz(-9, 9); r2 = R.nz(-9, 9); } while (r1 === r2 || r1 === -r2); return { e: P([r1 * r2, -(r1 + r2), 1]), f: "(" + L(1, -r1) + ")(" + L(1, -r2) + ")", w: "deux nombres de produit " + M(r1 * r2) + " et de somme " + M(-(r1 + r2)) }; },
    f4: () => { const a = R.int(1, 6), b = R.int(1, 8), c = R.int(2, 8); if (b - c === 0 || b - c === -a) return null; return { e: "(" + L(1, -a) + ")(" + L(1, b) + ") - " + c + "(" + L(1, -a) + ")", f: "(" + L(1, -a) + ")(" + L(1, b - c) + ")", w: "mise en évidence de " + M("(" + L(1, -a) + ")") }; },
    f5: () => { const k = R.int(2, 5), m = R.int(2, 6); return { e: P([0, -k * m * m, 0, k]), f: k + "x(" + L(1, -m) + ")(" + L(1, m) + ")", w: "mise en évidence de " + M(k + "x") + ", puis " + M("a^2 - b^2") }; },
    f7: () => { const k = pk([2, 3, 5]), a = R.int(1, 4), b = R.int(1, 7), s = R.sign(); if (gcd(a, b) > 1) return null; return { e: P([k * b * b, 2 * k * a * b * s, k * a * a], "y"), f: k + "(" + L(a, s * b, "y") + ")^2", w: "mise en évidence de " + M(k) + ", puis carré parfait" }; },
    f8: () => { const k = pk([2, 3, 5, 6, 7]), a = R.int(2, 5), b = R.int(1, 7); if (gcd(a, b) > 1) return null; return { e: P([-k * b * b, 0, k * a * a], "y"), f: k + "(" + L(a, -b, "y") + ")(" + L(a, b, "y") + ")", w: "mise en évidence de " + M(k) + ", puis " + M("a^2 - b^2") }; },
    f9: () => { const p = R.int(1, 5), q = R.int(2, 5), s = R.sign(); if (gcd(p, q) > 1) return null; return { e: P([(p * p) / (q * q), (-2 * s * p) / q, 1]), f: "\\left(x " + (s > 0 ? "-" : "+") + " " + qt([p, q]) + "\\right)^2", w: "carré parfait : " + M(qt([p * p, q * q]) + " = \\left(" + qt([p, q]) + "\\right)^2") }; },
    f10: () => { const a = R.int(2, 13), b = R.int(2, 12), c = R.int(2, 20); if (gcd(a, b) > 1 || a === b) return null; return { e: "\\frac{" + a * a + "}{" + b * b + "}y^2 - " + c * c, f: "\\left(" + qt([a, b]) + "y - " + c + "\\right)\\left(" + qt([a, b]) + "y + " + c + "\\right)", w: M("a^2 - b^2") + " avec " + M("a = " + qt([a, b]) + "y") }; },
    f11: () => { const a = R.int(2, 4), b = R.int(1, 7); if (gcd(a, b) > 1) return null; return { e: P([b * b, 0, 2 * a * b, 0, a * a]), f: "(" + a + "x^2 + " + b + ")^2", w: "carré parfait avec " + M("a = " + a + "x^2") }; },
    f12: () => { const k = pk([2, 3, 4, 5]), r1 = R.nz(-7, 7), r2 = R.nz(-7, 7); if (r1 === r2 || r1 === -r2) return null; return { e: P([k * r1 * r2, -k * (r1 + r2), k]), f: k + "(" + L(1, -r1) + ")(" + L(1, -r2) + ")", w: "mise en évidence de " + M(k) + ", puis deux nombres de somme " + M(r1 + r2) + " et de produit " + M(r1 * r2) }; },
  };
  const factQ = (keys) => () => { const xs = keys.map((k) => make(FC[k])); return { id: "factor", also: ["idrem"], d: 2, titre: "Factoriser au maximum", q: "Factorise au maximum.", parts: xs.map((x) => M(x.e)), sol: xs.map((x) => M(x.e + " = " + x.f) + " (" + x.w + ")."), chk: xs.map((x) => ["eq", x.e, x.f]) }; };

  // ★★ 4. Racines et notation scientifique (sans calculatrice).
  const RB = [2, 3, 5, 6, 7, 10, 11];
  const racX = () => { const c = pk([2, 3, 5, 6, 7]), m = pk([3, 5, 7, 11]), k = R.int(2, 9), c2 = pk(RB.filter((v) => v !== c)), n = pk([6, 10, 14, 15, 21]), c3 = pk([2, 3, 5]), kc = R.int(2, 5), dc = pk([2, 3, 4, 5, 6]), cube = R.rand() < 0.5;
    const third = cube ? ["\\sqrt[3]{" + kc ** 3 * dc + "}", kc + "\\sqrt[3]{" + dc + "}"] : ["\\sqrt{" + n + "} \\cdot \\sqrt{" + n + "} \\cdot \\sqrt{" + c3 + "}", n + "\\sqrt{" + c3 + "}"];
    return { id: "racprop", also: ["rac"], d: 2, titre: "Extraire des racines", q: "Écris chaque nombre sous la forme " + M("a\\sqrt{b}") + " (ou " + M("a\\sqrt[3]{b}") + "), avec " + M("a") + " et " + M("b") + " entiers et " + M("b") + " le plus petit possible.",
      parts: [M("\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2}"), M("\\sqrt{" + k * k * c2 + "}"), M(third[0])],
      sol: [M("\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2} = 2^2 \\cdot " + m + " \\cdot \\sqrt{" + c + "} = " + 4 * m + "\\sqrt{" + c + "}") + ".", M("\\sqrt{" + k * k * c2 + "} = \\sqrt{" + k * k + " \\cdot " + c2 + "} = " + k + "\\sqrt{" + c2 + "}") + ".",
        cube ? M("\\sqrt[3]{" + kc ** 3 * dc + "} = \\sqrt[3]{" + kc ** 3 + " \\cdot " + dc + "} = " + third[1]) + "." : M("\\sqrt{" + n + "} \\cdot \\sqrt{" + n + "} = " + n) + ", donc le produit vaut " + M(third[1]) + "."],
      chk: [["eq", "\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2}", 4 * m + "\\sqrt{" + c + "}"], ["eq", "\\sqrt{" + k * k * c2 + "}", k + "\\sqrt{" + c2 + "}"], ["eq", third[0], third[1]]] }; };
  const racComp = () => { const c = pk([2, 3, 5, 6, 7, 10]), k = R.int(2, 7), kc = R.int(2, 4), dc = pk([2, 3, 4, 5, 6, 7]); let n; do n = R.int(2, 99); while (Number.isInteger(Math.sqrt(n))); let m; do m = R.int(10, 300); while (Math.round(Math.cbrt(m)) ** 3 === m);
    const lo = Math.floor(Math.sqrt(n) * 10) / 10, hi = r6(lo + 0.1), c0 = Math.floor(Math.cbrt(m) + 1e-9);
    return { id: "racenc", also: ["racprop", "rac"], d: 2, titre: "Compléter et encadrer", q: "Sans calculatrice.",
      parts: ["Complète par un nombre entier : " + M("\\sqrt{" + k * k * c + "} = \\ldots \\cdot \\sqrt{" + c + "}"), "Complète par un nombre entier : " + M(kc + "\\sqrt[3]{\\ldots} = \\sqrt[3]{" + kc ** 3 * dc + "}"), "Encadre " + M("\\sqrt{" + n + "}") + " entre deux nombres décimaux au dixième près. Justifie.", "Encadre " + M("\\sqrt[3]{" + m + "}") + " entre deux nombres entiers consécutifs. Justifie."],
      sol: [M("\\sqrt{" + k * k * c + "} = \\sqrt{" + k * k + "} \\cdot \\sqrt{" + c + "} = " + k + "\\sqrt{" + c + "}") + " : il faut " + M(k) + ".", M(kc + "\\sqrt[3]{" + dc + "} = \\sqrt[3]{" + kc ** 3 + " \\cdot " + dc + "} = \\sqrt[3]{" + kc ** 3 * dc + "}") + " : il faut " + M(dc) + ".",
        M(N(lo) + "^2 = " + N(r6(lo * lo)) + " < " + n + " < " + N(r6(hi * hi)) + " = " + N(hi) + "^2") + ", donc " + M(N(lo) + " < \\sqrt{" + n + "} < " + N(hi)) + ".", M(c0 + "^3 = " + c0 ** 3 + " < " + m + " < " + (c0 + 1) ** 3 + " = " + (c0 + 1) + "^3") + ", donc " + M(c0 + " < \\sqrt[3]{" + m + "} < " + (c0 + 1)) + "."],
      chk: [["eq", "\\sqrt{" + k * k * c + "}", k + "\\sqrt{" + c + "}"], ["eq", kc + "\\sqrt[3]{" + dc + "}", "\\sqrt[3]{" + kc ** 3 * dc + "}"], ["lt", N(r6(lo * lo)), n], ["lt", n, N(r6(hi * hi))], ["lt", c0 ** 3, m], ["lt", m, (c0 + 1) ** 3]] }; };
  const intrusQ = () => { const T = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), v = T[2], s = R.int(10, v * v - 10), kk = R.int(2, 5);
    const eq1 = mix([["\\sqrt{" + v * v + "}", v], ["\\left(\\sqrt{" + v + "}\\right)^2", v], ["\\sqrt[3]{" + N(v ** 3) + "}", v], ["\\sqrt{" + (v * v - s) + " + " + s + "}", "\\sqrt{" + v * v + "} = " + v], ["\\frac{\\sqrt{" + v * v * kk * kk + "}}{" + kk + "}", "\\frac{" + v * kk + "}{" + kk + "} = " + v]]).slice(0, 3), in1 = ["\\sqrt{" + T[0] ** 2 + "} + \\sqrt{" + T[1] ** 2 + "}", T[0] + " + " + T[1] + " = " + (T[0] + T[1])];
    let p; do p = R.int(4, 14); while (p % 3 === 0); const per = N(Math.floor(p / 3)) + "{,}\\overline{" + (p % 3) * 3 + "}";
    const eq2 = [[per, "\\frac{" + p + "}{3}", "\\frac{" + p + "}{3}"]].concat(mix([["\\frac{\\sqrt{" + p * p + "}}{3}", "\\frac{" + p + "}{3}"], ["\\sqrt{\\frac{" + p * p + "}{9}}", "\\frac{" + p + "}{3}"], ["\\frac{" + 2 * p + "}{6}", "\\frac{" + p + "}{3}"], ["\\frac{\\sqrt{" + 2 * p * p + "}}{\\sqrt{18}}", "\\sqrt{\\frac{" + 2 * p * p + "}{18}} = \\sqrt{\\frac{" + p * p + "}{9}} = \\frac{" + p + "}{3}"]]).slice(0, 2));
    const in2 = pk([["\\frac{" + (p + 2) + "}{5}", "\\frac{" + (p + 2) + "}{5} \\neq \\frac{" + p + "}{3}"], ["\\sqrt{\\frac{" + p + "}{3}}", "\\sqrt{\\frac{" + p + "}{3}} \\neq \\frac{" + p + "}{3}"], ["\\frac{\\sqrt{" + p + "}}{3}", "\\frac{\\sqrt{" + p + "}}{3} \\neq \\frac{" + p + "}{3}"]]);
    const s1 = mix(eq1.concat([in1])), s2 = mix(eq2.concat([in2])), sh = (x) => M(x[0] + " = " + x[1]);
    return { id: "rac", also: ["racprop", "fracconv"], d: 2, titre: "Trouver l'intrus", q: "Dans chaque série, un nombre n'est pas égal aux trois autres. Coche cet intrus et justifie par le calcul.",
      parts: [opts(s1.map((x) => M(x[0]))), opts(s2.map((x) => M(x[0])))],
      sol: [eq1.map(sh).join(" ; ") + " ; intrus : <b>" + M(in1[0]) + "</b>, car " + M(in1[1] + " \\neq " + v) + " (la racine d'une somme n'est pas la somme des racines).", eq2.map((x) => M(x[0] + " = " + x[1])).join(" ; ") + " ; intrus : <b>" + M(in2[0]) + "</b> (" + M(in2[1]) + ")."],
      chk: eq1.map((x) => ["eq", x[0], v]).concat([["ne", in1[0], v]], eq2.slice(1).map((x) => ["eq", x[0], p / 3]), [["ne", in2[0], p / 3]]) }; };
  const sciQ = () => { for (;;) { const u = pk([15, 25, 35, 45, 12, 75]), w = pk([2, 4, 6, 8]), m = R.int(5, 8), n = R.int(5, 8), a = pk([12, 30, 25, 16, 18, 24]), b = pk([3, 4, 5, 6]), c = pk([2, 4, 5, 6, 8, 9]), p = R.int(3, 12), q = R.int(2, 6), k = R.int(2, 9); if ((a * b) % c) continue; const ab = (a * b) / c;
      const e1 = decS(u, m) + " \\cdot " + N(w * 10 ** n), e2 = "\\frac{" + a + " \\cdot 10^{" + p + "} \\cdot " + b + " \\cdot 10^{-" + q + "}}{" + c + " \\cdot 10^{" + k + "}}", r1 = sciI(u * w, n - m), r2 = sciI(ab, p - q - k);
      return { id: "sci", also: ["puiss"], d: 2, titre: "Notation scientifique", q: "Calcule et donne le résultat en notation scientifique.", parts: [M(e1), M(e2)],
        sol: [M(e1 + " = " + u + " \\cdot 10^{-" + m + "} \\cdot " + w + " \\cdot 10^{" + n + "} = " + u * w + " \\cdot 10^{" + (n - m) + "} = " + r1) + ".", M(e2 + " = \\frac{" + a + " \\cdot " + b + "}{" + c + "} \\cdot 10^{" + p + " - " + q + " - " + k + "} = " + ab + " \\cdot 10^{" + (p - q - k) + "} = " + r2) + "."],
        chk: [["eq", e1, r1], ["eq", e2, r2]] }; } };
  const racC = () => { for (let t = 0; t < 400; t++) {
      const k = R.int(2, 4), dv = k + R.int(1, 9) / 10, nS = R.int(k * k + 1, (k + 1) ** 2 - 1), nC = R.int(k ** 3 + 1, (k + 1) ** 3 - 1), qd0 = pk([3, 6, 7, 8, 9]), pn = R.int(k * qd0 + 1, (k + 1) * qd0 - 1);
      if (gcd(pn, qd0) !== 1) continue;
      const items = [{ t: N(dv), v: dv }, { t: "\\sqrt{" + nS + "}", v: Math.sqrt(nS), j: "s", n: nS }, { t: "\\frac{" + pn + "}{" + qd0 + "}", v: pn / qd0 }, { t: "\\sqrt[3]{" + nC + "}", v: Math.cbrt(nC), j: "c", n: nC }];
      const vs = items.map((x) => x.v).sort((a, b) => a - b); if (vs.some((v, i) => i && v - vs[i - 1] < 0.04)) continue;
      const just = (x) => { if (!x.j) return x.t === N(x.v) ? M(x.t) + " est déjà un nombre décimal" : M(x.t + " \\approx " + A(x.v, 2)); /* 24.11 : plus de « 2,4 ≈ 2,4 » */ const lo = Math.floor(x.v * 10) / 10, e = x.j === "s" ? 2 : 3;
        return M(N(lo) + "^" + e + " = " + N(r6(lo ** e)) + " < " + x.n + " < " + N(r6((lo + 0.1) ** e)) + " = " + N(r6(lo + 0.1)) + "^" + e) + " : " + M(x.t) + " est entre " + M(N(lo)) + " et " + M(N(r6(lo + 0.1)));
      };
      const ord = items.slice().sort((a, b) => a.v - b.v);
      return { id: "rac", also: ["racprop", "fracconv"], d: 3, titre: "Comparer des nombres",
        q: "Range ces nombres dans l'ordre croissant, sans calculatrice. Justifie.", parts: [M(mix(items).map((x) => x.t).join(" \\; ; \\; "))],
        sol: [items.map(just).join(" ; ") + ".<br>" + M(ord.map((x) => x.t).join(" < "))] }; } return null; };

  // ★★ 5. Équations et identités sans calculatrice.
  const verifQ = () => { for (;;) { const t = pk([-3, -2, -1, 2, 3]), p = R.nz(-5, 5), base = t * (t + p); if (!base) continue; const ds = []; for (let q = -6; q <= 6; q++) if (Math.abs(q) > 1 && base % q === 0) ds.push(q); if (!ds.length) continue;
      const q = pk(ds), yes = R.rand() < 0.5; let s = base / q - t; if (!yes) s += R.nz(-2, 2); if (!s) continue; const lhs = t ** 3 + p * t * t, rhs = q * t * (t + s); if (!yes && lhs === rhs) continue;
      const a = R.int(2, 6), b = R.int(1, 9), eqL = P([0, 0, p, 1]), eqR = q + "x(" + L(1, s) + ")";
      return { id: "eqverif", also: ["valnum", "idrem"], d: 2, titre: "Vérifier et compléter", q: "",
        parts: ["Est-ce que " + M(par(t)) + " est une solution de l'équation " + M(eqL + " = " + eqR) + " ? Justifie (une réponse sans justification ne vaut rien).", "Complète pour que l'égalité soit vraie pour tout nombre " + M("x") + " : " + M(a * a + "x^2 + " + 2 * a * b + "x + \\ldots = (\\ldots x + \\ldots)^2")],
        sol: ["Membre de gauche : " + M(par(t) + "^3 " + sg(p) + " \\cdot " + par(t) + "^2 = " + t ** 3 + " " + sg(p * t * t) + " = " + lhs) + " ; membre de droite : " + M(q + " \\cdot " + par(t) + " \\cdot (" + par(t) + " " + sg(s) + ") = " + q + " \\cdot " + par(t) + " \\cdot " + par(t + s) + " = " + rhs) + ". " + (lhs === rhs ? "<b>Oui</b>, les deux membres sont égaux : " + M(t) + " est solution." : "<b>Non</b> : " + M(lhs + " \\neq " + rhs) + ", donc " + M(t) + " n'est pas solution."),
          M(a * a + "x^2 + " + 2 * a * b + "x + " + b * b + " = (" + a + "x + " + b + ")^2") + " : le double produit " + M("2 \\cdot " + a + "x \\cdot " + b + " = " + 2 * a * b + "x") + " donne " + M(b) + "."],
        chk: [[lhs === rhs ? "eq" : "ne", eqL, eqR, { x: t }], ["eq", a * a + "x^2 + " + 2 * a * b + "x + " + b * b, "(" + a + "x + " + b + ")^2"]] }; } };
  const identQ = () => { const a = R.int(2, 7), b = R.int(2, 9), c = pk([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5]), k = R.int(2, 9), a3 = R.int(2, 6), b3 = R.int(1, 9);
    return { id: "idrem", also: ["factor"], d: 2, titre: "Compléter des identités", q: "Complète pour que chaque égalité soit vraie pour tous les nombres " + M("x") + " et " + M("y") + ".",
      parts: [M("(" + a + "x - \\ldots)^2 = \\ldots - " + 2 * a * b + "xy + \\ldots"), M("(\\ldots - " + N(c) + ")(\\ldots + " + N(c) + ") = " + k * k + "x^2 - \\ldots"), M(a3 * a3 + "x^2 - \\ldots + " + b3 * b3 + " = (\\ldots - \\ldots)^2")],
      sol: [M("(" + a + "x - " + b + "y)^2 = " + a * a + "x^2 - " + 2 * a * b + "xy + " + b * b + "y^2") + " (le double produit " + M("2 \\cdot " + a + "x \\cdot " + b + "y") + " donne " + M(b + "y") + ").", M("(" + k + "x - " + N(c) + ")(" + k + "x + " + N(c) + ") = " + k * k + "x^2 - " + N(r6(c * c))) + ".", M(a3 * a3 + "x^2 - " + 2 * a3 * b3 + "x + " + b3 * b3 + " = (" + a3 + "x - " + b3 + ")^2") + " (ou " + M("(" + b3 + " - " + a3 + "x)^2") + ")."],
      chk: [["eq", "(" + a + "x - " + b + "y)^2", a * a + "x^2 - " + 2 * a * b + "xy + " + b * b + "y^2"], ["eq", "(" + k + "x - " + N(c) + ")(" + k + "x + " + N(c) + ")", k * k + "x^2 - " + N(r6(c * c))], ["eq", a3 * a3 + "x^2 - " + 2 * a3 * b3 + "x + " + b3 * b3, "(" + a3 + "x - " + b3 + ")^2"]] }; };
  const FOR = [["V = \\frac{2}{3}\\pi r^2 h", "r", "r = \\sqrt{\\frac{3V}{2\\pi h}}", 1], ["A = \\frac{(B + b) \\cdot h}{2}", "b", "b = \\frac{2A}{h} - B"], ["E = \\frac{m v^2}{2}", "v", "v = \\sqrt{\\frac{2E}{m}}", 1], ["V = \\frac{4}{3}\\pi r^3", "r", "r = \\sqrt[3]{\\frac{3V}{4\\pi}}", 1], ["A = 2\\pi r^2 + 2\\pi r h", "h", "h = \\frac{A - 2\\pi r^2}{2\\pi r}"], ["V = \\frac{\\pi r^2 h}{3}", "r", "r = \\sqrt{\\frac{3V}{\\pi h}}", 1], ["P = 2L + 2l", "l", "l = \\frac{P - 2L}{2}"], ["V = \\frac{a^3}{6\\sqrt{2}}", "a", "a = \\sqrt[3]{6\\sqrt{2} \\cdot V}", 1], ["A = \\frac{D \\cdot d}{2}", "d", "d = \\frac{2A}{D}"], ["V = \\pi r^2 h", "h", "h = \\frac{V}{\\pi r^2}"]];
  const formQ = () => { let L0; do L0 = mix(FOR).slice(0, 3); while (L0.filter((f) => f[3]).length < 2); return { id: "formule", also: ["eq1"], d: 2, titre: "Transformer une formule", q: "Isole la lettre demandée (toutes les grandeurs sont positives).", parts: L0.map((f) => M(f[1]) + " dans " + M(f[0])), sol: L0.map((f) => M(f[2]) + "."), chk: L0.map((f) => ["iso", f[0], f[2]]) }; };
  const eq2Q = () => { const k = R.nz(-9, 9), a = R.int(2, 7), b = R.int(1, 9), g = gcd(a, b), aa = a / g, bb = b / g, p = R.nz(-6, 6), c1 = R.int(2, 5); let c2; do c2 = R.nz(-7, 7); while (c2 === -p * c1);
    const e3 = "(" + L(1, -p) + ")(" + L(c1, c2) + ")";
    return { id: "eq2fact", also: ["eq2", "factor"], d: 2, titre: "Équations du 2e degré", q: "Résous par factorisation.", parts: [M(P([0, -k, 1]) + " = 0"), M(P([-bb * bb, 0, aa * aa]) + " = 0"), M(e3 + " = 0")],
      sol: [M("x(" + L(1, -k) + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + k) + " ; " + M(S([0, k].sort((u, v) => u - v))) + ".", M("(" + L(aa, -bb) + ")(" + L(aa, bb) + ") = 0") + " ; " + M(S([qr(-bb, aa), qr(bb, aa)])) + ".", "Un produit est nul si un facteur est nul : " + M("x = " + p) + " ou " + M(c1 + "x = " + -c2) + " ; " + M(S([[p, 1], qr(-c2, c1)].sort((u, v) => u[0] / u[1] - v[0] / v[1]))) + "."],
      chk: [["eq", P([0, -k, 1]), 0, { x: k }], ["eq", P([-bb * bb, 0, aa * aa]), 0, { x: bb / aa }], ["eq", e3, 0, { x: p }], ["eq", e3, 0, { x: -c2 / c1 }]] }; };

  // ★★★ 6. Problèmes : calcul littéral sur une figure, équation, π ≈ 3.
  const cadreQ = () => { const a = R.int(2, 5), x0 = R.int(6, 20), A0 = 4 * a * x0 + 4 * a * a, o = pk([["Une photo carrée de côté " + M("x") + " cm est collée au centre d'un carton carré ; il reste tout autour une bordure de " + Q(a, "cm") + " de large.", "la bordure", "de la photo", "cm"], ["Un bassin carré de côté " + M("x") + " m est entouré d'une allée de " + Q(a, "m") + " de large.", "l'allée", "du bassin", "m"], ["Un tableau carré de côté " + M("x") + " cm est entouré d'un cadre de " + Q(a, "cm") + " de large.", "le cadre", "du tableau", "cm"]]), res = L(4 * a, 4 * a * a);
    return { id: "litelab", also: ["idrem", "probeq"], d: 3, titre: "Aire d'une bordure", q: o[0], parts: ["Exprime l'aire de " + o[1] + " en fonction de " + M("x") + " (expression réduite).", "Pour quelle valeur de " + M("x") + " l'aire de " + o[1] + " vaut-elle " + Q(A0, o[3] + "^2") + " ? Pose une équation et résous-la.", "Quelle est alors l'aire " + o[2] + " ?"],
      sol: ["Grand carré moins petit carré : " + M("(x + " + 2 * a + ")^2 - x^2 = x^2 + " + 4 * a + "x + " + 4 * a * a + " - x^2 = " + res) + " (" + o[3] + "²).", M(res + " = " + A0) + ", " + M(4 * a + "x = " + (A0 - 4 * a * a)) + ", " + M("x = " + x0) + " (" + o[3] + ").", M(x0 + "^2 = " + x0 * x0) + " " + o[3] + "²."],
      chk: [["eq", "(x + " + 2 * a + ")^2 - x^2", res], ["eq", res, A0, { x: x0 }]] }; };
  const carreQ = () => { for (;;) { const a = pk([2, 3, 4]), half = a === 3 && R.rand() < 0.5, x0 = R.int(2, 9) + (half ? 0.5 : 0), b = R.int(1, 9), d = (a - 1) * x0 + b; if (!Number.isInteger(d) || d > 30) continue; const s = a * x0 + b, res = P([b * d, a * d + b, a]), lieu = pk(["Un potager", "Un enclos", "Un parc"]);
      return { id: "litelab", also: ["distrib", "probeq"], d: 3, titre: "Le rectangle qui est un carré", q: lieu + " rectangulaire mesure " + M("(" + L(a, b) + ")") + " m sur " + M("(" + L(1, d) + ")") + " m, avec " + M("x > 0") + ".",
        parts: ["Exprime son aire en fonction de " + M("x") + " (expression réduite).", "En réalité, ce rectangle est un carré. Pose une équation et calcule " + M("x") + ".", "Calcule l'aire de ce carré."],
        sol: [M("(" + L(a, b) + ")(" + L(1, d) + ") = " + a + "x^2 + " + a * d + "x + " + b + "x + " + b * d + " = " + res) + " (m²).", "Les deux côtés sont égaux : " + M(L(a, b) + " = " + L(1, d)) + ", " + (a - 1 === 1 ? "" : M((a - 1) + "x = " + (d - b)) + ", ") + M("x = " + N(x0)) + ".", "Côté : " + M(a + " \\cdot " + N(x0) + " + " + b + " = " + N(s)) + " m ; aire : " + M(N(s) + "^2 = " + N(s * s)) + " m²."],
        chk: [["eq", "(" + L(a, b) + ")(" + L(1, d) + ")", res], ["eq", L(a, b), L(1, d), { x: x0 }], ["eq", res, N(s * s), { x: x0 }]] }; } };
  const piscineQ = () => { const a = R.int(2, 9), x0 = pk([4, 8, 12]), P0 = 4.5 * x0 + 2 * a, A0 = x0 * (x0 + a) + (3 * x0 * x0) / 8, per = "\\frac{9}{2}x + " + 2 * a;
    return { id: "litelab", also: ["disque", "eq1"], d: 3, titre: "La piscine", q: "Une piscine est formée d'un rectangle de " + M("(x + " + a + ")") + " m sur " + M("x") + " m, prolongé sur un de ses petits côtés (celui de " + M("x") + " m) par un demi-disque de diamètre " + M("x") + " m. Utilise " + M("\\pi = 3") + ".",
      parts: ["Fais un croquis, puis exprime le périmètre de la piscine en fonction de " + M("x") + " (expression réduite).", "Pour quelle valeur de " + M("x") + " le périmètre vaut-il " + Q(P0, "m") + " ?", "Calcule alors l'aire de la piscine."],
      sol: ["Deux longueurs, une largeur et un demi-cercle : " + M("2(x + " + a + ") + x + \\frac{\\pi x}{2} = 2x + " + 2 * a + " + x + \\frac{3x}{2} = " + per) + " (m).", M(per + " = " + P0) + ", " + M("\\frac{9}{2}x = " + (P0 - 2 * a)) + ", " + M("x = " + (P0 - 2 * a) + " \\cdot \\frac{2}{9} = " + x0) + " m.", "Rectangle : " + M(x0 + " \\cdot " + (x0 + a) + " = " + x0 * (x0 + a)) + " ; demi-disque de rayon " + M(x0 / 2) + " : " + M("\\frac{3 \\cdot " + x0 / 2 + "^2}{2} = " + (3 * x0 * x0) / 8) + ". Aire : " + M(A0) + " m²."],
      chk: [["eq", "2(x + " + a + ") + x + \\frac{3x}{2}", per], ["eq", per, P0, { x: x0 }], ["eq", "x(x + " + a + ") + \\frac{3 \\cdot (x/2)^2}{2}", A0, { x: x0 }]] }; };
  const conePyrQ = () => { for (;;) { const r = pk([2, 3, 4, 5, 6]), h = R.int(2, 9), c = pk([2, 3, 4, 6]), V = r * r * h, H = (3 * V) / (c * c); if (!Number.isInteger(H) || H > 4 * c || H < c || c === r || H % 4) continue;
      return { id: "volmanq", also: ["volcone", "agrand"], d: 3, titre: "Même volume", q: "Un cône a un rayon de " + Q(r, "cm") + " et une hauteur de " + Q(h, "cm") + ". Une pyramide à base carrée de " + Q(c, "cm") + " de côté a le même volume. Utilise " + M("\\pi \\approx 3") + ".",
        parts: ["Calcule le volume du cône.", "Calcule la hauteur de la pyramide.", "Une autre pyramide a aussi le même volume, mais le côté de sa base mesure " + Q(2 * c, "cm") + ". Quelle est sa hauteur ? Justifie sans refaire tout le calcul."],
        sol: [M("V = \\frac{\\pi r^2 h}{3} \\approx \\frac{3 \\cdot " + r * r + " \\cdot " + h + "}{3} = " + V) + " cm³.", M("\\frac{" + c * c + " \\cdot H}{3} = " + V) + ", donc " + M("H = \\frac{3 \\cdot " + V + "}{" + c * c + "} = " + H) + " cm.", "Côté doublé : l'aire de la base est multipliée par " + M("2^2 = 4") + ". Pour garder le même volume, la hauteur est divisée par 4 : " + M(H + " : 4 = " + H / 4) + " cm."],
        chk: [["eq", "\\frac{3 \\cdot " + r * r + " \\cdot " + h + "}{3}", V], ["eq", "\\frac{" + c * c + " \\cdot " + H + "}{3}", V], ["eq", "\\frac{" + 4 * c * c + " \\cdot " + H / 4 + "}{3}", V]] }; } };

  // ★★★ 7. Prouver avec le calcul littéral.
  const progQ = () => { for (;;) { const a = R.int(2, 5), m = R.int(2, 9), b = a * m, c = R.int(1, 9), k = pk([1, 2, 3]), d = m - c, n0 = R.int(3, 15), Rf = (k + 1) * n0 + d; if (!d || Rf <= 0) continue;
      const kw = k === 1 ? "le nombre choisi au départ" : k === 2 ? "le double du nombre choisi au départ" : "le triple du nombre choisi au départ", res = L(k + 1, d, "n");
      return { id: "litelab", also: ["reduire", "eq1"], d: 3, titre: "Le jeu de calcul", q: "Voici un jeu : <ol class=\"small\"><li>choisis un nombre entier ;</li><li>multiplie-le par " + M(a) + " ;</li><li>ajoute " + M(b) + " au résultat ;</li><li>divise le résultat par " + M(a) + " ;</li><li>soustrais " + M(c) + " au résultat ;</li><li>ajoute " + kw + " : c'est le résultat final.</li></ol>",
        parts: [who() + " obtient " + M(Rf) + " comme résultat final. Quel nombre a été choisi au départ ? Justifie.", "Exprime le résultat final en fonction du nombre de départ " + M("n") + " (expression réduite).", "Explique comment retrouver, à coup sûr, le nombre de départ à partir de n'importe quel résultat final."],
        sol: ["Avec b) : " + M(res + " = " + Rf) + ", " + M((k + 1) + "n = " + (Rf - d)) + ", " + M("n = " + n0) + ". (On peut aussi remonter les étapes.)", M("\\frac{" + a + "n + " + b + "}{" + a + "} - " + c + " + " + (k === 1 ? "" : k) + "n = n + " + m + " - " + c + " + " + (k === 1 ? "" : k) + "n = " + res) + ".", "On " + (d > 0 ? "soustrait " + d : "ajoute " + -d) + " au résultat final, puis on divise par " + (k + 1) + "."],
        chk: [["eq", "\\frac{" + a + "n + " + b + "}{" + a + "} - " + c + " + " + k + "n", res], ["eq", res, Rf, { n: n0 }]] }; } };
  const periQ = () => { for (;;) { const m = pk([3, 4, 5]), a1 = R.int(1, 4), a2 = R.int(1, 4), b1 = R.int(-3, 9), b2 = R.int(-3, 9), s = R.int(1, 3), t = R.int(1, 5), a3 = m * s - a1 - a2, b3 = m * t - b1 - b2; if (a3 < 1 || a3 > 5 || b3 < -5 || b3 > 12) continue;
      const sd = [[a1, b1], [a2, b2], [a3, b3]], x0 = R.int(3, 12), len = sd.map(([u, v]) => u * x0 + v), tot = len.reduce((u, v) => u + v); if (len.some((l) => l <= 0 || 2 * l >= tot)) continue;
      const P0 = m * (s * x0 + t), ex = sd.map(([u, v]) => "(" + L(u, v) + ")"), res = L(m * s, m * t);
      return { id: "litelab", also: ["reduire"], d: 3, titre: "Un périmètre toujours multiple de " + m, q: "Les côtés d'un triangle mesurent " + ex.map((e) => M(e)).join(", ").replace(/, ([^,]*)$/, " et $1") + " cm, où " + M("x") + " est un nombre entier (assez grand pour que le triangle existe).",
        parts: ["Exprime le périmètre en fonction de " + M("x") + " (expression réduite).", "Prouve que ce périmètre est toujours un multiple de " + M(m) + ".", "Pour quelle valeur de " + M("x") + " le périmètre vaut-il " + Q(P0, "cm") + " ?"],
        sol: [M(ex.join(" + ") + " = " + res) + ".", M(res + " = " + m + "(" + L(s, t) + ")") + " : comme " + M("x") + " est entier, " + M(L(s, t)) + " est entier, donc le périmètre est " + M(m) + " fois un entier.", M(res + " = " + P0) + ", " + M((m * s) + "x = " + (P0 - m * t)) + ", " + M("x = " + x0) + "."],
        chk: [["eq", ex.join(" + "), res], ["eq", res, m + "(" + L(s, t) + ")"], ["eq", res, P0, { x: x0 }]] }; } };
  const carresQ = () => { const k = R.int(2, 6), f = R.int(0, 2);
    const B = [["Montre que la somme de 3 nombres entiers consécutifs est toujours un multiple de 3.", "Avec " + M("n") + ", " + M("n + 1") + ", " + M("n + 2") + " : " + M("n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)") + ", un multiple de 3.", ["n + (n + 1) + (n + 2)", "3(n + 1)"]],
      ["Montre que la somme de 5 nombres entiers consécutifs est toujours un multiple de 5.", "Avec " + M("n") + " à " + M("n + 4") + " : " + M("n + (n + 1) + (n + 2) + (n + 3) + (n + 4) = 5n + 10 = 5(n + 2)") + ", un multiple de 5.", ["n + (n + 1) + (n + 2) + (n + 3) + (n + 4)", "5(n + 2)"]],
      ["Montre que la différence des carrés de deux nombres entiers consécutifs est toujours un nombre impair.", M("(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1") + " : un nombre pair plus 1, donc impair.", ["(n + 1)^2 - n^2", "2n + 1"]]][f];
    return { id: "idrem", also: ["litelab"], d: 3, titre: "Prouver avec le calcul littéral", q: "",
      parts: ["Montre que, pour tout nombre entier " + M("n") + ", " + M("(n + " + k + ")^2 - (n - " + k + ")^2") + " est un multiple de " + M(4 * k) + ".", B[0]],
      sol: [M("n^2 + " + 2 * k + "n + " + k * k + " - (n^2 - " + 2 * k + "n + " + k * k + ") = " + 4 * k + "n") + " : c'est " + M(4 * k) + " fois un entier.", B[1]],
      chk: [["eq", "(n + " + k + ")^2 - (n - " + k + ")^2", 4 * k + "n"], ["eq", B[2][0], B[2][1]]] }; };
  const carreParfQ = () => { const k = R.int(1, 5), n1 = R.int(4, 12), n2 = R.int(13, 30), fx = (n) => M("(" + n + " - " + k + ")(" + n + " + " + k + ") + " + k * k + " = " + (n - k) + " \\cdot " + (n + k) + " + " + k * k + " = " + n * n + " = " + n + "^2");
    return { id: "idrem", also: ["litelab"], d: 3, titre: "Toujours un carré", q: "On choisit un nombre entier " + M("n") + " plus grand que " + M(k) + ". On multiplie le nombre qui le précède de " + M(k) + " par celui qui le suit de " + M(k) + ", puis on ajoute " + M(k * k) + ".",
      parts: ["Fais le calcul pour " + M("n = " + n1) + ", puis pour " + M("n = " + n2) + ". Que remarques-tu ?", "Prouve que le résultat est toujours le carré du nombre choisi."],
      sol: [fx(n1) + " ; " + fx(n2) + ". On obtient le carré du nombre choisi.", M("(n - " + k + ")(n + " + k + ") + " + k * k + " = n^2 - " + k * k + " + " + k * k + " = n^2") + " (identité " + M("(a - b)(a + b) = a^2 - b^2") + ")."],
      chk: [["eq", "(n - " + k + ")(n + " + k + ") + " + k * k, "n^2"]] }; };

  // =============== PARTIE 2 · calculatrice ===============
  // ★ 8. Résoudre des équations.
  const resQ = () => { for (;;) { const b = pk([2, 3, 4, 5, 6]), e = pk([2, 3, 4, 5, 6]), x0 = R.int(-5, 9), a = R.int(-6, 8), c = R.int(1, 4), d = R.int(-7, 7); if (b === e) continue;
      const f = qs(qr(x0 + a, b), qr(c * x0 - d, e)); if (f[1] !== 1) continue; const Lc = (b * e) / gcd(b, e), ca = Lc / b, ce = Lc / e; if (ca - ce * c === 0) continue;
      const k = R.int(2, 5), u = R.int(2, 5), v = R.int(1, 7), none = R.rand() < 0.5, w = none ? pk([-1, 1]) * R.int(1, 9) : -k * v; if (none && w === -k * v) continue;
      const e1 = "\\frac{" + L(1, a) + "}{" + b + "} - \\frac{" + L(c, -d) + "}{" + e + "}", e2 = k + "(" + L(u, -v) + ")", e2r = P([w, k * u]);
      return { id: "eqfrac", also: ["eq1"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(e1 + " = " + f[0]), M(e2 + " = " + e2r)],
        sol: [M("\\cdot " + Lc) + " : " + M((ca === 1 ? "" : ca) + "(" + L(1, a) + ") - " + (ce === 1 ? "" : ce) + "(" + L(c, -d) + ") = " + Lc * f[0]) + ", " + M(P([ca * a + ce * d, ca - ce * c]) + " = " + Lc * f[0]) + ", " + M(S([x0])) + ".", M(P([-k * v, k * u]) + " = " + e2r + "\\ \\Rightarrow\\ " + -k * v + " = " + w) + (none ? " : égalité fausse, " + M("S = \\emptyset") + " (aucune solution)." : " : toujours vrai, " + M("S = \\mathbb{R}") + " (tous les nombres sont solutions).")],
        chk: [["eq", e1, f[0], { x: x0 }], [none ? "ne" : "eq", e2, e2r]] }; } };
  const res2Q = () => { for (;;) { const a = pk([2, 3, 4]), c = pk([3, 5, 6]), e = pk([4, 6, 12]), b = R.int(1, 6), d = R.int(1, 8); if (a === c || c === e || a === e) continue;
      const Lc = [a, c, e].reduce((m, x) => (m * x) / gcd(m, x)), co = Lc / a + Lc / c - Lc / e, cst = (Lc / e) * d + (Lc / c) * b; if (!co) continue; const sol = qr(cst, co); if (sol[1] === 1 && Math.abs(sol[0]) < 2) continue;
      const p = R.int(2, 5), q = R.int(2, 4), r = R.int(1, 6), s = R.int(2, 4), t = R.int(1, 5), x1 = R.int(-4, 6); if (p * q - s === 0) continue; const u = p * q * x1 - p * r - s * x1 - s * t;
      const e1 = "\\frac{x}{" + a + "} + \\frac{" + L(1, -b) + "}{" + c + "}", e1r = "\\frac{" + L(1, d) + "}{" + e + "}", e2 = p + "(" + L(q, -r) + ") - " + s + "(" + L(1, t) + ")";
      return { id: "eqfrac", also: ["eq1"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(e1 + " = " + e1r), M(e2 + " = " + u)],
        sol: [M("\\cdot " + Lc) + " : " + M((Lc / a) + "x + " + Lc / c + "(" + L(1, -b) + ") = " + (Lc / e === 1 ? "" : Lc / e) + "(" + L(1, d) + ")") + ", " + M(co + "x = " + cst) + ", " + M(S([sol])) + ".", M(P([-p * r, p * q]) + " - " + (s === 1 ? "" : s) + "x - " + s * t + " = " + u) + ", " + M(P([-p * r - s * t, p * q - s]) + " = " + u) + ", " + M(S([x1])) + "."],
        chk: [["eq", e1, e1r, { x: sol[0] / sol[1] }], ["eq", e2, u, { x: x1 }]] }; } };
  const res3Q = () => { for (;;) { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(1, 5), d = R.nz(-9, 9); if (a === b) continue; const s1 = qr(b * c + d, b - a); if (s1[1] > 9 || (s1[1] === 1 && Math.abs(s1[0]) < 2)) continue;
      const p = R.int(2, 9), q = R.int(1, 9), r = pk([3, 4, 5, 7]), w = 2 * r, u = R.int(1, 6), v = R.int(1, 9), x1 = R.int(-5, 8), sw = 2 * (p * x1 - q) - (u * x1 + v); if (2 * p - u === 0 || sw % w) continue; const s = sw / w; if (!s) continue;
      const ea = "x(" + L(1, -a) + ") - x^2", ear = b + "(" + c + " - x) " + sg(d), eb = "\\frac{" + L(p, -q) + "}{" + r + "} " + (s > 0 ? "- " + s : "+ " + -s), ebr = "\\frac{" + L(u, v) + "}{" + w + "}";
      return { id: "eqfrac", also: ["eq1", "distrib"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(ea + " = " + ear), M(eb + " = " + ebr)],
        sol: [M("x^2 - " + a + "x - x^2 = " + (b * c) + " - " + b + "x " + sg(d)) + ", " + M("-" + a + "x + " + b + "x = " + (b * c + d)) + ", " + M((b - a === 1 ? "" : b - a === -1 ? "-" : b - a) + "x = " + (b * c + d)) + " : " + M(S([s1])) + " (les " + M("x^2") + " s'éliminent).", M("\\cdot " + w) + " : " + M("2(" + L(p, -q) + ") " + (s > 0 ? "- " + s * w : "+ " + -s * w) + " = " + L(u, v)) + ", " + M((2 * p - u === 1 ? "" : 2 * p - u === -1 ? "-" : 2 * p - u) + "x = " + (2 * q + s * w + v)) + ", " + M(S([x1])) + "."],
        chk: [["eq", ea, ear, { x: s1[0] / s1[1] }], ["eq", eb, ebr, { x: x1 }]] }; } };

  // ★ 9. Pythagore : énoncé, réciproque, contraposée.
  const pythQcm = () => { const lt = mix(["R", "K", "E", "T", "M", "S", "U"]).slice(0, 3), [P1, Rr, P3] = lt, a = R.int(8, 30) / 10, b = R.int(15, 45) / 10, c2 = r6(a * a + b * b);
    return { id: "pyth", also: ["pythrec"], d: 2, titre: "Pythagore", q: "Pour chaque énoncé, mets une croix devant la proposition correcte.",
      parts: ["Dans un triangle rectangle, le carré de l'hypoténuse est égal :" + opts(mix(["au carré de la somme des deux autres côtés", "à la somme des carrés des deux autres côtés", "au produit des deux autres côtés", "à la somme des deux autres côtés"])),
        "Si le triangle " + M(P1 + Rr + P3) + " est rectangle en " + M(Rr) + ", alors :" + opts(mix([M(P1 + P3 + "^2 = " + P1 + Rr + "^2 + " + Rr + P3 + "^2"), M(P1 + Rr + "^2 = " + P1 + P3 + "^2 + " + Rr + P3 + "^2"), M(Rr + P3 + "^2 = " + P1 + P3 + "^2 + " + P1 + Rr + "^2"), M(P1 + P3 + "^2 = " + P1 + Rr + "^2 - " + Rr + P3 + "^2")])),
        "Dans le triangle " + M("XYZ") + ", " + M("XY = " + N(a)) + " m, " + M("YZ = " + N(b)) + " m et " + M("XZ = \\sqrt{" + N(c2) + "}") + " m. Alors :" + opts(mix(["les segments " + M("[XY]") + " et " + M("[YZ]") + " sont perpendiculaires", "les segments " + M("[XZ]") + " et " + M("[YZ]") + " sont perpendiculaires", "le triangle n'est pas rectangle", "le triangle est rectangle en " + M("Z")]))],
      sol: ["<b>À la somme des carrés des deux autres côtés.</b>", "<b>" + M(P1 + P3 + "^2 = " + P1 + Rr + "^2 + " + Rr + P3 + "^2") + "</b> : l'hypoténuse " + M("[" + P1 + P3 + "]") + " est en face de l'angle droit.", "<b>" + M("[XY]") + " et " + M("[YZ]") + " sont perpendiculaires</b> : " + M(N(a) + "^2 + " + N(b) + "^2 = " + N(c2) + " = XZ^2") + ", donc (réciproque de Pythagore) le triangle est rectangle en " + M("Y") + "."],
      chk: [["eq", N(a) + "^2 + " + N(b) + "^2", N(c2)]] }; };
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  const recipQ = () => { for (;;) { const n = R.int(4, 9); let p; do p = R.int(2, n * n - 3); while (Number.isInteger(Math.sqrt(p)) || Number.isInteger(Math.sqrt(n * n - p))); const ok1 = R.rand() < 0.5, q = n * n - p - (ok1 ? 0 : pk([1, 2])); if (q < 2 || Number.isInteger(Math.sqrt(q))) continue;
      const [V1, V2, V3] = mix(["A", "B", "C"]), t = pk(TRI.slice(0, 5)), k = pk([0.5, 1.5, 2.5, 0.2, 0.4]), ok2 = R.rand() < 0.5, sd = [r6(t[0] * k), r6(t[1] * k), r6(t[2] * k + (ok2 ? 0 : pk([-0.1, 0.1, 0.2])))], c2 = r6(sd[0] ** 2 + sd[1] ** 2), h2 = r6(sd[2] ** 2);
      const st = (x) => "Par la " + x[0] + " du théorème de Pythagore, le triangle " + (x[1] ? "est rectangle en " + M("F") : "n'est pas rectangle");
      return { id: "pythrec", also: ["pyth", "rac"], d: 2, titre: "Rectangle ou pas ?", q: "",
        parts: ["Le triangle " + M(V1 + V2 + V3) + " est-il rectangle sachant que " + M(V1 + V2 + " = \\sqrt{" + p + "}") + ", " + M(V1 + V3 + " = \\sqrt{" + q + "}") + " et " + M(V2 + V3 + " = " + n) + " ? Justifie en nommant le théorème utilisé (en toutes lettres).",
          "Le triangle " + M("DEF") + " a pour côtés " + M("DF = " + N(sd[0])) + " cm, " + M("EF = " + N(sd[1])) + " cm et " + M("DE = " + N(sd[2])) + " cm. Coche la bonne réponse et justifie par un calcul." + opts([["réciproque", 1], ["réciproque", 0], ["contraposée", 1], ["contraposée", 0]].map(st))],
        sol: ["Le plus grand côté est " + M("[" + V2 + V3 + "]") + " : " + M(V1 + V2 + "^2 + " + V1 + V3 + "^2 = " + p + " + " + q + " = " + (p + q)) + " et " + M(V2 + V3 + "^2 = " + n * n) + ". " + (ok1 ? "Égalité : par la <b>réciproque</b> du théorème de Pythagore, le triangle est rectangle en " + M(V1) + "." : "Pas d'égalité : par la <b>contraposée</b> du théorème de Pythagore, le triangle n'est pas rectangle.") + " Orthographe exacte : « " + (ok1 ? "réciproque" : "contraposée") + " », « théorème », « Pythagore » (une faute compte).",
          M("DF^2 + EF^2 = " + N(sd[0]) + "^2 + " + N(sd[1]) + "^2 = " + N(c2)) + " et " + M("DE^2 = " + N(h2)) + " : <b>" + st(ok2 ? ["réciproque", 1] : ["contraposée", 0]) + "</b>" + (ok2 ? " (l'angle droit est en face du plus grand côté)." : ".")],
        chk: [[ok1 ? "eq" : "ne", "(\\sqrt{" + p + "})^2 + (\\sqrt{" + q + "})^2", n * n], [ok2 ? "eq" : "ne", N(sd[0]) + "^2 + " + N(sd[1]) + "^2", N(sd[2]) + "^2"]] }; } };
  const hauteurQ = () => { for (;;) { const right = R.rand() < 0.5; let AB, AC, AH, HB;
      if (right) { const k = pk([1.5, 2, 2.5, 3, 3.5, 4, 5]), sw = R.rand() < 0.5; AB = (sw ? 4 : 3) * k; AC = (sw ? 3 : 4) * k; AH = 2.4 * k; HB = (sw ? 3.2 : 1.8) * k; }
      else { const t = pk(TRI.slice(0, 5)), k = pk([0.2, 0.25, 0.4, 0.5]); AH = t[0] * k; HB = t[1] * k; AB = t[2] * k; AC = r6(AH + R.int(15, 60) / 10); }
      [AB, AC, AH, HB] = [AB, AC, AH, HB].map(r6); const CH = Math.sqrt(AC * AC - AH * AH), BC = CH + HB, s2 = r6(AB * AB + AC * AC), dif = s2 - BC * BC; if (!right && Math.abs(dif) < 2) continue;
      return { id: "pythrec", also: ["pyth"], d: 3, titre: "Rectangle ou pas ?", q: "Dans le triangle " + M("ABC") + ", " + M("H") + " est le pied de la hauteur issue de " + M("A") + " (" + M("H") + " est sur " + M("[BC]") + "). On sait que " + M("AC = " + N(AC)) + " cm, " + M("AH = " + N(AH)) + " cm, " + M("HB = " + N(HB)) + " cm et " + M("AB = " + N(AB)) + " cm.",
        parts: ["Fais un croquis à main levée, puis calcule " + M("CH") + " et " + M("BC") + (right ? "." : " (garde les valeurs exactes en mémoire)."), "Le triangle " + M("ABC") + " est-il rectangle en " + M("A") + " ? Justifie."],
        sol: ["Dans le triangle " + M("AHC") + ", rectangle en " + M("H") + " : " + M("CH = \\sqrt{" + N(AC) + "^2 - " + N(AH) + "^2} = \\sqrt{" + N(r6(AC * AC - AH * AH)) + "}" + (right ? " = " + N(r6(CH)) : " \\approx " + A(CH, 2))) + " cm ; " + M("BC = CH + HB " + (right ? "= " + N(r6(BC)) : "\\approx " + A(BC, 2))) + " cm.",
          M("AB^2 + AC^2 = " + N(AB) + "^2 + " + N(AC) + "^2 = " + N(s2)) + " et " + M("BC^2 " + (right ? "= " + N(r6(BC * BC)) : "\\approx " + A(BC * BC, 2))) + ". " + (right ? "Égalité : par la réciproque du théorème de Pythagore, " + M("ABC") + " est rectangle en " + M("A") + "." : "Pas d'égalité : par la contraposée du théorème de Pythagore, " + M("ABC") + " n'est pas rectangle.")],
        chk: [[right ? "eq" : "ne", N(AB) + "^2 + " + N(AC) + "^2", "(\\sqrt{" + N(AC) + "^2 - " + N(AH) + "^2} + " + N(HB) + ")^2"], ["eq", N(AH) + "^2 + " + N(HB) + "^2", N(AB) + "^2"]] }; } };
  const poteauQ = () => { for (;;) { const t = pk([[20, 21, 29], [9, 12, 15], [8, 15, 17], [12, 16, 20], [5, 12, 13], [6, 8, 10]]), s = pk([0.25, 0.4, 0.5, 1]), sw = R.rand() < 0.5, EH = r6((sw ? t[1] : t[0]) * s), DH = r6((sw ? t[0] : t[1]) * s), ED = r6(t[2] * s); if (DH < 4 || DH > 14 || EH < 3 || EH > 18) continue;
      const hm = pk([1, 1.2, 1.5, 2]), Lp = r6(DH + hm), ok = R.rand() < 0.5, EDm = ok ? ED : r6(ED + pk([-0.3, -0.2, 0.2, 0.3])), s2 = r6(EH * EH + DH * DH);
      return { id: "pythrec", also: ["pyth"], d: 3, titre: "Le poteau est-il droit ?", q: "Un poteau " + M("[CD]") + " de " + Q(Lp, "m") + " est planté sur un sol horizontal ; sa base est " + M("C") + ". Une marque " + M("H") + " est peinte sur le poteau, à " + Q(hm, "m") + " de " + M("C") + ". Un géomètre place un laser en " + M("E") + ", à la hauteur de la marque (" + M("(EH)") + " est parallèle au sol), et mesure " + M("EH = " + N(EH)) + " m et " + M("ED = " + N(EDm)) + " m.",
        parts: ["Calcule " + M("DH") + ".", "D'après ces mesures, le poteau est-il perpendiculaire au sol ? Justifie."],
        sol: [M("DH = " + N(Lp) + " - " + N(hm) + " = " + N(DH)) + " m.", M("EH^2 + DH^2 = " + N(EH) + "^2 + " + N(DH) + "^2 = " + N(s2)) + " et " + M("ED^2 = " + N(EDm) + "^2 = " + N(r6(EDm * EDm))) + ". " + (ok ? "Égalité : par la réciproque du théorème de Pythagore, l'angle en " + M("H") + " est droit ; comme " + M("(EH)") + " est parallèle au sol, le poteau est perpendiculaire au sol." : "Pas d'égalité : par la contraposée du théorème de Pythagore, l'angle en " + M("H") + " n'est pas droit : le poteau n'est pas perpendiculaire au sol.")],
        chk: [[ok ? "eq" : "ne", N(EH) + "^2 + " + N(DH) + "^2", N(EDm) + "^2"]] }; } };
  const terrainQ = () => { const t = pk(TRI.slice(0, 4)), m = pk([5, 6, 8, 10, 12]) / (t[2] > 20 ? 2 : 1), a = t[0] * m, b = t[1] * m, c = t[2] * m, mes = R.rand() < 0.5 ? c : c + pk([-0.6, 0.4]), l = R.int(40, 90), w = R.int(20, 60), dg = Math.sqrt(l * l + w * w);
    return { id: "pythrec", also: ["pyth"], d: 3, titre: "Sur le terrain",
      q: "", parts: ["Un géomètre vérifie l'angle d'un terrain : il mesure " + Q(a, "m") + " sur un bord, " + Q(b, "m") + " sur l'autre, et " + Q(mes, "m") + " entre les deux marques. Le coin est-il droit ? Justifie.", "Un terrain rectangulaire mesure " + Q(l, "m") + " sur " + Q(w, "m") + ". Combien de mètres gagne-t-on en le traversant en diagonale plutôt qu'en longeant deux côtés ? (au décimètre)"],
      sol: [M(N(a) + "^2 + " + N(b) + "^2 = " + N(r6(a * a + b * b))) + " et " + M(N(mes) + "^2 = " + N(r6(mes * mes))) + (mes === c ? " : égalité, le coin est droit (réciproque de Pythagore)." : " : pas d'égalité, le coin n'est pas droit (contraposée)."), "Diagonale : " + M("\\sqrt{" + l + "^2 + " + w + "^2} = \\sqrt{" + (l * l + w * w) + "} \\approx " + A(dg, 1)) + " m ; gain : " + M(l + w + " - " + A(dg, 1) + " \\approx " + A(l + w - dg, 1)) + " m."] }; };

  // ★★ 10. Grandeurs, unités, notation scientifique en contexte.
  const losangeQ = () => { const D = 2 * R.int(15, 45), d = 2 * R.int(8, D / 2 - 3), Ar = (D * d) / 2, cote = Math.sqrt((D / 2) ** 2 + (d / 2) ** 2), c2 = (D / 2) ** 2 + (d / 2) ** 2;
    return { id: "uaire", also: ["formule", "pyth"], d: 3, titre: "La place en losange", q: "Une place piétonne a la forme d'un losange d'aire " + Q(Ar / 100, "dam^2") + ". Sa grande diagonale mesure " + Q(D * 10, "dm") + ".",
      parts: ["Convertis l'aire en m² et la grande diagonale en m.", "Calcule la longueur de la petite diagonale, en m.", "Calcule la longueur d'un côté de la place : " + VX("rac", "au centimètre près") + "."],
      sol: [M(N(Ar / 100) + un("dam^2") + " = " + N(Ar) + un("m^2")) + " (1 dam² = 100 m²) ; " + M(N(D * 10) + un("dm") + " = " + D + un("m")) + ".", M("A = \\frac{D \\cdot d}{2}") + ", donc " + M("d = \\frac{2A}{D} = \\frac{2 \\cdot " + N(Ar) + "}{" + D + "} = " + d) + " m.", "Les diagonales se coupent en leur milieu à angle droit : " + M("c = \\sqrt{" + D / 2 + "^2 + " + d / 2 + "^2} = \\sqrt{" + c2 + "}" + (rad(c2) !== "\\sqrt{" + c2 + "}" ? " = " + rad(c2) : "")) + " m (valeur exacte), " + M("c \\approx " + A(cote, 2)) + " m."],
      chk: [["eq", "\\frac{" + D + " \\cdot " + d + "}{2}", N(Ar)], ["eq", rad(c2), A(cote, 9)]] }; };
  const sciCtxQ = () => { const f = R.int(0, 2);
    if (f === 0) { const C = pk([[5, 2.35, "5 francs"], [2, 2.15, "2 francs"], [1, 1.55, "1 franc"], [0.5, 1.25, "50 centimes"]]), Sm = pk([1, 2, 3, 5, 8]), n = (Sm * 1e6) / C[0], h = n * C[1] * 1e-3;
      return { id: "sci", also: ["scicalc", "ucomp"], d: 3, titre: "La pile de pièces", q: "On empile " + Sm + " million" + (Sm > 1 ? "s" : "") + " de francs en pièces de " + C[2] + ". Une pièce a une épaisseur de " + Q(C[1], "mm") + ".",
        parts: ["Combien faut-il de pièces ? Donne la réponse en notation scientifique.", "Quelle est la hauteur de la pile, en mètres ? Donne-la en notation scientifique, puis en écriture décimale."],
        sol: [M(Sm + " \\cdot 10^6 : " + N(C[0]) + " = " + N(n) + " = " + sciT(n, 6)) + " pièces.", M(N(C[1]) + un("mm") + " = " + N(C[1]) + " \\cdot 10^{-3}" + un("m")) + " ; " + M(sciT(n, 6) + " \\cdot " + N(C[1]) + " \\cdot 10^{-3} = " + sciT(h, 6)) + " m, soit " + M(N(r6(h))) + " m."],
        chk: [["eq", Sm + " \\cdot 10^6 : " + N(C[0]), sciT(n, 6)], ["eq", N(n) + " \\cdot " + N(C[1]) + " \\cdot 10^{-3}", N(r6(h))]] }; }
    if (f === 1) { const g = pk([20, 25, 40, 50]), sac = pk([10, 25, 40]), Mt = pk([12, 18, 20, 24]), n1 = sac / (g * 1e-6), n2 = (Mt * 1000) / (g * 1e-6);
      return { id: "sci", also: ["scicalc", "ucomp"], d: 3, titre: "Les grains de riz", q: "Un grain de riz pèse en moyenne " + Q(g, "mg") + ", c'est-à-dire " + M(g + " \\cdot 10^{-6}") + " kg.",
        parts: ["Combien y a-t-il de grains dans un sac de " + Q(sac, "kg") + " ? (notation scientifique)", "Un conteneur transporte " + Q(Mt, "t") + " de riz. Convertis cette masse en kg, puis calcule le nombre de grains (notation scientifique)."],
        sol: [M(sac + " : (" + g + " \\cdot 10^{-6}) = " + sciT(n1, 6)) + " grains.", M(Mt + un("t") + " = " + N(Mt * 1000) + un("kg")) + " ; " + M(N(Mt * 1000) + " : (" + g + " \\cdot 10^{-6}) = " + sciT(n2, 6)) + " grains."],
        chk: [["eq", sac + " : (" + g + " \\cdot 10^{-6})", sciT(n1, 6)], ["eq", N(Mt * 1000) + " : (" + g + " \\cdot 10^{-6})", sciT(n2, 6)]] }; }
    const Lg = pk([20, 25, 50]), lg = pk([8, 10, 12.5]), pr = pk([1.6, 1.8, 2]), V = r6(Lg * lg * pr), n = V / 5e-8, gs = pk([2, 3, 4]), an = n / (gs * 3600 * 24 * 365);
    return { id: "sci", also: ["scicalc", "uvol"], d: 3, titre: "Goutte à goutte", q: "Une goutte d'eau a un volume de " + Q(0.05, "mL") + ", c'est-à-dire " + M("5 \\cdot 10^{-8}" + un("m^3")) + ". Une piscine mesure " + Q(Lg, "m") + " sur " + Q(lg, "m") + " et elle est remplie sur " + Q(pr, "m") + " de profondeur.",
      parts: ["Calcule le volume d'eau de la piscine en m³.", "Combien de gouttes contient-elle ? (notation scientifique)", "Un robinet qui fuit perd " + gs + " gouttes par seconde. Combien d'années faudrait-il pour remplir la piscine goutte à goutte ? (au dixième)"],
      sol: [M(Lg + " \\cdot " + N(lg) + " \\cdot " + N(pr) + " = " + N(V)) + " m³.", M(N(V) + " : (5 \\cdot 10^{-8}) = " + sciT(n, 6)) + " gouttes.", "En une année : " + M(gs + " \\cdot 3600 \\cdot 24 \\cdot 365 = " + N(gs * 3600 * 24 * 365)) + " gouttes ; " + M(sciT(n, 6) + " : " + N(gs * 3600 * 24 * 365) + " \\approx " + A(an, 1)) + " ans."],
      chk: [["eq", N(V) + " : (5 \\cdot 10^{-8})", sciT(n, 6)]] }; };
  const unitesQ = () => { const G = [["débit", pk(["m^3/h", "L/min", "L/s"])], ["masse volumique", pk(["g/cm^3", "kg/m^3", "kg/L"])], ["vitesse", pk(["km/s", "m/s", "km/h"])]], dis = mix(["kg/m^2", "s/m", "kg/m", "m^2/s", "h/km"]).slice(0, 3), U = (u) => M(un(u).replace("\\ ", "")), all = mix(G.map((g) => g[1]).concat(dis));
    const v = pk([54, 72, 90, 108, 126]), q = pk([15, 25, 40, 50, 120]), Vc = pk([1.5, 2.4, 3, 4.5, 6].filter((x) => (x * 1000) % q === 0)), qh = r6((q * 60) / 1000), tmin = (Vc * 1000) / q;
    return { id: "ucomp", also: ["gquot", "vitesse"], d: 3, titre: "Grandeurs et unités", q: "",
      parts: ["Associe à chaque grandeur (débit, masse volumique, vitesse) une unité qui convient, parmi : " + all.map(U).join(" ; ") + ".", "Un train roule à " + Q(v, "km/h") + ". Exprime sa vitesse en m/s.", "Un tuyau a un débit de " + Q(q, "L/min") + ". Exprime ce débit en m³/h.", "Avec ce tuyau, combien de temps faut-il pour remplir une cuve de " + Q(Vc, "m^3") + " ? (en h et min)"],
      sol: [G.map((g) => g[0] + " : " + U(g[1])).join(" ; ") + ".", M(v + "\\ \\text{km/h} = \\frac{" + N(v * 1000) + "\\ \\text{m}}{3600\\ \\text{s}} = " + N(r6(v / 3.6)) + "\\ \\text{m/s}") + " (on divise par 3,6).", M(q + "\\ \\text{L/min} = " + N(q * 60) + "\\ \\text{L/h} = " + N(qh) + "\\ \\text{m}^3\\text{/h}") + ".", M(N(Vc) + un("m^3") + " = " + N(Vc * 1000) + un("L")) + " ; " + M(N(Vc * 1000) + " : " + q + " = " + N(r6(tmin))) + " min = " + hm(tmin) + "."],
      chk: [["eq", v + " : 3{,}6", v / 3.6], ["eq", q + " \\cdot 60 : 1000", N(qh)]] }; };
  const citerneQ = () => { let V, q; do { V = pk([4000, 5000, 6000, 7500, 9000]); q = pk([20, 25, 30, 40, 50]); } while (V % q); const rho = pk([0.84, 0.85, 0.86]), d = R.int(90, 180), tm = pk([75, 90, 105, 120]), t = V / q;
    return { id: "gquot", also: ["vitesse", "utemps"], d: 3, titre: "La livraison de mazout", q: "", parts: ["Une citerne de " + Q(V, "L") + " se remplit avec un débit de " + Q(q, "L/min") + ". Combien de temps faut-il ? (en h et min)", "Le mazout a une masse volumique de " + Q(rho, "kg/L") + ". Quelle est la masse du mazout dans la citerne pleine ?", "Le camion a parcouru " + Q(d, "km") + " en " + Math.floor(tm / 60) + " h " + String(tm % 60).padStart(2, "0") + " min. Quelle est sa vitesse moyenne ? (au dixième)"],
      sol: [M(N(V) + " : " + q + " = " + N(t)) + " min = " + hm(t) + ".", M(N(V) + " \\cdot " + N(rho) + " = " + N(r6(V * rho))) + " kg.", M(Math.floor(tm / 60) + "\\text{ h }" + (tm % 60) + "\\text{ min} = " + N(tm / 60) + "\\text{ h}") + " ; " + M("v = " + d + " : " + N(tm / 60) + " \\approx " + A(d / (tm / 60), 1)) + " km/h."] }; };
  const MET = [["aluminium", 2.7], ["fer", 7.9], ["cuivre", 8.9], ["argent", 10.5], ["plomb", 11.3], ["or", 19.3]];
  const lingotQ = () => { const mt = pk(MET), a = R.int(4, 10), b = R.int(2, 5), c = R.int(1, 3), V = a * b * c, m = r6(+(mt[1] * V).toFixed(1)), Vq = pk([60, 80, 120, 150]), q = pk([4, 5, 6, 8]);
    return { id: "gquot", also: ["vol", "ucomp"], d: 3, titre: "Masse volumique et débit", q: "", parts: ["Un lingot en forme de pavé mesure " + Q(a, "cm") + " sur " + Q(b, "cm") + " sur " + Q(c, "cm") + " et pèse " + Q(m, "g") + ". Calcule sa masse volumique et trouve le métal (" + MET.map((x) => x[0] + " " + String(x[1]).replace(".", ",")).join(", ") + " g/cm³).", "Exprime cette masse volumique en kg/m³.", "Un aquarium de " + Q(Vq, "L") + " est rempli par un tuyau de débit " + Q(q, "L/min") + ". Combien de temps faut-il ? (en min et s)"],
      sol: [M("V = " + a + " \\cdot " + b + " \\cdot " + c + " = " + V) + " cm³ ; " + M("\\rho = " + N(m) + " : " + V + " = " + N(r6(m / V))) + " g/cm³ : " + mt[0] + ".", M("1" + un("g/cm^3") + " = 1000" + un("kg/m^3")) + " : " + M(N(r6(m / V * 1000))) + " kg/m³.", M(Vq + " : " + q + " = " + N(r6(Vq / q))) + " min" + (Number.isInteger(Vq / q) ? "." : " = " + Math.floor(Vq / q) + " min " + Math.round((Vq / q - Math.floor(Vq / q)) * 60) + " s.")] }; };

  // ★★ 11. Mettre en équation (1er et 2e degré).
  const PB = [
    () => { const d = R.int(2, 9), n1 = R.int(3, 5), n2 = n1 + R.int(2, 3); let p, r, t = 0; for (;;) { p = R.int(d + 3, n2 * d + 25); r = (n1 + 1) * p - n2 * (p - d); if (r > 0 && r < p) break; if (++t > 300) return null; } const nm = who(), [obj, f] = pk([["mangas", 0], ["bandes dessinées", 1], ["places de concert", 1], ["livres de poche", 0]]), un1 = f ? "une des " : "un des ";
      return { x: "le prix d'" + un1 + obj + " (en CHF)", t: nm + " veut acheter des " + obj + " qui ont " + (f ? "toutes" : "tous") + " le même prix. Pour en acheter " + (n1 + 1) + ", il lui manque " + r + " CHF. Mais si " + (f ? "chacune" : "chacun") + " coûtait " + d + " CHF de moins, son argent lui permettrait d'en acheter exactement " + n2 + ". Quel est le prix d'" + un1 + obj + " ?", eq: (n1 + 1) + "x - " + r + " = " + n2 + "(x - " + d + ")", v: p }; },
    () => { const f = R.int(8, 14), dif = R.int(22, 32), k = pk([2, 3]); const yrs = (k * f - f - dif) / (1 - k); if (!Number.isInteger(yrs) || yrs <= 0 || yrs > 30) return null;
      return { x: "l'âge actuel de la fille (en années)", t: "Une mère a " + dif + " ans de plus que sa fille. Dans " + yrs + " ans, elle aura " + (k === 2 ? "le double" : "le triple") + " de l'âge de sa fille. Quel âge a la fille aujourd'hui ?", eq: "x + " + dif + " + " + yrs + " = " + k + "(x + " + yrs + ")", v: f }; },
    () => { const l = R.int(4, 15), k = R.int(2, 4), m = R.int(1, 5), Lg = k * l - m, Pr = 2 * (l + Lg); if (Lg <= l) return null;
      return { x: "la largeur du rectangle (en m)", t: "La longueur d'un rectangle mesure " + m + " m de moins que " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de sa largeur. Son périmètre vaut " + Pr + " m. Quelles sont ses dimensions ?", eq: "2(x + " + k + "x - " + m + ") = " + Pr, v: l }; },
    () => { const n = R.int(12, 80), k = pk([3, 4, 5]), s = k * n + (k * (k - 1)) / 2;
      return { x: "le plus petit des " + k + " nombres", t: "La somme de " + k + " nombres entiers consécutifs vaut " + s + ". Quels sont ces nombres ?", eq: Array.from({ length: k }, (_, i) => (i ? "(x + " + i + ")" : "x")).join(" + ") + " = " + s, v: n }; },
  ];
  const poserQ = () => { const k = R.int(0, PB.length - 1), x = make(PB[k]); return { id: "probeq", d: 3, titre: "Mettre en équation", q: "Identifie l'inconnue, puis pose l'équation qui permet de résoudre le problème (<b>sans la résoudre</b>).<br>« " + x.t + " »", parts: ["L'inconnue " + M("x") + " représente :", "L'équation est :"], sol: [M("x") + " : " + x.x + ".", M(x.eq) + ". (Pour vérifier : la solution est " + M(x.v) + ".)"], chk: [["eq", x.eq.split(" = ")[0], x.eq.split(" = ")[1], { x: x.v }]] }; };
  const billetsQ = () => { for (;;) { const N0 = pk([120, 150, 180, 200, 240, 300]), pa0 = pk([14, 15, 16, 18, 20]), pe = pa0 - pk([4, 5, 6, 8]), e = R.int(30, N0 - 30), T = pa0 * (N0 - e) + pe * e; if (e % 5) continue;
      return { id: "probeq", also: ["eq1"], d: 3, titre: "Mettre en équation et résoudre", q: "Un " + pk(["cinéma", "musée", "zoo", "théâtre"]) + " a vendu " + N0 + " billets : " + M(pa0) + " CHF pour un adulte, " + M(pe) + " CHF pour un enfant. La recette est de " + M(N(T)) + " CHF.", parts: ["Identifie l'inconnue et pose l'équation.", "Résous-la : combien d'enfants y avait-il ?"],
        sol: [M("x") + " = nombre d'enfants ; adultes : " + M(N0 + " - x") + " ; " + M(pa0 + "(" + N0 + " - x) + " + pe + "x = " + N(T)) + ".", M(N(pa0 * N0) + " - " + (pa0 - pe) + "x = " + N(T)) + ", " + M((pa0 - pe) + "x = " + N(pa0 * N0 - T)) + ", " + M("x = " + e) + " : " + e + " enfants (et " + (N0 - e) + " adultes)."],
        chk: [["eq", pa0 + "(" + N0 + " - x) + " + pe + "x", T, { x: e }]] }; } };
  const deg2Q = () => { if (R.rand() < 0.6) { const w = R.int(3, 12), k = R.int(2, 7), Ar = w * (w + k);
      return { id: "probeq2", also: ["eq2fact"], d: 3, titre: "Problème du 2e degré", q: "Un jardin rectangulaire a une longueur de " + Q(k, "m") + " de plus que sa largeur et une aire de " + Q(Ar, "m^2") + ".", parts: ["Pose l'équation (inconnue : la largeur " + M("x") + ").", "Résous-la par factorisation et donne les dimensions du jardin."],
        sol: [M("x(x + " + k + ") = " + Ar) + ", soit " + M(P([-Ar, k, 1]) + " = 0") + ".", M("(" + L(1, w + k) + ")(" + L(1, -w) + ") = 0") + " : " + M("x = " + w) + " ou " + M("x = " + -(w + k)) + " (impossible, une longueur est positive). Le jardin mesure " + w + " m sur " + (w + k) + " m."],
        chk: [["eq", "x(x + " + k + ")", Ar, { x: w }], ["eq", "(" + L(1, w + k) + ")(" + L(1, -w) + ")", P([-Ar, k, 1])]] }; }
    const k = R.int(3, 12); return { id: "probeq2", also: ["eq2"], d: 3, titre: "Problème du 2e degré", q: "Le carré d'un nombre est égal à " + k + " fois ce nombre.", parts: ["Pose l'équation.", "Résous-la par factorisation : quels nombres conviennent ?"], sol: [M("x^2 = " + k + "x") + ", soit " + M("x^2 - " + k + "x = 0") + ".", M("x(x - " + k + ") = 0") + " : " + M(S([0, k])) + ". Les deux nombres conviennent (ne pas diviser par " + M("x") + " : on perdrait 0)."], chk: [["eq", "x^2", k + "x", { x: k }]] }; };
  const consecQ = () => { const n = R.int(12, 30), N0 = n * (n + 1), f = R.rand() < 0.5;
    return { id: "probeq2", also: ["eq2fact", "factor"], d: 3, titre: "Problème du 2e degré", q: f ? "La somme d'un nombre positif et de son carré vaut " + M(N0) + ". Quel est ce nombre ?" : "Le produit de deux nombres entiers positifs consécutifs vaut " + M(N0) + ". Quels sont ces nombres ?",
      parts: ["Pose une équation" + (f ? "." : " (inconnue : le plus petit des deux nombres).") , "Résous-la par factorisation et réponds à la question."],
      sol: [M(f ? "x + x^2 = " + N0 : "x(x + 1) = " + N0) + ", soit " + M("x^2 + x - " + N0 + " = 0") + ".", "On cherche deux nombres de produit " + M(-N0) + " et de somme " + M(1) + " : " + M(n + 1) + " et " + M(-n) + ". " + M("(x - " + n + ")(x + " + (n + 1) + ") = 0") + " : " + M("x = " + n) + " ou " + M("x = " + -(n + 1)) + " (refusé, il faut un nombre positif). " + (f ? "Le nombre est " + M(n) + "." : "Les nombres sont " + M(n) + " et " + M(n + 1) + ".")],
      chk: [["eq", "x^2 + x", N0, { x: n }], ["eq", "(x - " + n + ")(x + " + (n + 1) + ")", "x^2 + x - " + N0]] }; };

  // ★★ 12. Thalès, agrandissement et réduction.
  const etangQ = () => { for (;;) { const ad = R.int(6, 15), db = R.int(10, 30), de = R.int(5, 14), ab = ad + db, bc = r6((de * ab) / ad), ac = R.int(20, 45), ae = r6((ac * ad) / ab); if (Math.abs(bc * 10 - Math.round(bc * 10)) > 1e-9 || Math.abs(ae * 100 - Math.round(ae * 100)) > 1e-9) continue;
      return { id: "thales", d: 3, titre: "La largeur de l'étang", q: "Pour mesurer la largeur " + M("BC") + " d'un étang, on plante des piquets : " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On mesure " + M("AD = " + ad) + " m, " + M("DB = " + db) + " m, " + M("DE = " + N(de)) + " m et " + M("AC = " + ac) + " m.", fig: FIG.thales([[110, 52, ad + " m"], [80, 124, db + " m"], [150, 70, de + " m"]]), parts: ["Calcule " + M("BC") + ".", "Calcule " + M("AE") + "."],
        sol: [M("AB = " + ad + " + " + db + " = " + ab) + " ; Thalès : " + M("\\frac{BC}{DE} = \\frac{AB}{AD}") + ", donc " + M("BC = " + de + " \\cdot \\frac{" + ab + "}{" + ad + "} = " + N(bc)) + " m.", M("\\frac{AE}{AC} = \\frac{AD}{AB}") + ", donc " + M("AE = " + ac + " \\cdot \\frac{" + ad + "}{" + ab + "} = " + N(ae)) + " m."],
        chk: [["eq", de + " \\cdot \\frac{" + ab + "}{" + ad + "}", N(bc)], ["eq", ac + " \\cdot \\frac{" + ad + "}{" + ab + "}", N(ae)]] }; } };
  const ombreQ = () => { const b = pk([1, 1.2, 1.5, 2]), s = R.int(8, 25) / 10, S0 = R.int(60, 200) / 10, H = (b * S0) / s, p = pk([1.6, 1.7, 1.8]), sp = (p * s) / b;
    return { id: "thales", d: 3, titre: "L'arbre et son ombre", q: "Au même moment (rayons du soleil parallèles), un bâton vertical de " + Q(b, "m") + " a une ombre de " + Q(s, "m") + ", et un arbre a une ombre de " + Q(S0, "m") + ".", parts: ["Fais un croquis (configuration de Thalès) et calcule la hauteur de l'arbre (au centimètre près).", "Quelle est, au même moment, la longueur de l'ombre d'une personne de " + Q(p, "m") + " ? (au centimètre)"],
      sol: [M("\\frac{H}{" + N(b) + "} = \\frac{" + N(S0) + "}{" + N(s) + "}") + ", donc " + M("H = " + N(b) + " \\cdot \\frac{" + N(S0) + "}{" + N(s) + "} \\approx " + A(H, 2)) + " m.", M(N(p) + " \\cdot \\frac{" + N(s) + "}{" + N(b) + "} \\approx " + A(sp, 2)) + " m."] }; };
  const papillonQ = () => { for (;;) { const ca = R.int(3, 9), k = pk([1.5, 2, 2.5, 3]), ce = r6(ca * k), ab = R.int(4, 12), de = r6(ab * k), cb = R.int(3, 10), cd = r6(cb * k); if (ce === ca) continue;
      return { id: "thales", d: 3, titre: "Configuration papillon", q: "Les droites " + M("(AE)") + " et " + M("(BD)") + " se coupent en " + M("C") + ", et " + M("(AB) \\parallel (DE)") + ". On sait que " + M("CA = " + ca) + " cm, " + M("CE = " + N(ce)) + " cm, " + M("AB = " + ab) + " cm et " + M("CB = " + cb) + " cm.", parts: ["Calcule " + M("DE") + ".", "Calcule " + M("CD") + "."],
        sol: [M("\\frac{DE}{AB} = \\frac{CE}{CA} = \\frac{" + N(ce) + "}{" + ca + "}") + ", donc " + M("DE = " + ab + " \\cdot \\frac{" + N(ce) + "}{" + ca + "} = " + N(de)) + " cm.", M("CD = " + cb + " \\cdot \\frac{" + N(ce) + "}{" + ca + "} = " + N(cd)) + " cm."],
        chk: [["eq", ab + " \\cdot \\frac{" + N(ce) + "}{" + ca + "}", N(de)], ["eq", cb + " \\cdot \\frac{" + N(ce) + "}{" + ca + "}", N(cd)]] }; } };
  const maquetteQ = () => { const k = pk([20, 25, 40, 50]), H = R.int(3, 12), v = pk([0.8, 1.2, 1.5, 2.4]), Vr = r6((v * k ** 3) / 1000);
    return { id: "agrand", also: ["echelle"], d: 3, titre: "La maquette", q: "La maquette d'un monument est à l'échelle " + M("1\\,:\\," + k) + ".", parts: ["Le monument mesure " + Q(H, "m") + " de haut. Quelle est la hauteur de la maquette, en cm ?", "La maquette a un volume de " + Q(v, "dm^3") + ". Quel est le volume du monument, en m³ ?"],
      sol: [M(H + un("m") + " = " + H * 100 + un("cm")) + " ; " + M(H * 100 + " : " + k + " = " + N(r6((H * 100) / k))) + " cm.", "Les volumes sont multipliés par " + M(k + "^3 = " + N(k ** 3)) + " : " + M(N(v) + " \\cdot " + N(k ** 3) + " = " + N(r6(v * k ** 3))) + " dm³ " + M("= " + N(Vr)) + " m³."] }; };
  const agrandQ = () => { const c = R.int(2, 6), k = pk([1.5, 2.5, 3, 0.5]), V = pk([240, 360, 480]), kr = pk([0.5, 2, 3]);
    return { id: "agrand", d: 3, titre: "Agrandir, réduire", q: "", parts: ["Un carré de " + Q(c * c, "cm^2") + " est " + (k < 1 ? "réduit" : "agrandi") + " avec le rapport " + M(N(k)) + ". Calcule le côté et l'aire du nouveau carré.", "Une boîte de " + Q(V, "cm^3") + " est " + (kr < 1 ? "réduite" : "agrandie") + " avec le rapport " + M(N(kr)) + ". Calcule le volume de la nouvelle boîte."],
      sol: ["Côté : " + M(c + " \\cdot " + N(k) + " = " + N(c * k)) + " cm ; aire : " + M(c * c + " \\cdot " + N(k) + "^2 = " + N(r6(c * c * k * k))) + " cm² (les aires sont multipliées par " + M("k^2") + ").", M(V + " \\cdot " + N(kr) + "^3 = " + N(r6(V * kr ** 3))) + " cm³ (les volumes sont multipliés par " + M("k^3") + ")."] }; };

  // ★★★ 13. Solides composés (plusieurs étapes, Pythagore dans l'espace, valeurs exactes et arrondis).
  const tenteCubeQ = () => { const t = pk([[12, 5, 13], [24, 7, 25], [15, 8, 17], [20, 15, 25], [16, 12, 20], [12, 9, 15], [9, 12, 15], [8, 6, 10]]), hb = t[0], h = t[1], ap = t[2], a = 2 * hb, V = a ** 3, H = a + h, Sf = 4 * a * a + 2 * a * ap;
    return { id: "airepyr", also: ["pythfig", "volcomp"], d: 3, titre: "La tente", q: "Une tente est formée d'un cube surmonté d'un toit en forme de pyramide régulière à base carrée. Les quatre parois et le toit sont en tissu (pas le sol). La tente mesure " + Q(H, "dm") + " de haut et le volume du cube est de " + Q(V, "dm^3") + ".",
      parts: ["Calcule l'arête du cube.", "Calcule la hauteur du toit, puis la hauteur d'une face triangulaire du toit.", "Calcule l'aire de tissu nécessaire pour cette tente."],
      sol: [M("a = \\sqrt[3]{" + N(V) + "} = " + a) + " dm.", "Toit : " + M(H + " - " + a + " = " + h) + " dm. La hauteur du toit, la moitié de l'arête et la hauteur d'une face forment un triangle rectangle : " + M("\\sqrt{" + h + "^2 + " + hb + "^2} = \\sqrt{" + (h * h + hb * hb) + "} = " + ap) + " dm.", "Parois : " + M("4 \\cdot " + a + "^2 = " + N(4 * a * a)) + " ; toit : " + M("4 \\cdot \\frac{" + a + " \\cdot " + ap + "}{2} = " + N(2 * a * ap)) + ". Tissu : " + M(N(Sf)) + " dm²."],
      chk: [["eq", "\\sqrt[3]{" + V + "}", a], ["eq", "\\sqrt{" + h + "^2 + " + hb + "^2}", ap], ["eq", "4 \\cdot " + a + "^2 + 4 \\cdot \\frac{" + a + " \\cdot " + ap + "}{2}", Sf]] }; };
  /* 02.12 (enseignant) : valeurs entières (côté pair, hauteur du toit entière) pour que les valeurs exactes soient des racines d'entiers à simplifier, comme dans les épreuves (avant : √16,5) */
  const rsimp = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return n === 1 ? String(k) : (k === 1 ? "" : k) + "\\sqrt{" + n + "}"; };
  const tentePaveQ = () => { const c = pk([4, 6, 8]), w = pk([2, 2.5, 3]), h = pk([1, 2, 3]), n1 = h * h + (c * c) / 2, n2 = h * h + (c * c) / 4, V = c * c * w + (c * c * h) / 3, AB = Math.sqrt(h * h + (c * c) / 2), ap = Math.sqrt(h * h + (c * c) / 4), At = 2 * c * ap;
    return { id: "airepyr", also: ["volcomp", "pythfig", "solides"], d: 3, titre: "La tente de fête", q: "Une tente de fête est formée d'un pavé droit à base carrée de " + Q(c, "m") + " de côté et de " + Q(w, "m") + " de haut, surmonté d'un toit pyramidal régulier de " + Q(h, "m") + " de haut (le sommet " + M("A") + " est à la verticale du centre de la base).",
      parts: ["Nomme précisément, en toutes lettres, les deux solides qui composent cette tente.", "Calcule le volume de la tente (au centième de m³).", "Calcule la longueur d'une arête du toit, du sommet " + M("A") + " à un coin : " + VX("rac", "au centimètre près") + ".", "Calcule l'aire totale des faces triangulaires du toit : " + VX("rac", "au centième de m²") + "."],
      sol: ["Un parallélépipède rectangle (pavé droit) à base carrée et une pyramide régulière à base carrée. Orthographe exacte : « parallélépipède » (trois é, « pipède »), « pyramide » (un y) ; une faute compte.", M(N(c) + "^2 \\cdot " + N(w) + " + \\frac{" + N(c) + "^2 \\cdot " + N(h) + "}{3} \\approx " + A(V, 2)) + " m³.", "La demi-diagonale de la base vaut " + M("\\frac{" + N(c) + "\\sqrt{2}}{2}") + ", et son carré " + M(N(r6((c * c) / 2))) + " : " + M("\\sqrt{" + N(h) + "^2 + " + N(r6((c * c) / 2)) + "} = \\sqrt{" + n1 + "}" + (rsimp(n1) !== "\\sqrt{" + n1 + "}" ? " = " + rsimp(n1) : "")) + " m (valeur exacte), " + M("\\approx " + A(AB, 2)) + " m.", "Hauteur d'une face : " + M("\\sqrt{" + N(h) + "^2 + " + N(c / 2) + "^2} = \\sqrt{" + n2 + "}" + (rsimp(n2) !== "\\sqrt{" + n2 + "}" ? " = " + rsimp(n2) : "")) + " ; aire : " + M("4 \\cdot \\frac{" + N(c) + " \\cdot " + rsimp(n2) + "}{2} = " + (/sqrt/.test(rsimp(n2)) ? (2 * c * (+(rsimp(n2).split("\\")[0]) || 1)) + "\\sqrt{" + rsimp(n2).match(/sqrt\{(\d+)\}/)[1] + "}" : N(2 * c * +rsimp(n2)))) + " m² (valeur exacte), " + M("\\approx " + A(At, 2)) + " m² (sans arrondi intermédiaire)."],
      chk: [["eq", rsimp(n1), A(AB, 9)], ["eq", N(2 * c) + "\\cdot " + rsimp(n2), A(At, 9)], ["eq", "\\sqrt{" + N(h) + "^2 + (\\frac{" + N(c) + "\\sqrt{2}}{2})^2}", "\\sqrt{" + N(h) + "^2 + " + N(r6((c * c) / 2)) + "}"]] }; };
  const sablierQ = () => { const D = pk([4, 6, 8]), H = pk([9, 12, 15, 18]), r = D / 2, k = pk([[1, 2], [2, 3], [1, 3]]), cv = qr(r * r * H, 6), sab = qr(r * r * H, 3), sand = qm(cv, [k[0] ** 3, k[1] ** 3]), pi = (q) => (q[1] === 1 ? (q[0] === 1 ? "" : q[0]) : qt(q)) + "\\pi";
    return { id: "volcone", also: ["agrand", "volcomp"], d: 3, titre: "Le sablier", q: "On modélise un sablier par deux cônes identiques de même sommet " + M("S") + ", dont la base a un diamètre de " + Q(D, "cm") + ". Le sablier est contenu exactement dans un cylindre de " + Q(H, "cm") + " de haut, de même base que les cônes.",
      parts: ["Calcule la valeur exacte du volume du sablier (les deux cônes), en cm³.", "Quelle fraction du volume du cylindre le sablier occupe-t-il ?", "Au départ, le sable est dans le cône du haut (pointe en bas) : il forme un petit cône de sommet " + M("S") + ", dont la hauteur vaut les " + M(qt(k)) + " de celle du cône. Calcule le volume de sable : valeur exacte, puis au centième de cm³."],
      sol: ["Chaque cône a un rayon de " + M(r) + " cm et une hauteur de " + M(N(H / 2)) + " cm : " + M("2 \\cdot \\frac{\\pi \\cdot " + r + "^2 \\cdot " + N(H / 2) + "}{3} = " + pi(sab)) + " cm³.", "Cylindre : " + M("\\pi \\cdot " + r + "^2 \\cdot " + H + " = " + r * r * H + "\\pi") + " ; " + M("\\frac{" + pi(sab) + "}{" + r * r * H + "\\pi} = \\frac{1}{3}") + " : le sablier occupe le tiers du cylindre.", "Le petit cône est une réduction de rapport " + M(qt(k)) + " : son volume est multiplié par " + M("\\left(" + qt(k) + "\\right)^3 = " + qt([k[0] ** 3, k[1] ** 3])) + ". " + M(qt([k[0] ** 3, k[1] ** 3]) + " \\cdot " + pi(cv) + " = " + pi(sand) + " \\approx " + A((Math.PI * sand[0]) / sand[1], 2)) + " cm³."],
      chk: [["eq", "2 \\cdot \\frac{π \\cdot " + r + "^2 \\cdot " + H / 2 + "}{3}", pi(sab)], ["eq", "\\frac{π \\cdot " + r + "^2 \\cdot " + (H / 2) * k[0] / k[1] + "}{3} \\cdot " + qt(k) + "^2", pi(sand)]] }; };
  const bagueQ = () => { const D = pk([18, 20, 22]), dd = D - pk([2, 4]), h = pk([3, 4, 5]), pr = pk([0.5, 0.4, 0.8]), R1 = D / 2, R2 = dd / 2, Ab = 2 * Math.PI * (R1 * R1 - R2 * R2), Ae = 2 * Math.PI * R1 * h, Ai = 2 * Math.PI * R2 * h, At = Ab + Ae + Ai, cost = Math.ceil(At * pr);
    return { id: "airelat", also: ["volcomp"], d: 3, titre: "La bague", q: "Une bague est un cylindre creux : diamètre extérieur " + Q(D, "mm") + ", diamètre intérieur " + Q(dd, "mm") + ", hauteur " + Q(h, "mm") + ". On la recouvre d'or sur toutes ses faces ; recouvrir " + M("1" + un("mm^2")) + " coûte " + M(N(pr)) + " CHF.", parts: ["Fais un croquis et calcule l'aire totale à recouvrir (valeur exacte avec " + M("\\pi") + ", puis au centième).", "Combien coûte la dorure ? Calcule-la à partir de la valeur exacte de l'aire, puis arrondis au franc supérieur."],
      sol: ["Deux couronnes : " + M("2\\pi(" + N(R1) + "^2 - " + N(R2) + "^2) = " + N(r6(2 * (R1 * R1 - R2 * R2))) + "\\pi") + " ; face extérieure : " + M("2\\pi \\cdot " + N(R1) + " \\cdot " + h + " = " + N(2 * R1 * h) + "\\pi") + " ; face intérieure : " + M("2\\pi \\cdot " + N(R2) + " \\cdot " + h + " = " + N(2 * R2 * h) + "\\pi") + ". Total : " + M(N(r6(At / Math.PI)) + "\\pi \\approx " + A(At, 2)) + " mm².", M(N(r6(At / Math.PI)) + "\\pi \\cdot " + N(pr) + " \\approx " + A(At * pr, 2)) + " : " + cost + " CHF (au franc supérieur ; calcul fait avec la valeur exacte)."] }; };
  const crayonQ = () => { const r = pk([3, 3.5, 4]), T = pk([150, 160, 175, 180]), l = R.int(15, 25), h0 = T - l, V = Math.round(Math.PI * r * r * (h0 + l / 3)), q0 = V / (Math.PI * r * r), h = (3 * q0 - T) / 2, Al = 2 * Math.PI * r * h,
    hX = "h = " + (Number.isInteger(2 * r * r) ? ((q) => "\\frac{" + N(q[0]) + "}{" + (q[1] === 1 ? "" : q[1]) + "\\pi}")(qr(3 * V, 2 * r * r)) : "\\frac{3 \\cdot " + N(V) + "}{" + N(2 * r * r) + "\\pi}") + " - \\frac{" + T + "}{2}", AlX = (Number.isInteger(3 * V / r) ? N(3 * V / r) : Number.isInteger(r) ? ((q) => "\\frac{" + N(q[0]) + "}{" + q[1] + "}")(qr(3 * V, r)) : "\\frac{3 \\cdot " + N(V) + "}{" + N(r) + "}") + " - " + N(r * T) + "\\pi"; /* 2πr·h = 3V/r − πrT */
    return { id: "volcomp", also: ["volcone", "eq1", "airelat"], d: 3, titre: "Le crayon", q: "Un crayon neuf est formé d'un cylindre de " + Q(2 * r, "mm") + " de diamètre, prolongé par une pointe en forme de cône de même diamètre. Il mesure " + Q(T, "mm") + " de long en tout et son volume est de " + Q(V, "mm^3") + ".",
      parts: ["Nomme, en toutes lettres, les deux solides qui composent ce crayon.", "Calcule la longueur " + M("h") + " de la partie cylindrique : " + VX("pi", "au millimètre près") + ".", "Calcule l'aire latérale de la partie cylindrique : " + VX("pi", "au mm² près") + ", avec la valeur exacte de " + M("h") + "."],
      sol: ["Un cylindre et un cône. Orthographe exacte : « cylindre » (un y), « cône » (accent circonflexe) ; une faute compte.", "Le cône a pour hauteur " + M(T + " - h") + " : " + M("\\pi \\cdot " + N(r) + "^2 \\cdot h + \\frac{\\pi \\cdot " + N(r) + "^2 \\cdot (" + T + " - h)}{3} = " + N(V)) + ". On divise par " + M("\\pi \\cdot " + N(r) + "^2") + " : " + M("h + \\frac{" + T + " - h}{3} = \\frac{" + N(V) + "}{" + N(r * r) + "\\pi}") + ", donc " + M("\\frac{2h + " + T + "}{3} = \\frac{" + N(V) + "}{" + N(r * r) + "\\pi}") + " et " + M(hX + " \\approx " + A(h, 0)) + " mm.", M("2\\pi \\cdot " + N(r) + " \\cdot h = " + AlX + " \\approx " + A(Al, 0)) + " mm² (on remplace " + M("h") + " par sa valeur exacte)."],
      chk: [["eq", hX.slice(4), A(h, 9)], ["eq", AlX, A(Al, 9)], ["eq", "π \\cdot " + N(r) + "^2 \\cdot x + \\frac{π \\cdot " + N(r) + "^2 \\cdot (" + T + " - x)}{3}", V, { x: h }]] }; };
  const cornetQ = () => { const r = R.int(2, 4), h = R.int(8, 12), kc = (r * r * h) / 3, kb = (2 * r ** 3) / 3, k = kc + kb, Ad = 2 * r * r;
    return { id: "volcone", also: ["volcomp"], d: 3, titre: "Le cornet de glace", q: "Un cornet de glace est un cône de rayon " + Q(r, "cm") + " et de hauteur " + Q(h, "cm") + ", surmonté d'une demi-boule de glace de même rayon.", parts: ["Calcule le volume total : valeur exacte (avec " + M("\\pi") + "), puis au centième.", "Calcule l'aire de la surface de la demi-boule (sans le disque) : " + VX("pi", "au centième") + "."],
      sol: ["Cône : " + M("\\frac{\\pi \\cdot " + r * r + " \\cdot " + h + "}{3} = " + qt(qr(3 * kc, 3)) + "\\pi") + " ; demi-boule : " + M("\\frac{1}{2} \\cdot \\frac{4}{3}\\pi \\cdot " + r ** 3 + " = " + qt(qr(3 * kb, 3)) + "\\pi") + ". Total : " + M(qt(qr(Math.round(3 * k), 3)) + "\\pi \\approx " + A(k * Math.PI, 2)) + " cm³.", M("\\frac{4\\pi r^2}{2} = 2\\pi \\cdot " + r * r + " = " + Ad + "\\pi \\approx " + A(Ad * Math.PI, 2)) + " cm²."],
      chk: [["eq", qt(qr(Math.round(3 * k), 3)) + "\\pi", A(k * Math.PI, 9)], ["eq", Ad + "\\pi", A(Ad * Math.PI, 9)]] }; };

  // ★★★ 14. Volumes : remplissage, débordement, grandeur manquante, réduction.
  const bacQ = () => { for (;;) { const a = pk([5, 6, 8, 10, 12]), p = pk([80, 85, 90, 95]), r = pk([1.5, 2, 2.5, 3, 3.5, 4]), Vw = (a ** 3 * p) / 100, free = a ** 3 - Vw, Vb = (4 / 3) * Math.PI * r ** 3, Vq = qr((2 * r) ** 3, 6); if (2 * r > (a * p) / 100 || Math.abs(Vb - free) < 2) continue; const over = Vb > free;
      return { id: "volmanq", also: ["sphere", "pct", "vol"], d: 3, titre: "Le bac et la boule", q: "Un bac cubique d'arête " + Q(a, "cm") + " est rempli d'eau à " + p + " % de sa capacité. On y plonge une boule en plomb de " + Q(r, "cm") + " de rayon (elle coule au fond).",
        parts: ["Calcule le volume d'eau et le volume encore libre dans le bac.", "Calcule le volume de la boule : " + VX("pi", "au dixième de cm³") + ".", "L'eau déborde-t-elle ? Si oui, quel volume d'eau déborde ; sinon, quel volume reste libre ? (valeur exacte, puis au dixième)"],
        sol: ["Bac : " + M(a + "^3 = " + N(a ** 3)) + " cm³ ; eau : " + M(N(a ** 3) + " \\cdot " + N(p / 100) + " = " + N(Vw)) + " cm³ ; libre : " + M(N(a ** 3) + " - " + N(Vw) + " = " + N(free)) + " cm³.", M("\\frac{4}{3}\\pi \\cdot " + N(r) + "^3 = " + piq(Vq)) + " cm³ (valeur exacte), " + M("\\approx " + A(Vb, 1)) + " cm³.", over ? "<b>Oui</b> : " + M(A(Vb, 1) + " > " + N(free)) + " ; il déborde " + M(piq(Vq) + " - " + N(free) + " \\approx " + A(Vb - free, 1)) + " cm³." : "<b>Non</b> : " + M(A(Vb, 1) + " < " + N(free)) + " ; il reste " + M(N(free) + " - " + piq(Vq) + " \\approx " + A(free - Vb, 1)) + " cm³ de libre."],
        chk: [["eq", N(a) + "^3 \\cdot " + N(p / 100), N(Vw)], ["eq", "\\frac{4}{3}π \\cdot " + N(r) + "^3", piq(Vq)], ["eq", over ? piq(Vq) + " - " + N(free) : N(free) + " - " + piq(Vq), A(over ? Vb - free : free - Vb, 9)]] }; } };
  const verreQ = () => { for (;;) { const h = pk([8, 9, 10, 12]), f = pk([[3, 4], [2, 3], [4, 5], [3, 5]]), T = R.int(60, 250), V = (T * f[0]) / f[1]; if (!Number.isInteger(V)) continue; const r = Math.sqrt((3 * T) / (Math.PI * h)), hw = h * Math.cbrt(f[0] / f[1]); if (2 * r < 4 || 2 * r > 10) continue;
      return { id: "volcone", also: ["volmanq", "agrand", "fracmul"], d: 3, titre: "Le verre conique", q: "Un verre a la forme d'un cône (pointe en bas) de " + Q(h, "cm") + " de haut. On y verse " + Q(V, "cm^3") + " d'eau : le verre est alors rempli aux " + M(qt(f)) + " de sa capacité.",
        parts: ["Calcule la capacité du verre.", "Calcule le diamètre du verre : " + VX("pirac", "au millimètre près") + ".", "L'eau forme un petit cône, réduction du verre. Calcule la hauteur de l'eau : " + VX("rac", "au millimètre près") + ". Est-ce les " + M(qt(f)) + " de la hauteur du verre ?"],
        sol: [M(V + " : " + qt(f) + " = " + V + " \\cdot " + qt([f[1], f[0]]) + " = " + T) + " cm³.", M("\\frac{\\pi r^2 \\cdot " + h + "}{3} = " + T) + ", donc " + M("r = \\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}} \\approx " + A(r, 3)) + " cm et " + M("d = 2\\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}} \\approx " + A(2 * r, 1)) + " cm (valeur exacte, puis au millimètre).", "Le volume est multiplié par " + M(qt(f) + " = k^3") + ", donc " + M("k = \\sqrt[3]{" + qt(f) + "} \\approx " + A(Math.cbrt(f[0] / f[1]), 3)) + " et la hauteur de l'eau vaut " + M(h + " \\cdot \\sqrt[3]{" + qt(f) + "} \\approx " + A(hw, 1)) + " cm : <b>non</b>, c'est plus que les " + M(qt(f)) + " de " + M(h) + " cm (" + M(qt(qr(h * f[0], f[1])) + ((h * f[0]) % f[1] ? " \\approx " + A((h * f[0]) / f[1], 2) : "")) + " cm)."],
        chk: [["eq", "\\frac{π \\cdot (" + A(r, 9) + ")^2 \\cdot " + h + "}{3}", T], ["eq", "2\\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}}", A(2 * r, 9)], ["eq", h + " \\cdot \\sqrt[3]{" + qt(f) + "}", A(hw, 9)]] }; } };
  const bouleCylQ = () => { const Vb = pk([1500, 2000, 2500, 3000, 4000]), p = pk([20, 25, 30, 40]), r = Math.cbrt((3 * Vb) / (4 * Math.PI)), Vc = (Vb * (100 - p)) / 100, hh = Vc / (Math.PI * r * r), cf = qr(4 * (100 - p), 300), hX = (cf[0] === cf[1] ? "" : qt(cf)) + "\\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}}"; /* h = 4/3 · (1 − p %) · r */
    return { id: "volmanq", also: ["sphere", "pct", "formule"], d: 3, titre: "La boule et le cylindre", q: "Une boule et un cylindre ont le même rayon. Le volume de la boule est de " + Q(Vb, "mm^3") + " ; celui du cylindre est inférieur de " + p + " % à celui de la boule.",
      parts: ["Calcule le rayon de la boule : " + VX("pirac", "au centième de mm") + ".", "Calcule le volume du cylindre.", "Calcule la hauteur du cylindre : " + VX("pirac", "au centième de mm") + ", sans arrondi intermédiaire."],
      sol: [M("\\frac{4}{3}\\pi r^3 = " + N(Vb)) + ", donc " + M("r = \\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}} \\approx " + A(r, 2)) + " mm.", M(N(Vb) + " \\cdot " + N((100 - p) / 100) + " = " + N(Vc)) + " mm³.", M("h = \\frac{" + N(Vc) + "}{\\pi r^2}") + " ; comme " + M(N(Vc) + " = " + N((100 - p) / 100) + " \\cdot \\frac{4}{3}\\pi r^3") + ", " + M("h = " + (cf[0] === cf[1] ? "" : qt(cf) + " \\cdot ") + "r = " + hX + " \\approx " + A(hh, 2)) + " mm (avec " + M("r") + " en mémoire, pas " + M(A(r, 2)) + ")."],
      chk: [["eq", "\\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}}", A(r, 9)], ["eq", hX, A(hh, 9)], ["eq", "\\frac{4}{3}π \\cdot (" + A(r, 9) + ")^3", N(Vb)], ["eq", "π \\cdot (" + A(r, 9) + ")^2 \\cdot " + A(hh, 9), N(Vc)]] }; };
  const puitsQ = () => { for (;;) { const r = pk([0.5, 0.6, 0.75, 0.8, 1]), p = pk([40, 60, 75, 80]), Dp = R.int(60, 200) / 10, V = +((p / 100) * Math.PI * r * r * Dp).toFixed(1); if (V < 1) continue; const Ct = V / (p / 100), D = Ct / (Math.PI * r * r), q = pk([50, 80, 100, 120]), t = (V * 1000) / q;
      return { id: "volmanq", also: ["pct", "gquot", "vol"], d: 3, titre: "Le puits", q: "Un puits cylindrique a un rayon de " + Q(r, "m") + ". Il contient actuellement " + Q(V, "m^3") + " d'eau, ce qui représente " + p + " % de sa capacité.",
        parts: ["Calcule la capacité totale du puits.", "Calcule la profondeur du puits : " + VX("pi", "au centimètre près") + ".", "Une pompe vide le puits avec un débit de " + Q(q, "L/min") + ". Combien de temps faut-il pour pomper toute l'eau ? (en h et min)"],
        sol: [M(N(V) + " : " + N(p / 100) + (Math.abs(Ct - r6(Ct)) < 1e-9 ? " = " + N(r6(Ct)) : " \\approx " + A(Ct, 3))) + " m³.", M("P = \\frac{" + N(V) + " : " + N(p / 100) + "}{\\pi \\cdot " + N(r) + "^2} = \\frac{" + N(V) + "}{" + N(r6((p / 100) * r * r)) + "\\pi} \\approx " + A(D, 2)) + " m.", M(N(V) + un("m^3") + " = " + N(V * 1000) + un("L")) + " ; " + M(N(V * 1000) + " : " + q + (Math.abs(t - Math.round(t)) < 1e-9 ? " = " : " \\approx ") + A(t, 0)) + " min" + (t >= 60 ? " = " + hm(Math.round(t)) : "") + "."],
        chk: [["eq", "π \\cdot " + N(r) + "^2 \\cdot " + A(D, 9) + " \\cdot " + N(p / 100), N(V)], ["eq", "\\frac{" + N(V) + "}{" + N(r6((p / 100) * r * r)) + "\\pi}", A(D, 9)]] }; } };
  const dessertQ = () => { const h = pk([8, 9, 10, 12]), D = pk([6, 7, 7.5, 8]), f = pk([[2, 9], [1, 4], [1, 3], [3, 8]]), r = D / 2, Vt = (Math.PI * r * r * h) / 3, Vm = Vt * (1 - f[0] / f[1]), hc = h * Math.cbrt(f[0] / f[1]), Vtq = qr(Math.round(2 * D) ** 2 * h, 48) /* π·D²h/12, D au demi-cm près */, Vmq = qm(qs([1, 1], f), Vtq);
    return { id: "volcone", also: ["fracmul", "agrand"], d: 3, titre: "La coupe de dessert", q: "Un dessert est servi dans une coupe conique (pointe en bas) de " + Q(h, "cm") + " de haut et de " + Q(D, "cm") + " de diamètre. Au fond, un coulis de fruits occupe les " + M(qt(f)) + " du volume de la coupe ; le reste est rempli de mousse.",
      parts: ["Calcule le volume de la coupe : " + VX("pi", "au dixième de cm³") + ".", "Calcule le volume de mousse : " + VX("pi", "au dixième de cm³") + ".", "Le coulis forme un petit cône, réduction de la coupe. Calcule la hauteur de la couche de coulis : " + VX("rac", "au millimètre près") + "."],
      sol: [M("\\frac{\\pi \\cdot " + N(r) + "^2 \\cdot " + h + "}{3} = " + piq(Vtq) + " \\approx " + A(Vt, 1)) + " cm³.", "La mousse occupe " + M("1 - " + qt(f) + " = " + qt(qs([1, 1], f))) + " du volume : " + M(qt(qs([1, 1], f)) + " \\cdot " + piq(Vtq) + " = " + piq(Vmq) + " \\approx " + A(Vm, 1)) + " cm³.", "Volume multiplié par " + M(qt(f) + " = k^3") + " : " + M("k = \\sqrt[3]{" + qt(f) + "}") + " ; hauteur : " + M(h + " \\cdot \\sqrt[3]{" + qt(f) + "} \\approx " + A(hc, 1)) + " cm."],
      chk: [["eq", "\\frac{π \\cdot (" + A(r * Math.cbrt(f[0] / f[1]), 9) + ")^2 \\cdot " + A(hc, 9) + "}{3}", A(Vt * f[0] / f[1], 9)], ["eq", "\\frac{π \\cdot " + N(r) + "^2 \\cdot " + h + "}{3}", piq(Vtq)], ["eq", piq(Vmq), A(Vm, 9)], ["eq", h + " \\cdot \\sqrt[3]{" + qt(f) + "}", A(hc, 9)]] }; };

  // Emplacements du sujet, dans l'ordre d'affichage : partie (p), niveau (n : 1 ★, 2 ★★, 3 ★★★), formes.
  const SLOTS = [
    { p: 1, n: 1, forms: [calcQ(["a", "r1", "r3"]), calcQ(["b", "r2", "r5"]), calcQ(["e", "r4", "r6"]), calcQ(["f", "r7", "r2"]), calcQ(["d", "r6", "r1"])] },
    { p: 1, n: 1, forms: [devQ(["d1", "d3", "d4"]), devQ(["d2", "d5", "d4"]), devQ(["d6", "d1", "d3"]), devQ(["d5", "d3", "d2"])] },
    { p: 1, n: 2, forms: [factQ(["f3", "f8", "f7", "f9"]), factQ(["f2", "f5", "f12", "f11"]), factQ(["f1", "f7", "f12", "f4"]), factQ(["f0", "f8", "f5", "f10"])] },
    { p: 1, n: 2, forms: [racX, racComp, intrusQ, sciQ, racC] },
    { p: 1, n: 2, forms: [verifQ, identQ, formQ, eq2Q] },
    { p: 1, n: 3, forms: [cadreQ, carreQ, piscineQ, conePyrQ] },
    { p: 1, n: 3, forms: [progQ, periQ, carresQ, carreParfQ] },
    { p: 2, n: 1, forms: [resQ, res2Q, res3Q] },
    { p: 2, n: 1, forms: [pythQcm, recipQ, hauteurQ, poteauQ, terrainQ] },
    { p: 2, n: 2, forms: [losangeQ, sciCtxQ, unitesQ, citerneQ, lingotQ] },
    { p: 2, n: 2, forms: [poserQ, billetsQ, deg2Q, consecQ] },
    { p: 2, n: 2, forms: [etangQ, ombreQ, papillonQ, maquetteQ, agrandQ] },
    { p: 2, n: 3, forms: [tenteCubeQ, tentePaveQ, sablierQ, bagueQ, crayonQ, cornetQ] },
    { p: 2, n: 3, forms: [bacQ, verreQ, bouleCylQ, puitsQ, dessertQ] },
  ];
  const LV = { 1: ["★", "Niveau 1 · application directe"], 2: ["★★", "Niveau 2 · enchaînements"], 3: ["★★★", "Niveau 3 · problèmes"] };
  const V = 2; /* 02.12 : version du sujet (14 emplacements à niveaux) ; un sujet enregistré d'une autre version est remplacé */
  const seed = () => Math.floor(Math.random() * 46655) + 1;
  // Nouveau sujet : une forme par emplacement, différente de celle du sujet précédent quand c'est possible.
  function plan(prev) {
    return SLOTS.map((s, i) => { let f = Math.floor(Math.random() * s.forms.length); if (prev && s.forms.length > 1 && prev[i] && prev[i].f === f) f = (f + 1 + Math.floor(Math.random() * (s.forms.length - 1))) % s.forms.length; return { s: i, f, seed: seed() }; });
  }
  function build(it) { R.seed(it.seed); const q = SLOTS[it.s].forms[it.f](); return Object.assign({ p: SLOTS[it.s].p, n: SLOTS[it.s].n, slot: it.s }, q); }
  return { SLOTS, LV, V, plan, build };
})();
// Écrans du parcours EVACOM. Entrée : case « Évaluation » (22.11 ; plus dans Progrès depuis le 25.11) (pas de case sur l'accueil : règle des 6 cases).
// state.evacom = { v, items: [{ s, f, seed }], date, done: { date, marks, n, juste, partie, faux } | null, runs: [{ date, n, juste, partie, faux }] }.
let evcBack = "test";
function evacomNew() {
  const E = state.evacom || {};
  state.evacom = { v: EVACOM.V, items: EVACOM.plan(E.v === EVACOM.V ? E.items : null), date: day(), done: null, runs: (E.runs || []).slice(-20) };
  save();
}
function evacomQs() { return state.evacom.items.map((it) => EVACOM.build(it)); }
// 02.12 : titre d'un niveau (★ application directe, ★★ enchaînements, ★★★ problèmes), affiché quand le niveau change.
const evcLvH = (qs, i) => (i === 0 || qs[i - 1].p !== qs[i].p || qs[i - 1].n !== qs[i].n ? `<h4 class="evc-lv-h"><span class="evc-st">${EVACOM.LV[qs[i].n][0]}</span> ${EVACOM.LV[qs[i].n][1]}</h4>` : "");
function screenEvacom(fresh) {
  if (!evacomOk()) return screenHome();
  if (typeof homeTab !== "undefined" && (homeTab === "test" || homeTab === "prog")) evcBack = homeTab;
  if (fresh || !evacomCur() || state.evacom.done) evacomNew();
  const qs = evacomQs();
  const qHtml = (x, k) => `${evcLvH(qs, k)}<div class="mock-q"><b>Question ${k + 1} · ${x.titre} <span class="evc-st">${EVACOM.LV[x.n][0]}</span></b>${x.q ? `<div>${x.q}</div>` : ""}${x.fig ? `<div class="figwrap">${x.fig}</div>` : ""}
    ${x.parts && x.parts.length ? `<ol type="a" class="mock-parts">${x.parts.map((p) => `<li>${p}<div class="mock-space"></div></li>`).join("")}</ol>` : '<div class="mock-space"></div>'}</div>`;
  const part = (p) => qs.map((x, k) => (x.p === p ? qHtml(x, k) : "")).join("");
  h(`<div class="mock-head">${brand}<div class="eyebrow">Sujet blanc · évaluation bilan de 11e · 95 minutes</div><h2>Évaluation bilan blanche</h2>
  <p class="small muted">Partie 1 : 50 min, sans calculatrice · Partie 2 : 45 min, calculatrice autorisée</p></div>
  <div class="card flat"><ul class="small evc-rules"><li>Fais-le sur une feuille, en temps réel, sans regarder tes cours : à l'épreuve, <b>pas d'aide-mémoire</b>, les formules doivent être sues. Matériel : une règle graduée.</li>
    <li>Dans chaque partie, les questions vont du niveau <b>★</b> (application directe) au niveau <b>★★</b> (plusieurs étapes à enchaîner), puis <b>★★★</b> (problèmes aussi exigeants que l'évaluation bilan, parfois plus).</li>
    <li>Les raisonnements et les calculs doivent figurer sur la feuille ; une réponse sans justification ne vaut rien ; les fausses égalités et les erreurs d'écriture sont sanctionnées.</li>
    <li>Partie 2 : utilise la touche π de ta calculatrice et garde les valeurs exactes jusqu'au bout (pas d'arrondi intermédiaire). Quand c'est demandé, donne <b>d'abord la valeur exacte</b> (avec π ou √), <b>puis la valeur approchée</b> à la précision indiquée.</li>
    <li>Le vocabulaire mathématique (noms des solides, des théorèmes…) doit être écrit sans faute : une faute d'orthographe compte comme une erreur.</li>
    <li><b>Ce n'est pas une évaluation</b> : pas de note, personne d'autre que toi ne voit le résultat. Sujet préparé pour la section LS.</li></ul></div>
  <section class="mock-part"><h3>Partie 1 · 50 minutes · sans calculatrice</h3>${part(1)}<p class="small muted evc-end">Fin de la partie 1 : range ta feuille, prends ta calculatrice.</p></section>
  <section class="mock-part"><h3>Partie 2 · 45 minutes · calculatrice autorisée</h3>${part(2)}<p class="small muted evc-end">Fin de l'épreuve.</p></section>
  <div class="stack no-print">
    <button class="btn-primary btn-big" id="corr">J'ai fini : voir le corrigé</button>
    <div class="row"><button class="btn-primary" id="print">🖨️ Imprimer / PDF</button><button class="btn-ghost" id="again">Un autre sujet</button><button class="btn-ghost" id="back">Retour</button></div>
  </div>`);
  document.getElementById("corr").onclick = screenEvacomCorr;
  document.getElementById("print").onclick = () => window.print();
  document.getElementById("again").onclick = () => screenEvacom(true);
  document.getElementById("back").onclick = () => { homeTab = evcBack; screenHome(); };
}
function screenEvacomCorr() {
  const qs = evacomQs(), marks = qs.map(() => null);
  h(`${brand}<div class="eyebrow">Évaluation bilan blanche · corrigé</div><h2>Corrige-toi</h2>
  <p class="small muted">Compare avec ta feuille, question par question. <b>À moitié</b> : la démarche est juste mais il y a une erreur de calcul, ou il manque une justification, une unité, l'arrondi demandé.</p>
  <div class="mock-list">${qs.map((x, i) => `${i === 0 || qs[i - 1].p !== x.p ? `<h3>${x.p === 1 ? "Partie 1 · sans calculatrice" : "Partie 2 · calculatrice"}</h3>` : ""}${evcLvH(qs, i)}<div class="mock-q card flat"><b>Question ${i + 1} · ${x.titre} <span class="evc-st">${EVACOM.LV[x.n][0]}</span></b>
    ${x.q ? `<div class="small">${x.q}</div>` : ""}
    <div class="rule"><b>Corrigé</b>${x.parts && x.parts.length ? `<ol type="a" class="mock-parts">${x.sol.map((s) => `<li>${s}</li>`).join("")}</ol>` : " · " + x.sol.join(" ")}</div>
    <div class="seg mock-mark" data-i="${i}"><button type="button" data-v="1">✓ Juste</button><button type="button" data-v="0.5">½ À moitié</button><button type="button" data-v="0">✗ Faux</button></div></div>`).join("")}</div>
  <p class="small muted" id="merr"></p>
  <button class="btn-primary btn-big" id="valid">Valider ma correction</button>
  <button class="btn-ghost" id="back">Revenir au sujet</button>`);
  app.querySelectorAll(".mock-mark").forEach((g) => g.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    marks[+g.dataset.i] = +b.dataset.v; g.querySelectorAll("button").forEach((y) => y.setAttribute("aria-pressed", y === b));
  })));
  document.getElementById("back").onclick = () => screenEvacom();
  document.getElementById("valid").onclick = () => {
    const miss = marks.findIndex((m) => m === null);
    if (miss >= 0) { document.getElementById("merr").textContent = "Il te reste " + marks.filter((m) => m === null).length + " question(s) à cocher."; app.querySelectorAll(".mock-mark")[miss].scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    qs.forEach((x, i) => { Engine.recordComp(state, x.id, x.d || 2, marks[i]); (x.also || []).forEach((a) => Engine.recordComp(state, a, Math.min(x.d || 2, 2), marks[i])); });
    const cnt = { juste: marks.filter((m) => m === 1).length, partie: marks.filter((m) => m === 0.5).length, faux: marks.filter((m) => m === 0).length };
    state.evacom.done = Object.assign({ date: day(), marks, n: marks.length }, cnt);
    state.evacom.runs = (state.evacom.runs || []).concat([Object.assign({ date: day(), n: marks.length }, cnt)]).slice(-20);
    Badges.check(state); save();
    screenEvacomResult();
  };
}
// Bilan : questions justes par partie et par niveau, notions acquises, notions à retravailler (rappel de cours, révision ciblée).
function screenEvacomResult() {
  const E = state.evacom; if (!E || !E.done || !evacomCur()) return screenEvacom();
  const qs = evacomQs(), mk = E.done.marks, n = mk.length, by = {};
  qs.forEach((x, i) => { (by[x.id] = by[x.id] || []).push(mk[i]); });
  const ids = Object.keys(by).filter((id) => NOTIONS.find((m) => m.id === id));
  const ok = ids.filter((id) => by[id].every((m) => m === 1)), weak = ids.filter((id) => by[id].some((m) => m < 1)).sort((a, b) => Math.min(...by[a]) - Math.min(...by[b]));
  const cnt = (f) => { const L0 = qs.map((x, i) => (f(x) ? mk[i] : null)).filter((m) => m !== null); return `<b>${L0.filter((m) => m === 1).length}</b> sur ${L0.length}`; };
  const lv1 = qs.every((x, i) => x.n !== 1 || mk[i] === 1);
  h(`${brand}<div class="eyebrow">Évaluation bilan blanche · résultats</div><h2>Où tu en es</h2>
  <div class="card stack"><p><b>${E.done.juste}</b> question${E.done.juste > 1 ? "s" : ""} juste${E.done.juste > 1 ? "s" : ""} sur ${n}${E.done.partie ? ` · <b>${E.done.partie}</b> à moitié` : ""}${E.done.faux ? ` · <b>${E.done.faux}</b> à revoir` : ""}</p>
    <p class="small">Partie 1 (sans calculatrice) : ${cnt((x) => x.p === 1)} · Partie 2 (calculatrice) : ${cnt((x) => x.p === 2)}</p>
    <p class="small evc-lvres">Par niveau : ${[1, 2, 3].map((l) => `<span class="evc-st">${EVACOM.LV[l][0]}</span> ${cnt((x) => x.n === l)}`).join(" · ")}</p>
    <p class="small muted">${lv1 ? "Les questions ★ sont acquises : vise maintenant les ★★, puis les ★★★." : "Commence par les questions ★ : ce sont des points sûrs, à ne pas laisser filer."} Ce n'est pas une note : c'est pour savoir quoi travailler d'ici l'évaluation bilan.</p></div>
  ${weak.length ? `<div class="card flat stack"><h3>À retravailler</h3><ul class="evc-weak">${weak.map((id) => `<li><span>${esc(nLabel(id))}</span>${typeof LESSONS !== "undefined" && LESSONS[id] ? `<button type="button" class="btn-ghost small evc-les" data-id="${id}">📖 Rappel</button>` : ""}</li>`).join("")}</ul>
    <button class="btn-primary" id="rev">Réviser ces notions maintenant</button></div>` : '<div class="card flat"><p>Tout est juste : bravo ! Refais un sujet blanc dans quelques jours pour le garder.</p></div>'}
  ${ok.length ? `<div class="card flat"><h3>✓ Acquis</h3><ul>${ok.map((id) => `<li>${esc(nLabel(id))}</li>`).join("")}</ul></div>` : ""}
  <div class="card flat"><p class="small muted">À l'épreuve, l'écriture mathématique (pas de fausse égalité) et l'absence d'arrondi intermédiaire comptent aussi : relis-toi avec ces deux points en tête.</p></div>
  <div class="row"><button class="btn-primary" id="again">Un autre sujet blanc</button><button class="btn-ghost" id="home">Retour</button></div>`);
  if (E.done.juste >= 0.8 * n && typeof burst === "function") burst();
  app.querySelectorAll(".evc-les").forEach((b) => (b.onclick = () => screenLesson(b.dataset.id, screenEvacomResult, true)));
  if (document.getElementById("rev")) document.getElementById("rev").onclick = () => {
    const plan = weak.filter((id) => typeof GEN === "undefined" || GEN[id]).slice(0, 6).flatMap((id) => [id + "|2", id + "|3"]);
    if (!plan.length) return;
    session = { plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true };
    nextQuestion();
  };
  document.getElementById("again").onclick = () => screenEvacom(true);
  document.getElementById("home").onclick = () => { homeTab = evcBack; screenHome(); };
}

// @paquet 11o — 02.12 : formes de 11e (Fonctions, Transformations…), 11e seule

/* ===================== 30.11 : 10. Fonctions de 11e (repere, tabval, affine, fctlec) =====================
   Modelé sur les évaluations « Fonctions » de 11e de l'enseignant (années précédentes) et la théorie de 11e (notion de
   fonction, tableau de valeurs, représentation graphique, types de fonctions, linéaire, affine, expression par deux
   points, résolution graphique) : tableau « type, pente, ordonnée à l'origine, image » ; fonction linéaire depuis un
   tableau (fractions, décimaux) ; hausse puis baisse en % ; expression d'une situation ; f(0) et f(−4) donnés ; deux
   images ; x² − 2x + 1 (tableau de valeurs pour tracer) ; types depuis un tableau ou un graphique ; images et pré-images
   lues ; résolution graphique de f(x) = g(x) vérifiée par le calcul ; tarifs à comparer ; volumes égaux.
   Règle de l'enseignant (28–30.11) : les niveaux règlent la DIFFICULTÉ (1 = une technique de l'année, 2 = enchaînement,
   3 = niveau d'une évaluation), chaque niveau MÉLANGE les techniques (TECH). Mécanisme d'Équations 1 (src/ch1c_eq.js) :
   une entrée VARX par niveau, f.co = [11] et f.only : la 11e ne tire que ces formes, la 9e, la 10e, le Collège et la MP
   gardent leur tirage. Placé ici (riche_11c.js, paquet 11s, chargé après perco.js et les modules qui remplissent COMPS) :
   les accesseurs TECH / COMPS de la 11e ne sont pas écrasés. Figures construites à partir des valeurs, jamais la réponse écrite dessus. */
// @chapitre repere tabval affine fctlec — 10. Fonctions de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const nz2 = (a, b) => { let v; do v = R.int(a, b); while (Math.abs(v) < 2); return v; };
  const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const den = (v) => { for (let d = 1; d <= 200; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-7) return d; return 0; };
  const dec = (v) => { const d = den(v); return d && 1e4 % d === 0 && d > 1 && [2, 4, 5, 10, 20, 25, 50, 100].includes(d); };
  /* nombre en TeX : entier, fraction (\frac) ou décimal (virgule) selon le cas ; fS = saisie (« -3/4 ») */
  const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(4)).replace(".", "{,}"); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
  const dT = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
  const Q = (v, s) => M(dT(v) + "\\ \\text{" + s + "}");
  const fS = (v) => { const d = den(v); return d === 1 ? String(Math.round(v)) : d ? Math.round(v * d) + "/" + d : String(v); };
  const pT = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
  /* 07.12 nuit (testeur 11e, 5e ronde, n° 6 : « \\frac{3}{2}^2 ») : base d'une puissance, parenthèses aussi pour une fraction positive */
  const pP = (v) => (v < 0 || !Number.isInteger(v) ? "\\left(" + fT(v) + "\\right)" : fT(v));
  const pD = (v) => (v < 0 ? "(" + dT(v) + ")" : dT(v));
  const sg = (v, D) => (v < 0 ? " - " + (D ? dT(-v) : fT(-v)) : " + " + (D ? dT(v) : fT(v)));
  const cx = (a, D) => (a === 1 ? "" : a === -1 ? "-" : D ? dT(a) : fT(a)); /* coefficient de x */
  const lin = (a, b, D) => (a === 0 ? (D ? dT(b) : fT(b)) : cx(a, D) + "x" + (b ? sg(b, D) : ""));
  const linP = (a, b) => (a === 0 ? fS(b) : (a === 1 ? "" : a === -1 ? "-" : fS(a) + "*") + "x" + (b ? (b < 0 ? "-" : "+") + fS(Math.abs(b)) : ""));
  const quad = (b, c) => "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? sg(c) : "");
  const sub2 = (b, c, x) => pP(x) + "^2" + (b ? (b < 0 ? " - " : " + ") + Math.abs(b) + " \\cdot " + pT(x) : "") + (c ? sg(c) : ""); /* x² + bx + c en x */
  const subL = (a, b, x, D) => (D ? dT(a) : fT(a)) + " \\cdot " + (D ? pD(x) : pT(x)) + (b ? sg(b, D) : "");
  const who = () => pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Maël", "Zoé"]);
  const pt = (n, x, y) => M(n + "(" + fT(x) + " \\,;\\, " + fT(y) + ")");
  const tab = (xs, ys) => M("\\begin{array}{c|" + xs.map(() => "c").join("|") + "} x & " + xs.join(" & ") + " \\\\ \\hline f(x) & " + ys.join(" & ") + " \\end{array}");
  const PL = (fns, pts = [], o = {}) => FIG.plot(fns, pts, Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
  const ok = (t, v) => t && isFinite(t.v) && Math.abs(t.v - v) > 1e-9;
  const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m }), TX = (e, m) => ({ e, m }), TS = (s, m) => ({ s, m });
  const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
  const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
  const base = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, co: [11] }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; return x; };
  const Qv = (q, v, sol, o = {}) => { const seen = new Set(), V = Number.isInteger(r6(v)) ? r6(v) : v; return Object.assign(base(q, { kind: "value", value: V }, sol, Object.assign({ canon: Number.isInteger(V) || dec(V) ? undefined : fS(V) }, o)), { traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - V) > 1e-7 && !seen.has(r6(t.v)) && seen.add(r6(t.v))) }); };
  const Qp = (q, vals, sol, o = {}) => { const k = (V) => V.map((v) => r6(v)).join(";"), seen = new Set([k(vals)]);
    return Object.assign(base(q, { kind: "pair", values: vals.map(r6) }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o)), { traps: (o.traps || []).filter((t) => t.spec.values.every(isFinite) && !seen.has(k(t.spec.values)) && seen.add(k(t.spec.values))) }); };
  const Qx = (q, expr, sol, o = {}) => { let tg = null; try { tg = Expr.parse(expr); } catch (e) {}
    return Object.assign(base(q, { kind: "expr", expr }, sol, Object.assign({ canon: expr.replace(/\*/g, "") }, o)), { traps: (o.traps || []).filter((t) => { try { return tg && !Expr.equivalent(Expr.parse(t.e), tg); } catch (e) { return false; } }) }); };
  const Qs = (q, vals, sol, o = {}) => { const u = [...new Set(vals.map(r6))].sort((a, b) => a - b), same = (A) => A.length === u.length && [...A].sort((a, b) => a - b).every((v, i) => Math.abs(v - u[i]) < 1e-9);
    return Object.assign(base(q, { kind: "set", values: u }, sol, Object.assign({ canon: u.map(fS).join(" ; ") }, o)), { traps: (o.traps || []).filter((t) => t.s.every(isFinite) && !same(t.s)) }); };
  /* question à choix numérotés : opts = [[texte, juste ?, pourquoi pas], …] dans l'ordre affiché */
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const PENTES = [2, -2, 3, -3, 1 / 2, -1 / 2, 2 / 3, -2 / 3, 3 / 2, -3 / 2, 3 / 4, -3 / 4];

  // ===================== repere : points et courbes =====================
  const surCourbe = () => { const q2 = R.rand() < 0.5; let f, ex, x;
    if (q2) { const b = pk([-4, -3, -2, 2, 3]), c = pk([-5, -3, -2, 2, 4]); f = (t) => t * t + b * t + c; ex = quad(b, c); x = pk([-3, -2, 2, 3]); var calc = sub2(b, c, x); }
    else { const a = pk([-3, -2, 2, 3, 4, 3 / 2, -1 / 2]), b = nz2(-6, 6); x = pk([-4, -2, 2, 4, 6]); f = (t) => a * t + b; ex = lin(a, b); var calc = subL(a, b, x); }
    const yes = R.rand() < 0.5, y = yes ? f(x) : f(x) + pk([-2, 2, 1]);
    if (Math.abs(y) < 2 || Math.abs(f(x)) < 2) return null;
    return choose("Le point " + pt("P", x, y) + " est-il sur la représentation graphique de " + M("f(x) = " + ex) + " ?", [["oui", yes, "on calcule " + M("f(" + x + ") = " + fT(f(x))) + ", pas " + M(fT(y)) + "."], ["non", !yes, "on calcule " + M("f(" + x + ") = " + fT(f(x))) + " : c'est bien l'ordonnée de P."], ["on ne peut pas savoir sans tracer la courbe", false, "il suffit de calculer f(" + x + ") et de comparer à l'ordonnée de P."]],
      M("f(" + x + ") = " + calc + " = " + fT(f(x))) + (yes ? " : c'est l'ordonnée de " + M("P") + ", le point est sur la courbe." : M(" \\neq " + fT(y)) + " : le point n'est pas sur la courbe."),
      { ctx: "sur-courbe", guide: [GS("Calcule l'image de l'abscisse de " + M("P") + " : " + M("f(" + x + ")") + " = ?", f(x), M("f(" + x + ") = " + calc + " = " + fT(f(x))) + ".")] }); };
  const ordonneePoint = () => { const a = pk([1, 1, 2, -1]), b = pk([-4, -3, -2, 2, 3, 4]), c = pk([-5, -3, -1, 2, 5]), x = -R.int(2, 4), y = a * x * x + b * x + c; if (Math.abs(y) < 2) return null;
    const ex = (a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + (b < 0 ? " - " + -b : " + " + b) + "x" + sg(c), calc = (a === 1 ? "" : a === -1 ? "-" : a + " \\cdot ") + "(" + x + ")^2" + (b < 0 ? " - " + -b : " + " + b) + " \\cdot (" + x + ")" + sg(c);
    return Qv("Le point " + M("A(" + x + " \\,;\\, ?)") + " est sur la courbe de " + M("f(x) = " + ex) + ". Quelle est son ordonnée ?", y, "L'ordonnée de " + M("A") + " est l'image de son abscisse : " + M("f(" + x + ") = " + calc + " = " + a * x * x + sg(b * x) + sg(c) + " = " + y) + ".",
      { ctx: "ordonnee-point", guide: [GS(M((a === 1 ? "" : a + " \\cdot ") + "(" + x + ")^2") + " = ? (un carré est positif)", a * x * x, M(a * x * x) + "."), GS(M(b + " \\cdot (" + x + ")") + " = ?", b * x, M(b * x) + "."), GS("Ordonnée " + M("f(" + x + ")") + " = ?", y, M(y) + ".")],
        traps: [TR(-a * x * x + b * x + c, "Tu as gardé le signe « − » : le carré d'un nombre négatif est positif."), TR(a * x * x - b * x + c, "Attention au signe de " + b + " · (" + x + ")."), TR(x, "On demande l'ordonnée (l'image), pas l'abscisse.")] }); };
  const pointTableau = () => { const [p, q] = pk([[2, 3], [-2, 3], [3, 4], [-3, 4], [1, 2], [-1, 2], [3, 2], [-5, 2]]), a = p / q, b = nz2(-5, 5), x = q * pk([-2, -1, 2]), y = a * x + b; if (Math.abs(y) < 2 || Math.abs(x) === Math.abs(y)) return null;
    return Qp("Pour représenter " + M("f(x) = " + lin(a, b)) + ", on calcule un tableau de valeurs. Quel couple de valeurs " + M("(x\\,;\\,y)") + " obtient-on dans la colonne " + M("x = " + x) + " ? Réponds « x ; y ».", [x, y], /* 04.12 (commentaire de l'enseignant sur repere-1-le5 : « quel point… plutôt quel couple de valeurs ») */
      M("f(" + x + ") = " + subL(a, b, x) + " = " + fT(a * x) + sg(b) + " = " + fT(y)) + " : on place " + pt("", x, y) + ".",
      { ctx: "point-tableau", guide: [GS(M(fT(a) + " \\cdot " + pT(x)) + " = ?", a * x, M(fT(a * x)) + "."), GS(M("f(" + x + ")") + " = ?", y, M(fT(y)) + "."), GP("Couple de valeurs « x ; y » ?", [x, y], pt("", x, y) + " : c'est le point à placer.")],
        traps: [TP([y, x], "La valeur de x s'écrit en premier."), TP([x, a * x], "N'oublie pas l'ordonnée à l'origine " + fT(b) + "."), TP([x, -a * x + b], "Attention au signe du produit.")] }); };
  const sommetLu = () => { const s = pk([1, -1]), h = nz(-3, 3), k = s > 0 ? nz2(-5, -1) : R.int(2, 5); if (Math.abs(h) === Math.abs(k)) return null;
    const f = (x) => s * (x - h) ** 2 + k, P2 = [h - 2, h + 2].map((x) => [x, f(x), ""]);
    return Qp("La courbe représente la fonction quadratique " + M("f") + ". Lis les coordonnées de son sommet " + M("S") + " (le point le plus " + (s > 0 ? "bas" : "haut") + "). Réponds « x ; y ».", [h, k],
      "Le point le plus " + (s > 0 ? "bas" : "haut") + " de la parabole est " + pt("S", h, k) + " : abscisse " + M(h) + " (axe horizontal), ordonnée " + M(k) + " (axe vertical).",
      { ctx: "sommet-lu", fig: PL([{ f }], [[h, k, "S"]].concat(P2), { yr: [-6, 6] }), guide: [GS("Abscisse de " + M("S") + " (lis sur l'axe horizontal) ?", h, M(h) + "."), GS("Ordonnée de " + M("S") + " (lis sur l'axe vertical) ?", k, M(k) + "."), GP("Coordonnées « x ; y » ?", [h, k], pt("S", h, k) + ".")],
        traps: [TP([k, h], "Un point s'écrit (abscisse ; ordonnée)."), TP([-h, k], "Le sommet est " + (h < 0 ? "à gauche" : "à droite") + " de l'axe vertical."), TP([0, f(0)], "Ça, c'est le point où la courbe coupe l'axe vertical, pas le sommet.")] }); };
  const abscissePoint = () => { const [p, q] = pk([[2, 1], [3, 1], [-2, 1], [-3, 1], [4, 1], [2, 3], [-3, 2], [3, 4], [5, 2]]), a = p / q, b = nz2(-7, 7), x = q * nz2(-4, 4), y = a * x + b; if (Math.abs(y) < 2 || y === x) return null;
    return Qv("Le point " + M("B(? \\,;\\, " + fT(y) + ")") + " est sur la droite de " + M("f(x) = " + lin(a, b)) + ". Quelle est son abscisse ?", x,
      "On résout " + M(lin(a, b) + " = " + fT(y)) + " : " + M(cx(a) + "x = " + fT(y - b)) + ", " + M("x = " + fT(y - b) + (q === 1 ? " : " + pT(a) : " \\cdot " + pT(1 / a)) + " = " + x) + ".",
      { ctx: "abscisse-point", guide: [GS("On résout " + M("f(x) = " + fT(y)) + ". Après avoir soustrait " + M(fT(b)) + " des deux côtés : " + M(cx(a) + "x") + " = ?", y - b, M(fT(y - b)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + ".")],
        traps: [TR(a * y + b, "Ça, c'est f(" + fT(y) + ") ; on cherche le x dont l'image vaut " + fT(y) + "."), TR((y + b) / a, "Pour isoler " + cx(a) + "x, on soustrait " + fT(b) + " (on n'ajoute pas)."), TR((y - b) * a, "On divise par " + fT(a) + " (on ne multiplie pas).")] }); };
  const intrus = () => { const q2 = R.rand() < 0.5; let f, ex, xs, A, B;
    if (q2) { A = pk([-4, -2, 2, 4]); B = pk([-3, -1, 1, 3, 5]); f = (t) => t * t + A * t + B; ex = quad(A, B); xs = sh([-3, -2, -1, 1, 2, 3]).slice(0, 4); }
    else { const [p, q] = pk([[1, 2], [-1, 2], [2, 3], [-2, 3], [3, 4], [-3, 2]]); A = p / q; B = nz2(-4, 4); f = (t) => A * t + B; ex = lin(A, B); xs = sh([-2, -1, 1, 2, 3].map((t) => t * q)).slice(0, 4); }
    xs.sort((u, v) => u - v); const bad = R.int(0, 3), xb = xs[bad];
    /* erreurs typiques : (−3)² compté négatif, signe du produit */
    const wrong = q2 ? (xb < 0 ? f(xb) - 2 * xb * xb : f(xb) - 2 * A * xb) : -A * xb + B;
    if (Math.abs(wrong - f(xb)) < 1e-9) return null;
    const y = xs.map((x, i) => (i === bad ? wrong : f(x))), nm = ["A", "B", "C", "D"], w = who();
    return choose("Pour tracer la courbe de " + M("f(x) = " + ex) + ", " + w + " a calculé quatre points. Un seul est faux : lequel ?", xs.map((x, i) => [pt(nm[i], x, y[i]), i === bad, M("f(" + x + ") = " + fT(f(x))) + " : ce point est juste."]),
      M("f(" + xb + ") = " + (q2 ? sub2(A, B, xb) : subL(A, B, xb)) + " = " + fT(f(xb))) + ", pas " + M(fT(wrong)) + " : le point " + M(nm[bad]) + " n'est pas sur la courbe.",
      { ctx: "intrus-tableau", guide: [GS("Calcule " + M("f(" + xb + ")") + " pour vérifier le point " + M(nm[bad]) + " :", f(xb), M(fT(f(xb))) + ".")] }); };
  const coupeAxes = () => { const [p, q] = pk([[2, 1], [-2, 1], [3, 1], [-3, 1], [4, 1], [1, 2], [-1, 2], [2, 3], [-3, 2], [-4, 3]]), a = p / q, x0 = nz2(-6, 6), b = -a * x0; if (!Number.isInteger(r6(b)) || Math.abs(b) < 2 || Math.abs(b) > 12) return null;
    return Qp("Quelles sont les coordonnées du point où la droite de " + M("f(x) = " + lin(a, b)) + " coupe l'axe des abscisses (l'axe horizontal) ? Réponds « x ; y ».", [x0, 0],
      "Sur l'axe des abscisses, " + M("y = 0") + " : on résout " + M(lin(a, b) + " = 0") + ", " + M(cx(a) + "x = " + fT(-b)) + ", " + M("x = " + x0) + ". Le point est " + pt("", x0, 0) + ".",
      { ctx: "coupe-axes", guide: [GS("Sur l'axe horizontal, l'ordonnée vaut 0 : on résout " + M(lin(a, b) + " = 0") + ". " + M(cx(a) + "x") + " = ?", -b, M(fT(-b)) + "."), GS(M("x") + " = ?", x0, M(x0) + "."), GP("Point « x ; y » ?", [x0, 0], pt("", x0, 0) + ".")],
        traps: [TP([0, b], "Ça, c'est le point de l'axe vertical (ordonnée à l'origine)."), TP([-x0, 0], "Pour isoler " + cx(a) + "x, on soustrait " + fT(b) + " des deux côtés."), TP([0, x0], "Sur l'axe horizontal, c'est l'ordonnée qui vaut 0 : (x ; 0).")] }); };
  const paramPoint = () => { const q2 = R.rand() < 0.4, x0 = pk([-3, -2, 2, 3, 4]), c = nz2(-6, 6);
    let m = pk([2, 3, -2, -3, 1 / 2, -3 / 2, 5 / 2, 4]); if (q2) m = pk([2, 3, -2, -4, 5]);
    const y0 = q2 ? x0 * x0 + m * x0 + c : m * x0 + c; if (Math.abs(y0) < 2 || !Number.isInteger(r6(y0))) return null;
    const ex = q2 ? "x^2 + mx" + sg(c) : "mx" + sg(c), lhs = (q2 ? x0 * x0 + " + " : "") + pT(x0) + " \\cdot m" + sg(c);
    return Qv("Pour quelle valeur de " + M("m") + " le point " + pt("P", x0, y0) + " est-il sur la courbe de " + M("f(x) = " + ex) + " ?", m,
      "On écrit " + M("f(" + x0 + ") = " + y0) + " : " + M((q2 ? pT(x0) + "^2 + m \\cdot " + pT(x0) : "m \\cdot " + pT(x0)) + sg(c) + " = " + y0) + ", donc " + M(x0 + "m = " + (y0 - c - (q2 ? x0 * x0 : 0))) + " et " + M("m = " + fT(m)) + ".",
      { ctx: "param-point", guide: [GS("On remplace " + M("x") + " par " + M(x0) + " et " + M("f(x)") + " par " + M(y0) + " : " + M(lhs + " = " + y0) + ". Que vaut " + M(x0 + "m") + " ?", y0 - c - (q2 ? x0 * x0 : 0), M(x0 + "m = " + (y0 - c - (q2 ? x0 * x0 : 0))) + "."), GS(M("m") + " = ?", m, M("m = " + fT(m)) + ".")],
        traps: [TR((y0 + c - (q2 ? x0 * x0 : 0)) / x0, "On soustrait " + fT(c) + " des deux côtés."), TR(x0 * (y0 - c - (q2 ? x0 * x0 : 0)), "On divise par " + x0 + ", on ne multiplie pas."), TR(q2 ? (y0 - c + x0 * x0) / x0 : y0 / x0, q2 ? "Tu as gardé le signe « − » : le carré d'un nombre négatif est positif." : "N'oublie pas le terme " + fT(c) + ".")] }); };
  const sommetTableau = () => { const h = pk([-1, 1, 2]), k = pk([-4, -3, -5, -1]), b = -2 * h, c = h * h + k, f = (x) => x * x + b * x + c, xs = [h - 2, h - 1, h, h + 1, h + 2];
    if (c === 0 || Math.abs(k) === Math.abs(h)) return null;
    return Qp("On veut tracer la courbe de " + M("f(x) = " + quad(b, c)) + ". Complète le tableau de valeurs, puis donne les coordonnées du point le plus bas de la courbe. Réponds « x ; y ». " + tab(xs, xs.map(() => "\\ldots")), [h, k],
      "Tableau : " + xs.map((x) => M("f(" + x + ") = " + f(x))).join(", ") + ". Les images sont symétriques autour de " + M("x = " + h) + " et la plus petite est " + M(k) + " : le sommet est " + pt("S", h, k) + ".",
      { ctx: "sommet-tableau", guide: [GS("Calcule " + M("f(" + (h - 1) + ")") + " :", f(h - 1), M(f(h - 1)) + "."), GS("Calcule " + M("f(" + (h + 1) + ")") + " : (même image, par symétrie)", f(h + 1), M(f(h + 1)) + "."), GS("Le sommet est au milieu, en " + M("x = " + h) + ". " + M("f(" + h + ")") + " = ?", k, M(k) + "."), GP("Point le plus bas « x ; y » ?", [h, k], pt("S", h, k) + ".")],
        traps: [TP([0, c], "Ça, c'est f(0), le point de l'axe vertical, pas le point le plus bas."), TP([k, h], "Un point s'écrit (abscisse ; ordonnée)."), TP([h, -k], "Calcule f(" + h + ") avec soin.")] }); };
  const interCalc = () => { let a1, a2, b1, b2, x, y; for (let t = 0; t < 40; t++) { a1 = pk([2, 3, -1, 1 / 2, -2]); a2 = pk([-2, -3, 1, -1 / 2, 4]); x = nz2(-4, 4); b1 = nz(-6, 6); y = a1 * x + b1; b2 = y - a2 * x; if (a1 !== a2 && Number.isInteger(r6(b2)) && Number.isInteger(r6(y)) && Math.abs(b2) <= 9 && Math.abs(y) >= 2 && b2 && x !== y) break; x = null; }
    if (x === null) return null;
    return Qp("Calcule les coordonnées du point d'intersection des droites de " + M("f(x) = " + lin(a1, b1)) + " et " + M("g(x) = " + lin(a2, b2)) + ". Réponds « x ; y ».", [x, y],
      "On résout " + M("f(x) = g(x)") + " : " + M(lin(a1, b1) + " = " + lin(a2, b2)) + ", " + M(fT(r6(a1 - a2)) + "x = " + fT(b2 - b1)) + ", " + M("x = " + x) + " ; puis " + M("y = f(" + x + ") = " + y) + ". Point " + pt("I", x, y) + ".",
      { ctx: "inter-calc", guide: [GS("Plan : écris l'équation que vérifie l'abscisse du point commun. Les x regroupés à gauche, que vaut le membre de droite ?", b2 - b1, M("f(x) = g(x)") + " : " + M(lin(a1, b1) + " = " + lin(a2, b2)) + ", " + M(fT(r6(a1 - a2)) + "x = " + fT(b2 - b1)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + "."), GS(M("y = f(" + x + ")") + " = ?", y, M(y) + "."), GP("Point « x ; y » ?", [x, y], pt("I", x, y) + ".")],
        traps: [TP([y, x], "Un point s'écrit (abscisse ; ordonnée)."), TP([x, a1 * x - b1], "Calcule y avec l'expression complète de f."), TP([-x, a1 * -x + b1], "En regroupant, attention aux signes.")] }); };
  const interLuPair = () => { let a1, a2, b1, b2, x, y; for (let t = 0; t < 40; t++) { a1 = pk([1, 2, -1, 1 / 2, 3]); a2 = pk([-1, -2, 1 / 2, -3, 2]); x = nz(-3, 3); y = nz(-4, 4); b1 = y - a1 * x; b2 = y - a2 * x; if (a1 !== a2 && Number.isInteger(r6(b1)) && Number.isInteger(r6(b2)) && Math.abs(b1) <= 5 && Math.abs(b2) <= 5 && Math.abs(x) !== Math.abs(y)) break; x = null; }
    if (x === null) return null;
    const T1 = tagL(a1, b1, x, "f"), T2 = tagL(a2, b2, x, "g");
    return Qp("Les droites représentent " + M("f(x) = " + lin(a1, b1)) + " et " + M("g(x) = " + lin(a2, b2)) + ". Lis les coordonnées de leur point d'intersection, puis vérifie-les par le calcul. Réponds « x ; y ».", [x, y],
      "Les droites se coupent en " + pt("I", x, y) + ". Vérification : " + M("f(" + x + ") = " + subL(a1, b1, x) + " = " + y) + " et " + M("g(" + x + ") = " + subL(a2, b2, x) + " = " + y) + ".",
      { ctx: "inter-lu", fig: PL([{ f: (t) => a1 * t + b1 }, { f: (t) => a2 * t + b2 }], [], { tags: [T1, T2] }), guide: [GS("Abscisse du point d'intersection (axe horizontal) ?", x, M(x) + "."), GS("Vérifie : " + M("f(" + x + ")") + " = ?", y, M(y) + " ; on trouve la même valeur avec g."), GP("Point « x ; y » ?", [x, y], pt("I", x, y) + ".")],
        traps: [TP([y, x], "Un point s'écrit (abscisse ; ordonnée)."), TP([0, b1], "Ça, c'est l'ordonnée à l'origine de f, pas le point commun.")] }); };

  // ===================== tabval : tableau de valeurs, images, antécédents =====================
  const imageFrac = () => { const [p, q] = pk([[3, 4], [-3, 4], [2, 3], [-2, 3], [5, 2], [-1, 2], [4, 5], [-3, 5]]), a = p / q, b = nz2(-7, 7), x = q * pk([-3, -2, 2, 3]), v = a * x + b; if (Math.abs(v) < 2) return null;
    return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule " + M("f(" + x + ")") + " pour compléter le tableau de valeurs.", v, M("f(" + x + ") = " + subL(a, b, x) + " = " + fT(a * x) + sg(b) + " = " + fT(v)) + ".",
      { ctx: "image-frac", guide: [GS(M(fT(a) + " \\cdot " + pT(x)) + " = ? (" + M(fT(a)) + " de " + M(x) + ")", a * x, M(fT(a * x)) + "."), GS(M("f(" + x + ")") + " = ?", v, M(fT(v)) + ".")],
        traps: [TR(-a * x + b, "Attention au signe du produit."), TR(a * x, "N'oublie pas d'ajouter " + fT(b) + "."), TR(x / a + b, "On multiplie x par " + fT(a) + " (on ne divise pas).")] }); };
  const imageQuad = () => { const b = pk([-4, -3, -2, 2, 3, 5]), c = pk([-6, -3, -1, 1, 4]), x = -R.int(2, 5), v = x * x + b * x + c; if (Math.abs(v) < 2) return null;
    return Qv("Soit " + M("f(x) = " + quad(b, c)) + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = " + sub2(b, c, x) + " = " + x * x + sg(b * x) + sg(c) + " = " + v) + ".",
      { ctx: "image-quad", guide: [GS(M("(" + x + ")^2") + " = ?", x * x, M(x * x) + " (un carré est positif)."), GS(M(b + " \\cdot (" + x + ")") + " = ?", b * x, M(b * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")],
        traps: [TR(-x * x + b * x + c, "Tu as gardé le signe « − » : le carré d'un nombre négatif est positif (les parenthèses comptent)."), TR(x * x - b * x + c, "Attention au signe de " + b + " · (" + x + ")."), TR(2 * x + b * x + c, "x² n'est pas 2x.")] }); };
  const imagePuiss = () => { const t = pk(["cube", "inverse", "carre"]);
    if (t === "cube") { const a = pk([2, 3, -2, 1 / 2]), x = pk([-2, -3, 2, 3]), v = a * x ** 3; if (a === 1 / 2 && x % 2) return null;
      return Qv("Soit " + M("f(x) = " + cx(a) + "x^3") + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = " + fT(a) + " \\cdot " + pT(x) + "^3 = " + fT(a) + " \\cdot " + pT(x ** 3) + " = " + fT(v)) + ".",
        { ctx: "image-puiss", guide: [GS(M(pT(x) + "^3 = " + pT(x) + " \\cdot " + pT(x) + " \\cdot " + pT(x)) + " = ?", x ** 3, M(x ** 3) + " (trois facteurs : " + (x < 0 ? "le signe reste négatif" : "positif") + ")."), GS(M("f(" + x + ")") + " = ?", v, M(fT(v)) + ".")],
          traps: [TR(a * 3 * x, "x³ n'est pas 3x."), TR(-v, "Un cube garde le signe du nombre."), TR((a * x) ** 3, "Le cube porte sur x seulement.")] }); }
    if (t === "inverse") { const x = pk([-2, -3, -4, 3, 4, -6]), m = pk([2, 3, -2, 5]), a = x * m * pk([1, 2]), v = a / x;
      return Qv("Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = \\frac{" + a + "}{" + x + "} = " + fT(v)) + ".",
        { ctx: "image-puiss", guide: [GS(M(a + " \\div " + pT(x)) + " = ?", v, M(fT(v)) + ".")], traps: [TR(x / a, "C'est " + a + " divisé par x (et non l'inverse)."), TR(-v, "Règle des signes de la division."), TR(a * x, "On divise, on ne multiplie pas.")] }); }
    const a = pk([-2, -3, 3, -1 / 2]), x = pk([-2, -3, -4, 4, 3]), v = a * x * x; if (a === -1 / 2 && x % 2) return null;
    return Qv("Soit " + M("f(x) = " + cx(a) + "x^2") + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = " + fT(a) + " \\cdot " + pT(x) + "^2 = " + fT(a) + " \\cdot " + x * x + " = " + fT(v)) + ".",
      { ctx: "image-puiss", guide: [GS(M(pP(x) + "^2") + " = ?", x * x, M(x * x) + "."), GS(M("f(" + x + ")") + " = ?", v, M(fT(v)) + ".")], traps: [TR((a * x) ** 2, "Le carré porte sur x seulement : " + fT(a) + " · x², pas (" + fT(a) + "x)²."), TR(-v, "x² est positif ; le signe vient de " + fT(a) + "."), TR(a * 2 * x, "x² n'est pas 2x.")] }); };
  const antecedent = () => { const a = nz2(-5, 6), b = nz2(-9, 9), x = nz2(-7, 7), y = a * x + b; if (Math.abs(y) < 2 || y === x) return null;
    return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Quel nombre " + M("x") + " a pour image " + M(y) + " par " + M("f") + " ? (on cherche sa pré-image)", x,
      "On résout " + M("f(x) = " + y) + " : " + M(lin(a, b) + " = " + y) + ", " + M(a + "x = " + (y - b)) + ", " + M("x = " + x) + ".",
      { ctx: "antecedent", guide: [GS("On résout " + M(lin(a, b) + " = " + y) + ". " + M(a + "x") + " = ?", y - b, M(y - b) + "."), GS(M("x") + " = ?", x, M(x) + ".")],
        traps: [TR(a * y + b, "Ça, c'est l'image de " + y + ". On cherche le x dont l'image vaut " + y + "."), TR((y + b) / a, "Pour isoler " + a + "x, on soustrait " + b + "."), TR(-x, "Attention aux signes en divisant par " + a + ".")] }); };
  const imageFrac2 = () => { const [p, q] = pk([[-2, 3], [2, 3], [3, 4], [-3, 4], [1, 3], [-5, 6]]), [r, s] = pk([[4, 5], [1, 2], [-3, 5], [-1, 3], [5, 2]]), a = p / q, b = r / s, x = pk([2, 3, -1, -2, 4]), v = a * x + b;
    if (Number.isInteger(r6(v)) || den(v) > 30 || Number.isInteger(r6(a * x)) && Math.abs(a * x) < 2) return null;
    return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule l'image de " + M(x) + " par " + M("f") + " (fraction irréductible).", v,
      M("f(" + x + ") = " + subL(a, b, x) + " = " + fT(a * x) + sg(b) + " = " + fT(v)) + " (même dénominateur pour additionner).",
      { ctx: "image-frac2", canon: fS(v), guide: [GS(M(fT(a) + " \\cdot " + pT(x)) + " = ?", a * x, M(fT(a * x)) + "."), GS("Additionne " + M(fT(a * x) + sg(b)) + " (dénominateur commun) :", v, M(fT(v)) + ".")],
        traps: [TR(-a * x + b, "Attention au signe de " + fT(a) + " · " + x + "."), TR(a * x - b, "Attention au signe de " + fT(b) + "."), TR(r6((p * x + r) / (q + s)), "On n'additionne pas les dénominateurs : on met au même dénominateur.")] }); };
  const imageRacine = () => { const ant = R.rand() < 0.5, a = pk([2, 3, -2, 1]), b = nz2(-6, 6), r = R.int(2, 9);
    if (!ant) { const x = r * r, v = a * r + b; if (Math.abs(v) < 2) return null;
      return Qv("Soit " + M("f(x) = " + cx(a) + "\\sqrt{x}" + sg(b)) + ". Calcule " + M("f(" + x + ")") + ".", v, M("f(" + x + ") = " + (a === 1 ? "" : a + " \\cdot ") + "\\sqrt{" + x + "}" + sg(b) + " = " + (a === 1 ? "" : a + " \\cdot ") + r + sg(b) + " = " + v) + ".",
        { ctx: "image-racine", guide: [GS(M("\\sqrt{" + x + "}") + " = ?", r, M(r) + " (car " + M(r + "^2 = " + x) + ")."), GS(M("f(" + x + ")") + " = ?", v, M(v) + ".")], traps: [TR(a * x / 2 + b, "√" + x + " n'est pas " + x + " ÷ 2."), TR(a * x + b, "N'oublie pas la racine carrée.")] }); }
    const y = a * r + b; if (a < 0 || Math.abs(y) < 2) return null;
    return Qv("Soit " + M("f(x) = " + cx(a) + "\\sqrt{x}" + sg(b)) + ". Quel nombre " + M("x") + " a pour image " + M(y) + " ?", r * r,
      M(cx(a) + "\\sqrt{x}" + sg(b) + " = " + y) + ", " + M(cx(a) + "\\sqrt{x} = " + a * r) + ", " + M("\\sqrt{x} = " + r) + ", donc " + M("x = " + r + "^2 = " + r * r) + ".",
      { ctx: "image-racine", guide: [GS("Isole la racine : " + M("\\sqrt{x}") + " = ?", r, M(r) + "."), GS("Quel nombre a pour racine carrée " + M(r) + " ? " + M("x") + " = ?", r * r, M(r + "^2 = " + r * r) + ".")], traps: [TR(r, "Ça, c'est \\(\\sqrt{x}\\) ; pour trouver \\(x\\), élève ce nombre au carré.") /* 11.12 : le piège ne donne plus la réponse */, TR(2 * r, "Le nombre dont la racine vaut " + r + " est " + r + "², pas 2 · " + r + ".")] }); };
  const antecedentFrac = () => { const [p, q] = pk([[3, 4], [2, 3], [-3, 4], [5, 2], [-2, 5], [4, 3]]), a = p / q, b = nz2(-6, 6), x = pk([2, 3, 5, 6, -1, -2, 7]), y = a * x + b;
    if (Number.isInteger(r6(y)) && R.rand() < 0.6 || Number.isInteger(r6(x * p / q)) || Math.abs(y) < 1e-9) return null;
    return Qv("Soit " + M("f(x) = " + lin(a, b)) + ". Complète le tableau : quel nombre " + M("x") + " a pour image " + M(fT(y)) + " ?", x,
      "On résout " + M(lin(a, b) + " = " + fT(y)) + " : " + M(cx(a) + "x = " + fT(y) + sg(-b) + " = " + fT(y - b)) + ", puis on multiplie par " + M(fT(1 / a)) + " : " + M("x = " + x) + ".",
      { ctx: "antecedent-frac", guide: [GS("Soustrais " + M(fT(b)) + " des deux côtés : " + M(cx(a) + "x") + " = ?", y - b, M(fT(y - b)) + "."), GS("Multiplie par " + M(fT(1 / a)) + " (l'inverse de " + M(fT(a)) + ") : " + M("x") + " = ?", x, M(x) + ".")],
        traps: [TR(a * y + b, "Ça, c'est l'image de " + fT(y) + ". On cherche le x dont l'image vaut " + fT(y) + "."), TR((y + b) / a, "On soustrait " + fT(b) + ", on n'ajoute pas."), TR((y - b) * a, "On divise par " + fT(a) + " : on multiplie par son inverse " + fT(1 / a) + ".")] }); };
  const lineaireTableau = () => { const [x0, y0] = pk([[5, 7], [3, 11], [4, 9], [5, 3], [2, 7], [10, 3], [4, -6], [5, -8]]), a = y0 / x0, img = R.rand() < 0.5;
    if (img) { const d = pk([7, 3, 9, 11].filter((t) => t !== x0 && t !== Math.abs(y0))), n = pk([-2, 2, 4, -3, 5]), x = n / d, v = a * x; if (Number.isInteger(r6(v))) return null;
      return Qv("Ce tableau est celui d'une fonction linéaire " + M("f") + ". Détermine " + M("f(x)") + ", puis complète la case « ? ». " + tab([x0, fT(x)], [y0, "?"]), v,
        "Linéaire : " + M("f(x) = ax") + " avec " + M("a = \\frac{" + y0 + "}{" + x0 + "}") + ", donc " + M("f(x) = " + fT(a) + "x") + " et " + M("f\\left(" + fT(x) + "\\right) = " + fT(a) + " \\cdot " + pT(x) + " = " + fT(v)) + ".",
        { ctx: "lineaire-tableau", canon: fS(v), guide: [GS("Coefficient " + M("a = f(" + x0 + ") \\div " + x0) + " = ?", a, M(fT(a)) + "."), GS(M("f\\left(" + fT(x) + "\\right)") + " = ?", v, M(fT(v)) + ".")],
          traps: [TR(x / a, "f(x) = a · x : on multiplie par a."), TR(x * x0 / y0, "Le coefficient est f(x) ÷ x = " + y0 + "/" + x0 + ", pas l'inverse."), TR(y0 + x - x0, "Une fonction linéaire est une proportionnalité, pas un décalage.")] }); }
    const x = pk([0.5, 1.5, 2.5, 0.3, 0.6, 1.2].filter((t) => Number.isInteger(r6(t * y0 * 10)) && t !== 1)), y = r6(a * x); if (x === undefined || dec(y) === false && !Number.isInteger(y)) return null;
    return Qv("Ce tableau est celui d'une fonction linéaire " + M("f") + ". Détermine " + M("f(x)") + ", puis complète la case « ? ». " + tab([x0, "?"], [y0, dT(y)]), x,
      "Linéaire : " + M("f(x) = " + fT(a) + "x") + ". On résout " + M(fT(a) + "x = " + dT(y)) + " : " + M("x = " + dT(y) + " \\cdot " + fT(1 / a) + " = " + dT(x)) + ".",
      { ctx: "lineaire-tableau", guide: [GS("Coefficient " + M("a = f(" + x0 + ") \\div " + x0) + " = ?", a, M(fT(a)) + "."), GS("Antécédent de " + M(dT(y)) + " : " + M(dT(y) + " \\div a") + " = ?", x, M(dT(x)) + ".")],
        traps: [TR(a * y, "Ça, c'est l'image de " + dT(y) + " ; on cherche le x dont l'image vaut " + dT(y) + "."), TR(y * a * a, "On divise par a, on ne multiplie pas.")] }); };
  const situationCoef = () => { const t = R.int(0, 3);
    if (t === 0) { const B = pk([12, 15, 18, 21, 27]); return Qv("On note " + M("k(x)") + " le volume (en cm³) d'une pyramide de hauteur " + M("x") + " cm dont la base a une aire de " + Q(B, "cm^2") + ". C'est une fonction linéaire " + M("k(x) = ax") + ". Que vaut " + M("a") + " ?", B / 3,
      "Volume d'une pyramide : " + M("\\frac{\\text{aire de la base} \\cdot \\text{hauteur}}{3} = \\frac{" + B + "x}{3}") + ", donc " + M("k(x) = " + B / 3 + "x") + " et " + M("a = " + B / 3) + ".",
      { ctx: "situation-coef", guide: [GS("Volume = aire de la base × hauteur ÷ 3 : " + M("k(x) = " + B + " \\cdot x \\div 3") + ". Coefficient de " + M("x") + " ?", B / 3, M(B / 3) + ".")], traps: [TR(B, "Le volume d'une pyramide est divisé par 3."), TR(B * 3, "On divise par 3 (pas on multiplie).")] }); }
    if (t === 1) { const k = pk([2, 3, 4]), p = pk([2.4, 3.6, 4.5, 5.2, 7.5]), P = r6(p * k); return Qv("Au marché, " + k + " kg de poires coûtent " + Q(P, "CHF") + ". On note " + M("h(x)") + " le prix (en CHF) de " + M("x") + " kg. C'est une fonction linéaire " + M("h(x) = ax") + ". Que vaut " + M("a") + " ?", p,
      "Prix d'un kilo : " + M(dT(P) + " \\div " + k + " = " + dT(p)) + " CHF, donc " + M("h(x) = " + dT(p) + "x") + ".", { ctx: "situation-coef", guide: [GS("Prix d'un kilo " + M(dT(P) + " \\div " + k) + " = ?", p, M(dT(p)) + " CHF.")], traps: [TR(P, "Ça, c'est le prix de " + k + " kg ; a est le prix d'un kilo."), TR(r6(P * k), "On divise par " + k + " pour avoir le prix d'un kilo.")] }); }
    if (t === 2) { const k = pk([2, 3, 4]); return Qv("Un rectangle a une largeur de " + M("x") + " cm et une longueur " + (k === 2 ? "double" : k === 3 ? "triple" : "quadruple") + ". On note " + M("p(x)") + " son périmètre (en cm). C'est une fonction linéaire " + M("p(x) = ax") + ". Que vaut " + M("a") + " ?", 2 * (k + 1),
      M("p(x) = 2 \\cdot (x + " + k + "x) = 2 \\cdot " + (k + 1) + "x = " + 2 * (k + 1) + "x") + ".", { ctx: "situation-coef", guide: [GS("Longueur + largeur = " + M(k + "x + x") + " : combien de x ?", k + 1, M((k + 1) + "x") + "."), GS("Périmètre = 2 × (longueur + largeur) : coefficient ?", 2 * (k + 1), M(2 * (k + 1) + "x") + ".")], traps: [TR(k + 1, "Le périmètre compte deux longueurs et deux largeurs."), TR(k * 2, "N'oublie pas les deux largeurs.")] }); }
    const [u, v] = pk([[4, 6], [3, 8], [5, 6], [6, 7]]); return Qv("On note " + M("V(x)") + " le volume (en cm³) d'un prisme droit de hauteur " + M("x") + " cm dont la base est un triangle rectangle de côtés de l'angle droit " + Q(u, "cm") + " et " + Q(v, "cm") + ". C'est une fonction linéaire " + M("V(x) = ax") + ". Que vaut " + M("a") + " ?", (u * v) / 2,
      "Aire de la base : " + M("\\frac{" + u + " \\cdot " + v + "}{2} = " + (u * v) / 2) + " cm², donc " + M("V(x) = " + (u * v) / 2 + "x") + ".", { ctx: "situation-coef", guide: [GS("Aire du triangle rectangle (base) ?", (u * v) / 2, M((u * v) / 2) + " cm²."), GS("Volume du prisme = aire de la base × hauteur : coefficient de x ?", (u * v) / 2, M((u * v) / 2) + ".")], traps: [TR(u * v, "L'aire d'un triangle rectangle est divisée par 2."), TR((u * v) / 6, "C'est un prisme, pas une pyramide : pas de division par 3.")] }); };
  const autreAntecedent = () => { const h = pk([-2, -1, 1, 2, 3]), b = -2 * h, c = pk([-5, -3, -2, 1, 2]), f = (x) => x * x + b * x + c, d = R.int(2, 4), x1 = pk([h - d, h + d]), x2 = 2 * h - x1, v = f(x1); if (Math.abs(x2) < 2 || x2 === v || Math.abs(v) < 2) return null;
    return Qv("Soit " + M("f(x) = " + quad(b, c)) + ". On a " + M("f(" + x1 + ") = " + v) + ". Quel autre nombre a la même image " + M(v) + " par " + M("f") + " ?", x2,
      "Les images de " + M("f") + " sont symétriques autour de l'abscisse du sommet, " + M("x = " + h) + " (par exemple " + M("f(" + (h - 1) + ") = f(" + (h + 1) + ") = " + f(h + 1)) + "). " + M(x1) + " est à " + M(Math.abs(x1 - h)) + " de " + M(h) + " : l'autre nombre est " + M(x2) + ". Vérification : " + M("f(" + x2 + ") = " + sub2(b, c, x2) + " = " + v) + ".",
      { ctx: "autre-antecedent", guide: [GS("Les valeurs d'un tableau de " + M("f") + " sont symétriques autour de l'abscisse du sommet. Calcule " + M("f(" + (h - 1) + ")") + " et " + M("f(" + (h + 1) + ")") + " : valeur commune ?", f(h + 1), M(f(h + 1)) + " : l'axe de symétrie est " + M("x = " + h) + "."), GS("Vérifie avec " + M(x1) + " : " + M("f(" + x1 + ")") + " = ?", v, M(v) + "."), GS(M(x1) + " est à " + M(Math.abs(x1 - h)) + " de " + M(h) + " ; le nombre symétrique (de l'autre côté de " + M(h) + ") est ?", x2, M(x2) + " ; vérification : " + M("f(" + x2 + ") = " + v) + ".")],
        traps: [TR(-x1, "f(−x) = f(x) seulement si la courbe est symétrique autour de l'axe vertical (ici, autour de x = " + h + ")."), TR(f(v), "Ça, c'est l'image de " + v + ". On cherche un autre x d'image " + v + "."), TR(x1 + b, "Calcule f de ta réponse pour vérifier.")] }); };
  const exprTableau = () => { const t = R.int(0, 3), xs = [0, 1, 2, 5, 10];
    let F, ex, exT, nm, tr;
    if (t === 0) { const a = pk([-3, 3, -4, 6, -1 / 2]); F = (x) => a * x; ex = fS(a) + "*x"; exT = cx(a) + "x"; nm = "linéaire"; tr = [TX(fS(-a) + "*x", "Signe : f(2) = " + fT(2 * a) + "."), TX("x+" + fS(a - 1), "Le tableau est proportionnel : f(x) = a · x.")]; }
    else if (t === 1) { const c = pk([1, -1, 2, 3, -4]), a = pk([1, 2, -1]); F = (x) => a * x * x + c; ex = (a === 1 ? "" : a === -1 ? "-" : a + "*") + "x^2" + (c < 0 ? "-" : "+") + Math.abs(c); exT = cx(a) + "x^2" + sg(c); nm = "quadratique"; tr = [TX(fS(F(1) - c) + "*x" + (c < 0 ? "-" : "+") + Math.abs(c), "Les accroissements ne sont pas constants : ce n'est pas affine."), TX((a === 1 ? "" : a === -1 ? "-" : a + "*") + "x^2", "N'oublie pas f(0) = " + c + ".")]; }
    else if (t === 2) { const a = pk([1 / 2, 2, -1, 3]); F = (x) => a * x ** 3; ex = fS(a) + "*x^3"; exT = cx(a) + "x^3"; nm = "puissance"; tr = [TX(fS(a) + "*x^2", "Compare f(10) et f(2) : × 125 quand x est multiplié par 5 : c'est un cube."), TX(fS(a * 2) + "*x^2", "Teste ton expression en x = 10.")]; }
    else { const a = pk([3, -2, 5, 1 / 2]), b = nz2(-6, 6); F = (x) => a * x + b; ex = linP(a, b); exT = lin(a, b); nm = "affine"; tr = [TX(fS(a) + "*x", "f(0) = " + b + " ≠ 0 : ce n'est pas linéaire."), TX(fS(b) + "*x" + (a < 0 ? "-" : "+") + fS(Math.abs(a)), "f(0) est l'ordonnée à l'origine (le terme constant).")]; }
    const ys = xs.map(F); if (ys.some((v) => Math.abs(v) > 1100)) return null;
    return Qx("Voici le tableau de valeurs d'une fonction " + M("f") + " (linéaire, affine, quadratique ou puissance). Détermine son expression " + M("f(x)") + ". " + M("\\begin{array}{c|c} x & f(x) \\\\ \\hline " + xs.map((x, i) => x + " & " + dT(ys[i])).join(" \\\\ ") + " \\end{array}"), ex,
      "Fonction " + nm + " : " + M("f(x) = " + exT) + ". Vérification : " + M("f(5) = " + dT(F(5))) + " et " + M("f(10) = " + dT(F(10))) + ".",
      { ctx: "expr-tableau", canon: ex.replace(/\*/g, ""), guide: [GS("Lis " + M("f(0)") + " (le terme constant) :", F(0), M(dT(F(0))) + "."), GX("Expression " + M("f(x)") + " ? (teste-la sur deux colonnes)", ex, M("f(x) = " + exT) + ".")], traps: tr }); };
  const pourcent = () => { const [p, q] = pk([[30, 20], [50, 50], [20, 25], [10, 10], [40, 25], [25, 40], [60, 50]]), a = r6((1 + p / 100) * (1 - q / 100)); if (Math.abs(a - 1) < 1e-9) return null;
    return Qv("On désigne par " + M("x") + " le prix initial d'un objet. Il subit une hausse de " + p + " %, suivie immédiatement d'une baisse de " + q + " %. Le nouveau prix est " + M("k(x) = ax") + " (fonction linéaire). Que vaut " + M("a") + " ?", a,
      "Hausse de " + p + " % : " + M("\\times " + dT(1 + p / 100)) + " ; baisse de " + q + " % : " + M("\\times " + dT(1 - q / 100)) + ". " + M("k(x) = " + dT(1 + p / 100) + " \\cdot " + dT(1 - q / 100) + " \\cdot x = " + dT(a) + "x") + (a < 1 ? " : le prix final est plus bas qu'au départ." : "."),
      { ctx: "pourcent", guide: [GS("Coefficient de la hausse de " + p + " % ?", 1 + p / 100, M(dT(1 + p / 100)) + "."), GS("Coefficient de la baisse de " + q + " % ?", 1 - q / 100, M(dT(1 - q / 100)) + "."), GS("Produit des deux coefficients ?", a, M(dT(a)) + ".")],
        traps: [TR(1 + (p - q) / 100, "Les pourcentages ne s'additionnent pas : la baisse porte sur le prix déjà augmenté. On multiplie les coefficients."), TR((p - q) / 100, "a multiplie le prix initial : c'est un coefficient multiplicateur."), TR(1, "Une hausse puis une baisse du même pourcentage ne se compensent pas.")] }); };
  const imageQuadFrac = () => { const b = pk([-2, -4, 2, -3]), c = pk([-3, 1, -1, 2]), x = pk([1 / 2, -1 / 2, 3 / 2, -3 / 2, 1 / 3]), v = x * x + b * x + c;
    return Qv("Soit " + M("f(x) = " + quad(b, c)) + ". Pour tracer sa courbe avec précision, calcule " + M("f\\left(" + fT(x) + "\\right)") + " (fraction irréductible).", v,
      M("f\\left(" + fT(x) + "\\right) = " + sub2(b, c, x) + " = " + fT(x * x) + sg(b * x) + sg(c) + " = " + fT(v)) + ".",
      { ctx: "image-quad-frac", canon: fS(v), guide: [GS(M(pP(x) + "^2") + " = ?", x * x, M(fT(x * x)) + "."), GS(M(b + " \\cdot " + pT(x)) + " = ?", b * x, M(fT(b * x)) + "."), GS("Somme (même dénominateur) ?", v, M(fT(v)) + ".")],
        traps: [TR(-x * x + b * x + c, "Le carré d'un nombre est positif."), TR(2 * x + b * x + c, "x² n'est pas 2x."), TR(x * x - b * x + c, "Attention au signe de " + b + " · " + fT(x) + ".")] }); };

  // ===================== affine : fonctions linéaires et affines =====================
  const coefExpr = () => { const t = pk(["lin", "aff", "frac", "dec"]); let a, b, D = false;
    if (t === "lin") { a = nz2(-6, 6); b = 0; } else if (t === "aff") { a = nz2(-5, 5); b = nz2(-9, 9); } else if (t === "frac") { a = pk([3 / 4, -2 / 3, 2 / 5, -3 / 2]); b = pk([-1 / 2, 4 / 5, 1 / 3, -5 / 4]); } else { a = pk([-2.5, 1.5, -0.5, 3.5]); b = pk([3.5, -1.5, 2.5, -4.5]); D = true; }
    const asks = t === "lin" ? ["pente", "image"] : ["pente", "b", "image"], ask = pk(asks), k = pk([2, 3, -2]), img = a * k + b, v = ask === "pente" ? a : ask === "b" ? b : img;
    const what = ask === "pente" ? "sa pente (le coefficient de x)" : ask === "b" ? "son ordonnée à l'origine" : "l'image de " + M(k);
    return Qv("Pour la fonction " + M("f : x \\mapsto " + lin(a, b, D)) + ", donne " + what + (den(v) > 1 && !D ? ", sous forme de fraction." : "."), v,
      (b ? "Fonction affine " + M("\\(f(x) = ax + b\\)") : "Fonction linéaire " + M("f(x) = ax")) + " avec " + M("a = " + (D ? dT(a) : fT(a))) + (b ? " et " + M("b = " + (D ? dT(b) : fT(b))) : "") + (ask === "image" ? " ; " + M("f(" + k + ") = " + subL(a, b, k, D) + " = " + (D ? dT(img) : fT(img))) : "") + ".",
      { ctx: "coef-expr", shownOk: ask !== "image", guide: [GS(ask === "pente" ? "Le coefficient de " + M("x") + " ?" : ask === "b" ? "Le terme constant (sans x) ?" : M(fT(a) + " \\cdot " + pT(k)) + " = ?", ask === "image" ? a * k : v, M(D ? dT(ask === "image" ? a * k : v) : fT(ask === "image" ? a * k : v)) + ".")].concat(ask === "image" ? [GS(M("f(" + k + ")") + " = ?", img, M(D ? dT(img) : fT(img)) + ".")] : []),
        traps: ask === "pente" ? [TR(b, "Ça, c'est l'ordonnée à l'origine (le terme sans x)."), TR(-a, "Le signe fait partie du coefficient.")] : ask === "b" ? [TR(a, "Ça, c'est la pente (le coefficient de x)."), TR(-b, "Le signe fait partie de l'ordonnée à l'origine.")] : [TR(a * k - b, "Attention au signe de b."), TR(a + k + b, "On multiplie a par " + k + "."), TR(a * k, "N'oublie pas b.")] }); };
  const typeFonction = () => { const L = [["constante", () => { const b = nz2(-9, 9), k = R.int(2, 4); return [pk([fT(b), k + "(x " + sg(b) + ") - " + k + "x"]), b]; }], ["linéaire", () => { const a = nz2(-6, 6); return [pk([a + "x", "\\frac{x}{" + Math.abs(a) + "}", "3(x + 2) - 6 + " + (a - 3) + "x"].slice(0, a >= 5 ? 3 : 2)), a]; }],
      ["affine (non linéaire)", () => { const a = nz2(-5, 5), b = nz2(-7, 7); return [pk([lin(a, b), fT(b) + (a < 0 ? " - " + -a : " + " + a) + "x", "(x + 1)^2 - x^2" + sg(b - 1)]), a]; }], ["quadratique", () => { const b = nz2(-4, 4), c = nz2(-5, 5); return [pk([quad(b, c), "2x^2" + sg(c), "x(x " + sg(b) + ")"]), b]; }]];
    const k = R.int(0, 3), [ex] = L[k][1]();
    return choose("De quel type est la fonction " + M("f(x) = " + ex) + " ? (réduis l'expression si besoin)", L.map((x, i) => [x[0], i === k, i === 0 ? "une fonction constante ne dépend pas de x." : i === 1 ? "une fonction linéaire s'écrit ax (sans terme constant)." : i === 2 ? "une fonction affine s'écrit ax + b, sans x²." : "une fonction quadratique contient un terme en x² (après réduction)."]),
      "Après réduction, " + M("f(x)") + " est de la forme " + ["« b » (aucun x)", "« ax »", "« ax + b », avec b ≠ 0", "« ax² + bx + c », avec a ≠ 0"][k] + " : fonction " + L[k][0] + ".", { ctx: "type-fonction" }); };
  const tracePente = () => { const [p, q] = pk([[2, 3], [-2, 3], [3, 4], [-3, 2], [1, 2], [5, 2], [-1, 3], [3, 5]]), a = p / q, b = nz2(-4, 4), dx = q * pk([1, 2]);
    return Qv("Pour tracer la droite de " + M("f(x) = " + lin(a, b)) + ", on place d'abord le point " + pt("", 0, b) + ". En partant de ce point, on avance de " + M(dx) + " vers la droite. De combien faut-il monter (nombre négatif s'il faut descendre) pour retrouver la droite ?", a * dx,
      "La pente " + M(fT(a)) + " : quand " + M("x") + " augmente de " + M(dx) + ", " + M("f(x)") + " varie de " + M(fT(a) + " \\cdot " + dx + " = " + fT(a * dx)) + ". Deuxième point : " + pt("", dx, b + a * dx) + ".",
      { ctx: "trace-pente", guide: [GS("Variation de " + M("f(x)") + " quand " + M("x") + " augmente de 1 (la pente) ?", a, M(fT(a)) + "."), GS("Pour " + M(dx) + " pas : " + M(fT(a) + " \\cdot " + dx) + " = ?", a * dx, M(fT(a * dx)) + ".")],
        traps: [TR(dx / a, "La pente est vertical ÷ horizontal : on monte de pente × avancée."), TR(-a * dx, "Pente " + (a > 0 ? "positive : la droite monte." : "négative : la droite descend.")), TR(b + a * dx, "Ça, c'est l'ordonnée du 2e point ; on demande de combien on monte.")] }); };
  const penteLue = () => { const [p, q] = pk([[2, 1], [-2, 1], [3, 1], [1, 2], [-1, 2], [2, 3], [-2, 3], [3, 2], [-3, 2]]), a = p / q, b = nz(-3, 3);
    const pts = [[0, b], [q, b + p]].map(([x, y]) => [x, y, ""]); if (Math.abs(b + p) > 6) return null;
    return Qv("La droite représente une fonction affine. Lis sa pente" + (q > 1 ? " (fraction)" : "") + ".", a,
      "En partant du point " + pt("", 0, b) + ", on avance de " + M(q) + " et on " + (p > 0 ? "monte" : "descend") + " de " + M(Math.abs(p)) + " : pente " + M("\\frac{" + p + "}{" + q + "}" + (q > 1 ? "" : " = " + p)) + ".",
      { ctx: "pente-lue", canon: fS(a), fig: PL([{ f: (x) => a * x + b }], pts), guide: [GS("Entre les deux points marqués, de combien avance-t-on horizontalement ?", q, M(q) + "."), GS("De combien monte-t-on (négatif si on descend) ?", p, M(p) + "."), GS("Pente = vertical ÷ horizontal ?", a, M(fT(a)) + ".")],
        traps: [TR(1 / a, "La pente est vertical ÷ horizontal (pas l'inverse)."), TR(-a, "La droite " + (a > 0 ? "monte" : "descend") + " : vérifie le signe."), TR(b, "Ça, c'est l'ordonnée à l'origine.")] }); };
  const f0Donne = () => { const a = nz2(-5, 5), b = nz2(-9, 9), x1 = pk([-4, -3, -2, 2, 3, 5]), y1 = a * x1 + b; if (Math.abs(y1) < 2) return null;
    return Qx("On considère une fonction affine " + M("f") + " telle que " + M("f(0) = " + b) + " et " + M("f(" + x1 + ") = " + y1) + ". Détermine l'expression de " + M("f(x)") + ".", linP(a, b),
      M("f(0) = b = " + b) + ". Pente " + M("a = \\frac{" + y1 + " - " + pT(b) + "}{" + x1 + " - 0} = \\frac{" + (y1 - b) + "}{" + x1 + "} = " + a) + ". Donc " + M("f(x) = " + lin(a, b)) + ".",
      { ctx: "f0-donne", guide: [GS("Ordonnée à l'origine " + M("b = f(0)") + " ?", b, M(b) + "."), GS("Pente " + M("a = \\frac{f(" + x1 + ") - f(0)}{" + x1 + " - 0}") + " = ?", a, M(a) + "."), GX(M("f(x)") + " = ?", linP(a, b), M(lin(a, b)) + ".")],
        traps: [TX(linP(-a, b), "Pente : (" + y1 + " − " + pT(b) + ") ÷ (" + x1 + " − 0) ; attention aux signes."), TX(linP(b, a), "\\(b = f(0)\\) est le terme constant, \\(a\\) multiplie \\(x\\)."), TX(linP(1 / a, b), "La pente est (différence des images) ÷ (différence des x).")] }); };
  const deuxPoints = (fr) => () => { let a = null, b, x1, x2, y1, y2;
    for (let t = 0; t < 40 && a === null; t++) { const X1 = nz(-4, 3), X2 = X1 + R.int(2, 6); if (!X2) continue; let A, Y1; if (fr) { const [p, q] = pk([[-2, 5], [1, 2], [-1, 2], [3, 4], [2, 3], [-3, 5]]); A = p / q; if ((X2 - X1) % q) continue; Y1 = nz(-8, 8); } else { A = nz2(-5, 5); Y1 = nz(-9, 9); } const Y2 = r6(Y1 + A * (X2 - X1)), Bb = Y1 - A * X1;
      if (Number.isInteger(Y2) && Math.abs(Y2) <= 20 && (fr ? !Number.isInteger(r6(Bb)) || R.rand() < 0.3 : Number.isInteger(r6(Bb))) && Math.abs(Bb) > 1e-9 && den(Bb) <= 10) { a = A; b = Bb; x1 = X1; x2 = X2; y1 = Y1; y2 = Y2; } }
    if (a === null) return null; const nm = pk(["f", "g", "h"]);
    return Qx("On considère une fonction affine " + M(nm) + " telle que " + M(nm + "(" + x1 + ") = " + y1) + " et " + M(nm + "(" + x2 + ") = " + y2) + ". Détermine l'expression de " + M(nm + "(x)") + (fr ? " (fractions acceptées)." : "."), linP(a, b),
      "Pente " + M("a = \\frac{" + y2 + " - " + pT(y1) + "}{" + x2 + " - " + pT(x1) + "} = \\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + fT(a)) + ". Puis " + M(fT(a) + " \\cdot " + pT(x1) + " + b = " + y1) + ", donc " + M("b = " + fT(b)) + ". " + M(nm + "(x) = " + lin(a, b)) + ".",
      { ctx: fr ? "deux-points-frac" : "deux-points", guide: [GS("Pente " + M("a = \\frac{" + y2 + " - " + pT(y1) + "}{" + x2 + " - " + pT(x1) + "}") + " = ?", a, M(fT(a)) + "."), GS("Remplace par " + M("(" + x1 + " \\,;\\, " + y1 + ")") + " : " + M(fT(a) + " \\cdot " + pT(x1) + " + b = " + y1) + ". " + M("b") + " = ?", b, M(fT(b)) + "."), GX(M(nm + "(x)") + " = ?", linP(a, b), M(lin(a, b)) + ".")],
        traps: [TX(linP(1 / a, y1 - x1 / a), "Pente = (différence des images) ÷ (différence des x), pas l'inverse."), TX(linP(a, y1 + a * x1), "Tu t'es trompé de signe en calculant b : remplace x par l'abscisse du point avec son signe, entre parenthèses."), TX(linP(-a, y1 + a * x1), "Différences dans le même ordre en haut et en bas.")] }); };
  const exprGraphe = (fr) => () => { let p, q, b, x1, y1, a;
    for (let t = 0; t < 40; t++) { [p, q] = fr ? pk([[1, 2], [-1, 2], [2, 3], [-2, 3], [3, 2], [-3, 4], [1, 3]]) : pk([[2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 1], [-1, 1]]); a = p / q;
      if (fr) { x1 = R.int(-4, -1); y1 = R.int(-3, 3); b = y1 - a * x1; if (!Number.isInteger(r6(b)) && Math.abs(y1 + 2 * p) <= 6 && x1 + 2 * q <= 6 && den(b) <= 4) break; } else { b = nz2(-4, 4); x1 = 0; y1 = b; if (Math.abs(b + 2 * p) <= 6) break; } a = null; }
    if (a === null) return null; const two = fr && R.rand() < 0.5, g2 = two ? [pk([2, -2, 3]), nz(-3, 3)] : null;
    const fig = PL([{ f: (x) => a * x + b }].concat(two ? [{ f: (x) => g2[0] * x + g2[1] }] : []), fr ? [[x1, y1, ""], [x1 + 2 * q, y1 + 2 * p, ""]] : [], two ? { tags: [[x1 + 2 * q + 0.4, y1 + 2 * p - 0.9, "f"], [g2[0] > 0 ? (4 - g2[1]) / g2[0] + 0.6 : (-4 - g2[1]) / g2[0] + 0.6, g2[0] > 0 ? 3.8 : -4.2, "g"]] } : {});
    return Qx((two ? "Les droites représentent deux fonctions affines " + M("f") + " et " + M("g") + ". Détermine l'expression de " + M("f(x)") : "La droite représente une fonction affine " + M("f") + ". Détermine l'expression de " + M("f(x)")) + (fr ? " (fractions acceptées). Son ordonnée à l'origine tombe entre deux graduations, utilise donc les deux points marqués sur des nœuds du quadrillage." : " (lis l'ordonnée à l'origine et la pente)."), linP(a, b),
      fr ? "Points " + pt("", x1, y1) + " et " + pt("", x1 + 2 * q, y1 + 2 * p) + " : pente " + M("a = \\frac{" + 2 * p + "}{" + 2 * q + "} = " + fT(a)) + " ; " + M("b = " + y1 + " - " + pT(a) + " \\cdot " + pT(x1) + " = " + fT(b)) + ". " + M("f(x) = " + lin(a, b)) + "."
        : "La droite coupe l'axe vertical en " + M(b) + " : " + M("b = " + b) + " ; quand on avance de " + M(q) + ", elle " + (p > 0 ? "monte" : "descend") + " de " + M(Math.abs(p)) + " : " + M("a = " + fT(a)) + ". " + M("f(x) = " + lin(a, b)) + ".",
      { ctx: fr ? "expr-graphe-frac" : "expr-graphe", fig, guide: (fr ? [GS("Pente entre les deux points marqués (vertical ÷ horizontal) ?", a, M(fT(a)) + "."), GS(M("b = y - ax") + " avec " + pt("", x1, y1) + " ?", b, M(fT(b)) + ".")] : [GS("Ordonnée à l'origine " + M("b") + " (où la droite coupe l'axe vertical) ?", b, M(b) + "."), GS("Pente " + M("a") + " ?", a, M(fT(a)) + ".")]).concat([GX(M("f(x)") + " = ?", linP(a, b), M(lin(a, b)) + ".")]),
        traps: [TX(linP(1 / a, b), "La pente est vertical ÷ horizontal."), TX(linP(-a, b), "La droite " + (a > 0 ? "monte" : "descend") + " : vérifie le signe de la pente."), TX(linP(b, a), "b est le terme constant, a multiplie x.")] }); };
  const SITU = [
    { c: "taxi", t: (a, b) => "Le prix d'une course de taxi est " + M("P(x) = " + dT(a) + "x + " + dT(b)) + " (en CHF), où " + M("x") + " est la distance parcourue en km.", a: [2.8, 3.2, 3.5], b: [6.5, 7, 8], A: "le prix de chaque kilomètre parcouru", B: "la prise en charge (prix fixe, payé même pour 0 km)", X: "le prix d'une course de 1 km", Y: "la distance maximale de la course" },
    { c: "bougie", t: (a, b) => "La hauteur d'une bougie allumée est " + M("h(t) = " + dT(b) + " - " + dT(a) + "t") + " (en cm), où " + M("t") + " est le temps en heures.", a: [1.5, 2, 2.5], b: [18, 20, 24], A: "la hauteur perdue chaque heure", B: "la hauteur de la bougie au moment où on l'allume", X: "la durée totale de la bougie", Y: "la hauteur après une heure" },
    { c: "salle", t: (a, b) => "Le prix d'un abonnement de salle de sport est " + M("P(n) = " + dT(a) + "n + " + dT(b)) + " (en CHF), où " + M("n") + " est le nombre de séances.", a: [6, 7.5, 8], b: [90, 120, 150], A: "le prix de chaque séance", B: "la cotisation fixe (payée même sans séance)", X: "le prix de la première séance", Y: "le nombre de séances par an" },
    { c: "citerne", t: (a, b) => "Le volume d'eau dans une citerne qu'on vide est " + M("V(t) = " + dT(b) + " - " + dT(a) + "t") + " (en litres), où " + M("t") + " est le temps en minutes.", a: [12, 15, 25], b: [600, 900, 1200], A: "le volume qui s'écoule chaque minute", B: "le volume d'eau au départ", X: "la durée de la vidange", Y: "le volume après une minute" },
  ];
  const interpreter = () => { const S = pk(SITU), a = pk(S.a), b = pk(S.b), ask = R.rand() < 0.5 ? "a" : "b", v = ask === "a" ? a : b;
    const opts = sh([[S.A, ask === "a"], [S.B, ask === "b"], [S.X, false], [S.Y, false]]).map((o) => [o[0], o[1], o[0] === S.X ? "ça, ce serait la somme (ou la différence) des deux nombres." : o[0] === S.Y ? "ce n'est pas lisible dans l'expression." : ask === "a" ? "ça, c'est l'ordonnée à l'origine " + dT(b) + "." : "ça, c'est la pente " + dT(a) + "."]);
    return choose(S.t(a, b) + " Que représente le nombre " + M(dT(v)) + " ?", opts, (ask === "a" ? "C'est la pente : la variation pour une unité de plus (" + S.A + ")." : "C'est l'ordonnée à l'origine : la valeur au départ, pour 0 (" + S.B + ")."), { ctx: "interpreter" }); };
  const situationTableau = () => { const t = R.int(0, 2);
    if (t === 0) { const n = pk([8, 10, 12, 15, 20]), ask = R.rand() < 0.5 ? "b" : "n", v = ask === "b" ? -360 : 180 * (n - 2); return Qv("Somme des angles d'un polygone : un triangle (3 côtés) a " + M("180^\\circ") + ", un quadrilatère (4 côtés) " + M("360^\\circ") + ", un pentagone (5 côtés) " + M("540^\\circ") + ". La somme est une fonction affine du nombre " + M("n") + " de côtés : " + M("S(n) = an + b") + ". " + (ask === "b" ? "Que vaut " + M("b") + " ?" : "Quelle est la somme des angles d'un polygone à " + n + " côtés (en degrés) ?"), v,
      "Chaque côté de plus ajoute " + M("180^\\circ") + " : " + M("a = 180") + ". " + M("S(3) = 180 \\cdot 3 + b = 180") + ", donc " + M("b = -360") + " : " + M("S(n) = 180n - 360") + (ask === "n" ? " et " + M("S(" + n + ") = 180 \\cdot " + n + " - 360 = " + dT(v)) : "") + ".", { ctx: "situation-tableau", shownOk: ask === "b", guide: [GS("De combien augmente " + M("S(n)") + " quand " + M("n") + " augmente de 1 ?", 180, M(180) + "."), GS(M("b = S(3) - 3a") + " = ?", -360, M("180 - 540 = -360") + ".")].concat(ask === "n" ? [GS(M("S(" + n + ")") + " = ?", v, M(dT(v)) + ".")] : []), traps: ask === "b" ? [TR(180, "Ça, c'est a."), TR(360, "Attention au signe : 180 − 540.")] : [TR(180 * n, "Tu as oublié l'ordonnée à l'origine b (la somme pour n = 0)."), TR(180 * (n - 3), "S(n) = 180n − 360 = 180(n − 2).")] }); }
    if (t === 1) { const k = pk([3, 4, 5]), n = pk([12, 15, 20, 25]), v = (k - 1) * n + 1; return Qv("Avec des allumettes, on forme une rangée de " + (k === 3 ? "triangles" : k === 4 ? "carrés" : "pentagones") + " collés les uns aux autres (un côté commun entre deux voisins). Il faut " + k + " allumettes pour 1 figure, " + (2 * k - 1) + " pour 2, " + (3 * k - 2) + " pour 3. Le nombre d'allumettes est une fonction affine " + M("A(n) = an + b") + " du nombre " + M("n") + " de figures. Combien faut-il d'allumettes pour " + n + " figures ?", v,
      "Chaque figure de plus ajoute " + M(k - 1) + " allumettes (un côté est déjà là) : " + M("a = " + (k - 1)) + " ; " + M("A(1) = " + (k - 1) + " + b = " + k) + ", donc " + M("b = 1") + " et " + M("A(" + n + ") = " + (k - 1) + " \\cdot " + n + " + 1 = " + v) + ".", { ctx: "situation-tableau", guide: [GS("Accroissement " + M("a") + " d'une figure à la suivante ?", k - 1, M(k - 1) + "."), GS(M("b = A(1) - a") + " = ?", 1, M("1") + "."), GS(M("A(" + n + ")") + " = ?", v, M(v) + ".")], traps: [TR(k * n, "Les côtés communs ne se comptent qu'une fois : on ajoute " + (k - 1) + " allumettes par figure."), TR((k - 1) * n, "Tu as oublié l'ordonnée à l'origine b (la première allumette).")] }); }
    const [n1, n2, p1, p2] = pk([[100, 300, 35, 65], [200, 500, 46, 82], [100, 400, 28, 64]]), a = r6((p2 - p1) / (n2 - n1)), b = r6(p1 - a * n1), ask = R.rand() < 0.5 ? "a" : "b";
    return Qv("Une imprimerie facture " + Q(p1, "CHF") + " pour " + n1 + " cartes de visite et " + Q(p2, "CHF") + " pour " + n2 + " cartes. Le prix est une fonction affine " + M("P(n) = an + b") + " du nombre de cartes. Que vaut " + M(ask) + " (" + (ask === "a" ? "prix d'une carte, en CHF" : "frais fixes, en CHF") + ") ?", ask === "a" ? a : b,
      M("a = \\frac{" + p2 + " - " + p1 + "}{" + n2 + " - " + n1 + "} = " + dT(a)) + " CHF par carte ; " + M("b = " + p1 + " - " + dT(a) + " \\cdot " + n1 + " = " + dT(b)) + " CHF de frais fixes.", { ctx: "situation-tableau", guide: [GS("Pente " + M("a") + " (CHF par carte) ?", a, M(dT(a)) + "."), GS("Frais fixes " + M("b") + " ?", b, M(dT(b)) + ".")][ask === "a" ? "reverse" : "slice"](), traps: ask === "a" ? [TR(r6(p1 / n1), "Il y a des frais fixes : le prix n'est pas proportionnel au nombre de cartes."), TR(b, "Ça, c'est b.")] : [TR(p1, "b est le prix pour 0 carte."), TR(r6(p1 + a * n1), "b = P(" + n1 + ") − a · " + n1 + ".")] }); };
  const situation2pts = () => { const t = R.int(0, 2);
    if (t === 0) { const a = pk([1.5, 2, 2.5]), h0 = pk([18, 20, 24, 25]), t1 = R.int(1, 3), t2 = t1 + R.int(2, 4), y1 = r6(h0 - a * t1), y2 = r6(h0 - a * t2); if (y2 < 3) return null;
      return Qv("Une bougie allumée diminue régulièrement. Elle mesure " + Q(y1, "cm") + " après " + t1 + " h et " + Q(y2, "cm") + " après " + t2 + " h. Quelle était sa hauteur au moment où on l'a allumée (en cm) ?", h0,
        "Elle perd " + M("\\frac{" + dT(y1) + " - " + dT(y2) + "}{" + t2 + " - " + t1 + "} = " + dT(a)) + " cm par heure. Au départ : " + M(dT(y1) + " + " + dT(a) + " \\cdot " + t1 + " = " + h0) + " cm (" + M("h(t) = " + h0 + " - " + dT(a) + "t") + ").",
        { ctx: "situation-2pts", guide: [GS("Hauteur perdue par heure ?", a, M(dT(a)) + " cm."), GS("Hauteur au départ (" + M("t = 0") + ") ?", h0, M(h0) + " cm.")], traps: [TR(r6(y1 + a), "On remonte de " + t1 + " h, pas d'une seule."), TR(r6(y1 - a * t1), "Au départ la bougie était plus haute.")] }); }
    if (t === 1) { const a = pk([2.8, 3.2, 3.5]), b = pk([6.5, 7, 8]), k1 = R.int(5, 9), k2 = k1 + R.int(4, 9), P1 = r6(a * k1 + b), P2 = r6(a * k2 + b);
      return Qv("Un taxi applique un tarif affine : une course de " + k1 + " km coûte " + Q(P1, "CHF") + " et une course de " + k2 + " km coûte " + Q(P2, "CHF") + ". Quelle est la prise en charge (prix fixe, en CHF) ?", b,
        "Prix par km : " + M("\\frac{" + dT(P2) + " - " + dT(P1) + "}{" + k2 + " - " + k1 + "} = " + dT(a)) + " CHF ; prise en charge : " + M(dT(P1) + " - " + dT(a) + " \\cdot " + k1 + " = " + dT(b)) + " CHF.",
        { ctx: "situation-2pts", guide: [GS("Prix d'un km (pente) ?", a, M(dT(a)) + " CHF."), GS("Prise en charge (ordonnée à l'origine) ?", b, M(dT(b)) + " CHF.")], traps: [TR(a, "Ça, c'est le prix d'un km ; on demande la prise en charge (prix pour 0 km)."), TR(r6(P1 - a), "Il faut enlever le prix de " + k1 + " km, pas d'un seul.")] }); }
    const a = pk([3, 4, 5]), b = pk([12, 15, 20]), d1 = R.int(2, 4) * 10, d2 = d1 + pk([20, 30]), v1 = b + a * d1 / 10, v2 = b + a * d2 / 10;
    return Qv("Un ressort s'allonge régulièrement quand on y suspend des masses : avec " + d1 + " g il mesure " + Q(v1, "cm") + ", avec " + d2 + " g il mesure " + Q(v2, "cm") + ". Quelle est sa longueur à vide (en cm) ?", b,
      "Allongement : " + M("\\frac{" + v2 + " - " + v1 + "}{" + d2 + " - " + d1 + "} = " + dT(a / 10)) + " cm par gramme ; à vide : " + M(v1 + " - " + dT(a / 10) + " \\cdot " + d1 + " = " + b) + " cm.",
      { ctx: "situation-2pts", guide: [GS("Allongement par gramme (pente) ?", a / 10, M(dT(a / 10)) + " cm."), GS("Longueur à vide ?", b, M(b) + " cm.")], traps: [TR(r6(v1 - a / 10), "Enlève l'allongement dû aux " + d1 + " g, pas à un seul gramme."), TR(v1 - (v2 - v1), "La pente se calcule par gramme : divise par " + (d2 - d1) + ".")] }); };
  const TARIFS = [
    { c: "livres", u: "livres achetés dans l'année", o: (A, a, B, b) => "Un éditeur propose : formule A, abonnement annuel de " + Q(A, "CHF") + " plus " + Q(a, "CHF") + " par livre ; formule B, abonnement de " + Q(B, "CHF") + " plus " + Q(b, "CHF") + " par livre.", F: [[600, 5, 300, 10], [400, 4, 250, 9], [500, 6, 200, 12]] },
    { c: "telephone", u: "minutes d'appel par mois", o: (A, a, B, b) => "Deux abonnements de téléphone : abonnement A, " + Q(A, "CHF") + " par mois plus " + Q(a, "CHF") + " la minute ; abonnement B, " + Q(B, "CHF") + " par mois plus " + Q(b, "CHF") + " la minute.", F: [[36, 0.1, 12, 0.3], [25, 0.05, 10, 0.2], [45, 0.05, 15, 0.25]] },
    { c: "train", u: "km parcourus", o: (A, a, B, b) => "Pour voyager en train pendant l'été : formule A, une carte à " + Q(A, "CHF") + " puis " + Q(a, "CHF") + " par km ; formule B, " + (B ? "une carte à " + Q(B, "CHF") + " puis " : "sans carte, ") + Q(b, "CHF") + " par km.", F: [[75, 0.2, 0, 0.25], [150, 0.1, 50, 0.2], [120, 0.15, 30, 0.24]] },
  ];
  const tarifsEgal = () => { const T = pk(TARIFS), [A, a, B, b] = pk(T.F), n = r6((A - B) / (b - a)); if (!Number.isInteger(n)) return null;
    return Qv(T.o(A, a, B, b) + " Pour combien de " + T.u + " les deux formules coûtent-elles le même prix ?", n,
      M("A(x) = " + A + " + " + dT(a) + "x") + " et " + M("B(x) = " + (B ? B + " + " : "") + dT(b) + "x") + ". " + M((B ? B + " + " : "") + dT(b) + "x = " + A + " + " + dT(a) + "x") + " ⟺ " + M(dT(r6(b - a)) + "x = " + (A - B)) + " ⟺ " + M("x = " + n) + ". En dessous, B est moins chère ; au-dessus, A.",
      { ctx: "tarifs-egal", guide: [GS("Écris " + M("A(x) = B(x)") + " et regroupe les x : coefficient de x (" + M(dT(b) + " - " + dT(a)) + ") ?", b - a, M(dT(r6(b - a))) + "."), GS("Différence des parts fixes " + M(A + " - " + B) + " ?", A - B, M(A - B) + "."), GS(M("x") + " = ?", n, M(n) + ".")],
        traps: [TR(r6((A + B) / (b - a)), "Les parts fixes se soustraient quand on regroupe."), TR(r6((A - B) / (a + b)), "Les prix par unité se soustraient : " + dT(b) + " − " + dT(a) + "."), TR(r6(A / b), "Il faut égaler les deux formules complètes.")] }); };

  // ===================== fctlec : lecture graphique et problèmes =====================
  const parab = () => { const s = pk([1, -1, 0.5, -0.5]), h = R.int(-2, 2), k = s > 0 ? R.int(-5, -2) : R.int(2, 5); return { s, h, k, f: (x) => s * (x - h) ** 2 + k }; };
  /* nom d'une droite (f, g) posé près d'elle, loin du point d'intersection xi */
  const tagL = (a, b, xi, s) => { let best = null; for (let xx = -5; xx <= 5; xx += 0.5) { const yy = a * xx + b; if (Math.abs(yy) <= 4.6 && Math.abs(xx) >= 1 && Math.abs(yy - 0.9) >= 0.6 && (!best || Math.abs(xx - xi) > Math.abs(best[0] - xi))) best = [xx, yy]; } if (!best) best = [0, b]; return [best[0] + 0.5, best[1] + (a > 0 ? -0.9 : 0.9), s]; };
  const imageLue = () => { const P = parab(), xs = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter((x) => x !== P.h && Number.isInteger(P.f(x)) && Math.abs(P.f(x)) <= 5 && Math.abs(P.f(x)) >= 2 && Math.abs(P.f(x)) !== Math.abs(x)); if (!xs.length) return null; const x = pk(xs), v = P.f(x);
    return Qv("On donne la représentation graphique d'une fonction " + M("f") + ". Quelle est l'image de " + M(x) + " par " + M("f") + " ?", v,
      "On part de " + M("x = " + x) + " sur l'axe horizontal, on va verticalement jusqu'à la courbe, puis horizontalement jusqu'à l'axe vertical : " + M("f(" + x + ") = " + v) + ".",
      { ctx: "image-lue", fig: PL([{ f: P.f }]), guide: [GS("Repère " + M(x) + " sur l'axe HORIZONTAL et va jusqu'à la courbe : à quelle hauteur est le point ?", v, M(v) + ".")],
        traps: [TR(x, "L'image se lit sur l'axe vertical."), TR(-v, "Le point est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal."), TR(P.f(-x), "Repère bien " + x + " (et non " + -x + ").")] }); };
  const antecedentsLus = () => { const P = parab(), d = pk([1, 2, 3]), y = P.f(P.h + d); if (!Number.isInteger(y) || Math.abs(y) > 5 || Math.abs(P.h + d) > 5 || Math.abs(P.h - d) > 5 || Math.abs(y) < 1) return null; const s = [P.h - d, P.h + d];
    return Qs("On donne la représentation graphique d'une fonction " + M("f") + ". Quelles sont les pré-images de " + M(y) + " par " + M("f") + " ? Écris-les séparées par « ; ».", s,
      "On part de " + M(y) + " sur l'axe vertical : la droite horizontale coupe la courbe en deux points, d'abscisses " + M(s[0]) + " et " + M(s[1]) + ". Pré-images : " + M(s[0]) + " et " + M(s[1]) + ".",
      { ctx: "antecedents-lus", fig: PL([{ f: P.f }]), guide: [GS("Repère " + M(y) + " sur l'axe VERTICAL et va horizontalement jusqu'à la courbe : abscisse du point de gauche ?", s[0], M(s[0]) + "."), GS("Et du point de droite ?", s[1], M(s[1]) + ".")].concat([{ ask: "Pré-images ?", spec: { kind: "set", values: s }, sol: M(s[0]) + " et " + M(s[1]) + "." }]),
        traps: [TS([s[1]], "Il y a deux points d'intersection : deux pré-images."), TS([P.f(y)].filter(isFinite), "Ça, c'est l'image de " + y + ". On part de l'axe vertical.")] }); };
  const TYPES = ["constante", "linéaire", "affine (non linéaire)", "quadratique", "puissance 3 (\\(x^3\\))"];
  const typeGraphe = () => { const k = R.int(0, 4), c = pk([2, -3, 3]), a = pk([2, -1.5, 0.5, -2]), b = nz2(-3, 3), s = pk([1, -1, 0.5]), h = R.int(-2, 2), K = R.int(-3, 2), q3 = pk([2, 4]);
    const F = [(x) => c, (x) => a * x, (x) => a * x + b, (x) => s * (x - h) ** 2 + K, (x) => x ** 3 / q3][k];
    return choose("De quel type est la fonction représentée ?", TYPES.map((x, i) => [x, i === k, ["droite horizontale : f(x) ne dépend pas de x.", "droite qui passe par l'origine.", "droite qui ne passe pas par l'origine.", "courbe en U (parabole), symétrique.", "courbe qui monte, aplatie près de l'origine, sans symétrie axiale."][i]]),
      ["Droite horizontale : fonction constante.", "Droite qui passe par l'origine : fonction linéaire.", "Droite qui ne passe pas par l'origine : fonction affine.", "Parabole : fonction quadratique.", "Courbe de " + M("x^3") + " : fonction puissance 3."][k], { ctx: "type-graphe", fig: PL([{ f: F }], [], { xr: [-5, 5], yr: [-5, 5] }) }); };
  const interLue = () => { let a1, a2, b1, b2, x, y; for (let t = 0; t < 40; t++) { a1 = pk([1, 2, -1, 1 / 2, 3]); a2 = pk([-1, -2, 1 / 2, -3, 2]); x = nz2(-3, 3); y = nz(-4, 4); b1 = y - a1 * x; b2 = y - a2 * x; if (a1 !== a2 && Number.isInteger(r6(b1)) && Number.isInteger(r6(b2)) && Math.abs(b1) <= 5 && Math.abs(b2) <= 5 && Math.abs(x) !== Math.abs(y)) break; x = null; }
    if (x === null) return null;
    const T1 = tagL(a1, b1, x, "f"), T2 = tagL(a2, b2, x, "g");
    return Qv("Les droites représentent deux fonctions " + M("f") + " et " + M("g") + ". Par lecture graphique, résous l'équation " + M("f(x) = g(x)") + ".", x,
      "Les droites se coupent au point " + pt("", x, y) + " : la solution est l'abscisse " + M("x = " + x) + " (et non l'ordonnée).",
      { ctx: "inter-lue", fig: PL([{ f: (t) => a1 * t + b1 }, { f: (t) => a2 * t + b2 }], [], { tags: [T1, T2] }), guide: [GS("Repère le point où les deux droites se coupent. Son abscisse (axe horizontal) ?", x, M(x) + ".")],
        traps: [TR(y, "Ça, c'est la valeur commune f(x) = g(x) (l'ordonnée). La solution de l'équation est x."), TR(-x, "Le point est " + (x < 0 ? "à gauche" : "à droite") + " de l'axe vertical.")] }); };
  const nbAntecedents = () => { const P = parab(), sommet = R.rand() < 0.35;
    if (sommet) return Qv("On donne la représentation graphique d'une fonction " + M("f") + ". Quelle image admet exactement une pré-image ?", P.k,
      "Une droite horizontale coupe la parabole en deux points, sauf au niveau du sommet " + pt("S", P.h, P.k) + " : seul " + M(P.k) + " a une seule pré-image (" + M(P.h) + ").",
      { ctx: "nb-antecedents", fig: PL([{ f: P.f }]), guide: [GS("Coordonnée verticale (ordonnée) du sommet de la courbe ?", P.k, M(P.k) + ".")], traps: [TR(P.h, "Ça, c'est la pré-image (l'abscisse du sommet). On demande l'image."), TR(-P.k, "Le sommet est " + (P.k < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] });
    const y = R.int(-5, 5), n = y === P.k ? 1 : (y - P.k) * P.s > 0 ? 2 : 0; if (y === P.k || Math.abs(y) < 1) return null;
    return choose("On donne la représentation graphique d'une fonction " + M("f") + ". Combien le nombre " + M(y) + " a-t-il de pré-images par " + M("f") + " ?", [["aucune", n === 0, "la droite horizontale " + M("y = " + y) + " coupe la courbe."], ["une seule", n === 1, "une seule pré-image seulement au niveau du sommet."], ["deux", n === 2, "la droite horizontale " + M("y = " + y) + " ne coupe pas la courbe."]],
      "On trace la droite horizontale " + M("y = " + y) + " : elle " + (n === 2 ? "coupe la courbe en deux points : deux pré-images." : "ne coupe pas la courbe (le sommet est à la hauteur " + M(P.k) + ") : aucune pré-image."), { ctx: "nb-antecedents", fig: PL([{ f: P.f }]), guide: [GS("Hauteur (ordonnée) du sommet de la courbe ?", P.k, M(P.k) + ".")] }); };
  const eqKLue = () => { const P = parab(), d = pk([1, 2, 3]), y = P.f(P.h + d); if (!Number.isInteger(y) || Math.abs(y) > 5 || Math.abs(P.h + d) > 5 || Math.abs(P.h - d) > 5 || (P.h - d) * (P.h + d) === 0) return null; const s = [P.h - d, P.h + d];
    return Qs("Résous graphiquement l'équation " + M("f(x) = " + y) + ", où " + M("f") + " est la fonction représentée. Écris les solutions séparées par « ; ».", s,
      "On trace la droite horizontale " + M("y = " + y) + " et on lit les abscisses des points d'intersection avec la courbe : " + M("x = " + s[0]) + " ou " + M("x = " + s[1]) + ".",
      { ctx: "eq-k-lue", fig: PL([{ f: P.f }]), guide: [GS("Trace (de tête) la droite horizontale " + M("y = " + y) + ". Abscisse du point d'intersection de gauche ?", s[0], M(s[0]) + "."), GS("Et de droite ?", s[1], M(s[1]) + ".")].concat([{ ask: "Solutions ?", spec: { kind: "set", values: s }, sol: M(s[0]) + " ; " + M(s[1]) + "." }]),
        traps: [TS([s[0]], "La droite coupe la courbe deux fois : deux solutions."), TS([P.f(y)].filter(isFinite), "On cherche les " + M("x") + " tels que " + M("f(x) = " + y) + " : on part de l'axe vertical.")] }); };
  const SITL = [
    { c: "benefice", to: 8, t: "Le bénéfice (en milliers de CHF) d'un petit atelier dépend du nombre " + M("x") + " de centaines d'objets fabriqués par mois, selon " + M("B(x) = -x^2 + 8x - 7") + " (représenté ci-dessous).", f: (x) => -x * x + 8 * x - 7, xr: [-1, 9], yr: [-8, 10],
      Q: [["Pour combien de centaines d'objets le bénéfice est-il maximal ?", 4, "le sommet de la courbe est au-dessus de x = 4.", [[9, "Ça, c'est le bénéfice maximal (ordonnée du sommet)."]]], ["Quel est le bénéfice maximal (en milliers de CHF) ?", 9, "le sommet est à la hauteur 9.", [[4, "Ça, c'est le nombre d'objets (abscisse du sommet)."]]], ["Le bénéfice est nul pour 1 et pour un autre nombre de centaines d'objets : lequel ?", 7, "la courbe recoupe l'axe horizontal en x = 7.", [[-7, "Ça, c'est B(0) : le bénéfice sans rien fabriquer."], [1, "On demande l'autre nombre."]]]] },
    { c: "fontaine", to: 5, t: "Le jet d'une fontaine suit la courbe " + M("h(x) = -x^2 + 4x + 5") + ", où " + M("h") + " est la hauteur de l'eau (en m) et " + M("x") + " la distance horizontale (en m) depuis la buse (représentée ci-dessous).", f: (x) => -x * x + 4 * x + 5, xr: [-1, 6], yr: [-1, 10],
      Q: [["À quelle distance de la buse le jet est-il le plus haut (en m) ?", 2, "le sommet est au-dessus de x = 2.", [[9, "Ça, c'est la hauteur maximale."]]], ["Quelle est la hauteur maximale du jet (en m) ?", 9, "le sommet est à la hauteur 9.", [[2, "Ça, c'est la distance horizontale."]]], ["À quelle distance de la buse l'eau retombe-t-elle au sol (h = 0) ?", 5, "la courbe coupe l'axe horizontal en x = 5.", [[-1, "Une distance depuis la buse est positive."], [9, "Ça, c'est la hauteur maximale."]]], ["À quelle hauteur l'eau sort-elle de la buse (x = 0), en m ?", 5, "h(0) = 5.", [[9, "Ça, c'est la hauteur maximale."], [2, "Lis h(0), sur l'axe vertical."]]]] },
    { c: "barrage", to: 6, t: "Pendant des travaux, le niveau d'un lac de barrage (en m au-dessus d'un repère) est " + M("N(t) = 0{,}5t^2 - 2t + 6") + ", où " + M("t") + " est le temps en semaines (représenté ci-dessous, de 0 à 6 semaines).", f: (x) => 0.5 * x * x - 2 * x + 6, xr: [-1, 7], yr: [-1, 13],
      Q: [["Après combien de semaines le niveau est-il le plus bas ?", 2, "le sommet (point le plus bas) est au-dessus de t = 2.", [[4, "Ça, c'est le niveau le plus bas."]]], ["Quel est le niveau le plus bas (en m) ?", 4, "le sommet est à la hauteur 4.", [[2, "Ça, c'est la durée."]]], ["Quel est le niveau après 6 semaines (en m) ?", 12, "N(6) = 18 − 12 + 6 = 12.", [[6, "6 est la durée ; lis le niveau sur l'axe vertical."]]]] },
  ];
  const situationLecture = () => { const S = pk(SITL), [qq, v, why, tr] = pk(S.Q);
    return Qv(S.t + " " + qq, v, "Lecture graphique : " + why, { ctx: "situation-lecture", shownOk: true, fig: PL([{ f: S.f, from: 0, to: S.to }], [], { xr: S.xr, yr: S.yr, maxH: 250, step: 2 }), guide: [GS(qq.replace(/ \(.*\)/, "") + " (lis sur le graphique)", v, M(v) + " : " + why)], traps: tr.map(([x, m]) => TR(x, m)) }); };
  const eqGraphVerif = () => { let a1, b1, a2, b2, x; for (let t = 0; t < 40; t++) { a1 = pk([-1, -2, 1, 2]); b1 = nz(-3, 3); a2 = pk([1 / 2, -1 / 2, 1 / 3, 3 / 2]); b2 = nz(-3, 3); if (a1 === a2) continue; x = (b2 - b1) / (a1 - a2); if (Math.abs(Math.round(x * 10) / 10 - x) > 1e-6 && Math.abs(x) < 4.5 && den(x) <= 7 && Math.abs(a1 * x + b1) < 5) break; x = null; }
    if (x === null) return null;
    return Qv("On donne " + M("f(x) = " + lin(a1, b1)) + " et " + M("g(x) = " + lin(a2, b2)) + ". Par lecture graphique, la solution de " + M(lin(a1, b1) + " = " + lin(a2, b2)) + " est environ " + M(dT(Math.round(x * 10) / 10)) + ". Résous l'équation de manière algébrique pour obtenir la valeur exacte (fraction).", x,
      M(lin(a1, b1) + " = " + lin(a2, b2)) + " ⟺ " + M(fT(r6(a1 - a2)) + "x = " + fT(b2 - b1)) + " ⟺ " + M("x = " + fT(x)) + " (≈ " + M(dT(Math.round(x * 100) / 100)) + ", cohérent avec la lecture).",
      { ctx: "eq-graph-verif", canon: fS(x), fig: PL([{ f: (t) => a1 * t + b1 }, { f: (t) => a2 * t + b2 }], [], { tags: [tagL(a1, b1, x, "f"), tagL(a2, b2, x, "g")] }),
        guide: [GS("Regroupe les x d'un côté : coefficient " + M(fT(a1) + " - " + pT(a2)) + " = ?", a1 - a2, M(fT(r6(a1 - a2))) + "."), GS("Et les nombres de l'autre : " + M(fT(b2) + " - " + pT(b1)) + " = ?", b2 - b1, M(fT(b2 - b1)) + "."), GS(M("x") + " = ?", x, M(fT(x)) + ".")],
        traps: [TR(Math.round(x * 10) / 10, "C'est la valeur lue, approchée ; on demande la valeur exacte."), TR((b2 + b1) / (a1 - a2), "En regroupant, " + fT(b1) + " change de côté : on le soustrait."), TR((b2 - b1) / (a1 + a2), "En regroupant, " + fT(a2) + "x change de côté : on le soustrait.")] }); };
  const tarifs3 = () => { const T = pk(TARIFS), [A, a, B, b] = pk(T.F), n = r6((A - B) / (b - a)); if (!Number.isInteger(n)) return null;
    const Us = [20, 25, 30, 40].filter((U) => Number.isInteger(r6(B / (U - b))) && B / (U - b) >= 5), withC = T.c === "livres" && Us.length && R.rand() < 0.5;
    if (!withC) return Qv(T.o(A, a, B, b) + " Combien de " + T.u + " faut-il au minimum pour que la formule A coûte au plus autant que la formule B ?", n,
      "Les deux formules coûtent autant quand " + M(A + " + " + dT(a) + "x = " + (B ? B + " + " : "") + dT(b) + "x") + ", soit " + M(dT(r6(b - a)) + "x = " + (A - B)) + " et " + M("x = " + n) + ". Au-delà, A est moins chère (son prix par unité est plus bas) : il faut au moins " + M(n) + ".",
      { ctx: "tarifs", guide: [GS("Résous " + M("A(x) = B(x)") + " : " + M("x") + " = ?", n, M(n) + "."), GS("Au-delà de ce nombre, la formule au prix par unité le plus bas (A) gagne. Réponse ?", n, "Au moins " + M(n) + ".")], traps: [TR(r6(A / a), "Compare A à B, pas A seule."), TR(r6((A + B) / (b - a)), "Les parts fixes se soustraient.")] });
    const U = pk(Us), x0 = r6(B / (U - b));
    return Qv(T.o(A, a, B, b) + " Formule C : pas d'abonnement, " + Q(U, "CHF") + " par livre. Jusqu'à combien de livres la formule C coûte-t-elle au plus autant que la formule B ?", x0,
      M(U + "x = " + B + " + " + b + "x") + " ⟺ " + M((U - b) + "x = " + B) + " ⟺ " + M("x = " + x0) + " : jusqu'à " + M(x0) + " livres, C ne coûte pas plus que B ; au-delà, B est moins chère.",
      { ctx: "tarifs", guide: [GS("Prix avec C pour " + M("x") + " livres : " + M(U + "x") + " ; avec B : " + M(B + " + " + b + "x") + ". Résous l'égalité : " + M((U - b) + "x") + " = ?", B, M(B) + "."), GS(M("x") + " = ?", x0, M(x0) + ".")],
        traps: [TR(r6(B / U), "La formule B a aussi un prix par livre : " + U + "x = " + B + " + " + b + "x."), TR(n, "Ça, c'est la comparaison de A et B.")] }); };
  const volumesEgaux = () => { const H = pk([8, 9, 12, 10, 6]), cyl = R.rand() < 0.4, [l, w] = pk([[5, 3], [6, 4], [4, 3], [8, 5]]), x = H / 4;
    const q = cyl ? "Un solide est formé d'un cylindre surmonté d'un cône de même base. La hauteur totale du solide est " + Q(H, "cm") + " ; la hauteur du cylindre est " + M("x") + " cm. Pour quelle valeur de " + M("x") + " le volume du cylindre et celui du cône sont-ils égaux ?"
      : "Un solide est formé d'un parallélépipède rectangle (longueur " + Q(l, "cm") + ", largeur " + Q(w, "cm") + ", hauteur " + M("x") + " cm) surmonté d'une pyramide de même base. La hauteur totale du solide est " + Q(H, "cm") + ". Pour quelle valeur de " + M("x") + " le volume " + M("V_1(x)") + " du parallélépipède et le volume " + M("V_2(x)") + " de la pyramide sont-ils égaux ?";
    const B = cyl ? "\\pi r^2" : String(l * w);
    return Qv(q, x, "Hauteur de la " + (cyl ? "partie conique" : "pyramide") + " : " + M(H + " - x") + ". " + M(B + " \\cdot x = \\frac{" + B + " \\cdot (" + H + " - x)}{3}") + " ⟺ " + M("3x = " + H + " - x") + " ⟺ " + M("4x = " + H) + " ⟺ " + M("x = " + dT(x)) + " cm.",
      { ctx: "volumes-egaux", guide: [GS("Hauteur de la " + (cyl ? "partie conique" : "pyramide") + " pour " + M("x = 1") + " ?", H - 1, M(H + " - 1 = " + (H - 1)) + " (en général " + M(H + " - x") + ")."), GS("Écris l'égalité des deux volumes et simplifie-la (plus de fraction ni d'aire de base). Les " + M("x") + " regroupés à gauche, quel est leur coefficient ?", 4, M(B + " \\cdot x = \\frac{" + B + "(" + H + " - x)}{3}") + " ; on simplifie par l'aire de la base et on multiplie par 3 : " + M("3x = " + H + " - x") + ", soit " + M("4x = " + H) + "."), GS(M("x") + " = ?", x, M("x = " + dT(x)) + " cm.")],
        traps: [TR(H / 2, "Les volumes ne sont pas égaux à mi-hauteur : le volume " + (cyl ? "d'un cône" : "d'une pyramide") + " est divisé par 3."), TR(H / 3, M("3x = " + H + " - x") + " : le " + M("x") + " de droite passe à gauche."), TR(3 * H / 4, "x est la hauteur du " + (cyl ? "cylindre" : "parallélépipède") + ", la plus petite partie.")] }); };
  const typeTableau = () => { const k = R.int(0, 3), xs = pk([[-2, 0, 1, 3], [-1, 0, 2, 4], [-3, -1, 0, 2]]), a = nz2(-3, 3), b = nz2(-4, 4), c = nz2(-3, 3);
    const F = [(x) => a * x, (x) => a * x + b, (x) => x * x + c, (x) => x ** 3][k], ys = xs.map(F);
    return choose("Ce tableau de valeurs est celui d'une fonction. De quel type est-elle ? " + tab(xs, ys), [["linéaire", k === 0, "\\(f(0) \\ne 0\\) ou les images ne sont pas proportionnelles."], ["affine (non linéaire)", k === 1, k === 0 ? "regarde \\(f(0)\\) : une fonction affine non linéaire a \\(f(0) \\ne 0\\)." : "les accroissements ne sont pas proportionnels aux écarts de \\(x\\)." /* 14.12 (lecteur critique 11e ch10, déjà signalé le 12.12) : pour une fonction linéaire, les accroissements SONT proportionnels */], ["quadratique (\\(x^2 + c\\))", k === 2, "les images ne sont pas symétriques (\\(f(-x) \\ne f(x)\\))."], ["puissance 3 (\\(x^3\\))", k === 3, "compare " + M("f(" + xs[3] + ")") + " à " + M(xs[3] + "^3 = " + xs[3] ** 3) + "." /* 14.12 : 2 n'est pas toujours dans le tableau */]],
      ["Images proportionnelles à \\(x\\) (\\(f(0) = 0\\)) : linéaire " + M("f(x) = " + a + "x") + ".", "Accroissement constant de " + M(a) + " par unité, " + M("f(0) = " + b) + " : affine " + M("f(x) = " + lin(a, b)) + ".", "Les images ne sont pas proportionnelles et " + M("f(x) - f(0) = x^2") + " : quadratique " + M("f(x) = " + quad(0, c)) + ".", M("f(x) = x^3") + " : puissance 3."][k], { ctx: "type-tableau" }); };

  /* 11.12 soir (/contenu, couverture des « Je sais… » de 10. Fonctions : 11FA5.04 « tracer x ↦ ax², a/x ou x³ avec un tableau
     de valeurs », 11FA5.05 « tracer une parabole ax² + bx + c et la courbe de √x », 11FA5.06 « interpréter la pente et
     l'ordonnée à l'origine », 11FA5.07 « trouver l'expression d'une droite sur un graphique ») : trois formes par niveau sur
     chaque ligne ; N3 = problème inverse ou situation à modéliser, réponse construite. */
  const PUI = () => pk([["x^2", (a, x) => a * x * x, "carré"], ["x^3", (a, x) => a * x ** 3, "cube"], ["\\frac{a}{x}", (a, x) => a / x, "inverse"]]);
  const pointPuiss = () => { for (let t = 0; t < 30; t++) { const [ex, F, nm] = PUI(), a = nm === "inverse" ? pk([6, 12, -12, 24, -8]) : pk([2, 3, -2, -3]), x = pk([-3, -2, 2, 3, 4]), v = F(a, x); if (!Number.isInteger(v) || (nm === "cube" && Math.abs(x) > 3)) continue;
      const fx = nm === "inverse" ? "\\frac{" + a + "}{x}" : cx(a) + ex, on = R.rand() < 0.5, y = on ? v : pk([-v, v + pk([-2, 2]), nm === "carre" ? a * 2 * x : 2 * v].filter((w) => w !== v));
      const opts = [["oui", on, "calcule f(" + x + ") : " + v + ", pas " + y + "."], ["non", !on, "f(" + x + ") = " + v + " : c'est bien l'ordonnée du point."]];
      return choose("On trace la courbe de " + M("f(x) = " + fx) + " à l'aide d'un tableau de valeurs. Le point " + pt("P", x, y) + " est-il sur cette courbe ?", opts,
        M("f(" + x + ") = " + (nm === "inverse" ? "\\frac{" + a + "}{" + x + "}" : fT(a) + " \\cdot " + pP(x) + "^" + (nm === "cube" ? 3 : 2)) + " = " + v) + (on ? " : c'est l'ordonnée de " + M("P") + ", il est sur la courbe." : " ≠ " + M(y) + " : " + M("P") + " n'est pas sur la courbe."),
        { ctx: "point-courbe-puiss", guide: [GS("Calcule l'image de l'abscisse : " + M("f(" + x + ")") + " = ?", v, M(v) + ".")] }); }
    return null; };
  const imagePuissFrac = () => { for (let t = 0; t < 30; t++) { const [ex, F, nm] = PUI(), a = nm === "inverse" ? pk([3, 2, -4, 6]) : pk([2, 4, -2, 8, -3]), x = pk([1 / 2, -1 / 2, 3 / 2, 1 / 3, -2 / 3]), v = F(a, x); if (Math.abs(v) < 0.2 || den(v) > 27 || (nm === "cube" && Math.abs(x) > 1)) continue;
      const fx = nm === "inverse" ? "\\frac{" + a + "}{x}" : cx(a) + ex;
      return Qv("Pour tracer avec précision la courbe de " + M("f(x) = " + fx) + ", on ajoute au tableau de valeurs " + M("x = " + fT(x)) + ". Calcule " + M("f\\left(" + fT(x) + "\\right)") + " (fraction ou nombre décimal).", v,
        M("f\\left(" + fT(x) + "\\right) = " + (nm === "inverse" ? a + " \\div " + pP(x) + " = " + a + " \\cdot " + pT(1 / x) : fT(a) + " \\cdot " + pP(x) + "^" + (nm === "cube" ? 3 : 2) + " = " + fT(a) + " \\cdot " + pT(nm === "cube" ? x ** 3 : x * x)) + " = " + fT(v)) + ".",
        { ctx: "image-puiss-frac", guide: [GS(nm === "inverse" ? "Diviser par " + M(fT(x)) + ", c'est multiplier par son inverse : " + M("\\frac{1}{x}") + " = ?" : M(pP(x) + "^" + (nm === "cube" ? 3 : 2)) + " = ?", nm === "inverse" ? 1 / x : nm === "cube" ? x ** 3 : x * x, M(fT(nm === "inverse" ? 1 / x : nm === "cube" ? x ** 3 : x * x)) + "."), GS(M("f\\left(" + fT(x) + "\\right)") + " = ?", v, M(fT(v)) + ".")],
          traps: [TR(nm === "inverse" ? a * x : a * x * (nm === "cube" ? 3 : 2), nm === "inverse" ? "On divise par " + ({ 0.5: "1/2", "-0.5": "−1/2", 1.5: "3/2" }[x] || (x > 0 ? "1/3" : "−2/3")) + " : on multiplie par son inverse." : "La puissance n'est pas un produit par " + (nm === "cube" ? 3 : 2) + "."), TR(-v, "Vérifie le signe."), TR(nm === "inverse" ? x / a : (a * x) ** (nm === "cube" ? 3 : 2), nm === "inverse" ? "C'est " + a + " ÷ x, pas x ÷ " + a + "." : "La puissance porte sur x seulement.")] }); }
    return null; };
  const antecedentPuiss = () => { const a = pk([2, 3, 5, -2]), r = pk([2, 3, 4, 5]), y = a * r * r;
    return Qs("Soit " + M("f(x) = " + cx(a) + "x^2") + ". On veut placer sur la courbe tous les points d'ordonnée " + M(y) + ". Quels nombres " + M("x") + " ont pour image " + M(y) + " ? Écris-les séparés par « ; ».", [-r, r],
      M(cx(a) + "x^2 = " + y) + ", donc " + M("x^2 = " + y + " \\div " + pT(a) + " = " + r * r) + " : " + M("x = " + r) + " ou " + M("x = -" + r) + " (la parabole est symétrique par rapport à l'axe vertical).",
      { ctx: "antecedent-puiss", guide: [GS("Divise par " + M(fT(a)) + " : " + M("x^2") + " = ?", r * r, M(r * r) + "."), GS("Un nombre positif dont le carré vaut " + M(r * r) + " ?", r, M(r) + " ; et son opposé " + M(-r) + " convient aussi.")],
        traps: [TS([r], "Tu n'as donné qu'un nombre : il y en a DEUX, un nombre et son opposé ont le même carré."), TS([y / a / 2, -y / a / 2], "x² n'est pas 2x : cherche un nombre dont le CARRÉ vaut " + r * r + ".")] }); };
  const coefPuiss = () => { for (let t = 0; t < 30; t++) { const inv = R.rand() < 0.5, a = inv ? pk([6, 12, -12, 18, -24]) : pk([2, 3, -2, 1 / 2]), x0 = inv ? pk([2, 3, 4, -3]) : pk([2, -2, 3]), y0 = inv ? a / x0 : a * x0 * x0, x1 = inv ? pk([-6, 8, -4, 6].filter((x) => x !== x0)) : pk([4, -4, 5, -1].filter((x) => x !== x0 && x !== -x0)), v = inv ? a / x1 : a * x1 * x1;
      if (!Number.isInteger(y0) || den(v) > 4 || Math.abs(v) < 0.5) continue;
      return Qv("La courbe d'une fonction " + (inv ? M("f(x) = \\frac{a}{x}") : M("f(x) = ax^2")) + " passe par le point " + pt("P", x0, y0) + ". Calcule " + M("f(" + x1 + ")") + ".", v,
        "Plan : trouver " + M("a") + " avec le point, puis calculer l'image. " + (inv ? M(y0 + " = \\frac{a}{" + x0 + "}") + ", donc " + M("a = " + y0 + " \\cdot " + pT(x0) + " = " + a) + " ; " + M("f(" + x1 + ") = \\frac{" + a + "}{" + x1 + "} = " + fT(v)) : M(y0 + " = a \\cdot " + pT(x0) + "^2 = " + x0 * x0 + "a") + ", donc " + M("a = " + fT(a)) + " ; " + M("f(" + x1 + ") = " + fT(a) + " \\cdot " + pP(x1) + "^2 = " + fT(v))) + ".",
        { ctx: "coef-puiss", guide: [GS("Plan : remplace les coordonnées de " + M("P") + " pour trouver " + M("a") + ". " + M("a") + " = ?", a, M("a = " + fT(a)) + "."), GS(M("f(" + x1 + ")") + " = ?", v, M(fT(v)) + ".")],
          traps: [TR(inv ? y0 / x0 : y0 / x0, inv ? "\\(\\frac{a}{x} = y\\) donne \\(a = y \\cdot x\\) (on multiplie)." : M("x^2") + " : on divise par " + x0 * x0 + ", pas par " + x0 + "."), TR(a, "Ça, c'est " + M("a") + " ; on demande " + M("f(" + x1 + ")") + "."), TR(inv ? a * x1 : a * x1, "Applique la bonne fonction : " + M(inv ? "a \\div x" : "a \\cdot x^2") + ".")] }); }
    return null; };
  const puissRapport = () => { const [ex, k, nm, e] = pk([["ax^2", 2, "carré", 2], ["ax^2", 3, "carré", 2], ["ax^3", 2, "cube", 3], ["ax^3", 3, "cube", 3]]), x0 = pk([1, 2]), y0 = pk([3, 5, 6, 7, -4]) * (e === 3 ? 1 : 1), x1 = x0 * k, v = y0 * k ** e;
    return Qv("Pour une fonction " + M("f(x) = " + ex) + " (" + M("a") + " inconnu), le tableau de valeurs commence par " + M("f(" + x0 + ") = " + y0) + ". Sans calculer " + M("a") + ", trouve " + M("f(" + x1 + ")") + ".", v,
      "Plan : " + M("x") + " est multiplié par " + M(k) + " ; avec " + M("x^" + e) + ", l'image est multipliée par " + M(k + "^" + e + " = " + k ** e) + ". " + M("f(" + x1 + ") = " + y0 + " \\cdot " + k ** e + " = " + v) + ". (Contrôle : " + M("a = " + fT(y0 / x0 ** e)) + ".)",
      { ctx: "puiss-rapport", guide: [GS("Plan : par combien " + M("x") + " est-il multiplié ?", k, M(x1 + " \\div " + x0 + " = " + k) + "."), GS("Par combien " + M("x^" + e) + " est-il alors multiplié ?", k ** e, M(k + "^" + e + " = " + k ** e) + "."), GS(M("f(" + x1 + ")") + " = ?", v, M(v) + ".")],
        traps: [TR(y0 * k, "La fonction n'est pas linéaire : " + M("x^" + e) + " est multiplié par " + M(k + "^" + e) + "."), TR(y0 * k * e, "C'est une puissance : " + M(k + "^" + e + " = " + k ** e) + ", pas " + M(k + " \\cdot " + e) + "."), TR(y0 + (x1 - x0), "Une fonction " + nm + " n'augmente pas d'une quantité fixe.")] }); };
  // 11FA5.05 : parabole et racine, niveau 2
  const racineDec = () => { const r = pk([1.2, 1.5, 0.8, 2.5, 0.7, 1.1, 3.5]), a = pk([1, 2, -1]), b = pk([0, 1, -2, 3]), x = r6(r * r), v = r6(a * r + b);
    return Qv("Pour tracer la courbe de " + M("f(x) = " + (a === 1 ? "" : a === -1 ? "-" : a) + "\\sqrt{x}" + (b ? sg(b) : "")) + ", on calcule une image de plus. Calcule " + M("f(" + dT(x) + ")") + " sans calculatrice.", v,
      M("\\sqrt{" + dT(x) + "} = " + dT(r)) + " car " + M(dT(r) + "^2 = " + dT(x)) + " ; " + M("f(" + dT(x) + ") = " + (a === 1 ? "" : a === -1 ? "-" : a + " \\cdot ") + dT(r) + (b ? sg(b) : "") + " = " + dT(v)) + ".",
      { ctx: "racine-dec", guide: [GS("Quel nombre décimal a pour carré " + M(dT(x)) + " ? (" + M("\\sqrt{" + dT(x) + "}") + ")", r, M(dT(r) + "^2 = " + dT(x)) + "."), GS(M("f(" + dT(x) + ")") + " = ?", v, M(dT(v)) + ".")],
        traps: [TR(r6(a * x / 2 + b), "La racine carrée n'est pas la moitié."), TR(r6(a * r * 10 + b), "Attention à la virgule : vérifie en élevant ta réponse au carré."), TR(r6(a * x + b), "N'oublie pas la racine carrée.")] }); };
  const pointParabole = () => { for (let t = 0; t < 30; t++) { const a = pk([2, -2, 3, -1]), b = nz2(-5, 5), c = nz(-6, 6), x = pk([-3, -2, -1, 2, 3]), v = a * x * x + b * x + c; if (Math.abs(v) < 2 || Math.abs(v) > 40) continue;
      const ex = cx(a) + "x^2" + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "x" + sg(c);
      return Qv("On trace la parabole " + M("y = " + ex) + " avec un tableau de valeurs. Le point " + M("Q(" + x + " \\,;\\, k)") + " est sur la parabole. Que vaut " + M("k") + " ?", v,
        M("k = " + fT(a) + " \\cdot " + pP(x) + "^2" + (b < 0 ? " - " + -b : " + " + b) + " \\cdot " + pT(x) + sg(c) + " = " + a * x * x + sg(b * x) + sg(c) + " = " + v) + ".",
        { ctx: "point-parabole", guide: [GS(M(fT(a) + " \\cdot " + pP(x) + "^2") + " = ?", a * x * x, M(a * x * x) + " (le carré d'abord)."), GS(M(b + " \\cdot " + pT(x)) + " = ?", b * x, M(b * x) + "."), GS(M("k") + " = ?", v, M(v) + ".")],
          traps: [TR((a * x) ** 2 + b * x + c, "Le carré porte sur x seulement : " + a + " · (" + x + ")², pas (" + a * x + ")²."), TR(-a * x * x + b * x + c, "(" + x + ")² est positif."), TR(a * x * x - b * x + c, "Attention au signe de " + b + " · (" + x + ").")] }); }
    return null; };
  const paraMinTableau = () => { for (let t = 0; t < 30; t++) { const h = R.int(1, 3), k = -R.int(7, 14), b = -2 * h, c = h * h + k; if (c === 0 || Math.abs(c) === -k || Math.abs(c) > 15) continue; /* |k| > 7 : le minimum ne se lit pas parmi les x du tableau */
      const xs = [0, 1, 2, 3, 4, 5, 6, 7].slice(0, 2 * h + 2), f = (x) => x * x + b * x + c, ex = quad(b, c);
      return Qv("Pour tracer la parabole de " + M("f(x) = " + ex) + ", on calcule ses images pour " + M("x = " + xs.join(" ; ")) + ". Quelle est la plus petite des images obtenues ? (c'est l'ordonnée du sommet)", k,
        "Images : " + xs.map((x) => M("f(" + x + ") = " + f(x))).join(", ") + ". Elles sont symétriques autour de " + M("x = " + h) + " : la plus petite est " + M("f(" + h + ") = " + k) + ", le sommet est " + pt("S", h, k) + ".",
        { ctx: "para-min-tableau", guide: [GS(M("f(0)") + " = ?", c, M(c) + "."), GS(M("f(" + h + ")") + " = ?", k, M(h * h + sg(b * h) + sg(c) + " = " + k) + "."), GS("Plus petite image ?", k, "Les images diminuent jusqu'à " + M("x = " + h) + ", puis augmentent : " + M(k) + ".")],
          traps: [TR(c, "f(0) n'est pas forcément la plus petite : la parabole descend encore."), TR(h, "Ça, c'est l'abscisse du sommet ; on demande l'image."), TR(f(xs[xs.length - 1]), "Celle-ci est la plus grande du tableau.")] }); }
    return null; };
  // 11FA5.06 : interpréter la pente et l'ordonnée à l'origine
  const penteSens = () => { const a = nz2(-5, 5) * pk([1, 0.5]), b = nz2(-8, 8), k = a > 0 ? 1 : 2;
    const opts = [["elle monte (de gauche à droite)", a > 0, "la pente " + dT(a) + " est négative."], ["elle descend (de gauche à droite)", a < 0, "la pente " + dT(a) + " est positive."], ["elle est horizontale", false, "elle le serait avec une pente nulle."]];
    return choose("La droite de " + M("f(x) = " + lin(a, b, true)) + " monte-t-elle ou descend-elle ?", opts, "la pente vaut " + M(dT(a)) + (a > 0 ? " > 0 : quand x augmente de 1, f(x) augmente de " + dT(a) + "." : " < 0 : quand x augmente de 1, f(x) diminue de " + dT(-a) + "."),
      { ctx: "pente-sens", guide: [GS("Pente (coefficient de " + M("x") + ") ?", a, M(dT(a)) + ".")] }); };
  const SIT1 = [["Le prix d'une course en taxi (en fr.) est " + M("P(x) = 2{,}5x + 6") + ", où " + M("x") + " est le nombre de km.", [["le prix de la prise en charge (à payer même pour 0 km)", true], ["le prix d'un km", false, "le prix d'un km est la pente 2,5."], ["le prix total de la course", false, "le prix total dépend de x."]], "6", "6 = P(0) : le prix sans avoir roulé."],
    ["La hauteur d'une bougie (en cm) est " + M("h(t) = 20 - 1{,}5t") + ", où " + M("t") + " est le temps en heures.", [["la hauteur de la bougie avant de l'allumer", true], ["la hauteur perdue en une heure", false, "c'est la pente (−1,5 cm par heure)."], ["la durée avant qu'elle soit consumée", false, "il faudrait résoudre h(t) = 0."]], "20", "20 = h(0) : la hauteur au départ."],
    ["Dans une réserve d'eau, le volume (en L) est " + M("V(t) = 150 + 12t") + ", où " + M("t") + " est le temps en minutes.", [["le volume qui arrive chaque minute", true], ["le volume au départ", false, "le volume au départ est 150 L (l'ordonnée à l'origine)."], ["le volume après 12 minutes", false, "après 12 minutes : V(12) = 294 L."]], "12", "12 est la pente : chaque minute, le volume augmente de 12 L."],
    ["Le salaire mensuel d'un vendeur (en fr.) est " + M("S(x) = 0{,}05x + 3\\text{'}200") + ", où " + M("x") + " est le montant de ses ventes en fr.", [["un fixe, payé même sans aucune vente", true], ["la commission sur chaque franc vendu", false, "la commission est la pente 0,05 (5 %)."], ["le salaire maximal", false, "le salaire augmente avec les ventes."]], "3'200", "3'200 = S(0) : le salaire sans aucune vente."]];
  const interpChoix = () => { const [txt, opts0, nb, why] = pk(SIT1), opts = sh(opts0.map((o) => [o[0], o[1], o[2] || ""]));
    return choose(txt + " Que représente le nombre " + M(nb.replace("'", "\\text{'}")) + " ?", opts, why, { ctx: "interp-choix" }); };
  const vidange = () => { for (let t = 0; t < 30; t++) { const [obj, u, un, uns, il] = pk([["Une piscine gonflable se vide", "L", "minute", "minutes", "elle"], ["Un réservoir de mazout se vide", "L", "jour", "jours", "il"], ["La batterie d'un téléphone se décharge", "%", "heure", "heures", "elle"]]), d = u === "%" ? pk([4, 5, 8]) : pk([12, 15, 18, 24, 25]), T = pk([20, 24, 30, 40]), V0 = u === "%" ? 100 : d * T;
      if (u === "%" && 100 % d) continue; const TT = V0 / d, x = pk([Math.round(TT / 4), Math.round(TT / 2)]);
      return Qv(obj + " ; la quantité restante est donnée par " + M("Q(t) = " + V0 + " - " + d + "t") + " (en " + u + ", " + M("t") + " en " + uns + "). Interprète " + M(V0) + " et " + M(d) + ", puis trouve au bout de combien de " + uns + " " + il + " sera vide" + (/batterie/.test(obj) ? " (0 %)" : "") + ".", TT,
        "Plan : interpréter les coefficients, puis résoudre " + M("Q(t) = 0") + ". " + M(V0) + " = " + M("Q(0)") + " : la quantité au départ ; " + M(-d) + " = la pente : on perd " + d + " " + u + " par " + un + ". " + M(V0 + " - " + d + "t = 0") + ", " + M("t = " + V0 + " \\div " + d + " = " + TT) + " " + uns + ".",
        { ctx: "vidange", guide: [GS("Plan : quantité au départ (" + M("Q(0)") + ") ?", V0, M(V0) + " " + u + "."), GS("Perte par " + un + " (la pente, sans le signe) ?", d, M(d) + " " + u + " par " + un + "."), GS("Durée pour tout perdre (" + M(V0 + " \\div " + d) + ") ?", TT, M(TT) + " " + uns + ".")],
          traps: [TR(V0 - d * x, "Ça, c'est la quantité restante au bout de " + x + " " + uns + "."), TR(V0 * d, "On divise la quantité par la perte par " + un + "."), TR(d, "C'est la perte par " + un + ".")] }); }
    return null; };
  // 11FA5.07 : expression d'une droite sur un graphique
  const ordLue = () => { const a = pk([2, -2, 1, -1, 3, 1 / 2, -1 / 2]), b = nz2(-4, 4), q = den(a);
    return Qv("La droite représente une fonction affine " + M("\\(f(x) = ax + b\\)") + ". Lis son ordonnée à l'origine " + M("b") + ".", b,
      "La droite coupe l'axe vertical au point " + pt("", 0, b) + " : " + M("b = f(0) = " + b) + ".",
      { ctx: "ordonnee-lue", fig: PL([{ f: (x) => a * x + b }]), guide: [GS("À quelle hauteur la droite coupe-t-elle l'axe VERTICAL ?", b, M(b) + ".")],
        traps: [TR(-b / a, "Ça, c'est l'abscisse du point où la droite coupe l'axe horizontal."), TR(a, "Ça, c'est la pente."), TR(-b, "Le point est " + (b < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); };
  const exprChoix = () => { const a = pk([2, -2, 1, -1, 3, -3]), b = nz2(-4, 4); if (Math.abs(a) === Math.abs(b)) return null;
    const opts = sh([[M("f(x) = " + lin(a, b)), true, ""], [M("f(x) = " + lin(b, a)), false, "pente et ordonnée à l'origine sont échangées."], [M("f(x) = " + lin(-a, b)), false, "la droite " + (a > 0 ? "monte" : "descend") + " : la pente est " + (a > 0 ? "positive" : "négative") + "."]]);
    return choose("Quelle expression correspond à la droite tracée ?", opts, "la droite coupe l'axe vertical en " + M(b) + " et " + (a > 0 ? "monte" : "descend") + " de " + M(Math.abs(a)) + " quand on avance de 1 : " + M("f(x) = " + lin(a, b)) + ".",
      { ctx: "expr-choix", fig: PL([{ f: (x) => a * x + b }]), guide: [GS("Ordonnée à l'origine (lue sur l'axe vertical) ?", b, M(b) + ".")] }); };
  const exprGraphePb = () => { for (let t = 0; t < 30; t++) { const [obj, ux, uy, aa, bb, X, ask] = pk([["Location de vélo", "heures", "fr.", [2, 3], [5, 6, 8], [7, 9, 11], (x) => "Combien coûte une location de " + M(x) + " heures ?"], ["Abonnement de téléphone (prix du mois)", "Go de données", "fr.", [2, 3], [6, 8, 10], [9, 13, 15], (x) => "Combien paie-t-on un mois où l'on utilise " + M(x) + " Go ?"], ["Taxi", "km", "fr.", [2, 3], [4, 5, 6], [14, 17, 23], (x) => "Combien coûte une course de " + M(x) + " km ?"]]), a = pk(aa), b = pk(bb), x = pk(X), v = a * x + b;
      return Qv(obj + " : le graphique donne le prix (en " + uy + ") en fonction du nombre de " + ux + " " + M("x") + " (droite). " + ask(x) + " (le graphique ne va pas si loin)", v,
        "Plan : lire l'expression sur le graphique, puis calculer. Ordonnée à l'origine : " + M(b) + " ; pente : le prix augmente de " + M(a) + " par unité (de " + pt("", 0, b) + " à " + pt("", 1, a + b) + "). " + M("P(x) = " + a + "x + " + b) + " ; " + M("P(" + x + ") = " + a + " \\cdot " + x + " + " + b + " = " + v) + " " + uy,
        { ctx: "expr-graphe-pb", fig: PL([{ f: (z) => a * z + b, from: 0 }], [], { xr: [-1, 6], yr: [-2, Math.ceil((a * 6 + b) / 2) * 2 + 2], step: 2, maxH: 320, label: "prix en fonction de x" }), guide: [GS("Plan : lis l'ordonnée à l'origine (le prix pour 0) :", b, M(b) + " " + uy), GS("De combien le prix augmente-t-il quand " + M("x") + " augmente de 1 (la pente) ?", a, M(a) + " " + uy), GS("Prix pour " + x + " " + ux + " ?", v, M(a + " \\cdot " + x + " + " + b + " = " + v) + " " + uy)],
          traps: [TR(a * x, "N'oublie pas le prix de départ (" + b + ")."), TR(b * x + a, "La pente multiplie x ; l'ordonnée à l'origine s'ajoute."), TR((a + b) * x, "Seul le prix par unité est multiplié par x.")] }); }
    return null; };
  // ===================== niveaux, techniques, compétences =====================
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  /* Les entrées VARX (f.co = [11], f.only) sont posées par src/ch11_fct.js (paquet 11, chargé aussi en 9e–10e : registre VARX
     identique dans toutes les classes, empreinte de tools/poids.py) ; elles appellent FCT11, défini ici (paquet 11s). */
  const L11 = {};
  const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 12; t++) { const q = pk(fns)(); if (q) return q; } return null; }); };
  globalThis.FCT11 = (id, lv) => L11[id] && L11[id][lv] ? L11[id][lv]() : null;
  /* 11.12 (grille, fonctions) : N1 lecture sur la droite quadrillée ; N2 nombres moins simples (décimaux) ; N3 comparer deux
     fonctions sans méthode dite (réponse construite : ensemble). */
  const imageDroite = () => { const a = pk([-2, -1, 1, 2, 0.5, -0.5]), b = R.int(-3, 3), f = (t) => a * t + b;
    const xs = [-4, -3, -2, -1, 1, 2, 3, 4].filter((x) => Number.isInteger(f(x)) && Math.abs(f(x)) <= 5 && Math.abs(f(x)) >= 1 && f(x) !== x && f(x) !== -x); if (!xs.length) return null; const x = pk(xs), v = f(x);
    return Qv("La droite représente une fonction " + M("f") + ". Quelle est l'image de " + M(x) + " par " + M("f") + " ?", v,
      "On part de " + M("x = " + x) + " sur l'axe horizontal, on monte (ou descend) jusqu'à la droite, puis on lit la hauteur sur l'axe vertical : " + M("f(" + x + ") = " + v) + ".",
      { ctx: "image-droite", fig: PL([{ f }]), guide: [GS("Repère " + M(x) + " sur l'axe HORIZONTAL et va jusqu'à la droite : à quelle hauteur est le point ?", v, M(v) + ".")],
        traps: [TR(x, "L'image se lit sur l'axe vertical."), TR(-v, "Le point est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); };
  const ordonneeDec = () => { const a = pk([-1.5, 2.5, -0.5, 1.5, -2.5, 0.5, 1.2, -0.8]), b = nz2(-6, 6), x = pk([1.2, 2.4, -1.6, 3.2, -2.4, 0.8, 1.4, -0.6]), y = r6(a * x + b); if (Number.isInteger(a * x) || Math.abs(y) < 0.5) return null;
    return Qv("Le point " + M("A(" + dT(x) + " \\,;\\, ?)") + " est sur la droite de " + M("f(x) = " + lin(a, b, true)) + ". Quelle est son ordonnée ?", y,
      "L'ordonnée est l'image de l'abscisse : " + M("f(" + dT(x) + ") = " + subL(a, b, x, true) + " = " + dT(r6(a * x)) + sg(b, true) + " = " + dT(y)) + ".",
      { ctx: "ordonnee-dec", guide: [GS("Remplace " + M("x") + " par " + M(dT(x)) + " : " + M(dT(a) + " \\cdot " + pD(x)) + " = ?", r6(a * x), M(dT(r6(a * x))) + "."), GS("Ajoute " + M(dT(b)) + " : ordonnée ?", y, M(dT(y)) + ".")],
        traps: [TR(r6((y - b) / a), "On connaît l'abscisse : on calcule l'image, on ne résout pas d'équation."), TR(r6(-a * x + b), "Attention au signe du produit " + M(dT(a) + " \\cdot " + pD(x)) + "."), TR(r6(a * x - b), "On ajoute " + M(dT(b)) + " (signe compris).")] }); };
  const memeImage = () => { const k = pk([2, 3, 4, 5, 6, -2, -3, -4]), c = pk([0, 0, 1, -2, 3]), q2 = "x^2" + (c ? sg(c) : ""), l = cx(k) + "x" + (c ? sg(c) : "");
    return Qs("On donne " + M("f(x) = " + q2) + " et " + M("g(x) = " + l) + ". Pour quels nombres " + M("x") + " les deux fonctions ont-elles la même image ? Écris-les séparés par « ; ».", [0, k],
      M(q2 + " = " + l) + (c ? " donne " + M("x^2 = " + cx(k) + "x") : "") + ", soit " + M("x^2 - " + (k < 0 ? "(" + k + ")" : k) + "x = 0") + ", " + M("x(x " + (k < 0 ? "+ " + -k : "- " + k) + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + k) + ".",
      { ctx: "meme-image", guide: [GS("On écrit " + M("f(x) = g(x)") + " et on ramène tout d'un côté : " + M("x^2 - " + (k < 0 ? "(" + k + ")" : k) + "x = 0") + ". Mets " + M("x") + " en évidence : " + M("x(x - \\ldots) = 0") + ". Que vaut « … » ?", k, M(k) + "."), GS("Une solution est " + M("0") + ". L'autre ?", k, M("x = " + k) + ".")],
        traps: [TS([k], "Tu as divisé par \\(x\\) : tu perds la solution \\(x = 0\\) (vérifie : \\(f(0) = g(0)\\))."), TS([0, -k], "Vérifie le signe : \\(x - k = 0\\) donne \\(x = k\\).")] }); };
  add("repere", 1, [surCourbe, ordonneePoint, pointTableau, sommetLu]);
  add("repere", 2, [abscissePoint, intrus, coupeAxes, ordonneeDec]); /* 11.12 : 4 formes au niveau 2 */
  add("repere", 3, [paramPoint, sommetTableau, interCalc, interLuPair]);
  add("tabval", 1, [imageFrac, imageQuad, imagePuiss, imageRacine, pointPuiss]); /* 11.12 (grille, fonctions) : N1 = image avec la formule ; antécédent au N2 */
  add("tabval", 2, [imageFrac2, antecedent, antecedentFrac, lineaireTableau, situationCoef, imagePuissFrac, antecedentPuiss, racineDec, pointParabole, paraMinTableau]);
  add("tabval", 3, [autreAntecedent, exprTableau, pourcent, imageQuadFrac, coefPuiss, puissRapport]);
  add("affine", 1, [coefExpr, typeFonction, tracePente, penteLue, penteSens, interpChoix, ordLue, exprChoix]); /* 11.12 (grille) : expression à partir de f(0) et f(3) (changement de registre) au N2 */
  add("affine", 2, [f0Donne, deuxPoints(false), exprGraphe(false), interpreter, situationTableau]);
  add("affine", 3, [deuxPoints(true), exprGraphe(true), situation2pts, tarifsEgal, vidange, exprGraphePb]);
  const antLu1 = () => { const q = antecedentsLus(); if (q) q.guide = [q.guide[0], q.guide[2]]; return q; }; /* 16.12 (enseignant, fctlec-2-e0o18e : « niv 1 plutôt, question directe avec graphe ») : pré-images lues = N1 */
  add("fctlec", 1, [imageLue, imageDroite, typeGraphe, interLue, antLu1]); /* 11.12 (grille) : N1 lecture d'une image ; antécédents au N2 ; QCM du N3 au N2 ; N3 comparer deux fonctions */
  add("fctlec", 2, [nbAntecedents, eqKLue, situationLecture, typeTableau]);
  add("fctlec", 3, [eqGraphVerif, tarifs3, volumesEgaux, memeImage]);
  const T11 = {
    repere: [
      ["Vérifier qu'un point est sur une courbe, calculer une coordonnée manquante", ["sur-courbe", "ordonnee-point", "ordonnee-dec", "abscisse-point", "param-point"]],
      ["Placer les points d'un tableau de valeurs", ["point-tableau", "intrus-tableau", "sommet-tableau"]],
      ["Lire les coordonnées d'un point d'une courbe", ["sommet-lu", "inter-lu"]],
      ["Calculer les points d'intersection (axes, deux droites)", ["coupe-axes", "inter-calc"]]],
    tabval: [
      ["Calculer une image (coefficients fractionnaires)", ["image-frac", "image-frac2"]],
      ["Calculer une image : x², x³, a/x, √x", ["image-quad", "image-puiss", "image-racine", "image-quad-frac", "point-courbe-puiss", "image-puiss-frac", "racine-dec", "point-parabole", "para-min-tableau"]],
      ["Trouver une pré-image (résoudre f(x) = y)", ["antecedent", "antecedent-frac", "autre-antecedent", "antecedent-puiss"]],
      ["Trouver l'expression d'une fonction (tableau, situation, pourcentages)", ["lineaire-tableau", "situation-coef", "expr-tableau", "pourcent", "coef-puiss", "puiss-rapport"]]],
    affine: [
      ["Reconnaître le type, la pente et l'ordonnée à l'origine", ["coef-expr", "type-fonction", "trace-pente", "pente-sens"]],
      ["Lire la pente et l'ordonnée à l'origine sur un graphique, écrire f(x)", ["pente-lue", "expr-graphe", "expr-graphe-frac", "ordonnee-lue", "expr-choix", "expr-graphe-pb"]],
      ["Trouver f(x) à partir de deux points (deux images)", ["f0-donne", "deux-points", "deux-points-frac"]],
      ["Interpréter la pente et l'ordonnée à l'origine dans une situation", ["interpreter", "situation-tableau", "situation-2pts", "tarifs-egal", "interp-choix", "vidange"]]],
    fctlec: [
      ["Lire une image ou des pré-images sur un graphique", ["image-lue", "image-droite", "antecedents-lus", "nb-antecedents"]],
      ["Reconnaître le type d'une fonction (graphique, tableau)", ["type-graphe", "type-tableau"]],
      ["Résoudre graphiquement une équation", ["inter-lue", "eq-k-lue", "eq-graph-verif", "meme-image"]],
      ["Résoudre un problème modélisé par une fonction", ["situation-lecture", "tarifs", "volumes-egaux"]]] };
  const C11L = {
    repere: ["Points d'une courbe : vérifier, calculer, lire", "Abscisse d'un point, point faux, intersection avec un axe", "Paramètre, sommet, intersection de deux droites"],
    tabval: ["Calculer une image ou une pré-image", "Images à fractions, racines, fonction linéaire d'un tableau", "Pré-images d'une quadratique, expression d'un tableau, pourcentages"],
    affine: ["Type, pente, ordonnée à l'origine", "Expression par deux points ou un graphique, interprétation", "Expression à coefficients fractionnaires, problèmes"],
    fctlec: ["Images, pré-images, types sur un graphique", "Nombre de pré-images, résolution graphique, situation", "Résolution graphique vérifiée par le calcul, tarifs, volumes"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
  /* libellé, indice et rappel de cours de 11e (TXT_CO, accesseurs d'engine.js), d'après la théorie de 11e */
})();
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("affine", {
  "pente-lue": "Choisis deux points de la droite sur des nœuds du quadrillage : de combien monte-t-elle (ou descend-elle) quand on avance de 1 vers la droite ?",
  "pente-sens": "Regarde le signe du coefficient de x : positif, la droite monte ; négatif, elle descend.",
  "ordonnee-lue": "L'ordonnée à l'origine se lit là où la droite coupe l'axe vertical.",
  "interp-choix": "Le terme constant est la valeur quand la variable vaut 0 : que vaut la grandeur au tout début ?",
  "expr-choix": "Lis où la droite coupe l'axe vertical, puis regarde si elle monte ou descend : élimine les propositions qui ne collent pas.",
  "trace-pente": "La pente dit de combien on monte quand on avance de 1 vers la droite ; ici on avance de plusieurs unités.",
  "f0-donne": "f(0) donne directement l'ordonnée à l'origine ; la pente se trouve avec l'autre point.",
  "expr-graphe": "Lis d'abord où la droite coupe l'axe vertical, puis de combien elle monte quand on avance de 1.",
  "situation-tableau": "Regarde de combien la grandeur augmente quand la variable augmente de 1 : c'est la pente ; le terme constant est la valeur pour 0.",
  "deux-points": "Pente = différence des images divisée par différence des x ; trouve ensuite b avec un des deux points.",
  "interpreter": "Le coefficient de la variable est ce qui s'ajoute (ou s'enlève) à chaque unité de plus ; le terme constant est la valeur au départ.",
  "expr-graphe-frac": "Utilise les deux points marqués sur le quadrillage : la pente est le déplacement vertical divisé par le déplacement horizontal.",
  "deux-points-frac": "Pente = différence des images divisée par différence des x (une fraction est possible) ; puis trouve b avec un des points.",
  "situation-2pts": "Calcule de combien la grandeur change par unité entre les deux données ; la valeur cherchée correspond à une variable nulle.",
  "tarifs-egal": "Écris le prix de chaque formule en fonction de la quantité, puis cherche quand les deux prix sont égaux.",
  "vidange": "Le terme constant est la quantité au départ, le coefficient de t ce qui part à chaque unité de temps ; « vide » signifie Q(t) = 0.",
  "expr-graphe-pb": "Lis sur le graphique le prix fixe (pour 0) et le prix d'une unité de plus ; écris l'expression, puis calcule.",
}, { seul: 11 });
indicesForme("repere", {
  "point-tableau": "Remplace x par la valeur de la colonne pour trouver y.",
  "ordonnee-point": "Le point est sur la courbe : son ordonnée est l'image de son abscisse.",
  "sur-courbe": "Calcule l'image de l'abscisse du point et compare-la à son ordonnée.",
  "sommet-lu": "Repère le point le plus bas de la courbe, puis lis son abscisse et son ordonnée sur les axes.",
  "intrus-tableau": "Pour chaque point, calcule l'image de son abscisse et compare avec l'ordonnée donnée.",
  "abscisse-point": "On connaît l'ordonnée : cherche le x dont l'image vaut cette ordonnée (résous l'équation).",
  "ordonnee-dec": "Le point est sur la droite : son ordonnée est l'image de son abscisse.",
  "coupe-axes": "Sur l'axe horizontal, l'ordonnée vaut 0 : cherche le x dont l'image est 0.",
  "inter-lu": "Lis le point où les deux droites se croisent, puis vérifie que ses coordonnées conviennent aux deux expressions.",
  "sommet-tableau": "Complète le tableau : le point le plus bas est celui qui a la plus petite image (les images sont symétriques autour de lui).",
  "inter-calc": "Au point commun, les deux images sont égales : écris f(x) = g(x) et résous.",
  "param-point": "Remplace x et f(x) par les coordonnées du point : il reste une équation en m.",
}, { seul: 11 });
indicesForme("tabval", {
  "image-racine": "Remplace x dans l'expression, ou, si l'image est donnée, écris f(x) égal à cette image et isole d'abord la racine.",
  "image-quad": "Remplace x par sa valeur entre parenthèses : le carré d'abord, puis les produits.",
  "image-puiss": "La puissance passe avant la multiplication par le coefficient.",
  "point-courbe-puiss": "Calcule l'image de l'abscisse du point et compare-la à son ordonnée.",
  "image-frac": "Remplace x : une fraction d'un nombre, c'est diviser par le dénominateur et multiplier par le numérateur.",
  "racine-dec": "Cherche le décimal dont le carré donne le nombre sous la racine.",
  "image-puiss-frac": "Élève la fraction au cube (numérateur et dénominateur), puis multiplie par le coefficient.",
  "image-frac2": "Remplace x, puis additionne les deux fractions avec un dénominateur commun.",
  "antecedent-puiss": "Écris f(x) = l'image donnée, isole x² ; un carré positif a deux racines, une positive et une négative.",
  "point-parabole": "Le point est sur la parabole : k est l'image de son abscisse.",
  "para-min-tableau": "Calcule les images de chaque x du tableau, puis compare-les.",
  "antecedent-frac": "Écris f(x) = l'image donnée et résous : isole le terme en x, puis multiplie par l'inverse de la fraction.",
  "puiss-rapport": "Par combien x est-il multiplié ? Avec un cube, l'image est multipliée par le cube de ce nombre.",
  "coef-puiss": "Le point P est sur la courbe : remplace ses coordonnées pour trouver a.",
  "image-quad-frac": "Remplace x par la fraction entre parenthèses : le carré porte sur le numérateur, le dénominateur et le signe.",
  "autre-antecedent": "Les images d'une parabole sont symétriques autour de l'abscisse du sommet : cherche ce sommet.",
}, { seul: 11 });
indicesForme("fctlec", {
  "image-droite": "L'image se lit en partant de l'axe horizontal : monte (ou descends) jusqu'à la droite, puis lis la hauteur.",
  "inter-lue": "Les solutions de f(x) = g(x) sont les abscisses des points où les deux droites se coupent.",
  "image-lue": "L'image se lit en partant de l'axe horizontal : va jusqu'à la courbe, puis lis la hauteur.",
  "eq-k-lue": "Trace la droite horizontale à la hauteur demandée : les solutions sont les abscisses des points où elle coupe la courbe.",
  "nb-antecedents": "Trace la droite horizontale à la hauteur demandée et compte ses points de rencontre avec la courbe.",
  "situation-lecture": "Repère sur l'axe horizontal la distance demandée, puis lis la hauteur sur la courbe.",
  "antecedents-lus": "Les pré-images se lisent en partant de l'axe vertical : va horizontalement jusqu'à la courbe, puis lis les abscisses.",
  "meme-image": "Écris \\(f(x) = g(x)\\), ramène tout d'un côté et factorise.",
  "volumes-egaux": "Écris le volume du cylindre et celui du cône avec x (la hauteur du cône est le reste de la hauteur totale), puis égale-les.",
  "eq-graph-verif": "Résous l'équation : rassemble les x d'un côté (multiplie d'abord pour enlever la fraction).",
  "tarifs": "Écris le prix de chaque formule en fonction de la quantité, puis cherche quand ils sont égaux.",
}, { seul: 11 });
// @chapitre - — libellés et leçons de 11e (CO_X) : au premier écran (catalogue, carte) (08.12, chapitres à la demande : build.py)
(function () {
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
    repere: { label: "Points et courbes d'une fonction", hint: "Un point (a ; b) est sur la courbe de f quand f(a) = b : calcule l'image de son abscisse.",
      lesson: { regle: "On représente \\(f\\) en plaçant les points \\((x \\,;\\, f(x))\\) d'un tableau de valeurs. Un point \\((a \\,;\\, b)\\) est sur la courbe si et seulement si \\(f(a) = b\\). Sur l'axe des abscisses, \\(y = 0\\) ; sur l'axe des ordonnées, \\(x = 0\\).",
        exemple: ["\\(f(x) = 2x - 3\\) : \\(f(4) = 5\\), donc \\((4 \\,;\\, 5)\\) est sur la droite, \\((4 \\,;\\, 6)\\) non.", "Intersection de \\(f(x) = 2x - 3\\) et \\(g(x) = -x + 6\\) : \\(2x - 3 = -x + 6\\), \\(x = 3\\), \\(y = 3\\) : point \\((3 \\,;\\, 3)\\)."],
        piege: "Un point s'écrit (abscisse ; ordonnée). Le carré d'un nombre négatif est positif : \\((-3)^2 = 9\\)." } },
    tabval: { hint: "Image : remplace x et calcule. Pré-image (antécédent) : résous f(x) = y.",
      lesson: { regle: "Pour calculer une image, on remplace \\(x\\) par la valeur donnée. Pour trouver une pré-image (un antécédent) de \\(y\\), on résout l'équation \\(f(x) = y\\).",
        exemple: ["\\(f(x) = 2x - 3\\) : \\(f(-2) = -7\\) ; \\(f(x) = 5\\) donne \\(x = 4\\).", "\\(f(x) = x^2 - 2x - 3\\) : \\(f(-1) = 1 + 2 - 3 = 0\\) et \\(f(3) = 0\\) : deux pré-images de 0.", "Hausse de 30 % puis baisse de 20 % : \\(k(x) = 1{,}3 \\cdot 0{,}8x = 1{,}04x\\)."],
        piege: "Parenthèses autour d'un nombre négatif : \\((-2)^2 = 4\\), mais \\(-2^2 = -4\\). Les pourcentages successifs se multiplient, ils ne s'additionnent pas." } },
    affine: { hint: "f(x) = ax + b : a = (différence des images) ÷ (différence des x) ; b = f(0).",
      lesson: { regle: "Linéaire : \\(f(x) = ax\\) (droite par l'origine). Affine : \\(f(x) = ax + b\\). La pente \\(a\\) dit de combien \\(f(x)\\) varie quand \\(x\\) augmente de 1 ; \\(b = f(0)\\) est l'ordonnée à l'origine. Par deux points : \\(a = \\frac{y_B - y_A}{x_B - x_A}\\), puis \\(b\\) avec un des points.",
        exemple: ["\\(A(1 \\,;\\, 3)\\), \\(B(4 \\,;\\, 9)\\) : \\(a = \\frac{6}{3} = 2\\), \\(2 \\cdot 1 + b = 3\\), \\(b = 1\\) : \\(f(x) = 2x + 1\\).", "\\(g(-1) = 7\\), \\(g(4) = 5\\) : \\(a = -\\frac{2}{5}\\), \\(b = \\frac{33}{5}\\)."],
        piege: "La pente est vertical ÷ horizontal, dans le même ordre en haut et en bas. \\(f(x) = 5\\) est constante, \\(f(x) = -4x\\) linéaire." } },
    fctlec: { hint: "Image : pars de l'axe horizontal. Pré-images, solutions de f(x) = k : pars de l'axe vertical.",
      lesson: { regle: "Lire \\(f(a)\\) : on part de \\(a\\) sur l'axe horizontal, on va jusqu'à la courbe, puis on lit la hauteur. Résoudre graphiquement \\(f(x) = k\\) : on trace \\(y = k\\) et on lit les abscisses des points d'intersection ; \\(f(x) = g(x)\\) : abscisses des points communs des deux courbes.",
        exemple: ["Droite : linéaire si elle passe par l'origine, affine sinon, constante si horizontale ; parabole : quadratique.", "\\(-x + 2 = \\frac{1}{2}x - 2\\) : lu vers \\(2{,}7\\) ; par le calcul \\(x = \\frac{8}{3}\\)."],
        piege: "La solution de \\(f(x) = g(x)\\) est une abscisse, pas la hauteur du point commun." } },
  });
})();

/* ===================== 30.11 : 11. Transformations de 11e (simil : homothéties, similitudes) =====================
   Référentiel cycle 11ES3.01–04 (centre et rapport d'une homothétie ; image par une homothétie ; décrire et identifier une
   similitude ; image par une similitude). Pas d'évaluation de 11e de l'enseignant sur ce chapitre (« si le temps » au plan) :
   étalons = MER 11e (ES81 « Tomber à la renverse », ES83 « Homothétique », ES84–85 signe et taille du rapport, ES86
   antécédent, ES87 centre et rapport, ES95–98, ES99 composition), polycopié de transformations 11e d'un collègue
   (similitude = homothétie suivie d'une isométrie ; quatre homothéties de même centre), contrôle « homothéties et Thalès »
   rangé avec la théorie de Thalès de 11e (centre à l'intersection de (AC) et (BD), signe du rapport, CD ÷ AB).
   Même mécanisme que Fonctions : une entrée VARX par niveau (posée dans src/ch11_fct.js, paquet 11), f.co = [11], f.only ;
   la 1re Collège garde son tirage (simil y est une reprise). Niveaux = difficulté (1 : une technique ; 2 : enchaînement ;
   3 : niveau d'une évaluation), chaque niveau mélange les techniques (TECH). Quelques formes d'agrandissement (k, k², k³)
   de src/ch11_thales.js (SIM11) restent servies, avec leur étiquette (Jour J de Thalès : 11GM3.01).
   Figures construites à partir des valeurs (quadrillage : FIG.plot ; points alignés et configurations : GEO) ; q.hk = données
   de contrôle (centre, rapport, couples point → image, longueurs) lues par tests/questions.html#section=figs_transfo11 :
   chaque image dessinée est l'image exacte, les coordonnées de l'énoncé sont celles de la figure, la réponse n'est jamais dessinée. */
// @chapitre simil — 11. Transformations de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const den = (v) => { for (let d = 1; d <= 400; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-7) return d; return 0; };
  const DEC = [1, 2, 5, 10, 20, 25, 50, 100];
  const dT = (v) => { let [i, f] = String(r6(v)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
  /* rapport : décimal pour les demis et dixièmes (1,5 ; −0,5), fraction sinon (2/3, −3/4), comme les MER */
  const kT = (v) => { const d = den(v); if (DEC.includes(d) || !d) return dT(v); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
  const kS = (v) => { const d = den(v); return DEC.includes(d) || !d ? String(r6(v)).replace(".", ",") : Math.round(v * d) + "/" + d; }; /* en texte simple */
  const fS = (v) => { const d = den(v); return d === 1 ? String(Math.round(v)) : DEC.includes(d) ? String(r6(v)) : Math.round(v * d) + "/" + d; };
  const pK = (v) => (v < 0 ? "(" + kT(v) + ")" : kT(v));
  const XY = (n, p) => M(n + "(" + p.map(dT).join(" \\,;\\, ") + ")");
  const pr = (p) => M("(" + p.map(dT).join(" \\,;\\, ") + ")");
  const H = (O, k) => M("H(" + O + " \\,;\\, " + kT(k) + ")");
  const who = () => pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Maël", "Zoé"]);
  const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
  const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.map(r6) }, sol });
  const img = (O, k, A) => [r6(O[0] + k * (A[0] - O[0])), r6(O[1] + k * (A[1] - O[1]))];
  const isInt = (p) => p.every((v) => Number.isInteger(r6(v)));
  const inBox = (ps, m = 8) => ps.every((p) => Math.abs(p[0]) <= m && Math.abs(p[1]) <= m);
  const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
  const base = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, co: [11] }; for (const f of ["fig", "canon", "shownOk", "hk"]) if (o[f] !== undefined) x[f] = o[f]; return x; };
  const vis = (x) => (x && typeof answerShown === "function" && (answerShown(x) || trivialQ(x, 0)) ? null : x);
  const Qv = (q, v, sol, o = {}) => vis(QvR(q, v, sol, o));
  const QvR = (q, v, sol, o = {}) => { const seen = new Set(), V = DEC.includes(den(r6(v))) ? r6(v) : v;
    return (Object.assign(base(q, { kind: "value", value: V }, sol, Object.assign({ canon: DEC.includes(den(V)) ? undefined : fS(V) }, o)), { traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - V) > 1e-7 && !seen.has(r6(t.v)) && seen.add(r6(t.v))) })); };
  const Qp = (q, vals, sol, o = {}) => { const k = (V) => V.map((v) => r6(v)).join(";"), seen = new Set([k(vals)]);
    return Object.assign(base(q, { kind: "pair", values: vals.map(r6) }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o)), { traps: (o.traps || []).filter((t) => t.spec.values.every(isFinite) && !seen.has(k(t.spec.values)) && seen.add(k(t.spec.values))) }); };
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(QvR(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, hk: o.hk, shownOk: true, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };

  // ---------- figures (construites à partir des valeurs) ----------
  /* quadrillage : pts = [[x, y, nom]] ; voir = points non dessinés à garder dans le cadre (place pour construire) */
  const grille = (pts, o = {}) => { const all = pts.concat(o.voir || []), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const xr = [Math.min(-1, ...xs) - 1, Math.max(1, ...xs) + 1], yr = [Math.min(-1, ...ys) - 1, Math.max(1, ...ys) + 1];
    return FIG.plot([], pts, Object.assign({ numbers: true, xr, yr, step: xr[1] - xr[0] > 13 || yr[1] - yr[0] > 13 ? 2 : 1, maxH: 330 }, o)); };
  /* points alignés sur une droite (abscisses) ; dims = [[xa, xb, texte, étage]] : cotes au-dessus de la droite */
  const ligne = (P, dims) => { const xs = P.map((p) => p[1]), lo = Math.min(...xs), hi = Math.max(...xs), span = hi - lo || 1, h = span * 0.1, g = GEO();
    g.seg([lo - span * 0.08, 0], [hi + span * 0.08, 0]);
    P.forEach(([n, x]) => { g.pt(n, x, 0, false); g.dot([x, 0]); g.text([x, 0], n, 0, 19); });
    dims.forEach(([a, b, s, e]) => { const y = h * e; g.seg([a, y], [b, y]); g.seg([a, y - h * 0.3], [a, y + h * 0.3]); g.seg([b, y - h * 0.3], [b, y + h * 0.3]); g.text([(a + b) / 2, y], s, 0, -5); g.add([a, y + h * 0.9]); });
    g.add([lo, -h * 1.1]);
    return g.svg("points alignés", 300, 150); };

  /* nom d'un point où se croisent des droites (centre O ou I) : dans le plus grand angle libre entre les demi-droites vers arms */
  const nomLibre = (g, P, nm, arms) => g.raw((T) => { const x = T.X(P), y = T.Y(P), a = arms.map((Q) => Math.atan2(T.Y(Q) - y, T.X(Q) - x)).sort((u, v) => u - v);
    let best = 0, th = 0; a.forEach((u, i) => { const v = i + 1 < a.length ? a[i + 1] : a[0] + 2 * Math.PI; if (v - u > best) { best = v - u; th = (u + v) / 2; } });
    return '<circle cx="' + x + '" cy="' + y + '" r="3" class="f-dot"/>' + T.txt(x + Math.cos(th) * 15, y + Math.sin(th) * 15 + 4, nm); });
  // ===================== T1 : rapport d'une homothétie (valeur et signe) =====================
  const KD = [2, 3, 1.5, 2.5, 0.5, -2, -3, -1.5, -0.5, 2 / 3, -3 / 4, 4 / 3, -2 / 3, 3 / 4, -2.5];
  const rapportDist = () => { const k = pk(KD), m = den(k), d = m === 1 ? R.int(2, 7) : m * R.int(1, m === 2 ? 4 : 2), D = r6(Math.abs(k) * d), same = k > 0;
    const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], same ? [[0, d, d + " cm", 1], [0, k * d, dT(D) + " cm", k > 1 ? 2 : 2]] : [[0, d, d + " cm", 1], [k * d, 0, dT(D) + " cm", 1]]);
    /* 11.12 (enseignant, planche 11e) : « trop de texte pour du niveau 1 — tout sur la figure, question simple et directe » */
    return Qv("Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("A'") + " ?", k,
      M("\\frac{OA'}{OA} = \\frac{" + dT(D) + "}{" + d + "} = " + kT(Math.abs(k))) + (same ? " ; " + M("A'") + " est du même côté de " + M("O") + " que " + M("A") + " : rapport positif, " + M("k = " + kT(k)) + "." : " ; " + M("O") + " est entre " + M("A") + " et " + M("A'") + " : rapport négatif, " + M("k = " + kT(k)) + "."),
      { ctx: "rapport-dist", fig, hk: { O: "O", k, pairs: [["A", "A'"]], len: [["O", "A", d], ["O", "A'", D]] },
        guide: [GS("Quotient " + M("OA' \\div OA") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Signe : " + (same ? "même côté, rapport positif" : "côtés opposés, rapport négatif") + ". Rapport " + M("k") + " ?", k, M(kT(k)) + ".")],
        traps: [TR(r6(1 / k), "Le rapport, c'est OA' ÷ OA (image ÷ point de départ), pas l'inverse."), TR(-k, same ? "A' est du même côté de O que A : le rapport est positif." : "O est entre A et A' : le rapport est négatif."), TR(r6(D - d), "C'est une différence de longueurs ; le rapport est un quotient.")] }); };
  const rapportClasse = () => { const k = pk([3, 2.5, 2, 0.5, 1 / 3, 0.4, -0.5, -1 / 3, -0.4, -2, -2.5, -3]), d = 3, c = k > 1 ? 0 : k > 0 ? 1 : k > -1 ? 2 : 3;
    const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], []);
    const why = ["A' est sur la demi-droite [OA), plus loin de O que A.", "A' est sur la demi-droite [OA), entre O et A.", "A' est de l'autre côté de O, plus près de O que A.", "A' est de l'autre côté de O, plus loin de O que A."];
    return choose("Sur la figure (à l'échelle), " + M("A'") + " est l'image de " + M("A") + " par une homothétie de centre " + M("O") + " et de rapport " + M("k") + ". Que peut-on dire de " + M("k") + " ?",
      [[M("k > 1"), c === 0, why[c]], [M("0 < k < 1"), c === 1, why[c]], [M("-1 < k < 0"), c === 2, why[c]], [M("k < -1"), c === 3, why[c]]],
      why[c].replace("A'", M("A'")).replace(/\bO\b/g, M("O")) + " (Ici " + M("k = " + kT(k)) + ".)",
      { ctx: "rapport-classe", fig, hk: { O: "O", k, pairs: [["A", "A'"]] },
        guide: [GS(M("A'") + " est-il du même côté de " + M("O") + " que " + M("A") + " ? (1 = oui, 2 = non)", k > 0 ? 1 : 2, k > 0 ? "Oui : rapport positif." : "Non : rapport négatif."), GS(M("OA'") + " est-il plus grand que " + M("OA") + " ? (1 = oui, 2 = non)", Math.abs(k) > 1 ? 1 : 2, Math.abs(k) > 1 ? "Oui : |k| > 1 (agrandissement)." : "Non : |k| < 1 (réduction).")] }); };
  const rapportGrille = () => { const k = pk([-2, -3, 0.5, -0.5, 1.5, -1.5, 3, 2 / 3, -2 / 3]), m = den(k), O = [R.int(-3, 3), R.int(-3, 2)], v = [m * nz(-2, 2), m * nz(-2, 2)];
    if (m === 1 && (Math.abs(v[0]) > 2 || Math.abs(v[1]) > 2)) return null;
    const A = [O[0] + v[0], O[1] + v[1]], A2 = img(O, k, A); if (!inBox([A, A2], 9) || same(A, A2)) return null;
    return Qv("Sur le quadrillage, " + M("A'") + " est l'image de " + M("A") + " par une homothétie de centre " + M("O") + ". Quel est son rapport ?", k,
      "De " + M("O") + " à " + M("A") + " : " + pr(v) + " ; de " + M("O") + " à " + M("A'") + " : " + pr([A2[0] - O[0], A2[1] - O[1]]) + " = " + M(kT(k)) + " · " + pr(v) + ". " + (k < 0 ? M("A'") + " est de l'autre côté de " + M("O") + " : " : "") + M("k = " + kT(k)) + ".",
      { ctx: "rapport-grille", fig: grille([[O[0], O[1], "O"], [A[0], A[1], "A"], [A2[0], A2[1], "A'"]]), hk: { O, k, pairs: [["A", "A'"]] },
        guide: [GS("Déplacement horizontal de " + M("O") + " à " + M("A") + " ?", v[0], M(dT(v[0])) + "."), GS("Et de " + M("O") + " à " + M("A'") + " ?", A2[0] - O[0], M(dT(A2[0] - O[0])) + "."), GS("Rapport (quotient, avec son signe) ?", k, M(kT(k)) + ".")],
        traps: [TR(-k, k < 0 ? "A' est de l'autre côté de O : rapport négatif." : "A' est du même côté de O que A : rapport positif."), TR(r6(1 / k), "Image ÷ départ : OA' ÷ OA, pas l'inverse.")] }); };
  /* [AB] ∥ [CD] : centre O = (AC) ∩ (BD) (A → C, B → D) ou I = (AD) ∩ (BC) (A → D, B → C) ; contrôle d'homothéties et Thalès */
  const rapportPara = () => { const k = pk([1.5, 2, 2.5, 3, -1.5, -2, -2.5, -3, -0.5]), a = pk(Math.abs(k) % 1 ? [2, 4, 6] : [2, 3, 4, 5]), c = r6(Math.abs(k) * a), viaI = R.rand() < 0.4;
    const A = [0, 0], B = [a, 0], O = [a * pk([0.3, 0.7, 1.1, -0.2]), (k > 0 ? 1 : -1) * a * pk([1, 1.2, 1.4])], C = img(O, k, A), D = img(O, k, B);
    const I = [(D[0] + k * A[0]) / (1 + k), (D[1] + k * A[1]) / (1 + k)];
    const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D);
    g.seg("A", "B", { w: 2.4 }).seg("C", "D", { w: 2.4 }); /* 18.12 (/contenu, robot simil-2) : plus de cotes sur la figure (AB court : « 2 cm » coupé par les pointillés ou posé sur « A », 11 cas sur 300) ; N2 : les longueurs sont dans l'énoncé */
    let q, kk, nm, prs;
    if (!viaI) { g.pt("O", ...O, false); nomLibre(g, O, "O", k > 0 ? [A, B] : [A, B, C, D]); if (k > 0) g.seg("O", "C", { dash: true }).seg("O", "D", { dash: true }); else g.seg("A", "C", { dash: true }).seg("B", "D", { dash: true });
      kk = k; nm = "O"; prs = [["A", "C"], ["B", "D"]];
      q = "Les segments " + M("[AB]") + " et " + M("[CD]") + " sont parallèles, " + M("AB = " + a) + " cm et " + M("CD = " + dT(c)) + " cm. Les droites " + M("(AC)") + " et " + M("(BD)") + " se coupent en " + M("O") + ". Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("C") + " et " + M("B") + " sur " + M("D") + " ?";
    } else { g.pt("I", ...I, false); nomLibre(g, I, "I", k > 0 ? [A, B, C, D] : [D, C]); g.seg("A", "D", { dash: true }).seg("B", "C", { dash: true }); if (k < 0) { g.seg("I", "A", { dash: true }).seg("I", "B", { dash: true }); }
      kk = -k; nm = "I"; prs = [["A", "D"], ["B", "C"]];
      q = "Les segments " + M("[AB]") + " et " + M("[CD]") + " sont parallèles, " + M("AB = " + a) + " cm et " + M("CD = " + dT(c)) + " cm. Les droites " + M("(AD)") + " et " + M("(BC)") + " se coupent en " + M("I") + ". Quel est le rapport de l'homothétie de centre " + M("I") + " qui envoie " + M("A") + " sur " + M("D") + " et " + M("B") + " sur " + M("C") + " ?"; }
    const P2 = prs[0][1];
    return Qv(q, kk, "Les longueurs sont multipliées par " + M("|k| = \\frac{" + dT(c) + "}{" + a + "} = " + kT(Math.abs(k))) + ". " + (kk > 0 ? M(P2) + " est sur la demi-droite " + M("[" + nm + "A)") + " : rapport positif, " : M(P2) + " n'est pas sur la demi-droite " + M("[" + nm + "A)") + " (" + M(nm) + " est entre " + M("A") + " et " + M(P2) + ") : rapport négatif, ") + M("k = " + kT(kk)) + ".",
      { ctx: "rapport-para", fig: g.svg("segments parallèles et centre d'homothétie", 300, 210), hk: { O: nm, k: kk, pairs: prs, len: [["A", "B", a], ["C", "D", c]] },
        guide: [GS("Quotient " + M("\\frac{CD}{AB}") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Signe : " + M(P2) + " est-il sur la demi-droite " + M("[" + nm + "A)") + " ? Rapport ?", kk, M(kT(kk)) + ".")],
        traps: [TR(-kk, kk > 0 ? M(P2) + " est du même côté de " + nm + " que A : rapport positif." : nm + " est entre A et " + P2 + " : rapport négatif."), TR(r6(1 / kk), "Image ÷ départ : CD ÷ AB."), TR(r6(c - a), "Le rapport est un quotient, pas une différence.")] }); };
  /* projection : lampe (projecteur, ombre) = homothétie de rapport positif ; sténopé = rapport négatif (image renversée) */
  const projection = () => { const c = pk(["projecteur", "ombre", "stenope"]);
    let q, v, sol, guide, traps, d, D, h, k;
    if (c === "projecteur") { const [hh, dd, kk] = pk([[3.6, 10, 50], [2.4, 8, 50], [2, 12, 40], [3, 10, 60], [2.4, 15, 30]]); h = hh; d = dd; k = kk; const Hh = r6(h * k); D = d * k; v = D / 100;
      q = "La lampe d'un projecteur éclaire une diapositive de " + M(dT(h)) + " cm de haut, placée à " + M(d) + " cm de la lampe ; son image sur l'écran, parallèle à la diapositive, mesure " + M(dT(Hh / 100)) + " m de haut. À quelle distance de la lampe se trouve l'écran (en m) ?";
      sol = "Homothétie de centre la lampe : rapport " + M("k = \\frac{" + dT(Hh) + "}{" + dT(h) + "} = " + k) + " (hauteurs en cm). Les distances à la lampe sont aussi multipliées par " + M(k) + " : " + M(d + " \\cdot " + k + " = " + D) + " cm " + M("= " + dT(v)) + " m.";
      guide = [GS("Hauteur de l'image en cm ?", Hh, M(dT(Hh)) + " cm."), GS("Rapport " + M("k") + " = image ÷ diapositive ?", k, M(k) + "."), GS("Distance de l'écran (en m) ?", v, M(dT(v)) + " m.")];
      traps = [TR(r6(D), "Convertis les cm en m."), TR(r6(Hh / 100 + d / 100), "Les distances sont multipliées par le rapport, on ne les additionne pas."), TR(r6(d / k), "Distance × k, pas ÷ k.")];
    } else if (c === "ombre") { const [hh, dd, DD] = pk([[25, 1.2, 4.8], [30, 1.5, 4.5], [20, 0.8, 3.2], [40, 1.6, 4], [24, 1.5, 6]]); h = hh; d = dd; D = DD; k = r6(D / d); v = r6(h * k);
      q = "Au théâtre d'ombres, une lampe éclaire une marionnette de " + M(h) + " cm de haut, placée à " + M(dT(d)) + " m de la lampe. Le mur, parallèle à la marionnette, est à " + M(dT(D)) + " m de la lampe. Quelle est la hauteur de l'ombre sur le mur (en cm) ?";
      sol = "Homothétie de centre la lampe, de rapport " + M("k = \\frac{" + dT(D) + "}{" + dT(d) + "} = " + kT(k)) + " : l'ombre mesure " + M(h + " \\cdot " + kT(k) + " = " + dT(v)) + " cm.";
      guide = [GS("Rapport " + M("k") + " = distance du mur ÷ distance de la marionnette ?", k, M(kT(k)) + "."), GS("Hauteur de l'ombre (cm) ?", v, M(dT(v)) + " cm.")];
      traps = [TR(r6(h * (D - d)), "Le rapport est un quotient de distances, pas une différence."), TR(r6(h / k), "L'ombre est plus grande : on multiplie par k."), TR(r6(h + D * 100 - d * 100), "Les longueurs sont multipliées par le rapport.")];
    } else { const [HH, DD, dd] = pk([[6, 30, 20], [12, 40, 15], [9, 45, 25], [8, 20, 10], [15, 50, 20]]); h = HH; D = DD; d = dd; k = -r6(d / (D * 100)); v = r6(HH * 100 * d / (D * 100));
      q = "Dans une chambre noire (sténopé), un arbre de " + M(HH) + " m de haut, à " + M(DD) + " m du petit trou, donne une image renversée sur le fond de la boîte, à " + M(dd) + " cm du trou. Quelle est la hauteur de l'image (en cm) ?";
      sol = "Homothétie de centre le trou, de rapport négatif (l'image est renversée) : " + M("|k| = \\frac{" + dd + "}{" + DD * 100 + "} = " + kT(-k)) + " (distances en cm). Image : " + M(HH * 100 + " \\cdot " + kT(-k) + " = " + dT(v)) + " cm.";
      guide = [GS("Distance de l'arbre au trou en cm ?", DD * 100, M(DD * 100) + " cm."), GS("Hauteur de l'image (cm) ?", v, M(HH * 100 + " \\cdot \\frac{" + dd + "}{" + DD * 100 + "} = " + dT(v)) + " cm.")];
      traps = [TR(-v, "Une hauteur est positive ; c'est le rapport qui est négatif."), TR(r6(HH * dd / DD), "Mets les distances dans la même unité (cm)."), TR(r6(HH * 100 * DD * 100 / dd / 100), "L'image est plus petite : on multiplie par dd ÷ DD.")]; }
    /* schéma construit par une vraie homothétie de centre L : ombre à l'échelle (d, D) ; projecteur (rapport 30 à 60) et sténopé :
       schéma pas à l'échelle (dit dans l'énoncé), rapport du dessin 3,2 et −0,4 */
    const g = GEO();
    if (c === "stenope") { const P = [-4, 1.6], Pp = img([0, 0], -0.4, P); g.pt("L", 0, 0, false).dot([0, 0]).text([0, 0], "trou", 0, -8).pt("P", ...P, false).pt("P'", ...Pp, false).seg([-4, 0], P, { w: 2.4 }).seg([Pp[0], 0], Pp, { w: 2.4 }).seg(P, Pp, { dash: true }).seg([-4.4, 0], [Pp[0] + 0.3, 0]).text(P, "arbre", 0, -8).text(Pp, "image", 0, 16);
      return Qv(q + " (Schéma pas à l'échelle.)", v, sol, { ctx: "projection-stenope", fig: g.svg("chambre noire", 300, 170), hk: { O: "L", k: -0.4, pairs: [["P", "P'"]] }, guide, traps }); }
    const dd = c === "projecteur" ? 1 : d, DD = c === "projecteur" ? 3.2 : D, kk = DD / dd, P = [dd, 0.5 * dd * (c === "projecteur" ? 1 : 0.6)], Pp = img([0, 0], kk, P);
    g.pt("L", 0, 0, false).dot([0, 0]).text([0, 0], "lampe", -24, 4).pt("P", ...P, false).pt("P'", ...Pp, false).add([dd, -P[1]], [DD, -Pp[1]]);
    g.seg([dd, -P[1]], P, { w: 2.4 }).seg([DD, -Pp[1]], Pp, { w: 2.6 }).seg([0, 0], Pp, { dash: true }).seg([0, 0], [DD, -Pp[1]], { dash: true });
    /* noms à droite des segments, à mi-hauteur (entre les rayons, hors des traits) */
    const nom = (x, t) => g.raw((T) => T.txt(T.X([x, 0]) + 5, T.Y([x, 0]) + 4, t, "start"));
    if (c === "ombre") { nom(dd, "marionnette"); nom(DD, "mur"); } else { nom(dd, "diapositive"); nom(DD, "écran"); }
    return Qv(q + (c === "projecteur" ? " (Schéma pas à l'échelle.)" : ""), v, sol, { ctx: "projection-" + c, fig: g.svg("lampe, objet et image", 300, 170), hk: { O: "L", k: kk, pairs: [["P", "P'"]] }, guide, traps }); };

  // ===================== T2 : centre d'une homothétie =====================
  const centreGrille = () => { const k = pk([2, 3, -2, 0.5, -0.5, 1.5, -1.5]), m = den(k), C = [R.int(-3, 3), R.int(-3, 3)];
    const u = [m * nz(-2, 2), m * nz(-2, 2)], w = [m * nz(-2, 2), m * nz(-2, 2)]; if (Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-9) return null;
    const A = [C[0] + u[0], C[1] + u[1]], B = [C[0] + w[0], C[1] + w[1]], A2 = img(C, k, A), B2 = img(C, k, B);
    if (!inBox([A, B, A2, B2], 8) || same(A, B2) || same(B, A2)) return null;
    const mid = [(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2];
    return Qp("Sur le quadrillage, une homothétie envoie " + M("A") + " sur " + M("A'") + " et " + M("B") + " sur " + M("B'") + ". Quelles sont les coordonnées de son centre ? Réponds « x ; y ».", C,
      "Le centre est sur la droite " + M("(AA')") + " et sur la droite " + M("(BB')") + " : on trace les deux droites, elles se coupent en " + pr(C) + ". (Le rapport vaut " + M(kT(k)) + ".)",
      { ctx: "centre-grille", fig: grille([[A[0], A[1], "A"], [B[0], B[1], "B"], [A2[0], A2[1], "A'"], [B2[0], B2[1], "B'"]], { voir: [C], segs: [[A[0], A[1], B[0], B[1]], [A2[0], A2[1], B2[0], B2[1]]] }), hk: { O: C, k, pairs: [["A", "A'"], ["B", "B'"]] },
        guide: [GS("Le centre est-il sur la droite " + M("(AA')") + " ? (1 = oui, 2 = non)", 1, "Oui : un point, son image et le centre sont alignés."), GP("Intersection des droites " + M("(AA')") + " et " + M("(BB')") + " ?", C, pr(C) + ".")],
        traps: [TP(mid, "Le milieu de [AA'] n'est le centre que pour une symétrie centrale (rapport −1)."), TP([0, 0], "Le centre n'est pas forcément l'origine : intersection de (AA') et (BB')."), TP([(B[0] + B2[0]) / 2, (B[1] + B2[1]) / 2], "Pas le milieu : le centre est l'intersection de (AA') et (BB').")] }); };
  const centreCalc = () => { const k = pk([2, 3, -2, -3, 1.5, -0.5, -1.5]), m = den(k), O = [nz(-4, 4), nz(-4, 4)], A = [O[0] + m * nz(-2, 2), O[1] + m * nz(-2, 2)], A2 = img(O, k, A);
    if (!inBox([A, A2], 9) || same(A2, [0, 0])) return null;
    return Qp("Une homothétie de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + XY("A'", A2) + ". Quelles sont les coordonnées de son centre " + M("O") + " ? Réponds « x ; y ».", O,
      "Le centre " + M("O(x \\,;\\, y)") + " vérifie " + M("x_{A'} - x = " + kT(k) + " \\cdot (x_A - x)") + " : " + M(dT(A2[0]) + " - x = " + pK(k) + " \\cdot (" + dT(A[0]) + " - x)") + ", d'où " + M("x = " + O[0]) + " ; de même " + M("y = " + O[1]) + ". Centre " + XY("O", O) + ".",
      { ctx: "centre-calc", fig: grille([[A[0], A[1], "A"], [A2[0], A2[1], "A'"]], { voir: [O] }), hk: { O, k, pairs: [["A", "A'"]] },
        guide: [GS("Abscisse : résous " + M(dT(A2[0]) + " - x = " + pK(k) + " \\cdot (" + dT(A[0]) + " - x)") + ".", O[0], M("x = " + O[0]) + "."), GS("Ordonnée : résous " + M(dT(A2[1]) + " - y = " + pK(k) + " \\cdot (" + dT(A[1]) + " - y)") + ".", O[1], M("y = " + O[1]) + "."), GP("Centre ?", O, pr(O) + ".")],
        traps: [TP([(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2], "Le milieu de [AA'] n'est le centre que pour le rapport −1."), TP([r6(A2[0] - k * A[0]), r6(A2[1] - k * A[1])], "Il reste à diviser par 1 − k = " + kS(r6(1 - k)) + "."), TP([0, 0], "Le centre n'est pas l'origine ici : calcule-le.")] }); };

  // ===================== T3 : image d'un point, d'une figure =====================
  const imageOrigine = () => { const k = pk([2, 3, -2, -3, 0.5, -0.5]), m = den(k), A = [m * nz(-3, 3), m * nz(-3, 3)], A2 = img([0, 0], k, A); if (!inBox([A2], 9) || (m === 2 && !inBox([A], 6))) return null;
    return Qp("L'homothétie de centre " + XY("O", [0, 0]) + " et de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + M("A'") + ". Quelles sont les coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
      "Centre à l'origine : on multiplie les deux coordonnées par " + M(kT(k)) + " : " + XY("A'", A2) + "." + (k < 0 ? " (Rapport négatif : " + M("A'") + " est de l'autre côté de " + M("O") + ".)" : ""),
      { ctx: "image-origine", fig: grille([[0, 0, "O"], [A[0], A[1], "A"]], { voir: [A2] }), hk: { O: [0, 0], k, pairs: [["A", "A'"]] },
        guide: [GS("Abscisse de " + M("A'") + " : " + M(kT(k) + " \\cdot " + pK(A[0])) + " ?", A2[0], M(dT(A2[0])) + "."), GP(M("A'") + " ?", A2, pr(A2) + ".")],
        traps: [TP(A.map((v) => r6(v + k)), "On multiplie les coordonnées par le rapport, on ne l'ajoute pas."), TP(A.map((v) => r6(v / k)), "On multiplie par " + kS(k) + ", on ne divise pas."), TP(A.map((v) => r6(-k * v)), k < 0 ? "Rapport négatif : les signes changent." : "Rapport positif : A' est du même côté de O que A.")] }); };
  const imageCentre = () => { const k = pk([2, 3, -2, -0.5, 1.5, -1.5, 0.5]), m = den(k), C = [nz(-3, 3), nz(-3, 3)], A = [C[0] + m * nz(-2, 2), C[1] + m * nz(-2, 2)], A2 = img(C, k, A);
    if (!inBox([A, A2], 8)) return null;
    const v = [A[0] - C[0], A[1] - C[1]], kv = v.map((x) => r6(k * x));
    return Qp("L'homothétie de centre " + XY("C", C) + " et de rapport " + M(kT(k)) + " envoie " + XY("A", A) + " sur " + M("A'") + ". Quelles sont les coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
      "De " + M("C") + " à " + M("A") + " : " + pr(v) + ". On multiplie ce déplacement par " + M(kT(k)) + " : " + pr(kv) + ", puis on part de " + M("C") + " : " + XY("A'", A2) + ".",
      { ctx: "image-centre", fig: grille([[C[0], C[1], "C"], [A[0], A[1], "A"]], { voir: [A2] }), hk: { O: C, k, pairs: [["A", "A'"]] },
        guide: [GP("Déplacement de " + M("C") + " à " + M("A") + " ?", v, pr(v) + "."), GP("Multiplié par " + M(kT(k)) + " ?", kv, pr(kv) + "."), GP(M("A'") + " (en partant de " + M("C") + ") ?", A2, pr(A2) + ".")],
        traps: [TP(A.map((x) => r6(k * x)), "Le centre n'est pas l'origine : on multiplie le déplacement de C à A, pas les coordonnées de A."), TP(kv, "Il faut partir du centre C : ajoute ses coordonnées."), TP([C[0] - kv[0], C[1] - kv[1]], "Attention au signe du rapport.")] }); };
  const imageAntecedent = () => { const k = pk([2, 3, -2, -3, 1.5, -1.5, -0.5]), m = den(k), O = pk([[0, 0], [nz(-2, 2), nz(-2, 2)]]);
    const A = [O[0] + m * nz(-3, 3), O[1] + m * nz(-3, 3)], A2 = img(O, k, A);
    if (!isInt(A2) || !inBox([A, A2], 8)) return null;
    const v2 = [A2[0] - O[0], A2[1] - O[1]], v = v2.map((x) => r6(x / k));
    return Qp("Par l'homothétie de centre " + XY("O", O) + " et de rapport " + M(kT(k)) + ", le point " + M("A") + " a pour image " + XY("A'", A2) + ". Quelles sont les coordonnées de " + M("A") + " ? Réponds « x ; y ».", A,
      "De " + M("O") + " à " + M("A'") + " : " + pr(v2) + " ; c'est " + M(kT(k)) + " fois le déplacement de " + M("O") + " à " + M("A") + ". On divise par " + M(kT(k)) + " : " + pr(v) + ", puis on part de " + M("O") + " : " + XY("A", A) + ".",
      { ctx: "image-antecedent", fig: grille([[O[0], O[1], "O"], [A2[0], A2[1], "A'"]], { voir: [A] }), hk: { O, k, pairs: [["A", "A'"]] },
        guide: [GP("Déplacement de " + M("O") + " à " + M("A'") + " ?", v2, pr(v2) + "."), GP("Divisé par " + M(kT(k)) + " ?", v, pr(v) + "."), GP(M("A") + " ?", A, pr(A) + ".")],
        traps: [TP(img(O, k, A2), "On cherche le point de départ : on divise par le rapport, on ne multiplie pas."), TP([O[0] - v[0], O[1] - v[1]], "Attention au signe du rapport."), TP(v, "Il faut partir du centre O.")] }); };
  const distanceAA = () => { const k = pk([-2, -1.5, -0.5, -3, 2.5, 3, 0.5, 2 / 3, -2 / 3, 1.5]), m = den(k), d = m === 1 ? R.int(2, 7) : m * R.int(1, 3), D = r6(Math.abs(k) * d), AA = r6(Math.abs(k * d - d));
    const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], [[0, d, d + " cm", k > 1 ? 1 : 2], [d, k * d, "?", k > 1 ? 2 : 1]]);
    return Qv("Une homothétie de centre " + M("O") + " et de rapport " + M(kT(k)) + " envoie " + M("A") + " sur " + M("A'") + ". On sait que " + M("OA = " + d) + " cm. Quelle est la distance " + M("AA'") + " (en cm) ?", AA,
      M("OA' = " + kT(Math.abs(k)) + " \\cdot " + d + " = " + dT(D)) + " cm. " + (k < 0 ? M("O") + " est entre " + M("A") + " et " + M("A'") + " : " + M("AA' = OA + OA' = " + d + " + " + dT(D) + " = " + dT(AA)) : k > 1 ? M("A") + " est entre " + M("O") + " et " + M("A'") + " : " + M("AA' = OA' - OA = " + dT(D) + " - " + d + " = " + dT(AA)) : M("A'") + " est entre " + M("O") + " et " + M("A") + " : " + M("AA' = OA - OA' = " + d + " - " + dT(D) + " = " + dT(AA))) + " cm.",
      { ctx: "distance-AA", fig, hk: { O: "O", k, pairs: [["A", "A'"]], len: [["O", "A", d]] },
        guide: [GS(M("OA'") + " (en cm) ?", D, M(dT(D)) + " cm."), GS("Où est " + M("A'") + " ? Distance " + M("AA'") + " ?", AA, M(dT(AA)) + " cm.")],
        traps: [TR(D, "C'est OA' ; on demande la distance AA'."), TR(k < 0 ? r6(Math.abs(D - d)) : r6(D + d), k < 0 ? "Rapport négatif : O est entre A et A', les distances s'additionnent." : "A et A' sont du même côté de O : on soustrait.")] }); };
  const imageTriangle = () => { const k = pk([-0.5, 1.5, -1.5, -2, 0.5, 2]), m = den(k), O = [R.int(-2, 2), R.int(-2, 2)];
    const T = [0, 1, 2].map(() => [O[0] + m * nz(-2, 2), O[1] + m * nz(-2, 2)]), I = T.map((p) => img(O, k, p));
    const ar = Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2; if (ar < 2 || !inBox(T.concat(I), 8)) return null;
    if (T.some((p, i) => T.some((q, j) => i < j && same(p, q))) || I.some((p) => T.some((q) => same(p, q)))) return null;
    const j = R.int(1, 2), nm = ["A", "B", "C"][j], P2 = I[j], v = [T[j][0] - O[0], T[j][1] - O[1]];
    return Qp("Le triangle " + M("ABC") + " et le point " + M("O") + " sont dessinés sur le quadrillage. On construit l'image " + M("A'B'C'") + " du triangle par l'homothétie " + H("O", k) + ". Quelles sont les coordonnées de " + M(nm + "'") + " ? Réponds « x ; y ».", P2,
      "De " + M("O") + " à " + M(nm) + " : " + pr(v) + " ; multiplié par " + M(kT(k)) + " : " + pr(v.map((x) => r6(k * x))) + " ; depuis " + XY("O", O) + " : " + XY(nm + "'", P2) + ".",
      { ctx: "image-triangle", fig: grille([[O[0], O[1], "O"]].concat(T.map((p, i) => [p[0], p[1], "ABC"[i]])), { polys: [T], voir: I }), hk: { O, k, pairs: [] },
        guide: [GP("Coordonnées de " + M(nm) + " (lis-les) ?", T[j], pr(T[j]) + "."), GP("Déplacement de " + M("O") + " à " + M(nm) + " ?", v, pr(v) + "."), GP(M(nm + "'") + " ?", P2, pr(P2) + ".")],
        traps: [TP(T[j].map((x) => r6(k * x)), "Le centre est O, pas l'origine : on multiplie le déplacement de O à " + nm + "."), TP(img(O, -k, T[j]), "Attention au signe du rapport.")] }); };

  // ===================== T4 : propriétés (longueurs, aires, angles, parallélisme) =====================
  const longueurImage = () => { const k = pk([-2, -3, -1.5, -0.5, -2.5, 2 / 3, -3 / 4, -4 / 3]), m = den(k), L = m === 1 ? R.int(2, 9) : m * R.int(1, m === 2 ? 5 : 3), v = r6(Math.abs(k) * L);
    const [obj, lab] = pk([["le segment " + M("[AB]") + " sur " + M("[A'B']") + ". On sait que " + M("AB = " + L) + " cm", M("A'B'")], ["un cercle de rayon " + M(L) + " cm sur un cercle " + M("\\mathcal{C}'"), "le rayon de " + M("\\mathcal{C}'")], ["un carré de côté " + M(L) + " cm sur un carré " + M("A'B'C'D'"), "le côté de " + M("A'B'C'D'")]]);
    return Qv("Une homothétie de rapport " + M(kT(k)) + " envoie " + obj + ". Combien mesure " + lab + " (en cm) ?", v,
      "Les longueurs sont multipliées par " + M("|k| = " + kT(Math.abs(k))) + " (une longueur est positive) : " + M(kT(Math.abs(k)) + " \\cdot " + L + " = " + dT(v)) + " cm.",
      { ctx: "longueur-image", guide: [GS("Par quoi les longueurs sont-elles multipliées ? " + M("|k|") + " = ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Longueur cherchée ?", v, M(dT(v)) + " cm.")],
        traps: [TR(r6(k * L), "Une longueur n'est jamais négative : on multiplie par |k|."), TR(r6(L / Math.abs(k)), "On multiplie par |k|, on ne divise pas."), TR(r6(k * k * L), "\\(k^2\\), c'est pour les aires.")] }); };
  const PROP = [ /* [énoncé, vrai ?] */
    ["Une homothétie conserve les mesures des angles.", true], ["L'image d'une droite par une homothétie est une droite parallèle.", true],
    ["Une homothétie de rapport " + M("k") + " multiplie les longueurs par " + M("|k|") + ".", true], ["Une homothétie de rapport " + M("-1") + " est une symétrie centrale.", true],
    ["Le centre d'une homothétie est sa propre image.", true], ["Une homothétie de rapport " + M("k") + " multiplie les aires par " + M("k^2") + ".", true],
    ["Une homothétie de rapport " + M("1") + " ne déplace aucun point.", true],
    ["Une homothétie de rapport " + M("2") + " conserve les longueurs.", false, "elle les multiplie par 2 (seul le rapport 1 ou −1 conserve les longueurs)."],
    ["Une homothétie de rapport " + M("-2") + " multiplie les aires par " + M("-4") + ".", false, "les aires sont multipliées par (−2)² = 4 : une aire n'est jamais négative."],
    ["Une homothétie de rapport " + M("3") + " multiplie les aires par " + M("3") + ".", false, "les aires sont multipliées par 3² = 9."],
    ["L'image d'une droite par une homothétie lui est perpendiculaire.", false, "elle lui est parallèle (les directions sont conservées)."],
    ["Une homothétie de rapport " + M("-3") + " multiplie les longueurs par " + M("-3") + ".", false, "une longueur est positive : elle est multipliée par |−3| = 3."],
    ["Une homothétie de rapport " + M("0{,}5") + " double les distances au centre.", false, "elle les divise par 2 (rapport 0,5)."]];
  const proprietes = () => { const faux = R.rand() < 0.6, Tt = sh(PROP.filter((p) => p[1])), Ff = sh(PROP.filter((p) => !p[1]));
    const L = faux ? sh(Tt.slice(0, 3).concat(Ff.slice(0, 1))) : sh(Ff.slice(0, 3).concat(Tt.slice(0, 1))), good = L.find((p) => p[1] !== faux);
    return choose("Une seule de ces affirmations est " + (faux ? "fausse" : "vraie") + ". Laquelle ?", L.map((p) => [p[0], p === good, faux ? "elle est vraie." : "elle est fausse : " + p[2]]),
      faux ? "elle est fausse : " + good[2] : "c'est une propriété des homothéties.", { ctx: "proprietes",
        guide: [GS("Par combien une homothétie de rapport " + M("-2") + " multiplie-t-elle les aires ?", 4, M("(-2)^2 = 4") + " : une aire est toujours positive.")] }); };
  const aireRetour = () => { const [k, A] = pk([[-2, R.int(3, 15)], [-3, R.int(2, 9)], [1.5, 4 * R.int(2, 8)], [-2.5, 4 * R.int(1, 6)], [2 / 3, 9 * R.int(1, 5)], [-0.5, R.int(10, 40)]]), A2 = r6(k * k * A);
    const [fig] = pk([["un triangle", "triangle"], ["un hexagone", "hexagone"], ["une parcelle dessinée sur un plan", "dessin"], ["un logo", "logo"]]);
    return Qv("Par une homothétie de rapport " + M(kT(k)) + ", " + fig + " a pour image une figure d'aire " + M(dT(A2)) + " cm². Quelle est l'aire de la figure de départ (en cm²) ?", A,
      "Les aires sont multipliées par " + M("k^2 = " + kT(k * k)) + ". Pour revenir à la figure de départ, on divise : " + M(dT(A2) + " \\div " + kT(k * k) + " = " + dT(A)) + " cm².",
      { ctx: "aire-retour", guide: [GS(M("k^2") + " = ?", r6(k * k), M("(" + kT(k) + ")^2 = " + kT(k * k)) + "."), GS("Aire de départ (en cm²) ?", A, M(dT(A)) + " cm².")],
        traps: [TR(r6(A2 * k * k), "On cherche la figure de DÉPART : on divise par \\(k^2\\), on ne multiplie pas."), TR(r6(A2 / Math.abs(k)), "Les aires sont multipliées par \\(k^2\\), pas par \\(|k|\\)."), TR(r6(-A), "Une aire est toujours positive.")] }); };

  // ===================== T5 : similitudes (homothétie suivie d'une isométrie, figures semblables) =====================
  const TRI = [[4, 5, 6], [3, 5, 7], [5, 6, 8], [4, 6, 7], [6, 7, 9], [2, 3, 4], [5, 7, 8], [3, 4, 6]];
  const triPts = (a, b, c, o) => { const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x)); return [[o, 0], [o + c, 0], [o + x, y]]; }; /* [AB] = c, [AC] = b, [BC] = a */
  const semblables = () => { const [a, b, c] = pk(TRI), k = pk([1.5, 2]), yes = R.rand() < 0.55, S = [a, b, c].map((x) => r6(x * k));
    if (!yes) { const i = R.int(0, 2); S[i] = r6(S[i] + pk([0.5, 1, -0.5, -1])); if (S[i] >= S.filter((_, j) => j !== i).reduce((s, x) => s + x, 0)) return null; }
    const P1 = triPts(a, b, c, 0), P2 = triPts(S[0], S[1], S[2], c + 1.5 + 0.3 * S[2]), g = GEO(), V = {};
    ["A", "B", "C"].forEach((n, i) => { g.pt(n, ...P1[i]); V[n] = P1[i]; }); ["D", "E", "F"].forEach((n, i) => { g.pt(n, ...P2[i]); V[n] = P2[i]; });
    /* étiquette de côté vers l'extérieur de SON triangle (GEO.side s'oriente sur le centre de toute la figure) */
    const all = P1.concat(P2), C0 = [all.reduce((t, p) => t + p[0], 0) / 6, all.reduce((t, p) => t + p[1], 0) / 6];
    const out = (u, w, lab, T) => { const A = V[u], B = V[w], G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nx = -(B[1] - A[1]), ny = B[0] - A[0];
      g.side(u, w, lab, { inside: ((m[0] - C0[0]) * nx + (m[1] - C0[1]) * ny < 0) !== ((m[0] - G[0]) * nx + (m[1] - G[1]) * ny < 0) }); };
    g.poly(["A", "B", "C"]).poly(["D", "E", "F"]); out("B", "C", dT(a), P1); out("A", "C", dT(b), P1); out("A", "B", dT(c), P1); out("E", "F", dT(S[0]), P2); out("D", "F", dT(S[1]), P2); out("D", "E", dT(S[2]), P2);
    const wrong = r6(S[2] - c);
    const opts = [["oui, " + M("DEF") + " est un agrandissement de rapport " + M(kT(k)), yes, yes ? "" : "les rapports " + M("\\frac{EF}{BC}") + ", " + M("\\frac{DF}{AC}") + ", " + M("\\frac{DE}{AB}") + " ne sont pas tous égaux."], ["oui, " + M("DEF") + " est un agrandissement de rapport " + M(dT(wrong)), false, "le rapport est un quotient de longueurs, pas une différence."], ["non : les côtés ne sont pas proportionnels", !yes, "les trois rapports valent " + kS(k) + " : les côtés sont proportionnels."]];
    if (Math.abs(wrong - k) < 1e-9) return null;
    const rs = [S[0] / a, S[1] / b, S[2] / c].map((x) => dT(Math.round(x * 1000) / 1000));
    return choose("Les triangles " + M("ABC") + " et " + M("DEF") + " ont les côtés indiqués (en cm). Les triangles sont-ils semblables ?", opts,
      "rapports " + M("\\frac{" + dT(S[0]) + "}{" + a + "}") + ", " + M("\\frac{" + dT(S[1]) + "}{" + b + "}") + ", " + M("\\frac{" + dT(S[2]) + "}{" + c + "}") + " : " + rs.join(" ; ") + (yes ? " : égaux, les triangles sont semblables (rapport " + kS(k) + ")." : " : pas tous égaux, les triangles ne sont pas semblables."),
      { ctx: "semblables-oui-non", fig: g.svg("deux triangles", 300, 170), hk: { sides: [["B", "C", a], ["A", "C", b], ["A", "B", c], ["E", "F", S[0]], ["D", "F", S[1]], ["D", "E", S[2]]] },
        guide: [GS("Rapport " + M("\\frac{DE}{AB}") + " (au centième) ?", Math.round(S[2] / c * 100) / 100, M(dT(Math.round(S[2] / c * 100) / 100)) + ".", 0.01), GS("Rapport " + M("\\frac{EF}{BC}") + " (au centième) ?", Math.round(S[0] / a * 100) / 100, M(dT(Math.round(S[0] / a * 100) / 100)) + ".", 0.01)] }); };
  const composee = (n) => () => { const K = [2, 3, -2, -3, 0.5, -0.5, 1.5, -1.5, 4, 1.2, 5, -4, 2.5];
    for (let t = 0; t < 40; t++) { const ks = Array.from({ length: n }, () => pk(K)), p = r6(ks.reduce((s, x) => s * x, 1)), sm = r6(ks.reduce((s, x) => s + x, 0));
      if (Math.abs(p) < 1.5 || Math.abs(p) > 150 || den(p) > 4 || Math.abs(sm - p) < 1e-9 || new Set(ks).size < n) continue;
      const lst = ks.map((x) => M(kT(x))), txt = n === 2 ? "On applique à une figure l'homothétie de centre " + M("O") + " et de rapport " + lst[0] + ", puis l'homothétie de même centre " + M("O") + " et de rapport " + lst[1] + "."
        : "On applique successivement à une figure " + n + " homothéties de même centre " + M("O") + ", de rapports " + lst.slice(0, -1).join(" ; ") + " et " + lst[n - 1] + ".";
      return Qv(txt + " Par quelle seule homothétie de centre " + M("O") + " peut-on les remplacer ? Donne son rapport.", p,
        "Les rapports se multiplient : " + M(ks.map(pK).join(" \\cdot ") + " = " + kT(p)) + ". On peut remplacer " + (n === 2 ? "les deux homothéties" : "les " + n + " homothéties") + " par " + H("O", p) + ".",
        { ctx: n === 2 ? "composee" : "composee-plus", guide: [GS("Les distances au centre sont multipliées par chaque rapport à la suite. Produit " + M(ks.slice(0, 2).map(pK).join(" \\cdot ")) + " ?", r6(ks[0] * ks[1]), M(kT(r6(ks[0] * ks[1]))) + ".")].concat(n > 2 ? [GS("Rapport total (produit de tous) ?", p, M(kT(p)) + ".")] : [GS("Rapport de l'homothétie unique ?", p, M(kT(p)) + ".")]),
          traps: [TR(sm, "Les rapports se multiplient, ils ne s'additionnent pas."), TR(-p, "Attention aux signes : un nombre pair de rapports négatifs donne un rapport positif."), TR(r6(Math.abs(p)), "Le signe compte : il indique de quel côté du centre est l'image.")] }); }
    return null; };
  const simiRapport = () => { const k = pk([-2, 3, -3, 1.5, -1.5, 2.5, -0.5]), iso = pk(["une symétrie axiale", "une rotation de " + M("90°") + " autour d'un point", "une translation", "une symétrie centrale"]), aire = R.rand() < 0.6;
    if (aire) { const A = Math.abs(k) % 1 ? 4 * R.int(2, 9) : R.int(3, 15), v = r6(k * k * A);
      return Qv("Une figure d'aire " + M(A) + " cm² subit l'homothétie " + H("O", k) + ", puis " + iso + " (cette similitude donne une figure semblable). Quelle est l'aire de la figure finale (en cm²) ?", v,
        "Une isométrie conserve les longueurs et les aires ; l'homothétie multiplie les aires par " + M("k^2 = " + kT(k * k)) + " : " + M(A + " \\cdot " + kT(k * k) + " = " + dT(v)) + " cm².",
        { ctx: "simi-rapport", guide: [GS("Après " + iso.replace(/\\\(.*?\\\)/, "90°") + ", l'aire est-elle multipliée par 1 ? (1 = oui, 2 = non)", 1, "Oui : une isométrie conserve les aires."), GS("Aire finale ?", v, M(dT(v)) + " cm².")],
          traps: [TR(r6(Math.abs(k) * A), "Les aires sont multipliées par \\(k^2\\), pas par \\(|k|\\)."), TR(r6(-v), "Une aire est positive : " + M(("(" + kS(k) + ")^2 = " + kS(k * k)).replace(/,/g, "{,}")) + "."), TR(r6(k * k * A * 2), "L'isométrie ne change pas l'aire.")] }); }
    const L = R.int(3, 9) * (Math.abs(k) % 1 ? 2 : 1), v = r6(Math.abs(k) * L);
    return Qv("Un segment de " + M(L) + " cm subit l'homothétie " + H("O", k) + ", puis " + iso + ". Combien mesure le segment final (en cm) ?", v,
      "L'isométrie conserve les longueurs ; l'homothétie les multiplie par " + M("|k| = " + kT(Math.abs(k))) + " : " + M(kT(Math.abs(k)) + " \\cdot " + L + " = " + dT(v)) + " cm.",
      { ctx: "simi-rapport", guide: [GS("Facteur des longueurs de l'homothétie " + M("|k|") + " ?", Math.abs(k), M(kT(Math.abs(k))) + "."), GS("Longueur finale ?", v, M(dT(v)) + " cm.")], traps: [TR(r6(k * L), "Une longueur est positive : × |k|."), TR(r6(k * k * L), "\\(k^2\\), c'est pour les aires.")] }); };
  const simiImage = () => { const k = pk([2, -2, 3, -0.5, 1.5, -1.5, 0.5]), m = den(k), A = [m * nz(-3, 3), m * nz(-3, 3)], A1 = img([0, 0], k, A);
    const I = pk([["la symétrie d'axe " + M("Ox") + " (l'axe horizontal)", (p) => [p[0], -p[1]], "on change le signe de l'ordonnée"], ["la symétrie d'axe " + M("Oy") + " (l'axe vertical)", (p) => [-p[0], p[1]], "on change le signe de l'abscisse"], ["la translation de vecteur " + pr([2, -3]), (p) => [p[0] + 2, p[1] - 3], "on ajoute 2 à l'abscisse et on enlève 3 à l'ordonnée"], ["la translation de vecteur " + pr([-4, 1]), (p) => [p[0] - 4, p[1] + 1], "on enlève 4 à l'abscisse et on ajoute 1 à l'ordonnée"]]);
    const A2 = I[1](A1).map(r6); if (!inBox([A1, A2], 9) || same(A2, A) || same(A2, A1)) return null;
    return Qp("La similitude " + M("s") + " est formée de l'homothétie de centre " + XY("O", [0, 0]) + " et de rapport " + M(kT(k)) + ", suivie de " + I[0] + ". Quelles sont les coordonnées de l'image " + M("A''") + " du point " + XY("A", A) + " par " + M("s") + " ? Réponds « x ; y ».", A2,
      "Homothétie : " + XY("A'", A1) + " (coordonnées multipliées par " + M(kT(k)) + ") ; puis " + I[2] + " : " + XY("A''", A2) + ".",
      { ctx: "simi-image", fig: grille([[0, 0, "O"], [A[0], A[1], "A"]], { voir: [A1, A2] }), hk: { O: [0, 0], k, pairs: [["A", "A'"]] },
        guide: [GP("Image " + M("A'") + " par l'homothétie ?", A1, pr(A1) + "."), GP("Image " + M("A''") + " de " + M("A'") + " par " + I[0].replace(/ \(.*\)$/, "") + " ?", A2, pr(A2) + ".")],
        traps: [TP(A1, "Ça, c'est seulement l'image par l'homothétie ; il reste l'isométrie."), TP(img([0, 0], k, I[1](A)), "L'ordre compte : d'abord l'homothétie, puis l'isométrie."), TP(I[1](A), "N'oublie pas l'homothétie de rapport " + kS(k) + ".")] }); };

  // ===================== niveaux, techniques, compétences =====================
  /* formes d'agrandissement de src/ch11_thales.js (SIM11[niveau][rang]) gardées en 11e avec leur étiquette */
  const old = (lv, i, ctx) => () => { const S = globalThis.SIM11; if (!S || !S[lv] || !S[lv][i]) return null; const q = S[lv][i](); return q && q.ctx === ctx ? q : null; };
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = {};
  const add = (lv, fns) => { L11[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return null; }); };
  globalThis.TRF11 = (lv) => (L11[lv] ? L11[lv]() : null);
  /* 11.12 (/contenu, passage « N1 mâché », règle géométrie de la grille : N1 tout sur la figure, question en une ligne ; N2 données
     dans le texte ; N3 sans figure) : N1 = rapport lu sur la figure, côté d'un triangle semblable (figure cotée), image d'un point
     (rapport entier positif) ; texte sans figure, rapport négatif, propriétés, aires → N2 ; quadrillage donné (image-triangle) → N2 ;
     centre par le calcul, projections, similitude : sans figure au N3. */
  const coteFig = () => { const q = old(1, 0, "cote")(); if (!q || !q.fig) return null; q.q = "Ces deux triangles sont semblables (longueurs en cm). Combien mesure le côté marqué « ? » ?"; return q; };
  const rapportFig = () => { const k = pk([2, 3, 1.5, 2.5]); let a, b, c; do { a = R.int(2, 8); b = R.int(3, 9); c = R.int(3, 9); } while (!(a + b > c + 1 && a + c > b + 1 && b + c > a + 1) || new Set([a, b, c]).size < 3 || !Number.isInteger(r6(a * k)));
    return Qv("Le grand triangle est un agrandissement du petit (longueurs en cm). Quel est le rapport d'agrandissement ?", k, M(dT(r6(a * k)) + " : " + a + " = " + kT(k)) + " : on divise une longueur du grand par la longueur correspondante du petit.",
      { ctx: "rapport-fig", fig: FIG.simTri([a + "", "", ""], [dT(r6(a * k)), "", ""]), guide: [GS("Grand côté ÷ petit côté correspondant : " + M(dT(r6(a * k)) + " : " + a) + " = ?", k, M(kT(k)) + ".")],
        traps: [TR(r6(1 / k), "Pour un agrandissement, le rapport est plus grand que 1 : grand ÷ petit."), TR(r6(a * k - a), "C'est l'augmentation de longueur ; le rapport est un quotient.")] }); };
  const imageDist = () => { const k = pk([2, 3]), d = R.int(2, 5);
    const fig = ligne([["O", 0], ["A", d], ["A'", k * d]], [[0, d, d + " cm", 1], [0, k * d, "?", 2]]);
    return Qv("L'homothétie de centre " + M("O") + " et de rapport " + M(k) + " envoie " + M("A") + " sur " + M("A'") + ". Combien mesure " + M("OA'") + " (en cm) ?", k * d, M("OA' = " + k + " \\cdot OA = " + k + " \\cdot " + d + " = " + k * d) + " cm.",
      { ctx: "image-dist", fig, guide: [GS(M("OA' = k \\cdot OA") + " = ?", k * d, M(k + " \\cdot " + d + " = " + k * d) + " cm.")], traps: [TR(d + k, "Le rapport multiplie la distance au centre : " + M(k + " \\cdot " + d) + "."), TR(k * d - d, "C'est la distance " + M("AA'") + " ; on demande " + M("OA'") + ".")] }); };
  const sansFig = (f) => () => { const q = f(); if (q) { delete q.fig; q.q = String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/, ""); } return q; };
  add(1, [rapportDist, coteFig, rapportFig, imageDist]);
  add(2, [rapportClasse, rapportGrille, rapportPara, centreGrille, imageCentre, imageAntecedent, distanceAA, semblables, composee(2), () => composee(R.rand() < 0.5 ? 3 : 4)(), simiRapport, sansFig(simiImage) /* 12.12 (règle exécutable, tri des cas douteux) */ /* homothétie puis translation, chaque étape dite */, old(2, 3, "erreur"),
    imageOrigine, longueurImage, proprietes, old(1, 1, "rapport"), old(2, 0, "aire"), imageTriangle]);
  add(3, [sansFig(centreCalc), sansFig(projection), aireRetour, old(2, 1, "kdepuisaire") /* 12.12 (règle exécutable, tri des cas douteux) */ /* problème inverse : aires → k² → k */, /* 12.12 (attributs 11e) : composee-plus (un facteur de plus) au N2 */ old(3, 0, "maquette"), old(3, 1, "aire-perimetre")]);
  const T11 = [
    ["Trouver le rapport d'une homothétie (valeur et signe)", ["rapport-dist", "rapport-fig", "rapport-classe", "rapport-grille", "rapport-para", "projection-projecteur", "projection-ombre", "projection-stenope"]],
    ["Trouver le centre d'une homothétie", ["centre-grille", "centre-calc"]],
    ["Construire l'image d'un point ou d'une figure par une homothétie", ["image-dist", "image-origine", "image-centre", "image-antecedent", "distance-AA", "image-triangle"]],
    ["Utiliser les propriétés : longueurs × |k|, aires × k², angles et directions conservés", ["longueur-image", "proprietes", "aire", "kdepuisaire", "erreur", "aire-retour", "maquette", "aire-perimetre"]],
    ["Décrire et utiliser une similitude (figures semblables, homothéties composées, homothétie puis isométrie)", ["cote", "rapport", "semblables-oui-non", "composee", "simi-rapport", "simi-image", "composee-plus"]]];
  const C11L = ["Rapport, image d'un point, propriétés d'une homothétie", "Centre, image avec un centre quelconque, figures semblables, composée", "Centre par le calcul, projections, image par une similitude, problèmes"];
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  if (typeof TECH !== "undefined") getter(TECH, "simil", T11);
  if (typeof COMPS !== "undefined") getter(COMPS, "simil", C11L);
})();
// @chapitre - — libellés et leçons de 11e (CO_X) : au premier écran ; Probabilités (banque RICH.prob11) : au socle (08.12, chapitres à la demande : build.py)
(function () {
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
    simil: { label: "Homothéties et similitudes", hint: "Homothétie de centre O et de rapport k : OA' = |k| · OA, A' du même côté que A si k > 0, de l'autre côté si k < 0. Longueurs × |k|, aires × k².",
      lesson: { regle: "L'homothétie \\(H(O \\,;\\, k)\\) envoie \\(A\\) sur \\(A'\\) : \\(O\\), \\(A\\), \\(A'\\) sont alignés et \\(OA' = |k| \\cdot OA\\) ; si \\(k > 0\\), \\(A'\\) est sur la demi-droite \\([OA)\\), si \\(k < 0\\), de l'autre côté de \\(O\\). Elle conserve les angles et les directions ; les longueurs sont multipliées par \\(|k|\\), les aires par \\(k^2\\). Le centre est à l'intersection des droites \\((AA')\\) et \\((BB')\\). Une similitude est une homothétie suivie d'une isométrie (translation, symétrie, rotation) : elle donne une figure semblable.",
        exemple: ["Centre à l'origine : \\(H(O \\,;\\, -2)\\) envoie \\(A(3 \\,;\\, -1)\\) sur \\(A'(-6 \\,;\\, 2)\\).", "\\(OA = 4\\), \\(OA' = 6\\), \\(O\\) entre \\(A\\) et \\(A'\\) : \\(k = -\\frac{6}{4} = -1{,}5\\).", "Deux homothéties de même centre, de rapports 2 et −3 : une seule homothétie de rapport \\(-6\\)."],
        piege: "Une longueur est multipliée par \\(|k|\\) (jamais négative) ; une aire par \\(k^2\\) (\\((-2)^2 = 4\\)). Le rapport, c'est image ÷ départ." } } });
})();

// ===================== 12. Probabilités de 11e « prêt pour le test » (30.11, /contenu) =====================
/* Notions denombr et proba en 11e. Étalons : évaluation « Probabilités (1) » de 11e de l'enseignant (vrai / faux : dé sans
   mémoire, sommes 2 et 12, roi parmi 52 cartes, menus ; trois pièces : séquences, exactement 2 faces, au moins 1 pile ; 24
   élèves sport / art / aucun ; urne 4 rouges 5 jaunes sans remise ; défauts A et B en % ; tableau à double entrée des
   salariés (effectifs et %) ; nombres de 3 chiffres formés de jetons 1–9 avec remise ; école de langues) et son dossier
   « Probabilités » de 11e (vocabulaire : issue, univers, événement, certain, impossible, contraire ; réunion, intersection,
   p(A ∪ B) = p(A) + p(B) − p(A ∩ B) ; cahiers, chocolats, urnes avec et sans remise, clubs, défauts en %) ; MER 11e NO104–NO121
   (idées reçues, tableau de fréquences, « Mission impossible ? », dé à 12 faces, NO113 jetons 6-7-8, NO114 probabilités qui
   somment à 1, NO116 « 5 avec un dé équilibré ou avec deux ? »). Référentiel cycle 11DO1.01–04 (dénombrer ; expérience aléatoire et
   fréquences ; vocabulaire ; cas favorables ÷ cas possibles).
   Même mécanisme que Fonctions / Transformations : une entrée VARX par niveau (posée dans src/ch11_proba.js, paquet 11),
   f.co = [11], f.only ; les autres classes (Collège, MP, France) gardent leur tirage. Niveaux = difficulté (1 : une technique ;
   2 : enchaînement ; 3 : niveau d'une évaluation), chaque niveau mélange au moins 3 techniques (TECH). Les formes de
   src/ch11_proba.js (PRB_BASE) restent servies avec leur étiquette. Figures construites à partir des valeurs : grille 6 × 6
   des deux dés (en-têtes seuls), diagramme de Venn (noms et effectif total), arbre des tirages (issues seules) ; tableaux à
   double entrée dans l'énoncé (cases à trouver en « … »). Jamais la réponse sur la figure. */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const F = (a, b) => { const g = gcd(a, b) || 1, p = a / g, q = b / g; return q === 1 ? String(p) : "\\frac{" + p + "}{" + q + "}"; };
  const FS = (a, b) => (gcd(a, b) > 1 && b / gcd(a, b) !== b ? "\\frac{" + a + "}{" + b + "} = " + F(a, b) : F(a, b));
  const fT = (a, b) => { const g = gcd(a, b) || 1; return b / g === 1 ? String(a / g) : a / g + "/" + b / g; };
  const dT = (v) => String(r6(v)).replace(".", "{,}");
  const W = ["zéro", "une", "deux", "trois", "quatre", "cinq", "six"];
  const who = () => pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Maël", "Zoé"]);
  const TR = (v, m) => ({ v, m });
  const FA = " (fraction acceptée)";
  const base = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, co: [11] }; for (const f of ["fig", "canon", "shownOk"]) if (o[f] !== undefined) x[f] = o[f]; return x; };
  const vis = (x) => (x && typeof answerShown === "function" && (answerShown(x) || trivialQ(x, 0)) ? null : x);
  const QvR = (q, v, sol, o = {}) => { const seen = new Set();
    return Object.assign(base(q, { kind: "value", value: v }, sol, o), { traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - v) > 1e-7 && !seen.has(r6(t.v)) && seen.add(r6(t.v))) }); };
  const Qv = (q, v, sol, o = {}) => vis(QvR(q, v, sol, o));
  /* probabilité a / b : valeur exacte, forme attendue = fraction irréductible */
  const Qf = (q, a, b, sol, o = {}) => Qv(q, a / b, sol, Object.assign({ canon: fT(a, b) }, o));
  const GF = (ask, a, b, sol) => GS(ask, a / b, sol || M(FS(a, b)) + ".");
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(QvR(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, shownOk: true, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const tab = (head, rows) => '<table class="mtab" style="font-size:.9em;margin:.4em auto">' + "<tr>" + head.map((h) => (String(h).length <= 7 ? "<th style=\"white-space:nowrap;padding:.25em .35em\">" : "<th style=\"padding:.25em .35em\">") + h + "</th>").join("") + "</tr>" + rows.map((r) => "<tr>" + r.map((c, j) => (j === 0 ? "<th style=\"padding:.25em .35em\">" + c + "</th>" : "<td style=\"padding:.25em .35em\">" + (c === "\\ldots" ? "…" : c) + "</td>")).join("") + "</tr>").join("") + "</table>"; /* tableau HTML (le tableau MathJax débordait à 360 px) */

  // ---------- figures (construites à partir des valeurs, jamais la réponse) ----------
  const T = (x, y, s, o = "") => '<text x="' + x + '" y="' + y + '" class="f-txt" text-anchor="middle" font-size="13"' + o + ">" + s + "</text>";
  /* grille des 36 issues de deux dés : en-têtes seuls (dé rouge en ligne, dé bleu en colonne), cases vides */
  const desGrid = (op) => { const c = 28, x0 = 34, y0 = 22; let g = T(x0 + 3.5 * c, 13, "dé bleu") + T(12, y0 + 3.5 * c, "dé rouge", ' transform="rotate(-90 12 ' + (y0 + 3.5 * c) + ')"');
    g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + c * 7 + '" height="' + c + '" class="f-soft"/><rect x="' + x0 + '" y="' + y0 + '" width="' + c + '" height="' + c * 7 + '" class="f-soft"/>';
    for (let i = 0; i <= 7; i++) g += '<line x1="' + (x0 + i * c) + '" y1="' + y0 + '" x2="' + (x0 + i * c) + '" y2="' + (y0 + 7 * c) + '" class="f-line"/><line x1="' + x0 + '" y1="' + (y0 + i * c) + '" x2="' + (x0 + 7 * c) + '" y2="' + (y0 + i * c) + '" class="f-line"/>';
    g += T(x0 + c / 2, y0 + c / 2 + 5, op === "+" ? "+" : "×", ' font-weight="700"');
    for (let i = 1; i <= 6; i++) g += T(x0 + (i + 0.5) * c, y0 + c / 2 + 5, i, ' font-weight="700"') + T(x0 + c / 2, y0 + (i + 0.5) * c + 5, i, ' font-weight="700"');
    return '<svg viewBox="0 0 ' + (x0 + 7 * c + 6) + " " + (y0 + 7 * c + 6) + '" role="img" aria-label="tableau des issues de deux dés" class="fig" style="max-width:240px">' + g + "</svg>"; };
  /* diagramme de Venn : deux ensembles nommés dans l'univers (effectif total), régions vides */
  const venn = (a, b, tot) => '<svg viewBox="0 0 300 172" role="img" aria-label="diagramme de deux ensembles" class="fig" style="max-width:300px">'
    + '<rect x="6" y="6" width="288" height="160" rx="6" class="f-line"/><circle cx="122" cy="104" r="52" class="f-line"/><circle cx="178" cy="104" r="52" class="f-line"/>'
    + '<text x="14" y="25" class="f-txt" font-size="12">' + tot + "</text>" + T(70, 50, a, ' font-weight="700"') + T(230, 50, b, ' font-weight="700"') + "</svg>";
  /* arbre de deux tirages : issues seules (lettres), pas de probabilités */
  const arbre = (L, cap) => { const n = L.length, H = 26 * n * n + 24, step = (H - 24) / (n * n); let g = "";
    const y0 = (H - 18) / 2;
    L.forEach((a, i) => { const yi = 6 + step * (i * n + (n - 1) / 2) + step / 2;
      g += '<line x1="22" y1="' + y0 + '" x2="104" y2="' + yi + '" class="f-line"/>' + '<text x="114" y="' + (yi + 5) + '" class="f-txt" font-size="14" font-weight="700">' + a + "</text>";
      L.forEach((b, j) => { const y = 6 + step * (i * n + j) + step / 2; g += '<line x1="130" y1="' + yi + '" x2="212" y2="' + y + '" class="f-line"/>' + '<text x="220" y="' + (y + 5) + '" class="f-txt" font-size="14" font-weight="700">' + b + "</text>"; }); });
    g += '<circle cx="20" cy="' + y0 + '" r="3.5" class="f-dot"/>' + T(116, H - 4, cap[0], ' font-size="11"') + T(222, H - 4, cap[1], ' font-size="11"');
    return '<svg viewBox="0 0 270 ' + H + '" role="img" aria-label="arbre des tirages" class="fig" style="max-width:270px">' + g + "</svg>"; };

  // ---------- formes de src/ch11_proba.js gardées en 11e (avec leur étiquette) ----------
  const old = (id, lv, i, fig) => () => { const B = globalThis.PRB_BASE; if (!B || !B[id] || !B[id][lv] || !B[id][lv][i]) return null; const q = B[id][lv][i](); if (q && fig) { const f = fig(q); if (f) { q.fig = f[0]; q.q = /\. (Quelle|Combien)/.test(q.q) ? q.q.replace(/\. (Quelle|Combien)/, ". " + f[1] + " $1") : q.q + " " + f[1]; } } return q; };
  const treeOf = (q) => { const m = /boules (rouges)[^.]*? et \\\(\d+\\\) (vertes|bleues)/.exec(q.q); return m ? [arbre(["R", m[2] === "vertes" ? "V" : "B"], ["1er tirage", "2e tirage"]), "L'arbre ci-dessous montre les tirages possibles."] : null; };

  // ===================== denombr =====================
  const seqEx = (n) => Array.from({ length: n }, () => pk(["P", "F"])).join("");
  const sequences = () => { const n = pk([3, 4, 5, 6]), v = 2 ** n, qf = R.rand() < 0.4;
    const q = qf ? "Un questionnaire compte " + M(n) + " questions, et à chacune on répond « vrai » ou « faux ». De combien de façons différentes peut-on remplir tout le questionnaire ?"
      : "On lance " + M(n) + " fois de suite une pièce et on note la séquence obtenue dans l'ordre, par exemple " + seqEx(n) + " (P = pile, F = face). Combien de séquences différentes peut-on obtenir ?";
    return Qv(q, v, "Arbre : " + M("2") + " possibilités à chaque étape, donc " + M(Array(n).fill(2).join(" \\cdot ") + " = 2^" + n + " = " + v) + ".",
      { ctx: qf ? "questionnaire" : "sequences", guide: [GS("Nombre de possibilités à chaque étape ?", 2, M(2) + (qf ? " (vrai ou faux)." : " (pile ou face).")), GS("Nombre de " + (qf ? "façons" : "séquences") + " : " + M("2^" + n) + " = ?", v, M(v) + ".")],
        traps: [TR(2 * n, "Chaque étape MULTIPLIE le nombre de possibilités par 2 : " + M("2^" + n) + ", pas " + M("2 \\cdot " + n) + "."), TR(n * n, "C'est " + M("2^" + n) + " (2 choix, " + n + " fois), pas " + M(n + "^2") + "."), TR(n + 1, qf ? "Ça, c'est le nombre de « nombres de bonnes réponses » possibles (0 à " + n + "), pas le nombre de façons de répondre." : "Ça, c'est le nombre de « nombres de piles » possibles (0 à " + n + "), pas le nombre de séquences.")] }); };
  const COUPLES = (f) => { const L = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (f(a, b)) L.push("(" + a + " ; " + b + ")"); return L; };
  const desCompte = () => { const pr = R.rand() < 0.35, s = pr ? pk([4, 6, 12]) : pk([4, 5, 6, 8, 9, 10]), L = COUPLES(pr ? (a, b) => a * b === s : (a, b) => a + b === s), c = L.length;
    return Qv("On lance un dé équilibré rouge et un dé bleu (" + W[6] + " faces chacun) et on " + (pr ? "multiplie" : "additionne") + " les points ; le tableau ci-dessous a une case par issue. Combien des " + M(36) + " issues donnent " + (pr ? "un produit" : "une somme") + " égal" + (pr ? "" : "e") + " à " + M(s) + " ?", c,
      "Issues (dé rouge ; dé bleu) : " + L.join(", ") + " : " + M(c) + " issues.",
      { ctx: "des-compte", fig: desGrid(pr ? "×" : "+"), guide: [GS("Combien d'issues avec le dé rouge plus petit que le dé bleu ?", L.filter((x) => +x[1] < +x[x.length - 2]).length, L.filter((x) => +x[1] < +x[x.length - 2]).join(", ") + "."), GS("Total (sans oublier les issues inversées et les doubles) ?", c, L.join(", ") + ".")],
        traps: [TR(Math.ceil(c / 2), "(1 ; 3) et (3 ; 1) sont deux issues différentes : le dé rouge et le dé bleu se distinguent."), TR(c + 1, "Recompte case par case dans le tableau.")] }); };
  const PERM = (k, m) => { let v = 1; for (let i = 0; i < m; i++) v *= k - i; return v; };
  const jetonsListe = () => { const [k, m] = pk([[3, 3], [4, 2], [4, 3], [5, 2], [5, 3]]), v = PERM(k, m), ds = sh([1, 2, 3, 4, 5, 7, 8, 9].filter((d) => d !== v)).slice(0, k).sort((a, b) => a - b);
    return Qv("Un sac contient " + W[k] + " jetons portant les chiffres " + ds.slice(0, -1).join(", ") + " et " + ds[k - 1] + ". On tire " + W[m] + " jetons l'un après l'autre, sans les remettre, et on les écrit dans l'ordre du tirage pour former un nombre (par exemple " + sh(ds).slice(0, m).join("") + "). Combien de nombres différents peut-on former ?", v,
      "Sans remise : " + M(Array.from({ length: m }, (_, i) => k - i).join(" \\cdot ") + " = " + v) + " (un jeton tiré ne revient pas).",
      { ctx: "jetons-liste", guide: [GS("Choix pour le premier chiffre ?", k, M(k) + "."), GS("Pour le deuxième (le premier jeton n'est plus dans le sac) ?", k - 1, M(k - 1) + ".")].concat(m === 3 ? [GS("Total " + M(k + " \\cdot " + (k - 1) + " \\cdot " + (k - 2)) + " ?", v, M(v) + ".")] : [GS("Total ?", v, M(v) + ".")]),
        traps: [TR(k ** m, "Sans remise : le nombre de choix diminue à chaque tirage."), TR(k * m, "Tu as multiplié le nombre de jetons par le nombre de tirages : on multiplie entre eux les nombres de choix de chaque tirage.")] }); };
  const seqK = () => { const [n, k] = pk([[3, 1], [3, 2], [4, 1], [4, 2], [4, 3], [5, 1], [5, 2], [5, 3], [5, 4]]), C = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1]][n][k], tot = 2 ** n;
    const pos = k === 1 ? "la face peut être au 1er, au 2e, … ou au " + n + "e lancer" : "on choisit les positions des " + k + " faces";
    return Qv("On lance " + W[n] + " fois une pièce et on note la séquence (P ou F à chaque lancer). Combien des séquences possibles contiennent exactement " + M(k) + " fois face ?", C,
      "Il y a " + M("2^" + n + " = " + tot) + " séquences ; " + pos + " : " + M(C) + " séquences.",
      { ctx: "seq-k", guide: [GS("Nombre de séquences en tout ?", tot, M("2^" + n + " = " + tot) + "."), GS("Combien contiennent exactement " + k + " F (liste-les sur l'arbre) ?", C, M(C) + ".")],
        traps: [TR(tot, "On ne veut que les séquences avec exactement " + k + " F."), TR(1, "La place des F peut changer : FPP, PFP, PPF… sont différentes.")] }); };
  const nombresRemise = () => { const E = pk([["pairs", "le chiffre des unités est pair : 2, 4, 6 ou 8, soit 4 choix", "9 \\cdot 9 \\cdot 4", 324, "unités"], ["compris entre 200 et 300", "le chiffre des centaines est 2, soit 1 choix", "1 \\cdot 9 \\cdot 9", 81, "centaines"], ["divisibles par 5", "le chiffre des unités est 5, soit 1 choix", "9 \\cdot 9 \\cdot 1", 81, "unités"], ["formés uniquement de chiffres impairs", "5 choix (1, 3, 5, 7, 9) à chaque position", "5 \\cdot 5 \\cdot 5", 125, "chaque position"], ["supérieurs à 700", "le chiffre des centaines est 7, 8 ou 9, soit 3 choix", "3 \\cdot 9 \\cdot 9", 243, "centaines"]]);
    return Qv("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons l'un après l'autre, en remettant chaque fois le jeton dans le sac, et on forme un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Combien de nombres " + E[0] + " peut-on former ?", E[3],
      "Avec remise, 9 choix par position, sauf la condition : " + E[1] + ". Total : " + M(E[2] + " = " + E[3]) + ".",
      { ctx: "nombres-remise", guide: [GS("Nombre de choix pour la position imposée (" + E[4] + ") ?", E[3] === 125 ? 5 : E[3] === 324 ? 4 : E[3] === 243 ? 3 : 1, E[1] + "."), GS("Total ?", E[3], M(E[2] + " = " + E[3]) + ".")],
        traps: [TR(729, "Ça, ce sont tous les nombres possibles ; il faut seulement ceux qui sont " + E[0] + "."), TR(E[3] === 324 ? 4 * 8 * 7 : 504, "Avec remise : un chiffre peut revenir, il y a toujours 9 choix (sauf la condition).")] }); };
  const nombresSansRemise = () => { const E = pk([["pairs", "unités : 2, 4, 6 ou 8 (4 choix)", 4, "4 \\cdot 8 \\cdot 7", 224], ["impairs", "unités : 1, 3, 5, 7 ou 9 (5 choix)", 5, "5 \\cdot 8 \\cdot 7", 280], ["divisibles par 5", "unités : 5 (1 choix)", 1, "1 \\cdot 8 \\cdot 7", 56], ["supérieurs à 700", "centaines : 7, 8 ou 9 (3 choix)", 3, "3 \\cdot 8 \\cdot 7", 168]]);
    return Qv("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons l'un après l'autre, SANS les remettre, et on forme un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Combien de nombres " + E[0] + " peut-on former ?", E[4],
      "On commence par la position imposée : " + E[1] + " ; il reste 8 jetons, puis 7 : " + M(E[3] + " = " + E[4]) + ".",
      { ctx: "nombres-sans-remise", guide: [GS("Choix pour la position imposée ?", E[2], E[1] + "."), GS("Choix pour les deux autres positions (" + M("8 \\cdot 7") + ") ?", 56, M(56) + "."), GS("Total ?", E[4], M(E[3] + " = " + E[4]) + ".")],
        traps: [TR(504, "Ça, c'est le nombre de tous les nombres sans répétition ; il faut seulement les " + E[0] + "."), TR(E[2] * 81, "Sans remise : il reste 8 jetons, puis 7.")] }); };
  const menuContrainte = () => { const a = R.int(2, 4), b = R.int(3, 5), c = R.int(3, 4), w = who(), v = a * b * c - a;
    return Qv("La cantine propose " + M(a) + " entrées, " + M(b) + " plats (dont le poisson) et " + M(c) + " desserts (dont la tarte). " + w + " compose un menu (une entrée, un plat, un dessert), mais refuse de prendre le poisson ET la tarte dans le même menu. Combien de menus peut-" + (/^(Léa|Inès|Mia|Lina|Zoé)$/.test(w) ? "elle" : "il") + " composer ?", v,
      "Tous les menus : " + M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " ; menus avec poisson et tarte : " + M(a + " \\cdot 1 \\cdot 1 = " + a) + " (seule l'entrée varie) ; il reste " + M(a * b * c + " - " + a + " = " + v) + ".",
      { ctx: "menu-contrainte", guide: [GS("Nombre de menus sans contrainte ?", a * b * c, M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + "."), GS("Combien de menus contiennent le poisson et la tarte ?", a, M(a) + " (un par entrée)."), GS("Menus possibles ?", v, M(v) + ".")],
        traps: [TR(a * b * c - 1, "Il n'y a pas qu'un seul menu interdit : avec poisson et tarte, on peut prendre n'importe quelle entrée."), TR(a * (b - 1) * (c - 1), "Là, tu as retiré tous les menus avec poisson OU tarte ; seuls ceux avec les deux sont interdits."), TR(a * b * c, "Il faut retirer les menus interdits.")] }); };
  const EVD = (s) => [["une somme d'au moins " + s, (a, b) => a + b >= s], ["un double", (a, b) => a === b], ["au moins un 6", (a, b) => a === 6 || b === 6], ["un produit supérieur à 20", (a, b) => a * b > 20], ["une somme paire", (a, b) => (a + b) % 2 === 0]];
  const desOu = () => { for (let t = 0; t < 20; t++) { const [e1, e2] = sh(EVD(pk([9, 10]))).slice(0, 2), A = COUPLES(e1[1]), B = COUPLES(e2[1]), U = COUPLES((a, b) => e1[1](a, b) || e2[1](a, b)), I = A.length + B.length - U.length;
      if (!I || U.length > 24) continue;
      return Qv("On lance un dé équilibré rouge et un dé bleu. Combien des " + M(36) + " issues donnent " + e1[0] + " OU " + e2[0] + " (ou les deux) ?", U.length,
        e1[0][0].toUpperCase() + e1[0].slice(1) + " : " + M(A.length) + " issues ; " + e2[0] + " : " + M(B.length) + " ; les deux à la fois : " + M(I) + " (comptées deux fois). Total : " + M(A.length + " + " + B.length + " - " + I + " = " + U.length) + ".",
        { ctx: "des-ou", /* 11.12 (grille, N3 : modéliser seul) : pas de tableau donné, l'élève le dresse */ guide: [GS("Combien d'issues donnent " + e1[0] + " ?", A.length, A.join(", ") + "."), GS("Combien donnent " + e2[0] + " ?", B.length, B.join(", ") + "."), GS("Combien donnent les deux à la fois ?", I, M(I) + "."), GS("Total (sans compter deux fois) ?", U.length, M(U.length) + ".")],
          traps: [TR(A.length + B.length, "Les issues qui vérifient les deux conditions sont comptées deux fois : retire-les une fois."), TR(I, "Ça, ce sont les issues qui vérifient les DEUX ; « ou » les compte toutes.")] }); }
    return null; };

  // ===================== proba =====================
  const cartes = () => { const j = R.rand() < 0.45;
    const E = j ? pk([["un roi", 4, "4 rois"], ["un cœur", 9, "9 cœurs"], ["une figure (valet, dame ou roi)", 12, "3 figures dans chacune des 4 couleurs : 12"], ["un as noir", 2, "as de pique et as de trèfle"], ["une carte rouge plus petite que 9", 6, "6, 7 et 8 de cœur et de carreau : 6"]])
      : pk([["un roi", 4, "4 rois"], ["un cœur", 13, "13 cœurs"], ["une figure (valet, dame ou roi)", 12, "3 figures dans chacune des 4 couleurs : 12"], ["un as rouge", 2, "as de cœur et as de carreau"], ["une figure noire", 6, "3 figures de pique et 3 de trèfle : 6"], ["une carte qui n'est pas un pique", 39, "52 − 13 = 39"]]), N = j ? 36 : 52;
    return Qf("On tire une carte au hasard dans un jeu de " + M(N) + " cartes bien mélangé (" + (j ? "jeu de jass : 4 couleurs, cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur 6, 7, 8, 9, 10, valet, dame, roi, as" : "4 couleurs, cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur as, 2 à 10, valet, dame, roi") + "). Quelle est la probabilité de tirer " + E[0] + " ?" + FA, E[1], N,
      "Cas favorables : " + E[2] + " ; cas possibles : " + M(N) + ". " + M("P = " + FS(E[1], N)) + ".",
      { ctx: "cartes", guide: [GS("Nombre de cas favorables ?", E[1], E[2] + "."), GF("Probabilité" + FA + " ?", E[1], N)],
        traps: [TR(1 / N, "Plusieurs cartes conviennent : compte-les toutes."), TR(E[1] / (N - E[1]), "On divise par le nombre TOTAL de cartes."), TR(E[1] / (j ? 52 : 36), "Ce jeu a " + N + " cartes.")] }); };
  const EXPS = () => pk([
    ["On lance un dé équilibré à six faces numérotées de 1 à 6.", 6, [["obtenir 7", 0], ["obtenir 0", 0], ["obtenir un nombre entre 1 et 6", 6], ["obtenir un nombre plus petit que 10", 6], ["obtenir 6", 1], ["obtenir 3", 1], ["obtenir un nombre pair", 3], ["obtenir un nombre supérieur à 4", 2], ["obtenir un multiple de 3", 2]]],
    ["On fait tourner une roue de loterie à dix secteurs égaux numérotés de 1 à 10.", 10, [["obtenir 11", 0], ["obtenir un nombre négatif", 0], ["obtenir un nombre entre 1 et 10", 10], ["obtenir un nombre plus petit que 20", 10], ["obtenir 10", 1], ["obtenir 7", 1], ["obtenir un nombre impair", 5], ["obtenir un multiple de 4", 2], ["obtenir un nombre premier", 4]]],
    ["On tire au hasard une lettre du mot MATHS (une lettre par carton).", 5, [["tirer la lettre E", 0], ["tirer un chiffre", 0], ["tirer une lettre du mot MATHS", 5], ["tirer une lettre de l'alphabet", 5], ["tirer la lettre M", 1], ["tirer une voyelle", 1], ["tirer une consonne", 4], ["tirer une lettre de MATH", 4]]]]);
  const vocab = () => { const [txt, N, L] = EXPS(), kind = pk(["impossible", "certain", "élémentaire"]), has = (n) => (kind === "impossible" ? n === 0 : kind === "certain" ? n === N : n === 1);
    const good = pk(L.filter((x) => has(x[1]))), bad = sh(L.filter((x) => !has(x[1]))).slice(0, 3), why = (x) => (x[1] === 0 ? "aucune issue ne le réalise : il est impossible" : x[1] === N ? "toutes les issues le réalisent : il est certain" : x[1] === 1 ? "une seule issue : événement élémentaire" : x[1] + " issues le réalisent : il n'est ni certain, ni impossible");
    const opts = sh([good].concat(bad)).map((x) => ["« " + x[0] + " »", x === good, "« " + x[0] + " » : " + why(x) + "."]);
    return choose(txt + " Parmi ces événements, lequel est " + (kind === "élémentaire" ? "un événement élémentaire (une seule issue)" : kind) + " ?", opts, "« " + good[0] + " » : " + why(good) + ".",
      { ctx: "vocabulaire", guide: [GS("Combien d'issues (résultats possibles) a l'expérience ?", N, M(N) + ".")] }); };
  const frequence = () => { for (let t = 0; t < 30; t++) { const n = pk([20, 25, 40, 50, 80, 100, 200, 250, 400, 500]), k = R.int(Math.ceil(n * 0.12), Math.floor(n * 0.62)), f = k / n;
      if (String(r6(f)).length > 5 || k * 2 === n) continue;
      const C = pk([["On a lancé une punaise " + n + " fois : elle est retombée " + k + " fois la pointe en l'air.", "« pointe en l'air »"], ["On a lancé un gobelet " + n + " fois : il est retombé " + k + " fois sur le côté.", "« sur le côté »"], ["On a lancé un dé " + n + " fois et noté les résultats : le 6 est sorti " + k + " fois.", "du 6"], ["Sur " + n + " tirages avec remise dans une boîte de jetons, on a obtenu " + k + " jetons rouges.", "« jeton rouge »"]]);
      return Qv(C[0] + " Quelle est la fréquence d'apparition " + (C[1][0] === "«" ? "de " : "") + C[1] + " ? Donne un nombre décimal.", f,
        "Fréquence = effectif ÷ nombre d'essais : " + M(k + " \\div " + n + " = " + dT(f)) + " (soit " + M(dT(f * 100)) + " %).",
        { ctx: "frequence", guide: [GS("Fréquence = effectif ÷ nombre d'essais. " + M(k + " \\div " + n) + " = ?", f, M(dT(f)) + ".")],
          traps: [TR(k / (n - k), "On divise par le nombre TOTAL d'essais (" + n + ")."), TR(n / k, "Effectif ÷ total, pas l'inverse."), TR((n - k) / n, "Ça, c'est la fréquence de l'autre résultat.")] }); }
    return null; };
  const VF_V = [["Avec deux dés équilibrés, on a autant de chances d'obtenir une somme de 2 qu'une somme de 12.", "une seule issue chacune : (1 ; 1) et (6 ; 6)."], ["Dans un jeu de 52 cartes, la probabilité de tirer au hasard un roi est 1/13.", "4 rois sur 52 cartes : 4/52 = 1/13."], ["Avec 3 entrées, 5 plats et 4 desserts, on peut composer 60 menus différents.", "3 · 5 · 4 = 60."], ["Si la probabilité de gagner vaut 0,3, celle de ne pas gagner vaut 0,7.", "événement contraire : 1 − 0,3 = 0,7."], ["Une probabilité est toujours comprise entre 0 et 1.", "cas favorables ≤ cas possibles."]];
  const VF_F = [["Je viens d'obtenir 6 avec un dé équilibré : au lancer suivant, j'ai plus de chances d'obtenir 5 que 6.", "un dé n'a pas de mémoire : 1/6 pour chaque face, à chaque lancer."], ["Une pièce est tombée 5 fois de suite sur pile : au prochain lancer, face est plus probable.", "chaque lancer est indépendant : 1/2."], ["Avec deux dés, la somme 7 a la même chance que la somme 12.", "6 issues donnent 7, une seule donne 12."], ["Une probabilité peut valoir 1,2.", "une probabilité ne dépasse jamais 1."], ["Avec 3 entrées et 4 plats, on peut composer 7 menus.", "chaque entrée se combine avec chaque plat : 3 · 4 = 12."], ["On tire une boule dans une urne de 3 rouges et 1 bleue : rouge et bleue ont la même chance, une sur deux.", "3 chances sur 4 pour rouge, 1 sur 4 pour bleue."]];
  const vraiFaux = () => { const vrai = R.rand() < 0.6, good = pk(vrai ? VF_V : VF_F), bad = sh(vrai ? VF_F : VF_V).slice(0, 3);
    const opts = sh([good].concat(bad)).map((x) => ["« " + x[0] + " »", x === good, (vrai ? "faux : " : "vrai : ") + x[1]]);
    return choose("Laquelle de ces affirmations est " + (vrai ? "VRAIE" : "FAUSSE") + " ?", opts, (vrai ? "vrai : " : "faux : ") + good[1], { ctx: "vrai-faux" }); };
  const sommeUn = () => { for (let t = 0; t < 30; t++) { const L = pk([10, 12, 20, 8]), x = R.int(1, L - 2), y = R.int(1, L - x - 1), z = L - x - y; if (gcd(x, L) === 1 && gcd(y, L) === 1) continue;
      if (z < 1 || x === y || z === x || z === y) continue;
      const C = pk([["Un sac contient des jetons marqués E, U ou N. On en tire un au hasard.", "tirer un U", "tirer un N", "tirer un E"], ["Une boîte contient des billes rouges, bleues et vertes. On en tire une au hasard.", "tirer une bille rouge", "tirer une bille bleue", "tirer une bille verte"], ["Une roue de loterie a des secteurs jaunes, rouges et verts. On la fait tourner.", "tomber sur le jaune", "tomber sur le rouge", "tomber sur le vert"]]);
      return Qf(C[0] + " La probabilité de " + C[1] + " est " + M(F(x, L)) + " et celle de " + C[2] + " est " + M(F(y, L)) + ". Quelle est la probabilité de " + C[3] + " ?" + FA, z, L,
        "Les trois probabilités ont pour somme 1 : " + M("1 - " + F(x, L) + " - " + F(y, L) + " = \\frac{" + L + " - " + x + " - " + y + "}{" + L + "} = " + FS(z, L)) + ".",
        { ctx: "somme-un", guide: [GF("Probabilité de ne pas " + C[1].replace(/^(tirer|tomber)/, "$1") + " (contraire)" + FA + " ?", L - x, L), GF("Probabilité de " + C[3] + FA + " ?", z, L)],
          traps: [TR((L - x) / L, "Il faut enlever les DEUX probabilités données à 1."), TR((x + y) / L, "Ça, c'est la probabilité d'avoir l'un des deux autres ; on veut le reste."), TR(1 / 3, "Les trois résultats n'ont pas la même chance.")] }); }
    return null; };
  /* tableau à double entrée (effectifs) */
  const TCTX = () => pk([["Filles", "Garçons", "repas à l'école", "repas à la maison", "élèves d'une école", "une fille", "un garçon", "qui mange à l'école à midi", "qui rentre manger à la maison"] /* 07.12 nuit (testeur 11e, n° 7) : pas de « demi-pension » ni de « collège » (régime et école du système français) */, ["Filles", "Garçons", "sport", "pas de sport", "élèves de 11e", "une fille", "un garçon", "qui fait du sport", "qui ne fait pas de sport"], ["Adultes", "Enfants", "abonnés", "non abonnés", "visiteurs d'un musée", "un adulte", "un enfant", "avec abonnement", "sans abonnement"]]);
  const tableData = () => { const a = 5 * R.int(4, 16), b = 5 * R.int(4, 16), c = 5 * R.int(4, 16), d = 5 * R.int(4, 16); return { a, b, c, d, r1: a + b, r2: c + d, c1: a + c, c2: b + d, N: a + b + c + d }; };
  const tabFull = (C, T) => tab(["", C[2], C[3], "Total"], [[C[0], T.a, T.b, T.r1], [C[1], T.c, T.d, T.r2], ["Total", T.c1, T.c2, T.N]]);
  const tableauEt = () => { const C = TCTX(), T = tableData(), k = pk(["a", "b", "c", "d"]), lab = { a: [C[5], C[7]], b: [C[5], C[8]], c: [C[6], C[7]], d: [C[6], C[8]] }[k];
    return Qf("Le tableau donne la répartition des " + C[4] + " :" + tabFull(C, T) + "On choisit une personne au hasard. Quelle est la probabilité que ce soit " + lab[0] + " " + lab[1] + " (les deux à la fois) ?" + FA, T[k], T.N,
      "Cas favorables : la case « " + lab[0] + ", " + lab[1] + " » : " + M(T[k]) + " ; cas possibles : " + M(T.N) + ". " + M("P = " + FS(T[k], T.N)) + ".",
      { ctx: "tableau-et", guide: [GS("Nombre de personnes qui sont à la fois " + lab[0] + " et " + lab[1] + " ?", T[k], M(T[k]) + " (case du tableau)."), GF("Probabilité" + FA + " ?", T[k], T.N)],
        traps: [TR(T[k] / (k < "c" ? T.r1 : T.r2), "On choisit parmi TOUTES les personnes (" + T.N + "), pas seulement une ligne."), TR((k < "c" ? T.r1 : T.r2) / T.N, "« ET » : il faut les deux conditions à la fois, c'est une seule case.")] }); };
  const tableauOu = () => { const C = TCTX(), T = tableData(), [ri, ci] = [pk([0, 1]), pk([0, 1])], R1 = ri ? T.r2 : T.r1, C1 = ci ? T.c2 : T.c1, I = [[T.a, T.b], [T.c, T.d]][ri][ci], U = R1 + C1 - I;
    const l1 = C[5 + ri], l2 = C[7 + ci];
    return Qf("Le tableau donne la répartition des " + C[4] + " :" + tabFull(C, T) + "On choisit une personne au hasard. Quelle est la probabilité que ce soit " + l1 + " OU une personne " + l2 + " (ou les deux) ?" + FA, U, T.N,
      M(R1 + " + " + C1 + " - " + I + " = " + U) + " personnes (la case commune est comptée une seule fois) ; " + M("P = " + FS(U, T.N)) + ". Avec la formule : " + M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)") + ".",
      { ctx: "tableau-ou", guide: [GS("Total de la ligne « " + C[ri] + " » ?", R1, M(R1) + "."), GS("Total de la colonne « " + C[2 + ci] + " » ?", C1, M(C1) + "."), GS("Personnes comptées deux fois (case commune) ?", I, M(I) + "."), GF("Probabilité" + FA + " ?", U, T.N)],
        traps: [TR((R1 + C1) / T.N, "La case commune est comptée deux fois : retire-la une fois."), TR(I / T.N, "Ça, c'est « ET » (les deux à la fois) ; « OU » en compte plus.")] }); };
  const VCTX = () => pk([["élèves", "pratiquent une activité sportive", "une activité artistique", "Sport", "Art", "ne pratiquent ni l'une ni l'autre", "pratique les deux activités", "pratique seulement une activité artistique", "pratique une seule des deux activités"], ["membres d'un club de jeunes", "sont inscrits aux échecs", "à la lecture", "Échecs", "Lecture", "ne sont inscrits à aucun des deux", "soit inscrite aux deux", "soit inscrite seulement à la lecture", "soit inscrite à un seul des deux"], ["élèves", "apprennent l'anglais", "l'italien", "Anglais", "Italien", "n'apprennent aucune des deux langues", "apprenne les deux langues", "apprenne seulement l'italien", "apprenne une seule des deux langues"]]);
  const vennData = () => { for (let t = 0; t < 40; t++) { const N = pk([20, 24, 25, 28, 30, 32]), c = R.int(2, 6), u = N - c, i = R.int(2, 7), a = R.int(i + 2, u - 2), b = u + i - a; if (b < i + 2 || a === b || b > u - 2 || a === N - c) continue; return { N, c, u, i, a, b }; } return null; };
  const vennQ = (V, C) => "Sur " + M(V.N) + " " + C[0] + ", " + M(V.a) + " " + C[1] + ", " + M(V.b) + " " + C[2] + " et " + M(V.c) + " " + C[5] + ". On choisit une personne au hasard.";
  const venn2 = () => { const V = vennData(), C = VCTX(); if (!V) return null;
    return Qf(vennQ(V, C) + " Quelle est la probabilité qu'elle " + C[6] + " ?" + FA, V.i, V.N,
      "Au moins une des deux : " + M(V.N + " - " + V.c + " = " + V.u) + " ; " + M(V.a + " + " + V.b + " = " + (V.a + V.b)) + " compte deux fois ceux qui font les deux : " + M((V.a + V.b) + " - " + V.u + " = " + V.i) + ". " + M("P = " + FS(V.i, V.N)) + ".",
      { ctx: "venn", fig: venn(C[3], C[4], "Univers : " + V.N + " " + C[0]), guide: [GS("Combien en font au moins une des deux ?", V.u, M(V.N + " - " + V.c + " = " + V.u) + "."), GS("Combien font les deux (" + M(V.a + " + " + V.b + " - " + V.u) + ") ?", V.i, M(V.i) + "."), GF("Probabilité" + FA + " ?", V.i, V.N)],
        traps: [TR(V.u / V.N, "Ça, c'est « au moins une des deux » ; on veut les deux à la fois."), TR(V.i / V.u, "On choisit parmi tous les " + C[0] + " (" + V.N + ")."), V.a + V.b > V.N ? TR((V.a + V.b - V.N) / V.N, "N'oublie pas ceux qui ne font ni l'une ni l'autre (" + V.c + ").") : null] }); };
  const vennSeul = () => { const V = vennData(), C = VCTX(); if (!V) return null; const un = R.rand() < 0.5, f = un ? V.u - V.i : V.b - V.i;
    return Qf(vennQ(V, C) + " Quelle est la probabilité qu'elle " + (un ? C[8] : C[7]) + " ?" + FA, f, V.N,
      "Les deux : " + M(V.a + " + " + V.b + " - " + V.u + " = " + V.i) + " (avec " + M(V.u + " = " + V.N + " - " + V.c) + "). " + (un ? "Une seule : " + M(V.u + " - " + V.i + " = " + f) : "Seulement « " + C[4] + " » : " + M(V.b + " - " + V.i + " = " + f)) + ". " + M("P = " + FS(f, V.N)) + ".",
      { ctx: "venn-seul", /* 11.12 (grille, N3) : pas de diagramme donné */ guide: [GS("Combien en font au moins une ?", V.u, M(V.u) + "."), GS("Combien font les deux ?", V.i, M(V.i) + "."), GS(un ? "Combien en font une seule ?" : "Combien seulement « " + C[4] + " » ?", f, M(f) + "."), GF("Probabilité" + FA + " ?", f, V.N)],
        traps: [TR((un ? V.u : V.b) / V.N, "Il faut retirer ceux qui font les deux."), TR(V.i / V.N, "Ça, ce sont ceux qui font les deux.")] }); };
  const defauts = () => { for (let t = 0; t < 30; t++) { const C = pk([["Dans un atelier, parmi les pièces produites, ", "ont le défaut A", "ont le défaut B", "n'ont aucun défaut", "On choisit une pièce au hasard. Quelle est la probabilité qu'elle ait les deux défauts ? Réponds en %.", "pièces"], ["Dans une fabrique de lentilles, ", "ont un défaut de courbure", "ont un défaut de perméabilité", "n'ont aucun des deux défauts", "On prélève une lentille au hasard. Quelle est la probabilité qu'elle ait les deux défauts ? Réponds en %.", "lentilles"], ["Dans un magasin de vêtements, parmi les clients, ", "achètent un vêtement pour femme", "achètent un vêtement pour homme", "ressortent sans rien acheter", "On choisit un client au hasard. Quelle est la probabilité qu'il achète pour femme ET pour homme ? Réponds en %.", "clients"]]);
      const big = C[5] === "clients", pa = big ? R.int(25, 45) : R.int(3, 9), pb = big ? R.int(20, 40) : R.int(3, 9), i = big ? R.int(5, 15) : R.int(1, Math.min(pa, pb) - 1), no = 100 - (pa + pb - i);
      if (pa === pb || i >= Math.min(pa, pb) || i < 1 || [pa, pb, no].includes(i)) continue;
      return Qv(C[0] + M(pa) + " % " + C[1] + ", " + M(pb) + " % " + C[2] + " et " + M(no) + " % " + C[3] + ". " + C[4], i,
        "Au moins un des deux : " + M("100 - " + no + " = " + (pa + pb - i)) + " %. " + M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)") + ", donc " + M("P(A \\cap B) = " + pa + " + " + pb + " - " + (pa + pb - i) + " = " + i) + " %.",
        { ctx: "defauts", guide: [GS("Probabilité (en %) d'avoir au moins un des deux (contraire de « aucun ») ?", pa + pb - i, M("100 - " + no + " = " + (pa + pb - i)) + " %."), GS("Les deux (en %) : " + M(pa + " + " + pb + " - " + (pa + pb - i)) + " ?", i, M(i) + " %.")],
          traps: [TR(pa + pb, "Ça, c'est la somme ; elle compte deux fois ceux qui ont les deux."), TR(100 - no, "Ça, c'est « au moins un des deux » (A ∪ B) ; on veut A ∩ B."), TR(pa * pb / 100, "On ne multiplie pas : utilise P(A ∪ B) = P(A) + P(B) − P(A ∩ B).")] }); }
    return null; };
  const sansRemise2e = () => { const r = R.int(3, 6), j = pk([3, 4, 5, 6].filter((x) => x !== r)), n = r + j, first = pk(["jaune", "rouge"]), fav = first === "jaune" ? r : r - 1;
    if (r === j) return null;
    return Qf("Une urne contient " + M(r) + " boules rouges et " + M(j) + " boules jaunes. On tire au hasard successivement deux boules, sans remettre la première dans l'urne (arbre ci-dessous). La première boule tirée est " + first + ". Quelle est la probabilité que la deuxième soit rouge ?" + FA, fav, n - 1,
      "Après une boule " + first + ", il reste " + M(n - 1) + " boules dont " + M(fav) + " rouges : " + M("P = " + FS(fav, n - 1)) + ".",
      { ctx: "sans-remise-2e", fig: arbre(["R", "J"], ["1er tirage", "2e tirage"]), guide: [GS("Combien de boules reste-t-il dans l'urne ?", n - 1, M(n - 1) + "."), GS("Combien de rouges parmi elles ?", fav, M(fav) + "."), GF("Probabilité" + FA + " ?", fav, n - 1)],
        traps: [TR(r / n, "Tu as gardé le même nombre de boules : sans remise, il y en a une de moins au 2e tirage."), TR(first === "jaune" ? (r - 1) / (n - 1) : r / (n - 1), first === "jaune" ? "La première boule était jaune : toutes les rouges sont encore là." : "La première boule était rouge : il reste une rouge de moins."), TR((first === "jaune" ? j : r) / n * fav / (n - 1), "On sait déjà que la première est " + first + " : on ne multiplie pas par sa probabilité.")] }); };
  const freqAttendue = () => { const E = pk([["un 6", 1, 6], ["un multiple de 3", 2, 6], ["un nombre premier (2, 3 ou 5)", 3, 6], ["un nombre supérieur à 4", 2, 6]]), n = pk([300, 600, 900, 1200, 1500]), v = n * E[1] / E[2];
    return Qv("On lance " + M(N3(n)) + " fois un dé équilibré à six faces. Environ combien de fois peut-on s'attendre à obtenir " + E[0] + " ?", v,
      "Probabilité " + M(FS(E[1], E[2])) + " : sur un grand nombre de lancers, la fréquence est proche de la probabilité, environ " + M(N3(n) + " \\cdot " + F(E[1], E[2]) + " = " + N3(v)) + " fois.",
      { ctx: "frequence-attendue", guide: [GF("Probabilité d'obtenir " + E[0] + FA + " ?", E[1], E[2]), GS("Nombre de fois attendu (" + M(N3(n) + " \\cdot " + F(E[1], E[2])) + ") ?", v, M(N3(v)) + ".")],
        traps: [TR(n / 6, "Plusieurs faces conviennent : la probabilité est " + E[1] + "/6."), TR(E[1], "Multiplie la probabilité par le nombre de lancers.")] }); };
  const N3 = (v) => (Math.abs(v) >= 1000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : String(v));
  const estimer = () => { const S = pk([20, 40]), q = pk([0.25, 0.3, 0.4, 0.6, 0.7, 0.75, 0.8]), T = pk([100, 200, 400]), k = Math.round(q * T), v = Math.round(q * S), w = who();
    return Qv(w + " a mis " + M(S) + " cartes, rouges ou noires, dans un chapeau, sans dire combien de chaque. On tire au hasard une carte, on note sa couleur et on la remet, " + M(T) + " fois de suite : on obtient " + M(k) + " cartes rouges. Combien de cartes rouges y a-t-il probablement dans le chapeau ?", v,
      "Fréquence des rouges : " + M(k + " \\div " + T + " = " + dT(q)) + " ; c'est une estimation de la probabilité " + M("\\frac{\\text{rouges}}{" + S + "}") + ", donc environ " + M(dT(q) + " \\cdot " + S + " = " + v) + " cartes rouges.",
      { ctx: "estimer-composition", guide: [GS("Fréquence des cartes rouges (nombre décimal) ?", q, M(dT(q)) + "."), GS("Nombre probable de cartes rouges (" + M(dT(q) + " \\cdot " + S) + ") ?", v, M(v) + ".")],
        traps: [TR(S - v, "Ça, ce sont les noires."), TR(k, "C'est le nombre de tirages rouges, pas de cartes dans le chapeau."), TR(S / 2, "Les tirages montrent que les deux couleurs n'ont pas la même chance.")] }); };
  /* tableau à compléter (effectifs et pourcentages) : évaluation de 11e, question 6 */
  const tableauPct = () => { for (let t = 0; t < 80; t++) { const N = pk([200, 300, 400, 500]), pJ = pk([6, 8, 10, 12]), pM = pk([50, 55, 60, 62, 64]), J = N * pJ / 100, Mm = N * pM / 100, S = N - J - Mm, F0 = N * pk([0.55, 0.6, 0.7, 0.75]), fJ = pk([4, 5, 8, 10]), fM = pk([50, 56, 60, 64]), FJ = F0 * fJ / 100, FM = F0 * fM / 100, FS0 = F0 - FJ - FM;
      if (![J, Mm, F0, FJ, FM].every(Number.isInteger) || FS0 <= 0 || FS0 >= S || FJ >= J || FM >= Mm) continue;
      const k = pk(["SF", "MuF", "HsS"]), HS = S - FS0, MuF = Mm + F0 - FM;
      const ask = { SF: ["d'une femme de 50 ans ou plus", FS0, N], MuF: ["d'une personne de 25 à 49 ans OU d'une femme", MuF, N], HsS: ["d'un homme, sachant que c'est une personne de 50 ans ou plus", HS, S] }[k];
      const q = "Une entreprise compte " + M(N) + " salariés : " + M(J) + " ont de 15 à 24 ans, " + M(pM) + " % ont de 25 à 49 ans, et les autres 50 ans ou plus. " + M(F0) + " salariés sont des femmes ; " + M(fJ) + " % des femmes ont de 15 à 24 ans et " + M(fM) + " % des femmes ont de 25 à 49 ans."
        + tab(["âge", "15–24", "25–49", "50 +", "Total"], [["Femmes", "\\ldots", "\\ldots", "\\ldots", F0], ["Hommes", "\\ldots", "\\ldots", "\\ldots", "\\ldots"], ["Total", J, "\\ldots", "\\ldots", N]])
        + "<br>" + (k === "HsS" ? "On choisit la fiche d'un salarié de 50 ans ou plus. Quelle est la probabilité que ce soit celle d'un homme ?" : "On choisit la fiche d'un salarié au hasard. Quelle est la probabilité que ce soit celle " + ask[0] + " ?") + FA;
      const g = { SF: [GS("Femmes de 15–24 ans (" + fJ + " % de " + F0 + ") ?", FJ, M(FJ) + "."), GS("Femmes de 25–49 ans (" + fM + " % de " + F0 + ") ?", FM, M(FM) + "."), GS("Femmes de 50 ans ou plus ?", FS0, M(F0 + " - " + FJ + " - " + FM + " = " + FS0) + ".")],
        MuF: [GS("Salariés de 25–49 ans (" + pM + " % de " + N + ") ?", Mm, M(Mm) + "."), GS("Femmes de 25–49 ans (" + fM + " % de " + F0 + ") ?", FM, M(FM) + "."), GS("25–49 ans ou femme (sans compter deux fois) ?", MuF, M(Mm + " + " + F0 + " - " + FM + " = " + MuF) + ".")],
        HsS: [GS("Salariés de 50 ans ou plus ?", S, M(N + " - " + J + " - " + Mm + " = " + S) + "."), GS("Femmes de 50 ans ou plus ?", FS0, M(F0 + " - " + FJ + " - " + FM + " = " + FS0) + "."), GS("Hommes de 50 ans ou plus ?", HS, M(S + " - " + FS0 + " = " + HS) + ".")] }[k];
      return Qf(q, ask[1], ask[2], "Tableau : femmes " + FJ + " ; " + FM + " ; " + FS0 + " — hommes " + (J - FJ) + " ; " + (Mm - FM) + " ; " + HS + " — totaux " + J + " ; " + Mm + " ; " + S + ". " + M("P = " + FS(ask[1], ask[2])) + (k === "HsS" ? " (on choisit seulement parmi les " + S + " salariés de 50 ans ou plus)." : "."),
        { ctx: "tableau-pct", guide: g.concat([GF("Probabilité" + FA + " ?", ask[1], ask[2])]),
          traps: k === "HsS" ? [TR(HS / N, "On sait que la fiche est celle d'un salarié de 50 ans ou plus : on divise par " + S + "."), TR(FS0 / S, "Ça, ce sont les femmes.")] : k === "MuF" ? [TR((Mm + F0) / N, "Les femmes de 25 à 49 ans sont comptées deux fois."), TR(FM / N, "« OU » : toutes les personnes de 25–49 ans et toutes les femmes.")] : [TR(FS0 / F0, "On choisit parmi TOUS les salariés (" + N + ")."), TR(S / N, "Il faut aussi que ce soit une femme.")] }); }
    return null; };
  const nombresProba = () => { const E = pk([["soit pair et compris entre 200 et 300", 36, "centaines : 2 (1 choix), dizaines : 9, unités : 2, 4, 6, 8 (4 choix) : " + M("1 \\cdot 9 \\cdot 4 = 36")], ["soit formé de trois chiffres identiques", 9, "111, 222, …, 999 : " + M(9) + " nombres"], ["soit formé uniquement de chiffres impairs", 125, M("5 \\cdot 5 \\cdot 5 = 125")], ["soit supérieur à 700 et divisible par 5", 27, "centaines 7, 8 ou 9 ; unités 5 : " + M("3 \\cdot 9 \\cdot 1 = 27")], ["ait le même chiffre des centaines et des unités", 81, M("9 \\cdot 9 \\cdot 1 = 81")]]);
    return Qf("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons successivement, en remettant chaque fois le jeton tiré, pour former un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Quelle est la probabilité que le nombre formé " + E[0] + " ?" + FA, E[1], 729,
      "Cas possibles : " + M("9 \\cdot 9 \\cdot 9 = 729") + " ; cas favorables : " + E[2] + ". " + M("P = " + FS(E[1], 729)) + ".",
      { ctx: "nombres-proba", guide: [GS("Nombre de cas possibles ?", 729, M("9^3 = 729") + "."), GS("Nombre de cas favorables ?", E[1], E[2] + "."), GF("Probabilité" + FA + " ?", E[1], 729)],
        traps: [TR(E[1] / 504, "Tu as compté sans répétition : avec remise, un chiffre peut revenir, le nombre de choix ne diminue pas."), TR(E[1] / 999, "Tu as compté tous les nombres jusqu'à 999 : ici, aucun chiffre ne vaut 0.")] }); };
  const urneAjout = () => { for (let t = 0; t < 30; t++) { const r = R.int(2, 6), k = pk([3, 4, 5]), b = R.int(2, (k - 1) * r - 2), x = k * r - r - b; if (x < 2 || b === r || x === b || x === r) continue;
      return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " boules bleues. Combien de boules bleues faut-il ajouter pour que la probabilité de tirer au hasard une boule rouge soit égale à " + M(F(1, k)) + " ?", x,
        "Il faut " + M("\\frac{" + r + "}{\\text{total}} = \\frac{1}{" + k + "}") + ", donc un total de " + M(k + " \\cdot " + r + " = " + k * r) + " boules : on ajoute " + M(k * r + " - " + r + " - " + b + " = " + x) + " bleues.",
        { ctx: "urne-ajout", guide: [GS("Combien de boules en tout faut-il pour que " + M("P(\\text{rouge}) = " + F(1, k)) + " ?", k * r, M(k + " \\cdot " + r + " = " + k * r) + "."), GS("Combien de bleues faut-il ajouter ?", x, M(k * r + " - " + (r + b) + " = " + x) + ".")],
          traps: [TR(k * r, "Ça, c'est le nombre total de boules à atteindre ; on demande combien en ajouter."), TR(k * r - r, "Ça, c'est le nombre de bleues qu'il faut au total ; il y en a déjà " + b + "."), TR(k - 1, "Il faut " + (k - 1) + " bleues pour chaque rouge.")] }); }
    return null; };
  const strategie = () => { const s = pk([3, 4, 5, 6, 7, 8, 9, 10]), p1 = s <= 6 ? 6 : 0, p2 = 6 - Math.abs(7 - s), best = p1 > p2 ? 1 : 2;
    const opts = [["lancer un seul dé", best === 1, s > 6 ? "avec un seul dé, " + s + " est impossible." : "avec un dé équilibré : 1/6 = 6/36 ; avec deux dés : " + p2 + "/36."], ["lancer deux dés et additionner", best === 2, "avec deux dés : " + p2 + "/36, moins que 6/36 avec un seul dé."], ["les deux choix donnent la même chance", false, "les probabilités sont différentes : " + (p1 ? "6/36" : "0") + " et " + p2 + "/36."]];
    return choose("Au jeu de l'oie, pour sortir d'une case piège, il faut obtenir exactement " + M(s) + ". On peut choisir : lancer un seul dé (il faut faire " + M(s) + "), ou lancer deux dés et additionner (la somme doit valoir " + M(s) + " ; tableau des issues ci-dessous). Quel choix donne le plus de chances ?", opts,
      "un dé : " + M(p1 ? "\\frac{1}{6} = \\frac{6}{36}" : "0") + " ; deux dés : " + M(FS(p2, 36)) + " (" + p2 + " issues sur 36).",
      { ctx: "strategie", fig: desGrid("+"), guide: [GF("Probabilité avec un seul dé" + FA + " ?", p1, 36, M(p1 ? "\\frac{1}{6}" : "0") + "."), GF("Probabilité avec deux dés" + FA + " ?", p2, 36)] }); };

  /* 11.12 soir (/contenu, couverture des « Je sais… » 11DO1.02 « interpréter les fréquences d'une expérience » et 11DO1.03
     « utiliser le vocabulaire des probabilités ») : fréquences N1 (tableau d'effectifs mâché, loi des grands nombres), N2 (deux
     séries réunies), N3 (dé suspect, capture-recapture, secteur de roue estimé) ; vocabulaire N3 (incompatibles, contraire d'une
     réunion, problème inverse) : réponse construite, 1re étape = un plan. */
  const freqPct = () => { for (let t = 0; t < 30; t++) { const n = pk([50, 200, 400, 500]), C = pk([["Une roue de loterie a quatre couleurs. On l'a fait tourner", ["rouge", "bleu", "vert", "jaune"], "le rouge", 0], ["Un sac contient des jetons de quatre couleurs. On a tiré un jeton (et on l'a remis)", ["blanc", "noir", "gris", "orange"], "le noir", 1], ["Une punaise peut tomber de trois façons. On l'a lancée", ["pointe en l'air", "sur le côté", "sur la tête"], "« sur le côté »", 1]]);
      const L = C[1].length, eff = Array.from({ length: L }, () => R.int(2, 9)), s = eff.reduce((a, b) => a + b, 0); if (n % s) continue;
      const E = eff.map((v) => v * n / s), i = C[3], f = E[i] * 100 / n; if (!Number.isInteger(f) || E.some((v, j) => j !== i && v === E[i])) continue;
      return Qv(C[0] + " " + M(n) + " fois ; voici les résultats." + tab(["résultat"].concat(C[1]), [["effectif"].concat(E)]) + "Quelle est la fréquence d'apparition " + deArt(C[2]) + ", en % ?", f,
        "Fréquence = effectif ÷ nombre d'essais : " + M(E[i] + " \\div " + n + " = " + dT(E[i] / n)) + ", soit " + M(f) + " %.",
        { ctx: "freq-pct", guide: [GS("Fréquence " + deArt(C[2]) + " en nombre décimal (" + M(E[i] + " \\div " + n) + ") ?", E[i] / n, M(dT(E[i] / n)) + "."), GS("En % ?", f, M(f) + " %.")],
          traps: [TR(E[i], "C'est l'effectif ; on divise par le nombre d'essais (" + n + ")."), TR(r6(E[i] / n), "Écris-la en % : multiplie par 100."), TR(r6(100 / L), "C'est la fréquence si tous les résultats sortaient autant ; lis le tableau.")] }); }
    return null; };
  const freqProche = () => { const C = pk([["On lance une pièce équilibrée", "pile", "0,5", ["0,8", "0,3"], 0.5], ["On lance un dé équilibré", "le 6", "0,17", ["0,4", "0,05"], 1 / 6], ["On fait tourner une roue partagée en quatre secteurs égaux, dont un seul est rouge", "le rouge", "0,25", ["0,6", "0,1"], 0.25]]), n0 = pk([10, 12, 20]), fl = pk(C[3]);
    const opts = sh([["proche de " + fl + ", comme au début", false, "sur 10 000 essais, la fréquence se stabilise près de la probabilité, pas près des premiers résultats."], ["proche de " + C[2], true, "sur un grand nombre d'essais, la fréquence se rapproche de la probabilité."], ["exactement égale à " + (C[4] === 0.5 ? M("0{,}5") : C[4] === 0.25 ? M("0{,}25") : M("\\frac{1}{6}")), false, "la fréquence varie d'une série à l'autre : proche, mais rarement exactement égale."]]);
    return choose(C[0] + ". Après " + M(n0) + " essais, la fréquence " + deArt(C[1]) + " est " + M(fl.replace(",", "{,}")) + ". On continue jusqu'à " + M("10\\text{'}000") + " essais. Que peut-on dire de la fréquence " + deArt(C[1]) + " à la fin ?", opts,
      "la probabilité vaut " + (C[4] === 1 / 6 ? M("\\frac{1}{6} \\approx 0{,}17") : M(C[2].replace(",", "{,}"))) + " ; sur un grand nombre d'essais, la fréquence observée s'en rapproche (loi des grands nombres).",
      { ctx: "freq-proche", guide: [GS("Probabilité " + deArt(C[1]) + " (nombre décimal, au centième) ?", Math.round(C[4] * 100) / 100, M(C[2].replace(",", "{,}")) + ".")] }); };
  const freqCumul = () => { for (let t = 0; t < 40; t++) { const n1 = pk([20, 30, 40, 50]), n2 = pk([60, 80, 100, 150]), k1 = R.int(Math.ceil(n1 * 0.2), Math.floor(n1 * 0.5)), k2 = R.int(Math.ceil(n2 * 0.2), Math.floor(n2 * 0.5)), N = n1 + n2, K = k1 + k2, f = K / N;
      if (String(r6(f)).length > 5 || Math.abs((k1 / n1 + k2 / n2) / 2 - f) < 0.005) continue;
      const [w1, w2] = sh(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam"]).slice(0, 2), C = pk([["lance une punaise", "pointe en l'air"], ["lance un gobelet", "sur le côté"], ["tire une carte (et la remet)", "une figure"]]);
      return Qv(w1 + " " + C[0] + " " + M(n1) + " fois et obtient " + M(k1) + " fois « " + C[1] + " ». " + w2 + " fait la même expérience " + M(n2) + " fois et obtient " + M(k2) + " fois « " + C[1] + " ». Ils réunissent leurs résultats. Quelle est la fréquence de « " + C[1] + " » sur l'ensemble des essais ? Donne un nombre décimal.", f,
        "On réunit les essais : " + M(k1 + " + " + k2 + " = " + K) + " sur " + M(n1 + " + " + n2 + " = " + N) + " ; fréquence " + M(K + " \\div " + N + " = " + dT(f)) + ". On ne fait pas la moyenne des deux fréquences : les séries n'ont pas le même nombre d'essais.",
        { ctx: "freq-cumul", guide: [GS("Nombre total d'essais ?", N, M(N) + "."), GS("Nombre total de « " + C[1] + " » ?", K, M(K) + "."), GS("Fréquence ?", f, M(dT(f)) + ".")],
          traps: [TR(r6((k1 / n1 + k2 / n2) / 2), "La moyenne des deux fréquences donne autant de poids aux " + n1 + " essais qu'aux " + n2 + " : réunis les effectifs."), TR(r6(k2 / n2), "C'est la fréquence de " + w2 + " seulement."), TR(r6(K / n2), "Divise par le nombre TOTAL d'essais (" + N + ").")] }); }
    return null; };
  const deTruque = () => { for (let t = 0; t < 40; t++) { const n = pk([300, 600, 900]), p6 = pk([0.25, 0.3]), k6 = n * p6 + pk([-3, 0, 3]), rest = n - k6, base = Math.floor(rest / 5), eff = [0, 0, 0, 0, 0].map(() => base); let r = rest - 5 * base;
      for (let i = 0; r > 0; i = (i + 1) % 5, r--) eff[i]++; for (let i = 0; i < 4; i++) { const d = R.int(-4, 4); eff[i] += d; eff[4] -= d; } if (eff.some((v) => v < 10)) continue;
      const N2 = pk([200, 400, 500, 1000]), est = Math.round(k6 / n * N2), f = k6 / n; if (Math.abs(f * N2 - est) > 0.5 - 1e-9 || !Number.isInteger(r6(f * 100))) continue;
      const w = who();
      return Qv(w + " soupçonne son dé d'être truqué. " + (/^(Léa|Inès|Mia|Lina|Zoé)$/.test(w) ? "Elle" : "Il") + " le lance " + M(n) + " fois :" + tab(["face", 1, 2, 3, 4, 5, 6], [["effectif"].concat(eff, [k6])]) + "Avec ce dé, combien de 6 peut-on s'attendre à obtenir sur " + M(N2) + " lancers ?", est,
        "Plan : la fréquence observée sur beaucoup de lancers estime la probabilité. Fréquence du 6 : " + M(k6 + " \\div " + n + " = " + dT(f)) + " (pour un dé équilibré, on attendrait environ " + M("\\frac{1}{6} \\approx 0{,}17") + " : le dé semble bien truqué). Sur " + M(N2) + " lancers : " + M(dT(f) + " \\cdot " + N2 + " = " + est) + " six environ.",
        { ctx: "de-truque", guide: [GS("Plan : quelle grandeur sert d'estimation de la probabilité du 6 ? Calcule la fréquence du 6 (nombre décimal).", f, M(k6 + " \\div " + n + " = " + dT(f)) + "."), GS("Nombre de 6 attendu sur " + N2 + " lancers ?", est, M(dT(f) + " \\cdot " + N2 + " = " + est) + ".")],
          traps: [TR(Math.round(N2 / 6), "Le dé n'est pas équilibré : utilise la fréquence observée, pas 1/6."), TR(k6, "C'est le nombre de 6 sur " + n + " lancers ; on en veut " + N2 + "."), TR(r6(f), "Multiplie la fréquence par le nombre de lancers.")] }); }
    return null; };
  const capture = () => { for (let t = 0; t < 60; t++) { const [lieu, le, an, pl, fem] = pk([["un étang", "l'étang", "poissons", "pêche", 0], ["une forêt", "la forêt", "écureuils", "capture", 0], ["une prairie", "la prairie", "papillons", "capture", 0], ["un lac", "le lac", "truites", "pêche", 1], ["une île", "l'île", "lézards", "capture", 0]]);
      const m = pk([40, 50, 60, 80, 100, 120]), r = pk([5, 6, 8, 10, 12, 15]), c = pk([60, 75, 80, 100, 120, 150, 200]), Nt = m * c / r, e = fem ? "es" : "s";
      if (!Number.isInteger(Nt) || r * 4 > c || Nt < 3 * m || Nt > 2500 || String(r6(r / c)).length > 5) continue;
      return Qv("Pour estimer le nombre de " + an + " d" + (lieu[0] === "u" && /^une? [aeéiîou]/.test(lieu) ? "'" + lieu : "'" + lieu) + ", des biologistes en capturent " + M(m) + ", les marquent et les relâchent. Une semaine plus tard, une nouvelle " + pl + " ramène " + M(c) + " " + an + ", dont " + M(r) + " sont marqué" + e + ". On suppose que les " + an + " marqué" + e + " se sont bien mélangé" + e + " aux autres. Combien de " + an + " y a-t-il environ dans " + le + " ?", Nt,
        "Plan : la fréquence des " + an + " marqué" + e + " dans la 2e " + pl + " estime leur proportion dans toute la population. " + M(r + " \\div " + c + " = " + dT(r / c)) + " ; donc " + M("\\frac{" + m + "}{N} = \\frac{" + r + "}{" + c + "}") + ", " + M("N = " + m + " \\cdot " + c + " \\div " + r + " = " + N3(Nt)) + " " + an + " environ.",
        { ctx: "capture", guide: [GS("Plan : quelle fraction des " + an + " de la 2e " + pl + " sont marqué" + e + " ? Donne-la en nombre décimal.", r6(r / c), M(r + " \\div " + c + " = " + dT(r / c)) + "."), GS("Les " + m + " marqué" + e + " représentent cette fraction de toute la population. Nombre total estimé ?", Nt, M(m + " \\div " + dT(r / c) + " = " + N3(Nt)) + ".")],
          traps: [TR(m + c, "On n'additionne pas les deux captures : les " + r + " marqué" + e + " ont été compté" + e + " deux fois, et beaucoup d'animaux n'ont jamais été capturés."), TR(m * r / c, "La proportion des marqué" + e + " est " + r + " ÷ " + c + " : N = " + m + " · " + c + " ÷ " + r + "."), TR(m + c - r, "Ça, c'est le nombre d'animaux différents capturés, pas la population.")] }); }
    return null; };
  const roueAngle = () => { for (let t = 0; t < 60; t++) { const T = pk([400, 500, 800, 1000, 2000]), a0 = pk([45, 60, 72, 90, 120, 135]), k = Math.round(a0 / 360 * T) + R.int(-6, 6), f = k / T, a = f * 360, col = pk(["rouge", "bleu", "vert", "jaune"]);
      if (Math.abs(a - a0) < 1 || Math.abs(a - Math.round(a)) > 0.4 || String(r6(f)).length > 6) continue;
      const q = Qv("Une roue de loterie a un secteur " + col + " ; on ne connaît pas son angle. On fait tourner la roue " + M(N3(T)) + " fois : elle s'arrête " + M(k) + " fois sur le " + col + ". Combien de degrés mesure environ l'angle du secteur " + col + " ? (au degré près)", a,
        "Plan : sur beaucoup d'essais, la fréquence estime la probabilité, et la probabilité de tomber sur un secteur vaut angle ÷ 360°. Fréquence : " + M(k + " \\div " + N3(T) + " = " + dT(f)) + ", angle " + M("\\approx " + dT(f) + " \\cdot 360° \\approx " + Math.round(a) + "°") + ".",
        { ctx: "roue-angle", guide: [GS("Plan : la probabilité d'un secteur = angle ÷ 360°. Fréquence observée du " + col + " (nombre décimal) ?", f, M(dT(f)) + "."), GS("Angle estimé (au degré près) ?", a, M(dT(f) + " \\cdot 360 = " + dT(a) + " \\approx " + Math.round(a)) + ".", 1)],
          traps: [TR(r6(f * 100), "Ça, c'est la fréquence en % ; un tour complet fait 360°."), TR(f, "Multiplie la fréquence par 360°."), TR(Math.round(a) + 10, "Recalcule la fréquence.")] });
      if (q) q.spec.round = 1; return q; }
    return null; };
  /* vocabulaire, niveau 3 : réponse construite (pas de choix), l'élève décrit d'abord les événements */
  const incompat = () => { for (let t = 0; t < 40; t++) { const n = pk([12, 20]), EV = [["un multiple de 5", (x) => x % 5 === 0], ["un nombre premier", (x) => [2, 3, 5, 7, 11, 13, 17, 19].includes(x)], ["un multiple de 4", (x) => x % 4 === 0], ["un nombre impair plus grand que " + (n - 4), (x) => x % 2 && x > n - 4], ["un diviseur de " + n, (x) => n % x === 0], ["un carré parfait", (x) => [1, 4, 9, 16].includes(x)]];
      const [A, B] = sh(EV).slice(0, 2), U = [], I = []; for (let x = 1; x <= n; x++) { if (A[1](x) || B[1](x)) U.push(x); if (A[1](x) && B[1](x)) I.push(x); }
      const a = [...Array(n)].map((_, i) => i + 1).filter(A[1]).length, b = [...Array(n)].map((_, i) => i + 1).filter(B[1]).length; if (U.length > n - 2 || !a || !b) continue;
      return Qf("On lance un dé équilibré à " + M(n) + " faces numérotées de 1 à " + n + ". On note " + M("A") + " l'événement « obtenir " + A[0] + " » et " + M("B") + " l'événement « obtenir " + B[0] + " ». Calcule " + M("P(A \\text{ ou } B)") + "." + FA, U.length, n,
        "Plan : liste les issues de chaque événement. " + M("A") + " : " + a + " issue" + (a > 1 ? "s" : "") + ", " + M("B") + " : " + b + " issue" + (b > 1 ? "s" : "") + (I.length ? " ; " + M("A") + " et " + M("B") + " ont " + I.length + " issue" + (I.length > 1 ? "s" : "") + " en commun (" + I.join(", ") + ") : ils ne sont PAS incompatibles. " + M("P(A \\text{ ou } B) = \\frac{" + a + " + " + b + " - " + I.length + "}{" + n + "} = " + FS(U.length, n)) : " ; aucune issue commune : " + M("A") + " et " + M("B") + " sont incompatibles. " + M("P(A \\text{ ou } B) = \\frac{" + a + " + " + b + "}{" + n + "} = " + FS(U.length, n))) + ".",
        { ctx: "incompatibles", guide: [GS("Plan : liste les issues. Combien d'issues réalisent " + M("A") + " ?", a, M(a) + "."), GS("Et " + M("B") + " ?", b, M(b) + "."), GS("Combien d'issues réalisent " + M("A") + " ET " + M("B") + " (0 si les événements sont incompatibles) ?", I.length, I.length ? I.join(", ") + "." : "aucune : A et B sont incompatibles."), GF(M("P(A \\text{ ou } B)") + FA + " ?", U.length, n)],
          traps: [I.length ? TR((a + b) / n, "A et B ne sont pas incompatibles : les issues communes (" + I.join(", ") + ") sont comptées deux fois.") : null, TR(I.length / n, "Ça, c'est « A et B » ; « ou » compte toutes les issues de A et de B."), TR(a * b / (n * n), "On ne multiplie pas : on compte les issues qui réalisent A ou B.")].filter(Boolean) }); }
    return null; };
  const niNi = () => { for (let t = 0; t < 40; t++) { const C = pk([["À la cantine, chaque élève choisit un seul plat : le menu végétarien, le poisson ou la viande. On choisit un élève au hasard.", "qu'il choisisse le menu végétarien", "qu'il ne choisisse ni le menu végétarien, ni le poisson", "qu'il choisisse le poisson", "il choisit la viande"], ["Pour venir à l'école, chaque élève prend un seul moyen : à pied, à vélo ou en bus. On choisit un élève au hasard.", "qu'il vienne à pied", "qu'il ne vienne ni à pied, ni à vélo", "qu'il vienne à vélo", "il vient en bus"], ["Au tir à l'arc, chaque flèche de Noé atteint la zone jaune, la zone rouge, ou manque ces deux zones.", "qu'une flèche atteigne la zone jaune", "qu'elle n'atteigne ni la zone jaune, ni la zone rouge", "qu'elle atteigne la zone rouge", "elle manque les deux zones"]]);
      const pa = R.int(15, 45), pc = R.int(15, 45), pb = 100 - pa - pc; if (pb < 10 || pa === pc || pb === pa || pb === pc) continue;
      return Qv(C[0] + " La probabilité " + C[1] + " vaut " + M(dT(pa / 100)) + " ; la probabilité " + C[2] + " vaut " + M(dT(pc / 100)) + ". Quelle est la probabilité " + C[3] + " ? Donne un nombre décimal.", pb / 100,
        "Plan : les trois résultats sont incompatibles et l'un d'eux arrive toujours : leurs probabilités ont pour somme 1. « Ni l'un, ni l'autre » signifie : " + C[4] + " (" + M(dT(pc / 100)) + "). Donc " + M("P = 1 - " + dT(pa / 100) + " - " + dT(pc / 100) + " = " + dT(pb / 100)) + ".",
        { ctx: "ni-ni", guide: [GS("Plan : « ni l'un, ni l'autre » est le contraire de « l'un ou l'autre ». Probabilité de « l'un ou l'autre » (nombre décimal) ?", r6(1 - pc / 100), M("1 - " + dT(pc / 100) + " = " + dT(1 - pc / 100)) + "."), GS("Les deux résultats sont incompatibles : on retire la probabilité connue. Résultat ?", pb / 100, M(dT(1 - pc / 100) + " - " + dT(pa / 100) + " = " + dT(pb / 100)) + ".")],
          traps: [TR(r6(1 - pa / 100), "Il faut aussi retirer la probabilité de « ni l'un, ni l'autre »."), TR(r6(1 - pc / 100), "Ça, c'est « l'un ou l'autre » ; retire encore " + dT(pa / 100) + "."), TR(r6(pa / 100 + pc / 100), "La somme des trois probabilités vaut 1.")] }); }
    return null; };
  const contraireEvt = () => { const E = pk([["un cœur ou une figure (valet, dame, roi)", 9, 12, 3, "ni un cœur, ni une figure"], ["un as ou une carte rouge", 4, 18, 2, "ni un as, ni une carte rouge"], ["un pique ou un roi", 9, 4, 1, "ni un pique, ni un roi"], ["une figure ou un 6", 12, 4, 0, "ni une figure, ni un 6"], ["une carte noire ou une dame", 18, 4, 2, "ni une carte noire, ni une dame"]]), u = E[1] + E[2] - E[3], v = 36 - u;
    return Qf("On tire une carte au hasard dans un jeu de jass de " + M(36) + " cartes (4 couleurs : cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur 6, 7, 8, 9, 10, valet, dame, roi, as). On note " + M("E") + " l'événement « tirer " + E[0] + " ». Quelle est la probabilité de l'événement contraire de " + M("E") + " ?" + FA, v, 36,
      "Plan : le contraire de « " + E[0] + " » est « " + E[4] + " ». Cartes de " + M("E") + " : " + M(E[1] + " + " + E[2] + (E[3] ? " - " + E[3] : "") + " = " + u) + (E[3] ? " (" + E[3] + " carte" + (E[3] > 1 ? "s" : "") + " comptée" + (E[3] > 1 ? "s" : "") + " deux fois)" : " (aucune carte commune)") + ". " + M("P(\\overline{E}) = 1 - \\frac{" + u + "}{36} = " + FS(v, 36)) + ".",
      { ctx: "contraire-evt", guide: [GS("Plan : décris le contraire de E, puis compte d'abord les cartes de E. Combien de cartes réalisent E ?", u, M(E[1] + " + " + E[2] + (E[3] ? " - " + E[3] : "") + " = " + u) + "."), GF("Probabilité du contraire" + FA + " ?", v, 36, M("1 - \\frac{" + u + "}{36} = " + FS(v, 36)) + ".")],
        traps: [TR(u / 36, "Ça, c'est P(E) ; on veut son contraire."), E[3] ? TR((36 - E[1] - E[2]) / 36, "Les cartes communes (" + E[3] + ") ont été comptées deux fois.") : null, TR((36 - E[1]) * (36 - E[2]) / 1296, "On ne multiplie pas : on compte les cartes qui ne sont ni l'un ni l'autre.")].filter(Boolean) }); };
  // ===================== niveaux, techniques, compétences =====================
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = { denombr: {}, proba: {} };
  const add = (id, lv, fns) => { L11[id][lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return null; }); };
  globalThis.PRB11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  add("denombr", 1, [old("denombr", 1, 0), old("denombr", 1, 1), sequences, desCompte, old("denombr", 1, 1)]); /* 16.12 (difficulté 11e) : rangements n! et élection n · (n − 1) au N2 (sans répétition : piège classique n · n, jamais N1, R8) */ /* 11.12 (grille de difficulté) : jetonsListe (texte long, liste à construire) au niveau 2 ; desCompte reste au niveau 1 (3 techniques par niveau, tests/ref_co) */
  add("denombr", 2, [jetonsListe, old("denombr", 3, 2), old("denombr", 2, 0), old("denombr", 2, 3), seqK, nombresRemise, old("denombr", 3, 0), old("denombr", 2, 2), old("denombr", 2, 1)]);
  add("denombr", 3, [old("denombr", 3, 3), old("denombr", 3, 1), nombresSansRemise, menuContrainte, desOu]); /* 11.12 : le tournoi (comme les poignées de main) au niveau 2 */
  add("proba", 1, [old("proba", 1, 0), old("proba", 1, 1), old("proba", 1, 2), cartes, old("proba", 1, 3), vocab, frequence, freqPct, freqProche]); /* 11.12 (grille, probabilités) : N1 = expérience simple équiprobable ; vrai-faux, somme à 1, tableau à double entrée au niveau 2 */
  add("proba", 2, [tableauEt, vraiFaux, sommeUn, old("proba", 2, 0, () => [desGrid("+"), "Le tableau ci-dessous a une case par issue."]), old("proba", 2, 1, () => [desGrid("×"), "Le tableau ci-dessous a une case par issue."]), old("proba", 2, 2), old("proba", 2, 3, treeOf), old("proba", 2, 4), tableauOu, venn2, sansRemise2e, freqAttendue, estimer, strategie, freqCumul, niNi /* 12.12 (règle exécutable, tri des cas douteux) */ /* contraire puis soustraction, données directes */]);
  add("proba", 3, [old("proba", 3, 0), old("proba", 3, 1), old("proba", 3, 2), old("proba", 3, 3), tableauPct, vennSeul, nombresProba, urneAjout, deTruque, capture, roueAngle, incompat, contraireEvt, defauts /* 13.12 (enseignant, carte 7 du tri 11e) : « au moins un » à construire par le contraire, puis réunion → intersection : N3 */]); /* 11.12 (grille, N3 : construire l'arbre seul) : plus d'arbre ni de diagramme donnés au niveau 3 */
  const T11 = {
    denombr: [
      ["Principe multiplicatif : arbre, choix successifs (avec répétition)", ["menu", "tenue", "pizza", "cadenas", "code", "sequences", "questionnaire", "menu-contrainte"]],
      ["Sans répétition : le nombre de choix diminue", ["podium", "election", "livres", "file", "relais", "code-diff", "jetons-liste", "nombres-sans-remise"]],
      ["Lister les issues (tableau, arbre) et compter celles qui conviennent", ["des-compte", "seq-k", "nombres-remise", "des-ou"]],
      ["Paires (diviser par 2) et complément", ["poignees", "diagonales", "tournoi", "tournoi-ar", "complement"]]],
    proba: [
      ["Cas favorables ÷ cas possibles (urne, dé, cartes, mot)", ["urne", "de-pair", "de-mult3", "de-premier", "de-sup4", "mot", "cartes", "urne-ajout"]],
      ["Vocabulaire, propriétés et fréquences (certain, impossible, contraire, somme 1, fréquence observée)", ["tombola", "ampoules", "vocabulaire", "vrai-faux", "frequence", "somme-un", "frequence-attendue", "estimer-composition", "freq-pct", "freq-proche", "freq-cumul", "de-truque", "capture", "roue-angle", "incompatibles", "ni-ni", "contraire-evt"]],
      ["Réunion, intersection, contraire : tableaux à double entrée, diagrammes, pourcentages", ["tableau-et", "tableau-ou", "venn", "venn-seul", "defauts", "erreur", "tableau-pct"]],
      ["Expériences à plusieurs étapes : arbre, deux dés, pièces, avec ou sans remise", ["somme", "produit", "pieces", "remise", "sans-remise-2e", "sans-remise-rr", "sans-remise-rv", "meme-couleur", "au-moins-de2", "au-moins-pieces3", "au-moins-de3", "nombres-proba", "strategie"]]] };
  const C11L = {
    denombr: ["Principe multiplicatif, issues d'un tableau, sans répétition", "Sans répétition, séquences, nombres de jetons, paires", "Contraintes, complément, « ou » dans un tableau"],
    proba: ["Cas favorables ÷ cas possibles, vocabulaire, fréquences, lecture d'un tableau (et)", "Deux étapes, tableaux et diagrammes (et, ou), fréquences attendues", "Sans remise, au moins un, tableaux à compléter, problèmes"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
    denombr: { hint: "Arbre ou tableau : on multiplie le nombre de choix à chaque étape. Sans remise, le nombre de choix diminue ; une contrainte se traite en premier.",
      lesson: { regle: "Principe multiplicatif : si une expérience se fait en étapes de \\(a\\), puis \\(b\\), puis \\(c\\) choix, il y a \\(a \\cdot b \\cdot c\\) issues (arbre). Avec remise (ou répétition permise), le nombre de choix reste le même ; sans remise, il diminue de 1 à chaque étape. Deux dés : tableau de \\(6 \\cdot 6 = 36\\) issues.",
        exemple: ["3 entrées, 5 plats, 4 desserts : \\(3 \\cdot 5 \\cdot 4 = 60\\) menus.", "3 lancers d'une pièce : \\(2 \\cdot 2 \\cdot 2 = 8\\) séquences (PPP, PPF, …, FFF).", "Jetons 1 à 9, sans remise, nombre pair de 3 chiffres : unités 4 choix, puis \\(8 \\cdot 7\\) : 224."],
        piege: "On additionne seulement des cas qui s'excluent ; des choix successifs se MULTIPLIENT. (1 ; 3) et (3 ; 1) sont deux issues différentes." } },
    proba: { hint: "P = cas favorables ÷ cas possibles. P(non A) = 1 − P(A). P(A ou B) = P(A) + P(B) − P(A et B). Sans remise, il reste une boule de moins.",
      lesson: { regle: "Univers \\(\\Omega\\) : toutes les issues d'une expérience aléatoire ; un événement est une partie de \\(\\Omega\\) (certain : \\(\\Omega\\) ; impossible : aucune issue). Si les issues ont la même chance : \\(P(A) = \\frac{\\text{cas favorables}}{\\text{cas possibles}}\\), entre 0 et 1. Contraire : \\(P(\\overline{A}) = 1 - P(A)\\). Réunion (« ou ») et intersection (« et ») : \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\). Sur un grand nombre d'essais, la fréquence observée se rapproche de la probabilité.",
        exemple: ["Dé : \\(A\\) = « impair » = {1 ; 3 ; 5}, \\(B\\) = « plus grand que 2 » = {3 ; 4 ; 5 ; 6} : \\(P(A \\cap B) = \\frac{2}{6}\\), \\(P(A \\cup B) = \\frac{5}{6}\\).", "Urne 4 rouges, 5 jaunes, deux tirages sans remise : \\(P(RR) = \\frac{4}{9} \\cdot \\frac{3}{8} = \\frac{1}{6}\\).", "4 % ont le défaut A, 5 % le défaut B, 93 % aucun : \\(P(A \\cap B) = 4 + 5 - 7 = 2\\) %."],
        piege: "Les sommes de deux dés ne sont pas équiprobables (36 issues, pas 11). Un dé n'a pas de mémoire. « Ou » : ne compte pas deux fois les issues communes." } } });

  // ===================== sujet de préparation propre à la 11e =====================
  /* Banque RICH.prob11 (grades [11]) : la 11e la reçoit à la place de RICH.proba11, qui reste servie en 1re, MP et France.
     Exercices au format de l'évaluation « Probabilités (1) » de 11e de l'enseignant (sans calculatrice ; probabilités en
     fraction, décimal ou pourcentage), valeurs tirées, jamais recopiées. */
  if (typeof RICH === "undefined") return;
  const Nn = (v) => String(r6(v)).replace(".", ",");
  const pd = (t) => colonBreak(String(t));
  const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)) }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
  const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
  const EXP11 = [
    () => { const n = pk([3, 4]), k = n === 3 ? 2 : pk([2, 3]), C = n === 3 ? 3 : k === 2 ? 6 : 4, tot = 2 ** n;
      return X({ id: "proba", lv: 2, titre: "Pile ou face",
        q: "On lance " + W[n] + " fois de suite une pièce équilibrée et on note la séquence obtenue, dans l'ordre (par exemple " + seqEx(n) + ").",
        parts: [{ label: "Donne une autre séquence possible.", pts: 1 }, { label: "Combien de séquences différentes peut-on obtenir ?", pts: 1 }, { label: "Quelle est la probabilité d'obtenir exactement " + k + " fois « face » ?", pts: 1 }, { label: "Quelle est la probabilité d'obtenir au moins une fois « pile » ?", pts: 1 }],
        sol: ul(["Par exemple " + seqEx(n) + ".", M("2^" + n + " = " + tot) + " (arbre).", M(FS(C, tot)) + ".", "Contraire de « que des faces » (une seule séquence) : " + M("1 - \\frac{1}{" + tot + "} = " + F(tot - 1, tot)) + "."]) }); },
    () => { const V = vennData() || { N: 24, c: 4, u: 20, i: 8, a: 12, b: 16 }, C = VCTX();
      return X({ id: "proba", lv: 3, titre: "Deux activités", fig: venn(C[3], C[4], "Univers : " + V.N + " " + C[0]),
        q: vennQ(V, C),
        parts: [{ label: "Quelle est la probabilité qu'elle soit dans au moins un des deux groupes (" + C[3] + " ou " + C[4] + ") ?", pts: 1 }, { label: "Quelle est la probabilité qu'elle " + C[6] + " ?", pts: 1 }, { label: "Quelle est la probabilité qu'elle " + C[7] + " ?", pts: 1 }, { label: "Quelle est la probabilité qu'elle " + C[8] + " ?", pts: 1 }],
        sol: ul([M("\\frac{" + V.N + " - " + V.c + "}{" + V.N + "} = " + F(V.u, V.N)) + ".", M(V.a + " + " + V.b + " - " + V.u + " = " + V.i) + " : " + M(F(V.i, V.N)) + ".", M(V.b + " - " + V.i + " = " + (V.b - V.i)) + " : " + M(F(V.b - V.i, V.N)) + ".", M(V.u + " - " + V.i + " = " + (V.u - V.i)) + " : " + M(F(V.u - V.i, V.N)) + "."]) }); },
    () => { const r = pk([3, 4, 5]), j = pk([4, 5, 6]), n = r + j;
      return X({ id: "proba", lv: 3, titre: "Deux boules sans remise", fig: arbre(["R", "J"], ["1er tirage", "2e tirage"]),
        q: "Une urne contient " + r + " boules rouges et " + j + " boules jaunes, indiscernables au toucher. On tire au hasard successivement deux boules, sans remettre la première dans l'urne.",
        parts: [{ label: "Quelle est la probabilité que la première boule soit rouge ? jaune ?", pts: 1 }, { label: "La première boule est jaune. Quelle est la probabilité que la deuxième soit rouge ?", pts: 1 }, { label: "Quelle est la probabilité de tirer deux boules rouges ?", pts: 1 }, { label: "Quelle est la probabilité de tirer deux boules de la même couleur ?", pts: 2 }],
        sol: ul([M(F(r, n)) + " et " + M(F(j, n)) + ".", "Il reste " + (n - 1) + " boules dont " + r + " rouges : " + M(F(r, n - 1)) + ".", M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} = " + F(r * (r - 1), n * (n - 1))) + ".", M("\\frac{" + r * (r - 1) + " + " + j * (j - 1) + "}{" + n * (n - 1) + "} = " + F(r * (r - 1) + j * (j - 1), n * (n - 1))) + " (deux rouges ou deux jaunes)."]) }); },
    () => { const pa = R.int(3, 8), pb = R.int(3, 8), i = R.int(1, Math.min(pa, pb) - 1), no = 100 - (pa + pb - i);
      return X({ id: "proba", lv: 2, titre: "Les pièces défectueuses",
        q: "Dans un atelier, " + pa + " % des pièces produites ont le défaut A, " + pb + " % ont le défaut B et " + no + " % n'ont aucun défaut. On choisit une pièce au hasard ; A = « la pièce a le défaut A », B = « la pièce a le défaut B ».",
        parts: [{ label: "Calcule " + M("P(A \\cup B)") + " et explique ce que signifie cet événement.", pts: 1 }, { label: "Calcule " + M("P(A \\cap B)") + ".", pts: 1 }, { label: "Quelle est la probabilité que la pièce ait seulement le défaut A ?", pts: 1 }],
        sol: ul(["La pièce a au moins un défaut : " + M("100 - " + no + " = " + (pa + pb - i)) + " %.", M(pa + " + " + pb + " - " + (pa + pb - i) + " = " + i) + " %.", M(pa + " - " + i + " = " + (pa - i)) + " %."]) }); },
    () => { let D = null; for (let t = 0; t < 80 && !D; t++) { const q = tableauPct(); if (q) D = q; }
      return X({ id: "proba", lv: 3, titre: "Le tableau des salariés",
        q: D ? D.q.replace(/<br>[^<]*$/, "") : "",
        parts: [{ label: "Complète le tableau.", pts: 2 }, { label: "On choisit une fiche au hasard. Quelle est la probabilité que ce soit celle d'une femme de 50 ans ou plus ?", pts: 1 }, { label: "… celle d'une personne de 25 à 49 ans OU d'une femme ?", pts: 1 }, { label: "On choisit la fiche d'un salarié de 50 ans ou plus. Probabilité que ce soit celle d'un homme ?", pts: 1 }],
        sol: D ? ul([D.sol.replace(/\. \\\(P = .*$/, "."), "Femmes de 50 ans ou plus ÷ total.", "(25–49 ans) + (femmes) − (femmes de 25–49 ans), divisé par le total.", "Hommes de 50 ans ou plus ÷ salariés de 50 ans ou plus."]) : "" }); },
    () => { const E = pk([["pair", 4, 9], ["impair", 5, 9]]);
      return X({ id: "proba", lv: 3, titre: "Les nombres de trois chiffres",
        q: "Un sac opaque contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons successivement, en remettant chaque fois le jeton dans le sac : le 1er donne le chiffre des centaines, le 2e celui des dizaines, le 3e celui des unités.",
        parts: [{ label: "Combien de nombres différents peut-on former ?", pts: 1 }, { label: "Quelle est la probabilité que le nombre soit " + E[0] + " ?", pts: 1 }, { label: "Quelle est la probabilité qu'il soit compris entre 200 et 300 ?", pts: 1 }, { label: "Quelle est la probabilité qu'il soit " + E[0] + " ET compris entre 200 et 300 ?", pts: 1 }],
        sol: ul([M("9 \\cdot 9 \\cdot 9 = 729") + ".", "Seul le chiffre des unités compte : " + M(F(E[1], 9)) + ".", "Centaines = 2 : " + M(F(1, 9)) + ".", M("\\frac{1 \\cdot 9 \\cdot " + E[1] + "}{729} = " + F(9 * E[1], 729)) + "."]) }); },
    () => { const n = pk([50, 80, 100]), k6 = Math.round(n * pk([0.12, 0.14, 0.2, 0.22])), w = who();
      return X({ id: "proba", lv: 2, titre: "Expérience et fréquences",
        q: w + " lance un dé équilibré " + n + " fois : le 6 sort " + k6 + " fois.",
        parts: [{ label: "Calcule la fréquence d'apparition du 6.", pts: 1 }, { label: "Quelle est la probabilité d'obtenir 6 avec un dé équilibré ? Compare.", pts: 1 }, { label: w + " pense que son dé est truqué. Que faudrait-il faire pour en être plus sûr ?", pts: 1 }, { label: "Avec un dé équilibré, combien de 6 peut-on attendre sur 600 lancers ?", pts: 1 }],
        sol: ul([M(k6 + " \\div " + n + " = " + Nn(k6 / n).replace(",", "{,}")) + ".", M("\\frac{1}{6} \\approx 0{,}17") + " : " + (k6 / n > 1 / 6 ? "un peu plus" : "un peu moins") + ", normal sur peu de lancers.", "Faire beaucoup plus de lancers : la fréquence se rapproche de la probabilité si le dé est équilibré.", M("600 \\cdot \\frac{1}{6} = 100") + " environ."]) }); },
    () => { const [a, b, c] = pk([[3, 5, 4], [4, 3, 5], [2, 6, 3]]);
      return X({ id: "denombr", lv: 2, titre: "Le menu et le code",
        q: "Au restaurant, un menu comprend une entrée (" + a + " choix), un plat (" + b + " choix) et un dessert (" + c + " choix). Un cadenas a un code de 3 chiffres choisis parmi 1 à 6.",
        parts: [{ label: "Combien de menus différents peut-on composer ? Fais un arbre (au moins le début).", pts: 1 }, { label: "Combien de codes différents existe-t-il ?", pts: 1 }, { label: "Combien de codes ont trois chiffres différents ?", pts: 1 }, { label: "Quelle est la probabilité qu'un code choisi au hasard ait au moins deux chiffres identiques ?", pts: 1 }],
        sol: ul([M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + ".", M("6^3 = 216") + ".", M("6 \\cdot 5 \\cdot 4 = 120") + ".", M("\\frac{216 - 120}{216} = \\frac{96}{216} = \\frac{4}{9}") + "."]) }); },
  ];
  const RAISON11 = [
    () => { const vrai = sh(VF_V).slice(0, 2), faux = sh(VF_F).slice(0, 2), L = sh(vrai.map((x) => [x, true]).concat(faux.map((x) => [x, false])));
      return X({ id: "proba", lv: 1, titre: "Vrai ou faux ? Justifie", q: "Pour chaque situation, dis si elle est vraie ou fausse, et justifie.",
        parts: L.map(([x]) => ({ label: "« " + x[0] + " »", pts: 1 })), sol: ul(L.map(([x, v]) => "<b>" + (v ? "Vrai" : "Faux") + "</b> : " + x[1])) }); },
    () => X({ id: "proba", lv: 1, titre: "Trouve l'erreur", q: who() + " dit : « Avec deux dés, la somme peut valoir 2, 3, …, 12 : 11 résultats, donc la probabilité d'avoir 7 est " + M("\\frac{1}{11}") + " ».",
      parts: [{ label: "Où est l'erreur ?", pts: 1 }, { label: "Donne la bonne probabilité.", pts: 1 }],
      sol: ul(["Les 11 sommes ne sont pas équiprobables : il faut compter les 36 issues du tableau.", M("\\frac{6}{36} = \\frac{1}{6}") + "."]) }),
    () => { const w1 = who(); let w2 = who(); while (w2 === w1) w2 = who();
      return X({ id: "proba", lv: 2, titre: "Qui a raison ?", q: "Pour sortir d'une case piège, il faut obtenir 5. " + w1 + " dit : « Je lance deux dés équilibrés et j'additionne, j'ai plus de chances. » " + w2 + " dit : « Avec un seul dé, c'est mieux. »",
        parts: [{ label: "Calcule la probabilité de chaque choix et dis qui a raison.", pts: 2 }],
        sol: ul([w2 + " : un dé " + M("\\frac{1}{6} = \\frac{6}{36}") + " ; deux dés " + M("\\frac{4}{36}") + " ((1 ; 4), (2 ; 3), (3 ; 2), (4 ; 1))."]) }); },
  ];
  RICH.prob11 = { ids: ["denombr", "proba"], label: "Probabilités", ex: EXP11, raison: RAISON11, minutes: 45, grades: [11] }; /* 30.11 : propre à la 11e (RICH.proba11 reste servi en 1re, MP, France) */
})();
/* 30.11 soir (décision de l'enseignant) : la ligne « isométries » (9ES5.01, reprise de 9e–10e) n'est plus au Jour J de 11e
   (chapitre Transformations) ; isom n'y a pas non plus de ligne propre. Lu par src/qcm.js (jjHors). */
(globalThis.JJ_HORS = globalThis.JJ_HORS || {})[11] = { codes: ["9ES5.01"], ids: ["isom"] };
/* 01.12 (/contenu, 1. Nombres et opérations de 11e « prêt pour le test ») : modelé sur les évaluations 1.1 (récitation sans
   calculatrice : fractions irréductibles, relatifs décimaux, pourcentages et nombres périodiques mêlés, puissances, produits
   de puissances de 10) et 1.2 (racines : a√b, racines cubiques, produits et quotients de racines) de 11e de l'enseignant.
   Même mécanisme que Fonctions (FCT11) : une entrée VARX par niveau (f.co = [11], f.only, posée dans src/ch11_no2.js), les
   formes ici (paquet 11o, 11e seule). Niveaux = difficulté (1 = automatisme de l'année, 2 = enchaînement, 3 = niveau de
   l'évaluation) ; chaque niveau mélange les techniques (TECH). Les formes existantes de la notion sont reprises par leur ctx
   (old) : on ne réécrit que ce qui manquait au niveau de l'évaluation. */
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("proba", {
  "erreur": "Liste les faces qui réalisent l'événement : une face qui remplit les deux conditions ne doit compter qu'une fois.",
  "ni-ni": "Les trois choix couvrent toutes les issues et ne se chevauchent pas : leurs probabilités ont pour somme 1.",
  "contraire-evt": "Compte les cartes de l'événement sans compter deux fois une carte qui remplit les deux conditions ; l'événement contraire contient toutes les autres.",
  "capture": "La proportion d'animaux marqués dans la 2e capture est la même que dans toute la population.",
  "incompatibles": "Liste les nombres de A, puis ceux de B ; vérifie s'il y en a dans les deux avant d'additionner.",
  "roue-angle": "La fréquence d'arrêt sur le vert estime la part du tour complet (360°) occupée par le secteur.",
}, { seul: 11 });
indicesForme("denombr", {
  "questionnaire": "Chaque question a 2 réponses possibles, indépendamment des autres : multiplie les choix.",
  "election": "Choisis d'abord le délégué ; il reste un élève de moins pour le suppléant.",
  "des-compte": "Compte dans le tableau les cases dont la somme vaut le nombre demandé.",
  "sequences": "Chaque lancer a 2 issues possibles : multiplie les choix d'un lancer à l'autre.",
  "tenue": "Un choix dans chaque catégorie : multiplie les nombres de choix.",
  "livres": "Pour la 1re place, tous les livres ; pour la 2e, un de moins ; et ainsi de suite.",
  "menu": "Un choix dans chaque catégorie : multiplie les nombres de choix.",
  "file": "Pour la 1re place, toutes les personnes ; pour la 2e, une de moins ; et ainsi de suite.",
  "relais": "Pour le 1er relais, tous les coureurs ; pour le 2e, un de moins ; et ainsi de suite.",
  "code": "Chaque position peut prendre tous les symboles (répétition permise) : multiplie les choix.",
  "pizza": "Un choix dans chaque catégorie : multiplie les nombres de choix.",
  "cadenas": "Chaque molette peut prendre tous les chiffres (répétition permise) : multiplie les choix.",
  "jetons-liste": "Sans remise, il y a un jeton de moins à chaque tirage : multiplie les choix (ou liste-les avec un arbre).",
  "poignees": "Chaque personne serre la main de toutes les autres, mais chaque poignée de main est comptée deux fois ainsi.",
  "podium": "Choisis d'abord la médaille d'or, puis l'argent parmi ceux qui restent, puis le bronze.",
  "seq-k": "Choisis les places des lancers « face » : combien de façons de les placer ?",
  "tournoi-ar": "Compte d'abord les paires d'équipes ; chaque paire joue deux matchs.",
  "code-diff": "Chiffres tous différents : un choix de moins pour chaque nouvelle position.",
  "tournoi": "Chaque équipe affronte toutes les autres, mais chaque match est compté deux fois si on compte équipe par équipe.",
  "nombres-remise": "Avec remise, chaque tirage a autant de choix que le premier : multiplie.",
  "menu-contrainte": "Compte tous les menus possibles, puis enlève ceux qui contiennent le poisson ET la tarte.",
  "diagonales": "Depuis un sommet, on trace une diagonale vers tous les sommets sauf lui et ses deux voisins ; chaque diagonale est comptée deux fois.",
  "complement": "Compte plutôt le contraire (tous les chiffres différents), puis enlève-le du total.",
  "des-ou": "Compte les cases de chaque condition dans le tableau, sans compter deux fois celles qui vérifient les deux.",
  "nombres-sans-remise": "Sans remise, il reste un jeton de moins à chaque tirage : multiplie les choix.",
}, { seul: 11 });
// @chapitre fracadd fracconv fracmul fracops puiss racprop rel sci scicalc — 1. Nombres et opérations de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a));
  const rq = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcdI(n, d) || 1; return [n / g, d / g]; };
  const qa = (x, y) => rq(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), qs = (x, y) => qa(x, [-y[0], y[1]]);
  const qm = (x, y) => rq(x[0] * y[0], x[1] * y[1]), qd = (x, y) => rq(x[0] * y[1], x[1] * y[0]);
  const qv = (x) => x[0] / x[1], qT = (x) => frac(x[0], x[1]), qS = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]);
  const qP = (x) => (x[0] < 0 ? "\\left(" + qT(x) + "\\right)" : qT(x));
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const sD = (v) => (v < 0 ? "(" + D(v) + ")" : "(+" + D(v) + ")"); /* relatif écrit avec son signe, comme dans l'évaluation */
  const TR = (v, m) => ({ v, m });
  /* longue expression coupée aux opérations de premier niveau (\\cdot, +, −) : un morceau de formule par terme, pour que
     la ligne passe à la ligne à 360 px (une formule MathJax ne se coupe pas). */
  const MW = (tex) => { const out = []; let d = 0, cur = ""; for (let k = 0; k < tex.length; k++) { const ch = tex[k]; if (ch === "{" || ch === "(") d++; if (ch === "}" || ch === ")") d--;
      const rest = tex.slice(k); const m = d === 0 && /^ (\\cdot|\\div|\+|-) /.exec(rest); if (m) { out.push(cur + " " + m[1]); cur = ""; k += m[0].length - 1; continue; } cur += ch; }
    out.push(cur); return out.map((x) => M(x.trim())).join(" "); };
  const keep = (value, traps) => { const seen = new Set(), k = (v) => v.toPrecision(8); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 * Math.max(1e-300, Math.min(1, Math.abs(value))) && !seen.has(k(t.v)) && seen.add(k(t.v))); }; /* tolérance relative : très petits nombres */
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [11] }; if (o.canon) x.canon = o.canon; if (o.hint) x.hint = o.hint; /* 04.12 : indice propre à la forme (il était perdu) */ return x; };
  const QF = (q, x, sol, o = {}) => Qv(q, qv(x), sol, Object.assign({ canon: qS(x) }, o)); /* réponse fractionnaire exacte */
  const IRR = " Donne le résultat sous forme de fraction irréductible (ou d'entier).";
  /* forme existante de la notion, choisie par son ctx (générateur du niveau, puis variantes du niveau) */
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [11] }); } return null; };

  // ===================== rel : relatifs décimaux (évaluation 1.1, c, d, h) =====================
  const relSomme = () => { const n = 6, t = []; let s = 0; for (let i = 0; i < n; i++) { const v = (R.rand() < 0.55 ? -1 : 1) * R.int(11, 159) / 10, op = i === 0 ? "+" : pk(["+", "-"]); t.push([op, v]); s += op === "+" ? v : -v; }
    s = r6(s); if (Math.abs(s) < 1 || Number.isInteger(s)) return null;
    const npos = t.filter(([op, v]) => (op === "+" ? v : -v) > 0).length; if (npos < 2 || npos > 4) return null; /* des deux signes */
    const E = t.map(([op, v], i) => (i ? " " + op + " " : "") + sD(v)).join(""), E2 = t.map(([op, v], i) => { const w = op === "+" ? v : -v; return (i ? (w < 0 ? " - " : " + ") : w < 0 ? "-" : "") + D(Math.abs(w)); }).join("");
    const pos = r6(t.reduce((a, [op, v]) => a + Math.max(0, op === "+" ? v : -v), 0)), neg = r6(t.reduce((a, [op, v]) => a + Math.min(0, op === "+" ? v : -v), 0));
    return Qv("Calcule (nombre décimal relatif) : " + MW(E), s, "On supprime les parenthèses (moins devant un négatif = plus) : " + M(E2) + ". Positifs : " + M(D(pos)) + " ; négatifs : " + M(D(neg)) + " ; total " + M(D(s)) + ".",
      { ctx: "dec-somme", guide: [GS("Retire les parenthèses : « − (−a) » devient « + a ». Somme des termes positifs ?", pos, M(D(pos)) + "."), GS("Somme des termes négatifs ?", neg, M(D(neg)) + "."), GS("Résultat ?", s, M(D(pos) + " + (" + D(neg) + ") = " + D(s)) + ".")],
        traps: [TR(r6(t.reduce((a, [, v]) => a + v, 0)), "Un « − » devant une parenthèse change le signe du nombre : " + t.filter(([op]) => op === "-").map(([, v]) => M("-" + sD(v) + " = " + (v < 0 ? "+" : "-") + D(Math.abs(v)))).join(" et ") + ".") /* 05.12 (lecteur critique, n° 4) : exemples tirés de l'énoncé, plus de 7,9 de gabarit */, TR(-s, "Vérifie le signe : compare le total des positifs et celui des négatifs."), TR(r6(pos - neg), "Les négatifs se soustraient : positifs + négatifs.")] }); };
  const relProduit = () => { const P0 = pk([[0.2, 5], [0.25, 4], [0.5, 2], [0.125, 8], [0.4, 25]]), P1 = pk([[100, 0.01], [400, 0.25], [20, 0.5], [0.04, 25], [300, 0.02]]);
    const fs = R.rand() < 0.5 ? [P0[0], P0[1], P1[0], P1[1], pk([3, 6, 30, 0.3, 7])] : [P0[0], P1[0], P0[1], pk([0.5, 2, 5]), P1[1], pk([3, 30, 0.3])];
    const sg = fs.map(() => (R.rand() < 0.5 ? -1 : 1)), v = r6(fs.reduce((a, f, i) => a * f * sg[i], 1)), nneg = sg.filter((x) => x < 0).length; if (!isFinite(v) || Math.abs(v) < 0.01 || Math.abs(v) > 1e5) return null;
    const E = fs.map((f, i) => sD(sg[i] * f)).join(" \\cdot "), av = Math.abs(v), rest = fs.length === 5 ? [fs[4]] : [fs[3], fs[5]]; /* facteurs hors des deux paires */
    return Qv("Calcule sans calculatrice (nombre décimal relatif) : " + MW(E), v, "Signe : " + nneg + " facteur" + (nneg > 1 ? "s" : "") + " négatif" + (nneg > 1 ? "s" : "") + ", donc " + (nneg % 2 ? "négatif" : "positif") + ". Valeur absolue : on groupe les facteurs deux par deux (" + M(D(P0[0]) + " \\cdot " + D(P0[1]) + " = " + D(r6(P0[0] * P0[1]))) + " et " + M(D(P1[0]) + " \\cdot " + D(P1[1]) + " = " + D(r6(P1[0] * P1[1]))) + ") : " + M(D(av)) + ". Résultat " + M(D(v)) + ".",
      { ctx: "dec-produit", guide: [GS("Combien de facteurs négatifs ? (pair → produit positif, impair → négatif)", nneg, nneg + " : produit " + (nneg % 2 ? "négatif" : "positif") + "."), GS("Groupe les facteurs astucieusement : " + M(D(P0[0]) + " \\cdot " + D(P0[1])) + " = ?", r6(P0[0] * P0[1]), M(D(r6(P0[0] * P0[1]))) + "."), GS("Puis " + M(D(P1[0]) + " \\cdot " + D(P1[1])) + " = ?", r6(P1[0] * P1[1]), M(D(r6(P1[0] * P1[1]))) + "."), /* 05.12 (lecteur critique, n° 7) : le 2e regroupement ne tombe plus du ciel */ GS("Valeur absolue du produit : " + M([r6(P0[0] * P0[1]), r6(P1[0] * P1[1])].concat(rest).map(D).join(" \\cdot ")) + " = ?", av, M(D(av)) + "."), GS("Résultat (avec le signe) ?", v, M(D(v)) + ".")],
        traps: [TR(-v, "Tu t'es trompé de signe : compte les facteurs négatifs (un nombre pair donne un produit positif, impair un produit négatif)."), TR(r6(v * 10), "Attention aux virgules : compte les décimales."), TR(r6(v / 10), "Attention aux virgules : compte les décimales.")] }); };
  const relDiv = (hard) => () => { const d = pk(hard ? [0.25, 0.125, 0.04, 0.05, 0.2] : [0.5, 0.25, 0.2, 0.1]), k = hard ? pk([3, 6, 12, 15, 30, 75]) : pk([2, 3, 4, 6, 8]), a = r6(k * (hard ? pk([10, 100, 0.1]) : 10)), sa = pk([-1, 1]), sd = sa === 1 ? -1 : pk([-1, 1]), v = r6((sa * a) / (sd * d));
    if (!Number.isInteger(v) && !hard) return null; if (Math.abs(v) > 1e5 || Math.abs(v) < 1) return null;
    return Qv("Calcule sans calculatrice (nombre " + (Number.isInteger(v) ? "entier" : "décimal") + " relatif) : " + M(sD(sa * a) + " \\div " + sD(sd * d)), v, "Diviser par " + M(D(d)) + ", c'est multiplier par " + M(D(r6(1 / d))) + " : " + M(D(a) + " \\cdot " + D(r6(1 / d)) + " = " + D(Math.abs(v))) + " ; signes " + (sa * sd < 0 ? "contraires : négatif" : "égaux : positif") + " ; résultat " + M(D(v)) + "." /* 02.12 (corrige_valeur#jeu=co) : la réponse finale manquait */,
      { ctx: hard ? "dec-division2" : "dec-division", guide: [GS("Diviser par " + M(D(d)) + " revient à multiplier par quel nombre ?", r6(1 / d), M("1 \\div " + D(d) + " = " + D(r6(1 / d))) + "."), GS("Signe du résultat : 1 si positif, −1 si négatif ?", sa * sd, sa * sd < 0 ? "Signes contraires : négatif." : "Même signe : positif."), GS("Résultat ?", v, M(D(v)) + ".")],
        traps: [TR(r6((sa * a) * (sd * d)), "On divise par " + D(d) + ", on ne multiplie pas : diviser par un nombre plus petit que 1 AGRANDIT."), TR(-v, "Règle des signes : " + (sa * sd < 0 ? "signes contraires → négatif" : "même signe → positif") + ".")] }); };

  // ===================== fracadd : grand dénominateur commun (évaluation 1.1, a, g) =====================
  const PAIRES = [[36, 60], [24, 90], [18, 30], [28, 42], [45, 60], [16, 40], [20, 48], [27, 36], [35, 50], [21, 35]];
  const ppcm = (a, b) => (a * b) / gcdI(a, b);
  const grandPpcm = () => { const [d1, d2] = pk(PAIRES), n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1); if (gcdI(n1, d1) !== 1 || gcdI(n2, d2) !== 1) return null; const L = ppcm(d1, d2), op = pk(["-", "+"]), x = op === "-" ? qs([n1, d1], [n2, d2]) : qa([n1, d1], [n2, d2]);
    if (x[1] === L && R.rand() < 0.3) return null; const a = n1 * (L / d1), b = n2 * (L / d2), raw = op === "-" ? a - b : a + b;
    return QF("Calcule." + IRR + " " + M("\\frac{" + n1 + "}{" + d1 + "} " + op + " \\frac{" + n2 + "}{" + d2 + "}"), x, "Plus petit dénominateur commun : " + M("\\text{ppcm}(" + d1 + " ; " + d2 + ") = " + L) + ". " + M("\\frac{" + a + "}{" + L + "} " + op + " \\frac{" + b + "}{" + L + "} = \\frac{" + raw + "}{" + L + "}" + (x[1] !== L ? " = " + qT(x) : "")) + ".",
      { ctx: "grand-ppcm", guide: [GS("Plus petit dénominateur commun de " + d1 + " et " + d2 + " ?", L, M(L) + " (décompose : " + d1 + " et " + d2 + ")."), GS("Numérateur obtenu sur " + L + " ?", raw, M(a + " " + op + " " + b + " = " + raw) + "."), GS("Résultat simplifié ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(qv(rq(op === "-" ? n1 - n2 : n1 + n2, d1 + d2)), "On n'additionne pas les dénominateurs : on met au même dénominateur."), TR(-qv(x), "Vérifie le signe.")] }); };
  const grandPpcm3 = () => { const D3 = pk([[12, 18, 8], [15, 6, 4], [10, 12, 15], [9, 12, 8], [14, 21, 6], [20, 15, 6]]), ns = D3.map((d) => { let n; do n = R.int(1, d - 1); while (gcdI(n, d) !== 1); return n * (R.rand() < 0.4 ? -1 : 1); });
    const ops = [pk(["+", "-"]), pk(["+", "-"])], fr = ns.map((n, i) => [n, D3[i]]); let x = fr[0]; x = ops[0] === "+" ? qa(x, fr[1]) : qs(x, fr[1]); x = ops[1] === "+" ? qa(x, fr[2]) : qs(x, fr[2]); if (x[0] === 0) return null;
    const L = ppcm(ppcm(D3[0], D3[1]), D3[2]), E = qT(fr[0]) + " " + ops[0] + " " + qP(fr[1]) + " " + ops[1] + " " + qP(fr[2]);
    return QF("Calcule." + IRR + " " + M(E), x, "Dénominateur commun " + M(L) + " ; on transforme chaque fraction, on garde les signes : " + M(E + " = " + qT(x)) + ".",
      { ctx: "grand-ppcm3", guide: [GS("Plus petit dénominateur commun de " + D3.join(", ") + " ?", L, M(L) + "."), GS("Résultat simplifié ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(-qv(x), "« − » devant une fraction négative donne « + » : " + M("- \\left(-\\frac{a}{b}\\right) = +\\frac{a}{b}") + "."), TR(qv(rq(ns[0] + ns[1] + ns[2], D3[0] + D3[1] + D3[2])), "On n'additionne pas les dénominateurs.")] }); };

  // ===================== fracmul : puissance d'une fraction à simplifier, quotient étagé (évaluation 1.1, e, m) =====================
  const puissFrac = () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6]]), k = pk([29, 17, 13, 11, 7, 9, 12, 15]), e = pk([2, 3]), sgn = e === 3 && R.rand() < 0.4 ? -1 : 1, x = rq(sgn * a ** e, b ** e);
    return QF("Calcule." + IRR + " " + M("\\left(" + (sgn < 0 ? "-" : "") + "\\frac{" + a * k + "}{" + b * k + "}\\right)^" + e), x, "On simplifie d'abord : " + M("\\frac{" + a * k + "}{" + b * k + "} = \\frac{" + a + "}{" + b + "}") + " (par " + k + "), puis " + M("\\left(" + (sgn < 0 ? "-" : "") + "\\frac{" + a + "}{" + b + "}\\right)^" + e + " = " + qT(x)) + ".",
      { ctx: "puiss-frac", guide: [GS("Simplifie la fraction " + M("\\frac{" + a * k + "}{" + b * k + "}") + " : numérateur de la fraction irréductible ?", a, M("\\frac{" + a + "}{" + b + "}") + " (on divise par " + k + ")."), GS("Élève à la puissance " + e + " : résultat ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(sgn * a / b, "Tu as simplifié, mais oublié d'élever à la puissance " + e + " : " + M("\\left(\\frac{a}{b}\\right)^" + e + " = \\frac{a^" + e + "}{b^" + e + "}") + "."), sgn < 0 ? TR(-qv(x), "Une puissance impaire d'un nombre négatif est négative.") : null].filter(Boolean) /* 05.12 (lecteur critique, n° 8) : « oubli de la puissance » nommé ; piège « négatif » seulement si la base est négative */ }); };
  const etagee2 = () => { const [A, B, C] = pk([[[45, 8], [27, 4], [16, 15]], [[35, 6], [14, 3], [9, 10]], [[21, 4], [7, 2], [8, 9]], [[28, 9], [7, 3], [3, 8]], [[27, 10], [9, 5], [10, 21]], [[25, 12], [15, 8], [9, 20]]]), w = pk([1, 2, 3]); /* triplets : le quotient se simplifie (5/6, 5/4, 3/2, 4/3, 3/2, 10/9) comme dans l'évaluation */
    const q1 = qd(A, B), pr = qm(q1, C), x = qs([w, 1], pr); if (x[1] > 60 || Math.abs(x[0]) > 200) return null;
    return QF("Calcule." + IRR + " " + M(w + " - \\dfrac{\\frac{" + A[0] + "}{" + A[1] + "}}{\\frac{" + B[0] + "}{" + B[1] + "}} \\cdot \\frac{" + C[0] + "}{" + C[1] + "}"), x, "Le quotient d'abord : " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\cdot \\frac{" + B[1] + "}{" + B[0] + "} = " + qT(q1)) + " ; puis " + M(qT(q1) + " \\cdot \\frac{" + C[0] + "}{" + C[1] + "} = " + qT(pr)) + " ; enfin " + M(w + " - " + qP(pr) + " = " + qT(x)) + ".",
      { ctx: "etagee-prio", guide: [GS("Quotient " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\div \\frac{" + B[0] + "}{" + B[1] + "}") + " (on multiplie par l'inverse) ?", qv(q1), M(qT(q1)) + "."), GS("Multiplie par " + M("\\frac{" + C[0] + "}{" + C[1] + "}") + " :", qv(pr), M(qT(pr)) + "."), GS("Résultat final ?", qv(x), M(w + " - " + qP(pr) + " = " + qT(x)) + ".")],
        traps: [TR(qv(qm(qs([w, 1], q1), C)), "La multiplication passe avant la soustraction : " + w + " − (quotient · fraction)."), TR(qv(qs([w, 1], qm(qm(A, B), C))), "Diviser par une fraction, c'est multiplier par son INVERSE.")] }); };

  // ===================== fracops : décimal et fractions, carré dans une expression (évaluation 1.1, j, k) =====================
  const decFrac = () => { const a = pk([2.5, 1.5, 0.75, 1.25, 3.5, 0.6]), A = pk([[90, 24], [35, 14], [27, 18], [40, 15], [33, 22]]), B = pk([[75, 16], [5, 4], [9, 8], [10, 3], [15, 8]]), op = pk(["-", "+"]);
    const ad = rq(Math.round(a * 100), 100), qq = qd(rq(A[0], A[1]), rq(B[0], B[1])), x = op === "-" ? qs(ad, qq) : qa(ad, qq); if (x[1] > 48 || x[0] === 0) return null;
    return QF("Calcule." + IRR + " " + M(D(a) + " " + op + " \\frac{" + A[0] + "}{" + A[1] + "} \\div \\frac{" + B[0] + "}{" + B[1] + "}"), x, M(D(a) + " = " + qT(ad)) + " ; la division d'abord : " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\cdot \\frac{" + B[1] + "}{" + B[0] + "} = " + qT(qq)) + " ; puis " + M(qT(ad) + " " + op + " " + qT(qq) + " = " + qT(x)) + ".",
      { ctx: "dec-frac", guide: [GS("Écris " + M(D(a)) + " en fraction : dénominateur de la fraction irréductible ?", ad[1], M(D(a) + " = " + qT(ad)) + "."), GS("Calcule d'abord la division (priorité) :", qv(qq), M(qT(qq)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(qv(qd(op === "-" ? qs(ad, rq(A[0], A[1])) : qa(ad, rq(A[0], A[1])), rq(B[0], B[1]))), "La division passe avant " + (op === "-" ? "la soustraction" : "l'addition") + "."), TR(qv(op === "-" ? qs(ad, qm(rq(A[0], A[1]), rq(B[0], B[1]))) : qa(ad, qm(rq(A[0], A[1]), rq(B[0], B[1])))), "Diviser par une fraction, c'est multiplier par son inverse.")] }); };
  const carreDiv = () => { const a = pk([[1, 2], [1, 3], [2, 3], [3, 4]]), b = pk([[3, 4], [5, 6], [2, 3], [1, 2]]), c = pk([[5, 3], [1, 6], [3, 2], [5, 4]]), d = pk([[11, 6], [5, 3], [7, 4], [3, 8], [5, 2]]);
    const df = qs(b, c), sq = qm(df, df), dv = qd(sq, d), x = qa(a, dv); if (df[0] === 0 || x[1] > 80) return null;
    return QF("Calcule." + IRR + " " + M(qT(a) + " + \\left(" + qT(b) + " - " + qT(c) + "\\right)^2 \\div " + qT(d)), x, "Parenthèse : " + M(qT(b) + " - " + qT(c) + " = " + qT(df)) + " ; carré : " + M(qT(sq)) + " ; division : " + M(qT(sq) + " \\cdot " + qT([d[1], d[0]]) + " = " + qT(dv)) + " ; enfin " + M(qT(a) + " + " + qT(dv) + " = " + qT(x)) + ".",
      { ctx: "carre-div", guide: [GS("Parenthèse d'abord :", qv(df), M(qT(df)) + "."), GS("Son carré ?", qv(sq), M(qT(sq)) + " (positif)."), GS("Divise par " + M(qT(d)) + " :", qv(dv), M(qT(dv)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(qv(qa(a, qd(qm(df, [2, 1]), d))), "Le carré n'est pas le double : " + M("\\left(" + qT(df) + "\\right)^2 = " + qT(sq)) + "."), TR(qv(qa(a, qd(qm(sq, [-1, 1]), d))), "Un carré est toujours positif.")] }); };

  // ===================== fracconv : pourcentages, décimaux et périodiques mêlés (évaluation 1.1, f, j, l) =====================
  const pctDec = () => { const p = pk([45, 15, 35, 12, 8, 65, 24]), dd = pk([0.075, 0.025, 0.15, 0.125, 0.05, 0.375]), x = qa(rq(p, 100), rq(Math.round(dd * 1000), 1000));
    return QF("Calcule." + IRR + " " + M(p + "\\,\\% + " + D(dd)), x, M(p + "\\,\\% = " + D(p / 100)) + " ; " + M(D(p / 100) + " + " + D(dd) + " = " + D(r6(p / 100 + dd)) + " = " + qT(x)) + ".",
      { ctx: "pct-dec", guide: [GS("Écris " + M(p + "\\,\\%") + " en nombre décimal :", p / 100, M(D(p / 100)) + "."), GS("Somme (décimal) ?", r6(p / 100 + dd), M(D(r6(p / 100 + dd))) + "."), GS("En fraction irréductible :", qv(x), M(qT(x)) + ".")],
        traps: [TR(r6(p + dd), M(p + "\\,\\%") + " vaut " + D(p / 100) + ", pas " + p + "."), TR(r6(p / 10 + dd), M(p + "\\,\\% = \\frac{" + p + "}{100}") + ".")] }); };
  const PER = [[[11, 3], "3{,}\\overline{6}"], [[13, 3], "4{,}\\overline{3}"], [[8, 3], "2{,}\\overline{6}"], [[4, 3], "1{,}\\overline{3}"], [[5, 3], "1{,}\\overline{6}"], [[7, 3], "2{,}\\overline{3}"], [[2, 3], "0{,}\\overline{6}"], [[1, 3], "0{,}\\overline{3}"], [[10, 9], "1{,}\\overline{1}"], [[7, 9], "0{,}\\overline{7}"]];
  const perPct = () => { const [f, t] = pk(PER.slice(0, 6)), p = pk([20, 30, 15, 60, 75, 45]), dd = pk([0.75, 0.25, 0.5, 1.5, 0.2]), op = pk(["+", "-"]), pr = qm(f, rq(p, 100)), x = op === "+" ? qa(pr, rq(Math.round(dd * 100), 100)) : qs(pr, rq(Math.round(dd * 100), 100));
    if (x[1] > 60) return null;
    return QF("Calcule." + IRR + " " + M(t + " \\cdot " + p + "\\,\\% " + op + " " + D(dd)), x, M(t + " = " + qT(f)) + ", " + M(p + "\\,\\% = " + qT(rq(p, 100))) + " ; produit " + M(qT(pr)) + " ; " + M(qT(pr) + " " + op + " " + qT(rq(Math.round(dd * 100), 100)) + " = " + qT(x)) + ".",
      { ctx: "per-pct", guide: [GS("Écris " + M(t) + " en fraction : numérateur sur " + f[1] + " ?", f[0], M(t + " = " + qT(f)) + " (" + M("x = " + t) + " ; " + M("10x - x = \\ldots") + ")."), GS("Multiplie par " + M(p + "\\,\\% = " + qT(rq(p, 100))) + " :", qv(pr), M(qT(pr)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
        traps: [TR(qv(op === "+" ? qa(qm(rq(Math.round(qv(f) * 10), 10), rq(p, 100)), rq(Math.round(dd * 100), 100)) : qs(qm(rq(Math.round(qv(f) * 10), 10), rq(p, 100)), rq(Math.round(dd * 100), 100))), "Le nombre est périodique : " + M(t) + " n'est pas " + D(Math.round(qv(f) * 10) / 10) + " ; écris-le en fraction.")] }); };
  const perQuot = () => { let a, b, c; do { [a, b, c] = [pk(PER), pk(PER), pk(PER.slice(3, 8))]; } while (a === b || qv(a[0]) <= qv(b[0]));
    const x = qd(qs(a[0], b[0]), c[0]); if (x[1] > 30) return null;
    return QF("Calcule." + IRR + " " + M("\\dfrac{" + a[1] + " - " + b[1] + "}{" + c[1] + "}"), x, M(a[1] + " = " + qT(a[0])) + ", " + M(b[1] + " = " + qT(b[0])) + ", " + M(c[1] + " = " + qT(c[0])) + " ; " + M("\\dfrac{" + qT(qs(a[0], b[0])) + "}{" + qT(c[0]) + "} = " + qT(x)) + ".",
      { ctx: "per-quot", guide: [GS("Écris " + M(a[1]) + " en fraction irréductible :", qv(a[0]), M(a[1] + " = " + qT(a[0])) + " (avec " + M("x = " + a[1]) + ", " + M("10x - x") + " est entier)."), GS("Écris " + M(b[1]) + " en fraction irréductible :", qv(b[0]), M(b[1] + " = " + qT(b[0])) + "."), GS("Numérateur : " + M(qT(a[0]) + " - " + qT(b[0])) + " = ?", qv(qs(a[0], b[0])), M(qT(qs(a[0], b[0]))) + "."), GS("Écris " + M(c[1]) + " en fraction irréductible :", qv(c[0]), M(c[1] + " = " + qT(c[0])) + "."), GS("Quotient " + M("\\dfrac{" + qT(qs(a[0], b[0])) + "}{" + qT(c[0]) + "}") + " ?", qv(x), M(qT(x)) + ".")] /* 05.12 (lecteur critique, n° 7) : une étape par nombre périodique */,
        traps: [TR(r6((Math.round(qv(a[0]) * 10) / 10 - Math.round(qv(b[0]) * 10) / 10) / (Math.round(qv(c[0]) * 10) / 10)), "Les nombres sont périodiques : passe par les fractions, pas par des décimaux arrondis."), TR(qv(qm(qs(a[0], b[0]), c[0])), "Diviser par une fraction, c'est multiplier par son inverse.")] }); };

  // ===================== puiss : exposants relatifs, puissances de 10 (évaluation 1.1, b, i, p) =====================
  const expoBase = () => { const b = pk([2, 3, 5, 7]), a = -R.int(20, 50), m = R.int(5, 12), k = pk([2, 3, 4]), c = -R.int(5, 15), d = -R.int(3, 12), e = a + m * k - (c + d);
    return Qv("Complète : " + M("\\dfrac{" + b + "^{" + a + "} \\cdot (" + b + "^{" + m + "})^{" + k + "}}{" + b + "^{" + c + "} \\cdot " + b + "^{" + d + "}} = " + b + "^{\\square}") + ". Quel est l'exposant ?", e,
      "Numérateur : " + M(b + "^{" + a + " + " + m * k + "} = " + b + "^{" + (a + m * k) + "}") + " ; dénominateur : " + M(b + "^{" + (c + d) + "}") + " ; quotient : " + M(b + "^{" + (a + m * k) + " - (" + (c + d) + ")} = " + b + "^{" + e + "}") + ".",
      { ctx: "expo-relatifs", guide: [GS("Puissance de puissance : " + M("(" + b + "^{" + m + "})^{" + k + "} = " + b + "^{\\square}") + " ?", m * k, M(m + " \\cdot " + k + " = " + m * k) + "."), GS("Exposant du numérateur ?", a + m * k, M(a + " + " + m * k + " = " + (a + m * k)) + "."), GS("Exposant du dénominateur ?", c + d, M(c + " + (" + d + ") = " + (c + d)) + "."), GS("Exposant final (numérateur − dénominateur) ?", e, M((a + m * k) + " - (" + (c + d) + ") = " + e) + ".")],
        traps: [TR(a + m + k - (c + d), "Puissance de puissance : on MULTIPLIE les exposants."), TR(a + m * k + c + d, "Diviser : on SOUSTRAIT l'exposant du dénominateur (attention aux « − − »)."), TR(a + m * k - c + d, "Tu n'as soustrait qu'un des exposants du dénominateur : soustrais leur somme en entier (attention aux « − − »).")] }); };
  const prodDix = () => { const n = R.int(5, 12), m = pk([2 * n, n + R.int(2, 6), n - R.int(2, 4)]), e = n - m;
    return Qv("Complète : " + M("\\dfrac{2^{" + n + "} \\cdot 5^{" + n + "}}{10^{" + m + "}} = 10^{\\square}") + ". Quel est l'exposant ?", e, M("2^{" + n + "} \\cdot 5^{" + n + "} = (2 \\cdot 5)^{" + n + "} = 10^{" + n + "}") + " ; " + M("\\frac{10^{" + n + "}}{10^{" + m + "}} = 10^{" + e + "}") + ".",
      { ctx: "dix-produit", guide: [GS("Même exposant : " + M("2^{" + n + "} \\cdot 5^{" + n + "} = 10^{\\square}") + " ?", n, M("(2 \\cdot 5)^{" + n + "} = 10^{" + n + "}") + "."), GS("Exposant final ?", e, M(n + " - " + m + " = " + e) + ".")],
        traps: [TR(2 * n - m, "On n'additionne pas les exposants de bases différentes : " + M("2^{" + n + "} \\cdot 5^{" + n + "} = 10^{" + n + "}") + "."), TR(n + m, "Diviser : on SOUSTRAIT les exposants.")] }); };
  const dixMix = () => { const a = -R.int(2, 4), b = -R.int(2, 5), c = -R.int(8, 15), k = R.int(3, 9), d = -R.int(5, 12), f = R.int(10, 18), g = -R.int(3, 7), h = 2;
    const num = a * b + c + k, den = d + f + g * h, e = num - den;
    return Qv("On pose " + M("A =") + " " + MW("(10^{" + a + "})^{" + b + "} \\cdot 2^{" + k + "} \\cdot 10^{" + c + "} \\cdot 5^{" + k + "}") + " et " + M("B = 10^{" + d + "} \\cdot 10^{" + f + "} \\cdot (10^{" + g + "})^{" + h + "}") + ". Complète : " + M("\\dfrac{A}{B} = 10^{\\square}") + ". Quel est l'exposant ?", e,
      "Numérateur : " + M("10^{" + a * b + "} \\cdot 10^{" + c + "} \\cdot 10^{" + k + "} = 10^{" + num + "}") + " (car " + M("2^{" + k + "} \\cdot 5^{" + k + "} = 10^{" + k + "}") + ") ; dénominateur : " + M("10^{" + den + "}") + " ; " + M("10^{" + num + " - (" + den + ")} = 10^{" + e + "}") + ".",
      { ctx: "dix-mix", guide: [GS(M("(10^{" + a + "})^{" + b + "} = 10^{\\square}") + " ?", a * b, M(a + " \\cdot (" + b + ") = " + a * b) + "."), GS("Exposant du numérateur (avec " + M("2^{" + k + "} \\cdot 5^{" + k + "} = 10^{" + k + "}") + ") ?", num, M(num) + "."), GS("Exposant du dénominateur ?", den, M(d + " + " + f + " + (" + g * h + ") = " + den) + "."), GS("Exposant final ?", e, M(num + " - (" + den + ") = " + e) + ".")],
        traps: [TR(num + den, "Diviser : on soustrait l'exposant du dénominateur."), TR(-a * b + c + k - den, "Tu t'es trompé de signe : moins par moins donne plus.")] }); };

  // ===================== scicalc : longs produits, quotient (évaluation 1.1, n, q) =====================
  const sciNorm = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [r6(v / 10 ** e), e]; };
  const sciT = (v) => { const [m, e] = sciNorm(v); return D(m) + " \\cdot 10^{" + e + "}"; };
  const longProd = () => { const fac = pk([[0.004, 25], [0.002, 50], [0.008, 125], [0.04, 2.5], [0.005, 2]]), big = pk([300000, 20000, 6000, 400000]), es = [-R.int(8, 14), R.int(5, 10), -R.int(4, 9), -R.int(10, 16)];
    const man = r6(fac[0] * fac[1] * big), tot = es.reduce((a, b) => a + b, 0), v = man * 10 ** tot, [m, e] = sciNorm(man), E = e + tot;
    const T = D(fac[0]) + " \\cdot 10^{" + es[0] + "} \\cdot " + D(fac[1]) + " \\cdot 10^{" + es[1] + "} \\cdot 10^{" + es[2] + "} \\cdot " + D(big) + " \\cdot 10^{" + es[3] + "}";
    return Object.assign(Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : " + MW(T), v, "Les nombres : " + M(D(fac[0]) + " \\cdot " + D(fac[1]) + " \\cdot " + D(big) + " = " + D(man) + " = " + D(m) + " \\cdot 10^{" + e + "}") + " ; les puissances : " + M("10^{" + tot + "}") + " ; résultat " + M(D(m) + " \\cdot 10^{" + E + "}") + ".",
      { ctx: "long-produit", guide: [GS("Produit des nombres sans puissance de 10 ?", man, M(D(fac[0]) + " \\cdot " + D(fac[1]) + " \\cdot " + D(big) + " = " + D(man)) + "."), GS("Somme des exposants des puissances de 10 ?", tot, M(es.join(" + ").replace(/\+ -/g, "- ") + " = " + tot) + "."), GS("Exposant final, une fois " + M(D(man)) + " écrit " + M(D(m) + " \\cdot 10^{" + e + "}") + " ?", E, M(e + " + (" + tot + ") = " + E) + ".")],
        traps: [TR(m * 10 ** tot, "Tu as écrit " + D(m) + " à la place de " + D(man) + " sans corriger l'exposant : " + D(man) + " n'est pas entre 1 et 10.") /* 05.12 (lecteur critique, n° 9) */, TR(m * 10 ** (E + 1), "Recompte les exposants.")] }), { canon: String(m).replace(".", ",") + "*10^" + E }); };
  const sciQuot = () => { const [A, Bn] = pk([[[8100, -6, 0.028], [0.7, 0.18]], [[6400, -5, 0.015], [0.8, 0.12]], [[3600, -4, 0.021], [0.6, 0.35]], [[4800, -6, 0.025], [0.4, 0.15]]]), p = R.int(4, 7), k = R.int(4, 6), s = R.int(3, 7), t = R.int(5, 9); /* nombres appariés : quotient rond (1800, 1000, 360, 2000) */
    const nm = r6(A[0] * A[2]), dn = r6(Bn[0] * Bn[1]), eN = A[1] + p * k, eD = s * 5 - (-t), man = nm / dn, tot = eN - eD; if (!isFinite(man)) return null;
    const [m, e] = sciNorm(man); if (String(m).length > 6) return null; const E = e + tot;
    const TA = D(A[0]) + " \\cdot 10^{" + A[1] + "} \\cdot " + D(A[2]) + " \\cdot (10^{-" + p + "})^{-" + k + "}", TB = D(Bn[0]) + " \\cdot " + D(Bn[1]) + " \\cdot (10^{" + s + "})^{5} \\div 10^{-" + t + "}";
    return Object.assign(Qv("Calcule sans calculatrice " + M("\\dfrac{A}{B}") + " et donne le résultat en notation scientifique, avec " + M("A =") + " " + MW(TA) + " et " + M("B =") + " " + MW(TB) + ".", man * 10 ** tot, "Nombres : " + M("\\frac{" + D(nm) + "}{" + D(dn) + "} = " + D(r6(man))) + " ; puissances : numérateur " + M("10^{" + eN + "}") + ", dénominateur " + M("10^{" + (s * 5) + "} \\div 10^{-" + t + "} = 10^{" + eD + "}") + " ; " + M("10^{" + tot + "}") + ". Résultat " + M(D(m) + " \\cdot 10^{" + E + "}") + ".",
      { ctx: "sci-quotient", guide: [GS("Quotient des nombres sans puissance de 10 " + M("\\frac{" + D(nm) + "}{" + D(dn) + "}") + " ?", r6(man), M(D(r6(man))) + "."), GS("Exposant de 10 au numérateur ?", eN, M(A[1] + " + " + p * k + " = " + eN) + "."), GS("Exposant de 10 au dénominateur ?", eD, M(s * 5 + " - (-" + t + ") = " + eD) + "."), GS("Exposant final de la notation scientifique ?", E, M(E) + ".")],
        traps: [TR(m * 10 ** (eN + eD + e), "Le dénominateur divise : on SOUSTRAIT son exposant."), TR(m * 10 ** (A[1] - p * k - eD + e), M("(10^{-" + p + "})^{-" + k + "} = 10^{" + p * k + "}") + " : moins par moins.")] }), { canon: String(m).replace(".", ",") + "*10^" + E }); };

  // ===================== racprop : produits / quotients de racines (évaluation 1.2, Q5 C, D, E) =====================
  const rT = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k === -1 ? "-" : k) + "\\sqrt{" + m + "}");
  const sqf = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
  const rationaliser = () => { const [a, p, q] = pk([[24, 2, 6], [12, 3, 6], [18, 2, 6], [30, 5, 15], [20, 5, 10], [15, 3, 15], [14, 7, 14], [10, 2, 10]]), n = (a * a * p) / q; if (!Number.isInteger(n)) return null;
    const [k, m] = sqf(n), val = a * Math.sqrt(p / q), num = a * a * p * q; /* a√(pq) / q */
    return Qv("Écris " + M("\\dfrac{" + a + "\\sqrt{" + p + "}}{\\sqrt{" + q + "}}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", val,
      "On multiplie en haut et en bas par " + M("\\sqrt{" + q + "}") + " : " + M("\\dfrac{" + a + "\\sqrt{" + p * q + "}}{" + q + "}") + " ; " + M("\\sqrt{" + p * q + "} = " + rT(sqf(p * q)[0], sqf(p * q)[1])) + ", donc " + M("\\dfrac{" + a * sqf(p * q)[0] + "\\sqrt{" + sqf(p * q)[1] + "}}{" + q + "} = " + rT(k, m)) + ".",
      { ctx: "rationaliser", radical: true, canon: k + "√" + m,
        guide: [GS("Multiplie en haut et en bas par " + M("\\sqrt{" + q + "}") + " : nombre sous la racine du numérateur ?", p * q, M(p + " \\cdot " + q + " = " + p * q) + "."), GSR("Simplifie " + M("\\dfrac{" + a + "\\sqrt{" + p * q + "}}{" + q + "}") + " :", val, M(rT(k, m)) + ".")],
        traps: [TR(a * Math.sqrt(p * q), "Après avoir multiplié par " + M("\\sqrt{" + q + "}") + ", le dénominateur vaut " + q + " : divise."), TR(val * Math.sqrt(q), "Il ne reste pas de racine au dénominateur.")] }); };
  const prodQuot = () => { const c = pk([[6, 14, 48, 90, 6, 72, 2, 7], [3, 10, 12, 30, 5, 8, 1, 6], [5, 6, 10, 21, 7, 5, 1, 2], [2, 15, 27, 20, 3, 5, 1, 12]]); const [k1, a, b, cc, d, e, k2, f] = c;
    const val = (k1 * Math.sqrt(a) * Math.sqrt(b) * Math.sqrt(cc)) / (Math.sqrt(d) * Math.sqrt(e) * k2 * Math.sqrt(f)), R2 = r6(val * val); const r = rq(Math.round(R2 * 1e4), 1e4); if (r[1] !== 1) return null; const [k, m] = sqf(r[0]);
    return Qv("Écris " + M("\\dfrac{" + k1 + "\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "} \\cdot \\sqrt{" + cc + "}}{\\sqrt{" + d + "} \\cdot \\sqrt{" + e + "} \\cdot " + (k2 === 1 ? "" : k2) + "\\sqrt{" + f + "}}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", val,
      "On regroupe tout sous une seule racine : " + M((k2 === 1 ? k1 : "\\frac{" + k1 + "}{" + k2 + "}") + "\\sqrt{\\frac{" + a + " \\cdot " + b + " \\cdot " + cc + "}{" + d + " \\cdot " + e + " \\cdot " + f + "}} = " + rT(k, m)) + ".",
      { ctx: "prod-quot", radical: true, canon: k + "√" + m,
        guide: [GS("Quotient des produits sous les racines " + M("\\frac{" + a * b * cc + "}{" + d * e * f + "}") + " ?", r6((a * b * cc) / (d * e * f)), M(D(r6((a * b * cc) / (d * e * f)))) + "."), GSR("Résultat (avec le coefficient " + M(k2 === 1 ? String(k1) : "\\frac{" + k1 + "}{" + k2 + "}") + ") ?", val, M(rT(k, m)) + ".")],
        traps: [TR(r6(val * val), "Tu as élevé au carré : le résultat garde une racine."), TR(val / k1 * k2, "N'oublie pas les coefficients devant les racines.")] }); };

  // ===================== niveaux (formes existantes par ctx + formes nouvelles) =====================
  /* 05.12 (lecteur critique, calibrage ch. 1, n° 10) : niveaux 3 qui recopiaient le niveau 2 (réservoir, 2ⁿ · 5ⁿ, fraction
     manquante) : une forme vraiment plus riche par niveau 3 (deux règles enchaînées ou problème à l'envers). */
  const reservoirInv = () => { const [p1, q1] = pk([[1, 3], [1, 4], [2, 5], [1, 5], [3, 8]]), [p2, q2] = pk([[1, 2], [1, 3], [3, 4], [2, 3], [3, 5]]), f1 = qs([1, 1], [p1, q1]), rest = qm(f1, qs([1, 1], [p2, q2]));
    const V = pk([120, 240, 300, 360, 480, 600]), v = qv(rest) * V; if (!Number.isInteger(v) || !Number.isInteger(V * qv(f1))) return null;
    const x = pk([["Un réservoir de mazout", "on en utilise", "L", "litres", "il"], ["Une citerne d'eau de pluie", "on en utilise", "L", "litres", "elle"], ["Un tonneau de jus de pomme", "on en vend", "L", "litres", "il"]]);
    return Qv(x[0] + " est plein. Au premier mois, " + x[1] + " " + M(qT([p1, q1])) + " ; au deuxième, " + x[1] + " " + M(qT([p2, q2])) + " de ce qui reste. Il reste alors " + M(v) + " " + x[2] + ". Combien de " + x[3] + " contenait-" + x[4] + " au départ ?", V,
      "Après le 1er mois, il reste " + M(qT(f1)) + " du contenu ; après le 2e, " + M(qT(f1) + " \\cdot " + qT(qs([1, 1], [p2, q2])) + " = " + qT(rest)) + ". Donc " + M(qT(rest) + " \\cdot V = " + v) + " et " + M("V = " + v + " \\div " + qT(rest) + " = " + V) + " " + x[2] + ".",
      { ctx: "reservoir-inv", guide: [GS("Fraction du contenu qui reste après le 1er mois (fraction acceptée) ?", qv(f1), M("1 - " + qT([p1, q1]) + " = " + qT(f1)) + "."), GS("Fraction qui reste après le 2e mois (fraction acceptée) ?", qv(rest), M(qT(f1) + " \\cdot \\left(1 - " + qT([p2, q2]) + "\\right) = " + qT(rest)) + "."), GS(M(qT(rest)) + " du contenu valent " + M(v) + " " + x[2] + ". Contenu de départ ?", V, M(v + " \\div " + qT(rest) + " = " + V) + " " + x[2] + ".")],
        traps: [TR(r6(v / (1 - p1 / q1 - p2 / q2)), "La 2e fraction porte sur ce qui reste après le 1er mois, pas sur le contenu de départ."), TR(r6(v * qv(rest)), "Le contenu de départ est plus grand que ce qui reste : on divise par la fraction restante."), TR(r6(v / qv(f1)), "Il faut tenir compte des deux mois.")] }); };
  const prodDix3 = () => { const [a, b, p] = pk([[4, 25, 2], [25, 4, 2], [20, 5, 2], [8, 125, 3], [125, 8, 3], [50, 2, 2]]), n = R.int(3, 7), m = R.int(2, 3 * n), e = p * n - m;
    if (e === 0 || e === n - m) return null;
    return Qv("Complète : " + M("\\dfrac{" + a + "^{" + n + "} \\cdot " + b + "^{" + n + "}}{10^{" + m + "}} = 10^{\\square}") + ". Quel est l'exposant ?", e,
      M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "} = (" + a + " \\cdot " + b + ")^{" + n + "} = " + a * b + "^{" + n + "} = (10^{" + p + "})^{" + n + "} = 10^{" + p * n + "}") + " ; " + M("\\frac{10^{" + p * n + "}}{10^{" + m + "}} = 10^{" + e + "}") + ".",
      { ctx: "dix-produit3", guide: [GS("Même exposant : " + M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "} = (" + a + " \\cdot " + b + ")^{" + n + "}") + ". Et " + M(a * b + " = 10^{\\square}") + " ?", p, M(a * b + " = 10^{" + p + "}") + "."), GS("Puissance d'une puissance : " + M("(10^{" + p + "})^{" + n + "} = 10^{\\square}") + " ?", p * n, M(p + " \\cdot " + n + " = " + p * n) + "."), GS("Exposant final ?", e, M(p * n + " - " + m + " = " + e) + ".")],
        traps: [TR(n - m, M(a * b + " = 10^{" + p + "}") + ", pas 10 : " + M("(" + a + " \\cdot " + b + ")^{" + n + "} = 10^{" + p * n + "}") + "."), TR(p * n + m, "Diviser : on SOUSTRAIT les exposants."), TR(p + n - m, "Puissance d'une puissance : on MULTIPLIE les exposants.")] }); };
  const manquantNeg = () => { const [b, e] = pk([[6, 4], [5, 3], [8, 6], [9, 6], [10, 4], [12, 8], [4, 10], [6, 9]]), a = R.int(1, b - 1), c = R.int(1, e - 1); if (gcdI(a, b) !== 1 || gcdI(c, e) !== 1) return null;
    const x = qa([a, b], [c, e]), L = ppcm(b, e);
    return QF("Quelle fraction faut-il soustraire de " + M(qT([a, b])) + " pour obtenir " + M(qT([-c, e])) + " ?" + IRR, x, M(qT([a, b]) + " - x = " + qT([-c, e])) + ", donc " + M("x = " + qT([a, b]) + " - \\left(" + qT([-c, e]) + "\\right) = " + qT([a, b]) + " + " + qT([c, e]) + " = " + qT(x)) + ". Vérification : " + M(qT([a, b]) + " - " + qT(x) + " = " + qT([-c, e])) + ".",
      { ctx: "manquant-neg", guide: [GS("On cherche " + M("x") + " tel que " + M(qT([a, b]) + " - x = " + qT([-c, e])) + ". Le résultat est négatif : " + M("x") + " est-il plus grand (1) ou plus petit (0) que " + M(qT([a, b])) + " ?", 1, "Plus grand : on retire plus que " + M(qT([a, b])) + "."), GS("Plus petit dénominateur commun de " + b + " et " + e + " ?", L, M(L) + "."), GS(M("x = " + qT([a, b]) + " - \\left(" + qT([-c, e]) + "\\right)") + " = ? (fraction irréductible)", qv(x), M(qT(x)) + ".")],
        traps: [TR(qv(qs([a, b], [c, e])), "Le résultat est négatif : il faut retirer PLUS que " + M(qT([a, b])) + "."), TR(-qv(x), "On soustrait une quantité : vérifie le signe de ta réponse."), TR(qv(rq(a + c, b + e)), "On n'additionne pas les dénominateurs.")] }); };
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = {};
  const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv); /* jamais null (build) */ }); };
  globalThis.NO11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  add("rel", 1, [old("rel", 1, ["addition"]), old("rel", 1, ["moins-negatif"]), old("rel", 1, ["produit"]), old("rel", 1, ["division"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("rel", 2, [old("rel", 3, ["fraction-rel", "crochets"]), old("rel", 3, ["moyenne", "valeur-x"]), relDiv(false), relSomme, old("rel", 3, ["puiss-prio", "gauche-droite"])]);
  add("rel", 3, [relSomme, relProduit, relDiv(true), old("rel", 3, ["crochets", "valeur-x"])]);
  add("fracadd", 1, [old("fracadd", 1, ["meme"]), old("fracadd", 1, ["multiple"]), old("fracadd", 1, ["entier"]), old("fracadd", 2, ["ppcm"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("fracadd", 2, [grandPpcm, old("fracadd", 2, ["negatif"]), old("fracadd", 2, ["trois"]), old("fracadd", 2, ["erreur"]), old("fracadd", 2, ["budget", "pied", "jardin"]), old("fracadd", 3, ["manquant"]), old("fracadd", 3, ["parmoins"])]);
  add("fracadd", 3, [grandPpcm, grandPpcm3, old("fracadd", 3, ["rel3"]), old("fracadd", 3, ["parmoins"]), manquantNeg]); /* 05.12 : « manquant » reste au niveau 2 */
  add("fracmul", 1, [old("fracmul", 1, ["produit"]), old("fracmul", 1, ["entierx"]), old("fracmul", 2, ["division", "parentier"]), old("fracmul", 2, ["recette", "bouteilles", "ruban"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("fracmul", 2, [old("fracmul", 2, ["signes"]), old("fracmul", 2, ["erreur"]), old("fracmul", 3, ["priofrac"]), old("fracmul", 3, ["heritage"]), old("fracmul", 3, ["etagee"]), puissFrac]);
  add("fracmul", 3, [puissFrac, etagee2, old("fracmul", 3, ["parendiv"]), old("fracmul", 3, ["heritage"])]);
  add("fracops", 1, [old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier"]), old("fracops", 2, ["priorite"]), old("fracops", 3, ["carre"])]);
  add("fracops", 2, [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), decFrac]);
  add("fracops", 3, [decFrac, carreDiv, old("fracops", 3, ["fraction-etagee"]), reservoirInv]); /* 05.12 : le réservoir direct reste au niveau 2 */
  add("fracconv", 1, [old("fracconv", 1, ["f2d"]), old("fracconv", 1, ["d2f"]), old("fracconv", 1, ["p2d"]), old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["per1"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("fracconv", 2, [old("fracconv", 2, ["compare"]), old("fracconv", 3, ["permixte", "per2"]), old("fracconv", 3, ["pdefrac"]), pctDec, old("fracconv", 3, ["soldes"])]);
  add("fracconv", 3, [perPct, perQuot, pctDec, old("fracconv", 3, ["soldes"])]);
  add("puiss", 1, [old("puiss", 1, ["prod", "pp"]), old("puiss", 1, ["quot"]), old("puiss", 1, ["signe"]), old("puiss", 2, ["negexp"]), old("puiss", 2, ["quotneg"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("puiss", 2, [old("puiss", 2, ["dix"]), old("puiss", 2, ["erreur"]), old("puiss", 2, ["astuce"]), old("puiss", 3, ["mix"]), old("puiss", 3, ["fracneg", "sommeneg"]), old("puiss", 3, ["decomp"]), prodDix]);
  add("puiss", 3, [expoBase, dixMix, prodDix3, old("puiss", 3, ["sommeneg", "fracneg"])]); /* 05.12 : 2ⁿ · 5ⁿ reste au niveau 2 */
  add("sci", 1, [old("sci", 1, ["grand"]), old("sci", 1, ["petit"]), old("sci", 1, ["versdec"]), old("sci", 1, ["dist", "cheveu", "virus", "pop", "bacterie", "lune", "coeur"]), old("sci", 2, ["comparer"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("sci", 2, [old("sci", 2, ["renorm"]), old("sci", 2, ["mg", "nm", "um"]), old("sci", 2, ["km6", "dist-km"]), old("sci", 3, ["renorm-petit"]), old("sci", 3, ["cm2", "km2", "mm2"]), old("sci", 3, ["somme"])]);
  add("sci", 3, [old("sci", 3, ["conv-renorm"]), old("sci", 3, ["km3", "cm3", "dm3"]), ...(globalThis.SCI_N3 ? [SCI_N3.feuille, SCI_N3.cheveu, SCI_N3.plusGrand, SCI_N3.coeurAn] : [])]); /* 17.12 (/contenu) : + les 4 problèmes du N3 de 10e (convertir, puis notation scientifique ; paquet 10p, plus haut) : 6 formes */ /* 16.12 soir (commentaire de l enseignant sci-3-az1pj9, renorm-petit « pas niveau 3, 2 au max ») : renormaliser, additionner, convertir une aire = calculs nus, déjà au N2 ; N3 = conversions de volume (cube de la puissance) et conversion + renormalisation */ /* 06.12 (ref_co) : renorm-petit (facteur < 1, exposant à diminuer) rétabli à côté de conv-renorm : 3 techniques au niveau 3 */
  add("scicalc", 1, [old("scicalc", 1, ["prod"]), old("scicalc", 1, ["quot"]), old("scicalc", 1, ["prod-renorm"]), old("scicalc", 2, ["prodneg", "carre"])]); /* 11.12 (grille, « N1 mâché ») : N1 = une règle, méthode dite ; formes à deux règles ou à erreur au N2 */
  add("scicalc", 2, [old("scicalc", 2, ["quot-renorm"]), old("scicalc", 2, ["erreur"]), old("scicalc", 2, ["sable", "globules", "feuille", "gouttes"]), old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "billets"]), old("scicalc", 3, ["riz", "fourmi", "abeille", "terrelune"]), longProd]);
  add("scicalc", 3, [longProd, sciQuot, old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "terrelune"])]);
  /* 12.12 (commentaire rac-2-tj5, 11e : « Niv1 » sur « √33 est entre deux entiers consécutifs : donne le plus petit », servi au
     niveau 2 ; la 11e tirait le niveau 2 pour les deux premiers niveaux, UP11) : grille de 11e. N1 = une application directe
     (encadrer entre deux entiers, racine d'un décimal, d'une fraction, racine cubique, côté d'un carré d'aire donnée) ;
     N2 = deux étapes (arête d'un cube, périmètre à partir de l'aire, erreur à trouver) ; N3 = problèmes (inchangé). La racine
     d'un carré parfait seule (« √49 ») reste en 10e. */
  add("rac", 1, [old("rac", 2, ["encadrer"]), old("rac", 1, ["racine-decimal"]), old("rac", 1, ["racine-fraction"]), old("rac", 1, ["racine-cubique"]), old("rac", 1, ["carrelage", "jardin", "terrain"])]);
  add("rac", 2, [old("rac", 2, ["arete-de", "arete-boite", "arete-aquarium"]), old("rac", 2, ["perimetre-tapis", "perimetre-salle", "perimetre-champ"]), old("rac", 2, ["erreur"])]);
  add("rac", 3, [old("rac", 3, ["cube-aire"]), old("rac", 3, ["deux-carres"]), old("rac", 3, ["meme-aire-rectangle", "meme-aire-terrasse"])]);
  add("racprop", 1, [old("racprop", 1, ["racine-cubique", "racine-cubique-neg"]), old("racprop", 3, ["carree-cubique"]), old("racprop", 1, ["carre-radical"]), old("racprop", 1, ["produit-entier"]), old("racprop", 3, ["produit-cubique"]), old("racprop", 2, ["simplifier", "quotient"])]);
  add("racprop", 2, [old("racprop", 2, ["extraire-grand"]) /* 16.12 (difficulté 11e) : « simplifier » (√(k²m), k ≤ 7) servait aussi au N1 : N1 seulement */, old("racprop", 2, ["extraire-cubique", "extraire-cubique-neg", "extraire-cubique-grand"]), old("racprop", 2, ["encadrer-cubique", "encadrer-cubique-neg"]), old("racprop", 3, ["produit-radicaux", "quotient-radicaux"]), old("racprop", 3, ["somme"])]);
  add("racprop", 3, [old("racprop", 3, ["somme-coef"]), rationaliser, prodQuot, old("racprop", 3, ["hauteur", "diag-carre"])]); /* 16.12 (difficulté 11e) : produit-radicaux (deux extractions puis un produit, sujet type d'évaluation) au N2 seulement : il servait aux N2 et N3 */
  const T11 = {
    rel: [["Additionner et soustraire des relatifs", ["addition", "moins-negatif", "moyenne", "dec-somme"]], ["Multiplier et diviser des relatifs (règle des signes)", ["produit", "division", "gauche-droite", "dec-division", "dec-division2", "dec-produit"]], ["Enchaîner les opérations (priorités, crochets, valeur d'une expression)", ["puiss-prio", "fraction-rel", "crochets", "valeur-x"]]],
    fracadd: [["Additionner et soustraire (plus petit dénominateur commun)", ["meme", "multiple", "entier", "ppcm", "negatif", "trois", "grand-ppcm", "grand-ppcm3"]], ["Trouver et corriger une erreur", ["erreur"]], ["Résoudre un problème (le reste, la fraction manquante)", ["jardin", "budget", "pied", "manquant", "manquant-neg"]], ["Parenthèses et fractions négatives", ["parmoins", "rel3"]]],
    fracmul: [["Multiplier et diviser des fractions (signes, inverse)", ["produit", "entierx", "division", "parentier", "signes"]], ["Trouver et corriger une erreur", ["erreur"]], ["Simplifier avant de calculer (puissance, quotient étagé)", ["puiss-frac", "etagee", "etagee-prio"]], ["Respecter les priorités", ["priofrac", "parendiv"]], ["Problème : fraction d'une fraction", ["recette", "bouteilles", "ruban", "heritage"]]],
    fracops: [["Calculer d'abord la parenthèse", ["parenthese", "div-entier"]], ["La multiplication avant l'addition", ["priorite"]], ["Carrés et fractions étagées", ["carre", "fraction-etagee", "carre-div"]], ["Décimaux et fractions mêlés", ["dec-frac"]], ["Problème en plusieurs étapes", ["reservoir", "reservoir-inv"]]],
    fracconv: [["Fraction, décimal, pourcentage", ["f2d", "d2f", "p2d", "p2f", "f2p", "compare", "pct-dec"]], ["Nombres périodiques en fraction", ["per1", "permixte", "per2", "per-quot"]], ["Calculer avec des écritures mêlées (pourcentage d'une fraction, rabais)", ["pdefrac", "per-pct", "soldes"]]],
    puiss: [["Exposants négatifs (fraction)", ["negexp", "fracneg", "sommeneg"]], ["Propriétés des puissances (produit, quotient, puissance de puissance)", ["prod", "pp", "quot", "signe", "dix", "quotneg", "mix", "expo-relatifs", "erreur"]], ["Puissances de 10 et bases différentes (2 · 5 = 10)", ["astuce", "decomp", "dix-produit", "dix-produit3", "dix-mix"]]],
    sci: [["Écrire en notation scientifique", ["grand", "petit", "versdec", "dist", "cheveu", "virus", "pop", "bacterie", "lune", "coeur", "renorm", "renorm-petit"]], ["Comparer, additionner", ["comparer", "somme"]], ["Convertir des unités en notation scientifique", ["mg", "nm", "um", "km6", "dist-km", "cm2", "km2", "mm2", "km3", "cm3", "dm3", "conv-renorm"]], ["Problèmes : convertir, comparer, puis notation scientifique", ["feuille", "cheveu-pousse", "plus-grand", "coeur-annee"]]],
    scicalc: [["Multiplier en notation scientifique (produits, carrés, longs produits)", ["prod", "prod-renorm", "prodneg", "carre", "long-produit"]], ["Diviser en notation scientifique (quotients)", ["quot", "quot-renorm", "erreur", "frac", "sci-quotient"]], ["Problèmes (très grands et très petits nombres)", ["sable", "globules", "feuille", "gouttes", "lumiere", "billets", "riz", "fourmi", "abeille", "terrelune"]]],
    racprop: [["Racines carrées et cubiques exactes", ["racine-cubique", "racine-cubique-neg", "carre-radical", "produit-entier", "encadrer-cubique", "encadrer-cubique-neg", "carree-cubique"]], ["Simplifier une racine (a√b, a∛b)", ["simplifier", "extraire-grand", "extraire-cubique", "extraire-cubique-neg", "extraire-cubique-grand", "somme", "somme-coef"]], ["Produits et quotients de racines, rationaliser", ["quotient", "produit-radicaux", "quotient-radicaux", "produit-cubique", "rationaliser", "prod-quot"]], ["Valeur exacte dans une figure", ["hauteur", "diag-carre"]]] };
  const C11L = {
    rel: ["Les 4 opérations avec des relatifs", "Expressions avec priorités, divisions par un décimal", "Longues sommes et longs produits de décimaux relatifs"],
    fracadd: ["Additionner, soustraire, corriger une erreur", "Grand dénominateur commun, problèmes, parenthèses", "Trois fractions relatives, grand dénominateur commun"],
    fracmul: ["Multiplier, diviser, règle des signes", "Priorités, fractions étagées, puissance d'une fraction", "Simplifier avant de calculer, quotients étagés avec priorités"],
    fracops: ["Parenthèses et priorités", "Carrés, fractions étagées, décimaux et fractions", "Expressions complètes (carré, division, décimaux)"],
    fracconv: ["Fraction, décimal, pourcentage, périodique simple", "Périodiques mixtes, pourcentages et décimaux mêlés", "Calculs avec périodiques, pourcentages et décimaux"],
    puiss: ["Exposant négatif, propriétés", "Exposants relatifs enchaînés, 2ⁿ · 5ⁿ = 10ⁿ", "Quotients de puissances (évaluation)"],
    sci: ["Écrire, comparer, convertir", "Petits nombres, aires, sommes", "Volumes, renormaliser, problèmes (feuille, cheveu, battements du cœur)"],
    scicalc: ["Produit, quotient, carré", "Quotients, problèmes, longs produits", "Longs calculs sans calculatrice"],
    racprop: ["Racines exactes, carrés de racines", "Simplifier, racines cubiques, encadrer", "Sommes, produits, quotients, rationaliser"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
})();
/* 01.12 (/contenu, 2. Théorème de Pythagore de 11e « prêt pour le test ») : modelé sur l'évaluation 1.3 de 11e de l'enseignant
   (théorème, réciproque ou contraposée ? ; côté en valeur exacte a√b à partir de longueurs a√b ; trapèze isocèle à partir d'un
   croquis à faire soi-même ; repère : AB², BC², AC² puis « rectangle ? » ; hexagone régulier en valeur exacte). Même mécanisme
   que NO11 (VARX f.co = [11], f.only, posé dans src/ch11_gm.js) ; formes existantes reprises par leur ctx. Pas de figure pour
   le trapèze (l'évaluation demande à l'élève de faire le croquis codé). */
// @chapitre pyth pythfig pythrec — 2. Pythagore de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [11] }; if (o.canon) x.canon = o.canon; if (o.fig) x.fig = o.fig; if (o.shownOk) x.shownOk = true; if (o.hint) x.hint = o.hint; return x; };
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, hint: o.hint, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const sqf = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
  const rT = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k) + "\\sqrt{" + m + "}");
  const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [11] }); } return null; };
  const NOMS = [["A", "B", "C"], ["D", "E", "F"], ["R", "S", "T"], ["K", "L", "M"]];

  // ---------- théorème, réciproque ou contraposée ? (évaluation 1.3, Q1) ----------
  const quelTheoreme = () => { const [A, B, C] = pk(NOMS), k = R.int(0, 2), t = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), u = pk([[6, 8, 11], [5, 12, 14], [7, 9, 12], [8, 10, 13]]);
    const sit = [
      "Le triangle " + M(A + B + C) + " est rectangle en " + M(A) + ", avec " + M(A + B + " = " + t[0]) + " cm et " + M(A + C + " = " + t[1]) + " cm. On veut calculer " + M(B + C) + ".",
      "Dans le triangle " + M(A + B + C) + ", " + M(A + B + " = " + t[0]) + " cm, " + M(A + C + " = " + t[1]) + " cm et " + M(B + C + " = " + t[2]) + " cm. On a calculé " + M(A + B + "^2 + " + A + C + "^2 = " + (t[0] ** 2 + t[1] ** 2)) + " et " + M(B + C + "^2 = " + t[2] ** 2) + ". On veut montrer que le triangle est rectangle.",
      "Dans le triangle " + M(A + B + C) + ", " + M(A + B + " = " + u[0]) + " cm, " + M(A + C + " = " + u[1]) + " cm et " + M(B + C + " = " + u[2]) + " cm. On a calculé " + M(A + B + "^2 + " + A + C + "^2 = " + (u[0] ** 2 + u[1] ** 2)) + " et " + M(B + C + "^2 = " + u[2] ** 2) + ". On veut montrer qu'il n'est pas rectangle."][k];
    const opts = [["le théorème de Pythagore", k === 0, "le théorème sert à CALCULER un côté d'un triangle qu'on SAIT rectangle."], ["la réciproque du théorème de Pythagore", k === 1, "la réciproque sert à MONTRER qu'un triangle EST rectangle (égalité vérifiée)."], ["la contraposée du théorème de Pythagore", k === 2, "la contraposée sert à montrer qu'un triangle N'EST PAS rectangle (égalité fausse)."]];
    return choose(sit + " Quel énoncé utilises-tu ?", opts, ["on sait que le triangle est rectangle et on calcule un côté : théorème de Pythagore.", "l'égalité est vérifiée, on conclut que le triangle est rectangle : réciproque.", "l'égalité est fausse (" + (u[0] ** 2 + u[1] ** 2) + " ≠ " + u[2] ** 2 + "), on conclut qu'il n'est pas rectangle : contraposée."][k],
      { ctx: "quel-theoreme", guide: [GS("Sait-on déjà que le triangle est rectangle ? (1 = oui, 0 = non)", k === 0 ? 1 : 0, k === 0 ? "Oui : on peut CALCULER un côté avec le théorème." : "Non : c'est ce qu'on veut savoir.")] }); };

  /* 05.12 (lecteur critique ch. 2, n° 1, grave : « (1) : le plus grand carré (26) est en face de l'angle droit : rectangle en F »,
     le même message pour chaque mauvais choix, qui DONNAIT la réponse) : un message par erreur, sans nommer le sommet ni le
     plus grand carré. Mauvais sommet → la règle (en face du plus grand côté) ; « non » alors qu'il l'est → comparer ;
     « oui » alors qu'il ne l'est pas → l'égalité doit être exacte (sommet bien placé ou non). sq = [[carré, sommet opposé]×3]. */
  const rectOpts = (A, B, C, sq) => { const S = sq.slice().sort((x, y) => x[0] - y[0]), mx = S[2][0], right = S[0][0] + S[1][0] === mx, at = right ? S[2][1] : null, opp = sq.filter((x) => x[0] === mx).map((x) => x[1]);
    const m = (v) => right ? (v ? "l'angle droit est en face du PLUS GRAND côté : quel côté a le plus grand carré ? Le sommet cherché n'est pas sur ce côté." : "compare le plus grand carré à la somme des deux autres : sont-ils égaux ?")
      : opp.includes(v) ? "c'est bien en face du plus grand côté qu'il faudrait l'angle droit, mais vérifie l'égalité : la somme des deux plus petits carrés vaut-elle EXACTEMENT le plus grand ?"
        : "vérifie d'abord l'égalité : la somme des deux plus petits carrés vaut-elle exactement le plus grand ? (Et l'angle droit ne pourrait être qu'en face du plus grand côté.)";
    return { S, right, at, opts: [["oui, rectangle en " + M(A), at === A, m(A)], ["oui, rectangle en " + M(B), at === B, m(B)], ["oui, rectangle en " + M(C), at === C, m(C)], ["non, il n'est pas rectangle", !right, m(null)]] }; };
  const HRR = "Pour chaque côté, trace le triangle rectangle des écarts : côté² = (écart des abscisses)² + (écart des ordonnées)². Puis compare le plus grand carré à la somme des deux autres.";

  // ---------- repère : rectangle ? en quel sommet ? (évaluation 1.3, Q4) ----------
  const repereRect = (hard) => () => { const [A, B, C] = pk(NOMS); let P, ok;
    for (let t = 0; t < 30; t++) { const V = [R.int(-4, 3), R.int(-3, 3)], p = R.int(1, 4) * pk([-1, 1]), q = R.int(1, 4) * pk([-1, 1]), k = pk([1, 2, 1]), u = [p, q], w = [-k * q, k * p];
      ok = R.rand() < 0.7; const W = ok ? w : [w[0] + pk([-1, 1]), w[1]]; const pts = [V, [V[0] + u[0], V[1] + u[1]], [V[0] + W[0], V[1] + W[1]]];
      if (pts.some(([x, y]) => Math.abs(x) > 8 || Math.abs(y) > 8)) continue; const r = R.int(0, 2); P = [pts[r], pts[(r + 1) % 3], pts[(r + 2) % 3]]; break; }
    if (!P) return null;
    if (hard) { P = P.map(([x, y]) => [x / 2, y / 2]); if (P.flat().filter((x) => !Number.isInteger(x)).length < 2) return null; } /* 06.12 (ref_co) : niveau 3 = coordonnées demi-entières (carrés de décimaux), plus seulement le ctx du niveau 2 */
    const d2 = (X, Y) => (X[0] - Y[0]) ** 2 + (X[1] - Y[1]) ** 2, ab = d2(P[0], P[1]), bc = d2(P[1], P[2]), ac = d2(P[0], P[2]), S = [[ab, C], [bc, A], [ac, B]].sort((x, y) => x[0] - y[0]);
    const right = S[0][0] + S[1][0] === S[2][0], at = right ? S[2][1] : null; if (!right && Math.abs(S[0][0] + S[1][0] - S[2][0]) > (hard ? 1.5 : 6)) return null;
    const pt = (n, X) => M(n + "(" + D(X[0]) + " \\,;\\, " + D(X[1]) + ")");
    const opts = rectOpts(A, B, C, [[ab, C], [bc, A], [ac, B]]).opts;
    return choose("Dans un repère orthonormé, " + pt(A, P[0]) + ", " + pt(B, P[1]) + " et " + pt(C, P[2]) + ". Calcule " + M(A + B + "^2") + ", " + M(B + C + "^2") + " et " + M(A + C + "^2") + " (inutile de calculer les longueurs), puis dis si le triangle " + M(A + B + C) + " est rectangle.", opts,
      M(A + B + "^2 = " + D(ab)) + ", " + M(B + C + "^2 = " + D(bc)) + ", " + M(A + C + "^2 = " + D(ac)) + ". " + (right ? M(D(S[0][0]) + " + " + D(S[1][0]) + " = " + D(S[2][0])) + " : réciproque, rectangle en " + M(at) + " (sommet opposé au plus grand côté)." : M(D(S[0][0]) + " + " + D(S[1][0]) + " = " + D(S[0][0] + S[1][0]) + " \\neq " + D(S[2][0])) + " : contraposée, il n'est pas rectangle."),
      { ctx: hard ? "repere-rect2" : "repere-rect", hint: HRR, guide: [GS(M(A + B + "^2") + " = (différence des x)² + (différence des y)² = ?", ab, M("(" + D(P[1][0] - P[0][0]) + ")^2 + (" + D(P[1][1] - P[0][1]) + ")^2 = " + D(ab)) + "."), GS(M(B + C + "^2") + " = ?", bc, M(D(bc)) + "."), GS(M(A + C + "^2") + " = ?", ac, M(D(ac)) + "."), GS("Somme des deux plus petits carrés ?", S[0][0] + S[1][0], M(D(S[0][0]) + " + " + D(S[1][0]) + " = " + D(S[0][0] + S[1][0])) + (right ? ", égal au plus grand carré." : ", différent du plus grand carré (" + D(S[2][0]) + ")."))] }); };

  /* 05.12 (lecteur critique ch. 2, n° 8 : le niveau 3 de pythrec recopiait la forme « repère » du niveau 2) : côtés en valeurs
     exactes a√b, rectangle ? en quel sommet ? Le carré de a√b (a² · b) et la position de l'angle droit (en face du plus grand
     côté) dans la même question. */
  const shuf3 = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const racSommet = () => { const [A, B, C] = pk(NOMS), POOL = [2, 3, 5, 8, 12, 18, 20, 27, 45, 50, 9, 16, 25, 36, 7, 28, 32, 48];
    for (let t = 0; t < 60; t++) { const p = pk(POOL), q = pk(POOL), ok = R.rand() < 0.65, s3 = p + q + (ok ? 0 : pk([-2, -1, 1, 2])); if (s3 <= Math.max(p, q)) continue;
      const sq3 = [p, q, s3], rad = sq3.filter((n) => !Number.isInteger(Math.sqrt(n))).length; if (rad < 2) continue;
      const sides = shuf3(sq3), sq = [[sides[0], C], [sides[1], A], [sides[2], B]], R0 = rectOpts(A, B, C, sq); /* AB opposé à C, BC à A, AC à B */
      const L = (n) => { const [k, m] = sqf(n); return rT(k, m); }, sq2 = (n) => { const [k, m] = sqf(n); return m === 1 ? M(k + "^2 = " + n) : k === 1 ? M("(\\sqrt{" + m + "})^2 = " + n) : M("(" + k + "\\sqrt{" + m + "})^2 = " + k + "^2 \\cdot " + m + " = " + n); };
      const sd = [[A + B, sides[0]], [B + C, sides[1]], [A + C, sides[2]]];
      return choose("Le triangle " + M(A + B + C) + " a pour côtés " + sd.map(([nm, n]) => M(nm + " = " + L(n)) + " cm").join(", ") + ". Est-il rectangle ? Si oui, en quel sommet ?", R0.opts,
        sd.map(([nm, n]) => sq2(n)).join(" ; ") + ". " + (R0.right ? M(R0.S[0][0] + " + " + R0.S[1][0] + " = " + R0.S[2][0]) + " : réciproque, rectangle en " + M(R0.at) + " (en face du plus grand côté)." : M(R0.S[0][0] + " + " + R0.S[1][0] + " = " + (R0.S[0][0] + R0.S[1][0]) + " \\neq " + R0.S[2][0]) + " : contraposée, il n'est pas rectangle."),
        { ctx: "rac-sommet", hint: "Élève chaque côté au carré : (a√b)² = a² · b. Puis compare le plus grand carré à la somme des deux autres ; l'angle droit est en face du plus grand côté.",
          guide: sd.map(([nm, n]) => GS(M(nm + "^2") + " = ?", n, sq2(n) + ".")).concat([GS("Somme des deux plus petits carrés ?", R0.S[0][0] + R0.S[1][0], M(R0.S[0][0] + " + " + R0.S[1][0] + " = " + (R0.S[0][0] + R0.S[1][0])) + (R0.right ? ", égal au plus grand carré." : ", différent du plus grand carré (" + R0.S[2][0] + ")."))]) }); }
    return null; };

  /* 05.12 (lecteur critique ch. 2, n° 8 : le niveau 3 de pyth recopiait « distance dans un repère » du niveau 2) : la distance est
     DONNÉE, on cherche une coordonnée : une cathète (soustraction) dans un repère. */
  const repereInv = () => { for (let t = 0; t < 40; t++) { const [a, b, c] = pk([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), x1 = R.int(-5, 4), y1 = R.int(-4, 4), y2 = y1 + b * pk([-1, 1]), x = x1 + a;
      if (!x1 || [y1, y2, c, a, b].includes(x) || Math.abs(y2) > 12) continue;
      const P = (n, X, Y) => M(n + "(" + X + " \\,;\\, " + Y + ")");
      return Qv("Dans un repère orthonormé (unité : 1 cm), " + P("A", x1, y1) + " et " + P("B", "x", y2) + ", avec " + M("x > " + x1) + ". On sait que " + M("AB = " + c) + " cm. Calcule " + M("x") + ".", x,
        "Écart vertical : " + M("|" + y2 + " - " + (y1 < 0 ? "(" + y1 + ")" : y1) + "| = " + b) + ". " + M("AB") + " est l'hypoténuse : écart horizontal au carré " + M("= " + c + "^2 - " + b + "^2 = " + (c * c - b * b)) + ", écart " + M(a) + ". Donc " + M("x = " + x1 + " + " + a + " = " + x) + ".",
        { ctx: "repere-inv", hint: "Trace le triangle rectangle : ses cathètes sont l'écart des abscisses et l'écart des ordonnées ; ici on connaît l'hypoténuse AB, donc on soustrait.",
          guide: [GS("Écart vertical entre " + M("A") + " et " + M("B") + " ?", b, M(b) + "."), GS("Écart horizontal au carré : " + M(c + "^2 - " + b + "^2") + " = ?", c * c - b * b, M(c * c - b * b) + "."), GS("Écart horizontal ?", a, M(a) + "."), GS(M("x = " + x1 + " + \\text{écart}") + " = ?", x, M(x) + ".")],
          traps: [TR(a, "C'est l'écart des abscisses : " + M("x") + " vaut l'abscisse de " + M("A") + " plus cet écart."), TR(x1 - a, M("x > " + x1) + " : on ajoute l'écart à l'abscisse de " + M("A") + "."), TR(x1 + Math.sqrt(c * c + b * b), M("AB") + " est l'hypoténuse : pour l'écart horizontal, on soustrait les carrés.")] }); }
    return null; };

  // ---------- côtés en valeur exacte a√b (évaluation 1.3, Q2) ----------
  const cathRad = () => { const [A, B, C] = pk(NOMS); let a, m, b, n, k, r;
    for (let t = 0; t < 60; t++) { a = R.int(2, 7); m = pk([2, 3, 5, 6, 7, 10]); b = R.int(2, 6); n = pk([2, 3, 5, 6, 10]); const v = a * a * m - b * b * n; if (v <= 1 || m === n) continue; [k, r] = sqf(v); if (r > 1 && k > 1) break; r = 0; }
    if (!r) return null; const H = a * a * m, L = b * b * n, val = k * Math.sqrt(r);
    return Qv("Le triangle " + M(A + B + C) + " est rectangle en " + M(B) + ". On donne " + M(A + C + " = " + a + "\\sqrt{" + m + "}") + " cm et " + M(A + B + " = " + b + "\\sqrt{" + n + "}") + " cm. Calcule " + M(B + C) + " en valeur exacte, sous la forme " + M("a\\sqrt{b}") + " avec " + M("b") + " le plus petit possible.", val,
      "Rectangle en " + M(B) + " : " + M(A + C) + " est l'hypoténuse. " + M(B + C + "^2 = " + A + C + "^2 - " + A + B + "^2 = (" + a + "\\sqrt{" + m + "})^2 - (" + b + "\\sqrt{" + n + "})^2 = " + H + " - " + L + " = " + (H - L)) + ", donc " + M(B + C + " = \\sqrt{" + (H - L) + "} = " + rT(k, r)) + " cm.",
      { ctx: "cath-radicaux", radical: true, canon: k + "√" + r, fig: GF.rightTri(1, 1.6, { names: [B, C, A], la: "", lb: "", lc: "" }),
        guide: [GS(M("(" + a + "\\sqrt{" + m + "})^2") + " = ?", H, M(a + "^2 \\cdot " + m + " = " + H) + "."), GS(M("(" + b + "\\sqrt{" + n + "})^2") + " = ?", L, M(b + "^2 \\cdot " + n + " = " + L) + "."), GS(M(B + C + "^2") + " (on soustrait : " + M(A + C) + " est l'hypoténuse) = ?", H - L, M(H + " - " + L + " = " + (H - L)) + "."), GSR("Simplifie " + M("\\sqrt{" + (H - L) + "}") + " :", val, M(rT(k, r)) + ".")],
        traps: [TR(Math.sqrt(H + L), M(A + C) + " est l'hypoténuse (en face de l'angle droit en " + B + ") : on SOUSTRAIT."), TR(Math.sqrt(a * a * m) - Math.sqrt(b * b * n), "On soustrait les CARRÉS, pas les longueurs."), TR(Math.sqrt(Math.abs(a * m - b * n)), M("(" + a + "\\sqrt{" + m + "})^2 = " + a + "^2 \\cdot " + m) + " : le nombre devant la racine est aussi élevé au carré.")] }); };
  const hypRad = () => { const [A, B, C] = pk(NOMS); let a, m, b, n, k, r;
    for (let t = 0; t < 60; t++) { a = R.int(2, 6); m = pk([2, 3, 5, 6, 7]); b = R.int(2, 6); n = pk([2, 3, 5, 6, 10]); const v = a * a * m + b * b * n; if (m === n) continue; [k, r] = sqf(v); if (r > 1 && k > 1) break; r = 0; }
    if (!r) return null; const H = a * a * m, L = b * b * n, val = k * Math.sqrt(r);
    return Qv("Le triangle " + M(A + B + C) + " est rectangle en " + M(C) + ", avec " + M(C + A + " = " + a + "\\sqrt{" + m + "}") + " cm et " + M(C + B + " = " + b + "\\sqrt{" + n + "}") + " cm. Calcule " + M(A + B) + " en valeur exacte, sous la forme " + M("a\\sqrt{b}") + " avec " + M("b") + " le plus petit possible.", val,
      M(A + B + "^2 = (" + a + "\\sqrt{" + m + "})^2 + (" + b + "\\sqrt{" + n + "})^2 = " + H + " + " + L + " = " + (H + L)) + ", donc " + M(A + B + " = \\sqrt{" + (H + L) + "} = " + rT(k, r)) + " cm.",
      { ctx: "hyp-radicaux", radical: true, canon: k + "√" + r,
        guide: [GS(M("(" + a + "\\sqrt{" + m + "})^2") + " = ?", H, M(H) + "."), GS(M("(" + b + "\\sqrt{" + n + "})^2") + " = ?", L, M(L) + "."), GS(M(A + B + "^2") + " = ?", H + L, M(H + L) + "."), GSR("Simplifie " + M("\\sqrt{" + (H + L) + "}") + " :", val, M(rT(k, r)) + ".")],
        traps: [TR(Math.sqrt(a * m + b * n), "Le nombre devant la racine est aussi élevé au carré."), TR(Math.sqrt(Math.abs(H - L)), M(A + B) + " est l'hypoténuse : on ADDITIONNE les carrés.")] }); };

  // ---------- trapèze isocèle (évaluation 1.3, Q3) et hexagone régulier (Q7) ----------
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 6, 10], [12, 5, 13], [4, 3, 5], [12, 9, 15], [8, 15, 17]];
  const trapIso = (lv) => () => { const [e, h, c] = pk(TRI), b = R.int(3, 12), Bb = b + 2 * e, A = ((Bb + b) / 2) * h, [P, Q, S, T] = pk([["A", "B", "C", "D"], ["E", "F", "G", "H"], ["K", "L", "M", "N"]]);
    const q = "Un trapèze isocèle " + M(P + Q + S + T) + " a pour bases " + M(P + Q + " = " + Bb) + " cm et " + M(S + T + " = " + b) + " cm. Ses deux autres côtés mesurent " + M(c) + " cm. " + (lv === 3 ? "Calcule l'aire de ce trapèze (en cm²)." : "Calcule sa hauteur (en cm).") + " Commence par un croquis codé (hauteurs, angles droits, longueurs connues).";
    const g = [GS("Les deux hauteurs découpent la grande base : longueur de chaque bout qui dépasse " + M("\\frac{" + Bb + " - " + b + "}{2}") + " ?", e, M("(" + Bb + " - " + b + ") : 2 = " + e) + " cm."), GS("Hauteur (Pythagore dans le petit triangle rectangle : hypoténuse " + c + ") ?", h, M("h^2 = " + c + "^2 - " + e + "^2 = " + (c * c - e * e)) + ", " + M("h = " + h) + " cm.")];
    return Qv(q, lv === 3 ? A : h, "Chaque bout qui dépasse mesure " + M("(" + Bb + " - " + b + ") : 2 = " + e) + " cm ; " + M("h = \\sqrt{" + c + "^2 - " + e + "^2} = " + h) + " cm" + (lv === 3 ? " ; aire " + M("\\frac{(" + Bb + " + " + b + ") \\cdot " + h + "}{2} = " + D(A)) + " cm²." : "."),
      { ctx: lv === 3 ? "trapeze-aire" : "trapeze-haut", guide: lv === 3 ? g.concat([GS("Aire " + M("\\frac{(B + b) \\cdot h}{2}") + " ?", A, M(D(A)) + " cm².")]) : g,
        traps: lv === 3 ? [TR(((Bb + b) / 2) * c, "La hauteur n'est pas le côté oblique : calcule-la avec Pythagore."), TR((Bb + b) * h, "N'oublie pas de diviser par 2.")] : [TR(Math.sqrt(c * c - (Bb - b) ** 2), "Le bout qui dépasse vaut la MOITIÉ de la différence des bases (il y en a un de chaque côté)."), TR(Math.sqrt(c * c + e * e), "Le côté oblique est l'hypoténuse : on soustrait.")] }); };
  const hexagone = (lv) => () => { const s = 2 * R.int(2, 9), hk = s / 2, A = (3 * s * s) / 2;
    if (lv === 2) return Qv("Un hexagone régulier de côté " + M(s) + " cm est formé de six triangles équilatéraux identiques. Calcule la hauteur d'un de ces triangles, en valeur exacte (forme " + M("a\\sqrt{b}") + ").", hk * Math.sqrt(3),
      "La hauteur coupe le côté en deux : " + M("h^2 = " + s + "^2 - " + hk + "^2 = " + (s * s - hk * hk)) + ", " + M("h = \\sqrt{" + (s * s - hk * hk) + "} = " + rT(hk, 3)) + " cm.",
      { ctx: "hexagone-haut", radical: true, canon: hk + "√3", guide: [GS("La hauteur d'un triangle équilatéral coupe la base en son milieu : demi-côté ?", hk, M(hk) + " cm."), GS(M("h^2 = " + s + "^2 - " + hk + "^2") + " = ?", s * s - hk * hk, M(s * s - hk * hk) + "."), GSR("h (valeur exacte simplifiée) ?", hk * Math.sqrt(3), M(rT(hk, 3)) + " cm.")],
        traps: [TR(Math.sqrt(s * s + hk * hk), "Le côté est l'hypoténuse du demi-triangle : on soustrait."), TR(Math.sqrt(s * s - s * s / 4) * 2, "Tu as pris le côté entier : on coupe le côté en DEUX, on utilise sa moitié.")] });
    return Qv("Calcule l'aire d'un hexagone régulier de côté " + M(s) + " cm, en valeur exacte (forme " + M("a\\sqrt{b}") + "). Ses diagonales le partagent en six triangles équilatéraux identiques.", A * Math.sqrt(3),
      "Hauteur d'un triangle : " + M("\\sqrt{" + s + "^2 - " + hk + "^2} = " + rT(hk, 3)) + " ; aire d'un triangle " + M("\\frac{" + s + " \\cdot " + rT(hk, 3) + "}{2} = " + rT((s * hk) / 2, 3)) + " ; hexagone " + M("6 \\cdot " + rT((s * hk) / 2, 3) + " = " + rT(A, 3)) + " cm².",
      { ctx: "hexagone-aire", radical: true, canon: A + "√3", guide: [GSR("Hauteur d'un des triangles équilatéraux ?", hk * Math.sqrt(3), M(rT(hk, 3)) + " cm."), GSR("Aire d'un triangle " + M("\\frac{\\text{base} \\cdot h}{2}") + " ?", ((s * hk) / 2) * Math.sqrt(3), M(rT((s * hk) / 2, 3)) + " cm²."), GSR("Aire de l'hexagone (6 triangles) ?", A * Math.sqrt(3), M(rT(A, 3)) + " cm².")],
        traps: [TR(((s * hk) / 2) * Math.sqrt(3), "C'est un seul triangle : l'hexagone en contient 6."), TR(6 * s * hk * Math.sqrt(3), "Aire d'un triangle = base · hauteur ÷ 2.")] }); };

  // ---------- niveaux ----------
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = {};
  /* 11.12 (grille, figure en géométrie) : au niveau 3, pas de figure (l'élève fait son croquis) ; l'énoncé porte toutes les données */
  const nofigPy = (f) => () => { const q = f(); if (q) { delete q.fig; q.q = String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/, ""); } return q; };
  const add = (id, lv, fns) => { if (lv === 3) fns = fns.map(nofigPy); (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv); }); };
  /* 11.12 : cathète en valeur exacte, données sur la figure (niveau 1) */
  const cathFig = () => { const q = old("pyth", 2, ["cath-exact"])(); if (!q) return null; const c = /RT = (\d+)/.exec(q.q), a = /RS = (\d+)/.exec(q.q); if (!c || !a) return null;
    const C = +c[1], A = +a[1]; q.fig = GF.rightTri(Math.sqrt(C * C - A * A), A, { la: "?", lb: A + " cm", lc: C + " cm", names: ["S", "T", "R"] }); q.ctx = "cath-fig"; return q; };
  globalThis.PY11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  add("pyth", 1, [old("pyth", 1, ["hyp"]), old("pyth", 1, ["cath"]), old("pyth", 2, ["hyp-exact"]), cathFig]); /* 11.12 (grille, « N1 mâché ») : N1 = tout sur la figure, une application du théorème ; N3 sans figure */
  add("pyth", 2, [old("pyth", 2, ["cath-exact"]), old("pyth", 2, ["erreur"]), old("pyth", 2, ["parc", "terrain"]), old("pyth", 1, ["echelle", "cerfvolant", "mat"]), cathRad, old("pyth", 2, ["repere"]), old("pyth", 3, ["isorect"]), old("pyth", 3, ["perimetre"]), old("pyth", 3, ["rampe", "toboggan"])]);
  add("pyth", 3, [cathRad, hypRad, old("pyth", 3, ["carrecercle"]), repereInv, old("pyth", 3, ["perimetre"])]); /* 05.12 (lecteur ch. 2, n° 8) : repereInv au lieu de la distance du niveau 2 */
  add("pythfig", 1, [old("pythfig", 1, ["rect", "portail"]) /* écran de 4 cm sur 3 cm : invraisemblable */, old("pythfig", 1, ["carre"]), old("pythfig", 1, ["isocele"]), old("pythfig", 2, ["rect-exact"]), old("pythfig", 2, ["equi"])]); /* 11.12 (grille, « N1 mâché ») : N1 = tout sur la figure, une application du théorème ; N3 sans figure */
  add("pythfig", 2, [old("pythfig", 2, ["pave", "cube"]), trapIso(2), hexagone(2), old("pythfig", 3, ["pave-exact"]), old("pythfig", 3, ["conegen", "conehaut"])]);
  add("pythfig", 3, [trapIso(3), hexagone(3), old("pythfig", 3, ["pyrhaut", "louvre"]), old("pythfig", 3, ["conehaut", "pave-exact"])]);
  /* 11.12 (/contenu, grille de difficulté de 11e) : niveau 1 direct (une vérification, de tête ; quel angle est droit) ;
     « somme » et « écart » au niveau 2, « compter » (quatre triangles à tester) au niveau 3. */
  const recDirect = () => { const yes = R.rand() < 0.5, t = yes ? pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]) : pk([[4, 5, 6], [5, 6, 8], [6, 7, 9], [4, 6, 7], [5, 7, 9]]), s = t[0] * t[0] + t[1] * t[1], c2 = t[2] * t[2];
    return choose("Un triangle a des côtés de " + t[0] + " cm, " + t[1] + " cm et " + t[2] + " cm. Est-il rectangle ?", [["oui", yes, "Compare " + M(t[0] + "^2 + " + t[1] + "^2 = " + s) + " et " + M(t[2] + "^2 = " + c2) + " : ils sont différents."], ["non", !yes, "Compare " + M(t[0] + "^2 + " + t[1] + "^2 = " + s) + " et " + M(t[2] + "^2 = " + c2) + " : ils sont égaux."], ["on ne peut pas le savoir sans mesurer les angles", false, "Les trois longueurs suffisent : on compare la somme des carrés des deux petits côtés au carré du plus grand (réciproque de Pythagore)."]],
      M(t[0] + "^2 + " + t[1] + "^2 = " + s + (yes ? " = " : " \\neq ") + t[2] + "^2 = " + c2) + (yes ? " : le triangle est rectangle (réciproque de Pythagore)." : " : le triangle n'est pas rectangle."),
      { ctx: "direct", guide: [GS("Somme des carrés des deux petits côtés ?", s, M(t[0] * t[0] + " + " + t[1] * t[1] + " = " + s) + ".")] }); };
  const angleDroit = () => { const [A, B, C] = pk(NOMS), k = R.int(0, 2), P = [[A, B, C], [B, C, A], [C, A, B]][k], [X, Y, Z] = P, opts = [A, B, C];
    return choose("Dans le triangle " + M(A + B + C) + ", on a " + M(X + Y + "^2 + " + Y + Z + "^2 = " + X + Z + "^2") + ". En quel sommet est l'angle droit ?", opts.map((v) => [M(v), v === Y, "L'angle droit est opposé au plus grand côté " + M("[" + X + Z + "]") + "."]),
      "Le côté " + M("[" + X + Z + "]") + " est l'hypoténuse : l'angle droit est en " + M(Y) + ", le sommet qui n'est pas sur ce côté.", { ctx: "angle-droit" }); };
  /* 11.12 (grille, décision 2 : au N3, réponse construite, pas de QCM) : réciproque à l'envers — quelle mesure rend le
     triangle rectangle, de combien un cadre s'écarte de l'équerre. Les QCM « rectangle ? en quel sommet ? » passent au N2. */
  const cadreEcart = () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = pk([2, 3, 4, 5, 6, 8, 10, 12]), L = a * k, W = b * k, d = c * k;
    if (L < 20 || W > 160) return null; const e = pk([-4, -3, -2, -1, 1, 2, 3, 4, 5]), m = d + e;
    return Qv("Un menuisier assemble un cadre rectangulaire de " + M(W) + " cm" + " sur " + M(L) + " cm" + ". Pour contrôler les angles, il mesure une diagonale : " + M(m) + " cm" + ". De combien de centimètres sa diagonale s'écarte-t-elle de celle d'un cadre parfaitement d'équerre ?", Math.abs(e),
      "Cadre d'équerre : " + M("d^2 = " + W + "^2 + " + L + "^2 = " + D(W * W) + " + " + D(L * L) + " = " + D(d * d)) + ", donc " + M("d = " + d) + " cm. Mesuré : " + M(m) + " cm, écart " + M(Math.abs(e)) + " cm (diagonale trop " + (e > 0 ? "longue" : "courte") + " : les angles ne sont pas droits).",
      { ctx: "cadre-ecart", guide: [GS("Si le cadre est d'équerre, la diagonale est l'hypoténuse : " + M("d^2") + " = ?", d * d, M(W + "^2 + " + L + "^2 = " + D(d * d)) + "."), GS("Diagonale d'un cadre d'équerre (cm) ?", d, M("\\sqrt{" + D(d * d) + "} = " + d) + " cm."), GS("Écart avec la mesure (cm) ?", Math.abs(e), M("|" + m + " - " + d + "| = " + Math.abs(e)) + " cm.")],
        traps: [TR(m * m - d * d, "C'est l'écart entre les carrés : compare les longueurs, après la racine."), TR(d, "C'est la diagonale attendue : la question demande l'écart avec la mesure.")] }); };
  /* 13.12 (/contenu, vrais N3 de 11e, MUST 3) : la réciproque débloque le calcul — trois côtés, rien ne dit que le triangle est
     rectangle ; il faut le montrer pour prendre les côtés de l'angle droit comme base et hauteur. Sans figure (croquis). */
  const terrainAire = () => { let a, b, c, k; do { [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]); k = pk([3, 4, 5, 6, 7, 8, 9, 12, 13]); } while (c * k > 160 || a * k < 18); const A = a * k, B = b * k, C = c * k;
    const aire = (A * B) / 2, w = pk([["Un terrain", "m", "m²", "Le géomètre veut connaître son aire"], ["Une voile", "dm", "dm²", "La navigatrice veut connaître sa surface"], ["Une parcelle de jardin", "m", "m²", "Le jardinier veut connaître son aire"]]), [o1, o2, o3] = pk([[C, A, B], [A, C, B], [B, A, C], [A, B, C]]);
    return Qv(w[0] + " triangulaire a des côtés de " + M(o1) + " " + w[1] + ", " + M(o2) + " " + w[1] + " et " + M(o3) + " " + w[1] + ". " + w[3] + ", mais personne n'a mesuré de hauteur. Calcule cette aire (en " + w[2] + ").", aire,
      "Le plus grand côté mesure " + M(C) + " : " + M(A + "^2 + " + B + "^2 = " + D(A * A) + " + " + D(B * B) + " = " + D(C * C) + " = " + C + "^2") + ". Par la réciproque de Pythagore, le triangle est rectangle ; les côtés de " + M(A) + " et " + M(B) + " " + w[1] + " forment l'angle droit : ils sont base et hauteur. Aire : " + M("\\frac{" + A + " \\cdot " + B + "}{2} = " + D(aire)) + " " + w[2] + ".",
      { ctx: "terrain-aire", guide: [GS("Plan : y a-t-il un angle droit ? Si oui, ses deux côtés donnent l'aire. Somme des carrés des deux petits côtés ?", A * A + B * B, M(A + "^2 + " + B + "^2 = " + D(A * A + B * B)) + "."), GS("Carré du plus grand côté ?", C * C, M(C + "^2 = " + D(C * C)) + " : égal, le triangle est rectangle (réciproque de Pythagore)."), GS("Aire (base et hauteur = les côtés de l'angle droit) ?", aire, M("\\frac{" + A + " \\cdot " + B + "}{2} = " + D(aire)) + " " + w[2] + ".")],
        traps: [TR(A * B, "Aire d'un triangle : base · hauteur, divisé par 2."), TR((A * C) / 2, "La hauteur est le côté perpendiculaire à la base : ici les deux PLUS PETITS côtés (l'hypoténuse n'est pas une hauteur)."), TR((B * C) / 2, "L'hypoténuse n'est pas une hauteur : base et hauteur sont les deux côtés de l'angle droit.")] }); };
  const racPourQue = () => { const [A, B, C] = pk(NOMS), POOL = [2, 3, 5, 8, 12, 18, 20, 27, 45, 50, 7, 28, 32, 48, 10, 40];
    for (let t = 0; t < 60; t++) { const p = pk(POOL), sH = pk(POOL.concat([61, 65, 72, 75, 80, 98])), r = sH - p; if (r <= 1 || Number.isInteger(Math.sqrt(sH)) && Number.isInteger(Math.sqrt(p))) continue;
      const [k, m] = sqf(r); if (m === 1 && k < 2) continue; const L = (n) => { const [a, b] = sqf(n); return rT(a, b); };
      return Qv("Dans le triangle " + M(A + B + C) + ", " + M(A + C + " = " + L(sH)) + " cm et " + M(A + B + " = " + L(p)) + " cm. Quelle longueur faut-il donner à " + M(B + C) + " pour que le triangle soit rectangle en " + M(B) + " ? (valeur exacte : écris par exemple " + M("3\\sqrt{5}") + ")", k * Math.sqrt(m),
        "Angle droit en " + M(B) + ", donc l'hypoténuse est le côté opposé, " + M(A + C) + ". " + M(B + C + "^2 = " + A + C + "^2 - " + A + B + "^2 = " + sH + " - " + p + " = " + r) + ", donc " + M(B + C + " = " + (k > 1 && m > 1 ? "\\sqrt{" + r + "} = " : "") + rT(k, m)) + " cm.",
        { ctx: "rac-pour-que", radical: true, canon: m === 1 ? String(k) : (k === 1 ? "" : k) + "√" + m, guide: [GS("L'angle droit est en " + M(B) + " : l'hypoténuse est le côté en face. " + M(A + C + "^2") + " = ?", sH, M("(" + L(sH) + ")^2 = " + sH) + "."), GS(M(A + B + "^2") + " = ?", p, M("(" + L(p) + ")^2 = " + p) + "."), GS(M(B + C + "^2 = " + A + C + "^2 - " + A + B + "^2") + " = ?", r, M(sH + " - " + p + " = " + r) + "."), { ask: M(B + C) + " (valeur exacte) ?", spec: { kind: "value", value: k * Math.sqrt(m), radical: true }, sol: M(rT(k, m)) + " cm." }],
          traps: [TR(Math.sqrt(sH + p), M(A + C) + " est l'hypoténuse (en face de l'angle droit en " + M(B) + ") : on soustrait."), TR(r, "C'est " + M(B + C + "^2") + " : prends la racine.")] }); }
    return null; };
  add("pythrec", 1, [quelTheoreme, recDirect, angleDroit, old("pythrec", 1, ["somme"])]); /* 12.12 : pas de figure en pythrec N1–N2 (décision du 30.11, tests/questions.html#figs_travail_eleve) ; 11.12 (grille ; règle des techniques sur la notion entière) : somme des carrés (méthode dite) au N1, contraposée (écart) au N2 */
  add("pythrec", 2, [old("pythrec", 3, ["cadre"]), racSommet, repereRect(true), old("pythrec", 1, ["ecart"]), old("pythrec", 2, ["decimaux"]), old("pythrec", 2, ["trouverx"]), old("pythrec", 2, ["repere"]), repereRect(false), old("pythrec", 3, ["racines"]), nofigPy(old("pythrec", 3, ["menuisier"])) /* 13.12 (enseignant, carte 6) : une étape (60-80-100 de tête), N2 sans figure (décision du 30.11) */]);
  add("pythrec", 3, [old("pythrec", 1, ["compter"]), cadreEcart, racPourQue, terrainAire]); /* 12.12 (audit de difficulté 11e) : racines (somme des carrés de √a et √b, une étape) au N2 */ /* 11.12 : QCM (cadre, racSommet, repère demi-entier) au niveau 2 */ /* 06.12 : repère à coordonnées demi-entières */ /* 05.12 (lecteur ch. 2, n° 8) : racSommet au lieu du repère du niveau 2 ; cadre = réciproque */
  const T11 = {
    pyth: [["Calculer l'hypoténuse", ["hyp", "hyp-exact", "parc", "terrain", "rampe", "toboggan", "perimetre", "hyp-radicaux"]], ["Calculer un côté de l'angle droit", ["cath", "cath-fig", "echelle", "cerfvolant", "mat", "cath-exact", "isorect", "cath-radicaux"]], ["Distance dans un repère, figure inscrite", ["repere", "repere-inv", "carrecercle"]], ["Trouver et corriger une erreur", ["erreur"]]],
    pythfig: [["Rectangle, trapèze isocèle (croquis codé)", ["rect", "portail", "isocele", "rect-exact", "trapeze-haut", "trapeze-aire"]], ["Triangle équilatéral, hexagone régulier (valeur exacte)", ["carre", "equi", "hexagone-haut", "hexagone-aire"]], ["Dans l'espace : pavé, cube, pyramide, cône", ["pave", "cube", "pave-exact", "conegen", "conehaut", "pyrhaut", "louvre"]]],
    pythrec: [["Réciproque : montrer qu'un triangle est rectangle", ["direct", "angle-droit", "somme", "decimaux", "racines", "rac-sommet"]], ["Contraposée : montrer qu'il n'est pas rectangle", ["ecart", "compter"]], ["Dans un repère : rectangle ? en quel sommet ?", ["repere", "repere-rect", "repere-rect2"]], ["Théorème, réciproque ou contraposée ? Construire un angle droit", ["quel-theoreme", "trouverx", "cadre", "menuisier", "cadre-ecart", "rac-pour-que", "terrain-aire"]]] };
  const C11L = {
    pyth: ["Hypoténuse ou côté (application directe)", "Valeurs exactes a√b, repère, situations", "Côtés donnés en a√b, figure inscrite"],
    pythfig: ["Rectangle, triangle équilatéral, pavé", "Trapèze isocèle, hexagone, cône", "Aires exactes, pyramide, cône"],
    pythrec: ["Rectangle ou non (de tête), quel angle est droit, quel énoncé ?, contraposée", "Réciproque par le calcul, décimaux, repère, longueur à trouver", "Racines, repère, plusieurs triangles, angle droit à vérifier"] }; /* 11.12 : grille de difficulté */
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
})();
/* 01.12 (/contenu, 4. Proportionnalité, grandeurs quotients et unités de 11e « prêt pour le test ») : modelé sur l'évaluation
   2.1 de 11e de l'enseignant (quelle formule ? ; unités de masse volumique ; circuit de 50 tours en h et min ; lumière Terre–Mars
   en min et s ; dm/min → km/h ; vitesse moyenne sur deux trajets ; masse volumique en kg/m³ puis volume en mL ; t/m³ → g/L ;
   masse d'une poutre ; débit d'un robinet en L/s puis m³/h et durée de remplissage). Même mécanisme que NO11 (VARX f.co = [11],
   f.only, posé dans src/ch11_prop.js) ; formes existantes reprises par leur ctx (renommé quand le même ctx désigne deux
   techniques). */
// @chapitre gquot ucomp vitesse — 4. Proportionnalité, grandeurs quotients de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const U = (v, u) => M(D(v) + "\\ \\text{" + u + "}");
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [11] }; if (o.fig) x.fig = o.fig; if (o.hint) x.hint = o.hint; /* 13.12 : indice propre à la forme (il était perdu) */ return x; };
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, guide: (o.guide || []).concat([GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const old = (id, lv, ctxs, tag) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [11] }, tag ? { ctx: q.ctx + "-" + tag } : {}); } return null; };
  const hm = (h) => { const t = Math.round(h * 60); return Math.floor(t / 60) + " h " + (t % 60) + " min"; };

  // ---------- quelle formule ? (évaluation 2.1, Q1) ----------
  const FORM = [["la distance \\(d\\) en fonction de la vitesse \\(v\\) et du temps \\(t\\)", ["d = v \\cdot t", "d = \\frac{v}{t}", "d = \\frac{t}{v}"], 0, "distance = vitesse · temps (km/h · h = km)"],
    ["le temps \\(t\\) en fonction de la distance \\(d\\) et de la vitesse \\(v\\)", ["t = d \\cdot v", "t = \\frac{d}{v}", "t = \\frac{v}{d}"], 1, "temps = distance ÷ vitesse (km ÷ km/h = h)"],
    ["le volume \\(V\\) en fonction de la masse \\(m\\) et de la masse volumique \\(\\rho\\)", ["V = m \\cdot \\rho", "V = \\frac{\\rho}{m}", "V = \\frac{m}{\\rho}"], 2, "volume = masse ÷ masse volumique (g ÷ g/cm³ = cm³)"],
    ["la masse \\(m\\) en fonction du volume \\(V\\) et de la masse volumique \\(\\rho\\)", ["m = \\rho \\cdot V", "m = \\frac{V}{\\rho}", "m = \\frac{\\rho}{V}"], 0, "masse = masse volumique · volume"],
    ["le débit \\(D\\) en fonction du volume \\(V\\) et du temps \\(t\\)", ["D = V \\cdot t", "D = \\frac{V}{t}", "D = \\frac{t}{V}"], 1, "débit = volume ÷ temps (L/min)"],
    ["le temps \\(t\\) en fonction du volume \\(V\\) et du débit \\(D\\)", ["t = V \\cdot D", "t = \\frac{D}{V}", "t = \\frac{V}{D}"], 2, "temps = volume ÷ débit (L ÷ L/min = min)"]];
  const quelleFormule = () => { const [txt, opts, k, why] = pk(FORM); const o = mix(opts.map((f, i) => [M(f), i === k, "regarde les unités : " + why + "."]));
    return choose("Quelle formule donne " + txt + " ?", o, why + ".", { ctx: "quelle-formule", guide: [GS("Le résultat s'obtient-il par un produit (1) ou par un quotient (2) ?", k === 0 ? 1 : 2, why + ".")] }); };
  // ---------- unité de masse volumique (Q2) ----------
  const uniteMV = () => { const good = pk(["\\text{t/m}^3", "\\text{mg/dL}", "\\text{g/L}", "\\text{kg/dm}^3", "\\text{g/cm}^3"]), bad = mix(["\\text{kg/m}^2", "\\text{dm}^3\\text{/g}", "\\text{g}^3\\text{/L}", "\\text{m}^3\\text{/h}", "\\text{km/h}"]).slice(0, 3);
    const o = mix([[M(good), true, ""]].concat(bad.map((b) => [M(b), false, M(b) + " n'est pas une masse divisée par un volume."])));
    return choose("Laquelle de ces unités est une unité de masse volumique ?", o, M(good) + " : une masse divisée par un volume.", { ctx: "unite-mv" }); };
  // ---------- circuit (Q3) ----------
  const circuit = () => { const L = pk([1, 1.2, 0.8, 1.5]), d = pk([0.5, 0.4, 0.6]), n = pk([30, 40, 50, 60]), v = pk([120, 150, 160, 180]), tour = 2 * L + Math.PI * d, tot = n * tour, h = tot / v, mins = Math.round(h * 60);
    return Qv("Un circuit est formé de deux lignes droites parallèles de " + U(L, "km") + " et de deux virages en demi-cercle de diamètre " + U(d, "km") + ". Un pilote fait " + n + " tours à la vitesse moyenne de " + U(v, "km/h") + ". Combien de temps lui faut-il, en minutes (arrondi à la minute) ?", mins,
      "Un tour : " + M("2 \\cdot " + D(L) + " + \\pi \\cdot " + D(d) + " \\approx " + D(+tour.toFixed(3))) + " km ; " + n + " tours : " + M("\\approx " + D(+tot.toFixed(2))) + " km ; " + M("t = \\frac{d}{v} \\approx " + D(+h.toFixed(4))) + " h ≈ " + mins + " min (" + hm(h) + ").",
      { ctx: "circuit", fig: FIG.stadium ? FIG.stadium(L, d) : undefined, guide: [GS("Longueur d'un tour (deux droites + un cercle entier de diamètre " + D(d) + " km), en km au millième ?", +tour.toFixed(3), M("2 \\cdot " + D(L) + " + \\pi \\cdot " + D(d) + " \\approx " + D(+tour.toFixed(3))) + " km.", 0.002), GS("Distance totale (km, au centième) ?", +tot.toFixed(2), M(D(+tot.toFixed(2))) + " km.", 0.05), GS("Durée en minutes ?", mins, M(mins) + " min.")],
        traps: [TR(Math.round((n * (2 * L + 2 * Math.PI * d)) / v * 60), "Deux demi-cercles font UN cercle : périmètre π · d."), TR(Math.round(h * 100), "Les heures décimales ne sont pas des minutes : multiplie par 60.")] }); };
  // ---------- lumière Terre–Mars (Q4) ----------
  const lumiere = () => { const dk = pk([2.25, 0.78, 1.5, 3.6, 2.7, 1.2]), s = (dk * 1e8) / 3e5, mn = Math.floor(s / 60), sec = Math.round(s - 60 * mn);
    return Qv("La lumière parcourt " + M("300\\text{'}000") + " km/s. Ce jour-là, la Terre et Mars sont à environ " + M(D(dk) + " \\cdot 10^8") + " km. Combien de temps la lumière met-elle pour aller de l'une à l'autre ? Donne le nombre de secondes (au total).", Math.round(s),
      M("t = \\frac{" + D(dk) + " \\cdot 10^8}{3 \\cdot 10^5} = " + D(Math.round(s)) + "") + " s, soit " + mn + " min " + sec + " s.",
      { ctx: "lumiere-mars", guide: [GS("Durée " + M("t = d \\div v") + ", en secondes ?", Math.round(s), M(D(Math.round(s))) + " s, soit " + mn + " min " + sec + " s.")],
        traps: [TR(Math.round(s / 60), "Ce sont des minutes ; on demande les secondes au total."), TR(Math.round(dk * 1e8 * 3e5), "Tu as multiplié distance et vitesse : cherche combien de secondes il faut.")] }); };
  // ---------- conversions de l'évaluation (Q5, Q8) ----------
  const dmmin = () => { const v = pk([27500, 12500, 4500, 37500, 20000, 7500]), kmh = (v / 1e4) * 60;
    return Qv("Convertis " + U(v, "dm/min") + " en km/h.", kmh, M(D(v) + "\\ \\text{dm/min} = " + D(v / 1e4) + "\\ \\text{km/min} = " + D(v / 1e4) + " \\cdot 60 = " + D(kmh)) + " km/h.",
      { ctx: "dm-min", guide: [GS("Combien de km par minute ? (1 km = 10'000 dm)", v / 1e4, M(D(v / 1e4)) + " km/min."), GS("Par heure ?", kmh, M(D(kmh)) + " km/h.")],
        traps: [TR((v / 1e3) * 60, "1 km = 10'000 dm (et non 1'000)."), TR(v / 1e4 / 60, "En une heure on va 60 fois plus loin qu'en une minute : multiplie par 60.")] }); };
  const tm3gl = () => { const v = pk([5.3, 2.7, 0.92, 7.8, 1.03, 11.3]);
    return Qv("Convertis " + U(v, "t/m³") + " en g/L.", v * 1000, M("1\\ \\text{t/m}^3 = \\frac{1\\text{'}000\\text{'}000\\ \\text{g}}{1\\text{'}000\\ \\text{L}} = 1\\text{'}000\\ \\text{g/L}") + " (ou : t/m³ = kg/dm³ = kg/L), donc " + M(D(v) + "\\ \\text{t/m}^3 = " + D(v * 1000)) + " g/L.",
      { ctx: "t-m3-g-l", guide: [GS("1 t/m³ vaut combien de kg/L ?", 1, "1 t = 1'000 kg et 1 m³ = 1'000 L : 1 kg/L."), GS("Et en g/L (1 kg = 1'000 g) ?", v * 1000, M(D(v) + " \\cdot 1'000 = " + D(v * 1000)) + " g/L.")],
        traps: [TR(v, "Tu t'es arrêté aux kg/L : on demande des g/L."), TR(v * 1e6, "Tu as converti la masse, mais pas le volume (il est en m³).")] }); };
  // ---------- masse volumique en kg/m³ puis volume en mL (Q7), poutre (Q9), robinet (Q10) ----------
  const boisT = () => { const [m, V] = pk([[7.2, 9], [5.4, 6], [3.6, 5], [6.3, 9], [4.8, 8]]), rho = (m * 1000) / V;
    return Qv(U(m, "t") + " de bois occupent " + U(V, "m³") + ". Calcule la masse volumique de ce bois en kg/m³.", rho, M("\\rho = \\frac{" + D(m * 1000) + "\\ \\text{kg}}{" + D(V) + "\\ \\text{m}^3} = " + D(rho)) + " kg/m³.",
      { ctx: "bois-t", guide: [GS("Masse en kg ?", m * 1000, M(D(m * 1000)) + " kg."), GS("Masse volumique (kg/m³) ?", rho, M(D(rho)) + " kg/m³.")],
        traps: [TR(m / V, "Convertis d'abord les tonnes en kg."), TR(V / (m * 1000), "Masse volumique = masse ÷ volume.")] }); };
  const huileML = () => { const [rho, g] = pk([[900, 585], [800, 360], [920, 690], [750, 300], [1250, 500]]), mL = (g / rho) * 1000;
    return Qv("Une huile a une masse volumique de " + U(rho, "kg/m³") + ". Quel volume (en mL) occupent " + U(g, "g") + " de cette huile ?", mL, M(D(rho) + "\\ \\text{kg/m}^3 = " + D(rho / 1000) + "\\ \\text{g/cm}^3") + " ; " + M("V = \\frac{" + g + "}{" + D(rho / 1000) + "} = " + D(mL)) + " cm³ = " + D(mL) + " mL.",
      { ctx: "huile-ml", guide: [GS("Masse volumique en g/cm³ ?", rho / 1000, M(D(rho / 1000)) + " g/cm³."), GS("Volume en cm³ (= mL) ?", mL, M(D(mL)) + " mL.")],
        traps: [TR(g * rho / 1000, "Tu as multiplié : ce volume d'huile pèserait bien plus que " + g + " g."), TR(g / rho, "Convertis la masse volumique en g/cm³ (1 cm³ = 1 mL).")] }); };
  const poutre = () => { const L = pk([4, 3, 5, 2.5]), b = pk([20, 15, 25]), h = pk([15, 12, 10]), rho = pk([0.7, 0.6, 0.8, 0.5]), Vc = L * 100 * b * h, kg = (Vc * rho) / 1000;
    return Qv("Une poutre en bois a la forme d'un pavé droit de " + U(L, "m") + " × " + U(b, "cm") + " × " + U(h, "cm") + ". La masse volumique de ce bois est de " + U(rho, "g/cm³") + ". Calcule la masse de la poutre en kg.", kg,
      "Volume : " + M(D(L * 100) + " \\cdot " + b + " \\cdot " + h + " = " + D(Vc)) + " cm³ ; masse " + M(D(Vc) + " \\cdot " + D(rho) + " = " + D(Vc * rho)) + " g = " + D(kg) + " kg.",
      { ctx: "poutre", guide: [GS("Volume en cm³ (" + D(L) + " m = " + D(L * 100) + " cm) ?", Vc, M(D(Vc)) + " cm³."), GS("Masse en g ?", Vc * rho, M(D(Vc * rho)) + " g."), GS("En kg ?", kg, M(D(kg)) + " kg.")],
        traps: [TR((L * b * h * rho) / 1000, "Mets toutes les longueurs dans la même unité : " + D(L) + " m = " + D(L * 100) + " cm."), TR(Vc * rho, "La masse est demandée en kg : divise par 1'000.")] }); };
  const seau = () => { const [V, s] = pk([[18, 45], [12, 30], [10, 40], [15, 60], [8, 20]]), q = V / s, m3h = (q * 3600) / 1000, P = pk([36, 24, 45, 18]), hP = P / m3h;
    return Qv("Un robinet remplit un seau de " + U(V, "L") + " en " + U(s, "s") + ". Calcule son débit en m³/h, puis le temps (en heures) qu'il faut pour remplir une piscine de " + U(P, "m³") + ". Donne ce temps.", hP,
      "Débit " + M(D(V) + " : " + s + " = " + D(q)) + " L/s = " + M(D(q) + " \\cdot 3\\text{'}600 = " + D(q * 3600)) + " L/h = " + D(m3h) + " m³/h ; " + M("t = \\frac{" + P + "}{" + D(m3h) + "} = " + D(+hP.toFixed(4))) + " h.",
      { ctx: "seau-debit", round: Number.isInteger(r6(hP * 100)) ? undefined : 0.01, guide: [GS("Débit en L/s ?", q, M(D(q)) + " L/s."), GS("Débit en m³/h ?", m3h, M(D(m3h)) + " m³/h."), GS("Temps en heures (au centième si besoin) ?", +hP.toFixed(2), M(D(+hP.toFixed(2))) + " h.", 0.01)],
        traps: [TR(P / q, "Mets le débit et le volume dans les mêmes unités (m³ et m³/h)."), TR(P * m3h, "Temps = volume ÷ débit.")] }); };

  /* 12.12 (/contenu, audit de difficulté de 11e, grille N1–N3 : N3 = problème à contexte, plusieurs étapes à organiser seul) :
     ucomp et gquot n'avaient au N3 que des conversions d'une ligne, aussi servies au N2 (dm/min, débits m³/h → L/min) ou une
     masse volumique en une division (bois-t, cuves) : formes neuves, le N2 garde les conversions directes. */
  const fuite = () => { const s = pk([2, 3, 4, 6]), g = 20, j = 7, n = (j * 86400) / s, mL = n / g, L = mL / 1000;
    return Qv("Un robinet mal fermé laisse tomber une goutte toutes les " + M(s) + " secondes. Il faut " + M(g) + " gouttes pour faire " + U(1, "mL") + ". Combien de litres d'eau perd-on ainsi en une semaine ?", L,
      "En une semaine : " + M("7 \\cdot 24 \\cdot 3\\text{'}600 = 604\\text{'}800") + " s, donc " + M("604\\text{'}800 \\div " + s + " = " + D(n)) + " gouttes ; " + M(D(n) + " \\div " + g + " = " + D(mL)) + " mL = " + D(L) + " L.",
      { ctx: "fuite", guide: [GS("Plan : on compte les secondes d'une semaine, puis les gouttes, puis les mL. Combien de secondes dans une semaine ?", 604800, M("7 \\cdot 24 \\cdot 3\\text{'}600 = 604\\text{'}800") + " s."), GS("Nombre de gouttes ?", n, M("604\\text{'}800 \\div " + s + " = " + D(n)) + "."), GS("Volume en mL ?", mL, M(D(n) + " \\div " + g + " = " + D(mL)) + " mL."), GS("En litres ?", L, M(D(L)) + " L.")],
        traps: [TR(mL, "Ce sont des millilitres : 1 L = 1'000 mL."), TR(L / 7, "C'est la perte d'UNE journée ; on demande une semaine."), TR((n * g) / 1000, "20 gouttes font 1 mL : on divise le nombre de gouttes par 20.")] }); };
  const pompes = () => { const [a, ra] = pk([[1.8, 30], [2.4, 40], [3, 50], [3.6, 60]]), rb = pk([24, 45, 48, 75, 90].filter((x) => x !== ra)), V = 3600, ta = V / ra, tb = V / rb, d = Math.abs(ta - tb);
    return Qv("Pour vider une cave inondée de " + U(3.6, "m³") + " d'eau, on peut louer la pompe A, qui débite " + U(a, "m³/h") + ", ou la pompe B, qui débite " + U(rb, "L/min") + ". De combien de minutes la pompe la plus rapide termine-t-elle avant l'autre ?", d,
      "Pompe A : " + M(D(a) + "\\ \\text{m}^3\\text{/h} = " + D(a * 1000) + "\\ \\text{L} \\div 60\\ \\text{min} = " + ra) + " L/min. Durées : A " + M("3\\text{'}600 \\div " + ra + " = " + D(ta)) + " min, B " + M("3\\text{'}600 \\div " + rb + " = " + D(tb)) + " min ; écart " + M(D(d)) + " min.",
      { ctx: "pompes", guide: [GS("Plan : mêmes unités pour les deux pompes. Débit de la pompe A en L/min ?", ra, M(D(a * 1000) + " \\div 60 = " + ra) + " L/min."), GS("Volume de la cave en L ?", V, M("3{,}6\\ \\text{m}^3 = 3\\text{'}600") + " L."), GS("Durée de la pompe A (min) ?", ta, M(D(ta)) + " min."), GS("Durée de la pompe B (min) ?", tb, M(D(tb)) + " min."), GS("Écart (min) ?", d, M(D(d)) + " min.")],
        traps: [TR(Math.abs(3.6 / a - tb), "La durée de la pompe A se calcule en heures avec les m³ : convertis-la en minutes."), TR(Math.abs(ra - rb), "C'est l'écart des débits ; on demande l'écart des durées.")] }); };
  /* 13.12 (/contenu, tri 11e, carte 3 validée par l'enseignant : « écrire 3 vrais N3 ucomp ») : problèmes où la conversion d'une
     unité composée est une étape d'un raisonnement à organiser seul (données à chercher, piège classique), sans figure. */
  const tunnel = () => { for (let t = 0; t < 40; t++) { const vk = pk([54, 72, 90, 108]), v = vk / 3.6, Lt = pk([150, 200, 250, 300, 400]), s = R.int(40, 150), Lu = v * s - Lt;
      if (!Number.isInteger(r6(Lu)) || Lu % 100 || Lu < 800 || Lu > 3000) continue;
      return Qv("Un train de " + U(Lt, "m") + " de long roule à " + U(vk, "km/h") + " et traverse un tunnel de " + U(Lu / 1000, "km") + ". Combien de secondes s'écoulent entre le moment où l'avant de la locomotive entre dans le tunnel et celui où le dernier wagon en sort ?", s,
        "Vitesse : " + M(vk + " \\div 3{,}6 = " + D(v)) + " m/s. Pour que le dernier wagon sorte, l'avant du train parcourt le tunnel ET la longueur du train : " + M(D(Lu) + " + " + Lt + " = " + D(Lu + Lt)) + " m. Durée : " + M(D(Lu + Lt) + " \\div " + D(v) + " = " + s) + " s.",
        { ctx: "tunnel", guide: [GS("Plan : vitesse en m/s, puis distance parcourue par l'avant du train, puis durée. Vitesse en m/s ?", v, M(vk + " \\div 3{,}6 = " + D(v)) + " m/s."),
          GS("Distance parcourue par l'avant du train jusqu'à ce que le dernier wagon sorte (en m) ?", Lu + Lt, "Le tunnel plus la longueur du train : " + M(D(Lu) + " + " + Lt + " = " + D(Lu + Lt)) + " m."), GS("Durée (s) ?", s, M(D(Lu + Lt) + " \\div " + D(v) + " = " + s) + " s.")],
          traps: [TR(r6(Lu / v), "C'est le moment où la locomotive sort ; le dernier wagon est encore " + Lt + " m derrière : ajoute la longueur du train."), TR(r6((Lu + Lt) / vk), "La vitesse est en km/h et la distance en m : convertis la vitesse en m/s (÷ 3,6)."), TR(r6((Lu - Lt) / v), "Le train doit parcourir le tunnel PLUS sa longueur, pas moins.")] }); } return null; };
  const benne = () => { for (let t = 0; t < 40; t++) { const [nom, rho] = pk([["du sable", 1.6], ["du gravier", 1.8], ["de la terre", 1.5], ["du sable mouillé", 2]]), [a, b] = pk([[4, 2.5], [4.5, 2], [5, 2.4], [3.6, 2.5], [4, 2.2]]), A = r6(a * b), h = 5 * R.int(6, 16), M0 = r6((rho * A * h) / 100);
      if (!Number.isInteger(r6(M0 * 10)) || M0 < 5 || M0 > 20) continue; const V = r6(M0 / rho);
      return Qv("La benne d'un camion a un fond rectangulaire de " + U(a, "m") + " sur " + U(b, "m") + ". Le camion peut transporter au plus " + U(M0, "t") + ". On y charge " + nom + ", de masse volumique " + U(rho, "g/cm³") + ", en une couche d'épaisseur régulière. Jusqu'à quelle hauteur (en cm) peut-on remplir la benne sans dépasser la charge permise ?", h,
        M(D(rho) + "\\ \\text{g/cm}^3 = " + D(rho * 1000) + "\\ \\text{kg/m}^3 = " + D(rho) + "\\ \\text{t/m}^3") + ". Volume permis : " + M(D(M0) + " \\div " + D(rho) + " = " + D(V)) + " m³. Aire du fond : " + M(D(a) + " \\cdot " + D(b) + " = " + D(A)) + " m². Hauteur : " + M(D(V) + " \\div " + D(A) + " = " + D(h / 100)) + " m, soit " + h + " cm.",
        { ctx: "benne", hint: "1 g/cm³ = 1 t/m³. Volume = masse ÷ masse volumique ; puis hauteur = volume ÷ aire du fond (en m, puis en cm)." /* 13.12 : indice propre (celui de ucomp parlait de km/h) */, guide: [GS("Plan : masse volumique en t/m³, puis volume permis, puis hauteur. Combien de tonnes pèse 1 m³ de ce chargement ?", rho, M(D(rho) + "\\ \\text{g/cm}^3 = " + D(rho * 1000) + "\\ \\text{kg/m}^3 = " + D(rho)) + " t/m³."),
          GS("Volume permis (m³) ?", V, M(D(M0) + " \\div " + D(rho) + " = " + D(V)) + " m³."), GS("Aire du fond de la benne (m²) ?", A, M(D(a) + " \\cdot " + D(b) + " = " + D(A)) + " m²."), GS("Hauteur (cm) ?", h, M(D(V) + " \\div " + D(A) + " = " + D(h / 100)) + " m = " + h + " cm.")],
          traps: [TR(r6(h / 100), "C'est la hauteur en mètres ; on la demande en cm."), TR(r6((M0 * rho) / A * 100), "Volume = masse ÷ masse volumique, pas masse · masse volumique."), TR(r6(M0 / A * 100), "Il faut d'abord passer de la masse au volume, avec la masse volumique.")] }); } return null; };
  const coeur = () => { for (let t = 0; t < 40; t++) { const b = pk([60, 64, 70, 72, 75, 80]), e = pk([70, 75, 80]), Lh = r6((b * e * 60) / 1000), h = R.int(12, 40), VL = r6(Lh * h), V = r6(VL / 1000);
      if (!Number.isInteger(r6(V * 10)) || V < 3 || V > 15) continue; const mlmin = b * e;
      return Qv("Au repos, le cœur d'un adulte bat " + M(b) + " fois par minute et envoie " + U(e, "mL") + " de sang à chaque battement. Combien d'heures lui faut-il pour pomper autant de sang que le contenu d'une citerne de " + U(V, "m³") + " ?", h,
        "Débit : " + M(b + " \\cdot " + e + " = " + D(mlmin)) + " mL/min = " + D(mlmin / 1000) + " L/min, soit " + M(D(mlmin / 1000) + " \\cdot 60 = " + D(Lh)) + " L/h. Citerne : " + M(D(V) + "\\ \\text{m}^3 = " + D(VL)) + " L. Durée : " + M(D(VL) + " \\div " + D(Lh) + " = " + h) + " h.",
        { ctx: "coeur", hint: "Débit d'une minute = battements × volume d'un battement ; passe en L/h (÷ 1'000, × 60), mets la citerne en litres (1 m³ = 1'000 L), puis divise." /* 13.12 : indice propre (celui de ucomp parlait de km/h) */, guide: [GS("Plan : débit du cœur en L/h, volume de la citerne en L, puis durée. Débit en mL/min ?", mlmin, M(b + " \\cdot " + e + " = " + D(mlmin)) + " mL/min."),
          GS("Débit en L/h ?", Lh, M(D(mlmin / 1000) + "\\ \\text{L/min} \\cdot 60 = " + D(Lh)) + " L/h."), GS("Volume de la citerne en L ?", VL, M(D(V) + "\\ \\text{m}^3 = " + D(VL)) + " L."), GS("Durée (h) ?", h, M(D(VL) + " \\div " + D(Lh) + " = " + h) + " h.")],
          traps: [TR(r6(VL / (mlmin / 1000)), "C'est la durée en minutes : divise par 60 pour l'avoir en heures."), TR(r6(V / Lh), "Mets le volume en litres (1 m³ = 1'000 L) avant de diviser."), TR(r6((VL * 1000) / (b * e * 60 * 1000)), "Le débit est en mL : 1 L = 1'000 mL.")] }); } return null; };
  const baignoire = () => { const d = pk([12, 15, 18]), f = pk([2, 3]), k = R.int(9, 14), V = (d - f) * k;
    return Qv("Une baignoire de " + U(V, "L") + " se remplit avec un robinet qui débite " + U(d, "L/min") + ", mais la bonde mal fermée laisse s'écouler " + U(f, "L/min") + ". Combien de minutes faut-il pour remplir la baignoire ?", k,
      "Chaque minute, il reste " + M(d + " - " + f + " = " + (d - f)) + " L dans la baignoire ; " + M(V + " \\div " + (d - f) + " = " + k) + " min.",
      { ctx: "baignoire", guide: [GS("Plan : quel volume reste réellement dans la baignoire chaque minute (en L) ?", d - f, M(d + " - " + f + " = " + (d - f)) + " L/min."), GS("Durée (min) ?", k, M(V + " \\div " + (d - f) + " = " + k) + " min.")],
        traps: [TR(V / d, "Tu as oublié la fuite de la bonde."), TR(V / (d + f), "Tu as ajouté la fuite : elle enlève de l'eau, elle n'en apporte pas.")] }); };
  const lingot = () => { const [nom, rho] = pk([["de l'aluminium", 2.7], ["du fer", 7.9], ["du cuivre", 8.9], ["de l'argent", 10.5], ["du plomb", 11.3]]), a = pk([8, 10, 12]), b = pk([4, 5, 6]), e = pk([20, 25, 30]), V = (a * b * e) / 10, kg = r6((rho * V) / 1000);
    return Qv("Un lingot métallique a la forme d'un pavé droit de " + U(a, "cm") + " sur " + U(b, "cm") + " et " + U(e, "mm") + " d'épaisseur. Il pèse " + U(kg, "kg") + ". Calcule sa masse volumique (en g/cm³), puis trouve le métal dans ce tableau : aluminium 2,7 ; fer 7,9 ; cuivre 8,9 ; argent 10,5 ; plomb 11,3 (en g/cm³). Donne la masse volumique.", rho,
      "Volume : " + M(a + " \\cdot " + b + " \\cdot " + D(e / 10) + " = " + D(V)) + " cm³ (" + e + " mm = " + D(e / 10) + " cm) ; masse " + M(D(kg) + "\\ \\text{kg} = " + D(r6(kg * 1000))) + " g ; " + M("\\rho = " + D(r6(kg * 1000)) + " \\div " + D(V) + " = " + D(rho)) + " g/cm³ : c'est " + nom + ".",
      { ctx: "lingot", guide: [GS("Plan : volume en cm³, masse en g, puis masse ÷ volume. Volume du lingot (cm³) ?", V, M(a + " \\cdot " + b + " \\cdot " + D(e / 10) + " = " + D(V)) + " cm³."), GS("Masse en g ?", r6(kg * 1000), M(D(r6(kg * 1000))) + " g."), GS("Masse volumique (g/cm³) ?", rho, M(D(rho)) + " g/cm³ : c'est " + nom + ".")],
        traps: [TR(r6((kg * 1000) / (a * b * e)), "L'épaisseur est en mm : " + e + " mm = " + D(e / 10) + " cm."), TR(r6(kg / V), "La masse est en kg : convertis-la en g.")] }); };

  /* 16.12 (/contenu difficulté 11e, lecture critique du 16.12) : N1 de masse volumique MÂCHÉ (l'équivalence est donnée : un
     seul facteur × ou ÷ 1'000, décision de l'enseignant du 13.12, carte 3) ; les conversions par les cm³ passent au N2. */
  const mvVers = () => { const [nom, g] = pk([["L'or", 19.3], ["L'argent", 10.5], ["Le fer", 7.9], ["Le cuivre", 8.9], ["L'aluminium", 2.7], ["Le plomb", 11.3], ["Le verre", 2.5]]);
    return Qv(nom + " a une masse volumique de " + U(g, "g/cm³") + ". Sachant que " + M("1\\ \\text{g/cm}^3 = 1\\text{'}000\\ \\text{kg/m}^3") + ", exprime-la en kg/m³.", r6(g * 1000), M(D(g) + "\\ \\text{g/cm}^3 = " + D(g) + " \\cdot 1\\text{'}000 = " + D(g * 1000)) + " kg/m³.",
      { ctx: "mv-kgm3", guide: [GS("Chaque g/cm³ vaut 1'000 kg/m³. Combien de kg/m³ ?", r6(g * 1000), M(D(g) + " \\cdot 1\\text{'}000 = " + D(g * 1000)) + " kg/m³.")],
        traps: [TR(r6(g / 1000), "Tu as divisé : 1 m³ de ce métal pèse bien plus lourd qu'1 cm³."), TR(r6(g * 3.6), "Le 3,6 ne sert que pour m/s ↔ km/h.")] }); };
  const mvDepuis = () => { const [nom, k] = pk([["La glace", 920], ["Le bois de chêne", 750], ["L'eau de mer", 1025], ["Le béton", 2400], ["Le granit", 2700], ["Le liège", 240], ["L'essence", 750]]);
    return Qv(nom + " a une masse volumique de " + U(k, "kg/m³") + ". Sachant que " + M("1\\text{'}000\\ \\text{kg/m}^3 = 1\\ \\text{g/cm}^3") + ", exprime-la en g/cm³.", r6(k / 1000), M(D(k) + "\\ \\text{kg/m}^3 = " + D(k) + " \\div 1\\text{'}000 = " + D(k / 1000)) + " g/cm³.",
      { ctx: "mv-gcm3", guide: [GS("1'000 kg/m³ font 1 g/cm³. Combien de g/cm³ ?", r6(k / 1000), M(D(k) + " \\div 1\\text{'}000 = " + D(k / 1000)) + " g/cm³.")],
        traps: [TR(k * 1000, "Tu as multiplié : 1 cm³ pèse bien moins qu'1 m³."), TR(r6(k / 3.6), "Le 3,6 ne sert que pour m/s ↔ km/h.")] }); };
  /* 16.12 (même passe) : vrais N3 de vitesse à la place des records (une division, déjà au N2) et de la lumière Terre–Mars
     (une division) : l'écho (aller-retour, problème inverse) et le rattrapage (avance, vitesse de rapprochement). */
  const echo = () => { const c = pk([["sonar", "Un bateau envoie un son vers le fond de la mer ; l'écho revient au bateau", 1500, "m/s", [0.4, 0.6, 0.8, 1.2, 1.4], "s", "la profondeur de la mer à cet endroit (en m)", "m"],
      ["falaise", "Face à une falaise, Inès crie ; elle entend l'écho", 340, "m/s", [1.5, 2.5, 3, 3.5, 5], "s", "la distance entre Inès et la falaise (en m)", "m"],
      ["lune", "Un rayon laser envoyé de la Terre se réfléchit sur un miroir posé sur la Lune et revient", 300000, "km/s", [2.5, 2.52, 2.56, 2.6, 2.7], "s", "la distance Terre–Lune (en km)", "km"]]);
    const t = pk(c[4]), d = r6((c[2] * t) / 2);
    return Qv(c[1] + " " + U(t, c[5]) + " plus tard. " + (c[0] === "lune" ? "La lumière" : "Le son") + " va à " + U(c[2], c[3]) + (c[0] === "sonar" ? " dans l'eau" : "") + ". Calcule " + c[6] + ".", d,
      "En " + D(t) + " s, " + (c[0] === "lune" ? "la lumière" : "le son") + " fait l'aller ET le retour : " + M(D(c[2]) + " \\cdot " + D(t) + " = " + D(r6(c[2] * t))) + " " + c[7] + ", donc la distance est la moitié : " + M(D(r6(c[2] * t)) + " \\div 2 = " + D(d)) + " " + c[7] + ".",
      { ctx: "echo-" + c[0], guide: [GS("Plan : quel chemin parcourt " + (c[0] === "lune" ? "la lumière" : "le son") + " pendant ces " + D(t) + " s ? Longueur de ce chemin (en " + c[7] + ") ?", r6(c[2] * t), M(D(c[2]) + " \\cdot " + D(t) + " = " + D(r6(c[2] * t))) + " " + c[7] + " (aller et retour)."), GS("Distance cherchée (en " + c[7] + ") ?", d, M(D(d)) + " " + c[7] + ".")],
        traps: [TR(r6(c[2] * t), "Pendant ce temps, l'onde a fait l'aller ET le retour."), TR(r6(c[2] / t), "Tu as divisé la vitesse par la durée : ce n'est pas une distance.")] }); };
  const rattrape = () => { for (let n = 0; n < 60; n++) { const [qui, le, v1] = pk([["un cycliste", "le cycliste", 18], ["une cycliste", "la cycliste", 20], ["un randonneur à vélo", "le randonneur", 15], ["un tracteur", "le tracteur", 24], ["une trottinette électrique", "la trottinette", 12]]), [veh, la, il, v2] = pk([["une voiture", "la voiture", "elle", 54], ["une moto", "la moto", "elle", 60], ["un bus", "le bus", "il", 45], ["une voiture", "la voiture", "elle", 66], ["un scooter", "le scooter", "il", 36]]), r = pk([15, 20, 30, 40, 45, 60]);
      if (v2 <= v1 * 1.5) continue; const av = r6((v1 * r) / 60), t = r6((av / (v2 - v1)) * 60);
      if (!Number.isInteger(t) || t < 5 || t > 90) continue; const h0 = pk([8, 9, 13, 14]);
      return Qv("À " + h0 + " h, " + qui + " part de la gare et roule à " + U(v1, "km/h") + ". À " + (r === 60 ? h0 + 1 + " h" : h0 + " h " + r) + ", " + veh + " part de la même gare, sur la même route, à " + U(v2, "km/h") + ". Combien de minutes après son départ " + la + " rattrape-t-" + il + " " + le + " ?", t,
        "Avance au départ : " + M(v1 + " \\cdot \\frac{" + r + "}{60} = " + D(av)) + " km. L'écart se réduit de " + M(v2 + " - " + v1 + " = " + (v2 - v1)) + " km chaque heure : il faut " + M("\\frac{" + D(av) + "}{" + (v2 - v1) + "}") + " h, soit " + M("\\frac{" + D(av) + "}{" + (v2 - v1) + "} \\cdot 60 = " + t) + " min.",
        { ctx: "rattrape", guide: [GS("Plan : avance du premier, puis vitesse à laquelle l'écart se réduit, puis durée. Avance (en km) au moment du 2e départ ?", av, M(v1 + " \\cdot \\frac{" + r + "}{60} = " + D(av)) + " km."), GS("De combien de km l'écart diminue-t-il chaque heure ?", v2 - v1, M(v2 + " - " + v1 + " = " + (v2 - v1)) + " km/h."), GS("Durée (en min) ?", t, M("\\frac{" + D(av) + "}{" + (v2 - v1) + "}") + " h = " + t + " min.")],
          traps: [TR(r6((av / v2) * 60), "Tu as utilisé la vitesse du 2e seul ; or le 1er avance aussi pendant ce temps."), TR(r6(av / (v2 - v1)), "C'est la durée en heures ; on la demande en minutes."), TR(r6((av / (v2 + v1)) * 60), "Ils roulent dans le même sens : l'écart ne se réduit pas aussi vite.")] }); } return null; };
  /* 16.12 (même passe, lecture critique : N3 « estim-air » = le N2 avec des nombres à arrondir) : N3 inverses de gquot. */
  const salleInverse = () => { for (let n = 0; n < 60; n++) { const h = pk([2.5, 3, 3.5]), l = pk([5, 6, 8]), L = pk([7, 7.5, 8, 9, 9.5, 10, 10.5, 12]), V = r6(L * l * h), m = r6(1.2 * V);
      if (!Number.isInteger(r6(m * 10))) continue;
      return Qv("À 20 °C, l'air a une masse volumique de " + U(1.2, "kg/m³") + ". L'air d'une salle de " + U(h, "m") + " de haut pèse " + U(m, "kg") + ". La salle a " + U(l, "m") + " de large. Quelle est sa longueur (en m) ?", L,
        "Volume : " + M("V = \\frac{m}{\\rho} = \\frac{" + D(m) + "}{1{,}2} = " + D(V)) + " m³ ; aire du sol : " + M(D(V) + " \\div " + D(h) + " = " + D(r6(V / h))) + " m² ; longueur : " + M(D(r6(V / h)) + " \\div " + l + " = " + D(L)) + " m.",
        { ctx: "salle-inverse", guide: [GS("Plan : volume d'air, puis aire du sol, puis longueur. Volume de la salle (m³) ?", V, M(D(m) + " \\div 1{,}2 = " + D(V)) + " m³."), GS("Aire du sol (m²) ?", r6(V / h), M(D(V) + " \\div " + D(h) + " = " + D(r6(V / h))) + " m²."), GS("Longueur (m) ?", L, M(D(L)) + " m.")],
          traps: [TR(r6((m * 1.2) / (h * l)), "Le volume, c'est la masse divisée par la masse volumique."), TR(r6(m / (h * l)), "Tu as oublié la masse volumique : " + D(m) + " kg ne font pas " + D(m) + " m³.")] }); } return null; };
  const piscineHauteur = () => { for (let n = 0; n < 60; n++) { const q = pk([10, 12, 15, 20, 25]), hh = pk([1, 1.5, 2, 2.5, 3]), [a, b] = pk([[2.5, 1.5], [3, 2], [2, 1.6], [4, 2.5], [3, 2.4]]), VL = q * hh * 60, A = r6(a * b), hcm = r6((VL / 1000 / A) * 100);
      if (!Number.isInteger(r6(hcm * 10)) || hcm < 20 || hcm > 90) continue;
      return Qv("Un tuyau qui débite " + U(q, "L/min") + " a rempli pendant " + U(hh, "h") + " une piscine gonflable dont le fond est un rectangle de " + U(a, "m") + " sur " + U(b, "m") + ". Quelle est la hauteur de l'eau (en cm) ?", hcm,
        "Volume : " + M(q + " \\cdot " + D(hh * 60) + " = " + D(VL)) + " L = " + D(VL / 1000) + " m³ ; aire du fond : " + M(D(a) + " \\cdot " + D(b) + " = " + D(A)) + " m² ; hauteur : " + M(D(VL / 1000) + " \\div " + D(A) + " = " + D(hcm / 100)) + " m = " + D(hcm) + " cm.",
        { ctx: "piscine-hauteur", guide: [GS("Plan : volume d'eau, aire du fond, puis hauteur. Volume d'eau (en L) ?", VL, M(q + " \\cdot " + D(hh * 60) + " = " + D(VL)) + " L."), GS("Ce volume en m³ ?", VL / 1000, M(D(VL / 1000)) + " m³."), GS("Hauteur de l'eau (en cm) ?", hcm, M(D(VL / 1000) + " \\div " + D(A) + " = " + D(hcm / 100)) + " m = " + D(hcm) + " cm.")],
          traps: [TR(r6(hcm / 100), "C'est la hauteur en mètres ; on la demande en cm."), TR(r6(VL / A), "Mets le volume en m³ (1 m³ = 1'000 L) avant de diviser par l'aire en m²."), TR(r6((q * hh * 1000 / A) * 100 / 1000), "Une heure compte 60 minutes : le débit est par minute.")] }); } return null; };

  // ---------- niveaux ----------
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = {};
  const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv); }); };
  globalThis.PR11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  add("vitesse", 1, [old("vitesse", 1, ["voiture", "train"]), old("vitesse", 1, ["oiseau", "avion"]), old("vitesse", 1, ["orage", "rando"]), quelleFormule]); /* 11.12 (grille, problèmes à contexte) : N1 = deux nombres, mêmes unités, une opération ; durées en h et min, mm/s → m/h, estimations au N2 */
  add("vitesse", 2, [old("vitesse", 2, ["car", "aviron", "velo"]), old("vitesse", 2, ["voiture", "train", "bus", "bateau"]), old("vitesse", 2, ["glacier", "escargot", "chenille"]), old("vitesse", 2, ["estim-tgv", "estim-car", "estim-voiture", "estim-camion"]), old("vitesse", 3, ["erreur"]), old("vitesse", 3, ["400m", "bolt", "flojo", "1500m"]), old("vitesse", 3, ["orage", "montagne"]), circuit, lumiere]);
  add("vitesse", 3, [old("vitesse", 3, ["voiture", "moto", "velo"], "ar"), old("vitesse", 3, ["train", "car"], "2t"), circuit, echo, rattrape]); /* 16.12 (difficulté 11e) : records et lumière Terre–Mars (une division, déjà au N2) retirés du N3 */
  /* 13.12 (enseignant, carte 3 du tri 11e : « suis tes recommandations ») : la règle s'applique malgré la sonde — conversion à
     UN facteur (× 1000, ÷ 60, × 3,6) au N1, à DEUX facteurs (m/min → km/h, L/min → m³/h) au N2 ; N3 = vrais problèmes
     (fuite, pompes, tunnel, benne, coeur) ; les conversions suivies d'une soustraction ou à deux facteurs dits descendent au N2. */
  add("ucomp", 1, [old("ucomp", 1, ["cheval", "vent", "sprint", "tram", "ski", "drone", "guepard", "oiseau", "tgv", "velo"]), mvDepuis, uniteMV, old("ucomp", 3, ["son-air", "son-eau", "colibri", "pingpong"]), mvVers]); /* 16.12 : masses volumiques mâchées (équivalence donnée) au N1, par les cm³ au N2 (lecture critique 16.12) */
  add("ucomp", 2, [old("ucomp", 1, ["nage", "marche", "escalator"]), old("ucomp", 2, ["robinet", "pompe"]), old("ucomp", 2, ["erreur"]), old("ucomp", 2, ["paresseux", "coccinelle", "fourmi"]), old("ucomp", 3, ["lavage", "cascade", "cave", "jardin"]), dmmin, tm3gl, old("ucomp", 3, ["montagne", "oiseaux", "route", "parc"]), old("ucomp", 2, ["glace", "granit", "chene", "mer"]), old("ucomp", 2, ["fer", "or", "argent", "cuivre"])]);
  add("ucomp", 3, [fuite, pompes, tunnel, benne, coeur]); /* 11.12 (grille) : m/min → m/s (une division) au niveau 2 ; 12.12 (audit) : dm/min et débits m³/h → L/min (déjà au N2) retirés du N3, fuite et pompes neuves */
  /* 11.12 (/contenu, grille de difficulté de 11e) : niveau 1 de tête (une opération, nombres simples) ; les masses volumiques
     à diviser en décimaux et les durées en min et s passent au niveau 2. */
  const debitSimple = () => { const d = pk([6, 8, 12, 15, 20, 25]), t = R.int(3, 9), inv = R.rand() < 0.5, w = pk([["Un robinet", "remplit un bac"], ["Une pompe", "remplit une cuve"], ["Un tuyau d'arrosage", "remplit un bassin"]]);
    if (inv) return Qv(w[0] + " " + w[1] + " de " + U(d * t, "L") + " en " + U(t, "min") + ". Quel est son débit (en L/min) ?", d, "Débit = volume ÷ durée : " + M(d * t + " \\div " + t + " = " + d) + " L/min.",
      { ctx: "debit-simple", guide: [GS("Litres par minute : " + M(d * t + " \\div " + t) + " = ?", d, M(d) + " L/min.")], traps: [TR(d * t * t, "Débit = volume ÷ durée, pas volume · durée.")] });
    return Qv(w[0] + " a un débit de " + U(d, "L/min") + ". Combien de litres coulent en " + U(t, "min") + " ?", d * t, "Volume = débit · durée : " + M(d + " \\cdot " + t + " = " + d * t) + " L.",
      { ctx: "debit-simple", guide: [GS("Volume = débit · durée = ?", d * t, M(d * t) + " L.")], traps: [TR(d / t, "Volume = débit · durée : on multiplie.")] }); };
  const masseDix = () => { const [nom, rho, u] = pk([["fer", 7.9, "g/cm³"], ["aluminium", 2.7, "g/cm³"], ["cuivre", 8.9, "g/cm³"], ["argent", 10.5, "g/cm³"], ["verre", 2.5, "g/cm³"]]), V = pk([10, 100]), inv = R.rand() < 0.5;
    if (inv) return Qv("Un objet en " + nom + " a un volume de " + U(V, "cm³") + " et une masse de " + U(rho * V, "g") + ". Quelle est sa masse volumique (en g/cm³) ?", rho, "Masse volumique = masse ÷ volume : " + M(D(rho * V) + " \\div " + V + " = " + D(rho)) + " g/cm³.",
      { ctx: "rho-dix", guide: [GS("Masse d'un cm³ : " + M(D(rho * V) + " \\div " + V) + " = ?", rho, M(D(rho)) + " g/cm³.")], traps: [TR(rho * V * V, "Tu as multiplié : la masse d'UN seul cm³ peut-elle dépasser celle de tout l'objet ?")] });
    return Qv((/^[aeiou]/.test(nom) ? "L'" : "Le ") + nom + " a une masse volumique de " /* 16.12 (commentaire gquot-1-lfi : « Le argent au lieu de L'argent ») */ + U(rho, u) + ". Quelle est la masse d'un objet en " + nom + " de " + U(V, "cm³") + " (en g) ?", rho * V, "Masse = masse volumique · volume : " + M(D(rho) + " \\cdot " + V + " = " + D(rho * V)) + " g.",
      { ctx: "masse-dix", guide: [GS("Masse = " + M(D(rho) + " \\cdot " + V) + " = ?", rho * V, M(D(rho * V)) + " g.")], traps: [TR(rho / V, "Masse = masse volumique · volume : on multiplie.")] }); };
  add("gquot", 1, [debitSimple, masseDix, masseDix, old("gquot", 1, ["essence", "huile", "miel", "lait"])]); /* 11.12 : masse volumique d'un liquide gardée au niveau 1 (4 formes par niveau) */
  add("gquot", 2, [old("gquot", 1, ["verre", "argent", "plomb", "cuivre"]), old("gquot", 1, ["cuivre-obj", "fer-obj", "plomb-obj", "or-obj", "alu-obj", "argent-obj"]), old("gquot", 1, ["alu-obj", "or-obj"]), old("gquot", 3, ["douche", "cuisine", "jardin"]), old("gquot", 2, ["erreur"]), old("gquot", 2, ["sable", "neige", "sapin", "pierre"]), old("gquot", 2, ["classe", "chambre", "musique"]), old("gquot", 2, ["plomb-bijou", "verre-bijou"]), old("gquot", 2, ["or-bijou", "cuivre-bijou"]), old("gquot", 3, ["arrosoir", "fontaine", "bouteille"]), huileML, boisT, old("gquot", 3, ["cuve", "aquarium", "piscine"]), old("gquot", 2, ["estim-air"])]);
  add("gquot", 3, [poutre, seau, salleInverse, baignoire, lingot, piscineHauteur]); /* 16.12 : estim-air (même calcul que le N2) au N2, deux inverses neufs */ /* 12.12 (audit de difficulté 11e) : bois-t (une conversion, une division, comme sable / neige) et cuves (m³ → L puis une division) au N2 ; baignoire et lingot neuves */
  const T11 = {
    vitesse: [["Calculer une vitesse moyenne", ["oiseau", "avion", "rando", "car", "aviron", "velo", "400m", "bolt", "flojo", "1500m"]], ["Calculer une distance ou une durée", ["voiture", "train", "bus", "bateau", "glacier", "escargot", "chenille", "orage", "montagne", "circuit", "lumiere-mars", "echo-sonar", "echo-falaise", "echo-lune"]], ["Vitesse moyenne sur plusieurs trajets", ["voiture-ar", "moto-ar", "velo-ar", "train-2t", "car-2t", "rattrape"]], ["Estimer, choisir la formule, trouver l'erreur", ["estim-tgv", "estim-car", "estim-voiture", "estim-camion", "quelle-formule", "erreur"]]],
    ucomp: [["Convertir une vitesse (km/h, m/s, m/min, dm/min)", ["cheval", "vent", "nage", "marche", "sprint", "tram", "escalator", "ski", "drone", "guepard", "oiseau", "tgv", "velo", "paresseux", "coccinelle", "fourmi", "montagne", "oiseaux", "route", "parc", "tunnel", "son-air", "son-eau", "colibri", "pingpong", "dm-min"]], ["Convertir une masse volumique (g/cm³, kg/m³, t/m³, g/L)", ["glace", "granit", "chene", "mer", "fer", "or", "argent", "cuivre", "t-m3-g-l", "unite-mv", "benne", "mv-kgm3", "mv-gcm3"]], ["Convertir un débit (L/min, m³/h)", ["robinet", "pompe", "lavage", "cascade", "cave", "jardin", "pompes", "fuite", "coeur"]], ["Trouver l'erreur", ["erreur"]]],
    gquot: [["Calculer une masse volumique", ["rho-dix", "verre", "argent", "plomb", "cuivre", "sable", "neige", "sapin", "pierre", "bois-t", "lingot"]], ["Calculer une masse ou un volume", ["masse-dix", "essence", "huile", "miel", "lait", "cuivre-obj", "fer-obj", "plomb-obj", "or-obj", "alu-obj", "argent-obj", "classe", "chambre", "musique", "plomb-bijou", "verre-bijou", "or-bijou", "cuivre-bijou", "estim-air", "huile-ml", "poutre", "salle-inverse"]], ["Débit, volume, durée", ["debit-simple", "douche", "cuisine", "jardin", "arrosoir", "fontaine", "bouteille", "cuve", "aquarium", "piscine", "seau-debit", "baignoire", "piscine-hauteur"]], ["Trouver l'erreur", ["erreur"]]] };
  const C11L = {
    vitesse: ["Vitesse, distance, durée ; quelle formule ?", "Records, circuit, lumière, erreur à trouver", "Vitesse moyenne sur plusieurs trajets, problèmes"],
    ucomp: ["km/h ↔ m/s, son, métaux, masse volumique : un facteur", "Deux facteurs : m/min → km/h, débits, t/m³ → g/L, comparer des vitesses", "Problèmes : fuite d'eau, deux pompes, train dans un tunnel, benne de camion, débit du cœur"],
    gquot: ["Masse volumique (liquides), masse, débit (calcul de tête)", "Masse volumique et volume en décimaux, débit en min et s, grands volumes, bijoux", "Poutre, robinet et piscine, baignoire qui fuit, lingot"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
})();
/* 01.12 b (/contenu, 3. 3D : espace, grandeurs et mesures de 11e « prêt pour le test ») : modelé sur les évaluations 1.4
   (volumes : conversions de contenances ; pyramide régulière par l'apothème ; prisme à base trapèze, cylindre, cône, boule :
   formule, valeur exacte avec π puis approchée ; vase et bille : l'eau déborde-t-elle ? ; cornet et demi-boule, pourcentage)
   et 1.5 (aires totales ; de l'aire d'une sphère au volume ; de l'aire totale d'une pyramide à son volume ; isoler r dans
   V = πr²h/3 ; agrandissements ×k² et ×k³ ; hauteur d'eau dans une cuve ; globe de cristal) de 11e de l'enseignant, et du
   référentiel du cycle (développement du cylindre et de la pyramide, perspective du cylindre, repère de l'espace).
   Même mécanisme que NO11 (VARX f.co = [11], f.only, posé dans src/ch11_gm.js) ; formes existantes reprises par leur ctx
   (renommé « -k » pour les agrandissements, dont le ctx « boule » / « pyr » désignait aussi un volume). */
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("vitesse", {
  "oiseau": "On connaît la vitesse et la durée : la distance est la vitesse fois la durée (les unités vont ensemble).",
  "train": (q) => /Combien (de minutes|d'heures)/.test(q.q) ? "On connaît la distance et la vitesse : combien de fois la distance d'une heure entre-t-elle dans le trajet ? Puis convertis en minutes." : "On connaît la vitesse et la durée : la distance est la vitesse fois la durée.", /* 16.12 : indice inversé au N2 (lecture critique, grave 1) */
  "orage": "Le son parcourt la distance pendant la durée entendue : distance = vitesse fois durée.",
  "voiture": (q) => /Combien (de minutes|d'heures)/.test(q.q) ? "On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?" : "Regarde ce que l'énoncé donne et ce qu'il demande : distance, vitesse ou durée ?",
  "avion": "On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?",
  "quelle-formule": "Pense aux unités : un volume divisé par un débit (volume par minute) donne des minutes.",
  "rando": "On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?",
  "erreur": "Regarde la conversion de la durée : les minutes ne sont pas des centièmes d'heure.",
  "lumiere-mars": "On cherche une durée : distance divisée par vitesse, avec la distance et la vitesse dans la même unité (km et km/s).",
  "aviron": "Convertis d'abord la durée en heures décimales (60 minutes dans une heure), puis divise la distance par la durée.",
  "car": "Convertis d'abord les minutes en heures décimales, puis divise la distance par la durée.",
  "montagne": "Le son parcourt la distance pendant la durée comptée : calcule la distance en mètres, puis convertis en km.",
  "estim-tgv": "Arrondis la distance et la durée à des nombres simples, puis divise.",
  "estim-camion": "Arrondis la distance et la durée à des nombres simples, puis divise.",
  "1500m": "Convertis la durée en secondes, calcule la vitesse en m/s, puis passe aux km/h (1 m/s = 3,6 km/h).",
  "flojo": "Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
  "escargot": "Une heure compte 3600 secondes : calcule la distance en mm, puis convertis en m.",
  "circuit": "Calcule d'abord la longueur d'un tour (deux droites et deux demi-cercles), puis la distance totale.",
  "bolt": "Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
  "400m": "Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
  "echo-sonar": "L'écho revient : pendant cette durée, le son fait un aller ET un retour.",
  "echo-falaise": "L'écho revient : pendant cette durée, le son fait un aller ET un retour.",
  "echo-lune": "Le rayon revient : pendant cette durée, la lumière fait un aller ET un retour.",
  "rattrape": "Quelle avance le premier a-t-il au départ du second ? Puis : de combien cet écart diminue-t-il chaque heure ?",
}, { seul: 11 });
indicesForme("gquot", {
  "rho-dix": "Masse volumique = masse d'un cm³ : divise la masse par le volume.",
  "lait": "La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
  "debit-simple": (q) => /Combien de litres/.test(q.q) ? "Le débit donne le volume écoulé en une minute : multiplie-le par le nombre de minutes." : "Débit = volume écoulé en une minute : divise le volume par la durée.",
  "huile": "La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
  "masse-dix": "La masse volumique donne la masse d'un cm³ : multiplie par le nombre de cm³.",
  "miel": "La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
  "essence": "La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
  "musique": "Calcule d'abord le volume de la pièce en m³ ; la masse volumique donne la masse d'un m³.",
  "fer-obj": "Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
  "neige": "Convertis d'abord la masse en kg, puis divise par le volume en m³.",
  "aquarium": "Convertis le volume en litres (1 m³ = 1000 L), puis divise par le débit.",
  "alu-obj": "Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
  "chambre": "Calcule d'abord le volume de la pièce en m³ ; la masse volumique donne la masse d'un m³.",
  "plomb-bijou": "Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
  "arrosoir": "Calcule le débit par seconde, puis passe à la minute (60 secondes).",
  "classe": "Calcule d'abord le volume de la salle en m³ ; la masse volumique donne la masse d'un m³.",
  "cuivre-obj": "Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
  "piscine": "Convertis le volume en litres (1 m³ = 1000 L), puis divise par le débit.",
  "argent": "Masse volumique = masse d'un cm³ : divise la masse par le volume.",
  "cuivre-bijou": "Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
  "verre-bijou": "Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
  "plomb": "Masse volumique = masse d'un cm³ : divise la masse par le volume.",
  "bouteille": "Calcule le débit par seconde, puis passe à la minute (60 secondes).",
  "jardin": "Écris la durée en minutes décimales (30 s = une demi-minute), puis utilise le débit.",
  "erreur": "Regarde l'ordre de la division : la masse volumique est la masse d'UN cm³.",
  "cuivre": "Masse volumique = masse d'un cm³ : divise la masse par le volume.",
  "huile-ml": "Mets la masse volumique en g/cm³ (1 cm³ = 1 mL), puis cherche le volume.",
  "bois-t": "Convertis d'abord la masse en kg (1 t = 1000 kg), puis divise par le volume.",
  "sapin": "Convertis d'abord la masse en kg (1 t = 1000 kg), puis divise par le volume.",
  "douche": "Écris la durée en minutes décimales (30 s = une demi-minute), puis utilise le débit.",
  "estim-air": "Arrondis les dimensions à des nombres simples, calcule le volume, puis multiplie par la masse d'un m³.",
  "baignoire": "Calcule le volume qui reste réellement dans la baignoire chaque minute (ce qui entre moins ce qui sort).",
  "lingot": "Mets toutes les dimensions en cm et la masse en g, puis calcule la masse d'un cm³.",
  "poutre": "Mets toutes les dimensions en cm pour calculer le volume en cm³, puis multiplie par la masse d'un cm³.",
  "seau-debit": "Calcule le débit en L/s, puis convertis : 1 m³ = 1000 L et 1 h = 3600 s.",
  "salle-inverse": "Pars de la masse d'air : quel volume pèse cette masse ? Puis remonte aux dimensions de la salle.",
  "piscine-hauteur": "Quel volume d'eau a coulé ? Mets-le en m³, puis pense au pavé formé par l'eau.",
}, { seul: 11 });
indicesForme("ucomp", {
  "argent": "1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
  "mv-kgm3": "L'équivalence est donnée : 1 m³ pèse-t-il plus ou moins qu'1 cm³ ?",
  "mv-gcm3": "L'équivalence est donnée : 1 cm³ pèse-t-il plus ou moins qu'1 m³ ?",
  "mer": "1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
  "tgv": "Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
  "unite-mv": "Une masse volumique est une masse divisée par un volume.",
  "cheval": "Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
  "sprint": "Combien de mètres en une heure (3600 s) ? Puis convertis en km.",
  "pingpong": "Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
  "son-air": "Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
  "chene": "1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
  "fer": "1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
  "son-eau": "Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
  "colibri": "Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
  "glace": "1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
  "granit": "1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.", /* 16.12 (lecture 11e ch. 4, faible 10) : indice de vitesse servi au granit et au béton */
  "beton": "1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
  "vent": "Combien de mètres en une heure (3600 s) ? Puis convertis en km.",
  "or": "1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
  "guepard": "Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
  "velo": "Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
  "nage": "Combien de mètres en une heure (60 minutes) ? Puis convertis en km.",
  "t-m3-g-l": "1 t = 1'000'000 g et 1 m³ = 1000 L : convertis la masse et le volume séparément.",
  "pompe": "Combien de litres en une heure (60 minutes) ? Puis convertis en m³ (1 m³ = 1000 L).",
  "cascade": "Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
  "route": "Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
  "robinet": "Combien de litres en une heure (60 minutes) ? Puis convertis en m³ (1 m³ = 1000 L).",
  "dm-min": "Convertis la distance en km (1 km = 10'000 dm), puis passe de la minute à l'heure.",
  "coccinelle": "Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
  "cave": "Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
  "erreur": "Des km/h vers les m/s, le nombre doit-il augmenter ou diminuer ? On parcourt moins de mètres en une seconde qu'en une heure.",
  "oiseaux": "Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
  "paresseux": "Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
  "montagne": "Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
  "fourmi": "Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
  "jardin": "Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
  "marche": "Combien de mètres en une heure (60 minutes) ? Puis convertis en km.",
  "fuite": "Compte les secondes d'une semaine, puis le nombre de gouttes, puis les mL et les litres.",
  "pompes": "Mets les deux débits dans la même unité, calcule la durée de chaque pompe, puis la différence.",
  "tunnel": "Le train doit parcourir la longueur du tunnel PLUS sa propre longueur ; convertis la vitesse en m/s.",
}, { seul: 11 });
// @chapitre airepyr repere3d vol volcomp volcone volmanq — 3. 3D de 11e (08.12, chapitres à la demande : build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const U = (v, u) => M(D(v) + "\\ \\text{" + u + "}");
  const Fx = (v, n) => { const t = Math.abs(v).toFixed(n).split("."); if (t[0].length >= 4) t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return (v < 0 && +Math.abs(v).toFixed(n) ? "-" : "") + t[0] + (t[1] ? "{,}" + t[1] : ""); };
  const A2 = (v) => Fx(v, 2), A1 = (v) => Fx(v, 1); /* valeurs approchées au centième, au dixième (zéros gardés : 3,00) */
  const piT = (k) => (r6(k) === 1 ? "" : D(k)) + "\\pi", piC = (k) => String(r6(k)).replace(".", ",") + "π";
  const PIX = " Donne la valeur exacte (avec " + M("\\pi") + ", par exemple " + M("12\\pi") + ").";
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps, round) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > Math.max(round || 0, 1e-9 * Math.max(1, Math.abs(value))) && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps, o.round), ctx: o.ctx, co: [11] }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.hint) x.hint = o.hint; /* 13.12 */ return x; };
  const QPi = (q, k, sol, o) => Qv(q + PIX, k * Math.PI, sol, Object.assign({ canon: piC(k) }, o)); /* réponse exacte kπ */
  const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, guide: o.guide && o.guide.length ? o.guide : [GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")] /* 06.12 (lecteur ch. 3, n° 8) : après une étape de méthode, pas d'étape « numéro ? » */, traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const old = (id, lv, ctxs, tag) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [11] }, tag ? { ctx: q.ctx + "-" + tag } : {}); } return null; };
  const fg = (f, ...a) => (typeof FIG !== "undefined" && FIG[f] ? FIG[f](...a) : undefined);

  // ===================== vol : conversions (évaluation 1.4, Q1) =====================
  /* [énoncé de départ, valeur, unité de départ, unité d'arrivée, facteur, valeur en L (étape), piège] */
  const CONV1 = [["m^3", "L", 1000, [0.036, 0.25, 1.2, 0.0075, 2.4, 0.048]], ["cL", "cm^3", 10, [2.5, 33, 75, 0.8, 1.5]], ["dm^3", "cL", 100, [2.5, 0.75, 1.2, 0.36]], ["m^3", "dm^3", 1000, [1.2, 0.045, 3.75, 0.6]], ["L", "cm^3", 1000, [0.6, 1.25, 0.075, 2.4]]];
  const CONV2 = [["mL", "m^3", 1e-6, [4500, 750, 12000, 250, 36000]], ["hL", "dm^3", 100, [0.02, 0.35, 1.5, 0.008, 2.75]], ["cm^3", "m^3", 1e-6, [45000, 3500, 820000, 1200]], ["dL", "m^3", 1e-4, [35, 4, 125, 2.5]], ["m^3", "cL", 1e5, [0.0045, 0.012, 0.0008]]];
  const LIT = { "m^3": 1000, "dm^3": 1, "cm^3": 0.001, L: 1, dL: 0.1, cL: 0.01, mL: 0.001, hL: 100 };
  const uT = (u) => ("\\text{" + u.replace("^3", "}^3\\text{") + "}").replace(/\\text\{\}$/, "");
  const convCap = (hard) => () => { const [a, b, f, vs] = pk(hard ? CONV2 : CONV1), v = pk(vs), w = r6(v * f), L = r6(v * LIT[a]);
    if (w < 1e-5 || w > 1e6) return null;
    const via = a !== "L" && b !== "L" && a !== "dm^3" && b !== "dm^3";
    return Qv("Complète la conversion : " + M(D(v) + "\\ " + uT(a) + " = \\ ?\\ " + uT(b)), w,
      "On passe par " + M("1\\ \\text{dm}^3 = 1\\ \\text{L}") + " : " + M(D(v) + "\\ " + uT(a) + (a === "L" ? "" : " = " + D(L) + "\\ \\text{L}") + (b === "L" ? "" : " = " + D(w) + "\\ " + uT(b))) + ". (" + M("1\\ \\text{m}^3 = 1\\text{'}000\\ \\text{L}") + ", " + M("1\\ \\text{L} = 100\\ \\text{cL} = 1\\text{'}000\\ \\text{mL} = 1\\text{'}000\\ \\text{cm}^3") + ".)",
      { ctx: hard ? "conv-cap2" : "conv-cap", guide: (via || hard ? [GS("D'abord en litres (= dm³) : " + M(D(v) + "\\ " + uT(a)) + " = ? L", L, M(D(L)) + " L.")] : []).concat([GS("Résultat en " + M(uT(b)) + " ?", w, M(D(w)) + ".")]),
        traps: [TR(r6(w * 10), "Les unités de volume vont de 1'000 en 1'000 (m³, dm³, cm³) et les contenances de 10 en 10 (L, dL, cL, mL) : vérifie le facteur."), TR(r6(w / 10), "Vérifie le facteur : 1 dm³ = 1 L, 1 cm³ = 1 mL."), TR(r6(w * 1000), "Vérifie le sens : vers une unité plus grande, le nombre devient plus petit."), TR(r6(w / 1000), "Vérifie le sens : vers une unité plus petite, le nombre devient plus grand.")] }); };
  const bouteilles = () => { const V = pk([0.6, 0.45, 1.2, 0.36, 0.9]), [b, bl] = pk([[0.75, "75 cL"], [1.5, "1,5 L"], [0.33, "33 cL"], [0.5, "50 cL"]]), L = r6(V * 1000), n = Math.floor(L / b + 1e-9), cont = pk(["Une citerne", "Un tonneau", "Une cuve"]);
    if (Math.abs(L / b - Math.round(L / b)) < 1e-9 && R.rand() < 0.5) return null;
    return Qv(cont + " contient " + U(V, "m³") + " d'eau. Combien de bouteilles de " + bl + " peut-on remplir entièrement ?", n,
      M(D(V) + "\\ \\text{m}^3 = " + D(L) + "\\ \\text{L}") + " ; " + M(D(L) + " : " + D(b) + " \\approx " + D(Math.round(L / b * 100) / 100)) + " : " + n + " bouteilles pleines (on arrondit vers le bas).",
      { ctx: "conv-bouteilles", guide: [GS("Volume en litres ?", L, M(D(L)) + " L."), GS("Une bouteille contient combien de litres ?", b, M(D(b)) + " L."), GS("Nombre de bouteilles pleines ?", n, M(n) + ".")],
        traps: [TR(Math.floor(V * 100 / b), "1 m³ = 1'000 L (et non 100)."), TR(Math.ceil(L / b - 1e-9), "La dernière bouteille ne serait pas pleine : on arrondit vers le bas."), TR(Math.floor(V / b), "Convertis d'abord les m³ en litres.")] }); };
  // ===================== vol : prisme, cylindre (Q3 a, b) =====================
  /* 15.12 (lecture critique 11e ch. 3, n° 2 : q-vol-3-1 = le N2 « aire totale du prisme » avec d'autres nombres) : vrai N3 = problème
     INVERSE (aire totale connue, on cherche la longueur), en situation (emballage, tente, présentoir), sans figure (grille N3). */
  const prismeTri = () => { const [a, b] = pk([[5, 4], [6, 8], [3, 7], [9, 4], [7.5, 4], [12, 5]]), L = pk([10, 12, 15, 8, 20]), Ab = (a * b) / 2, V = Ab * L;
    return Qv("Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent " + U(a, "cm") + " et " + U(b, "cm") + ". Sa hauteur (longueur du prisme) est de " + U(L, "cm") + ". Calcule son volume (en cm³).", V,
      M("A_{\\text{base}} = \\frac{" + D(a) + " \\cdot " + D(b) + "}{2} = " + D(Ab)) + " cm² ; " + M("V = A_{\\text{base}} \\cdot h = " + D(Ab) + " \\cdot " + L + " = " + D(V)) + " cm³.",
      { ctx: "prisme-tri", fig: fg("prism", D(a).replace("{,}", ",") + " cm", D(b).replace("{,}", ",") + " cm", L + " cm", { right: true }), guide: [GS("Aire de la base (triangle rectangle) ?", Ab, M(D(Ab)) + " cm²."), GS("Volume ?", V, M(D(V)) + " cm³.")],
        traps: [TR(a * b * L, "La base est un triangle : son aire est la moitié du rectangle, " + M("\\frac{a \\cdot b}{2}") + "."), TR(V / 3, "Un prisme ne se divise pas par 3 (c'est la pyramide).")] }); };
  const aireprismeInv = () => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), L = pk([7, 9, 11, 12, 14, 18, 25]), B2 = a * b, R = (a + b + c) * L, At = B2 + R, p = a + b + c;
    return Qv(pk(["Une boîte de chocolats", "Un présentoir", "Un serre-livres"]) + " a la forme d'un prisme droit à base triangle rectangle de cathètes " + U(a, "cm") + " et " + U(b, "cm") + ". Son aire totale est de " + U(At, "cm²") + ". Quelle est la longueur du prisme (en cm) ?", L,
      "Hypoténuse " + M(c) + " cm ; deux bases : " + M(B2) + " cm² ; rectangles : " + M(At + " - " + B2 + " = " + R) + " cm², donc " + M("L = " + R + " : " + p + " = " + L) + " cm.",
      { ctx: "aireprisme-inv", guide: [GS("Hypoténuse (Pythagore) ?", c, M(c) + " cm."), GS("Aire des deux bases ?", B2, M(B2) + " cm²."), GS("Aire des trois rectangles ?", R, M(R) + " cm²."), GS("Longueur ?", L, M(R + " : " + p + " = " + L) + " cm.")],
        traps: [TR(At / p, "As-tu retiré les deux bases ?"), TR((At - B2 / 2) / p, "Combien le prisme a-t-il de bases ?"), TR(R / (a + b), "As-tu compté le rectangle sur l'hypoténuse ?")] }); };
  const cylDiam = () => { const d = pk([10, 8, 6, 12, 14, 4]), h = pk([7, 5, 9, 11, 10, 3]), r = d / 2, k = r * r * h;
    return QPi("Un cylindre a un diamètre de " + U(d, "cm") + " et une hauteur de " + U(h, "cm") + ". Calcule son volume.", k,
      "Rayon " + M(r) + " cm (et non " + d + ") : " + M("V = \\pi r^2 h = \\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(k)) + " cm³ " + M("\\approx " + A2(k * Math.PI)) + " cm³.",
      { ctx: "cyl-diam", fig: fg("cylinder", "d = " + d, "h = " + h), guide: [GS("Le rayon ?", r, M(d + " : 2 = " + r) + " cm."), GS("Nombre devant " + M("\\pi") + " : " + M(r + "^2 \\cdot " + h) + " = ?", k, M(D(k)) + "."), GS("Volume exact ?", k * Math.PI, M(piT(k)) + " cm³.")],
        traps: [TR(d * d * h * Math.PI, "Tu as pris le diamètre comme rayon : le rayon est la moitié du diamètre."), TR(k * Math.PI / 3, "Un cylindre ne se divise pas par 3 (c'est le cône)."), TR(2 * r * h * Math.PI, "C'est l'aire latérale ; le volume est " + M("\\pi r^2 h") + ".")] }); };
  const cylDec = () => { const d = pk([7.4, 9.6, 5.2, 13, 6.8, 11]), h = pk([12.5, 8.2, 15, 10.4, 6.5]), r = d / 2, V = Math.PI * r * r * h, obj = pk(["Un pot de crème", "Une boîte de thé", "Un vase", "Une tirelire"]);
    return Qv(obj + " cylindrique a un diamètre intérieur de " + U(d, "cm") + " et une hauteur intérieure de " + U(h, "cm") + ". Calcule son volume (en cm³, arrondi au centième).", V,
      "Rayon " + M(D(r)) + " cm ; " + M("V = \\pi \\cdot " + D(r) + "^2 \\cdot " + D(h) + " \\approx " + A2(V)) + " cm³.",
      { ctx: "cyl-dec", round: 0.01, fig: fg("cylinder", "d = " + D(d).replace("{,}", ","), "h = " + D(h).replace("{,}", ",")), guide: [GS("Le rayon ?", r, M(D(r)) + " cm."), GS("Aire de la base (cm², au centième) ?", Math.PI * r * r, M("\\pi \\cdot " + D(r) + "^2 \\approx " + A2(Math.PI * r * r)) + " cm².", 0.01), GS("Volume (au centième) ?", V, M("\\approx " + A2(V)) + " cm³.", 0.01)],
        traps: [TR(4 * V, "Tu as pris le diamètre comme rayon."), TR(V / 3, "Un cylindre ne se divise pas par 3.")] }); };
  // ===================== vol : développement et perspective du cylindre (11ES1.02, 11ES1.03) =====================
  const patronCyl = () => { const r = pk([3, 4, 5, 2.5, 3.5, 6]), h = pk([10, 8, 12, 15, 9]), obj = pk(["d'une boîte de conserve", "d'un pot à crayons", "d'une boîte de thé"]), L = 2 * Math.PI * r;
    if (R.rand() < 0.5) return Qv("On découpe la surface latérale " + obj + " cylindrique (rayon " + U(r, "cm") + ", hauteur " + U(h, "cm") + ") et on l'étale : on obtient un rectangle. Quelle est la longueur de ce rectangle (en cm, au dixième) ?", L,
      "La longueur du rectangle fait le tour du disque : c'est le périmètre du cercle, " + M("2\\pi r = 2\\pi \\cdot " + D(r) + " \\approx " + A1(L)) + " cm ; sa largeur est la hauteur, " + M(h) + " cm.",
      { ctx: "patron-cyl", round: 0.1, fig: fg("cylinder", "r = " + D(r).replace("{,}", ","), "h = " + h), guide: [GS("Le rectangle s'enroule autour du disque : sa longueur est le périmètre du cercle. " + M("2\\pi r") + " ≈ ? (au dixième)", L, M("\\approx " + A1(L)) + " cm.", 0.1)],
        traps: [TR(Math.PI * r * r, "C'est l'aire du disque ; la longueur du rectangle est le périmètre " + M("2\\pi r") + "."), TR(Math.PI * r, "Le périmètre d'un cercle est " + M("2\\pi r") + " (ou " + M("\\pi d") + ")."), TR(h, "La hauteur est la largeur du rectangle.")] });
    const Ll = Math.round(L * 10) / 10, rr = Ll / (2 * Math.PI);
    return Qv("Le patron d'un cylindre est formé d'un rectangle de " + U(Ll, "cm") + " sur " + U(h, "cm") + " et de deux disques. La longueur " + D(Ll).replace("{,}", ",") + " cm fait le tour d'un disque. Calcule le rayon des disques (en cm, au dixième).", rr,
      "Le tour du disque est son périmètre : " + M("2\\pi r = " + D(Ll)) + ", donc " + M("r = \\frac{" + D(Ll) + "}{2\\pi} \\approx " + A1(rr)) + " cm.",
      { ctx: "patron-cyl-inv", round: 0.1, guide: [GS("Quelle longueur du rectangle s'enroule autour du disque : 1 pour " + D(Ll).replace("{,}", ",") + " cm, 2 pour " + h + " cm ?", 1, "La longueur " + M(D(Ll)) + " cm = le périmètre du disque."), GS("Rayon : " + M(D(Ll) + " : (2\\pi)") + " ≈ ? (au dixième)", rr, M("\\approx " + A1(rr)) + " cm.", 0.1)],
        traps: [TR(Ll / Math.PI, "C'est le diamètre : " + M("\\pi d = " + D(Ll)) + " ; le rayon est la moitié."), TR(Math.sqrt(Ll / Math.PI), "Le périmètre est " + M("2\\pi r") + " (pas l'aire " + M("\\pi r^2") + ")."), TR(h / (2 * Math.PI), "C'est la longueur " + D(Ll).replace("{,}", ",") + " cm qui fait le tour du disque.")] }); };
  const PERSP = [
    ["En perspective, comment dessine-t-on les deux bases (disques) d'un cylindre posé debout ?", [["Par deux ellipses", true, ""], ["Par deux cercles", false, "Regarde une assiette posée sur la table, un peu de biais : paraît-elle encore ronde ?"] /* 15.12 (lecture n° 7) : sans la réponse */, ["Par deux rectangles", false, "Le rectangle est la surface latérale du patron, pas une base."]], "vus de biais, les disques des bases paraissent aplatis : on les dessine par des ellipses."],
    ["Dans le dessin en perspective d'un cylindre posé debout, quelle partie trace-t-on en pointillé ?", [["La moitié arrière de l'ellipse du bas", true, ""], ["La moitié avant de l'ellipse du haut", false, "La base du haut se voit entièrement."], ["Les deux segments verticaux", false, "Les deux côtés (génératrices du contour) se voient."]], "la moitié arrière de la base du bas est cachée par le cylindre : on la trace en pointillé."],
    ["Le patron (développement) d'un cylindre est formé…", [["d'un rectangle et de deux disques", true, ""], ["de deux rectangles et d'un disque", false, "Il y a deux bases (deux disques) et une seule surface latérale."], ["d'un triangle et d'un disque", false, "Un triangle (secteur) et un disque, c'est plutôt le patron d'un cône."]], "la surface latérale déroulée est un rectangle (sa longueur = le périmètre de la base), et il y a deux bases."],
    ["Dans le patron d'un cylindre de rayon " + M("r") + " et de hauteur " + M("h") + ", le rectangle mesure…", [[M("2\\pi r") + " sur " + M("h"), true, ""], [M("\\pi r^2") + " sur " + M("h"), false, M("\\pi r^2") + " est une aire, pas une longueur."], [M("r") + " sur " + M("h"), false, "La longueur du rectangle fait tout le tour du disque."]], "la longueur du rectangle fait le tour de la base : le périmètre " + M("2\\pi r") + " ; sa largeur est la hauteur " + M("h") + "."]];
  const perspCyl = () => { const [q, opts, sol] = pk(PERSP), i = PERSP.findIndex((x) => x[0] === q); return Object.assign(choose(q, mix(opts), sol, { ctx: i < 2 ? "persp-cyl" : "patron-cyl-mc" }), {}); };

  /* 11.12 soir (/contenu, couverture du « Je sais représenter un cylindre en perspective », 11ES1.03 ; avant : une seule forme) :
     lire et produire les mesures d'un dessin en perspective (grand axe des ellipses = diamètre, segments du contour = hauteur,
     moitié arrière de la base du bas en pointillé), à l'échelle ; N3 sans figure : de l'échelle du dessin à l'objet réel. */
  const perspSegments = () => { const k = pk([0, 1, 2]);
    const Q = [["Pour dessiner en perspective un cylindre posé debout, combien de segments (traits droits) trace-t-on ?", 2, "les deux segments verticaux du contour, à gauche et à droite, qui relient les deux ellipses ; le reste est formé de deux ellipses.", [[4, "Il n'y a pas d'arêtes comme sur un pavé : seulement les deux traits du contour."], [1, "Le contour a un trait à gauche ET un à droite."]]],
      ["Pour dessiner en perspective un cylindre posé debout, combien d'ellipses trace-t-on (même en partie en pointillé) ?", 2, "une ellipse pour chaque base (le haut et le bas) ; celle du bas a sa moitié arrière en pointillé.", [[1, "Il y a deux bases : le haut ET le bas."], [3, "Un cylindre n'a que deux bases."]]],
      ["Dans le dessin en perspective d'un cylindre posé debout, combien de demi-ellipses trace-t-on en pointillé ?", 1, "seule la moitié arrière de l'ellipse du bas est cachée ; la base du haut se voit entièrement.", [[2, "La base du haut se voit entièrement : seule la moitié arrière du bas est cachée."], [0, "La moitié arrière de la base du bas est cachée par le cylindre."]]]][k];
    return Qv(Q[0], Q[1], Q[2].charAt(0).toUpperCase() + Q[2].slice(1) + " Il y en a " + M(Q[1]) + ".", { ctx: "persp-segments", guide: [GS("Imagine le dessin : un cylindre debout, vu un peu de dessus. Combien ?", Q[1], Q[2].charAt(0).toUpperCase() + Q[2].slice(1))], traps: Q[3].map(([v, m]) => TR(v, m)) }); };
  const perspDiam = () => { const r = pk([2, 2.5, 3, 3.5, 4]), h = pk([5, 6, 7, 8]);
    return Qv("Ce cylindre a un rayon de " + U(r, "cm") + " et une hauteur de " + U(h, "cm") + ". On le dessine en perspective, en vraie grandeur. Combien mesure, sur le dessin, la largeur des ellipses (leur grand axe) ?", 2 * r,
      "Le grand axe de l'ellipse représente le diamètre de la base, en vraie grandeur : " + M("2 \\cdot " + D(r) + " = " + D(2 * r)) + " cm.",
      { ctx: "persp-diametre", fig: fg("cylinder", "r = " + D(r).replace("{,}", ",") + " cm", "h = " + h + " cm"), guide: [GS("Le grand axe de l'ellipse = le diamètre de la base. " + M("2 \\cdot " + D(r)) + " = ?", 2 * r, M(D(2 * r)) + " cm.")],
        traps: [TR(r, "C'est le rayon ; la largeur de l'ellipse est le diamètre."), TR(h, "C'est la hauteur (les segments verticaux)."), TR(r6(Math.PI * 2 * r), "C'est le périmètre du cercle ; sur le dessin, on mesure le diamètre.")] }); };
  const perspEchelle = () => { const k = pk([2, 3, 4, 5]), d = k * pk([3, 4, 5, 6]), h = k * pk([5, 6, 7, 8, 9]), obj = pk(["une boîte de thé", "un pot de fleurs", "une poubelle", "un tambour"]), ask = R.rand() < 0.5;
    const v = ask ? h / k : d / k;
    return Qv("On dessine en perspective " + obj + " cylindrique de diamètre " + U(d, "cm") + " et de hauteur " + U(h, "cm") + ", à l'échelle " + M("1 \\,:\\, " + k) + ". Combien mesurent, sur le dessin, " + (ask ? "les segments verticaux du contour" : "le grand axe des ellipses") + " (en cm) ?", v,
      (ask ? "Les segments verticaux représentent la hauteur : " + M(h + " \\div " + k + " = " + D(v)) : "Le grand axe des ellipses représente le diamètre : " + M(d + " \\div " + k + " = " + D(v))) + " cm.",
      { ctx: "persp-echelle", fig: fg("cylinder", "", ""), guide: [GS("Quelle mesure réelle représente " + (ask ? "un segment vertical" : "le grand axe") + " ? (en cm)", ask ? h : d, (ask ? "La hauteur : " + h : "Le diamètre : " + d) + " cm."), GS("Sur le dessin, à l'échelle 1 : " + k + " (en cm) ?", v, M((ask ? h : d) + " \\div " + k + " = " + D(v)) + " cm.")],
        traps: [TR(ask ? d / k : h / k, ask ? "Ça, c'est le grand axe (le diamètre) ; les segments verticaux représentent la hauteur." : "Ça, ce sont les segments verticaux ; le grand axe représente le diamètre."), TR((ask ? h : d) * k, "À l'échelle 1 : " + k + ", le dessin est " + k + " fois plus PETIT."), ask ? null : TR(d / k / 2, "Le grand axe représente le diamètre entier, pas le rayon.")].filter(Boolean) }); };
  const perspReel = () => { const [obj, k, G, S] = pk([["d'une tour ronde", 2, [3, 4, 5], [6, 8, 10]], ["d'un château d'eau", 5, [2, 2.4, 3], [4, 5, 6]], ["d'un phare", 2.5, [2, 2.4, 3.2], [8, 10, 12]], ["d'une colonne de temple", 0.5, [2, 2.4, 3], [12, 14, 16]]]), ga = pk(G), sv = pk(S), ask = R.rand() < 0.5, v = r6((ask ? ga : sv) * k); /* k = mètres réels par cm de dessin (échelle 1 : 100k) ; mesures vraisemblables */
    return Qv("Le dessin en perspective " + obj + " (de forme cylindrique) est à l'échelle " + M("1 \\,:\\, " + (k * 100)) + ". Sur le dessin, le grand axe des ellipses mesure " + U(ga, "cm") + " et les segments verticaux du contour " + U(sv, "cm") + ". " + (ask ? "Quel est le diamètre réel" : "Quelle est la hauteur réelle") + ", en m ?", v,
      (ask ? "Le grand axe représente le diamètre : " + M(D(ga) + " \\cdot " + k * 100 + " = " + D(ga * k * 100)) : "Les segments verticaux représentent la hauteur : " + M(D(sv) + " \\cdot " + k * 100 + " = " + D(sv * k * 100))) + " cm, soit " + M(D(v)) + " m.",
      { ctx: "persp-reel", fig: fg("cylinder", "", ""), guide: [GS("Quelle mesure du dessin représente " + (ask ? "le diamètre" : "la hauteur") + " (en cm) ?", ask ? ga : sv, (ask ? "Le grand axe : " + M(D(ga)) : "Les segments verticaux : " + M(D(sv))) + " cm."), GS("Mesure réelle en cm ?", v * 100, M(D(ask ? ga : sv) + " \\cdot " + k * 100 + " = " + D(v * 100)) + " cm."), GS("En m ?", v, M(D(v)) + " m.")],
        traps: [TR((ask ? sv : ga) * k, ask ? "Ça, c'est la hauteur ; le diamètre est représenté par le grand axe." : "Ça, c'est le diamètre ; la hauteur est représentée par les segments verticaux."), TR(v * 100, "Convertis en mètres : 100 cm = 1 m."), ask ? TR(v / 2, "Le grand axe représente le diamètre entier.") : null].filter(Boolean) }); };
  const perspVF = () => { const T = [["Le grand axe des ellipses représente le diamètre de la base.", true], ["Les deux segments du contour ont la longueur de la hauteur (à l'échelle).", true], ["La moitié arrière de l'ellipse du bas se dessine en pointillé.", true]],
      F = [["Les bases se dessinent par des cercles, comme vues de dessus.", "regarde une assiette posée sur la table, un peu de biais : paraît-elle encore ronde ?"], ["L'ellipse du haut se dessine à moitié en pointillé.", "la base du haut se voit entièrement."], ["Le petit axe des ellipses représente le diamètre de la base.", "c'est le grand axe (la largeur) qui représente le diamètre ; le petit axe est raccourci par la perspective."], ["Les segments du contour se dessinent en pointillé.", "ils se voient : trait plein."]];
    const good = pk(T), bad = mix(F).slice(0, 2), opts = mix([[good[0], true, ""]].concat(bad.map((b) => [b[0], false, b[1]])));
    return choose("Dessin en perspective d'un cylindre posé debout : laquelle de ces affirmations est vraie ?", opts, good[0].charAt(0).toLowerCase() + good[0].slice(1), { ctx: "persp-vf", fig: fg("cylinder", "", "") }); };
  const perspReservoir = () => { for (let t = 0; t < 40; t++) { const k = pk([20, 25, 40, 50]), ga = pk([3, 4, 4.5, 5, 6]), sv = pk([5, 6, 7, 7.5, 8]), d = ga * k, h = sv * k, V = Math.PI * (d / 2) ** 2 * h / 1000, obj = pk(["une citerne", "une cuve à vin", "un réservoir d'eau de pluie", "une cuve à mazout"]);
      if (d > 300 || h > 400 || d < 80) continue;
      return Qv("Sur un plan, " + obj + " cylindrique posé" + (/^un /.test(obj) ? "" : "e") + " debout est dessiné" + (/^un /.test(obj) ? "" : "e") + " en perspective à l'échelle " + M("1 \\,:\\, " + k) + ". Sur le dessin, le grand axe des ellipses mesure " + U(ga, "cm") + " et les segments verticaux du contour " + U(sv, "cm") + ". Calcule sa contenance réelle, en litres (à l'unité).", V,
        "Plan : du dessin aux mesures réelles, puis le volume. Diamètre réel " + M(D(ga) + " \\cdot " + k + " = " + D(d)) + " cm, rayon " + M(D(d / 2)) + " cm ; hauteur réelle " + M(D(sv) + " \\cdot " + k + " = " + D(h)) + " cm. " + M("V = \\pi \\cdot " + D(d / 2) + "^2 \\cdot " + D(h) + " \\approx " + D(Math.round(V * 1000))) + " cm³ " + M("\\approx " + D(Math.round(V))) + " L (1 L = 1 dm³ = 1'000 cm³).",
        { ctx: "persp-reservoir", round: 1, guide: [GS("Plan : quelle mesure réelle représente le grand axe ? Diamètre réel (en cm) ?", d, M(D(ga) + " \\cdot " + k + " = " + D(d)) + " cm."), GS("Hauteur réelle (en cm) ?", h, M(D(sv) + " \\cdot " + k + " = " + D(h)) + " cm."), GS("Volume en cm³ (à l'unité) ?", V * 1000, M("\\pi \\cdot " + D(d / 2) + "^2 \\cdot " + D(h) + " \\approx " + D(Math.round(V * 1000))) + ".", 1), GS("En litres (à l'unité) ?", V, M("\\approx " + D(Math.round(V))) + " L.", 1)],
          traps: [TR(Math.PI * d * d * h / 1000, "Le grand axe est le diamètre : le rayon en est la moitié."), TR(V * 1000, "1 L = 1'000 cm³ : divise par 1'000."), TR(Math.PI * (ga / 2) ** 2 * sv / 1000, "Ce sont les mesures du dessin : multiplie-les d'abord par " + k + ".")] }); }
    return null; };
  const perspCompare = () => { for (let t = 0; t < 40; t++) { const a1 = pk([2, 3, 4]), h1 = pk([4, 6, 8, 12]), m = pk([2, 3]), a2 = a1 * m, h2v = h1 * pk([0.5, 0.25, 0.75, 1.5]), r = m * m * h2v / h1;
      if (!Number.isInteger(h2v) || h2v < 2 || !Number.isInteger(r * 2) || r === 1) continue;
      return Qv("Deux boîtes cylindriques A et B sont dessinées en perspective à la même échelle. Sur le dessin, A a des ellipses de grand axe " + U(a1, "cm") + " et des segments verticaux de " + U(h1, "cm") + " ; B a des ellipses de grand axe " + U(a2, "cm") + " et des segments verticaux de " + U(h2v, "cm") + ". Combien de fois le volume réel de B est-il plus grand que celui de A ?", r,
        "Plan : le grand axe représente le diamètre et les segments la hauteur, avec la même échelle pour les deux. Diamètre de B " + M("= " + m) + " fois celui de A, donc aire de la base × " + M(m + "^2 = " + m * m) + " ; hauteur × " + M(h2v + " \\div " + h1 + " = " + D(h2v / h1)) + ". Volume × " + M(m * m + " \\cdot " + D(h2v / h1) + " = " + D(r)) + ".",
        { ctx: "persp-compare", guide: [GS("Plan : le grand axe représente quel élément ? Le diamètre de B est combien de fois celui de A ?", m, M(a2 + " \\div " + a1 + " = " + m) + "."), GS("L'aire de la base de B est combien de fois celle de A ?", m * m, M(m + "^2 = " + m * m) + " (l'aire varie comme le carré du diamètre)."), GS("La hauteur de B est combien de fois celle de A (nombre décimal) ?", h2v / h1, M(h2v + " \\div " + h1 + " = " + D(h2v / h1)) + "."), GS("Le volume ?", r, M(m * m + " \\cdot " + D(h2v / h1) + " = " + D(r)) + ".")],
          traps: [TR(m * h2v / h1, "Le diamètre double (ou triple) : l'aire de la base est multipliée par le CARRÉ."), TR(m * m, "La hauteur de B n'est pas celle de A."), TR(1 / r, "C'est l'inverse : B par rapport à A.")] }); }
    return null; };
  const perspAire = () => { for (let t = 0; t < 40; t++) { const ga = pk([3, 4, 5, 6]), sv = pk([6, 8, 9, 10, 12]), dr = pk([0.9, 1.2, 1.5, 1.8, 2]), k = dr * 100 / ga, h = sv * k / 100, A = Math.PI * dr * h;
      if (!Number.isInteger(k) || !Number.isInteger(r6(h * 10))) continue;
      return Qv("Sur le dessin en perspective d'une colonne d'affichage cylindrique, le grand axe des ellipses mesure " + U(ga, "cm") + " et représente un diamètre réel de " + U(dr, "m") + ". Les segments verticaux du contour mesurent " + U(sv, "cm") + " sur le dessin. Quelle surface d'affiches (la surface latérale) la colonne offre-t-elle, en m² (au dixième) ?", A,
        "Plan : trouver l'échelle, puis la hauteur réelle, puis l'aire latérale. Échelle : " + M(D(dr) + " \\text{ m} = " + D(dr * 100) + " \\text{ cm}") + " pour " + ga + " cm, soit " + M("1 \\,:\\, " + k) + ". Hauteur réelle " + M(sv + " \\cdot " + k + " = " + D(h * 100)) + " cm = " + D(h) + " m. Aire latérale " + M("\\pi \\cdot d \\cdot h = \\pi \\cdot " + D(dr) + " \\cdot " + D(h) + " \\approx " + A1(A)) + " m².",
        { ctx: "persp-aire", round: 0.1, guide: [GS("Plan : quelle est l'échelle ? Le dessin est combien de fois plus petit ?", k, M(D(dr * 100) + " \\div " + ga + " = " + k) + " : échelle " + M("1 \\,:\\, " + k) + "."), GS("Hauteur réelle de la colonne (en m) ?", h, M(sv + " \\cdot " + k + " = " + D(h * 100)) + " cm = " + D(h) + " m."), GS("Aire latérale " + M("\\pi d h") + " (en m², au dixième) ?", A, M("\\approx " + A1(A)) + " m².", 0.1)],
          traps: [TR(Math.PI * (dr / 2) ** 2 * h, "Ça, c'est le volume ; on veut la surface latérale " + M("\\pi d h") + "."), TR(2 * Math.PI * dr * h, M("2\\pi") + " va-t-il avec le diamètre ou avec le rayon ?") /* 15.12 (lecture n° 7) */, TR(Math.PI * dr * sv, "Les " + sv + " cm sont mesurés sur le dessin : calcule d'abord la hauteur réelle.")] }); }
    return null; };
  // ===================== volcone : pyramide par l'apothème (Q2), cône, boule (Q3 c, d) =====================
  const PYRT = [[8, 15, 17], [5, 12, 13], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29], [16, 12, 20]]; /* [demi-côté, hauteur, apothème] */
  const pyrApo = (big) => () => { const T = PYRT.filter((t) => (big ? t[2] >= 17 : t[2] <= 20)), [s, h, a] = pk(T), c = 2 * s, V = (c * c * h) / 3, u = c >= 30 ? "m" : "cm", ex = Number.isInteger(r6(V));
    return Qv("La pyramide " + M("SABCD") + " est régulière, à base carrée : " + M("AB = " + c) + " " + u + ". " + M("O") + " est le centre de la base, " + M("M") + " le milieu de " + M("[AB]") + ", et l'apothème mesure " + M("SM = " + a) + " " + u + ". Calcule le volume de la pyramide (en " + u + "³" + (ex ? "" : ", au centième") + ").", V,
      M("OM = " + c + " : 2 = " + s) + " ; dans le triangle " + M("SOM") + " rectangle en " + M("O") + " : " + M("SO^2 = SM^2 - OM^2 = " + a * a + " - " + s * s + " = " + h * h) + ", " + M("SO = " + h) + " " + u + ". " + M("V = \\frac{A_{\\text{base}} \\cdot h}{3} = \\frac{" + c + "^2 \\cdot " + h + "}{3} = " + D(V)) + " " + u + "³.",
      { ctx: "pyr-apotheme", round: ex ? undefined : 0.01, fig: fg("pyramid", c + " " + u, "", { apo: a + " " + u, letters: true }), guide: [GS(M("OM") + " (demi-côté) ?", s, M(s) + " " + u + "."), GS(M("SO^2 = SM^2 - OM^2") + " = ?", h * h, M(a * a + " - " + s * s + " = " + h * h) + "."), GS("Hauteur " + M("SO") + " ?", h, M(h) + " " + u + "."), GS("Volume ?", V, M(D(V)) + " " + u + "³.")],
        traps: [TR((c * c * a) / 3, "L'apothème " + M("SM") + " n'est pas la hauteur : la hauteur " + M("SO") + " se calcule avec Pythagore."), TR(c * c * h, "Une pyramide : on divise par 3."), TR((c * c * Math.sqrt(a * a - c * c)) / 3, "Dans le triangle " + M("SOM") + ", " + M("OM") + " est la moitié du côté.")] }); };
  const coneApprox = () => { const d = pk([9, 7, 11, 13, 5]), h = pk([7.5, 6, 12, 8.4, 10]), r = d / 2, V = (Math.PI * r * r * h) / 3, obj = pk(["Un entonnoir", "Un chapeau pointu", "Un tas de sable", "Un cornet en papier"]);
    return Qv(obj + " a la forme d'un cône de diamètre " + U(d, "cm") + " et de hauteur " + U(h, "cm") + ". Calcule son volume (en cm³, arrondi au centième).", V,
      "Rayon " + M(D(r)) + " cm ; " + M("V = \\frac{\\pi \\cdot " + D(r) + "^2 \\cdot " + D(h) + "}{3} \\approx " + A2(V)) + " cm³.",
      { ctx: "cone-approx", round: 0.01, fig: fg("cone", "d = " + d, "h = " + D(h).replace("{,}", ",")), guide: [GS("Le rayon ?", r, M(D(r)) + " cm."), GS("Aire de la base (au centième) ?", Math.PI * r * r, M("\\approx " + A2(Math.PI * r * r)) + " cm².", 0.01), GS("Volume (au centième) ?", V, M("\\approx " + A2(V)) + " cm³.", 0.01)],
        traps: [TR(3 * V, "Un cône : on divise par 3."), TR(4 * V, "Tu as pris le diamètre comme rayon.")] }); };
  const bouleDiam = () => { const d = pk([3, 9, 15, 21, 6, 12, 18]), r = d / 2, k = r6((4 * r * r * r) / 3), obj = pk(["Une boule de pétanque", "Une bille", "Un ballon", "Une boule de Noël"]);
    if ((obj === "Une bille" && d > 3) || (obj === "Un ballon" && d < 15) || (obj === "Une boule de pétanque" && (d < 6 || d > 9)) || (obj === "Une boule de Noël" && (d < 6 || d > 12))) return null;
    return QPi(obj + " a un diamètre de " + U(d, "cm") + ". Calcule son volume.", k,
      "Rayon " + M(D(r)) + " cm (et non " + d + ") : " + M("V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi \\cdot " + D(r) + "^3 = " + piT(k)) + " cm³ " + M("\\approx " + A2(k * Math.PI)) + " cm³.",
      { ctx: "boule-diam", fig: fg("sphere", "d = " + d + " cm"), guide: [GS("Le rayon ?", r, M(D(r)) + " cm."), GS(M(D(r) + "^3") + " = ?", r6(r ** 3), M(D(r6(r ** 3))) + "."), GS("Nombre devant " + M("\\pi") + " : " + M("\\frac{4}{3} \\cdot " + D(r6(r ** 3))) + " = ?", k, M(D(k)) + "."), GS("Volume exact ?", k * Math.PI, M(piT(k)) + " cm³.")],
        traps: [TR(8 * k * Math.PI, "Tu as pris le diamètre comme rayon."), TR(4 * r * r * Math.PI, M("4\\pi r^2") + " est l'aire de la sphère ; le volume est " + M("\\frac{4}{3}\\pi r^3") + "."), TR(4 * r ** 3 * Math.PI, "N'oublie pas de diviser par 3.")] }); };
  /* évaluation 1.5, Q2 et champ 8 : de l'aire de la sphère au volume de la boule */
  const sphereAireVol = (approx) => () => {
    if (!approx) { const r = pk([3, 6, 9, 1.5, 4.5]), A = 4 * r * r, k = r6((4 * r ** 3) / 3);
      return QPi("Une sphère a une aire de " + M(piT(A) + "\\ \\text{cm}^2") + ". Calcule le volume de la boule.", k,
        M("4\\pi r^2 = " + piT(A)) + " donne " + M("r^2 = " + D(A) + " : 4 = " + D(r * r)) + ", " + M("r = " + D(r)) + " cm ; " + M("V = \\frac{4}{3}\\pi \\cdot " + D(r) + "^3 = " + piT(k)) + " cm³.",
        { ctx: "sphere-aire-vol", guide: [GS(M("r^2") + " = ? (" + M("4\\pi r^2 = " + piT(A)) + ")", r * r, M(D(A) + " : 4 = " + D(r * r)) + "."), GS("Rayon ?", r, M(D(r)) + " cm."), GS("Volume exact ?", k * Math.PI, M(piT(k)) + " cm³.")],
          traps: [TR(A * Math.PI * 4 / 3, "Il faut d'abord retrouver le rayon à partir de l'aire."), TR(((4 * (A / 4) ** 3) / 3) * Math.PI, "Tu as utilisé r² comme si c'était r : prends la racine carrée pour obtenir le rayon.")] }); }
    const [u, r] = pk([["mm", Math.sqrt(3)], ["cm", 2.3], ["cm", 4.1], ["m", 1.6], ["cm", 7.2], ["mm", 2.7]]), A = Math.round(4 * Math.PI * r * r * 10) / 10, rr = Math.sqrt(A / (4 * Math.PI)), V = (4 / 3) * Math.PI * rr ** 3;
    return Qv("Une sphère a une aire de " + M(D(A) + "\\ \\text{" + u + "}^2") + ". Calcule le volume de la boule (en " + u + "³, arrondi au dixième).", V,
      M("r^2 = " + D(A) + " : (4\\pi) \\approx " + A2(rr * rr)) + ", " + M("r \\approx " + A2(rr)) + " " + u + " (garder la valeur non arrondie) ; " + M("V = \\frac{4}{3}\\pi r^3 \\approx " + A1(V)) + " " + u + "³.",
      { ctx: "sphere-aire-vol2", round: 0.1, guide: [GS(M("r^2 = A : (4\\pi)") + " ≈ ? (au centième)", rr * rr, M("\\approx " + A2(rr * rr)) + ".", 0.01), GS("Rayon (au centième) ?", rr, M("\\approx " + A2(rr)) + " " + u + ".", 0.01), GS("Volume (au dixième) ?", V, M("\\approx " + A1(V)) + " " + u + "³.", 0.1)],
        traps: [TR((4 / 3) * Math.PI * (A / (4 * Math.PI)) ** 3, "Il faut la racine carrée : " + M("r = \\sqrt{A : (4\\pi)}") + "."), TR((4 / 3) * Math.PI * A ** 3, "Retrouve d'abord le rayon à partir de l'aire.")] }); };
  /* évaluation 1.5, Q5 : agrandissement d'un pavé (aire ×k², volume ×k³) ; réduction */
  const agrandAire = () => { const k = pk([2, 3, 4, 5, 0.5, 10]), sol = pk(["d'un pavé droit", "d'un cube", "d'une pyramide", "d'un cylindre"]), red = k < 1, f = r6(k * k);
    return Qv("On multiplie toutes les longueurs " + sol + " par " + M(D(k)) + (red ? " (réduction de moitié)" : "") + ". Par combien son aire totale est-elle multipliée ?", f,
      "Une aire est un produit de deux longueurs : elle est multipliée par " + M(D(k) + "^2 = " + D(f)) + " (le volume, lui, par " + M(D(k) + "^3 = " + D(r6(k ** 3))) + ").",
      { ctx: "agrand-aire", guide: [GS("Une aire contient combien de longueurs multipliées (exposant) ?", 2, "Deux : l'aire est en unités²."), GS("Facteur " + M(D(k) + "^2") + " ?", f, M(D(f)) + ".")],
        traps: [TR(k, "L'aire ne suit pas les longueurs : elle est multipliée par " + M("k^2") + "."), TR(r6(k ** 3), M("k^3") + " vaut pour le volume ; pour une aire, " + M("k^2") + "."), TR(2 * k, M("k^2") + " n'est pas " + M("2k") + ".")] }); };
  const agrandInv = () => { const [k, e, sol, g] = pk([[3, 3, "le volume d'une boule est multiplié", "son rayon a-t-il été multiplié"], [2, 3, "le volume d'un cube est multiplié", "son arête a-t-elle été multipliée"], [4, 2, "l'aire d'une sphère est multipliée", "son rayon a-t-il été multiplié"], [5, 3, "le volume d'une pyramide est multiplié", "sa hauteur a-t-elle été multipliée"], [3, 2, "l'aire totale d'un cube est multipliée", "son arête a-t-elle été multipliée"], [4, 3, "le volume d'une maquette est multiplié", "chaque longueur a-t-elle été multipliée"]]), f = k ** e;
    return Qv("Lors d'un agrandissement, " + sol + " par " + M(f) + ". Par combien " + g + " ?", k,
      (e === 3 ? "Un volume est multiplié par " + M("k^3") + " : " + M("k^3 = " + f) + ", donc " + M("k = \\sqrt[3]{" + f + "} = " + k) : "Une aire est multipliée par " + M("k^2") + " : " + M("k^2 = " + f) + ", donc " + M("k = \\sqrt{" + f + "} = " + k)) + ".",
      { ctx: "agrand-inverse", guide: [GS("Exposant de " + M("k") + " pour " + (e === 3 ? "un volume" : "une aire") + " ?", e, M(e) + "."), GS(M("k") + " = ?", k, M(k) + ".")],
        traps: [TR(f, "C'est le facteur " + (e === 3 ? "du volume" : "de l'aire") + " ; les longueurs sont multipliées par " + M(e === 3 ? "\\sqrt[3]{" + f + "}" : "\\sqrt{" + f + "}") + "."), TR(f / e, "On ne divise pas par l'exposant : on prend la racine " + (e === 3 ? "cubique" : "carrée") + "."), TR(r6(Math.sqrt(f)), e === 3 ? "Un volume : racine CUBIQUE." : "")] }); };

  // ===================== airepyr : aire totale → apothème → volume (évaluation 1.5, Q3 ; champ 5) ; patron (11ES1.04) =====================
  const PYA = [[3, 4, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [20, 21, 29]]; /* [demi-côté, hauteur, apothème] */
  const aireVol = (full) => () => { const [s, h, a] = pk(PYA.filter((t) => !(t[0] === 3 && t[1] === 4))) /* 15.12 : pas le 6-4-5 du Retiens */, c = 2 * s, u = c >= 30 ? "m" : "cm", At = c * c + 2 * c * a, Af = At - c * c, f1 = Af / 4, V = (c * c * h) / 3;
    const q = "Une pyramide régulière à base carrée a un côté de base " + M("AB = " + c) + " " + u + " et une aire totale de " + M(D(At) + "\\ \\text{" + u + "}^2") + ". " + M("S") + " est le sommet, " + M("O") + " le centre de la base et " + M("M") + " le milieu de " + M("[AB]") + ". "; /* 06.12 (lecteur ch. 3, n° 10) : S et M nommés (pièges et pas à pas parlent du triangle SOM) */
    const g0 = [GS("Aire des quatre faces (aire totale − base) ?", Af, M(D(At) + " - " + D(c * c) + " = " + D(Af)) + " " + u + "²."), GS("Aire d'une face ?", f1, M(D(Af) + " : 4 = " + D(f1)) + " " + u + "²."), GS("Apothème " + M("a") + " (" + M(D(f1) + " = \\frac{" + c + " \\cdot a}{2}") + ") ?", a, M("a = 2 \\cdot " + D(f1) + " : " + c + " = " + a) + " " + u + ".")];
    if (!full) return Qv(q + "Calcule l'apothème de la pyramide (en " + u + ").", a,
      "Faces : " + M(D(At) + " - " + D(c * c) + " = " + D(Af)) + " ; une face : " + M(D(f1)) + " = " + M("\\frac{" + c + " \\cdot a}{2}") + ", donc " + M("a = " + a) + " " + u + ".",
      { ctx: "aire-apotheme", fig: fg("pyramid", c + " " + u, ""), guide: g0, traps: [TR(At / (4 * c), "Retire d'abord l'aire de la base, puis une face = base · hauteur ÷ 2."), TR(Af / (4 * c), "L'aire d'un triangle est base · hauteur ÷ 2 : multiplie par 2."), TR(Af / c, "Il y a 4 faces.")] });
    return Qv(q + "Calcule le volume de la pyramide (en " + u + "³).", V,
      "Faces : " + M(D(Af)) + " ; une face " + M(D(f1)) + ", apothème " + M("a = " + a) + " ; " + M("OM = " + s) + ", " + M("h^2 = " + a + "^2 - " + s + "^2 = " + h * h) + ", " + M("h = " + h) + " ; " + M("V = \\frac{" + D(c * c) + " \\cdot " + h + "}{3} = " + D(V)) + " " + u + "³.",
      { ctx: "aire-volume", fig: fg("pyramid", c + " " + u, ""), guide: g0.concat([GS("Hauteur " + M("h") + " (Pythagore avec " + M("OM = " + s) + ") ?", h, M("\\sqrt{" + a * a + " - " + s * s + "} = " + h) + " " + u + "."), GS("Volume ?", V, M(D(V)) + " " + u + "³.")]),
        traps: [TR((c * c * a) / 3, "L'apothème n'est pas la hauteur : Pythagore dans le triangle " + M("SOM") + "."), TR(c * c * h, "Une pyramide : on divise par 3."), TR((At * h) / 3, "La base est le carré (" + D(c * c).replace(/\\text\{'\}/g, "'") + "), pas l'aire totale.")] }); };
  const PATT = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]; /* 14.12 (lecteur critique 11e ch3) : [12, 5, 13] et [4, 3, 5] retirés — apothème plus court que le demi-côté, pyramide impossible */ /* [demi-côté, apothème, arête latérale] */
  const patronPyr = (aire) => () => { const [s, a, e] = pk(PATT), c = 2 * s, Ap = c * c + 2 * c * a, obj = pk(["Pour fabriquer une pyramide régulière en carton, on dessine son patron", "Le patron d'un emballage en forme de pyramide régulière", "Le patron d'une lanterne en papier (pyramide régulière)"]);
    const q = obj + " : un carré de " + U(c, "cm") + " de côté et quatre triangles isocèles dont les côtés égaux (arêtes latérales) mesurent " + U(e, "cm") + ". ";
    if (!aire) return Qv(q + "Calcule la hauteur d'un triangle du patron (l'apothème, en cm).", a,
      "Dans un triangle du patron, la hauteur tombe au milieu de la base : triangle rectangle de côtés " + M(s) + " (demi-base) et " + M("a") + ", d'hypoténuse " + M(e) + " : " + M("a = \\sqrt{" + e + "^2 - " + s + "^2} = " + a) + " cm.",
      { ctx: "patron-apo", guide: [GS("Demi-base du triangle ?", s, M(c + " : 2 = " + s) + " cm."), GS(M("a^2 = " + e + "^2 - " + s + "^2") + " = ?", a * a, M(a * a) + "."), GS("Apothème ?", a, M(a) + " cm.")],
        traps: [TR(Math.sqrt(e * e - c * c), "La hauteur d'un triangle isocèle coupe la base en son milieu : tu as pris la base entière au lieu de sa moitié."), TR(Math.sqrt(e * e + s * s), "L'arête latérale est l'hypoténuse : on soustrait les carrés.")] });
    return Qv(q + "Calcule l'aire totale du patron (en cm²).", Ap,
      "Apothème : " + M("\\sqrt{" + e + "^2 - " + s + "^2} = " + a) + " cm ; patron : " + M(c + "^2 + 4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + c * c + " + " + 2 * c * a + " = " + D(Ap)) + " cm².",
      { ctx: "patron-aire", guide: [GS("Apothème (hauteur d'un triangle) ?", a, M("\\sqrt{" + e * e + " - " + s * s + "} = " + a) + " cm."), GS("Aire des quatre triangles ?", 2 * c * a, M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + 2 * c * a) + " cm²."), GS("Aire du patron (avec le carré) ?", Ap, M(D(Ap)) + " cm².")],
        traps: [TR(c * c + 2 * c * e, "La hauteur d'un triangle n'est pas l'arête latérale : calcule l'apothème (Pythagore)."), TR(2 * c * a, "N'oublie pas le carré de la base."), TR(c * c + 4 * c * a, "Aire d'un triangle : base · hauteur ÷ 2.")] }); };

  /* 11.12 (/contenu, couverture « Je sais… » 11e) : boule (11GM2.05) et développements (11ES1.02, 11ES1.04). */
  const bouleFormule = () => { const vol = R.rand() < 0.6, F = [["\\frac{4}{3}\\pi r^3", "volume"], ["4\\pi r^2", "aire"], ["\\pi r^2 h", "cyl"], ["\\frac{1}{3}\\pi r^2 h", "cone"], ["\\frac{4}{3}\\pi r^2", "faux"]];
    const good = vol ? "volume" : "aire", sel = mix(F.filter((f) => f[1] !== (vol ? "aire" : "volume")).filter((f) => f[1] !== good)).slice(0, 2).concat([F.find((f) => f[1] === (vol ? "aire" : "volume")), F.find((f) => f[1] === good)]);
    const why = { volume: "c'est le volume de la boule (r au cube : des cm³).", aire: "c'est l'aire de la sphère (r au carré : des cm²).", cyl: "c'est le volume d'un cylindre.", cone: "c'est le volume d'un cône.", faux: "un volume s'écrit avec " + M("r^3") + " (trois longueurs multipliées)." };
    return choose("Quelle formule donne " + (vol ? "le volume d'une boule" : "l'aire d'une sphère") + " de rayon " + M("r") + " ?", mix(sel).map((f) => [M(f[0]), f[1] === good, why[f[1]]]),
      M(F.find((f) => f[1] === good)[0]) + " : " + why[good], { ctx: "boule-formule" }); };
  const billesFonte = () => { for (let t = 0; t < 30; t++) { const [obj, V0, vs] = pk([["un cube de plomb de " + U(6, "cm") + " d'arête", 216, "6^3"], ["un cube de laiton de " + U(5, "cm") + " d'arête", 125, "5^3"], ["un lingot de verre (pavé de " + M("10 \\times 4 \\times 3") + " cm)", 120, "10 \\cdot 4 \\cdot 3"], ["une barre d'acier (pavé de " + M("12 \\times 3 \\times 2") + " cm)", 72, "12 \\cdot 3 \\cdot 2"]]), r = pk([0.5, 0.6, 0.8, 0.75]), vb = (4 / 3) * Math.PI * r ** 3, n = Math.floor(V0 / vb);
      if (n < 20 || V0 / vb - n < 0.05 || V0 / vb - n > 0.95) continue;
      return Qv("On fond " + obj + " pour fabriquer des billes de rayon " + U(r, "cm") + ", sans perte de matière. Combien de billes complètes peut-on fabriquer ?", n,
        "Plan : volume de matière, volume d'une bille, puis division. Matière : " + M(vs + " = " + V0) + " cm³ ; une bille : " + M("\\frac{4}{3}\\pi \\cdot " + D(r) + "^3 \\approx " + A2(vb)) + " cm³ ; " + M(V0 + " \\div " + A2(vb) + " \\approx " + A1(V0 / vb)) + " : " + M(n) + " billes complètes (on arrondit vers le bas).",
        { ctx: "billes-fonte", guide: [GS("Plan : volume de matière (cm³) ?", V0, M(V0) + " cm³."), GS("Volume d'une bille (au centième) ?", vb, M("\\approx " + A2(vb)) + " cm³.", 0.01), GS("Nombre de billes complètes ?", n, M(A1(V0 / vb)) + " : " + M(n) + ".")],
          traps: [TR(n + 1, "On ne peut pas fabriquer une bille incomplète : on arrondit vers le bas."), TR(Math.floor(V0 / (4 * Math.PI * r * r)), M("4\\pi r^2") + " est l'aire ; le volume d'une bille est " + M("\\frac{4}{3}\\pi r^3") + "."), TR(Math.floor(V0 / ((4 / 3) * Math.PI * (2 * r) ** 3)), "Le rayon est " + D(r).replace("{,}", ",") + " cm, pas le diamètre.")] }); }
    return null; };
  const domePeinture = () => { for (let t = 0; t < 30; t++) { const [obj, r, u] = pk([["Le dôme d'un observatoire a la forme d'une demi-sphère de rayon", pk([4, 5, 6]), "m"], ["Un igloo de jardin (demi-sphère) a un rayon de", pk([1.5, 2, 2.5]), "m"], ["Le toit d'un kiosque est une demi-sphère de rayon", pk([3, 3.5, 4.5]), "m"]]), cov = pk([8, 10, 12]), pot = pk([2.5, 5]), A = 2 * Math.PI * r * r, L = A / cov, n = Math.ceil(L / pot);
      if (n < 2 || L / pot - Math.floor(L / pot) < 0.1) continue;
      return Qv(obj + " " + U(r, u) + ". On peint sa surface extérieure (sans le sol) ; un litre de peinture couvre " + U(cov, "m²") + " et la peinture se vend en pots de " + U(pot, "L") + ". Combien de pots faut-il acheter ?", n,
        "Plan : aire de la demi-sphère, litres, puis pots. Aire : " + M("\\frac{4\\pi r^2}{2} = 2\\pi \\cdot " + D(r) + "^2 \\approx " + A2(A)) + " m² ; litres : " + M(A2(A) + " \\div " + cov + " \\approx " + A2(L)) + " L ; pots : " + M(A2(L) + " \\div " + D(pot) + " \\approx " + A2(L / pot)) + ", donc " + M(n) + " pots (on arrondit vers le haut).",
        { ctx: "dome-peinture", guide: [GS("Plan : aire de la demi-sphère (m², au centième) ?", A, M("2\\pi r^2 \\approx " + A2(A)) + " m².", 0.01), GS("Litres de peinture (au centième) ?", L, M("\\approx " + A2(L)) + " L.", 0.01), GS("Nombre de pots ?", n, M(n) + " (un pot entamé s'achète entier).")],
          traps: [TR(Math.ceil(2 * L / pot), "C'est une DEMI-sphère : l'aire est " + M("2\\pi r^2") + ", pas " + M("4\\pi r^2") + "."), TR(Math.floor(L / pot), "Il faut assez de peinture : on arrondit vers le haut."), TR(Math.ceil((2 / 3) * Math.PI * r ** 3 / cov / pot), "On peint une surface : c'est l'aire, pas le volume.")] }); }
    return null; };
  const BASES = [["triangulaire", 3], ["carrée", 4], ["pentagonale", 5], ["hexagonale", 6], ["octogonale", 8]];
  const patronPyrFaces = () => { const [b, n] = pk(BASES), obj = pk(["une pyramide", "une lampe en papier en forme de pyramide", "une boîte-cadeau en forme de pyramide"]);
    return Qv("On dessine le patron d'" + obj + " à base " + b + ". Combien de polygones (base comprise) ce patron compte-t-il ?", n + 1,
      "Une pyramide à base " + b + " a une base à " + n + " côtés et une face triangulaire par côté de la base : " + M(n + " + 1 = " + (n + 1)) + " polygones (" + n + " triangles" + (n === 3 ? ", plus la base, elle aussi un triangle" : " et la base") + ").",
      { ctx: "patron-pyr-faces", guide: [GS("Nombre de côtés de la base ?", n, M(n) + "."), GS("Nombre de triangles autour de la base ?", n, "Un par côté : " + M(n) + "."), GS("Nombre de polygones du patron ?", n + 1, M(n + 1) + ".")],
        traps: [TR(n, "N'oublie pas la base."), TR(2 * n, "Une seule base pour une pyramide (deux pour un prisme)."), TR(n + 2, "Un prisme a deux bases ; une pyramide, une seule.")] }); };
  const patronPyrArete = () => { const [s, a, e] = pk(PATT), c = 2 * s;
    return Qv("Pour dessiner le patron d'une pyramide régulière à base carrée de côté " + U(c, "cm") + ", on veut des triangles isocèles de hauteur (apothème) " + U(a, "cm") + ". Quelle longueur faut-il donner à leurs côtés égaux (les arêtes latérales, en cm) ?", e,
      "La hauteur d'un triangle isocèle tombe au milieu de la base : triangle rectangle de côtés " + M(s) + " (demi-base) et " + M(a) + " (apothème), dont l'arête est l'hypoténuse : " + M("\\sqrt{" + s + "^2 + " + a + "^2} = \\sqrt{" + (s * s + a * a) + "} = " + e) + " cm.",
      { ctx: "patron-arete", guide: [GS("Demi-base ?", s, M(c + " \\div 2 = " + s) + " cm."), GS("Carré de l'arête (" + M(s + "^2 + " + a + "^2") + ") ?", e * e, M(e * e) + "."), GS("Arête latérale ?", e, M(e) + " cm.")],
        traps: [TR(Math.sqrt(c * c + a * a), "Prends la DEMI-base : la hauteur coupe la base en son milieu."), TR(Math.sqrt(a * a - s * s), "L'arête est l'hypoténuse : on additionne les carrés."), TR(s + a, "Pythagore : on additionne les CARRÉS.")] }); };
  const patronHauteur = () => { const [s, h, a] = pk(PYA.filter((t) => t[2] <= 17 && !(t[0] === 3 && t[1] === 4))) /* 15.12 (lecture critique 11e ch. 3, n° 5) : pas le triplet 6-4-5 du Devine et du Retiens */, c = 2 * s, obj = pk(["une lanterne en papier", "un presse-papier en carton", "une boîte-cadeau"]);
    return Qv("Pour fabriquer " + obj + " en forme de pyramide régulière, on découpe un patron : un carré de " + U(c, "cm") + " de côté et quatre triangles isocèles d'apothème " + U(a, "cm") + ". Une fois le patron plié, quelle sera la hauteur de la pyramide (en cm) ?", h,
      "Plan : la hauteur, l'apothème et la demi-base forment un triangle rectangle dans la pyramide montée. Demi-base " + M(s) + " cm ; " + M("h = \\sqrt{" + a + "^2 - " + s + "^2} = \\sqrt{" + (a * a - s * s) + "} = " + h) + " cm.",
      { ctx: "patron-hauteur", guide: [GS("Plan : distance du centre de la base au milieu d'un côté ?", s, M(c + " \\div 2 = " + s) + " cm."), GS(M("h^2 = a^2 - " + s + "^2") + " = ?", h * h, M(a * a + " - " + s * s + " = " + h * h) + "."), GS("Hauteur ?", h, M(h) + " cm.")],
        traps: [TR(a, "L'apothème est sur une face inclinée : la hauteur est plus courte (Pythagore)."), TR(Math.sqrt(a * a - c * c), "Du centre de la base au milieu d'un côté, il y a la DEMI-base."), TR(Math.sqrt(a * a + s * s), "L'apothème est l'hypoténuse : on soustrait les carrés.")] }); };
  const patronFeuille = () => { const [nm, L, l] = pk([["une feuille A4", 29.7, 21], ["une feuille A5", 21, 14.8], ["un carton", 40, 30], ["une plaque de métal", 60, 25]]), tour = R.rand() < 0.5, C = tour ? L : l, H = tour ? l : L, r = C / (2 * Math.PI), V = Math.PI * r * r * H;
    return Qv("On roule " + nm + " (" + M(D(L) + " \\times " + D(l)) + " cm) pour former la surface latérale d'un cylindre, sans recouvrement : le côté de " + U(C, "cm") + " fait le tour. Calcule le volume du cylindre obtenu (en cm³, à l'unité).", V,
      "Plan : le côté qui fait le tour est le périmètre du disque, l'autre est la hauteur. " + M("2\\pi r = " + D(C)) + " donne " + M("r = " + D(C) + " \\div (2\\pi) \\approx " + A2(r)) + " cm ; " + M("V = \\pi r^2 \\cdot " + D(H) + " \\approx " + Fx(V, 0)) + " cm³.",
      { ctx: "patron-feuille", round: 1, guide: [GS("Plan : rayon du disque (" + M("2\\pi r = " + D(C)) + "), au centième ?", r, M("\\approx " + A2(r)) + " cm.", 0.01), GS("Hauteur du cylindre ?", H, M(D(H)) + " cm (l'autre côté)."), GS("Volume (à l'unité) ?", V, M("\\approx " + Fx(V, 0)) + " cm³.", 1)],
        traps: [TR(Math.PI * (C / 2) ** 2 * H, "Le côté qui fait le tour est le PÉRIMÈTRE du disque, pas son diamètre."), TR(Math.PI * (C / Math.PI) ** 2 * H, M("C = 2\\pi r") + ", donc divise aussi par 2."), TR(Math.PI * (H / (2 * Math.PI)) ** 2 * C, "Le côté de " + D(C).replace("{,}", ",") + " cm fait le tour ; l'autre est la hauteur.")] }); };

  // ===================== volcomp : vase et bille (Q4), cornet (Q5), boîte de balles =====================
  /* 01.12 (décision de l'enseignant) : jamais de cas où l'eau déborde (plus de réponse négative) ; la place libre est positive. */
  const vaseBille = () => { const D0 = pk([10, 12, 8, 14]), H = pk([10, 12, 15, 9]), d = pk([6, 8, 7, 5].filter((x) => x < D0 - 1)), R0 = D0 / 2, r = d / 2;
    const Vv = Math.PI * R0 * R0 * H, Vb = (4 / 3) * Math.PI * r ** 3; const eau = Math.floor((Vv - Vb - pk([40, 60, 90, 120])) / 50) * 50; if (eau < 0.35 * Vv) return null;
    const reste = Vv - eau - Vb, L = eau / 1000; if (reste < 20) return null;
    return Qv("Un vase cylindrique de diamètre " + U(D0, "cm") + " et de hauteur " + U(H, "cm") + " contient " + U(L, "L") + " d'eau. On y plonge une bille de diamètre " + U(d, "cm") + ", qui coule au fond. Quelle place reste libre dans le vase (en cm³, au centième) ?", reste, /* 15.12 (lecture n° 10) : une seule question */
      "Vase : " + M("\\pi \\cdot " + R0 + "^2 \\cdot " + H + " \\approx " + A2(Vv)) + " cm³ ; bille : " + M("\\frac{4}{3}\\pi \\cdot " + D(r) + "^3 \\approx " + A2(Vb)) + " cm³ ; eau : " + M(D(L) + "\\ \\text{L} = " + D(eau)) + " cm³. Eau + bille " + M("\\approx " + A2(eau + Vb)) + " cm³ ; " + M(A2(Vv) + " - " + A2(eau + Vb) + " \\approx " + A2(reste)) + " cm³ de place libre : l'eau <b>ne déborde pas</b>.",
      { ctx: "vase-bille", round: 0.01, fig: fg("cylinder", "d = " + D0, "h = " + H), guide: [GS("Volume du vase (cm³, au centième) ? Rayon " + R0 + " cm.", Vv, M("\\approx " + A2(Vv)) + " cm³.", 0.01), GS("Volume de la bille (cm³, au centième) ? Rayon " + D(r).replace("{,}", ",") + " cm.", Vb, M("\\approx " + A2(Vb)) + " cm³.", 0.01), GS("Volume de l'eau en cm³ ?", eau, M(D(L) + "\\ \\text{L} = " + D(eau)) + " cm³ (1 L = 1'000 cm³)."), GS("Place libre : vase − (eau + bille) ?", reste, M("\\approx " + A2(reste)) + " cm³ : il reste de la place, l'eau ne déborde pas.", 0.01)],
        traps: [TR(Math.PI * D0 * D0 * H - eau - Vb, "Le rayon du vase est " + R0 + " cm (la moitié du diamètre)."), TR(Vv - eau - 8 * Vb, "Le rayon de la bille est " + D(r).replace("{,}", ",") + " cm."), TR(Vv - L - Vb, "Convertis l'eau en cm³ : 1 L = 1'000 cm³."), TR(Vv - eau, "N'oublie pas la bille : elle prend aussi de la place."), TR(-reste, "Place libre = volume du vase MOINS (eau + bille).")] }); };
  const fq = (n, d) => { const g = (x, y) => (y ? g(y, x % y) : x), k = g(n, d); n /= k; d /= k; return d === 1 ? String(n) : "\\frac{" + n + "}{" + d + "}"; };
  const piF = (n, d) => (n === d ? "" : fq(n, d)) + "\\pi";
  const cornetPct = (cone) => () => { const r = pk([2, 3]), h = pk([8, 9, 10, 11, 12]), nc = r * r * h, nb = 2 * r ** 3, kc = nc / 3, kb = nb / 3, tot = (nc + nb) / 3, p = (100 * (cone ? nc : nb)) / (nc + nb);
    return Qv("Un cornet de glace est formé d'un cône de diamètre " + U(2 * r, "cm") + " et de hauteur " + U(h, "cm") + ", surmonté d'une demi-boule de glace de même diamètre. Quel pourcentage du volume total " + (cone ? "le cône" : "la demi-boule") + " représente-t-" + (cone ? "il" : "elle") + " ? (en %, arrondi au centième)", p,
      "Rayon " + M(r) + " cm. Cône : " + M("\\frac{\\pi \\cdot " + r + "^2 \\cdot " + h + "}{3} = " + piF(nc, 3)) + " ; demi-boule : " + M("\\frac{1}{2} \\cdot \\frac{4}{3}\\pi \\cdot " + r + "^3 = " + piF(nb, 3)) + " ; total " + M(piF(nc + nb, 3)) + " cm³ " + M("\\approx " + A2(tot * Math.PI)) + " cm³ ; " + M("\\frac{" + piF(cone ? nc : nb, 3) + "}{" + piF(nc + nb, 3) + "} \\cdot 100 \\approx " + A2(p)) /* 06.12 (lecteur ch. 3, n° 8) : les volumes du calcul, pas 90/144 */ + " %.",
      { ctx: "cornet-pct", round: 0.01, fig: fg("iceCone", "r = " + r, "h = " + h, r, h), guide: [GS("Volume du cône (nombre devant π, valeur exacte) ?", kc, M(piF(nc, 3)) + "."), GS("Volume de la demi-boule (nombre devant π) ?", kb, M(piF(nb, 3)) + "."), GS("Pourcentage (au centième) ?", p, M("\\approx " + A2(p)) + " %.", 0.01)],
        traps: [TR(100 - p, "C'est la part " + (cone ? "de la demi-boule" : "du cône") + "."), TR((100 * (cone ? nc : 2 * nb)) / (nc + 2 * nb), "Une DEMI-boule : la moitié de " + M("\\frac{4}{3}\\pi r^3") + "."), TR((100 * (cone ? 4 * nc : nb)) / (4 * nc + nb), "Tu as pris le diamètre comme rayon pour le cône.")] }); };
  /* 01.12 (décision de l'enseignant) : la forme de la boîte varie (cylindre ou pavé à base carrée, ajustée ou avec de la place
     au-dessus), pour que le pourcentage ne soit pas toujours 66,67 % (2/3, Archimède : seulement pour le cylindre ajusté). */
  const boiteBalles = (pct) => () => { const n = pk([3, 4, 2]), [obj, r] = pk([["balles de tennis", 3.3], ["balles de tennis", 3.2], ["balles de ping-pong", 2], ["balles de golf", 2.1], ["balles de jonglage", 3.5]]);
    const pave = R.rand() < 0.5, e = pk([0, 0, 1, 1.5, 2, 2.5]), H = r6(2 * n * r + e), Ab = pave ? 4 * r * r : Math.PI * r * r, Vc = Ab * H, Vb = n * (4 / 3) * Math.PI * r ** 3, air = Vc - Vb;
    const forme = pave ? "Une boîte en forme de pavé à base carrée de côté " + U(r6(2 * r), "cm") : "Une boîte cylindrique de rayon " + U(r, "cm");
    const haut = e ? " et de hauteur " + U(H, "cm") + " contient " + n + " " + obj + " de rayon " + U(r, "cm") + ", empilées (il reste de la place au-dessus)." : " contient exactement " + n + " " + obj + " de rayon " + U(r, "cm") + ", empilées : la boîte a " + (pave ? "pour côté le diamètre des balles" : "le même rayon que les balles") + " et une hauteur de " + n + " diamètres.";
    const vB = pave ? M(D(r6(2 * r)) + "^2 \\cdot " + D(H) + " \\approx " + A2(Vc)) : M("\\pi \\cdot " + D(r) + "^2 \\cdot " + D(H) + " \\approx " + A2(Vc));
    const vBal = M(n + " \\cdot \\frac{4}{3}\\pi \\cdot " + D(r) + "^3 \\approx " + A2(Vb));
    const gH = GS("Hauteur de la boîte ?", H, e ? M(D(H)) + " cm (donnée)." : M(n + " \\cdot " + D(r6(2 * r))) + " = " + M(D(H)) + " cm."), gV = GS("Volume de la boîte (cm³, au centième) ?" + (pave ? " C'est un pavé." : ""), Vc, M("\\approx " + A2(Vc)) + " cm³.", 0.01);
    const tH = e ? null : TR(Ab * n * r - Vb, "Tu as pris le rayon : la hauteur de la boîte se compte en DIAMÈTRES de balles.");
    const tF = TR(pave ? Math.PI * r * r * H - Vb : 4 * r * r * H - Vb, pave ? "La boîte est un pavé : base " + D(r6(2 * r)).replace("{,}", ",") + " · " + D(r6(2 * r)).replace("{,}", ",") + ", pas un disque." : "La boîte est un cylindre : base " + M("\\pi r^2") + ".");
    if (pct) { const p = (100 * Vb) / Vc, fin = !e && !pave ? " (toujours " + M("\\frac{2}{3}") + " pour un cylindre ajusté !)" : !e ? " (toujours " + M("\\frac{\\pi}{6}") + " pour un pavé ajusté)" : "";
      return Qv(forme + haut + " Quel pourcentage du volume de la boîte les balles occupent-elles ? (en %, arrondi au centième)", p,
        "Boîte : " + vB + " cm³ ; balles : " + vBal + " cm³ ; " + M("\\frac{" + A2(Vb) + "}{" + A2(Vc) + "} \\cdot 100 \\approx " + A2(p)) + " %" + fin + ".",
        { ctx: "balles-pct", round: 0.01, guide: [...(e ? [] : [gH]) /* 06.12 (lecteur ch. 3, n° 8) : hauteur donnée, pas d'étape */, gV, GS("Volume des balles (au centième) ?", Vb, M("\\approx " + A2(Vb)) + " cm³.", 0.01), GS("Pourcentage ?", p, M("\\approx " + A2(p)) + " %.", 0.01)],
          traps: [TR(100 - p, "C'est la part de l'air ; on demande celle des balles."), tH && TR((100 * Vb) / (Ab * n * r), "La hauteur de la boîte est " + n + " DIAMÈTRES."), TR(pave ? (100 * Vb) / (Math.PI * r * r * H) : (100 * Vb) / (4 * r * r * H), "Regarde la forme de la boîte (" + (pave ? "pavé" : "cylindre") + ")."), !(!e && !pave) && TR(200 / 3, "2/3, c'est seulement pour un cylindre ajusté aux balles : calcule les volumes.")] }); }
    return Qv(forme + haut + " Calcule le volume d'air qui reste dans la boîte (en cm³, arrondi au centième).", air,
      "Boîte : " + vB + " cm³ ; balles : " + vBal + " cm³ ; air " + M("\\approx " + A2(air)) + " cm³.",
      { ctx: "boite-balles", round: 0.01, guide: [...(e ? [] : [gH]) /* 06.12 (lecteur ch. 3, n° 8) : hauteur donnée, pas d'étape */, gV, GS("Volume des " + n + " balles (au centième) ?", Vb, M("\\approx " + A2(Vb)) + " cm³.", 0.01), GS("Volume d'air ?", air, M("\\approx " + A2(air)) + " cm³.", 0.01)],
        traps: [TR(Vc - Vb / n, "Il y a " + n + " balles."), tH, tF, TR(Vb, "C'est le volume des balles ; on demande l'air qui reste.")] }); };

  // ===================== volmanq : isoler une variable (Q4), cuve (Q6), globe (Q7) =====================
  const ISO1 = [["h", "V = \\pi r^2 h", "du cylindre", [["h = \\frac{V}{\\pi r^2}", true, ""], ["h = V \\cdot \\pi r^2", false, "Pour isoler h, on DIVISE par " + M("\\pi r^2") + "."], ["h = \\frac{\\pi r^2}{V}", false, "C'est l'inverse : " + M("V") + " doit être au numérateur."]], "on divise les deux membres par " + M("\\pi r^2") + "."],
    ["h", "V = \\frac{A_{\\text{base}} \\cdot h}{3}", "de la pyramide", [["h = \\frac{3V}{A_{\\text{base}}}", true, ""], ["h = \\frac{V}{3A_{\\text{base}}}", false, "On multiplie par 3 (on ne divise pas) : " + M("3V = A_{\\text{base}} \\cdot h") + "."], ["h = 3V \\cdot A_{\\text{base}}", false, "Puis on divise par " + M("A_{\\text{base}}") + "."]], "on multiplie par 3, puis on divise par l'aire de la base."],
    ["h", "V = \\frac{\\pi r^2 h}{3}", "du cône", [["h = \\frac{3V}{\\pi r^2}", true, ""], ["h = \\frac{V}{3\\pi r^2}", false, "On multiplie par 3 : " + M("3V = \\pi r^2 h") + "."], ["h = \\sqrt{\\frac{3V}{\\pi}}", false, "On cherche h (au premier degré) : pas de racine."]], "on multiplie par 3, puis on divise par " + M("\\pi r^2") + "."]];
  const ISO2 = [["r", "V = \\frac{\\pi r^2 h}{3}", "du cône", [["r = \\sqrt{\\frac{3V}{\\pi h}}", true, ""], ["r = \\frac{3V}{\\pi h}", false, "Tu as isolé " + M("r^2") + ", pas " + M("r") + "."], ["r = \\sqrt{\\frac{V}{3\\pi h}}", false, "On multiplie par 3 (on ne divise pas) : " + M("3V = \\pi r^2 h") + "."], ["r = \\sqrt[3]{\\frac{3V}{\\pi h}}", false, M("r") + " est au carré : racine CARRÉE."]], "on multiplie par 3, on divise par " + M("\\pi h") + " (on obtient " + M("r^2") + "), puis on prend la racine carrée."],
    ["r", "V = \\frac{4}{3}\\pi r^3", "de la boule", [["r = \\sqrt[3]{\\frac{3V}{4\\pi}}", true, ""], ["r = \\sqrt{\\frac{3V}{4\\pi}}", false, M("r") + " est au cube : racine CUBIQUE."], ["r = \\sqrt[3]{\\frac{4V}{3\\pi}}", false, "Par quoi faut-il diviser " + M("3V") + " ?"], ["r = \\frac{3V}{4\\pi}", false, "Tu as isolé " + M("r^3") + ", pas " + M("r") + "."]], "on multiplie par 3, on divise par " + M("4\\pi") + " (on obtient " + M("r^3") + "), puis racine cubique."],
    ["r", "V = \\pi r^2 h", "du cylindre", [["r = \\sqrt{\\frac{V}{\\pi h}}", true, ""], ["r = \\frac{V}{\\pi h}", false, "Tu as isolé " + M("r^2") + ", pas " + M("r") + "."], ["r = \\sqrt{V \\cdot \\pi h}", false, "On DIVISE par " + M("\\pi h") + "."]], "on divise par " + M("\\pi h") + ", puis racine carrée."]];
  const isoler = (hard) => () => { const [x, f, sol, opts, why] = pk(hard ? ISO2 : ISO1);
    return choose("Dans la formule du volume " + sol + ", " + M(f) + ", on isole " + M(x) + ". Quelle expression est juste ?", mix(opts.map((o) => [M(o[0]), o[1], o[2]])), why, { ctx: hard ? "isoler-r" : "isoler",
      guide: [GS("Dans la formule, " + M(x) + " a quel exposant ?", x === "h" ? 1 : /r\^3/.test(f) ? 3 : 2, x === "h" ? "1 : pas de racine à prendre." : /r\^3/.test(f) ? "3 : il faudra une racine cubique." : "2 : il faudra une racine carrée.")] }); };
  const cuveEau = () => { const r = pk([2, 1.5, 2.5, 1.2, 3]), h = pk([3, 2.4, 1.85, 2.6, 1.5, 0.95]), L = Math.round(Math.PI * r * r * h * 1000), m3 = L / 1000, hh = m3 / (Math.PI * r * r);
    if (hh > 4 || hh < 0.3) return null;
    return Qv("Une cuve a la forme d'un cylindre de rayon " + U(r, "m") + ". On y verse " + M(D(L) + "\\ \\text{L}") + " d'eau. À quelle hauteur l'eau arrive-t-elle ? (en m, arrondi au centimètre)", hh,
      M(D(L) + "\\ \\text{L} = " + D(m3) + "\\ \\text{m}^3") + " ; base " + M("\\pi \\cdot " + D(r) + "^2 \\approx " + A2(Math.PI * r * r)) + " m² ; " + M("h = \\frac{" + D(m3) + "}{\\pi \\cdot " + D(r) + "^2} \\approx " + A2(hh)) + " m.",
      { ctx: "cuve-eau", round: 0.01, fig: fg("cylinder", "r = " + D(r).replace("{,}", ",") + " m", "h = ?"), guide: [GS("Volume d'eau en m³ ?", m3, M(D(L) + "\\ \\text{L} = " + D(m3)) + " m³ (1 m³ = 1'000 L)."), GS("Aire de la base (m², au centième) ?", Math.PI * r * r, M("\\approx " + A2(Math.PI * r * r)) + " m².", 0.01), GS("Hauteur (m, au centième) ?", hh, M("\\approx " + A2(hh)) + " m.", 0.01)],
        traps: [TR(L / (Math.PI * r * r), "Convertis les litres en m³ (1 m³ = 1'000 L)."), TR(m3 / (Math.PI * 4 * r * r), "Le rayon est " + D(r).replace("{,}", ",") + " m (pas le diamètre)."), TR((3 * m3) / (Math.PI * r * r), "Une cuve cylindrique : pas de division par 3.")] }); };
  const globe = () => { const [Dg, H, k, m, nom] = pk([[23, 23, 9.8, 9, "Le gros globe de cristal (Coupe du monde de ski)"], [20, 16, 8, 6, "Un trophée"], [18, 12, 12.5, 4, "Une lampe décorative"], [25, 20, 6.5, 11, "Une sculpture de jardin"]]), R0 = Dg / 2, Vb = (4 / 3) * Math.PI * R0 ** 3, Vc = Vb / k, r = Math.sqrt(Vc / (Math.PI * H)), d = 2 * r;
    return Qv(nom + " est formé d'un support cylindrique de " + U(H, "cm") + " de hauteur, surmonté d'une boule de " + U(Dg, "cm") + " de diamètre. Il pèse " + U(m, "kg") + ". Le volume de la boule est environ " + D(k).replace("{,}", ",") + " fois plus grand que celui du support. Détermine le diamètre du support cylindrique (en cm, arrondi au dixième).", d,
      "Boule : " + M("r = " + D(R0)) + ", " + M("V = \\frac{4}{3}\\pi \\cdot " + D(R0) + "^3 \\approx " + A1(Vb)) + " cm³ ; support : " + M(A1(Vb) + " : " + D(k) + " \\approx " + A1(Vc)) + " cm³ ; " + M("\\pi r^2 \\cdot " + H + " \\approx " + A1(Vc)) + " donne " + M("r \\approx " + A2(r)) + " cm, diamètre " + M("\\approx " + A1(d)) + " cm (la masse ne sert pas).",
      { ctx: "globe", round: 0.1, guide: [GS("Volume de la boule (cm³, au dixième) ?", Vb, M("\\approx " + A1(Vb)) + " cm³.", 0.1), GS("Volume du support (au dixième) ?", Vc, M("\\approx " + A1(Vc)) + " cm³.", 0.1), GS("Rayon du support (au centième) ?", r, M("r = \\sqrt{" + A1(Vc) + " : (\\pi \\cdot " + H + ")} \\approx " + A2(r)) + " cm.", 0.01), GS("Diamètre (au dixième) ?", d, M("\\approx " + A1(d)) + " cm.", 0.1)],
        traps: [TR(r, "On demande le diamètre : le double du rayon."), TR(2 * Math.sqrt((Vb * k) / (Math.PI * H)), "Le support est " + D(k).replace("{,}", ",") + " fois PLUS PETIT : on divise."), TR(2 * Math.sqrt(((4 / 3) * Math.PI * Dg ** 3 / k) / (Math.PI * H)), "Le rayon de la boule est " + D(R0).replace("{,}", ",") + " cm.")] }); };

  // ===================== niveaux =====================
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const L11 = {};
  /* 11.12 (/contenu, passage « N1 mâché », règle géométrie de la grille du 11.12 : « N3 : pas de figure — l'élève fait le croquis ») :
     au niveau 3 des notions de mesures du chapitre 3, la figure est retirée (le texte donne toutes les données ; « Schéma pas à
     l'échelle » retiré avec elle). Repérage dans l'espace (repere3d) : la figure porte les données, gardée. */
  const SANS3 = ["vol", "volcone", "airepyr", "volcomp", "volmanq"];
  const nofig = (f) => () => { const q = f(); if (q) { delete q.fig; q.q = String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/, ""); } return q; };
  const add = (id, lv, fns) => { if (lv === 3 && SANS3.includes(id)) fns = fns.map(nofig); (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv); }); };
  globalThis.D311 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  /* 11.12 (/contenu, « N1 mâché ») : N1 = données de la formule (rayon et hauteur sur la figure, aire de la base donnée), de tête ;
     contenance en cL ou en L (conversion, arrondi), base triangulaire à calculer → N2. */
  const cylFig = () => { const r = R.int(2, 5), h = R.int(2, 6), k = r * r * h;
    return QPi("Calcule le volume de ce cylindre (longueurs en cm).", k, M("V = \\pi r^2 h = \\pi \\cdot " + r + "^2 \\cdot " + h + " = " + k + "\\pi") + " cm³.",
      { ctx: "cyl-fig", fig: fg("cylinder", "r = " + r, "h = " + h), guide: [GS("Aire de la base " + M("\\pi r^2") + " : le nombre devant " + M("\\pi") + " ?", r * r, M(r + "^2 = " + r * r) + "."), GS("Volume (avec " + M("\\pi") + ") ?", k * Math.PI, M(k + "\\pi") + " cm³.")],
        traps: [TR(2 * r * h * Math.PI, M("\\pi r^2") + " : le rayon est au carré, pas multiplié par 2."), TR((k / 3) * Math.PI, "Un cylindre n'est pas un cône : pas de division par 3.")] }); };
  const prismeBase = () => { const A = pk([6, 8, 12, 15, 20, 25, 30]), h = R.int(3, 9);
    return Qv("Un prisme droit a une base d'aire " + U(A, "cm²") + " et une hauteur de " + U(h, "cm") + ". Calcule son volume (en cm³).", A * h, M("V = A_{\\text{base}} \\cdot h = " + A + " \\cdot " + h + " = " + A * h) + " cm³.",
      { ctx: "prisme-base", guide: [GS("Aire de la base · hauteur = ?", A * h, M(A * h) + " cm³.")], traps: [TR((A * h) / 3, "Un prisme n'est pas une pyramide : pas de division par 3."), TR(A + h, "On multiplie l'aire de la base par la hauteur.")] }); };
  add("vol", 1, [convCap(false), perspCyl, cylFig, prismeBase, perspSegments, perspDiam]);
  add("vol", 2, [convCap(true), old("vol", 2, ["trapeze"]), cylDiam, patronCyl, perspEchelle, perspVF, perspReel, old("vol", 3, ["aireprisme"]), old("vol", 2, ["aquarium", "bac"]), prismeTri, old("vol", 2, ["canette", "verre", "conserve"])]);
  add("vol", 3, [old("vol", 3, ["tuyau"]), cylDec, patronFeuille, old("vol", 3, ["airecyl"]), /* 15.12 : aireprisme retiré du N3 (même question qu'au N2, lecture critique), remplacé par la forme inverse aireprisme-inv (0,5 Ko accordés) */ aireprismeInv, bouteilles, perspReservoir, perspCompare, perspAire]);
  /* 11.12 (/contenu, grille de difficulté de 11e) : niveaux 1 directs (une étape, de tête) ; les solides composés en deux
     calculs passent au niveau 2, les comparaisons (débordement, place libre) au niveau 3. */
  const deuxCubes = () => { const a = R.int(2, 4), b = R.int(3, 5); if (a === b) return null; const v = a ** 3 + b ** 3;
    return Qv("Volume de ces deux cubes empilés (en cm³) ?", v, /* 16.12 (grille N1 : tout sur la figure, question en une ligne) */
      M(a + "^3 + " + b + "^3 = " + a ** 3 + " + " + b ** 3 + " = " + v) + " cm³ : le volume d'un solide composé est la somme des volumes.",
      { ctx: "deux-cubes", fig: FIG.solComp("cubes", { a, b }) /* 12.12 : figure (volcomp N1 sans figure) */, guide: [GS("Volume du cube de " + a + " cm ?", a ** 3, M(a + "^3 = " + a ** 3) + " cm³.")], traps: [TR(a * a * 6 + b * b * 6, "C'est l'aire des faces ; on demande le volume."), TR((a + b) ** 3, "On additionne les volumes, pas les arêtes."), TR(3 * a + 3 * b, a + "³ = " + a + " · " + a + " · " + a + ", pas 3 · " + a + ".")] }); };
  const paveCoin = () => { const L = pk([5, 6, 8, 10]), l = pk([4, 5]), h = pk([3, 4, 5]), c = 2, v = L * l * h - c ** 3;
    return Qv("On a enlevé un cube au coin de ce pavé. Volume restant (en cm³) ?", v, /* 16.12 : données sur la figure seulement */
      M(L + " \\cdot " + l + " \\cdot " + h + " - 2^3 = " + L * l * h + " - 8 = " + v) + " cm³.",
      { ctx: "pave-coin", fig: FIG.solComp("coin", { L, l, h, c }), guide: [GS("Volume du pavé ?", L * l * h, M(L * l * h) + " cm³.")], traps: [TR(L * l * h - 6, "Le cube retiré a un volume de " + M("2^3 = 8") + " cm³, pas 6."), TR(L * l * h + 8, "On RETIRE le cube : on soustrait son volume.")] }); };
  const coneTiers = () => { const V = pk([30, 45, 60, 90, 120, 150]);
    return Qv("Un cylindre de " + U(V, "cm³") + " est surmonté d'un cône de même base et de même hauteur. Volume du solide (en cm³) ?", V + V / 3,
      "Le cône a le tiers du volume du cylindre de même base et de même hauteur : " + M(V + " \\div 3 = " + V / 3) + " cm³. Total : " + M(V + " + " + V / 3 + " = " + (V + V / 3)) + " cm³.",
      { ctx: "cone-tiers", fig: FIG.solComp("cylcone", { v: V }), guide: [GS("Volume du cône (le tiers du cylindre) ?", V / 3, M(V / 3) + " cm³.")], traps: [TR(2 * V, "Le cône n'a pas le même volume que le cylindre : il en a le tiers."), TR(V / 3, "C'est le cône seul ; le solide comprend aussi le cylindre.")] }); };
  const faceTri = () => { const c = pk([4, 6, 8, 10, 12]), a = R.int(5, 12);
    return Qv("Pyramide régulière à base carrée : côté de base " + U(c, "cm") + ", apothème " + U(a, "cm") + ". Aire d'une face triangulaire (en cm²) ?", c * a / 2,
      "Une face est un triangle de base " + c + " cm et de hauteur l'apothème " + a + " cm : " + M("\\frac{" + c + " \\cdot " + a + "}{2} = " + D(c * a / 2)) + " cm².",
      { ctx: "face", guide: [GS("Base · hauteur (sans diviser) ?", c * a, M(c + " \\cdot " + a + " = " + c * a) + ".")], traps: [TR(c * a, "Aire d'un triangle : on divise par 2."), TR(2 * c * a, "On demande UNE face, pas les quatre.")] }); };
  const baseDonnee = () => { const w = pk(["prisme", "cylindre"]), A = pk([12, 15, 20, 24]), h = R.int(3, 9); if (A * h > 100) return null;
    return Qv("Un " + (w === "prisme" ? "prisme droit" : "récipient cylindrique") + " a une base d'aire " + U(A, "cm²") + " et un volume de " + U(A * h, "cm³") + ". Quelle est sa hauteur (en cm) ?", h,
      "Volume = aire de la base · hauteur, donc hauteur = " + M(A * h + " \\div " + A + " = " + h) + " cm.",
      { ctx: "base-donnee", guide: [GS("Hauteur = volume ÷ aire de la base = ?", h, M(h) + " cm.")], traps: [TR(A * h * A, "On divise le volume par l'aire de la base."), TR(3 * h, "Ce n'est pas une pyramide : pas de tiers ici.")] }); };
  /* 11.12 (/contenu, passage « N1 mâché » ; enseignant sur « revol-diametre » : « il faut comprendre la révolution — le niveau 1
     doit vraiment être : voilà les données complètement mâchées, applique simplement ») : N1 = une formule appliquée, données
     de la formule sur la figure (rayon, pas diamètre ; hauteur, pas génératrice), question en une ligne ; révolution, sphère
     ou boule, diamètre, pyramide par le côté → N2 ; N3 sans figure (SANS3 ci-dessus). */
  const surFig = (f, re, txt) => () => { const q = f(); if (!q || !q.fig || !re.test(q.q)) return null; q.q = q.q.replace(re, txt); return q; };
  const pyrBase = () => { const [A, h] = pk([[12, 5], [15, 4], [18, 5], [20, 6], [24, 5], [30, 4], [36, 5], [27, 4], [21, 4], [12, 7]]), V = (A * h) / 3;
    return Qv("Une pyramide a une base d'aire " + U(A, "cm²") + " et une hauteur de " + U(h, "cm") + ". Calcule son volume (en cm³).", V, M("V = \\frac{A_{\\text{base}} \\cdot h}{3} = \\frac{" + A + " \\cdot " + h + "}{3} = " + V) + " cm³.",
      { ctx: "pyr-base", guide: [GS(M("A_{\\text{base}} \\cdot h") + " = ?", A * h, M(A + " \\cdot " + h + " = " + A * h) + "."), GS("Divisé par 3 : volume ?", V, M(V) + " cm³.")], traps: [TR(A * h, "Pour une pyramide, on divise par 3."), TR((A * h) / 2, "C'est le tiers (pyramide), pas la moitié.")] }); };
  add("volcone", 1, [surFig(old("volcone", 1, ["cone"]), /^Calcule le volume d'un cône de rayon .*? cm et de hauteur .*? cm/, "Longueurs en cm. Calcule le volume de ce cône"),
    surFig(old("volcone", 3, ["sphere"]), /^Calcule l'aire d'une sphère de rayon .*? cm/, "Rayon en cm. Calcule l'aire de cette sphère"),
    surFig(old("volcone", 1, ["boule"]), /^Calcule le volume d'une boule de rayon .*? cm/, "Rayon en cm. Calcule le volume de cette boule"), pyrBase, bouleFormule]);
  add("volcone", 2, [old("volcone", 1, ["pyr"]), old("volcone", 1, ["revolution"]), old("volcone", 1, ["sphere-boule"]), old("volcone", 1, ["revol-diametre"]), pyrApo(false), old("volcone", 2, ["cornet", "erreur"]), old("volcone", 2, ["demiboule"]), bouleDiam, old("volcone", 2, ["section-forme", "section-rayon", "generatrice"]), agrandAire, old("volcone", 2, ["pyrrect", "pyrcube"]), old("volcone", 3, ["conr", "cyl"], "k")]); /* 12.12 (audit de difficulté 11e) : rayon × k → volume × k² (une règle) au N2 */
  add("volcone", 3, [billesFonte, domePeinture, sphereAireVol(true), sphereAireVol(false) /* 12.12 (règle exécutable, tri des cas douteux) */ /* inverse + volume, comme sphere-aire-vol2 */, old("volcone", 3, ["conegen", "rayon-depuis-g"]), coneApprox, /* 06.12 (lecteur ch. 3, n° 5) : ×k direct (arête × 2 → volume × 8) retiré du niveau 3, calcul de 9e ; reste ×k³ inverse (agrandInv) ; 12.12 : rayon × k au N2 */ agrandInv, pyrApo(true), old("volcone", 3, ["coupe-axiale", "section-distance"])]);
  /* 11.12 « N1 mâché » : N1 = une face (texte ou figure cotée), aire latérale, aire totale à partir de l'aire latérale ; toile d'une tente
     ou d'un toit (contexte), aire totale complète et apothème par Pythagore → N2. */
  const faceFig = () => { const c = pk([4, 6, 8, 10, 12]), a = R.int(5, 12);
    return Qv("Cette face d'une pyramide est un triangle (longueurs en cm). Calcule son aire (en cm²).", (c * a) / 2, M("\\frac{" + c + " \\cdot " + a + "}{2} = " + D((c * a) / 2)) + " cm².",
      { ctx: "face-fig", fig: fg("triangleFig", c + " cm", a + " cm"), guide: [GS("Base · hauteur, divisé par 2 ?", (c * a) / 2, M(D((c * a) / 2)) + " cm².")], traps: [TR(c * a, "Aire d'un triangle : on divise par 2."), TR(c + a, "On multiplie la base par la hauteur.")] }); };
  const totLat = () => { const c = R.int(3, 8), a = R.int(4, 12), Al = 2 * c * a, At = c * c + Al;
    return Qv("Une pyramide à base carrée de " + U(c, "cm") + " de côté a une aire latérale de " + U(Al, "cm²") + ". Calcule son aire totale (en cm²).", At, M("A_{\\text{tot}} = A_{\\text{base}} + A_{\\text{lat}} = " + c + "^2 + " + Al + " = " + c * c + " + " + Al + " = " + At) + " cm².",
      { ctx: "tot-lat", guide: [GS("Aire de la base (" + M(c + "^2") + ") ?", c * c, M(c * c) + " cm²."), GS("Aire totale ?", At, M(At) + " cm².")], traps: [TR(Al + 4 * c, "La base est un carré : son aire est " + M(c + "^2") + ", pas son périmètre."), TR(Al, "L'aire totale comprend aussi la base.")] }); };
  add("airepyr", 1, [faceTri, faceFig, old("airepyr", 1, ["lat"]), totLat, patronPyrFaces]); /* 11.12 : patrons au niveau 2 ; aire totale et apothème gardés au niveau 1 (3 techniques par niveau, tests/ref_co) */
  add("airepyr", 2, [patronPyrArete, old("airepyr", 1, ["toit", "tente"]), old("airepyr", 1, ["tot"]), patronPyr(false), old("airepyr", 2, ["lath"]), patronPyr(true), old("airepyr", 2, ["apo"])]);
  add("airepyr", 3, [patronHauteur, aireVol(true), aireVol(false), old("airepyr", 3, ["louvre"]), old("airepyr", 3, ["ardoises"]), old("airepyr", 3, ["boite"]), old("airepyr", 2, ["arete"]) /* 06.12 (lecteur ch. 3, n° 5) : lath retirée (c = 6, h = 4 : la leçon) */]);
  const paveCube = () => { const L = pk([5, 6, 8, 10]), l = pk([3, 4, 5]), h = pk([2, 3, 4]), c = pk([2, 3]), v = L * l * h + c ** 3;
    return Qv("Sur ce pavé, on a posé un cube. Volume du solide (en cm³) ?", v, /* 16.12 : données sur la figure seulement */
      M(L + " \\cdot " + l + " \\cdot " + h + " + " + c + "^3 = " + L * l * h + " + " + c ** 3 + " = " + v) + " cm³ : on additionne les volumes.",
      { ctx: "pave-cube", fig: FIG.solComp("pavecube", { L, l, h, c }), guide: [GS("Volume du pavé ?", L * l * h, M(L * l * h) + " cm³.")], traps: [TR(L * l * h + 3 * c, M(c + "^3 = " + c + " \\cdot " + c + " \\cdot " + c) + ", pas " + M("3 \\cdot " + c) + "."), TR(L * l * h, "N'oublie pas le cube posé dessus.")] }); };
  /* 12.12 (enseignant, planche commentaires_12-12) : « cône sur cylindre » = NIVEAU 2 (il faut savoir que le cône vaut le tiers) ;
     N1 garde 4 formes directes, toutes avec figure cotée : deux cubes, pavé moins un cube, pavé plus un cube, deux marches. */
  const marches = () => { const a = pk([4, 5, 6]), b = pk([3, 4, 5]), l = pk([2, 3, 4]), h1 = pk([4, 5, 6]), h2 = pk([2, 3]), v = a * l * h1 + b * l * h2;
    return Qv("Ce bloc en béton est formé de deux pavés côte à côte, de même profondeur (longueurs en cm). Quel est son volume (en cm³) ?", v,
      M(a + " \\cdot " + l + " \\cdot " + h1 + " + " + b + " \\cdot " + l + " \\cdot " + h2 + " = " + a * l * h1 + " + " + b * l * h2 + " = " + v) + " cm³ : on additionne les volumes des deux pavés.",
      { ctx: "marches", fig: FIG.solComp("marches", { a, b, l, h1, h2 }), guide: [GS("Volume du grand pavé (" + M(a + " \\cdot " + l + " \\cdot " + h1) + ") ?", a * l * h1, M(a * l * h1) + " cm³."), GS("Volume du petit pavé ?", b * l * h2, M(b * l * h2) + " cm³."), GS("Volume du bloc ?", v, M(v) + " cm³.")],
        traps: [TR((a + b) * l * h1, "Les deux pavés n'ont pas la même hauteur : calcule chaque volume."), TR(a * l * h1, "N'oublie pas le petit pavé."), TR(2 * (a * l + a * h1 + l * h1) + 2 * (b * l + b * h2 + l * h2), "C'est une aire ; on demande le volume.")] }); };
  add("volcomp", 1, [deuxCubes, paveCoin, marches, paveCube]); /* 11.12 : grille de difficulté (niveau 1 de tête) ; « N1 mâché » : pourcentage au centième (cornet) au niveau 2 seulement */
  add("volcomp", 2, [coneTiers, old("volcomp", 1, ["cubepyr"]), old("volcomp", 1, ["maison"]), old("volcomp", 1, ["cylcone"]), old("volcomp", 2, ["silo", "gelule"]), old("volcomp", 2, ["cubetrou"]), cornetPct(false)]);
  add("volcomp", 3, [old("volcomp", 3, ["glace", "tente"]), old("volcomp", 3, ["decoupe"]), boiteBalles(true), cornetPct(true), vaseBille, boiteBalles(false)]);
  add("volmanq", 1, [baseDonnee, old("volmanq", 1, ["pave"]), old("volmanq", 1, ["cyl"]), isoler(false)]); /* 11.12 « N1 mâché » : pyramide (3V ÷ côté²) au niveau 2 */
  add("volmanq", 2, [old("volmanq", 1, ["prisme"]), isoler(false), isoler(true), old("volmanq", 2, ["cone"]), old("volmanq", 2, ["boule"]), old("volmanq", 3, ["boite"]), old("volmanq", 2, ["pyr"]), old("volmanq", 3, ["entonnoir"]) /* 15.12 (lecture n° 4) */]);
  /* 11.12 (grille, décision 2 : pas de QCM au N3) : même volume, cône ou cylindre — modéliser l'égalité des volumes, réponse construite */
  const coneCylEgal = () => { const r = pk([3, 4, 5, 6]), hc = pk([2, 2.5, 3, 4, 5]), sens = R.rand() < 0.5, hk = 3 * hc;
    const q = sens ? "Un cylindre de rayon " + U(r, "cm") + " et de hauteur " + U(hc, "cm") + " est rempli d'eau. On verse toute cette eau dans un cône (pointe en bas) de même rayon, qui se remplit exactement. Quelle est la hauteur du cône (en cm) ?"
      : "Un cône de rayon " + U(r, "cm") + " et de hauteur " + U(hk, "cm") + " est rempli de sable. On verse tout ce sable dans un cylindre de même rayon. À quelle hauteur le sable arrive-t-il (en cm) ?";
    const v = sens ? hk : hc;
    return Qv(q, v, "Mêmes volumes et même base : " + M("\\pi r^2 \\cdot h_{\\text{cyl}} = \\frac{1}{3}\\pi r^2 \\cdot h_{\\text{cône}}") + ", donc " + M("h_{\\text{cône}} = 3 \\cdot h_{\\text{cyl}}") + " : " + (sens ? M("3 \\cdot " + D(hc) + " = " + D(hk)) : M(D(hk) + " \\div 3 = " + D(hc))) + " cm.",
      { ctx: "cone-cyl-egal", guide: [GS("Volume du " + (sens ? "cylindre" : "cône") + " en fonction de " + M("\\pi") + " : combien de fois " + M("\\pi") + " ?", sens ? r * r * hc : r * r * hk / 3, M(sens ? D(r) + "^2 \\cdot " + D(hc) : "\\frac{1}{3} \\cdot " + D(r) + "^2 \\cdot " + D(hk) + " = " + D(r * r * hk / 3)) + "."),
        GS("Hauteur cherchée (cm) ?", v, M(sens ? "h = 3 \\cdot " + D(hc) + " = " + D(hk) : "h = " + D(hk) + " \\div 3 = " + D(hc)) + " cm.")],
        traps: [TR(sens ? hc : hk, "Le cône a le tiers du volume d'un cylindre de même base et même hauteur : les hauteurs ne sont pas égales."), TR(sens ? hc / 3 : hk * 3, "Dans quel sens ? Le cône doit être 3 fois plus haut que le cylindre pour contenir autant.")] }); };
  /* 15.12 (lecture critique ch. 3, n° 4) : l'entonnoir (÷ 2, × 3, ÷ r²) au N2 ; au N3, contenance en cL et diamètre imposé */
  const verreCone = () => { const d = pk([6, 7, 8, 9, 10]), C = pk([10, 12, 15, 18, 20, 25]), r = d / 2, V = 10 * C, h = 3 * V / (Math.PI * r * r); if (h < 5 || h > 15) return null;
    return Qv("Un verre en forme de cône a un diamètre de " + U(d, "cm") + ". Quelle doit être sa profondeur (hauteur, en cm, au dixième) pour qu'il contienne " + U(C, "cL") + " ?", h,
      M(C + "\\ \\text{cL} = " + V) + " cm³, rayon " + M(D(r)) + " : " + M("h = \\frac{3 \\cdot " + V + "}{\\pi \\cdot " + D(r) + "^2} \\approx " + A1(h)) + " cm.",
      { ctx: "verre-cone", round: 0.1, guide: [GS("Plan : convertir, le rayon, puis isoler " + M("h") + ". Volume en cm³ ?", V, M(V) + " cm³ (1 cL = 10 cm³)."), GS("Hauteur (au dixième) ?", h, M("\\approx " + A1(h)) + " cm.", 0.1)],
        traps: [TR(h / 3, "N'oublie pas le facteur 3 du cône."), TR(h / 4, "On a donné le diamètre : le rayon en est la moitié."), TR(h / 10, "1 cL = 10 cm³.")] }); };
  add("volmanq", 3, [coneCylEgal, cuveEau, /* 06.12 (lecteur ch. 3, n° 5) : piscine retirée (même calcul que le pavé du niveau 1) */ verreCone, globe]); /* 11.12 : isoler-r (QCM) au niveau 2 */
  /* 06.12 (lecteur critique ch. 3, n° 5, option b de l'enseignant) : vraie forme de milieu au niveau 3, en deux étapes :
         centre d'une face (moyennes, souvent des demis), puis l'AUTRE EXTRÉMITÉ d'un segment dont on connaît le milieu.
         L'extrémité donnée P est un point d'une arête issue de O (à t de O, comme point-arete du niveau 1) : Q, hors du pavé,
         a trois coordonnées non nulles (ni sommet, ni axe). */
  const extremite3d = () => { if (typeof REP3D === "undefined" || typeof TRX === "undefined") return null; const { fig, dims, T3 } = REP3D, { QP, GP, TP } = TRX, r6 = (v) => Math.round(v * 1e6) / 1e6; const [a, b, c] = dims();
    /* 11.12 (grille : N3 sans figure) : le pavé est décrit par ses sommets O et F, la face par son plan, P par son axe */
    const F3 = pk([["du dessus", "z = " + c, [a / 2, b / 2, c], "x", 0, a], ["avant", "x = " + a, [a, b / 2, c / 2], "y", 1, b], ["de droite", "y = " + b, [a / 2, b, c / 2], "z", 2, c]]);
    const [fn, fl, K, ar, ax, L] = F3, t = R.int(1, L - 1), pv = [0, 0, 0]; pv[ax] = t;
    const q = K.map((k, i) => r6(2 * k - pv[i]));
    const tr = [[K, "Ça, c'est le centre K, le milieu de [PQ] ; Q est de l'autre côté de K, aussi loin que P."], [K.map((k, i) => r6(k + pv[i])), "Q n'est pas la somme : K est la moyenne de P et de Q, donc \\(x_Q = 2 · x_K − x_P\\)."], [K.map((k) => r6(2 * k)), "Tu as doublé K, mais il faut encore enlever les coordonnées de P : \\(x_Q = 2 · x_K − x_P\\)."], [K.map((k, i) => r6((k + pv[i]) / 2)), "Ça, c'est le milieu de [PK] ; on cherche le point Q dont K est le milieu."]]
      .filter(([v]) => v.some((x, i) => x !== q[i]));
    return QP("Dans un repère de l'espace, un pavé droit a pour sommets " + M("O" + T3([0, 0, 0])) + " et, à l'opposé, " + M("F" + T3([a, b, c])) + " ; ses arêtes sont parallèles aux axes. " + M("K") + " est le centre de la face " + fn + " du pavé (dans le plan " + M(fl) + ") et " + M("P") + " est le point de l'axe des " + M(ar) + " situé à " + M(t) + " unité" + (t > 1 ? "s" : "") + " de " + M("O") + ", sur une arête du pavé. Le point " + M("Q") + " est tel que " + M("K") + " soit le milieu de " + M("[PQ]") + ". Donne les coordonnées de " + M("Q") + " (« x ; y ; z »).", q,
      "Centre de la face : " + M("K" + T3(K)) + " (moyenne des coordonnées de deux sommets opposés de la face) ; " + M("P" + T3(pv)) + ". " + M("K") + " est la moyenne de " + M("P") + " et de " + M("Q") + ", donc chaque coordonnée de " + M("Q") + " vaut " + M("2 \\cdot K - P") + " : " + M("Q" + T3(q)) + " (hors du pavé).",
      { ctx: "extremite",
        hint: "Q est de l'autre côté de K, à la même distance que P : pour chaque coordonnée, 2 fois celle de K moins celle de P.",
        guide: [GP("Coordonnées du centre " + M("K") + " de la face " + fn + " (plan " + M(fl) + ") ?", K, M(T3(K)) + "."), GP("Coordonnées de " + M("P") + " ?", pv, M(T3(pv)) + "."), GP(M("Q = 2 \\cdot K - P") + ", coordonnée par coordonnée ?", q, M(T3(q)) + ".")],
        traps: tr.map(([v, m]) => TP(v, m)) }); };
  const distCentre = () => { const [a, b, c, d] = pk([[2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [2, 10, 11, 15], [4, 8, 8, 12], [3, 4, 12, 13]]), sh = R.rand() < 0.5 ? [a, b, c] : [c, a, b];
    const [x, y, z] = sh, T = (v) => "(" + v.map(D).join(" \\,;\\, ") + ")";
    return Qv("Dans un repère de l'espace, un pavé droit a pour sommets " + M("O(0 \\,;\\, 0 \\,;\\, 0)") + " et, à l'opposé, " + M("F" + T(sh)) + " ; ses arêtes sont parallèles aux axes. À quelle distance de " + M("O") + " se trouve le centre " + M("M") + " du pavé ?", d / 2,
      "Le centre est le milieu de " + M("[OF]") + " : " + M("M" + T(sh.map((v) => v / 2))) + ". " + M("OM = \\sqrt{" + sh.map((v) => (Number.isInteger(v / 2) ? D(v / 2) : "(" + D(v / 2) + ")") + "^2").join(" + ") + "} = " + D(d / 2)) + " (la moitié de " + M("OF = \\sqrt{" + x * x + " + " + y * y + " + " + z * z + "} = " + d) + ").",
      { ctx: "dist-centre", guide: [GS("Le centre " + M("M") + " est le milieu de la grande diagonale " + M("[OF]") + ". Longueur " + M("OF") + " ?", d, M("\\sqrt{" + x + "^2 + " + y + "^2 + " + z + "^2} = \\sqrt{" + (d * d) + "} = " + d) + "."), GS("Distance " + M("OM") + " ?", d / 2, M(d + " \\div 2 = " + D(d / 2)) + ".")],
        traps: [TR(d, "C'est la diagonale entière " + M("OF") + " : le centre est au milieu."), TR(x / 2 + y / 2 + z / 2, "On n'additionne pas les coordonnées : distance = racine de la somme des carrés.")] }); };
  add("repere3d", 1, [old("repere3d", 1, ["sommet"]), old("repere3d", 1, ["point-arete"]), old("repere3d", 1, ["volume"]), old("repere3d", 2, ["milieu-arete"])]); /* 15.12 (lecture n° 3) : milieu d'une arête (N1) et centre d'une face (N2) échangés */ /* 11.12 (grille) : centre d'une face lu sur la figure, une règle (moyenne de deux sommets) */
  add("repere3d", 2, [old("repere3d", 2, ["centre"]), old("repere3d", 2, ["centre-face"]), old("repere3d", 3, ["pyramide-sommet"]), old("repere3d", 3, ["diag-face"]), old("repere3d", 3, ["diagonale"])]);
  /* 12.12 (/contenu, audit de difficulté 11e, géométrie analytique : N3 = problème inverse, trouver un point qui…) : diag-face
     (distance de deux points d'un même plan horizontal, formule directe) au N2 seulement ; cote manquante (problème inverse) neuve. */
  const coteInv = () => { const [a, b, c, d] = pk([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 5, 14, 15], [8, 9, 12, 17]]), [x, y] = R.rand() < 0.5 ? [a, b] : [b, a];
    return Qv("Dans un repère de l'espace, le point " + M("A(" + x + " \\,;\\, " + y + " \\,;\\, z)") + ", avec " + M("z > 0") + ", est à une distance " + M(d) + " de l'origine " + M("O") + ". Que vaut " + M("z") + " ?", c,
      M("OA^2 = " + x + "^2 + " + y + "^2 + z^2 = " + d + "^2") + ", donc " + M("z^2 = " + d * d + " - " + x * x + " - " + y * y + " = " + c * c) + " et " + M("z = " + c) + " (positif).",
      { ctx: "cote-inverse", guide: [GS("Plan : écris " + M("OA^2") + " avec les coordonnées. Que vaut " + M("z^2") + " ? (" + M("OA^2 = x^2 + y^2 + z^2") + ")", c * c, M(d + "^2 - " + x + "^2 - " + y + "^2 = " + c * c) + "."), GS(M("z") + " = ?", c, M("\\sqrt{" + c * c + "} = " + c) + ".")],
        traps: [TR(-c, "L'énoncé dit " + M("z > 0") + "."), TR(d - x - y, "On travaille avec les CARRÉS des longueurs : " + M("OA^2 = x^2 + y^2 + z^2") + "."), TR(c * c, "C'est " + M("z^2") + " : prends la racine carrée."), TR(Math.sqrt(d * d + x * x + y * y), "On retranche " + M(x + "^2") + " et " + M(y + "^2") + " de " + M(d + "^2") + ".")] }); };
  /* 15.12 (lecture critique ch. 3, n° 3) : OF à partir de F = la formule du Retiens (N2) ; au N3, la hauteur se tire d'abord du volume */
  const diagVol = () => { const [p, q, r, d] = pk([[2, 3, 6, 7], [2, 6, 9, 11], [4, 4, 7, 9], [3, 4, 12, 13], [2, 10, 11, 15], [4, 8, 8, 12], [8, 9, 12, 17]]), [a, b, c] = pk([[p, q, r], [q, r, p], [r, p, q]]), V = a * b * c;
    return Qv("Dans un repère de l'espace, un pavé droit a pour sommets " + M("O(0 \\,;\\, 0 \\,;\\, 0)") + " et, à l'opposé, " + M("F") + " ; ses arêtes sont parallèles aux axes. Sa base mesure " + U(a, "cm") + " sur " + U(b, "cm") + " et son volume vaut " + U(V, "cm³") + ". Calcule la distance " + M("OF") + ".", d,
      "Hauteur " + M(V + " : " + a * b + " = " + c) + ", puis " + M("OF = \\sqrt{" + a + "^2 + " + b + "^2 + " + c + "^2} = " + d) + ".",
      { ctx: "diag-volume", guide: [GS("Plan : la hauteur, puis " + M("OF") + ". Hauteur ?", c, M(V + " : " + a * b + " = " + c) + "."), GS(M("OF") + " ?", d, M("\\sqrt{" + a + "^2 + " + b + "^2 + " + c + "^2} = " + d) + ".")],
        traps: [TR(c, "C'est la hauteur."), TR(Math.hypot(a, b), "C'est la diagonale de la base."), TR(d * d, "C'est " + M("OF^2") + "."), TR(a + b + c, "On n'additionne pas les longueurs.")] }); };
  add("repere3d", 3, [extremite3d, diagVol, coteInv, distCentre]); /* 11.12 (grille) : N3 sans figure ; pyramide-sommet (deux pas) au niveau 2 seulement ; distance au centre nouvelle */ /* 06.12 (option b) : extremite (centre d'une face puis autre extrémité) remplace le centre du pavé (milieu de [OF]), qui reste au niveau 2 */
  /* 06.12 (lecteur critique ch. 3 de 11e, n° 1) : l'indice général de vol (formule du volume) égarait sur une aire totale, un patron
     ou une conversion : indices par forme (HINT_VAR, engine.js), ici pour ne pas alourdir le premier chargement des autres classes.
     08.12 (/entretien, chapitres à la demande) : JAMAIS ACTIF jusqu'ici : HINT_VAR est déclaré par engine.js, exécuté APRÈS ce
     fichier (« typeof HINT_VAR » valait toujours "undefined"). Chapitre chargé à la demande, il s'activait dans la seule version
     publiée (empreinte ≠ sources) : laissé inactif ici, à brancher par /contenu (HINT_VAR.vol réservé à la 11e, dans engine.js
     ou au chargement de l'app ; change l'empreinte suisse de vol en 11e, référence à régénérer). Branché le 08.12 (/contenu) : voir is11 plus bas. */
  const HINT_VOL11 = [
    [/^(airecyl|aireprisme)$/, "Aire totale = les deux bases + la surface latérale (déroulée : un rectangle de longueur le périmètre de la base, de largeur la longueur du prisme ou la hauteur du cylindre)."], /* 15.12 (lecture n° 10) */
    [/^patron-cyl(-inv)?$/, "La longueur du rectangle qui fait le tour du disque est son périmètre, 2πr."],
    [/^conv-cap2?$/, "1 m³ = 1'000 dm³ = 1'000 L ; 1 dm³ = 1 L ; 1 cm³ = 1 mL."]];
  /* 08.12 (/contenu) : branchés par HINT_VAR_X (lu par hintVar à l'appel, engine.js), 11e CO seulement (profil du tirage) */
  const is11 = (p) => !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11);
  (globalThis.HINT_VAR_X = globalThis.HINT_VAR_X || {}).vol = HINT_VOL11.map(([r, h]) => [r, h, is11]);
  const T11 = {
    vol: [["Convertir volumes et contenances (1 dm³ = 1 L)", ["conv-cap", "conv-cap2", "conv-bouteilles"]], ["Volume d'un prisme droit (base rectangle, triangle, trapèze)", ["prisme-base", "aquarium", "bac", "trapeze", "prisme-tri"]], ["Volume d'un cylindre (le rayon, pas le diamètre ; exact puis approché)", ["cyl-fig", "canette", "verre", "conserve", "cyl-diam", "cyl-dec", "tuyau"]], ["Développement, perspective et aire totale (prisme, cylindre)", ["persp-cyl", "patron-cyl-mc", "patron-cyl", "patron-cyl-inv", "aireprisme", "aireprisme-inv", "airecyl", "persp-segments", "persp-diametre", "persp-echelle", "persp-vf", "persp-reel", "persp-reservoir", "persp-compare", "persp-aire", "patron-feuille"]]],
    volcone: [["Reconnaître et décrire le cône et la sphère (révolution, sections)", ["sphere-boule", "revolution", "revol-diametre", "section-forme", "section-rayon", "section-distance", "coupe-axiale"]], ["Volume d'une pyramide (hauteur avec Pythagore)", ["pyr-base", "pyr", "pyrrect", "pyrcube", "pyr-apotheme"]], ["Volume d'un cône (rayon, génératrice)", ["cone", "cornet", "erreur", "conegen", "generatrice", "rayon-depuis-g", "cone-approx"]], ["Boule et sphère : volume, aire, de l'aire au volume", ["boule", "demiboule", "sphere", "boule-diam", "sphere-aire-vol", "sphere-aire-vol2", "boule-formule", "billes-fonte", "dome-peinture"]], ["Agrandissement et réduction (×k, ×k², ×k³)", ["conr-k", "cyl-k", "agrand-aire", "agrand-inverse"]] /* 06.12 : ×k direct de boule, cube, pyramide retiré du niveau 3 */],
    airepyr: [["Aire latérale (apothème donné)", ["face", "face-fig", "lat", "toit", "tente"]], ["Aire totale et patron (base + quatre triangles)", ["tot-lat", "tot", "patron-apo", "patron-aire", "patron-pyr-faces", "patron-arete", "patron-hauteur"]], ["Apothème avec Pythagore (hauteur ou arête)", ["apo", "lath", "arete"]], ["De l'aire totale à l'apothème, à la hauteur, au volume", ["aire-apotheme", "aire-volume"]], ["Problèmes (toile, ardoises, Louvre, coût)", ["louvre", "ardoises", "boite"]]],
    volcomp: [["Additionner des volumes (solide surmonté, assemblé)", ["pave-cube", "deux-cubes", "marches", "cone-tiers", "cubepyr", "maison", "cylcone", "silo", "gelule", "glace", "tente"]], ["Soustraire des volumes (trou, découpe, place libre)", ["pave-coin", "cubetrou", "decoupe", "boite-balles"]], ["Comparer : débordement, pourcentage d'un volume", ["vase-bille", "cornet-pct", "balles-pct"]]],
    volmanq: [["Hauteur d'un prisme ou d'un cylindre (volume ÷ aire de la base)", ["base-donnee", "pave", "cyl", "prisme", "boite", "cuve-eau"]], ["Rayon ou hauteur d'une pyramide, d'un cône, d'une boule", ["pyr", "cone", "boule", "entonnoir", "verre-cone", "globe", "cone-cyl-egal"]], ["Isoler une variable dans une formule de volume", ["isoler", "isoler-r"]]],
    repere3d: [["Lire les coordonnées d'un point (sommet, point d'une arête)", ["sommet", "point-arete", "pyramide-sommet"]], ["Milieu d'une arête, centre d'une face, centre du pavé, autre extrémité", ["milieu-arete", "centre-face", "centre", "extremite"]], ["Longueurs, diagonales et volume à partir des coordonnées", ["volume", "diagonale", "diag-face", "diag-volume", "dist-centre", "cote-inverse"]]] };
  const C11L = {
    vol: ["Conversions, prisme, cylindre, perspective", "Contenances, cylindre par le diamètre, patron, aire totale", "Cylindre au centième, aires totales, bouteilles"],
    volcone: ["Cône, aire de la sphère, solides de révolution", "Pyramide (aussi par l'apothème), boule (aussi par le diamètre), agrandissement", "De l'aire au volume, cône au centième, ×k³"],
    airepyr: ["Aire d'une face, aire latérale, aire totale, apothème", "Aire latérale et totale, patron, apothème par Pythagore", "De l'aire totale au volume, problèmes"],
    volcomp: ["Deux volumes simples à additionner ou soustraire, part d'un volume en %", "Solides composés, cube percé, silo, gélule, cornet", "Glace, découpe, vase et bille, place libre, pourcentages d'un volume"],
    volmanq: ["Hauteur d'un pavé, d'un cylindre, d'une pyramide (aire de la base donnée) ; isoler h", "Hauteur d'un prisme ; isoler h ; rayon d'un cône, d'une boule ; entonnoir", "Cuve, verre conique, globe, cône et cylindre"],
    repere3d: ["Coordonnées d'un sommet, d'un point, milieu d'une arête, volume", "Centres, sommet d'une pyramide, distances", "Distances dans l'espace, autre extrémité d'un segment"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
})();
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("vol", {
  "persp-cyl": "En perspective, un cercle vu de biais paraît aplati : pense à la forme qu'il prend.",
  "cyl-fig": "Volume d'un cylindre = aire du disque de base fois hauteur : lis le rayon et la hauteur sur la figure.",
  "persp-diametre": "Sur le dessin, le grand axe de l'ellipse garde la vraie largeur de la base : laquelle ?",
  "persp-segments": "Un cylindre debout a deux bases ; demande-toi comment chacune se dessine.",
  "patron-cyl-mc": "Déroule la surface latérale du cylindre : quelle figure obtiens-tu ? Et combien de bases faut-il ajouter ?",
  "prisme-base": "L'aire de la base est déjà donnée : volume d'un prisme droit = aire de la base fois hauteur.",
  "trapeze": "La base est un trapèze : calcule d'abord son aire, puis multiplie par la profondeur du prisme.",
  "persp-reel": "Repère quelle mesure du dessin correspond à la hauteur, puis utilise l'échelle pour revenir à la vraie grandeur.",
  "cyl-diam": "On donne le diamètre : la formule du volume utilise le rayon.",
  "verre": "Calcule le volume en cm³, puis convertis : 1 L = 1 dm³ = 1000 cm³.",
  "persp-echelle": "Le grand axe représente le diamètre réel : divise la vraie mesure selon l'échelle.",
  "aquarium": "Calcule le volume du pavé en cm³, puis convertis en litres (1 L = 1000 cm³).",
  "persp-vf": "Le grand axe de l'ellipse n'est pas déformé par la perspective : que représente-t-il ?",
  "canette": "Calcule le volume en cm³, puis convertis : 1 L = 1 dm³ = 1000 cm³.",
  "conserve": "Calcule le volume en cm³, puis convertis : 1 L = 1 dm³ = 1000 cm³.",
  "persp-aire": "Retrouve d'abord le rapport entre le dessin et la réalité grâce au diamètre, puis la vraie hauteur ; l'affiche couvre la surface latérale.",
  "persp-compare": "Même échelle : compare les vrais rayons et hauteurs à partir des mesures du dessin, puis les volumes.",
  "tuyau": "Volume de matière = volume du grand cylindre moins volume du cylindre creux.",
  "cyl-dec": "On donne le diamètre : prends-en la moitié pour le rayon, puis aire de base fois hauteur.",
  "patron-feuille": "Le côté qui fait le tour devient le périmètre du disque de base : il permet de trouver le rayon.",
  "conv-bouteilles": "Mets le volume de la citerne et celui d'une bouteille dans la même unité, puis cherche combien de fois l'un entre dans l'autre.",
  "persp-reservoir": "Retrouve les vraies dimensions avec l'échelle, calcule le volume, puis convertis en litres.",
  "aireprisme-inv": "Aire totale = deux bases + trois rectangles : retire d'abord les bases.",
}, { seul: 11 });
indicesForme("volcone", {
  "boule-formule": "Une aire s'exprime avec un carré, un volume avec un cube : élimine d'abord les formules de volume.",
  "pyr-base": "Volume d'une pyramide = aire de la base fois hauteur, divisé par 3.",
  "billes-fonte": "Calcule le volume de matière du lingot et celui d'une bille ; combien de billes complètes peut-on faire ?",
  "dome-peinture": "La surface peinte est la moitié de l'aire d'une sphère ; déduis-en les litres, puis les pots (arrondis au-dessus).",
}, { seul: 11 });
indicesForme("airepyr", {
  "tot-lat": "Aire totale = aire latérale plus aire de la base.",
  "lat": "L'aire latérale est formée de quatre triangles : base = côté du carré, hauteur = apothème.",
  "patron-pyr-faces": "Le patron contient la base et une face triangulaire par côté de la base.",
  "face-fig": "Aire d'un triangle = base fois hauteur, divisé par 2 : lis la base et la hauteur sur la figure.",
  "face": "Une face est un triangle : sa base est le côté du carré et sa hauteur l'apothème.",
  "patron-arete": "Dans une face, l'apothème coupe la base en son milieu : triangle rectangle avec le demi-côté ; l'arête est l'hypoténuse.",
  "lath": "L'apothème n'est pas donné : il est l'hypoténuse d'un triangle rectangle formé par la hauteur et le demi-côté.",
  "tot": "Aire totale = quatre faces triangulaires plus la base carrée.",
  "patron-apo": "Dans une face, l'apothème coupe la base en son milieu : triangle rectangle avec le demi-côté et l'arête.",
  "toit": "La toile recouvre quatre faces triangulaires (base = côté, hauteur = apothème), pas la base.",
  "tente": "La toile recouvre quatre faces triangulaires (base = côté, hauteur = apothème), pas le sol.",
  "patron-aire": "Calcule d'abord l'apothème d'une face (triangle rectangle avec le demi-côté et l'arête), puis l'aire du patron.",
  "apo": "L'apothème est l'hypoténuse d'un triangle rectangle formé par la hauteur et le demi-côté de la base.",
  "arete": "Calcule d'abord l'apothème : dans une face, triangle rectangle avec l'arête et le demi-côté.",
  "patron-hauteur": "La hauteur de la pyramide, le demi-côté de la base et l'apothème forment un triangle rectangle.",
  "aire-volume": "De l'aire totale, déduis l'aire d'une face, puis l'apothème SM ; la hauteur SO vient du triangle rectangle SOM.",
  "aire-apotheme": "Enlève l'aire de la base de l'aire totale : il reste quatre faces triangulaires de base AB.",
  "louvre": "Calcule d'abord l'apothème avec la hauteur et le demi-côté (triangle rectangle), puis l'aire des quatre faces.",
  "ardoises": "Calcule d'abord l'apothème (triangle rectangle avec la hauteur et le demi-côté), puis l'aire des quatre pans.",
  "boite": "Aire totale = quatre faces plus la base ; convertis en m² avant de multiplier par le prix.",
}, { seul: 11 });

// @chapitre - — 17.12 nuit (/contenu figures 11e) : outils communs des figures de 11e ci-dessous (premier écran de la 11e)
/* 17.12 nuit (/contenu figures 11e, MUST 8) : figures UTILES aux N1–N2 de géométrie et de mesures de 11e qui n'en avaient pas
   (volcone, airepyr, volmanq, thales, simil) et Pythagore de 10e servi en 11e (pyth N2 : échelle, rampe, toboggan…, mêmes figures
   qu'en 10e). Cotes = nombres de l'énoncé avec leur unité, l'inconnue en « ? », jamais la réponse ; la valeur cherchée sert
   seulement aux proportions. N3 sans figure (grille) ; pythrec N1–N2 sans figure (décision du 30.11, tests/questions.html
   figs_travail_eleve). Profil de 11e CO seulement (morceau 11o) ; chaque chapitre différé habille ses propres notions (build.py). */
var FIG11 = (function () {
  if (typeof VARX === "undefined" || typeof FIG === "undefined" || typeof GF === "undefined" || typeof GEO === "undefined") return null;
  const p11 = () => { const p = (typeof Engine !== "undefined" && Engine.curProf) || (typeof state !== "undefined" && state && state.profile); return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const nu = (q) => [...String(q.q).replace(/\\text\{'\}/g, "").replace(/\{,\}/g, ",").replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\^\{?\d\}?|²|³/g, "").replace(/\\[ ,;]|\\\(|\\\)|<[^>]+>/g, " ").matchAll(/(\d+(?:,\d+)?)\s*(mm|cm|dm|km|m)?(?![\w])/g)].map((m) => ({ v: +m[1].replace(",", "."), s: m[1] + (m[2] ? " " + m[2] : "") }));
  const S = (x) => x.s, V = (x) => String(x.v).replace(".", ","), RT = (a, b, la, lb, lc) => GF.rightTri(a, b, { la, lb, lc, names: false });
  /* légende sous la figure (données d'aire ou de volume, qu'aucun trait ne porte) */
  const cap = (svg, t) => { const m = /viewBox="0 0 (\d+) (\d+)"/.exec(svg); if (!m) return svg; const W = +m[1], H = +m[2];
    return svg.replace(m[0], 'viewBox="0 0 ' + W + " " + (H + 22) + '"').replace(/<\/svg>$/, '<text x="' + W / 2 + '" y="' + (H + 15) + '" class="f-txt" text-anchor="middle" font-size="13">' + t + "</text></svg>"); };
  /* rectangle et UNE diagonale (écran) : étiquette de la diagonale détourée */
  const rd = (w, h, lw, lh, ld, lab) => GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"]).seg("A", "C", { cls: "f-accent", dash: true }).side("A", "B", lw).side("B", "C", lh)
    .raw((T) => T.txt(T.X([0.5 * w, 0.22 * h]), T.Y([0.5 * w, 0.22 * h]), ld, "start")).svg(lab, 300, 190, "f-halo");
  /* patron d'une pyramide régulière à base carrée (côté c, apothème a) : lc côté ; sur la face de droite, la apothème (pointillé), ls arête */
  const patron = (c, a, lc, la, ls) => { const h = c / 2, g = GEO().pt("P", -h, -h, false).pt("Q", h, -h, false).pt("R", h, h, false).pt("U", -h, h, false).pt("S", h + a, 0, false).pt("M", h, 0, false);
    g.poly(["P", "Q", "R", "U"], "f-fill2").poly(["Q", "R", "S"]).poly(["P", "Q", [0, -h - a]]).poly(["R", "U", [0, h + a]]).poly(["U", "P", [-h - a, 0]]).side("U", "P", lc, { inside: true });
    if (la) g.seg("M", "S", { cls: "f-accent", dash: true }).raw((T) => T.txt(T.X([h + a / 2, 0]), T.Y([h + a / 2, 0]) - 5, la));
    if (ls) g.side("R", "S", ls); return g.svg("patron d'une pyramide à base carrée", 300, 230, "f-halo"); };
  /* deux triangles semblables : côtés correspondants l1, l2 (rapport k), aires a1, a2 */
  const sem = (k, l1, l2, a1, a2) => { const z = Math.max(0.4, Math.min(3, k)), o = 4 + 1.2 * Math.max(1, z), T0 = [[0, 0], [4, 0], [1.4, 2.6]], g = GEO();
    T0.forEach((p, i) => g.pt("A" + i, p[0], p[1], false).pt("B" + i, o + z * p[0], z * p[1], false));
    return g.poly(["A0", "A1", "A2"]).poly(["B0", "B1", "B2"]).side("A0", "A1", l1).side("B0", "B1", l2).text("A2", a1, 0, -9).text("B2", a2, 0, -9).svg("deux triangles semblables"); };
  /* homothétie de rapport k (centre : le point, sans nom) : segment [AB] et son image (le cercle et le carré n'y gagnent rien) */
  const hom = (k, l) => { const A = [1.4, 1], B = [1.6, -0.6], g = GEO().pt("O", 0, 0, false).pt("A", A[0], A[1]).pt("B", B[0], B[1]).pt("A'", k * A[0], k * A[1]).pt("B'", k * B[0], k * B[1]);
    ["A", "B", "A'", "B'"].forEach((X) => g.seg("O", X, { dash: true })); return g.dot("O").seg("A", "B", { w: 2 }).seg("A'", "B'", { w: 2 }).side("A", "B", l).side("A'", "B'", "?").svg("segment et son image par une homothétie"); };
  const rapport = (q) => { const m = /rapport \\\((-?)(?:\\frac\{(\d+)\}\{(\d+)\}|([\d{},]+))\\\)/.exec(String(q.q)); if (!m) return null; const v = m[2] ? m[2] / m[3] : +m[4].replace("{,}", "."); return m[1] ? -v : v; };
  /* habille les formes des niveaux 1–2 de la notion id : F = { ctx: (q, nombres, valeur) → svg } */
  const habille = (id, F) => { for (const lv of [1, 2]) { const a = VARX[id] && VARX[id][lv]; if (a) a.forEach((f, i) => { const w = () => { const q = f(); const g = q && !q.fig && p11() && F[q.ctx]; if (g) { try { const s = g(q, nu(q), q.spec && q.spec.value); if (s) q.fig = s; } catch (e) { /* figure facultative */ } } return q; }; a[i] = Object.assign(w, f); }); } };
  return { S, V, RT, cap, rd, patron, sem, hom, rapport, habille };
})();
if (FIG11) FIG11.habille("thales", { "semblables-aire": (q, n) => FIG11.sem(n[1].v / n[0].v, n[0].s, n[1].s, "aire : " + n[2].s + "²", "aire : ?") });
/* 18.12 (/contenu figures 11e suite) : personne et édifice dont les ombres finissent au même point ; ombre de la personne élargie
   au besoin (affinité : le rayon reste droit), « (pas à l'échelle) » alors. */
if (FIG11) FIG11.habille("thales", { "homme-ombre": (q, n) => { const [h, s, D] = n.map((x) => x.v), s2 = Math.max(s, 0.22 * D), H = (D * h) / s, p = D - s2, hp = (H * s2) / D, e = 0.12 * D, y = -0.17 * D, g = GEO();
  g.poly([[-e, 0], [0, 0], [0, H], [-e, H]], "f-shape2").seg([-2 * e, 0], [D + e / 2, 0]).seg([0, H], [D, 0], { dash: true }).seg([p, 0], [p, hp], { w: 3 }).side([-e, 0], [-e, H], "?").seg([0, y], [D, y], { w: 0.8 }).seg([0, y * 0.6], [0, y * 1.4]).seg([D, y * 0.6], [D, y * 1.4]);
  g.raw((T) => T.txt(T.X([p, hp / 2]) - 6, T.Y([p, hp / 2]) + 4, n[0].s, "end") + T.txt(T.X([(p + D) / 2, 0]), T.Y([0, 0]) + 15, n[1].s) + T.txt(T.X([D / 2, y]), T.Y([0, y]) + 16, n[2].s)
    + (s2 > s ? '<text x="' + T.X([D, H]) + '" y="' + T.Y([D, H]) + '" class="f-txt" text-anchor="end" font-size="10">(pas à l\'échelle)</text>' : "")).add([D, H]);
  return g.svg("édifice, personne et leurs ombres", 300, 190, "f-halo"); } });
// @chapitre airepyr repere3d vol volcomp volcone volmanq — 17.12 nuit (/contenu figures 11e) : figures de la 3D de 11e
if (typeof FIG11 !== "undefined" && FIG11) (function () {
  const { S, V, cap, patron, habille } = FIG11;
  habille("volcone", { "pyr-base": (q, n) => cap(FIG.pyramid("", "h = " + V(n[1])), "aire de la base : " + S(n[0]) + "²"),
    pyrrect: (q, n) => FIG.pyramid(S(n[0]), "h = " + V(n[2])).replace(/<\/svg>$/, '<text x="231" y="139" class="f-txt" text-anchor="start" font-size="14">' + S(n[1]) + "</text></svg>"),
    erreur: (q, n) => FIG.cone("r = " + S(n[0]), "h = " + S(n[1])) });
  habille("airepyr", { face: (q, n) => FIG.pyramid(S(n[0]), "", { apo: S(n[1]) }), "tot-lat": (q, n) => cap(FIG.pyramid(S(n[0]), ""), "aire latérale : " + S(n[1]) + "²"),
    "patron-arete": (q, n) => patron(n[0].v, n[1].v, S(n[0]), S(n[1]), "?"), "patron-apo": (q, n) => patron(n[0].v, Math.sqrt(n[1].v ** 2 - n[0].v ** 2 / 4), S(n[0]), "?", S(n[1])),
    "patron-aire": (q, n) => patron(n[0].v, Math.sqrt(n[1].v ** 2 - n[0].v ** 2 / 4), S(n[0]), "", S(n[1])) });
  /* 18.12 (/contenu figures 11e suite) : prisme droit à base trapézoïdale (face avant, profondeur en perspective), patron d'un
     cylindre (rectangle et deux disques), boule coupée par un plan (FIG.ballCut), prisme dont l'aire de la base est donnée */
  const K = 0.35, pz = (N, d) => { const f = [K * d, K * d], g = GEO(), Fa = N.map((p) => [p[0] + f[0], p[1] + f[1]]);
    N.forEach((p, i) => { const q = N[(i + 1) % N.length]; if ((q[1] - p[1]) * f[0] - (q[0] - p[0]) * f[1] > 0) g.poly([p, q, Fa[(i + 1) % N.length], Fa[i]], "f-shape2"); });
    return g.poly(N, "f-shape"); };
  const nc = (svg) => svg.replace(/<line[^>]*stroke:var\(--margin\)[^>]*\/>/g, ""); /* FIG.prism sans la cote vide de la hauteur du triangle */
  habille("vol", { "prisme-base": (q, n) => cap(nc(FIG.prism("", "", "h = " + S(n[1]))), "aire de la base : " + S(n[0]) + "²"),
    trapeze: (q, n) => { const [B, b, h, L] = n.map((x) => x.v), k = (B - b) / 2, N = [[0, 0], [B, 0], [B - k, h], [k, h]], g = pz(N, L);
      return g.seg([k, h], [k, 0], { cls: "f-accent", dash: true }).right([k, 0], [B, 0], [k, h]).side([0, 0], [B, 0], S(n[0]))
        .raw((T) => T.txt(T.X([B / 2, h]), T.Y([0, h]) - 6, S(n[1])) + T.txt(T.X([k, h / 2]) + 5, T.Y([k, h / 2]) + 4, S(n[2]), "start")).side([B, 0], [B + K * L, K * L], S(n[3])).svg("prisme droit à base trapézoïdale", 300, 180, "f-halo"); },
    "patron-cyl-inv": (q, n) => { const [l, h] = [n[0].v, n[1].v], r = l / (2 * Math.PI), g = GEO().pt("A", 0, 0, false).pt("B", l, 0, false).pt("C", l, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"]);
      g.circle([l / 2, h + r], r).circle([l / 2, -r], r).pt("O", l / 2, h + r, false).dot("O").seg("O", [l / 2 + r, h + r], { cls: "f-accent" }).side("A", "B", S(n[0]), { inside: true }).side("B", "C", S(n[1]))
        .raw((T) => T.txt(T.X([l / 2 + r + 0.3, h + r]), T.Y([0, h + r]) + 5, "r = ?", "start")); return g.svg("patron d'un cylindre", 300, 230); } });
  habille("volcone", { "section-rayon": (q, n) => FIG.ballCut(n[0].v, n[1].v, { R: S(n[0]), d: S(n[1]), r: "?" }) });
  habille("volmanq", { "base-donnee": (q, n) => cap(/cylindr/.test(q.q) ? FIG.cylinder("", "h = ?") : nc(FIG.prism("", "", "h = ?")), "aire de la base : " + S(n[0]) + "² ; volume : " + S(n[1]) + "³") });
})();
// @chapitre pyth pythfig pythrec — 17.12 nuit (/contenu figures 11e) : Pythagore de 10e servi en 11e (mêmes figures qu'en 10e)
if (typeof FIG11 !== "undefined" && FIG11) (function () {
  const { S, RT, rd, habille } = FIG11;
  habille("pyth", { echelle: (q, n, v) => RT(v, n[1].v, "?", S(n[1]), S(n[0])), "echelle-fenetre": (q, n) => RT(n[0].v, n[1].v, S(n[0]), S(n[1]), "?"),
    toboggan: (q, n) => RT(n[0].v, n[1].v, S(n[0]), S(n[1]), "?"), rampe: (q, n) => RT(n[0].v, n[1].v, S(n[0]), S(n[1]), "?"),
    "rampe-sol": (q, n, v) => RT(n[1].v / 100, v / 100, S(n[1]), "?", S(n[0])), "ecran-h": (q, n, v) => rd(n[1].v, v, S(n[1]), "?", S(n[0]), "écran rectangulaire et sa diagonale"),
    /* 18.12 (/contenu figures 11e suite) : mât, cerf-volant (comme l'échelle), triangle rectangle isocèle, parc / terrain (rectangle
       et le chemin en diagonale, l'économie reste dans le texte), « trouve l'erreur » (l'hypoténuse cotée en face de l'angle droit) */
    mat: (q, n, v) => RT(v, n[1].v, "?", S(n[1]), S(n[0])), cerfvolant: (q, n, v) => RT(v, n[1].v, "?", S(n[1]), S(n[0])), isorect: (q, n) => RT(1, 1, "?", "?", S(n[0])),
    parc: (q, n) => rd(n[0].v, n[1].v, S(n[0]), S(n[1]), "", "parc rectangulaire et sa diagonale"), terrain: (q, n) => /coin opposé/.test(q.q) ? rd(n[0].v, n[1].v, S(n[0]), S(n[1]), "", "terrain rectangulaire et sa diagonale") : null,
    erreur: (q, n, v) => /hypoténuse mesure/.test(q.q) ? RT(n[1].v, v, S(n[1]), "b = ?", S(n[0])) : null });
  /* 18.12 : hexagone régulier découpé en six triangles équilatéraux ; un triangle teinté, sa hauteur « ? » (au milieu du côté) */
  habille("pythfig", { "hexagone-haut": (q, n) => { const V = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)]), O = [0, 0], M = [0, -Math.sqrt(3) / 2], g = GEO().poly(V, "f-shape").poly([O, V[4], V[5]], "f-fill2");
    V.forEach((p) => g.seg(O, p, { dash: true })); return g.seg(O, M, { cls: "f-accent", w: 2 }).right(M, V[5], O).dot(O).side(V[4], V[5], S(n[0])).raw((T) => T.txt(T.X([0.07, -0.42]), T.Y([0, -0.42]) + 4, "?", "start")).svg("hexagone régulier découpé en six triangles équilatéraux", 300, 190); } });
})();
// @chapitre simil — 17.12 nuit (/contenu figures 11e) : homothétie, longueur de l'image d'un segment
if (typeof FIG11 !== "undefined" && FIG11) FIG11.habille("simil", { "longueur-image": (q) => { const k = FIG11.rapport(q), m = /AB = ([\d{},]+)/.exec(String(q.q)); return k && m && /segment/.test(q.q) ? FIG11.hom(k, m[1].replace("{,}", ",") + " cm") : null; } });
