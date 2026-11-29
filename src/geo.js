// Figures de géométrie (13.11) : petit constructeur en coordonnées mathématiques (y vers le haut), mise à
// l'échelle automatique. Étiquettes de côtés placées vers l'extérieur de la figure ; « ? » en couleur d'accent.
// Une figure illustre ou aide à démarrer : elle ne donne jamais la réponse (contrôle dans tests/test.html).
function GEO() {
  const pts = [], back = [], ops = [], SG = [], LB = [], ARC = []; // SG, LB, ARC (30.11) : segments tracés, pour placer les étiquettes d'angle hors des traits
  const P = (p) => (Array.isArray(p) ? p : g.p[p]);
  const g = {
    p: {},
    pt(name, x, y, show = true) { g.p[name] = [x, y]; pts.push([x, y]); if (show) ops.push((T) => T.name(name, [x, y])); return g; },
    add(...ps) { ps.forEach((p) => pts.push(P(p))); return g; },
    poly(names, cls = "f-shape") { const ps = names.map(P); ps.forEach((p, i) => SG.push([p, ps[(i + 1) % ps.length]])); ps.forEach((p) => pts.push(p)); back.push((T) => '<polygon points="' + ps.map((p) => T.X(p) + "," + T.Y(p)).join(" ") + '" class="' + cls + '"/>'); return g; },
    seg(a, b, o = {}) { const A = P(a), B = P(b); SG.push([A, B]); ops.push((T) => '<line x1="' + T.X(A) + '" y1="' + T.Y(A) + '" x2="' + T.X(B) + '" y2="' + T.Y(B) + '" class="' + (o.cls || "f-line") + '"' + (o.dash ? ' stroke-dasharray="5 4"' : "") + (o.w ? ' stroke-width="' + o.w + '"' : "") + "/>"); return g; },
    side(a, b, label, o = {}) { if (o.draw) g.seg(a, b, o); const A = P(a), B = P(b); ops.push((T) => T.lab([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], label, A, B, o.inside)); return g; },
    right(v, a, b) { const V = P(v), A = P(a), B = P(b); ops.push((T) => { const u = T.dir(V, A, 10), w = T.dir(V, B, 10), x = T.X(V), y = T.Y(V); return '<path d="M' + (x + u[0]) + "," + (y + u[1]) + " L" + (x + u[0] + w[0]) + "," + (y + u[1] + w[1]) + " L" + (x + w[0]) + "," + (y + w[1]) + '" class="f-line" fill="none"/>'; }); return g; },
    angle(v, a, b, label, o = {}) {
      const V = P(v), A = P(a), B = P(b);
      ops.push((T) => {
        const r = o.r || 20, u = T.dir(V, A, r), w = T.dir(V, B, r), x = T.X(V), y = T.Y(V);
        const cross = u[0] * w[1] - u[1] * w[0], m = T.dir(V, A, 1), n = T.dir(V, B, 1), bis = [m[0] + n[0], m[1] + n[1]], bl = Math.hypot(...bis) || 1;
        const ang = Math.acos(Math.max(-1, Math.min(1, m[0] * n[0] + m[1] * n[1]))), off = r + 14 + (ang < 0.45 ? 22 : 0);
        /* 28.11 (audit des figures : « (4x + 16)° » coupé par la sécante) : étiquette longue (expression) alignée à partir
           de la bissectrice, du côté où elle s'éloigne des demi-droites, au lieu d'être centrée dessus. */
        const bx = bis[0] / bl, an = String(label || "").length > 4 ? (bx > 0.3 ? "start" : bx < -0.3 ? "end" : "middle") : "middle", o2 = an === "middle" ? off : r + 6;
        let lx = x + bx * o2, ly = y + (bis[1] / bl) * o2 + 4;
        /* 30.11 (audit des figures, tests/figcheck.js : « ? » d'un angle aigu de 20° posé sur le côté opposé) : si l'étiquette
           touche un segment de la figure, autres distances sur la bissectrice, puis légèrement de part et d'autre. */
        if (label && an === "middle") {
          const wl = String(label).length * 7 + 2, hit = (cx, cy) => { const b = [cx - wl / 2, cy - 11, cx + wl / 2, cy]; return ARC.some(([ax, ay, ar]) => { const nr = Math.hypot(Math.max(b[0] - ax, 0, ax - b[2]), Math.max(b[1] - ay, 0, ay - b[3])), fr = Math.max(Math.hypot(b[0] - ax, b[1] - ay), Math.hypot(b[2] - ax, b[1] - ay), Math.hypot(b[0] - ax, b[3] - ay), Math.hypot(b[2] - ax, b[3] - ay)); return nr <= ar + 1 && fr >= ar - 1; }) || LB.some((q) => b[0] < q[2] && q[0] < b[2] && b[1] < q[3] && q[1] < b[3]) || SG.some(([A0, B0]) => { const a0 = [T.X(A0), T.Y(A0)], b0 = [T.X(B0), T.Y(B0)]; for (let i = 0; i <= 30; i++) { const px = a0[0] + ((b0[0] - a0[0]) * i) / 30, py = a0[1] + ((b0[1] - a0[1]) * i) / 30; if (px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3]) return true; } return false; }); };
          if (hit(lx, ly)) { const ba = Math.atan2(bis[1], bis[0]); let done = false;
            for (const d of [r + 12, r + 20, r + 28, r + 36, off + 10]) for (const da of [0, 0.25, -0.25, 0.5, -0.5]) { if (done) break; const cx = x + d * Math.cos(ba + da), cy = y + d * Math.sin(ba + da) + 4; if (!hit(cx, cy)) { lx = cx; ly = cy; done = true; } } }
          LB.push([lx - wl / 2, ly - 11, lx + wl / 2, ly]); ARC.push([x, y, r]);
        }
        return '<path d="M' + (x + u[0]) + "," + (y + u[1]) + " A" + r + "," + r + " 0 0 " + (cross > 0 ? 1 : 0) + " " + (x + w[0]) + "," + (y + w[1]) + '" class="' + (/\?/.test(label) ? "f-accent" : "f-line") + '" fill="none"/>' + (label ? T.txt(lx, ly, label, an) : "");
      });
      return g;
    },
    circle(c, r, cls = "f-shape") { const C = P(c); pts.push([C[0] - r, C[1] - r], [C[0] + r, C[1] + r]); back.push((T) => '<circle cx="' + T.X(C) + '" cy="' + T.Y(C) + '" r="' + r * T.s + '" class="' + cls + '"/>'); return g; },
    dot(p) { const A = P(p); ops.push((T) => '<circle cx="' + T.X(A) + '" cy="' + T.Y(A) + '" r="3" class="f-dot"/>'); return g; },
    text(p, s, dx = 0, dy = 0) { const A = P(p); ops.push((T) => T.txt(T.X(A) + dx, T.Y(A) + dy, s)); return g; },
    // Élément dessiné avec l'échelle connue (T : X, Y, s, txt) — placements qui dépendent de la taille à l'écran.
    raw(fn) { ops.push(fn); return g; },
    svg(label = "figure", W = 300, Hmax = 190) {
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), m = 24, mx = 44;
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const s = Math.min((W - 2 * mx) / Math.max(x1 - x0, 1e-6), (Hmax - 2 * m) / Math.max(y1 - y0, 1e-6));
      const H = Math.round((y1 - y0) * s + 2 * m), ox = (W - (x1 - x0) * s) / 2;
      const cx = xs.reduce((a, b) => a + b, 0) / xs.length, cy = ys.reduce((a, b) => a + b, 0) / ys.length;
      const T = {
        s,
        X: (p) => +(ox + (p[0] - x0) * s).toFixed(1),
        Y: (p) => +(H - m - (p[1] - y0) * s).toFixed(1),
        dir(V, A, len) { const dx = (A[0] - V[0]) * s, dy = -(A[1] - V[1]) * s, l = Math.hypot(dx, dy) || 1; return [(dx / l) * len, (dy / l) * len]; },
        txt: (x, y, str, anchor = "middle") => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="' + (/\?/.test(str) ? "f-accent f-txt" : "f-txt") + '" text-anchor="' + anchor + '" font-size="13">' + String(str).replace(/\{,\}/g, ",") + "</text>",
        name: (nm, p) => { const dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return T.txt(T.X(p) + (dx / l) * 13, T.Y(p) - (dy / l) * 13 + 4, nm); },
        lab(mid, str, A, B, inside) {
          if (!str) return "";
          let nx = -(B[1] - A[1]), ny = B[0] - A[0];
          const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
          if ((mid[0] - cx) * nx + (mid[1] - cy) * ny < 0 !== !!inside) { nx = -nx; ny = -ny; }
          // côté presque vertical : texte aligné à gauche ou à droite du côté, pour ne pas le chevaucher
          if (Math.abs(nx) > 0.75) return T.txt(T.X(mid) + nx * 8, T.Y(mid) - ny * 8 + 4, str, nx > 0 ? "start" : "end");
          return T.txt(T.X(mid) + nx * 14, T.Y(mid) - ny * 14 + 4, str);
        },
      };
      const body = back.concat(ops).map((f) => f(T)).join("");
      // 24.11 (galerie : « dénivelé » coupé au bord) : le cadre s'élargit pour contenir toutes les étiquettes (largeur estimée).
      let vx0 = 0, vx1 = W, vy0 = 0, vy1 = H;
      for (const m of body.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)" font-size="(\d+)">([^<]*)<\/text>/g)) {
        const x = +m[1], y = +m[2], fs = +m[4], w = m[5].length * fs * 0.58, a0 = m[3] === "start" ? x : m[3] === "end" ? x - w : x - w / 2;
        vx0 = Math.min(vx0, a0 - 3); vx1 = Math.max(vx1, a0 + w + 3); vy0 = Math.min(vy0, y - fs - 2); vy1 = Math.max(vy1, y + 4);
      }
      const vb = [vx0, vy0, vx1 - vx0, vy1 - vy0].map((v) => +v.toFixed(1)).join(" ");
      return '<svg class="fig" viewBox="' + vb + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
    },
  };
  return g;
}

