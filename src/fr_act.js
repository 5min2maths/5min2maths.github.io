// Leçons actives des notions françaises du 25.11 au soir (src/fr_fin.js) : symax, mediatrice, echelle6, proba6 (6e), empil
// (5e), compdiff (2nde), posrelc (1re), intmaj, suiteint (Tle). Vraies manipulations (curseurs) : on vérifie au lâcher.
// Chaque leçon a son « Retiens » limité à ce que les défis présentent (règle du 15.11). Paquet « fr » (build.py), chargé
// après active.js ; brique « slide » recopiée de act_col34b.js (fichier autonome).
(function () {
  if (typeof ACTIVE === "undefined") return;
  const nb = (v) => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "−");
  const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
  const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
  const L = (x1, y1, x2, y2, cls = "f-line", w = 1.6, dash) => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" class="${cls}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const Pg = (pts, cls, ex = "") => `<polygon points="${pts.map((p) => p.map((v) => (+v).toFixed(1)).join(",")).join(" ")}" class="${cls}"${ex}/>`;
  const dot = (x, y, cls = "f-dot", r = 5) => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" class="${cls}"/>`;
  const plain = (h) => `<div class="act-out">${h}</div>`;

  // ---------- repère 2D : o = { xr, yr, H, gx, gy, lx, ly, fns [{ f, cls, from, to }], segs, pts, polys, lab } ----------
  let UID = 0;
  const graph = (o) => {
    const W = 320, m = 8, H = o.H || 220, [x0, x1] = o.xr, [y0, y1] = o.yr, X = (v) => m + ((v - x0) / (x1 - x0)) * (W - 2 * m), Y = (v) => H - m - ((v - y0) / (y1 - y0)) * (H - 2 * m), id = "fra" + ++UID;
    let g = "", c = "";
    for (let v = Math.ceil(x0 / o.gx) * o.gx; v <= x1 + 1e-9; v += o.gx) g += L(X(v), Y(y0), X(v), Y(y1), "f-grid", 0.7);
    for (let v = Math.ceil(y0 / o.gy) * o.gy; v <= y1 + 1e-9; v += o.gy) g += L(X(x0), Y(v), X(x1), Y(v), "f-grid", 0.7);
    const ya = Math.min(Math.max(0, y0), y1), xa = Math.min(Math.max(0, x0), x1);
    g += L(X(x0), Y(ya), X(x1), Y(ya), "f-line", 1.2) + L(X(xa), Y(y0), X(xa), Y(y1), "f-line", 1.2);
    for (let v = Math.ceil(x0 / o.lx) * o.lx; v <= x1 + 1e-9; v += o.lx) if (Math.abs(v) > 1e-9) g += T(X(v), Math.min(Y(ya) + 13, H - 2), nb(+v.toFixed(4)), "middle", 10, "f-txt f-tick");
    for (let v = Math.ceil(y0 / o.ly) * o.ly; v <= y1 + 1e-9; v += o.ly) if (Math.abs(v) > 1e-9) g += T(Math.max(X(xa) - 4, 22), Y(v) + 3.5, nb(+v.toFixed(4)), "end", 10, "f-txt f-tick");
    for (const [P, cls, op] of o.polys || []) c += `<polygon points="${P.map(([x, y]) => X(x).toFixed(1) + "," + Y(Math.max(y0, Math.min(y1, y))).toFixed(1)).join(" ")}" class="${cls || "f-fill2"}" style="stroke:none;opacity:${op || 0.6}"/>`;
    for (const F of o.fns || []) { let d = "", pen = false; const a = Math.max(x0, F.from ?? x0), b = Math.min(x1, F.to ?? x1);
      for (let i = 0; i <= 240; i++) { const x = a + ((b - a) * i) / 240, y = F.f(x); if (!isFinite(y) || y < y0 - 2 * (y1 - y0) || y > y1 + 2 * (y1 - y0)) { pen = false; continue; } d += (pen ? "L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1) + " "; pen = true; }
      c += `<path d="${d}" class="${F.cls || "f-blue"}" fill="none" stroke-width="2.4"/>`; }
    for (const [xa2, ya2, xb, yb, cls, w, dash] of o.segs || []) c += L(X(xa2), Y(ya2), X(xb), Y(yb), cls || "f-line", w || 2, dash);
    let p = ""; for (const [x, y, lab, cls] of o.pts || []) { p += dot(X(x), Y(y), cls || "f-dot", 4.5); if (lab) p += T(X(x) + 8, Y(y) - 7, lab, "start", 12); }
    return svg(W, H, `<defs><clipPath id="${id}"><rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}"/></clipPath></defs>${g}<g clip-path="url(#${id})">${c}</g>${p}`, o.lab || "repère");
  };

  // ---------- brique « slide » (curseurs ; copie de act_col34b.js, sans question tapée) ----------
  const slide = (o) => (box, onWin) => {
    let step = 0, st = null, done = false;
    const start = () => {
      st = Object.assign({}, o.init(step));
      const cs = o.ctl(step);
      box.innerHTML = `<div class="s2c-fig"></div>` + cs.map((c) => `<label class="dyn-ctl"><span class="small">${c.lab} : <b class="s2c-v" data-k="${c.k}"></b></span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step || 1}" value="${st[c.k]}" aria-label="${c.lab}"></label>`).join("") +
        `<div class="act-out s2c-out" aria-live="polite"></div><div class="small muted">${(typeof o.note === "function" ? o.note(step) : o.note) || "Fais glisser " + (cs.length > 1 ? "les curseurs" : "le curseur") + " : on vérifie quand tu lâches."}</div>`;
      box.querySelectorAll('input[type="range"]').forEach((inp) => {
        inp.oninput = () => { if (done) return; st[inp.dataset.k] = +inp.value; refresh(); };
        inp.onchange = () => { if (done) return; st[inp.dataset.k] = +inp.value; refresh(); check(); };
      });
      refresh();
    };
    const refresh = () => {
      box.querySelector(".s2c-fig").innerHTML = o.fig(st, step);
      box.querySelectorAll(".s2c-v").forEach((b) => (b.textContent = o.fmt ? o.fmt(b.dataset.k, st[b.dataset.k], step) : nb(st[b.dataset.k])));
      box.querySelector(".s2c-out").innerHTML = o.out(st, step);
    };
    const check = () => {
      if (done) return;
      const mm = o.goal[step](st);
      if (!mm) { const t = o.miss && o.miss(st, step); if (t) $hint(box, t); else { const el = box.querySelector(".act-hint"); if (el) el.textContent = ""; } return; }
      onWin(step, mm); step++;
      if (step < o.goal.length) start(); else done = true;
    };
    start();
  };
  const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

  // ---------- figures ----------
  /* quadrillage cols × rows, axe vertical x = v ou horizontal y = h, points [x, y, nom, cls] */
  const grid = (o) => { const s = 22, W = o.cols * s + 24, H = o.rows * s + 24, gx = (x) => 12 + x * s, gy = (y) => 12 + (o.rows - y) * s; let g = "";
    for (let i = 0; i <= o.cols; i++) g += L(gx(i), gy(0), gx(i), gy(o.rows), "f-grid", 0.9);
    for (let j = 0; j <= o.rows; j++) g += L(gx(0), gy(j), gx(o.cols), gy(j), "f-grid", 0.9);
    if (o.v !== undefined) g += L(gx(o.v), gy(0) + 6, gx(o.v), gy(o.rows) - 6, "f-accent", 2.4, "7 4") + T(gx(o.v) + 5, gy(o.rows) + 3, "(d)", "start", 12, "f-accent f-txt");
    if (o.h !== undefined) g += L(gx(0) - 6, gy(o.h), gx(o.cols) + 6, gy(o.h), "f-accent", 2.4, "7 4") + T(gx(o.cols) - 3, gy(o.h) - 5, "(d)", "end", 12, "f-accent f-txt");
    for (const [a, b] of o.segs || []) g += L(gx(a[0]), gy(a[1]), gx(b[0]), gy(b[1]), "f-line", 1.2, "3 3");
    for (const [x, y, nm, cls] of o.pts) g += dot(gx(x), gy(y), cls) + T(gx(x) + 7, gy(y) - 7, nm, "start", 13);
    return svg(W, H, g, o.lab || "quadrillage"); };
  /* empilement (perspective cavalière) : h[x][y], x de gauche à droite, y de l'avant vers l'arrière */
  const cubes = (h) => { const nx = h.length, ny = h[0].length, s = 28, k = 0.42 * s, P = (x, y, z) => [x * s + y * k, -z * s - y * k], Hm = 4;
    const [a] = P(0, 0, 0), [b] = P(nx, ny, 0), top = P(0, ny, Hm)[1], ox = (320 - (b - a)) / 2 - a, oy = 10 - top, Q = (x, y, z) => { const [u, v] = P(x, y, z); return [ox + u, oy + v]; };
    let g = "";
    for (let y = ny - 1; y >= 0; y--) for (let x = 0; x < nx; x++) for (let z = 0; z < h[x][y]; z++) {
      g += Pg([Q(x, y, z), Q(x + 1, y, z), Q(x + 1, y, z + 1), Q(x, y, z + 1)], "f-shape", ' stroke-width="1.3"');
      g += Pg([Q(x, y, z + 1), Q(x + 1, y, z + 1), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], "f-shape2", ' stroke-width="1.3"');
      g += Pg([Q(x + 1, y, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x + 1, y, z + 1)], "f-shape", ' style="fill:var(--blue);fill-opacity:.5" stroke-width="1.3"'); }
    return svg(320, Math.round(oy + 6), g, "empilement de cubes"); };
  const faceView = (f) => { const s = 20; let g = ""; f.forEach((z, x) => { for (let k = 0; k < z; k++) g += `<rect x="${110 + x * s}" y="${8 + (3 - k) * s}" width="${s}" height="${s}" class="f-shape2"/>`; }); return svg(320, 100, g + T(100, 70, "vue de face", "end", 11), "vue de face à obtenir"); };

  Object.assign(ACTIVE, {
    // =========================== 6e ===========================
    symax: {
      retiens: { regle: "Le symétrique \\(A'\\) de \\(A\\) par rapport à \\((d)\\) est sur la perpendiculaire à \\((d)\\) passant par \\(A\\), à la même distance de \\((d)\\), de l'autre côté : \\((d)\\) est la médiatrice de \\([AA']\\).",
        exemple: ["Axe vertical : \\(A\\) à 3 carreaux à gauche de \\((d)\\), \\(A'\\) à 3 carreaux à droite, sur la même ligne.", "Axe horizontal : \\(A\\) à 2 carreaux au-dessus, \\(A'\\) à 2 carreaux au-dessous, sur la même colonne."],
        piege: "On ne fait pas glisser le point le long de l'axe : \\(A'\\) reste sur la perpendiculaire à \\((d)\\)." },
      predict: { q: "A est à 3 carreaux à gauche d'un axe vertical (d). Où est son symétrique A' ?", choices: ["3 carreaux à droite de (d), même ligne", "6 carreaux à droite de (d)", "3 carreaux au-dessous de A"], good: 0,
        why: "On plie le long de (d) : A vient se poser à la même distance de l'axe, de l'autre côté, sur la même ligne." },
      defis: ["Place A', le symétrique de A par rapport à l'axe vertical (d).", "Même chose avec un axe horizontal."],
      play: slide({
        ctl: () => [{ k: "x", lab: "Colonne de A'", min: 0, max: 12 }, { k: "y", lab: "Ligne de A'", min: 0, max: 8 }],
        init: (s) => (s ? { x: 4, y: 4 } : { x: 6, y: 2 }),
        fig: (st, s) => grid(s ? { cols: 12, rows: 8, h: 3, pts: [[8, 6, "A"], [st.x, st.y, "A'", "f-fill"]], segs: [[[8, 6], [st.x, st.y]]], lab: "point A, axe horizontal et point A'" } : { cols: 12, rows: 8, v: 5, pts: [[2, 5, "A"], [st.x, st.y, "A'", "f-fill"]], segs: [[[2, 5], [st.x, st.y]]], lab: "point A, axe vertical et point A'" }),
        out: (st, s) => s ? "A est à <b>3</b> carreaux au-dessus de (d). A' est à " + nb(Math.abs(st.y - 3)) + " carreau(x) " + (st.y >= 3 ? "au-dessus" : "au-dessous") + (st.x === 8 ? ", sur la même colonne." : ", pas sur la même colonne que A.")
          : "A est à <b>3</b> carreaux à gauche de (d). A' est à " + nb(Math.abs(st.x - 5)) + " carreau(x) " + (st.x >= 5 ? "à droite" : "à gauche") + (st.y === 5 ? ", sur la même ligne." : ", pas sur la même ligne que A."),
        goal: [(st) => (st.x === 8 && st.y === 5 ? "A' est à 3 carreaux à droite de (d), sur la même ligne que A : (d) coupe [AA'] en son milieu, à angle droit." : ""),
          (st) => (st.x === 8 && st.y === 0 ? "A' est à 3 carreaux au-dessous de (d), sur la même colonne que A." : "")],
        miss: (st, s) => (s ? (st.x !== 8 ? "A' doit rester sur la colonne de A (perpendiculaire à l'axe)." : "Même distance à l'axe que A, de l'autre côté.") : (st.y !== 5 ? "A' doit rester sur la ligne de A (perpendiculaire à l'axe)." : "Même distance à l'axe que A, de l'autre côté.")),
      }),
    },

    mediatrice: {
      retiens: { regle: "Un point \\(M\\) est sur la médiatrice de \\([AB]\\) exactement quand \\(MA = MB\\). La médiatrice est la perpendiculaire à \\([AB]\\) en son milieu.",
        exemple: ["\\(A\\) en 2, \\(B\\) en 8 : les points à égale distance de \\(A\\) et de \\(B\\) sont sur la droite verticale qui passe par 5.", "\\(A\\) en 1, \\(B\\) en 7 : médiatrice en 4."],
        piege: "Le point doit être à égale distance des deux extrémités, à n'importe quelle hauteur : la médiatrice est une droite, pas un seul point." },
      predict: { q: "A est en 2 et B en 8 sur une droite graduée. Les points à égale distance de A et de B sont…", choices: ["sur la perpendiculaire en 5", "seulement le point 5", "sur la droite (AB)"], good: 0,
        why: "Tous les points de la perpendiculaire à [AB] en son milieu (5) sont à égale distance de A et de B : c'est la médiatrice." },
      defis: ["Déplace M (à 4 unités au-dessus de l'axe) pour que MA = MB.", "Même chose avec A en 1, B en 7 et M à 3 unités au-dessus."],
      play: slide({
        ctl: () => [{ k: "x", lab: "Abscisse de M", min: 0, max: 10, step: 0.5 }],
        init: (s) => ({ x: s ? 6 : 2 }),
        fig: (st, s) => { const A = s ? 1 : 2, B = s ? 7 : 8, h = s ? 3 : 4; return graph({ xr: [-0.5, 10.5], yr: [-1, 5], gx: 1, gy: 1, lx: 1, ly: 1, H: 200, segs: [[A, 0, B, 0, "f-line", 3], [A, 0, st.x, h, "f-blue", 2], [B, 0, st.x, h, "f-blue", 2]], pts: [[A, 0, "A"], [B, 0, "B"], [st.x, h, "M", "f-fill"]], lab: "segment AB et point M" }); },
        out: (st, s) => { const A = s ? 1 : 2, B = s ? 7 : 8, h = s ? 3 : 4, ma = Math.hypot(st.x - A, h), mb = Math.hypot(st.x - B, h); return "MA ≈ <b>" + nb(+ma.toFixed(2)) + "</b> · MB ≈ <b>" + nb(+mb.toFixed(2)) + "</b>" + (near(ma, mb) ? " : égales" : ""); },
        goal: [(st) => (st.x === 5 ? "MA = MB = √(3² + 4²) = 5 : M est sur la perpendiculaire à [AB] en son milieu (5), la médiatrice." : ""),
          (st) => (st.x === 4 ? "M est au-dessus du milieu 4 de [AB] : MA = MB. Quelle que soit la hauteur, la médiatrice passe par le milieu." : "")],
        miss: (st) => "Rapproche M du point de l'axe qui est à mi-chemin entre A et B.",
      }),
    },

    echelle6: {
      retiens: { regle: "Échelle \\(\\frac{1}{n}\\) : 1 cm sur le plan représente \\(n\\) cm en réalité. Longueur sur le plan = longueur réelle ÷ \\(n\\), dans la même unité.",
        exemple: ["Mur de 6 m = 600 cm, dessiné par 3 cm : \\(600 \\div 3 = 200\\), échelle \\(\\frac{1}{200}\\).", "Carte au \\(\\frac{1}{25\\,000}\\) : 2 km = 200 000 cm, sur la carte \\(200\\,000 \\div 25\\,000 = 8\\) cm."],
        piege: "Convertis avant de diviser : 6 m ÷ 3 cm ne donne pas l'échelle, 600 cm ÷ 3 cm oui." },
      predict: { q: "Sur un plan au 1/100, un mur de 4 m mesure…", choices: ["4 cm", "40 cm", "400 cm"], good: 0,
        why: "4 m = 400 cm ; au 1/100, on divise par 100 : 4 cm sur le plan." },
      defis: ["Choisis l'échelle pour qu'un mur de 6 m mesure 3 cm sur le plan.", "Carte au 1/25 000 : règle la longueur sur la carte pour représenter 2 km."],
      play: slide({
        ctl: (s) => [s ? { k: "c", lab: "Longueur sur la carte (cm)", min: 1, max: 12, step: 0.5 } : { k: "n", lab: "Échelle 1/n, n", min: 50, max: 500, step: 50 }],
        init: (s) => (s ? { c: 3 } : { n: 100 }),
        fig: (st, s) => { const cmv = s ? st.c : 600 / st.n, px = Math.min(300, cmv * 25); return svg(320, 70, L(10, 30, 10 + px, 30, "f-accent", 5) + L(10, 22, 10, 38) + L(10 + px, 22, 10 + px, 38) + T(10, 58, "0", "middle", 11) + T(10 + Math.min(px, 290), 58, nb(+cmv.toFixed(2)) + " cm", "middle", 11), "segment dessiné sur le plan"); },
        out: (st, s) => s ? nb(st.c) + " cm × 25 000 = " + nb(st.c * 25000) + " cm = <b>" + nb(st.c * 0.25) + " km</b> en réalité" : "6 m = 600 cm ; au 1/" + st.n + " : 600 ÷ " + st.n + " = <b>" + nb(+(600 / st.n).toFixed(2)) + " cm</b> sur le plan",
        goal: [(st) => (st.n === 200 ? "Au 1/200 : 600 cm ÷ 200 = 3 cm. On divise la longueur réelle par la longueur du plan, en cm : 600 ÷ 3 = 200." : ""), (st) => (st.c === 8 ? "8 cm × 25 000 = 200 000 cm = 2 km (1 km = 100 000 cm)." : "")],
        miss: (st, s) => (s ? "2 km = 200 000 cm ; divise par 25 000." : "Plus n est grand, plus le dessin est petit."),
      }),
    },

    proba6: {
      retiens: { regle: "Quand toutes les issues ont la même chance : \\(P = \\frac{\\text{issues favorables}}{\\text{issues possibles}}\\). Ajouter des boules rouges change les deux nombres.",
        exemple: ["2 rouges et 6 bleues : \\(P(\\text{rouge}) = \\frac{2}{8} = \\frac{1}{4}\\).", "9 rouges et 6 bleues : \\(P(\\text{rouge}) = \\frac{9}{15} = 0{,}6\\)."],
        piege: "On divise par le nombre total de boules, pas par le nombre de boules bleues." },
      predict: { q: "Un sac contient 2 boules rouges et 6 bleues. La probabilité de tirer une rouge est…", choices: ["1/4", "1/3", "2/6"], good: 0,
        why: "8 boules en tout, dont 2 rouges : 2/8 = 1/4. (2/6 compare les rouges aux bleues, pas au total.)" },
      defis: ["Le sac contient 6 boules bleues. Mets des rouges pour que P(rouge) = 1/4.", "Maintenant pour que P(rouge) = 0,6."],
      play: slide({
        ctl: () => [{ k: "r", lab: "Boules rouges", min: 0, max: 12 }],
        init: (s) => ({ r: s ? 3 : 0 }),
        fig: (st) => FIG.urn({ rouges: st.r, bleues: 6 }),
        out: (st) => "P(rouge) = " + st.r + "/" + (st.r + 6) + " ≈ <b>" + nb(+(st.r / (st.r + 6)).toFixed(3)) + "</b>",
        goal: [(st) => (st.r === 2 ? "2 rouges sur 8 boules : 2/8 = 1/4." : ""), (st) => (st.r === 9 ? "9 rouges sur 15 boules : 9/15 = 3/5 = 0,6." : "")],
        miss: (st, s) => (s ? "0,6 = 3/5 : il faut 3 rouges pour 2 bleues." : "1/4 : une boule sur quatre est rouge."),
      }),
    },

    // =========================== 5e ===========================
    empil: {
      retiens: { regle: "Vue de face : dans chaque colonne, autant de carrés que la pile la plus haute. Nombre de cubes : on additionne les hauteurs de toutes les piles.",
        exemple: ["Piles de derrière 3, 1, 2 devant des piles de 1 : vue de face 3, 1, 2.", "Avec 3 cubes devant et 9 derrière : 12 cubes, quelle que soit la façon de répartir les 9."],
        piege: "Sur la vue de face, les piles de devant et de derrière ne s'additionnent pas : on voit la plus haute." },
      predict: { q: "Une pile de 3 cubes est derrière une pile de 1 cube. Sur la vue de face, cette colonne montre…", choices: ["3 carrés", "4 carrés", "1 carré"], good: 0,
        why: "De face, on voit la pile la plus haute (3) ; la pile de devant cache le bas de celle de derrière." },
      defis: ["Règle les piles de derrière pour obtenir la vue de face dessinée (3, 1, 2).", "Obtiens un empilement de 12 cubes en tout."],
      play: slide({
        ctl: () => [{ k: "a", lab: "Pile de gauche (derrière)", min: 1, max: 4 }, { k: "b", lab: "Pile du milieu (derrière)", min: 1, max: 4 }, { k: "c", lab: "Pile de droite (derrière)", min: 1, max: 4 }],
        init: (s) => (s ? { a: 2, b: 2, c: 2 } : { a: 1, b: 2, c: 4 }),
        fig: (st, s) => cubes([[1, st.a], [1, st.b], [1, st.c]]) + (s ? "" : faceView([3, 1, 2])),
        out: (st) => "Vue de face : " + [st.a, st.b, st.c].join(", ") + " · nombre de cubes : 3 + " + st.a + " + " + st.b + " + " + st.c + " = <b>" + (3 + st.a + st.b + st.c) + "</b>",
        goal: [(st) => (st.a === 3 && st.b === 1 && st.c === 2 ? "Les piles de derrière (3, 1, 2) dépassent celles de devant (1) : la vue de face montre 3, 1 et 2 carrés." : ""),
          (st) => (st.a + st.b + st.c === 9 ? "3 cubes devant + " + (st.a + st.b + st.c) + " derrière = 12 cubes (on compte aussi les cubes cachés en bas)." : "")],
        miss: (st, s) => (s ? "Compte aussi les 3 cubes de la rangée de devant." : "Chaque colonne de la vue de face montre la pile la plus haute."),
        note: (s) => "Fais glisser les curseurs : on vérifie quand tu lâches.",
      }),
    },

    // =========================== 2nde ===========================
    compdiff: {
      retiens: { regle: "Pour comparer \\(A\\) et \\(B\\), on étudie le signe de \\(A - B\\). Si \\(A\\) et \\(B\\) sont positifs, on peut comparer \\(\\frac{A}{B}\\) à 1.",
        exemple: ["\\(A = x^2 + 9\\), \\(B = 6x\\) : \\(A - B = (x - 3)^2 \\geqslant 0\\), égal à 0 seulement pour \\(x = 3\\).", "\\(\\frac{2^{10}}{1\\,000} = 1{,}024 > 1\\) : \\(2^{10} > 1\\,000\\), alors que \\(2^9 = 512\\)."],
        piege: "Un quotient se compare à 1 (pas à 0), et seulement pour des nombres positifs." },
      predict: { q: "Pour tout x, comparer x² + 9 et 6x : laquelle est vraie ?", choices: ["x² + 9 ≥ 6x toujours", "x² + 9 < 6x pour x grand", "Ça dépend de x"], good: 0,
        why: "x² + 9 − 6x = (x − 3)², un carré : jamais négatif. Donc x² + 9 ≥ 6x pour tout x." },
      defis: ["A = x² + 9 et B = 6x. Trouve x qui rend A − B le plus petit possible.", "Trouve le plus petit entier n tel que 2ⁿ ÷ 1 000 > 1."],
      play: slide({
        ctl: (s) => [s ? { k: "n", lab: "n", min: 1, max: 14 } : { k: "x", lab: "x", min: -2, max: 8, step: 0.5 }],
        init: (s) => (s ? { n: 4 } : { x: 0 }),
        fig: (st, s) => s ? graph({ xr: [0, 15], yr: [0, 2.2], gx: 1, gy: 0.2, lx: 2, ly: 0.4, H: 170, segs: [[0, 1, 15, 1, "f-accent", 2, "6 4"], [st.n, 0, st.n, Math.min(2.2, 2 ** st.n / 1000), "f-blue", 6]], lab: "quotient 2 puissance n sur 1000" })
          : graph({ xr: [-2.5, 8.5], yr: [-5, 90], gx: 1, gy: 10, lx: 2, ly: 20, H: 200, fns: [{ f: (x) => x * x + 9, cls: "f-blue" }, { f: (x) => 6 * x, cls: "f-accent" }], segs: [[st.x, 6 * st.x, st.x, st.x * st.x + 9, "f-line", 3]], lab: "courbes de A et B" }),
        out: (st, s) => s ? "2^" + st.n + " = " + (2 ** st.n) + " ; quotient 2^" + st.n + " ÷ 1 000 = <b>" + nb(2 ** st.n / 1000) + "</b>" + (2 ** st.n > 1000 ? " > 1" : " < 1") : "A = " + nb(st.x * st.x + 9) + " · B = " + nb(6 * st.x) + " · A − B = <b>" + nb(st.x * st.x + 9 - 6 * st.x) + "</b>",
        goal: [(st) => (st.x === 3 ? "A − B = (x − 3)² vaut 0 en x = 3 et reste positif ailleurs : A ≥ B pour tout x." : ""), (st) => (st.n === 10 ? "2¹⁰ = 1 024 : le quotient 1,024 dépasse 1 (pour n = 9, 0,512 < 1)." : "")],
        miss: (st, s) => (s ? (2 ** st.n > 1000 ? "Le quotient dépasse 1, mais cherche le plus petit n." : "Le quotient est encore inférieur à 1.") : "Le segment mesure A − B : rends-le le plus court possible."),
      }),
    },

    // =========================== 1re ===========================
    posrelc: {
      retiens: { regle: "On étudie le signe de \\(d(x) = f(x) - g(x)\\) : \\(d(x) > 0\\), \\(C_f\\) au-dessus ; \\(d(x) = 0\\), point commun ; \\(d(x) < 0\\), au-dessous.",
        exemple: ["\\(f(x) = x^2\\), \\(g(x) = x + 2\\) : \\(d(x) = (x - 2)(x + 1)\\), points communs en \\(-1\\) et 2.", "Entre \\(-1\\) et 2, \\(d(x) < 0\\) : la parabole est sous la droite ; l'écart est le plus grand en \\(x = \\frac{1}{2}\\)."],
        piege: "On compare \\(f(x)\\) et \\(g(x)\\) pour un même \\(x\\) : c'est le signe de la différence qui compte." },
      predict: { q: "f(x) = x² et g(x) = x + 2. En x = 0, la parabole est…", choices: ["sous la droite", "sur la droite", "au-dessus de la droite"], good: 0,
        why: "f(0) = 0 et g(0) = 2 : d(0) = −2 < 0, la parabole est au-dessous." },
      defis: ["Déplace x jusqu'au point commun d'abscisse positive.", "Trouve x où la parabole est le plus loin sous la droite."],
      play: slide({
        ctl: () => [{ k: "x", lab: "x", min: -3, max: 4, step: 0.5 }],
        init: (s) => ({ x: s ? -2 : 0 }),
        fig: (st) => graph({ xr: [-3.3, 4.3], yr: [-2, 10], gx: 1, gy: 1, lx: 1, ly: 2, H: 220, fns: [{ f: (x) => x * x, cls: "f-blue" }, { f: (x) => x + 2, cls: "f-accent" }], segs: [[st.x, st.x * st.x, st.x, st.x + 2, "f-line", 3]], pts: [[st.x, st.x * st.x, "", "f-dot"]], lab: "parabole et droite" }),
        out: (st) => { const d = st.x * st.x - st.x - 2; return "f(x) = " + nb(st.x * st.x) + " · g(x) = " + nb(st.x + 2) + " · d(x) = f(x) − g(x) = <b>" + nb(d) + "</b> : " + (d > 0 ? "C_f au-dessus" : d < 0 ? "C_f au-dessous" : "point commun"); },
        goal: [(st) => (st.x === 2 ? "d(2) = 4 − 4 = 0 : point commun. d(x) = (x − 2)(x + 1) s'annule aussi en −1." : ""), (st) => (st.x === 0.5 ? "d(0,5) = −2,25 : c'est le minimum de d (sommet en x = 1/2), le plus grand écart sous la droite." : "")],
        miss: (st, s) => (s ? "Cherche le x où d(x) est le plus négatif." : "Le segment doit disparaître (d(x) = 0), avec x > 0."),
      }),
    },

    // =========================== Tle ===========================
    intmaj: {
      retiens: { regle: "Pour une fonction décroissante sur \\([a \\,;\\, b]\\), les rectangles de hauteur la valeur à droite sont sous la courbe, ceux de hauteur la valeur à gauche au-dessus : ils encadrent l'intégrale. Avec \\(n\\) rectangles, l'écart vaut \\(\\frac{(b - a)(f(a) - f(b))}{n}\\).",
        exemple: ["\\(\\int_1^2 \\frac{dx}{x}\\) avec 5 rectangles : écart \\(\\frac{1 \\times 0{,}5}{5} = 0{,}1\\).", "Avec 9 rectangles : écart \\(\\frac{0{,}5}{9} \\approx 0{,}056\\)."],
        piege: "Plus on prend de rectangles, plus l'encadrement est précis : l'écart est divisé par \\(n\\)." },
      predict: { q: "On encadre ∫₁² dx/x avec des rectangles. Si on double leur nombre, l'écart entre le minorant et le majorant…", choices: ["est divisé par 2", "ne change pas", "est divisé par 4"], good: 0,
        why: "Pour une fonction monotone, l'écart vaut (b − a)(f(a) − f(b)) ÷ n : il est divisé par 2 quand n double." },
      defis: ["Choisis le plus petit nombre de rectangles pour un écart au plus égal à 0,1.", "Et pour un écart inférieur à 0,06."],
      play: slide({
        ctl: () => [{ k: "n", lab: "Nombre de rectangles", min: 1, max: 12 }],
        init: (s) => ({ n: s ? 2 : 1 }),
        fig: (st) => { const n = st.n, h = 1 / n, polys = []; for (let k = 0; k < n; k++) { const a = 1 + k * h, b = a + h; polys.push([[[a, 0], [b, 0], [b, 1 / a], [a, 1 / a]], "f-soft", 0.8], [[[a, 0], [b, 0], [b, 1 / b], [a, 1 / b]], "f-fill2", 0.9]); }
          return graph({ xr: [0.8, 2.2], yr: [-0.1, 1.15], gx: 0.1, gy: 0.1, lx: 0.2, ly: 0.2, H: 210, polys, fns: [{ f: (x) => 1 / x, from: 0.85, cls: "f-blue" }], lab: "rectangles sous et sur la courbe de 1/x" }); },
        out: (st) => { const n = st.n; let lo = 0, up = 0; for (let k = 0; k < n; k++) { up += 1 / (n + k); lo += 1 / (n + k + 1); } return "minorant ≈ " + nb(+lo.toFixed(4)) + " · majorant ≈ " + nb(+up.toFixed(4)) + " · écart = 0,5 ÷ " + n + " ≈ <b>" + nb(+(0.5 / n).toFixed(4)) + "</b>"; },
        goal: [(st) => (st.n === 5 ? "Écart 0,5 ÷ 5 = 0,1 : 0,646 ≤ ln 2 ≤ 0,746." : ""), (st) => (st.n === 9 ? "Écart 0,5 ÷ 9 ≈ 0,056 < 0,06 (avec 8 : 0,0625, trop grand)." : "")],
        miss: (st, s) => (0.5 / st.n <= (s ? 0.06 : 0.1) ? "L'écart convient, mais cherche le plus petit nombre de rectangles." : "Écart encore trop grand : ajoute des rectangles."),
      }),
    },

    suiteint: {
      retiens: { regle: "\\(I_n = \\int_0^1 x^n\\,dx = \\frac{1}{n + 1}\\). Sur \\([0 \\,;\\, 1]\\), \\(x^{n+1} \\leqslant x^n\\) : la suite décroît, et tend vers 0.",
        exemple: ["\\(I_4 = \\frac{1}{5} = 0{,}2\\).", "\\(I_n < 0{,}1 \\iff n + 1 > 10 \\iff n \\geqslant 10\\)."],
        piege: "\\(I_9 = \\frac{1}{10} = 0{,}1\\) n'est pas strictement inférieur à 0,1." },
      predict: { q: "Sur [0 ; 1], quand n augmente, l'aire sous la courbe de xⁿ…", choices: ["diminue", "augmente", "reste la même"], good: 0,
        why: "Pour 0 ≤ x ≤ 1, x^(n+1) = x · xⁿ ≤ xⁿ : la courbe descend, l'aire diminue (elle vaut 1/(n + 1))." },
      defis: ["Trouve n pour que l'aire Iₙ vaille 0,2.", "Trouve le plus petit n tel que Iₙ < 0,1."],
      play: slide({
        ctl: () => [{ k: "n", lab: "n", min: 0, max: 14 }],
        init: (s) => ({ n: s ? 3 : 1 }),
        fig: (st) => { const n = st.n, P = [[0, 0]]; for (let i = 0; i <= 60; i++) P.push([i / 60, (i / 60) ** n]); P.push([1, 0]);
          return graph({ xr: [-0.1, 1.15], yr: [-0.1, 1.15], gx: 0.1, gy: 0.1, lx: 0.2, ly: 0.2, H: 230, polys: [[P, "f-fill2", 0.8]], fns: [{ f: (x) => x ** n, from: 0, to: 1, cls: "f-blue" }], lab: "aire sous x puissance n entre 0 et 1" }); },
        out: (st) => "Iₙ = 1/(n + 1) = 1/" + (st.n + 1) + " ≈ <b>" + nb(+(1 / (st.n + 1)).toFixed(4)) + "</b>",
        goal: [(st) => (st.n === 4 ? "I₄ = 1/5 = 0,2." : ""), (st) => (st.n === 10 ? "I₁₀ = 1/11 ≈ 0,091 < 0,1 ; I₉ = 0,1 exactement, pas strictement inférieur." : "")],
        miss: (st, s) => (s ? (1 / (st.n + 1) < 0.1 ? "C'est inférieur à 0,1, mais cherche le plus petit n." : "Iₙ est encore au moins égal à 0,1.") : "Iₙ = 1/(n + 1) : pour 0,2 = 1/5, que vaut n + 1 ?"),
      }),
    },
  });
})();
/* 04.12 après-midi (/contenu, restes du collège français) : leçons écrites pour une classe du collège français (lues par
   lessonOf, src/app.js ; ici, paquet « frx » de France seule, pour ne pas alourdir les classes suisses). */
const LFR = (titre, intro, regle, exemple, piege) => ({ titre, intro, regle, exemple, piege }); /* même forme que L_ (src/lessons.js, chargé après) */
const LESSON_FR_G = {
  angles: [{ g: [7], L: LFR("Angles et parallélisme", "Deux droites coupées par une sécante forment des paires d'angles.",
    "Deux angles opposés par le sommet ont la même mesure. Si deux droites parallèles sont coupées par une sécante, les angles alternes-internes ont la même mesure, et les angles correspondants aussi. Réciproquement, si deux angles alternes-internes (ou correspondants) ont la même mesure, les deux droites sont parallèles.",
    ["Deux parallèles et une sécante : un angle de \\(65°\\) ; son alterne-interne mesure aussi \\(65°\\), l'angle voisin sur la même droite \\(180° - 65° = 115°\\).", "Angles correspondants de \\(72°\\) et \\(70°\\) : les deux droites ne sont pas parallèles."],
    "Les angles alternes-internes n'ont la même mesure que si les droites sont parallèles.") }],
  lectgraph: [{ g: [8], L: LFR("Lire et interpréter un graphique", "Un graphique montre comment une grandeur varie en fonction d'une autre (souvent le temps).",
    "Pour lire une valeur : on part de l'axe des abscisses, on va jusqu'à la courbe, puis on lit l'ordonnée. Pour retrouver un instant : on part de l'axe des ordonnées, on va jusqu'à la courbe, puis on lit l'abscisse ; il peut y avoir plusieurs réponses. Un palier : la grandeur ne change pas. Des points alignés avec l'origine : situation de proportionnalité.",
    ["Au bout de 3 h, la randonneuse est à 6 km du gîte : on part de 3 sur l'axe des abscisses et on lit 6 sur l'axe des ordonnées.", "Elle est à 4 km du gîte à 2 h (aller) et à 7 h (retour) : deux réponses."],
    "Ne pas confondre les deux axes : l'instant se lit en abscisse, la grandeur en ordonnée.") },
    { g: [9], act: true, L: LFR("Lire un graphique : images, antécédents", "La courbe d'une fonction \\(f\\) est formée des points de coordonnées \\((x \\,;\\, f(x))\\).",
    "Image de \\(a\\) : on part de \\(a\\) sur l'axe des abscisses, on va jusqu'à la courbe et on lit l'ordonnée, \\(f(a)\\). Antécédents de \\(b\\) : on trace la droite horizontale d'ordonnée \\(b\\) et on lit les abscisses des points où elle coupe la courbe. Un nombre a une seule image, mais il peut avoir aucun, un ou plusieurs antécédents.",
    ["La courbe passe par \\((2 \\,;\\, 5)\\) : l'image de 2 est 5, et 2 est un antécédent de 5.", "La courbe coupe l'axe des abscisses en \\(-1\\) et \\(3\\) : les antécédents de 0 sont \\(-1\\) et \\(3\\)."],
    "L'image se lit sur l'axe des ordonnées, les antécédents sur l'axe des abscisses.") }],
  affine: [{ g: [9], L: LFR("Fonctions affines", "Une fonction affine s'écrit \\(f(x) = ax + b\\) ; sa représentation graphique est une droite.",
    "\\(a\\) est le coefficient directeur : quand \\(x\\) augmente de 1, \\(f(x)\\) augmente de \\(a\\). \\(b\\) est l'ordonnée à l'origine : \\(b = f(0)\\). Avec deux points : \\(a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}\\). Si \\(b = 0\\), la fonction est linéaire : c'est une situation de proportionnalité.",
    ["\\(f(1) = 5\\) et \\(f(3) = 9\\) : \\(a = \\frac{9 - 5}{3 - 1} = 2\\), puis \\(b = 5 - 2 \\times 1 = 3\\), donc \\(f(x) = 2x + 3\\).", "Taxi : 6 € de prise en charge et 3 € par km : \\(f(x) = 3x + 6\\)."],
    "Dans le calcul de \\(a\\), différence des images et différence des \\(x\\) dans le même ordre.") }],
  pyth: [{ g: [8, 9], act: true, L: LFR("Le théorème de Pythagore", "Dans un triangle rectangle, l'hypoténuse est le côté opposé à l'angle droit ; c'est le plus long.",
    "Si le triangle \\(ABC\\) est rectangle en \\(A\\), alors \\(BC^2 = AB^2 + AC^2\\). Pour l'hypoténuse : on additionne les carrés des deux côtés de l'angle droit, puis on prend la racine carrée. Pour un côté de l'angle droit : on soustrait.",
    ["Côtés de l'angle droit 6 et 8 : \\(BC^2 = 36 + 64 = 100\\), \\(BC = 10\\).", "Hypoténuse 13, un côté de l'angle droit 5 : \\(AB^2 = 169 - 25 = 144\\), \\(AB = 12\\).", "Côtés de l'angle droit 2 et 4 : \\(BC^2 = 20\\), \\(BC = \\sqrt{20} \\approx 4{,}5\\)."],
    "On additionne les carrés, pas les longueurs : \\(6 + 8 \\neq 10\\).") }],
};


/* 04.12 après-midi (/contenu, restes du collège français : défis de niveau 4 revus en 6e, 5e et 4e avec les sondes
   tests/_def34.html et tests/_defdump.html) : défis hors programme d'une classe du collège, écartés jusqu'à la classe indiquée
   (le moteur descend au niveau 3 s'il ne reste aucun défi ; certains sont remplacés par des défis de la classe, q.fr).
   Repères : 6e cycle 3 2025, 5e cycle 4 2026, 4e et 3e attendus 2019 (tools/niveau_fr6.md … niveau_fr3.md). */
if (typeof HORS_FR !== "undefined") (function () { /* paquet « frx » (France seule), après fr_couv.js */
  const d4 = (f) => (q) => q.d === 4 && !q.fr && f(q) /* q.fr : défi propre à une classe française, jamais écarté ici */, cx = (...c) => d4((q) => c.includes(q.ctx));
  const txt = (q) => [q.q, q.sol, ...(q.parts || []).map((x) => x.label)].map((t) => String(t || "")).join(" ");
  const add = (id, rules) => { HORS_FR[id] = (HORS_FR[id] || []).concat(rules); };
  add("angtri", [[cx("polygone"), 10]]); /* angle d'un polygone régulier, (n − 2) × 180° : hors collège */
  add("decdiv", [[d4(() => true), 7]]); /* division par un décimal (9,30 ÷ 0,75 ; 18 ÷ 1,25) : 5e */
  add("fracconv", [[cx("magasins"), 9] /* évolutions successives : 3e */, [cx("periodique"), 9] /* 99x = 27, « irréductible » : 3e */]);
  add("automat", [[cx("baisse"), 7] /* évolution en % : pas en 6e */, [cx("difcarres"), 9] /* (30 + 2)(30 − 2) : 3e */]);
  add("motifs", [[cx("T", "cadre"), 7]]); /* formule en n : pas en 6e */
  add("valnum", [[cx("chute", "fahrenheit", "freinage"), 8]]); /* produit de relatifs (1,8 × (−19)), racine carrée (v² = …) : 4e */
  add("tradexpr", [[cx("programme", "phrases"), 8]]); /* carré, produit d'un nombre négatif : 4e */
  add("reduire", [[d4(() => true), 8]]); /* ax + b = cx + d (« les deux côtés sont égaux ») : 4e */
  add("eq1", [[d4(() => true), 8]]); add("probeq", [[d4(() => true), 8]]); /* deux expressions égalées : ax + b = cx + d, 4e */
  add("parenth", [[d4(() => true), 8]]); /* opposé d'une somme littérale, 6x − (2x − 8) : 4e */
  add("repere", [[cx("milieu", "passerelle", "rendez-vous"), 10]]); /* coordonnées du milieu par le calcul : 2nde (2nde.GE.04) */
  add("proba", [[d4(() => true), 9]]); /* deux tirages, deux dés, trois questions au hasard : expériences à deux épreuves, 3e */
  add("angles", [[d4(() => true), 10]]); /* angles inscrits, angle au centre, angle extérieur d'un polygone : hors collège */
  add("progcalc", [[cx("carre"), 9] /* (x + 2)² − x² : 3e */, [cx("deux-programmes"), 8] /* 3x + 5 = 4x − 2 : 4e */]);
  add("structexpr", [[cx("commun-carre", "commun2"), 9] /* facteur commun entre parenthèses : 3e */, [cx("valeur"), 8] /* 7 × (−3) : 4e */]);
  add("distrib", [[cx("double", "double1", "double2"), 9]]); /* double distributivité (défi « poulailler ») : 3e */
  add("puiss", [[d4((q) => /(?:^|[^0-9])[2-9]\^\{-\d/.test(txt(q))), 9]]); /* exposant négatif d'une base autre que 10 : 3e */
  add("quartiles", [[d4((q) => /[ée]tendue/.test(txt(q))), 9]]); /* étendue : 3e (4e.DP.02 : médiane) */
  /* 2nde (programme 2026) : projeté orthogonal par les pentes (perpendiculaires : 1re) ; probabilité d'un évènement par une partition
     de l'univers (« pas un attendu du programme » de 2nde) ; hauteur d'une balle par un trinôme à factoriser (1re) */
  add("droites", [[cx("perpendiculaire"), 11]]); add("probcond", [[cx("usine", "lycee", "depistage"), 11]]); add("eq2fact", [[cx("lancer"), 11]]);
})();


/* 04.12 après-midi (/contenu, restes du collège français) : outils communs des défis propres à une classe française (PROBX, fonction
   marquée f.fr = [G] et f.only, Engine.build) ; utilisés par les morceaux fr6, fr5, fr4, fr3 (et fr10). */
function frDefis(G) {
  const ri = R.int, pk = R.pick, r6 = (v) => Math.round(v * 1e6) / 1e6;
  const N = (v) => { const s = String(r6(v)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const X = (v) => M(N(v)), NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const SET = (vs) => ({ kind: "set", values: [...new Set(vs)].sort((a, b) => a - b) });
  const PB = (ctx, q, parts, hints, sol, fig) => ({ ctx, fr: [G], q, hints, sol, fig, parts: parts.map(([label, v, rd]) => ({ label, spec: v && typeof v === "object" ? v : Object.assign({ kind: "value", value: v }, rd ? { round: rd } : {}) })) });
  /* défi réservé à la classe G ; f.only : les autres défis de la notion n'y sont plus servis */
  const PX = (id, f) => { const g = () => { let q = null; for (let k = 0; k < 300 && !q; k++) q = f(); return q; }; g.fr = [G]; g.only = true; (PROBX[id] = PROBX[id] || []).push(g); };
  const lin = (ys) => (x) => { const i = Math.max(0, Math.min(ys.length - 2, Math.floor(x))); return ys[i] + (ys[i + 1] - ys[i]) * (x - i); };
  return { ri, pk, r6, N, X, NP, SET, PB, PX, lin };
}

// @paquet fr6 — 03.12 soir (/contenu, 6e française « prête pour le test ») : formes de 6e par niveau (VARX f.fr = [6], f.only), 6e française seule
/* 03.12 soir (/contenu, mission « 6e française prête pour le test » ; rapport tools/archive/contenu_fr6_03-12.md ; étalons
   tools/niveau_fr6.md : programme du cycle 3 2025, « Exemples de réussite » de 6e, repères de progression du cycle 4).
   Même mécanisme que le Collège (« 12o » … « 15o ») : une entrée VARX par niveau, réservée à la 6e française (f.fr = [6],
   f.only ; la question porte q.fr = [6] : jamais servie à un autre profil) ; niveaux = difficulté (1 = automatismes de 6e,
   2 et 3 = exemples de réussite de fin de 6e, 4 = défis existants) ; au moins 3 techniques (TECH de 6e par accesseurs) et
   4 formes par niveau ; formes existantes reprises par leur ctx (old) ; toujours des COPIES. Jamais de nombre négatif, de
   division par un décimal ni de calculatrice ; vocabulaire français, €, « 1 200 ». */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
  const { r6, fS, QN, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  /* nombre à la française en TeX : virgule, espace fine des milliers dès 1 000 */
  const N = (v) => { const [i, f] = String(+(+v).toFixed(6)).split("."); return (Math.abs(+i) >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const FrS = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : Fr(n / g, d / g); };
  const L6 = {}, T6 = {}, C6 = {};
  const prof6 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 6); };
  /* vocabulaire de 6e : « fraction irréductible » (notion de 4e–3e, repères de progression) → « simplifiée au maximum » */
  const voc6 = (t) => (typeof t !== "string" ? t : t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g, "Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g, (m) => (m.startsWith("fractions") ? "fractions simplifiées au maximum" : "fraction simplifiée au maximum")).replace(/irréductibles?/g, "simplifiée au maximum"));
  const C6q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [6], q: voc6(q.q), sol: voc6(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: voc6(g.ask), sol: voc6(g.sol) })); if (q.hints) o.hints = q.hints.map(voc6); return o; };
  const ok6 = (q) => !q || !q.spec || q.spec.kind !== "value" || q.spec.value >= 0; /* jamais de résultat négatif en 6e */
  const add = (id, lv, fns) => { (L6[id] = L6[id] || {})[lv] = C6q(() => { for (let t = 0; t < 25; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E6 = globalThis.__E6 || []).push(id + " " + lv + " " + e.message); } if (q && ok6(q)) return q; } return GEN[id](lv); }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx) && ok6(q)) return q; } return null; };
  /* forme de base du générateur (sans ctx) nommée pour les techniques */
  const gen = (id, lv, ctx, re, no) => () => { for (let t = 0; t < 40; t++) { const q = GEN[id](lv); if (q && !q.ctx && ok6(q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; }; /* re / no : type de question du générateur retenu / écarté */
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });

  /* =================== Nombres entiers et décimaux (6e.NC.01–24) =================== */
  /* ---------- decread ---------- */
  const nbCentiemes = () => { const x = ri(1000, 9999) + ri(1, 99) / 100, k = pk([[100, "centièmes"], [10, "dixièmes"]]), v = Math.floor(r6(x * k[0]));
    return V("Combien y a-t-il de " + k[1] + " en tout dans le nombre " + M(N(x)) + " ? (le nombre de " + k[1] + ", pas le chiffre)", v, "Il y a " + M(N(v)) + " " + k[1] + " : " + M(N(x) + " = " + N(v) + " \\times " + (k[0] === 100 ? "0{,}01" : "0{,}1") + (r6(x * k[0]) !== v ? " + \\ldots" : "")) + ".", "nb-centiemes",
      [GR("Combien de " + k[1] + " dans une unité ?", k[0], M(k[0]) + ".")], [TR(+String(Math.round(x * 100)).slice(k[0] === 100 ? -1 : -2, k[0] === 100 ? undefined : -1), "C'est le CHIFFRE des " + k[1] + " ; on demande le NOMBRE de " + k[1] + ".")]); };
  const nbDizaines = () => { const x = ri(10000, 99999) + ri(1, 9) / 10, k = pk([[10, "dizaines"], [100, "centaines"], [1000, "milliers"]]), v = Math.floor(x / k[0]);
    return V("Combien y a-t-il de " + k[1] + " en tout dans " + M(N(x)) + " ?", v, M(N(x) + " = " + N(v) + " \\times " + N(k[0]) + " + \\ldots") + " : il y a " + M(N(v)) + " " + k[1] + ".", "nb-dizaines", [], [TR(Math.floor(x / k[0]) % 10, "C'est le chiffre des " + k[1] + " ; on demande le nombre de " + k[1] + ".")]); };
  const nbMilliemes = () => { const x = ri(2, 9) + ri(1, 999) / 1000, v = Math.round(x * 1000);
    return V("Combien de millièmes y a-t-il en tout dans " + M(N(x)) + " ?", v, M(N(x) + " = " + Fr(v, "1\\,000")) + " : " + M(N(v)) + " millièmes.", "nb-milliemes", [GR("Combien de millièmes dans une unité ?", 1000, M("1\\,000") + ".")], [TR(v % 10, "C'est le chiffre des millièmes.")]); };
  const fracDec = () => { const d = pk([10, 100, 1000]), n = ri(3, d === 10 ? 99 : d === 100 ? 999 : 9999); if (n % 10 === 0) return null; const v = n / d;
    return V("Écris " + M(Fr(N(n), N(d))) + " sous forme d'un nombre décimal.", v, M(Fr(N(n), N(d)) + " = " + N(v)) + ".", "frac-dec", [], [TR(n * d, "Diviser par " + d + " : le nombre devient plus petit."), TR(n / (d * 10), "Autant de chiffres après la virgule que de zéros dans " + d + ".")]); };
  const sommeFrac = () => { const u = ri(2, 30), a = ri(1, 9), b = ri(1, 9), c = pk([[0, 1], [1, 0]]), v = r6(u + a / 10 + (c[0] ? b / 100 : b / 1000));
    const t = N(u) + " + " + Fr(a, 10) + " + " + (c[0] ? Fr(b, 100) : Fr(b, "1\\,000"));
    return V("Écris sous forme d'un nombre décimal : " + M(t), v, M(t + " = " + N(v)) + ".", "somme-fractions", [], [TR(r6(u + a / 10 + b / 100), "Attention au rang : " + (c[0] ? "centièmes" : "millièmes") + "."), TR(r6(u + a / 10 + b / 10), "Attention au rang du dernier chiffre.")]); };
  const unitesMel = () => { const u = ri(2, 9), d = ri(11, 19), c = ri(2, 9), v = r6(u + d / 10 + c / 100);
    return V("Quel nombre a " + u + " unités, " + d + " dixièmes et " + c + " centièmes ?", v, M(d) + " dixièmes = " + M(N(d / 10)) + ", donc le nombre vaut " + M(u + " + " + N(d / 10) + " + " + N(c / 100) + " = " + N(v)) + ".", "unites-melangees", [GR(M(d) + " dixièmes font combien d'unités ?", d / 10, M(N(d / 10)) + ".")], [TR(r6(u + "." + d + c), d + " dixièmes = 1 unité et " + (d - 10) + " dixièmes : il y a une retenue.")]); };
  const grands = () => { const g = ri(2, 9), m = ri(10, 999), v = g * 1e9 + m * 1e6;
    return V("Combien de millions y a-t-il en tout dans " + g + " milliards " + m + " millions ?", g * 1000 + m, M(g) + " milliards = " + M(N(g * 1000)) + " millions ; " + M(N(g * 1000) + " + " + m + " = " + N(g * 1000 + m)) + " millions (" + M(N(v)) + ").", "milliards", [GR("Combien de millions dans un milliard ?", 1000, M("1\\,000") + ".")], [TR(g * 100 + m, "Un milliard = 1 000 millions."), TR(g + m, "Il faut convertir les milliards en millions.")]); };
  const grandsChiffre = () => { const v = ri(1, 9) * 1e9 + ri(0, 999) * 1e6 + ri(100, 999) * 1e3 + ri(0, 999), r = pk([["millions", 1e6], ["centaines de millions", 1e8], ["dizaines de milliers", 1e4], ["milliards", 1e9]]);
    return V("Dans le nombre " + M(N(v)) + ", quel est le chiffre des " + r[0] + " ?", Math.floor(v / r[1]) % 10, "Le chiffre des " + r[0] + " est " + M(Math.floor(v / r[1]) % 10) + ".", "grands", [], [TR(Math.floor(v / r[1]), "On demande un CHIFFRE, pas le nombre de " + r[0] + ".")]); };
  const milliardsConv = () => { const x = ri(11, 99) / 10, v = Math.round(x * 1000);
    return V("Un pays compte " + M(N(x)) + " milliards d'habitants (en estimation). Combien de millions d'habitants cela fait-il ?", v, M(N(x) + " \\times 1\\,000 = " + N(v)) + " millions.", "milliards-conv", [], [TR(x * 100, "1 milliard = 1 000 millions."), TR(x * 1e6, "On demande le nombre de MILLIONS.")]); };
  add("decread", 1, [gen("decread", 1, "rang-chiffre"), nbCentiemes, fracDec, grandsChiffre]);
  add("decread", 2, [gen("decread", 2, "decompo"), nbDizaines, sommeFrac, grands]);
  add("decread", 3, [unitesMel, nbMilliemes, milliardsConv, gen("decread", 3, "frac-dec3")]);
  T6.decread = [["Valeur d'un chiffre selon son rang ; nombre de dixièmes, de centièmes", ["rang-chiffre", "nb-*"]], ["Fractions décimales, décompositions", ["frac-dec*", "decompo", "somme-fractions", "unites-melangees"]], ["Grands nombres (millions, milliards)", ["grands", "milliards*"]]];
  C6.decread = ["Chiffre d'un rang, nombre de centièmes, fraction décimale, milliards", "Décomposition, nombre de dizaines, somme de fractions décimales, milliards en millions", "Unités et dixièmes mêlés, nombre de millièmes, milliards, fraction décimale"];

  /* ---------- deccomp ---------- */
  const graduee = (step, lv) => () => { const a = ri(2, 30) + (step < 0.1 ? ri(1, 8) / 10 : 0), k = ri(2, 9), v = r6(a + k * step);
    return V("Sur une demi-droite graduée, le point " + M("A") + " a pour abscisse " + M(N(a)) + " et chaque petite graduation vaut " + M(N(step)) + ". Le point " + M("B") + " est " + k + " graduations plus loin que " + M("A") + ". Quelle est l'abscisse de " + M("B") + " ?", v, M(N(a) + " + " + k + " \\times " + N(step) + " = " + N(v)) + ".", lv === 1 ? "graduee" : "graduee-centiemes", [], [TR(r6(a + k), "Une graduation vaut " + N(step).replace("{,}", ",") + ", pas 1."), TR(r6(a + k * step * 10), "Vérifie la valeur d'une graduation.")]); };
  const graduee3 = () => { const a = ri(20, 89) / 10, n = pk([4, 5]), k = ri(1, n - 1), st = 0.1 / n, v = r6(a + k * st);
    return V("Sur une demi-droite graduée, l'intervalle entre " + M(N(a)) + " et " + M(N(r6(a + 0.1))) + " est partagé en " + n + " graduations égales. Quelle est l'abscisse du point placé sur la " + k + (k === 1 ? "re" : "e") + " graduation après " + M(N(a)) + " ?", v, "Une graduation vaut " + M("0{,}1 \\div " + n + " = " + N(st)) + ", donc l'abscisse est " + M(N(a) + " + " + k + " \\times " + N(st) + " = " + N(v)) + ".", "graduee3",
      [GR("Que vaut une graduation ?", st, M(N(st)) + ".")], [TR(r6(a + k / 10), "Les " + n + " graduations se partagent 0,1."), TR(r6(a + k / 100), "Une graduation vaut 0,1 ÷ " + n + ".")]); };
  const milieu = () => { const a = ri(20, 99) / 10, v = r6(a + 0.05);
    return V("Quel nombre se trouve exactement au milieu de " + M(N(a)) + " et " + M(N(r6(a + 0.1))) + " ?", v, "Entre " + M(N(a)) + " et " + M(N(r6(a + 0.1))) + " il y a " + M("0{,}1 = 0{,}10") + " ; la moitié vaut " + M("0{,}05") + " : " + M(N(v)) + ".", "milieu", [], [TR(r6(a + 0.5), "L'écart est 0,1 : sa moitié est 0,05."), TR(r6(a + 0.01), "La moitié de 0,10 est 0,05.")]); };
  const plusGrand = () => { const u = ri(0, 9), d = ri(2, 8), L = [u + d / 10, u + (d - 1) / 10 + 0.09, u + d / 100 + 0.007, r6(u + d / 10 + 0.0001)], v = Math.max(...L);
    return V("Quel est le plus grand de ces nombres : " + L.map((x) => M(N(r6(x)))).join(" ; ") + " ?", r6(v), "On compare chiffre par chiffre : " + M(N(r6(v))) + " est le plus grand.", "plus-grand-liste", [], L.filter((x) => r6(x) !== r6(v)).map((x) => TR(r6(x), "Un nombre avec plus de chiffres après la virgule n'est pas forcément plus grand."))); };
  const rangerDecr = () => { const u = ri(2, 9), L = [u + 0.1, u + 0.09, u + 0.901, u + 0.19, u + 0.011].map(r6), s = L.slice().sort((a, b) => b - a), p = ri(2, 4);
    return V("Range dans l'ordre décroissant : " + L.map((x) => M(N(x))).join(" ; ") + ". Quel nombre est en " + p + "e position ?", s[p - 1], "Ordre décroissant : " + s.map((x) => M(N(x))).join(" > ") + ".", "ranger-decr", [], [TR(L.slice().sort((a, b) => a - b)[p - 1], "Décroissant : du plus grand au plus petit.")]); };
  const intercalerCompte = (lv) => () => { if (lv === 2) { const a = ri(20, 89) / 10; return V("Combien y a-t-il de nombres à deux chiffres après la virgule strictement compris entre " + M(N(a)) + " et " + M(N(r6(a + 0.1))) + " ?", 9, "Ce sont " + M(N(r6(a + 0.01))) + ", …, " + M(N(r6(a + 0.09))) + " : 9 nombres.", "intercaler-compte", [], [TR(10, "« Strictement » : les deux bornes ne comptent pas."), TR(11, "Les bornes ne comptent pas.")]); }
    const a = ri(20, 50) / 10 + 0.05, b = r6(a + ri(15, 35) / 10), lo = Math.ceil(r6(a * 10 + 1e-9)), hi = Math.floor(r6(b * 10 - 1e-9)), v = hi - lo + 1;
    return V("Combien y a-t-il de nombres avec un seul chiffre après la virgule strictement compris entre " + M(N(r6(a))) + " et " + M(N(b)) + " ?", v, "Ce sont " + M(N(lo / 10)) + ", " + M(N((lo + 1) / 10)) + ", …, " + M(N(hi / 10)) + " : de " + lo + " à " + hi + " dixièmes, soit " + M(v) + " nombres.", "intercaler-compte3", [GR("Premier nombre ?", lo / 10, M(N(lo / 10)) + ".")], [TR(v + 1, "Compte de " + lo + " à " + hi + " : " + (hi - lo + 1) + " nombres."), TR(Math.round((b - a) * 10), "Écris le premier et le dernier, puis compte.")]); };
  add("deccomp", 1, [gen("deccomp", 1, "comparer"), graduee(0.1, 1), milieu, plusGrand]);
  add("deccomp", 2, [gen("deccomp", 2, "ranger"), graduee(0.01, 2), intercalerCompte(2), plusGrand]);
  add("deccomp", 3, [gen("deccomp", 3, "intercaler"), graduee3, rangerDecr, intercalerCompte(3)]);
  T6.deccomp = [["Comparer, ranger des nombres décimaux", ["comparer", "ranger*", "plus-grand-liste"]], ["Intercaler, encadrer", ["milieu", "intercaler*"]], ["Demi-droite graduée", ["graduee*"]]];
  C6.deccomp = ["Comparer, demi-droite graduée en dixièmes, milieu, le plus grand", "Ranger, demi-droite en centièmes, intercaler, le plus grand", "Plus petit nombre au-dessus, graduation partagée, ordre décroissant, compter"];

  /* ---------- decarr ---------- */
  const NOND = [[1, 3], [2, 3], [1, 6], [5, 6], [4, 9], [7, 9], [1, 7], [2, 7], [5, 3], [7, 6], [10, 3], [22, 7]];
  const nonDec = (rk) => () => { const [n, d] = pk(NOND), p = rk === 2 ? 100 : 10, v = Math.round((n / d) * p) / p;
    return QN("Le quotient " + M(Fr(n, d)) + " n'est pas un nombre décimal. Donne sa valeur arrondie au " + (rk === 2 ? "centième" : "dixième") + ".", v, "En posant " + M(n + " \\div " + d) + " : " + M(N(+(n / d).toFixed(4)) + "\\ldots") + ", arrondi au " + (rk === 2 ? "centième" : "dixième") + " : " + M(N(v)) + ".", { ctx: rk === 2 ? "non-decimal" : "non-decimal2", canon: String(v).replace(".", ","), guide: [GR("Division posée : quatre premiers chiffres après la virgule de " + M(n + " \\div " + d) + " ?", +(Math.floor((n / d) * 1e4) / 1e4).toFixed(4), M(N(+(Math.floor((n / d) * 1e4) / 1e4).toFixed(4))) + ".", 1e-4)], traps: [TR(Math.floor((n / d) * p) / p, "Regarde le chiffre suivant pour arrondir (troncature ≠ arrondi)."), TR(r6(d / n), "C'est " + n + " ÷ " + d + ", pas l'inverse.")] }); };
  const encadrer = (lv) => () => { if (lv === 1) { const x = ri(10, 99) + ri(1, 99) / 100; return V("Encadre " + M(N(x)) + " entre deux nombres entiers consécutifs. Quel est le plus grand des deux ?", Math.ceil(x), M(Math.floor(x) + " < " + N(x) + " < " + Math.ceil(x)) + ".", "encadrer", [], [TR(Math.floor(x), "On demande le plus GRAND des deux entiers."), TR(Math.round(x * 10) / 10, "On encadre par des ENTIERS.")]); }
    const x = ri(10, 99) + ri(1, 9) / 10 + ri(1, 9) / 100, lo = Math.floor(x * 10) / 10; return V("Encadre " + M(N(x)) + " au dixième (par deux nombres à un chiffre après la virgule qui se suivent). Quelle est la borne inférieure ?", lo, M(N(lo) + " < " + N(x) + " < " + N(r6(lo + 0.1))) + ".", "encadrer-dixieme", [], [TR(r6(lo + 0.1), "Borne INFÉRIEURE : la plus petite."), TR(Math.floor(x), "Au dixième : un chiffre après la virgule.")]); };
  const centime = () => { const x = ri(5, 60) + ri(1, 99) / 100 + ri(1, 9) / 1000; const v = Math.round(x * 100) / 100;
    return V("Un prix calculé vaut " + M(N(x)) + " €. Arrondis-le au centime d'euro.", v, "Au centime = au centième : " + M(N(v)) + " €.", "centime", [], [TR(Math.floor(x * 100) / 100, "Regarde le chiffre des millièmes pour arrondir."), TR(Math.round(x * 10) / 10, "Un centime = un centième d'euro.")]); };
  const arrondiMin = () => { const a = ri(20, 99) / 10, v = r6(a - 0.05);
    return V("Quel est le plus petit nombre à deux chiffres après la virgule dont l'arrondi au dixième est " + M(N(a)) + " ?", v, "Les nombres qui s'arrondissent à " + M(N(a)) + " vont de " + M(N(v)) + " (compris) à " + M(N(r6(a + 0.05))) + " (exclu).", "arrondi-min", [], [TR(r6(a - 0.04), N(v).replace("{,}", ",") + " s'arrondit déjà à " + N(a).replace("{,}", ",") + "."), TR(r6(a - 0.09), "Il s'arrondirait à " + N(r6(a - 0.1)).replace("{,}", ",") + ".")]); };
  const encFrac = () => { const [n, d] = pk([[25, 7], [17, 6], [11, 3], [23, 9], [19, 7], [29, 6]]), hi = Math.ceil((n / d) * 100) / 100;
    return V("Encadre " + M(Fr(n, d)) + " au centième (deux nombres à deux chiffres après la virgule qui se suivent). Quelle est la borne supérieure ?", hi, M(n + " \\div " + d + " = " + N(+(n / d).toFixed(4)) + "\\ldots") + " : " + M(N(r6(hi - 0.01)) + " < " + Fr(n, d) + " < " + N(hi)) + ".", "encadrer-fraction", [], [TR(r6(hi - 0.01), "Borne SUPÉRIEURE."), TR(Math.ceil(n / d), "Au centième : deux chiffres après la virgule.")]); };
  add("decarr", 1, [gen("decarr", 1, "arrondi"), encadrer(1), nonDec(1), centime]);
  add("decarr", 2, [gen("decarr", 2, "encadrer-gen"), encadrer(2), nonDec(2), gen("decarr", 3, "arrondi-grand")]);
  add("decarr", 3, [arrondiMin, encFrac, nonDec(2), centime, encadrer(2)]);
  T6.decarr = [["Arrondir (unité, dixième, centième, dizaine, centime)", ["arrondi*", "centime"]], ["Encadrer", ["encadrer*"]], ["Valeur arrondie d'un nombre non décimal", ["non-decimal*"]]];
  C6.decarr = ["Arrondir au dixième, encadrer par deux entiers, 1/3 ≈ 0,3, centime", "Plus grand qui s'arrondit à, encadrer au dixième, 2/3 ≈ 0,67, arrondir à la dizaine", "Plus petit qui s'arrondit à, encadrer une fraction, non décimal, centime"];

  /* ---------- dec10 ---------- */
  const xp = (lv) => () => { const x = ri(11, 999) / (lv === 1 ? 10 : 100), k = pk(lv === 1 ? [["0{,}1", 0.1, 10]] : [["0{,}01", 0.01, 100], ["0{,}001", 0.001, 1000]]), v = r6(x * k[1]);
    return V("Calcule : " + M(N(x) + " \\times " + k[0]), v, "Multiplier par " + M(k[0]) + ", c'est diviser par " + M(N(k[2])) + " : " + M(N(v)) + ".", lv === 1 ? "x01" : "x001", [], [TR(r6(x * k[2]), "Multiplier par " + k[0].replace("{,}", ",") + " rend le nombre PLUS PETIT."), TR(r6(x / k[2] / 10), "Diviser par " + k[2] + " : la virgule recule de " + (String(k[2]).length - 1) + " rangs.")]); };
  const trou = (lv) => () => { if (lv === 1) { const x = ri(11, 99) / 10, k = pk([10, 100, 1000]); return V("Complète : " + M(N(x) + " \\times \\ldots = " + N(r6(x * k))), k, M(N(x) + " \\times " + N(k) + " = " + N(r6(x * k))) + ".", "trou", [], [TR(k / 10, "Compte les rangs de déplacement de la virgule.")]); }
    const y = ri(11, 99) / 10, k = pk([[0.1, "0{,}1", 10], [0.01, "0{,}01", 100]]), x = r6(y * k[2]);
    return V("Complète : " + M("\\ldots \\times " + k[1] + " = " + N(y)), x, "Multiplier par " + M(k[1]) + " revient à diviser par " + k[2] + " : le nombre cherché est " + M(N(y) + " \\times " + k[2] + " = " + N(x)) + ".", "trou01", [], [TR(r6(y * k[0]), "Le nombre cherché, multiplié par " + k[1].replace("{,}", ",") + ", doit donner " + N(y).replace("{,}", ",") + ".")]); };
  const parQuel1 = () => { const x = ri(11, 99) / 10, k = pk([10, 100, 1000]); return V("Par quel nombre faut-il multiplier " + M(N(x)) + " pour obtenir " + M(N(r6(x * k))) + " ?", k, M(N(x) + " \\times " + N(k) + " = " + N(r6(x * k))) + ".", "par-quel1", [], [TR(k * 10, "Compte de combien de rangs la virgule s'est déplacée.")]); };
  const parQuel3 = () => { const n = ri(102, 989), k = pk([[0.1, "0{,}1"], [0.01, "0{,}01"], [0.001, "0{,}001"]]); if (n % 10 === 0) return null; const v = r6(n * k[0]);
    return QN("Par quel nombre faut-il multiplier " + M(N(n)) + " pour obtenir " + M(N(v)) + " ?", k[0], M(N(n) + " \\times " + k[1] + " = " + N(v)) + " : multiplier par " + M(k[1]) + ", c'est diviser par " + M(N(Math.round(1 / k[0]))) + ".", { ctx: "par-quel", canon: k[1].replace("{,}", ","), traps: [TR(Math.round(1 / k[0]), "Le résultat est plus petit : on multiplie par un nombre inférieur à 1."), TR(k[0] * 10, "Compte les rangs de déplacement de la virgule.")] }); };
  const equiv = () => { const k = pk([[0.1, "0{,}1", 10], [0.01, "0{,}01", 100], [0.001, "0{,}001", 1000]]);
    return V("Multiplier un nombre par " + M(k[1]) + ", c'est le diviser par quel nombre ?", k[2], M(k[1] + " = " + Fr(1, N(k[2]))) + " : multiplier par " + M(k[1]) + ", c'est diviser par " + M(N(k[2])) + ".", "equiv", [], [TR(k[0], "On cherche le diviseur."), TR(k[2] * 10, "Compte les zéros.")]); };
  const chaine = () => { const x = ri(11, 99) / 10, a = pk([100, 1000]), b = pk([["0{,}1", 0.1], ["0{,}01", 0.01]]), v = r6(x * a * b[1]);
    return V("Calcule : " + M(N(x) + " \\times " + N(a) + " \\times " + b[0]), v, M(N(x) + " \\times " + N(a) + " = " + N(r6(x * a))) + " puis " + M(N(r6(x * a)) + " \\times " + b[0] + " = " + N(v)) + ".", "chaine", [GR(M(N(x) + " \\times " + N(a)) + " ?", r6(x * a), M(N(r6(x * a))) + ".")], [TR(r6(x * a / b[1]), "Multiplier par " + b[0].replace("{,}", ",") + " fait diminuer.")]); };
  const epaisseur = () => { const e = pk([0.08, 0.09, 0.07, 0.06, 0.12]), n = pk([100, 1000]), mm = r6(e * n), v = r6(mm / 10);
    return V("Une feuille de papier a une épaisseur de " + M(N(e) + "\\ \\text{mm}") + ". Quelle est l'épaisseur d'une pile de " + M(N(n)) + " feuilles, en centimètres ?", v, M(N(e) + " \\times " + N(n) + " = " + N(mm)) + " mm, soit " + M(N(v)) + " cm.", "epaisseur", [GR("Épaisseur en mm ?", mm, M(N(mm)) + " mm.")], [TR(mm, "Le résultat est demandé en cm (1 cm = 10 mm)."), TR(r6(mm * 10), "1 cm = 10 mm : on divise par 10.")]); };
  const inverse = () => { const v = ri(12, 99), a = pk([[100, "par 100"], [10, "par 10"]]), b = pk([["0{,}1", 0.1], ["0{,}01", 0.01]]), r = r6(v / a[0] * b[1]);
    return V("On divise un nombre " + a[1] + ", puis on multiplie le résultat par " + M(b[0]) + ". On obtient " + M(N(r)) + ". Quel était le nombre de départ ?", v, "On remonte : " + M(N(r) + " \\div " + b[0]) + " (c'est-à-dire " + M("\\times " + Math.round(1 / b[1])) + ") puis " + M("\\times " + a[0]) + " : " + M(v) + ".", "inverse", [], [TR(r6(r * a[0] * b[1]), "Pour remonter, on fait les opérations inverses."), TR(r6(r / a[0] / b[1] / 100), "Fais les opérations inverses dans l'ordre inverse.")]); };
  add("dec10", 1, [gen("dec10", 1, "x10"), xp(1), trou(1), parQuel1]);
  add("dec10", 2, [old("dec10", 2, ["erreur"]), equiv, xp(2), trou(2), gen("dec10", 2, "paquet")]);
  add("dec10", 3, [parQuel3, chaine, epaisseur, inverse]);
  T6.dec10 = [["Multiplier, diviser par 10, 100, 1 000", ["x10", "trou", "chaine", "paquet", "epaisseur"]], ["Multiplier par 0,1 ; 0,01 ; 0,001", ["x01", "x001", "trou01", "equiv", "inverse"]], ["Trouver le facteur, l'erreur", ["par-quel*", "erreur"]]];
  C6.dec10 = ["×10, ×0,1 (= ÷10), égalité à trou, par quel nombre", "Erreur de virgule, ×0,01 = ÷100, … × 0,1 = …, paquet", "Facteur cherché, enchaînement, épaisseur d'une pile, remonter"];

  /* ---------- multdiv (division euclidienne) ---------- */
  const divE = (lv, what) => () => { const d = lv === 1 ? ri(3, 9) : ri(12, 99), q = lv === 1 ? ri(12, 99) : ri(5, 60), r = ri(1, d - 1), a = d * q + r, v = what === "q" ? q : r;
    return V("Effectue la division euclidienne de " + M(N(a)) + " par " + M(d) + ". Quel est le " + (what === "q" ? "quotient" : "reste") + " ?", v, M(N(a) + " = " + d + " \\times " + q + " + " + r) + " avec " + M(r + " < " + d) + " : quotient " + M(q) + ", reste " + M(r) + ".", what === "q" ? "div-quotient" : "div-reste", [GR("Quotient ?", q, M(q) + ".")].slice(what === "q" ? 1 : 0), [TR(what === "q" ? r : q, what === "q" ? "C'est le reste." : "C'est le quotient."), TR(r6(a / d), "Division EUCLIDIENNE : quotient entier et reste.")]); };
  const bouquets = (lv) => () => { const C = pk([["roses", "bouquets", "de bouquets complets"], ["œufs", "boîtes", "de boîtes complètes"], ["photos", "pages", "de pages complètes"], ["élèves", "équipes", "d'équipes complètes"]]), d = lv === 1 ? ri(4, 9) : ri(12, 30), q = lv === 1 ? ri(6, 15) : ri(8, 25), r = ri(1, d - 1), a = d * q + r;
    return V("On a " + M(N(a)) + " " + C[0] + ". On fait des " + C[1] + " de " + d + " " + C[0] + ". Combien " + C[2] + " peut-on faire ?", q, M(N(a) + " = " + d + " \\times " + q + " + " + r) + " : " + q + " " + C[1] + ", il reste " + r + " " + C[0] + ".", lv === 1 ? "bouquets-simple" : "bouquets", [], [TR(q + 1, "Il ne reste que " + r + " " + C[0] + " : pas assez pour un de plus."), TR(r, "C'est le reste.")]); };
  const bus = () => { const p = pk([45, 52, 60, 48]), q = ri(5, 14), r = ri(1, p - 1), a = p * q + r;
    return V(M(N(a)) + " personnes doivent être transportées en car. Un car a " + p + " places. Combien de cars faut-il au minimum ?", q + 1, M(N(a) + " = " + p + " \\times " + q + " + " + r) + " : " + q + " cars pleins ne suffisent pas, il en faut " + M(q + 1) + ".", "bus", [GR("Quotient de " + N(a).replace("\\,", " ") + " par " + p + " ?", q, M(q) + ".")], [TR(q, "Il reste " + r + " personnes : il faut un car de plus.")]); };
  const minutes = () => { const h = ri(2, 9), m = ri(5, 55), a = h * 60 + m;
    return V(M(a) + " minutes, c'est " + h + " h et combien de minutes ?", m, M(a + " = 60 \\times " + h + " + " + m) + " : " + h + " h " + m + " min.", "minutes", [], [TR(a - 100 * h, "1 h = 60 min, pas 100 min.")].filter((t) => t.v > 0)); };
  const dividende = () => { const d = ri(12, 45), q = ri(11, 40), r = ri(1, d - 1), a = d * q + r;
    return V("Dans une division euclidienne, le diviseur est " + d + ", le quotient " + q + " et le reste " + r + ". Quel est le dividende ?", a, "Dividende = diviseur × quotient + reste : " + M(d + " \\times " + q + " + " + r + " = " + N(a)) + ".", "dividende", [GR(M(d + " \\times " + q) + " ?", d * q, M(N(d * q)) + ".")], [TR(d * q, "N'oublie pas d'ajouter le reste."), TR(d * q - r, "On AJOUTE le reste.")]); };
  const mixte = () => { const d = pk([3, 4, 5, 6, 7, 8]), e = ri(3, 12), r = ri(1, d - 1), n = d * e + r;
    return V("Écris " + M(Fr(n, d)) + " sous forme de nombre mixte : " + M(Fr(n, d) + " = \\ldots + " + Fr("r", d)) + ". Quelle est la partie entière ?", e, "Division euclidienne : " + M(n + " = " + d + " \\times " + e + " + " + r) + ", donc " + M(Fr(n, d) + " = " + e + " + " + Fr(r, d)) + ".", "mixte", [], [TR(r, "C'est le reste (numérateur de la partie fractionnaire)."), TR(e + 1, "Le reste doit être plus petit que " + d + ".")]); };
  add("multdiv", 1, [gen("multdiv", 1, "multiple"), divE(1, "r"), divE(1, "q"), bouquets(1)]);
  add("multdiv", 2, [gen("multdiv", 2, "diviseurs"), divE(2, "q"), bouquets(2), minutes]);
  add("multdiv", 3, [gen("multdiv", 3, "multiples-compte"), bus, dividende, mixte, divE(2, "r")]);
  T6.multdiv = [["Multiples et diviseurs", ["multiple", "diviseurs", "multiples-compte"]], ["Division euclidienne (quotient, reste, dividende, nombre mixte)", ["div-*", "dividende", "mixte"]], ["Problèmes de division euclidienne (partage, regroupement, durées)", ["bouquets*", "bus", "minutes"]]];
  C6.multdiv = ["Multiple, division par un nombre à un chiffre, partages", "Diviseurs, division par un nombre à deux chiffres, regroupements, minutes en heures", "Nombre de multiples, cars, dividende, nombre mixte"];

  /* ---------- decprob ---------- */
  const rendu = () => { const n = ri(2, 4), p = ri(105, 495) / 100, b = pk([20, 50]); if (n * p >= b) return null; const v = r6(b - n * p);
    return V("Tu achètes " + n + " cahiers à " + M(N(p)) + " € l'un et tu paies avec un billet de " + b + " €. Combien te rend-on (en €) ?", v, M(n + " \\times " + N(p) + " = " + N(r6(n * p))) + " € ; " + M(b + " - " + N(r6(n * p)) + " = " + N(v)) + " €.", "rendu", [GR("Prix des cahiers (€) ?", r6(n * p), M(N(r6(n * p))) + " €.")], [TR(r6(b - p), "Il y a " + n + " cahiers."), TR(r6(n * p), "On demande la monnaie rendue.")]); };
  const part = () => { const d = ri(3, 9), v = ri(105, 990) / 100, t = r6(v * d);
    return V(d + " amis se partagent équitablement une addition de " + M(N(t)) + " €. Combien paie chacun (en €) ?", v, M(N(t) + " \\div " + d + " = " + N(v)) + " €.", "part", [], [TR(r6(t * d), "Partager : on divise."), TR(r6(t - d), "Partager équitablement : division.")]); };
  const nbParts = () => { const L = pk([[1.5, 20, 7.5], [1.5, 25, 6], [2, 25, 8], [1.25, 20, 6.25], [2, 15, 13], [0.75, 15, 5]]);
    return V("Combien de verres de " + L[1] + " cL peut-on remplir avec une bouteille de " + M(N(L[0])) + " L ? (le résultat peut être un nombre décimal)", L[2], M(N(L[0])) + " L = " + M(N(L[0] * 100)) + " cL ; " + M(N(L[0] * 100) + " \\div " + L[1] + " = " + N(L[2])) + " verres" + (Number.isInteger(L[2]) ? "." : " (le dernier n'est pas plein)."), "nb-parts", [GR(N(L[0]).replace("{,}", ",") + " L en cL ?", L[0] * 100, M(N(L[0] * 100)) + " cL.")], [TR(r6(L[0] / L[1]), "Convertis d'abord les litres en centilitres."), TR(r6(L[0] * 10 / L[1]), "1 L = 100 cL.")]); };
  const verresCl = () => { const d = pk([4, 5, 6, 8]), V0 = pk([1.5, 2, 1, 0.75, 1.25]), cl = r6(V0 * 100 / d); if (!Number.isInteger(r6(cl * 10))) return null;
    return V("On verse " + M(N(V0)) + " L de jus de fruits équitablement dans " + d + " verres. Combien de centilitres contient chaque verre ?", cl, M(N(V0)) + " L = " + M(N(V0 * 100)) + " cL ; " + M(N(V0 * 100) + " \\div " + d + " = " + N(cl)) + " cL.", "verres-cl", [], [TR(r6(V0 / d), "La réponse est demandée en cL."), TR(r6(V0 * 10 / d), "1 L = 100 cL.")]); };
  const coupon = () => { const p = ri(2, 9), l = ri(11, 49) / 10, t = r6(p * l);
    return V("Un tissu coûte " + p + " € le mètre. Léo a payé " + M(N(t)) + " € pour un coupon. Quelle est la longueur du coupon (en m) ?", l, M(N(t) + " \\div " + p + " = " + N(l)) + " m.", "coupon", [], [TR(r6(t * p), "On cherche le nombre de mètres : on divise le prix par " + p + ".")]); };
  const tissu = () => { const p = ri(2, 9) + pk([0.5, 0.2, 0.4, 0.8]), l = ri(2, 6) + pk([0.5, 0.25]), v = r6(p * l);
    return V("Un ruban coûte " + M(N(p)) + " € le mètre. Combien coûtent " + M(N(l)) + " m de ruban (en €) ?", v, M(N(p) + " \\times " + N(l) + " = " + N(v)) + " €. Ordre de grandeur : " + M(Math.round(p) + " \\times " + Math.round(l) + " = " + Math.round(p) * Math.round(l)) + ".", "tissu", [GR("Ordre de grandeur (arrondis à l'unité) ?", Math.round(p) * Math.round(l), M(Math.round(p) * Math.round(l)) + ".")], [TR(r6(p + l), "Prix de plusieurs mètres : multiplication.")]); };
  const prixkg = () => { const k = pk([2, 4, 5]), u = ri(105, 495) / 100, t = r6(k * u);
    return V(k + " kg de pommes coûtent " + M(N(t)) + " €. Quel est le prix d'un kilogramme (en €) ?", u, M(N(t) + " \\div " + k + " = " + N(u)) + " €.", "prixkg", [], [TR(r6(t * k), "Retour à l'unité : on divise par " + k + ".")]); };
  const aireDm = () => { const a = ri(21, 49) / 10, b = ri(11, 29) / 10, v = r6(a * b);
    return V("Un rectangle mesure " + M(N(a) + "\\ \\text{dm}") + " sur " + M(N(b) + "\\ \\text{dm}") + ". Calcule son aire en " + M("\\text{dm}^2") + ".", v, M(N(a) + " \\times " + N(b) + " = " + N(v)) + " dm² (en cm : " + M(Math.round(a * 10) + " \\times " + Math.round(b * 10) + " = " + N(Math.round(a * 10) * Math.round(b * 10))) + " cm²).", "aire-dm", [GR("Ordre de grandeur (arrondis à l'unité) ?", Math.round(a) * Math.round(b), M(Math.round(a) * Math.round(b)) + ".")], [TR(r6(2 * (a + b)), "C'est le périmètre."), TR(r6(Math.round(a * 10) * Math.round(b * 10)), "Ce résultat est en cm².")]); };
  add("decprob", 1, [gen("decprob", 1, "fois"), rendu, part, nbParts]);
  add("decprob", 2, [gen("decprob", 2, "taxi"), verresCl, coupon, tissu]);
  add("decprob", 3, [gen("decprob", 3, "corde"), prixkg, aireDm, nbParts, rendu]);
  T6.decprob = [["Multiplier (prix, aire, quantité)", ["fois", "tissu", "aire-dm"]], ["Diviser : une part, un nombre de parts", ["part", "nb-parts", "verres-cl", "coupon", "prixkg"]], ["Problèmes en plusieurs étapes", ["taxi", "corde", "rendu"]]];
  C6.decprob = ["Multiplier, monnaie rendue, partager, nombre de verres", "Plusieurs étapes, part en cL, longueur payée, prix au mètre", "Corde, prix du kilo, aire en dm², verres, monnaie"];

  /* =================== Fractions (6e.NC.25–38) =================== */
  /* ---------- fracrep ---------- */
  const memeNum = () => { const n = ri(2, 9), a = ri(n + 1, 12), b = ri(a + 1, 15), v = n / a;
    return QN("Quelle est la plus grande de ces deux fractions : " + M(Fr(n, a)) + " ou " + M(Fr(n, b)) + " ? (tape la fraction)", v, "Même numérateur : la plus grande a le plus petit dénominateur (parts plus grandes) : " + M(Fr(n, a)) + ".", { ctx: "meme-num", canon: n + "/" + a, traps: [TR(n / b, "Avec le même numérateur, plus le dénominateur est grand, plus les parts sont petites.")] }); };
  const encFr = (lv) => () => { const d = pk([3, 4, 5, 6, 7, 8]), e = ri(1, lv === 1 ? 5 : 12), n = d * e + ri(1, d - 1);
    return V("La fraction " + M(Fr(n, d)) + " est comprise entre deux entiers consécutifs. Quel est le plus petit des deux ?", e, M(n + " = " + d + " \\times " + e + " + " + (n - d * e)) + " : " + M(e + " < " + Fr(n, d) + " < " + (e + 1)) + ".", "encadrer", [], [TR(e + 1, "Le plus PETIT des deux entiers."), TR(n - d * e, "C'est le reste.")]); };
  const gradFr = (lv) => () => { const d = pk(lv === 1 ? [3, 4, 5] : [6, 8, 10]), s = lv === 1 ? 0 : ri(1, 2), k = ri(1, 2 * d - 1); if (k % d === 0) return null; const n = s * d + k;
    return QN("Une demi-droite graduée part de " + M(s) + " ; l'unité est partagée en " + d + " graduations égales. Un point est placé " + k + " graduations après " + M(s) + ". Quelle est son abscisse ? (tape une fraction)", n / d, "Une graduation vaut " + M(Fr(1, d)) + " : l'abscisse est " + M((s ? s + " + " : "") + Fr(k, d) + " = " + Fr(n, d)) + ".", { ctx: lv === 1 ? "graduee" : "graduee2", canon: fS(n / d), guide: [GR("Que vaut une graduation ? (fraction)", 1 / d, M(Fr(1, d)) + ".")], traps: [TR(k / d, "La graduation part de " + s + ", pas de 0.")].filter(() => s > 0).concat([TR(k / 10, "L'unité est partagée en " + d + ", pas en 10.")]) }); };
  const cmp1 = () => { const a = ri(4, 11), b = ri(5, 11), f1 = [a, a + 1], f2 = [b + 1, b], v = f2[0] / f2[1];
    return QN("Quelle est la plus grande de ces deux fractions : " + M(Fr(f1[0], f1[1])) + " ou " + M(Fr(f2[0], f2[1])) + " ? (tape la fraction)", v, M(Fr(f1[0], f1[1]) + " < 1") + " et " + M(Fr(f2[0], f2[1]) + " > 1") + " : la plus grande est " + M(Fr(f2[0], f2[1])) + ".", { ctx: "compare-1", canon: f2.join("/"), traps: [TR(f1[0] / f1[1], "Compare chaque fraction à 1.")] }); };
  const cmpDemi = () => { const a = ri(6, 12), b = ri(6, 12), f1 = [Math.floor((a - 1) / 2), a], f2 = [Math.floor(b / 2) + 1, b]; if (2 * f1[0] >= a || 2 * f2[0] <= b || f1[0] < 1) return null; const sw = R.rand() < 0.5, A = sw ? f2 : f1, B = sw ? f1 : f2;
    return QN("Quelle est la plus grande de ces deux fractions : " + M(Fr(A[0], A[1])) + " ou " + M(Fr(B[0], B[1])) + " ? (tape la fraction)", f2[0] / f2[1], M(Fr(f1[0], f1[1]) + " < " + Fr(1, 2)) + " (" + f1[0] + " est moins que la moitié de " + f1[1] + ") et " + M(Fr(f2[0], f2[1]) + " > " + Fr(1, 2)) + " : la plus grande est " + M(Fr(f2[0], f2[1])) + ".", { ctx: "compare-demi", canon: f2.join("/"), traps: [TR(f1[0] / f1[1], "Compare chaque fraction à 1/2.")] }); };
  const rangerMixte = () => { const L = [[1, 1, "1"], [5, 3, Fr(5, 3)], [7, 6, Fr(7, 6)], [99, 100, Fr(99, 100)], [4, 3, "1 + " + Fr(1, 3)], [9, 4, "2 + " + Fr(1, 4)]].sort(() => R.rand() - 0.5).slice(0, 5), s = L.slice().sort((a, b) => a[0] / a[1] - b[0] / b[1]), p = ri(2, 4);
    return QN("Range dans l'ordre croissant : " + L.map((x) => M(x[2])).join(" ; ") + ". Quel nombre est en " + p + "e position ? (tape une fraction ou un entier)", s[p - 1][0] / s[p - 1][1], "Ordre croissant : " + s.map((x) => M(x[2])).join(" < ") + " (compare à 1, puis écris en nombre mixte).", { ctx: "ranger-mixte", canon: fS(s[p - 1][0] / s[p - 1][1]), traps: [TR(L.slice().sort((a, b) => b[0] / b[1] - a[0] / a[1])[p - 1][0] / L.slice().sort((a, b) => b[0] / b[1] - a[0] / a[1])[p - 1][1], "Croissant : du plus petit au plus grand.")] }); };
  const intercFr = () => { const d = pk([4, 5, 6, 8, 10]), a = ri(1, d - 1), b = ri(1, 2), v = b * d - a - 1;
    return V("Combien y a-t-il de fractions de dénominateur " + d + " strictement comprises entre " + M(Fr(a, d)) + " et " + M(b) + " ?", v, M(b + " = " + Fr(b * d, d)) + " : ce sont " + M(Fr(a + 1, d)) + ", …, " + M(Fr(b * d - 1, d)) + ", soit " + M(v) + " fractions.", "intercaler", [GR("Écris " + b + " avec le dénominateur " + d + " : numérateur ?", b * d, M(Fr(b * d, d)) + ".")], [TR(v + 1, "« Strictement » : les bornes ne comptent pas."), TR(b * d - a, "Compte de " + (a + 1) + " à " + (b * d - 1) + ".")]); };
  add("fracrep", 1, [gen("fracrep", 1, "ranger-meme"), memeNum, encFr(1), gradFr(1)]);
  add("fracrep", 2, [gen("fracrep", 2, "compare-multiple"), cmp1, gradFr(2), mixte]);
  add("fracrep", 3, [gen("fracrep", 3, "encadrer-grand"), cmpDemi, rangerMixte, intercFr]);
  T6.fracrep = [["Comparer deux fractions (même dénominateur, même numérateur, à 1, à ½)", ["ranger-meme", "meme-num", "compare-*"]], ["Encadrer par deux entiers, nombre mixte, intercaler", ["encadrer*", "mixte", "intercaler"]], ["Demi-droite graduée, ranger fractions et nombres mixtes", ["graduee*", "ranger-mixte"]]];
  C6.fracrep = ["Même dénominateur, même numérateur, encadrer, demi-droite graduée", "Fractions égales à comparer, comparer à 1, nombre mixte, demi-droite", "Encadrer, comparer à 1/2, ranger avec nombres mixtes, intercaler"];

  /* ---------- fracsimp ---------- */
  const trouNum = () => { const a = ri(1, 6), b = ri(a + 1, 9), k = ri(2, 9); if (gcd(a, b) > 1) return null;
    return V("Complète l'égalité : " + M(Fr(a, b) + " = " + Fr("\\ldots", b * k)), a * k, "On multiplie le dénominateur par " + k + " (" + M(b + " \\times " + k + " = " + b * k) + "), donc aussi le numérateur : " + M(a + " \\times " + k + " = " + a * k) + ".", "trou-num", [], [TR(a + b * k - b, "On multiplie (on n'ajoute pas) numérateur et dénominateur par le même nombre.")]); };
  const trouDen = () => { const a = ri(2, 9), b = ri(2, 9), k = ri(3, 9); if (gcd(a, b) > 1 || a === b) return null;
    return V("Complète l'égalité : " + M(Fr(a, b) + " = " + Fr(a * k, "\\ldots")), b * k, M(a + " \\times " + k + " = " + a * k) + ", donc le dénominateur est " + M(b + " \\times " + k + " = " + b * k) + ".", "trou-den", [], [TR(b + a * k - a, "On multiplie par " + k + ", on n'ajoute pas.")]); };
  const simplifier = (lv) => () => { const a = ri(1, 7), b = ri(a + 1, 9), k = lv === 1 ? pk([2, 3, 4, 5]) : pk([6, 7, 12, 14, 21]); if (gcd(a, b) > 1) return null;
    return QN("Simplifie le plus possible la fraction " + M(Fr(a * k, b * k)) + ". (tape la fraction)", a / b, "On divise le numérateur et le dénominateur par " + k + " : " + M(Fr(a * k, b * k) + " = " + Fr(a, b)) + ".", { ctx: lv === 1 ? "simplifier" : "simplifier3", canon: a + "/" + b, traps: [] }); };
  const den100 = () => { const [a, b] = pk([[3, 4], [1, 4], [2, 5], [3, 5], [7, 20], [9, 25], [3, 50], [1, 2], [7, 10]]);
    return V("Écris " + M(Fr(a, b)) + " avec le dénominateur 100. Quel est le numérateur ?", a * 100 / b, M(b + " \\times " + 100 / b + " = 100") + " : " + M(Fr(a, b) + " = " + Fr(a * 100 / b, 100)) + ".", "den100", [], [TR(a * 10, "Multiplie numérateur et dénominateur par " + 100 / b + ".")]); };
  const parmi = () => { const [a, b] = pk([[7, 4], [2, 3], [3, 5], [5, 6], [4, 9]]), good = [2, 3, 5, 7, 10].sort(() => R.rand() - 0.5).slice(0, ri(2, 3)), bad = [[a * 3 + 1, b * 3], [a * 2, b * 2 + 1], [a + 5, b + 5]].sort(() => R.rand() - 0.5).slice(0, 5 - good.length);
    const L = good.map((k) => [a * k, b * k]).concat(bad).sort(() => R.rand() - 0.5);
    return V("Parmi les fractions " + L.map((x) => M(Fr(x[0], x[1]))).join(" ; ") + ", combien sont égales à " + M(Fr(a, b)) + " ?", good.length, "Sont égales à " + M(Fr(a, b)) + " celles obtenues en multipliant numérateur et dénominateur par un même nombre : " + good.map((k) => M(Fr(a * k, b * k))).join(", ") + ".", "parmi", [], [TR(good.length + 1, M(Fr(a + 5, b + 5)) + " : ajouter le même nombre ne donne pas une fraction égale.")]); };
  const decFrac = () => { const [n, d] = pk([[35, 100], [25, 100], [75, 100], [4, 10], [6, 10], [8, 10], [12, 100], [45, 100], [125, 1000], [5, 10]]), g = gcd(n, d);
    return QN("Écris " + M(N(n / d)) + " sous forme de fraction, simplifiée le plus possible. (tape la fraction)", n / d, M(N(n / d) + " = " + Fr(n, N(d)) + " = " + Fr(n / g, d / g)) + ".", { ctx: "dec-frac", canon: n / g + "/" + d / g, traps: [] }); };
  const chaineFr = () => { const a = ri(1, 4), b = ri(a + 1, 7), k = ri(2, 4), m = ri(k + 1, 6); if (gcd(a, b) > 1) return null;
    return V("Complète : " + M(Fr(a * k, "\\ldots") + " = " + Fr(a, b) + " = " + Fr("\\ldots", b * m)) + ". Donne la somme des deux nombres manquants.", b * k + a * m, M(Fr(a * k, b * k) + " = " + Fr(a, b) + " = " + Fr(a * m, b * m)) + " : " + M(b * k + " + " + a * m + " = " + (b * k + a * m)) + ".", "chaine", [GR("Premier nombre manquant ?", b * k, M(b * k) + "."), GR("Second ?", a * m, M(a * m) + ".")], []); };
  const compter = () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [1, 6]]), lo = ri(10, 20), hi = lo + ri(15, 30), v = Math.floor(hi / b) - Math.floor((lo - 1) / b);
    return V("Combien de fractions égales à " + M(Fr(a, b)) + " ont un dénominateur compris entre " + lo + " et " + hi + " (bornes comprises) ?", v, "Les dénominateurs sont les multiples de " + b + " entre " + lo + " et " + hi + " : il y en a " + M(v) + ".", "compter", [], [TR(hi - lo + 1, "Seuls les multiples de " + b + " conviennent.")]); };
  add("fracsimp", 1, [gen("fracsimp", 1, "amplifier"), trouNum, simplifier(1), den100]);
  add("fracsimp", 2, [gen("fracsimp", 2, "simplifier-par"), trouDen, parmi, decFrac]);
  add("fracsimp", 3, [gen("fracsimp", 3, "dec-frac3"), chaineFr, simplifier(3), compter]);
  T6.fracsimp = [["Égalités de fractions à compléter", ["amplifier", "trou-*", "chaine"]], ["Simplifier une fraction", ["simplifier*"]], ["Reconnaître des fractions égales ; décimal ↔ fraction", ["den100", "parmi", "dec-frac*", "compter"]]];
  C6.fracsimp = ["Amplifier, compléter le numérateur, simplifier, dénominateur 100", "Simplifier en une étape, compléter le dénominateur, fractions égales, décimal en fraction", "Décimal en fraction, double égalité, simplifier, compter"];

  /* ---------- fractout ---------- */
  const trouMul = (lv) => () => { const b = ri(3, 9), a = ri(1, lv === 1 ? b - 1 : 3 * b); if (a % b === 0 || (lv > 1 && a < b)) return null; const g = gcd(a, b), left = R.rand() < 0.5;
    return QN("Complète : " + M(left ? b + " \\times \\ldots = " + a : "\\ldots \\times " + b + " = " + a) + " (tape une fraction" + (lv > 1 ? " simplifiée le plus possible" : "") + ")", a / b, "Le nombre qui, multiplié par " + M(b) + ", donne " + M(a) + " est le quotient " + M(Fr(a, b) + (g > 1 ? " = " + FrS(a, b) : "")) + ".", { ctx: lv === 1 ? "trou" : "trou2", canon: fS(a / b), traps: [TR(b / a, "C'est " + a + " ÷ " + b + ", pas l'inverse."), TR(a * b, "Le produit doit valoir " + a + ".")] }); };
  const heure = () => { const [n, d] = pk([[3, 4], [1, 4], [2, 3], [1, 3], [5, 6], [1, 6], [3, 10], [7, 12]]), v = (60 * n) / d;
    return V("Combien de minutes y a-t-il dans " + M(Fr(n, d)) + " d'heure ?", v, M(Fr(n, d) + " \\times 60 = " + n + " \\times " + 60 / d + " = " + v)+ " min.", "heure", [], [TR((100 * n) / d, "Une heure fait 60 minutes.")].filter((t) => Number.isInteger(t.v))); };
  const grandeur = () => { const [n, d] = pk([[3, 4], [2, 5], [3, 8], [5, 6], [2, 3], [7, 10]]), u = pk([["g", 40, 20], ["€", 12, 5], ["km", 6, 3], ["L", 4, 2]]), Q = d * ri(2, u[1] / 1 > 10 ? 10 : u[1]), v = (Q * n) / d;
    return V("Calcule les " + M(Fr(n, d)) + " de " + M(N(Q)) + " " + u[0] + ".", v, M(Fr(n, d) + " \\times " + N(Q) + " = " + n + " \\times " + Fr(N(Q), d) + " = " + n + " \\times " + Q / d + " = " + N(v)) + " " + u[0] + ".", "grandeur", [GR("Un " + (d === 4 ? "quart" : d === 3 ? "tiers" : d + "e") + " de " + Q + " ?", Q / d, M(Q / d) + ".")], [TR(Q / d, "Il faut " + n + " fois un " + d + "e."), TR((Q * d) / n, "On multiplie par " + n + " et on divise par " + d + ".")]); };
  const nonEntier = () => { const d = pk([3, 4, 5, 7]), n = ri(d + 1, 2 * d + 3), x = ri(2, 6); if (n % d === 0 || (n * x) % d === 0) return null; const g = gcd(n * x, d);
    return QN("Calcule les " + M(Fr(n, d)) + " de " + M(x) + ". (tape une fraction)", (n * x) / d, M(Fr(n, d) + " \\times " + x + " = " + Fr(n + " \\times " + x, d) + " = " + FrS(n * x, d)) + ".", { ctx: "non-entier", canon: fS((n * x) / d), traps: [TR(n / (d * x), "On multiplie la fraction par " + x + ", le dénominateur ne change pas."), TR((n * x) / (d * x), "Seul le numérateur est multiplié par " + x + ".")] }); };
  const classe = () => { const T = pk([24, 28, 30, 32, 36]), A = pk([[1, 4], [1, 3], [3, 8], [1, 6], [5, 12], [2, 9]].filter(([a, b]) => T % b === 0)), B = pk([[1, 4], [1, 3], [1, 6], [1, 2], [3, 10]].filter(([a, b]) => T % b === 0 && a / b + A[0] / A[1] < 1));
    if (!A || !B) return null; const na = (T * A[0]) / A[1], nb = (T * B[0]) / B[1], v = T - na - nb; if (v <= 0) return null;
    return V("Dans une classe de " + T + " élèves, les " + M(Fr(A[0], A[1])) + " viennent à pied, les " + M(Fr(B[0], B[1])) + " en bus et les autres à vélo. Combien d'élèves viennent à vélo ?", v, "À pied : " + M(Fr(A[0], A[1]) + " \\times " + T + " = " + na) + " ; en bus : " + M(Fr(B[0], B[1]) + " \\times " + T + " = " + nb) + " ; à vélo : " + M(T + " - " + na + " - " + nb + " = " + v) + ".", "classe", [GR("À pied ?", na, M(na) + "."), GR("En bus ?", nb, M(nb) + ".")], [TR(na + nb, "On demande ceux qui viennent à vélo."), TR(T - na, "Enlève aussi ceux qui viennent en bus.")]); };
  const deuxFois = () => { const [a, b] = pk([[3, 4], [2, 3], [4, 5], [5, 6]]), [c, d] = pk([[1, 2], [2, 5], [1, 3], [3, 4]]), Q = b * d * ri(2, 6), x = (Q * a) / b, v = (x * c) / d;
    return V("Un club a " + Q + " membres. Les " + M(Fr(a, b)) + " des membres font de la compétition, et les " + M(Fr(c, d)) + " de ceux-ci sont des filles. Combien de filles font de la compétition ?", v, "En compétition : " + M(Fr(a, b) + " \\times " + Q + " = " + x) + " ; filles : " + M(Fr(c, d) + " \\times " + x + " = " + v) + ".", "deux-fois", [GR("Combien de membres en compétition ?", x, M(x) + ".")], [TR((Q * c) / d, "C'est une fraction des membres en compétition, pas de tout le club."), TR(x, "Ce sont tous les membres en compétition.")].filter((t) => Number.isInteger(t.v))); };
  add("fractout", 1, [gen("fractout", 1, "fraction-de"), trouMul(1), heure, grandeur]);
  add("fractout", 2, [gen("fractout", 2, "gateau"), old("fractout", 2, ["erreur"]), nonEntier, trouMul(2)]);
  add("fractout", 3, [gen("fractout", 3, "nombre-cherche"), classe, trouMul(2), deuxFois]);
  T6.fractout = [["Fraction d'un nombre, d'une grandeur", ["fraction-de", "grandeur", "non-entier", "erreur", "deux-fois"]], ["Égalités à trou multiplicatives (quotient)", ["trou*"]], ["Problèmes avec des fractions (durées, parts, effectifs)", ["gateau", "nombre-cherche", "classe", "heure"]]];
  C6.fractout = ["Fraction d'un nombre, b × … = a, fraction d'heure, fraction d'une grandeur", "Parts restantes, erreur, fraction d'un entier non entière, égalité à trou", "Retrouver le nombre, classe, égalité à trou, fraction d'une fraction de groupe"];

  /* ---------- fracadd (sans relatifs en 6e) ---------- */
  const gateau = () => { const [a, b] = pk([[1, 4], [1, 3], [1, 5], [2, 5]]), [c, d] = pk([[1, 6], [1, 8], [1, 10], [1, 12], [1, 4]].filter(([x, y]) => y !== b)), l = (b * d) / gcd(b, d), u = (a * l) / b + (c * l) / d; if (u >= l) return null; const r = l - u;
    return QN("Un gâteau est partagé en parts de tailles différentes. Léa prend " + M(Fr(a, b)) + " du gâteau et Noé " + M(Fr(c, d)) + " du gâteau. Quelle fraction du gâteau reste-t-il ? (tape la fraction simplifiée)", r / l, M(Fr(a, b) + " + " + Fr(c, d) + " = " + Fr((a * l) / b, l) + " + " + Fr((c * l) / d, l) + " = " + Fr(u, l)) + " ; il reste " + M("1 - " + Fr(u, l) + " = " + FrS(r, l)) + ".", { ctx: "gateau", canon: fS(r / l), guide: [GR("Fraction mangée (tape la fraction) ?", u / l, M(FrS(u, l)) + ".")], traps: [TR(u / l, "C'est la part mangée ; on demande ce qui reste."), TR((a + c) / (b + d), "On n'additionne pas les dénominateurs.")] }); };
  const quelc = () => { const [a, b] = pk([[5, 4], [7, 2], [2, 3], [3, 4], [5, 6], [4, 3]]), [c, d] = pk([[2, 3], [3, 5], [1, 4], [2, 5], [1, 6]].filter(([x, y]) => y !== b && b % y && y % b)), s = R.rand() < 0.5 && a / b > c / d ? -1 : 1, l = b * d, n = a * d + s * c * b;
    return QN("Calcule et donne le résultat sous forme d'une fraction simplifiée : " + M(Fr(a, b) + (s > 0 ? " + " : " - ") + Fr(c, d)), n / l, M(Fr(a, b) + (s > 0 ? " + " : " - ") + Fr(c, d) + " = " + Fr(a * d, l) + (s > 0 ? " + " : " - ") + Fr(c * b, l) + " = " + Fr(n, l) + (gcd(n, l) > 1 ? " = " + FrS(n, l) : "")) + ".", { ctx: "quelconques", canon: fS(n / l), guide: [GR("Dénominateur commun (produit des dénominateurs) ?", l, M(l) + ".")], traps: [TR((a + s * c) / (b + d), "On n'additionne pas les dénominateurs.")].filter((t) => t.v > 0) }); };
  const mixteAdd = () => { const e = ri(1, 3), [a, b] = pk([[3, 4], [1, 2], [2, 3], [1, 4]]), [c, d] = pk([[5, 6], [3, 8], [1, 3], [5, 12]].filter(([x, y]) => y !== b)), l = (b * d) / gcd(b, d), n = e * l + (a * l) / b - (c * l) / d; if (n <= 0) return null;
    return QN("Calcule : " + M(e + " + " + Fr(a, b) + " - " + Fr(c, d)) + " (fraction simplifiée)", n / l, "Au dénominateur " + M(l) + " : " + M(Fr(e * l, l) + " + " + Fr((a * l) / b, l) + " - " + Fr((c * l) / d, l) + " = " + FrS(n, l)) + ".", { ctx: "mixte", canon: fS(n / l), traps: [TR(e + (a * l) / b / l - (c * l) / d / l + 1, "Vérifie l'entier écrit en fraction.")] }); };
  add("fracadd", 1, [old("fracadd", 1, ["meme"]), old("fracadd", 1, ["multiple"]), old("fracadd", 1, ["entier"]), old("fracadd", 1, ["fete", "reservoir", "trajet"])]);
  add("fracadd", 2, [old("fracadd", 2, ["trois"]), old("fracadd", 2, ["erreur"]), quelc, old("fracadd", 2, ["jardin", "budget", "pied"])]);
  add("fracadd", 3, [old("fracadd", 3, ["manquant"]), gateau, quelc, mixteAdd]);
  T6.fracadd = [["Même dénominateur ; avec un entier", ["meme", "entier", "erreur", "mixte"]], ["Dénominateurs différents (multiples, cas simples)", ["multiple", "trois", "quelconques", "manquant"]], ["Problèmes (partage, ce qui reste)", ["fete", "reservoir", "trajet", "jardin", "budget", "pied", "gateau"]]];
  C6.fracadd = ["Même dénominateur, dénominateurs multiples, entier moins fraction, problème", "Trois fractions, erreur, dénominateurs quelconques, problème", "Fraction manquante, gâteau, dénominateurs quelconques, entier + fractions"];

  /* =================== Batch 2 : division, pourcentages, proportionnalité, grandeurs, angles des triangles =================== */
  const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);

  /* ---------- decdiv (6e : décimal ÷ entier < 10 ; ÷ 10, 100, 1 000 ; jamais par un décimal) ---------- */
  const divPosee = (lv) => () => { const d = ri(3, 9), q = lv === 1 ? ri(11, 99) / 10 : lv === 2 ? ri(1001, 1999) / 2 : ri(10001, 39999) / 100; const a = r6(q * d); if (lv === 2 && Number.isInteger(q)) return null; if (lv === 3 && Number.isInteger(r6(q * 10))) return null; if (String(a).split(".")[1] && String(a).split(".")[1].length > 2) return null;
    return V("Calcule sans calculatrice (division posée) : " + M(N(a) + " \\div " + d), q, "On pose la division : " + M(N(a) + " \\div " + d + " = " + N(q)) + ". Vérification : " + M(N(q) + " \\times " + d + " = " + N(a)) + ".", lv === 1 ? "calcul" : lv === 2 ? "division-posee" : "posee3", [GR("Ordre de grandeur : " + M(N(a) + " \\div " + d) + " est proche de ? (arrondis à l'unité)", Math.round(a / d), M(Math.round(a / d)) + ".", 1.01)], [TR(r6(q * 10), "Place bien la virgule : vérifie avec l'ordre de grandeur."), TR(r6(q / 10), "Place bien la virgule.")]); };
  const entParEnt = () => { const [a, b] = pk([[7, 8], [3, 4], [9, 4], [5, 8], [3, 8], [7, 4], [11, 8], [1, 8], [13, 4], [9, 8]]);
    return V("Calcule le quotient exact " + M(a + " \\div " + b) + " (nombre décimal).", a / b, M(a + " \\div " + b + " = " + Fr(a, b) + " = " + N(a / b)) + ".", "entier-par-entier", [], [TR(r6(b / a), "C'est " + a + " ÷ " + b + ", pas l'inverse."), TR(Math.floor(a / b), "La division continue après la virgule.")]); };
  const div1000 = () => { const x = ri(1001, 99999) / 10, k = pk([10, 100, 1000]), v = r6(x / k);
    return V("Calcule : " + M(N(x) + " \\div " + N(k)), v, "Diviser par " + M(N(k)) + " : chaque chiffre prend une valeur " + N(k) + " fois plus petite : " + M(N(v)) + ".", "div1000", [], [TR(r6(x * k), "Diviser rend le nombre plus petit."), TR(r6(v / 10), "Compte les zéros de " + k + ".")]); };
  const prixUnite = () => { const n = pk([4, 5, 6, 8]), u = ri(25, 189) / 100, t = r6(n * u); if (String(t).split(".")[1] && String(t).split(".")[1].length > 2) return null;
    return V("Un lot de " + n + " yaourts coûte " + M(N(t)) + " €. Quel est le prix d'un yaourt (en €) ?", u, M(N(t) + " \\div " + n + " = " + N(u)) + " €.", "prix-unite", [], [TR(r6(t * n), "Prix d'UN yaourt : on divise."), TR(r6(t - n), "On partage : division.")]); };
  const combienFois = () => { const x = ri(12, 99) / 10, k = pk([[0.1, "0{,}1", 10], [0.01, "0{,}01", 100]]), v = Math.round(x * k[2]);
    return V("Combien de fois " + M(k[1]) + " y a-t-il dans " + M(N(x)) + " ?", v, "Dans 1 il y a " + k[2] + " fois " + M(k[1]) + ", donc dans " + M(N(x)) + " il y en a " + M(N(x) + " \\times " + k[2] + " = " + v) + ".", "combien-fois", [], [TR(r6(x * k[0]), "On cherche un NOMBRE de fois : le résultat est plus grand que " + N(x).replace("{,}", ",") + "."), TR(Math.round(x * k[2] / 10), "Combien de " + k[1].replace("{,}", ",") + " dans 1 ?")]); };
  const partage2 = () => { const n = ri(3, 6), a = ri(30, 90), b = ri(105, 995) / 100, t = r6(a + b); if (!Number.isInteger(r6(t * 100 / n))) return null; const v = r6(t / n);
    return V(n + " amis partagent équitablement une addition : " + a + " € de pizzas et " + M(N(b)) + " € de boissons. Combien paie chacun (en €) ?", v, "Total : " + M(a + " + " + N(b) + " = " + N(t)) + " € ; part de chacun : " + M(N(t) + " \\div " + n + " = " + N(v)) + " €.", "partage2", [GR("Total (€) ?", t, M(N(t)) + " €.")], [TR(r6(a / n + b), "Les boissons aussi sont partagées."), TR(t, "C'est le total ; chacun paie une part.")]); };
  add("decdiv", 1, [divPosee(1), old("decdiv", 1, ["puissance10"]), old("decdiv", 1, ["cadeau", "dépense", "facture"]), prixUnite]);
  add("decdiv", 2, [divPosee(2), entParEnt, div1000, old("decdiv", 2, ["verres"]), prixUnite]);
  add("decdiv", 3, [divPosee(3), combienFois, partage2, entParEnt]);
  T6.decdiv = [["Division posée (décimal ÷ entier inférieur à 10, quotient décimal)", ["calcul", "division-posee", "posee3", "entier-par-entier"]], ["Diviser par 10, 100, 1 000 ; combien de fois 0,1", ["puissance10", "div1000", "combien-fois"]], ["Problèmes de partage", ["cadeau", "dépense", "facture", "verres", "prix-unite", "partage2"]]];
  C6.decdiv = ["Division posée, diviser par 10 ou 100, partage, prix d'une unité", "Quotient décimal, a ÷ b exact, ÷ 1 000, verres, prix d'une unité", "Division posée au centième, combien de fois 0,1, partage en deux étapes, a ÷ b"];

  /* ---------- pct (6e : 0 % à 100 %, proportion ↔ pourcentage, appliquer) ---------- */
  const PCTS = [[10, 1, 10], [25, 1, 4], [50, 1, 2], [75, 3, 4], [20, 1, 5]];
  const applique = (lv) => () => { if (lv === 1) { const [p] = pk(PCTS), c = pk([40, 60, 80, 120, 200, 360]) ; const v = (p * c) / 100; if (!Number.isInteger(v)) return null;
      return V("Calcule " + M(p + "\\,\\%") + " de " + M(c) + " €.", v, M(p + "\\,\\% = " + Fr(p, 100)) + " ; " + M(Fr(p, 100) + " \\times " + c + " = " + v) + " €.", "applique", [], [TR(c - v, "C'est ce qui reste ; on demande le pourcentage de " + c + "."), TR(p, "On applique le pourcentage à " + c + ".")]); }
    const p = pk([5, 15, 30, 35, 45, 60, 12]), c = pk([20, 40, 60, 80, 120, 140, 300, 250]), v = r6((p * c) / 100);
    return V("Calcule " + M(p + "\\,\\%") + " de " + M(c) + " €.", v, M(Fr(p, 100) + " \\times " + c + " = " + N(v)) + " € (" + M("10\\,\\%") + " de " + c + " = " + N(c / 10) + ").", "applique2", [GR("Combien font " + M("10\\,\\%") + " de " + c + " ?", c / 10, M(N(c / 10)) + ".")], [TR(r6(c - v), "On demande le pourcentage, pas ce qui reste.")]); };
  const fracPct = () => { const [p, n, d] = pk(PCTS);
    return V("Quel pourcentage représente la fraction " + M(Fr(n, d)) + " ? (donne seulement le nombre)", p, M(Fr(n, d) + " = " + Fr(p, 100) + " = " + p + "\\,\\%") + ".", "frac-pct", [], [TR(d, "a % = a/100 : écris la fraction sur 100."), TR(n * 10, "Écris la fraction avec le dénominateur 100.")]); };
  const boules = () => { const b = ri(1, 9), t = pk([10, 20, 25, 50]), nn = t - b; if (nn <= 0) return null; const v = (b * 100) / t;
    return V("Un sac contient " + b + " boules blanches et " + nn + " boules noires. Quel est le pourcentage de boules blanches ? (donne seulement le nombre)", v, "Proportion : " + M(Fr(b, t) + " = " + Fr(v, 100)) + ", soit " + M(v + "\\,\\%") + ".", "boules", [GR("Nombre total de boules ?", t, M(t) + ".")], [TR((b * 100) / nn, "On divise par le nombre TOTAL de boules (" + t + ")."), TR(b, "Il faut rapporter au total.")]); };
  const demiPension = () => { const T = pk([200, 300, 400, 500, 600, 800]), p = pk([15, 20, 30, 35, 40, 45, 60, 65]), n = (T * p) / 100; if (!Number.isInteger(n)) return null;
    return V("Un collège de " + M(N(T)) + " élèves compte " + M(n) + " demi-pensionnaires. Quel pourcentage des élèves cela représente-t-il ? (donne seulement le nombre)", p, M(Fr(n, N(T)) + " = " + Fr(p, 100)) + " (on divise numérateur et dénominateur par " + T / 100 + ") : " + M(p + "\\,\\%") + ".", "demi-pension", [], [TR(n, "C'est un nombre d'élèves ; on demande le pourcentage."), TR(Math.round((T / n) * 100) / 100, "Proportion = partie ÷ tout.")]); };
  const glucides = () => { const p = pk([12, 24, 36, 42, 58, 64, 8]), m = pk([200, 50, 150, 300, 250]), v = r6((p * m) / 100);
    return V("Un aliment contient " + M(p + "\\,\\%") + " de glucides. Quelle masse de glucides y a-t-il dans " + m + " g de cet aliment (en g) ?", v, "Pour 100 g, il y a " + p + " g de glucides ; pour " + m + " g : " + M(p + " \\times " + N(m / 100) + " = " + N(v)) + " g.", "glucides", [GR("Glucides dans 100 g ?", p, M(p) + " g.")], [TR(p, "C'est pour 100 g ; ici on en a " + m + " g."), TR(r6(m - v), "On demande la masse de glucides.")]); };
  const decPct = () => { const p = ri(2, 99), x = p / 100, k = R.rand() < 0.5;
    return V(k ? "Écris " + M(N(x)) + " sous forme de pourcentage. (donne seulement le nombre)" : "Écris " + M(p + "\\,\\%") + " sous forme d'un nombre décimal.", k ? p : x, k ? M(N(x) + " = " + Fr(p, 100) + " = " + p + "\\,\\%") + "." : M(p + "\\,\\% = " + Fr(p, 100) + " = " + N(x)) + ".", "dec-pct", [], [TR(k ? x * 10 : p / 10, "a % = a/100 : deux rangs."), TR(k ? x : p, "a % = a/100.")]); };
  const classePct = () => { const t = pk([20, 25, 50]), n = ri(3, t - 3), v = (n * 100) / t;
    return V("Dans une classe de " + t + " élèves, " + n + " portent des lunettes. Quel pourcentage de la classe cela représente-t-il ? (donne seulement le nombre)", v, M(Fr(n, t) + " = " + Fr(v, 100)) + " : " + M(N(v) + "\\,\\%") + ".", "classe-pct", [GR("Par combien multiplier " + t + " pour obtenir 100 ?", 100 / t, M(100 / t) + ".")], [TR(n, "Il faut rapporter à 100."), TR(t - n, "Ce sont ceux qui n'en portent pas.")]); };
  const restePct = () => { const T = pk([200, 300, 400, 500]), a = pk([35, 40, 45, 25]), b = pk([10, 15, 20]), v = (T * (100 - a - b)) / 100;
    return V("Dans un collège de " + T + " élèves, " + M(a + "\\,\\%") + " mangent à la cantine tous les jours, " + M(b + "\\,\\%") + " certains jours et les autres jamais. Combien d'élèves ne mangent jamais à la cantine ?", v, "Jamais : " + M("100\\,\\% - " + a + "\\,\\% - " + b + "\\,\\% = " + (100 - a - b) + "\\,\\%") + " ; " + M(Fr(100 - a - b, 100) + " \\times " + T + " = " + v) + " élèves.", "reste", [GR("Quel pourcentage ne mange jamais à la cantine ?", 100 - a - b, M((100 - a - b) + "\\,\\%") + ".")], [TR(100 - a - b, "C'est un pourcentage ; on demande un nombre d'élèves."), TR((T * (a + b)) / 100, "Ce sont ceux qui mangent à la cantine.")]); };
  const comparerPct = () => { const A = pk([[120, 300], [90, 200], [60, 150], [140, 400], [45, 100], [36, 80]]), B = pk([[70, 200], [80, 250], [33, 50], [27, 60], [150, 500], [56, 140]]), pa = (A[0] * 100) / A[1], pb = (B[0] * 100) / B[1]; if (pa === pb || !Number.isInteger(pa) || !Number.isInteger(pb)) return null;
    return V("Au collège A, " + A[0] + " élèves sur " + A[1] + " font du sport en club ; au collège B, " + B[0] + " sur " + B[1] + ". Quel est le plus grand de ces deux pourcentages ? (donne seulement le nombre)", Math.max(pa, pb), "A : " + M(Fr(A[0], A[1]) + " = " + pa + "\\,\\%") + " ; B : " + M(Fr(B[0], B[1]) + " = " + pb + "\\,\\%") + ". Le plus grand : " + M(Math.max(pa, pb) + "\\,\\%") + ".", "comparer-pct", [GR("Pourcentage du collège A ?", pa, M(pa + "\\,\\%") + ".")], [TR(Math.min(pa, pb), "On demande le PLUS GRAND."), TR(Math.max(A[0], B[0]), "Compare des pourcentages, pas des effectifs.")]); };
  const remiseMontant = () => { const c = pk([40, 60, 80, 120, 150, 90]), p = pk([10, 15, 20, 25, 30]), v = r6((p * c) / 100);
    return V("Un jeu coûte " + c + " €. Le magasin fait une remise de " + M(p + "\\,\\%") + ". Quel est le prix après la remise (en €) ?", r6(c - v), "Remise : " + M(Fr(p, 100) + " \\times " + c + " = " + N(v)) + " € ; prix : " + M(c + " - " + N(v) + " = " + N(r6(c - v))) + " €.", "remise-montant", [GR("Montant de la remise (€) ?", v, M(N(v)) + " €.")], [TR(v, "C'est le montant de la remise ; on demande le prix payé."), TR(c - p, p + " % n'est pas " + p + " €.")]); };
  add("pct", 1, [gen("pct", 1, "pour100"), applique(1), fracPct, boules]);
  add("pct", 2, [glucides, demiPension, applique(2), classePct, decPct]);
  const ecritures = () => { const L = sh([[ri(51, 69), "p"], [pk([3, 7, 11, 13]), "f20"], [ri(51, 69), "d"]]), vals = L.map(([x, t]) => (t === "f20" ? x * 5 : x)); if (new Set(vals).size < 3) return null; const T = L.map(([x, t]) => (t === "p" ? M(x + "\\,\\%") : t === "d" ? M(N(x / 100)) : M(Fr(x, 20)))), mx = Math.max(...vals);
    return V("Quel est le plus grand de ces nombres : " + T.join(" ; ") + " ? Donne-le sous forme de pourcentage (seulement le nombre).", mx, "En pourcentage : " + vals.map((v) => M(v + "\\,\\%")).join(" ; ") + " (" + M(Fr(1, 20) + " = " + Fr(5, 100)) + ").", "ecritures", [], [TR(Math.min(...vals), "On demande le PLUS GRAND."), TR(Math.max(...L.map(([x]) => x)), "Écris d'abord chaque nombre en pourcentage.")]); };
  add("pct", 3, [restePct, comparerPct, remiseMontant, glucides, ecritures]);
  T6.pct = [["Appliquer un pourcentage (a % de c)", ["pour100", "applique*", "glucides", "reste", "remise-montant"]], ["Exprimer une proportion en pourcentage", ["boules", "demi-pension", "classe-pct", "comparer-pct"]], ["Écritures d'un pourcentage (fraction, décimal)", ["frac-pct", "dec-pct", "ecritures"]]];
  C6.pct = ["Pourcentage d'une grandeur, 25 % de 80, fraction en pourcentage, proportion de boules", "Glucides pour 100 g, demi-pensionnaires, 15 % de 60, proportion d'une classe, écritures", "Ce qui reste, comparer deux proportions, prix après remise, glucides"];

  /* ---------- prop (6e : grandeurs ; linéarité, retour à l'unité, modèle) ---------- */
  const linMult = () => { const n = pk([5, 10, 4]), p = ri(12, 48), k = pk([2, 3, 4]), v = p * k;
    return V("Si " + n + " objets identiques coûtent " + p + " €, combien coûtent " + n * k + " de ces objets (en €) ?", v, M(n * k) + " objets, c'est " + k + " fois plus : " + M(p + " \\times " + k + " = " + v) + " €.", "lin-mult", [], [TR(p + n * (k - 1), "Le prix est multiplié par " + k + ".")]); };
  const linAdd = () => { const a = pk([2, 3, 4]), b = a + pk([1, 2, 3]), u = ri(12, 45) / 10, pa = r6(a * u), pb = r6(b * u);
    return V(a + " kg de pommes coûtent " + M(N(pa)) + " € et " + b + " kg coûtent " + M(N(pb)) + " €. Combien coûtent " + (a + b) + " kg (en €) ?", r6(pa + pb), M((a + b) + " = " + a + " + " + b) + " : " + M(N(pa) + " + " + N(pb) + " = " + N(r6(pa + pb))) + " €.", "lin-add", [], [TR(r6(pa * pb), "On ADDITIONNE les prix quand on additionne les masses.")]); };
  const linMoitie = () => { const n = pk([10, 20, 4, 6]), p = pk([22, 36, 18, 14, 30]), m = n + n / 2, v = r6((p * m) / n);
    return V("Si " + n + " objets identiques coûtent " + p + " €, combien coûtent " + m + " de ces objets (en €) ?", v, M(m + " = " + n + " + " + n / 2) + " : " + M(p + " + " + N(p / 2) + " = " + N(v)) + " €.", "lin-moitie", [GR("Prix de " + n / 2 + " objets ?", p / 2, M(N(p / 2)) + " €.")], [TR(p + n / 2, "Ajoute le prix de " + n / 2 + " objets (la moitié).")]); };
  const pdt = () => { const m = pk([2.5, 2, 1.5]), p = pk([5, 4, 3, 6]), k = pk([5, 4, 3]), M2 = r6(m * k), v = r6(p * k + p / 2 * 0); return V("Un cultivateur vend des pommes de terre au poids : " + M(N(m)) + " kg coûtent " + p + " €. Combien coûtent " + M(N(M2)) + " kg (en €) ?", r6(p * k), M(N(M2) + " = " + k + " \\times " + N(m)) + " : " + M(k + " \\times " + p + " = " + p * k) + " €.", "pdt", [], [TR(r6(p * M2), "Ce n'est pas le prix d'un kilo : " + N(m).replace("{,}", ",") + " kg coûtent " + p + " €.")]); };
  const inverseProp = () => { const m = pk([2.5, 2, 1.5]), p = pk([5, 4, 3, 6]), k = pk([3, 4, 6]);
    return V(M(N(m)) + " kg de pommes de terre coûtent " + p + " €. Quelle masse de pommes de terre peut-on acheter avec " + p * k + " € (en kg) ?", r6(m * k), M(p * k + " = " + k + " \\times " + p) + " : on achète " + M(k + " \\times " + N(m) + " = " + N(r6(m * k))) + " kg.", "inverse", [], [TR(r6((p * k) / m), "On cherche une masse : " + k + " fois " + N(m).replace("{,}", ",") + " kg.")]); };
  const pommes35 = () => { const m = 5, p = pk([10.5, 12, 9.5, 8.5]), x = pk([3.5, 2.5, 1.5, 4.5]), v = r6((p / m) * x);
    return V("Des pommes sont vendues au poids : " + m + " kg coûtent " + M(N(p)) + " €. Quel est le prix de " + M(N(x)) + " kg (en €) ?", v, "Prix d'un kilo : " + M(N(p) + " \\div 5 = " + N(r6(p / 5))) + " € ; " + M(N(x) + " \\times " + N(r6(p / 5)) + " = " + N(v)) + " €.", "pommes35", [GR("Prix d'un kilo (€) ?", r6(p / 5), M(N(r6(p / 5))) + " €.")], [TR(r6(p * x), "Ce n'est pas le prix d'un kilo : " + m + " kg coûtent " + N(p).replace("{,}", ",") + " €."), TR(r6(p / m), "C'est le prix d'un kilo.")]); };
  const SIT = [["Un paquet de gâteaux coûte 1,20 € ; le magasin vend un lot de 4 paquets à 4 €.", false, "Avec la promotion, le prix n'est plus proportionnel."], ["Des marches mesurent toutes 18 cm de haut ; on gravit plusieurs marches.", true], ["La taille d'un enfant selon son âge.", false, "On ne grandit pas d'autant chaque année."], ["Le prix de l'essence selon le nombre de litres (même prix au litre).", true], ["Le prix d'une course de taxi avec une prise en charge fixe, selon la distance.", false, "La prise en charge fixe empêche la proportionnalité."], ["Le nombre de feuilles imprimées selon la durée (20 pages par minute).", true], ["Le nombre de voitures au péage entre 7 h et 7 h 15, puis entre 12 h et 12 h 30.", false, "Le trafic change selon l'heure."], ["Le périmètre d'un carré selon la longueur de son côté.", true], ["L'aire d'un carré selon la longueur de son côté.", false, "Côté doublé : aire quadruplée."]];
  const modele = () => { const ok = pk(SIT.filter((s) => s[1])), no = sh(SIT.filter((s) => !s[1])).slice(0, 2);
    return choose("Laquelle de ces situations relève de la proportionnalité ?", sh([[ok[0], true]].concat(no.map((s) => [s[0], false, s[2]]))), "« " + ok[0] + " » : les grandeurs sont proportionnelles.", "modele"); };
  const modeleNon = () => { const no = pk(SIT.filter((s) => !s[1])), ok = sh(SIT.filter((s) => s[1])).slice(0, 2);
    return choose("Laquelle de ces situations NE relève PAS de la proportionnalité ?", sh([[no[0], true]].concat(ok.map((s) => [s[0], false, "Cette situation est proportionnelle."]))), no[2], "modele2"); };
  add("prop", 1, [gen("prop", 1, "unite1"), linMult, linAdd, modele]);
  add("prop", 2, [gen("prop", 2, "robinet"), pdt, linMoitie, modeleNon]);
  add("prop", 3, [gen("prop", 3, "imprimante"), inverseProp, pommes35, modeleNon, pdt]);
  T6.prop = [["Linéarité (multiplier, additionner)", ["lin-*", "pdt", "inverse"]], ["Retour à l'unité", ["unite1", "robinet", "imprimante", "pommes35"]], ["Reconnaître une situation de proportionnalité", ["modele*"]]];
  C6.prop = ["Prix de 8 kg, 10 → 30 objets, additionner, reconnaître", "Robinet, sacs de pommes de terre, une fois et demie, situation non proportionnelle", "Imprimante, masse pour un prix, 5 kg → 3,5 kg, situation non proportionnelle"];

  /* ---------- proptab ---------- */
  const complete = (lv) => () => { const a = ri(2, 6), k = lv === 1 ? ri(2, 9) : ri(11, 39) / 10, b = lv === 1 ? ri(7, 12) : pk([10, 15, 12]), v = r6(b * k); if (lv > 1 && Number.isInteger(k)) return null;
    return V("Tableau de proportionnalité : " + M(N(a) + " \\to " + N(r6(a * k))) + " et " + M(N(b) + " \\to \\; ?") + ". Quel nombre manque ?", v, "Coefficient : " + M(N(r6(a * k)) + " \\div " + a + " = " + N(k)) + " ; " + M(N(b) + " \\times " + N(k) + " = " + N(v)) + ".", lv === 1 ? "complete" : "complete-dec", [GR("Coefficient de proportionnalité ?", k, M(N(k)) + ".")], [TR(r6(b + a * k - a), "On multiplie par un même nombre, on n'ajoute pas.")]); };
  const completeAdd = () => { const a = pk([2.5, 1.5, 3.5]), k = pk([2, 4, 3]), b = pk([10, 6, 7]), c = r6(a + b);
    return V("Tableau de proportionnalité : " + M(N(a) + " \\to " + N(r6(a * k))) + " et " + M(N(b) + " \\to " + N(b * k)) + ". Que correspond-il à " + M(N(c)) + " ?", r6(c * k), M(N(c) + " = " + N(a) + " + " + N(b)) + " : " + M(N(r6(a * k)) + " + " + N(b * k) + " = " + N(r6(c * k))) + ".", "complete-add", [], [TR(r6(a * k * b * k), "On ADDITIONNE (linéarité additive).")]); };
  const reconnaitre = (lv) => () => { const k = lv === 1 ? ri(2, 6) : ri(12, 35) / 10, xs = sh([ri(2, 4), ri(5, 7), ri(8, 11)]), prop = R.rand() < 0.5, ys = xs.map((x) => r6(x * k)); if (!prop) ys[ri(0, 2)] = r6(ys[ri(0, 2)] + pk([1, 2, -1])); const isP = xs.every((x, i) => Math.abs(ys[i] - x * k) < 1e-9);
    return choose("Ce tableau est-il un tableau de proportionnalité ? " + M("\\begin{array}{|c|c|c|} \\hline " + xs.map(N).join(" & ") + " \\\\ \\hline " + ys.map(N).join(" & ") + " \\\\ \\hline \\end{array}"), [["Oui", isP, "Calcule chaque quotient (deuxième ligne ÷ première)."], ["Non", !isP, "Les quotients sont tous égaux à " + N(k).replace("{,}", ",") + "."]], isP ? "Chaque nombre de la 2e ligne vaut " + N(k).replace("{,}", ",") + " fois celui de la 1re." : "Les quotients (2e ligne ÷ 1re ligne) ne sont pas tous égaux.", lv === 1 ? "reconnaitre" : "reconnaitre2"); };
  const coefUnite = () => { const m = pk([2.5, 1.5, 4, 0.5]), u = ri(12, 48) / 10, p = r6(m * u); if (String(p).split(".")[1] && String(p).split(".")[1].length > 2) return null;
    return V("Masse (kg) et prix (€) sont proportionnels : " + M(N(m) + "\\ \\text{kg} \\to " + N(p) + "\\ €") + ". Quel est le prix d'un kilogramme (en €) ?", u, M(N(p) + " \\div " + N(m) + " = " + N(u)) + " € (prix au kilo = coefficient).", "coef-unite", [], [TR(r6(m / p), "Prix ÷ masse, pas l'inverse.")]); };
  const coefDec = () => { const a = pk([1.5, 2.5, 0.5]), k = ri(12, 39) / 10, b = r6(a * k);
    return V("Dans un tableau de proportionnalité, " + M(N(a)) + " correspond à " + M(N(b)) + ". Quel est le coefficient de proportionnalité ?", k, M(N(b) + " \\div " + N(a) + " = " + N(k)) + " (vérifie : " + M(N(a) + " \\times " + N(k) + " = " + N(b)) + ").", "coef-dec", [], [TR(r6(a / b), "On cherche le nombre par lequel on multiplie " + N(a).replace("{,}", ",") + ".")]); };
  const intrus = () => { const k = ri(3, 8), xs = [2, 3, 5, 7], ys = xs.map((x) => x * k), j = ri(1, 3); ys[j] += pk([1, 2]);
    return V("Dans ce tableau, une seule valeur de la 2e ligne empêche la proportionnalité : " + M("\\begin{array}{|c|c|c|c|} \\hline " + xs.join(" & ") + " \\\\ \\hline " + ys.join(" & ") + " \\\\ \\hline \\end{array}") + ". Quelle devrait être cette valeur ?", xs[j] * k, "Coefficient : " + M(ys[0] + " \\div 2 = " + k) + " ; " + M(xs[j] + " \\times " + k + " = " + xs[j] * k) + " (et non " + ys[j] + ").", "intrus", [GR("Coefficient ?", k, M(k) + ".")], [TR(ys[j], "C'est la valeur fausse ; donne la bonne.")]); };
  add("proptab", 1, [gen("proptab", 1, "coef-prix"), complete(1), reconnaitre(1), gen("proptab", 3, "complete-g")]);
  add("proptab", 2, [gen("proptab", 2, "coef"), completeAdd, reconnaitre(2), coefUnite]);
  add("proptab", 3, [complete(3), intrus, coefDec, reconnaitre(3)]);
  T6.proptab = [["Coefficient de proportionnalité", ["coef*"]], ["Compléter un tableau (coefficient, linéarité)", ["complete*", "intrus"]], ["Reconnaître un tableau de proportionnalité", ["reconnaitre*"]]];
  C6.proptab = ["Prix d'un kilo, compléter, reconnaître", "Coefficient, linéarité additive, reconnaître avec décimaux, prix au kilo", "Compléter avec un coefficient décimal, valeur intruse, coefficient décimal, linéarité"];

  /* ---------- aire1 (6e : carré et rectangle ; l'aire du triangle est de 5e) ---------- */
  const U = (u) => "\\ \\text{" + u + "}";
  const rectA = (lv) => () => { const a = lv === 1 ? ri(4, 15) : ri(21, 59) / 10, b = lv === 1 ? ri(2, a - 1 > 2 ? a - 1 : 3) : ri(11, 39) / 10; if (a === b) return null; const v = r6(a * b), u = lv === 1 ? "cm" : "m";
    return V("Calcule l'aire d'un rectangle de " + M(N(a) + U(u)) + " sur " + M(N(b) + U(u)) + " (en " + u + "²).", v, M("A = L \\times l = " + N(a) + " \\times " + N(b) + " = " + N(v)) + " " + u + "².", lv === 1 ? "rect" : "rect-dec", [], [TR(r6(2 * (a + b)), "C'est le périmètre."), TR(r6(a + b), "L'aire est un PRODUIT.")]); };
  const coteCarre = () => { const c = ri(4, 12), A = c * c;
    return V("Un carré a une aire de " + M(A + U("cm") + "^2") + ". Combien mesure son côté (en cm) ?", c, M(c + " \\times " + c + " = " + A) + " : le côté mesure " + c + " cm.", "cote", [], [TR(A / 2, "Aire = côté × côté (pas 2 × côté)."), TR(A / 4, "A ÷ 4 donne le côté à partir du PÉRIMÈTRE.")]); };
  const largeur = () => { const L = ri(3, 9), l = ri(11, 49) / 10, A = r6(L * l);
    return V("Un rectangle a une aire de " + M(N(A) + U("m") + "^2") + " et une longueur de " + M(L + U("m")) + ". Quelle est sa largeur (en m) ?", l, M("l = A \\div L = " + N(A) + " \\div " + L + " = " + N(l)) + " m.", "largeur", [], [TR(r6(A * L), "Aire = L × l, donc l = A ÷ L."), TR(r6(A - L), "On divise l'aire par la longueur.")]); };
  const composeL = (lv) => () => { const a = ri(6, 12), b = ri(5, 10), c = ri(2, a - 2), d = ri(2, b - 2), v = a * b - c * d;
    return V("Une pièce a la forme d'un rectangle de " + M(a + U("m")) + " sur " + M(b + U("m")) + " auquel on a retiré, dans un coin, un rectangle de " + M(c + U("m")) + " sur " + M(d + U("m")) + ". Quelle est l'aire de la pièce (en m²) ?", v, M(a + " \\times " + b + " - " + c + " \\times " + d + " = " + a * b + " - " + c * d + " = " + v) + " m².", lv === 1 ? "compose-simple" : "compose", [GR("Aire du grand rectangle ?", a * b, M(a * b) + " m².")], [TR(a * b, "Il faut retirer le petit rectangle."), TR(a * b + c * d, "Le coin est RETIRÉ.")]); };
  const comparerA = () => { const c = ri(5, 9), a = c + ri(2, 5), b = ri(2, c - 1); if (a * b === c * c) return null; const v = Math.abs(c * c - a * b);
    return V("Quelle est la différence entre l'aire d'un carré de " + c + " cm de côté et celle d'un rectangle de " + a + " cm sur " + b + " cm (en cm²) ?", v, "Carré : " + M(c + " \\times " + c + " = " + c * c) + " cm² ; rectangle : " + M(a + " \\times " + b + " = " + a * b) + " cm² ; différence : " + M(v) + " cm².", "comparer", [GR("Aire du carré ?", c * c, M(c * c) + " cm².")], [TR(Math.abs(4 * c - 2 * (a + b)), "Ce sont les périmètres ; on compare les aires.")].filter((t) => t.v > 0)); };
  const perimAire = () => { const L = ri(6, 12), l = ri(2, L - 1), P = 2 * (L + l);
    return V("Un rectangle a un périmètre de " + P + " cm et une longueur de " + L + " cm. Quelle est son aire (en cm²) ?", L * l, "Largeur : " + M("(" + P + " - 2 \\times " + L + ") \\div 2 = " + l) + " cm ; aire : " + M(L + " \\times " + l + " = " + L * l) + " cm².", "perimetre-aire", [GR("Largeur (cm) ?", l, M(l) + " cm.")], [TR(L * (P / 2), "Demi-périmètre = longueur + largeur : calcule d'abord la largeur."), TR(L * (P - 2 * L), "Le périmètre compte DEUX largeurs.")]); };
  const carrePerim = () => { const c = pk([7.5, 4.5, 2.5, 6.5, 8.5]), P = c * 4, v = r6(c * c);
    return V("Un carré a un périmètre de " + M(N(P) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, "Côté : " + M(N(P) + " \\div 4 = " + N(c)) + " cm ; aire : " + M(N(c) + " \\times " + N(c) + " = " + N(v)) + " cm².", "carre-perim", [GR("Côté (cm) ?", c, M(N(c)) + " cm.")], [TR(r6((P / 2) * (P / 2)), "Côté = périmètre ÷ 4."), TR(r6(c * 2), "Aire = côté × côté.")]); };
  const cadre = () => { const a = pk([15, 20, 24, 18]), b = pk([10, 12, 13, 9]), e = pk([2, 3]), v = (a + 2 * e) * (b + 2 * e) - a * b;
    return V("Une photo de " + a + " cm sur " + b + " cm est entourée d'un cadre de " + e + " cm de large tout autour. Quelle est l'aire du cadre seul (en cm²) ?", v, "Grand rectangle : " + M((a + 2 * e) + " \\times " + (b + 2 * e) + " = " + (a + 2 * e) * (b + 2 * e)) + " cm² ; photo : " + M(a * b) + " cm² ; cadre : " + M(v) + " cm².", "cadre", [GR("Dimensions extérieures : longueur (cm) ?", a + 2 * e, M(a + 2 * e) + " cm.")], [TR((a + e) * (b + e) - a * b, "Le cadre ajoute " + e + " cm de CHAQUE côté."), TR((a + 2 * e) * (b + 2 * e), "Retire l'aire de la photo.")]); };
  const agrandir = () => { const k = pk([2, 3]), c = ri(3, 8);
    return V("On multiplie par " + k + " la longueur du côté d'un carré de " + c + " cm. Par combien son aire est-elle multipliée ?", k * k, "Ancienne aire : " + M(c * c) + " ; nouvelle : " + M((k * c) + " \\times " + (k * c) + " = " + k * k * c * c) + " : " + M(k * k) + " fois plus.", "agrandir", [], [TR(k, "Les DEUX dimensions sont multipliées par " + k + "."), TR(2 * k, "Calcule les deux aires.")]); };
  add("aire1", 1, [gen("aire1", 1, "carre", /carré/), rectA(1), coteCarre, composeL(1)]);
  add("aire1", 2, [rectA(2), largeur, composeL(2), comparerA]);
  add("aire1", 3, [gen("aire1", 3, "parquet", /€/, /triangle|disque|cercle/), perimAire, carrePerim, cadre, agrandir]);
  T6.aire1 = [["Aire du carré, du rectangle", ["carre", "rect*", "comparer", "agrandir"]], ["Retrouver une dimension", ["cote", "largeur", "perimetre-aire", "carre-perim"]], ["Figures composées, problèmes", ["compose*", "parquet", "cadre"]]];
  C6.aire1 = ["Aire du carré, du rectangle, côté d'un carré, figure en L", "Rectangle à côtés décimaux, largeur, figure composée, comparer", "Prix du parquet, périmètre puis aire, carré de périmètre donné, cadre, agrandir"];

  /* ---------- perim (6e : polygones, figures composées, demi-cercles avec π ≈ 3,14) ---------- */
  const poly = (lv) => () => { const n = pk([[5, "pentagone"], [6, "hexagone"], [8, "octogone"]]), c = lv === 1 ? ri(21, 59) / 10 : ri(11, 29), P = r6(n[0] * c);
    if (lv === 1) return V("Calcule le périmètre d'un " + n[1] + " régulier de côté " + M(N(c) + U("cm")) + " (en cm).", P, M(n[0] + " \\times " + N(c) + " = " + N(P)) + " cm.", "polygone", [], [TR(r6(4 * c), "Un " + n[1] + " a " + n[0] + " côtés.")]);
    return V("Un " + n[1] + " régulier a un périmètre de " + M(N(P) + U("cm")) + ". Combien mesure un côté (en cm) ?", c, M(N(P) + " \\div " + n[0] + " = " + c) + " cm.", "polygone2", [], [TR(r6(P / 4), "Un " + n[1] + " a " + n[0] + " côtés.")]); };
  const carreCote = () => { const c = ri(25, 95) / 10 * 1, P = r6(4 * c);
    return V("Un carré a un périmètre de " + M(N(P) + U("cm")) + ". Combien mesure son côté (en cm) ?", c, M(N(P) + " \\div 4 = " + N(c)) + " cm.", "carre-cote", [], [TR(r6(P / 2), "Un carré a 4 côtés égaux.")]); };
  const unitesP = () => { const L = pk([1.2, 1.5, 2.4, 1.8]), l = pk([45, 60, 35, 75]), v = r6(2 * (L * 100 + l));
    return V("Calcule le périmètre d'un rectangle de " + M(N(L) + U("m")) + " sur " + M(l + U("cm")) + " (en cm).", v, M(N(L)) + " m = " + M(N(L * 100)) + " cm ; " + M("2 \\times (" + N(L * 100) + " + " + l + ") = " + N(v)) + " cm.", "unites", [GR(N(L).replace("{,}", ",") + " m en cm ?", L * 100, M(N(L * 100)) + " cm.")], [TR(r6(2 * (L + l)), "Convertis d'abord dans la même unité.")]); };
  const demiCercle = () => { const c = pk([4, 6, 8, 10]), v = r6(3 * c + 3.14 * c / 2);
    return V("Une figure est formée d'un carré de côté " + M(c + U("cm")) + " et d'un demi-disque construit sur l'un de ses côtés (à l'extérieur). Calcule le périmètre de la figure (en cm), avec " + M("\\pi \\approx 3{,}14") + ".", v, "Trois côtés du carré : " + M(3 * c) + " cm ; demi-cercle de diamètre " + c + " : " + M("\\pi \\times " + c + " \\div 2 \\approx " + N(r6(3.14 * c / 2))) + " cm ; total " + M("\\approx " + N(v)) + " cm.", "demi-cercle", [GR("Longueur du demi-cercle (cm) ?", r6(3.14 * c / 2), M(N(r6(3.14 * c / 2))) + " cm.", 0.01)], [TR(r6(4 * c + 3.14 * c / 2), "Le côté commun n'est pas sur le contour."), TR(r6(3 * c + 3.14 * c), "C'est un DEMI-cercle."), TR(r6(3 * c + 3.14 * c), "Demi-cercle : π × D ÷ 2.")]); };
  const rectLargeur = () => { const L = ri(6, 15), l = ri(2, L - 1), P = 2 * (L + l);
    return V("Un rectangle a un périmètre de " + P + " cm et une longueur de " + L + " cm. Quelle est sa largeur (en cm) ?", l, "Demi-périmètre : " + M(P / 2) + " cm ; largeur : " + M(P / 2 + " - " + L + " = " + l) + " cm.", "rect-largeur", [], [TR(P - 2 * L, "Il y a DEUX largeurs : divise par 2."), TR(P / 2, "Retire la longueur au demi-périmètre.")]); };
  const piste = () => { const L = pk([80, 85, 90, 100]), D = pk([60, 64, 70, 72]), v = r6(2 * L + 3.14 * D);
    return V("Une piste est formée de deux lignes droites de " + L + " m et de deux demi-cercles de " + D + " m de diamètre. Quelle est la longueur d'un tour (en m), avec " + M("\\pi \\approx 3{,}14") + " ?", v, "Les deux demi-cercles forment un cercle : " + M("3{,}14 \\times " + D + " = " + N(r6(3.14 * D))) + " m ; tour : " + M("2 \\times " + L + " + " + N(r6(3.14 * D)) + " = " + N(v)) + " m.", "piste", [GR("Longueur des deux demi-cercles (m) ?", r6(3.14 * D), M(N(r6(3.14 * D))) + " m.", 0.01)], [TR(r6(2 * L + 2 * 3.14 * D), "Deux DEMI-cercles = un cercle."), TR(r6(L + 3.14 * D), "Il y a deux lignes droites.")]); };
  const rectRel = () => { const l = ri(3, 9), k = pk([2, 3, 4]), P = 2 * (k * l + l);
    return V("La longueur d'un rectangle est " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de sa largeur. Son périmètre mesure " + P + " cm. Quelle est sa longueur (en cm) ?", k * l, "Le demi-périmètre " + M(P / 2) + " vaut " + (k + 1) + " largeurs : largeur " + M(P / 2 + " \\div " + (k + 1) + " = " + l) + " cm, longueur " + M(k + " \\times " + l + " = " + k * l) + " cm.", "rect-relation", [GR("Largeur (cm) ?", l, M(l) + " cm.")], [TR(l, "C'est la largeur."), TR(P / (2 * k), "Le demi-périmètre vaut " + (k + 1) + " largeurs.")]); };
  const triP = () => { const a = ri(31, 79) / 10, b = ri(31, 79) / 10, c = ri(31, 79) / 10; if (a + b <= c || a + c <= b || b + c <= a) return null; const v = r6(a + b + c);
    return V("Un triangle a des côtés de " + M(N(a)) + " cm, " + M(N(b)) + " cm et " + M(N(c)) + " cm. Calcule son périmètre (en cm).", v, M(N(a) + " + " + N(b) + " + " + N(c) + " = " + N(v)) + " cm.", "triangle", [], [TR(r6(a * b * c), "Le périmètre est une SOMME.")]); };
  add("perim", 1, [gen("perim", 1, "rect"), poly(1), carreCote, gen("perim", 3, "compose-g")]);
  add("perim", 2, [gen("perim", 2, "isocele", /isocèle/), old("perim", 2, ["erreur"]), demiCercle, rectLargeur, unitesP]);
  add("perim", 3, [piste, rectRel, gen("perim", 3, "compose-g"), triP, demiCercle]);
  T6.perim = [["Périmètre d'un polygone (somme, formules)", ["rect", "polygone*", "triangle", "erreur", "unites"]], ["Retrouver une longueur", ["carre-cote", "isocele", "rect-largeur", "rect-relation"]], ["Figures composées (carrés accolés, coin découpé, demi-cercles, piste)", ["compose-g", "demi-cercle", "piste"]]];
  C6.perim = ["Rectangle, polygone régulier, côté d'un carré, carrés accolés", "Isocèle, erreur, demi-cercle, largeur, unités différentes", "Piste, longueur = k × largeur, carrés accolés, triangle, demi-cercle"];

  /* ---------- uaire (6e : m² ↔ dm² ↔ cm² seulement) ---------- */
  const conv = (from, to, ctx) => () => { const f = { "m": 0, "dm": 1, "cm": 2 }, e = 2 * (f[to] - f[from]), x = e > 0 ? ri(11, 999) / 100 : ri(120, 98000) / (e < -2 ? 1 : 10), v = r6(x * 10 ** e);
    if (String(v).split(".")[1] && String(v).split(".")[1].length > 4) return null;
    return V("Convertis " + M(N(x) + U(from) + "^2") + " en " + M(U(to).trim() + "^2") + ".", v, "1 " + (e > 0 ? from : to) + "² = " + (e > 0 ? N(10 ** Math.abs(e)) : N(10 ** Math.abs(e))) + " " + (e > 0 ? to : from) + "² : " + M(N(x) + U(from) + "^2 = " + N(v) + U(to) + "^2") + ".", ctx, [], [TR(r6(x * 10 ** (e / 2)), "En aire, on multiplie (ou divise) par 100 à chaque unité, pas par 10."), TR(r6(x * 10 ** -e), "Dans quel sens ? Une unité plus petite donne un nombre plus grand.")]); };
  const comparerU = () => { const a = ri(21, 89) / 10, b = Math.round(a * 100) + pk([-15, -5, 5, 15]); const vA = a * 100, mx = Math.max(vA, b);
    return V("Quelle est la plus grande de ces deux aires : " + M(N(a) + U("m") + "^2") + " ou " + M(b + U("dm") + "^2") + " ? Donne-la en dm².", mx, M(N(a) + U("m") + "^2 = " + N(vA) + U("dm") + "^2") + " ; la plus grande vaut " + M(N(mx)) + " dm².", "comparer", [], [TR(Math.min(vA, b), "On demande la PLUS GRANDE."), TR(a * 10, "1 m² = 100 dm².")]); };
  const carreaux = (lv) => () => { if (lv === 2) { const A = ri(12, 48) / 10; return V("Combien de carreaux carrés de 1 dm de côté faut-il pour couvrir une surface de " + M(N(A) + U("m") + "^2") + " ?", Math.round(A * 100), "Un carreau couvre 1 dm² ; " + M(N(A) + U("m") + "^2 = " + Math.round(A * 100) + U("dm") + "^2") + ".", "carreaux", [], [TR(Math.round(A * 10), "1 m² = 100 dm².")]); }
    const c = pk([[20, 4], [10, 1], [50, 25]]), A = pk([1.2, 3.6, 2.4, 4.8, 6]), n = r6((A * 100) / c[1]); if (!Number.isInteger(n)) return null;
    return V("Combien de carreaux carrés de " + c[0] + " cm de côté faut-il pour couvrir une surface de " + M(N(A) + U("m") + "^2") + " ?", n, "Un carreau : " + M(c[0] + " \\times " + c[0] + " = " + c[0] * c[0]) + " cm² = " + M(N(c[1])) + " dm² ; surface : " + M(N(A * 100)) + " dm² ; " + M(N(A * 100) + " \\div " + c[1] + " = " + n) + " carreaux.", "carreaux2", [GR("Aire d'un carreau en dm² ?", c[1], M(N(c[1])) + " dm².")], [TR(r6((A * 100) / c[0] * 10), "Calcule l'aire d'un carreau.")]); };
  const sommeU = () => { const a = ri(11, 29) / 10, b = ri(15, 85), c = pk([200, 500, 300, 800]), v = r6(a * 100 + b + c / 100);
    return V("Calcule en dm² : " + M(N(a) + U("m") + "^2 + " + b + U("dm") + "^2 + " + c + U("cm") + "^2"), v, M(N(a * 100) + " + " + b + " + " + N(c / 100) + " = " + N(v)) + " dm².", "somme", [], [TR(r6(a * 10 + b + c / 10), "En aire : 1 m² = 100 dm² et 1 dm² = 100 cm²."), TR(r6(a + b + c), "Convertis d'abord en dm².")]); };
  const rectConv = () => { const L = pk([1.5, 1.2, 2.5, 0.8]), l = pk([40, 30, 60, 25]), v = r6(L * 10 * (l / 10));
    return V("Un rectangle mesure " + M(N(L) + U("m")) + " sur " + M(l + U("cm")) + ". Calcule son aire en dm².", v, M(N(L)) + " m = " + M(N(L * 10)) + " dm ; " + l + " cm = " + M(N(l / 10)) + " dm ; " + M(N(L * 10) + " \\times " + N(l / 10) + " = " + N(v)) + " dm².", "rect-conv", [GR("Longueur en dm ?", L * 10, M(N(L * 10)) + " dm.")], [TR(r6(L * l), "Mets les deux longueurs dans la même unité.")]); };
  add("uaire", 1, [conv("m", "dm", "m2-dm2"), conv("dm", "cm", "dm2-cm2"), conv("dm", "m", "dm2-m2"), conv("cm", "dm", "cm2-dm2"), comparerU]);
  add("uaire", 2, [conv("m", "cm", "m2-cm2"), carreaux(2), conv("cm", "m", "cm2-m2"), comparerU]);
  add("uaire", 3, [sommeU, rectConv, carreaux(3), conv("cm", "m", "cm2-m2"), conv("m", "cm", "m2-cm2")]);
  T6.uaire = [["Convertir entre m² et dm²", ["m2-*", "dm2-m2"]], ["Convertir entre dm² et cm²", ["dm2-cm2", "cm2-*"]], ["Comparer, additionner, paver une surface", ["comparer", "carreaux*", "somme", "rect-conv"]]];
  C6.uaire = ["m² en dm², dm² en cm² et inversement, comparer", "m² en cm², carreaux d'un décimètre, cm² en m², comparer", "Somme d'aires, aire en dm², carreaux, cm² en m²"];

  /* ---------- ulong (longueurs, masses, contenances) ---------- */
  const lconv = (lv) => () => { const T = lv === 1 ? [["m", "km", 0.001], ["cL", "L", 0.01], ["g", "kg", 0.001], ["cm", "m", 0.01]] : [["mL", "L", 0.001], ["dm", "km", 0.0001], ["kg", "g", 1000], ["hm", "m", 100]], t = pk(T), x = t[2] < 1 ? ri(105, 9500) : ri(11, 99) / 10, v = r6(x * t[2]);
    return V("Convertis " + M(N(x) + U(t[0])) + " en " + t[1] + ".", v, M(N(x) + U(t[0]) + " = " + N(v) + U(t[1])) + ".", lv === 1 ? "conv1" : "conv2", [], [TR(r6(x / t[2]), "Dans quel sens ? Une unité plus grande donne un nombre plus petit."), TR(r6(x * t[2] * 10), "Compte les rangs entre les unités.")]); };
  const pieces = () => { const n = ri(3, 6), c = ri(35, 85), v = r6((n * c) / 100);
    return V("On met bout à bout " + n + " baguettes de " + c + " cm. Quelle longueur obtient-on, en mètres ?", v, M(n + " \\times " + c + " = " + n * c) + " cm = " + M(N(v)) + " m.", "probleme-simple", [], [TR(n * c, "La réponse est demandée en mètres."), TR(r6((n * c) / 10), "1 m = 100 cm.")]); };
  const masses = () => { const a = ri(150, 950), b = ri(11, 39) / 10, v = r6(a / 1000 + b);
    return V("Un sac contient " + a + " g de farine et un autre " + M(N(b) + U("kg")) + ". Quelle est la masse totale, en kg ?", v, M(a + U("g") + " = " + N(a / 1000) + U("kg")) + " ; " + M(N(a / 1000) + " + " + N(b) + " = " + N(v)) + " kg.", "g-kg", [], [TR(r6(a + b), "Convertis d'abord dans la même unité."), TR(r6(a / 100 + b), "1 kg = 1 000 g.")]); };
  const ruban = () => { const L = pk([2.4, 3, 1.8, 3.6, 4.5]), p = pk([30, 20, 15, 45]), n = Math.round((L * 100) / p); if (Math.abs(n * p - L * 100) > 1e-6) return null;
    return V("On coupe un ruban de " + M(N(L) + U("m")) + " en morceaux de " + p + " cm. Combien de morceaux obtient-on ?", n, M(N(L)) + " m = " + M(N(L * 100)) + " cm ; " + M(N(L * 100) + " \\div " + p + " = " + n) + ".", "ruban", [GR(N(L).replace("{,}", ",") + " m en cm ?", L * 100, M(N(L * 100)) + " cm.")], [TR(r6((L * 10) / p), "1 m = 100 cm.")]); };
  const sommeL = () => { const a = ri(11, 29) / 10, b = ri(150, 850), c = pk([4500, 2500, 7000, 3200]), v = r6(a * 1000 + b + c / 100);
    return V("Calcule en mètres : " + M(N(a) + U("km") + " + " + b + U("m") + " + " + N(c) + U("cm")), v, M(N(a * 1000) + " + " + b + " + " + N(c / 100) + " = " + N(v)) + " m.", "somme-unites", [], [TR(r6(a * 100 + b + c / 100), "1 km = 1 000 m."), TR(r6(a * 1000 + b + c / 10), "1 m = 100 cm.")]); };
  const sachets = () => { const n = pk([250, 125, 400, 500]), g = pk([40, 80, 25, 60]), v = r6((n * g) / 1000);
    return V("Une usine remplit " + n + " sachets de " + g + " g de thé. Quelle masse de thé faut-il, en kg ?", v, M(n + " \\times " + g + " = " + N(n * g)) + " g = " + M(N(v)) + " kg.", "masse-pieces", [], [TR(n * g, "Réponse en kg : 1 kg = 1 000 g."), TR(r6((n * g) / 100), "1 kg = 1 000 g.")]); };
  const plusLong = () => { const m = ri(42, 48) * 10, L = sh([[m / 1000, "km"], [(m + 10) * 100, "cm"], [m - 20, "m"], [(m - 5) * 10, "dm"]]), vs = L.map(([x, u]) => x * { km: 1000, cm: 0.01, m: 1, dm: 0.1 }[u]), mx = Math.max(...vs);
    return V("Quelle est la plus grande de ces longueurs : " + L.map(([x, u]) => M(N(x) + U(u))).join(" ; ") + " ? Donne-la en mètres.", mx, "En mètres : " + vs.map((v) => M(N(v))).join(" ; ") + " : la plus grande vaut " + M(N(mx)) + " m.", "comparer", [], [TR(Math.max(...L.map(([x]) => x)), "Convertis toutes les longueurs en mètres avant de comparer.")]); };
  add("ulong", 1, [gen("ulong", 1, "conv-g"), lconv(1), pieces, ruban]);
  add("ulong", 2, [gen("ulong", 2, "conv-g2"), masses, lconv(2), ruban]);
  add("ulong", 3, [gen("ulong", 3, "tours"), sommeL, sachets, plusLong, lconv(2)]);
  T6.ulong = [["Convertir des longueurs, des masses, des contenances", ["conv*"]], ["Additionner, comparer des mesures d'unités différentes", ["probleme-simple", "g-kg", "somme-unites", "comparer"]], ["Problèmes avec conversions (morceaux, sachets, masses)", ["ruban", "masse-pieces", "tours"]]];
  C6.ulong = ["Conversions, baguettes bout à bout, ruban", "Conversions, masses à additionner, ruban", "Problème de masse, somme de longueurs, sachets, comparer, conversions"];

  /* ---------- angtri (6e : somme 180°, isocèle, équilatéral, rectangle ; pas de polygones ni d'angle extérieur) ---------- */
  const rectTri = () => { const a = ri(21, 69);
    return V("Dans un triangle rectangle, un des angles aigus mesure " + M(a + "°") + ". Combien mesure l'autre angle aigu (en degrés) ?", 90 - a, M("180° - 90° - " + a + "° = " + (90 - a) + "°") + ".", "rectangle-tri", [], [TR(180 - a, "N'oublie pas l'angle droit (90°)."), TR(180 - 90, "Il faut retirer aussi " + a + "°.")]); };
  const double = (lv) => () => { if (lv === 1) { const a = ri(20, 50), b = 2 * a; if (a + b >= 170) return null; return V("Dans un triangle, un angle mesure " + M(a + "°") + " et un autre le double. Combien mesure le troisième angle (en degrés) ?", 180 - 3 * a, "Le deuxième mesure " + M(b + "°") + " ; le troisième " + M("180° - " + a + "° - " + b + "° = " + (180 - 3 * a) + "°") + ".", "double", [GR("Deuxième angle ?", b, M(b + "°") + ".")], [TR(180 - a - a, "Le deuxième angle est le DOUBLE de " + a + "°."), TR(b, "C'est le deuxième angle.")]); }
    const a = ri(20, 40), d = pk([10, 15, 20]), c = 180 - a - (a + d); if (c <= 0) return null;
    return V("Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + a + "°") + " et " + M("\\widehat{B}") + " mesure " + d + "° de plus que " + M("\\widehat{A}") + ". Combien mesure " + M("\\widehat{C}") + " (en degrés) ?", c, M("\\widehat{B} = " + (a + d) + "°") + " ; " + M("\\widehat{C} = 180° - " + a + "° - " + (a + d) + "° = " + c + "°") + ".", "double2", [GR(M("\\widehat{B}") + " ?", a + d, M(a + d + "°") + ".")], [TR(180 - a - d, "Calcule d'abord B̂ = Â + " + d + "°.")]); };
  const isoBissec = () => { const s = pk([20, 30, 40, 50, 60, 80, 100]), b = (180 - s) / 2, v = b / 2;
    return V("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " avec " + M("\\widehat{BAC} = " + s + "°") + ". La bissectrice de l'angle " + M("\\widehat{ABC}") + " coupe " + M("[AC]") + " en " + M("D") + ". Combien mesure " + M("\\widehat{ABD}") + " (en degrés) ?", v, "Angles à la base : " + M("(180° - " + s + "°) \\div 2 = " + N(b) + "°") + " ; la bissectrice partage " + M("\\widehat{ABC}") + " en deux : " + M(N(v) + "°") + ".", "iso-bissec", [GR("Mesure de " + M("\\widehat{ABC}") + " ?", b, M(N(b) + "°") + ".")], [TR(b, "La bissectrice partage l'angle en DEUX angles égaux."), TR(s / 2, "C'est l'angle en B qu'on partage, pas l'angle en A.")]); };
  const isoRel = () => { const d = pk([15, 30, 45, 60]), b = (180 - d) / 3; if (!Number.isInteger(b)) return null;
    return V("Dans un triangle isocèle, l'angle au sommet mesure " + d + "° de plus que chacun des angles à la base. Combien mesure l'angle au sommet (en degrés) ?", b + d, "Trois angles « base » et " + d + "° font 180° : base " + M("(180° - " + d + "°) \\div 3 = " + b + "°") + ", sommet " + M(b + d + "°") + ".", "iso-relation", [GR("Angle à la base ?", b, M(b + "°") + ".")], [TR(b, "C'est l'angle à la base."), TR((180 - d) / 2, "Il y a deux angles à la base et un au sommet.")]); };
  const aligne = () => { const a = ri(35, 80), b = 180 - a + pk([0, 0, 2, -3, 4]), ok = a + b === 180;
    return choose("Les points " + M("E") + ", " + M("F") + " et " + M("I") + " : la demi-droite " + M("[FA)") + " forme avec " + M("[FE)") + " un angle " + M("\\widehat{EFA} = " + a + "°") + " et avec " + M("[FI)") + " un angle adjacent " + M("\\widehat{AFI} = " + b + "°") + ". Les points " + M("E") + ", " + M("F") + ", " + M("I") + " sont-ils alignés ?", [["Oui", ok, "Calcule la somme des deux angles."], ["Non", !ok, "La somme vaut 180° : angle plat."]], "Somme : " + M(a + "° + " + b + "° = " + (a + b) + "°") + (ok ? " : angle plat, les points sont alignés." : " : ce n'est pas un angle plat, ils ne sont pas alignés."), "aligne"); };
  const rectDouble = () => { const k = pk([2, 3, 4, 5]), b = 90 / (k + 1); if (!Number.isInteger(b)) return null;
    return V("Le triangle " + M("ABC") + " est rectangle en " + M("C") + " et " + M("\\widehat{A}") + " est " + (k === 2 ? "le double" : k === 3 ? "le triple" : k + " fois plus grand que") + (k <= 3 ? " de " : " ") + M("\\widehat{B}") + ". Combien mesure " + M("\\widehat{A}") + " (en degrés) ?", k * b, M("\\widehat{A} + \\widehat{B} = 90°") + " et " + M("\\widehat{A} = " + k + " \\times \\widehat{B}") + " : " + M("\\widehat{B} = 90° \\div " + (k + 1) + " = " + b + "°") + ", " + M("\\widehat{A} = " + k * b + "°") + ".", "rect-double", [GR(M("\\widehat{B}") + " ?", b, M(b + "°") + ".")], [TR(b, "C'est B̂."), TR(180 / (k + 1) * k, "Les deux angles aigus font 90° (l'angle droit est en C).")]); };
  add("angtri", 1, [old("angtri", 1, ["triangle"]), old("angtri", 1, ["isocele"]), rectTri, double(1)]);
  add("angtri", 2, [old("angtri", 2, ["sommet"]), rectTri, old("angtri", 3, ["proportion"]), double(2)]);
  add("angtri", 3, [isoBissec, isoRel, aligne, rectDouble, old("angtri", 3, ["proportion"])]);
  T6.angtri = [["Somme des angles d'un triangle", ["triangle", "rectangle-tri", "rect-double"]], ["Triangles particuliers (isocèle, équilatéral)", ["isocele", "sommet", "iso-bissec", "iso-relation"]], ["Problèmes en plusieurs étapes, alignement", ["double*", "proportion", "aligne"]]];
  C6.angtri = ["Troisième angle, isocèle, triangle rectangle, un angle double", "Angle au sommet, triangle rectangle, angles proportionnels, B̂ = Â + d", "Isocèle et bissectrice, relation sommet / base, alignement, rectangle"];

  /* =================== Batch 3 : produits, sommes, ordres de grandeur, durées, volumes, cercle, angles, écritures =================== */
  /* ---------- decmul ---------- */
  const decompose = () => { const a = ri(2, 9), b = ri(2, 9), k = pk([[0.1, 0.1, "0{,}1 \\times 0{,}1", 0.01], [0.1, 1, "0{,}1", 0.1], [0.01, 1, "0{,}01", 0.01]]), x = r6(a * k[0]), y = r6(b * k[1]), v = r6(x * y);
    return V("Calcule sans calculatrice : " + M(N(x) + " \\times " + N(y)), v, M(N(x) + " \\times " + N(y) + " = " + a + " \\times " + b + " \\times " + k[2] + " = " + a * b + " \\times " + N(k[3]) + " = " + N(v)) + ".", "petit", [GR(M(a + " \\times " + b) + " ?", a * b, M(a * b) + ".")], [TR(r6(v * 10), "Compte les chiffres après la virgule des deux facteurs."), TR(r6(v / 10), "Compte les chiffres après la virgule.")]); };
  const aireSimple = () => { const a = ri(3, 9), b = ri(11, 49) / 10, v = r6(a * b);
    return V("Une terrasse rectangulaire mesure " + M(a + U("m")) + " sur " + M(N(b) + U("m")) + ". Quelle est son aire (en m²) ?", v, M(a + " \\times " + N(b) + " = " + N(v)) + " m².", "aire", [], [TR(r6(2 * (a + b)), "C'est le périmètre.")]); };
  const commut = () => { const x = ri(11, 99) / 10, k = pk([["0{,}01", 0.01], ["0{,}1", 0.1], ["0{,}001", 0.001]]), v = r6(x * k[1]), left = R.rand() < 0.5;
    return V("Calcule : " + M(left ? k[0] + " \\times " + N(x) : N(x) + " \\times " + k[0]), v, M(k[0] + " \\times " + N(x) + " = " + N(x) + " \\times " + k[0] + " = " + N(v)) + " (multiplier par " + M(k[0]) + ", c'est diviser par " + N(Math.round(1 / k[1])) + ").", "commut", [], [TR(r6(x / k[1]), "Multiplier par " + k[0].replace("{,}", ",") + " rend plus petit.")]); };
  add("decmul", 1, [old("decmul", 1, ["calcul"]), old("decmul", 1, ["achat"]), old("decmul", 1, ["puissance10"]), aireSimple]);
  add("decmul", 2, [old("decmul", 2, ["aire", "tapis"]), old("decmul", 2, ["tissu", "fromage"]), old("decmul", 2, ["calcul"]), old("decmul", 2, ["erreur"]), decompose]);
  add("decmul", 3, [old("decmul", 3, ["carre"]), old("decmul", 3, ["petit"]), old("decmul", 3, ["grammes"]), commut]);
  T6.decmul = [["Calculer un produit (posé, décomposé, par 0,1 ou 0,01)", ["calcul", "puissance10", "petit", "erreur", "commut"]], ["Prix et quantités", ["achat", "tissu", "fromage", "grammes"]], ["Aires de rectangles et de carrés", ["aire", "tapis", "carre"]]];
  C6.decmul = ["Produit posé, prix, × 100, aire d'une terrasse", "Aire, prix au mètre ou au kilo, produit, erreur, 0,4 × 0,3", "Carré, petits décimaux, prix pour des grammes, 0,01 × 8,2"];

  /* ---------- decadd ---------- */
  add("decadd", 1, [old("decadd", 1, ["monnaie"]), old("decadd", 1, ["calcul"]), old("decadd", 1, ["complete"]), old("decadd", 2, ["ruban", "colis"])]);
  add("decadd", 2, [old("decadd", 2, ["ecart-*"]), old("decadd", 2, ["colis", "ruban", "bouteille"]), old("decadd", 2, ["calcul"]), old("decadd", 3, ["budget"])]);
  add("decadd", 3, [old("decadd", 3, ["budget"]), old("decadd", 3, ["enchainement"]), old("decadd", 3, ["temperature"]), old("decadd", 3, ["parenthese"])]);
  T6.decadd = [["Calcul posé, égalité à trou, enchaînement", ["calcul", "complete", "enchainement", "parenthese"]], ["Monnaie, budget", ["monnaie", "budget", "achats"]], ["Mesures (longueurs, masses, écarts, températures)", ["ecart-*", "colis", "ruban", "bouteille", "temperature", "relais", "randonnee"]]];
  C6.decadd = ["Monnaie, addition posée, égalité à trou, ruban", "Écart, masses et longueurs, calcul, budget", "Budget, enchaînement, température, parenthèses"];

  /* ---------- ordgr ---------- */
  add("ordgr", 1, [old("ordgr", 1, ["somme", "difference"]), old("ordgr", 1, ["arrondir"]), old("ordgr", 1, ["achats"]), old("ordgr", 2, ["produit"])]);
  add("ordgr", 2, [old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), old("ordgr", 2, ["essence"]), old("ordgr", 1, ["difference", "somme"])]);
  add("ordgr", 3, [old("ordgr", 3, ["fois-decimal"]), old("ordgr", 3, ["partage"]), old("ordgr", 3, ["quotient"]), old("ordgr", 2, ["verifier"]), old("ordgr", 1, ["difference"])]);
  T6.ordgr = [["Arrondir, estimer une somme ou une différence", ["somme", "difference", "arrondir"]], ["Estimer un produit, un quotient ; contrôler un calcul", ["produit", "fois-decimal", "quotient", "verifier"]], ["Problèmes (prix, partage)", ["achats", "essence", "partage"]]];
  C6.ordgr = ["Somme, arrondir, achats, produit", "Contrôler, produit, essence, différence", "Facteur proche de 1, partage, quotient, contrôler, différence"];

  /* ---------- utemps (6e française : jamais de trajet propre à la Suisse) ---------- */
  add("utemps", 1, [old("utemps", 1, ["match", "train", "car", "course"]), old("utemps", 1, ["rando", "jeu", "musique"]), old("utemps", 1, ["cuisine", "film", "video"]), old("utemps", 2, ["gps", "batterie"])]);
  add("utemps", 2, [old("utemps", 2, ["conv", "conv-s"]), old("utemps", 2, ["erreur"]), old("utemps", 2, ["batterie", "appli", "trajet"]), old("utemps", 2, ["natation", "concert", "gps"])]);
  add("utemps", 3, [old("utemps", 3, ["hms"]), old("utemps", 3, ["serie", "rando"]), old("utemps", 3, ["train", "car", "avion"]), old("utemps", 3, ["marathon", "film", "concert"])]);
  T6.utemps = [["Convertir entre heures, minutes et secondes", ["musique", "video", "film", "rando", "concert", "hms", "marathon", "jeu"]], ["Écriture décimale d'une durée (0,5 h = 30 min)", ["gps", "erreur", "conv", "conv-s", "batterie", "serie", "appli", "natation"]], ["Durées et horaires (somme de durées, durée d'un trajet)", ["train", "cuisine", "match", "car", "course", "avion", "trajet"]]];
  C6.utemps = ["Durées en minutes ou en secondes, durée totale, écriture décimale", "Écriture décimale d'une durée, erreur, conversions, trajet", "Secondes en h min s, durée en heures décimales, horaires de trajet, conversions"];

  /* ---------- volpave (6e : cm³, assemblages de cubes, pavé) ---------- */
  const couches = () => { const a = ri(3, 6), b = ri(2, 5), c = ri(2, 4);
    return V("Un assemblage de cubes de 1 cm d'arête forme " + c + " couches ; chaque couche compte " + a + " rangées de " + b + " cubes. Quel est son volume (en cm³) ?", a * b * c, "Une couche : " + M(a + " \\times " + b + " = " + a * b) + " cubes ; " + M(a * b + " \\times " + c + " = " + a * b * c) + " cubes de 1 cm³.", "cubes", [GR("Cubes dans une couche ?", a * b, M(a * b) + ".")], [TR(a * b, "Il y a " + c + " couches."), TR(a + b + c, "On multiplie : couches × rangées × cubes par rangée.")]); };
  const cubeArete = () => { const c = ri(3, 9), v = c * c * c;
    return V("Calcule le volume d'un cube de " + M(N(c) + U("cm")) + " d'arête (en cm³).", v, M(N(c) + " \\times " + N(c) + " \\times " + N(c) + " = " + N(v)) + " cm³.", "cube-arete", [], [TR(r6(c * c), "Un volume a trois dimensions."), TR(r6(3 * c), "On multiplie, on n'additionne pas."), TR(r6(6 * c * c), "C'est l'aire des six faces.")]); };
  const cmpPave = (lv) => () => { const A = [ri(3, 8), ri(2, 6), ri(2, 9)], B = [ri(3, 8), ri(2, 6), ri(2, 9)], va = A[0] * A[1] * A[2], vb = B[0] * B[1] * B[2]; if (va === vb) return null; const v = lv === 1 ? Math.max(va, vb) : Math.abs(va - vb);
    return V("Le pavé A mesure " + A.join(" cm × ") + " cm et le pavé B " + B.join(" cm × ") + " cm. " + (lv === 1 ? "Quel est le plus grand des deux volumes (en cm³) ?" : "Quelle est la différence entre leurs volumes (en cm³) ?"), v, "A : " + M(A.join(" \\times ") + " = " + va) + " cm³ ; B : " + M(B.join(" \\times ") + " = " + vb) + " cm³.", lv === 1 ? "comparer-simple" : "comparer", [GR("Volume de A (cm³) ?", va, M(va) + " cm³.")], [TR(lv === 1 ? Math.min(va, vb) : Math.max(va, vb), lv === 1 ? "On demande le PLUS GRAND volume." : "On demande la différence.")]); };
  const cubesDans = () => { const c = ri(3, 6);
    return V("Combien de petits cubes de 1 cm d'arête faut-il pour construire un grand cube plein de " + c + " cm d'arête ?", c ** 3, M(c + " \\times " + c + " \\times " + c + " = " + c ** 3) + " petits cubes.", "cubes-dans", [], [TR(c * c, "Il y a " + c + " couches de " + c * c + " cubes."), TR(6 * c * c, "C'est le nombre de faces de petits cubes visibles, pas le volume.")]); };
  const escalier = () => { const n = ri(3, 6), p = ri(2, 4), v = (p * n * (n + 1)) / 2;
    return V("Un escalier est fait de cubes de 1 cm d'arête : la 1re marche a 1 cube de haut, la 2e 2 cubes, …, la " + n + "e " + n + " cubes ; chaque colonne a une profondeur de " + p + " cubes. Quel est son volume (en cm³) ?", v, "Vu de face : " + M("1 + 2 + \\ldots + " + n + " = " + (n * (n + 1)) / 2) + " cubes ; profondeur " + p + " : " + M(v) + " cm³.", "escalier", [GR("Nombre de cubes vus de face ?", (n * (n + 1)) / 2, M((n * (n + 1)) / 2) + ".")], [TR((n * (n + 1)) / 2, "Il faut tenir compte de la profondeur (" + p + " cubes)."), TR(n * n * p, "Les marches n'ont pas toutes la même hauteur.")]); };
  const hauteur = () => { const a = ri(3, 8), b = ri(2, 6), h = ri(2, 9), V0 = a * b * h;
    return V("Un pavé a un volume de " + M(V0 + U("cm") + "^3") + " ; sa base est un rectangle de " + a + " cm sur " + b + " cm. Quelle est sa hauteur (en cm) ?", h, "Base : " + M(a + " \\times " + b + " = " + a * b) + " cm² ; hauteur " + M(V0 + " \\div " + a * b + " = " + h) + " cm.", "hauteur", [GR("Aire de la base (cm²) ?", a * b, M(a * b) + " cm².")], [TR(V0 / a, "Divise par l'aire de la base (" + a + " × " + b + ")."), TR(V0 - a - b, "On divise le volume par l'aire de la base.")]); };
  const boiteCubes = () => { const c = pk([2, 3]), a = c * ri(3, 6), b = c * ri(2, 4), h = c * ri(2, 3), n = (a / c) * (b / c) * (h / c);
    return V("Une boîte en forme de pavé mesure " + a + " cm × " + b + " cm × " + h + " cm. Combien de cubes de " + c + " cm d'arête peut-on y ranger, au maximum ?", n, "Dans chaque direction : " + M(a / c + " \\times " + b / c + " \\times " + h / c + " = " + n) + " cubes.", "boite-cubes", [GR("Combien de cubes sur la longueur ?", a / c, M(a / c) + ".")], [TR(a * b * h, "Les cubes ont " + c + " cm d'arête, pas 1 cm."), TR((a * b * h) / c, "Un cube de " + c + " cm a un volume de " + c ** 3 + " cm³.")]); };
  add("volpave", 1, [gen("volpave", 1, "pave"), couches, cubeArete, cmpPave(1)]);
  add("volpave", 2, [cubesDans, escalier, cmpPave(2), cubeArete, gen("volpave", 1, "pave")]);
  add("volpave", 3, [hauteur, boiteCubes, escalier, cmpPave(2)]);
  T6.volpave = [["Volume d'un assemblage de cubes (cm³)", ["cubes", "cubes-dans", "escalier"]], ["Volume du pavé et du cube", ["pave", "cube-arete", "hauteur"]], ["Comparer des volumes, ranger des cubes", ["comparer*", "boite-cubes"]]];
  C6.volpave = ["Volume d'un pavé, couches de cubes, cube, comparer", "Cubes dans un cube, escalier, différence de volumes, cube, pavé", "Hauteur d'un pavé, cubes dans une boîte, escalier, comparer"];

  /* ---------- disque (6e : périmètre avec π ≈ 3,14, rayon, diamètre, corde ; cercle et disque comme ensembles de points ; pas d'aire du disque) ---------- */
  const PI = 3.14;
  const perimR = (lv) => () => { const r = lv === 1 ? ri(2, 9) : ri(11, 45) / 2, isD = R.rand() < 0.5, d = r6(2 * r), v = r6(PI * d);
    return V("Calcule le périmètre d'un cercle de " + (isD ? "diamètre " + M(N(d) + U("cm")) : "rayon " + M(N(r) + U("cm"))) + ", avec " + M("\\pi \\approx 3{,}14") + " (en cm).", v, M("P = \\pi \\times D \\approx 3{,}14 \\times " + N(d) + " = " + N(v)) + " cm.", "perim-rayon", isD ? [] : [GR("Diamètre (cm) ?", d, M(N(d)) + " cm.")], [TR(r6(PI * r), "P = π × D, et le diamètre est le DOUBLE du rayon."), TR(r6(PI * r * r), "C'est une aire ; on demande le périmètre."), TR(r6(PI * 4 * r), "P = 2 × π × R.")]); };
  const rayonDiam = () => { const d = ri(5, 29), half = R.rand() < 0.5;
    return V(half ? "Le diamètre d'un cercle mesure " + d + " cm. Combien mesure son rayon (en cm) ?" : "Le rayon d'un cercle mesure " + M(N(d / 2) + U("cm")) + ". Combien mesure la plus longue corde de ce cercle (en cm) ?", half ? d / 2 : d, half ? "Le rayon est la moitié du diamètre : " + M(N(d / 2)) + " cm." : "La plus longue corde est un diamètre, le double du rayon : " + M(d) + " cm.", half ? "diametre" : "corde", [], [TR(half ? 2 * d : d / 2, half ? "Rayon = diamètre ÷ 2." : "Diamètre = 2 × rayon.")]); };
  const appartient = () => { const r = ri(2, 6), d = pk([r, r, r - 1, r + 1, r - 0.5]), inC = d === r;
    return choose("Le cercle " + M("\\mathcal{C}") + " a pour centre " + M("O") + " et pour rayon " + r + " cm. On sait que " + M("OA = " + N(d) + U("cm")) + ". Où se trouve le point " + M("A") + " ?", [["Sur le cercle", inC, "OA = " + r + " cm exactement ?"], ["À l'intérieur du disque, pas sur le cercle", d < r, "Compare OA au rayon."], ["À l'extérieur du disque", d > r, "Compare OA au rayon."]], inC ? "OA est égal au rayon : A est sur le cercle." : d < r ? "OA est inférieur au rayon : A est dans le disque, pas sur le cercle." : "OA est supérieur au rayon : A est hors du disque.", "appartient"); };
  const disquePts = () => { const r = ri(3, 6), L = [r - 0.5, r, r + 0.2, 1, r + 1, r - 2].map(r6), v = L.filter((x) => x <= r).length;
    return V("Le disque " + M("\\mathcal{D}") + " a pour centre " + M("O") + " et pour rayon " + r + " cm. On connaît : " + L.map((x, i) => M("O" + "ABCDEF"[i] + " = " + N(x) + U("cm"))).join(" ; ") + ". Combien de ces points appartiennent au disque ?", v, "Un point appartient au disque si sa distance à " + M("O") + " est inférieure ou égale à " + r + " cm : " + v + " points (celui à exactement " + r + " cm compris).", "disque-points", [], [TR(v - 1, "Un point du cercle (distance égale au rayon) appartient au disque."), TR(v + 1, "Une distance plus grande que le rayon : hors du disque.")]); };
  const roue = () => { const d = pk([50, 60, 70, 40, 65]), v = r6((PI * d) / 100);
    return V("Une roue de vélo a un diamètre de " + d + " cm. Quelle distance parcourt-elle en un tour (en m), avec " + M("\\pi \\approx 3{,}14") + " ?", v, M("3{,}14 \\times " + d + " = " + N(r6(PI * d))) + " cm, soit " + M(N(v)) + " m.", "roue", [GR("En cm ?", r6(PI * d), M(N(r6(PI * d))) + " cm.", 0.01)], [TR(r6(PI * d), "Réponse en mètres : 1 m = 100 cm."), TR(r6((PI * d) / 200), "En un tour, la roue parcourt π × D.")]); };
  const diamFromP = () => { const d = ri(3, 25), P = r6(PI * d);
    return V("Un cercle a un périmètre de " + M(N(P) + U("cm")) + " (avec " + M("\\pi \\approx 3{,}14") + "). Quel est son diamètre (en cm) ?", d, M("D = P \\div 3{,}14 = " + N(P) + " \\div 3{,}14 = " + d) + " cm.", "diametre-p", [], [TR(d / 2, "C'est le rayon ; on demande le diamètre."), TR(r6(P * PI), "On divise par π.")]); };
  const toursRoue = () => { const d = pk([50, 60, 40]), D = pk([100, 200, 50]), c = r6(PI * d), n = Math.floor((D * 100) / c);
    return V("Une roue de " + d + " cm de diamètre roule sur " + D + " m. Combien de tours complets fait-elle (avec " + M("\\pi \\approx 3{,}14") + ") ?", n, "Un tour : " + M("3{,}14 \\times " + d + " = " + N(c)) + " cm ; " + M(D * 100 + " \\div " + N(c) + " \\approx " + N(+((D * 100) / c).toFixed(2))) + " : " + M(n) + " tours complets.", "tours-roue", [GR("Longueur d'un tour (cm) ?", c, M(N(c)) + " cm.", 0.01)], [TR(n + 1, "Le dernier tour n'est pas complet."), TR(Math.floor(D / c), "Convertis " + D + " m en cm.")]); };
  const chevre = () => { const c = pk([4, 5, 6, 8, 10]), v = r6(2 * PI * c);
    return V("Une chèvre est attachée à un piquet par une corde de " + c + " m. Elle broute toute l'herbe qu'elle peut atteindre. Quelle est la longueur du bord de la zone broutée (en m), avec " + M("\\pi \\approx 3{,}14") + " ?", v, "La zone est un disque de rayon " + c + " m ; son bord est un cercle : " + M("2 \\times 3{,}14 \\times " + c + " = " + N(v)) + " m.", "chevre", [GR("Diamètre de la zone (m) ?", 2 * c, M(2 * c) + " m.")], [TR(r6(PI * c), "La corde est un RAYON : D = 2 × " + c + "."), TR(r6(PI * c * c), "On demande la longueur du bord, pas l'aire.")]); };
  const couronne = () => { const r1 = ri(2, 4), r2 = r1 + ri(2, 3), L = [r1 - 1, r1 + 0.5, r2, r2 + 1, (r1 + r2) / 2, r1].map(r6), v = L.filter((x) => x > r1 && x <= r2).length;
    return V("Deux cercles ont le même centre " + M("O") + " et des rayons de " + r1 + " cm et " + r2 + " cm. Distances à " + M("O") + " : " + L.map((x, i) => M("O" + "ABCDEF"[i] + " = " + N(x))).join(" ; ") + " (en cm). Combien de ces points sont dans le grand disque mais pas dans le petit ?", v, "Il faut une distance plus grande que " + r1 + " cm et au plus " + r2 + " cm : " + v + " points.", "couronne", [], [TR(v + 1, "Un point à exactement " + r1 + " cm est dans le petit disque."), TR(v - 1, "Un point à exactement " + r2 + " cm est dans le grand disque.")]); };
  const rayons = () => { const D = pk([12, 18, 24, 30, 36]), k = pk([[2, "la moitié"], [3, "le tiers"]]), r = D / k[0];
    return V("Le rayon du cercle " + M("\\mathcal{C}_1") + " est " + k[1] + " du diamètre du cercle " + M("\\mathcal{C}_2") + ", qui mesure " + D + " cm. Quel est le diamètre de " + M("\\mathcal{C}_1") + " (en cm) ?", 2 * r, "Rayon de " + M("\\mathcal{C}_1") + " : " + M(D + " \\div " + k[0] + " = " + r) + " cm ; diamètre : " + M("2 \\times " + r + " = " + 2 * r) + " cm.", "rayons", [GR("Rayon de " + M("\\mathcal{C}_1") + " (cm) ?", r, M(r) + " cm.")], [TR(r, "C'est le rayon ; on demande le diamètre."), TR(D, "Le rayon de C₁ est " + k[1] + " de " + D + " cm.")]); };
  add("disque", 1, [roue, rayonDiam, appartient, perimR(1)]);
  add("disque", 2, [roue, rayonDiam, disquePts, diamFromP]);
  add("disque", 3, [toursRoue, chevre, couronne, rayons, perimR(3)]);
  T6.disque = [["Périmètre d'un cercle (π ≈ 3,14)", ["perim-*", "roue", "diametre-p", "tours-roue", "chevre"]], ["Rayon, diamètre, corde", ["diametre", "corde", "rayons"]], ["Cercle et disque comme ensembles de points", ["appartient", "disque-points", "couronne"]]];
  C6.disque = ["Périmètre, rayon et diamètre, point sur le cercle", "Tour de roue, plus longue corde, points du disque, diamètre à partir du périmètre", "Nombre de tours, chèvre, entre deux cercles, périmètre"];

  /* ---------- angtype (6e : vocabulaire, adjacents, supplémentaires, opposés par le sommet, bissectrice) ---------- */
  const adjacentSec = () => { const a = ri(25, 85);
    return V("Deux droites sécantes forment un angle de " + M(a + "°") + ". Combien mesure un angle qui lui est adjacent (en degrés) ?", 180 - a, "Deux angles adjacents formés par deux droites sécantes sont supplémentaires : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".", "adjacent", [], [TR(a, "L'angle OPPOSÉ par le sommet a la même mesure ; l'angle adjacent est supplémentaire."), TR(90 - a, "Supplémentaires : la somme vaut 180°.")].filter((t) => t.v > 0)); };
  const bissec = (lv) => () => { if (lv === 2) { const a = 2 * ri(26, 84); return V("On trace la bissectrice d'un angle de " + M(a + "°") + ". Combien mesure chacun des deux angles obtenus (en degrés) ?", a / 2, "La bissectrice partage l'angle en deux angles adjacents égaux : " + M(a + "° \\div 2 = " + a / 2 + "°") + ".", "bissectrice", [], [TR(180 - a, "La bissectrice partage l'angle en DEUX.")]); }
    const z = ri(18, 75) + pk([0, 0.5]); return V(M("[Oz)") + " est la bissectrice de l'angle " + M("\\widehat{xOy}") + " et " + M("\\widehat{xOz} = " + N(z) + "°") + ". Combien mesure " + M("\\widehat{xOy}") + " (en degrés) ?", r6(2 * z), M("\\widehat{xOy} = 2 \\times \\widehat{xOz} = " + N(r6(2 * z)) + "°") + ".", "bissectrice2", [], [TR(z / 2, "xOz est la MOITIÉ de xOy."), TR(r6(180 - z), "La bissectrice partage xOy en deux angles égaux.")]); };
  const quatre = () => { const a = ri(25, 85);
    return V("Deux droites sécantes forment quatre angles. L'un d'eux mesure " + M(a + "°") + ". Combien mesure le plus grand des quatre angles (en degrés) ?", 180 - a, "Les angles opposés par le sommet ont la même mesure ; deux angles adjacents sont supplémentaires : " + M(a + "°") + ", " + M(180 - a + "°") + ", " + M(a + "°") + ", " + M(180 - a + "°") + ".", "quatre-angles", [], [TR(360 - a, "Chaque angle est inférieur à 180°."), TR(a, "C'est le plus petit.")]); };
  const supRel = () => { const k = pk([2, 3, 4, 5]), b = 180 / (k + 1); if (!Number.isInteger(b)) return null;
    return V("Les angles " + M("\\widehat{AOB}") + " et " + M("\\widehat{BOC}") + " sont adjacents et supplémentaires, et " + M("\\widehat{AOB}") + " mesure " + k + " fois " + M("\\widehat{BOC}") + ". Combien mesure " + M("\\widehat{AOB}") + " (en degrés) ?", k * b, M("\\widehat{AOB} + \\widehat{BOC} = 180°") + " : " + (k + 1) + " parts égales, " + M("\\widehat{BOC} = " + b + "°") + ", " + M("\\widehat{AOB} = " + k * b + "°") + ".", "sup-relation", [GR(M("\\widehat{BOC}") + " ?", b, M(b + "°") + ".")], [TR(b, "C'est BOC."), TR((90 / (k + 1)) * k, "Supplémentaires : 180°, pas 90°.")]); };
  const horloge = () => { const h = ri(1, 6);
    return V("Quel angle (le plus petit) forment les deux aiguilles d'une horloge à " + h + " h pile (en degrés) ?", 30 * h, "Le cadran (360°) est partagé en 12 heures de " + M("30°") + " : " + M(h + " \\times 30° = " + 30 * h + "°") + ".", "horloge", [GR("Angle entre deux chiffres consécutifs du cadran ?", 30, M("360° \\div 12 = 30°") + ".")], [TR(6 * h, "Entre deux heures il y a 30°, pas 6°."), TR(360 - 30 * h, "On demande le plus petit angle.")].filter((t) => t.v !== 30 * h)); };
  add("angtype", 1, [gen("angtype", 1, "plat-partage"), adjacentSec, gen("angtype", 3, "types"), quatre]);
  add("angtype", 2, [gen("angtype", 2, "tour"), bissec(2), quatre, gen("angtype", 3, "types")]);
  add("angtype", 3, [bissec(3), horloge, supRel, gen("angtype", 3, "types")]);
  T6.angtype = [["Types d'angles (aigu, obtus, droit, plat, plein)", ["types", "horloge"]], ["Angles adjacents, supplémentaires, opposés par le sommet", ["adjacent", "quatre-angles", "sup-relation"]], ["Partager un angle (bissectrice, angle plat, tour complet)", ["plat-partage", "tour", "bissectrice*"]]];
  C6.angtype = ["Angle plat partagé, angle adjacent, types d'angles, droites sécantes", "Tour complet, bissectrice, droites sécantes, types d'angles", "Bissectrice, horloge, supplémentaires, types d'angles"];

  /* ---------- fracconv (6e : fraction, décimal, pourcentage ; pas d'évolutions successives ni de produit de fractions) ---------- */
  const mixteDec = () => { const e = ri(1, 9), [n, d] = pk([[1, 4], [3, 4], [1, 2], [1, 5], [3, 5], [7, 10], [1, 8], [3, 8], [9, 20]]), v = r6(e + n / d);
    return V("Écris le nombre mixte " + M(e + " + " + Fr(n, d)) + " sous forme d'un nombre décimal.", v, M(Fr(n, d) + " = " + N(n / d)) + ", donc " + M(e + " + " + Fr(n, d) + " = " + N(v)) + ".", "mixte-dec", [], [TR(r6(e + n / 10), n + "/" + d + " n'est pas 0," + n + "."), TR(r6(e * n / d), "C'est une SOMME : " + e + " + …")]); };
  const quotDec = () => { const [n, d] = pk([[11, 8], [7, 8], [9, 16], [13, 20], [17, 25], [5, 16], [21, 8], [3, 40]]);
    return V("Écris " + M(Fr(n, d)) + " sous forme d'un nombre décimal (division posée).", r6(n / d), M(n + " \\div " + d + " = " + N(r6(n / d))) + ".", "f2d3", [], [TR(r6(d / n), "C'est " + n + " ÷ " + d + "."), TR(+(n + "." + d), "Une fraction n'est pas « numérateur virgule dénominateur ».")]); };
  const f2p3 = () => { const [n, d] = pk([[3, 25], [7, 20], [9, 50], [13, 25], [17, 20], [3, 5], [11, 50], [1, 25]]), v = (n * 100) / d;
    return V("Écris " + M(Fr(n, d)) + " sous forme de pourcentage. (donne seulement le nombre)", v, M(Fr(n, d) + " = " + Fr(v, 100) + " = " + v + "\\,\\%") + " (on multiplie par " + 100 / d + ").", "f2p3", [GR("Par combien multiplier " + d + " pour obtenir 100 ?", 100 / d, M(100 / d) + ".")], [TR(n, "Écris d'abord la fraction sur 100."), TR(r6(n / d), "C'est l'écriture décimale ; on demande le pourcentage.")]); };
  const compare3 = () => { const a = ri(11, 19) / 20, b = r6(Math.round(a * 100 + pk([-3, 3, 4, -4])) / 100), c = Math.round(a * 100) + pk([-2, 2, 6, -6]), L = [[M(Fr(Math.round(a * 20), 20)), a], [M(N(b)), b], [M(c + "\\,\\%"), c / 100]]; const vs = L.map((x) => x[1]); if (new Set(vs).size < 3) return null; const mx = Math.max(...vs);
    return V("Quel est le plus grand de ces nombres : " + sh(L).map((x) => x[0]).join(" ; ") + " ? Donne-le en nombre décimal.", mx, "En décimal : " + L.map((x) => M(N(x[1]))).join(" ; ") + " : le plus grand est " + M(N(mx)) + ".", "compare3", [], [TR(Math.min(...vs), "On demande le PLUS GRAND."), TR(c, "Écris le pourcentage en nombre décimal (" + c + " % = " + N(c / 100).replace("{,}", ",") + ").")]); };
  add("fracconv", 1, [old("fracconv", 1, ["test", "sport", "billes"]), old("fracconv", 1, ["f2d"]), old("fracconv", 1, ["p2d"]), old("fracconv", 1, ["d2f"])]);
  add("fracconv", 2, [old("fracconv", 2, ["p2f"]), old("fracconv", 2, ["compare"]), old("fracconv", 2, ["f2p"]), mixteDec]);
  add("fracconv", 3, [mixteDec, f2p3, compare3, quotDec]);
  T6.fracconv = [["Fraction ↔ nombre décimal (nombre mixte, quotient)", ["f2d*", "d2f", "mixte-dec"]], ["Pourcentage ↔ fraction ↔ décimal", ["p2d", "p2f", "f2p*"]], ["Comparer des écritures ; proportion en situation", ["test", "sport", "billes", "compare*"]]];
  C6.fracconv = ["Proportion en situation, fraction en décimal, pourcentage en décimal, décimal en fraction", "Pourcentage en fraction, comparer, fraction en pourcentage, nombre mixte", "Nombre mixte, fraction en pourcentage, comparer trois écritures, quotient décimal"];


  /* =================== 03.12 soir (suite) : notions de 6e écrites le 25.11 (fr_fin.js, fr_college.js) au standard =================== */
  /* forme d'un générateur à contexte, choisie par le texte de l'énoncé (re), renommée (ctx) : copie */
  const pickRe = (id, lv, re, ctx, no) => () => { for (let t = 0; t < 60; t++) { let q = null; try { q = GEN[id](lv); } catch (e) { q = null; } if (q && ok6(q) && re.test(String(q.q)) && (!no || !no.test(String(q.q)))) return Object.assign({}, q, { ctx }); } return null; };
  const D6 = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");

  /* ---------- symax : symétrie axiale ---------- */
  const distAxe = (lv) => () => { const d = ri(12, 58) / 10;
    if (lv === 1) return V("Le point " + M("A") + " est à " + M(N(d) + U("cm")) + " de la droite " + M("(d)") + ". " + M("A'") + " est son symétrique par rapport à " + M("(d)") + ". Combien mesure " + M("AA'") + " (en cm) ?", r6(2 * d), M("(d)") + " est la médiatrice de " + M("[AA']") + " : " + M("AA' = 2 \\times " + N(d) + " = " + N(r6(2 * d))) + " cm.", "distance-axe", [], [TR(d, "C'est la distance de A à l'axe ; A' est aussi loin de l'autre côté.")]);
    return V("Un point " + M("A") + " et son symétrique " + M("A'") + " par rapport à la droite " + M("(d)") + " sont à " + M(N(r6(2 * d)) + U("cm")) + " l'un de l'autre. À quelle distance de " + M("(d)") + " se trouve " + M("A") + " (en cm) ?", d, M("(d)") + " passe par le milieu de " + M("[AA']") + " : " + M(N(r6(2 * d)) + " \\div 2 = " + N(d)) + " cm.", "distance-axe2", [], [TR(r6(2 * d), "C'est la distance AA' ; l'axe est au milieu."), TR(r6(4 * d), "On partage AA' en deux.")]); };
  const moitieInv = () => { const a = ri(21, 49) / 10, b = ri(21, 49) / 10, c = ri(21, 49) / 10, P = r6(2 * (a + b + c));
    return V("Une figure est symétrique par rapport à la droite " + M("(d)") + " ; son périmètre est de " + M(N(P) + U("cm")) + ". On n'en dessine que la moitié : un polygone dont un côté est posé sur " + M("(d)") + " ; deux de ses autres côtés mesurent " + M(N(a) + U("cm")) + " et " + M(N(b) + U("cm")) + ". Combien mesure le dernier côté (ni sur l'axe, ni donné) (en cm) ?", c,
      "Le contour de la figure entière est formé deux fois des trois côtés extérieurs : " + M(N(P) + " \\div 2 = " + N(r6(P / 2))) + " cm ; " + M(N(r6(P / 2)) + " - " + N(a) + " - " + N(b) + " = " + N(c)) + " cm.", "moitie-inverse", [GR("Somme des trois côtés extérieurs d'une moitié (en cm) ?", r6(P / 2), M(N(r6(P / 2))) + " cm.")], [TR(r6(P - a - b), "Le périmètre compte DEUX fois chaque côté extérieur : divise d'abord par 2.")]); };
  add("symax", 1, [old("symax", 1, ["axes-*"]), old("symax", 1, ["conserve-longueur", "conserve-angle"]), old("symax", 1, ["quadrillage-*"]), distAxe(1)]);
  add("symax", 2, [old("symax", 2, ["droite-graduee"]), old("symax", 2, ["moitie-perimetre"]), old("symax", 2, ["isocele-axe"]), distAxe(2), old("symax", 1, ["axes-hexagone", "axes-octogone", "axes-pentagone", "axes-losange"])]);
  add("symax", 3, [old("symax", 3, ["completer-cases"]), old("symax", 3, ["recoller-rectangle"]), old("symax", 3, ["deux-axes"]), moitieInv]);
  T6.symax = [["Axes de symétrie d'une figure (compter, compléter)", ["axes-*", "completer-cases"]], ["La symétrie conserve longueurs et angles", ["conserve-*", "moitie-*", "recoller-rectangle", "isocele-axe"]], ["Symétrique d'un point (quadrillage, droite graduée, distance à l'axe)", ["quadrillage-*", "droite-graduee", "deux-axes", "distance-axe*"]]];
  C6.symax = ["Axes d'une figure, longueurs et angles conservés, quadrillage, distance à l'axe", "Droite graduée, moitié de figure, triangle isocèle, distance à l'axe, axes des polygones réguliers", "Compléter une figure, rectangle recollé, deux axes, côté manquant d'une moitié"];

  /* ---------- mediatrice ---------- */
  const isoSommet = () => { const m = pk([36, 44, 52, 64, 76, 82, 96, 104, 112, 128]), t = (180 - m) / 2;
    return V("Le point " + M("M") + " est sur la médiatrice du segment " + M("[AB]") + " (et pas sur " + M("[AB]") + "). L'angle " + M("\\widehat{AMB}") + " mesure " + M(m + "°") + ". Quelle est la mesure de l'angle " + M("\\widehat{MAB}") + " (en degrés) ?", t, M("MA = MB") + " : le triangle " + M("MAB") + " est isocèle en " + M("M") + ", ses angles à la base sont égaux : " + M("(180° - " + m + "°) \\div 2 = " + t + "°") + ".", "isocele-sommet", [GR("Somme des deux angles à la base ?", 180 - m, M("180 - " + m + " = " + (180 - m)) + "°.")], [TR(180 - m, "Les DEUX angles à la base se partagent " + (180 - m) + "°."), TR(m / 2, "On partage 180° − " + m + "°, pas " + m + "°.")]); };
  add("mediatrice", 1, [old("mediatrice", 1, ["milieu"]), old("mediatrice", 1, ["perimetre"]), old("mediatrice", 1, ["somme"]), old("mediatrice", 2, ["circonscrit-*"])]);
  add("mediatrice", 2, [old("mediatrice", 2, ["droite-graduee"]), old("mediatrice", 2, ["isocele-angle"]), old("mediatrice", 2, ["circonscrit-*"]), old("mediatrice", 3, ["perimetre-inverse"])]);
  add("mediatrice", 3, [old("mediatrice", 3, ["perimetre-inverse"]), old("mediatrice", 3, ["cerf-volant"]), old("mediatrice", 3, ["graduee-inverse"]), isoSommet]);
  T6.mediatrice = [["Médiatrice et milieu (droite graduée)", ["milieu", "droite-graduee", "graduee-inverse"]], ["Équidistance : MA = MB (longueurs, périmètres)", ["perimetre", "somme", "perimetre-inverse", "cerf-volant"]], ["Triangle isocèle, cercle circonscrit", ["isocele-*", "circonscrit-*"]]];
  C6.mediatrice = ["Milieu, périmètre, MA + MB, centre du cercle circonscrit", "Droite graduée, triangle isocèle, cercle circonscrit, périmètre", "Périmètre, cerf-volant, retrouver B, angle au sommet"];

  /* ---------- echelle6 ---------- */
  add("echelle6", 1, [old("echelle6", 1, ["plan-*"]), old("echelle6", 1, ["carte-*"]), old("echelle6", 1, ["maquette-*"]), old("echelle6", 2, ["reel-plan-*"])]);
  add("echelle6", 2, [old("echelle6", 2, ["carte-km"]), old("echelle6", 2, ["reel-plan-*"]), old("echelle6", 2, ["trouver-echelle-*"]), old("echelle6", 3, ["perimetre-*"])]);
  add("echelle6", 3, [old("echelle6", 3, ["deux-cartes"]), old("echelle6", 3, ["deux-longueurs"]), old("echelle6", 3, ["perimetre-*"]), old("echelle6", 2, ["trouver-echelle-*"])]);
  T6.echelle6 = [["Du plan ou de la maquette à la réalité", ["plan-*", "maquette-*", "perimetre-*", "deux-longueurs"]], ["Carte : distance réelle (km)", ["carte-*", "deux-cartes"]], ["De la réalité au plan, trouver l'échelle", ["reel-plan-*", "trouver-echelle-*"]]];
  C6.echelle6 = ["Plan, carte, maquette, longueur à tracer", "Carte en km, longueur à tracer, trouver l'échelle, périmètre réel", "Deux cartes, deux longueurs, périmètre réel, trouver l'échelle"];

  /* ---------- proba6 ---------- */
  add("proba6", 1, [old("proba6", 1, ["sac"]), old("proba6", 1, ["de"]), old("proba6", 1, ["roue"]), old("proba6", 2, ["frequence-*"]), old("proba6", 2, ["retrouver-effectif"])]);
  add("proba6", 2, [old("proba6", 2, ["frequence-*"]), old("proba6", 2, ["retrouver-effectif"]), old("proba6", 2, ["lettres-*"]), old("proba6", 3, ["attendu"])]);
  add("proba6", 3, [old("proba6", 3, ["attendu"]), old("proba6", 3, ["comparer-sacs"]), old("proba6", 3, ["ajouter-*"]), old("proba6", 2, ["lettres-*"])]);
  T6.proba6 = [["Probabilité dans une situation d'équiprobabilité", ["sac", "de", "roue", "lettres-*"]], ["Fréquence d'une expérience répétée, nombre attendu", ["frequence-*", "attendu"]], ["Raisonner sur une urne (comparer, retrouver un effectif, modifier)", ["retrouver-effectif", "comparer-sacs", "ajouter-*"]]];
  C6.proba6 = ["Sac, dé, roue, fréquence, retrouver un effectif", "Fréquence, retrouver un effectif, lettres d'un mot, nombre attendu", "Nombre attendu, comparer deux sacs, ajouter des boules, lettres d'un mot"];

  /* ---------- motifs (6e : pas de formule en n, notion de 5e ; schémas, étape donnée, numéro d'étape) ---------- */
  const SEQ6 = [["On construit une rangée de maisons collées avec des allumettes", "allumettes", "maison", "maisons", 5, 1], ["On aligne des carrés collés, faits d'allumettes", "allumettes", "carré", "carrés", 3, 1],
    ["Des tables carrées sont placées bout à bout ; on met une chaise à chaque côté libre", "chaises", "table", "tables", 2, 2], ["On aligne des triangles collés, faits d'allumettes", "allumettes", "triangle", "triangles", 2, 1], ["On fabrique un collier : un fermoir de 4 perles, puis des motifs de 3 perles", "perles", "motif", "motifs", 3, 4]];
  const sq = (S, n) => S[4] * n + S[5];
  const sqTxt = (S) => S[0] + " : 1 " + S[2] + " → " + sq(S, 1) + " " + S[1] + " ; 2 " + S[3] + " → " + sq(S, 2) + " ; 3 " + S[3] + " → " + sq(S, 3) + ". ";
  const suite6 = (lv) => () => { const S = pk(SEQ6);
    if (lv === 1) { const n = pk([5, 6]); return V(sqTxt(S) + "Combien " + (S[1][0] === "a" ? "d'" : "de ") + S[1] + " faut-il pour " + n + " " + S[3] + " ?", sq(S, n), "On ajoute " + S[4] + " " + S[1] + " à chaque " + S[2] + " : " + M(sq(S, 3) + " + " + (n - 3) + " \\times " + S[4] + " = " + sq(S, n)) + ".", "suite-proche", [GR("Combien en ajoute-t-on à chaque " + S[2] + " ?", S[4], M(sq(S, 2) + " - " + sq(S, 1) + " = " + S[4]) + ".")], [TR(sq(S, 1) * n, "Le motif n'est pas proportionnel : on n'ajoute que " + S[4] + " à chaque fois.")]); }
    if (lv === 2) { const n = ri(20, 30); return V(sqTxt(S) + "Combien " + (S[1][0] === "a" ? "d'" : "de ") + S[1] + " faut-il pour " + n + " " + S[3] + " ?", sq(S, n), "1 " + S[2] + " : " + sq(S, 1) + ", puis " + (n - 1) + " ajouts de " + S[4] + " : " + M(sq(S, 1) + " + " + (n - 1) + " \\times " + S[4] + " = " + sq(S, n)) + ".", "suite-25", [GR("Combien d'ajouts de " + S[4] + " après le premier " + S[2] + " ?", n - 1, M(n - 1) + ".")], [TR(sq(S, 1) * n, "Le motif n'est pas proportionnel."), TR(sq(S, 1) + n * S[4], "De 1 à " + n + " " + S[3] + ", il y a " + (n - 1) + " ajouts.")]); }
    const X = ri(120, 260), n = Math.floor((X - S[5]) / S[4]); if (sq(S, n) === X) return null;
    return V(sqTxt(S) + "On dispose de " + X + " " + S[1] + ". Combien de " + S[3] + " peut-on construire au plus (une seule rangée) ?", n, "Avec " + n + " " + S[3] + " : " + M(sq(S, 1) + " + " + (n - 1) + " \\times " + S[4] + " = " + sq(S, n)) + " ; avec " + (n + 1) + " il en faudrait " + sq(S, n + 1) + ", trop.", "suite-max", [GR("Combien en faut-il pour " + n + " " + S[3] + " ?", sq(S, n), M(sq(S, n)) + ".")], [TR(n + 1, "Il en faudrait " + sq(S, n + 1) + " : il n'y en a pas assez."), TR(Math.floor(X / S[4]), "Retire d'abord ce qui ne change pas.")]); };
  const etape100 = () => { const S = pk(SEQ6), n = pk([50, 100, 200]);
    return V(sqTxt(S) + "Combien " + (S[1][0] === "a" ? "d'" : "de ") + S[1] + " faudrait-il pour " + n + " " + S[3] + " ?", sq(S, n), "Le premier " + S[2] + " en demande " + sq(S, 1) + ", chacun des " + (n - 1) + " suivants en ajoute " + S[4] + " : " + M(sq(S, 1) + " + " + (n - 1) + " \\times " + S[4] + " = " + N(sq(S, n))) + ".", "etape-100", [GR("Combien d'ajouts après le premier " + S[2] + " ?", n - 1, M(n - 1) + ".")], [TR(sq(S, 1) * n, "Le motif n'est pas proportionnel."), TR(S[4] * n, "Il manque ce qui ne change pas.")]); };
  const ecart = (lv) => () => { const S = pk(SEQ6);
    if (lv === 2) { const a = ri(8, 15), b = a + ri(3, 9); return V(sqTxt(S) + "Combien " + (S[1][0] === "a" ? "d'" : "de ") + S[1] + " de plus faut-il pour " + b + " " + S[3] + " que pour " + a + " " + S[3] + " ?", S[4] * (b - a), (b - a) + " " + S[3] + " de plus, " + S[4] + " " + S[1] + " chacun : " + M((b - a) + " \\times " + S[4] + " = " + S[4] * (b - a)) + ".", "ecart", [], [TR(sq(S, b - a), "On ajoute seulement " + S[4] + " par " + S[2] + " supplémentaire.")]); }
    const a = pk([3, 4, 5]), r = ri(4, 6), b0 = ri(1, 5), e1 = ri(6, 9), e2 = e1 + pk([4, 5, 10]), u1 = a * e1 + b0, u2 = a * e2 + b0, v = a + b0;
    return V("Dans une suite de motifs de jetons, on ajoute toujours le même nombre de jetons d'une étape à la suivante. Il faut " + u1 + " jetons à l'étape " + e1 + " et " + u2 + " jetons à l'étape " + e2 + ". Combien de jetons faut-il à l'étape 1 ?", v, "De l'étape " + e1 + " à l'étape " + e2 + " : " + (e2 - e1) + " ajouts pour " + M(u2 + " - " + u1 + " = " + (u2 - u1)) + " jetons, soit " + a + " par étape. Étape 1 : " + M(u1 + " - " + (e1 - 1) + " \\times " + a + " = " + v) + ".", "ecart-inverse", [GR("Jetons ajoutés à chaque étape ?", a, M((u2 - u1) + " \\div " + (e2 - e1) + " = " + a) + ".")], [TR(u1 - e1 * a, "De l'étape 1 à l'étape " + e1 + ", il y a " + (e1 - 1) + " ajouts."), TR(a, "C'est l'ajout ; on demande l'étape 1.")]); };
  const comparerMotifs = () => { const a1 = pk([3, 4, 5]), a2 = a1 - pk([1, 2]), b2 = ri(6, 12), b1 = ri(1, 3), n = Math.floor((b2 - b1) / (a1 - a2)) + 1; if (n < 3) return null; const u = (a, b, k) => a * k + b;
    return V("Motif A : " + u(a1, b1, 1) + ", " + u(a1, b1, 2) + ", " + u(a1, b1, 3) + " carreaux aux étapes 1, 2, 3 ; motif B : " + u(a2, b2, 1) + ", " + u(a2, b2, 2) + ", " + u(a2, b2, 3) + " carreaux. Chaque motif augmente toujours du même nombre. À partir de quelle étape le motif A a-t-il plus de carreaux que le motif B ?", n, "On poursuit : étape " + (n - 1) + " : A " + u(a1, b1, n - 1) + ", B " + u(a2, b2, n - 1) + " ; étape " + n + " : A " + u(a1, b1, n) + ", B " + u(a2, b2, n) + ". C'est l'étape " + n + ".", "comparer-motifs", [GR("Ajout du motif A à chaque étape ?", a1, M(a1) + "."), GR("Ajout du motif B ?", a2, M(a2) + ".")], [TR(n - 1, "À l'étape " + (n - 1) + ", A n'a pas PLUS de carreaux que B (" + u(a1, b1, n - 1) + " et " + u(a2, b2, n - 1) + ").")]); };
  add("motifs", 2, [pickRe("motifs", 2, /faut-il pour l'étape/, "etape-lointaine"), pickRe("motifs", 2, /Quelle étape utilise/, "quelle-etape"), pickRe("motifs", 2, /plus grande étape/, "plus-grande-etape"), suite6(2), ecart(2), comparerMotifs]);
  add("motifs", 3, [suite6(3), pickRe("motifs", 3, /carreaux en/, "non-regulier"), etape100, comparerMotifs, ecart(3)]);
  T6.motifs = [["Ce qu'on ajoute d'une étape à la suivante", ["ajout", "ecart*"]], ["Poursuivre un motif, nombre d'éléments à une étape donnée", ["etape-*", "total-trois", "suite-*", "quelle-etape", "plus-grande-etape"]], ["Motifs non réguliers, comparer deux motifs", ["non-regulier", "comparer-motifs"]]];
  C6.motifs = ["Étape suivante, ajout, total, rangée de 5 ou 6", "Étape lointaine, numéro d'étape, écart entre deux étapes, comparer deux motifs", "Nombre maximal, motif non régulier, étape 100, retrouver l'étape 1"];
  add("motifs", 1, [pickRe("motifs", 1, /pour l'étape 4/, "etape-suivante"), pickRe("motifs", 1, /ajoute-t-on/, "ajout"), pickRe("motifs", 1, /en tout pour construire/, "total-trois"), suite6(1), comparerMotifs]);

  /* ---------- automat (6e : sans hausse / baisse en %, ni (a + b)(a − b), notions de 4e–3e) ---------- */
  const duree = () => { const [h, m] = pk([[0.25, 15], [0.75, 45], [0.1, 6], [0.2, 12], [1.5, 90], [2.25, 135], [0.4, 24], [1.75, 105]]);
    return V("Sans calculatrice : " + M(N(h) + U("h")) + ", combien de minutes ?", m, M(N(h) + " \\times 60 = " + m) + " min.", "duree", [], [TR(Math.round(h * 100), "Une heure compte 60 minutes, pas 100."), TR(r6(h * 10), "Multiplie par 60.")].filter((t) => t.v !== m)); };
  const fois001 = () => { const a = pk([ri(120, 980), ri(12, 98) + ri(1, 9) / 10]), k = pk([[0.01, 100], [0.1, 10]]), v = r6(a * k[0]);
    return V("Sans calculatrice : calcule " + M(N(a) + " \\times " + N(k[0])) + ".", v, "Multiplier par " + M(N(k[0])) + ", c'est diviser par " + k[1] + " : " + M(N(a) + " \\div " + k[1] + " = " + N(v)) + ".", "fois" + k[1] + "b", [], [TR(r6(a * k[1]), "Multiplier par " + D6(k[0]) + " rend le nombre plus PETIT.")]); };
  add("automat", 1, [old("automat", 1, ["table"]), old("automat", 1, ["trou"]), old("automat", 1, ["complement", "division"]), old("automat", 2, ["fois10", "fois2"]), old("automat", 2, ["pourcent"])]);
  add("automat", 2, [old("automat", 2, ["fracdec"]), old("automat", 2, ["quotient"]), old("automat", 2, ["pourcent"]), old("automat", 2, ["fois4", "fois2", "fois10"]), old("automat", 3, ["astuce"])]);
  add("automat", 3, [old("automat", 3, ["fracpct"]), old("automat", 3, ["astuce"]), old("automat", 3, ["distrib100"]), duree, fois001]);
  T6.automat = [["Tables : produit, facteur manquant, quotient, compléments", ["table", "trou", "division", "complement"]], ["Fractions, pourcentages, nombre quotient", ["fracdec", "quotient", "fracpct", "pourcent"]], ["Multiplier par 0,5 ; 0,25 ; 0,1 ; 0,01", ["fois*"]], ["Astuces de calcul, durées", ["astuce", "distrib100", "duree"]]];
  C6.automat = ["Tables, facteur manquant, compléments, quotient, × 0,5 ou 0,1, pourcentage simple", "Fraction en décimal, nombre quotient, pourcentage, × 0,25, astuce 25 × 4", "Fraction en pourcentage, astuces (25 × 4, 102 × 7), durées décimales, × 0,01"];

  /* ---------- registres : niveaux de 6e (VARX), TECH et COMPS de 6e (accesseurs) ---------- */
  globalThis.NOFR6 = (id, lv) => (L6[id] && L6[id][lv] ? L6[id][lv]() : null);
  globalThis.TECH6 = T6; globalThis.COMPS6 = C6; /* 03.12 soir : lus par le morceau « fr5 » (notions reprises en 5e) */
  globalThis.PRETFR6 = (globalThis.PRETFR6 || []).concat(Object.keys(L6).filter((id) => GEN[id]));
  for (const id of Object.keys(L6)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { const f = () => NOFR6(id, lv); f.fr = [6]; f.co = []; /* f.co vide : les réserves (pool) des autres classes, qui écartent toute fonction marquée f.co, ne la tirent jamais */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v6) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof6() ? v6 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T6)) { if (typeof TECH !== "undefined") getter(TECH, id, T6[id]); if (typeof COMPS !== "undefined" && C6[id]) getter(COMPS, id, C6[id]); }
})();
/* 04.12 après-midi (/contenu, restes du collège français) : défis (niveau 4) de 6e pour decdiv : les défis existants divisent par
   un nombre décimal (5e). 6e : division d'un décimal par un entier inférieur à 10, division euclidienne par un entier inférieur
   à 100 (tools/niveau_fr6.md). PROBX, fonction marquée f.fr = [6] et f.only : 6e française seule. */
(function () {
  const G = 6;
  if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
  const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
  PX("decdiv", () => { /* sortie de classe : partage d'une dépense, puis groupes */
    const n = ri(3, 9), part = ri(41, 189) / 10, tot = r6(part * n), el = ri(24, 31), g = ri(4, 6), q = Math.floor(el / g), rst = el % g; if (!rst) return null;
    const pm = pk(["Lina", "Zoé", "Mia", "Nora"]);
    return PB("partage6", pm + " et ses " + (n - 1) + " amis (" + n + " en tout) achètent des billets de musée pour " + X(tot) + " € et partagent la dépense en parts égales. La classe de " + el + " élèves visite ensuite le musée par groupes de " + g + ".",
      [["a) Part de chacun des " + n + " amis (€)", part], ["b) Combien de groupes complets de " + g + " élèves forme-t-on ?", q], ["c) Combien d'élèves restent sans groupe complet ?", rst], ["d) Avec un dernier groupe plus petit, combien de groupes y a-t-il en tout ?", q + 1]],
      ["a) Pose la division de " + N(tot).replace("{,}", ",") + " par " + n + " : quand tu abaisses le chiffre des dixièmes, place la virgule au quotient.", "b) et c) Division euclidienne de " + el + " par " + g + " : " + el + " = " + g + " × … + reste."],
      "a) " + M(N(tot) + " \\div " + n + " = " + N(part)) + " € (vérifie : " + M(N(part) + " \\times " + n + " = " + N(tot)) + "). b) et c) " + M(el + " = " + g + " \\times " + q + " + " + rst) + " : " + q + " groupes complets, " + rst + " élève" + (rst > 1 ? "s" : "") + " restant" + (rst > 1 ? "s" : "") + ". d) " + (q + 1) + " groupes.");
  });
  PX("decdiv", () => { /* corde coupée en morceaux égaux, puis rubans de 25 cm */
    const n = pk([4, 5, 6, 8]), L = ri(30, 95) / 10, c = r6(L / n); if (Math.round(c * 1000) !== c * 1000 || String(c).split(".")[1] && String(c).split(".")[1].length > 3) return null;
    const cm = Math.round(L * 100), pz = pk([25, 30, 40, 60]), q = Math.floor(cm / pz), rst = cm % pz; if (!rst || q < 3) return null;
    return PB("corde6", "Un marin coupe une corde de " + X(L) + " m en " + n + " morceaux de même longueur. Avec une autre corde de même longueur, il fait des bouts de " + pz + " cm.",
      [["a) Longueur d'un des " + n + " morceaux (m)", c], ["b) Longueur de la corde en cm", cm], ["c) Combien de bouts de " + pz + " cm obtient-il ?", q], ["d) Longueur de la chute qui reste (cm)", rst]],
      ["a) Divise " + N(L).replace("{,}", ",") + " par " + n + " (pose la division, ajoute des zéros après la virgule si besoin).", "b) 1 m = 100 cm. c) et d) Division euclidienne du nombre de centimètres par " + pz + "."],
      "a) " + M(N(L) + " \\div " + n + " = " + N(c)) + " m. b) " + M(N(L) + " \\times 100 = " + cm) + " cm. c) et d) " + M(cm + " = " + pz + " \\times " + q + " + " + rst) + " : " + q + " bouts, chute de " + rst + " cm.");
  });
  PX("decdiv", () => { /* prix à l'unité et comparaison de deux lots */
    const a = pk([4, 5, 6, 8]), b = pk([3, 6, 9].filter((v) => v !== a)), pa = ri(35, 95) / 100, pb = r6(pa + pk([-0.05, 0.04, -0.03, 0.06])), ta = r6(a * pa), tb = r6(b * pb);
    if (pb <= 0.2 || Math.abs(pa - pb) < 0.01) return null; const best = pa < pb ? 1 : 2;
    return PB("lots6", "Au marché, un lot de " + a + " yaourts coûte " + X(ta) + " € et un lot de " + b + " yaourts coûte " + X(tb) + " €.",
      [["a) Prix d'un yaourt du premier lot (€)", pa], ["b) Prix d'un yaourt du second lot (€)", pb], ["c) Quel lot est le plus avantageux ? Tape 1 ou 2.", best], ["d) Économie sur un yaourt avec le lot le plus avantageux (€)", r6(Math.abs(pa - pb))]],
      ["Pour comparer, calcule le prix d'UN yaourt dans chaque lot : on divise le prix du lot par le nombre de yaourts.", "c) Le lot le plus avantageux est celui où un yaourt coûte le moins cher."],
      "a) " + M(N(ta) + " \\div " + a + " = " + N(pa)) + " €. b) " + M(N(tb) + " \\div " + b + " = " + N(pb)) + " €. c) Lot " + best + ". d) " + M(N(Math.max(pa, pb)) + " - " + N(Math.min(pa, pb)) + " = " + N(r6(Math.abs(pa - pb)))) + " €.");
  });
})();

// @paquet fr5 — 03.12 soir (/contenu, 5e française « prête pour le test ») : formes de 5e par niveau (VARX f.fr = [7], f.only), 5e française seule
/* 03.12 soir (/contenu, mission « 5e française prête pour le test » ; rapport tools/archive/contenu_fr5_03-12.md ; étalons
   tools/niveau_fr5.md : programme du cycle 4 2026, partie 5e, et ses exemples de mise en œuvre). Même mécanisme que la 6e
   (morceau « fr6 » ci-dessus, chargé AVANT celui-ci par la 5e : clé de chargement FR5 = collège français + fr6 + fr5) :
   une entrée VARX par niveau, réservée à la 5e française (f.fr = [7], f.co = [], f.only ; q.fr = [7]) ; niveau 1 =
   automatismes de 5e, 2 et 3 = objectifs d'apprentissage de 5e, 4 = défis existants ; au moins 3 techniques (TECH de 5e
   par accesseurs) et 4 formes par niveau. Notions reprises de la 6e : niveau 1 de 5e = niveau 2 de 6e (acquis de fin de
   6e, automatismes de 5e), niveau 2 = niveau 3 de 6e, niveau 3 = niveau 3 de 6e et formes propres à la 5e (division par
   un décimal, aire du triangle et du disque, fractions de dénominateurs quelconques…). Hors programme de 5e (4e et après) :
   produit et quotient de relatifs, fractions relatives, produit de fractions, puissances de 10 à exposant, équations
   ax + b = cx + d, double distributivité, Pythagore. Vocabulaire et domaines français, €, « 1 200 ». */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR6 === "undefined") return;
  const { r6, fS, QN, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const FrS = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : Fr(n / g, d / g); };
  const U = (u) => "\\ \\text{" + u + "}";
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  const D6 = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
  const L5 = {}, T5 = {}, C5 = {};
  const prof5 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 7); };
  const voc5 = (t) => (typeof t !== "string" ? t : t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g, "Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g, (m) => (m.startsWith("fractions") ? "fractions simplifiées au maximum" : "fraction simplifiée au maximum")).replace(/irréductibles?/g, "simplifiée au maximum"));
  const C5q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [7], q: voc5(q.q), sol: voc5(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: voc5(g.ask), sol: voc5(g.sol) })); if (q.hints) o.hints = q.hints.map(voc5); return o; };
  /* 5e : relatifs en addition et soustraction seulement ; un énoncé ou un corrigé qui multiplie, divise ou élève au carré un
     nombre négatif (« (−3) × 4 », « −2² », « x = −2 » dans 4x²) est de 4e. */
  const NEGX = /\(-\d[\d{},]*\)\s*(?:\\times|\\cdot|\\div|\^)|(?:\\times|\\cdot|\\div)\s*\(?-\s?\d|-\d+\^|x\s*=\s*-\s*\d|\\frac\{-|-\\frac/;
  /* notions sans produit de relatifs possible (repérage, sommes) : le filtre ne s'applique pas (« x = −4 » y est une coordonnée) */
  const LOOSE5 = new Set(["repere", "relrep", "reladd", "symetries"]);
  let CUR5 = null; /* notion en cours de tirage (old, gen, add) */
  const add = (id, lv, fns) => { (L5[id] = L5[id] || {})[lv] = C5q(() => { const prev = CUR5; CUR5 = id; try { for (let t = 0; t < 25; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E5 = globalThis.__E5 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR5 = prev; } }); };
  const okId = (id, q) => !!q && (LOOSE5.has(id) || !NEGX.test(String(q.q) + " " + String(q.sol || ""))) && !(id === "eqverif" && /\\\(-\d|;\s*-\d/.test(String(q.q))) /* tester x = −3 dans x² : 4e */ && !(NOTES5.has(id) && /\b[Nn]otes?\b/.test(String(q.q)) && !/sur 20|[Oo]n note|la note en parts/.test(String(q.q)));
  /* notions dont les questions à notes suisses (1 à 6) sont remplacées par FR_NOTES (src/fr_fin.js) : on ne les tire pas */
  const NOTES5 = new Set(["statfreq", "diagr", "probeq", "eq1"]);
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR5 || id, q)) return q; } return null; };
  /* forme sans ctx de la réserve (générateur, VAR, VARX), choisie par le texte (re), nommée (ctx) */
  const oldRe = (id, lv, re, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR5 || id, q) && re.test(String(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  const gen = (id, lv, ctx, re, no) => () => { for (let t = 0; t < 40; t++) { const q = GEN[id](lv); if (q && !q.ctx && okId(CUR5 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  /* forme de 6e (morceau fr6) : niveau lv de 6e, éventuellement restreinte à certains ctx */
  const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
  const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
  const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};
  /* notion reprise de la 6e : niveaux décalés (voir plus haut), formes propres à la 5e ajoutées (ext[lv]) */
  const reprise = (id, ext, tech, comps) => { ext = ext || {};
    for (const lv of [1, 2, 3]) add(id, lv, [six(id, Math.min(lv + 1, 3))].concat(ext[lv] || []));
    T5[id] = (T6[id] || []).concat(tech || []); C5[id] = comps || C6[id]; };

  /* =================== Notions reprises de la 6e (Nombres et calculs) =================== */
  /* decmul (5e.NC.04 : produits en lien avec les tables, 0,6 × 7 ; 40 × 0,03) */
  const tablesDec = () => { const a = ri(2, 9), b = ri(3, 9), t = pk([0, 1, 2]), X = t === 1 ? b * 10 : r6(a / 10), Y = t === 0 ? b : t === 1 ? r6(a / 100) : r6(b / 10), v = r6(X * Y);
    return V("Sans poser l'opération : " + M(N(X) + " \\times " + N(Y)) + " = ?", v, M(a + " \\times " + b + " = " + a * b) + " ; on place la virgule : " + M(N(X) + " \\times " + N(Y) + " = " + N(v)) + ".", "tables-dec", [GR(M(a + " \\times " + b) + " = ?", a * b, M(a * b) + ".")], [TR(a * b, "Pense à la virgule."), TR(r6(v * 10), "Compte les chiffres après la virgule.")]); };
  /* decdiv (5e.NC.09 : diviser par un nombre décimal) */
  const divDec = (lv) => () => { const d = lv === 1 ? pk([0.5, 0.2, 0.1, 0.25]) : pk([0.4, 0.6, 0.8, 1.2, 1.5, 2.5, 0.3]), q = lv === 1 ? ri(6, 40) : ri(4, 25) * (lv === 3 ? 1 : 1) + (lv === 3 ? pk([0, 0.5]) : 0), a = r6(d * q); if (String(a).split(".")[1] && String(a).split(".")[1].length > 2) return null;
    return V("Calcule " + M(N(a) + " \\div " + N(d)) + ".", q, "On multiplie le dividende et le diviseur par " + (r6(d * 10) % 1 === 0 ? 10 : 100) + " : " + M(N(a) + " \\div " + N(d) + " = " + N(r6(a * (r6(d * 10) % 1 === 0 ? 10 : 100))) + " \\div " + N(r6(d * (r6(d * 10) % 1 === 0 ? 10 : 100))) + " = " + N(q)) + ".", lv === 1 ? "div-dec1" : "div-dec", [GR("On multiplie les deux nombres par 10 (ou 100) : nouveau diviseur ?", r6(d * (r6(d * 10) % 1 === 0 ? 10 : 100)), "Le diviseur devient entier.")], [TR(r6(a * d), "Diviser n'est pas multiplier : diviser par " + N(d).replace("{,}", ",") + " donne un nombre plus " + (d < 1 ? "GRAND." : "petit.")), TR(r6(q / 10), "Vérifie : " + N(q).replace("{,}", ",") + " × " + N(d).replace("{,}", ",") + " = " + N(a).replace("{,}", ",") + ".")]); };
  const bouteilles = () => { const c = pk([[0.75, "bouteilles de 0,75 L", "L"], [0.25, "gobelets de 0,25 L", "L"], [1.5, "bidons de 1,5 L", "L"], [0.2, "verres de 0,2 L", "L"]]), n = ri(6, 30), T = r6(c[0] * n);
    return V("Combien de " + c[1] + " peut-on remplir entièrement avec " + M(N(T) + U("L")) + " ?", n, M(N(T) + " \\div " + N(c[0]) + " = " + n) + " (vérification : " + M(n + " \\times " + N(c[0]) + " = " + N(T)) + ").", "div-dec-pb", [], [TR(r6(T * c[0]), "On cherche combien de fois " + N(c[0]).replace("{,}", ",") + " L dans " + N(T).replace("{,}", ",") + " L : on divise.")]); };
  const prixKgDec = () => { const m = pk([1.5, 2.5, 0.8, 1.2, 0.4]), p = ri(18, 75) / 10, P = r6(m * p); if (String(P).split(".")[1] && String(P).split(".")[1].length > 2) return null;
    return V("Un sachet de " + M(N(m) + U("kg")) + " de noix coûte " + M(N(P) + U("€")) + ". Quel est le prix d'un kilogramme (en €) ?", p, M(N(P) + " \\div " + N(m) + " = " + N(p)) + " €.", "div-dec-prix", [], [TR(r6(P * m), "On divise le prix par la masse."), TR(r6(m / P), "Prix ÷ masse, pas l'inverse.")]); };
  /* multdiv (5e.NC.15 : multiples et diviseurs) */
  const nbDiv = () => { const n = pk([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60]), L = []; for (let k = 1; k <= n; k++) if (n % k === 0) L.push(k);
    return V("Combien le nombre " + M(n) + " a-t-il de diviseurs (1 et " + n + " compris) ?", L.length, "Diviseurs de " + n + " : " + L.join(", ") + " (on les trouve par paires : " + L.slice(0, Math.ceil(L.length / 2)).map((d) => d + " × " + n / d).join(" ; ") + ") : " + L.length + " diviseurs.", "nb-diviseurs", [GR("Plus petit diviseur différent de 1 ?", L[1], M(L[1]) + ".")], [TR(L.length - 2, "1 et " + n + " sont aussi des diviseurs."), TR(L.length / 2, "Compte les deux nombres de chaque paire.")]); };
  const multEntre = () => { const k = pk([6, 7, 8, 9, 11, 12, 15]), a = ri(40, 150), b = a + ri(60, 140), v = Math.floor(b / k) - Math.floor((a - 1) / k);
    return V("Combien y a-t-il de multiples de " + M(k) + " entre " + M(a) + " et " + M(b) + " (compris) ?", v, "Premier multiple : " + M(k * Math.ceil(a / k)) + " ; dernier : " + M(k * Math.floor(b / k)) + " ; " + M("(" + k * Math.floor(b / k) + " - " + k * Math.ceil(a / k) + ") \\div " + k + " + 1 = " + v) + ".", "multiples-entre", [GR("Plus petit multiple de " + k + " supérieur ou égal à " + a + " ?", k * Math.ceil(a / k), M(k * Math.ceil(a / k)) + ".")], [TR(v - 1, "Compte aussi le premier multiple."), TR(Math.floor((b - a) / k), "Cherche le premier et le dernier multiple.")]); };
  const memeTemps = () => { const a = pk([4, 6, 8, 10, 12]), b = pk([6, 9, 10, 15, 14]); if (a === b) return null; const l = (a * b) / gcd(a, b); if (l === a * b && a * b > 90) return null;
    return V("Un phare clignote toutes les " + a + " secondes, un autre toutes les " + b + " secondes. Ils clignotent ensemble à l'instant 0. Au bout de combien de secondes clignoteront-ils de nouveau ensemble ?", l, "On cherche le plus petit multiple commun non nul de " + a + " et " + b + " : multiples de " + Math.max(a, b) + " : " + [1, 2, 3, 4, 5, 6].map((k) => k * Math.max(a, b)).filter((x) => x <= l).join(", ") + " ; le premier multiple de " + Math.min(a, b) + " est " + M(l) + ".", "multiple-commun", [], [TR(a * b === l ? a + b : a * b, a * b === l ? "On cherche un multiple commun, pas une somme." : a + " × " + b + " = " + a * b + " convient, mais il y a plus petit."), TR(Math.max(a, b), "Ce n'est pas un multiple de " + Math.min(a, b) + ".")]); };
  /* fracrep (5e.NC.38, 44 : comparer des fractions, dénominateurs multiples ou quelconques) */
  const cmpFr = (lv) => () => { let a, b, c, d; if (lv === 2) { b = pk([3, 4, 5, 6, 7]); d = b * pk([2, 3]); a = ri(1, b - 1); c = ri(1, d - 1); } else { [b, d] = pk([[4, 6], [6, 9], [8, 12], [10, 12], [6, 8], [9, 12], [10, 15]]); a = ri(1, b - 1); c = ri(1, d - 1); }
    if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c || a === c) return null; const big = a / b > c / d ? [a, b] : [c, d], l = (b * d) / gcd(b, d);
    return VF("Quelle est la plus grande des deux fractions " + M(Fr(a, b)) + " et " + M(Fr(c, d)) + " ? (tape-la)", big[0] / big[1], "Au dénominateur " + l + " : " + M(Fr(a, b) + " = " + Fr((a * l) / b, l)) + " et " + M(Fr(c, d) + " = " + Fr((c * l) / d, l)) + " ; la plus grande est " + M(Fr(big[0], big[1])) + ".", lv === 2 ? "compare-multiple" : "compare-quelconque", [GR("Dénominateur commun (le plus petit) ?", l, M(l) + ".")], [TR(big[0] === a ? c / d : a / b, "Écris les deux fractions avec le même dénominateur avant de comparer.")]); };
  /* fracadd (5e.NC.45, 46 : dénominateurs quelconques, problèmes) */
  const fracQ = () => { const [b, d] = pk([[4, 6], [6, 8], [6, 9], [10, 4], [12, 8], [9, 12], [10, 15]]), a = ri(1, b - 1), c = ri(1, d - 1); if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null; const l = (b * d) / gcd(b, d), s = pk([1, -1]), n = (a * l) / b + s * (c * l) / d; if (n <= 0) return null;
    return VF("Calcule " + M(Fr(a, b) + (s > 0 ? " + " : " - ") + Fr(c, d)) + " (fraction simplifiée au maximum).", n / l, "Dénominateur commun " + l + " : " + M(Fr((a * l) / b, l) + (s > 0 ? " + " : " - ") + Fr((c * l) / d, l) + " = " + Fr(n, l) + (gcd(n, l) > 1 ? " = " + FrS(n, l) : "")) + ".", "quelconques5", [GR("Plus petit dénominateur commun ?", l, M(l) + ".")], [TR((a + s * c) / (b + d) > 0 ? (a + s * c) / (b + d) : 7, "On n'additionne pas les dénominateurs.")]); };
  const fracPb = () => { const [p, q] = pk([[[1, 3], [2, 5]], [[1, 4], [1, 3]], [[2, 5], [1, 4]], [[1, 6], [3, 8]], [[3, 10], [1, 4]], [[1, 2], [1, 5]]]), l = (p[1] * q[1]) / gcd(p[1], q[1]), u = (p[0] * l) / p[1] + (q[0] * l) / q[1], r = l - u, F = (x) => M(Fr(x[0], x[1]));
    const t = pk([["Dans un club de sport, " + F(p) + " des membres font du football et " + F(q) + " du basket. Quelle fraction des membres pratique un autre sport ?", "des membres"], ["Léa dépense " + F(p) + " de son argent de poche en livres et " + F(q) + " en sorties. Quelle fraction de son argent de poche lui reste-t-il ?", "de l'argent"], ["Noé fait " + F(p) + " de son trajet à vélo, " + F(q) + " en bus, et le reste à pied. Quelle fraction du trajet fait-il à pied ?", "du trajet"]]);
    return VF(t[0] + " (fraction simplifiée)", r / l, M(Fr(p[0], p[1]) + " + " + Fr(q[0], q[1]) + " = " + Fr(u, l)) + " ; il reste " + M("1 - " + Fr(u, l) + " = " + FrS(r, l)) + " " + t[1] + ".", "probleme5", [GR("Fraction déjà prise (tape-la) ?", u / l, M(FrS(u, l)) + ".")], [TR(u / l, "C'est la part déjà prise ; on demande ce qui reste."), TR((p[1] + q[1] - p[0] - q[0]) / (p[1] + q[1]), "On n'additionne pas les dénominateurs.")]); };
  /* fracconv (5e.NC.39 : 17/5 = 3 + 2/5) */
  const partEnt = () => { const d = pk([3, 4, 5, 6, 7, 8]), e = ri(2, 6), r = ri(1, d - 1), n = e * d + r;
    return V("Complète : " + M(Fr(n, d) + " = " + e + " + " + Fr("\\ldots", d)) + ". Quel est le numérateur manquant ?", r, M(n + " = " + e + " \\times " + d + " + " + r) + ", donc " + M(Fr(n, d) + " = " + e + " + " + Fr(r, d)) + ".", "partie-entiere", [GR(M(e + " \\times " + d) + " = ?", e * d, M(e * d) + ".")], [TR(n - e, "On retire " + e + " unités, soit " + e * d + " " + (d === 4 ? "quarts" : "parts") + ".")]); };
  /* pct (5e.NC.42 : 1 %, 10 %, 50 % ; 5e.PF.03 : pourcentages de voix) */
  const pct1 = () => { const p = pk([1, 10, 50, 1, 10]), c = p === 1 ? ri(3, 90) * 100 : ri(12, 98) * 10, v = r6((p * c) / 100);
    return V("Sans calculatrice : " + M(p + "\\,\\%") + " de " + M(N(c)) + " = ?", v, M(p + "\\,\\%") + " = " + (p === 1 ? "un centième" : p === 10 ? "un dixième" : "la moitié") + " : " + M(N(c) + " \\div " + 100 / p + " = " + N(v)) + ".", "pct-1-10-50", [], [TR(r6(c / p), "Prendre " + p + " %, c'est diviser par " + 100 / p + ".")].filter((t) => t.v !== v)); };
  const election = () => { const tot = pk([20, 25, 24, 40, 50]), ps = pk([[50, 25, 15, 10], [40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 25, 10]]).map((x) => (x * tot) / 100); if (ps.some((x) => x % 1)) return null; const noms = ["Alexis", "Chloé", "Salma", "Djibril"], k = ri(0, 3), v = (ps[k] / tot) * 100;
    return V("Élection des délégués (" + tot + " votants, un vote chacun) : " + noms.map((n, i) => n + " " + ps[i]).join(" ; ") + ". Quel pourcentage des voix a obtenu " + noms[k] + " ?", v, M(Fr(ps[k], tot) + " = " + Fr(v, 100) + " = " + v + "\\,\\%") + ".", "election", [GR("Fraction des voix de " + noms[k] + " (tape-la) ?", ps[k] / tot, M(FrS(ps[k], tot)) + ".")], [TR(ps[k], "C'est le nombre de voix ; on demande un pourcentage.")]); };
  /* prop (5e.PF.02 recette ; PF.09, 17 : graphique) */
  const recette = () => { const n0 = pk([4, 6]), n1 = pk(n0 === 4 ? [2, 6, 10] : [3, 9, 4]), [ing, q, u] = pk([["farine", 200, "g"], ["lait", 50, "cL"], ["sucre", 120, "g"], ["beurre", 80, "g"]]), v = r6((q * n1) / n0);
    return V("Une recette pour " + n0 + " personnes demande " + q + " " + u + " de " + ing + ". Quelle quantité de " + ing + " faut-il pour " + n1 + " personnes (en " + u + ") ?", v, "Pour 1 personne : " + M(q + " \\div " + n0 + " = " + N(r6(q / n0))) + " ; pour " + n1 + " : " + M(N(r6(q / n0)) + " \\times " + n1 + " = " + N(v)) + " " + u + ".", "recette", [GR("Quantité pour une personne ?", r6(q / n0), M(N(r6(q / n0))) + " " + u + ".")], [TR(q + n1 - n0, "Ce n'est pas une différence : la quantité est proportionnelle au nombre de personnes.")]); };
  const graphProp = () => { const ok = pk([0, 1, 2]), opts = [["Des points alignés sur une droite qui passe par l'origine du repère", true], ["Des points alignés sur une droite qui ne passe pas par l'origine", false, "Il faut aussi que la droite passe par l'origine."], ["Des points qui ne sont pas alignés, mais qui partent de l'origine", false, "Les points doivent être alignés."]];
    return choose("Quel graphique représente une situation de proportionnalité ?", sh(opts), "Proportionnalité : points alignés sur une droite passant par l'origine.", "graphique-prop"); };
  /* uaire (5e.EG.44 : conversions de longueurs et d'aires) */
  const convA5 = () => { const t = pk([["m", "cm", 10000, 2], ["cm", "mm", 100, 1], ["km", "m", 1000000, 0], ["dm", "mm", 10000, 2], ["m", "mm", 1000000, 3]]), inv = R.rand() < 0.5, x = inv ? ri(2, 95) * pk([100, 1000]) : ri(2, 95) / pk([10, 100]), v = inv ? r6(x / t[2]) : r6(x * t[2]); if (v > 1e7 || v < 0.001) return null;
    const [a, b] = inv ? [t[1], t[0]] : [t[0], t[1]];
    return V("Convertis " + M(N(x) + U(a) + "^2") + " en " + b + "².", v, "1 " + t[0] + "² = " + N(t[2]).replace(/\\,/g, " ") + " " + t[1] + "² : " + M(N(x) + U(a) + "^2 = " + N(v) + U(b) + "^2") + ".", "conv-aire5", [GR("Combien de " + t[1] + "² dans 1 " + t[0] + "² ?", t[2], M(N(t[2]))) ], [TR(inv ? r6(x / Math.sqrt(t[2])) : r6(x * Math.sqrt(t[2])), "Pour les aires, on multiplie (ou divise) par " + N(t[2]).replace(/\\,/g, " ") + ", pas par " + Math.sqrt(t[2]) + ".")]); };
  /* aire1 (5e.EG.29 : aire du triangle) */
  const aireTri = (lv) => () => { const b = lv === 2 ? ri(4, 14) : ri(31, 89) / 10, h = lv === 2 ? ri(3, 12) : ri(21, 69) / 10, v = r6((b * h) / 2); if (String(v).split(".")[1] && String(v).split(".")[1].length > 2) return null;
    return V("Un triangle a une base de " + M(N(b) + U("cm")) + " et une hauteur relative à cette base de " + M(N(h) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M("A = \\frac{b \\times h}{2} = \\frac{" + N(b) + " \\times " + N(h) + "}{2} = " + N(v)) + " cm².", lv === 2 ? "triangle5" : "triangle5-dec", [GR("Produit base × hauteur ?", r6(b * h), M(N(r6(b * h)))) ], [TR(r6(b * h), "N'oublie pas de diviser par 2."), TR(r6(b + h), "L'aire est un produit.")]); };
  const triRect = () => { const a = ri(3, 12), b = ri(4, 15), v = r6((a * b) / 2);
    return V("Un triangle rectangle a des côtés de l'angle droit de " + M(a + U("m")) + " et " + M(b + U("m")) + ". Quelle est son aire (en m²) ?", v, "Un côté de l'angle droit est la hauteur relative à l'autre : " + M("\\frac{" + a + " \\times " + b + "}{2} = " + N(v)) + " m².", "triangle-rectangle", [], [TR(a * b, "C'est l'aire du rectangle ; le triangle en est la moitié.")]); };
  const hauteurTri = () => { const b = ri(4, 16), h = ri(3, 12), A = (b * h) / 2; if (A % 1) return null;
    return V("Un triangle a une aire de " + M(A + U("cm") + "^2") + " et une base de " + M(b + U("cm")) + ". Quelle est la hauteur relative à cette base (en cm) ?", h, M("b \\times h = 2 \\times " + A + " = " + 2 * A) + ", donc " + M("h = " + 2 * A + " \\div " + b + " = " + h) + " cm.", "hauteur-aire", [GR("Base × hauteur ?", 2 * A, M(2 * A) + ".")], [TR(r6(A / b), "L'aire est la MOITIÉ de b × h : double-la d'abord.")]); };
  /* disque (5e.EG.13 : aire du disque) */
  const aireDisque = (lv) => () => { const r = lv === 2 ? ri(2, 12) : ri(3, 12), dia = lv === 3 && R.rand() < 0.5, v = r6(3.14 * r * r), half = lv === 3 && !dia;
    const val = half ? r6(v / 2) : v;
    return V((half ? "Calcule l'aire d'un demi-disque de rayon " : "Calcule l'aire d'un disque de " + (dia ? "diamètre " : "rayon ")) + M((dia ? 2 * r : r) + U("cm")) + " (en cm², avec " + M("\\pi \\approx 3{,}14") + ").", val, (dia ? "Rayon " + M(2 * r + " \\div 2 = " + r) + " cm ; " : "") + M("A = \\pi \\times r^2 \\approx 3{,}14 \\times " + r + "^2 = " + N(v)) + " cm²" + (half ? " ; demi-disque : " + M(N(v) + " \\div 2 = " + N(val)) + " cm²" : "") + ".", lv === 2 ? "aire-disque" : dia ? "aire-disque-diam" : "aire-demi-disque", [GR("Rayon au carré ?", r * r, M(r * r) + ".")], [TR(r6(2 * 3.14 * r), "C'est le périmètre ; l'aire est π × r²."), TR(r6(3.14 * 2 * r * 2 * r) / (half ? 2 : 1), "Le rayon, pas le diamètre, est au carré.")]); };
  /* angtype (5e.EG.21 : équerre 30° 60° 90°, 45° 45° 90°) */
  const equerre = () => { const e = pk([[30, 60], [60, 30], [45, 45]]);
    return V("Une équerre a un angle droit et un angle de " + M(e[0] + "°") + ". Combien mesure son troisième angle (en degrés) ?", e[1], M("180° - 90° - " + e[0] + "° = " + e[1] + "°") + ".", "equerre", [], [TR(90 - e[0] + 90, "La somme des angles d'un triangle est 180°."), TR(180 - e[0], "N'oublie pas l'angle droit.")].filter((t) => t.v !== e[1])); };
  /* mediatrice (5e.EG.28 : cercle circonscrit à un triangle rectangle) */
  const circRect = () => { const h = ri(6, 20) * pk([1, 0.5]), r = r6(h / 2);
    return V("Le triangle " + M("ABC") + " est rectangle en " + M("A") + " et " + M("BC = " + N(h)) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", r, "Le centre du cercle circonscrit à un triangle rectangle est le milieu de l'hypoténuse " + M("[BC]") + " : rayon " + M(N(h) + " \\div 2 = " + N(r)) + " cm.", "circonscrit-rectangle", [], [TR(h, "C'est le diamètre : [BC] est un diamètre du cercle.")]); };
  /* motifs (5e.NC.59 : produire une formule) */
  const motifFormule = () => { for (let t = 0; t < 60; t++) { const q = GEN.motifs(3); if (q && /en fonction de/.test(String(q.q))) return Object.assign({}, q, { ctx: "formule" }); } return null; };

  reprise("decmul", { 1: [tablesDec], 2: [tablesDec] }, [["Produits en lien avec les tables (0,6 × 7 ; 40 × 0,03)", ["tables-dec"]]]);
  reprise("decdiv", { 1: [divDec(1)], 2: [divDec(2), bouteilles], 3: [divDec(3), bouteilles, prixKgDec] }, [["Diviser par un nombre décimal", ["div-dec*"]]], ["Division posée, ÷ 0,5 ; 0,2 ; 0,1, partage", "Division par un décimal, combien de bouteilles, problèmes de partage", "Division par un décimal, prix au kilo, bouteilles, division posée"]);
  reprise("dec10"); reprise("decadd"); reprise("decprob"); reprise("fracsimp"); reprise("fractout"); reprise("proptab"); reprise("ulong"); reprise("perim"); reprise("volpave"); reprise("angtri");
  reprise("multdiv", { 2: [nbDiv, multEntre], 3: [nbDiv, multEntre, memeTemps] }, [["Diviseurs, multiples communs", ["nb-diviseurs", "multiples-entre", "multiple-commun"]]]);
  reprise("fracrep", { 2: [cmpFr(2)], 3: [cmpFr(3), cmpFr(2)] }, [["Comparer des fractions de dénominateurs différents", ["compare-multiple", "compare-quelconque"]]]);
  reprise("fracadd", { 3: [fracQ, fracPb] });
  T5.fracadd = (T6.fracadd || []).map((x, i) => (i === 1 ? [x[0] + " ; dénominateurs quelconques", x[1].concat(["quelconques5"])] : i === 2 ? [x[0], x[1].concat(["probleme5"])] : x));
  reprise("fracconv", { 1: [partEnt], 2: [partEnt] });
  T5.fracconv = (T6.fracconv || []).map((x, i) => (i === 0 ? [x[0] + " ; partie entière", x[1].concat(["partie-entiere"])] : x));
  reprise("pct", { 1: [pct1], 2: [election, pct1], 3: [election] });
  T5.pct = (T6.pct || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["pct-1-10-50"])] : i === 1 ? [x[0], x[1].concat(["election"])] : x));
  reprise("prop", { 1: [recette], 2: [recette, graphProp], 3: [graphProp] });
  T5.prop = (T6.prop || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["recette"])] : i === 2 ? [x[0] + " (tableau, graphique)", x[1].concat(["graphique-prop"])] : x));
  reprise("uaire", { 2: [convA5], 3: [convA5] }, [["Convertir des aires (km², m², cm², mm²)", ["conv-aire5"]]]);
  reprise("aire1", { 2: [aireTri(2), triRect], 3: [aireTri(3), hauteurTri, triRect] }, [["Aire d'un triangle", ["triangle5*", "triangle-rectangle", "hauteur-aire"]]], ["Aire du rectangle, côté, figures composées", "Aire d'un triangle, triangle rectangle, figures composées, périmètre puis aire", "Aire d'un triangle (décimaux), hauteur à partir de l'aire, cadre, agrandir"]);
  reprise("disque", { 2: [aireDisque(2)], 3: [aireDisque(3), aireDisque(3)] }, [["Aire d'un disque (π ≈ 3,14)", ["aire-*"]]], ["Périmètre, rayon et diamètre, cercle et disque", "Aire d'un disque, périmètre, roue, couronne", "Aire d'un disque ou d'un demi-disque, tours de roue, chèvre, couronne"]);
  reprise("angtype", { 1: [equerre], 2: [equerre] });
  T5.angtype = (T6.angtype || []).map((x, i) => (i === 0 ? [x[0] + " ; angles de l'équerre", x[1].concat(["equerre"])] : x));
  reprise("symax"); reprise("echelle6"); reprise("proba6"); reprise("automat");
  reprise("mediatrice", { 3: [circRect] });
  T5.mediatrice = (T6.mediatrice || []).map((x, i) => (i === 2 ? [x[0], x[1].concat(["circonscrit-rectangle"])] : x));
  reprise("motifs", { 3: [motifFormule, motifFormule] }, [["Écrire la formule d'un motif (étape n)", ["formule"]]]);

  /* =================== Notions de 5e (Nombres et calculs) =================== */
  /* ---------- prio (5e.NC.10, 13) ---------- */
  const ligne2 = () => { const a = ri(2, 5), p = pk([12.5, 9.9, 14.5, 7.5, 11]), b = ri(2, 6), q = pk([18, 15, 22, 16.5]), B = pk([100, 150, 200]), v = r6(B - (a * p + b * q)); if (v <= 0) return null;
    return V("Un club achète " + a + " ballons à " + M(N(p)) + " € et " + b + " maillots à " + M(N(q)) + " €. Il paie avec " + M(B) + " €. Écris le calcul en une seule expression, puis donne la somme rendue (en €).", v, M(B + " - (" + a + " \\times " + N(p) + " + " + b + " \\times " + N(q) + ") = " + B + " - " + N(r6(a * p + b * q)) + " = " + N(v)) + " €.", "ligne2", [GR("Prix total des achats (€) ?", r6(a * p + b * q), M(N(r6(a * p + b * q))) + " €.")], [TR(r6(B - a * p + b * q), "Les parenthèses regroupent TOUS les achats : on retire le total."), TR(r6(a * p + b * q), "C'est le prix des achats ; on demande la monnaie.")]); };
  const ligne3 = () => { const n = pk([20, 24, 25, 30]), c = n * ri(8, 20), e = pk([4.5, 6, 7.5, 8]), v = r6(c / n + e);
    return V("Pour une sortie, une classe de " + n + " élèves paie le car " + M(N(c)) + " € et l'entrée " + M(N(e)) + " € par élève. Le coût total est partagé également. Écris le calcul en une seule expression, puis donne ce que paie chaque élève (en €).", v, M("(" + N(c) + " + " + n + " \\times " + N(e) + ") \\div " + n + " = " + N(r6(c + n * e)) + " \\div " + n + " = " + N(v)) + " €.", "ligne3", [GR("Coût total (€) ?", r6(c + n * e), M(N(r6(c + n * e))) + " €.")], [TR(r6(c + e), "Le car est partagé, mais chaque élève paie SON entrée : (car + entrées) ÷ " + n + "."), TR(r6(c + n * e), "C'est le coût total ; on le partage.")]); };
  const carre5 = () => { const t = pk([0, 1, 2]), a = ri(2, 6), b = ri(2, 9), c = ri(2, 9), d = ri(1, 6); let e, v;
    if (t === 0) { e = a + " \\times " + b + "^2 - " + c * d; v = a * b * b - c * d; } else if (t === 1) { e = "(" + a + " + " + b + ")^2 - " + c + " \\times " + d; v = (a + b) ** 2 - c * d; } else { e = a + "^2 + " + b + " \\times (" + (c + d) + " - " + d + ")"; v = a * a + b * c; }
    if (v <= 0) return null;
    return V("Calcule : " + M(e) + ".", v, "D'abord les parenthèses, puis les carrés, puis les produits, enfin + et − : " + M(e + " = " + v) + ".", "carre5", [], [TR(t === 0 ? (a * b) ** 2 - c * d : t === 1 ? a * a + b * b - c * d : a * a + b * (c + d) - d, "Le carré porte seulement sur ce qui est juste avant l'exposant (ou sur la parenthèse).")].filter((x) => x.v !== v)); };
  add("prio", 1, [old("prio", 1, ["pm"]), old("prio", 1, ["div"]), old("prio", 1, ["2prod"]), old("prio", 1, ["achat", "piscine", "taxi"]), old("prio", 2, ["paren"])]);
  add("prio", 2, [old("prio", 2, ["paren"]), old("prio", 2, ["crochet"]), old("prio", 2, ["barre"]), old("prio", 2, ["erreur"]), ligne2]);
  add("prio", 3, [old("prio", 3, ["crochet3"]), carre5, ligne3, old("prio", 2, ["erreur"]), old("prio", 2, ["barre"])]);
  T5.prio = [["Priorités : × et ÷ avant + et −, carrés", ["pm", "div", "2prod", "carre5"]], ["Parenthèses, crochets, trait de fraction", ["paren", "crochet*", "barre"]], ["Traduire un problème en une seule expression", ["achat", "piscine", "taxi", "ligne*"]], ["Repérer une erreur de priorité", ["erreur"]]];
  C5.prio = ["× avant +, ÷ avant −, deux produits, problème en une ligne, parenthèses", "Parenthèses, crochets, trait de fraction, erreur, monnaie rendue", "Crochets emboîtés, carrés, coût partagé, erreur, trait de fraction"];

  /* ---------- relrep (5e.NC.20–25) ---------- */
  const ranger5 = (lv) => () => { const xs = new Set(); while (xs.size < 5) xs.add(lv === 2 ? ri(-15, 15) / 2 : ri(-60, 60) / 10); const L = [...xs], S = L.slice().sort((a, b) => a - b), k = ri(1, 4);
    return V("Range dans l'ordre croissant : " + L.map((x) => M(N(x))).join(" ; ") + ". Quel nombre est en " + (k + 1) + "e position ?", S[k], "Ordre croissant : " + S.map((x) => M(N(x))).join(" < ") + ".", lv === 2 ? "ranger5" : "ranger5-dec", [GR("Le plus petit ?", S[0], M(N(S[0])) + ".")], [TR(S[4 - k], "Croissant : du plus petit au plus grand ; parmi les négatifs, le plus petit est le plus éloigné de 0.")].filter((t) => t.v !== S[k])); };
  const entreDec = () => { const a = -(ri(15, 89) / 10), b = ri(11, 79) / 10; if (a % 1 === 0 || b % 1 === 0) return null; const v = Math.floor(b) - Math.ceil(a) + 1;
    return V("Combien de nombres entiers relatifs sont compris entre " + M(N(a)) + " et " + M(N(b)) + " ?", v, "Ce sont les entiers de " + M(Math.ceil(a)) + " à " + M(Math.floor(b)) + " : " + M(Math.floor(b) + " - (" + Math.ceil(a) + ") + 1 = " + v) + " (zéro compris).", "entre-dec", [GR("Plus petit entier supérieur à " + M(N(a)) + " ?", Math.ceil(a), M(Math.ceil(a)) + ".")], [TR(v - 1, "N'oublie pas zéro."), TR(Math.floor(b) - Math.floor(a), "Le plus petit entier compris est " + Math.ceil(a) + ".")]); };
  add("relrep", 1, [gen("relrep", 1, "plus-grand", /plus grand de ces/), old("relrep", 1, ["v27-releves"]), old("relrep", 1, ["v27-voisin"]), old("relrep", 1, ["v27-entre"]), old("relrep", 2, ["v27-rel-gauche"])]);
  add("relrep", 2, [old("relrep", 2, ["v27-rel-gauche"]), old("relrep", 2, ["v27-rel-alti"]), oldRe("relrep", 2, /monté|baissé/, "monte"), gen("relrep", 2, "distance", /distance/), ranger5(2)]);
  add("relrep", 3, [gen("relrep", 3, "milieu", /égale distance/), old("relrep", 3, ["v27-rel-plongeurs"]), old("relrep", 3, ["v27-rel-tiers"]), ranger5(3), entreDec]);
  T5.relrep = [["Comparer, ranger des relatifs", ["plus-grand", "v27-releves", "ranger5*"]], ["Repérer sur une droite graduée (abscisse, distance, milieu)", ["v27-rel-gauche", "distance", "milieu", "v27-rel-plongeurs", "v27-rel-tiers"]], ["Entiers relatifs : voisins, entiers compris entre deux nombres", ["v27-voisin", "v27-entre", "entre-dec"]], ["Relatifs en situation (températures, altitudes)", ["v27-rel-alti", "monte"]]];
  C5.relrep = ["Plus grand, relevés, entier voisin, entiers compris, abscisse", "Abscisse, altitudes, écart de température, distance, ranger", "Milieu, plongeurs, partage en trois, ranger des décimaux, entiers compris"];

  /* ---------- reladd (5e.NC.26–32) ---------- */
  const trouRel = () => { const a = -(ri(11, 95) / 10), v = ri(-80, 80) / 10, b = r6(a + v); if (v === 0) return null;
    return V("Complète : " + M("(" + N(a) + ") + \\ldots = " + (b < 0 ? "(" + N(b) + ")" : N(b))) + ".", v, "Le nombre cherché est " + M(N(b) + " - (" + N(a) + ") = " + N(v)) + " (pour compléter une addition, on soustrait).", "trou-rel", [], [TR(r6(b + a), "On soustrait " + N(a).replace("{,}", ",") + " : soustraire un négatif, c'est ajouter son opposé.")].filter((t) => t.v !== v)); };
  const decRel = () => { const a = ri(-90, 90) / 10, b = ri(-90, 90) / 10; if (!a || !b || (a > 0 && b > 0)) return null; const P = (x) => (x < 0 ? "(" + N(x) + ")" : N(x)), v = r6(a - b);
    return V("Calcule : " + M(P(a) + " - " + P(b)) + ".", v, "Soustraire, c'est ajouter l'opposé : " + M(P(a) + " - " + P(b) + " = " + P(a) + " + " + P(-b) + " = " + N(v)) + ".", "dec-rel", [GR("Opposé de " + M(N(b)) + " ?", -b, M(N(-b)) + ".")], [TR(r6(a + b), "On ajoute l'OPPOSÉ de " + N(b).replace("{,}", ",") + ".")].filter((t) => t.v !== v)); };
  add("reladd", 1, [old("reladd", 1, ["signes-contraires", "meme-signe"]), old("reladd", 1, ["droite"]), old("reladd", 1, ["compte", "ascenseur"]), old("reladd", 2, ["moins-positif"])]);
  add("reladd", 2, [old("reladd", 2, ["moins-negatif", "moins-positif"]), old("reladd", 2, ["erreur"]), old("reladd", 2, ["ecart-temperature", "ecart-altitude"]), old("reladd", 2, ["temperature", "plongeur"]), old("reladd", 3, ["regrouper"])]);
  add("reladd", 3, [old("reladd", 3, ["opposes"]), old("reladd", 3, ["solde"]), old("reladd", 3, ["regrouper"]), trouRel, decRel]);
  T5.reladd = [["Additionner deux relatifs", ["signes-contraires", "meme-signe", "droite", "trou-rel"]], ["Soustraire un relatif (ajouter l'opposé)", ["moins-*", "erreur", "dec-rel"]], ["Problèmes (températures, altitudes, comptes)", ["compte", "ascenseur", "plongeur", "temperature", "ecart-*", "solde"]], ["Sommes de plusieurs relatifs", ["opposes", "regrouper"]]];
  C5.reladd = ["Signes contraires ou même signe, droite graduée, compte, soustraire un positif", "Soustraire un négatif, erreur, écarts, température, regrouper", "Termes opposés, solde, regrouper, addition à trou, décimaux relatifs"];

  /* ---------- parenth (5e.NC.29, 30 : sommes de relatifs avec parenthèses ; le calcul littéral avec − devant une parenthèse est de 4e) ---------- */
  const PR = (x) => (x < 0 ? "(" + N(x) + ")" : "(+" + N(x) + ")");
  const sansPar = (lv) => () => { const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, xs = Array.from({ length: n }, () => (lv === 3 ? ri(-95, 95) / 10 : ri(-12, 12))).filter((x) => x), sg = xs.map((_, i) => (i === 0 ? 1 : pk([1, -1]))); if (xs.length < n) return null;
    const e = xs.map((x, i) => (i === 0 ? PR(x) : (sg[i] > 0 ? " + " : " - ") + PR(x))).join(""), v = r6(xs.reduce((a, x, i) => a + sg[i] * x, 0)), simp = xs.map((x, i) => { const y = sg[i] * x; return i === 0 ? N(y) : (y < 0 ? " - " + N(-y) : " + " + N(y)); }).join("");
    return V("Écris sans parenthèses, puis calcule : " + M(e) + ".", v, "Sans parenthèses : " + M(simp) + " ; on regroupe : " + M("= " + N(v)) + ".", lv === 3 ? "sans-par-dec" : "sans-par", [GR("Somme des termes positifs, une fois les parenthèses supprimées ?", r6(xs.reduce((a, x, i) => a + (sg[i] * x > 0 ? sg[i] * x : 0), 0)), "On regroupe les positifs.")], [TR(r6(xs.reduce((a, x) => a + x, 0)), "Un « − » devant une parenthèse change le signe du nombre : −(−3) = +3.")].filter((t) => t.v !== v)); };
  const utile = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), L = sh([["(" + a + " + " + b + ") \\times " + c, false, "Sans parenthèses, on calculerait " + b + " × " + c + " d'abord."], [a + " + (" + b + " \\times " + c + ")", true], ["(" + (a + 10) + " - " + b + ") - " + c, true], [(a + 10) + " - (" + b + " + " + c + ")", false, "Sans parenthèses, on retirerait " + b + " puis on AJOUTERAIT " + c + "."]]).slice(0, 3); if (!L.some((x) => x[1])) return null; const one = L.filter((x) => x[1]); if (one.length !== 1) return null;
    return choose("Dans lequel de ces calculs peut-on enlever les parenthèses sans changer le résultat ?", L.map((x) => [M(x[0]), x[1], x[2]]), "Les parenthèses sont inutiles quand elles entourent un calcul déjà prioritaire ou une suite d'additions au début.", "utile"); };
  const erreurPar = () => { const a = ri(3, 12), b = ri(2, 9), c = ri(2, 9), v = a - b + c;
    return V("Lou écrit : « " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " - " + c + " = " + (a - b - c)) + " ». Trouve l'erreur, puis calcule correctement.", v, "Le « − » devant la parenthèse change le signe de chaque terme : " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " + " + c + " = " + v) + ".", "erreur5", [], [TR(a - b - c, "C'est le résultat de Lou ; −(" + b + " − " + c + ") = −" + b + " + " + c + ".")]); };
  add("parenth", 1, [sansPar(1), sansPar(1), utile, erreurPar, old("reladd", 3, ["regrouper"])]);
  add("parenth", 2, [sansPar(2), utile, erreurPar, old("reladd", 3, ["regrouper"])]);
  add("parenth", 3, [sansPar(3), sansPar(2), erreurPar, old("reladd", 3, ["opposes"]), utile]);
  T5.parenth = [["Supprimer les parenthèses d'une somme de relatifs", ["sans-par*"]], ["Regrouper, termes opposés", ["regrouper", "opposes"]], ["Parenthèses utiles ou inutiles ; erreurs de signe", ["utile", "erreur5"]]];
  C5.parenth = ["Trois relatifs sans parenthèses, parenthèses utiles, erreur de signe", "Quatre relatifs, parenthèses utiles, erreur, regrouper", "Décimaux relatifs, quatre relatifs, erreur, termes opposés, parenthèses utiles"];

  /* ---------- divcrit (5e.NC.01, 16) ---------- */
  const crit2510 = () => { const n = ri(1000, 99999), k = pk([2, 5, 10]);
    return choose("Le nombre " + M(N(n)) + " est-il divisible par " + k + " ?", [["Oui", n % k === 0, "Regarde le chiffre des unités."], ["Non", n % k !== 0, "Le chiffre des unités est " + (n % 10) + "."]], "Divisible par " + k + " : chiffre des unités " + (k === 2 ? "pair" : k === 5 ? "0 ou 5" : "0") + " ; ici " + (n % 10) + ".", "crit-2-5-10"); };
  const resteCrit = (lv) => () => { const k = lv === 2 ? pk([2, 5, 10]) : pk([3, 9]), n = ri(1000, 99999), v = n % k, sd = String(n).split("").reduce((a, c) => a + +c, 0);
    return V("Sans poser la division : quel est le reste de la division de " + M(N(n)) + " par " + k + " ?", v, k === 3 || k === 9 ? "Somme des chiffres : " + sd + " ; reste de " + sd + " par " + k + " : " + v + " (même reste que " + N(n).replace(/\\,/g, " ") + ")." : "Le reste se lit sur le chiffre des unités (" + (n % 10) + ") : " + v + ".", lv === 2 ? "reste-crit" : "reste-crit39", [], [TR(n % 10, "Ce n'est pas toujours le chiffre des unités.")].filter((t) => t.v !== v)); };
  add("divcrit", 1, [crit2510, old("divcrit", 1, ["lequel-3", "lequel-9"]), old("divcrit", 1, ["chiffre-3", "chiffre-9"]), old("divcrit", 1, ["combien-crit"])]);
  add("divcrit", 2, [old("divcrit", 2, ["chiffre-6"]), old("divcrit", 2, ["compte-6", "compte-15"]), old("divcrit", 2, ["plus-petit-30", "plus-petit-18", "plus-petit-45"]), old("divcrit", 3, ["combien-chiffres-3"]), resteCrit(2)]);
  add("divcrit", 3, [old("divcrit", 3, ["compte-intervalle-6", "compte-intervalle-15", "compte-intervalle-18"]), old("divcrit", 3, ["combien-chiffres-3", "combien-chiffres-9"]), old("divcrit", 2, ["plus-petit-45", "plus-petit-18"]), resteCrit(3), resteCrit(2)]);
  T5.divcrit = [["Divisibilité par 2, 5 et 10", ["crit-2-5-10", "reste-crit"]], ["Divisibilité par 3 et par 9", ["lequel-*", "chiffre-3", "chiffre-9", "combien-chiffres-*", "reste-crit39"]], ["Combiner des critères (6, 15, 18, 30, 45)", ["combien-crit", "chiffre-6", "plus-petit-*", "compte-6", "compte-15", "compte-intervalle-*"]]];
  C5.divcrit = ["Par 2, 5, 10 ; lequel est divisible par 3 ou 9 ; chiffre manquant ; combien de critères", "Chiffre pour 6, compter, plus petit multiple, chiffres possibles, reste par 2, 5, 10", "Compter dans un intervalle, chiffres possibles, plus petit multiple, reste par 3 ou 9"];

  /* ---------- pow9 (5e.NC.49–54 : carrés et cubes, 10³, expressions) ---------- */
  const carreTable = () => { const n = ri(4, 12), c = R.rand() < 0.7;
    return V("Calcule " + M(n + (c ? "^2" : "^3")) + ".", c ? n * n : n ** 3, M(n + (c ? "^2 = " + n + " \\times " + n + " = " + n * n : "^3 = " + n + " \\times " + n + " \\times " + n + " = " + n ** 3)) + ".", c ? "carre-table" : "cube-table", [], [TR(c ? 2 * n : 3 * n, "Ce n'est pas " + (c ? "2" : "3") + " × " + n + " : on multiplie " + n + " par lui-même.")]); };
  const cube10 = () => { const t = pk([0, 1, 2]);
    if (t === 0) return V("Calcule " + M("10^3") + ".", 1000, M("10^3 = 10 \\times 10 \\times 10 = 1\\,000") + ".", "cube10", [], [TR(30, "10³ = 10 × 10 × 10.")]);
    if (t === 1) return V("Un cube a une arête de 1 dm, soit 10 cm. Combien de cubes de 1 cm³ contient-il ?", 1000, M("10^3 = 1\\,000") + " : 1 dm³ = 1 000 cm³.", "cube10", [], [TR(100, "Il y a 10 couches de 10 × 10 cubes.")]);
    const a = ri(3, 9); return V("Quel est le volume d'un cube d'arête " + a + " cm (en cm³) ?", a ** 3, M(a + "^3 = " + a ** 3) + " cm³.", "cube-volume", [], [TR(a * a, "C'est l'aire d'une face ; le volume est a³."), TR(3 * a, "a³ = a × a × a.")]); };
  const ecrirePuiss = (lv) => () => { if (lv === 1) { const n = ri(2, 9), k = pk([2, 3]); return V("Écris " + M(Array(k).fill(n).join(" \\times ")) + " sous la forme " + M(n + "^{\\ldots}") + ". Quel est l'exposant ?", k, M(Array(k).fill(n).join(" \\times ") + " = " + n + "^" + k) + ".", "ecrire-puissance", [], [TR(n * k, "On compte les facteurs.")]); }
    const n = ri(2, 12), c = R.rand() < 0.6, v = c ? n * n : n ** 3; if (!c && n > 9) return null;
    return V(M(N(v)) + " est " + (c ? "le carré" : "le cube") + " de quel nombre entier ?", n, M(n + (c ? "^2" : "^3") + " = " + N(v)) + ".", "ecrire-puissance2", [], [TR(c ? v / 2 : v / 3, (c ? "Le carré" : "Le cube") + " n'est pas le " + (c ? "double" : "triple") + ".")].filter((t) => Number.isInteger(t.v) && t.v !== n)); };
  const exprLettre = () => { const a = ri(2, 6), b = ri(1, 9), c = ri(1, 9), x = ri(2, 6), t = pk([0, 1]), e = t ? a + "x^2 + " + b + "x" : a + "x^2 - " + c, v = t ? a * x * x + b * x : a * x * x - c; if (v <= 0) return null;
    return V("Calcule " + M(e) + " pour " + M("x = " + x) + ".", v, M(t ? a + " \\times " + x + "^2 + " + b + " \\times " + x + " = " + a + " \\times " + x * x + " + " + b * x + " = " + v : a + " \\times " + x + "^2 - " + c + " = " + a * x * x + " - " + c + " = " + v) + ".", "expr-lettre", [GR(M(x + "^2") + " = ?", x * x, M(x * x) + ".")], [TR(t ? (a * x) ** 2 + b * x : (a * x) ** 2 - c, "Le carré porte sur x seulement, pas sur " + a + "x.")]); };
  const carreCube = () => { const n = ri(2, 6);
    return V("Le carré d'un nombre entier vaut " + M(n * n) + ". Que vaut son cube ?", n ** 3, "Le nombre est " + n + " (" + M(n + "^2 = " + n * n) + ") ; son cube : " + M(n + "^3 = " + n ** 3) + ".", "carre-cube2", [GR("Quel est ce nombre ?", n, M(n) + ".")], [TR(n * n * 3 / 2, "Retrouve d'abord le nombre."), TR(n * n * n * n, "Le cube de " + n + ", pas le carré de " + n * n + ".")].filter((t) => Number.isInteger(t.v))); };
  const expr1 = () => { const a = ri(2, 9), b = ri(2, 9), t = pk([0, 1]), e = t ? a + " \\times " + b + "^2" : a + "^2 + " + b, v = t ? a * b * b : a * a + b;
    return V("Calcule " + M(e) + ".", v, "Le carré d'abord : " + M(e + " = " + (t ? a + " \\times " + b * b : a * a + " + " + b) + " = " + v) + ".", "expr1", [], [TR(t ? (a * b) ** 2 : (a + b) ** 2, "Le carré porte seulement sur le nombre juste avant l'exposant.")]); };
  add("pow9", 1, [gen("pow9", 1, "carre-cube"), carreTable, cube10, ecrirePuiss(1), expr1]);
  add("pow9", 2, [old("pow9", 2, ["erreur"]), gen("pow9", 3, "expr-puiss"), ecrirePuiss(2), cube10, carreTable]);
  add("pow9", 3, [gen("pow9", 3, "expr-puiss"), exprLettre, carreCube, ecrirePuiss(2), old("pow9", 2, ["erreur"])]);
  T5.pow9 = [["Carrés et cubes ; 10³", ["carre-cube", "carre-table", "cube-table", "cube10", "cube-volume", "carre-cube2"]], ["Écrire un nombre comme un carré ou un cube", ["ecrire-puissance*"]], ["Expressions avec des puissances (priorités, lettre)", ["expr-puiss", "erreur", "expr-lettre", "expr1"]]];
  C5.pow9 = ["Carré ou cube, carrés de 0 à 12, 10³, écrire une puissance", "Erreur 2 × 3², expression avec puissances, carré de quel nombre, volume du cube", "Expressions, valeur de ax² + bx, carré puis cube, carré ou cube de quel nombre"];

  /* ---------- tradexpr (5e.NC.11, 12) ---------- */
  const natureCalc = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), L = lv === 1 ? [[a + " \\times (" + b + " + " + c + ")", "produit"], ["(" + a + " + " + b + ") + " + c, "somme"], [a + " + " + b + " \\times " + c, "somme"], [a * b + " - " + b + " \\times " + c, "différence"], ["(" + a + " + " + b + ") \\times " + c, "produit"]] : [["(" + a + " + " + b + ") \\times (" + c + " - 1)", "produit"], [a + " \\times " + b + " + " + c + " \\times " + a, "somme"], [a + " \\times (" + b + " + " + c + ") - " + c, "différence"], ["(" + (a + b + c) + " - " + b + ") \\times " + c, "produit"]], e = pk(L);
    return choose("Le calcul " + M(e[0]) + " est :", [["une somme", e[1] === "somme"], ["une différence", e[1] === "différence"], ["un produit", e[1] === "produit"]], "C'est la DERNIÈRE opération effectuée (priorités) qui donne le nom du calcul : ici " + (e[1] === "produit" ? "un produit" : "une " + e[1]) + ".", lv === 1 ? "nature" : "nature2"); };
  const probExpr = () => { const a = ri(30, 80), p = pk([8, 9, 7.5, 6.5]), b = ri(20, 60), q = pk([5, 6, 4.5]), v = r6(a * p + b * q);
    return V("Un cinéma vend " + a + " places à " + M(N(p)) + " € et " + b + " places à " + M(N(q)) + " €. Écris la recette en une seule expression, puis calcule-la (en €).", v, M(a + " \\times " + N(p) + " + " + b + " \\times " + N(q) + " = " + N(r6(a * p)) + " + " + N(r6(b * q)) + " = " + N(v)) + " €.", "probleme-expr", [GR("Recette des places à " + N(p).replace("{,}", ",") + " € ?", r6(a * p), M(N(r6(a * p))) + " €.")], [TR(r6((a + b) * (p + q)), "Chaque groupe de places a son prix : on multiplie, puis on ajoute.")]); };
  add("tradexpr", 1, [old("tradexpr", 1, ["double-somme", "triple-diff"]), old("tradexpr", 1, ["quotient-somme", "somme-produit"]), natureCalc(1), old("tradexpr", 2, ["litteral"])]);
  add("tradexpr", 2, [old("tradexpr", 2, ["diff-prod-quot", "prod-somme-diff"]), old("tradexpr", 2, ["moitie-produit"]), old("tradexpr", 2, ["litteral"]), natureCalc(2), probExpr]);
  add("tradexpr", 3, [old("tradexpr", 3, ["carre-somme*", "somme-carres"]), old("tradexpr", 3, ["carre-diff", "diff-carre", "moitie-carre"]), probExpr, natureCalc(2)]);
  T5.tradexpr = [["Calculer à partir d'une phrase", ["double-somme", "triple-diff", "quotient-somme", "somme-produit", "diff-prod-quot", "prod-somme-diff", "moitie-produit", "carre-somme*", "somme-carres"]], ["Traduire une phrase en expression littérale", ["litteral", "carre-diff", "diff-carre", "moitie-carre"]], ["Nommer un calcul : somme, différence, produit", ["nature*"]], ["Traduire un problème en une seule expression", ["probleme-expr"]]];
  C5.tradexpr = ["Double d'une somme, quotient d'une somme, nommer un calcul, expression littérale", "Différence d'un produit et d'un quotient, moitié d'un produit, expression littérale, nommer, problème", "Carré d'une somme, expressions avec carrés, problème en une expression, nommer"];

  /* ---------- structexpr (5e.NC.62 : somme ou produit) ---------- */
  const natureLit = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), L = lv === 1 ? [[a + "x + " + b, "somme"], [a + "(x + " + b + ")", "produit"], [a + "x \\times " + b, "produit"], ["x^2 + " + b, "somme"]] : [[a + "(x + " + b + ") - " + a, "somme"], ["(x + " + a + ")(x + " + b + ")", "produit"], [a + "x^2 + " + b + "x", "somme"], ["(" + a + "x + " + b + ") \\times " + a, "produit"], ["x(x + " + b + ") + " + a + "x", "somme"]], e = pk(L);
    return choose("L'expression " + M(e[0]) + " est :", [["une somme", e[1] === "somme"], ["un produit", e[1] === "produit"]], "On regarde la dernière opération à effectuer : " + (e[1] === "produit" ? "une multiplication, c'est un produit." : "une addition (ou soustraction), c'est une somme."), lv === 1 ? "nature-expr" : "nature-expr2"); };
  const termeVal = () => { const a = ri(2, 9), k = ri(2, 6), b = ri(1, 9), x = ri(2, 7), first = R.rand() < 0.5, v = first ? a * x : k * (x + b);
    return V("La somme " + M("A = " + a + "x + " + k + "(x + " + b + ")") + " a deux termes. Calcule son " + (first ? "premier" : "second") + " terme pour " + M("x = " + x) + ".", v, "Premier terme : " + M(a + "x") + " ; second terme : " + M(k + "(x + " + b + ")") + ". Pour " + M("x = " + x) + " : " + M(first ? a + " \\times " + x + " = " + v : k + " \\times (" + x + " + " + b + ") = " + v) + ".", "terme-valeur", [], [TR(a * x + k * (x + b), "On demande UN terme, pas toute la somme."), TR(first ? k * (x + b) : a * x, "Le premier terme est " + a + "x, le second " + k + "(x + " + b + ").")]); };
  add("structexpr", 1, [old("structexpr", 1, ["compter"]), termeVal, natureLit(1), old("structexpr", 3, ["phrase"])]);
  add("structexpr", 2, [old("structexpr", 2, ["terme"]), old("structexpr", 2, ["facteur"]), natureLit(2), old("structexpr", 3, ["phrase"])]);
  add("structexpr", 3, [old("structexpr", 3, ["commun2", "commun-carre"]), old("structexpr", 3, ["phrase"]), natureLit(2), old("structexpr", 2, ["terme", "facteur"])]);
  T5.structexpr = [["Somme ou produit : la dernière opération", ["nature-expr*"]], ["Termes, facteurs, coefficients", ["compter", "terme-valeur", "terme", "facteur"]], ["Écrire une expression à partir d'une phrase", ["phrase"]], ["Repérer un facteur commun", ["commun*"]]];
  C5.structexpr = ["Compter les termes, coefficient, somme ou produit, phrase", "Second terme, premier facteur, somme ou produit, phrase", "Facteur commun, phrase, somme ou produit, terme ou facteur"];

  /* ---------- expressions : réponse littérale (spec expr), décimaux écrits avec un point dans spec, une virgule à l'affichage ---------- */
  const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
  const lin = (a, b, v = "x") => (a === 1 ? "" : String(r6(a))) + v + (b ? (b > 0 ? "+" : "-") + String(r6(Math.abs(b))) : "");
  const linT = (a, b, v = "x") => (a === 1 ? "" : N(a)) + v + (b ? (b > 0 ? " + " : " - ") + N(Math.abs(b)) : "");

  /* ---------- litelab (5e.NC.59, PF.16 : produire des formules) ---------- */
  const formPerim = () => { const f = pk([["d'un carré de côté " + M("c"), "4c", "4c", "c"], ["d'un rectangle de longueur " + M("L") + " et de largeur " + M("\\ell") + " (écris l à la place de ℓ)", "2L+2l", "2L + 2\\ell", "L"], ["d'un triangle équilatéral de côté " + M("a"), "3a", "3a", "a"], ["d'un hexagone régulier de côté " + M("c"), "6c", "6c", "c"]]);
    return QE("Écris le périmètre " + f[0] + ".", f[1], "Périmètre : " + M(f[2]) + ".", "formule-perim"); };
  const situation1 = () => { const k = ri(3, 9), t = pk([["Un cahier coûte " + M("a") + " €. Écris le prix de " + k + " cahiers.", k + "a", k + "a"], ["Léo a " + M("n") + " billes ; il en gagne " + k + ". Écris son nombre de billes.", "n+" + k, "n + " + k], ["Un car transporte " + M("p") + " passagers ; " + k + " descendent. Écris le nombre de passagers restants.", "p-" + k, "p - " + k], ["Une boîte contient " + M("b") + " biscuits. Écris le nombre de biscuits dans " + k + " boîtes.", k + "b", k + "b"]]);
    return QE(t[0], t[1], M(t[2]) + ".", "situation1"); };
  add("litelab", 1, [old("litelab", 1, ["phrase", "phrase-somme"]), old("litelab", 1, ["carre"]), formPerim, situation1]);
  add("litelab", 2, [old("litelab", 2, ["aire"]), old("litelab", 2, ["perim"]), old("litelab", 2, ["entiers"]), old("litelab", 1, ["phrase-somme"]), situation1]);
  const phrase3 = () => { const k = ri(2, 5), b = ri(2, 9), t = pk([0, 1]);
    return t ? QE("Écris puis réduis : « le " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " de la somme de " + M("x") + " et de " + b + ", augmenté de " + M("x") + " ».", lin(k + 1, k * b), M(k + "(x + " + b + ") + x = " + k + "x + " + k * b + " + x = " + (k + 1) + "x + " + k * b) + ".", "phrase3", "reduced")
      : QE("Écris puis réduis : « la somme de " + M("x") + ", de son " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " et de " + b + " ».", lin(k + 1, b), M("x + " + k + "x + " + b + " = " + (k + 1) + "x + " + b) + ".", "phrase3", "reduced"); };
  add("litelab", 3, [phrase3, old("litelab", 3, ["magie"]), old("litelab", 3, ["age", "taxi", "prix"]), old("litelab", 3, ["decoupe"]), old("litelab", 2, ["aire", "perim"])]);
  T5.litelab = [["Traduire une phrase en expression littérale", ["phrase*", "carre"]], ["Formules de périmètre et d'aire", ["formule-perim", "aire", "perim", "decoupe"]], ["Modéliser une situation (prix, âges, tour de magie)", ["situation1", "entiers", "magie", "age", "taxi", "prix"]]];
  C5.litelab = ["Phrase, carré d'une somme, périmètre d'une figure, situation simple", "Aire et périmètre d'un rectangle, entiers consécutifs, phrase, situation", "Tour de magie, âges, taxi, prix, aire d'une découpe"];

  /* ---------- valnum (5e.NC.53, 54, 60 : substitution, valeurs positives) ---------- */
  const subst1 = (lv) => () => { const a = ri(2, 9), b = ri(1, 12), x = lv === 1 ? ri(2, 9) : ri(11, 49) / 10, t = pk([0, 1, 2]), e = t === 0 ? a + "x + " + b : t === 1 ? a + "(x + " + b + ")" : b * 10 + " - " + a + "x", v = r6(t === 0 ? a * x + b : t === 1 ? a * (x + b) : b * 10 - a * x); if (v < 0) return null;
    return V("Calcule " + M(e) + " pour " + M("x = " + N(x)) + ".", v, "On remplace " + M("x") + " par " + M(N(x)) + " : " + M(t === 0 ? a + " \\times " + N(x) + " + " + b : t === 1 ? a + " \\times (" + N(x) + " + " + b + ")" : b * 10 + " - " + a + " \\times " + N(x)) + " " + M("= " + N(v)) + ".", lv === 1 ? "subst1" : "subst-dec", [], (t === 1 ? [TR(r6(a * x + b), "Le " + a + " multiplie toute la parenthèse.")] : t === 2 ? [TR(r6((b * 10 - a) * x), "La multiplication est prioritaire sur la soustraction.")] : []).filter((q) => q.v !== v && q.v >= 0)); };
  const subst2 = (lv) => () => { const a = lv === 1 ? ri(2, 9) : ri(11, 59) / 10, b = lv === 1 ? ri(2, 9) : ri(2, 9), t = pk(lv === 3 ? [2, 3] : [0, 1]), e = ["2a + 3b", "a \\times b - a", "a^2 + 2b", "3a^2 - b"][t], v = r6([2 * a + 3 * b, a * b - a, a * a + 2 * b, 3 * a * a - b][t]); if (v < 0) return null;
    return V("Calcule " + M(e) + " pour " + M("a = " + N(a)) + " et " + M("b = " + N(b)) + ".", v, "On remplace : " + M(["2 \\times " + N(a) + " + 3 \\times " + N(b), N(a) + " \\times " + N(b) + " - " + N(a), N(a) + "^2 + 2 \\times " + N(b), "3 \\times " + N(a) + "^2 - " + N(b)][t] + " = " + N(v)) + ".", "subst2", [], [TR(t === 2 ? r6(2 * a + 2 * b) : t === 3 ? r6(9 * a * a - b) : r6(a + b), t >= 2 ? "Le carré porte sur a seulement." : "Remplace chaque lettre par sa valeur.")].filter((q) => q.v !== v && q.v >= 0)); };
  const formulePrix = () => { const f = pk([["Le prix d'une location de voiture est " + M("P = 25 + 0{,}3k") + " (en €), où " + M("k") + " est le nombre de kilomètres. Calcule " + M("P") + " pour ", (k) => 25 + 0.3 * k, [80, 120, 150, 210], "€", "k"], ["La température en degrés Fahrenheit est " + M("F = 1{,}8C + 32") + ", où " + M("C") + " est la température en degrés Celsius. Calcule " + M("F") + " pour ", (c) => 1.8 * c + 32, [10, 15, 20, 25, 35], "°F", "C"], ["Le nombre de chaises autour de " + M("n") + " tables carrées mises bout à bout est " + M("2n + 2") + ". Calcule-le pour ", (n) => 2 * n + 2, [8, 12, 15, 25], "chaises", "n"]]), x = pk(f[2]), v = r6(f[1](x));
    return V(f[0] + M(f[4] + " = " + x) + ".", v, "On remplace : " + M("= " + N(v)) + " " + f[3] + ".", "formule-prix", [], []); };
  const substCarre = () => { const a = ri(2, 5), b = ri(1, 9), c = ri(1, 9), x = ri(2, 6), v = a * x * x - b * x + c; if (v < 0) return null;
    return V("Calcule " + M(a + "x^2 - " + b + "x + " + c) + " pour " + M("x = " + x) + ".", v, M(a + " \\times " + x + "^2 - " + b + " \\times " + x + " + " + c + " = " + a * x * x + " - " + b * x + " + " + c + " = " + v) + ".", "subst-carre", [GR(M(x + "^2") + " = ?", x * x, M(x * x) + ".")], [TR((a * x) ** 2 - b * x + c, "Le carré porte sur x seulement.")]); };
  add("valnum", 1, [old("valnum", 1, ["perim", "aire"]), subst1(1), subst2(1), formulePrix]);
  add("valnum", 2, [old("valnum", 2, ["trapeze"]), old("valnum", 2, ["dec"]), subst1(2), subst2(2), formulePrix]);
  add("valnum", 3, [substCarre, subst2(3), formulePrix, old("valnum", 2, ["dec"]), old("valnum", 2, ["trapeze"])]);
  T5.valnum = [["Remplacer une lettre par un nombre", ["subst1", "subst-dec", "dec", "subst-carre"]], ["Utiliser une formule (périmètre, aire, prix, température)", ["perim", "aire", "trapeze", "formule-prix"]], ["Expressions à deux lettres", ["subst2"]]];
  C5.valnum = ["Formule du périmètre ou de l'aire, 3x + 5 pour x entier, deux lettres, formule de prix", "Aire d'un trapèze, carré pour x décimal, x décimal, deux lettres décimales, formule", "ax² − bx + c, carrés à deux lettres, formule, x décimal, trapèze"];

  /* ---------- eqverif (5e.NC.61 : tester une égalité) ---------- */
  const testEg = (lv) => () => { const x = lv === 1 ? ri(2, 9) : lv === 2 ? ri(11, 49) / 10 : ri(2, 6), a = ri(2, 7), b = ri(1, 12), c = ri(2, 9), vrai = R.rand() < 0.5; if (c === a) return null;
    let L, Rr, d; if (lv < 3) { d = r6(a * x + b - c * x); if (!vrai) d = r6(d + pk([1, 2, -1])); L = a + "x + " + N(b); Rr = c + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
    else { d = r6(x * x + b - a * x); if (!vrai) d = r6(d + pk([1, 3])); L = "x^2 + " + b; Rr = a + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
    const gv = lv < 3 ? r6(a * x + b) : x * x + b, dv = lv < 3 ? r6(c * x + d) : r6(a * x + d), ok = Math.abs(gv - dv) < 1e-9;
    return choose("L'égalité " + M(L + " = " + Rr) + " est-elle vraie pour " + M("x = " + N(x)) + " ?", [["Oui", ok, "Calcule chaque membre."], ["Non", !ok, "Les deux membres valent " + N(gv).replace("{,}", ",") + "."]], "Membre de gauche : " + M(N(gv)) + " ; membre de droite : " + M(N(dv)) + " : " + (ok ? "l'égalité est vraie." : "elle est fausse pour cette valeur."), lv === 1 ? "test-egalite" : lv === 2 ? "test-egalite-dec" : "test-egalite-carre"); };
  const contreEx = () => { const t = pk([["Le double d'un nombre est toujours plus grand que ce nombre.", [0, 1, 3], 0, "Pour 0 : 2 × 0 = 0, qui n'est pas plus grand que 0."], ["Le carré d'un nombre est toujours plus grand que ce nombre.", [0.5, 2, 3], 0.5, "Pour 0,5 : 0,5 × 0,5 = 0,25, plus petit que 0,5."], ["Un nombre multiplié par lui-même donne toujours un nombre pair.", [2, 3, 4], 3, "Pour 3 : 3 × 3 = 9, qui est impair."], ["La somme de deux nombres impairs est toujours impaire.", [1, 3, 5], null, ""]]);
    if (t[2] === null) return null;
    return V("Paul affirme : « " + t[0] + " » Lequel de ces nombres est un contre-exemple : " + t[1].map((x) => M(N(x))).join(" ; ") + " ?", t[2], t[3] + " Un seul contre-exemple suffit à prouver que l'affirmation est fausse.", "contre-exemple", [], t[1].filter((x) => x !== t[2]).map((x) => TR(x, "Pour " + String(x).replace(".", ",") + ", l'affirmation est vraie : ce n'est pas un contre-exemple."))); };
  add("eqverif", 1, [gen("eqverif", 1, "parmi"), testEg(1), testEg(2), contreEx]);
  add("eqverif", 2, [testEg(2), old("eqverif", 3, ["v27-ver-seul"]), gen("eqverif", 1, "parmi"), contreEx, gen("eqverif", 3, "combien-sol")]);
  add("eqverif", 3, [gen("eqverif", 3, "combien-sol"), old("eqverif", 3, ["v27-ver-seul"]), testEg(3), contreEx]);
  T5.eqverif = [["Tester une égalité pour une valeur", ["test-egalite*"]], ["Trouver une solution parmi plusieurs nombres", ["parmi", "v27-ver-seul", "combien-sol"]], ["Égalité toujours vraie ? contre-exemple", ["contre-exemple"]]];
  C5.eqverif = ["Solution parmi trois nombres, tester une égalité, contre-exemple", "Tester avec un décimal, une seule solution, contre-exemple, combien de solutions", "Combien de solutions, une seule solution, égalité avec x², contre-exemple"];

  /* ---------- distrib (5e.NC.14, 63 : distributivité simple, k positif ; double distributivité : 4e) ---------- */
  const distNum = (lv) => () => { const k = lv === 1 ? ri(3, 9) : ri(12, 48), t = pk(lv === 1 ? [101, 102, 103, 99, 98] : [101, 99, 1001, 999]), v = k * t, d = t - (t > 500 ? 1000 : 100);
    return V("Calcule astucieusement " + M(k + " \\times " + N(t)) + ".", v, M(k + " \\times " + N(t) + " = " + k + " \\times (" + (t > 500 ? "1\\,000" : "100") + (d > 0 ? " + " + d : " - " + -d) + ") = " + N(k * (t - d)) + (d > 0 ? " + " : " - ") + Math.abs(k * d) + " = " + N(v)) + ".", lv === 1 ? "dist-num" : "dist-num2", [GR(M(k + " \\times " + (t > 500 ? "1\\,000" : "100")) + " = ?", k * (t - d), M(N(k * (t - d))) + ".")], [TR(k * (t - d) + d, "Le " + k + " multiplie AUSSI " + Math.abs(d) + ".")]); };
  const factNum = () => { const k = ri(6, 29), a = ri(2, 8), b = 10 - a, m = pk([1, 10]), v = k * 10 * m;
    return V("Calcule astucieusement " + M(k + " \\times " + a * m + " + " + k + " \\times " + b * m) + ".", v, M(k + " \\times " + a * m + " + " + k + " \\times " + b * m + " = " + k + " \\times (" + a * m + " + " + b * m + ") = " + k + " \\times " + 10 * m + " = " + N(v)) + ".", "factor-num", [], [TR(k * a * m + b * m, "Chaque produit contient " + k + ".")]); };
  const devK = (lv) => () => { const k = lv === 1 ? ri(2, 9) : pk([2.5, 1.5, 0.5, 3, 4, 6]), a = lv === 1 ? ri(2, 9) : ri(2, 8), b = lv === 1 ? ri(1, 9) : pk([ri(1, 9), ri(11, 39) / 10]), sg = pk([1, -1]), e = lin(r6(k * a), r6(sg * k * b));
    return QE("Développe : " + M(N(k) + "(" + linT(a, sg * b) + ")") + ".", e, M(N(k) + "(" + linT(a, sg * b) + ") = " + N(k) + " \\times " + a + "x " + (sg > 0 ? "+" : "-") + " " + N(k) + " \\times " + N(b) + " = " + linT(r6(k * a), r6(sg * k * b))) + ".", lv === 1 ? "simple5" : "dist-dec", "expanded"); };
  const devRed = (lv) => () => { const k = ri(2, 6), a = ri(1, 6), b = ri(1, 9), c = ri(1, 9), d = lv === 3 ? ri(1, 9) : 0, m = lv === 3 ? ri(2, 5) : 0, e = lin(k * a + c + m, k * b + m * d);
    const T = N(k) + "(" + linT(a, b) + ") + " + c + "x" + (lv === 3 ? " + " + m + "(x + " + d + ")" : "");
    return QE("Développe et réduis : " + M(T) + ".", e, M(T + " = " + k * a + "x + " + k * b + " + " + c + "x" + (lv === 3 ? " + " + m + "x + " + m * d : "") + " = " + linT(k * a + c + m, k * b + m * d)) + ".", lv === 3 ? "deux-dev" : "dev-reduire", "reduced"); };
  const aireDist = () => { const k = ri(3, 9), b = ri(2, 12);
    return QE("Un rectangle a pour largeur " + M(k + "\\ \\text{cm}") + " et pour longueur " + M("(x + " + b + ")\\ \\text{cm}") + ". Écris son aire sous forme développée.", lin(k, k * b), M(k + "(x + " + b + ") = " + k + "x + " + k * b) + " (cm²) : c'est l'aire de deux rectangles accolés, " + M(k + " \\times x") + " et " + M(k + " \\times " + b) + ".", "aire-dist", "expanded"); };
  add("distrib", 1, [devK(1), old("distrib", 1, ["v27-dist-aire"]), distNum(1), factNum, devRed(1)]);
  add("distrib", 2, [devK(2), devRed(1), distNum(2), aireDist, old("distrib", 1, ["v27-dist-aire"])]);
  add("distrib", 3, [devRed(3), aireDist, distNum(2), devK(2), factNum]);
  T5.distrib = [["Développer k(a + b), k(a − b)", ["simple5", "dist-dec", "v27-dist-aire", "aire-dist"]], ["Calcul mental par distributivité", ["dist-num*", "factor-num"]], ["Développer et réduire", ["dev-reduire", "deux-dev"]]];
  C5.distrib = ["k(ax + b), aire d'un rectangle, 7 × 102, 13 × 7 + 13 × 3, développer et réduire", "k décimal, développer et réduire, 23 × 99, aire développée", "Deux développements, aire, 37 × 101, k décimal, factoriser un calcul"];

  /* ---------- reduire (5e.NC.64 : ax + b, a et b décimaux) ---------- */
  const red = (lv) => () => { const dec = lv > 1, P = () => (dec ? pk([ri(2, 9), ri(11, 59) / 10]) : ri(1, 9)), a = P(), b = P(), c = P(), d = P(), s1 = lv === 3 ? pk([1, -1]) : 1, s2 = lv >= 2 ? pk([1, -1]) : 1, A = r6(a + s1 * c), B = r6(b + s2 * d); if (A <= 0 || A === 1 && lv === 1) return null;
    const T = linT(a, b) + (s1 > 0 ? " + " : " - ") + N(c) + "x" + (s2 > 0 ? " + " : " - ") + N(d);
    return QE("Réduis : " + M(T) + ".", lin(A, B), "On regroupe les termes en " + M("x") + " et les nombres : " + M("(" + N(a) + (s1 > 0 ? " + " : " - ") + N(c) + ")x + (" + N(b) + (s2 > 0 ? " + " : " - ") + N(d) + ") = " + linT(A, B)) + ".", lv === 1 ? "red1" : lv === 2 ? "red-dec" : "red-moins", "reduced"); };
  const redPerim = () => { const a = ri(1, 4), b = ri(1, 9), c = ri(1, 4), d = pk([0.5, 1.5, 2.5, 3]), e = ri(1, 3);
    return QE("Un triangle a des côtés de longueurs " + M(linT(a, b)) + ", " + M(c + "x") + " et " + M(linT(e, d)) + " (en cm). Écris son périmètre sous forme réduite.", lin(a + c + e, r6(b + d)), M(linT(a, b) + " + " + c + "x + " + linT(e, d) + " = " + linT(a + c + e, r6(b + d))) + ".", "red-perim", "reduced"); };
  const redErr = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
    return QE("Lina écrit : « " + M(a + "x + " + b + " = " + (a + b) + "x") + " ». Elle se trompe. Réduis correctement " + M(a + "x + " + b + " + " + c + "x") + ".", lin(a + c, b), "On n'additionne pas des " + M("x") + " et des nombres : " + M(a + "x + " + b + " + " + c + "x = " + (a + c) + "x + " + b) + ".", "red-erreur", "reduced"); };
  const redVal = () => { const a = ri(2, 6), b = ri(1, 9), c = ri(1, 5), d = ri(1, 9), x = ri(2, 9), v = (a + c) * x + b + d;
    return V("Réduis " + M(a + "x + " + b + " + " + c + "x + " + d) + ", puis calcule sa valeur pour " + M("x = " + x) + ".", v, "Forme réduite : " + M((a + c) + "x + " + (b + d)) + " ; pour " + M("x = " + x) + " : " + M((a + c) + " \\times " + x + " + " + (b + d) + " = " + v) + ".", "red-valeur", [GR("Coefficient de x après réduction ?", a + c, M(a + c) + ".")], [TR(a * c * x + b + d, "On ADDITIONNE les coefficients de x.")]); };
  add("reduire", 1, [red(1), red(1), old("reduire", 1, ["lin"]), redErr, redVal]);
  add("reduire", 2, [red(2), redPerim, redErr, redVal]);
  add("reduire", 3, [red(3), redPerim, red(2), redVal, redErr]);
  T5.reduire = [["Réduire ax + b (regrouper)", ["red1", "red-dec", "red-moins", "lin"]], ["Réduire pour un périmètre, puis calculer", ["red-perim", "red-valeur"]], ["Termes qui ne se regroupent pas (x et nombres)", ["red-erreur"]]];
  C5.reduire = ["Regrouper les x et les nombres, erreur classique, réduire puis calculer", "Coefficients décimaux, périmètre d'un triangle, erreur, réduire puis calculer", "Avec des soustractions, périmètre, coefficients décimaux, réduire puis calculer"];

  /* ---------- factor (5e.NC.03 : 21 = 3 × 7 ; 5e.NC.63 : factoriser ka + kb, k numérique) ---------- */
  const prodTables = (lv) => () => { const a = lv === 1 ? ri(3, 9) : pk([7, 11, 13, 17]), b = lv === 1 ? ri(3, 9) : ri(3, 13), n = a * b; if (a === b) return null;
    return V("Complète : " + M(N(n) + " = " + a + " \\times \\ldots") + ".", b, M(a + " \\times " + b + " = " + n) + ".", lv === 1 ? "produit-tables" : "produit-tables2", [], [TR(n - a, "C'est un PRODUIT : on cherche le facteur qui manque.")]); };
  const factK = (lv) => () => { const k = lv === 1 ? ri(2, 9) : ri(2, 12), a = ri(1, 9), b = ri(1, 9), sg = pk([1, -1]); if (gcd(a, b) !== 1 || a === 1 && lv > 1) return null;
    return QE("Factorise : " + M(linT(k * a, sg * k * b)) + ".", k + "(" + lin(a, sg * b) + ")", M(linT(k * a, sg * k * b) + " = " + k + " \\times " + a + "x " + (sg > 0 ? "+" : "-") + " " + k + " \\times " + b + " = " + k + "(" + linT(a, sg * b) + ")") + ".", lv === 1 ? "factor-k" : "factor-k2", "product", [GR("Plus grand facteur commun de " + k * a + " et " + k * b + " ?", k, M(k) + ".")]); };
  const facteurCommun = () => { const k = ri(2, 9), xs = [ri(1, 9), ri(1, 9), ri(1, 9)]; if (gcd(gcd(xs[0], xs[1]), xs[2]) !== 1) return null;
    return V("Quel est le plus grand nombre entier qui divise tous les coefficients de " + M(k * xs[0] + "x + " + k * xs[1] + "y + " + k * xs[2]) + " ?", k, M(k * xs[0] + "x + " + k * xs[1] + "y + " + k * xs[2] + " = " + k + "(" + xs[0] + "x + " + xs[1] + "y + " + xs[2] + ")") + ".", "facteur-commun", [], [TR(k * gcd(xs[0], xs[1]) === k ? 1 : k * gcd(xs[0], xs[1]), "Il doit diviser AUSSI " + k * xs[2] + ".")].filter((t) => t.v !== k)); };
  const factCalc = (lv) => () => { const k = lv === 1 ? ri(11, 49) : pk([2.5, 1.5, 3.7, 0.8, 12.5]), a = ri(2, 8), b = (lv === 3 ? 100 : 10) - a, v = r6(k * (a + b));
    return V("Calcule astucieusement " + M(N(k) + " \\times " + a + " + " + N(k) + " \\times " + b) + ".", v, M(N(k) + " \\times (" + a + " + " + b + ") = " + N(k) + " \\times " + (a + b) + " = " + N(v)) + ".", lv === 1 ? "factor-calc" : "factor-calc2", [], [TR(r6(k * a + b), "Les deux produits contiennent " + N(k).replace("{,}", ",") + ".")]); };
  add("factor", 1, [prodTables(1), factK(1), factCalc(1), facteurCommun, old("factor", 1, ["nombre"])]);
  add("factor", 2, [prodTables(2), factK(2), factCalc(2), old("factor", 1, ["nombre"])]);
  add("factor", 3, [factK(2), facteurCommun, factCalc(3), prodTables(2), old("factor", 1, ["nombre"])]);
  T5.factor = [["Écrire un entier comme produit (tables)", ["produit-tables*"]], ["Factoriser ka + kb (facteur numérique)", ["nombre", "factor-k*", "facteur-commun"]], ["Calcul astucieux par factorisation", ["factor-calc*"]]];
  C5.factor = ["Produit de deux facteurs, factoriser 3x + 6, 17 × 6 + 17 × 4, facteur commun", "56 = 7 × …, factoriser, facteur décimal, mise en facteur", "Factoriser, facteur commun à trois termes, k × 37 + k × 63, produit"];

  /* ---------- eq1 (5e.NC.19, 35, 69, 70 : ax = c et x + b = c, méthodes arithmétiques) ---------- */
  const eqAdd = (lv) => () => { const b = lv === 1 ? ri(2, 30) : ri(11, 99) / 10, x = lv === 1 ? ri(2, 40) : ri(11, 99) / 10, t = pk([0, 1]), c = r6(t ? x + b : x - b); if (c <= 0) return null;
    return V("Résous : " + M(t ? "x + " + N(b) + " = " + N(c) : "x - " + N(b) + " = " + N(c)) + ".", x, "Pour compléter " + (t ? "une addition, on soustrait : " + M("x = " + N(c) + " - " + N(b)) : "une soustraction, on ajoute : " + M("x = " + N(c) + " + " + N(b))) + " " + M("= " + N(x)) + ".", lv === 1 ? "eq-add" : "eq-add-dec", [], [TR(t ? r6(c + b) : r6(c - b), "Vérifie en remplaçant x dans l'équation.")].filter((q) => q.v > 0 && q.v !== x)); };
  const eqMul = (lv) => () => { const a = ri(2, 9), x = lv === 1 ? ri(2, 15) : lv === 2 ? ri(11, 99) / 10 : ri(3, 40) / 4, c = r6(a * x); if (String(c).split(".")[1] && String(c).split(".")[1].length > 2) return null;
    return V("Résous : " + M(a + "x = " + N(c)) + ".", x, M(a + "x") + " veut dire " + M(a + " \\times x") + " : " + M("x = " + N(c) + " \\div " + a + " = " + N(x)) + ".", lv === 1 ? "eq-mul" : "eq-mul-dec", [], [TR(r6(c - a), a + "x signifie " + a + " × x : on divise."), TR(r6(c * a), "On divise par " + a + ".")]); };
  const eqQuot = () => { const a = pk([3, 6, 7, 9, 11, 12]), c = ri(1, 20); if (gcd(a, c) !== 1 || c % a === 0) return null;
    return VF("Résous " + M(a + "x = " + c) + " (donne la solution sous forme de fraction).", c / a, "La solution est le quotient de " + c + " par " + a + " : " + M("x = " + Fr(c, a)) + " (car " + M(a + " \\times " + Fr(c, a) + " = " + c) + ").", "eq-quot", [], [TR(a / c, "C'est " + c + " ÷ " + a + ", pas l'inverse.")]); };
  const eqFr = () => { const [b, d] = pk([[3, 4], [2, 3], [4, 6], [5, 2], [6, 4]]), n1 = ri(1, b - 1), n2 = ri(1, 2 * d), l = (b * d) / gcd(b, d), x = (n2 * l) / d - (n1 * l) / b; if (x <= 0 || gcd(n1, b) !== 1) return null;
    return VF("Résous : " + M("x + " + Fr(n1, b) + " = " + Fr(n2, d)) + " (fraction simplifiée).", x / l, M("x = " + Fr(n2, d) + " - " + Fr(n1, b) + " = " + Fr((n2 * l) / d, l) + " - " + Fr((n1 * l) / b, l) + " = " + FrS(x, l)) + ".", "eq-fraction", [], []); };
  const eqPb = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [2, 3, 4]); let q, v, eq;
    if (t === 0) { const n = ri(3, 8), p = ri(12, 45) / 10; v = p; q = n + " cahiers identiques coûtent " + M(N(r6(n * p))) + " €. On note " + M("x") + " le prix d'un cahier : " + M(n + "x = " + N(r6(n * p))) + ". Quel est le prix d'un cahier (en €) ?"; eq = M("x = " + N(r6(n * p)) + " \\div " + n + " = " + N(p)) + " €."; }
    else if (t === 1) { const a = ri(5, 30), b = ri(10, 50); v = a; q = "Léa avait " + M("x") + " €. Elle reçoit " + b + " € et a maintenant " + (a + b) + " €. Écris l'équation " + M("x + " + b + " = " + (a + b)) + " et donne " + M("x") + "."; eq = M("x = " + (a + b) + " - " + b + " = " + a) + " €."; }
    else if (t === 2) { const c = ri(21, 99) / 10 * 4; v = r6(c / 4); q = "Un carré a un périmètre de " + M(N(r6(c)) + "\\ \\text{cm}") + ". Combien mesure son côté (en cm) ? (équation " + M("4c = " + N(r6(c))) + ")"; eq = M("c = " + N(r6(c)) + " \\div 4 = " + N(v)) + " cm."; }
    else if (t === 3) { const n = pk([4, 5, 8]), x = ri(21, 95) / 10 * (n === 8 ? 1 : 1), T = r6(n * x); if (String(T).split(".")[1] && String(T).split(".")[1].length > 2) return null; v = x; q = "Je pense à un nombre. Je le multiplie par " + n + " et j'obtiens " + M(N(T)) + ". Quel est ce nombre ?"; eq = M(n + "x = " + N(T)) + ", donc " + M("x = " + N(T) + " \\div " + n + " = " + N(x)) + "."; }
    else { const p = ri(120, 480) / 10, r = ri(15, 90) / 10, P = r6(p + r); v = p; q = "Après avoir payé " + M(N(r)) + " € de livraison, une commande revient à " + M(N(P)) + " €. Quel est le prix des articles seuls (en €) ? (équation " + M("x + " + N(r) + " = " + N(P)) + ")"; eq = M("x = " + N(P) + " - " + N(r) + " = " + N(p)) + " €."; }
    return V(q, v, eq, lv === 1 ? "eq-pb1" : "eq-pb2", [], []); };
  add("eq1", 1, [eqAdd(1), eqMul(1), eqPb(1), eqQuot]);
  add("eq1", 2, [eqAdd(2), eqMul(2), eqQuot, eqPb(2)]);
  add("eq1", 3, [eqMul(3), eqFr, eqQuot, eqPb(2), eqAdd(2)]);
  T5.eq1 = [["Équations x + b = c, x − b = c (opération inverse)", ["eq-add*", "eq-fraction"]], ["Équations ax = c (diviser), nombre quotient", ["eq-mul*", "eq-quot"]], ["Modéliser un problème par une équation", ["eq-pb*"]]];
  C5.eq1 = ["x + b = c, ax = c, prix d'un cahier, somme reçue", "Décimaux, solution en fraction, périmètre d'un carré, nombre pensé", "ax = c à solution décimale, x + a/b = c/d, nombre quotient, problèmes"];

  /* ---------- probeq (5e.NC.68, 69 : la lettre inconnue, problèmes à trou) ---------- */
  const pbYaourt = () => { const n = pk([4, 6, 8, 12]), p = ri(25, 95) / 100 * (n === 12 ? 1 : 1), T = r6(n * p); if (String(T).split(".")[1] && String(T).split(".")[1].length > 2) return null;
    return V("Un lot de " + n + " yaourts coûte " + M(N(T)) + " €. On note " + M("x") + " le prix d'un yaourt. Écris l'équation, puis donne " + M("x") + " (en €).", p, "Équation : " + M(n + "x = " + N(T)) + " ; " + M("x = " + N(T) + " \\div " + n + " = " + N(p)) + " €.", "pb-ax", [], [TR(r6(T - n), n + "x signifie " + n + " × x : on divise.")]); };
  const pbAge = () => { const a = ri(8, 15), b = ri(20, 35);
    return V("Le père de Tom a " + b + " ans de plus que lui. Il a " + (a + b) + " ans. On note " + M("x") + " l'âge de Tom : " + M("x + " + b + " = " + (a + b)) + ". Quel âge a Tom ?", a, M("x = " + (a + b) + " - " + b + " = " + a) + " ans.", "pb-xb", [], [TR(a + 2 * b, "On SOUSTRAIT " + b + ".")]); };
  const pbTrou = () => { const f = pk([[2, 5], [3, 4], [1, 3], [3, 5]]), x = f[1] * ri(3, 12), part = (x * f[0]) / f[1], rest = x - part;
    return V("Dans une boîte de chocolats, " + M(Fr(f[0], f[1])) + " sont au lait et les " + rest + " autres sont noirs. Combien y a-t-il de chocolats en tout ?", x, "Les chocolats noirs représentent " + M(Fr(f[1] - f[0], f[1])) + " de la boîte : " + M(Fr(f[1] - f[0], f[1]) + " \\times x = " + rest) + ", donc " + M("x = " + rest + " \\div " + (f[1] - f[0]) + " \\times " + f[1] + " = " + x) + ".", "pb-fraction", [GR("Fraction de chocolats noirs (tape-la) ?", (f[1] - f[0]) / f[1], M(Fr(f[1] - f[0], f[1])) + ".")], [TR(rest + part, "Les " + rest + " chocolats noirs sont une PARTIE de la boîte.")]); };
  add("probeq", 1, [pbYaourt, pbAge, pbTrou, eqPb(1)]);
  add("probeq", 2, [old("probeq", 2, ["reduction"]), pbYaourt, pbTrou, pbAge]);
  add("probeq", 3, [old("probeq", 2, ["fractions"]), pbTrou, old("probeq", 2, ["reduction"]), eqPb(2), pbAge]);
  T5.probeq = [["Choisir l'inconnue, écrire ax = c", ["pb-ax", "reduction", "eq-pb*"]], ["Écrire x + b = c", ["pb-xb"]], ["Problèmes de fractions (une partie connue)", ["fractions", "pb-fraction"]]];
  C5.probeq = ["Prix d'un yaourt, âge, note manquante, prix d'un cahier", "Prix avant réduction, lot de yaourts, partie d'une boîte, âge", "Fractions d'une liste, partie d'une boîte, réduction, problèmes, note"];

  /* ---------- progcalc (5e.NC.11) ---------- */
  add("progcalc", 1, [old("progcalc", 1, ["appliquer", "depart"]), old("progcalc", 1, ["carre"]), old("progcalc", 2, ["remonter"]), old("progcalc", 2, ["expression"])]);
  add("progcalc", 2, [old("progcalc", 2, ["remonter"]), old("progcalc", 2, ["expression"]), old("progcalc", 2, ["equation"]), old("progcalc", 1, ["carre", "depart"])]);
  add("progcalc", 3, [old("progcalc", 3, ["retrouver-etape"]), old("progcalc", 3, ["prouver-constant"]), old("progcalc", 3, ["prouver-egal"]), old("progcalc", 2, ["remonter", "equation"]), old("progcalc", 1, ["appliquer", "depart"])]);
  T5.progcalc = [["Appliquer un programme de calcul", ["appliquer", "depart", "carre"]], ["Remonter un programme (nombre de départ)", ["remonter", "equation"]], ["Écrire le résultat en fonction de x ; prouver", ["expression", "prouver-*", "retrouver-etape"]]];
  C5.progcalc = ["Appliquer, élever au carré, remonter, écrire en fonction de x", "Remonter, expression, nombre de départ, appliquer", "Retrouver une étape, résultat constant, deux programmes égaux, remonter"];

  /* =================== Notions de 5e (Espace et géométrie, Grandeurs et mesures) =================== */
  /* ---------- symetries (5e.EG.14–17 : symétrie axiale, demi-tour) ---------- */
  const centreMil = () => { const d = ri(15, 75) / 10, inv = R.rand() < 0.5;
    return inv ? V(M("A'") + " est le symétrique de " + M("A") + " par rapport au point " + M("O") + ", et " + M("AA' = " + N(r6(2 * d))) + " cm. Combien mesure " + M("OA") + " (en cm) ?", d, M("O") + " est le milieu de " + M("[AA']") + " : " + M(N(r6(2 * d)) + " \\div 2 = " + N(d)) + " cm.", "centre-milieu", [], [TR(r6(2 * d), "O est le MILIEU de [AA'].")])
      : V(M("A'") + " est le symétrique de " + M("A") + " par rapport au point " + M("O") + ", et " + M("OA = " + N(d)) + " cm. Combien mesure " + M("AA'") + " (en cm) ?", r6(2 * d), M("O") + " est le milieu de " + M("[AA']") + " : " + M("AA' = 2 \\times " + N(d) + " = " + N(r6(2 * d))) + " cm.", "centre-milieu", [], [TR(d, "C'est OA ; A' est aussi loin de O, de l'autre côté.")]); };
  const demiTourProp = (lv) => () => { if (lv === 1) { const a = ri(21, 89) / 10; return V("Le segment " + M("[A'B']") + " est le symétrique du segment " + M("[AB]") + " par rapport au point " + M("O") + ", et " + M("AB = " + N(a)) + " cm. Combien mesure " + M("A'B'") + " (en cm) ?", a, "Le demi-tour conserve les longueurs : " + M("A'B' = AB = " + N(a)) + " cm.", "demi-tour-longueur", [], [TR(r6(2 * a), "Le demi-tour ne double pas les longueurs.")]); }
    const x = ri(35, 80), y = ri(30, 75), z = 180 - x - y; if (z < 20) return null;
    return V("Le triangle " + M("A'B'C'") + " est l'image du triangle " + M("ABC") + " par le demi-tour de centre " + M("O") + ". On sait que " + M("\\widehat{A} = " + x + "°") + " et " + M("\\widehat{B} = " + y + "°") + ". Combien mesure " + M("\\widehat{C'}") + " (en degrés) ?", z, M("\\widehat{C} = 180° - " + x + "° - " + y + "° = " + z + "°") + " ; le demi-tour conserve les angles : " + M("\\widehat{C'} = " + z + "°") + ".", "demi-tour-angle", [GR(M("\\widehat{C}") + " ?", z, M(z + "°") + ".")], [TR(x + y, "Calcule le troisième angle : 180° − " + x + "° − " + y + "°.")]); };
  const demiTourGrad = (lv) => () => { const a = lv === 2 ? ri(1, 6) : ri(5, 45) / 10, o = lv === 2 ? a + ri(1, 5) : r6(a + ri(5, 35) / 10), v = r6(2 * o - a);
    return V("Sur une droite graduée, " + M("A") + " a pour abscisse " + M(N(a)) + " et " + M("O") + " a pour abscisse " + M(N(o)) + ". Quelle est l'abscisse du symétrique " + M("A'") + " de " + M("A") + " par rapport à " + M("O") + " ?", v, M("O") + " est le milieu de " + M("[AA']") + " : " + M("A") + " est à " + M(N(r6(o - a))) + " de " + M("O") + ", donc " + M("A'") + " a pour abscisse " + M(N(o) + " + " + N(r6(o - a)) + " = " + N(v)) + ".", lv === 2 ? "demi-tour-graduee" : "demi-tour-graduee2", [GR("Distance de " + M("A") + " à " + M("O") + " ?", r6(o - a), M(N(r6(o - a)))) ], [TR(r6(o - a), "C'est la distance AO ; on demande l'abscisse de A'."), TR(r6(o + a), "A' est à la même distance de O que A, de l'autre côté.")]); };
  const demiTourPara = () => { const b = ri(25, 79) / 10, c = ri(25, 79) / 10; if (b === c) return null; const v = r6(2 * (b + c));
    return V("Dans le triangle " + M("ABC") + ", " + M("AB = " + N(b)) + " cm et " + M("AC = " + N(c)) + " cm. " + M("O") + " est le milieu de " + M("[BC]") + " et " + M("A'") + " est le symétrique de " + M("A") + " par rapport à " + M("O") + ". Quel est le périmètre du quadrilatère " + M("ABA'C") + " (en cm) ?", v, "Le demi-tour de centre " + M("O") + " échange " + M("B") + " et " + M("C") + " : " + M("A'C = AB") + " et " + M("A'B = AC") + ". " + M("ABA'C") + " est un parallélogramme de périmètre " + M("2 \\times (" + N(b) + " + " + N(c) + ") = " + N(v)) + " cm.", "demi-tour-perimetre", [GR(M("A'C") + " (en cm) ?", b, M(N(b)) + " cm.")], [TR(r6(b + c), "Il y a quatre côtés : deux de " + D6(b) + " cm et deux de " + D6(c) + " cm.")]); };
  add("symetries", 1, [centreMil, gen("symetries", 1, "image-axe"), demiTourProp(1), old("symetries", 1, ["v27-sym-dist", "v27-sym-inv"])]);
  add("symetries", 2, [demiTourGrad(2), gen("symetries", 2, "image-centre"), demiTourProp(2), old("symetries", 1, ["v27-sym-inv"])]);
  add("symetries", 3, [old("symetries", 3, ["v27-sym-axe-h"]), demiTourGrad(3), demiTourPara, gen("symetries", 2, "image-centre")]);
  T5.symetries = [["Symétrie centrale : O milieu de [AA']", ["centre-milieu", "demi-tour-graduee*"]], ["Le demi-tour conserve longueurs et angles", ["demi-tour-longueur", "demi-tour-angle", "demi-tour-perimetre"]], ["Coordonnées de l'image (axes, centre)", ["image-axe", "image-centre", "v27-sym-*"]]];
  C5.symetries = ["O milieu de [AA'], image par un axe, longueur conservée, distance AA'", "Droite graduée, image par un demi-tour, angles conservés, retrouver A", "Axe horizontal, droite graduée (décimaux), parallélogramme ABA'C, demi-tour"];

  /* ---------- angles (5e.EG.18–22 : angles et parallélisme ; angles inscrits : hors programme du collège) ---------- */
  add("angles", 1, [old("angles", 1, ["oppose", "adjacent"]), old("angles", 1, ["plat-trois"]), old("angles", 1, ["correspondants", "alternes"]), old("angles", 3, ["paralleles-ou-non"])]);
  add("angles", 2, [old("angles", 2, ["deux-etapes"]), old("angles", 2, ["para-triangle"]), old("angles", 1, ["correspondants", "alternes"]), old("angles", 1, ["plat-trois", "oppose"])]);
  add("angles", 3, [old("angles", 3, ["para-iso"]), old("angles", 3, ["paralleles-ou-non"]), old("angles", 2, ["deux-etapes"]), old("angles", 2, ["para-triangle"]), old("angles", 1, ["plat-trois"])]);
  T5.angles = [["Angles opposés par le sommet, adjacents, angle plat", ["oppose", "adjacent", "plat-trois"]], ["Parallèles et sécante : alternes-internes, correspondants", ["correspondants", "alternes", "deux-etapes"]], ["Reconnaître des parallèles ; angles dans un triangle", ["paralleles-ou-non", "para-triangle", "para-iso"]]];
  C5.angles = ["Opposés par le sommet, angle plat, correspondants ou alternes-internes, parallèles ou non", "Deux étapes, parallèle à un côté du triangle, correspondants, angle plat", "Triangle isocèle et parallèle, parallèles ou non, deux étapes, angle plat"];

  /* ---------- quadri (5e.EG.35–42 : parallélogrammes) ---------- */
  const paraCotes = (lv) => () => { const a = ri(31, 95) / 10, b = ri(21, 79) / 10; if (a === b) return null; const P = r6(2 * (a + b));
    return lv === 1 ? V(M("ABCD") + " est un parallélogramme avec " + M("AB = " + N(a)) + " cm et " + M("BC = " + N(b)) + " cm. Quel est son périmètre (en cm) ?", P, "Les côtés opposés d'un parallélogramme ont la même longueur : " + M("2 \\times (" + N(a) + " + " + N(b) + ") = " + N(P)) + " cm.", "para-cotes", [], [TR(r6(a + b), "Il y a quatre côtés.")])
      : V(M("ABCD") + " est un parallélogramme de périmètre " + M(N(P)) + " cm, avec " + M("AB = " + N(a)) + " cm. Combien mesure " + M("BC") + " (en cm) ?", b, "Demi-périmètre : " + M(N(r6(P / 2))) + " cm ; " + M("BC = " + N(r6(P / 2)) + " - " + N(a) + " = " + N(b)) + " cm.", "para-cotes2", [], [TR(r6(P - a), "Le périmètre compte deux fois AB et deux fois BC : divise d'abord par 2."), TR(r6(P / 4), "Les côtés ne sont pas tous égaux.")]); };
  const paraAngle = () => { const a = ri(35, 145); if (a === 90) return null; const t = pk([0, 1]);
    return V(M("ABCD") + " est un parallélogramme et " + M("\\widehat{A} = " + a + "°") + ". Combien mesure " + (t ? M("\\widehat{C}") : M("\\widehat{B}")) + " (en degrés) ?", t ? a : 180 - a, t ? "Les angles opposés d'un parallélogramme sont égaux : " + M("\\widehat{C} = " + a + "°") + "." : "Deux angles consécutifs d'un parallélogramme sont supplémentaires : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".", "para-angle-oppose", [], [TR(t ? 180 - a : a, t ? "Â et Ĉ sont OPPOSÉS : ils sont égaux." : "Â et B̂ sont consécutifs : leur somme vaut 180°.")]); };
  const paraDiag = (lv) => () => { const d = ri(41, 189) / 10, f = pk([["parallélogramme", false], ["rectangle", true]]);
    if (lv === 1) return V("Les diagonales du parallélogramme " + M("ABCD") + " se coupent en " + M("O") + ", et " + M("AC = " + N(d)) + " cm. Combien mesure " + M("AO") + " (en cm) ?", r6(d / 2), "Les diagonales d'un parallélogramme se coupent en leur milieu : " + M("AO = " + N(d) + " \\div 2 = " + N(r6(d / 2))) + " cm.", "para-diag", [], [TR(d, "O est le milieu de [AC].")]);
    return V("Les diagonales du rectangle " + M("ABCD") + " se coupent en " + M("O") + ", et " + M("AC = " + N(d)) + " cm. Combien mesure " + M("OB") + " (en cm) ?", r6(d / 2), "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu : " + M("BD = " + N(d)) + " cm, " + M("OB = " + N(r6(d / 2))) + " cm.", "rect-diag5", [GR(M("BD") + " (en cm) ?", d, M(N(d)) + " cm.")], [TR(d, "OB est la MOITIÉ de BD.")]); };
  const natureQ = (lv) => () => { const L = lv === 1 ? [["un parallélogramme qui a un angle droit", "rectangle"], ["un parallélogramme qui a deux côtés consécutifs de même longueur", "losange"], ["un rectangle dont deux côtés consécutifs ont la même longueur", "carré"], ["un parallélogramme dont les diagonales ont la même longueur", "rectangle"]] : [["un parallélogramme dont les diagonales sont perpendiculaires", "losange"], ["un parallélogramme dont les diagonales sont perpendiculaires et de même longueur", "carré"], ["un losange qui a un angle droit", "carré"], ["un quadrilatère dont les diagonales se coupent en leur milieu", "parallélogramme"]], e = pk(L), opts = ["parallélogramme", "rectangle", "losange", "carré"];
    return choose("Quelle est la nature la plus précise d'" + e[0].replace(/^un /, "un ") + " ?", opts.map((o) => [o === "parallélogramme" ? "un parallélogramme (quelconque)" : "un " + o, o === e[1], "Relis la propriété caractéristique."]), "C'est " + (e[1] === "parallélogramme" ? "un parallélogramme" : "un " + e[1]) + ".", lv === 1 ? "nature-quadri" : "nature-quadri2"); };
  add("quadri", 1, [gen("quadri", 1, "losange-perim"), paraCotes(1), paraAngle, paraDiag(1), natureQ(1)]);
  add("quadri", 2, [gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2)]);
  add("quadri", 3, [gen("quadri", 3, "axes-para"), gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2)]);
  T5.quadri = [["Côtés et angles d'un parallélogramme", ["losange-perim", "para-cotes*", "para-angle*", "para-angles"]], ["Diagonales (se coupent en leur milieu, même longueur…)", ["para-diag", "rect-diag5"]], ["Reconnaître un parallélogramme particulier", ["nature-quadri*", "axes-para"]]];
  C5.quadri = ["Périmètre d'un losange, d'un parallélogramme, angles, diagonales, nature", "Angles (double du voisin), diagonales du rectangle, nature par les diagonales, côté manquant", "Axes de symétrie, angles, diagonales, nature, côté manquant"];

  /* ---------- aire2 (5e.EG.43 : aire du parallélogramme) ---------- */
  const paraAire = (lv) => () => { const b = lv === 1 ? ri(4, 15) : ri(31, 99) / 10, h = lv === 1 ? ri(2, 12) : ri(21, 79) / 10, o = r6(h + ri(5, 25) / 10), v = r6(b * h), piege = lv === 3;
    return V("Un parallélogramme a une base de " + M(N(b) + U("cm")) + (piege ? ", un côté oblique de " + M(N(o) + U("cm")) : "") + " et une hauteur relative à cette base de " + M(N(h) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M("A = b \\times h = " + N(b) + " \\times " + N(h) + " = " + N(v)) + " cm²" + (piege ? " (le côté oblique ne sert pas)" : "") + ".", lv === 1 ? "para-aire" : lv === 2 ? "para-aire-dec" : "para-piege", [], [TR(r6((b * h) / 2), "Pas de division par 2 : c'est un parallélogramme."), TR(r6(b * o), "On multiplie la base par la HAUTEUR, pas par le côté oblique.")].filter((t) => piege || t.v !== r6(b * o))); };
  const paraUnite = () => { const b = pk([1.2, 1.5, 2.4, 0.8]), h = pk([45, 60, 35, 75]), v = r6(b * 100 * h);
    return V("Un parallélogramme a une base de " + M(N(b) + U("m")) + " et une hauteur de " + M(h + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M(N(b)) + " m = " + M(N(r6(b * 100))) + " cm ; " + M(N(r6(b * 100)) + " \\times " + h + " = " + N(v)) + " cm².", "para-aire-unite", [GR("Base en cm ?", r6(b * 100), M(N(r6(b * 100))) + " cm.")], [TR(r6(b * h), "Convertis d'abord dans la même unité.")]); };
  const paraBase = () => { const b = ri(31, 99) / 10, h = ri(2, 9), A = r6(b * h);
    return V("Un parallélogramme a une aire de " + M(N(A) + U("cm") + "^2") + " et une hauteur de " + M(h + U("cm")) + ". Combien mesure la base correspondante (en cm) ?", b, M("b = A \\div h = " + N(A) + " \\div " + h + " = " + N(b)) + " cm.", "para-base", [], [TR(r6(A * h), "A = b × h, donc b = A ÷ h."), TR(r6((2 * A) / h), "Pas de division par 2 : c'est un parallélogramme.")]); };
  add("aire2", 1, [paraAire(1), gen("aire2", 1, "hauteur-para"), paraUnite, paraAire(3)]);
  add("aire2", 2, [paraAire(2), gen("aire2", 2, "losange-diag"), paraAire(3), paraUnite]);
  add("aire2", 3, [gen("aire2", 3, "bonne-hauteur"), paraBase, paraUnite, paraAire(3)]);
  T5.aire2 = [["Aire d'un parallélogramme (base × hauteur)", ["para-aire*"]], ["Retrouver une dimension", ["hauteur-para", "losange-diag", "para-base"]], ["Choisir la bonne hauteur (côté oblique inutile)", ["para-piege", "bonne-hauteur"]]];
  C5.aire2 = ["Base × hauteur, hauteur à partir de l'aire, unités différentes, côté oblique inutile", "Décimaux, diagonale d'un losange, côté oblique, unités différentes", "Bonne hauteur, base à partir de l'aire, unités, côté oblique"];

  /* ---------- aire3 (5e.EG.43, 44 : figures complexes) ---------- */
  const aireSomme = (lv) => () => { const a = ri(4, 12), b = ri(3, 8), c = ri(2, a - 1), d = ri(2, 6), tri = lv === 3, v = tri ? r6(a * b + (a * d) / 2) : a * b + c * d; if (!Number.isInteger(v * 2)) return null;
    return V(tri ? "Une figure est formée d'un rectangle de " + a + " cm sur " + b + " cm surmonté d'un triangle de base " + a + " cm et de hauteur " + d + " cm. Quelle est son aire (en cm²) ?" : "Une figure est formée d'un rectangle de " + a + " cm sur " + b + " cm et d'un rectangle de " + c + " cm sur " + d + " cm accolés. Quelle est son aire (en cm²) ?", v, tri ? M(a + " \\times " + b + " + \\frac{" + a + " \\times " + d + "}{2} = " + a * b + " + " + N(r6((a * d) / 2)) + " = " + N(v)) + " cm²." : M(a + " \\times " + b + " + " + c + " \\times " + d + " = " + v) + " cm².", tri ? "aire-somme-tri" : "aire-somme", [], [TR(tri ? a * b + a * d : 2 * (a + b), tri ? "Aire du triangle : base × hauteur ÷ 2." : "On demande une aire.")]); };
  const aireDiff = () => { const a = ri(8, 20), b = ri(6, 15), c = ri(2, Math.min(a, b) - 2), v = a * b - c * c;
    return V("Dans une plaque rectangulaire de " + a + " cm sur " + b + " cm, on découpe un carré de " + c + " cm de côté. Quelle est l'aire de la plaque restante (en cm²) ?", v, M(a + " \\times " + b + " - " + c + " \\times " + c + " = " + a * b + " - " + c * c + " = " + v) + " cm².", "aire-diff", [], [TR(a * b - 4 * c, "On retire l'AIRE du carré : " + c + " × " + c + ".")]); };
  const aireDisqueComp = (lv) => () => { const c = pk([4, 6, 8, 10, 12]), t = lv === 1 ? 0 : pk([1, 2]), r = c / 2, D = r6(3.14 * r * r), v = t === 0 ? r6(c * c + D / 2) : t === 1 ? r6(c * c - D) : r6(c * c - D / 2);
    const q = t === 0 ? "Une figure est formée d'un carré de " + c + " cm de côté et d'un demi-disque construit sur un de ses côtés (à l'extérieur)." : t === 1 ? "Dans un carré de " + c + " cm de côté, on découpe le plus grand disque possible." : "Dans un carré de " + c + " cm de côté, on découpe un demi-disque dont le diamètre est un côté du carré.";
    return V(q + " Quelle est l'aire de la figure " + (t === 0 ? "" : "restante ") + "(en cm², avec " + M("\\pi \\approx 3{,}14") + ") ?", v, "Disque de rayon " + M(r) + " cm : " + M("3{,}14 \\times " + r + "^2 = " + N(D)) + " cm² ; " + M(c * c + (t === 0 ? " + " + N(r6(D / 2)) : t === 1 ? " - " + N(D) : " - " + N(r6(D / 2))) + " = " + N(v)) + " cm².", lv === 1 ? "disque-compose" : "disque-compose2", [GR("Rayon du disque (cm) ?", r, M(r) + " cm.")], [TR(t === 0 ? r6(c * c + D) : r6(c * c - 3.14 * c * c), t === 0 ? "C'est un DEMI-disque." : "Le rayon est la moitié du côté.")]); };
  add("aire3", 1, [gen("aire3", 1, "maison"), aireSomme(1), aireDiff, aireDisqueComp(1)]);
  add("aire3", 2, [gen("aire3", 2, "trapeze-decoupe"), aireDiff, aireDisqueComp(2), aireSomme(1)]);
  add("aire3", 3, [gen("aire3", 3, "pelouse"), aireDisqueComp(2), aireSomme(3), aireDiff]);
  T5.aire3 = [["Décomposer en figures simples (somme d'aires)", ["maison", "aire-somme*", "trapeze-decoupe"]], ["Aire par différence", ["aire-diff", "pelouse"]], ["Figures avec un disque (π ≈ 3,14)", ["disque-compose*"]]];
  C5.aire3 = ["Maison (carré et triangle), deux rectangles, découpe d'un carré, carré et demi-disque", "Trapèze découpé, découpe, disque retiré, deux rectangles", "Pelouse autour d'un bassin, disque retiré, rectangle et triangle, découpe"];

  /* ---------- vol (5e.EG.11, 13 : cube, pavé, prisme droit, cylindre) ---------- */
  const cube5 = () => { const a = pk([1.5, 2.5, 0.5, 1.2, 3]), v = r6(a ** 3);
    return V("Calcule le volume d'un cube d'arête " + M(N(a) + U("cm")) + " (en cm³).", v, M(N(a) + "^3 = " + N(a) + " \\times " + N(a) + " \\times " + N(a) + " = " + N(v)) + " cm³.", "cube5", [], [TR(r6(3 * a), "Volume = arête × arête × arête."), TR(r6(a * a), "C'est l'aire d'une face.")]); };
  const hauteurPave = () => { const L = ri(4, 12), l = ri(3, 9), h = ri(2, 15) / (pk([1, 2])), V0 = r6(L * l * h);
    return V("Un pavé droit a un volume de " + M(N(V0) + U("cm") + "^3") + ", une longueur de " + L + " cm et une largeur de " + l + " cm. Quelle est sa hauteur (en cm) ?", h, "Aire de la base : " + M(L + " \\times " + l + " = " + L * l) + " cm² ; hauteur : " + M(N(V0) + " \\div " + L * l + " = " + N(h)) + " cm.", "hauteur-pave", [GR("Aire de la base (cm²) ?", L * l, M(L * l) + " cm².")], [TR(r6(V0 / L), "On divise par l'aire de la BASE (" + L + " × " + l + ").")]); };
  const prismeL = () => { const b = ri(4, 12), h = ri(3, 10), L = ri(5, 20), v = r6((b * h * L) / 2 / 1000 * 1000);
    return V("Une tente a la forme d'un prisme droit dont la base est un triangle de base " + b + " dm et de hauteur " + h + " dm ; sa longueur est " + L + " dm. Quel est son volume, en litres ?", r6((b * h * L) / 2), "Aire de la base : " + M("\\frac{" + b + " \\times " + h + "}{2} = " + N(r6((b * h) / 2))) + " dm² ; volume : " + M(N(r6((b * h) / 2)) + " \\times " + L + " = " + N(r6((b * h * L) / 2))) + " dm³, soit autant de litres (1 dm³ = 1 L).", "prisme-litres", [GR("Aire du triangle de base (dm²) ?", r6((b * h) / 2), M(N(r6((b * h) / 2))) + " dm².")], [TR(b * h * L, "La base est un triangle : base × hauteur ÷ 2.")]); };
  const cylH = () => { const r = pk([2, 3, 4, 5]), h = ri(4, 20), V0 = r6(3.14 * r * r * h);
    return V("Un cylindre de rayon " + r + " cm a un volume de " + M(N(V0) + U("cm") + "^3") + " (avec " + M("\\pi \\approx 3{,}14") + "). Quelle est sa hauteur (en cm) ?", h, "Aire de la base : " + M("3{,}14 \\times " + r + "^2 = " + N(r6(3.14 * r * r))) + " cm² ; hauteur : " + M(N(V0) + " \\div " + N(r6(3.14 * r * r)) + " = " + h) + " cm.", "cylindre-hauteur", [GR("Aire de la base (cm²) ?", r6(3.14 * r * r), M(N(r6(3.14 * r * r))) + " cm².")], [TR(r6(V0 / (3.14 * 2 * r)), "L'aire de la base est π × r², pas 2 × π × r.")]); };
  add("vol", 1, [old("vol", 1, ["pave"]), old("vol", 1, ["prisme"]), old("vol", 1, ["cylindre"]), cube5]);
  add("vol", 2, [old("vol", 2, ["trapeze"]), old("vol", 2, ["aquarium", "bac"]), old("vol", 2, ["verre", "canette", "conserve"]), old("vol", 1, ["prisme"]), cube5]);
  add("vol", 3, [hauteurPave, prismeL, cylH, old("vol", 3, ["tuyau"]), old("vol", 2, ["trapeze"])]);
  T5.vol = [["Pavé droit, cube (volume, dimension manquante)", ["pave", "cube5", "aquarium", "bac", "hauteur-pave"]], ["Prisme droit : aire de la base × hauteur", ["prisme", "trapeze", "prisme-litres"]], ["Cylindre : π × r² × h", ["cylindre", "verre", "canette", "conserve", "tuyau", "cylindre-hauteur"]]];
  C5.vol = ["Pavé, prisme à base triangulaire, cylindre, cube", "Prisme à base trapèze, aquarium en litres, contenance d'un cylindre, cube décimal", "Hauteur d'un pavé, tente en litres, hauteur d'un cylindre, tuyau, prisme"];

  /* ---------- uvol (5e.EG.12, NC.48 : volumes et capacités) ---------- */
  const capa = (lv) => () => { const t = lv === 1 ? pk([["cL", "L", 0.01], ["mL", "L", 0.001], ["L", "mL", 1000], ["dL", "cL", 10]]) : lv === 2 ? pk([["dm³", "L", 1], ["cm³", "mL", 1], ["L", "cm³", 1000], ["m³", "L", 1000]]) : pk([["m³", "L", 1000], ["cm³", "L", 0.001], ["mL", "cm³", 1], ["dm³", "cL", 100]]), x = lv === 1 ? ri(12, 950) / (t[2] < 1 ? 1 : 10) : ri(11, 95) / pk([1, 10]), v = r6(x * t[2]);
    const u = (s0) => s0.replace("³", "^3");
    return V("Convertis " + M(N(x) + "\\ \\text{" + t[0].replace("³", "") + "}" + (t[0].includes("³") ? "^3" : "")) + " en " + t[1] + ".", v, M(N(x) + "\\ \\text{" + t[0].replace("³", "") + "}" + (t[0].includes("³") ? "^3" : "") + " = " + N(v) + "\\ \\text{" + t[1].replace("³", "") + "}" + (t[1].includes("³") ? "^3" : "")) + (lv > 1 ? " (1 dm³ = 1 L ; 1 cm³ = 1 mL)." : "."), lv === 1 ? "capa2" : lv === 2 ? "vol-capa" : "vol-capa2", [], [TR(r6(x / t[2]), "Une unité plus petite donne un nombre plus grand.")].filter((q) => q.v !== v)); };
  add("uvol", 1, [gen("uvol", 1, "capacite"), capa(1), gen("uvol", 2, "volume"), capa(2)]);
  add("uvol", 2, [gen("uvol", 2, "volume"), capa(2), gen("uvol", 3, "vol-capa-g"), capa(1)]);
  add("uvol", 3, [gen("uvol", 3, "vol-capa-g"), capa(3), gen("uvol", 2, "volume"), capa(2), gen("uvol", 1, "capacite")]);
  T5.uvol = [["Capacités (L, dL, cL, mL)", ["capacite", "capa2"]], ["Volumes (m³, dm³, cm³)", ["volume"]], ["Volume et capacité (1 dm³ = 1 L)", ["vol-capa*"]]];
  C5.uvol = ["L en dL, cL en L, m³ en dm³, dm³ en L", "m³ en dm³, cm³ en mL, L en cm³, capacités", "L en cm³, m³ en L, m³ en dm³, dm³ en L"];

  /* ---------- repere (5e.EG.01–04, NC.24, 36) ---------- */
  add("repere", 1, [old("repere", 1, ["ordonnee", "abscisse", "lire-coord"]), old("repere", 1, ["abscisse-donnee"]), old("repere", 2, ["longueur", "milieu"]), old("repere", 3, ["sym-centre"])]);
  add("repere", 2, [old("repere", 2, ["demi-unite"]), old("repere", 2, ["milieu", "milieu-lu"]), old("repere", 2, ["longueur", "longueur-lue"]), old("repere", 2, ["parallelogramme"])]);
  add("repere", 3, [old("repere", 3, ["triangle", "aire-lue"]), old("repere", 3, ["aire"]), old("repere", 3, ["sym-centre"]), old("repere", 2, ["demi-unite"]), old("repere", 2, ["parallelogramme"])]);
  T5.repere = [["Lire, placer des points (coordonnées)", ["ordonnee", "abscisse", "lire-coord", "abscisse-donnee", "demi-unite"]], ["Longueurs, milieux, aires dans un repère", ["dist-*", "longueur*", "milieu*", "triangle", "aire*"]], ["Symétriques, parallélogramme", ["sym-*", "parallelogramme"]]];
  C5.repere = ["Lire des coordonnées, point d'abscisse donnée, distance aux axes, symétriques", "Graduation intermédiaire, milieu, longueur, parallélogramme", "Aire d'un triangle, d'un rectangle, symétrique par rapport à un point, graduation, parallélogramme"];

  /* ---------- empil (5e.EG.05, 06) ---------- */
  add("empil", 1, [old("empil", 1, ["compter", "dessus-nombres"]), old("empil", 1, ["vue-dessus", "vue-face"]), old("empil", 2, ["completer-pave"])]);
  add("empil", 2, [old("empil", 2, ["completer-pave"]), old("empil", 2, ["vue-droite"]), old("empil", 2, ["compter-grand"]), old("empil", 1, ["dessus-nombres"])]);
  add("empil", 3, [old("empil", 3, ["escalier"]), old("empil", 3, ["completer-cube"]), old("empil", 3, ["trois-vues"]), old("empil", 2, ["compter-grand"])]);
  T5.empil = [["Dénombrer les cubes d'un empilement", ["compter*", "dessus-nombres", "escalier"]], ["Vues (dessus, face, droite)", ["vue-*", "trois-vues"]], ["Compléter en pavé ou en cube", ["completer-*"]]];
  C5.empil = ["Compter, vue de dessus ou de face, compléter un pavé", "Compléter un pavé, vue de droite, grand empilement, vue de dessus chiffrée", "Escalier, compléter un cube, trois vues, grand empilement"];

  /* ---------- hauteurs5 (5e.EG.29–31) ---------- */
  add("hauteurs5", 1, [old("hauteurs5", 1, ["aire"]), old("hauteurs5", 1, ["hauteur-depuis-aire"]), old("hauteurs5", 1, ["rectangle-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"])]);
  add("hauteurs5", 2, [old("hauteurs5", 2, ["deux-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"]), old("hauteurs5", 2, ["obtus"]), old("hauteurs5", 1, ["hauteur-depuis-aire"])]);
  add("hauteurs5", 3, [old("hauteurs5", 3, ["orthocentre"]), old("hauteurs5", 3, ["isocele-moitie"]), old("hauteurs5", 3, ["hauteur-hypotenuse"]), old("hauteurs5", 2, ["deux-hauteurs"])]);
  T5.hauteurs5 = [["Aire d'un triangle avec une hauteur", ["aire", "rectangle-hauteurs", "obtus", "isocele-moitie"]], ["Hauteur à partir de l'aire ; deux hauteurs", ["hauteur-depuis-aire", "deux-hauteurs", "hauteur-hypotenuse"]], ["Hauteurs et angles ; orthocentre", ["angle-hauteur", "orthocentre"]]];
  C5.hauteurs5 = ["Aire, hauteur à partir de l'aire, triangle rectangle, angle avec une hauteur", "Deux hauteurs, angle, triangle obtusangle, hauteur à partir de l'aire", "Orthocentre, triangle isocèle, hauteur relative à l'hypoténuse, deux hauteurs"];

  /* =================== Notions de 5e (Organisation et gestion de données, fonctions) =================== */
  /* ---------- diagr (5e.DP.03, 06 : moyenne simple, diagrammes) ---------- */
  const moyManq = (lv) => () => { const n = lv === 2 ? 4 : 5, m = lv === 2 ? ri(10, 15) : ri(110, 160) / 10, xs = Array.from({ length: n - 1 }, () => ri(6, 19)), x = r6(n * m - xs.reduce((a, b) => a + b, 0)); if (x < 4 || x > 20 || (lv === 2 && x % 1)) return null;
    return V("Les " + (n - 1) + " premières notes de Lina (sur 20) sont " + xs.join(" ; ") + ". Quelle note doit-elle obtenir au " + n + "e contrôle (même coefficient) pour avoir exactement " + M(N(m)) + " de moyenne ?", x, "Avec " + n + " notes de moyenne " + M(N(m)) + ", la somme doit valoir " + M(n + " \\times " + N(m) + " = " + N(r6(n * m))) + " ; il faut " + M(N(r6(n * m)) + " - " + xs.reduce((a, b) => a + b, 0) + " = " + N(x)) + ".", "moyenne-manquante", [GR("Somme nécessaire ?", r6(n * m), M(N(r6(n * m))) + ".")], [TR(m, "Il faut compenser les notes précédentes.")]); };
  const secteur = (lv) => () => { const tot = pk([24, 36, 40, 60, 72, 90, 120]), k = pk([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30]); if (k >= tot || (360 * k) % tot) return null; const a = (360 * k) / tot;
    return V("Dans une enquête auprès de " + tot + " élèves, " + k + " ont choisi le théâtre. Dans un diagramme circulaire, quel est l'angle (en degrés) du secteur « théâtre » ?", a, "Angle proportionnel à l'effectif : " + M("\\frac{" + k + "}{" + tot + "} \\times 360° = " + a + "°") + ".", "secteur-angle", [GR("Angle pour un élève (en degrés) ?", 360 / tot, M("360 \\div " + tot + " = " + N(360 / tot)) + "°.")], [TR(r6((k / tot) * 100), "C'est un pourcentage ; on demande un angle (sur 360°).")]); };
  const moyInterp = (lv) => () => { if (lv === 2) { const n = pk([20, 24, 25]), m = ri(100, 140) / 10, x = ri(15, 19), v = r6((n * m + x) / (n + 1));
      if (String(v).split(".")[1] && String(v).split(".")[1].length > 2) return null;
      return V("La moyenne des " + n + " élèves d'une classe à un contrôle est " + M(N(m)) + ". Un élève absent passe le contrôle et obtient " + x + ". Quelle est la nouvelle moyenne de la classe ?", v, "Somme des " + n + " notes : " + M(n + " \\times " + N(m) + " = " + N(r6(n * m))) + " ; nouvelle somme " + M(N(r6(n * m + x))) + " ; moyenne " + M(N(r6(n * m + x)) + " \\div " + (n + 1) + " = " + N(v)) + ".", "moyenne-ajout", [GR("Somme des " + n + " premières notes ?", r6(n * m), M(N(r6(n * m))) + ".")], [TR(r6((m + x) / 2), "Chaque élève compte autant : on ne fait pas la moyenne de " + D6(m) + " et " + x + ".")]); }
    const m = ri(9, 14), x = pk([m + ri(2, 6), m - ri(2, 6)]);
    return choose("La moyenne d'une série de notes (sur 20) est " + m + ". On ajoute une note de " + x + ". La nouvelle moyenne :", [["augmente", x > m], ["diminue", x < m], ["ne change pas", false, "Elle ne reste la même que si la note ajoutée vaut exactement la moyenne."]], "La note ajoutée est " + (x > m ? "supérieure" : "inférieure") + " à la moyenne : la moyenne " + (x > m ? "augmente" : "diminue") + ".", "moyenne-interp"); };
  add("diagr", 1, [gen("diagr", 1, "moyenne"), old("diagr", 1, ["v27-moy-velo", "v27-moy-vélo", "v27-moy-saut", "v27-moy-lecture"]), secteur(1), moyInterp(1)]);
  add("diagr", 2, [old("diagr", 1, ["v27-moy-somme"]), gen("diagr", 2, "secteur-effectif"), moyManq(2), moyInterp(1)]);
  add("diagr", 3, [moyManq(3), secteur(3), moyInterp(2), gen("diagr", 2, "secteur-effectif")]);
  T5.diagr = [["Calculer une moyenne simple", ["moyenne", "v27-moy-*", "moyenne-manquante"]], ["Diagramme circulaire : angle et effectif", ["secteur-*"]], ["Interpréter une moyenne", ["moyenne-interp", "moyenne-ajout"]]];
  C5.diagr = ["Moyenne d'une série, d'une situation, angle d'un secteur, effet d'une note ajoutée", "Somme à partir de la moyenne, effectif d'un secteur, note manquante, interpréter", "Note manquante (décimale), angle d'un secteur, nouvelle moyenne, effectif d'un secteur"];

  /* ---------- statfreq (5e.DP.02 : effectifs et fréquences) ---------- */
  const freqFrac = () => { const tot = pk([20, 24, 25, 30, 32, 40]), k = ri(2, tot - 2), g = gcd(k, tot); if (g === 1) return null;
    return VF("Dans un club de " + tot + " membres, " + k + " jouent au basket. Quelle est la fréquence des joueurs de basket, sous forme de fraction simplifiée ?", k / tot, M(Fr(k, tot) + " = " + FrS(k, tot)) + ".", "freq-frac", [], [TR(k / 100, "La fréquence est effectif ÷ effectif total.")]); };
  add("statfreq", 1, [old("statfreq", 1, ["frequence"]), old("statfreq", 1, ["effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["cumule"]), old("statfreq", 3, ["angle"])]);
  add("statfreq", 2, [old("statfreq", 2, ["cumule"]), freqFrac, old("statfreq", 3, ["angle"]), old("statfreq", 1, ["tableau"])]);
  add("statfreq", 3, [old("statfreq", 3, ["angle-vers-pourcent"]), old("statfreq", 3, ["angle-vers-effectif"]), freqFrac, old("statfreq", 2, ["cumule"])]);
  T5.statfreq = [["Effectif et fréquence (décimal, fraction, %)", ["frequence", "effectif", "tableau", "freq-frac"]], ["Lire un tableau d'effectifs", ["cumule"]], ["Diagramme circulaire", ["angle*"]]];
  C5.statfreq = ["Fréquence en %, effectif, tableau, lecture d'un tableau, angle", "Lecture d'un tableau, fréquence en fraction, angle, tableau", "Angle en %, angle en effectif, fréquence en fraction, lecture d'un tableau"];

  /* ---------- proba (5e.DP.07–12 : une seule épreuve ; deux épreuves : 4e–3e) ---------- */
  const echelle = (lv) => () => { const E = lv === 1 ? [["obtenir pile en lançant une pièce équilibrée", "une chance sur deux"], ["obtenir 7 avec un dé à six faces numérotées de 1 à 6", "impossible"], ["obtenir un nombre entre 1 et 6 avec un dé à six faces numérotées de 1 à 6", "certain"]] : [["ne pas gagner au loto avec une seule grille", "presque certain"], ["obtenir 10 fois de suite 1 en lançant un dé à six faces", "presque impossible"], ["tirer une boule rouge dans une urne de 5 rouges et 5 bleues", "une chance sur deux"], ["obtenir 6 avec un dé à six faces numérotées de 1 à 6", "peu probable"]], e = pk(E), O = ["impossible", "presque impossible", "peu probable", "une chance sur deux", "presque certain", "certain"].filter((o) => lv === 2 || ["impossible", "une chance sur deux", "certain", "peu probable"].includes(o));
    return choose("Où placer l'événement « " + e[0] + " » sur une échelle de probabilité ?", O.map((o) => [o, o === e[1]]), "L'événement est : " + e[1] + ".", lv === 1 ? "echelle-proba" : "echelle-proba2"); };
  const chance = () => { const n = pk([2, 4, 5, 10, 20]), t = pk([0, 1]);
    return t ? V("Un événement a « une chance sur " + n + " » de se produire. Quelle est sa probabilité en pourcentage ? (donne seulement le nombre)", 100 / n, M(Fr(1, n) + " = " + N(1 / n) + " = " + N(100 / n) + "\\,\\%") + ".", "chance-sur", [], [TR(n, "Une chance sur " + n + " : probabilité 1/" + n + ".")])
      : V("La probabilité d'un événement est " + M(N(r6(1 / n))) + ". Il a « une chance sur combien » de se produire ?", n, M(N(r6(1 / n)) + " = " + Fr(1, n)) + " : une chance sur " + n + ".", "chance-sur", [], []); };
  const contraire = () => { const p = pk([0.15, 0.2, 0.35, 0.4, 0.65, 0.12, 0.05]), pct = R.rand() < 0.5;
    return V("La probabilité qu'un bus soit en retard est " + (pct ? M(Math.round(p * 100) + "\\,\\%") : M(N(p))) + ". Quelle est la probabilité qu'il ne soit pas en retard " + (pct ? "(en %, donne seulement le nombre)" : "(en nombre décimal)") + " ?", pct ? Math.round((1 - p) * 100) : r6(1 - p), "Événement contraire : " + (pct ? M("100 - " + Math.round(p * 100) + " = " + Math.round((1 - p) * 100)) + " %" : M("1 - " + N(p) + " = " + N(r6(1 - p)))) + ".", "complement", [], [TR(pct ? Math.round(p * 100) : p, "C'est la probabilité d'être en retard.")]); };
  const urnePct = () => { const r = ri(2, 9), b = ri(2, 9), v = ri(1, 6), n = r + b + v, k = pk([[r, "rouge"], [b, "bleue"], [v, "verte"]]), P = (k[0] / n) * 100; if (P % 1) return null;
    return V("Une urne contient " + r + " boules rouges, " + b + " bleues et " + v + " vertes. On tire une boule au hasard. Quelle est la probabilité, en pourcentage, de tirer une boule " + k[1] + " ? (donne seulement le nombre)", P, M(Fr(k[0], n) + " = " + N(P) + "\\,\\%") + ".", "urne-pct", [GR("Nombre de boules en tout ?", n, M(n) + ".")], [TR(k[0], "On divise par le nombre total de boules.")]); };
  add("proba", 1, [old("proba", 1, ["urne"]), old("proba", 1, ["de-pair", "de-mult3", "de-sup4", "de-premier"]), echelle(1), chance]);
  add("proba", 2, [old("proba", 1, ["mot"]), old("proba", 1, ["ampoules"]), old("proba", 1, ["tombola"]), contraire, echelle(2)]);
  add("proba", 3, [old("proba", 1, ["de-premier", "de-mult3", "de-sup4"]), contraire, urnePct, echelle(2), old("proba", 1, ["tombola"])]);
  T5.proba = [["Situer un événement sur une échelle de probabilité", ["echelle-proba*"]], ["Calculer une probabilité (équiprobabilité)", ["urne", "mot", "ampoules", "de-*", "urne-pct"]], ["Événement contraire ; écritures d'une probabilité", ["tombola", "complement", "chance-sur"]]];
  C5.proba = ["Urne, dé, échelle de probabilité, une chance sur n", "Lettres d'un mot, ampoules, tombola, événement contraire, échelle", "Dé à n faces, événement contraire, probabilité en %, échelle, tombola"];

  /* ---------- tabform5 (5e.PF.11–15) ---------- */
  add("tabform5", 1, [old("tabform5", 1, ["formule-valeur"]), old("tabform5", 1, ["tableau-formule"]), old("tabform5", 1, ["lecture-inverse"]), old("tabform5", 2, ["retrouver-nombre"]), old("tabform5", 3, ["deux-tarifs"])]);
  add("tabform5", 2, [old("tabform5", 2, ["retrouver-nombre"]), old("tabform5", 2, ["graphique-lecture"]), old("tabform5", 2, ["deux-etapes"]), old("tabform5", 3, ["variation"])]);
  add("tabform5", 3, [old("tabform5", 3, ["deux-tarifs"]), old("tabform5", 3, ["graphique-valeurs"]), old("tabform5", 3, ["variation"]), old("tabform5", 2, ["deux-etapes"])]);
  T5.tabform5 = [["Calculer avec une formule (tableau de valeurs)", ["formule-valeur", "tableau-formule", "deux-etapes"]], ["Lire un tableau ou un graphique (dans les deux sens)", ["lecture-inverse", "retrouver-nombre", "graphique-*"]], ["Comparer, interpréter (tarifs, variation)", ["deux-tarifs", "variation"]]];
  C5.tabform5 = ["Valeur d'une formule, tableau, lecture inverse, deux tarifs", "Retrouver un nombre, lire un graphique, deux étapes, variation", "Deux tarifs, valeurs d'un graphique, variation, deux étapes"];

  /* ---------- vitesse (5e.PF.06 : vitesse moyenne comme coefficient de proportionnalité ; conversions m/s ↔ km/h : 4e) ---------- */
  const pickP = (id, lv, re, ctx, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } const tx = String(q && q.q); if (q && re.test(tx) && (!no || !no.test(tx)) && okId(CUR5 || id, q)) return Object.assign({}, q, { ctx }); } return null; };
  const vitMin = (lv) => () => { const v = pk([12, 15, 18, 24, 30, 36, 45, 60, 90]), m = pk([10, 15, 20, 30, 40, 45, 50]), d = r6((v * m) / 60); if (String(d).split(".")[1] && String(d).split(".")[1].length > 1) return null;
    const qui = v <= 24 ? pk(["Un cycliste", "Une cycliste"]) : v <= 45 ? pk(["Un scooter", "Un bus en ville"]) : pk(["Une voiture", "Un car sur l'autoroute"]);
    if (lv === 1) return V(qui + " roule à " + v + " km/h pendant " + m + " min. Quelle distance parcourt-il (en km) ?", d, m + " min = " + M(Fr(m, 60) + " = " + N(r6(m / 60))) + " h ; " + M(v + " \\times " + N(r6(m / 60)) + " = " + N(d)) + " km.", "vit-minutes", [GR(m + " min, c'est quelle fraction d'heure (en décimal) ?", r6(m / 60), M(N(r6(m / 60)))) ], [TR(r6(v * m), "Convertis d'abord les minutes en heures."), TR(r6(v * m / 100), "Une heure compte 60 min, pas 100.")]);
    if (lv === 2) return V(qui + " parcourt " + M(N(d) + U("km")) + " en " + m + " min. Quelle est sa vitesse moyenne (en km/h) ?", v, "En une heure (60 min) : " + M(N(d) + " \\times \\frac{60}{" + m + "} = " + v) + " km/h.", "vit-moy-min", [GR("Distance parcourue en 1 min (km) ?", r6(d / m), M(N(r6(d / m)))) ], [TR(r6(d / m), "C'est la distance en UNE minute ; une heure en compte 60."), TR(r6(d * m / 60), "On cherche la distance parcourue en 60 min.")]);
    return V("Combien de minutes faut-il pour parcourir " + M(N(d) + U("km")) + " à " + v + " km/h ?", m, "Durée en heures : " + M(N(d) + " \\div " + v + " = " + N(r6(m / 60))) + " h, soit " + M(N(r6(m / 60)) + " \\times 60 = " + m) + " min.", "vit-duree-min", [GR("Durée en heures (décimal) ?", r6(m / 60), M(N(r6(m / 60))) + " h.")], [TR(r6(m / 60), "C'est la durée en heures ; convertis en minutes."), TR(Math.round((m / 60) * 100), "Une heure compte 60 min.")]); };
  add("vitesse", 1, [pickP("vitesse", 1, /vitesse moyenne/, "vit-moy"), pickP("vitesse", 1, /distance|Quelle distance/, "vit-dist"), pickP("vitesse", 1, /Combien d'heures|combien de temps/i, "vit-duree"), vitMin(1)]);
  add("vitesse", 2, [pickP("vitesse", 2, /vitesse moyenne en km\/h \?/, "vit-moy", /ordre de grandeur/), pickP("vitesse", 2, /De combien de mètres|Quelle distance/, "vit-dist"), pickP("vitesse", 2, /ordre de grandeur/, "vit-estim"), vitMin(2), vitMin(3)]);
  add("vitesse", 3, [pickP("vitesse", 3, /Trouve l'erreur/, "vit-erreur"), pickP("vitesse", 3, /puis/, "vit-deux", /aller|record/), vitMin(2), vitMin(3), vitMin(1)]);
  T5.vitesse = [["Calculer une vitesse moyenne", ["vit-moy*", "vit-erreur", "vit-deux"]], ["Calculer une distance", ["vit-dist", "vit-minutes"]], ["Calculer une durée", ["vit-duree*"]], ["Estimer un ordre de grandeur", ["vit-estim"]]];
  C5.vitesse = ["Vitesse moyenne, distance, durée, distance en minutes", "Vitesse en km/h, distance, ordre de grandeur, vitesse sur des minutes, durée en minutes", "Erreur d'heures décimales, trajet en deux parties, vitesse sur des minutes, durée en minutes"];

  /* ---------- notions de 6e reprises en 5e (cercle6, bissec6, filtre6, fr_trous.js) ---------- */
  add("cercle6", 1, [old("cercle6", 1, ["graduee-distance"]), old("cercle6", 1, ["disque-ensemble"]), old("cercle6", 1, ["diametre-rayon"]), old("cercle6", 2, ["tresor"])]);
  add("cercle6", 2, [old("cercle6", 2, ["triangle-rayons"]), old("cercle6", 2, ["segment-cercle"]), old("cercle6", 2, ["tresor"]), old("cercle6", 1, ["disque-ensemble"])]);
  add("cercle6", 3, [old("cercle6", 3, ["deux-cercles"]), old("cercle6", 3, ["couronne"]), old("cercle6", 3, ["chevres"]), old("cercle6", 3, ["chevre-diametre"])]);
  T5.cercle6 = [["Rayon, diamètre, distances au centre", ["diametre-rayon", "triangle-rayons", "segment-cercle", "chevre-diametre"]], ["Cercle et disque : ensembles de points", ["disque-ensemble", "couronne", "graduee-distance"]], ["Problèmes (trésor, chèvres, deux cercles)", ["tresor", "chevres", "deux-cercles"]]];
  C5.cercle6 = ["Points à une distance donnée, disque, rayon, trésor", "Triangle de rayons, segment et cercle, trésor, disque", "Deux cercles, couronne, chèvres, diamètre"];
  add("bissec6", 1, [old("bissec6", 1, ["ecart-bissectrice", "double", "moitie"]), old("bissec6", 2, ["angle-plat"]), old("bissec6", 2, ["isocele"]), old("bissec6", 1, ["double"])]);
  add("bissec6", 2, [old("bissec6", 2, ["triangle"]), old("bissec6", 2, ["isocele"]), old("bissec6", 2, ["angle-plat"]), old("bissec6", 1, ["double"])]);
  add("bissec6", 3, [old("bissec6", 3, ["trois-demi-droites"]), old("bissec6", 3, ["deux-bissectrices"]), old("bissec6", 3, ["bissectrice-de-bissectrice"]), old("bissec6", 2, ["triangle"]), old("bissec6", 1, ["ecart-bissectrice"])]);
  T5.bissec6 = [["Bissectrice : moitié, double", ["moitie", "double", "ecart-bissectrice"]], ["Bissectrice dans un triangle", ["triangle", "isocele"]], ["Plusieurs demi-droites, angle plat", ["angle-plat", "trois-demi-droites", "deux-bissectrices", "bissectrice-de-bissectrice"]]];
  C5.bissec6 = ["Moitié, double, écart, angle plat, triangle isocèle", "Triangle, isocèle, angle plat, double", "Trois demi-droites, deux bissectrices, bissectrice d'une bissectrice, triangle"];
  add("filtre6", 1, [old("filtre6", 1, ["deux-criteres"]), old("filtre6", 1, ["min-sous-critere"]), old("filtre6", 1, ["un-critere"]), old("filtre6", 2, ["total"])]);
  add("filtre6", 2, [old("filtre6", 2, ["ou"]), old("filtre6", 2, ["choix"]), old("filtre6", 2, ["total"]), old("filtre6", 1, ["un-critere"])]);
  add("filtre6", 3, [old("filtre6", 3, ["budget"]), old("filtre6", 3, ["ecart"]), old("filtre6", 3, ["trois-criteres"]), old("filtre6", 2, ["choix"])]);
  T5.filtre6 = [["Filtrer selon un ou plusieurs critères", ["un-critere", "deux-criteres", "trois-criteres", "ou"]], ["Choisir, optimiser (minimum, budget)", ["min-sous-critere", "choix", "budget"]], ["Calculer à partir du tableau (total, écart)", ["total", "ecart"]]];
  C5.filtre6 = ["Deux critères, minimum sous un critère, un critère, total", "« ou », choix, total, un critère", "Budget, écart, trois critères, choix"];

  /* ---------- registres : niveaux de 5e (VARX), TECH et COMPS de 5e (accesseurs) ---------- */
  globalThis.NOFR5 = (id, lv) => (L5[id] && L5[id][lv] ? L5[id][lv]() : null);
  globalThis.TECH5 = T5; globalThis.COMPS5 = C5; /* 04.12 : lus par le morceau « fr4 » (notions reprises en 4e) */
  globalThis.PRETFR5 = (globalThis.PRETFR5 || []).concat(Object.keys(L5).filter((id) => GEN[id]));
  for (const id of Object.keys(L5)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L5[id][lv]) continue; const f = () => NOFR5(id, lv); f.fr = [7]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v5) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof5() ? v5 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T5)) { if (typeof TECH !== "undefined") getter(TECH, id, T5[id]); if (typeof COMPS !== "undefined" && C5[id]) getter(COMPS, id, C5[id]); }
})();
/* 04.12 après-midi (/contenu, restes du collège français) : défis (niveau 4) de 5e pour eq1 : les défis existants égalent deux
   expressions (ax + b = cx + d, 4e). 5e : tester une égalité, résoudre ax = c et x + b = c par les opérations inverses
   (tools/niveau_fr5.md). PROBX, fonction marquée f.fr = [7] et f.only : 5e française seule. */
(function () {
  const G = 7;
  if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
  const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
  PX("eq1", () => { /* forfait : prix fixe + prix par séance */
    const F = ri(8, 25), p = ri(3, 9), n1 = ri(4, 9), n2 = ri(8, 16), tot = F + p * n2, B = ri(60, 120), nmax = Math.floor((B - F) / p);
    return PB("forfait5", "Un club de sport fait payer une inscription de " + F + " € puis " + p + " € par séance. Pour " + M("n") + " séances, on paie " + M(F + " + " + p + " \\times n") + " euros.",
      [["a) Prix pour " + n1 + " séances (€)", F + p * n1], ["b) Hugo a payé " + tot + " €. Prix de ses séances seules (€)", tot - F], ["c) Combien de séances a-t-il faites ?", n2], ["d) Avec " + B + " €, combien de séances au plus peut-on payer (inscription comprise) ?", nmax]],
      ["b) On enlève d'abord l'inscription : " + tot + " − " + F + ". c) Le prix des séances vaut " + p + " × n : on divise par " + p + ".", "d) Il reste " + B + " − " + F + " € pour les séances ; combien de fois " + p + " € dans ce reste ?"],
      "a) " + M(F + " + " + p + " \\times " + n1 + " = " + (F + p * n1)) + " €. b) " + M(tot + " - " + F + " = " + (tot - F)) + " €. c) " + M(p + " \\times n = " + (tot - F)) + ", donc " + M("n = " + (tot - F) + " \\div " + p + " = " + n2) + ". d) " + M(B + " - " + F + " = " + (B - F)) + " ; " + M((B - F) + " = " + p + " \\times " + nmax + " + " + ((B - F) % p)) + " : " + nmax + " séances au plus.");
  });
  PX("eq1", () => { /* nombre mystère : opérations inverses */
    const a = ri(3, 9), b = ri(5, 30), x = ri(4, 15), r = a * x + b, y = ri(3, 12);
    return PB("mystere5", "Léo pense à un nombre. Il le multiplie par " + a + ", puis il ajoute " + b + " au résultat. Il obtient " + r + ".",
      [["a) Quel nombre avait-il obtenu avant d'ajouter " + b + " ?", r - b], ["b) Quel nombre Léo avait-il choisi ?", x], ["c) Vérifie : que donne le programme si on choisit " + y + " ?", a * y + b], ["d) Résous l'équation " + M(a + "x = " + a * y), y]],
      ["On remonte le programme en faisant les opérations inverses, dans l'ordre inverse : on enlève d'abord " + b + ", puis on divise par " + a + ".", "d) " + a + "x = … : x est le nombre qui, multiplié par " + a + ", donne ce résultat."],
      "a) " + M(r + " - " + b + " = " + (r - b)) + ". b) " + M((r - b) + " \\div " + a + " = " + x) + " (vérifie : " + M(a + " \\times " + x + " + " + b + " = " + r) + "). c) " + M(a + " \\times " + y + " + " + b + " = " + (a * y + b)) + ". d) " + M("x = " + a * y + " \\div " + a + " = " + y) + ".");
  });
  PX("eq1", () => { /* périmètre d'un triangle isocèle : x + b = c, ax = c */
    const base = ri(4, 12), side = ri(Math.floor(base / 2) + 1, 15), P = base + 2 * side, P2 = ri(20, 40) * 3;
    return PB("isocele5", "Un triangle isocèle a une base de " + base + " cm et deux côtés égaux de longueur " + M("x") + " cm. Son périmètre vaut " + P + " cm.",
      [["a) Écris l'égalité : " + M(base + " + 2x = " + P) + ". Que vaut " + M("2x") + " ?", P - base], ["b) Longueur " + M("x") + " de chaque côté égal (cm)", side], ["c) Un triangle équilatéral a un périmètre de " + P2 + " cm : longueur de son côté (cm)", P2 / 3]],
      ["a) Le périmètre est la somme des trois côtés. On enlève la base : " + P + " − " + base + ".", "b) 2x = " + (P - base) + " : on divise par 2. c) Trois côtés égaux : 3c = " + P2 + "."],
      "a) " + M("2x = " + P + " - " + base + " = " + (P - base)) + ". b) " + M("x = " + (P - base) + " \\div 2 = " + side) + " cm. c) " + M("3c = " + P2) + ", " + M("c = " + P2 / 3) + " cm.");
  });
})();

// @paquet fr4 — 04.12 (/contenu, 4e française « prête pour le test ») : formes de 4e par niveau (VARX f.fr = [8], f.only), 4e française seule
/* 04.12 (/contenu, mission « 4e française prête pour le test » ; rapport tools/archive/contenu_fr4_04-12.md ; étalons
   tools/niveau_fr4.md). Référentiel de la 4e en 2026-2027 : ATTENDUS DE FIN D'ANNÉE 2019 (programme du cycle 4 de 2020) et
   repères annuels de progression 2019 (le programme 2026 n'entre en 4e qu'en 2027-2028). Même mécanisme que la 5e (morceau
   « fr5 » ci-dessus, chargé AVANT celui-ci avec « fr6 » : clé de chargement FR4 = collège français + fr6 + fr5 + fr4) : une
   entrée VARX par niveau, réservée à la 4e française (f.fr = [8], f.co = [], f.only ; q.fr = [8]) ; niveau 1 = automatismes
   de 4e, 2 et 3 = attendus de fin de 4e, 4 = défis existants ; au moins 3 techniques (TECH de 4e par accesseurs) et 4 formes
   par niveau. Notions reprises de la 5e : niveau 1 de 4e = niveau 2 de 5e, niveau 2 = niveau 3 de 5e, niveau 3 = niveau 3 de
   5e et formes propres à la 4e. Hors programme de 4e (2019) écartés : double distributivité, identités remarquables,
   puissances d'exposant négatif d'une base autre que 10, propriétés algébriques des racines carrées (3√5), racine cubique,
   boule et sphère, sections de solides, étendue, quartiles, deux épreuves en probabilités, notation f(x), image, antécédent,
   coefficient multiplicateur (prix de départ après une évolution), fraction « irréductible » (mot de 3e) ; notions du
   programme 2026 de 4e (droite des milieux, ratios) et cercle de Thalès / tangente : retirées du catalogue de 4e (FR_HIDE). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR5 === "undefined" || typeof NOFR6 === "undefined") return;
  const { r6, fS, QN, QR, QP, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v)); /* relatif entre parenthèses après un signe opératoire */
  const D = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
  const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const FrS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1, a = n / g, b = d / g; return b === 1 ? String(a) : (a < 0 ? "-" : "") + Fr(Math.abs(a), b); };
  const FrP = (n, d) => (n * d < 0 ? "\\left(" + FrS(n, d) + "\\right)" : FrS(n, d));
  const U = (u) => "\\ \\text{" + u + "}";
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  const isP = (n) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
  const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
  const L4 = {}, T4 = {}, C4 = {};
  const prof4 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 8); };
  const voc4 = (t) => (typeof t !== "string" ? t : t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g, "Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g, (m) => (m.startsWith("fractions") ? "fractions simplifiées au maximum" : "fraction simplifiée au maximum")).replace(/irréductibles?/g, "simplifiée au maximum"));
  const C4q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [8], q: voc4(q.q), sol: voc4(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: voc4(g.ask), sol: voc4(g.sol) })); if (q.hints) o.hints = q.hints.map(voc4); return o; };
  /* 4e : ni double distributivité ni identités remarquables (« (x + 2)(x + 5) », « (x + 3)² ») ; pas de racine simplifiée
     (« 3\sqrt{5} ») ni de racine cubique ; pas de puissance d'exposant négatif d'une base autre que 10 ; pas de boule. */
  const HORS4 = /\)\s*\(\s*[0-9a-z]+\s*[+-]|\)\^\{?2\}?\s*-\s*\(|\d\s*\\sqrt|\\sqrt\[3\]|(?:^|[^0-9])(?:[2-9]|1[1-9])\^\{?-\d|\\right\)\^\{?-|\bboule\b|\bsphère\b|[ée]tendue|quartile/;
  const OK4 = new Set(["quartiles", "volcone"]); /* volcone : « une boule » en proposition fausse (solide de révolution) ; formes choisies par ctx */ /* médiane : le corrigé d'une forme de 3e cite l'étendue (formes choisies par ctx) */
  const okId = (id, q) => !!q && (OK4.has(id) || !HORS4.test(String(q.q) + " " + String(q.sol || "")));
  let CUR4 = null;
  const add = (id, lv, fns) => { (L4[id] = L4[id] || {})[lv] = C4q(() => { const prev = CUR4; CUR4 = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E4 = globalThis.__E4 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { const q = fns[t % fns.length](); if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR4 = prev; } }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR4 || id, q)) return q; } return null; };
  /* forme sans ctx du générateur, choisie par le texte (re), nommée (ctx) */
  const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR4 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; }; /* générateur et variantes (VAR, VARX) sans ctx */
  /* formes de 5e (morceau fr5) et de 6e (morceau fr6) : niveau lv, éventuellement restreintes à certains ctx */
  const five = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR5(id, lv); if (q && h(q.ctx) && okId(CUR4 || id, q)) return q; } return null; };
  const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
  const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
  const SO = (f) => (...a) => { const q = f(...a); return q ? Object.assign(q, { shownOk: true }) : q; }; /* réponse lisible dans l'énoncé (valeur d'un tableau, longueur conservée) : voulu */
  const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide, traps: traps || [] });
  const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
  const T5 = globalThis.TECH5 || {}, C5 = globalThis.COMPS5 || {}, T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};
  /* notion reprise de la 5e (ou de la 6e) : niveaux décalés (voir plus haut), formes propres à la 4e ajoutées (ext[lv]) */
  const reprise = (id, ext, tech, comps) => { ext = ext || {}; const from = L5has(id) ? five : six;
    for (const lv of [1, 2, 3]) add(id, lv, (ext["only" + lv] ? [] : [from(id, Math.min(lv + 1, 3))]).concat(ext[lv] || []));
    T4[id] = (T5[id] || T6[id] || []).concat(tech || []); C4[id] = comps || C5[id] || C6[id]; };
  const L5has = (id) => typeof PRETFR5 !== "undefined" && PRETFR5.includes(id);

  /* =================== Nombres et calculs =================== */
  /* ---------- rel (4e.NC.11 : produits et quotients de décimaux relatifs) ---------- */
  const decRel = (lv) => () => { const s = () => pk([1, -1]), t = pk([0, 1]); let a, b, v, op;
    if (t === 0) { a = s() * (lv === 1 ? ri(2, 9) : ri(11, 49) / 10); b = s() * (lv === 1 ? ri(2, 9) : pk([2, 4, 5, 0.5, 3])); v = r6(a * b); op = " \\times "; }
    else { v = s() * (lv === 1 ? ri(2, 9) : lv === 2 ? ri(11, 39) / 10 : ri(20, 90)); b = s() * (lv === 1 ? ri(2, 9) : lv === 2 ? pk([2, 4, 5]) : pk([0.7, 0.5, 0.2, 0.4])); a = r6(v * b); op = " \\div "; v = r6(v); }
    if (a < 0 && b < 0 && lv === 1 && R.rand() < 0.3) return null;
    return V("Calcule mentalement : " + M(N(a) + op + NP(b)) + ".", v, "Signe : " + (a * b > 0 ? "deux facteurs de même signe, résultat positif" : "signes contraires, résultat négatif") + " ; " + M(N(Math.abs(a)) + op + N(Math.abs(b)) + " = " + N(Math.abs(v))) + ", donc " + M(N(a) + op + NP(b) + " = " + N(v)) + ".", "dec-rel", [GR("Le résultat est-il positif (1) ou négatif (2) ?", v > 0 ? 1 : 2, v > 0 ? "Positif." : "Négatif.")], [TR(-v, "Règle des signes : compte les facteurs négatifs.")]); };
  const signProd = (lv) => () => { const n = lv === 1 ? 3 : 4, xs = Array.from({ length: n }, () => pk([1, -1]) * (ri(2, 99) / (pk([1, 10, 100])))); const neg = xs.filter((x) => x < 0).length; if (!neg) return null;
    return choose("Sans calculer, quel est le signe de " + M(xs.map((x, i) => (i ? NP(x) : x < 0 ? "(" + N(x) + ")" : N(x))).join(" \\times ")) + " ?", [["positif", neg % 2 === 0, "Compte les facteurs négatifs : " + neg + "."], ["négatif", neg % 2 === 1, "Compte les facteurs négatifs : " + neg + "."], ["on ne peut pas savoir sans calculer", false, "Le signe d'un produit se lit au nombre de facteurs négatifs."]], neg + " facteur" + (neg > 1 ? "s" : "") + " négatif" + (neg > 1 ? "s" : "") + " : nombre " + (neg % 2 ? "impair, le produit est négatif." : "pair, le produit est positif."), "signe-produit"); };
  add("rel", 1, [old("rel", 1, ["produit"]), old("rel", 1, ["division"]), decRel(1), signProd(1), old("rel", 2, ["puiss-par"]), old("rel", 3, ["moyenne"])]);
  add("rel", 2, [old("rel", 2, ["priorite"]), old("rel", 2, ["puiss-sans-par"]), old("rel", 3, ["gauche-droite"]), decRel(2), signProd(2), old("rel", 3, ["fraction-rel"])]);
  add("rel", 3, [old("rel", 3, ["crochets"]), old("rel", 3, ["fraction-rel"]), old("rel", 3, ["puiss-prio"]), old("rel", 3, ["valeur-x"]), decRel(3)]);
  T4.rel = [["Multiplier, diviser des relatifs (règle des signes)", ["produit", "division", "dec-rel", "signe-produit"]], ["Puissances et priorités", ["puiss-*", "priorite", "gauche-droite", "crochets"]], ["Quotients, valeur d'une expression, moyenne", ["fraction-rel", "valeur-x", "moyenne"]]];
  C4.rel = ["Produit, quotient, décimaux relatifs, signe d'un produit, carré d'un négatif, moyenne", "Priorités, −3² et (−3)², gauche à droite, décimaux, signe, quotient", "Crochets, quotient, puissances et priorités, valeur d'une expression, −63 ÷ (−0,7)"];

  /* ---------- fracmul (4e.NC.12, 13 : produit, quotient, inverse) ---------- */
  const inverse = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), s = pk([1, -1]);
    if (t === 0) { const n = s * ri(2, 12); return VF("Quel est l'inverse de " + M(N(n)) + " ? (fraction)", 1 / n, "L'inverse de " + M(N(n)) + " est " + M(FrS(1, n)) + " car " + M(NP(n) + " \\times " + FrP(1, n) + " = 1") + ".", "inverse", [], [TR(-n, "L'inverse n'est pas l'opposé."), TR(-1 / n, "L'inverse a le même signe que le nombre.")]); }
    if (t === 1) { let a = ri(1, 9), b = ri(2, 11); if (gcd(a, b) !== 1 || a === b) return null; return VF("Quel est l'inverse de " + M(s < 0 ? "-" + Fr(a, b) : Fr(a, b)) + " ? (fraction)", s * b / a, "On échange numérateur et dénominateur (même signe) : " + M(FrS(s * b, a)) + ", car " + M(FrP(s * a, b) + " \\times " + FrP(s * b, a) + " = 1") + ".", "inverse", [], [TR(-s * a / b, "C'est l'opposé ; l'inverse échange numérateur et dénominateur."), TR(-s * b / a, "L'inverse a le même signe.")]); }
    const d = pk([0.25, 0.2, 0.5, 1.25, 0.4, 2.5]) * s; return VF("Quel est l'inverse de " + M(N(d)) + " ? (nombre décimal ou fraction)", 1 / d, M(N(d) + " = " + FrS(Math.round(d * 100), 100)) + ", son inverse est " + M(FrS(100, Math.round(d * 100)) + " = " + N(r6(1 / d))) + ".", "inverse", [], [TR(-d, "L'inverse n'est pas l'opposé.")]); };
  add("fracmul", 1, [old("fracmul", 1, ["produit"]), old("fracmul", 1, ["entierx"]), inverse(1), old("fracmul", 1, ["cantine", "sentier", "velo"]), old("fracmul", 2, ["parentier"])]);
  add("fracmul", 2, [old("fracmul", 2, ["division"]), old("fracmul", 2, ["signes"]), old("fracmul", 2, ["erreur"]), old("fracmul", 2, ["recette", "ruban", "bouteilles"]), inverse(2)]);
  add("fracmul", 3, [old("fracmul", 3, ["etagee"]), old("fracmul", 3, ["priofrac"]), old("fracmul", 3, ["parendiv"]), old("fracmul", 3, ["heritage"]), old("fracmul", 2, ["signes"])]);
  T4.fracmul = [["Multiplier des fractions (signes compris)", ["produit", "entierx", "signes", "priofrac"]], ["Diviser : multiplier par l'inverse", ["inverse", "division", "parentier", "erreur", "parendiv", "etagee"]], ["Problèmes (fraction d'une quantité, combien de fois)", ["cantine", "sentier", "velo", "recette", "ruban", "bouteilles", "heritage"]]];
  C4.fracmul = ["Produit, entier × fraction, inverse, fraction d'une quantité, fraction ÷ entier", "Quotient, signes, erreur d'inverse, combien de fois, inverse d'un décimal", "Fraction de fractions, priorités, parenthèses et quotient, héritage, signes"];

  /* ---------- fracops (4e.NC.12, 14 : rationnels, problèmes) ---------- */
  const sommeRel = (lv) => () => { const ds = lv === 2 ? pk([[4, 6], [6, 8], [3, 4], [5, 10], [6, 9]]) : pk([[4, 6, 12], [3, 4, 6], [2, 5, 10], [6, 8, 12]]); const ns = ds.map((d) => pk([1, -1]) * ri(1, 2 * d - 1)); if (ns.some((n, i) => gcd(n, ds[i]) !== 1) || ns.every((n) => n > 0)) return null;
    const l = ds.reduce((a, b) => (a * b) / gcd(a, b)), S = ns.reduce((a, n, i) => a + (n * l) / ds[i], 0); if (!S) return null;
    const T = ns.map((n, i) => (i === 0 ? FrS(n, ds[i]) : (n < 0 ? " - " : " + ") + Fr(Math.abs(n), ds[i]))).join("");
    return VF("Calcule " + M(T) + " (fraction simplifiée au maximum).", S / l, "Dénominateur commun " + l + " : " + M(ns.map((n, i) => (i === 0 ? (n < 0 ? "-" : "") : n < 0 ? " - " : " + ") + Fr(Math.abs((n * l) / ds[i]), l)).join("") + " = " + FrS(S, l)) + ".", "somme-rel4", [GR("Dénominateur commun ?", l, M(l) + ".")], [TR(-S / l, "Attention au signe du résultat.")]); };
  const pbFrac = (lv) => () => { const p = pk([[1, 3], [2, 5], [1, 4], [3, 8], [2, 3], [3, 4]]), q = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 5]]);
    if (lv === 1) { const v = (p[0] * q[0]) / (p[1] * q[1]);
      return VF("Les " + M(Fr(p[0], p[1])) + " des élèves d'un collège sont demi-pensionnaires, et les " + M(Fr(q[0], q[1])) + " des demi-pensionnaires mangent du poisson le vendredi. Quelle fraction des élèves du collège mange du poisson le vendredi ?", v, "On prend les " + M(Fr(q[0], q[1])) + " des " + M(Fr(p[0], p[1])) + " : " + M(Fr(q[0], q[1]) + " \\times " + Fr(p[0], p[1]) + " = " + FrS(p[0] * q[0], p[1] * q[1])) + ".", "pb-frac4", [], [TR(p[0] / p[1] + q[0] / q[1], "« Les … de » se traduit par une multiplication.")]); }
    const v = (1 - p[0] / p[1]) * (1 - q[0] / q[1]), r = (p[1] - p[0]) * (q[1] - q[0]), d = p[1] * q[1];
    return VF("Lina dépense les " + M(Fr(p[0], p[1])) + " de son argent de poche, puis les " + M(Fr(q[0], q[1])) + " de ce qui lui reste. Quelle fraction de son argent de poche lui reste-t-il à la fin ?", v, "Après la 1re dépense, il reste " + M(FrS(p[1] - p[0], p[1])) + " ; elle en dépense les " + M(Fr(q[0], q[1])) + ", il en reste les " + M(FrS(q[1] - q[0], q[1])) + " : " + M(FrS(q[1] - q[0], q[1]) + " \\times " + FrS(p[1] - p[0], p[1]) + " = " + FrS(r, d)) + ".", "pb-frac4", [GR("Fraction restante après la 1re dépense ?", 1 - p[0] / p[1], M(FrS(p[1] - p[0], p[1])) + ".")], [TR(1 - p[0] / p[1] - q[0] / q[1], "La 2e fraction porte sur ce qui reste, pas sur le total.")]); };
  add("fracops", 1, [old("fracops", 1, ["diff-negative"]), old("fracops", 1, ["produit"]), old("fracops", 1, ["quotient"]), pbFrac(1)]);
  add("fracops", 2, [old("fracops", 2, ["priorite"]), old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier"]), sommeRel(2), pbFrac(2)]);
  add("fracops", 3, [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), sommeRel(3), pbFrac(2)]);
  T4.fracops = [["Additionner, soustraire des rationnels", ["diff-negative", "somme-rel4"]], ["Multiplier, diviser ; priorités", ["produit", "quotient", "priorite", "parenthese", "div-entier", "carre", "fraction-etagee"]], ["Problèmes avec des fractions", ["reservoir", "pb-frac4"]]];
  C4.fracops = ["Différence négative, produit, quotient, fraction d'une fraction", "Priorités, parenthèses, division par un entier, somme de relatifs, fraction du reste", "Carré d'une fraction, fraction étagée, réservoir, trois fractions, fraction du reste"];

  /* ---------- puiss (4e.NC.01, 06, 07 : puissances de 10, exposants positifs ; formules générales non exigées) ---------- */
  const p10 = (lv) => () => { const t = pk(lv === 1 ? [0, 1, 2] : [0, 1, 3]), n = ri(2, lv === 1 ? 5 : 7);
    if (t === 0) return V("Écris " + M("10^{-" + n + "}") + " sous forme décimale.", r6(Math.pow(10, -n)), M("10^{-" + n + "} = " + Fr(1, "10^{" + n + "}") + " = " + N(r6(Math.pow(10, -n))) ) + " (" + n + " chiffre" + (n > 1 ? "s" : "") + " après la virgule, le dernier est 1).", "p10dec", [], [TR(-Math.pow(10, n), "Un exposant négatif ne donne pas un nombre négatif."), TR(r6(Math.pow(10, -n + 1)), "Compte les chiffres après la virgule.")]);
    if (t === 1) return V("Complète : " + M(N(r6(Math.pow(10, -n))) + " = 10^{\\square}") + ". Quel est l'exposant ?", -n, M(N(r6(Math.pow(10, -n))) + " = " + Fr(1, "10^{" + n + "}") + " = 10^{-" + n + "}") + ".", "p10dec", [], [TR(n, "Le nombre est plus petit que 1 : l'exposant est négatif."), TR(-(n - 1), "Compte les chiffres après la virgule.")]);
    if (t === 2) return V("Écris " + M("10^{" + n + "}") + " sous forme d'un nombre entier.", Math.pow(10, n), M("10^{" + n + "}") + " = 1 suivi de " + n + " zéros = " + M(N(Math.pow(10, n))) + ".", "p10dec", [], [TR(10 * n, "Ce n'est pas 10 × " + n + ".")]);
    const a = ri(2, 6), b = ri(-6, -1); return V("Complète : " + M("10^{" + a + "} \\times 10^{" + b + "} = 10^{\\square}") + ". Quel est l'exposant ?", a + b, M("10^{" + a + "} \\times 10^{" + b + "}") + " : on multiplie par 10 " + a + " fois puis on divise par 10 " + -b + " fois : " + M("10^{" + (a + b) + "}") + ".", "p10dec", [], [TR(a * b, "Les exposants s'additionnent, ils ne se multiplient pas.")]); };
  const ecrireP = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]);
    if (t === 0) { const a = ri(2, 9), n = ri(3, 6); return V("Complète : " + M(Array(n).fill(a).join(" \\times ") + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + a + " apparaît " + n + " fois : " + M(a + "^{" + n + "}") + ".", "ecrire-puiss", [], [TR(a * n, "Ce n'est pas " + a + " × " + n + ".")]); }
    if (t === 1) { const a = -ri(2, 5), n = ri(3, 5); return V("Complète : " + M(Array(n).fill("(" + a + ")").join(" \\times ") + " = (" + a + ")^{\\square}") + ". Quel est l'exposant ? Puis réfléchis au signe du résultat.", n, "Le facteur " + M("(" + a + ")") + " apparaît " + n + " fois : " + M("(" + a + ")^{" + n + "} = " + Math.pow(a, n)) + " (" + (n % 2 ? "nombre impair de facteurs négatifs : négatif" : "nombre pair : positif") + ").", "ecrire-puiss", [], [TR(Math.pow(a, n), "On demande l'exposant.")]); }
    const p = ri(2, 4), q = ri(2, 5); return V("On écrit " + M(Array(p).fill("a").concat(Array(q).fill("b")).join(" \\times ") + " \\times a") + " sous la forme " + M("a^{m} \\times b^{n}") + ". Que vaut " + M("m + n") + " ?", p + 1 + q, M("a") + " apparaît " + (p + 1) + " fois, " + M("b") + " " + q + " fois : " + M("a^{" + (p + 1) + "} \\times b^{" + q + "}") + ", donc " + M("m + n = " + (p + 1 + q)) + ".", "ecrire-puiss", [], [TR(p + q, "Compte aussi le dernier facteur a.")]); };
  const cmp10 = (lv) => () => { const e1 = ri(lv === 3 ? -6 : 2, 8), e2 = e1 + pk([-1, 1]) * ri(1, 2), a = ri(11, 98) / 10, b = ri(11, 98) / 10; if (a * Math.pow(10, e1) === b * Math.pow(10, e2)) return null;
    const A = N(a) + " \\times 10^{" + e1 + "}", B = N(b) + " \\times 10^{" + e2 + "}", big = a * Math.pow(10, e1) > b * Math.pow(10, e2);
    return choose("Quel est le plus grand de ces deux nombres ?", [[M(A), big, "Compare d'abord les puissances de 10."], [M(B), !big, "Compare d'abord les puissances de 10."]], "En notation scientifique, on compare d'abord les exposants : " + M("10^{" + Math.max(e1, e2) + "} > 10^{" + Math.min(e1, e2) + "}") + ", donc le plus grand est " + M(big ? A : B) + ".", "cmp10"); };
  add("puiss", 1, [p10(1), ecrireP(1), old("puiss", 1, ["prod"]), old("puiss", 1, ["signe"]), old("puiss", 1, ["quot", "pp"])]);
  add("puiss", 2, [old("puiss", 2, ["dix"]), old("puiss", 2, ["erreur"]), old("puiss", 2, ["astuce"]), p10(2), ecrireP(2), cmp10(2)]);
  add("puiss", 3, [old("puiss", 3, ["decomp"]), old("puiss", 2, ["dix"]), cmp10(3), ecrireP(2), old("puiss", 1, ["pp"]), old("puiss", 2, ["astuce"])]);
  T4.puiss = [["Puissances de 10 (exposants positifs ou négatifs)", ["p10dec", "dix", "cmp10"]], ["Écrire un produit avec une puissance", ["ecrire-puiss", "prod", "quot", "pp"]], ["Calculer avec des puissances (signe, astuce, erreur)", ["signe", "astuce", "erreur", "decomp"]]];
  C4.puiss = ["10⁻³ en décimal, 7 × 7 × 7 = 7ⁿ, 10³ × 10⁵, −2⁴, quotient de puissances", "Puissances de 10 à exposants négatifs, erreur d'exposant, 2² × 50², comparer deux écritures scientifiques", "Simplifier un quotient (15⁵ ÷ (3⁴ × 5³)), 10⁻² × 10⁻⁶ ÷ 10⁵, comparer, (a^m)^n"];

  /* ---------- sci (4e.NC.02, 03, 07) ---------- */
  const SCX = ["coeur", "cheveu", "virus", "bacterie", "dist", "pop", "lune"];
  add("sci", 1, [old("sci", 1, ["grand"]), old("sci", 1, ["versdec"]), old("sci", 1, ["petit"]), old("sci", 1, SCX), old("sci", 2, ["comparer"])]);
  add("sci", 2, [old("sci", 2, ["renorm"]), old("sci", 2, ["comparer"]), old("sci", 2, ["mg", "um", "nm"]), old("sci", 2, ["km6", "dist-km"]), old("sci", 1, SCX)]);
  add("sci", 3, [old("sci", 3, ["somme"]), old("sci", 3, ["renorm-petit"]), old("sci", 3, ["dm3", "cm3", "km3"]), old("sci", 3, ["km2", "cm2", "mm2"]), old("sci", 2, ["nm", "um"])]);
  T4.sci = [["Écrire en notation scientifique (et inversement)", ["grand", "versdec", "petit", "renorm", "renorm-petit"]], ["Ordres de grandeur en sciences (préfixes de nano à giga)", SCX.concat(["mg", "um", "nm", "km6", "dist-km"])], ["Comparer, calculer, convertir", ["comparer", "somme", "dm3", "km2", "cm3", "cm2", "mm2", "km3"]]];
  C4.sci = ["Grand ou petit nombre en notation scientifique, écriture décimale, objets des sciences, comparer", "Renormaliser, comparer, préfixes (mg, µm, nm), distances", "Somme, renormaliser un petit nombre, volumes et aires en notation scientifique, préfixes"];

  /* ---------- premiers (4e.NC.18–21) ---------- */
  const estPremier = (lv) => () => { const P = lv === 1 ? [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37] : [41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], C = lv === 1 ? [9, 15, 21, 25, 27, 33, 35, 39, 49] : [51, 57, 69, 77, 87, 91, 93, 63, 81, 99, 119, 133], p = pk(P), cs = sh(C).slice(0, 3), opts = sh([[M(p), true]].concat(cs.map((c) => [M(c), false, c + " = " + fac(c).replace(/\\times/g, "×").replace(/\^\{(\d+)\}/g, "^$1") + " : il n'est pas premier."])));
    return choose("Lequel de ces nombres est premier ?", opts, p + " n'a que deux diviseurs, 1 et lui-même (aucun nombre premier jusqu'à " + Math.floor(Math.sqrt(p)) + " ne le divise).", "est-premier"); };
  const fracEg = (lv) => () => { const [a, b] = pk([[2, 7], [2, 5], [3, 7], [3, 5], [4, 9], [5, 8], [2, 9], [3, 11]]), ps = sh([7, 11, 13, 17, 19, 23, 31]).slice(0, 4), k = ri(0, 3);
    const opts = ps.map((p, i) => { if (i === k) return [M(Fr(a * p, b * p)), true]; let c = a, d = b + pk([1, 2, -1]); if (gcd(c, d) !== 1 || d <= c) d = b + 3; return [M(Fr(c * p, d * p)), false, M(Fr(c * p, d * p) + " = " + FrS(c, d)) + "."]; });
    return choose("Laquelle de ces fractions est égale à " + M(Fr(a, b)) + " ? (décompose numérateur et dénominateur)", opts, M(Fr(a * ps[k], b * ps[k]) + " = " + Fr(a + " \\times " + ps[k], b + " \\times " + ps[k]) + " = " + Fr(a, b)) + " : on simplifie par le facteur premier commun " + ps[k] + ".", "fractions-egales"); };
  const simpPrem = (lv) => () => { const g = pk(lv === 1 ? [2, 3, 5, 6, 7] : [6, 10, 12, 14, 15, 21, 35, 9, 45]), n = ri(2, lv === 1 ? 12 : 30), d = ri(2, lv === 1 ? 12 : 30); if (gcd(n, d) !== 1 || n === d || n * g > 999 || d * g > 999) return null;
    return V("Simplifie au maximum la fraction " + M(Fr(n * g, d * g)) + " à l'aide des décompositions en facteurs premiers. Quel est le dénominateur obtenu ?", d, M(n * g + " = " + fac(n * g)) + " et " + M(d * g + " = " + fac(d * g)) + " ; on simplifie par les facteurs communs (" + M(g + " = " + fac(g)) + ") : " + M(Fr(n * g, d * g) + " = " + Fr(n, d)) + ".", "simplifier-premiers", [GR("Plus grand facteur commun au numérateur et au dénominateur ?", g, M(g) + ".")], [TR(n, "On demande le dénominateur.")]); };
  const bouquets = () => { const g = pk([6, 8, 9, 10, 12, 14, 15, 18, 21, 24]), a = ri(5, 40), b = ri(5, 40), t = pk([0, 1]); if (gcd(a, b) !== 1 || a === b) return null; const R1 = g * a, T1 = g * b;
    return V("Un fleuriste a " + R1 + " roses et " + T1 + " tulipes. Il veut réaliser le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. " + (t ? "Combien de roses y aura-t-il dans chaque bouquet ?" : "Combien de bouquets réalisera-t-il ?"), t ? a : g, M(R1 + " = " + fac(R1)) + " et " + M(T1 + " = " + fac(T1)) + " ; le plus grand diviseur commun est " + M(g) + " : " + g + " bouquets de " + a + " roses et " + b + " tulipes.", "bouquets", [GR("Plus grand nombre de bouquets ?", g, M(g) + ".")], [TR(t ? g : a, t ? "C'est le nombre de bouquets." : "C'est le nombre de roses par bouquet."), TR(R1 + T1, "Le nombre de bouquets divise les deux nombres de fleurs.")]); };
  add("premiers", 1, [gen("premiers", 1, "compter-premiers", /Combien y a-t-il de nombres premiers/), gen("premiers", 1, "premier-voisin", /nombre premier strictement/), estPremier(1), gen("premiers", 2, "petit-facteur", /plus petit facteur premier/), simpPrem(1)]);
  add("premiers", 2, [gen("premiers", 2, "petit-facteur", /plus petit facteur premier/), gen("premiers", 2, "exposant", /exposant/), gen("premiers", 2, "grand-facteur", /plus grand facteur premier/), fracEg(2), estPremier(2)]);
  add("premiers", 3, [gen("premiers", 3, "recompose", /a pour décomposition/), gen("premiers", 3, "nb-facteurs", /Combien (de nombres premiers différents|de facteurs)/), simpPrem(3), bouquets, estPremier(2)]);
  T4.premiers = [["Reconnaître les nombres premiers (inférieurs à 100)", ["compter-premiers", "premier-voisin", "est-premier"]], ["Décomposer en produit de facteurs premiers", ["petit-facteur", "exposant", "grand-facteur", "recompose", "nb-facteurs"]], ["Utiliser la décomposition (fractions égales, simplifier, problèmes)", ["fractions-egales", "simplifier-premiers", "bouquets"]]];
  C4.premiers = ["Compter les nombres premiers, premier voisin, lequel est premier, plus petit facteur premier, simplifier", "Plus petit facteur, exposant, plus grand facteur premier, fractions égales, lequel est premier (< 100)", "Retrouver le nombre, nombre de facteurs, simplifier 140/135, bouquets, nombre premier"];

  /* ---------- carres (4e.NC.04, 05) ---------- */
  const carreParfait = () => { const k = ri(4, 12), sq = k * k, cs = sh([sq + pk([1, 2, -1]), sq + k, (k + 1) * (k + 1) - 2, sq * 2]).filter((x) => x !== sq && Math.sqrt(x) % 1).slice(0, 3);
    return choose("Lequel de ces nombres est un carré parfait ?", sh([[M(sq), true]].concat(cs.map((c) => [M(c), false, c + " n'est le carré d'aucun entier."]))), M(sq + " = " + k + "^2 = " + k + " \\times " + k) + ".", "carre-parfait"); };
  const defRac = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2]), n = pk([2, 3, 5, 6, 7, 10, 11, 13]), k = ri(4, 15);
    if (t === 0) return V("Sans calculatrice : " + M("\\left(\\sqrt{" + n + "}\\right)^2") + " = ?", n, "Par définition, " + M("\\sqrt{" + n + "}") + " est le nombre positif dont le carré vaut " + n + ".", "def-racine", [], [TR(n * n, "C'est la définition de la racine carrée.")]);
    if (t === 1) return V("Quel nombre positif " + M("x") + " vérifie " + M("\\sqrt{x} = " + k) + " ?", k * k, M("x = " + k + "^2 = " + k * k) + ".", "def-racine", [], [TR(Math.sqrt(k), "On élève au carré."), TR(2 * k, "Le carré n'est pas le double.")]);
    const a = ri(2, 12); return V("Calcule " + M("\\sqrt{" + a * a + "} + \\sqrt{" + k * k + "}") + ".", a + k, M("\\sqrt{" + a * a + "} = " + a) + " et " + M("\\sqrt{" + k * k + "} = " + k) + " : " + M(a + k) + ".", "def-racine", [], [TR(r6(Math.sqrt(a * a + k * k)), "On calcule chaque racine séparément.")]); };
  const perimCarre = (lv) => () => { const A = pk(lv === 2 ? [15, 20, 30, 40, 50] : [12, 18, 24, 45, 60, 75]), c = Math.sqrt(A), P = 4 * c;
    return VR("Un carré a une aire de " + M(A + U("cm²")) + ". Calcule son périmètre, arrondi au dixième de cm (calculatrice permise).", P, 0.1, "Côté : " + M("\\sqrt{" + A + "} \\approx " + N(+c.toFixed(3))) + " cm ; périmètre " + M("4 \\times \\sqrt{" + A + "} \\approx " + N(+P.toFixed(1))) + " cm.", "perim-carre", [GR("Côté du carré, au centième ?", c, M("\\sqrt{" + A + "}") + ".", 0.01)], [TR(A / 4, "Le côté est la racine carrée de l'aire, pas l'aire ÷ 4.")]); };
  add("carres", 1, [old("carres", 1, ["racine"]), old("carres", 1, ["carre"]), old("carres", 1, ["aire", "potager", "chaises"]), carreParfait]);
  add("carres", 2, [old("carres", 2, ["decimal"]), old("carres", 2, ["somme-carres"]), old("carres", 2, ["carre-3chiffres"]), defRac(2), perimCarre(2)]);
  add("carres", 3, [old("carres", 3, ["racine-somme"]), old("carres", 3, ["encadrer"]), perimCarre(3), defRac(3), carreParfait]);
  T4.carres = [["Carrés parfaits de 1 à 144", ["carre", "carre-parfait", "carre-3chiffres", "encadrer"]], ["Racine carrée : définition et calcul", ["racine", "decimal", "somme-carres", "racine-somme", "def-racine"]], ["Problèmes (côté d'un carré, aire, périmètre)", ["aire", "potager", "chaises", "perim-carre"]]];
  C4.carres = ["√144, 14², côté d'un carré d'aire donnée, carré parfait", "√1,21, √(6² + 8²), carré de 784, (√7)², périmètre d'un carré d'aire 15 cm²", "√(a² + b²), carré parfait suivant, périmètre arrondi, √x = 9, carré parfait"];

  /* ---------- racenc (4e.NC.09, 15) ---------- */
  const calcRac = () => { const n = pk([2, 3, 5, 6, 7, 8, 10, 11, 13, 15, 17, 19, 20, 22, 30]); return VR("À la calculatrice, donne une valeur approchée de " + M("\\sqrt{" + n + "}") + " au centième.", Math.sqrt(n), 0.01, M("\\sqrt{" + n + "} \\approx " + N(+Math.sqrt(n).toFixed(2))) + " (contrôle : " + M(N(+Math.sqrt(n).toFixed(2)) + "^2 \\approx " + N(+(Math.sqrt(n).toFixed(2) ** 2).toFixed(2))) + ").", "calculatrice", [], [TR(n / 2, "La racine carrée n'est pas la moitié.")]); };
  const racAire = () => { const A = pk([50, 70, 90, 120, 150, 200, 250, 300]), t = pk(["Un jardin carré", "Une pièce carrée", "Une terrasse carrée"]);
    return VR(t + " a une aire de " + M(A + U("m²")) + ". Quelle est la longueur de son côté, au dixième de mètre près ?", Math.sqrt(A), 0.1, "Côté " + M("c") + " tel que " + M("c^2 = " + A) + " : " + M("c = \\sqrt{" + A + "} \\approx " + N(+Math.sqrt(A).toFixed(1))) + " m (entre " + Math.floor(Math.sqrt(A)) + " et " + Math.ceil(Math.sqrt(A)) + ").", "racine-aire", [GR("Entier juste en dessous de la racine ?", Math.floor(Math.sqrt(A)), M(Math.floor(Math.sqrt(A))) + ".")], [TR(A / 4, "On cherche le côté, pas le quart de l'aire.")]); };
  add("racenc", 1, [old("racenc", 1, ["encadre-bas", "encadre-haut"]), old("racenc", 1, ["proche"]), old("racenc", 1, ["comparer"]), calcRac]);
  add("racenc", 2, [old("racenc", 2, ["ranger"]), old("racenc", 2, ["dixieme"]), racAire, old("racenc", 1, ["encadre-bas", "encadre-haut"]), calcRac]);
  add("racenc", 3, [old("racenc", 3, ["entre-racines"]), old("racenc", 3, ["plus-grand-n"]), old("racenc", 3, ["compte-n"]), racAire, old("racenc", 2, ["ranger"])]);
  T4.racenc = [["Encadrer une racine entre deux entiers", ["encadre-bas", "encadre-haut", "proche", "entre-racines", "compte-n", "plus-grand-n"]], ["Comparer, ranger", ["comparer", "ranger"]], ["Valeur approchée (calculatrice, dixième), situations", ["dixieme", "calculatrice", "racine-aire"]]];
  C4.racenc = ["Encadrer √96, entier le plus proche, comparer 12 et √142, valeur approchée à la calculatrice", "Ranger, encadrer au dixième, côté d'un carré, encadrer, calculatrice", "Entiers entre deux racines, plus grand n, compter les n, côté d'un carré, ranger"];

  /* ---------- monomes (4e.NC.06, 23 : produits de puissances d'une lettre) ---------- */
  add("monomes", 1, [old("monomes", 1, ["simple"]), old("monomes", 1, ["exposants"]), old("monomes", 1, ["signe"]), old("monomes", 2, ["erreur"])]);
  add("monomes", 2, [old("monomes", 2, ["deuxlettres"]), old("monomes", 2, ["carre"]), old("monomes", 2, ["erreur"]), old("monomes", 2, ["trois"])]);
  add("monomes", 3, [old("monomes", 3, ["manquant"]), old("monomes", 3, ["racine"]), old("monomes", 2, ["trois"]), old("monomes", 3, ["quotient"]), old("monomes", 2, ["carre"])]);
  T4.monomes = [["Produit de monômes (coefficients, exposants)", ["simple", "exposants", "deuxlettres", "trois"]], ["Signes et carrés", ["signe", "carre", "racine"]], ["Erreurs, facteur manquant, quotient", ["erreur", "manquant", "quotient"]]];
  C4.monomes = ["7y × 4y, 3x² × 4x³, signes, erreur d'exposant", "Deux lettres, carré d'un monôme, erreur, trois facteurs", "Facteur manquant, M² = 81x⁸, trois facteurs, quotient, carré"];

  /* ---------- eqfrac (4e.NC.27 : équations du premier degré à coefficients fractionnaires) ---------- */
  add("eqfrac", 1, [old("eqfrac", 1, ["xsura"]), old("eqfrac", 1, ["diviser"]), old("eqfrac", 1, ["coefficient", "numerateur"]), old("eqfrac", 2, ["croix"])]);
  add("eqfrac", 2, [old("eqfrac", 2, ["croix"]), old("eqfrac", 2, ["xdeuxcotes"]), old("eqfrac", 2, ["deuxfractions"]), old("eqfrac", 1, ["numerateur"]), old("eqfrac", 1, ["diviser"])]);
  add("eqfrac", 3, [old("eqfrac", 3, ["deuxnumerateurs"]), old("eqfrac", 3, ["erreur"]), old("eqfrac", 3, ["sommefractions"]), old("eqfrac", 2, ["xdeuxcotes"]), old("eqfrac", 1, ["coefficient"])]);
  T4.eqfrac = [["Équations avec x divisé par un nombre", ["xsura", "coefficient", "numerateur"]], ["Égalité de deux fractions (produit en croix)", ["croix", "deuxfractions", "xdeuxcotes"]], ["Méthodes : diviser d'abord, plusieurs fractions, erreurs", ["diviser", "deuxnumerateurs", "erreur", "sommefractions"]]];
  C4.eqfrac = ["x/7 − 4 = −1, 3(x − 5) = −24, 7x/3 = −6, produit en croix", "Produit en croix, x des deux côtés, deux fractions, numérateur, diviser d'abord", "Deux numérateurs, erreur, somme de fractions, x des deux côtés, coefficient fractionnaire"];

  /* =================== Grandeurs, géométrie =================== */
  /* ---------- pyth (4e.EG.07, NC.16) : valeurs exactes de la forme a√b écartées (propriétés des racines : hors programme) ---------- */
  const hypArr = (lv) => () => { const a = lv === 2 ? ri(3, 15) : ri(21, 89) / 10, b = lv === 2 ? ri(3, 15) : ri(21, 89) / 10, c = Math.sqrt(a * a + b * b); if (Math.abs(c - Math.round(c)) < 0.01) return null; const [P, Q, Rr] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"]]);
    return VR("Le triangle " + M(P + Q + Rr) + " est rectangle en " + M(P) + ", avec " + M(P + Q + " = " + N(a)) + " cm et " + M(P + Rr + " = " + N(b)) + " cm. Calcule " + M(Q + Rr) + ", arrondie au dixième de cm.", c, 0.1, "Théorème de Pythagore : " + M(Q + Rr + "^2 = " + N(a) + "^2 + " + N(b) + "^2 = " + N(r6(a * a + b * b))) + ", donc " + M(Q + Rr + " = \\sqrt{" + N(r6(a * a + b * b)) + "} \\approx " + N(+c.toFixed(1))) + " cm.", "hyp-arrondi", [GR(M(Q + Rr + "^2") + " = ?", r6(a * a + b * b), M(N(r6(a * a + b * b))) + ".")], [TR(a + b, "On n'additionne pas les longueurs, mais leurs carrés.")]); };
  const cathArr = () => { const c = ri(61, 150) / 10, a = ri(20, Math.floor(c * 10) - 8) / 10, b = Math.sqrt(c * c - a * a); if (b < 1) return null;
    return VR("Le triangle " + M("KLM") + " est rectangle en " + M("L") + ", avec " + M("KM = " + N(c)) + " cm et " + M("KL = " + N(a)) + " cm. Calcule " + M("LM") + ", arrondie au dixième de cm.", b, 0.1, "Pythagore : " + M("KM^2 = KL^2 + LM^2") + ", donc " + M("LM^2 = " + N(c) + "^2 - " + N(a) + "^2 = " + N(r6(c * c - a * a))) + " et " + M("LM \\approx " + N(+b.toFixed(1))) + " cm.", "cath-arrondi", [], [TR(Math.sqrt(c * c + a * a), "[KM] est l'hypoténuse : on soustrait les carrés.")]); };
  add("pyth", 1, [old("pyth", 1, ["hyp"]), old("pyth", 1, ["cath"]), old("pyth", 1, ["echelle", "cerfvolant", "mat"]), old("pyth", 2, ["erreur"])]);
  add("pyth", 2, [old("pyth", 2, ["parc", "terrain"]), old("pyth", 2, ["erreur"]), hypArr(2), cathArr, old("pyth", 1, ["cerfvolant", "echelle"])]);
  add("pyth", 3, [old("pyth", 3, ["carrecercle"]), old("pyth", 3, ["toboggan", "rampe"]), old("pyth", 3, ["perimetre"]), hypArr(3), cathArr]);
  T4.pyth = [["Calculer l'hypoténuse", ["hyp", "parc", "terrain", "toboggan", "rampe", "hyp-arrondi"]], ["Calculer un côté de l'angle droit", ["cath", "echelle", "cerfvolant", "mat", "cath-arrondi"]], ["Problèmes en plusieurs étapes, erreurs", ["erreur", "perimetre", "carrecercle"]]];
  C4.pyth = ["Hypoténuse, côté de l'angle droit, échelle ou cerf-volant, erreur", "Raccourci en diagonale, erreur, valeurs décimales arrondies", "Carré inscrit dans un cercle, rampe, périmètre, longueurs arrondies"];

  /* ---------- pythrec (4e.EG.07 : réciproque) ---------- */
  const etagere = (lv) => () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29], [9, 40, 41], [7, 24, 25]]), k = lv === 1 ? pk([1, 2]) : pk([2, 3, 0.2, 0.5]), ok = R.rand() < 0.5, A = r6(a * k), B = r6(b * k), C = r6(c * k + (ok ? 0 : pk([1, -1]) * (k < 1 ? 0.1 : 1)));
    return choose("Alan pose une étagère [RS] contre un mur vertical [RT] ; elle est maintenue par un support [ST]. Il mesure " + M("RS = " + N(B)) + " cm, " + M("RT = " + N(A)) + " cm et " + M("ST = " + N(C)) + " cm. L'étagère est-elle perpendiculaire au mur (triangle RST rectangle en R) ?", [["Oui", ok, "Compare ST² et RS² + RT²."], ["Non", !ok, "Compare ST² et RS² + RT²."]], M("ST^2 = " + N(r6(C * C))) + " et " + M("RS^2 + RT^2 = " + N(r6(A * A + B * B))) + " : " + (ok ? "égaux, donc d'après la réciproque du théorème de Pythagore, RST est rectangle en R." : "différents, donc RST n'est pas rectangle (sinon on aurait l'égalité)."), "etagere"); };
  add("pythrec", 1, [old("pythrec", 1, ["somme"]), old("pythrec", 1, ["ecart"]), old("pythrec", 1, ["compter"]), etagere(1), old("pythrec", 2, ["trouverx"])]);
  add("pythrec", 2, [old("pythrec", 2, ["decimaux"]), old("pythrec", 2, ["repere"]), old("pythrec", 2, ["trouverx"]), etagere(2)]);
  add("pythrec", 3, [old("pythrec", 3, ["racines"]), old("pythrec", 3, ["cadre"]), old("pythrec", 3, ["menuisier"]), etagere(3), old("pythrec", 1, ["compter"])]);
  T4.pythrec = [["Calculer et comparer les carrés des côtés", ["somme", "ecart", "decimaux", "racines"]], ["Décider si un triangle est rectangle", ["compter", "etagere"]], ["Construire ou contrôler un angle droit (problèmes)", ["trouverx", "cadre", "menuisier", "repere"]]];
  C4.pythrec = ["Somme des carrés, écart, compter les triangles rectangles, étagère, côté manquant", "Côtés décimaux, repère, côté manquant, étagère", "Côtés en racines, cadre, menuisier, étagère, compter"];

  /* ---------- pythfig (4e.NC.16 : Pythagore dans les figures et les solides) ---------- */
  const diagCarre = (lv) => () => { const c = lv === 1 ? ri(3, 12) : ri(21, 99) / 10; return VR("Calcule la longueur de la diagonale d'un carré de côté " + M(N(c)) + " cm, arrondie au dixième.", c * Math.SQRT2, 0.1, "La diagonale est l'hypoténuse d'un triangle rectangle isocèle : " + M("d^2 = " + N(c) + "^2 + " + N(c) + "^2 = " + N(r6(2 * c * c))) + ", " + M("d \\approx " + N(+(c * Math.SQRT2).toFixed(1))) + " cm.", "diag-carre", [GR(M("d^2") + " = ?", r6(2 * c * c), M(N(r6(2 * c * c))) + ".")], [TR(2 * c, "La diagonale n'est pas le double du côté.")]); };
  const hautEqui = () => { const c = ri(4, 16); return VR("Calcule la hauteur d'un triangle équilatéral de côté " + M(c) + " cm, arrondie au dixième.", (c * Math.sqrt(3)) / 2, 0.1, "La hauteur coupe la base en son milieu : " + M("h^2 = " + c + "^2 - " + N(c / 2) + "^2 = " + N(r6(0.75 * c * c))) + ", " + M("h \\approx " + N(+((c * Math.sqrt(3)) / 2).toFixed(1))) + " cm.", "haut-equi", [GR("Demi-base (cm) ?", c / 2, M(N(c / 2)) + ".")], [TR(Math.sqrt(c * c + (c / 2) ** 2), "Le côté est l'hypoténuse : on soustrait.")]); };
  const diagCube = () => { const a = ri(2, 12); return VR("Un cube a une arête de " + M(a) + " cm. Calcule la longueur d'une diagonale d'une face, puis celle de la grande diagonale du cube (d'un sommet au sommet opposé). Donne la grande diagonale, arrondie au dixième.", a * Math.sqrt(3), 0.1, "Diagonale d'une face : " + M("d^2 = " + a + "^2 + " + a + "^2 = " + 2 * a * a) + " ; grande diagonale : " + M("D^2 = d^2 + " + a + "^2 = " + 3 * a * a) + ", " + M("D \\approx " + N(+(a * Math.sqrt(3)).toFixed(1))) + " cm.", "diag-cube", [GR(M("d^2") + " (diagonale d'une face) ?", 2 * a * a, M(2 * a * a) + ".")], [TR(a * Math.SQRT2, "C'est la diagonale d'une face.")]); };
  const losange = () => { const [p, q] = pk([[3, 4], [6, 8], [5, 12], [8, 15], [9, 12], [12, 16], [7, 24]]);
    return V("Les diagonales d'un losange mesurent " + M(2 * p) + " cm et " + M(2 * q) + " cm. Quelle est la longueur d'un côté (en cm) ?", Math.sqrt(p * p + q * q), "Les diagonales se coupent en leur milieu et à angle droit : triangle rectangle de côtés " + p + " et " + q + " ; " + M("c^2 = " + p + "^2 + " + q + "^2 = " + (p * p + q * q)) + ", " + M("c = " + Math.sqrt(p * p + q * q)) + " cm.", "losange", [GR("Demi-diagonale la plus courte (cm) ?", p, M(p) + ".")], [TR(Math.sqrt(4 * p * p + 4 * q * q), "Prends les MOITIÉS des diagonales.")]); };
  add("pythfig", 1, [old("pythfig", 1, ["ecran", "rect", "portail"]), old("pythfig", 1, ["isocele"]), diagCarre(1), losange, old("pythfig", 2, ["pave"])]);
  add("pythfig", 2, [old("pythfig", 2, ["pave"]), hautEqui, diagCarre(2), diagCube, losange, old("pythfig", 1, ["isocele"])]);
  add("pythfig", 3, [old("pythfig", 3, ["conehaut", "conegen"]), old("pythfig", 3, ["pyrhaut"]), old("pythfig", 3, ["louvre"]), hautEqui, diagCube, diagCarre(2)]);
  T4.pythfig = [["Diagonales (rectangle, carré, écran, portail)", ["ecran", "rect", "portail", "diag-carre"]], ["Hauteurs et côtés (triangle isocèle, équilatéral, losange)", ["isocele", "haut-equi", "losange"]], ["Dans l'espace (pavé, cube, cône, pyramide)", ["pave", "diag-cube", "conehaut", "pyrhaut", "conegen", "louvre"]]];
  C4.pythfig = ["Diagonale d'un rectangle, hauteur d'un triangle isocèle, diagonale d'un carré, côté d'un losange, diagonale d'un pavé", "Pavé, hauteur d'un triangle équilatéral, diagonale d'un carré, cube, losange", "Cône, pyramide, pyramide du Louvre, triangle équilatéral, cube, carré"];

  /* ---------- cos4e (4e.EG.07 : cosinus seulement) ---------- */
  const anglePb = (lv) => () => { const [L, d] = pk([[13, 5], [10, 3], [8, 2.5], [6, 2], [5, 1.5], [12, 4]]), a = (Math.acos(d / L) * 180) / Math.PI;
    return VR("Une échelle de " + M(N(L) + U("m")) + " est posée contre un mur vertical, son pied à " + M(N(d) + U("m")) + " du mur. Quel angle fait-elle avec le sol ? (au degré près)", a, 1, "Dans le triangle rectangle (angle droit au pied du mur), le côté adjacent à l'angle cherché est la distance au mur : " + M("\\cos \\alpha = " + Fr(N(d), N(L))) + ", " + M("\\alpha \\approx " + Math.round(a) + "°") + "." + (L === 13 ? " Un constructeur recommande entre 65° et 75° : c'est respecté." : ""), "angle-pb", [GR("Valeur de cos α (arrondie au centième) ?", d / L, M(Fr(N(d), N(L))) + ".", 0.01)], [TR(90 - a, "C'est l'angle avec le mur."), TR((Math.asin(d / L) * 180) / Math.PI, "Le côté adjacent à l'angle au sol est la distance au mur.")]); };
  add("cos4e", 1, [old("cos4e", 1, ["rapport"]), old("cos4e", 1, ["adjacent"]), old("cos4e", 1, ["hypotenuse"]), old("cos4e", 2, ["angle"])]);
  add("cos4e", 2, [old("cos4e", 2, ["angle"]), old("cos4e", 2, ["echelle"]), old("cos4e", 2, ["tapis", "toboggan", "rampe"]), anglePb(2), old("cos4e", 1, ["rapport"])]);
  add("cos4e", 3, [old("cos4e", 3, ["isocele"]), old("cos4e", 3, ["erreur"]), old("cos4e", 3, ["deux-etapes"]), anglePb(3)]);
  T4.cos4e = [["Cosinus : côté adjacent ÷ hypoténuse", ["rapport", "erreur"]], ["Calculer une longueur", ["adjacent", "hypotenuse", "echelle", "tapis", "toboggan", "rampe", "deux-etapes"]], ["Calculer un angle", ["angle", "isocele", "angle-pb"]]];
  C4.cos4e = ["Cosinus exact, côté adjacent, hypoténuse, angle", "Angle, échelle, tapis roulant ou rampe, angle d'une échelle, cosinus", "Triangle isocèle, erreur de côté, deux étapes avec Pythagore, angle d'une échelle"];

  /* ---------- thales4e (4e.EG.07, PF.04 : triangles emboîtés et réciproque) ---------- */
  const recip = (lv) => () => { const AB = ri(6, 20), k = pk(lv === 1 ? [0.5, 0.25, 0.75] : [0.4, 0.6, 0.3, 0.8, 0.75]), AC = ri(6, 20), ok = R.rand() < 0.5, AM = r6(AB * k), AN = r6(AC * k + (ok ? 0 : pk([0.5, -0.5, 1]))); if (AN <= 0 || AN >= AC || AB === AC) return null;
    return choose("Dans le triangle " + M("ABC") + ", " + M("M \\in [AB]") + " et " + M("N \\in [AC]") + ", avec " + M("AM = " + N(AM)) + ", " + M("AB = " + N(AB)) + ", " + M("AN = " + N(AN)) + " et " + M("AC = " + N(AC)) + " (en cm). Les droites " + M("(MN)") + " et " + M("(BC)") + " sont-elles parallèles ?", [["Oui", ok, "Compare AM/AB et AN/AC."], ["Non", !ok, "Compare AM/AB et AN/AC."]], M("\\frac{AM}{AB} = " + Fr(N(AM), AB) + " = " + N(r6(AM / AB))) + " et " + M("\\frac{AN}{AC} = " + Fr(N(AN), AC) + (Math.abs(AN / AC - Math.round(AN / AC * 1000) / 1000) < 1e-9 ? " = " : " \\approx ") + N(+(AN / AC).toFixed(3))) + " : " + (ok ? "rapports égaux, donc (réciproque du théorème de Thalès) (MN) // (BC)." : "rapports différents, donc les droites ne sont pas parallèles (sinon les rapports seraient égaux)."), "reciproque"); };
  add("thales4e", 1, [old("thales4e", 1, ["rapport"]), old("thales4e", 1, ["MN"]), old("thales4e", 1, ["AN"]), recip(1), old("thales4e", 2, ["MB"])]);
  add("thales4e", 2, [old("thales4e", 1, ["rapport"]), old("thales4e", 2, ["MB"]), old("thales4e", 2, ["NC"]), old("thales4e", 2, ["chevalet", "charpente", "echelle-double"]), recip(2), old("thales4e", 1, ["MN"])]);
  add("thales4e", 3, [old("thales4e", 3, ["equation"]), old("thales4e", 3, ["erreur"]), old("thales4e", 3, ["perimetre"]), recip(2), old("thales4e", 2, ["NC"])]);
  T4.thales4e = [["Calculer une longueur (triangles emboîtés, situations)", ["MN", "AN", "MB", "NC", "chevalet", "charpente", "echelle-double"]], ["Rapport de réduction ; équation", ["rapport", "equation"]], ["Réciproque, erreurs, périmètre", ["reciproque", "erreur", "perimetre"]]];
  C4.thales4e = ["Rapport, MN, AN, droites parallèles ?, MB", "MB, NC, chevalet ou charpente, réciproque, MN", "Équation, erreur de rapport, périmètre du trapèze, réciproque, NC"];

  /* ---------- echelle (4e.EG.01 : effet d'un agrandissement sur les aires et les volumes) ---------- */
  const paveRed = (lv) => () => { const k = lv === 1 ? pk([[1, 2], [2, 1]]) : pk([[1, 3], [2, 3], [3, 2], [1, 2]]), L = k[1] * ri(2, 6) * (k[0] === 1 ? 1 : 1), l = k[1] * ri(1, 4), h = k[1] * ri(1, 3), r = k[0] / k[1], V0 = L * l * h, V1 = r6(V0 * r * r * r); if (V1 % 1 && lv === 1) return null;
    return V("Un pavé droit mesure " + M(L + U("cm")) + " × " + M(l + U("cm")) + " × " + M(h + U("cm")) + ". On " + (r < 1 ? "le réduit" : "l'agrandit") + " : toutes ses dimensions sont multipliées par " + M(FrS(k[0], k[1])) + ". Quel est le volume du nouveau pavé (en cm³) ?", V1, "Volume de départ " + M(L + " \\times " + l + " \\times " + h + " = " + V0) + " cm³ ; les volumes sont multipliés par " + M("\\left(" + FrS(k[0], k[1]) + "\\right)^3 = " + FrS(k[0] ** 3, k[1] ** 3)) + " : " + M(N(V1)) + " cm³.", "pave-reduit", [GR("Volume de départ (cm³) ?", V0, M(V0) + ".")], [TR(r6(V0 * r), "Les volumes sont multipliés par k³, pas par k."), TR(r6(V0 * r * r), "k² : c'est pour les aires.")]); };
  add("echelle", 1, [gen("echelle", 1, "echelle-carte", /distants de .* en réalité/), gen("echelle", 1, "echelle-trouver", /représentent/), gen("echelle", 1, "echelle-plan", /Sur un plan à l'échelle/), gen("echelle", 2, "aire-k2", /nouvelle aire/), paveRed(1)]);
  add("echelle", 2, [gen("echelle", 2, "aire-depart", /aire de départ|de départ/), old("echelle", 2, ["reduction-*"]), old("echelle", 2, ["rapport-inconnu"]), old("echelle", 2, ["erreur"]), paveRed(2)]);
  add("echelle", 3, [gen("echelle", 3, "volume-k", /arêtes/), gen("echelle", 3, "volume-maquette", /maquette/), paveRed(3), old("echelle", 2, ["rapport-inconnu"]), old("echelle", 2, ["erreur"])]);
  T4.echelle = [["Échelles : plan, carte", ["echelle-*", "erreur"]], ["Effet sur les aires (× k²)", ["aire-*", "reduction-*", "rapport-inconnu"]], ["Effet sur les volumes (× k³)", ["volume-*", "pave-reduit"]]];
  C4.echelle = ["Distance sur une carte, trouver l'échelle, plan, nouvelle aire, pavé réduit", "Aire de départ, réduction d'une aire, rapport inconnu, erreur d'échelle, pavé réduit", "Arête d'un cube agrandi, maquette, pavé réduit au tiers, rapport inconnu, erreur"];

  /* ---------- agrand (4e.EG.01, NC.16) ---------- */
  const aireAgr = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), k = lv === 1 ? pk([2, 3]) : pk([1.5, 2.5, 0.5, 4]);
    return V("Un rectangle de " + M(a + U("cm")) + " sur " + M(b + U("cm")) + " est " + (k > 1 ? "agrandi" : "réduit") + " à l'échelle " + M(N(k)) + ". Quelle est l'aire du nouveau rectangle (en cm²) ?", r6(a * b * k * k), "Aire de départ " + M(a * b) + " cm² ; les aires sont multipliées par " + M(N(k) + "^2 = " + N(r6(k * k))) + " : " + M(N(r6(a * b * k * k))) + " cm².", "aire-agr", [GR("Aire de départ (cm²) ?", a * b, M(a * b) + ".")], [TR(r6(a * b * k), "Les aires sont multipliées par k², pas par k.")]); };
  const volAgr = () => { const a = ri(2, 6), k = pk([2, 3, 1.5, 0.5]);
    return V("Un cube d'arête " + M(a + U("cm")) + " est " + (k > 1 ? "agrandi" : "réduit") + " à l'échelle " + M(N(k)) + ". Quel est le volume du nouveau cube (en cm³) ?", r6(a ** 3 * k ** 3), "Volume de départ " + M(a + "^3 = " + a ** 3) + " cm³ ; les volumes sont multipliés par " + M(N(k) + "^3 = " + N(r6(k ** 3))) + " : " + M(N(r6(a ** 3 * k ** 3))) + " cm³.", "volume-agr", [GR("Volume de départ (cm³) ?", a ** 3, M(a ** 3) + ".")], [TR(r6(a ** 3 * k), "Les volumes sont multipliés par k³.")]); };
  const aireRac = () => { const t = pk([0, 1]);
    if (t) { const k = pk([2, 3, 4, 5]); return V("On agrandit une figure : son aire est multipliée par " + M(k * k) + ". Par combien ses longueurs sont-elles multipliées ?", k, "Les aires sont multipliées par " + M("k^2") + " : " + M("k^2 = " + k * k) + ", donc " + M("k = \\sqrt{" + k * k + "} = " + k) + ".", "aire-racine", [], [TR(k * k / 2, "Cherche k tel que k² = " + k * k + ".")]); }
    const m = pk([2, 3, 5, 10]); return VR("On agrandit un carré pour que son aire soit multipliée par " + M(m) + ". Par combien faut-il multiplier son côté ? (au centième)", Math.sqrt(m), 0.01, M("k^2 = " + m) + ", donc " + M("k = \\sqrt{" + m + "} \\approx " + N(+Math.sqrt(m).toFixed(2))) + ".", "aire-racine", [], [TR(m / 2, "Cherche k tel que k² = " + m + ".")]); };
  add("agrand", 1, [gen("agrand", 1, "coef-rect", /agrandi en un rectangle/), gen("agrand", 1, "coef-photo", /réduite à/), gen("agrand", 1, "coef-copie", /photocopie/), gen("agrand", 2, "longueur-k", /agrandi d'un facteur/), aireAgr(1)]);
  add("agrand", 2, [gen("agrand", 2, "longueur-k", /agrandi d'un facteur/), gen("agrand", 2, "perimetre-k", /périmètre/), gen("agrand", 2, "proportion", /nouvelle longueur/), aireAgr(2), aireRac]);
  add("agrand", 3, [gen("agrand", 3, "longueur-frac", /multipliée par/), gen("agrand", 3, "proportion2", /est devenu|On transforme/), volAgr, aireRac, aireAgr(2)]);
  T4.agrand = [["Trouver le rapport (coefficient)", ["coef-*", "aire-racine"]], ["Calculer des longueurs (agrandissement, réduction)", ["longueur-*", "proportion*", "perimetre-k"]], ["Aires et volumes (× k², × k³)", ["aire-agr", "volume-agr"]]];
  C4.agrand = ["Rapport d'agrandissement, de réduction, photocopie, longueur agrandie, aire agrandie", "Longueur agrandie, périmètre réduit, nouvelle longueur, aire, rapport à partir d'une aire", "Rapport fractionnaire, longueur correspondante, volume d'un cube agrandi, rapport à partir d'une aire, aire"];

  /* ---------- solides (4e.EG.06 : pyramide, cône ; patrons) ---------- */
  const pyrCompte = (lv) => () => { const n = ri(3, lv === 1 ? 6 : 10), nom = { 3: "triangulaire", 4: "carrée", 5: "pentagonale", 6: "hexagonale", 8: "octogonale" }[n], t = pk(lv === 3 ? [3, 4] : [0, 1, 2]);
    if (t === 3) return V("Une pyramide possède " + M(2 * n) + " arêtes. Combien sa base a-t-elle de côtés ?", n, "Une pyramide dont la base a " + M("n") + " côtés a " + M("n") + " arêtes de base et " + M("n") + " arêtes latérales : " + M("2n = " + 2 * n) + ", " + M("n = " + n) + ".", "pyramide-compte", [], [TR(2 * n - 1, "Chaque côté de la base donne une arête de base et une arête latérale.")]);
    if (t === 4) return V("Le patron d'une pyramide est formé d'un polygone et de " + M(n) + " triangles. Combien la pyramide a-t-elle de sommets ?", n + 1, "La base a " + n + " côtés (un triangle par côté), donc " + n + " sommets, plus le sommet principal : " + M(n + 1) + ".", "pyramide-compte", [], [TR(n, "N'oublie pas le sommet principal.")]);
    if (!nom) return null; const w = ["faces", "arêtes", "sommets"][t], v = [n + 1, 2 * n, n + 1][t];
    return V("Combien de " + w + " possède une pyramide à base " + nom + " ?", v, "Base à " + n + " côtés : " + n + " faces latérales + 1 base = " + (n + 1) + " faces ; " + n + " + " + n + " = " + 2 * n + " arêtes ; " + n + " + 1 = " + (n + 1) + " sommets.", "pyramide-compte", [], [TR(n, "Compte aussi la base (ou le sommet principal).")]); };
  const conePatron = () => choose("Le patron d'un cône de révolution est formé d'un disque (la base) et :", sh([["d'un secteur circulaire (portion de disque)", true], ["d'un rectangle", false, "C'est le patron d'un cylindre."], ["d'un triangle isocèle", false, "La surface latérale d'un cône est courbe : elle s'étale en portion de disque."], ["d'un second disque", false, "Un cône n'a qu'une base."]]), "La surface latérale s'étale en un secteur circulaire dont le rayon est la génératrice.", "cone-patron");
  add("solides", 1, [gen("solides", 1, "pave-compte", /Combien (de faces|de sommets|d'arêtes) un pavé/), gen("solides", 1, "aretes-cube", /longueur totale de ses arêtes/), gen("solides", 2, "prisme-faces", /base un polygone/), pyrCompte(1)]);
  add("solides", 2, [gen("solides", 2, "prisme-faces", /base un polygone/), gen("solides", 3, "fil-de-fer", /fil de fer/), pyrCompte(2), conePatron, gen("solides", 1, "pave-compte", /Combien (de faces|de sommets|d'arêtes) un pavé/)]);
  add("solides", 3, [gen("solides", 3, "prisme-aretes", /Combien a-t-il d'arêtes/), gen("solides", 3, "prisme-sommets", /Combien de sommets/), gen("solides", 3, "fil-de-fer", /fil de fer/), pyrCompte(3), conePatron]);
  T4.solides = [["Pavé droit et cube (faces, arêtes, sommets)", ["pave-compte", "aretes-cube", "fil-de-fer"]], ["Prismes droits", ["prisme-*"]], ["Pyramides et cônes (éléments, patrons)", ["pyramide-compte", "cone-patron"]]];
  C4.solides = ["Faces, sommets, arêtes d'un pavé, longueur des arêtes d'un cube, prisme, pyramide", "Faces d'un prisme, fil de fer, pyramide, patron d'un cône, pavé", "Arêtes et sommets d'un prisme, fil de fer, pyramide (arêtes, patron), patron d'un cône"];

  /* ---------- volcone (4e.GM.01 : pyramide, cône ; boule et sections : 3e) ---------- */
  add("volcone", 1, [old("volcone", 1, ["pyr"]), old("volcone", 1, ["cone"]), old("volcone", 1, ["revolution"]), old("volcone", 1, ["revol-diametre"])]);
  add("volcone", 2, [old("volcone", 2, ["pyrcube", "pyrrect"]), old("volcone", 2, ["cornet"]), old("volcone", 2, ["erreur"]), old("volcone", 2, ["generatrice"])]);
  add("volcone", 3, [old("volcone", 3, ["conegen"]), old("volcone", 3, ["rayon-depuis-g"]), old("volcone", 3, ["pyr", "conr", "cube"]), old("volcone", 2, ["pyrrect"]), old("volcone", 2, ["erreur"])]);
  T4.volcone = [["Volume d'une pyramide (base × hauteur ÷ 3)", ["pyr", "pyrcube", "pyrrect"]], ["Volume d'un cône (π × r² × h ÷ 3)", ["cone", "cornet", "erreur", "conegen", "rayon-depuis-g"]], ["Solides de révolution, génératrice, agrandissement", ["revolution", "revol-diametre", "generatrice", "conr", "cube"]]];
  C4.volcone = ["Volume d'une pyramide, d'un cône, solide de révolution, diamètre", "Pyramide dans un cube, base rectangulaire, cornet, erreur (÷ 3), génératrice", "Cône à partir de la génératrice, diamètre, effet d'un agrandissement, pyramide, erreur"];

  /* ---------- ucomp (4e.GM.02 : grandeurs composées) ---------- */
  const VIT = ["tgv", "ski", "oiseau", "guepard", "course", "marche", "sprint", "nage", "vent", "velo", "escalator", "cheval", "drone", "trott", "tram"], LENT = ["paresseux", "fourmi", "coccinelle", "tortue"], DEB = ["pompier", "fontaine", "pompe", "robinet"], MV = ["mer", "fer", "argent", "cuivre", "granit", "verre", "alu", "beton", "or", "glace", "chene", "plomb"];
  add("ucomp", 1, [old("ucomp", 1, VIT), old("ucomp", 2, DEB), old("ucomp", 2, MV), old("ucomp", 1, VIT)]);
  add("ucomp", 2, [old("ucomp", 2, LENT), old("ucomp", 2, DEB), old("ucomp", 2, MV), old("ucomp", 2, ["erreur"])]);
  add("ucomp", 3, [old("ucomp", 3, ["cascade", "lavage", "jardin", "cave"]), old("ucomp", 3, ["son-air", "son-eau", "colibri", "pingpong"]), old("ucomp", 3, ["parc", "montagne", "oiseaux", "route"]), old("ucomp", 2, ["erreur"])]);
  T4.ucomp = [["Vitesses : km/h, m/s, m/min", VIT.concat(LENT, ["son-air", "son-eau", "colibri", "pingpong"])], ["Débits : L/min, m³/h", DEB.concat(["cascade", "lavage", "jardin", "cave"])], ["Masses volumiques ; comparer, erreurs", MV.concat(["erreur", "parc", "montagne", "oiseaux", "route"])]];
  C4.ucomp = ["km/h en m/s et inversement, débit en m³/h, masse volumique", "Vitesses lentes en km/h, débits, masses volumiques, erreur ×/÷ 3,6", "Débit en L/min, vitesse en m/s, comparer deux vitesses, erreur"];

  /* =================== Organisation et gestion de données, fonctions =================== */
  /* ---------- quartiles → médiane (4e.DP.02 ; étendue : 3e ; quartiles : 2nde) ---------- */
  const medTab = (lv) => SO(() => { const v = lv === 1 ? [1, 2, 3, 4] : pk([[8, 10, 12, 14, 16], [0, 1, 2, 3, 4, 5], [11, 13, 14, 15]]), e = v.map(() => ri(1, lv === 1 ? 5 : 8)), Nn = e.reduce((a, b) => a + b, 0); if (Nn > 30 || (lv === 1 && Nn % 2 === 0)) return null;
    const s = v.flatMap((x, k) => Array(e[k]).fill(x)), m = Nn % 2 ? s[(Nn - 1) / 2] : (s[Nn / 2 - 1] + s[Nn / 2]) / 2, cum = e.map((x, k) => e.slice(0, k + 1).reduce((a, b) => a + b, 0)), lab = lv === 1 ? ["nombre de frères et sœurs", "élèves"] : v[0] === 8 ? ["note", "élèves"] : v[0] === 0 ? ["nombre de livres lus", "élèves"] : ["âge (ans)", "adhérents"];
    return V("Tableau des effectifs : " + M("\\begin{array}{c|" + "c".repeat(v.length) + "} \\text{" + lab[0] + "} & " + v.join(" & ") + " \\\\ \\hline \\text{effectif} & " + e.join(" & ") + " \\end{array}") + ". Quelle est la valeur médiane ?", m, "Effectif total " + M(Nn) + " ; " + (Nn % 2 ? "la médiane est la " + (Nn + 1) / 2 + "e valeur" : "la médiane est la moyenne des " + Nn / 2 + "e et " + (Nn / 2 + 1) + "e valeurs") + " (effectifs cumulés : " + cum.join(" ; ") + ") : " + M(N(m)) + ".", "mediane-tableau", [GR("Effectif total ?", Nn, M(Nn) + ".")], [TR(v[Math.floor(v.length / 2)], "La valeur du milieu du tableau n'est pas forcément la médiane : compte les " + lab[1] + "."), TR(r6(s.reduce((a, b) => a + b, 0) / Nn), "C'est la moyenne.")]); });
  const medMoy = (lv) => () => { const n = lv === 1 ? 5 : 7, s = Array.from({ length: n }, () => ri(2, 20)).sort((a, b) => a - b), m = s[(n - 1) / 2], big = lv === 1 ? 0 : ri(25, 60); if (big) s[n - 1] = big; const moy = r6(s.reduce((a, b) => a + b, 0) / n); if (String(moy).split(".")[1] && String(moy).split(".")[1].length > 1) return null;
    return V("Série : " + M(sh(s).join(" \\,;\\, ")) + ". Calcule la différence « moyenne − médiane »." + (big ? " (Que remarques-tu ?)" : ""), r6(moy - m), "Série rangée : " + s.join(" ; ") + " ; médiane " + M(m) + " ; moyenne " + M(N(moy)) + " ; différence " + M(N(r6(moy - m))) + "." + (big ? " La valeur " + big + ", très grande, tire la moyenne vers le haut, pas la médiane." : ""), "med-moy", [GR("Médiane ?", m, M(m) + "."), GR("Moyenne ?", moy, M(N(moy)) + ".")], [TR(r6(m - moy), "On demande moyenne − médiane.")]); };
  add("quartiles", 1, [old("quartiles", 1, ["mediane-triee"]), old("quartiles", 1, ["mediane-5"]), medTab(1), medMoy(1)]);
  add("quartiles", 2, [old("quartiles", 2, ["mediane-sens"]), old("quartiles", 2, ["mediane-paire"]), old("quartiles", 2, ["mediane-trajet"]), medTab(2), medMoy(2)]);
  add("quartiles", 3, [old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 3, ["mediane-temp"]), medMoy(3), medTab(2)]);
  T4.quartiles = [["Médiane d'une série (effectif pair ou impair)", ["mediane-triee", "mediane-5", "mediane-paire", "mediane-trajet", "mediane-temp"]], ["Médiane d'un tableau d'effectifs", ["mediane-effectifs", "mediane-tableau"]], ["Interpréter ; comparer médiane et moyenne", ["mediane-sens", "mediane-ajout", "med-moy"]]];
  C4.quartiles = ["Médiane d'une série rangée, de 5 valeurs, d'un tableau, moyenne et médiane", "Sens de la médiane, effectif pair, temps de trajet, tableau, valeur extrême", "Tableau de notes, valeur ajoutée, températures, moyenne et médiane, tableau"];

  /* ---------- lectgraph → lire un graphique (4e.PF.06, 07 ; notation et vocabulaire fonctionnels : 3e) ---------- */
  const GRA = [["Une randonneuse part de son gîte. Le graphique donne sa distance au gîte (en km) en fonction du temps (en h).", "h", "km", "sa distance au gîte", "la distance"], ["Le graphique donne la hauteur d'eau (en dm) dans une cuve en fonction du temps (en min).", "min", "dm", "la hauteur d'eau", "la hauteur d'eau"], ["Le graphique donne la vitesse (en m/s) d'un cycliste en fonction du temps (en s).", "s", "m/s", "sa vitesse", "la vitesse"], ["Le graphique donne la température (en °C) d'une boisson sortie du réfrigérateur en fonction du temps (en min).", "min", "°C", "sa température", "la température"]];
  const courbe = () => { const ys = [ri(0, 2)]; for (let x = 1; x <= 8; x++) ys.push(Math.max(0, Math.min(8, ys[x - 1] + pk([-2, -1, 0, 1, 1, 2, 2, 3])))); if (Math.max(...ys) < 4 || new Set(ys).size < 4) return null; const f = (x) => { const i = Math.min(7, Math.floor(x)); return ys[i] + (ys[i + 1] - ys[i]) * (x - i); }; return { ys, f }; };
  const fig = (C) => FIG.plot([{ f: C.f, from: 0, to: 8 }], C.ys.map((y, x) => [x, y, ""]), { numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" });
  const lg = (t, lv) => () => { const C = courbe(); if (!C) return null; const g = pk(GRA), ys = C.ys;
    if (t === "y") { const x = ri(1, 8); return Object.assign(V(g[0] + " Quelle est " + g[4] + " au bout de " + x + " " + g[1] + " ?", ys[x], "On part de " + x + " sur l'axe des abscisses (temps), on monte jusqu'à la courbe, puis on lit sur l'axe des ordonnées : " + M(ys[x]) + " " + g[2] + ".", "lg-y", [], [TR(x, "On lit la réponse sur l'axe des ordonnées.")]), { fig: fig(C) }); }
    if (t === "x") { const once = (y) => { let n = 0; for (let i = 0; i < 8; i++) { if (ys[i] === y && ys[i + 1] === y) return false; if ((ys[i] - y) * (ys[i + 1] - y) < 0) n++; } return n + ys.filter((v) => v === y).length === 1; }; const cand = []; for (let x = 1; x <= 8; x++) if (ys[x] > 0 && once(ys[x])) cand.push(x); if (!cand.length) return null; const x = pk(cand);
      return Object.assign(V(g[0] + " Au bout de combien de " + g[1] + " " + g[3] + " est-elle de " + ys[x] + " " + g[2] + " ? (une seule réponse)", x, "On part de " + ys[x] + " sur l'axe des ordonnées, on va jusqu'à la courbe, puis on lit l'abscisse : " + M(x) + " " + g[1] + ".", "lg-x", [], [TR(ys[x], "On lit la réponse sur l'axe des abscisses (temps).")]), { fig: fig(C) }); }
    if (t === "max") { const mx = Math.max(...ys), ix = ys.indexOf(mx); if (lv === 1) return Object.assign(V(g[0] + " Quelle est la valeur la plus grande atteinte par " + g[4] + " (en " + g[2] + ") ?", mx, "Le point le plus haut de la courbe a pour ordonnée " + M(mx) + ".", "lg-max", [], [TR(ix, "C'est l'instant ; on demande la valeur.")]), { fig: fig(C) });
      if (ys.filter((y) => y === mx).length > 1) return null; return Object.assign(V(g[0] + " À quel instant (en " + g[1] + ") " + g[4] + " est-elle la plus grande ?", ix, "Le point le plus haut de la courbe a pour abscisse " + M(ix) + ".", "lg-max-t", [], [TR(mx, "C'est la valeur ; on demande l'instant.")]), { fig: fig(C) }); }
    if (t === "dep") return Object.assign(V(g[0] + " Quelle est " + g[4] + " au départ (instant 0) ?", ys[0], "Au temps 0, la courbe part de l'ordonnée " + M(ys[0]) + ".", "lg-depart", [], []), { fig: fig(C) });
    if (t === "duree") { const s = ri(2, 6), d = []; for (let x = 0; x < 8; x++) if (ys[x] >= s && ys[x + 1] >= s) d.push(x); let n = 0; for (let x = 0; x < 8; x++) { if (ys[x] >= s && ys[x + 1] >= s) n++; else if ((ys[x] - s) * (ys[x + 1] - s) < 0) return null; } if (!n || n === 8) return null;
      return Object.assign(V(g[0] + " Pendant combien de " + g[1] + " " + g[4] + " est-elle supérieure ou égale à " + s + " " + g[2] + " ?", n, "On trace la droite horizontale d'ordonnée " + s + " : la courbe est au-dessus sur " + n + " intervalle" + (n > 1 ? "s" : "") + " d'une unité, soit " + M(n) + " " + g[1] + ".", "lg-duree", [], []), { fig: fig(C) }); }
    /* proportionnalité lue sur un graphique (4e.PF.01) */
    const a = pk([0.5, 1, 1.5, 2]), b = pk([0, 0, ri(1, 2)]), curved = !b && R.rand() < 0.35, pts = [1, 2, 3, 4, 5, 6].filter(() => R.rand() < 0.8).map((x) => [x, r6(curved ? (x * x) / 4 : a * x + b), ""]).filter((p) => p[1] <= 8);
    const ok = !b && !curved; if (pts.length < 3) return null;
    return Object.assign(choose("On a placé les points d'un relevé de deux grandeurs. Ces deux grandeurs sont-elles proportionnelles ?", [["Oui : points alignés avec l'origine", ok, "Regarde si la droite passe par l'origine et si les points sont alignés."], ["Non", !ok, "Des points alignés sur une droite qui passe par l'origine traduisent la proportionnalité."]], ok ? "Les points sont alignés sur une droite qui passe par l'origine : situation de proportionnalité." : curved ? "Les points ne sont pas alignés : pas de proportionnalité." : "Les points sont alignés, mais la droite ne passe pas par l'origine : pas de proportionnalité.", "lg-prop"), { fig: FIG.plot([], pts, { numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" }) }); };
  add("lectgraph", 1, [lg("y", 1), lg("x", 1), lg("dep", 1), lg("max", 1)]);
  add("lectgraph", 2, [lg("x", 2), lg("max", 2), lg("y", 2), lg("prop", 2), lg("duree", 2)]);
  add("lectgraph", 3, [lg("duree", 3), lg("prop", 3), lg("max", 3), lg("x", 3), lg("y", 3)]);
  T4.lectgraph = [["Lire une valeur sur l'axe des ordonnées", ["lg-y", "lg-depart"]], ["Lire une valeur sur l'axe des abscisses", ["lg-x", "lg-max-t"]], ["Interpréter (maximum, durée, proportionnalité)", ["lg-max", "lg-duree", "lg-prop"]]];
  C4.lectgraph = ["Lire une valeur, retrouver un instant, valeur au départ, valeur la plus grande", "Instant, instant du maximum, valeur, proportionnalité, durée au-dessus d'un seuil", "Durée au-dessus d'un seuil, proportionnalité, instant du maximum, instant"];

  /* =================== Notions reprises de la 5e (et de la 6e) =================== */
  /* relrep, fracrep (4e.NC.08 : comparer, ranger, encadrer des rationnels positifs ou négatifs) */
  const cmpRat = (lv) => () => { const mk = () => { const d = ri(2, lv === 1 ? 8 : 12), n = pk([1, -1]) * ri(1, 3 * d); return [n, d]; }; let [a, b] = mk(), [c, d] = mk(); if (lv === 1 && R.rand() < 0.5) { c = Math.round(a / b) * 1; d = 1; } if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a < 0) !== (c < 0) && lv > 1 && R.rand() < 0.6) return null;
    const x = a / b, y = c / d; if (Math.abs(x - y) < 1e-9 || b === d) return null;
    return choose("Compare " + M(FrS(a, b)) + " et " + M(FrS(c, d)) + ".", [[M(FrS(a, b) + " \\lt " + FrS(c, d)), x < y, "Mets au même dénominateur (attention aux négatifs)."], [M(FrS(a, b) + " \\gt " + FrS(c, d)), x > y, "Mets au même dénominateur (attention aux négatifs)."], [M(FrS(a, b) + " = " + FrS(c, d)), false, "Les deux nombres sont différents."]], "Au dénominateur " + (b * d) / gcd(b, d) + " : " + M(FrS(a, b) + " = " + (a < 0 ? "-" : "") + Fr(Math.abs((a * d) / gcd(b, d)), (b * d) / gcd(b, d))) + " et " + M(FrS(c, d) + " = " + (c < 0 ? "-" : "") + Fr(Math.abs((c * b) / gcd(b, d)), (b * d) / gcd(b, d))) + (x < 0 && y < 0 ? " ; entre deux négatifs, le plus petit est le plus éloigné de 0." : "") + " Donc " + M(FrS(a, b) + (x < y ? " \\lt " : " \\gt ") + FrS(c, d)) + ".", "cmp-rat"); };
  const rangerRat = SO(() => { const xs = sh([[-3, 4], [-7, 10], [-5, 6], [2, 3], [-1, 2], [3, 5], [-4, 5]]).slice(0, 4), vs = xs.map(([n, d]) => n / d), so = vs.slice().sort((a, b) => a - b), k = ri(1, 2);
    return VF("On range dans l'ordre croissant : " + xs.map(([n, d], i) => M(i % 2 && [2, 4, 5, 10].includes(d) ? N(r6(n / d)) : FrS(n, d))).join(" ; ") + ". Quel nombre est en " + (k + 1) + "e position ? (tape-le)", so[k], "Valeurs approchées : " + xs.map(([n, d]) => N(+(n / d).toFixed(2))).join(" ; ") + " ; ordre croissant : " + M(so.map((v) => N(+v.toFixed(2))).join(" \\lt ")) + ".", "ranger-rat", [], [TR(so[3 - k], "Ordre croissant : du plus petit au plus grand (les négatifs d'abord).")]); });
  reprise("relrep", { 2: [cmpRat(1)], 3: [cmpRat(2), rangerRat] }, [["Comparer, ranger des nombres rationnels", ["cmp-rat", "ranger-rat"]]]);
  reprise("fracrep", { 2: [cmpRat(1)], 3: [cmpRat(2), rangerRat] }, [["Comparer, ranger des nombres rationnels (négatifs compris)", ["cmp-rat", "ranger-rat"]]]);
  /* fracsimp (4e.NC.20 : simplifier à l'aide des nombres premiers) */
  reprise("fracsimp", { 2: [simpPrem(1)], 3: [simpPrem(3), fracEg(3)] }, [["Simplifier, reconnaître des fractions égales (nombres premiers)", ["simplifier-premiers", "fractions-egales"]]]);
  /* fracadd (4e.NC.12 : rationnels relatifs) */
  reprise("fracadd", { 2: [old("fracadd", 2, ["negatif", "trois"])], 3: [old("fracadd", 3, ["rel3"]), old("fracadd", 3, ["parmoins"]), old("fracadd", 3, ["manquant"])] }, [["Sommes de rationnels relatifs", ["negatif", "trois", "rel3", "parmoins", "manquant"]]]);
  reprise("reladd"); reprise("fracconv"); reprise("dec10"); reprise("aire1"); reprise("fractout"); reprise("vol"); reprise("pow9"); reprise("tradexpr"); reprise("quadri");
  reprise("progcalc"); reprise("structexpr", { 1: [old("structexpr", 1, ["compter"])], 2: [old("structexpr", 1, ["compter"])] }); reprise("automat"); reprise("empil"); reprise("tabform5"); reprise("hauteurs5"); reprise("statfreq"); reprise("diagr");
  /* ordgr (4e.NC.10, 17 : ordres de grandeur en lien avec les sciences ; reprise de la 6e) */
  const ordSci = () => { const o = pk([["la taille d'une bactérie", "10^{-6}\\ \\text{m}", ["10^{-2}\\ \\text{m}", "10^{-10}\\ \\text{m}", "10^{2}\\ \\text{m}"]], ["la taille d'un atome", "10^{-10}\\ \\text{m}", ["10^{-6}\\ \\text{m}", "10^{-3}\\ \\text{m}", "10^{-20}\\ \\text{m}"]], ["la distance Terre–Lune", "4 \\times 10^{5}\\ \\text{km}", ["4 \\times 10^{3}\\ \\text{km}", "4 \\times 10^{8}\\ \\text{km}", "4 \\times 10^{2}\\ \\text{km}"]], ["la longueur d'une piscine olympique", "5 \\times 10^{1}\\ \\text{m}", ["5 \\times 10^{3}\\ \\text{m}", "5\\ \\text{m}", "5 \\times 10^{-1}\\ \\text{m}"]], ["le diamètre d'une alvéole pulmonaire", "2 \\times 10^{-4}\\ \\text{m}", ["2 \\times 10^{-1}\\ \\text{m}", "2 \\times 10^{2}\\ \\text{m}", "2 \\times 10^{-9}\\ \\text{m}"]], ["la distance Terre–Soleil", "1{,}5 \\times 10^{8}\\ \\text{km}", ["1{,}5 \\times 10^{4}\\ \\text{km}", "1{,}5 \\times 10^{12}\\ \\text{km}", "1{,}5 \\times 10^{5}\\ \\text{km}"]]]);
    return choose("Quel est l'ordre de grandeur de " + o[0] + " ?", sh([[M(o[1]), true]].concat(o[2].map((x) => [M(x), false, "Pense à des objets connus pour situer cet ordre de grandeur."]))), "Ordre de grandeur : " + M(o[1]) + ".", "ordgr-sciences"); };
  reprise("ordgr", { 3: [ordSci], 2: [ordSci] }, [["Ordres de grandeur en sciences (atome, bactérie, Terre–Lune…)", ["ordgr-sciences"]]]);
  /* pct, prop (4e.PF.02, 03 : quatrième proportionnelle, formules de proportionnalité) */
  reprise("pct", { 2: [gen("pct", 2, "hausse-baisse", /augmente de|baisse de/)], 3: [gen("pct", 2, "hausse-baisse", /augmente de|baisse de/)] }, [["Appliquer une hausse ou une baisse en %", ["hausse-baisse"]]]);
  const briques = (lv) => () => { const n1 = ri(3, 12), m = ri(12, 35) / 10, n2 = ri(2, 15), tot = r6(n1 * m); if (n1 === n2 || String(tot).split(".")[1] && String(tot).split(".")[1].length > 1) return null; const o = pk([["briques identiques pèsent", "kg", "la masse de"], ["cahiers identiques coûtent", "€", "le prix de"], ["bouteilles identiques contiennent", "L", "le contenu de"]]);
    return V(n1 + " " + o[0] + " " + M(N(tot) + U(o[1])) + ". Calcule " + o[2] + " " + n2 + " " + o[0].split(" ")[0] + " (en " + o[1] + ").", r6(m * n2), "Par exemple : " + M(N(tot) + " \\div " + n1 + " = " + N(m)) + " pour un, puis " + M(N(m) + " \\times " + n2 + " = " + N(r6(m * n2))) + " (ou directement " + M(n2 + " \\times " + N(tot) + " \\div " + n1) + ").", "briques", [GR("Valeur pour un seul (en " + o[1] + ") ?", m, M(N(m)) + ".")], [TR(r6(tot + n2 - n1), "Ce n'est pas une situation additive."), TR(r6(tot * n1 / n2), "Inverse : plus d'objets, plus de " + o[1] + ".")]); };
  const formProp = () => { const t = pk([0, 1, 2, 3]);
    if (t === 0) { const Rr = pk([10, 20, 47, 100, 220]), I = pk([0.05, 0.1, 0.2, 0.25, 0.5]); return V("Loi d'Ohm : " + M("U = R \\times I") + ". Une résistance de " + M(Rr + "\\ \\Omega") + " est traversée par un courant de " + M(N(I) + U("A")) + ". Quelle est la tension " + M("U") + " (en V) ?", r6(Rr * I), M("U = " + Rr + " \\times " + N(I) + " = " + N(r6(Rr * I))) + " V : la tension est proportionnelle à l'intensité.", "formule-prop", [], [TR(r6(Rr / I), "U = R × I.")]); }
    if (t === 1) { const d = ri(4, 30); return VR("La longueur d'un cercle est proportionnelle à son diamètre : " + M("L = \\pi \\times d") + ". Calcule la longueur d'un cercle de diamètre " + M(d + U("cm")) + ", arrondie au dixième.", Math.PI * d, 0.1, M("L = \\pi \\times " + d + " \\approx " + N(+(Math.PI * d).toFixed(1))) + " cm.", "formule-prop", [], [TR(2 * Math.PI * d, "Ici on utilise le diamètre : L = π × d.")]); }
    if (t === 2) { const v = pk([4, 5, 12, 15, 18, 80, 90]), h = pk([0.5, 1.5, 2.5, 0.25, 3]); return V("À vitesse constante, la distance parcourue est proportionnelle à la durée : " + M("d = " + v + " \\times t") + " (" + M("d") + " en km, " + M("t") + " en h). Quelle distance est parcourue en " + M(N(h) + U("h")) + " ?", r6(v * h), M("d = " + v + " \\times " + N(h) + " = " + N(r6(v * h))) + " km.", "formule-prop", [], [TR(r6(v / h), "d = v × t.")]); }
    const P = pk([24, 36, 40, 60, 72]), a = pk([30, 45, 60, 90, 120, 180]); return V("Sur un cercle de périmètre " + M(P + U("cm")) + ", la longueur d'un arc est proportionnelle à l'angle au centre. Quelle est la longueur de l'arc intercepté par un angle au centre de " + M(a + "°") + " (en cm) ?", r6((P * a) / 360), "360° correspondent à " + P + " cm : " + M(P + " \\times " + Fr(a, 360) + " = " + N(r6((P * a) / 360))) + " cm.", "formule-prop", [], [TR(r6((360 * a) / P), "L'arc est la fraction " + a + "/360 du périmètre.")]); };
  reprise("prop", { 1: [briques(1)], 2: [briques(2), formProp], 3: [formProp, briques(2)] }, [["Quatrième proportionnelle (procédure au choix)", ["briques"]], ["Formules de proportionnalité (loi d'Ohm, cercle, vitesse, arc)", ["formule-prop"]]]);
  /* litelab (4e.PF.05 : formule de la dépendance de deux grandeurs) */
  const aireRest = () => { const L = ri(12, 30), l = ri(8, L - 2), k = pk([4, 2]);
    return QE("On enlève " + (k === 4 ? "quatre carrés de côté " + M("x") + " (en cm) aux quatre coins" : "deux carrés de côté " + M("x") + " (en cm) à deux coins") + " d'un rectangle de " + M(L + U("cm")) + " sur " + M(l + U("cm")) + ". Exprime l'aire de la figure restante en fonction de " + M("x") + ".", L * l + "-" + k + "x^2", "Aire du rectangle " + M(L + " \\times " + l + " = " + L * l) + " ; on retire " + k + " carrés d'aire " + M("x^2") + " : " + M(L * l + " - " + k + "x^2") + ".", "aire-restante", "reduced"); };
  reprise("litelab", { 2: [aireRest], 3: [aireRest] }, [["Formule de la dépendance de deux grandeurs (aire restante)", ["aire-restante"]]]);
  /* probeq (4e.NC.25 : mettre un problème en équation) */
  const perEg = () => { const a = ri(2, 9), t = pk([0, 1, 2]);
    if (t === 0) return V("Un triangle équilatéral a pour côté " + M("x + " + a) + " (en cm) et un carré a pour côté " + M("x") + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 3 * a, "Mise en équation : " + M("3(x + " + a + ") = 4x") + ", " + M("3x + " + 3 * a + " = 4x") + ", " + M("x = " + 3 * a) + " cm.", "perimetres-egaux", [GR("Périmètre du triangle pour x = 1 ?", 3 * (1 + a), M(3 * (1 + a)) + ".")], [TR(a, "Écris l'égalité des périmètres : 3(x + " + a + ") = 4x.")]);
    if (t === 1) return V("Un carré a pour côté " + M("x + " + a) + " (en cm) et un hexagone régulier a pour côté " + M("x") + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 2 * a, "Mise en équation : " + M("4(x + " + a + ") = 6x") + ", " + M("4x + " + 4 * a + " = 6x") + ", " + M("2x = " + 4 * a) + ", " + M("x = " + 2 * a) + " cm.", "perimetres-egaux", [], [TR(a, "Écris l'égalité des périmètres : 4(x + " + a + ") = 6x.")]);
    const b = a + ri(1, 6); return V("Un rectangle a pour longueur " + M("x + " + b) + " et pour largeur " + M("x") + " (en cm). Un triangle équilatéral a pour côté " + M("x + " + a) + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 3 * a - 2 * b > 0 ? 3 * a - 2 * b : null, "Mise en équation : " + M("2(x + " + b + ") + 2x = 3(x + " + a + ")") + ", " + M("4x + " + 2 * b + " = 3x + " + 3 * a) + ", " + M("x = " + (3 * a - 2 * b)) + " cm.", "perimetres-egaux", [], []); };
  const perEg2 = () => { const q = perEg(); return q && q.spec && isFinite(q.spec.value) && q.spec.value > 0 ? q : null; };
  reprise("probeq", { 2: [perEg2], 3: [perEg2] }, [["Mettre un problème de géométrie en équation", ["perimetres-egaux"]]]);
  /* valnum, reduire, eqverif, distrib, factor, eq1 : relatifs et calcul littéral de 4e */
  reprise("valnum", { 1: [old("valnum", 1, ["lin"])], 2: [old("valnum", 1, ["poly"]), old("valnum", 2, ["deux"])], 3: [old("valnum", 3, ["cube"]), old("valnum", 3, ["carre"]), old("valnum", 3, ["frac"])] }, [["Valeur d'une expression pour un nombre négatif ou une fraction", ["lin", "poly", "deux", "cube", "carre", "frac"]]]);
  reprise("reduire", { 1: [old("reduire", 1, ["ab", "trois"])], 2: [old("reduire", 2, ["x2", "xy", "desordre"])], 3: [old("reduire", 3, ["erreur"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["fractions"])] }, [["Réduire avec x², xy, plusieurs lettres ; erreurs", ["ab", "trois", "x2", "xy", "desordre", "a2b", "fractions", "erreur"]]]);
  const test4 = (lv) => () => { const x = pk([-1, 1]) * ri(1, 6), a = ri(2, 7), c = ri(-5, 6), b = ri(-9, 9), ok = R.rand() < 0.5; if (a === c || !c) return null; let d = a * x + b - c * x; if (!ok) d += pk([1, -1, 2]);
    const L = a + "x" + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : ""), Rr = (c === 1 ? "" : c === -1 ? "-" : c) + "x" + (d ? (d > 0 ? " + " : " - ") + Math.abs(d) : ""), gv = a * x + b, dv = c * x + d;
    return choose("Le nombre " + M(x) + " est-il solution de l'équation " + M(L + " = " + Rr) + " ?", [["Oui", gv === dv, "Remplace x par " + x + " dans chaque membre."], ["Non", gv !== dv, "Remplace x par " + x + " dans chaque membre."]], "Pour " + M("x = " + x) + " : membre de gauche " + M(a + " \\times " + NP(x) + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : "") + " = " + gv) + " ; membre de droite " + M(c + " \\times " + NP(x) + (d ? (d > 0 ? " + " : " - ") + Math.abs(d) : "") + " = " + dv) + " : " + (gv === dv ? "égaux, " + x + " est solution." : "différents, " + x + " n'est pas solution."), "test-4e"); };
  reprise("eqverif", { 2: [test4(2), gen("eqverif", 2, "parmi-rel", /solution de l'équation/)], 3: [test4(3), gen("eqverif", 2, "parmi-rel", /solution de l'équation/)] }, [["Tester si un nombre (relatif) est solution", ["test-4e", "parmi-rel"]]]);
  const devRed4 = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2, 3]), a = ri(2, 6), b = ri(2, 9), c = ri(2, 9), d = ri(2, 20);
    if (t === 0) return QE("Développe : " + M(a + "x(" + b + " + " + c + "x)") + ".", a * c + "x^2+" + a * b + "x", M(a + "x \\times " + b + " + " + a + "x \\times " + c + "x = " + a * b + "x + " + a * c + "x^2") + ".", "dev-red4", "expanded");
    if (t === 1) return QE("Développe et réduis : " + M(d + "x + " + a + "x(" + b + " - x)") + ".", "-" + a + "x^2+" + (d + a * b) + "x", M(d + "x + " + a * b + "x - " + a + "x^2 = -" + a + "x^2 + " + (d + a * b) + "x") + ".", "dev-red4", "reduced");
    if (t === 2) { const k = pk([4, 6, 8]), m = pk([1.5, 0.5, 2.5]); return QE("Développe et réduis : " + M(k + "(" + b + " - " + N(m) + "x) - " + c + "x") + ".", r6(k * b) + "-" + r6(k * m + c) + "x", M(k * b + " - " + N(r6(k * m)) + "x - " + c + "x = " + k * b + " - " + N(r6(k * m + c)) + "x") + ".", "dev-red4", "reduced"); }
    return QE("Développe et réduis : " + M("-" + a + "(" + b + "x - " + c + ") + " + d + "(x + 1)") + ".", (d - a * b) + "x+" + (a * c + d), M("-" + a * b + "x + " + a * c + " + " + d + "x + " + d + " = " + (d - a * b) + "x + " + (a * c + d)) + " (le « − » devant " + a + " change le signe des deux termes).", "dev-red4", "reduced"); };
  reprise("distrib", { 1: [old("distrib", 1, ["negatif"]), old("distrib", 1, ["v27-dist-moins"])], only2: true, 2: [old("distrib", 1, ["negatif"]), old("distrib", 1, ["lettre"]), old("distrib", 2, ["erreur"]), devRed4(2), five("distrib", 3)], only3: true, 3: [devRed4(3), old("distrib", 1, ["lettre"]), old("distrib", 2, ["erreur"]), five("distrib", 3, ["dist-num*", "factor-num"]), devRed4(2)] }, [["Développer avec un facteur négatif ou littéral ; −(a + b)", ["negatif", "lettre", "v27-dist-moins", "erreur", "dev-red4"]]]);
  T4.distrib = [["Développer k(a + b) (k positif, négatif ou littéral) ; −(a + b)", ["simple5", "dist-dec", "v27-dist-aire", "aire-dist", "negatif", "lettre", "v27-dist-moins"]], ["Calcul mental par distributivité", ["dist-num*", "factor-num"]], ["Développer et réduire ; erreurs de signe", ["dev-reduire", "deux-dev", "dev-red4", "erreur"]]];
  const factN = (lv) => () => { const k = lv === 2 ? ri(2, 9) : ri(2, 9), a = ri(1, 9), b = ri(1, 9), t = pk(lv === 2 ? [0] : [0, 1]); if (gcd(a, b) !== 1) return null;
    if (t === 0) return QE("Factorise : " + M(k * a + "x - " + k * b) + ".", k + "(" + a + "x-" + b + ")", M(k * a + "x - " + k * b + " = " + k + " \\times " + a + "x - " + k + " \\times " + b + " = " + k + "(" + a + "x - " + b + ")") + ".", "factor-neg", "product");
    return QE("Factorise : " + M(k * a + "x^2 + " + k * b + "x") + ".", k + "x(" + a + "x+" + b + ")", "Facteur commun " + M(k + "x") + " : " + M(k * a + "x^2 + " + k * b + "x = " + k + "x(" + a + "x + " + b + ")") + ".", "factor-neg", "product"); };
  reprise("factor", { 1: [old("factor", 1, ["nombre"]), old("factor", 1, ["lettre"])], 2: [old("factor", 1, ["lettre"]), old("factor", 2, ["lettre2"]), old("factor", 2, ["erreur-mise"]), factN(2)], 3: [old("factor", 2, ["lettre2"]), old("factor", 2, ["erreur-mise"]), factN(3)] }, [["Factoriser par un facteur littéral (x, 3x)", ["nombre", "lettre", "lettre2", "erreur-mise", "factor-neg"]]]);
  const eqZero = (lv) => () => { const t = pk(lv === 2 ? [0] : [0, 1]);
    if (t === 0) { const a = ri(2, 9), b = pk([1, -1]) * ri(1, 15); if (b % a === 0 && lv === 3) return null; return VF("Résous : " + M(a + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = 0") + " (valeur exacte).", -b / a, M(a + "x = " + -b) + ", donc " + M("x = " + FrS(-b, a)) + ".", "eq4-zero", [], [TR(b / a, "Attention au signe : on soustrait " + b + " des deux côtés."), TR(-b - a, "On divise par " + a + ".")]); }
    const x = pk([-1, 1]) * ri(1, 6), a = ri(2, 7), c = -ri(1, 5), b = ri(-9, 9), d = (a - c) * x + b; if (!b) return null;
    return V("Résous : " + M(a + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = " + (c === -1 ? "-" : c) + "x " + (d >= 0 ? "+ " : "- ") + Math.abs(d)) + ".", x, "On ajoute " + M(-c + "x") + " des deux côtés : " + M((a - c) + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = " + d) + " ; " + M((a - c) + "x = " + (d - b)) + " ; " + M("x = " + x) + ".", "eq4-zero", [], [TR(r6((d - b) / (a + c)), "On ajoute " + -c + "x des deux côtés (et non on soustrait).")]); };
  reprise("eq1", { only1: true, 1: [old("eq1", 1, ["simple"]), old("eq1", 1, ["negatif"]), old("eq1", 1, ["deuxcotes"]), five("eq1", 3), eqZero(2)], only2: true, 2: [old("eq1", 1, ["deuxcotes"]), old("eq1", 1, ["fraction"]), old("eq1", 2, ["decimaux"]), old("eq1", 2, ["erreur"]), old("eq1", 2, ["parentheses"]), eqZero(3)], only3: true, 3: [old("eq1", 2, ["parentheses"]), old("eq1", 2, ["erreur"]), old("eq1", 2, ["decimaux"]), old("eq1", 1, ["fraction"]), eqZero(3)] }, [["Équations ax + b = c, ax + b = 0 (relatifs)", ["simple", "negatif", "eq4-zero"]], ["Inconnue des deux côtés : ax + b = cx + d", ["deuxcotes", "fraction", "decimaux"]], ["Parenthèses, erreurs", ["parentheses", "erreur"]]]);
  /* proba (4e.DP.03–07 : une seule épreuve, situations pas forcément équiprobables, événement contraire) */
  const issues = (lv) => SO(() => { if (lv === 1) { const nb = ri(5, 12), col = ri(2, 4), t = pk([0, 1]);
      return V("Une urne contient " + nb + " boules numérotées de 1 à " + nb + ", de " + col + " couleurs différentes. On tire une boule au hasard. " + (t ? "Si on s'intéresse au numéro de la boule, combien y a-t-il d'issues possibles ?" : "Si on s'intéresse à la couleur de la boule, combien y a-t-il d'issues possibles ?"), t ? nb : col, "Les issues sont les résultats possibles de l'expérience : " + (t ? "les " + nb + " numéros." : "les " + col + " couleurs."), "issues", [], [TR(t ? col : nb, "Regarde ce qu'on observe : " + (t ? "le numéro." : "la couleur."))]); }
    const n = pk([8, 10, 12, 20]), k = pk([2, 3, 4, 5]), v = Math.floor(n / k);
    return V("On fait tourner une roue partagée en " + n + " secteurs identiques numérotés de 1 à " + n + ". Combien d'issues réalisent l'événement « obtenir un multiple de " + k + " » ?", v, "Multiples de " + k + " jusqu'à " + n + " : " + Array.from({ length: v }, (_, i) => k * (i + 1)).join(", ") + " : " + v + " issues.", "issues", [], [TR(v + 1, "0 n'est pas un numéro de la roue.")]); });
  const osselet = (lv) => () => { const ps = pk([[0.1, 0.1, 0.4, 0.4], [0.12, 0.13, 0.37, 0.38], [0.1, 0.15, 0.35, 0.4], [0.08, 0.12, 0.4, 0.4]]), k = ri(0, 3), F = ["le creux", "la bosse", "le plat", "le trou"], rest = ps.filter((_, i) => i !== k);
    if (lv === 3) { const [i, j] = sh([0, 1, 2, 3]).slice(0, 2); return V("Un osselet a 4 faces : " + F.map((f, m) => f + " (probabilité " + D(ps[m]) + ")").join(", ") + ". On le lance. Quelle est la probabilité de ne tomber ni sur " + F[i] + " ni sur " + F[j] + " ? (nombre décimal)", r6(1 - ps[i] - ps[j]), "Événement contraire de « " + F[i] + " ou " + F[j] + " » : " + M("1 - (" + N(ps[i]) + " + " + N(ps[j]) + ") = " + N(r6(1 - ps[i] - ps[j]))) + ".", "osselet", [], [TR(r6(ps[i] + ps[j]), "C'est la probabilité de l'événement contraire.")]); }
    return V("Un osselet a 4 faces, qui ne sont pas équiprobables. On admet que " + rest.map((p, m) => "la probabilité de tomber sur " + F.filter((_, i) => i !== k)[m] + " est " + D(p)).join(", ") + ". Quelle est la probabilité de tomber sur " + F[k] + " ? (nombre décimal)", ps[k], "La somme des probabilités des 4 issues vaut 1 : " + M("1 - (" + rest.map(N).join(" + ") + ") = " + N(ps[k])) + ".", "osselet", [GR("Somme des trois probabilités connues ?", r6(1 - ps[k]), M(N(r6(1 - ps[k]))) + ".")], [TR(0.25, "Les faces ne sont pas équiprobables : utilise la somme égale à 1.")]); };
  const cible = (lv) => () => { const c = pk([10, 20, 40]), a = c * pk([0.5, 0.25, 0.4, 0.3, 0.6]), t = lv === 3;
    const p = t ? 1 - (a * a) / (c * c) : (a * a) / (c * c); if (Math.round(p * 1000) / 10 % 1) return null;
    return V("Une cible est un carré de " + M(c + U("cm")) + " de côté, au centre duquel est peint un carré de " + M(N(a) + U("cm")) + " de côté. Une fléchette atteint la cible au hasard (chaque point a la même chance). Quelle est la probabilité, en %, qu'elle atteigne " + (t ? "la zone extérieure au petit carré" : "le petit carré") + " ? (donne seulement le nombre)", r6(p * 100), "La probabilité est proportionnelle à l'aire : " + M(Fr(N(a * a), c * c) + " = " + N(r6((a * a) / (c * c)))) + (t ? ", et la zone extérieure : " + M("1 - " + N(r6((a * a) / (c * c))) + " = " + N(r6(p))) : "") + ", soit " + M(N(r6(p * 100)) + "\\,\\%") + ".", "cible", [GR("Aire du petit carré (cm²) ?", r6(a * a), M(N(r6(a * a))) + ".")], [TR(r6((a / c) * 100), "La probabilité dépend des aires, pas des côtés.")]); };
  const contraire4 = () => { const g = pk([0.35, 0.4, 0.25, 0.45, 0.3]), n = pk([0.2, 0.15, 0.1, 0.25]);
    return V("À un jeu, la probabilité de gagner est " + D(g) + " et celle de faire match nul est " + D(n) + ". Quelle est la probabilité de perdre ? (nombre décimal)", r6(1 - g - n), "Les trois issues gagner, nul, perdre ont des probabilités de somme 1 : " + M("1 - " + N(g) + " - " + N(n) + " = " + N(r6(1 - g - n))) + ".", "contraire4", [], [TR(r6(1 - g), "N'oublie pas le match nul.")]); };
  reprise("proba", { 1: [issues(1), contraire4], 2: [issues(2), osselet(2), cible(2), old("proba", 2, ["erreur"])], 3: [osselet(3), cible(3), contraire4, old("proba", 2, ["erreur"])] }, [["Issues, événements ; probabilités non équiprobables (osselet, cible)", ["issues", "osselet", "cible"]], ["Somme des probabilités égale à 1, événement contraire", ["contraire4", "erreur"]]]);
  /* symetries → translation (4e.EG.03, 08, 10) */
  const pt = (x, y) => "(" + x + " \\,;\\, " + y + ")";
  const transImg = (lv) => () => { const A = [ri(-5, 5), ri(-5, 5)], B = lv === 1 ? [A[0] + pk([1, -1]) * ri(2, 6), A[1]] : [ri(-6, 6), ri(-6, 6)], C = [ri(-5, 5), ri(-5, 5)], u = [B[0] - A[0], B[1] - A[1]]; if (!u[0] && !u[1]) return null; const Dd = [C[0] + u[0], C[1] + u[1]];
    if (lv === 3) return QP("La translation qui transforme " + M("A" + pt(A[0], A[1])) + " en " + M("B" + pt(B[0], B[1])) + " transforme le point " + M("C") + " en " + M("D" + pt(Dd[0], Dd[1])) + ". Quelles sont les coordonnées de " + M("C") + " ? Réponds « x ; y ».", C, "Pour aller de A à B : " + (u[0] >= 0 ? "+" : "") + u[0] + " en abscisse, " + (u[1] >= 0 ? "+" : "") + u[1] + " en ordonnée. On fait le trajet inverse depuis D : " + M("C" + pt(C[0], C[1])) + ".", { ctx: "transl-ab", traps: [] });
    return QP("La translation qui transforme " + M("A" + pt(A[0], A[1])) + " en " + M("B" + pt(B[0], B[1])) + " transforme " + M("C" + pt(C[0], C[1])) + " en " + M("D") + ". Quelles sont les coordonnées de " + M("D") + " ? Réponds « x ; y ».", Dd, "De A à B : " + (u[0] >= 0 ? "+" : "") + u[0] + " en abscisse, " + (u[1] >= 0 ? "+" : "") + u[1] + " en ordonnée ; on applique le même déplacement à C : " + M("D" + pt(Dd[0], Dd[1])) + ".", { ctx: "transl-ab", traps: [] }); };
  const transCons = (lv) => SO(() => { const t = pk(lv === 2 ? [0, 1, 2] : [1, 2, 3]), a = ri(3, 12), b = ri(25, 140);
    if (t === 0) return V("Par une translation, le segment " + M("[EF]") + " de longueur " + M(a + U("cm")) + " a pour image le segment " + M("[E'F']") + ". Quelle est la longueur de " + M("[E'F']") + " (en cm) ?", a, "Une translation conserve les longueurs : " + M("E'F' = EF = " + a) + " cm.", "transl-conserve", [], [TR(2 * a, "Une translation ne change pas les longueurs.")]);
    if (t === 1) return V("Par une translation, le triangle " + M("ABC") + " a pour image " + M("A'B'C'") + ". On sait que " + M("\\widehat{ABC} = " + b + "°") + ". Combien mesure " + M("\\widehat{A'B'C'}") + " (en degrés) ?", b, "Une translation conserve les angles : " + M(b + "°") + ".", "transl-conserve", [], [TR(180 - b, "Une translation conserve les angles.")]);
    if (t === 2) return V("Un trapèze a une aire de " + M(a * 4 + U("cm²")) + ". Quelle est l'aire de son image par une translation (en cm²) ?", a * 4, "Une translation conserve les aires (c'est un glissement).", "transl-conserve", [], []);
    return choose("Par une translation, la droite " + M("(d)") + " a pour image la droite " + M("(d')") + ". Que peut-on dire de " + M("(d)") + " et " + M("(d')") + " ?", [["elles sont parallèles (ou confondues)", true], ["elles sont perpendiculaires", false, "Une translation conserve les directions."], ["elles sont sécantes", false, "Une translation fait glisser la droite sans la tourner."]], "Une translation conserve le parallélisme : l'image d'une droite est une droite parallèle.", "transl-conserve"); });
  const transPara = (lv) => SO(() => { const a = ri(3, 12), b = ri(3, 12), t = lv === 3;
    return V("La translation qui transforme " + M("A") + " en " + M("B") + " transforme " + M("C") + " en " + M("D") + " (" + M("A, B, C") + " non alignés). On sait que " + M("AB = " + a) + " cm et " + M("AC = " + b) + " cm." + (t ? " Quelle est la longueur " + M("BD") + " (en cm) ?" : " Quel est le périmètre du quadrilatère " + M("ABDC") + " (en cm) ?"), t ? b : 2 * (a + b), M("ABDC") + " est un parallélogramme (" + M("[AD]") + " et " + M("[BC]") + " ont le même milieu) : " + M("CD = AB = " + a) + " et " + M("BD = AC = " + b) + (t ? "." : " ; périmètre " + M("2 \\times (" + a + " + " + b + ") = " + 2 * (a + b)) + " cm."), "transl-para", [GR("Longueur CD (cm) ?", a, M(a) + ".")], [TR(a + b, t ? "BD et AC sont des côtés opposés du parallélogramme." : "Le périmètre compte les quatre côtés.")]); });
  reprise("symetries", { 1: [gen("symetries", 2, "translation", /translation/), transImg(1)], 2: [transImg(2), gen("symetries", 2, "translation", /translation/), transCons(2), transPara(2)], 3: [transImg(3), transPara(3), transCons(3), transImg(2)] }, [["Translation : image d'un point", ["translation", "transl-ab"]], ["Propriétés conservées par une translation", ["transl-conserve"]], ["Translation et parallélogramme", ["transl-para"]]]);
  /* repere (4e.EG.04, 05 : abscisse, ordonnée, altitude ; se repérer dans un pavé droit) */
  const pave3d = (lv) => SO(() => { const a = ri(2, 8), b = ri(2, 8), c = ri(2, 8), t = pk(lv === 1 ? [0, 1] : lv === 2 ? [1, 2] : [2, 3]);
    const pre = "Un pavé droit " + M("OABCDEFG") + " a pour sommet l'origine " + M("O" + "(0 \\,;\\, 0 \\,;\\, 0)") + " ; ses arêtes issues de O sont sur les axes : " + M("OA = " + a) + " sur l'axe des abscisses, " + M("OC = " + b) + " sur l'axe des ordonnées, " + M("OD = " + c) + " sur l'axe des altitudes (F est le sommet opposé à O). ";
    if (t === 0) { const w = pk([["abscisse", a], ["ordonnée", b], ["altitude", c]]); return V(pre + "Quelle est l'" + w[0] + " du point " + M("F") + " ?", w[1], M("F(" + a + " \\,;\\, " + b + " \\,;\\, " + c + ")") + " : son " + w[0] + " est " + w[1] + ".", "pave3d", [], []); }
    if (t === 1) return V(pre + "Quelle est l'altitude du point " + M("E") + ", sommet au-dessus de " + M("A") + " ?", c, M("E") + " est au-dessus de " + M("A(" + a + " \\,;\\, 0 \\,;\\, 0)") + ", à la hauteur du pavé : " + M("E(" + a + " \\,;\\, 0 \\,;\\, " + c + ")") + ".", "pave3d", [], [TR(a, "L'altitude est la troisième coordonnée.")]);
    if (t === 2) { const w = pk([["abscisse", r6(a / 2)], ["ordonnée", r6(b / 2)]]); return V(pre + "Le point " + M("M") + " est le centre de la face du dessus. Quelle est son " + w[0] + " ?", w[1], M("M(" + N(r6(a / 2)) + " \\,;\\, " + N(r6(b / 2)) + " \\,;\\, " + c + ")") + " : milieu de la face supérieure.", "pave3d-centre", [], [TR(w[0] === "abscisse" ? a : b, "Le centre est au milieu de la face.")]); }
    const P = [ri(0, a + 2), ri(0, b + 2), ri(0, c + 2)], ok = P[0] <= a && P[1] <= b && P[2] <= c;
    return choose(pre + "Le point " + M("P(" + P.join(" \\,;\\, ") + ")") + " est-il à l'intérieur du pavé (ou sur sa surface) ?", [["Oui", ok, "Compare chaque coordonnée aux dimensions."], ["Non", !ok, "Compare chaque coordonnée aux dimensions."]], "Il faut " + M("x \\le " + a) + ", " + M("y \\le " + b) + " et " + M("z \\le " + c) + " : " + (ok ? "c'est le cas." : "ce n'est pas le cas."), "pave3d-dedans"); });
  reprise("repere", { 1: [pave3d(1)], 2: [pave3d(2), pave3d(1)], 3: [pave3d(3), pave3d(2)] }, [["Se repérer dans un pavé droit (abscisse, ordonnée, altitude)", ["pave3d*"]]]);

  /* ---------- notions de 6e–5e reprises (fr_trous.js) déjà au standard en 5e : cercle6, bissec6, filtre6 (absentes du catalogue de 4e) ---------- */

  /* ---------- ratio (04.12 après-midi, rapport contenu_fr3 : « notion de ratio » au programme 2020 du cycle 4, thème B, en vigueur
     en 4e ; retiré à tort le 04.12 matin) : partager selon un ratio, recette, une part ou un écart connus ---------- */
  add("ratio", 1, [old("ratio", 1, ["recette"]), old("ratio", 1, ["partage"]), old("ratio", 1, ["simplifier"]), old("ratio", 2, ["partconnue"])]);
  add("ratio", 2, [old("ratio", 2, ["partconnue"]), old("ratio", 2, ["ages"]), old("ratio", 2, ["trois"]), old("ratio", 1, ["simplifier"]), old("ratio", 1, ["recette"])]);
  add("ratio", 3, [old("ratio", 3, ["ecart"]), old("ratio", 3, ["melange"]), old("ratio", 3, ["fraction"]), old("ratio", 2, ["trois"])]);
  T4.ratio = [["Écrire, simplifier un ratio ; recette", ["simplifier", "recette", "melange"]], ["Partager selon un ratio (deux ou trois parts)", ["partage", "trois", "ages"]], ["Une part, un écart ou une fraction connus", ["partconnue", "ecart", "fraction"]]];
  C4.ratio = ["Recette, partager selon 2 : 5, simplifier 12 : 42, une part connue", "Une part connue, gain partagé, trois parts, ratio simplifié", "Écart entre deux parts, mélange de peinture, fraction d'un total, trois parts"];

  /* ---------- registres : niveaux de 4e (VARX), TECH et COMPS de 4e (accesseurs) ; notions retirées du catalogue de 4e ---------- */
  globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 8: ["cercthales", "milieux"] }); /* droite des milieux : programme 2026 de 4e ; cercle de Thalès et tangente : hors programme 2019 ; ratio remis le 04.12 après-midi (programme 2020) */
  globalThis.NOFR4 = (id, lv) => (L4[id] && L4[id][lv] ? L4[id][lv]() : null);
  globalThis.TECH4 = T4; globalThis.COMPS4 = C4; /* 04.12 : lus par le morceau « fr3 » (notions reprises en 3e) */
  globalThis.PRETFR4 = (globalThis.PRETFR4 || []).concat(Object.keys(L4).filter((id) => GEN[id]));
  if (typeof UPFR !== "undefined" && UPFR[8]) for (const id of Object.keys(L4)) delete UPFR[8][id]; /* niveaux propres à la 4e : plus de niveau minimal relevé */
  for (const id of Object.keys(L4)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L4[id][lv]) continue; const f = () => NOFR4(id, lv); f.fr = [8]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v4) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof4() ? v4 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T4)) { if (typeof TECH !== "undefined") getter(TECH, id, T4[id]); if (typeof COMPS !== "undefined" && C4[id]) getter(COMPS, id, C4[id]); }
})();
/* 04.12 après-midi (/contenu, restes du collège français, rapport tools/archive/contenu_fr2nde_04-12.md) : défis (niveau 4) de 4e
   pour lectgraph et distrib, dont les défis existants sont hors des attendus 2019 de 4e (inéquations f(x) ≤ g(x) lues sur un
   graphique ; double distributivité). PROBX, fonction marquée f.fr = [8] et f.only (Engine.build) : 4e française seule. */
(function () {
  const G = 8;
  if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
  const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
  /* ---------- lectgraph : lire et interpréter le graphique de grandeurs (4e.PF.06–07, sans notation f(x)) ---------- */
  const plot = (fs, ys, o) => FIG.plot(fs, (ys || []).map((y, x) => [x, y, ""]), Object.assign({ numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" }, o || {}));
  PX("lectgraph", () => { /* randonnée : aller, pause, retour au gîte */
    const a = ri(2, 4), v1 = ri(1, 4), p = ri(1, 2), d1 = a * v1, r = pk([2, 3, 4, 5].filter((k) => d1 % k === 0 && a + p + k <= 8));
    if (!r || d1 < 4 || d1 > 8) return null;
    const v2 = d1 / r, T = a + p + r, ys = []; for (let x = 0; x <= T; x++) ys.push(x <= a ? v1 * x : x <= a + p ? d1 : d1 - v2 * (x - a - p));
    const ds = []; for (let d = 1; d < d1; d++) if (d % v1 === 0 && (d1 - d) % v2 === 0) ds.push(d); if (!ds.length) return null; const d = pk(ds), t1 = d / v1, t2 = a + p + (d1 - d) / v2;
    return PB("randonnee4", "Une randonneuse part de son gîte. Le graphique donne sa distance au gîte (en km, en ordonnée) en fonction du temps écoulé depuis le départ (en h, en abscisse). Elle fait un aller, une pause, puis revient au gîte.",
      [["a) À quelle distance du gîte est-elle allée au plus loin (km) ?", d1], ["b) Combien de temps a duré la pause (h) ?", p], ["c) À quelle vitesse est-elle revenue au gîte (km/h) ?", v2], ["d) À quels instants (en h) était-elle à " + d + " km du gîte ? (sépare par « ; »)", SET([t1, t2])]],
      ["Le point le plus haut donne la distance la plus grande ; un palier horizontal, c'est une pause (la distance ne change pas).", "c) Vitesse = distance ÷ durée sur la partie qui descend. d) Trace la droite horizontale d'ordonnée " + d + " : elle coupe la courbe deux fois (à l'aller et au retour)."],
      "a) Point le plus haut : " + X(d1) + " km. b) Palier de " + M(a) + " h à " + M(a + p) + " h : " + X(p) + " h. c) Retour : " + X(d1) + " km en " + X(r) + " h, " + M(N(d1) + " \\div " + r + " = " + N(v2)) + " km/h. d) À l'aller à " + X(t1) + " h, au retour à " + X(t2) + " h.", plot([{ f: lin(ys), from: 0, to: T }], ys));
  });
  PX("lectgraph", () => { /* deux marcheurs : rencontre lue sur le graphique */
    const vA = ri(2, 3), vB = vA - 1, h = ri(2, 4), tm = h / (vA - vB), dm = vA * tm;
    if (dm > 8 || tm < 2) return null;
    const fA = (x) => vA * x, fB = (x) => h + vB * x, tq = ri(1, tm - 1);
    return PB("rencontre4", "Ali part à pied d'un village A. Au même moment, Bilal, qui a de l'avance, part du même chemin un peu plus loin. Le graphique donne la distance (en km, en ordonnée) de chacun au village A en fonction du temps (en h, en abscisse) : la droite qui part de l'origine est celle d'Ali.",
      [["a) Quelle avance (km) Bilal a-t-il au départ ?", h], ["b) Au bout de combien d'heures Ali rattrape-t-il Bilal ?", tm], ["c) À quelle distance du village A se rejoignent-ils (km) ?", dm], ["d) Au bout de " + tq + " h, quel est l'écart entre les deux marcheurs (km) ?", r6(h - (vA - vB) * tq)]],
      ["a) Au temps 0, lis l'ordonnée de départ de la droite de Bilal. b) et c) Les deux droites se coupent quand les deux marcheurs sont au même endroit.", "d) Lis les deux distances au même instant et fais la différence."],
      "a) Au départ, Bilal est à " + X(h) + " km. b) et c) Les droites se coupent au point " + M("(" + tm + " \\,;\\, " + dm + ")") + " : au bout de " + X(tm) + " h, à " + X(dm) + " km du village. d) À " + tq + " h : Ali à " + X(fA(tq)) + " km, Bilal à " + X(fB(tq)) + " km, écart " + X(r6(fB(tq) - fA(tq))) + " km.",
      plot([{ f: fA, from: 0, to: 10 / vA }, { f: fB, from: 0, to: (10 - h) / vB }], [], { yr: [0, 10] }));
  });
  PX("lectgraph", () => { /* cuve qu'on remplit puis qu'on vide (hauteur d'eau) */
    const up = ri(2, 4), sp = ri(1, 2), hmax = up * sp; if (hmax < 3 || hmax > 8) return null;
    const st = ri(1, 2), dn = pk([2, 3, 4].filter((k) => hmax % k === 0 && up + st + k <= 8)); if (!dn) return null;
    const vd = hmax / dn, T = up + st + dn, ys = []; for (let x = 0; x <= T; x++) ys.push(x <= up ? sp * x : x <= up + st ? hmax : hmax - vd * (x - up - st));
    const s = pk([...Array(hmax).keys()].slice(1).filter((y) => y % sp === 0 && (hmax - y) % vd === 0)); if (!s) return null;
    const dur = (up + st + (hmax - s) / vd) - s / sp;
    return PB("cuve4", "On remplit une cuve, on attend, puis on la vide. Le graphique donne la hauteur d'eau (en dm, en ordonnée) en fonction du temps (en min, en abscisse).",
      [["a) Hauteur d'eau maximale (dm)", hmax], ["b) Pendant combien de minutes la hauteur reste-t-elle maximale ?", st], ["c) De combien de dm la hauteur baisse-t-elle chaque minute pendant la vidange ?", vd], ["d) Pendant combien de minutes la hauteur est-elle supérieure ou égale à " + s + " dm ?", dur]],
      ["Un palier horizontal : la hauteur ne change pas. Pendant la vidange, regarde de combien la hauteur baisse en une minute.", "d) Trace la droite horizontale d'ordonnée " + s + " : lis les deux instants où la courbe la coupe, puis calcule la durée entre les deux."],
      "a) " + X(hmax) + " dm. b) De " + M(up) + " à " + M(up + st) + " min : " + X(st) + " min. c) " + X(hmax) + " dm en " + X(dn) + " min : " + X(vd) + " dm par minute. d) La hauteur atteint " + s + " dm à " + X(s / sp) + " min et y redescend à " + X(up + st + (hmax - s) / vd) + " min : " + X(dur) + " min.", plot([{ f: lin(ys), from: 0, to: T }], ys));
  });
  /* ---------- distrib : développer et réduire k(a + b), relatifs (4e.NC.10 : simple distributivité) ---------- */
  const lin2 = (a, b, v = "x") => (a === 0 ? N(b) : (a === 1 ? "" : a === -1 ? "-" : N(a)) + v + (b ? (b < 0 ? " - " + N(-b) : " + " + N(b)) : ""));
  PX("distrib", () => { /* programme de calcul : on développe pour simplifier */
    const k = ri(2, 6), m = ri(2, 9), c = ri(2, 5), n = ri(1, 9); const A = k * c - c, B = -m * c - n * c; /* E = c(kx − m) − c(x + n) */
    if (A === 0) return null; const x0 = -ri(2, 6), E0 = A * x0 + B, V = A * ri(2, 9) + B;
    return PB("programme4", "Programme de calcul : choisir un nombre " + M("x") + " ; calculer " + M(c + "(" + lin2(k, -m) + ")") + " ; lui soustraire " + M(c + "(x + " + n + ")") + ". Le résultat s'écrit " + M("E = " + c + "(" + lin2(k, -m) + ") - " + c + "(x + " + n + ")") + ".",
      [["a) Développe et réduis " + M("E") + " : coefficient de " + M("x"), A], ["b) Terme constant de " + M("E") + " réduite", B], ["c) Résultat du programme pour " + M("x = " + x0), E0], ["d) Quel nombre de départ donne " + M(V) + " ?", (V - B) / A]],
      ["Développe chaque produit : " + c + " × chaque terme de la parenthèse. Attention au « − » devant le second produit : il change le signe de chaque terme.", "c) Remplace x par " + x0 + " dans l'expression réduite. d) Résous " + A + "x " + (B < 0 ? "− " + -B : "+ " + B) + " = " + V + "."],
      M("E = " + (c * k) + "x - " + c * m + " - " + c + "x - " + c * n + " = " + lin2(A, B)) + " : a) " + X(A) + " ; b) " + X(B) + ". c) " + M(A + " \\times " + NP(x0) + (B < 0 ? " - " + -B : " + " + B) + " = " + N(E0)) + ". d) " + M(lin2(A, B) + " = " + V) + " donne " + M(A + "x = " + (V - B)) + ", " + M("x = " + N((V - B) / A)) + ".");
  });
  PX("distrib", () => { /* rectangle dont on enlève une bande */
    const L = ri(3, 6), a = ri(2, 4), b = ri(1, 9), w = ri(2, 4), c = ri(1, 5); if (w >= L || c > b) return null; /* la fenêtre tient dans le panneau */ /* aire = L(ax + b) − w(x + c) */
    const A = L * a - w, B = L * b - w * c, x0 = ri(2, 8), Ar = A * x0 + B;
    return PB("rectangle4", "Un panneau rectangulaire mesure " + M(L + "\\ \\text{dm}") + " sur " + M("(" + lin2(a, b) + ")\\ \\text{dm}") + ", avec " + M("x > 0") + ". On y découpe une fenêtre rectangulaire de " + M(w + "\\ \\text{dm}") + " sur " + M("(x + " + c + ")\\ \\text{dm}") + ". L'aire restante est " + M("A = " + L + "(" + lin2(a, b) + ") - " + w + "(x + " + c + ")") + " (en dm²).",
      [["a) Développe et réduis " + M("A") + " : coefficient de " + M("x"), A], ["b) Terme constant", B], ["c) Aire restante pour " + M("x = " + x0) + " (dm²)", Ar], ["d) Pour quelle valeur de " + M("x") + " l'aire restante vaut-elle " + M(N(A * (x0 + 2) + B)) + " dm² ?", x0 + 2]],
      ["Développe : " + L + " × (" + lin2(a, b) + ") puis " + w + " × (x + " + c + ") ; le « − » devant le second produit change le signe des deux termes.", "d) Résous l'équation A = " + (A * (x0 + 2) + B) + " avec l'expression réduite."],
      M("A = " + L * a + "x + " + L * b + " - " + w + "x - " + w * c + " = " + lin2(A, B)) + " : a) " + X(A) + " ; b) " + X(B) + ". c) " + M(A + " \\times " + x0 + (B < 0 ? " - " + -B : " + " + B) + " = " + N(Ar)) + " dm². d) " + M(lin2(A, B) + " = " + (A * (x0 + 2) + B)) + " donne " + M("x = " + (x0 + 2)) + ".");
  });
  PX("distrib", () => { /* calcul mental par la distributivité */
    const n = ri(13, 49), k = pk([99, 101, 98, 102, 999]), e = ri(11, 39);
    return PB("mental4", "Sans calculatrice, en utilisant la distributivité.",
      [["a) " + M(n + " \\times " + k), n * k], ["b) " + M(e + " \\times 7 + " + e + " \\times 3"), e * 10], ["c) " + M("-" + n + " \\times 4 - " + n + " \\times 6"), -n * 10]],
      ["a) Écris " + k + " = " + (k > 500 ? "1 000 − 1" : k > 100 ? "100 + " + (k - 100) : "100 − " + (100 - k)) + ", puis développe.", "b) et c) Le même nombre est multiplié deux fois : factorise (k × a + k × b = k × (a + b))."],
      "a) " + M(n + " \\times " + k + " = " + n + " \\times (" + (k > 500 ? "1\\,000 - 1" : k > 100 ? "100 + " + (k - 100) : "100 - " + (100 - k)) + ") = " + N(n * k)) + ". b) " + M(e + " \\times (7 + 3) = " + e + " \\times 10 = " + N(e * 10)) + ". c) " + M("-" + n + " \\times (4 + 6) = -" + n + " \\times 10 = " + N(-n * 10)) + ".");
  });
})();

// @paquet fr3 — 04.12 (/contenu, 3e française « prête pour le test ») : formes de 3e par niveau (VARX f.fr = [9], f.only), 3e française seule
/* 04.12 (/contenu, mission « 3e française prête pour le test » ; rapport tools/archive/contenu_fr3_04-12.md ; étalons
   tools/niveau_fr3.md). Référentiel de la 3e en 2026-2027 : ATTENDUS DE FIN D'ANNÉE 2019 (programme du cycle 4 de 2020) et
   repères annuels de progression 2019 (le programme 2026 n'entre en 3e qu'en 2028-2029). Étalon du niveau 3 et des défis :
   le brevet (DNB). Même mécanisme que la 4e (morceau « fr4 » ci-dessus, chargé AVANT celui-ci avec « fr6 » et « fr5 » : clé
   de chargement FR3 = collège français + fr6 + fr5 + fr4 + fr3) : une entrée VARX par niveau, réservée à la 3e française
   (f.fr = [9], f.co = [], f.only ; q.fr = [9]) ; niveau 1 = automatismes de 3e (dont ceux de la partie « automatismes » du
   brevet), 2 et 3 = attendus de fin de 3e (niveau du brevet), 4 = défis existants ; au moins 3 techniques (TECH de 3e par
   accesseurs) et 4 formes par niveau. Notions reprises de la 4e : niveau 1 de 3e = niveau 2 de 4e, niveau 2 = niveau 3 de 4e
   et formes de 3e, niveau 3 = niveau 3 de 4e et formes de 3e. Hors programme de 3e (2019–2020) écartés : quartiles,
   inéquations, systèmes, vecteurs, arbres pondérés, réunion et intersection d'événements, racine cubique, propriétés
   algébriques des racines carrées (3√5), tableaux de variations, composée f(f(x)), tangente à un cercle, définition
   ponctuelle d'une rotation ou d'une homothétie (images de points par leurs coordonnées) ; notions retirées du catalogue de
   3e (FR_HIDE) : cercle de Thalès et tangente, droite des milieux (aucune des deux au programme 2020), inéquations, vecteurs
   (programme 2026). « Irréductible » est le mot de 3e (multiples et diviseurs). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR4 === "undefined" || typeof NOFR5 === "undefined" || typeof NOFR6 === "undefined") return;
  const { r6, fS, QN, QR, QSet, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a * b) / gcd(a, b);
  const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const D = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
  const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const FrS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1, a = n / g, b = d / g; return b === 1 ? String(a) : (a < 0 ? "-" : "") + Fr(Math.abs(a), b); };
  const U = (u) => "\\ \\text{" + u + "}";
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
  const L3 = {}, T3 = {}, C3 = {};
  const prof3 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 9); };
  /* vocabulaire de 3e : « irréductible » (les formes de 4e et de 5e disent « simplifiée au maximum ») */
  const voc3 = (t) => (typeof t !== "string" ? t : t.replace(/Simplifie au maximum la fraction (\\\(.*?\\\))/g, "Rends la fraction $1 irréductible").replace(/fractions simplifiées au maximum/g, "fractions irréductibles").replace(/fraction simplifiée au maximum/g, "fraction irréductible"));
  /* fonctions affines : « coefficient directeur » (mot du programme français) plutôt que « pente » */
  const PENTE = new Set(["affine", "tabval", "linfn", "modaff"]);
  const vocP = (t) => (typeof t !== "string" ? t : t.replace(/\b([Cc])alcule sa pente\b/g, "$1alcule son coefficient directeur").replace(/\b([Ll])is la pente\b/g, "$1is le coefficient directeur").replace(/\b([Ll])is sa pente\b/g, "$1is son coefficient directeur").replace(/\b([Ss])a pente\b/g, (m, a) => (a === "S" ? "S" : "s") + "on coefficient directeur").replace(/\b([Ll])a pente\b/g, (m, a) => (a === "L" ? "L" : "l") + "e coefficient directeur").replace(/\b([Uu])ne pente\b/g, (m, a) => (a === "U" ? "U" : "u") + "n coefficient directeur").replace(/\bde pente\b/g, "de coefficient directeur").replace(/\bPente\b/g, "Coefficient directeur").replace(/\bpente\b/g, "coefficient directeur"));
  const voc = (id) => (t) => (PENTE.has(id) ? vocP(voc3(t)) : voc3(t));
  const C3q = (id, f) => () => { const q = f(); if (!q) return q; const v = voc(id), o = Object.assign({}, q, { fr: [9], q: v(q.q), sol: v(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: v(g.ask), sol: v(g.sol) })); if (q.hints) o.hints = q.hints.map(v); return o; };
  /* hors programme de 3e (2019–2020), repéré dans l'énoncé ou le corrigé */
  const HORS3 = /[Qq]uartile|\\cap\b|\\cup\b|arbre (?:de probabilit|pondéré)|vecteur|\\vec\b|\\overrightarrow|\\sqrt\[3\]|racine cubique|\d\s*\\sqrt|tableau de variations|in[ée]quation|discriminant|forme canonique|f\(f\(|\\circ\b|tangente (?:en|à|au)\b|tangentes\b|syst[èe]me d'équations/;
  const ST3 = { profile: { system: "FR", grade: 9, track: "college" } };
  const horsFR3 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST3, id, h); } catch (e) { return false; } };
  const okId = (id, q) => !!q && !HORS3.test(String(q.q) + " " + String(q.sol || "")) && !horsFR3(id, q);
  let CUR3 = null;
  const add = (id, lv, fns) => { (L3[id] = L3[id] || {})[lv] = C3q(id, () => { const prev = CUR3; CUR3 = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E3 = globalThis.__E3 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { const q = fns[t % fns.length](); if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR3 = prev; } }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };
  /* forme sans ctx du générateur, choisie par le texte (re), nommée (ctx) */
  const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR3 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  /* formes de 4e, 5e, 6e (morceaux fr4, fr5, fr6) : niveau lv, éventuellement restreintes à certains ctx */
  const four = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR4(id, lv); if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };
  const five = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR5(id, lv); if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };
  const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
  const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
  const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide, traps: traps || [] });
  const SO = (f) => (...a) => { const q = f(...a); return q ? Object.assign(q, { shownOk: true }) : q; };
  const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
  const T4 = globalThis.TECH4 || {}, C4 = globalThis.COMPS4 || {}, T5 = globalThis.TECH5 || {}, C5 = globalThis.COMPS5 || {}, T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};
  const L4has = (id) => typeof PRETFR4 !== "undefined" && PRETFR4.includes(id);
  const L5has = (id) => typeof PRETFR5 !== "undefined" && PRETFR5.includes(id);
  /* notion reprise de la 4e (ou de la 5e) : niveaux décalés (voir plus haut), formes propres à la 3e ajoutées (ext[lv]) */
  const reprise = (id, ext, tech, comps) => { ext = ext || {}; const from = L4has(id) ? four : L5has(id) ? five : six;
    for (const lv of [1, 2, 3]) add(id, lv, (ext["only" + lv] ? [] : [from(id, Math.min(lv + 1, 3))]).concat(ext[lv] || []));
    T3[id] = (T4[id] || T5[id] || T6[id] || []).concat(tech || []); C3[id] = comps || C4[id] || C5[id] || C6[id]; };
  /* notion propre à la 3e : formes par niveau, techniques, compétences */
  const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T3[id] = tech; C3[id] = comps; };

  /* =================== Nombres et calculs =================== */
  /* ---------- puiss (3e.NC.01 : puissances d'exposants positifs ou négatifs pour simplifier l'écriture des produits) ---------- */
  const ecrireP3 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), a = pk([2, 3, 5, 6, 7, 8]), n = ri(3, 6);
    if (t === 0) return V("Complète : " + M(Array(n).fill(a).join(" \\times ") + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + a + " apparaît " + n + " fois : " + M(a + "^{" + n + "}") + ".", "ecrire-p3", [], [TR(a * n, "Ce n'est pas " + a + " × " + n + ".")]);
    if (t === 1) return V("Complète : " + M(Fr(1, Array(n).fill(a).join(" \\times ")) + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", -n, M(Fr(1, a + "^{" + n + "}") + " = " + a + "^{-" + n + "}") + " (l'inverse de " + M(a + "^{" + n + "}") + ").", "ecrire-inv", [], [TR(n, "L'inverse d'une puissance s'écrit avec un exposant négatif.")]);
    const d = pk([0.3, 0.2, 0.5, 1.5]); return V("Complète : " + M(Array(n).fill(N(d)).join(" \\times ") + " = " + N(d) + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + M(N(d)) + " apparaît " + n + " fois : " + M(N(d) + "^{" + n + "}") + ".", "ecrire-p3", [], [TR(r6(d * n), "On demande l'exposant.")]); };
  const quotP = (lv) => () => { const a = pk([2, 3, 5, 7]), p = ri(2, 5), q = p + ri(1, 3) + (lv === 3 ? 1 : 0);
    return V("Écris " + M(Fr(a + "^{" + p + "}", a + "^{" + q + "}")) + " sous la forme " + M(a + "^{n}") + ". Que vaut " + M("n") + " ?", p - q, M(Fr(a + "^{" + p + "}", a + "^{" + q + "}")) + " : on simplifie " + p + " facteurs " + a + " ; il en reste " + (q - p) + " au dénominateur : " + M(Fr(1, a + "^{" + (q - p) + "}") + " = " + a + "^{" + (p - q) + "}") + ".", "quot-inv", [], [TR(q - p, "Il reste des facteurs au dénominateur : l'exposant est négatif."), TR(r6(p / q), "Les exposants se soustraient.")]); };
  reprise("puiss", { 1: [ecrireP3(1), old("puiss", 1, ["prod", "quot"]), quotP(1)], 2: [old("puiss", 2, ["negexp"]), old("puiss", 2, ["quotneg"]), ecrireP3(2), quotP(2)], 3: [old("puiss", 3, ["fracneg"]), old("puiss", 3, ["mix"]), old("puiss", 3, ["sommeneg"]), quotP(3)] },
    [["Écrire un produit ou un quotient avec une puissance (exposant négatif)", ["ecrire-p3", "ecrire-inv", "quot-inv", "negexp", "quotneg"]], ["Puissances d'exposant négatif dans un calcul", ["fracneg", "mix", "sommeneg"]]],
    ["8 × 8 × 8 = 8ⁿ, 1/(6 × 6 × 6) = 6⁻³, 10⁻³ en décimal, quotient de puissances", "Exposants négatifs (2⁻³), quotient 3²/3⁵, 0,3 × 0,3 × 0,3, erreurs", "Fractions et puissances d'exposant négatif, sommes, calculs mêlés"]);

  /* ---------- fracops (3e.NC.02 : rationnels, problèmes ; balle qui rebondit) ---------- */
  const rebond = (lv) => () => { const f = pk([[3, 4], [2, 3], [4, 5], [1, 2]]), n = lv === 1 ? 2 : 3, h = pk([1, 2, 5]), num = h * Math.pow(f[0], n), den = Math.pow(f[1], n);
    return VF("On laisse tomber une balle d'une hauteur de " + M(h + U("m")) + ". À chaque rebond, elle remonte aux " + M(Fr(f[0], f[1])) + " de la hauteur d'où elle est tombée. Quelle hauteur atteint-elle au " + (n === 2 ? "deuxième" : "troisième") + " rebond (en m, fraction irréductible) ?", num / den, "À chaque rebond on multiplie par " + M(Fr(f[0], f[1])) + " : " + M(h + " \\times " + Array(n).fill(Fr(f[0], f[1])).join(" \\times ") + " = " + FrS(num, den)) + " m.", "rebond", [GR("Hauteur au premier rebond (m) ?", (h * f[0]) / f[1], M(FrS(h * f[0], f[1])) + " m.")], [TR(h - (n * f[0]) / f[1], "On multiplie à chaque rebond, on ne soustrait pas."), TR((h * f[0] * n) / f[1], "Les fractions se multiplient : il faut une puissance.")]); };
  reprise("fracops", { 1: [rebond(1)], 2: [rebond(2)], 3: [rebond(3)] }, [["Problème : fractions successives (balle qui rebondit)", ["rebond"]]]);

  /* ---------- premiers, divcrit (3e.NC.05–07 : décomposition, irréductible, problèmes de divisibilité) ---------- */
  const decomp3 = (lv) => () => { const N0 = pk(lv === 1 ? [60, 84, 90, 126, 150, 132, 180] : lv === 2 ? [306, 124, 2220, 504, 735, 1100, 462] : [2310, 1386, 3150, 2772, 6468]), F = fac(N0), ps = [...new Set(F.split(" \\times ").map((x) => +x.split("^")[0]))], t = pk([0, 1, 2]);
    if (t === 0) return V("Décompose " + M(N(N0)) + " en produit de facteurs premiers. Quel est le plus grand facteur premier ?", Math.max(...ps), M(N(N0) + " = " + F) + " ; le plus grand facteur premier est " + Math.max(...ps) + ".", "decomp3", [GR("Plus petit facteur premier ?", Math.min(...ps), Math.min(...ps) + ".")], [TR(Math.min(...ps), "On demande le plus grand.")]);
    if (t === 1) return V("Décompose " + M(N(N0)) + " en produit de facteurs premiers. Combien de facteurs premiers DIFFÉRENTS contient-il ?", ps.length, M(N(N0) + " = " + F) + " : " + ps.length + " facteurs premiers différents (" + ps.join(", ") + ").", "decomp3", [], []);
    const p = pk(ps), e = (() => { let k = 0, m = N0; while (m % p === 0) { m /= p; k++; } return k; })();
    return V("Dans la décomposition de " + M(N(N0)) + " en produit de facteurs premiers, quel est l'exposant de " + p + " ?", e, M(N(N0) + " = " + F) + " : l'exposant de " + p + " est " + e + ".", "decomp3", [], []); };
  const conj = (lv) => () => { const P = lv === 1 ? [[6, 8], [10, 15], [12, 18], [9, 12]] : lv === 2 ? [[12, 20], [18, 24], [15, 25], [14, 21], [24, 36]] : [[153, 187], [84, 126], [120, 144], [90, 108]], [a, b] = pk(P), L = lcm(a, b), t = lv === 3 ? 1 : pk([0, 1]);
    if (t === 0) return V("À un arrêt, un bus passe toutes les " + a + " minutes et un tramway toutes les " + b + " minutes. Ils passent ensemble à 8 h. Dans combien de minutes repasseront-ils ensemble pour la première fois ?", L, "Il faut un multiple commun de " + a + " et " + b + ", le plus petit : " + M(a + " = " + fac(a)) + ", " + M(b + " = " + fac(b)) + ", donc " + L + " minutes.", "conjonction", [GR("Premier multiple de " + b + " qui est aussi multiple de " + a + " ?", L, L + ".")], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun, pas un diviseur commun.")]);
    return V("Deux ampoules clignotent. L'une s'allume toutes les " + a + " secondes, l'autre toutes les " + b + " secondes. À minuit, elles s'allument ensemble. Au bout de combien de secondes s'allumeront-elles de nouveau ensemble ?", L, "Décompositions : " + M(a + " = " + fac(a)) + " et " + M(b + " = " + fac(b)) + ". Le plus petit multiple commun est " + M(N(L)) + " s" + (L >= 60 ? " (soit " + Math.floor(L / 60) + " min " + (L % 60) + " s)" : "") + ".", "conjonction", [], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun, pas un diviseur commun.")]); };
  const engr = (lv) => () => { const [a, b] = pk(lv === 1 ? [[12, 18], [10, 15], [8, 12]] : [[24, 36], [18, 30], [28, 42], [45, 60], [16, 40]]), L = lcm(a, b), t = lv === 1 ? 0 : pk([0, 1]);
    return V("Deux roues dentées s'engrènent : la première a " + a + " dents, la seconde " + b + " dents. Deux dents marquées sont en contact. Combien de tours doit faire la " + (t ? "seconde" : "première") + " roue pour que ces deux dents soient de nouveau en contact pour la première fois ?", L / (t ? b : a), "Le nombre de dents qui passent est un multiple commun de " + a + " et " + b + ", le plus petit : " + L + ". La " + (t ? "seconde" : "première") + " roue fait " + M(L + " \\div " + (t ? b : a) + " = " + L / (t ? b : a)) + " tours.", "engrenage", [GR("Nombre de dents qui passent (plus petit multiple commun) ?", L, L + ".")], [TR(L, "On demande le nombre de tours, pas le nombre de dents."), TR(L / (t ? a : b), "Divise par le nombre de dents de la roue demandée.")]); };
  const bouq3 = (lv) => () => { const [a, b] = pk(lv === 1 ? [[24, 36], [18, 30], [20, 28]] : [[84, 126], [126, 210], [90, 150], [144, 180], [105, 147]]), g = gcd(a, b);
    return V("Un fleuriste dispose de " + a + " roses et " + b + " tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets fait-il ?", g, M(a + " = " + fac(a)) + " et " + M(b + " = " + fac(b)) + " : le plus grand diviseur commun est " + g + ", donc " + g + " bouquets (de " + a / g + " roses et " + b / g + " tulipes).", "bouquets3", [], [TR(lcm(a, b), "On partage : c'est un diviseur commun, pas un multiple."), TR(a / g, "C'est le nombre de roses par bouquet.")]); };
  reprise("premiers", { 1: [decomp3(1), conj(1)], 2: [decomp3(2), conj(2), engr(2), bouq3(2)], 3: [decomp3(3), conj(3), engr(3), bouq3(3)] },
    [["Décomposer un nombre en produit de facteurs premiers (3e)", ["decomp3"]], ["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)", ["conjonction", "engrenage", "bouquets3"]]],
    ["Nombres premiers, décomposer 60 ou 126, bouquets, bus et tramway", "Décomposer 306, 2 220 ; phénomènes périodiques, engrenages, bouquets", "Décomposer 2 310 ; ampoules (153 s et 187 s), engrenages, partages"]);
  own("divcrit", { 1: [old("divcrit", 1, ["lequel-*", "chiffre-3", "chiffre-9", "combien-crit"]), old("divcrit", 2, ["compte-6", "compte-15", "plus-petit-*"]), conj(1), engr(1)],
    2: [old("divcrit", 2, ["chiffre-6", "compte-4", "compte-25"]), old("divcrit", 2, ["plus-petit-*", "compte-6", "compte-15"]), old("divcrit", 3, ["combien-chiffres-*"]), conj(2), bouq3(1)],
    3: [old("divcrit", 3, ["combien-chiffres-*", "chiffre-12"]), old("divcrit", 3, ["compte-intervalle-*"]), conj(3), engr(2)] },
    [["Critères de divisibilité par 2, 3, 4, 5, 9, 10, 25", ["lequel-*", "chiffre-3", "chiffre-9", "combien-crit", "chiffre-6", "compte-4", "compte-25", "combien-chiffres-*"]], ["Divisible par deux nombres à la fois (6, 12, 15, 18, 30, 45)", ["compte-6", "compte-15", "plus-petit-*", "compte-intervalle-*", "chiffre-12"]], ["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)", ["conjonction", "engrenage", "bouquets3"]]],
    ["Critères par 3 et 9, divisible par 6 ou 15, bus et tramway, engrenages", "Chiffre manquant (6, 4, 25), plus petit multiple commun, phénomènes périodiques, bouquets", "Chiffres possibles, multiples communs dans un intervalle, ampoules, engrenages"]);
  /* ---------- fracsimp (3e.NC.06 : rendre une fraction irréductible) ---------- */
  const irred = (lv) => () => { const g = pk(lv === 1 ? [2, 3, 5, 6] : lv === 2 ? [10, 12, 14, 15, 20, 35] : [30, 42, 70, 105, 210]), ab = pk(lv === 1 ? [[11, 5], [2, 17], [7, 3], [5, 9]] : [[7, 17], [2, 11], [13, 3], [17, 4], [7, 33], [11, 13]]), n = ab[0] * g, d = ab[1] * g;
    return VF("Rends la fraction " + M(Fr(N(n), N(d))) + " irréductible.", n / d, M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + " : on simplifie par " + g + " : " + M(Fr(N(n), N(d)) + " = " + FrS(n, d)) + ".", "irreductible", [GR("Plus grand diviseur commun de " + n + " et " + d + " ?", g, g + ".")], []); };
  reprise("fracsimp", { 1: [irred(1)], 2: [irred(2)], 3: [irred(3)] }, [["Rendre une fraction irréductible (décomposition)", ["irreductible"]]]);
  /* ---------- rac (3e.NC.03 : problèmes avec des racines carrées ; aucune propriété algébrique) ---------- */
  const racMm = (lv) => () => { const a = pk(lv === 1 ? [17, 20, 30, 45, 50] : [17, 28, 40, 60, 75, 90, 130]), u = pk(["cm", "m"]), v = Math.sqrt(a);
    return VR("Un carré a une aire de " + M(a + U(u + "²")) + ". Donne la longueur de son côté " + (u === "cm" ? "au millimètre près (en cm)" : "au centimètre près (en m)") + ".", +v.toFixed(u === "cm" ? 1 : 2), u === "cm" ? 0.1 : 0.01, "Côté " + M("c") + " : " + M("c^2 = " + a) + ", donc " + M("c = \\sqrt{" + a + "} \\approx " + N(+v.toFixed(3))) + " " + u + ", soit environ " + M(N(+v.toFixed(u === "cm" ? 1 : 2))) + " " + u + ".", "arrondi-mm", [GR("Valeur approchée de √" + a + " au millième ?", +v.toFixed(3), M(N(+v.toFixed(3))) + ".", 0.001)], [TR(a / 4, "L'aire n'est pas 4 × côté."), TR(a / 2, "Le côté est la racine carrée de l'aire.")]); };
  own("rac", { 1: [old("rac", 1, ["carre-parfait", "racine-decimal"]), old("rac", 1, ["carrelage", "jardin", "terrain"]), old("rac", 2, ["encadrer"]), racMm(1), old("rac", 2, ["erreur"])],
    2: [old("rac", 2, ["perimetre-*"]), old("rac", 2, ["encadrer"]), old("rac", 2, ["erreur"]), racMm(2), old("rac", 1, ["racine-fraction"])],
    3: [old("rac", 3, ["meme-aire-*"]), old("rac", 3, ["deux-carres"]), old("rac", 2, ["erreur"]), racMm(3), old("rac", 2, ["encadrer"])] },
    [["Racine carrée d'un carré parfait, d'un décimal, d'une fraction", ["carre-parfait", "racine-decimal", "racine-fraction", "encadrer"]], ["Côté d'un carré d'aire donnée (valeur exacte, approchée)", ["carrelage", "jardin", "terrain", "perimetre-*", "arrondi-mm"]], ["Problèmes (aires égales, somme de deux aires, erreur sur √(a + b))", ["meme-aire-*", "deux-carres", "erreur"]]],
    ["√144, √0,04, côté d'un carré de 121 cm², encadrer √282, côté au millimètre", "Périmètre d'un carré d'aire donnée, √(a + b) ≠ √a + √b, √(1/16), côté au millimètre", "Carré de même aire qu'un rectangle, somme de deux aires, encadrer, côté approché"]);
  /* ---------- scicalc (3e.NC.04 : problèmes avec la notation scientifique) ---------- */
  const bact = (lv) => () => { const h = pk(lv === 2 ? [5, 6, 8] : [10, 12, 15, 18]), p = pk([30, 60]), n = (h * 60) / p, v = Math.pow(2, n);
    return VR("Une bactérie se divise en deux toutes les " + p + " minutes. On part d'une seule bactérie. Combien de bactéries y a-t-il au bout de " + h + " h ? Donne l'écriture scientifique arrondie : " + M("a \\times 10^{n}") + ", réponds par l'exposant " + M("n") + ".", Math.floor(Math.log10(v)), 1, "En " + h + " h il y a " + n + " divisions : " + M("2^{" + n + "} \\approx " + N(+(v / Math.pow(10, Math.floor(Math.log10(v)))).toFixed(2)) + " \\times 10^{" + Math.floor(Math.log10(v)) + "}") + ".", "bacteries", [GR("Nombre de divisions ?", n, n + ".")], [TR(n, "C'est le nombre de divisions, pas l'exposant de 10.")]); };
  own("scicalc", { 1: [old("scicalc", 1, ["prod", "prod-renorm", "quot"]), old("scicalc", 1, ["ordi", "dechets", "abeilles", "fibre"]), old("scicalc", 2, ["carre"])],
    2: [old("scicalc", 2, ["quot-renorm", "prodneg"]), old("scicalc", 2, ["sable", "feuille", "globules", "gouttes"]), old("scicalc", 2, ["erreur", "carre"]), bact(2)],
    3: [old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "riz", "abeille", "terrelune", "fourmi"]), old("scicalc", 2, ["erreur"]), bact(3)] },
    [["Produit, quotient en notation scientifique", ["prod", "prod-renorm", "quot", "quot-renorm", "prodneg", "frac"]], ["Problèmes de sciences (masses, distances, populations)", ["ordi", "dechets", "abeilles", "fibre", "sable", "feuille", "globules", "gouttes", "lumiere", "riz", "abeille", "terrelune", "fourmi", "billets", "bacteries"]], ["Puissances d'un nombre en notation scientifique, erreurs", ["carre", "erreur"]]],
    ["Produit, quotient, déchets d'un pays, carré d'une écriture scientifique", "Renormaliser, grain de sable, globules, erreur, bactéries", "Quotient de produits, lumière, masses comparées, bactéries au bout de 18 h"]);
  /* ---------- pctvar (3e.PF.02 : pourcentage d'évolution et coefficient multiplicateur) ---------- */
  const coefTaux = (lv) => () => { const t = pk([0, 1]), p = pk(lv === 1 ? [5, 10, 20, 25, 50] : [2, 3, 15, 35, 12, 8]), c = r6(t ? 1 + p / 100 : 1 - p / 100);
    return V("Multiplier une quantité par " + M(N(c)) + " revient à " + (t ? "l'augmenter" : "la diminuer") + " de combien de pour cent ? (donne seulement le nombre)", p, M(N(c) + " = 1 " + (t ? "+ " : "- ") + N(p / 100)) + " : " + (t ? "hausse" : "baisse") + " de " + M(p + "\\,\\%") + ".", "coef-taux", [], [TR(r6(c * 100), "Compare le coefficient à 1."), TR(100 - p, "Regarde de combien le coefficient s'écarte de 1.")]); };
  const avantSimple = () => { const p = pk([10, 20, 25, 50]), v0 = ri(4, 30) * 10, v1 = r6(v0 * (1 + p / 100));
    return V("Après une hausse de " + M(p + "\\,\\%") + ", un article coûte " + M(N(v1) + U("€")) + ". Quel était son prix avant la hausse (en €) ?", v0, "Le prix a été multiplié par " + M(N(1 + p / 100)) + " : " + M(N(v1) + " \\div " + N(1 + p / 100) + " = " + v0) + " €.", "avant-hausse", [GR("Coefficient multiplicateur ?", 1 + p / 100, M(N(1 + p / 100)) + ".")], [TR(r6(v1 * (1 - p / 100)), "On divise par le coefficient ; on ne retire pas " + p + " % du nouveau prix.")]); };
  own("pctvar", { 1: [old("pctvar", 1, ["hausse", "baisse"]), old("pctvar", 1, ["coefficient"]), coefTaux(1), avantSimple],
    2: [old("pctvar", 2, ["taux"]), old("pctvar", 2, ["avant-hausse"]), old("pctvar", 2, ["erreur"]), old("pctvar", 2, ["quotidien"]), coefTaux(2)],
    3: [old("pctvar", 3, ["successives"]), old("pctvar", 3, ["avant-baisse"]), old("pctvar", 2, ["taux"]), old("pctvar", 2, ["quotidien"])] },
    [["Appliquer une évolution (coefficient multiplicateur)", ["hausse", "baisse", "quotidien", "coefficient"]], ["Taux d'évolution, évolutions successives", ["taux", "successives", "erreur", "coef-taux"]], ["Retrouver la valeur de départ", ["avant-*"]]],
    ["Hausse, baisse, coefficient multiplicateur (+ 5 % = × 1,05), × 0,8 = − 20 %, prix avant une hausse simple", "Taux d'évolution, prix avant une hausse, + 30 % puis − 30 %, salaire", "Évolutions successives, prix avant une baisse, taux, salaire"]);
  /* ---------- automatismes (autodnb) ---------- */
  own("autodnb", { 1: [old("autodnb", 1, ["fractions", "puissances"]), old("autodnb", 1, ["pythagore", "evolution"]), old("autodnb", 2, ["equation"])],
    2: [old("autodnb", 2, ["developper", "equation"]), old("autodnb", 2, ["identite"]), old("autodnb", 2, ["proba"]), old("autodnb", 1, ["evolution"])],
    3: [old("autodnb", 3, ["vitesse", "evolutions"]), old("autodnb", 3, ["image"]), old("autodnb", 3, ["fractions-puissances"]), old("autodnb", 2, ["developper"])] },
    [["Calcul numérique (fractions, puissances, a² − b²)", ["fractions", "puissances", "fractions-puissances", "identite"]], ["Calcul littéral (développer, équation, image)", ["developper", "equation", "image"]], ["Grandeurs, évolutions, probabilités, Pythagore", ["pythagore", "evolution", "evolutions", "proba", "vitesse"]]],
    ["Fractions, puissances de 10, Pythagore, évolution, équation", "Développer, équation, 102² − 98², probabilité, évolution", "Vitesse, évolutions successives, image, fractions et puissances, développer"]);

  /* =================== Calcul littéral =================== */
  reprise("distrib", { 1: [old("distrib", 1, ["double1", "double"]), old("distrib", 2, ["double2", "deuxsimples"])],
    2: [old("distrib", 2, ["double2", "trinome"]), old("distrib", 2, ["erreur"]), old("distrib", 3, ["difference", "deuxdev"]), old("distrib", 2, ["deuxsimples"])],
    3: [old("distrib", 3, ["difference", "deuxdev"]), old("distrib", 3, ["dec-deux", "troisdev"]), old("distrib", 3, ["deuxlettres"]), old("distrib", 2, ["trinome"])] },
    [["Double distributivité (a + b)(c + d)", ["double", "double1", "double2", "trinome", "deuxlettres", "dec-deux"]], ["Développer et réduire une somme ou une différence de produits", ["deuxsimples", "difference", "deuxdev", "troisdev"]]],
    ["k(a + b), −(a + b), double distributivité (x + 3)(x + 5), deux développements", "(2x − 3)(5x + 7), binôme × trinôme réduit, erreur, 3(2x + 1) − (6 − x)", "Différence de produits, décimaux, deux lettres, trois développements"]);
  reprise("factor", { 1: [old("factor", 1, ["diffcarres"]), old("factor", 1, ["maximal1"]), old("factor", 2, ["parenthese"])],
    2: [old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["lettre2", "erreur-mise"]), old("factor", 1, ["maximal1"])],
    3: [old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["parenthese"])] },
    [["Factoriser a² − b² (x² − 64, 4x² − 49, 16x² − 144)", ["diffcarres", "diffcarres2", "diffcarres-inv", "binome-identite"]], ["Facteur commun entre parenthèses ; factoriser au maximum", ["parenthese", "maximal", "maximal1", "cube"]]],
    ["Facteur commun, x² − 64, 5a + 15b, (x + 1)(…) + (x + 1)(…)", "4x² − 49, 16x² − 144, facteur commun entre parenthèses, erreurs", "Factoriser au maximum, a² − b² avec des binômes, facteur commun"]);
  own("idrem", { 1: [old("idrem", 1, ["diff"]), old("idrem", 1, ["plus", "moins", "v27-idrem-carre"]), old("idrem", 1, ["v27-idrem-trou"])],
    2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["diffcarres"])],
    3: [old("idrem", 3, ["mental"]), old("idrem", 3, ["completer", "diffcarres"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["diff2"])] },
    [["Développer (a + b)(a − b)", ["diff", "diff2", "mental"]], ["Développer un carré (a + b)², (a − b)² (double distributivité)", ["plus", "moins", "v27-idrem-carre", "deuxlettres", "coef", "erreur"]], ["Compléter une égalité ; différence de deux carrés", ["v27-idrem-trou", "completer", "diffcarres"]]],
    ["(x + 3)(x − 3), (x + 6)², aire d'un carré de côté x + 2, égalité à compléter", "(4x − 5)(4x + 5), (5x + 7)², erreur (2x + 9)² ≠ 4x² + 81, (x + 4)² − (x − 2)²", "71² et 102 × 98 mentalement, compléter, carrés à deux lettres"]);
  own("parenth", { 1: [old("parenth", 1, ["moins", "moins2"]), old("parenth", 1, ["deux"]), old("parenth", 2, ["oppose"]), old("parenth", 3, ["erreur"])],
    2: [old("parenth", 2, ["opposes", "trois"]), old("parenth", 2, ["oppose"]), old("parenth", 3, ["erreur"]), old("parenth", 1, ["deux"])],
    3: [old("parenth", 3, ["crochets", "emboite"]), old("parenth", 3, ["erreur"]), old("parenth", 2, ["opposes", "trois"]), old("parenth", 2, ["oppose"])] },
    [["Opposé d'une expression : −(3x − 7) = −3x + 7", ["oppose", "moins", "moins2"]], ["Supprimer des parenthèses précédées de − et réduire", ["deux", "trois", "opposes"]], ["Crochets, parenthèses emboîtées, erreurs de signe", ["crochets", "emboite", "erreur"]]],
    ["Opposé de 4x + 6y − 3, 6 − (4x + 5), (3x − 3) − (8x − 9), erreur", "−(4x − 7) − (8 − x) + 4x, trois parenthèses, erreur de signe", "Crochets, x − (x − (x − 5)), erreurs, sommes de parenthèses"]);
  /* ---------- équations (3e.NC.11, 12) ---------- */
  const rentable = (lv) => () => { const f = ri(40, 70) * 10 + 5, e = ri(4, 8) * 10 + 5 * ri(0, 1), c = ri(15, 30) * 10 - 1, m = ri(1, 3) * 5 + ri(0, 4), n = Math.floor(c / (e - m)) + 1; if (e <= m || c / (e - m) === Math.floor(c / (e - m))) return null;
    return V("La facture d'eau d'un jardinier s'élève à " + M(f + U("€")) + " par an. Il prévoit d'économiser " + M(e + U("€")) + " par an en installant un récupérateur d'eau de pluie. Le récupérateur coûte " + M(c + U("€")) + " à l'achat et " + M(m + U("€")) + " d'entretien chaque année. Au bout de combien d'années (nombre entier) l'installation sera-t-elle rentable ?", n, "Gain net par an : " + M(e + " - " + m + " = " + (e - m)) + " €. On veut " + M((e - m) + "n > " + c) + ", soit " + M("n > " + N(+(c / (e - m)).toFixed(2))) + " : il faut " + n + " ans.", "rentable", [GR("Gain net par an (€) ?", e - m, M(e - m) + " €.")], [TR(Math.ceil(c / e), "N'oublie pas l'entretien annuel."), TR(n - 1, "Au bout de " + (n - 1) + " ans, le gain ne couvre pas encore l'achat.")]); };
  reprise("probeq", { 2: [rentable(2)], 3: [rentable(3), old("probeq", 3, ["tarifs", "salaire"])] }, [["Problèmes de rentabilité, de tarifs (mise en équation)", ["rentable", "tarifs", "salaire"]]]);
  reprise("eq1", { 1: [old("eq1", 2, ["decimaux"]), old("eq1", 2, ["moins-paren"])], 2: [old("eq1", 2, ["carres-elimines", "carres-simples"]), old("eq1", 3, ["decparen"]), old("eq1", 2, ["moins-paren", "decimaux"])], 3: [old("eq1", 3, ["decparen", "dec-deuxparen"]), old("eq1", 3, ["paren3"]), old("eq1", 3, ["carres-deux"]), old("eq1", 2, ["carres-elimines"])] },
    [["Équations à parenthèses et décimaux (5(7 − 2,2x) = 9 − 6x)", ["decparen", "dec-deuxparen", "paren3", "moins-paren"]], ["Équations où les x² s'éliminent", ["carres-elimines", "carres-simples", "carres-deux"]]],
    ["4x − 8 = 7x + 4, x + 9 = 5, 7x = 5, décimaux, −(…)", "Les x² s'éliminent, 5(7 − 2,2x) = 9 − 6x, parenthèses précédées de −", "Parenthèses et décimaux des deux côtés, (x + 2)² = x(x + 1), x² qui s'éliminent"]);
  const eqOwn = (id, T) => { const P = {}; for (const lv of [1, 2, 3]) P[lv] = T[lv].map((cs) => old(id, lv, cs)); return P; };
  own("eq2", eqOwn("eq2", { 1: [["deux-facteurs", "a-moins-x"], ["x-facteur"], ["carre-nul1", "facteur-frac"], ["construire1"]], 2: [["trois-facteurs", "facteur-positif"], ["carre-nul", "difference-carres"], ["erreur", "ramener-x"], ["construire-eq"]], 3: [["trois-mix", "carre-ramener"], ["pas-zero"], ["simplifier-interdit"], ["construire"]] }),
    TECH.eq2 || [], COMPS.eq2);
  own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus"]), old("eq2fact", 1, ["direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"])],
    2: [old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["methode"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 1, ["direct-frac"])],
    3: [old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["facteur-commun"]), old("eq2fact", 3, ["carres-egaux"]), old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 2, ["evidence-frac"])] },
    [["Équations x² = a (et (x − 3)² = 25)", ["direct", "direct-plus", "direct-frac", "carre-egal", "frac-coef"]], ["Factoriser pour se ramener à un produit nul", ["evidence", "evidence-frac", "facteur-commun"]], ["Différence de deux carrés = 0 ; choisir la méthode", ["diffcarres1", "carres-egaux", "methode"]]],
    ["x² = 49, x² + 1 = −24 (aucune solution), 4x² = 1, y² = 2y, x² − 36 = 0", "(x − 3)² = 25, 14t² + 35t = 0, choisir la méthode, x² − 36 = 0", "(x² − 58)/3 = 2, facteur commun, (5x − 13)² = (3x − 11)², (x − 3)² = 25"]);

  /* =================== Organisation et gestion de données, fonctions =================== */
  /* ---------- diagr → histogrammes (3e.DP.01) ---------- */
  const HIST = [["l'âge auquel des personnes ont trouvé leur premier emploi", "Âge (ans)", 18, 4, "personnes"], ["la taille des élèves d'un collège", "Taille (cm)", 140, 10, "élèves"], ["la durée du trajet domicile–collège", "Durée (min)", 0, 10, "élèves"], ["la masse des pommes d'une récolte", "Masse (g)", 100, 20, "pommes"]];
  const histo = (lv) => () => { const [obj, col, a0, w, who] = pk(HIST), k = 5, st = lv === 1 ? 10 : 5, E = Array.from({ length: k }, () => ri(2, 30) * st), tot = E.reduce((a, b) => a + b, 0);
    const cls = (i) => "[" + (a0 + i * w) + " \\,;\\, " + (a0 + (i + 1) * w) + "[";
    const t = pk(lv === 1 ? [0, 1, 4] : lv === 2 ? [0, 2, 3, 4] : [2, 3, 5]), miss = t === 4 ? ri(0, k - 1) : -1;
    const tab = M("\\begin{array}{c|c} \\text{" + col + "} & \\text{Effectif} \\\\ \\hline " + E.map((e, i) => cls(i) + " & " + (i === miss ? "?" : e)).join(" \\\\ ") + " \\end{array}"); /* tableau en colonnes : lisible à 360 px */
    const pre = "Une enquête porte sur " + obj + ". Les résultats (classes de même amplitude, représentés par un histogramme) sont dans ce tableau :<br>" + tab + "<br>";
    const j = ri(1, k - 2), b = a0 + j * w;
    if (t === 0) { const v = E.slice(j).reduce((a, x) => a + x, 0); return V(pre + "Combien de " + who + " ont une valeur supérieure ou égale à " + b + " ?", v, "On additionne les effectifs des classes à partir de " + b + " : " + M(E.slice(j).join(" + ") + " = " + v) + ".", "histo-aumoins", [], [TR(E[j], "Il faut toutes les classes à partir de " + b + "."), TR(tot - v, "C'est le nombre de valeurs inférieures à " + b + ".")]); }
    if (t === 1) { const v = E.slice(0, j).reduce((a, x) => a + x, 0); return V(pre + "Combien de " + who + " ont une valeur strictement inférieure à " + b + " ?", v, "Classes avant " + b + " : " + M(E.slice(0, j).join(" + ") + " = " + v) + ".", "histo-moins", [], [TR(v + E[j], "La classe " + cls(j).replace(/\\,/g, "") + " commence à " + b + " : elle n'est pas comptée.")]); }
    if (t === 2) { const i = ri(0, k - 1), f = (E[i] / tot) * 100; return VR(pre + "Quelle est la fréquence de la classe " + M(cls(i)) + ", en % arrondi au dixième ? (donne seulement le nombre)", +f.toFixed(1), 0.1, "Effectif total " + M(N(tot)) + " ; " + M(Fr(E[i], N(tot)) + " \\approx " + N(+(E[i] / tot).toFixed(4))) + ", soit environ " + M(N(+f.toFixed(1)) + "\\,\\%") + ".", "histo-freq", [GR("Effectif total ?", tot, M(N(tot)) + ".")], [TR(E[i], "C'est l'effectif ; la fréquence est effectif ÷ total.")]); }
    if (t === 3) { const i = ri(0, k - 1); let jj = ri(0, k - 1); if (jj === i || E[i] === E[jj]) return null; const s = st; return V(pre + "Dans l'histogramme, le rectangle de la classe " + M(cls(i)) + " a une hauteur de " + M(N(E[i] / s) + U("cm")) + ". Quelle est la hauteur du rectangle de la classe " + M(cls(jj)) + " (en cm) ?", r6(E[jj] / s), "Les classes ont la même amplitude : les hauteurs sont proportionnelles aux effectifs. " + M(N(E[i] / s)) + " cm pour " + E[i] + ", donc 1 cm pour " + s + " ; " + M(E[jj] + " \\div " + s + " = " + N(r6(E[jj] / s))) + " cm.", "histo-hauteur", [GR("Effectif représenté par 1 cm ?", s, s + ".")], [TR(E[jj], "On demande une hauteur en cm, pas un effectif.")]); }
    if (t === 4) return SO(() => V(pre + "L'effectif de la classe " + M(cls(miss)) + " a été effacé. L'effectif total est " + M(N(tot)) + ". Quel est l'effectif manquant ?", E[miss], M(N(tot) + " - (" + E.filter((_, i) => i !== miss).join(" + ") + ") = " + E[miss]) + ".", "histo-manquant", [], [TR(tot, "On demande l'effectif de la classe effacée.")]))();
    const v = E.slice(j).reduce((a, x) => a + x, 0), f = (v / tot) * 100; return VR(pre + "Quel pourcentage des " + who + " ont une valeur d'au moins " + b + " ? (en %, arrondi au dixième ; donne seulement le nombre)", +f.toFixed(1), 0.1, "Effectif : " + M(E.slice(j).join(" + ") + " = " + v) + " sur " + M(N(tot)) + " ; " + M(Fr(v, N(tot)) + " \\approx " + N(+(v / tot).toFixed(4))) + ", soit environ " + M(N(+f.toFixed(1)) + "\\,\\%") + ".", "histo-pct", [GR("Effectif concerné ?", v, M(v) + ".")], [TR(v, "C'est l'effectif ; on demande un pourcentage.")]); };
  reprise("diagr", { 1: [histo(1)], 2: [histo(2), histo(2)], 3: [histo(3), histo(3)] }, [["Histogramme (classes de même amplitude) : lire, compléter, fréquences", ["histo-*"]]],
    ["Moyenne, diagramme circulaire, histogramme : effectifs au moins / moins que", "Moyenne à compléter, histogramme : fréquence, hauteur des rectangles, effectif manquant", "Histogramme : fréquences, hauteurs, pourcentage « au moins » ; moyenne"]);
  /* ---------- quartiles → étendue et médiane (3e.DP.02) ---------- */
  reprise("quartiles", { 1: [old("quartiles", 1, ["etendue"])], 2: [old("quartiles", 1, ["etendue", "temperature"]), old("quartiles", 2, ["mediane-sens"])], 3: [old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 1, ["etendue", "temperature"])] },
    [["Étendue d'une série (3e)", ["etendue", "temperature", "max"]]], ["Médiane, étendue d'une série brute", "Médiane d'un tableau, étendue, températures, interpréter", "Médiane d'un tableau d'effectifs, ajout d'une valeur, étendue"]);
  /* ---------- proba (3e.DP.04, 05 : une ou deux épreuves (tableau à double entrée), stabilisation des fréquences) ---------- */
  const enfants = () => { const t = pk([0, 1, 2]);
    if (t === 0) return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient deux garçons ? (fraction)", 0.25, "Issues équiprobables (aîné, cadet) : GG, GF, FG, FF. Une seule est favorable : " + M(Fr(1, 4)) + ".", "deux-enfants", [GR("Nombre d'issues ?", 4, "4.")], [TR(1 / 3, "GF et FG sont deux issues différentes."), TR(0.5, "Il faut deux garçons.")]);
    if (t === 1) return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient au moins une fille ? (fraction)", 0.75, "C'est l'événement contraire de « deux garçons » : " + M("1 - " + Fr(1, 4) + " = " + Fr(3, 4)) + ".", "deux-enfants", [GR("Probabilité de deux garçons ?", 0.25, M(Fr(1, 4)) + ".")], [TR(0.5, "Compte les issues GF, FG, FF."), TR(0.25, "C'est la probabilité de deux filles.")]);
    return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient un garçon et une fille ? (fraction)", 0.5, "Issues GG, GF, FG, FF : GF et FG sont favorables, " + M(Fr(2, 4) + " = " + Fr(1, 2)) + ".", "deux-enfants", [], [TR(0.25, "GF et FG sont deux issues différentes."), TR(1 / 3, "Les 4 issues sont équiprobables.")]); };
  const urne2 = (lv) => () => { const a = ri(1, 3), b = ri(1, 3), c = pk(["bleue", "rouge", "verte"]), d = pk(["violette", "jaune", "blanche"]), n = a + b, t = pk([0, 1]);
    const fav = t ? 2 * a * b : b * b; return VF("Une urne contient " + a + " boule" + (a > 1 ? "s " + c + "s" : " " + c) + " et " + b + " boule" + (b > 1 ? "s " + d + "s" : " " + d) + ". On tire une boule, on note sa couleur, on la remet, puis on en tire une seconde. Quelle est la probabilité de tirer " + (t ? "deux boules de couleurs différentes" : "deux boules " + d + "s") + " ? (fraction ; aide : tableau à double entrée)", fav / (n * n), "Le tableau à double entrée a " + M(n + " \\times " + n + " = " + n * n) + " cases équiprobables ; " + fav + " sont favorables : " + M(FrS(fav, n * n)) + ".", "urne-remise", [GR("Nombre de cases du tableau ?", n * n, M(n * n) + ".")], [TR(b / n, "Il y a deux tirages."), TR((2 * b) / n, "Les probabilités ne s'additionnent pas ici.")]); };
  const stab = (lv) => () => { const t = lv === 1 ? 0 : pk([0, 1, 2]);
    if (t === 0) { const n = pk([1000, 10000, 5000]), k = Math.round((n / 6) * (1 + (R.rand() - 0.5) * 0.06)); return choose("On lance un dé équilibré " + N(n).replace(/\\,/g, " ") + " fois ; la face 6 sort " + D(k) + " fois. De quel nombre la fréquence d'apparition du 6 est-elle proche ?", sh([[M(Fr(1, 6)) + " (la probabilité d'obtenir 6)", true], [M(Fr(1, 2)), false, "Il y a 6 faces équiprobables."], [M("0{,}6"), false, "Ce n'est pas 6 dixièmes."]]), "Fréquence " + M(Fr(D(k).replace(/ /g, "\\,"), N(n)) + " \\approx " + N(+(k / n).toFixed(3))) + " : pour un grand nombre de lancers, elle se stabilise autour de la probabilité " + M(Fr(1, 6) + " \\approx 0{,}167") + ".", "freq-stab"); }
    if (t === 1) { const n = pk([20, 50]), k = Math.round(n * pk([0.3, 0.4, 0.06])); return choose("Sur " + n + " lancers d'un dé équilibré, Noé obtient " + k + " fois le 6. Que peut-on dire ?", sh([["Rien d'anormal : sur peu de lancers, la fréquence peut s'éloigner de la probabilité", true], ["Le dé est forcément truqué", false, "Avec peu de lancers, la fréquence varie beaucoup."], ["La probabilité d'obtenir 6 vaut " + D(r6(k / n)), false, "Une fréquence n'est pas la probabilité."]]), "La fréquence " + M(Fr(k, n)) + " varie d'une série à l'autre ; elle ne se stabilise autour de " + M(Fr(1, 6)) + " que pour un grand nombre de lancers.", "freq-stab"); }
    const p = pk([0.25, 0.4, 0.15, 0.3]), n = pk([2000, 5000, 10000]); return V("Une simulation de " + D(n) + " tirages donne une fréquence qui se stabilise autour de " + D(p) + " pour l'événement « gagner ». Environ combien de parties gagnantes peut-on prévoir sur " + D(n * 2) + " parties ?", r6(p * n * 2), "La fréquence se stabilise autour de la probabilité " + D(p) + " : " + M(N(p) + " \\times " + N(n * 2) + " = " + N(r6(p * n * 2))) + ".", "freq-prevoir", [], [TR(r6(p * n), "On demande pour " + D(n * 2) + " parties.")]); };
  reprise("proba", { 1: [stab(1), old("proba", 2, ["remise"])], 2: [enfants, urne2(2), stab(2), old("proba", 2, ["somme", "produit"])], 3: [old("proba", 3, ["au-moins-de2", "au-moins-pieces3"]), old("proba", 3, ["meme-couleur"]), enfants, urne2(3), stab(3)] },
    [["Deux épreuves : tableau à double entrée, au moins un", ["deux-enfants", "urne-remise", "remise", "somme", "produit", "au-moins-*", "meme-couleur", "pieces"]], ["Fréquences et probabilités (stabilisation)", ["freq-stab", "freq-prevoir"]]],
    ["Probabilité à une épreuve, contraire, fréquence et probabilité, tirage avec remise", "Deux enfants, urne avec remise (tableau), somme de deux dés, fréquences", "Au moins un 6 en deux lancers, même couleur, deux enfants, simulation"]);
  own("proba2", { 1: [old("proba2", 1, ["contraire"]), old("proba2", 1, ["contraire-sac"]), old("proba2", 1, ["loi"]), old("proba2", 2, ["deux-chemins"]), enfants, old("proba2", 3, ["cartes"])],
    2: [old("proba2", 2, ["independantes"]), old("proba2", 2, ["deux-chemins"]), old("proba2", 2, ["sans-remise"]), old("proba2", 1, ["loi"]), urne2(2), old("proba2", 3, ["cartes"])],
    3: [old("proba2", 3, ["cartes"]), old("proba2", 2, ["sans-remise"]), old("proba2", 2, ["independantes"]), urne2(3), old("proba2", 1, ["contraire-sac"])] },
    [["Événement contraire, somme des probabilités", ["contraire", "contraire-sac", "loi"]], ["Deux épreuves (tableau à double entrée)", ["independantes", "deux-chemins", "sans-remise", "urne-remise", "deux-enfants"]], ["Dénombrer des issues (jeu de cartes)", ["cartes"]]],
    ["Contraire, loi d'une roue, deux tirages avec remise, deux enfants", "Dé puis pièce, avec et sans remise, urne (tableau)", "Jeu de 32 cartes, sans remise, deux épreuves, contraire"]);
  /* ---------- fonctions (3e.PF.01–13) ---------- */
  const notation = (lv) => () => { const g = pk(["f", "g", "h"]), a = ri(-6, 9) || 3, b = ri(-20, 30) || 15, t = pk([0, 1]), A = M(a), B = M(b), G = M(g);
    const opts = t === 0 ? [[B + " est l'image de " + A + " par " + G, true], [A + " est l'image de " + B + " par " + G, false, "L'image est le résultat, à droite du signe égal."], [B + " est un antécédent de " + A + " par " + G, false, "Un antécédent est le nombre entre parenthèses."]]
      : [[A + " est un antécédent de " + B + " par " + G, true], [B + " est un antécédent de " + A + " par " + G, false, "Un antécédent est le nombre entre parenthèses."], [A + " est l'image de " + B + " par " + G, false, "L'image est le résultat, à droite du signe égal."]];
    return choose("L'égalité " + M(g + "(" + a + ") = " + b) + " signifie :", sh(opts), M(g + "(" + a + ") = " + b) + " : " + B + " est l'image de " + A + ", et " + A + " est un antécédent de " + B + ".", "notation"); };
  const antEq = (lv) => () => { const a = pk([-3, -2, 2, 3, 4, 5, -4, 6]), b = ri(-9, 9), y = ri(-12, 15); if ((y - b) % a === 0 && lv === 3) return null; if (lv < 3 && (y - b) % a !== 0) return null;
    return VF("Détermine par le calcul l'antécédent de " + M(y) + " par la fonction " + M("f") + " définie par " + M("f(x) = " + a + "x " + (b < 0 ? "- " + -b : "+ " + b)) + "." + (lv === 3 ? " (fraction irréductible)" : ""), (y - b) / a, "On résout " + M(a + "x " + (b < 0 ? "- " + -b : "+ " + b) + " = " + y) + " : " + M(a + "x = " + (y - b)) + ", donc " + M("x = " + FrS(y - b, a)) + ".", "antecedent-eq", [GR("Valeur de " + a + "x ?", y - b, M(y - b) + ".")], [TR(a * y + b, "C'est l'image de " + y + " ; on cherche le nombre dont l'image est " + y + "."), TR((y + b) / a, "Attention au signe en passant " + b + " de l'autre côté.")]); };
  const antProd = () => { const p = ri(-6, 6), q = ri(-9, 9), a = pk([1, 2, 3]); if (p === q || !a) return null; const r1 = p, r2 = q;
    return QSet("Détermine les antécédents de 0 par la fonction " + M("g") + " définie par " + M("g(x) = (" + (a === 1 ? "" : a) + "x " + (a * p < 0 ? "+ " + -a * p : "- " + a * p) + ")(x " + (q < 0 ? "+ " + -q : "- " + q) + ")") + ". Donne les solutions séparées par « ; ».", [r1, r2], "On résout " + M("g(x) = 0") + " : un produit est nul si l'un de ses facteurs est nul : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".", { ctx: "antecedents-produit", traps: [] }); };
  const aireFn = (lv) => () => { const P = pk([20, 24, 30, 36, 40]), h = P / 2, x = ri(2, h - 2);
    if (lv === 1) return QE("Un rectangle a un périmètre de " + M(P + U("cm")) + " et un côté de longueur " + M("x") + " (en cm). Exprime son aire " + M("A(x)") + " en fonction de " + M("x") + ".", "x*(" + h + "-x)", "L'autre côté mesure " + M(h + " - x") + " (demi-périmètre " + h + ") : " + M("A(x) = x(" + h + " - x)") + ".", "aire-fonction");
    return V("Un rectangle a un périmètre de " + M(P + U("cm")) + ". On note " + M("x") + " la longueur d'un côté et " + M("A(x)") + " son aire. Calcule " + M("A(" + x + ")") + " (en cm²).", x * (h - x), "L'autre côté mesure " + M(h + " - " + x + " = " + (h - x)) + " : " + M("A(" + x + ") = " + x + " \\times " + (h - x) + " = " + x * (h - x)) + ".", "aire-fonction", [GR("Longueur de l'autre côté ?", h - x, M(h - x) + ".")], [TR(x * (P - x), "Le demi-périmètre est " + h + ".")]); };
  own("fimg", { 1: [old("fimg", 1, ["image-poly"]), old("fimg", 1, ["lire-image"]), old("fimg", 1, ["preimage-aff"]), notation(1), antEq(1)],
    2: [old("fimg", 2, ["lire-preimages"]), old("fimg", 2, ["preimage-carre"]), old("fimg", 2, ["erreur"]), antEq(2), antProd, notation(2)],
    3: [antProd, antEq(3), aireFn(3), old("fimg", 3, ["parametre"]), old("fimg", 2, ["lire-preimages"]), old("fimg", 1, ["ordonnee-origine"])] },
    [["Notations et vocabulaire (image, antécédent) ; calculer une image", ["notation", "image-poly", "ordonnee-origine", "erreur", "parametre", "aire-fonction"]], ["Lire une image ou des antécédents sur une courbe", ["lire-image", "lire-preimages"]], ["Antécédent par le calcul (équation, produit nul)", ["preimage-aff", "antecedent-eq", "antecedents-produit", "preimage-carre"]]],
    ["g(3) = 15 : image et antécédent, image par le calcul, lecture graphique, antécédent de 10 par f(x) = −3x − 4", "Antécédents lus sur une courbe, antécédents de 22 par x² − 3, antécédents de 0 par (3x + 6)(x − 9)", "Antécédent fractionnaire, produit nul, aire d'un rectangle de périmètre 30 cm, f(x) = ax²"]);
  const allure = () => { const a = pk([1, -1]), b = pk([1, -1]);
    return choose("La droite qui représente une fonction affine " + M("f(x) = ax + b") + " " + (a > 0 ? "monte" : "descend") + " de gauche à droite et coupe l'axe des ordonnées " + (b > 0 ? "au-dessus" : "au-dessous") + " de l'origine. Que peut-on dire de " + M("a") + " et " + M("b") + " ?", [[M("a > 0") + " et " + M("b > 0"), a > 0 && b > 0], [M("a > 0") + " et " + M("b < 0"), a > 0 && b < 0], [M("a < 0") + " et " + M("b > 0"), a < 0 && b > 0], [M("a < 0") + " et " + M("b < 0"), a < 0 && b < 0]], "Le signe de " + M("a") + " (coefficient directeur) se lit au sens de la droite ; " + M("b") + " (ordonnée à l'origine) est l'ordonnée du point d'intersection avec l'axe des ordonnées.", "allure"); };
  own("affine", { 1: [old("affine", 1, ["image"]), old("affine", 1, ["image-lue", "b-lu"]), old("affine", 1, ["taxi", "velo"]), allure, old("affine", 1, ["pente"])],
    2: [old("affine", 2, ["antecedent"]), old("affine", 2, ["expression"]), old("affine", 2, ["expression-lue", "graphe"]), allure, old("affine", 1, ["pente"])],
    3: [old("affine", 3, ["parallele"]), old("affine", 3, ["expression-fraction"]), old("affine", 3, ["forfaits", "temperature"]), old("affine", 2, ["pente-fraction"])] },
    [["Image, antécédent par une fonction affine", ["image", "antecedent", "taxi", "velo", "forfaits", "temperature"]], ["Lire une fonction affine sur sa droite (signes de a et b, ordonnée à l'origine)", ["image-lue", "b-lu", "allure", "expression-lue", "graphe", "pente-fraction", "expression-fraction"]], ["Déterminer l'expression d'une fonction affine", ["expression", "pente", "parallele"]]],
    ["Image, lecture sur la droite, location, signes de a et b", "Antécédent, expression à partir de deux images, lecture graphique, signes", "Droites parallèles, lecture fine, comparer deux forfaits, Celsius → Fahrenheit"]);
  const linea = (lv) => () => { const a = pk([1.5, 2.5, 3, 4, 0.8, 1.2]), x = pk([2, 4, 5]), k = pk([3, 2, 5, 1.5]), y = r6(a * x);
    return V("Une fonction linéaire " + M("f") + " vérifie " + M("f(" + x + ") = " + N(y)) + ". Sans calculer son coefficient, calcule " + M("f(" + N(r6(k * x)) + ")") + ".", r6(k * y), M(N(r6(k * x))) + " = " + M(N(k) + " \\times " + x) + ", donc " + M("f(" + N(r6(k * x)) + ") = " + N(k) + " \\times " + N(y) + " = " + N(r6(k * y))) + " (linéarité).", "linearite", [], [TR(r6(y + r6(k * x) - x), "Une fonction linéaire multiplie, elle n'ajoute pas.")]); };
  own("linfn", { 1: [old("linfn", 1, ["coef", "image"]), old("linfn", 1, ["antecedent"]), old("linfn", 2, ["contexte-*"]), linea(1)],
    2: [old("linfn", 2, ["point"]), old("linfn", 2, ["contexte-*"]), old("linfn", 2, ["pourcentage-*"]), linea(2)],
    3: [old("linfn", 3, ["composition"]), old("linfn", 3, ["intersection"]), old("linfn", 3, ["somme-images"]), old("linfn", 2, ["point"])] },
    [["Image, antécédent, coefficient d'une fonction linéaire", ["coef", "image", "antecedent", "point"]], ["Modéliser (proportionnalité, pourcentages)", ["contexte-*", "pourcentage-*", "composition"]], ["Propriétés : linéarité, intersection avec une droite", ["linearite", "somme-images", "intersection"]]],
    ["Coefficient, image, antécédent, d(x) = 5x, linéarité", "Droite passant par un point, proportionnalité, + 5 % = × 1,05, linéarité", "Évolutions successives, intersection avec une fonction affine, f(3) + f(5)"]);
  const phen = () => { const h0 = pk([20, 24, 30, 15]), r = pk([1.5, 2, 2.5, 3]), t = ri(2, Math.floor(h0 / r) - 1);
    return V("Une bougie mesure " + M(h0 + U("cm")) + ". En brûlant, elle diminue de " + M(N(r) + U("cm")) + " par heure. Quelle est sa hauteur (en cm) au bout de " + t + " h ?", r6(h0 - r * t), "Fonction affine " + M("h(t) = " + h0 + " - " + N(r) + "t") + " : " + M("h(" + t + ") = " + h0 + " - " + N(r) + " \\times " + t + " = " + N(r6(h0 - r * t))) + " cm.", "bougie", [], [TR(r6(r * t), "C'est la longueur brûlée, pas la hauteur restante.")]); };
  own("modaff", { 1: [old("modaff", 1, ["musique", "forfait", "piscine", "taxi"]), old("modaff", 1, ["cartes", "velos"]), phen, old("modaff", 2, ["abonnement"])],
    2: [old("modaff", 2, ["abonnement", "location"]), old("modaff", 2, ["expr-seance", "expr-km"]), old("modaff", 3, ["bougie"]), old("modaff", 1, ["musique", "forfait"])],
    3: [old("modaff", 3, ["bougie", "reservoir"]), old("modaff", 3, ["benefice"]), old("modaff", 2, ["expr-km", "expr-seance"]), old("modaff", 2, ["location"])] },
    [["Calculer avec un tarif (part fixe + prix unitaire)", ["musique", "taxi", "forfait", "piscine"]], ["Écrire la fonction (expression, à partir de deux valeurs)", ["expr-*", "cartes", "velos"]], ["Comparer deux offres, seuil de rentabilité", ["abonnement", "location", "benefice"]], ["Phénomène continu (bougie, réservoir)", ["bougie", "reservoir"]]],
    ["Tarif avec part fixe, deux valeurs → tarif, bougie, abonnement", "Comparer deux offres, écrire C(x), bougie, réservoir", "Bougie, réservoir, bénéfice, comparer, écrire C(x)"]);
  own("tabval", { 1: [old("tabval", 1, ["affine", "carre"]), old("tabval", 1, ["lire-image", "lire-antecedent"]), old("tabval", 1, ["tableau"])],
    2: [old("tabval", 2, ["second-degre", "location"]), old("tabval", 2, ["antecedent"]), old("tabval", 2, ["deux-antecedents", "tableau-lu"]), old("tabval", 1, ["tableau"])],
    3: [old("tabval", 3, ["produit"]), old("tabval", 3, ["prolonger", "antecedent-hors"]), old("tabval", 3, ["pente", "ordonnee"]), old("tabval", 2, ["antecedent"])] },
    [["Calculer des images pour compléter un tableau de valeurs", ["affine", "carre", "second-degre", "location", "produit"]], ["Passer du graphique au tableau (lire images et antécédents)", ["lire-image", "lire-antecedent", "deux-antecedents", "tableau-lu", "prolonger", "antecedent-hors"]], ["Antécédent par le calcul ; fonction affine à partir d'un tableau", ["tableau", "antecedent", "pente", "ordonnee"]]],
    ["Images (x + 8, x² − 3), lecture graphique, tableau d'une fonction affine", "2x² + x, location, antécédent par le calcul, lecture de deux antécédents", "(x − 2)(x + 3), prolonger une droite, a et b à partir d'un tableau, antécédent"]);
  reprise("lectgraph", { 1: [old("lectgraph", 1, ["lire-image", "lire-antecedent"]), old("lectgraph", 1, ["ordonnee"])], 2: [old("lectgraph", 1, ["lire-image", "lire-antecedent"]), old("lectgraph", 2, ["valeur-max", "valeur-min"]), old("lectgraph", 2, ["nb-solutions"])], 3: [old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 2, ["nb-solutions", "max-intervalle", "min-intervalle"]), old("lectgraph", 1, ["nb-zeros", "zero"])] },
    [["Images et antécédents lus sur une courbe (notation f(x))", ["lire-image", "lire-antecedent", "ordonnee", "nb-solutions", "nb-zeros", "zero", "f-egal-g"]], ["Maximum, minimum d'une fonction sur un graphique", ["valeur-max", "valeur-min", "max-intervalle", "min-intervalle"]]],
    ["Graphiques de grandeurs, lire f(2), lire un antécédent", "Lire des images et des antécédents, maximum, nombre de solutions de f(x) = k", "Résoudre f(x) = g(x) graphiquement, antécédents de 0, maximum sur un intervalle"]);
  own("ratio", { 1: [old("ratio", 1, ["recette"]), old("ratio", 1, ["partage"]), old("ratio", 1, ["simplifier"]), old("ratio", 2, ["partconnue"])],
    2: [old("ratio", 2, ["partconnue"]), old("ratio", 2, ["ages"]), old("ratio", 2, ["trois"]), old("ratio", 1, ["simplifier"]), old("ratio", 1, ["recette"])],
    3: [old("ratio", 3, ["ecart"]), old("ratio", 3, ["melange"]), old("ratio", 3, ["fraction"]), old("ratio", 2, ["trois"])] },
    [["Écrire, simplifier un ratio ; recette", ["simplifier", "recette", "melange"]], ["Partager selon un ratio (deux ou trois parts)", ["partage", "trois", "ages"]], ["Une part, un écart ou une fraction connus", ["partconnue", "ecart", "fraction"]]],
    ["Recette, partager 210 € selon 2 : 5, simplifier 12 : 42, une part connue", "Une part connue, gain partagé, trois parts, ratio simplifié", "Écart entre deux parts, mélange de peinture, fraction d'un total, trois parts"]);
  /* ---------- prop, gquot, ucomp : grandeurs (3e.PF.03, GM.03–05) ---------- */
  const propGeo = () => { const t = pk([0, 1, 2]);
    if (t === 0) return choose("Le périmètre d'un cercle est-il proportionnel à son rayon ?", [["Oui : " + M("P = 2\\pi r") + ", coefficient " + M("2\\pi"), true], ["Non, car " + M("\\pi") + " n'est pas un nombre décimal", false, "Le coefficient peut être un nombre quelconque."], ["Non : quand le rayon double, le périmètre quadruple", false, "C'est l'aire qui est multipliée par 4."]], "Le périmètre se calcule en multipliant le rayon par " + M("2\\pi") + " : c'est une situation de proportionnalité.", "prop-geo");
    if (t === 1) return choose("L'aire d'un carré est-elle proportionnelle à la longueur de son côté ?", [["Non : quand le côté double, l'aire est multipliée par 4", true], ["Oui, coefficient 4", false, "4 est le coefficient du périmètre, pas de l'aire."], ["Oui, coefficient 2", false, "Teste : côté 1 → aire 1 ; côté 2 → aire 4."]], "Côté 1 → aire 1 ; côté 2 → aire 4 : on ne multiplie pas par un même nombre. L'aire n'est pas proportionnelle au côté (le périmètre, si).", "prop-geo");
    const r = ri(2, 9), k = pk([2, 3, 4]); return V("Le périmètre d'un cercle de rayon " + M(r + U("cm")) + " vaut environ " + M(N(r6(2 * Math.PI * r).toFixed(1)) + U("cm")) + ". Sans calculatrice, quel est le périmètre (au dixième) d'un cercle de rayon " + M(r * k + U("cm")) + " ?", +(2 * Math.PI * r).toFixed(1) * k, "Le périmètre est proportionnel au rayon : le rayon est multiplié par " + k + ", le périmètre aussi : " + M(N(+(2 * Math.PI * r).toFixed(1)) + " \\times " + k + " = " + N(r6(+(2 * Math.PI * r).toFixed(1) * k))) + " cm.", "prop-geo", [], [TR(+(2 * Math.PI * r).toFixed(1) * k * k, "Le périmètre est proportionnel au rayon (pas comme l'aire).")]); };
  reprise("prop", { 2: [propGeo], 3: [propGeo] }, [["Proportionnalité en géométrie (périmètre, aire)", ["prop-geo"]]]);
  const debit1 = (lv) => () => { const t = lv === 1 ? 0 : 1;
    if (t === 0) { const d = pk([12, 15, 18, 8, 25]), m = ri(3, 9); return V("Un robinet a un débit de " + M(d + U("L/min")) + ". Combien de litres coulent en " + m + " minutes ?", d * m, M(d + " \\times " + m + " = " + d * m) + " L.", "debit-simple", [], [TR(r6(d / m), "Volume = débit × durée.")]); }
    const d = pk([328, 250, 410, 180]), m = pk([2, 3, 5]); return V("Le débit moyen d'un fleuve est de " + M(d + U("m³/s")) + ". Combien de litres d'eau passent en " + m + " min ? (donne la valeur exacte)", d * m * 60 * 1000, m + " min = " + m * 60 + " s ; " + M(d + " \\times " + m * 60 + " = " + N(d * m * 60)) + " m³, et 1 m³ = 1 000 L : " + M(N(d * m * 60 * 1000)) + " L.", "debit-fleuve", [GR("Volume en m³ ?", d * m * 60, M(N(d * m * 60)) + " m³.")], [TR(d * m * 60, "Convertis les m³ en litres."), TR(d * m * 1000, "Convertis les minutes en secondes.")]); };
  own("gquot", { 1: [old("gquot", 1, ["argent", "cuivre", "plomb", "verre", "alu", "fer", "or"]), old("gquot", 1, ["essence", "huile", "lait", "miel"]), old("gquot", 2, ["sable", "neige", "pierre", "sapin"]), old("gquot", 1, ["fer-obj", "or-obj", "argent-obj", "cuivre-obj", "verre-obj", "plomb-obj", "alu-obj"]), debit1(1)],
    2: [old("gquot", 2, ["fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou"]), old("gquot", 2, ["sable", "neige", "pierre", "sapin"]), old("gquot", 2, ["chambre", "classe", "musique", "estim-air"]), old("gquot", 2, ["erreur"]), debit1(2), debit1(1)],
    3: [old("gquot", 3, ["cuve", "aquarium", "piscine"]), old("gquot", 3, ["arrosoir", "bouteille", "fontaine"]), old("gquot", 3, ["jardin", "douche", "cuisine"]), debit1(2), old("gquot", 2, ["fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou"])] },
    [["Masse volumique : calculer ρ, m ou V", ["argent", "cuivre", "plomb", "verre", "alu", "fer", "or", "essence", "huile", "lait", "miel", "fer-obj", "or-obj", "argent-obj", "cuivre-obj", "verre-obj", "plomb-obj", "alu-obj", "fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou", "erreur"]], ["Conversions d'unités composées (kg/m³, g/cm³, t, m³)", ["sable", "neige", "pierre", "sapin", "chambre", "classe", "musique", "estim-air", "debit-fleuve"]], ["Débit : volume, durée (L/min, m³)", ["debit-simple", "cuve", "aquarium", "piscine", "arrosoir", "bouteille", "fontaine", "jardin", "douche", "cuisine"]]],
    ["Masse volumique d'un métal, masse d'un liquide, volume d'un objet, débit d'un robinet", "Bijoux (g/cm³ ↔ kg/m³), sable en t/m³, masse de l'air d'une salle, débit d'un fleuve en L", "Remplir une cuve, débit en L/min, durées en min et s, fleuve"]);
  const reaction = () => { const v = pk([50, 80, 90, 110, 130]), t = pk([1, 2]);
    return VR("Un conducteur met " + t + " s avant de commencer à freiner quand il voit un obstacle. Quelle distance parcourt-il pendant ce temps s'il roule à " + M(v + U("km/h")) + " ? (en m, au dixième)", +((v / 3.6) * t).toFixed(1), 0.1, M(v + U("km/h")) + " = " + M(N(v * 1000) + U("m") + " \\div 3\\,600" + U("s") + " \\approx " + N(+(v / 3.6).toFixed(2)) + U("m/s")) + " ; en " + t + " s : environ " + M(N(+((v / 3.6) * t).toFixed(1))) + " m.", "reaction", [GR("Vitesse en m/s (au centième) ?", +(v / 3.6).toFixed(2), M(N(+(v / 3.6).toFixed(2))) + ".", 0.01)], [TR(v * t, "Convertis d'abord les km/h en m/s.")]); };
  reprise("ucomp", { 2: [reaction], 3: [reaction] }, [["Distance parcourue (km/h → m/s)", ["reaction"]]]);
  reprise("valnum"); reprise("pow9"); reprise("relrep"); reprise("pct"); reprise("sci"); reprise("pyth"); reprise("reduire"); reprise("echelle"); reprise("statfreq"); reprise("progcalc"); reprise("structexpr"); reprise("cos4e"); reprise("thales4e"); reprise("fracadd");
  reprise("automat", { 3: [old("automat", 3, ["hausse", "baisse"]), old("automat", 3, ["difcarres"])] }, [["Pourcentages d'évolution, a² − b² en calcul mental", ["hausse", "baisse", "difcarres"]]]);
  const fnAire = () => { const P = pk([20, 24, 30, 36]), h = P / 2; return QE("Complète : l'aire d'un rectangle de périmètre " + M(P + U("cm")) + " dont un côté a pour longueur " + M("x") + " est donnée par " + M("A(x) = \\ldots") + ". Écris " + M("A(x)") + ".", "x*(" + h + "-x)", "L'autre côté mesure " + M(h + " - x") + " : " + M("A(x) = x(" + h + " - x)") + ".", "fonction-aire"); };
  reprise("litelab", { 2: [fnAire], 3: [fnAire] }, [["Exprimer une grandeur en fonction de x (aire d'un rectangle)", ["fonction-aire"]]]);

  /* =================== Grandeurs et mesures, espace et géométrie =================== */
  reprise("volcone", { 1: [old("volcone", 1, ["boule", "sphere-boule"]), old("volcone", 1, ["revolution", "revol-diametre"])], 2: [old("volcone", 2, ["demiboule"]), old("volcone", 2, ["section-forme", "section-rayon"]), old("volcone", 3, ["boule", "boule3"])], 3: [old("volcone", 3, ["boule3"]), old("volcone", 3, ["section-distance"]), old("volcone", 2, ["demiboule"]), old("volcone", 3, ["coupe-axiale"])] },
    [["Volume d'une boule, d'une demi-boule (3e)", ["boule", "boule3", "sphere", "sphere-boule", "demiboule"]], ["Sections planes d'une boule, d'un cylindre, d'un cône", ["section-*", "coupe-axiale"]]],
    ["Volume d'une boule, pyramide, cône, solides de révolution", "Demi-boule, section d'une boule par un plan, volume d'un cône", "Boule et sphère, distance d'une section au centre, coupe axiale, demi-boule"]);
  const paveEv = () => { const a = ri(8, 14), b = ri(5, 9), c = ri(4, 8), k = ri(2, 3);
    return V("Dans un pavé droit de " + M(a + U("cm")) + " sur " + M(b + U("cm")) + " sur " + M(c + U("cm")) + ", on creuse un trou en forme de cube d'arête " + M(k + U("cm")) + ". Quel est le volume du solide obtenu (en cm³) ?", a * b * c - k * k * k, M(a + " \\times " + b + " \\times " + c + " - " + k + "^3 = " + a * b * c + " - " + k * k * k + " = " + (a * b * c - k * k * k)) + " cm³.", "pave-evide", [GR("Volume du pavé (cm³) ?", a * b * c, M(a * b * c) + ".")], [TR(a * b * c - 3 * k, "Le volume du cube est k³, pas 3k.")]); };
  const boulesBoite = () => { const r = pk([3, 4, 5]), n = 3, h = 2 * r * n;
    return VR("Une boîte cylindrique de rayon " + M(r + U("cm")) + " et de hauteur " + M(h + U("cm")) + " contient " + n + " boules identiques de rayon " + M(r + U("cm")) + ", empilées. Quel est le volume (en cm³, à l'unité) de l'espace libre dans la boîte ?", Math.round(Math.PI * r * r * h - n * (4 / 3) * Math.PI * r * r * r), 1, "Cylindre : " + M("\\pi \\times " + r + "^2 \\times " + h + " = " + r * r * h + "\\pi") + " ; boules : " + M(n + " \\times \\frac{4}{3}\\pi \\times " + r + "^3 = " + 4 * r * r * r + "\\pi") + " ; espace libre : " + M((r * r * h - 4 * r * r * r) + "\\pi \\approx " + Math.round(Math.PI * r * r * h - n * (4 / 3) * Math.PI * r * r * r)) + " cm³.", "boules-boite", [GR("Volume de la boîte (cm³, à l'unité) ?", Math.round(Math.PI * r * r * h), Math.round(Math.PI * r * r * h) + ".", 1)], [TR(Math.round(n * (4 / 3) * Math.PI * r * r * r), "C'est le volume des boules ; on cherche l'espace libre.")]); };
  own("volcomp", { 1: [old("volcomp", 1, ["cubepyr", "maison"]), old("volcomp", 1, ["cylcone"]), old("volcomp", 2, ["silo"]), paveEv],
    2: [old("volcomp", 2, ["silo", "gelule"]), old("volcomp", 2, ["cubetrou"]), old("volcomp", 3, ["tente"]), paveEv, boulesBoite],
    3: [old("volcomp", 3, ["decoupe"]), old("volcomp", 3, ["tente"]), old("volcomp", 3, ["glace"]), boulesBoite] },
    [["Prisme ou cylindre surmonté d'une pyramide, d'un cône ; prismes", ["cubepyr", "maison", "cylcone", "tente"]], ["Solides avec une boule ou une demi-boule", ["silo", "gelule", "glace"]], ["Solides évidés, découpés (différence de volumes)", ["cubetrou", "decoupe", "pave-evide", "boules-boite"]]],
    ["Cube surmonté d'une pyramide, maison, cylindre et cône, silo, pavé évidé", "Gélule, silo, cube percé, tente, boîte de trois boules", "Pyramide découpée dans un cube, tente, glace, boîte de trois boules"]);
  const section3 = (lv) => () => { const S = [["un pavé droit", "parallèle à une face", "un rectangle de mêmes dimensions que cette face", ["un triangle", "un disque"]], ["un cylindre", "parallèle à ses bases", "un disque de même rayon que les bases", ["un rectangle", "un disque plus petit que les bases"]], ["un cylindre", "parallèle à son axe", "un rectangle", ["un disque", "un triangle"]], ["un cône", "parallèle à sa base", "un disque, réduction de la base", ["un triangle", "un rectangle"]], ["une pyramide", "parallèle à sa base", "une réduction de la base", ["un agrandissement de la base", "toujours un triangle"]], ["une boule", "quelconque", "un disque", ["un carré", "un rectangle"]]], [s, p, ok, no] = pk(S);
    return choose("On coupe " + s + " par un plan " + p + ". Quelle est la nature de la section ?", sh([[ok, true]].concat(no.map((x) => [x, false, "Imagine la coupe : la section garde la forme de la face ou de la base."]))), "La section de " + s + " par un plan " + p + " est " + ok + ".", "section"); };
  reprise("solides", { 1: [section3(1)], 2: [section3(2)], 3: [section3(3)] }, [["Sections planes de solides", ["section"]]]);
  reprise("agrand");
  /* repère (3e.EG.03 : se repérer sur une sphère, latitude, longitude) */
  const VILLES = [["Paris", 49, "N", 2, "E"], ["Sydney", 34, "S", 151, "E"], ["Dakar", 15, "N", 17, "O"], ["Le Cap", 34, "S", 18, "E"], ["Rio de Janeiro", 23, "S", 43, "O"], ["Montréal", 46, "N", 74, "O"], ["Tokyo", 36, "N", 140, "E"], ["Lima", 12, "S", 77, "O"]];
  const sphere3 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : lv === 2 ? [1, 2, 3] : [2, 3]), [v, la, ns, lo, eo] = pk(VILLES);
    if (t === 0) return choose(v + " a pour coordonnées géographiques environ (" + la + "° " + ns + " ; " + lo + "° " + eo + "). Dans quel hémisphère se trouve cette ville ?", [["hémisphère Nord", ns === "N"], ["hémisphère Sud", ns === "S"]], "La latitude (" + la + "° " + ns + ") indique la position par rapport à l'équateur : hémisphère " + (ns === "N" ? "Nord" : "Sud") + ".", "sphere-geo");
    if (t === 1) return choose("Sur le globe terrestre, quelle ligne a pour latitude 0° ?", sh([["l'équateur", true], ["le méridien de Greenwich", false, "Le méridien de Greenwich a pour longitude 0°."], ["le pôle Nord", false, "Le pôle Nord a pour latitude 90° N."]]), "L'équateur est le grand cercle de latitude 0° ; le méridien de Greenwich est la référence des longitudes.", "sphere-geo");
    const a = ri(20, 60), b = ri(5, 50), sud = R.rand() < 0.5, ec = sud ? a + b : Math.abs(a - b); if (!ec || a === b) return null;
    if (t === 2) return V("Deux villes sont sur le même méridien. La première a pour latitude " + a + "° N, la seconde " + b + "° " + (sud ? "S" : "N") + ". Quel angle (en degrés) font les rayons de la Terre qui passent par ces deux villes ?", ec, sud ? "L'équateur les sépare : " + M(a + " + " + b + " = " + ec) + "°." : "Même hémisphère : " + M(Math.max(a, b) + " - " + Math.min(a, b) + " = " + ec) + "°.", "sphere-ecart", [], [TR(sud ? Math.abs(a - b) : a + b, sud ? "Les villes sont de part et d'autre de l'équateur : on additionne." : "Même hémisphère : on soustrait.")]);
    const R0 = 6370, d = (2 * Math.PI * R0 * ec) / 360; return VR("La Terre est assimilée à une boule de rayon " + M("6\\,370" + U("km")) + ". Deux villes sont sur le même méridien, à " + a + "° N et " + b + "° " + (sud ? "S" : "N") + ". Quelle distance (en km, à l'unité) les sépare en suivant le méridien ?", Math.round(d), 1, "Écart de latitude " + ec + "° ; le méridien est un grand cercle de périmètre " + M("2\\pi \\times 6\\,370") + " km : " + M(Fr(ec, 360) + " \\times 2\\pi \\times 6\\,370 \\approx " + N(Math.round(d))) + " km.", "sphere-meridien", [GR("Écart de latitude (degrés) ?", ec, ec + ".")], [TR(Math.round((Math.PI * R0 * ec) / 360), "Le périmètre du méridien est 2πR.")]); };
  reprise("repere", { 1: [sphere3(1)], 2: [sphere3(2), sphere3(2)], 3: [sphere3(3), sphere3(3)] }, [["Se repérer sur une sphère (latitude, longitude)", ["sphere-*"]]]);
  /* ---------- rotation (3e.EG.01, 05–07 : effet d'une rotation, sans définition ponctuelle) ---------- */
  const rotPoly = (lv) => () => { const n = pk(lv === 1 ? [4, 6, 8, 5, 3] : [5, 6, 8, 9, 10, 12]), k = lv === 1 ? 1 : ri(1, n - 1);
    return V("Un polygone régulier à " + n + " côtés tourne autour de son centre. Quel est le plus petit angle de rotation (en degrés, strictement positif) qui le ramène sur lui-même" + (k > 1 ? ", en faisant passer un sommet " + k + " places plus loin" : "") + " ?", (360 / n) * k, "Les " + n + " sommets sont régulièrement espacés : " + M("360 \\div " + n + " = " + N(360 / n)) + "°" + (k > 1 ? ", et " + k + " places : " + M(N(360 / n) + " \\times " + k + " = " + N((360 / n) * k)) + "°" : "") + ".", "rot-polygone", [], [TR(180, "Le demi-tour n'est pas le plus petit angle."), TR(360, "Un tour complet le ramène sur lui-même, mais ce n'est pas le plus petit angle.")]); };
  const rotCons = (lv) => SO(() => { const t = pk(lv === 1 ? [0, 1, 2, 3] : [1, 2, 3]), a = ri(3, 12), b = ri(25, 140), ang = pk([60, 90, 120, 45]);
    if (t === 0) return V("Par une rotation de centre O et d'angle " + ang + "°, le segment " + M("[AB]") + " de longueur " + M(a + U("cm")) + " a pour image " + M("[A'B']") + ". Quelle est la longueur de " + M("[A'B']") + " (en cm) ?", a, "Une rotation conserve les longueurs : " + M("A'B' = AB = " + a) + " cm.", "rot-conserve", [], [TR(r6((a * ang) / 90), "Une rotation ne change pas les longueurs.")]);
    if (t === 1) return V("Par une rotation de centre O et d'angle " + ang + "°, le triangle " + M("ABC") + " a pour image " + M("A'B'C'") + ". On sait que " + M("\\widehat{ABC} = " + b + "°") + ". Combien mesure " + M("\\widehat{A'B'C'}") + " (en degrés) ?", b, "Une rotation conserve les angles : " + M(b + "°") + ".", "rot-conserve", [], [TR(b + ang, "Une rotation conserve les angles de la figure.")]);
    if (t === 2) return V("On fait tourner un triangle d'aire " + M(a + U("cm²")) + " autour d'un de ses sommets " + (ang === 60 ? 5 : 3) + " fois de suite d'un angle de " + (ang === 60 ? 60 : 90) + "° ; les " + (ang === 60 ? 6 : 4) + " triangles ne se chevauchent pas et forment une rosace. Quelle est l'aire de la rosace (en cm²) ?", a * (ang === 60 ? 6 : 4), "Une rotation conserve les aires : " + (ang === 60 ? 6 : 4) + " triangles d'aire " + a + " cm², soit " + M(a * (ang === 60 ? 6 : 4)) + " cm².", "rot-rosace", [], [TR(a * (ang === 60 ? 5 : 3), "Compte aussi le triangle de départ.")]);
    return V("La rotation de centre " + M("A") + " et d'angle " + M("60°") + " transforme " + M("B") + " en " + M("C") + ". On sait que " + M("AB = " + a + U("cm")) + ". Quel est le périmètre du triangle " + M("ABC") + " (en cm) ?", 3 * a, M("AC = AB = " + a) + " (la rotation conserve les longueurs) et " + M("\\widehat{BAC} = 60°") + " : le triangle isocèle " + M("ABC") + " a un angle de 60°, il est équilatéral ; périmètre " + M("3 \\times " + a + " = " + 3 * a) + " cm.", "rot-equilateral", [GR("Longueur AC (cm) ?", a, M(a) + ".")], [TR(2 * a, "Le triangle est équilatéral : BC = " + a + " aussi.")]); });
  own("rotation", { 1: [gen("rotation", 1, "rot-angle", /aiguille|horloge|tourn/, /centre/), rotPoly(1), rotCons(1), gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/)],
    2: [gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/), rotPoly(2), rotCons(2), rotCons(2)],
    3: [rotPoly(3), rotCons(3), rotCons(3), gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/)] },
    [["Angle d'une rotation (horloge, roue, polygone régulier)", ["rot-angle", "rot-polygone"]], ["Propriétés conservées (longueurs, angles, aires)", ["rot-conserve", "rot-rosace"]], ["Rotation et configurations (triangle équilatéral, rosaces)", ["rot-equilateral"]]],
    ["Angle d'une horloge, d'une éolienne, d'un polygone régulier ; longueurs conservées", "Polygone régulier, angles et aires conservés, rosace, triangle équilatéral", "Polygones réguliers (k sommets plus loin), rosaces, triangle équilatéral"]);
  /* ---------- simil (3e.EG.01, 02, 05, 07 : triangles semblables, homothéties ; sans coordonnées) ---------- */
  own("simil", { 1: [old("simil", 1, ["cote", "rapport"]), old("simil", 1, ["hom-OA", "hom-k"]), old("simil", 2, ["aire", "perimetre"]), old("simil", 1, ["carte"])],
    2: [old("simil", 2, ["erreur", "kdepuisaire", "aire"]), old("simil", 2, ["hom-longueur"]), old("simil", 2, ["perimetre"]), old("simil", 1, ["cote"]), old("simil", 3, ["hom-kneg"])],
    3: [old("simil", 3, ["hom-aire", "maquette", "aire-perimetre"]), old("simil", 3, ["homothetie", "hom-kneg"]), old("simil", 2, ["kdepuisaire"]), old("simil", 1, ["cote"])] },
    [["Triangles semblables, agrandissement : rapport, longueurs", ["cote", "rapport", "carte", "perimetre"]], ["Homothétie : longueurs, rapport positif ou négatif", ["hom-OA", "hom-k", "hom-longueur", "hom-kneg", "homothetie"]], ["Aires et volumes (× k², × k³)", ["aire", "kdepuisaire", "erreur", "hom-aire", "maquette", "aire-perimetre"]]],
    ["Côtés de triangles semblables, rapport, homothétie de rapport 4, aire agrandie", "Rapport à partir des aires, homothétie de rapport −2, périmètre, erreur sur les aires", "Aire par une homothétie de rapport −0,5, maquette (volume), aire et périmètre"]);
  /* ---------- trigo (3e.EG.05 : cosinus, sinus, tangente) ---------- */
  const nommer = () => { const [A, B, C] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"], ["K", "L", "M"]]), t = pk([0, 1, 2]), ang = pk([B, C]), oth = ang === B ? C : B;
    const r = [["cos", A + ang, ang + oth], ["sin", A + oth, ang + oth], ["tan", A + oth, A + ang]][t];
    return choose("Le triangle " + M(A + B + C) + " est rectangle en " + M(A) + ". Quel rapport est égal à " + M("\\" + r[0] + " \\widehat{" + ang + "}") + " ?", sh([[M(Fr(r[1], r[2])), true], [M(Fr(r[2], r[1])), false, "Le rapport est inversé."], [M(Fr(t === 1 ? A + ang : A + oth, ang + oth)), false, "Repère le côté opposé et le côté adjacent à l'angle " + ang + "."]]), "Pour l'angle " + M("\\widehat{" + ang + "}") + " : hypoténuse " + M(ang + oth) + ", côté adjacent " + M(A + ang) + ", côté opposé " + M(A + oth) + ". " + M("\\" + r[0] + " \\widehat{" + ang + "} = " + Fr(r[1], r[2])) + ".", "nommer"); };
  own("trigo", { 1: [old("trigo", 1, ["sin-opp", "tan-opp"]), old("trigo", 1, ["cos-adj"]), nommer, old("trigo", 2, ["atan"])],
    2: [old("trigo", 2, ["asin", "atan"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["hyp"]), nommer, old("trigo", 1, ["tan-opp"])],
    3: [old("trigo", 3, ["route", "echelle"]), old("trigo", 3, ["immeuble"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["asin"])] },
    [["Choisir le bon rapport (cosinus, sinus, tangente)", ["nommer", "erreur"]], ["Calculer une longueur", ["sin-opp", "tan-opp", "cos-adj", "hyp"]], ["Calculer un angle", ["asin", "atan"]], ["Problèmes (route, échelle, hauteur d'un immeuble)", ["route", "echelle", "immeuble"]]],
    ["Côté opposé, côté adjacent, quel rapport pour cos, sin, tan, angle par la tangente", "Angle par sin ou tan, hypoténuse, erreur de rapport", "Pente d'une route, échelle, hauteur d'un immeuble, angle"]);
  /* ---------- Thalès (3e.EG.05 : configuration papillon, réciproque) ---------- */
  const TH = TECH.thales || [], TR3 = TECH.thalesrec || [];
  own("thales", { 1: [old("thales", 1, ["DE", "AE"]), old("thales", 1, ["papillon"]), old("thales", 1, ["egalite", "semblables"]), old("thales", 1, ["immeuble", "mat", "arbre"])],
    2: [old("thales", 2, ["decimal", "DB"]), old("thales", 2, ["papillon-dec"]), old("thales", 2, ["erreur", "semblables-aire"]), old("thales", 2, ["homme-ombre"])],
    3: [old("thales", 3, ["trapeze", "equation"]), old("thales", 3, ["papillon-somme"]), old("thales", 3, ["puits", "etang", "riviere"])] }, TH, COMPS.thales);
  own("thalesrec", { 1: [old("thalesrec", 1, ["AB", "AC"]), old("thalesrec", 1, ["papillon"]), old("thalesrec", 1, ["para-oui-non", "compter"]), old("thalesrec", 1, ["toit", "etagere"])],
    2: [old("thalesrec", 2, ["contraposee"]), old("thalesrec", 2, ["decimaux"]), old("thalesrec", 2, ["para-somme"]), old("thalesrec", 2, ["papillon-oui-non"])],
    3: [old("thalesrec", 3, ["papillon-BC"]), old("thalesrec", 3, ["compter-decimaux"]), old("thalesrec", 3, ["EC"]), old("thalesrec", 3, ["prouver-calculer"])] }, TR3, COMPS.thalesrec);

  /* ---------- registres : niveaux de 3e (VARX), TECH et COMPS de 3e (accesseurs) ; notions retirées du catalogue de 3e ---------- */
  globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 9: ["cercthales", "milieux", "ineq1", "vecgeo"] }); /* hors programme 2020 (tangente, droite des milieux, inéquations) ; vecteurs : programme 2026 de 3e (2028-2029) */
  globalThis.NOFR3 = (id, lv) => (L3[id] && L3[id][lv] ? L3[id][lv]() : null);
  globalThis.PRETFR3 = (globalThis.PRETFR3 || []).concat(Object.keys(L3).filter((id) => GEN[id]));
  if (typeof UPFR !== "undefined" && UPFR[9]) for (const id of Object.keys(L3)) delete UPFR[9][id]; /* niveaux propres à la 3e : plus de niveau minimal relevé */
  for (const id of Object.keys(L3)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L3[id][lv]) continue; const f = () => NOFR3(id, lv); f.fr = [9]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v3) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof3() ? v3 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T3)) { if (typeof TECH !== "undefined" && T3[id] && T3[id].length) getter(TECH, id, T3[id]); if (typeof COMPS !== "undefined" && C3[id]) getter(COMPS, id, C3[id]); }
})();
/* 04.12 après-midi (/contenu, restes du collège français) : défis (niveau 4) de 3e pour fimg et lectgraph, type brevet (3e.PF.05–07 :
   notation f(x), image, antécédent, lecture graphique ; ni composée, ni forme canonique, ni inéquation). Les défis existants de
   ces deux notions sont de 2nde (HORS_FR, fr_couv.js). PROBX, fonction marquée f.fr = [9] et f.only : 3e française seule. */
(function () {
  const G = 9;
  if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
  const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
  const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
  /* ---------- fimg : programme de calcul, fonction, images et antécédents par le calcul ---------- */
  PX("fimg", () => { /* programme de calcul → f(x) = x(x + k) */
    const k = ri(2, 7), x1 = ri(2, 5), x2 = -ri(2, 6); if (x2 === -k) return null;
    const f = (x) => x * (x + k);
    return PB("programme-f", "Voici un programme de calcul : • choisir un nombre ; • lui ajouter " + k + " ; • multiplier le résultat par le nombre choisi au départ. On note " + M("f(x)") + " le résultat quand on choisit " + M("x") + ".",
      [["a) Résultat du programme quand on choisit " + M(x1), f(x1)], ["b) " + M("f(" + x2 + ")"), f(x2)], ["c) Développe " + M("f(x)") + " : coefficient de " + M("x"), k], ["d) Antécédents de 0 par " + M("f") + " (sépare par « ; »)", SET([0, -k])]],
      ["Applique le programme pas à pas. b) Avec un nombre négatif, mets-le entre parenthèses : (" + x2 + " + " + k + ") × (" + x2 + ").", "c) f(x) = x(x + " + k + ") = x² + " + k + "x. d) f(x) = 0 : un produit est nul si l'un de ses facteurs est nul."],
      "a) " + M("(" + x1 + " + " + k + ") \\times " + x1 + " = " + f(x1)) + ". b) " + M("f(" + x2 + ") = (" + x2 + " + " + k + ") \\times (" + x2 + ") = " + f(x2)) + ". c) " + M("f(x) = x(x + " + k + ") = x^2 + " + k + "x") + " : " + X(k) + ". d) " + M("x(x + " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + -k) + ".");
  });
  PX("fimg", () => { /* deux fonctions affines : images, antécédent, même image */
    const a = ri(2, 5), b = R.nz(-6, 6), c = -ri(1, 3), d = ri(2, 12), x0 = R.nz(-4, 4); if ((d - b) % (a - c) !== 0 || d === b) return null;
    const xs = (d - b) / (a - c), f = (x) => a * x + b, g = (x) => c * x + d, y = f(ri(2, 5)); if (y === f(x0) || xs === x0) return null;
    return PB("deux-affines", "On considère les fonctions " + M("f : x \\mapsto " + a + "x" + sg(b)) + " et " + M("g : x \\mapsto " + c + "x" + sg(d)) + ".",
      [["a) Image de " + M(x0) + " par " + M("f"), f(x0)], ["b) Image de " + M(x0) + " par " + M("g"), g(x0)], ["c) Antécédent de " + M(y) + " par " + M("f"), (y - b) / a], ["d) Pour quelle valeur de " + M("x") + " les deux fonctions donnent-elles la même image ?", xs]],
      ["a) et b) Remplace x par " + x0 + " (entre parenthèses s'il est négatif). c) Résous " + a + "x" + (b < 0 ? " − " + -b : " + " + b) + " = " + y + ".", "d) Résous f(x) = g(x) : " + a + "x" + (b < 0 ? " − " + -b : " + " + b) + " = " + c + "x + " + d + "."],
      "a) " + M("f(" + x0 + ") = " + a + " \\times " + NP(x0) + sg(b) + " = " + f(x0)) + ". b) " + M("g(" + x0 + ") = " + c + " \\times " + NP(x0) + " + " + d + " = " + g(x0)) + ". c) " + M(a + "x" + sg(b) + " = " + y) + " donne " + M("x = " + N((y - b) / a)) + ". d) " + M(a + "x" + sg(b) + " = " + c + "x + " + d) + ", " + M((a - c) + "x = " + (d - b)) + ", " + M("x = " + N(xs)) + ".");
  });
  PX("fimg", () => { /* aire d'une figure en fonction de x (rectangle dont on retire un carré) */
    const L = ri(8, 14), l = ri(5, 7), x1 = ri(1, 3), f = (x) => L * l - x * x, t = ri(1, l - 1);
    return PB("aire-f", "Dans un rectangle de " + M(L + "\\ \\text{cm}") + " sur " + M(l + "\\ \\text{cm}") + ", on découpe un carré de côté " + M("x") + " cm dans un coin (" + M("0 < x < " + l) + "). On note " + M("A(x)") + " l'aire de la partie restante, en cm².",
      [["a) " + M("A(" + x1 + ")"), f(x1)], ["b) Exprime " + M("A(x)") + " : " + M("A(x) = k - x^2") + ". Que vaut " + M("k") + " ?", L * l], ["c) Antécédent de " + M(f(t)) + " par " + M("A"), t], ["d) Aire restante (cm²) quand le carré a un côté de " + M("2{,}5") + " cm", r6(f(2.5))]],
      ["L'aire restante = aire du rectangle − aire du carré.", "c) Résous " + L * l + " − x² = " + f(t) + " : x² = " + t * t + ", et x est une longueur (positive)."],
      "a) " + M(L + " \\times " + l + " - " + x1 + "^2 = " + f(x1)) + ". b) " + M("A(x) = " + L * l + " - x^2") + " : " + X(L * l) + ". c) " + M(L * l + " - x^2 = " + f(t)) + ", " + M("x^2 = " + t * t) + ", " + M("x = " + t) + " (longueur positive). d) " + M(L * l + " - 2{,}5^2 = " + N(f(2.5))) + " cm².");
  });
  /* ---------- lectgraph : lecture graphique, type brevet (images, antécédents, intersection, valeur hors du dessin) ---------- */
  PX("lectgraph", () => { /* parabole et droite tracées : lire, puis calculer */
    const a = pk([1, -1]), h = ri(-2, 2), k = a > 0 ? ri(-4, -1) : ri(1, 4), f = (x) => a * (x - h) ** 2 + k;
    const xi = [h - 2, h - 1, h + 1, h + 2].filter((x) => Math.abs(x) <= 5 && Math.abs(f(x)) <= 5), x1 = pk(xi); if (x1 === undefined) return null;
    const yv = k + a, ants = [h - 1, h + 1];
    const m = R.nz(-2, 2), p0 = ri(-3, 3), g = (x) => m * x + p0, ints = []; for (let x = -5; x <= 5; x++) if (f(x) === g(x)) ints.push(x);
    if (ints.length !== 2 || ints.some((x) => Math.abs(g(x)) > 5)) return null; const x10 = pk([7, 8, 10]);
    return PB("lecture-fg", "Sur le graphique, la courbe est celle d'une fonction " + M("f") + " et la droite celle de la fonction " + M("g : x \\mapsto " + (m === 1 ? "" : m === -1 ? "-" : m) + "x" + (p0 ? sg(p0) : "")) + ". Les points utiles sont sur le quadrillage.",
      [["a) Lis l'image de " + M(x1) + " par " + M("f"), f(x1)], ["b) Lis les antécédents de " + M(yv) + " par " + M("f") + " (sépare par « ; »)", SET(ants)], ["c) Lis les solutions de " + M("f(x) = g(x)") + " (sépare par « ; »)", SET(ints)], ["d) Calcule " + M("g(" + x10 + ")") + " (hors du dessin)", g(x10)]],
      ["a) Pars de " + x1 + " sur l'axe des abscisses, monte (ou descends) jusqu'à la courbe, lis l'ordonnée. b) Pars de " + yv + " sur l'axe des ordonnées : la droite horizontale coupe la courbe en deux points.", "c) Abscisses des points communs à la courbe et à la droite. d) Remplace x par " + x10 + " dans l'expression de g."],
      "a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) Antécédents de " + yv + " : " + M(ants[0]) + " et " + M(ants[1]) + ". c) Points d'intersection d'abscisses " + M(ints[0]) + " et " + M(ints[1]) + ". d) " + M("g(" + x10 + ") = " + (m === 1 ? "" : m === -1 ? "-" : m + " \\times ") + x10 + (p0 ? sg(p0) : "") + " = " + g(x10)) + ".",
      FIG.plot([{ f }, { f: g }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "courbe et droite" }));
  });
  PX("lectgraph", () => { /* hauteur d'un ballon en fonction du temps */
    const T = pk([4, 6, 8]), hm = pk([4, 8].filter((v) => v <= 8)), a = (4 * hm) / (T * T), h = (t) => r6(a * t * (T - t)), ts = [];
    for (let t = 1; t < T / 2; t++) if (Number.isInteger(h(t)) && h(t) > 0) ts.push(t); if (!ts.length) return null; const t1 = pk(ts), y1 = h(t1);
    return PB("ballon-f", "Un ballon est lancé depuis le sol. Le graphique donne sa hauteur " + M("h(t)") + " (en m, en ordonnée) en fonction du temps " + M("t") + " (en s, en abscisse).",
      [["a) Hauteur maximale atteinte (m)", hm], ["b) À quel instant (s) le ballon atteint-il cette hauteur ?", T / 2], ["c) Antécédents de " + M(y1) + " par la fonction " + M("h") + " (sépare par « ; »)", SET([t1, T - t1])], ["d) Combien de temps (s) le ballon reste-t-il en l'air ?", T]],
      ["a) et b) Le point le plus haut de la courbe donne la hauteur maximale (ordonnée) et l'instant (abscisse).", "c) Les antécédents de " + y1 + " sont les instants où la hauteur vaut " + y1 + " m (deux points de la courbe). d) Le ballon retombe quand h(t) = 0."],
      "a) " + X(hm) + " m, b) à " + X(T / 2) + " s (sommet de la courbe). c) " + M("h(" + t1 + ") = h(" + (T - t1) + ") = " + y1) + " : " + X(t1) + " et " + X(T - t1) + ". d) " + M("h(" + T + ") = 0") + " : " + X(T) + " s.",
      FIG.plot([{ f: h, from: 0, to: T }], [], { numbers: true, xr: [-1, T + 1], yr: [-1, hm + 1], maxH: 260, label: "hauteur du ballon" }));
  });
})();

// @paquet fr10 — 04.12 après-midi (/contenu, 2nde française « prête pour le test ») : formes de 2nde par niveau (VARX f.fr = [10], f.only), 2nde française seule
/* 04.12 après-midi (/contenu, mission « 2nde française prête pour le test » ; rapport tools/archive/contenu_fr2nde_04-12.md ;
   étalons tools/niveau_fr2nde.md). Référentiel : programme de mathématiques de seconde générale et technologique 2026 (BO n° 14
   du 2 avril 2026, en vigueur en 2026-2027) : capacités attendues ET liste des automatismes (calcul, proportions, évolutions,
   fonctions, géométrie, statistiques, probabilités). Même mécanisme que la 3e (morceau « fr3 ») : une entrée VARX par niveau,
   réservée à la 2nde française (f.fr = [10], f.co = [], f.only ; q.fr = [10]) ; niveau 1 = automatismes de 2nde (sans
   calculatrice, une ou deux étapes), niveaux 2 et 3 = capacités attendues (exercices types d'évaluation de 2nde), niveau 4 =
   défis existants (ceux qui sortent du programme de 2nde sont écartés, HORS_FR). Au moins 3 techniques et 4 formes par niveau.
   Hors programme de 2nde 2026 écartés : forme canonique, discriminant, trinôme, systèmes d'équations, produit scalaire,
   équation de cercle, formule des probabilités totales (« pas un attendu du programme »), aire par le déterminant, racine
   cubique. Clé de chargement FR10 = lycée français + fr10 (build.py). Notions retirées du catalogue de 2nde (FR_HIDE[10]) :
   doublons de notions de 2nde (fractions, pourcentages, inéquations, fonctions de référence, vecteurs, probabilités). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
  const { r6, fS, QN, QR, QX, QSet, QS, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a * b) / gcd(a, b);
  const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const D = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
  const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const FrS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1, a = n / g, b = d / g; return b === 1 ? String(a) : (a < 0 ? "-" : "") + Fr(Math.abs(a), b); };
  const U = (u) => "\\ \\text{" + u + "}";
  const PC = (v) => N(v) + "\\,\\%";
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
  const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
  const L10 = {}, T10 = {}, C10 = {};
  const prof10 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 10); };
  const C10q = (f) => () => { const q = f(); return q ? Object.assign({}, q, { fr: [10] }) : q; };
  /* hors programme de 2nde (2026), repéré dans l'énoncé ou le corrigé */
  const HORS10 = /forme canonique|discriminant|\\Delta\b|trinôme|syst[èe]me d'équations|produit scalaire|\\sqrt\[3\]|racine cubique|probabilités totales|dérivée|Jass|\bjass\b/;
  const ST10 = { profile: { system: "FR", grade: 10, track: "college" } };
  const horsFR10 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST10, id, h); } catch (e) { return false; } };
  const okId = (id, q) => !!q && !HORS10.test(String(q.q) + " " + String(q.sol || "")) && !horsFR10(id, q);
  let CUR = null;
  const add = (id, lv, fns) => { (L10[id] = L10[id] || {})[lv] = C10q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E10 = globalThis.__E10 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR || id, q)) return q; } return null; };
  /* forme sans ctx d'un générateur, choisie par le texte (re), nommée (ctx) */
  const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: String(r6(v)).replace(".", ",") });
  const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: fS(v) });
  const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide: guide || [], traps: traps || [] });
  const VX = (q, e, sol, ctx, guide, traps) => QX(q, e, sol, { ctx, guide: guide || [], traps: traps || [] });
  const VS = (q, vals, sol, ctx, guide) => QSet(q, vals, sol, { ctx, guide: guide || [], traps: [] });
  const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T10[id] = tech; C10[id] = comps; };
  const ctxOf = (T) => T.flatMap((x) => x[1]);

  /* =================== Automatismes : calcul numérique et algébrique =================== */
  /* ---------- fracops (AU.02, NC.02, NC.07) : fractions simples, irréductible, enchaînements ---------- */
  const frCmp = (lv) => () => { const P = lv === 1 ? [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 8], [7, 10]] : [[5, 7], [7, 9], [8, 11], [9, 13], [11, 15], [13, 18]], [a, b] = pk(P); let [c, d] = pk(P); if (a * d === b * c) return null;
    const big = a * d > b * c ? [a, b] : [c, d];
    return VF("Sans calculatrice, quelle est la plus grande des deux fractions " + M(Fr(a, b)) + " et " + M(Fr(c, d)) + " ? (tape la fraction)", big[0] / big[1], "On compare " + M(a + " \\times " + d + " = " + a * d) + " et " + M(b + " \\times " + c + " = " + b * c) + " (même dénominateur " + b * d + ") : la plus grande est " + M(Fr(big[0], big[1])) + ".", "comparer-frac",
      [GR("Numérateur de " + Fr(a, b) + " sur le dénominateur commun " + b * d + " ?", a * d, M(Fr(a * d, b * d)) + ".")], [TR(big[0] === a ? c / d : a / b, "Compare sur un même dénominateur (ou par la différence).")]); };
  const irred10 = (lv) => () => { const g = pk(lv === 1 ? [4, 6, 8, 9, 12] : lv === 2 ? [14, 18, 24, 35, 45] : [42, 56, 63, 72, 105]), ab = pk([[5, 7], [7, 11], [3, 13], [11, 4], [13, 9], [5, 17], [8, 15]]), n = ab[0] * g, d = ab[1] * g;
    return VF("Écris la fraction " + M(Fr(N(n), N(d))) + " sous forme irréductible.", n / d, M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + " : on simplifie par " + g + " : " + M(Fr(N(n), N(d)) + " = " + FrS(n, d)) + ".", "irreductible10",
      [GR("Plus grand diviseur commun de " + n + " et " + d + " ?", g, g + ".")], [TR(n / 2 / (d / 2), "Simplifier par 2 ne suffit pas : décompose les deux nombres.")]); };
  own("fracops", { 1: [old("fracops", 1, ["diff-negative"]), old("fracops", 1, ["produit", "quotient"]), frCmp(1), irred10(1), old("fracops", 2, ["priorite"])],
    2: [old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier", "priorite"]), irred10(2), frCmp(2), old("fracops", 3, ["reservoir"])],
    3: [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), irred10(3), old("fracmul", 3, ["heritage"])] },
    [["Opérations sur des fractions simples ; comparer", ["diff-negative", "produit", "quotient", "comparer-frac"]], ["Rendre une fraction irréductible", ["irreductible10"]], ["Enchaîner les calculs (priorités, parenthèses, carré, fractions étagées)", ["parenthese", "div-entier", "priorite", "carre", "fraction-etagee"]], ["Problèmes de fractions", ["reservoir", "heritage"]]],
    ["1/3 − 4/5, produit, quotient, comparer 3/4 et 5/7, irréductible", "Parenthèses, priorités, fraction irréductible (décomposition), comparer", "Carré, fractions étagées, réservoir, héritage, irréductible"]);
  /* ---------- puiss (AU.03, NC.07) : règles de calcul, exposants négatifs, écriture scientifique ---------- */
  const sci10 = (lv) => () => { const m = pk([1.2, 2.5, 3.4, 4.8, 6.1, 7.5, 9.2]), e = lv === 1 ? pk([5, 6, 7, -3, -4, -5]) : 0;
    if (lv === 1) { const x = r6(m * Math.pow(10, e)); return V("Écris " + M(N(x)) + " en écriture scientifique " + M("a \\times 10^{n}") + " (avec " + M("1 \\le a < 10") + "). Que vaut " + M("n") + " ?", e, M(N(x) + " = " + N(m) + " \\times 10^{" + e + "}") + ".", "sci10", [], [TR(e > 0 ? e + 1 : e - 1, "La virgule se place après le premier chiffre non nul : compte les rangs.")]); }
    const a = pk([2, 3, 4, 5, 6, 8]), b = pk([2, 3, 4, 5]), p = ri(2, 8), q = -ri(3, 9);
    if (lv === 2) { const pr = a * b, ee = p + q + (pr >= 10 ? 1 : 0); return V("Calcule " + M("(" + a + " \\times 10^{" + p + "}) \\times (" + b + " \\times 10^{" + q + "})") + " et écris le résultat en écriture scientifique " + M("a \\times 10^{n}") + ". Que vaut " + M("n") + " ?", ee, M(a + " \\times " + b + " = " + pr) + " et " + M("10^{" + p + "} \\times 10^{" + q + "} = 10^{" + (p + q) + "}") + " ; " + M(pr + " \\times 10^{" + (p + q) + "} = " + N(pr >= 10 ? pr / 10 : pr) + " \\times 10^{" + ee + "}") + ".", "sci10", [GR("Exposant de 10 avant d'ajuster a ?", p + q, (p + q) + ".")], [TR(p + q, "Le produit " + pr + " n'est pas entre 1 et 10 : ajuste l'exposant."), TR(p * q, "On ajoute les exposants.")]); }
    const A = a * b, ee = p - q - (b >= 1 ? 0 : 0); return V("Calcule " + M(Fr(N(A) + " \\times 10^{" + p + "}", b + " \\times 10^{" + q + "}")) + " et écris le résultat " + M("a \\times 10^{n}") + " avec " + M("a = " + a) + ". Que vaut " + M("n") + " ?", ee, M(Fr(N(A), b) + " = " + a) + " et " + M(Fr("10^{" + p + "}", "10^{" + q + "}") + " = 10^{" + p + " - (" + q + ")} = 10^{" + (p - q) + "}") + ".", "sci10", [], [TR(p + q, "Pour un quotient, on soustrait les exposants : " + p + " − (" + q + ").")]); };
  own("puiss", { 1: [old("puiss", 1, ["prod", "quot", "pp"]), old("puiss", 1, ["signe"]), old("puiss", 2, ["negexp"]), old("puiss", 2, ["astuce"]), sci10(1)],
    2: [old("puiss", 2, ["dix", "quotneg"]), old("puiss", 2, ["erreur"]), old("puiss", 3, ["decomp"]), old("puiss", 3, ["fracneg"]), sci10(2)],
    3: [old("puiss", 3, ["mix"]), old("puiss", 3, ["sommeneg"]), old("puiss", 3, ["fracneg"]), old("puiss", 3, ["decomp"]), sci10(3)] },
    [["Règles de calcul (produit, quotient, puissance de puissance, puissance de 10)", ["prod", "quot", "pp", "dix", "quotneg", "mix", "erreur"]], ["Exposants négatifs, inverses ; signe", ["negexp", "fracneg", "sommeneg", "signe"]], ["Calcul astucieux, décomposition", ["astuce", "decomp"]], ["Écriture scientifique", ["sci10"]]],
    ["4³ × 4⁵, 5⁶/5⁴, (4³)², −3², 4⁻³, 2³ × 50³, écriture scientifique", "Quotient de puissances, 10⁴ ÷ (2³ × 5²), (4/7)⁻³, produit en écriture scientifique", "Puissances mêlées, 5⁻¹ + 2⁻², (4/7)⁻³, quotient en écriture scientifique"]);
  /* ---------- fracconv (AU.04) ---------- */
  own("fracconv", { 1: [old("fracconv", 1, ["p2d", "f2d"]), old("fracconv", 1, ["d2f"]), old("fracconv", 1, ["test", "sport", "billes"]), old("fracconv", 2, ["per1"]), old("fracconv", 2, ["compare"])],
    2: [old("fracconv", 2, ["per1"]), old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["compare"]), old("fracconv", 3, ["per2"]), old("fracconv", 3, ["pdefrac"])],
    3: [old("fracconv", 3, ["soldes"]), old("fracconv", 3, ["permixte"]), old("fracconv", 3, ["pdefrac"]), old("fracconv", 3, ["per2"])] },
    [["Fraction ↔ pourcentage ↔ décimal", ["p2f", "f2p", "pdefrac", "p2d", "f2d", "d2f", "test", "sport", "billes"]], ["Décimal périodique → fraction (nombre rationnel)", ["per1", "per2", "permixte"]], ["Comparer des nombres écrits de façons différentes", ["compare", "soldes"]]],
    ["2,5 % en décimal, 7/20 en décimal, 0,15 en fraction, pourcentage de réussite, 0,777… en fraction, comparer", "0,63 63… en fraction, % d'une fraction, comparer", "Baisses successives en fraction et en %, 0,4666…, 60 % de 8/9"]);
  /* ---------- ordgr (AU.05, AU.06) ---------- */
  const ogSci = (lv) => () => { const a = pk([2.1, 3.2, 4.9, 6.8, 7.7, 1.9]), b = pk([1.8, 2.9, 3.1, 4.2, 5.1]), p = ri(2, 6), q = lv === 1 ? ri(2, 4) : -ri(1, 4), ar = Math.round(a), br = Math.round(b), est = ar * br, e = p + q;
    return V("Donne un ordre de grandeur de " + M(N(a) + " \\times 10^{" + p + "} \\times " + N(b) + " \\times 10^{" + q + "}") + " en arrondissant " + M(N(a)) + " et " + M(N(b)) + " à l'unité. Écris le résultat " + M("k \\times 10^{n}") + " : que vaut " + M("k") + " (avec " + M("n = " + e) + ") ?", est, M(N(a) + " \\approx " + ar) + ", " + M(N(b) + " \\approx " + br) + " : " + M(ar + " \\times " + br + " \\times 10^{" + p + " + " + NP(q) + "} = " + est + " \\times 10^{" + e + "}") + ".", "og-sci", [], [TR(r6(a * b), "On demande un ordre de grandeur : arrondis d'abord.")]); };
  const VRAI = [["La masse d'une pomme", ["150 g", true], ["1,5 kg", false], ["15 mg", false]], ["La hauteur d'un immeuble de 5 étages", ["16 m", true], ["160 m", false], ["1,6 m", false]], ["La durée d'un trajet de 600 km en TGV", ["2 h", true], ["20 h", false], ["20 min", false]], ["Le volume d'eau d'une baignoire pleine", ["200 L", true], ["20 L", false], ["2 000 L", false]], ["L'aire d'une salle de classe", ["60 m²", true], ["6 m²", false], ["600 m²", false]], ["La vitesse d'un cycliste en ville", ["15 km/h", true], ["150 km/h", false], ["1,5 km/h", false]]];
  const vrais = () => { const [g, ...o] = pk(VRAI); return choose("Une élève a calculé la grandeur suivante : " + g.toLowerCase() + ". Quel résultat est vraisemblable ?", sh(o.map(([t, ok]) => [t, ok, "Compare avec une grandeur que tu connais."])), "Seule une valeur a le bon ordre de grandeur : " + o.find((x) => x[1])[0] + ".", "vraisemblance"); };
  own("ordgr", { 1: [old("ordgr", 1, ["somme", "difference", "arrondir"]), old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), ogSci(1), vrais],
    2: [old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), ogSci(2), old("ordgr", 3, ["quotient"]), vrais],
    3: [old("ordgr", 3, ["fois-decimal"]), old("ordgr", 3, ["partage"]), old("ordgr", 3, ["quotient"]), ogSci(2), old("ordgr", 2, ["essence"])] },
    [["Arrondir puis calculer (somme, produit, quotient)", ["somme", "difference", "arrondir", "produit", "quotient", "fois-decimal"]], ["Vérifier un résultat, vraisemblance", ["verifier", "vraisemblance"]], ["Estimer en situation (prix, partages)", ["essence", "partage"]], ["Ordre de grandeur avec des puissances de 10", ["og-sci"]]],
    ["Arrondir, estimer une somme, vérifier 89 × 39, estimer 55 × 79, puissances de 10, résultat vraisemblable", "Vérifier, estimer, quotient, puissances de 10, vraisemblance", "0,98 × 222, partage d'une somme, quotient, puissances de 10"]);
  /* ---------- ucomp (AU.07) : conversions (vitesses, débits, volumes, contenances, durées, aires) ---------- */
  const SPEED1 = ["cheval", "vent", "nage", "marche", "sprint", "tram", "escalator", "ski", "trott", "drone", "guepard", "oiseau", "tgv", "velo"], DEBIT = ["robinet", "pompe", "fontaine", "lavage", "cascade", "cave", "jardin"], MASSE = ["glace", "fer", "granit", "or", "argent", "chene", "mer", "cuivre", "beton", "verre"];
  const sansCH = /Genève|Lausanne|\bBerne\b/;
  own("ucomp", { 1: [old("ucomp", 1, SPEED1.concat(["course"])), gen("uvol", 1, "conv-vol"), gen("uaire", 1, "conv-aire"), old("utemps", 2, ["conv", "conv-s", "trajet", "gps", "batterie", "appli"])],
    2: [old("ucomp", 2, DEBIT), old("ucomp", 2, MASSE), old("ucomp", 2, ["erreur", "paresseux", "coccinelle", "fourmi"]), gen("uaire", 2, "conv-aire"), old("utemps", 2, ["trajet", "natation", "concert", "conv"])],
    3: [old("ucomp", 3, ["lavage", "cascade", "cave", "jardin"]), old("ucomp", 3, ["montagne", "oiseaux", "route", "parc"]), old("ucomp", 3, ["son-air", "son-eau", "colibri", "pingpong"]), old("ucomp", 2, MASSE)] },
    [["Vitesses : km/h, m/s, m/min", SPEED1.concat(["course", "son-air", "son-eau", "colibri", "pingpong", "paresseux", "coccinelle", "fourmi"])], ["Débits, masses volumiques", DEBIT.concat(MASSE)], ["Volumes, contenances, aires", ["conv-vol", "conv-aire"]], ["Durées (heures décimales)", ["conv", "conv-s", "trajet", "gps", "batterie", "appli", "natation", "concert"]], ["Comparer deux vitesses ; repérer une erreur", ["erreur", "montagne", "oiseaux", "route", "parc"]]],
    ["km/h ↔ m/s, volumes et contenances, aires, durées", "Débits en m³/h, masses volumiques, cm/s en km/h, erreur, durées", "Débits en L/min, comparer deux vitesses, m/min en m/s, masses volumiques"]);
  /* ---------- parenth (AU.08) : calcul littéral élémentaire ---------- */
  const opDiff = () => { const a = ri(2, 9), b = ri(2, 9), t = pk([0, 1]);
    return choose("Laquelle de ces écritures est égale à " + M("-(" + (t ? a + "x - " + b : a + " - " + b + "x") + ")") + " ?", sh([[M(t ? b + " - " + a + "x" : b + "x - " + a), true], [M(t ? "-" + a + "x - " + b : "-" + a + " - " + b + "x"), false, "Le signe − change le signe de CHAQUE terme de la parenthèse."], [M(t ? a + "x - " + b : a + " + " + b + "x"), false, "On a oublié de changer les signes."]]), M("-(a - b) = -a + b = b - a") + ".", "oppose-diff"); };
  const ecrMult = (lv) => () => { const t = lv === 1 ? pk([0, 1]) : pk([1, 2]), a = ri(2, 9), b = ri(2, 9);
    if (t === 0) return VF("Complète : " + M("\\frac{x}{" + a + "} = k \\times x") + ". Que vaut " + M("k") + " ? (fraction)", 1 / a, M("\\frac{x}{" + a + "} = \\frac{1}{" + a + "} \\times x") + ".", "ecr-mult", [], [TR(a, "Diviser par " + a + ", c'est multiplier par 1/" + a + ".")]);
    if (t === 1) return VF("Complète : " + M("\\frac{" + a + "x}{" + b + "} = k \\times x") + ". Que vaut " + M("k") + " ? (fraction)", a / b, M("\\frac{" + a + "x}{" + b + "} = \\frac{" + a + "}{" + b + "} \\times x") + ".", "ecr-mult", [], [TR(b / a, "Le coefficient est a/b, pas b/a.")]);
    const c = ri(2, 6); return VF("Complète : " + M("\\frac{1}{\\frac{" + a + "}{" + c + "}} = k") + ". Que vaut " + M("k") + " ? (fraction)", c / a, "Diviser par une fraction, c'est multiplier par son inverse : " + M("\\frac{1}{\\frac{" + a + "}{" + c + "}} = \\frac{" + c + "}{" + a + "}") + ".", "ecr-mult", [], [TR(a / c, "L'inverse de a/b est b/a.")]); };
  const divFrac = (lv) => () => { const P = lv === 1 ? [[2, 3], [3, 4], [1, 2], [4, 5]] : [[5, 6], [7, 4], [9, 10], [3, 8], [5, 12]], [a, b] = pk(P), [c, d] = pk(P); if (a * d === b * c) return null;
    return VF("Calcule " + M("\\frac{" + Fr(a, b) + "}{" + Fr(c, d) + "}") + " (fraction irréductible).", (a * d) / (b * c), M(Fr(a, b) + " \\div " + Fr(c, d) + " = " + Fr(a, b) + " \\times " + Fr(d, c) + " = " + FrS(a * d, b * c)) + ".", "div-frac", [], [TR((a * c) / (b * d), "Diviser par une fraction, c'est multiplier par son INVERSE.")]); };
  own("parenth", { 1: [old("parenth", 1, ["opposes", "trois"]), old("parenth", 1, ["oppose"]), opDiff, ecrMult(1), divFrac(1), old("parenth", 3, ["emboite"])],
    2: [old("parenth", 2, ["opposes"]), old("parenth", 2, ["trois"]), old("parenth", 3, ["crochets"]), ecrMult(2), old("parenth", 3, ["erreur"]), divFrac(2)],
    3: [old("parenth", 3, ["crochets"]), old("parenth", 3, ["emboite"]), old("parenth", 3, ["erreur"]), divFrac(2), ecrMult(3)] },
    [["Parenthèses précédées d'un signe − : −(a − b) = b − a", ["opposes", "oppose", "trois", "oppose-diff"]], ["Parenthèses emboîtées, crochets", ["crochets", "emboite"]], ["Écritures multiplicatives : x/a, inverse, quotient de fractions", ["ecr-mult", "div-frac"]], ["Repérer une erreur", ["erreur"]]],
    ["−(5x − 4), opposé d'une somme, −(a − b) = b − a, x/5 = (1/5)x, a/b ÷ c/d", "Réduire, crochets, coefficient de 3x/7, erreur de signe, quotient de fractions", "Crochets, parenthèses emboîtées, erreur, 1/(a/b), quotient de fractions"]);
  /* ---------- distrib, idrem, factor (AU.09, NC.09) ---------- */
  own("distrib", { 1: [old("distrib", 1, ["simple", "negatif", "lettre", "v27-dist-moins"]), old("distrib", 1, ["v27-dist-aire"]), old("distrib", 1, ["double1"]), old("distrib", 2, ["double"]), old("distrib", 3, ["deuxdev"])],
    2: [old("distrib", 2, ["double"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"])],
    3: [old("distrib", 3, ["degre3"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["double2"])] },
    [["Simple distributivité, erreur de signe", ["trinome", "erreur", "simple", "negatif", "lettre", "v27-dist-moins", "v27-dist-aire"]], ["Double distributivité", ["double", "double1", "double2"]], ["Développer et réduire une somme de produits", ["difference", "deuxdev"]], ["Produit de degré 3", ["degre3"]]],
    ["5(2x − 2), −2(4x − 6), x(3x − 8), aire d'un rectangle, (x + 3)(x + 5), x(2x − 1) − 3(x² + 2)", "Double distributivité, différence de produits, erreur", "Degré 3, différence de deux produits, (4x − 3)(4x + 2)"]);
  own("idrem", { 1: [old("idrem", 1, ["plus", "moins"]), old("idrem", 1, ["diff"]), old("idrem", 1, ["v27-idrem-carre", "v27-idrem-trou"]), old("idrem", 2, ["erreur"])],
    2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"])],
    3: [old("idrem", 3, ["racines"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["diffcarres"]), old("idrem", 3, ["completer"])] },
    [["(a + b)², (a − b)²", ["coef", "deuxlettres", "completer", "plus", "moins", "v27-idrem-carre", "v27-idrem-trou"]], ["(a + b)(a − b)", ["diff", "diff2", "diffcarres"]], ["Repérer une erreur", ["erreur"]], ["Calcul mental, radicaux", ["mental", "racines"]]],
    ["(x + 5)², (x − 4)², (x + 5)(x − 5), aire d'un carré, compléter, erreur", "Identités avec coefficients, compléter un carré, erreur", "(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
  own("factor", { 1: [old("factor", 1, ["carre"]), old("factor", 1, ["lettre", "nombre"]), old("factor", 1, ["erreur-id"]), old("factor", 1, ["diffcarres"]), old("factor", 1, ["maximal1"])],
    2: [old("factor", 2, ["lettre2"]), old("factor", 2, ["carre2"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["erreur-mise"]), old("factor", 2, ["diffcarres-inv", "diffcarres2"])],
    3: [old("factor", 3, ["maximal-carre"]), old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 3, ["cube"])] },
    [["Facteur commun (ax + bx, ax² + bx, facteur entre parenthèses)", ["nombre", "lettre", "lettre2", "erreur-mise", "parenthese", "maximal1", "maximal", "cube"]], ["Identité a² − b²", ["diffcarres", "diffcarres2", "diffcarres-inv", "erreur-id", "binome-identite"]], ["Carré parfait (a ± b)²", ["carre", "carre2", "maximal-carre"]]],
    ["x² + 2x + 1, 4x² + 8x, x² − 16, erreur, 5x² − 45", "10x³ − 15x², 9x² − 6x + 1, facteur entre parenthèses, 36 − x², 9x² − 4", "3x² + 6x + 3, 3x² − 12, (x − 5)² − 4, x³ − 4x"]);
  /* ---------- eq1, eq2fact, ineq1 (AU.10, NC.11, NC.12) ---------- */
  const axFrac = (lv) => () => { const a = pk(lv === 1 ? [3, 4, 6, 7, 9] : [-3, -4, -6, -8, 12]), b = R.nz(-20, 20); if (b % a === 0) return null;
    return VF("Résous " + M(a + "x = " + b) + " (solution exacte, fraction acceptée).", b / a, M("x = \\frac{" + b + "}{" + a + "}" + (FrS(b, a) === "\\frac{" + b + "}{" + a + "}" ? "" : " = " + FrS(b, a))) + ".", "ax-frac", [], [TR(a / b, "On divise par " + a + " : x = " + b + "/" + a + "."), TR(b - a, "On divise, on ne soustrait pas.")]); };
  const aSurX = (lv) => () => { const b = R.nz(-6, 6), s = R.nz(-9, 9), c = lv === 3 ? R.nz(-5, 5) : 0, a = b * s; if (lv > 1 && Math.abs(s) < 2) return null;
    const X = c ? "x" + sg(c) : "x";
    return V("Résous " + M("\\frac{" + a + "}{" + X + "} = " + b) + (c ? " (avec " + M("x \\neq " + -c) + ")" : " (avec " + M("x \\neq 0") + ")") + ".", s - c, (c ? M(X + " = \\frac{" + a + "}{" + b + "} = " + s) + ", donc " + M("x = " + (s - c)) : M("x = \\frac{" + a + "}{" + b + "} = " + s)) + ".", "a-sur-x", [], [TR(a * b, "On divise " + a + " par " + b + ", on ne multiplie pas."), TR(r6(b / a), "x = " + a + " ÷ " + b + ".")]); };
  own("eq1", { 1: [old("eq1", 1, ["simple", "negatif"]), old("eq1", 1, ["deuxcotes", "fraction"]), axFrac(1), aSurX(1), old("eq1", 2, ["erreur"])],
    2: [old("eq1", 2, ["parentheses"]), old("eq1", 2, ["carres-elimines"]), old("eq1", 2, ["decimaux"]), aSurX(2), axFrac(2), old("eq1", 2, ["erreur"])],
    3: [old("eq1", 3, ["identites"]), old("eq1", 3, ["lit-*"]), old("eq1", 3, ["parametre"]), aSurX(3)] },
    [["ax + b = cx + d (parenthèses, décimaux, carrés qui s'éliminent)", ["simple", "negatif", "deuxcotes", "fraction", "decimaux", "parentheses", "carres-elimines", "identites"]], ["ax = b, a/x = b (solution exacte)", ["ax-frac", "a-sur-x"]], ["Repérer une erreur", ["erreur"]], ["Équations littérales ou à paramètre", ["parametre", "lit-*"]]],
    ["−2x + 7 = 17, 8x − 3 = 3x − 43, 7x = −12, 42/x = 6, erreur", "Parenthèses, carrés qui s'éliminent, décimaux, a/x = b, erreur", "Identités, équations littérales, paramètre, a/(x + c) = b"]);
  own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus"]), old("eq2fact", 1, ["direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 2, ["carre-egal"])],
    2: [old("eq2fact", 2, ["carre-parfait"]), old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 1, ["direct-frac"])],
    3: [old("eq2fact", 3, ["carre-desordre"]), old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["facteur-commun"]), old("eq2fact", 3, ["carres-egaux"])] },
    [["x² = a", ["direct", "direct-plus", "direct-frac", "frac-coef"]], ["Produit nul après factorisation", ["evidence", "evidence-frac", "diffcarres1", "facteur-commun", "carre-parfait", "carre-desordre"]], ["(A)² = k, (A)² = (B)²", ["carre-egal", "carres-egaux"]]],
    ["x² + 5 = 105, x² + 10 = −6, 9x² = 4, x² = −3x, x² − 25 = 0, (x + 7)² = 64", "x² − 4x + 4 = 0, 10t² − 4t = 0, (x + 7)² = 64, 16x² = 9", "3x² − 12x + 12 = 0, (x² − 78)/3 = 1, facteur commun, (5x + 18)² = (3x + 6)²"]);
  own("ineq1", { 1: [old("ineq1", 1, ["entier"]), old("ineq1", 1, ["tester"]), old("ineq1", 1, ["ax-b"]), old("ineq1", 2, ["droite-graduee"])],
    2: [old("ineq1", 2, ["coef-negatif"]), old("ineq1", 2, ["droite-graduee"]), old("ineq1", 2, ["deux-membres"]), old("ineq1", 1, ["entier"])],
    3: [old("ineq1", 3, ["moyenne"]), old("ineq1", 3, ["tarifs"]), old("ineq1", 3, ["budget"]), old("ineq1", 2, ["deux-membres"]), old("ineq1", 2, ["droite-graduee"])] },
    [["Tester une valeur, solutions entières", ["tester", "entier"]], ["Résoudre (coefficient négatif, deux membres)", ["ax-b", "coef-negatif", "deux-membres"]], ["Représenter les solutions (intervalle, droite graduée)", ["droite-graduee"]], ["Modéliser un problème par une inéquation", ["moyenne", "tarifs", "budget"]]],
    ["Plus petit entier solution, tester des valeurs, 2x < −4, droite graduée", "Coefficient négatif, deux membres, droite graduée, entier", "Moyenne visée, deux tarifs, budget"]);
  /* ---------- formule, valnum (AU.11, AU.12, NC.08) ---------- */
  own("formule", { 1: [old("formule", 1, ["duree", "force", "pression", "moyenne", "electricite", "vitesse", "perimetre"]), old("formule", 1, ["droite"]), old("formule", 2, ["erreur"]), old("formule", 2, ["milieu", "rectangle"])],
    2: [old("formule", 2, ["acceleration", "chaleur", "gaz", "temperature"]), old("formule", 2, ["vitesse", "triangle"]), old("formule", 2, ["erreur"]), old("formule", 3, ["disque", "cone"])],
    3: [old("formule", 3, ["sphere", "cinetique", "puissance"]), old("formule", 3, ["lentille", "pythagore", "chute"]), old("formule", 2, ["gaz", "chaleur", "temperature"]), old("formule", 2, ["erreur"])] },
    [["Isoler dans un produit ou un quotient (d = vt, U = RI, p = F/S)", ["duree", "force", "pression", "moyenne", "electricite", "vitesse", "perimetre", "triangle", "gaz"]], ["Isoler dans une formule à plusieurs termes", ["droite", "acceleration", "chaleur", "milieu", "rectangle", "temperature"]], ["Avec un carré ou un inverse (racine, 1/f)", ["sphere", "cinetique", "puissance", "lentille", "cone", "pythagore", "chute", "disque"]], ["Repérer une erreur", ["erreur"]]],
    ["d = vt, U = RI, p = F/S, y = 3x + b, milieu, erreur", "v = u + at, Q = mc(f − i), A = bh/2, V = πr²h/3, erreur", "A = 4πr², K = mv²/2, 1/f = 1/p + 1/q, c² = a² + b², pV = nRT"]);
  const PHYS = [["P = U \\times I", "la puissance électrique P (en W) d'un appareil branché sous U = 230 V", (I) => 230 * I, "I", "A", [2, 3, 5, 8, 10], (I) => "P = 230 \\times " + N(I)],
    ["E_c = \\frac{1}{2} m v^2", "l'énergie cinétique E_c (en J) d'un objet de masse m = 2 kg", (v) => v * v, "v", "m/s", [3, 4, 5, 6, 10], (v) => "E_c = \\frac{1}{2} \\times 2 \\times " + N(v) + "^2"],
    ["d = \\frac{1}{2} \\times 9{,}8 \\times t^2", "la distance d (en m) parcourue en chute libre", (t) => r6(4.9 * t * t), "t", "s", [1, 2, 3, 4], (t) => "d = 4{,}9 \\times " + N(t) + "^2"],
    ["P = m \\times g", "le poids P (en N) d'un objet sur Terre, avec g = 9,8 N/kg", (m) => r6(9.8 * m), "m", "kg", [2, 5, 12, 50, 65], (m) => "P = " + N(m) + " \\times 9{,}8"],
    ["R = \\frac{U}{I}", "la résistance R (en Ω) d'un conducteur sous U = 12 V", (I) => r6(12 / I), "I", "A", [0.5, 2, 3, 4], (I) => "R = \\frac{12}{" + N(I) + "}"]];
  const phys10 = (lv) => () => { const [f, ctx, F, v, u, vals, S] = pk(PHYS), x = pk(vals); return V("On calcule " + ctx + " avec " + M(f) + ". Calcule-la pour " + M(v + " = " + N(x) + "\\ \\text{" + u + "}") + ".", F(x), M(S(x) + " = " + N(F(x))) + ".", "phys10", [], []); };
  const geo10 = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2]), r = ri(2, 6), h = ri(3, 12);
    if (t === 0) return VR("Volume d'un cylindre : " + M("V = \\pi r^2 h") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + " et " + M("h = " + h + "\\text{ cm}") + ", au cm³ près.", Math.PI * r * r * h, 1, M("V = \\pi \\times " + r + "^2 \\times " + h + " = " + r * r * h + "\\pi \\approx " + N(Math.round(Math.PI * r * r * h))) + " cm³.", "geo10");
    if (t === 1) return VR("Volume d'un cône : " + M("V = \\frac{1}{3} \\pi r^2 h") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + " et " + M("h = " + h + "\\text{ cm}") + ", au cm³ près.", (Math.PI * r * r * h) / 3, 1, M("V = \\frac{1}{3} \\pi \\times " + r + "^2 \\times " + h + " \\approx " + N(Math.round((Math.PI * r * r * h) / 3))) + " cm³.", "geo10");
    return VR("Volume d'une boule : " + M("V = \\frac{4}{3} \\pi r^3") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + ", au cm³ près.", (4 / 3) * Math.PI * r ** 3, 1, M("V = \\frac{4}{3} \\pi \\times " + r + "^3 \\approx " + N(Math.round((4 / 3) * Math.PI * r ** 3))) + " cm³.", "geo10"); };
  own("valnum", { 1: [old("valnum", 1, ["lin", "quot-rel", "paren-rel"]), old("valnum", 1, ["poly"]), old("valnum", 1, ["perim", "aire"]), phys10(1)],
    2: [old("valnum", 2, ["deux"]), old("valnum", 2, ["dec"]), phys10(2), geo10(2), old("valnum", 2, ["trapeze"])],
    3: [old("valnum", 3, ["frac"]), old("valnum", 3, ["cube", "carre"]), phys10(3), geo10(3)] },
    [["Substituer dans une expression littérale", ["deux", "dec", "frac", "cube", "carre", "lin", "quot-rel", "paren-rel", "poly"]], ["Appliquer une formule de géométrie", ["trapeze", "geo10", "perim", "aire"]], ["Appliquer une formule d'une autre discipline", ["phys10"]]],
    ["6 − 2x pour x = −2, 3x² − 6x pour x = −3, périmètre d'un rectangle, P = UI", "Relatifs, décimaux, énergie cinétique, volume d'un cylindre ou d'un cône", "x = −2/3, x³ − 2x, (a − b)², chute libre, volume d'une boule"]);

  /* =================== Proportions, évolutions, nombres =================== */
  /* ---------- pct (AU.13, AU.14, SP.01) : proportion sous ses différentes formes, partie, tout ---------- */
  const GRP = [["des élèves d'un lycée", "élèves", "sont internes"], ["des adhérents d'un club", "adhérents", "font de la compétition"], ["des habitants d'un village", "habitants", "ont plus de 60 ans"], ["des spectateurs d'un concert", "spectateurs", "sont venus en train"]];
  const pcPartie = (lv) => () => { const [g, w, v] = pk(GRP), p = pk(lv === 1 ? [10, 20, 25, 50, 75] : lv === 2 ? [12, 15, 35, 45, 64] : [2.5, 12.5, 17.5, 37.5]), T = pk(lv === 1 ? [40, 80, 120, 200, 360] : [240, 360, 480, 520, 840, 1200]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
    return V(M(PC(p)) + " " + g + " " + v + ". Il y a " + M(N(T)) + " " + w + " en tout. Combien d'entre eux " + v + " ?", x, M(PC(p) + " \\text{ de } " + N(T) + " = \\frac{" + N(p) + "}{100} \\times " + N(T) + " = " + N(x)) + ".", "pc-partie",
      [GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / p), "On multiplie le total par la proportion " + N(p / 100).replace("{,}", ",") + ".")]); };
  const pcProp = (lv) => () => { const T = pk([20, 25, 40, 50, 80, 125, 200, 250]), p = pk(lv === 1 ? [10, 20, 30, 40, 60, 75, 80] : [12, 28, 36, 44, 52, 64, 88]), x = r6((p * T) / 100); if (!Number.isInteger(x) || x === 0) return null; const [g, w] = pk(GRP);
    const t = lv === 3 ? 2 : pk([0, 1]);
    if (t === 0) return V("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Quelle proportion (en %) cela représente-t-il ?", p, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + N(p / 100) + " = " + PC(p)) + ".", "pc-prop", [GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / x), "La proportion est partie ÷ total, pas total ÷ partie."), TR(p / 100, "Donne la proportion en %, pas en écriture décimale.")]);
    if (t === 1) return VF("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Écris cette proportion sous forme de fraction irréductible.", x / T, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + FrS(x, T)) + ".", "pc-prop", [], [TR(T / x, "Partie sur total.")]);
    const a = pk([0.4, 0.6, 0.25, 0.75]), b = pk([0.3, 0.5, 0.2]); return V("Dans un lycée, " + M(PC(r6(a * 100))) + " des élèves sont en seconde, et " + M(PC(r6(b * 100))) + " des élèves de seconde font de l'allemand. Quelle proportion (en %) des élèves du lycée sont en seconde et font de l'allemand ?", r6(a * b * 100), "Proportion d'une proportion : " + M(N(a) + " \\times " + N(b) + " = " + N(r6(a * b)) + " = " + PC(r6(a * b * 100))) + ".", "pc-prop-prop", [], [TR(r6((a + b) * 100), "Les proportions se multiplient, elles ne s'additionnent pas.")]); };
  const pcTout = (lv) => () => { const p = pk(lv === 1 ? [10, 20, 25, 50] : [12, 15, 30, 35, 40, 60]), T = pk([60, 80, 120, 140, 200, 240, 300]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
    return V("Les " + M(N(x)) + " élèves qui font du latin représentent " + M(PC(p)) + " des élèves de seconde d'un lycée. Combien d'élèves de seconde y a-t-il ?", T, M(N(p / 100) + " \\times T = " + N(x)) + ", donc " + M("T = " + N(x) + " \\div " + N(p / 100) + " = " + N(T)) + ".", "pc-tout",
      [GR("Combien d'élèves représente 1 % ?", r6(x / p), M(N(x) + " \\div " + p + " = " + N(r6(x / p))) + ".")], [TR(r6((x * p) / 100), "Ici on connaît la partie : on cherche le tout, on divise par la proportion.")]); };
  own("pct", { 1: [pcPartie(1), pcProp(1), pcTout(1), gen("pct", 1, "pc-evol"), old("pct", 1, ["erreur"])],
    2: [pcPartie(2), pcProp(2), pcTout(2), old("pct", 2, ["erreur"])],
    3: [pcProp(3), pcTout(3), gen("pct", 3, "pc-depart"), pcPartie(3)] },
    [["Appliquer une proportion (partie connaissant le tout)", ["pc-partie", "pc-evol"]], ["Calculer et exprimer une proportion (décimal, fraction, %)", ["pc-prop", "pc-prop-prop"]], ["Retrouver le tout connaissant une partie", ["pc-tout", "pc-depart"]], ["Repérer une erreur", ["erreur"]]],
    ["25 % de 120, proportion en %, le tout connaissant une partie, baisse de 30 %, erreur", "35 % de 840, proportion en fraction, le tout, erreur", "Proportion d'une proportion, le tout, prix de départ, 12,5 % d'un effectif"]);
  /* ---------- tauxevol (AU.15, SP.02–SP.04) ---------- */
  own("tauxevol", { 1: [old("tauxevol", 1, ["cm-vers-taux"]), old("tauxevol", 1, ["taux-vers-cm"]), old("tauxevol", 1, ["quotient", "difference"]), old("tauxevol", 1, ["taux-deux-valeurs"]), old("tauxevol", 2, ["successives"])],
    2: [old("tauxevol", 2, ["pourcentage-de-pourcentage"]), old("tauxevol", 2, ["valeur-initiale"]), old("tauxevol", 2, ["successives"]), old("tauxevol", 1, ["taux-deux-valeurs"])],
    3: [old("tauxevol", 3, ["reciproque"]), old("tauxevol", 3, ["repetees"]), old("tauxevol", 3, ["taux-inconnu"]), old("tauxevol", 2, ["valeur-initiale"])] },
    [["Coefficient multiplicateur ; valeur initiale ou finale", ["cm-vers-taux", "taux-vers-cm", "valeur-initiale"]], ["Taux d'évolution entre deux valeurs ; variation absolue", ["quotient", "taux-deux-valeurs", "difference"]], ["Évolutions successives ; pourcentage de pourcentage", ["successives", "repetees", "taux-inconnu", "pourcentage-de-pourcentage"]], ["Taux réciproque", ["reciproque"]]],
    ["× 1,04 = + 4 %, − 6 % = × 0,94, taux entre deux valeurs, évolutions successives", "Pourcentage de pourcentage, valeur avant une baisse, taux global", "Taux réciproque, évolutions répétées, taux inconnu, valeur initiale"]);
  /* ---------- compdiff (AU.01, NC.10) ---------- */
  own("compdiff", { 1: [old("compdiff", 1, ["diff-identite"]), old("compdiff", 1, ["quotient-puissances"]), old("compdiff", 1, ["diff-fractions"]), old("compdiff", 2, ["quotient-ventes", "quotient-villes", "quotient-visites"]), old("compdiff", 2, ["racines-carres"])],
    2: [old("compdiff", 2, ["diff-carre"]), old("compdiff", 2, ["racines-carres"]), old("compdiff", 2, ["quotient-ventes"]), old("compdiff", 2, ["quotient-villes", "quotient-visites"])],
    3: [old("compdiff", 3, ["grandes-puissances"]), old("compdiff", 3, ["evolutions"]), old("compdiff", 3, ["diff-fractions-n"]), old("compdiff", 2, ["diff-carre"])] },
    [["Comparer par la différence", ["diff-identite", "diff-fractions", "diff-carre", "diff-fractions-n"]], ["Comparer par le quotient (nombres positifs)", ["quotient-puissances", "quotient-ventes", "quotient-villes", "quotient-visites", "grandes-puissances"]], ["Comparer des racines carrées, des évolutions", ["racines-carres", "evolutions"]]],
    ["A − B pour une identité, quotient de puissances, différence de fractions, rapport de ventes", "(x − k)², racines par leurs carrés, rapports (ventes, villes, visites)", "3⁴⁰ et 2⁶⁰, + 25 % puis − 25 %, différence de fractions en n"]);
  /* ---------- multdiv (NC.01) : multiples, diviseurs, pair, impair ---------- */
  const PAR = [["2n + 3", "impair", "2n + 3 = 2(n + 1) + 1"], ["n^2 + n", "pair", "n^2 + n = n(n + 1) : produit de deux entiers consécutifs, dont l'un est pair"], ["4n + 6", "pair", "4n + 6 = 2(2n + 3)"], ["3n + 1", "dépend", "pour n = 1, 3n + 1 = 4 est pair ; pour n = 2, 3n + 1 = 7 est impair"], ["(2n + 1)^2", "impair", "(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1"], ["n(n + 1)(n + 2)", "pair", "parmi trois entiers consécutifs, au moins un est pair"], ["2n + 2n + 1", "impair", "2n + 2n + 1 = 2(2n) + 1"], ["5n", "dépend", "5 × 1 = 5 est impair, 5 × 2 = 10 est pair"]];
  const pairImpair = (lv) => () => { const L = lv === 1 ? PAR.filter((x) => /^2n|^4n|^5n|^3n/.test(x[0])) : PAR.filter((x) => !/^2n \+ 3|^4n/.test(x[0])), [e, r, why] = pk(L);
    return choose("Soit " + M("n") + " un nombre entier. Le nombre " + M(e) + " est…", [["toujours pair", r === "pair"], ["toujours impair", r === "impair"], ["pair ou impair selon la valeur de " + M("n"), r === "dépend"]], M(why.split(" : ")[0]) + (why.includes(" : ") ? " : " + why.split(" : ")[1] : "") + ".", "pair-impair"); };
  const consec = (lv) => () => { const k = lv === 1 ? 3 : pk([3, 5]), n = ri(lv === 1 ? 8 : 20, lv === 1 ? 40 : 120), S = k * n + (k * (k - 1)) / 2, imp = lv === 3;
    if (imp) { const m = ri(5, 40), S2 = 3 * (2 * m + 1) + 6; return V("La somme de trois nombres impairs consécutifs vaut " + M(S2) + ". Quel est le plus petit ?", 2 * m + 1, "Trois impairs consécutifs : " + M("2k + 1") + ", " + M("2k + 3") + ", " + M("2k + 5") + " ; leur somme " + M("6k + 9 = " + S2) + " donne " + M("k = " + m) + " : le plus petit est " + (2 * m + 1) + ".", "consecutifs", [], [TR(S2 / 3, "C'est le nombre du milieu.")]); }
    return V("La somme de " + k + " nombres entiers consécutifs vaut " + M(S) + ". Quel est le plus petit de ces nombres ?", n, "Avec " + M("n, n + 1, \\ldots") + " : " + M(k + "n + " + (k * (k - 1)) / 2 + " = " + S) + ", donc " + M("n = " + n) + ".", "consecutifs", [GR("Nombre du milieu ?", n + (k - 1) / 2, M(S + " \\div " + k + " = " + (n + (k - 1) / 2)) + ".")], [TR(S / k, "C'est le nombre du milieu, pas le plus petit.")]); };
  const partage10 = (lv) => () => { const g = pk(lv === 2 ? [6, 8, 9, 12] : [14, 15, 18, 24]), [a, b] = pk([[5, 7], [4, 9], [7, 8], [3, 10], [11, 6]]), A = a * g, B = b * g;
    return V("Un fleuriste a " + A + " roses et " + B + " tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets ?", g, "Le nombre de bouquets divise " + A + " et " + B + " : c'est leur plus grand diviseur commun, " + M(A + " = " + fac(A)) + ", " + M(B + " = " + fac(B)) + ", donc " + g + " bouquets (" + a + " roses et " + b + " tulipes chacun).", "partage10", [], [TR(A * B / g, "On partage : c'est un diviseur commun, pas un multiple.")]); };
  const periodique10 = (lv) => () => { const [a, b] = pk(lv === 1 ? [[4, 6], [6, 8], [10, 15], [6, 9]] : [[12, 18], [15, 20], [18, 24], [24, 36], [21, 28]]), L = lcm(a, b);
    return V("Deux phares s'allument ensemble à minuit. L'un s'allume toutes les " + a + " secondes, l'autre toutes les " + b + " secondes. Au bout de combien de secondes s'allumeront-ils de nouveau ensemble ?", L, "Il faut un multiple commun de " + a + " et " + b + ", le plus petit : " + L + " s.", "periodique10", [], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun.")]); };
  own("multdiv", { 1: [gen("multdiv", 1, "plus-petit-multiple", /multiple/), gen("multdiv", 2, "diviseurs", /diviseurs/), pairImpair(1), consec(1), periodique10(1)],
    2: [gen("multdiv", 3, "multiples-compte", /multiples/), gen("multdiv", 2, "diviseurs", /diviseurs/), pairImpair(2), consec(2), partage10(2)],
    3: [pairImpair(3), partage10(3), periodique10(3), consec(3), gen("multdiv", 3, "multiples-compte", /multiples/)] },
    [["Multiples et diviseurs", ["diviseurs", "multiples-compte", "plus-petit-multiple"]], ["Pair, impair : écritures 2k et 2k + 1", ["pair-impair", "consecutifs"]], ["Problèmes (partages, phénomènes périodiques)", ["partage10", "periodique10"]]],
    ["Nombre de diviseurs, 2n + 3 pair ou impair, trois entiers consécutifs, deux phares", "Multiples dans un intervalle, n² + n toujours pair, entiers consécutifs, bouquets", "(2n + 1)² impair, bouquets, phares, trois impairs consécutifs"]);
  /* ---------- decarr (NC.05, NC.06) : encadrer, arrondir, chiffres significatifs ---------- */
  const enc10 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), n = lv === 1 ? 1 : 2, P = Math.pow(10, n);
    let v, nom; if (t === 0) { const d = pk([3, 7, 9, 11]), a = ri(1, d * 3); if (a % d === 0) return null; v = a / d; nom = M(Fr(a, d)); } else if (t === 1) { const k = pk([2, 3, 5, 6, 7, 10, 11, 13]); v = Math.sqrt(k); nom = M("\\sqrt{" + k + "}"); } else { v = Math.PI * pk([1, 2, 3]); nom = M(v === Math.PI ? "\\pi" : (v / Math.PI) + "\\pi"); }
    const lo = Math.floor(v * P) / P, hi = r6(lo + 1 / P), bs = pk([0, 1]);
    return V("Donne un encadrement de " + nom + " d'amplitude " + M(N(1 / P)) + " par deux décimaux : " + M("a \\le x \\le b") + ". Quelle est la borne " + (bs ? "supérieure " + M("b") : "inférieure " + M("a")) + " ?", bs ? hi : lo, nom + " ≈ " + M(N(r6(Math.round(v * 1e5) / 1e5))) + " : " + M(N(lo) + " \\le x \\le " + N(hi)) + ".", "enc10", [], [TR(Math.round(v * P) / P === (bs ? hi : lo) ? (bs ? lo : hi) : Math.round(v * P) / P, "On encadre, on n'arrondit pas.")]); };
  const arr10 = (lv) => () => { const v = r6(ri(10000, 99999) / (lv === 1 ? 1000 : 10000)), n = lv === 1 ? 1 : 2, r = Math.round(v * Math.pow(10, n)) / Math.pow(10, n); if (Math.abs(v * Math.pow(10, n + 1) % 10 - 5) < 1e-9) return null;
    return V("Arrondis " + M(N(v)) + " au " + (n === 1 ? "dixième" : "centième") + ".", r6(r), "On regarde le chiffre suivant : " + M(N(v) + " \\approx " + N(r6(r))) + ".", "arr10", [], [TR(Math.floor(v * Math.pow(10, n)) / Math.pow(10, n), "Le chiffre suivant est 5 ou plus : on arrondit au-dessus.")]); };
  const cs10 = (lv) => () => { if (lv === 3) { const r = ri(21, 89) / 10, A = Math.PI * r * r, e = Math.floor(Math.log10(A)) - 2, a3 = Math.round(A / Math.pow(10, e)) * Math.pow(10, e);
      return V("Un disque a un rayon de " + M(N(r) + "\\text{ cm}") + " (mesure donnée avec 2 chiffres significatifs). Calcule son aire et donne-la avec 3 chiffres significatifs (en cm²).", r6(a3), M("\\pi \\times " + N(r) + "^2 \\approx " + N(r6(Math.round(A * 1000) / 1000))) + " ; avec 3 chiffres significatifs : " + M(N(r6(a3))) + " cm².", "cs10", [], [TR(r6(Math.round(A * 100) / 100), "On demande 3 chiffres significatifs, pas 2 décimales.")]); }
    const m = ri(1001, 9999), v = r6(m / Math.pow(10, pk([5, 6]))), k = lv === 1 ? 2 : 3, ex = Math.floor(Math.log10(v)) - (k - 1), r = r6(Math.round(v / Math.pow(10, ex)) * Math.pow(10, ex));
    return V("Arrondis " + M(N(v)) + " avec " + k + " chiffres significatifs.", r, "Les 0 placés avant le premier chiffre non nul ne comptent pas : on garde les " + k + " premiers chiffres non nuls, " + M(N(v) + " \\approx " + N(r)) + ".", "cs10", [], [TR(r6(Math.round(v * Math.pow(10, k)) / Math.pow(10, k)), "Les chiffres significatifs commencent au premier chiffre non nul.")]); };
  const csn10 = () => { const [s, n] = pk([["0{,}0305", 3], ["0{,}004\\,20", 3], ["12{,}50", 4], ["0{,}7", 1], ["3{,}020", 4], ["0{,}000\\,18", 2], ["1{,}05", 3]]);
    return V("Combien de chiffres significatifs a l'écriture " + M(s) + " ?", n, "On compte à partir du premier chiffre non nul ; les 0 écrits à la fin, après la virgule, comptent : " + n + ".", "csn10", [], []); };
  const balayage = (lv) => () => { const k = pk([2, 3, 5, 7, 10]), n = lv === 2 ? 1 : 2, P = Math.pow(10, n), lo = Math.floor(Math.sqrt(k) * P) / P, hi = r6(lo + 1 / P);
    return V("Par balayage : " + M(N(lo) + "^2 = " + N(r6(lo * lo))) + " et " + M(N(hi) + "^2 = " + N(r6(hi * hi))) + ". Donne la borne supérieure de l'encadrement de " + M("\\sqrt{" + k + "}") + " d'amplitude " + M(N(1 / P)) + ".", hi, M(N(r6(lo * lo)) + " < " + k + " < " + N(r6(hi * hi))) + ", donc " + M(N(lo) + " < \\sqrt{" + k + "} < " + N(hi)) + ".", "balayage", [], [TR(lo, "On demande la borne supérieure.")]); };
  own("decarr", { 1: [enc10(1), arr10(1), cs10(1), csn10],
    2: [enc10(2), arr10(2), cs10(2), balayage(2)],
    3: [balayage(3), cs10(3), enc10(3), arr10(2)] },
    [["Encadrer un réel par des décimaux (amplitude 10⁻ⁿ)", ["enc10", "balayage"]], ["Arrondir à une précision donnée", ["arr10"]], ["Chiffres significatifs", ["cs10", "csn10"]]],
    ["Encadrer 7/3 ou √5 au dixième, arrondir, 2 chiffres significatifs, compter les chiffres significatifs", "Encadrer au centième, arrondir, 3 chiffres significatifs, balayage", "Encadrer √k au centième par balayage, aire avec 3 chiffres significatifs"]);
  /* ---------- rac (NC.07) : racines carrées ---------- */
  const racProd = (lv) => () => { const t = lv === 1 ? 0 : pk([0, 1]), [a, b, r] = pk(lv === 1 ? [[2, 8, 4], [3, 12, 6], [5, 20, 10], [2, 18, 6], [3, 27, 9]] : [[6, 24, 12], [5, 45, 15], [7, 28, 14], [8, 18, 12], [12, 27, 18]]);
    if (t === 0) return V("Calcule " + M("\\sqrt{" + a + "} \\times \\sqrt{" + b + "}") + ".", r, M("\\sqrt{" + a + "} \\times \\sqrt{" + b + "} = \\sqrt{" + a * b + "} = " + r) + ".", "rac-prod", [], [TR(r6(Math.sqrt(a + b)), "√a × √b = √(ab), pas √(a + b).")]);
    const b2 = ri(3, 9); return V("Calcule " + M("\\frac{\\sqrt{" + a * b2 * b2 + "}}{\\sqrt{" + a + "}}") + ".", b2, M("\\frac{\\sqrt{" + a * b2 * b2 + "}}{\\sqrt{" + a + "}} = \\sqrt{" + b2 * b2 + "} = " + b2) + ".", "rac-prod", [], []); };
  const racSimpl = (lv) => () => { const s = pk([2, 3, 5, 6, 7]), k = ri(2, lv === 1 ? 5 : 9);
    if (lv < 3) return V("Écris " + M("\\sqrt{" + k * k * s + "}") + " sous la forme " + M("a\\sqrt{" + s + "}") + ". Que vaut " + M("a") + " ?", k, M("\\sqrt{" + k * k * s + "} = \\sqrt{" + k * k + " \\times " + s + "} = " + k + "\\sqrt{" + s + "}") + ".", "rac-simpl", [GR("Plus grand carré parfait qui divise " + k * k * s + " ?", k * k, k * k + ".")], [TR(k * k, "a est la racine du carré : √" + k * k + " = " + k + ".")]);
    const k2 = ri(2, 7); if (k2 === k) return null; return V("Écris " + M("\\sqrt{" + k * k * s + "} + \\sqrt{" + k2 * k2 * s + "}") + " sous la forme " + M("a\\sqrt{" + s + "}") + ". Que vaut " + M("a") + " ?", k + k2, M(k + "\\sqrt{" + s + "} + " + k2 + "\\sqrt{" + s + "} = " + (k + k2) + "\\sqrt{" + s + "}") + ".", "rac-simpl", [], [TR(r6(Math.sqrt((k * k + k2 * k2) * s)), "√a + √b n'est pas √(a + b) : simplifie chaque racine.")]); };
  const racAbs = (lv) => () => { const a = -ri(3, 12), t = lv === 1 ? 0 : 1;
    if (t === 0) return V("Calcule " + M("\\sqrt{(" + a + ")^2}") + ".", -a, M("\\sqrt{(" + a + ")^2} = \\sqrt{" + a * a + "} = " + -a) + " (et non " + a + " : " + M("\\sqrt{x^2} = |x|") + ").", "rac-abs", [], [TR(a, "Une racine carrée est positive : √(x²) = |x|.")]);
    const x = ri(1, 9), b = ri(x + 1, x + 9); return V("Pour " + M("x = " + x) + ", calcule " + M("\\sqrt{(x - " + b + ")^2}") + ".", b - x, M("\\sqrt{(" + x + " - " + b + ")^2} = |" + (x - b) + "| = " + (b - x)) + ".", "rac-abs", [], [TR(x - b, "√(A²) = |A| est positif.")]); };
  own("rac", { 1: [racProd(1), racSimpl(1), racAbs(1), old("rac", 1, ["jardin", "terrain", "carrelage"]), old("rac", 1, ["racine-fraction", "racine-decimal"])],
    2: [racProd(2), racSimpl(2), racAbs(2), old("rac", 2, ["perimetre-salle", "perimetre-champ", "perimetre-tapis"]), old("rac", 2, ["erreur"])],
    3: [racSimpl(3), racProd(2), old("rac", 3, ["cube-aire", "deux-carres", "meme-aire-*"]), racAbs(2)] },
    [["Calculer avec des racines carrées (√a × √b, √(a²) = |a|, √(4/9), erreur)", ["rac-prod", "rac-abs", "racine-fraction", "racine-decimal", "erreur"]], ["Écrire a√b", ["rac-simpl"]], ["Problèmes (côtés, aires, volumes)", ["cube-aire", "meme-aire-rectangle", "deux-carres", "meme-aire-terrasse", "jardin", "terrain", "carrelage", "perimetre-salle", "perimetre-champ", "perimetre-tapis"]]],
    ["√3 × √12, √50 = a√2, √((−7)²), côté d'un carré", "√6 × √24, √(ab²)/√a, a√b, |x − b|, carré de même aire", "√18 + √50 = a√2, problèmes d'aires et de volumes"]);

  /* =================== Fonctions =================== */
  /* ---------- fimg (AU.17, AN.01) : équation de courbe, images, antécédents ---------- */
  const FF = [(a, b) => ["x^2" + sg(a), (x) => x * x + a], (a, b) => [a + "x^2" + sg(b), (x) => a * x * x + b], (a, b) => ["(x" + sg(a) + ")(x" + sg(b) + ")", (x) => (x + a) * (x + b)], (a, b) => [a + "x" + sg(b), (x) => a * x + b]];
  const appartient10 = (lv) => () => { const a = R.nz(-5, 5), b = R.nz(-4, 4), [e, f] = pk(lv === 1 ? FF.slice(0, 1).concat(FF.slice(3)) : FF)(a, b), x = R.nz(-4, 4), ok = pk([true, false]), y = ok ? f(x) : f(x) + R.nz(-3, 3);
    return choose("On note " + M("\\mathcal{C}") + " la courbe représentative de la fonction " + M("f(x) = " + e) + ". Le point " + M("A(" + x + " \\,;\\, " + y + ")") + " appartient-il à " + M("\\mathcal{C}") + " ?", [["Oui", ok, "Calcule f(" + x + ") et compare avec l'ordonnée de A."], ["Non", !ok, "Calcule f(" + x + ") et compare avec l'ordonnée de A."]], M("f(" + x + ") = " + f(x)) + (ok ? " : c'est l'ordonnée de A, donc A est sur la courbe." : " ≠ " + y + " : A n'est pas sur la courbe."), "appartient10"); };
  const coord10 = (lv) => () => { const a = R.nz(-5, 5), b = R.nz(-4, 4), [e, f] = pk(lv === 1 ? FF.slice(0, 2) : FF)(a, b);
    if (lv < 3) { const x = R.nz(-4, 4); return V("Le point " + M("B") + " d'abscisse " + M(x) + " est sur la courbe de " + M("f(x) = " + e) + ". Quelle est son ordonnée ?", f(x), M("y_B = f(" + x + ") = " + f(x)) + ".", "coord10", [], [TR(-f(x), "Attention aux signes : mets " + x + " entre parenthèses.")]); }
    const m = ri(2, 5), p = R.nz(-6, 6), y0 = R.nz(-9, 9), x0 = r6((y0 - p) / m); if (!Number.isInteger(x0)) return null;
    return V("Le point " + M("C") + " d'ordonnée " + M(y0) + " est sur la droite d'équation " + M("y = " + m + "x" + sg(p)) + ". Quelle est son abscisse ?", x0, M(m + "x" + sg(p) + " = " + y0) + ", donc " + M("x = " + x0) + ".", "coord10", [], [TR(m * y0 + p, "On connaît l'ordonnée : on résout une équation.")]); };
  own("fimg", { 1: [old("fimg", 1, ["lire-image"]), old("fimg", 1, ["preimage-aff"]), old("fimg", 1, ["image-poly", "ordonnee-origine"]), appartient10(1), coord10(1), old("fimg", 2, ["preimage-carre"])],
    2: [old("fimg", 2, ["erreur"]), old("fimg", 2, ["preimage-carre"]), appartient10(2), coord10(2), old("fimg", 2, ["lire-preimages", "image-racine"])],
    3: [old("fimg", 3, ["compose"]), old("fimg", 3, ["parametre"]), appartient10(3), coord10(3), old("fimg", 2, ["preimage-carre"])] },
    [["Calculer ou lire une image", ["image-racine", "erreur", "compose", "image-poly", "ordonnee-origine", "lire-image"]], ["Antécédents par le calcul ou sur le graphique", ["preimage-carre", "lire-preimages", "preimage-aff"]], ["Exploiter l'équation d'une courbe (appartenance, coordonnées)", ["appartient10", "coord10", "parametre"]]],
    ["Lire f(1), antécédent par f(x) = −x + 6, f(−4), A sur la courbe ?, ordonnée d'un point", "Erreur de signe, antécédents, appartenance, coordonnées", "f(f(−2)), paramètre, appartenance, abscisse d'un point d'une droite"]);
  /* ---------- lectgraph (AU.16, AN.04, AN.06, AN.08, AN.09) ---------- */
  own("lectgraph", { 1: [old("lectgraph", 1, ["lire-image", "ordonnee"]), old("lectgraph", 1, ["lire-antecedent"]), old("lectgraph", 1, ["zero", "nb-zeros"]), old("lectgraph", 2, ["valeur-max", "valeur-min"]), old("lectgraph", 3, ["signe-graph"])],
    2: [old("lectgraph", 2, ["nb-solutions", "symetrie"]), old("lectgraph", 2, ["max-intervalle", "min-intervalle"]), old("lectgraph", 2, ["decroissance", "max-local"]), old("lectgraph", 2, ["valeur-min", "valeur-max"]), old("lectgraph", 3, ["f-egal-g"])],
    3: [old("lectgraph", 3, ["signe-graph"]), old("lectgraph", 3, ["f-de-f"]), old("lectgraph", 3, ["f-sup-g"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["variations"])] },
    [["Lire des images et des antécédents", ["lire-image", "lire-antecedent", "ordonnee", "zero", "nb-zeros", "nb-solutions", "symetrie", "f-de-f"]], ["Variations, extremums", ["max-intervalle", "valeur-min", "min-intervalle", "valeur-max", "decroissance", "max-local", "variations"]], ["Résoudre graphiquement (f(x) = g(x), f(x) > g(x), signe)", ["signe-graph", "f-sup-g", "f-egal-g"]]],
    ["Lire f(2), f(0), résoudre f(x) = −3, racines, maximum, signe", "Nombre de solutions, maximum sur un intervalle, décroissance, f(x) = g(x)", "f(x) < 0, f(f(1)), f(x) > g(x), f(x) = g(x), intervalle où f croît"]);
  /* ---------- affine (AU.18, AN.11) ---------- */
  const reconnaitre10 = (lv) => () => { const a = R.nz(-6, 6), b = R.nz(-9, 9), c = ri(2, 7), lin = lv === 2 && pk([0, 1]);
    const good = lin ? [M("f(x) = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x"), "linéaire"] : pk([[M("f(x) = \\frac{" + a + "x" + sg(b) + "}{" + c + "}"), "affine"], [M("f(x) = " + b + sg(a) + "x"), "affine"], [M("f(x) = " + c + "(x" + sg(b) + ")"), "affine"]]);
    const bad = sh([[M("g(x) = " + a + "x^2" + sg(b)), false, "x est au carré : la courbe n'est pas une droite."], [M("h(x) = \\frac{" + c + "}{x}" + sg(b)), false, "x est au dénominateur : ce n'est pas une fonction affine."], [M("k(x) = \\sqrt{x}" + sg(b)), false, "Racine de x : pas une fonction affine."]]).slice(0, 2);
    return choose("Laquelle de ces fonctions est " + (lin ? "linéaire" : "affine") + " (représentée par une droite" + (lin ? " qui passe par l'origine" : "") + ") ?", sh([[good[0], true]].concat(bad)), "Une fonction affine s'écrit " + M("ax + b") + (lin ? " ; elle est linéaire si " + M("b = 0") : "") + " : " + good[0] + ".", "reconnaitre10"); };
  own("affine", { 1: [reconnaitre10(1), old("affine", 1, ["image", "image-lue"]), old("affine", 1, ["b-lu"]), old("affine", 1, ["pente"]), old("affine", 2, ["antecedent"])],
    2: [old("affine", 2, ["expression"]), old("affine", 2, ["antecedent"]), old("affine", 2, ["pente-fraction"]), reconnaitre10(2), old("affine", 3, ["forfaits"])],
    3: [old("affine", 3, ["parallele"]), old("affine", 3, ["f-sup-g-droites"]), old("affine", 3, ["temperature", "forfaits"]), old("affine", 3, ["expression-fraction"]), old("affine", 2, ["antecedent"])] },
    [["Reconnaître une fonction affine ou linéaire", ["reconnaitre10"]], ["Expression à partir de deux points ou du graphique", ["pente", "b-lu", "expression", "expression-lue", "graphe", "pente-fraction", "expression-fraction", "parallele"]], ["Images, antécédents", ["antecedent", "image", "image-lue"]], ["Problèmes (comparer deux tarifs, conversions)", ["forfaits", "temperature", "f-sup-g-droites"]]],
    ["Reconnaître une fonction affine, f(4), lire f(−4), lire b, pente par deux images, antécédent", "f(x) à partir de deux images, antécédent, pente fractionnaire, linéaire, forfaits", "Droite parallèle, f(x) ≤ g(x) lu, Fahrenheit, ordonnée à l'origine fractionnaire"]);
  const sens10 = (lv) => () => { const t = lv === 3 ? 1 : 0;
    if (t === 0) { const k = pk([2, 3]), m = pk([4, 5, 7]), sgn = pk([1, -1]), a = lv === 1 ? R.nz(-5, 5) : (sgn * k) / m, b = R.nz(-9, 9), A = lv === 1 ? String(a) : FrS(sgn * k, m);
      return choose("La fonction " + M("f(x) = " + A + "x" + sg(b)) + " est…", [["croissante sur ℝ", a > 0], ["décroissante sur ℝ", a < 0], ["constante sur ℝ", false, "Le coefficient de x n'est pas nul."]], "Le coefficient directeur " + M(A) + " est " + (a > 0 ? "positif : f est croissante." : "négatif : f est décroissante."), "sens10"); }
    const x1 = ri(-5, 0), x2 = x1 + ri(2, 6), y1 = R.nz(-9, 9), y2 = y1 + R.nz(-8, 8);
    return choose("Une fonction affine " + M("f") + " vérifie " + M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + ". Elle est…", [["croissante", y2 > y1], ["décroissante", y2 < y1]], "De " + x1 + " à " + x2 + ", l'image passe de " + y1 + " à " + y2 + " : f est " + (y2 > y1 ? "croissante" : "décroissante") + " (coefficient " + M(FrS(y2 - y1, x2 - x1)) + ").", "sens10"); };
  own("affzero", { 1: [old("affzero", 1, ["signe+"]), old("affzero", 1, ["zero"]), old("affzero", 1, ["bougie", "reservoir"]), sens10(1)],
    2: [old("affzero", 2, ["signe-"]), old("affzero", 2, ["zerofrac"]), old("affzero", 2, ["large"]), sens10(2)],
    3: [old("affzero", 3, ["trottinette"]), old("affzero", 3, ["develop"]), old("affzero", 3, ["fg"]), sens10(3)] },
    [["Racine d'une fonction affine", ["zero", "zerofrac", "bougie", "reservoir"]], ["Signe ; inéquation", ["signe+", "signe-", "large", "develop", "fg"]], ["Sens de variation", ["sens10"]], ["Problèmes", ["trottinette"]]],
    ["f(x) > 0, racine, bougie qui raccourcit, croissante ou décroissante", "Signe avec coefficient négatif, racine fractionnaire, inéquation large, sens de variation", "Deux formules, développer puis résoudre, f(x) > g(x), sens d'après deux valeurs"]);
  /* ---------- modaff (AN.02) ---------- */
  own("modaff", { 1: [old("modaff", 1, ["piscine", "musique"]), old("modaff", 1, ["taxi"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 1, ["forfait"])],
    2: [old("modaff", 2, ["location"]), old("modaff", 2, ["expr-seance", "expr-km"]), old("modaff", 2, ["abonnement"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 3, ["reservoir"])],
    3: [old("modaff", 3, ["benefice"]), old("modaff", 3, ["bougie"]), old("modaff", 3, ["reservoir"]), old("modaff", 2, ["location"])] },
    [["Calculer avec un modèle affine", ["piscine", "musique", "forfait"]], ["Retrouver la part fixe et le prix unitaire", ["velos", "cartes", "bougie"]], ["Écrire le modèle, comparer deux offres", ["expr-seance", "expr-km", "location", "abonnement"]], ["Seuil, rentabilité", ["taxi", "benefice", "reservoir"]]],
    ["Coût d'un abonnement, km possibles en taxi, part fixe et prix unitaire", "Comparer deux offres, écrire C(x), seuil de rentabilité d'un abonnement", "Bénéfice, bougie, réservoir, deux offres de location"]);
  /* ---------- absval (AN.03, AN.13) ---------- */
  own("absval", { 1: [old("absval", 1, ["image", "calcul"]), old("absval", 1, ["eq-simple"]), old("absval", 1, ["droite", "altitude", "temperature"]), old("absval", 3, ["distance-inf"])],
    2: [old("absval", 2, ["isoler", "impossible"]), old("absval", 2, ["preimage", "eq-lin"]), old("absval", 3, ["distance-inf"]), old("absval", 1, ["droite", "altitude", "temperature"])],
    3: [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup", "inequation"]), old("absval", 3, ["milieu", "verif"]), old("absval", 1, ["image"])] },
    [["Valeur absolue, distance, image", ["calcul", "droite", "altitude", "temperature", "image"]], ["Équations avec une valeur absolue", ["eq-simple", "isoler", "impossible", "preimage", "eq-lin", "milieu", "verif"]], ["Inéquations (distance à un nombre)", ["plus-proche", "distance-sup", "distance-inf", "inequation"]]],
    ["|−4| − |1 − 3|, distance sur une droite graduée, |x − 6| = 3, |x − 4| < 5", "3|x − 2| − 8 = 7, pas de solution, antécédents, distance", "|x − 4| ≤ |x − 2|, |3x + 5| ≥ 3, |x + 1| = |x − 1|, image"]);
  /* ---------- ensembles (NC.03, NC.04, AU.19) ---------- */
  own("ensembles", { 1: [old("ensembles", 1, ["ecrire-int"]), old("ensembles", 1, ["compte-ferme", "compte-ouvert"]), old("ensembles", 1, ["plus-grand-entier", "plus-petit-entier"]), old("ensembles", 2, ["union"])],
    2: [old("ensembles", 2, ["inter"]), old("ensembles", 2, ["inter-compte"]), old("ensembles", 2, ["union"]), old("ensembles", 2, ["complement"]), old("ensembles", 3, ["double-ineq"])],
    3: [old("ensembles", 3, ["double-ineq"]), old("ensembles", 3, ["distance"]), old("ensembles", 3, ["inter-infini"]), old("ensembles", 2, ["inter"])] },
    [["Écrire un intervalle", ["ecrire-int"]], ["Entiers d'un intervalle", ["compte-ferme", "compte-ouvert", "plus-grand-entier", "plus-petit-entier", "inter-compte", "inter-infini"]], ["Intersection, réunion, complémentaire", ["inter", "union", "complement"]], ["Inégalités, distance", ["double-ineq", "distance"]]],
    ["−2 ≤ x ≤ 3 en intervalle, entiers de [−4 ; 5], plus grand entier, réunion", "Intersection, entiers communs, réunion, complémentaire, double inégalité", "−3 < 2x − 1 ≤ 9, distance à −6, intersection infinie"]);
  /* ---------- fref (AN.03, AN.07, AN.13, AN.14) ---------- */
  const cube10 = (lv) => () => { const t = lv === 1 ? 0 : 1, a = R.nz(-5, 5);
    if (t === 0) return V("Résous " + M("x^3 = " + a * a * a) + ".", a, "La fonction cube est strictement croissante : une seule solution, " + M("x = " + a) + " car " + M("(" + a + ")^3 = " + a * a * a) + ".", "cube10", [], [TR(-a, "Le cube d'un nombre négatif est négatif.")]);
    const b = R.nz(-5, 5), a2 = -Math.abs(a); if (Math.abs(a2) === Math.abs(b)) return null; const big = Math.max(a2, b);
    return V("Sans calculer, lequel des deux nombres " + M(a2) + " et " + M(b) + " a le plus grand cube ? Donne ce nombre.", big, "La fonction cube est croissante sur ℝ : le plus grand nombre a le plus grand cube, " + M(big) + ".", "cube10", [], [TR(Math.abs(a2) > Math.abs(b) ? a2 : b, "Le cube garde l'ordre (contrairement au carré).")]); };
  own("fref", { 1: [old("fref", 1, ["carre-egal", "carre-negatif"]), old("fref", 1, ["comparer-carres", "carre-lu"]), old("fref", 1, ["inverse-lu", "comparer-inverses", "comparer-inverses-neg"]), old("fref", 2, ["racine-lue"]), cube10(1)],
    2: [old("fref", 2, ["carre-sup", "carre-inf"]), old("fref", 2, ["carre-droite"]), old("fref", 2, ["racine-droite", "racine-lue"]), old("fref", 2, ["racine-inf", "racine-sup"]), old("fref", 3, ["inverse-inf"]), cube10(2)],
    3: [old("fref", 3, ["encadrer-0", "encadrement-carre"]), old("fref", 3, ["inverse-inf", "inverse-sup"]), old("fref", 3, ["encadrer-inverse", "inverse-droite"]), old("fref", 2, ["racine-sup", "racine-inf"])] },
    [["Fonction carré", ["carre-egal", "carre-negatif", "comparer-carres", "carre-lu", "carre-sup", "carre-inf", "carre-droite", "encadrer-0", "encadrement-carre"]], ["Fonction inverse", ["inverse-lu", "comparer-inverses", "comparer-inverses-neg", "inverse-inf", "inverse-sup", "encadrer-inverse", "inverse-droite"]], ["Fonctions racine carrée et cube", ["racine-droite", "racine-lue", "racine-inf", "racine-sup", "cube10"]]],
    ["x² = 144, x² = −64, comparer des carrés, des inverses, √x lu, x³ = −8", "x² > 16, x² ≤ 9, √x ≤ 9, x² = 2x lu, 1/x < 0,5, comparer des cubes", "Encadrer x² et 1/x, 1/x > 5, 1/x = x lu, √x ≥ 9"]);
  /* ---------- tabsignes (AN.05) ---------- */
  const valInterdite10 = (lv) => () => { const a = ri(1, 5), b = R.nz(-9, 9), c = ri(2, 6), d = R.nz(-12, 12); const vi = -d / c;
    return VF("Pour quelle valeur de " + M("x") + " le quotient " + M("\\frac{" + a + "x" + sg(b) + "}{" + c + "x" + sg(d) + "}") + " n'est-il pas défini (valeur interdite) ?", vi, "Le dénominateur s'annule : " + M(c + "x" + sg(d) + " = 0") + ", " + M("x = " + FrS(-d, c)) + ".", "valeur-interdite10", [], [TR(-b / a, "La valeur interdite annule le DÉNOMINATEUR.")]); };
  const lireTab10 = (lv) => () => { const p = R.nz(-6, 6), q = p + ri(2, 7), quot = pk([0, 1]), neg = pk([0, 1]), op = pk([">", "<"]);
    const s = (x) => (neg ? -1 : 1) * (x - p) * (x - q), mid = s((p + q) / 2) > 0 ? "+" : "-", out = mid === "+" ? "-" : "+";
    const tab = "\\begin{array}{c|ccccccc} x & -\\infty & & " + p + " & & " + q + " & & +\\infty \\\\ \\hline \\text{signe} & & " + out + " & 0 & " + mid + " & " + (quot ? "\\|" : "0") + " & " + out + " & \\end{array}";
    const want = op === ">" ? "+" : "-", ivs = mid === want ? [[p, false, q, false]] : [[-Infinity, false, p, false], [q, false, Infinity, false]];
    return QS("Voici le tableau de signes d'une expression " + M(quot ? "Q(x)" : "P(x)") + (quot ? " (la double barre marque une valeur interdite)" : "") + " : " + M(tab) + ". Résous " + M((quot ? "Q(x) " : "P(x) ") + op + " 0") + ". Donne l'ensemble des solutions (intervalle ou réunion d'intervalles).", ivs, "On lit les intervalles où le signe est « " + want + " », bornes exclues (inégalité stricte) : " + M(SolSet.show(ivs, true)) + ".", { ctx: quot ? "lire-tab-quot10" : "lire-tab10", guide: [], traps: [] }); };
  own("tabsignes", { 1: [old("tabsignes", 1, ["valeurs-ligne"]), old("tabsignes", 1, ["zero-affine", "signe-affine"]), valInterdite10(1), lireTab10(1)],
    2: [old("tabsignes", 2, ["factoriser"]), old("tabsignes", 2, ["produit-negatif", "produit"]), old("tabsignes", 1, ["signe-affine"]), old("tabsignes", 3, ["quotient"]), lireTab10(2)],
    3: [old("tabsignes", 3, ["quotient-negatif", "quotient"]), old("tabsignes", 3, ["ramener"]), old("tabsignes", 2, ["produit-negatif"]), lireTab10(3)] },
    [["Signe d'une fonction affine ; valeurs à placer ; valeur interdite", ["zero-affine", "signe-affine", "valeurs-ligne", "valeur-interdite10"]], ["Signe d'un produit", ["produit", "produit-negatif", "factoriser", "lire-tab10"]], ["Signe d'un quotient", ["quotient", "quotient-negatif", "lire-tab-quot10"]], ["Se ramener à une comparaison à 0", ["ramener"]]],
    ["Valeurs à placer dans le tableau, racine d'une fonction affine, valeur interdite, lire un tableau de signes", "2x² + 10x > 0, produit, signe affine, quotient, lire un tableau", "Quotient négatif, 6/(x − 5) ≤ −2, produit, lire un tableau"]);
  /* ---------- tabvar (AN.08, AN.09, AN.12) ---------- */
  const optim10 = (lv) => () => { const P = pk([20, 24, 28, 36, 40]), h = P / 4, A = h * h;
    return Object.assign(V("Un rectangle a un périmètre de " + M(P + "\\text{ cm}") + ". Si une de ses dimensions mesure " + M("x") + " cm, son aire vaut " + M("A(x) = x(" + P / 2 + " - x)") + ". Tableau de variations de " + M("A") + " sur " + M("[0 \\,;\\, " + P / 2 + "]") + " : " + M("\\begin{array}{c|ccccc} x & 0 & & " + h + " & & " + P / 2 + " \\\\ \\hline A(x) & 0 & \\nearrow & " + A + " & \\searrow & 0 \\end{array}") + ". Quelle est l'aire maximale (en cm²) ?", A, "Le maximum se lit dans le tableau : " + M(A) + " cm², atteint pour " + M("x = " + h) + " (le rectangle est un carré).", "optim10", [], [TR(h, "On demande l'aire maximale, pas la valeur de x.")]), { shownOk: true }); }; /* lecture du maximum dans le tableau : voulu */
  own("tabvar", { 1: [old("tabvar", 1, ["comparer"]), old("tabvar", 1, ["decroissante", "croissante"]), old("tabvar", 1, ["maximum", "minimum"]), old("tabvar", 3, ["image-intervalle"])],
    2: [old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["zeros"]), old("tabvar", 3, ["image-intervalle"]), optim10(2)],
    3: [old("tabvar", 3, ["image-intervalle"]), old("tabvar", 3, ["nb-solutions-partiel"]), optim10(3), old("tabvar", 2, ["extremum-partiel"])] },
    [["Lire un tableau de variations (sens, extremums)", ["decroissante", "croissante", "maximum", "minimum", "extremum-partiel"]], ["Comparer des images, nombre de solutions", ["comparer", "nb-solutions", "nb-solutions-partiel", "zeros"]], ["Image d'un intervalle, encadrement", ["image-intervalle"]], ["Optimisation", ["optim10"]]],
    ["Comparer f(a) et f(b), intervalle où f décroît, maximum, encadrer f(x)", "Extremum sur une partie, nombre de solutions, encadrement, aire maximale", "Image d'un intervalle, solutions sur une partie, aire maximale, extremum"]);

  /* =================== Géométrie =================== */
  /* ---------- cart (GE.04) : distance, milieu ---------- */
  const nature10 = () => { for (let k = 0; k < 40; k++) { const A = [R.nz(-4, 4), R.nz(-4, 4)], u = [R.nz(-4, 4), R.nz(-4, 4)], t = pk([0, 1, 2]);
      const v = t === 0 ? [-u[1], u[0]] : t === 1 ? [u[1], u[0]] : [u[0] + ri(1, 2), u[1] - ri(1, 2)];
      const B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + v[0], A[1] + v[1]], d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2, ab = d2(A, B), ac = d2(A, C), bc = d2(B, C);
      if (!ab || !ac || !bc || [A, B, C].some((P) => Math.abs(P[0]) > 7 || Math.abs(P[1]) > 7)) continue;
      const rect = ab + ac === bc, iso = ab === ac; if (t === 0 && (!rect || iso)) continue; if (t === 1 && (!iso || rect)) continue; if (t === 2 && (iso || rect || ab + bc === ac || ac + bc === ab || ab === bc || ac === bc)) continue;
      return choose("Dans un repère orthonormé, on donne " + M("A(" + A.join(" \\,;\\, ") + ")") + ", " + M("B(" + B.join(" \\,;\\, ") + ")") + " et " + M("C(" + C.join(" \\,;\\, ") + ")") + ". Le triangle " + M("ABC") + " est…", [["rectangle en A", t === 0], ["isocèle en A (et pas rectangle)", t === 1], ["ni rectangle ni isocèle", t === 2]], M("AB^2 = " + ab) + ", " + M("AC^2 = " + ac) + ", " + M("BC^2 = " + bc) + (t === 0 ? " : " + M(ab + " + " + ac + " = " + bc) + ", rectangle en A (réciproque de Pythagore)." : t === 1 ? " : AB = AC, isocèle en A." : " : aucune égalité."), "nature10"); }
    return null; };
  own("cart", { 1: [old("cart", 1, ["cart-n1-*", "v27-phare"]), old("cart", 1, ["cart-n2-*"]), old("cart", 1, ["v27-cart-inv"]), old("cart", 2, ["parallelogramme"])],
    2: [old("cart", 2, ["parallelogramme"]), old("cart", 2, ["partage"]), old("cart", 2, ["symetrique"]), old("cart", 1, ["v27-phare", "cart-n1-*"]), nature10],
    3: [old("cart", 3, ["equidistant"]), nature10, old("cart", 2, ["partage"]), old("cart", 2, ["symetrique"]), old("cart", 2, ["parallelogramme"])] },
    [["Distance entre deux points ; nature d'un triangle", ["cart-n1-*", "v27-phare", "equidistant", "nature10"]], ["Milieu d'un segment, symétrique", ["cart-n2-*", "v27-cart-inv", "symetrique"]], ["Problèmes (parallélogramme, partage)", ["parallelogramme", "partage"]]],
    ["Distance AB, milieu, extrémité connaissant le milieu, quatrième sommet", "Parallélogramme, partage d'un segment, symétrique, distance, nature d'un triangle", "Point équidistant sur un axe, nature d'un triangle, partage, symétrique"]);
  /* ---------- droites (GE.08–GE.12) ---------- */
  const deuxPts10 = (lv) => () => { const m = lv === 1 ? R.nz(-3, 3) : pk([-2, -1, 1, 2]) / pk([2, 3]), x1 = ri(-4, 1), x2 = x1 + (lv === 1 ? ri(1, 4) : pk([2, 3, 6])), p = R.nz(-5, 5), y1 = r6(m * x1 + p), y2 = r6(m * x2 + p); if (!Number.isInteger(y1) || !Number.isInteger(y2)) return null; const t = pk([0, 1]);
    return (t ? VF : V)("La droite " + M("(AB)") + " passe par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Son équation réduite est " + M("y = mx + p") + ". Que vaut " + M(t ? "m" : "p") + " ?" + (t ? " (fraction acceptée)" : ""), t ? m : p, M("m = \\frac{" + y2 + " - " + NP(y1) + "}{" + x2 + " - " + NP(x1) + "} = " + FrS(y2 - y1, x2 - x1)) + ", puis " + M("p = y_A - m x_A = " + N(p)) + ".", "deux-points10", [GR("Pente m ?", m, M(FrS(y2 - y1, x2 - x1)) + ".")], [TR(r6(1 / m), "m = (différence des y) ÷ (différence des x).")]); };
  const penteLue10 = (lv) => () => { const a = R.nz(-6, 6), b = R.nz(-5, 5), c = R.nz(-9, 9); if (b === 1) return null;
    return VF("Quelle est la pente de la droite d'équation cartésienne " + M(a + "x" + sg(b) + "y" + sg(c) + " = 0") + " ? (fraction acceptée)", -a / b, "On isole " + M("y") + " : " + M((b === 1 ? "" : b === -1 ? "-" : b) + "y = " + -a + "x" + sg(-c)) + ", donc " + M("y = " + FrS(-a, b) + "x" + (c ? " + " + FrS(-c, b) : "")) + " : pente " + M(FrS(-a, b)) + ".", "pente-lue10", [], [TR(a / b, "Attention au signe : on passe ax de l'autre côté."), TR(-b / a, "La pente est −a/b.")]); };
  const paraSec10 = (lv) => () => { const m = R.nz(-4, 4), p = R.nz(-6, 6), k = pk([2, 3, -2]), para = pk([true, false]), m2 = para ? m : m + R.nz(-2, 2), q = R.nz(-6, 6); if (m2 === 0) return null;
    /* d2 donnée par une équation cartésienne k(m2 x − y + q) = 0 */
    const A = k * m2, B = -k, C = k * q;
    return choose("Les droites " + M("d_1 : y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x" + sg(p)) + " et " + M("d_2 : " + A + "x" + sg(B) + "y" + sg(C) + " = 0") + " sont…", [["parallèles", para], ["sécantes", !para]], "On écrit " + M("d_2") + " sous forme réduite : " + M("y = " + m2 + "x" + sg(q)) + ". Pentes " + m + " et " + m2 + " : " + (para ? "égales, les droites sont parallèles." : "différentes, les droites sont sécantes."), "para-secantes10"); };
  const aligne10 = (lv) => () => { const m = R.nz(-3, 3), p = R.nz(-5, 5), xs = sh([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), ok = pk([true, false]), ys = xs.map((x, i) => m * x + p + (!ok && i === 2 ? R.nz(-2, 2) : 0));
    return choose("Les points " + M("A(" + xs[0] + " \\,;\\, " + ys[0] + ")") + ", " + M("B(" + xs[1] + " \\,;\\, " + ys[1] + ")") + " et " + M("C(" + xs[2] + " \\,;\\, " + ys[2] + ")") + " sont-ils alignés ?", [["Oui", ok], ["Non", !ok]], "La droite " + M("(AB)") + " a pour équation " + M("y = " + m + "x" + sg(p)) + " ; pour " + M("x = " + xs[2]) + ", " + M("y = " + (m * xs[2] + p)) + (ok ? " : C est sur (AB), les points sont alignés." : " ≠ " + ys[2] + " : C n'est pas sur (AB)."), "aligne10"); };
  own("droites", { 1: [old("droites", 1, ["vecteur-directeur"]), old("droites", 1, ["cartesienne-reduite"]), deuxPts10(1), paraSec10(1)],
    2: [old("droites", 2, ["parallele"]), deuxPts10(2), aligne10(2), penteLue10(2), paraSec10(2)],
    3: [old("droites", 3, ["bougie", "taxi"]), old("droites", 3, ["point-sur-droite"]), aligne10(3), penteLue10(3), deuxPts10(2)] },
    [["Équation réduite ; pente", ["cartesienne-reduite", "parallele", "pente-lue10"]], ["Équation à partir de deux points, d'un point et d'un vecteur directeur", ["vecteur-directeur", "deux-points10", "point-sur-droite"]], ["Droites parallèles ou sécantes ; points alignés", ["para-secantes10", "aligne10"]], ["Modéliser par une droite", ["bougie", "taxi"]]],
    ["Vecteur directeur, cartésienne → réduite, droite par deux points, parallèles ou sécantes", "Parallèle par un point, pente fractionnaire, points alignés, pente d'une équation cartésienne", "Bougie, taxi, point d'une droite, alignement, pente"]);
  own("droitesinter", { 1: [old("droitesinter", 1, ["horizontale"]), old("droitesinter", 1, ["axe-x", "axe-y"]), old("droitesinter", 1, ["egaliser"]), old("droitesinter", 2, ["offres-sport"])],
    2: [old("droitesinter", 2, ["deux-points-inter"]), old("droitesinter", 2, ["offres-sport"]), old("droitesinter", 2, ["offres-location"]), old("droitesinter", 1, ["egaliser"]), old("droitesinter", 1, ["axe-x", "axe-y"])],
    3: [old("droitesinter", 3, ["rencontre"]), old("droitesinter", 3, ["aire-triangle"]), old("droitesinter", 2, ["deux-points-inter"]), old("droitesinter", 2, ["offres-location"])] },
    [["Intersection avec un axe ou une horizontale", ["horizontale", "axe-x", "axe-y"]], ["Intersection de deux droites (équations réduites)", ["egaliser", "deux-points-inter"]], ["Problèmes (offres, rencontres)", ["offres-sport", "offres-location", "rencontre"]], ["Aire d'un triangle formé par des droites", ["aire-triangle"]]],
    ["Intersection avec y = −5, avec les axes, de deux droites, deux offres", "Droite par deux points coupée, offres de sport et de location", "Rencontre de deux cyclistes, aire d'un triangle, deux offres"]);
  /* ---------- vect3e (GE.01–GE.07) ---------- */
  own("vect3e", { 1: [old("vect3e", 1, ["ab"]), old("vect3e", 1, ["lire"]), old("vect3e", 1, ["chasles"]), old("vect3e", 2, ["parallelogramme"])],
    2: [old("vect3e", 2, ["parallelogramme"]), old("vect3e", 2, ["point-image"]), old("vect3e", 2, ["combinaison"]), old("vect3e", 2, ["norme"])],
    3: [old("vect3e", 3, ["parametre"]), old("vect3e", 3, ["determinant"]), old("vect3e", 3, ["alignement"]), old("vect3e", 2, ["combinaison"]), old("vect3e", 2, ["parallelogramme"])] },
    [["Coordonnées d'un vecteur (lecture, AB, norme)", ["ab", "lire", "norme"]], ["Somme, produit par un réel, Chasles", ["chasles", "combinaison", "point-image"]], ["Parallélogramme", ["parallelogramme"]], ["Colinéarité : déterminant, alignement, parallélisme", ["determinant", "alignement", "parametre"]]],
    ["Coordonnées de AB, lecture sur le quadrillage, Chasles, parallélogramme", "Quatrième sommet, translation d'un point, 2u − 3v, norme", "Colinéarité avec un paramètre, déterminant, alignement"]);
  /* =================== Statistiques et probabilités =================== */
  /* ---------- stats (AU.25, SP.05, SP.06) ---------- */
  const CL = (lv) => { const b = pk([[0, 10], [10, 5], [150, 10], [0, 20]]), n = 4, e = Array.from({ length: n }, () => ri(2, 12)), cls = e.map((x, i) => [b[0] + i * b[1], b[0] + (i + 1) * b[1]]); return { e, cls, N: e.reduce((a, c) => a + c, 0) }; };
  const clTab = (C, lab) => M("\\begin{array}{c|" + "c".repeat(C.e.length) + "} \\text{" + lab + "} & " + C.cls.map(([a, b]) => "[" + a + " \\,;\\, " + b + "[").join(" & ") + " \\\\ \\hline \\text{effectif} & " + C.e.join(" & ") + " \\end{array}");
  const classesMoy = (lv) => () => { const C = CL(lv), ctr = C.cls.map(([a, b]) => (a + b) / 2), S = C.e.reduce((a, x, i) => a + x * ctr[i], 0), m = r6(S / C.N); if (String(m).split(".")[1] && String(m).split(".")[1].length > 2) return null;
    return V("Une série est regroupée en classes : " + clTab(C, "classe") + ". Calcule la moyenne en prenant le centre de chaque classe.", m, "Centres : " + ctr.join(" ; ") + ". Moyenne " + M("\\frac{" + C.e.map((x, i) => x + " \\times " + N(ctr[i])).join(" + ") + "}{" + C.N + "} = " + N(m)) + ".", "classes-moy", [GR("Effectif total ?", C.N, C.N + ".")], [TR(r6(ctr.reduce((a, b) => a + b, 0) / ctr.length), "Pondère chaque centre par l'effectif de sa classe.")]); };
  const classeMed = (lv) => () => { const C = CL(lv), half = C.N / 2; let c = 0, k = 0; for (; k < C.e.length; k++) { c += C.e[k]; if (c >= half) break; } if (c === half) return null;
    return Object.assign(V("Série regroupée en classes : " + clTab(C, "classe") + ". Quelle est la borne inférieure de la classe médiane ?", C.cls[k][0], "Effectif total " + C.N + ", la moitié vaut " + N(half) + ". Effectifs cumulés : " + C.e.map((x, i) => C.e.slice(0, i + 1).reduce((a, b) => a + b, 0)).join(" ; ") + " : la médiane est dans la classe " + M("[" + C.cls[k][0] + " \\,;\\, " + C.cls[k][1] + "[") + ".", "classe-mediane", [], []), { shownOk: true }); }; /* la classe se lit dans le tableau : voulu */
  /* notes suisses (1 à 6) des formes « ponderee », « mode », « valeur-manquante » : remplacées par des notes sur 20 au rendu (FR_NOTES, src/fr_fin.js ; ctx « …-20 ») */
  own("stats", { 1: [old("stats", 1, ["moyenne"]), old("stats", 1, ["mode"]), old("stats", 1, ["ponderee"]), old("stats", 2, ["mediane-impair"]), old("stats", 3, ["decalage-moyenne"])],
    2: [old("stats", 2, ["mediane-impair", "mediane-pair"]), old("stats", 2, ["mediane-tableau"]), old("stats", 2, ["valeur-manquante"]), classesMoy(2), classeMed(2)],
    3: [old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation", "decalage-sigma", "decalage-moyenne"]), classesMoy(3), old("stats", 2, ["valeur-manquante"])] },
    [["Moyenne (simple, pondérée, valeur manquante)", ["moyenne", "ponderee", "ponderee-20", "valeur-manquante", "note-manquante-20"]], ["Médiane, mode", ["mode", "mode-20", "mediane-impair", "mediane-pair", "mediane-tableau"]], ["Écart type ; effet d'une transformation", ["ecart-type", "decalage-moyenne", "transformation", "decalage-sigma"]], ["Séries regroupées en classes", ["classes-moy", "classe-mediane"]]],
    ["Moyenne, mode, moyenne pondérée, note manquante, médiane, + 10 à toutes les valeurs", "Médiane (pair, impair, tableau), moyenne pondérée, moyenne d'une série en classes, classe médiane", "Écart type, transformation d'une série, moyenne en classes, note à obtenir"]);
  /* ---------- statfreq (SP.01, AU.24) ---------- */
  const freq10 = (lv) => () => { const T = pk([25, 40, 50, 80, 120, 200]), p = pk(lv === 1 ? [20, 40, 60, 75] : [12, 35, 45, 64, 85]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null; const t = lv === 3 ? 1 : 0;
    if (t === 0) return V("Sur " + M(T) + " personnes interrogées, " + M(x) + " préfèrent le cinéma. Quelle est la fréquence de cette réponse (en %) ?", p, "Fréquence " + M("\\frac{" + x + "}{" + T + "} = " + N(p / 100) + " = " + PC(p)) + ".", "freq10", [], [TR(p / 100, "Donne la fréquence en %."), TR(r6((T / x) * 100), "Effectif ÷ effectif total.")]);
    const f = pk([0.15, 0.24, 0.32, 0.45]), N0 = pk([250, 400, 500, 1200]); return V("Dans une enquête, la réponse « vélo » a une fréquence de " + M(N(f)) + ". " + M(N(r6(f * N0))) + " personnes ont donné cette réponse. Combien de personnes ont été interrogées ?", N0, M("N = " + N(r6(f * N0)) + " \\div " + N(f) + " = " + N0) + ".", "freq10", [], [TR(r6(f * f * N0), "Effectif = fréquence × effectif total, donc effectif total = effectif ÷ fréquence.")]); };
  own("statfreq", { 1: [freq10(1), old("statfreq", 1, ["frequence", "effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["frequence-cumulee", "cumule"]), old("statfreq", 3, ["angle"])],
    2: [freq10(2), old("statfreq", 2, ["cumule"]), old("statfreq", 2, ["frequence-cumulee"]), old("statfreq", 2, ["mode"]), old("statfreq", 3, ["angle-vers-pourcent"])],
    3: [old("statfreq", 3, ["angle-vers-pourcent"]), old("statfreq", 3, ["angle"]), old("statfreq", 3, ["angle-vers-effectif"]), freq10(3), old("statfreq", 2, ["cumule"])] },
    [["Effectifs, fréquences, mode", ["freq10", "mode-20", "frequence", "effectif", "tableau"]], ["Effectifs et fréquences cumulés", ["frequence-cumulee", "cumul-20", "cumule"]], ["Diagramme circulaire", ["angle", "angle-vers-pourcent", "angle-vers-effectif"]]],
    ["Fréquence en %, fréquence cumulée, effectif cumulé, mode, angle d'un secteur", "Fréquence, effectifs cumulés, angle → pourcentage", "Angle, effectif d'un secteur, effectif total connaissant une fréquence"]);
  /* ---------- quartiles (AU.25, AU.26, SP.06) ---------- */
  own("quartiles", { 1: [old("quartiles", 1, ["q1"]), old("quartiles", 1, ["mediane-5", "mediane-triee", "etendue", "max", "temperature"]), old("quartiles", 2, ["lecture-boite", "boite"]), old("quartiles", 3, ["valeur-extreme"])],
    2: [old("quartiles", 2, ["quartile-Q1", "quartile-Q3"]), old("quartiles", 2, ["lecture-boite", "boite"]), old("quartiles", 2, ["salaires"]), old("quartiles", 3, ["eiq"]), old("quartiles", 3, ["valeur-extreme"])],
    3: [old("quartiles", 3, ["eiq-15"]), old("quartiles", 3, ["eiq"]), old("quartiles", 3, ["valeur-extreme"]), old("quartiles", 2, ["lecture-boite"])] },
    [["Médiane, quartiles, étendue d'une série", ["quartile-Q1", "quartile-Q3", "eiq-15", "eiq", "q1", "mediane-5", "mediane-triee", "etendue", "max", "temperature"]], ["Lire une boîte à moustaches ; écart interquartile", ["lecture-boite", "boite", "salaires"]], ["Interpréter (valeur extrême)", ["valeur-extreme"]]],
    ["Q1 d'une série triée, médiane, étendue, lire une boîte à moustaches, valeur extrême", "Quartiles, boîte, salaires, écart interquartile", "Écart interquartile de 15 valeurs, valeur extrême, boîte"]);
  /* ---------- proba (AU.27–AU.30) ---------- */
  const pInt = () => { const ok = pk(["0", "1", "0{,}999", "\\frac{3}{7}", "37\\,\\%"]), bad = pk(["1{,}2", "-0{,}3", "\\frac{7}{5}", "120\\,\\%"]);
    const o = sh([[M(ok), false], [M(bad), true, "Une probabilité est comprise entre 0 et 1."], [M(pk(["0{,}5", "\\frac{1}{3}", "0{,}05"])), false]]);
    return choose("Lequel de ces nombres ne peut PAS être la probabilité d'un évènement ?", o, "Une probabilité est un nombre entre 0 et 1 (de 0 % à 100 %) : " + M(bad) + " ne convient pas.", "p-intervalle"); };
  const pContraire = (lv) => () => { if (lv === 3) { const n = ri(2, 4), d = pk([6, 2]), Pn = Math.pow(d === 6 ? 5 / 6 : 1 / 2, n); return VF("On lance " + n + " fois " + (d === 6 ? "un dé équilibré à 6 faces" : "une pièce équilibrée") + ". Quelle est la probabilité d'obtenir au moins une fois " + (d === 6 ? "un 6" : "« pile »") + " ? (fraction)", 1 - Pn, "Évènement contraire : « jamais " + (d === 6 ? "de 6" : "pile") + " », de probabilité " + M(FrS(Math.round(Pn * Math.pow(d, n)), Math.pow(d, n))) + " ; donc " + M("1 - " + FrS(Math.round(Pn * Math.pow(d, n)), Math.pow(d, n)) + " = " + FrS(Math.round((1 - Pn) * Math.pow(d, n)), Math.pow(d, n))) + ".", "p-contraire", [], [TR(Pn, "C'est la probabilité du contraire.")]); }
    const p = lv === 1 ? ri(5, 95) / 100 : ri(11, 89) / 100; return V("La probabilité qu'un évènement " + M("A") + " se réalise est " + M(N(p)) + ". Quelle est la probabilité de l'évènement contraire " + M("\\overline{A}") + " ?", r6(1 - p), M("P(\\overline{A}) = 1 - P(A) = 1 - " + N(p) + " = " + N(r6(1 - p))) + ".", "p-contraire", [], [TR(p, "C'est P(A) ; on demande l'évènement contraire.")]); };
  const pSomme = (lv) => () => { const u = lv === 1 ? 0.05 : 0.01, ps = Array.from({ length: 5 }, () => r6(ri(lv === 1 ? 1 : 4, lv === 1 ? 4 : 19) * u)); if (ps.reduce((a, b) => a + b, 0) > 0.92) return null; const last = r6(1 - ps.reduce((a, b) => a + b, 0)), t = lv === 1 ? 0 : pk([0, 1]);
    const tab = M("\\begin{array}{c|cccccc} \\text{face} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline P & " + ps.map(N).join(" & ") + " & ? \\end{array}");
    if (t === 0) return V("Un dé truqué a la loi de probabilité suivante : " + tab + ". Quelle est la probabilité d'obtenir 6 ?", last, "La somme des probabilités vaut 1 : " + M("1 - (" + ps.map(N).join(" + ") + ") = " + N(last)) + ".", "p-somme", [], [TR(r6(1 / 6), "Le dé est truqué : utilise la somme des probabilités.")]);
    const pp = r6(ps[1] + ps[3] + last); return V("Un dé truqué a la loi de probabilité suivante : " + tab + ". Quelle est la probabilité d'obtenir un nombre pair ?", pp, "P(6) = " + M(N(last)) + " ; " + M("P(\\text{pair}) = P(2) + P(4) + P(6) = " + N(ps[1]) + " + " + N(ps[3]) + " + " + N(last) + " = " + N(pp)) + ".", "p-somme", [GR("P(6) ?", last, M(N(last)) + ".")], [TR(0.5, "Le dé est truqué : additionne les probabilités des issues.")]); };
  const pCard = (lv) => () => { const r = ri(2, 9), v = ri(2, 9), b = ri(1, 6), T = r + v + b, t = lv === 1 ? 0 : 1;
    if (t === 0) return VF("Une urne contient " + r + " boules rouges, " + v + " vertes et " + b + " bleues, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit verte ? (fraction)", v / T, "Équiprobabilité : " + M("P = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)} = \\frac{" + v + "}{" + T + "}" + (gcd(v, T) > 1 ? " = " + FrS(v, T) : "")) + ".", "p-card", [], [TR(v / (T - v), "On divise par le nombre TOTAL de boules.")]);
    const n = pk([20, 30, 40, 50]), k = pk([3, 4, 5]), m = Math.floor(n / k); return VF("On tire au hasard une carte parmi " + n + " cartes numérotées de 1 à " + n + ". Quelle est la probabilité d'obtenir un multiple de " + k + " ? (fraction)", m / n, "Il y a " + m + " multiples de " + k + " entre 1 et " + n + " : " + M("P = \\frac{" + m + "}{" + n + "} = " + FrS(m, n)) + ".", "p-card", [], [TR(1 / k, "Compte les multiples de " + k + " entre 1 et " + n + ".")]); };
  own("proba", { 1: [pInt, pContraire(1), pSomme(1), pCard(1), old("proba", 1, ["urne", "tombola", "ampoules", "de-*"]), old("proba", 2, ["somme", "produit"])],
    2: [pSomme(2), pCard(2), old("proba", 2, ["pieces", "remise"]), old("proba", 2, ["somme", "produit"]), pContraire(2)],
    3: [old("proba", 3, ["meme-couleur", "sans-remise-rv", "sans-remise-rr"]), old("proba", 3, ["au-moins-*"]), pSomme(3), pContraire(3)] },
    [["Probabilité entre 0 et 1 ; évènement contraire", ["p-intervalle", "p-contraire", "erreur"]], ["Somme des probabilités des issues ; équiprobabilité", ["p-somme", "p-card", "urne", "tombola", "ampoules", "de-*"]], ["Deux épreuves ou plus (tableau, arbre)", ["pieces", "remise", "somme", "produit", "meme-couleur", "au-moins-*", "sans-remise-*"]]],
    ["Probabilité entre 0 et 1, évènement contraire, dé truqué, Card(A)/Card(Ω), deux dés", "Somme des issues, multiples de k, pièces, tirage avec remise", "Tirage sans remise, au moins une fois, dé truqué, contraire"]);
  /* ---------- probcond (SP.07–SP.14) ---------- */
  own("probcond", { 1: [old("probcond", 1, ["case-manquante"]), old("probcond", 1, ["marginale"]), old("probcond", 1, ["conditionnelle"]), old("probcond", 2, ["arbre-inter"])],
    2: [old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-inter"]), old("probcond", 1, ["case-manquante"]), old("probcond", 3, ["definition"])],
    3: [old("probcond", 3, ["faux-positifs"]), old("probcond", 3, ["definition"]), old("probcond", 3, ["pba-tableau"]), old("probcond", 2, ["arbre-inter"])] },
    [["Tableau croisé : compléter, fréquences marginales", ["case-manquante", "marginale"]], ["Probabilité conditionnelle (tableau)", ["conditionnelle", "pab-tableau", "pba-tableau", "definition"]], ["Arbre pondéré : probabilité d'un chemin", ["arbre-inter"]], ["Inverser le conditionnement (faux positifs)", ["faux-positifs"]]],
    ["Compléter un tableau croisé, fréquence marginale, fréquence conditionnelle, chemin d'un arbre", "P_A(B) dans un tableau, chemin d'un arbre, case manquante, définition", "Faux positifs, P(A ∩ B) ÷ P(A), P_B(A) dans un tableau, arbre"]);
  /* ---------- algopy (AP.01–AP.07) ---------- */
  own("algopy", { 1: [old("algopy", 1, ["affectations"]), old("algopy", 1, ["fonction"]), old("algopy", 1, ["remise"]), old("algopy", 2, ["ecart"]), old("algopy", 3, ["boucle-for"])],
    2: [old("algopy", 2, ["si-sinon"]), old("algopy", 2, ["syracuse"]), old("algopy", 2, ["ecart"]), old("algopy", 1, ["fonction"]), old("algopy", 3, ["suite"])],
    3: [old("algopy", 3, ["boucle-while"]), old("algopy", 3, ["boucle-for"]), old("algopy", 3, ["suite"]), old("algopy", 2, ["syracuse"]), old("algopy", 1, ["remise"])] },
    [["Affectations, formule, fonction", ["affectations", "fonction", "remise"]], ["Instruction conditionnelle", ["si-sinon", "syracuse", "ecart"]], ["Boucles bornées et non bornées", ["boucle-for", "boucle-while", "suite"]]],
    ["Affectations, fonction, remise, si-sinon, boucle for", "Si-sinon, Syracuse, écart, fonction, suite", "Boucle while, boucle for, suite, Syracuse, remise"]);

  /* ---------- automatismes de géométrie (AU.22, AU.23) : Pythagore, Thalès, trigonométrie, repris en 2nde (FR_SHOW[10]) ---------- */
  own("trigo", { 1: [old("trigo", 1, ["cos-adj"]), old("trigo", 1, ["tan-opp"]), old("trigo", 1, ["sin-opp"]), old("trigo", 2, ["atan"]), old("trigo", 2, ["erreur"])],
    2: [old("trigo", 2, ["hyp"]), old("trigo", 2, ["asin"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["atan"])],
    3: [old("trigo", 3, ["echelle", "route"]), old("trigo", 3, ["immeuble"]), old("trigo", 2, ["asin", "atan"]), old("trigo", 2, ["hyp"])] },
    [["Calculer une longueur (cosinus, sinus, tangente)", ["cos-adj", "tan-opp", "sin-opp", "hyp"]], ["Calculer un angle", ["asin", "atan"]], ["Problèmes (échelle, pente d'une route, hauteur)", ["echelle", "route", "immeuble"]], ["Repérer une erreur de rapport", ["erreur"]]],
    ["Côté adjacent, opposé, par cos, sin, tan ; angle par la tangente ; erreur", "Hypoténuse, angle par le sinus ou la tangente, erreur de rapport", "Échelle, pente d'une route, hauteur d'un immeuble, angle"]);
  own("pyth", { 1: [old("pyth", 1, ["cath", "hyp"]), old("pyth", 1, ["echelle-fenetre", "rando"]), old("pyth", 1, ["cerfvolant", "mat", "echelle"]), old("pyth", 2, ["repere"])],
    2: [old("pyth", 2, ["parc", "tyrolienne", "rampe-sol", "terrain"]), old("pyth", 2, ["repere"]), old("pyth", 2, ["hyp-exact", "cath-exact"]), old("pyth", 2, ["erreur"])],
    3: [old("pyth", 3, ["rampe", "jogging", "toboggan"]), old("pyth", 3, ["hauteur-angle-droit", "perimetre"]), old("pyth", 3, ["carrecercle"]), old("pyth", 3, ["isorect"])] },
    [["Calculer l'hypoténuse ou un côté de l'angle droit", ["cath", "hyp", "hyp-exact", "cath-exact", "erreur", "isorect"]], ["Problèmes concrets", ["echelle-fenetre", "rando", "cerfvolant", "echelle", "mat", "parc", "tyrolienne", "rampe-sol", "terrain", "rampe", "jogging", "toboggan"]], ["Pythagore dans une figure ou un repère", ["repere", "hauteur-angle-droit", "perimetre", "carrecercle"]]],
    ["Hypoténuse, côté de l'angle droit, échelle, randonnée, distance dans un repère", "Traverser un parc, tyrolienne, valeur exacte, erreur, repère", "Rampe, jogging, triangle rectangle isocèle, carré inscrit, périmètre"]);
  own("thales", { 1: [old("thales", 1, ["DE", "AE"]), old("thales", 1, ["papillon", "egalite"]), old("thales", 1, ["immeuble", "mat", "arbre"]), old("thales", 1, ["semblables"])],
    2: [old("thales", 2, ["papillon-dec"]), old("thales", 2, ["erreur"]), old("thales", 2, ["homme-ombre"]), old("thales", 2, ["DB", "decimal"]), old("thales", 2, ["semblables-aire"])],
    3: [old("thales", 3, ["equation", "trapeze"]), old("thales", 3, ["papillon-somme"]), old("thales", 3, ["etang", "riviere", "puits"]), old("thales", 2, ["semblables-aire"])] },
    [["Configuration triangle : calculer une longueur", ["DE", "AE", "DB", "decimal", "equation", "trapeze"]], ["Configuration papillon", ["papillon", "papillon-dec", "papillon-somme", "egalite"]], ["Problèmes (ombres, distances inaccessibles)", ["immeuble", "mat", "arbre", "homme-ombre", "etang", "riviere", "puits"]], ["Triangles semblables ; repérer une erreur", ["semblables", "semblables-aire", "erreur"]]],
    ["Calculer DE ou AE, papillon, ombre d'un immeuble, triangles semblables", "Papillon décimal, erreur, ombre d'une personne, DB, aires de triangles semblables", "Équation, trapèze, papillon et somme, étang, rivière, puits"]);
  globalThis.FR_SHOW = Object.assign(globalThis.FR_SHOW || {}, { 10: ["pyth", "thales", "trigo"] });
  /* ---------- défis (niveau 4) de 2nde pour fimg et lectgraph (les défis communs utilisent la forme canonique et le trinôme : 1re) ---------- */
  if (typeof PROBX !== "undefined" && typeof FIG !== "undefined") (function () {
    const G = 10, { ri: ri2, pk: pk2, N: N2, X, NP: NP2, SET, PB, PX } = frDefis(G);
    const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b < 0 ? " - " + -b : " + " + b) : "");
    PX("fimg", () => { /* choisir la forme adaptée : factorisée, développée */
      const a = ri2(1, 5), b = R.nz(-6, 6), c = ri2(2, 3), d = R.nz(-5, 5); if (b === 0 || d === 0 || c * (-b) === -d * 1) return null;
      const f = (x) => (x - a) * (c * x + d), A = c, B = d - a * c, C0 = -a * d; /* f(x) = (x − a)(cx + d) = cx² + Bx + C0 */
      if (B === 0) return null; const z2 = -d / c, y = C0;
      return PB("formes10", "On considère " + M("f(x) = (x - " + a + ")(" + lin(c, d) + ")") + ".",
        [["a) Développe " + M("f(x)") + " : coefficient de " + M("x"), B], ["b) Antécédents de 0 par " + M("f") + " (sépare par « ; », fraction acceptée)", SET([a, z2])], ["c) Image de 0 par " + M("f"), C0], ["d) Antécédents de " + M(y) + " par " + M("f") + " (sépare par « ; », fraction acceptée)", SET([0, -B / A])]],
        ["b) Utilise la forme factorisée : un produit est nul si l'un de ses facteurs est nul.", "d) Utilise la forme développée : " + A + "x² + " + B + "x + " + C0 + " = " + C0 + " donne " + A + "x² + " + B + "x = 0, puis factorise par x."],
        "a) " + M("f(x) = " + A + "x^2" + (B < 0 ? " - " + -B : " + " + B) + "x" + (C0 < 0 ? " - " + -C0 : " + " + C0)) + " : " + X(B) + ". b) " + M("x - " + a + " = 0") + " ou " + M(lin(c, d) + " = 0") + " : " + M(a) + " et " + M(z2 === Math.round(z2) ? String(z2) : (z2 < 0 ? "-" : "") + "\\frac{" + Math.abs(d) + "}{" + c + "}") + ". c) " + M("f(0) = " + C0) + ". d) " + M(A + "x^2" + (B < 0 ? " - " + -B : " + " + B) + "x = 0 \\iff x(" + lin(A, B) + ") = 0") + " : 0 et " + M(N2(-B / A).replace(/\{,\}/, "{,}")) + ".");
    });
    PX("fimg", () => { /* point d'intersection de deux courbes, appartenance */
      const k = R.nz(-5, 5), cc = R.nz(-6, 6), x1 = R.nz(-3, 3); if (k === 0) return null;
      const f = (x) => x * x + cc, g = (x) => k * x + cc;
      return PB("intersection10", "On considère " + M("f(x) = x^2" + (cc < 0 ? " - " + -cc : " + " + cc)) + " et " + M("g(x) = " + lin(k, cc)) + ", de courbes " + M("\\mathcal{C}_f") + " et " + M("\\mathcal{C}_g") + ".",
        [["a) Ordonnée du point de " + M("\\mathcal{C}_f") + " d'abscisse " + M(x1), f(x1)], ["b) Le point " + M("A(" + x1 + " \\,;\\, " + g(x1) + ")") + " est-il sur " + M("\\mathcal{C}_f") + " ? Tape 1 pour oui, 0 pour non.", f(x1) === g(x1) ? 1 : 0], ["c) Abscisses des points d'intersection de " + M("\\mathcal{C}_f") + " et " + M("\\mathcal{C}_g") + " (sépare par « ; »)", SET([0, k])]],
        ["a) Calcule f(" + x1 + "). b) Compare f(" + x1 + ") avec l'ordonnée de A.", "c) Résous f(x) = g(x) : x² = " + k + "x, puis factorise par x."],
        "a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) " + (f(x1) === g(x1) ? "Oui : " + M("f(" + x1 + ") = " + g(x1)) + "." : "Non : " + M("f(" + x1 + ") = " + f(x1) + " \\neq " + g(x1)) + ".") + " c) " + M("x^2" + (cc < 0 ? " - " + -cc : " + " + cc) + " = " + lin(k, cc) + " \\iff x(x" + (k < 0 ? " + " + -k : " - " + k) + ") = 0") + " : 0 et " + M(k) + ".");
    });
    PX("lectgraph", () => { /* lire, résoudre f(x) = g(x) et f(x) ≤ g(x) graphiquement (2nde.AN.06) */
      const a = pk2([1, -1]), h = ri2(-2, 2), kk = a > 0 ? ri2(-4, -1) : ri2(1, 4), f = (x) => a * (x - h) ** 2 + kk;
      const m = R.nz(-2, 2), p0 = ri2(-3, 3), g = (x) => m * x + p0, ints = []; for (let x = -6; x <= 6; x++) if (f(x) === g(x)) ints.push(x);
      if (ints.length !== 2 || ints.some((x) => Math.abs(g(x)) > 5)) return null; const [p, q] = ints, x1 = pk2([h - 1, h + 1, h + 2].filter((x) => Math.abs(f(x)) <= 5)); if (x1 === undefined) return null;
      const op = pk2(["\\le", "\\ge"]), below = op === "\\le", ivs = (a > 0) === below ? [[p, true, q, true]] : [[-Infinity, false, p, true], [q, true, Infinity, false]];
      return PB("lecture-ineq10", "Le graphique montre la courbe d'une fonction " + M("f") + " et la droite d'une fonction affine " + M("g") + ". Les points utiles sont sur le quadrillage.",
        [["a) Lis " + M("f(" + x1 + ")"), f(x1)], ["b) Lis " + M("g(0)") + ", puis donne le coefficient directeur de " + M("g") + " : tape le coefficient directeur.", m], ["c) Solutions de " + M("f(x) = g(x)") + " (sépare par « ; »)", SET([p, q])], ["d) Solutions de " + M("f(x) " + op + " g(x)") + " (intervalle ou réunion d'intervalles)", { kind: "solset", ivs }]],
        ["a) Pars de " + x1 + " sur l'axe des abscisses jusqu'à la courbe. b) La droite passe par (0 ; " + p0 + ") ; quand x augmente de 1, de combien varie y ?", "c) Abscisses des points d'intersection. d) f(x) " + (below ? "≤" : "≥") + " g(x) là où la courbe est " + (below ? "sous" : "au-dessus de") + " la droite (bornes comprises)."],
        "a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) " + M("g(0) = " + p0) + ", coefficient directeur " + M(m) + ". c) " + M(p) + " et " + M(q) + ". d) " + M(SolSet.show(ivs, true)) + ".",
        FIG.plot([{ f }, { f: g }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "courbe et droite" }));
    });
  })();
  /* ---------- registres : niveaux de 2nde (VARX), TECH et COMPS de 2nde (accesseurs) ; notions retirées du catalogue de 2nde ---------- */
  /* doublons d'une notion de 2nde gardée (fractions → fracops ; fraction d'une quantité, % → pct ; évolutions → tauxevol ; inéquations →
     ineq1 ; racine et inverse → fref ; vecteurs → vect3e ; probabilités → proba, probcond ; linéaire → affine ; volumes → ucomp) ou
     contenu de collège sans capacité propre en 2nde (relatifs, nombres premiers, simplifier, diagrammes) */
  globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 10: ["fracadd", "fracmul", "fracsimp", "fractout", "premiers", "relrep", "uvol", "racenc", "pctvar", "racinv", "ineq", "probaxiomes", "proba2", "linfn", "vecgeo", "diagr"] });
  globalThis.NOFR10 = (id, lv) => (L10[id] && L10[id][lv] ? L10[id][lv]() : null);
  globalThis.TECH10 = T10; globalThis.COMPS10 = C10;
  globalThis.PRETFR10 = (globalThis.PRETFR10 || []).concat(Object.keys(L10).filter((id) => GEN[id]));
  if (typeof UPFR !== "undefined" && UPFR[10]) for (const id of Object.keys(L10)) delete UPFR[10][id]; /* niveaux propres à la 2nde : plus de niveau minimal relevé */
  for (const id of Object.keys(L10)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L10[id][lv]) continue; const f = () => NOFR10(id, lv); f.fr = [10]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof10() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T10)) { if (typeof TECH !== "undefined" && T10[id] && T10[id].length) getter(TECH, id, T10[id]); if (typeof COMPS !== "undefined" && C10[id]) getter(COMPS, id, C10[id]); }
})();
// @paquet fr11 — 05.12 nuit (/contenu, 1re française « prête pour le test ») : formes de 1re par niveau (VARX f.fr = [11], f.only), 1re française seule
/* 05.12 nuit (/contenu, mission « 1re et Tle françaises », décision de l'enseignant du 05.12 à 22 h 40 ; rapport
   tools/archive/contenu_lycee_fr_05-12.md ; étalons tools/niveau_fr1re.md). Référentiel : programme de spécialité de mathématiques
   de 1re 2026 (en vigueur en 2026-2027) : capacités attendues des chapitres (suites, second degré, dérivation, variations,
   exponentielle, trigonométrie, produit scalaire, géométrie repérée, probabilités conditionnelles, variables aléatoires) ET
   automatismes de 1re (évolutions, produit nul, signe, développer / factoriser, lectures graphiques, droites, statistiques,
   probabilités conditionnelles). Même mécanisme que la 2nde (morceau « fr10 ») : une entrée VARX par niveau, réservée à la 1re
   française (f.fr = [11], f.co = [], f.only ; q.fr = [11]) ; niveau 1 = automatismes de 1re (une ou deux étapes), niveaux 2 et 3
   = capacités attendues (exercices types d'évaluation de 1re), niveau 4 = défis existants. Au moins 3 techniques et 4 formes par
   niveau. Hors programme de 1re 2026 écartés : logarithme, primitives et intégrales, limites formelles, loi binomiale, dérivées de
   sin et cos, exposants fractionnaires, racine cubique, coefficients directeurs perpendiculaires (m·m' = −1). Clé de chargement
   FR11 = lycée français + fr11 (build.py). Notions retirées du catalogue de 1re (FR_HIDE[11]) : doublons ou contenus de 2nde. */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
  const { r6, fS, QN, QR, QX, QSet, QP, GR } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b);
  const TR = (v, m) => ({ v, m });
  const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
  const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
  const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  const L11 = {}, T11 = {}, C11 = {};
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 11); };
  /* « pente » d'une droite → « coefficient directeur » (vocabulaire du lycée français ; « pente d'une sécante, d'une tangente » reste) */
  const fx = (t) => (typeof t === "string" ? t.replace(/\b([Ll])is (?:sa|la) pente\b/g, "$1is le coefficient directeur").replace(/\bsa pente\b/g, "son coefficient directeur").replace(/\b([Ll])a pente de la droite\b/g, (m, a) => (a === "L" ? "L" : "l") + "e coefficient directeur de la droite") : t);
  const C11q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [11], q: fx(q.q), sol: fx(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: fx(g.ask), sol: fx(g.sol) })); return o; };
  /* hors programme de 1re (2026), repéré dans l'énoncé ou le corrigé */
  const HORS11 = /\\ln\b|\bln\s*\(|logarithme|primitive|intégrale|\\int\b|\\sqrt\[3\]|racine cubique|\\binom|loi binomiale|\\cos'|\\sin'|x\^\{\d\/\d\}|x\^\{\\frac|\bJass\b|\bjass\b/;
  const ST11 = { profile: { system: "FR", grade: 11, track: "college" } };
  const horsFR11 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST11, id, h); } catch (e) { return false; } };
  const okId = (id, q) => !!q && !HORS11.test(String(q.q) + " " + String(q.sol || "")) && !horsFR11(id, q);
  let CUR = null;
  const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E11 = globalThis.__E11 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
  const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR || id, q)) return q; } return null; };
  const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: String(r6(v)).replace(".", ",") });
  const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: fS(v) });
  const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide: guide || [], traps: traps || [] });
  const VS = (q, vals, sol, ctx, guide) => QSet(q, vals, sol, { ctx, guide: guide || [], traps: [] });
  const VP = (q, vals, sol, ctx, guide, traps) => QP(q, vals, sol, { ctx, guide: guide || [], traps: traps || [] });
  const choose = (q, opts, sol, ctx, guide) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), guide: guide || [], traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T11[id] = tech; C11[id] = comps; };

  /* =================== Automatismes de 1re (évolutions, calcul algébrique, fonctions, statistiques, probabilités) =================== */
  /* ---------- tauxevol (AU.01–AU.04) ---------- */
  own("tauxevol", { 1: [old("tauxevol", 1, ["taux-vers-cm", "cm-vers-taux"]), old("tauxevol", 1, ["taux-deux-valeurs", "quotient", "difference"]), old("pctvar", 1, ["hausse", "baisse"]), old("pctvar", 2, ["avant-hausse"]), old("tauxevol", 2, ["successives"]), old("tauxevol", 3, ["reciproque"])],
    2: [old("tauxevol", 2, ["valeur-initiale"]), old("tauxevol", 2, ["successives"]), old("pctvar", 2, ["taux", "quotidien"]), old("tauxevol", 3, ["reciproque"]), old("pctvar", 3, ["tva-ht", "tva-tva"]), old("pctvar", 2, ["erreur"])],
    3: [old("tauxevol", 3, ["repetees"]), old("tauxevol", 3, ["taux-inconnu"]), old("tauxevol", 3, ["reciproque"]), old("pctvar", 3, ["avant-baisse"]), old("tauxevol", 2, ["pourcentage-de-pourcentage"])] },
    [["Appliquer un taux : valeur finale ou initiale", ["taux-vers-cm", "cm-vers-taux", "hausse", "baisse", "avant-hausse", "avant-baisse", "valeur-initiale", "pourcentage-de-pourcentage", "tva-ht", "tva-tva"]], ["Calculer un taux d'évolution", ["taux-deux-valeurs", "quotient", "difference", "taux", "quotidien", "erreur", "taux-inconnu"]], ["Évolutions successives", ["successives", "repetees"]], ["Taux d'évolution réciproque", ["reciproque"]]],
    ["Coefficient multiplicateur, taux entre deux valeurs, valeur initiale, deux évolutions, taux réciproque", "Valeur initiale, évolutions successives, taux réciproque, TVA, erreur", "Évolutions répétées, taux inconnu, taux réciproque, pourcentage de pourcentage"]);
  /* ---------- eq2 (AU.05) : équation produit nul ---------- */
  own("eq2", { 1: [old("eq2", 1, ["x-facteur"]), old("eq2", 1, ["facteur-frac", "a-moins-x"]), old("eq2", 1, ["deux-facteurs"]), old("eq2", 1, ["carre-nul1"]), old("eq2", 1, ["construire1"])],
    2: [old("eq2", 2, ["facteur-positif"]), old("eq2", 2, ["ramener-x"]), old("eq2", 2, ["carre-nul"]), old("eq2", 2, ["erreur"]), old("eq2", 2, ["trois-facteurs"]), old("eq2", 2, ["construire-eq"]), old("eq2", 2, ["difference-carres"])],
    3: [old("eq2", 3, ["trois-mix"]), old("eq2", 3, ["construire"]), old("eq2", 3, ["simplifier-interdit"]), old("eq2", 3, ["carre-ramener"]), old("eq2", 3, ["pas-zero"]), old("eq2", 2, ["difference-carres"])] },
    [["Produit nul : deux ou trois facteurs", ["x-facteur", "facteur-frac", "a-moins-x", "deux-facteurs", "trois-facteurs", "trois-mix", "facteur-positif"]], ["Se ramener à un produit nul (factoriser d'abord)", ["ramener-x", "difference-carres", "carre-ramener", "carre-nul1", "carre-nul", "simplifier-interdit", "pas-zero"]], ["Construire une équation, repérer une erreur", ["construire1", "construire-eq", "construire", "erreur"]]],
    ["x(x − 3) = 0, (2x − 1)(x + 4) = 0, carré nul, construire une équation", "Facteur toujours positif, ramener à 0, trois facteurs, a² − b², erreur", "Trois facteurs, ne pas diviser par x, carré à ramener, construire"]);
  /* ---------- affzero (AU.06) : signe d'une expression du 1er degré, d'un produit factorisé ---------- */
  own("affzero", { 1: [old("affzero", 1, ["signe+"]), old("affzero", 2, ["signe-"]), old("affzero", 2, ["zerofrac"]), old("tabsignes", 2, ["produit"]), old("tabsignes", 2, ["produit-negatif"]), old("affzero", 3, ["fg"])],
    2: [old("affzero", 2, ["large"]), old("tabsignes", 2, ["factoriser"]), old("tabsignes", 3, ["quotient"]), old("affzero", 3, ["develop"]), old("tabsignes", 2, ["produit-negatif"])],
    3: [old("affzero", 3, ["trottinette"]), old("affzero", 3, ["fg"]), old("tabsignes", 3, ["quotient-negatif"]), old("tabsignes", 3, ["ramener"]), old("affzero", 3, ["develop"])] },
    [["Signe d'une expression du premier degré", ["signe+", "signe-", "zero", "zerofrac", "large", "reservoir", "bougie", "trottinette"]], ["Signe d'un produit factorisé (tableau de signes)", ["produit", "produit-negatif", "factoriser", "develop"]], ["Signe d'un quotient ; comparer deux fonctions", ["quotient", "quotient-negatif", "ramener", "fg"]]],
    ["Signe de ax + b, racine fractionnaire, signe d'un produit, comparer f et g", "Inégalité large, factoriser puis étudier le signe, quotient, développer", "Problème concret, comparer f et g, quotient, ramener à 0"]);
  /* ---------- distrib, idrem, factor (AU.07) ---------- */
  own("distrib", { 1: [old("distrib", 2, ["double"]), old("distrib", 1, ["double1"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["trinome"])],
    2: [old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"]), old("distrib", 3, ["degre3"])],
    3: [old("distrib", 3, ["degre3"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["double2"]), old("distrib", 2, ["erreur"])] },
    [["Simple distributivité, erreur de signe", ["trinome", "erreur", "simple", "negatif", "lettre", "deuxsimples"]], ["Double distributivité", ["double", "double1", "double2", "deuxlettres"]], ["Développer et réduire une somme de produits", ["difference", "deuxdev", "troisdev", "dec-deux"]], ["Produit de degré 3", ["degre3"]]],
    ["(x + 3)(2x − 5), différence de produits, x(3x − 8)", "Double distributivité, différence de produits, erreur, degré 3", "Degré 3, différence de deux produits, trois produits, deux lettres"]);
  own("idrem", { 1: [old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["diff2"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"]), old("idrem", 1, ["diff"])],
    2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"]), old("idrem", 3, ["mental"])],
    3: [old("idrem", 3, ["racines"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["diffcarres"]), old("idrem", 3, ["completer"])] },
    [["(a + b)², (a − b)²", ["coef", "deuxlettres", "completer", "plus", "moins"]], ["(a + b)(a − b)", ["diff", "diff2", "diffcarres"]], ["Repérer une erreur", ["erreur"]], ["Calcul mental, radicaux", ["mental", "racines"]]],
    ["(3x − 2)², (2x + 5)(2x − 5), compléter, erreur", "Identités avec coefficients, compléter un carré, erreur, calcul mental", "(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
  own("factor", { 1: [old("factor", 2, ["lettre2"]), old("factor", 2, ["carre2"]), old("factor", 2, ["diffcarres-inv", "diffcarres2"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["trinome"])],
    2: [old("factor", 2, ["trinome-pos"]), old("factor", 2, ["methode"]), old("factor", 2, ["erreur-mise"]), old("factor", 2, ["diffcarres2"]), old("factor", 2, ["parenthese"]), old("factor", 3, ["maximal"])],
    3: [old("factor", 3, ["maximal-carre"]), old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 3, ["cube"]), old("factor", 3, ["trinome-complete", "trinome-max"]), old("factor", 3, ["erreur"])] },
    [["Facteur commun", ["nombre", "lettre", "lettre2", "erreur-mise", "parenthese", "maximal1", "maximal", "cube"]], ["Identité a² − b²", ["diffcarres", "diffcarres2", "diffcarres-inv", "erreur-id", "binome-identite"]], ["Carré parfait (a ± b)²", ["carre", "carre2", "maximal-carre"]], ["Trinôme : racines, méthode", ["trinome", "trinome-pos", "methode", "trinome-complete", "trinome-max", "erreur"]]],
    ["10x³ − 15x², 9x² − 6x + 1, 36 − x², facteur entre parenthèses, x² + 5x + 6", "Trinôme, méthode, erreur, a² − b², facteur entre parenthèses", "Factorisation complète, (x − 5)² − 4, x³ − 4x, trinôme, erreur"]);
  /* ---------- lectgraph, tabvar (AU.08, AU.09) ---------- */
  own("lectgraph", { 1: [old("lectgraph", 1, ["lire-antecedent"]), old("lectgraph", 1, ["nb-zeros", "zero"]), old("lectgraph", 2, ["nb-solutions"]), old("lectgraph", 2, ["decroissance", "valeur-max", "valeur-min"]), old("lectgraph", 3, ["signe-graph"])],
    2: [old("lectgraph", 2, ["nb-solutions"]), old("lectgraph", 2, ["min-intervalle", "max-local"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["signe-graph"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["f-de-f"])],
    3: [old("lectgraph", 3, ["f-sup-g"]), old("lectgraph", 3, ["f-de-f"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["signe-graph"])] },
    [["Lire images et antécédents", ["ordonnee", "lire-antecedent", "lire-image", "f-de-f"]], ["Résoudre graphiquement f(x) = k, f(x) < k, f(x) = g(x)", ["nb-zeros", "zero", "nb-solutions", "f-sup-g", "f-egal-g"]], ["Signe et variations lus sur la courbe", ["signe-graph", "variations", "decroissance", "valeur-max", "valeur-min", "min-intervalle", "max-local", "symetrie"]]],
    ["Antécédents, racines, nombre de solutions, extremum, signe lu", "Nombre de solutions, extremum sur un intervalle, f(x) = g(x), signe, variations", "f(x) ≥ g(x), f(f(x)), f(x) = g(x), variations, signe"]);
  own("tabvar", { 1: [old("tabvar", 1, ["minimum", "maximum"]), old("tabvar", 1, ["comparer"]), old("tabvar", 1, ["decroissante", "croissante"]), old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["zeros"])],
    2: [old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["zeros"]), old("tabvar", 3, ["image-intervalle"]), old("tabvar", 1, ["comparer"])],
    3: [old("tabvar", 3, ["nb-solutions-partiel"]), old("tabvar", 3, ["canonique"]), old("tabvar", 3, ["image-intervalle"]), old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["nb-solutions"])] },
    [["Lire un tableau de variations (sens, extremums)", ["minimum", "maximum", "decroissante", "croissante", "extremum-partiel"]], ["Comparer des images, encadrer", ["comparer", "image-intervalle"]], ["Nombre de solutions de f(x) = k, signe", ["nb-solutions", "nb-solutions-partiel", "zeros"]], ["Tableau d'un trinôme (forme canonique)", ["canonique"]]],
    ["Extremum, comparer deux images, sens de variation, nombre de solutions", "Nombre de solutions, extremum sur un intervalle, encadrer f(x), comparer", "Solutions sur un intervalle, tableau d'un trinôme, encadrer f(x), extremum"]);
  /* ---------- droites (AU.10–AU.12) : coefficient directeur, équation réduite, équation cartésienne ---------- */
  own("droites", { 1: [old("affine", 1, ["pente"]), old("affine", 2, ["expression-lue"]), old("affine", 1, ["b-lu"]), old("droites", 1, ["vecteur-directeur"]), old("droites", 1, ["cartesienne-reduite"])],
    2: [old("affine", 2, ["pente-fraction"]), old("affine", 2, ["graphe"]), old("droites", 2, ["parallele"]), old("affine", 2, ["expression-lue"]), old("droites", 3, ["point-sur-droite"])],
    3: [old("droites", 3, ["bougie", "taxi"]), old("droites", 3, ["point-sur-droite"]), old("droites", 3, ["systeme"]), old("droites", 2, ["parallele"]), old("affine", 2, ["pente-fraction"])] },
    [["Coefficient directeur à partir de deux points", ["pente", "pente-fraction"]], ["Lire l'équation réduite d'une droite", ["expression-lue", "b-lu", "graphe"]], ["Équation cartésienne, vecteur directeur", ["vecteur-directeur", "cartesienne-reduite", "parametre", "point-sur-droite"]], ["Droites parallèles, point d'intersection", ["parallele", "systeme", "bougie", "taxi"]]],
    ["Coefficient directeur par deux points, équation réduite lue, vecteur directeur, équation cartésienne → réduite", "Coefficient directeur fractionnaire, droite tracée, parallèles, équation réduite lue, point sur une droite", "Intersection de deux droites (problème), point sur une droite, parallèles"]);
  /* ---------- stats, quartiles (AU.13–AU.15) ---------- */
  own("stats", { 1: [old("stats", 1, ["ponderee"]), old("stats", 2, ["valeur-manquante"]), old("stats", 2, ["mediane-tableau"]), old("stats", 2, ["mediane-pair", "mediane-impair"]), old("stats", 3, ["decalage-moyenne"])],
    2: [old("stats", 2, ["valeur-manquante"]), old("stats", 2, ["mediane-tableau"]), old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation"]), old("stats", 3, ["decalage-moyenne"])],
    3: [old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation"]), old("stats", 3, ["decalage-sigma"]), old("stats", 3, ["decalage-moyenne"]), old("stats", 2, ["valeur-manquante"])] },
    [["Moyenne (pondérée), valeur manquante", ["moyenne", "ponderee", "ponderee-20", "valeur-manquante", "note-manquante-20"]], ["Médiane, mode", ["mode", "mode-20", "mediane-tableau", "mediane-pair", "mediane-impair"]], ["Écart type", ["ecart-type"]], ["Effet d'une transformation (décalage, coefficient)", ["transformation", "decalage-sigma", "decalage-moyenne"]]],
    ["Moyenne pondérée, valeur manquante, médiane d'un tableau, décalage", "Valeur manquante, médiane, écart type, transformation affine", "Écart type, transformation, décalage de la moyenne et de l'écart type"]);
  own("quartiles", { 1: [old("quartiles", 2, ["quartile-Q1", "quartile-Q3"]), old("quartiles", 2, ["lecture-boite"]), old("quartiles", 2, ["mediane-paire"]), old("quartiles", 1, ["q1"]), old("quartiles", 1, ["etendue"])],
    2: [old("quartiles", 2, ["quartile-Q3"]), old("quartiles", 2, ["lecture-boite"]), old("quartiles", 2, ["boite"]), old("quartiles", 2, ["salaires"]), old("quartiles", 3, ["mediane-effectifs"])],
    3: [old("quartiles", 3, ["valeur-extreme"]), old("quartiles", 3, ["eiq", "eiq-15"]), old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 2, ["boite"])] },
    [["Médiane d'une série", ["mediane-triee", "mediane-5", "mediane-sens", "mediane-trajet", "mediane-paire", "mediane-temp", "mediane-ajout", "mediane-effectifs"]], ["Quartiles, écart interquartile, étendue", ["q1", "quartile-Q3", "quartile-Q1", "salaires", "eiq", "eiq-15", "valeur-extreme", "etendue", "max", "temperature"]], ["Lire un diagramme en boîte", ["lecture-boite", "boite"]]],
    ["Quartiles, diagramme en boîte, médiane d'un nombre pair de valeurs, étendue", "Q3, diagramme en boîte, salaires, médiane d'un tableau d'effectifs", "Valeur extrême, écart interquartile, médiane d'un tableau, ajout d'une valeur"]);
  /* ---------- probcond (AU.16, AU.17) ---------- */
  own("probcond", { 1: [old("probcond", 1, ["conditionnelle"]), old("probcond", 1, ["marginale", "case-manquante"]), old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-inter"]), old("probcond", 3, ["definition"])],
    2: [old("probcond", 2, ["arbre-inter"]), old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-totale"]), old("probcond", 3, ["pba-tableau"]), old("probcond", 3, ["definition"])],
    3: [old("probcond", 3, ["pba-tableau"]), old("probcond", 3, ["faux-positifs"]), old("probcond", 3, ["definition"]), old("probcond", 2, ["arbre-totale"])] },
    [["Tableau croisé : probabilités, probabilités conditionnelles", ["case-manquante", "conditionnelle", "marginale", "pab-tableau", "pba-tableau"]], ["Arbre pondéré : intersection, probabilités totales", ["arbre-inter", "arbre-totale", "faux-positifs"]], ["Distinguer P(A ∩ B), P_A(B), P_B(A)", ["definition"]]],
    ["Probabilité conditionnelle lue dans un tableau, marginale, P(A ∩ B), arbre", "Arbre : intersection et probabilités totales, P_B(A) dans un tableau, définition", "P_B(A) dans un tableau, faux positifs, définition, probabilités totales"]);

  /* =================== Équations, fonctions polynômes du second degré (AL.07–AL.10, AN.10) =================== */
  own("eq2disc", { 1: [old("eq2disc", 1, ["nb-solutions"]), old("eq2disc", 1, ["delta", "delta-negatif"]), old("eq2disc", 1, ["formule-entiers"]), old("eq2disc", 1, ["ramener1"])],
    2: [old("eq2disc", 2, ["delta-nul"]), old("eq2disc", 2, ["formule-a"]), old("eq2disc", 2, ["parametre-b"]), old("eq2disc", 2, ["ramener"]), old("eq2disc", 3, ["viete"])],
    3: [old("eq2disc", 3, ["developper"]), old("eq2disc", 3, ["parametre-a", "parametre"]), old("eq2disc", 3, ["viete"]), old("eq2disc", 3, ["racines-a", "racines"]), old("eq2disc", 3, ["autre-solution"])] },
    [["Discriminant, nombre de solutions", ["nb-solutions", "delta", "delta-negatif", "delta-nul"]], ["Résoudre avec les formules (discriminant)", ["formule-entiers", "formule-a", "racines", "racines-a"]], ["Se ramener à ax² + bx + c = 0", ["ramener1", "ramener", "developper"]], ["Paramètre ; somme et produit des racines", ["parametre-b", "parametre-a", "parametre", "viete", "autre-solution"]]],
    ["Discriminant, nombre de solutions, résoudre (racines entières), ramener à 0", "Racine double, a ≠ 1, paramètre, ramener à 0, somme et produit des racines", "Développer d'abord, paramètre, somme et produit, racines non entières, autre racine"]);
  own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus", "direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 1, ["trinome-simple"])],
    2: [old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["ramener-zero"]), old("eq2fact", 2, ["methode"]), old("eq2fact", 2, ["carre-egal", "carre-parfait"]), old("eq2fact", 2, ["trinome"])],
    3: [old("eq2fact", 3, ["facteur-num", "facteur-commun"]), old("eq2fact", 3, ["carres-egaux"]), old("eq2fact", 3, ["carre-desordre"]), old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["erreur"])] },
    [["Facteur commun, racine évidente", ["direct", "direct-plus", "direct-frac", "evidence", "evidence-frac", "facteur-commun", "facteur-num"]], ["Identités remarquables (a² − b², carré parfait)", ["diffcarres1", "carre-egal", "carre-parfait", "carres-egaux", "carre-desordre"]], ["Trinôme : racines par somme et produit", ["trinome-simple", "trinome", "methode", "frac-coef"]], ["Ramener à 0 ; repérer une erreur", ["ramener-zero", "erreur"]]],
    ["Factorisation directe, racine évidente, a² − b², trinôme (somme et produit)", "Racine évidente fractionnaire, ramener à 0, méthode, carrés, trinôme", "Facteur commun, carrés égaux, carré dans le désordre, coefficients fractionnaires, erreur"]);
  own("f2", { 1: [old("f2", 1, ["zeros-lus"]), old("f2", 1, ["zeros"]), old("f2", 1, ["sommet-lu", "ordonnee"]), old("f2", 1, ["sommet-canon"]), old("f2", 2, ["min", "max"])],
    2: [old("f2", 2, ["max", "min"]), old("f2", 2, ["canonique-lue"]), old("f2", 2, ["erreur"]), old("f2", 2, ["equation-a"]), old("f2", 2, ["axe-sym"]), old("f2", 2, ["sommet-dev"])],
    3: [old("f2", 3, ["zeros-sommet"]), old("f2", 3, ["a-sommet-point"]), old("f2", 3, ["sommet-frac"]), old("f2", 3, ["tangent-axe"]), old("f2", 3, ["a-zeros-f0"])] },
    [["Lire racines, sommet, ordonnée à l'origine", ["zeros-lus", "ordonnee", "sommet-lu", "canonique-lue"]], ["Calculer racines et sommet (forme canonique, −b/2a)", ["zeros", "sommet-canon", "sommet-dev", "axe-sym", "sommet-frac", "zeros-sommet"]], ["Extremum et allure selon le signe de a", ["max", "min", "tangent-axe", "erreur"]], ["Retrouver l'expression (coefficient a)", ["equation-a", "a-sommet-point", "a-zeros-f0"]]],
    ["Racines lues ou calculées, sommet, ordonnée à l'origine, minimum ou maximum", "Extremum, forme canonique lue, axe de symétrie, sommet par −b/2a, coefficient a, erreur", "Sommet à partir des racines, a par le sommet et un point, parabole tangente à l'axe"]);
  own("f2formes", { 1: [old("f2formes", 1, ["lire-k"]), old("f2formes", 1, ["lire-h"]), old("f2formes", 1, ["canon-dev"]), old("f2formes", 2, ["fact-sommet"]), old("f2", 1, ["sommet-canon"])],
    2: [old("f2formes", 2, ["fact-k"]), old("f2formes", 2, ["dev-k-a"]), old("f2formes", 2, ["fact-sommet"]), old("f2formes", 3, ["canon-couple"]), old("f2", 2, ["canonique-lue"]), old("f2", 2, ["axe-sym"]), old("f2formes", 1, ["canon-dev"])],
    3: [old("f2formes", 3, ["canon-zeros"]), old("f2formes", 3, ["fact-dev"]), old("f2formes", 3, ["canon-couple"]), old("f2formes", 2, ["dev-k-a"]), old("f2", 3, ["sommet-frac"]), old("f2formes", 2, ["fact-sommet"]), old("f2formes", 2, ["fact-k"])] },
    [["Sommet : lire ou calculer la forme canonique", ["lire-k", "lire-h", "sommet-canon", "canonique-lue", "sommet-frac", "axe-sym"]], ["Passer d'une forme à l'autre (développer, factoriser)", ["canon-dev", "dev-k-a", "fact-dev", "fact-k"]], ["Choisir la forme adaptée (racines, sommet)", ["fact-sommet", "canon-zeros", "canon-couple"]]],
    ["Lire h et k dans a(x − h)² + k, développer, sommet par la forme factorisée", "Passer de la forme factorisée à k, forme développée, choisir la forme", "Racines à partir de la forme canonique, développer la forme factorisée, sommet fractionnaire"]);
  const nbCommuns = (lv) => () => { const t = ri(0, 2), m = R.nz(-3, 3), p = ri(-4, 4); let B, C;
    if (t === 2) { const x1 = ri(-4, 3), x2 = x1 + ri(1, lv === 1 ? 4 : 6); B = -(x1 + x2); C = x1 * x2; } else if (t === 1) { const h = R.nz(-4, 4); B = -2 * h; C = h * h; } else { const h = R.nz(-3, 3); B = -2 * h; C = h * h + ri(1, 5); }
    const b = m + B, c = p + C, D = B * B - 4 * C; if (b === 0 || c === 0) return null;
    const F = "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + sg(c), G = (m === 1 ? "" : m === -1 ? "-" : m) + "x" + (p ? sg(p) : "");
    return choose("Combien de points communs ont la parabole d'équation " + M("y = " + F) + " et la droite d'équation " + M("y = " + G) + " ?", [["aucun", t === 0, "Calcule le discriminant de l'équation obtenue en égalant les deux expressions."], ["un seul", t === 1, "Le discriminant n'est pas nul."], ["deux", t === 2, "Le signe du discriminant décide."]],
      "On résout " + M(F + " = " + G) + ", soit " + M("x^2" + (B ? (B < 0 ? " - " : " + ") + (Math.abs(B) === 1 ? "" : Math.abs(B)) + "x" : "") + (C ? sg(C) : "") + " = 0") + " : " + M("\\Delta = " + D) + (D > 0 ? " > 0, deux points communs." : D === 0 ? ", un seul point commun (la droite est tangente)." : " < 0, aucun point commun."), "nb-communs",
      [GR("Discriminant de l'équation " + F + " = " + G + " ?", D, M("\\Delta = " + D) + ".")]); };
  own("inter", { 1: [old("inter", 1, ["deux-droites-graphe", "point"]), old("inter", 1, ["x2-droite"]), old("inter", 1, ["horizontale"]), old("inter", 1, ["deux-droites"]), nbCommuns(1)],
    2: [old("inter", 2, ["general"]), old("inter", 2, ["point-droite"]), old("inter", 2, ["delta"]), nbCommuns(2), old("inter", 3, ["coef-a"]), old("inter", 3, ["distance"])],
    3: [old("inter", 3, ["coef-a"]), old("inter", 3, ["tangente-h"]), old("inter", 3, ["distance"]), old("inter", 2, ["general"]), old("inter", 2, ["point-droite"])] },
    [["Lire graphiquement des points d'intersection", ["deux-droites-graphe", "point"]], ["Résoudre f(x) = g(x) par le calcul", ["deux-droites", "x2-droite", "horizontale", "general", "point-droite"]], ["Nombre de points communs, tangence, paramètre", ["delta", "nb-communs", "coef-a", "tangente-h"]], ["Écart vertical entre deux courbes (optimisation)", ["distance"]]],
    ["Point d'intersection lu, parabole et droite, droite horizontale, nombre de points communs", "Parabole et droite (calcul), point commun connu, discriminant, paramètre", "Paramètre, tangente horizontale, écart maximal entre deux courbes"]);
  own("ineq2", { 1: [old("ineq2", 1, ["diff-carres"]), old("ineq2", 1, ["produit"]), old("ineq2", 1, ["carre-borne"]), old("ineq2", 2, ["coef-a"])],
    2: [old("ineq2", 2, ["carre-parfait"]), old("ineq2", 2, ["delta-negatif"]), old("ineq2", 2, ["coef-a"]), old("ineq2", 2, ["erreur"]), old("ineq2", 3, ["f-g"])],
    3: [old("ineq2", 3, ["f-g"]), old("ineq2", 3, ["rectangle"]), old("ineq2", 3, ["compte-entiers"]), old("ineq2", 2, ["delta-negatif"]), old("ineq2", 2, ["carre-parfait"])] },
    [["Signe d'un produit, d'une différence de carrés", ["produit", "diff-carres"]], ["Inéquations x² ≤ k, carré parfait", ["carre-borne", "carre-parfait"]], ["ax² + bx + c ≥ 0 : racines puis signe de a", ["coef-a", "delta-negatif", "erreur"]], ["Problèmes (comparer deux courbes, aire, entiers)", ["f-g", "rectangle", "compte-entiers"]]],
    ["Signe d'un produit factorisé, x² − 9 < 0, x² ≥ k, trinôme de coefficient a ≠ 1", "Carré parfait, discriminant négatif, signe de a, erreur, comparer deux courbes", "Comparer deux courbes, aire d'un rectangle, nombre d'entiers solutions"]);
  own("trinfact", { 1: [old("trinfact", 1, ["zeros"]), old("trinfact", 1, ["double"]), old("trinfact", 1, ["unitaire"]), old("trinfact", 2, ["reconstruire"]), old("trinfact", 2, ["coef-a"])],
    2: [old("trinfact", 2, ["zero-fraction"]), old("trinfact", 2, ["reconstruire"]), old("trinfact", 2, ["coef-a"]), old("trinfact", 3, ["discriminant"])],
    3: [old("trinfact", 3, ["deux-fractions"]), old("trinfact", 3, ["double-coef"]), old("trinfact", 3, ["discriminant"]), old("trinfact", 2, ["reconstruire"])] },
    [["Factoriser à partir des racines (a = 1)", ["zeros", "unitaire", "double"]], ["Coefficient a ≠ 1, racines fractionnaires", ["coef-a", "zero-fraction", "deux-fractions", "double-coef"]], ["Trinôme qui s'annule en deux réels donnés", ["reconstruire"]], ["Factoriser avec le discriminant", ["discriminant"]]],
    ["a(x − x₁)(x − x₂) avec a = 1, racine double, trinôme de racines données, a ≠ 1", "Racine fractionnaire, trinôme de racines données, a ≠ 1, discriminant", "Deux racines fractionnaires, racine double avec a ≠ 1, discriminant"]);
  own("optim", { 1: [gen("optim", 1, "sommet-x"), old("f2", 1, ["sommet-canon"]), old("optim", 2, ["cout"]), old("optim", 2, ["recette"]), old("optim", 3, ["rect"])],
    2: [old("optim", 2, ["jet", "vertical"]), old("optim", 2, ["benefice"]), old("optim", 2, ["cout"]), old("optim", 2, ["recette"]), old("optim", 3, ["nombres"]), old("f2", 3, ["sommet-frac"])],
    3: [old("optim", 3, ["rect"]), old("optim", 3, ["verger"]), old("optim", 3, ["nombres"]), old("optim", 3, ["prix"]), old("optim", 2, ["benefice"]), old("f2", 3, ["sommet-frac"])] },
    [["Extremum d'un trinôme (abscisse du sommet)", ["sommet-x", "sommet-canon", "sommet-frac"]], ["Problèmes concrets : hauteur, coût, recette, bénéfice", ["jet", "vertical", "benefice", "cout", "recette"]], ["Modéliser puis optimiser (aire, produit, prix)", ["rect", "verger", "nombres", "prix"]]],
    ["Abscisse du sommet, coût minimal, recette maximale, enclos", "Hauteur maximale, bénéfice, coût, recette, produit minimal", "Enclos, rendement d'une serre, produit minimal, prix optimal"]);

  /* =================== Suites numériques (AL.01–AL.06) =================== */
  own("suitedef", { 1: [old("suitedef", 1, ["explicite"]), old("suitedef", 1, ["recurrence"]), old("suitedef", 1, ["puissance", "explicite-quotient"]), old("suitedef", 2, ["difference"]), old("suitedef", 2, ["motif"])],
    2: [old("suitedef", 2, ["asso", "cerfs", "mediatheque"]), old("suitedef", 2, ["difference"]), old("suitedef", 2, ["motif"]), old("suitedef", 2, ["recurrence-n"]), old("suitedef", 3, ["conjecture-limite"])],
    3: [old("suitedef", 3, ["algo-seuil"]), old("suitedef", 3, ["sens-variation"]), old("suitedef", 3, ["conjecture-limite"]), old("suitedef", 3, ["point-fixe"]), old("suitedef", 2, ["asso", "cerfs", "mediatheque"])] },
    [["Calculer des termes (explicite, récurrence)", ["puissance", "explicite-quotient", "explicite", "recurrence", "recurrence-n"]], ["Modéliser : motif, situation concrète", ["motif", "asso", "cerfs", "mediatheque"]], ["Sens de variation (signe de u(n + 1) − u(n))", ["difference", "sens-variation"]], ["Algorithme de seuil, limite conjecturée", ["algo-seuil", "conjecture-limite", "point-fixe"]]],
    ["Terme d'une suite explicite ou récurrente, motif, signe de u(n + 1) − u(n)", "Modéliser une situation, motif, sens de variation, terme de rang n, limite conjecturée", "Seuil par un algorithme, sens de variation, limite conjecturée, point fixe"]);
  own("suitearith", { 1: [old("suitearith", 1, ["u1-r", "u0-r"]), old("suitearith", 1, ["deux-termes"]), old("suitearith", 1, ["graphique"]), old("suitearith", 2, ["plante", "club", "livret"])],
    2: [old("suitearith", 2, ["rang"]), old("suitearith", 2, ["plante", "club", "livret"]), old("suitearith", 2, ["u0-deux-termes"]), old("suitearith", 2, ["formule-u1", "formule-u0"])],
    3: [old("suitearith", 3, ["forfaits", "forfait"]), old("suitearith", 3, ["systeme"]), old("suitearith", 3, ["stock", "citerne"]), old("suitearith", 2, ["rang"])] },
    [["Terme général u(n) = u(0) + nr", ["u1-r", "u0-r", "formule-u1", "formule-u0", "rang"]], ["Retrouver la raison, le premier terme", ["deux-termes", "u0-deux-termes", "systeme", "graphique"]], ["Modéliser une croissance linéaire", ["plante", "club", "livret", "forfaits", "forfait", "stock", "citerne"]]],
    ["Terme de rang n, raison par deux termes, lecture graphique, modèle linéaire", "Rang d'un terme, modèle linéaire, premier terme et raison, formule explicite", "Comparer deux forfaits, deux termes donnés, stock qui baisse, rang"]);
  own("suitegeo", { 1: [old("suitegeo", 1, ["u1-q", "u0-q"]), old("suitegeo", 1, ["taux-raison"]), old("suitegeo", 1, ["retour-u0"]), old("suitegeo", 2, ["capital"])],
    2: [old("suitegeo", 2, ["formule-geo"]), old("suitegeo", 2, ["q-deux-termes"]), old("suitegeo", 2, ["medicament", "radio"]), old("suitegeo", 2, ["capital", "decote"])],
    3: [old("suitegeo", 3, ["u0-q-positive"]), old("suitegeo", 3, ["placements"]), old("suitegeo", 3, ["commune", "glacier", "lac"]), old("suitegeo", 2, ["q-deux-termes"]), old("suitegeo", 2, ["formule-geo"])] },
    [["Terme général u(n) = u(0) × qⁿ", ["u1-q", "u0-q", "retour-u0", "formule-geo"]], ["Raison : taux d'évolution, deux termes", ["taux-raison", "q-deux-termes", "u0-q-positive"]], ["Modéliser une croissance ou décroissance à taux constant", ["medicament", "radio", "capital", "decote", "commune", "placements", "glacier", "lac"]]],
    ["Terme de rang n, raison à partir d'un taux, retrouver u(0), capital", "Formule explicite, raison par deux termes, médicament, décote", "Raison positive par deux termes, comparer deux placements, évolution d'une population"]);
  own("suitesomme", { 1: [old("suitesomme", 1, ["somme-arith"]), old("suitesomme", 1, ["gauss"]), old("suitesomme", 1, ["somme-puissances"]), old("suitesomme", 2, ["pairs", "impairs"])],
    2: [old("suitesomme", 2, ["impairs", "pairs"]), old("suitesomme", 2, ["somme-partielle"]), old("suitesomme", 2, ["message", "chaine"]), old("suitesomme", 2, ["amphi", "canettes"]), old("suitesomme", 3, ["gauss-inverse"])],
    3: [old("suitesomme", 3, ["echiquier"]), old("suitesomme", 3, ["gauss-inverse"]), old("suitesomme", 3, ["versements"]), old("suitesomme", 2, ["amphi", "canettes"])] },
    [["Somme 1 + 2 + … + n", ["gauss", "gauss-inverse"]], ["Somme de termes consécutifs d'une suite arithmétique", ["somme-arith", "pairs", "impairs", "somme-partielle", "amphi", "canettes"]], ["Somme de termes d'une suite géométrique (1 + q + … + qⁿ)", ["somme-puissances", "message", "chaine", "echiquier", "versements"]]],
    ["1 + 2 + … + n, somme de termes arithmétiques, 1 + 2 + 4 + … + 2ⁿ", "Nombres pairs ou impairs, somme partielle, chaîne de messages, amphithéâtre", "Échiquier, retrouver n, versements"]);

  /* ---------- registres : niveaux de 1re (VARX), TECH et COMPS de 1re (accesseurs) ; notions retirées du catalogue de 1re ---------- */
  /* doublons d'une notion de 1re gardée (évolutions → tauxevol ; probabilités totales → condbayes ; variable aléatoire → vaesp) ou
     contenus de 2nde sans capacité propre en 1re (pourcentages, puissances, fractions, images, inéquations du 1er degré, comparer) */
  globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 11: ["pct", "puiss", "fracops", "pctvar", "fimg", "ineq1", "compdiff", "probtot", "varalea"] });
  /* automatismes de 1re rangés au chapitre « Automatismes » (et non « 2nde · Fonctions »…) : Engine.themeKey lit FR_THEME_G */
  globalThis.FR_THEME_G = Object.assign(globalThis.FR_THEME_G || {}, { 11: { tauxevol: "2AU", eq2: "2AU", affzero: "2AU", distrib: "2AU", idrem: "2AU", factor: "2AU", lectgraph: "2AU", tabvar: "2AU", droites: "2AU", stats: "2AU", quartiles: "2AU", probcond: "2AU" } });
  globalThis.NOFR11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
  globalThis.TECH11 = T11; globalThis.COMPS11 = C11;
  globalThis.PRETFR11 = (globalThis.PRETFR11 || []).concat(Object.keys(L11).filter((id) => GEN[id]));
  if (typeof UPFR !== "undefined" && UPFR[11]) for (const id of Object.keys(L11)) delete UPFR[11][id]; /* niveaux propres à la 1re : plus de niveau minimal relevé */
  for (const id of Object.keys(L11)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L11[id][lv]) continue; const f = () => NOFR11(id, lv); f.fr = [11]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined" && T11[id] && T11[id].length) getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined" && C11[id]) getter(COMPS, id, C11[id]); }
})();
