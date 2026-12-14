// Chantier 11e · 7. Angles (18.11, lot suivant du plan de cheminement) : une seule source pour angles (types d'angles,
// opposés par le sommet, correspondants, alternes-internes, angle inscrit et angle au centre) et cercthales (cercle de
// Thalès, tangente). Même standard que ch11_gm.js : au moins 3 formes par niveau, pas à pas, erreurs typiques, ctx,
// figures ; défis en plusieurs étapes. Pas de leçon active nouvelle (règle du 18.11 : stabiliser la manipulation d'abord).
(function () {
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(t.v) && seen.add(t.v)); };
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; if (o.shownOk) x.shownOk = true; if (o.hint) x.hint = o.hint; /* 04.12 : indice propre à la forme (il était perdu) */ return x; };
  const TR = TRAP;
  const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
  const deg = (v) => M(v + "°");
  const TRIP = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];

  // Deux droites parallèles (d₁ en bas, d₂ en haut) coupées par une sécante d'angle a avec la direction des parallèles.
  // Régions autour d'une intersection (sens trigonométrique depuis la droite) : 1 = droite→sécante haut (a),
  // 2 = sécante haut→gauche (180 − a), 3 = gauche→sécante bas (a), 4 = sécante bas→droite (180 − a).
  // marks : [[point (0 = sur d₁, 1 = sur d₂), région, étiquette], …]. one = true : une seule droite (angles en un point).
  const par = (a, marks, one) => {
    const t = (a * Math.PI) / 180, d = [Math.cos(t), Math.sin(t)], h = 3.2, /* 25.11 : 2,4 → 3,2, étiquettes des deux angles entre les parallèles moins serrées (robot : « 68° » à 17 px du « ? ») */ I = [[0, 0], [h / Math.tan(t), h]];
    /* 30.11 (robot, angles-1-fov) : petit angle (32°) → la sécante coupait d₂ à x ≈ 5,1, au bout du trait (5,2) : le côté
       droit de l'angle marqué en d₂ n'était pas tracé. Les parallèles dépassent maintenant chaque intersection d'au moins 2,6. */
    const xL = Math.min(-4, I[1][0] - 2.6), xR = Math.max(5.2, I[1][0] + 2.6);
    const g = GEO().add([xL, -1.8], [xR, h + 1.8]);
    g.seg([xL, 0], [xR, 0]); if (!one) g.seg([xL, h], [xR, h]);
    g.seg([I[0][0] - 2 * d[0], I[0][1] - 2 * d[1]], [I[one ? 0 : 1][0] + 2 * d[0], I[one ? 0 : 1][1] + 2 * d[1]]);
    if (!one) g.text([xL + 0.4, 0], "d₁", 0, -6).text([xL + 0.4, h], "d₂", 0, -6);
    marks.forEach(([k, r, lab]) => { const V = I[k], R0 = [V[0] + 2, V[1]], U = [V[0] + d[0], V[1] + d[1]], L0 = [V[0] - 2, V[1]], D0 = [V[0] - d[0], V[1] - d[1]];
      const [A, B] = [[R0, U], [U, L0], [L0, D0], [D0, R0]][r - 1]; g.angle(V, A, B, lab, { r: 18 + 4 * k }); });
    return g.svg(one ? "deux droites sécantes" : "droites parallèles coupées par une sécante");
  };
  const rv = (a, r) => (r % 2 ? a : 180 - a); // mesure de la région r

  // ===================== angles =====================
  /* 30.11 (« prêt pour le test » 11e, chapitre 7) : les NIVEAUX règlent la DIFFICULTÉ (nombre de propriétés enchaînées),
     chaque niveau mélange les techniques (TECH.angles, plus bas). Étalon : l'évaluation « Angles » de 11e de l'enseignant
     (« Détermine la mesure de tous les angles indiqués », figures dans un cercle de centre O, chaînes de 3–4 angles) et son
     champ (adjacents / complémentaires / supplémentaires ; opposés, correspondants, alternes-internes ; somme des angles du
     triangle ; angle inscrit et au centre ; citer la propriété), MER 11e ES2–ES25 (chaînons logiques, parallèles ?,
     quadrilatère inscrit, déductions dans un cercle). Avant : N1 = complément / opposés (automatismes de 9e), N2 = parallèles
     et cercle, N3 = équations (une technique par niveau). Toutes les figures sont construites à partir des valeurs : fidèles. */
  /* 26.11 (revue p6, n° 13 : étiquette « (1x + 29)° ») : coefficient 1 omis */
  const cq = (k) => (k === 1 ? "" : k);
  const ex = (p, s) => p + "x" + (s < 0 ? " - " + -s : " + " + s), exU = (p, s) => p + "x" + (s < 0 ? " − " + -s : " + " + s);
  const rad = (d) => (d * Math.PI) / 180;
  const OC = "Le point " + M("O") + " est le centre du cercle. ";
  // Figure dans un cercle de centre O (rayon 1) : pos = { A: position en degrés, … } (noms d'une lettre), segs = ["AB", "OA", …],
  // marks = [[sommet, côté 1, côté 2, étiquette, rayon?], …]. Le « O » se place dans le plus grand espace libre autour du centre.
  const circ = (pos, segs, marks, o = {}) => {
    const g = GEO().circle([0, 0], 1, "f-soft");
    Object.entries(pos).forEach(([n, a]) => g.pt(n, Math.cos(rad(a)), Math.sin(rad(a))));
    const fromO = segs.filter((s) => s.includes("O")).map((s) => pos[s.replace("O", "")]).filter((a) => a != null).map((a) => ((a % 360) + 360) % 360).sort((a, b) => a - b);
    g.pt("O", 0, 0, false).dot("O");
    let best = o.olab != null ? o.olab : 90;
    if (fromO.length && o.olab == null) { let gap = -1; fromO.forEach((a, i) => { const b = i + 1 < fromO.length ? fromO[i + 1] : fromO[0] + 360; if (b - a > gap) { gap = b - a; best = a + (b - a) / 2; } }); }
    segs.forEach((s) => g.seg(s[0], s[1], o.dash && o.dash.includes(s) ? { dash: true } : {}));
    (o.right || []).forEach(([v, a, b]) => g.right(v, a, b));
    marks.forEach(([v, a, b, lab, r]) => g.angle(v, a, b, lab, { r: r || (v === "O" ? 16 : 22) }));
    g.raw((T) => T.txt(T.X([0, 0]) + 15 * Math.cos(rad(best)), T.Y([0, 0]) - 15 * Math.sin(rad(best)) + 5, "O"));
    return g.svg(o.label || "cercle de centre O", 300, 230, "f-halo"); /* 230 px de haut : étiquettes d'angles moins serrées que dans 200 */
  };
  // Triangle ABC de base [BC] horizontale (angles b en B, c en C) ; h = true : parallèle à (BC) passant par A (points L, K).
  const triBC = (b, c, marks, h) => {
    const a = 180 - b - c, BA = (3 * Math.sin(rad(c))) / Math.sin(rad(a)), A = [BA * Math.cos(rad(b)), BA * Math.sin(rad(b))];
    const g = GEO().pt("B", 0, 0).pt("C", 3, 0).pt("A", ...A).poly(["A", "B", "C"]);
    if (h === "ext") g.pt("D", 4.6, 0).seg("C", "D");
    else if (h) g.pt("L", A[0] - 1.7, A[1], false).pt("K", A[0] + 1.7, A[1], false).seg("L", "K").text([A[0] + 1.75, A[1]], "h", 8, 4);
    marks.forEach(([v, p, q, lab, r]) => g.angle(v, p, q, lab, { r: r || 22 }));
    return g.svg(h === "ext" ? "triangle et angle extérieur" : h ? "triangle et parallèle à la base" : "triangle");
  };
  // Deux droites coupées par une sécante, la seconde tournée de tilt degrés (tilt = 0 : parallèles). Régions comme par().
  const par2 = (a, tilt, marks) => {
    const t = rad(a), d = [Math.cos(t), Math.sin(t)], h = 3.2, I = [[0, 0], [h / Math.tan(t), h]], e = [Math.cos(rad(tilt)), Math.sin(rad(tilt))];
    const g = GEO().add([-4.4, -1.8], [I[1][0] + 4.4, h + 1.8]);
    g.seg([-4.4, 0], [Math.max(5.2, I[1][0] + 2.6), 0]);
    g.seg([I[1][0] - 4.4 * e[0], h - 4.4 * e[1]], [I[1][0] + 3.6 * e[0], h + 3.6 * e[1]]);
    g.seg([I[0][0] - 2 * d[0], I[0][1] - 2 * d[1]], [I[1][0] + 2 * d[0], I[1][1] + 2 * d[1]]);
    g.text([-4, 0], "d₁", 0, -6).text([I[1][0] - 4 * e[0], h - 4 * e[1]], "d₂", 0, -6);
    marks.forEach(([k, r, lab]) => { const V = I[k], dir = k ? e : [1, 0], R0 = [V[0] + 2 * dir[0], V[1] + 2 * dir[1]], L0 = [V[0] - 2 * dir[0], V[1] - 2 * dir[1]], U = [V[0] + d[0], V[1] + d[1]], D0 = [V[0] - d[0], V[1] - d[1]];
      const [A, B] = [[R0, U], [U, L0], [L0, D0], [D0, R0]][r - 1]; g.angle(V, A, B, lab, { r: 18 + 4 * k }); });
    return g.svg("deux droites coupées par une sécante");
  };
  // Question à choix numérotés (« Écris son numéro ») : opts = [[texte, juste?, pourquoi pas], …], déjà dans l'ordre affiché.
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv(q + opts.map((x, i) => "<br>(" + (i + 1) + ") " + x[0]).join("") + "<br>Écris son numéro.", k, "Réponse (" + k + ") : " + sol,
      { ctx: o.ctx, fig: o.fig, hint: o.hint, guide: o.guide || [GS("Numéro de la bonne réponse ?", k, "(" + k + ") : " + opts[k - 1][0] + ".")], traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, "(" + (i + 1) + ") : " + x[2]))).filter(Boolean) }), { choix: opts.length, shownOk: true }); };
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // Les propriétés à citer (11ES2.06 ; champ : « savoir citer la propriété utilisée ») : [nom, relation affichée, figure, contexte].
  const PROPS = {
    opp: ["angles opposés par le sommet", "α = β", () => par(R.int(30, 70), [[0, 1, "α"], [0, 3, "β"]], true), "Deux droites se coupent."],
    corr: ["angles correspondants (droites parallèles)", "α = β", () => { const r = pk([1, 2, 3, 4]); return par(R.int(35, 70), [[0, r, "α"], [1, r, "β"]]); }, "Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles."],
    alt: ["angles alternes-internes (droites parallèles)", "α = β", () => { const [r1, r2] = pk([[1, 3], [2, 4]]); return par(R.int(35, 70), [[0, r1, "α"], [1, r2, "β"]]); }, "Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles."],
    plat: ["angles adjacents qui forment un angle plat", "α + β = 180°", () => par(R.int(30, 70), [[0, 1, "α"], [0, 2, "β"]], true), "Deux droites se coupent."],
    insc: ["théorème de l'angle inscrit (angle au centre = double)", "β = 2α", () => FIG.circleAngles("β", "α"), "Les deux angles interceptent le même arc."],
    arc: ["angles inscrits qui interceptent le même arc", "α = β", () => { const c = R.int(50, 90); return circ({ A: 270 - c, B: 270 + c, M: 90 + R.int(-40, -15), N: 90 + R.int(15, 40) }, ["MA", "MB", "NA", "NB"], [["M", "A", "B", "α"], ["N", "A", "B", "β", 26]]); }, OC],
    iso: ["triangle isocèle (deux côtés sont des rayons)", "α = β", () => { const c = R.int(70, 130); return circ({ A: 270 - c / 2, B: 270 + c / 2 }, ["OA", "OB", "AB"], [["A", "B", "O", "α"], ["B", "O", "A", "β"]]); }, OC],
  };
  const propQ = (keys) => () => { const good = pk(keys), rel = PROPS[good][1], others = shuffle(Object.keys(PROPS).filter((k) => k !== good)).sort((x, y) => (PROPS[y][1] === rel) - (PROPS[x][1] === rel)).slice(0, 3),
      opts = shuffle([good, ...others]).map((k) => [PROPS[k][0], k === good, k === good ? "" : "ce n'est pas la bonne propriété : " + PROPS[k][0] + " ne concerne pas ces deux angles-là."]), [nm, , fig, txt] = PROPS[good];
    return choose(txt + " Quelle propriété permet d'écrire " + M(rel) + " ?", opts, "Ce sont des " + nm + " : " + M(rel) + ". On l'écrit entre parenthèses après le calcul, par exemple « " + M(rel) + " (" + nm + ") ».",
      { ctx: "propriete", fig: fig(), guide: [GS("Regarde où sont les deux angles : même sommet ? parallèles ? cercle ? Numéro de la bonne propriété ?", opts.findIndex((x) => x[1]) + 1, nm + ".")] }); };

  const ANG = {
    // NIVEAU 1 : une propriété, appliquée sur une figure (toutes les techniques du chapitre).
    1: [
      () => { const a = R.int(25, 75), opp = R.rand() < 0.5;
        return Qv("Deux droites se coupent. Un des angles mesure " + deg(a) + ". Combien mesure l'angle marqué « ? » (en degrés) ?", opp ? a : 180 - a,
          opp ? "Les deux angles sont opposés par le sommet : ils sont égaux, " + deg(a) + "." : "Les deux angles sont adjacents et forment un angle plat : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".",
          { ctx: opp ? "oppose" : "adjacent", shownOk: opp, fig: par(a, [[0, 1, a + "°"], [0, opp ? 3 : 2, "?"]], true), guide: [GS(opp ? "Les deux angles sont opposés par le sommet : ont-ils la même mesure ? Tape la mesure de « ? »." : "Les deux angles sont côte à côte sur une droite : quelle est leur somme ?", opp ? a : 180, opp ? "Oui : " + deg(a) + "." : "180° (angle plat)."), ...(opp ? [] : [GS("Mesure de « ? » ?", 180 - a, deg(180 - a) + ".")])],
            traps: [TR(opp ? 180 - a : a, opp ? "Ces deux angles sont opposés par le sommet (en face l'un de l'autre) : ils sont égaux." : "Ces angles sont adjacents sur une droite : ils sont supplémentaires (somme 180°).")] }); },
      // trois angles adjacents qui forment un angle plat (adjacents, supplémentaires)
      () => { let a, b; do { a = R.int(25, 80); b = R.int(25, 80); } while (180 - a - b < 25 || a === b);
        const u = [4 * Math.cos(rad(a)), 4 * Math.sin(rad(a))], v = [4 * Math.cos(rad(a + b)), 4 * Math.sin(rad(a + b))];
        const fig = GEO().pt("O", 0, 0, false).add([-4, 0], [4, 0], [0, 4]).seg([-4, 0], [4, 0]).seg("O", u).seg("O", v).angle("O", [4, 0], u, a + "°", { r: 22 }).angle("O", u, v, b + "°", { r: 28 }).angle("O", v, [-4, 0], "?", { r: 22 }).svg("trois angles adjacents sur une droite");
        return Qv("Trois angles adjacents forment un angle plat. Deux d'entre eux mesurent " + deg(a) + " et " + deg(b) + ". Combien mesure le troisième ?", 180 - a - b, "Les trois angles forment un angle plat : " + M("180° - " + a + "° - " + b + "° = " + (180 - a - b) + "°") + ".",
          { ctx: "plat-trois", fig, guide: [GS("Les trois angles ensemble forment un angle plat. Combien de degrés ?", 180, "180°."), GS(M("180° - " + a + "° - " + b + "°") + " = ?", 180 - a - b, deg(180 - a - b) + ".")],
            traps: [TR(90 - a - b > 0 ? 90 - a - b : 360 - a - b, "Un angle plat mesure 180°."), TR(180 - a, "Tu as enlevé un seul des angles connus : combien y en a-t-il à côté de « ? » ?")] }); },
      () => { const a = R.int(30, 70), r = pk([1, 2, 3, 4]);
        return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Un angle mesure " + deg(rv(a, r)) + ". Combien mesure l'angle marqué « ? » ?", rv(a, r), "Les deux angles sont correspondants (même position aux deux intersections) : avec des parallèles, ils sont égaux, " + deg(rv(a, r)) + ".",
          { ctx: "correspondants", shownOk: true, fig: par(a, [[0, r, rv(a, r) + "°"], [1, r, "?"]]), guide: [GS("Les deux angles occupent la même position aux deux intersections : ce sont des angles correspondants. Avec des parallèles, ils sont égaux. Mesure de « ? » ?", rv(a, r), deg(rv(a, r)) + ".")],
            traps: [TR(180 - rv(a, r), "Correspondants : même position, même mesure (pas supplémentaires).")] }); },
      () => { const a = R.int(30, 70), [r1, r2] = pk([[1, 3], [2, 4]]);
        return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Un angle mesure " + deg(rv(a, r1)) + ". Combien mesure l'angle marqué « ? » ?", rv(a, r2), "Les deux angles sont alternes-internes (entre les parallèles, de part et d'autre de la sécante) : ils sont égaux, " + deg(rv(a, r2)) + ".",
          { ctx: "alternes", shownOk: true, fig: par(a, [[0, r1, rv(a, r1) + "°"], [1, r2, "?"]]),
            guide: [GS("Les deux angles sont entre les parallèles, de part et d'autre de la sécante : alternes-internes. Mesure de « ? » ?", rv(a, r2), deg(rv(a, r2)) + ".")],
            traps: [TR(180 - rv(a, r2), "Alternes-internes : les angles sont égaux (pas supplémentaires).")] }); },
      /* 25.11 (audit de niveau 11e) : angles internes du même côté (supplémentaires) et alternes-externes (égaux). */
      () => { const a = R.int(32, 72), co = R.rand() < 0.55, [r1, r2] = co ? pk([[1, 4], [2, 3]]) : pk([[3, 1], [4, 2]]), g = rv(a, r1), v = rv(a, r2);
        return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Un angle mesure " + deg(g) + ". Combien mesure l'angle marqué « ? » ?", v,
          co ? "Les deux angles sont entre les parallèles, du même côté de la sécante : ils sont supplémentaires (leur somme vaut 180°), " + M("180° - " + g + "° = " + v + "°") + "."
            : "Les deux angles sont à l'extérieur des parallèles, de part et d'autre de la sécante (alternes-externes) : ils sont égaux, " + deg(v) + ".",
          { ctx: co ? "co-internes" : "alternes-externes", shownOk: !co, fig: par(a, [[0, r1, g + "°"], [1, r2, "?"]]),
            guide: co ? [GS("Les deux angles sont entre les parallèles, du même côté de la sécante. Quelle est leur somme ?", 180, "180° : ils sont supplémentaires."), GS("Mesure de « ? » ?", v, deg(v) + ".")]
              : [GS("Les deux angles sont à l'extérieur des parallèles, de part et d'autre de la sécante : alternes-externes, donc égaux. Mesure de « ? » ?", v, deg(v) + ".")],
            traps: [TR(co ? g : 180 - g, co ? "Entre les parallèles, du même côté de la sécante : les angles ne sont pas égaux, ils sont supplémentaires (somme 180°)." : "Alternes-externes : les angles sont égaux (pas supplémentaires).")] }); },
      () => { const ins = R.int(18, 80), dir = R.rand() < 0.5;
        return dir ? Qv(OC + "L'angle inscrit " + M("\\widehat{ACB}") + " mesure " + deg(ins) + ". Combien mesure l'angle au centre " + M("\\widehat{AOB}") + " qui intercepte le même arc ?", 2 * ins, "Théorème de l'angle inscrit : l'angle au centre vaut le double de l'angle inscrit, " + M("2 \\cdot " + ins + "° = " + 2 * ins + "°") + ".",
            { ctx: "centre", fig: FIG.circleAngles("?", ins + "°"), guide: [GS("Angle au centre = 2 × angle inscrit. Calcule-le.", 2 * ins, deg(2 * ins) + ".")], traps: [TR(ins / 2, "C'est l'inverse : l'angle au CENTRE est le double de l'angle inscrit."), TR(ins, "Ils interceptent le même arc, mais l'angle au centre vaut le double.")] })
          : Qv(OC + "L'angle au centre " + M("\\widehat{AOB}") + " mesure " + deg(2 * ins) + ". Combien mesure l'angle inscrit " + M("\\widehat{ACB}") + " qui intercepte le même arc ?", ins, "Théorème de l'angle inscrit : l'angle inscrit vaut la moitié de l'angle au centre, " + M(2 * ins + "° \\div 2 = " + ins + "°") + ".",
            { ctx: "inscrit", fig: FIG.circleAngles(2 * ins + "°", "?"), guide: [GS("Angle inscrit = angle au centre ÷ 2. Calcule-le.", ins, deg(ins) + ".")], traps: [TR(4 * ins, "L'angle inscrit est la MOITIÉ de l'angle au centre.")] }); },
      // deux angles inscrits qui interceptent le même arc (figure : M et N du même côté de la corde)
      () => { const ins = R.int(25, 70), m = R.int(-45, -15), n = R.int(15, 45);
        return Qv(OC + "Les angles inscrits " + M("\\widehat{AMB}") + " et " + M("\\widehat{ANB}") + " interceptent le même arc " + M("AB") + ". " + M("\\widehat{AMB} = " + ins + "°") + ". Combien mesure " + M("\\widehat{ANB}") + " ?", ins, "Deux angles inscrits qui interceptent le même arc ont la même mesure : " + deg(ins) + ".",
          { ctx: "meme-arc", shownOk: true, fig: circ({ A: 270 - ins, B: 270 + ins, M: 90 + m, N: 90 + n }, ["MA", "MB", "NA", "NB"], [["M", "A", "B", ins + "°"], ["N", "A", "B", "?", 26]]),
            guide: [GS("Chacun vaut la moitié du même angle au centre " + M("\\widehat{AOB}") + ". Combien mesure " + M("\\widehat{AOB}") + " ?", 2 * ins, deg(2 * ins) + "."), GS("Donc " + M("\\widehat{ANB}") + " = ?", ins, deg(ins) + ".")],
            traps: [TR(2 * ins, "C'est l'angle au centre ; les angles inscrits valent sa moitié."), TR(180 - ins, "M et N sont du même côté : les angles sont égaux (pas supplémentaires).")] }); },
      // triangle isocèle formé par deux rayons : angle à la base → angle au centre
      () => { let b; do b = R.int(22, 68); while (b === 45 || b === 60);
        return Qv(OC + "Dans le triangle " + M("AOB") + ", " + M("\\widehat{OAB} = " + b + "°") + ". Combien mesure l'angle au centre " + M("\\widehat{AOB}") + " ?", 180 - 2 * b,
          M("OA = OB") + " (deux rayons) : le triangle est isocèle, " + M("\\widehat{OBA} = " + b + "°") + ". Somme des angles : " + M("180° - 2 \\cdot " + b + "° = " + (180 - 2 * b) + "°") + ".",
          { ctx: "iso-rayons", fig: GF.centralTri(180 - 2 * b, "?", b + "°"), guide: [GS(M("OA = OB") + " (rayons) : le triangle est isocèle. Combien mesure " + M("\\widehat{OBA}") + " ?", b, deg(b) + "."), GS(M("\\widehat{AOB}") + " = 180° − " + b + "° − " + b + "° = ?", 180 - 2 * b, deg(180 - 2 * b) + ".")],
            traps: [TR(180 - b, "Le triangle a DEUX angles à la base égaux (" + b + "° chacun) : on les enlève tous les deux."), TR(2 * b, "Ce n'est pas un angle inscrit : on utilise la somme des angles du triangle isocèle.")] }); },
      propQ(["opp", "corr", "alt", "plat", "insc", "arc", "iso"]),
    ],
    // NIVEAU 2 : deux propriétés enchaînées.
    2: [
      () => { const a = R.int(30, 70);
        return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Un angle mesure " + deg(a) + ". Combien mesure l'angle marqué « ? » ?", 180 - a, "L'angle correspondant à " + deg(a) + " sur " + M("d_2") + " mesure aussi " + deg(a) + " (angles correspondants) ; « ? » lui est adjacent sur la droite : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".",
          { ctx: "deux-etapes", fig: par(a, [[0, 1, a + "°"], [1, 2, "?"]]), guide: [GS("Sur " + M("d_2") + ", l'angle correspondant à " + deg(a) + " (même position) mesure ?", a, deg(a) + "."), GS("« ? » est adjacent à cet angle sur une droite : mesure ?", 180 - a, deg(180 - a) + ".")],
            traps: [TR(a, "« ? » n'est pas à la même position que l'angle donné : il lui est supplémentaire.")] }); },
      () => { const c = 2 * R.int(20, 70);
        return Qv(OC + "L'angle au centre " + M("\\widehat{AOB}") + " mesure " + deg(c) + ". Combien mesure l'angle " + M("\\widehat{OAB}") + " du triangle " + M("AOB") + " ?", (180 - c) / 2,
          M("OA = OB") + " (rayons) : le triangle est isocèle, ses angles à la base sont égaux. " + M("\\widehat{OAB} = (180° - " + c + "°) \\div 2 = " + (180 - c) / 2 + "°") + ".",
          { ctx: "isocele", fig: GF.centralTri(c, c + "°", "?"), guide: [GS("Il reste combien de degrés pour les deux angles à la base ?", 180 - c, M("180° - " + c + "° = " + (180 - c) + "°") + "."), GS("Le triangle est isocèle (" + M("OA = OB") + ") : chacun mesure ?", (180 - c) / 2, deg((180 - c) / 2) + ".")],
            traps: [TR(180 - c, (180 - c) + "°, c'est pour combien d'angles ?"), TR(c / 2, "Ce n'est pas un angle inscrit : utilise la somme des angles du triangle isocèle AOB.")] }); },
      // angle inscrit → angle au centre → angle à la base du triangle isocèle AOB
      () => { const a = R.int(25, 70), c = 90 + R.int(-25, 25);
        return Qv(OC + M("\\widehat{ACB} = " + a + "°") + ". Combien mesure " + M("\\widehat{OAB}") + " ?", 90 - a,
          "Théorème de l'angle inscrit : " + M("\\widehat{AOB} = 2 \\cdot " + a + "° = " + 2 * a + "°") + ". Triangle " + M("AOB") + " isocèle (rayons) : " + M("\\widehat{OAB} = (180° - " + 2 * a + "°) \\div 2 = " + (90 - a) + "°") + ".",
          { ctx: "inscrit-base", fig: circ({ A: 270 - a, B: 270 + a, C: c }, ["CA", "CB", "AB", "OA", "OB"], [["C", "A", "B", a + "°"], ["A", "B", "O", "?"]]),
            guide: [GS("L'angle au centre " + M("\\widehat{AOB}") + " intercepte le même arc que " + M("\\widehat{ACB}") + ". Il mesure ?", 2 * a, deg(2 * a) + " (le double)."), GS("Triangle " + M("AOB") + " isocèle : " + M("\\widehat{OAB}") + " = ?", 90 - a, M("(180° - " + 2 * a + "°) \\div 2 = " + (90 - a) + "°") + ".")],
            traps: [TR(a, "C'est l'angle inscrit ; cherche d'abord l'angle au centre, puis les angles à la base du triangle isocèle."), TR(180 - 2 * a, "C'est la somme des DEUX angles à la base : divise par 2.")] }); },
      // angle inscrit obtus : il intercepte le grand arc (360° − angle au centre)
      () => { const c = 2 * R.int(35, 75), m = 90 + R.int(-c / 2 + 18, c / 2 - 18);
        return Qv(OC + "L'angle au centre " + M("\\widehat{AOB}") + " mesure " + deg(c) + ". Le point " + M("M") + " est sur le petit arc " + M("AB") + ". Combien mesure " + M("\\widehat{AMB}") + " ?", (360 - c) / 2,
          M("\\widehat{AMB}") + " intercepte le GRAND arc " + M("AB") + " (celui qui ne contient pas " + M("M") + ") : l'angle au centre correspondant est rentrant, " + M("360° - " + c + "° = " + (360 - c) + "°") + ". Donc " + M("\\widehat{AMB} = " + (360 - c) + "° \\div 2 = " + (360 - c) / 2 + "°") + ".",
          { ctx: "inscrit-obtus", fig: circ({ A: 90 + c / 2, B: 90 - c / 2, M: m }, ["OA", "OB", "MA", "MB"], [["O", "B", "A", c + "°", 18], ["M", "A", "B", "?", 18]]),
            guide: [GS(M("\\widehat{AMB}") + " intercepte l'arc qui ne contient pas " + M("M") + " : le grand arc. Angle au centre rentrant correspondant ?", 360 - c, M("360° - " + c + "° = " + (360 - c) + "°") + "."), GS(M("\\widehat{AMB}") + " = ?", (360 - c) / 2, deg((360 - c) / 2) + ".")],
            traps: [TR(c / 2, "M est sur le PETIT arc : l'angle en M intercepte le grand arc, pas celui de " + c + "°."), TR(360 - c, "L'angle inscrit vaut la MOITIÉ de l'angle au centre (rentrant).")] }); },
      // deux angles inscrits sur le même arc, après la somme des angles d'un triangle (MER ES22)
      () => { let a, b; do { a = R.int(40, 75); b = R.int(30, 70); } while (180 - a - b < 30 || a === b);
        const pA = 230, pB = pA + 2 * b, pD = pB + 2 * a, pC = pB + 2 * a * (0.25 + 0.2 * R.rand()); /* C plus près de B : son « ? » loin de l'angle en D */
        return Qv(OC + "Les points " + M("A") + ", " + M("B") + ", " + M("C") + " et " + M("D") + " sont sur le cercle. " + M("\\widehat{BAD} = " + a + "°") + " et " + M("\\widehat{ADB} = " + b + "°") + ". Combien mesure " + M("\\widehat{ACD}") + " ?", 180 - a - b,
          "Dans le triangle " + M("ABD") + " : " + M("\\widehat{ABD} = 180° - " + a + "° - " + b + "° = " + (180 - a - b) + "°") + ". " + M("\\widehat{ACD}") + " et " + M("\\widehat{ABD}") + " interceptent le même arc " + M("AD") + " : " + M("\\widehat{ACD} = " + (180 - a - b) + "°") + ".",
          { ctx: "meme-arc-tri", fig: circ({ A: pA, B: pB, C: pC, D: pD }, ["AB", "BD", "DA", "AC", "CD"], [["A", "B", "D", a + "°", 26], ["D", "A", "B", b + "°"], ["C", "A", "D", "?"]]),
            guide: [GS("Somme des angles du triangle " + M("ABD") + " : " + M("\\widehat{ABD}") + " = ?", 180 - a - b, deg(180 - a - b) + "."), GS(M("\\widehat{ACD}") + " intercepte le même arc " + M("AD") + " que " + M("\\widehat{ABD}") + " : il mesure ?", 180 - a - b, deg(180 - a - b) + ".")],
            traps: [TR(b, "ADB intercepte l'arc AB, pas l'arc AD."), TR(2 * (180 - a - b), "Deux angles INSCRITS qui interceptent le même arc sont égaux (le double, c'est pour l'angle au centre).")] }); },
      // parallèle à un côté passant par le sommet opposé (MER ES12–ES13) : alternes-internes, puis angle plat
      () => { let b, y; do { b = R.int(40, 75); y = R.int(40, 75); } while (180 - b - y < 30 || b === y);
        return Qv("La droite " + M("h") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + ". " + M("\\widehat{ABC} = " + b + "°") + " et l'angle entre " + M("h") + " et " + M("[AC]") + " mesure " + deg(y) + ". Combien mesure " + M("\\widehat{BAC}") + " ?", 180 - b - y,
          "L'angle entre " + M("h") + " et " + M("[AB]") + " vaut " + deg(b) + " (alternes-internes avec " + M("\\widehat{ABC}") + ", car " + M("h \\parallel (BC)") + "). En " + M("A") + ", les trois angles forment un angle plat : " + M("180° - " + b + "° - " + y + "° = " + (180 - b - y) + "°") + ".",
          { ctx: "para-triangle", fig: triBC(b, y, [["B", "C", "A", b + "°"], ["A", "K", "C", y + "°"], ["A", "B", "C", "?", 18]], true),
            guide: [GS("L'angle entre " + M("h") + " et " + M("[AB]") + " (à gauche de " + M("A") + ") et " + M("\\widehat{ABC}") + " sont alternes-internes. Il mesure ?", b, deg(b) + "."), GS("Les trois angles en " + M("A") + " forment un angle plat : " + M("\\widehat{BAC}") + " = ?", 180 - b - y, deg(180 - b - y) + ".")],
            traps: [TR(180 - b, "En A, combien d'angles forment l'angle plat ?"), TR(b + y, "C'est la somme des deux angles connus : est-ce l'angle BAC lui-même ?")] }); },
      // angle extérieur d'un triangle : somme, puis supplémentaire
      () => { let a, b; do { a = R.int(35, 80); b = R.int(35, 75); } while (180 - a - b < 30 || a === b);
        return Qv("Dans le triangle " + M("ABC") + ", " + M("\\widehat{BAC} = " + a + "°") + " et " + M("\\widehat{ABC} = " + b + "°") + ". On prolonge " + M("[BC]") + " au-delà de " + M("C") + " jusqu'en " + M("D") + ". Combien mesure " + M("\\widehat{ACD}") + " ?", a + b,
          "Somme des angles : " + M("\\widehat{ACB} = 180° - " + a + "° - " + b + "° = " + (180 - a - b) + "°") + ". Angles adjacents supplémentaires (angle plat en " + M("C") + ") : " + M("\\widehat{ACD} = 180° - " + (180 - a - b) + "° = " + (a + b) + "°") + ".",
          { ctx: "tri-exterieur", fig: triBC(b, 180 - a - b, [["A", "B", "C", a + "°"], ["B", "C", "A", b + "°"], ["C", "D", "A", "?"]], "ext"),
            guide: [GS("Somme des angles du triangle : " + M("\\widehat{ACB}") + " = ?", 180 - a - b, deg(180 - a - b) + "."), GS(M("\\widehat{ACB}") + " et " + M("\\widehat{ACD}") + " forment un angle plat : " + M("\\widehat{ACD}") + " = ?", a + b, deg(a + b) + ".")],
            traps: [TR(180 - a - b, "C'est l'angle INTÉRIEUR en C ; l'angle extérieur ACD lui est supplémentaire."), TR(180 - a, "Il faut enlever les deux angles connus pour trouver ACB.")] }); },
      // quadrilatère inscrit (MER ES24) : angles au centre → arc restant → angle inscrit
      () => { let c1, c2; do { c1 = 2 * R.int(25, 60); c2 = 2 * R.int(25, 60); } while (c1 + c2 < 150 || c1 + c2 > 230 || c1 === c2);
        const pA = 90 - c1, pB = 90, pC = 90 + c2, pD = pC + (360 - c1 - c2) / 2 + R.int(-15, 15);
        return Qv(OC + "Le quadrilatère " + M("ABCD") + " est inscrit dans le cercle. " + M("\\widehat{AOB} = " + c1 + "°") + " et " + M("\\widehat{BOC} = " + c2 + "°") + ". Combien mesure l'angle " + M("\\widehat{ABC}") + " du quadrilatère ?", (360 - c1 - c2) / 2,
          M("\\widehat{ABC}") + " intercepte l'arc " + M("ADC") + " (qui ne contient pas " + M("B") + ") ; son angle au centre vaut " + M("360° - " + c1 + "° - " + c2 + "° = " + (360 - c1 - c2) + "°") + ". Théorème de l'angle inscrit : " + M("\\widehat{ABC} = " + (360 - c1 - c2) / 2 + "°") + ".",
          { ctx: "quadri-inscrit", fig: circ({ A: pA, B: pB, C: pC, D: pD }, ["AB", "BC", "CD", "DA", "OA", "OB", "OC"], [["O", "A", "B", c1 + "°", 14], ["O", "B", "C", c2 + "°", 20], ["B", "A", "C", "?", 18]]),
            guide: [GS("Angle au centre qui intercepte l'arc " + M("ADC") + " (le reste du tour) ?", 360 - c1 - c2, M("360° - " + c1 + "° - " + c2 + "° = " + (360 - c1 - c2) + "°") + "."), GS(M("\\widehat{ABC}") + " = ?", (360 - c1 - c2) / 2, deg((360 - c1 - c2) / 2) + ".")],
            traps: [TR((c1 + c2) / 2, "C'est l'angle en D : l'angle en B intercepte l'arc ADC, de l'autre côté."), TR(360 - c1 - c2, "L'angle inscrit vaut la MOITIÉ de l'angle au centre.")] }); },
    ],
    // NIVEAU 3 : chaînes de trois propriétés (comme l'évaluation), équations d'angles.
    3: [
      () => { let x, p, q, s, t; do { p = R.int(3, 6); q = R.int(1, 4); x = R.int(8, 25); s = R.int(-20, 30); t = p * x + s - q * x; } while (p - q < 2 || p * x + s <= 10 || p * x + s >= 170 || t <= 0);
        return Qv("Avec deux parallèles coupées par une sécante, deux angles alternes-internes mesurent " + M("(" + ex(p, s) + ")°") + " et " + M("(" + cq(q) + "x + " + t + ")°") + ". Que vaut " + M("x") + " ?", x,
          "Alternes-internes donc égaux : " + M(ex(p, s) + " = " + cq(q) + "x + " + t) + ", " + M((p - q) + "x = " + (t - s)) + ", " + M("x = " + x) + ".",
          { ctx: "equation", fig: p * x + s <= 90 ? par(p * x + s, [[0, 1, "(" + exU(p, s) + ")°"], [1, 3, "(" + cq(q) + "x + " + t + ")°"]]) : par(180 - p * x - s, [[0, 2, "(" + exU(p, s) + ")°"], [1, 4, "(" + cq(q) + "x + " + t + ")°"]]), guide: [GS("Les deux angles sont égaux : " + M(ex(p, s) + " = " + cq(q) + "x + " + t) + ". Après regroupement, " + M((p - q) + "x = ?"), t - s, M((p - q) + "x = " + (t - s)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + ".")],
            traps: [TR((180 - s - t) / (p + q), "Alternes-internes : les angles sont égaux (on n'écrit pas une somme de 180°).")] }); },
      () => { let x, p, s, q, t; do { p = R.int(2, 4); q = R.int(1, 3); x = R.int(10, 30); s = R.int(-10, 30); t = 180 - p * x - s - q * x; } while (t < -30 || t > 60 || p * x + s <= 10 || q * x + t <= 10);
        return Qv("Deux angles adjacents forment un angle plat. Ils mesurent " + M("(" + ex(p, s) + ")°") + " et " + M("(" + cq(q) + "x" + (t < 0 ? " - " + -t : " + " + t) + ")°") + ". Que vaut " + M("x") + " ?", x,
          "Supplémentaires : " + M("(" + ex(p, s) + ") + (" + cq(q) + "x" + (t < 0 ? " - " + -t : " + " + t) + ") = 180") + ", " + M((p + q) + "x = " + (180 - s - t)) + ", " + M("x = " + x) + ".",
          { ctx: "plat", fig: p * x + s <= 90 ? par(p * x + s, [[0, 1, "(" + exU(p, s) + ")°"], [0, 2, "(" + cq(q) + "x" + (t < 0 ? " − " + -t : " + " + t) + ")°"]], true) : par(180 - p * x - s, [[0, 2, "(" + exU(p, s) + ")°"], [0, 1, "(" + cq(q) + "x" + (t < 0 ? " − " + -t : " + " + t) + ")°"]], true), guide: [GS("Écris l'équation que vérifient les deux mesures. Membre de gauche réduit : coefficient de " + M("x") + " ?", p + q, "Angle plat : " + M("(" + ex(p, s) + ") + (" + cq(q) + "x" + (t < 0 ? " - " + -t : " + " + t) + ") = 180") + ", soit " + M((p + q) + "x" + (s + t ? sg(s + t) : "") + " = 180") + "."), GS("Résous : " + M("x") + " = ?", x, M((p + q) + "x = " + (180 - s - t)) + ", " + M("x = " + x) + ".")],
            traps: [TR((90 - s - t) / (p + q), "Un angle plat fait 180° (90°, c'est un angle droit).")] }); },
      /* Lot 26.11 (référentiel du Collège 1.GE.01a) : correspondants, puis opposés par le sommet, sur une équation. */
      () => { let x, p, q, s, t, a; do { p = R.int(3, 6); q = R.int(1, p - 2); x = R.int(8, 22); s = R.int(-15, 20); a = p * x + s; t = a - q * x; } while (p - q < 2 || a < 35 || a > 75 || t <= 0 || s === 0);
        const r = pk([1, 3]), r2 = r === 1 ? 3 : 1, E1 = "(" + ex(p, s) + ")°", E2 = "(" + cq(q) + "x + " + t + ")°";
        return Qv("Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. Les deux angles marqués mesurent " + M(E1) + " et " + M(E2) + ". Que vaut " + M("x") + " ?", x,
          "Sur " + M("d_2") + ", l'angle correspondant à " + M(E1) + " (même position) lui est égal ; l'angle marqué sur " + M("d_2") + " lui est opposé par le sommet, donc égal aussi. " + M(ex(p, s) + " = " + cq(q) + "x + " + t) + ", " + M((p - q) + "x = " + (t - s)) + ", " + M("x = " + x) + " (les deux angles mesurent " + deg(a) + ").",
          { ctx: "chaine-proprietes", fig: par(a, [[0, r, "(" + exU(p, s) + ")°"], [1, r2, E2]]),
            guide: [GS("Correspondants, puis opposés par le sommet : les deux angles sont égaux. " + M(ex(p, s) + " = " + cq(q) + "x + " + t) + " : " + M((p - q) + "x") + " = ?", t - s, M((p - q) + "x = " + (t - s)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + ".")],
            traps: [TR((180 - s - t) / (p + q), "Les deux angles sont égaux (correspondants, puis opposés par le sommet) : on n'écrit pas une somme de 180°."), TR((t + s) / (p - q), "En regroupant, " + M(s) + " passe de l'autre côté avec un signe moins.")] }); },
      // chaîne dans un cercle (modèle : évaluation de 11e, question 2) : isocèle AOB, somme, angle au centre BOC, isocèle BOC
      () => { let g, a, b; do { g = R.int(40, 70); a = R.int(45, 78); b = 180 - a - g; } while (b < 35 || b > 80 || a - (90 - g) < 12 || 90 - a < 10);
        const x = a - (90 - g);
        return Qv(OC + "Le triangle " + M("ABC") + " est inscrit dans le cercle, et " + M("O") + " est à l'intérieur du triangle " + M("ABC") + ". " /* 12.12 (lecteur critique n° 1) : sans cette donnée, C peut être placé du même côté de (OA) que B (autre réponse juste) */ + M("\\widehat{AOB} = " + 2 * g + "°") + " et " + M("\\widehat{OAC} = " + x + "°") + ". Combien mesure " + M("\\widehat{OBC}") + " ?", 90 - a,
          M("OA = OB") + " : " + M("\\widehat{OAB} = (180° - " + 2 * g + "°) \\div 2 = " + (90 - g) + "°") + " (triangle isocèle). " + M("\\widehat{BAC} = " + (90 - g) + "° + " + x + "° = " + a + "°") + ". Angle au centre : " + M("\\widehat{BOC} = 2 \\cdot " + a + "° = " + 2 * a + "°") + " (théorème de l'angle inscrit). " + M("OB = OC") + " : " + M("\\widehat{OBC} = (180° - " + 2 * a + "°) \\div 2 = " + (90 - a) + "°") + ".",
          { ctx: "chaine-cercle", fig: circ({ A: 270 - g, B: 270 + g, C: 270 + g + 2 * a }, ["AB", "BC", "CA", "OA", "OB", "OC"], [["O", "A", "B", 2 * g + "°", 16], ["A", "O", "C", x + "°", 20], ["B", "C", "O", "?", 24]], { olab: 270 + g + a }),
            guide: [GS("Triangle " + M("AOB") + " isocèle (rayons) : " + M("\\widehat{OAB}") + " = ?", 90 - g, deg(90 - g) + "."), GS(M("\\widehat{BAC} = \\widehat{OAB} + \\widehat{OAC}") + " = ?", a, deg(a) + "."), GS("Angle au centre " + M("\\widehat{BOC}") + " (même arc " + M("BC") + " que " + M("\\widehat{BAC}") + ") ?", 2 * a, deg(2 * a) + "."), GS("Triangle " + M("BOC") + " isocèle : " + M("\\widehat{OBC}") + " = ?", 90 - a, deg(90 - a) + ".")],
            traps: [TR(90 - g, "C'est l'angle OAB (ou OBA) ; l'angle demandé est dans le triangle BOC."), TR(180 - 2 * a, "C'est la somme des deux angles à la base du triangle BOC : combien d'angles se la partagent ?"), TR(b, "C'est l'angle ABC entier ; OBC n'en est qu'une partie.")] }); },
      // diamètre : cercle de Thalès, somme des angles, même arc (3 propriétés)
      () => { const a = R.int(24, 66), d = R.int(230, 310);
        return Qv(OC + M("[AB]") + " est un diamètre ; " + M("C") + " et " + M("D") + " sont sur le cercle, de part et d'autre de " + M("[AB]") + ". " + M("\\widehat{CAB} = " + a + "°") + ". Combien mesure " + M("\\widehat{ADC}") + " ?", 90 - a,
          M("\\widehat{ACB} = 90°") + " (cercle de Thalès). Somme des angles du triangle " + M("ABC") + " : " + M("\\widehat{ABC} = 180° - 90° - " + a + "° = " + (90 - a) + "°") + ". " + M("\\widehat{ADC}") + " et " + M("\\widehat{ABC}") + " interceptent le même arc " + M("AC") + " : " + M("\\widehat{ADC} = " + (90 - a) + "°") + ".",
          { ctx: "chaine-diametre", fig: circ({ A: 180, B: 0, C: 2 * a, D: d }, ["AB", "AC", "BC", "AD", "DC"], [["A", "B", "C", a + "°", 26], ["D", "A", "C", "?"]]),
            guide: [GS(M("C") + " est sur le cercle de diamètre " + M("[AB]") + " : " + M("\\widehat{ACB}") + " = ?", 90, "90° (cercle de Thalès)."), GS("Somme des angles du triangle " + M("ABC") + " : " + M("\\widehat{ABC}") + " = ?", 90 - a, deg(90 - a) + "."), GS(M("\\widehat{ADC}") + " intercepte le même arc " + M("AC") + " que " + M("\\widehat{ABC}") + " : " + M("\\widehat{ADC}") + " = ?", 90 - a, deg(90 - a) + ".")],
            traps: [TR(a, "ADC et CAB n'interceptent pas le même arc (CAB intercepte l'arc BC)."), TR(180 - a, "Le triangle ABC est rectangle en C : il reste 90° − " + a + "°."), TR(2 * a, "C'est l'angle au centre BOC.")] }); },
      // parallèle par le sommet d'un triangle isocèle (MER ES14) : alternes-internes, isocèle, somme
      () => { let x; do x = R.int(36, 70); while (x === 45 || x === 60);
        return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " (" + M("AB = AC") + "). La droite " + M("h") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + " ; elle fait un angle de " + deg(x) + " avec " + M("[AB]") + ". Combien mesure " + M("\\widehat{BAC}") + " ?", 180 - 2 * x,
          M("\\widehat{ABC} = " + x + "°") + " (alternes-internes, " + M("h \\parallel (BC)") + ") ; " + M("\\widehat{ACB} = " + x + "°") + " (triangle isocèle en " + M("A") + ") ; " + M("\\widehat{BAC} = 180° - 2 \\cdot " + x + "° = " + (180 - 2 * x) + "°") + " (somme des angles).",
          { ctx: "para-iso", fig: triBC(x, x, [["A", "L", "B", x + "°", 20], ["A", "B", "C", "?", 18]], true),
            guide: [GS(M("\\widehat{ABC}") + " et l'angle de " + deg(x) + " sont alternes-internes : " + M("\\widehat{ABC}") + " = ?", x, deg(x) + "."), GS("Triangle isocèle en " + M("A") + " : " + M("\\widehat{ACB}") + " = ?", x, deg(x) + "."), GS("Somme des angles : " + M("\\widehat{BAC}") + " = ?", 180 - 2 * x, deg(180 - 2 * x) + ".")],
            traps: [TR(180 - x, "Les deux angles à la base mesurent " + x + "° chacun : on enlève 2 × " + x + "°."), TR(x, "BAC est l'angle au sommet A, entre AB et AC.")] }); },
      // équation : angle inscrit et angle au centre sur le même arc
      () => { let x, k, a, b; do { k = pk([4, 5]); x = R.int(10, 30); a = R.int(4, 30); b = k * x - 2 * x - 2 * a; } while (b <= 2 || x + a < 25 || x + a > 75);
        return Qv(OC + "Un angle inscrit et l'angle au centre qui intercepte le même arc mesurent " + M("(x + " + a + ")°") + " et " + M("(" + k + "x - " + b + ")°") + ". Que vaut " + M("x") + " ?", x,
          "Théorème de l'angle inscrit : " + M(k + "x - " + b + " = 2(x + " + a + ")") + ", " + M(k + "x - " + b + " = 2x + " + 2 * a) + ", " + M((k - 2) + "x = " + (2 * a + b)) + ", " + M("x = " + x) + " (angles de " + deg(x + a) + " et " + deg(2 * (x + a)) + ").",
          { ctx: "equation-cercle", fig: circ({ A: 270 - (x + a), B: 270 + (x + a), C: 90 + R.int(-25, 25) }, ["CA", "CB", "OA", "OB"], [["O", "A", "B", "(" + k + "x − " + b + ")°", 16], ["C", "A", "B", "(x + " + a + ")°"]]) /* 30.11 : figure fidèle (étiquettes longues dans le cadre) */,
            guide: [GS("Angle au centre = 2 × angle inscrit : " + M(k + "x - " + b + " = 2(x + " + a + ")") + ". Après regroupement, " + M(cq(k - 2) + "x") + " = ?", 2 * a + b, M(cq(k - 2) + "x = " + (2 * a + b)) + "."), GS(M("x") + " = ?", x, M("x = " + x) + ".")],
            traps: [TR((a + b) / (k - 1), "L'angle au centre vaut le DOUBLE de l'angle inscrit : on n'écrit pas qu'ils sont égaux."), TR((a + 2 * b) / (2 * k - 1), "C'est l'angle au CENTRE qui vaut le double de l'angle inscrit, pas l'inverse.")] }); },
      // les droites sont-elles parallèles ? (réciproque, MER ES16 ; justifier) — 30.11 soir (décision de l'enseignant) : niveau 3 seulement
      () => { const a = R.int(48, 72), tilt = pk([0, 0, pk([-4, -3, 3, 4])]), alt = R.rand() < 0.5, [r1, r2] = alt ? pk([[1, 3], [2, 4]]) : [1, 1].map(() => pk([1, 2, 3, 4])).map((r, i, t) => t[0]);
        const v1 = rv(a, r1), v2 = rv(a - tilt, r2), yes = tilt === 0, nm = alt ? "alternes-internes" : "correspondants";
        const opts = [["oui : les angles " + nm + " sont égaux", yes, "les angles " + nm + " mesurent " + v1 + "° et " + v2 + "° : ils ne sont pas égaux."], ["non : les angles " + nm + " ne sont pas égaux", !yes, "les deux angles " + nm + " mesurent " + v1 + "° : ils sont égaux, donc les droites sont parallèles."], ["on ne peut pas savoir sans mesurer sur le dessin", false, "les mesures suffisent : on compare les angles " + nm + " (un dessin peut tromper de quelques degrés)."]];
        return choose("Une sécante coupe les droites " + M("d_1") + " et " + M("d_2") + ". Les angles marqués mesurent " + deg(v1) + " et " + deg(v2) + ". Les droites " + M("d_1") + " et " + M("d_2") + " sont-elles parallèles ?", opts,
          (yes ? "Oui" : "Non") + " : les angles marqués sont " + nm + (yes ? " et égaux, donc les droites sont parallèles." : " ; ils ne sont pas égaux (" + v1 + "° et " + v2 + "°), donc les droites ne sont pas parallèles (sinon ils seraient égaux)."),
          { ctx: "paralleles-ou-non", fig: par2(a, tilt, [[0, r1, v1 + "°"], [1, r2, v2 + "°"]]), guide: [GS("Les deux angles marqués sont-ils " + nm + " ? Sont-ils égaux ? Numéro de la bonne réponse ?", yes ? 1 : 2, yes ? "Égaux : parallèles." : "Pas égaux : pas parallèles.")] }); },
    ],
  };

  // Formes publiques (30.11) : figures et valeurs reprises par le sujet de préparation (riche_11c.js, exercices « Détermine… »).
  globalThis.ANG11 = { circ, triBC, par };

  // ===================== cercthales =====================
  const CT = {
    1: [
      /* 30.11 (« prêt pour le test ») : reconnaître le cercle de Thalès (niveau 1) ; le calcul d'angle (Thalès + somme) passe au niveau 2. */
      () => { const L = shuffle(["A", "B", "C"]), [X, Y, Z] = L, t = R.int(35, 145), pos = {}; pos[X] = 180; pos[Y] = 0; pos[Z] = t;
        const opts = [["rectangle en A", Z === "A"], ["rectangle en B", Z === "B"], ["rectangle en C", Z === "C"], ["il n'est pas rectangle", false]].map(([s0, ok]) => [s0, ok, ok ? "" : s0 === "il n'est pas rectangle" ? "un côté du triangle est un diamètre : le triangle est rectangle (cercle de Thalès)." : "l'angle droit est au sommet qui est sur le cercle, en face du diamètre."]);
        const XY = [X, Y].sort().join("");
        return choose("Le triangle " + M("ABC") + " est inscrit dans un cercle de centre " + M("O") + ", et " + M("[" + XY + "]") + " est un diamètre. Que peut-on dire du triangle ?", opts,
          "Cercle de Thalès : un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle ; l'angle droit est au sommet " + M(Z) + ", en face du diamètre " + M("[" + XY + "]") + ".",
          { ctx: "thales-sommet", fig: circ(pos, [X + Y, Y + Z, Z + X], [], { label: "triangle inscrit dans un cercle" }), guide: [GS("Le diamètre est l'hypoténuse ; l'angle droit est en face. Numéro de la bonne réponse ?", opts.findIndex((x) => x[1]) + 1, "Rectangle en " + Z + ".")] }); },
      () => { const [r, t, d] = pk(TRIP);
        return Qv("D'un point " + M("P") + " à " + M(d) + " cm du centre " + M("O") + " d'un cercle de rayon " + M(r) + " cm, on trace une tangente qui touche le cercle en " + M("T") + ". Calcule " + M("PT") + " (en cm).", t, "La tangente est perpendiculaire au rayon : " + M("PT^2 = " + d + "^2 - " + r + "^2 = " + t * t) + ", " + M("PT = " + t) + " cm.",
          { ctx: "tangente", fig: GF.tangent(r, d, { lr: r + "", ld: d + "", lt: "?" }), guide: [GS("Le triangle " + M("OTP") + " est rectangle en " + M("T") + ". " + M(d + "^2 - " + r + "^2") + " = ?", t * t, M(t * t) + "."), GS(M("PT") + " = ?", t, M(t) + " cm.")],
            traps: [TR(Math.sqrt(d * d + r * r), "OP est l'hypoténuse (en face de l'angle droit en T) : on soustrait."), TR(d - r, "Pythagore : on soustrait les carrés.")] }); },
      () => { const [a, b, c] = pk(TRIP);
        return Qv(M("[AB]") + " est un diamètre de " + M(c) + " cm d'un cercle, et " + M("C") + " un point du cercle tel que " + M("AC = " + a) + " cm. Calcule " + M("BC") + " (en cm).", b, "Triangle rectangle en " + M("C") + " : " + M("BC^2 = " + c + "^2 - " + a + "^2 = " + b * b) + ", " + M("BC = " + b) + " cm.",
          { ctx: "cote", fig: GF.diam(70, { lAC: a + "", lBC: "?", lAB: c + "" }), guide: [GS("Le triangle est rectangle en " + M("C") + ", d'hypoténuse le diamètre. " + M(c + "^2 - " + a + "^2") + " = ?", b * b, M(b * b) + "."), GS(M("BC") + " = ?", b, M(b) + " cm.")],
            traps: [TR(Math.sqrt(c * c + a * a), "Le diamètre est l'hypoténuse : on soustrait.")] }); },
    ],
    2: [
      () => { const a = R.int(20, 70);
        return Qv(M("[AB]") + " est un diamètre d'un cercle et " + M("C") + " un point du cercle. " + M("\\widehat{CAB} = " + a + "°") + ". Combien mesure " + M("\\widehat{CBA}") + " ?", 90 - a, "Le triangle est rectangle en " + M("C") + " (cercle de Thalès) : " + M("180° - 90° - " + a + "° = " + (90 - a) + "°") + ".",
          { ctx: "angle", fig: GF.diam(2 * a, { lA: a + "°", lB: "?" }), guide: [GS("Un triangle inscrit dans un demi-cercle est rectangle. Combien mesure l'angle en " + M("C") + " ?", 90, "90°."), GS(M("\\widehat{CBA}") + " = 180° − 90° − " + a + "° = ?", 90 - a, deg(90 - a) + ".")],
            traps: [TR(180 - a, "Il y a trois angles : l'angle droit en C compte aussi."), TR(a, "Les deux angles aigus ne sont pas égaux : ils sont complémentaires.")] }); },
      () => { const a = R.int(20, 70);
        return Qv("La droite " + M("(PT)") + " est tangente en " + M("T") + " à un cercle de centre " + M("O") + ". " + M("\\widehat{OPT} = " + a + "°") + ". Combien mesure " + M("\\widehat{POT}") + " ?", 90 - a, "La tangente est perpendiculaire au rayon : " + M("\\widehat{OTP} = 90°") + ", donc " + M("\\widehat{POT} = 90° - " + a + "° = " + (90 - a) + "°") + ".",
          { ctx: "tangente-angle", fig: GF.tangent(1, 1 / Math.sin(a * Math.PI / 180), { lP: a + "°", lO: "?" }), guide: [GS("Angle entre la tangente et le rayon " + M("[OT]") + " ?", 90, "90°."), GS(M("\\widehat{POT}") + " = ?", 90 - a, deg(90 - a) + ".")], traps: [TR(180 - a, "Le triangle OTP a un angle droit en T : il reste 90° − " + a + "°.")] }); },
      () => { const [r, t, d] = pk(TRIP);
        return Qv("Une tangente issue d'un point " + M("P") + " touche un cercle de centre " + M("O") + " en " + M("T") + ". " + M("OP = " + d) + " cm et " + M("PT = " + t) + " cm. Quel est le rayon du cercle (en cm) ?", r, M("r^2 = " + d + "^2 - " + t + "^2 = " + r * r) + ", " + M("r = " + r) + " cm.",
          { ctx: "rayon", fig: GF.tangent(r, d, { lr: "r", ld: d + "", lt: t + "" }), guide: [GS("Triangle rectangle en " + M("T") + " : " + M(d + "^2 - " + t + "^2") + " = ?", r * r, M(r * r) + "."), GS("Rayon ?", r, M(r) + " cm.")], traps: [TR(d - t, "On soustrait les carrés, puis racine.")] }); },
      () => { const [a, b, c] = pk(TRIP);
        return Qv("Un triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AC = " + a + "\\text{ cm}") + " et " + M("BC = " + b + "\\text{ cm}") + ". Quel est le rayon de son cercle circonscrit (en cm) ?", c / 2, "Le cercle circonscrit a pour diamètre l'hypoténuse (Thalès) : " + M("AB = " + c) + " cm, rayon " + M(String(c / 2).replace(".", "{,}")) + " cm.",
          { ctx: "circonscrit", hint: "Le cercle circonscrit d'un triangle rectangle a pour diamètre l'hypoténuse : calcule d'abord l'hypoténuse (Pythagore).", fig: GF.diam(2 * Math.atan2(b, a) * 180 / Math.PI, { lAC: a + " cm", lBC: b + " cm", right: true, center: true }), guide: [GS("Pythagore : " + M("AB^2 = " + a + "^2 + " + b + "^2") + " = ?", c * c, M(a * a + " + " + b * b + " = " + c * c) + "."), GS(M("AB") + " (cm) ?", c, M("\\sqrt{" + c * c + "} = " + c) + " cm."), GS("L'hypoténuse est un diamètre du cercle circonscrit. Rayon ?", c / 2, M(String(c / 2).replace(".", "{,}")) + " cm.")], traps: [TR(c, "C'est le diamètre ; le rayon en est la moitié.")] }); },
    ],
    3: [
      /* 30.11 : deux tangentes issues de P, angle TPT' donné → angle au centre TOT' (deux angles droits, somme 360°). */
      () => { const p = R.int(32, 100), th = rad(90 - p / 2), dd = 1 / Math.sin(rad(p / 2));
        const fig = GEO().circle([0, 0], 1, "f-soft").pt("O", 0, 0).dot("O").pt("P", dd, 0).pt("T", Math.cos(th), Math.sin(th)).pt("U", Math.cos(th), -Math.sin(th), false).text([Math.cos(th), -Math.sin(th)], "T'", 10, 14)
          .seg("O", "T").seg("O", "U").seg("P", "T").seg("P", "U") /* 04.12 : pas d'équerre (tangente ⊥ rayon = propriété à utiliser) */.angle("P", "T", "U", "", { r: 16 }).text([dd, 0], p + "°", 18, -14) /* 01.12 (robot cercthales-3-ttb) : valeur hors du cerf-volant, elle touchait le cercle */.angle("O", "U", "T", "?", { r: 16 }).svg("deux tangentes issues de P");
        return Qv("Les droites " + M("(PT)") + " et " + M("(PT')") + " sont tangentes en " + M("T") + " et " + M("T'") + " au cercle de centre " + M("O") + ". " + M("\\widehat{TPT'} = " + p + "°") + ". Combien mesure l'angle " + M("\\widehat{TOT'}") + " ?", 180 - p,
          "Une tangente est perpendiculaire au rayon : " + M("\\widehat{OTP} = \\widehat{OT'P} = 90°") + ". La somme des angles du quadrilatère " + M("OTPT'") + " vaut " + M("360°") + " : " + M("\\widehat{TOT'} = 360° - 90° - 90° - " + p + "° = " + (180 - p) + "°") + ".",
          { ctx: "tangentes-angle", fig, guide: [GS("Angle entre une tangente et le rayon au point de contact ?", 90, "90°."), GS("Somme des angles d'un quadrilatère ?", 360, "360°."), GS(M("\\widehat{TOT'}") + " = ?", 180 - p, M("360° - 90° - 90° - " + p + "° = " + (180 - p) + "°") + ".")],
            traps: [TR(360 - p, "Les deux angles droits en T et en T' comptent aussi : 360° − 90° − 90° − " + p + "°."), TR(90 - p / 2, "C'est l'angle TOP (la moitié) ; l'angle TOT' est entier.")] }); },
      () => { const [r, t, d] = pk(TRIP);
        return Qv("D'un point " + M("P") + " à " + M(d) + " cm du centre " + M("O") + " d'un cercle de rayon " + M(r) + " cm, on trace les deux tangentes, qui touchent le cercle en " + M("T") + " et " + M("T'") + ". Quel est le périmètre du quadrilatère " + M("OTPT'") + " (en cm) ?", 2 * r + 2 * t, "Chaque tangente mesure " + M("\\sqrt{" + d + "^2 - " + r + "^2} = " + t) + " cm ; périmètre " + M("2 \\cdot " + r + " + 2 \\cdot " + t + " = " + (2 * r + 2 * t)) + " cm.",
          { ctx: "deux-tangentes", fig: GF.tangent(r, d, { lr: r + " cm", ld: d + " cm", both: true }), guide: [GS("Longueur d'une tangente " + M("PT") + " ?", t, M(t) + " cm."), GS("Le périmètre fait deux rayons et deux tangentes : ?", 2 * r + 2 * t, M(2 * r + 2 * t) + " cm.")], traps: [TR(2 * r + 2 * d, "Les côtés du quadrilatère sont OT, TP, PT', T'O (pas OP)."), TR(r + t, "Il y a deux rayons et deux tangentes.")] }); },
      () => { const [a, b, c] = pk(TRIP);
        return Qv(M("[AB]") + " est un diamètre de " + M(c) + " cm et " + M("C") + " un point du cercle tel que " + M("AC = " + a) + " cm. Calcule l'aire du triangle " + M("ABC") + " (en cm²).", (a * b) / 2, "Rectangle en " + M("C") + " : " + M("BC = \\sqrt{" + c * c + " - " + a * a + "} = " + b) + " ; aire " + M("\\frac{" + a + " \\cdot " + b + "}{2} = " + String((a * b) / 2).replace(".", "{,}")) + " cm².",
          { ctx: "aire", fig: GF.diam(2 * Math.atan2(b, a) * 180 / Math.PI, { lAB: c + " cm", lAC: a + " cm" }), guide: [GS(M("BC") + " (Pythagore) ?", b, M(b) + " cm."), GS("Aire (les cathètes sont base et hauteur) ?", (a * b) / 2, M(String((a * b) / 2).replace(".", "{,}")) + " cm².")], traps: [TR((a * c) / 2, "La base et la hauteur sont les deux cathètes AC et BC (pas le diamètre)."), TR(a * b, "Aire d'un triangle : on divise par 2.")] }); },
      () => { const a = R.int(20, 70);
        return Qv(M("[AB]") + " est un diamètre d'un cercle de centre " + M("O") + ", et " + M("C") + " un point du cercle. " + M("\\widehat{ACO} = " + a + "°") + ". Combien mesure " + M("\\widehat{BCO}") + " ?", 90 - a, "L'angle " + M("\\widehat{ACB}") + " est droit (Thalès) et vaut " + M("\\widehat{ACO} + \\widehat{BCO}") + " : " + M("90° - " + a + "° = " + (90 - a) + "°") + ".",
          { ctx: "decoupe", fig: GF.diam(2 * a, { lACO: a + "°", lBCO: "?" }), guide: [GS("Combien mesure " + M("\\widehat{ACB}") + " ?", 90, "90° (C sur le cercle de diamètre [AB])."), GS(M("\\widehat{BCO}") + " = ?", 90 - a, deg(90 - a) + ".")], traps: [TR(a, "Les deux parties de l'angle droit ne sont pas forcément égales."), TR(180 - a, "L'angle en C est droit : 90° − " + a + "°.")] }); },
    ],
  };

  /* ===================== 30.11 soir : cercthales en 11e, sans tangente (décision de l'enseignant) =====================
     La tangente (11ES2.04) n'est pas dans la théorie de 11e distribuée ni dans le champ de l'évaluation : en 11e, plus aucune
     question de tangente (la compétence reste au référentiel, sans question : « travaillée en classe »). Une entrée VARX par
     niveau (f.co = [11], f.only, comme eq1 et simil) tire les formes du cercle de Thalès, plus quatre formes nouvelles pour
     garder trois techniques par niveau (reconnaître l'angle droit, calculs d'angles, Thalès et Pythagore). Les autres
     classes (1re Collège, MP, France) gardent leur tirage (tangentes comprises). Défis et sujet : CO_X.hors[11] (/tangent/). */
  const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
  const CT11 = {
    /* 13.12 (enseignant, carte 5 du tri 11e : « cercthales cote au N2 seulement après un N1 de remplacement ») : N1 mâché, une
       propriété (le diamètre du cercle circonscrit est l'hypoténuse), tout sur la figure, question d'une ligne. */
    "diametre-circ": () => { const r = pk([2.5, 3, 3.5, 4, 4.5, 5, 6, 6.5, 7.5]), t = R.int(62, 80) /* étiquette du rayon loin de [AC] (360 px) */, rs = String(r).replace(".", "{,}");
      return Qv("Le triangle " + M("ABC") + ", rectangle en " + M("C") + ", est inscrit dans le cercle de centre " + M("O") + ". Combien mesure l'hypoténuse " + M("[AB]") + " (en cm) ?", 2 * r,
        "Le triangle est rectangle en " + M("C") + " : son hypoténuse " + M("[AB]") + " est un diamètre du cercle circonscrit (cercle de Thalès). " + M("AB = 2 \\cdot " + rs + " = " + String(2 * r).replace(".", "{,}")) + " cm.",
        { ctx: "diametre-circ", fig: GF.diam(t, { center: true, right: true, lOC: rs + " cm" }),
          guide: [GS("L'hypoténuse d'un triangle rectangle est un diamètre de son cercle circonscrit : " + M("AB = 2 \\cdot " + rs) + " = ?", 2 * r, M(String(2 * r).replace(".", "{,}")) + " cm.")],
          traps: [TR(r, "C'est le rayon ; l'hypoténuse est un diamètre, le double du rayon."), TR(r / 2, "L'hypoténuse est un diamètre : on double le rayon.")] }); },
    // C sur le cercle de diamètre [AB] : OC = rayon (une propriété)
    milieu: () => { const [a, b, c] = pk(TRIP);
      /* 12.12 (lecteur critique n° 9 et 10) : N1 = tout sur la figure (angle droit marqué : donnée de l'énoncé, O, 13 cm, « ? » sur [OC]) ;
         énoncé court ; pas à pas sans étape qui répète la question. */
      return Qv("Sur la figure, le triangle " + M("ABC") + " est rectangle en " + M("C") + " et " + M("O") + " est le milieu de l'hypoténuse " + M("[AB]") + ". Combien mesure " + M("OC") + " (en cm) ?", c / 2,
        "Le triangle est rectangle en " + M("C") + " : " + M("C") + " est sur le cercle de diamètre " + M("[AB]") + " (cercle de Thalès), de centre " + M("O") + ". " + M("OC") + " est un rayon : " + M("OC = " + c + " : 2 = " + String(c / 2).replace(".", "{,}")) + " cm.",
        { ctx: "milieu", fig: GF.diam(2 * Math.atan2(b, a) * 180 / Math.PI, { lAB: c + " cm", center: true, right: true, lOC: "?" }),
          hint: "Un triangle rectangle est inscrit dans le cercle qui a son hypoténuse pour diamètre. Que représente OC pour ce cercle ?",
          guide: [GS("Rectangle en " + M("C") + " : " + M("C") + " est sur le cercle de diamètre " + M("[AB]") + ". Diamètre de ce cercle (en cm) ?", c, M(c) + " cm."), GS(M("OC") + " est un rayon de ce cercle : " + M("OC") + " = ?", c / 2, M(c + " : 2 = " + String(c / 2).replace(".", "{,}")) + " cm.")],
          traps: [TR(c, M("OC") + " va du centre au cercle : est-ce le diamètre ?"), TR(a, M("AC") + " est un côté de l'angle droit, pas un rayon.")] }); },
    // réciproque : C sur le cercle de diamètre [AB] ⇔ angle droit en C (OC comparé au rayon)
    "rectangle-oc": () => { const r = R.int(3, 9), oc = pk([r, r, r + 1, r - 1, r + 2]), w = oc === r ? 0 : oc < r ? 1 : 2;
      const opts = [["oui : " + M("C") + " est sur le cercle de diamètre " + M("[AB]"), w === 0, M("OC \\ne " + r) + " : " + M("C") + " n'est pas sur le cercle."],
        ["non : " + M("C") + " est à l'intérieur du cercle", w === 1, w === 0 ? M("OC") + " vaut le rayon : " + M("C") + " est SUR le cercle." : M("OC = " + oc) + " est plus grand que le rayon."],
        ["non : " + M("C") + " est à l'extérieur du cercle", w === 2, w === 0 ? M("OC") + " vaut le rayon : " + M("C") + " est SUR le cercle." : M("OC = " + oc) + " est plus petit que le rayon."]];
      return choose("Le segment " + M("[AB]") + " est un diamètre d'un cercle de centre " + M("O") + " et de rayon " + M(r) + " cm. Un point " + M("C") + " (pas sur la droite " + M("(AB)") + ") est à " + M(oc) + " cm de " + M("O") + ". Le triangle " + M("ABC") + " est-il rectangle en " + M("C") + " ?", opts,
        "Le triangle " + M("ABC") + " est rectangle en " + M("C") + " seulement si " + M("C") + " est sur le cercle de diamètre " + M("[AB]") + ", c'est-à-dire si " + M("OC") + " vaut le rayon (" + M(r) + " cm). Ici " + M("OC = " + oc) + " cm : " + (w === 0 ? "oui." : w === 1 ? "non, " + M("C") + " est à l'intérieur." : "non, " + M("C") + " est à l'extérieur."),
        { ctx: "rectangle-oc", hint: "Compare OC au rayon : C est-il sur le cercle de diamètre [AB], dedans ou dehors ?", guide: [GS(M("OC = " + oc) + " cm et rayon " + M(r) + " cm. " + M("OC") + " est-il égal au rayon (1), plus petit (2) ou plus grand (3) ? Numéro de la bonne réponse ?", w + 1, w === 0 ? "(1) égal : C est sur le cercle, l'angle en C est droit." : w === 1 ? "(2) plus petit : C est à l'intérieur du cercle." : "(3) plus grand : C est à l'extérieur du cercle.")] }); },
    // angle au centre donné → angle inscrit → angle droit en C → troisième angle (trois propriétés)
    /* 11.12 (grille : N3 sans figure, réponse construite) : longueur qui place C sur le cercle ; rayon du cercle circonscrit */
    "long-cercle": () => { const [a, b, c] = pk(TRIP), k = pk([1, 2]), A = a * k, B = b * k, C = c * k, sw = R.rand() < 0.5, x = sw ? B : A, y = sw ? A : B;
      return Qv("Un triangle " + M("ABC") + " a pour côtés " + M("AB = " + C) + " cm et " + M("AC = " + x) + " cm. Quelle longueur faut-il donner à " + M("[BC]") + " (en cm) pour que le point " + M("C") + " soit sur le cercle de diamètre " + M("[AB]") + " ?", y,
        M("C") + " est sur le cercle de diamètre " + M("[AB]") + " exactement quand l'angle en " + M("C") + " est droit (cercle de Thalès) : " + M("BC^2 = AB^2 - AC^2 = " + C * C + " - " + x * x + " = " + y * y) + ", donc " + M("BC = " + y) + " cm.",
        { ctx: "long-cercle", guide: [GS("Pour que " + M("C") + " soit sur le cercle de diamètre " + M("[AB]") + ", l'angle en " + M("C") + " doit être droit : " + M("[AB]") + " est l'hypoténuse. " + M("BC^2 = AB^2 - AC^2") + " = ?", y * y, M(C * C + " - " + x * x + " = " + y * y) + "."), GS(M("BC") + " (cm) ?", y, M("\\sqrt{" + y * y + "} = " + y) + " cm.")],
          traps: [TR(Math.sqrt(C * C + x * x), M("[AB]") + " est le diamètre, donc l'hypoténuse : on soustrait."), TR(y * y, "C'est " + M("BC^2") + " : prends la racine."), TR(C / 2, "Ça, c'est le rayon du cercle.")] }); },
    "rayon-circ": () => { const [a, b, c] = pk(TRIP), k = pk([1, 2, 3]), A = a * k, B = b * k, C = c * k;
      return Qv("Le triangle " + M("RST") + " est rectangle en " + M("T") + ", avec " + M("RT = " + A) + " cm et " + M("ST = " + B) + " cm. Quel est le rayon du cercle qui passe par ses trois sommets (en cm) ?", C / 2,
        "Le triangle est rectangle en " + M("T") + " : son cercle circonscrit a pour diamètre l'hypoténuse " + M("[RS]") + " (cercle de Thalès). " + M("RS^2 = " + A + "^2 + " + B + "^2 = " + C * C) + ", " + M("RS = " + C) + " cm ; rayon " + M(C + " : 2 = " + String(C / 2).replace(".", "{,}")) + " cm.",
        { ctx: "rayon-circ", guide: [GS("Le centre du cercle est le milieu de l'hypoténuse. Hypoténuse " + M("RS") + " (cm) ?", C, M("\\sqrt{" + A * A + " + " + B * B + "} = " + C) + " cm."), GS("Rayon (cm) ?", C / 2, M(C + " : 2 = " + String(C / 2).replace(".", "{,}")) + " cm.")],
          traps: [TR(C, "C'est le diamètre : le rayon en est la moitié."), TR((A + B) / 2, "Le diamètre est l'hypoténuse (Pythagore), pas la somme des côtés.")] }); },
    /* 12.12 (lecteur critique n° 4 et 10 : l'ancienne forme se résolvait en une étape, OB = OC ; deux messages de piège dictaient le
       calcul) : vrai problème de niveau 3, trois propriétés (angle inscrit, cercle de Thalès, somme des angles), sans figure. C au-dessus
       de (AB), D au-dessous : \widehat{CAD} = \widehat{CAB} + \widehat{BAD}. */
    "angle-chaine": () => { const b = 2 * R.int(22, 68), e = R.int(25, 65), ans = b / 2 + 90 - e;
      const fig = circ({ A: 180, B: 0, C: b, D: 360 - (180 - 2 * e) }, ["AB", "AC", "AD", "BD", "OC"], [["O", "B", "C", b + "°", 16], ["B", "A", "D", e + "°", 20], ["A", "C", "D", "?", 22]]);
      return Qv(OC + M("[AB]") + " est un diamètre. " + M("C") + " et " + M("D") + " sont deux points du cercle, de part et d'autre de " + M("(AB)") + ". " + M("\\widehat{BOC} = " + b + "°") + " et " + M("\\widehat{ABD} = " + e + "°") + ". Combien mesure " + M("\\widehat{CAD}") + " ?", ans,
        "Le diamètre " + M("[AB]") + " coupe l'angle en deux : " + M("\\widehat{CAD} = \\widehat{CAB} + \\widehat{BAD}") + ". " + M("\\widehat{CAB} = " + b + "° : 2 = " + b / 2 + "°") + " (angle inscrit, moitié de l'angle au centre " + M("\\widehat{BOC}") + ") ; " + M("\\widehat{ADB} = 90°") + " (cercle de Thalès), donc " + M("\\widehat{BAD} = 180° - 90° - " + e + "° = " + (90 - e) + "°") + " ; " + M("\\widehat{CAD} = " + b / 2 + "° + " + (90 - e) + "° = " + ans + "°") + ".",
        { ctx: "angle-chaine", fig, hint: "Le diamètre [AB] coupe l'angle CAD en deux angles : calcule chacun dans son triangle.",
          guide: [GS("Plan : " + M("\\widehat{CAD}") + " est la somme de deux angles. Lesquels ? (1) " + M("\\widehat{CAB}") + " et " + M("\\widehat{BAD}") + " ; (2) " + M("\\widehat{CAB}") + " et " + M("\\widehat{ABD}") + " ; (3) " + M("\\widehat{BOC}") + " et " + M("\\widehat{BAD}"), 1, "(1) : le diamètre [AB] passe entre [AC] et [AD]."),
            GS(M("\\widehat{CAB}") + " intercepte le même arc " + M("BC") + " que l'angle au centre " + M("\\widehat{BOC}") + " : " + M("\\widehat{CAB}") + " = ?", b / 2, deg(b / 2) + "."),
            GS("Dans le triangle " + M("ABD") + " (angle droit en " + M("D") + ", cercle de Thalès) : " + M("\\widehat{BAD}") + " = ?", 90 - e, deg(90 - e) + "."),
            GS(M("\\widehat{CAD}") + " = ?", ans, deg(ans) + ".")],
          traps: [TR(b + 90 - e, "L'angle en A est un angle inscrit : vaut-il autant que l'angle au centre BOC ?"), TR(b / 2 + e, "L'angle de " + e + "° est en B, pas en A : quel est l'angle du triangle ABD en A ?"), TR(90 - e, "C'est seulement la partie BAD ; il reste la partie CAB."), TR(b / 2, "C'est seulement la partie CAB ; il reste la partie BAD.")] }); },
    // réciproque par Pythagore : C est-il sur le cercle de diamètre [AB] ?
    "sur-cercle": () => { const [a0, b0, c] = pk(TRIP), yes = R.rand() < 0.5, b = yes ? b0 : b0 + pk([1, -1, 2]), s = a0 * a0 + b * b;
      const opts = [["oui : " + M("AC^2 + BC^2 = AB^2") + ", le triangle est rectangle en " + M("C"), yes, M(a0 * a0 + " + " + b * b + " = " + s + " \\ne " + c * c) + " : pas d'angle droit en " + M("C") + "."],
        ["non : " + M("AC^2 + BC^2 \\ne AB^2") + ", l'angle en " + M("C") + " n'est pas droit", !yes, M(a0 * a0 + " + " + b * b + " = " + c * c) + " : le triangle est rectangle en " + M("C") + "."],
        ["on ne peut pas le savoir sans dessin", false, "le calcul (réciproque de Pythagore) suffit."]];
      return choose("Un triangle " + M("ABC") + " a pour côtés " + M("AB = " + c) + " cm, " + M("AC = " + a0) + " cm et " + M("BC = " + b) + " cm. Le point " + M("C") + " est-il sur le cercle de diamètre " + M("[AB]") + " ?", opts,
        M("AC^2 + BC^2 = " + a0 * a0 + " + " + b * b + " = " + s) + " et " + M("AB^2 = " + c * c) + (yes ? " : égaux, le triangle est rectangle en " + M("C") + " (réciproque de Pythagore), donc " + M("C") + " est sur le cercle de diamètre " + M("[AB]") + "." : " : différents, l'angle en " + M("C") + " n'est pas droit, donc " + M("C") + " n'est pas sur le cercle de diamètre " + M("[AB]") + "."),
        { ctx: "sur-cercle", guide: [GS(M("AC^2 + BC^2") + " = ?", s, M(a0 * a0 + " + " + b * b + " = " + s) + "."), GS(M("AB^2") + " = ?", c * c, M(c * c) + "."), GS("Numéro de la bonne réponse ?", yes ? 1 : 2, yes ? "(1)." : "(2).")] }); },
  };
  {
    const NF = (f) => () => { const q = f(); if (q) delete q.fig; return q; }; /* 11.12 : niveau 3 sans figure (croquis de l'élève) */
    const byCtx = (lv, cx) => CT[lv].filter((f) => { for (let s = 0; s < 40; s++) { try { const q = f(); if (q && q.ctx === cx) return true; } catch (e) { /* tirage */ } } return false; });
    const L11 = {
      1: [...byCtx(1, "thales-sommet"), CT11.milieu, CT11["diametre-circ"]], /* 13.12 (enseignant, carte 5) : angle et cote (deux propriétés enchaînées) au N2 */
      2: [...byCtx(2, "circonscrit"), ...byCtx(3, "decoupe"), CT11["rectangle-oc"], CT11["sur-cercle"], ...byCtx(2, "angle"), ...byCtx(1, "cote")], /* 11.12 (grille, décision 2) : QCM sur-cercle au niveau 2 */
      3: [...byCtx(3, "aire").map(NF), NF(CT11["angle-chaine"]), CT11["long-cercle"], CT11["rayon-circ"]], /* 11.12 (grille) : N3 sans figure, réponses construites */
    };
    if (typeof VARX !== "undefined") for (const lv of [1, 2, 3]) { const f = C11(() => pk(L11[lv])()); f.co = [11]; f.only = true; VARX.cercthales = VARX.cercthales || {}; VARX.cercthales[lv] = (VARX.cercthales[lv] || []).concat([f]); }
    globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
    Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { cercthales: [/tangent/i] });
    Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), { cercthales: { label: "Cercle de Thalès", ex: "\\widehat{ACB} = 90°", lesson: { titre: "Cercle de Thalès" } /* 12.12 (lecteur n° 2) : pas de tangente en 11e */,
      hint: "Un triangle inscrit dans un cercle dont un côté est un diamètre est rectangle (le diamètre est l'hypoténuse). Réciproquement, un triangle rectangle est inscrit dans le cercle qui a son hypoténuse pour diamètre." } });
  }

  const PROBS = {
    angles: [
      /* 30.11 : défi au format de l'évaluation de 11e (« Détermine la mesure de tous les angles indiqués », question 2). */
      () => { let g, a; do { g = R.int(40, 70); a = R.int(45, 78); } while (180 - a - g < 35 || 180 - a - g > 80 || a - (90 - g) < 12 || 90 - a < 10);
        const x = a - (90 - g), fig = circ({ A: 270 - g, B: 270 + g, C: 270 + g + 2 * a }, ["AB", "BC", "CA", "OA", "OB", "OC"], [["O", "A", "B", 2 * g + "°", 14], ["O", "B", "C", "γ", 22], ["A", "O", "C", x + "°", 30], ["A", "B", "O", "α", 18], ["C", "A", "B", "β"], ["B", "C", "O", "δ", 26]]);
        return P(OC + "Le triangle ABC est inscrit dans le cercle ; " + M("\\widehat{AOB} = " + 2 * g + "°") + " et " + M("\\widehat{OAC} = " + x + "°") + ". Détermine la mesure des angles indiqués (cite chaque fois la propriété utilisée).",
          [["a) α = angle OAB (°)", 90 - g], ["b) β = angle ACB (°)", g], ["c) γ = angle BOC (°)", 2 * a], ["d) δ = angle OBC (°)", 90 - a]],
          ["OA = OB : le triangle AOB est isocèle.", "Angle au centre = double de l'angle inscrit qui intercepte le même arc."],
          "a) " + (90 - g) + "° (triangle AOB isocèle, (180° − " + 2 * g + "°) ÷ 2) ; b) " + g + "° (angle inscrit, moitié de " + 2 * g + "°) ; c) " + 2 * a + "° (angle au centre, double de BAC = " + (90 - g) + "° + " + x + "° = " + a + "°) ; d) " + (90 - a) + "° (triangle BOC isocèle, (180° − " + 2 * a + "°) ÷ 2).", fig); },
      () => { let x, y; do { x = R.int(40, 70); y = R.int(40, 70); } while (180 - x - y < 35 || x === y);
        const fig = triBC(x, y, [["A", "L", "B", x + "°", 20], ["C", "A", "B", y + "°"], ["B", "C", "A", "α"], ["A", "B", "C", "β", 16], ["A", "K", "C", "γ", 22]], true);
        return P("La droite h passe par A et est parallèle à (BC). Détermine la mesure des angles indiqués (cite chaque fois la propriété utilisée).",
          [["a) α = angle ABC (°)", x], ["b) γ = angle entre h et [AC] (°)", y], ["c) β = angle BAC (°)", 180 - x - y]],
          ["h ∥ (BC) : cherche les angles alternes-internes.", "En A, les trois angles forment un angle plat."],
          "a) " + x + "° (alternes-internes) ; b) " + y + "° (alternes-internes) ; c) " + (180 - x - y) + "° (angle plat en A, ou somme des angles du triangle).", fig); },
      () => P("Deux parallèles " + M("d_1") + " et " + M("d_2") + " sont coupées par une sécante. À l'intersection avec " + M("d_1") + ", un angle mesure 62°.", [["a) Son angle opposé par le sommet", 62], ["b) Son angle adjacent sur d₁", 118], ["c) L'angle correspondant sur d₂", 62], ["d) L'angle alterne-interne de l'angle adjacent (b)", 118]],
          ["Opposés : égaux ; adjacents sur une droite : 180°.", "Correspondants et alternes-internes : égaux avec des parallèles."], "a) 62° ; b) 118° ; c) 62° ; d) 118°."),
      () => P("Dans un cercle de centre O, l'angle inscrit " + M("\\widehat{ACB}") + " mesure 35°.", [["a) Angle au centre AOB", 70], ["b) Angle OAB du triangle isocèle AOB", 55], ["c) Un autre angle inscrit AMB du même côté", 35]], ["Angle au centre = 2 × inscrit.", "Triangle isocèle : (180 − 70) ÷ 2."], "a) 70° ; b) 55° ; c) 35°."),
    ],
    cercthales: [
      () => P("Un triangle ABC est rectangle en C, avec AC = 6 cm et BC = 8 cm.", [["a) AB (cm)", 10], ["b) Rayon du cercle circonscrit (cm)", 5], ["c) Distance du milieu de [AB] au point C (cm)", 5]], ["Le cercle circonscrit a pour diamètre l'hypoténuse.", "C est sur ce cercle."], "a) 10 ; b) 5 ; c) 5 (C est sur le cercle de centre le milieu de [AB])."),
      () => P("D'un point P à 13 cm du centre O d'un cercle de rayon 5 cm, on trace les deux tangentes PT et PT'.", [["a) PT (cm)", 12], ["b) Aire du triangle OTP (cm²)", 30], ["c) Aire du quadrilatère OTPT' (cm²)", 60]], ["Rectangle en T : PT² = 13² − 5².", "Aire = cathètes ÷ 2."], "a) 12 ; b) 30 ; c) 60."),
    ],
  };

  /* 11.12 (/contenu, couverture « Je sais… » 11e, « justifier un calcul d'angle », 11ES2.06) : niveau 1, en 11e seulement
     (VARX plus bas) : juger une justification sur la figure, associer une propriété à sa relation. */
  const justifVF = () => { const a = R.int(38, 68), cas = pk(["ok-alt", "ok-corr", "sans-para", "co-int"]), para = cas !== "sans-para";
    const [r1, r2, nom] = cas === "ok-corr" ? (() => { const r = pk([1, 2, 3, 4]); return [r, r, "correspondants"]; })() : cas === "co-int" ? pk([[1, 4, "alternes-internes"], [2, 3, "alternes-internes"]]) : pk([[1, 3, "alternes-internes"], [2, 4, "alternes-internes"]]);
    const v = rv(a, r1), nm = pk(["Léa", "Noé", "Inès", "Yanis", "Maël"]), good = cas === "sans-para" ? 2 : cas === "co-int" ? 3 : 1;
    const opts = [["oui, la justification est correcte", good === 1, good === 2 ? "l'énoncé ne dit pas que les droites sont parallèles." : "ces deux angles ne sont pas " + nom + " : ils sont du même côté de la sécante, entre les droites."],
      ["non : rien ne dit que " + M("d_1") + " et " + M("d_2") + " sont parallèles", good === 2, "l'énoncé dit que les droites sont parallèles."],
      ["non : ces deux angles (entre les parallèles, du même côté de la sécante) sont supplémentaires, pas égaux", good === 3, good === 1 ? "ils sont bien " + nom + " : égaux." : "ils seraient égaux si les droites étaient parallèles ; le problème est ailleurs."]];
    const sol = good === 1 ? "Les droites sont parallèles et les angles sont " + nom + " : ils sont égaux, " + M("β = " + v + "°") + "."
      : good === 2 ? "La propriété des angles " + nom + " ne vaut que pour des droites PARALLÈLES ; ici, rien ne le dit (« ça a l'air parallèle » ne suffit pas)."
      : "Les deux angles sont entre les parallèles, du même côté de la sécante : ils sont supplémentaires, donc " + M("β = 180° - " + v + "° = " + (180 - v) + "°") + ".";
    return choose((para ? "Les droites " + M("d_1") + " et " + M("d_2") + " sont parallèles. " : "Deux droites " + M("d_1") + " et " + M("d_2") + " sont coupées par une sécante. ") + nm + " écrit : « " + M("β = " + v + "°") + " (angles " + nom + ") ». Sa justification est-elle correcte ?", opts, sol,
      { ctx: "justif-vf", fig: par(a, [[0, r1, v + "°"], [1, r2, "β"]]), guide: [GS("L'énoncé dit-il que les droites sont parallèles ? (1 = oui, 2 = non)", para ? 1 : 2, para ? "Oui." : "Non : c'est pourtant nécessaire."), GS("Numéro de la bonne réponse ?", good, "(" + good + ").")] }); };
  const JREL = [["opposés par le sommet", 1], ["alternes-internes, formés par deux parallèles et une sécante", 1], ["correspondants, formés par deux parallèles et une sécante", 1],
    ["entre deux parallèles, du même côté de la sécante", 2], ["adjacents et forment ensemble un angle plat", 2], ["les deux angles aigus d'un triangle rectangle", 4],
    ["l'angle inscrit " + M("α") + " et l'angle au centre " + M("β") + " interceptent le même arc", 3]];
  const justifRel = () => { const [d, g] = pk(JREL), rel = ["α = β", "α + β = 180°", "β = 2α", "α + β = 90°"];
    const why = { 1: "ces angles ont la même mesure.", 2: "ces angles sont supplémentaires (somme 180°).", 3: "l'angle au centre est le double de l'angle inscrit.", 4: "les deux angles aigus d'un triangle rectangle sont complémentaires (somme 90°)." };
    const opts = rel.map((r, i) => [M(r), i + 1 === g, "pas ici : " + why[g]]);
    return choose((/^l'angle/.test(d) ? d[0].toUpperCase() + d.slice(1) : "Les angles " + M("α") + " et " + M("β") + (/^les deux/.test(d) ? " sont " : " sont ") + d) + ". Quelle relation peut-on écrire pour justifier un calcul ?", opts, M(rel[g - 1]) + " : " + why[g],
      { ctx: "justif-relation" }); };

  const ALL = { angles: ANG, cercthales: CT };
  for (const [id, lv] of Object.entries(ALL)) {
    GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
    /* 11.12 (/contenu, grille tools/grille_difficulte.md, géométrie) : en 11e seulement (VARX f.co = [11], f.only ; la MP et la
       1re Collège gardent leur tirage) : niveau 3 SANS figure (énoncés complets, croquis de l'élève) ; les deux formes qui ne
       se comprennent qu'avec la figure (« angles marqués ») et le QCM « parallèles ou non » passent au niveau 2. */
    if (id === "angles" && typeof VARX !== "undefined") {
      const byC = (l, cs) => lv[l].filter((f) => { for (let t = 0; t < 40; t++) { try { const q = f(); if (q && cs.includes(q.ctx)) return true; } catch (e) { /* tirage */ } } return false; });
      const NF = (f) => () => { const q = f(); if (q) delete q.fig; return q; };
      /* 12.12 (audit 11e) : deux N3 neufs sans figure (≥ 6 formes au niveau 3 ; 3 propriétés enchaînées, dont un problème inverse) */
      const paraDeux = () => { let b, c; do { b = R.int(38, 75); c = R.int(38, 75); } while (b === c || b + c > 140 || b + c < 90);
        return Qv("Dans le triangle " + M("ABC") + ", la droite " + M("d") + " passe par " + M("A") + " et est parallèle à " + M("(BC)") + ". Du côté de " + M("B") + ", " + M("d") + " fait un angle de " + deg(b) + " avec " + M("[AB]") + " ; du côté de " + M("C") + ", elle fait un angle de " + deg(c) + " avec " + M("[AC]") + ". Combien mesure " + M("\\widehat{BAC}") + " ?", 180 - b - c,
          M("\\widehat{ABC} = " + b + "°") + " et " + M("\\widehat{ACB} = " + c + "°") + " (alternes-internes, " + M("d \\parallel (BC)") + ") ; " + M("\\widehat{BAC} = 180° - " + b + "° - " + c + "° = " + (180 - b - c) + "°") + " (somme des angles du triangle ; ou angle plat en " + M("A") + ").",
          { ctx: "para-deux", guide: [GS(M("\\widehat{ABC}") + " (alternes-internes avec l'angle de " + deg(b) + ") = ?", b, deg(b) + "."), GS(M("\\widehat{ACB}") + " = ?", c, deg(c) + "."), GS("Somme des angles du triangle : " + M("\\widehat{BAC}") + " = ?", 180 - b - c, deg(180 - b - c) + ".")],
            traps: [TR(b + c, "C'est la somme des deux angles à la base ; il reste 180° moins cette somme."), TR(180 - b, "Il faut retirer les DEUX angles reportés en B et en C.")] }); };
      const isoExt = () => { let e; do e = R.int(96, 132); while (e === 120 || e === 135);
        return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + ". On prolonge le côté " + M("[BC]") + " au-delà de " + M("C") + " jusqu'à un point " + M("D") + ". L'angle " + M("\\widehat{ACD}") + " mesure " + deg(e) + ". Combien mesure " + M("\\widehat{BAC}") + " ?", 2 * e - 180,
          M("\\widehat{ACB} = 180° - " + e + "° = " + (180 - e) + "°") + " (angle plat en " + M("C") + ") ; " + M("\\widehat{ABC} = " + (180 - e) + "°") + " (triangle isocèle en " + M("A") + ") ; " + M("\\widehat{BAC} = 180° - 2 \\cdot " + (180 - e) + "° = " + (2 * e - 180) + "°") + " (somme des angles).",
          { ctx: "iso-exterieur", guide: [GS(M("B") + ", " + M("C") + " et " + M("D") + " sont alignés : " + M("\\widehat{ACB}") + " = ?", 180 - e, deg(180 - e) + "."), GS("Triangle isocèle en " + M("A") + " : " + M("\\widehat{ABC}") + " = ?", 180 - e, deg(180 - e) + "."), GS(M("\\widehat{BAC}") + " = ?", 2 * e - 180, deg(2 * e - 180) + ".")],
            traps: [TR(180 - e, "C'est l'angle ACB ; l'angle demandé est au sommet A."), TR(360 - 2 * e, "C'est la somme des deux angles à la base : il reste 180° moins cette somme.")] }); };
      const isoR = byC(1, ["iso-rayons"]); /* 13.12 (enseignant, carte 5 du tri 11e) : iso-rayons (isocèle puis somme des angles : deux propriétés) au N2 */
      const L = { 1: lv[1].filter((f) => !isoR.includes(f)).concat([justifVF, justifRel]), 2: lv[2].concat(byC(3, ["chaine-proprietes", "paralleles-ou-non", "equation", "plat"]), isoR), 3: byC(3, ["chaine-cercle", "chaine-diametre", "equation-cercle", "para-iso"]).map(NF).concat([paraDeux, isoExt]) }; /* 12.12 (audit de difficulté 11e) : equation (alternes-internes) et plat = une propriété puis une équation, comme chaine-proprietes : N2 */
      for (const l of [1, 2, 3]) { if (!L[l].length) continue; const f = () => { for (let t = 0; t < 14; t++) { const q = pk(L[l])(); if (q && (l < 3 || !/marqu/.test(q.q))) { q.co = [11]; return q; } } return null; };
        f.co = [11]; f.only = true; f.lv11 = true; VARX.angles = VARX.angles || {}; VARX.angles[l] = (VARX.angles[l] || []).filter((g) => !(g.only && g.co && g.co.includes(11))).concat([f]); }
    }
    if (typeof VAR !== "undefined") VAR[id] = {};
    if (typeof PROB !== "undefined") delete PROB[id];
    PROB_EXTRA[id] = PROBS[id];
  }
  Object.assign(HINTS_EXTRA, {
    angles: "Opposés par le sommet : égaux. Adjacents sur une droite : 180°. Avec des parallèles, correspondants et alternes-internes : égaux. Angle au centre = 2 × angle inscrit.",
    cercthales: "Un triangle inscrit dans un demi-cercle est rectangle (le diamètre est l'hypoténuse). La tangente est perpendiculaire au rayon au point de contact.",
  });
  if (typeof COMPS !== "undefined") Object.assign(COMPS, {
    /* 30.11 : niveaux = difficulté (une, deux, trois propriétés enchaînées) ; les techniques sont dans TECH. */
    angles: ["Trouver un angle avec une propriété (sommet, parallèles, cercle)", "Enchaîner deux propriétés", "Enchaîner trois propriétés, équations d'angles"],
    cercthales: ["Reconnaître le cercle de Thalès, tangente et Pythagore", "Angles et longueurs avec Thalès ou une tangente", "Deux tangentes, aires, angle droit découpé"],
  });
  /* 30.11 (« prêt pour le test » 11e, ch. 7) : techniques (grille « Je sais… » et test complet du Jour J hors CO ; au CO, les
     lignes sont les compétences du référentiel, formes choisies par tools/ref_co.py FORMES). Chaque niveau en mélange au moins 3. */
  if (typeof TECH !== "undefined") Object.assign(TECH, {
    angles: [
      ["Angles opposés par le sommet, adjacents, supplémentaires ; somme des angles d'un triangle", ["oppose", "adjacent", "plat-trois", "plat", "tri-exterieur", "iso-exterieur"]],
      ["Angles correspondants et alternes-internes (droites parallèles)", ["correspondants", "alternes", "co-internes", "alternes-externes", "deux-etapes", "equation", "chaine-proprietes", "para-triangle", "para-iso", "para-deux"]],
      ["Angle inscrit et angle au centre ; triangle isocèle formé par deux rayons", ["centre", "inscrit", "meme-arc", "iso-rayons", "isocele", "inscrit-base", "inscrit-obtus", "meme-arc-tri", "quadri-inscrit", "chaine-cercle", "chaine-diametre", "equation-cercle"]],
      ["Citer la propriété utilisée, justifier (parallèles ou non ?)", ["propriete", "paralleles-ou-non", "justif-vf", "justif-relation"]],
    ],
    cercthales: [
      /* 30.11 soir : reconnaître (et réciproque) séparé des calculs d'angles : trois techniques par niveau en 11e sans la tangente */
      ["Cercle de Thalès : reconnaître l'angle droit, réciproque", ["thales-sommet", "milieu", "rectangle-oc", "sur-cercle"]],
      ["Cercle de Thalès : calculs d'angles", ["angle", "decoupe", "angle-chaine"]],
      ["Cercle de Thalès et Pythagore : côtés, rayon du cercle circonscrit, aire", ["cote", "circonscrit", "aire", "long-cercle", "rayon-circ", "diametre-circ"]],
      ["Tangente au cercle (perpendiculaire au rayon)", ["tangente", "tangente-angle", "rayon", "deux-tangentes", "tangentes-angle"]],
    ],
  });
})();

// @paquet 11s — 14.12 (/contenu, synthèse b4) : indices propres à chaque forme des notions de 11e et de 1re (indicesForme, src/generators.js : le premier pas de CETTE question, sans calcul tout fait ni résultat) ; « des: 11 » : servis à partir de la 11e (et en MP, en France), jamais chargés en 9e–10e (poids).
indicesForme("angles", {
  "justif-relation": "Des angles correspondants, formés par deux parallèles et une sécante, ont-ils la même mesure ou une somme de 180° ?",
  "justif-vf": "Pour utiliser des angles alternes-internes, il faut savoir que les droites sont parallèles : regarde ce que dit l'énoncé et la position des angles.",
  "iso-exterieur": "B, C et D sont alignés : l'angle ACD et l'angle ACB font ensemble un angle plat ; puis utilise le triangle isocèle.",
}, { des: 11 });
indicesForme("cercthales", {
  "diametre-circ": "Un triangle rectangle inscrit dans un cercle a son hypoténuse sur un diamètre : relie-la au rayon.",
}, { des: 11 });