// ---------- Figures types ----------
const GF = {
  // Triangle rectangle en C ; la = côté [BC], lb = côté [AC], lc = hypoténuse ; angle optionnel en A.
  // names : true (A, B, C), false (sans noms) ou [angle droit, sommet du haut, sommet de droite] (21.11 : DEF, RST…).
  rightTri(a, b, { la = "", lb = "", lc = "", angA = "", names = true } = {}) {
    const [C, B, A] = Array.isArray(names) ? names : ["C", "B", "A"], show = names !== false;
    const g = GEO().pt(C, 0, 0, show).pt(B, 0, a, show).pt(A, b, 0, show).poly([A, B, C]).right(C, A, B);
    g.side(B, C, la).side(A, C, lb).side(A, B, lc);
    if (angA) g.angle(A, B, C, angA, { r: 24 });
    return g.svg("triangle rectangle");
  },
  // Hauteur issue de l'angle droit : p = projection de [BC] (côté de B), q = projection de [AC] (côté de A).
  altitude(p, q, { lp = "p", lq = "q", lh = "h", la = "", lb = "", lc = "" } = {}) {
    const h = Math.sqrt(p * q), g = GEO().pt("B", 0, 0).pt("A", p + q, 0).pt("C", p, h).pt("H", p, 0, false).poly(["A", "B", "C"]).text("H", "H", 9, -7); // 24.11 : H au-dessus de l'hypoténuse (le robot : « H » chevauchait l'étiquette de [BH])
    g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", "A", "C").right("C", "A", "B");
    g.side("B", "H", lp).side("H", "A", lq).side("C", "H", lh, { inside: true }) /* 24.11 : h à droite de la hauteur (le robot : « h = ? » chevauchait la cathète [BC]) */.side("B", "C", la).side("A", "C", lb);
    if (lc) g.add([p / 2 + q / 2, -h * 0.3]).text([(p + q) / 2, 0], lc, 0, 30);
    return g.svg("hauteur sur l'hypoténuse");
  },
  // Triangle isocèle de base b et de côtés s, hauteur en pointillé.
  // 28.11 : names = [base gauche, base droite, sommet] (noms de l'énoncé), false = sans noms.
  isoH(b, s, { lb = "", ls = "", lh = "", names = ["A", "B", "C"] } = {}) {
    const h = Math.sqrt(Math.max(s * s - (b * b) / 4, 0.01)), [nA, nB, nC] = names || ["A", "B", "C"], sh = names !== false;
    const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b / 2, h, false).pt("H", b / 2, 0, false).poly(["A", "B", "C"]);
    if (sh) g.text("A", nA, -11, 4).text("B", nB, 11, 4).text("C", nC, 0, -8);
    g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", "B", "C").side("A", "B", lb).side("B", "C", ls);
    // 28.11 (audit des figures : « h = ? » coupait le côté gauche) : à droite de la hauteur, dans le bas du triangle.
    if (lh) g.raw((T) => T.txt(T.X([b / 2, h * 0.36]) + 6, T.Y([b / 2, h * 0.36]) + 4, lh, "start"));
    return g.svg("triangle isocèle et sa hauteur");
  },
  // Parallélogramme de base b, hauteur h, décalage k ; ls = côté oblique.
  para(b, h, { lb = "", lh = "", ls = "", k = h * 0.6, noH = false } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b + k, h, false).pt("D", k, h, false).pt("K", k, 0, false).poly(["A", "B", "C", "D"]);
    if (!noH) g.seg("D", "K", { cls: "f-accent", dash: true }).right("K", "B", "D").side("D", "K", lh, { inside: true });
    g.side("A", "B", lb).side("B", "C", ls);
    return g.svg("parallélogramme");
  },
  // Parallélogramme dont l'angle en bas à gauche vaut deg (commentaire du 21.11 : la figure n'était pas un parallélogramme).
  paraAngles(deg, { la = "", lb = "", b = 5, s = 3.2 } = {}) {
    const r = (deg * Math.PI) / 180, dx = s * Math.cos(r), dy = s * Math.sin(r);
    const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b + dx, dy, false).pt("D", dx, dy, false).poly(["A", "B", "C", "D"]);
    if (la) g.angle("A", "B", "D", la, { r: 22 });
    if (lb) g.angle("B", "C", "A", lb, { r: 22 });
    return g.svg("parallélogramme");
  },
  losange(D, d, { lD = "", ld = "" } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", D / 2, -d / 2, false).pt("C", D, 0, false).pt("E", D / 2, d / 2, false).poly(["A", "B", "C", "E"]);
    g.seg("A", "C", { dash: true }).seg("B", "E", { dash: true }).right([D / 2, 0], "C", "E");
    // 28.11 (audit des figures : étiquettes sur les diagonales) : lD au-dessus de la grande diagonale, ld à droite de la petite.
    g.text([D * 0.3, 0], lD, 0, -5).raw((T) => T.txt(T.X([D / 2, d * 0.2]) + 6, T.Y([D / 2, d * 0.2]) + 4, ld, "start"));
    return g.svg("losange");
  },
  rect(w, h, { lw = "", lh = "", diag = "" } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"]).side("A", "B", lw).side("B", "C", lh);
    // 24.11 (galerie : l'étiquette était sur l'intersection des diagonales) : le long de [AC], au quart, côté [AD].
    if (diag) g.seg("A", "C", { dash: true }).seg("B", "D", { dash: true }).raw((T) => { const l = Math.hypot(w, h); return T.txt(T.X([w * 0.3, h * 0.3]) - (h / l) * 10, T.Y([w * 0.3, h * 0.3]) - (w / l) * 10, diag, "end"); });
    return g.svg("rectangle");
  },
  // Rectangle a × b privé d'un coin c × e.
  notch(a, b, c, e, { la = "", lb = "", lc = "", le = "" } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b - e, false).pt("D", a - c, b - e, false).pt("E", a - c, b, false).pt("F", 0, b, false).poly(["A", "B", "C", "D", "E", "F"]);
    // 24.11 (galerie : « 2 cm » sous la marche chevauchait le bord droit) : cote de la marche [DC] au-dessus, dans
    // l'entaille, à droite de [ED] ; cote de [ED] à gauche, dans la figure — les deux ne se touchent jamais.
    g.side("A", "B", la).side("F", "A", lb).side("E", "D", le, { inside: true });
    if (lc) g.raw((T) => { const x = T.X([a - c, 0]), wt = String(lc).length * 7.5; return T.txt(Math.max((x + T.X([a, 0])) / 2, x + 5 + wt / 2), T.Y([0, b - e]) - 7, lc); });
    return g.svg("rectangle découpé");
  },
  // Rectangle a × b, avec à droite un rectangle c × e posé sur la même base.
  lshape(a, b, c, e, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a + c, 0, false).pt("C", a + c, e, false).pt("D", a, e, false).pt("E", a, b, false).pt("F", 0, b, false).poly(["A", "B", "C", "D", "E", "F"]);
    g.seg([a, 0], [a, Math.min(b, e)], { dash: true }).side([0, 0], [a, 0], labs.a || "").side("F", "A", labs.b || "").side([a, 0], "B", labs.c || "").side("B", "C", labs.e || "");
    return g.svg("figure composée");
  },
  house(a, b, h, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("S", a / 2, b + h, false).pt("D", 0, b, false).poly(["A", "B", "C", "S", "D"]);
    g.seg("D", "C", { dash: true }).seg("S", [a / 2, b], { cls: "f-accent", dash: true }).side("A", "B", labs.a || "").side("B", "C", labs.b || "");
    // 28.11 (audit des figures : la cote du toit coupait le pan gauche) : à droite de la hauteur, dans le bas du toit.
    /* 30.11 (audit : toit étroit, « 6 m » coupé par le pan droit) : dans le toit s'il y a la place, sinon en cote à droite. */
    if (labs.h) g.add([a * 1.45, b]).raw((T) => { const half = (T.X([a, 0]) - T.X([0, 0])) * 0.35, lw = String(labs.h).length * 7.6 + 8;
      if (half >= lw) return T.txt(T.X([a / 2, b + h * 0.3]) + 6, T.Y([a / 2, b + h * 0.3]) + 4, labs.h, "start");
      const x = T.X([a, 0]) + 12, y0 = T.Y([a, b]), y1 = T.Y([a, b + h]);
      return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h, "start"); });
    return g.svg("façade");
  },
  frame(a, b, w, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("D", 0, b, false).poly(["A", "B", "C", "D"]).poly([[w, w], [a - w, w], [a - w, b - w], [w, b - w]], "f-soft");
    g.side("A", "B", labs.a || "").side("B", "C", labs.b || "").text([w / 2, b / 2], labs.w || "", 14, 0);
    return g.svg("cadre");
  },
  // Triangle quelconque : côtés a et b issus de C formant l'angle gamma.
  sas(a, b, gamma, { la = "", lb = "", lg = "", lc = "", names = ["A", "B", "C"] } = {}) {
    const t = (gamma * Math.PI) / 180, g = GEO().pt(names[2], 0, 0).pt(names[1], a, 0).pt(names[0], b * Math.cos(t), b * Math.sin(t)).poly([names[0], names[1], names[2]]);
    g.side(names[2], names[1], la).side(names[2], names[0], lb).side(names[0], names[1], lc).angle(names[2], names[1], names[0], lg);
    return g.svg("triangle");
  },
  // Angle plat partagé (a = angle de gauche) ou angles autour d'un point.
  straight(a, la, lb) {
    const t = (a * Math.PI) / 180;
    const u = [4 * Math.cos(t), 4 * Math.sin(t)];
    return GEO().pt("O", 0, 0, false).add([-4, 0], [4, 0], [0, 3.2]).seg([-4, 0], [4, 0]).seg("O", u).angle("O", [4, 0], u, la, { r: 22 }).angle("O", u, [-4, 0], lb, { r: 28 }).svg("angle plat");
  },
  around(a, b, la, lb, lc) {
    const r = 3.5, d = (x) => [r * Math.cos((x * Math.PI) / 180), r * Math.sin((x * Math.PI) / 180)], u = d(0), v = d(a), w = d(a + b);
    // 19.11 (testeur) : angle() trace toujours le plus petit arc ; le 3e angle (souvent > 180°) était marqué du mauvais côté.
    // Chaque secteur est donc tracé dans le sens direct, de son début à sa fin, avec l'étiquette sur sa bissectrice.
    const g = GEO().pt("O", 0, 0, false).add([-r - 1.2, -r - 1.2], [r + 1.2, r + 1.2]).seg("O", u).seg("O", v).seg("O", w);
    const sector = (s0, s1, rr, lab) => { const cls = /\?/.test(lab) ? "f-accent" : "f-line", n = Math.max(4, Math.ceil((s1 - s0) / 6)), P = (t) => [rr * Math.cos((t * Math.PI) / 180), rr * Math.sin((t * Math.PI) / 180)];
      for (let i = 0; i < n; i++) g.seg(P(s0 + ((s1 - s0) * i) / n), P(s0 + ((s1 - s0) * (i + 1)) / n), { cls, w: 1.6 });
      const m = (s0 + s1) / 2, lr = rr + 1.05; g.text([lr * Math.cos((m * Math.PI) / 180), lr * Math.sin((m * Math.PI) / 180)], lab); };
    sector(0, a, 1.2, la); sector(a, a + b, 1.45, lb); sector(a + b, 360, 1.7, lc);
    return g.dot("O").svg("angles autour d'un point");
  },
  // Cercle de diamètre [AB] et point C du cercle (angle en degrés depuis A), angles et côtés optionnels.
  // 28.11 (audit des figures) : lACO / lBCO = angles en C de part et d'autre du rayon [OC] (sans équerre en C).
  diam(cAng, { lA = "", lB = "", lAC = "", lBC = "", lAB = "", center = false, lACO = "", lBCO = "" } = {}) {
    const t = (cAng * Math.PI) / 180, g = GEO().pt("A", -1, 0).pt("B", 1, 0).pt("C", Math.cos(t), Math.sin(t)).circle([0, 0], 1, "f-soft").poly(["A", "B", "C"]);
    if (!lACO && !lBCO) g.right("C", "A", "B");
    g.side("A", "C", lAC).side("B", "C", lBC).side("A", "B", lAB, { inside: true });
    if (lA) g.angle("A", "B", "C", lA, { r: 24 });
    if (lB) g.angle("B", "C", "A", lB, { r: 24 });
    if (center || lACO || lBCO) g.pt("O", 0, 0).dot("O");
    if (lACO || lBCO) g.seg("C", "O", { dash: true }).angle("C", "A", "O", lACO, { r: 14 }).angle("C", "O", "B", lBCO, { r: 20 });
    return g.svg("cercle de Thalès");
  },
  // Tangente issue d'un point P extérieur : rayon r, distance OP = d.
  // 28.11 (audit des figures) : lP / lO = angles en P et en O ; both = les deux tangentes (T et T'), sans le segment [OP].
  tangent(r, d, { lr = "", ld = "", lt = "", lP = "", lO = "", both = false } = {}) {
    const ang = Math.acos(r / d), T = [r * Math.cos(ang), r * Math.sin(ang)];
    const g = GEO().pt("O", 0, 0).pt("P", d, 0).pt("T", T[0], T[1]).circle([0, 0], r, "f-soft").poly(both ? ["O", "T", "P"] : ["O", "P", "T"]).right("T", "O", "P").dot("O");
    if (both) g.pt("T'", T[0], -T[1]).poly(["O", "T'", "P"]).right("T'", "O", "P").seg("O", "P", { dash: true });
    g.side("O", "T", lr).side("O", "P", both ? "" : ld).side("P", "T", lt);
    if (both && ld) g.text([d * 0.62, 0], ld, 0, -6);
    if (lP) g.angle("P", "O", "T", lP, { r: 16 });
    if (lO) g.angle("O", "P", "T", lO, { r: 16 });
    return g.svg("tangente au cercle");
  },
  // Configuration de Thalès (triangles emboîtés) : D sur [AB], E sur [AC], (DE) ∥ (BC). k = AD/AB (pour le dessin).
  thales(k, labs = {}) {
    // 28.11 : labs.kE = AE/AC quand il diffère de k (réciproque : (DE) pas forcément parallèle à (BC), dessinée telle quelle).
    // Rapport borné à 0,3–0,75 pour le dessin (avec AD = 3 et DB = 30, D, E et les longueurs se chevauchaient en A).
    const k0 = k; k = Math.max(0.3, Math.min(0.75, k)); const kE = labs.kE ? (labs.kE * k) / k0 : k, A = [0, 0], B = [6, -4], C = [7.5, 1.5], D = [B[0] * k, B[1] * k], E = [C[0] * kE, C[1] * kE];
    // 24.11 (robot : « D » chevauchait la longueur de [AD]) : D et E nommés vers l'intérieur du triangle, les longueurs restent à l'extérieur.
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], inw = (P) => { const dx = G[0] - P[0], dy = G[1] - P[1], l = Math.hypot(dx, dy) || 1; return [(dx / l) * 14, -(dy / l) * 14 + 4]; };
    const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D, false).pt("E", ...E, false).poly(["A", "B", "C"]).seg("D", "E", { cls: "f-accent", w: 2 }).text("D", "D", ...inw(D)).text("E", "E", ...inw(E));
    for (const [k2, a, b] of [["AD", "A", "D"], ["DB", "D", "B"], ["AE", "A", "E"], ["EC", "E", "C"], ["DE", "D", "E"], ["BC", "B", "C"]]) if (labs[k2]) g.side(a, b, labs[k2]);
    if (labs.AB) g.side([B[0] * 0.55, B[1] * 0.55], [B[0] * 0.95, B[1] * 0.95], "", { inside: false }).text([B[0] * 0.78 + 0.6, B[1] * 0.78 - 0.9], labs.AB);
    if (labs.AC) g.text([C[0] * 0.78 - 0.4, C[1] * 0.78 + 0.9], labs.AC);
    return g.svg("configuration de Thalès");
  },
  // Ombres : bâton de hauteur h et ombre s ; arbre d'ombre S.
  shadows(h, s, S, labs = {}) {
    const r = h / s, b1 = 2.2, b2 = 6; // schéma : mêmes proportions, tailles lisibles
    const g = GEO().poly([[0, 0], [b1, 0], [0, b1 * r]], "f-fill2").poly([[b1 + 1.5, 0], [b1 + 1.5 + b2, 0], [b1 + 1.5, b2 * r]]);
    g.side([0, 0], [b1, 0], labs.s || "").side([0, 0], [0, b1 * r], labs.h || "").side([b1 + 1.5, 0], [b1 + 1.5 + b2, 0], labs.S || "").side([b1 + 1.5, 0], [b1 + 1.5, b2 * r], labs.H || "");
    return g.svg("ombres");
  },
  // Pente : angle et déplacement horizontal.
  slope(angDeg, labs = {}) {
    const t = Math.min(angDeg, 35) * Math.PI / 180, L = 6, g = GEO().pt("A", 0, 0, false).pt("B", L, 0, false).pt("C", L, L * Math.tan(t), false).poly(["A", "B", "C"]).right("B", "A", "C");
    g.angle("A", "B", "C", labs.a || "", { r: 30 }).side("A", "B", labs.h || "").side("B", "C", labs.v || "");
    return g.svg("pente");
  },
  // Profils de solides composés (vue de face) : cylindre + cône, cube + pyramide, cylindre + demi-boule.
  profile(kind, w, h1, h2, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h1, false).pt("D", 0, h1, false);
    if (kind === "dome") {
      const n = 24, arc = []; for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; arc.push([w / 2 + (w / 2) * Math.cos(a), h1 + (w / 2) * Math.sin(a)]); }
      g.poly(["A", "B", ...arc]).seg("D", "C", { dash: true });
    } else g.pt("S", w / 2, h1 + h2, false).poly(["A", "B", "C", "S", "D"]).seg("D", "C", { dash: true }).seg("S", [w / 2, h1], { cls: "f-accent", dash: true });
    if (kind === "cone" || kind === "dome") g.seg([w / 2, 0], "B", { cls: "f-accent" }).text([w * 0.75, 0], labs.r || "", 0, 16);
    else g.side("A", "B", labs.a || "");
    g.side("B", "C", labs.h1 || "");
    // 28.11 (audit des figures : la cote coupait le flanc du toit) : à droite de la hauteur en pointillé, dans le bas du toit.
    /* 30.11 (audit des figures : toit étroit, « 6 m » coupé par le flanc) : dans le toit s'il y a la place (demi-largeur à 30 % de
       la hauteur ≥ largeur de l'étiquette), sinon en cote à droite du toit. */
    if (kind !== "dome" && labs.h2) g.add([w * 1.45, h1]).raw((T) => { const half = (T.X([w, 0]) - T.X([0, 0])) * 0.35, lw = String(labs.h2).length * 7.6 + 8;
      if (half >= lw) return T.txt(T.X([w / 2, h1 + h2 * 0.3]) + 6, T.Y([w / 2, h1 + h2 * 0.3]) + 4, labs.h2, "start");
      const x = T.X([w, 0]) + 12, y0 = T.Y([w, h1]), y1 = T.Y([w, h1 + h2]);
      return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h2, "start"); });
    return g.svg("solide composé");
  },
  // Cadran d'horloge : aiguille de midi et aiguille sur le nombre k.
  clock(k) {
    const g = GEO().circle([0, 0], 1, "f-soft").pt("O", 0, 0, false);
    for (let i = 1; i <= 12; i++) { const a = Math.PI / 2 - (i * Math.PI) / 6; g.text([0.82 * Math.cos(a), 0.82 * Math.sin(a)], String(i), 0, 4); }
    const a = Math.PI / 2 - (k * Math.PI) / 6;
    return g.seg("O", [0, 0.68], { w: 2.5 }).seg("O", [0.68 * Math.cos(a), 0.68 * Math.sin(a)], { cls: "f-accent", w: 2.5 }).dot("O").svg("horloge");
  },
  // Deux trajets depuis un port P, angle entre eux.
  boats(a, b, ang, labs = {}) {
    const t = (ang * Math.PI) / 180, g = GEO().pt("P", 0, 0).pt("A", a, 0).pt("B", b * Math.cos(t), b * Math.sin(t)).seg("P", "A", { w: 2 }).seg("P", "B", { w: 2 }).seg("A", "B", { cls: "f-accent", dash: true });
    g.side("P", "A", labs.a || "").side("P", "B", labs.b || "").side("A", "B", labs.d || "").angle("P", "A", "B", labs.g || "");
    return g.svg("trajets");
  },
  // Cercle trigonométrique : angle alpha et angle associé.
  assoc(alpha, beta, la = "α", lb = "") {
    const r = 1, d = (x) => [Math.cos((x * Math.PI) / 180), Math.sin((x * Math.PI) / 180)];
    const g = GEO().add([-1.2, -1.2], [1.2, 1.2]).circle([0, 0], r, "f-soft").seg([-1.2, 0], [1.2, 0]).seg([0, -1.2], [0, 1.2]).pt("O", 0, 0, false);
    g.seg("O", d(alpha), { w: 2 }).dot(d(alpha)).angle("O", [1, 0], d(alpha), la, { r: 18 });
    if (beta !== undefined) g.seg("O", d(beta), { cls: "f-accent", w: 2 }).dot(d(beta)).text(d(beta), lb, d(beta)[0] < 0 ? -16 : 16, d(beta)[1] < 0 ? 16 : -8);
    return g.svg("cercle trigonométrique");
  },
  /* 28.11 (audit des figures, /contenu figures) : figures pour des questions qui n'en avaient pas (jamais la réponse). */
  // Angle droit partagé en deux angles (complément) : a = angle du bas.
  complement(a, la, lb) {
    const r = (a * Math.PI) / 180, u = [4 * Math.cos(r), 4 * Math.sin(r)];
    return GEO().pt("O", 0, 0, false).add([-0.6, -0.6], [4.4, 4.4]).seg("O", [4.4, 0]).seg("O", [0, 4.4]).seg("O", u).right("O", [4, 0], [0, 4]).angle("O", [4, 0], u, la, { r: 34 }).angle("O", u, [0, 4], lb, { r: 46 }).svg("angle droit partagé");
  },
  // Angle au centre AOB d'un cercle de centre O et triangle AOB (isocèle) ; lo = angle en O, la = angle en A.
  centralTri(deg, lo, la) {
    const t = (deg * Math.PI) / 180, A = [Math.cos(-Math.PI / 2 - t / 2), Math.sin(-Math.PI / 2 - t / 2)], B = [Math.cos(-Math.PI / 2 + t / 2), Math.sin(-Math.PI / 2 + t / 2)];
    const g = GEO().circle([0, 0], 1, "f-soft").pt("O", 0, 0).pt("A", ...A).pt("B", ...B).poly(["A", "O", "B"]).dot("O");
    g.angle("O", "A", "B", lo, { r: 18 }).angle("A", "O", "B", la, { r: 22 });
    return g.svg("angle au centre et triangle AOB");
  },
  // Triangle ABC et hauteur [AH] issue de A ; angle B donné (degrés, aigu), lb = son étiquette, lh = angle BAH.
  footH(B, lb, lh) {
    const t = (B * Math.PI) / 180, A = [4.5 * Math.cos(t), 4.5 * Math.sin(t)], H = [A[0], 0];
    const g = GEO().pt("B", 0, 0).pt("C", 6.5, 0).pt("A", ...A).pt("H", ...H, false).poly(["A", "B", "C"]).seg("A", "H", { cls: "f-accent", dash: true }).right("H", "C", "A").text("H", "H", 0, 16);
    g.angle("B", "C", "A", lb, { r: 24 }).angle("A", "B", "H", lh, { r: 30 });
    return g.svg("triangle et hauteur issue de A");
  },
  // Trapèze isocèle : grande base B (en bas), petite base b, hauteur h (pour le dessin) ; étiquettes lB, lb, ll (côté oblique), lh.
  trapIso(B, b, h, { lB = "", lb = "", ll = "", lh = "" } = {}) {
    const k = (B - b) / 2, g = GEO().pt("A", 0, 0, false).pt("B", B, 0, false).pt("C", B - k, h, false).pt("D", k, h, false).pt("K", k, 0, false).poly(["A", "B", "C", "D"]);
    g.seg("D", "K", { cls: "f-accent", dash: true }).right("K", "B", "D").side("A", "B", lB).side("D", "C", lb).side("B", "C", ll).side("D", "K", lh, { inside: true });
    return g.svg("trapèze isocèle");
  },
  // Deux visées du sommet d'une tour (angles d'élévation) : be depuis le point le plus proche, al après avoir reculé de d.
  elev(al, be, labs = {}) {
    const ta = Math.tan((al * Math.PI) / 180), tb = Math.tan((be * Math.PI) / 180), x = ta / (tb - ta), H = x * tb; // d = 1 pour le dessin
    const g = GEO().pt("S", 0, H, false).pt("F", 0, 0, false).pt("P", x, 0, false).pt("Q", x + 1, 0, false).seg("F", "Q", { w: 2 }).seg("F", "S", { w: 3 }).seg("P", "S").seg("Q", "S");
    g.angle("P", "F", "S", labs.be || "", { r: 26 }).angle("Q", "F", "S", labs.al || "", { r: 40 }).side("P", "Q", labs.d || "").side("F", "S", labs.h || "");
    return g.svg("deux visées du sommet d'une tour");
  },
  // Jardin rectangulaire L × l traversé par deux allées perpendiculaires de largeur x (dessinées à une largeur indicative).
  allees(L, l, labs = {}) {
    const e = Math.min(L, l) * 0.16, cx = L * 0.42, cy = l * 0.55;
    const g = GEO().pt("A", 0, 0, false).pt("B", L, 0, false).pt("C", L, l, false).pt("D", 0, l, false).poly(["A", "B", "C", "D"]);
    g.poly([[cx - e / 2, 0], [cx + e / 2, 0], [cx + e / 2, l], [cx - e / 2, l]], "f-shape2").poly([[0, cy - e / 2], [L, cy - e / 2], [L, cy + e / 2], [0, cy + e / 2]], "f-shape2");
    g.side("A", "B", labs.L || "").side("D", "A", labs.l || "").raw((T) => T.txt(T.X([cx + e / 2, l]) + 5, T.Y([cx, l]) + 15, labs.x || "", "start"));
    return g.svg("jardin traversé par deux allées");
  },
  // Silo (vue de face) : cylindre de largeur w et de hauteur h1, fond en cône de hauteur h2 (pointe en bas).
  silo(w, h1, h2, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h1, false).pt("D", 0, h1, false).pt("S", w / 2, -h2, false).poly(["S", "B", "C", "D", "A"]);
    g.seg("A", "B", { dash: true }).seg("S", [w / 2, 0], { cls: "f-accent", dash: true }).seg([w / 2, h1], "C", { cls: "f-accent", w: 2 }).text([w * 0.75, h1], labs.r || "", 0, -8);
    g.side("B", "C", labs.h1 || "");
    /* 30.11 (audit des figures : « 1 m » coupé par le flanc du cône, fond peu profond) : hauteur du fond en cote à droite. */
    if (labs.h2) g.add([w + 0.35 * w, 0]).raw((T) => { const x = T.X([w, 0]) + 12, y0 = T.Y([w, 0]), y1 = T.Y([w, -h2]); return '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + y1 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y0 + '" x2="' + (x + 4) + '" y2="' + y0 + '" class="f-line"/><line x1="' + (x - 4) + '" y1="' + y1 + '" x2="' + (x + 4) + '" y2="' + y1 + '" class="f-line"/>' + T.txt(x + 7, (y0 + y1) / 2 + 5, labs.h2, "start"); });
    return g.svg("silo : cylindre et fond conique");
  },
};
