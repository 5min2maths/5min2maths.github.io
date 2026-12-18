// 26.11 (agent perco) · Cycle d'orientation (9e–11e) : items du Plan d'études romand (PER, MSN 31–33) qui n'avaient
// encore aucune question (rapport de l'agent du référentiel, tools/ref_co.py). Niveaux vérifiés dans le PER et les MER 2024.
//  - isom (9e, repris en 10e et 11e) : reconnaître et nommer les isométries d'après une figure (31-TR1), anticiper la
//    position d'une figure après une ou deux isométries (31-TR4). Rotation (10e) : formes réservées aux classes 10e+.
//  - ensco (9e, repris en 10e et 11e) : ensembles de nombres N, Z, Q (9e), R et irrationnels (10e+) (32-NB9).
//  - numer (9e seulement depuis le 07.12) : systèmes de numération : positionnel, égyptien, babylonien (base 60) (32-NB10) ;
//    romain et binaire dans les maths curieuses (07.12).
//  - fctlec (9e, repris en 10e et 11e) : lire un graphique ou un tableau (33-FO2), reconnaître une situation de
//    proportionnalité, affine ou autre (33-FO1) ; le mot « affine » seulement à partir de la 10e.
//  - litconv (10e, repris en 11e) : conventions d'écriture algébrique (33-LI1), expressions équivalentes (33-LI4).
//  - Formes ajoutées à des notions existantes (VARX, sans toucher leurs générateurs) : simil (homothéties : centre,
//    rapport, image d'un point et d'une longueur, rapport négatif ; 31-TR3, 31-TR8) et volcone (cône et sphère :
//    solides de révolution, sections, génératrice ; 31-SO2). Une seule entrée VARX par niveau, qui ne prend qu'une
//    part des tirages (la notion garde ses formes d'origine).
// Questions à choix : propositions numérotées, réponse = le numéro (format « valeur » déjà supporté) ; q.choix marque
// ces questions (src/engine.js : « 1 » n'y est pas une réponse triviale). Outils : TRX (src/trx.js). Contrôles :
// tests/perco.html. Paquet commun (build.py) : notions de 9e à 11e.
(function () {
  if (typeof NOTIONS === "undefined" || typeof GEN === "undefined" || typeof TRX === "undefined") return;
  const { pk, nz, r6, QN, QP, GR, GP, TR, TP, P, reg, W, toi, sv, tx, ln, pg } = TRX;
  const fT = (v) => nb(r6(v)); /* nombre décimal en formule (2{,}5), jamais en fraction */
  const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const CO10 = [10, 11, 12, 13, 14, 15]; /* formes réservées aux classes à partir de la 10e (Collège compris) */
  const nT = (v) => M(fT(v)); /* nombre en formule */
  const dS = (v) => String(r6(v)).replace(".", ","); /* nombre en texte simple */
  /* Question à choix. opts = [[proposition, explication si on la choisit à tort]…] ; o.good = indice de la bonne (0 par
     défaut) ; o.fixed = garder l'ordre (ensembles N, Z, Q, R) ; o.co = classes où la forme est proposée. */
  const QC = (q, opts, sol, o) => {
    const good = o.good || 0, ord = o.fixed ? opts.map((_, i) => i) : shuf(opts.map((_, i) => i)), k = ord.indexOf(good) + 1;
    const list = ord.map((i, j) => "<br><b>" + (j + 1) + ")</b>&nbsp; " + opts[i][0]).join("");
    const traps = ord.map((i, j) => (i !== good ? TR(j + 1, opts[i][1]) : null)).filter(Boolean);
    const guide = (o.guide || []).concat([GR("Numéro de la bonne proposition ?", k, "La proposition " + k + " : " + opts[good][0] + (/[.!?…]\s*$/.test(String(opts[good][0]).replace(/<[^>]+>/g, "")) ? "" : "."))]);
    const x = QN(q + list + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", Object.assign({}, o, { guide, traps }));
    x.choix = opts.length; x.shownOk = true; if (o.co) x.co = o.co;
    return x;
  };
  const tag = (q, co) => { if (q && co) q.co = co; return q; };

  // ======================= isom : reconnaître une isométrie, enchaîner deux isométries =======================
  /* Figures sans symétrie propre (l'isométrie qui envoie F sur F' est alors unique) : polygones sur le quadrillage,
     « at » = point intérieur où l'on écrit le nom. */
  const SH = [
    { pts: [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [0, 3]], at: [0.5, 0.6] },
    { pts: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 3], [0, 3]], at: [0.5, 0.6] },
    { pts: [[0, 0], [3, 0], [0, 2]], at: [0.75, 0.6] },
    { pts: [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], at: [0.5, 0.6] },
  ];
  const TF = {
    T: (dx, dy) => ([x, y]) => [x + dx, y + dy],
    V: (c) => ([x, y]) => [2 * c - x, y],
    H: (c) => ([x, y]) => [x, 2 * c - y],
    C: (cx, cy) => ([x, y]) => [2 * cx - x, 2 * cy - y],
    Q: (cx, cy, s) => ([x, y]) => (s > 0 ? [cx - (y - cy), cy + (x - cx)] : [cx + (y - cy), cy - (x - cx)]),
  };
  const bbox = (pts) => [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
  const apart = (a, b) => { const A = bbox(a), B = bbox(b); return A[1] < B[0] || B[1] < A[0] || A[3] < B[2] || B[3] < A[2]; };
  /* figures sur un quadrillage (sans repère) : shapes = [{ pts, cls, lab, at }] ; null si trop grand pour 360 px */
  const gfig = (shapes, lab) => {
    const all = shapes.flatMap((s) => s.pts), [a, b, c, d] = bbox(all), x0 = a - 1, x1 = b + 1, y0 = c - 1, y1 = d + 1;
    if (x1 - x0 > 16 || y1 - y0 > 11) return null;
    const u = Math.min(24, 296 / (x1 - x0), 230 / (y1 - y0)), Wd = Math.round((x1 - x0) * u + 4), Hd = Math.round((y1 - y0) * u + 4);
    const X = (x) => 2 + (x - x0) * u, Y = (y) => 2 + (y1 - y) * u;
    let g = "";
    for (let x = x0; x <= x1; x++) g += ln(X(x), Y(y0), X(x), Y(y1), "f-grid");
    for (let y = y0; y <= y1; y++) g += ln(X(x0), Y(y), X(x1), Y(y), "f-grid");
    for (const s of shapes) { g += pg(s.pts.map(([x, y]) => [X(x), Y(y)]), s.cls || "f-shape", ' stroke-width="2"'); if (s.lab) g += tx(X(s.at[0]), Y(s.at[1]) + 5, s.lab, "middle", 14); }
    return sv(Wd, Hd, g, lab || "figures sur un quadrillage");
  };
  const NOM = { T: "une translation", A: "une symétrie axiale", C: "une symétrie centrale", Q: "une rotation d'un quart de tour" };
  /* explication quand on choisit « ch » alors que la transformation est « re » */
  const WHY = (ch, re) => ({
    T: { A: "F' est retournée, comme dans un miroir : une translation ne retourne jamais une figure.", C: "F' a fait un demi-tour : une translation fait seulement glisser la figure, sans la tourner.", Q: "F' a tourné d'un quart de tour : une translation ne fait pas tourner la figure." },
    A: { T: "Une symétrie axiale retourne la figure, comme un miroir ; ici F' n'est pas retournée : elle a seulement glissé.", C: "Une symétrie axiale retourne la figure ; ici F' n'est pas retournée : elle a fait un demi-tour.", Q: "Une symétrie axiale retourne la figure ; ici F' n'est pas retournée : elle a tourné d'un quart de tour." },
    C: { T: "Une symétrie centrale fait faire un demi-tour à la figure ; ici F' a gardé la même orientation que F : elle a seulement glissé.", A: "F' est retournée comme dans un miroir ; une symétrie centrale (un demi-tour) ne retourne pas la figure.", Q: "F' n'a tourné que d'un quart de tour ; une symétrie centrale, c'est un demi-tour (180°)." },
    Q: { T: "F' n'a pas tourné : elle a seulement glissé.", A: "F' est retournée comme dans un miroir ; une rotation ne retourne pas la figure.", C: "F' a fait un demi-tour (180°), pas un quart de tour : c'est une symétrie centrale." },
  })[ch][re];
  /* image de F par une isométrie de type t, placée à côté de F (boîtes séparées) */
  const isoImg = (t, F) => {
    const [, x1, y0, y1] = bbox(F);
    if (t === "T") { const dx = pk([1, -1]) * R.int(4, 7), dy = R.int(-3, 3); return TF.T(dx, dy); }
    if (t === "A") return R.rand() < 0.6 ? TF.V(x1 + R.int(1, 2)) : TF.H(y1 + R.int(1, 2));
    if (t === "C") return TF.C(x1 + 1, R.int(y0, y1));
    return TF.Q(x1 + 1, y1 + R.int(0, 1), pk([1, -1]));
  };
  const nomIso = (types, co) => () => {
    const S = pk(SH), t = pk(types), f = isoImg(t, S.pts), F2 = S.pts.map(f);
    if (!apart(S.pts, F2)) return null;
    const fig = gfig([{ pts: S.pts, at: S.at, lab: "F" }, { pts: F2, at: f(S.at), lab: "F'", cls: "f-shape2" }], "figure F et son image F'");
    if (!fig) return null;
    const opts = [t].concat(types.filter((u) => u !== t)).map((u) => [NOM[u], u === t ? "" : WHY(u, t)]);
    const ret = t === "A" ? 1 : 0;
    return QC("La figure F' est l'image de la figure F par une isométrie. Laquelle ?", opts,
      t === "A" ? "F' est retournée, comme dans un miroir : c'est une symétrie axiale." : t === "T" ? "F' a la même orientation que F : elle a seulement glissé, c'est une translation." : t === "C" ? "F' n'est pas retournée, mais elle a fait un demi-tour : c'est une symétrie centrale." : "F' n'est pas retournée et elle a tourné d'un quart de tour : c'est une rotation.",
      { ctx: types.length > 3 ? "nom4" : "nom3", fig, co,
        guide: [GR("F' est-elle retournée par rapport à F, comme dans un miroir ? Tape 1 pour oui, 0 pour non.", ret, ret ? "Oui : seule la symétrie axiale retourne une figure." : "Non : ce n'est pas une symétrie axiale.")] });
  };
  /* trois images numérotées (translation, symétrie axiale, symétrie centrale) : laquelle est l'image par … ? */
  const laquelle = () => {
    const S = pk(SH), F = S.pts, [x0, x1, y0, y1] = bbox(F);
    const fs = { T: TF.T(R.int(-2, 2), y1 - y0 + R.int(1, 2)), A: TF.V(x0 - 1), C: TF.C(x1 + 1, R.int(y0, y1)) };
    const ks = shuf(["T", "A", "C"]), imgs = ks.map((k) => F.map(fs[k]));
    for (let i = 0; i < 3; i++) { if (!apart(F, imgs[i])) return null; for (let j = i + 1; j < 3; j++) if (!apart(imgs[i], imgs[j])) return null; }
    const fig = gfig([{ pts: F, at: S.at, lab: "F" }].concat(imgs.map((p, i) => ({ pts: p, at: fs[ks[i]](S.at), lab: String(i + 1), cls: "f-shape2" }))), "figure F et trois images numérotées");
    if (!fig) return null;
    const t = pk(["T", "A", "C"]), k = ks.indexOf(t) + 1;
    const traps = ks.map((u, i) => (u !== t ? TR(i + 1, "La figure " + (i + 1) + " est l'image de F par " + NOM[u] + ". " + WHY(t, u).replace(/^F'/, "Elle").replace(/F'/g, "elle")) : null)).filter(Boolean);
    const x = QN("Les figures 1, 2 et 3 sont les images de F par une translation, une symétrie axiale et une symétrie centrale. Quelle figure est l'image de F par " + NOM[t] + " ? Tape son numéro.", k,
      "La figure " + k + " : " + (t === "A" ? "elle est retournée, comme dans un miroir." : t === "T" ? "elle a la même orientation que F, elle a seulement glissé." : "elle n'est pas retournée, mais elle a fait un demi-tour.") ,
      { ctx: "laquelle", fig, traps, guide: [GR("Combien de figures sont retournées par rapport à F, comme dans un miroir ?", 1, "Une seule : l'image par la symétrie axiale."), GR("Numéro de la figure cherchée ?", k, "La figure " + k + ".")] });
    x.choix = 3; x.shownOk = true; return x;
  };
  const XY = (p) => M("(" + p.map(fT).join(" \\,;\\, ") + ")"), XYn = (n, p) => M(n + "(" + p.map(fT).join(" \\,;\\, ") + ")");
  const box = (ps, m = 1) => ({ xr: [Math.min(-1, ...ps.map((p) => p[0])) - m, Math.max(1, ...ps.map((p) => p[0])) + m], yr: [Math.min(-1, ...ps.map((p) => p[1])) - m, Math.max(1, ...ps.map((p) => p[1])) + m] });
  const plotPts = (pts, o = {}) => { const b = box(pts.map((p) => p.slice(0, 2)).concat((o.vlines || []).map((x) => [x, pts[0][1]]))); /* 10.12 (planche figures) : l'axe x = c tracé dans le cadre (x = 3 tombait hors du quadrillage) */ return FIG.plot([], pts, Object.assign({ numbers: true, xr: b.xr, yr: b.yr, step: b.xr[1] - b.xr[0] > 12 || b.yr[1] - b.yr[0] > 12 ? 2 : 1, maxH: 300 }, o)); };
  const un = (n) => Math.abs(n) + (Math.abs(n) > 1 ? " unités" : " unité");
  const deplace = (dx, dy) => [dx ? un(dx) + (dx > 0 ? " vers la droite" : " vers la gauche") : "", dy ? un(dy) + (dy > 0 ? " vers le haut" : " vers le bas") : ""].filter(Boolean).join(" et ");
  const IS = {
    1: [
      nomIso(["T", "A", "C"]),
      () => { const A = [R.int(-4, 1), R.int(-3, 1)], B = [A[0] + R.int(2, 4), A[1] + R.int(-1, 1)], C = [A[0] + R.int(0, 2), A[1] + R.int(2, 4)], dx = nz(-4, 4), dy = nz(-3, 3);
        const A2 = [A[0] + dx, A[1] + dy], C2 = [C[0] + dx, C[1] + dy];
        if (C2[0] === A[0] && C2[1] === A[1]) return null;
        if ([B, C].some((P) => Math.abs(P[0] - A2[0]) + Math.abs(P[1] - A2[1]) <= 1)) return null; /* 18.12 (/contenu, robot) : A' sur ou contre B ou C : étiquettes superposées */
        return QP("Le triangle " + M("ABC") + " est dessiné dans un repère. Une translation envoie le sommet " + M("A") + " sur le point " + M("A'") + ". Quelles sont les coordonnées de " + M("C'") + ", l'image de " + M("C") + " par cette translation ? Réponds « x ; y ».", C2,
          "De " + M("A") + " à " + M("A'") + ", on se déplace de " + deplace(dx, dy) + ". On fait le même déplacement depuis " + XYn("C", C) + " : " + XYn("C'", C2) + ".",
          { ctx: "translation-image", fig: plotPts([[A[0], A[1], "A"], [B[0], B[1], "B"], [C[0], C[1], "C"], [A2[0], A2[1], "A'"]], { polys: [[A, B, C]] }),
            guide: [GR("De combien d'unités se déplace-t-on horizontalement de " + M("A") + " à " + M("A'") + " (vers la droite : positif, vers la gauche : négatif) ?", dx, M(fT(A2[0]) + " - (" + fT(A[0]) + ") = " + dx) + "."), GR("Et verticalement (vers le haut : positif) ?", dy, M(fT(A2[1]) + " - (" + fT(A[1]) + ") = " + dy) + "."), GP("Coordonnées de " + M("C'") + " ?", C2, XY(C2) + ".")],
            traps: [TP([C[0] - dx, C[1] - dy], "Le déplacement va de A vers A' : on l'ajoute aux coordonnées de C, dans le même sens."), TP(A2, "C'est A' ; on demande l'image de C."), TP([C[0] + dy, C[1] + dx], "Le déplacement horizontal s'ajoute à l'abscisse (x), le vertical à l'ordonnée (y).")] }); },
      () => { const a = R.int(25, 80), b = R.int(30, 100), c = 180 - a - b; if (c < 20 || a === b || b === c || a === c) return null; const t = pk(["une translation", "une symétrie axiale", "une symétrie centrale"]);
        return QN("Le triangle " + M("A'B'C'") + " est l'image du triangle " + M("ABC") + " par " + t + ". Dans " + M("ABC") + ", l'angle en " + M("A") + " mesure " + M(a + "°") + " et l'angle en " + M("B") + " mesure " + M(b + "°") + ". Combien mesure l'angle en " + M("C'") + " (en degrés) ?", c,
          "Une isométrie conserve les angles : l'angle en " + M("C'") + " est égal à l'angle en " + M("C") + ", " + M("180° - " + a + "° - " + b + "° = " + c + "°") + ".",
          { ctx: "conserve-angle", guide: [GR("Angle en " + M("C") + " dans " + M("ABC") + " (somme des angles : 180°) ?", c, M("180 - " + a + " - " + b + " = " + c) + "."), GR("Une isométrie conserve les angles : angle en " + M("C'") + " ?", c, M(c + "°") + ".")],
            traps: [TR(a + b, "La somme des trois angles vaut 180° : il faut soustraire " + a + " + " + b + " de 180."), TR(180 - c, "C'est la somme des angles en A et B ; l'angle en C' vaut 180° moins cette somme."), TR(360 - a - b, "La somme des angles d'un triangle vaut 180°, pas 360°.")] }); },
      () => { const L = R.int(4, 12), l = R.int(2, L - 1), t = pk(["une translation", "une symétrie axiale", "une symétrie centrale", "une rotation"]), q = pk([["rectangle", "ABCD"], ["parallélogramme", "ABCD"]]);
        return QN("Le " + q[0] + " " + M("A'B'C'D'") + " est l'image du " + q[0] + " " + M(q[1]) + " par " + t + ". On sait que " + M("AB = " + L) + " cm et " + M("BC = " + l) + " cm. Quel est le périmètre de " + M("A'B'C'D'") + " (en cm) ?", 2 * (L + l),
          "Une isométrie conserve les longueurs : " + M("A'B' = " + L) + " cm et " + M("B'C' = " + l) + " cm. Périmètre : " + M("2 \\cdot (" + L + " + " + l + ") = " + 2 * (L + l)) + " cm.",
          { ctx: "conserve-perimetre", hint: "Une isométrie conserve les longueurs : les côtés de l'image mesurent comme ceux de la figure de départ." /* 02.12 (revue n° 8) : indice propre à la forme */, guide: [GR("Une isométrie conserve les longueurs : " + M("A'B'") + " (en cm) ?", L, M(L) + " cm."), GR("Périmètre de " + M("A'B'C'D'") + " ?", 2 * (L + l), M(2 * (L + l)) + " cm.")],
            traps: [TR(L + l, "Le périmètre fait le tour : deux longueurs et deux largeurs."), TR(L * l, "Ça, c'est l'aire (pour un rectangle) ; on demande le périmètre.")] }); },
    ],
    2: [
      laquelle,
      () => { const A = [R.int(-5, 3), R.int(-4, 4)], Cc = [R.int(-2, 3), R.int(-2, 3)], A2 = [2 * Cc[0] - A[0], 2 * Cc[1] - A[1]];
        if (A2[0] === A[0] || A2[1] === A[1] || Math.abs(A2[0]) > 7 || Math.abs(A2[1]) > 6) return null;
        return QP("La figure F' est l'image de F par une symétrie centrale. Le sommet " + XYn("A", A) + " a pour image " + XYn("A'", A2) + ". Quelles sont les coordonnées du centre de symétrie ? Réponds « x ; y ».", Cc,
          "Le centre est le milieu de " + M("[AA']") + " : " + M("\\left(\\frac{" + fT(A[0]) + " + " + fT(A2[0]) + "}{2} \\,;\\, \\frac{" + fT(A[1]) + " + " + fT(A2[1]) + "}{2}\\right) = (" + Cc.map(fT).join(" \\,;\\, ") + ")") + ".",
          { ctx: "centre", fig: plotPts([[A[0], A[1], "A"], [A2[0], A2[1], "A'"]]),
            guide: [GR("Le centre est le milieu de " + M("[AA']") + ". Son abscisse ?", Cc[0], M("(" + fT(A[0]) + " + " + fT(A2[0]) + ") : 2 = " + fT(Cc[0])) + "."), GR("Son ordonnée ?", Cc[1], M("(" + fT(A[1]) + " + " + fT(A2[1]) + ") : 2 = " + fT(Cc[1])) + "."), GP("Centre ?", Cc, XY(Cc) + ".")],
            traps: [TP([A[0] + A2[0], A[1] + A2[1]], "Le milieu : on additionne, puis on divise par 2."), TP([(A2[0] - A[0]) / 2, (A2[1] - A[1]) / 2], "Pour le milieu, on additionne les coordonnées (on ne les soustrait pas), puis on divise par 2."), TP([0, 0], "Le centre n'est pas forcément l'origine : c'est le milieu de [AA'].")] }); },
      () => { const y = nz(-4, 4), c = nz(-3, 4), a = c - R.int(2, 5), b = 2 * c - a, v = R.rand() < 0.5;
        const A = v ? [a, y] : [y, a], A2 = v ? [b, y] : [y, b], ax = v ? "x" : "y";
        return QN("La figure F' est l'image de F par une symétrie axiale d'axe " + (v ? "vertical" : "horizontal") + ". Le sommet " + XYn("A", A) + " a pour image " + XYn("A'", A2) + ". L'axe a pour équation " + M(ax + " = k") + ". Que vaut " + M("k") + " ?", c,
          "L'axe passe par le milieu de " + M("[AA']") + " : " + M("k = \\frac{" + fT(a) + " + " + fT(b) + "}{2} = " + fT(c)) + ".",
          { ctx: "axe", fig: plotPts([[A[0], A[1], "A"], [A2[0], A2[1], "A'"]]),
            guide: [GR("L'axe passe par le milieu de " + M("[AA']") + ". " + (v ? "Abscisses" : "Ordonnées") + " de " + M("A") + " et " + M("A'") + " : leur somme ?", a + b, M(fT(a) + " + " + fT(b) + " = " + (a + b)) + "."), GR(M("k") + " = cette somme divisée par 2 ?", c, M(fT(c)) + ".")],
            traps: [TR(a + b, "On divise la somme par 2 : l'axe est à mi-chemin entre A et A'."), TR((b - a) / 2, "C'est la distance de A à l'axe ; on demande la position de l'axe."), TR(y, "Cette coordonnée ne change pas ; l'axe est " + (v ? "vertical : cherche son abscisse." : "horizontal : cherche son ordonnée."))] }); },
      nomIso(["T", "A", "C", "Q"], CO10),
    ],
    3: [
      () => { const a = R.int(-4, 4), b = R.int(-3, 3), c = nz(-3, 3), dx = nz(-4, 4), dy = nz(-3, 3), A1 = [2 * c - a, b], A2 = [A1[0] + dx, A1[1] + dy];
        if (a === c) return null;
        const inv = [2 * c - (a + dx), b + dy];
        return QP("On applique au point " + XYn("A", [a, b]) + " la symétrie d'axe vertical " + M("x = " + c) + ", puis la translation de " + deplace(dx, dy) + ". Quelles sont les coordonnées de l'image finale " + M("A''") + " ? Réponds « x ; y ».", A2,
          "Symétrie : " + M("A") + " est à " + M(Math.abs(a - c)) + " de l'axe, son image " + XYn("A'", A1) + " est à la même distance de l'autre côté. Translation : " + XYn("A''", A2) + ".",
          { ctx: "compose-point", fig: plotPts([[a, b, "A"]], { vlines: [c] }),
            guide: [GP("Image " + M("A'") + " par la symétrie d'axe " + M("x = " + c) + " ?", A1, XY(A1) + "."), GP("Puis la translation : " + M("A''") + " ?", A2, XY(A2) + ".")],
            traps: [TP(inv, "L'ordre compte : d'abord la symétrie, ensuite la translation."), TP(A1, "C'est l'image après la symétrie seulement ; il reste la translation."), TP([a + dx, b + dy], "Tu n'as fait que la translation : commence par la symétrie d'axe " + M("x = " + c) + ".")] }); },
      () => { const c1 = R.int(-3, 2), c2 = c1 + R.int(2, 5), a = c1 - R.int(1, 3), b = R.int(-3, 3), A1 = 2 * c1 - a, A2 = 2 * c2 - A1, d = A2 - a;
        return QN("On applique au point " + XYn("A", [a, b]) + " la symétrie d'axe " + M("x = " + c1) + ", puis la symétrie d'axe " + M("x = " + c2) + ". Le point final " + M("A''") + " est l'image de " + M("A") + " par une translation. De combien d'unités vers la droite ?", d,
          XYn("A'", [A1, b]) + " puis " + XYn("A''", [A2, b]) + " : " + M(A2 + " - (" + a + ") = " + d) + ". Deux symétries d'axes parallèles donnent une translation du double de la distance entre les axes : " + M("2 \\cdot " + (c2 - c1) + " = " + d) + ".",
          { ctx: "deux-axes", fig: plotPts([[a, b, "A"]], { vlines: [c1, c2] }),
            guide: [GR("Abscisse de " + M("A'") + " (symétrie d'axe " + M("x = " + c1) + ") ?", A1, M(A1) + "."), GR("Abscisse de " + M("A''") + " (symétrie d'axe " + M("x = " + c2) + ") ?", A2, M(A2) + "."), GR("Déplacement de " + M("A") + " à " + M("A''") + " ?", d, M(d) + ".")],
            traps: [TR(c2 - c1, "C'est la distance entre les axes ; le déplacement en vaut le double."), TR(A2, "C'est l'abscisse de A'' ; on demande de combien le point s'est déplacé."), TR(c1 + c2, "Calcule les deux images l'une après l'autre.")] }); },
      () => { const A = [nz(-4, 4), nz(-3, 3)], Pp = [nz(-3, 3), nz(-3, 3)], A1 = [-A[0], -A[1]], A2 = [2 * Pp[0] - A1[0], 2 * Pp[1] - A1[1]];
        if (Math.abs(A2[0]) > 9 || Math.abs(A2[1]) > 8) return null;
        return QP("On applique au point " + XYn("A", A) + " la symétrie de centre " + M("O(0 \\,;\\, 0)") + ", puis la symétrie de centre " + XYn("P", Pp) + ". Quelles sont les coordonnées de l'image finale " + M("A''") + " ? Réponds « x ; y ».", A2,
          XYn("A'", A1) + " (les deux signes changent), puis " + M("P") + " est le milieu de " + M("[A'A'']") + " : " + XYn("A''", A2) + ". Deux symétries centrales donnent une translation.",
          { ctx: "deux-centres", fig: plotPts([[A[0], A[1], "A"], [Pp[0], Pp[1], "P"], [0, 0, "O"]]),
            guide: [GP("Image " + M("A'") + " par la symétrie de centre " + M("O") + " ?", A1, XY(A1) + "."), GR(M("P") + " est le milieu de " + M("[A'A'']") + " : abscisse de " + M("A''") + " ?", A2[0], M("2 \\cdot " + fT(Pp[0]) + " - (" + fT(A1[0]) + ") = " + A2[0]) + "."), GP(M("A''") + " ?", A2, XY(A2) + ".")],
            traps: [TP(A1, "C'est l'image après la première symétrie ; il reste la symétrie de centre P."), TP([2 * Pp[0] - A[0], 2 * Pp[1] - A[1]], "Tu as appliqué la symétrie de centre P à A ; il faut l'appliquer à A', l'image de A par la première symétrie."), TP([A1[0] + Pp[0], A1[1] + Pp[1]], "P est le milieu de [A'A''] : x'' = 2 · xP − x'.")] }); },
      () => { const c = pk([
          ["la symétrie d'axe horizontal " + M("(Ox)") + ", puis la symétrie d'axe vertical " + M("(Oy)") + " (deux axes perpendiculaires qui se coupent en " + M("O") + ")", "C", "Deux symétries d'axes perpendiculaires : " + M("(x \\,;\\, y) \\to (x \\,;\\, -y) \\to (-x \\,;\\, -y)") + ", c'est la symétrie de centre " + M("O") + "."],
          ["la symétrie d'axe " + M("x = 1") + ", puis la symétrie d'axe " + M("x = 4") + " (deux axes parallèles)", "T", "Deux symétries d'axes parallèles : la figure est retournée deux fois, donc remise à l'endroit, et elle a glissé de " + M("2 \\cdot 3 = 6") + " unités : c'est une translation."],
          ["la symétrie de centre " + M("O(0 \\,;\\, 0)") + ", puis la symétrie de centre " + M("P(2 \\,;\\, 1)"), "T", "Deux demi-tours font un tour complet : la figure garde son orientation et elle a glissé (de " + M("2 \\cdot \\vec{OP}") + ") : c'est une translation."],
        ]), [txt, t, why] = c;
        const opts = [t].concat(["T", "A", "C"].filter((u) => u !== t)).map((u) => [NOM[u], u === "A" ? "À la fin, la figure n'est pas retournée (deux retournements, ou aucun) : ce n'est pas une symétrie axiale." : u === "T" ? "La figure a fait un demi-tour autour de O : ce n'est pas un simple glissement." : "Deux demi-tours ou deux retournements remettent la figure dans son orientation de départ, sans demi-tour ; ici ce n'est pas une symétrie centrale."]);
        return QC("On applique à une figure " + txt + ". Par quelle isométrie unique peut-on passer directement de la figure de départ à la figure d'arrivée ?", opts, why,
          { ctx: "compose-nom", guide: [GR("Combien de fois la figure est-elle retournée (comme dans un miroir) en tout ?", t === "C" ? 2 : t === "T" && /axe/.test(txt) ? 2 : 0, t === "C" || /axe/.test(txt) ? "Deux fois : elle est remise à l'endroit." : "Aucune : une symétrie centrale ne retourne pas la figure.")] }); },
    ],
  };
  /* 26.11 (agent defis2) : défis tirés au hasard, 3 contextes (avant : deux énoncés fixes). */
  const PC = (A, x, y) => M(A + "(" + nb(x) + " \\,;\\, " + nb(y) + ")");
  const ISP = [
    () => { const vert = R.rand() < 0.5, a = R.int(-2, 4), b = a + R.int(2, 5), p = a - R.int(1, 4), o = R.int(-3, 5), X1 = 2 * a - p, X2 = 2 * b - X1, c = vert ? "x" : "y", Cn = vert ? "Abscisse" : "Ordonnée", pp = (v) => (v < 0 ? "(" + v + ")" : String(v)), e = a - p;
      return Object.assign(P("On applique au point " + (vert ? PC("A", p, o) : PC("A", o, p)) + " la symétrie d'axe " + (vert ? "vertical" : "horizontal") + " " + M(c + " = " + a) + ", puis la symétrie d'axe " + (vert ? "vertical" : "horizontal") + " " + M(c + " = " + b) + ".",
        [["a) " + Cn + " de l'image après la 1re symétrie", X1], ["b) " + Cn + " de l'image finale", X2], ["c) De combien d'unités le point a-t-il glissé " + (vert ? "vers la droite" : "vers le haut") + " en tout ?", X2 - p]],
        ["A est à " + e + " unité" + (e > 1 ? "s" : "") + " de l'axe " + c + " = " + String(a).replace("-", "−") + " : son image est à " + e + " unité" + (e > 1 ? "s" : "") + " de l'autre côté.", "Deux symétries d'axes parallèles : une translation du double de la distance entre les axes."],
        "a) " + M(pp(p) + " + 2 \\cdot " + e + " = " + X1) + " ; b) " + M("2 \\cdot " + pp(b) + " - " + pp(X1) + " = " + X2) + " ; c) " + M(X2 + " - " + pp(p) + " = " + (X2 - p) + " = 2 \\cdot (" + b + " - " + pp(a) + ")") + "."), { ctx: "deux-symetries" }); },
    () => { const u = R.int(2, 6), v0 = R.int(2, 5), v = (u * v0) % 2 ? v0 + 1 : v0, x0 = R.int(1, 4), y0 = R.int(1, 4), [h, k] = R.rand() < 0.5 ? [0, 0] : [R.int(1, 3), R.int(-2, 2)], pp = (z) => (z < 0 ? "(" + z + ")" : String(z));
      const B = [x0 + u, y0], C = [x0, y0 + v], Bx = 2 * h - B[0], Cy = 2 * k - C[1], O = h || k ? PC("\\Omega", h, k) : PC("O", 0, 0);
      return Object.assign(P("Le triangle " + M("ABC") + " a pour sommets " + PC("A", x0, y0) + ", " + PC("B", B[0], B[1]) + " et " + PC("C", C[0], C[1]) + ". On lui applique la symétrie de centre " + O + ".",
        [["a) Abscisse de B'", Bx], ["b) Ordonnée de C'", Cy], ["c) Aire du triangle A'B'C' (en unités d'aire)", (u * v) / 2]],
        [h || k ? "Le centre Ω est le milieu de [BB'] et de [CC'] : " + M("x(B') = 2 \\cdot " + h + " - " + (B[0] < 0 ? "(" + B[0] + ")" : B[0])) + "." : "Symétrie de centre O : les deux coordonnées changent de signe.", "Une isométrie conserve les aires : celle de ABC vaut " + u + " · " + v + " ÷ 2."],
        "a) " + M(h || k ? "2 \\cdot " + h + " - " + B[0] + " = " + Bx : "-" + B[0]) + " ; b) " + M(h || k ? "2 \\cdot " + pp(k) + " - " + C[1] + " = " + Cy : "-" + C[1]) + " ; c) le triangle est rectangle en A : " + M("\\frac{" + u + " \\cdot " + v + "}{2} = " + (u * v) / 2) + ", comme " + M("ABC") + "."), { ctx: "symetrie-centrale" }); },
    () => { const B = [R.int(-3, 3), R.int(-3, 3)], d = [nz(-5, 5), nz(-4, 4)], C = [B[0] + d[0], B[1] + d[1]], A = [R.int(-2, 6), R.int(-2, 6)], obj = pk(["un motif de frise", "une pièce de puzzle", "un logo"]);
      return Object.assign(P("Sur un quadrillage, on déplace " + obj + " par la translation qui envoie le point " + PC("B", B[0], B[1]) + " sur le point " + PC("C", C[0], C[1]) + ". Un sommet du motif est " + PC("A", A[0], A[1]) + ".",
        [["a) Abscisse de A', image de A", A[0] + d[0]], ["b) Ordonnée de A'", A[1] + d[1]], ["c) On applique la même translation une deuxième fois à A' : abscisse de A''", A[0] + 2 * d[0]]],
        ["De B à C : " + (d[0] > 0 ? d[0] + " vers la droite" : -d[0] + " vers la gauche") + ", " + (d[1] > 0 ? d[1] + " vers le haut" : -d[1] + " vers le bas") + ".", "Une translation déplace tous les points de la même façon."],
        "De B à C : " + M("x") + " change de " + M((d[0] > 0 ? "+" : "") + d[0]) + " et " + M("y") + " de " + M((d[1] > 0 ? "+" : "") + d[1]) + ". a) " + M(A[0] + (d[0] < 0 ? " - " + -d[0] : " + " + d[0]) + " = " + (A[0] + d[0])) + " ; b) " + M(A[1] + (d[1] < 0 ? " - " + -d[1] : " + " + d[1]) + " = " + (A[1] + d[1])) + " ; c) " + M((A[0] + d[0]) + (d[0] < 0 ? " - " + -d[0] : " + " + d[0]) + " = " + (A[0] + 2 * d[0])) + "."), { ctx: "translation" }); },
  ];

  // ======================= ensco : ensembles de nombres =======================
  const SETS = ["\\(\\mathbb{N}\\) (entiers naturels)", "\\(\\mathbb{Z}\\) (entiers relatifs)", "\\(\\mathbb{Q}\\) (rationnels)", "\\(\\mathbb{R}\\) (réels)"];
  const SETN = ["\\mathbb{N}", "\\mathbb{Z}", "\\mathbb{Q}", "\\mathbb{R}"];
  /* nombres : [TeX, plus petit ensemble 0..3, valeur, explication] */
  const NB = {
    nat: () => { const n = R.int(2, 60); return [String(n), 0, n, M(n) + " est un entier positif"]; },
    neg: () => { const n = R.int(2, 40); return ["-" + n, 1, -n, M("-" + n) + " est un entier négatif"]; },
    fnat: () => { const d = R.int(2, 9), k = R.int(2, 9); return ["\\frac{" + k * d + "}{" + d + "}", 0, k, M("\\frac{" + k * d + "}{" + d + "} = " + k) + ", un entier naturel"]; },
    fneg: () => { const d = R.int(2, 9), k = R.int(2, 9); return ["-\\frac{" + k * d + "}{" + d + "}", 1, -k, M("-\\frac{" + k * d + "}{" + d + "} = -" + k) + ", un entier négatif"]; },
    dec: () => { const v = r6(R.int(11, 99) / 10 * pk([1, -1])); if (Number.isInteger(v)) return NB.dec(); return [fT(v), 2, v, M(fT(v)) + " n'est pas entier, mais c'est un quotient d'entiers (" + M(fT(v) + " = \\frac{" + Math.round(v * 10) + "}{10}") + ")"]; },
    frac: () => { const d = pk([3, 4, 6, 7]), n = R.int(1, 3 * d); if (n % d === 0) return NB.frac(); const s = pk([1, -1]); return [(s < 0 ? "-" : "") + "\\frac{" + n + "}{" + d + "}", 2, (s * n) / d, M((s < 0 ? "-" : "") + "\\frac{" + n + "}{" + d + "}") + " n'est pas entier : c'est un quotient d'entiers"]; },
    per: () => { const k = R.int(1, 8); return ["0{,}\\overline{" + k + "}", 2, k / 9, M("0{,}\\overline{" + k + "} = \\frac{" + k + "}{9}") + " : un rationnel (décimales périodiques)"]; },
    rnat: () => { const n = R.int(2, 12); return ["\\sqrt{" + n * n + "}", 0, n, M("\\sqrt{" + n * n + "} = " + n) + ", un entier naturel"]; },
    rneg: () => { const n = R.int(2, 12); return ["-\\sqrt{" + n * n + "}", 1, -n, M("-\\sqrt{" + n * n + "} = -" + n) + ", un entier négatif"]; },
    rfrac: () => { const [a, b] = pk([[1, 2], [3, 2], [2, 3], [5, 2], [3, 4], [1, 3]]); return ["\\sqrt{\\frac{" + a * a + "}{" + b * b + "}}", 2, a / b, M("\\sqrt{\\frac{" + a * a + "}{" + b * b + "}} = \\frac{" + a + "}{" + b + "}") + ", un rationnel non entier"]; },
    irr: () => { let n; do n = R.int(2, 60); while (Number.isInteger(Math.sqrt(n))); return ["\\sqrt{" + n + "}", 3, Math.sqrt(n), M(n) + " n'est pas un carré parfait : " + M("\\sqrt{" + n + "}") + " est irrationnel"]; },
    pi: () => { const k = pk([1, 2, 3]); return [k === 1 ? "\\pi" : k + "\\pi", 3, k * Math.PI, M(k === 1 ? "\\pi" : k + "\\pi") + " est irrationnel"]; },
  };
  const plusPetit = (kinds, nset, ctx, co) => () => {
    const [t, s, , why] = NB[pk(kinds)](), opts = SETS.slice(0, nset).map((lab, i) => [lab, i < s ? "Non : " + why + " ; il n'est pas dans " + M(SETN[i]) + "." : "Il y est bien, mais ce n'est pas le plus petit : " + why + "."]);
    return QC("Quel est le plus petit ensemble de nombres qui contient " + M(t) + " ?", opts, why + " : le plus petit ensemble qui le contient est " + M(SETN[s]) + ".",
      { ctx, co, fixed: true, good: s, guide: [GR("Ce nombre est-il entier ? Tape 1 pour oui, 0 pour non.", s <= 1 ? 1 : 0, why + ".")] });
  };
  const liste = (kinds, n) => { for (let k = 0; k < 30; k++) { const L = kinds.map((x) => NB[x]()); if (new Set(L.map((x) => x[0])).size === L.length) return shuf(L).slice(0, n); } return null; };
  const compte = (kinds, test, nom, ctx, co, why) => () => {
    const L = liste(shuf(kinds).slice(0, 6), 6); if (!L) return null;
    const ok = L.filter(test), c = ok.length; if (c < 2 || c > 4) return null;
    const ints = L.filter((x) => x[1] <= 1).length;
    return tag(QN("Parmi les nombres " + L.map((x) => M(x[0])).join(" ; ") + ", combien sont " + nom + " ?", c,
      "Il y en a " + M(c) + " : " + ok.map((x) => M(x[0])).join(", ") + ". " + why,
      /* 04.12 (audit robustesse : pas à pas d'une seule étape, identique à la question) : d'abord simplifier et repérer les entiers */
      { ctx, guide: (ok.every((x) => x[1] <= 1) && ints > c ? [GR("Simplifie d'abord les fractions et les racines. Combien de ces nombres sont des entiers (positifs, nuls ou négatifs) ?", ints, L.filter((x) => x[1] <= 1).map((x) => M(x[0])).join(", ") + ".")] : []).concat([GR("Parmi " + (ok.every((x) => x[1] <= 1) && ints > c ? "ces entiers" : "ces nombres") + ", combien sont " + nom + " ?", c, ok.map((x) => M(x[0])).join(", ") + ".")]),
        traps: [TR(c - L.filter((x) => test(x) && /frac|sqrt/.test(x[0])).length, "Simplifie d'abord les fractions et les racines : " + (L.filter((x) => test(x) && /frac|sqrt/.test(x[0])).map((x) => x[3]).join(" ; ") || "") + "."), ints !== c ? TR(ints, "Compte seulement les nombres " + nom + ".") : null] }), co);
  };
  const EN = {
    1: [
      plusPetit(["neg", "fnat", "fneg", "dec", "frac"], 3, "plus-petit"),
      compte(["nat", "neg", "fnat", "dec", "frac", "fneg", "nat", "neg"], (x) => x[1] === 0, "des entiers naturels (dans " + M("\\mathbb{N}") + ")", "compte-N", null, "Un entier naturel est un entier positif ou nul : 0, 1, 2, 3…"),
      compte(["nat", "neg", "fnat", "dec", "frac", "fneg", "neg", "nat"], (x) => x[1] === 1, "dans " + M("\\mathbb{Z}") + " mais pas dans " + M("\\mathbb{N}"), "compte-ZnonN", null, "Ce sont les entiers négatifs."),
    ],
    2: [
      () => { const L = liste(shuf(["nat", "neg", "fnat", "fneg", "dec", "frac", "per"]).slice(0, 5), 5); if (!L) return null;
        const st = L.map((x) => { const s = R.int(0, 2), inn = x[1] <= s; return [M(x[0] + (inn ? " \\in " : " \\notin ") + SETN[s]), true]; });
        const fl = L.map((x) => { const s = R.int(0, 2), inn = x[1] <= s; return [M(x[0] + (inn ? " \\notin " : " \\in ") + SETN[s]), false]; });
        const pick = L.map((_, i) => (R.rand() < 0.5 ? st[i] : fl[i])), c = pick.filter((x) => x[1]).length; if (c < 2 || c > 4) return null;
        return QN("Combien de ces affirmations sont vraies ? " + pick.map((x) => x[0]).join(" ; ") + ".", c,
          "Vraies : " + pick.filter((x) => x[1]).map((x) => x[0]).join(", ") + ", soit " + M(c) + " affirmations. Rappel : " + M("\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}") + " ; un nombre de " + M("\\mathbb{N}") + " est aussi dans " + M("\\mathbb{Z}") + " et dans " + M("\\mathbb{Q}") + ".",
          { ctx: "vrai-faux", guide: [GR("Combien d'affirmations vraies ?", c, M(c) + ".")], traps: [TR(5 - c, "Tu as compté les fausses."), TR(pick.filter((x) => /\\in/.test(x[0]) && !/notin/.test(x[0])).length, "« ∈ » veut dire « appartient à » : vérifie chaque affirmation, celles avec ∉ peuvent aussi être vraies.")] }); },
      () => { const dec = shuf([[3, 4], [7, 20], [9, 25], [5, 8], [3, 5], [11, 4], [7, 2]]).slice(0, 3), nd = pk([[2, 3], [5, 6], [4, 7], [1, 3], [7, 9], [5, 12]]);
        const opts = [["\\(\\frac{" + nd[0] + "}{" + nd[1] + "}\\)", ""]].concat(dec.map(([a, b]) => ["\\(\\frac{" + a + "}{" + b + "}\\)", M("\\frac{" + a + "}{" + b + "} = " + nb(a / b)) + " : c'est un nombre décimal (écriture décimale finie)."]));
        return QC("Tous ces nombres sont rationnels. Lequel n'est pas un nombre décimal (son écriture décimale ne s'arrête jamais) ?", opts,
          M("\\frac{" + nd[0] + "}{" + nd[1] + "} = " + nb(+(nd[0] / nd[1]).toFixed(4)) + "\\ldots") + " : les décimales ne s'arrêtent pas (elles se répètent). Les autres ont une écriture décimale finie.",
          { ctx: "non-decimal", guide: [GR("Écriture décimale de " + M("\\frac{" + dec[0][0] + "}{" + dec[0][1] + "}") + " ?", dec[0][0] / dec[0][1], M(nb(dec[0][0] / dec[0][1])) + " : elle s'arrête.")] }); },
      plusPetit(["fnat", "fneg", "frac", "per", "dec"], 3, "plus-petit-frac"),
    ],
    3: [
      () => { const [n, d, p] = pk([[5, 11, 45], [7, 11, 63], [4, 11, 36], [8, 11, 72], [1, 7, 142857], [3, 7, 428571], [2, 7, 285714], [3, 11, 27], [6, 11, 54]]);
        return QN("Le nombre " + M("\\frac{" + n + "}{" + d + "}") + " est rationnel : son écriture décimale est périodique. Quelle est sa période (le groupe de chiffres qui se répète) ? Tape ces chiffres.", p,
          M("\\frac{" + n + "}{" + d + "} = " + nb(+(n / d).toFixed(7)) + "\\ldots") + " : le groupe " + M(p) + " se répète.",
          { ctx: "periode", guide: [GR("Premier chiffre après la virgule de " + M(n + " \\div " + d) + " ?", Math.floor((n / d) * 10) % 10, M(Math.floor((n / d) * 10) % 10) + "."), GR("Période ?", p, M(p) + ".")],
            traps: [TR(Math.floor((n / d) * 100), "Ce sont les deux premières décimales ; cherche le groupe qui se répète, en entier."), TR(Math.floor((n / d) * 10) % 10, "Ce n'est que le premier chiffre de la période.")] }); },
      () => { const d = pk([2, 4, 5, 8]), n = d * R.int(1, 6) + R.int(1, d - 1), s = pk([1, -1]), good = [(s < 0 ? "-" : "") + "\\frac{" + n + "}{" + d + "}", (s * n) / d];
        const bad = shuf([[NB.fnat(), "est un entier"], [NB.fneg(), "est un entier"], [NB.neg(), "est un entier"]]).map(([x, w]) => ["\\(" + x[0] + "\\)", x[3] + " : il est dans " + M("\\mathbb{Z}") + "."]);
        return QC("Lequel de ces nombres est dans " + M("\\mathbb{Q}") + " mais pas dans " + M("\\mathbb{Z}") + " ?", [["\\(" + good[0] + "\\)", ""]].concat(bad),
          M(good[0] + " = " + nb(good[1])) + " n'est pas entier, mais c'est un quotient d'entiers : il est dans " + M("\\mathbb{Q}") + ", pas dans " + M("\\mathbb{Z}") + ".",
          { ctx: "QnonZ", guide: [GR("Combien de ces nombres sont des entiers (après simplification) ?", 3, "Trois : les fractions qui se simplifient en entiers et l'entier négatif.")] }); },
      () => { const B = [["Tout entier naturel est aussi un entier relatif.", 1], ["Tout entier relatif est un entier naturel.", 0], ["Tout nombre décimal est un nombre rationnel.", 1], ["Tout nombre rationnel est un nombre décimal.", 0], ["0 est un entier naturel.", 1], ["Une fraction n'est jamais un entier.", 0], ["Un nombre négatif ne peut pas être rationnel.", 0], ["Tout entier relatif est un nombre rationnel.", 1]];
        const S = shuf(B).slice(0, 4), c = S.filter((x) => x[1]).length; if (c < 2 || c > 3) return null;
        return QN("Combien de ces affirmations sont vraies ? « " + S.map((x) => x[0]).join(" » ; « ") + " »", c,
          M(c) + " vraies : « " + S.filter((x) => x[1]).map((x) => x[0]).join(" » ; « ") + " ». En effet " + M("\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}") + " ; un rationnel comme " + M("\\frac{1}{3}") + " n'est pas décimal, et " + M("\\frac{6}{3} = 2") + " est un entier.",
          { ctx: "inclusions", guide: [GR("Combien d'affirmations vraies ?", c, M(c) + ".")], traps: [TR(4 - c, "Tu as compté les fausses."), TR(4, "Pas toutes : pour chaque affirmation, cherche un contre-exemple ; une seule suffit à la rendre fausse.") /* 14.12 (lecteur critique 10 ch6) : « 6/3 » ne contredisait aucune affirmation */] }); },
      () => { let n; do n = R.int(2, 60); while (Number.isInteger(Math.sqrt(n))); const m = R.int(2, 9), p = pk([[22, 7], [314, 100], [355, 113]]);
        const opts = [["\\(\\sqrt{" + n + "}\\)", ""], ["\\(\\sqrt{" + m * m + "}\\)", M("\\sqrt{" + m * m + "} = " + m) + " : un entier, donc rationnel."], ["\\(\\frac{" + p[0] + "}{" + p[1] + "}\\)", "C'est un quotient d'entiers : il est rationnel (c'est seulement une valeur approchée de π)."], ["\\(0{,}\\overline{" + R.int(12, 98) + "}\\)", "Une écriture décimale périodique est celle d'un rationnel."]];
        return QC("Lequel de ces nombres est irrationnel (il ne peut pas s'écrire comme une fraction) ?", opts, M(n) + " n'est pas un carré parfait : " + M("\\sqrt{" + n + "}") + " est irrationnel ; ses décimales ne s'arrêtent pas et ne se répètent pas.",
          { ctx: "irrationnel", co: CO10, guide: [GR(M(n) + " est-il un carré parfait ? Tape 1 pour oui, 0 pour non.", 0, "Non : " + M(Math.floor(Math.sqrt(n)) + "^2 < " + n + " < " + (Math.floor(Math.sqrt(n)) + 1) + "^2") + ".")] }); },
      plusPetit(["rnat", "rneg", "rfrac", "irr", "pi", "fneg"], 4, "plus-petit-R", CO10),
      compte(["rnat", "irr", "pi", "neg", "frac", "dec", "rfrac", "irr"], (x) => x[1] <= 2, "rationnels (dans " + M("\\mathbb{Q}") + ")", "compte-Q", CO10, "Les racines de carrés parfaits sont rationnelles ; " + M("\\pi") + " et les racines de nombres qui ne sont pas des carrés parfaits sont irrationnels."),
    ],
  };
  /* 26.11 soir (vraisemblance) : défi tiré au hasard (avant : toujours les mêmes six nombres) */
  const ENP = [
    () => { const a = -R.int(2, 9), f1 = pk([[12, 4], [15, 5], [18, 6], [14, 7], [20, 4]]), dc = pk([2.5, 1.5, 3.2, 0.4]), f2 = pk([[9, 3], [8, 4], [12, 3], [10, 5]]), f3 = pk([[2, 3], [3, 4], [5, 6], [1, 7]]);
      const L = shuf([M(a), M("\\frac{" + f1[0] + "}{" + f1[1] + "}"), M(fT(dc)), M("0"), M("-\\frac{" + f2[0] + "}{" + f2[1] + "}"), M("\\frac{" + f3[0] + "}{" + f3[1] + "}")]);
      return P("Voici six nombres : " + L.join(" ; ") + ".", [["a) Combien sont dans ℕ ?", 2], ["b) Combien sont dans ℤ ?", 4], ["c) Combien sont dans ℚ ?", 6]],
        ["Simplifie d'abord les fractions : " + f1[0] + "/" + f1[1] + " = " + f1[0] / f1[1] + " et −" + f2[0] + "/" + f2[1] + " = −" + f2[0] / f2[1] + ".", "ℕ ⊂ ℤ ⊂ ℚ : un nombre de ℕ compte aussi dans ℤ et dans ℚ."],
        "a) " + M("\\frac{" + f1[0] + "}{" + f1[1] + "} = " + f1[0] / f1[1]) + " et " + M("0") + ", soit " + M(2) + " ; b) en plus " + M(a) + " et " + M("-" + f2[0] / f2[1]) + ", soit " + M(4) + " ; c) tous (ce sont des quotients d'entiers : " + M(fT(dc)) + " aussi), soit " + M(6) + "."); },
  ];

  // ======================= numer : systèmes de numération =======================
  /* 07.12 soir (décision de l'enseignant) : numer remise en 9e seulement, SANS chiffres romains ni binaire (passés dans les
     maths curieuses, src/curieux.js). Niveau 1 : positionnel, égyptien. Niveaux 2 et 3 écrits au niveau du plan d'études
     de 9e (PER MSN 32 « comparer différentes écritures de nombre et systèmes de numération », aide-mémoire 9e p. 21 :
     écriture décomposée avec des puissances de 10 ; MER 9e NO73) : valeur d'un chiffre selon sa position, puissances de 10,
     nombre de dizaines / centaines / milliers contenus dans un nombre, système additif (égyptien) contre système positionnel
     (regroupements, position vide), base 60 (heures, minutes, secondes). */
  const RG = ["unités", "dizaines", "centaines", "milliers", "dizaines de mille", "centaines de mille", "millions", "dizaines de millions"];
  const ap = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'") : String(n)); /* nombre en texte simple (comme nb) */
  const p10 = (e) => (e === 1 ? "10" : "10^{" + e + "}");
  const dsum = (x) => String(x).split("").reduce((s, z) => s + +z, 0);
  /* pièges distincts entre eux et de la bonne réponse */
  const tl = (ans, L) => { const seen = new Set([ans]); return L.filter(([v]) => v != null && isFinite(v) && !seen.has(v) && seen.add(v)).map(([v, m]) => TR(v, m)); };
  /* symboles égyptiens d'un nombre de 4 chiffres (bâton 1, anse 10, corde enroulée 100, fleur de lotus 1000) */
  const EGS = [["fleur de lotus", "fleurs de lotus"], ["corde enroulée", "cordes enroulées"], ["anse", "anses"], ["bâton", "bâtons"]];
  const egParts = (cs) => cs.map((x, i) => [x, EGS[i]]).filter((x) => x[0]).map(([x, s]) => x + " " + (x > 1 ? s[1] : s[0]));
  const etList = (a) => (a.length > 1 ? a.slice(0, -1).join(", ") + " et " + a[a.length - 1] : a[0]);
  const EGV = "(bâton : 1, anse : 10, corde enroulée : 100, fleur de lotus : 1000)";
  /* nombre de 6 à 8 chiffres ; positions candidates (rang ≥ 2, chiffre ≥ 2 présent une seule fois) */
  const bigNum = () => { const L = R.int(6, 8), d = [R.int(1, 9)]; for (let i = 1; i < L; i++) d.push(R.int(0, 9)); const cand = []; for (let i = 0; i <= L - 3; i++) if (d[i] >= 2 && d.filter((x) => x === d[i]).length === 1) cand.push(i); return { d, L, n: +d.join(""), cand }; };
  const durTxt = (h, m, s) => (h ? h + " h " : "") + m + " min " + s + " s";
  const NU = {
    1: [
      () => { const d = [R.int(1, 9), R.int(0, 9), R.int(0, 9), R.int(0, 9), R.int(0, 9)], z = R.int(1, 3); d[z] = 0; const L = R.rand() < 0.5 ? 5 : 4, D = d.slice(5 - L), n = +D.join("");
        const terms = D.map((x, i) => [x, L - 1 - i]).filter(([x]) => x).map(([x, e]) => (e === 0 ? String(x) : "(" + x + " \\cdot " + (e === 1 ? "10" : "10^" + e) + ")"));
        if (D[0] === 0) return null;
        return QN("Quel nombre s'écrit " + M(terms.join(" + ")) + " ?", n, "Chaque chiffre prend la valeur de sa position (unités, dizaines, centaines…) ; une position vide s'écrit 0 : " + M(nb(n)) + ".",
          { ctx: "positionnel", guide: [GR("Combien de chiffres a ce nombre ?", L, M(L) + " (la plus grande puissance est " + M("10^" + (L - 1)) + ")."), GR("Nombre ?", n, M(nb(n)) + ".")],
            traps: [TR(+D.filter((x) => x).join(""), "Une position vide s'écrit avec un 0."), TR(D.reduce((a, b) => a + b, 0), "On ne fait pas la somme des chiffres : chaque chiffre est multiplié par sa puissance de 10.")] }); },
      () => { const n = R.int(1102, 9898), dg = String(n).split("").map(Number), s = dg.reduce((a, b) => a + b, 0); if (s < 10) return null;
        return QN("En égyptien, un bâton vaut 1, une anse 10, une corde enroulée 100 et une fleur de lotus 1000. Combien de symboles faut-il au minimum pour écrire " + M(nb(n)) + " ?" /* 07.12 soir : énoncé raccourci (automatisme, isDrill) */, s,
          M(dg[0]) + " fleurs de lotus, " + M(dg[1]) + " cordes, " + M(dg[2]) + " anses et " + M(dg[3]) + " bâtons : " + M(dg.join(" + ") + " = " + s) + " symboles.",
          { ctx: "egypte", hint: "Un symbole par unité de chaque rang : compte les fleurs (milliers), les cordes (centaines), les anses (dizaines) et les bâtons.", /* 16.12 (lecture 9e ch. 1, moyens 4 et 8 : indice « additionne les valeurs », 6, 7 et 4 tombés du ciel) */
            guide: [GR("Combien de fleurs de lotus (milliers) ?", dg[0], M(dg[0]) + "."), GR("Et les cordes, les anses, les bâtons ? Nombre total de symboles ?", s, M(dg[1]) + " cordes, " + M(dg[2]) + " anses, " + M(dg[3]) + " bâtons : " + M(dg.join(" + ") + " = " + s) + ".")],
            traps: [TR(4, "C'est le nombre de sortes de symboles ; on compte chaque symbole répété."), TR(n, "On demande le nombre de symboles, pas le nombre lui-même.")] }); },
      () => { const m = R.int(1, 9), c = R.rand() < 0.5 ? 0 : R.int(1, 9), d = R.int(1, 9), u = R.rand() < 0.4 ? 0 : R.int(1, 9), n = 1000 * m + 100 * c + 10 * d + u;
        const part = [[m, "fleur de lotus", "fleurs de lotus"], [c, "corde enroulée", "cordes enroulées"], [d, "anse", "anses"], [u, "bâton", "bâtons"]].filter((x) => x[0]).map((x) => x[0] + " " + (x[0] > 1 ? x[2] : x[1]));
        if (c && u) return null;
        return QN("En égyptien " + EGV + ", quel nombre s'écrit avec " + etList(part) + " ?", n,
          M(m + " \\cdot 1000 + " + c + " \\cdot 100 + " + d + " \\cdot 10 + " + u + " = " + nb(n)) + " ; une position sans symbole donne un 0.",
          { ctx: "egypte-lire", guide: [GR("Valeur des fleurs de lotus ?", 1000 * m, M(nb(1000 * m)) + "."), GR("Nombre ?", n, M(nb(n)) + ".")],
            traps: [TR(+[m, c, d, u].filter((x) => x).join(""), "Une position sans symbole s'écrit 0 en chiffres."), TR(m + c + d + u, "Chaque symbole a sa valeur : une fleur vaut 1000.")] }); },
    ],
    2: [
      /* valeur d'un chiffre selon sa position (grands nombres) */
      () => { const B = bigNum(); if (!B.cand.length) return null; const i = pk(B.cand), d = B.d[i], p = B.L - 1 - i, v = d * 10 ** p, n = B.n;
        return QN("Dans le nombre " + M(nb(n)) + ", que vaut le chiffre " + M(d) + " ?", v,
          "Le " + d + " est au rang des " + RG[p] + " : il vaut " + M(d + " \\cdot " + nb(10 ** p) + " = " + nb(v)) + ", soit " + M(d + " \\cdot " + p10(p)) + ".",
          { ctx: "valeur-chiffre", guide: [GR("Que vaut une unité du rang du " + d + " (10, 100, 1000…) ?", 10 ** p, "Rang des " + RG[p] + " : " + M(nb(10 ** p)) + "."), GR("Valeur du chiffre " + d + " ?", v, M(nb(v)) + ".")],
            traps: tl(v, [[d, "C'est le chiffre lui-même ; on demande ce qu'il vaut à sa place."], [d * 10 ** (p - 1), "Compte les rangs depuis la droite : unités, dizaines, centaines, milliers…"], [d * 10 ** (p + 1), "Compte les rangs depuis la droite : unités, dizaines, centaines, milliers…"]]) }); },
      /* remplacer un chiffre : de combien le nombre change-t-il ? */
      () => { const B = bigNum(); if (!B.cand.length) return null; const i = pk(B.cand), d = B.d[i], p = B.L - 1 - i, n = B.n;
        let d2; do d2 = R.int(0, 9); while (d2 === d || (i === 0 && d2 === 0) || Math.abs(d2 - d) < 2);
        const m = n + (d2 - d) * 10 ** p, k = Math.abs(d2 - d), v = k * 10 ** p, up = d2 > d;
        return QN("Dans " + M(nb(n)) + ", on remplace le chiffre " + M(d) + " par un " + M(d2) + ". De combien le nombre " + (up ? "augmente" : "diminue") + "-t-il ?", v,
          "Le " + d + " est au rang des " + RG[p] + " (une unité de ce rang vaut " + M(nb(10 ** p)) + ") ; il " + (up ? "gagne" : "perd") + " " + k + " unités de ce rang : " + M(k + " \\cdot " + nb(10 ** p) + " = " + nb(v)) + ". Nouveau nombre : " + M(nb(m)) + ".",
          { ctx: "change-chiffre", guide: [GR("Nouveau nombre ?", m, M(nb(m)) + "."), GR("Différence entre les deux nombres ?", v, M(nb(Math.max(n, m)) + " - " + nb(Math.min(n, m)) + " = " + nb(v)) + ".")],
            traps: tl(v, [[k, "Le chiffre change de " + k + ", mais à son rang : " + k + " unités de ce rang, pas " + k + " unités."], [k * 10 ** (p - 1), "Compte les rangs depuis la droite : unités, dizaines, centaines, milliers…"], [k * 10 ** (p + 1), "Compte les rangs depuis la droite : unités, dizaines, centaines, milliers…"], [m, "C'est le nouveau nombre ; on demande de combien il a changé."]]) }); },
      /* écriture décomposée avec des puissances de 10, dans le désordre, avec des positions vides */
      () => { const k = R.int(3, 4), top = R.int(k + 1, 6); let es = null;
        for (let t = 0; t < 30 && !es; t++) { const c = shuf([...Array(top + 1).keys()]).slice(0, k); if (c.includes(top)) es = c; }
        if (!es) return null; const sorted = es.slice().sort((a, b) => b - a); if (es.join() === sorted.join()) es = [es[es.length - 1]].concat(es.slice(0, -1));
        if (es.join() === sorted.join()) return null;
        const cf = {}; es.forEach((e) => (cf[e] = R.int(1, 9))); const n = es.reduce((s, e) => s + cf[e] * 10 ** e, 0);
        const terms = es.map((e) => (e === 0 ? String(cf[e]) : cf[e] + " \\cdot " + p10(e)));
        return QN("Quel nombre est égal à " + M(terms.join(" + ")) + " ?", n,
          "On range les termes par puissance décroissante et on écrit 0 aux positions vides : " + M(sorted.map((e) => (e === 0 ? String(cf[e]) : cf[e] + " \\cdot " + p10(e))).join(" + ") + " = " + nb(n)) + ".",
          { ctx: "puiss10-desordre", guide: [GR("Plus grande puissance de 10 : combien de chiffres aura le nombre ?", top + 1, M(p10(top)) + " : " + M(top + 1) + " chiffres."), GR("Nombre ?", n, M(nb(n)) + ".")],
            traps: tl(n, [[+es.map((e) => cf[e]).join(""), "On ne recopie pas les chiffres dans l'ordre de l'énoncé : chacun va à la position de sa puissance de 10."], [+sorted.map((e) => cf[e]).join(""), "Les positions vides s'écrivent avec des 0."], [es.reduce((s, e) => s + cf[e], 0), "Chaque chiffre est multiplié par sa puissance de 10."]]) }); },
      /* nombre de dizaines, centaines ou milliers contenus dans un nombre */
      () => { const K = pk([[10, "dizaines", "sachets de 10", "pleins"], [100, "centaines", "boîtes de 100", "pleines"], [1000, "milliers", "cartons de 1000", "pleins"]]), e = Math.log10(K[0]) | 0;
        const n = R.int(K[0] * 120, K[0] === 1000 ? 980000 : K[0] * 9800), a = Math.floor(n / K[0]), dg = a % 10; if (n % K[0] === 0 || a < 100) return null;
        const ctxt = R.rand() < 0.5;
        const q = ctxt ? "Une usine a fabriqué " + M(nb(n)) + " vis. On les range dans des " + K[2] + " vis. Combien de " + K[2].split(" ")[0] + " " + K[3] + " remplit-on ?" : "Combien de " + K[1] + " y a-t-il en tout dans " + M(nb(n)) + " ?";
        return QN(q, a, "On barre " + (e === 1 ? "le chiffre des unités" : "les " + e + " derniers chiffres") + " : " + M(nb(n) + " = " + nb(a) + " \\cdot " + nb(K[0]) + " + " + (n % K[0])) + ". " + (ctxt ? "On remplit " + M(nb(a)) + " " + K[2].split(" ")[0] + " (il reste " + (n % K[0]) + " vis)." : "Il y a " + M(nb(a)) + " " + K[1] + " en tout."),
          { ctx: "nb-contenus", guide: [GR("Une " + (K[0] === 10 ? "dizaine" : K[0] === 100 ? "centaine" : "unité de mille") + " vaut " + K[0] + " : combien de chiffres barre-t-on à droite ?", e, M(e) + "."), GR("Nombre de " + K[1] + " en tout ?", a, M(nb(a)) + ".")],
            traps: tl(a, [[dg, "C'est seulement le chiffre des " + K[1] + " ; il faut compter aussi les " + K[1] + " contenues dans les rangs plus grands."], [Math.floor(n / (K[0] * 10)), "Tu as barré un chiffre de trop."], [K[0] >= 100 ? Math.floor(n / (K[0] / 10)) : null, "Tu n'as pas barré assez de chiffres."], [ctxt ? a + 1 : null, "On compte seulement les " + K[2].split(" ")[0] + " " + K[3] + "."]]) }); },
      /* système additif sans regroupement → nombre en base 10 */
      () => { const m = R.int(1, 4), c = R.rand() < 0.3 ? 0 : R.int(1, 8), d = R.int(11, 19), u = R.int(12, 28), n = 1000 * m + 100 * c + 10 * d + u;
        return QN("Un élève scribe égyptien " + EGV + " n'a pas regroupé ses symboles : il a écrit " + etList(egParts([m, c, d, u])) + ". Quel nombre a-t-il écrit ?", n,
          "On additionne les valeurs : " + M(nb(1000 * m) + (c ? " + " + 100 * c : "") + " + " + 10 * d + " + " + u + " = " + nb(n)) + ". En égyptien, on peut répéter un symbole plus de 9 fois ; en base 10, il faut regrouper (10 bâtons = 1 anse).",
          { ctx: "egypte-regroupe", guide: [GR("Valeur des " + d + " anses ?", 10 * d, M(10 * d) + "."), GR("Valeur des fleurs de lotus" + (c ? " et des cordes" : "") + " ?", 1000 * m + 100 * c, M(nb(1000 * m + 100 * c)) + "."), GR("Nombre ?", n, M(nb(n)) + ".")],
            traps: tl(n, [[+[m, c, d, u].filter((x) => x).join(""), "On ne colle pas les nombres de symboles : chaque symbole a sa valeur, on additionne les valeurs."], [m + c + d + u, "Chaque symbole a sa valeur : une anse vaut 10, une fleur 1000."], [1000 * m + 100 * c + d + u, "Tu as compté les anses comme des unités : une anse vaut 10."]]) }); },
    ],
    3: [
      () => { const a = R.int(1, 3), b = R.int(1, 59), c = R.int(1, 59), n = a * 3600 + b * 60 + c;
        return QN("Les Babyloniens comptaient en base 60 (nous en gardons la trace dans les heures, minutes et secondes) : chaque rang vaut 60 fois le précédent. Quel nombre écrivaient-ils avec les « chiffres » " + M(a) + ", " + M(b) + " et " + M(c) + " (du plus grand rang au plus petit) ?", n,
          M(a + " \\cdot 60^2 + " + b + " \\cdot 60 + " + c + " = " + nb(a * 3600) + " + " + b * 60 + " + " + c + " = " + nb(n)) + " (comme " + a + " h " + b + " min " + c + " s = " + nb(n).replace(/\\text\{'\}/g, "'") + " s).",
          { ctx: "base60", guide: [GR("Valeur du premier rang : " + M(a + " \\cdot 60^2") + " ?", a * 3600, M(nb(a * 3600)) + "."), GR("Deuxième rang : " + M(b + " \\cdot 60") + " ?", b * 60, M(b * 60) + "."), GR("Nombre ?", n, M(nb(n)) + ".")],
            traps: [TR(a * 60 + b * 60 + c, "Le premier rang vaut 60 · 60 = 3600, pas 60."), TR(a * 3600 + b * 60, "N'oublie pas le dernier rang (" + c + ")."), TR(a * 10000 + b * 100 + c, "On ne colle pas les nombres : base 60, chaque rang vaut 60 fois le précédent.")] }); },
      /* base 60 : h min s → secondes */
      () => { const h = R.int(1, 3), m = R.int(11, 58), s = R.int(11, 58), n = h * 3600 + m * 60 + s, cx = pk(["Le chronomètre d'une course de montagne affiche", "Un film dure", "Une randonnée a duré", "Un trajet en train dure"]);
        return QN(cx + " " + durTxt(h, m, s) + ". Combien de secondes cela fait-il en tout ?", n,
          "1 h = 60 min = 3600 s et 1 min = 60 s : " + M(h + " \\cdot 3600 + " + m + " \\cdot 60 + " + s + " = " + nb(h * 3600) + " + " + nb(m * 60) + " + " + s + " = " + nb(n)) + " s.",
          { ctx: "temps-s", guide: [GR("Combien de secondes dans " + h + " h ?", h * 3600, M(h + " \\cdot 3600 = " + nb(h * 3600)) + "."), GR("Combien de secondes dans " + m + " min ?", m * 60, M(m + " \\cdot 60 = " + nb(m * 60)) + "."), GR("Total en secondes ?", n, M(nb(n)) + ".")],
            traps: tl(n, [[h * 10000 + m * 100 + s, "Les durées ne sont pas en base 10 : 1 h = 60 min, 1 min = 60 s."], [h * 60 + m * 60 + s, "1 h = 3600 s (60 · 60), pas 60 s."], [h * 3600 + m * 60, "N'oublie pas les " + s + " secondes."], [h * 3600 + m + s, "Les minutes valent 60 s chacune."]]) }); },
      /* base 60 : secondes → h min s */
      () => { const h = R.int(1, 3), m = R.int(3, 57), s = R.int(5, 57), n = h * 3600 + m * 60 + s, cx = pk(["Un enregistrement audio dure", "Une course de vélo a duré", "Un match de tennis a duré"]);
        if (Math.floor(n / 60) === m || [h, s].includes(m)) return null;
        return QN(cx + " " + M(nb(n)) + " secondes. On écrit cette durée en heures, minutes et secondes : combien de minutes y a-t-il après les heures complètes ?", m,
          "Heures complètes : " + M("3600 \\cdot " + h + " = " + nb(3600 * h)) + " (il reste " + M(nb(n - 3600 * h)) + " s) ; minutes : " + M("60 \\cdot " + m + " = " + nb(60 * m)) + " (il reste " + s + " s). Durée : " + durTxt(h, m, s) + ".",
          { ctx: "temps-hms", guide: [GR("Combien d'heures complètes (1 h = 3600 s) ?", h, M(h) + " h = " + M(nb(3600 * h)) + " s."), GR("Combien de secondes restent après les heures ?", n - 3600 * h, M(nb(n) + " - " + nb(3600 * h) + " = " + nb(n - 3600 * h)) + "."), GR("Combien de minutes complètes dans ce reste ?", m, M(m) + " min (il reste " + s + " s).")],
            traps: tl(m, [[Math.floor(n / 60), "C'est le nombre total de minutes ; enlève d'abord les heures complètes (60 min chacune)."], [s, "Ce sont les secondes qui restent ; on demande les minutes."], [h, "C'est le nombre d'heures ; on demande les minutes."]]) }); },
      /* système additif : addition avec regroupements */
      () => { let A = 0, B = 0;
        for (let t = 0; t < 40; t++) { const a = R.int(1102, 5898), b = R.int(1102, 9999 - a); if (b < 1102) continue; const da = String(a).split("").map(Number), db = String(b).split("").map(Number); let cr = 0, k = 0; for (let i = 3; i >= 0; i--) { if (da[i] + db[i] + k >= 10) { cr++; k = 1; } else k = 0; } if (cr >= 2 && a + b <= 9999 && dsum(a + b) >= 8) { A = a; B = b; break; } }
        if (!A) return null; const S = A + B, cA = String(A).split("").map(Number), cB = String(B).split("").map(Number);
        return QN("Deux nombres égyptiens " + EGV + " : le premier s'écrit avec " + etList(egParts(cA)) + " ; le second avec " + etList(egParts(cB)) + ". On écrit leur somme avec le moins de symboles possible (10 bâtons s'échangent contre 1 anse, 10 anses contre 1 corde, 10 cordes contre 1 fleur). Combien de symboles faut-il ?", dsum(S),
          "En base 10 : " + M(nb(A) + " + " + nb(B) + " = " + nb(S)) + ". Avec le moins de symboles : " + etList(egParts(String(S).split("").map(Number))) + ", soit " + M(String(S).split("").filter((x) => x !== "0").join(" + ") + " = " + dsum(S)) + " symboles (et non " + (dsum(A) + dsum(B)) + " : les échanges en enlèvent).",
          { ctx: "egypte-somme", guide: [GR("Valeur du premier nombre ?", A, M(nb(A)) + "."), GR("Somme des deux nombres ?", S, M(nb(S)) + "."), GR("Nombre minimal de symboles ?", dsum(S), M(dsum(S)) + ".")],
            traps: tl(dsum(S), [[dsum(A) + dsum(B), "On n'a pas fait les échanges : 10 symboles identiques s'échangent contre un seul symbole du rang suivant."], [S, "C'est la somme ; on demande le nombre de symboles."]]) }); },
      /* nombre décrit avec des rangs « qui débordent », puis nombre de centaines contenues */
      () => { const a = R.int(12, 89), b = R.int(11, 29), u = R.int(105, 380), n = 1000 * a + 100 * b + u, H = Math.floor(n / 100); if (u % 100 < 10) return null;
        return QN("Un nombre est formé de " + a + " milliers, " + b + " centaines et " + u + " unités. Combien contient-il de centaines en tout ?", H,
          "Le nombre : " + M(nb(1000 * a) + " + " + nb(100 * b) + " + " + u + " = " + nb(n)) + ". On barre les deux derniers chiffres : " + M(nb(H)) + " centaines (" + a + " milliers = " + 10 * a + " centaines, plus " + b + ", plus " + Math.floor(u / 100) + " dans les " + u + " unités).",
          { ctx: "nb-mixte", guide: [GR("Quel est ce nombre ?", n, M(nb(n)) + "."), GR("Combien de centaines en tout ?", H, M(nb(H)) + ".")],
            traps: tl(H, [[10 * a + b, "Les " + u + " unités contiennent aussi " + Math.floor(u / 100) + " centaine" + (u >= 200 ? "s" : "") + "."], [b, "Il y a aussi des centaines dans les milliers (1 millier = 10 centaines) et dans les unités."], [H % 10, "C'est seulement le chiffre des centaines ; on demande toutes les centaines contenues."], [n, "C'est le nombre lui-même ; on demande combien il contient de centaines."]]) }); },
    ],
  };
  /* Défis : nombre égyptien et son double ; billets (nombre de milliers, de centaines) ; relais (base 60). Sans romain ni binaire (07.12). */
  const NUP = [
    () => { let n = 2357; for (let k = 0; k < 50; k++) { const t = R.int(1100, 4899), d = String(t).split("").map(Number); if (d.every((x) => x <= 7) && d.some((x) => x >= 5) && d.filter((x) => x).length >= 3) { n = t; break; } }
      const dg = String(n).split("").map(Number), [m, c, d, u] = dg, ds = (x) => String(x).split("").reduce((s, z) => s + +z, 0), n2 = 2 * n;
      const part = [[m, "fleur de lotus", "fleurs de lotus"], [c, "corde enroulée", "cordes enroulées"], [d, "anse", "anses"], [u, "bâton", "bâtons"]].filter((x) => x[0]).map((x) => x[0] + " " + (x[0] > 1 ? x[2] : x[1]));
      return Object.assign(P("En numération égyptienne (bâton : 1, anse : 10, corde enroulée : 100, fleur de lotus : 1000), un scribe écrit un nombre avec " + (part.length > 1 ? part.slice(0, -1).join(", ") + " et " + part[part.length - 1] : part[0]) + ".", [["a) Quel est ce nombre ?", n], ["b) Combien de symboles a-t-il utilisés ?", ds(n)], ["c) Combien de symboles faut-il, au minimum, pour écrire le double de ce nombre ?", ds(n2)]],
        ["Chaque symbole répété s'additionne.", "Pour le double, calcule-le en base 10, puis compte les symboles de chaque rang (10 bâtons s'échangent contre 1 anse…)."],
        "a) " + M(nb(1000 * m) + " + " + 100 * c + " + " + 10 * d + " + " + u + " = " + nb(n)) + " ; b) " + M(dg.join(" + ") + " = " + ds(n)) + " symboles ; c) " + M("2 \\cdot " + nb(n) + " = " + nb(n2)) + " : " + M(String(n2).split("").join(" + ") + " = " + ds(n2)) + " symboles (et non " + 2 * ds(n) + " : les échanges en réduisent le nombre)."), { ctx: "egypte-double" }); },
    () => { const a = R.int(12, 89), b = R.int(2, 9), c = R.int(2, 9), n = 1000 * a + 100 * b + 10 * c;
      return Object.assign(P("Une banque prépare un retrait de " + ap(n) + " francs en billets de 1000, 100 et 10 francs, avec le moins de billets possible.", [["a) Combien de billets de 1000 francs ?", a], ["b) Combien de billets en tout ?", a + b + c], ["c) S'il n'y avait que des billets de 100 francs, combien en faudrait-il ?", 10 * a + b]],
        ["Le moins de billets : d'abord le plus possible de grands billets ; le chiffre de chaque rang donne le nombre de billets de ce rang.", "Billets de 100 seulement : c'est le nombre de centaines contenues dans " + ap(n) + " (on barre les deux derniers chiffres)."],
        "a) " + M(nb(n) + " = " + a + " \\cdot 1000 + " + b + " \\cdot 100 + " + c + " \\cdot 10") + " : " + a + " billets de 1000 ; b) " + M(a + " + " + b + " + " + c + " = " + (a + b + c)) + " billets ; c) " + M(nb(n)) + " contient " + M(10 * a + b) + " centaines, soit " + (10 * a + b) + " billets de 100 (les " + 10 * c + " francs restants se paient autrement)."), { ctx: "billets" }); },
    () => { const E = []; let S = 0; for (let k = 0; k < 3; k++) { const h = k === 1 ? 0 : 1, m = k === 1 ? R.int(41, 58) : R.int(2, 29), s = R.int(21, 58); E.push([h, m, s]); S += 3600 * h + 60 * m + s; }
      const H = Math.floor(S / 3600), Mi = Math.floor((S % 3600) / 60), Se = S % 60, sec = E.reduce((t, e) => t + e[2], 0); if (sec < 60) return null;
      return Object.assign(P("Une équipe de relais court trois étapes en " + etList(E.map((e) => durTxt(e[0], e[1], e[2]))) + ".", [["a) Durée totale, en secondes ?", S], ["b) Durée totale : combien d'heures complètes ?", H], ["c) Combien de minutes après les heures complètes ?", Mi]],
        ["1 h = 3600 s et 1 min = 60 s : convertis chaque étape en secondes, puis additionne.", "Pour revenir en h, min, s : enlève les heures complètes (3600 s), puis les minutes complètes (60 s)."],
        "a) " + E.map((e) => M(nb(3600 * e[0] + 60 * e[1] + e[2]))).join(" + ") + " = " + M(nb(S)) + " s ; b) " + M(nb(S)) + " s = " + H + " h (" + M(nb(3600 * H)) + " s) et il reste " + M(nb(S - 3600 * H)) + " s ; c) " + Mi + " min et " + Se + " s : " + durTxt(H, Mi, Se) + "."), { ctx: "relais" }); },
  ];

  // ======================= fctlec : lire un graphique, reconnaître une fonction =======================
  const CTXG = [
    { nom: "la distance (en km) entre une randonneuse et son point de départ, en fonction du temps (en heures)", ul: "heures", cb: "combien d'heures", us: "heure", uy: "km", N: [6, 8], start: 0 },
    { nom: "le volume d'eau (en m³) dans une citerne, en fonction du temps (en jours)", ul: "jours", cb: "combien de jours", us: "jour", uy: "m³", N: [8, 10], start: null },
    { nom: "la température extérieure (en °C) pendant une journée de printemps, en fonction du nombre d'heures écoulées depuis 5 h", ul: "heures", cb: "combien d'heures", us: "heure", uy: "°C", N: [7, 9], start: null },
  ];
  const duree = (C, t) => M(t) + " " + (t > 1 ? C.ul : C.us);
  /* profil linéaire par morceaux, sommets entiers entre 0 et 12 ; au moins deux montées, une descente et un palier ;
     maximum unique, ni au début ni à la fin */
  const profil = (C) => {
    for (let t = 0; t < 60; t++) {
      const N = R.int(C.N[0], C.N[1]), y = [C.start === 0 ? 0 : R.int(2, 6)];
      for (let i = 1; i <= N; i++) y.push(Math.max(0, Math.min(12, y[i - 1] + pk([-3, -2, -1, 0, 1, 2, 3, 2]))));
      const d = y.slice(1).map((v, i) => v - y[i]), mx = Math.max(...y);
      if (d.filter((v) => v > 0).length < 2 || !d.some((v) => v < 0) || !d.some((v) => v === 0) || y.filter((v) => v === mx).length !== 1 || y.indexOf(mx) === 0 || y.indexOf(mx) === N) continue;
      return y;
    }
    return null;
  };
  const gplot = (y, C) => { const N = y.length - 1, f = (x) => { const i = Math.min(Math.floor(x), N - 1); return y[i] + (y[i + 1] - y[i]) * (x - i); }, hi = Math.max(...y) + 1;
    return FIG.plot([{ f, from: 0, to: N }], [], { xr: [-1, N], yr: [-1, hi], numbers: true, squash: Math.min(1, (230 / 300) * (N / hi)), label: C.nom }); };
  const avecG = (f) => () => { const C = pk(CTXG), y = profil(C); if (!y) return null; return f(C, y, gplot(y, C)); };
  /* reconnaissance : [situation, P | A | N, explication (10e+), explication sans le mot « affine » (9e)] */
  const SIT = [
    ["le prix payé pour des croissants à 1,20 CHF pièce, selon le nombre de croissants", "P", "Le prix est le nombre de croissants multiplié par 1,20 : c'est proportionnel."],
    ["la distance parcourue par un train qui roule à 120 km/h, selon la durée du trajet", "P", "Distance = 120 · durée : c'est proportionnel."],
    ["le périmètre d'un carré, selon la longueur de son côté", "P", "Périmètre = 4 · côté : c'est proportionnel."],
    ["la masse d'un tas de briques de 2,5 kg chacune, selon le nombre de briques", "P", "Masse = 2,5 · nombre de briques : c'est proportionnel."],
    ["le prix d'une course en taxi (6 CHF de prise en charge, plus 3 CHF par kilomètre), selon le nombre de kilomètres", "A", "Prix = 3 · km + 6 : pour 0 km, on paie déjà 6 CHF ; ce n'est pas proportionnel, c'est affine.", "Pour 0 km, on paie déjà 6 CHF, et 2 km ne coûtent pas le double de 1 km : ce n'est pas proportionnel."],
    ["la hauteur d'une bougie de 20 cm qui diminue de 2 cm par heure, selon le temps", "A", "Hauteur = 20 − 2 · temps : elle n'est pas nulle au départ ; c'est affine, pas proportionnel.", "Au départ, la bougie mesure déjà 20 cm, et elle raccourcit : ce n'est pas proportionnel."],
    ["le prix d'un mois de fitness (30 CHF d'abonnement, plus 5 CHF par séance), selon le nombre de séances", "A", "Prix = 5 · séances + 30 : affine, pas proportionnel (30 CHF même sans séance).", "On paie 30 CHF même sans séance : ce n'est pas proportionnel."],
    ["l'aire d'un carré, selon la longueur de son côté", "N", "Aire = côté · côté : si le côté double, l'aire est multipliée par 4 ; ni proportionnel, ni affine.", "Si le côté double, l'aire est multipliée par 4 : ce n'est pas proportionnel."],
    ["la taille d'un enfant, selon son âge", "N", "La taille ne grandit pas toujours du même nombre de cm par an : ce n'est ni proportionnel, ni affine.", "À 0 an, un bébé mesure déjà 50 cm environ, et il ne grandit pas régulièrement : ce n'est pas proportionnel."],
    ["le volume d'un cube, selon la longueur de son arête", "N", "Volume = arête³ : ni proportionnel, ni affine.", "Si l'arête double, le volume est multiplié par 8 : ce n'est pas proportionnel."],
  ];
  /* question à choix : 10e et plus, trois réponses (proportionnelle, affine, ni l'une ni l'autre) ; 9e, deux réponses */
  const reco = (k, q, why, why9, ctx, guide, fig) => {
    const aff = R.rand() < 0.5, all = aff ? [["une situation de proportionnalité", "P"], ["une fonction affine (non proportionnelle)", "A"], ["ni l'une ni l'autre", "N"]] : [["une situation de proportionnalité", "P"], ["une situation qui n'est pas de proportionnalité", "X"]];
    const kk = aff ? k : k === "P" ? "P" : "X", w = aff ? why : why9 || why, gi = all.findIndex((o) => o[1] === kk);
    return QC(q + " Il s'agit de :", all.map((o) => [o[0], "Non. " + w]), w, { ctx, fig, good: gi, fixed: true, co: CO10, guide }); /* 01.12 (enseignant) : plus de « reconnaître une fonction » en 9e (lecture de graphiques seulement ; la proportionnalité se reconnaît en prop / proptab) */
  };
  const table = (xs, ys) => M("\\begin{array}{c|" + xs.map(() => "c").join("|") + "} x & " + xs.map(fT).join(" & ") + " \\\\ \\hline y & " + ys.map(fT).join(" & ") + " \\end{array}");
  const FL = {
    1: [
      avecG((C, y, fig) => { const N = y.length - 1; let t; do t = R.int(1, N - 1); while (y[t] === y[t - 1] && y[t] === y[t + 1] && R.rand() < 0.7); const v = y[t];
        return QN("Le graphique représente " + C.nom + ". Quelle est la valeur (en " + C.uy + ") au bout de " + duree(C, t) + " ?", v,
          "On part de " + M(t) + " sur l'axe horizontal, on monte jusqu'au graphique, puis on lit sur l'axe vertical : " + M(v) + " " + C.uy + ".",
          { ctx: "lire-image", fig, guide: [GR("Sur quel axe repère-t-on le temps " + M(t) + " ? Tape 1 pour l'axe horizontal, 2 pour l'axe vertical.", 1, "Le temps est sur l'axe horizontal."), GR("Valeur lue ?", v, M(v) + " " + C.uy + ".")],
            traps: [TR(y[t - 1], "C'est la valeur à " + (t - 1) + " ; repère bien " + t + " sur l'axe horizontal."), TR(y[t + 1], "C'est la valeur à " + (t + 1) + " ; repère bien " + t + " sur l'axe horizontal."), TR(y.indexOf(t) >= 0 && y.indexOf(t) !== t ? y.indexOf(t) : NaN, "Tu as lu à l'envers : " + t + " se repère sur l'axe horizontal.")] }); }),
      avecG((C, y, fig) => { const mx = Math.max(...y), t = y.indexOf(mx);
        return QN("Le graphique représente " + C.nom + ". Au bout de " + C.cb + " la valeur est-elle la plus grande ?", t,
          "Le point le plus haut du graphique est à " + M(t) + " sur l'axe horizontal (valeur " + M(mx) + " " + C.uy + ").",
          { ctx: "lire-max", fig, guide: [GR("Valeur la plus grande (en " + C.uy + ") ?", mx, M(mx) + "."), GR("Au bout de " + C.cb + " ?", t, M(t) + ".")],
            traps: [TR(mx, "C'est la valeur maximale ; on demande quand elle est atteinte (axe horizontal)."), TR(y.indexOf(Math.min(...y)), "C'est le moment où la valeur est la plus petite.")] }); }),
      avecG((C, y, fig) => { const d = y.slice(1).map((v, i) => v - y[i]), up = d.filter((v) => v > 0).length, dn = d.filter((v) => v < 0).length, st = d.filter((v) => v === 0).length;
        return QN("Le graphique représente " + C.nom + ". Pendant " + C.cb + " en tout la valeur a-t-elle augmenté ?", up,
          "Le graphique monte pendant " + duree(C, up) + " ; il descend pendant " + duree(C, dn) + " et reste horizontal pendant " + duree(C, st) + ".",
          { ctx: "duree-hausse", fig, guide: [GR("Pendant " + C.cb + " la valeur reste-t-elle constante (graphique horizontal) ?", st, duree(C, st) + "."), GR("Et pendant " + C.cb + " augmente-t-elle (graphique qui monte) ?", up, duree(C, up) + ".")],
            traps: [TR(dn, "C'est la durée pendant laquelle la valeur diminue (le graphique descend)."), TR(up + st, "Quand le graphique est horizontal, la valeur ne change pas : elle n'augmente pas."), TR(Math.max(...y) - y[0], "On demande une durée (axe horizontal), pas une valeur.")] }); }),
    ],
    2: [
      () => { const [s, k, why, why9] = pk(SIT); return reco(k, "On considère " + s + ".", why, why9, "reco-situation", [GR("Pour une quantité nulle (0), la grandeur vaut-elle 0 ? Tape 1 pour oui, 0 pour non.", k === "P" || /aire|volume/.test(s) ? 1 : 0, k === "P" ? "Oui." : k === "A" ? "Non : il y a une valeur de départ." : /aire|volume/.test(s) ? "Oui, mais cela ne suffit pas : il faut aussi qu'elle augmente toujours de la même façon." : "Non.")]); },
      () => { const k = pk(["P", "A", "N"]), xs = pk([[1, 2, 3, 4], [2, 4, 5, 8], [1, 3, 5, 6]]), a = R.int(2, 6), b = nz(-6, 9);
        const ys = k === "P" ? xs.map((x) => a * x) : k === "A" ? xs.map((x) => a * x + b) : xs.map((x) => x * x + (R.rand() < 0.5 ? 0 : 1));
        const q0 = ys.map((v, i) => r6(v / xs[i])), ec = ys.slice(1).map((v, i) => r6((v - ys[i]) / (xs[i + 1] - xs[i])));
        const why = k === "P" ? "Les quotients " + M("y \\div x") + " sont tous égaux à " + a + " : c'est proportionnel (" + M("y = " + a + "x") + ")." : k === "A" ? M("y") + " augmente toujours de " + a + " quand " + M("x") + " augmente de 1, mais " + M("y \\div x") + " n'est pas constant (" + dS(q0[0]) + " puis " + dS(q0[1]) + ") : c'est affine (" + M("y = " + a + "x " + (b < 0 ? "- " + -b : "+ " + b)) + "), pas proportionnel." : "Les accroissements ne sont pas réguliers (" + M("y") + " augmente de " + dS(ec[0]) + " puis de " + dS(ec[1]) + " par unité de " + M("x") + ") : ni proportionnel, ni affine.";
        const why9 = k === "P" ? why : "Les quotients " + M("y \\div x") + " ne sont pas tous égaux (" + dS(q0[0]) + " puis " + dS(q0[1]) + ") : ce n'est pas proportionnel.";
        return reco(k, "Voici un tableau de valeurs : " + table(xs, ys) + ".", why, why9, "reco-tableau", [GR("Quotient " + M("y \\div x") + " pour la première colonne ?", q0[0], M(fT(ys[0]) + " \\div " + xs[0] + " = " + fT(q0[0])) + "."), GR("Et pour la deuxième colonne ?", q0[1], M(fT(ys[1]) + " \\div " + xs[1] + " = " + fT(q0[1])) + ".")]); },
      avecG((C, y, fig) => { const N = y.length - 1; for (let t = 0; t < 30; t++) { const a = R.int(0, N - 2), b = R.int(a + 2, N); if (y[b] < y[a]) { const d = y[a] - y[b];
          return QN("Le graphique représente " + C.nom + ". De combien la valeur a-t-elle diminué entre " + M(a) + " et " + M(b) + " " + C.ul + " (en " + C.uy + ") ?", d,
            "Au bout de " + duree(C, a) + " : " + M(y[a]) + " " + C.uy + " ; au bout de " + duree(C, b) + " : " + M(y[b]) + " " + C.uy + ". Diminution : " + M(y[a] + " - " + y[b] + " = " + d) + " " + C.uy + ".",
            { ctx: "difference", fig, guide: [GR("Valeur au bout de " + duree(C, a) + " ?", y[a], M(y[a]) + "."), GR("Valeur au bout de " + duree(C, b) + " ?", y[b], M(y[b]) + "."), GR("Diminution ?", d, M(d) + " " + C.uy + ".")],
              traps: [TR(y[a], "C'est la valeur au début ; calcule la différence avec la valeur à la fin."), TR(b - a, "C'est la durée ; on demande la variation de la valeur."), TR(Math.max(...y.slice(a, b + 1)) - y[b], "Compare seulement les valeurs aux deux moments demandés.")] }); } } return null; }),
    ],
    3: [
      () => { const k = pk(["P", "A", "N"]), a = pk([0.5, 1, 1.5]), b = pk([1, 2, 3]), f = k === "P" ? (x) => a * x : k === "A" ? (x) => a * x + b : (x) => (x * x) / 3;
        const fig = FIG.plot([{ f, from: 0, to: 6 }], [], { xr: [-1, 6], yr: [-1, 12], numbers: true, step: 2, squash: 0.45, label: "graphique d'une fonction" });
        const why = k === "P" ? "Le graphique est une droite qui passe par l'origine : c'est une situation de proportionnalité." : k === "A" ? "C'est une droite, mais elle ne passe pas par l'origine (elle coupe l'axe vertical en " + b + ") : affine, pas proportionnelle." : "Le graphique n'est pas une droite : ni proportionnel, ni affine.";
        const why9 = k === "P" ? why : k === "A" ? "La droite ne passe pas par l'origine (elle coupe l'axe vertical en " + b + ") : ce n'est pas proportionnel." : "Le graphique n'est pas une droite : ce n'est pas proportionnel.";
        return reco(k, "Le graphique représente une grandeur en fonction d'une autre.", why, why9, "reco-graphe", [GR("Le graphique est-il une droite ? Tape 1 pour oui, 0 pour non.", k === "N" ? 0 : 1, k === "N" ? "Non, c'est une courbe." : "Oui.")], fig); },
      () => { const [u, pu, obj] = pk([["kg", [2.5, 3.5], "des pommes"], ["L", [1.8, 1.9, 2.1, 2.2], "de l'essence"], ["kg", [1.5, 2.5], "de la farine"]]), p = pk(pu), x = pk([2, 4]), yv = r6(p * x), c = R.int(3, 9);
        if (c === x) return null; const v = r6(p * c);
        const fig = FIG.plot([{ f: (t) => p * t, from: 0, to: 5 }], [[x, yv, ""]], { xr: [-1, 5], yr: [-1, Math.ceil(p * 5) + 1], numbers: true, step: 2, squash: Math.min(1, 6 / (p * 5 + 1)), label: "prix en fonction de la quantité" });
        return QN("Le graphique donne le prix (en CHF) " + obj + " en fonction de la quantité (en " + u + ") : c'est une situation de proportionnalité. Le point marqué indique que " + M(x) + " " + u + " coûtent " + M(fT(yv)) + " CHF. Combien coûtent " + M(c) + " " + u + " (en CHF) ?", v,
          "Prix de 1 " + u + " : " + M(fT(yv) + " \\div " + x + " = " + fT(p)) + " CHF. Pour " + M(c) + " " + u + " : " + M(c + " \\cdot " + fT(p) + " = " + fT(v)) + " CHF.",
          { ctx: "coef-graphe", fig, guide: [GR("Prix de 1 " + u + " (en CHF) ?", p, M(fT(yv) + " \\div " + x + " = " + fT(p)) + "."), GR("Prix de " + M(c) + " " + u + " ?", v, M(fT(v)) + " CHF.")],
            traps: [TR(r6(yv + (c - x)), "Ce n'est pas une différence : dans une situation de proportionnalité, on multiplie."), TR(r6(yv * c), "Tu as multiplié le prix de " + x + " " + u + " ; calcule d'abord le prix de 1 " + u + ".")] }); },
      avecG((C, y, fig) => { const N = y.length - 1; for (let t = 0; t < 40; t++) { const a = R.int(0, N - 2), b = R.int(a + 2, N), d = y[b] - y[a]; if (d > 0 && Number.isInteger((2 * d) / (b - a))) { const v = d / (b - a);
          return QN("Le graphique représente " + C.nom + ". Entre " + M(a) + " et " + M(b) + " " + C.ul + ", de combien la valeur a-t-elle augmenté en moyenne par " + C.us + " (en " + C.uy + ") ?", v,
            "Augmentation : " + M(y[b] + " - " + y[a] + " = " + d) + " " + C.uy + " en " + duree(C, b - a) + ", soit " + M(d + " \\div " + (b - a) + " = " + fT(v)) + " " + C.uy + " par " + C.us + " en moyenne.",
            { ctx: "taux-moyen", fig, guide: [GR("Augmentation entre " + M(a) + " et " + M(b) + " " + C.ul + " ?", d, M(d) + " " + C.uy + "."), GR("Durée (en " + C.ul + ") ?", b - a, duree(C, b - a) + "."), GR("Augmentation moyenne par " + C.us + " ?", v, M(fT(v)) + ".")],
              traps: [TR(d, "C'est l'augmentation totale ; divise par la durée."), TR(r6((b - a) / d), "On divise l'augmentation par la durée, pas l'inverse.")] }); } } return null; }),
    ],
  };
  const FLP = [
    () => { const pc = pk([5, 6, 7]), pu = pk([2.5, 3, 3.5]), d1 = pk([3, 4, 5]), d2 = 2 * d1, y1 = r6(pc + pu * d1), y2 = r6(pc + pu * d2), ch = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ","));
      return P("Un taxi facture " + pc + " CHF de prise en charge, puis " + ch(pu) + " CHF par kilomètre.", [["a) Prix d'une course de " + d1 + " km (CHF)", y1], ["b) Prix d'une course de " + d2 + " km (CHF)", y2], ["c) De combien le prix augmente-t-il quand on passe de " + d1 + " km à " + d2 + " km (CHF) ?", r6(y2 - y1)]],
        ["Prix = " + ch(pu) + " · km + " + pc + ".", "Si c'était proportionnel, doubler la distance doublerait le prix."], "a) " + M(fT(pu) + " \\cdot " + d1 + " + " + pc + " = " + fT(y1)) + " ; b) " + M(fT(pu) + " \\cdot " + d2 + " + " + pc + " = " + fT(y2)) + " ; c) " + M(fT(y2) + " - " + fT(y1) + " = " + fT(r6(y2 - y1))) + " CHF. Doubler la distance ne double pas le prix (" + M(fT(y2) + " \\ne 2 \\cdot " + fT(y1)) + ") : ce n'est pas proportionnel."); },
  ];
  /* 26.11 soir (agent defisch) : défi fctlec passé de 1 à 3 contextes (taxi, location de kayak, facture d'électricité) ;
     oracle par contexte dans tests/recalc_oracles.js. */
  { const f0 = FLP[0]; FLP[0] = () => Object.assign(f0(), { ctx: "taxi" }); }
  FLP.push(
    () => { const pc = pk([8, 10, 12]), pu = pk([12, 15, 18]), d1 = pk([2, 3]), d2 = 2 * d1, y1 = pc + pu * d1, y2 = pc + pu * d2;
      return Object.assign(P("Au bord du lac, la location d'un kayak coûte " + pc + " CHF de base, plus " + pu + " CHF par heure.", [["a) Prix pour " + d1 + " h (CHF)", y1], ["b) Prix pour " + d2 + " h (CHF)", y2], ["c) De combien le prix augmente-t-il quand on passe de " + d1 + " h à " + d2 + " h (CHF) ?", y2 - y1]],
        ["Prix = " + pu + " · heures + " + pc + ".", "Si c'était proportionnel, doubler la durée doublerait le prix."], "a) " + M(pu + " \\cdot " + d1 + " + " + pc + " = " + y1) + " ; b) " + M(pu + " \\cdot " + d2 + " + " + pc + " = " + y2) + " ; c) " + M(y2 + " - " + y1 + " = " + (y2 - y1)) + " CHF. Doubler la durée ne double pas le prix (" + M(y2 + " \\ne 2 \\cdot " + y1) + ") : ce n'est pas proportionnel."), { ctx: "kayak" }); },
    () => { const ab = pk([18, 20, 24]), pu = pk([0.25, 0.3, 0.35]), d1 = pk([150, 200, 250]), d2 = 2 * d1, y1 = r6(ab + pu * d1), y2 = r6(ab + pu * d2);
      return Object.assign(P("Une facture d'électricité mensuelle comprend un abonnement de " + ab + " CHF, plus " + M(fT(pu)) + " CHF par kWh consommé.", [["a) Facture pour " + d1 + " kWh (CHF)", y1], ["b) Facture pour " + d2 + " kWh (CHF)", y2], ["c) De combien la facture augmente-t-elle quand on passe de " + d1 + " kWh à " + d2 + " kWh (CHF) ?", r6(y2 - y1)]],
        ["Facture = " + dS(pu) + " · kWh + " + ab + ".", "Si c'était proportionnel, doubler la consommation doublerait la facture."], "a) " + M(fT(pu) + " \\cdot " + d1 + " + " + ab + " = " + fT(y1)) + " ; b) " + M(fT(pu) + " \\cdot " + d2 + " + " + ab + " = " + fT(y2)) + " ; c) " + M(fT(y2) + " - " + fT(y1) + " = " + fT(r6(y2 - y1))) + " CHF : la facture n'est pas proportionnelle à la consommation (" + M(fT(y2) + " \\ne 2 \\cdot " + fT(y1)) + ")."), { ctx: "electricite" }); });


  // ======================= litconv : conventions d'écriture, expressions équivalentes =======================
  const LT = () => pk(["x", "a", "n", "y"]);
  const sg = (c) => (c < 0 ? " - " + -c : " + " + c);
  const mono = (c, v) => (c === 1 ? v : c === -1 ? "-" + v : c + v);
  const LC = {
    1: [
      () => { const c = R.int(2, 5), x = R.int(2, 6), v = LT(), r = c * x * x;
        return QN("Calcule " + M(c + v + "^2") + " pour " + M(v + " = " + x) + ".", r,
          "Convention : " + M(c + v + "^2 = " + c + " \\cdot " + v + " \\cdot " + v) + " (le carré ne porte que sur " + M(v) + ") : " + M(c + " \\cdot " + x + "^2 = " + c + " \\cdot " + x * x + " = " + r) + ".",
          { ctx: "carre-coef", guide: [GR(M(x + "^2") + " = ?", x * x, M(x * x) + "."), GR(M(c + " \\cdot " + x * x) + " = ?", r, M(r) + ".")],
            traps: [TR((c * x) ** 2, "Le carré ne porte que sur " + v + " : " + c + v + "² = " + c + " · " + v + "², pas (" + c + v + ")²."), TR(c * 2 * x, v + "² = " + v + " · " + v + ", pas 2 · " + v + "."), TR(c + x * x, c + v + "² est un produit : " + c + " · " + v + "².")] }); },
      () => { const x = R.int(2, 7), v = LT(), neg = R.rand() < 0.5, r = -x * x, xv = neg ? -x : x;
        return QN("Calcule " + M("-" + v + "^2") + " pour " + M(v + " = " + xv) + ".", r,
          M("-" + v + "^2 = -(" + v + "^2)") + " : on calcule d'abord le carré, puis on prend l'opposé. " + M("-(" + (neg ? "(" + xv + ")" : xv) + ")^2 = -" + x * x) + ".",
          { ctx: "moins-carre", guide: [GR("Carré de " + M(xv) + " ?", x * x, M((neg ? "(" + xv + ")" : xv) + "^2 = " + x * x) + "."), GR("Opposé ?", r, M(r) + ".")],
            traps: [TR(x * x, "Le signe − devant " + M(v + "^2") + " s'applique après le carré : " + M("-" + v + "^2 = -(" + v + "^2)") + ", un nombre négatif."), TR(-2 * x, M(v + "^2 = " + v + " \\cdot " + v) + ".")] }); },
      () => { const v = LT(), c = R.int(2, 5), m = pk([
          [c + " \\cdot " + v + " \\cdot " + v + " \\cdot " + v, c + v + "^3", [["(" + c + v + ")^3", "Le cube ne porte que sur " + v + " : " + c + " n'est multiplié qu'une fois."], [3 * c + v, v + " · " + v + " · " + v + " est un produit de trois " + v + " : " + v + "³, pas 3" + v + "."], [c + "^3" + v, "Le nombre " + c + " n'apparaît qu'une fois : il n'est pas au cube."]]],
          [v + " \\cdot " + v + " + " + v + " \\cdot " + v, "2" + v + "^2", [[v + "^4", "On additionne deux " + v + "² : 2" + v + "², pas " + v + "⁴."], ["4" + v, v + " · " + v + " = " + v + "², pas 2" + v + "."], ["2" + v + "^4", v + "² + " + v + "² = 2" + v + "² : l'exposant ne change pas quand on additionne."]]],
          [c + " \\cdot " + v + " \\cdot b \\cdot " + v, c + v + "^2 b", [[c + v + "b^2", "C'est " + v + " qui apparaît deux fois, pas b."], [2 * c + v + "b", v + " · " + v + " = " + v + "², pas 2" + v + "."], [c + v + "^2 b^2", "b n'apparaît qu'une fois."]]],
        ]);
        return QC("Laquelle de ces écritures est égale à " + M(m[0]) + " ?", [["\\(" + m[1] + "\\)", ""]].concat(m[2].map(([e, w]) => ["\\(" + e + "\\)", w])),
          "Conventions : on n'écrit pas le signe de multiplication devant une lettre, et un produit de facteurs égaux s'écrit avec une puissance : " + M(m[0] + " = " + m[1]) + ".",
          { ctx: "ecriture-courte", guide: [GR("Combien de fois la lettre " + M(v) + " apparaît-elle dans le produit ?", (m[0].match(new RegExp("(^|[^a-z])" + v + "(?![a-z])", "g")) || []).length, "Compte-les.")] }); },
      () => { const x = R.int(1, 4), c = R.int(2, 3), m = R.int(1, 4), v = LT(), r = c * (x + m) ** 2;
        return QN("Calcule " + M(c + "(" + v + " + " + m + ")^2") + " pour " + M(v + " = " + x) + ".", r,
          "D'abord la parenthèse, puis le carré, puis la multiplication : " + M(c + " \\cdot (" + x + " + " + m + ")^2 = " + c + " \\cdot " + (x + m) + "^2 = " + c + " \\cdot " + (x + m) ** 2 + " = " + r) + ".",
          { ctx: "parenthese-carre", guide: [GR("Parenthèse : " + M(x + " + " + m) + " ?", x + m, M(x + m) + "."), GR("Son carré ?", (x + m) ** 2, M((x + m) ** 2) + "."), GR("Résultat ?", r, M(r) + ".")],
            traps: [TR((c * (x + m)) ** 2, "Le carré ne porte que sur la parenthèse : on multiplie par " + c + " après."), TR(c * (x * x + m * m), M("(" + v + " + " + m + ")^2") + " n'est pas " + M(v + "^2 + " + m + "^2") + " : calcule d'abord la parenthèse."), TR(c * 2 * (x + m), "Le carré : la parenthèse multipliée par elle-même, pas par 2.")] }); },
    ],
    2: [
      () => { const v = LT(), k = R.int(2, 7), m = R.int(2, 9) * pk([1, -1]); if (k === Math.abs(m)) return null; const km = k * m;
        return QC("Laquelle de ces expressions est égale à " + M(k + "(" + v + sg(m) + ")") + " pour toutes les valeurs de " + M(v) + " ?",
          [["\\(" + k + v + sg(km) + "\\)", ""], ["\\(" + k + v + sg(m) + "\\)", "Le facteur " + k + " multiplie les deux termes de la parenthèse, " + v + " et " + m + "."], ["\\(" + v + sg(km) + "\\)", v + " est aussi multiplié par " + k + "."], ["\\(" + k + v + sg(-km) + "\\)", "Attention au signe : " + k + " · (" + m + ") = " + km + "."]],
          "Distributivité : " + M(k + "(" + v + sg(m) + ") = " + k + " \\cdot " + v + " + " + k + " \\cdot (" + m + ") = " + k + v + sg(km)) + ".",
          { ctx: "equiv-developpe", guide: [GR("Vérifie avec " + M(v + " = 1") + " : valeur de " + M(k + "(1" + sg(m) + ")") + " ?", k * (1 + m), M(k * (1 + m)) + ".")] }); },
      () => { const [a, b] = [R.int(2, 6), R.int(2, 6)], t = pk([
          ["(a + b)^2", "a^2 + b^2", (a + b) ** 2, a * a + b * b, "\\((a + b)^2\\) n'est pas égal à \\(a^2 + b^2\\) : il manque le terme \\(2ab\\)."],
          ["2(a + b)", "2a + b", 2 * (a + b), 2 * a + b, "\\(2(a + b) = 2a + 2b\\) : le 2 multiplie aussi \\(b\\)."],
          ["(ab)^2", "ab^2", (a * b) ** 2, a * b * b, "\\((ab)^2 = a^2b^2\\) : le carré porte sur \\(a\\) et sur \\(b\\)."],
        ]); if (a === b && t[0] === "(ab)^2") return null; const d = t[2] - t[3], w = pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);
        return QN(w + " affirme que " + M(t[0] + " = " + t[1]) + " pour toutes les valeurs de " + M("a") + " et " + M("b") + ". Teste avec " + M("a = " + a) + " et " + M("b = " + b) + " : calcule " + M(t[0]) + " et " + M(t[1]) + ", puis tape la différence (la première valeur moins la deuxième).", d, /* 26.11 soir (vraisemblance) : « calcule (a + b)² moins a² + b² » se lisait (a + b)² − a² + b² */
          M(t[0]) + " vaut " + M(t[2]) + " et " + M(t[1]) + " vaut " + M(t[3]) + " : la différence est " + M(d) + ", pas 0. Une seule valeur suffit pour montrer que les expressions ne sont pas équivalentes. " + t[4],
          { ctx: "contre-exemple", guide: [GR("Valeur de " + M(t[0]) + " ?", t[2], M(t[2]) + "."), GR("Valeur de " + M(t[1]) + " ?", t[3], M(t[3]) + "."), GR("Différence ?", d, M(d) + ".")],
            traps: [TR(0, "Calcule vraiment les deux expressions avec " + M("a = " + a) + " et " + M("b = " + b) + " : elles ne donnent pas la même valeur."), TR(-d, "On calcule la première moins la deuxième.")] }); },
      () => { const v = LT(), a = R.int(3, 8), b = R.int(2, 5), c = R.int(1, a - 1);
        return QC("Laquelle de ces expressions est égale à " + M(a + v + " + " + b + v + " \\cdot " + v + " - " + mono(c, v)) + " ?",
          [["\\(" + b + v + "^2 + " + mono(a - c, v) + "\\)", ""], ["\\(" + mono(a + b - c, v) + "^2\\)", "On ne peut pas additionner des " + M(v) + " et des " + M(v + "^2") + " : ce ne sont pas des termes semblables."], ["\\(" + b + v + "^2 + " + mono(a + c, v) + "\\)", "Attention au signe : on soustrait " + M(mono(c, v)) + "."], ["\\(" + mono(a + 2 * b - c, v) + "\\)", M(v + " \\cdot " + v + " = " + v + "^2") + ", pas " + M("2" + v) + "."]],
          M(b + v + " \\cdot " + v + " = " + b + v + "^2") + " ; on regroupe les termes en " + M(v) + " : " + M(a + v + " - " + mono(c, v) + " = " + mono(a - c, v)) + ". Résultat : " + M(b + v + "^2 + " + mono(a - c, v)) + ".",
          { ctx: "equiv-reduire", guide: [GR("Coefficient de " + M(v) + " après regroupement ?", a - c, M(a + " - " + c + " = " + (a - c)) + ".")] }); },
    ],
    3: [
      () => { const v = LT(), k = R.int(2, 5), m = R.int(1, 6), A = k - 1, B = k * m;
        const ok = [mono(A, v) + " + " + B, B + " + " + mono(A, v), mono(k, v) + " + " + B + " - " + v, mono(A, v) + " + " + (B - 1) + " + 1"], ko = [mono(A, v) + " + " + m, mono(k, v) + " + " + m + " - " + v, mono(k + 1, v) + " + " + B, mono(A, v) + " - " + B];
        const nOk = R.int(2, 3), L = shuf(shuf(ok).slice(0, nOk).concat(shuf(ko).slice(0, 5 - nOk)));
        return QN("Combien de ces expressions sont égales à " + M(k + "(" + v + " + " + m + ") - " + v) + " pour toutes les valeurs de " + M(v) + " ? " + L.map((e) => M(e)).join(" ; "), nOk,
          M(k + "(" + v + " + " + m + ") - " + v + " = " + mono(k, v) + " + " + B + " - " + v + " = " + mono(A, v) + " + " + B) + ". Les expressions équivalentes sont celles qui se réduisent à " + M(mono(A, v) + " + " + B) + " : " + L.filter((e) => ok.includes(e)).map((e) => M(e)).join(", ") + ", soit " + M(nOk) + " expressions.",
          { ctx: "compte-equiv", guide: [GR("Forme réduite de " + M(k + "(" + v + " + " + m + ") - " + v) + " : coefficient de " + M(v) + " ?", A, M(k + " - 1 = " + A) + "."), GR("Terme constant ?", B, M(k + " \\cdot " + m + " = " + B) + "."), GR("Combien d'expressions équivalentes ?", nOk, M(nOk) + ".")],
            traps: [TR(5 - nOk, "Tu as compté celles qui ne sont pas équivalentes."), TR(L.filter((e) => ok.includes(e) || e.includes(mono(A, v))).length, "Il faut aussi que le terme constant soit " + B + " (" + k + " multiplie " + m + ").")] }); },
      () => { const v = LT(), p = R.int(2, 6), q = nz(-5, 5), r = nz(-6, 9), x = nz(-5, 6); const s = p * x + p * q - r * x; if (r === p || !s) return null;
        return QN("Les expressions " + M("A = " + p + "(" + v + sg(q) + ")") + " et " + M("B = " + mono(r, v) + sg(s)) + " ne sont pas équivalentes. Pour quelle valeur de " + M(v) + " prennent-elles pourtant la même valeur ?", x,
          M(p + v + sg(p * q) + " = " + mono(r, v) + sg(s)) + " donne " + M(mono(p - r, v) + " = " + (s - p * q)) + ", donc " + M(v + " = " + x) + ". Vérification : " + M("A = B = " + (p * (x + q))) + ".",
          { ctx: "meme-valeur", guide: [GR("Développe " + M("A") + " : terme constant ?", p * q, M(p + " \\cdot " + q + " = " + p * q) + "."), GR("Écris l'équation " + M("A = B") + ". Les " + M(v) + " regroupés à gauche, quel est leur coefficient ?", p - r, M(p + v + sg(p * q) + " = " + mono(r, v) + sg(s)) + ", " + M(mono(p - r, v) + " = " + (s - p * q)) + "."), GR(M(v) + " ?", x, M(v + " = " + x) + ".")],
            traps: [TR(r6((s - q) / (p - r)), "Développe d'abord A : " + p + " multiplie aussi " + q + "."), TR(-x, "Attention aux signes en isolant " + v + ".")] }); },
      () => { const v = LT(), a = nz(-6, 7), b = nz(-6, 7); if (a === b || a === -b) return null;
        const s = a + b, p = a * b;
        const good = v + "^2" + (s ? (s === 1 ? " + " + v : s === -1 ? " - " + v : sg(s) + v) : "") + sg(p);
        const f1 = v + "^2" + sg(p), f2 = v + "^2" + (p === 1 ? " + " + v : p === -1 ? " - " + v : sg(p) + v) + sg(s), f3 = "2" + v + sg(s);
        if (!s || s === p) return null;
        return QC("Laquelle de ces expressions est égale à " + M("(" + v + sg(a) + ")(" + v + sg(b) + ")") + " ?", [["\\(" + good + "\\)", ""], ["\\(" + f1 + "\\)", "Il manque les produits croisés : " + v + " · (" + b + ") et (" + a + ") · " + v + "."], ["\\(" + f2 + "\\)", "Le terme en " + v + " vient de " + a + " + " + b + ", et le terme constant de " + a + " · " + b + "."], ["\\(" + f3 + "\\)", v + " · " + v + " = " + v + "², pas 2" + v + "."]],
          "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : " + M(v + "^2 + " + b + v + " + " + a + v + sg(p).replace("+ -", "- ") + " = " + good) + ".",
          { ctx: "equiv-double", guide: [GR("Terme constant : " + M("(" + a + ") \\cdot (" + b + ")") + " ?", p, M(p) + "."), GR("Coefficient de " + M(v) + " : " + M(a + " + (" + b + ")") + " ?", s, M(s) + ".")] }); },
      /* 28.11 (audit de niveau 10e) : en 10e, pas de double distributivité (equiv-double écartée, HORS_CO) ; forme de 10e :
         deux simples distributivités, dont une précédée d'un signe − (plan de cheminement 10e, « simple distributivité »). */
      () => { const v = LT(), a = R.int(2, 6), b = nz(-6, 6), c = R.int(2, 5), d = nz(-6, 6), A = a - c, B = a * b - c * d;
        if (!A || !B || a === c) return null;
        const t = (k, w) => mono(k, v) + sg(w), good = t(A, B), f1 = t(A, a * b + c * d), f2 = t(A, b - d), f3 = t(a + c, B);
        if (new Set([good, f1, f2, f3]).size < 4) return null;
        return QC("Laquelle de ces expressions est égale à " + M(a + "(" + v + sg(b) + ") - " + c + "(" + v + sg(d) + ")") + " pour toutes les valeurs de " + M(v) + " ?",
          [["\\(" + good + "\\)", ""], ["\\(" + f1 + "\\)", "Le signe − devant " + c + " porte sur les deux termes de la parenthèse : " + M("-" + c + " \\cdot (" + d + ") = " + -c * d) + "."], ["\\(" + f2 + "\\)", "Chaque facteur multiplie tous les termes de sa parenthèse : " + M(a + " \\cdot (" + b + ")") + " et " + M(c + " \\cdot (" + d + ")") + "."], ["\\(" + f3 + "\\)", "On soustrait " + M(mono(c, v)) + " : le coefficient de " + M(v) + " est " + M(a + " - " + c) + "."]],
          M(a + "(" + v + sg(b) + ") - " + c + "(" + v + sg(d) + ") = " + mono(a, v) + sg(a * b) + " - " + mono(c, v) + sg(-c * d) + " = " + good) + ".",
          { ctx: "equiv-deuxsimples", guide: [GR("Coefficient de " + M(v) + " : " + M(a + " - " + c) + " ?", A, M(A) + "."), GR("Terme constant : " + M(a + " \\cdot (" + b + ") - " + c + " \\cdot (" + d + ")") + " ?", B, M(B) + ".")] }); },
    ],
  };
  const LCP = [
    () => { const k = R.int(3, 6), m = R.int(2, 6), v = R.int(3, 7), A = k * (v + m) - v; /* 26.11 soir : k ≥ 3 (k = 2 donnait le coefficient 1, « B = x + … ») */
      return P("On compare " + M("A = " + k + "(x + " + m + ") - x") + " et " + M("B = " + (k - 1 === 1 ? "" : k - 1) + "x + " + k * m) + ".", [["a) Valeur de A pour " + M("x = " + v), A], ["b) Valeur de B pour " + M("x = " + v), A], ["c) Coefficient de " + M("x") + " dans A réduite", k - 1]],
        ["Remplace x par " + v + ", parenthèse d'abord.", "A = " + k + "x + " + k * m + " − x."], "a) " + M(k + " \\cdot " + (v + m) + " - " + v + " = " + A) + " ; b) " + M((k - 1) * v + " + " + k * m + " = " + A) + " ; c) " + M("A = " + (k - 1 === 1 ? "" : k - 1) + "x + " + k * m + " = B") + " : les expressions sont équivalentes."); },
  ];

  // ======================= enregistrement des notions =======================
  reg([
    { id: "isom", theme: "es", label: "Reconnaître une isométrie", ex: "\\text{retournée} \\to \\text{symétrie axiale}", CH: [9], lv: IS, probs: ISP,
      hint: "Retournée comme dans un miroir : symétrie axiale. Demi-tour : symétrie centrale. Quart de tour : rotation. Simple glissement : translation.",
      lesson: ["Reconnaître une isométrie", "Une isométrie déplace une figure sans la déformer : longueurs, angles et aires sont conservés.",
        "Translation : la figure glisse, sans tourner ni se retourner. Symétrie axiale : la figure est retournée, comme dans un miroir ; l'axe est à mi-chemin entre un point et son image. Symétrie centrale : la figure fait un demi-tour autour du centre, qui est le milieu de chaque segment [AA']. Rotation : la figure tourne autour d'un centre (par exemple d'un quart de tour). Deux isométries à la suite donnent encore une isométrie : deux symétries d'axes parallèles donnent une translation, deux symétries d'axes perpendiculaires une symétrie centrale.",
        ["\\(A(1 \\,;\\, 2)\\) et \\(A'(5 \\,;\\, 2)\\) symétriques : l'axe est \\(x = 3\\).", "Symétrie d'axe \\(x = 3\\), puis d'axe \\(x = 7\\) : translation de \\(2 \\cdot 4 = 8\\) unités vers la droite."],
        "Pour savoir si la figure est retournée, suis ses sommets dans le même ordre sur F et sur F' : le sens de rotation change seulement avec une symétrie axiale."],
      comps: ["Reconnaître translation, symétries axiale et centrale", "Trouver l'axe ou le centre ; reconnaître une rotation", "Enchaîner deux isométries"],
      act: { retiens: { regle: "Retournée : symétrie axiale. Demi-tour : symétrie centrale. Quart de tour : rotation. Glissement : translation. Toutes conservent longueurs et angles.", exemple: ["\\(A(1 \\,;\\, 2) \\to A'(5 \\,;\\, 2)\\) par une symétrie axiale : axe \\(x = 3\\).", "Deux symétries d'axes \\(x = 3\\) et \\(x = 7\\) : translation de 8 vers la droite."], piege: "Une symétrie centrale ne retourne pas la figure : elle la fait tourner d'un demi-tour." },
        predict: { q: "Dans un miroir, ta main droite devient…", choices: ["une main gauche", "une main droite", "une main à l'envers"], good: 0, why: "Le miroir retourne la figure : c'est une symétrie axiale. Une translation ou une rotation ne transforme jamais une main droite en main gauche." },
        defis: ["Le point \\(A(2 \\,;\\, 5)\\) a pour image \\(A'\\) par la symétrie d'axe vertical \\(x = 4\\). Tape l'abscisse de \\(A'\\).", "On applique ensuite à \\(A'\\) la symétrie d'axe \\(x = 9\\). Tape l'abscisse de l'image finale."],
        play: toi(["A est à 2 unités de l'axe x = 4 : son image est à 2 unités de l'autre côté.", "A' est en x = 6 : elle est à 3 unités de l'axe x = 9."], [W(6, "4 + 2 = 6 : A'(6 ; 5)."), W(12, "9 + 3 = 12 : le point a glissé de 10 = 2 · (9 − 4) unités, une translation.")]) } },
    { id: "ensco", theme: "no", label: "Ensembles de nombres", ex: "\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}", CH: [9], lv: EN, probs: ENP,
      hint: "Simplifie d'abord le nombre. ℕ : entiers positifs ; ℤ : entiers (aussi négatifs) ; ℚ : quotients d'entiers (fractions, décimaux, périodiques) ; ℝ : aussi les irrationnels (√2, π).",
      lesson: ["Ensembles de nombres", "Chaque nouvel ensemble contient le précédent : ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.",
        "\\(\\mathbb{N}\\) : les entiers naturels (0, 1, 2, 3…). \\(\\mathbb{Z}\\) : les entiers relatifs, positifs ou négatifs. \\(\\mathbb{Q}\\) : les rationnels, quotients de deux entiers ; leur écriture décimale s'arrête (nombres décimaux) ou se répète (périodique). \\(\\mathbb{R}\\) : les réels ; ils contiennent aussi les irrationnels, comme \\(\\sqrt{2}\\) ou \\(\\pi\\), dont les décimales ne s'arrêtent pas et ne se répètent pas. Avant de classer un nombre, on le simplifie : \\(\\frac{12}{4} = 3\\) est un entier naturel.",
        ["\\(-\\frac{18}{6} = -3\\) : plus petit ensemble \\(\\mathbb{Z}\\).", "\\(\\frac{2}{3} = 0{,}666\\ldots\\) : dans \\(\\mathbb{Q}\\), mais ce n'est pas un nombre décimal."],
        "Une fraction peut être un entier : \\(\\frac{12}{4} = 3\\)."],
      comps: ["Classer un nombre dans ℕ, ℤ, ℚ", "Décimaux, fractions, appartenance", "Périodes et irrationnels"],
      act: { retiens: { regle: "\\(\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}\\) : un entier naturel est aussi relatif, rationnel et réel. On simplifie avant de classer.", exemple: ["\\(\\frac{12}{4} = 3 \\in \\mathbb{N}\\).", "\\(\\frac{5}{11} = 0{,}4545\\ldots\\) : période 45, rationnel."], piege: "\\(\\frac{1}{3}\\) est rationnel, mais ce n'est pas un nombre décimal." },
        predict: { q: "\\(\\frac{12}{4}\\) est-il un entier ?", choices: ["oui, il vaut 3", "non, c'est une fraction", "seulement s'il est négatif"], good: 0, why: "12 ÷ 4 = 3 : écrit sous forme de fraction, c'est quand même un entier naturel." },
        defis: ["Parmi \\(-7\\) ; \\(\\frac{12}{4}\\) ; \\(2{,}5\\) ; \\(0\\) ; \\(-\\frac{9}{3}\\) ; \\(\\frac{2}{3}\\), tape combien sont dans \\(\\mathbb{Z}\\).", "\\(\\frac{5}{11} = 0{,}4545\\ldots\\) Tape la période (les chiffres qui se répètent)."],
        play: toi(["Simplifie : 12/4 = 3 et −9/3 = −3. Compte aussi 0 et −7.", "5 ÷ 11 = 0,454545… : quel groupe de chiffres revient ?"], [W(4, "−7, 3, 0 et −3 : quatre entiers relatifs."), W(45, "0,454545… : la période est 45.")]) } },
    /* 07.12 matin (enseignant : « chiffres romains, binaire ont leur place dans maths curieuses ») : numer retirée des séances
       (trésors romainfacade, binaireordi, babylone60, egyptemult dans src/curieux.js). 07.12 soir (décision de l'enseignant) :
       remise en 9e SEULEMENT (CH: [9], pas de reprise en 10e ni en 11e), sans aucune forme romaine ni binaire ; niveaux 2 et 3
       au niveau du plan d'études de 9e (voir NU). */
    { id: "numer", theme: "no", label: "Systèmes de numération", ex: "7 \\cdot 10^4 + 3 \\cdot 10^2 + 8 = 70\\text{'}308", CH: [9], lv: NU, probs: NUP,
      hint: "En base 10, un chiffre vaut selon sa position : unités, dizaines, centaines… Un 0 marque une position vide. En égyptien, chaque symbole a une valeur : additionne-les. En base 60, 1 h = 60 min = 3600 s.", /* 04.12 : phrases séparées (hintFit, src/engine.js) */
      lesson: ["Systèmes de numération", "Notre système est positionnel, en base 10 : un chiffre vaut selon sa place.",
        "Base 10 : \\(2'053 = 2 \\cdot 10^3 + 0 \\cdot 10^2 + 5 \\cdot 10 + 3\\) ; le 0 marque une position vide, et le 5 vaut 50 à cause de sa place. Pour savoir combien un nombre contient de dizaines (ou de centaines) en tout, on barre le dernier chiffre (ou les deux derniers) : 2'053 contient 205 dizaines. Égypte : système additif, on répète des symboles (bâton 1, anse 10, corde enroulée 100, fleur de lotus 1000) et on additionne ; pas besoin de zéro, et 10 symboles identiques s'échangent contre un symbole du rang suivant. Babylone : base 60, comme les heures, minutes et secondes (1 h = 60 min = 3600 s).",
        ["\\(7 \\cdot 10^4 + 3 \\cdot 10^2 + 8 = 70\\text{'}308\\).", "2 h 15 min 20 s = 7200 s + 900 s + 20 s = 8'120 s."],
        "Le chiffre des centaines de 38'640 est 6, mais 38'640 contient 386 centaines en tout."],
      comps: ["Lire un nombre écrit en base 10 décomposée ou en égyptien", "Valeur d'un chiffre, puissances de 10, nombre de dizaines ou de centaines", "Base 60 (h, min, s), regroupements en égyptien"],
      act: { retiens: { regle: "Base 10 : un chiffre vaut selon sa position (unités, dizaines, centaines…) et un 0 marque une position vide. Égyptien : on additionne les symboles ; 10 symboles identiques s'échangent contre le suivant. Base 60 : 1 h = 60 min = 3600 s.", exemple: ["4 · 10³ + 6 · 10 + 2 = 4062 (pas de centaines : un 0).", "38'640 contient 386 centaines."], piege: "4 · 10³ + 6 · 10 + 2 ne vaut pas 462 : la position des centaines est vide, on y écrit 0." },
        predict: { q: "Dans 333, le premier 3 vaut-il autant que le dernier ?", choices: ["non : 300 et 3", "oui : ce sont deux 3", "ça dépend du calcul"], good: 0, why: "Notre numération est positionnelle : le même chiffre vaut 300, 30 ou 3 selon sa place." },
        defis: ["Dans 4253, que vaut le chiffre 2 ? Tape sa valeur.", "Combien de dizaines y a-t-il en tout dans 2053 ? Tape ce nombre."],
        play: toi(["Positions de droite à gauche : unités, dizaines, centaines, milliers.", "On barre le chiffre des unités."], [W(200, "Le 2 est au rang des centaines : 2 · 100 = 200."), W(205, "2053 = 205 dizaines et 3 unités.")]) } },
    { id: "fctlec", theme: "fa", label: "Lire un graphique, reconnaître une fonction", ex: "\\text{droite par l'origine} \\to \\text{proportionnalité}", CH: [9], lv: FL, probs: FLP,
      hint: "Le temps se lit sur l'axe horizontal, la valeur sur l'axe vertical. Proportionnel : droite qui passe par l'origine (\\(y \\div x\\) constant). Affine : droite qui ne passe pas par l'origine.",
      lesson: ["Lire un graphique, reconnaître une fonction", "Un graphique montre comment une grandeur varie en fonction d'une autre.",
        "On lit une valeur en partant de l'axe horizontal (la variable, souvent le temps), on monte jusqu'au graphique, puis on lit sur l'axe vertical. Le graphique monte : la grandeur augmente ; il descend : elle diminue ; il est horizontal : elle reste constante. Une situation est proportionnelle si \\(y \\div x\\) est toujours le même (graphique : droite qui passe par l'origine). Elle est affine si \\(y\\) augmente toujours de la même quantité quand \\(x\\) augmente de 1, avec une valeur de départ (graphique : droite qui ne passe pas par l'origine). Sinon, ce n'est ni l'un ni l'autre.",
        ["Taxi : 6 CHF + 3 CHF par km : affine (6 CHF à 0 km).", "Croissants à 1,20 CHF : proportionnel (0 croissant, 0 CHF)."],
        "Une augmentation régulière ne suffit pas pour la proportionnalité : il faut aussi que la grandeur soit nulle au départ."],
      comps: ["Lire une valeur, un maximum, une durée", "Reconnaître une situation de proportionnalité ; lire une variation", "Reconnaître sur un graphique ; augmentation moyenne"],
      act: { retiens: { regle: "Axe horizontal : la variable (souvent le temps). Axe vertical : la valeur. Proportionnel : droite par l'origine ; affine : droite qui ne passe pas par l'origine.", exemple: ["Taxi 6 CHF + 2,50 CHF par km : 4 km coûtent 16 CHF.", "Doubler la distance ne double pas le prix : ce n'est pas proportionnel."], piege: "Lire à l'envers : on part de l'axe horizontal, puis on lit la valeur sur l'axe vertical." },
        predict: { q: "Un taxi coûte 6 CHF plus 2,50 CHF par km. Le prix de 8 km est-il le double de celui de 4 km ?", choices: ["non", "oui", "on ne peut pas savoir"], good: 0, why: "4 km : 16 CHF ; 8 km : 26 CHF. La prise en charge de 6 CHF n'est payée qu'une fois : ce n'est pas proportionnel." },
        defis: ["Un taxi facture 6 CHF de prise en charge plus 2,50 CHF par km. Tape le prix (en CHF) d'une course de 4 km.", "Tape le prix d'une course de 8 km."],
        play: toi(["2,50 · 4, puis ajoute la prise en charge.", "2,50 · 8 + 6."], [W(16, "2,50 · 4 + 6 = 16 CHF."), W(26, "2,50 · 8 + 6 = 26 CHF : pas le double de 16, ce n'est pas proportionnel.")]) } },
    { id: "litconv", theme: "fa", label: "Écriture algébrique et expressions équivalentes", ex: "3x^2 = 3 \\cdot x \\cdot x", CH: [10], lv: LC, probs: LCP,
      hint: "\\(3x^2 = 3 \\cdot x \\cdot x\\) (le carré ne porte que sur \\(x\\)) ; \\(-x^2 = -(x^2)\\). Deux expressions sont équivalentes si elles se réduisent à la même forme ; une seule valeur qui donne deux résultats différents suffit à montrer qu'elles ne le sont pas.",
      lesson: ["Écriture algébrique, expressions équivalentes", "Les conventions d'écriture disent exactement quel calcul une expression représente.",
        "On n'écrit pas le signe · devant une lettre ou une parenthèse : \\(3x = 3 \\cdot x\\), \\(2(x + 1) = 2 \\cdot (x + 1)\\). Un exposant ne porte que sur ce qui le précède immédiatement : \\(3x^2 = 3 \\cdot x \\cdot x\\), alors que \\((3x)^2 = 9x^2\\) ; \\(-x^2 = -(x^2)\\). Priorités : parenthèses, puissances, multiplications, additions. Deux expressions sont équivalentes si elles donnent la même valeur pour toutes les valeurs de la lettre : on le montre en développant et en réduisant. Pour montrer qu'elles ne le sont pas, une seule valeur suffit (un contre-exemple).",
        ["\\(3x^2\\) pour \\(x = 4\\) : \\(3 \\cdot 16 = 48\\) (et non \\(12^2 = 144\\)).", "\\((a + b)^2\\) et \\(a^2 + b^2\\) avec \\(a = 2\\), \\(b = 3\\) : 25 et 13, pas équivalentes."],
        "\\(-x^2\\) est toujours négatif (ou nul) : pour \\(x = -3\\), \\(-x^2 = -9\\)."],
      comps: ["Appliquer les conventions d'écriture", "Reconnaître une expression équivalente ; contre-exemple", "Comparer plusieurs expressions"],
      act: { retiens: { regle: "\\(3x^2 = 3 \\cdot x \\cdot x\\) ; \\(-x^2 = -(x^2)\\). Équivalentes : même forme réduite. Un contre-exemple suffit pour dire « pas équivalentes ».", exemple: ["\\(3x^2\\) pour \\(x = 4\\) : 48.", "\\((2 + 3)^2 = 25\\), mais \\(2^2 + 3^2 = 13\\)."], piege: "\\((a + b)^2\\) n'est pas égal à \\(a^2 + b^2\\)." },
        predict: { q: "Pour \\(x = 4\\), que vaut \\(3x^2\\) ?", choices: ["48", "144", "24"], good: 0, why: "Le carré ne porte que sur \\(x\\) : \\(3 \\cdot 4^2 = 3 \\cdot 16 = 48\\). \\((3 \\cdot 4)^2 = 144\\) serait \\((3x)^2\\)." },
        defis: ["Tape la valeur de \\(3x^2\\) pour \\(x = 4\\).", "Tape \\((a + b)^2 - (a^2 + b^2)\\) pour \\(a = 2\\) et \\(b = 3\\)."],
        play: toi(["D'abord 4², puis multiplie par 3.", "(2 + 3)² = 25 ; 2² + 3² = 13."], [W(48, "3 · 16 = 48."), W(12, "25 − 13 = 12 = 2 · 2 · 3 : les deux expressions ne sont pas équivalentes.")]) } },
  ]);
  /* années où la notion reste au programme (reprises), et placement dans les chapitres du CO (comme ch11_rep3d.js) */
  const AG = { isom: [10, 11], ensco: [10, 11], fctlec: [10, 11] }; /* 09.12 (enseignant) : litconv retirée de la 11e, remplacée par litecr / litinterp / litequiv (ch11_litt.js) */
  for (const n of NOTIONS) if (AG[n.id]) n.again = AG[n.id];
  if (typeof ORDRE !== "undefined" && ORDRE.CO) Object.assign(ORDRE.CO, { numer: 0.5, ensco: 36.5, isom: 44.5, fctlec: 45.5, litconv: 61.5 });
  if (typeof ORDRE_THEME !== "undefined" && ORDRE_THEME.CO_BY) Object.assign(ORDRE_THEME.CO_BY, {
    isom: { 9: "9C11", 10: "10C13", 11: "11C11" }, ensco: { 9: "9C08", 10: "10C06", 11: "11C01" }, numer: { 9: "9C01" },
    fctlec: { 9: "9C12", 10: "10C11", 11: "11C10" }, litconv: { 10: "10C07" } });

  // ======================= formes ajoutées à des notions existantes (VARX) =======================
  // simil : homothéties (31-TR3, 31-TR8, 11e) : centre, rapport, image d'un point et d'une longueur, rapport négatif.
  const HO = {
    1: [
      () => { const k = pk([2, 3, 0.5, 1.5]), A = [nz(-4, 4), nz(-3, 3)].map((v) => (k === 0.5 || k === 1.5 ? 2 * v : v)), A2 = A.map((v) => r6(k * v));
        if (Math.abs(A2[0]) > 9 || Math.abs(A2[1]) > 8) return null;
        return QP("L'homothétie de centre " + M("O(0 \\,;\\, 0)") + " et de rapport " + nT(k) + " envoie le point " + XYn("A", A) + " sur " + M("A'") + ". Quelles sont les coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
          "Centre à l'origine : on multiplie les deux coordonnées par le rapport, " + XYn("A'", A2) + ".",
          { ctx: "hom-image", fig: plotPts([[0, 0, "O"], [A[0], A[1], "A"]]),
            guide: [GR("Abscisse de " + M("A'") + " : " + M(fT(k) + " \\cdot " + fT(A[0])) + " ?", A2[0], M(fT(A2[0])) + "."), GP(M("A'") + " ?", A2, XY(A2) + ".")],
            traps: [TP(A.map((v) => r6(v + k)), "On multiplie les coordonnées par le rapport, on ne l'ajoute pas."), TP(A.map((v) => r6(v / k)), "Rapport " + dS(k) + " : on multiplie par " + dS(k) + "."), TP([A2[0], A[1]], "Les deux coordonnées sont multipliées.")] }); },
      () => { const d = R.int(2, 9), k = pk([2, 2.5, 3, 1.5, 0.5, 4]), v = r6(k * d);
        return QN("Une homothétie de centre " + M("O") + " et de rapport " + nT(k) + " envoie le point " + M("A") + " sur " + M("A'") + ". On sait que " + M("OA = " + d) + " cm. Combien mesure " + M("OA'") + " (en cm) ?", v,
          M("OA' = " + fT(k) + " \\cdot OA = " + fT(k) + " \\cdot " + d + " = " + fT(v)) + " cm ; " + M("A'") + " est sur la demi-droite " + M("[OA)") + ".",
          { ctx: "hom-OA", guide: [GR(M("OA' = k \\cdot OA") + " = ?", v, M(fT(v)) + " cm.")], traps: [TR(d + k, "Les distances au centre sont multipliées par le rapport."), TR(r6(d / k), "On multiplie par " + dS(k) + ", on ne divise pas."), TR(r6(v - d), "C'est la distance AA' ; on demande OA'.")] }); },
      () => { const d = R.int(2, 8), k = pk([2, 2.5, 3, 1.5, 4, 0.5]), D = r6(k * d);
        return QN("Les points " + M("O") + ", " + M("A") + " et " + M("A'") + " sont alignés, " + M("A'") + " du même côté de " + M("O") + " que " + M("A") + ". " + M("OA = " + d) + " cm et " + M("OA' = " + fT(D)) + " cm. Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("A'") + " ?", k,
          M("k = \\frac{OA'}{OA} = \\frac{" + fT(D) + "}{" + d + "} = " + fT(k)) + " (positif : " + M("A'") + " est du même côté que " + M("A") + ").",
          { ctx: "hom-k", guide: [GR(M("k = OA' \\div OA") + " ?", k, M(fT(k)) + ".")], traps: [TR(r6(1 / k), "Le rapport, c'est OA' ÷ OA (image ÷ départ)."), TR(r6(D - d), "C'est une différence de longueurs ; le rapport est un quotient.")] }); },
    ],
    2: [
      () => { const k = pk([-2, -3, -0.5, -1.5]), A = [nz(-4, 4), nz(-3, 3)].map((v) => (k === -0.5 || k === -1.5 ? 2 * v : v)), A2 = A.map((v) => r6(k * v));
        if (Math.abs(A2[0]) > 9 || Math.abs(A2[1]) > 8) return null;
        return QP("L'homothétie de centre " + M("O(0 \\,;\\, 0)") + " et de rapport " + nT(k) + " envoie " + XYn("A", A) + " sur " + M("A'") + ". Coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
          "On multiplie les coordonnées par " + nT(k) + " : " + XYn("A'", A2) + ". Rapport négatif : " + M("A'") + " est de l'autre côté de " + M("O") + ".",
          { ctx: "hom-neg", fig: plotPts([[0, 0, "O"], [A[0], A[1], "A"]]),
            guide: [GR("Abscisse de " + M("A'") + " : " + M(fT(k) + " \\cdot " + fT(A[0])) + " ?", A2[0], M(fT(A2[0])) + "."), GP(M("A'") + " ?", A2, XY(A2) + ".")],
            traps: [TP(A.map((v) => r6(-k * v)), "Le rapport est négatif : A' est de l'autre côté de O, les signes changent."), TP(A.map((v) => -v), "Ça, c'est la symétrie de centre O (rapport −1) ; ici le rapport est " + dS(k) + ".")] }); },
      () => { const C = [nz(-3, 3), nz(-3, 3)], k = pk([2, 3, -2]), A = [C[0] + nz(-2, 2), C[1] + nz(-2, 2)], A2 = [C[0] + k * (A[0] - C[0]), C[1] + k * (A[1] - C[1])];
        if (Math.abs(A2[0]) > 9 || Math.abs(A2[1]) > 8) return null;
        return QP("L'homothétie de centre " + XYn("C", C) + " et de rapport " + nT(k) + " envoie " + XYn("A", A) + " sur " + M("A'") + ". Coordonnées de " + M("A'") + " ? Réponds « x ; y ».", A2,
          "De " + M("C") + " à " + M("A") + " : " + M("(" + (A[0] - C[0]) + " \\,;\\, " + (A[1] - C[1]) + ")") + ". On multiplie ce déplacement par " + nT(k) + " : " + M("(" + k * (A[0] - C[0]) + " \\,;\\, " + k * (A[1] - C[1]) + ")") + ", et on part de " + M("C") + " : " + XYn("A'", A2) + ".",
          { ctx: "hom-centre", fig: plotPts([[C[0], C[1], "C"], [A[0], A[1], "A"]]),
            guide: [GP("Déplacement de " + M("C") + " à " + M("A") + " ?", [A[0] - C[0], A[1] - C[1]], M("(" + (A[0] - C[0]) + " \\,;\\, " + (A[1] - C[1]) + ")") + "."), GP("Multiplié par " + nT(k) + " ?", [k * (A[0] - C[0]), k * (A[1] - C[1])], M("(" + k * (A[0] - C[0]) + " \\,;\\, " + k * (A[1] - C[1]) + ")") + "."), GP(M("A'") + " (on part de " + M("C") + ") ?", A2, XY(A2) + ".")],
            traps: [TP([k * A[0], k * A[1]], "Le centre n'est pas l'origine : on multiplie le déplacement de C à A, pas les coordonnées de A."), TP([k * (A[0] - C[0]), k * (A[1] - C[1])], "N'oublie pas de partir du centre C : ajoute ses coordonnées.")] }); },
      () => { const L = R.int(2, 9), k = pk([-1.5, -2, -3, 2.5, -0.5, 1.5]), v = r6(Math.abs(k) * L); if (k === -0.5 && L % 2) return null;
        return QN("Une homothétie de rapport " + nT(k) + " envoie le segment " + M("[AB]") + " sur " + M("[A'B']") + ". On sait que " + M("AB = " + L) + " cm. Combien mesure " + M("A'B'") + " (en cm) ?", v,
          "Les longueurs sont multipliées par " + M("|k| = " + fT(Math.abs(k))) + " (une longueur est positive) : " + M("A'B' = " + fT(Math.abs(k)) + " \\cdot " + L + " = " + fT(v)) + " cm.",
          { ctx: "hom-longueur", guide: [GR("Facteur des longueurs " + M("|k|") + " ?", Math.abs(k), M(fT(Math.abs(k))) + "."), GR(M("A'B'") + " ?", v, M(fT(v)) + " cm.")], traps: [TR(r6(k * L), "Une longueur n'est jamais négative : on multiplie par |k| = " + dS(Math.abs(k)) + "."), TR(r6(L / Math.abs(k)), "On multiplie par |k|, on ne divise pas."), TR(r6(k * k * L), "\\(k^2\\), c'est pour les aires.")] }); },
    ],
    3: [
      () => { const d = R.int(2, 8), k = pk([-1.5, -2, -2.5, -3, -0.5]), D = r6(-k * d);
        return QN("Les points " + M("A") + ", " + M("O") + " et " + M("A'") + " sont alignés et " + M("O") + " est entre " + M("A") + " et " + M("A'") + ". " + M("OA = " + d) + " cm et " + M("OA' = " + fT(D)) + " cm. Quel est le rapport de l'homothétie de centre " + M("O") + " qui envoie " + M("A") + " sur " + M("A'") + " ?", k,
          M("\\frac{OA'}{OA} = \\frac{" + fT(D) + "}{" + d + "} = " + fT(-k)) + " ; " + M("A'") + " est de l'autre côté de " + M("O") + " : le rapport est négatif, " + M("k = " + fT(k)) + ".",
          { ctx: "hom-kneg", guide: [GR(M("OA' \\div OA") + " ?", -k, M(fT(-k)) + "."), GR("Signe : " + M("A'") + " est de l'autre côté de " + M("O") + ". Rapport ?", k, M(fT(k)) + ".")], traps: [TR(-k, "O est entre A et A' : A' est de l'autre côté du centre, le rapport est négatif."), TR(r6(1 / k), "Le rapport, c'est OA' ÷ OA (image ÷ départ), avec un signe −."), TR(r6(d + D), "C'est la distance AA' ; on demande le rapport.")] }); },
      () => { const O = [nz(-3, 3), nz(-3, 3)], k = pk([2, 3, -2]), A = [O[0] + nz(-2, 2), O[1] + nz(-2, 2)], A2 = [O[0] + k * (A[0] - O[0]), O[1] + k * (A[1] - O[1])];
        if (Math.abs(A2[0]) > 9 || Math.abs(A2[1]) > 8) return null;
        return QP("Une homothétie de rapport " + nT(k) + " envoie " + XYn("A", A) + " sur " + XYn("A'", A2) + ". Quelles sont les coordonnées de son centre ? Réponds « x ; y ».", O,
          "Le centre " + M("O(x \\,;\\, y)") + " vérifie " + M(fT(A2[0]) + " - x = " + fT(k) + " \\cdot (" + fT(A[0]) + " - x)") + ", d'où " + M("x = " + O[0]) + " ; de même " + M("y = " + O[1]) + ". Centre " + XYn("O", O) + ".",
          { ctx: "hom-trouve-centre", fig: plotPts([[A[0], A[1], "A"], [A2[0], A2[1], "A'"]]),
            guide: [GR("Abscisse du centre : résous " + M(fT(A2[0]) + " - x = " + fT(k) + " (" + fT(A[0]) + " - x)") + ".", O[0], M("x = " + O[0]) + "."), GR("Ordonnée du centre ?", O[1], M("y = " + O[1]) + "."), GP("Centre ?", O, XY(O) + ".")],
            traps: [TP([(A[0] + A2[0]) / 2, (A[1] + A2[1]) / 2], "Le milieu de [AA'] n'est le centre que pour un rapport −1 (symétrie centrale)."), TP([A2[0] - k * A[0], A2[1] - k * A[1]], "Il reste à diviser par 1 − k = " + (1 - k) + ".")] }); },
      () => { const A = R.int(3, 20), k = pk([-2, -3, 1.5, -1.5, -0.5, 2.5]), v = r6(k * k * A);
        return QN("Une figure a une aire de " + M(A) + " cm². On lui applique une homothétie de rapport " + nT(k) + ". Quelle est l'aire de l'image (en cm²) ?", v,
          "Les longueurs sont multipliées par " + M(fT(Math.abs(k))) + ", les aires par " + M("k^2 = " + fT(k * k)) + " : " + M(A + " \\cdot " + fT(k * k) + " = " + fT(v)) + " cm².",
          { ctx: "hom-aire", guide: [GR(M("k^2") + " ?", r6(k * k), M("(" + fT(k) + ")^2 = " + fT(k * k)) + "."), GR("Aire de l'image ?", v, M(fT(v)) + " cm².")], traps: [TR(r6(k * A), "Une aire est multipliée par \\(k^2\\), et elle n'est jamais négative."), TR(r6(Math.abs(k) * A), "Les aires sont multipliées par \\(k^2\\), pas par \\(|k|\\)."), TR(-v, "Un carré est toujours positif : " + M("(" + dec(k) + ")^2 = " + dec(k * k)) + ".")] }); },
    ],
  };
  // volcone : cône et sphère (31-SO2, 11e) : solides de révolution, sphère et boule, sections, génératrice.
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
  const SO = {
    1: [
      () => { const c = pk([["un rectangle tourne autour d'un de ses côtés", 0], ["un triangle rectangle tourne autour d'un des côtés de son angle droit", 1], ["un demi-disque tourne autour de son diamètre", 2]]);
        const L = [["un cylindre", "un rectangle qui tourne autour d'un côté"], ["un cône", "un triangle rectangle qui tourne autour d'un côté de l'angle droit"], ["une boule", "un demi-disque qui tourne autour de son diamètre"]];
        const opts = [[L[c[1]][0], ""]].concat(L.filter((_, i) => i !== c[1]).map((x) => [x[0], "Ce solide est engendré par " + x[1] + "."])).concat([["une pyramide", "Un solide obtenu en faisant tourner une figure a une section circulaire : ce n'est pas une pyramide."]]);
        return QC("Quand " + c[0] + ", il engendre un solide de révolution. Lequel ?", opts, "Chaque point de la figure décrit un cercle autour de l'axe : " + c[0] + " donne " + L[c[1]][0] + ".", { ctx: "revolution", guide: [GR("Le côté qui touche l'axe forme-t-il une pointe (un seul point) ? Tape 1 pour oui, 0 pour non.", c[1] === 1 ? 1 : 0, c[1] === 1 ? "Oui : l'hypoténuse rejoint l'axe en un point, le sommet du cône." : "Non.")] }); },
      () => { const r = R.int(2, 9), c = pk([["exactement", "de l'espace", "une sphère", 2], ["au plus", "de l'espace", "une boule", 3], ["exactement", "du plan", "un cercle", 0], ["au plus", "du plan", "un disque", 1]]), loin = (c[0] === "au plus" ? "à une distance d'au plus " : "à exactement ") + M(r) + " cm"; /* 26.11 soir : « situés à au plus 8 cm » */
        const N = ["un cercle", "un disque", "une sphère", "une boule"], E = ["l'ensemble des points du plan à exactement cette distance", "les points du plan à cette distance ou moins", "l'ensemble des points de l'espace à exactement cette distance (la surface d'un ballon)", "les points de l'espace à cette distance ou moins (le ballon plein)"];
        const opts = [[N[c[3]], ""]].concat([0, 1, 2, 3].filter((i) => i !== c[3]).map((i) => [N[i], "Ça, c'est " + E[i] + "."]));
        return QC("Comment s'appelle l'ensemble des points " + c[1] + " situés " + loin + " d'un point " + M("O") + " ?", opts, "Dans " + (c[1] === "du plan" ? "le plan" : "l'espace") + ", les points situés " + loin + " de " + M("O") + " forment " + c[2] + " de centre " + M("O") + " et de rayon " + M(r) + " cm.", { ctx: "sphere-boule", guide: [GR("Combien de dimensions : tape 2 pour le plan, 3 pour l'espace.", c[1] === "du plan" ? 2 : 3, c[1] === "du plan" ? "Le plan : 2 dimensions." : "L'espace : 3 dimensions.")] }); },
      () => { const a = R.int(2, 9), b = R.int(3, 12); if (2 * a === b || a === b) return null;
        return QN("Un triangle rectangle dont les côtés de l'angle droit mesurent " + M(a) + " cm et " + M(b) + " cm tourne autour du côté de " + M(b) + " cm. Il engendre un cône. Quel est le diamètre de la base de ce cône (en cm) ?", 2 * a,
          "Le côté de " + M(b) + " cm reste sur l'axe : c'est la hauteur. L'autre côté de l'angle droit balaie la base : rayon " + M(a) + " cm, diamètre " + M("2 \\cdot " + a + " = " + 2 * a) + " cm.",
          { ctx: "revol-diametre", fig: FIG.cone("r = ?", "h = " + b), guide: [GR("Rayon de la base (le côté qui tourne) ?", a, M(a) + " cm."), GR("Diamètre ?", 2 * a, M(2 * a) + " cm.")],
            traps: [TR(a, "C'est le rayon ; le diamètre est le double."), TR(2 * b, "Le côté de " + b + " cm est sur l'axe : c'est la hauteur, pas le rayon."), TR(b, "C'est la hauteur du cône.")] }); },
    ],
    2: [
      () => { const t = pk(TRI), [r, h] = R.rand() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], g = t[2];
        return QN("Un cône de révolution a une hauteur de " + M(h) + " cm et un rayon de base de " + M(r) + " cm. Quelle est la longueur de sa génératrice (du sommet à un point du cercle de base), en cm ?", g,
          "La hauteur, le rayon et la génératrice forment un triangle rectangle : " + M("g = \\sqrt{" + h + "^2 + " + r + "^2} = \\sqrt{" + g * g + "} = " + g) + " cm.",
          { ctx: "generatrice", fig: FIG.cone("r = " + r, "h = " + h), guide: [GR(M("g^2 = h^2 + r^2") + " ?", g * g, M(h * h + " + " + r * r + " = " + g * g) + "."), GR(M("g") + " ?", g, M(g) + " cm.")],
            traps: [TR(h + r, "Pythagore : on additionne les carrés, puis on prend la racine."), TR(g * g, "C'est \\(g^2\\) : prends la racine carrée."), TR(Math.sqrt(Math.abs(h * h - r * r)), "La génératrice est l'hypoténuse : on additionne les carrés."),
              /* 28.11 (signal muet : 75 % d'échec, réponse « 3 » = le rayon) */ TR(r, "C'est le rayon. La génératrice va du sommet au bord de la base : c'est l'hypoténuse du triangle hauteur – rayon – génératrice."), TR(h, "C'est la hauteur. La génératrice va du sommet au bord de la base : c'est l'hypoténuse, plus longue que la hauteur.")] }); },
      () => { const t = pk(TRI), [d, rho] = R.rand() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], Rr = t[2], o = Rr <= 6 ? "une orange" : Rr <= 13 ? "un ballon" : "une boule de polystyrène";
        return QN("On coupe " + o + " (une boule de rayon " + M(Rr) + " cm) par un plan situé à " + M(d) + " cm de son centre. La section est un disque. Quel est son rayon (en cm) ?", rho,
          "Le centre de la boule, le centre de la section et un point du bord forment un triangle rectangle d'hypoténuse " + M(Rr) + " cm : " + M("\\sqrt{" + Rr + "^2 - " + d + "^2} = \\sqrt{" + rho * rho + "} = " + rho) + " cm.",
          { ctx: "section-rayon", guide: [GR("Hypoténuse du triangle rectangle (le rayon de la boule) ?", Rr, M(Rr) + " cm."), GR("Rayon de la section au carré ?", rho * rho, M(Rr * Rr + " - " + d * d + " = " + rho * rho) + "."), GR("Rayon de la section ?", rho, M(rho) + " cm.")],
            traps: [TR(Rr - d, "Pythagore : on soustrait les carrés, pas les longueurs."), TR(Math.sqrt(Rr * Rr + d * d), "Le rayon de la boule est l'hypoténuse : on soustrait d² de R²."), TR(rho * rho, "C'est le carré du rayon : prends la racine.")] }); },
      () => { const c = pk([["un cylindre de rayon 2 cm et de hauteur 9 cm par un plan qui contient son axe", 1], ["un cône par un plan qui contient son axe", 2], ["une boule par un plan qui la traverse", 0], ["un cône par un plan parallèle à sa base", 0], ["un cylindre par un plan parallèle à ses bases", 0]]);
        const N = ["un disque", "un rectangle", "un triangle isocèle", "un trapèze"], E = ["On obtient un disque en coupant une boule, ou un cône ou un cylindre parallèlement à la base.", "On obtient un rectangle en coupant un cylindre par un plan qui contient son axe.", "On obtient un triangle isocèle en coupant un cône par un plan qui contient son axe.", "Aucune de ces coupes ne donne un trapèze."];
        const opts = [[N[c[1]], ""]].concat([0, 1, 2, 3].filter((i) => i !== c[1]).map((i) => [N[i], E[i]]));
        return QC("On coupe " + c[0] + ". Quelle est la forme de la section ?", opts, E[c[1]], { ctx: "section-forme", hint: "Imagine le plan qui coupe le solide : parallèle à la base, la section a la forme de la base ; s'il contient l'axe, c'est une coupe dans la hauteur.", /* 13.12 soir : indice propre (l'indice de la notion récitait les formules de volume) */ guide: [GR("La section contient-elle l'axe du solide ? Tape 1 pour oui, 0 pour non.", /contient son axe/.test(c[0]) ? 1 : 0, /contient son axe/.test(c[0]) ? "Oui." : "Non.")] }); },
    ],
    3: [
      () => { const t = pk(TRI), [d, rho] = R.rand() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], Rr = t[2];
        return QN("Une boule de rayon " + M(Rr) + " cm est coupée par un plan ; la section est un disque de rayon " + M(rho) + " cm. À quelle distance du centre de la boule se trouve ce plan (en cm) ?", d,
          "Triangle rectangle : hypoténuse " + M(Rr) + " (rayon de la boule), côtés " + M(rho) + " et " + M("d") + " : " + M("d = \\sqrt{" + Rr + "^2 - " + rho + "^2} = " + d) + " cm.",
          { ctx: "section-distance", guide: [GR(M("d^2 = R^2 - r^2") + " ?", d * d, M(Rr * Rr + " - " + rho * rho + " = " + d * d) + "."), GR(M("d") + " ?", d, M(d) + " cm.")],
            traps: [TR(Rr - rho, "Pythagore : on soustrait les carrés."), TR(d * d, "C'est \\(d^2\\) : prends la racine.")] }); },
      () => { const t = pk(TRI), [a, b] = R.rand() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], g = t[2], p = 2 * a + 2 * g;
        return QN("Un triangle rectangle dont les côtés de l'angle droit mesurent " + M(a) + " cm et " + M(b) + " cm tourne autour du côté de " + M(b) + " cm. On coupe le cône obtenu par un plan qui contient son axe. Quel est le périmètre de la section (en cm) ?", p,
          "La section est un triangle isocèle : base = diamètre " + M(2 * a) + " cm, côtés = génératrices " + M("\\sqrt{" + a + "^2 + " + b + "^2} = " + g) + " cm. Périmètre : " + M(2 * a + " + 2 \\cdot " + g + " = " + p) + " cm.",
          { ctx: "coupe-axiale", guide: [GR("Base de la section (diamètre) ?", 2 * a, M(2 * a) + " cm."), GR("Génératrice ?", g, M(g) + " cm."), GR("Périmètre ?", p, M(p) + " cm.")],
            traps: [TR(a + b + g, "C'est le périmètre du triangle de départ : la section est le triangle et son symétrique, sa base est donc plus longue."), TR(4 * a + 2 * b, "Les côtés de la section sont les génératrices (" + g + " cm), pas la hauteur.")] }); },
      () => { const t = pk(TRI), [r, h] = R.rand() < 0.5 ? [t[0], t[1]] : [t[1], t[0]], g = t[2];
        return QN("Un cône de révolution a une génératrice de " + M(g) + " cm et une hauteur de " + M(h) + " cm. Quel est le diamètre de sa base (en cm) ?", 2 * r,
          M("r = \\sqrt{" + g + "^2 - " + h + "^2} = \\sqrt{" + r * r + "} = " + r) + " cm, donc le diamètre vaut " + M(2 * r) + " cm.",
          { ctx: "rayon-depuis-g", fig: FIG.cone("r = ?", "h = " + h), guide: [GR(M("r^2 = g^2 - h^2") + " ?", r * r, M(g * g + " - " + h * h + " = " + r * r) + "."), GR(M("r") + " ?", r, M(r) + " cm."), GR("Diamètre ?", 2 * r, M(2 * r) + " cm.")],
            traps: [TR(r, "C'est le rayon ; on demande le diamètre."), TR(2 * (g - h), "Pythagore : on soustrait les carrés, pas les longueurs.")] }); },
    ],
  };
  /* une seule entrée par niveau : la forme ajoutée sort avec une probabilité « part » de cette entrée (le reste : la
     notion d'origine), pour ne pas noyer les formes existantes. simil ≈ 40 % d'homothéties, volcone ≈ 35 %. */
  const addX = (id, F, part) => { if (typeof VARX === "undefined") return; VARX[id] = VARX[id] || {};
    for (const lv of [1, 2, 3]) VARX[id][lv] = (VARX[id][lv] || []).concat([() => (R.rand() < part ? pickForm(F[lv]) : GEN[id](lv))]); };
  addX("simil", HO, 0.8);
  addX("volcone", SO, 0.7);
  /* pour les contrôles (tests/perco.html) : formes ajoutées, tirables directement */
  window.PERCO = { HO, SO, IS, EN, NU, FL, LC };
})();

