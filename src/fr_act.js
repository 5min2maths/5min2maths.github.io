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
  globalThis.PRETFR5 = (globalThis.PRETFR5 || []).concat(Object.keys(L5).filter((id) => GEN[id]));
  for (const id of Object.keys(L5)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L5[id][lv]) continue; const f = () => NOFR5(id, lv); f.fr = [7]; f.co = []; /* f.co vide : jamais dans les réserves des autres classes */ f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
  const getter = (O, id, v5) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof5() ? v5 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T5)) { if (typeof TECH !== "undefined") getter(TECH, id, T5[id]); if (typeof COMPS !== "undefined" && C5[id]) getter(COMPS, id, C5[id]); }
})();
