// Figures SVG générées avec les valeurs de chaque question (aucune image externe).
// Couleurs par classes CSS (.f-line, .f-fill, .f-accent, .f-soft, .f-txt) pour suivre le thème clair / sombre.

const FIG = (() => {
  const svg = (w, h, body, label) =>
    '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + (label || "figure") + '" xmlns="http://www.w3.org/2000/svg">' + body + "</svg>";
  const t = (x, y, s, cls = "f-txt", anchor = "middle", size = 14) =>
    '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '" font-size="' + size + '">' + String(s).replace(/\{,\}/g, ",") + "</text>"; // 24.11 : « {,} » (virgule TeX) affiché tel quel dans les figures (robot)
  const L = (x1, y1, x2, y2, cls = "f-line", extra = "") => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + cls + '" ' + extra + "/>";
  const P = (pts, cls = "f-line") => '<polygon points="' + pts.map((p) => p.join(",")).join(" ") + '" class="' + cls + '"/>';
  const fmt = (v) => String(+(+v).toFixed(3)).replace(".", ",");
  // 24.11 (galerie) : figures fidèles à l'énoncé. Valeur numérique d'une étiquette (« 8 », « r = 8 », « 2,5 m », « AB = 40 m ») ;
  // null si inconnue (« ? », « h », « »). Sert à dessiner à l'échelle sans jamais rien afficher de plus que l'étiquette.
  const num = (s) => { const m = /(?:^|=)\s*(\d+(?:[.,]\d+)?)\s*(?:mm|cm|dm|m|km)?\s*$/.exec(String(s == null ? "" : s).replace(/\{,\}/g, ",").trim()); return m ? +m[1].replace(",", ".") : null; };
  const f1 = (v) => (+v).toFixed(1);
  // Note discrète quand les proportions ont dû être forcées pour rester lisibles.
  const noScale = (x, y) => t(x, y, "(pas à l'échelle)", "f-txt", "end", 10);

  // Droite graduée avec flèches de saut (nombres relatifs).
  // opt.pts : autres points marqués (ex. second point d'une distance) ; opt.span : valeurs que la droite doit contenir sans
  // les marquer (ex. résultat d'un calcul, jamais montré) — 24.11, galerie : droite trop courte, point hors de la droite.
  function numberLine(start, jumps, opt = {}) {
    const vals = [start];
    jumps.forEach((j) => vals.push(vals[vals.length - 1] + j));
    const pts = (opt.pts || []).filter(isFinite), all = [...vals, ...pts, ...(opt.span || []).filter(isFinite)];
    let lo = Math.min(...all, 0) - 1, hi = Math.max(...all, 0) + 1;
    if (hi - lo > 30) { lo = Math.min(...all) - 1; hi = Math.max(...all) + 1; }
    const W = 340, X = (v) => 16 + ((v - lo) / (hi - lo)) * (W - 32);
    let b = L(8, 70, W - 8, 70, "f-line", 'marker-end="url(#arr)"');
    const step = hi - lo > 20 ? 5 : hi - lo > 10 ? 2 : 1;
    for (let v = Math.ceil(lo); v <= hi; v++) {
      b += L(X(v), 64, X(v), 76, v === 0 ? "f-accent" : "f-line");
      if (v % step === 0) b += t(X(v), 94, v, v === 0 ? "f-accent f-txt f-tick" : "f-txt f-tick", "middle", 12);
    }
    vals.slice(0, -1).forEach((v, i) => {
      const a = X(v), c = X(vals[i + 1]), mid = (a + c) / 2, up = 62 - 14 * (i % 2);
      b += '<path d="M' + a + ",62 Q" + mid + "," + (up - 28) + " " + c + ',62" class="f-jump" marker-end="url(#arr2)"/>';
      b += t(mid, up - 22, (jumps[i] > 0 ? "+" : "") + jumps[i], "f-accent f-txt", "middle", 12);
    });
    b += '<circle cx="' + X(start) + '" cy="70" r="5" class="f-dot"/>';
    pts.forEach((v) => { b += '<circle cx="' + X(v) + '" cy="70" r="5" class="f-dot"/>'; });
    return svg(W, 104, defs() + b, "droite graduée");
  }
  const defs = () => '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="f-head"/></marker><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" class="f-headacc"/></marker></defs>';

  // Barres de fractions : chaque fraction est une barre découpée en parts égales.
  function fractionBars(list) {
    const W = 340, H = 30 + list.length * 40;
    let b = "";
    list.forEach(([n, d], i) => {
      const y = 14 + i * 40, w = 250, cw = w / d;
      for (let k = 0; k < d; k++) b += '<rect x="' + (16 + k * cw) + '" y="' + y + '" width="' + cw + '" height="26" class="' + (k < n ? "f-fill" : "f-soft") + '"/>';
      b += t(16 + w + 36, y + 19, n + "/" + d, "f-txt", "middle", 15);
    });
    return svg(W, H, b, "barres de fractions");
  }

  // Accolade horizontale de x1 à x2, pointe vers le haut (s = 1) ou vers le bas (s = -1).
  const brace = (x1, x2, y, s) => { const m = (x1 + x2) / 2, h = 8 * s;
    return '<path d="M' + x1 + "," + y + " q0," + -h + " 8," + -h + " L" + (m - 8) + "," + (y - h) + " q8,0 8," + -h + " q0," + h + " 8," + h + " L" + (x2 - 8) + "," + (y - h) + " q8,0 8," + h + '" class="f-line" fill="none" stroke-width="1.6"/>'; };
  // Fraction d'une quantité (14.11, retour testeur) : le tout n en accolade, b parts égales de n ÷ b, a parts prises en couleur.
  function fractionOf(a, b, n) {
    const x0 = 30, w = 280, y = 46, hh = 36, cw = w / b, part = n / b;
    let g = brace(x0, x0 + w, y - 6, 1) + t(x0 + w / 2, y - 26, String(n), "f-txt", "middle", 15);
    for (let k = 0; k < b; k++) {
      g += '<rect x="' + (x0 + k * cw) + '" y="' + y + '" width="' + cw + '" height="' + hh + '" class="' + (k < a ? "f-fill" : "f-soft") + '" stroke="var(--ink)" stroke-width="1.5"/>';
      g += t(x0 + k * cw + cw / 2, y + 23, fmt(part), k < a ? "f-on" : "f-txt", "middle", 14);
    }
    g += brace(x0, x0 + a * cw, y + hh + 6, -1) + t(x0 + (a * cw) / 2, y + hh + 38, a + "/" + b + " de " + n + " = " + fmt(part * a), "f-accent f-txt", "middle", 14);
    g += t(x0 + w, y + hh + 38, "1 part = " + n + " ÷ " + b + " = " + fmt(part), "f-txt", "end", 11);
    return svg(340, y + hh + 50, g, a + "/" + b + " de " + n);
  }
  // Priorités pas à pas (14.11, retour testeur) : rows = [[avant, surligné, après, étape]] ; dernière ligne = résultat.
  function prioSteps(rows, result) {
    let g = "";
    rows.forEach(([pre, hi, post, step], i) => {
      const y = 26 + i * 36;
      g += '<text x="24" y="' + y + '" class="f-txt" font-size="18">' + (i ? "= " : "") + pre + '<tspan class="f-accent f-txt">' + hi + "</tspan>" + post + "</text>";
      g += t(326, y, (i + 1) + ". " + step, "f-txt", "end", 12);
      g += L(196, y - 5, 230, y - 5, "f-line", 'stroke-dasharray="3 3"');
    });
    const y = 26 + rows.length * 36;
    g += '<text x="24" y="' + y + '" class="f-accent f-txt" font-size="18">= ' + result + "</text>";
    return svg(340, y + 14, g, "priorités des opérations, étape par étape");
  }

  // Jauge de pourcentage.
  function percentBar(p, total, unit = "") {
    const W = 340, w = 300 * p / 100;
    let b = '<rect x="16" y="24" width="300" height="28" rx="6" class="f-soft"/>' + '<rect x="16" y="24" width="' + w + '" height="28" rx="6" class="f-fill"/>';
    // 24.11 (galerie : « 10 % » débordait d'une barre trop courte) : étiquette à droite de la partie colorée si elle n'y tient pas.
    const lab = fmt(p) + " %", inside = w >= lab.length * 8 + 8;
    b += (inside ? t(16 + w / 2, 43, lab, "f-on", "middle", 13) : t(16 + w + 6, 43, lab, "f-txt", "start", 13)) + t(316, 16, fmt(total) + unit, "f-txt", "end", 12) + t(16, 16, "0", "f-txt", "start", 12);
    return svg(W, 62, b, "pourcentage");
  }

  // Triangle rectangle coté (Pythagore) ; labels : [cathète horizontale, cathète verticale, hypoténuse].
  function rightTriangle(lab) {
    const A = [80, 130], B = [290, 130], C = [80, 30];
    let b = P([A, B, C], "f-shape") + '<rect x="80" y="118" width="12" height="12" class="f-line" fill="none"/>';
    b += t(185, 150, lab[0]) + t(72, 84, lab[1], "f-txt", "end") + t(196, 72, lab[2], "f-accent f-txt", "start");
    return svg(320, 160, b, "triangle rectangle");
  }

  // Configuration de Thalès.
  function thales(lab) {
    const A = [150, 20], B = [40, 150], C = [290, 150], k = 0.45;
    const D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
    let b = P([A, B, C], "f-shape") + L(D[0], D[1], E[0], E[1], "f-accent", 'stroke-width="2.5"');
    b += t(A[0], A[1] - 6, "A") + t(B[0] - 10, B[1] + 4, "B") + t(C[0] + 10, C[1] + 4, "C") + t(D[0] - 10, D[1], "D") + t(E[0] + 10, E[1], "E");
    (lab || []).forEach(([x, y, s]) => (b += t(x, y, s, "f-accent f-txt", "middle", 12)));
    return svg(330, 170, b, "configuration de Thalès");
  }

  function rectFig(w, h, lw, lh) {
    const s = Math.min(200 / w, 110 / h), W = w * s, H = h * s; // marge pour l'étiquette de gauche (ne pas la couper)
    return svg(300, H + 40, '<rect x="' + (150 - W / 2) + '" y="12" width="' + W + '" height="' + H + '" class="f-shape"/>' + t(150, H + 32, lw) + t(150 - W / 2 - 8, 12 + H / 2, lh, "f-txt", "end"), "rectangle");
  }
  function triangleFig(lb, lh) {
    let b = P([[40, 130], [260, 130], [180, 30]], "f-shape") + L(180, 30, 180, 130, "f-accent", 'stroke-dasharray="5 4"');
    // 24.11 (galerie : l'étiquette de hauteur, à droite, coupait le côté oblique) : à gauche de la hauteur, où il y a la place.
    return svg(300, 152, b + t(150, 148, lb) + t(172, 92, lh, "f-accent f-txt", "end"), "triangle");
  }
  function trapezoid(lB, lb, lh) {
    let b = P([[30, 130], [270, 130], [210, 40], [90, 40]], "f-shape") + L(90, 40, 90, 130, "f-accent", 'stroke-dasharray="5 4"');
    return svg(300, 152, b + t(150, 148, lB) + t(150, 32, lb) + t(98, 94, lh, "f-accent f-txt", "start"), "trapèze"); // 24.11 : hauteur cotée à l'intérieur (à gauche, elle coupait le côté oblique)
  }
  // Disque : rayon marqué, ou diamètre entier quand l'étiquette est « d = … » (24.11 : diamètre annoncé, rayon dessiné).
  function disk(lr) {
    if (/^\s*d\b/.test(String(lr || ""))) return svg(300, 150, '<circle cx="150" cy="75" r="62" class="f-shape"/>' + L(88, 75, 212, 75, "f-accent", 'stroke-width="2"') + '<circle cx="150" cy="75" r="3" class="f-dot"/>' + t(150, 68, lr, "f-accent f-txt"), "disque et son diamètre");
    return svg(300, 150, '<circle cx="150" cy="75" r="62" class="f-shape"/>' + L(150, 75, 212, 75, "f-accent", 'stroke-width="2"') + '<circle cx="150" cy="75" r="3" class="f-dot"/>' + (String(lr).length * 7.5 > 56 ? t(219, 80, lr, "f-accent f-txt", "start") : t(181, 68, lr, "f-accent f-txt")), "disque"); // 24.11 : étiquette longue hors du disque (elle coupait le cercle)
  }
  /* 30.11 (commentaire de l'auteur sur vol-3-630 : « ajouter un schéma de section du tuyau ? ») : coupe d'un tuyau (cylindre
     creux) = couronne : matière grisée, trou blanc ; rayon extérieur vers la droite, rayon intérieur vers la gauche, chaque
     valeur sur son segment ; trou d'au moins 30 px pour que l'étiquette y tienne ; la longueur reste dans l'énoncé. */
  function pipeSection(lR, lr, R0, r) {
    /* rayon extérieur en oblique (vers le bas à droite), valeur HORS du cercle au bout du segment ; rayon intérieur
       horizontal vers la gauche, valeur DANS le trou ; proportions fidèles, trou d'au moins 36 px (étiquette lisible). */
    const RR = 74, ri = Math.max(36, Math.min(RR - 20, (RR * r) / R0)), cx = 130, cy = 84, a = (35 * Math.PI) / 180;
    const ex = cx + RR * Math.cos(a), ey = cy + RR * Math.sin(a);
    return svg(300, 172, `<circle cx="${cx}" cy="${cy}" r="${RR}" class="f-shape"/><circle cx="${cx}" cy="${cy}" r="${ri.toFixed(1)}" class="f-line" style="fill:var(--card,#fff)"/>`
      + L(cx, cy, ex.toFixed(1), ey.toFixed(1), "f-accent", 'stroke-width="2"') + L(cx, cy, (cx - ri).toFixed(1), cy, "f-accent", 'stroke-width="2"') + `<circle cx="${cx}" cy="${cy}" r="3" class="f-dot"/>`
      + t((ex + 6).toFixed(1), (ey + 12).toFixed(1), lR, "f-accent f-txt", "start", 13) + t((cx - ri / 2).toFixed(1), cy - 8, lr, "f-accent f-txt", "middle", 12), "coupe d'un tuyau (couronne)");
  }

  // 28.11 : ld = étiquette de la diagonale quand elle est donnée (au-dessus de la diagonale, sans la chevaucher).
  function square(ls, ld) {
    return svg(300, 160, '<rect x="80" y="14" width="130" height="130" class="f-shape"/>' + L(80, 144, 210, 14, "f-accent", 'stroke-dasharray="6 4"') + t(145, 158, ls, /\?/.test(ls) ? "f-accent f-txt" : "f-txt") + (ld ? t(139, 73, ld, "f-accent f-txt", "end", 14) : t(158, 74, "?", "f-accent f-txt", "start", 16)), "carré");
  }
  // Pavé droit en perspective cavalière ; la = largeur (devant), lb = profondeur, lc = hauteur.
  // 24.11 (galerie) : à l'échelle des trois dimensions quand elles sont toutes données (un cube a l'air d'un cube,
  // l'arête de 1 cm est la plus courte) ; arête mini 22 px, avec « pas à l'échelle » si on a dû forcer. Sinon forme d'origine.
  /* 05.12 (lecteur critique ch. 2, n° 9 : « diagonale [AG] » sans aucun sommet sur la figure) : o = { A, G } place A (avant, en bas à
     gauche) et G (arrière, en haut à droite) et trace la diagonale [AG] en pointillé (sa longueur n'est jamais écrite). */
  function box(la, lb, lc, o) {
    const va = num(la), vb = num(lb), vc = num(lc);
    let w = 150, h = 80, dx = 50, dy = -36, forced = false;
    if (va && vb && vc) {
      const k = 0.5 * Math.SQRT1_2, u = Math.min(190 / (va + vb * k), 110 / (vc + vb * k)), mn = 22, cl = (v) => { if (v < mn) { forced = forced || v < mn * 0.7; return mn; } return v; };
      w = cl(va * u); h = cl(vc * u); const d = cl(vb * u * 0.5 * 1.414) / 1.414; dx = d; dy = -d;
    } else if (o && o.face && va && vc) {
      /* 12.12 (pythfig diag-face, 10e, sans figure) : seule la face avant est cotée (largeur la, hauteur lc) ; elle est à
         l'échelle, la profondeur reste libre. Sa diagonale est tracée en pointillé avec « ? » (jamais sa longueur). */
      const u = Math.min(170 / va, 110 / vc), mn = 26; w = Math.max(mn, va * u); h = Math.max(mn, vc * u); forced = va * u < mn * 0.7 || vc * u < mn * 0.7; dx = 34; dy = -26;
    }
    const x = 60, y = 14 - dy;
    let b = '<rect x="' + x + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" class="f-shape"/>';
    b += P([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]].map((p) => p.map(f1)), "f-shape2") + P([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]].map((p) => p.map(f1)), "f-shape2");
    b += t(f1(x + w / 2), f1(y + h + 18), la) + t(f1(x + w + dx / 2 + 10), f1(y + h + dy / 2 + 6), lb, "f-txt", "start") + t(x - 8, f1(y + h / 2 + 4), lc, "f-txt", "end");
    if (o && o.face) b += L(x, f1(y + h), f1(x + w), f1(y), "f-accent", 'stroke-dasharray="5 4" stroke-width="2"') + t(f1(x + w / 2 - 6), f1(y + h / 2 - 4), "?", "f-accent f-txt", "end", 16);
    if (o && (o.A || o.G)) {
      b += L(x, f1(y + h), f1(x + w + dx), f1(y + dy), "f-accent", 'stroke-dasharray="5 4"');
      if (o.A) b += t(x - 4, f1(y + h + 15), o.A, "f-txt", "end", 13);
      if (o.G) b += t(f1(x + w + dx + 5), f1(y + dy - 2), o.G, "f-txt", "start", 13);
    }
    return svg(300, Math.round(y + h + 28), b + (forced ? noScale(296, Math.round(y + h + 24)) : ""), "pavé");
  }
  // Cube en perspective cavalière (face avant carrée, fuyantes à 45°, réduction 0,5) ; arêtes cachées en pointillé.
  // withPyr : pyramide inscrite (base = face du dessous, sommet = centre de la face du dessus). Commentaire testeur du 21.11.
  function cube(la, withPyr) {
    const x = 70, y = 50, s = 110, dx = 39, dy = -39, D = 'stroke-dasharray="5 4"';
    const F = [[x, y + s], [x + s, y + s], [x + s, y], [x, y]], B = F.map((p) => [p[0] + dx, p[1] + dy]);
    let g = P([F[0], F[1], F[2], F[3]], "f-shape") + P([F[3], F[2], B[2], B[3]], "f-shape2") + P([F[1], B[1], B[2], F[2]], "f-shape2");
    g += L(B[0][0], B[0][1], F[0][0], F[0][1], "f-line", D) + L(B[0][0], B[0][1], B[1][0], B[1][1], "f-line", D) + L(B[0][0], B[0][1], B[3][0], B[3][1], "f-line", D);
    if (withPyr === true) {
      const S = [(F[3][0] + B[2][0]) / 2, (F[3][1] + B[2][1]) / 2], H = [(F[0][0] + B[1][0]) / 2, (F[0][1] + B[1][1]) / 2];
      g += '<polygon points="' + [F[0], F[1], S].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.18"/>' + '<polygon points="' + [F[1], B[1], S].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.28"/>';
      const E = 'style="stroke:var(--margin);stroke-width:2.2"', Eh = 'style="stroke:var(--margin);stroke-width:1.6" stroke-dasharray="5 4"';
      g += L(F[0][0], F[0][1], S[0], S[1], "f-line", E) + L(F[1][0], F[1][1], S[0], S[1], "f-line", E) + L(B[1][0], B[1][1], S[0], S[1], "f-line", E) + L(B[0][0], B[0][1], S[0], S[1], "f-line", Eh);
      g += L(S[0], S[1], H[0], H[1], "f-line", 'style="stroke:var(--ink-soft);stroke-width:1.2" stroke-dasharray="2 3"');
      g += '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="3" fill="var(--margin)"/>';
    }
    /* 28.11 (commentaire de l'auteur sur racprop 4 : « un dessin aussi ici ») : withPyr === "diag" → diagonale d'une face (d)
       et diagonale du cube (D), sans valeur. */
    if (withPyr === "diag") {
      const A = 'style="stroke:var(--margin);stroke-width:2.2"';
      g += L(F[3][0], F[3][1], F[1][0], F[1][1], "f-line", A) + L(F[0][0], F[0][1], B[2][0], B[2][1], "f-line", 'style="stroke:var(--ok);stroke-width:2.4" stroke-dasharray="7 4"'); /* 28.11 (enseignant) : D d'une autre couleur que d, pointillés gardés */
      g += t(x + s * 0.3 + 14, y + s * 0.3 - 2, "d", "f-accent f-txt", "start") /* 28.11 (commentaire : « petit d pas bien positionné ») : à côté du trait, en haut */ + t(F[0][0] + (B[2][0] - F[0][0]) * 0.75 + 8, F[0][1] + (B[2][1] - F[0][1]) * 0.75 + 4, "D", "f-txt", "start").replace("<text ", '<text style="fill:var(--ok);font-weight:700" ');
      return svg(300, 190, g + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start"), "cube : diagonale d'une face d et diagonale du cube D");
    }
    return svg(300, 190, g + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start") + t(x - 8, y + s / 2, la, "f-txt", "end"), withPyr ? "pyramide inscrite dans un cube" : "cube");
  }
  /* 28.11 (audit des figures) : o.apo = apothème (hauteur de la face avant, du sommet au milieu de l'arête de base),
     o.edge = arête latérale (avant droite) ; lh vide ou absent : pas de hauteur dessinée. */
  function pyramid(lc, lh, o = {}) {
    let b = P([[60, 140], [200, 140], [250, 110], [110, 110]], "f-shape2") + P([[60, 140], [200, 140], [150, 20]], "f-shape") + P([[200, 140], [250, 110], [150, 20]], "f-shape2");
    if (lh) b += L(155, 125, 150, 20, "f-accent", 'stroke-dasharray="5 4"');
    if (o.apo) b += L(150, 20, 130, 140, "f-line", 'style="stroke:var(--blue);stroke-width:2"') + '<path d="M118.0,140.0 L120.0,128.2 L132.0,128.2" class="f-line" fill="none"/>' + t(111, 115, o.apo, "f-blue f-txt", "middle", 13); /* 30.11 : contre l'apothème (était à 15 px) ; angle droit tracé le long de la base ET de l'apothème (avant : petit carré vertical, « angle droit pas clair », enseignant 30.11) */
    if (o.edge) b += t(187, 104, o.edge, "f-txt", "start", 13);
    /* 05.12 (signaux : volcone 2, pyramide SABCD par l'apothème, 75 % d'échec) : o.letters = sommets S, A, B, C (D est caché derrière la face avant), centre O de la base,
       milieu M de [AB] et hauteur [SO] en pointillé (sans valeur), comme l'énoncé les nomme ; la cote de la base passe à droite de M. */
    if (o.letters) {
      b += L(150, 20, 155, 125, "f-line", 'stroke-dasharray="5 4"') + L(155, 125, 130, 140, "f-line", 'stroke-dasharray="3 3"') + '<circle cx="155" cy="125" r="2.2" class="f-dot"/>';
      b += t(150, 13, "S", "f-txt", "middle", 13) + t(54, 146, "A", "f-txt", "end", 13) + t(206, 148, "B", "f-txt", "start", 13) + t(256, 112, "C", "f-txt", "start", 13) + t(164, 125, "O", "f-txt", "start", 13) + t(130, 155, "M", "f-txt", "middle", 13);
      return svg(300, 162, b + t(98, 157, lc), "pyramide SABCD, apothème SM et hauteur SO");
    }
    // 24.11 (galerie : « h = … » coupait l'arête de droite) : à gauche de la hauteur, dans le bas de la face avant.
    return svg(300, 162, b + t(130, 158, lc) + (lh ? (o.apo ? t(157, 134, lh, "f-accent f-txt", "start", 12) : t(147, 112, lh, "f-accent f-txt", "end")) : ""), o.apo ? "pyramide et apothème" : "pyramide");
  }
  // Cône (24.11, galerie) : « r = … » rayon, « d = … » diamètre dessiné en entier, « h = … » hauteur, « g = … » génératrice
  // (posée sur le flanc, la hauteur s'en déduit pour la forme). Inconnue (« ? », « h ») : forme moyenne.
  /* 30.11 (commentaire de l'auteur sur volcone-2-lx6 : « cône mal dessiné », h = 8 et r = 15 donnaient une galette, « r = 15 »
     flottait sous la base) : SCHÉMA aux proportions bornées, h/r ramené entre 0,7 et 2,5 (jamais galette ni aiguille), avec
     « (pas à l'échelle) » si on a dû le ramener ; chaque grandeur a son segment (rayon ou diamètre sur la base, hauteur en
     pointillé, génératrice = flanc droit renforcé) et son étiquette posée dessus : au-dessus du rayon s'il y a la place, sinon
     au bout de la base ; hauteur à côté du pointillé, sinon en cote de même couleur à gauche. Le cône se décale et la figure
     s'élargit pour que rien ne sorte du cadre (contrôle : tests/figcheck.js, section figs_extremes de tests/questions.html). */
  function cone(lr, lh) {
    const sr = String(lr == null ? "" : lr), sh = String(lh == null ? "" : lh);
    const isD = /^\s*d\b/.test(sr), v = num(sr), r0 = v == null ? null : isD ? v / 2 : v;
    const isG = /^\s*g\b/.test(sh), gv = isG ? num(sh) : null, hv = isG ? (gv && r0 && gv > r0 ? Math.sqrt(gv * gv - r0 * r0) : null) : num(sh);
    let k = r0 && hv ? hv / r0 : 1.4; const forced = k < 1 - 1e-9 || k > 2.5 + 1e-9; k = Math.max(1, Math.min(2.5, k)); /* 29.11 soir (auteur : « toujours pas parfait ») : h/r ≥ 1, jamais aplati */
    const R = Math.min(84, 118 / k), H = R * k, top = 20, by = top + H, ry = Math.max(10, R * 0.3);
    const half = (y) => (R * (y - top)) / H, w14 = (x) => x.length * 7.6; // demi-largeur du cône à la hauteur y ; largeur d'une étiquette (14 px)
    // Positions relatives à l'axe du cône (x = 0) ; [x, y, ancre].
    let rP = null, hP = null, cote = false, gP = null;
    if (sr) { const w = w14(sr), mid = isD ? -R / 2 : R / 2;
      const depth = (x) => (Math.abs(x) >= R ? 0 : ry * Math.sqrt(1 - (x / R) ** 2)), xo = Math.abs(mid) + w / 2; /* place sous le segment, au-dessus de l'arc avant */
      rP = isD ? (depth(w / 2 + 2) >= 19 ? [0, by + 15, "middle"] : [R + 7, by + 5, "start"]) /* diamètre : sous son milieu, sinon au bout */
        : depth(xo + 2) >= 19 && Math.abs(mid) - w / 2 >= 4 ? [mid, by + 15, "middle"] : [R + 7, by + 5, "start"]; } /* sous le rayon, dans la moitié avant de la base ; sinon sous la base (diamètre) ou au bout du rayon */
    const hl = isG ? "" : sh;
    if (hl) { const w = w14(hl);
      const Y = [top + 0.5 * H + 5, top + 0.58 * H + 5, top + 0.72 * H + 5, by - 26], fit = (y) => 6 + w + 3 <= half(y - 11);
      /* 29.11 soir : d'abord au-dessus de l'arc arrière (pointillés), sinon avec un halo qui les masque sous l'étiquette */
      for (const y of Y) if (y <= by - ry - 5 && fit(y)) { hP = [6, y, "start"]; break; }
      const xe = 6 + w; if (!hP && !isD && xe < R && ry * Math.sqrt(1 - (xe / R) ** 2) >= 20) hP = [-6, by - 6, "end"]; /* à gauche du pied de la hauteur, entre l'arc arrière et le centre (le rayon est à droite) */
      /* sinon : cote à gauche (jamais d'étiquette sur les pointillés) */
      if (!hP) cote = true; }
    if (isG) { const L0 = Math.hypot(R, H), n = [H / L0, -R / L0]; gP = [R / 2 + 9 * n[0], top + H / 2 + 9 * n[1] + 4, "start"]; }
    // Étendue horizontale → position de l'axe et largeur de la figure.
    let lo = -R, hi = R;
    if (cote) lo = Math.min(lo, -R - 14 - 7 - w14(hl));
    if (rP && rP[2] === "start") hi = Math.max(hi, R + 7 + w14(sr));
    if (gP) hi = Math.max(hi, gP[0] + w14(sh));
    const cx = Math.max(150, 6 - lo), W = Math.max(300, Math.ceil(cx + hi + 6)), X = (x) => f1(cx + x);
    /* 29.11 soir : contour = deux flancs + arc AVANT de la base (plein) ; arc arrière en pointillé (caché) ; plus de diamètre plein
       en travers de la base (qui faisait « triangle posé sur une lentille »). */
    // Points de tangence des flancs (un peu au-dessus des extrémités de la base) : y = −ry²/H, x = ±R·√(1 − ry²/H²).
    const ty = by - (ry * ry) / H, tx = R * Math.sqrt(Math.max(0, 1 - (ry * ry) / (H * H)));
    const A0 = X(-tx) + ',' + f1(ty), A1 = X(tx) + ',' + f1(ty), arc = (big) => ' ' + f1(R) + ' ' + f1(ry) + ' 0 ' + big + ' 1 ';
    let b = '<path d="M' + A0 + ' L' + X(0) + ',' + top + ' L' + A1 + ' A' + arc(1) + A0 + ' Z" class="f-shape"/>' + '<path d="M' + A0 + ' A' + arc(0) + A1 + '" class="f-line" fill="none" stroke-dasharray="5 4"/>';
    b += L(X(0), f1(by), X(0), top, "f-accent", 'stroke-dasharray="5 4"') + L(X(isD ? -R : 0), f1(by), X(R), f1(by), "f-accent", 'stroke-width="2"') + '<circle cx="' + X(0) + '" cy="' + f1(by) + '" r="2.5" fill="var(--ink)"/>';
    if (isG) b += L(X(R), f1(by), X(0), top, "f-accent", 'stroke-width="2.4"');
    if (rP) b += t(X(rP[0]), f1(rP[1]), sr, "f-accent f-txt", rP[2]);
    if (hP) b += t(X(hP[0]), f1(hP[1]), hl, "f-accent f-txt", hP[2]);
    if (cote) { const c = cx - R - 14, A = 'style="stroke:var(--margin)"';
      b += L(f1(c), top, f1(c), f1(by), "f-line", A) + L(f1(c - 5), top, f1(c + 5), top, "f-line", A) + L(f1(c - 5), f1(by), f1(c + 5), f1(by), "f-line", A) + t(f1(c - 7), f1(top + H / 2 + 5), hl, "f-accent f-txt", "end"); }
    if (gP) b += t(X(gP[0]), f1(gP[1]), sh, "f-accent f-txt", "start");
    const Hs = Math.round(by + ry + (rP && rP[1] > by + ry ? 8 : 0) + (forced ? 24 : 12));
    return svg(W, Hs, b + (forced ? noScale(W - 4, Hs - 6) : ""), "cône");
  }
  // Agrandissement : petite et grande figure.
  // kind : "" ou "rect" (forme, jamais affichée : « (rect) » apparaissait dans la figure, galerie 24.11), « 1:200 »
  // (échelle, affichée seule) ou « ? » (facteur demandé : la figure ne le donne pas, taille indicative).
  function scaling(k, kind) {
    const ask = kind === "?", s = 30, S = 30 * Math.min(ask ? (k > 1 ? 2.2 : 0.6) : k, 4);
    const lab = ask ? "× ?" : /^1\s*:/.test(kind || "") ? "échelle " + kind : "× " + String(k).replace(".", ",");
    let b = '<rect x="16" y="' + (130 - s) + '" width="' + s + '" height="' + s + '" class="f-shape"/>' + '<rect x="' + (80) + '" y="' + (130 - S) + '" width="' + S + '" height="' + S + '" class="f-fill2"/>';
    return svg(340, 140, b + t(31, 124 - s, "1") + t(80 + S + 10, 130 - S / 2, lab, "f-accent f-txt", "start"), "agrandissement");
  }
  // Repère avec une droite (fonctions affines).
  // Repère quadrillé à l'échelle (même unité en x et en y, 22.11 : quadrillage demandé, triangles non déformés) :
  // cadré sur les points et l'origine. a = null : pas de droite ; o.poly : polygone des points (ex. triangle ABC).
  function lineGraph(a, b, pts = [], o = {}) {
    const xs = pts.map((p) => p[0]).concat(0), ys = pts.map((p) => p[1]).concat(0);
    let x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 2, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 2;
    if (x1 - x0 < 8) { const e = (8 - (x1 - x0)) / 2; x0 = Math.floor(x0 - e); x1 = Math.ceil(x1 + e); }
    if (y1 - y0 < 6) { const e = (6 - (y1 - y0)) / 2; y0 = Math.floor(y0 - e); y1 = Math.ceil(y1 + e); }
    const ratio = (y1 - y0) / (x1 - x0), big = Math.max(x1 - x0, y1 - y0) > 16;
    return FIG.plot(a === null ? [] : [{ f: (x) => a * x + b }], pts, { xr: [x0, x1], yr: [y0, y1], numbers: true, step: big ? 2 : 1, squash: ratio > 1.4 ? 1.4 / ratio : 1, polys: o.poly ? [pts.map((p) => [p[0], p[1]])] : [], label: o.label || "repère" });
  }
  // Carré d'aire n (racines).
  function areaSquare(label) {
    return svg(300, 150, '<rect x="95" y="15" width="110" height="110" class="f-fill2"/>' + t(150, 76, label, "f-txt", "middle", 15) + t(150, 145, "côté = ?", "f-accent f-txt", "middle", 13), "carré d'aire donnée");
  }
  // Expression en tuiles (calcul littéral) : rectangle découpé.
  // Rectangle à paver (commentaire testeur du 15.11 : figure illisible) : rectangle à l'échelle des vraies dimensions,
  // un carré en pointillé « ? » dans un coin (le carré cherché, sans donner sa taille).
  function tiles(a, b, la, lb) { // 24.11 : rectangle décalé à droite (le robot : l'étiquette de gauche « 56 cm » sortait du cadre)
    /* 30.11 (lot figures 2 : 18 × 4, carré « ? » de 15 px, le « ? » coupé par son pointillé) : carré d'au moins 26 px ;
       rectangle très allongé ramené à 1 : 4 au plus, avec « (pas à l'échelle) ». */
    const k = Math.min(220 / a, 120 / b), W0 = a * k, H0 = b * k, fix = H0 < W0 / 4.2 || W0 < H0 / 4.2, H = Math.max(H0, W0 / 4.2), W = Math.max(W0, H0 / 4.2), s = Math.max(26, Math.min(W, H) / 3.2);
    let g = '<rect x="64" y="20" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" class="f-fill2" stroke="var(--ink)" stroke-width="1.5"/>';
    g += '<rect x="64" y="20" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" fill="none" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4 3"/>';
    g += t(64 + s / 2, 25 + s / 2, "?", "f-accent f-txt");
    if (fix) g += W >= H ? t(64 + W, H + 56, "(pas à l'échelle)", "f-txt", "end", 10) : t(72 + W, 20 + H, "(pas à l'échelle)", "f-txt", "start", 10);
    return svg(300, H + (fix && W >= H ? 62 : 50), g + t(64 + W / 2, H + 40, la) + t(58, 24 + H / 2, lb, "f-txt", "end"), "rectangle à paver avec des carrés");
  }

  // Parabole y = a(x - p)(x - q) ou a x² + b x + c, avec points marqués.
  function parabola(f, pts = [], line = null, ticks = true) {
    const W = 300, H = 190, X = (x) => 150 + x * 20, Y = (y) => 120 - y * 8;
    let g = L(10, Y(0), 290, Y(0)) + L(X(0), 6, X(0), 184);
    if (ticks) for (let x = -6; x <= 6; x++) g += L(X(x), Y(0) - 3, X(x), Y(0) + 3);
    let d = "";
    for (let x = -7; x <= 7.01; x += 0.1) { const y = f(x); if (Y(y) > -40 && Y(y) < H + 40) d += (d ? " L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); else if (d && !d.endsWith("B")) d += " B"; }
    d = d.replace(/ B M/g, " M").replace(/ B/g, "");
    g += '<clipPath id="cp"><rect x="6" y="6" width="288" height="178"/></clipPath><path d="' + d + '" class="f-accent" fill="none" stroke-width="2.5" clip-path="url(#cp)"/>';
    if (line) g += '<line x1="' + X(-7) + '" y1="' + Y(line(-7)) + '" x2="' + X(7) + '" y2="' + Y(line(7)) + '" class="f-line" stroke-width="2" clip-path="url(#cp)"/>';
    pts.forEach(([x, y, s]) => (g += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="4.5" class="f-dot"/>' + t(X(x) + 8, Y(y) - 8, s, "f-txt", "start", 12)));
    return svg(W, H, g, "parabole");
  }
  // Triangle rectangle avec angle marqué en A (trigonométrie) ; labels : [adjacent (horizontal), opposé (vertical), hypoténuse].
  // 24.11 (galerie) : le triangle était toujours le même (≈ 22°) ; il est maintenant construit avec l'angle réel,
  // lu dans l'étiquette (« 55° ») ou, si l'angle est inconnu (« α ? »), déduit de deux côtés numériques.
  // deg (facultatif) impose l'angle. Bornes 12°–78° pour rester lisible.
  function trigTriangle(lab, angle, deg) {
    const num = (s) => { const m = /^\s*(\d+(?:[.,]\d+)?)\s*(?:mm|cm|dm|m|km)?\s*$/.exec(String(s || "")); return m ? +m[1].replace(",", ".") : null; };
    let th = deg;
    if (th == null) { const m = /^\s*(\d+(?:[.,]\d+)?)\s*°\s*$/.exec(String(angle || "")); if (m) th = +m[1].replace(",", "."); }
    if (th == null) {
      const [a, o, h] = (lab || []).map(num), R = 180 / Math.PI;
      if (a && o) th = Math.atan(o / a) * R; else if (a && h && a < h) th = Math.acos(a / h) * R; else if (o && h && o < h) th = Math.asin(o / h) * R;
    }
    th = th == null || !isFinite(th) ? 22.25 : Math.max(12, Math.min(78, th));
    const r = (th * Math.PI) / 180, tn = Math.tan(r), W = Math.min(220, 130 / tn), H = W * tn;
    const x0 = Math.round(160 - W / 2 - 10), A = [x0, H + 22], B = [x0 + W, H + 22], C = [x0 + W, 22], f1 = (v) => v.toFixed(1);
    const ra = Math.min(40, W * 0.45), ex = A[0] + ra * Math.cos(r), ey = A[1] - ra * Math.sin(r), lr = ra + 8, lx = A[0] + lr * Math.cos(r / 2), ly = A[1] - lr * Math.sin(r / 2);
    let b = P([A, B, C].map((p) => p.map(f1)), "f-shape") + '<rect x="' + f1(B[0] - 12) + '" y="' + f1(B[1] - 12) + '" width="12" height="12" class="f-line" fill="none"/>';
    b += '<path d="M' + f1(A[0] + ra) + "," + f1(A[1]) + " A" + ra + "," + ra + " 0 0,0 " + f1(ex) + "," + f1(ey) + '" class="f-accent" fill="none" stroke-width="2"/>' + (th > 55 || th < 26 ? t(f1(A[0] - 8), f1(A[1] - 2), angle, "f-accent f-txt", "end", 13) : t(f1(lx + 2), f1(ly + 5), angle, "f-accent f-txt", "start", 13)); // angle raide, ou aigu (30.11, audit : « α ? » coupé par l'hypoténuse sous 26°) : étiquette à gauche du sommet
    b += t(f1(A[0] + W / 2), f1(A[1] + 20), lab[0]) + t(f1(B[0] + 12), f1(22 + H / 2 + 4), lab[1], "f-txt", "start") + t(f1(A[0] + W / 2 - 10), f1(22 + H / 2 - 6), lab[2], "f-txt", "end");
    return svg(320, Math.round(H + 52), b, "triangle rectangle et angle");
  }
  // Cercle, angle au centre et angle inscrit.
  function circleAngles(lCenter, lInscribed) {
    // Angles marqués par un secteur (commentaire testeur du 21.11) : bleu au centre O, rouge au point C du cercle.
    const cx = 150, cy = 92, r = 74, pt = (deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
    // 24.11 (galerie : angle au centre de 90° dessiné à 120°) : A et B placés pour que l'angle au centre soit le vrai
    // (lu dans l'une ou l'autre étiquette : « 90° » au centre, ou le double de l'angle inscrit), borné à 30°–170°.
    const deg = (s) => { const m = /^\s*(\d+(?:[.,]\d+)?)\s*°\s*$/.exec(String(s || "")); return m ? +m[1].replace(",", ".") : null; };
    let th = deg(lCenter) != null ? deg(lCenter) : deg(lInscribed) != null ? 2 * deg(lInscribed) : 120;
    th = Math.max(30, Math.min(170, th));
    const A = pt(270 - th / 2), B = pt(270 + th / 2), C = pt(95), O = [cx, cy];
    const wedge = (V, P1, P2, rr, style) => {
      const a1 = Math.atan2(P1[1] - V[1], P1[0] - V[0]), a2 = Math.atan2(P2[1] - V[1], P2[0] - V[0]);
      let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      const p1 = [V[0] + rr * Math.cos(a1), V[1] + rr * Math.sin(a1)], p2 = [V[0] + rr * Math.cos(a2), V[1] + rr * Math.sin(a2)], m = a1 + d / 2;
      return { g: '<path d="M' + V[0].toFixed(1) + "," + V[1].toFixed(1) + " L" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " A" + rr + "," + rr + " 0 0," + (d > 0 ? 1 : 0) + " " + p2[0].toFixed(1) + "," + p2[1].toFixed(1) + ' Z" ' + style + "/>", m };
    };
    const wO = wedge(O, A, B, 20, 'fill="var(--blue)" fill-opacity="0.25" stroke="var(--blue)" stroke-width="2"');
    const wC = wedge(C, A, B, 26, 'fill="var(--margin)" fill-opacity="0.25" stroke="var(--margin)" stroke-width="2"');
    let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + wO.g + wC.g;
    g += L(O[0], O[1], A[0], A[1], "f-line", 'style="stroke:var(--blue);stroke-width:2"') + L(O[0], O[1], B[0], B[1], "f-line", 'style="stroke:var(--blue);stroke-width:2"');
    g += L(A[0], A[1], C[0], C[1], "f-line", 'style="stroke-width:2"') + L(B[0], B[1], C[0], C[1], "f-line", 'style="stroke-width:2"');
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';
    /* 30.11 (audit des figures, angle étroit) : « O » et les étiquettes d'angle coupés par les cordes CA, CB ; positions
       essayées tour à tour (segHits) jusqu'à n'en toucher aucune. */
    const SG = [[...O, ...A], [...O, ...B], [...A, ...C], [...B, ...C]];
    const spot = (V, m0, ds, w, ext = []) => { for (const d of ds) for (const da of [0, 0.3, -0.3, 0.6, -0.6, 1, -1, 1.6, -1.6, 2.2, -2.2, Math.PI]) { const x = V[0] + d * Math.cos(m0 + da), y = V[1] + d * Math.sin(m0 + da) + 4; if (!segHits([x - w / 2, y - 11, x + w / 2, y], SG.concat(ext)) && !ringHit([x - w / 2, y - 11, x + w / 2, y], cx, cy, r)) return [x, y]; } return [V[0] + ds[0] * Math.cos(m0), V[1] + ds[0] * Math.sin(m0) + 4]; };
    const pO = spot(O, -Math.PI / 2 - 0.7, [15, 19], 12), lw = (s) => String(s || "").length * 7.5 + 2;
    const pC = spot(O, wO.m, [36, 44, 52], lw(lCenter)), pI = spot(C, wC.m, [42, 50, 58, 34], lw(lInscribed));
    g += t(A[0] - 10, A[1] + 12, "A") + t(B[0] + 10, B[1] + 12, "B") + t(C[0], C[1] - 8, "C") + t(pO[0].toFixed(1), pO[1].toFixed(1), "O");
    g += '<text x="' + pC[0].toFixed(1) + '" y="' + pC[1].toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">' + lCenter + "</text>";
    g += '<text x="' + pI[0].toFixed(1) + '" y="' + pI[1].toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--margin)">' + lInscribed + "</text>";
    return svg(300, 180, g, "angle au centre AOB (bleu) et angle inscrit ACB (rouge)");
  }

  // Cercle trigonométrique avec un angle (degrés).
  /* 30.11 (commentaire de l'auteur sur trigcercle-2-zgf : « angle pas propre » ; à 60°, « 60° » coupé par le pointillé
     vertical, axes invisibles) : les axes étaient tracés AVANT le disque, qui les recouvrait ; ils sont maintenant tracés
     par-dessus, avec des flèches. L'étiquette de l'angle est placée par essais (bissectrice, de plus en plus loin, puis à
     l'extérieur du cercle) à un endroit où aucun trait ne la touche : axes, rayon, pointillés, arc, cercle, point. */
  const segHits = (box, segs) => segs.some(([x1, y1, x2, y2]) => { const n = Math.max(2, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2)); for (let i = 0; i <= n; i++) { const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n; if (x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3]) return true; } return false; });
  const ringHit = (box, cx, cy, r) => { const near = Math.hypot(Math.max(box[0] - cx, 0, cx - box[2]), Math.max(box[1] - cy, 0, cy - box[3])), far = Math.max(...[[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]].map(([x, y]) => Math.hypot(x - cx, y - cy))); return near <= r + 2 && far >= r - 2; };
  function unitAxes(cx, cy, r) {
    return L(cx - r - 18, cy, cx + r + 22, cy, "f-line", 'marker-end="url(#arr)"') + L(cx, cy + r + 14, cx, cy - r - 18, "f-line", 'marker-end="url(#arr)"') + t(cx + r + 8, cy + 14, "1", "f-txt", "start", 11);
  }
  function unitCircle(deg, label) {
    const cx = 150, cy = 98, r = 75, a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), px = cx + r * c, py = cy - r * s;
    const lab = label == null ? deg + "°" : String(label);
    let g = defs() + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + unitAxes(cx, cy, r);
    const segs = [[cx - r - 18, cy, cx + r + 22, cy], [cx, cy + r + 14, cx, cy - r - 18], [cx, cy, px, py]];
    if (Math.abs(c) > 0.02 && Math.abs(s) > 0.02) { g += L(f1(px), f1(py), f1(px), cy, "f-line", 'stroke-dasharray="4 4"') + L(f1(px), f1(py), cx, f1(py), "f-line", 'stroke-dasharray="4 4"'); segs.push([px, py, px, cy], [px, py, cx, py]); }
    g += L(cx, cy, f1(px), f1(py), "f-accent", 'stroke-width="2.5"');
    const m = deg % 360, AR = 22;
    if (m !== 0) { const ax = cx + AR * c, ay = cy - AR * s; g += '<path d="M' + (cx + AR) + "," + cy + " A" + AR + "," + AR + " 0 " + (m > 180 ? 1 : 0) + ",0 " + f1(ax) + "," + f1(ay) + '" class="f-accent" fill="none" stroke-width="2"/>'; }
    g += '<circle cx="' + f1(px) + '" cy="' + f1(py) + '" r="5" class="f-dot"/>';
    if (lab) {
      const w = lab.length * 7 + 2, h = 11, bis = (m === 0 ? 0 : m / 2) * (Math.PI / 180), box = (x, y) => [x - w / 2, y - h, x + w / 2, y + 1];
      const ok = (x, y) => { const b = box(x, y); return b[0] > 2 && b[2] < 298 && b[1] > 2 && b[3] < 194 && !segHits(b, segs) && !ringHit(b, cx, cy, AR) && !ringHit(b, cx, cy, r) && Math.hypot(Math.max(b[0] - px, 0, px - b[2]), Math.max(b[1] - py, 0, py - b[3])) > 7; };
      let pos = null;
      for (const d of [34, 40, 46, 52, 58, 64, 96, 104]) for (const da of [0, 8, -8, 16, -16]) { const u = bis + (da * Math.PI) / 180, x = cx + d * Math.cos(u), y = cy - d * Math.sin(u) + h / 2; if (!pos && ok(x, y)) pos = [x, y]; }
      if (!pos) pos = [cx + 46 * Math.cos(bis), cy - 46 * Math.sin(bis) + h / 2];
      g += t(f1(pos[0]), f1(pos[1]), lab, "f-accent f-txt", "middle", 12);
    }
    return svg(300, 196, g, "cercle trigonométrique");
  }
  // Triangle ABC tracé avec ses vrais angles (24.11, galerie) : [AB] horizontal en bas, C au-dessus, cadré dans la boîte
  // [x0, x0 + W] × [y0, y0 + H]. Angles en degrés aux sommets A et B. Renvoie les trois sommets.
  function triPts(al, be, x0 = 30, y0 = 30, W = 260, H = 110) {
    const ra = (al * Math.PI) / 180, rb = (be * Math.PI) / 180, b = Math.sin(rb) / Math.sin(ra + rb);
    const C = [b * Math.cos(ra), b * Math.sin(ra)], xs = [0, 1, C[0]], lo = Math.min(...xs), wd = Math.max(...xs) - lo;
    const u = Math.min(W / wd, H / C[1]), ox = x0 + (W - wd * u) / 2 - lo * u, oy = y0 + C[1] * u;
    return [[ox, oy], [ox + u, oy], [ox + C[0] * u, oy - C[1] * u]];
  }
  // Angles d'un triangle à partir de ce qu'on connaît : côtés s = [a, b, c] (a opposé à A…) et angles g = [α, β, γ] (null si inconnus).
  // Renvoie [α, β] ou null.
  function solveTri(s, g) {
    s = s.slice(); g = g.slice();
    const R = 180 / Math.PI, D = Math.PI / 180;
    for (let it = 0; it < 4; it++) {
      const ka = g.filter((x) => x != null).length;
      if (ka === 2) { const i = g.indexOf(null); g[i] = 180 - g.reduce((a, x) => a + (x || 0), 0); }
      if (g.every((x) => x != null)) break;
      if (s.every((x) => x)) { for (let i = 0; i < 3; i++) { const [p, q] = [s[(i + 1) % 3], s[(i + 2) % 3]], c = (p * p + q * q - s[i] * s[i]) / (2 * p * q); if (Math.abs(c) > 1) return null; g[i] = Math.acos(c) * R; } break; }
      for (let i = 0; i < 3; i++) if (g[i] != null) {
        const j = (i + 1) % 3, k = (i + 2) % 3;
        if (!s[i] && s[j] && s[k]) s[i] = Math.sqrt(s[j] ** 2 + s[k] ** 2 - 2 * s[j] * s[k] * Math.cos(g[i] * D)); // angle entre deux côtés connus
        else if (s[i]) [j, k].forEach((m) => { if (g[m] == null && s[m] && g.filter((x) => x != null).length < 2) { const v = (s[m] * Math.sin(g[i] * D)) / s[i]; if (v <= 1) g[m] = Math.asin(v) * R; } });
      }
    }
    if (g[0] == null || g[1] == null) {
      const i = g.findIndex((x) => x != null); if (i < 0) return null;
      const rest = (180 - g[i]) / 2; g = g.map((x, m) => (m === i ? x : m === (i + 1) % 3 ? rest * 1.15 : rest * 0.85));
    }
    return g[0] > 0 && g[1] > 0 && g[0] + g[1] < 180 ? [g[0], g[1]] : null;
  }
  // Marque d'angle droit au sommet V entre les directions vers P et Q.
  function rightMark(V, P1, Q1, s = 11) {
    const u = (P) => { const d = Math.hypot(P[0] - V[0], P[1] - V[1]); return [(P[0] - V[0]) / d, (P[1] - V[1]) / d]; }, a = u(P1), b = u(Q1);
    return '<polyline points="' + [[V[0] + a[0] * s, V[1] + a[1] * s], [V[0] + (a[0] + b[0]) * s, V[1] + (a[1] + b[1]) * s], [V[0] + b[0] * s, V[1] + b[1] * s]].map((p) => p.map(f1).join(",")).join(" ") + '" class="f-line" fill="none"/>';
  }
  // Arc d'angle au sommet V entre les directions vers P et Q (le plus petit des deux arcs).
  function arcMark(V, P1, Q1, r = 16) {
    const a1 = Math.atan2(P1[1] - V[1], P1[0] - V[0]), a2 = Math.atan2(Q1[1] - V[1], Q1[0] - V[0]);
    let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    return '<path d="M' + f1(V[0] + r * Math.cos(a1)) + "," + f1(V[1] + r * Math.sin(a1)) + " A" + r + "," + r + " 0 0," + (d > 0 ? 1 : 0) + " " + f1(V[0] + r * Math.cos(a2)) + "," + f1(V[1] + r * Math.sin(a2)) + '" class="f-accent" fill="none" stroke-width="2"/>';
  }
  // Étiquette d'un côté [P, Q] placée à l'extérieur (loin du point G intérieur).
  function sideLab(P1, Q1, G, s, cls = "f-txt", size = 14, W = 300) {
    if (!s) return "";
    const M = [(P1[0] + Q1[0]) / 2, (P1[1] + Q1[1]) / 2]; let nx = Q1[1] - P1[1], ny = -(Q1[0] - P1[0]); const d = Math.hypot(nx, ny); nx /= d; ny /= d;
    if (nx * (M[0] - G[0]) + ny * (M[1] - G[1]) < 0) { nx = -nx; ny = -ny; }
    // 24.11 (robot : « a = 4 » sortait du cadre à droite) : largeur estimée, l'étiquette reste dans le cadre (≥ 300 px de large).
    let x = M[0] + nx * 12, an = nx > 0.35 ? "start" : nx < -0.35 ? "end" : "middle"; const w = String(s).length * size * 0.56;
    if (an === "start" && x + w > W - 4) { an = "end"; x = W - 4; } else if (an === "end" && x - w < 4) { an = "start"; x = 4; } else if (an === "middle") x = Math.min(Math.max(x, 4 + w / 2), W - 4 - w / 2);
    return t(f1(x), f1(M[1] + ny * 12 + (ny > 0.5 ? 6 : 4)), s, cls, an, size);
  }
  // Triangle quelconque avec étiquettes [a, b, c, angle(s), sommet de l'angle].
  // 24.11 (galerie : 90° dessiné aigu, 120° dessiné aigu, longueurs non respectées) : les angles et côtés donnés
  // (« a = 10 », « γ = 120° », « α = 40°, β = 60° ») fixent la forme ; angle droit marqué d'une équerre.
  function anyTriangle(lab) {
    const g = [null, null, null], nm = { "α": 0, "β": 1, "γ": 2 };
    String(lab[3] || "").replace(/([αβγ])\s*=\s*(\d+(?:[.,]\d+)?)\s*°/g, (_, l, v) => (g[nm[l]] = +v.replace(",", ".")));
    const sol = solveTri([0, 1, 2].map((i) => num(lab[i]) || null), g) || [54, 31.4];
    const [A, B, C] = triPts(sol[0], sol[1], 44, 30, 216, 108), /* 24.11 : marges pour les étiquettes de côté (robot : « a = 4 » hors cadre) */ G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], V = [A, B, C];
    let gg = P([A, B, C].map((p) => p.map(f1)), "f-shape") + t(f1(A[0] - 12), f1(A[1] + 6), "A") + t(f1(B[0] + 12), f1(B[1] + 6), "B") + t(f1(C[0]), f1(C[1] - 8), "C");
    const ang = [sol[0], sol[1], 180 - sol[0] - sol[1]];
    ang.forEach((a, i) => { if (Math.abs(a - 90) < 0.5 && g[i] != null) gg += rightMark(V[i], V[(i + 1) % 3], V[(i + 2) % 3]); });
    gg += sideLab(B, C, G, lab[0], "f-txt", 14, 320) + sideLab(A, C, G, lab[1], "f-txt", 14, 320) + sideLab(A, B, G, lab[2], "f-txt", 14, 320);
    if (lab[3]) {
      // Arc à l'angle nommé ; étiquette dans l'angle (A, B) ou vers le centre du triangle (C, souvent étroit).
      // 30.11 : « α = 80°, β = 70° » (deux angles donnés) : chaque angle à son sommet, avec son arc.
      const parts = String(lab[3]).split(/,\s*(?=[αβγ])/).map((txt) => [/^α/.test(txt) ? 0 : /^β/.test(txt) ? 1 : /^γ/.test(txt) ? 2 : lab[4] === "C" ? 2 : lab[4] === "B" ? 1 : 0, txt]);
      for (const [i, txt] of parts) { const P1 = V[i];
      if (!(Math.abs(ang[i] - 90) < 0.5 && g[i] != null)) gg += arcMark(P1, V[(i + 1) % 3], V[(i + 2) % 3], 16);
      /* 30.11 (lot figures 2 : « γ = 70° » au centre du triangle, à 60 px de son arc ; « γ = ? » coupé par les côtés d'un angle
         étroit) : sur la bissectrice, juste au-delà de l'arc, si l'étiquette tient dans l'angle ; sinon à côté du sommet C. */
      /* Même règle aux sommets A et B (« α = 80°, β = 70° » coupé par le côté [AC]) ; l'étiquette évite aussi les noms des
         sommets et les longueurs déjà posées (« γ = 150° » sur « b = 11 »). */
      const U = V[(i + 1) % 3], Wv = V[(i + 2) % 3], wl = String(txt).length * 6.9;
      const boxes = [...gg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*text-anchor="(\w+)" font-size="(\d+)">([^<]*)<\/text>/g)].map((m) => { const x = +m[1], y = +m[2], w = m[5].length * +m[4] * 0.56, x0 = m[3] === "start" ? x : m[3] === "end" ? x - w : x - w / 2; return [x0 - 2, y - +m[4] * 0.75 - 2, x0 + w + 2, y + 3]; });
      const free = (bx) => !boxes.some((q) => bx[0] < q[2] && q[0] < bx[2] && bx[1] < q[3] && q[1] < bx[3]) && bx[0] > 2 && bx[2] < 318 && bx[1] > 2 && bx[3] < 166;
      const cutS = (bx, m = 0) => [[A, B], [A, C], [B, C]].some(([p, q]) => { for (let k = 0; k <= 60; k++) { const x = p[0] + ((q[0] - p[0]) * k) / 60, y = p[1] + ((q[1] - p[1]) * k) / 60; if (x >= bx[0] - m && x <= bx[2] + m && y >= bx[1] - m && y <= bx[3] + m) return true; } return false; });
      const n1 = Math.hypot(U[0] - P1[0], U[1] - P1[1]), n2 = Math.hypot(Wv[0] - P1[0], Wv[1] - P1[1]), ux = (U[0] - P1[0]) / n1 + (Wv[0] - P1[0]) / n2, uy = (U[1] - P1[1]) / n1 + (Wv[1] - P1[1]) / n2, ul = Math.hypot(ux, uy) || 1;
      let gl = null;
      for (const d of [26, 30]) { const cx = P1[0] + (ux / ul) * d, cy = P1[1] + (uy / ul) * d + 4, bx = [cx - wl / 2 - 3, cy - 12, cx + wl / 2 + 3, cy + 3]; if (!gl && !cutS(bx) && free(bx)) gl = t(f1(cx), f1(cy), txt, "f-accent f-txt", "middle", 12); }
      if (!gl) { // hors du triangle, contre le sommet (à moins de 10 px de l'arc), sans toucher un côté, un nom ou une longueur
        const inTri = (x, y) => { const sg = (p, q) => (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]), s1 = sg(A, B), s2 = sg(B, C), s3 = sg(C, A); return (s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0); };
        const okBox = (bx) => free(bx) && !cutS(bx, 2) && !inTri((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2);
        const arcP = []; { const a1 = Math.atan2(U[1] - P1[1], U[0] - P1[0]), a2 = Math.atan2(Wv[1] - P1[1], Wv[0] - P1[0]); let da = a2 - a1; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI; for (let k = 0; k <= 12; k++) arcP.push([P1[0] + 16 * Math.cos(a1 + (da * k) / 12), P1[1] + 16 * Math.sin(a1 + (da * k) / 12)]); }
        const dArc = (bx) => Math.min(...arcP.map(([x, y]) => Math.hypot(Math.max(bx[0] - x, 0, x - bx[2]), Math.max(bx[1] - y, 0, y - bx[3]))));
        let best = null, bd = Infinity;
        for (const an of ["start", "end", "middle"]) for (let k = 0; k < 24; k++) for (const rr of [8, 12, 16]) { const th = (k * Math.PI) / 12, x = P1[0] + rr * Math.cos(th) + (an === "start" ? 4 : an === "end" ? -4 : 0), y = P1[1] + (rr + 4) * Math.sin(th) + 4, bx = an === "start" ? [x, y - 11, x + wl, y + 1] : an === "end" ? [x - wl, y - 11, x, y + 1] : [x - wl / 2, y - 11, x + wl / 2, y + 1];
          if ((an === "start" ? Math.cos(th) > 0.2 : an === "end" ? Math.cos(th) < -0.2 : Math.abs(Math.cos(th)) < 0.5) && okBox(bx)) { const dv = dArc(bx); if (dv < bd - 0.5) { bd = dv; best = [x, y, an]; } } }
        gl = best ? t(f1(best[0]), f1(best[1]), txt, "f-accent f-txt", best[2], 12) : t(f1(i === 0 ? P1[0] + 24 : P1[0] - 24), f1(P1[1] - 7), txt, "f-accent f-txt", i === 0 ? "start" : "end", 12); }
      gg += gl; }
    }
    return svg(320, 168, gg, "triangle quelconque");
  }

  // Cylindre (13.11, retour testeur) : base arrière en pointillés, rayon sur la face du haut, hauteur en cote.
  // 24.11 (galerie : « cylindres tous identiques ») : proportions des valeurs données.
  /* 30.11 (même règle que le cône, commentaire de l'auteur du 29.11) : SCHÉMA, h/r ramené entre 0,7 et 2,5 ; étiquette du
     rayon posée sur le rayon (dans l'ellipse du haut) s'il y a la place, sinon au bout du rayon, à droite du bord — la cote
     de hauteur passe alors à gauche ; figure élargie si une étiquette sortait du cadre. */
  function cylinder(lr, lh) {
    /* 01.12 b (/contenu, 3D de 11e) : « d = … » = diamètre, tracé en entier sur l'ellipse du haut (avant : posé sur un rayon),
       et la forme suit le rayon d ÷ 2. */
    const sr = String(lr == null ? "" : lr), sh = String(lh == null ? "" : lh), isD = /^\s*d\b/.test(sr), r0 = num(sr) && isD ? num(sr) / 2 : num(sr), h0 = num(sh);
    let k = r0 && h0 ? h0 / r0 : 1.43; const forced = k < 0.7 - 1e-9 || k > 2.5 + 1e-9; k = Math.max(0.7, Math.min(2.5, k));
    const R = Math.min(80, 120 / k), H = R * k, ry = Math.max(7, R * 0.23), top = 22 + ry, bot = top + H, w13 = (x) => x.length * 7;
    // Étiquette du rayon dans l'ellipse du haut : le bord arrière doit passer au-dessus du corps des lettres aux deux bouts.
    const wr = w13(sr), m = isD ? 0 : R / 2, rim = (x) => ry * Math.sqrt(Math.max(0, 1 - (x / R) ** 2));
    const inside = !sr || (isD ? wr / 2 <= R - 4 && rim(wr / 2) >= 12.5 : m - wr / 2 >= 4 && m + wr / 2 <= R - 2 && Math.min(rim(m - wr / 2), rim(m + wr / 2)) >= 12.5);
    const coteLeft = !inside, wh = (sh.length || 1) * 7.6;
    const lo = coteLeft ? -R - 20 - 10 - wh : -R, hi = coteLeft ? R + 6 + wr : R + 20 + 10 + wh;
    const X0 = Math.max(135, 6 - lo), W = Math.max(300, Math.ceil(X0 + hi + 6)), xl = X0 - R, xr = X0 + R;
    const A = (sw, cls, extra = "") => '<path d="M' + f1(xl) + " " + f1(bot) + " A" + f1(R) + " " + f1(ry) + " 0 0 " + sw + " " + f1(xr) + " " + f1(bot) + '" class="' + cls + '" fill="none" ' + extra + "/>";
    let g = '<path d="M' + f1(xl) + " " + f1(top) + " L" + f1(xl) + " " + f1(bot) + " A" + f1(R) + " " + f1(ry) + " 0 0 0 " + f1(xr) + " " + f1(bot) + " L" + f1(xr) + " " + f1(top) + ' Z" fill="var(--blue-soft)" stroke="none"/>';
    g += A(1, "f-line", 'stroke-dasharray="5 4"') + A(0, "f-line") + L(f1(xl), f1(top), f1(xl), f1(bot)) + L(f1(xr), f1(top), f1(xr), f1(bot));
    g += '<ellipse cx="' + X0 + '" cy="' + f1(top) + '" rx="' + f1(R) + '" ry="' + f1(ry) + '" class="f-shape2"/>' + '<circle cx="' + X0 + '" cy="' + f1(top) + '" r="2.5" fill="var(--ink)"/>' + L(isD ? f1(xl) : X0, f1(top), f1(xr), f1(top), "f-accent", 'stroke-width="2.2"');
    const cx = coteLeft ? xl - 20 : xr + 20;
    g += L(f1(cx), f1(top), f1(cx), f1(bot)) + L(f1(cx - 5), f1(top), f1(cx + 5), f1(top)) + L(f1(cx - 5), f1(bot), f1(cx + 5), f1(bot));
    const rT = !sr ? "" : inside ? t(f1(X0 + m), f1(isD ? top - 5 : top - 3), sr, "f-accent f-txt", "middle", 13) : t(f1(xr + 6), f1(top + 5), sr, "f-accent f-txt", "start", 13);
    const Hs = Math.round(bot + ry + (forced ? 22 : 12));
    return svg(W, Hs, g + rT + t(f1(coteLeft ? cx - 10 : cx + 10), f1((top + bot) / 2 + 5), sh, "f-txt", coteLeft ? "end" : "start") + (forced ? noScale(W - 4, Hs - 6) : ""), "cylindre");
  }

  // 30.11 : axes tracés par-dessus le disque (ils étaient cachés dessous), étiquette du côté opposé à l'axe vertical.
  function unitLine(axis, v, label) {
    const cx = 150, cy = 98, r = 75;
    let g = defs() + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="f-shape"/>' + unitAxes(cx, cy, r);
    if (axis === "y") g += L(50, f1(cy - v * r), 250, f1(cy - v * r), "f-accent", 'stroke-width="2" stroke-dasharray="6 4"') + t(254, f1(cy - v * r + 4), label, "f-accent f-txt", "start", 12);
    else g += L(f1(cx + v * r), 8, f1(cx + v * r), 188, "f-accent", 'stroke-width="2" stroke-dasharray="6 4"') + (v < -0.01 ? t(f1(cx + v * r - 5), 16, label, "f-accent f-txt", "end", 12) : t(f1(cx + v * r + 5), 16, label, "f-accent f-txt", "start", 12));
    return svg(320, 196, g, "cercle trigonométrique");
  }

  /* 28.11 (audit des figures, /contenu figures) : figures pour des questions qui n'en avaient pas. Toujours les seules
     données de l'énoncé ; jamais la réponse ni une valeur calculée. */
  // Hexagone régulier découpé en six triangles équilatéraux depuis le centre (un triangle teinté) ; ls = côté.
  function hexTri(ls) {
    const cx = 150, cy = 86, r = 72, pts = Array.from({ length: 6 }, (_, i) => [+(cx + r * Math.cos((Math.PI / 3) * i)).toFixed(1), +(cy - r * Math.sin((Math.PI / 3) * i)).toFixed(1)]);
    let g = P(pts, "f-shape") + '<polygon points="' + [[cx, cy], pts[4], pts[5]].map((p) => p.join(",")).join(" ") + '" fill="var(--margin)" fill-opacity="0.25" stroke="none"/>';
    pts.forEach((p) => (g += L(cx, cy, p[0], p[1], "f-line", 'stroke-dasharray="5 4"')));
    return svg(300, 182, g + '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + t(cx, f1(pts[4][1] + 20), ls), "hexagone régulier découpé en six triangles équilatéraux");
  }
  // Disque inscrit dans un carré : la partie hors du disque est teintée ; ls = côté du carré.
  function squareDisk(ls) {
    const x = 85, y = 12, s = 130;
    const g = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" style="fill:var(--margin);fill-opacity:0.25;stroke:var(--ink);stroke-width:1.6"/>' + '<circle cx="' + (x + s / 2) + '" cy="' + (y + s / 2) + '" r="' + s / 2 + '" class="f-shape"/>';
    return svg(300, 166, g + t(x + s / 2, y + s + 20, ls), "disque inscrit dans un carré");
  }
  /* 01.12 c (/contenu, 10e ch. 2, évaluation commune 10e LS Q11.1) : carré dont on retire un quart de disque centré en un
     sommet (rayon = côté) ; la partie qui reste est teintée ; ls = côté du carré. */
  function quarterSquare(ls) {
    const x = 85, y = 12, s = 130;
    const g = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" style="fill:var(--margin);fill-opacity:0.25;stroke:var(--ink);stroke-width:1.6"/>' + '<path d="M' + x + "," + (y + s) + " L" + (x + s) + "," + (y + s) + " A" + s + "," + s + " 0 0,0 " + x + "," + y + ' Z" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.6"/>' + '<circle cx="' + x + '" cy="' + (y + s) + '" r="3" class="f-dot"/>';
    return svg(300, 166, g + t(x + s / 2, y + s + 20, ls), "carré dont on a retiré un quart de disque");
  }
  /* 01.12 d (/contenu, 10e ch. 7, évaluation commune 10e Q10) : rectangle dont on a retiré un carré dans le coin supérieur
     gauche (terrasse) ; lw, lh = côtés du rectangle (bas, droite), lx = côté du carré (sur ses deux côtés intérieurs). */
  function notchRect(lw, lh, lx) {
    const x = 50, y = 14, W = 210, H = 100, s = 64;
    const g = P([[x, y + H], [x + W, y + H], [x + W, y], [x + s, y], [x + s, y + s], [x, y + s]], "f-shape");
    return svg(300, H + 42, g + t(x + W / 2, y + H + 22, lw) + t(x + W + 8, y + H / 2 + 5, lh, "f-txt", "start") + t(x + s * 0.4, y + s - 7, lx, "f-accent f-txt") + t(x + s - 7, y + s * 0.4 + 5, lx, "f-accent f-txt", "end"), "rectangle dont on a retiré un carré dans un coin");
  }
  // Gélule (vue de profil) : cylindre terminé par deux demi-boules ; d = diamètre, L = longueur totale (vd, vL : valeurs pour l'échelle).
  function capsule(ld, lL, vd, vL) {
    /* 09.12 (commentaire auteur : « on a l'impression que d = 6 est aussi la hauteur du cylindre ») : le diamètre n'est plus
       un trait au milieu de la partie cylindrique, mais une cote à gauche de la gélule (même style que la longueur). */
    const C = 175, u = Math.min(230 / vL, 90 / vd), r = (vd * u) / 2, w = vL * u, x0 = C - w / 2, x1 = C + w / 2, cy = r + 28;
    let g = '<path d="M' + f1(x0 + r) + "," + f1(cy - r) + " L" + f1(x1 - r) + "," + f1(cy - r) + " A" + f1(r) + "," + f1(r) + " 0 0 1 " + f1(x1 - r) + "," + f1(cy + r) + " L" + f1(x0 + r) + "," + f1(cy + r) + " A" + f1(r) + "," + f1(r) + " 0 0 1 " + f1(x0 + r) + "," + f1(cy - r) + ' Z" class="f-shape"/>';
    g += L(f1(x0 + r), f1(cy - r), f1(x0 + r), f1(cy + r), "f-line", 'stroke-dasharray="4 4"') + L(f1(x1 - r), f1(cy - r), f1(x1 - r), f1(cy + r), "f-line", 'stroke-dasharray="4 4"');
    const xd = x0 - 12;
    g += L(f1(xd), f1(cy - r), f1(xd), f1(cy + r), "f-accent", 'stroke-width="2"') + L(f1(xd - 5), f1(cy - r), f1(xd + 5), f1(cy - r), "f-accent") + L(f1(xd - 5), f1(cy + r), f1(xd + 5), f1(cy + r), "f-accent") + t(f1(xd), f1(cy - r - 7), ld, "f-accent f-txt", "middle", 13);
    const yb = cy + r + 16;
    g += L(f1(x0), yb, f1(x1), yb) + L(f1(x0), yb - 5, f1(x0), yb + 5) + L(f1(x1), yb - 5, f1(x1), yb + 5) + t(C, yb + 18, lL);
    return svg(330, Math.round(yb + 26), g, "gélule : cylindre et deux demi-boules");
  }
  // Cornet de glace : cône pointe en bas, surmonté d'une demi-boule de même rayon (vr, vh : valeurs pour l'échelle).
  function iceCone(lr, lh, vr, vh) {
    /* 30.11 : schéma, h/r du cône ramené entre 0,7 et 2,6 (aiguille à 4,5 pour h = 9, r = 2) ; cote de hauteur de la couleur de son étiquette */ const kk = Math.max(0.7, Math.min(2.6, vh / vr)), R = Math.min(70, 150 / (kk + 1)), H = R * kk, ry = Math.max(6, R * 0.22), by = 14 + R, cx = 168;
    let g = '<path d="M' + f1(cx - R) + "," + f1(by) + " A" + f1(R) + "," + f1(R) + " 0 0 1 " + f1(cx + R) + "," + f1(by) + ' Z" class="f-shape2"/>';
    g += P([[cx - R, by], [cx + R, by], [cx, by + H]].map((p) => p.map(f1)), "f-shape") + '<ellipse cx="' + cx + '" cy="' + f1(by) + '" rx="' + f1(R) + '" ry="' + f1(ry) + '" class="f-line"/>';
    g += L(cx, f1(by), f1(cx + R), f1(by), "f-accent", 'stroke-width="2"') + L(cx, f1(by), cx, f1(by + H), "f-accent", 'stroke-dasharray="5 4"');
    const xl = cx - R - 14; // hauteur du cône en cote à gauche, rayon à droite du bord (sans chevauchement)
    const A = 'style="stroke:var(--margin)"'; g += L(f1(xl), f1(by), f1(xl), f1(by + H), "f-line", A) + L(f1(xl - 5), f1(by), f1(xl + 5), f1(by), "f-line", A) + L(f1(xl - 5), f1(by + H), f1(xl + 5), f1(by + H), "f-line", A) + t(f1(xl - 7), f1(by + H / 2 + 5), lh, "f-accent f-txt", "end", 13);
    g += t(f1(cx + R + 6), f1(by + 4), lr, "f-accent f-txt", "start", 12);
    return svg(300, Math.round(by + H + 14), g, "cornet : cône et demi-boule");
  }
  /* 12.12 (/contenu, volcomp N1 sans figure : deux cubes empilés, pavé surmonté d'un cube, pavé dont on découpe un coin,
     cylindre surmonté d'un cône) : solides composés en perspective cavalière (fuyantes à 45°, réduction 0,35), à l'échelle
     des longueurs de l'énoncé, seulement leurs cotes (jamais un volume calculé).
     kind = "cubes" (o.a, o.b : arêtes, le plus petit dessus), "pavecube" (o.L, o.l, o.h, o.c : cube posé dans le coin avant
     gauche), "coin" (o.L, o.l, o.h, o.c : cube enlevé au coin avant droit du haut), "cylcone" (o.v : volume du cylindre,
     cône de même base et de même hauteur). o.u : unité affichée. */
  function solComp(kind, o) {
    const U = " " + (o.u || "cm"), kk = 0.35;
    if (kind === "cylcone") {
      const cx = 130, R = 62, ry = 14, yb = 178, yt = 108, ya = 38, D = 'stroke-dasharray="5 4"';
      let g = '<path d="M' + (cx - R) + "," + yt + " L" + (cx - R) + "," + yb + " A" + R + "," + ry + " 0 0 0 " + (cx + R) + "," + yb + " L" + (cx + R) + "," + yt + ' Z" class="f-shape"/>';
      g += '<path d="M' + (cx - R) + "," + yb + " A" + R + "," + ry + " 0 0 1 " + (cx + R) + "," + yb + '" class="f-line" fill="none" ' + D + "/>";
      g += P([[cx - R, yt], [cx, ya], [cx + R, yt]], "f-shape2") + '<path d="M' + (cx - R) + "," + yt + " A" + R + "," + ry + " 0 0 0 " + (cx + R) + "," + yt + '" class="f-shape2"/>';
      g += '<path d="M' + (cx - R) + "," + yt + " A" + R + "," + ry + " 0 0 1 " + (cx + R) + "," + yt + '" class="f-line" fill="none" ' + D + "/>";
      const xh = cx + R + 16, bar = (y0, y1, lab) => L(xh, y0, xh, y1) + L(xh - 4, y0, xh + 4, y0) + L(xh - 4, y1, xh + 4, y1) + t(xh + 7, f1((y0 + y1) / 2 + 5), lab, "f-txt", "start", 13);
      g += bar(yt, yb, "h") + bar(ya, yt, "h") + t(cx, f1((yt + yb) / 2 + 12), o.v + " cm³", "f-txt", "middle", 13) + t(cx, f1((yt + yb) / 2 - 8), "cylindre", "f-txt", "middle", 11) + t(cx, yt - 30, "cône", "f-txt", "middle", 11);
      return svg(300, 196, g, "cylindre surmonté d'un cône de même base et de même hauteur");
    }
    const boxes = kind === "cubes" ? (() => { const B = Math.max(o.a, o.b), s = Math.min(o.a, o.b); return [[0, 0, 0, B, B, B], [0, 0, B, s, s, s]]; })()
      : kind === "pavecube" ? [[0, 0, 0, o.L, o.l, o.h], [0, 0, o.h, o.c, o.c, o.c]]
      : kind === "marches" ? [[0, 0, 0, o.a, o.l, o.h1], [o.a, 0, 0, o.b, o.l, o.h2]] /* 12.12 : deux pavés côte à côte (marches), volcomp N1 */
      : [[0, 0, 0, o.L, o.l, o.h]];
    const xs = [], ys = [];
    for (const [x, y, z, w, d, h] of boxes) { xs.push(x, x + w + d * kk); ys.push(z, z + h + d * kk); }
    const wx = Math.max(...xs), hz = Math.max(...ys), u = Math.min(170 / wx, 140 / hz), x0 = 70, y0 = 24 + hz * u;
    const Pr = (X, Y, Z) => [+(x0 + X * u + Y * u * kk).toFixed(1), +(y0 - Z * u - Y * u * kk).toFixed(1)];
    const F = (pts, cls) => P(pts.map((q) => Pr(...q)), cls);
    let g = "";
    if (kind === "coin") {
      const { L: a, l: b, h: c, c: e } = o;
      g += F([[0, 0, c], [a - e, 0, c], [a - e, e, c], [a, e, c], [a, b, c], [0, b, c]], "f-shape2");
      g += F([[a, 0, 0], [a, b, 0], [a, b, c], [a, e, c], [a, e, c - e], [a, 0, c - e]], "f-shape2");
      g += F([[0, 0, 0], [a, 0, 0], [a, 0, c - e], [a - e, 0, c - e], [a - e, 0, c], [0, 0, c]], "f-shape");
      g += F([[a - e, 0, c - e], [a, 0, c - e], [a, e, c - e], [a - e, e, c - e]], "f-shape2") + F([[a - e, e, c - e], [a, e, c - e], [a, e, c], [a - e, e, c]], "f-shape") + F([[a - e, 0, c - e], [a - e, e, c - e], [a - e, e, c], [a - e, 0, c]], "f-shape2");
      /* coin enlevé : arêtes du pavé d'origine en pointillé */
      const D = 'stroke-dasharray="4 4"', q1 = Pr(a - e, 0, c), q2 = Pr(a, 0, c), q3 = Pr(a, 0, c - e), q4 = Pr(a, e, c);
      g += L(...q1, ...q2, "f-line", D) + L(...q2, ...q3, "f-line", D) + L(...q2, ...q4, "f-line", D);
      const m = Pr(a - e, 0, c - e / 2); /* cote de l'arête du cube enlevé : à gauche de son arête verticale, dans la face avant */
      g += t(f1(m[0] - 6), f1(m[1] + 5), e + U, "f-txt", "end", 12);
    } else for (const [x, y, z, w, d, h] of boxes) {
      g += F([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], "f-shape2") + F([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], "f-shape2") + F([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], "f-shape");
    }
    if (kind === "marches") { const lab = (v) => v + U, p1 = Pr(0, 0, o.h1 / 2), pa = Pr(o.a / 2, 0, 0), pb = Pr(o.a + o.b / 2, 0, 0), p2 = Pr(o.a + o.b, o.l, o.h2 / 2), pd = Pr(o.a + o.b, o.l / 2, 0); /* h2 à droite de l'arête arrière, profondeur sous l'arête du bas : hors des traits */
      g += t(f1(p1[0] - 7), f1(p1[1] + 5), lab(o.h1), "f-txt", "end", 13) + t(pa[0], f1(pa[1] + 17), lab(o.a), "f-txt", "middle", 13) + t(pb[0], f1(pb[1] + 17), lab(o.b), "f-txt", "middle", 13)
        + t(f1(p2[0] + 7), f1(p2[1] + 5), lab(o.h2), "f-txt", "start", 13) + t(f1(pd[0] + 6), f1(pd[1] + 14), lab(o.l), "f-txt", "start", 13);
      return svg(300, Math.round(y0 + 30), g, "deux pavés côte à côte, de même profondeur (deux marches)"); }
    /* cotes : arêtes verticales avant gauche (hauteur de chaque bloc), largeur dessous, profondeur à droite */
    const [bx, by, bz, bw, bd, bh] = boxes[0], lab = (v) => v + U;
    const pL = Pr(bx, 0, bz + bh / 2); g += t(f1(pL[0] - 7), f1(pL[1] + 5), lab(kind === "cubes" ? bh : o.h), "f-txt", "end", 13);
    if (kind !== "cubes") { const pb = Pr(bw / 2, 0, 0), pd = Pr(bw, bd / 2, 0); g += t(pb[0], f1(pb[1] + 17), lab(o.L), "f-txt", "middle", 13) + t(f1(pd[0] + 8), f1(pd[1] + 8), lab(o.l), "f-txt", "start", 13); }
    if (boxes[1]) { const [, , z1, , , h1] = boxes[1], p2 = Pr(0, 0, z1 + h1 / 2); g += t(f1(p2[0] - 7), f1(p2[1] + 5), lab(h1), "f-txt", "end", 13); }
    return svg(300, Math.round(y0 + 30), g, kind === "coin" ? "pavé dont on a enlevé un cube au coin" : kind === "cubes" ? "deux cubes empilés" : "pavé surmonté d'un cube");
  }
  // Cube percé d'un trou cylindrique de part en part (perpendiculaire à la face avant) ; k = rayon / arête (pour l'échelle).
  function cubeHole(la, lr, k) {
    const x = 70, y = 50, s = 110, dx = 39, dy = -39, D = 'stroke-dasharray="5 4"', rr = Math.max(8, Math.min(0.42, k) * s), cx = x + s / 2, cy = y + s / 2;
    const F = [[x, y + s], [x + s, y + s], [x + s, y], [x, y]], B = F.map((p) => [p[0] + dx, p[1] + dy]);
    let g = P(F, "f-shape") + P([F[3], F[2], B[2], B[3]], "f-shape2") + P([F[1], B[1], B[2], F[2]], "f-shape2");
    g += L(B[0][0], B[0][1], F[0][0], F[0][1], "f-line", D) + L(B[0][0], B[0][1], B[1][0], B[1][1], "f-line", D) + L(B[0][0], B[0][1], B[3][0], B[3][1], "f-line", D);
    g += '<circle cx="' + f1(cx + dx) + '" cy="' + f1(cy + dy) + '" r="' + f1(rr) + '" class="f-line" stroke-dasharray="4 4"/>' + '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(rr) + '" class="f-soft"/>';
    g += L(cx, cy, f1(cx + rr), cy, "f-accent", 'stroke-width="2"') + '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';
    return svg(300, 190, g + (cx + rr + 5 + String(lr).length * 7.5 <= x + s - 4 ? t(f1(cx + rr + 5), cy + 5, lr, "f-accent f-txt", "start", 13) : t(f1(cx + rr / 2), cy - 6, lr, "f-accent f-txt f-halo-t", "middle", 13)) /* 30.11 (lot figures 2 : « r = 3 » au bout du rayon débordait sur l'arête du cube) : au bout du rayon seulement s'il tient dans la face, sinon sur le rayon, détouré */ /* 30.11 (audit) : petit trou, « r = 1 » coupait le cercle → au bout du rayon, hors du trou */ + t(x + s / 2, y + s + 20, la) + t(x + s + dx / 2 + 8, y + s + dy / 2 + 8, la, "f-txt", "start"), "cube percé d'un trou cylindrique");
  }
  // Demi-boule (bol) : bord en ellipse, rayon marqué.
  // 30.11 : étiquette posée sur le rayon, dans l'ellipse du bord (elle flottait au-dessus du bord arrière, à 20 px du rayon).
  function halfBall(lr) {
    const cx = 150, cy = 42, R = 90, ry = 22;
    let g = '<path d="M' + (cx - R) + "," + cy + " A" + R + "," + R + " 0 0 0 " + (cx + R) + "," + cy + ' Z" class="f-shape"/>' + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + R + '" ry="' + ry + '" class="f-shape2"/>';
    g += L(cx, cy, cx + R, cy, "f-accent", 'stroke-width="2"') + '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="var(--ink)"/>';
    return svg(300, cy + R + 12, g + t(cx + R * 0.45, cy - 5, lr, "f-accent f-txt", "middle", 13), "demi-boule");
  }
  // Boule coupée par un plan (vue en coupe) : rayon R de la boule, distance d du centre au plan, rayon r de la section.
  // vR, vd : valeurs pour l'échelle (la position du plan suit l'énoncé) ; étiquettes vides = non affichées.
  function ballCut(vR, vd, labs = {}) {
    const cx = 150, cy = 92, R = 76, e = Math.max(0.12, Math.min(0.88, vd / vR)) * R, hy = cy - e, hw = Math.sqrt(R * R - e * e);
    let g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="f-shape"/>' + '<ellipse cx="' + cx + '" cy="' + f1(hy) + '" rx="' + f1(hw) + '" ry="' + f1(Math.max(5, hw * 0.18)) + '" class="f-shape2"/>';
    g += L(cx, cy, cx, f1(hy), "f-line", 'stroke-dasharray="5 4"') + L(cx, cy, f1(cx + hw), f1(hy), "f-line", 'style="stroke:var(--blue);stroke-width:2"') + L(cx, f1(hy), f1(cx + hw), f1(hy), "f-accent", 'stroke-width="2"');
    g += '<path d="M' + (cx + 8) + "," + f1(hy) + " L" + (cx + 8) + "," + f1(hy + 8) + " L" + cx + "," + f1(hy + 8) + '" class="f-line" fill="none"/>' + '<circle cx="' + cx + '" cy="' + cy + '" r="3" class="f-dot"/>' + t(cx - 8, cy + 14, "O", "f-txt", "end", 13);
    if (labs.d) g += t(cx - 6, f1((cy + hy) / 2 + 4), labs.d, "f-txt", "end", 13);
    if (labs.R) g += t(f1(cx + hw / 2 + 10), f1((cy + hy) / 2 + 12), labs.R, "f-blue f-txt", "start", 13);
    if (labs.r) g += t(f1(cx + hw / 2), f1(hy - 9), labs.r, "f-accent f-txt", "middle", 13);
    return svg(300, 180, g, "boule coupée par un plan");
  }

  /* 10.12 (/contenu, « Je sais… » de 9e : représenter une fraction, reconnaître un développement) : figures sans la réponse.
     fracArea : barre, quadrillage ou disque découpé en d parts égales, parts « on » coloriées (indices), jamais de fraction écrite ;
     fracLine : droite graduée de 0 à u, d graduations par unité, entiers seuls étiquetés, points marqués par une lettre ;
     nets : 2 à 4 développements (cases [colonne, ligne]) numérotés (1)…(4) ; netNum : un développement aux faces numérotées. */
  function fracArea(kind, d, on, opt = {}) {
    const S = new Set(on), st = ' style="stroke:var(--ink);stroke-width:1.3"';
    let b = "";
    if (kind === "disk") {
      const cx = 170, cy = 78, r = 66, P = (k) => [cx + r * Math.sin((2 * Math.PI * k) / d), cy - r * Math.cos((2 * Math.PI * k) / d)];
      for (let k = 0; k < d; k++) { const [x1, y1] = P(k), [x2, y2] = P(k + 1);
        b += '<path d="M' + cx + "," + cy + " L" + f1(x1) + "," + f1(y1) + " A" + r + "," + r + " 0 0 1 " + f1(x2) + "," + f1(y2) + ' Z" class="' + (S.has(k) ? "f-fill" : "f-soft") + '"' + st + "/>"; }
      return svg(340, 156, b, "disque découpé en " + d + " parts égales");
    }
    const rows = kind === "grid" ? opt.r || 2 : 1, cols = d / rows, cw = Math.min(280 / cols, 46), ch = kind === "grid" ? Math.min(120 / rows, cw) : 40, x0 = (340 - cols * cw) / 2, y0 = 12;
    for (let k = 0; k < d; k++) { const x = x0 + (k % cols) * cw, y = y0 + Math.floor(k / cols) * ch;
      b += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(cw) + '" height="' + f1(ch) + '" class="' + (S.has(k) ? "f-fill" : "f-soft") + '"' + st + "/>"; }
    return svg(340, y0 + rows * ch + 12, b, (kind === "grid" ? "quadrillage" : "bande") + " découpé en " + d + " parts égales");
  }
  function fracLine(u, d, marks) {
    const x0 = 22, x1 = 318, X = (v) => x0 + (v / u) * (x1 - x0);
    let b = L(x0 - 8, 60, x1 + 12, 60, "f-line", 'marker-end="url(#arr)"');
    for (let k = 0; k <= u * d; k++) { const big = k % d === 0; b += L(f1(X(k / d)), big ? 50 : 54, f1(X(k / d)), big ? 70 : 66, "f-line"); if (big) b += t(f1(X(k / d)), 90, k / d, "f-txt f-tick", "middle", 13); }
    (marks || []).forEach(([v, lab]) => { b += '<circle cx="' + f1(X(v)) + '" cy="60" r="5" class="f-dot"/>' + t(f1(X(v)), 40, lab, "f-accent f-txt", "middle", 15); });
    return svg(340, 100, defs() + b, "droite graduée de 0 à " + u + ", " + d + " graduations par unité");
  }
  function nets(list) {
    const cw = 170, chh = 96; let b = "";
    list.forEach((cells, i) => { const ox = (i % 2) * cw, oy = Math.floor(i / 2) * chh, mx = Math.max(...cells.map((c) => c[0])) + 1, my = Math.max(...cells.map((c) => c[1])) + 1, z = Math.min(26, 140 / mx, 66 / my), dx = ox + 22 + (140 - mx * z) / 2, dy = oy + 20 + (66 - my * z) / 2;
      b += t(ox + 12, oy + 18, "(" + (i + 1) + ")", "f-accent f-txt", "middle", 13);
      cells.forEach(([x, y]) => { b += '<rect x="' + f1(dx + x * z) + '" y="' + f1(dy + y * z) + '" width="' + f1(z) + '" height="' + f1(z) + '" class="f-fill2"/>'; }); });
    return svg(340, Math.ceil(list.length / 2) * chh + 4, b, list.length + " développements numérotés");
  }
  function netNum(cells, labels) {
    const mx = Math.max(...cells.map((c) => c[0])) + 1, my = Math.max(...cells.map((c) => c[1])) + 1, z = Math.min(44, 300 / mx, 150 / my), dx = (340 - mx * z) / 2, dy = 10;
    let b = "";
    cells.forEach(([x, y], i) => { b += '<rect x="' + f1(dx + x * z) + '" y="' + f1(dy + y * z) + '" width="' + f1(z) + '" height="' + f1(z) + '" class="f-fill2"/>' + t(f1(dx + x * z + z / 2), f1(dy + y * z + z / 2 + 6), labels[i], "f-txt", "middle", 16); });
    return svg(340, dy + my * z + 10, b, "développement d'un cube aux faces numérotées");
  }
  /* 10.12 (/contenu, « Je sais… » de 9e : axes et centre de symétrie d'une figure) : polygone ou lettre seuls, sans axe tracé. */
  function symFig(kind) {
    const P = { carre: [[110, 20], [230, 20], [230, 140], [110, 140]], rectangle: [[70, 35], [270, 35], [270, 125], [70, 125]], losange: [[170, 10], [260, 80], [170, 150], [80, 80]],
      parallelogramme: [[100, 30], [280, 30], [240, 130], [60, 130]], isocele: [[170, 12], [240, 145], [100, 145]], trapeze: [[120, 30], [220, 30], [270, 130], [70, 130]],
      cerfvolant: [[170, 10], [240, 60], [170, 150], [100, 60]] }[kind];
    const reg = { equilateral: 3, pentagone: 5, hexagone: 6, octogone: 8, heptagone: 7 }[kind];
    if (P || reg) { const pts = P || Array.from({ length: reg }, (_, k) => [170 + 72 * Math.cos(-Math.PI / 2 + (2 * Math.PI * k) / reg), (reg === 3 ? 100 : 82) + 72 * Math.sin(-Math.PI / 2 + (2 * Math.PI * k) / reg)]);
      return svg(340, 160, '<polygon points="' + pts.map((q) => f1(q[0]) + "," + f1(q[1])).join(" ") + '" class="f-fill2"/>', "figure : " + kind); }
    return svg(340, 160, t(170, 128, kind, "f-txt", "middle", 130) /* 18.12 (/contenu, robot) : lettre 150 px → 130 px, boîte du texte (jambage compris) dans le cadre */.replace("<text", '<text style="font-family:Arial,Helvetica,sans-serif;font-weight:700"'), "lettre " + kind);
  }
  return { num, triPts, solveTri, rightMark, arcMark, sideLab, unitLine, cylinder, unitCircle, anyTriangle, parabola, trigTriangle, circleAngles, numberLine, fractionBars, percentBar, rightTriangle, thales, rectFig, triangleFig, trapezoid, disk, pipeSection, square, box, cube, pyramid, cone, hexTri, squareDisk, quarterSquare, notchRect, capsule, iceCone, cubeHole, solComp, halfBall, ballCut, scaling, lineGraph, fractionOf, prioSteps, areaSquare, tiles, fmt, fracArea, fracLine, nets, netNum, symFig };
})();
