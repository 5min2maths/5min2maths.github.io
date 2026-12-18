// Figures de géométrie (13.11) : petit constructeur en coordonnées mathématiques (y vers le haut), mise à
// l'échelle automatique. Étiquettes de côtés placées vers l'extérieur de la figure ; « ? » en couleur d'accent.
// Une figure illustre ou aide à démarrer : elle ne donne jamais la réponse (contrôle dans tests/test.html).
function GEO() {
  const pts = [], back = [], ops = [], SG = [], LB = [], ARC = [], PL = []; // PL (15.12) : sommets de chaque polygone // SG, LB, ARC (30.11) : segments tracés, pour placer les étiquettes d'angle hors des traits
  const P = (p) => (Array.isArray(p) ? p : g.p[p]);
  const g = {
    p: {},
    pt(name, x, y, show = true) { g.p[name] = [x, y]; pts.push([x, y]); if (show) ops.push((T) => T.name(name, [x, y])); return g; },
    add(...ps) { ps.forEach((p) => pts.push(P(p))); return g; },
    poly(names, cls = "f-shape") { const ps = names.map(P); PL.push(ps); ps.forEach((p, i) => SG.push([p, ps[(i + 1) % ps.length]])); ps.forEach((p) => pts.push(p)); back.push((T) => '<polygon points="' + ps.map((p) => T.X(p) + "," + T.Y(p)).join(" ") + '" class="' + cls + '"/>'); return g; },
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
        /* 14.12 (robot, angles-2-jxn : « (3x − 3)° » coupé par la sécante dans un angle de 21°) : étiquette longue alignée sur la
           bissectrice, éloignée du sommet jusqu'à ce que sa boîte tienne dans l'angle (sinon on garde la position de départ). */
        if (label && an !== "middle") {
          const wl = String(label).length * 6.5, cr = (p, q) => p[0] * q[1] - p[1] * q[0], sg = Math.sign(cr(m, n)) || 1;
          const inside = (px, py) => { const p = [px - x, py - y]; return cr(m, p) * sg > 0 && cr(p, n) * sg > 0; };
          const fits = (X0, Y0) => { const X1 = an === "start" ? X0 + wl : X0 - wl; return [[X0, Y0], [X1, Y0], [X0, Y0 - 11], [X1, Y0 - 11]].every(([px, py]) => inside(px, py)); };
          if (!fits(lx, ly)) for (let d = o2 + 4; d <= r + 90; d += 4) { const cx = x + bx * d, cy = y + (bis[1] / bl) * d + 4; if (fits(cx, cy)) { lx = cx; ly = cy; break; } }
        }
        /* 30.11 (audit des figures, tests/figcheck.js : « ? » d'un angle aigu de 20° posé sur le côté opposé) : si l'étiquette
           touche un segment de la figure, autres distances sur la bissectrice, puis légèrement de part et d'autre. */
        if (label && an === "middle") {
          const wl = String(label).length * 7 + 2, hit = (cx, cy) => { const b = [cx - wl / 2, cy - 11, cx + wl / 2, cy + 2] /* 18.12 (robot, cercthales-2-iu9 : « 46° » posé sur [OP], ligne de base 0,2 px au-dessus) : bas des lettres compris */; return ARC.some(([ax, ay, ar]) => { const nr = Math.hypot(Math.max(b[0] - ax, 0, ax - b[2]), Math.max(b[1] - ay, 0, ay - b[3])), fr = Math.max(Math.hypot(b[0] - ax, b[1] - ay), Math.hypot(b[2] - ax, b[1] - ay), Math.hypot(b[0] - ax, b[3] - ay), Math.hypot(b[2] - ax, b[3] - ay)); return nr <= ar + 1 && fr >= ar - 1; }) || LB.some((q) => b[0] < q[2] && q[0] < b[2] && b[1] < q[3] && q[1] < b[3]) || SG.some(([A0, B0]) => { const a0 = [T.X(A0), T.Y(A0)], b0 = [T.X(B0), T.Y(B0)]; for (let i = 0; i <= 30; i++) { const px = a0[0] + ((b0[0] - a0[0]) * i) / 30, py = a0[1] + ((b0[1] - a0[1]) * i) / 30; if (px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3]) return true; } return false; }); };
          if (hit(lx, ly)) { const ba = Math.atan2(bis[1], bis[0]); let done = false;
            for (const d of [r + 12, r + 20, r + 28, r + 36, off + 10]) for (const da of [0, 0.25, -0.25, 0.5, -0.5].filter((x) => Math.abs(x) <= 0.4 * ang) /* 30.11 (robot, angles-1-fov : « 32° » passé sous d₁) : jamais hors de l'angle */) { if (done) break; const cx = x + d * Math.cos(ba + da), cy = y + d * Math.sin(ba + da) + 4; if (!hit(cx, cy)) { lx = cx; ly = cy; done = true; } } }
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
    under(fn) { back.push(fn); return g; }, // 30.11 : comme raw, mais sous les surfaces (dessiné avec les polygones et cercles)
    svg(label = "figure", W = 300, Hmax = 190, cls = "") {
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
        /* 15.12 (robot, simil-2 : « B » d'un triangle très obtus posé sur sa base) : avec plusieurs polygones (deux triangles
           semblables), le nom part du centre de SON polygone, pas du centre de toute la figure (qui tombe entre les deux). */
        name: (nm, p) => { const own = PL.length > 1 && PL.find((Q) => Q.some((q) => q[0] === p[0] && q[1] === p[1])), ox0 = own ? own.reduce((t, q) => t + q[0], 0) / own.length : cx, oy0 = own ? own.reduce((t, q) => t + q[1], 0) / own.length : cy;
          const dx = p[0] - ox0, dy = p[1] - oy0, l = Math.hypot(dx, dy) || 1; return T.txt(T.X(p) + (dx / l) * 13, T.Y(p) - (dy / l) * 13 + 4, nm); },
        lab(mid, str, A, B, inside) {
          if (!str) return "";
          let nx = -(B[1] - A[1]), ny = B[0] - A[0];
          const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
          if ((mid[0] - cx) * nx + (mid[1] - cy) * ny < 0 !== !!inside) { nx = -nx; ny = -ny; }
          // côté presque vertical : texte aligné à gauche ou à droite du côté, pour ne pas le chevaucher
          if (Math.abs(nx) > 0.75) return T.txt(T.X(mid) + nx * 8, T.Y(mid) - ny * 8 + 4, str, nx > 0 ? "start" : "end");
          // 30.11 (lot figures 2 : « a = 6 cm » à cheval sur la cathète penchée) : étiquette longue écartée selon sa largeur.
          const dd = Math.max(14, Math.abs(nx) * String(str).length * 3.6 + Math.abs(ny) * 6 + 5);
          return T.txt(T.X(mid) + nx * dd, T.Y(mid) - ny * dd + 4, str);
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
      return '<svg class="fig' + (cls ? " " + cls : "") + '" viewBox="' + vb + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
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
    /* 30.11 (lot figures 2 : cathètes 60 et 12, 9 et 1 → aiguille, « C » sur la cote du petit côté) : schéma aux
       proportions bornées (petite cathète ≥ 0,4 × la grande), « (pas à l'échelle) » si ramené. Pas de ramenage si un angle
       est donné (la figure doit le montrer tel quel). */
    const fix = !angA && Math.min(a, b) < Math.max(a, b) * 0.4;
    if (fix) { if (a < b) a = b * 0.4; else b = a * 0.4; }
    const g = GEO().pt(C, 0, 0, show).pt(B, 0, a, show).pt(A, b, 0, show).poly([A, B, C]).right(C, A, B);
    g.side(B, C, la).side(A, C, lb).side(A, B, lc);
    if (angA) g.angle(A, B, C, angA, { r: 24 });
    if (fix) g.raw((T) => '<text x="' + (T.X([b, a]) - 6).toFixed(1) + '" y="' + (T.Y([b, a]) + 8).toFixed(1) + '" class="f-txt" text-anchor="start" font-size="10">(pas à l\'échelle)</text>');
    return g.svg("triangle rectangle");
  },
  // Hauteur issue de l'angle droit : p = projection de [BC] (côté de B), q = projection de [AC] (côté de A).
  altitude(p, q, { lp = "p", lq = "q", lh = "h", la = "", lb = "", lc = "" } = {}) {
    /* 30.11 (lot figures 2, audit tests/figcheck.js : « H » posé sur l'équerre du pied, « c = ? » loin de l'hypoténuse,
       [BH] de 8 px pour p = 1, q = 24) : schéma aux proportions bornées (pied entre 22 % et 78 % de l'hypoténuse) ;
       « H » au-dessus de l'hypoténuse du côté le plus long, l'équerre du pied de l'autre côté ; h du même côté que « H »,
       plus haut ; c sur une ligne de cote sous [BH] et [HA]. */
    const r = Math.min(0.78, Math.max(0.22, p / (p + q))), P0 = r * (p + q), Q0 = (p + q) - P0, h = Math.sqrt(P0 * Q0), sd = Q0 >= P0 ? 1 : -1;
    const g = GEO().pt("B", 0, 0).pt("A", p + q, 0).pt("C", P0, h).pt("H", P0, 0, false).poly(["A", "B", "C"]).text("H", "H", sd * 9, -6);
    g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", sd > 0 ? "B" : "A", "C").right("C", "A", "B");
    g.side("B", "H", lp).side("H", "A", lq).side("B", "C", la).side("A", "C", lb);
    if (lh) g.raw((T) => { const hp = h * T.s, yp = Math.min(0.7 * hp, Math.max(30, 0.36 * hp)); return T.txt(T.X([P0, 0]) + sd * 7, T.Y([0, 0]) - yp + 4, lh, sd > 0 ? "start" : "end"); });
    if (lc) g.raw((T) => { const y = T.Y([0, 0]) + 27, x0 = T.X([0, 0]), x1 = T.X([p + q, 0]);
      return '<path d="M' + x0 + "," + (y - 4) + " v8 M" + x0 + "," + y + " H" + x1 + " M" + x1 + "," + (y - 4) + ' v8" class="f-line" stroke-width="1" fill="none"/>' + T.txt((x0 + x1) / 2, y + 15, lc); });
    return g.svg("hauteur sur l'hypoténuse");
  },
  // Triangle isocèle de base b et de côtés s, hauteur en pointillé.
  // 28.11 : names = [base gauche, base droite, sommet] (noms de l'énoncé), false = sans noms.
  /* 13.12 (/contenu figures N1) : noH = sans la hauteur ; ll = cote du côté gauche [nA nC]. */
  isoH(b, s, { lb = "", ls = "", lh = "", ll = "", noH = false, names = ["A", "B", "C"] } = {}) {
    const h = Math.sqrt(Math.max(s * s - (b * b) / 4, 0.01)), [nA, nB, nC] = names || ["A", "B", "C"], sh = names !== false;
    const g = GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", b / 2, h, false).pt("H", b / 2, 0, false).poly(["A", "B", "C"]);
    if (sh) g.text("A", nA, -11, 4).text("B", nB, 11, 4).text("C", nC, 0, -8);
    if (!noH) g.seg("C", "H", { cls: "f-accent", dash: true }).right("H", "B", "C");
    g.side("A", "B", lb).side("B", "C", ls).side("A", "C", ll);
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
  /* 12.12 (triaire N1 « parallélogramme », 2e Collège, sans figure) : lw / ls = cotes des côtés [AB] (en bas) et [AD] (penché). */
  /* 13.12 (/contenu figures N1) : names = noms A, B, C, D affichés ; lbc = cote de [BC] (penché, à droite) ; lc = angle en C. */
  paraAngles(deg, { la = "", lb = "", lc = "", b = 5, s = 3.2, lw = "", ls = "", lbc = "", names = false } = {}) {
    const r = (deg * Math.PI) / 180, dx = s * Math.cos(r), dy = s * Math.sin(r);
    const g = GEO().pt("A", 0, 0, names).pt("B", b, 0, names).pt("C", b + dx, dy, names).pt("D", dx, dy, names).poly(["A", "B", "C", "D"]);
    if (lw) g.side("A", "B", lw);
    if (ls) g.side("A", "D", ls);
    if (lbc) g.side("B", "C", lbc);
    if (la) g.angle("A", "B", "D", la, { r: 22 });
    if (lb) g.angle("B", "C", "A", lb, { r: 22 });
    if (lc) g.angle("C", "D", "B", lc, { r: 22 });
    return g.svg("parallélogramme");
  },
  losange(D0, d0, { lD = "", ld = "" } = {}) {
    /* 30.11 (lot figures 2 : diagonales 16 et 3, losange plat où « 16 cm » et « 3 cm » touchaient les côtés) : schéma aux
       proportions bornées (petite diagonale ≥ 0,4 × la grande), « (pas à l'échelle) » si on a dû le ramener. */
    const big = Math.max(D0, d0), sm = Math.min(D0, d0), fix = sm < 0.4 * big, sm1 = fix ? 0.4 * big : sm, D = D0 >= d0 ? big : sm1, d = D0 >= d0 ? sm1 : big;
    const g = GEO().pt("A", 0, 0, false).pt("B", D / 2, -d / 2, false).pt("C", D, 0, false).pt("E", D / 2, d / 2, false).poly(["A", "B", "C", "E"]);
    g.seg("A", "C", { dash: true }).seg("B", "E", { dash: true }).right([D / 2, 0], "C", "E");
    /* 16.12 (commentaire aire2-2-efi : « pas clair si 6 et 3 mesurent les diagonales ou les demi-diagonales ; préférer des
       flèches extérieures qui enferment le rectangle ») : cotes EXTÉRIEURES à double flèche, sur toute la longueur de chaque
       diagonale : lD sous le losange (de A à C), ld à droite (de B à E), avec lignes de rappel fines. */
    const m = 0.16 * Math.max(D, d), yH = -(d / 2 + m), xV = D + m; /* y vers le haut (GEO) : cote horizontale sous le losange */
    if (lD) g.add([0, yH - m * 0.9]);
    if (ld) g.add([xV + m * 2.2, 0]);
    const cote = (T, x1, y1, x2, y2) => { const X1 = T.X([x1, y1]), Y1 = T.Y([x1, y1]), X2 = T.X([x2, y2]), Y2 = T.Y([x2, y2]), L = Math.hypot(X2 - X1, Y2 - Y1) || 1, ux = (X2 - X1) / L, uy = (Y2 - Y1) / L, a = 7, b = 3.5;
      const head = (X, Y, sx) => '<path d="M' + X.toFixed(1) + "," + Y.toFixed(1) + " L" + (X + sx * (a * ux) - b * uy).toFixed(1) + "," + (Y + sx * (a * uy) + b * ux).toFixed(1) + " L" + (X + sx * (a * ux) + b * uy).toFixed(1) + "," + (Y + sx * (a * uy) - b * ux).toFixed(1) + ' Z" class="f-line" fill="currentColor"/>';
      return '<line x1="' + X1.toFixed(1) + '" y1="' + Y1.toFixed(1) + '" x2="' + X2.toFixed(1) + '" y2="' + Y2.toFixed(1) + '" class="f-line"/>' + head(X1, Y1, 1) + head(X2, Y2, -1); };
    const rappel = (T, a, b) => '<line x1="' + T.X(a).toFixed(1) + '" y1="' + T.Y(a).toFixed(1) + '" x2="' + T.X(b).toFixed(1) + '" y2="' + T.Y(b).toFixed(1) + '" class="f-line" stroke-width="0.6" stroke-dasharray="2 3"/>';
    if (lD) g.raw((T) => rappel(T, [0, -m * 0.08], [0, yH - m * 0.25]) + rappel(T, [D, -m * 0.08], [D, yH - m * 0.25]) + cote(T, 0, yH, D, yH) + T.txt(T.X([D / 2, yH]), T.Y([D / 2, yH]) + 17, lD));
    if (ld) g.raw((T) => rappel(T, [D / 2 + m * 0.08, -d / 2], [xV + m * 0.25, -d / 2]) + rappel(T, [D / 2 + m * 0.08, d / 2], [xV + m * 0.25, d / 2]) + cote(T, xV, -d / 2, xV, d / 2) + T.txt(T.X([xV, 0]) + 8, T.Y([xV, 0]) + 4, ld, "start"));
    if (fix) g.raw((T) => '<text x="' + T.X([0, d / 2]).toFixed(1) + '" y="' + (T.Y([0, d / 2]) - 2).toFixed(1) + '" class="f-txt" text-anchor="start" font-size="10">(pas à l\'échelle)</text>' /* 16.12 : en haut à gauche, hors des cotes extérieures */);
    return g.svg("losange");
  },
  rect(w, h, { lw = "", lh = "", diag = "" } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"]).side("A", "B", lw).side("B", "C", lh);
    // 24.11 (galerie : l'étiquette était sur l'intersection des diagonales) : le long de [AC], au quart, côté [AD].
    /* 12.12 (robot, pythfig 2 × 6 : « d » sur le bord gauche) : rectangle plus haut que large → étiquette côté [AB]/[BC]
       (à droite de la diagonale, au cinquième), là où il y a de la place, loin de [BD]. */
    if (diag) g.seg("A", "C", { dash: true }).seg("B", "D", { dash: true }).raw((T) => { const l = Math.hypot(w, h);
      if (h > w) return T.txt(T.X([w * 0.2, h * 0.2]) + (h / l) * 7, T.Y([w * 0.2, h * 0.2]) + (w / l) * 7 + 4, diag, "start");
      return T.txt(T.X([w * 0.3, h * 0.3]) - (h / l) * 10, T.Y([w * 0.3, h * 0.3]) - (w / l) * 10, diag, "end"); });
    return g.svg("rectangle");
  },
  // Rectangle a × b privé d'un coin c × e.
  notch(a, b, c, e, { la = "", lb = "", lc = "", le = "" } = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b - e, false).pt("D", a - c, b - e, false).pt("E", a - c, b, false).pt("F", 0, b, false).poly(["A", "B", "C", "D", "E", "F"]);
    // 24.11 (galerie : « 2 cm » sous la marche chevauchait le bord droit) : cote de la marche [DC] au-dessus, dans
    // l'entaille, à droite de [ED] ; cote de [ED] à gauche, dans la figure — les deux ne se touchent jamais.
    // 30.11 (lot figures 2 : « 2 cm » de [ED] passé dans l'entaille, sur « 5 cm ») : cote de [ED] explicitement à gauche de [ED].
    g.side("A", "B", la).side("F", "A", lb);
    /* 29.11 soir (auteur, perim niveau 3 : « confusion possible : à quoi correspond le 2 cm ? », les deux cotes se
       touchaient au fond de l'entaille) : le coin enlevé est montré en pointillé (côtés du rectangle de départ) et chaque
       cote est posée sur SON côté pointillé, dehors : largeur c au-dessus, profondeur e à droite. */
    g.seg([a - c, b], [a, b], { dash: true }).seg([a, b], [a, b - e], { dash: true });
    if (lc || le) g.add([a + Math.max(1.2, a * 0.14), b]);
    if (lc) g.raw((T) => T.txt((T.X([a - c, 0]) + T.X([a, 0])) / 2, T.Y([0, b]) - 7, lc));
    if (le) g.raw((T) => T.txt(T.X([a, 0]) + 7, (T.Y([0, b]) + T.Y([0, b - e])) / 2 + 5, le, "start"));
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
  /* 12.12 (commentaire aire3-1-lwk, 10e : « une figure serait bienvenue » ; lettre T et pelouse sans figure) : lettre T,
     barre a × b posée sur un pied b × c centré ; pelouse a × b avec un bassin carré c × c au milieu. Seulement les cotes
     de l'énoncé, jamais l'aire. */
  tee(a, b, c, labs = {}) {
    const l = (a - b) / 2, r = (a + b) / 2;
    const g = GEO().pt("A", l, 0, false).pt("B", r, 0, false).pt("C", r, c, false).pt("D", a, c, false).pt("E", a, c + b, false).pt("F", 0, c + b, false).pt("G", 0, c, false).pt("H", l, c, false).poly(["A", "B", "C", "D", "E", "F", "G", "H"]);
    g.seg("H", "C", { dash: true }).side("F", "E", labs.a || "").side("G", "F", labs.b || "").side("A", "B", labs.b || "").side("B", "C", labs.c || "");
    return g.svg("lettre T");
  },
  pond(a, b, c, labs = {}) {
    const x = (a - c) / 2, y = (b - c) / 2;
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("D", 0, b, false).poly(["A", "B", "C", "D"]).poly([[x, y], [x + c, y], [x + c, y + c], [x, y + c]], "f-shape2");
    g.side("A", "B", labs.a || "").side("B", "C", labs.b || "").side([x, y + c], [x + c, y + c], labs.c || "");
    return g.svg("pelouse et bassin");
  },
  frame(a, b, w, labs = {}) {
    const g = GEO().pt("A", 0, 0, false).pt("B", a, 0, false).pt("C", a, b, false).pt("D", 0, b, false).poly(["A", "B", "C", "D"]).poly([[w, w], [a - w, w], [a - w, b - w], [w, b - w]], "f-soft");
    // 30.11 (lot figures 2 : « 1 cm » à cheval sur le bord intérieur) : cote de la largeur en travers de la bande gauche,
    // étiquette juste à droite du bord intérieur.
    g.side("A", "B", labs.a || "").side("B", "C", labs.b || "");
    if (labs.w) g.seg([0, b / 2], [w, b / 2], { w: 1.2 }).raw((T) => T.txt(T.X([w, 0]) + 5, T.Y([0, b / 2]) + 5, labs.w, "start"));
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
  /* 04.12 (commentaire de l'enseignant sur cercthales-1-o64 : « il ne faut pas marquer l'angle droit dans ce genre de cas ! C'est
     une propriété à connaître ») : plus d'équerre en C dans les questions ; seulement dans la leçon (right: true). */
  diam(cAng, { lA = "", lB = "", lAC = "", lBC = "", lAB = "", center = false, lACO = "", lBCO = "", right = false, lOC = "" } = {}) {
    const t = (cAng * Math.PI) / 180, g = GEO().pt("A", -1, 0).pt("B", 1, 0).pt("C", Math.cos(t), Math.sin(t)).circle([0, 0], 1, "f-soft").poly(["A", "B", "C"]);
    if (right && !lACO && !lBCO) g.right("C", "A", "B");
    g.side("A", "C", lAC).side("B", "C", lBC);
    if (lOC) g.side([0, 0], [1, 0], lAB); /* 12.12 : [OC] part du milieu de [AB] : la cote de [AB] va sous [OB], loin de [OC] */
    else g.side("A", "B", lAB, { inside: true });
    if (lA) g.angle("A", "B", "C", lA, { r: 24 });
    if (lB) g.angle("B", "C", "A", lB, { r: 24 });
    if (center || lACO || lBCO) g.pt("O", 0, 0).dot("O");
    /* 12.12 (lecteur critique 11e ch. 7, n° 10) : segment [OC] demandé (« ? »), triangle donné rectangle en C (right : donnée de l'énoncé) */
    if (lOC && !lACO && !lBCO) g.seg("O", "C", { dash: true }).side("O", "C", lOC);
    if (lACO || lBCO) g.seg("C", "O", { dash: true }).angle("C", "A", "O", lACO, { r: 14 }).angle("C", "O", "B", lBCO, { r: 20 });
    // 30.11 (lot figures 2 : « 9 cm », « ? » posés sur le contour du cercle) : étiquettes détourées (halo), lisibles sur le contour.
    return g.svg("cercle de Thalès", 300, 190, "f-halo");
  },
  // Tangente issue d'un point P extérieur : rayon r, distance OP = d.
  // 28.11 (audit des figures) : lP / lO = angles en P et en O ; both = les deux tangentes (T et T'), sans le segment [OP].
  /* 04.12 : même règle que diam (angle droit entre tangente et rayon = propriété à utiliser) : équerre seulement dans la leçon (right: true). */
  tangent(r, d, { lr = "", ld = "", lt = "", lP = "", lO = "", both = false, right = false } = {}) {
    const ang = Math.acos(r / d), T = [r * Math.cos(ang), r * Math.sin(ang)];
    /* 30.11 (lot figures 2 : P à 1,08 r, triangle OTP minuscule dans un grand disque, « ? » de l'angle en O posé près de P) :
       si P est proche du cercle, seul un arc du cercle autour de T (et T') est tracé : le triangle occupe la figure. */
    const g = GEO(), arcOnly = d < 1.6 * r;
    if (!arcOnly) g.circle([0, 0], r, "f-soft");
    else { const a0 = both ? -ang - 0.6 : -0.45, a1 = ang + 0.6, n = 24, A = []; for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n; A.push([r * Math.cos(t), r * Math.sin(t)]); }
      g.add(...A).under((Tr) => '<path d="M' + A.map((p) => Tr.X(p) + "," + Tr.Y(p)).join(" L") + '" class="f-soft" style="fill:none"/>'); }
    g.pt("O", 0, 0).pt("P", d, 0).pt("T", T[0], T[1]).poly(both ? ["O", "T", "P"] : ["O", "P", "T"]).dot("O");
    if (right) g.right("T", "O", "P");
    if (both) { g.pt("T'", T[0], -T[1]).poly(["O", "T'", "P"]).seg("O", "P", { dash: true }); if (right) g.right("T'", "O", "P"); }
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
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    /* 30.11 (lot figures 2 : « D » et « E » posés sur le segment rouge [DE]) : noms de D et E du côté de [BC] (hors de [DE]),
       un peu décalés vers B et C ; longueur DE du côté de A. */
    const g = GEO().pt("A", ...A).pt("B", ...B).pt("C", ...C).pt("D", ...D, false).pt("E", ...E, false).poly(["A", "B", "C"]).seg("D", "E", { cls: "f-accent", w: 2 });
    g.raw((T) => { const d = [T.X(E) - T.X(D), T.Y(E) - T.Y(D)], l = Math.hypot(...d) || 1; let n = [-d[1] / l, d[0] / l]; const m = [(T.X(D) + T.X(E)) / 2, (T.Y(D) + T.Y(E)) / 2];
      if ((T.X(A) - m[0]) * n[0] + (T.Y(A) - m[1]) * n[1] > 0) n = [-n[0], -n[1]]; // n : vers [BC]
      const Gs = [T.X(G), T.Y(G)], nm = (P, Q, s) => { const u = [T.X(Q) - T.X(P), T.Y(Q) - T.Y(P)], ul = Math.hypot(...u) || 1; let v = [-u[1] / ul, u[0] / ul]; if ((Gs[0] - T.X(P)) * v[0] + (Gs[1] - T.Y(P)) * v[1] < 0) v = [-v[0], -v[1]];
        return T.txt(T.X(P) + (n[0] + v[0]) * 10, T.Y(P) + (n[1] + v[1]) * 10 + 4, s); };
      let out = nm(D, B, labs.nD || "D") + nm(E, C, labs.nE || "E"); // 13.12 : nD, nE = autres noms (M, N)
      if (labs.DE) out += T.txt(m[0] - n[0] * 9, m[1] - n[1] * 9 + 4, labs.DE, -n[0] > 0.3 ? "start" : -n[0] < -0.3 ? "end" : "middle");
      return out; });
    for (const [k2, a, b] of [["AD", "A", "D"], ["DB", "D", "B"], ["AE", "A", "E"], ["EC", "E", "C"], ["BC", "B", "C"]]) if (labs[k2]) g.side(a, b, labs[k2]);
    if (labs.AB) g.side([B[0] * 0.55, B[1] * 0.55], [B[0] * 0.95, B[1] * 0.95], "", { inside: false }).text([B[0] * 0.78 + 0.6, B[1] * 0.78 - 0.9], labs.AB);
    if (labs.AC) g.text([C[0] * 0.78 - 0.4, C[1] * 0.78 + 0.9], labs.AC);
    /* 01.12 (défi thalesrec 4, étagère) : « AB = … » sous [DB], du côté extérieur (labs.AB, près de B, touchait [BC]). */
    if (labs.ABout) g.text([B[0] * 0.68 - 0.55, B[1] * 0.68 - 0.85], labs.ABout);
    // 13.12 (figures N1 thales4e : « AB = 22,5 cm » de ABout touchait [BC]) : ABleft, même place, texte aligné à droite (vers A).
    if (labs.ABleft) g.raw((T) => { const p = [B[0] * 0.66 - 0.45, B[1] * 0.66 - 0.7]; return T.txt(T.X(p) + 18, T.Y(p) + 4, labs.ABleft, "end"); });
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
    // 30.11 (lot figures 2 : « 12° » posé sur l'arc de l'autre angle) : le plus grand angle d'abord, pour que l'étiquette du
    // petit évite son arc (GEO.angle place chaque étiquette hors des arcs déjà tracés).
    const g = GEO().pt("O", 0, 0, false).add([-0.6, -0.6], [4.4, 4.4]).seg("O", [4.4, 0]).seg("O", [0, 4.4]).seg("O", u).right("O", [4, 0], [0, 4]);
    if (a < 45) g.angle("O", u, [0, 4], lb, { r: 46 }).angle("O", [4, 0], u, la, { r: 34 }); else g.angle("O", [4, 0], u, la, { r: 34 }).angle("O", u, [0, 4], lb, { r: 46 });
    return g.svg("angle droit partagé");
  },
  // Angle au centre AOB d'un cercle de centre O et triangle AOB (isocèle) ; lo = angle en O, la = angle en A.
  centralTri(deg, lo, la) {
    const t = (deg * Math.PI) / 180, A = [Math.cos(-Math.PI / 2 - t / 2), Math.sin(-Math.PI / 2 - t / 2)], B = [Math.cos(-Math.PI / 2 + t / 2), Math.sin(-Math.PI / 2 + t / 2)];
    /* 18.12 (robot, angles-2-bkk : « 46° » de l'angle au centre posé dans l'ouverture de l'angle en A ; angles-2-v03 : « ? » coupé
       par l'arc en O) : le cercle entier réduisait le triangle à un tiers de la figure ; seul l'arc autour de A et B est tracé
       (comme la tangente), le triangle occupe la figure et les étiquettes ont la place. */
    const a0 = -Math.PI / 2 - t / 2 - 0.5, a1 = -Math.PI / 2 + t / 2 + 0.5, C = []; for (let i = 0; i <= 24; i++) { const u = a0 + ((a1 - a0) * i) / 24; C.push([Math.cos(u), Math.sin(u)]); }
    const g = GEO().add(...C).under((Tr) => '<path d="M' + C.map((p) => Tr.X(p) + "," + Tr.Y(p)).join(" L") + '" class="f-soft" style="fill:none"/>').pt("O", 0, 0).pt("A", ...A).pt("B", ...B).poly(["A", "O", "B"]).dot("O");
    g.angle("O", "A", "B", lo, { r: deg > 100 ? 10 : 18 /* triangle plat : étiquette au-dessus de [AB] */ }).angle("A", "O", "B", la, { r: 22 });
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
  /* ---------- 13.12 (/contenu figures N1 : configurations nommées sans figure ; jamais la réponse) ---------- */
  // Triangle ABC, angles a en A et b en B ; [BC] prolongé au-delà de C jusqu'en D ; marks : [la, lb, lext] (angle ACD).
  extAngle(a, b, la, lb, lext) {
    const r = (x) => (x * Math.PI) / 180, c = 180 - a - b, BA = (3 * Math.sin(r(c))) / Math.sin(r(a)), A = [BA * Math.cos(r(b)), BA * Math.sin(r(b))];
    const g = GEO().pt("B", 0, 0).pt("C", 3, 0).pt("A", ...A).pt("D", 4.6, 0).poly(["A", "B", "C"]).seg("C", "D");
    if (la) g.angle("A", "B", "C", la, { r: 22 });
    if (lb) g.angle("B", "C", "A", lb, { r: 22 });
    if (lext) g.angle("C", "D", "A", lext, { r: 22 });
    return g.svg("triangle et angle extérieur en C");
  },
  // Angle de sommet O (côtés [Ox) et [Oy)) et sa bissectrice [Oz) en pointillé ; l1 = angle xOz, l2 = angle zOy, lt = angle entier.
  /* split (facultatif) : [Oz) ne partage pas en deux (angle xOz = split degrés) — pour comparer avec une bissectrice. */
  bisect(total, { lt = "", l1 = "", l2 = "", names = false, split = null } = {}) {
    const r = (x) => (x * Math.PI) / 180, m = split == null ? total / 2 : split, U = (d, k = 4) => [k * Math.cos(r(d)), k * Math.sin(r(d))];
    const g = GEO().pt("O", 0, 0, names).add([-0.6, -0.4]).pt("X", ...U(0), false).pt("Y", ...U(total), false).pt("Z", ...U(m), false);
    g.seg("O", "X").seg("O", "Y").seg("O", "Z", { cls: "f-accent", dash: true });
    if (names) g.text("X", "x", 10, 4).text("Y", "y", U(total)[0] < 0 ? -10 : 8, -6).text("Z", "z", U(m)[0] < 0 ? -10 : 8, -6);
    // Étiquettes posées à la main (13.12, captures à 360 px) : chaque moitié juste au-delà de son arc, sur sa bissectrice, avec un
    // rayon assez grand pour que l'étiquette tienne entre les deux demi-droites (petits angles) ; l'angle entier sur un arc
    // extérieur, son étiquette décalée vers le côté le plus large.
    const hm = Math.min(m, total - m), r1 = Math.round(Math.max(28, Math.min(120, 19 / Math.sin(r(hm) / 2) - 14))), r2 = r1 + 40;
    const at = (T, deg, rr, s) => T.txt(T.X([0, 0]) + rr * Math.cos(r(deg)), T.Y([0, 0]) - rr * Math.sin(r(deg)) + 5, s);
    if (l1) g.angle("O", "X", "Z", "", { r: r1 }).raw((T) => at(T, m / 2, r1 + 14, l1));
    if (l2) g.angle("O", "Z", "Y", "", { r: r1 }).raw((T) => at(T, (m + total) / 2, r1 + 14, l2));
    if (lt) g.angle("O", "X", "Y", "", { r: r2 }).raw((T) => at(T, m > total / 2 ? total * 0.25 : total * 0.75, r2 + 13, lt));
    return g.svg(split == null ? "angle et sa bissectrice" : "angle partagé par une demi-droite");
  },
  // Segment [AB] (longueur ab), sa médiatrice (pointillé, équerre en I) et, si ma > 0, un point M de la médiatrice relié à A et B.
  // Labels : lAB (cote sous [AB]), lMA, lMB, lIA, lIB (au-dessus des demi-segments), I = nommer le milieu.
  medi(ab, ma, { lAB = "", lMA = "", lMB = "", lIA = "", lIB = "", I = false } = {}) {
    const h = ma > ab / 2 ? Math.sqrt(ma * ma - (ab * ab) / 4) : 0, L = Math.max(ab, h), top = h ? h + 0.18 * L : 0.6 * ab;
    const g = GEO().pt("A", -ab / 2, 0).pt("B", ab / 2, 0).pt("I", 0, 0, false).add([0, top], [0, -0.05 * L]).seg("A", "B");
    g.seg([0, -0.05 * L], [0, top], { cls: "f-accent", dash: true }).right("I", "B", [0, top]);
    if (I) g.text("I", "I", -9, 15);
    if (h) { g.pt("M", 0, h, false).text("M", "M", 12, -4) /* 14.12 (robot, angtype-1-ypl : « M » coupé par le pointillé de la médiatrice) */.seg("M", "A").seg("M", "B").side("M", "A", lMA).side("M", "B", lMB); }
    if (lIA) g.raw((T) => T.txt(T.X([-ab / 4, 0]), T.Y([0, 0]) - 7, lIA));
    if (lIB) g.raw((T) => T.txt(T.X([ab / 4, 0]), T.Y([0, 0]) - 7, lIB));
    // Cote de [AB] à 30 px sous le segment (sous les noms A et B), étiquette centrée (la médiatrice s'arrête au-dessus).
    if (lAB) g.raw((T) => { const y = T.Y([0, 0]) + 30, x0 = T.X([-ab / 2, 0]), x1 = T.X([ab / 2, 0]);
      return '<path d="M' + x0 + "," + (y - 4) + " v8 M" + x0 + "," + y + " H" + x1 + " M" + x1 + "," + (y - 4) + ' v8" class="f-line" stroke-width="1" fill="none"/>' + T.txt((x0 + x1) / 2, y + 16, lAB); });
    return g.svg(h ? "segment, médiatrice et point M de la médiatrice" : "segment et sa médiatrice");
  },
  // Triangle ABC (angles a en A, b en B), hauteur [CH] en pointillé ; la, lb = étiquettes des angles en A et B, lh = angle ACH.
  heightC(a, b, la, lb, lh) {
    const r = (x) => (x * Math.PI) / 180, c = 180 - a - b, AC = (4 * Math.sin(r(b))) / Math.sin(r(c)), C = [AC * Math.cos(r(a)), AC * Math.sin(r(a))];
    const g = GEO().pt("A", 0, 0).pt("B", 4, 0).pt("C", ...C).pt("H", C[0], 0, false).poly(["A", "B", "C"]).seg("C", "H", { cls: "f-accent", dash: true }).right("H", "B", "C").text("H", "H", 0, 16);
    g.angle("A", "B", "C", la, { r: 22 }).angle("B", "C", "A", lb, { r: 22 });
    if (lh) g.angle("C", "A", "H", lh, { r: 34 });
    return g.svg("triangle ABC et hauteur issue de C");
  },
  // Parallélogramme (rect = false) ou rectangle ABCD, diagonales [AC] et [BD] qui se coupent en O. lAC = texte sous la figure
  // (« AC = 10 cm ») ; lAO, lOB = étiquettes des demi-diagonales [AO] et [OB] (« ? »).
  diagQuad(rect, { lAC = "", lAO = "", lOB = "" } = {}) {
    const b = 5, dx = rect ? 0 : 1.6, h = rect ? 2.8 : 2.6, C = [b + dx, h], O = [(b + dx) / 2, h / 2];
    const g = GEO().pt("A", 0, 0).pt("B", b, 0).pt("C", ...C).pt("D", dx, h).pt("O", ...O, false).poly(["A", "B", "C", "D"]).seg("A", "C").seg("B", "D").dot("O").text("O", "O", 0, -9);
    if (rect) g.right("A", "B", "D");
    const half = (P1, lab) => g.raw((T) => { const m = [(T.X(P1) + T.X(O)) / 2, (T.Y(P1) + T.Y(O)) / 2], d = [T.X(O) - T.X(P1), T.Y(O) - T.Y(P1)], l = Math.hypot(...d) || 1, n = [d[1] / l, -d[0] / l];
      return T.txt(m[0] + n[0] * 12, m[1] + n[1] * 12 + 4, lab); });
    if (lAO) half([0, 0], lAO);
    if (lOB) half([b, 0], lOB);
    if (lAC) g.raw((T) => T.txt((T.X([0, 0]) + T.X([b + dx, 0])) / 2, T.Y([0, 0]) + 34, lAC));
    return g.svg(rect ? "rectangle et ses diagonales" : "parallélogramme et ses diagonales");
  },
  // Triangle ABC de base [BC] (longueur base, en bas) et hauteur [AH] issue de A (h) en pointillé ; lb, lh = étiquettes.
  triH(base, h, { lb = "", lh = "" } = {}) {
    const hh = Math.max(0.35 * base, Math.min(1.1 * base, h)), x = 0.22 * base; // pied H loin du milieu de [BC] (cote)
    const g = GEO().pt("B", 0, 0).pt("C", base, 0).pt("A", x, hh).pt("H", x, 0, false).poly(["A", "B", "C"]).seg("A", "H", { cls: "f-accent", dash: true }).right("H", "C", "A").text("H", "H", 0, 16);
    g.side("B", "C", lb);
    if (lh) g.raw((T) => T.txt(T.X([x, hh * 0.45]) + 7, T.Y([x, hh * 0.45]) + 4, lh, "start"));
    if (hh !== h) g.raw((T) => '<text x="' + (T.X([base, 0])).toFixed(1) + '" y="' + (T.Y([0, hh]) + 4).toFixed(1) + '" class="f-txt" text-anchor="end" font-size="10">(pas à l\'échelle)</text>');
    return g.svg("triangle et hauteur issue de A");
  },
  // Triangle ABC isocèle en A, angles à la base b (degrés), bissectrice de l'angle en A en pointillé ; lb = étiquette des
  // angles à la base, lh = étiquette d'une des deux moitiés de l'angle en A.
  isoBis(b, lb, lh) {
    const t = Math.tan((b * Math.PI) / 180), g = GEO().pt("B", 0, 0).pt("C", 2, 0).pt("A", 1, t).pt("H", 1, 0, false).poly(["A", "B", "C"]).seg("A", "H", { cls: "f-accent", dash: true });
    g.angle("B", "C", "A", lb, { r: 22 }).angle("C", "B", "A", lb, { r: 22 }).angle("A", "B", "H", lh, { r: 30 });
    // Angles à la base > 60° : triangle haut et étroit ; figure plus haute pour que les deux étiquettes de la base ne se touchent pas
    // (galerie --suspects : « 80° » et « 80° » superposés).
    return g.svg("triangle isocèle et bissectrice de l'angle au sommet", 300, b > 60 ? 300 : 190);
  },
};
