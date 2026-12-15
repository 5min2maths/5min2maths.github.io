// Générateurs recalibrés sur les référentiels (CO : PER / plan de l'établissement ; Collège : programme CdG 2021 et
// épreuves communes SISM ; MP : PEE). Chargé après generators.js : complète et remplace des entrées de GEN.
// Niveaux : 1 = question de base du chapitre, 2 = question type d'épreuve, 3 = question exigeante (LS / MA2).

// ---------- Outils ----------
const sg = (v) => (v < 0 ? " - " + -v : " + " + v); // « + 3 » / « - 3 »
const xm = (r) => "x" + (r === 0 ? "" : sg(-r)); // x - r
const xmT = (r) => (r === 0 ? "x" : "(x" + sg(-r) + ")");
const rat = (v) => { // écriture saisissable d'un rationnel simple
  if (Number.isInteger(v)) return String(v);
  for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return Math.round(v * d) + "/" + d;
  return String(v);
};
const ratT = (v) => { // TeX
  if (Number.isInteger(v)) return String(v);
  for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d);
  return dec(v);
};
const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
const padd = (a, b) => { const n = Math.max(a.length, b.length), A = Array(n - a.length).fill(0).concat(a), B = Array(n - b.length).fill(0).concat(b); return A.map((x, i) => x + B[i]); };
const pscale = (a, k) => a.map((x) => x * k);
const peval = (a, x) => a.reduce((s, c) => s * x + c, 0);
const ptrim = (a) => { let i = 0; while (i < a.length - 1 && a[i] === 0) i++; return a.slice(i); };
const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
const lin = (a, b, v = "x") => poly([a, b], v);
const cx = (c) => (c === 1 ? "" : c === -1 ? "-" : String(c)); // coefficient devant une lettre
const nb = (v) => { const [i, f] = String(+(+v).toFixed(6)).split("."); return (Math.abs(+i) >= 10000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i) + (f ? "{,}" + f : ""); }; // 10'000
// Ensemble des solutions d'une inéquation f(x) op 0 : zéros (inclus si op large), pôles (exclus).
function signSet(f, zeros, poles, op) {
  const crit = [...new Set(zeros.concat(poles))].sort((a, b) => a - b);
  const ok = (v) => (op === "<" ? v < 0 : op === "<=" ? v <= 0 : op === ">" ? v > 0 : v >= 0);
  const pts = [-Infinity, ...crit, Infinity];
  const pieces = []; // [a, aIncl, b, bIncl]
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const mid = a === -Infinity ? (b === Infinity ? 0 : b - 1) : b === Infinity ? a + 1 : (a + b) / 2;
    if (ok(f(mid))) pieces.push([a, false, b, false]);
  }
  // bornes : zéro inclus si op large et pas un pôle
  const incl = (c) => (op === "<=" || op === ">=") && zeros.includes(c) && !poles.includes(c);
  for (const c of crit) if (incl(c)) pieces.push([c, true, c, true]);
  // fusion
  pieces.sort((p, q) => p[0] - q[0] || (p[2] - q[2]));
  const out = [];
  for (const p of pieces) {
    const last = out[out.length - 1];
    if (last && (last[2] > p[0] || (last[2] === p[0] && (last[3] || p[1])))) {
      if (p[2] > last[2] || (p[2] === last[2] && p[3])) { last[2] = p[2]; last[3] = p[3]; }
      if (p[0] === last[0] && p[1]) last[1] = true;
    } else out.push([...p]);
  }
  return out;
}
const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const solsetSpec = (ivs) => ({ kind: "solset", ivs });

// ---------- Figures supplémentaires ----------
(() => {
  const svg = (w, h, body, label) => '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "figure") + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
  const t = (x, y, s, cls = "f-txt", anchor = "middle", size = 13) => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '" font-size="' + size + '">' + s + "</text>";
  const L = (x1, y1, x2, y2, cls = "f-line", extra = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '" ' + extra + "/>";
  const P = (pts, cls = "f-shape") => '<polygon points="' + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" class="' + cls + '"/>';
  let uid = 0;
  // Repère quadrillé : fns = [{ f, cls, from, to }], pts = [[x, y, label]], numbers = graduations chiffrées.
  FIG.plot = function (fns, pts = [], o = {}) {
    let [x0, x1] = o.xr || [-6, 6], [y0, y1] = o.yr || [-5, 5];
    // 24.11 (robot : point B dessiné hors du graphique, cadre fixe −8 à 8) : le cadre s'agrandit pour contenir tous les points.
    for (const p of pts) { if (!isFinite(p[0]) || !isFinite(p[1])) continue; x0 = Math.min(x0, Math.floor(p[0]) - 1); x1 = Math.max(x1, Math.ceil(p[0]) + 1); y0 = Math.min(y0, Math.floor(p[1]) - 1); y1 = Math.max(y1, Math.ceil(p[1]) + 1); }
    // 24.11 (galerie : hyperbole ou droite hors du cadre) : o.fit = abscisses à montrer (ex. intersections) ; le cadre
    // s'agrandit pour contenir chaque courbe en ces abscisses. o.minH / o.maxH bornent la hauteur (axes non orthonormés).
    for (const x of o.fit || []) for (const F of fns) { const y = F.f(x); if (!isFinite(x) || !isFinite(y)) continue; x0 = Math.min(x0, Math.floor(x) - 1); x1 = Math.max(x1, Math.ceil(x) + 1); y0 = Math.min(y0, Math.floor(y) - 1); y1 = Math.max(y1, Math.ceil(y) + 1); }
    const W = 300, H = Math.min(o.maxH || Infinity, Math.max(o.minH || 0, Math.round(W * (y1 - y0) / (x1 - x0) * (o.squash || 1))));
    const X = (x) => 10 + ((x - x0) / (x1 - x0)) * (W - 20), Y = (y) => H - 10 - ((y - y0) / (y1 - y0)) * (H - 20);
    let g = "";
    if (o.grid !== false) for (let x = Math.ceil(x0); x <= x1; x++) g += L(X(x), Y(y0), X(x), Y(y1), "f-grid");
    if (o.grid !== false) for (let y = Math.ceil(y0); y <= y1; y++) g += L(X(x0), Y(y), X(x1), Y(y), "f-grid");
    /* 30.11 (lot figures 2 : axe des x caché sous l'aire coloriée d'une intégrale) : surfaces sous les axes et les courbes. */
    (o.polys || []).forEach((Q) => (g += P(Q.map(([x, y]) => [X(x), Y(y)]), "f-fill2")));
    g += L(X(x0), Y(0), X(x1), Y(0)) + L(X(0), Y(y0), X(0), Y(y1));
    const Xi = (px) => x0 + ((px - 10) / (W - 20)) * (x1 - x0);
    /* 24.11 soir (galerie : « 10 » et « −1 » sur une courbe raide) : test plus fin, y compris quand la courbe traverse la
       boîte du chiffre entre deux échantillons (courbe presque verticale). */
    const near = (cx, cy, hw = 9) => fns.some((F) => { let prev = null; for (let px = cx - hw; px <= cx + hw; px += 0.5) { const v = F.f(Xi(px)); if (!isFinite(v)) { prev = null; continue; } const d = Y(v) - cy; if (Math.abs(d) < 8 || (prev !== null && prev * d < 0 && Math.abs(prev - d) < 400)) return true; prev = d; } return false; });
    const TB = []; // 30.11 : boîtes des chiffres des axes (les noms des points les évitent)
    let tk = ""; /* chiffres des axes : dessinés après les courbes, avec un liseré (classe f-tick) pour rester lisibles */
    if (o.numbers) {
      /* 24.11 (agent MP 4e : chiffres de l'axe sur la courbe là où elle coupe l'axe) : si la courbe passe sur le chiffre,
         il passe de l'autre côté de l'axe (au-dessus pour x, à droite pour y). */
      for (let x = Math.ceil(x0); x <= x1; x++) if (x && x % (o.step || 1) === 0) {
        /* 24.11 soir (galerie : zéro de la courbe juste sur une graduation) : sous l'axe, sinon au-dessus ; si la courbe passe des
           deux côtés, sous l'axe avec un liseré (le point de passage sur l'axe reste visible). Pas de décalage latéral : le
           chiffre deviendrait ambigu (essayé, « 1 2 3 » serrés). */
        const hw = 3 + 3 * String(x).length;
        const c = [[0, 9], [0, -9]].find(([dx, dy]) => !near(X(x) + dx, Y(0) + dy, hw)) || [0, 9];
        tk += t(X(x) + c[0], c[1] > 0 ? Y(0) + 13 : Y(0) - 5, x, "f-txt f-tick", "middle", 10); TB.push([X(x) - hw, (c[1] > 0 ? Y(0) + 13 : Y(0) - 5) - 8, X(x) + hw, (c[1] > 0 ? Y(0) + 13 : Y(0) - 5) + 1]); }
      for (let y = Math.ceil(y0); y <= y1; y++) if (y && y % (o.step || 1) === 0) {
        const c = [[-10, 0], [10, 0]].find(([dx, dy]) => !near(X(0) + dx, Y(y) + dy)) || [-10, 0];
        const dot = pts.some((p) => p[0] === 0 && Math.abs(p[1] - y) < 0.5) ? 4 : 0; /* point posé sur l'axe à cette hauteur : chiffre écarté du disque */
        tk += t(c[0] > 0 ? X(0) + 4 + dot : X(0) - 4 - dot, Y(y) + 4 + c[1], y, "f-txt f-tick", c[0] > 0 ? "start" : "end", 10); { const w = 6 * String(y).length, x0 = c[0] > 0 ? X(0) + 4 + dot : X(0) - 4 - dot - w; TB.push([x0, Y(y) - 4, x0 + w, Y(y) + 5]); } }
    } else if (o.ticks !== false) {
      for (let x = Math.ceil(x0); x <= x1; x++) g += L(X(x), Y(0) - 3, X(x), Y(0) + 3);
      for (let y = Math.ceil(y0); y <= y1; y++) g += L(X(0) - 3, Y(y), X(0) + 3, Y(y));
    }
    const id = "pc" + ++uid;
    g += '<clipPath id="' + id + '"><rect x="10" y="10" width="' + (W - 20) + '" height="' + (H - 20) + '"/></clipPath>';
    fns.forEach((F, k) => {
      let d = "", pen = false;
      const a = F.from ?? x0, b = F.to ?? x1, st = (x1 - x0) / 400;
      for (let x = a; x <= b + 1e-9; x += st) {
        const y = F.f(x);
        if (!isFinite(y) || y > y1 + 8 || y < y0 - 8) { pen = false; continue; }
        d += (pen ? " L" : " M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); pen = true;
      }
      g += '<path d="' + d + '" class="' + (F.cls || (k ? "f-line" : "f-accent")) + '" fill="none" stroke-width="2.4" clip-path="url(#' + id + ')"' + (F.dash ? ' stroke-dasharray="5 4"' : "") + "/>";
    });
    // Cercles entiers (22.11 : les demi-cercles tracés comme deux fonctions s'arrêtaient avant l'axe) : [cx, cy, r, cls].
    (o.circles || []).forEach(([cx, cy, r, cls]) => (g += '<ellipse cx="' + X(cx).toFixed(1) + '" cy="' + Y(cy).toFixed(1) + '" rx="' + (X(cx + r) - X(cx)).toFixed(1) + '" ry="' + (Y(cy) - Y(cy + r)).toFixed(1) + '" class="' + (cls || "f-blue") + '" fill="none" stroke-width="2.4" clip-path="url(#' + id + ')"/>'));
    (o.segs || []).forEach(([xa, ya, xb, yb, cls]) => (g += L(X(xa), Y(ya), X(xb), Y(yb), cls || "f-line", 'stroke-width="2"')));
    (o.vlines || []).forEach((x) => (g += L(X(x), Y(y0), X(x), Y(y1), "f-line", 'stroke-dasharray="4 4"')));
    (o.hlines || []).forEach((y) => (g += L(X(x0), Y(y), X(x1), Y(y), "f-line", 'stroke-dasharray="4 4"')));
    g += tk; /* 24.11 soir : après les asymptotes aussi (le « 1 » disparaissait sous x = 1 en traitillé) */
    (o.tags || []).forEach(([x, y, s]) => (g += t(X(x), Y(y) + 5, s, "f-txt f-tick", "middle", 14))); /* 30.11 : nom d'une courbe (f, g), sans point */
    // 24.11 (robot : « C » sortait du cadre à droite) : l'étiquette passe à gauche du point près du bord droit, en dessous près du haut.
    /* 24.11 soir (galerie : « P » posé sur la courbe) : nom du point dans le premier coin libre (haut droite, haut gauche, bas droite,
       bas gauche), en restant dans le cadre et hors des chiffres de l'axe des y. */
    pts.forEach(([x, y, s]) => {
      g += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4" class="f-dot"/>';
      if (!s) return;
      const px = X(x), py = Y(y), cand = [[1, -1], [-1, -1], [1, 1], [-1, 1]].filter(([sx, sy]) => (sx > 0 ? px < W - 24 : px > 24) && (sy < 0 ? py > 18 : py < H - 18) && !(o.numbers && sx < 0 && x >= 0 && px - X(0) < 34) && !(o.numbers && sx > 0 && x < 0 && X(0) - px < 34));
      /* 30.11 (lot figures 2 : « A » posé sur la corde, sur le segment [AB], sur le cercle) : le coin libre évite aussi les
         segments, les cercles et les courbes limitées à [from ; to] (la corde était prolongée par le test). */
      const busy = (cx, cy) => fns.some((F) => { for (let qx = cx - 6; qx <= cx + 6; qx += 0.5) { const xv = Xi(qx); if ((F.from !== undefined && xv < F.from) || (F.to !== undefined && xv > F.to)) continue; const v = F.f(xv); if (isFinite(v) && Math.abs(Y(v) - cy) < 8) return true; } return false; })
        || (o.segs || []).concat((o.polys || []).flatMap((Q) => Q.map((p, i) => [p[0], p[1], Q[(i + 1) % Q.length][0], Q[(i + 1) % Q.length][1]]))).some(([xa, ya, xb, yb]) => { const ax = X(xa), ay = Y(ya), bx = X(xb), by = Y(yb), dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((cx - ax) * dx + (cy - ay) * dy) / l2)); return Math.hypot(ax + u * dx - cx, ay + u * dy - cy) < 9; })
        || (y0 < 0 && y1 > 0 && Math.abs(cy - Y(0)) < 9) || (x0 < 0 && x1 > 0 && Math.abs(cx - X(0)) < 9)
        || TB.some((q) => cx + 5 > q[0] && cx - 5 < q[2] && cy + 6 > q[1] && cy - 6 < q[3])
        || (o.circles || []).some(([ccx, ccy, r]) => { const rx = X(ccx + r) - X(ccx), ry = Y(ccy) - Y(ccy + r), e = Math.hypot((cx - X(ccx)) / rx, (cy - Y(ccy)) / ry); return Math.abs(e - 1) * Math.min(rx, ry) < 10; });
      /* 15.12 (robot : « (−1 ; 1) » de la leçon inter coupé par la droite) : on teste toute la LARGEUR de l'étiquette, pas seulement
         son coin (une étiquette longue s'étend vers l'extérieur du point et pouvait chevaucher une courbe plus loin). */
      const wL = String(s).replace(/<[^>]+>/g, "").length * 6.3;
      const busyL = (sx, sy, f) => { if (busy(px + sx * (11 + f), py + sy * (11 + f))) return true; const cy = sy < 0 ? py - 11 - f : py + 12 + f; for (let k = 6; k <= wL; k += 7) if (busy(px + sx * (7 + f + k), cy)) return true; return false; };
      let ok = cand.find(([sx, sy]) => !busyL(sx, sy, 0)), far = 0;
      if (!ok) { ok = cand.find(([sx, sy]) => !busyL(sx, sy, 6)); if (ok) far = 6; } // coins proches pris : un cran plus loin
      // 30.11 : coins pris (point au bord du cadre, sur un cercle et un segment) : au-dessus, en dessous, à gauche, à droite.
      const ax = [[0, -1, px, py - 10, "middle"], [0, 1, px, py + 18, "middle"], [-1, 0, px - 9, py + 4, "end"], [1, 0, px + 9, py + 4, "start"]].find(([sx, sy, tx0, ty0, an]) => ty0 > 12 && ty0 < H - 2 && (an !== "start" || px < W - 24) && (an !== "end" || px > 24) && !busy(px + sx * 12, py + sy * 12));
      if (ax && !ok) { g += t(ax[2], ax[3], s, "f-txt", ax[4], 12); return; }
      let o2 = ok || cand.find(([sx, sy]) => !near(px + sx * 11, py + sy * 11, 6)) || cand[0] || [px > W - 24 ? -1 : 1, py < 18 ? 1 : -1];
      /* 01.12 b (robot, cercletan-1-chn : « A » posé sur [AB], point sur le cercle ET au bout du segment, près de l'axe des y) :
         tout est pris → le coin le plus DÉGAGÉ (plus grande distance aux segments, cercles, axes ; chiffres de l'axe exclus),
         au lieu du premier coin, qui pouvait être sur le segment. */
      if (!ok && busy(px + o2[0] * 11, py + o2[1] * 11)) {
        const gap = (cx, cy) => { let m = 99; const sg = (o.segs || []).concat((o.polys || []).flatMap((Q) => Q.map((p, i) => [p[0], p[1], Q[(i + 1) % Q.length][0], Q[(i + 1) % Q.length][1]])));
          for (const [xa, ya, xb, yb] of sg) { const ax0 = X(xa), ay0 = Y(ya), dx = X(xb) - ax0, dy = Y(yb) - ay0, l2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((cx - ax0) * dx + (cy - ay0) * dy) / l2)); m = Math.min(m, Math.hypot(ax0 + u * dx - cx, ay0 + u * dy - cy)); }
          for (const [ccx, ccy, r] of o.circles || []) { const rx = X(ccx + r) - X(ccx), ry = Y(ccy) - Y(ccy + r); m = Math.min(m, Math.abs(Math.hypot((cx - X(ccx)) / rx, (cy - Y(ccy)) / ry) - 1) * Math.min(rx, ry)); }
          if (y0 < 0 && y1 > 0) m = Math.min(m, Math.abs(cy - Y(0))); if (x0 < 0 && x1 > 0) m = Math.min(m, Math.abs(cx - X(0)));
          /* 14.12 (robot, tauxvar-1-osb : « A » coupé par la parabole) : la courbe compte aussi dans le coin le plus dégagé. */
          for (const F of fns) for (let qx = cx - 8; qx <= cx + 8; qx += 0.5) { const xv = Xi(qx); if ((F.from !== undefined && xv < F.from) || (F.to !== undefined && xv > F.to)) continue; const v = F.f(xv); if (isFinite(v)) m = Math.min(m, Math.hypot(qx - cx, Y(v) - cy)); }
          if (TB.some((q) => cx + 5 > q[0] && cx - 5 < q[2] && cy + 6 > q[1] && cy - 6 < q[3])) m = 0; return m; };
        const all = [[1, -1], [-1, -1], [1, 1], [-1, 1]].filter(([sx, sy]) => (sx > 0 ? px < W - 24 : px > 24) && (sy < 0 ? py > 18 : py < H - 18));
        /* 15.12 : dégagement mesuré sur toute la largeur de l'étiquette (busyL ci-dessus) */
        const gapL = (sx, sy, d) => { let m = gap(px + sx * d, py + sy * d); const cy = sy < 0 ? py - d : py + d + 1; for (let k = 6; k <= wL; k += 7) m = Math.min(m, gap(px + sx * (d - 4 + k), cy)); return m; };
        let best = null; for (const [sx, sy] of all) for (const d of [11, 17]) { const v = gapL(sx, sy, d); if (!best || v > best[0] + 0.5) best = [v, sx, sy, d]; }
        if (best && best[0] > gapL(o2[0], o2[1], 11)) { o2 = [best[1], best[2]]; far = best[3] > 11 ? 6 : 0; }
      }
      g += t(px + o2[0] * (7 + far), o2[1] < 0 ? py - 7 - far : py + 16 + far, s, "f-txt", o2[0] > 0 ? "start" : "end", 12);
    });
    return svg(W, H, g, o.label || "graphique");
  };
  // Triangle avec étiquettes d'angles (aux sommets A, B, C) et de côtés.
  FIG.triAngles = function (angles, sides = ["", "", ""], names = ["A", "B", "C"]) {
    const A = [30, 150], B = [290, 150], C = [120, 30];
    let g = P([A, B, C]);
    g += t(A[0] - 10, A[1] + 14, names[0]) + t(B[0] + 10, B[1] + 14, names[1]) + t(C[0], C[1] - 8, names[2]);
    if (angles[0]) g += t(A[0] + 38, A[1] - 8, angles[0], "f-accent f-txt", "start");
    if (angles[1]) g += t(B[0] - 38, B[1] - 8, angles[1], "f-accent f-txt", "end");
    if (angles[2]) g += t(C[0], C[1] + 30, angles[2], "f-accent f-txt");
    if (sides[0]) g += t(160, 168, sides[0]);
    if (sides[1]) g += t(214, 86, sides[1], "f-txt", "start");
    if (sides[2]) g += t(66, 86, sides[2], "f-txt", "end");
    return svg(320, 176, g, "triangle");
  };
  // Quadrilatère avec angles.
  FIG.quadAngles = function (angles) {
    const pts = [[40, 150], [270, 160], [250, 40], [90, 30]];
    let g = P(pts);
    const off = [[30, -10, "start"], [-30, -10, "end"], [-26, 26, "end"], [20, 28, "start"]];
    angles.forEach((a, i) => { if (a) g += t(pts[i][0] + off[i][0], pts[i][1] + off[i][1], a, "f-accent f-txt", off[i][2]); });
    return svg(310, 180, g, "quadrilatère");
  };
  // Disque, secteur d'angle donné.
  FIG.sector = function (lr, deg, lang) {
    const cx = 150, cy = 95, r = 75, a = (deg * Math.PI) / 180, ex = cx + r * Math.cos(-a), ey = cy + r * Math.sin(-a);
    let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>';
    g += '<path d="M' + cx + "," + cy + " L" + (cx + r) + "," + cy + " A" + r + "," + r + " 0 " + (deg > 180 ? 1 : 0) + ",0 " + ex.toFixed(1) + "," + ey.toFixed(1) + ' Z" class="f-fill2"/>';
    g += t(cx + r / 2, cy + 16, lr) + (lang ? (deg < 70 ? t((cx + (r + 8) * Math.cos(a / 2)).toFixed(1), (cy - (r + 8) * Math.sin(a / 2) + 4).toFixed(1), lang, "f-accent f-txt", "start", 12) : t(cx + 18, cy - 8, lang, "f-accent f-txt", "start", 12)) : ""); // 30.11 (audit) : secteur étroit, « 30° » coupé par le rayon → hors du disque, sur la bissectrice
    return svg(300, 190, g, "secteur");
  };
  // Boule.
  /* 30.11 (même règle que le cône) : étiquette au bout du rayon, hors de la boule (au-dessus de l'équateur en pointillé, elle
     était à 20 px de son rayon ; sur le rayon, une étiquette longue « r = 2,5 cm » coupait le cercle). */
  FIG.sphere = function (lr) {
    let g = '<circle cx="140" cy="90" r="70" class="f-shape"/><ellipse cx="140" cy="90" rx="70" ry="18" class="f-line" fill="none" stroke-dasharray="4 4"/>';
    g += L(140, 90, 210, 90, "f-accent", 'stroke-width="2"') + '<circle cx="140" cy="90" r="2.5" fill="var(--ink)"/>' + t(216, 95, lr, "f-accent f-txt", "start");
    return svg(300, 180, g, "boule");
  };
  // Prisme droit à base triangulaire : lb = base du triangle, lh = sa hauteur, lH = longueur du prisme.
  // 24.11 (galerie) : à l'échelle des valeurs données ; o.right : triangle rectangle (cathètes lb et lh, équerre en A) ;
  // o.b, o.h : dimensions du triangle quand elles ne sont pas affichées. Arêtes cachées en pointillé d'après les faces
  // réellement vues (avant : l'arête du haut, visible, était en pointillé).
  FIG.prism = function (lb, lh, lH, o = {}) {
    const N = FIG.num, b0 = N(lb) || o.b || 4, h0 = N(lh) || o.h || 2.6, H0 = N(lH) || 5, right = !!o.right, phi = Math.PI / 6, kz = 0.5;
    const cx0 = right ? 0 : 0.3 * b0, ez = [kz * Math.cos(phi), kz * Math.sin(phi)];
    let u = Math.min(200 / (b0 + H0 * ez[0]), 130 / (h0 + H0 * ez[1])), forced = false;
    const T = [[0, 0], [b0, 0], [cx0, h0]];
    const scr = (p, z, ox, oy) => [ox + p[0] * u + z * u * ez[0], oy - p[1] * u - z * u * ez[1]];
    // minimums lisibles
    let sx = Math.max(1, 30 / (b0 * u)); const sy = Math.max(1, 24 / (h0 * u)), sz = Math.max(1, 26 / (H0 * u * kz));
    /* 30.11 (audit des figures : triangle aiguille, « 10 cm » coupé par le flanc) : schéma, hauteur du triangle ≤ 1,1 × base */
    if (!right && (h0 * sy) / (b0 * sx) > 1.1) sx = (h0 * sy) / (1.1 * b0);
    if (Math.max(sx, sy, sz) > 1.45) forced = true;
    const b1 = b0 * sx, h1 = h0 * sy, H1 = H0 * sz; T[1][0] = b1; T[2][0] = cx0 * sx; T[2][1] = h1;
    u = Math.min(u, 200 / (b1 + H1 * ez[0]), 130 / (h1 + H1 * ez[1]));
    const lwh = String(lh || "").length * 7.6, ox = lh ? Math.max(40, 30 + lwh) + (right ? 6 : 0) : 40, oy = 16 + h1 * u + H1 * u * ez[1];
    const F = T.map((p) => scr(p, 0, ox, oy)), B = T.map((p) => scr(p, H1, ox, oy));
    // Face latérale du côté i → i+1 vue si sa normale sortante pointe vers l'observateur (direction de fuite).
    const vis = [0, 1, 2].map((i) => { const P1 = T[i], Q1 = T[(i + 1) % 3]; return (Q1[1] - P1[1]) * Math.cos(phi) - (Q1[0] - P1[0]) * Math.sin(phi) > 1e-9; });
    const D = 'stroke-dasharray="4 4"';
    let g = "";
    [0, 1, 2].forEach((i) => { if (vis[i]) g += P([F[i], F[(i + 1) % 3], B[(i + 1) % 3], B[i]], "f-shape2"); });
    g += P(F, "f-fill2");
    [0, 1, 2].forEach((i) => { const j = (i + 1) % 3; g += L(B[i][0].toFixed(1), B[i][1].toFixed(1), B[j][0].toFixed(1), B[j][1].toFixed(1), "f-line", vis[i] ? "" : D); });
    [0, 1, 2].forEach((i) => { const vv = vis[i] || vis[(i + 2) % 3]; g += L(F[i][0].toFixed(1), F[i][1].toFixed(1), B[i][0].toFixed(1), B[i][1].toFixed(1), "f-line", vv ? "" : D); });
    g += '<polygon points="' + F.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" class="f-line" fill="none"/>';
    if (right) g += FIG.rightMark(F[0], F[1], F[2], 10);
    else if (lh) { const foot = scr([T[2][0], 0], 0, ox, oy); g += L(F[2][0].toFixed(1), F[2][1].toFixed(1), foot[0].toFixed(1), foot[1].toFixed(1), "f-accent", 'stroke-dasharray="5 4"'); }
    g += t(((F[0][0] + F[1][0]) / 2).toFixed(1), (F[0][1] + 18).toFixed(1), lb);
    g += right ? t((F[0][0] - 8).toFixed(1), ((F[0][1] + F[2][1]) / 2 + 4).toFixed(1), lh, "f-accent f-txt", "end") : (() => { /* 30.11 (audit des figures : « 10 cm » coupé par les arêtes cachées vues à travers la face avant) : hauteur en cote
      à gauche du triangle, de la couleur de son pointillé */ const x = F[0][0] - 12, A = 'style="stroke:var(--margin)"';
      return L(x.toFixed(1), F[0][1].toFixed(1), x.toFixed(1), F[2][1].toFixed(1), "f-line", A) + L((x - 4).toFixed(1), F[0][1].toFixed(1), (x + 4).toFixed(1), F[0][1].toFixed(1), "f-line", A) + L((x - 4).toFixed(1), F[2][1].toFixed(1), (x + 4).toFixed(1), F[2][1].toFixed(1), "f-line", A) + t((x - 6).toFixed(1), ((F[0][1] + F[2][1]) / 2 + 5).toFixed(1), lh, "f-accent f-txt", "end"); })();
    g += t(((F[1][0] + B[1][0]) / 2 + 8).toFixed(1), ((F[1][1] + B[1][1]) / 2 + 14).toFixed(1), lH, "f-txt", "start");
    if (forced) g += t(316, (oy + 26).toFixed(0), "(pas à l'échelle)", "f-txt", "end", 10);
    return svg(320, Math.round(oy + 32), g, right ? "prisme droit à base triangle rectangle" : "prisme");
  };
  // Polygone régulier à n côtés.
  FIG.regPoly = function (n, lab, interior) {
    const cx = 150, cy = 90, r = 72, pts = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), cy + r * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
    // Angle intérieur marqué (commentaire testeur du 20.11 : « mettre une figure ; angle intérieur pas forcément clair ») :
    // arc au sommet entre deux côtés voisins, à l'intérieur du polygone.
    if (interior) {
      const v = pts[1], u = pts[0], w = pts[2], a0 = Math.atan2(u[1] - v[1], u[0] - v[0]); let da = Math.atan2(w[1] - v[1], w[0] - v[0]) - a0;
      while (da > Math.PI) da -= 2 * Math.PI; while (da <= -Math.PI) da += 2 * Math.PI;
      const ar = 18, arc = Array.from({ length: 13 }, (_, k) => [v[0] + ar * Math.cos(a0 + (da * k) / 12), v[1] + ar * Math.sin(a0 + (da * k) / 12)]), am = a0 + da / 2;
      let g = P(pts) + '<polyline points="' + arc.map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ") + '" fill="none" class="f-accent" stroke-width="2.5"/>';
      g += t(v[0] + 36 * Math.cos(am), v[1] + 36 * Math.sin(am) + 5, lab || "?", "f-accent f-txt", "middle", 13);
      return svg(300, 180, g, "polygone régulier, angle intérieur marqué");
    }
    let g = P(pts) + L(cx, cy, pts[0][0], pts[0][1], "f-line", 'stroke-dasharray="4 4"') + L(cx, cy, pts[1][0], pts[1][1], "f-line", 'stroke-dasharray="4 4"');
    // Angle au centre marqué (commentaire testeur du 16.11 : « marquer l'angle ») : arc coloré et étiquette sur sa bissectrice.
    const ar = 20, a0 = -Math.PI / 2, a1 = (2 * Math.PI) / n - Math.PI / 2, am = (a0 + a1) / 2;
    g += '<path d="M' + (cx + ar * Math.cos(a0)).toFixed(1) + "," + (cy + ar * Math.sin(a0)).toFixed(1) + " A" + ar + "," + ar + " 0 0 1 " + (cx + ar * Math.cos(a1)).toFixed(1) + "," + (cy + ar * Math.sin(a1)).toFixed(1) + '" fill="none" class="f-accent" stroke-width="2.5"/>';
    const lt = lab; // valeur seulement si on la donne (sinon la figure révélerait la réponse)
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + (lt ? t(cx + 40 * Math.cos(am), cy + 40 * Math.sin(am) + 5, lt, "f-accent f-txt", "middle", 13) : "");
    return svg(300, 180, g, "polygone régulier");
  };
  /* 15.12 (commentaire de l'auteur sur polyreg-2 : « faut une figure pour ce genre de question », somme des angles intérieurs d'un
     polygone à n côtés) : polygone convexe NON régulier (la règle vaut pour tout polygone), un arc à chaque sommet = les angles dont on
     additionne les mesures. Ni triangles ni valeur (le découpage en n − 2 triangles est le pas à pas : la figure ne fait pas le travail). */
  FIG.polyAngles = function (n) {
    const cx = 150, cy = 92, pts = Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * (i + 0.18 * Math.sin(2 * i + 1))) / n - Math.PI / 2, r = 76 * (1 + 0.09 * Math.sin(3 * i + 1)); return [cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.95]; });
    let g = P(pts.map((q) => q.map((x) => +x.toFixed(1))));
    const ar = n > 9 ? 11 : 14;
    for (let i = 0; i < n; i++) { const v = pts[i], u = pts[(i + n - 1) % n], w = pts[(i + 1) % n], a0 = Math.atan2(u[1] - v[1], u[0] - v[0]); let da = Math.atan2(w[1] - v[1], w[0] - v[0]) - a0;
      while (da > Math.PI) da -= 2 * Math.PI; while (da <= -Math.PI) da += 2 * Math.PI;
      g += '<polyline points="' + Array.from({ length: 9 }, (_, k) => [v[0] + ar * Math.cos(a0 + (da * k) / 8), v[1] + ar * Math.sin(a0 + (da * k) / 8)].map((x) => x.toFixed(1)).join(",")).join(" ") + '" fill="none" class="f-accent" stroke-width="2.2"/>'; }
    return svg(300, 185, g, "polygone à " + n + " côtés, ses " + n + " angles intérieurs marqués");
  };
  // Deux triangles semblables (le petit et le grand), étiquettes de côtés [base, côté droit, côté gauche].
  // 24.11 (galerie : côté 3 aussi long que le côté 7) : forme tirée des trois côtés du petit quand ils sont donnés,
  // grand triangle au vrai rapport (lu sur une paire de côtés correspondants, borné à 1,2–3 pour rester lisible).
  FIG.simTri = function (small, big) {
    const N = FIG.num, sv = small.map(N);
    let ang = sv.every((v) => v) ? FIG.solveTri([sv[1], sv[2], sv[0]], [null, null, null]) : null;
    if (!ang) ang = [Math.atan2(70, 30) * 180 / Math.PI, Math.atan2(70, 60) * 180 / Math.PI];
    let k = 2; for (let i = 0; i < 3; i++) if (sv[i] && N(big[i])) { k = N(big[i]) / sv[i]; break; }
    k = Math.max(1.2, Math.min(3, k));
    const a = FIG.triPts(ang[0], ang[1], 0, 0, 1, 1e6), lo = Math.min(a[0][0], a[2][0]), wd = Math.max(a[1][0], a[2][0]) - lo, ht = a[0][1] - a[2][1];
    const u = Math.min(250 / (wd * (1 + k)), 125 / (k * ht)), place = (ox, kk) => a.map((p) => [ox + (p[0] - lo) * u * kk, 150 - (a[0][1] - p[1]) * u * kk]);
    const A1 = place(20, 1), A2 = place(20 + wd * u + 34, k);
    let g = P(A1) + P(A2);
    const lab = (T, ls) => { const G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3]; return FIG.sideLab(T[0], T[1], G, ls[0], "f-txt", 13) + FIG.sideLab(T[1], T[2], G, ls[1], "f-txt", 13) + FIG.sideLab(T[0], T[2], G, ls[2], "f-txt", 13); };
    return svg(320, 176, g + lab(A1, small) + lab(A2, big), "triangles semblables");
  };
  // Urne : boules colorées (sans indication du résultat).
  FIG.urn = function (counts) {
    // Vraies couleurs selon le nom (commentaire testeur du 21.11 : boules « rouges » dessinées vides, « bleues » en rouge).
    const COL = { rouge: "#e03b3b", bleue: "#2f6fe0", verte: "#2fa35a", jaune: "#f2c230", noire: "#2b2b2b", blanche: "#ffffff", orange: "#f08a24", violette: "#8a4fd0" };
    const fill = (nm) => COL[nm.replace(/s$/, "")] || "#999999", names = Object.keys(counts);
    const ball = (x, y, r, nm) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill(nm) + '" stroke="#1d2b4f" stroke-width="1"/>';
    let g = '<path d="M60,40 L60,150 Q60,170 80,170 L220,170 Q240,170 240,150 L240,40" class="f-line" fill="none" stroke-width="2"/>', k = 0;
    names.forEach((nm) => { for (let i = 0; i < counts[nm]; i++, k++) g += ball(80 + (k % 8) * 20, 155 - Math.floor(k / 8) * 20, 8, nm); });
    g += names.map((nm, ci) => ball(262, 60 + ci * 22, 6, nm) + t(272, 64 + ci * 22, nm, "f-txt", "start", 11)).join("");
    return svg(320, 180, g, "urne");
  };
  // Triangle avec ses droites remarquables (sans valeurs).
  FIG.triLines = function (kind, labs = {}) {
    // 24.11 (galerie : Â = 82° dessiné ≈ 50°) : avec un angle en A donné, le triangle est tracé avec cet angle.
    const aA = labs.A ? /^\s*(\d+(?:[.,]\d+)?)\s*°/.exec(labs.A) : null, al = aA ? +aA[1].replace(",", ".") : null;
    const [A, B, C] = al && al > 5 && al < 170 ? FIG.triPts(al, (180 - al) * 0.4, 30, 30, 260, 120) : [[30, 150], [290, 150], [120, 30]], Mb = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], Ma = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], Mc = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    let g = P([A, B, C]) + t(A[0] - 10, A[1] + 14, "A") + t(B[0] + 10, B[1] + 14, "B") + t(C[0], C[1] - 8, "C");
    if (kind === "medianes") {
      g += L(A[0], A[1], Ma[0], Ma[1], "f-line", 'stroke-dasharray="4 4"') + L(B[0], B[1], Mb[0], Mb[1], "f-line", 'stroke-dasharray="4 4"') + L(C[0], C[1], Mc[0], Mc[1], "f-line", 'stroke-dasharray="4 4"');
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
      g += '<circle cx="' + G[0] + '" cy="' + G[1] + '" r="4" class="f-dot"/>' + t(G[0] + 8, G[1] - 6, "G", "f-txt", "start") + t(Mc[0], Mc[1] + 16, "M");
      if (labs.m) g += t((C[0] + Mc[0]) / 2 - 8, (C[1] + Mc[1]) / 2, labs.m, "f-accent f-txt", "end", 12);
    } else {
      const a = Math.hypot(B[0] - A[0], B[1] - A[1]), b = Math.hypot(C[0] - A[0], C[1] - A[1]), c = Math.hypot(B[0] - C[0], B[1] - C[1]);
      const I = [(c * A[0] + b * B[0] + a * C[0]) / (a + b + c), (c * A[1] + b * B[1] + a * C[1]) / (a + b + c)];
      g += L(B[0], B[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"') + L(C[0], C[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"') + L(A[0], A[1], I[0], I[1], "f-line", 'stroke-dasharray="4 4"');
      g += '<circle cx="' + I[0] + '" cy="' + I[1] + '" r="4" class="f-dot"/>' + t(I[0], I[1] + 18, "I");
      if (labs.A) { const r = al ? (al * Math.PI) / 720 : 0.1; g += (al ? FIG.arcMark(A, B, C, 20) : "") + (al > 60 ? t((A[0] - 8).toFixed(1), (A[1] - 12).toFixed(1), labs.A, "f-accent f-txt", "end") : t((A[0] + 44 * Math.cos(r)).toFixed(1), (A[1] - 44 * Math.sin(r) + 4).toFixed(1), labs.A, "f-accent f-txt", "start")); }
    }
    return svg(320, 176, g, "droites remarquables");
  };
})();

