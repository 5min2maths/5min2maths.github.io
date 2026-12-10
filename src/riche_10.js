// Chantier 9e–10e (23.11) : sujets de préparation de qualité pour les chapitres de 10e du CO qui n'avaient que du
// drill (1. Relatifs et décimaux, 2. Aires et périmètres, 3. Écriture fractionnaire, 4. 3D, 10. Proportionnalité,
// 12. Figures planes, 13. Transformations ; 14. Diagrammes : banque commune RICH.diagr de riche_9.js).
// Même format et mêmes contrôles (chk, vals) que riche_9.js, dont il reprend les outils (RICHU). Modelé sur le MER 10e.
(function () {
  const { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, X, ul, who, tab, VF, hm, dur, fmt, svg, tx, ln, pg, grid } = RICHU;
  const sg = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const PI = Math.PI;

  // ===================== 10e · 1. Nombres relatifs et révision des décimaux =====================
  const EXR = [
    () => { const T0 = pk([6, 9, 12]), a1 = pk([1100, 1600, 2100]), [mt, S] = pk([["le Cervin", 4478], ["la Dent Blanche", 4357], ["le Grand Combin", 4314], ["la Pointe Dufour", 4634]]), t1 = r6(T0 - (0.6 * (a1 - 400)) / 100), tS = r6(T0 - (0.6 * (S - 400)) / 100), z = 400 + (T0 / 0.6) * 100;
      return X({ id: "rel", lv: 1, titre: "Il fait plus froid en altitude",
        q: "À Genève (altitude 400 m), il fait " + Q(T0, "°C") + ". En montagne, la température baisse d'environ " + Q(0.6, "°C") + " chaque fois qu'on monte de 100 m. Le téléphérique le plus proche a coûté " + pk([12, 25, 40]) + " millions de francs.",
        parts: [{ label: "Quelle température fait-il à " + N(a1) + " m d'altitude ?", pts: 2 }, { label: "Quelle température fait-il au sommet " + (mt.startsWith("le ") ? "du " + mt.slice(3) : "de " + mt) + " (" + N(S) + " m) ? Arrondis au dixième.", pts: 2 }, { label: "À quelle altitude fait-il 0 °C ?", pts: 1 }, { label: "Quel est l'écart de température entre Genève et le sommet ?", pts: 1 }],
        sol: ul(["On monte de " + N(a1 - 400) + " m : " + M(T0 + " - " + N((a1 - 400) / 100) + " \\cdot 0{,}6 = " + N(t1)) + " °C.", M(T0 + " - " + N((S - 400) / 100) + " \\cdot 0{,}6 \\approx " + A(tS, 1)) + " °C.", "Il faut perdre " + T0 + " °C : " + M(T0 + " : 0{,}6 = " + N(T0 / 0.6)) + " fois 100 m, donc " + M("400 + " + N(z - 400) + " = " + N(z)) + " m. Le prix du téléphérique ne sert à rien.", M(T0 + " - (" + A(tS, 1) + ") = " + A(T0 - tS, 1)) + " °C."]),
        chk: [[tS < 0 && t1 !== 0, "signes"], [Math.abs(T0 - (0.6 * (z - 400)) / 100) < 1e-9, "0 °C"]], vals: [t1, tS, z, T0 - tS] }); },
    () => { let P; do P = [0, 1, 2].map(() => { const j = R.int(3, 15), f = R.int(2, 20 - j - 1); return [j, f, 20 - j - f]; }); while (!P.some((p) => 3 * p[0] - 2 * p[1] - p[2] < -1) || new Set(P.map((p) => 3 * p[0] - 2 * p[1] - p[2])).size < 3 || P.some((p) => Math.abs(3 * p[0] - 2 * p[1] - p[2]) < 2));
      const sc = P.map((p) => 3 * p[0] - 2 * p[1] - p[2]), nm = sh(["Aya", "Ben", "Chloé", "Dario", "Eva"]).slice(0, 3), win = sc.indexOf(Math.max(...sc)), j4 = pk([4, 6, 8]);
      return X({ id: "prio", lv: 2, titre: "Le quiz",
        q: "Un quiz compte 20 questions. Une réponse juste rapporte 3 points, une réponse fausse en enlève 2, une question sans réponse en enlève 1." + tab(["joueur", "justes", "fausses", "sans réponse"], P.map((p, i) => [nm[i], ...p])),
        parts: [{ label: "Pour chaque joueur, écris le calcul de son score avec des nombres relatifs, puis effectue-le.", pts: 3 }, { label: "Qui gagne ? Quel est l'écart entre le premier et le dernier ?", pts: 1 }, { label: "Combien de réponses fausses annulent " + j4 + " réponses justes ?", pts: 1 }],
        sol: ul([P.map((p, i) => nm[i] + " : " + M(p[0] + " \\cdot 3 + " + p[1] + " \\cdot (-2) + " + p[2] + " \\cdot (-1) = " + sc[i])).join(" ; ") + ".", nm[win] + " gagne ; écart " + M(Math.max(...sc) + " - " + sg(Math.min(...sc)) + " = " + (Math.max(...sc) - Math.min(...sc))) + " points.", M(j4 + " \\cdot 3 = " + 3 * j4) + " points ; " + M(3 * j4 + " : 2 = " + 1.5 * j4) + " réponses fausses."]),
        chk: [[P.every((p) => p[0] + p[1] + p[2] === 20 && p[2] >= 1), "20 questions"]], vals: [...sc, 1.5 * j4] }); },
    () => { const c = pk([5.8, 6.4, 7.2]), d = pk([235, 418, 362, 286]), p = pk([1.89, 1.95, 2.04]), est = Math.round(c) * Math.round(d / 100) * Math.round(p), L = r6((c * d) / 100), cost = Math.round(L * p * 100) / 100, ck = Math.round((cost / d) * 1000) / 10;
      return X({ id: "decmul", lv: 2, titre: "Le plein d'essence",
        q: "Une voiture consomme " + Q(c, "L") + " d'essence aux 100 km. Pour partir en vacances, la famille fait un trajet de " + Q(d, "km") + ". L'essence coûte " + chf(p) + " le litre.",
        parts: [{ label: "<b>Sans calculatrice</b> : estime le coût de l'essence pour ce trajet (arrondis chaque nombre).", pts: 1 }, { label: "Calcule la quantité d'essence utilisée.", pts: 1 }, { label: "Calcule le coût exact, au centime.", pts: 1 }, { label: "Combien coûte un kilomètre, en centimes (au dixième) ?", pts: 1 }],
        sol: ul([M(Math.round(c) + " \\cdot " + Math.round(d / 100) + " \\cdot " + Math.round(p) + " = " + est) + " : environ " + est + " CHF.", M(N(c) + " \\cdot " + N(d / 100) + " = " + N(L)) + " L.", M(N(L) + " \\cdot " + N(p) + " \\approx " + Nk(cost, 2)) + " CHF (proche de l'estimation).", M(Nk(cost, 2) + " : " + d + " \\approx " + N(ck / 100)) + " CHF, soit environ " + N(ck) + " centimes."]),
        chk: [[Math.abs(est - cost) < 0.4 * cost, "estimation"]], vals: [L, cost, ck] }); },
    () => { let a, b, U; do { a = pk([2, 3, -2, -3, 4]); b = pk([3, 5, -3, -5]); U = [a]; for (let k = 0; k < 4; k++) U.push(-2 * U[k] + b); } while (U.some((v) => Math.abs(v) < 2));
      let z; do z = R.int(-9, 9); while (Math.abs(z) < 2); const y = -2 * z + b;
      return X({ id: "rel", lv: 3, titre: "La machine à nombres",
        q: "Une machine multiplie le nombre qu'on lui donne par " + M("-2") + ", puis ajoute " + M(N(b)) + ". On lui donne " + M(N(a)) + ", puis on redonne chaque résultat à la machine.",
        parts: [{ label: "Calcule les quatre résultats suivants.", pts: 2 }, { label: "Quel nombre faut-il donner à la machine pour obtenir " + M(N(y)) + " ?", pts: 2 }, { label: "La machine peut-elle donner un nombre pair ? Explique.", pts: 1 }],
        sol: ul([U.slice(1).map((v, k) => M(sg(U[k]) + " \\cdot (-2) + " + sg(b) + " = " + N(v))).join(" ; ") + ".", "On défait les opérations dans l'ordre inverse : " + M(N(y) + " - " + sg(b) + " = " + N(y - b)) + ", puis " + M(N(y - b) + " : (-2) = " + N(z)) + ".", "Non : " + M("(-2) \\cdot x") + " est toujours pair, et on ajoute " + N(b) + ", qui est impair : le résultat est toujours impair."]),
        chk: [[(y - b) / -2 === z, "inverse"], [U.every((v) => Math.abs(v) % 2 === 1) || U.slice(1).every((v) => Math.abs(v) % 2 === 1), "impairs"]], vals: [...U.slice(1), z] }); },
  ];
  const RAISONR = [
    () => { const pool = [
      () => { const a = pk([3, 4, 5]); return [M("-" + a + "^2 = " + a * a), false, M("-" + a + "^2 = -(" + a + " \\cdot " + a + ") = -" + a * a) + " (seul " + a + " est au carré) ; c'est " + M("(-" + a + ")^2 = " + a * a) + "."]; },
      () => { const a = pk([2, 3]), b = pk([4, 5]), c = pk([2, 3]); return [M("(-" + a + ") \\cdot (-" + b + ") \\cdot (-" + c + ") = " + a * b * c), false, "Trois facteurs négatifs : le produit est négatif, " + M("-" + a * b * c) + "."]; },
      () => { const a = pk([5, 7]), b = pk([3, 4]); return [M("-" + a + " - " + b + " = -" + (a - b)), false, "On descend encore : " + M("-" + a + " - " + b + " = -" + (a + b)) + "."]; },
      () => { const a = pk([12, 18, 24]), b = pk([3, 6]); return [M("(-" + a + ") : (-" + b + ") = " + a / b), true, "Deux nombres de même signe : quotient positif."]; },
      () => { const a = pk([2, 3]), b = pk([4, 5]); return [M("(-" + a + ")^3 = -" + a ** 3), true, M("(-" + a + ") \\cdot (-" + a + ") \\cdot (-" + a + ")") + " : trois facteurs négatifs."]; },
      () => { const a = pk([4, 6, 8]), b = pk([2, 3]); return [M(a + " - " + b + " \\cdot (-3) = " + (a - b) * -3), false, "La multiplication d'abord : " + M(a + " - (" + -3 * b + ") = " + (a + 3 * b)) + "."]; },
    ];
      const L = sh(pool).slice(0, 4).map((f) => f()), w = who();
      return X({ id: "rel", lv: 2, titre: "Contrôle les calculs",
        q: w.n + " a fait ces calculs." + tab(["", "calcul"], L.map((x, i) => [String.fromCharCode(65 + i), x[0]])),
        parts: [{ label: "Lesquels sont faux ?", pts: 2 }, { label: "Corrige-les en expliquant la règle utilisée.", pts: 2 }],
        sol: ul([L.some((x) => !x[1]) ? L.map((x, i) => (x[1] ? "" : String.fromCharCode(65 + i))).filter(Boolean).join(", ") + "." : "Aucun.", L.map((x, i) => String.fromCharCode(65 + i) + " : " + (x[1] ? "juste. " : "faux. ") + x[2]).join(" ") ]),
        chk: [[L.length === 4, "4"]], vals: [] }); },
    () => VF({ id: "rel" }, [
      () => ["Le produit de cinq nombres négatifs est négatif.", true, "Les signes « − » se compensent deux à deux ; il en reste un."],
      () => ["Le carré d'un nombre n'est jamais négatif.", true, "Un nombre multiplié par lui-même : deux facteurs de même signe."],
      () => { const a = R.int(3, 9), b = R.int(2, 6); return ["Le résultat de " + M("a - b") + " est toujours plus petit que " + M("a") + ".", false, "Si " + M("b") + " est négatif : " + M(a + " - (-" + b + ") = " + (a + b)) + " > " + a + "."]; },
      () => ["Le quotient de deux nombres négatifs est négatif.", false, M("(-12) : (-4) = 3") + " : même signe, quotient positif."],
      () => ["L'opposé de " + M("-x") + " est toujours positif.", false, "L'opposé de " + M("-x") + " est " + M("x") + ", qui peut être négatif (si " + M("x = -3") + ")."],
    ]),
  ];
  RICH.rel10 = { ids: ["ordgr", "decadd", "decmul", "decdiv", "prio", "reladd", "rel"], label: "Relatifs et décimaux (10e)", ex: EXR, raison: RAISONR, minutes: 45 };

  // ===================== 10e · 2. Aires et périmètres (disque, décomposition, dimension manquante) =====================
  const EXA = [
    () => { let D1, D2, P1, P2, q1, q2; do { D1 = pk([26, 30, 32]); D2 = pk([36, 40, 45]); P1 = pk([14, 15, 16]); P2 = pk([22, 24, 26, 28]); q1 = (P1 / (PI * (D1 / 2) ** 2)) * 100; q2 = (P2 / (PI * (D2 / 2) ** 2)) * 100; } while (Math.abs(q1 - q2) < 0.08);
      const A1 = PI * (D1 / 2) ** 2, A2 = PI * (D2 / 2) ** 2, best = q1 < q2 ? 1 : 2;
      return X({ id: "disque", lv: 1, titre: "Quelle pizza choisir ?",
        q: "Une pizzeria propose une pizza de " + Q(D1, "cm") + " de diamètre à " + chf(P1) + " et une pizza de " + Q(D2, "cm") + " de diamètre à " + chf(P2) + ". Elles ont la même épaisseur et sont livrées en " + pk([20, 30]) + " minutes.",
        parts: [{ label: "Calcule l'aire de chaque pizza (au cm²).", pts: 2 }, { label: "Calcule le prix de 100 cm² pour chaque pizza (au centime).", pts: 2 }, { label: "Quelle pizza est la plus avantageuse ?", pts: 1 }, { label: "Quelle est la longueur du bord de la grande pizza (au cm) ?", pts: 1 }],
        sol: ul([M("\\pi \\cdot " + N(D1 / 2) + "^2 \\approx " + Math.round(A1)) + " cm² et " + M("\\pi \\cdot " + N(D2 / 2) + "^2 \\approx " + Math.round(A2)) + " cm² (rayon = diamètre : 2).", M(P1 + " : " + Math.round(A1) + " \\cdot 100 \\approx " + A(q1, 2)) + " CHF et " + M(P2 + " : " + Math.round(A2) + " \\cdot 100 \\approx " + A(q2, 2)) + " CHF.", "La " + (best === 1 ? "petite" : "grande") + " : 100 cm² y coûtent moins cher. La durée de livraison ne sert à rien.", M("\\pi \\cdot " + D2 + " \\approx " + Math.round(PI * D2)) + " cm."]),
        chk: [[Math.abs(q1 - q2) >= 0.08, "écart"]], vals: [A1, A2, q1, q2, PI * D2] }); },
    () => { const L = pk([80, 85, 90]), r = pk([30, 32, 36]), Pm = 2 * L + 2 * PI * r, Ar = 2 * r * L + PI * r * r, laps = Math.ceil(2000 / Pm);
      const fig = svg(320, 130, "<path d=\"M90 15 L230 15 A50 50 0 0 1 230 115 L90 115 A50 50 0 0 1 90 15 Z\" class=\"f-shape\"/>" + ln(90, 15, 90, 115, "f-line", "stroke-dasharray=\"4 4\"") + ln(230, 15, 230, 115, "f-line", "stroke-dasharray=\"4 4\"") + tx(160, 70, L + " m") + ln(230, 65, 280, 65, "f-accent") + tx(255, 60, r + " m", "f-accent f-txt"), "piste");
      return X({ id: "aire3", lv: 2, titre: "Le stade",
        q: "Le terrain d'un stade est formé d'un rectangle de " + Q(L, "m") + " de long et de deux demi-disques de rayon " + Q(r, "m") + ". La piste qui l'entoure a 8 couloirs.", fig,
        parts: [{ label: "Calcule la longueur du bord du terrain (un tour, au mètre).", pts: 2 }, { label: "Combien de tours complets faut-il faire pour courir au moins 2 km ?", pts: 1 }, { label: "Calcule l'aire du terrain (au m²).", pts: 2 }],
        sol: ul(["Deux longueurs droites et un cercle complet (deux demi-cercles) : " + M("2 \\cdot " + L + " + 2 \\cdot \\pi \\cdot " + r + " \\approx " + Math.round(Pm)) + " m. Le nombre de couloirs ne sert à rien.", M("2000 : " + Math.round(Pm) + " \\approx " + A(2000 / Pm, 2)) + " : " + laps + " tours.", "Rectangle " + M(L + " \\cdot " + 2 * r + " = " + 2 * r * L) + " m² et disque " + M("\\pi \\cdot " + r + "^2 \\approx " + Math.round(PI * r * r)) + " m² : environ " + Math.round(Ar) + " m²."]),
        chk: [[laps * Pm >= 2000 && (laps - 1) * Pm < 2000, "tours"]], vals: [Pm, laps, Ar] }); },
    () => { const b = pk([4, 5, 6]), h = pk([6.5, 7, 8.4]), At = r6((b * h) / 2), B = pk([12, 14, 16]), b2 = pk([7, 8, 9]), h2 = pk([5, 6, 4.5]), Atr = r6(((B + b2) * h2) / 2), [L, Ar] = pk([[12.5, 200], [15, 180], [16, 240], [12.5, 150], [16, 200]]), l = r6(Ar / L);
      return X({ id: "grandmanq", lv: 2, titre: "Retrouver la dimension qui manque",
        q: "Dans chaque situation, on connaît l'aire et on cherche une longueur.",
        parts: [{ label: "La voile triangulaire d'un dériveur a une aire de " + Q(At, "m^2") + " et une base de " + Q(b, "m") + ". Quelle est sa hauteur ?", pts: 2 }, { label: "Une plate-bande en forme de trapèze a une aire de " + Q(Atr, "m^2") + " ; ses bases mesurent " + Q(B, "m") + " et " + Q(b2, "m") + ". Quelle est sa hauteur ?", pts: 2 }, { label: "Un terrain rectangulaire de " + Q(Ar, "m^2") + " a une longueur de " + Q(L, "m") + ". Quelle est sa largeur ? Et son périmètre ?", pts: 2 }],
        sol: ul([M("A = \\frac{b \\cdot h}{2}") + ", donc " + M("h = \\frac{2A}{b} = \\frac{2 \\cdot " + N(At) + "}{" + b + "} = " + N(h)) + " m.", M("A = \\frac{(B + b) \\cdot h}{2}") + ", donc " + M("h = \\frac{2 \\cdot " + N(Atr) + "}{" + B + " + " + b2 + "} = " + N(h2)) + " m.", M("l = " + Ar + " : " + N(L) + " = " + N(l)) + " m ; " + M("P = 2 \\cdot (" + N(L) + " + " + N(l) + ") = " + N(r6(2 * (L + l)))) + " m."]),
        chk: [[Math.abs((2 * At) / b - h) < 1e-9 && Math.abs((2 * Atr) / (B + b2) - h2) < 1e-9, "inverses"], [Math.abs(l * 100 - Math.round(l * 100)) < 1e-6, "largeur au cm"]], vals: [h, h2, l, 2 * (L + l)] }); },
    () => { const r = pk([4, 5, 6]), Lc = pk([40, 50, 60]), A1 = PI * r * r, rc = Lc / (2 * PI), Ac = PI * rc * rc;
      const fig = svg(320, 170, "<path d=\"M160 85 L160 25 A60 60 0 1 0 220 85 Z\" class=\"f-fill2\"/>" + "<rect x=\"160\" y=\"25\" width=\"110\" height=\"60\" class=\"f-shape2\"/>" + tx(215, 60, "grange") + "<circle cx=\"160\" cy=\"85\" r=\"3.5\" class=\"f-dot\"/>" + ln(160, 85, 118, 127, "f-accent") + tx(128, 98, r + " m", "f-accent f-txt", "end"), "chien attaché");
      return X({ id: "disque", lv: 3, titre: "Le chien attaché",
        q: "Un chien est attaché par une laisse de " + Q(r, "m") + ".", fig,
        parts: [{ label: "Il est attaché à un piquet au milieu d'un pré. Quelle aire peut-il atteindre (au m²) ?", pts: 1 }, { label: "Il est attaché au pied d'un long mur droit. Quelle aire peut-il atteindre ?", pts: 1 }, { label: "Il est attaché à l'angle extérieur d'une grange (voir figure ; les côtés de la grange sont plus longs que la laisse). Quelle aire peut-il atteindre ?", pts: 2 }, { label: "Avec " + Q(Lc, "m") + " de grillage, on fait un enclos circulaire. Quel est son rayon (au cm) ? Son aire (au m²) ?", pts: 2 }],
        sol: ul(["Un disque : " + M("\\pi \\cdot " + r + "^2 \\approx " + A(A1, 1)) + " m², soit environ " + Math.round(A1) + " m².", "Un demi-disque : " + M("\\frac{\\pi \\cdot " + r + "^2}{2} \\approx " + Math.round(A1 / 2)) + " m².", "Trois quarts de disque (la grange occupe un quart) : " + M("\\frac{3}{4} \\cdot \\pi \\cdot " + r + "^2 \\approx " + Math.round((3 * A1) / 4)) + " m².", M("2 \\pi r = " + Lc) + ", donc " + M("r = " + Lc + " : (2\\pi) \\approx " + A(rc, 2)) + " m ; aire " + M("\\approx " + Math.round(Ac)) + " m²."]),
        chk: [[Math.abs(2 * PI * rc - Lc) < 1e-9, "rayon"]], vals: [A1, A1 / 2, (3 * A1) / 4, rc, Ac] }); },
  ];
  const RAISONA = [
    () => VF({ id: "disque" }, [
      () => { const r = pk([2, 3, 5]); return ["Si on double le rayon d'un disque, son aire double.", false, "Elle est multipliée par 4 : " + M("\\pi \\cdot " + 2 * r + "^2 = 4 \\cdot \\pi \\cdot " + r + "^2") + "."]; },
      () => ["Si on double le rayon d'un cercle, sa longueur double.", true, M("2\\pi \\cdot (2r) = 2 \\cdot (2\\pi r)") + "."],
      () => { const r = pk([3, 4, 5]); return ["Le périmètre d'un demi-disque de rayon " + r + " cm est " + M("\\pi \\cdot " + r) + " cm.", false, "Il faut ajouter le diamètre : " + M("\\pi \\cdot " + r + " + " + 2 * r + " \\approx " + A(PI * r + 2 * r, 2)) + " cm."]; },
      () => ["Un carré de côté 2 cm a une aire plus grande que le disque de rayon 1 cm qu'il contient.", true, "4 cm² contre " + M("\\pi \\approx 3{,}14") + " cm²."],
      () => ["La longueur d'un cercle est un peu plus de 3 fois son diamètre.", true, M("L = \\pi \\cdot d") + " et " + M("\\pi \\approx 3{,}14") + "."],
    ]),
    () => { const d = pk([10, 12, 14, 20]), w = who(), wr = PI * d * d, rt = PI * (d / 2) ** 2;
      return X({ id: "disque", lv: 2, titre: "Trouve l'erreur",
        q: "Une table ronde a un diamètre de " + Q(d, "dm") + ". " + w.n + " calcule son aire : " + M("\\pi \\cdot " + d + "^2 \\approx " + A(wr, 1)) + " dm².",
        parts: [{ label: "Quelle est son erreur ? Comment pouvait-" + w.il + " voir que le résultat est trop grand ?", pts: 2 }, { label: "Calcule l'aire correcte.", pts: 1 }],
        sol: ul([w.Il + " a utilisé le diamètre au lieu du rayon. Contrôle : la table tient dans un carré de " + d + " dm de côté, d'aire " + d * d + " dm² ; son aire ne peut pas dépasser " + d * d + " dm².", M("r = " + d / 2) + " dm et " + M("\\pi \\cdot " + d / 2 + "^2 \\approx " + A(rt, 1)) + " dm² (4 fois moins)."]),
        chk: [[Math.abs(wr / rt - 4) < 1e-9, "facteur 4"]], vals: [rt] }); },
  ];
  RICH.aire10 = { ids: ["aire3", "disque", "grandmanq"], label: "Aires et périmètres (10e)", ex: EXA, raison: RAISONA, minutes: 45 };

  // ===================== 10e · 3. Écriture fractionnaire =====================
  const EXF = [
    () => { const [f1, f2] = pk([[[3, 5], [2, 3]], [[3, 4], [2, 5]], [[2, 3], [3, 8]], [[5, 6], [3, 5]], [[4, 7], [3, 4]]]), base = f1[1] * f2[1], k = Math.ceil(240 / base) + R.int(0, 2), Nn = base * k;
      const ff = fmul(f1, f2), nf = (Nn * ff[0]) / ff[1], fn = fmul(f1, fsub([1, 1], f2)), nn = (Nn * fn[0]) / fn[1];
      return X({ id: "fracmul", lv: 1, titre: "Le sport à l'école",
        q: "Une école compte " + N(Nn) + " élèves. " + M(ft(f1)) + " des élèves pratiquent un sport en club, et parmi eux, " + M(ft(f2)) + " jouent au football. Les autres sportifs font de la natation.",
        parts: [{ label: "Quelle fraction des élèves de l'école joue au football ?", pts: 2 }, { label: "Combien d'élèves cela représente-t-il ?", pts: 1 }, { label: "Quelle fraction des élèves du collège fait de la natation ? Combien d'élèves ?", pts: 2 }],
        sol: ul([M(ft(f2) + " \\text{ de } " + ft(f1) + " = " + ft(f2) + " \\cdot " + ft(f1) + " = " + ft(ff)) + ".", M(ft(ff) + " \\cdot " + N(Nn) + " = " + N(nf)) + " élèves.", M(ft(fsub([1, 1], f2)) + " \\cdot " + ft(f1) + " = " + ft(fn)) + ", soit " + M(ft(fn) + " \\cdot " + N(Nn) + " = " + N(nn)) + " élèves."]),
        chk: [[Number.isInteger(nf) && Number.isInteger(nn), "entiers"], [Math.abs(nf + nn - (Nn * f1[0]) / f1[1]) < 1e-9, "somme"]], vals: [fv(ff), nf, fv(fn), nn] }); },
    () => { const [F3, Ar0] = pk([[[[1, 4], [1, 3], [1, 8]], 24], [[[2, 5], [1, 4], [1, 10]], 20], [[[1, 6], [3, 8], [1, 4]], 24], [[[2, 9], [1, 3], [1, 12]], 36], [[[3, 10], [1, 4], [1, 6]], 60]]), k = Math.ceil(300 / Ar0) + R.int(0, 6), Ar = Ar0 * k, S = F3.reduce((s, f) => fadd(s, f), [0, 1]), po = fsub([1, 1], S), D = F3.reduce((m, f) => lcm(m, f[1]), 1);
      const parts = ["potager", "fleurs", "gazon"], ar = F3.map((f) => (Ar * f[0]) / f[1]), ap = (Ar * po[0]) / po[1];
      return X({ id: "fracadd", lv: 2, titre: "Le jardin partagé",
        q: "Un jardin partagé de " + Q(Ar, "m^2") + " est divisé ainsi : " + parts.map((p, i) => M(ft(F3[i])) + (p === "fleurs" ? " pour les " : " pour le ") + p).join(", ") + " ; le reste est une mare.",
        parts: [{ label: "Quel dénominateur commun (le plus petit) peut-on utiliser ? Justifie (PPMC).", pts: 1 }, { label: "Quelle fraction du jardin occupe la mare ?", pts: 2 }, { label: "Calcule l'aire de chaque partie.", pts: 2 }, { label: "Les fleurs et le gazon ensemble occupent-ils plus que le potager et la mare ensemble ?", pts: 1 }],
        sol: ul([M("\\text{PPMC}(" + F3.map((f) => f[1]).join(" ; ") + ") = " + D) + ".", M("1 - \\left(" + F3.map((f) => "\\frac{" + f[0] * (D / f[1]) + "}{" + D + "}").join(" + ") + "\\right) = " + ft(po)) + ".", parts.map((p, i) => p + " " + N(ar[i])).join(" m², ") + " m², mare " + N(ap) + " m² (total " + N(Ar) + " m²).", M(N(ar[1] + ar[2]) + (ar[1] + ar[2] > ar[0] + ap ? " > " : " < ") + N(ar[0] + ap)) + " : " + (ar[1] + ar[2] > ar[0] + ap ? "oui." : "non.")]),
        chk: [[ar.every(Number.isInteger) && Number.isInteger(ap) && ar.reduce((a, b) => a + b, 0) + ap === Ar, "aires"], [ar[1] + ar[2] !== ar[0] + ap, "comparaison"]], vals: [D, fv(po), ...ar, ap] }); },
    () => { const items = sh([["veste", pk([120, 150, 90]), "la "], ["baskets", pk([80, 110, 140]), "les "], ["sac", pk([60, 45, 75]), "le "], ["montre", pk([200, 160, 180]), "la "]]), de = (x) => ({ "le ": "du ", "les ": "des " }[x[2]] || "de la ") + x[0] /* 07.12 nuit : article selon l'article tiré (avant : « de la sac », « sur le baskets ») */, pc = sh([10, 15, 20, 25, 30, 40]).slice(0, 4), so = items.map((x, i) => r6(x[1] * (1 - pc[i] / 100))), eco = r6(items.reduce((s, x, i) => s + x[1] - so[i], 0));
      const rows = items.map((x, i) => [x[0], i === 3 ? "?" : chf(x[1]), i === 2 ? "?" : pc[i] + " %", i < 2 ? "?" : chf(so[i])]);
      return X({ id: "pct", lv: 2, titre: "Les soldes",
        q: "Un magasin affiche ses soldes. Complète le tableau." + tab(["article", "prix initial", "rabais", "prix soldé"], rows),
        parts: [{ label: "Calcule le prix soldé " + de(items[0]) + " et " + de(items[1]) + ".", pts: 2 }, { label: "Calcule le rabais (en %) sur " + items[2][2] + items[2][0] + ".", pts: 1 }, { label: "Retrouve le prix initial " + de(items[3]) + ".", pts: 2 }, { label: "Combien économise-t-on en achetant les quatre articles ?", pts: 1 }],
        sol: ul([M(items[0][1] + " \\cdot " + N(1 - pc[0] / 100) + " = " + N(so[0])) + " CHF ; " + M(items[1][1] + " \\cdot " + N(1 - pc[1] / 100) + " = " + N(so[1])) + " CHF.", "Rabais : " + M(items[2][1] + " - " + N(so[2]) + " = " + N(r6(items[2][1] - so[2]))) + " CHF ; " + M(N(r6(items[2][1] - so[2])) + " : " + items[2][1] + " = " + N(pc[2] / 100) + " = " + pc[2] + "\\,\\%") + ".", "Le prix soldé vaut " + M(N(1 - pc[3] / 100)) + " du prix initial : " + M(N(so[3]) + " : " + N(1 - pc[3] / 100) + " = " + items[3][1]) + " CHF (et non " + N(so[3]) + " + " + pc[3] + " %).", "Économie : " + M(N(eco)) + " CHF."]),
        chk: [[Math.abs(so[3] / (1 - pc[3] / 100) - items[3][1]) < 1e-9, "inverse"]], vals: [...so, pc[2], items[3][1], eco] }); },
    () => { let v, g, q; do { v = pk([[3, 2], [9, 4], [5, 2], [7, 4], [4, 3]]); g = pk([[1, 5], [3, 10], [1, 4], [3, 8], [2, 5], [1, 6]]); q = fdiv(v, g); } while (q[1] === 1 || fv(q) < 3 || fv(q) > 12);
      const n = Math.floor(fv(q)), rem = fsub(v, fmul([n, 1], g)), part = fsub(q, [n, 1]), nb = Math.ceil((25 * fv(g)) / fv(v) - 1e-9), w = who();
      return X({ id: "fracops", lv: 3, titre: "Le sirop",
        q: "Pour la fête de la classe, " + w.n + " prépare des bouteilles de " + M(ft(v)) + " L de sirop dilué. Un verre contient " + M(ft(g)) + " L.",
        parts: [{ label: "Combien de verres peut-on remplir avec une bouteille ? Écris le calcul avec des fractions.", pts: 2 }, { label: "Combien de verres <b>pleins</b> ? Quelle quantité reste-t-il dans la bouteille (fraction de litre) ?", pts: 2 }, { label: "Combien de bouteilles faut-il pour servir 25 verres ?", pts: 1 }],
        sol: ul([M(ft(v) + " : " + ft(g) + " = " + ft(v) + " \\cdot \\frac{" + g[1] + "}{" + g[0] + "} = " + ft(q)) + " " + M("\\approx " + A(fv(q), 2)) + " verres.", n + " verres pleins ; il reste " + M(ft(v) + " - " + n + " \\cdot " + ft(g) + " = " + ft(rem)) + " L (soit " + M(ft(part)) + " de verre).", M("25 \\cdot " + ft(g) + " = " + ft(fmul([25, 1], g))) + " L ; " + M(ft(fmul([25, 1], g)) + " : " + ft(v) + " \\approx " + A((25 * fv(g)) / fv(v), 2)) + " : " + nb + " bouteilles."]),
        chk: [[Math.abs(fv(rem) - fv(part) * fv(g)) < 1e-9 && fv(rem) > 0, "reste"], [nb * fv(v) >= 25 * fv(g), "bouteilles"]], vals: [fv(q), n, fv(rem), nb] }); },
  ];
  const RAISONF = [
    () => { const [a, b] = pk([[2, 3], [3, 4], [5, 6], [3, 5]]), [c, d] = pk([[4, 5], [2, 7], [3, 8]]), w = who(), wr = fr(a * c, b * d), rt = fdiv([a, b], [c, d]);
      return X({ id: "fracmul", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " écrit : " + M("\\frac{" + a + "}{" + b + "} : \\frac{" + c + "}{" + d + "} = \\frac{" + a * c + "}{" + b * d + "}") + ".",
        parts: [{ label: "Quelle est son erreur ?", pts: 1 }, { label: "Calcule correctement et simplifie.", pts: 1 }, { label: "Contrôle : le résultat doit-il être plus grand ou plus petit que " + M("\\frac{" + a + "}{" + b + "}") + " ? Pourquoi ?", pts: 1 }],
        sol: ul([w.Il + " a multiplié au lieu de diviser. Diviser par une fraction, c'est multiplier par son inverse.", M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + d + "}{" + c + "} = \\frac{" + a * d + "}{" + b * c + "} = " + ft(rt)) + ".", "Plus grand : on divise par un nombre plus petit que 1 (dans " + M("\\frac{" + a + "}{" + b + "}") + ", il y a plus d'une fois " + M("\\frac{" + c + "}{" + d + "}") + ")."]),
        chk: [[fv(rt) > a / b && fv(wr) !== fv(rt), "contrôle"]], vals: [fv(rt)] }); },
    () => VF({ id: "pct" }, [
      () => { const p = pk([100, 200, 80]); return ["Une hausse de 10 % suivie d'une baisse de 10 % ramène au prix de départ.", false, p + " → " + N(p * 1.1) + " → " + N(r6(p * 1.1 * 0.9)) + " : on obtient 99 % du prix de départ."]; },
      () => { const [a, b] = pk([[25, 80], [20, 50], [40, 75]]); return [a + " % de " + b + " est égal à " + b + " % de " + a + ".", true, M("\\frac{" + a + "}{100} \\cdot " + b + " = \\frac{" + b + "}{100} \\cdot " + a + " = " + N((a * b) / 100)) + "."]; },
      () => ["Diviser par " + M("\\frac{1}{2}") + " revient à multiplier par 2.", true, "L'inverse de " + M("\\frac{1}{2}") + " est 2."],
      () => [M("\\frac{3}{4}") + " de " + M("\\frac{2}{3}") + " vaut " + M("\\frac{1}{2}") + ".", true, M("\\frac{3}{4} \\cdot \\frac{2}{3} = \\frac{6}{12} = \\frac{1}{2}") + "."],
      () => [M("\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}") + ".", false, M("\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}") + "."],
      () => { const n = pk([84, 90, 126]); return ["Le PGDC de deux nombres divise toujours leur PPMC.", true, "Ex. : " + M("\\text{PGDC}(12 ; " + n + ") = " + g2(12, n)) + " et " + M("\\text{PPMC} = " + lcm(12, n) + " = " + g2(12, n) + " \\cdot " + lcm(12, n) / g2(12, n)) + "."]; },
    ]),
  ];
  RICH.frac10 = { ids: ["premiers", "arith", "fracrep", "fracsimp", "fracconv", "fracper", "fractout", "fracadd", "fracmul", "fracops", "pct"], label: "Écriture fractionnaire (10e)", ex: EXF, raison: RAISONF, minutes: 45 };

  // ===================== 10e · 4. 3D : espace, grandeurs et mesures =====================
  const EXS = [
    () => { const r = pk([3.5, 4, 3.8]), h = pk([11, 12, 10.5]), V = PI * r * r * h, Al = 2 * PI * r * h, nb = Math.ceil(2000 / V - 1e-9);
      return X({ id: "vol", lv: 1, titre: "La boîte de conserve",
        q: "Une boîte de conserve est un cylindre de " + Q(r, "cm") + " de rayon et " + Q(h, "cm") + " de haut. Elle coûte " + chf(pk([2.4, 3.1, 1.95])) + ".", fig: FIG.cylinder(fmt(r) + " cm", fmt(h) + " cm"),
        parts: [{ label: "Calcule son volume en cm³ (au cm³).", pts: 1 }, { label: "Combien de centilitres contient-elle ?", pts: 1 }, { label: "Calcule l'aire de l'étiquette qui fait tout le tour (aire latérale).", pts: 2 }, { label: "Combien de boîtes faut-il pour avoir au moins 2 L de soupe ?", pts: 1 }],
        sol: ul([M("V = \\pi \\cdot " + N(r) + "^2 \\cdot " + N(h) + " \\approx " + Math.round(V)) + " cm³. Le prix ne sert à rien.", M(Math.round(V) + u("cm^3") + " = " + Math.round(V) + u("mL") + " \\approx " + A(V / 10, 1) + u("cL")) + ".", "L'étiquette déroulée est un rectangle de " + M("2\\pi \\cdot " + N(r)) + " cm sur " + N(h) + " cm : " + M("\\approx " + A(Al, 1)) + " cm².", M("2000 : " + Math.round(V) + " \\approx " + A(2000 / V, 2)) + " : " + nb + " boîtes."]),
        chk: [[nb * V >= 2000, "boîtes"]], vals: [V, V / 10, Al, nb] }); },
    () => { const b = pk([1.6, 1.8, 2]), ht = pk([1.2, 1.5]), L = pk([2.2, 2.4]), s = Math.round(Math.sqrt((b / 2) ** 2 + ht * ht) * 100) / 100, V = r6(((b * ht) / 2) * L), toile = r6(b * ht + 2 * s * L), sol = r6(b * L);
      const fig = svg(300, 160, pg([[40, 140], [140, 140], [90, 40]], "f-shape") + pg([[140, 140], [250, 110], [200, 10], [90, 40]], "f-shape2") + ln(90, 40, 90, 140, "f-accent", "stroke-dasharray=\"5 4\"") + tx(90, 156, fmt(b) + " m") + tx(84, 95, fmt(ht) + " m", "f-accent f-txt", "end") + tx(205, 138, fmt(L) + " m") + tx(160, 70, fmt(s) + " m", "f-txt", "middle", 12), "tente");
      return X({ id: "airelat", lv: 2, titre: "La tente",
        q: "Une tente a la forme d'un prisme droit couché. Sa face avant est un triangle isocèle de base " + Q(b, "m") + " et de hauteur " + Q(ht, "m") + " ; chaque pan du toit mesure " + Q(s, "m") + " de large ; la tente a " + Q(L, "m") + " de long.", fig,
        parts: [{ label: "Calcule le volume d'air dans la tente.", pts: 2 }, { label: "Calcule l'aire de toile (deux triangles et deux pans, sans le sol).", pts: 2 }, { label: "Le tapis de sol est un rectangle. Quelle est son aire ?", pts: 1 }],
        sol: ul(["Base du prisme : " + M("\\frac{" + N(b) + " \\cdot " + N(ht) + "}{2} = " + N((b * ht) / 2)) + " m² ; " + M("V = " + N((b * ht) / 2) + " \\cdot " + N(L) + " = " + N(V)) + " m³.", "Triangles : " + M("2 \\cdot " + N((b * ht) / 2) + " = " + N(b * ht)) + " m² ; pans : " + M("2 \\cdot " + N(s) + " \\cdot " + N(L) + " = " + N(r6(2 * s * L))) + " m² ; total " + Q(toile, "m^2") + ".", M(N(b) + " \\cdot " + N(L) + " = " + N(sol)) + " m²."]),
        chk: [[s > ht && s > b / 2, "pan"]], vals: [V, toile, sol] }); },
    () => { const w = pk([8, 10, 12]), L1 = pk([10, 12, 15]), h1 = pk([0.8, 1, 1.2]), L2 = pk([10, 13, 15]), h2 = pk([1.8, 2, 2.2]), q = pk([300, 400, 500]), V = r6(w * (L1 * h1 + L2 * h2)), Lt = V * 1000, min = Lt / q;
      const s = 220 / (L1 + L2), y0 = 25, fig = svg(320, 120, pg([[30, y0], [30 + (L1 + L2) * s, y0], [30 + (L1 + L2) * s, y0 + h2 * 35], [30 + L1 * s, y0 + h2 * 35], [30 + L1 * s, y0 + h1 * 35], [30, y0 + h1 * 35]]) + tx(30 + (L1 * s) / 2, y0 - 6, L1 + " m") + tx(30 + L1 * s + (L2 * s) / 2, y0 - 6, L2 + " m") + tx(26, y0 + (h1 * 35) / 2 + 4, fmt(h1) + " m", "f-txt", "end") + tx(34 + (L1 + L2) * s, y0 + (h2 * 35) / 2 + 4, fmt(h2) + " m", "f-txt", "start"), "piscine vue de côté");
      return X({ id: "voldecomp", lv: 2, titre: "La piscine à deux profondeurs",
        q: "Voici une piscine vue de côté : une partie peu profonde et une partie profonde. Elle mesure " + Q(w, "m") + " de large.", fig,
        parts: [{ label: "Calcule le volume de la piscine en m³ (décompose-la en deux pavés).", pts: 2 }, { label: "Combien de litres d'eau faut-il pour la remplir ?", pts: 1 }, { label: "Une pompe débite " + q + " L par minute. Combien de temps faut-il pour la remplir (en h et min) ?", pts: 2 }],
        sol: ul([M(L1 + " \\cdot " + w + " \\cdot " + N(h1) + " + " + L2 + " \\cdot " + w + " \\cdot " + N(h2) + " = " + N(r6(L1 * w * h1)) + " + " + N(r6(L2 * w * h2)) + " = " + N(V)) + " m³.", M(N(V) + u("m^3") + " = " + N(Lt) + u("L")) + " (1 m³ = 1000 L).", M(N(Lt) + " : " + q + " = " + N(min)) + " min, soit environ " + dur(Math.round(min)) + "."]),
        chk: [[Math.abs(V - w * L1 * h1 - w * L2 * h2) < 1e-9, "volume"]], vals: [V, Lt, min] }); },
    () => { const C = pk([3000, 5000, 8000]), d = pk([1.6, 2, 2.4]), Ab = PI * (d / 2) ** 2, h = C / 1000 / Ab, x = Math.round(h * pk([0.4, 0.6, 0.75]) * 10) / 10, Vx = Ab * x * 1000, gl = (C * 10) / 2.5;
      return X({ id: "vol", lv: 3, titre: "La citerne",
        q: "Une citerne d'eau de pluie est un cylindre de " + Q(d, "m") + " de diamètre. Elle peut contenir " + Q(C, "L") + ".",
        parts: [{ label: "Calcule l'aire de la base de la citerne (au centième de m²).", pts: 1 }, { label: "Calcule sa hauteur (au cm).", pts: 2 }, { label: "L'eau atteint " + Q(x, "m") + " de haut. Combien de litres contient-elle (au litre) ?", pts: 1 }, { label: "Combien de verres de " + Q(2.5, "dL") + " pourrait-on remplir avec la citerne pleine ?", pts: 1 }],
        sol: ul([M("\\pi \\cdot " + N(d / 2) + "^2 \\approx " + A(Ab, 2)) + " m².", M(C + u("L") + " = " + N(C / 1000) + u("m^3")) + " ; " + M("h = V : A_{\\text{base}} = " + N(C / 1000) + " : " + A(Ab, 4) + " \\approx " + A(h, 2)) + " m.", M(A(Ab, 4) + " \\cdot " + N(x) + " \\approx " + A(Ab * x, 4)) + " m³, soit environ " + N(Math.round(Vx)) + " L.", M(N(C) + u("L") + " = " + N(C * 10) + u("dL")) + " ; " + M(N(C * 10) + " : 2{,}5 = " + N(gl)) + " verres."]),
        chk: [[Math.abs(Ab * h * 1000 - C) < 1e-6, "hauteur"], [x < h, "niveau"]], vals: [Ab, h, Vx, gl] }); },
  ];
  const RAISONS = [
    () => { const pool = [
      () => { const a = pk([2, 3, 0.5]); return [N(a) + " m³ = " + N(a * 100) + " L", false, N(a) + " m³ = " + N(a * 1000) + " L (1 m³ = 1000 dm³ = 1000 L)"]; },
      () => { const a = pk([4, 7, 12]); return [a + " dm³ = " + a + " L", true, "1 L = 1 dm³"]; },
      () => { const a = pk([250, 330, 750]); return [a + " cm³ = " + N(a / 100) + " L", false, a + " cm³ = " + N(a / 1000) + " L (1 L = 1000 cm³)"]; },
      () => { const a = pk([1.5, 2.4, 3]); return [N(a) + " m³ = " + N(a * 1000) + " dm³", true, "1 m³ = 10 dm · 10 dm · 10 dm = 1000 dm³"]; },
      () => { const a = pk([3.5, 2.2]); return [N(a) + " dL = " + N(a * 100) + " cm³", true, "1 dL = 0,1 L = 100 cm³"]; },
      () => { const a = pk([2, 5]); return [a + " m³ = " + a * 100 + " dm³", false, a + " m³ = " + a * 1000 + " dm³ (trois dimensions : 10 · 10 · 10)"]; },
    ];
      const L = sh(pool).slice(0, 4).map((f) => f()), w = who();
      return X({ id: "uvol", lv: 2, titre: "Trouve les erreurs",
        q: w.n + " a fait ces conversions." + tab(["", "conversion"], L.map((x, i) => [String.fromCharCode(65 + i), x[0]])),
        parts: [{ label: "Lesquelles sont fausses ?", pts: 2 }, { label: "Corrige-les en expliquant.", pts: 2 }],
        sol: ul([L.some((x) => !x[1]) ? L.map((x, i) => (x[1] ? "" : String.fromCharCode(65 + i))).filter(Boolean).join(", ") + "." : "Aucune.", L.map((x, i) => String.fromCharCode(65 + i) + " : " + (x[1] ? "juste, " : "faux, ") + x[2]).join(" ; ") + "."]),
        chk: [[L.length === 4, "4"]], vals: [] }); },
    () => VF({ id: "solides" }, [
      () => { const n = pk([5, 6, 8]); return ["Un prisme dont la base a " + n + " côtés a " + (n + 2) + " faces.", true, n + " faces latérales + 2 bases."]; },
      () => ["Si on double le rayon d'un cylindre, son volume double.", false, "Il est multiplié par 4 (le rayon est au carré dans " + M("\\pi r^2 h") + ")."],
      () => ["Si on double la hauteur d'un cylindre, son volume double.", true, M("\\pi r^2 \\cdot (2h) = 2 \\cdot \\pi r^2 h") + "."],
      () => ["Un cylindre est un prisme.", false, "Sa base est un disque, pas un polygone (mais on calcule son volume de la même façon : aire de la base · hauteur)."],
      () => ["Deux solides de même volume ont la même aire totale.", false, "Un cube de 2 cm (24 cm²) et un pavé 1 × 1 × 8 (34 cm²) ont tous deux 8 cm³."],
    ]),
  ];
  RICH.sol10 = { ids: ["uvol", "solides", "vol", "airelat", "voldecomp"], label: "Solides et volumes (10e)", ex: EXS, raison: RAISONS, minutes: 45 };

  // ===================== 10e · 10. Proportionnalité (échelles, pourcentages, pentes) =====================
  const sc = (n) => "1\\,:\\," + N(n);
  const EXP = [
    () => { const E = pk([25000, 50000]), dm = pk([8.4, 6.2, 11.6]), real = r6((dm * E) / 100000), rk = pk([3.5, 4.5, 2.8]), mc = r6((rk * 100000) / E), [c2, k2] = pk([[4, 1], [2, 1], [3, 1.5]]), E2 = (k2 * 100000) / c2, t = Math.round((real / 4) * 60);
      return X({ id: "echelle", lv: 1, titre: "La carte de randonnée",
        q: "Sur une carte à l'échelle " + M(sc(E)) + ", on prépare une randonnée. On marche à environ " + Q(4, "km/h") + ".",
        parts: [{ label: "Que signifie cette échelle ?", pts: 1 }, { label: "Sur la carte, le chemin jusqu'au lac mesure " + Q(dm, "cm") + ". Quelle est la distance réelle en km ? Combien de temps faut-il pour la parcourir ?", pts: 2 }, { label: "Le refuge est à " + Q(rk, "km") + " à vol d'oiseau. À quelle distance est-il sur la carte ?", pts: 1 }, { label: "Sur une autre carte, " + Q(c2, "cm") + " représentent " + Q(k2, "km") + ". Quelle est son échelle ?", pts: 1 }],
        sol: ul(["1 cm sur la carte représente " + N(E) + " cm = " + N(E / 100000) + " km en réalité.", M(N(dm) + " \\cdot " + N(E) + " = " + N(dm * E)) + " cm = " + Q(real, "km") + " ; " + M(N(real) + " : 4 = " + N(real / 4)) + " h, environ " + dur(t) + ".", M(N(rk * 100000) + " : " + N(E) + " = " + N(mc)) + " cm.", M(N(k2) + u("km") + " = " + N(k2 * 100000) + u("cm")) + " ; " + M(N(k2 * 100000) + " : " + c2 + " = " + N(E2)) + " : échelle " + M(sc(E2)) + "."]),
        chk: [[Math.abs((mc * E) / 100000 - rk) < 1e-9, "inverse"]], vals: [real, mc, E2, t] }); },
    () => { const P = pk([240, 380, 520]), tva = 8.1, ttc = Math.round(P * 1.081 * 100) / 100, s = pk([15, 20, 30]), sold = r6(P * (1 - s / 100)), Qn = pk([150, 200, 250]), orig = Qn / 1.25, dbl = r6(P * 1.2 * 0.8);
      return X({ id: "pctvar", lv: 2, titre: "Prix et pourcentages",
        q: "Un vélo coûte " + chf(P) + " hors taxes. La TVA est de " + M("8{,}1\\,\\%") + ".",
        parts: [{ label: "Quel est son prix TVA comprise ? Par quel nombre multiplie-t-on ?", pts: 2 }, { label: "En solde, le prix hors taxes baisse de " + s + " %. Quel est le nouveau prix hors taxes ?", pts: 1 }, { label: "Après une hausse de 25 %, un casque coûte " + Qn + " CHF. Quel était son prix avant la hausse ?", pts: 2 }, { label: "Le prix hors taxes du vélo augmente de 20 %, puis baisse de 20 %. Revient-il à " + P + " CHF ? Calcule.", pts: 1 }],
        sol: ul([M(P + " \\cdot 1{,}081 \\approx " + Nk(ttc, 2)) + " CHF (100 % + 8,1 % = 108,1 %).", M(P + " \\cdot " + N(1 - s / 100) + " = " + N(sold)) + " CHF.", M(Qn + " : 1{,}25 = " + N(orig)) + " CHF (et non " + Qn + " − 25 %, car les 25 % portaient sur l'ancien prix).", M(P + " \\cdot 1{,}2 \\cdot 0{,}8 = " + P + " \\cdot 0{,}96 = " + N(dbl)) + " CHF : non, il a baissé de 4 %."]),
        chk: [[Math.abs(orig * 1.25 - Qn) < 1e-9, "inverse"], [dbl < P, "baisse"]], vals: [ttc, sold, orig, dbl] }); },
    () => { const p = pk([8, 10, 12, 15]), hz = pk([600, 800, 1200]), up = (p * hz) / 100, rp = 6, cm = pk([36, 45, 54]), lr = cm / rp; let A, B, pa, pb; do { A = [pk([84, 96, 105]), pk([1200, 1400, 1500])]; B = [pk([60, 72, 64]), pk([750, 800, 900])]; pa = (A[0] / A[1]) * 100; pb = (B[0] / B[1]) * 100; } while (Math.abs(pa - pb) < 0.5);
      return X({ id: "pente", lv: 2, titre: "Routes et rampes",
        q: "Une pente de " + M("p\\,\\%") + " signifie qu'on monte de " + M("p") + " m pour 100 m parcourus à l'horizontale.",
        parts: [{ label: "Un panneau indique une pente de " + p + " %. De combien de mètres monte-t-on sur " + hz + " m à l'horizontale ?", pts: 1 }, { label: "Une rampe pour fauteuil roulant ne doit pas dépasser 6 %. Quelle longueur horizontale faut-il pour monter une marche de " + cm + " cm ?", pts: 2 }, { label: "La route A monte de " + A[0] + " m sur " + N(A[1]) + " m à l'horizontale ; la route B monte de " + B[0] + " m sur " + B[1] + " m. Laquelle est la plus raide ?", pts: 2 }],
        sol: ul([M(p + "\\,\\% \\cdot " + hz + " = " + N(up)) + " m.", "6 cm pour 100 cm : " + M(cm + " : 6 \\cdot 100 = " + N((cm / 6) * 100)) + " cm = " + Q((cm / 6), "m") + ".", "A : " + M(A[0] + " : " + N(A[1]) + " = " + N(r6(A[0] / A[1]))) + " = " + N(r6(pa)) + " % ; B : " + M(B[0] + " : " + B[1] + " = " + N(r6(B[0] / B[1]))) + " = " + N(r6(pb)) + " %. La route " + (pa > pb ? "A" : "B") + " est la plus raide."]),
        chk: [[Math.abs(pa - pb) > 0.1, "comparaison"], [lr > 0, "rampe"]], vals: [up, cm / 6, pa, pb] }); },
    () => { const E = pk([50, 100]), a = pk([9, 8, 7.5]), b = pk([7, 6, 5.5]), ra = r6((a * E) / 100), rb = r6((b * E) / 100), Ar = r6(ra * rb), Ap = r6(a * b), k2 = E * E, A2 = pk([20, 24, 18]), ap2 = (A2 * 10000) / k2;
      return X({ id: "echelle", lv: 3, titre: "Le plan de l'appartement",
        q: "Sur un plan à l'échelle " + M(sc(E)) + ", une chambre est un rectangle de " + Q(a, "cm") + " sur " + Q(b, "cm") + ".",
        parts: [{ label: "Quelles sont les dimensions réelles de la chambre, en m ?", pts: 2 }, { label: "Calcule l'aire de la chambre sur le plan (en cm²) et en réalité (en m², puis en cm²).", pts: 2 }, { label: "Par combien les aires sont-elles multipliées ? Compare avec l'échelle.", pts: 1 }, { label: "Le salon mesure " + A2 + " m² en réalité. Quelle aire occupe-t-il sur le plan ?", pts: 1 }],
        sol: ul([M(N(a) + " \\cdot " + E + " = " + N(a * E)) + " cm = " + N(ra) + " m et " + M(N(b) + " \\cdot " + E + " = " + N(b * E)) + " cm = " + N(rb) + " m.", "Plan : " + M(N(a) + " \\cdot " + N(b) + " = " + N(Ap)) + " cm² ; réalité : " + M(N(ra) + " \\cdot " + N(rb) + " = " + N(Ar)) + " m² = " + N(Ar * 10000) + " cm².", M(N(Ar * 10000) + " : " + N(Ap) + " = " + N(k2) + " = " + E + "^2") + " : les longueurs sont multipliées par " + E + ", les aires par " + M(E + "^2") + ".", M(A2 + u("m^2") + " = " + N(A2 * 10000) + u("cm^2")) + " ; " + M(N(A2 * 10000) + " : " + N(k2) + " = " + N(ap2)) + " cm²."]),
        chk: [[Math.abs((Ar * 10000) / Ap - k2) < 1e-6, "rapport des aires"]], vals: [ra, rb, Ap, Ar, k2, ap2] }); },
  ];
  const RAISONP = [
    () => { const p = pk([8, 10, 12]), w = who();
      return X({ id: "pente", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " lit un panneau « " + p + " % » et dit : « sur 1 km à l'horizontale, la route monte de " + p + " m ».",
        parts: [{ label: "Quelle est son erreur ?", pts: 1 }, { label: "De combien la route monte-t-elle vraiment sur 1 km à l'horizontale ?", pts: 1 }, { label: "Quelle serait la pente d'une route qui monte de 1 m pour 1 m à l'horizontale ? Est-elle verticale ?", pts: 1 }],
        sol: ul([p + " % veut dire " + p + " m pour <b>100</b> m, pas pour 1000 m.", M(p + "\\,\\% \\cdot 1000 = " + p * 10) + " m.", "100 % ; elle n'est pas verticale : elle fait un angle de 45° avec l'horizontale."]),
        chk: [[p * 10 !== p, "x10"]], vals: [p * 10] }); },
    () => VF({ id: "pctvar" }, [
      () => { const P = pk([50, 80, 120]); return ["Une hausse de 20 % suivie d'une baisse de 20 % ramène au prix de départ.", false, P + " → " + N(P * 1.2) + " → " + N(r6(P * 0.96)) + " : on perd 4 %."]; },
      () => ["Une baisse de 50 % suivie d'une hausse de 100 % ramène au prix de départ.", true, M("0{,}5 \\cdot 2 = 1") + "."],
      () => ["Sur une carte au " + M(sc(25000)) + ", 4 cm représentent 1 km.", true, M("4 \\cdot 25\\text{'}000 = 100\\text{'}000") + " cm = 1 km."],
      () => ["Une pente de 100 % est verticale.", false, "100 % : on monte de 100 m pour 100 m à l'horizontale, soit un angle de 45°."],
      () => { const p = pk([15, 25, 40]); return ["Augmenter de " + p + " %, c'est multiplier par " + N(1 + p / 100) + ".", true, "100 % + " + p + " % = " + (100 + p) + " % = " + N(1 + p / 100) + "."]; },
    ]),
  ];
  RICH.prop10 = { ids: ["prop", "echelle", "pctvar", "pente"], label: "Proportionnalité (10e)", ex: EXP, raison: RAISONP, minutes: 45 };

  // ===================== 10e · 12. Figures planes (polygones réguliers) =====================
  const NAME = { 5: "pentagone", 6: "hexagone", 8: "octogone", 9: "ennéagone", 10: "décagone", 12: "dodécagone", 15: "pentadécagone", 18: "polygone à 18 côtés" };
  const polyFig = (n, lab) => { const cx = 150, cy = 85, r = 70, P = []; for (let k = 0; k < n; k++) { const a = -PI / 2 + (2 * PI * k) / n; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return svg(300, 175, pg(P, "f-shape") + ln(cx, cy, P[0][0], P[0][1], "f-accent", "stroke-dasharray=\"4 3\"") + ln(cx, cy, P[1][0], P[1][1], "f-accent", "stroke-dasharray=\"4 3\"") + "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"3\" class=\"f-dot\"/>" + tx((P[0][0] + P[1][0]) / 2 + 8, (P[0][1] + P[1][1]) / 2 - 4, lab, "f-txt", "start"), NAME[n] || "polygone"); };
  const EXPO = [
    () => { const n = pk([5, 8, 10, 12]), c = pk([4, 4.5, 6, 2.5]), ac = 360 / n, ai = 180 - ac;
      return X({ id: "polyreg", lv: 1, titre: "Le " + NAME[n] + " régulier",
        q: "Un " + NAME[n] + " régulier a " + n + " côtés de " + Q(c, "cm") + ". Son centre est relié à deux sommets voisins.", fig: polyFig(n, fmt(c) + " cm"),
        parts: [{ label: "Calcule l'angle au centre.", pts: 1 }, { label: "Calcule un angle intérieur du " + NAME[n] + ". Explique.", pts: 2 }, { label: "Calcule son périmètre.", pts: 1 }, { label: "Calcule la somme de ses angles intérieurs de deux façons.", pts: 1 }],
        sol: ul([M("360° : " + n + " = " + N(ac) + "°") + ".", "Le triangle centre-côté est isocèle ; ses angles à la base valent " + M("(180° - " + N(ac) + "°) : 2 = " + N(ai / 2) + "°") + " ; l'angle intérieur en vaut deux : " + M(N(ai) + "°") + ".", M(n + " \\cdot " + N(c) + " = " + N(r6(n * c))) + " cm.", M(n + " \\cdot " + N(ai) + "° = " + N(n * ai) + "°") + ", et aussi " + M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + "."]),
        chk: [[Math.abs(n * ai - (n - 2) * 180) < 1e-9, "somme"]], vals: [ac, ai, n * c, n * ai] }); },
    () => { const [ac, n1] = pk([[40, 9], [30, 12], [24, 15], [36, 10], [20, 18]]), [ai, n2] = pk([[140, 9], [150, 12], [144, 10], [156, 15], [160, 18]].filter((x) => x[1] !== n1)), [P, c, n3] = pk([[42, 3.5, 12], [63, 7, 9], [37.5, 2.5, 15], [72, 9, 8]]);
      return X({ id: "polyreg", lv: 2, titre: "Retrouve le polygone",
        q: "Dans chaque cas, on cherche le nombre de côtés d'un polygone régulier.",
        parts: [{ label: "Son angle au centre mesure " + M(ac + "°") + ".", pts: 1 }, { label: "Son angle intérieur mesure " + M(ai + "°") + ".", pts: 2 }, { label: "Son périmètre vaut " + Q(P, "cm") + " et un côté mesure " + Q(c, "cm") + ".", pts: 1 }, { label: "Un polygone régulier peut-il avoir un angle au centre de " + M("25°") + " ? Explique.", pts: 1 }],
        sol: ul([M("360 : " + ac + " = " + n1) + " côtés.", "Angle au centre : " + M("180° - " + ai + "° = " + (180 - ai) + "°") + ", puis " + M("360 : " + (180 - ai) + " = " + n2) + " côtés.", M(N(P) + " : " + N(c) + " = " + n3) + " côtés.", "Non : " + M("360 : 25 = 14{,}4") + " n'est pas un nombre entier de côtés."]),
        chk: [[360 / ac === n1 && 360 / (180 - ai) === n2 && Math.abs(P / c - n3) < 1e-9, "inverses"]], vals: [n1, n2, n3] }); },
    () => { const n = pk([6, 8, 10]), c = pk([2.4, 3, 3.6]), ap = Math.round((c / (2 * Math.tan(PI / n))) * 100) / 100, Ar = r6((n * c * ap) / 2), px = pk([85, 110, 95]);
      return X({ id: "polyreg", lv: 2, titre: "Le kiosque",
        q: "Le sol d'un kiosque à musique est un " + NAME[n] + " régulier de côté " + Q(c, "m") + ". La distance du centre au milieu d'un côté (l'apothème) mesure " + Q(ap, "m") + ".", fig: polyFig(n, fmt(c) + " m"),
        parts: [{ label: "En combien de triangles isocèles identiques peut-on découper le sol depuis le centre ? Quelle est l'aire d'un triangle ?", pts: 2 }, { label: "Calcule l'aire du sol.", pts: 1 }, { label: "Le revêtement coûte " + chf(px) + " le m². Quel est le prix (au franc) ?", pts: 1 }, { label: "On pose une guirlande tout autour. Quelle longueur faut-il ?", pts: 1 }],
        sol: ul([n + " triangles de base " + N(c) + " m et de hauteur " + N(ap) + " m : " + M("\\frac{" + N(c) + " \\cdot " + N(ap) + "}{2} = " + N(r6((c * ap) / 2))) + " m².", M(n + " \\cdot " + N(r6((c * ap) / 2)) + " = " + N(Ar)) + " m².", M(N(Ar) + " \\cdot " + px + " \\approx " + N(Math.round(Ar * px))) + " CHF.", M(n + " \\cdot " + N(c) + " = " + N(r6(n * c))) + " m."]),
        chk: [[ap > c / 2, "apothème"]], vals: [(c * ap) / 2, Ar, Ar * px, n * c] }); },
    () => { const L = sh([5, 7, 8, 9, 10, 12]).slice(0, 3).sort((a, b) => a - b), ai = (n) => 180 - 360 / n, tiles = (n) => Number.isInteger(360 / ai(n));
      return X({ id: "polyreg", lv: 3, titre: "Paver le sol",
        q: "Un carreleur veut couvrir un sol avec des carreaux en forme de polygones réguliers, sans trou ni chevauchement. Autour de chaque sommet, les angles des carreaux doivent faire exactement 360°.",
        parts: [{ label: "Calcule l'angle intérieur d'un triangle équilatéral, d'un carré et d'un hexagone régulier. Ces polygones peuvent-ils paver le sol seuls ? Explique.", pts: 2 }, { label: "Même question pour des polygones réguliers à " + L.join(", ") + " côtés.", pts: 2 }, { label: "Montre qu'on peut paver avec deux octogones réguliers et un carré autour de chaque sommet.", pts: 1 }, { label: "Deux pentagones réguliers et un troisième polygone régulier se rencontrent en un sommet. Combien de côtés a ce troisième polygone ?", pts: 1 }],
        sol: ul(["60°, 90°, 120° : " + M("6 \\cdot 60° = 4 \\cdot 90° = 3 \\cdot 120° = 360°") + " : oui pour les trois.", L.map((n) => n + " côtés : " + A(ai(n), 2) + "° ; " + M("360 : " + A(ai(n), 2) + (tiles(n) ? " = " + 360 / ai(n) : " \\approx " + A(360 / ai(n), 2))) + (tiles(n) ? " : oui" : " : non, ce n'est pas un nombre entier")).join(" ; ") + ".", M("2 \\cdot 135° + 90° = 360°") + ".", M("360° - 2 \\cdot 108° = 144°") + " ; " + M("180° - 144° = 36°") + " au centre, donc " + M("360 : 36 = 10") + " côtés : un décagone."]),
        chk: [[L.every((n) => !tiles(n)), "aucun ne pave seul"], [2 * ai(5) + ai(10) === 360, "décagone"]], vals: L.map(ai) }); },
  ];
  const RAISONPO = [
    () => VF({ id: "polyreg" }, [
      () => ["Un polygone dont tous les côtés ont la même longueur est régulier.", false, "Un losange (non carré) a quatre côtés égaux mais des angles différents."],
      () => ["Un carré est un polygone régulier.", true, "Côtés égaux et angles égaux (90°)."],
      () => ["Plus un polygone régulier a de côtés, plus ses angles intérieurs sont grands.", true, "L'angle au centre " + M("360° : n") + " diminue, donc " + M("180° - \\frac{360°}{n}") + " augmente."],
      () => ["Un polygone régulier peut avoir un angle intérieur de 100°.", false, "Il faudrait un angle au centre de 80° et " + M("360 : 80 = 4{,}5") + " côtés : impossible."],
      () => ["Tous les sommets d'un polygone régulier sont sur un même cercle.", true, "Ils sont tous à la même distance du centre."],
    ]),
    () => { const n = pk([5, 8, 9, 10, 12]), w = who();
      return X({ id: "polyreg", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " affirme : « l'angle intérieur d'un " + NAME[n] + " régulier vaut " + M("360° : " + n + " = " + N(360 / n) + "°") + " ».",
        parts: [{ label: "Quel angle " + w.n + " a-t-" + w.il + " calculé ?", pts: 1 }, { label: "Calcule l'angle intérieur. Contrôle avec la somme des angles.", pts: 2 }],
        sol: ul(["L'angle au centre.", M("180° - " + N(360 / n) + "° = " + N(180 - 360 / n) + "°") + " ; contrôle : " + M(n + " \\cdot " + N(180 - 360 / n) + "° = " + N(n * (180 - 360 / n)) + "° = (" + n + " - 2) \\cdot 180°") + "."]),
        chk: [[Math.abs(n * (180 - 360 / n) - (n - 2) * 180) < 1e-9, "somme"]], vals: [180 - 360 / n] }); },
  ];
  RICH.poly10 = { ids: ["polyreg"], label: "Figures planes (10e)", ex: EXPO, raison: RAISONPO, minutes: 45 };

  // ===================== 10e · 13. Transformations du plan (agrandissements, rotations) =====================
  const pt = (L, x, y) => M(L + "(" + N(x) + " \\,;\\, " + N(y) + ")");
  const nz = (a, b) => { let v; do v = R.int(a, b); while (Math.abs(v) < 2); return v; };
  const EXT = [
    () => { const n = pk([12, 16, 18, 20, 24]), a = 360 / n, k = R.int(3, n / 2 - 1), Tm = pk([12, 16, 20]), m = R.int(n / 2 + 1, n - 2);
      return X({ id: "rotation", lv: 1, titre: "La grande roue",
        q: "Une grande roue porte " + n + " cabines régulièrement espacées, numérotées de 1 à " + n + " dans le sens de rotation. Elle fait un tour complet en " + Tm + " minutes. Un billet coûte " + pk([8, 10, 12]) + " CHF.",
        parts: [{ label: "Quel est l'angle de la rotation qui amène chaque cabine à la place de la suivante ?", pts: 1 }, { label: "La roue tourne de " + M(N(k * a) + "°") + ". À la place de quelle cabine se trouve maintenant la cabine 1 ?", pts: 1 }, { label: "La cabine 1 est en bas. Combien de temps lui faut-il pour arriver tout en haut ? Pour faire un quart de tour ?", pts: 2 }, { label: "De quel angle la roue a-t-elle tourné quand la cabine 1 est à la place de la cabine " + m + " ?", pts: 1 }],
        sol: ul([M("360° : " + n + " = " + N(a) + "°") + ".", M(N(k * a) + " : " + N(a) + " = " + k) + " places : la cabine 1 est à la place de la cabine " + (1 + k) + ".", "Un demi-tour : " + M(Tm + " : 2 = " + Tm / 2) + " min ; un quart de tour : " + M(Tm + " : 4 = " + N(Tm / 4)) + " min. Le prix du billet ne sert à rien.", M((m - 1) + " \\cdot " + N(a) + "° = " + N((m - 1) * a) + "°") + "."]),
        chk: [[k * a < 360 && (m - 1) * a < 360, "angles"]], vals: [a, k * a, 1 + k, Tm / 2, Tm / 4, (m - 1) * a] }); },
    () => { const [Lr, k1, k2] = pk([[450, 18, 50], [450, 25, 90], [360, 24, 45], [360, 18, 90], [432, 18, 48]]), lm = Lr / k1, wm = pk([9, 10, 10.5]), wr = r6((wm * k1) / 100), l2 = Lr / k2;
      return X({ id: "agrand", lv: 2, titre: "La maquette",
        q: "Une voiture réelle mesure " + Q(Lr / 100, "m") + " de long. Un collectionneur en a une maquette à l'échelle " + M("1\\,:\\," + k1) + ".",
        parts: [{ label: "Quelle est la longueur de la maquette, en cm ?", pts: 1 }, { label: "La maquette a " + Q(wm, "cm") + " de large. Quelle est la largeur réelle de la voiture ?", pts: 1 }, { label: "Combien de fois plus de peinture faut-il pour la vraie voiture que pour la maquette ?", pts: 2 }, { label: "Une autre maquette de la même voiture mesure " + Q(l2, "cm") + ". Quelle est son échelle ?", pts: 1 }],
        sol: ul([M(Lr + " : " + k1 + " = " + N(lm)) + " cm.", M(N(wm) + " \\cdot " + k1 + " = " + N(wm * k1)) + " cm = " + Q(wr, "m") + ".", "Les longueurs sont multipliées par " + k1 + ", les aires par " + M(k1 + "^2 = " + k1 * k1) + " : " + k1 * k1 + " fois plus.", M(Lr + " : " + N(l2) + " = " + k2) + " : échelle " + M("1\\,:\\," + k2) + "."]),
        chk: [[Number.isInteger(lm * 2) && Math.abs(Lr / l2 - k2) < 1e-9, "échelles"]], vals: [lm, wr, k1 * k1, k2] }); },
    () => { let P; do P = [[nz(1, 5), nz(1, 4)], [nz(2, 5), nz(-3, 3)], [nz(-3, 3), nz(2, 5)]]; while (new Set(P.map((p) => p.join())).size < 3);
      const r90 = ([x, y]) => [-y, x], r180 = ([x, y]) => [-x, -y], I = P.map(r90), J = P.map(r180);
      return X({ id: "rotation", lv: 2, titre: "Quart de tour dans le repère",
        q: "Le triangle " + M("ABC") + " a pour sommets " + pt("A", ...P[0]) + ", " + pt("B", ...P[1]) + ", " + pt("C", ...P[2]) + ". On le fait tourner autour de l'origine " + M("O") + ".", fig: grid(-6, 6, -6, 6, [[...P[0], "A"], [...P[1], "B"], [...P[2], "C"]], [[P]]),
        parts: [{ label: "Construis l'image de " + M("A") + " par la rotation de centre " + M("O") + " de 90° dans le sens inverse des aiguilles d'une montre, et donne ses coordonnées.", pts: 1 }, { label: "Donne les coordonnées des images de " + M("B") + " et " + M("C") + ". Quelle règle observes-tu ?", pts: 2 }, { label: "Donne les coordonnées des images de " + M("A") + ", " + M("B") + ", " + M("C") + " par la rotation de 180°. À quelle autre transformation correspond-elle ?", pts: 2 }],
        sol: ul([pt("A'", ...I[0]) + ".", pt("B'", ...I[1]) + ", " + pt("C'", ...I[2]) + " : " + M("(x \\,;\\, y) \\to (-y \\,;\\, x)") + ".", pt("A''", ...J[0]) + ", " + pt("B''", ...J[1]) + ", " + pt("C''", ...J[2]) + " : c'est la symétrie de centre " + M("O") + " " + M("(x \\,;\\, y) \\to (-x \\,;\\, -y)") + "."]),
        chk: [[P.every((p, i) => r90(r90(p)).join() === J[i].join()), "deux quarts de tour"]], vals: [] }); },
    () => { const P = pk([24, 30, 36]), Ar = pk([32, 40, 45]), k = pk([1.5, 2.5, 3]), kr = pk([0.4, 0.6, 0.8]), m = pk([[6.25, 2.5], [2.25, 1.5], [9, 3], [1.44, 1.2]]);
      return X({ id: "agrand", lv: 3, titre: "Le logo",
        q: "Un logo a un périmètre de " + Q(P, "cm") + " et une aire de " + Q(Ar, "cm^2") + ".",
        parts: [{ label: "On l'agrandit avec le rapport " + N(k) + ". Calcule le nouveau périmètre et la nouvelle aire.", pts: 2 }, { label: "On le réduit avec le rapport " + N(kr) + ". Calcule le nouveau périmètre et la nouvelle aire.", pts: 2 }, { label: "Sur une affiche, l'aire du logo est multipliée par " + N(m[0]) + ". Par combien ses longueurs ont-elles été multipliées ?", pts: 1 }],
        sol: ul(["Périmètre " + M(P + " \\cdot " + N(k) + " = " + N(P * k)) + " cm ; aire " + M(Ar + " \\cdot " + N(k) + "^2 = " + Ar + " \\cdot " + N(k * k) + " = " + N(r6(Ar * k * k))) + " cm².", "Périmètre " + M(P + " \\cdot " + N(kr) + " = " + N(r6(P * kr))) + " cm ; aire " + M(Ar + " \\cdot " + N(r6(kr * kr)) + " = " + N(r6(Ar * kr * kr))) + " cm² (une réduction : rapport plus petit que 1).", "Par " + M(N(m[1])) + ", car " + M(N(m[1]) + "^2 = " + N(m[0])) + "."]),
        chk: [[Math.abs(m[1] * m[1] - m[0]) < 1e-9, "racine"]], vals: [P * k, Ar * k * k, P * kr, Ar * kr * kr, m[1]] }); },
  ];
  const RAISONT = [
    () => VF({ id: "agrand" }, [
      () => ["Une rotation de 180° est une symétrie centrale.", true, "Chaque point va de l'autre côté du centre, à la même distance."],
      () => { const k = pk([3, 4]); return ["Un agrandissement de rapport " + k + " multiplie l'aire par " + k + ".", false, "Il la multiplie par " + M(k + "^2 = " + k * k) + "."]; },
      () => ["Une rotation conserve les longueurs et les angles.", true, "La figure tourne sans se déformer."],
      () => ["Un agrandissement conserve les angles.", true, "La forme reste la même, seules les longueurs changent."],
      () => ["Une réduction a un rapport plus grand que 1.", false, "Son rapport est entre 0 et 1 (ex. 0,5)."],
      () => ["Quatre quarts de tour de suite ramènent la figure à sa place.", true, M("4 \\cdot 90° = 360°") + "."],
    ]),
    () => { const a = nz(2, 6), b = nz(2, 6), w = who();
      return X({ id: "rotation", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " fait tourner " + pt("A", a, b) + " d'un quart de tour (90°) autour de " + M("O") + ", dans le sens inverse des aiguilles d'une montre, et obtient " + pt("A'", b, -a) + ".",
        parts: [{ label: "Dans quel sens " + w.n + " a-t-" + w.il + " tourné ?", pts: 1 }, { label: "Donne la bonne image.", pts: 1 }],
        sol: ul(["Dans le sens des aiguilles d'une montre : " + M("(x \\,;\\, y) \\to (y \\,;\\, -x)") + ".", pt("A'", -b, a) + " (règle " + M("(x \\,;\\, y) \\to (-y \\,;\\, x)") + ")."]),
        chk: [[!(b === -b && -a === a), "différent"]], vals: [-b, a] }); },
  ];
  RICH.transf10 = { ids: ["agrand", "rotation"], label: "Transformations du plan (10e)", ex: EXT, raison: RAISONT, minutes: 45 };
})();

// @paquet 10s — banques réservées à la 10e (grades: [10] : RICH.litt10, RICH.eq10, RICH.pyth10), chargées par la 10e seule
// (29.11, /entretien poids, build.py) : invisibles pour toute autre classe (richChapter, src/riche.js). Même IIFE qu'avant,
// coupée ici : les outils (RICHU, sg) sont redéclarés.
(function () {
  const { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, X, ul, who, tab, VF, hm, dur, fmt, svg, tx, ln, pg, grid } = RICHU;
  const sg = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  // ===================== 10e · 7. Calcul littéral (28.11, nickel 10e) =====================
  // Modelé sur le MER 10e (FA150 « Droit au but » : programmes de calcul à prouver ; FA162 « Faire le mur » ; FA172 ;
  // FA174 « Sont-elles équivalentes ? » ; FA177 « Des petits carreaux » ; QSJ p. 107), au programme de 10e du plan de
  // cheminement : conventions, expressions équivalentes (contre-exemple), substitution avec relatifs, élaboration,
  // réduire, × de monômes, SIMPLE distributivité (pas de double distributivité, d'identités ni de factorisation : 11e).
  // Avant le 28.11, le sujet de 10e tirait la banque de 11e (RICH.litt11 : jardin (x + a)(x + b), identités, factoriser).
  const cxT = (a, v = "x") => (a === 1 ? v : a === -1 ? "-" + v : N(a) + v); /* coefficient devant une lettre (TeX) */
  const lin = (a, b, v = "x") => cxT(a, v) + (b < 0 ? " - " + N(-b) : b > 0 ? " + " + N(b) : ""); /* ax + b (TeX) */
  const linP = (a, b, v = "x") => lin(a, b, v).replace(/\{,\}/g, ",").replace(/-/g, "−"); /* texte simple (figures) */
  const rect = (x, y, w, h, cls) => pg([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cls);
  const EXL10 = [
    // Le mur de briques (MER FA162) : réduire, valeur, question inverse
    () => { let B, Nw, T2; do { B = [0, 1, 2].map(() => [pk([2, 3, 4, 5, -2, -3]), pk([-7, -5, -4, -2, 3, 5, 6, 8])]); Nw = [pk([2, 3, 4, -1, 5]), pk([-6, -3, 2, 4, 7])]; } while (B[0][0] + 2 * B[1][0] + B[2][0] === 0 || B[0][1] + 2 * B[1][1] + B[2][1] === 0 || (Nw[0] === B[1][0] && Nw[1] === B[1][1]));
      const M1 = [B[0][0] + B[1][0], B[0][1] + B[1][1]], M2 = [B[1][0] + B[2][0], B[1][1] + B[2][1]], T = [M1[0] + M2[0], M1[1] + M2[1]], x0 = pk([-2, -3, -4]), vT = T[0] * x0 + T[1];
      T2 = [B[0][0] + 2 * Nw[0] + B[2][0], B[0][1] + 2 * Nw[1] + B[2][1]];
      const W = 300, H = 112, b = (i, j, s, cls) => rect(10 + j * 93 + i * 46.5, 10 + (2 - i) * 32, 93, 32, cls) + tx(10 + j * 93 + i * 46.5 + 46.5, 10 + (2 - i) * 32 + 21, s, "f-txt", "middle", 13);
      const fig = svg(W, H, b(0, 0, linP(...B[0]), "f-shape2") + b(0, 1, linP(...B[1]), "f-shape2") + b(0, 2, linP(...B[2]), "f-shape2") + b(1, 0, "?", "f-soft") + b(1, 1, "?", "f-soft") + b(2, 0, "?", "f-soft"), "mur de six briques : trois en bas, deux au milieu, une au sommet");
      return X({ id: "reduire", lv: 1, titre: "Le mur de briques",
        q: "Dans ce mur, chaque brique contient la <b>somme</b> des deux briques sur lesquelles elle repose. Écris chaque résultat sous forme réduite." + fig,
        parts: [{ label: "Écris les deux briques du milieu.", pts: 2 }, { label: "Écris la brique du sommet.", pts: 1 }, { label: "Calcule la brique du sommet pour " + M("x = " + x0) + ". Vérifie en remplaçant " + M("x") + " par " + M(x0) + " dans les trois briques du bas.", pts: 2 },
          { label: "On change seulement la brique du milieu, en bas. Le sommet devient " + M(lin(...T2)) + ". Quelle expression a-t-on mise dans cette brique ?", pts: 2 }],
        sol: ul([M("(" + lin(...B[0]) + ") + (" + lin(...B[1]) + ") = " + lin(...M1)) + " et " + M("(" + lin(...B[1]) + ") + (" + lin(...B[2]) + ") = " + lin(...M2)) + ".",
          M("(" + lin(...M1) + ") + (" + lin(...M2) + ") = " + lin(...T)) + " (la brique du milieu, en bas, compte deux fois).",
          M(N(T[0]) + " \\cdot (" + x0 + ")" + (T[1] < 0 ? " - " + -T[1] : " + " + T[1]) + " = " + vT) + ". En bas, pour " + M("x = " + x0) + " : " + B.map((v) => M(N(v[0] * x0 + v[1]))).join(", ") + ", et " + M(N(B[0][0] * x0 + B[0][1]) + " + 2 \\cdot (" + N(B[1][0] * x0 + B[1][1]) + ") + (" + N(B[2][0] * x0 + B[2][1]) + ") = " + vT) + " ✓.",
          "Sommet = brique de gauche + 2 · brique du milieu + brique de droite. Donc 2 · brique du milieu " + M("= (" + lin(...T2) + ") - (" + lin(...B[0]) + ") - (" + lin(...B[2]) + ") = " + lin(2 * Nw[0], 2 * Nw[1])) + ", et la brique vaut " + M(lin(...Nw)) + "."]),
        chk: [[vT === B[0][0] * x0 + B[0][1] + 2 * (B[1][0] * x0 + B[1][1]) + B[2][0] * x0 + B[2][1], "deux calculs"], [T2[0] - B[0][0] - B[2][0] === 2 * Nw[0] && T2[1] - B[0][1] - B[2][1] === 2 * Nw[1], "inverse"]],
        vals: [T[0], T[1], vT].filter((v) => Math.abs(v) > 1) }); },
    // Les carreaux du bord (MER FA177) : élaborer, expressions équivalentes, question inverse
    () => { const n = pk([5, 6]), big = pk([20, 25, 40]), n0 = pk([12, 15, 18]), C0 = 4 * n0 - 4, no = pk([50, 70, 90]);
      const s = 22, fig = svg(n * s + 20, n * s + 20, Array.from({ length: n * n }, (_, k) => { const i = k % n, j = Math.floor(k / n), edge = i === 0 || j === 0 || i === n - 1 || j === n - 1; return rect(10 + i * s, 10 + j * s, s, s, edge ? "f-fill2" : "f-soft"); }).join(""), "carré de " + n + " sur " + n + " carreaux, les carreaux du bord colorés");
      return X({ id: "litelab", lv: 2, titre: "Les carreaux du bord",
        q: "On pave un carré de " + M("n") + " carreaux sur " + M("n") + " carreaux, et on colore les carreaux du bord (ici " + M("n = " + n) + ")." + fig,
        parts: [{ label: "Combien de carreaux sont colorés pour " + M("n = " + n) + " ? Et pour " + M("n = 10") + " ?", pts: 2 },
          { label: "Pour le nombre de carreaux colorés, Léa propose " + M("4n - 4") + ", Noé " + M("4(n - 1)") + ", Sam " + M("2n + 2(n - 2)") + " et Yanis " + M("4n") + ". Lesquelles de ces expressions sont justes ? Justifie en réduisant, et donne un contre-exemple pour celle qui est fausse.", pts: 3 },
          { label: "Combien de carreaux sont colorés pour un carré de " + M(big) + " sur " + M(big) + " ?", pts: 1 },
          { label: "Un carré a " + M(C0) + " carreaux colorés. Combien de carreaux a-t-il de côté ? Peut-on en avoir exactement " + M(no) + " ? Explique.", pts: 2 }],
        sol: ul([M("n = " + n) + " : " + M(4 * n - 4) + " carreaux ; " + M("n = 10") + " : 36 carreaux (les 4 coins ne se comptent qu'une fois).",
          "Léa, Noé et Sam ont raison : " + M("4(n - 1) = 4n - 4") + " et " + M("2n + 2(n - 2) = 2n + 2n - 4 = 4n - 4") + " (deux côtés entiers, plus deux côtés sans leurs coins). Yanis a tort : il compte les coins deux fois ; contre-exemple " + M("n = " + n) + " : " + M(4 * n) + " au lieu de " + M(4 * n - 4) + ".",
          M("4 \\cdot " + big + " - 4 = " + (4 * big - 4)) + " carreaux.",
          M("4n - 4 = " + C0) + " : " + M("4n = " + (C0 + 4)) + ", " + M("n = " + n0) + " carreaux de côté. " + M(no + 4 + " : 4 = " + N((no + 4) / 4)) + " n'est pas un nombre entier : impossible d'avoir exactement " + no + " carreaux colorés."]),
        chk: [[(no + 4) % 4 !== 0, "impossible"], [4 * n0 - 4 === C0, "inverse"]], vals: [4 * n - 4, 36, 4 * big - 4, n0] }); },
    // Droit au but (MER FA150) : programme de calcul à prouver
    () => { let m, a, t; do { m = pk([3, 4, 5]); a = R.int(2, 9); t = pk([4, -3, 7]); } while (Math.abs(t + a) < 2);
      return X({ id: "distrib", lv: 2, titre: "Le programme de calcul",
        q: "Programme : « Choisis un nombre. Ajoute " + a + ". Multiplie le résultat par " + m + ". Retranche le nombre choisi. Retranche " + m * a + ". Divise par " + (m - 1) + ". »",
        parts: [{ label: "Applique le programme à " + M(t) + ", puis à " + M("2{,}5") + ". Que constates-tu ?", pts: 2 },
          { label: "On appelle " + M("x") + " le nombre choisi. Écris le résultat de chaque étape à l'aide de " + M("x") + ".", pts: 2 },
          { label: "Prouve que ta constatation est vraie pour tous les nombres (développe, puis réduis).", pts: 2 },
          { label: "Change la dernière étape pour que le programme donne toujours le double du nombre choisi.", pts: 1 }],
        sol: ul([M(t) + " → " + M(N(t + a)) + " → " + M(N(m * (t + a))) + " → " + M(N(m * (t + a) - t)) + " → " + M(N(m * (t + a) - t - m * a)) + " → " + M(N(t)) + " ; " + M("2{,}5") + " donne " + M("2{,}5") + " : on retrouve le nombre choisi.",
          M("x \\to x + " + a + " \\to " + m + "(x + " + a + ") \\to " + m + "(x + " + a + ") - x \\to " + m + "(x + " + a + ") - x - " + m * a + " \\to \\frac{" + m + "(x + " + a + ") - x - " + m * a + "}{" + (m - 1) + "}") + ".",
          M(m + "(x + " + a + ") - x - " + m * a + " = " + m + "x + " + m * a + " - x - " + m * a + " = " + (m - 1) + "x") + ", et " + M((m - 1) + "x : " + (m - 1) + " = x") + " : c'est vrai pour tout " + M("x") + " (une preuve, pas seulement des exemples).",
          "Par exemple « Divise par " + (m - 1) + ", puis multiplie par 2 »" + (m === 3 ? " (ou simplement : « Ne divise pas » : " + M("2x") + ")" : "") + "."]),
        chk: [[m * (t + a) - t - m * a === (m - 1) * t, "preuve"]], vals: [t + a, m * (t + a), m * a, m - 1] }); },
    // Deux tarifs de taxi : substitution avec décimaux, différence réduite, égalité
    () => { let d, k0, k2; do { d = pk([0.2, 0.25, 0.4, 0.5]); k0 = pk([4, 5, 6, 8, 10]); k2 = pk([15, 20, 25]); } while (Math.abs(Math.abs(d * (k2 - k0)) - 1) < 1e-9);
      const q = pk([2.6, 2.8, 3]), a0 = pk([3.5, 4, 5, 6.5]), p = r6(q + d), b0 = r6(a0 + d * k0), k1 = pk([2, 3]);
      const A1 = r6(a0 + p * k1), B1 = r6(b0 + q * k1), D = (k) => r6(a0 - b0 + d * k);
      return X({ id: "valnum", lv: 2, titre: "Deux taxis",
        q: "Dans une ville, deux compagnies de taxis calculent le prix d'une course de " + M("k") + " km avec les formules " + M("A = " + N(a0) + " + " + N(p) + "k") + " et " + M("B = " + N(b0) + " + " + N(q) + "k") + " (en CHF).",
        parts: [{ label: "Calcule le prix d'une course de " + Q(k1, "km") + " avec chaque compagnie.", pts: 2 },
          { label: "Écris la différence " + M("A - B") + " sous forme réduite.", pts: 2 },
          { label: "Pour quelle distance les deux prix sont-ils égaux ?", pts: 1 },
          { label: "Inès affirme : « Pour une course de " + k2 + " km, la compagnie A est la moins chère. » A-t-elle raison ? Justifie avec " + M("A - B") + ".", pts: 1 }],
        sol: ul(["A : " + M(N(a0) + " + " + N(p) + " \\cdot " + k1 + " = " + Nk(A1, 2)) + " CHF ; B : " + M(N(b0) + " + " + N(q) + " \\cdot " + k1 + " = " + Nk(B1, 2)) + " CHF.",
          M("A - B = " + N(a0) + " + " + N(p) + "k - " + N(b0) + " - " + N(q) + "k = " + N(d) + "k - " + N(r6(b0 - a0))) + " (attention : le « − » porte sur les deux termes de B).",
          M(N(d) + "k - " + N(r6(b0 - a0)) + " = 0") + " pour " + M("k = " + N(r6(b0 - a0)) + " : " + N(d) + " = " + k0) + " km.",
          "Pour " + M("k = " + k2) + " : " + M("A - B = " + N(d) + " \\cdot " + k2 + " - " + N(r6(b0 - a0)) + " = " + N(D(k2))) + " CHF > 0 : A est plus chère. Inès a tort (A n'est moins chère que pour les courses de moins de " + k0 + " km)."]),
        chk: [[Math.abs(D(k0)) < 1e-9, "égalité"], [D(k2) > 0 && D(k1) < 0, "signes"], [k2 > k0 && k1 < k0, "ordre"]], vals: [A1, B1, d, k0, D(k2)] }); },
    // La boîte sans couvercle : monômes (volume, aire de carton, agrandissement)
    () => { const [a, b, c] = sh(pk([[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5]])), V = a * b * c, S = a * b + 2 * a * c + 2 * b * c, x1 = pk([1.5, 2.5, 0.5]), w = who();
      return X({ id: "monomes", lv: 3, titre: "La boîte sans couvercle",
        q: "Une boîte en carton, sans couvercle, a la forme d'un pavé droit. Son fond mesure " + M(a + "x") + " cm sur " + M(b + "x") + " cm et sa hauteur est de " + M(c + "x") + " cm.",
        parts: [{ label: "Écris son volume sous la forme d'un monôme.", pts: 1 },
          { label: "Écris l'aire de carton utilisée (le fond et les quatre côtés) sous la forme d'un monôme.", pts: 2 },
          { label: w.n + " écrit : « l'aire de carton vaut " + M(a * b * c + "x^3") + " ». Explique son erreur.", pts: 1 },
          { label: "Calcule le volume et l'aire de carton pour " + M("x = " + N(x1)) + ". Si " + M("x") + " double, par combien le volume est-il multiplié ? Et l'aire ?", pts: 2 }],
        sol: ul([M(a + "x \\cdot " + b + "x \\cdot " + c + "x = " + V + "x^3") + " cm³.",
          "Fond " + M(a + "x \\cdot " + b + "x = " + a * b + "x^2") + ", deux côtés " + M("2 \\cdot " + a + "x \\cdot " + c + "x = " + 2 * a * c + "x^2") + ", deux côtés " + M("2 \\cdot " + b + "x \\cdot " + c + "x = " + 2 * b * c + "x^2") + " : en tout " + M(S + "x^2") + " cm² (monômes semblables : on additionne les coefficients).",
          w.n + " a multiplié les trois dimensions : c'est le volume. Une aire s'exprime en cm², avec " + M("x^2") + " : on additionne les aires des faces.",
          "Volume : " + M(V + " \\cdot " + N(x1) + "^3 = " + V + " \\cdot " + N(r6(x1 ** 3)) + " = " + N(r6(V * x1 ** 3))) + " cm³ ; aire : " + M(S + " \\cdot " + N(r6(x1 * x1)) + " = " + N(r6(S * x1 * x1))) + " cm². Si " + M("x") + " double : " + M("(2x)^3 = 8x^3") + ", volume × 8 ; " + M("(2x)^2 = 4x^2") + ", aire × 4."]),
        chk: [[S !== V, "aire ≠ volume"]], vals: [V, S, r6(V * x1 ** 3), r6(S * x1 * x1), 8] }); },
  ];
  const RAISONL10 = [
    // Trouve l'erreur : signe devant une parenthèse
    () => { const a = R.int(2, 6), b = R.int(2, 7), c = R.int(2, 9), d = R.int(5, 9), e = R.int(2, d - 2), f = R.int(2, 9), w = who();
      return X({ id: "distrib", lv: 1, titre: "Trouve l'erreur",
        q: w.n + " a développé et réduit deux expressions : " + ul([M("-" + a + "(" + b + "x - " + c + ") = -" + a * b + "x - " + a * c), M(d + "x - (" + e + "x - " + f + ") = " + (d - e) + "x - " + f)]).replace(/<ol type="a" class="mock-parts">/, "<ol class=\"mock-parts\">"),
        parts: [{ label: "Explique l'erreur de " + w.n + " dans chaque calcul.", pts: 2 }, { label: "Corrige les deux calculs.", pts: 2 }, { label: "Vérifie ta correction du premier calcul en remplaçant " + M("x") + " par 2 des deux côtés.", pts: 1 }],
        sol: ul(["Premier : " + M("-" + a + " \\cdot (-" + c + ") = +" + a * c) + " (moins par moins donne plus). Second : le « − » devant la parenthèse change le signe de <b>tous</b> les termes : " + M("-(-" + f + ") = +" + f) + ".",
          M("-" + a + "(" + b + "x - " + c + ") = -" + a * b + "x + " + a * c) + " ; " + M(d + "x - " + e + "x + " + f + " = " + (d - e) + "x + " + f) + ".",
          "Gauche : " + M("-" + a + " \\cdot (" + 2 * b + " - " + c + ") = " + -a * (2 * b - c)) + " ; droite : " + M("-" + 2 * a * b + " + " + a * c + " = " + (-2 * a * b + a * c)) + " ✓."]),
        chk: [[-a * (2 * b - c) === -2 * a * b + a * c, "vérification"], [d - e >= 2, "réduit"]], vals: [a * c, d - e, f].filter((v) => v > 1) }); },
    // Vrai ou faux ? (conventions, monômes, équivalence, contre-exemple)
    () => VF({ id: "litconv", titre: "Vrai ou faux ? Justifie" }, [
      () => { const v = pk([2, 3, 4]), k = pk([3, 5]); return ["Pour " + M("x = -" + v) + ", " + M(k + "x^2") + " vaut " + M(N(k * k * v * v)) + ".", false, M(k + " \\cdot (-" + v + ")^2 = " + k + " \\cdot " + v * v + " = " + k * v * v) + " : le carré ne porte que sur " + M("x") + " ; " + M(N(k * k * v * v)) + " serait " + M("(" + k + "x)^2") + "."]; },
      () => ["« " + M("a \\cdot a = 2a") + " »", false, M("a \\cdot a = a^2") + " ; contre-exemple " + M("a = 3") + " : 9 et 6."],
      () => { const p = pk([2, 3, 4]), q = pk([5, 6, 7]); return [M(p + "x + " + q + "x^2 = " + (p + q) + "x^3"), false, "Les termes " + M(p + "x") + " et " + M(q + "x^2") + " ne sont pas semblables : on ne peut pas les additionner. Contre-exemple " + M("x = 2") + " : " + M(p + " \\cdot 2 + " + q + " \\cdot 4 = " + (2 * p + 4 * q)) + ", mais " + M((p + q) + " \\cdot 8 = " + 8 * (p + q)) + "."]; },
      () => [M("-x^2") + " est négatif ou nul pour tous les nombres " + M("x") + ".", true, M("x^2 \\ge 0") + ", donc " + M("-x^2 = -(x^2) \\le 0") + " ; par exemple " + M("x = -3") + " : " + M("-9") + "."],
      () => { const k = pk([2, 3]); return [M("(" + k + "x)^3 = " + k + "x^3"), false, M("(" + k + "x)^3 = " + k + "x \\cdot " + k + "x \\cdot " + k + "x = " + k ** 3 + "x^3") + " : le coefficient aussi est au cube."]; },
      () => { let p, q, r, s; do { p = R.int(2, 6); q = R.int(2, 6); r = R.int(2, 5); s = R.int(1, 6); } while (p === r); return [M(p + "(x - " + q + ") - " + r + "(x + " + s + ") = " + lin(p - r, -(p * q + r * s))), true, M(p + "x - " + p * q + " - " + r + "x - " + r * s + " = " + lin(p - r, -(p * q + r * s))) + " : les deux côtés ont la même forme réduite."]; },
      () => ["« " + M("(a + b)^2 = a^2 + b^2") + " pour tous les nombres " + M("a") + " et " + M("b") + " »", false, "Contre-exemple " + M("a = 2") + ", " + M("b = 3") + " : " + M("(2 + 3)^2 = 25") + " mais " + M("2^2 + 3^2 = 13") + ". Un seul contre-exemple suffit."],
    ]),
    // Sont-elles équivalentes ? (MER FA174, E10-7-3)
    () => { let p, q, r, s; do { p = R.int(3, 6); q = R.int(2, 5); r = R.int(2, 7); s = R.int(2, 6); } while (p === r || Math.abs(p - r) === 1);
      const A = p - r, B = -p * q - r * s, ok1 = lin(A, B), wrong1 = lin(A, -p * q + r * s), wrong2 = lin(A, -q - s), ok2 = p + "x - " + p * q + " - " + r + "x - " + r * s, L = sh([[ok1, true], [wrong1, false], [wrong2, false], [ok2, true]]).map((l, i) => [String(i + 1)].concat(l)), xv = 1;
      const bad = L.find((l) => !l[2]), vBad = bad[1] === wrong1 ? A * xv - p * q + r * s : A * xv - q - s, vE = A * xv + B;
      return X({ id: "litconv", lv: 2, titre: "Sont-elles équivalentes ?",
        q: "On considère " + M("E = " + p + "(x - " + q + ") - " + r + "(x + " + s + ")") + " et quatre expressions : " + L.map((l) => "(" + l[0] + ") " + M(l[1])).join(" ; ") + ".",
        parts: [{ label: "Développe et réduis " + M("E") + ".", pts: 2 }, { label: "Lesquelles des quatre expressions sont égales à " + M("E") + " pour toutes les valeurs de " + M("x") + " ?", pts: 1 }, { label: "Pour l'expression (" + bad[0] + "), montre par un contre-exemple qu'elle n'est pas équivalente à " + M("E") + ".", pts: 1 }],
        sol: ul([M("E = " + p + "x - " + p * q + " - " + r + "x - " + r * s + " = " + ok1) + ".", "(" + L.filter((l) => l[2]).map((l) => l[0]).sort().join(") et (") + ") : la forme réduite et la forme développée non réduite.", "Pour " + M("x = 1") + " : " + M("E = " + vE) + ", mais l'expression (" + bad[0] + ") vaut " + M(vBad) + " (une valeur suffit)."]),
        chk: [[vBad !== vE, "contre-exemple"], [wrong1 !== ok1 && wrong2 !== ok1, "distinctes"]], vals: [A, B].filter((v) => Math.abs(v) > 1) }); },
    // Deux méthodes (substituer ou réduire d'abord) : une expression qui ne dépend pas de x
    () => { let a, b, c, d, K; do { a = R.int(2, 5); b = R.int(2, 5); c = R.int(1, 9); d = R.int(1, 9); K = -a * c + b * d; } while (a === b || Math.abs(K) < 2);
      const xs = pk(["17{,}3", "-2{,}75", "125"]);
      return X({ id: "valnum", lv: 2, titre: "Deux méthodes",
        q: "On veut calculer " + M("E = " + a + "(" + b + "x - " + c + ") - " + b + "(" + a + "x - " + d + ")") + " pour " + M("x = " + xs) + ". Léa remplace tout de suite " + M("x") + " par " + M(xs) + ". Noé développe et réduit d'abord.",
        parts: [{ label: "Fais le calcul de Noé : développe et réduis " + M("E") + ".", pts: 2 }, { label: "Que vaut " + M("E") + " pour " + M("x = " + xs) + " ? Et pour " + M("x = -40") + " ?", pts: 1 }, { label: "Quelle méthode est la plus rapide ici ? Explique pourquoi la valeur ne dépend pas de " + M("x") + ".", pts: 1 }],
        sol: ul([M(a * b + "x - " + a * c + " - " + a * b + "x + " + b * d + " = " + K) + ".", M("E = " + K) + " dans les deux cas.", "La méthode de Noé : les termes en " + M("x") + " s'annulent (" + M(a * b + "x - " + a * b + "x = 0") + "), il reste le nombre " + M(K) + " pour toute valeur de " + M("x") + "."]),
        chk: [[a * (b * 3 - c) - b * (a * 3 - d) === K, "constante"]], vals: [a * b, K] }); },
    // Trouve l'erreur : monômes
    () => { const p = R.int(2, 6), q = R.int(3, 7), m = R.int(2, 4), n = R.int(3, 5), k = R.int(2, 4), w = who();
      return X({ id: "monomes", lv: 1, titre: "Trouve l'erreur",
        q: w.n + " a écrit : " + M(p + "x \\cdot " + q + "x = " + p * q + "x") + " ; " + M("x^{" + m + "} \\cdot x^{" + n + "} = x^{" + m * n + "}") + " ; " + M("(-" + k + "x)^2 = -" + k * k + "x^2") + ".",
        parts: [{ label: "Explique chaque erreur.", pts: 2 }, { label: "Écris les trois bons résultats.", pts: 2 }],
        sol: ul([M("x \\cdot x = x^2") + ", pas " + M("x") + " ; on additionne les exposants (" + m + " + " + n + "), on ne les multiplie pas ; " + M("(-" + k + "x)^2 = (-" + k + "x) \\cdot (-" + k + "x)") + " : moins par moins donne plus.", M(p * q + "x^2") + " ; " + M("x^{" + (m + n) + "}") + " ; " + M(k * k + "x^2") + "."]),
        chk: [[m + n !== m * n, "exposants"]], vals: [p * q, m + n, k * k] }); },
  ];
  /* grades : banque réservée à la 10e (richChapter, src/riche.js) — les ids sont aussi ceux de la 11e (RICH.litt11). */
  RICH.litt10 = { ids: ["litelab", "valnum", "reduire", "monomes", "distrib", "litconv"], label: "Calcul littéral (10e)", ex: EXL10, raison: RAISONL10, minutes: 45, grades: [10] };
  // ===================== 10e · 9. Équations (28.11, nickel 10e) =====================
  // Modelé sur le MER 10e (ch. 7 10FAC : FA192 « À tester », FA196 « Équivalentes, mais comment ? », FA198–FA200 (dont
  // équations impossibles et indéterminées), FA201 « Cherche la bonne », FA205 « Le prix du billet », FA207 « Trouve la
  // bonne », FA208–FA209 angles et côtés, FA216 « Les moutons », FA218–FA219 têtes et pattes, billets) et l'étalon
  // E10-9-1 (niveau_910.md), modelé et jamais recopié. Au programme de 10e : 1er degré, parenthèses à SIMPLE
  // distributivité, fractions, mise en équation ; vérifier une solution (aussi avec x², comme FA192). Rien de 11e :
  // ni 2e degré à résoudre, ni double distributivité, ni formules à transformer. Avant le 28.11, le sujet de 10e tirait
  // la banque de 1re Collège (RICH.eq1c : 2e degré, bicarrées, racines).
  const EXE10 = [
    // Le prix du billet (MER FA205) : même somme au départ, équation à x des deux côtés, solution décimale
    () => { let a, b, p, r2; do { a = pk([2, 3, 4]); b = a + pk([2, 3]); p = pk([12.5, 14.5, 15.5, 17.5, 18.5, 21.5]); r2 = pk([6, 8, 9.5, 11, 12.5]); } while (r2 >= p);
      const r1 = r6(r2 + (b - a) * p), S = r6(a * p + r1), w1 = who(), w2 = who(w1.n), ev = pk(["billets pour le match de hockey", "places pour le concert", "billets pour le spectacle de cirque"]);
      return X({ id: "probeq", lv: 1, titre: "Le prix du billet",
        q: w1.n + " et " + w2.n + " ont la même somme d'argent. " + w1.n + " achète " + a + " " + ev + " et il lui reste " + chf(r1) + ". " + w2.n + " en achète " + b + ", au même prix, et il lui reste " + chf(r2) + ".",
        parts: [{ label: "On appelle " + M("x") + " le prix d'un billet, en CHF. Écris, en fonction de " + M("x") + ", la somme que chacun avait au départ.", pts: 2 },
          { label: "Écris une équation, puis résous-la.", pts: 2 }, { label: "Quelle somme chacun avait-il au départ ? Vérifie avec les deux achats.", pts: 1 },
          { label: w2.n + " peut-" + w2.il + " encore acheter un billet ? Explique.", pts: 1 }],
        sol: ul([w1.n + " : " + M(a + "x + " + N(r1)) + " ; " + w2.n + " : " + M(b + "x + " + N(r2)) + ".",
          M(a + "x + " + N(r1) + " = " + b + "x + " + N(r2)) + " ; on soustrait " + M(a + "x") + " et " + M(N(r2)) + " des deux membres : " + M(N(r6(r1 - r2)) + " = " + (b - a) + "x") + ", donc " + M("x = " + N(r6(r1 - r2)) + " : " + (b - a) + " = " + N(p)) + ". Un billet coûte " + chf(p) + ".",
          M(a + " \\cdot " + N(p) + " + " + N(r1) + " = " + N(S)) + " CHF et " + M(b + " \\cdot " + N(p) + " + " + N(r2) + " = " + N(S)) + " CHF ✓.",
          "Non : il lui reste " + chf(r2) + ", moins que le prix d'un billet (" + chf(p) + ")."]),
        chk: [[Math.abs(b * p + r2 - S) < 1e-9, "même somme"], [r2 < p, "reste"]], vals: [p, S, r1] }); },
    // Têtes et pattes, pièces, billets (MER FA218, FA219) : l'autre quantité = n − x, distributivité avec un « − »
    () => { const C = pk([
        { q: (n, T) => "Dans une ferme, on compte " + n + " têtes et " + T + " pattes : il n'y a que des poules et des lapins.", A: "poules", B: "lapins", a: 2, b: 4, n: [14, 30] },
        { q: (n, T) => "Une tirelire contient " + n + " pièces : des pièces de 2 CHF et des pièces de 5 CHF, pour un total de " + T + " CHF.", A: "pièces de 2 CHF", B: "pièces de 5 CHF", a: 2, b: 5, n: [18, 36] },
        { q: (n, T) => "Une caisse contient " + n + " billets de 10 CHF et de 50 CHF, pour un total de " + N(T) + " CHF.", A: "billets de 10 CHF", B: "billets de 50 CHF", a: 10, b: 50, n: [16, 40] }]);
      const n = R.int(C.n[0], C.n[1]), x = R.int(3, n - 3), T = C.a * x + C.b * (n - x), w = who(), D = C.b - C.a;
      return X({ id: "probeq", lv: 2, titre: pk(["Combien de chaque sorte ?", "Deux sortes"]),
        q: C.q(n, T),
        parts: [{ label: "On appelle " + M("x") + " le nombre de " + C.A + ". Écris le nombre de " + C.B + " en fonction de " + M("x") + ".", pts: 1 },
          { label: "Écris une équation qui traduit l'énoncé.", pts: 2 }, { label: "Résous-la. Combien y a-t-il de " + C.A + " et de " + C.B + " ? Vérifie.", pts: 2 },
          { label: w.n + " a écrit " + M(C.a + "x + " + C.b + " \\cdot " + n + " - x = " + N(T)) + ". Explique son erreur.", pts: 1 }],
        sol: ul([M(n + " - x") + ".", M(C.a + "x + " + C.b + "(" + n + " - x) = " + N(T)) + ".",
          M(C.a + "x + " + N(C.b * n) + " - " + C.b + "x = " + N(T)) + ", " + M("-" + D + "x = " + N(T) + " - " + N(C.b * n) + " = " + N(T - C.b * n)) + ", " + M("x = " + x) + " : " + x + " " + C.A + " et " + (n - x) + " " + C.B + ". Vérification : " + M(C.a + " \\cdot " + x + " + " + C.b + " \\cdot " + (n - x) + " = " + N(T)) + " ✓.",
          "Il manque les parenthèses : c'est le nombre de " + C.B + ", " + M(n + " - x") + ", qui est multiplié par " + C.b + " : " + M(C.b + "(" + n + " - x) = " + N(C.b * n) + " - " + C.b + "x") + ", et non " + M(N(C.b * n) + " - x") + "."]),
        chk: [[(T - C.b * n) / -D === x, "solution"], [n - x >= 3, "positif"]], vals: [x, n - x, T] }); },
    // Angles et côtés d'un triangle (MER FA208, FA209)
    () => { const k = pk([16, 20, 24, 28, 32, 36, 40]), x = (180 - k) / 4; let y, d; do { y = R.int(4, 9); d = R.int(1, 3); } while (y <= d + 1);
      const P = r6(2.5 * y + 1.5 * d), g = y + d, p = r6(g / 2);
      return X({ id: "probeq", lv: 2, titre: "Angles et côtés",
        q: "<b>Triangle ABC.</b> L'angle " + M("\\widehat{B}") + " mesure " + k + "° de plus que l'angle " + M("\\widehat{A}") + ", et l'angle " + M("\\widehat{C}") + " mesure le double de l'angle " + M("\\widehat{A}") + ".<br><b>Triangle DEF.</b> Son périmètre est de " + Q(P, "cm") + ". Le plus grand côté mesure " + Q(d, "cm") + " de plus que le côté moyen, et le plus petit côté mesure la moitié du plus grand.",
        parts: [{ label: "Triangle ABC : avec " + M("x") + " la mesure de " + M("\\widehat{A}") + ", écris les trois angles en fonction de " + M("x") + ", puis une équation.", pts: 2 },
          { label: "Calcule les trois angles. Le triangle ABC est-il rectangle ?", pts: 2 },
          { label: "Triangle DEF : choisis une inconnue (dis ce qu'elle représente) et écris une équation.", pts: 2 },
          { label: "Calcule les trois côtés de DEF et vérifie avec le périmètre.", pts: 2 }],
        sol: ul([M("\\widehat{A} = x") + ", " + M("\\widehat{B} = x + " + k) + ", " + M("\\widehat{C} = 2x") + " ; somme des angles : " + M("x + x + " + k + " + 2x = 180") + ".",
          M("4x + " + k + " = 180") + ", " + M("4x = " + (180 - k)) + ", " + M("x = " + x) + " : " + M("\\widehat{A} = " + x + "°") + ", " + M("\\widehat{B} = " + (x + k) + "°") + ", " + M("\\widehat{C} = " + 2 * x + "°") + ". Non, aucun angle ne mesure 90°.",
          "Avec " + M("y") + " le côté moyen (en cm) : grand côté " + M("y + " + d) + ", petit côté " + M("\\frac{y + " + d + "}{2}") + " ; " + M("y + (y + " + d + ") + \\frac{y + " + d + "}{2} = " + N(P)) + ".",
          "On multiplie chaque terme par 2 : " + M("2y + 2y + " + 2 * d + " + y + " + d + " = " + N(2 * P)) + ", " + M("5y = " + N(2 * P - 3 * d)) + ", " + M("y = " + y) + ". Côtés : " + Q(p, "cm") + ", " + Q(y, "cm") + " et " + Q(g, "cm") + " ; " + M(N(p) + " + " + y + " + " + g + " = " + N(P)) + " ✓."]),
        chk: [[x + x + k + 2 * x === 180 && Number.isInteger(x), "angles"], [p + y > g, "triangle"], [Math.abs(5 * y + 3 * d - 2 * P) < 1e-9, "périmètre"]], vals: [x, x + k, 2 * x, y, g, p] }); },
    // Résous et vérifie (E10-9-1, MER FA198, FA199) : « − » devant une parenthèse, décimaux, impossible, indéterminée
    () => { let a, b, c, d, g, A, s1, h; do { a = R.int(3, 6); b = R.int(1, 5); c = R.int(1, 4); d = R.int(1, 9); g = pk([-3, -2, 2, 3, 4]); A = a - c - g; s1 = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]); h = A * s1 - a * b + d; } while (Math.abs(A) < 2 || h === 0 || Math.abs(h) > 40);
      let p, q, t, s2, r; do { p = pk([1.2, 1.5, 2.5, 0.8]); t = R.int(2, 5); q = R.int(1, 7); s2 = pk([-6, -4, -3, -2, 2, 3, 4, 5, 6, 8]); r = r6(p * (s2 + q) - t * s2); } while (Math.abs(r) < 0.5 || Math.abs(r6(p - t)) < 0.15);
      const k = R.int(2, 5), m = R.int(1, 6), n = k * m + pk([-3, -2, 2, 3, 5]), e = R.int(2, 5), f = R.int(2, 6), w = who();
      return X({ id: "eq1", lv: 2, titre: "Résous et vérifie",
        q: "On considère les équations " + ul([M(a + "(x - " + b + ") - (" + lin(c, -d) + ") = " + lin(g, h)), M(N(p) + "(x + " + q + ") = " + N(r) + " + " + t + "x"), M(k + "(x + " + m + ") - x = " + lin(k - 1, n)), M(e + "(x - " + f + ") + 2x = x - " + e * f + " + " + (e + 1) + "x")]).replace(/<ol type="a" class="mock-parts">/, "<ol type=\"1\" class=\"mock-parts\">"),
        parts: [{ label: "Résous l'équation 1, puis vérifie ta solution.", pts: 2 }, { label: "Résous l'équation 2.", pts: 2 },
          { label: "Résous les équations 3 et 4. Que se passe-t-il ?", pts: 2 }, { label: "Pour l'équation 3, " + w.n + " écrit « " + M("x = 0") + " ». A-t-" + w.il + " raison ? Explique.", pts: 1 }],
        sol: ul([M(a + "x - " + a * b + " - " + cxT(c) + " + " + d + " = " + lin(g, h)) + " (le « − » change les deux signes), " + M(lin(A, 0) + " = " + N(h) + " + " + a * b + " - " + d + " = " + (A * s1)) + ", " + M("x = " + s1) + ". Vérification : " + M(a + " \\cdot " + sg(s1 - b) + " - " + sg(c * s1 - d) + " = " + (g * s1 + h)) + " et " + M(g + " \\cdot " + sg(s1) + " + " + sg(h) + " = " + (g * s1 + h)) + " ✓.",
          M(cxT(p) + " + " + N(r6(p * q)) + " = " + N(r) + " + " + t + "x") + ", " + M(N(r6(p - t)) + "x = " + N(r6(r - p * q))) + ", " + M("x = " + s2) + ".",
          "Équation 3 : " + M(k + "x + " + k * m + " - x = " + lin(k - 1, n)) + ", soit " + M(lin(k - 1, k * m) + " = " + lin(k - 1, n)) + " : les " + M("x") + " disparaissent et il reste " + M(k * m + " = " + n) + ", faux : <b>aucune solution</b>. Équation 4 : " + M(lin(e + 2, -e * f) + " = " + lin(e + 2, -e * f)) + " : il reste " + M("0 = 0") + ", vrai : <b>tous les nombres</b> sont solutions.",
          "Non : pour " + M("x = 0") + ", le membre de gauche vaut " + M(k * m) + " et celui de droite " + M(n) + ". « Aucune solution » n'est pas « la solution 0 »."]),
        chk: [[a * (s1 - b) - (c * s1 - d) === g * s1 + h, "vérif 1"], [Math.abs(p * (s2 + q) - (r + t * s2)) < 1e-9, "vérif 2"], [n !== k * m, "impossible"]], vals: [s1, s2, A] }); },
    // Les moutons (MER FA216) : fractions, multiplier CHAQUE terme
    () => { const [pa, pb, ta, tb, au] = pk([[3, 2, "le tiers", "la moitié", "au tiers"], [4, 3, "le quart", "le tiers", "au quart"], [6, 3, "le sixième", "le tiers", "au sixième"], [4, 2, "le quart", "la moitié", "au quart"]]), k = pk([6, 7, 8, 9, 12, 15]), L = lcm(pa, pb), D = L / pb - L / pa, x = (L * k) / D, w = who();
      const C = pk([["Un berger", "moutons", "son troupeau", "Ajoutez " + k + " moutons " + au + " de mon troupeau, et vous aurez " + tb + " de mon troupeau."], ["Une bibliothécaire", "livres", "son rayon de BD", "Si j'ajoute " + k + " livres " + au + " de mes BD, j'obtiens " + tb + " de mes BD."], ["Un collectionneur", "cartes", "sa collection", "Si j'ajoute " + k + " cartes " + au + " de ma collection, j'en ai " + tb + "."]]);
      const wrong = k / D;
      return X({ id: "eqfrac", lv: 3, titre: "Le tiers et la moitié",
        q: C[0] + " répond à qui lui demande combien de " + C[1] + " compte " + C[2] + " : « " + C[3] + " »",
        parts: [{ label: "On appelle " + M("x") + " le nombre total de " + C[1] + ". Écris une équation.", pts: 1 }, { label: "Résous-la.", pts: 2 },
          { label: "Vérifie ta réponse dans l'énoncé (pas seulement dans l'équation).", pts: 1 },
          { label: w.n + " a multiplié les deux membres par " + L + " et a écrit " + M((L / pa === 1 ? "" : L / pa) + "x + " + k + " = " + (L / pb) + "x") + ". Explique son erreur.", pts: 1 }],
        sol: ul([M("\\frac{x}{" + pa + "} + " + k + " = \\frac{x}{" + pb + "}") + ".",
          "On multiplie chaque terme par " + L + " : " + M((L / pa === 1 ? "" : L / pa) + "x + " + L * k + " = " + L / pb + "x") + ", " + M(L * k + " = " + (D === 1 ? "x" : D + "x")) + ", " + M("x = " + x) + ".",
          ta.charAt(0).toUpperCase() + ta.slice(1) + " de " + x + " : " + M(x / pa) + " ; " + M(x / pa + " + " + k + " = " + (x / pa + k)) + ", et " + tb + " de " + x + " vaut bien " + M(x / pb) + " ✓.",
          w.n + " n'a pas multiplié le nombre " + k + " par " + L + " : on multiplie <b>chaque terme</b> des deux membres. Avec son équation, il trouverait " + M("x = " + (Number.isInteger(wrong) ? wrong : frac(k, D))) + ", qui ne vérifie pas l'énoncé."]),
        chk: [[Number.isInteger(x) && x / pa + k === x / pb, "énoncé"], [wrong !== x, "erreur visible"]], vals: [x, x / pa, x / pb] }); },
    // Est-ce une solution ? (MER FA191, FA192) : tester, y compris avec x², et l'équation dont tous les nombres sont solutions
    () => { let r1, r2, c0; do { r1 = R.int(2, 7); r2 = R.int(2, 9); c0 = pk([-4, -3, 1, 4, 5, 6, 8]); } while (r1 === r2 || r2 === -c0 || c0 === r1 || c0 === r2 || r1 * r2 > 45);
      const S = r1 + r2, P = r1 * r2, L = sh([r1, r2, -r2, c0]), w = who();
      let t, kk, e, f; do { t = pk([-4, -3, -2, 2, 3, 5]); kk = R.int(3, 6); e = R.int(1, 9); f = kk * t - e - t; } while (f === 0 || Math.abs(f) === 1);
      const mm = R.int(2, 5), nn = R.int(2, 6), val = (v) => v * v + P, rv = (v) => S * v;
      return X({ id: "eqverif", lv: 2, titre: "Est-ce une solution ?", /* 01.12 : x² pas au niveau 1 */
        q: "On considère l'équation " + M("x^2 + " + P + " = " + S + "x") + " et les nombres " + L.map((v) => M(v)).join(" ; ") + ".",
        parts: [{ label: "Teste chacun des quatre nombres. Lesquels sont solutions de l'équation ?", pts: 2 },
          { label: w.n + " affirme : « " + M(-r2) + " est aussi solution, puisque " + M("(" + -r2 + ")^2 = " + r2 + "^2") + " ». Explique pourquoi c'est faux.", pts: 1 },
          { label: "Teste les nombres " + M("0") + ", " + M("4") + " et " + M("-2") + " dans l'équation " + M(mm + "(x - " + nn + ") = " + mm + "x - " + mm * nn) + ". Que remarques-tu ? Explique.", pts: 2 },
          { label: "Pour quelle valeur de " + M("k") + " le nombre " + M(t) + " est-il solution de l'équation " + M("kx - " + e + " = " + lin(1, f)) + " ?", pts: 1 }],
        sol: ul([L.map((v) => "Pour " + M(v) + " : " + M(val(v)) + " et " + M(rv(v)) + (val(v) === rv(v) ? " : solution" : " : non")).join(" ; ") + ". Les solutions sont " + M(Math.min(r1, r2)) + " et " + M(Math.max(r1, r2)) + ".",
          "Le membre de gauche est bien le même (" + M(val(r2)) + "), mais celui de droite change de signe : " + M(S + " \\cdot (" + -r2 + ") = " + -S * r2) + ". Il faut tester les <b>deux</b> membres.",
          "Pour les trois nombres, les deux membres sont égaux (" + M(mm * (0 - nn)) + ", " + M(mm * (4 - nn)) + ", " + M(mm * (-2 - nn)) + ") : en développant, " + M(mm + "(x - " + nn + ") = " + mm + "x - " + mm * nn) + " pour tout " + M("x") + ". Tous les nombres sont solutions.",
          "On remplace " + M("x") + " par " + M(t) + " : " + M(sg(t) + "k - " + e + " = " + sg(t) + " + " + sg(f) + " = " + (t + f)) + ", " + M(sg(t) + "k = " + (t + f + e)) + ", " + M("k = " + kk) + "."]),
        chk: [[val(r1) === rv(r1) && val(r2) === rv(r2) && val(-r2) !== rv(-r2) && val(c0) !== rv(c0), "solutions"], [kk * t - e === t + f, "k"]], vals: [r1, r2, kk] }); },
  ];
  const RAISONE10 = [
    // Cherche l'erreur (MER FA201) : changer de membre sans changer le signe, diviser un seul terme, oublier de distribuer
    () => { const a = R.int(2, 5), m = R.int(1, 4), s = R.int(2, 7), b = a * m, c = a * s + b;
      let p, q, u, v, s2; do { p = R.int(3, 8); u = R.int(1, p - 2); q = R.int(1, 9); s2 = pk([2, 3, 4, 5, 6]); v = (p - u) * s2 - q; } while (v <= 0 || v === q);
      const k = R.int(2, 5), mm = R.int(2, 6), s3 = pk([-3, -2, 2, 3, 4, 5, 7, 8]), nn = k * (s3 - mm), w = who();
      return X({ id: "eq1", lv: 1, titre: "Cherche l'erreur",
        q: w.n + " a résolu trois équations. Chaque résolution contient <b>une</b> erreur." + tab(["", "résolution"], [["A", M(a + "x + " + b + " = " + c) + " ; " + M("x + " + b + " = " + c / a) + " ; " + M("x = " + (c / a - b))], ["B", M(p + "x - " + q + " = " + u + "x + " + v) + " ; " + M(p + "x - " + u + "x = " + v + " - " + q) + " ; " + M(lin(p - u, 0) + " = " + (v - q)) + " ; " + M("x = " + (Number.isInteger((v - q) / (p - u)) ? (v - q) / (p - u) : frac(v - q, p - u)))], ["C", M(k + "(x - " + mm + ") = " + nn) + " ; " + M(k + "x - " + mm + " = " + nn) + " ; " + M(k + "x = " + (nn + mm))]]),
        parts: [{ label: "Pour chaque résolution, trouve la ligne fausse et explique l'erreur.", pts: 3 }, { label: "Corrige les trois résolutions.", pts: 3 }, { label: "Vérifie ta solution de B dans l'équation de départ.", pts: 1 }],
        sol: ul(["A : on a divisé seulement " + M(a + "x") + " par " + a + " ; il faut diviser <b>chaque terme</b> (ou soustraire " + b + " d'abord). B : " + M(q) + " change de membre sans changer de signe ; il faut ajouter " + q + " des deux côtés. C : le " + k + " ne multiplie pas le " + mm + " ; il faut distribuer.",
          "A : " + M(a + "x = " + (c - b)) + ", " + M("x = " + s) + ". B : " + M(lin(p - u, 0) + " = " + v + " + " + q + " = " + (v + q)) + ", " + M("x = " + s2) + ". C : " + M(k + "x - " + k * mm + " = " + nn) + ", " + M(k + "x = " + (nn + k * mm)) + ", " + M("x = " + s3) + ".",
          M(p + " \\cdot " + s2 + " - " + q + " = " + (p * s2 - q)) + " et " + M(u + " \\cdot " + s2 + " + " + v + " = " + (u * s2 + v)) + " ✓."]),
        chk: [[p * s2 - q === u * s2 + v, "B"], [a * s + b === c && c / a - b !== s, "A"], [k * (s3 - mm) === nn, "C"]], vals: [s, s2, s3] }); },
    // Vrai ou faux ?
    () => VF({ id: "eq1", titre: "Vrai ou faux ? Justifie" }, [
      () => { const a = R.int(2, 6), b = R.int(1, 5), c = b + R.int(1, 4); return ["L'équation " + M(a + "x + " + b + " = " + a + "x + " + c) + " n'a aucune solution.", true, "Pour tout " + M("x") + ", le membre de droite vaut " + (c - b) + " de plus : en soustrayant " + M(a + "x") + ", il reste " + M(b + " = " + c) + ", faux."]; },
      () => { const a = R.int(5, 9), b = R.int(2, 4); return ["L'équation " + M(a + "x = " + b + "x") + " n'a pas de solution.", false, M("x = 0") + " est solution : " + M(a + " \\cdot 0 = " + b + " \\cdot 0") + ". En effet " + M((a - b) + "x = 0") + " donne " + M("x = 0") + "."]; },
      () => { const a = pk([3, 4, 5]), b = R.int(2, 9); return ["Si " + M("\\frac{x}{" + a + "} = " + b) + ", alors " + M("x = \\frac{" + b + "}{" + a + "}") + ".", false, "On multiplie les deux membres par " + a + " : " + M("x = " + a * b) + "."]; },
      () => { const a = R.int(2, 6), b = R.int(2, 6); return ["Tous les nombres sont solutions de " + M(a + "(x + " + b + ") = " + a + "x + " + a * b) + ".", true, "En développant, les deux membres sont égaux pour tout " + M("x") + "."]; },
      () => ["Multiplier les deux membres d'une équation par 0 donne une équation équivalente.", false, "On obtient " + M("0 = 0") + ", vrai pour tout nombre : on a perdu l'information. On multiplie ou on divise seulement par un nombre <b>non nul</b>."],
      () => { const b = R.int(3, 9); return [M("-x = " + b) + " donne " + M("x = " + b) + ".", false, "On multiplie par " + M("-1") + " : " + M("x = -" + b) + "."]; },
      () => { const b = pk([4, 9, 16, 25]); return ["L'équation " + M("x^2 = " + b) + " a une seule solution, " + M(Math.sqrt(b)) + ".", false, M("(-" + Math.sqrt(b) + ")^2 = " + b) + " aussi : il y a deux solutions, " + M(Math.sqrt(b)) + " et " + M(-Math.sqrt(b)) + "."]; },
    ]),
    // Équivalentes, mais comment ? (MER FA196) : justifier chaque passage
    () => { let k, m, n, p, x0, A, c0; do { k = R.int(2, 5); m = R.int(2, 3); n = R.int(1, 6); p = R.int(1, 7); x0 = pk([-5, -4, -3, -2, 2, 3, 4, 5, 6]); A = k * m - p; c0 = A * x0 - k * n; } while (A < 2 || c0 === 0 || c0 + k * n === 0 || p === k * m);
      const lines = [M(k + "(" + m + "x - " + n + ") = " + lin(p, c0)), M(k * m + "x - " + k * n + " = " + lin(p, c0)), M(lin(A, -k * n) + " = " + N(c0)), M(lin(A, 0) + " = " + N(c0 + k * n)), M("x = " + x0)];
      return X({ id: "eq1", lv: 2, titre: "Équivalentes, mais comment ?",
        q: "Voici une suite d'équations équivalentes :" + tab(["ligne", "équation"], lines.map((l, i) => [String(i + 1), l])),
        parts: [{ label: "Explique comment on passe de chaque ligne à la suivante.", pts: 3 }, { label: "Vérifie la solution dans l'équation de la ligne 1.", pts: 1 }, { label: "Pourquoi dit-on que ces cinq équations sont « équivalentes » ?", pts: 1 }],
        sol: ul(["1 → 2 : on développe (le " + k + " multiplie les deux termes). 2 → 3 : on soustrait " + M(p + "x") + " des deux membres. 3 → 4 : on ajoute " + k * n + " aux deux membres. 4 → 5 : on divise les deux membres par " + A + ".",
          M(k + " \\cdot (" + m + " \\cdot " + sg(x0) + " - " + n + ") = " + k * (m * x0 - n)) + " et " + M(p + " \\cdot " + sg(x0) + " + " + sg(c0) + " = " + (p * x0 + c0)) + " ✓.",
          "Elles ont les mêmes solutions (ici " + M("x = " + x0) + ") : chaque passage est une opération faite des deux côtés, qu'on peut défaire."]),
        chk: [[k * (m * x0 - n) === p * x0 + c0, "solution"]], vals: [x0, A] }); },
    // Trouve la bonne traduction (MER FA207)
    () => { const K = pk([24, 30, 36, 42, 48]), E = [["La somme d'un nombre et de sa moitié vaut " + K + ".", "x + \\frac{x}{2} = " + K, (2 * K) / 3], ["Le double d'un nombre, diminué de " + K + ", est égal à ce nombre.", "2x - " + K + " = x", K], ["Le double de la différence entre un nombre et " + K + " est égal à ce nombre.", "2(x - " + K + ") = x", 2 * K], ["La différence entre un nombre et sa moitié vaut " + K + ".", "x - \\frac{x}{2} = " + K, 2 * K]];
      const eqs = sh(E.map((e, i) => [e[1], i]).concat([["\\frac{x}{2} - " + K + " = x", -1]])), lab = (i) => String.fromCharCode(97 + eqs.findIndex((e) => e[1] === i));
      return X({ id: "probeq", lv: 1, titre: "Trouve la bonne traduction",
        q: "Phrases : " + E.map((e, i) => "(" + (i + 1) + ") " + e[0]).join(" ") + "<br>Équations : " + eqs.map((e, j) => String.fromCharCode(97 + j) + ") " + M(e[0])).join(" ; ") + ".",
        parts: [{ label: "Associe chaque phrase à son équation (une équation est en trop).", pts: 2 }, { label: "Résous les équations des phrases 1 et 2.", pts: 2 }, { label: "Les phrases 3 et 4 ont-elles la même solution ? Leurs équations sont-elles équivalentes ?", pts: 1 }],
        sol: ul(["(1) → " + lab(0) + ", (2) → " + lab(1) + ", (3) → " + lab(2) + ", (4) → " + lab(3) + ".", "(1) " + M("\\frac{3x}{2} = " + K) + ", " + M("x = " + (2 * K) / 3) + ". (2) " + M("x = " + K) + ".", "(3) " + M("2x - " + 2 * K + " = x") + ", " + M("x = " + 2 * K) + " ; (4) " + M("\\frac{x}{2} = " + K) + ", " + M("x = " + 2 * K) + ". Même solution : les deux équations sont équivalentes, même si elles ne se ressemblent pas."]),
        chk: [[(2 * K) % 3 === 0, "entier"]], vals: [(2 * K) / 3, K, 2 * K] }); },
    // Construis une équation
    () => { const t = pk([-7, -5, -4, -3, 3, 4, 6, 8, 9]), a = R.int(1, 5), w = who();
      return X({ id: "eq1", lv: 2, titre: "Construis une équation",
        q: "Il ne s'agit plus de résoudre, mais d'inventer des équations.",
        parts: [{ label: "Écris une équation avec des " + M("x") + " dans les deux membres et une parenthèse, dont la solution est " + M(t) + ". Vérifie-la.", pts: 2 }, { label: "Écris une équation qui n'a aucune solution.", pts: 1 }, { label: "Écris une équation dont tous les nombres sont solutions.", pts: 1 },
          { label: w.n + " affirme : « Une équation du 1er degré a toujours exactement une solution. » Qu'en penses-tu ?", pts: 1 }],
        sol: ul(["Par exemple " + M("2(x + " + a + ") = " + lin(1, 2 * a + t)) + " : pour " + M("x = " + t) + ", " + M("2 \\cdot " + sg(t + a) + " = " + 2 * (t + a)) + " et " + M(sg(t) + " + " + sg(2 * a + t) + " = " + 2 * (t + a)) + " ✓ (autres réponses possibles).", "Par exemple " + M("x + 1 = x + 2") + " : on obtient " + M("1 = 2") + ", faux.", "Par exemple " + M("3(x + 1) = 3x + 3") + " : on obtient " + M("0 = 0") + ", vrai.", "Faux : les parties b) et c) donnent des contre-exemples (aucune solution, tous les nombres)."]),
        chk: [[2 * (t + a) === t + 2 * a + t, "exemple"]], vals: [t, 2 * (t + a)].filter((v) => Math.abs(v) > 1) }); },
  ];
  /* grades : banque réservée à la 10e (richChapter, src/riche.js) : les ids eq1, eqfrac, probeq sont aussi ceux de RICH.eq1c (1re Collège, 11e). */
  RICH.eq10 = { ids: ["eqverif", "eq1", "eqfrac", "probeq"], label: "Équations (10e)", ex: EXE10, raison: RAISONE10, minutes: 45, grades: [10] };

})();

// ======================= 28.11 : nickel 10e, chapitre 8 Pythagore (archive/contenu_nickel10_ch8_28-11.md) =======================
// Test de préparation de 10e (« Je prépare une évaluation » → Théorème de Pythagore). Modèles : MER 10e, ch. 11 GMA (GM62
// échelle sous la fenêtre, GM63 armoire, GM64 casier de consigne et skis, GM68 trapèze rectangle, GM69 losange, GM70
// hauteur issue de l'angle droit, QSJ : repérer l'hypoténuse), modelés et non recopiés ; plan de cheminement 10e :
// plan (LC/LS) et espace (LS), PAS de réciproque, valeur exacte √n ou valeur arrondie. Avant le 28.11, la 10e recevait
// RICH.pyth11 (réciproque, racines simplifiées a√b, cônes : 11e). Bloc séparé (fin de fichier).
(function () {
  const { r6, N, Nk, A, Q, pk, sh, X, ul, who, VF } = RICHU;
  const rd = (v, s) => Math.round(v / s) * s;
  const Ad = (v, k) => Nk(v, k); /* valeur arrondie à k décimales (TeX) */
  const EXPY10 = [
    // L'échelle sous la fenêtre (MER GM62) : hypoténuse, cathète, question inverse
    () => { const h = pk([5, 5.5, 6, 6.5]), d = pk([1.5, 2, 2.5]), L = Math.sqrt(h * h + d * d), L2 = pk([5, 6, 7].filter((v) => v < L && v > h - 1.2)), h2 = r6(Math.min(h - pk([0.5, 0.8, 1]), rd(L2 * 0.92, 0.1))), d2 = Math.sqrt(L2 * L2 - h2 * h2), q4 = L2 / 4, h4 = Math.sqrt(L2 * L2 - q4 * q4);
      return X({ id: "pyth", lv: 1, titre: "L'échelle sous la fenêtre",
        q: "Une fenêtre se trouve à " + Q(h, "m") + " au-dessus du sol. On appuie une échelle contre le mur vertical : son sommet doit arriver juste sous la fenêtre.",
        parts: [{ label: "Le pied de l'échelle est à " + Q(d, "m") + " du mur. Quelle doit être la longueur de l'échelle (au centième) ?", pts: 2 },
          { label: "On n'a qu'une échelle de " + Q(L2, "m") + ". On veut atteindre " + Q(h2, "m") + " de haut. À quelle distance du mur faut-il placer le pied (au centième) ?", pts: 2 },
          { label: "Par sécurité, le pied doit être à environ un quart de la longueur de l'échelle. Avec l'échelle de " + Q(L2, "m") + " placée ainsi, quelle hauteur atteint-on (au centième) ? Est-ce assez pour la fenêtre ?", pts: 2 },
          { label: "Fais un croquis de la situation de la question a) et colorie l'hypoténuse.", pts: 1 }],
        sol: ul([M("L^2 = " + N(h) + "^2 + " + N(d) + "^2 = " + N(h * h + d * d)) + ", " + M("L = \\sqrt{" + N(h * h + d * d) + "} \\approx " + Ad(L, 2)) + " m.",
          "L'échelle est l'hypoténuse : on soustrait. " + M("x^2 = " + N(L2) + "^2 - " + N(h2) + "^2 = " + N(L2 * L2 - h2 * h2)) + ", " + M("x \\approx " + Ad(d2, 2)) + " m.",
          "Pied à " + M(N(L2) + " : 4 = " + N(q4)) + " m : " + M("\\sqrt{" + N(L2) + "^2 - " + N(q4) + "^2} \\approx " + Ad(h4, 2)) + " m. " + (h4 >= h ? "C'est assez : " + M(Ad(h4, 2) + " \\geq " + N(h)) + "." : "Ce n'est pas assez : " + M(Ad(h4, 2) + " < " + N(h)) + " m."),
          "Triangle rectangle formé par le mur (" + N(h) + " m), le sol (" + N(d) + " m) et l'échelle : l'échelle, en face de l'angle droit, est l'hypoténuse."]),
        chk: [[L2 < L && L2 > h2, "échelle possible"], [d2 > 0.3, "pied"]], vals: [L, d2, h4] }); },
    // Le losange (MER GM69) : demi-diagonales, périmètre, aire ; inverse
    () => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), s = pk([7.5, 6, 6.5]), dd = Math.sqrt(s * s - (s * 0.6) ** 2), w = who();
      return X({ id: "pythfig", lv: 1, titre: "Le losange",
        q: "Un carreau de vitrail a la forme d'un losange dont les diagonales mesurent " + Q(2 * a, "cm") + " et " + Q(2 * b, "cm") + ".",
        parts: [{ label: "Calcule la longueur d'un côté du losange.", pts: 2 }, { label: "Calcule son périmètre et son aire.", pts: 2 },
          { label: w.n + " écrit : « le côté vaut " + M("\\sqrt{" + 2 * a + "^2 + " + 2 * b + "^2}") + " ». Explique son erreur.", pts: 1 },
          { label: "Un autre losange a des côtés de " + Q(s, "cm") + " et une diagonale de " + Q(r6(2 * s * 0.6), "cm") + ". Calcule l'autre diagonale.", pts: 2 }],
        sol: ul(["Les diagonales se coupent en leur milieu à angle droit : " + M("c = \\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + " cm.",
          "Périmètre " + M("4 \\cdot " + c + " = " + 4 * c) + " cm ; aire " + M("\\frac{" + 2 * a + " \\cdot " + 2 * b + "}{2} = " + 2 * a * b) + " cm².",
          w.n + " a pris les diagonales entières : les cathètes du triangle rectangle sont les <b>demi</b>-diagonales, " + M(a) + " et " + M(b) + " cm.",
          "Demi-diagonale connue " + M(N(s * 0.6)) + " cm : " + M("\\sqrt{" + N(s) + "^2 - " + N(s * 0.6) + "^2} = \\sqrt{" + N(s * s - (s * 0.6) ** 2) + "} = " + N(dd)) + " cm, donc l'autre diagonale vaut " + M(N(2 * dd)) + " cm."]),
        chk: [[Math.abs(dd - s * 0.8) < 1e-9, "3-4-5"]], vals: [c, 4 * c, 2 * a * b, 2 * dd] }); },
    // La parcelle en trapèze rectangle (MER GM68) : hauteur, aire, clôture, coût ; figure (info spatiale, sans la hauteur)
    () => { const [p, h, s] = pk([[9, 12, 15], [12, 16, 20], [15, 20, 25], [10, 24, 26], [18, 24, 30]]), b = pk([20, 25, 30, 35]), B = b + p, Ar = ((B + b) * h) / 2, P = B + b + h + s, px = pk([4.5, 6, 7.5]);
      const fig = GEO().pt("A", 0, 0, false).pt("B", B, 0, false).pt("C", b, h, false).pt("E", 0, h, false).poly(["A", "B", "C", "E"]).right("A", "B", "E").right("E", "A", "C").side("A", "B", B + " m").side("E", "C", b + " m").side("B", "C", s + " m").svg("parcelle en trapèze rectangle");
      return X({ id: "pythfig", lv: 2, titre: "La parcelle",
        q: "Une parcelle a la forme d'un trapèze rectangle (deux angles droits) : ses côtés parallèles mesurent " + Q(B, "m") + " et " + Q(b, "m") + ", et le côté oblique " + Q(s, "m") + "." + fig,
        parts: [{ label: "Calcule la largeur de la parcelle (la distance entre les deux côtés parallèles).", pts: 2 }, { label: "Calcule son aire.", pts: 1 },
          { label: "On pose une clôture tout autour. Quelle longueur faut-il ?", pts: 1 }, { label: "Le gazon coûte " + M(Nk(px, 2) + "\\ \\text{CHF}") + " le m². Combien coûte le gazon pour toute la parcelle ?", pts: 1 }],
        sol: ul(["On abaisse la hauteur depuis l'extrémité du petit côté : triangle rectangle de cathètes " + M(B + " - " + b + " = " + p) + " m et " + M("h") + ", d'hypoténuse " + M(s) + " m. " + M("h = \\sqrt{" + s + "^2 - " + p + "^2} = \\sqrt{" + h * h + "} = " + h) + " m.",
          M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + N(Ar)) + " m².", M(B + " + " + b + " + " + h + " + " + s + " = " + P) + " m (le côté perpendiculaire mesure la largeur, " + h + " m).", M(N(Ar) + " \\cdot " + Nk(px, 2) + " = " + Nk(Ar * px, 2)) + " CHF."]),
        chk: [[p * p + h * h === s * s, "triplet"]], vals: [h, Ar, P, Ar * px] }); },
    // La hauteur sur l'hypoténuse (MER GM70) : cathète, aire de deux façons
    () => { const [a, b, c] = pk([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [12, 16, 20]]), h = (a * b) / c, [L, l] = pk([[15, 8], [24, 7], [12, 5], [21, 20]]), dg = Math.sqrt(L * L + l * l), x = (L * l) / dg;
      return X({ id: "pyth", lv: 2, titre: "La hauteur sur l'hypoténuse",
        q: "Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AC = " + a) + " cm et " + M("AB = " + c) + " cm.",
        parts: [{ label: "Quel côté est l'hypoténuse ? Calcule " + M("BC") + ".", pts: 2 }, { label: "Calcule l'aire du triangle.", pts: 1 },
          { label: "Calcule la hauteur issue de " + M("C") + " (perpendiculaire à " + M("[AB]") + ") en écrivant l'aire d'une autre façon.", pts: 2 },
          { label: "Un rectangle mesure " + Q(L, "cm") + " sur " + Q(l, "cm") + ". Quelle est la distance d'un sommet à la diagonale qui ne passe pas par ce sommet (au centième) ?", pts: 2 }],
        sol: ul([M("[AB]") + ", en face de l'angle droit. " + M("BC = \\sqrt{" + c + "^2 - " + a + "^2} = \\sqrt{" + b * b + "} = " + b) + " cm.",
          M("\\frac{" + a + " \\cdot " + b + "}{2} = " + (a * b) / 2) + " cm² (les cathètes sont perpendiculaires : l'une est la hauteur de l'autre).",
          M("\\frac{" + c + " \\cdot h}{2} = " + (a * b) / 2) + ", donc " + M("h = \\frac{" + a * b + "}{" + c + "} = " + N(h)) + " cm.",
          "Diagonale " + M("\\sqrt{" + L + "^2 + " + l + "^2} = " + N(dg)) + " cm ; le demi-rectangle est un triangle rectangle d'aire " + M("\\frac{" + L + " \\cdot " + l + "}{2} = " + (L * l) / 2) + " cm², donc " + M("x = \\frac{" + L * l + "}{" + N(dg) + "} \\approx " + Ad(x, 2)) + " cm."]),
        chk: [[Number.isInteger(dg), "diagonale entière"]], vals: [b, (a * b) / 2, h, x] }); },
    // Le casier de consigne (MER GM64, espace : LS) ; figure du pavé (dimensions seulement)
    () => { const [w, H, p] = pk([[80, 150, 60], [60, 120, 45], [50, 160, 40], [70, 140, 55]]), df0 = Math.sqrt(w * w + H * H + p * p), S = Math.round(df0) + pk([-7, -4, 4, 7]), df = Math.sqrt(w * w + H * H), D = Math.sqrt(w * w + H * H + p * p), b = Math.sqrt(w * w + p * p), ok = S < D;
      return X({ id: "pythfig", lv: 3, titre: "Le casier de consigne",
        q: "Dans une gare, les casiers de consigne sont des pavés de " + Q(w, "cm") + " de large, " + Q(H, "cm") + " de haut et " + Q(p, "cm") + " de profondeur." + FIG.box(w + " cm", p + " cm", H + " cm"),
        parts: [{ label: "Calcule la diagonale de la face avant (largeur × hauteur), au dixième.", pts: 1 }, { label: "Calcule la grande diagonale du casier (d'un coin du bas au coin opposé du haut), au dixième.", pts: 2 },
          { label: "Peut-on y ranger une paire de skis de " + Q(S, "cm") + " ? Justifie.", pts: 1 }, { label: "Quelle est la plus longue canne qu'on peut poser à plat sur le fond du casier (au dixième) ?", pts: 1 }],
        sol: ul([M("\\sqrt{" + w + "^2 + " + H + "^2} = \\sqrt{" + (w * w + H * H) + "} \\approx " + Ad(df, 1)) + " cm.",
          "Triangle rectangle (diagonale de la face avant, profondeur) : " + M("\\sqrt{" + (w * w + H * H) + " + " + p + "^2} = \\sqrt{" + (w * w + H * H + p * p) + "} \\approx " + Ad(D, 1)) + " cm.",
          ok ? "Oui : " + M(S + " < " + Ad(D, 1)) + ", en les plaçant selon la grande diagonale." : "Non : " + M(S + " > " + Ad(D, 1)) + " ; même en diagonale, les skis sont trop longs.",
          "Diagonale du fond : " + M("\\sqrt{" + w + "^2 + " + p + "^2} = \\sqrt{" + (w * w + p * p) + "} \\approx " + Ad(b, 1)) + " cm."]),
        chk: [[Math.abs(S - D) > 3, "écart net"]], vals: [df, D, b] }); },
    // La pyramide (espace : LS) : demi-diagonale, hauteur, apothème
    () => { const [c, s, h] = pk([[8, 9, 7], [12, 11, 7], [16, 12, 4], [12, 9, 3]]), ap = Math.sqrt(s * s - (c / 2) ** 2);
      return X({ id: "pythfig", lv: 3, titre: "La pyramide",
        q: "Une pyramide régulière a une base carrée de " + Q(c, "cm") + " de côté ; ses quatre arêtes latérales mesurent " + Q(s, "cm") + ". Son sommet est à la verticale du centre de la base." + FIG.pyramid(c + " cm", "h"),
        parts: [{ label: "Calcule la diagonale de la base (valeur exacte et valeur au dixième).", pts: 1 }, { label: "Calcule la hauteur de la pyramide.", pts: 2 },
          { label: "Calcule l'apothème (hauteur d'une face triangulaire), au dixième.", pts: 2 }, { label: "Pourquoi utilise-t-on la demi-diagonale pour la hauteur, mais le demi-côté pour l'apothème ?", pts: 1 }],
        sol: ul([M("d = \\sqrt{" + c + "^2 + " + c + "^2} = \\sqrt{" + 2 * c * c + "} \\approx " + Ad(Math.sqrt(2 * c * c), 1)) + " cm.",
          "Triangle rectangle (hauteur, demi-diagonale, arête) : " + M("\\left(\\frac{d}{2}\\right)^2 = \\frac{" + 2 * c * c + "}{4} = " + c * c / 2) + ", " + M("h = \\sqrt{" + s + "^2 - " + c * c / 2 + "} = \\sqrt{" + h * h + "} = " + h) + " cm.",
          "Triangle rectangle (apothème, demi-côté, arête) : " + M("\\sqrt{" + s + "^2 - " + c / 2 + "^2} = \\sqrt{" + (s * s - c * c / 4) + "} \\approx " + Ad(ap, 1)) + " cm.",
          "Sous l'arête, le pied de la hauteur est le centre, au bout d'une demi-diagonale ; l'apothème tombe au milieu d'un côté de la base, à un demi-côté du coin."]),
        chk: [[s * s - c * c / 2 === h * h, "hauteur entière"]], vals: [h, ap] }); },
  ];
  const RAISONPY10 = [
    // Trouve l'erreur : additionner les côtés, oublier la racine, prendre l'hypoténuse pour une cathète
    () => { const [a, b, c] = pk([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17]]), w = who(), w2 = who(w.n);
      return X({ id: "pyth", lv: 1, titre: "Trouve l'erreur",
        q: "Dans un triangle rectangle, les cathètes mesurent " + Q(a, "cm") + " et " + Q(b, "cm") + ". " + w.n + " répond « l'hypoténuse mesure " + M(a + b) + " cm », " + w2.n + " répond « elle mesure " + M(c * c) + " cm ». Puis, pour un triangle d'hypoténuse " + Q(c, "cm") + " et de cathète " + Q(a, "cm") + ", ils calculent l'autre cathète : " + M("\\sqrt{" + c + "^2 + " + a + "^2} \\approx " + Ad(Math.sqrt(c * c + a * a), 2)) + " cm.",
        parts: [{ label: "Explique l'erreur de " + w.n + ", puis celle de " + w2.n + ".", pts: 2 }, { label: "Quelle est l'erreur dans le calcul de l'autre cathète ? Comment pouvait-on voir, sans calculer, que le résultat est faux ?", pts: 2 }, { label: "Donne les bonnes réponses.", pts: 1 }],
        sol: ul([w.n + " a additionné les côtés : on additionne leurs <b>carrés</b>. " + w2.n + " a trouvé " + M("c^2 = " + c * c) + " mais a oublié la racine carrée.",
          "On a additionné les carrés alors qu'on cherche une cathète : il faut soustraire. Une cathète est toujours plus courte que l'hypoténuse : " + M(Ad(Math.sqrt(c * c + a * a), 2) + " > " + c) + ", c'est impossible.",
          "Hypoténuse " + M("\\sqrt{" + a * a + " + " + b * b + "} = " + c) + " cm ; autre cathète " + M("\\sqrt{" + c * c + " - " + a * a + "} = " + b) + " cm."]),
        vals: [a + b, c * c, c, b] }); },
    // Vrai ou faux ? Justifie (hypothèse « rectangle », carrés et racines, ordre des côtés)
    () => VF({ id: "pyth", titre: "Vrai ou faux ? Justifie" }, [
      () => ["Dans n'importe quel triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres.", false, "Seulement dans un triangle <b>rectangle</b>. Contre-exemple : le triangle équilatéral de côté 2 : " + M("2^2 = 4") + " mais " + M("2^2 + 2^2 = 8") + "."],
      () => { const [a, b] = pk([[9, 16], [36, 64], [25, 144]]); return [M("\\sqrt{" + a + " + " + b + "} = \\sqrt{" + a + "} + \\sqrt{" + b + "}"), false, M("\\sqrt{" + (a + b) + "} = " + N(Math.sqrt(a + b))) + " mais " + M("\\sqrt{" + a + "} + \\sqrt{" + b + "} = " + (Math.sqrt(a) + Math.sqrt(b))) + " : la racine d'une somme n'est pas la somme des racines."]; },
      () => ["Dans un triangle rectangle, une cathète peut être plus longue que l'hypoténuse.", false, "Non : " + M("c^2 = a^2 + b^2 > a^2") + ", donc " + M("c > a") + " ; l'hypoténuse est toujours le plus long côté."],
      () => { const s = pk([5, 10, 20]); return ["La diagonale d'un carré de côté " + s + " cm mesure " + 2 * s + " cm.", false, M("\\sqrt{" + s + "^2 + " + s + "^2} = \\sqrt{" + 2 * s * s + "} \\approx " + Nk(Math.sqrt(2 * s * s), 1)) + " cm, moins que " + 2 * s + " cm (le chemin par deux côtés est plus long)."]; },
      () => ["Si on double les deux cathètes d'un triangle rectangle, l'hypoténuse double aussi.", true, "Exemple : cathètes 3 et 4 → hypoténuse 5 ; cathètes 6 et 8 → " + M("\\sqrt{36 + 64} = 10") + ". En général " + M("(2a)^2 + (2b)^2 = 4(a^2 + b^2) = (2c)^2") + "."],
      () => ["L'hypoténuse d'un triangle rectangle de cathètes 5 cm et 7 cm mesure entre 8 cm et 9 cm.", true, M("5^2 + 7^2 = 74") + ", et " + M("64 < 74 < 81") + " : " + M("8 < \\sqrt{74} < 9") + "."],
    ]),
    // Estimation et ordre de grandeur : encadrer avant de calculer
    () => { const [a, b] = pk([[4, 7], [5, 9], [3, 8], [6, 7]]), n = a * a + b * b, lo = Math.floor(Math.sqrt(n)), w = who();
      return X({ id: "pyth", lv: 2, titre: "Estime avant de calculer",
        q: "Un triangle rectangle a des cathètes de " + Q(a, "cm") + " et " + Q(b, "cm") + ".",
        parts: [{ label: "Sans calculatrice, entre quels nombres entiers consécutifs se trouve l'hypoténuse ? Explique.", pts: 2 },
          { label: "Explique pourquoi l'hypoténuse est forcément plus longue que " + Q(b, "cm") + " et plus courte que " + Q(a + b, "cm") + ".", pts: 2 },
          { label: w.n + " trouve " + M(N(rd(Math.sqrt(n) * 1.4, 0.1))) + " cm. Sans refaire le calcul, comment sais-tu que c'est faux ? Donne la valeur exacte et la valeur au dixième.", pts: 1 }],
        sol: ul([M(a + "^2 + " + b + "^2 = " + n) + " ; " + M(lo * lo + " < " + n + " < " + (lo + 1) ** 2) + ", donc l'hypoténuse est entre " + lo + " et " + (lo + 1) + " cm.",
          "L'hypoténuse est le plus long côté (" + M("c^2 = " + b + "^2 + " + a + "^2 > " + b + "^2") + ") ; et le chemin direct est plus court que le chemin par les deux cathètes (" + M(n + " < (" + a + " + " + b + ")^2 = " + (a + b) ** 2) + ").",
          M(N(rd(Math.sqrt(n) * 1.4, 0.1))) + " n'est pas entre " + lo + " et " + (lo + 1) + ". Valeur exacte " + M("\\sqrt{" + n + "}") + ", soit " + M("\\approx " + Nk(Math.sqrt(n), 1)) + " cm."]),
        chk: [[!Number.isInteger(Math.sqrt(n)), "non entier"], [rd(Math.sqrt(n) * 1.4, 0.1) > lo + 1, "réponse fausse hors encadrement"]], vals: [n, lo, lo + 1] }); },
    // Où est l'hypoténuse ? Écrire la relation (QSJ MER 10e : repérer le triangle rectangle et son hypoténuse)
    () => { const [P, Qn, Rn] = sh(["P", "Q", "R"]), [a, b, c] = pk([[20, 21, 29], [9, 40, 41], [12, 35, 37], [7, 24, 25]]);
      return X({ id: "pyth", lv: 2, titre: "Où est l'hypoténuse ?",
        q: "Le triangle " + M(P + Qn + Rn) + " est rectangle en " + M(Qn) + ". On connaît " + M(P + Qn + " = " + a) + " cm et " + M(P + Rn + " = " + c) + " cm.",
        parts: [{ label: "Quel côté est l'hypoténuse ? Écris l'égalité de Pythagore pour ce triangle.", pts: 2 }, { label: "Calcule " + M(Qn + Rn) + ".", pts: 2 }, { label: "Calcule le périmètre et l'aire du triangle.", pts: 1 }],
        sol: ul(["L'hypoténuse est le côté opposé à l'angle droit en " + M(Qn) + " : " + M("[" + P + Rn + "]") + ". " + M(P + Rn + "^2 = " + P + Qn + "^2 + " + Qn + Rn + "^2") + ".",
          M(Qn + Rn + "^2 = " + c + "^2 - " + a + "^2 = " + (c * c - a * a)) + ", donc " + M(Qn + Rn + " = " + b) + " cm.",
          "Périmètre " + M(a + " + " + b + " + " + c + " = " + (a + b + c)) + " cm ; aire " + M("\\frac{" + a + " \\cdot " + b + "}{2} = " + (a * b) / 2) + " cm²."]),
        vals: [b, a + b + c, (a * b) / 2] }); },
  ];
  /* grades : banque réservée à la 10e (richChapter, src/riche.js) ; ids aussi présents dans RICH.pyth11 (11e). */
  RICH.pyth10 = { ids: ["pyth", "pythfig"], label: "Théorème de Pythagore (10e)", ex: EXPY10, raison: RAISONPY10, minutes: 45, grades: [10] };
})();
/* 01.12 b (/contenu, 10e : 1. Nombres relatifs et révision des décimaux « prêt pour le test ») : modelé sur la proposition
   d'évaluation commune de 10e LS (v0, sans calculatrice : Q1 relatifs, −3², 0,3 · 0,4, 2,4 : 0,06 ; Q2 priorités
   7 − 3 · (−2)³, (−2) − 4 · (3 − 8)) et sur le MER 10e (NO37 « Que sais-je ? » : sommes et différences de relatifs, écriture
   simplifiée, produits et quotients). Même mécanisme que la 11e (NO11) : une entrée VARX par niveau, réservée à la 10e
   (f.co = [10], f.only), posée ici (paquet 10s, 10e seule) ; formes existantes reprises par leur ctx (renommé quand le même
   ctx désigne deux techniques) ; niveaux = difficulté (1 = automatismes de 10e, 2 = enchaînement, 3 = niveau de l'évaluation),
   chaque niveau mélange au moins 3 techniques (TECH). UP10 ne remonte plus ces notions (src/engine.js). */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const P_ = (v) => (v < 0 ? "(" + D(v) + ")" : D(v)); /* négatif entre parenthèses */
  const S_ = (v) => (v < 0 ? "(" + D(v) + ")" : "(+" + D(v) + ")"); /* relatif écrit avec son signe */
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [10] });
  const old = (id, lv, ctxs, tag) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co || (f.co.includes(10) && !f.d10)), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => (!f.co || f.co.includes(10)) && !f.d10));
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [10] }, tag ? { ctx: q.ctx + "-" + tag } : {}); } return null; };

  // ---------- produit de plusieurs facteurs (règle des signes ; MER NO37 4, référentiel 10NO1.05) ----------
  const prodSignes = (hard) => () => { const n = hard ? pk([4, 5]) : 3, f = []; for (let i = 0; i < n; i++) f.push((R.rand() < 0.55 ? -1 : 1) * pk(hard ? [1, 2, 2, 3, 5, 10] : [2, 3, 4, 5, 6])); const v = f.reduce((a, b) => a * b, 1), neg = f.filter((x) => x < 0).length;
    if (!neg || Math.abs(v) > 600 || Math.abs(v) < 2) return null;
    return Qv("Calcule : " + M(f.map(S_).join(" \\cdot ")), v, neg + " facteur" + (neg > 1 ? "s" : "") + " négatif" + (neg > 1 ? "s" : "") + " : " + (neg % 2 ? "nombre impair, le produit est négatif" : "nombre pair, le produit est positif") + ". " + M(f.map((x) => Math.abs(x)).join(" \\cdot ") + " = " + Math.abs(v)) + ", donc " + M(D(v)) + ".",
      { ctx: "prod-signes", guide: [GS("Combien de facteurs négatifs ?", neg, M(neg) + " : " + (neg % 2 ? "impair → négatif." : "pair → positif.")), GS("Produit des valeurs absolues ?", Math.abs(v), M(Math.abs(v)) + "."), GS("Résultat (avec le signe) ?", v, M(D(v)) + ".")],
        traps: [TR(-v, "Compte les facteurs négatifs : " + neg + (neg % 2 ? " (impair → négatif)." : " (pair → positif).")), TR(f.reduce((a, b) => a + b, 0), "Ce sont des produits, pas une somme.")] }); };
  // ---------- −a² et (−a)² (évaluation commune Q1.4 « −3² ») ----------
  const puissComp = () => { const a = pk([2, 3, 4, 5]), b = pk([2, 3]);
    const sq = ["-" + a + "^2", -a * a, M("-" + a + "^2 = -" + a * a) + " : sans parenthèses, le carré porte sur " + a + " seulement"], sqp = ["(-" + a + ")^2", a * a, M("(-" + a + ")^2 = " + a * a) + " : le carré porte sur " + M("-" + a)],
      cb = ["(-" + b + ")^3", -(b ** 3), M("(-" + b + ")^3 = -" + b ** 3) + " : exposant impair, négatif"], m1 = ["(-1)^3", -1, M("(-1)^3 = -1")], cbp = [b + "^3", b ** 3, M(b + "^3 = " + b ** 3)];
    const [A, op, B] = pk([[sq, "-", cb], [sqp, "-", cbp], [sq, "\\cdot", m1], [cb, "+", sqp], [sq, "+", cb]]), v = op === "+" ? A[1] + B[1] : op === "-" ? A[1] - B[1] : A[1] * B[1];
    if (v === 0 || v === 1 || v === -1) return null;
    return Qv("Calcule : " + M(A[0] + " " + op + " " + B[0]), v, A[2] + " ; " + B[2] + ". Résultat : " + M(P_(A[1]) + " " + op + " " + P_(B[1]) + " = " + D(v)) + ".",
      { ctx: "puiss-comp", guide: [GS(M(A[0]) + " = ?", A[1], A[2] + "."), GS(M(B[0]) + " = ?", B[1], B[2] + "."), GS("Résultat ?", v, M(D(v)) + ".")],
        traps: [TR(A === sq ? (op === "+" ? a * a + B[1] : op === "-" ? a * a - B[1] : a * a * B[1]) : op === "+" ? A[1] - B[1] : A[1] + B[1], A === sq ? M("-" + a + "^2 = -" + a * a) + " : sans parenthèses, le signe « − » n'est pas élevé au carré." : "Vérifie l'opération entre les deux puissances."), TR(-v, "Vérifie les signes des puissances.")] }); };
  // ---------- priorités avec relatifs, modèle de l'évaluation commune (Q2) ----------
  const evalPrio = (ctx) => () => { const k = pk([1, 2]);
    if (k === 1) { const a = R.int(3, 9), b = R.int(2, 4), c = pk([2, 3]), p = (-c) ** 3, v = a - b * p;
      return Qv("Calcule en écrivant les étapes : " + M(a + " - " + b + " \\cdot (-" + c + ")^3"), v, "D'abord la puissance : " + M("(-" + c + ")^3 = " + p) + " ; puis le produit : " + M(b + " \\cdot (" + p + ") = " + b * p) + " ; enfin " + M(a + " - (" + b * p + ") = " + a + " + " + -b * p + " = " + v) + ".",
        { ctx, guide: [GS(M("(-" + c + ")^3") + " = ?", p, M(p) + " (exposant impair : négatif)."), GS(M(b + " \\cdot (" + p + ")") + " = ?", b * p, M(b * p) + "."), GS(M(a + " - (" + b * p + ")") + " = ?", v, M(v) + ".")],
          traps: [TR((a - b) * p, "La puissance et la multiplication passent avant la soustraction."), TR(a - b * c ** 3, M("(-" + c + ")^3") + " est négatif (exposant impair)."), TR(a + b * p, "Moins un négatif : " + M("- (" + b * p + ") = +" + -b * p) + ".")] }); }
    const a = R.int(2, 9), b = R.int(2, 6), c = R.int(1, 6), d = R.int(c + 2, c + 9), v = -a - b * (c - d);
    return Qv("Calcule en écrivant les étapes : " + M("(-" + a + ") - " + b + " \\cdot (" + c + " - " + d + ")"), v, "Parenthèse : " + M(c + " - " + d + " = " + (c - d)) + " ; produit : " + M(b + " \\cdot (" + (c - d) + ") = " + b * (c - d)) + " ; " + M("(-" + a + ") - (" + b * (c - d) + ") = -" + a + " + " + -b * (c - d) + " = " + v) + ".",
      { ctx, guide: [GS(M(c + " - " + d) + " = ?", c - d, M(c - d) + "."), GS(M(b + " \\cdot (" + (c - d) + ")") + " = ?", b * (c - d), M(b * (c - d)) + "."), GS("Résultat ?", v, M(v) + ".")],
        traps: [TR((-a - b) * (c - d), "La multiplication passe avant la soustraction : on ne calcule pas " + M("(-" + a + ") - " + b) + " d'abord."), TR(-a + b * (c - d), "Moins un négatif devient plus.")] }); };
  // ---------- écriture simplifiée d'une somme algébrique (MER NO37, référentiel 10NO1.04) ----------
  const simplifiee = (n) => () => { const t = []; for (let i = 0; i < n; i++) t.push([i ? pk(["+", "-"]) : "", (R.rand() < 0.5 ? -1 : 1) * R.int(2, 19)]);
    const w = t.map(([op, v]) => (op === "-" ? -v : v)), s = w.reduce((a, b) => a + b, 0), E = t.map(([op, v], i) => (i ? " " + op + " " : "") + S_(v)).join(""), Es = w.map((x, i) => (i ? (x < 0 ? " - " : " + ") : x < 0 ? "-" : "") + Math.abs(x)).join("");
    if (t.filter(([op, v]) => op === "-" && v < 0).length < 1 || Math.abs(s) < 2) return null;
    return Qv("Écris sans parenthèses (écriture simplifiée), puis calcule : " + M(E), s, "Soustraire, c'est ajouter l'opposé : " + M(E + " = " + Es) + " = " + M(D(s)) + ".",
      { ctx: "simplifiee", guide: [GS("Somme des termes positifs de " + M(Es) + " ?", w.filter((x) => x > 0).reduce((a, b) => a + b, 0), M(w.filter((x) => x > 0).join(" + ") || "0") + "."), GS("Somme des termes négatifs ?", w.filter((x) => x < 0).reduce((a, b) => a + b, 0), M(D(w.filter((x) => x < 0).reduce((a, b) => a + b, 0))) + "."), GS("Résultat ?", s, M(D(s)) + ".")],
        traps: [TR(t.reduce((a, [op, v]) => a + (op === "-" ? -Math.abs(v) : v), 0), "« − (−a) » devient « + a » : moins un négatif, c'est plus."), TR(-s, "Vérifie le signe : compare le total des positifs et celui des négatifs.")] }); };
  // ---------- somme de relatifs décimaux (10NO1.03) ----------
  const sommeDec = (n) => () => { const t = []; for (let i = 0; i < n; i++) t.push((R.rand() < 0.55 ? -1 : 1) * pk([0.5, 0.75, 1.25, 2.5, 3.5, 4.25, 1.8, 2.4, 0.6]));
    const s = r6(t.reduce((a, b) => a + b, 0)); if (Math.abs(s) < 0.1 || t.every((x) => x < 0) || t.every((x) => x > 0)) return null;
    return Qv("Calcule : " + M(t.map(S_).join(" + ")), s, "Positifs : " + M(D(r6(t.filter((x) => x > 0).reduce((a, b) => a + b, 0))))+ " ; négatifs : " + M(D(r6(t.filter((x) => x < 0).reduce((a, b) => a + b, 0)))) + " ; somme " + M(D(s)) + ".",
      { ctx: "somme-dec", guide: [GS("Somme des positifs ?", r6(t.filter((x) => x > 0).reduce((a, b) => a + b, 0)), "On additionne les termes positifs."), GS("Somme des négatifs ?", r6(t.filter((x) => x < 0).reduce((a, b) => a + b, 0)), "On additionne les termes négatifs."), GS("Somme totale ?", s, M(D(s)) + ".")],
        traps: [TR(r6(t.reduce((a, b) => a + Math.abs(b), 0)), "Les signes comptent : un négatif fait reculer."), TR(-s, "Vérifie le signe du résultat.")] }); };
  // ---------- arrondir un décimal (ordre de grandeur, 10NO1.01) ----------
  const arrondirDec = (hard) => () => { const [p, lab] = pk(hard ? [[1, "au dixième"], [2, "au centième"]] : [[2, "au centième"], [1, "au dixième"], [0, "à l'unité"]]); let x;
    if (hard) { const e = 10 ** p; x = r6((Math.floor(R.int(10, 990) / 10) * 10 + 9) / e + pk([6, 7, 8]) / (e * 10) + R.int(1, 9) / (e * 100)); } else x = r6(R.int(1000, 99999) / 1000);
    const v = r6(Math.round(x * 10 ** p) / 10 ** p); if (Math.abs(v - x) < 1e-9) return null;
    const vT = v.toFixed(p).replace(".", "{,}"); /* au centième : 75,50 (zéro gardé) */
    return Qv("Arrondis " + M(D(x)) + " " + lab + ".", v, "On regarde le chiffre qui suit le rang demandé : " + (Math.round(x * 10 ** p) > Math.floor(x * 10 ** p) ? "5 ou plus, on arrondit au-dessus" : "moins de 5, on garde") + " : " + M(vT) + ".",
      { ctx: "arrondir-dec", guide: [GS("Troncature " + lab + " (on coupe sans arrondir) ?", r6(Math.floor(x * 10 ** p) / 10 ** p), M(D(r6(Math.floor(x * 10 ** p) / 10 ** p))) + "."), GS("Arrondi " + lab + " ?", v, M(vT) + ".")],
        traps: [TR(r6(Math.floor(x * 10 ** p) / 10 ** p), "Regarde le chiffre suivant : 5 ou plus, on arrondit au-dessus."), TR(r6(Math.ceil(x * 10 ** p) / 10 ** p), "Regarde le chiffre suivant : moins de 5, on garde le chiffre."), TR(r6(Math.round(x * 10 ** (p + 1)) / 10 ** (p + 1)), "Vérifie le rang : " + lab + "."), TR(r6(Math.round(x * 10 ** Math.max(0, p - 1)) / 10 ** Math.max(0, p - 1)), "Vérifie le rang : " + lab + ".")] }); };

  // ===================== niveaux =====================
  const C10 = (f) => () => { const q = f(); if (q) q.co = [10]; return q; };
  const L10 = {};
  const add = (id, lv, fns) => { (L10[id] = L10[id] || {})[lv] = C10(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv); }); };
  add("rel", 1, [old("rel", 1, ["addition", "moins-negatif"]), old("rel", 1, ["produit", "division"]), old("rel", 1, ["temperature", "plongeur"]), prodSignes(false), old("rel", 2, ["puiss-par", "puiss-sans-par"])]);
  add("rel", 2, [old("rel", 2, ["priorite"]), old("rel", 2, ["suite"]), old("rel", 2, ["puiss-par", "puiss-sans-par"]), old("rel", 2, ["denivele", "ecart-temp"]), prodSignes(true)]);
  add("rel", 3, [evalPrio("eval-prio"), old("rel", 3, ["crochets", "fraction-rel"]), old("rel", 3, ["valeur-x"]), old("rel", 3, ["gauche-droite"]), old("rel", 3, ["moyenne"]), puissComp]);
  add("reladd", 1, [old("reladd", 1, ["signes-contraires", "meme-signe"]), old("reladd", 1, ["compte", "ascenseur"]), old("reladd", 2, ["moins-negatif"]), sommeDec(3)]);
  add("reladd", 2, [old("reladd", 2, ["erreur"]), simplifiee(4), old("reladd", 2, ["ecart-altitude", "ecart-temperature"]), old("reladd", 2, ["temperature", "plongeur"]), sommeDec(4)]);
  add("reladd", 3, [old("reladd", 3, ["opposes"]), old("reladd", 3, ["regrouper"]), old("reladd", 3, ["solde"]), simplifiee(6), sommeDec(5)]);
  add("prio", 1, [old("prio", 1, ["div", "pm"]), old("prio", 1, ["2prod"]), old("prio", 1, ["taxi", "achat", "piscine"]), old("prio", 2, ["paren", "crochet"])]);
  add("prio", 2, [old("prio", 2, ["barre"]), old("prio", 2, ["erreur"]), old("prio", 2, ["rel"]), old("prio", 3, ["carre-pos"]), old("prio", 2, ["crochet"])]);
  add("prio", 3, [old("prio", 3, ["frac", "crochet3"]), old("prio", 3, ["carre", "puiss"]), old("prio", 3, ["quotient-carre", "puiss-dec"]), evalPrio("rel-puiss")]);
  add("decadd", 1, [old("decadd", 1, ["calcul"]), old("decadd", 1, ["complete"]), old("decadd", 1, ["monnaie"]), old("decadd", 3, ["parenthese"])]);
  add("decadd", 2, [old("decadd", 2, ["calcul"]), old("decadd", 2, ["colis", "ruban", "bouteille"]), old("decadd", 2, ["ecart-lancer", "ecart-course", "ecart-saut"]), old("decadd", 3, ["enchainement"]), old("decadd", 3, ["parenthese"])]);
  add("decadd", 3, [old("decadd", 3, ["temperature"]), old("decadd", 3, ["budget"]), old("decadd", 3, ["enchainement"]), old("decadd", 3, ["parenthese"])]);
  add("decmul", 1, [old("decmul", 1, ["calcul"]), old("decmul", 1, ["puissance10"]), old("decmul", 1, ["achat"]), old("decmul", 2, ["aire"])]);
  add("decmul", 2, [old("decmul", 2, ["erreur"]), old("decmul", 2, ["fromage", "tissu"]), old("decmul", 2, ["tapis"]), old("decmul", 3, ["petit"])]);
  add("decmul", 3, [old("decmul", 3, ["petit"]), old("decmul", 3, ["grammes"]), old("decmul", 3, ["carre"]), old("decmul", 2, ["erreur"])]);
  add("decdiv", 1, [old("decdiv", 1, ["calcul"], "ent"), old("decdiv", 1, ["puissance10"]), old("decdiv", 1, ["facture", "dépense", "cadeau"]), old("decdiv", 2, ["calcul"])]);
  add("decdiv", 2, [old("decdiv", 2, ["calcul"]), old("decdiv", 2, ["complete"]), old("decdiv", 2, ["sachets", "barre", "verres"]), old("decdiv", 3, ["inverse"])]);
  add("decdiv", 3, [old("decdiv", 3, ["calcul"], "dec"), old("decdiv", 3, ["prixkilo"]), old("decdiv", 3, ["inverse"]), old("decdiv", 2, ["complete"])]);
  add("ordgr", 1, [old("ordgr", 1, ["arrondir"]), old("ordgr", 1, ["somme", "difference"]), old("ordgr", 1, ["achats"]), old("ordgr", 2, ["produit"])]);
  add("ordgr", 2, [old("ordgr", 2, ["essence"]), old("ordgr", 2, ["produit"]), old("ordgr", 2, ["verifier"]), old("ordgr", 1, ["achats"]), arrondirDec(false)]);
  add("ordgr", 3, [old("ordgr", 3, ["partage"]), old("ordgr", 3, ["quotient"]), old("ordgr", 3, ["fois-decimal"]), old("ordgr", 1, ["somme", "difference"]), arrondirDec(true)]);
  for (const id of Object.keys(L10)) for (const lv of [1, 2, 3]) { const f = () => L10[id][lv](); f.co = [10]; f.only = true; f.d10 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const T10 = {
    rel: [["Additionner et soustraire des relatifs", ["addition", "moins-negatif", "suite"]], ["Multiplier et diviser (règle des signes, plusieurs facteurs)", ["produit", "division", "gauche-droite", "prod-signes"]], ["Puissances de relatifs (−3² ou (−3)²)", ["puiss-sans-par", "puiss-par", "puiss-comp"]], ["Enchaîner les opérations (priorités, crochets, valeur d'une expression)", ["priorite", "crochets", "fraction-rel", "valeur-x", "eval-prio"]], ["Problèmes (températures, altitudes, moyenne)", ["temperature", "plongeur", "denivele", "ecart-temp", "moyenne"]]],
    reladd: [["Additionner des relatifs (entiers, décimaux)", ["signes-contraires", "meme-signe", "somme-dec"]], ["Soustraire (ajouter l'opposé), écriture simplifiée", ["moins-negatif", "erreur", "simplifiee", "regrouper", "opposes"]], ["Problèmes (comptes, altitudes, températures)", ["compte", "ascenseur", "ecart-altitude", "ecart-temperature", "temperature", "plongeur", "solde"]]],
    prio: [["La multiplication et la division avant l'addition", ["div", "pm", "2prod"]], ["Parenthèses, crochets, barre de fraction", ["paren", "crochet", "barre", "crochet3", "frac"]], ["Puissances dans un calcul", ["carre", "puiss", "carre-pos", "quotient-carre", "puiss-dec"]], ["Traduire une situation, trouver l'erreur", ["taxi", "achat", "piscine", "erreur"]], ["Priorités avec des relatifs", ["rel", "rel-puiss"]]],
    decadd: [["Additionner, soustraire (aligner les virgules)", ["calcul", "complete", "enchainement"]], ["Parenthèses", ["parenthese"]], ["Problèmes (monnaie, écarts, budget)", ["monnaie", "colis", "ruban", "bouteille", "ecart-lancer", "ecart-course", "ecart-saut", "temperature", "budget"]]],
    decmul: [["Multiplier des décimaux (placer la virgule)", ["calcul", "puissance10", "petit", "erreur"]], ["Aires (rectangle, carré)", ["aire", "tapis", "carre"]], ["Prix (quantité · prix unitaire)", ["achat", "fromage", "tissu", "grammes"]]],
    decdiv: [["Diviser par un entier, par 10, 100, 0,1…", ["calcul-ent", "puissance10", "inverse"]], ["Diviser par un décimal (rendre le diviseur entier)", ["calcul", "calcul-dec", "complete"]], ["Problèmes (partage, contenants, prix au kilo)", ["facture", "dépense", "cadeau", "sachets", "barre", "verres", "prixkilo"]]],
    ordgr: [["Arrondir", ["arrondir", "arrondir-dec"]], ["Estimer une somme, une différence", ["somme", "difference", "achats"]], ["Estimer un produit, un quotient (vérifier un calcul)", ["produit", "essence", "verifier", "partage", "quotient", "fois-decimal"]]] };
  const C10L = {
    rel: ["Les 4 opérations, plusieurs facteurs, problèmes", "Puissances, priorités, écarts", "Expressions complètes (niveau de l'évaluation)"],
    reladd: ["Additionner, soustraire un négatif, comptes", "Écriture simplifiée, écarts, décimaux", "Longues sommes algébriques, regrouper"],
    prio: ["× et ÷ avant + et −, parenthèses, situations", "Barre de fraction, erreur, relatifs, carrés", "Crochets, puissances, relatifs (évaluation)"],
    decadd: ["Calculer, compléter, rendre la monnaie", "Soustractions, écarts, enchaînements", "Budget, températures, parenthèses"],
    decmul: ["Produits, × 0,01, prix, aires", "Placer la virgule, prix, grandes aires", "Petits décimaux, grammes, carrés"],
    decdiv: ["÷ un entier, ÷ 1'000, partages, ÷ un décimal", "÷ un décimal, compléter, contenants", "÷ 0,06 et 0,1, prix au kilo"],
    ordgr: ["Arrondir, estimer une somme, un produit", "Estimer un prix, vérifier, arrondir un décimal", "Estimer un quotient, arrondis délicats"] };
  const prof10 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 10); };
  const getter = (O, id, v10) => { if (!O) return; const d = Object.getOwnPropertyDescriptor(O, id), get0 = d && d.get, v0 = d && !d.get ? d.value : undefined;
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof10() ? v10 : get0 ? get0() : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T10)) { if (typeof TECH !== "undefined") getter(TECH, id, T10[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C10L[id]); }
})();
/* 01.12 c (/contenu, 10e « prêt pour le test », chapitres 2 à 6 : Aires et périmètres, Écriture fractionnaire, 3D, Unités,
   Puissances et racines) : même mécanisme que le chapitre 1 ci-dessus (une entrée VARX par niveau, f.co = [10], f.only,
   paquet 10s ; TECH et COMPS de 10e par accesseurs ; niveaux = difficulté, au moins 3 techniques et 4 formes par niveau).
   Modèles : proposition d'évaluation commune 10e LS v0 (sans calculatrice, π = 3 : Q3 fractions, Q4 réservoir, Q5–Q7
   puissances, notation scientifique, racines, Q11 quart de disque et secteur, Q12 prisme, Q13 cylindre et capacité), TS
   « Fractions » 10LS d'un collègue (ranger, tableau des écritures, décomposition, 4 opérations, problèmes), MER 10e.
   Formes de base des générateurs (GEN, sans étiquette) reprises par leur énoncé (B : étiquette ctx propre à la 10e). */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const F = (n, d) => frac(n, d); /* fraction irréductible (TeX) */
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => Object.assign({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [10] }, o.fig ? { fig: o.fig } : {});
  const PI3 = "Utilise " + M("\\pi = 3") + ".";
  /* forme existante (VAR / VARX d'autres classes exclus) choisie par son ctx ; tag : ctx renommé (même ctx, autre technique) */
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co || (f.co.includes(10) && !f.d10)), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => (!f.co || f.co.includes(10)) && !f.d10));
  const old = (id, lv, ctxs, tag) => () => { const fs = pool(id, lv);
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [10] }, tag ? { ctx: q.ctx + "-" + tag } : {}); } return null; };
  /* forme de base (générateur ou variante sans ctx) reconnue à son énoncé */
  const B = (id, lv, re, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && re.test(String(q.q))) return Object.assign(q, { ctx, co: [10] }); } return null; };
  const L10 = {}, T10 = {}, C10L = {};
  const add = (id, lv, fns) => { (L10[id] = L10[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) { q.co = [10]; return q; } } const q = GEN[id](lv); q.co = [10]; return q; }; };

  // ===================== 10e · 2. Aires et périmètres =====================
  // ---- disque (10GM1.01–04) ----
  const pi3Perim = () => { const [obj, w, u] = pk([["une table ronde", "Quelle longueur de galon faut-il pour en faire le tour", "cm"], ["un bassin circulaire", "Quelle est la longueur de sa bordure", "m"], ["une piste de cirque circulaire", "Quelle est la longueur de son bord", "m"], ["un gâteau rond", "Quelle longueur de ruban faut-il pour en faire le tour", "cm"]]);
    const byD = R.rand() < 0.5, r = u === "cm" ? pk([15, 20, 25, 30, 35, 40]) : R.int(3, 14), d = 2 * r, v = 6 * r;
    return Qv(PI3 + " La figure représente " + obj + " " + (byD ? "de diamètre " + M(d) : "de rayon " + M(r)) + " " + u + ". " + w + " (en " + u + ") ?", v,
      (byD ? M("P = \\pi \\cdot d = 3 \\cdot " + d) : M("P = 2 \\cdot \\pi \\cdot r = 2 \\cdot 3 \\cdot " + r)) + " ; " + M("P = " + v) + " " + u + ".",
      { ctx: "pi3-perim", fig: FIG.disk((byD ? "d = " + d : "r = " + r) + " " + u), guide: [GS("Diamètre (en " + u + ") ?", d, M("d = " + d) + " " + u + "."), GS("Périmètre " + M("P = \\pi \\cdot d") + " ?", v, M("P = 3 \\cdot " + d + " = " + v) + " " + u + ".")],
        traps: [TR(3 * r, "Le périmètre vaut " + M("2\\pi r") + " : n'oublie pas le facteur 2."), TR(3 * r * r, "Ça, c'est l'aire " + M("\\pi r^2") + "."), TR(12 * r, "Le diamètre vaut " + M("2r") + " : " + M("P = \\pi \\cdot d") + ", pas " + M("\\pi \\cdot 2d") + ".")] }); };
  const roueDist = () => { const r = pk([20, 25, 30, 35, 40, 50]), n = pk([20, 40, 50, 100, 200]), p = 6 * r, v = (p * n) / 100;
    return Qv(PI3 + " Une roue de " + M(r) + " cm de rayon fait " + M(n) + " tours complets sans glisser. Quelle distance parcourt-elle (en m) ?", v,
      "Un tour : " + M("2 \\cdot 3 \\cdot " + r + " = " + p) + " cm ; " + M(n) + " tours : " + M(p + " \\cdot " + n + " = " + D(p * n)) + " cm, soit " + M(D(v)) + " m.",
      { ctx: "roue-dist", fig: FIG.disk("r = " + r + " cm"), guide: [GS("Longueur d'un tour (périmètre, en cm) ?", p, M("2 \\cdot 3 \\cdot " + r + " = " + p) + " cm."), GS("Distance pour " + n + " tours (en cm) ?", p * n, M(D(p * n)) + " cm."), GS("En mètres ?", v, M(D(v)) + " m.")],
        traps: [TR(p * n, "La distance est demandée en mètres : divise les centimètres par 100."), TR((3 * r * n) / 100, "Un tour = le périmètre " + M("2\\pi r") + " (facteur 2).")] }); };
  const rayonAire = () => { const r = R.int(3, 12), A = r * r, pi3 = R.rand() < 0.5;
    if (pi3) return Qv(PI3 + " Un disque a une aire de " + M(3 * A) + " cm². Quel est son rayon (en cm) ?", r, M("\\pi r^2 = " + 3 * A) + ", donc " + M("r^2 = " + 3 * A + " : 3 = " + A) + " et " + M("r = \\sqrt{" + A + "} = " + r) + " cm.",
      { ctx: "rayon-aire", guide: [GS(M("r^2") + " = ?", A, M(3 * A + " : 3 = " + A) + "."), GS(M("r") + " = ?", r, M("\\sqrt{" + A + "} = " + r) + " cm.")], traps: [TR(A, "C'est " + M("r^2") + " : prends encore la racine carrée."), TR((3 * A) / 6, "L'aire vaut " + M("\\pi r^2") + ", pas " + M("2\\pi r") + " (c'est le périmètre).")] });
    return Qv("Un disque a une aire de " + M(A + "\\pi") + " cm². Quel est son rayon (en cm) ?", r, M("\\pi r^2 = " + A + "\\pi") + ", donc " + M("r^2 = " + A) + " et " + M("r = " + r) + " cm.",
      { ctx: "rayon-aire", guide: [GS(M("r^2") + " = ?", A, M("r^2 = " + A) + "."), GS(M("r") + " = ?", r, M("r = \\sqrt{" + A + "} = " + r) + " cm.")], traps: [TR(A, "C'est " + M("r^2") + " : prends encore la racine carrée."), TR(A / 2, "L'aire vaut " + M("\\pi r^2") + ", pas " + M("2\\pi r") + " (c'est le périmètre).")] }); };
  const secteurPi3 = (what) => () => { let r, a; do { r = pk([4, 6, 8, 10, 12, 18, 20]); a = pk([30, 45, 60, 90, 120, 150, 240]); } while ((r * a) % 60 || (r * r * a) % 120);
    const arc = (r * a) / 60, A = (r * r * a) / 120, k = F(a, 360), P = 2 * r + arc;
    const intro = PI3 + " Un secteur circulaire a un rayon de " + M(r) + " cm et un angle au centre de " + M(a + "°") + ". ";
    if (what === "arc") return Qv(intro + "Calcule la longueur de son arc (en cm).", arc, "Fraction du disque : " + M("\\frac{" + a + "}{360} = " + k) + " ; " + M("\\ell = 2 \\cdot 3 \\cdot " + r + " \\cdot " + k + " = " + arc) + " cm.",
      { ctx: "arc-pi3", fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Périmètre du cercle entier (en cm) ?", 6 * r, M("2 \\cdot 3 \\cdot " + r + " = " + 6 * r) + " cm."), GS("Fraction du cercle : " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M(k) + "."), GS("Longueur de l'arc (en cm) ?", arc, M(arc) + " cm.")],
        traps: [TR(6 * r, "C'est le cercle entier : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TR(A, "Ça, c'est l'aire du secteur (avec " + M("\\pi r^2") + ").")] });
    if (what === "aire") return Qv(intro + "Calcule son aire (en cm²).", A, "Fraction du disque : " + M("\\frac{" + a + "}{360} = " + k) + " ; " + M("A = 3 \\cdot " + r + "^2 \\cdot " + k + " = " + A) + " cm².",
      { ctx: "sect-pi3", fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Aire du disque entier (en cm²) ?", 3 * r * r, M("3 \\cdot " + r + "^2 = " + 3 * r * r) + " cm²."), GS("Fraction du disque : " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M(k) + "."), GS("Aire du secteur (en cm²) ?", A, M(A) + " cm².")],
        traps: [TR(3 * r * r, "C'est le disque entier : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TR(arc, "Ça, c'est la longueur de l'arc (avec " + M("2\\pi r") + ").")] });
    return Qv(intro + "Calcule son périmètre (le contour complet, en cm).", P, "Arc : " + M("2 \\cdot 3 \\cdot " + r + " \\cdot " + k + " = " + arc) + " cm ; le contour a aussi deux rayons : " + M("P = " + arc + " + 2 \\cdot " + r + " = " + P) + " cm.",
      { ctx: "perim-secteur", fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Longueur de l'arc (en cm) ?", arc, M(arc) + " cm."), GS("Périmètre : arc + deux rayons ?", P, M(arc + " + " + 2 * r + " = " + P) + " cm.")],
        traps: [TR(arc, "C'est l'arc seul : le contour du secteur comprend aussi les deux rayons."), TR(arc + r, "Il y a DEUX rayons dans le contour.")] }); };
  add("disque", 1, [B("disque", 1, /périmètre d'un cercle de rayon/, "c-rayon"), B("disque", 1, /cercle de diamètre/, "c-diam"), B("disque", 1, /roue/, "roue"), B("disque", 1, /Quel est son rayon/, "rayon"), B("disque", 2, /aire d'un disque de rayon/, "a-rayon"), pi3Perim]);
  add("disque", 2, [B("disque", 2, /diamètre de .*aire/, "a-diam"), B("disque", 2, /périmètre de .*aire/, "a-perim"), old("disque", 2, ["erreur"]), roueDist, B("disque", 3, /longueur de l'arc/, "arc"), B("disque", 3, /aire d'un secteur/, "secteur"), rayonAire]);
  add("disque", 3, [B("disque", 3, /Quel est son angle/, "secteur-angle"), secteurPi3("arc"), secteurPi3("aire"), secteurPi3("perim"), rayonAire, B("disque", 2, /périmètre de .*aire/, "a-perim")]);
  T10.disque = [["Périmètre d'un cercle (rayon, diamètre, roue)", ["c-rayon", "c-diam", "roue", "pi3-perim", "roue-dist"]], ["Aire d'un disque", ["a-rayon", "a-diam", "a-perim", "erreur"]],
    ["Arc et secteur (fraction " + "angle / 360)", ["arc", "secteur", "secteur-angle", "arc-pi3", "sect-pi3", "perim-secteur"]], ["Retrouver le rayon", ["rayon", "rayon-aire"]]];
  C10L.disque = ["Périmètre, aire, rayon (π ou π = 3)", "Aire depuis le diamètre ou le périmètre, arc, secteur", "Secteurs avec π = 3, angle, périmètre du secteur"];
  // ---- aire3 : décomposition (10GM1.05) ----
  const quartPi3 = () => { const a = pk([4, 6, 8, 10, 12, 20]), Q = (3 * a * a) / 4, v = a * a - Q;
    return Qv(PI3 + " La figure montre un carré de " + M(a) + " cm de côté et un quart de disque centré en un sommet (rayon " + M(a) + " cm). Calcule l'aire de la surface grisée (en cm²).", v,
      "Carré : " + M(a + "^2 = " + a * a) + " cm² ; quart de disque : " + M("3 \\cdot " + a + "^2 : 4 = " + D(Q)) + " cm² ; surface grisée : " + M(a * a + " - " + D(Q) + " = " + D(v)) + " cm².",
      { ctx: "quart-pi3", fig: FIG.quarterSquare(a + " cm"), guide: [GS("Aire du carré (en cm²) ?", a * a, M(a * a) + " cm²."), GS("Aire du quart de disque (en cm²) ?", Q, M("3 \\cdot " + a * a + " : 4 = " + D(Q)) + " cm²."), GS("Aire grisée (en cm²) ?", v, M(D(v)) + " cm².")],
        traps: [TR(Q, "C'est l'aire du quart de disque ; on demande la partie grisée (carré moins quart de disque)."), TR(a * a - 3 * a * a, "On retire un QUART de disque, pas le disque entier."), TR(a * a - (3 * a * a) / 2, "Un quart de disque : divise l'aire du disque par 4.")] }); };
  const fenetrePerim = () => { const Lr = pk([60, 80, 100, 120]), H = 10 * R.int(9, 15), arc = (3 * Lr) / 2, v = Lr + 2 * H + arc;
    return Qv(PI3 + " Une fenêtre a la forme d'un rectangle de " + M(Lr) + " cm de large et " + M(H) + " cm de haut, surmonté d'un demi-disque de " + M(Lr) + " cm de diamètre. Quelle longueur de joint faut-il pour en faire le tour (en cm) ?", v,
      "Contour : le bas (" + M(Lr) + " cm), les deux côtés (" + M("2 \\cdot " + H + " = " + 2 * H) + " cm) et le demi-cercle (" + M("3 \\cdot " + Lr + " : 2 = " + arc) + " cm) ; " + M("P = " + Lr + " + " + 2 * H + " + " + arc + " = " + v) + " cm.",
      { ctx: "fenetre-perim", guide: [GS("Le bas et les deux côtés (en cm) ?", Lr + 2 * H, M(Lr + " + 2 \\cdot " + H + " = " + (Lr + 2 * H)) + " cm."), GS("Le demi-cercle " + M("\\pi \\cdot d : 2") + " (en cm) ?", arc, M("3 \\cdot " + Lr + " : 2 = " + arc) + " cm."), GS("Périmètre (en cm) ?", v, M(v) + " cm.")],
        traps: [TR(2 * Lr + 2 * H + arc, "Le haut du rectangle n'est pas sur le contour : il est remplacé par le demi-cercle."), TR(Lr + 2 * H + 3 * Lr, "C'est un DEMI-cercle : " + M("\\pi \\cdot d : 2") + ".")] }); };
  const perimQuart = () => { const a = pk([4, 6, 8, 10, 12, 20]), arc = (3 * a) / 2, v = 2 * a + arc;
    return Qv(PI3 + " La figure montre un carré de " + M(a) + " cm de côté dont on a retiré un quart de disque centré en un sommet (rayon " + M(a) + " cm). Calcule le périmètre de la surface grisée (en cm).", v,
      "Contour : deux côtés du carré (" + M("2 \\cdot " + a + " = " + 2 * a) + " cm) et l'arc de quart de cercle (" + M("2 \\cdot 3 \\cdot " + a + " : 4 = " + D(arc)) + " cm) ; " + M("P = " + 2 * a + " + " + D(arc) + " = " + D(v)) + " cm.",
      { ctx: "perim-quart", fig: FIG.quarterSquare(a + " cm"), guide: [GS("Côtés du carré sur le contour (en cm) ?", 2 * a, M("2 \\cdot " + a + " = " + 2 * a) + " cm."), GS("Arc de quart de cercle (en cm) ?", arc, M("6 \\cdot " + a + " : 4 = " + D(arc)) + " cm."), GS("Périmètre (en cm) ?", v, M(D(v)) + " cm.")],
        traps: [TR(4 * a, "Le contour de la surface grisée n'est pas celui du carré : deux côtés sont remplacés par l'arc."), TR(2 * a + 6 * a, "Un QUART de cercle : divise le périmètre par 4."), TR(4 * a + arc, "Seuls deux côtés du carré bordent la surface grisée.")] }); };
  const carreDemi = () => { const a = pk([2, 4, 6, 8, 10]), r = a / 2, d1 = (3 * r * r) / 2, v = a * a + 4 * d1;
    return Qv(PI3 + " Une rosace est formée d'un carré de " + M(a) + " cm de côté et de quatre demi-disques construits vers l'extérieur sur ses côtés (diamètre = côté du carré). Calcule l'aire de la rosace (en cm²).", v,
      "Carré : " + M(a + "^2 = " + a * a) + " cm² ; un demi-disque de rayon " + M(D(r)) + " cm : " + M("3 \\cdot " + D(r) + "^2 : 2 = " + D(d1)) + " cm² ; " + M("A = " + a * a + " + 4 \\cdot " + D(d1) + " = " + D(v)) + " cm².",
      { ctx: "carre-demidisques", guide: [GS("Aire du carré (en cm²) ?", a * a, M(a * a) + " cm²."), GS("Rayon d'un demi-disque (en cm) ?", r, M(a + " : 2 = " + D(r)) + " cm."), GS("Aire d'un demi-disque (en cm²) ?", d1, M(D(d1)) + " cm²."), GS("Aire de la rosace (en cm²) ?", v, M(D(v)) + " cm².")],
        traps: [TR(a * a + 4 * 3 * a * a / 2, "Le rayon est la moitié du côté : " + M(D(r)) + " cm."), TR(a * a + 2 * d1, "Il y a QUATRE demi-disques."), TR(a * a + 4 * 2 * d1, "Ce sont des DEMI-disques : divise l'aire du disque par 2.")] }); };
  /* 10.12 (/contenu, « Je sais… » 10e : calculer l'aire d'un trapèze avec la formule, ligne sans question) : la formule
     A = (B + b) · h : 2, directe (niveau 1), puis en situation (prix d'un terrain, unités mélangées, niveau 2). Étalons : MER 10e
     (GM68, parcelle en trapèze rectangle), champ de 10e. */
  const trapFormule = () => { for (let t = 0; t < 30; t++) { const B = R.int(7, 18), b = R.int(3, B - 3), h = R.int(3, 12), A = ((B + b) * h) / 2; if ([B, b, h].includes(A) || B + b === h) continue;
      return Qv("Calcule l'aire d'un trapèze dont les bases (côtés parallèles) mesurent " + M(B) + " cm et " + M(b) + " cm, et dont la hauteur mesure " + M(h) + " cm (en cm²).", A,
        M("A = \\frac{(B + b) \\cdot h}{2} = \\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = \\frac{" + (B + b) * h + "}{2} = " + D(A)) + " cm².",
        { ctx: "trapeze-formule", fig: FIG.trapezoid("B = " + B + " cm", "b = " + b + " cm", "h = " + h + " cm"), guide: [GS("Somme des bases " + M("B + b") + " (en cm) ?", B + b, M(B + " + " + b + " = " + (B + b)) + "."), GS(M("(B + b) \\cdot h") + " ?", (B + b) * h, M((B + b) + " \\cdot " + h + " = " + (B + b) * h) + "."), GS("Aire : on divise par 2 (en cm²) ?", A, M(D(A)) + " cm².")],
          traps: [TR((B + b) * h, "Tu as oublié de diviser par 2 : la formule est " + M("\\frac{(B + b) \\cdot h}{2}") + "."), TR((B * h) / 2, "Il faut la somme des DEUX bases, " + M("B + b") + "."), TR(B * b * h / 2, "On additionne les bases, on ne les multiplie pas."), TR(B * h, "C'est l'aire d'un rectangle de côtés " + M(B) + " et " + M(h) + ", plus grand que le trapèze."), TR(2 * (B + b) + h, "C'est une aire : on multiplie par la hauteur.")] }); } return null; };
  const trapSituation = () => { const k = pk(["prix", "unites"]);
    if (k === "prix") { for (let t = 0; t < 30; t++) { const B = 10 * R.int(6, 15), b = 10 * R.int(3, B / 10 - 2), h = 5 * R.int(6, 14), p = pk([45, 60, 75, 80, 120, 150]), A = ((B + b) * h) / 2, P = A * p; if (A % 1) continue;
        return Qv("Un terrain a la forme d'un trapèze : ses deux côtés parallèles mesurent " + M(B) + " m et " + M(b) + " m, et ils sont distants de " + M(h) + " m. Il est vendu " + M(p) + " CHF le m². Quel est son prix (en CHF) ?", P,
          "Aire : " + M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + D(A)) + " m² ; prix : " + M(D(A) + " \\cdot " + p + " = " + D(P)) + " CHF.",
          { ctx: "trapeze-prix", fig: FIG.trapezoid(B + " m", b + " m", h + " m"), guide: [GS("Aire du terrain (en m²) ?", A, M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + D(A)) + " m²."), GS("Prix (en CHF) ?", P, M(D(A) + " \\cdot " + p + " = " + D(P)) + " CHF.")],
            traps: [TR(2 * P, "L'aire du trapèze se divise par 2 : " + M("\\frac{(B + b) \\cdot h}{2}") + "."), TR(A, "C'est l'aire : multiplie-la par le prix du m²."), TR(((B * h) / 2) * p, "Il faut la somme des deux côtés parallèles.")] }); } return null; }
    for (let t = 0; t < 30; t++) { const B = R.int(12, 25) * 10, b = R.int(6, B / 10 - 3) * 10, h = R.int(4, 15) * 10, A = ((B + b) * h) / 2 / 10000; /* B, b, h en cm ; aire en m² */
      if (Math.round(A * 1000) !== A * 1000) continue; const Bm = B / 100;
      return Qv("Une plaque de verre a la forme d'un trapèze : la grande base mesure " + M(D(Bm)) + " m, la petite base " + M(b) + " cm et la hauteur " + M(h) + " cm. Calcule son aire (en m²).", A,
        "Tout en mètres : " + M("B = " + D(Bm)) + " m, " + M("b = " + D(b / 100)) + " m, " + M("h = " + D(h / 100)) + " m ; " + M("A = \\frac{(" + D(Bm) + " + " + D(b / 100) + ") \\cdot " + D(h / 100) + "}{2} = " + D(A)) + " m².",
        { ctx: "trapeze-unites", fig: FIG.trapezoid(D(Bm).replace("{,}", ",") + " m", b + " cm", h + " cm"), guide: [GS("Petite base en mètres ?", b / 100, M(b + " \\text{ cm} = " + D(b / 100)) + " m."), GS("Hauteur en mètres ?", h / 100, M(D(h / 100)) + " m."), GS("Aire (en m²) ?", A, M(D(A)) + " m².")],
          traps: [TR(((B + b) * h) / 2, "C'est l'aire en cm² : 1 m² = 10'000 cm²."), TR(((Bm + b) * h) / 2, "Mets toutes les longueurs dans la même unité avant de calculer."), TR(2 * A, "Divise par 2 : " + M("\\frac{(B + b) \\cdot h}{2}") + ".")] }); } return null; };
  add("aire3", 1, [B("aire3", 1, /accolé/, "accoles"), B("aire3", 1, /surmonté d'un triangle/, "maison"), B("aire3", 1, /lettre T/, "lettre-t"), B("aire3", 3, /bassin carré/, "pelouse-bassin"), quartPi3, trapFormule]);
  add("aire3", 2, [(() => { const td = B("aire3", 2, /trapèze rectangle/, "trapeze-decoupe"); return () => { R.rand(); R.rand(); return pk([td, trapSituation])(); }; })() /* 10.12 : trapèzes (découpe, prix, unités) dans une seule entrée, pour ne pas diluer les autres formes de 10e (tests/parcours.html niv10) */, B("aire3", 2, /guirlande/, "fanions"), B("aire3", 2, /façade/, "facade"), B("aire3", 3, /cadre/, "cadre"), old("aire3", 2, ["quart-disque"]), old("aire3", 2, ["demi-disque-fenetre"]), fenetrePerim]);
  add("aire3", 3, [B("aire3", 3, /chemin/, "chemin"), old("aire3", 3, ["stade-perim"]), old("aire3", 3, ["stade-aire"]), perimQuart, carreDemi, quartPi3]);
  T10.aire3 = [["Aire d'un trapèze (formule, situations)", ["trapeze-formule", "trapeze-prix", "trapeze-unites"]], ["Additionner des aires (figures accolées)", ["accoles", "maison", "lettre-t", "fanions", "facade", "trapeze-decoupe"]], ["Soustraire des aires (cadre, chemin, bassin)", ["cadre", "chemin", "pelouse-bassin"]],
    ["Aires avec des parties de disque", ["quart-disque", "demi-disque-fenetre", "stade-aire", "quart-pi3", "carre-demidisques"]], ["Périmètres par décomposition", ["stade-perim", "fenetre-perim", "perim-quart"]]];
  C10L.aire3 = ["Figures accolées, bassin, quart de disque, aire d'un trapèze", "Découper, cadre, fenêtre, quart de disque, trapèze en situation", "Chemin, stade, rosace, contours"];
  // ---- grandmanq (10GM1.06) ----
  const rPerim = () => { const r = R.int(3, 15), P = 6 * r;
    return Qv(PI3 + " Un cercle a un périmètre de " + M(P) + " cm. Quel est son rayon (en cm) ?", r, M("2 \\cdot 3 \\cdot r = " + P) + ", donc " + M("r = " + P + " : 6 = " + r) + " cm.",
      { ctx: "r-perim", guide: [GS("Diamètre " + M("d = P : \\pi") + " (en cm) ?", 2 * r, M(P + " : 3 = " + 2 * r) + " cm."), GS("Rayon (en cm) ?", r, M(2 * r + " : 2 = " + r) + " cm.")], traps: [TR(2 * r, "C'est le diamètre : le rayon en est la moitié."), TR(P / 3 / 3, "Le périmètre vaut " + M("2\\pi r") + " : divise par " + M("2 \\cdot 3 = 6") + ".")] }); };
  const rAire = () => { const r = R.int(2, 12), A = 3 * r * r, askD = R.rand() < 0.4;
    return Qv(PI3 + " Un disque a une aire de " + M(D(A)) + " cm². " + (askD ? "Quel est son diamètre (en cm) ?" : "Quel est son rayon (en cm) ?"), askD ? 2 * r : r, M("3 \\cdot r^2 = " + D(A)) + ", donc " + M("r^2 = " + D(A) + " : 3 = " + r * r) + " et " + M("r = " + r) + " cm" + (askD ? " ; diamètre " + M("d = 2 \\cdot " + r + " = " + 2 * r) + " cm." : "."),
      { ctx: "r-aire", guide: [GS(M("r^2") + " = ?", r * r, M(D(A) + " : 3 = " + r * r) + "."), GS(askD ? "Diamètre (en cm) ?" : "Rayon (en cm) ?", askD ? 2 * r : r, askD ? M("r = " + r) + " cm, " + M("d = " + 2 * r) + " cm." : M("r = \\sqrt{" + r * r + "} = " + r) + " cm.")],
        traps: [TR(r * r, "C'est " + M("r^2") + " : prends la racine carrée."), TR(askD ? r : 2 * r, askD ? "C'est le rayon : le diamètre est le double." : "C'est le diamètre : on demande le rayon.")] }); };
  const rectPerim = (aire) => () => { let L, l; do { L = R.int(5, 16); l = R.int(2, 12); } while (l >= L); const P = 2 * (L + l);
    return aire ? Qv("Un rectangle a un périmètre de " + M(P) + " cm et une longueur de " + M(L) + " cm. Quelle est son aire (en cm²) ?", L * l, "Demi-périmètre : " + M(P + " : 2 = " + (L + l)) + " cm ; largeur : " + M((L + l) + " - " + L + " = " + l) + " cm ; " + M("A = " + L + " \\cdot " + l + " = " + L * l) + " cm².",
      { ctx: "rect-perim-aire", guide: [GS("Largeur (en cm) ?", l, M(P + " : 2 - " + L + " = " + l) + " cm."), GS("Aire (en cm²) ?", L * l, M(L * l) + " cm².")], traps: [TR(L * (P - 2 * L), "La largeur vaut " + M("P : 2 - L") + " : n'oublie pas de diviser par 2."), TR(L * (P / 2), "Le demi-périmètre est " + M("L + \\ell") + " : enlève la longueur.")] })
      : Qv("Un rectangle a un périmètre de " + M(P) + " cm et une longueur de " + M(L) + " cm. Quelle est sa largeur (en cm) ?", l, M("2 \\cdot (" + L + " + \\ell) = " + P) + " ; " + M(L + " + \\ell = " + (L + l)) + " ; " + M("\\ell = " + l) + " cm.",
      { ctx: "rect-perim", guide: [GS("Demi-périmètre " + M("L + \\ell") + " (en cm) ?", L + l, M(P + " : 2 = " + (L + l)) + " cm."), GS("Largeur (en cm) ?", l, M((L + l) + " - " + L + " = " + l) + " cm.")], traps: [TR(P - 2 * L, "Le périmètre compte deux largeurs : " + M("(" + P + " - 2 \\cdot " + L + ") : 2") + "."), TR(P - L, "Enlève les DEUX longueurs, puis partage le reste entre les deux largeurs.")] }); };
  add("grandmanq", 1, [B("grandmanq", 1, /^Un rectangle a une aire/, "rect-larg"), B("grandmanq", 1, /^Un carré a une aire/, "carre-cote"), B("grandmanq", 1, /longueur double/, "rect-double"), B("grandmanq", 2, /^Un triangle a une aire/, "tri-haut"), rPerim]);
  add("grandmanq", 2, [B("grandmanq", 2, /parallélogramme a une aire/, "para-base"), B("grandmanq", 2, /trapèze/, "trap-haut"), B("grandmanq", 3, /losange/, "losange-diag"), rectPerim(false), rAire]);
  add("grandmanq", 3, [B("grandmanq", 3, /parallélogramme de base/, "para-meme-aire"), B("grandmanq", 3, /triangle de base/, "tri-meme-aire"), B("grandmanq", 2, /trapèze/, "trap-haut"), rectPerim(true), rAire]);
  T10.grandmanq = [["Côté d'un carré, dimension d'un rectangle", ["rect-larg", "carre-cote", "rect-double", "rect-perim", "rect-perim-aire"]], ["Hauteur ou base (triangle, parallélogramme, trapèze)", ["para-base", "tri-haut", "trap-haut"]],
    ["Même aire, diagonale d'un losange", ["para-meme-aire", "tri-meme-aire", "losange-diag"]], ["Rayon ou diamètre d'un cercle (π = 3)", ["r-perim", "r-aire"]]];
  C10L.grandmanq = ["Côté, largeur, hauteur d'un triangle, rayon", "Base, hauteur d'un trapèze, diagonale, rayon depuis l'aire", "Même aire, aire depuis le périmètre"];

  // ===================== 10e · 3. Écriture fractionnaire (et arithmétique) =====================
  const fac = (n) => { const f = []; let m = n; for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++; } if (e) f.push(e > 1 ? p + "^{" + e + "}" : String(p)); } if (m > 1) f.push(String(m)); return f.join(" \\cdot "); };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const FT = (v) => { for (let d = 1; d <= 2000; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return F(Math.round(v * d), d); return D(v); };
  // ---- premiers (10NO2.01) ----
  const decompSimp = (ctx, hard) => () => { const g = pk(hard ? [12, 18, 24, 28, 36, 45, 50, 60, 72] : [6, 10, 12, 14, 15, 20, 25]); let p, q; do { p = R.int(2, hard ? 12 : 9); q = R.int(2, hard ? 12 : 9); } while (gcd(p, q) !== 1 || p === q);
    const a = g * p, b = g * q, v = p / q;
    return Qv("Utilise la décomposition en produit de facteurs premiers pour rendre " + M("\\frac{" + a + "}{" + b + "}") + " irréductible.", v,
      M(a + " = " + fac(a)) + " et " + M(b + " = " + fac(b)) + " ; facteurs communs : " + M(fac(g) + " = " + g) + " ; " + M("\\frac{" + a + "}{" + b + "} = " + F(p, q)) + ".",
      { ctx, guide: [GS("Décompose " + M(a) + " : quel est le PGDC de " + M(a) + " et " + M(b) + " (produit des facteurs communs) ?", g, M(fac(g) + " = " + g) + "."), GS("Fraction irréductible ?", v, M(F(p, q)) + ".")],
        traps: [TR(b / a, "Garde le numérateur en haut : " + M(a) + " sur " + M(b) + "."), TR((p + 1) / q, "Divise le numérateur ET le dénominateur par les mêmes facteurs.")] }); };
  const carreDecomp = () => { const ps = [2, 3, 5, 7], e = pk([[3, 1, 0, 0], [1, 2, 1, 0], [1, 1, 2, 0], [3, 0, 1, 0], [1, 3, 0, 0], [2, 1, 1, 0], [0, 1, 2, 1], [3, 2, 1, 0], [2, 3, 1, 0], [1, 2, 0, 1], [3, 1, 1, 0], [0, 3, 1, 0], [1, 1, 0, 2], [0, 1, 1, 2]]); /* au moins deux exposants impairs : le multiplicateur n'est pas une donnée de l'énoncé */ const N = ps.reduce((a, p, i) => a * p ** e[i], 1);
    const k = ps.reduce((a, p, i) => a * (e[i] % 2 ? p : 1), 1), S = ps.map((p, i) => (e[i] ? (e[i] > 1 ? p + "^{" + e[i] + "}" : String(p)) : "")).filter(Boolean).join(" \\cdot ");
    return Qv("Le nombre " + M(N + " = " + S) + ". Par quel plus petit nombre entier faut-il le multiplier pour obtenir un carré parfait ?", k,
      "Dans un carré parfait, chaque exposant est pair. Exposants impairs : " + ps.filter((p, i) => e[i] % 2).map((p) => M(p)).join(", ") + " ; on multiplie par " + M(ps.filter((p, i) => e[i] % 2).join(" \\cdot ") + " = " + k) + " (" + M(N + " \\cdot " + k + " = " + N * k + " = " + Math.round(Math.sqrt(N * k)) + "^2") + ").",
      { ctx: "carre-decomp", guide: [GS("Combien de facteurs premiers ont un exposant impair ?", e.filter((x) => x % 2).length, ps.filter((p, i) => e[i] % 2).map((p) => M(p)).join(", ") + "."), GS("Produit de ces facteurs (le multiplicateur) ?", k, M(k) + ".")],
        traps: [TR(N, "On cherche le multiplicateur, pas le nombre."), TR(k * k, "Il suffit d'un facteur de chaque premier à exposant impair.")] }); };
  const decompPg = (ppmc) => () => { const g = pk([4, 6, 8, 12, 18, 20, 24, 30, 36, 45]); let x, y; do { x = pk([2, 3, 4, 5, 7, 9, 10]); y = pk([2, 3, 5, 7, 8, 9, 11]); } while (gcd(x, y) !== 1 || x === y);
    const A = g * x, Bn = g * y, m = g * x * y;
    return ppmc ? Qv("On donne " + M("a = " + fac(A)) + " et " + M("b = " + fac(Bn)) + ". Quel est le PPMC de " + M("a") + " et " + M("b") + " ?", m, "PPMC : chaque facteur premier avec son plus GRAND exposant : " + M(fac(m) + " = " + m) + ".",
      { ctx: "decomp-ppmc", guide: [GS("Calcule " + M("a") + " :", A, M("a = " + A) + "."), GS("PPMC (plus grands exposants) ?", m, M(fac(m) + " = " + m) + ".")], traps: [TR(g, "Ça, c'est le PGDC (plus petits exposants)."), TR(A * Bn, "Le produit " + M("a \\cdot b") + " est un multiple commun, pas le plus petit.")] })
      : Qv("On donne " + M("a = " + fac(A)) + " et " + M("b = " + fac(Bn)) + ". Quel est le PGDC de " + M("a") + " et " + M("b") + " ?", g, "PGDC : les facteurs premiers COMMUNS avec leur plus petit exposant : " + M(fac(g) + " = " + g) + ".",
      { ctx: "decomp-pgdc", guide: [GS("Facteurs communs avec le plus petit exposant : produit ?", g, M(fac(g) + " = " + g) + ".")], traps: [TR(m, "Ça, c'est le PPMC (plus grands exposants)."), TR(Math.min(A, Bn), "Le PGDC divise les deux nombres : prends seulement les facteurs communs.")] }); };
  add("premiers", 1, [B("premiers", 1, /Combien y a-t-il de nombres premiers/, "compte-premiers"), B("premiers", 1, /strictement supérieur/, "premier-sup"), B("premiers", 1, /strictement inférieur/, "premier-inf"), B("premiers", 2, /plus petit facteur premier/, "petit-facteur"), B("premiers", 3, /Quel nombre a pour décomposition/, "recompose"), decompSimp("decomp-simp", false)]);
  add("premiers", 2, [B("premiers", 2, /plus grand facteur premier/, "grand-facteur"), B("premiers", 2, /exposant de/, "exposant"), B("premiers", 2, /plus petit facteur premier/, "petit-facteur"), decompSimp("decomp-simp", false), decompPg(false), B("premiers", 1, /strictement supérieur/, "premier-sup")]);
  add("premiers", 3, [B("premiers", 3, /premiers différents/, "nb-distincts"), B("premiers", 3, /Combien de facteurs le produit/, "nb-facteurs"), carreDecomp, decompPg(true), decompSimp("decomp-simp", true), B("premiers", 1, /strictement inférieur/, "premier-inf")]);
  T10.premiers = [["Reconnaître les nombres premiers", ["compte-premiers", "premier-sup", "premier-inf"]], ["Décomposer en produit de facteurs premiers", ["petit-facteur", "grand-facteur", "exposant", "nb-distincts", "recompose", "nb-facteurs"]],
    ["Utiliser la décomposition (simplifier, PGDC, PPMC, carré parfait)", ["decomp-simp", "decomp-pgdc", "decomp-ppmc", "carre-decomp"]]];
  C10L.premiers = ["Nombres premiers, décomposer, simplifier", "Facteurs, exposants, PGDC par décomposition", "Carré parfait, PPMC, fractions plus grandes"];
  // ---- arith : PGDC, PPMC (10NO2.02) ----
  const pg3 = (ppmc) => () => { if (ppmc) { const t = pk([[4, 6, 10], [6, 8, 12], [4, 6, 9], [6, 10, 15], [8, 12, 18], [9, 12, 15], [10, 12, 15]]), m = lcm(lcm(t[0], t[1]), t[2]);
      return Qv("Détermine le PPMC de " + M(t[0]) + ", " + M(t[1]) + " et " + M(t[2]) + ".", m, t.map((x) => M(x + " = " + fac(x))).join(" ; ") + " ; PPMC (chaque facteur avec son plus grand exposant) : " + M(fac(m) + " = " + m) + ".",
        { ctx: "ppmc-3", guide: [GS("PPMC de " + M(t[0]) + " et " + M(t[1]) + " ?", lcm(t[0], t[1]), M(lcm(t[0], t[1])) + "."), GS("PPMC avec " + M(t[2]) + " ?", m, M(m) + ".")], traps: [TR(t[0] * t[1] * t[2], "Le produit est un multiple commun, mais pas le plus petit."), TR(lcm(t[0], t[1]), "Il faut aussi un multiple de " + M(t[2]) + ".")] }); }
    const g = pk([6, 8, 9, 12, 14, 15, 18]); let a, b, c; do { a = g * R.int(2, 9); b = g * R.int(2, 9); c = g * R.int(2, 9); } while (gcd(gcd(a / g, b / g), c / g) !== 1 || new Set([a, b, c]).size < 3);
    return Qv("Détermine le PGDC de " + M(a) + ", " + M(b) + " et " + M(c) + ".", g, [a, b, c].map((x) => M(x + " = " + fac(x))).join(" ; ") + " ; facteurs communs : " + M(fac(g) + " = " + g) + ".",
      { ctx: "pgdc-3", guide: [GS("PGDC de " + M(a) + " et " + M(b) + " ?", gcd(a, b), M(gcd(a, b)) + "."), GS("PGDC avec " + M(c) + " ?", g, M(g) + ".")], traps: [TR(gcd(a, b), "Il doit aussi diviser " + M(c) + "."), TR(lcm(lcm(a, b), c), "Ça, c'est un multiple commun ; on cherche le plus grand DIVISEUR commun.")] }); };
  add("arith", 1, [B("arith", 1, /Détermine le PGDC/, "pgdc"), B("arith", 1, /Par quel nombre faut-il simplifier/, "simp-pgdc"), B("arith", 1, /plus grand nombre qui divise/, "grand-div"), B("arith", 2, /Détermine le PPMC/, "ppcm"), B("arith", 3, /paver/, "pavage")]);
  add("arith", 2, [B("arith", 2, /plus petit dénominateur commun/, "ppcm-denom"), B("arith", 2, /à la fois multiple/, "ppcm-multiple"), B("arith", 1, /plus grand nombre qui divise/, "grand-div"), B("arith", 3, /sachets/, "sachets"), B("arith", 3, /bus/, "bus")]);
  add("arith", 3, [B("arith", 3, /bus/, "bus"), B("arith", 3, /sachets/, "sachets"), B("arith", 3, /paver/, "pavage"), pg3(false), pg3(true)]);
  T10.arith = [["PGDC (simplifier, plus grand diviseur commun)", ["pgdc", "simp-pgdc", "grand-div", "pgdc-3"]], ["PPMC (dénominateur commun, plus petit multiple commun)", ["ppcm", "ppcm-denom", "ppcm-multiple", "ppmc-3"]], ["Problèmes (sachets, pavage, horaires)", ["bus", "sachets", "pavage"]]];
  C10L.arith = ["PGDC, PPMC, pavage", "Dénominateur commun, multiples, sachets, bus", "Trois nombres, problèmes"];
  // ---- fracrep : comparer, ranger, encadrer (10NO2.03) ----
  const rangerMixte = () => { const fr = []; const seen = new Set(); let t = 0; while (fr.length < 5 && t++ < 60) { const d = pk([3, 4, 5, 6, 8, 9]), n = (R.rand() < 0.5 ? -1 : 1) * R.int(1, 2 * d - 1); if (gcd(Math.abs(n), d) !== 1) continue; const v = n / d; if (seen.has(r6(v))) continue; seen.add(r6(v)); fr.push([v, (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"]); }
    if (fr.length < 4) return null; const near = fr[0][0], dv = r6(Math.round(near * 100) / 100 + (R.rand() < 0.5 ? 0.01 : -0.01)); if (seen.has(dv) || Math.abs(dv - near) < 1e-9) return null; fr.push([dv, D(dv)]);
    if (fr.filter((x) => x[0] < 0).length < 2 || fr.filter((x) => x[0] > 0).length < 1) return null;
    const L = fr.slice().sort((a, b) => a[0] - b[0]), k = R.int(2, 4), ans = L[k - 1];
    const listT = fr.map((x) => x[1]).sort(() => R.rand() - 0.5).join(" \\ ;\\ ");
    return Qv("On range dans l'ordre croissant : " + M(listT) + ". Quel nombre est en " + (k === 2 ? "2e" : k === 3 ? "3e" : "4e") + " position ? (Recopie-le.)", ans[0],
      "Négatifs d'abord (le plus grand en valeur absolue est le plus petit), puis positifs : " + M(L.map((x) => x[1]).join(" < ")) + ". En " + k + "e position : " + M(ans[1]) + ".",
      { ctx: "ranger-mixte", guide: [GS("Le plus petit nombre de la liste ?", L[0][0], M(L[0][1]) + "."), GS("Le nombre en " + k + "e position ?", ans[0], M(ans[1]) + ".")],
        traps: [TR(L[L.length - k][0], "Ordre CROISSANT : du plus petit au plus grand ; chez les négatifs, " + M("-\\frac{3}{4} < -\\frac{1}{2}") + "."), TR(-ans[0], "Attention au signe.")] }); };
  add("fracrep", 1, [B("fracrep", 2, /plus proche de 1/, "proche-un"), B("fracrep", 2, /de ces deux fractions/, "compare"), old("fracrep", 2, ["neg-compare"]), B("fracrep", 3, /comprise entre deux entiers/, "encadrer"), old("fracrep", 2, ["neg-ranger"])]);
  add("fracrep", 2, [old("fracrep", 2, ["neg-compare"]), old("fracrep", 2, ["neg-ranger"]), rangerMixte, old("fracrep", 3, ["neg-encadrer"]), B("fracrep", 3, /Combien de nombres entiers/, "compter")]);
  add("fracrep", 3, [rangerMixte, old("fracrep", 3, ["neg-compter"]), old("fracrep", 3, ["neg-encadrer"]), B("fracrep", 3, /Combien de nombres entiers/, "compter"), old("fracrep", 2, ["neg-compare"])]);
  T10.fracrep = [["Comparer deux fractions", ["proche-un", "compare", "neg-compare"]], ["Ranger fractions et décimaux (positifs et négatifs)", ["neg-ranger", "ranger-mixte"]], ["Encadrer entre deux entiers, compter les entiers", ["encadrer", "compter", "neg-encadrer", "neg-compter"]]];
  C10L.fracrep = ["Comparer, encadrer, ranger", "Négatifs, fractions et décimaux mêlés", "Ranger, compter les entiers"];
  // ---- fracsimp (10NO2.04) ----
  const egales = () => { let p, q; do { p = R.int(1, 7); q = R.int(2, 9); } while (gcd(p, q) !== 1 || p === q); const ks = [2, 3, 4, 5, 6, 7, 9].sort(() => R.rand() - 0.5).slice(0, 5);
    const it = ks.map((k, i) => (i < 2 || R.rand() < 0.5 ? [k * p, k * q, true] : R.rand() < 0.5 ? [k * p + 1, k * q, false] : [k * p, k * q + k - 1, false])).filter((x) => x[0] > 0);
    const n = it.filter((x) => x[2] && gcd(x[0], x[1]) && x[0] * q === x[1] * p).length, bad = it.filter((x) => x[0] * q !== x[1] * p);
    if (bad.length < 1) return null;
    return Qv("Parmi ces fractions, combien sont égales à " + M("\\frac{" + p + "}{" + q + "}") + " : " + M(it.map((x) => "\\frac{" + x[0] + "}{" + x[1] + "}").join(" \\ ;\\ ")) + " ?", n,
      "On simplifie chacune (ou on compare les produits en croix) : " + it.map((x) => M("\\frac{" + x[0] + "}{" + x[1] + "}" + (x[0] * q === x[1] * p ? " = " + F(x[0], x[1]) : " \\neq \\frac{" + p + "}{" + q + "}"))).join(" ; ") + ". Égales à " + M("\\frac{" + p + "}{" + q + "}") + " : " + n + ", soit " + M(n) + ".",
      { ctx: "egales", traps: [TR(it.length, "Simplifie chaque fraction : certaines ne sont pas égales."), TR(n - 1, "Vérifie chaque fraction en la simplifiant.")] }); };
  add("fracsimp", 1, [B("fracsimp", 1, /amplifié/, "amplif"), B("fracsimp", 1, /Complète/, "complete"), B("fracsimp", 2, /Par quel nombre faut-il simplifier/, "simp-par"), egales]);
  add("fracsimp", 2, [B("fracsimp", 1, /Complète/, "complete"), B("fracsimp", 2, /Rends la fraction/, "irr-den"), B("fracsimp", 2, /Par quel nombre faut-il simplifier/, "simp-par"), egales, B("fracsimp", 3, /^Écris .*fraction irréductible/, "dec-frac")]);
  add("fracsimp", 3, [B("fracsimp", 3, /Rends la fraction/, "irr-grand"), decompSimp("decomp", true), B("fracsimp", 3, /^Écris .*fraction irréductible/, "dec-frac"), egales, B("fracsimp", 1, /Complète/, "complete")]);
  T10.fracsimp = [["Amplifier, compléter une égalité", ["amplif", "complete"]], ["Simplifier, rendre irréductible (aussi par décomposition)", ["simp-par", "irr-den", "irr-grand", "decomp"]], ["Reconnaître des fractions égales, décimal → fraction", ["egales", "dec-frac"]]];
  C10L.fracsimp = ["Amplifier, simplifier, fractions égales", "Irréductible, décimal → fraction", "Grandes fractions, décomposition"];
  // ---- fracconv (10NO2.05, périodiques 10NO2.10) ----
  add("fracconv", 1, [old("fracconv", 1, ["f2d", "d2f"]), old("fracconv", 1, ["p2d"]), old("fracconv", 1, ["test", "sport", "billes"]), old("fracconv", 2, ["compare"])]);
  add("fracconv", 2, [old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["per1"]), old("fracconv", 2, ["compare"]), old("fracconv", 1, ["d2f"])]);
  add("fracconv", 3, [old("fracconv", 3, ["soldes", "pdefrac"]), old("fracconv", 3, ["per2", "permixte"]), old("fracconv", 2, ["compare"]), old("fracconv", 2, ["f2p"])]);
  T10.fracconv = [["Fraction ↔ nombre décimal", ["f2d", "d2f"]], ["Pourcentages (↔ fraction, décimal ; proportion en %)", ["p2d", "p2f", "f2p", "test", "sport", "billes", "pdefrac", "soldes"]], ["Comparer des écritures différentes", ["compare"]], ["Nombre périodique → fraction", ["per1", "per2", "permixte"]]];
  C10L.fracconv = ["Fraction, décimal, pourcentage, comparer", "Fraction ↔ %, périodique simple", "Périodiques, % de fraction, soldes"];
  // ---- fracper (10NO2.10) ----
  const perDeux = (mixte) => () => { if (!mixte) { const ab = R.int(10, 98); if (ab % 11 === 0) return null; const g = gcd(ab, 99), v = ab / 99, s = String(ab);
      return Qv("Écris " + M("0{,}\\overline{" + s + "}") + " (soit " + M("0{,}" + s + s + s + "\\ldots") + ") sous forme de fraction irréductible.", v, "Période de deux chiffres : " + M("x = 0{,}\\overline{" + s + "}") + ", " + M("100x = " + s + "{,}\\overline{" + s + "}") + ", donc " + M("99x = " + ab) + " et " + M("x = \\frac{" + ab + "}{99}" + (g > 1 ? " = " + F(ab, 99) : "")) + ".",
        { ctx: "per-deux", guide: [GS(M("100x - x") + " = ?", ab, M("99x = " + ab) + "."), GS(M("x") + " (fraction irréductible) ?", v, M(F(ab, 99)) + ".")], traps: [TR(ab / 100, "Le nombre ne s'arrête pas : la période se répète, on divise par 99."), TR(ab / 90, "Période de deux chiffres : " + M("100x - x = 99x") + ".")] }); }
    const a = R.int(1, 9), bc = R.int(10, 98); if (bc % 11 === 0) return null; const N = a * 100 + bc - a, v = N / 990, s = String(bc);
    return Qv("Écris " + M("0{,}" + a + "\\overline{" + s + "}") + " (soit " + M("0{,}" + a + s + s + "\\ldots") + ") sous forme de fraction irréductible.", v, M("x = 0{,}" + a + "\\overline{" + s + "}") + " ; " + M("1000x = " + (a * 100 + bc) + "{,}\\overline{" + s + "}") + " et " + M("10x = " + a + "{,}\\overline{" + s + "}") + " ; " + M("990x = " + (a * 100 + bc) + " - " + a + " = " + N) + ", " + M("x = \\frac{" + N + "}{990} = " + F(N, 990)) + ".",
      { ctx: "per-mixte2", guide: [GS(M("1000x - 10x") + " = ?", N, M("990x = " + N) + "."), GS(M("x") + " (fraction irréductible) ?", v, M(F(N, 990)) + ".")], traps: [TR((a * 100 + bc) / 999, "Le " + a + " ne se répète pas : multiplie par 1000 et par 10, puis soustrais."), TR((a * 100 + bc) / 990, "Soustrais la partie qui ne se répète pas : " + M((a * 100 + bc) + " - " + a) + ".")] }); };
  add("fracper", 1, [B("fracper", 1, /répète le groupe/, "rang-groupe"), B("fracper", 1, /Dans l'écriture décimale de .*chiffre après/, "rang-frac"), B("fracper", 1, /quel chiffre se répète/, "chiffre-rep"), B("fracper", 2, /Combien de chiffres contient la période/, "periode-long"), B("fracper", 3, /^(?!.*seul le).*sous forme de fraction/, "per-entier")]);
  add("fracper", 2, [B("fracper", 2, /Combien de chiffres contient la période/, "periode-long"), B("fracper", 2, /\+/, "somme-neuviemes"), B("fracper", 2, /groupe de deux chiffres/, "groupe-deux"), B("fracper", 1, /Dans l'écriture décimale de .*chiffre après/, "rang-frac"), perDeux(false)]);
  add("fracper", 3, [B("fracper", 3, /seul le/, "per-mixte"), perDeux(false), perDeux(true), B("fracper", 2, /groupe de deux chiffres/, "groupe-deux"), B("fracper", 1, /Dans l'écriture décimale de .*chiffre après/, "rang-frac")]);
  T10.fracper = [["Lire une écriture périodique (chiffre de rang n)", ["rang-groupe", "rang-frac", "chiffre-rep"]], ["Période de l'écriture décimale d'une fraction", ["periode-long", "somme-neuviemes", "groupe-deux"]], ["Nombre périodique → fraction", ["per-entier", "per-mixte", "per-deux", "per-mixte2"]]];
  C10L.fracper = ["Période, chiffre de rang n, 1,222… → fraction", "Longueur de la période, 0,(ab) → fraction", "Périodiques mixtes → fraction"];
  // ---- fractout : problèmes de fractions (10NO2.12) ----
  const fracReste = () => { let a, b, c, d; do { b = pk([3, 4, 5, 6, 8]); a = R.int(1, b - 1); d = pk([2, 3, 4, 5]); c = R.int(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1);
    const [who, what, tot] = pk([["Noé", "son argent de poche", "de l'argent de départ"], ["Une famille", "son budget du mois", "du budget"], ["Une école", "son stock de cahiers", "du stock de départ"], ["Lina", "sa réserve de bonbons", "de la réserve de départ"]]), rest = ((b - a) * (d - c)) / (b * d);
    return Qv(who + " utilise d'abord " + M("\\frac{" + a + "}{" + b + "}") + " de " + what + ", puis " + M("\\frac{" + c + "}{" + d + "}") + " de ce qui reste. Quelle fraction " + tot + " reste-t-il ? (fraction irréductible)", rest,
      "Après la 1re étape, il reste " + M("1 - \\frac{" + a + "}{" + b + "} = " + F(b - a, b)) + ". On en utilise " + M("\\frac{" + c + "}{" + d + "}") + ", il en reste " + M("\\frac{" + (d - c) + "}{" + d + "}") + " : " + M("\\frac{" + (d - c) + "}{" + d + "} \\cdot " + F(b - a, b) + " = " + F((b - a) * (d - c), b * d)) + ".",
      { ctx: "frac-reste", guide: [GS("Fraction qui reste après la 1re étape ?", (b - a) / b, M(F(b - a, b)) + "."), GS("Fraction qui reste à la fin ?", rest, M(F((b - a) * (d - c), b * d)) + ".")],
        traps: [TR(1 - a / b - c / d, "La 2e fraction porte sur CE QUI RESTE, pas sur le tout : multiplie."), TR((a * c) / (b * d), "Ça, c'est une fraction utilisée ; on demande ce qui reste.")] }); };
  const reservoirAM = () => { let a, b, c, d; do { b = pk([3, 4, 5, 6, 7]); a = R.int(1, b - 1); d = pk([2, 3, 4, 5]); c = R.int(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1);
    const v = ((b - a) * c) / (b * d);
    return Qv("Le matin, on utilise " + M("\\frac{" + a + "}{" + b + "}") + " du contenu d'un réservoir d'eau. L'après-midi, on utilise " + M("\\frac{" + c + "}{" + d + "}") + " de ce qui reste. Quelle fraction du contenu TOTAL a-t-on utilisée l'après-midi ? (fraction irréductible)", v,
      "Reste après le matin : " + M("1 - \\frac{" + a + "}{" + b + "} = " + F(b - a, b)) + " ; l'après-midi : " + M("\\frac{" + c + "}{" + d + "} \\cdot " + F(b - a, b) + " = " + F((b - a) * c, b * d)) + " du contenu total.",
      { ctx: "reservoir-am", guide: [GS("Fraction qui reste après le matin ?", (b - a) / b, M(F(b - a, b)) + "."), GS("Fraction du total utilisée l'après-midi ?", v, M(F((b - a) * c, b * d)) + ".")],
        traps: [TR(c / d, "C'est une fraction de CE QUI RESTE : multiplie-la par la fraction restante."), TR((a * c) / (b * d), "Ce qui reste après le matin, c'est " + M(F(b - a, b)) + ", pas " + M("\\frac{" + a + "}{" + b + "}") + ".")] }); };
  add("fractout", 1, [B("fractout", 1, /^Calcule les/, "de-nombre"), B("fractout", 1, /trajet/, "trajet"), B("fractout", 1, /minutes/, "minutes"), B("fractout", 2, /gâteau/, "gateau"), B("fractout", 3, /d'un nombre valent/, "nombre")]);
  add("fractout", 2, [B("fractout", 2, /réservoir/, "reservoir-reste"), B("fractout", 2, /classe/, "garcons"), B("fractout", 3, /dépensé/, "argent"), fracReste, old("fractout", 2, ["erreur"])]);
  add("fractout", 3, [B("fractout", 3, /rempli aux/, "capacite"), B("fractout", 3, /dépensé/, "argent"), fracReste, reservoirAM, B("fractout", 2, /classe/, "garcons")]);
  T10.fractout = [["Fraction d'une quantité", ["de-nombre", "trajet", "minutes", "erreur"]], ["Ce qui reste", ["gateau", "reservoir-reste", "garcons"]], ["Retrouver le tout", ["nombre", "argent", "capacite"]], ["Fraction d'une fraction (du reste)", ["frac-reste", "reservoir-am"]]];
  C10L.fractout = ["Fraction d'une quantité, reste, le tout", "Reste, retrouver le tout, fraction du reste", "Capacité, réservoir (évaluation)"];
  // ---- pct (10NO2.11, 10NO2.12) ----
  const partPct = () => { const [tot, n, ctxT] = pk([[24, 18, "Dans une classe de 24 élèves, 18 ont un vélo."], [40, 14, "Sur 40 questions d'un test, Lina en réussit 14."], [25, 9, "Sur 25 élèves, 9 portent des lunettes."], [80, 52, "Sur 80 places d'un bus, 52 sont occupées."], [200, 46, "Sur 200 personnes interrogées, 46 préfèrent le train."], [16, 12, "Une équipe a gagné 12 matchs sur 16."], [50, 37, "Sur 50 graines plantées, 37 ont germé."]]), v = (100 * n) / tot;
    return Qv(ctxT + " Quel pourcentage cela représente-t-il ? (donne seulement le nombre)", v, M("\\frac{" + n + "}{" + tot + "} = " + D(n / tot) + " = " + D(v) + "\\,\\%") + ".",
      { ctx: "part-pct", guide: [GS("Fraction " + M("\\frac{" + n + "}{" + tot + "}") + " en décimal ?", n / tot, M(D(n / tot)) + "."), GS("En pourcentage ?", v, M(D(v) + "\\,\\%") + ".")], traps: [TR(n, "C'est le nombre, pas le pourcentage : divise par " + tot + "."), TR(100 - v, "C'est la part qui manque.")] }); };
  const pctDePct = () => { const [a, b] = pk([[3, 4], [2, 5], [4, 5], [1, 2], [3, 5], [2, 3]]), p = pk([20, 25, 40, 60, 75, 30]), v = (a / b) * p; if (Math.abs(v - Math.round(v * 10) / 10) > 1e-9) return null;
    return Qv("Dans une boulangerie, " + M("\\frac{" + a + "}{" + b + "}") + " des articles vendus sont des pains. Parmi ces pains, " + M(p + "\\,\\%") + " sont des baguettes. Quel pourcentage des articles vendus sont des baguettes ? (donne seulement le nombre)", v,
      M(p + "\\,\\% = \\frac{" + p + "}{100}") + " ; " + M("\\frac{" + p + "}{100} \\cdot \\frac{" + a + "}{" + b + "} = " + FT(v / 100)) + " des articles, soit " + M(D(v) + "\\,\\%") + ".",
      { ctx: "pct-de-pct", guide: [GS("Fraction des articles (" + M("\\frac{" + p + "}{100} \\cdot \\frac{" + a + "}{" + b + "}") + ") ?", v / 100, M(FT(v / 100)) + "."), GS("En pourcentage ?", v, M(D(v) + "\\,\\%") + ".")], traps: [TR(p, "Les baguettes sont " + p + " % des PAINS, pas de tous les articles."), TR(p * a, "Multiplie par la fraction " + M("\\frac{" + a + "}{" + b + "}") + ".")] }); };
  add("pct", 1, [B("pct", 1, /lait/, "lait"), B("pct", 1, /^Calcule/, "calc"), B("pct", 1, /école compte/, "college"), partPct, B("pct", 2, /baisse de/, "baisse")]);
  add("pct", 2, [B("pct", 2, /réduction/, "reduction"), old("pct", 2, ["erreur"]), B("pct", 2, /baisse de/, "baisse"), partPct, pctDePct, B("pct", 3, /club/, "club-depart")]);
  add("pct", 3, [B("pct", 3, /hausse/, "hausse-depart"), B("pct", 3, /club/, "club-depart"), B("pct", 3, /baisse/, "baisse-depart"), pctDePct, old("pct", 2, ["erreur"])]);
  T10.pct = [["Pourcentage d'une quantité", ["lait", "calc", "college"]], ["Exprimer une proportion en pourcentage", ["part-pct", "pct-de-pct"]], ["Augmentation, diminution", ["baisse", "reduction", "erreur"]], ["Retrouver la valeur de départ", ["hausse-depart", "club-depart", "baisse-depart"]]];
  C10L.pct = ["% d'une quantité, proportion en %, baisse", "Réduction, % d'un %, erreur", "Valeur de départ"];
  // ---- fracadd (10NO2.06, 10NO2.07) ----
  const evalDiff = () => { const P = pk([[4, 6], [6, 8], [8, 12], [6, 9], [10, 15], [4, 10], [9, 12]]); let a, c; do { a = R.int(1, P[0] - 1); c = R.int(1, P[1] - 1); } while (gcd(a, P[0]) !== 1 || gcd(c, P[1]) !== 1 || a / P[0] >= c / P[1]);
    const m = lcm(P[0], P[1]), n1 = (a * m) / P[0], n2 = (c * m) / P[1], v = (n1 - n2) / m;
    return Qv("Calcule et donne le résultat sous forme de fraction irréductible : " + M("\\frac{" + a + "}{" + P[0] + "} - \\frac{" + c + "}{" + P[1] + "}"), v,
      "Dénominateur commun " + M(m) + " (PPMC) : " + M("\\frac{" + n1 + "}{" + m + "} - \\frac{" + n2 + "}{" + m + "} = " + F(n1 - n2, m)) + ".",
      { ctx: "eval-diff", guide: [GS("Plus petit dénominateur commun ?", m, M(m) + "."), GS("Résultat (fraction irréductible) ?", v, M(F(n1 - n2, m)) + ".")], traps: [TR(-v, "Vérifie le signe : la 2e fraction est plus grande, le résultat est négatif."), TR((a - c) / (P[0] - P[1]), "On ne soustrait pas les dénominateurs : dénominateur commun d'abord.")] }); };
  const tsDec = () => { const [d1, t1] = pk([[0.75, "\\frac{3}{4}"], [0.25, "\\frac{1}{4}"], [0.5, "\\frac{1}{2}"], [1.5, "\\frac{3}{2}"]]), q = pk([3, 6, 9]), p = R.int(1, q - 1), x = pk([2.5, 1.2, 0.4, 3.5]), y = pk([1.6, 0.8, 2.2, 0.6]); if (gcd(p, q) !== 1) return null;
    const v = d1 + p / q + x - y; const fx = FT(x), fy = FT(y);
    return Qv("Calcule et donne le résultat sous forme de fraction irréductible : " + M(D(d1) + " + \\frac{" + p + "}{" + q + "} + " + D(x) + " - " + D(y)), v,
      "On écrit les décimaux en fractions : " + M(D(d1) + " = " + t1) + ", " + M(D(x) + " = " + fx) + ", " + M(D(y) + " = " + fy) + " ; " + M(t1 + " + \\frac{" + p + "}{" + q + "} + " + fx + " - " + fy + " = " + FT(v)) + ".",
      { ctx: "ts-dec", guide: [GS("Somme des décimaux " + M(D(d1) + " + " + D(x) + " - " + D(y)) + " ?", r6(d1 + x - y), M(D(r6(d1 + x - y))) + "."), GS("Résultat (fraction irréductible) ?", v, M(FT(v)) + ".")], traps: [TR(d1 + p / q + x + y, "Le dernier terme est soustrait.")] }); };
  const completeF = () => { let a, b, c, d; do { b = pk([4, 6, 8, 3, 5]); d = pk([3, 4, 6, 12, 2]); a = -R.int(1, b - 1); c = R.int(1, d - 1); } while (gcd(-a, b) !== 1 || gcd(c, d) !== 1 || b === d);
    const v = a / b - c / d; /* a/b − x = c/d → x = a/b − c/d */
    return Qv("Complète par une fraction irréductible : " + M("-\\frac{" + -a + "}{" + b + "} - \\ \\square\\ = \\frac{" + c + "}{" + d + "}"), v,
      M("\\square = -\\frac{" + -a + "}{" + b + "} - \\frac{" + c + "}{" + d + "} = " + FT(v)) + ". Contrôle : " + M("-\\frac{" + -a + "}{" + b + "} - (" + FT(v) + ") = \\frac{" + c + "}{" + d + "}") + ".",
      { ctx: "complete", guide: [GS("Le nombre cherché vaut " + M("-\\frac{" + -a + "}{" + b + "} - \\frac{" + c + "}{" + d + "}") + " : résultat ?", v, M(FT(v)) + ".")], traps: [TR(-v, "Vérifie le signe : contrôle en remplaçant le carré par ta réponse."), TR(a / b + c / d, "On soustrait le carré : " + M("\\square = -\\frac{" + -a + "}{" + b + "} - \\frac{" + c + "}{" + d + "}") + ".")] }); };
  const sandwich = () => { let a, b, c, d; do { b = pk([3, 4, 5, 6]); a = R.int(1, b - 1); d = pk([3, 4, 5, 6, 8]); c = R.int(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || b === d || a / b + c / d >= 1);
    const v = 1 - a / b - c / d, m = lcm(b, d);
    return Qv("Anne mange " + M("\\frac{" + a + "}{" + b + "}") + " de son sandwich avant son cours, puis " + M("\\frac{" + c + "}{" + d + "}") + " du sandwich après le cours. Quelle fraction du sandwich lui reste-t-il pour le soir ? (fraction irréductible)", v,
      M("1 - \\frac{" + a + "}{" + b + "} - \\frac{" + c + "}{" + d + "} = \\frac{" + m + " - " + (a * m) / b + " - " + (c * m) / d + "}{" + m + "} = " + FT(v)) + ".",
      { ctx: "sandwich", guide: [GS("Fraction mangée ?", a / b + c / d, M(FT(a / b + c / d)) + "."), GS("Fraction qui reste ?", v, M(FT(v)) + ".")], traps: [TR(a / b + c / d, "C'est ce qu'elle a mangé ; on demande ce qui reste."), TR(1 - (a + c) / (b + d), "Dénominateur commun d'abord.")] }); };
  add("fracadd", 1, [old("fracadd", 1, ["meme", "multiple"]), old("fracadd", 1, ["entier"]), old("fracadd", 2, ["ppcm"]), old("fracadd", 1, ["fete", "reservoir", "trajet"])]);
  add("fracadd", 2, [old("fracadd", 2, ["negatif", "trois"]), evalDiff, old("fracadd", 2, ["erreur"]), old("fracadd", 3, ["manquant"]), old("fracadd", 2, ["jardin", "budget", "pied"])]);
  add("fracadd", 3, [old("fracadd", 3, ["rel3", "entier-moins", "trois-pos"]), old("fracadd", 3, ["parmoins"]), completeF, tsDec, sandwich]);
  T10.fracadd = [["Même dénominateur, dénominateur multiple (de tête)", ["meme", "multiple", "entier"]], ["Dénominateur commun (PPMC), plusieurs termes, négatifs", ["ppcm", "trois", "trois-pos", "negatif", "rel3", "entier-moins", "eval-diff"]],
    ["Parenthèses, terme manquant, décimaux, erreur", ["parmoins", "manquant", "complete", "ts-dec", "erreur"]], ["Problèmes", ["fete", "reservoir", "trajet", "jardin", "budget", "pied", "sandwich"]]];
  C10L.fracadd = ["De tête, dénominateur commun, problèmes", "Négatifs, trois termes, erreur, problèmes", "Parenthèses, compléter, décimaux (évaluation)"];
  // ---- fracmul (10NO2.08) ----
  const evalDiv = () => { let a, b, c, d; do { b = pk([4, 6, 8, 9, 10, 12, 15]); a = R.int(1, 2 * b); d = pk([3, 5, 7, 9, 4]); c = R.int(2, 3 * d); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || gcd(a, c) === 1 && gcd(b, d) === 1);
    const v = -(a * d) / (b * c);
    return Qv("Calcule et donne le résultat sous forme de fraction irréductible : " + M("\\left(-\\frac{" + a + "}{" + b + "}\\right) : \\frac{" + c + "}{" + d + "}"), v,
      "Diviser, c'est multiplier par l'inverse : " + M("-\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + d + "}{" + c + "} = -\\frac{" + a * d + "}{" + b * c + "} = " + F(-a * d, b * c)) + ".",
      { ctx: "eval-div", guide: [GS("Inverse de " + M("\\frac{" + c + "}{" + d + "}") + " : " + M("\\frac{" + d + "}{" + c + "}") + ". Produit " + M("-\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + d + "}{" + c + "}") + " (irréductible) ?", v, M(F(-a * d, b * c)) + ".")],
        traps: [TR(-(a * c) / (b * d), "On multiplie par l'INVERSE du diviseur."), TR(-v, "Un négatif divisé par un positif donne un négatif.")] }); };
  const escargot = () => { const [n, d] = pk([[3, 2], [5, 4], [6, 4], [3, 4], [5, 2]]), L = pk([60, 120, 240, 150, 90]), v = L / (n / d); if (Math.abs(v - Math.round(v)) > 1e-9) return null;
    return Qv("Un escargot avance de " + M("\\frac{" + n + "}{" + d + "}") + " mètre par heure. Combien d'heures lui faut-il pour parcourir " + M(L) + " m ?", v,
      M(L + " : \\frac{" + n + "}{" + d + "} = " + L + " \\cdot \\frac{" + d + "}{" + n + "} = " + v) + " h.",
      { ctx: "escargot", guide: [GS("On divise la distance par la vitesse : " + M(L + " : \\frac{" + n + "}{" + d + "}") + " = ?", v, M(L + " \\cdot \\frac{" + d + "}{" + n + "} = " + v) + " h.")], traps: [TR(L * n / d, "On cherche une durée : DIVISE la distance par la vitesse.")] }); };
  add("fracmul", 1, [old("fracmul", 1, ["produit"]), old("fracmul", 1, ["entierx"]), old("fracmul", 2, ["division"]), old("fracmul", 1, ["cantine", "sentier", "velo"])]);
  add("fracmul", 2, [old("fracmul", 2, ["signes"]), evalDiv, old("fracmul", 2, ["parentier"]), old("fracmul", 2, ["erreur"]), old("fracmul", 2, ["recette", "bouteilles", "ruban"])]);
  add("fracmul", 3, [old("fracmul", 3, ["parendiv"]), old("fracmul", 3, ["etagee"]), old("fracmul", 3, ["priofrac"]), old("fracmul", 3, ["heritage"]), escargot, evalDiv]);
  T10.fracmul = [["Multiplier (simplifier avant de multiplier)", ["produit", "entierx", "signes"]], ["Diviser : multiplier par l'inverse", ["division", "parentier", "eval-div", "erreur"]], ["Enchaînements, fractions étagées", ["parendiv", "etagee", "priofrac"]],
    ["Problèmes", ["cantine", "sentier", "velo", "recette", "bouteilles", "ruban", "heritage", "escargot"]]];
  C10L.fracmul = ["Produits, quotients, fraction d'une quantité", "Signes, diviser (évaluation), problèmes", "Enchaînements, fractions étagées, problèmes"];
  // ---- fracops : 4 opérations dans ℚ (10NO2.09) et problèmes (10NO2.12) ----
  const evalPrioF = () => { for (let t = 0; t < 30; t++) { const c = R.int(1, 5), d = pk([3, 4, 5, 6]), e = R.int(2, 9), f = pk([2, 3, 4, 5, 8]); if (gcd(c, d) !== 1 || gcd(e, f) !== 1 || c * e === d * f) continue;
      const pn = (c * e) / gcd(c * e, d * f), pd = (d * f) / gcd(c * e, d * f), p = pn / pd; if (pd === 1 || pd > 12) continue; const k = R.int(2, 4), a = k * pd - pn, b = pd; if (a <= 0 || gcd(a, b) !== 1 || [a, b, c, d, e, f].includes(k)) continue; const v = k;
      return Qv("Calcule en écrivant les étapes, et donne le résultat sous forme de fraction irréductible ou d'entier : " + M(F(a, b) + " + \\frac{" + c + "}{" + d + "} \\cdot \\frac{" + e + "}{" + f + "}"), v,
        "La multiplication d'abord : " + M("\\frac{" + c + "}{" + d + "} \\cdot \\frac{" + e + "}{" + f + "} = " + FT(p)) + " ; puis " + M(F(a, b) + " + " + FT(p) + " = " + FT(v)) + ".",
        { ctx: "eval-prio", guide: [GS("Le produit " + M("\\frac{" + c + "}{" + d + "} \\cdot \\frac{" + e + "}{" + f + "}") + " ?", p, M(FT(p)) + "."), GS("Résultat ?", v, M(FT(v)) + ".")], traps: [TR((a / b + c / d) * (e / f), "La multiplication passe avant l'addition.")] }); } return null; };
  const tsPrio = () => { const a = pk([5, 3, 2]), b = pk([3, 4, 7]), c = pk([5, 2, 3]), d = pk([7, 9, 5]), e = pk([5, 1, 7]), f = pk([6, 4, 3]), g = pk([7, 5, 2]), h = pk([3, 2, 9]); if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || gcd(e, f) !== 1 || gcd(g, h) !== 1 || c === d || a === b) return null;
    const p1 = (a * c) / (b * d), q2 = -(e * h) / (f * g), v = p1 + q2;
    return Qv("Calcule et donne le résultat sous forme de fraction irréductible : " + M("\\frac{" + a + "}{" + b + "} \\cdot \\frac{" + c + "}{" + d + "} + \\frac{" + e + "}{" + f + "} : \\left(-\\frac{" + g + "}{" + h + "}\\right)"), v,
      "Produit : " + M(FT(p1)) + " ; quotient : " + M("\\frac{" + e + "}{" + f + "} \\cdot \\left(-\\frac{" + h + "}{" + g + "}\\right) = " + FT(q2)) + " ; somme : " + M(FT(p1) + " + (" + FT(q2) + ") = " + FT(v)) + ".",
      { ctx: "ts-prio", guide: [GS("Le produit ?", p1, M(FT(p1)) + "."), GS("Le quotient ?", q2, M(FT(q2)) + "."), GS("Résultat ?", v, M(FT(v)) + ".")], traps: [TR(p1 - q2, "Diviser par un négatif : le quotient est négatif."), TR(p1 + (e * g) / (f * h) * -1, "On multiplie par l'INVERSE du diviseur.")] }); };
  const tsDecF = () => { const [x, xt] = pk([[0.4, "\\frac{2}{5}"], [0.5, "\\frac{1}{2}"], [0.2, "\\frac{1}{5}"], [0.6, "\\frac{3}{5}"]]), [a, b] = pk([[12, 8], [9, 6], [7, 4], [5, 2]]), [c, d] = pk([[11, 6], [5, 6], [7, 3], [3, 4]]), [e, f] = pk([[1, 2], [1, 3], [2, 3]]);
    const n = a / b - x, m = c / d + e / f, v = n / m;
    return Qv("Calcule et donne le résultat sous forme de fraction irréductible : " + M("\\left(\\frac{" + a + "}{" + b + "} - " + D(x) + "\\right) : \\left(\\frac{" + c + "}{" + d + "} + \\frac{" + e + "}{" + f + "}\\right)"), v,
      M(D(x) + " = " + xt) + " ; 1re parenthèse : " + M(FT(n)) + " ; 2e parenthèse : " + M(FT(m)) + " ; " + M(FT(n) + " : " + FT(m) + " = " + FT(v)) + ".",
      { ctx: "ts-dec", guide: [GS("1re parenthèse ?", n, M(FT(n)) + "."), GS("2e parenthèse ?", m, M(FT(m)) + "."), GS("Quotient ?", v, M(FT(v)) + ".")], traps: [TR(m / n, "On divise la 1re parenthèse par la 2e, pas l'inverse."), TR(n * m, "Diviser, c'est multiplier par l'INVERSE.")] }); };
  const reservoirEval = () => { let a, b, c, d; do { b = pk([3, 4, 5, 6]); a = R.int(1, b - 1); d = pk([2, 3, 4, 5]); c = R.int(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1);
    const rest = ((b - a) * (d - c)) / (b * d), L = pk([60, 90, 120, 150, 180, 240]), C = L / rest; if (Math.abs(C - Math.round(C)) > 1e-9 || C > 5000) return null;
    return Qv("Le matin, on utilise " + M("\\frac{" + a + "}{" + b + "}") + " du contenu d'un réservoir d'eau. L'après-midi, on utilise " + M("\\frac{" + c + "}{" + d + "}") + " de ce qui reste. Il reste alors " + M(L) + " litres. Quelle est la contenance du réservoir (en litres) ?", C,
      "Fraction qui reste : " + M("\\frac{" + (d - c) + "}{" + d + "} \\cdot " + F(b - a, b) + " = " + F((b - a) * (d - c), b * d)) + " du contenu ; " + M(F((b - a) * (d - c), b * d) + " \\cdot C = " + L) + ", donc " + M("C = " + L + " : " + F((b - a) * (d - c), b * d) + " = " + D(C)) + " L.",
      { ctx: "reservoir-eval", guide: [GS("Fraction du contenu qui reste à la fin ?", rest, M(F((b - a) * (d - c), b * d)) + "."), GS("Contenance (en L) ?", C, M(D(C)) + " L.")],
        traps: [TR(L * rest, "Les " + L + " L sont une PARTIE du réservoir : divise par la fraction qui reste."), TR(L / (1 - a / b - c / d), "La 2e fraction porte sur ce qui reste après le matin.")] }); };
  const boulangerie = () => { const [a, b] = pk([[3, 4], [2, 5], [4, 5], [2, 3], [5, 6]]), p = pk([20, 25, 40, 60, 75]), v = (a * p) / (b * 100);
    return Qv("Dans une boulangerie, " + M("\\frac{" + a + "}{" + b + "}") + " des articles vendus sont des pains, et " + M(p + "\\,\\%") + " de ces pains sont des baguettes. Quelle fraction des articles vendus les baguettes représentent-elles ? (fraction irréductible)", v,
      M(p + "\\,\\% = " + F(p, 100)) + " ; " + M(F(p, 100) + " \\cdot \\frac{" + a + "}{" + b + "} = " + F(a * p, b * 100)) + ".",
      { ctx: "boulangerie", guide: [GS(M(p + "\\,\\%") + " en fraction irréductible ?", p / 100, M(F(p, 100)) + "."), GS("Fraction des articles ?", v, M(F(a * p, b * 100)) + ".")], traps: [TR(p / 100, "Ce sont " + p + " % des PAINS : multiplie par " + M("\\frac{" + a + "}{" + b + "}") + "."), TR(a / b - p / 100, "Une fraction d'une fraction : on MULTIPLIE.")] }); };
  add("fracops", 1, [old("fracops", 1, ["diff-negative"]), old("fracops", 1, ["produit"]), old("fracops", 1, ["quotient"]), evalPrioF, boulangerie]);
  add("fracops", 2, [old("fracops", 2, ["parenthese"]), old("fracops", 2, ["priorite"]), old("fracops", 2, ["div-entier"]), evalPrioF, old("fracops", 3, ["reservoir"])]);
  add("fracops", 3, [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), tsPrio, tsDecF, reservoirEval]);
  T10.fracops = [["Une opération dans ℚ (avec les signes)", ["diff-negative", "produit", "quotient"]], ["Priorités et parenthèses", ["parenthese", "priorite", "eval-prio", "ts-prio"]], ["Fractions étagées, carrés, décimaux", ["div-entier", "carre", "fraction-etagee", "ts-dec"]], ["Problèmes (réservoir, boulangerie)", ["reservoir", "reservoir-eval", "boulangerie"]]];
  C10L.fracops = ["Signes, priorités, fraction de fraction", "Parenthèses, priorités, réservoir", "Étagées, décimaux, réservoir (évaluation)"];

  // ===================== 10e · 4. 3D : espace, grandeurs et mesures =====================
  /* forme de base reconnue par un test sur la question (pas seulement l'énoncé) */
  const Bp = (id, lv, ok, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && ok(q)) return Object.assign(q, { ctx, co: [10] }); } return null; };
  const n0 = (q) => { const m = String(q.q).replace(/\{,\}/g, ".").match(/\d+(?:\.\d+)?/); return m ? +m[0] : NaN; };
  // ---- vol : prisme, pavé, cylindre (10GM2.01, 10GM2.04) ----
  const prismeRect = () => { const [a, b] = pk([[6, 8], [5, 12], [3, 4], [8, 15], [9, 12], [12, 16]]), H = pk([5, 10, 12, 15, 20, 25]), Ab = (a * b) / 2, v = Ab * H;
    return Qv("La base d'un prisme droit est un triangle rectangle dont les côtés de l'angle droit mesurent " + M(a) + " cm et " + M(b) + " cm. La hauteur du prisme est de " + M(H) + " cm. Calcule le volume du prisme (en cm³).", v,
      "Aire de la base : " + M("A_b = " + a + " \\cdot " + b + " : 2 = " + Ab) + " cm² ; " + M("V = A_b \\cdot h = " + Ab + " \\cdot " + H + " = " + D(v)) + " cm³.",
      { ctx: "prisme-rect", fig: FIG.prism(a + " cm", b + " cm", H + " cm", { right: true }), guide: [GS("Aire de la base (triangle rectangle, en cm²) ?", Ab, M(a + " \\cdot " + b + " : 2 = " + Ab) + " cm²."), GS("Volume (en cm³) ?", v, M(Ab + " \\cdot " + H + " = " + D(v)) + " cm³.")],
        traps: [TR(a * b * H, "La base est un TRIANGLE : son aire est la moitié de " + M(a + " \\cdot " + b) + "."), TR(Ab + H, "Volume = aire de la base FOIS hauteur.")] }); };
  const paveDim = () => { const a = pk([40, 50, 60, 80]), b = pk([20, 25, 30, 40]), h = pk([20, 25, 30, 40, 50]), L = (a * b * h) / 1000; if (!Number.isInteger(L * 10)) return null;
    return Qv("Un aquarium en forme de pavé droit a un fond de " + M(a) + " cm sur " + M(b) + " cm. Il contient " + M(D(L)) + " L d'eau. Quelle est la hauteur de l'eau (en cm) ?", h,
      M(D(L) + "\\ \\text{L} = " + D(L * 1000) + "\\ \\text{cm}^3") + " ; aire du fond " + M(a + " \\cdot " + b + " = " + a * b) + " cm² ; " + M("h = " + D(L * 1000) + " : " + a * b + " = " + h) + " cm.",
      { ctx: "pave-dim", guide: [GS("Volume en cm³ (1 L = 1'000 cm³) ?", L * 1000, M(D(L * 1000)) + " cm³."), GS("Aire du fond (en cm²) ?", a * b, M(a * b) + " cm²."), GS("Hauteur (en cm) ?", h, M(h) + " cm.")],
        traps: [TR(L / (a * b), "Convertis d'abord les litres en cm³ (1 L = 1'000 cm³)."), TR((L * 1000) / (a + b), "Divise par l'AIRE du fond " + M(a + " \\cdot " + b) + ".")] }); };
  const cylPi3 = (litres) => () => { const [d, h, u] = pk([[2, 1.5, "m"], [4, 2, "m"], [2, 3, "m"], [6, 2, "m"], [20, 30, "cm"], [10, 12, "cm"], [40, 50, "cm"]]), r = d / 2, V = r6(3 * r * r * h), Lt = u === "m" ? V * 1000 : V / 1000;
    const obj = u === "m" ? "Un réservoir cylindrique" : d >= 40 ? "Un tonneau cylindrique" : d >= 20 ? "Un seau cylindrique" : "Un pot cylindrique";
    if (!litres) return Qv(PI3 + " " + obj + " a un diamètre de " + M(D(d)) + " " + u + " et une hauteur de " + M(D(h)) + " " + u + ". Calcule son volume (en " + u + "³).", V,
      "Rayon " + M(D(r)) + " " + u + " ; " + M("V = \\pi \\cdot r^2 \\cdot h = 3 \\cdot " + D(r) + "^2 \\cdot " + D(h) + " = " + D(V)) + " " + u + "³.",
      { ctx: "cyl-pi3", fig: FIG.cylinder("d = " + D(d).replace("{,}", ",") + " " + u, "h = " + D(h).replace("{,}", ",") + " " + u), guide: [GS("Rayon (en " + u + ") ?", r, M(D(r)) + " " + u + "."), GS("Volume (en " + u + "³) ?", V, M(D(V)) + " " + u + "³.")],
        traps: [TR(r6(3 * d * d * h), "Le rayon est la moitié du diamètre."), TR(r6(6 * r * h), "Le volume utilise " + M("r^2") + " : " + M("V = \\pi r^2 h") + ".")] });
    return Qv(PI3 + " " + obj + " a un diamètre de " + M(D(d)) + " " + u + " et une hauteur de " + M(D(h)) + " " + u + ". Quelle est sa contenance (en litres) ?", Lt,
      M("V = 3 \\cdot " + D(r) + "^2 \\cdot " + D(h) + " = " + D(V)) + " " + u + "³ ; " + (u === "m" ? M("1\\ \\text{m}^3 = 1\\text{'}000\\ \\text{L}") : M("1\\text{'}000\\ \\text{cm}^3 = 1\\ \\text{L}")) + ", donc " + M(D(Lt)) + " L.",
      { ctx: "cyl-litres", fig: FIG.cylinder("d = " + D(d).replace("{,}", ",") + " " + u, "h = " + D(h).replace("{,}", ",") + " " + u), guide: [GS("Volume (en " + u + "³) ?", V, M(D(V)) + " " + u + "³."), GS("En litres ?", Lt, M(D(Lt)) + " L.")],
        traps: [TR(V, "Convertis en litres : " + (u === "m" ? "1 m³ = 1'000 L." : "1 L = 1'000 cm³.")), TR(u === "m" ? V * 100 : V / 100, "Vérifie la conversion : " + (u === "m" ? "1 m³ = 1'000 L." : "1 dm³ = 1'000 cm³ = 1 L."))] }); };
  const cylH = () => { const r = R.int(2, 6), h = R.int(3, 12), V = 3 * r * r * h;
    return Qv(PI3 + " Un cylindre de rayon " + M(r) + " cm a un volume de " + M(D(V)) + " cm³. Quelle est sa hauteur (en cm) ?", h, M("V = 3 \\cdot " + r + "^2 \\cdot h = " + 3 * r * r + " \\cdot h") + " ; " + M("h = " + D(V) + " : " + 3 * r * r + " = " + h) + " cm.",
      { ctx: "cyl-h", fig: FIG.cylinder("r = " + r + " cm", "h = ?"), guide: [GS("Aire de la base " + M("3 \\cdot r^2") + " (en cm²) ?", 3 * r * r, M(3 * r * r) + " cm²."), GS("Hauteur (en cm) ?", h, M(h) + " cm.")],
        traps: [TR(V / (3 * r), "La base a pour aire " + M("\\pi r^2") + " : divise par " + M(3 * r * r) + "."), TR(V / (6 * r), "Divise par l'aire de la base " + M("\\pi r^2") + ", pas par le périmètre.")] }); };
  add("vol", 1, [old("vol", 1, ["pave"]), old("vol", 1, ["prisme"]), old("vol", 1, ["cylindre"]), paveDim]);
  add("vol", 2, [old("vol", 2, ["trapeze", "aquarium", "bac"]), old("vol", 2, ["canette", "verre", "conserve"]), cylPi3(false), paveDim]);
  add("vol", 3, [prismeRect, old("vol", 3, ["tuyau"]), cylPi3(true), cylH, old("vol", 2, ["trapeze"])]);
  T10.vol = [["Volume d'un pavé, d'un prisme droit (aire de la base × hauteur)", ["pave", "prisme", "trapeze", "aquarium", "bac", "prisme-rect"]], ["Volume d'un cylindre", ["cylindre", "canette", "verre", "conserve", "tuyau", "cyl-pi3", "cyl-litres"]], ["Retrouver une dimension", ["pave-dim", "cyl-h"]]];
  C10L.vol = ["Pavé, prisme, cylindre, hauteur d'eau", "Prismes, cylindres, π = 3", "Triangle rectangle, tuyau, litres, hauteur"];
  // ---- uvol : unités de volume et de capacité (10GM2.06) ----
  const cap = /\\text\{(hL|L|dL|cL|mL)\}|\b(hL|dL|cL|mL)\b|\d\s*L\b/, cub = /\^3|³/;
  const uk = (q) => { const t = String(q.q), m = t.match(/Convertis (.*) en (.*)\./); if (!m) return ""; const a = cub.test(m[1]) ? "v" : "c", b = cub.test(m[2]) ? "v" : "c"; return (a === b ? (a === "c" ? "cap" : "vol") : "vc") + (q.spec.value > n0(q) ? "-petite" : "-grande"); };
  const verres = () => { const [b, bt, g, gt] = pk([[1.5, "1,5 L", 25, "25 cL"], [2, "2 L", 33, "33 cL"], [1, "1 L", 20, "20 cL"], [0.75, "75 cL", 15, "15 cL"], [3, "3 L", 250, "250 mL"], [1.5, "1,5 L", 300, "300 mL"]]), gl = gt.includes("mL") ? g / 1000 : g / 100, n = Math.floor(r6(b / gl) + 1e-9);
    return Qv("Combien de verres de " + gt + " peut-on remplir complètement avec une bouteille de " + bt + " ?", n, "On exprime tout dans la même unité : " + M(D(b) + "\\ \\text{L} = " + D(gt.includes("mL") ? b * 1000 : b * 100) + "\\ \\text{" + (gt.includes("mL") ? "mL" : "cL") + "}") + " ; " + M(D(gt.includes("mL") ? b * 1000 : b * 100) + " : " + g + (Number.isInteger(r6(b / gl)) ? " = " + n : " \\approx " + D(Math.round((b / gl) * 100) / 100)) ) + " : " + M(n) + " verres pleins.",
      { ctx: "verres", guide: [GS("Contenance de la bouteille dans l'unité du verre ?", gt.includes("mL") ? b * 1000 : b * 100, M(D(gt.includes("mL") ? b * 1000 : b * 100)) + "."), GS("Nombre de verres pleins ?", n, M(n) + ".")], traps: [TR(Math.floor(b / g), "Mets d'abord les deux contenances dans la même unité.")] }); };
  const uvolSomme = () => { const a = pk([1.2, 2.6, 0.8, 3.5]), b = pk([450, 75, 320, 1200]), c = pk([75, 30, 250, 12]), v = r6(a * 1000 + b + c);
    return Qv("Calcule en litres : " + M(D(a) + "\\ \\text{m}^3 + " + D(b) + "\\ \\text{dm}^3 + " + c + "\\ \\text{L}"), v, M(D(a) + "\\ \\text{m}^3 = " + D(a * 1000) + "\\ \\text{L}") + " et " + M(D(b) + "\\ \\text{dm}^3 = " + D(b) + "\\ \\text{L}") + " ; total " + M(D(a * 1000) + " + " + D(b) + " + " + c + " = " + D(v)) + " L.",
      { ctx: "somme", guide: [GS(M(D(a) + "\\ \\text{m}^3") + " en L ?", a * 1000, M(D(a * 1000)) + " L."), GS("Total (en L) ?", v, M(D(v)) + " L.")], traps: [TR(r6(a * 100 + b + c), "1 m³ = 1'000 dm³ = 1'000 L."), TR(r6(a + b + c), "Convertis tout en litres avant d'additionner.")] }); };
  const uvolComp = () => { const items = [[0.8, "0{,}8\\ \\text{L}", 800], [750, "750\\ \\text{cm}^3", 750], [0.0009, "0{,}0009\\ \\text{m}^3", 900], [8.5, "8{,}5\\ \\text{dL}", 850], [0.07, "0{,}07\\ \\text{dm}^3", 70], [65, "65\\ \\text{cL}", 650]].sort(() => R.rand() - 0.5).slice(0, 3);
    const best = items.reduce((a, b) => (b[2] > a[2] ? b : a));
    return Qv("Quelle est la plus grande de ces contenances : " + M(items.map((x) => x[1]).join(" \\ ;\\ ")) + " ? Donne-la en " + M("\\text{cm}^3") + ".", best[2], "En " + M("\\text{cm}^3") + " (" + M("1\\ \\text{L} = 1\\text{'}000\\ \\text{cm}^3") + ") : " + items.map((x) => M(x[1] + " = " + x[2] + "\\ \\text{cm}^3")).join(" ; ") + ". La plus grande : " + M(best[2]) + " cm³.",
      { ctx: "comparer", guide: items.map((x) => GS(M(x[1]) + " en cm³ ?", x[2], M(x[2]) + " cm³.")).concat([GS("La plus grande (en cm³) ?", best[2], M(best[2]) + " cm³.")]) }); };
  add("uvol", 1, [Bp("uvol", 1, (q) => uk(q) === "cap-petite", "cap-petite"), Bp("uvol", 2, (q) => uk(q) === "vol-petite", "vol-petite"), Bp("uvol", 2, (q) => uk(q) === "vol-grande", "vol-grande"), Bp("uvol", 3, (q) => uk(q) === "vc-petite", "vc-petite"), verres]);
  add("uvol", 2, [Bp("uvol", 2, (q) => uk(q) === "vol-petite", "vol-petite"), Bp("uvol", 2, (q) => uk(q) === "vol-grande", "vol-grande"), Bp("uvol", 3, (q) => uk(q) === "vc-petite", "vc-petite"), Bp("uvol", 3, (q) => uk(q) === "vc-grande", "vc-grande"), verres, Bp("uvol", 1, (q) => uk(q) === "cap-petite", "cap-petite")]);
  add("uvol", 3, [Bp("uvol", 3, (q) => uk(q) === "vc-petite", "vc-petite"), Bp("uvol", 3, (q) => uk(q) === "vc-grande", "vc-grande"), uvolSomme, uvolComp, Bp("uvol", 2, (q) => uk(q) === "vol-grande", "vol-grande"), verres]);
  T10.uvol = [["Capacités (hL, L, dL, cL, mL)", ["cap-petite", "verres"]], ["Volumes (m³, dm³, cm³ : × ou ÷ 1'000)", ["vol-petite", "vol-grande"]], ["Volume ↔ capacité (1 dm³ = 1 L)", ["vc-petite", "vc-grande", "somme", "comparer"]]];
  C10L.uvol = ["Capacités, volumes, verres", "m³, dm³, cm³, litres", "Volumes ↔ litres, sommes, comparer"];
  // ---- solides (10ES1.01) ----
  const prismePyr = () => { const n = R.int(4, 12), what = pk(["arêtes", "sommets", "faces"]), P = { "arêtes": 3 * n, sommets: 2 * n, faces: n + 2 }, Y = { "arêtes": 2 * n, sommets: n + 1, faces: n + 1 }, v = P[what] - Y[what];
    return Qv("Un prisme droit et une pyramide ont chacun une base à " + M(n) + " côtés. Combien de " + what + " le prisme a-t-il de plus que la pyramide ?", v,
      "Prisme : " + M(P[what]) + " " + what + " ; pyramide : " + M(Y[what]) + " " + what + " ; différence " + M(P[what] + " - " + Y[what] + " = " + v) + ".",
      { ctx: "prisme-pyr", guide: [GS("Nombre de " + what + " du prisme ?", P[what], M(P[what]) + "."), GS("Nombre de " + what + " de la pyramide ?", Y[what], M(Y[what]) + "."), GS("Différence ?", v, M(v) + ".")], traps: [TR(P[what], "C'est le nombre du prisme ; on demande la différence."), TR(0, "Compare bien : le prisme a deux bases, la pyramide un sommet.")] }); };
  add("solides", 1, [B("solides", 1, /longueur totale de ses arêtes/, "cube-fil"), B("solides", 2, /base un polygone/, "prisme-aretes"), old("solides", 2, ["pyr-faces", "pyr-aretes", "pyr-sommets"])]);
  add("solides", 2, [B("solides", 2, /base un polygone/, "prisme-aretes"), old("solides", 2, ["pyr-faces", "pyr-aretes", "pyr-sommets"]), B("solides", 3, /fil de fer/, "fil-pave"), prismePyr]);
  add("solides", 3, [B("solides", 3, /possède .* faces/, "prisme-sommets"), B("solides", 3, /pour bases deux polygones/, "prisme-aretes2"), old("solides", 3, ["pyr-inverse-aretes", "pyr-inverse-faces"]), prismePyr, B("solides", 3, /fil de fer/, "fil-pave")]);
  T10.solides = [["Cube et pavé (arêtes, fil de fer)", ["cube-fil", "fil-pave"]], ["Prisme droit (faces, arêtes, sommets)", ["prisme-aretes", "prisme-sommets", "prisme-aretes2"]], ["Pyramide (faces, arêtes, sommets)", ["pyr-faces", "pyr-aretes", "pyr-sommets", "pyr-inverse-faces", "pyr-inverse-aretes"]], ["Comparer prisme et pyramide", ["prisme-pyr"]]];
  C10L.solides = ["Cube, prisme, pyramide", "Prisme, pyramide, fil de fer, comparer", "Retrouver la base, comparer"];
  // ---- airelat (10GM2.02, 10GM2.05) ----
  const prismeTot = () => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [3, 4, 5], [9, 12, 15], [8, 15, 17]]), H = pk([10, 12, 15, 20]), Al = (a + b + c) * H, Ab = (a * b) / 2, v = Al + 2 * Ab;
    return Qv("La base d'un prisme droit est un triangle rectangle de côtés " + M(a) + " cm, " + M(b) + " cm et " + M(c) + " cm (l'angle droit est entre les côtés de " + M(a) + " cm et " + M(b) + " cm). La hauteur du prisme est de " + M(H) + " cm. Calcule son aire totale (en cm²).", v,
      "Aire latérale : " + M("(" + a + " + " + b + " + " + c + ") \\cdot " + H + " = " + Al) + " cm² ; deux bases : " + M("2 \\cdot " + a + " \\cdot " + b + " : 2 = " + 2 * Ab) + " cm² ; " + M("A = " + Al + " + " + 2 * Ab + " = " + v) + " cm².",
      { ctx: "prisme-tot", fig: FIG.prism(a + " cm", b + " cm", H + " cm", { right: true }), guide: [GS("Aire latérale (périmètre de la base × hauteur) ?", Al, M(Al) + " cm²."), GS("Aire des deux bases ?", 2 * Ab, M(2 * Ab) + " cm²."), GS("Aire totale ?", v, M(v) + " cm².")],
        traps: [TR(Al, "C'est l'aire latérale : ajoute les deux bases."), TR(Al + Ab, "Il y a DEUX bases."), TR(Al + 2 * a * b, "Une base triangulaire a pour aire " + M(a + " \\cdot " + b + " : 2") + ".")] }); };
  const paveTot = () => { const a = R.int(3, 12), b = R.int(2, 9), c = R.int(2, 8); if (a === b || b === c || a === c) return null; const v = 2 * (a * b + a * c + b * c);
    return Qv("Une boîte en carton (pavé droit, avec couvercle) mesure " + M(a) + " cm sur " + M(b) + " cm sur " + M(c) + " cm. Quelle surface de carton faut-il (en cm²) ?", v,
      "Trois paires de faces : " + M("2 \\cdot (" + a + " \\cdot " + b + " + " + a + " \\cdot " + c + " + " + b + " \\cdot " + c + ") = 2 \\cdot " + (a * b + a * c + b * c) + " = " + v) + " cm².",
      { ctx: "pave-tot", fig: FIG.box(a + " cm", b + " cm", c + " cm"), guide: [GS("Somme des aires de trois faces différentes ?", a * b + a * c + b * c, M(a * b + " + " + a * c + " + " + b * c + " = " + (a * b + a * c + b * c)) + " cm²."), GS("Aire totale (6 faces) ?", v, M(v) + " cm².")], traps: [TR(a * b * c, "Ça, c'est le volume (en cm³)."), TR(a * b + a * c + b * c, "Chaque face a sa jumelle en face : multiplie par 2.")] }); };
  const peinture = () => { const L = R.int(4, 7), l = R.int(3, L), h = pk([2.5, 3]), p = pk([2, 3]), v = r6(2 * (L + l) * h - p);
    return Qv("On peint les quatre murs d'une chambre de " + M(L) + " m sur " + M(l) + " m, haute de " + M(D(h)) + " m. On ne peint pas la porte (" + M(p) + " m²). Quelle surface faut-il peindre (en m²) ?", v,
      "Les murs forment l'aire latérale d'un pavé : " + M("2 \\cdot (" + L + " + " + l + ") \\cdot " + D(h) + " = " + D(r6(2 * (L + l) * h))) + " m² ; sans la porte : " + M(D(r6(2 * (L + l) * h)) + " - " + p + " = " + D(v)) + " m².",
      { ctx: "peinture", guide: [GS("Périmètre de la pièce (en m) ?", 2 * (L + l), M(2 * (L + l)) + " m."), GS("Aire des quatre murs (en m²) ?", r6(2 * (L + l) * h), M(D(r6(2 * (L + l) * h))) + " m²."), GS("Sans la porte ?", v, M(D(v)) + " m².")], traps: [TR(r6(2 * (L + l) * h), "N'oublie pas de retirer la porte."), TR(r6(2 * (L + l) * h + L * l - p), "Le plafond n'est pas peint : seulement les murs.")] }); };
  const cylLatPi3 = () => { const r = R.int(2, 6), h = pk([8, 10, 12, 15]), v = 6 * r * h;
    return Qv(PI3 + " L'étiquette d'une boîte de conserve cylindrique (rayon " + M(r) + " cm, hauteur " + M(h) + " cm) en fait exactement le tour. Quelle est l'aire de l'étiquette (en cm²) ?", v,
      "L'étiquette déroulée est un rectangle : longueur = périmètre de la base " + M("2 \\cdot 3 \\cdot " + r + " = " + 6 * r) + " cm, largeur " + M(h) + " cm ; " + M("A = " + 6 * r + " \\cdot " + h + " = " + v) + " cm².",
      { ctx: "cyl-lat-pi3", fig: FIG.cylinder("r = " + r + " cm", "h = " + h + " cm"), guide: [GS("Périmètre de la base (en cm) ?", 6 * r, M(6 * r) + " cm."), GS("Aire de l'étiquette (en cm²) ?", v, M(v) + " cm².")], traps: [TR(3 * r * r * h, "Ça, c'est le volume."), TR(3 * r * h, "Le périmètre vaut " + M("2\\pi r") + " (facteur 2).")] }); };
  add("airelat", 1, [B("airelat", 1, /triangle de côtés/, "prisme-tri"), B("airelat", 1, /crayon/, "crayon"), B("airelat", 2, /aire latérale d'un cylindre de rayon/, "cyl-lat"), paveTot, cylLatPi3]);
  add("airelat", 2, [B("airelat", 2, /aire latérale d'un cylindre de diamètre/, "cyl-lat-d"), B("airelat", 2, /étiquette/, "etiquette"), peinture, prismeTot, B("airelat", 1, /crayon/, "crayon")]);
  add("airelat", 3, [B("airelat", 3, /sans couvercle/, "pot"), B("airelat", 3, /aire totale d'un cylindre de rayon/, "cyl-tot"), B("airelat", 3, /aire totale d'un cylindre de diamètre/, "cyl-tot-d"), prismeTot, peinture, B("airelat", 2, /aire latérale d'un cylindre de diamètre/, "cyl-lat-d")]);
  T10.airelat = [["Aire latérale d'un prisme (périmètre de la base × hauteur)", ["prisme-tri", "crayon", "peinture"]], ["Aire latérale d'un cylindre (rectangle déroulé)", ["cyl-lat", "cyl-lat-d", "etiquette", "cyl-lat-pi3"]], ["Aire totale (avec les bases)", ["pot", "cyl-tot", "cyl-tot-d", "prisme-tot", "pave-tot"]]];
  C10L.airelat = ["Prisme, cylindre, boîte", "Étiquette, murs, prisme (évaluation)", "Aires totales, pot sans couvercle"];
  // ---- voldecomp (10GM2.03, 10GM2.07) ----
  const vidange = () => { const [d, h, deb] = pk([[2, 1.5, 15], [2, 1, 10], [4, 1.5, 60], [2, 2, 20], [2, 2.5, 25], [4, 1, 40]]), r = d / 2, V = r6(3 * r * r * h), L = V * 1000, t = L / deb, hh = t / 60;
    return Qv(PI3 + " Un réservoir cylindrique de " + M(d) + " m de diamètre et " + M(D(h)) + " m de hauteur est plein. On le vide à raison de " + M(deb) + " litres par minute. Combien de temps faut-il (en heures) ?", hh,
      M("V = 3 \\cdot " + D(r) + "^2 \\cdot " + D(h) + " = " + D(V)) + " m³ = " + M(D(L)) + " L ; " + M(D(L) + " : " + deb + " = " + D(t)) + " min ; " + M(D(t) + " : 60 = " + D(hh)) + " h.",
      { ctx: "vidange", fig: FIG.cylinder("d = " + d + " m", "h = " + D(h).replace("{,}", ",") + " m"), guide: [GS("Volume (en m³) ?", V, M(D(V)) + " m³."), GS("En litres ?", L, M(D(L)) + " L."), GS("Durée (en min) ?", t, M(D(t)) + " min."), GS("En heures ?", hh, M(D(hh)) + " h.")],
        traps: [TR(t, "C'est la durée en minutes : divise par 60."), TR(V / deb, "Convertis d'abord les m³ en litres (1 m³ = 1'000 L).")] }); };
  const cylCreux = () => { const R2 = pk([3, 4, 5, 6]), r = R.int(1, R2 - 1), h = pk([10, 20, 50, 100]), v = 3 * (R2 * R2 - r * r) * h;
    return Qv(PI3 + " Un tuyau en béton a la forme d'un cylindre creux : rayon extérieur " + M(R2) + " dm, rayon intérieur " + M(r) + " dm, longueur " + M(h) + " dm. Quel volume de béton contient-il (en dm³) ?", v,
      "Grand cylindre : " + M("3 \\cdot " + R2 + "^2 \\cdot " + h + " = " + 3 * R2 * R2 * h) + " dm³ ; trou : " + M("3 \\cdot " + r + "^2 \\cdot " + h + " = " + 3 * r * r * h) + " dm³ ; béton : " + M(3 * R2 * R2 * h + " - " + 3 * r * r * h + " = " + v) + " dm³.",
      { ctx: "cyl-creux", guide: [GS("Volume du grand cylindre (en dm³) ?", 3 * R2 * R2 * h, M(3 * R2 * R2 * h) + " dm³."), GS("Volume du trou (en dm³) ?", 3 * r * r * h, M(3 * r * r * h) + " dm³."), GS("Volume de béton (en dm³) ?", v, M(v) + " dm³.")], traps: [TR(3 * (R2 - r) ** 2 * h, "On ne soustrait pas les rayons : on soustrait les VOLUMES (" + M("R^2 - r^2") + ", pas " + M("(R - r)^2") + ")."), TR(3 * R2 * R2 * h, "Retire le volume du trou.")] }); };
  add("voldecomp", 1, [B("voldecomp", 1, /accolés/, "accoles"), B("voldecomp", 1, /escalier/, "escalier"), B("voldecomp", 1, /dans un coin/, "coin"), B("voldecomp", 3, /citerne/, "citerne")]);
  add("voldecomp", 2, [B("voldecomp", 2, /piscine/, "piscine-l"), B("voldecomp", 2, /maison/, "maison"), B("voldecomp", 2, /traversé/, "trou"), B("voldecomp", 3, /bassin/, "bassin"), cylCreux]);
  add("voldecomp", 3, [B("voldecomp", 3, /aquarium/, "aquarium-frac"), vidange, cylCreux, B("voldecomp", 2, /maison/, "maison"), B("voldecomp", 3, /bassin/, "bassin")]);
  T10.voldecomp = [["Additionner des volumes", ["accoles", "escalier", "piscine-l", "maison"]], ["Soustraire un volume (trou, coin, cylindre creux)", ["coin", "trou", "cyl-creux"]], ["Contenances et problèmes (litres, vidange)", ["citerne", "bassin", "aquarium-frac", "vidange"]]];
  C10L.voldecomp = ["Pavés accolés, escalier, coin, citerne", "Piscine, maison, trou, tuyau creux", "Aquarium, vidange (évaluation), tuyau"];

  // ===================== 10e · 5. Unités (temps, vitesse) =====================
  add("utemps", 1, [old("utemps", 1, ["car", "rando", "jeu", "film"]), old("utemps", 1, ["course", "musique", "video"]), old("utemps", 1, ["match", "train", "cuisine"]), old("utemps", 2, ["conv", "batterie", "gps", "appli"])]);
  add("utemps", 2, [old("utemps", 2, ["erreur"]), old("utemps", 2, ["conv-s", "trajet", "natation", "concert"]), old("utemps", 3, ["train", "car", "avion"], "h"), old("utemps", 3, ["marathon", "film", "concert"], "s"), old("utemps", 1, ["match", "cuisine"])]);
  add("utemps", 3, [old("utemps", 3, ["hms"]), old("utemps", 3, ["geneve", "serie", "rando"], "dec"), old("utemps", 3, ["train", "car", "avion"], "h"), old("utemps", 3, ["marathon", "film", "concert"], "s"), old("utemps", 2, ["erreur"])]);
  T10.utemps = [["h, min, s → minutes ou secondes", ["car", "rando", "jeu", "film", "course", "musique", "video", "marathon-s", "film-s", "concert-s", "hms"]], ["Écriture décimale ↔ h et min", ["conv", "batterie", "gps", "appli", "erreur", "conv-s", "trajet", "natation", "concert", "geneve-dec", "serie-dec", "rando-dec"]],
    ["Durées et horaires", ["match", "train", "cuisine", "train-h", "car-h", "avion-h"]]];
  C10L.utemps = ["h min → min, s ; durées ; heures décimales", "Décimal ↔ h min, horaires, h min s → s", "h min s, arrondis, horaires"];
  add("vitesse", 1, [old("vitesse", 1, ["tgv", "faucon", "course", "bateau", "velo"]), old("vitesse", 1, ["orage", "oiseau", "train"]), old("vitesse", 1, ["voiture", "rando", "avion"])]);
  add("vitesse", 2, [old("vitesse", 2, ["car", "aviron", "velo"], "m"), old("vitesse", 2, ["glacier", "escargot", "chenille"]), old("vitesse", 2, ["bateau", "camion"], "m"), old("vitesse", 2, ["voiture", "train", "bus"], "m"), old("vitesse", 2, ["estim-tgv", "estim-car", "estim-voiture", "estim-camion"])]);
  add("vitesse", 3, [old("vitesse", 3, ["erreur"]), old("vitesse", 3, ["400m", "bolt", "flojo", "1500m"]), old("vitesse", 3, ["orage", "montagne"], "km"), old("vitesse", 2, ["voiture", "train", "bus"], "m"), old("vitesse", 2, ["estim-tgv", "estim-car", "estim-voiture", "estim-camion"])]);
  T10.vitesse = [["Calculer une vitesse moyenne", ["tgv", "faucon", "course", "bateau", "velo", "car-m", "aviron-m", "velo-m", "erreur"]], ["Calculer une distance", ["orage", "oiseau", "train", "glacier", "escargot", "chenille", "bateau-m", "camion-m", "orage-km", "montagne-km"]],
    ["Calculer une durée", ["voiture", "rando", "avion", "voiture-m", "train-m", "bus-m"]], ["Estimer, convertir (m/s ↔ km/h), records", ["estim-tgv", "estim-car", "estim-voiture", "estim-camion", "400m", "bolt", "flojo", "1500m"]]];
  C10L.vitesse = ["Vitesse, distance, durée", "Durées en minutes, estimations", "Records en km/h, orage, erreur"];

  // ===================== 10e · 6. Puissances et racines =====================
  // ---- puiss (10NO3.07) ----
  const dixNeg = () => { const n = R.int(2, 6), k = pk([1, 2, 3, 4, 5, 7]), v = r6(k * 10 ** -n);
    return Qv("Écris " + M((k === 1 ? "" : k + " \\cdot ") + "10^{-" + n + "}") + " en nombre décimal.", v, M("10^{-" + n + "} = \\frac{1}{10^{" + n + "}} = " + D(10 ** -n)) + (k === 1 ? "" : " ; " + M(k + " \\cdot " + D(10 ** -n) + " = " + D(v))) + ".",
      { ctx: "dixneg", guide: [GS(M("10^{-" + n + "}") + " en nombre décimal ?", 10 ** -n, M(D(10 ** -n)) + " (" + n + " chiffres après la virgule).")].concat(k === 1 ? [] : [GS("Résultat ?", v, M(D(v)) + ".")]), traps: [TR(-k * 10 ** n, "Un exposant négatif ne donne pas un nombre négatif : " + M("10^{-" + n + "} = \\frac{1}{10^{" + n + "}}") + "."), TR(r6(k * 10 ** -(n - 1)), "Compte les rangs : " + M("10^{-" + n + "}") + " a son 1 au " + n + "e rang après la virgule.")] }); };
  const manquant = () => { const p = R.int(2, 7), q = R.int(2, 6), r = R.int(2, 5), x = R.int(2, 7), tot = p + x - q; if (tot < 2) return null; const b = pk(["a", "x", "5", "3", "10"]);
    return Qv("Complète par le nombre entier qui convient : " + M("\\frac{" + b + "^{" + p + "} \\cdot " + b + "^{\\square}}{" + b + "^{" + q + "}} = " + b + "^{" + tot + "}"), x,
      "Exposants : " + M(p + " + \\square - " + q + " = " + tot) + ", donc " + M("\\square = " + tot + " + " + q + " - " + p + " = " + x) + ".",
      { ctx: "manquant", guide: [GS(M(p + " + \\square - " + q) + " doit valoir " + tot + " : " + M("\\square") + " = ?", x, M(x) + ".")], traps: [TR(tot - p, "Le dénominateur retire " + q + " à l'exposant : il faut le compenser."), TR(tot + p - q, "Vérifie : " + M(p + " + \\square - " + q + " = " + tot) + ".")] }); };
  const dixCombo = () => { const a = R.int(2, 4), b = R.int(2, 3), c = R.int(3, 9), v = -a * b + c; if (v === 0 || v === 1) return null;
    return Qv("Complète : " + M("(10^{-" + a + "})^{" + b + "} \\cdot 10^{" + c + "} = 10^{\\square}") + ". Quel est l'exposant ?", v, M("(10^{-" + a + "})^{" + b + "} = 10^{-" + a * b + "}") + " ; " + M("10^{-" + a * b + "} \\cdot 10^{" + c + "} = 10^{" + v + "}") + ".",
      { ctx: "dix-combo", guide: [GS("Exposant de " + M("(10^{-" + a + "})^{" + b + "}") + " ?", -a * b, M("-" + a + " \\cdot " + b + " = " + -a * b) + "."), GS("Exposant final ?", v, M(-a * b + " + " + c + " = " + v) + ".")], traps: [TR(-a + b + c, "Puissance d'une puissance : on MULTIPLIE les exposants."), TR(a * b + c, "Attention au signe : " + M("-" + a + " \\cdot " + b + " = " + -a * b) + ".")] }); };
  const egalesPuiss = () => { const [base, n] = pk([[2, 6], [3, 4], [2, 8], [5, 2], [10, 4], [2, 4]]), N = base ** n; const cand = [];
    for (let a = 1; a < n; a++) cand.push([base + "^{" + a + "} \\cdot " + base + "^{" + (n - a) + "}", true]);
    if (n % 2 === 0) cand.push(["(" + base + "^{" + n / 2 + "})^{2}", true]); if (n % 3 === 0) cand.push(["(" + base + "^{3})^{" + n / 3 + "}", true]);
    if (n % 2 === 0) cand.push([(base * base) + "^{" + n / 2 + "}", true]);
    cand.push([base + " \\cdot " + n, base * n === N], [base + "^{" + (n + 1) + "} : " + base, true], [base + "^{" + (n - 2) + "} \\cdot " + base + "^{3}", false], [(base * 2) + "^{" + n / 2 + "}", false], [String(N), true], [n + "^{" + base + "}", n ** base === N]);
    const pick = cand.filter((c) => !/\^\{0\}|\^\{1\}/.test(c[0])).sort(() => R.rand() - 0.5).slice(0, 5); const k = pick.filter((c) => c[1]).length; if (k === 0 || k === 5) return null;
    return Qv("Parmi ces écritures, combien sont égales à " + M(base + "^{" + n + "}") + " : " + M(pick.map((c) => c[0]).join(" \\ ;\\ ")) + " ?", k,
      M(base + "^{" + n + "} = " + N) + ". " + pick.map((c) => M(c[0]) + (c[1] ? " oui" : " non")).join(" ; ") + " : " + k + " écritures, soit " + M(k) + ".",
      { ctx: "egales-puiss", choix: 0, traps: [TR(k + 1, "Calcule chaque écriture : " + M(base + " \\cdot " + n) + " n'est pas une puissance."), TR(k - 1, "Puissance d'une puissance : on multiplie les exposants ; produit de même base : on les additionne.")] }); };
  const puissFrac = () => { const a = R.int(1, 4), b = R.int(2, 5), n = pk([2, 3]), neg = R.rand() < 0.5; if (gcd(a, b) !== 1) return null; const s = neg && n % 2 ? -1 : 1, v = (s * a ** n) / b ** n;
    return Qv("Calcule (fraction irréductible) : " + M("\\left(" + (neg ? "-" : "") + "\\frac{" + a + "}{" + b + "}\\right)^{" + n + "}"), v, M("\\left(" + (neg ? "-" : "") + "\\frac{" + a + "}{" + b + "}\\right)^{" + n + "} = " + (s < 0 ? "-" : "") + "\\frac{" + a + "^{" + n + "}}{" + b + "^{" + n + "}} = " + F(s * a ** n, b ** n)) + (neg ? " (" + (n % 2 ? "exposant impair : négatif" : "exposant pair : positif") + ")" : "") + ".",
      { ctx: "puiss-frac", guide: [GS("Numérateur " + M(a + "^{" + n + "}") + " ?", a ** n, M(a ** n) + "."), GS("Dénominateur " + M(b + "^{" + n + "}") + " ?", b ** n, M(b ** n) + "."), GS("Résultat (avec le signe) ?", v, M(F(s * a ** n, b ** n)) + ".")], traps: [TR(-v, neg ? "Exposant " + (n % 2 ? "impair : négatif." : "pair : positif.") : "Vérifie le signe."), TR((s * a * n) / (b * n), "Puissance : on multiplie le nombre par lui-même, pas par l'exposant.")] }); };
  add("puiss", 1, [old("puiss", 1, ["prod", "pp", "quot"]), old("puiss", 1, ["signe"]), dixNeg]);
  add("puiss", 2, [old("puiss", 2, ["quotneg", "erreur"]), old("puiss", 2, ["dix", "negexp"]), puissFrac, old("puiss", 2, ["astuce"]), manquant]);
  add("puiss", 3, [manquant, dixCombo, egalesPuiss, old("puiss", 2, ["astuce"]), puissFrac]);
  T10.puiss = [["Même base : produit, quotient, puissance d'une puissance", ["prod", "pp", "quot", "quotneg", "erreur", "manquant"]], ["Signe et puissance d'une fraction (−5², (−5)², (2/3)³)", ["signe", "puiss-frac"]],
    ["Exposants négatifs, puissances de 10", ["dixneg", "dix", "negexp", "dix-combo"]], ["Écritures égales, calcul astucieux", ["astuce", "egales-puiss"]]];
  C10L.puiss = ["Règles de calcul, signe, 10⁻ⁿ", "Exposants négatifs, fractions, exposant manquant", "Combiner les règles, écritures égales (évaluation)"];
  // ---- sci : notation scientifique (10NO3.05, 10NO3.06) ----
  const egalesSci = () => { const a = pk([7, 3, 4, 2.5, 6]), n = pk([3, 4, 5]), v = r6(a * 10 ** -n);
    const ok = [[D(a) + " \\cdot 10^{-" + n + "}", true], [D(r6(a / 10)) + " \\cdot 10^{-" + (n - 1) + "}", true], [D(a * 10) + " \\cdot 10^{-" + (n + 1) + "}", true], [D(a) + " \\cdot 10^{" + n + "}", false], [D(r6(a / 10)) + " \\cdot 10^{-" + (n + 1) + "}", false], [D(a * 100) + " \\cdot 10^{-" + (n + 2) + "}", true], [D(a) + " \\cdot 10^{-" + (n + 1) + "}", false]];
    const pick = ok.sort(() => R.rand() - 0.5).slice(0, 5), k = pick.filter((c) => c[1]).length; if (k === 0 || k === 5) return null;
    return Qv("Parmi ces écritures, combien sont égales à " + M(D(v)) + " : " + M(pick.map((c) => c[0]).join(" \\ ;\\ ")) + " ?", k,
      M(D(v) + " = " + D(a) + " \\cdot 10^{-" + n + "}") + ". " + pick.map((c) => M(c[0]) + (c[1] ? " oui" : " non")).join(" ; ") + " : " + M(k) + " écritures.",
      { ctx: "egales", traps: [TR(k - 1, "Multiplier la mantisse par 10, c'est retirer 1 à l'exposant."), TR(k + 1, "Un exposant positif donne un grand nombre.")] }); };
  add("sci", 1, [old("sci", 1, ["grand"]), old("sci", 1, ["dist", "coeur", "pop", "lune"]), old("sci", 1, ["petit"]), old("sci", 1, ["cheveu", "virus", "bacterie"]), old("sci", 1, ["versdec"])]);
  add("sci", 2, [old("sci", 2, ["renorm"]), old("sci", 2, ["km6", "dist-km"]), old("sci", 2, ["mg", "um", "nm"]), old("sci", 2, ["comparer"]), egalesSci]);
  add("sci", 3, [old("sci", 3, ["renorm-petit"]), old("sci", 3, ["mm2", "cm2", "cm3", "dm3"]), old("sci", 3, ["km2", "km3"]), old("sci", 3, ["somme"]), egalesSci]);
  T10.sci = [["Grand nombre → notation scientifique", ["grand", "dist", "coeur", "lune", "pop", "renorm", "km6", "dist-km", "km2", "km3"]], ["Petit nombre → notation scientifique (exposant négatif)", ["petit", "cheveu", "virus", "bacterie", "renorm-petit", "mg", "um", "nm", "mm2", "cm2", "cm3", "dm3"]],
    ["Lire, comparer, écritures égales", ["versdec", "comparer", "egales"]], ["Additionner", ["somme"]]];
  C10L.sci = ["Grands et petits nombres, écriture décimale", "Renormaliser, convertir, comparer", "Petits nombres, aires et volumes, sommes"];
  // ---- carres (10NO3.01, 10NO3.02) ----
  const cubeDec = () => { const a = pk([0.2, 0.3, 0.1, 0.5, 1.2, 0.4]), n = pk([2, 3]), v = r6(a ** n);
    return Qv("Calcule de tête : " + M(D(a) + "^{" + n + "}"), v, M(D(a) + "^{" + n + "} = " + Array(n).fill(D(a)).join(" \\cdot ") + " = " + D(v)) + " (" + n + " facteurs : on compte les chiffres après la virgule).",
      { ctx: "cube-dec", traps: [TR(r6(a * n), "Puissance : " + M(D(a)) + " multiplié par lui-même, pas par " + n + "."), TR(r6(a ** n * 10), "Compte les décimales : " + M(D(a)) + " en a " + (String(a).split(".")[1] || "").length + ", le résultat en a " + n * (String(a).split(".")[1] || "").length + ".")] }); };
  const decPetit = () => { const a = pk([0.09, 0.03, 0.07, 0.02, 0.4, 0.06, 0.008]), cub = a === 0.4 || a === 0.008 ? false : R.rand() < 0.2, v = a; const s = r6(a * a);
    return Qv("Calcule : " + M("\\sqrt{" + D(s) + "}"), v, M(D(v) + "^2 = " + D(s)) + ", donc " + M("\\sqrt{" + D(s) + "} = " + D(v)) + ".",
      { ctx: "decimal-petit", traps: [TR(r6(v * 10), "Vérifie : " + M(D(r6(v * 10)) + "^2 = " + D(r6(v * v * 100))) + ", pas " + M(D(s)) + "."), TR(r6(v / 10), "Vérifie en élevant au carré.")] }); };
  add("carres", 1, [old("carres", 1, ["carre", "cube"]), old("carres", 1, ["racine"]), old("carres", 1, ["potager", "chaises", "aire"])]);
  add("carres", 2, [old("carres", 2, ["decimal"]), old("carres", 2, ["carre-3chiffres"]), old("carres", 2, ["somme-carres"]), old("carres", 1, ["chaises", "potager"]), cubeDec]);
  add("carres", 3, [old("carres", 3, ["racine-somme", "encadrer"]), old("carres", 3, ["cube-glace", "cube-de", "cube-boite"]), decPetit, cubeDec]);
  T10.carres = [["Carrés et cubes usuels", ["carre", "cube", "carre-3chiffres", "cube-dec"]], ["Racine carrée d'un carré parfait (entier, décimal)", ["racine", "decimal", "decimal-petit"]], ["Problèmes : côté, arête, aire des faces", ["potager", "chaises", "aire", "cube-glace", "cube-de", "cube-boite"]],
    ["Racine d'une somme de carrés, carré parfait suivant", ["somme-carres", "racine-somme", "encadrer"]]];
  C10L.carres = ["Carrés, cubes, racines, problèmes", "Décimaux, carrés à 3 chiffres, sommes de carrés", "Racine d'une somme, cubes, petits décimaux"];
  // ---- rac (10NO3.02) ----
  const racCalc = () => { const n = pk([2, 3, 5, 7, 10, 12, 20, 50, 60, 75, 90]), v = Math.round(Math.sqrt(n) * 100) / 100;
    return Qv("À la calculatrice, donne " + M("\\sqrt{" + n + "}") + " arrondi au centième.", v, M("\\sqrt{" + n + "} \\approx " + D(v)) + " (contrôle : " + M(D(v) + "^2 \\approx " + D(Math.round(v * v * 100) / 100)) + ").",
      { ctx: "rac-calc", round: 0.01, traps: [TR(n / 2, "La racine carrée n'est pas la moitié : cherche le nombre qui, multiplié par lui-même, donne " + n + "."), TR(Math.floor(Math.sqrt(n) * 100) / 100 === v ? NaN : Math.floor(Math.sqrt(n) * 100) / 100, "Arrondis au centième (regarde le 3e chiffre après la virgule).")] }); };
  add("rac", 1, [old("rac", 1, ["carre-parfait"]), old("rac", 1, ["racine-decimal"]), old("rac", 1, ["racine-cubique"]), old("rac", 1, ["carrelage", "jardin", "terrain"])]);
  add("rac", 2, [old("rac", 1, ["racine-fraction"]), old("rac", 2, ["arete-de", "arete-boite"]), old("rac", 2, ["perimetre-tapis", "perimetre-salle"]), old("rac", 2, ["erreur"]), racCalc]);
  add("rac", 3, [old("rac", 3, ["cube-aire"]), old("rac", 3, ["meme-aire-rectangle", "deux-carres", "meme-aire-terrasse"]), old("rac", 2, ["arete-aquarium"]), old("rac", 2, ["perimetre-champ"]), racCalc]);
  T10.rac = [["Racine carrée (carré parfait, décimal, fraction, calculatrice)", ["carre-parfait", "racine-decimal", "racine-fraction", "rac-calc"]], ["Racine cubique, arête d'un cube", ["racine-cubique", "arete-de", "arete-boite", "arete-aquarium"]],
    ["Côté et périmètre d'un carré d'aire donnée", ["carrelage", "jardin", "terrain", "perimetre-tapis", "perimetre-champ", "perimetre-salle"]], ["Racine d'une somme, même aire, aire d'un cube", ["erreur", "cube-aire", "meme-aire-rectangle", "deux-carres", "meme-aire-terrasse"]]];
  C10L.rac = ["Racines carrées et cubiques, côté d'un carré", "Fractions, arêtes, périmètres, calculatrice", "Aires de cubes, même aire, unités"];
  // ---- racenc (10NO3.03, 10NO3.04) ----
  const nMax = () => { const k = R.int(4, 12), strict = R.rand() < 0.5, v = strict ? k * k - 1 : k * k;
    return Qv("Quel est le plus grand nombre entier " + M("n") + " tel que " + M("\\sqrt{n} " + (strict ? "<" : "\\leq") + " " + k) + " ?", v, M("\\sqrt{n} " + (strict ? "<" : "\\leq") + " " + k) + " revient à " + M("n " + (strict ? "<" : "\\leq") + " " + k + "^2 = " + k * k) + " : " + M("n = " + v) + ".",
      { ctx: "n-max-ent", guide: [GS(M(k + "^2") + " = ?", k * k, M(k * k) + "."), GS(M("n") + " = ?", v, M(v) + (strict ? " (inégalité stricte)." : "."))], traps: [TR(strict ? k * k : k * k - 1, strict ? "Inégalité stricte : " + M("\\sqrt{" + k * k + "} = " + k) + " n'est pas plus petit que " + k + "." : M("\\sqrt{" + k * k + "} = " + k) + " convient (« inférieur ou égal »)."), TR(2 * k, M("\\sqrt{n} < " + k) + " : élève au carré, " + M(k + "^2") + ", pas " + M("2 \\cdot " + k) + ".")] }); };
  /* évaluation commune Q7 (√30 ; 5,6 ; 17/3 ; √31) : on compare les CARRÉS, sans calculatrice ; la réponse demandée est
     toujours le décimal ou la fraction (nombre à recopier), sa place varie. */
  const rangerEval = () => { const k = R.int(4, 9), a = R.int(k * k + 2, (k + 1) * (k + 1) - 4), b = a + pk([1, 2]);
    const decs = []; for (let x = 10 * k + 1; x < 10 * (k + 1); x++) { const c2 = (x * x) / 100; if (Math.abs(c2 - a) > 0.05 && Math.abs(c2 - b) > 0.05) decs.push(x / 10); }
    const frs = []; for (let n = 3 * k + 1; n < 3 * (k + 1); n++) { const f2 = (n * n) / 9; if (n % 3 && Math.abs(f2 - a) > 0.05 && Math.abs(f2 - b) > 0.05) frs.push(n); }
    if (!decs.length || !frs.length) return null; const c = pk(decs), fn = pk(frs), fv = fn / 3; if (Math.abs(c - fv) < 0.02) return null;
    const L = [["\\sqrt{" + a + "}", Math.sqrt(a), a], ["\\sqrt{" + b + "}", Math.sqrt(b), b], [D(c), c, r6(c * c)], ["\\frac{" + fn + "}{3}", fv, fn * fn / 9]], S = L.slice().sort((x, y) => x[1] - y[1]);
    const ask = R.rand() < 0.5 ? 2 : 3, ans = S.findIndex((x) => x[0] === (ask === 2 ? D(c) : "\\frac{" + fn + "}{3}")) + 1, it = S[ans - 1];
    return Qv("Sans calculatrice, range dans l'ordre croissant : " + M(L.slice().sort(() => R.rand() - 0.5).map((x) => x[0]).join(" \\ ;\\ ")) + ". Quel nombre est en " + ans + (ans === 1 ? "re" : "e") + " position ? (Recopie-le.)", it[1],
      "On compare les carrés : " + M(S.map((x) => (x[0].startsWith("\\sqrt") ? x[2] : x[0].startsWith("\\frac") ? "\\frac{" + fn * fn + "}{9}" : D(x[2]))).join(" < ")) + " (" + M(D(c) + "^2 = " + D(r6(c * c))) + ", " + M("\\left(\\frac{" + fn + "}{3}\\right)^2 = \\frac{" + fn * fn + "}{9} \\approx " + D(Math.round((fn * fn / 9) * 100) / 100)) + "). Ordre : " + M(S.map((x) => x[0]).join(" < ")) + " ; en " + ans + (ans === 1 ? "re" : "e") + " position : " + M(it[0]) + ".",
      { ctx: "ranger-eval", guide: [GS("Carré de " + M(D(c)) + " ?", r6(c * c), M(D(r6(c * c))) + "."), GS("Carré de " + M("\\frac{" + fn + "}{3}") + " (au centième) ?", fn * fn / 9, M("\\frac{" + fn * fn + "}{9} \\approx " + D(Math.round((fn * fn / 9) * 100) / 100)) + ".", 0.01), GS("Le nombre en " + ans + (ans === 1 ? "re" : "e") + " position ?", it[1], M(it[0]) + ".")],
        traps: [TR(S[4 - ans][1], "Ordre CROISSANT : du plus petit au plus grand."), TR(ask === 2 ? fv : c, "Compare les carrés : " + M(D(c) + "^2 = " + D(r6(c * c))) + " et " + M("\\left(\\frac{" + fn + "}{3}\\right)^2 = \\frac{" + fn * fn + "}{9}") + ".")] }); };
  add("racenc", 1, [old("racenc", 1, ["proche"]), old("racenc", 1, ["encadre-bas", "encadre-haut"]), old("racenc", 1, ["comparer"]), nMax]);
  add("racenc", 2, [old("racenc", 2, ["dixieme"]), old("racenc", 2, ["ranger"]), rangerEval, old("racenc", 3, ["compte-n"]), old("racenc", 3, ["entre-racines"])]);
  add("racenc", 3, [old("racenc", 3, ["plus-grand-n"]), old("racenc", 3, ["entre-racines"]), rangerEval, old("racenc", 2, ["dixieme"]), old("racenc", 3, ["compte-n"])]);
  T10.racenc = [["Encadrer une racine (entiers, dixièmes), entier le plus proche", ["proche", "encadre-bas", "encadre-haut", "dixieme"]], ["Comparer, ranger des racines et des nombres", ["comparer", "ranger", "ranger-eval"]], ["Compter des entiers, trouver n", ["compte-n", "plus-grand-n", "entre-racines", "n-max-ent"]]];
  C10L.racenc = ["Encadrer, comparer, plus grand n", "Au dixième, ranger (évaluation), compter", "Plus grand n, entre deux racines, ranger"];
  // ---- scicalc (10NO3.08) ----
  add("scicalc", 1, [old("scicalc", 1, ["prod"]), old("scicalc", 1, ["quot"]), old("scicalc", 1, ["ordi", "dechets", "abeilles", "fibre"]), old("scicalc", 1, ["prod-renorm"])]);
  add("scicalc", 2, [old("scicalc", 2, ["prodneg"]), old("scicalc", 2, ["quot-renorm"]), old("scicalc", 2, ["erreur"]), old("scicalc", 2, ["sable", "globules", "feuille", "gouttes"])]);
  add("scicalc", 3, [old("scicalc", 2, ["carre"]), old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "riz", "billets"]), old("scicalc", 3, ["fourmi", "abeille", "terrelune"])]);
  T10.scicalc = [["Produit (puis renormaliser)", ["prod", "prod-renorm", "prodneg", "carre"]], ["Quotient (puis renormaliser)", ["quot", "quot-renorm", "erreur", "frac"]], ["Problèmes", ["ordi", "dechets", "abeilles", "fibre", "sable", "globules", "feuille", "gouttes", "lumiere", "riz", "billets", "fourmi", "abeille", "terrelune"]]];
  C10L.scicalc = ["Produits, quotients, problèmes", "Exposants négatifs, renormaliser, erreur", "Carré, quotients, comparer des masses"];
  // ---- ensco : ensembles de nombres (pas de compétence du référentiel ; chapitre 6) ----
  add("ensco", 1, [old("ensco", 1, ["plus-petit"]), old("ensco", 1, ["compte-ZnonN", "compte-N"]), old("ensco", 2, ["non-decimal"]), old("ensco", 2, ["plus-petit-frac"])]);
  add("ensco", 2, [old("ensco", 2, ["plus-petit-frac"]), old("ensco", 2, ["vrai-faux"]), old("ensco", 2, ["non-decimal"]), old("ensco", 3, ["QnonZ"]), old("ensco", 3, ["periode"])]);
  add("ensco", 3, [old("ensco", 3, ["compte-Q"]), old("ensco", 3, ["inclusions"]), old("ensco", 3, ["plus-petit-R", "irrationnel"]), old("ensco", 3, ["periode"]), old("ensco", 3, ["QnonZ"])]);
  T10.ensco = [["Plus petit ensemble (ℕ, ℤ, ℚ, ℝ)", ["plus-petit", "plus-petit-frac", "plus-petit-R"]], ["Compter les éléments d'un ensemble", ["compte-ZnonN", "compte-N", "compte-Q", "QnonZ"]], ["Décimaux, périodiques, irrationnels", ["non-decimal", "periode", "irrationnel"]], ["Vrai ou faux (appartenance, inclusions)", ["vrai-faux", "inclusions"]]];
  C10L.ensco = ["ℕ, ℤ, ℚ : plus petit ensemble, compter", "Fractions, vrai-faux, périodiques", "ℝ, irrationnels, inclusions"];

  // ===================== 10e · 7. Calcul littéral (10FA1.01–09) =====================
  /* 01.12 d : modèles = évaluation commune 10e LS / LC v0 (Q8 2x · (−3x²) · x³, −2x(x² − 4x + 3), 3(2y − 1) − 2(y − 4),
     3xy · 2x + (−5x²y) ; Q9 a² − 2ab + b pour a = −3, b = 2 ; Q10 terrasse 3x sur 4 moins un carré de côté x) et MER 10e
     (FA170 1,5x + 4(x − 1), 4x(4x − 2) − 2x(3x + 6) + 8x ; interpréter une expression). Simple distributivité seulement. */
  const { QN: tQN, QX: tQX, GX: tGX, GR: tGR, TX: tTX } = TRX;
  const QE = (q, e, sol, o) => { const x = tQX(q, e, sol, o); x.spec.form = "reduced"; x.co = [10]; return x; };
  const shf = (a) => a.map((v) => [R.rand(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  /* choix numérotés (comme perco.js) : opts = [[proposition, explication si choisie à tort]…], la bonne en premier */
  const QC = (q, opts, sol, ctx) => { const ord = shf(opts.map((_, i) => i)), k = ord.indexOf(0) + 1;
    const x = tQN(q + ord.map((i, j) => "<br><b>" + (j + 1) + ")</b>&nbsp; " + opts[i][0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx, guide: [tGR("Numéro de la bonne proposition ?", k, "La proposition " + k + " : " + opts[0][0] + ".")], traps: ord.map((i, j) => (i ? TR(j + 1, opts[i][1]) : null)).filter(Boolean) });
    x.choix = opts.length; x.shownOk = true; x.co = [10]; return x; };
  /* monôme : c et puissances { x: 2, y: 1 } → TeX (−6x^{2}y) et correcteur (-6*x^2*y) */
  const mono = (c, P, tex) => { const ks = Object.keys(P).sort().filter((k) => P[k]); const L = ks.map((k) => k + (P[k] > 1 ? (tex ? "^{" + P[k] + "}" : "^" + P[k]) : ""));
    if (!tex) return [String(c)].concat(L).join("*"); const s = L.join(""); return !s ? String(c) : c === 1 ? s : c === -1 ? "-" + s : c + s; };
  const polyT = (ts) => ts.filter((t) => t[0]).map((t, i) => { const m = mono(t[0], t[1], true); return i === 0 ? m : m[0] === "-" ? " - " + m.slice(1) : " + " + m; }).join("") || "0";
  const polyE = (ts) => ts.filter((t) => t[0]).map((t) => mono(t[0], t[1], false)).join("+").replace(/\+-/g, "-") || "0";
  const reduce = (ts) => { const m = new Map(); for (const [c, P] of ts) { const k = JSON.stringify(Object.keys(P).sort().filter((x) => P[x]).map((x) => [x, P[x]])); m.set(k, [(m.has(k) ? m.get(k)[0] : 0) + c, P]); }
    return [...m.values()].filter((t) => t[0]).sort((a, b) => Object.values(b[1]).reduce((s, v) => s + v, 0) - Object.values(a[1]).reduce((s, v) => s + v, 0)); };
  const K = { 2: "double", 3: "triple", 4: "quadruple", 5: "quintuple" };
  // ---- valnum : formule avec des relatifs (10FA1.02) ----
  const formuleTemp = () => { const C = -5 * R.int(1, 7), Fv = r6(1.8 * C + 32);
    return Qv("La formule " + M("F = 1{,}8 \\cdot C + 32") + " convertit une température " + M("C") + " (en °C) en degrés Fahrenheit. Calcule " + M("F") + " pour " + M("C = " + C) + ".", Fv,
      M("F = 1{,}8 \\cdot (" + C + ") + 32 = " + D(r6(1.8 * C)) + " + 32 = " + D(Fv)) + ".",
      { ctx: "formule-temp", guide: [GS(M("1{,}8 \\cdot (" + C + ")") + " = ?", r6(1.8 * C), M(D(r6(1.8 * C))) + " (positif × négatif : négatif)."), GS(M("F") + " = ?", Fv, M(D(r6(1.8 * C)) + " + 32 = " + D(Fv)) + ".")],
        traps: [TR(r6(1.8 * (C + 32)), "Priorité : la multiplication passe avant l'addition."), TR(r6(-1.8 * C + 32), M("1{,}8 \\cdot (" + C + ")") + " est négatif.")] }); };
  // ---- litelab : phrase à traduire puis réduire ; terrasse (évaluation commune Q10) ----
  const phraseRed = () => { const k1 = pk([2, 3, 4, 5]), k2 = pk([2, 3, 4, 5].filter((v) => v !== k1)), a = R.int(2, 9), s1 = pk([1, -1]), s2 = pk([1, -1]);
    const A = k1 + s2 * k2, B = s1 * k1 * a; if (!A) return null;
    const e = A + "*x" + (B < 0 ? "-" : "+") + Math.abs(B);
    return QE("Écris l'expression, puis réduis-la : « le " + K[k1] + " de la " + (s1 > 0 ? "somme de " + M("x") + " et de " + a : "différence entre " + M("x") + " et " + a) + ", " + (s2 > 0 ? "augmenté" : "diminué") + " du " + K[k2] + " de " + M("x") + " ».", e,
      M(k1 + "(x " + (s1 > 0 ? "+" : "-") + " " + a + ") " + (s2 > 0 ? "+" : "-") + " " + k2 + "x = " + k1 + "x " + (s1 > 0 ? "+" : "-") + " " + k1 * a + " " + (s2 > 0 ? "+" : "-") + " " + k2 + "x = " + polyT([[A, { x: 1 }], [B, {}]])) + ".",
      { ctx: "phrase-red", guide: [tGX("Écris l'expression (avec la parenthèse) :", k1 + "*(x" + (s1 > 0 ? "+" : "-") + a + ")" + (s2 > 0 ? "+" : "-") + k2 + "*x", M(k1 + "(x " + (s1 > 0 ? "+" : "-") + " " + a + ") " + (s2 > 0 ? "+" : "-") + " " + k2 + "x") + ".")],
        traps: [tTX(k1 + "*x" + (s1 > 0 ? "+" : "-") + a + (s2 > 0 ? "+" : "-") + k2 + "*x", "Le " + K[k1] + " porte sur toute la " + (s1 > 0 ? "somme" : "différence") + " : parenthèse, puis distributivité.")] }); };
  const terrasse = (what) => () => { const k = pk([2, 3, 4]), h = pk([4, 5, 6, 8]), u = pk(["m", "m", "dm"]), fig = FIG.notchRect(k + "x", h, "x");
    const intro = "Une terrasse a la forme d'un rectangle de " + M(k + "x") + " sur " + M(h) + ", dans lequel on a retiré un carré de côté " + M("x") + " dans un coin (dimensions en " + u + "). ";
    if (what === "aire") return QE(intro + "Écris son aire, sous forme réduite.", k * h + "*x-x^2", "Aire du rectangle moins celle du carré : " + M(k + "x \\cdot " + h + " - x^2 = " + k * h + "x - x^2") + ".",
      { ctx: "terrasse", fig, guide: [tGX("Aire du grand rectangle :", k * h + "*x", M(k + "x \\cdot " + h + " = " + k * h + "x") + "."), tGX("Aire du carré retiré :", "x^2", M("x \\cdot x = x^2") + ".")],
        traps: [tTX(k * h + "*x-2*x", "L'aire du carré est " + M("x \\cdot x = x^2") + ", pas " + M("2x") + "."), tTX(2 * k + "*x+" + 2 * h, "C'est l'aire qui est demandée, pas le périmètre.")] });
    if (what === "perim") return QE(intro + "Écris son périmètre, sous forme réduite.", 2 * k + "*x+" + 2 * h, "Les deux côtés du carré retiré remplacent exactement les deux morceaux de côtés enlevés : le périmètre est celui du rectangle, " + M("2 \\cdot " + k + "x + 2 \\cdot " + h + " = " + 2 * k + "x + " + 2 * h) + ".",
      { ctx: "terrasse-perim", fig, guide: [tGX("Périmètre du grand rectangle :", 2 * k + "*x+" + 2 * h, M("2(" + k + "x + " + h + ") = " + 2 * k + "x + " + 2 * h) + ".")],
        traps: [tTX((2 * k - 2) + "*x+" + 2 * h, "Les deux côtés du carré (" + M("x") + " et " + M("x") + ") font aussi partie du contour."), tTX((2 * k + 2) + "*x+" + 2 * h, "En retirant le carré, on enlève deux morceaux de longueur " + M("x") + " et on en ajoute deux : le contour ne change pas.")] });
    const n = R.int(2, h - 1), v = k * h * n - n * n;
    return Qv(intro + "Son aire vaut " + M(k * h + "x - x^2") + ". Calcule cette aire pour " + M("x = " + n) + " (en " + u + "²).", v, M(k * h + " \\cdot " + n + " - " + n + "^2 = " + k * h * n + " - " + n * n + " = " + v) + " " + u + "².",
      { ctx: "terrasse-val", fig, guide: [GS(M(k * h + " \\cdot " + n) + " = ?", k * h * n, M(k * h * n) + "."), GS(M(n + "^2") + " = ?", n * n, M(n * n) + "."), GS("Aire ?", v, M(v) + " " + u + "².")],
        traps: [TR(k * h * n - 2 * n, M(n + "^2 = " + n + " \\cdot " + n + " = " + n * n) + ", pas " + M(2 * n) + "."), TR(k * h * n + n * n, "On RETIRE l'aire du carré.")] }); };
  // ---- reduire : produits puis réduire (évaluation LC Q8c) ; degré jusqu'à 6 (LS) ----
  const prodReduire = () => { const yv = R.rand() < 0.5, a = pk([2, 3, 4, -2, -3]), b = pk([2, 3, 5, -2]), p = R.int(1, 2), q = R.int(1, 2), A = a * b; let c; do { c = R.int(-9, 9); } while (!c || A + c === 0 || Math.abs(A + c) === 1);
    const P1 = yv ? { x: p, y: 1 } : { x: p }, P2 = { x: q }, PP = yv ? { x: p + q, y: 1 } : { x: p + q }, d = yv ? 0 : pk([0, R.int(2, 7)]);
    const ts = reduce([[A, PP], [c, PP]].concat(d ? [[d, { x: 1 }]] : [])), e = polyE(ts);
    const E = M(mono(a, P1, true) + " \\cdot " + (b < 0 ? "(" + mono(b, P2, true) + ")" : mono(b, P2, true)) + (c < 0 ? " + (" + mono(c, PP, true) + ")" : " + " + mono(c, PP, true)) + (d ? " + " + d + "x" : ""));
    return QE("Réduis : " + E + ".", e, "D'abord le produit : " + M(mono(A, PP, true)) + " ; puis on regroupe les termes semblables : " + M(polyT(ts)) + ".",
      { ctx: "prod-reduire", guide: [tGX("Produit " + M(mono(a, P1, true) + " \\cdot " + (b < 0 ? "(" + mono(b, P2, true) + ")" : mono(b, P2, true))) + " :", mono(A, PP, false), M(mono(A, PP, true)) + " (coefficients multipliés, exposants additionnés)."), tGX("Résultat réduit :", e, M(polyT(ts)) + ".")],
        traps: [tTX(polyE([[a + b + c, PP]].concat(d ? [[d, { x: 1 }]] : [])), "Un produit de monômes : on MULTIPLIE les coefficients."), tTX(polyE(reduce([[A, yv ? { x: p * q, y: 1 } : { x: p * q }], [c, PP]].concat(d ? [[d, { x: 1 }]] : []))), "Les exposants s'additionnent : " + M("x^{" + p + "} \\cdot x^{" + q + "} = x^{" + (p + q) + "}") + ".")] }); };
  const degHaut = () => { const D6 = shf([6, 5, 4, 3, 2, 1, 0]).slice(0, 4), ts = []; for (const g of D6) ts.push([pk([1, 2, 3, 4, 5, 6, 7]) * pk([1, -1]), g ? { x: g } : {}]);
    for (const g of D6.slice(0, 3)) ts.push([pk([1, 2, 3, 4, 5]) * pk([1, -1]), g ? { x: g } : {}]); const red = reduce(ts); if (red.length < 3) return null;
    const S = shf(ts), e = polyE(red);
    return QE("Réduis et ordonne (puissances décroissantes) : " + M(polyT(S)) + ".", e, "On regroupe les termes de même degré : " + M(polyT(red)) + ".",
      { ctx: "deg-haut", guide: [tGR("Degré du polynôme réduit ?", Math.max(...red.map((t) => t[1].x || 0)), "Le plus grand exposant qui reste : " + Math.max(...red.map((t) => t[1].x || 0)) + "."), tGX("Polynôme réduit et ordonné :", e, M(polyT(red)) + ".")],
        traps: [tTX(polyE(reduce(ts.map(([c, P]) => [Math.abs(c), P]))), "Garde le signe devant chaque terme.")] }); };
  // ---- distrib : −2x(x² − 4x + 3) (Q8b) ; développer puis réduire (FA170) ----
  const trinomeNeg = () => { const k = -pk([2, 3, 4, 5]), a = pk([1, 2, 3]), b = pk([-5, -4, -3, -2, 2, 3, 4]), c = pk([-6, -3, -1, 2, 3, 5, 7]);
    const ts = [[k * a, { x: 3 }], [k * b, { x: 2 }], [k * c, { x: 1 }]], e = polyE(ts);
    return QE("Développe et ordonne : " + M(k + "x(" + polyT([[a, { x: 2 }], [b, { x: 1 }], [c, {}]]) + ")") + ".", e, "Le facteur " + M(k + "x") + " multiplie chaque terme (moins par moins donne plus) : " + M(polyT(ts)) + ".",
      { ctx: "trinome-neg", guide: [tGX(M(k + "x \\cdot " + mono(a, { x: 2 }, true)) + " = ?", mono(k * a, { x: 3 }, false), M(mono(k * a, { x: 3 }, true)) + "."), tGX(M(k + "x \\cdot (" + mono(b, { x: 1 }, true) + ")") + " = ?", mono(k * b, { x: 2 }, false), M(mono(k * b, { x: 2 }, true)) + "."), tGX(M(k + "x \\cdot " + (c < 0 ? "(" + c + ")" : c)) + " = ?", mono(k * c, { x: 1 }, false), M(mono(k * c, { x: 1 }, true)) + "."), tGX("Résultat :", e, M(polyT(ts)) + ".")],
        traps: [tTX(polyE([[k * a, { x: 3 }], [-k * b, { x: 2 }], [-k * c, { x: 1 }]]), "Le signe − du facteur change le signe de CHAQUE terme."), tTX(polyE([[k * a, { x: 3 }], [b, { x: 1 }], [c, {}]]), "Le facteur multiplie tous les termes, pas seulement le premier.")] }); };
  const devPlus = () => { const k = pk([2, 3, 4, 5, 1.5]), a = R.int(2, 6), b = pk([-7, -5, -4, -3, -1, 2, 3, 5]), c = pk([-6, -4, -3, -2, 2, 3, 5]), A = r6(k * a + c), B = r6(k * b); if (!A) return null;
    const e = A + "*x" + (B < 0 ? "-" + -B : "+" + B);
    return QE("Développe et réduis : " + M(D(k) + "(" + polyT([[a, { x: 1 }], [b, {}]]) + ") " + (c < 0 ? "- " + -c : "+ " + c) + "x") + ".", e, M(D(k) + "(" + polyT([[a, { x: 1 }], [b, {}]]) + ") = " + D(r6(k * a)) + "x " + (B < 0 ? "- " + D(-B) : "+ " + D(B))) + ", puis on regroupe les termes en " + M("x") + " : " + M(D(A) + "x " + (B < 0 ? "- " + D(-B) : "+ " + D(B))) + ".",
      { ctx: "dev-plus", guide: [tGX("Développe " + M(D(k) + "(" + polyT([[a, { x: 1 }], [b, {}]]) + ")") + " :", r6(k * a) + "*x" + (B < 0 ? "-" + -B : "+" + B), M(D(r6(k * a)) + "x " + (B < 0 ? "- " + D(-B) : "+ " + D(B))) + "."), tGX("Réduis :", e, M(D(A) + "x " + (B < 0 ? "- " + D(-B) : "+ " + D(B))) + ".")],
        traps: [tTX(r6(k * a + c) + "*x" + (b < 0 ? "-" + -b : "+" + b), "Le facteur " + M(D(k)) + " multiplie aussi le " + M(Math.abs(b)) + " de la parenthèse.")] }); };
  // ---- monomes : trois facteurs (Q8a 2x · (−3x²) · x³), degré ≤ 6 ----
  const evalTrois = () => { let p, q, r; do { p = R.int(1, 3); q = R.int(1, 3); r = R.int(1, 3); } while (p + q + r > 6); const a = pk([2, 3, 4]), b = -pk([2, 3, 5]), c = pk([1, -1, 2]), A = a * b * c, P = p + q + r;
    const f = (k, e) => (k < 0 ? "(" + mono(k, { x: e }, true) + ")" : mono(k, { x: e }, true));
    return QE("Calcule et réduis : " + M(f(a, p) + " \\cdot " + f(b, q) + " \\cdot " + f(c, r)) + ".", mono(A, { x: P }, false), "Coefficients : " + M(a + " \\cdot (" + b + ") \\cdot " + (c < 0 ? "(" + c + ")" : c) + " = " + A) + " ; exposants : " + M(p + " + " + q + " + " + r + " = " + P) + " ; " + M(mono(A, { x: P }, true)) + ".",
      { ctx: "eval-trois", guide: [tGR("Produit des coefficients ?", A, M(A) + "."), tGR("Exposant de " + M("x") + " ?", P, M(p + " + " + q + " + " + r + " = " + P) + ".")],
        traps: [tTX(mono(A, { x: p * q * r }, false), "Les exposants s'ADDITIONNENT : " + M("x^{" + p + "} \\cdot x^{" + q + "} = x^{" + (p + q) + "}") + "."), tTX(mono(-A, { x: P }, false), "Compte les signes − : " + (A < 0 ? "un nombre impair, le résultat est négatif." : "un nombre pair, le résultat est positif."))] }); };
  // ---- litconv : interpréter une expression (10FA1.05) ----
  const interp = () => { const k = pk([2, 3, 4, 5]), a = R.int(2, 9), X = M("x");
    const T = pk([[M(k + "(x + " + a + ")"), ["le " + K[k] + " de la somme de " + X + " et de " + a, ""], ["la somme du " + K[k] + " de " + X + " et de " + a, "Ça, c'est " + M(k + "x + " + a) + " : sans parenthèse."], ["la somme de " + X + " et du " + K[k] + " de " + a, "Ça, c'est " + M("x + " + k + " \\cdot " + a) + "."]],
      [M(k + "x - " + a), ["le " + K[k] + " de " + X + ", diminué de " + a, ""], ["le " + K[k] + " de la différence entre " + X + " et " + a, "Ça, c'est " + M(k + "(x - " + a + ")") + " : avec parenthèse."], ["la différence entre " + a + " et le " + K[k] + " de " + X, "Ça, c'est " + M(a + " - " + k + "x") + " : l'ordre compte."]],
      [M("x^2 + " + a), ["la somme du carré de " + X + " et de " + a, ""], ["le carré de la somme de " + X + " et de " + a, "Ça, c'est " + M("(x + " + a + ")^2") + "."], ["la somme du double de " + X + " et de " + a, M("x^2") + " est le carré de " + X + ", pas son double."]],
      [M("(x + " + a + ")^2"), ["le carré de la somme de " + X + " et de " + a, ""], ["la somme des carrés de " + X + " et de " + a, "Ça, c'est " + M("x^2 + " + a + "^2") + "."], ["la somme du carré de " + X + " et de " + a, "Ça, c'est " + M("x^2 + " + a) + " : ici le carré porte sur toute la parenthèse."]]]);
    return QC("Quelle phrase traduit l'expression " + T[0] + " ?", T.slice(1).map(([s, m]) => ["« " + s + " »", m]), T[0] + " : " + T[1][0] + ".", "interp"); };
  const interpSit = () => { const n = R.int(3, 6), p = pk([4, 5, 6, 7]), a = R.int(2, 5);
    const S = pk([["Au cinéma, une entrée coûte " + M("x") + " CHF et un grand pop-corn " + p + " CHF.", M(n + "x + " + p), [["le prix de " + n + " entrées et d'un pop-corn", ""], ["le prix de " + n + " entrées et de " + n + " pop-corns", "Ça, c'est " + M(n + "(x + " + p + ")") + "."], ["le prix d'une entrée et de " + n + " pop-corns", "Ça, c'est " + M("x + " + n + " \\cdot " + p) + "."]]],
      ["Un rectangle mesure " + M("x") + " cm de large et " + M("x + " + a) + " cm de long.", M("2x + 2(x + " + a + ")"), [["son périmètre (en cm)", ""], ["son aire (en cm²)", "L'aire est un produit : " + M("x(x + " + a + ")") + "."], ["la longueur de sa diagonale", "La diagonale se calcule avec Pythagore."]]],
      ["Léa a " + M("x") + " ans ; son frère a " + a + " ans de plus qu'elle.", M("2x + " + a), [["la somme de leurs deux âges aujourd'hui", ""], ["l'âge du frère", "L'âge du frère, c'est " + M("x + " + a) + "."], ["le double de l'âge du frère", "Ça, c'est " + M("2(x + " + a + ")") + "."]]]]);
    return QC(S[0] + " Que représente l'expression " + S[1] + " ?", S[2], S[1] + " représente " + S[2][0][0] + ".", "interp-sit"); };
  /* 07.12 nuit (/contenu, décision n° 6 : 10FA1.05 n'avait que 2 formes) : programme de calcul, sens de la lettre, nature de l'expression */
  const interpProg = () => { const k = pk([2, 3, 4, 5]); let a; do a = R.int(2, 9); while (a === k); const c = "Choisis un nombre, ";
    const T = pk([[M(k + "(x + " + a + ")"), [c + "ajoute " + a + ", puis multiplie le résultat par " + k + ".", ""], [c + "multiplie-le par " + k + ", puis ajoute " + a + ".", "Ça, c'est " + M(k + "x + " + a) + " : la parenthèse impose d'ajouter d'abord."], [c + "ajoute " + k + ", puis multiplie le résultat par " + a + ".", "Ça, c'est " + M(a + "(x + " + k + ")") + "."]],
      [M(k + "x - " + a), [c + "multiplie-le par " + k + ", puis soustrais " + a + ".", ""], [c + "soustrais " + a + ", puis multiplie le résultat par " + k + ".", "Ça, c'est " + M(k + "(x - " + a + ")") + " : il faudrait une parenthèse."], [c + "multiplie-le par " + a + ", puis soustrais " + k + ".", "Ça, c'est " + M(a + "x - " + k) + "."]],
      [M("(x - " + a + ")^2"), [c + "soustrais " + a + ", puis élève le résultat au carré.", ""], [c + "élève-le au carré, puis soustrais " + a + ".", "Ça, c'est " + M("x^2 - " + a) + " : ici, le carré porte sur toute la parenthèse."], [c + "soustrais " + a + ", puis multiplie le résultat par 2.", "Ça, c'est " + M("2(x - " + a + ")") + " : élever au carré n'est pas doubler."]]]);
    return QC("Quel programme de calcul correspond à l'expression " + T[0] + " ?", T.slice(1).map(([s, m]) => ["« " + s + " »", m]), T[0] + " : « " + T[1][0] + " »", "interp-prog"); };
  const interpLettre = () => { const p = pk([2, 3]), f = pk([4, 5, 6, 8]), n = R.int(4, 9), e = pk([3, 4]);
    const S = pk([["Un taxi facture " + f + " CHF de prise en charge, puis " + p + " CHF par kilomètre : une course coûte " + M(f + " + " + p + "x") + " CHF.", M("x"), [["le nombre de kilomètres parcourus", ""], ["le prix d'un kilomètre", "Le prix d'un kilomètre est " + p + " CHF : c'est un nombre connu de l'expression."], ["le prix de la course", "Le prix de la course, c'est toute l'expression " + M(f + " + " + p + "x") + "."]]],
      ["Un taxi facture " + f + " CHF de prise en charge, puis " + p + " CHF par kilomètre : une course de " + M("x") + " km coûte " + M(f + " + " + p + "x") + " CHF.", M(p + "x"), [["le prix des kilomètres parcourus, sans la prise en charge", ""], ["le prix de la course", "Il manque la prise en charge : la course coûte " + M(f + " + " + p + "x") + "."], ["le nombre de kilomètres parcourus", "Le nombre de kilomètres, c'est " + M("x") + "."]]],
      ["Une boîte contient " + M("x") + " billes. On en ajoute " + n + ", puis on partage toutes les billes entre " + e + " enfants.", M("\\frac{x + " + n + "}{" + e + "}"), [["le nombre de billes de chaque enfant", ""], ["le nombre total de billes", "Le total, c'est " + M("x + " + n) + " : ici, on l'a encore divisé par " + e + "."], ["le nombre de billes de la boîte au départ", "Au départ, il y a " + M("x") + " billes."]]]]);
    return QC(S[0] + " Que représente " + S[1] + " ?", S[2], S[1] + " représente " + S[2][0][0] + ".", "interp-lettre"); };
  const interpStruct = () => { const a = R.int(2, 9), k = pk([2, 3, 4, 5]), NM = { s: "une somme", p: "un produit", d: "une différence", q: "un quotient", c: "un carré" },
      OP = { s: "une addition", p: "une multiplication", d: "une soustraction", q: "une division", c: "l'élévation au carré" };
    const [E, t, u2] = pk([[M(k + "(x + " + a + ")"), "p", "s"], [M(k + "x + " + a), "s", "p"], [M(a + " - " + k + "x"), "d", "p"], [M("\\frac{x + " + a + "}{" + k + "}"), "q", "s"], [M("(x + " + a + ")^2"), "c", "s"], [M("x^2 + " + a), "s", "c"]]),
      v = pk(["s", "p", "d", "q", "c"].filter((z) => z !== t && z !== u2)), why = "La dernière opération à effectuer (priorités) est " + OP[t] + " : c'est " + NM[t] + ".";
    return QC("L'expression " + E + " est-elle une somme, une différence, un produit, un quotient ou un carré ?", [[NM[t], ""], [NM[u2], why], [NM[v], why]], E + " : la dernière opération est " + OP[t] + ", c'est " + NM[t] + ".", "interp-struct"); };
  add("valnum", 1, [old("valnum", 1, ["lin", "paren-rel", "quot-rel"]), old("valnum", 1, ["poly"]), old("valnum", 2, ["dec"]), formuleTemp]);
  add("valnum", 2, [old("valnum", 2, ["moins-carre"]), old("valnum", 2, ["deux", "quot-deux"]), old("valnum", 3, ["dec2"]), old("valnum", 3, ["formule-pave"]), formuleTemp]);
  add("valnum", 3, [old("valnum", 3, ["cube"]), old("valnum", 3, ["carre"]), old("valnum", 2, ["deux"]), old("valnum", 3, ["frac"]), old("valnum", 3, ["carre-dec"])]);
  T10.valnum = [["Une lettre, valeurs relatives", ["lin", "paren-rel", "quot-rel", "poly", "moins-carre", "cube"]], ["Deux lettres", ["deux", "quot-deux", "carre"]], ["Valeurs décimales ou fractionnaires", ["dec", "dec2", "carre-dec", "frac"]], ["Formules (températures, aire d'un pavé)", ["formule-temp", "formule-pave"]]];
  C10L.valnum = ["Une lettre, relatifs, formule", "−x², deux lettres, décimaux", "Cubes, (a − b)², fractions"];
  add("litelab", 1, [old("litelab", 1, ["phrase", "carre", "phrase-somme"]), old("litelab", 2, ["entiers"]), old("litelab", 3, ["prix"]), old("litelab", 2, ["perim"])]);
  add("litelab", 2, [old("litelab", 1, ["phrase-somme"]), old("litelab", 2, ["solde", "ages-futur"]), old("litelab", 3, ["age", "taxi"]), old("litelab", 2, ["aire"]), old("litelab", 3, ["decoupe"]), terrasse("perim")]);
  add("litelab", 3, [phraseRed, old("litelab", 2, ["pairs"]), old("litelab", 3, ["magie"]), old("litelab", 3, ["pave"]), terrasse("aire"), terrasse("val")]);
  T10.litelab = [["Traduire une phrase", ["phrase", "carre", "phrase-somme", "phrase-red"]], ["Problèmes (prix, âges, nombres)", ["entiers", "prix", "solde", "ages-futur", "age", "taxi", "pairs", "magie"]], ["Figures (périmètre, aire, volume)", ["perim", "aire", "decoupe", "pave", "terrasse", "terrasse-perim", "terrasse-val"]]];
  C10L.litelab = ["Phrases, prix, périmètre", "Soldes, âges, aires, terrasse", "Traduire et réduire, volume, aire de la terrasse"];
  add("reduire", 1, [old("reduire", 1, ["lin", "trois"]), old("reduire", 1, ["ab"]), old("reduire", 2, ["x2"])]);
  add("reduire", 2, [old("reduire", 2, ["decimaux"]), old("reduire", 2, ["xy"]), old("reduire", 2, ["desordre"]), prodReduire]);
  add("reduire", 3, [old("reduire", 3, ["fractions"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["erreur"]), degHaut, prodReduire]);
  T10.reduire = [["Réduire (une lettre, 1er degré)", ["lin", "trois", "decimaux", "fractions"]], ["Réduire et ordonner (x², x³…)", ["x2", "desordre", "erreur", "deg-haut"]], ["Plusieurs lettres", ["ab", "xy", "a2b"]], ["Multiplier, puis réduire", ["prod-reduire"]]];
  C10L.reduire = ["Une lettre, deux lettres, x²", "Décimaux, xy, produits à réduire", "Fractions, a²b, degré 6"];
  add("distrib", 1, [old("distrib", 1, ["simple", "negatif"]), old("distrib", 1, ["v27-dist-moins", "v27-dist-aire"]), old("distrib", 1, ["lettre"]), devPlus]);
  add("distrib", 2, [old("distrib", 2, ["erreur"]), old("distrib", 2, ["trinome"]), trinomeNeg, old("distrib", 2, ["deuxsimples"]), old("distrib", 3, ["deuxdev"])]);
  add("distrib", 3, [old("distrib", 2, ["erreur"]), trinomeNeg, old("distrib", 3, ["dec-deux"]), old("distrib", 3, ["troisdev"]), old("distrib", 3, ["deuxlettres"])]);
  T10.distrib = [["Facteur numérique (signe compris)", ["simple", "negatif", "v27-dist-moins", "v27-dist-aire", "erreur"]], ["Facteur avec une lettre (monôme × polynôme)", ["lettre", "trinome", "trinome-neg"]], ["Développer, puis réduire", ["dev-plus", "deuxsimples", "deuxdev", "dec-deux", "troisdev", "deuxlettres"]]];
  C10L.distrib = ["k(a + b), signe −, aire, réduire", "Erreur, monôme × trinôme, deux parenthèses", "Trois parenthèses, décimaux, deux lettres"];
  /* 10.12 (/contenu, « Je sais… » 10e : nommer coefficient, partie littérale et degré d'un monôme, ligne sans question) :
     vocabulaire du monôme (MER 10e, aide-mémoire « monôme : coefficient, partie littérale, degré ; monômes semblables »).
     Monôme parfois écrit hors convention (produit de facteurs) : il faut d'abord le lire. */
  const LETS = [["x", "y"], ["a", "b"], ["m", "n"]];
  const monoRand = () => { const [u, v] = pk(LETS), P = { [u]: R.int(1, 4), [v]: R.int(1, 3) }; if (R.rand() < 0.3) delete P[v]; return P; };
  const deg = (P) => Object.values(P).reduce((s, e) => s + e, 0);
  const vocCoef = () => { const P = monoRand(), c = R.rand() < 0.2 ? -1 : pk([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 12]) * (R.rand() < 0.15 ? 0.5 : 1), d = deg(P);
    if (Math.abs(c) === d || c === 1) return null;
    return Object.assign(Qv("Quel est le coefficient du monôme " + M(mono(c, P, true).replace(/(\d)\.5/, "$1{,}5")) + " ?", c,
      "Le coefficient est le nombre qui multiplie les lettres, avec son signe : " + M(D(c)) + "." + (c === -1 ? " Devant les lettres, « − » seul veut dire " + M("-1") + "." : ""),
      { ctx: "vocab-coef", guide: [GS("Le nombre devant les lettres, signe compris ?", c, M(D(c)) + ".")], traps: [TR(-c, "Le signe fait partie du coefficient."), TR(d, "Ça, c'est le degré (somme des exposants) ; le coefficient est le nombre devant."), TR(c === -1 ? 0 : Math.abs(c) === 1 ? 2 : NaN, "« − » seul devant les lettres veut dire " + M("-1") + " : le coefficient est " + M("-1") + ".")] }), { shownOk: true }); };
  const vocDegre = (lv) => () => { const P = monoRand(), c = pk([-6, -4, -3, 2, 3, 5, 7]), d = deg(P), ks = Object.keys(P);
    if (lv === 1) { if (d === Math.abs(c) || Math.max(...Object.values(P)) === d) return null;
      return Qv("Quel est le degré du monôme " + M(mono(c, P, true)) + " ?", d, "Le degré est la somme des exposants des lettres : " + M(ks.map((k) => P[k]).join(" + ") + " = " + d) + " (une lettre sans exposant compte pour 1 ; le coefficient ne compte pas).",
        { ctx: "vocab-degre", guide: ks.map((k) => GS("Exposant de " + M(k) + " ?", P[k], "Exposant " + P[k] + (P[k] > 1 ? "." : " (une lettre seule a l'exposant 1)."))).concat([GS("Degré (somme des exposants) ?", d, M(d) + ".")]),
          traps: [TR(Math.max(...Object.values(P)), "On additionne les exposants de TOUTES les lettres."), TR(ks.length, "Ce n'est pas le nombre de lettres : on additionne leurs exposants."), TR(d + Math.abs(c), "Le coefficient ne compte pas dans le degré.")] }); }
    /* niveau 2 : produit de deux monômes, degré du résultat */
    const ks0 = Object.keys(P), Q = { [ks0[0]]: R.int(1, 3) }; if (R.rand() < 0.6) Q[pk(LETS.find((L) => L.includes(ks0[0])).filter((z) => z !== ks0[0]))] = R.int(1, 2); const c2 = pk([-5, -3, 2, 4, 6]), Pr = { ...P }; for (const k in Q) Pr[k] = (Pr[k] || 0) + Q[k]; const dr = deg(Pr);
    if (dr === Math.abs(c * c2)) return null;
    return Qv("On multiplie les monômes " + M(mono(c, P, true)) + " et " + M(mono(c2, Q, true)) + ". Quel est le degré du résultat ?", dr,
      "Produit : " + M(mono(c * c2, Pr, true)) + " ; degré " + M(Object.keys(Pr).length > 1 ? Object.keys(Pr).sort().map((k) => Pr[k]).join(" + ") + " = " + dr : String(dr)) + ". (Le degré d'un produit est la somme des degrés : " + M(d + " + " + deg(Q)) + ".)",
      { ctx: "vocab-degre-produit", guide: [GS("Degré de " + M(mono(c, P, true)) + " ?", d, M(d) + "."), GS("Degré de " + M(mono(c2, Q, true)) + " ?", deg(Q), M(deg(Q)) + "."), GS("Degré du produit ?", dr, M(d + " + " + deg(Q) + " = " + dr) + ".")],
        traps: [TR(d * deg(Q), "Quand on multiplie, les exposants s'additionnent : les degrés aussi."), TR(Math.max(d, deg(Q)), "Le produit a un degré plus grand : on additionne les degrés."), TR(c * c2, "C'est le coefficient du produit, pas son degré.")] }); };
  const vocPartie = () => { const P = monoRand(), c = pk([-8, -5, -3, 2, 4, 7, 9]), ks = Object.keys(P).sort(), ans = ks.map((k) => k + (P[k] > 1 ? "^" + P[k] : "")).join("*");
    const shown = R.rand() < 0.5 ? M(mono(c, P, true)) : M([String(c < 0 ? "(" + c + ")" : c)].concat(ks.flatMap((k) => Array(P[k]).fill(k))).sort(() => R.rand() - 0.5).join(" \\cdot "));
    return QE("Quelle est la partie littérale du monôme " + shown + " ? (Écris seulement les lettres, avec leurs exposants.)", ans,
      "Écrit de façon conventionnelle : " + M(mono(c, P, true)) + ". La partie littérale est formée des lettres : " + M(mono(1, P, true)) + " ; le coefficient est " + M(c) + ".",
      { ctx: "vocab-partie", guide: ks.map((k) => tGR("Combien de fois la lettre " + M(k) + " apparaît-elle (exposant) ?", P[k], M(k + (P[k] > 1 ? "^{" + P[k] + "}" : "")) + ".")).concat([tGX("Partie littérale :", ans, M(mono(1, P, true)) + ".")]),
        traps: [tTX(mono(c, P, false), "La partie littérale ne contient pas le coefficient " + M(c) + ", seulement les lettres.")] }); };
  const vocSembl = () => { const [u, v] = pk(LETS), p = R.int(2, 3), q = R.int(1, 2), c = pk([3, 4, 5, -2, -6]), c2 = pk([-1, 7, -4, 0.5, 9].filter((x) => x !== c));
    if (p === q) return null;
    const T = (cc, P) => M(mono(cc, P, true).replace(/0\.5/, "0{,}5"));
    return QC("Lequel de ces monômes est semblable à " + T(c, { [u]: p, [v]: q }) + " ?", [[T(c2, { [u]: p, [v]: q }), ""], [T(c, { [u]: q, [v]: p }), "Les exposants ont été échangés : la partie littérale n'est plus la même."], [T(c, { [u]: p }), "Il manque la lettre " + M(v) + ", donc la partie littérale n'est pas la même (même avec le même coefficient)."], [T(c, { [u]: p, [v]: q + 1 }), "L'exposant de " + M(v) + " n'est pas le même."]],
      "Deux monômes sont semblables s'ils ont la même partie littérale (mêmes lettres, mêmes exposants) ; le coefficient peut être différent : " + T(c2, { [u]: p, [v]: q }) + ".", "vocab-semblables"); };
  add("monomes", 1, [old("monomes", 1, ["simple", "exposants", "signe"]), old("monomes", 2, ["deuxlettres"]), old("monomes", 2, ["carre"]), () => pk([vocCoef, vocPartie, vocDegre(1)])()]);
  add("monomes", 2, [old("monomes", 1, ["signe"]), old("monomes", 2, ["trois"]), old("monomes", 2, ["erreur", "carre"]), evalTrois, () => pk([vocSembl, vocDegre(2)])()]);
  add("monomes", 3, [evalTrois, old("monomes", 2, ["trois"]), old("monomes", 2, ["erreur"]), prodReduire]);
  T10.monomes = [["Vocabulaire : coefficient, partie littérale, degré, monômes semblables", ["vocab-coef", "vocab-partie", "vocab-degre", "vocab-degre-produit", "vocab-semblables"]], ["Produit de deux monômes", ["simple", "exposants", "signe"]], ["Plusieurs facteurs, plusieurs lettres", ["deuxlettres", "trois", "eval-trois"]], ["Carré d'un monôme, erreur à corriger", ["carre", "erreur"]], ["Multiplier, puis réduire", ["prod-reduire"]]];
  C10L.monomes = ["Produits, signes, carrés ; coefficient, partie littérale, degré", "Trois facteurs, erreur ; monômes semblables, degré d'un produit", "Degré 6, produits à réduire"];
  add("litconv", 1, [old("litconv", 1, ["parenthese-carre", "carre-coef"]), old("litconv", 1, ["ecriture-courte"]), old("litconv", 2, ["equiv-developpe"]), () => pk([interp, interpStruct, interpProg])()]); /* 07.12 nuit : une entrée « interpréter », comme avant */
  add("litconv", 2, [old("litconv", 1, ["moins-carre"]), old("litconv", 2, ["equiv-reduire"]), old("litconv", 2, ["contre-exemple"]), interpSit, () => pk([interp, interpProg, interpLettre])()]);
  add("litconv", 3, [old("litconv", 1, ["moins-carre"]), old("litconv", 3, ["equiv-deuxsimples"]), old("litconv", 3, ["compte-equiv"]), () => pk([interpSit, interpLettre])()]);
  T10.litconv = [["Conventions d'écriture (×, carrés, signes)", ["parenthese-carre", "moins-carre", "ecriture-courte", "carre-coef"]], ["Expressions équivalentes, contre-exemple", ["equiv-developpe", "equiv-reduire", "contre-exemple", "equiv-deuxsimples", "compte-equiv"]], ["Interpréter une expression (mots, programme, situation)", ["interp", "interp-sit", "interp-prog", "interp-lettre", "interp-struct"]]];
  C10L.litconv = ["Conventions, équivalence, traduire", "−x², contre-exemple, situations", "Deux parenthèses, compter les équivalentes"];

  // ===================== 10e · 8. Théorème de Pythagore (10GM4.01–05 ; sans réciproque) =====================
  /* modèles : évaluation commune Q15 (isocèle de base 10 et côtés 13 : hauteur puis aire), Q16 LS (boîte 6 × 8 × 24 : grande
     diagonale en deux étapes), Q16 LC (poutre de 12 m soulevée par un câble de 20 m), MER 10e GM61 (où est l'hypoténuse ?). */
  const NOMS = [["A", "B", "C"], ["P", "Q", "R"], ["D", "E", "F"], ["R", "S", "T"], ["K", "L", "M"]];
  const hypNom = () => { const [a, b, c] = shf(pk(NOMS)), s = (u, v) => "[" + [u, v].sort().join("") + "]";
    if (R.rand() < 0.5) return QC("Le triangle " + M([a, b, c].sort().join("")) + " est rectangle en " + M(b) + ". Quel côté est son hypoténuse ?", [[M(s(a, c)), ""], [M(s(a, b)), M(s(a, b)) + " touche l'angle droit : c'est une cathète."], [M(s(b, c)), M(s(b, c)) + " touche l'angle droit : c'est une cathète."]],
      "L'hypoténuse est le côté opposé à l'angle droit (le seul qui ne passe pas par " + M(b) + ") : " + M(s(a, c)) + ".", "hyp-nom");
    const [u, v, w] = pk([[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]]), L = shf([[s(a, b), u], [s(b, c), v], [s(a, c), w]]);
    return QC("Un triangle rectangle a pour côtés " + L.map(([n, x]) => M(n.slice(1, 3) + " = " + x) + " cm").join(", ") + ". Quel côté est son hypoténuse ?", [[M(s(a, c)), ""], [M(s(a, b)), "L'hypoténuse est le plus LONG côté."], [M(s(b, c)), "L'hypoténuse est le plus LONG côté."]],
      "L'hypoténuse est le plus long côté : " + M(s(a, c)) + " (" + w + " cm).", "hyp-nom"); };
  const egalite = () => { const [a, b, c] = shf(pk(NOMS)), sq = (u, v) => [u, v].sort().join("") + "^2", AC = sq(a, c), AB = sq(a, b), BC = sq(b, c);
    return QC("Le triangle " + M([a, b, c].sort().join("")) + " est rectangle en " + M(b) + ". Quelle égalité est juste ?", [[M(AC + " = " + AB + " + " + BC), ""], [M(AB + " = " + AC + " + " + BC), "Le carré de l'HYPOTÉNUSE (côté opposé à " + M(b) + ") est la somme des deux autres carrés."], [M(BC + " = " + AB + " + " + AC), "Le carré de l'HYPOTÉNUSE (côté opposé à " + M(b) + ") est la somme des deux autres carrés."], [M(AC.slice(0, 2) + " = " + AB.slice(0, 2) + " + " + BC.slice(0, 2)), "Pythagore porte sur les CARRÉS des longueurs."]],
      "Hypoténuse " + M("[" + AC.slice(0, 2) + "]") + " (opposée à l'angle droit en " + M(b) + ") : " + M(AC + " = " + AB + " + " + BC) + ".", "egalite"); };
  const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
  const isoAire = () => { const [p, q, s] = pk(TRIP), hv = R.rand() < 0.5, h = hv ? p : q, m = hv ? q : p, b = 2 * m, A = b * h / 2; if (b > 40) return null;
    return Qv("Un triangle isocèle a une base de " + M(b) + " cm et deux côtés de " + M(s) + " cm. Calcule sa hauteur relative à la base, puis son aire (en cm²).", A,
      "La hauteur coupe la base en son milieu : demi-base " + M(m) + " cm ; " + M("h^2 = " + s + "^2 - " + m + "^2 = " + h * h) + ", " + M("h = " + h) + " cm ; aire " + M(b + " \\cdot " + h + " : 2 = " + A) + " cm².",
      { ctx: "isocele-aire", fig: GF.isoH(b, s, { lb: b + " cm", ls: s + " cm", lh: "h" }), guide: [GS("Demi-base (en cm) ?", m, M(b + " : 2 = " + m) + " cm."), GS("Hauteur " + M("h") + " (en cm) ?", h, M("h^2 = " + s + "^2 - " + m + "^2 = " + h * h) + ", " + M("h = " + h) + " cm."), GS("Aire (en cm²) ?", A, M(b + " \\cdot " + h + " : 2 = " + A) + " cm².")],
        traps: [TR(b * h, "Aire d'un triangle : base · hauteur : 2."), TR(h, "La hauteur n'est qu'une étape : on demande l'aire."), TR(r6(b * Math.sqrt(s * s - b * b) / 2), "Avec Pythagore, on utilise la DEMI-base.")] }); };
  const boiteDiag = () => { const [a, b, c, f, d] = pk([[6, 8, 24, 10, 26], [3, 4, 12, 5, 13], [9, 12, 20, 15, 25], [12, 16, 21, 20, 29], [2, 3, 6, 0, 7], [4, 4, 7, 0, 9], [2, 6, 9, 0, 11], [6, 6, 7, 0, 11]]), obj = pk(c > 12 ? ["Une boîte", "Une caisse"] : ["Une boîte", "Une caisse", "Un aquarium"]), u = obj === "Une boîte" ? "cm" : "dm";
    return Qv(obj + " a la forme d'un parallélépipède rectangle de " + M(a) + " " + u + " sur " + M(b) + " " + u + " sur " + M(c) + " " + u + ". Calcule la longueur de sa grande diagonale (en " + u + ").", d,
      "Diagonale de la base : " + M("e^2 = " + a + "^2 + " + b + "^2 = " + (a * a + b * b)) + (f ? ", " + M("e = " + f) : "") + " ; grande diagonale : " + M("d^2 = " + (f ? f + "^2" : a * a + b * b) + " + " + c + "^2 = " + d * d) + ", " + M("d = " + d) + " " + u + ".",
      { ctx: "boite-diag", fig: FIG.box(a + " " + u, b + " " + u, c + " " + u), guide: [GS("Diagonale de la base, au carré : " + M(a + "^2 + " + b + "^2") + " = ?", a * a + b * b, M(a * a + b * b) + "."), GS("Grande diagonale, au carré ?", d * d, M((a * a + b * b) + " + " + c + "^2 = " + d * d) + "."), GS("Grande diagonale (en " + u + ") ?", d, M(d) + " " + u + ".")],
        traps: [TR(f || NaN, "Ça, c'est la diagonale de la base : il faut encore une étape avec la hauteur."), TR(a + b + c, "On additionne les CARRÉS, puis racine carrée.")] }); };
  const poutre = () => { const [p, q, s] = pk(TRIP.slice(1, 6)), sw = R.rand() < 0.5, m = sw ? q : p, h = sw ? p : q, L = 2 * m, C = 2 * s;
    return Qv("Pour soulever une poutre de " + M(L) + " m de long, on fixe à ses deux extrémités un câble de " + M(C) + " m. Le câble passe dans un anneau, au-dessus du milieu de la poutre, que l'on soulève jusqu'à ce que le câble soit tendu. À quelle distance de la poutre se trouve alors l'anneau (en m) ?", h,
      "Croquis : deux triangles rectangles. Demi-poutre " + M(m) + " m, demi-câble " + M(s) + " m (l'hypoténuse) : " + M("d^2 = " + s + "^2 - " + m + "^2 = " + h * h) + ", " + M("d = " + h) + " m.",
      { ctx: "poutre", guide: [GS("Moitié de la poutre (en m) ?", m, M(m) + " m."), GS("Moitié du câble (en m) ?", s, M(s) + " m : c'est l'hypoténuse."), GS("Distance (en m) ?", h, M("\\sqrt{" + s * s + " - " + m * m + "} = " + h) + " m.")],
        traps: [TR(2 * h, "Prends les MOITIÉS : le triangle rectangle va du milieu de la poutre à une extrémité."), TR(r6(Math.sqrt(s * s + m * m)), "Le câble est l'hypoténuse : on soustrait les carrés.")] }); };
  add("pyth", 1, [hypNom, egalite, old("pyth", 1, ["hyp", "echelle-fenetre", "rando"]), old("pyth", 1, ["cath", "echelle", "mat", "cerfvolant"])]);
  add("pyth", 2, [old("pyth", 2, ["erreur"]), egalite, old("pyth", 2, ["hyp-exact", "cath-exact"]), old("pyth", 2, ["tyrolienne"]), old("pyth", 2, ["rampe-sol"]), old("pyth", 2, ["parc"]), old("pyth", 3, ["perimetre"])]);
  add("pyth", 3, [old("pyth", 3, ["hauteur-angle-droit", "jogging"]), old("pyth", 2, ["terrain"]), old("pyth", 3, ["rampe", "toboggan"]), old("pyth", 2, ["cath-exact"])]);
  T10.pyth = [["Identifier l'hypoténuse, écrire l'égalité", ["hyp-nom", "egalite", "erreur"]], ["Calculer l'hypoténuse", ["hyp", "hyp-exact", "echelle-fenetre", "rando", "tyrolienne", "rampe", "toboggan"]], ["Calculer une cathète", ["cath", "cath-exact", "cerfvolant", "mat", "echelle", "rampe-sol"]], ["Problèmes en plusieurs étapes", ["parc", "terrain", "perimetre", "hauteur-angle-droit", "jogging"]]];
  C10L.pyth = ["Hypoténuse, égalité, calculer un côté", "Erreur, valeur exacte, problèmes", "Hauteur, circuits, rampes"];
  add("pythfig", 1, [old("pythfig", 1, ["portail", "rect", "ecran"]), old("pythfig", 1, ["losange-carreau", "losange-vitrail", "losange-panneau"]), old("pythfig", 1, ["isocele"])]);
  add("pythfig", 2, [old("pythfig", 2, ["rect-exact"]), old("pythfig", 1, ["carre"]), old("pythfig", 2, ["trapeze-rect"]), isoAire, poutre, old("pythfig", 2, ["equi"]), old("pythfig", 2, ["pave", "cube"]), old("pythfig", 2, ["armoire"])]);
  add("pythfig", 3, [old("pythfig", 3, ["hexagone", "chalet"]), isoAire, boiteDiag, old("pythfig", 3, ["pave-exact", "louvre", "pyrhaut"]), old("pythfig", 2, ["trapeze-rect"])]);
  T10.pythfig = [["Diagonale d'un rectangle, d'un carré", ["portail", "rect", "ecran", "rect-exact", "carre"]], ["Losange, trapèze", ["losange-carreau", "losange-vitrail", "losange-panneau", "trapeze-rect"]], ["Triangle isocèle ou équilatéral (hauteur, aire)", ["isocele", "isocele-aire", "equi", "poutre", "hexagone", "chalet"]], ["Dans l'espace (pavé, cube, pyramide)", ["pave", "cube", "armoire", "boite-diag", "pave-exact", "louvre", "pyrhaut"]]];
  C10L.pythfig = ["Diagonales, losanges, isocèle", "Valeur exacte, trapèze, aire de l'isocèle, pavé", "Hexagone, toit, boîte, pyramide"];

  // ===================== 10e · 9. Équations (10FA2.01–05) =====================
  /* modèles : évaluation commune Q17 (5x − 3 = 2x + 9 ; 2(x − 1) = 7 − x ; père trois fois l'âge de sa fille, double dans
     12 ans ; LC : 7 − 3x = x − 5, trois entiers consécutifs) et MER 10e FA198–FA219 (« au tiers ajoutez 8… »). */
  const parenDroite = () => { let a, b, d, x, c; do { a = R.int(2, 5); b = R.int(1, 6); d = R.int(1, 4); x = pk([-4, -3, -2, 2, 3, 4, 5, 6, 7]); c = a * (x - b) + d * x; } while (c <= 0);
    return Qv("Résous : " + M(a + "(x - " + b + ") = " + c + " - " + (d === 1 ? "" : d) + "x"), x, M(a + "x - " + a * b + " = " + c + " - " + (d === 1 ? "" : d) + "x") + " ; " + M((a + d) + "x = " + (c + a * b)) + " ; " + M("x = " + x) + ".",
      { ctx: "paren-droite", guide: [tGX("Développe le membre de gauche :", a + "*x-" + a * b, M(a + "x - " + a * b) + "."), GS("Regroupe : " + M((a + d) + "x = \\ldots") + " ?", c + a * b, M((a + d) + "x = " + c + " + " + a * b + " = " + (c + a * b)) + "."), GS(M("x") + " = ?", x, M((c + a * b) + " : " + (a + d) + " = " + x) + ".")],
        traps: [TR(r6((c + b) / (a + d)), "Le facteur " + a + " multiplie aussi le " + b + " : " + M(a + "(x - " + b + ") = " + a + "x - " + a * b) + "."), TR(r6((c + a * b) / (a - d)), "Pour faire passer " + M("-" + (d === 1 ? "" : d) + "x") + " à gauche, on l'ajoute des deux côtés.")] }); };
  const tiersMoitie = () => { const [p, q, wp, wq] = pk([[3, 2, "tiers", "moitié"], [4, 3, "quart", "tiers"], [4, 2, "quart", "moitié"], [5, 4, "cinquième", "quart"], [6, 3, "sixième", "tiers"]]), a = R.int(2, 9), x = (a * p * q) / (p - q);
    if (x !== Math.round(x) || x > 400) return null;
    return Qv("Si l'on ajoute " + a + " au " + wp + " d'un nombre, on obtient " + (wq === "moitié" ? "la " : "le ") + wq + " de ce nombre. Quel est ce nombre ?", x,
      M("\\frac{x}{" + p + "} + " + a + " = \\frac{x}{" + q + "}") + " ; on multiplie par " + p * q + " : " + M(q + "x + " + a * p * q + " = " + p + "x") + ", donc " + M("x = " + x) + ". Contrôle : " + M(x / p + " + " + a + " = " + x / q) + ".",
      { ctx: "tiers-moitie", guide: [tGX("Équation (" + M("x") + " = le nombre) : écris le membre de gauche.", "x/" + p + "+" + a, M("\\frac{x}{" + p + "} + " + a) + " = " + M("\\frac{x}{" + q + "}") + "."), GS(M("x") + " = ?", x, M(x) + ".")],
        traps: [TR(a * p * q, "Après avoir multiplié par " + p * q + " : " + M(q + "x + " + a * p * q + " = " + p + "x") + ", donc " + M((p - q) + "x = " + a * p * q) + "."), TR(a * q, "Vérifie : le " + wp + " de ce nombre plus " + a + " doit donner " + (wq === "moitié" ? "la " : "le ") + wq + "."), TR(r6((a * p * q) / (p + q)), "Le nombre est inconnu des deux côtés : " + M("\\frac{x}{" + q + "} - \\frac{x}{" + p + "} = " + a) + ".")] }); };
  const agesDouble = () => { let k1, k2, n, a; for (let t = 0; t < 40; t++) { k1 = pk([3, 4, 5]); k2 = pk([2, 3].filter((v) => v < k1)); n = R.int(4, 20); a = (n * (k2 - 1)) / (k1 - k2); if (a === Math.round(a) && a >= 4 && k1 * a <= 60 && k1 * a - a >= 20) break; a = 0; } if (!a) return null;
    const W = { 2: "le double", 3: "le triple" }, wk = { 3: "trois fois", 4: "quatre fois", 5: "cinq fois" }, son = R.rand() < 0.5, ask = R.rand() < 0.5, v = ask ? a : k1 * a;
    return Qv("Un père a " + wk[k1] + " l'âge de " + (son ? "son fils" : "sa fille") + ". Dans " + n + " ans, il aura " + W[k2] + " de l'âge de " + (son ? "son fils" : "sa fille") + ". Quel âge a " + (ask ? (son ? "le fils" : "la fille") : "le père") + " aujourd'hui ?", v,
      "Âge de l'enfant : " + M("x") + " ; " + M(k1 + "x + " + n + " = " + k2 + "(x + " + n + ")") + ", " + M(k1 + "x + " + n + " = " + k2 + "x + " + k2 * n) + (k1 - k2 === 1 ? "" : ", " + M((k1 - k2) + "x = " + (k2 - 1) * n)) + ", " + M("x = " + a) + " : l'enfant a " + a + " ans, le père " + k1 * a + " ans.",
      { ctx: "ages-double", guide: [tGX("Âge du père dans " + n + " ans, en fonction de " + M("x") + " (âge actuel de l'enfant) :", k1 + "*x+" + n, M(k1 + "x + " + n) + "."), GS("Âge de l'enfant " + M("x") + " ?", a, M(k1 + "x + " + n + " = " + k2 + "(x + " + n + ")") + " donne " + M("x = " + a) + "."), GS("Réponse ?", v, M(v) + " ans.")],
        traps: [TR(ask ? k1 * a : a, ask ? "C'est l'âge du père : on demande celui de l'enfant." : "C'est l'âge de l'enfant : on demande celui du père."), TR(ask ? r6(n / (k1 - k2)) : r6((k1 * n) / (k1 - k2)), "Dans " + n + " ans, l'enfant AUSSI aura " + n + " ans de plus : " + M(k2 + "(x + " + n + ")") + ".")] }); };
  /* 07.12 (/contenu, vision par compétence : 10FA2.02 « ax + b = c avec les règles d'équivalence » n'avait que 2 formes) : la règle
     appliquée à chaque étape */
  const equivEtape = () => { const a = pk([2, 3, 4, 5, 6, 7, 8, -3, -4]), x = R.nz(-9, 9), b = R.nz(-25, 25), c = a * x + b; if (!c || Math.abs(x) === 1 || Math.abs(b) === Math.abs(c)) return null;
    return Qv("Pour résoudre " + M(a + "x " + (b < 0 ? "- " + -b : "+ " + b) + " = " + c) + ", Léa " + (b < 0 ? "ajoute " + M(-b) + " aux" : "soustrait " + M(b) + " des") + " deux membres, puis divise les deux membres par " + M(a) + ". Quelle est la solution ?", x,
      (b < 0 ? "On ajoute " + M(-b) : "On soustrait " + M(b)) + " : " + M(a + "x = " + (c - b)) + ". On divise par " + M(a) + " : " + M("x = " + x) + ". Vérification : " + M(a + " \\cdot " + (x < 0 ? "(" + x + ")" : x) + (b < 0 ? " - " + -b : " + " + b) + " = " + c) + ".",
      { ctx: "equiv-etape", guide: [GS("Après la première étape, " + M(a + "x = \\ ?"), c - b, M(a + "x = " + (c - b)) + "."), GS(M("x") + " ?", x, M((c - b) + " : " + (a < 0 ? "(" + a + ")" : a) + " = " + x) + ".")],
        traps: [TR(r6((c + b) / a), "Pour faire disparaître " + (b < 0 ? "−" + -b : "+" + b) + ", on fait l'opération CONTRAIRE."), TR(c - b - a, "On divise par " + a + ", on ne soustrait pas."), TR(-x, "Attention au signe en divisant par " + a + ".")] }); };
  add("eq1", 1, [equivEtape, old("eq1", 1, ["simple", "negatif"]), old("eq1", 1, ["deuxcotes"]), old("eq1", 1, ["fraction"]), parenDroite]);
  add("eq1", 2, [old("eq1", 2, ["decimaux", "erreur"]), old("eq1", 2, ["parentheses"]), old("eq1", 2, ["moins-paren"]), parenDroite, old("eq1", 2, ["carres-simples"]), old("eq1", 2, ["impossible", "indeterminee"])]);
  add("eq1", 3, [old("eq1", 2, ["erreur"]), old("eq1", 3, ["paren3", "decparen"]), old("eq1", 3, ["dec-deuxparen", "carres-deux"]), old("eq1", 3, ["parametre"]), old("eq1", 2, ["impossible", "indeterminee"])]);
  T10.eq1 = [["Résoudre ax + b = c", ["simple", "negatif", "equiv-etape"]], ["Inconnue dans les deux membres", ["deuxcotes", "fraction", "decimaux", "erreur"]], ["Avec des parenthèses", ["paren-droite", "parentheses", "moins-paren", "carres-simples", "paren3", "decparen", "dec-deuxparen", "carres-deux"]], ["Aucune solution, tous les nombres, paramètre", ["impossible", "indeterminee", "parametre"]]];
  C10L.eq1 = ["ax + b = c, deux membres, une parenthèse", "Décimaux, parenthèses, cas particuliers", "Trois parenthèses, x² qui s'annulent, paramètre"];
  add("eqfrac", 1, [old("eqfrac", 1, ["diviser", "coefficient"]), old("eqfrac", 1, ["numerateur", "xsura"]), old("eqfrac", 2, ["deuxfractions"]), tiersMoitie]);
  add("eqfrac", 2, [old("eqfrac", 1, ["numerateur"]), old("eqfrac", 2, ["croix"]), old("eqfrac", 2, ["xdeuxcotes"]), old("eqfrac", 2, ["deuxfractions"]), old("eqfrac", 2, ["troupeau"]), tiersMoitie]);
  add("eqfrac", 3, [old("eqfrac", 1, ["coefficient"]), old("eqfrac", 3, ["deuxnumerateurs", "sommefractions"]), old("eqfrac", 3, ["erreur"]), old("eqfrac", 2, ["troupeau"])]);
  T10.eqfrac = [["Une fraction (diviser, multiplier)", ["diviser", "coefficient", "numerateur", "xsura"]], ["Deux fractions (dénominateur commun, produit en croix)", ["croix", "xdeuxcotes", "deuxfractions", "deuxnumerateurs", "sommefractions", "erreur"]], ["Problèmes avec des fractions", ["troupeau", "tiers-moitie"]]];
  C10L.eqfrac = ["Une fraction, deux fractions, « au tiers… »", "Produit en croix, moutons, « au quart… »", "Deux numérateurs, erreur à corriger"];
  /* 01.12 (décision de l'enseignant) : pas d'équation avec x² au niveau 1 (v27-ver-seul retiré du N1) ; « tous les nombres
     sont solutions » (verif-tous) vient au N1, technique à part (MER FA191–192). */
  add("eqverif", 1, [B("eqverif", 1, /Lequel de ces nombres/, "lequel"), Bp("eqverif", 2, (q) => /Lequel de ces nombres/.test(q.q), "lequel-rel"), old("eqverif", 2, ["verif-trouve"]), old("eqverif", 2, ["verif-tous"])]);
  add("eqverif", 2, [Bp("eqverif", 2, (q) => /Lequel de ces nombres/.test(q.q), "lequel-rel"), old("eqverif", 2, ["verif-tous", "verif-combien"]), old("eqverif", 2, ["verif-trouve"]), old("eqverif", 3, ["v27-ver-seul"])]);
  add("eqverif", 3, [Bp("eqverif", 2, (q) => /Lequel de ces nombres/.test(q.q), "lequel-rel"), old("eqverif", 2, ["verif-combien"]), old("eqverif", 3, ["v27-ver-p"]), Bp("eqverif", 3, (q) => /Combien de ces nombres/.test(q.q), "combien-x2"), old("eqverif", 3, ["v27-ver-seul"])]);
  T10.eqverif = [["Tester des nombres (lequel est solution ?)", ["lequel", "lequel-rel"]], ["Trouver un coefficient", ["verif-trouve", "v27-ver-p"]], ["Compter les solutions (tous les nombres, aucun)", ["verif-tous", "verif-combien"]], ["Tester dans une équation avec x² (sans la résoudre)", ["v27-ver-seul", "combien-x2"]]];
  C10L.eqverif = ["Tester des nombres, trouver c, tous solutions", "Combien de solutions, relatifs", "Coefficient, équations avec x²"];
  add("probeq", 1, [old("probeq", 1, ["ages", "consecutifs"]), old("probeq", 1, ["calculatrices"]), old("probeq", 1, ["notes"]), old("probeq", 2, ["angles-rect"])]);
  add("probeq", 2, [agesDouble, old("probeq", 2, ["ferme", "entrees", "tirelire"]), old("probeq", 2, ["angles", "trapeze"]), old("probeq", 2, ["reduction", "fractions"])]);
  add("probeq", 3, [old("probeq", 3, ["ages-capitaine"]), old("probeq", 2, ["suite"]), old("probeq", 3, ["billets"]), old("probeq", 3, ["tarifs", "partage"]), old("probeq", 3, ["restaurant", "salaire", "poursuite"])]);
  T10.probeq = [["Nombres et âges", ["ages", "consecutifs", "calculatrices", "ages-double", "ages-capitaine", "suite"]], ["Deux sortes d'objets (têtes et pattes, entrées, pièces, billets)", ["ferme", "entrees", "tirelire", "billets"]], ["Géométrie (angles, aires)", ["angles-rect", "angles", "trapeze"]], ["Prix, moyennes, pourcentages, fractions", ["notes", "fractions", "reduction", "tarifs", "partage", "restaurant", "salaire", "poursuite"]]];
  C10L.probeq = ["Âges, entiers consécutifs, moyenne, angles", "Âges futurs, têtes et pattes, angles, réduction", "Âge du capitaine, billets, tarifs, partages"];

  /* ===================== 01.12 e : 10e chapitres 10 à 14 (Proportionnalité, Fonctions, Figures planes, Transformations,
     Diagrammes) « prêts pour le test » =====================
     Modèles : MER 10e (Livre 10E 2025, Fonctions et diagrammes FA51–FA101 : échelles FA51–FA56, pourcentages FA59–FA71,
     pentes FA72–FA77 et FA89, proportionnalité FA79–FA87, diagrammes FA90–FA101 ; Figures géométriques planes ES11–ES45 ;
     Transformations ES77–ES108) ; tools/niveau_910.md (E10-10-1). Pas d'aires × k² ni de volumes × k³ (11e), pas de pente
     calculée par deux points (décision du 30.11). */
  const C2 = (v) => (Number.isInteger(r6(v)) ? D(v) : D(v).replace(/\{,\}(\d)$/, "{,}$10"));
  const pct = (v) => M(D(v) + "\\,\\%");
  const sc10 = (n) => "1\\,:\\," + D(n);
  // ---- prop (10FA3.05) ----
  const PROP_OUI = [["Le prix payé pour des pommes à 3,20 CHF le kilo et la masse de pommes achetée.", "prix au kilo constant"], ["La distance parcourue par un train qui roule à 80 km/h et la durée du trajet.", "vitesse constante"], ["Le périmètre d'un carré et la longueur de son côté.", "P = 4c"], ["La quantité de farine et le nombre de crêpes, pour une même recette.", "même recette"], ["Le nombre de litres d'essence et le prix payé, à 1,85 CHF le litre.", "prix au litre constant"]];
  const PROP_NON = [["L'aire d'un carré et la longueur de son côté.", "Si le côté double, l'aire est multipliée par 4 (et non par 2)."], ["Le prix d'une course de taxi (6 CHF de prise en charge, puis 2,50 CHF par km) et la distance parcourue.", "La prise en charge fixe empêche la proportionnalité : 0 km ne coûte pas 0 CHF."], ["La taille d'un enfant et son âge.", "La taille ne double pas quand l'âge double."], ["La durée d'un morceau de musique et le nombre de musiciens qui le jouent.", "Le morceau dure le même temps, quel que soit le nombre de musiciens."], ["Le prix d'un abonnement à 30 CHF par mois (appels illimités) et la durée des appels.", "Le prix ne dépend pas de la durée des appels."], ["La température de l'eau et l'heure de la journée.", "Aucun coefficient constant ne relie ces deux grandeurs."]];
  const propReco = () => { const o = pk(PROP_OUI), ns = shf(PROP_NON.slice()).slice(0, 3);
    return QC("Laquelle de ces situations est une situation de proportionnalité ?", [[o[0], ""]].concat(ns.map((x) => [x[0], x[1]])), "Une situation de proportionnalité : quand une grandeur est multipliée par un nombre, l'autre est multipliée par le même nombre (" + o[1] + ").", "reco"); };
  const propPiege = () => { const [txt, a, d, u, b, w] = pk([["musiciens jouent un morceau", 8, 90, "min", 16, "Le morceau dure le même temps, quel que soit le nombre de musiciens."], ["œufs cuisent durs dans une grande casserole d'eau bouillante", 3, 10, "min", 6, "Les œufs cuisent en même temps : la durée ne dépend pas de leur nombre."], ["linges sèchent au soleil sur une longue corde", 5, 120, "min", 10, "Les linges sèchent en même temps : il faut toujours la même durée."], ["coureurs font un tour de piste ensemble au même rythme", 4, 2, "min", 8, "Ils courent ensemble : le tour dure le même temps."]]);
    return Object.assign(Qv(M(a) + " " + txt + " en " + M(d) + " " + u + ". Combien de " + (u === "min" ? "minutes" : u) + " faut-il pour " + M(b) + " ?", d, "Ce n'est pas une situation de proportionnalité : " + w + " Il faut " + M(d) + " " + u + ".",
      { ctx: "piege", guide: [GS("Durée (en " + u + ") ?", d, w + " " + M(d) + " " + u + ".")], traps: [TR((d * b) / a, "Ce n'est pas proportionnel : " + w), TR((d * a) / b, "Pas proportionnel non plus à l'inverse : " + w)] }), { shownOk: true }); }; /* la réponse est une donnée : c'est le piège */
  const FRUITS = [["mangues", "kiwis", "caramboles"], ["pommes", "poires", "noix"], ["billes", "calots", "images"]];
  const echange = (lv) => () => { const [A, Bn, Cn] = pk(FRUITS); let a, b, c, d, n, k1, k2;
    for (let t = 0; t < 50; t++) { a = R.int(2, 5); b = R.int(2, 7); c = R.int(2, 5); d = R.int(3, 9); n = a * R.int(2, 8); k1 = (n / a) * b; if (a !== b && c !== d && k1 % c === 0 && k1 !== n) break; }
    k2 = (k1 / c) * d; if (k1 % c) return null;
    const intro = "Au marché, on peut échanger " + M(a) + " " + A + " contre " + M(b) + " " + Bn + (lv > 1 ? ", et " + M(c) + " " + Bn + " contre " + M(d) + " " + Cn : "") + ". ";
    if (lv === 1) return Qv(intro + "Combien de " + Bn + " obtient-on pour " + M(n) + " " + A + " ?", k1, M(n + " : " + a + " = " + n / a) + " fois " + a + " " + A + ", donc " + M((n / a) + " \\cdot " + b + " = " + k1) + " " + Bn + ".",
      { ctx: "echange", guide: [GS("Combien de fois " + a + " " + A + " dans " + n + " ?", n / a, M(n + " : " + a + " = " + n / a) + "."), GS(Bn[0].toUpperCase() + Bn.slice(1) + " ?", k1, M((n / a) + " \\cdot " + b + " = " + k1) + ".")], traps: [TR((n / b) * a, "On reçoit " + b + " " + Bn + " pour " + a + " " + A + " (pas l'inverse)."), TR(n * b, "On donne " + a + " " + A + " (pas 1) pour " + b + " " + Bn + ".")] });
    return Qv(intro + "Combien de " + Cn + " obtient-on pour " + M(n) + " " + A + " ?", k2, M(n) + " " + A + " → " + M(k1) + " " + Bn + " → " + M((k1 / c) + " \\cdot " + d + " = " + k2) + " " + Cn + ".",
      { ctx: "echange2", guide: [GS("D'abord, combien de " + Bn + " ?", k1, M((n / a) + " \\cdot " + b + " = " + k1) + " " + Bn + "."), GS("Puis combien de " + Cn + " ?", k2, M((k1 / c) + " \\cdot " + d + " = " + k2) + " " + Cn + ".")], traps: [TR(k1, "Ça, ce sont les " + Bn + " : échange-les encore contre des " + Cn + "."), TR((n / c) * d, "Il faut passer par les " + Bn + " : " + a + " " + A + " ne valent pas " + c + " " + Bn + ".")] }); };
  const partage = () => { const [ctx0, who3, obj] = pk([["Trois associés ont misé", ["Ana", "Bruno", "Chloé"], "un bénéfice"], ["Trois amis ont payé ensemble un billet de loterie ; ils avaient donné", ["Léo", "Mia", "Noé"], "un gain"], ["Trois cousins ont acheté ensemble un vieux bateau ; ils avaient payé", ["Inès", "Luca", "Zoé"], "le prix de revente du bateau"]]);
    const m = pk([[2, 3, 5], [3, 4, 5], [1, 3, 4], [2, 5, 3], [4, 5, 6], [3, 5, 7]]), unit = pk([50, 100, 200, 500]), S = m.reduce((s, v) => s + v, 0), P = S * pk([30, 40, 60, 120, 150]), i = R.int(0, 2), v = (P * m[i]) / S;
    const mises = m.map((x) => x * unit), uu = "CHF";
    return Qv(ctx0 + " " + mises.map((x, j) => M(D(x)) + " CHF (" + who3[j] + ")").join(", ") + ". On partage " + obj + " de " + M(D(P)) + " CHF proportionnellement aux mises. Combien reçoit " + who3[i] + " (en CHF) ?", v,
      "Total : " + M(mises.map(D).join(" + ") + " = " + D(S * unit)) + " ; " + who3[i] + " reçoit " + M("\\frac{" + D(mises[i]) + "}{" + D(S * unit) + "} \\cdot " + D(P) + " = " + D(v)) + " CHF.",
      { ctx: "partage", guide: [GS("Total des mises (en CHF) ?", S * unit, M(D(S * unit)) + "."), GS("Part de " + who3[i] + " (en CHF) ?", v, M("\\frac{" + D(mises[i]) + "}{" + D(S * unit) + "} \\cdot " + D(P) + " = " + D(v)) + " CHF.")],
        traps: [TR(P / 3, "Le partage n'est pas égal : il est proportionnel aux mises."), TR((P * m[(i + 1) % 3]) / S, "Ça, c'est la part de " + who3[(i + 1) % 3] + ".")] }); };
  const deuxGrandeurs = () => { const [w, vb, obj, t, one] = pk([["machines", "fabriquent", "pièces", "h", "une seule machine"], ["ouvriers", "posent", "m² de carrelage", "h", "un seul ouvrier"], ["imprimantes", "impriment", "affiches", "min", "une seule imprimante"]]); let a, b, c, d, e, v, per;
    for (let k = 0; k < 60; k++) { a = R.int(2, 6); c = R.int(2, 6); per = R.int(2, 12); b = per * a * c; d = R.int(2, 9); e = R.int(2, 9); v = per * d * e; if (d !== a && e !== c && v !== b) break; }
    return Qv(M(a) + " " + w + " " + vb + " " + M(b) + " " + obj + " en " + M(c) + " " + t + ". Au même rythme, combien " + (/^[aeiouéè]/.test(obj) ? "d'" : "de ") + obj + " " + vb + " " + M(d) + " " + w + " en " + M(e) + " " + t + " ?", v,
      "Pour " + one + " en 1 " + t + " : " + M(b + " : " + a + " : " + c + " = " + per) + " ; donc " + M(per + " \\cdot " + d + " \\cdot " + e + " = " + v) + " " + obj + ".",
      { ctx: "deux-grandeurs", guide: [GS("En " + c + " " + t + ", combien pour " + one + " ?", b / a, M(b + " : " + a + " = " + b / a) + "."), GS("En 1 " + t + ", combien pour " + one + " ?", per, M((b / a) + " : " + c + " = " + per) + "."), GS("Avec " + d + " " + w + " pendant " + e + " " + t + " ?", v, M(per + " \\cdot " + d + " \\cdot " + e + " = " + v) + ".")],
        traps: [TR((b / a) * d, "Il faut aussi tenir compte de la durée (" + e + " " + t + " au lieu de " + c + ")."), TR((b / c) * e, "Il faut aussi tenir compte du nombre de " + w + ".")] }); };
  add("prop", 1, [B("prop", 1, /cahiers/, "cahiers"), B("prop", 1, /pommes/, "pommes"), B("prop", 1, /consomme/, "conso"), propReco, echange(1)]);
  add("prop", 2, [B("prop", 2, /recette/, "recette"), B("prop", 2, /machine/, "machine"), B("prop", 2, /robinet/, "robinet"), propReco, echange(2)]);
  add("prop", 3, [B("prop", 3, /euro/, "change"), B("prop", 3, /imprimante/, "imprimante"), B("prop", 3, /tissu/, "tissu"), propPiege, partage, deuxGrandeurs]);
  T10.prop = [["Règle de trois (quatrième proportionnelle)", ["cahiers", "pommes", "conso", "recette", "machine", "robinet", "change", "imprimante", "tissu"]], ["Reconnaître une situation de proportionnalité (pièges)", ["reco", "piege"]], ["Échanges, partages, deux grandeurs à la fois", ["echange", "echange2", "partage", "deux-grandeurs"]]];
  C10L.prop = ["Règle de trois, reconnaître, échanger", "Recettes, débits, double échange", "Change, partage proportionnel, pièges"];
  // ---- echelle (10FA3.01) ----
  const agrandi = () => { const [obj, part, k, a, u] = pk([["un insecte", "une antenne", 8, pk([9, 12, 15]), "mm"], ["une fourmi", "une patte", 10, pk([4, 6, 7]), "mm"], ["une pièce de monnaie", "le diamètre de la pièce", 3, pk([18, 21, 23, 27]), "mm"], ["une puce électronique", "un côté de la puce", 20, pk([3, 4, 6]), "mm"]]), v = k * a;
    return Qv("Un élève dessine " + obj + " à l'échelle " + M(k + "\\,:\\,1") + ". En réalité, " + part + " mesure " + M(a) + " " + u + ". Quelle longueur aura-t-" + (part.startsWith("le ") ? "il" : "elle") + " sur le dessin (en " + u + ") ?", v,
      "L'échelle " + M(k + "\\,:\\,1") + " agrandit : le dessin est " + k + " fois plus grand. " + M(a + " \\cdot " + k + " = " + v) + " " + u + ".",
      { ctx: "agrandi", guide: [GS("Par combien multiplie-t-on les longueurs réelles ?", k, "Échelle " + M(k + "\\,:\\,1") + " : " + k + " mm sur le dessin pour 1 mm en réalité."), GS("Longueur sur le dessin (en " + u + ") ?", v, M(a + " \\cdot " + k + " = " + v) + " " + u + ".")],
        traps: [TR(r6(a / k), "L'échelle " + M(k + "\\,:\\,1") + " est un agrandissement : le dessin est plus GRAND que l'objet."), TR(a + k, "On multiplie par " + k + ", on n'ajoute pas.")] }); };
  const maquette = () => { const [obj, k, Lr, prt] = pk([["une voiture", 25, 410, "longueur"], ["une voiture", 43, 430, "longueur"], ["un camion", 50, 1200, "longueur"], ["un avion", 100, 3800, "envergure"], ["une locomotive", 87, 2088, "longueur"], ["un voilier", 40, 1000, "longueur"]]), lm = r6(Lr / k);
    if (R.rand() < 0.5) return Qv("La maquette d'" + obj + " est à l'échelle " + M(sc10(k)) + ". Sur la maquette, la " + prt + " est de " + M(D(lm)) + " cm. Quelle est la " + prt + " réelle (en m) ?", r6(Lr / 100),
      M("1\\,:\\," + k) + " : 1 cm sur la maquette représente " + k + " cm en réalité. " + M(D(lm) + " \\cdot " + k + " = " + D(Lr)) + " cm, soit " + M(D(Lr / 100)) + " m.",
      { ctx: "maquette-reel", guide: [GS(prt[0].toUpperCase() + prt.slice(1) + " réelle en cm ?", Lr, M(D(lm) + " \\cdot " + k + " = " + D(Lr)) + " cm."), GS("En m ?", r6(Lr / 100), M(D(Lr / 100)) + " m.")], traps: [TR(Lr, "La réponse est demandée en mètres."), TR(r6(lm / k / 100), "La réalité est PLUS grande que la maquette : on multiplie par " + k + ".")] });
    return Qv("On fabrique la maquette d'" + obj + " à l'échelle " + M(sc10(k)) + ". La " + prt + " réelle est de " + M(D(Lr / 100)) + " m. Quelle sera la " + prt + " de la maquette (en cm) ?", lm,
      M(D(Lr / 100)) + " m = " + M(D(Lr)) + " cm ; " + M(D(Lr) + " : " + k + " = " + D(lm)) + " cm.",
      { ctx: "reel-maquette", guide: [GS(prt[0].toUpperCase() + prt.slice(1) + " réelle en cm ?", Lr, M(D(Lr)) + " cm."), GS(prt[0].toUpperCase() + prt.slice(1) + " de la maquette (en cm) ?", lm, M(D(Lr) + " : " + k + " = " + D(lm)) + " cm.")], traps: [TR(r6(Lr / 100 / k), "Convertis d'abord les mètres en centimètres."), TR(Lr * k, "La maquette est PLUS petite : on divise par " + k + ".")] }); };
  const echelleAgr = () => { const [obj, a, u, d, il] = pk([["Une coccinelle", 8, "mm", 4, "elle"], ["Une abeille", 12, "mm", 6, "elle"], ["Un grain de sable", 0.5, "mm", 2, "il"], ["Une puce", 2, "mm", 5, "elle"], ["Un microbe", 0.02, "mm", 4, "il"]]), k = r6((d * 10) / a);
    return Qv(obj + " mesure " + M(D(a)) + " " + u + " en réalité ; sur une photo agrandie, " + il + " mesure " + M(d) + " cm. L'échelle de la photo est " + M("k\\,:\\,1") + ". Que vaut " + M("k") + " ?", k,
      M(d) + " cm = " + M(d * 10) + " mm ; " + M(d * 10 + " : " + D(a) + " = " + D(k)) + " : échelle " + M(D(k) + "\\,:\\,1") + ".",
      { ctx: "echelle-agrandi", guide: [GS("Longueur sur la photo, en mm ?", d * 10, M(d + " \\text{ cm} = " + d * 10 + " \\text{ mm}") + "."), GS(M("k") + " = ?", k, M(d * 10 + " : " + D(a) + " = " + D(k)) + ".")], traps: [TR(r6(d / a), "Mets d'abord les deux longueurs dans la même unité (mm)."), TR(r6(a / (d * 10)), "Photo agrandie : " + M("k") + " est plus grand que 1 (photo divisée par réalité).")] }); };
  add("echelle", 1, [B("echelle", 1, /plan à l'échelle/, "plan-mur"), B("echelle", 1, /distants de/, "reel-carte"), B("echelle", 1, /représentent/, "trouver-n1"), agrandi]);
  add("echelle", 2, [old("echelle", 2, ["carte-reel"]), old("echelle", 2, ["trouver-n"]), old("echelle", 2, ["erreur"]), maquette, B("echelle", 1, /distants de/, "reel-carte")]);
  add("echelle", 3, [old("echelle", 3, ["deux-cartes"]), old("echelle", 3, ["plan"]), old("echelle", 3, ["maquette-n"]), echelleAgr]);
  T10.echelle = [["Du plan (de la carte, de la maquette) à la réalité", ["plan-mur", "carte-reel", "maquette-reel", "plan"]], ["De la réalité au plan, au dessin", ["reel-carte", "agrandi", "reel-maquette"]], ["Trouver l'échelle", ["trouver-n1", "trouver-n", "maquette-n", "echelle-agrandi"]], ["Changer d'échelle, trouver l'erreur", ["deux-cartes", "erreur"]]];
  C10L.echelle = ["Plan → réalité, réalité → carte, dessin agrandi", "Cartes, maquettes, trouver l'échelle, erreur", "Deux cartes, plan d'appartement, échelle k : 1"];
  // ---- pctvar (10FA3.02, 10FA3.03) ----
  const affaire = () => { let r; do r = shf([10, 15, 20, 25, 30, 40]).slice(0, 3); while (new Set(r).size < 3);
    const W = shf(["Léo", "Camille", "Mirko", "Julia", "Sam"]).slice(0, 3), best = Math.max(...r), P = [90, 120, 80, 60, 150, 200];
    const say = (p, j) => { const v = pk(P.filter((x) => (x * p) % 100 === 0)); if (j === 0) return W[j] + " : un article à " + M(v) + " CHF payé " + M(D((v * (100 - p)) / 100)) + " CHF.";
      if (j === 1 && [25, 20, 40, 10].includes(p)) { const f = { 25: "les trois quarts", 20: "les quatre cinquièmes", 40: "les trois cinquièmes", 10: "les neuf dixièmes" }[p]; return W[j] + " : un article payé " + f + " de son prix."; }
      return W[j] + " : un rabais de " + pct(p) + " sur tous les articles."; };
    const lines = r.map((p, j) => say(p, j)), k = r.indexOf(best);
    return QC("Soldes. " + lines.join(" ") + " Qui a obtenu le plus grand rabais (en pour cent) ?", [[W[k], ""]].concat(r.map((p, j) => [W[j], W[j] + " : rabais de " + p + " %, moins que " + best + " %."]).filter((_, j) => j !== k)),
      "On compare les rabais en % : " + r.map((p, j) => W[j] + " " + p + " %").join(", ") + ". " + W[k] + " a le plus grand rabais.", "affaire"); };
  const retourPct = () => { const [p, q, dir] = pk([[20, 25, "b"], [50, 100, "b"], [60, 150, "b"], [75, 300, "b"], [80, 400, "b"], [25, 20, "h"], [100, 50, "h"], [150, 60, "h"], [300, 75, "h"], [400, 80, "h"]]), b = dir === "b";
    const v1 = b ? 100 - p : 100 + p;
    return Qv("Un prix " + (b ? "baisse" : "augmente") + " de " + pct(p) + ". De combien de pour cent doit-il ensuite " + (b ? "augmenter" : "baisser") + " pour revenir au prix de départ ?", q,
      "Avec un prix de 100 CHF : après " + (b ? "la baisse" : "la hausse") + ", " + M(v1) + " CHF. Pour revenir à 100, il faut " + (b ? "ajouter" : "enlever") + " " + M(Math.abs(100 - v1)) + " CHF, soit " + M("\\frac{" + Math.abs(100 - v1) + "}{" + v1 + "} = " + D(q / 100)) + ", c'est-à-dire " + pct(q) + " du nouveau prix.",
      { ctx: "retour", guide: [GS("Prix après " + (b ? "la baisse" : "la hausse") + " (départ : 100 CHF) ?", v1, M(v1) + " CHF."), GS("Pourcentage pour revenir à 100 CHF ?", q, M("\\frac{" + Math.abs(100 - v1) + "}{" + v1 + "} \\cdot 100 = " + q) + " %.")],
        traps: [TR(p, "Le pourcentage se calcule sur le NOUVEAU prix (" + v1 + " CHF), pas sur 100 CHF.")] }); };
  const depart2 = () => { const [w, unit] = pk([["Le nombre d'élèves d'une école", "élèves"], ["Le nombre de membres d'un club", "membres"], ["Le nombre d'habitants d'un village", "habitants"]]); let a, b, S, N;
    for (let t = 0; t < 60; t++) { a = pk([10, 12, 20, 25, 40, 50]); b = pk([10, 20, 25, 30, 40]); S = 100 * R.int(3, 12); N = r6((S * (100 + a) * (100 - b)) / 10000); if (Number.isInteger(N) && a !== b) break; }
    const mid = r6((S * (100 + a)) / 100);
    return Qv(w + " a d'abord augmenté de " + pct(a) + ", puis diminué de " + pct(b) + ". Il est maintenant de " + M(D(N)) + ". Combien y avait-il de " + unit + " au départ ?", S,
      "Avant la baisse : " + M(D(N) + " : " + D((100 - b) / 100) + " = " + D(mid)) + " ; au départ : " + M(D(mid) + " : " + D((100 + a) / 100) + " = " + D(S)) + " " + unit + ".",
      { ctx: "depart2", guide: [GS("Nombre avant la baisse de " + b + " % ?", mid, M(D(N) + " : " + D((100 - b) / 100) + " = " + D(mid)) + "."), GS("Nombre de départ ?", S, M(D(mid) + " : " + D((100 + a) / 100) + " = " + D(S)) + ".")],
        traps: [TR(r6(N / (1 + (a - b) / 100)), "On ne peut pas additionner les pourcentages : on remonte les deux variations l'une après l'autre."), TR(r6((N * (100 + b) * (100 - a)) / 10000), "Pour retrouver le départ, on DIVISE par les coefficients (on ne fait pas la variation inverse).")] }); };
  add("pctvar", 1, [old("pctvar", 1, ["hausse"]), old("pctvar", 1, ["baisse"]), old("pctvar", 1, ["coefficient"]), old("pctvar", 2, ["taux"]), old("pctvar", 2, ["avant-hausse"])]);
  add("pctvar", 2, [old("pctvar", 2, ["quotidien"]), old("pctvar", 2, ["taux"]), old("pctvar", 2, ["avant-hausse"]), old("pctvar", 2, ["erreur"]), affaire, retourPct]);
  add("pctvar", 3, [old("pctvar", 3, ["avant-baisse"]), old("pctvar", 3, ["successives"]), old("pctvar", 3, ["tva-tva"]), old("pctvar", 3, ["tva-ht"]), depart2]);
  T10.pctvar = [["Appliquer une hausse ou une baisse (coefficient multiplicateur)", ["hausse", "baisse", "coefficient", "quotidien", "tva-tva"]], ["Calculer un pourcentage de variation, comparer", ["taux", "affaire"]], ["Retrouver la valeur de départ", ["avant-hausse", "avant-baisse", "tva-ht", "depart2"]], ["Variations successives, pièges", ["erreur", "successives", "retour"]]];
  C10L.pctvar = ["Hausse, baisse, coefficient, taux, prix avant", "Taux, meilleure affaire, revenir au prix de départ", "Prix avant baisse, TVA, variations successives"];
  // ---- pente (10FA3.04) ----
  const comparer = () => { let A, Bv; do { A = [pk([6, 8, 9, 12, 15]), pk([200, 300, 400, 500])]; Bv = [pk([7, 10, 14, 16, 18]), pk([200, 250, 400, 500])]; } while ((A[0] * 100) % A[1] || (Bv[0] * 100) % Bv[1] || A[0] / A[1] === Bv[0] / Bv[1]);
    const W = pk([["route", "La route"], ["piste de ski", "Le tronçon"], ["chemin", "Le chemin"]]), sc = W[0] === "piste de ski" ? 10 : 1, pa = (A[0] * 100) / A[1], pb = (Bv[0] * 100) / Bv[1], v = Math.max(pa, pb);
    const a0 = A[0] * sc, a1 = A[1] * sc, b0 = Bv[0] * sc, b1 = Bv[1] * sc;
    return Qv((W[0] === "piste de ski" ? "Le tronçon A d'une piste de ski" : W[1] + " A") + " monte de " + M(a0) + " m pour " + M(D(a1)) + " m à l'horizontale ; " + W[1].toLowerCase() + " B monte de " + M(b0) + " m pour " + M(D(b1)) + " m à l'horizontale. Quelle est la pente (en %) " + (W[0] === "route" ? "de la plus raide" : "du plus raide") + " des deux ?", v,
      "A : " + M("\\frac{" + a0 + "}{" + D(a1) + "} = " + D(pa / 100)) + " = " + pct(pa) + " ; B : " + M("\\frac{" + b0 + "}{" + D(b1) + "} = " + D(pb / 100)) + " = " + pct(pb) + ". Le plus raide : " + pct(v) + ".",
      { ctx: "comparer", guide: [GS("Pente de A (en %) ?", pa, M(a0 + " : " + D(a1) + " \\cdot 100 = " + D(pa)) + " %."), GS("Pente de B (en %) ?", pb, M(b0 + " : " + D(b1) + " \\cdot 100 = " + D(pb)) + " %."), GS("Pente du plus raide ?", v, pct(v) + ".")],
        traps: [TR(Math.min(pa, pb), "C'est le MOINS raide des deux."), TR(Bv[0] > A[0] ? pa : pb, "Le plus grand dénivelé n'est pas forcément la plus forte pente : compare les rapports.")] }); };
  const erreurKm = () => { const p = pk([6, 8, 10, 12, 15]), w = RICHU.who(), v = p * 10;
    return Qv(w.n + " lit un panneau « " + p + " % » au bord d'une route et dit : « sur 1 km à l'horizontale, la route monte de " + p + " m ». De combien de mètres la route monte-t-elle vraiment sur 1 km à l'horizontale ?", v,
      M(p + "\\,\\%") + " veut dire " + p + " m pour 100 m à l'horizontale (pas pour 1000 m). Sur 1 km = 1000 m : " + M(D(p / 100) + " \\cdot 1000 = " + v) + " m.",
      { ctx: "erreur-km", guide: [GS("Montée pour 100 m à l'horizontale ?", p, M(p) + " m."), GS("Montée pour 1000 m ?", v, M(p + " \\cdot 10 = " + v) + " m.")], traps: [TR(p, "C'est l'erreur de " + w.n + " : " + p + " % = " + p + " m pour 100 m, pas pour 1 km.")] }); };
  const altitude = () => { const [dep, arr, up] = pk([["un village au bord du lac", ["jusqu'à un hameau sur les hauts", "le hameau"], true], ["la gare de la vallée", ["jusqu'à un village de montagne", "le village"], true], ["un col", ["jusqu'au village de la vallée", "le village"], false], ["le bord du lac", ["jusqu'au départ des pistes de ski", "le départ des pistes"], true], ["un alpage", ["jusqu'au fond de la vallée", "le fond de la vallée"], false]]); let p, dk, h;
    for (let t = 0; t < 40; t++) { p = pk([3, 3.5, 4, 5, 6, 7.5, 8]); dk = pk([2.4, 4, 6, 8, 12, 14, 18]); h = r6(p * dk * 10); if (Number.isInteger(h)) break; }
    const a0 = up ? pk([375, 406, 420, 491, 512]) : pk([1980, 2040, 1765, 1850]), v = up ? a0 + h : a0 - h;
    return Qv("Une route " + (up ? "monte" : "descend") + " depuis " + dep + " (altitude " + M(D(a0)) + " m) " + arr[0] + ", avec une pente moyenne de " + pct(p) + ". La distance horizontale est de " + M(D(dk)) + " km. À quelle altitude se trouve " + arr[1] + " (en m) ?", v,
      M(D(dk)) + " km = " + M(D(dk * 1000)) + " m ; dénivelé " + M(D(p / 100) + " \\cdot " + D(dk * 1000) + " = " + D(h)) + " m ; altitude " + M(D(a0) + (up ? " + " : " - ") + D(h) + " = " + D(v)) + " m.",
      { ctx: "altitude", guide: [GS("Distance horizontale en m ?", dk * 1000, M(D(dk * 1000)) + " m."), GS("Dénivelé (en m) ?", h, M(D(p / 100) + " \\cdot " + D(dk * 1000) + " = " + D(h)) + " m."), GS("Altitude d'arrivée (en m) ?", v, M(D(a0) + (up ? " + " : " - ") + D(h) + " = " + D(v)) + " m.")],
        traps: [TR(h, "Ça, c'est le dénivelé : ajoute-le (ou retire-le) à l'altitude de départ."), TR(up ? a0 - h : a0 + h, up ? "La route MONTE : l'altitude augmente." : "La route DESCEND : l'altitude diminue."), TR(r6(a0 + (up ? 1 : -1) * p * dk), "Convertis les km en m avant de calculer le dénivelé.")] }); };
  const penteCarte = () => { const n = pk([10000, 20000, 25000, 50000]); let c, H, p, h;
    for (let t = 0; t < 60; t++) { c = pk([2, 3, 4, 5, 6, 8, 10]); H = (c * n) / 100; p = pk([12, 15, 18, 20, 24, 25, 30, 35, 40]); h = (p * H) / 100; if (Number.isInteger(h) && H >= 300 && H <= 3000) break; }
    const a1 = pk([1250, 1320, 1480, 1846, 1610]), a2 = a1 + h;
    return Qv("Sur une carte à l'échelle " + M(sc10(n)) + ", un télésiège mesure " + M(c) + " cm (distance horizontale). La station de départ est à " + M(D(a1)) + " m d'altitude, celle d'arrivée à " + M(D(a2)) + " m. Quelle est la pente moyenne du télésiège (en %) ?", p,
      "Distance horizontale : " + M(c + " \\cdot " + D(n) + " = " + D(c * n)) + " cm = " + M(D(H)) + " m ; dénivelé : " + M(D(a2) + " - " + D(a1) + " = " + h) + " m ; pente " + M("\\frac{" + h + "}{" + D(H) + "} = " + D(p / 100)) + " = " + pct(p) + ".",
      { ctx: "pente-carte", guide: [GS("Distance horizontale réelle (en m) ?", H, M(c + " \\cdot " + D(n) + " = " + D(c * n)) + " cm = " + M(D(H)) + " m."), GS("Dénivelé (en m) ?", h, M(D(a2) + " - " + D(a1) + " = " + h) + " m."), GS("Pente (en %) ?", p, M(h + " : " + D(H) + " \\cdot 100 = " + p) + " %.")],
        traps: [TR(r6((h / c) * 100), "La distance de " + c + " cm est sur la carte : passe d'abord à la distance réelle."), TR(r6((h / (c * n)) * 100), "Mets la distance réelle en mètres, comme le dénivelé.")] }); };
  const carteEchelle = () => { let p, h, H, c, n;
    for (let t = 0; t < 60; t++) { p = pk([20, 25, 30, 40, 50]); h = pk([300, 400, 450, 500, 600, 750]); H = (h * 100) / p; c = pk([4, 5, 6, 8, 10, 12]); n = (H * 100) / c; if (Number.isInteger(H) && Number.isInteger(n) && [5000, 10000, 20000, 25000, 50000].includes(n)) break; n = 0; }
    if (!n) return null; const a1 = pk([1200, 1400, 1550, 1700]);
    return Qv("Sur une carte, la ligne d'un télésiège mesure " + M(c) + " cm. Sa pente moyenne est de " + pct(p) + " ; il part de " + M(D(a1)) + " m d'altitude et arrive à " + M(D(a1 + h)) + " m. L'échelle de la carte est " + M("1\\,:\\,n") + ". Que vaut " + M("n") + " ?", n,
      "Dénivelé " + M(h) + " m ; distance horizontale " + M(h + " : " + D(p / 100) + " = " + D(H)) + " m = " + M(D(H * 100)) + " cm ; " + M("n = " + D(H * 100) + " : " + c + " = " + D(n)) + ".",
      { ctx: "carte-echelle", guide: [GS("Dénivelé (en m) ?", h, M(D(a1 + h) + " - " + D(a1) + " = " + h) + " m."), GS("Distance horizontale réelle (en m) ?", H, M(h + " : " + D(p / 100) + " = " + D(H)) + " m."), GS(M("n") + " = ?", n, M(D(H * 100) + " : " + c + " = " + D(n)) + ".")],
        traps: [TR(r6((h * 100) / c), "Calcule d'abord la distance horizontale (dénivelé : pente), puis mets-la en cm."), TR(r6(H / c), "Mets la distance réelle en cm, comme la longueur sur la carte.")] }); };
  add("pente", 1, [B("pente", 1, /route monte/, "pente-route"), B("pente", 1, /toboggan/, "toboggan"), B("pente", 1, /origine/, "droite"), B("pente", 2, /route a une pente/, "denivele"), B("pente", 3, /rampe/, "rampe")]);
  add("pente", 2, [B("pente", 2, /descente/, "descente"), B("pente", 2, /chemin de pente/, "chemin"), B("pente", 3, /gravir/, "gravir"), comparer, erreurKm]);
  add("pente", 3, [B("pente", 3, /route de pente/, "route-km"), altitude, penteCarte, carteEchelle, comparer]);
  T10.pente = [["Calculer une pente (en %, comme rapport)", ["pente-route", "toboggan", "droite", "comparer", "pente-carte"]], ["Calculer un dénivelé, une altitude", ["denivele", "descente", "chemin", "erreur-km", "altitude"]], ["Calculer une distance horizontale", ["rampe", "route-km", "gravir", "carte-echelle"]]];
  C10L.pente = ["Pente, dénivelé, distance horizontale", "Descentes, comparer deux pentes, l'erreur du km", "Altitude d'arrivée, carte et télésiège"];

  // ===================== 10e · 11. Fonctions (10FA4.01–05) =====================
  // ---- repere (10FA4.01) : formes existantes ----
  /* sym-x, dist-x, dist-y (réponse lue dans l'énoncé, au signe près) : écartées en 10e */
  add("repere", 1, [old("repere", 1, ["abscisse", "ordonnee"]), old("repere", 1, ["lire-coord"]), old("repere", 1, ["abscisse-donnee"]), old("repere", 2, ["longueur"]), old("repere", 3, ["sur-droite"])]);
  add("repere", 2, [old("repere", 2, ["demi-unite"]), old("repere", 2, ["milieu-lu", "milieu"]), old("repere", 2, ["longueur-lue"]), old("repere", 2, ["parallelogramme"]), old("repere", 3, ["sym-centre"])]);
  add("repere", 3, [old("repere", 3, ["aire", "triangle"]), old("repere", 3, ["aire-lue"]), old("repere", 3, ["sur-droite"]), old("repere", 3, ["sym-centre"]), old("repere", 2, ["parallelogramme"])]);
  T10.repere = [["Lire et placer des points", ["abscisse", "ordonnee", "lire-coord", "abscisse-donnee", "demi-unite"]], ["Symétrique par rapport à un point", ["sym-centre"]], ["Longueurs, milieux et aires dans un repère", ["longueur", "longueur-lue", "milieu", "milieu-lu", "parallelogramme", "aire", "triangle", "aire-lue"]], ["Point sur une droite", ["sur-droite"]]];
  C10L.repere = ["Lire des coordonnées, longueur, point sur une droite", "Demi-unités, milieux, longueurs, parallélogramme", "Aires, symétrie centrale, point sur une droite"];
  // ---- tabval (10FA4.02, 10FA4.04) ----
  const ax2 = (neg) => () => { const a = neg ? pk([-1, -2, -3, 0.5, -0.5]) : pk([2, 3, 4, 5]), x0 = neg ? pk([-4, -3, -2, 2, 3, 4]) : pk([-3, -2, 2, 3]), v = r6(a * x0 * x0), aT = a === -1 ? "-" : D(a);
    const xs = [x0].concat(shf([-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((x) => Math.abs(x) !== Math.abs(x0))).slice(0, 4)).sort((p, q) => p - q); /* sans −x0 : même image que x0 */
    const row = xs.map((x) => (x === x0 ? "?" : D(r6(a * x * x)))).join(" & ");
    return Qv("Pour tracer la courbe de " + M("f(x) = " + aT + "x^2") + ", on complète un tableau de valeurs : " + M("\\begin{array}{c|" + "c|".repeat(xs.length - 1) + "c} x & " + xs.join(" & ") + " \\\\ \\hline f(x) & " + row + " \\end{array}") + ". Quelle valeur remplace « ? » ?", v,
      M("f(" + x0 + ") = " + aT + (aT === "-" ? "" : " \\cdot ") + "(" + x0 + ")^2 = " + aT + (aT === "-" ? "" : " \\cdot ") + x0 * x0 + " = " + D(v)) + " (le carré d'abord, puis le produit).",
      { ctx: neg ? "ax2-neg" : "ax2", guide: [GS(M("(" + x0 + ")^2") + " = ?", x0 * x0, M("(" + x0 + ")^2 = " + x0 * x0) + " (un carré n'est jamais négatif)."), GS(M("f(" + x0 + ")") + " = ?", v, M(D(a) + " \\cdot " + x0 * x0 + " = " + D(v)) + ".")],
        traps: [TR(r6((a * x0) ** 2), "Seul " + M("x") + " est au carré, pas " + M(D(a) + "x") + "."), TR(r6(a * x0 * 2), M("x^2 = x \\cdot x") + ", pas " + M("2x") + "."), TR(-v, "Attention au signe : " + M("(" + x0 + ")^2 = " + x0 * x0) + " est positif ; seul le signe de " + M(D(a)) + " compte.")] }); };
  const ax2Ante = () => { const a = pk([2, 3, 5]), x = R.int(2, 7), k = a * x * x;
    return Qv("Soit " + M("f(x) = " + a + "x^2") + ". Deux nombres ont pour image " + M(k) + ". Quel est le nombre positif ?", x,
      M(a + "x^2 = " + k) + ", donc " + M("x^2 = " + k + " : " + a + " = " + x * x) + " ; " + M("x = " + x) + " ou " + M("x = -" + x) + " : le nombre positif est " + M(x) + ".",
      { ctx: "ax2-ante", guide: [GS(M("x^2") + " = ?", x * x, M(k + " : " + a + " = " + x * x) + "."), GS("Nombre positif " + M("x") + " ?", x, M("\\sqrt{" + x * x + "} = " + x) + " (et " + M("-" + x) + " a la même image).")],
        traps: [TR(x * x, "C'est " + M("x^2") + " : prends la racine carrée."), TR(r6(k / (2 * a)), M("x^2") + " n'est pas " + M("2x") + "."), TR(-x, "On demande le nombre positif.")] }); };
  add("tabval", 1, [old("tabval", 1, ["affine"]), old("tabval", 1, ["carre"]), old("tabval", 1, ["lire-image", "lire-antecedent"]), old("tabval", 1, ["tableau"]), ax2(false)]);
  add("tabval", 2, [old("tabval", 2, ["second-degre"]), old("tabval", 2, ["tableau-lu", "deux-antecedents"]), old("tabval", 2, ["location"]), old("tabval", 2, ["antecedent"]), ax2(true)]);
  add("tabval", 3, [old("tabval", 3, ["produit"]), old("tabval", 3, ["prolonger"]), old("tabval", 3, ["antecedent-hors"]), ax2Ante, ax2(true)]);
  T10.tabval = [["Calculer des images, compléter un tableau de valeurs", ["affine", "carre", "second-degre", "produit", "ax2", "ax2-neg"]], ["Lire sur un graphique (image, préimage, prolonger)", ["lire-image", "lire-antecedent", "tableau-lu", "deux-antecedents", "prolonger", "antecedent-hors"]], ["Antécédent par le calcul, régularités, situations", ["antecedent", "location", "tableau", "ax2-ante"]]];
  C10L.tabval = ["Images, tableau de ax², lecture graphique", "2e degré, préimage, location, deux solutions", "Produit, prolonger une droite, ax² = k"];
  // ---- affine (10FA4.03) ----
  const typeFct = () => { const a = pk([2, 3, -2, -3, 4, -4, 0.5]), b = pk([1, 3, 5, -2, -4, 7]), aT = D(a), bS = b < 0 ? " - " + -b : " + " + b;
    const E = { "constante": M("f(x) = " + b), "linéaire": M("f(x) = " + aT + "x"), "affine (non linéaire)": M("f(x) = " + aT + "x" + bS), "ni affine, ni constante": pk([M("f(x) = x^2" + bS), M("f(x) = " + aT + "x^2"), M("f(x) = \\frac{" + Math.abs(b) + "}{x}")]) };
    const ks = Object.keys(E).slice(0, 3), t = pk(ks), why = { "constante": "la même image pour tout " + M("x") + " (droite horizontale)", "linéaire": "de la forme " + M("ax") + " : droite qui passe par l'origine", "affine (non linéaire)": "de la forme " + M("ax + b") + " avec " + M("b \\neq 0") };
    return QC("Laquelle de ces fonctions est " + t + " ?", [[E[t], ""]].concat(Object.keys(E).filter((k) => k !== t).map((k) => [E[k], k === "ni affine, ni constante" ? "Celle-ci n'est ni affine, ni constante (pas de la forme " + M("ax + b") + ")." : "Celle-ci est " + k + "."])), E[t] + " est " + t + " : " + why[t] + ".", "type"); };
  const tracer = () => { let a, b, s; do { a = pk([1, 2, 3, -1, -2, -3, 0.5, -0.5, 1.5]); b = pk([-3, -2, -1, 1, 2, 3]); s = pk([2, 3, 4]); } while (!Number.isInteger(a * s));
    const v = a * s, aT = a === 1 ? "" : a === -1 ? "-" : D(a), w = RICHU.who();
    return Qv("Pour tracer la droite de " + M("f(x) = " + aT + "x" + (b < 0 ? " - " + -b : " + " + b)) + ", " + w.n + " place le point " + M("(0 \\,;\\, " + b + ")") + ", puis avance de " + M(s) + " carreaux vers la droite. De combien de carreaux doit-" + w.il + " monter pour retomber sur la droite ? (Négatif s'il faut descendre.)", v,
      "La pente vaut " + M(D(a)) + " : pour 1 carreau vers la droite, on monte de " + M(D(a)) + ". Pour " + s + " carreaux : " + M(D(a) + " \\cdot " + s + " = " + D(v)) + ". Contrôle : " + M("f(" + s + ") = " + D(a * s + b)) + ", et " + M(b + " + " + (v < 0 ? "(" + D(v) + ")" : D(v)) + " = " + D(a * s + b)) + ".",
      { ctx: "tracer", guide: [GS("Pente de la droite ?", a, M(D(a)) + " (le nombre devant " + M("x") + ")."), GS("Montée pour " + s + " carreaux ?", v, M(D(a) + " \\cdot " + s + " = " + D(v)) + ".")],
        traps: [TR(a * s + b, "C'est l'ordonnée du point d'arrivée, pas la montée depuis " + M("(0 \\,;\\, " + b + ")") + "."), TR(a, "La pente est la montée pour UN carreau ; ici on avance de " + s + ".")] }); };
  add("affine", 1, [old("affine", 1, ["image"]), old("affine", 1, ["image-lue"]), old("affine", 1, ["b-lu"]), old("affine", 1, ["taxi", "velo"]), typeFct]);
  add("affine", 2, [old("affine", 2, ["antecedent"]), old("affine", 2, ["expression-lue"]), old("affine", 2, ["graphe", "pente-fraction"]), tracer, old("affine", 1, ["taxi", "velo"])]);
  add("affine", 3, [old("affine", 3, ["temperature"]), old("affine", 3, ["forfaits"]), old("affine", 3, ["expression-fraction"]), old("affine", 2, ["antecedent"]), typeFct]);
  T10.affine = [["Image, ordonnée à l'origine (expression, graphique)", ["image", "image-lue", "b-lu"]], ["Reconnaître et tracer (type de fonction, pente, expression lue)", ["type", "tracer", "graphe", "pente-fraction", "expression-lue", "expression-fraction"]], ["Situations (tarifs, conversions)", ["taxi", "velo", "forfaits", "temperature"]], ["Antécédent (résoudre f(x) = k)", ["antecedent"]]];
  C10L.affine = ["Image, ordonnée à l'origine, tarifs, type", "Antécédent, pente lue, tracer, expression lue", "Températures, forfaits, expression à lire"];
  // ---- fctlec (10FA4.05) ----
  const tabProp = (lv) => () => { let k, xs, i; do { k = lv > 1 ? pk([1.2, 1.5, 2.4, 0.8, 3.5, 0.6]) : pk([2, 3, 4, 5, 6, 7]); xs = shf([2, 3, 4, 5, 6, 8, 10, 12, 15]).slice(0, 4).sort((p, q) => p - q); i = R.int(1, 3); } while (!xs.every((x) => Number.isInteger(r6(x * k * 10))));
    const inv = lv > 1 && R.rand() < 0.5, v = inv ? xs[i] : r6(xs[i] * k), cell = (j, r) => (j === i && ((r === 0) === inv) ? "?" : D(r === 0 ? xs[j] : r6(xs[j] * k)));
    const [g1, g2] = pk([["Masse (kg)", "Prix (CHF)"], ["Durée (h)", "Distance (km)"], ["Nombre d'objets", "Masse (kg)"]]);
    const T = "\\begin{array}{c|c|c|c|c} \\text{" + g1 + "} & " + xs.map((_, j) => cell(j, 0)).join(" & ") + " \\\\ \\hline \\text{" + g2 + "} & " + xs.map((_, j) => cell(j, 1)).join(" & ") + " \\end{array}";
    return Qv("Ce tableau est un tableau de proportionnalité : " + M(T) + " Quel nombre remplace « ? » ?", v,
      "Coefficient : " + M(D(r6(xs[(i + 1) % 4 || 1] * k)) + " : " + D(xs[(i + 1) % 4 || 1]) + " = " + D(k)) + ". " + (inv ? M(D(r6(xs[i] * k)) + " : " + D(k) + " = " + D(v)) : M(D(xs[i]) + " \\cdot " + D(k) + " = " + D(v))) + ".",
      { ctx: "tab-prop", guide: [GS("Coefficient de proportionnalité (2e ligne : 1re ligne) ?", k, M(D(k)) + "."), GS("Nombre qui manque ?", v, (inv ? M(D(r6(xs[i] * k)) + " : " + D(k) + " = " + D(v)) : M(D(xs[i]) + " \\cdot " + D(k) + " = " + D(v))) + ".")],
        traps: [TR(inv ? r6(xs[i] * k * k) : r6(xs[i] / k), inv ? "Pour remonter de la 2e ligne à la 1re, on DIVISE par le coefficient." : "De la 1re ligne à la 2e, on MULTIPLIE par le coefficient.")] }); };
  const VRAI_P = [["Une droite qui passe par l'origine représente une situation de proportionnalité.", "droite par l'origine"], ["À vitesse constante, la distance parcourue est proportionnelle à la durée.", "d = v · t"], ["Le périmètre d'un cercle est proportionnel à son rayon.", "P = 2πr"]];
  const FAUX_P = [["L'aire d'un disque est proportionnelle à son rayon.", "L'aire est proportionnelle au CARRÉ du rayon : rayon doublé, aire × 4."], ["Toute droite représente une situation de proportionnalité.", "Une droite qui ne passe pas par l'origine représente une fonction affine, pas une proportionnalité."], ["Le prix d'une course de taxi avec prise en charge est proportionnel à la distance.", "La prise en charge fixe : 0 km ne coûte pas 0 CHF."], ["Si x augmente de 2, y augmente de 2 : c'est donc une situation de proportionnalité.", "Ajouter le même nombre ne suffit pas (ex. y = x + 3) : il faut MULTIPLIER par le même nombre."], ["Une courbe qui passe par l'origine représente toujours une situation de proportionnalité.", "Il faut une DROITE qui passe par l'origine (la courbe de y = x² passe par l'origine)."]];
  const vraiProp = () => { const t = pk(VRAI_P), fs = shf(FAUX_P.slice()).slice(0, 3);
    return QC("Laquelle de ces affirmations est vraie ?", [[t[0], ""]].concat(fs.map((x) => [x[0], x[1]])), "Vraie : « " + t[0] + " » (" + t[1] + ").", "vrai-prop"); };
  add("fctlec", 1, [old("fctlec", 1, ["lire-image"]), old("fctlec", 1, ["lire-max"]), old("fctlec", 1, ["duree-hausse"]), old("fctlec", 2, ["reco-tableau"]), tabProp(1)]);
  add("fctlec", 2, [old("fctlec", 2, ["difference"]), old("fctlec", 2, ["reco-situation"]), old("fctlec", 2, ["reco-tableau"]), vraiProp, tabProp(2), old("fctlec", 3, ["coef-graphe"])]);
  add("fctlec", 3, [old("fctlec", 3, ["coef-graphe"]), old("fctlec", 3, ["taux-moyen"]), old("fctlec", 3, ["reco-graphe"]), vraiProp, old("fctlec", 2, ["difference"])]);
  T10.fctlec = [["Lire un graphique (valeur, maximum, durée, écart, variation)", ["lire-image", "lire-max", "duree-hausse", "difference", "taux-moyen"]], ["Reconnaître une situation de proportionnalité (tableau, situation, graphique)", ["reco-tableau", "reco-situation", "reco-graphe", "vrai-prop"]], ["Coefficient de proportionnalité, valeur manquante", ["coef-graphe", "tab-prop"]]];
  C10L.fctlec = ["Lire une valeur, un maximum ; tableau de proportionnalité", "Écart lu, reconnaître la proportionnalité, coefficient", "Coefficient lu, variation moyenne, graphique"];

  // ===================== 10e · 12. Figures planes (10ES2.01–02 ; polyreg) =====================
  const NOMP = { 3: "triangle équilatéral", 4: "carré", 5: "pentagone régulier", 6: "hexagone régulier", 8: "octogone régulier", 9: "ennéagone régulier", 10: "décagone régulier", 12: "dodécagone régulier" };
  const aiP = (n) => 180 - 360 / n;
  const polyL = (n, segs) => { const cx = 150, cy = 92, r = 70, P = []; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * k) / n; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    const L = "ABCDEFGHIJKL"; let g = RICHU.pg(P, "f-shape");
    for (const [i, j] of segs) { const p = i < 0 ? [cx, cy] : P[i], q = P[j]; g += RICHU.ln(p[0], p[1], q[0], q[1], "f-accent", i < 0 ? "stroke-dasharray=\"4 3\"" : ""); }
    P.forEach(([x, y], k) => (g += RICHU.tx(cx + (x - cx) * 1.17, cy + (y - cy) * 1.17 + 5, L[k], "f-txt", "middle", 13)));
    return RICHU.svg(300, 185, g + "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"3\" class=\"f-dot\"/>" + RICHU.tx(cx + 9, cy + 15, "O", "f-txt", "start", 12), NOMP[n] || "polygone régulier"); };
  const construire = () => { const k = R.int(0, 2);
    if (k === 0) { const r = pk([3, 4, 4.5, 5, 6]); return Qv("Pour construire un hexagone régulier inscrit dans un cercle de rayon " + M(D(r)) + " cm, on reporte la longueur d'un côté au compas, six fois de suite sur le cercle. Quelle ouverture de compas faut-il (en cm) ?", r,
      "L'angle au centre vaut " + M("360° : 6 = 60°") + " : chaque triangle formé avec le centre est isocèle avec un angle de 60°, donc équilatéral. Le côté est égal au rayon : " + M(D(r)) + " cm.",
      { ctx: "construire", guide: [GS("Angle au centre de l'hexagone (en degrés) ?", 60, M("360° : 6 = 60°") + "."), GS("Ouverture du compas (en cm) ?", r, "Triangle équilatéral : côté = rayon = " + M(D(r)) + " cm.")], traps: [TR(2 * r, "Le côté de l'hexagone est égal au RAYON, pas au diamètre."), TR(r6((2 * Math.PI * r) / 6), "On reporte une corde (un côté), pas un arc.")] }); }
    if (k === 1) { const [n, s] = pk([[12, 2], [12, 3], [12, 4], [10, 2], [8, 2], [6, 2]]), m = n / s;
      return Qv("On a placé les " + n + " sommets d'un " + NOMP[n] + " sur un cercle. On relie un sommet sur " + s + " (en sautant " + (s - 1) + " sommet" + (s > 2 ? "s" : "") + " à chaque fois). Combien de côtés a le polygone régulier obtenu ?", m,
        "On garde un sommet sur " + s + " : " + M(n + " : " + s + " = " + m) + " sommets, donc " + m + " côtés (angle au centre " + M("360° : " + m + " = " + 360 / m + "°") + ").",
        { ctx: "construire", guide: [GS("Nombre de sommets gardés ?", m, M(n + " : " + s + " = " + m) + ".")], traps: [TR(n - s, "On garde un sommet sur " + s + " : on divise " + n + " par " + s + "."), TR(n, "On ne garde pas tous les sommets.")] }); }
    const n = pk([5, 8, 9, 10, 12]), a = 360 / n;
    return Qv("Pour construire un " + NOMP[n] + " inscrit dans un cercle de centre " + M("O") + ", on trace des rayons au rapporteur depuis " + M("O") + ". De combien de degrés faut-il tourner entre deux rayons voisins ?", a,
      "Les " + n + " angles au centre se partagent le tour complet : " + M("360° : " + n + " = " + D(a) + "°") + ".",
      { ctx: "construire", guide: [GS("Angle entre deux rayons voisins (en degrés) ?", a, M("360° : " + n + " = " + D(a) + "°") + ".")], traps: [TR(aiP(n), "Ça, c'est l'angle intérieur du polygone ; au centre, on partage 360°."), TR(r6(180 / n), "Le tour complet vaut 360°, pas 180°.")] }); };
  const deduction = () => { const n = pk([5, 6, 8, 9, 10, 12]), ai = aiP(n), k = R.int(0, 2), nm = NOMP[n], L = "ABCDEFGHIJKL".slice(0, n).split("").join("");
    const intro = (/^[aeiouéè]/.test(nm) ? "L'" : "Le ") + nm + " " + M(L) + " est inscrit dans un cercle de centre " + M("O") + ". ";
    if (k === 0) return Qv(intro + "Calcule l'angle " + M("\\widehat{OAB}") + " (en degrés).", r6(ai / 2),
      "Angle au centre " + M("\\widehat{AOB} = 360° : " + n + " = " + D(360 / n) + "°") + " ; le triangle " + M("OAB") + " est isocèle en " + M("O") + " (" + M("OA = OB") + ") : " + M("\\widehat{OAB} = (180° - " + D(360 / n) + "°) : 2 = " + D(ai / 2) + "°") + ".",
      { ctx: "deduction", fig: polyL(n, [[-1, 0], [-1, 1]]), guide: [GS(M("\\widehat{AOB}") + " (en degrés) ?", 360 / n, M("360° : " + n + " = " + D(360 / n) + "°") + "."), GS(M("\\widehat{OAB}") + " (en degrés) ?", r6(ai / 2), M("(180° - " + D(360 / n) + "°) : 2 = " + D(ai / 2) + "°") + ".")], traps: [TR(ai, "C'est l'angle intérieur entier ; " + M("[OA]") + " le partage en deux."), TR(360 / n, "Ça, c'est l'angle au centre.")] });
    if (k === 1) return Qv(intro + "Calcule l'angle " + M("\\widehat{BAC}") + " (en degrés).", r6(180 / n),
      "Angle intérieur " + M("\\widehat{ABC} = 180° - 360° : " + n + " = " + D(ai) + "°") + " ; le triangle " + M("ABC") + " est isocèle en " + M("B") + " (" + M("AB = BC") + ") : " + M("\\widehat{BAC} = (180° - " + D(ai) + "°) : 2 = " + D(180 / n) + "°") + ".",
      { ctx: "deduction", fig: polyL(n, [[0, 2]]), guide: [GS("Angle intérieur " + M("\\widehat{ABC}") + " (en degrés) ?", ai, M("180° - " + D(360 / n) + "° = " + D(ai) + "°") + "."), GS(M("\\widehat{BAC}") + " (en degrés) ?", r6(180 / n), M("(180° - " + D(ai) + "°) : 2 = " + D(180 / n) + "°") + ".")], traps: [TR(ai, "Ça, c'est l'angle " + M("\\widehat{ABC}") + " du polygone."), TR(r6(ai / 2), "Le triangle " + M("ABC") + " est isocèle en " + M("B") + " : ses angles à la base valent " + M("(180° - \\widehat{ABC}) : 2") + ".")] });
    return Qv(intro + "Calcule l'angle " + M("\\widehat{AOC}") + " (en degrés).", r6(720 / n),
      M("\\widehat{AOB} = \\widehat{BOC} = 360° : " + n + " = " + D(360 / n) + "°") + " ; " + M("\\widehat{AOC} = 2 \\cdot " + D(360 / n) + "° = " + D(720 / n) + "°") + ".",
      { ctx: "deduction", fig: polyL(n, [[-1, 0], [-1, 2]]), guide: [GS("Angle au centre " + M("\\widehat{AOB}") + " ?", 360 / n, M("360° : " + n + " = " + D(360 / n) + "°") + "."), GS(M("\\widehat{AOC}") + " ?", r6(720 / n), M("2 \\cdot " + D(360 / n) + "° = " + D(720 / n) + "°") + ".")], traps: [TR(360 / n, "De " + M("A") + " à " + M("C") + ", il y a DEUX angles au centre.")] }); };
  const POSS = [60, 90, 108, 120, 135, 140, 144, 150, 156, 160, 162, 165, 168], IMPOSS = [100, 110, 115, 125, 130, 145, 155, 170.5, 95, 105, 128];
  const possible = () => { const g = pk(POSS), bad = shf(IMPOSS.slice()).slice(0, 3), n = 360 / (180 - g);
    return QC("Lequel de ces angles peut être l'angle intérieur d'un polygone régulier ?", [[M(D(g) + "°"), ""]].concat(bad.map((b) => [M(D(b) + "°"), "Angle au centre " + M("180° - " + D(b) + "° = " + D(r6(180 - b)) + "°") + " et " + M("360 : " + D(r6(180 - b))) + " n'est pas un nombre entier de côtés."])),
      "Angle au centre " + M("180° - " + D(g) + "° = " + D(180 - g) + "°") + " ; " + M("360 : " + D(180 - g) + " = " + n) + " : c'est un polygone régulier à " + n + " côtés.", "possible"); };
  const aireApo = () => { const n = pk([5, 6, 8]), c = pk([2, 2.4, 3, 4]), a = Math.round((c / (2 * Math.tan(Math.PI / n))) * 100) / 100, A = Math.round(((n * c * a) / 2) * 100) / 100, t = r6((c * a) / 2);
    const [w, u] = pk([["Le sol d'un kiosque à musique", "m"], ["Le fond d'un bassin", "m"], ["Une terrasse", "m"]]);
    return Qv(w + " a la forme d'un " + NOMP[n] + " de côté " + M(D(c)) + " " + u + ". La distance du centre au milieu d'un côté (l'apothème) mesure " + M(D(a)) + " " + u + ". Calcule son aire (en " + u + "², au centième).", A,
      "On découpe le polygone en " + n + " triangles isocèles de base " + M(D(c)) + " et de hauteur " + M(D(a)) + " : " + M(n + " \\cdot \\frac{" + D(c) + " \\cdot " + D(a) + "}{2} = " + n + " \\cdot " + D(t) + " \\approx " + D(A)) + " " + u + "².",
      { ctx: "aire-apotheme", round: 0.01, fig: polyL(n, [[-1, 0], [-1, 1]]), guide: [GS("Aire d'un des " + n + " triangles (en " + u + "²) ?", t, M("\\frac{" + D(c) + " \\cdot " + D(a) + "}{2} = " + D(t)) + "."), GS("Aire du polygone (au centième) ?", A, M(n + " \\cdot " + D(t) + " \\approx " + D(A)) + " " + u + "².")],
        traps: [TR(Math.round(n * c * a * 100) / 100, "L'aire d'un triangle est base · hauteur DIVISÉ par 2."), TR(r6(n * c), "Ça, c'est le périmètre.")] }); };
  const PAV = [[8, 8, 4], [12, 12, 3], [5, 5, 10], [4, 6, 12], [4, 12, 6], [6, 12, 4], [3, 12, 12], [5, 10, 5], [6, 6, 6]];
  const pavage = () => { const [n1, n2, n3] = pk(PAV), a3 = 360 - aiP(n1) - aiP(n2), nm = (n) => (n === 3 ? "un triangle équilatéral" : "un " + NOMP[n]), PL = { 3: "deux triangles équilatéraux", 4: "deux carrés", 5: "deux pentagones réguliers", 6: "deux hexagones réguliers", 8: "deux octogones réguliers", 10: "deux décagones réguliers", 12: "deux dodécagones réguliers" };
    return Qv("Un carreleur assemble, autour d'un même sommet et sans trou, " + (n1 === n2 ? PL[n1] : nm(n1) + ", " + nm(n2)) + " et un troisième polygone régulier. Combien de côtés a ce troisième polygone ?", n3,
      "Angles intérieurs : " + M(D(aiP(n1)) + "°") + (n1 === n2 ? " (deux fois)" : " et " + M(D(aiP(n2)) + "°")) + ". Le troisième : " + M("360° - " + D(aiP(n1)) + "° - " + D(aiP(n2)) + "° = " + D(a3) + "°") + " ; angle au centre " + M("180° - " + D(a3) + "° = " + D(180 - a3) + "°") + " ; " + M("360 : " + D(180 - a3) + " = " + n3) + " côtés.",
      { ctx: "pavage", guide: [GS("Angle intérieur du troisième polygone (en degrés) ?", a3, M("360° - " + D(aiP(n1)) + "° - " + D(aiP(n2)) + "° = " + D(a3) + "°") + "."), GS("Son angle au centre ?", 180 - a3, M("180° - " + D(a3) + "° = " + D(180 - a3) + "°") + "."), GS("Nombre de côtés ?", n3, M("360 : " + D(180 - a3) + " = " + n3) + ".")],
        traps: [TR(r6(360 / a3), "On divise 360 par l'angle AU CENTRE (180° moins l'angle intérieur)."), TR(a3, "Ça, c'est l'angle intérieur du troisième polygone.")] }); };
  add("polyreg", 1, [Bp("polyreg", 1, (q) => /angle au centre d'un polygone régulier à/.test(q.q), "centre"), Bp("polyreg", 1, (q) => /angle au centre d'un [a-zé]+gone/.test(q.q), "centre-nom"), B("polyreg", 1, /roue/, "roue"), B("polyreg", 2, /angle intérieur d'un/, "interieur"), construire]);
  add("polyreg", 2, [B("polyreg", 2, /angle intérieur d'un/, "interieur"), B("polyreg", 2, /somme des angles/, "somme"), deduction, B("polyreg", 3, /L'angle au centre/, "n-centre"), possible]);
  add("polyreg", 3, [B("polyreg", 3, /Un angle intérieur/, "n-interieur"), B("polyreg", 3, /La somme/, "n-somme"), pavage, deduction, aireApo]);
  T10.polyreg = [["Angle au centre", ["centre", "centre-nom", "roue"]], ["Angle intérieur, somme des angles, déductions", ["interieur", "somme", "deduction"]], ["Retrouver le nombre de côtés", ["n-interieur", "n-centre", "n-somme", "pavage"]], ["Construire, reconnaître, calculer une aire", ["construire", "possible", "aire-apotheme"]]];
  C10L.polyreg = ["Angle au centre, angle intérieur, construire", "Somme des angles, déductions, polygone possible", "Nombre de côtés, pavages, aire par l'apothème"];

  // ===================== 10e · 13. Transformations (10ES3.01–03 ; agrand, rotation, isom) =====================
  const angleConserve = () => { const [fig, a, k] = pk([["Un triangle " + M("ABC"), pk([35, 48, 52, 64, 72]), pk([2, 3, 1.5])], ["Un parallélogramme " + M("ABCD"), pk([55, 65, 70, 110, 125]), pk([2, 2.5, 0.5])], ["Un losange " + M("ABCD"), pk([40, 60, 75, 105]), pk([3, 0.5, 1.5])]]), red = k < 1;
    return Object.assign(Qv(fig + " a un angle de " + M(a + "°") + " en " + M("A") + ". On " + (red ? "le réduit" : "l'agrandit") + " avec le rapport " + M(D(k)) + ". Combien mesure l'angle en " + M("A'") + " (en degrés) ?", a,
      "Un agrandissement ou une réduction multiplie les longueurs par " + M(D(k)) + ", mais conserve les angles (la forme ne change pas) : " + M(a + "°") + ".",
      { ctx: "angle", guide: [GS("Angle en " + M("A'") + " (en degrés) ?", a, "Les angles sont conservés : " + M(a + "°") + ".")], traps: [TR(r6(a * k), "Seules les LONGUEURS sont multipliées par " + M(D(k)) + " ; les angles ne changent pas.")] }), { shownOk: true }); }; /* conservation des angles : la réponse est la donnée */
  const photocopieuse = () => { const [c, c2] = pk([[8, 12], [8, 6], [8, 10], [8, 20], [20, 25], [20, 15], [12, 9], [12, 18], [16, 4], [10, 35]]), v = r6((c2 / c) * 100);
    return Qv("Une image carrée a des côtés de " + M(c) + " cm. On veut une copie dont les côtés mesurent " + M(c2) + " cm. Quel pourcentage faut-il régler sur la photocopieuse ?", v,
      "Rapport " + M("\\frac{" + c2 + "}{" + c + "} = " + D(c2 / c)) + ", soit " + pct(v) + (c2 > c ? " (agrandissement)." : " (réduction)."),
      { ctx: "photocopieuse", guide: [GS("Rapport (nouveau côté : ancien côté) ?", r6(c2 / c), M(c2 + " : " + c + " = " + D(c2 / c)) + "."), GS("En pour cent ?", v, pct(v) + ".")],
        traps: [TR(r6((c / c2) * 100), "Le rapport se calcule « nouveau : ancien »."), TR(r6(Math.abs(c2 - c) / c * 100), "On règle le pourcentage de la TAILLE finale (100 % = même taille), pas celui de la variation.")] }); };
  const perimK = () => { const [P, k] = pk([[24, 1.5], [30, 2.5], [36, 0.75], [40, 1.2], [18, 3], [42, 2 / 3], [45, 0.6], [28, 1.25]]), v = r6(P * k), kT = k === 2 / 3 ? "\\frac{2}{3}" : D(k);
    return Qv("Un polygone a un périmètre de " + M(P) + " cm. On " + (k < 1 ? "le réduit" : "l'agrandit") + " avec le rapport " + M(kT) + ". Quel est le périmètre de la nouvelle figure (en cm) ?", v,
      "Chaque côté est multiplié par " + M(kT) + ", donc le périmètre aussi : " + M(P + " \\cdot " + kT + " = " + D(v)) + " cm.",
      { ctx: "perimetre", guide: [GS("Nouveau périmètre (en cm) ?", v, M(P + " \\cdot " + kT + " = " + D(v)) + " cm.")], traps: [TR(r6(P * k * k), "Le périmètre est une longueur : il est multiplié par " + M(kT) + " (pas par son carré)."), TR(r6(P + k), "On multiplie par le rapport, on n'ajoute pas.")] }); };
  const retourK = () => { const [p, v] = pk([[20, 1.25], [50, 2], [60, 2.5], [75, 4], [80, 5]]), c = pk([10, 12, 20]), c1 = r6((c * (100 - p)) / 100);
    return Qv("On a réduit de " + pct(p) + " les dimensions d'un document carré de " + M(c) + " cm de côté. Par quel nombre faut-il multiplier le côté obtenu pour retrouver le format de départ ?", v,
      "Après la réduction, le côté mesure " + M(c + " \\cdot " + D((100 - p) / 100) + " = " + D(c1)) + " cm ; pour revenir à " + c + " cm : " + M(c + " : " + D(c1) + " = " + D(v)) + ".",
      { ctx: "retour", guide: [GS("Côté après la réduction (en cm) ?", c1, M(c + " \\cdot " + D((100 - p) / 100) + " = " + D(c1)) + " cm."), GS("Rapport pour revenir à " + c + " cm ?", v, M(c + " : " + D(c1) + " = " + D(v)) + ".")],
        traps: [TR(r6(1 + p / 100), "Le rapport se calcule sur le côté RÉDUIT (" + D(c1) + " cm), pas sur le côté de départ."), TR(r6((100 - p) / 100), "Ce rapport-là réduit : pour revenir, on agrandit.")] }); };
  add("agrand", 1, [B("agrand", 1, /photocopie/, "facteur"), B("agrand", 1, /rectangle de/, "facteur-rect"), B("agrand", 1, /photo de/, "facteur-frac"), B("agrand", 2, /agrandit une photo/, "photo"), angleConserve]);
  add("agrand", 2, [B("agrand", 2, /agrandit une photo/, "photo"), B("agrand", 2, /triangle de côtés/, "triangle"), B("agrand", 2, /moitié/, "perim-moitie"), photocopieuse, perimK]);
  add("agrand", 3, [B("agrand", 3, /transforme un plan/, "segment"), B("agrand", 3, /chaque longueur est multipliée/, "frac"), B("agrand", 3, /figure réduite/, "reduit"), retourK, perimK]);
  T10.agrand = [["Trouver le rapport d'agrandissement ou de réduction", ["facteur", "facteur-rect", "facteur-frac", "photocopieuse", "retour"]], ["Calculer une longueur agrandie ou réduite", ["photo", "triangle", "segment", "frac", "reduit"]], ["Ce qui change, ce qui ne change pas (périmètre, angles)", ["perim-moitie", "angle", "perimetre"]]];
  C10L.agrand = ["Trouver le rapport, nouvelle longueur, angles conservés", "Photo, triangle, photocopieuse, périmètre", "Segment transformé, rapport fraction, revenir au format"];
  // ---- rotation (10ES3.01, 10ES3.02) ----
  const grandeRoue = () => { const n = pk([12, 16, 18, 20, 24, 30, 36]), a = 360 / n;
    if (R.rand() < 0.5) { const k = R.int(2, n / 2 - 1); return Qv("Une grande roue porte " + M(n) + " cabines régulièrement espacées, numérotées de 1 à " + n + " dans le sens de rotation. La roue tourne de " + M(D(k * a) + "°") + ". À la place de quelle cabine se trouve maintenant la cabine 1 ?", 1 + k,
      "Entre deux cabines voisines : " + M("360° : " + n + " = " + D(a) + "°") + " ; " + M(D(k * a) + " : " + D(a) + " = " + k) + " places : la cabine 1 est à la place de la cabine " + (1 + k) + ".",
      { ctx: "grande-roue", guide: [GS("Angle entre deux cabines voisines (en degrés) ?", a, M("360° : " + n + " = " + D(a) + "°") + "."), GS("De combien de places la roue a-t-elle tourné ?", k, M(D(k * a) + " : " + D(a) + " = " + k) + "."), GS("Numéro de la cabine ?", 1 + k, M("1 + " + k + " = " + (1 + k)) + ".")], traps: [TR(k, "La roue a tourné de " + k + " places ; la cabine 1 arrive à la place n° " + (1 + k) + ".")] }); }
    const m = R.int(n / 2 + 1, n - 1);
    return Qv("Une grande roue porte " + M(n) + " cabines régulièrement espacées, numérotées de 1 à " + n + " dans le sens de rotation. De quel angle la roue a-t-elle tourné quand la cabine 1 arrive à la place de la cabine " + m + " (en degrés) ?", r6((m - 1) * a),
      M("360° : " + n + " = " + D(a) + "°") + " entre deux cabines ; de la place 1 à la place " + m + " : " + (m - 1) + " intervalles, " + M((m - 1) + " \\cdot " + D(a) + "° = " + D((m - 1) * a) + "°") + ".",
      { ctx: "grande-roue", guide: [GS("Angle entre deux cabines voisines (en degrés) ?", a, M("360° : " + n + " = " + D(a) + "°") + "."), GS("Angle de rotation (en degrés) ?", r6((m - 1) * a), M((m - 1) + " \\cdot " + D(a) + "° = " + D((m - 1) * a) + "°") + ".")], traps: [TR(r6(m * a), "De la cabine 1 à la cabine " + m + ", il y a " + (m - 1) + " intervalles (pas " + m + ").")] }); };
  const ROT = [["la rotation de centre " + M("O") + " de 90° dans le sens inverse des aiguilles d'une montre", ([x, y]) => [-y, x]], ["la rotation de centre " + M("O") + " de 90° dans le sens des aiguilles d'une montre", ([x, y]) => [y, -x]], ["la rotation de centre " + M("O") + " de 180° (demi-tour)", ([x, y]) => [-x, -y]], ["la symétrie d'axe " + M("Ox") + " (axe des abscisses)", ([x, y]) => [x, -y]]];
  const ptT = (L, [x, y]) => M(L + "(" + x + " \\,;\\, " + y + ")");
  const identifier = () => { let a, b; do { a = pk([-5, -4, -3, -2, 2, 3, 4, 5]); b = pk([-5, -4, -3, -2, 2, 3, 4, 5]); } while (Math.abs(a) === Math.abs(b)); const k = R.int(0, 2), im = ROT[k][1]([a, b]);
    return QC("Le point " + ptT("A", [a, b]) + " a pour image " + ptT("A'", im) + ". Quelle transformation a-t-on appliquée ?", [[ROT[k][0], ""]].concat(ROT.filter((_, j) => j !== k).map((r) => [r[0], "Celle-ci envoie " + M("A") + " sur " + ptT("", r[1]([a, b])) + "."])),
      "Règles : quart de tour sens inverse " + M("(x \\,;\\, y) \\to (-y \\,;\\, x)") + ", sens des aiguilles " + M("(x \\,;\\, y) \\to (y \\,;\\, -x)") + ", demi-tour " + M("(x \\,;\\, y) \\to (-x \\,;\\, -y)") + ". Ici : " + ROT[k][0] + ".", "identifier"); };
  const erreurSens = () => { let a, b; do { a = pk([-5, -4, -3, -2, 2, 3, 4, 5]); b = pk([-5, -4, -3, -2, 2, 3, 4, 5]); } while (Math.abs(a) === Math.abs(b)); const w = RICHU.who(), got = [b, -a];
    return QC(w.n + " fait tourner " + ptT("A", [a, b]) + " d'un quart de tour (90°) autour de " + M("O") + ", dans le sens inverse des aiguilles d'une montre, et trouve " + ptT("A'", got) + ". Qu'a-t-" + w.il + " fait en réalité ?", [["Un quart de tour dans le sens des aiguilles d'une montre.", ""], ["Un demi-tour.", "Le demi-tour donnerait " + ptT("", [-a, -b]) + "."], ["Rien de faux : c'est la bonne image.", "Sens inverse des aiguilles : " + M("(x \\,;\\, y) \\to (-y \\,;\\, x)") + ", ce qui donne " + ptT("", [-b, a]) + "."], ["Une symétrie d'axe " + M("Ox") + ".", "La symétrie d'axe " + M("Ox") + " donnerait " + ptT("", [a, -b]) + "."]],
      w.n + " a appliqué " + M("(x \\,;\\, y) \\to (y \\,;\\, -x)") + " : c'est le quart de tour dans le sens des aiguilles d'une montre. Dans le sens inverse : " + M("(x \\,;\\, y) \\to (-y \\,;\\, x)") + ", d'où " + ptT("A'", [-b, a]) + ".", "erreur-sens"); };
  add("rotation", 1, [B("rotation", 1, /En \d+ minutes/, "minutes"), B("rotation", 1, /grande aiguille/, "aiguille"), B("rotation", 1, /petite aiguille/, "petite"), B("rotation", 2, /polygone régulier/, "polygone"), Bp("rotation", 3, (q) => /180°/.test(q.q), "rot180")]);
  add("rotation", 2, [B("rotation", 2, /polygone régulier/, "polygone"), B("rotation", 2, /étoile/, "etoile"), B("rotation", 2, /éolienne/, "eolienne"), grandeRoue, identifier, Bp("rotation", 3, (q) => /180°/.test(q.q), "rot180")]);
  add("rotation", 3, [Bp("rotation", 3, (q) => /90°/.test(q.q), "rot90"), old("rotation", 3, ["v27-rot-demi"]), old("rotation", 3, ["v27-rot-horaire"]), identifier, erreurSens, grandeRoue]);
  T10.rotation = [["Angle d'une rotation (horloge, grande roue)", ["minutes", "aiguille", "petite", "grande-roue"]], ["Rotations qui superposent une figure à elle-même", ["polygone", "etoile", "eolienne"]], ["Image d'un point (quart de tour, demi-tour)", ["rot90", "rot180", "v27-rot-demi", "v27-rot-horaire"]], ["Reconnaître une rotation (centre, angle, sens)", ["identifier", "erreur-sens"]]];
  C10L.rotation = ["Angle d'une aiguille, polygone, demi-tour", "Étoiles, éoliennes, grande roue, reconnaître", "Quart de tour, autre centre, sens de rotation"];
  // ---- isom (chapitre 13, reprise de 9e et composition) : formes existantes ----
  add("isom", 1, [old("isom", 1, ["nom3"]), old("isom", 1, ["translation-image"]), old("isom", 1, ["conserve-angle"]), old("isom", 1, ["conserve-perimetre"])]);
  add("isom", 2, [old("isom", 2, ["nom4", "laquelle"]), old("isom", 2, ["axe"]), old("isom", 2, ["centre"]), old("isom", 1, ["conserve-angle", "conserve-perimetre"])]);
  add("isom", 3, [old("isom", 3, ["compose-point"]), old("isom", 3, ["deux-axes", "deux-centres"]), old("isom", 3, ["compose-nom"]), old("isom", 2, ["centre", "axe"])]);
  T10.isom = [["Reconnaître une isométrie", ["nom3", "nom4", "laquelle", "compose-nom"]], ["Propriétés conservées", ["conserve-angle", "conserve-perimetre"]], ["Images, axe, centre", ["translation-image", "axe", "centre"]], ["Enchaîner deux isométries", ["compose-point", "deux-axes", "deux-centres"]]];
  C10L.isom = ["Reconnaître, translation, propriétés conservées", "Quatre isométries, axe, centre", "Deux isométries à la suite"];

  // ===================== 10e · 14. Diagrammes (10DO1.01–04 ; diagr) =====================
  const CATS = [["Sport favori", "élèves", ["Foot", "Ski", "Nage", "Judo", "Danse"]], ["Moyen de transport", "élèves", ["Bus", "Vélo", "Pied", "Train", "Auto"]], ["Livres empruntés", "livres", ["Janv.", "Févr.", "Mars", "Avril", "Mai"]], ["Animal préféré", "élèves", ["Chat", "Chien", "Lapin", "Oiseau", "Poisson"]]];
  const barres = (lv) => () => { const [ti, un, labs] = pk(CATS), n = pk([4, 5]); let vs = null; for (let t = 0; t < 300; t++) { const c = Array.from({ length: n }, () => 5 * R.int(1, 9)); if (Math.max(...c) >= 25 && new Set(c).size === n && !(lv > 1 && (100 * c[0]) % c.reduce((s, v) => s + v, 0) !== 0)) { vs = c; break; } } if (!vs) return null;
    const L = labs.slice(0, n), tot = vs.reduce((s, v) => s + v, 0), fig = RICHU.bars(L, vs, un), k = R.int(0, 2);
    const intro = "Le diagramme en barres donne : " + ti.toLowerCase() + " (en " + un + "). ";
    if (lv > 1) { const v = (100 * vs[0]) / tot; return Qv(intro + "Quel pourcentage du total représente « " + L[0] + " » ?", v, "Total : " + M(vs.join(" + ") + " = " + tot) + " ; " + M("\\frac{" + vs[0] + "}{" + tot + "} = " + D(v / 100)) + " = " + pct(v) + ".",
      { ctx: "barres-lire", fig, guide: [GS("Valeur lue pour « " + L[0] + " » ?", vs[0], M(vs[0]) + "."), GS("Total ?", tot, M(vs.join(" + ") + " = " + tot) + "."), GS("Pourcentage ?", v, M(vs[0] + " : " + tot + " \\cdot 100 = " + D(v)) + " %.")], traps: [TR(vs[0], "C'est la valeur lue ; on demande la part en % du total.")] }); }
    if (k === 0) return Qv(intro + "Quel est le total ?", tot, "On lit " + M(vs.join(" ; ")) + " ; total " + M(vs.join(" + ") + " = " + tot) + ".", { ctx: "barres-lire", fig, guide: [GS("Total ?", tot, M(vs.join(" + ") + " = " + tot) + ".")], traps: [TR(Math.max(...vs), "C'est la plus grande barre ; on demande la somme de toutes les barres.")] });
    let i = vs.indexOf(Math.max(...vs)), j = vs.indexOf(Math.min(...vs));
    return Qv(intro + "Combien de " + un + " de plus pour « " + L[i] + " » que pour « " + L[j] + " » ?", vs[i] - vs[j], M(vs[i] + " - " + vs[j] + " = " + (vs[i] - vs[j])) + ".",
      { ctx: "barres-lire", fig, guide: [GS("Valeur de « " + L[i] + " » ?", vs[i], M(vs[i]) + "."), GS("Valeur de « " + L[j] + " » ?", vs[j], M(vs[j]) + "."), GS("Différence ?", vs[i] - vs[j], M(vs[i] + " - " + vs[j] + " = " + (vs[i] - vs[j])) + ".")], traps: [TR(vs[i] + vs[j], "On demande l'écart (une soustraction).")] }); };
  const PIES = [[["Bus", 120], ["Vélo", 90], ["Pied", 60], ["Auto", 90]], [["Foot", 150], ["Ski", 90], ["Nage", 60], ["Judo", 60]], [["Chat", 135], ["Chien", 90], ["Lapin", 45], ["Autre", 90]], [["Rap", 108], ["Pop", 144], ["Rock", 72], ["Jazz", 36]]];
  const circLire = () => { const P = pk(PIES), N = pk([36, 72, 120, 180, 240].filter((n) => P.every(([, a]) => (n * a) % 360 === 0))), i = R.int(0, 3), [lab, a] = P[i], v = (N * a) / 360, asPct = R.rand() < 0.4 && (a * 100) % 360 === 0;
    const fig = RICHU.pie(P.map(([l, x]) => [l + " " + x + "°", x]));
    if (asPct) { const p = (a * 100) / 360; return Qv("Le diagramme circulaire représente les réponses à un sondage. Quel pourcentage des personnes a répondu « " + lab + " » ?", p, M("\\frac{" + a + "}{360} = " + D(p / 100)) + " = " + pct(p) + ".", { ctx: "circulaire-lire", fig, guide: [GS("Angle du secteur « " + lab + " » ?", a, M(a + "°") + "."), GS("Pourcentage ?", p, M(a + " : 360 \\cdot 100 = " + D(p)) + " %.")], traps: [TR(a, "C'est l'angle ; la part vaut angle : 360°.")] }); }
    return Qv("Le diagramme circulaire représente les réponses de " + M(N) + " personnes à un sondage. Combien de personnes ont répondu « " + lab + " » ?", v, M("\\frac{" + a + "}{360} \\cdot " + N + " = " + v) + " personnes.",
      { ctx: "circulaire-lire", fig, guide: [GS("Fraction du disque pour « " + lab + " » ?", r6(a / 360), M("\\frac{" + a + "}{360} = " + F(a, 360)) + "."), GS("Nombre de personnes ?", v, M(F(a, 360) + " \\cdot " + N + " = " + v) + ".")], traps: [TR(a, "C'est l'angle du secteur, pas le nombre de personnes."), TR(r6((a / 100) * N), "Le disque entier vaut 360°, pas 100.")] }); };
  const circReste = () => { const P = pk(PIES), N = pk([36, 72, 120, 180, 240].filter((n) => P.every(([, a]) => (n * a) % 360 === 0))), i = R.int(0, 3), [lab, a] = P[i], v = (N * a) / 360;
    const fig = RICHU.pie(P.map(([l, x], j) => [l + (j === i ? " ?" : " " + x + "°"), x])), others = P.filter((_, j) => j !== i);
    return Qv("Ce diagramme circulaire représente les réponses de " + M(N) + " élèves. L'angle du secteur « " + lab + " » n'est pas indiqué. Combien d'élèves ont répondu « " + lab + " » ?", v,
      "Angle manquant : " + M("360° - " + others.map(([, x]) => x + "°").join(" - ") + " = " + a + "°") + " ; " + M("\\frac{" + a + "}{360} \\cdot " + N + " = " + v) + " élèves.",
      { ctx: "circulaire-reste", fig, guide: [GS("Angle du secteur « " + lab + " » (en degrés) ?", a, M("360° - " + others.map(([, x]) => x + "°").join(" - ") + " = " + a + "°") + "."), GS("Nombre d'élèves ?", v, M("\\frac{" + a + "}{360} \\cdot " + N + " = " + v) + ".")],
        traps: [TR(a, "C'est l'angle ; convertis-le en nombre d'élèves."), TR(r6((N * (360 - a)) / 360), "Ça, ce sont les élèves des autres secteurs.")] }); };
  const barresHauteur = (lv) => () => { if (lv === 1) { const k = pk([2, 4, 5, 10, 20]), v = k * pk([1.5, 2.5, 3, 3.5, 4, 4.5, 6, 7.5]), h = r6(v / k); if (!Number.isInteger(v)) return null;
      return Qv("Pour un diagramme en barres, on choisit l'échelle : 1 cm représente " + M(k) + " élèves. Quelle hauteur faut-il donner à la barre de " + M(v) + " élèves (en cm) ?", h, M(v + " : " + k + " = " + D(h)) + " cm.",
        { ctx: "barres-hauteur", guide: [GS("Hauteur (en cm) ?", h, M(v + " : " + k + " = " + D(h)) + " cm.")], traps: [TR(v * k, "1 cm pour " + k + " élèves : on DIVISE le nombre d'élèves par " + k + "."), TR(v, "Il faut tenir compte de l'échelle (1 cm pour " + k + " élèves).")] }); }
    let h1, v1, v2, h2, k = 0; for (let t = 0; t < 60 && !k; t++) { h1 = pk([2, 2.5, 3, 4, 4.5, 6]); v1 = pk([30, 40, 45, 60, 80, 90]); const kk = v1 / h1; v2 = pk([25, 35, 50, 65, 75, 110, 130]); h2 = r6(v2 / kk); if (Number.isInteger(kk) && Number.isInteger(r6(h2 * 10)) && v2 !== v1) k = kk; } if (!k) return null;
    return Qv("Sur un diagramme en barres, la barre « mars » mesure " + M(D(h1)) + " cm et représente " + M(v1) + " livres. Quelle hauteur faut-il donner à la barre « avril », qui représente " + M(v2) + " livres (en cm) ?", h2,
      "1 cm représente " + M(v1 + " : " + D(h1) + " = " + D(v1 / h1)) + " livres ; " + M(v2 + " : " + D(v1 / h1) + " = " + D(h2)) + " cm.",
      { ctx: "barres-hauteur", guide: [GS("Combien de livres pour 1 cm ?", r6(v1 / h1), M(v1 + " : " + D(h1) + " = " + D(v1 / h1)) + "."), GS("Hauteur de la barre « avril » (en cm) ?", h2, M(v2 + " : " + D(v1 / h1) + " = " + D(h2)) + " cm.")],
        traps: [TR(r6(h1 + (v2 - v1)), "Les hauteurs sont proportionnelles aux valeurs : on ne fait pas une différence."), TR(r6((v2 * h1 * h1) / v1), "Divise " + v2 + " par le nombre de livres représentés par 1 cm.")] }); };
  const moyDiag = () => { const [qui, ti, xs] = pk([["élèves d'une classe", "le nombre de frères et sœurs", [0, 1, 2, 3, 4]], ["matchs d'une équipe de football", "le nombre de buts marqués", [0, 1, 2, 3, 4]], ["élèves d'une classe", "la note obtenue au test", [3, 4, 5, 6]]]); let ef = null, n, s;
    for (let t = 0; t < 200 && !ef; t++) { const c = xs.map(() => 2 * R.int(1, 6)); n = c.reduce((a, b) => a + b, 0); s = xs.reduce((a, x, i) => a + x * c[i], 0); if (n >= 12 && n <= 30 && !Number.isInteger(s / n)) ef = c; } if (!ef) return null;
    const m = s / n, mr = Math.round(m * 10) / 10, fig = RICHU.bars(xs.map(String), ef, "effectif");
    return Qv("Le diagramme donne la répartition des " + qui + " selon " + ti + ". Calcule la moyenne (au dixième).", mr,
      "Effectif total : " + M(ef.join(" + ") + " = " + n) + " ; somme : " + M(xs.map((x, i) => x + " \\cdot " + ef[i]).join(" + ") + " = " + s) + " ; moyenne " + M(s + " : " + n + " \\approx " + D(mr)) + ".",
      { ctx: "moyenne-diagramme", fig, round: 0.1, guide: [GS("Effectif total ?", n, M(ef.join(" + ") + " = " + n) + "."), GS("Somme des valeurs (chaque valeur × son effectif) ?", s, M(xs.map((x, i) => x + " \\cdot " + ef[i]).join(" + ") + " = " + s) + "."), GS("Moyenne (au dixième) ?", mr, M(s + " : " + n + " \\approx " + D(mr)) + ".", 0.1)],
        traps: [TR(r6(xs.reduce((a, b) => a + b, 0) / xs.length), "Chaque valeur compte autant de fois que son effectif (moyenne pondérée)."), TR(Math.round((n / xs.length) * 10) / 10, "Ça, c'est l'effectif moyen par barre, pas la moyenne des valeurs.")] }); };
  const moyAtteindre = () => { let k, m1, m2, x, ok = false; for (let t = 0; t < 80 && !ok; t++) { k = R.int(2, 4); m1 = pk([3.5, 4, 4.5, 4.25, 5]); m2 = r6(m1 + pk([0.25, 0.5])); x = r6((k + 1) * m2 - k * m1); ok = x <= 6 && x >= 3 && Number.isInteger(x * 2); } if (!ok) return null;
    const w = RICHU.who();
    return Qv("Après " + k + " tests, " + w.n + " a une moyenne de " + M(D(m1)) + ". Quelle note doit-" + w.il + " obtenir au " + (k + 1) + "e test pour avoir une moyenne de " + M(D(m2)) + " ?", x,
      "Somme actuelle : " + M(k + " \\cdot " + D(m1) + " = " + D(k * m1)) + " ; somme voulue : " + M((k + 1) + " \\cdot " + D(m2) + " = " + D((k + 1) * m2)) + " ; note : " + M(D((k + 1) * m2) + " - " + D(k * m1) + " = " + D(x)) + ".",
      { ctx: "moyenne-a-atteindre", guide: [GS("Somme des " + k + " notes ?", r6(k * m1), M(k + " \\cdot " + D(m1) + " = " + D(k * m1)) + "."), GS("Somme nécessaire avec " + (k + 1) + " notes ?", r6((k + 1) * m2), M((k + 1) + " \\cdot " + D(m2) + " = " + D((k + 1) * m2)) + "."), GS("Note à obtenir ?", x, M(D((k + 1) * m2) + " - " + D(k * m1) + " = " + D(x)) + ".")],
        traps: [TR(m2, "Il faut une note plus haute que la moyenne visée pour la faire monter."), TR(r6(2 * m2 - m1), "Les " + k + " premières notes comptent " + k + " fois : passe par les sommes.")] }); };
  /* 07.12 (/contenu, vision par compétence : 10DO1.04 « réaliser un diagramme en barres » n'avait qu'une forme) : choisir l'échelle */
  const barresEchelle = () => { const H = pk([10, 12, 15, 18]), m = R.int(41, 190), k = Math.ceil(m / H), w = pk(["élèves", "visiteurs", "livres", "billets"]); if (m % H === 0) return null;
    return Qv("Pour un diagramme en barres, la plus grande valeur est " + M(m) + " " + w + " et la feuille permet des barres de " + M(H) + " cm au plus. On choisit l'échelle « 1 cm pour " + M("k") + " " + w + " », avec " + M("k") + " entier le plus petit possible. Que vaut " + M("k") + " ?", k,
      M(m + " : " + H + " \\approx " + D(r6(Math.round((m / H) * 100) / 100))) + " : avec " + M(k - 1) + " " + w + " par cm, la barre dépasserait " + M(H) + " cm ; avec " + M(k) + ", elle mesure " + M(D(r6(Math.round((m / k) * 10) / 10))) + " cm environ. Donc " + M("k = " + k) + ".",
      { ctx: "barres-echelle", guide: [GS("Hauteur de la barre de " + M(m) + " avec 1 cm pour " + M(k - 1) + " " + w + " (au dixième) ?", r6(Math.round((m / (k - 1)) * 10) / 10), "Trop haut : plus de " + H + " cm.", 0.1), GS(M("k") + " ?", k, M(k) + ".")],
        traps: [TR(k - 1, "Avec " + (k - 1) + " " + w + " par cm, la barre mesurerait plus de " + H + " cm."), TR(Math.floor(m / H), "Arrondi vers le bas : la barre dépasserait " + H + " cm. On arrondit vers le HAUT.")] }); };
  add("diagr", 1, [B("diagr", 1, /Calcule la moyenne/, "moyenne"), old("diagr", 1, ["v27-moy-somme"]), old("diagr", 1, ["v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut"]), barres(1), B("diagr", 2, /élèves interrogés|Dans une classe de/, "angle"), barresHauteur(1)]);
  add("diagr", 2, [barresEchelle, B("diagr", 2, /élèves interrogés|Dans une classe de/, "angle"), B("diagr", 2, /un secteur mesure/, "secteur-effectif"), B("diagr", 2, /catégorie représente/, "pct-angle"), barresHauteur(2), circLire, moyAtteindre]);
  add("diagr", 3, [B("diagr", 3, /Notes d'un test/, "notes"), moyDiag, circReste, barres(2), barresHauteur(2), moyAtteindre]);
  T10.diagr = [["Lire et interpréter un diagramme (barres, circulaire)", ["barres-lire", "circulaire-lire"]], ["Réaliser un diagramme circulaire (angles des secteurs)", ["angle", "secteur-effectif", "pct-angle", "circulaire-reste"]], ["Réaliser un diagramme en barres (échelle, hauteur)", ["barres-hauteur", "barres-echelle"]], ["Moyenne (simple, pondérée, à atteindre)", ["moyenne", "v27-moy-somme", "v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut", "notes", "moyenne-diagramme", "moyenne-a-atteindre"]]];
  C10L.diagr = ["Moyenne, lire un diagramme en barres, angle d'un secteur", "Secteurs, hauteur d'une barre, diagramme circulaire lu, moyenne à atteindre", "Moyenne pondérée lue, secteur manquant, part en %"];

  //@@SUITE@@

  /*@@REF10@@*/
  /* généré par tools/ref_co.py (LIENS10, FORMES10) : rattachements de 10e propres au paquet 10s */
  if (typeof REF_CO !== "undefined") { Object.assign(REF_CO.q, {"10FA3.01":["echelle"],"10FA3.02":["pctvar"],"10FA3.03":["pctvar"],"10FA3.04":["pente"],"10FA3.05":["prop"],"10FA4.01":["repere"],"10FA4.02":["tabval"],"10FA4.03":["affine"],"10FA4.04":["tabval"],"10FA4.05":["fctlec"],"10ES2.01":["polyreg","angtri@3"],"10ES2.02":["polyreg"],"10ES3.01":["rotation"],"10ES3.02":["rotation"],"10ES3.03":["agrand"],"10DO1.01":["diagr"],"10DO1.02":["diagr"],"10DO1.03":["diagr"],"10DO1.04":["diagr"]});
    Object.assign(REF_CO.f, {"10FA3.02":{"pctvar":["hausse","baisse","coefficient","quotidien","tva-tva","taux","affaire"]},"10FA3.03":{"pctvar":["avant-hausse","avant-baisse","tva-ht","depart2","erreur","successives","retour"]},"10FA4.02":{"tabval":["affine","carre","second-degre","produit","location","tableau","antecedent","lire-image","lire-antecedent","tableau-lu","deux-antecedents","prolonger","antecedent-hors"]},"10FA4.03":{"affine":["type","tracer","graphe","pente-fraction","expression-lue","expression-fraction","image","b-lu","image-lue"]},"10FA4.04":{"tabval":["ax2","ax2-neg","ax2-ante","carre"]},"10ES2.02":{"polyreg":["construire","centre","centre-nom"]},"10ES3.01":{"rotation":["rot90","rot180","v27-rot-demi","v27-rot-horaire"]},"10ES3.02":{"rotation":["minutes","aiguille","petite","grande-roue","polygone","etoile","eolienne","identifier","erreur-sens"]},"10DO1.01":{"diagr":["moyenne","v27-moy-somme","v27-moy-lecture","v27-moy-vélo","v27-moy-saut","notes","moyenne-diagramme","moyenne-a-atteindre","barres-lire"]},"10DO1.02":{"diagr":["barres-lire","circulaire-lire","moyenne-diagramme"]},"10DO1.03":{"diagr":["angle","secteur-effectif","pct-angle","circulaire-reste"]},"10DO1.04":{"diagr":["barres-hauteur","barres-lire","barres-echelle"]},"10ES2.01":{"angtri":["polygone","nb-cotes"],"polyreg":["centre","centre-nom","roue","interieur","somme","deduction","n-interieur","n-centre","n-somme","pavage","possible","aire-apotheme"]},"10FA4.05":{"fctlec":["reco-tableau","reco-situation","reco-graphe","coef-graphe","vrai-prop","tab-prop"]}}); }
  /*@@FIN REF10@@*/

  // ===================== installation =====================
  for (const id of Object.keys(L10)) for (const lv of [1, 2, 3]) { const f = () => L10[id][lv](); f.co = [10]; f.only = true; f.d10 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof10 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 10); };
  const getter = (O, id, v10) => { if (!O) return; const d = Object.getOwnPropertyDescriptor(O, id), get0 = d && d.get, v0 = d && !d.get ? d.value : undefined;
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof10() ? v10 : get0 ? get0() : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T10)) { if (typeof TECH !== "undefined") getter(TECH, id, T10[id]); if (typeof COMPS !== "undefined" && C10L[id]) getter(COMPS, id, C10L[id]); }
})();