// @paquet 11s — 14.12 (/contenu, synthèse b4) : indices propres à chaque forme des notions de 11e et de 1re (indicesForme, src/generators.js : le premier pas de CETTE question, sans calcul tout fait ni résultat) ; « des: 11 » : servis à partir de la 11e (et en MP, en France), jamais chargés en 9e–10e (poids).
indicesForme("isom", {
  "nom3": "La figure est-elle retournée (comme dans un miroir) ou seulement déplacée ? Si elle est déplacée, a-t-elle tourné d'un demi-tour ?",
  "translation-image": "Lis de combien on se déplace de A à A' (horizontalement et verticalement) ; C se déplace de la même façon.",
  "conserve-angle": "Une translation conserve les angles : l'angle en C' est égal à l'angle en C, qui se calcule dans ABC.",
  "nom4": "Regarde l'orientation : retournée → symétrie axiale ; tournée d'un quart de tour → rotation ; d'un demi-tour → symétrie centrale ; ni l'un ni l'autre → translation.",
  "axe": "L'axe de symétrie passe par le milieu du segment [AA'].",
  "centre": "Le centre de symétrie est le milieu du segment [AA'].",
  "laquelle": "Cherche la figure retournée comme dans un miroir.",
  "compose-point": "Fais les deux transformations l'une après l'autre : d'abord l'image par la symétrie, puis la translation de ce point.",
  "deux-axes": "Fais les deux symétries l'une après l'autre en suivant l'abscisse du point ; compare le point final au point de départ.",
  "compose-nom": "Essaie sur un point : fais les deux symétries l'une après l'autre et regarde comment il s'est déplacé.",
  "deux-centres": "Le centre de symétrie est le milieu entre un point et son image : fais les deux symétries l'une après l'autre.",
}, { des: 11 });
indicesForme("ensco", {
  "plus-petit": "Ce nombre est-il un entier ? Sinon, peut-il s'écrire comme une fraction ? Choisis le plus petit ensemble qui le contient.",
  "compte-ZnonN": "Simplifie d'abord les fractions ; cherche les entiers négatifs.",
  "compte-N": "Simplifie d'abord les fractions ; cherche les entiers positifs ou nuls.",
  "plus-petit-frac": "Simplifie d'abord la fraction : est-ce un entier ?",
  "non-decimal": "Une fraction irréductible est un décimal si son dénominateur n'a que 2 et 5 comme facteurs premiers.",
  "vrai-faux": "Simplifie d'abord chaque nombre, puis vérifie chaque appartenance (∉ veut dire « n'appartient pas »).",
  "periode": "Pose la division du numérateur par le dénominateur et note les chiffres jusqu'à ce qu'un reste se répète.",
  "compte-Q": "Simplifie d'abord les racines : une racine d'un carré parfait est rationnelle ; π ne l'est pas.",
  "inclusions": "Teste chaque affirmation sur un exemple ou un contre-exemple.",
  "QnonZ": "Simplifie chaque fraction : laquelle ne tombe pas juste ?",
  "plus-petit-R": "π ne peut pas s'écrire comme une fraction : multiplié par un entier, l'est-il davantage ?",
  "irrationnel": "Simplifie ce qui peut l'être : une racine d'un carré parfait est un entier, un périodique est une fraction.",
}, { des: 11 });