// ---------- Générateurs ----------
Object.assign(GEN, {
  // ===== CO 9e =====
  decim(d) {
    if (d === 1) {
      const n0 = R.int(1000, 99999); if (n0 % 10 === 0 || n0 % 100 < 10) return GEN.decim(1);
      const v = n0 / 1000, k = R.pick([1, 2]), r = Math.round(v * 10 ** k) / 10 ** k;
      return { q: "Arrondis " + M(dec(v)) + " au " + (k === 1 ? "dixième" : "centième") + ".", spec: { kind: "value", value: r }, sol: "On regarde le chiffre suivant : " + M(dec(v) + " \\approx " + dec(r)) + "." };
    }
    if (d === 2) {
      const a = R.int(11, 99) / 10, b = R.int(11, 49) / 10, op = R.pick(["\\cdot", ":"]);
      if (op === ":") { const q = R.int(11, 99) / 10; return { q: "Calcule sans calculatrice : " + M(dec(q * b) + " : " + dec(b)) + ".", spec: { kind: "value", value: q }, sol: M(dec(q * b) + " : " + dec(b) + " = " + dec(q)) + " (on peut multiplier les deux nombres par 10)." }; }
      return { q: "Calcule sans calculatrice : " + M(dec(a) + " \\cdot " + dec(b)) + ".", spec: { kind: "value", value: +(a * b).toFixed(4) }, sol: M(Math.round(a * 10) + " \\cdot " + Math.round(b * 10) + " = " + Math.round(a * 10) * Math.round(b * 10)) + ", puis 2 chiffres après la virgule : " + M(dec(+(a * b).toFixed(4))) + "." };
    }
    const n1 = R.int(2, 5), p1 = R.int(115, 395) / 100, n2 = R.int(2, 4), p2 = R.int(45, 180) / 100, tot = +(n1 * p1 + n2 * p2).toFixed(2), billet = tot < 20 ? 20 : 50;
    return { q: "Tu achètes " + M(n1) + " cahiers à " + M(dec(p1)) + " CHF et " + M(n2) + " stylos à " + M(dec(p2)) + " CHF. Tu paies avec un billet de " + M(billet) + " CHF. Combien te rend-on (en CHF) ?", spec: { kind: "value", value: +(billet - tot).toFixed(2) }, sol: M(n1 + " \\cdot " + dec(p1) + " + " + n2 + " \\cdot " + dec(p2) + " = " + dec(tot)) + " ; " + M(billet + " - " + dec(tot) + " = " + dec(+(billet - tot).toFixed(2))) + " CHF." };
  },

  unites(d) {
    if (d === 1) {
      const c = R.pick([["km", "m", 1000], ["m", "cm", 100], ["kg", "g", 1000], ["m", "mm", 1000], ["t", "kg", 1000], ["cm", "mm", 10]]), v = R.int(12, 950) / 100, rev = R.rand() < 0.5;
      if (rev) return { q: "Convertis " + M(dec(v * c[2]) + "\\ \\text{" + c[1] + "}") + " en " + c[0] + ".", spec: { kind: "value", value: v }, sol: M(dec(v * c[2]) + " : " + c[2] + " = " + dec(v)) + " " + c[0] + "." };
      return { q: "Convertis " + M(dec(v) + "\\ \\text{" + c[0] + "}") + " en " + c[1] + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: M("1\\ \\text{" + c[0] + "} = " + c[2] + "\\ \\text{" + c[1] + "}") + " : " + M(dec(v) + " \\cdot " + c[2] + " = " + nb(v * c[2])) + "." };
    }
    if (d === 2) {
      const c = R.pick([["m^2", "cm^2", 10000], ["dm^2", "cm^2", 100], ["km^2", "m^2", 1000000], ["ha", "m^2", 10000], ["m^2", "dm^2", 100]]), v = R.int(2, 95) / 10;
      return { q: "Convertis " + M(dec(v) + "\\ \\text{" + c[0].replace("^2", "") + "}" + (c[0].includes("^2") ? "^2" : "")) + " en " + M("\\text{" + c[1].replace("^2", "") + "}^2") + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: M("1\\ \\text{" + c[0].replace("^2", "") + "}" + (c[0].includes("^2") ? "^2" : "") + " = " + nb(c[2]) + "\\ \\text{" + c[1].replace("^2", "") + "}^2") + " : " + M(dec(v) + " \\cdot " + nb(c[2]) + " = " + nb(v * c[2])) + "." };
    }
    const c = R.pick([["m^3", "L", 1000], ["dm^3", "mL", 1000], ["cm^3", "L", 0.001], ["L", "cm^3", 1000], ["hL", "L", 100], ["m^3", "dm^3", 1000]]), v = c[2] < 1 ? 50 * R.int(3, 60) : R.int(2, 95) / 10;
    const U = (u) => (u.includes("^3") ? "\\text{" + u.replace("^3", "") + "}^3" : "\\text{" + u + "}");
    return { q: "Convertis " + M(dec(v) + "\\ " + U(c[0])) + " en " + M(U(c[1])) + ".", spec: { kind: "value", value: +(v * c[2]).toFixed(6) }, sol: "Rappel : " + M("1\\ \\text{dm}^3 = 1\\ \\text{L}") + ". " + M(nb(v) + "\\ " + U(c[0]) + " = " + nb(v * c[2]) + "\\ " + U(c[1])) + "." };
  },

  angtri(d) {
    if (d === 1) {
      const a = R.int(25, 80), b = R.int(25, 150 - a);
      return { fig: FIG.triAngles([a + "°", b + "°", "?"]), q: "Dans un triangle, deux angles mesurent " + M(a + "°") + " et " + M(b + "°") + ". Que mesure le troisième (en degrés) ?", spec: { kind: "value", value: 180 - a - b }, sol: "La somme des angles d'un triangle vaut " + M("180°") + " : " + M("180 - " + a + " - " + b + " = " + (180 - a - b)) + "°." };
    }
    if (d === 2) {
      const s = 2 * R.int(10, 70), base = (180 - s) / 2;
      if (R.rand() < 0.5) return { fig: FIG.triAngles(["?", "?", s + "°"]), q: "Un triangle " + M("ABC") + " est isocèle en " + M("C") + " et " + M("\\widehat{C} = " + s + "°") + ". Que mesure " + M("\\widehat{A}") + " (en degrés) ?", spec: { kind: "value", value: base }, sol: "Les deux angles à la base sont égaux : " + M("\\frac{180 - " + s + "}{2} = " + base) + "°." };
      return { fig: FIG.triAngles([base + "°", "", "?"]), q: "Un triangle " + M("ABC") + " est isocèle en " + M("C") + " et " + M("\\widehat{A} = " + base + "°") + ". Que mesure l'angle au sommet " + M("\\widehat{C}") + " (en degrés) ?", spec: { kind: "value", value: s }, sol: M("\\widehat{B} = \\widehat{A} = " + base + "°") + " ; " + M("\\widehat{C} = 180 - 2 \\cdot " + base + " = " + s) + "°." };
    }
    const a = R.int(60, 120), b = R.int(50, 120), c = R.int(50, 120), x = 360 - a - b - c;
    if (x < 30 || x > 170) return GEN.angtri(3);
    return { fig: FIG.quadAngles([a + "°", b + "°", c + "°", "?"]), q: "Un quadrilatère a trois angles de " + M(a + "°") + ", " + M(b + "°") + " et " + M(c + "°") + ". Que mesure le quatrième (en degrés) ?", spec: { kind: "value", value: x }, sol: "Un quadrilatère se découpe en deux triangles : somme " + M("360°") + ". " + M("360 - " + a + " - " + b + " - " + c + " = " + x) + "°." };
  },

  arith(d) {
    const g = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
    let p, q; do { p = R.int(2, 9); q = R.int(2, 9); } while (p === q || gcd(p, q) !== 1);
    if (d === 1) return { q: "Détermine le PGDC de " + M(g * p) + " et " + M(g * q) + ".", spec: { kind: "value", value: g }, traps: [TRAP(g * p * q, "Ça, c'est le PPMC (le plus petit multiple commun). Le PGDC est le plus grand nombre qui divise les deux."), TRAP(g * p * g * q, "C'est le produit des deux nombres. Le PGDC est un diviseur commun : il est plus petit que chacun d'eux.")], sol: M(g * p + " = " + g + " \\cdot " + p) + " et " + M(g * q + " = " + g + " \\cdot " + q) + " : PGDC " + M("= " + g) + ".", guide: pgdcGuide(g * p, g * q, g) };
    if (d === 2) return { q: "Détermine le PPMC de " + M(g * p) + " et " + M(g * q) + ".", spec: { kind: "value", value: g * p * q }, traps: [TRAP(g, "Ça, c'est le PGDC (le plus grand diviseur commun). Le PPMC est le plus petit multiple commun : il est plus grand que les deux nombres."), TRAP(g * p * g * q, "Le produit est bien un multiple commun, mais pas le plus petit : divise-le par le PGDC.")], sol: "PPMC " + M("= \\frac{" + g * p + " \\cdot " + g * q + "}{\\text{PGDC}} = \\frac{" + g * p * g * q + "}{" + g + "} = " + g * p * q) + ".",
      guide: [GS("D'abord le PGDC de " + M(g * p) + " et " + M(g * q) + " : ?", g, M(g * p + " = " + g + " \\cdot " + p) + ", " + M(g * q + " = " + g + " \\cdot " + q) + " : PGDC " + M("= " + g) + "."), GS("Le produit des deux nombres : " + M(g * p + " \\cdot " + g * q) + " = ?", g * p * g * q, M(g * p + " \\cdot " + g * q + " = " + g * p * g * q) + "."), GS("PPMC = produit ÷ PGDC. Combien ?", g * p * q, M(g * p * g * q + " : " + g + " = " + g * p * q) + ".")] };
    if (R.rand() < 0.5) {
      const a = R.pick([6, 8, 9, 10, 12, 15]), b = R.pick([4, 6, 10, 14, 16, 20]); if (a === b) return GEN.arith(3);
      const l = (a * b) / gcd(a, b);
      return { q: "Deux bus partent ensemble de la gare à 8 h. L'un repart toutes les " + M(a) + " minutes, l'autre toutes les " + M(b) + " minutes. Dans combien de minutes repartiront-ils de nouveau ensemble ?", spec: { kind: "value", value: l }, traps: [TRAP(a * b, "Le produit " + M(a + " \\cdot " + b) + " est un moment où ils repartent ensemble, mais pas le premier : cherche le PPMC."), ...(gcd(a, b) > 1 ? [TRAP(gcd(a, b), "C'est le PGDC. On cherche un nombre de minutes multiple des deux durées : le PPMC.")] : [])], sol: "C'est le PPMC de " + M(a) + " et " + M(b) + " : " + M(l) + " minutes.",
        guide: [GS("Ils repartent ensemble après un nombre de minutes multiple de " + M(a) + " et de " + M(b) + " : le plus petit, c'est le PPMC. D'abord le PGDC de " + M(a) + " et " + M(b) + " : ?", gcd(a, b), "PGDC " + M("= " + gcd(a, b)) + "."), GS("PPMC " + M("= \\frac{" + a + " \\cdot " + b + "}{" + gcd(a, b) + "}") + " = ?", l, M("\\frac{" + a * b + "}{" + gcd(a, b) + "} = " + l) + " minutes.")] };
    }
    return { fig: FIG.tiles(g * p, g * q, g * p + " cm", g * q + " cm"), q: "On veut paver un rectangle de " + M(g * p) + " cm sur " + M(g * q) + " cm avec des carrés tous identiques, les plus grands possible. Quel est le côté d'un carré (en cm) ?", spec: { kind: "value", value: g }, traps: [TRAP(g * p * q, "C'est le PPMC. Le côté du carré doit diviser les deux longueurs : c'est le PGDC.")], sol: "Le côté divise les deux longueurs et doit être le plus grand : PGDC " + M("= " + g) + " cm.", guide: pgdcGuide(g * p, g * q, g) };
  },

  diagr(d) {
    if (d === 1) {
      const n = R.pick([4, 5, 6]), xs = Array.from({ length: n }, () => R.int(2, 20)), sum = xs.reduce((a, b) => a + b, 0);
      if ((sum * 2) % n) return GEN.diagr(1);
      return { guide: [GS("Somme des valeurs ?", sum, M(xs.join(" + ") + " = " + sum) + "."), GS("Moyenne = somme ÷ nombre de valeurs (" + n + ") ?", sum / n, M(sum + " : " + n + " = " + dec(sum / n)) + ".")], q: "Calcule la moyenne de la série : " + M(xs.join(" ; ")) + ".", spec: { kind: "value", value: sum / n },
        traps: [TRAP(sum, "C'est la somme des valeurs. Pour la moyenne, divise-la par le nombre de valeurs (" + n + ")."), TRAP(((s) => n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2)([...xs].sort((x, y) => x - y)), "Ça, c'est la médiane (la valeur du milieu). La moyenne, c'est la somme des valeurs divisée par leur nombre.")], sol: M("\\frac{" + xs.join(" + ") + "}{" + n + "} = \\frac{" + sum + "}{" + n + "} = " + dec(sum / n)) + "." };
    }
    if (d === 2) {
      const tot = R.pick([20, 25, 40, 50, 80]), k = R.pick([2, 3, 4, 5, 6, 8, 10]), part = Math.round((tot * k) / 20);
      const ang = (part / tot) * 360;
      if (!Number.isInteger(ang)) return GEN.diagr(2);
      return { guide: [GS("Quelle fraction de la classe vient à vélo ? " + M(part + " : " + tot) + " = ?", part / tot, M("\\frac{" + part + "}{" + tot + "} = " + dec(part / tot)) + "."), GS("Angle = fraction · 360° ?", ang, M(dec(part / tot) + " \\cdot 360° = " + ang + "°") + ".")], q: (tot > 28 ? "Sur " + M(tot) + " élèves interrogés, " : "Dans une classe de " + M(tot) + " élèves, ") + M(part) + " viennent à vélo. Dans un diagramme circulaire, quel angle (en degrés) a le secteur « vélo » ?", spec: { kind: "value", value: ang }, traps: [TRAP((part / tot) * 100, "C'est le pourcentage. Le disque entier fait 360°, pas 100 : multiplie la fraction par 360°.")], sol: M("\\frac{" + part + "}{" + tot + "} \\cdot 360° = " + ang + "°") + "." };
    }
    const notes = [4, 4.5, 5, 5.5, 6], eff = notes.map(() => R.int(1, 6));
    const n = eff.reduce((a, b) => a + b, 0); if (n < 8) return GEN.diagr(3);
    const s = notes.reduce((a, v, i) => a + v * eff[i], 0), m = Math.round((Math.round(2 * s) * 50) / n) / 100; /* 26.11 (recalcul) : moyenne arrondie au centième en calcul exact (104,5 : 20 = 5,225 → 5,23 ; toFixed donnait 5,22 et les deux étaient acceptés) */
    return { guide: [GS("Nombre d'élèves ?", n, M(eff.join(" + ") + " = " + n) + "."), GS("Somme pondérée (chaque note · son effectif) ?", s, M(notes.map((v, i) => dec(v) + " \\cdot " + eff[i]).join(" + ") + " = " + dec(s)) + "."), GS("Moyenne au centième ?", m, M(dec(s) + " : " + n + " \\approx " + dec(m.toFixed(2))) + ".", 0.01)], q: "Notes d'un test : " + notes.map((v, i) => M(dec(v)) + " (" + eff[i] + " élève" + (eff[i] > 1 ? "s" : "") + ")").join(", ") + ". Calcule la moyenne de la classe, au centième.", spec: { kind: "value", value: m, round: 0.01 }, traps: [TRAP(5, "Tu as fait la moyenne des 5 notes sans tenir compte du nombre d'élèves : chaque note compte autant de fois que son effectif."), TRAP(s / 5, "Tu as divisé par 5 (le nombre de notes différentes). Il faut diviser par le nombre d'élèves : " + n + ".")], sol: "Somme pondérée " + M(dec(s)) + " pour " + M(n) + " élèves : " + M(dec(s) + " : " + n + " \\approx " + dec(m.toFixed(2))) + "." };
  },

  aires(d) {
    if (d === 1) {
      const b = R.int(3, 15), h = 2 * R.int(2, 8);
      if (R.rand() < 0.5) return { fig: FIG.triangleFig(b + " cm", h + " cm"), q: "Calcule l'aire d'un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: (b * h) / 2 }, sol: M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm²." };
      const L = R.int(4, 15), l = R.int(2, 9);
      return { fig: FIG.rectFig(L, l, L + " cm", l + " cm"), q: "Calcule le périmètre d'un rectangle de " + M(L) + " cm sur " + M(l) + " cm (en cm).", spec: { kind: "value", value: 2 * (L + l) }, sol: M("2 \\cdot (" + L + " + " + l + ") = " + 2 * (L + l)) + " cm." };
    }
    if (d === 2) {
      const B = R.int(6, 14), b = R.int(2, B - 2), h = 2 * R.int(2, 6);
      if (R.rand() < 0.5) return { fig: FIG.trapezoid(B + " cm", b + " cm", h + " cm"), q: "Calcule l'aire d'un trapèze de bases " + M(B) + " cm et " + M(b) + " cm, de hauteur " + M(h) + " cm (en cm²).", spec: { kind: "value", value: ((B + b) * h) / 2 }, sol: M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = " + ((B + b) * h) / 2) + " cm²." };
      const d1 = 2 * R.int(2, 8), d2 = R.int(3, 12);
      return { q: "Calcule l'aire d'un losange dont les diagonales mesurent " + M(d1) + " cm et " + M(d2) + " cm (en cm²).", spec: { kind: "value", value: (d1 * d2) / 2 }, sol: "Le losange se découpe en 4 triangles rectangles : " + M("\\frac{" + d1 + " \\cdot " + d2 + "}{2} = " + (d1 * d2) / 2) + " cm²." };
    }
    const A = 2 * R.int(6, 40), b = R.pick([4, 6, 8, 10, 12]);
    if (R.rand() < 0.5) return { fig: FIG.triangleFig(b + " cm", "h = ?"), q: "Un triangle a une aire de " + M(A) + " cm² et une base de " + M(b) + " cm. Calcule la hauteur correspondante (en cm).", spec: { kind: "value", value: (2 * A) / b }, sol: M("h = \\frac{2A}{b} = \\frac{" + 2 * A + "}{" + b + "} = " + ratT((2 * A) / b)) + " cm." };
    const L = R.int(6, 14), l = R.int(4, 9), c = R.int(2, Math.min(l, 5) - 1 || 2);
    if (c >= l || c >= L) return GEN.aires(3);
    return { fig: FIG.rectFig(L, l, L + " cm", l + " cm"), q: "Dans un rectangle de " + M(L) + " cm sur " + M(l) + " cm, on découpe un carré de côté " + M(c) + " cm dans un coin. Quelle est l'aire de la figure restante (en cm²) ?", spec: { kind: "value", value: L * l - c * c }, sol: M(L + " \\cdot " + l + " - " + c + "^2 = " + (L * l - c * c)) + " cm²." };
  },

  vitesse(d) {
    if (d === 1) {
      const v = 10 * R.int(3, 12), t = R.int(2, 5);
      return { q: "Une voiture parcourt " + M(v * t) + " km en " + M(t) + " h. Quelle est sa vitesse moyenne (en km/h) ?", spec: { kind: "value", value: v }, sol: M("v = \\frac{" + v * t + "}{" + t + "} = " + v) + " km/h." };
    }
    if (d === 2) {
      const v = R.pick([48, 72, 80, 90, 120]), mins = R.pick([15, 20, 30, 40, 45]), dist = (v * mins) / 60;
      return { q: "À " + M(v) + " km/h, combien de minutes faut-il pour parcourir " + M(dec(dist)) + " km ?", spec: { kind: "value", value: mins }, sol: M("t = \\frac{" + dec(dist) + "}{" + v + "}\\ \\text{h} = " + mins) + " min." };
    }
    const [v1, v2, dd] = R.pick([[40, 60, 120], [60, 120, 120], [30, 60, 60], [60, 90, 180], [40, 120, 120], [60, 40, 240], [90, 60, 180]]);
    const tt = dd / v1 + dd / v2, vm = (2 * dd) / tt;
    return { q: "Une voiture fait un aller de " + M(dd) + " km à " + M(v1) + " km/h et le retour à " + M(v2) + " km/h. Quelle est sa vitesse moyenne sur l'ensemble du trajet (en km/h) ?", spec: { kind: "value", value: vm }, sol: "Durée totale " + M(dec(dd / v1) + " + " + dec(dd / v2) + " = " + dec(tt)) + " h pour " + M(2 * dd) + " km : " + M("v = \\frac{" + 2 * dd + "}{" + dec(tt) + "} = " + ratT(vm)) + " km/h (et non la moyenne des deux vitesses)." };
  },

  // ===== CO 10e =====
  disque(d) {
    const r = R.int(2, 12);
    if (d === 1) return { fig: FIG.disk("r = " + r + " cm"), guide: [GS("Diamètre " + M("d = 2r") + " (en cm) ?", 2 * r, M("d = 2 \\cdot " + r + " = " + 2 * r) + " cm."), GS("Périmètre " + M("P = \\pi d") + " (au centième) ?", 2 * Math.PI * r, M("P = " + 2 * r + "\\pi \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm.", 0.01)], q: "Calcule le périmètre d'un cercle de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: 2 * Math.PI * r, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * r * r, "Ça, c'est l'aire " + M("\\pi r^2") + ". Le périmètre vaut " + M("2\\pi r") + "."), TRAP(Math.PI * r, "Le périmètre vaut " + M("2\\pi r") + " (ou " + M("\\pi \\cdot d") + ") : n'oublie pas le facteur 2.")], sol: M("P = 2\\pi r = " + 2 * r + "\\pi \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm." };
    if (d === 2) {
      if (R.rand() < 0.5) return { fig: FIG.disk("r = " + r + " cm"), guide: [GS(M("r^2") + " = ?", r * r, M(r + "^2 = " + r * r) + "."), GS("Aire " + M("A = \\pi r^2") + " (au centième) ?", Math.PI * r * r, M("A = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01)], q: "Calcule l'aire d'un disque de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, traps: [TRAP(2 * Math.PI * r, "Ça, c'est le périmètre " + M("2\\pi r") + ". L'aire vaut " + M("\\pi r^2") + "."), TRAP(Math.PI * 4 * r * r, "Tu as mis le diamètre au carré : l'aire vaut " + M("\\pi r^2") + ", avec le rayon.")], sol: M("A = \\pi r^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
      const D = 2 * r; return { fig: FIG.disk("d = " + D + " cm"), guide: [GS("Rayon (la moitié du diamètre, en cm) ?", r, M("r = " + D + " : 2 = " + r) + " cm."), GS(M("r^2") + " = ?", r * r, M(r + "^2 = " + r * r) + "."), GS("Aire " + M("A = \\pi r^2") + " (au centième) ?", Math.PI * r * r, M("A = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01)], q: "Un disque a un diamètre de " + M(D) + " cm. Calcule son aire (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * D * D, "Tu as pris le diamètre comme rayon. Le rayon est la moitié : " + M("r = " + D + " : 2 = " + r) + " cm."), TRAP(Math.PI * D, "Ça, c'est le périmètre " + M("\\pi \\cdot d") + ". L'aire vaut " + M("\\pi r^2") + ".")], sol: "Rayon " + M(r) + " cm ; " + M("A = \\pi \\cdot " + r + "^2 = " + r * r + "\\pi \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm²." };
    }
    const a = R.pick([30, 45, 60, 72, 90, 120, 135, 150, 240]);
    if (R.rand() < 0.5) return { fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Aire du disque entier (au centième) ?", Math.PI * r * r, M("\\pi \\cdot " + r + "^2 \\approx " + dec((Math.PI * r * r).toFixed(2))) + " cm².", 0.01), GS("Le secteur est quelle fraction du disque ? " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M("\\frac{" + a + "}{360} = " + ratT(a / 360)) + "."), GS("Aire du secteur (au centième) ?", (Math.PI * r * r * a) / 360, M(ratT((r * r * a) / 360) + "\\pi \\approx " + dec(((Math.PI * r * r * a) / 360).toFixed(2))) + " cm².", 0.01)], q: "Calcule l'aire d'un secteur circulaire de rayon " + M(r) + " cm et d'angle " + M(a + "°") + " (au centième, en cm²).", spec: { kind: "value", value: (Math.PI * r * r * a) / 360, round: 0.01, exactOk: true }, traps: [TRAP(Math.PI * r * r, "C'est l'aire du disque entier. Le secteur n'en est qu'une part : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TRAP((2 * Math.PI * r * a) / 360, "Ça, c'est la longueur de l'arc (avec " + M("2\\pi r") + "). Pour l'aire, on part de " + M("\\pi r^2") + ".")], sol: M("A = \\pi r^2 \\cdot \\frac{" + a + "}{360} = " + ratT((r * r * a) / 360) + "\\pi \\approx " + dec(((Math.PI * r * r * a) / 360).toFixed(2))) + " cm²." };
    return { fig: FIG.sector("r = " + r, a, a + "°"), guide: [GS("Périmètre du cercle entier (au centième) ?", 2 * Math.PI * r, M("2\\pi \\cdot " + r + " \\approx " + dec((2 * Math.PI * r).toFixed(2))) + " cm.", 0.01), GS("L'arc est quelle fraction du cercle ? " + M("\\frac{" + a + "}{360}") + " = ?", a / 360, M("\\frac{" + a + "}{360} = " + ratT(a / 360)) + "."), GS("Longueur de l'arc (au centième) ?", (2 * Math.PI * r * a) / 360, M(ratT((2 * r * a) / 360) + "\\pi \\approx " + dec(((2 * Math.PI * r * a) / 360).toFixed(2))) + " cm.", 0.01)], q: "Calcule la longueur de l'arc d'un secteur de rayon " + M(r) + " cm et d'angle " + M(a + "°") + " (au centième, en cm).", spec: { kind: "value", value: (2 * Math.PI * r * a) / 360, round: 0.01, exactOk: true }, traps: [TRAP(2 * Math.PI * r, "C'est le périmètre du cercle entier. L'arc n'en est qu'une part : multiplie par " + M("\\frac{" + a + "}{360}") + "."), TRAP((Math.PI * r * r * a) / 360, "Ça, c'est l'aire du secteur (avec " + M("\\pi r^2") + "). Pour l'arc, on part du périmètre " + M("2\\pi r") + ".")], sol: M("\\ell = 2\\pi r \\cdot \\frac{" + a + "}{360} = " + ratT((2 * r * a) / 360) + "\\pi \\approx " + dec(((2 * Math.PI * r * a) / 360).toFixed(2))) + " cm." };
  },

  vol(d) {
    if (d === 1) {
      const a = R.int(2, 12), b = R.int(2, 9), c = R.int(2, 9);
      if (R.rand() < 0.3) return { fig: FIG.cube(a + " cm"), q: "Calcule le volume d'un cube d'arête " + M(a) + " cm (en cm³).", spec: { kind: "value", value: a ** 3 }, sol: M("V = " + a + "^3 = " + a ** 3) + " cm³." };
      return { fig: FIG.box(a + " cm", b + " cm", c + " cm"), q: "Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", spec: { kind: "value", value: a * b * c }, sol: M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³." };
    }
    if (d === 2) {
      const b = 2 * R.int(2, 7), h = R.int(3, 9), H = R.int(4, 15);
      return { fig: FIG.prism(b + " cm", h + " cm", H + " cm"), q: "Un prisme droit a pour base un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm. Sa hauteur (longueur du prisme) est " + M(H) + " cm. Calcule son volume (en cm³).", spec: { kind: "value", value: (b * h * H) / 2 }, sol: "Aire de la base " + M("\\frac{" + b + " \\cdot " + h + "}{2} = " + (b * h) / 2) + " cm² ; " + M("V = " + (b * h) / 2 + " \\cdot " + H + " = " + (b * h * H) / 2) + " cm³." };
    }
    const r = R.int(2, 9), h = R.int(3, 20);
    if (R.rand() < 0.5) return { fig: FIG.cylinder("r = " + r, "h = " + h), q: "Calcule le volume d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: Math.PI * r * r * h, round: 0.01, exactOk: true }, sol: M("V = \\pi r^2 h = " + r * r * h + "\\pi \\approx " + dec((Math.PI * r * r * h).toFixed(2))) + " cm³." };
    const L = R.int(2, 9);
    return { fig: FIG.cylinder("r = " + r + " cm", "h = ?"), q: "Un cylindre de rayon " + M(r) + " cm contient " + M(dec(L)) + " L. Quelle est sa hauteur, en cm, au dixième ?", spec: { kind: "value", value: (L * 1000) / (Math.PI * r * r), round: 0.1 }, sol: M(dec(L) + "\\ \\text{L} = " + L * 1000 + "\\ \\text{cm}^3") + " ; " + M("h = \\frac{" + L * 1000 + "}{\\pi \\cdot " + r * r + "} \\approx " + dec(((L * 1000) / (Math.PI * r * r)).toFixed(1))) + " cm." };
  },

  polyreg(d) {
    const n = R.pick([5, 6, 8, 9, 10, 12]);
    if (d === 1) return { fig: FIG.regPoly(n, "?"), guide: [GS("Les " + n + " angles au centre font le tour complet : combien de degrés en tout ?", 360, "360°."), GS("Un angle au centre : " + M("360 : " + n) + " = ?", 360 / n, M(dec(360 / n) + "°") + ".")], q: "Quelle est la mesure de l'angle au centre d'un polygone régulier à " + M(n) + " côtés (en degrés) ?", spec: { kind: "value", value: 360 / n }, traps: [TRAP(((n - 2) * 180) / n, "Ça, c'est l'angle intérieur (entre deux côtés). L'angle au centre a son sommet au centre : " + M("360° : " + n) + "."), TRAP(180 / n, "Les " + n + " angles au centre font un tour complet : 360°, pas 180°.")], sol: M("\\frac{360°}{" + n + "} = " + dec(360 / n) + "°") + "." };
    if (d === 2) return { fig: FIG.regPoly(n, "?", true), guide: [GS("Somme des angles intérieurs " + M("(n - 2) \\cdot 180°") + " = ?", (n - 2) * 180, M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + "."), GS("Un angle : " + M((n - 2) * 180 + " : " + n) + " = ?", ((n - 2) * 180) / n, M(dec(((n - 2) * 180) / n) + "°") + ".")], q: "Quelle est la mesure d'un angle intérieur d'un polygone régulier à " + M(n) + " côtés (l'angle entre deux côtés voisins, marqué sur la figure), en degrés ?", spec: { kind: "value", value: ((n - 2) * 180) / n }, sol: "Somme des angles : " + M("(" + n + " - 2) \\cdot 180° = " + (n - 2) * 180 + "°") + " ; un angle : " + M(dec(((n - 2) * 180) / n) + "°") + ".",
      /* 24.11 (retour testeur : 40° pour l'ennéagone, sans message) : erreurs fréquentes */
      traps: [TRAP(360 / n, "C'est l'angle au centre (ou l'angle extérieur) : 360° ÷ " + n + ". L'angle intérieur vaut 180° − " + dec(360 / n) + "°."), TRAP((n - 2) * 180, "C'est la somme de tous les angles ; divise-la par " + n + ".")] };
    const m = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), a = ((m - 2) * 180) / m;
    return { guide: [GS("Angle au centre = 180° − angle intérieur = ?", 180 - a, M("180° - " + dec(a) + "° = " + dec(180 - a) + "°") + "."), GS("Nombre de côtés = " + M("360 : " + dec(180 - a)) + " = ?", m, M(m) + ".")], q: "Un angle intérieur d'un polygone régulier mesure " + M(dec(a) + "°") + ". Combien le polygone a-t-il de côtés ?", spec: { kind: "value", value: m }, traps: [TRAP(+(180 - a).toFixed(6), "Ça, c'est l'angle au centre (ou extérieur). Le nombre de côtés vaut 360° divisé par cet angle."), TRAP(+(360 / a).toFixed(6), "Tu as divisé 360° par l'angle intérieur. Il faut diviser par l'angle au centre : 180° − " + dec(a) + "°.")], sol: "L'angle au centre vaut " + M("180° - " + dec(a) + "° = " + dec(180 - a) + "°") + " ; " + M("n = \\frac{360}{" + dec(180 - a) + "} = " + m) + "." };
  },

  // ===== CO 11e =====
  volcone(d) {
    if (d === 1) {
      const c = R.int(2, 9), h = 3 * R.int(1, 5);
      return { fig: FIG.pyramid(c + " cm", "h = " + h), q: "Calcule le volume d'une pyramide à base carrée de côté " + M(c) + " cm et de hauteur " + M(h) + " cm (en cm³).", spec: { kind: "value", value: (c * c * h) / 3 }, sol: M("V = \\frac{1}{3} \\cdot " + c + "^2 \\cdot " + h + " = " + (c * c * h) / 3) + " cm³." };
    }
    if (d === 2) {
      const r = R.int(1, 8), h = 3 * R.int(1, 5);
      if (R.rand() < 0.5) return { fig: FIG.cone("r = " + r, "h = " + h), q: "Calcule le volume d'un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01, exactOk: true }, sol: M("V = \\frac{1}{3}\\pi r^2 h = " + (r * r * h) / 3 + "\\pi \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
      return { fig: FIG.sphere("r = " + r), q: "Calcule le volume d'une boule de rayon " + M(r) + " cm (valeur exacte avec π, ou au centième).", spec: { kind: "value", value: (4 / 3) * Math.PI * r ** 3, round: 0.01, exactOk: true }, sol: M("V = \\frac{4}{3}\\pi r^3 = " + ratT((4 * r ** 3) / 3) + "\\pi \\approx " + dec(((4 / 3) * Math.PI * r ** 3).toFixed(2))) + " cm³." };
    }
    if (R.rand() < 0.5) {
      const r = R.int(3, 9), g = r + R.int(2, 6), h = Math.sqrt(g * g - r * r);
      return { fig: FIG.cone("r = " + r, "g = " + g), q: "Un cône a un rayon de " + M(r) + " cm et une génératrice de " + M(g) + " cm. Calcule son volume, au centième (en cm³).", spec: { kind: "value", value: (Math.PI * r * r * h) / 3, round: 0.01 }, sol: "Hauteur par Pythagore : " + M("h = \\sqrt{" + g + "^2 - " + r + "^2} = \\sqrt{" + (g * g - r * r) + "}") + " ; " + M("V = \\frac{1}{3}\\pi \\cdot " + r * r + " \\cdot h \\approx " + dec(((Math.PI * r * r * h) / 3).toFixed(2))) + " cm³." };
    }
    const r = R.int(2, 6), h = R.int(4, 12), hc = 3 * R.int(1, 3);
    const v = Math.PI * r * r * h + (Math.PI * r * r * hc) / 3;
    return { fig: FIG.cylinder("r = " + r, "h = " + h), q: "Une fusée est formée d'un cylindre (rayon " + M(r) + " cm, hauteur " + M(h) + " cm) surmonté d'un cône de même rayon et de hauteur " + M(hc) + " cm. Calcule son volume total, au centième (en cm³).", spec: { kind: "value", value: v, round: 0.01, exactOk: true }, sol: M(r * r * h + "\\pi + " + (r * r * hc) / 3 + "\\pi = " + (r * r * h + (r * r * hc) / 3) + "\\pi \\approx " + dec(v.toFixed(2))) + " cm³." };
  },

  gquot(d) {
    if (d === 1) {
      if (R.rand() < 0.5) { const v = 18 * R.int(1, 7); return { q: "Convertis " + M(v) + " km/h en m/s.", spec: { kind: "value", value: v / 3.6 }, sol: M("1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}") + " : " + M(v + " : 3{,}6 = " + dec(v / 3.6)) + " m/s." }; }
      const v = 5 * R.int(1, 8); return { q: "Convertis " + M(v) + " m/s en km/h.", spec: { kind: "value", value: v * 3.6 }, sol: M(v + " \\cdot 3{,}6 = " + dec(v * 3.6)) + " km/h." };
    }
    if (d === 2) {
      const m = R.pick([[2.7, "d'aluminium", "de l'aluminium"], [7.9, "de fer", "du fer"], [11.3, "de plomb", "du plomb"], [0.9, "de glace", "de la glace"], [19.3, "d'or", "de l'or"]]), V = R.int(5, 80);
      if (R.rand() < 0.5) return { fig: FIG.box("", "", ""), q: "Un bloc " + m[1] + " a un volume de " + M(V) + " cm³ et une masse de " + M(dec(+(m[0] * V).toFixed(2))) + " g. Calcule sa masse volumique (en g/cm³).", spec: { kind: "value", value: m[0] }, sol: M("\\rho = \\frac{m}{V} = \\frac{" + dec(+(m[0] * V).toFixed(2)) + "}{" + V + "} = " + dec(m[0])) + " g/cm³." };
      return { fig: FIG.box("", "", ""), q: "La masse volumique " + m[2] + " est " + M(dec(m[0])) + " g/cm³. Quelle est la masse d'un bloc de " + M(V) + " cm³ (en g) ?", spec: { kind: "value", value: +(m[0] * V).toFixed(4) }, sol: M("m = \\rho \\cdot V = " + dec(m[0]) + " \\cdot " + V + " = " + dec(+(m[0] * V).toFixed(4))) + " g." };
    }
    const q = R.pick([5, 8, 10, 12, 15, 20, 25]), V = R.int(2, 9) * 60;
    return { q: "Un robinet a un débit de " + M(q) + " L/min. Combien de minutes faut-il pour remplir une cuve de " + M(dec(V / 1000)) + " m³ ?", spec: { kind: "value", value: V / q }, sol: M(dec(V / 1000) + "\\ \\text{m}^3 = " + V + "\\ \\text{L}") + " ; " + M("t = \\frac{" + V + "}{" + q + "} = " + dec(V / q)) + " min." };
  },

  formule(d) {
    const F = d === 1
      ? R.pick([
          { f: "v = \\frac{d}{t}", ask: "d", ans: "v*t", sol: "On multiplie par " + M("t") + " : " + M("d = v \\cdot t") },
          { f: "P = 4c", ask: "c", ans: "P/4", sol: M("c = \\frac{P}{4}") },
          { f: "U = R \\cdot I", ask: "I", ans: "U/R", sol: M("I = \\frac{U}{R}") },
          { f: "y = 3x + b", ask: "b", ans: "y - 3x", sol: M("b = y - 3x") },
          { f: "F = m \\cdot a", ask: "a", ans: "F/m", sol: "On divise par " + M("m") + " : " + M("a = \\frac{F}{m}") },
          { f: "p = \\frac{F}{S}", ask: "F", ans: "p*S", sol: "On multiplie par " + M("S") + " : " + M("F = p \\cdot S") },
          { f: "E = m \\cdot g \\cdot h", ask: "h", ans: "E/(m*g)", sol: "On divise par " + M("m \\cdot g") + " : " + M("h = \\frac{E}{m g}") },
          { f: "P = a + b + c", ask: "c", ans: "P - a - b", sol: M("c = P - a - b") },
        ])
      : d === 2
      ? R.pick([
          { f: "A = \\frac{b \\cdot h}{2}", ask: "h", ans: "2A/b", sol: "On multiplie par 2 puis on divise par " + M("b") + " : " + M("h = \\frac{2A}{b}") },
          { f: "P = 2(x + y)", ask: "y", ans: "P/2 - x", sol: M("\\frac{P}{2} = x + y") + " donc " + M("y = \\frac{P}{2} - x") },
          { f: "v = \\frac{d}{t}", ask: "t", ans: "d/v", sol: M("t = \\frac{d}{v}") },
          { f: "y = mx + h", ask: "m", ans: "(y - h)/x", sol: M("mx = y - h") + " donc " + M("m = \\frac{y - h}{x}") },
          { f: "C = 2\\pi r", ask: "r", ans: "C/(2*pi)", sol: "On divise par " + M("2\\pi") + " : " + M("r = \\frac{C}{2\\pi}") },
          { f: "M = \\frac{a + b}{2}", ask: "b", ans: "2M - a", sol: M("2M = a + b") + " donc " + M("b = 2M - a") },
          { f: "y = \\frac{k}{x}", ask: "x", ans: "k/y", sol: M("xy = k") + " donc " + M("x = \\frac{k}{y}") },
          { f: "V = a \\cdot b \\cdot c", ask: "c", ans: "V/(a*b)", sol: M("c = \\frac{V}{a b}") },
        ])
      : R.pick([
          { f: "V = \\frac{1}{3}\\pi r^2 h", ask: "h", ans: "3V/(pi*r^2)", sol: M("h = \\frac{3V}{\\pi r^2}") },
          { f: "A = \\pi r^2", ask: "r", ans: "sqrt(A/pi)", sol: M("r^2 = \\frac{A}{\\pi}") + " donc " + M("r = \\sqrt{\\frac{A}{\\pi}}") + " (un rayon est positif)" },
          { f: "A = \\frac{(c + b) \\cdot h}{2}", ask: "b", ans: "2A/h - c", sol: M("c + b = \\frac{2A}{h}") + " donc " + M("b = \\frac{2A}{h} - c") },
          { f: "c^2 = a^2 + b^2", ask: "a", ans: "sqrt(c^2 - b^2)", sol: M("a = \\sqrt{c^2 - b^2}") + " (une longueur est positive)" },
          { f: "E = \\frac{1}{2} m v^2", ask: "v", ans: "sqrt(2E/m)", sol: M("v^2 = \\frac{2E}{m}") + " donc " + M("v = \\sqrt{\\frac{2E}{m}}") + " (une vitesse est positive)" },
          { f: "V = \\pi r^2 h", ask: "r", ans: "sqrt(V/(pi*h))", sol: M("r^2 = \\frac{V}{\\pi h}") + " donc " + M("r = \\sqrt{\\frac{V}{\\pi h}}") },
          { f: "A = \\frac{d \\cdot D}{2}", ask: "D", ans: "2A/d", sol: M("D = \\frac{2A}{d}") },
        ]);
    return { q: "Dans la formule " + M(F.f) + ", exprime " + M(F.ask) + " en fonction des autres lettres. (Écris par exemple « " + F.ask + " = … » ou seulement l'expression ; pour π, utilise la touche π, pour une racine la touche √.)", spec: { kind: "expr", expr: F.ans, pos: true }, canon: F.ans, sol: F.sol + "." };
  },

  simil(d) {
    const k = R.pick([1.5, 2, 2.5, 3, 4]);
    if (d === 1) {
      const a = R.int(2, 8), b = R.int(3, 9), c = R.int(3, 9);
      return { fig: FIG.simTri([a, b, c].map((v) => v + ""), [dec(a * k), "?", ""]), q: "Deux triangles sont semblables. Les côtés du petit mesurent " + M(a) + ", " + M(b) + " et " + M(c) + " cm. Le côté du grand qui correspond à " + M(a) + " cm mesure " + M(dec(a * k)) + " cm. Combien mesure le côté du grand qui correspond à " + M(b) + " cm ?", spec: { kind: "value", value: b * k }, sol: "Rapport " + M("k = \\frac{" + dec(a * k) + "}{" + a + "} = " + dec(k)) + " ; " + M(b + " \\cdot " + dec(k) + " = " + dec(b * k)) + " cm." };
    }
    if (d === 2) {
      const A = R.int(3, 20);
      return { q: "On agrandit une figure de rapport " + M(dec(k)) + ". Son aire était de " + M(A) + " cm². Quelle est la nouvelle aire (en cm²) ?", spec: { kind: "value", value: A * k * k }, sol: "Les aires sont multipliées par " + M("k^2 = " + dec(k * k)) + " : " + M(dec(A * k * k)) + " cm²." };
    }
    const kk = R.pick([2, 3, 4, 5]), A1 = R.int(2, 12);
    if (R.rand() < 0.5) return { q: "Deux figures semblables ont pour aires " + M(A1) + " cm² et " + M(A1 * kk * kk) + " cm². Le périmètre de la petite vaut " + M(A1 + 7) + " cm. Quel est le périmètre de la grande (en cm) ?", spec: { kind: "value", value: (A1 + 7) * kk }, sol: M("k^2 = \\frac{" + A1 * kk * kk + "}{" + A1 + "} = " + kk * kk) + " donc " + M("k = " + kk)+ " ; les longueurs sont multipliées par " + M(kk) + " : " + M((A1 + 7) * kk) + " cm." };
    return { fig: FIG.box("", "", ""), q: "Une maquette est à l'échelle " + M("1\\,:\\, " + kk * 10) + ". Le volume de la maquette est de " + M(A1) + " cm³. Quel est le volume réel, en litres ?", spec: { kind: "value", value: (A1 * (kk * 10) ** 3) / 1000 }, sol: "Les volumes sont multipliés par " + M("k^3 = " + (kk * 10) ** 3) + " : " + M(A1 * (kk * 10) ** 3 + "\\ \\text{cm}^3 = " + dec((A1 * (kk * 10) ** 3) / 1000) + "\\ \\text{L}") + "." };
  },

  proba(d) {
    if (d === 1) {
      const c = { rouges: R.int(2, 6), bleues: R.int(2, 6), vertes: R.int(1, 4) }, n = c.rouges + c.bleues + c.vertes, col = R.pick(["rouges", "bleues", "vertes"]);
      return { q: "Une urne contient " + M(c.rouges) + " boules rouges, " + M(c.bleues) + " bleues et " + M(c.vertes) + " vertes. On tire une boule au hasard. Quelle est la probabilité qu'elle soit " + col.slice(0, -1) + " ? (fraction acceptée)", spec: { kind: "value", value: c[col] / n }, sol: "Cas favorables sur cas possibles : " + M("\\frac{" + c[col] + "}{" + n + "}" + (gcd(c[col], n) > 1 ? " = " + frac(c[col], n) : "")) + "." };
    }
    if (d === 2) {
      const s = R.int(3, 11), cnt = 6 - Math.abs(7 - s);
      return { q: "On lance deux dés équilibrés et on additionne les points. Quelle est la probabilité d'obtenir " + M(s) + " ? (fraction acceptée)", spec: { kind: "value", value: cnt / 36 }, sol: "Tableau 6 × 6 : " + M(cnt) + " cases donnent " + M(s) + " sur 36, soit " + M(frac(cnt, 36)) + "." };
    }
    const r = R.int(3, 6), b = R.int(2, 5), n = r + b;
    return { q: "Une urne contient " + M(r) + " boules rouges et " + M(b) + " bleues. On tire au hasard deux boules sans remise. Quelle est la probabilité d'obtenir deux boules de la même couleur ? (fraction acceptée)", spec: { kind: "value", value: (r * (r - 1) + b * (b - 1)) / (n * (n - 1)) }, sol: "Arbre : " + M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} + \\frac{" + b + "}{" + n + "} \\cdot \\frac{" + (b - 1) + "}{" + (n - 1) + "} = " + frac(r * (r - 1) + b * (b - 1), n * (n - 1))) + "." };
  },

  probeq(d) {
    if (d === 1) {
      const n = R.int(5, 40), s = 3 * n + 3;
      return { q: "La somme de trois nombres entiers consécutifs vaut " + M(s) + ". Quel est le plus petit ?", spec: { kind: "value", value: n }, sol: M("n + (n + 1) + (n + 2) = " + s + " \\iff 3n + 3 = " + s + " \\iff n = " + n) + "." };
    }
    if (d === 2) {
      if (R.rand() < 0.5) {
        const k = 3 * R.int(4, 40), n = (5 * k) / 3;
        return { q: "Une personne possède une somme en pièces de 2 francs. Elle l'échange contre des pièces de 5 francs et a alors " + M(k) + " pièces de moins. Quelle somme possède-t-elle (en francs) ?", spec: { kind: "value", value: 2 * n }, sol: M("n") + " pièces de 2 : " + M("2n = 5(n - " + k + ") \\iff 3n = " + 5 * k + " \\iff n = " + n) + " ; somme " + M(2 * n) + " francs." };
      }
      const a = R.int(8, 16), age = R.int(30, 45), y = R.int(3, 12); // dans y ans, le parent aura le double de l'âge de l'enfant
      const e = age + y - 2 * y; if (e <= 0 || (age + y) % 2) return GEN.probeq(2);
      const enf = (age + y) / 2 - y; if (enf < 1 || enf >= age) return GEN.probeq(2);
      return { q: "Un parent a " + M(age) + " ans et son enfant " + M("x") + " ans. Dans " + M(y) + " ans, le parent aura le double de l'âge de l'enfant. Quel âge a l'enfant aujourd'hui ?", spec: { kind: "value", value: enf }, sol: M(age + " + " + y + " = 2(x + " + y + ") \\iff x = " + enf) + "." };
    }
    // Niveau 3 : problèmes plus longs, toujours du 1er degré (le 2e degré est dans probeq2) — audit 13.11.
    const t3 = R.int(0, 2);
    if (t3 === 0) { const n = R.int(12, 40), x = R.int(3, n - 3), A = R.pick([12, 15, 18, 20, 24]), E = R.pick([5, 6, 8, 9, 10]), T = A * x + E * (n - x);
      return { q: "Un groupe de " + M(n) + " personnes visite un musée. Le billet adulte coûte " + M(A) + " CHF, le billet enfant " + M(E) + " CHF. Le groupe paie " + M(nb(T)) + " CHF en tout. Combien y a-t-il d'adultes ?", spec: { kind: "value", value: x },
        sol: M("x") + " adultes et " + M(n + " - x") + " enfants : " + M(A + "x + " + E + "(" + n + " - x) = " + T + " \\iff " + (A - E) + "x = " + (T - E * n) + " \\iff x = " + x) + "." }; }
    if (t3 === 1) { const v1 = R.pick([60, 70, 80, 90, 100]), v2 = R.pick([40, 50, 60, 80]), t = R.pick([1.5, 2, 2.5, 3]), D = (v1 + v2) * t;
      return { q: "Deux trains partent en même temps de deux villes distantes de " + M(D) + " km et roulent l'un vers l'autre, à " + M(v1) + " km/h et " + M(v2) + " km/h. Au bout de combien d'heures se croisent-ils ?", spec: { kind: "value", value: t },
        sol: "En " + M("t") + " heures, ils parcourent ensemble " + M("(" + v1 + " + " + v2 + ")t") + " km : " + M((v1 + v2) + "t = " + D + " \\iff t = " + dec(t)) + " h." }; }
    const l = R.int(3, 20), k = R.int(2, 9), P = 2 * (2 * l + k);
    return { fig: FIG.rectFig(l + k, l, "?", "?"), q: "Un rectangle a un périmètre de " + M(P) + " cm. Sa longueur dépasse sa largeur de " + M(k) + " cm. Quelle est sa largeur (en cm) ?", spec: { kind: "value", value: l },
      sol: "Largeur " + M("x") + ", longueur " + M("x + " + k) + " : " + M("2(x + x + " + k + ") = " + P + " \\iff 4x + " + 2 * k + " = " + P + " \\iff x = " + l) + " cm." };
  },

  // ===== Collège 1re =====
  polyop(d) {
    let cs, q, sol;
    if (d === 1) {
      const a = R.nz(-4, 4), b = R.nz(-7, 7), c = R.nz(-4, 4), e = R.nz(-7, 7);
      cs = pmul([a, b], [c, e]);
      q = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
      sol = "Double distributivité : " + M(poly(cs));
    } else if (d === 2) {
      const a = R.int(2, 5), b = R.nz(-6, 6), c = R.int(1, 4), e = R.int(1, 7);
      cs = padd(pmul([a, b], [a, b]), pscale(pmul([c, e], [c, -e]), -1));
      q = "(" + lin(a, b) + ")^2 - (" + lin(c, e) + ")(" + lin(c, -e) + ")";
      sol = M("(" + lin(a, b) + ")^2 = " + poly(pmul([a, b], [a, b]))) + " et " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ") = " + poly(pmul([c, e], [c, -e]))) + " ; on soustrait : " + M(poly(cs));
    } else {
      const a = R.pick([1, 2]), b = R.nz(-3, 3), p = R.nz(-4, 4), r = R.nz(-5, 5), s = R.nz(-5, 5);
      cs = padd(pmul(pmul([a, b], [a, b]), [a, b]), pscale(pmul([1, p], [1, 0, r]), -1));
      q = "(" + lin(a, b) + ")^3 - (" + lin(1, p) + ")(" + poly([1, 0, r]) + ")";
      sol = M("(" + lin(a, b) + ")^3 = " + poly(pmul(pmul([a, b], [a, b]), [a, b]))) + " ; " + M("(" + lin(1, p) + ")(" + poly([1, 0, r]) + ") = " + poly(pmul([1, p], [1, 0, r]))) + " ; différence : " + M(poly(ptrim(cs)));
      void s;
    }
    cs = ptrim(cs);
    return { q: "Développe et réduis : " + M(q) + ".", spec: { kind: "expr", expr: poly(cs), form: "expanded" }, canon: poly(cs), sol: sol + "." };
  },

  factor2(d) {
    let ex, fac, sol;
    if (d === 1) {
      if (R.rand() < 0.5) { const a = R.int(2, 6), k = R.int(1, 9); ex = poly([a, 0, -a * k * k]); fac = a + "(x - " + k + ")(x + " + k + ")"; sol = "Mise en évidence de " + M(a) + ", puis " + M("x^2 - " + k * k) + " (différence de carrés)"; }
      else { const a = R.int(2, 6), m = R.nz(-9, 9); ex = poly([a, a * m, 0]); fac = a + "x(" + lin(1, m) + ")"; sol = "Mise en évidence de " + M(a + "x"); }
    } else if (d === 2) {
      const p = R.nz(-7, 7), q = R.nz(-7, 7), a = R.pick([1, 1, 2, 3]);
      if (p === q || p === -q) return GEN.factor2(2);
      ex = poly(pscale(pmul([1, -p], [1, -q]), a));
      fac = (a > 1 ? a : "") + "(" + xm(p) + ")(" + xm(q) + ")";
      sol = (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q);
    } else {
      if (R.rand() < 0.5) {
        const p = R.nz(-5, 5), q = R.int(1, 5);
        if (Math.abs(p) === q) return GEN.factor2(3);
        ex = poly([1, p, -q * q, -p * q * q]);
        fac = "(" + lin(1, p) + ")(x - " + q + ")(x + " + q + ")";
        sol = "Groupements : " + M("x^2(" + lin(1, p) + ") - " + q * q + "(" + lin(1, p) + ") = (" + lin(1, p) + ")(x^2 - " + q * q + ")") + ", puis différence de carrés";
      } else {
        let a, b, c, e; do { a = R.int(2, 4); b = R.nz(-5, 5); c = R.int(1, 3); e = R.nz(-5, 5); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(e)) !== 1 || a * e === b * c);
        ex = poly(pmul([a, b], [c, e]));
        fac = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
        sol = "Trinôme : discriminant (ou méthode « produit-somme »), racines " + M(ratT(-b / a)) + " et " + M(ratT(-e / c));
      }
    }
    return { q: "Factorise au maximum dans " + M("\\mathbb{R}") + " : " + M(ex) + ".", spec: { kind: "expr", expr: fac, form: "product" }, canon: fac, sol: sol + " : " + M(fac.replace(/\*/g, "")) + "." };
  },

  sys2(d) {
    // Corrigé détaillé par combinaison (audit 13.11).
    const steps = (a, b, r1, c, e, r2, X, Y) => {
      const k = a * e - b * c, rhs = r1 * e - r2 * b;
      return "On multiplie la 1re équation par " + M(par(e)) + " et la 2e par " + M(par(b)) + ", puis on soustrait pour éliminer " + M("y") + " : " +
        M(k + "x = " + rhs) + ", donc " + M("x = " + ratT(X)) + ". On remplace dans la 1re : " + M((b === 1 ? "" : b === -1 ? "-" : b) + "y = " + r1 + " - " + par(a) + " \\cdot " + par(+X.toFixed(6)) + " = " + (r1 - a * X)) + ", donc " + M("y = " + ratT(Y)) + ". Solution : " + M("(" + ratT(X) + " ; " + ratT(Y) + ")") + ".";
    };
    const x = R.nz(-6, 8), y = R.nz(-6, 8);
    const term = (c, v) => (c === 1 ? v : c === -1 ? "-" + v : c + v);
    const row = (a, b, r) => term(a, "x") + (b < 0 ? " - " + term(-b, "y") : " + " + term(b, "y")) + " = " + r;
    if (d === 1) {
      let a, b, c, e; do { a = R.nz(-4, 4); b = R.nz(-4, 4); c = R.nz(-4, 4); e = R.nz(-4, 4); } while (a * e - b * c === 0 || (Math.abs(a) !== 1 && Math.abs(b) !== 1 && Math.abs(c) !== 1 && Math.abs(e) !== 1));
      return { q: "Résous le système " + M("\\begin{cases} " + row(a, b, a * x + b * y) + " \\\\ " + row(c, e, c * x + e * y) + " \\end{cases}") + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: steps(a, b, a * x + b * y, c, e, c * x + e * y, x, y) };
    }
    if (d === 2) {
      let a, b, c, e; do { a = R.nz(-7, 7); b = R.nz(-7, 7); c = R.nz(-7, 7); e = R.nz(-7, 7); } while (a * e - b * c === 0 || Math.abs(a) < 2 || Math.abs(b) < 2 || Math.abs(c) < 2 || Math.abs(e) < 2);
      const X = R.nz(-5, 5) / 2, Y = R.nz(-6, 6);
      const r1 = a * X + b * Y, r2 = c * X + e * Y;
      if (!Number.isInteger(r1) || !Number.isInteger(r2)) return GEN.sys2(2);
      return { q: "Résous le système " + M("\\begin{cases} " + row(a, b, r1) + " \\\\ " + row(c, e, r2) + " \\end{cases}") + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [X, Y] }, sol: steps(a, b, r1, c, e, r2, X, Y) };
    }
    const n1 = R.int(4, 9), n2 = n1 + R.int(3, 8), a = R.int(3, 9), b = 5 * R.int(2, 8);
    return { q: "Un cinéma propose un abonnement annuel fixe plus un prix réduit par film. Un client qui a vu " + M(n1) + " films a payé " + M(a * n1 + b) + " CHF ; un autre qui en a vu " + M(n2) + " a payé " + M(a * n2 + b) + " CHF. Donne le prix d'un film puis celui de l'abonnement : « prix ; abonnement ».", spec: { kind: "pair", values: [a, b] }, sol: M("\\begin{cases} " + n1 + "a + b = " + (a * n1 + b) + " \\\\ " + n2 + "a + b = " + (a * n2 + b) + " \\end{cases}") + " : soustraction, " + M((n2 - n1) + "a = " + a * (n2 - n1)) + ", donc " + M("a = " + a) + " CHF et " + M("b = " + b) + " CHF." };
  },

  sys3(d) {
    const x = R.nz(-4, 5), y = R.nz(-4, 5), z = R.nz(-4, 5);
    const T = (c, v, first) => (c === 0 ? "" : (first ? (c < 0 ? "-" : "") : c < 0 ? " - " : " + ") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + v);
    const row = (c) => { const s = T(c[0], "x", true) + T(c[1], "y", c[0] === 0) + T(c[2], "z", c[0] === 0 && c[1] === 0); return s + " = " + (c[0] * x + c[1] * y + c[2] * z); };
    const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    let m;
    if (d === 1) m = [[1, 1, 1], [0, 1, R.nz(-3, 3)], [0, 0, R.nz(-3, 3)]];
    else if (d === 2) { do m = [[1, R.int(-2, 2), R.int(-2, 2)], [R.int(-2, 3), R.nz(-2, 3), R.int(-2, 2)], [R.int(-2, 3), R.int(-2, 2), R.nz(-3, 3)]]; while (det(m) === 0); }
    else { do m = [0, 1, 2].map(() => [R.nz(-4, 4), R.nz(-4, 4), R.nz(-4, 4)]); while (det(m) === 0 || m.some((r) => r.every((v) => Math.abs(v) === 1))); }
    // Corrigé de Gauss détaillé (audit 13.11) : x éliminé de L2 et L3 avec L1, puis y, puis remontée.
    const gauss = (m, rhs, sol, names = ["x", "y", "z"]) => {
      const [A, B, C] = m.map((r, i) => r.concat([rhs[i]]));
      const lin2 = (r) => T(r[1], names[1], true) + T(r[2], names[2], r[1] === 0) + " = " + r[3];
      const comb = (r, p, f) => r.map((v, k) => p * v - f * A[k]);
      const B2 = comb(B, A[0], B[0]), C2 = comb(C, A[0], C[0]);
      const sB = B[0] === 0 ? "" : "L2 ← " + (A[0] === 1 ? "" : A[0]) + "L2 " + (B[0] < 0 ? "+ " + (B[0] === -1 ? "" : -B[0]) : "- " + (B[0] === 1 ? "" : B[0])) + "L1", sC = C[0] === 0 ? "" : "L3 ← " + (A[0] === 1 ? "" : A[0]) + "L3 " + (C[0] < 0 ? "+ " + (C[0] === -1 ? "" : -C[0]) : "- " + (C[0] === 1 ? "" : C[0])) + "L1";
      let t = "On élimine " + M(names[0]) + (sB || sC ? " (" + [sB, sC].filter(Boolean).join(", ") + ")" : "") + " : " + M("\\begin{cases} " + lin2(B2) + " \\\\ " + lin2(C2) + " \\end{cases}") + ". ";
      const C3 = B2[1] === 0 ? C2 : C2[1] === 0 ? C2 : C2.map((v, k) => B2[1] * v - C2[1] * B2[k]);
      const zRow = B2[1] === 0 ? B2 : C3;
      t += "On élimine " + M(names[1]) + " : " + M((zRow[2] === 1 ? "" : zRow[2] === -1 ? "-" : zRow[2]) + names[2] + " = " + zRow[3]) + ", donc " + M(names[2] + " = " + sol[2]) + ". ";
      return t + "On remonte : " + M(names[1] + " = " + sol[1]) + ", puis " + M(names[0] + " = " + sol[0]) + ". Solution : " + M("(" + sol.join(" ; ") + ")") + ".";
    };
    if (d === 3 && R.rand() < 0.5) {
      const a = R.int(15, 20), e = R.int(8, 12), s = R.int(10, 14) /* 26.11 (vraisemblance) : cinéma 15 à 20 CHF */, na = R.int(1, 4), ne = R.int(1, 4), ns = R.int(1, 4);
      const t1 = 2 * a + 3 * e + s, t2 = a + 2 * e + 2 * s, t3 = na * a + ne * e + ns * s;
      const mm = [[2, 3, 1], [1, 2, 2], [na, ne, ns]]; if (det(mm) === 0) return GEN.sys3(3);
      return { q: "Au cinéma : 2 adultes, 3 enfants et 1 senior paient " + M(t1) + " CHF ; 1 adulte, 2 enfants et 2 seniors paient " + M(t2) + " CHF ; " + na + " adulte" + (na > 1 ? "s" : "") + ", " + ne + " enfant" + (ne > 1 ? "s" : "") + " et " + ns + " senior" + (ns > 1 ? "s" : "") + " paient " + M(t3) + " CHF. Prix adulte, enfant, senior : « a ; e ; s ».", spec: { kind: "pair", values: [a, e, s] }, sol: "Système " + M("\\begin{cases} 2a + 3e + s = " + t1 + " \\\\ a + 2e + 2s = " + t2 + " \\\\ " + (na === 1 ? "" : na) + "a + " + (ne === 1 ? "" : ne) + "e + " + (ns === 1 ? "" : ns) + "s = " + t3 + " \\end{cases}") + ". " + gauss(mm, [t1, t2, t3], [a, e, s], ["a", "e", "s"]) + " (en CHF)" };
    }
    return { q: "Résous le système " + M("\\begin{cases} " + m.map(row).join(" \\\\ ") + " \\end{cases}") + ". Réponds « x ; y ; z ».", spec: { kind: "pair", values: [x, y, z] }, sol: d === 1 ? "Le système est triangulaire : la 3e équation donne " + M("z = " + z) + ", la 2e " + M("y = " + y) + ", la 1re " + M("x = " + x) + "." : gauss(m, m.map((r) => r[0] * x + r[1] * y + r[2] * z), [x, y, z]) };
  },

  domaine(d) {
    const r = R.nz(-7, 7);
    if (d === 1) {
      if (R.rand() < 0.5) return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{" + R.nz(-9, 9) + "}{" + xm(r) + "}") + ". (Écris par exemple « R \\ {2} » ou « x ≠ 2 ».)", spec: solsetSpec([[-Infinity, false, r, false], [r, false, Infinity, false]]), sol: "On ne divise pas par 0 : " + M("x \\ne " + r) + ", donc " + M("D = \\mathbb{R} \\setminus \\{" + r + "\\}") + "." };
      return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + xm(r) + "}") + ". (Écris par exemple « x >= 2 ».)", spec: solsetSpec([[r, true, Infinity, false]]), sol: "Sous une racine, il faut " + M(xm(r) + " \\ge 0") + " : " + M("D = [" + r + " \\, ; +\\infty[") + "." };
    }
    if (d === 2) {
      if (R.rand() < 0.5) { const k = R.int(1, 7); return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{x}{x^2 - " + k * k + "}") + ".", spec: solsetSpec([[-Infinity, false, -k, false], [-k, false, k, false], [k, false, Infinity, false]]), sol: M("x^2 - " + k * k + " = 0 \\iff x = \\pm " + k) + " : " + M("D = \\mathbb{R} \\setminus \\{-" + k + " ; " + k + "\\}") + "." }; }
      const a = -R.int(2, 5), b = R.int(1, 12), z = -b / a;
      return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + lin(a, b) + "}") + ".", spec: solsetSpec([[-Infinity, false, z, true]]), sol: M(lin(a, b) + " \\ge 0 \\iff x \\le " + ratT(z)) + " (on divise par " + M(a) + " : on retourne le signe) : " + M("D = ]-\\infty \\, ; " + ratT(z) + "]") + "." };
    }
    if (R.rand() < 0.5) {
      const s = r + R.int(1, 6);
      return { q: "Détermine le domaine de définition de " + M("f(x) = \\frac{\\sqrt{" + xm(r) + "}}{" + xm(s) + "}") + ".", spec: solsetSpec([[r, true, s, false], [s, false, Infinity, false]]), sol: "Il faut " + M("x \\ge " + r) + " et " + M("x \\ne " + s) + " : " + M("D = [" + r + " ; " + s + "[ \\cup ]" + s + " ; +\\infty[") + "." };
    }
    const p = R.nz(-6, 4), q = p + R.int(1, 6);
    return { q: "Détermine le domaine de définition de " + M("f(x) = \\sqrt{" + poly([1, -(p + q), p * q]) + "}") + ".", spec: solsetSpec([[-Infinity, false, p, true], [q, true, Infinity, false]]), sol: M(poly([1, -(p + q), p * q]) + " = (" + xm(p) + ")(" + xm(q) + ")") + " est positif à l'extérieur des racines : " + M("D = ]-\\infty ; " + p + "] \\cup [" + q + " ; +\\infty[") + "." };
  },

  f2(d) {
    if (d === 1) {
      const p = R.nz(-6, 6), q = R.nz(-6, 6), a0 = R.pick([1, 1, -1, 2, -2, 3, 0.5, -0.5]);
      return { q: "Détermine les zéros de " + M("f(x) = " + poly([a0, -a0 * (p + q), a0 * p * q])) + ".", spec: { kind: "set", values: [...new Set([p, q])] }, sol: "Produit-somme ou discriminant : " + M("f(x) = " + (a0 === 1 ? "" : a0 === -1 ? "-" : ratT(a0)) + "(" + xm(p) + ")(" + xm(q) + ")") + ", zéros " + M(p) + " et " + M(q) + "." };
    }
    if (d === 2) {
      const h = R.nz(-4, 4), k = R.int(-6, 6), a = R.pick([1, -1, 2, -2, 3, 0.5, -0.5, 1.5]);
      return { q: "Détermine le sommet de la parabole " + M("f(x) = " + poly([a, -2 * a * h, a * h * h + k])) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [h, k] }, sol: M("x_S = -\\frac{b}{2a} = " + h) + " ; " + M("y_S = f(" + h + ") = " + k) + "." };
    }
    const a = R.pick([-2, 2, 3, -3, 0.5, -0.5, 1.5, -1]), b = R.nz(-7, 7), c = R.int(-5, 5);
    const xs = -b / (2 * a), ys = a * xs * xs + b * xs + c;
    return { q: "Détermine le sommet de " + M("f(x) = " + poly([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", spec: { kind: "pair", values: [xs, ys] }, sol: M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + ratT(xs)) + " ; " + M("y_S = f(x_S) = " + ratT(ys)) + "." };
  },

  f2expr(d) {
    if (d === 1) {
      let p, q, a; do { p = R.nz(-4, 3); q = R.nz(-3, 4); a = R.pick([-1, 2, -2, 0.5, -0.5, 1]); } while (p === q || Math.abs(a * p * q) > 5);
      const f = (x) => a * (x - p) * (x - q), c = a * p * q;
      const ex = rat(a) + "*(x" + sg(-p) + ")*(x" + sg(-q) + ")";
      return { fig: FIG.plot([{ f }], [[p, 0, ""], [q, 0, ""], [0, c, ""]], { numbers: true, yr: [-6, 6] }), q: "La parabole coupe l'axe des " + M("x") + " en " + M(p) + " et " + M(q) + ", et l'axe des " + M("y") + " en " + M(ratT(c)) + ". Donne l'expression de " + M("f(x)") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M("f(0) = " + cx(p * q) + "a = " + ratT(c)) + " donc " + M("a = " + ratT(a)) + "." };
    }
    if (d === 2) {
      const h = R.nz(-3, 3), k = R.int(-4, 4), a = R.pick([1, -1, 2, -2, 0.5, -0.5]), x1 = h + R.pick([-2, -1, 1, 2]), y1 = a * (x1 - h) ** 2 + k;
      const ex = rat(a) + "*(x" + sg(-h) + ")^2" + sg(k);
      return { fig: FIG.plot([{ f: (x) => a * (x - h) ** 2 + k }], [[h, k, "S"], [x1, y1, "P"]], { numbers: true, yr: [-6, 6] }), q: "Une parabole a pour sommet " + M("S(" + h + " ; " + k + ")") + " et passe par " + M("P(" + x1 + " ; " + ratT(y1) + ")") + ". Donne l'expression de " + M("f(x)") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: M("f(x) = a(" + xm(h) + ")^2 " + (k < 0 ? "- " + -k : "+ " + k)) + " ; avec " + M("P") + " : " + M("a = " + ratT(a)) + "." };
    }
    const a = R.nz(-2, 2), b = R.int(-4, 4), c = R.int(-4, 4), xs = [-1, 1, 2], ys = xs.map((x) => a * x * x + b * x + c);
    const ex = poly([a, b, c]);
    return { fig: FIG.plot([{ f: (x) => a * x * x + b * x + c }], xs.map((x, i) => [x, ys[i], ""]), { numbers: true, yr: [-8, 8], squash: 0.75 }), q: "Une parabole passe par " + xs.map((x, i) => M("(" + x + " ; " + ys[i] + ")")).join(", ") + ". Donne l'expression " + M("f(x) = ax^2 + bx + c") + ".", spec: { kind: "expr", expr: ex }, canon: ex, sol: "Système en " + M("a, b, c") + " : " + M("a - b + c = " + ys[0]) + ", " + M("a + b + c = " + ys[1]) + ", " + M("4a + 2b + c = " + ys[2]) + " ; " + M("f(x) = " + ex) + "." };
  },

  racinv(d) {
    if (d === 1) {
      const a = R.sign() * R.int(2, 12), y = R.pick([2, 3, 4, 6, -2, -3, 5]);
      if (R.rand() < 0.5) { const x = R.nz(-6, 6); return { q: "Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Calcule " + M("f(" + x + ")") + " (fraction acceptée).", spec: { kind: "value", value: a / x }, sol: M("\\frac{" + a + "}{" + x + "} = " + ratT(a / x)) + "." }; }
      return { q: "Soit " + M("f(x) = \\frac{" + a + "}{x}") + ". Détermine la préimage de " + M(y) + ".", spec: { kind: "value", value: a / y }, sol: M("\\frac{" + a + "}{x} = " + y + " \\iff x = \\frac{" + a + "}{" + y + "} = " + ratT(a / y)) + "." };
    }
    if (d === 2) {
      const t = R.int(2, 5), c = t * t - t;
      return { q: "Résous " + M("\\sqrt{x} = x - " + c) + ". (Attention aux solutions parasites.)", spec: { kind: "set", values: [t * t] }, sol: "On élève au carré : " + M("x = (x - " + c + ")^2") + ", d'où " + M(t * t) + " et " + M((1 - t) ** 2) + ". Vérification : seule " + M("x = " + t * t) + " convient (" + M("\\sqrt{" + (1 - t) ** 2 + "} \\ne " + ((1 - t) ** 2 - c)) + ")." };
    }
    let p, q; do { p = R.nz(-5, 5); q = R.nz(-5, 5); } while (p === q || p + q === 0);
    const k = p * q, m = -(p + q); // k/x = x + m  ⇔ x² + m x - k = 0 → racines p, q ⇔ p+q = -m, pq = -k
    return { q: "Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + lin(1, m)) + " se coupent-ils ?", spec: { kind: "set", values: [p, q] }, sol: M("\\frac{" + -k + "}{x} = " + lin(1, m) + " \\iff " + poly([1, m, k]) + " = 0") + " ; " + M("x = " + p) + " ou " + M("x = " + q) + "." };
  },

  ineq2(d) {
    const op = R.pick(["<", "<=", ">", ">="]);
    if (d === 1) {
      const p = R.nz(-6, 4), q = p + R.int(1, 7), f = (x) => (x - p) * (x - q);
      return { q: "Résous " + M("(" + xm(p) + ")(" + xm(q) + ") " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: "La parabole est tournée vers le haut, de zéros " + M(p) + " et " + M(q) + " : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
    }
    if (d === 2) {
      if (R.rand() < 0.25) { const b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / 4) + 1, 9), f = (x) => x * x + b * x + c, ivs = signSet(f, [], [], op); return { q: "Résous " + M(poly([1, b, c]) + " " + OPT[op] + " 0") + ". (Réponds « R » ou « aucune » si besoin.)", spec: solsetSpec(ivs), sol: M("\\Delta = " + (b * b - 4 * c) + " < 0") + " : le trinôme est toujours positif, " + M("S = " + (ivs.length ? "\\mathbb{R}" : "\\varnothing")) + "." }; }
      const p = R.nz(-6, 4), q = p + R.int(1, 7), a = R.pick([1, -1, 2, -1]), f = (x) => a * (x - p) * (x - q);
      return { q: "Résous " + M(poly([a, -a * (p + q), a * p * q]) + " " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: "Zéros " + M(p) + " et " + M(q) + ". Comme " + M("a = " + a) + (a > 0 ? " > 0" : " < 0") + ", le trinôme est " + (a > 0 ? "positif" : "négatif") + " à l'extérieur des zéros et " + (a > 0 ? "négatif" : "positif") + " entre eux. On cherche où il est " + (op[0] === ">" ? "positif" : "négatif") + (op.length > 1 ? " ou nul" : "") + " : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
    }
    // f(x) op g(x), f quadratique non unitaire, g affine (épreuve commune 1re)
    const p = R.nz(-4, 2), q = p + R.pick([1.5, 2.5, 3, 3.5, 4.5, 5]), a = R.pick([-2, 2, -1, 1]), m = R.nz(-3, 3), k = R.int(-4, 4);
    const D = pmul([1, -p], [1, -q]).map((v) => v * a);
    if (D.some((v) => !Number.isInteger(v))) return GEN.ineq2(3);
    const fc = padd(D, [m, k]), f = (x) => a * (x - p) * (x - q);
    return { q: "Soit " + M("f(x) = " + poly(fc)) + " et " + M("g(x) = " + lin(m, k)) + ". Résous " + M("f(x) " + OPT[op] + " g(x)") + ".", spec: solsetSpec(signSet(f, [p, q], [], op)), sol: M("f(x) - g(x) = " + poly(D)) + ", de zéros " + M(ratT(p)) + " et " + M(ratT(q)) + " ; tableau des signes : " + M("S = " + SolSet.show(signSet(f, [p, q], [], op))) + "." };
  },

  euclide(d) {
    if (d === 1) {
      const p = R.int(1, 9), q = R.int(1, 9); if (!Number.isInteger(Math.sqrt(p * q))) return GEN.euclide(1);
      return { fig: GF.altitude(p, q, { lp: p + " cm", lq: q + " cm", lh: "h = ?" }), q: "Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en segments de " + M(p) + " cm et " + M(q) + " cm. Calcule la hauteur (en cm).", spec: { kind: "value", value: Math.sqrt(p * q) }, sol: "Théorème de la hauteur : " + M("h^2 = p \\cdot q = " + p * q) + ", " + M("h = " + Math.sqrt(p * q)) + " cm." };
    }
    if (d === 2) {
      const c = R.int(5, 16), p = R.int(1, c - 1), a = Math.sqrt(p * c);
      return { fig: GF.altitude(p, c - p, { lp: p + " cm", lq: "", lh: "", lc: "c = " + c + " cm", la: "a = ?" }), q: "Un triangle est rectangle en " + M("C") + ", d'hypoténuse " + M("c = " + c) + " cm. La projection de la cathète " + M("a") + " sur l'hypoténuse mesure " + M(p) + " cm. Calcule " + M("a") + " (exacte ou au centième).", spec: { kind: "value", value: a, round: 0.01, exactOk: true }, sol: "Théorème d'Euclide : " + M("a^2 = p \\cdot c = " + p * c) + ", " + M("a = \\sqrt{" + p * c + "} \\approx " + dec(a.toFixed(2))) + " cm." };
    }
    const tr = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = R.pick([1, 1, 2, 3]), [a, b, c] = tr.map((v) => v * k), h = (a * b) / c;
    return { fig: GF.altitude((a * a) / c, (b * b) / c, { lp: "", lq: "", lh: "h = ?", la: a + " cm", lb: b + " cm" }), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Calcule la hauteur relative à l'hypoténuse (en cm, valeur exacte ou au centième).", spec: { kind: "value", value: h, round: 0.01, exactOk: true }, sol: "Hypoténuse " + M(c) + " cm ; aire : " + M("\\frac{" + a + " \\cdot " + b + "}{2} = \\frac{" + c + " \\cdot h}{2}") + " donc " + M("h = " + ratT(h)) + " cm." };
  },

  droitesrem(d) {
    if (d === 1) {
      const m = 3 * R.int(2, 10);
      return { fig: FIG.triLines("medianes", { m: m + " cm" }), q: "Dans le triangle " + M("ABC") + ", la médiane " + M("[CM]") + " mesure " + M(m) + " cm. " + M("G") + " est le centre de gravité. Calcule " + M("CG") + " (en cm).", spec: { kind: "value", value: (2 * m) / 3 }, sol: "Le centre de gravité est aux " + M("\\frac{2}{3}") + " de chaque médiane depuis le sommet : " + M("CG = \\frac{2}{3} \\cdot " + m + " = " + (2 * m) / 3) + " cm." };
    }
    if (d === 2) {
      const A = 2 * R.int(15, 50);
      return { fig: FIG.triLines("bissectrices", { A: A + "°" }), q: "Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + ". " + M("I") + " est le point d'intersection des bissectrices. Que mesure " + M("\\widehat{BIC}") + " (en degrés) ?", spec: { kind: "value", value: 90 + A / 2 }, sol: M("\\widehat{B} + \\widehat{C} = " + (180 - A) + "°") + ", donc " + M("\\widehat{IBC} + \\widehat{ICB} = " + (180 - A) / 2 + "°") + " et " + M("\\widehat{BIC} = 180 - " + (180 - A) / 2 + " = " + (90 + A / 2) + "°") + "." };
    }
    const tr = R.pick([[6, 8], [5, 12], [9, 12], [8, 15], [3, 4]]), k = R.int(1, 2), [a, b] = tr.map((v) => v * k), c = Math.hypot(a, b);
    return { fig: FIG.rightTriangle([a + " cm", b + " cm", ""]), q: "Un triangle rectangle a des cathètes de " + M(a) + " cm et " + M(b) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", spec: { kind: "value", value: c / 2 }, sol: "Le centre du cercle circonscrit (intersection des médiatrices) est le milieu de l'hypoténuse (cercle de Thalès) : " + M("r = \\frac{" + c + "}{2} = " + dec(c / 2)) + " cm." };
  },

  // ===== Collège 2e =====
  polydiv(d) {
    if (d === 1) {
      const cs = [R.nz(-3, 3), R.int(-5, 5), R.int(-5, 5), R.int(-9, 9)], a = R.nz(-3, 3);
      const hr = [cs[0]]; for (let i = 1; i < cs.length; i++) hr.push(hr[i - 1] * a + cs[i]);
      return { guide: [GS("Horner avec " + M(a) + " : on abaisse " + M(cs[0]) + ", on multiplie par " + M(a) + " et on ajoute " + M(cs[1]) + ". Résultat ?", hr[1], M(hr[1]) + "."), GS("Colonne suivante (· " + par(a) + " + " + par(cs[2]) + ") ?", hr[2], M(hr[2]) + "."), GS("Dernière colonne : le reste ?", hr[3], "Reste " + M(hr[3]) + " = " + M("P(" + a + ")") + ".")], q: "Quel est le reste de la division de " + M("P(x) = " + poly(cs)) + " par " + M(xm(a)) + " ?", spec: { kind: "value", value: peval(cs, a) }, traps: [TRAP(peval(cs, -a), "Attention au signe : on divise par " + M(xm(a)) + ", on calcule donc " + M("P(" + a + ")") + ", pas " + M("P(" + -a + ")") + ".")], sol: "Théorème du reste : " + M("P(" + a + ") = " + peval(cs, a)) + "." };
    }
    if (d === 2) {
      const qc = [R.nz(-3, 3), R.int(-5, 5), R.int(-6, 6)], a = R.nz(-4, 4), P = pmul(qc, [1, -a]);
      return { guide: [GS("Horner avec " + M(a) + " : premier coefficient du quotient (on abaisse) ?", qc[0], M(qc[0]) + "."), GS("Deuxième coefficient (· " + par(a) + " + " + par(P[1]) + ") ?", qc[1], M(qc[1]) + "."), GS("Troisième coefficient ?", qc[2], M(qc[2]) + " (puis le reste vaut 0)."), { ask: "Quotient " + M("Q(x)") + " ?", spec: { kind: "expr", expr: poly(qc), form: "expanded" }, sol: M("Q(x) = " + poly(qc)) + "." }], q: /* 26.11 (revue p5, n° 8 : « Sachant que :⏎P(x) = …⏎Est divisible ») */ "Le polynôme " + M("P(x) = " + poly(P)) + " est divisible par " + M(xm(a)) + ". Donne le quotient " + M("Q(x)") + ".", spec: { kind: "expr", expr: poly(qc), form: "expanded" }, canon: poly(qc), sol: (() => { const r = [P[0]]; for (let i = 1; i < P.length; i++) r.push(r[i - 1] * a + P[i]);
      return "Schéma de Horner avec " + M(a) + " : coefficients de " + M("P") + " : " + M(P.join(" \\;|\\; ")) + ". On abaisse " + M(P[0]) + ", puis à chaque colonne on multiplie par " + M(a) + " et on ajoute : " + M(r.join(" \\;|\\; ")) + ". Le dernier nombre est le reste (" + M(r[r.length - 1]) + "), les autres sont les coefficients du quotient : " + M("Q(x) = " + poly(qc)) + "."; })() };
    }
    const a = R.nz(-3, 3), b = R.int(-4, 4), c = R.int(-9, 9);
    // x³ + b x² + k x + c divisible par (x - a) ⇔ a³ + b a² + k a + c = 0
    const k = -(a ** 3 + b * a * a + c) / a;
    if (!Number.isInteger(k)) return GEN.polydiv(3);
    return { guide: [GS("Il faut " + M("P(" + a + ") = 0") + ". Sans le terme en k : " + M(par(a) + "^3" + (b ? sg(b) + " \\cdot " + par(a) + "^2" : "") + sg(c)) + " = ?", a ** 3 + b * a * a + c, M(a ** 3 + b * a * a + c) + "."), GS("Alors " + M((a ** 3 + b * a * a + c) + " + " + par(a) + "k = 0") + " : k = ?", k, M("k = " + k) + ".")], q: "Détermine " + M("k") + " pour que " + M("P(x) = x^3" + (b ? " " + sg(b).trim().replace(/ 1$/, " ") + "x^2" : "") + " + kx" + sg(c)) + " soit divisible par " + M(xm(a)) + ".", spec: { kind: "value", value: k }, traps: [TRAP(-((-a) ** 3 + b * a * a + c) / -a, "Attention au signe : divisible par " + M(xm(a)) + " veut dire " + M("P(" + a + ") = 0") + "."), TRAP(-k, "Attention au signe en isolant " + M("k") + ".")], sol: "Il faut " + M("P(" + a + ") = 0") + " : " + M(a ** 3 + b * a * a + c + " + " + par(a) + "k = 0 \\iff k = " + k) + "." };
  },

  polyfact(d) {
    if (d === 1) {
      const r = [R.nz(-4, 4), R.nz(-4, 4), R.nz(-5, 5)]; if (new Set(r).size < 3) return GEN.polyfact(1);
      const P = pmul(pmul([1, -r[0]], [1, -r[1]]), [1, -r[2]]);
      return { guide: [GS("Après la division par " + M(xm(r[0])) + " (Horner), il reste " + M("x^2 + px + q") + ". p = ?", -(r[1] + r[2]), M(-(r[1] + r[2])) + "."), GS("q = ?", r[1] * r[2], M(r[1] * r[2]) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: r }, sol: M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." }], q: "Sachant que " + M(r[0]) + " est racine de :<br>" + M("P(x) = " + poly(P)) + "<br>résous " + M("P(x) = 0") + ".", spec: { kind: "set", values: r }, traps: [{ s: [r[1], r[2]], m: "N'oublie pas la racine donnée, " + M(r[0]) + " : elle est aussi solution." }], sol: "Division par " + M(xm(r[0])) + " (Horner), puis le trinôme restant : " + M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." };
    }
    if (d === 2) {
      const r = [R.nz(-3, 3), R.nz(-4, 4), R.nz(-5, 5)], a = R.pick([1, 2, -1]); if (new Set(r).size < 3) return GEN.polyfact(2);
      const P = pscale(pmul(pmul([1, -r[0]], [1, -r[1]]), [1, -r[2]]), a);
      return { guide: [GS("Essaie les diviseurs du terme constant. Avec " + M("x = " + r[0]) + ", combien vaut " + M("P(" + r[0] + ")") + " ?", 0, "0 : " + M(r[0]) + " est racine."), GS("Après Horner par " + M(xm(r[0])) + ", le trinôme a deux racines. Leur produit ?", r[1] * r[2], M(r[1] * r[2]) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: r }, sol: M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." }], q: "Résous " + M(poly(P) + " = 0") + ". Cherche d'abord une racine évidente.", spec: { kind: "set", values: r }, traps: [{ s: [r[1], r[2]], m: "N'oublie pas la racine évidente trouvée au départ : elle est aussi solution." }], sol: "Racine évidente : " + M("x = " + r[0]) + " (diviseur du terme constant, " + M("P(" + r[0] + ") = 0") + "). Horner par " + M(xm(r[0])) + ", puis le trinôme restant : " + M("S = \\{" + [...r].sort((u, v) => u - v).join(" ; ") + "\\}") + "." };
    }
    if (R.rand() < 0.5) {
      const a = R.int(1, 3), b = R.int(a + 1, 5);
      return { guide: [GS("On pose " + M("t = x^2") + ". Plus petite solution en t ?", a * a, M("t = " + a * a) + "."), GS("Plus grande solution en t ?", b * b, M("t = " + b * b) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: [a, -a, b, -b] }, sol: M("x = \\pm " + a) + " ou " + M("\\pm " + b) + "." }], q: "Résous " + M("x^4 - " + (a * a + b * b) + "x^2 + " + a * a * b * b + " = 0") + ".", spec: { kind: "set", values: [a, -a, b, -b] }, traps: [{ s: [a * a, b * b], m: "Ce sont les valeurs de " + M("t = x^2") + ". Il reste à revenir à x : " + M("x = \\pm\\sqrt{t}") + "." }, { s: [a, b], m: "N'oublie pas les solutions négatives : " + M("x^2 = " + a * a) + " donne " + M("x = \\pm " + a) + "." }], sol: "On pose " + M("t = x^2") + " : " + M("t^2 - " + (a * a + b * b) + "t + " + a * a * b * b + " = 0") + ", " + M("t = " + a * a) + " ou " + M(b * b) + " ; " + M("x = \\pm " + a) + " ou " + M("\\pm " + b) + "." };
    }
    const r1 = R.nz(-3, 3), r2 = R.nz(-3, 3), num = R.pick([1, -1, 3, -3]), den = 2;
    if (r1 === r2) return GEN.polyfact(3);
    const P = pmul(pmul([1, -r1], [1, -r2]), [den, -num]);
    return { guide: [GS("Racines entières : la plus petite ?", Math.min(r1, r2), M(Math.min(r1, r2)) + "."), GS("L'autre racine entière ?", Math.max(r1, r2), M(Math.max(r1, r2)) + "."), GS("Le facteur restant " + M("2x" + sg(-num) + " = 0") + " : x = ?", num / den, M("x = " + ratT(num / den)) + "."), { ask: "Ensemble des solutions ? (sépare par « ; »)", spec: { kind: "set", values: [r1, r2, num / den] }, sol: M("S = \\{" + [r1, r2, num / den].sort((u, v) => u - v).map(ratT).join(" ; ") + "\\}") + "." }], q: "Résous " + M(poly(P) + " = 0") + ".", spec: { kind: "set", values: [r1, r2, num / den] }, traps: [{ s: [r1, r2, num], m: "Le facteur " + M("2x" + sg(-num) + " = 0") + " donne " + M("x = " + ratT(num / den)) + " : n'oublie pas de diviser par 2." }, { s: [r1, r2], m: "Il manque la solution du facteur " + M("2x" + sg(-num)) + "." }], sol: "Racines entières " + M(r1) + " et " + M(r2) + " (Horner), puis " + M("2x" + sg(-num) + " = 0") + " : " + M("x = " + ratT(num / den)) + "." };
  },

  fracrat(d) {
    if (d === 1) {
      const a = R.nz(-7, 7), k = R.nz(-6, 6);
      if (a === k) return GEN.fracrat(1);
      return { q: "Simplifie " + M("\\frac{" + poly(pmul([1, -a], [1, -k])) + "}{" + xm(a) + "}") + " (pour " + M("x \\ne " + a) + ").", spec: { kind: "expr", expr: xm(k), form: "nodiv" }, canon: xm(k), sol: M(poly(pmul([1, -a], [1, -k])) + " = (" + xm(a) + ")(" + xm(k) + ")") + " : il reste " + M(xm(k)) + "." };
    }
    if (d === 2) {
      const a = R.int(1, 6), u = R.nz(-4, 4), v = R.nz(-4, 4);
      // u/(x-a) + v/(x+a) = ((u+v)x + a(u - v)) / (x² - a²)
      if (u + v === 0 && u - v === 0) return GEN.fracrat(2);
      const ex = "(" + ((u + v) ? (u + v) + "x" : "") + sg(a * (u - v)) + ")/(x^2 - " + a * a + ")";
      return { q: "Écris comme une seule fraction : " + M("\\frac{" + u + "}{x - " + a + "} " + (v < 0 ? "-" : "+") + " \\frac{" + Math.abs(v) + "}{x + " + a + "}") + ".", spec: { kind: "expr", expr: ex, form: "onefrac" }, canon: ex.replace("(+", "(").replace("( - ", "(-"), sol: "Dénominateur commun " + M("(x - " + a + ")(x + " + a + ") = x^2 - " + a * a) + " : " + M("\\frac{" + lin(u + v, a * (u - v)) + "}{x^2 - " + a * a + "}") + "." };
    }
    const p = R.nz(-5, 5), q = R.nz(-5, 5), r = R.nz(-5, 5);
    if (new Set([p, q, r]).size < 3) return GEN.fracrat(3);
    const ex = "(" + xm(q) + ")/(" + xm(r) + ")";
    return { q: "Simplifie " + M("\\frac{" + poly(pmul([1, -p], [1, -q])) + "}{" + poly(pmul([1, -p], [1, -r])) + "}") + ".", spec: { kind: "expr", expr: ex, form: "onefrac", maxNodes: 9 }, canon: ex, sol: "On factorise : " + M("\\frac{(" + xm(p) + ")(" + xm(q) + ")}{(" + xm(p) + ")(" + xm(r) + ")} = \\frac{" + xm(q) + "}{" + xm(r) + "}") + " (pour " + M("x \\ne " + p) + " et " + M("x \\ne " + r) + ")." };
  },

  eqrat(d) {
    if (d === 1) {
      const r = R.nz(-6, 6), b = R.nz(-5, 5), x = R.nz(-6, 6); if (x === r) return GEN.eqrat(1);
      const a = b * (x - r);
      return { guide: [GS("Valeur interdite (le dénominateur s'annule) ?", r, M("x \\ne " + r) + "."), GS("On multiplie par " + M(xm(r)) + " : " + M(a + " = " + b + "(" + xm(r) + ")") + ". Combien vaut " + M(xm(r)) + " ?", x - r, M(a + " : " + par(b) + " = " + (x - r)) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }], q: "Résous " + M("\\frac{" + a + "}{" + xm(r) + "} = " + b) + ".", spec: { kind: "set", values: [x] }, traps: [{ s: [r], m: "C'est la valeur interdite : elle annule le dénominateur." }, { s: [a / b - r], m: "Attention au signe en isolant " + M("x") + " : " + M("x - a = c") + " donne " + M("x = c + a") + "." }], sol: "Domaine " + M("x \\ne " + r) + " ; " + M(a + " = " + b + "(" + xm(r) + ")") + " donc " + M("x = " + x) + "." };
    }
    if (d === 2) {
      const p = R.nz(-5, 5), q = R.nz(-5, 5), A = R.nz(-5, 5), B = R.nz(-5, 5);
      if (p === q || A === B) return GEN.eqrat(2);
      const x = (A * q - B * p) / (A - B), bad = x === p || x === q;
      return { guide: [GS("Valeurs interdites : la plus petite ?", Math.min(p, q), M(Math.min(p, q)) + " et " + M(Math.max(p, q)) + "."), GS("Fais le produit en croix. Les x regroupés à gauche, quel est leur coefficient ?", A - B, M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + ", coefficient " + M(A - B) + "."), GS("x = ?", x, M("x = " + ratT(x)) + (bad ? " : valeur interdite !" : ".")), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: bad ? [] : [x] }, sol: bad ? "Aucune solution." : M("S = \\{" + ratT(x) + "\\}") + "." }], q: "Résous " + M("\\frac{" + A + "}{" + xm(p) + "} = \\frac{" + B + "}{" + xm(q) + "}") + ". (Réponds « aucune » s'il n'y a pas de solution.)", spec: { kind: "set", values: bad ? [] : [x] }, traps: bad ? [{ s: [x], m: "Cette valeur annule un dénominateur : elle est interdite. Il n'y a donc aucune solution." }] : [{ none: true, m: "Il y a bien une solution : la valeur trouvée par le produit en croix n'annule aucun dénominateur." }, ...(A !== -B ? [{ s: [(A * p - B * q) / (A - B)], m: "Produit en croix : chaque numérateur multiplie le dénominateur de l'autre fraction, " + M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + "." }] : [])], sol: "Produit en croix : " + M(A + "(" + xm(q) + ") = " + B + "(" + xm(p) + ")") + " donne " + M("x = " + ratT(x)) + (bad ? ", valeur interdite : aucune solution." : ", admissible.") };
    }
    // x/(x-p) + a/(x-q) = c/((x-p)(x-q))  ⇔  x² + (a - q)x - a p - c = 0, racines r1, r2
    let p, q, r1, r2, a, c;
    do { p = R.nz(-4, 4); q = R.nz(-4, 4); r1 = R.rand() < 0.4 ? p : R.nz(-5, 5); r2 = R.nz(-5, 5); a = q - (r1 + r2); c = -a * p - r1 * r2; } while (p === q || r1 === r2 || a === 0 || r2 === p || r2 === q);
    const sols = [r1, r2].filter((v) => v !== p && v !== q);
    return { guide: [GS("Multiplie par le dénominateur commun et ramène à 0, sous la forme " + M("x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", -a * p - c, M(poly([1, a - q, -a * p - c]) + " = 0") + "."), GS("Résous. Plus petite racine ?", Math.min(r1, r2), M(Math.min(r1, r2)) + "."), GS("Plus grande racine ?", Math.max(r1, r2), M(Math.max(r1, r2)) + "."), GS("Interdites : " + M(p) + " et " + M(q) + ". Combien de racines restent des solutions ?", sols.length, sols.length + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: sols }, sol: M("S = \\{" + sols.join(" ; ") + "\\}") + "." }], q: "Résous " + M("\\frac{x}{" + xm(p) + "} " + (a < 0 ? "-" : "+") + " \\frac{" + Math.abs(a) + "}{" + xm(q) + "} = \\frac{" + c + "}{(" + xm(p) + ")(" + xm(q) + ")}") + ".", spec: { kind: "set", values: sols }, traps: [...(sols.length < 2 ? [{ s: [r1, r2], m: "Une des racines annule un dénominateur : elle est interdite." }] : []), { s: [p, q], m: "Ce sont les valeurs interdites : elles ne peuvent pas être solutions." }], sol: "Domaine " + M("\\mathbb{R} \\setminus \\{" + Math.min(p, q) + " ; " + Math.max(p, q) + "\\}") + ". On multiplie par le dénominateur commun : " + M(poly([1, a - q, -a * p - c]) + " = 0") + ", racines " + M(r1) + " et " + M(r2) + (r1 === p ? " ; " + M(r1) + " est interdite" : "") + " : " + M("S = \\{" + sols.join(" ; ") + "\\}") + "." };
  },

  ineq(d) {
    const op = R.pick(["<", "<=", ">", ">="]);
    if (d === 1) {
      const x0 = R.nz(-6, 6), a = R.nz(-6, 6), b = R.nz(-9, 9);
      if (Math.abs(a) === 1) return GEN.ineq(1);
      const f = (x) => a * (x - x0);
      return { q: "Résous : " + M(lin(a, b) + " " + OPT[op] + " " + (a * x0 + b)) + ".", spec: solsetSpec(signSet(f, [x0], [], op)), sol: M(a + "x " + OPT[op] + " " + a * x0) + (a < 0 ? " ; on divise par " + M(a) + " (négatif) : on retourne le signe" : "") + " ; " + M("S = " + SolSet.show(signSet(f, [x0], [], op))) + "." };
    }
    if (d === 2) {
      const p = R.nz(-6, 5), q = R.nz(-6, 6); if (p === q) return GEN.ineq(2);
      const f = (x) => (x - p) / (x - q);
      return { q: "Résous " + M("\\frac{" + xm(p) + "}{" + xm(q) + "} " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p], [q], op)), sol: "Tableau des signes (zéro " + M(p) + ", valeur interdite " + M(q) + ") : " + M("S = " + SolSet.show(signSet(f, [p], [q], op))) + "." };
    }
    let p, q, r, s; do { p = R.nz(-5, 5); q = R.nz(-5, 5); r = R.nz(-6, 6); s = R.nz(-6, 6); } while (new Set([p, q, r, s]).size < 4);
    const f = (x) => ((x - p) * (q - x)) / ((x - r) * (x - s));
    const den = poly(pmul([1, -r], [1, -s]));
    return { q: "Résous " + M("\\frac{(" + xm(p) + ")(" + q + " - x)}{" + den + "} " + OPT[op] + " 0") + ".", spec: solsetSpec(signSet(f, [p, q], [r, s], op)), sol: "Dénominateur " + M("(" + xm(r) + ")(" + xm(s) + ")") + " ; tableau des signes avec " + M(p) + ", " + M(q) + " (zéros) et " + M(r) + ", " + M(s) + " (interdites) : " + M("S = " + SolSet.show(signSet(f, [p, q], [r, s], op))) + "." };
  },

  homog(d) {
    let a, b, c, e; do { a = R.nz(-5, 5); b = R.int(-8, 8); c = R.nz(-3, 3); e = R.int(-8, 8); } while (a * e - b * c === 0 || Math.abs(a) === Math.abs(c) || e === 0 || Math.abs(e) === Math.abs(c)); /* 12.12 (robot) : x = ±1 aussi */ // 24.11 : asymptotes y = ±1 et x = 0 évitées (robot)
    const f = (x) => (a * x + b) / (c * x + e), txt = "f(x) = \\frac{" + lin(a, b) + "}{" + lin(c, e) + "}";
    if (d === 1) return { guide: [GS("Le dénominateur " + M(lin(c, e)) + " s'annule pour x = ?", -e / c, M("x = " + ratT(-e / c)) + " (le numérateur ne s'y annule pas).")], q: "Soit " + M(txt) + ". Quelle est l'équation de l'asymptote verticale ? Donne la valeur de " + M("x") + ".", spec: { kind: "value", value: -e / c }, traps: [TRAP(e / c, "Attention au signe : on cherche où le dénominateur s'annule, " + M(lin(c, e) + " = 0") + "."), ...(b ? [TRAP(-b / a, "C'est le zéro du numérateur (là où f s'annule). L'asymptote verticale annule le dénominateur.")] : [])], sol: "Le dénominateur s'annule en " + M("x = " + ratT(-e / c)) + " (et pas le numérateur) : asymptote " + M("x = " + ratT(-e / c)) + "." };
    if (d === 2) return { guide: [GS("Pour x très grand, " + M("f(x) \\approx \\frac{" + cx(a) + "x}{" + cx(c) + "x}") + " : rapport des coefficients de x ?", a / c, M("y = " + ratT(a / c)) + ".")], q: "Soit " + M(txt) + ". Quelle est l'équation de l'asymptote horizontale ? Donne la valeur de " + M("y") + ".", spec: { kind: "value", value: a / c }, traps: [...(e && b ? [TRAP(b / e, "C'est le rapport des termes constants. Pour x grand, on garde les termes en x.")] : []), TRAP(-e / c, "C'est l'asymptote verticale (le dénominateur s'annule). L'horizontale est le rapport des coefficients de x.")], sol: "Quand " + M("x") + " devient grand, " + M("f(x) \\approx \\frac{" + cx(a) + "x}{" + cx(c) + "x}") + " : asymptote " + M("y = " + ratT(a / c)) + "." };
    const inv = "(" + lin(-e, b) + ")/(" + lin(c, -a) + ")";
    return { guide: [GS("Pose " + M("y = f(x)") + " et isole " + M("x") + " (forme " + M("x = \\frac{\\ldots}{\\ldots}") + "). Coefficient de y au numérateur ?", -e, M("x(" + lin(c, -a, "y") + ") = " + lin(-e, b, "y")) + " : " + M(-e) + "."), GS("Coefficient de y au dénominateur ?", c, M(c) + "."), { ask: "Réciproque " + M("f^{-1}(x)") + " (on échange les lettres) ?", spec: { kind: "expr", expr: inv }, sol: M("f^{-1}(x) = \\frac{" + lin(-e, b) + "}{" + lin(c, -a) + "}") + "." }], q: "Soit " + M(txt) + ". Détermine la réciproque " + M("f^{-1}(x)") + ".", spec: { kind: "expr", expr: inv }, canon: inv, sol: "On pose " + M("y = \\frac{" + lin(a, b) + "}{" + lin(c, e) + "}") + " et on isole " + M("x") + " : " + M("y(" + lin(c, e) + ") = " + lin(a, b)) + ", " + M((c === 1 ? "" : c === -1 ? "-" : c) + "xy" + sg(e) + "y = " + lin(a, b)) + ", donc " + M("x(" + lin(c, -a, "y") + ") = " + lin(-e, b, "y")) + " et " + M("x = \\frac{" + lin(-e, b, "y") + "}{" + lin(c, -a, "y") + "}") + ". On échange les lettres : " + M("f^{-1}(x) = \\frac{" + lin(-e, b) + "}{" + lin(c, -a) + "}") + "." };
  },

  trigfn(d) {
    const A = R.pick([1, 2, 3, 4, 0.5]), k = R.pick([1, 2, 3, 4]), m = R.int(-2, 2), fn = R.pick(["sin", "cos"]);
    const txt = "f(x) = " + (A === 1 ? "" : dec(A)) + "\\" + fn + "(" + (k === 1 ? "" : k) + "x)" + (m ? sg(m) : "");
    if (d === 1) return { q: "Quelle est l'amplitude de " + M(txt) + " ?", spec: { kind: "value", value: A }, sol: "L'amplitude est le coefficient devant " + M("\\" + fn) + " : " + M(dec(A)) + "." };
    if (d === 2) return { q: "Quelle est la période de " + M(txt) + " ? (avec π)", spec: { kind: "value", value: (2 * Math.PI) / k }, sol: M("T = \\frac{2\\pi}{k}" + " = " + ["", "2\\pi", "\\pi", "\\frac{2\\pi}{3}", "\\frac{\\pi}{2}"][k]) + " (ici " + M("k = " + k) + ")." };
    return { q: "En quel plus petit " + M("x \\ge 0") + " la fonction " + M(txt) + " atteint-elle sa valeur maximale, et quelle est cette valeur ? Réponds « x ; max » (avec π).", spec: { kind: "pair", values: [fn === "cos" ? 0 : Math.PI / (2 * k), A + m] }, sol: "Le maximum vaut " + M(dec(A) + (m ? sg(m) : "") + " = " + dec(A + m)) + " ; il est atteint quand " + M("\\" + fn + "(" + (k === 1 ? "" : k) + "x) = 1") + ", soit " + M("x = " + (fn === "cos" ? "0" : "\\frac{\\pi}{" + 2 * k + "}")) + "." };
  },

  droites(d) {
    const m = R.nz(-3, 3), h = R.nz(-5, 5);
    if (d === 1) {
      const x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3);
      return { fig: FIG.plot([], [[x1, m * x1 + h, "A"], [x2, m * x2 + h, "B"]], { numbers: true, yr: [-8, 8], squash: 0.7 }), q: "Donne l'équation de la droite passant par " + M("A(" + x1 + " ; " + (m * x1 + h) + ")") + " et " + M("B(" + x2 + " ; " + (m * x2 + h) + ")") + ". Écris « y = … ».", spec: { kind: "expr", expr: lin(m, h) }, canon: lin(m, h), sol: "Pente " + M("m = \\frac{" + (m * x2 + h) + " - " + par(m * x1 + h) + "}{" + x2 + " - " + par(x1) + "} = " + m) + " ; ordonnée à l'origine " + M(h) + " : " + M("y = " + lin(m, h)) + "." };
    }
    if (d === 2) {
      const x0 = R.nz(-4, 4), y0 = R.int(-5, 5), perp = R.rand() < 0.6, mm = perp ? -1 / m : m, hh = y0 - mm * x0;
      const ex = rat(mm) + "*x" + (hh < 0 ? " - " + rat(-hh) : " + " + rat(hh));
      return { q: "Donne l'équation de la droite " + (perp ? "perpendiculaire" : "parallèle") + " à " + M("y = " + lin(m, h)) + " passant par " + M("P(" + x0 + " ; " + y0 + ")") + ". Écris « y = … ».", spec: { kind: "expr", expr: ex }, canon: ex, sol: (perp ? "Pentes perpendiculaires : " + M("m \\cdot m' = -1") + " donc " + M("m' = " + ratT(mm)) : "Même pente " + M(m)) + " ; avec " + M("P") + " : " + M("h = " + ratT(hh)) + "." };
    }
    let a, b, c, e; do { a = R.nz(-4, 4); b = R.nz(-4, 4); c = R.nz(-4, 4); e = R.nz(-4, 4); } while (a * e - b * c === 0);
    const x = R.nz(-5, 5), y = R.nz(-5, 5);
    const T = (u, v, w) => (u === 1 ? "" : u === -1 ? "-" : u) + "x " + (v < 0 ? "- " + (v === -1 ? "" : -v) : "+ " + (v === 1 ? "" : v)) + "y = " + w;
    return { q: "Donne le point d'intersection des droites " + M(T(a, b, a * x + b * y)) + " et " + M(T(c, e, c * x + e * y)) + ". Réponds « x ; y ».", spec: { kind: "pair", values: [x, y] }, sol: "On résout le système : " + M("I(" + x + " ; " + y + ")") + "." };
  },

  cercle(d) {
    const a = R.int(-5, 5), b = R.int(-5, 5), r = R.int(d === 2 ? 2 : 1, 7); /* 27.11 (robot : rayon 1 au niveau 2, réponse triviale) */
    const sq = (v, n) => (v === 0 ? n + "^2" : "(" + n + sg(-v) + ")^2");
    if (d === 1) return { guide: [GS("Forme " + M("(x - a)^2 + (y - b)^2 = r^2") + " : a = ? (attention au signe)", a, M("a = " + a) + "."), GS("b = ?", b, M("b = " + b) + "."), GS("r = la racine de " + r * r + " ?", r, M("r = " + r) + "."), { ask: "Réponds « a ; b ; r ».", spec: { kind: "pair", values: [a, b, r] }, sol: M("C(" + a + " ; " + b + ")") + ", " + M("r = " + r) + "." }], q: "Le cercle " + M(sq(a, "x") + " + " + sq(b, "y") + " = " + r * r) + " a pour centre " + M("C(a ; b)") + " et pour rayon " + M("r") + ". Réponds « a ; b ; r ».", spec: { kind: "pair", values: [a, b, r] }, sol: "Forme " + M("(x - a)^2 + (y - b)^2 = r^2") + " : " + M("C(" + a + " ; " + b + ")") + ", " + M("r = " + r) + "." };
    if (d === 2) {
      const D = -2 * a, E = -2 * b, F = a * a + b * b - r * r;
      const T = "x^2 + y^2" + (D ? sg(D) + "x" : "") + (E ? sg(E) + "y" : "") + (F ? sg(F) : "") + " = 0";
      return { guide: [GS("Compléter le carré en x : " + M("x^2" + (D ? sg(D) + "x" : "")) + " = " + M(sq(a, "x")) + " − ? (le nombre à retrancher)", a * a, M(a * a) + "."), GS("En y : nombre à retrancher ?", b * b, M(b * b) + "."), GS(M(sq(a, "x") + " + " + sq(b, "y")) + " = ? (r²)", r * r, M(a * a + " + " + b * b + sg(-F) + " = " + r * r) + "."), GS("Rayon ?", r, M("r = " + r) + ".")], q: "Détermine le rayon du cercle " + M(T) + ".", spec: { kind: "value", value: r }, traps: [TRAP(r * r, "C'est " + M("r^2") + ". Prends la racine."), ...(F ? [TRAP(Math.sqrt(Math.abs(F)), "On ne lit pas " + M("r^2") + " dans le terme constant : complète d'abord les carrés.")] : [])], sol: "On complète les carrés : " + M(sq(a, "x") + " + " + sq(b, "y") + " = " + r * r) + ", donc " + M("r = " + r) + "." };
    }
    const pts = [[3, 4], [4, 3], [5, 0], [0, 5], [-3, 4], [-4, 3], [-5, 0], [0, -5], [3, -4], [4, -3], [-3, -4], [-4, -3]];
    let P, Q; do { P = R.pick(pts); Q = R.pick(pts); } while (P[0] === Q[0]);
    const A = Q[1] - P[1], B = -(Q[0] - P[0]), C = A * P[0] + B * P[1], g = gcd(gcd(Math.abs(A), Math.abs(B)), Math.abs(C)) || 1;
    const a2 = A / g, b2 = B / g, c2 = C / g;
    return { guide: [GS("Vérifie un point du cercle sur la droite : la plus petite abscisse ?", Math.min(P[0], Q[0]), "Point " + M("(" + (P[0] < Q[0] ? P : Q).join(" ; ") + ")") + " : il est sur le cercle (" + M("x^2 + y^2 = 25") + ") et sur la droite."), GS("L'autre abscisse ?", Math.max(P[0], Q[0]), "Point " + M("(" + (P[0] < Q[0] ? Q : P).join(" ; ") + ")") + "."), { ask: "Les deux abscisses ? (sépare par « ; »)", spec: { kind: "set", values: [P[0], Q[0]] }, sol: M("x = " + P[0]) + " ou " + M("x = " + Q[0]) + "." }], q: "Détermine les abscisses des points d'intersection du cercle " + M("x^2 + y^2 = 25") + " et de la droite " + M((a2 === 1 ? "" : a2 === -1 ? "-" : a2) + "x " + (b2 < 0 ? "- " + (b2 === -1 ? "" : -b2) : "+ " + (b2 === 1 ? "" : b2)) + "y = " + c2) + ".", spec: { kind: "set", values: [P[0], Q[0]] }, traps: [P[1], Q[1]].sort().join() === [P[0], Q[0]].sort().join() ? [] : [{ s: [P[1], Q[1]], m: "Ce sont les ordonnées des points. On demande les abscisses." }], sol: "On isole une inconnue dans l'équation de la droite et on substitue : équation du 2e degré, " + M("x = " + P[0]) + " ou " + M("x = " + Q[0]) + " (points " + M("(" + P.join(" ; ") + ")") + " et " + M("(" + Q.join(" ; ") + ")") + ")." };
  },
});

// ---------- Indices des nouvelles notions ----------
const HINTS_EXTRA = {
  decim: "Aligne les virgules ; pour arrondir, regarde le chiffre juste après celui que tu gardes.",
  unites: "Longueurs : ×10 par rang ; aires : ×100 ; volumes : ×1000. Et 1 dm³ = 1 L.",
  angtri: "Somme des angles : 180° dans un triangle, 360° dans un quadrilatère.",
  arith: "Décompose en produit de facteurs premiers. PGDC : facteurs communs ; PPMC : tous les facteurs, au plus grand exposant.",
  diagr: "Moyenne = somme des valeurs (chacune comptée autant de fois que son effectif) divisée par l'effectif total.",
  disque: "Périmètre : 2πr. Aire : πr². Pour un secteur, multiplie par angle/360.",
  vol: "Prisme et cylindre : aire de la base × hauteur.",
  polyreg: "Angle au centre : 360°/n. Angle intérieur : 180° − angle au centre.",
  volcone: "Pyramide et cône : un tiers de l'aire de la base × hauteur. Boule : 4/3 · πr³.",
  gquot: "Écris la formule (v = d/t, ρ = m/V, débit = V/t) et vérifie les unités avant de calculer.",
  formule: "Fais comme pour une équation : la lettre cherchée est l'inconnue, les autres sont des nombres.",
  simil: "Rapport k pour les longueurs, k² pour les aires, k³ pour les volumes.",
  proba: "Probabilité = cas favorables / cas possibles. Sans remise, le total diminue au deuxième tirage.",
  probeq: "Choisis l'inconnue, traduis l'énoncé en équation, résous, puis vérifie dans l'énoncé.",
  polyop: "Développe chaque produit séparément, attention au signe − devant une parenthèse, puis réduis.",
  factor2: "D'abord la mise en évidence, puis une identité remarquable ou le trinôme, jusqu'à ne plus pouvoir.",
  sys3: "Élimine la même inconnue dans deux paires d'équations : il reste un système 2 × 2.",
  domaine: "Deux interdits : diviser par 0 et prendre la racine d'un nombre négatif.",
  f2expr: "Zéros connus : f(x) = a(x − x₁)(x − x₂). Sommet connu : f(x) = a(x − h)² + k. Un point de plus donne a.",
  racinv: "Élève au carré (ou multiplie par x), résous, puis vérifie chaque solution dans l'équation de départ.",
  ineq2: "Ramène tout d'un côté, cherche les zéros, puis le signe : celui de a à l'extérieur des racines.",
  droitesrem: "Médianes → centre de gravité (aux 2/3). Bissectrices → centre du cercle inscrit. Médiatrices → cercle circonscrit.",
  polydiv: "Le reste de la division de P(x) par (x − a) vaut P(a). Horner donne le quotient.",
  polyfact: "Cherche une racine parmi les diviseurs du terme constant, divise, puis recommence.",
  fracrat: "Factorise numérateur et dénominateur avant de simplifier ; pour additionner, dénominateur commun.",
  eqrat: "Note d'abord les valeurs interdites, multiplie par le dénominateur commun, puis écarte les solutions interdites.",
  ineq: "Tableau des signes : une ligne par facteur. Les zéros du dénominateur sont toujours exclus.",
  homog: "Asymptote verticale : le dénominateur s'annule. Horizontale : rapport des coefficients de x.",
  trigfn: "f(x) = A·sin(kx) + m : amplitude |A|, période 2π/k, valeurs entre m − |A| et m + |A|.",
  droites: "Pente m = Δy/Δx. Parallèles : même pente. Perpendiculaires : m · m' = −1.",
  cercle: "(x − a)² + (y − b)² = r² : centre (a ; b), rayon r. Sinon, complète les carrés.",
};

// ---------- Mini-leçons des nouvelles notions ----------
const LESSONS_EXTRA = {
  decim: ["Les nombres décimaux", "Chaque chiffre a un rang : dixièmes, centièmes, millièmes.", "Pour arrondir, on regarde le chiffre suivant : de 0 à 4 on garde, de 5 à 9 on augmente de 1. Pour multiplier, on calcule sans virgule puis on replace autant de décimales qu'au total.", ["\\(3{,}476 \\approx 3{,}48\\) au centième", "\\(2{,}3 \\cdot 1{,}4 = 3{,}22\\) (\\(23 \\cdot 14 = 322\\), deux décimales)"], "\\(0{,}5 \\cdot 0{,}5 = 0{,}25\\) : multiplier par un nombre plus petit que 1 diminue."],
  unites: ["Les unités de mesure", "Changer d'unité, c'est multiplier ou diviser par une puissance de 10.", "Longueurs : ×10 par rang. Aires : ×100 par rang. Volumes : ×1000 par rang. Capacités : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\).", ["\\(2{,}5\\ \\text{km} = 2500\\ \\text{m}\\)", "\\(3\\ \\text{m}^2 = 30\\,000\\ \\text{cm}^2\\)", "\\(1{,}2\\ \\text{m}^3 = 1200\\ \\text{L}\\)"], "\\(1\\ \\text{m}^2\\) ne vaut pas \\(100\\ \\text{cm}^2\\) mais \\(10\\,000\\ \\text{cm}^2\\)."],
  angtri: ["Angles des figures", "Dans une figure, les angles ne sont pas libres.", "Triangle : somme \\(180°\\). Quadrilatère : somme \\(360°\\). Triangle isocèle : deux angles à la base égaux.", ["Angles \\(50°\\) et \\(60°\\) : le troisième vaut \\(70°\\)", "Isocèle, sommet \\(40°\\) : bases \\(\\frac{180 - 40}{2} = 70°\\)"], "Dans un triangle isocèle, repère d'abord le sommet principal."],
  arith: ["Diviseurs, PGDC, PPMC", "Tout entier se décompose en produit de facteurs premiers.", "PGDC : produit des facteurs communs. PPMC : produit de tous les facteurs, au plus grand exposant. \\(\\text{PGDC} \\cdot \\text{PPMC} = a \\cdot b\\).", ["\\(24 = 2^3 \\cdot 3\\), \\(36 = 2^2 \\cdot 3^2\\) : PGDC \\(= 12\\), PPMC \\(= 72\\)"], "« Se retrouver en même temps » → PPMC ; « partager en parts égales » → PGDC."],
  diagr: ["Diagrammes et moyennes", "Un diagramme résume des données.", "Moyenne : somme des valeurs divisée par l'effectif. Diagramme circulaire : angle \\(= \\frac{\\text{effectif}}{\\text{total}} \\cdot 360°\\).", ["Notes 4, 5, 6 : moyenne \\(\\frac{15}{3} = 5\\)", "6 élèves sur 24 : secteur de \\(90°\\)"], "Dans une moyenne pondérée, chaque valeur compte autant de fois que son effectif."],
  disque: ["Cercle et disque", "\\(\\pi \\approx 3{,}14\\) relie le rayon au périmètre et à l'aire.", "Périmètre : \\(2\\pi r\\). Aire : \\(\\pi r^2\\). Arc ou secteur d'angle \\(\\alpha\\) : multiplier par \\(\\frac{\\alpha}{360}\\).", ["\\(r = 3\\) : \\(P = 6\\pi\\), \\(A = 9\\pi\\)", "Secteur de \\(90°\\), \\(r = 4\\) : \\(A = 4\\pi\\)"], "Si on donne le diamètre, divise par 2 avant d'utiliser \\(r\\)."],
  vol: ["Volumes : pavé, prisme, cylindre", "Ces solides ont deux bases identiques.", "\\(V = \\text{aire de la base} \\cdot \\text{hauteur}\\). Pavé : \\(a \\cdot b \\cdot c\\). Cylindre : \\(\\pi r^2 h\\).", ["Pavé \\(2 \\times 3 \\times 4\\) : \\(24\\ \\text{cm}^3\\)", "Cylindre \\(r = 2\\), \\(h = 5\\) : \\(20\\pi\\ \\text{cm}^3\\)"], "La hauteur du prisme est la distance entre les deux bases, pas la hauteur du triangle de base."],
  polyreg: ["Polygones réguliers", "Tous les côtés et tous les angles sont égaux.", "Angle au centre : \\(\\frac{360°}{n}\\). Angle intérieur : \\(180° - \\frac{360°}{n}\\).", ["Hexagone : centre \\(60°\\), intérieur \\(120°\\)", "Octogone : centre \\(45°\\), intérieur \\(135°\\)"], "La somme des angles intérieurs vaut \\((n - 2) \\cdot 180°\\)."],
  volcone: ["Volumes : pyramide, cône, boule", "Un solide « pointu » occupe le tiers du solide droit de même base.", "Pyramide, cône : \\(V = \\frac{1}{3} A_{\\text{base}} \\cdot h\\). Boule : \\(V = \\frac{4}{3}\\pi r^3\\).", ["Cône \\(r = 3\\), \\(h = 4\\) : \\(12\\pi\\)", "Boule \\(r = 3\\) : \\(36\\pi\\)"], "La hauteur du cône n'est pas la génératrice : utilise Pythagore si on donne la génératrice."],
  gquot: ["Grandeurs quotients", "Une vitesse, une masse volumique, un débit sont des quotients.", "\\(v = \\frac{d}{t}\\), \\(\\rho = \\frac{m}{V}\\), débit \\(= \\frac{V}{t}\\). Pour passer de km/h à m/s, on divise par \\(3{,}6\\).", ["\\(72\\ \\text{km/h} = 20\\ \\text{m/s}\\)", "\\(m = \\rho \\cdot V = 2{,}7 \\cdot 10 = 27\\ \\text{g}\\)"], "Convertis d'abord dans des unités cohérentes (L et min, cm³ et g…)."],
  formule: ["Transformer une formule", "Isoler une lettre, c'est résoudre une équation dont elle est l'inconnue.", "On fait la même opération des deux côtés, en défaisant ce qui entoure la lettre cherchée, de l'extérieur vers l'intérieur.", ["\\(v = \\frac{d}{t} \\Rightarrow d = v \\cdot t\\)", "\\(A = \\frac{b \\cdot h}{2} \\Rightarrow h = \\frac{2A}{b}\\)"], "\\(P = 2(x + y)\\) : divise par 2 avant de soustraire."],
  simil: ["Agrandir, réduire", "Deux figures semblables ont la même forme.", "Si les longueurs sont multipliées par \\(k\\), les aires le sont par \\(k^2\\) et les volumes par \\(k^3\\).", ["\\(k = 3\\) : aire \\(\\times 9\\), volume \\(\\times 27\\)"], "Doubler les longueurs ne double pas l'aire : elle est multipliée par 4."],
  proba: ["Probabilités", "Une probabilité est un nombre entre 0 et 1.", "Si toutes les issues ont la même chance : \\(P = \\frac{\\text{cas favorables}}{\\text{cas possibles}}\\). Tirages successifs : on multiplie le long des branches de l'arbre.", ["Dé : \\(P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}\\)", "Deux dés, somme 7 : \\(\\frac{6}{36} = \\frac{1}{6}\\)"], "Sans remise, il reste une boule de moins au deuxième tirage."],
  probeq: ["Mettre en équation", "L'algèbre traduit un énoncé.", "1. Choisir l'inconnue. 2. Écrire l'équation. 3. Résoudre. 4. Vérifier et répondre par une phrase.", ["Trois entiers consécutifs de somme 48 : \\(3n + 3 = 48\\), \\(n = 15\\)"], "Une solution de l'équation peut ne pas convenir à l'énoncé (âge négatif, nombre non entier)."],
  polyop: ["Développer et réduire", "On transforme un produit en somme.", "Chaque terme de la première parenthèse multiplie chaque terme de la seconde. Identités : \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\), \\((a + b)(a - b) = a^2 - b^2\\), \\((a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3\\).", ["\\((2x - 1)^2 - (x + 3)(x - 3) = 3x^2 - 4x + 10\\)"], "Un signe \\(-\\) devant une parenthèse change tous les signes à l'intérieur."],
  factor2: ["Factoriser au maximum", "On transforme une somme en produit.", "Dans l'ordre : mise en évidence, identités remarquables, trinôme (somme et produit), groupements.", ["\\(3x^2 - 12 = 3(x - 2)(x + 2)\\)", "\\(x^3 + 2x^2 - 9x - 18 = (x + 2)(x - 3)(x + 3)\\)"], "Vérifie que chaque facteur ne peut plus être factorisé."],
  sys3: ["Systèmes à trois inconnues", "Trois équations pour trois inconnues.", "Méthode de Gauss : on élimine \\(x\\) dans deux équations, puis \\(y\\) : le système devient triangulaire et on remonte.", ["\\(z = 2\\), puis \\(y + z = 5 \\Rightarrow y = 3\\), puis \\(x + y + z = 6 \\Rightarrow x = 1\\)"], "Vérifie le triplet dans les trois équations."],
  domaine: ["Domaine de définition", "L'ensemble des \\(x\\) pour lesquels \\(f(x)\\) existe.", "Dénominateur \\(\\ne 0\\) ; expression sous une racine carrée \\(\\ge 0\\).", ["\\(\\frac{1}{x - 2}\\) : \\(D = \\mathbb{R} \\setminus \\{2\\}\\)", "\\(\\sqrt{x - 2}\\) : \\(D = [2 ; +\\infty[\\)"], "\\(\\frac{\\sqrt{x - 1}}{x - 3}\\) : les deux conditions à la fois."],
  f2expr: ["Retrouver l'expression d'une parabole", "Trois informations déterminent une parabole.", "Zéros \\(x_1, x_2\\) : \\(f(x) = a(x - x_1)(x - x_2)\\). Sommet \\((h ; k)\\) : \\(f(x) = a(x - h)^2 + k\\). Un point supplémentaire donne \\(a\\).", ["Zéros \\(-1\\) et \\(3\\), \\(f(0) = -6\\) : \\(a = 2\\)"], "N'oublie pas \\(a\\) : connaître les zéros ne suffit pas."],
  racinv: ["Racine carrée et inverse", "Deux fonctions de référence.", "\\(\\sqrt{x}\\) est définie pour \\(x \\ge 0\\) ; \\(\\frac{1}{x}\\) pour \\(x \\ne 0\\). Pour une intersection avec une droite, on obtient une équation du 2e degré.", ["\\(\\sqrt{x} = x - 2 \\Rightarrow x = (x - 2)^2\\) : \\(x = 4\\) (et \\(x = 1\\), à rejeter)"], "Élever au carré peut créer des solutions parasites : vérifie toujours."],
  ineq2: ["Inéquations du 2e degré", "On cherche où une parabole est au-dessus ou au-dessous de l'axe.", "Ramener à \\(ax^2 + bx + c \\lessgtr 0\\), chercher les zéros : le trinôme a le signe de \\(a\\) à l'extérieur des racines.", ["\\((x - 1)(x - 4) \\le 0\\) : \\(S = [1 ; 4]\\)", "\\(x^2 - 5x + 4 > 0\\) : \\(S = ]-\\infty ; 1[ \\cup ]4 ; +\\infty[\\)"], "Sans zéro (\\(\\Delta < 0\\)), le signe est constant : \\(S = \\mathbb{R}\\) ou \\(\\varnothing\\)."],
  droitesrem: ["Droites remarquables", "Quatre familles de droites dans un triangle.", "Médianes → centre de gravité \\(G\\) (aux \\(\\frac{2}{3}\\) depuis le sommet). Médiatrices → centre du cercle circonscrit. Bissectrices → centre du cercle inscrit. Hauteurs → orthocentre.", ["Médiane de 9 cm : \\(CG = 6\\) cm", "Triangle rectangle : cercle circonscrit centré au milieu de l'hypoténuse"], "Médiane (vers le milieu) et médiatrice (perpendiculaire au milieu) ne sont pas la même droite."],
  polydiv: ["Division de polynômes", "Comme pour les entiers : \\(P = Q \\cdot D + R\\).", "Le reste de la division de \\(P(x)\\) par \\((x - a)\\) vaut \\(P(a)\\). Si \\(P(a) = 0\\), \\(P\\) est divisible par \\((x - a)\\). Le schéma de Horner donne le quotient.", ["\\(P(x) = x^2 - 3x + 5\\), par \\((x - 2)\\) : reste \\(P(2) = 3\\)"], "Diviser par \\((x + 1)\\), c'est calculer \\(P(-1)\\)."],
  polyfact: ["Racine évidente", "Une racine entière divise le terme constant.", "Tester \\(\\pm 1, \\pm 2, \\dots\\) parmi les diviseurs du terme constant, diviser par \\((x - a)\\), recommencer avec le quotient.", ["\\(x^3 - 7x + 6\\) : \\(P(1) = 0\\), puis \\(x^2 + x - 6 = (x - 2)(x + 3)\\)"], "Équation bicarrée : pose \\(t = x^2\\)."],
  fracrat: ["Fractions rationnelles", "Des fractions dont les termes sont des polynômes.", "Simplifier : factoriser puis supprimer les facteurs communs. Additionner : dénominateur commun.", ["\\(\\frac{x^2 - 9}{x + 3} = x - 3\\)", "\\(\\frac{1}{x - 2} + \\frac{1}{x + 2} = \\frac{2x}{x^2 - 4}\\)"], "On simplifie des facteurs, jamais des termes : \\(\\frac{x + 3}{x} \\ne 3\\)."],
  eqrat: ["Équations rationnelles", "L'inconnue est au dénominateur.", "1. Valeurs interdites. 2. Multiplier par le dénominateur commun. 3. Résoudre. 4. Écarter les solutions interdites.", ["\\(\\frac{6}{x - 1} = 2 \\Rightarrow x = 4\\)"], "Une solution égale à une valeur interdite doit être rejetée."],
  ineq: ["Inéquations du 1er degré", "Comme une équation, avec un sens à respecter.", "On isole \\(x\\). En multipliant ou en divisant par un nombre négatif, on retourne le sens de l'inégalité.", ["\\(3x - 4 \\le 11 \\iff x \\le 5\\)", "\\(-2x > 6 \\iff x < -3\\)"], "Diviser par un nombre négatif retourne le sens de l'inégalité."],
  homog: ["Fonctions homographiques", "\\(f(x) = \\frac{ax + b}{cx + d}\\) : son graphe est une hyperbole.", "Asymptote verticale : \\(x = -\\frac{d}{c}\\). Asymptote horizontale : \\(y = \\frac{a}{c}\\). Zéro : \\(x = -\\frac{b}{a}\\).", ["\\(f(x) = \\frac{2x + 1}{x - 3}\\) : AV \\(x = 3\\), AH \\(y = 2\\)"], "La réciproque d'une fonction homographique est encore homographique."],
  trigfn: ["Fonctions trigonométriques", "\\(f(x) = A \\sin(kx) + m\\) est une sinusoïde.", "Amplitude \\(|A|\\), période \\(\\frac{2\\pi}{k}\\), valeurs entre \\(m - |A|\\) et \\(m + |A|\\).", ["\\(3\\sin(2x)\\) : amplitude 3, période \\(\\pi\\)"], "Plus \\(k\\) est grand, plus la période est courte."],
  droites: ["Équations de droites", "\\(y = mx + h\\) : pente \\(m\\), ordonnée à l'origine \\(h\\).", "\\(m = \\frac{y_B - y_A}{x_B - x_A}\\). Parallèles : même pente. Perpendiculaires : \\(m \\cdot m' = -1\\).", ["Par \\(A(0 ; 1)\\) et \\(B(2 ; 5)\\) : \\(y = 2x + 1\\)", "Perpendiculaire à \\(y = 2x\\) : pente \\(-\\frac{1}{2}\\)"], "Une droite verticale n'a pas de pente : son équation est \\(x = c\\)."],
  cercle: ["Équations de cercles", "Les points à distance \\(r\\) du centre.", "\\((x - a)^2 + (y - b)^2 = r^2\\) : centre \\((a ; b)\\), rayon \\(r\\). Forme développée : compléter les carrés.", ["\\((x - 1)^2 + (y + 2)^2 = 9\\) : centre \\((1 ; -2)\\), rayon 3"], "Le second membre est \\(r^2\\), pas \\(r\\)."],
};
