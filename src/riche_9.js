// Chantier 9e–10e (23.11) : sujets de préparation de qualité (pas du drill) pour les chapitres de 9e du CO.
// Même format que riche.js (RICH.<chapitre> = { ids, label, ex, raison, minutes }), modelé sur le MER 9e
// (Mathématiques 9-10-11, CIIP 2024) : situations réalistes, tableaux et figures, questions liées a, b, c,
// donnée inutile, questions inverses — inspiré, jamais recopié. Chaque exercice porte en plus :
//   chk  : [[condition, message], …] vérifications par un second calcul (tests/riche910.html) ;
//   vals : réponses numériques principales (jamais 0, 1, NaN : contrôlé par le test).
// RICHU : outils partagés avec riche_10.js. Chargé après riche_sys1c.js.
const RICHU = (() => {
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const grp = (i) => (i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i);
  const N = (v) => { v = r6(v); const s = v < 0 ? "-" : ""; const [i, f] = String(Math.abs(v)).split("."); return s + grp(i) + (f ? "{,}" + f : ""); };
  const Nk = (v, k) => { const s = v < 0 ? "-" : ""; const [i, f] = Math.abs(v).toFixed(k).split("."); return s + grp(i) + (f ? "{,}" + f : ""); };
  const A = (v, k) => N(+(+v).toFixed(k));
  const T = (v) => M(N(v));
  const u = (s) => ("\\ \\text{" + s.replace(/\^([23])/, "}^$1\\text{") + "}").replace(/\\text\{\}$/, "");
  const Q = (v, s) => M(N(v) + u(s));
  const chf = (v) => M(Nk(v, 2) + u("CHF"));
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const g2 = (a, b) => (b ? g2(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a / g2(a, b)) * b;
  // Fractions exactes [n, d].
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; };
  const fadd = (a, b) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const fsub = (a, b) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
  const fmul = (a, b) => fr(a[0] * b[0], a[1] * b[1]);
  const fdiv = (a, b) => fr(a[0] * b[1], a[1] * b[0]);
  const fv = (a) => a[0] / a[1];
  const ft = (a) => frac(a[0], a[1]);
  const pd = (t) => colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg, i) => (i % 2 ? seg : seg.replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"))).join(""));
  const X = (o) => Object.assign({ pts: Math.max(1, o.parts.reduce((s, p) => s + p.pts, 0)), chk: [], vals: [] }, o, { q: pd(o.q), sol: pd(o.sol), parts: o.parts.map((p) => ({ label: pd(p.label), pts: p.pts })) });
  const ul = (rows) => "<ol type=\"a\" class=\"mock-parts\">" + rows.map((r) => "<li>" + r + "</li>").join("") + "</ol>";
  const W = [["Lina", 0], ["Noé", 1], ["Inès", 0], ["Yanis", 1], ["Mia", 0], ["Sam", 1], ["Léo", 1], ["Zoé", 0], ["Malik", 1], ["Elsa", 0], ["Nora", 0], ["Tim", 1]];
  const who = (not) => { let w; do w = pk(W); while (not && w[0] === not); const m = w[1]; return { n: w[0], il: m ? "il" : "elle", Il: m ? "Il" : "Elle", le: m ? "le" : "la", lui: m ? "lui" : "elle", e: m ? "" : "e" }; };
  const tab = (head, rows) => "<table class=\"mtab\"><tr>" + head.map((h) => "<th>" + h + "</th>").join("") + "</tr>" + rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</table>";
  // Vrai ou faux : un item = () => [affirmation, vrai ?, justification] ; on en tire k au hasard.
  const VF = (o, pool, k = 3) => { const L = sh(pool).slice(0, k).map((f) => f());
    return X({ id: o.id, lv: o.lv || 2, titre: o.titre || "Vrai ou faux ?", q: o.q || "Pour chaque affirmation, dis si elle est vraie ou fausse, puis justifie (un calcul, un exemple ou un contre-exemple).",
      parts: L.map((x) => ({ label: "« " + x[0] + " »", pts: 1 })), sol: ul(L.map((x) => "<b>" + (x[1] ? "Vrai" : "Faux") + ".</b> " + x[2])), chk: L.map((x) => [typeof x[1] === "boolean", "VF booléen"]), vals: [] }); };
  const two = (n) => (n < 10 ? "0" : "") + n;
  globalThis.RICHH = { X, ul, tab, who, N, A, pk, sh, u }; /* 07.12 nuit (/contenu) : outils prêtés aux versions françaises des sujets riches (frRichEx, src/fr_college.js) */
  const hm = (m) => Math.floor(m / 60) + " h " + two(m % 60);
  const dur = (m) => (m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + two(m % 60) + " min" : "") : m + " min");
  const fmt = (v) => String(r6(v)).replace(".", ",");
  // ---------- Figures en SVG ----------
  const svg = (w, h, body, label) => "<svg class=\"fig\" viewBox=\"0 0 " + w + " " + h + "\" role=\"img\" aria-label=\"" + (label || "figure") + "\" xmlns=\"http://www.w3.org/2000/svg\">" + body + "</svg>";
  const tx = (x, y, s, cls = "f-txt", anchor = "middle", size = 13) => "<text x=\"" + r6(x) + "\" y=\"" + r6(y) + "\" class=\"" + cls + "\" text-anchor=\"" + anchor + "\" font-size=\"" + size + "\">" + s + "</text>";
  const ln = (x1, y1, x2, y2, cls = "f-line", extra = "") => "<line x1=\"" + r6(x1) + "\" y1=\"" + r6(y1) + "\" x2=\"" + r6(x2) + "\" y2=\"" + r6(y2) + "\" class=\"" + cls + "\" " + extra + "/>";
  const pg = (pts, cls = "f-shape") => "<polygon points=\"" + pts.map((p) => r6(p[0]) + "," + r6(p[1])).join(" ") + "\" class=\"" + cls + "\"/>";
  // Repère quadrillé : pts = [[x, y, étiquette]], polys = [[[x, y], …], classe].
  function grid(x0, x1, y0, y1, pts = [], polys = []) {
    const s = Math.min(26, 290 / (x1 - x0), 240 / (y1 - y0)), W2 = (x1 - x0) * s + 30, H2 = (y1 - y0) * s + 30, X0 = 15 - x0 * s, Y0 = 15 + y1 * s;
    const px = (x) => X0 + x * s, py = (y) => Y0 - y * s;
    let g = "";
    for (let x = x0; x <= x1; x++) g += ln(px(x), py(y0), px(x), py(y1), "", "stroke=\"var(--line)\" stroke-width=\"0.8\"");
    for (let y = y0; y <= y1; y++) g += ln(px(x0), py(y), px(x1), py(y), "", "stroke=\"var(--line)\" stroke-width=\"0.8\"");
    g += ln(px(x0), py(0), px(x1), py(0), "f-line") + ln(px(0), py(y0), px(0), py(y1), "f-line");
    for (let x = x0; x <= x1; x++) if (x && x % 2 === 0) g += tx(px(x), py(0) + 12, x, "f-txt", "middle", 9);
    for (let y = y0; y <= y1; y++) if (y && y % 2 === 0) g += tx(px(0) - 4, py(y) + 3, y, "f-txt", "end", 9);
    g += tx(px(0) - 4, py(0) + 12, "0", "f-txt", "end", 9);
    polys.forEach(([P, cls]) => (g += pg(P.map(([x, y]) => [px(x), py(y)]), cls || "f-shape")));
    pts.forEach(([x, y, l]) => (g += "<circle cx=\"" + px(x) + "\" cy=\"" + py(y) + "\" r=\"3.5\" class=\"f-dot\"/>" + (l ? tx(px(x) + 6, py(y) - 6, l, "f-accent f-txt", "start", 13) : "")));
    return svg(W2, H2, g, "repère");
  }
  // Diagramme en bâtons avec étiquettes.
  function bars(labels, values, ylab) {
    const max = Math.max(...values), n = values.length, w = 280 / n, top = Math.ceil(max / 5) * 5, H = 130;
    let g = ""; /* 14.12 (robot, trait masqué) : axes tracés APRÈS les barres, qui recouvraient l'axe horizontal */
    for (let v = 0; v <= top; v += top > 20 ? 5 : 2) { const y = 150 - (v / top) * H; g += (v ? ln(26, y, 315, y, "f-grid", "stroke-width=\"0.6\"") : "") /* f-grid : grille derrière les barres, voulue (robot : « trait masqué ») */ /* 14.12 (robot, trait masqué) : pas de grille sur l'axe */ + tx(23, y + 4, v, "f-txt", "end", 10); }
    values.forEach((v, i) => { const hh = (v / top) * H; g += "<rect x=\"" + r6(34 + i * w + 4) + "\" y=\"" + r6(150 - hh) + "\" width=\"" + r6(w - 10) + "\" height=\"" + r6(hh) + "\" class=\"f-fill2\"/>" + tx(34 + i * w + w / 2 - 1, 166, labels[i], "f-txt", "middle", 11); });
    g += ln(30, 150, 315, 150) + ln(30, 150, 30, 12);
    return svg(320, 176, g + (ylab ? tx(34, 10, ylab, "f-txt", "start", 10) : ""), "diagramme en bâtons");
  }
  // Diagramme circulaire : parts = [[étiquette, angle en degrés]].
  function pie(parts) {
    let a0 = -90, g = "";
    const cx = 160, cy = 95, r = 75, P = (a, rr = r) => [cx + rr * Math.cos((a * Math.PI) / 180), cy + rr * Math.sin((a * Math.PI) / 180)];
    parts.forEach(([lab, ang], i) => { const a1 = a0 + ang, [x0, y0] = P(a0), [x1, y1] = P(a1), [lx, ly] = P(a0 + ang / 2, ang < 60 ? r + 16 : r * 0.62), ca = Math.cos(((a0 + ang / 2) * Math.PI) / 180), anc = ang < 60 ? (ca > 0.3 ? "start" : ca < -0.3 ? "end" : "middle") : "middle"; /* 14.12 (robot, diagr-2-w4c : « Jazz 36° » coupé par les bords d'un petit secteur) : petit secteur → étiquette dehors */
      g += "<path d=\"M" + cx + " " + cy + " L" + r6(x0) + " " + r6(y0) + " A" + r + " " + r + " 0 " + (ang > 180 ? 1 : 0) + " 1 " + r6(x1) + " " + r6(y1) + " Z\" class=\"" + (i % 2 ? "f-fill2" : "f-shape2") + "\"/>" + tx(lx, ly + 4, lab, "f-txt", anc, 11); a0 = a1; });
    return svg(320, 190, g, "diagramme circulaire");
  }
  return { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, pd, X, ul, who, tab, VF, two, hm, dur, fmt, svg, tx, ln, pg, grid, bars, pie };
})();

(function () {
  const { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, X, ul, who, tab, VF, hm, dur, fmt, svg, tx, ln, pg, grid, bars } = RICHU;

  // ===================== 9e · 1. Écritures décimale et fractionnaire décimale =====================
  const EXD = [
    // Au marché (décimaux en situation, estimation, donnée inutile)
    () => { const L = sh([["pommes", 3.4], ["tomates", 4.8], ["carottes", 2.6], ["cerises", 9.8], ["abricots", 6.4], ["poires", 4.2], ["courgettes", 3.8]]), P = L.slice(0, 3), E = L[3], q = sh([0.5, 1.5, 2, 2.5, 3]).slice(0, 3), w = who(), h = pk(["7 h 30", "8 h 15", "6 h 45"]);
      const c = P.map((p, i) => r6(p[1] * q[i])), tot = r6(c[0] + c[1] + c[2]), bill = tot < 50 ? 50 : 100, rend = r6(bill - tot), est = c.reduce((s, x) => s + Math.round(x), 0), ex = r6(E[1] * 1.5), ok = ex <= rend;
      return X({ id: "decprob", lv: 1, titre: "Au marché",
        q: w.n + " fait les courses au marché, qui ouvre à " + h + ". Voici ses achats." + tab(["produit", "prix au kg", "quantité"], P.map((p, i) => [p[0], chf(p[1]), Q(q[i], "kg")])),
        parts: [{ label: "Calcule le prix payé pour chaque produit.", pts: 3 }, { label: "Estime d'abord le total en arrondissant chaque prix au franc, puis calcule-le exactement.", pts: 2 }, { label: "Combien lui rend-on sur un billet de " + bill + " CHF ?", pts: 1 }, { label: "Avec cette monnaie, peut-" + w.il + " encore acheter " + Q(1.5, "kg") + " de " + E[0] + " à " + chf(E[1]) + " le kilo ? Justifie.", pts: 1 }],
        sol: ul([P.map((p, i) => p[0] + " : " + M(N(p[1]) + " \\cdot " + N(q[i]) + " = " + Nk(c[i], 2)) + " CHF").join(" ; ") + ".", "Estimation : environ " + est + " CHF. Total exact : " + M(c.map((x) => Nk(x, 2)).join(" + ") + " = " + Nk(tot, 2)) + " CHF (proche de l'estimation). L'heure d'ouverture ne sert à rien.", M(bill + " - " + Nk(tot, 2) + " = " + Nk(rend, 2)) + " CHF.", M(N(E[1]) + " \\cdot 1{,}5 = " + Nk(ex, 2)) + " CHF : " + (ok ? "oui, car " + Nk(ex, 2) + " ≤ " + Nk(rend, 2) + "." : "non, car " + Nk(ex, 2) + " > " + Nk(rend, 2) + ".")]),
        chk: [[Math.abs(tot - P.reduce((s, p, i) => s + p[1] * q[i], 0)) < 1e-9, "total"], [rend > 0, "monnaie positive"], [Math.abs(est - tot) < 3, "estimation proche"]], vals: [...c, tot, rend, ex] }); },
    // Saut en longueur (comparer, ranger, arrondir, encadrer)
    () => { const a = pk([4, 5]), V = pk([[0.9, 0.86, 0.09, 0.74, 0.7], [0.8, 0.75, 0.08, 0.68, 0.6], [0.6, 0.58, 0.06, 0.5, 0.47]]), names = sh(["Aya", "Ben", "Chloé", "David", "Emma", "Félix", "Gaïa"]).slice(0, 5);
      const S = sh(V).map((d, i) => ({ n: names[i], v: r6(a + d) })), srt = S.slice().sort((x, y) => y.v - x.v), rd = (v) => Math.round(v * 10) / 10;
      const groups = {}; S.forEach((s) => (groups[rd(s.v)] = (groups[rd(s.v)] || []).concat(s.n))); const same = Object.entries(groups).filter(([, l]) => l.length > 1);
      const gap = Math.round((srt[0].v - srt[1].v) * 100), mid = Math.round(((srt[1].v + srt[2].v) / 2) * 100) / 100;
      return X({ id: "deccomp", lv: 2, titre: "Le concours de saut en longueur",
        q: "Voici les meilleurs sauts de cinq élèves (le vent soufflait à " + Q(1.2, "m/s") + ")." + tab(["élève", "saut (m)"], S.map((s) => [s.n, T(s.v)])),
        parts: [{ label: "Range les sauts du plus long au plus court.", pts: 2 }, { label: "Arrondis chaque saut au dixième de mètre. Quels élèves ont le même arrondi ?", pts: 2 }, { label: "Combien de centimètres séparent le premier du deuxième ?", pts: 1 }, { label: "Un sixième élève saute plus loin que le 3e du classement, mais moins loin que le 2e. Donne une longueur possible, au centimètre.", pts: 1 }],
        sol: ul([srt.map((s) => s.n + " (" + N(s.v) + ")").join(" > ") + ". Attention : " + N(a + V[0]) + " = " + Nk(a + V[0], 2) + " > " + Nk(a + V[1], 2) + " : on écrit le même nombre de décimales, puis on compare chiffre par chiffre.", S.map((s) => s.n + " : " + N(rd(s.v))).join(" ; ") + ". Même arrondi : " + same.map(([v, l]) => l.join(" et ") + " (" + N(+v) + " m)").join(" ; ") + ".", M(Nk(srt[0].v, 2) + " - " + Nk(srt[1].v, 2) + " = " + Nk(gap / 100, 2)) + " m, soit " + gap + " cm.", "Par exemple " + Q(mid, "m") + " (toute longueur strictement entre " + N(srt[2].v) + " m et " + N(srt[1].v) + " m convient)."]),
        chk: [[same.length >= 1, "au moins un même arrondi"], [mid > srt[2].v && mid < srt[1].v, "encadrement"], [gap >= 2, "écart"]], vals: [gap, mid] }); },
    // Grains de riz (×, ÷ par 10, 100, 1000 ; ordre de grandeur)
    () => { const m = pk([2.4, 2.8, 1.9, 3.1, 2.2, 2.6]), g1 = r6(m / 100), n1kg = 100000 / m, est = Math.round(n1kg / 1000) * 1000, sac = 25 * n1kg;
      return X({ id: "dec10", lv: 2, titre: "Combien de grains de riz ?",
        q: "Une balance de laboratoire indique que 100 grains de riz pèsent " + Q(m, "g") + ". Le paquet de riz coûte " + chf(pk([2.95, 3.4, 4.2])) + ".",
        parts: [{ label: "Combien pèse un grain de riz, en grammes ? Et en milligrammes ?", pts: 2 }, { label: "Combien pèsent 1000 grains ? 10'000 grains ?", pts: 2 }, { label: "Environ combien de grains y a-t-il dans un paquet de 1 kg ? Arrondis au millier.", pts: 2 }, { label: "Un restaurant achète un sac de 25 kg. Donne l'ordre de grandeur du nombre de grains (dizaine de milliers, centaine de milliers, million… ?).", pts: 1 }],
        sol: ul([M(N(m) + " : 100 = " + N(g1)) + " g, soit " + M(N(g1) + " \\cdot 1000 = " + N(r6(g1 * 1000))) + " mg.", M(N(m) + " \\cdot 10 = " + N(r6(m * 10))) + " g et " + M(N(m) + " \\cdot 100 = " + N(r6(m * 100))) + " g.", M("1000 : " + N(g1) + " \\approx " + N(est)) + " grains (1 kg = 1000 g). Le prix ne sert à rien.", M("25 \\cdot " + N(est) + " \\approx " + N(Math.round(sac / 1000) * 1000)) + " : environ <b>un million</b> de grains."]),
        chk: [[Math.abs(g1 * 100 - m) < 1e-9, "÷100"], [sac > 600000 && sac < 1500000, "ordre du million"], [Math.abs(est - n1kg) <= 500, "arrondi au millier"]], vals: [g1, g1 * 1000, m * 10, m * 100, est] }); },
    // Sortie au cinéma (traduire en un seul calcul, priorités, parenthèses)
    () => { const Ad = pk([16, 17, 18, 19]), E = pk([11, 12, 13]), P = pk([6.5, 7, 7.5]), n = pk([2, 3, 4]), r = pk([2, 3, 4]), w = who();
      const tot = r6(2 * Ad + n * (E + P)), noe = r6(2 * Ad + n * E + P), moy = Math.round((tot / (n + 2)) * 100) / 100, mer = r6(tot - r * (n + 2));
      return X({ id: "tradexpr", lv: 3, titre: "Sortie au cinéma",
        q: "La famille de " + w.n + " (2 adultes et " + n + " enfants) va au cinéma. Un billet adulte coûte " + chf(Ad) + ", un billet enfant " + chf(E) + ". Chaque enfant reçoit un pop-corn à " + chf(P) + " ; les adultes n'en prennent pas.",
        parts: [{ label: "Écris <b>un seul calcul</b> (avec des parenthèses si nécessaire) qui donne la dépense totale, puis effectue-le.", pts: 2 }, { label: w.n + " écrit " + M("2 \\cdot " + Ad + " + " + n + " \\cdot " + E + " + " + N(P)) + ". Que calcule ce calcul ? Pourquoi n'est-il pas correct ?", pts: 2 }, { label: "Quel est le prix moyen par personne, au centime ?", pts: 1 }, { label: "Le mercredi, chaque billet coûte " + r + " CHF de moins. Écris le nouveau calcul et effectue-le.", pts: 2 }],
        sol: ul([M("2 \\cdot " + Ad + " + " + n + " \\cdot (" + E + " + " + N(P) + ") = " + N(2 * Ad) + " + " + n + " \\cdot " + N(E + P) + " = " + N(tot)) + " CHF.", "Il ne compte qu'<b>un seul</b> pop-corn : la multiplication passe avant l'addition, donc " + M(n) + " ne multiplie que le billet enfant. Résultat " + N(noe) + " CHF, il manque " + M(n - 1 + " \\cdot " + N(P)) + " CHF.", M(N(tot) + " : " + (n + 2) + " \\approx " + Nk(moy, 2)) + " CHF.", M("2 \\cdot (" + Ad + " - " + r + ") + " + n + " \\cdot (" + E + " - " + r + " + " + N(P) + ") = " + N(mer)) + " CHF (ou " + M(N(tot) + " - " + r + " \\cdot " + (n + 2)) + ")."]),
        chk: [[Math.abs(tot - noe - (n - 1) * P) < 1e-9, "écart Noé"], [Math.abs(mer - (2 * (Ad - r) + n * (E - r + P))) < 1e-9, "mercredi"]], vals: [tot, noe, moy, mer] }); },
  ];
  const RAISOND = [
    () => { const a = R.int(30, 50), b = R.int(3, 6), c = R.int(3, 5), d = R.int(2, 9), right = a - b * c + d, wrong = (a - b) * c + d, w = who();
      return X({ id: "prio", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " calcule " + M(a + " - " + b + " \\cdot " + c + " + " + d) + " ainsi : " + M(a + " - " + b + " = " + (a - b)) + ", puis " + M((a - b) + " \\cdot " + c + " = " + (a - b) * c) + ", puis " + M((a - b) * c + " + " + d + " = " + wrong) + ".",
        parts: [{ label: "Explique l'erreur de " + w.n + ".", pts: 1 }, { label: "Calcule correctement, en écrivant les étapes.", pts: 1 }, { label: "Place des parenthèses dans le calcul de départ pour obtenir le résultat de " + w.n + ".", pts: 1 }],
        sol: ul([w.Il + " a calculé de gauche à droite : la multiplication est prioritaire sur l'addition et la soustraction.", M(a + " - " + b * c + " + " + d + " = " + right) + ".", M("(" + a + " - " + b + ") \\cdot " + c + " + " + d + " = " + wrong) + "."]),
        chk: [[right !== wrong && right > 0, "résultats distincts"]], vals: [right, wrong] }); },
    () => VF({ id: "decmul" }, [
      () => { const a = pk([0.5, 0.4, 0.8]), b = R.int(12, 40); return ["Quand on multiplie " + b + " par un nombre, on obtient toujours un résultat plus grand que " + b + ".", false, M(b + " \\cdot " + N(a) + " = " + N(r6(b * a))) + ", plus petit que " + b + " : multiplier par un nombre plus petit que 1 diminue."]; },
      () => { const x = R.int(2, 8), y = pk([12, 15, 18, 24]), z = pk([3, 4, 5, 6, 9]); return ["On a " + M(x + "{,}" + y + " > " + x + "{,}" + z) + " car " + y + " > " + z + ".", false, M(x + "{,}" + z + " = " + x + "{,}" + z + "0") + " et " + z + "0 > " + y + " : c'est " + M(x + "{,}" + y + " < " + x + "{,}" + z) + "."]; },
      () => { const b = R.int(7, 23); return ["Diviser par 0,5 revient à multiplier par 2.", true, "Dans " + b + ", il y a " + 2 * b + " demis : " + M(b + " : 0{,}5 = " + 2 * b + " = " + b + " \\cdot 2") + "."]; },
      () => { const a = pk([2, 3, 4]), b = pk([2, 3]); return [M("0{,}" + a + " \\cdot 0{,}" + b + " = 0{,}" + a * b) + ".", false, M("0{,}" + a + " \\cdot 0{,}" + b + " = \\frac{" + a + "}{10} \\cdot \\frac{" + b + "}{10} = \\frac{" + a * b + "}{100} = 0{,}0" + a * b) + "."]; },
      () => { const x = R.int(2, 9); return ["Entre " + x + ",4 et " + x + ",5, il n'y a aucun nombre décimal.", false, "Par exemple " + x + ",45 ou " + x + ",41 sont entre les deux (il y en a une infinité)."]; },
      () => { const x = R.int(3, 9); return [M(x + "{,}5 \\cdot 10 = " + x + "{,}50") + ".", false, "Multiplier par 10 décale les chiffres d'un rang : " + M(x + "{,}5 \\cdot 10 = " + (x * 10 + 5)) + " (" + x + ",50 = " + x + ",5, rien n'a changé)."]; },
    ]),
    () => { const a = pk([3, 4, 5, 6]), b = pk([3, 4]), [p, q] = pk([[2, 5], [3, 4], [2, 6]]), w = who();
      return X({ id: "pow9", lv: 2, titre: "Puissances : trouve l'erreur",
        q: w.n + " écrit : " + M(a + "^" + b + " = " + a + " \\cdot " + b + " = " + a * b) + " et " + M(p + "^" + q + " = " + p * q) + ".",
        parts: [{ label: "Explique l'erreur.", pts: 1 }, { label: "Calcule correctement " + M(a + "^" + b) + " et " + M(p + "^" + q) + ".", pts: 1 }, { label: "Compare " + M(p + "^" + q) + " et " + M(q + "^" + p) + ". Lequel est le plus grand ?", pts: 1 }],
        sol: ul([M(a + "^" + b) + " veut dire " + a + " multiplié par lui-même " + b + " fois, pas " + a + " fois " + b + ".", M(a + "^" + b + " = " + Array(b).fill(a).join(" \\cdot ") + " = " + N(a ** b)) + " et " + M(p + "^" + q + " = " + p ** q) + ".", M(q + "^" + p + " = " + q ** p) + " : " + M(p + "^" + q + (p ** q > q ** p ? " > " : " < ") + q + "^" + p) + "."]),
        chk: [[a ** b !== a * b && p ** q !== p * q, "erreur visible"]], vals: [a ** b, p ** q, q ** p] }); },
  ];
  RICH.dec9 = { ids: ["decread", "deccomp", "decarr", "ordgr", "decadd", "dec10", "decmul", "decdiv", "decprob", "pow9", "prio", "tradexpr"], label: "Nombres décimaux (9e)", ex: EXD, raison: RAISOND, minutes: 45 };

  // ===================== 9e · 2. Unités et mesures =====================
  const EXU = [
    // Horaire de train (durées, horaires)
    () => { const dep0 = 6 * 60 + R.int(0, 5) * 5 + 20, gaps = [R.int(15, 25), R.int(20, 35), R.int(15, 30)], durs = sh([36, 42, 48, 53, 67]).slice(0, 4), w = who(), city = pk([["Genève", "Lausanne"], ["Genève", "Yverdon"], ["Lausanne", "Fribourg"], ["Neuchâtel", "Berne"]]);
      const D = [dep0]; gaps.forEach((g) => D.push(D[D.length - 1] + g)); const Ar = D.map((d, i) => d + durs[i]);
      const fast = durs.indexOf(Math.min(...durs)), k = R.int(1, 3), limit = Ar[k] + R.int(2, 6);
      const okIdx = D.map((d, i) => i).filter((i) => Ar[i] <= limit), last = okIdx.reduce((b, i) => (D[i] > D[b] ? i : b), okIdx[0]), week = 5 * 2 * durs[fast];
      return X({ id: "utemps", lv: 1, titre: "L'horaire du train",
        q: w.n + " consulte l'horaire " + city[0] + " → " + city[1] + " (le billet coûte " + pk([18, 22, 25]) + " CHF)." + tab(["train", "départ", "arrivée"], D.map((d, i) => ["n° " + (i + 1), hm(d), hm(Ar[i])])),
        parts: [{ label: "Calcule la durée de chaque trajet.", pts: 2 }, { label: "Quel train est le plus rapide ?", pts: 1 }, { label: w.n + " doit arriver au plus tard à " + hm(limit) + ". Quel est le dernier train qu'" + w.il + " peut prendre ?", pts: 1 }, { label: w.Il + " fait l'aller et le retour 5 jours par semaine, avec un trajet aussi long que le train le plus rapide. Combien de temps passe-t-" + w.il + " dans le train par semaine ? Donne la réponse en h et min.", pts: 2 }],
        sol: ul([durs.map((d, i) => "n° " + (i + 1) + " : " + dur(d)).join(" ; ") + ".", "Le n° " + (fast + 1) + " (" + dur(durs[fast]) + ").", "Le n° " + (last + 1) + " (départ " + hm(D[last]) + ", arrivée " + hm(Ar[last]) + "). Le prix du billet ne sert à rien.", M("5 \\cdot 2 \\cdot " + durs[fast] + " = " + week) + " min " + M("= " + Math.floor(week / 60) + " \\cdot 60 + " + (week % 60)) + " min, soit " + dur(week) + "."]),
        chk: [[Ar[last] <= limit && D.every((d, i) => Ar[i] > limit || D[i] <= D[last]), "dernier train"], [new Set(durs).size === 4, "durées distinctes"]], vals: [...durs, week] }); },
    // Sac de randonnée (longueurs et masses)
    () => { const t = pk([1.8, 2.1, 1.65]), sc = pk([950, 1150, 870]), re = pk([340, 285, 410]), eau = pk([1.5, 2]), food = [pk([1, 2]), pk([300, 450, 750])], vide = pk([1.2, 1.35, 0.95]), lim = pk([8, 9, 10]);
      const tot = r6(t + sc / 1000 + re / 1000 + eau + food[0] + food[1] / 1000 + vide), et = [pk([4.6, 5.3, 3.8]), pk([2800, 3450, 1950]), [pk([4, 5, 6]), pk([350, 75, 620])]], km = r6(et[0] + et[1] / 1000 + et[2][0] + et[2][1] / 1000), w = who();
      return X({ id: "ulong", lv: 2, titre: "Le sac de randonnée",
        q: w.n + " prépare son sac pour deux jours de marche : une tente de " + Q(t, "kg") + ", un sac de couchage de " + Q(sc, "g") + ", un réchaud de " + Q(re, "g") + ", " + Q(eau, "L") + " d'eau (" + M("1" + u("L")) + " d'eau pèse " + M("1" + u("kg")) + "), " + food[0] + " kg " + food[1] + " g de nourriture. Le sac vide pèse " + Q(vide, "kg") + ".",
        parts: [{ label: "Exprime toutes les masses en kilogrammes.", pts: 2 }, { label: "Quelle est la masse du sac rempli ?", pts: 1 }, { label: "On conseille de ne pas porter plus de " + lim + " kg. " + w.Il + " respecte-t-" + w.il + " ce conseil ? Sinon, de combien dépasse-t-" + w.il + " ?", pts: 1 }, { label: "Les étapes mesurent " + Q(et[0], "km") + ", " + Q(et[1], "m") + " et " + et[2][0] + " km " + et[2][1] + " m. Quelle distance parcourt-" + w.il + " en tout, en km ?", pts: 2 }],
        sol: ul(["Tente " + N(t) + " ; couchage " + N(sc / 1000) + " ; réchaud " + N(re / 1000) + " ; eau " + N(eau) + " ; nourriture " + N(r6(food[0] + food[1] / 1000)) + " ; sac vide " + N(vide) + " (en kg).", "Total : " + Q(tot, "kg") + ".", tot <= lim ? "Oui : " + N(tot) + " ≤ " + lim + "." : "Non : il dépasse de " + M(N(tot) + " - " + lim + " = " + N(r6(tot - lim))) + " kg.", M(N(et[0]) + " + " + N(et[1] / 1000) + " + " + N(r6(et[2][0] + et[2][1] / 1000)) + " = " + N(km)) + " km (attention : " + et[2][1] + " m = " + N(et[2][1] / 1000) + " km)."]),
        chk: [[Math.abs(tot * 1000 - (t * 1000 + sc + re + eau * 1000 + food[0] * 1000 + food[1] + vide * 1000)) < 1e-6, "total g"], [tot !== lim, "pas égal"]], vals: [tot, km] }); },
    // Le parquet (unités d'aire)
    () => { const L = pk([4.5, 5.2, 3.8, 6]), l = pk([3.2, 3.6, 4]), lw = pk([[120, 15], [90, 12], [140, 20]]), pack = pk([8, 10, 12]), w = who();
      const Am = r6(L * l), Adm = r6(Am * 100), al = r6((lw[0] * lw[1]) / 100), n = Math.ceil(Adm / al - 1e-9), np = Math.ceil(n / pack);
      return X({ id: "uaire", lv: 2, titre: "Le nouveau parquet",
        q: "La chambre de " + w.n + " est un rectangle de " + Q(L, "m") + " sur " + Q(l, "m") + ", avec une fenêtre de " + Q(1.4, "m") + " de large. On la recouvre de lames de parquet de " + Q(lw[0], "cm") + " sur " + Q(lw[1], "cm") + ", vendues par paquets de " + pack + ".",
        parts: [{ label: "Calcule l'aire de la chambre en m², puis en dm².", pts: 2 }, { label: "Calcule l'aire d'une lame en cm², puis en dm².", pts: 2 }, { label: "Combien de lames faut-il au minimum (sans tenir compte des chutes) ?", pts: 1 }, { label: "Combien de paquets faut-il acheter ?", pts: 1 }],
        sol: ul([M(N(L) + " \\cdot " + N(l) + " = " + N(Am)) + " m² = " + Q(Adm, "dm^2") + " (1 m² = 100 dm²).", M(lw[0] + " \\cdot " + lw[1] + " = " + N(lw[0] * lw[1])) + " cm² = " + Q(al, "dm^2") + " (1 dm² = 100 cm²).", M(N(Adm) + " : " + N(al) + " \\approx " + N(Math.round((Adm / al) * 100) / 100)) + " : il faut " + n + " lames (on arrondit vers le haut). La largeur de la fenêtre ne sert à rien.", M(n + " : " + pack + " \\approx " + N(Math.round((n / pack) * 100) / 100)) + " : " + np + " paquets."]),
        chk: [[n * al >= Adm && (n - 1) * al < Adm, "nb lames"]], vals: [Am, Adm, al, n, np] }); },
    // L'aquarium (volumes et capacités, question inverse)
    () => { const [L, l, h] = pk([[60, 30, 40], [80, 35, 45], [100, 40, 50], [70, 30, 40]]), vide = pk([4, 5, 8]), jug = pk([1.5, 2.5, 2]), mas = pk([15, 18, 22]), lim = pk([100, 120, 150]);
      const V = L * l * h, Vl = V / 1000, We = (L * l * (h - vide)) / 1000, trips = Math.ceil(We / jug - 1e-9), tot = r6(We + mas);
      return X({ id: "uvol", lv: 3, titre: "L'aquarium",
        q: "Un aquarium a la forme d'un pavé de " + Q(L, "cm") + " de long, " + Q(l, "cm") + " de large et " + Q(h, "cm") + " de haut. On le remplit d'eau jusqu'à " + Q(vide, "cm") + " du bord. Vide, il pèse " + Q(mas, "kg") + ". (" + M("1" + u("L")) + " d'eau pèse " + M("1" + u("kg")) + ".)",
        parts: [{ label: "Calcule le volume de l'aquarium en cm³, puis sa contenance en litres.", pts: 2 }, { label: "Combien de litres d'eau contient-il ?", pts: 1 }, { label: "On le remplit avec un broc de " + Q(jug, "L") + ". Combien de fois faut-il remplir le broc ?", pts: 1 }, { label: "Le meuble supporte au plus " + lim + " kg. Peut-on y poser l'aquarium plein ? Justifie.", pts: 1 }],
        sol: ul([M(L + " \\cdot " + l + " \\cdot " + h + " = " + N(V)) + " cm³ = " + N(Vl) + " dm³ = " + Q(Vl, "L") + ".", "Hauteur d'eau : " + (h - vide) + " cm, donc " + M(L + " \\cdot " + l + " \\cdot " + (h - vide) + " = " + N(We * 1000)) + " cm³ = " + Q(We, "L") + ".", M(N(We) + " : " + N(jug) + " \\approx " + N(Math.round((We / jug) * 100) / 100)) + " : " + trips + " fois.", "Masse : " + M(N(We) + " + " + mas + " = " + N(tot)) + " kg : " + (tot <= lim ? "oui (" + N(tot) + " ≤ " + lim + ")." : "non (" + N(tot) + " > " + lim + ").")]),
        chk: [[Math.abs(Vl * 1000 - V) < 1e-9, "conversion"], [trips * jug >= We && (trips - 1) * jug < We, "broc"]], vals: [V, Vl, We, trips, tot] }); },
  ];
  const RAISONU = [
    () => { const pool = [
      () => { const a = pk([2.5, 3.2, 1.8]); return [N(a) + " m² = " + N(a * 10) + " dm²", false, N(a) + " m² = " + N(r6(a * 100)) + " dm² (1 m² = 100 dm²)"]; },
      () => { const a = pk([3.5, 4.2, 1.6]); return [N(a) + " m² = " + N(r6(a * 100)) + " dm²", true, "1 m² = 10 dm · 10 dm = 100 dm²"]; },
      () => { const h = pk([1, 2, 3]); return [h + ",5 h = " + h + " h 50 min", false, h + ",5 h = " + h + " h 30 min (0,5 h = la moitié de 60 min)"]; },
      () => { const h = pk([0.25, 0.75]); return [N(h) + " h = " + h * 60 + " min", true, M(N(h) + " \\cdot 60 = " + h * 60)]; },
      () => { const v = pk([750, 250, 330]); return [v + " cm³ = " + N(v / 100) + " L", false, v + " cm³ = " + N(v / 1000) + " L (1 L = 1 dm³ = 1000 cm³)"]; },
      () => { const v = pk([4, 6, 12]); return [v + " L = " + v + " dm³", true, "1 L = 1 dm³"]; },
      () => { const k = pk([1, 2, 3]), m = pk([20, 40, 60]); return [k + " km " + m + " m = " + k + "," + m / 10 + " km", false, k + " km " + m + " m = " + N(k + m / 1000) + " km (" + m + " m = " + N(m / 1000) + " km)"]; },
      () => { const k = pk([2, 3, 4]), g = pk([50, 75, 5]); return [k + " kg " + g + " g = " + N(k + g / 1000) + " kg", true, g + " g = " + N(g / 1000) + " kg"]; },
    ];
      const L = sh(pool).slice(0, 4).map((f) => f()), wr = L.filter((x) => !x[1]).length, w = who();
      return X({ id: "uaire", lv: 2, titre: "Trouve les erreurs",
        q: w.n + " a fait ces conversions. Contrôle-les." + tab(["", "conversion"], L.map((x, i) => [String.fromCharCode(65 + i), x[0]])),
        parts: [{ label: "Lesquelles sont fausses ?", pts: 2 }, { label: "Corrige-les en expliquant.", pts: 2 }],
        sol: ul([wr ? L.map((x, i) => (x[1] ? "" : String.fromCharCode(65 + i))).filter(Boolean).join(", ") + " (" + wr + " fausse" + (wr > 1 ? "s" : "") + ")." : "Aucune n'est fausse.", L.map((x, i) => String.fromCharCode(65 + i) + " : " + (x[1] ? "juste, " : "faux, ") + x[2]).join(" ; ") + "."]),
        chk: [[L.length === 4, "4 conversions"]], vals: [] }); },
    () => { const h1 = R.int(8, 10), m1 = R.int(35, 55), h2 = h1 + pk([1, 2]), m2 = R.int(5, m1 - 15), d = h2 * 60 + m2 - (h1 * 60 + m1), wr = r6(h2 + m2 / 100 - (h1 + m1 / 100)), w1 = who(), w2 = who(w1.n);
      return X({ id: "utemps", lv: 2, titre: "Deux méthodes",
        q: "Un film commence à " + h1 + " h " + m1 + " et finit à " + h2 + " h " + (m2 < 10 ? "0" : "") + m2 + ". " + w1.n + " compte : « de " + h1 + " h " + m1 + " à " + (h1 + 1) + " h, puis jusqu'à " + h2 + " h " + (m2 < 10 ? "0" : "") + m2 + " ». " + w2.n + " pose : " + M(N(h2 + m2 / 100) + " - " + N(h1 + m1 / 100) + " = " + N(wr)) + ", donc « " + Math.floor(wr) + " h " + Math.round((wr % 1) * 100) + " min ».",
        parts: [{ label: "Termine la méthode de " + w1.n + " et donne la durée du film.", pts: 2 }, { label: "Pourquoi la méthode de " + w2.n + " est-elle fausse ?", pts: 1 }],
        sol: ul([(60 - m1) + " min + " + (h2 - h1 - 1) * 60 + " min + " + m2 + " min = " + d + " min = " + dur(d) + ".", "Une heure compte 60 minutes et non 100 : on ne peut pas soustraire des heures et des minutes comme des nombres décimaux."]),
        chk: [[d > 0 && Math.round((wr % 1) * 100) !== d % 60, "méthodes différentes"]], vals: [d] }); },
  ];
  RICH.unit9 = { ids: ["ulong", "uaire", "uvol", "utemps"], label: "Unités et mesures (9e)", ex: EXU, raison: RAISONU, minutes: 45 };

  // ===================== 9e · 3. Géométrie du plan =====================
  const kind = (a) => (a < 90 ? "aigu" : a === 90 ? "droit" : a < 180 ? "obtus" : "plat");
  const EXG = [
    () => { const a = pk([96, 104, 110, 116, 124, 130]), b = (180 - a) / 2;
      const fig = svg(300, 140, pg([[30, 120], [270, 120], [150, 120 - 120 * Math.tan(((b) * Math.PI) / 180)]], "f-shape") + ln(150, 120 - 120 * Math.tan((b * Math.PI) / 180), 150, 120, "f-accent", "stroke-dasharray=\"5 4\"") + tx(150, 120 - 120 * Math.tan((b * Math.PI) / 180) - 6, a + "°", "f-accent f-txt") + tx(56, 114, "?", "f-txt", "middle", 13) + tx(244, 114, "?", "f-txt", "middle", 13), "toit");
      return X({ id: "angtri", lv: 1, titre: "Le toit du chalet",
        q: "La façade d'un chalet est surmontée d'un toit en forme de triangle isocèle. L'angle au sommet mesure " + M(a + "°") + ". Le chalet a été construit en " + pk([1932, 1956, 1978]) + ".", fig,
        parts: [{ label: "Calcule les deux angles à la base du toit. Justifie.", pts: 2 }, { label: "Ce triangle est-il acutangle, rectangle ou obtusangle ?", pts: 1 }, { label: "Une poutre verticale relie le sommet au milieu de la base. Quels angles forme-t-elle avec chaque pan du toit ? Et avec la base ?", pts: 2 }],
        sol: ul(["Les angles à la base d'un triangle isocèle sont égaux : " + M("(180° - " + a + "°) : 2 = " + N(b) + "°") + ".", "Obtusangle : l'angle de " + a + "° est obtus. L'année de construction ne sert à rien.", M(a + "° : 2 = " + N(a / 2) + "°") + " avec chaque pan (la poutre est un axe de symétrie) ; " + M("90°") + " avec la base."]),
        chk: [[Math.abs(2 * b + a - 180) < 1e-9, "somme"], [b < 45, "base aigu"]], vals: [b, a / 2] }); },
    () => { const S = ["carré", "rectangle", "losange", "parallélogramme"], props = ["4 côtés de même longueur", "4 angles droits", "diagonales de même longueur", "diagonales perpendiculaires", "côtés opposés parallèles"], Tb = { carré: [1, 1, 1, 1, 1], rectangle: [0, 1, 1, 0, 1], losange: [1, 0, 0, 1, 1], parallélogramme: [0, 0, 0, 0, 1] };
      const RID = [["losange", "Mes diagonales sont perpendiculaires, mais pas de même longueur.", [[3, 1], [2, 0]]], ["rectangle", "Mes diagonales ont la même longueur, mais ne sont pas perpendiculaires.", [[2, 1], [3, 0]]], ["carré", "Mes diagonales sont perpendiculaires et de même longueur.", [[2, 1], [3, 1]]], ["parallélogramme", "Mes côtés opposés sont parallèles, mais mes diagonales ne sont ni de même longueur, ni perpendiculaires.", [[4, 1], [2, 0], [3, 0]]]];
      const rr = sh(RID).slice(0, 2), uniq = rr.every(([s, , c]) => S.filter((x) => c.every(([p, v]) => Tb[x][p] === v)).join() === s), P2 = sh([0, 1, 2, 3]).slice(0, 3).sort();
      return X({ id: "quadri", lv: 2, titre: "Quel quadrilatère ?",
        q: "On compare quatre quadrilatères particuliers : carré, rectangle, losange, parallélogramme.",
        parts: [{ label: "Pour chacune de ces propriétés, cite tous les quadrilatères qui l'ont toujours : " + P2.map((p) => "« " + props[p] + " »").join(", ") + ".", pts: 3 }, ...rr.map(([, t]) => ({ label: "Devinette : « " + t + " » Qui suis-je ?", pts: 1 }))],
        sol: ul([P2.map((p) => props[p] + " : " + S.filter((x) => Tb[x][p]).join(", ")).join(" ; ") + ".", ...rr.map(([s]) => "Le " + s + ".")]),
        chk: [[uniq, "devinettes uniques"]], vals: [] }); },
    () => { const a = R.int(68, 95), b = R.int(100, 125), c = R.int(70, 88), d = 360 - a - b - c, p = pk([62, 68, 72, 76]);
      return X({ id: "angtri", lv: 2, titre: "Le champ et l'étagère",
        q: "Un géomètre mesure trois angles d'un champ en forme de quadrilatère " + M("ABCD") + " : " + M("\\hat{A} = " + a + "°") + ", " + M("\\hat{B} = " + b + "°") + ", " + M("\\hat{C} = " + c + "°") + ". Une étagère déformée a la forme d'un parallélogramme dont un angle mesure " + M(p + "°") + ".",
        parts: [{ label: "Calcule l'angle " + M("\\hat{D}") + " du champ.", pts: 1 }, { label: "Quel est le type de chaque angle du champ (aigu, droit, obtus) ?", pts: 1 }, { label: "Calcule les trois autres angles de l'étagère. Justifie.", pts: 2 }],
        sol: ul([M("360° - " + a + "° - " + b + "° - " + c + "° = " + d + "°") + " (somme des angles d'un quadrilatère : 360°).", ["A", "B", "C", "D"].map((L, i) => L + " " + kind([a, b, c, d][i])).join(", ") + ".", M(p + "°") + " (angle opposé), " + M(180 - p + "°") + " et " + M(180 - p + "°") + " (deux angles consécutifs d'un parallélogramme sont supplémentaires)."]),
        chk: [[d > 0 && d < 180, "angle D"], [a + b + c + d === 360, "somme"]], vals: [d, 180 - p] }); },
    () => { const ang = (h, m) => { let x = Math.abs(30 * h + m / 2 - 6 * m); return x > 180 ? 360 - x : x; };
      const t1 = pk([2, 4, 5, 7]), t2 = pk([1, 2, 4, 8]), t3 = pk([20, 40]), a1 = ang(t1, 0), a2 = ang(t2, 30), mn = 6 * t3;
      return X({ id: "angtype", lv: 3, titre: "Les aiguilles de l'horloge",
        q: "La grande aiguille fait un tour (360°) en 60 minutes ; la petite aiguille fait un tour en 12 heures.",
        parts: [{ label: "De combien de degrés tourne la grande aiguille en 1 minute ? en " + t3 + " minutes ?", pts: 2 }, { label: "De combien de degrés tourne la petite aiguille en 1 heure ? en 30 minutes ?", pts: 1 }, { label: "Calcule l'angle (le plus petit) entre les aiguilles à " + t1 + " h 00, puis à " + t2 + " h 30. Donne le type de chaque angle.", pts: 3 }, { label: "À quelles heures « pile » les aiguilles forment-elles un angle droit ?", pts: 1 }],
        sol: ul([M("360° : 60 = 6°") + " par minute ; " + M(t3 + " \\cdot 6° = " + mn + "°") + ".", M("360° : 12 = 30°") + " par heure ; " + M("15°") + " en 30 minutes.", t1 + " h : " + M(t1 + " \\cdot 30° = " + 30 * t1 + "°") + (30 * t1 > 180 ? ", soit " + M(a1 + "°") + " en tournant de l'autre côté" : "") + " (angle " + kind(a1) + "). " + t2 + " h 30 : la grande aiguille est sur le 6 (180°), la petite à mi-chemin entre " + t2 + " et " + (t2 + 1) + " (" + (30 * t2 + 15) + "°) : " + M(a2 + "°") + " (angle " + kind(a2) + ").", "À 3 h et à 9 h."]),
        chk: [[a1 > 0 && a1 < 180 && a2 > 0 && a2 <= 180, "angles"], [ang(3, 0) === 90 && ang(9, 0) === 90, "droit"]], vals: [mn, a1, a2] }); },
  ];
  const RAISONG = [
    () => VF({ id: "angtri" }, [
      () => ["Un triangle peut avoir deux angles droits.", false, "Deux angles droits font déjà 180° : il ne reste rien pour le troisième angle."],
      () => ["Dans un triangle rectangle, les deux autres angles sont aigus.", true, "Ils font ensemble " + M("180° - 90° = 90°") + ", donc chacun est plus petit que 90°."],
      () => ["Chaque angle d'un triangle équilatéral mesure 60°.", true, "Les trois angles sont égaux : " + M("180° : 3 = 60°") + "."],
      () => { const a = R.int(40, 70), b = R.int(50, 80), c = 180 - a - b + pk([10, -10, 15]); return ["Un triangle peut avoir des angles de " + a + "°, " + b + "° et " + c + "°.", false, M(a + " + " + b + " + " + c + " = " + (a + b + c)) + " ≠ 180."]; },
      () => ["Un triangle obtusangle peut aussi être isocèle.", true, "Par exemple avec des angles de 120°, 30° et 30°."],
      () => ["Un angle de 180° est un angle obtus.", false, "C'est un angle plat ; un angle obtus est entre 90° et 180°."],
    ]),
    () => { let a, b, c, d, s; do { a = R.int(80, 95); b = R.int(95, 110); c = R.int(85, 100); d = R.int(90, 100); s = a + b + c + d; } while (s === 360 || 360 - a - b - c < 50); const w = who();
      return X({ id: "angtri", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " a mesuré les quatre angles d'un quadrilatère : " + [a, b, c, d].map((x) => x + "°").join(", ") + ".",
        parts: [{ label: "Explique pourquoi ses mesures ne peuvent pas être toutes justes.", pts: 1 }, { label: "Si les trois premières sont justes, que vaut le quatrième angle ?", pts: 1 }],
        sol: ul([M(a + " + " + b + " + " + c + " + " + d + " = " + s) + " ≠ 360 : la somme des angles d'un quadrilatère vaut 360°.", M("360° - " + a + "° - " + b + "° - " + c + "° = " + (360 - a - b - c) + "°") + "."]),
        chk: [[s !== 360 && 360 - a - b - c > 0, "erreur réelle"]], vals: [s, 360 - a - b - c] }); },
  ];
  RICH.geo9 = { ids: ["angtype", "quadri", "angtri"], label: "Géométrie du plan (9e)", ex: EXG, raison: RAISONG, minutes: 45 };

  // ===================== 9e · 4. Arithmétique =====================
  const EXA = [
    () => { let n; do n = R.int(152, 988); while (n % 9 < 2 || n % 9 > 7 || n % 6 < 2 || !(n % 2 === 0 || n % 3 === 0 || n % 5 === 0)); const ds = String(n).split("").map(Number), s = ds.reduce((a, b) => a + b, 0), add9 = 9 - (n % 9);
      const yes = [2, 3, 5, 9, 10].filter((k) => n % k === 0);
      return X({ id: "divcrit", lv: 1, titre: "Les boîtes d'œufs",
        q: "Une ferme a ramassé " + n + " œufs aujourd'hui. Elle a des boîtes de 2, 3, 5, 6, 9 et 10 œufs.",
        parts: [{ label: "Sans poser de division, dis si on peut remplir exactement des boîtes de 2, de 3, de 5, de 9, de 10. Justifie avec les critères de divisibilité.", pts: 3 }, { label: "Et avec des boîtes de 6 ? Combien d'œufs reste-t-il ?", pts: 2 }, { label: "Combien d'œufs faudrait-il ajouter, au minimum, pour remplir exactement des boîtes de 9 ?", pts: 1 }],
        sol: ul(["Somme des chiffres : " + M(ds.join(" + ") + " = " + s) + ". " + [2, 3, 5, 9, 10].map((k) => k + " : " + (n % k === 0 ? "oui" : "non")).join(" ; ") + " (2 : chiffre des unités pair ; 3 et 9 : somme des chiffres divisible par 3, par 9 ; 5 : se termine par 0 ou 5 ; 10 : se termine par 0).", "Divisible par 6 = divisible par 2 <b>et</b> par 3 : non. " + M(n + " = 6 \\cdot " + Math.floor(n / 6) + " + " + (n % 6)) + " : il reste " + (n % 6) + " œuf" + (n % 6 > 1 ? "s" : "") + ".", M(n + " + " + add9 + " = " + (n + add9) + " = 9 \\cdot " + (n + add9) / 9) + " : il faut ajouter " + add9 + " œuf" + (add9 > 1 ? "s" : "") + "."]),
        chk: [[yes.length >= 1, "au moins un oui"], [(n + add9) % 9 === 0, "ajout"]], vals: [s, n % 6, add9, n + add9] }); },
    () => { let p, q, g; do { p = R.int(2, 7); q = R.int(2, 7); } while (p === q || g2(p, q) !== 1); g = pk([6, 8, 12, 14, 15, 18]); const a = g * p, b = g * q, divs = []; for (let k = 2; k <= g; k++) if (g % k === 0) divs.push(k);
      return X({ id: "arith", lv: 2, titre: "Les bouquets",
        q: "Une fleuriste a " + a + " roses et " + b + " tulipes. Elle veut faire des bouquets <b>identiques</b> en utilisant toutes les fleurs.",
        parts: [{ label: "Quel est le plus grand nombre de bouquets possible ? Justifie.", pts: 2 }, { label: "Combien de roses et de tulipes contient alors chaque bouquet ?", pts: 1 }, { label: "Donne tous les autres nombres de bouquets possibles (au moins 2 bouquets).", pts: 2 }],
        sol: ul(["C'est le PGDC de " + a + " et " + b + " : " + M("\\text{PGDC}(" + a + " ; " + b + ") = " + g) + " bouquets.", M(a + " : " + g + " = " + p) + " roses et " + M(b + " : " + g + " = " + q) + " tulipes.", "Les diviseurs communs : " + divs.join(", ") + " (ce sont les diviseurs de " + g + ")."]),
        chk: [[g2(a, b) === g, "pgdc"], [divs.every((d) => a % d === 0 && b % d === 0), "diviseurs"]], vals: [g, p, q] }); },
    () => { const C = []; for (const x of [6, 8, 9, 10, 12, 15, 18, 20, 24]) for (const y of [6, 8, 9, 10, 12, 15, 18, 20, 24]) if (x < y && y % x && lcm(x, y) <= 120 && 3600 % lcm(x, y) === 0 && lcm(x, y) !== x * y) C.push([x, y]); const [x, y] = pk(C), m = lcm(x, y), H = R.int(19, 22);
      return X({ id: "arith", lv: 2, titre: "Les deux phares",
        q: "Le phare A s'allume toutes les " + x + " secondes, le phare B toutes les " + y + " secondes. À " + H + " h 00 min 00 s, ils s'allument ensemble.",
        parts: [{ label: "Écris les premiers multiples de " + x + " et de " + y + ". Après combien de secondes s'allumeront-ils de nouveau ensemble ?", pts: 2 }, { label: "Lina dit : « il suffit de multiplier " + x + " par " + y + " ». A-t-elle raison ?", pts: 1 }, { label: "Combien de fois s'allument-ils ensemble entre " + H + " h 00 (exclu) et " + (H + 1) + " h 00 (inclus) ?", pts: 1 }],
        sol: ul(["Multiples de " + x + " : " + [1, 2, 3, 4, 5, 6].map((k) => k * x).join(", ") + "… ; de " + y + " : " + [1, 2, 3, 4].map((k) => k * y).join(", ") + "… Le premier commun : " + M("\\text{PPMC}(" + x + " ; " + y + ") = " + m) + " s.", "Non : " + M(x + " \\cdot " + y + " = " + x * y) + " est un multiple commun, mais pas le plus petit (" + m + ").", M("3600 : " + m + " = " + 3600 / m) + " fois."]),
        chk: [[m % x === 0 && m % y === 0 && m < x * y, "ppmc"]], vals: [m, 3600 / m] }); },
    () => { let p, q; do { p = R.int(5, 13); q = R.int(3, 11); } while (p <= q || g2(p, q) !== 1); const g = pk([12, 18, 20, 24, 30]), L = g * p, l = g * q;
      const fac = (n) => { const o = []; let k = 2; while (n > 1) { let e = 0; while (n % k === 0) { n /= k; e++; } if (e) o.push(e > 1 ? k + "^" + e : String(k)); k++; } return o.join(" \\cdot "); };
      return X({ id: "premiers", lv: 3, titre: "Le carrelage",
        q: "Une salle de bain rectangulaire mesure " + Q(L, "cm") + " sur " + Q(l, "cm") + ". On veut la carreler avec des carreaux carrés tous identiques, les plus grands possible, sans les couper (côté : un nombre entier de cm).",
        parts: [{ label: "Décompose " + L + " et " + l + " en produits de facteurs premiers.", pts: 2 }, { label: "Quel est le côté des carreaux ? Justifie.", pts: 1 }, { label: "Combien de carreaux faut-il ?", pts: 2 }],
        sol: ul([M(L + " = " + fac(L)) + " et " + M(l + " = " + fac(l)) + ".", "Le côté doit diviser " + L + " et " + l + ", et être le plus grand : " + M("\\text{PGDC} = " + fac(g) + " = " + g) + " cm.", M((L / g) + " \\cdot " + (l / g) + " = " + p * q) + " carreaux (" + p + " dans la longueur, " + q + " dans la largeur)."]),
        chk: [[g2(L, l) === g, "pgdc"]], vals: [g, p * q] }); },
  ];
  const RAISONA = [
    () => VF({ id: "premiers" }, [
      () => ["51 est un nombre premier.", false, M("51 = 3 \\cdot 17") + " (somme des chiffres 6, divisible par 3)."],
      () => ["91 est un nombre premier.", false, M("91 = 7 \\cdot 13") + "."],
      () => ["Un nombre divisible par 4 et par 6 est toujours divisible par 24.", false, "Contre-exemple : 12 est divisible par 4 et par 6, mais pas par 24."],
      () => { const n = 9 * R.int(13, 60); return ["Un nombre divisible par 9 est aussi divisible par 3.", true, "Car 9 = 3 · 3. Exemple : " + M(n + " = 9 \\cdot " + n / 9 + " = 3 \\cdot " + n / 3) + "."]; },
      () => ["La somme de deux nombres premiers est toujours paire.", false, "Contre-exemple : " + M("2 + 3 = 5") + "."],
      () => ["2 est le seul nombre premier pair.", true, "Tout autre nombre pair est divisible par 2, donc a au moins trois diviseurs (1, 2 et lui-même)."],
    ]),
    () => { const p = pk([5, 7, 11]), n = 12 * p, w = who();
      return X({ id: "premiers", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " décompose " + n + " : " + M(n + " = 4 \\cdot " + 3 * p + " = 2 \\cdot 2 \\cdot " + 3 * p) + ", donc " + M(n + " = 2^2 \\cdot " + 3 * p) + ".",
        parts: [{ label: "Le calcul est-il juste ? La décomposition est-elle terminée ? Explique.", pts: 1 }, { label: "Écris la bonne décomposition en facteurs premiers.", pts: 1 }],
        sol: ul(["Le calcul est juste, mais " + 3 * p + " n'est pas premier (" + M(3 * p + " = 3 \\cdot " + p) + ") : la décomposition n'est pas finie.", M(n + " = 2^2 \\cdot 3 \\cdot " + p) + "."]),
        chk: [[4 * 3 * p === n, "calcul"]], vals: [n] }); },
  ];
  RICH.arith9 = { ids: ["multdiv", "divcrit", "premiers", "arith"], label: "Arithmétique (9e)", ex: EXA, raison: RAISONA, minutes: 45 };

  // ===================== 9e · 5. Aires et périmètres =====================
  const EXP = [
    () => { const L = pk([18, 22, 25, 16.5]), l = pk([9, 12, 14.5]), por = pk([1.2, 1.5]), px = pk([8.5, 12, 14.5]), gr = pk([30, 35, 40]), w = who();
      const P = r6(2 * (L + l)), cl = r6(P - por), cost = r6(cl * px), Ar = r6(L * l), g = r6(Ar * gr);
      return X({ id: "perim", lv: 1, titre: "Le jardin",
        q: "Le jardin de " + w.n + " est un rectangle de " + Q(L, "m") + " sur " + Q(l, "m") + ", à " + Q(5, "m") + " de la maison. On veut le clôturer avec du grillage, en laissant un portail de " + Q(por, "m") + ", puis y semer du gazon.",
        parts: [{ label: "Calcule le périmètre du jardin.", pts: 1 }, { label: "Quelle longueur de grillage faut-il ? Combien coûte-t-il à " + chf(px) + " le mètre ?", pts: 2 }, { label: "Calcule l'aire du jardin.", pts: 1 }, { label: "Il faut " + gr + " g de graines par m². Quelle masse de graines faut-il, en kg ?", pts: 1 }],
        sol: ul([M("2 \\cdot (" + N(L) + " + " + N(l) + ") = " + N(P)) + " m.", M(N(P) + " - " + N(por) + " = " + N(cl)) + " m ; " + M(N(cl) + " \\cdot " + N(px) + " = " + Nk(cost, 2)) + " CHF. La distance à la maison ne sert à rien.", M(N(L) + " \\cdot " + N(l) + " = " + N(Ar)) + " m².", M(N(Ar) + " \\cdot " + gr + " = " + N(g)) + " g = " + Q(g / 1000, "kg") + "."]),
        chk: [[P > cl, "portail"], [Math.abs(g - L * l * gr) < 1e-6, "graines"]], vals: [P, cl, cost, Ar, g / 1000] }); },
    () => { let D, d, b, h; do { D = pk([60, 72, 80, 90]); d = pk([40, 48, 50, 54]); b = pk([45, 50, 55]); h = pk([28, 32, 36]); } while (Math.abs((D * d) / 2 - b * h) < 20); const s = Math.round(Math.sqrt((D / 2) ** 2 + (d / 2) ** 2) * 10) / 10, AL = (D * d) / 2, AP = b * h;
      return X({ id: "aire2", lv: 2, titre: "Cerf-volant et fanion",
        q: "Un cerf-volant a la forme d'un losange dont les diagonales mesurent " + Q(D, "cm") + " et " + Q(d, "cm") + " ; chaque côté mesure environ " + Q(s, "cm") + ". Un fanion a la forme d'un parallélogramme de base " + Q(b, "cm") + " et de hauteur " + Q(h, "cm") + ".",
        parts: [{ label: "Calcule l'aire du cerf-volant. Explique la formule (pense au rectangle qui l'entoure).", pts: 2 }, { label: "On coud un ruban tout autour du cerf-volant. Quelle longueur de ruban faut-il ?", pts: 1 }, { label: "Calcule l'aire du fanion.", pts: 1 }, { label: "Lequel demande le plus de tissu ? Combien de cm² de plus ?", pts: 1 }],
        sol: ul([M("A = \\frac{D \\cdot d}{2} = \\frac{" + D + " \\cdot " + d + "}{2} = " + N(AL)) + " cm² : le losange occupe la moitié du rectangle de " + D + " cm sur " + d + " cm.", M("4 \\cdot " + N(s) + " = " + N(r6(4 * s))) + " cm.", M(b + " \\cdot " + h + " = " + AP) + " cm² (base · hauteur, pas base · côté).", (AL > AP ? "Le cerf-volant" : "Le fanion") + ", de " + M(Math.abs(AL - AP)) + " cm²."]),
        chk: [[AL !== AP, "différents"]], vals: [AL, 4 * s, AP, Math.abs(AL - AP)] }); },
    () => { const Wd = pk([10, 12, 11]), H = pk([8, 9, 7]), w = pk([4, 5, 3.5]), h = pk([3, 2.5, 4]), px = pk([45, 52, 60]);
      const A = r6(Wd * H - w * h), P = r6(2 * (Wd + H)), sc = Math.min(230 / Wd, 170 / H), x0 = 45, y0 = 22, Pp = (x, y) => [x0 + x * sc, y0 + y * sc];
      const fig = svg(320, 230, pg([[0, 0], [Wd - w, 0], [Wd - w, h], [Wd, h], [Wd, H], [0, H]].map(([x, y]) => Pp(x, y))) + tx(x0 + (Wd * sc) / 2, y0 + H * sc + 18, Wd + " m") + tx(x0 - 6, y0 + (H * sc) / 2, H + " m", "f-txt", "end") + tx(x0 + ((Wd - w) * sc) / 2, y0 - 6, fmt(Wd - w) + " m") + tx(x0 + (Wd - w) * sc + 6, y0 + (h * sc) / 2 + 4, fmt(h) + " m", "f-txt", "start") + tx(x0 + (Wd - w / 2) * sc, y0 + h * sc - 6, "?", "f-accent f-txt") + tx(x0 + Wd * sc + 6, y0 + ((h + H) / 2) * sc, "?", "f-accent f-txt", "start"), "plan");
      return X({ id: "aire3", lv: 2, titre: "Le plan de l'appartement",
        q: "Voici le plan (en forme de L) d'un appartement. Toutes les cotes ne sont pas indiquées.", fig,
        parts: [{ label: "Trouve les deux longueurs qui manquent sur le plan.", pts: 2 }, { label: "Calcule le périmètre de l'appartement (longueur de plinthes, sans tenir compte des portes).", pts: 1 }, { label: "Calcule l'aire de deux façons différentes (découpage ou rectangle moins le coin manquant).", pts: 2 }, { label: "Le sol coûte " + chf(px) + " le m². Quel est le prix total ?", pts: 1 }],
        sol: ul(["Côté droit du haut vers le bas : " + M(H + " - " + N(h) + " = " + N(r6(H - h))) + " m ; marche horizontale : " + M(Wd + " - " + N(Wd - w) + " = " + N(w)) + " m.", "Comme pour le grand rectangle : " + M("2 \\cdot (" + Wd + " + " + H + ") = " + N(P)) + " m (les deux décrochements se compensent).", M(Wd + " \\cdot " + H + " - " + N(w) + " \\cdot " + N(h) + " = " + N(A)) + " m², ou " + M(N(Wd - w) + " \\cdot " + N(h) + " + " + Wd + " \\cdot " + N(r6(H - h)) + " = " + N(A)) + " m².", M(N(A) + " \\cdot " + px + " = " + Nk(A * px, 2)) + " CHF."]),
        chk: [[Math.abs((Wd - w) * h + Wd * (H - h) - A) < 1e-9, "deux découpages"]], vals: [r6(H - h), w, P, A, A * px] }); },
    () => { const P = pk([36, 40, 44, 48]), half = P / 2, Ls = [half - 2, half - 5, half - 8].map((x) => x), sq = half / 2, Ar = pk([96, 120, 84]), x = pk([8, 12, 6].filter((v) => Ar % v === 0 && v * v !== Ar)), y = Ar / x;
      return X({ id: "aire1", lv: 3, titre: "Même clôture, aires différentes",
        q: "On dispose de " + Q(P, "m") + " de clôture pour faire un enclos rectangulaire pour des moutons.",
        parts: [{ label: "Calcule l'aire de l'enclos si sa longueur mesure " + Ls.map((L) => L + " m").join(", puis ") + ".", pts: 3 }, { label: "Quelle forme donne la plus grande aire ? Calcule cette aire.", pts: 1 }, { label: "Un autre enclos rectangulaire a une aire de " + Ar + " m² et une largeur de " + x + " m. Calcule sa longueur et son périmètre.", pts: 2 }],
        sol: ul([Ls.map((L) => "longueur " + L + ", largeur " + M(half + " - " + L + " = " + (half - L)) + " : " + M(L + " \\cdot " + (half - L) + " = " + L * (half - L)) + " m²").join(" ; ") + " (longueur + largeur = " + half + " m).", "Le carré de côté " + M(P + " : 4 = " + N(sq)) + " m : " + M(N(sq) + "^2 = " + N(sq * sq)) + " m², plus que toutes les autres.", "Longueur : " + M(Ar + " : " + x + " = " + y) + " m ; périmètre : " + M("2 \\cdot (" + x + " + " + y + ") = " + 2 * (x + y)) + " m."]),
        chk: [[Ls.every((L) => L * (half - L) < sq * sq), "carré max"], [x * y === Ar, "inverse"]], vals: [...Ls.map((L) => L * (half - L)), sq * sq, y, 2 * (x + y)] }); },
  ];
  const RAISONP = [
    () => VF({ id: "aire1" }, [
      () => { const a = R.int(3, 8), b = R.int(9, 14); return ["Si on double la longueur et la largeur d'un rectangle, son aire double.", false, "Elle est multipliée par 4 : " + M(a + " \\cdot " + b + " = " + a * b) + " et " + M(2 * a + " \\cdot " + 2 * b + " = " + 4 * a * b) + "."]; },
      () => { const a = R.int(3, 8), b = R.int(9, 14); return ["Si on double la longueur et la largeur d'un rectangle, son périmètre double.", true, M("2 \\cdot (" + 2 * a + " + " + 2 * b + ") = " + 4 * (a + b) + " = 2 \\cdot " + 2 * (a + b)) + "."]; },
      () => ["Deux rectangles de même aire ont le même périmètre.", false, "4 × 9 et 6 × 6 ont une aire de 36, mais des périmètres de 26 et 24."],
      () => ["Un carré de 4 cm de côté a un périmètre égal à son aire.", false, "16 cm et 16 cm² ne se comparent pas : une longueur et une aire ne sont pas des grandeurs de même nature."],
      () => ["L'aire d'un triangle est la moitié de celle du rectangle qui a la même base et la même hauteur.", true, M("A = \\frac{b \\cdot h}{2}") + " ; on le voit en découpant le rectangle."],
    ]),
    () => { const b = pk([8, 10, 12]), s = pk([7, 9, 11]), h = s - pk([1, 2]), w = who(), wrong = (b * s) / 2, right = (b * h) / 2;
      const fig = svg(300, 150, pg([[40, 130], [260, 130], [100, 30]], "f-shape") + ln(100, 30, 100, 130, "f-accent", "stroke-dasharray=\"5 4\"") + tx(150, 146, b + " cm") + tx(62, 74, s + " cm", "f-txt", "end") + tx(106, 90, h + " cm", "f-accent f-txt", "start"), "triangle");
      return X({ id: "aire1", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " calcule l'aire de ce triangle : " + M("A = \\frac{" + b + " \\cdot " + s + "}{2} = " + N(wrong)) + " cm².", fig,
        parts: [{ label: "Quelle est son erreur ?", pts: 1 }, { label: "Calcule l'aire correcte.", pts: 1 }],
        sol: ul([w.Il + " a utilisé le côté oblique (" + s + " cm) au lieu de la hauteur, perpendiculaire à la base (" + h + " cm).", M("A = \\frac{" + b + " \\cdot " + h + "}{2} = " + N(right)) + " cm²."]),
        chk: [[wrong !== right, "différent"]], vals: [right] }); },
  ];
  RICH.aire9 = { ids: ["perim", "aire1", "aire2", "aire3"], label: "Aires et périmètres (9e)", ex: EXP, raison: RAISONP, minutes: 45 };

  // ===================== 9e · 6. Nombres relatifs =====================
  const sg = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const EXR = [
    () => { const C = sh(["Genève", "Oslo", "Moscou", "Montréal", "Rome", "Reykjavik"]).slice(0, 5), t = sh([-12, -7, -3, 2, 5, -9, 8, -1.5, 4.5]).slice(0, 5), up = pk([6, 7, 9]);
      while (!t.some((v) => v < 0) || !t.some((v) => v > 0)) t[0] = -t[0];
      let up2 = up; while (t.some((v) => r6(v + up2) === 0)) up2++;
      const srt = t.slice().sort((a, b) => a - b), ec = r6(srt[4] - srt[0]), nt = t.map((v) => r6(v + up2)), neg = nt.filter((v) => v < 0).length;
      return X({ id: "relrep", lv: 1, titre: "Les températures du matin",
        q: "Températures relevées à 6 h dans cinq villes :" + tab(["ville", "température (°C)"], C.map((c, i) => [c, T(t[i])])),
        parts: [{ label: "Range ces températures dans l'ordre croissant.", pts: 1 }, { label: "Quel est l'écart entre la ville la plus chaude et la plus froide ?", pts: 1 }, { label: "À 14 h, la température a augmenté de " + up2 + " °C partout. Donne les nouvelles températures.", pts: 2 }, { label: "Dans combien de villes fait-il encore moins de 0 °C ?", pts: 1 }],
        sol: ul([M(srt.map(N).join(" < ")) + ".", M(N(srt[4]) + " - " + sg(srt[0]) + " = " + N(ec)) + " °C.", C.map((c, i) => c + " : " + M(N(t[i]) + " + " + up2 + " = " + N(nt[i]))).join(" ; ") + ".", neg ? neg + " ville" + (neg > 1 ? "s" : "") + "." : "Aucune."]),
        chk: [[ec > 0, "écart"], [t.some((v) => v < 0), "négatifs"]], vals: [ec] }); },
    () => { let s, m, f; do { s = pk([2, 3, -2, 4]); m = [pk([3, 4, 5]), -pk([6, 7, 8]), pk([2, 3]), -pk([2, 4])]; f = s + m.reduce((a, b) => a + b, 0); } while (f < -4 || f > 8 || Math.abs(f) < 2); const g = pk([-3, -2]), k = pk([5, 6, 7]);
      return X({ id: "reladd", lv: 2, titre: "L'ascenseur",
        q: "Un immeuble a des étages de −4 (parking) à +8. Le rez-de-chaussée est l'étage 0. Le concierge part de l'étage " + N(s) + " et fait ces déplacements : " + m.map((x) => (x > 0 ? "monter de " + x : "descendre de " + -x)).join(", ") + " étages.",
        parts: [{ label: "Écris un calcul avec des nombres relatifs et trouve l'étage d'arrivée.", pts: 2 }, { label: "Combien d'étages y a-t-il entre l'étage " + N(g) + " et l'étage +" + k + " ?", pts: 1 }, { label: "Une habitante descend de " + k + " étages et arrive à l'étage " + N(g) + ". De quel étage est-elle partie ?", pts: 2 }],
        sol: ul([M(sg(s) + " + " + m.map(sg).join(" + ") + " = " + N(f)) + " : étage " + N(f) + ".", M(k + " - (" + N(g) + ") = " + (k - g)) + " étages.", M(N(g) + " + " + k + " = " + (g + k)) + " : étage " + N(g + k) + " (on remonte de " + k + ")."]),
        chk: [[f >= -4 && f <= 8 && f !== 0, "étage valide"], [g + k - k === g, "inverse"]], vals: [f, k - g, g + k] }); },
    () => { const s0 = pk([240, 185, 320]), ops = [["argent de poche", pk([60, 80])], ["sortie cinéma", -pk([25, 32])], ["jeu vidéo", -pk([59, 79, 69])], ["baby-sitting", pk([45, 60])], ["cadeau d'anniversaire", -pk([35, 48])]], miss = R.int(1, 4), fin = s0 + ops.reduce((a, o) => a + o[1], 0), w = who();
      const rows = ops.map((o, i) => [o[0], i === miss ? "?" : (o[1] > 0 ? "+" : "") + o[1]]);
      return X({ id: "reladd", lv: 2, titre: "Le compte de " + w.n,
        q: w.n + " note ses opérations du mois (en CHF). Au début du mois, " + w.il + " avait " + s0 + " CHF ; à la fin, " + fin + " CHF." + tab(["opération", "montant (CHF)"], rows),
        parts: [{ label: "Calcule la somme des montants connus.", pts: 1 }, { label: "Trouve le montant qui manque (avec son signe). Explique.", pts: 2 }, { label: "Si " + w.n + " avait acheté le jeu vidéo deux fois (erreur de la banque), combien aurait-" + w.il + " à la fin du mois ?", pts: 1 }],
        sol: ul([M(ops.filter((o, i) => i !== miss).map((o) => sg(o[1])).join(" + ") + " = " + (fin - s0 - ops[miss][1])) + ".", "Variation totale : " + M(fin + " - " + s0 + " = " + (fin - s0)) + ". Montant manquant : " + M((fin - s0) + " - " + sg(fin - s0 - ops[miss][1]) + " = " + (ops[miss][1] > 0 ? "+" : "") + ops[miss][1]) + " (" + ops[miss][0] + ").", M(fin + " + " + sg(ops[2][1]) + " = " + (fin + ops[2][1])) + " CHF."]),
        chk: [[s0 + ops.reduce((a, o) => a + o[1], 0) === fin, "solde"], [fin > 0, "positif"]], vals: [ops[miss][1], fin + ops[2][1]] }); },
    () => { let b, l2, l3, top; do { b = [pk([-5, -3, 4, 6]), pk([-7, -2, 3, 5]), pk([-6, 2, -4, 8]), pk([3, -8, -5, 7])]; l2 = [b[0] + b[1], b[1] + b[2], b[2] + b[3]]; l3 = [l2[0] + l2[1], l2[1] + l2[2]]; top = l3[0] + l3[1]; } while ([...l2, ...l3, top].some((v) => Math.abs(v) < 2));
      const box = (x, y, s, hi) => "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"60\" height=\"30\" class=\"" + (hi ? "f-fill2" : "f-shape2") + "\"/>" + tx(x + 30, y + 20, s, hi ? "f-accent f-txt" : "f-txt", "middle", 14);
      const fig = svg(300, 140, box(30, 100, b[0]) + box(90, 100, "?", 1) + box(150, 100, b[2]) + box(210, 100, b[3]) + box(60, 68, "") + box(120, 68, l2[1]) + box(180, 68, "") + box(90, 36, "") + box(150, 36, "") + box(120, 4, ""), "pyramide");
      return X({ id: "reladd", lv: 3, titre: "La pyramide de nombres",
        q: "Dans cette pyramide, chaque brique contient la somme des deux briques sur lesquelles elle repose. Une brique du bas est cachée.", fig,
        parts: [{ label: "Trouve le nombre caché. Explique.", pts: 1 }, { label: "Complète toute la pyramide.", pts: 2 }, { label: "Si on augmente de 2 la brique en bas à gauche, de combien augmente le sommet ? Et si on augmente de 2 la brique cachée ?", pts: 2 }],
        sol: ul([M("? + " + sg(b[2]) + " = " + N(l2[1])) + ", donc " + M("? = " + N(l2[1]) + " - " + sg(b[2]) + " = " + N(b[1])) + ".", "Deuxième rangée : " + l2.map(N).join(" ; ") + ". Troisième : " + l3.map(N).join(" ; ") + ". Sommet : " + M(N(l3[0]) + " + " + sg(l3[1]) + " = " + N(top)) + ".", "La brique de gauche ne compte qu'une fois dans le sommet : +2. La brique cachée compte 3 fois (elle « monte » par trois chemins) : +6."]),
        chk: [[top === b[0] + 3 * b[1] + 3 * b[2] + b[3], "sommet"], [b[1] !== 0, "caché"]], vals: [b[1], top] }); },
  ];
  const RAISONR = [
    () => { const a = R.int(5, 9), c = R.int(2, a - 2), w = who();
      return X({ id: "reladd", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " écrit : " + M("(-" + a + ") - (-" + c + ") = -" + (a + c)) + " et " + M("(-" + c + ") - " + a + " = " + (a - c)) + ".",
        parts: [{ label: "Explique les erreurs (tu peux t'aider d'une droite graduée ou d'un thermomètre).", pts: 2 }, { label: "Écris les bons résultats.", pts: 1 }],
        sol: ul(["Soustraire un nombre, c'est additionner son opposé : " + M("(-" + a + ") - (-" + c + ") = (-" + a + ") + " + c) + ". Et " + M("(-" + c + ") - " + a) + " : on part de " + -c + " et on descend encore de " + a + ".", M("(-" + a + ") - (-" + c + ") = " + (c - a)) + " et " + M("(-" + c + ") - " + a + " = " + (-c - a)) + "."]),
        chk: [[c - a !== -(a + c), "erreur"]], vals: [c - a, -c - a] }); },
    () => VF({ id: "relrep" }, [
      () => { const a = R.int(2, 9), b = R.int(2, 9); return ["La somme de deux nombres négatifs est négative.", true, "Exemple : " + M("(-" + a + ") + (-" + b + ") = -" + (a + b)) + " : on descend deux fois."]; },
      () => { const a = R.int(2, 4), b = R.int(5, 9); return ["La différence de deux nombres négatifs est toujours négative.", false, "Contre-exemple : " + M("(-" + a + ") - (-" + b + ") = " + (b - a)) + "."]; },
      () => { const a = R.int(6, 12), b = R.int(2, 5); return [M("-" + a + " > -" + b) + " car " + a + " > " + b + ".", false, M("-" + a) + " est plus loin à gauche de 0 : " + M("-" + a + " < -" + b) + "."]; },
      () => ["L'opposé d'un nombre est toujours négatif.", false, "L'opposé de −5 est 5, qui est positif."],
      () => { const a = R.int(3, 9); return ["Entre −" + a + " et " + a + ", il y a " + (2 * a - 1) + " nombres entiers.", true, "De −" + (a - 1) + " à " + (a - 1) + " : " + (a - 1) + " négatifs, 0 et " + (a - 1) + " positifs, soit " + (2 * a - 1) + "."]; },
    ]),
  ];
  RICH.rel9 = { ids: ["relrep", "reladd"], label: "Nombres relatifs (9e)", ex: EXR, raison: RAISONR, minutes: 45 };

  // ===================== 9e · 7. 3D : espace, grandeurs et mesures =====================
  const PNAME = { 3: "triangle", 4: "quadrilatère", 5: "pentagone", 6: "hexagone", 7: "heptagone", 8: "octogone", 9: "ennéagone", 10: "décagone" };
  const EXS = [
    () => { const n = pk([5, 6, 7, 8]), m = pk([5, 6, 7, 9, 10].filter((x) => x !== n)), Fp = n + 2, Ap = 3 * n, Sp = 2 * n, Fy = n + 1, Ay = 2 * n, Sy = n + 1;
      return X({ id: "solides", lv: 1, titre: "Prisme et pyramide",
        q: "On considère un prisme droit et une pyramide qui ont tous deux pour base un " + PNAME[n] + " (" + n + " côtés).",
        parts: [{ label: "Combien de faces, d'arêtes et de sommets a le prisme ? Explique ton comptage.", pts: 2 }, { label: "Même question pour la pyramide.", pts: 2 }, { label: "Vérifie pour les deux solides : faces + sommets − arêtes = 2.", pts: 1 }, { label: "Un prisme a " + 3 * m + " arêtes. Quelle est la forme de sa base ?", pts: 1 }],
        sol: ul(["Faces : 2 bases + " + n + " rectangles = " + Fp + " ; arêtes : " + n + " en haut, " + n + " en bas, " + n + " verticales = " + Ap + " ; sommets : " + Sp + ".", "Faces : 1 base + " + n + " triangles = " + Fy + " ; arêtes : " + n + " + " + n + " = " + Ay + " ; sommets : " + n + " + 1 = " + Sy + ".", M(Fp + " + " + Sp + " - " + Ap + " = 2") + " et " + M(Fy + " + " + Sy + " - " + Ay + " = 2") + " (relation d'Euler).", M(3 * m + " : 3 = " + m) + " côtés : un " + PNAME[m] + "."]),
        chk: [[Fp + Sp - Ap === 2 && Fy + Sy - Ay === 2, "Euler"]], vals: [Fp, Ap, Sp, Fy, Ay, Sy, m] }); },
    () => { const L = pk([32, 30, 34]), l = pk([18, 20, 19]), h = pk([11, 12, 13]), V = L * l * h, Ac = L * l + 2 * (L * h + l * h), w = who();
      return X({ id: "volpave", lv: 2, titre: "La boîte à chaussures",
        q: "Une boîte à chaussures (sans couvercle) est un pavé de " + Q(L, "cm") + " de long, " + Q(l, "cm") + " de large et " + Q(h, "cm") + " de haut. Les chaussures de " + w.n + " sont en pointure " + pk([38, 41, 43]) + ".",
        parts: [{ label: "Calcule le volume de la boîte en cm³, puis en dm³.", pts: 2 }, { label: "Calcule l'aire du carton nécessaire (5 faces, sans couvercle).", pts: 2 }, { label: "Le couvercle déborde de 1 cm de chaque côté (sans les bords). Quelle est son aire ?", pts: 1 }],
        sol: ul([M(L + " \\cdot " + l + " \\cdot " + h + " = " + N(V)) + " cm³ = " + Q(V / 1000, "dm^3") + ".", "Fond " + M(L + " \\cdot " + l + " = " + L * l) + ", deux grands côtés " + M("2 \\cdot " + L + " \\cdot " + h + " = " + 2 * L * h) + ", deux petits " + M("2 \\cdot " + l + " \\cdot " + h + " = " + 2 * l * h) + " : " + Q(Ac, "cm^2") + ". La pointure ne sert à rien.", M((L + 2) + " \\cdot " + (l + 2) + " = " + (L + 2) * (l + 2)) + " cm²."]),
        chk: [[Ac === L * l + 2 * L * h + 2 * l * h, "aire"]], vals: [V, V / 1000, Ac, (L + 2) * (l + 2)] }); },
    () => { let L, l, d, deb, V, Vl, min; do { L = pk([4, 5, 6]); l = pk([2.5, 3]); d = pk([0.4, 0.5, 0.6, 0.75]); deb = pk([20, 25, 40, 50]); V = r6(L * l * d); Vl = r6(V * 1000); min = Vl / deb; } while (!Number.isInteger(min) || min < 90);
      return X({ id: "volpave", lv: 2, titre: "Le bassin du jardin",
        q: "Un bassin a la forme d'un pavé : le fond est un rectangle de " + Q(L, "m") + " sur " + Q(l, "m") + ". Il contient " + Q(V, "m^3") + " d'eau.",
        parts: [{ label: "Quelle est la hauteur de l'eau ? Donne-la en m et en cm.", pts: 2 }, { label: "Combien de litres d'eau y a-t-il ?", pts: 1 }, { label: "On le remplit avec un tuyau qui débite " + deb + " L par minute. Combien de temps faut-il (en h et min) ?", pts: 2 }],
        sol: ul([M("V = L \\cdot l \\cdot h") + ", donc " + M("h = " + N(V) + " : (" + L + " \\cdot " + N(l) + ") = " + N(V) + " : " + N(L * l) + " = " + N(d)) + " m = " + Q(d * 100, "cm") + ".", M("1" + u("m^3") + " = 1000" + u("L")) + " : " + Q(Vl, "L") + ".", M(N(Vl) + " : " + deb + " = " + N(min)) + " min = " + dur(min) + "."]),
        chk: [[Math.abs(L * l * d - V) < 1e-9, "hauteur"], [Number.isInteger(min), "minutes entières"]], vals: [d, d * 100, Vl, min] }); },
    () => { const [a, b, c] = sh([3, 4, 5, 6, 7]).slice(0, 3), n = a * b * c, in0 = (a - 2) * (b - 2) * (c - 2), Ap = 2 * (a * b + b * c + a * c), two = 4 * ((a - 2) + (b - 2) + (c - 2));
      return X({ id: "volpave", lv: 3, titre: "Les petits cubes peints",
        q: "On assemble des petits cubes de 1 cm d'arête pour former un pavé de " + a + " cm × " + b + " cm × " + c + " cm. Puis on peint tout l'extérieur du pavé en rouge.",
        parts: [{ label: "Combien de petits cubes faut-il ? Quel est le volume du pavé ?", pts: 1 }, { label: "Quelle est l'aire de la surface peinte ?", pts: 1 }, { label: "Combien de petits cubes ont 3 faces peintes ? (Pense aux coins.)", pts: 1 }, { label: "Combien de petits cubes n'ont <b>aucune</b> face peinte ? Explique.", pts: 2 }],
        sol: ul([M(a + " \\cdot " + b + " \\cdot " + c + " = " + n) + " cubes ; volume " + Q(n, "cm^3") + ".", M("2 \\cdot (" + a + " \\cdot " + b + " + " + b + " \\cdot " + c + " + " + a + " \\cdot " + c + ") = " + Ap) + " cm².", "Les 8 cubes des sommets.", "Ce sont ceux de l'intérieur : un pavé de " + M((a - 2) + " \\cdot " + (b - 2) + " \\cdot " + (c - 2) + " = " + in0) + " cubes (on enlève une couche de chaque côté). Les cubes à 2 faces peintes, sur les arêtes, sont " + two + "."]),
        chk: [[n === in0 + 8 + two + 2 * ((a - 2) * (b - 2) + (b - 2) * (c - 2) + (a - 2) * (c - 2)), "dénombrement"]], vals: [n, Ap, in0] }); },
  ];
  const RAISONS = [
    () => VF({ id: "volpave" }, [
      () => { const a = pk([2, 3]); return ["Si on double l'arête d'un cube, son volume double.", false, "Il est multiplié par 8 : " + M(a + "^3 = " + a ** 3) + " et " + M(2 * a + "^3 = " + 8 * a ** 3) + "."]; },
      () => ["Deux pavés de même volume ont la même aire.", false, "1 × 1 × 8 et 2 × 2 × 2 ont un volume de 8 cm³, mais des aires de 34 cm² et 24 cm²."],
      () => ["Un cube est un pavé particulier.", true, "C'est un pavé dont les trois dimensions sont égales."],
      () => ["Un pavé a 6 faces, 12 arêtes et 8 sommets.", true, "6 + 8 − 12 = 2 (relation d'Euler)."],
      () => { const n = pk([5, 6, 8]); return ["Une pyramide à base " + PNAME[n] + " a " + 2 * n + " faces.", false, "Elle a " + n + " faces triangulaires + 1 base = " + (n + 1) + " faces (" + 2 * n + ", ce sont ses arêtes)."]; },
    ]),
    () => { const a = pk([4, 5, 6, 7]), w = who();
      return X({ id: "volpave", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " calcule le volume d'un cube de " + Q(a, "cm") + " d'arête : " + M(a + " \\cdot 3 = " + 3 * a) + " cm³. Puis son aire : " + M(a + " \\cdot " + a + " = " + a * a) + " cm².",
        parts: [{ label: "Quelles sont ses deux erreurs ?", pts: 2 }, { label: "Calcule le volume et l'aire du cube.", pts: 1 }],
        sol: ul(["Le volume est " + M(a + "^3 = " + a + " \\cdot " + a + " \\cdot " + a) + " (pas " + a + " · 3) ; l'aire du cube compte ses 6 faces (" + a * a + " cm², c'est l'aire d'une seule face).", "Volume " + M(a + "^3 = " + a ** 3) + " cm³ ; aire " + M("6 \\cdot " + a * a + " = " + 6 * a * a) + " cm²."]),
        chk: [[a ** 3 !== 3 * a, "erreur"]], vals: [a ** 3, 6 * a * a] }); },
  ];
  RICH.sol9 = { ids: ["solides", "volpave"], label: "Solides et volumes (9e)", ex: EXS, raison: RAISONS, minutes: 45 };

  // ===================== 9e · 8. Écriture fractionnaire (dans Q+) =====================
  // Écriture décimale avec période : 7/24 = 0,291\overline{6}.
  const perDec = (n, d) => { const ip = Math.floor(n / d); let r = n % d, s = "", seen = {}; while (r && seen[r] === undefined) { seen[r] = s.length; r *= 10; s += Math.floor(r / d); r %= d; } return r ? ip + "{,}" + s.slice(0, seen[r]) + "\\overline{" + s.slice(seen[r]) + "}" : ip + (s ? "{,}" + s : ""); };
  const EXF = [
    () => { const [n, f1, f2] = pk([[24, [1, 3], [3, 8]], [20, [2, 5], [1, 4]], [30, [2, 5], [1, 3]], [28, [3, 7], [1, 4]], [18, [4, 9], [1, 3]]] /* 26.11 : classe de 18 (et non 36) */), b = (n * f1[0]) / f1[1], p = (n * f2[0]) / f2[1], v = n - b - p, fv2 = fr(v, n);
      return X({ id: "fractout", lv: 1, titre: "Comment viens-tu à l'école ?",
        q: "Dans une classe de " + n + " élèves, " + M(ft(f1)) + " des élèves viennent en bus, " + M(ft(f2)) + " à pied et les autres à vélo.",
        parts: [{ label: "Combien d'élèves viennent en bus ? à pied ?", pts: 2 }, { label: "Combien viennent à vélo ?", pts: 1 }, { label: "Quelle fraction de la classe vient à vélo ? Simplifie-la.", pts: 1 }, { label: "Est-ce plus ou moins que le quart de la classe ? Justifie.", pts: 1 }],
        sol: ul([M(ft(f1) + " \\text{ de } " + n + " = " + n + " : " + f1[1] + " \\cdot " + f1[0] + " = " + b) + " ; " + M(ft(f2) + " \\text{ de } " + n + " = " + p) + ".", M(n + " - " + b + " - " + p + " = " + v) + " élèves.", M("\\frac{" + v + "}{" + n + "}" + (fv2[1] !== n ? " = " + ft(fv2) : "")) + ".", "Le quart, c'est " + M(n + " : 4 = " + N(n / 4)) + " élèves : " + (v > n / 4 ? "plus" : v < n / 4 ? "moins" : "autant") + " (" + v + " élèves)."]),
        chk: [[Number.isInteger(b) && Number.isInteger(p) && v > 1 && v * 4 !== n, "entiers"]], vals: [b, p, v] }); },
    () => { let F3; do F3 = sh([[1, 2], [2, 3], [3, 4], [5, 6], [3, 8], [5, 8], [5, 12], [7, 12], [1, 3], [1, 4], [1, 6], [7, 8]]).slice(0, 3); while (new Set(F3.map((f) => f[1])).size < 3 || Math.abs(F3.reduce((t, f) => t + f[0] / f[1], 0) - 1) < 1e-9);
      const names = sh(["Aya", "Ben", "Chloé", "Dario", "Eva", "Fanny"]).slice(0, 3), k = pk([2, 3]), shown = [[F3[0][0] * k, F3[0][1] * k], F3[1], F3[2]], D = F3.reduce((m, f) => lcm(m, f[1]), 1), srt = F3.map((f, i) => [f, names[i]]).sort((x, y) => fv(y[0]) - fv(x[0])), S = F3.reduce((s, f) => fadd(s, f), [0, 1]);
      return X({ id: "fracrep", lv: 2, titre: "Les tartes",
        q: "Trois amis ont chacun une tarte de même taille. " + names.map((n, i) => n + " en a mangé " + M("\\frac{" + shown[i][0] + "}{" + shown[i][1] + "}")).join(", ") + ".",
        parts: [{ label: "Simplifie la fraction de " + names[0] + ".", pts: 1 }, { label: "Écris les trois fractions avec le même dénominateur, puis range-les de la plus grande à la plus petite.", pts: 2 }, { label: "Qui a mangé le plus ?", pts: 1 }, { label: "Ensemble, ont-ils mangé plus d'une tarte entière ? Justifie par un calcul.", pts: 2 }],
        sol: ul([M("\\frac{" + shown[0][0] + "}{" + shown[0][1] + "} = " + ft(F3[0])) + " (on divise par " + k + ").", "Dénominateur commun " + D + " : " + F3.map((f, i) => names[i] + " " + M("\\frac{" + f[0] * (D / f[1]) + "}{" + D + "}")).join(", ") + ". Ordre : " + srt.map((x) => x[1]).join(" > ") + ".", srt[0][1] + ".", "Somme : " + M("\\frac{" + F3.map((f) => f[0] * (D / f[1])).join(" + ") + "}{" + D + "} = " + ft(S)) + " : " + (fv(S) > 1 ? "oui, plus d'une tarte." : "non, moins d'une tarte.")]),
        chk: [[new Set(F3.map(fv)).size === 3, "distinctes"], [Math.abs(fv(S) - 1) > 1e-9, "pas égal à 1"]], vals: [fv(S)] }); },
    () => { let c; do { c = [R.int(9, 18), R.int(7, 14)]; c.push(40 - c[0] - c[1]); } while (c[2] < 5 || new Set(c).size < 3); const sp = ["football", "natation", "basket"], k = pk([5, 7, 11]), n2 = 24;
      return X({ id: "fracconv", lv: 2, titre: "Le sondage",
        q: "On a demandé à 40 élèves leur sport préféré : " + sp.map((s, i) => c[i] + " ont choisi " + (s === "natation" ? "la " : "le ") + s).join(", ") + ". Dans une autre classe de " + n2 + " élèves, " + k + " ont choisi le football.",
        parts: [{ label: "Pour chaque sport, écris la fraction des 40 élèves (simplifiée), puis son écriture décimale et le pourcentage.", pts: 3 }, { label: "Écris " + M("\\frac{" + k + "}{" + n2 + "}") + " sous forme décimale (indique la période).", pts: 1 }, { label: "Dans quel groupe la part d'élèves qui préfèrent le football est-elle la plus grande ?", pts: 1 }],
        sol: ul([sp.map((s, i) => s + " : " + M("\\frac{" + c[i] + "}{40} = " + ft(fr(c[i], 40)) + " = " + N(c[i] / 40) + " = " + N(r6(c[i] * 2.5)) + "\\,\\%")).join(" ; ") + ".", M("\\frac{" + k + "}{" + n2 + "} = " + perDec(k, n2)) + "… (les chiffres sous la barre se répètent), soit environ " + N(Math.round((k / n2) * 1000) / 10) + " %.", (c[0] / 40 > k / n2 ? "Dans le premier groupe" : "Dans la deuxième classe") + " : " + N(c[0] / 40) + " " + (c[0] / 40 > k / n2 ? ">" : "<") + " " + N(Math.round((k / n2) * 1000) / 1000) + "…"]),
        chk: [[c[0] + c[1] + c[2] === 40, "total"], [Math.abs(c[0] / 40 - k / n2) > 1e-9, "comparaison"], [/overline/.test(perDec(k, n2)), "période"]], vals: c.map((x) => x / 40) }); },
    () => { let f0, us, ad, T0, a1, fin; do { f0 = pk([[3, 4], [2, 3], [5, 6], [4, 5]]); us = pk([[2, 5], [1, 3], [1, 4], [3, 10], [5, 12]]); ad = pk([[1, 6], [1, 5], [1, 4], [1, 12]]); T0 = pk([60, 120]); a1 = fsub(f0, us); fin = fadd(a1, ad); } while (a1[0] <= 0 || fv(fin) >= 1 || !Number.isInteger((T0 * fin[0]) / fin[1]));
      const Lf = (T0 * fin[0]) / fin[1], w = who();
      return X({ id: "fracadd", lv: 3, titre: "Le réservoir",
        q: "Le réservoir de la voiture de la famille de " + w.n + " contient " + T0 + " L quand il est plein. Au départ, il est rempli aux " + M(ft(f0)) + ". Le trajet consomme " + M(ft(us)) + " du réservoir plein. À l'arrivée, on ajoute " + M(ft(ad)) + " d'un réservoir plein.",
        parts: [{ label: "Quelle fraction du réservoir reste-t-il après le trajet ?", pts: 2 }, { label: "Quelle fraction après le complément ?", pts: 1 }, { label: "Combien de litres cela représente-t-il ?", pts: 1 }, { label: "Combien de litres faudrait-il encore pour faire le plein ?", pts: 1 }],
        sol: ul([M(ft(f0) + " - " + ft(us) + " = " + ft(a1)) + " (même dénominateur d'abord).", M(ft(a1) + " + " + ft(ad) + " = " + ft(fin)) + ".", M(ft(fin) + " \\text{ de } " + T0 + " = " + Lf) + " L.", M(T0 + " - " + Lf + " = " + (T0 - Lf)) + " L."]),
        chk: [[Math.abs(fv(fin) - (fv(f0) - fv(us) + fv(ad))) < 1e-9, "fractions"]], vals: [fv(a1), fv(fin), Lf, T0 - Lf] }); },
  ];
  const RAISONF = [
    () => { let a, b, c, d; do { [a, b] = pk([[1, 3], [2, 5], [1, 4], [3, 7]]); [c, d] = pk([[1, 2], [1, 6], [2, 3]]); } while (Math.abs(a / b + c / d - 1) < 1e-9); const w = who(), S = fadd([a, b], [c, d]);
      return X({ id: "fracadd", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " écrit : " + M("\\frac{" + a + "}{" + b + "} + \\frac{" + c + "}{" + d + "} = \\frac{" + (a + c) + "}{" + (b + d) + "}") + ".",
        parts: [{ label: "Explique son erreur. Montre avec " + M("\\frac{1}{2} + \\frac{1}{2}") + " que sa méthode ne peut pas marcher.", pts: 2 }, { label: "Calcule correctement.", pts: 1 }],
        sol: ul(["On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur. Avec sa méthode, " + M("\\frac{1}{2} + \\frac{1}{2} = \\frac{2}{4} = \\frac{1}{2}") + ", alors que deux demis font 1.", M("\\frac{" + a * (lcm(b, d) / b) + "}{" + lcm(b, d) + "} + \\frac{" + c * (lcm(b, d) / d) + "}{" + lcm(b, d) + "} = " + ft(S)) + "."]),
        chk: [[Math.abs(fv(S) - (a + c) / (b + d)) > 1e-9, "erreur"]], vals: [fv(S)] }); },
    () => VF({ id: "fracper" }, [
      () => ["On a " + M("\\frac{2}{3} = 0{,}66") + ".", false, M("\\frac{2}{3} = 0{,}666\\ldots = 0{,}\\overline{6}") + " : 0,66 n'en est qu'un arrondi."],
      () => { const p = pk([[3, 4, 75], [2, 5, 40], [7, 20, 35]]); return [M("\\frac{" + p[0] + "}{" + p[1] + "} = " + p[2] + "\\,\\%") + ".", true, M("\\frac{" + p[0] + "}{" + p[1] + "} = \\frac{" + p[2] + "}{100}") + "."]; },
      () => ["Si on ajoute 1 au numérateur et au dénominateur, la fraction ne change pas.", false, M("\\frac{1}{2} \\ne \\frac{2}{3}") + " (0,5 et 0,666…)."],
      () => [M("\\frac{1}{7} > \\frac{1}{6}") + " car 7 > 6.", false, "Partager en 7 donne des parts plus petites qu'en 6 : " + M("\\frac{1}{7} < \\frac{1}{6}") + "."],
      () => [M("\\frac{5}{8} > \\frac{3}{5}") + ".", true, M("\\frac{25}{40} > \\frac{24}{40}") + "."],
      () => [M("\\frac{1}{3} = 0{,}\\overline{3}") + ", donc " + M("3 \\cdot 0{,}\\overline{3} = 1") + ".", true, M("3 \\cdot \\frac{1}{3} = 1") + " (et " + M("0{,}\\overline{9} = 1") + ")."],
    ]),
  ];
  RICH.frac9 = { ids: ["fracrep", "fracsimp", "fracconv", "fracper", "fractout", "fracadd"], label: "Écriture fractionnaire (9e)", ex: EXF, raison: RAISONF, minutes: 45 };

  // ===================== 9e · 9. Proportionnalité =====================
  const EXPR = [
    () => { const p = pk([1.8, 2.4, 3.2, 2.6]), V = [2, 5, pk([7, 8]), 12], bud = pk([30, 40]), maxL = Math.floor(bud / p + 1e-9), bot = pk([[1.5, 3.3], [1.5, 4.2], [1.5, 3.6], [1.5, 4.5]].filter((x) => Math.abs(x[1] / x[0] - p) > 0.01)), pb = r6(bot[1] / bot[0]);
      const show = V.map((v, i) => (i === 1 || i === 3 ? "?" : chf(r6(v * p))));
      return X({ id: "proptab", lv: 1, titre: "Le jus de pommes",
        q: "À la ferme, le jus de pommes se vend au litre. Le prix est proportionnel à la quantité." + tab(["volume (L)", ...V.map(String)], [["prix (CHF)", ...show]]),
        parts: [{ label: "Quel est le prix d'un litre ? Explique comment tu le trouves.", pts: 1 }, { label: "Complète le tableau.", pts: 2 }, { label: "Avec " + bud + " CHF, combien de litres entiers peut-on acheter au maximum ?", pts: 1 }, { label: "Au magasin, la bouteille de " + N(bot[0]) + " L coûte " + chf(bot[1]) + ". Où le jus est-il le moins cher ?", pts: 1 }],
        sol: ul([M(Nk(2 * p, 2) + " : 2 = " + Nk(p, 2)) + " CHF.", M("5 \\cdot " + N(p) + " = " + Nk(5 * p, 2)) + " ; " + M("12 \\cdot " + N(p) + " = " + Nk(12 * p, 2)) + " CHF.", M(bud + " : " + N(p) + " \\approx " + N(Math.round((bud / p) * 100) / 100)) + " : " + maxL + " litres.", "Au magasin : " + M(N(bot[1]) + " : " + N(bot[0]) + " = " + Nk(pb, 2)) + " CHF/L ; " + (pb < p ? "le magasin est moins cher." : pb > p ? "la ferme est moins chère." : "même prix.")]),
        chk: [[maxL * p <= bud && (maxL + 1) * p > bud, "max"], [Math.abs(pb - p) > 1e-9, "comparaison"]], vals: [p, 5 * p, 12 * p, maxL, pb] }); },
    () => { const r = pk([0.93, 0.94, 0.96, 0.97]), ch = pk([200, 250, 300]), gl = pk([3.5, 4, 4.5]), ve = pk([89, 79, 99]), vg = pk([85, 79, 92]), eur = Math.round((ch / r) * 100) / 100, glc = Math.round(gl * r * 100) / 100, vec = Math.round(ve * r * 100) / 100;
      return X({ id: "change", lv: 2, titre: "Vacances en Italie",
        q: "Avant de partir en Italie, une famille change de l'argent au taux de " + M("1" + u("EUR") + " = " + N(r) + u("CHF")) + ".",
        parts: [{ label: "Combien d'euros reçoit-elle pour " + ch + " CHF ? (au centime)", pts: 1 }, { label: "Une glace coûte " + M(N(gl) + u("EUR")) + ". Combien est-ce en francs ?", pts: 1 }, { label: "Une veste coûte " + ve + " EUR en Italie et " + vg + " CHF à Genève. Où est-elle la moins chère ?", pts: 2 }, { label: "La banque prend en plus 5 CHF de frais à chaque change. Le montant reçu est-il encore proportionnel au montant changé ? Explique.", pts: 1 }],
        sol: ul([M(ch + " : " + N(r) + " \\approx " + Nk(eur, 2)) + " EUR.", M(N(gl) + " \\cdot " + N(r) + " \\approx " + Nk(glc, 2)) + " CHF.", M(ve + " \\cdot " + N(r) + " \\approx " + Nk(vec, 2)) + " CHF : " + (vec < vg ? "moins chère en Italie." : vec > vg ? "moins chère à Genève." : "même prix."), "Non : pour 0 CHF on ne reçoit rien, mais pour 10 CHF on ne reçoit que l'équivalent de 5 CHF ; doubler la somme ne double pas le montant reçu."]),
        chk: [[Math.abs(vec - vg) > 0.005, "pas d'égalité"]], vals: [eur, glc, vec] }); },
    () => { const base = 4, Fa = pk([250, 300, 200]), Oe = pk([2, 3]), La = pk([5, 4, 6]), Su = pk([60, 80, 90]), p = pk([6, 10, 3]), k = p / base, oe = Oe * k, maxP = Math.floor((1000 / Fa) * base + 1e-9);
      return X({ id: "prop", lv: 2, titre: "La recette du gâteau",
        q: "Recette pour 4 personnes : " + Fa + " g de farine, " + Oe + " œufs, " + La + " dL de lait, " + Su + " g de sucre. Cuire " + pk([35, 40]) + " min au four à 180 °C.",
        parts: [{ label: "Calcule les quantités pour " + p + " personnes.", pts: 2 }, { label: "Combien d'œufs faut-il en pratique ? Explique.", pts: 1 }, { label: "Quelles données ne changent pas ? Pourquoi ?", pts: 1 }, { label: "Avec un paquet de 1 kg de farine, pour combien de personnes au maximum peut-on faire ce gâteau ?", pts: 1 }],
        sol: ul(["Coefficient " + M(p + " : 4 = " + N(k)) + " : farine " + N(Fa * k) + " g, œufs " + N(oe) + ", lait " + N(La * k) + " dL, sucre " + N(Su * k) + " g.", Number.isInteger(oe) ? oe + " œufs, tout juste." : N(oe) + " œufs : on prend " + Math.round(oe) + " (ou " + Math.ceil(oe) + " petits) ; on ne coupe pas un œuf.", "La température et la durée de cuisson ne sont pas proportionnelles au nombre de personnes (elles dépendent du four et de l'épaisseur du gâteau).", M("1000 : " + Fa + " \\cdot 4 = " + N((1000 / Fa) * 4)) + " : " + maxP + " personnes."]),
        chk: [[k !== 1, "coef"], [maxP * Fa / base <= 1000, "farine"]], vals: [Fa * k, oe, La * k, Su * k, maxP] }); },
    () => { const [w, h, W] = pk([[10, 15, 24], [10, 15, 30], [9, 13, 22.5], [13, 18, 32.5], [12, 18, 30]]), k = W / w, H = r6(h * k), fr2 = pk([[30, 40], [24, 36], [40, 50]]), fits = W <= fr2[0] && H <= fr2[1];
      return X({ id: "agrand", lv: 3, titre: "Agrandir une photo",
        q: "Une photo mesure " + Q(w, "cm") + " de large et " + Q(h, "cm") + " de haut. On l'agrandit pour qu'elle mesure " + Q(W, "cm") + " de large, sans la déformer.",
        parts: [{ label: "Par quel nombre a-t-on multiplié les longueurs ?", pts: 1 }, { label: "Calcule la nouvelle hauteur.", pts: 1 }, { label: "Peut-on la mettre dans un cadre de " + fr2[0] + " cm × " + fr2[1] + " cm ? Justifie.", pts: 1 }, { label: "Combien de fois plus de papier faut-il pour l'agrandissement ? (Compare les aires.)", pts: 2 }],
        sol: ul([M(N(W) + " : " + w + " = " + N(k)) + ".", M(h + " \\cdot " + N(k) + " = " + N(H)) + " cm.", fits ? "Oui : " + N(W) + " ≤ " + fr2[0] + " et " + N(H) + " ≤ " + fr2[1] + "." : "Non : " + (W > fr2[0] ? N(W) + " > " + fr2[0] : N(H) + " > " + fr2[1]) + ".", "Aires : " + M(w + " \\cdot " + h + " = " + w * h) + " cm² et " + M(N(W) + " \\cdot " + N(H) + " = " + N(r6(W * H))) + " cm² : " + M(N(r6(W * H)) + " : " + w * h + " = " + N(r6(k * k))) + " fois (c'est " + M(N(k) + "^2") + ", pas " + N(k) + " !)."]),
        chk: [[Math.abs((W * H) / (w * h) - k * k) < 1e-9, "aire k²"]], vals: [k, H, k * k] }); },
  ];
  const RAISONPR = [
    () => VF({ id: "prop", titre: "Proportionnel ou pas ?", q: "Pour chaque situation, dis si les deux grandeurs sont proportionnelles (vrai) ou non (faux), et justifie." }, [
      () => { const pc = pk([6, 7]), km = pk([3, 3.5]); return ["Taxi : " + pc + " CHF de prise en charge, puis " + N(km) + " CHF par km. Le prix est proportionnel à la distance.", false, "Pour 2 km : " + N(pc + 2 * km) + " CHF ; pour 4 km : " + N(pc + 4 * km) + " CHF, ce n'est pas le double."]; },
      () => ["La taille d'un enfant est proportionnelle à son âge.", false, "À 1 an : environ 75 cm ; à 10 ans, pas 750 cm !"],
      () => ["Le périmètre d'un carré est proportionnel à la longueur de son côté.", true, "P = 4 · c : on multiplie toujours par 4."],
      () => ["L'aire d'un carré est proportionnelle à la longueur de son côté.", false, "Côté 2 : aire 4 ; côté 4 : aire 16, quatre fois plus et non deux fois plus."],
      () => { const p = pk([1.89, 1.95, 2.04]); return ["À la station, le prix payé est proportionnel au nombre de litres d'essence.", true, "On paie " + N(p) + " CHF par litre : prix = " + N(p) + " · litres."]; },
    ]),
    () => { const Fa = pk([250, 300]), La = pk([4, 5]), w = who();
      return X({ id: "prop", lv: 2, titre: "Trouve l'erreur",
        q: "Une recette pour 4 personnes demande " + Fa + " g de farine et " + La + " dL de lait. Pour 6 personnes, " + w.n + " ajoute 2 à chaque quantité : " + (Fa + 2) + " g de farine et " + (La + 2) + " dL de lait.",
        parts: [{ label: "Explique pourquoi son raisonnement est faux.", pts: 1 }, { label: "Donne les bonnes quantités.", pts: 1 }],
        sol: ul(["Il y a 2 personnes de plus, mais chaque quantité doit être multipliée par " + M("6 : 4 = 1{,}5") + ", pas augmentée de 2 (2 g de farine pour 2 personnes, c'est presque rien !).", M(Fa + " \\cdot 1{,}5 = " + N(Fa * 1.5)) + " g ; " + M(La + " \\cdot 1{,}5 = " + N(La * 1.5)) + " dL."]),
        chk: [[Fa * 1.5 !== Fa + 2, "différent"]], vals: [Fa * 1.5, La * 1.5] }); },
  ];
  RICH.prop9 = { ids: ["proptab", "prop", "change", "agrand"], label: "Proportionnalité (9e)", ex: EXPR, raison: RAISONPR, minutes: 45 };

  // ===================== 9e · 11. Transformations du plan (symétries et translations dans un repère) =====================
  const pt = (L, x, y) => M(L + "(" + N(x) + " \\,;\\, " + N(y) + ")");
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0 || v === 1 || v === -1); return v; };
  const EXT = [
    () => { let a, b, c, d, e, f; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); e = nz(-5, 5); f = nz(-5, 5); } while (Math.abs(a) === Math.abs(b) || Math.abs(c) === Math.abs(d) || Math.abs(e) === Math.abs(f));
      return X({ id: "symetries", lv: 1, titre: "Symétries dans le repère",
        q: "On donne les points " + pt("A", a, b) + ", " + pt("B", c, d) + " et " + pt("C", e, f) + ".", fig: grid(-6, 6, -6, 6, [[a, b, "A"], [c, d, "B"], [e, f, "C"]]),
        parts: [{ label: "Donne les coordonnées de " + M("A'") + ", symétrique de " + M("A") + " par rapport à l'axe des ordonnées (vertical).", pts: 1 }, { label: "Donne les coordonnées de " + M("B'") + ", symétrique de " + M("B") + " par rapport à l'axe des abscisses (horizontal).", pts: 1 }, { label: "Donne les coordonnées de " + M("C'") + ", symétrique de " + M("C") + " par rapport à l'axe des abscisses, puis de " + M("C''") + ", symétrique de " + M("C'") + " par rapport à l'axe des ordonnées.", pts: 2 }, { label: "Énonce la règle : que deviennent les coordonnées par chacune de ces deux symétries ?", pts: 1 }],
        sol: ul([pt("A'", -a, b) + " : l'abscisse change de signe.", pt("B'", c, -d) + " : l'ordonnée change de signe.", pt("C'", e, -f) + " puis " + pt("C''", -e, -f) + " (les deux coordonnées ont changé de signe : c'est la symétrie de centre O).", "Axe des ordonnées : " + M("(x \\,;\\, y) \\to (-x \\,;\\, y)") + ". Axe des abscisses : " + M("(x \\,;\\, y) \\to (x \\,;\\, -y)") + "."]),
        chk: [[a !== 0 && d !== 0, "non nul"]], vals: [-a, -d, -e, -f] }); },
    () => { let dx, dy, P, I; do { dx = nz(-5, 5); dy = nz(-4, 4); P = [[-3, -2], [0, -2], [-2, 1]].map(([x, y]) => [x + R.int(-1, 1), y + R.int(-1, 1)]); I = P.map(([x, y]) => [x + dx, y + dy]); } while (Math.abs(dx) + Math.abs(dy) < 4 || I.some(([x, y]) => Math.abs(x) > 6 || Math.abs(y) > 5)); const Q2 = [nz(-5, 5), nz(-5, 5)];
      const dir = (v, p, n) => (v > 0 ? v + " " + p : -v + " " + n);
      return X({ id: "symetries", lv: 2, titre: "La translation",
        q: "Le triangle " + M("ABC") + " a pour sommets " + pt("A", ...P[0]) + ", " + pt("B", ...P[1]) + ", " + pt("C", ...P[2]) + ". Une translation envoie " + M("A") + " sur " + pt("A'", ...I[0]) + ".", fig: grid(-7, 7, -6, 6, [[...P[0], "A"], [...P[1], "B"], [...P[2], "C"], [...I[0], "A'"]], [[P]]),
        parts: [{ label: "Décris cette translation (de combien d'unités vers la droite ou la gauche, vers le haut ou le bas ?).", pts: 1 }, { label: "Donne les coordonnées de " + M("B'") + " et " + M("C'") + ".", pts: 2 }, { label: "Par la même translation, un point " + M("D") + " a pour image " + pt("D'", ...Q2) + ". Trouve " + M("D") + ".", pts: 1 }],
        sol: ul([dir(dx, "vers la droite", "vers la gauche") + " et " + dir(dy, "vers le haut", "vers le bas") + " : on ajoute " + N(dx) + " aux abscisses et " + N(dy) + " aux ordonnées.", pt("B'", ...I[1]) + " et " + pt("C'", ...I[2]) + ".", "On fait le chemin inverse : " + pt("D", Q2[0] - dx, Q2[1] - dy) + "."]),
        chk: [[I[0][0] - P[0][0] === dx, "translation"]], vals: [dx, dy] }); },
    () => { let A2; do A2 = [[nz(1, 4), nz(1, 4)], [nz(1, 5), nz(-3, 3)], [nz(2, 5), nz(1, 5)]]; while (A2[0][1] === A2[1][1] || A2[0][0] === A2[2][0]);
      const t = [nz(-4, -2), nz(-5, -2)], Tr = { y: (p) => [-p[0], p[1]], x: (p) => [p[0], -p[1]], t: (p) => [p[0] + t[0], p[1] + t[1]] }, ord = sh(["y", "x", "t"]), nm = { y: "symétrie d'axe des ordonnées", x: "symétrie d'axe des abscisses", t: "translation" };
      const Fs = ord.map((k) => A2.map(Tr[k]));
      return X({ id: "symetries", lv: 2, titre: "Quelle transformation ?",
        q: "Le triangle " + M("T") + " a pour sommets " + A2.map((p) => M("(" + p.join(" \\,;\\, ") + ")")).join(", ") + ". On a construit trois images de " + M("T") + " :<br>" + Fs.map((F, i) => M("T_" + (i + 1)) + " : " + F.map((p) => M("(" + p.join(" \\,;\\, ") + ")")).join(", ")).join("<br>"),
        parts: [{ label: "Pour chaque image, dis par quelle transformation on l'a obtenue (symétrie d'axe des abscisses, symétrie d'axe des ordonnées ou translation). Justifie avec les coordonnées.", pts: 3 }, { label: "Pour la translation, décris le déplacement.", pts: 1 }],
        sol: ul([ord.map((k, i) => M("T_" + (i + 1)) + " : " + nm[k] + (k === "y" ? " (abscisses opposées)" : k === "x" ? " (ordonnées opposées)" : " (on ajoute la même chose à chaque point)")).join(" ; ") + ".", (t[0] < 0 ? -t[0] + " vers la gauche" : t[0] + " vers la droite") + " et " + (-t[1]) + " vers le bas."]),
        chk: [[Fs.every((F) => F.some((p, i) => p[0] !== A2[i][0] || p[1] !== A2[i][1])), "images distinctes"]], vals: [] }); },
    () => { const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5), dx = nz(-4, 4), dy = nz(-4, 4);
      return X({ id: "symetries", lv: 3, titre: "Enchaîner les transformations",
        q: "On part du point " + pt("P", a, b) + ".",
        parts: [{ label: "On applique la symétrie d'axe des abscisses, puis la symétrie d'axe des ordonnées. Où arrive " + M("P") + " ?", pts: 1 }, { label: "Et si on fait les deux symétries dans l'autre ordre ?", pts: 1 }, { label: "On applique à " + M("P") + " la translation « " + (dx > 0 ? dx + " à droite" : -dx + " à gauche") + ", " + (dy > 0 ? dy + " en haut" : -dy + " en bas") + " », puis la translation inverse. Où arrive-t-on ?", pts: 1 }, { label: "Trouve le point " + M("Q") + " dont le symétrique par rapport à l'axe des ordonnées est " + pt("Q'", c, d) + ".", pts: 1 }],
        sol: ul([pt("", a, -b) + " puis " + pt("", -a, -b) + ".", "Même point " + pt("", -a, -b) + " : l'ordre ne change rien ici. Ces deux symétries font une symétrie de centre O (demi-tour).", "On revient au point de départ " + pt("P", a, b) + ".", pt("Q", -c, d) + " : on refait la même symétrie (elle se « défait » elle-même)."]),
        chk: [[true, "ok"]], vals: [a, b, c, d] }); },
  ];
  const RAISONT = [
    () => { const a = nz(2, 6), b = -nz(2, 6), w = who();
      return X({ id: "symetries", lv: 2, titre: "Trouve l'erreur",
        q: w.n + " affirme : « Le symétrique de " + pt("M", a, b) + " par rapport à l'axe des abscisses est " + pt("M'", -a, b) + ". »",
        parts: [{ label: "A-t-" + w.il + " raison ? Explique (un dessin peut aider).", pts: 1 }, { label: "À quelle symétrie correspond le point de " + w.n + " ?", pts: 1 }],
        sol: ul(["Non : l'axe des abscisses est horizontal ; le point se retourne de haut en bas, l'abscisse reste " + a + " et l'ordonnée devient " + -b + " : " + pt("M'", a, -b) + ".", "À la symétrie d'axe des ordonnées."]),
        chk: [[a !== -a, "ok"]], vals: [a, -b] }); },
    () => VF({ id: "symetries" }, [
      () => ["Une symétrie axiale conserve les longueurs et les angles.", true, "La figure image est superposable à la figure de départ (on la retourne)."],
      () => ["Une translation peut changer la taille d'une figure.", false, "Une translation fait glisser la figure sans la tourner ni la déformer."],
      () => ["Un point situé sur l'axe de symétrie est sa propre image.", true, "Sa distance à l'axe est nulle."],
      () => { const a = nz(2, 6), b = nz(2, 6); return ["Par la symétrie d'axe des ordonnées, " + pt("", a, b) + " devient " + pt("", a, -b) + ".", false, "C'est " + pt("", -a, b) + " : c'est l'abscisse qui change de signe."]; },
      () => ["Après une translation, une figure et son image sont orientées de la même façon.", true, "La translation ne retourne pas la figure (contrairement à la symétrie axiale)."],
    ]),
  ];
  RICH.transf9 = { ids: ["symetries"], label: "Transformations du plan (9e)", ex: EXT, raison: RAISONT, minutes: 45 };

  // ===================== 9e · 12 et 10e · 14. Diagrammes =====================
  const EXDI = [
    () => { const mo = ["sept.", "oct.", "nov.", "déc.", "janv.", "févr."], v = mo.map(() => R.int(3, 16)); while (new Set(v).size < 5) v[R.int(0, 5)] = R.int(3, 16); const tot = v.reduce((a, b) => a + b, 0), m = tot / 6, mx = Math.max(...v), mn = Math.min(...v);
      return X({ id: "diagr", lv: 1, titre: "Les livres empruntés",
        q: "Ce diagramme indique le nombre de livres empruntés chaque mois à la bibliothèque par une classe.", fig: bars(mo, v, "livres"),
        parts: [{ label: "Lis le diagramme et recopie les valeurs dans un tableau.", pts: 1 }, { label: "Combien de livres ont été empruntés en tout ?", pts: 1 }, { label: "Calcule la moyenne par mois (au dixième).", pts: 1 }, { label: "Quelle est l'étendue de la série ? Pendant combien de mois a-t-on dépassé la moyenne ?", pts: 2 }],
        sol: ul([mo.map((x, i) => x + " " + v[i]).join(" ; ") + ".", M(v.join(" + ") + " = " + tot) + ".", M(tot + " : 6 \\approx " + A(m, 1)) + " livres par mois.", "Étendue : " + M(mx + " - " + mn + " = " + (mx - mn)) + " ; au-dessus de la moyenne : " + v.filter((x) => x > m).length + " mois."]),
        chk: [[mx > mn, "étendue"]], vals: [tot, m, mx - mn] }); },
    () => { const notes = [3, 3.5, 4, 4.5, 5, 5.5, 6]; let e; do e = notes.map(() => R.int(0, 6)); while (e.reduce((a, b) => a + b, 0) < 16 || e.reduce((a, b) => a + b, 0) > 26 || e[0] + e[1] === 0 || e[2] + e[3] + e[4] + e[5] + e[6] === 0);
      const n = e.reduce((a, b) => a + b, 0), S = notes.reduce((s, x, i) => s + x * e[i], 0), m = S / n, ok = e.reduce((s, x, i) => s + (notes[i] >= 4 ? x : 0), 0), list = []; notes.forEach((x, i) => { for (let k = 0; k < e[i]; k++) list.push(x); }); const med = n % 2 ? list[(n - 1) / 2] : (list[n / 2 - 1] + list[n / 2]) / 2;
      return X({ id: "diagr", lv: 2, titre: "Les notes du test",
        q: "Voici les résultats d'une classe à un test." + tab(["note", ...notes.map((x) => N(x))], [["effectif", ...e.map(String)]]),
        parts: [{ label: "Combien d'élèves ont passé le test ?", pts: 1 }, { label: "Calcule la moyenne de la classe (au centième).", pts: 2 }, { label: "Quel pourcentage des élèves a obtenu au moins 4 ? (au dixième)", pts: 1 }, { label: "Quelle est la médiane ? Explique comment tu la trouves.", pts: 2 }],
        sol: ul([M(e.join(" + ") + " = " + n) + " élèves.", M("\\frac{" + notes.map((x, i) => (e[i] ? e[i] + " \\cdot " + N(x) : "")).filter(Boolean).join(" + ") + "}{" + n + "} = \\frac{" + N(S) + "}{" + n + "} \\approx " + A(m, 2)) + ".", M(ok + " : " + n + " \\approx " + A((ok / n) * 100, 1) + "\\,\\%") + ".", "On range les " + n + " notes : " + (n % 2 ? "la " + (n + 1) / 2 + "e" : "la moyenne de la " + n / 2 + "e et de la " + (n / 2 + 1) + "e") + " est " + M(N(med)) + " (autant d'élèves au-dessus qu'en dessous)."]),
        chk: [[Math.abs(S - list.reduce((a, b) => a + b, 0)) < 1e-9, "somme"], [ok > 0 && ok < n, "pourcentage"]], vals: [n, m, (ok / n) * 100, med] }); },
    () => { const [n, eff] = pk([[24, [9, 6, 5, 4]], [36, [15, 9, 8, 4]], [40, [14, 12, 10, 4]], [30, [12, 10, 5, 3]], [20, [8, 6, 4, 2]]]), labs = sh(["bus", "à pied", "vélo", "voiture", "trottinette"]).slice(0, 4), ang = eff.map((x) => (x / n) * 360), a2 = pk([45, 90, 60]), x2 = (a2 / 360) * 120;
      return X({ id: "diagr", lv: 3, titre: "Le diagramme circulaire",
        q: "On a demandé à " + n + " élèves comment ils viennent à l'école." + tab(["moyen", "effectif"], labs.map((l, i) => [l, eff[i]])),
        parts: [{ label: "Calcule le pourcentage de chaque réponse (au dixième).", pts: 2 }, { label: "Calcule l'angle de chaque secteur pour un diagramme circulaire.", pts: 2 }, { label: "Dans une autre école, de 120 élèves, le secteur « vélo » mesure " + a2 + "°. Combien d'élèves viennent à vélo ?", pts: 1 }],
        sol: ul([labs.map((l, i) => l + " " + M(eff[i] + " : " + n + " \\approx " + A((eff[i] / n) * 100, 1) + "\\,\\%")).join(" ; ") + ".", labs.map((l, i) => l + " " + M("\\frac{" + eff[i] + "}{" + n + "} \\cdot 360° = " + N(ang[i]) + "°")).join(" ; ") + " (total 360°).", M("\\frac{" + a2 + "}{360} \\cdot 120 = " + N(x2)) + " élèves."]),
        chk: [[Math.abs(ang.reduce((a, b) => a + b, 0) - 360) < 1e-9 && eff.reduce((a, b) => a + b, 0) === n, "360"], [Number.isInteger(x2), "entier"]], vals: [...ang, x2] }); },
    () => { let t, goal; do { t = [R.int(7, 11) / 2, R.int(7, 12) / 2, R.int(7, 12) / 2, R.int(6, 11) / 2]; goal = pk([4.5, 5]); } while (new Set(t).size < 3 || 5 * goal - t.reduce((a, b) => a + b, 0) < 2 || 5 * goal - t.reduce((a, b) => a + b, 0) > 6.5); const need = 5 * goal - t.reduce((a, b) => a + b, 0), m6 = (t.reduce((a, b) => a + b, 0) + 6) / 5, m4 = t.reduce((a, b) => a + b, 0) / 4, w = who();
      return X({ id: "diagr", lv: 2, titre: "La moyenne à atteindre",
        q: w.n + " a obtenu ces notes aux quatre premiers tests du semestre : " + t.map((x) => N(x)).join(" ; ") + ". Il y aura un cinquième test, et la moyenne se calcule sur les cinq notes.",
        parts: [{ label: "Calcule sa moyenne actuelle (au centième).", pts: 1 }, { label: "Quelle note doit-" + w.il + " obtenir au 5e test pour avoir exactement " + N(goal) + " de moyenne ?" + " Est-ce possible (notes de 1 à 6) ?", pts: 2 }, { label: "Quelle moyenne aurait-" + w.il + " avec un 6 au 5e test ?", pts: 1 }],
        sol: ul([M("(" + t.map(N).join(" + ") + ") : 4 = " + N(t.reduce((a, b) => a + b, 0)) + " : 4 \\approx " + A(m4, 2)) + ".", "Il faut une somme de " + M("5 \\cdot " + N(goal) + " = " + N(5 * goal)) + " : " + M(N(5 * goal) + " - " + N(t.reduce((a, b) => a + b, 0)) + " = " + N(need)) + ". " + (need <= 6 && need >= 1 ? "C'est possible." : need > 6 ? "Impossible : il faudrait plus de 6." : "Facile : même 1 suffit."), M("(" + N(t.reduce((a, b) => a + b, 0)) + " + 6) : 5 = " + A(m6, 2)) + "."]),
        chk: [[Math.abs((t.reduce((a, b) => a + b, 0) + need) / 5 - goal) < 1e-9, "inverse"]], vals: [m4, need, m6] }); },
  ];
  const RAISONDI = [
    () => VF({ id: "diagr" }, [
      () => ["La moyenne d'une série est toujours l'une des valeurs de la série.", false, "La moyenne de 4 et 5 est 4,5, qui n'est pas dans la série."],
      () => ["Si on ajoute 1 point à chaque note, la moyenne augmente de 1.", true, "La somme augmente de « 1 × effectif », qu'on divise par l'effectif."],
      () => { const a = pk([3, 4]); return ["Si une note de " + a + " est remplacée par un 6, la moyenne peut baisser.", false, "La somme augmente, donc la moyenne augmente."]; },
      () => ["La médiane et la moyenne sont toujours égales.", false, "Série 2 ; 3 ; 10 : médiane 3, moyenne 5."],
      () => ["Une seule valeur très grande peut beaucoup changer la moyenne, mais peu la médiane.", true, "Série 4 ; 5 ; 6 : moyenne 5, médiane 5. Avec 4 ; 5 ; 60 : moyenne 23, médiane toujours 5."],
    ]),
    () => { const v = [4, 4.5, 5, 5.5]; let e; do e = [pk([2, 3]), pk([5, 6]), pk([7, 8]), pk([2, 4])]; while (Math.abs(v.reduce((s, x, i) => s + x * e[i], 0) / e.reduce((a, b) => a + b, 0) - 4.75) < 0.005); const n = e.reduce((a, b) => a + b, 0), S = v.reduce((s, x, i) => s + x * e[i], 0), w = who();
      return X({ id: "diagr", lv: 2, titre: "Trouve l'erreur",
        q: "Notes d'un groupe :" + tab(["note", ...v.map(N)], [["effectif", ...e.map(String)]]) + w.n + " calcule la moyenne : " + M("(4 + 4{,}5 + 5 + 5{,}5) : 4 = 4{,}75") + ".",
        parts: [{ label: "Quelle est son erreur ?", pts: 1 }, { label: "Calcule la vraie moyenne (au centième).", pts: 1 }],
        sol: ul([w.Il + " n'a pas tenu compte des effectifs : chaque note compte autant de fois qu'elle a été obtenue.", M("\\frac{" + v.map((x, i) => e[i] + " \\cdot " + N(x)).join(" + ") + "}{" + n + "} = \\frac{" + N(S) + "}{" + n + "} \\approx " + A(S / n, 2)) + "."]),
        chk: [[Math.abs(S / n - 4.75) > 0.004, "différent"]], vals: [S / n] }); },
  ];
  RICH.diagr = { ids: ["diagr"], label: "Diagrammes (9e–10e)", ex: EXDI, raison: RAISONDI, minutes: 45 };
})();

// @paquet 9s — banque réservée à la 9e (grades: [9] : RICH.litt9), chargée par la 9e seule (29.11, /entretien poids,
// build.py) : invisible pour toute autre classe (richChapter, src/riche.js). Même IIFE qu'avant, coupée ici.
(function () {
  const { r6, N, Nk, A, T, u, Q, chf, pk, sh, g2, lcm, fr, fadd, fsub, fmul, fdiv, fv, ft, X, ul, who, tab, VF, hm, dur, fmt, svg, tx, ln, pg, grid, bars } = RICHU;
  // ===================== 9e · 10. Calcul littéral (28.11, correctif : la 9e recevait la banque de 11e) =====================
  // Modelé sur le MER 9e (ch. 6 9FAB : FA61–FA63 traductions, FA64 « Programmation », FA65 « Associations », FA62 figures,
  // FA69–FA71 valeurs numériques, FA72 « Somme ou produit ? », FA80 « Degrés Fahrenheit », FA81 « Boîtes ») et les étalons
  // E9-10-1, E9-10-2 (niveau_910.md). Plan de cheminement 9e : conventions, substitution, élaboration ; pas de réduction ni de
  // distributivité (10e), relatifs sans multiplication : on substitue des naturels et des décimaux positifs.
  // Avant le 28.11, le sujet de 9e (9C10) tirait RICH.litt11 (double distributivité, identités, factorisation).
  const EXL9 = [
    // Programmation (MER FA64) : retrouver une formule à partir d'un tableau
    () => { const k = pk([3, 4, 6]), c = pk([4, 7, 9]), I = sh([3, 5, 7, 10, 12]).slice(0, 4).sort((x, y) => x - y), x1 = pk([2.5, 1.5, 3.5]), m = pk([2, 5]), n4 = pk([4, 6, 8]);
      const T = (f) => tab(["nombre choisi", "résultat affiché"], I.map((v) => [String(v), N(f(v))]));
      return X({ id: "litelab", lv: 1, titre: "Les machines à calculer",
        q: "Trois machines transforment le nombre qu'on leur donne. Voici des essais.<br><b>Machine A</b>" + T((v) => k * v) + "<b>Machine B</b>" + T((v) => v + c) + "<b>Machine C</b>" + T((v) => v * v),
        parts: [{ label: "Avec " + M("n") + " le nombre choisi, écris la formule de chaque machine.", pts: 3 }, { label: "Que donne chaque machine pour " + M("n = " + N(x1)) + " ?", pts: 2 },
          { label: "Une machine D multiplie le nombre par " + m + ", puis ajoute " + c + ". Écris sa formule et calcule son résultat pour " + M("n = " + n4) + ".", pts: 2 }],
        sol: ul(["A : " + M(k + " \\cdot n = " + k + "n") + " ; B : " + M("n + " + c) + " ; C : " + M("n \\cdot n = n^2") + ".", "A : " + M(k + " \\cdot " + N(x1) + " = " + N(k * x1)) + " ; B : " + M(N(x1) + " + " + c + " = " + N(x1 + c)) + " ; C : " + M(N(x1) + "^2 = " + N(r6(x1 * x1))) + ".", M(m + "n + " + c) + " ; pour " + M("n = " + n4) + " : " + M(m + " \\cdot " + n4 + " + " + c + " = " + (m * n4 + c)) + "."]),
        chk: [[I.length === 4, "4 essais"]], vals: [k * x1, x1 + c, r6(x1 * x1), m * n4 + c] }); },
    // Associations (MER FA63, FA65) : phrase ↔ expression, puis valeur et contre-exemple
    () => { let p, q; do { p = R.int(2, 5); q = R.int(3, 9); } while (p === q);
      const a0 = r6(q + pk([1.5, 2, 4, 2.5])), E = [["je le multiplie par " + p + ", puis j'ajoute " + q + " au résultat", p + " \\cdot a + " + q, p * a0 + q], ["je lui ajoute " + q + ", puis je multiplie le résultat par " + p, p + " \\cdot (a + " + q + ")", p * (a0 + q)], ["je lui ajoute le produit de " + p + " par " + q, "a + " + p + " \\cdot " + q, a0 + p * q], ["je lui enlève " + q + ", puis je multiplie le résultat par " + p, p + " \\cdot (a - " + q + ")", p * (a0 - q)], ["je l'élève au carré, puis j'ajoute " + q + " au résultat", "a^2 + " + q, a0 * a0 + q]];
      const ex = sh(E.map((e, i) => [e[1], i]).concat([["(a + " + q + ")^2", -1]])), lab = (i) => String.fromCharCode(97 + ex.findIndex((e) => e[1] === i)), w = who();
      return X({ id: "litelab", lv: 1, titre: "Phrases et expressions",
        q: "Je choisis un nombre " + M("a") + ", puis : " + E.map((e, i) => "(" + (i + 1) + ") " + e[0]).join(" ; ") + ".<br>Expressions : " + ex.map((e, j) => String.fromCharCode(97 + j) + ") " + M(e[0])).join(" ; ") + ".",
        parts: [{ label: "Associe chaque phrase à son expression (une expression est en trop).", pts: 2 }, { label: "Calcule les cinq résultats pour " + M("a = " + N(a0)) + ".", pts: 3 },
          { label: w.n + " affirme que les phrases (1) et (2) donnent toujours le même résultat. Montre par un exemple qu'" + w.il + " a tort.", pts: 1 }],
        sol: ul([E.map((e, i) => "(" + (i + 1) + ") → " + lab(i)).join(", ") + ".", E.map((e, i) => "(" + (i + 1) + ") " + M(e[1].replace(/a/g, N(a0)) + " = " + N(r6(e[2])))).join(" ; ") + ".", "Pour " + M("a = " + N(a0)) + " : " + M(N(r6(E[0][2]))) + " et " + M(N(r6(E[1][2]))) + ". Dans (2), on multiplie aussi le " + q + " par " + p + "."]),
        chk: [[a0 > q, "positif"], [E[0][2] !== E[1][2], "différents"]], vals: E.map((e) => r6(e[2])) }); },
    // Le rectangle (MER FA62) : périmètre et aire en fonction de x, valeurs
    () => { const k = pk([2, 3, 4]), x1 = pk([1.5, 2.5, 3.5]), x2 = pk([4, 5, 6]), w = who();
      const fig = svg(250, 110, pg([[30, 15], [30 + 50 * k, 15], [30 + 50 * k, 65], [30, 65]], "f-shape2") + tx(30 + 25 * k, 85, k + "x", "f-txt", "middle", 13) + tx(18, 45, "x", "f-txt", "middle", 13), "rectangle de largeur x et de longueur " + k + "x");
      return X({ id: "litelab", lv: 2, titre: "Le rectangle",
        q: "La longueur d'un rectangle vaut " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de sa largeur " + M("x") + " (en cm)." + fig,
        parts: [{ label: "Écris le périmètre du rectangle en fonction de " + M("x") + ".", pts: 1 }, { label: "Écris son aire en fonction de " + M("x") + ".", pts: 1 },
          { label: "Calcule le périmètre et l'aire pour " + M("x = " + N(x1)) + " cm, puis pour " + M("x = " + x2) + " cm.", pts: 2 },
          { label: w.n + " affirme : « Si la largeur double, l'aire double aussi. » Vérifie avec " + M("x = 2") + " et " + M("x = 4") + ".", pts: 1 }],
        sol: ul([M("x + " + k + "x + x + " + k + "x") + ", qu'on peut écrire " + M(2 * (k + 1) + "x") + " (cm).", M(k + "x \\cdot x = " + k + "x^2") + " (cm²).",
          M("x = " + N(x1)) + " : périmètre " + Q(2 * (k + 1) * x1, "cm") + ", aire " + M(k + " \\cdot " + N(x1) + "^2 = " + N(r6(k * x1 * x1))) + " cm² ; " + M("x = " + x2) + " : " + Q(2 * (k + 1) * x2, "cm") + " et " + Q(k * x2 * x2, "cm^2") + ".",
          "Pour " + M("x = 2") + " : aire " + Q(4 * k, "cm^2") + " ; pour " + M("x = 4") + " : " + Q(16 * k, "cm^2") + ", 4 fois plus. " + w.n + " a tort (c'est le périmètre qui double)."]),
        chk: [[k * 16 === 4 * (4 * k), "×4"]], vals: [2 * (k + 1) * x1, r6(k * x1 * x1), 2 * (k + 1) * x2, k * x2 * x2] }); },
    // Le pavé (E9-10-1, E9-10-2) : formules avec des décimaux, volume en fonction de x
    () => { const a = pk([2.5, 1.5, 3.5, 4.5]), b = R.int(3, 8), c = pk([1.2, 0.8, 2, 0.5]), k = pk([2, 3, 5]), m = pk([3, 4]), x1 = pk([2.5, 1.5, 4]);
      const V = r6(a * b * c), A2 = r6(2 * (a * b + b * c + a * c)), Vx = r6(m * x1 * (x1 + k));
      return X({ id: "valnum", lv: 2, titre: "Le pavé droit",
        q: "Pour un pavé droit de dimensions " + M("a") + ", " + M("b") + " et " + M("c") + ", le volume vaut " + M("V = a \\cdot b \\cdot c") + " et l'aire totale " + M("A = 2(ab + bc + ac)") + ".",
        parts: [{ label: "Calcule le volume d'un pavé de " + Q(a, "cm") + " sur " + Q(b, "cm") + " sur " + Q(c, "cm") + ".", pts: 1 }, { label: "Calcule son aire totale.", pts: 2 },
          { label: "Un autre pavé mesure " + M("x") + ", " + M("x + " + k) + " et " + M(m) + " (en cm). Écris son volume en fonction de " + M("x") + ".", pts: 1 },
          { label: "Calcule ce volume pour " + M("x = " + N(x1)) + ".", pts: 1 }],
        sol: ul([M(N(a) + " \\cdot " + b + " \\cdot " + N(c) + " = " + N(V)) + " cm³.", M("A = 2(" + N(r6(a * b)) + " + " + N(r6(b * c)) + " + " + N(r6(a * c)) + ") = 2 \\cdot " + N(r6(a * b + b * c + a * c)) + " = " + N(A2)) + " cm² (on calcule d'abord la parenthèse).",
          M("V = x \\cdot (x + " + k + ") \\cdot " + m) + ", qu'on écrit " + M(m + "x(x + " + k + ")") + " (cm³) : la parenthèse est indispensable.",
          M(m + " \\cdot " + N(x1) + " \\cdot (" + N(x1) + " + " + k + ") = " + m + " \\cdot " + N(x1) + " \\cdot " + N(x1 + k) + " = " + N(Vx)) + " cm³."]),
        chk: [[V > 0 && A2 > 0, "positifs"]], vals: [V, A2, Vx] }); },
    // Degrés Fahrenheit (MER FA80) : formule avec une fraction, vérifier une affirmation, priorités
    () => { const C1 = sh([15, 25, 35, 10]).slice(0, 2), Cs = pk([30, 40, 45]), ok = R.rand() < 0.5, Fs = (9 * Cs) / 5 + 32, claim = ok ? Cs : Cs + 5, w = who(), F = (t) => (9 * t) / 5 + 32;
      return X({ id: "valnum", lv: 3, titre: "Degrés Fahrenheit",
        q: "Aux États-Unis, on mesure la température en degrés Fahrenheit (°F). Pour passer des degrés Celsius aux degrés Fahrenheit, on utilise la formule " + M("F = \\frac{9 \\cdot C}{5} + 32") + ". Daniel Gabriel Fahrenheit a créé son échelle en 1724.",
        parts: [{ label: "Calcule " + M("F") + " pour " + M("C = " + C1[0]) + ", " + M("C = " + C1[1]) + " et " + M("C = 37") + " (température du corps).", pts: 3 },
          { label: "Il fait " + Fs + " °F à Phoenix. " + w.n + " dit qu'il fait " + claim + " °C. Vérifie avec la formule.", pts: 1 },
          { label: "Pour " + M("C = 20") + ", Noé calcule d'abord " + M("20 : 5 = 4") + ", puis " + M("9 \\cdot 4 + 32") + ". Trouve-t-il le bon résultat ? Et Léa, qui calcule " + M("9 \\cdot (20 + 32) : 5") + " ?", pts: 2 },
          { label: "Quelle donnée de l'énoncé ne sert à rien ?", pts: 1 }],
        sol: ul([C1.map((t) => M("\\frac{9 \\cdot " + t + "}{5} + 32 = " + N(F(t)))).join(" ; ") + " ; " + M("\\frac{9 \\cdot 37}{5} + 32 = " + N(F(37))) + " °F.",
          M("\\frac{9 \\cdot " + claim + "}{5} + 32 = " + N(F(claim))) + (ok ? " : " + w.n + " a raison." : " et non " + Fs + " : " + w.n + " se trompe (il fait " + Cs + " °C)."),
          "Noé : " + M("9 \\cdot 4 + 32 = 68") + ", juste (" + M("\\frac{9 \\cdot 20}{5} = 9 \\cdot \\frac{20}{5}") + "). Léa : " + M("9 \\cdot 52 : 5 = " + N((9 * 52) / 5)) + ", faux : elle ajoute 32 avant de diviser.",
          "L'année 1724."]),
        chk: [[F(Cs) === Fs && Number.isInteger(Fs), "Phoenix"], [F(20) === 68, "Noé"]], vals: [F(C1[0]), F(C1[1]), F(37), Fs] }); },
    // Les boîtes (MER FA81) : élaborer des expressions, total, valeur
    () => { const k = pk([6, 10, 12, 15]), n0 = pk([8, 9, 14, 25]), w = who();
      return X({ id: "litelab", lv: 2, titre: "Les boîtes",
        q: "Denis range des objets dans trois boîtes. La première contient " + M("n") + " objets, la deuxième en contient " + k + " de plus que la première, et la troisième contient le double de la première.",
        parts: [{ label: "Écris, en fonction de " + M("n") + ", le nombre d'objets de chaque boîte.", pts: 2 }, { label: "Écris le nombre total d'objets en fonction de " + M("n") + ".", pts: 1 },
          { label: "La première boîte contient " + n0 + " objets. Combien y a-t-il d'objets en tout ?", pts: 1 },
          { label: w.n + " a écrit le total ainsi : " + M("n + " + k + " \\cdot 2n") + ". Explique son erreur.", pts: 1 }],
        sol: ul([M("n") + " ; " + M("n + " + k) + " ; " + M("2 \\cdot n = 2n") + ".", M("n + (n + " + k + ") + 2n") + ", qu'on peut écrire " + M("4n + " + k) + ".", M(n0 + " + " + (n0 + k) + " + " + 2 * n0 + " = " + (4 * n0 + k)) + " objets.",
          w.n + " a oublié la deuxième boîte (" + M("n + " + k) + ") et a multiplié " + k + " par " + M("2n") + " : il faut additionner les trois boîtes."]),
        chk: [[4 * n0 + k === n0 + n0 + k + 2 * n0, "total"]], vals: [4 * n0 + k, n0 + k, 2 * n0] }); },
  ];
  const RAISONL9 = [
    // Trouve l'erreur : substitutions fautives (MER FA69, FA75)
    () => { const pool = [
      () => { const k = pk([3, 5, 7]), v = pk([2.5, 1.5]); return [M(k + "x") + " pour " + M("x = " + N(v)), M(k + N(v)), "On a collé " + k + " et " + N(v) + " : " + M(k + "x") + " veut dire " + M(k + " \\cdot x") + ".", M(k + " \\cdot " + N(v) + " = " + N(k * v))]; },
      () => { const k = pk([2, 3, 5]), v = pk([3, 4, 6]); return [M(k + "x^2") + " pour " + M("x = " + v), M("(" + k + " \\cdot " + v + ")^2 = " + (k * v) ** 2), "Le carré ne porte que sur " + M("x") + ".", M(k + " \\cdot " + v + "^2 = " + k + " \\cdot " + v * v + " = " + k * v * v)]; },
      () => { const a = pk([2, 4, 6]), k = pk([3, 5]), v = pk([3, 7]); return [M(a + " + " + k + "x") + " pour " + M("x = " + v), M("(" + a + " + " + k + ") \\cdot " + v + " = " + (a + k) * v), "La multiplication passe avant l'addition.", M(a + " + " + k + " \\cdot " + v + " = " + (a + k * v))]; },
      () => { const v = pk([28, 35, 56]); return [M("x : 7 + 3") + " pour " + M("x = " + v), M(v + " : (7 + 3) = " + N(v / 10)), "La division passe avant l'addition.", M(v + " : 7 + 3 = " + (v / 7 + 3))]; },
      () => { const a = pk([3, 4, 6]), b = pk([5, 7, 8]); return [M("ab") + " pour " + M("a = " + a) + " et " + M("b = " + b), M(String(a) + String(b)), M("ab") + " est un produit, pas un nombre à deux chiffres.", M(a + " \\cdot " + b + " = " + a * b)]; },
    ]; const L = sh(pool).slice(0, 3).map((f) => f()), w = who();
      return X({ id: "valnum", lv: 1, titre: "Trouve l'erreur",
        q: w.n + " a calculé la valeur de trois expressions. Chaque calcul est faux." + tab(["", "expression", "calcul de " + w.n], L.map((l, i) => [String.fromCharCode(65 + i), l[0], l[1]])),
        parts: [{ label: "Explique l'erreur de chaque calcul.", pts: 2 }, { label: "Fais les trois calculs correctement.", pts: 2 }],
        sol: ul([L.map((l, i) => String.fromCharCode(65 + i) + " : " + l[2]).join(" "), L.map((l, i) => String.fromCharCode(65 + i) + " : " + l[3]).join(" ; ") + "."]),
        chk: [[L.length === 3, "3"]], vals: [] }); },
    // Vrai ou faux ? (conventions d'écriture)
    () => VF({ id: "litelab", titre: "Vrai ou faux ? Justifie" }, [
      () => [M("a + a + a = a^3") + "", false, M("a + a + a = 3 \\cdot a = 3a") + " ; " + M("a^3 = a \\cdot a \\cdot a") + ". Pour " + M("a = 2") + " : 6 et 8."],
      () => [M("3 + x \\cdot 2") + " peut s'écrire " + M("3 + 2x") + "", true, "On peut changer l'ordre d'un produit et supprimer le signe « · » devant une lettre."],
      () => [M("x \\cdot x = 2x") + "", false, M("x \\cdot x = x^2") + " ; pour " + M("x = 3") + " : 9 et 6."],
      () => { const q = pk([3, 4, 5]); return [M("(n + " + q + ") \\cdot 2") + " et " + M("n + " + q + " \\cdot 2") + " donnent toujours le même résultat »", false, "Pour " + M("n = 1") + " : " + M(2 * (1 + q)) + " et " + M(1 + 2 * q) + ". Dans la première, on ajoute d'abord " + q + "."]; },
      () => ["Le nombre entier qui suit " + M("n") + " s'écrit " + M("n + 1"), true, "On ajoute 1 : après 7 vient 8."],
      () => [M("x^2") + " est toujours plus grand que " + M("x") + "", false, "Pour " + M("x = 0{,}5") + " : " + M("0{,}5^2 = 0{,}25") + ", plus petit que " + M("0{,}5") + "."],
      () => [M("5 \\cdot a \\cdot 2") + " peut s'écrire " + M("10a") + "", true, M("5 \\cdot 2 = 10") + " : on peut changer l'ordre des facteurs."],
    ]),
    // Égales ? (MER FA70, FA71) : tableau de valeurs et expressions équivalentes
    () => { const xs = [pk([1.5, 2.5]), 2, pk([3, 5])], E = [["2x", (v) => 2 * v], ["x^2", (v) => v * v], ["x + x", (v) => v + v], ["x \\cdot x", (v) => v * v]];
      return X({ id: "valnum", lv: 2, titre: "Égales ?",
        q: "On remplace " + M("x") + " par " + xs.map((v) => M(N(v))).join(", ") + " dans les expressions " + E.map((e) => M(e[0])).join(", ") + ".",
        parts: [{ label: "Complète un tableau avec les douze résultats.", pts: 2 }, { label: "Quelles expressions donnent toujours le même résultat ? Explique.", pts: 2 },
          { label: "Pour " + M("x = 2") + ", " + M("2x") + " et " + M("x^2") + " valent tous deux 4. Sont-elles pour autant égales pour tous les nombres ?", pts: 1 }],
        sol: ul([E.map((e) => M(e[0]) + " : " + xs.map((v) => M(N(r6(e[1](v))))).join(" ; ")).join(". ") + ".", M("2x") + " et " + M("x + x") + " (deux fois le même nombre) ; " + M("x^2") + " et " + M("x \\cdot x") + " (le nombre multiplié par lui-même).", "Non : pour " + M("x = " + xs[2]) + ", " + M("2x = " + 2 * xs[2]) + " mais " + M("x^2 = " + xs[2] * xs[2]) + ". Un seul contre-exemple suffit."]),
        chk: [[xs[2] * xs[2] !== 2 * xs[2], "contre-exemple"]], vals: [2 * xs[0], 4, 2 * xs[2], xs[2] * xs[2]] }); },
    // Somme ou produit ? (MER FA72)
    () => { const a = pk([2.5, 1.5, 0.5]), b = pk([4, 6, 8]), E = [["a \\cdot (b + 3)", "produit", a * (b + 3)], ["a \\cdot b + 3", "somme", a * b + 3], ["(a + b) \\cdot (a + 3)", "produit", (a + b) * (a + 3)], ["a + b \\cdot 3", "somme", a + b * 3]], L = sh(E);
      return X({ id: "valnum", lv: 1, titre: "Somme ou produit ?",
        q: "On considère les expressions " + L.map((e, i) => "(" + (i + 1) + ") " + M(e[0])).join(" ; ") + ".",
        parts: [{ label: "Pour chacune, dis si c'est une somme ou un produit (la dernière opération effectuée).", pts: 2 }, { label: "Calcule chacune pour " + M("a = " + N(a)) + " et " + M("b = " + b) + ".", pts: 2 }],
        sol: ul([L.map((e, i) => "(" + (i + 1) + ") " + e[1]).join(", ") + ".", L.map((e, i) => "(" + (i + 1) + ") " + M(N(r6(e[2])))).join(" ; ") + "."]),
        chk: [[L.length === 4, "4"]], vals: E.map((e) => r6(e[2])) }); },
  ];
  /* grades : banque réservée à la 9e (richChapter, src/riche.js) : litelab et valnum sont aussi dans RICH.litt10 et RICH.litt11. */
  RICH.litt9 = { ids: ["litelab", "valnum"], label: "Calcul littéral (9e)", ex: EXL9, raison: RAISONL9, minutes: 45, grades: [9] };

})();
/* 01.12 f (/contenu, 9e « prête pour le test ») : niveaux de 9e = difficulté (1 = automatismes de 9e, 2 = enchaînement,
   3 = niveau de l'épreuve), au moins 3 techniques et 4 formes par niveau, TECH et COMPS de 9e par accesseurs (profil 9e
   seulement). Même mécanisme que la 10e (fin de src/riche_10.js) : une entrée VARX par niveau, réservée à la 9e (f.co = [9],
   f.only, f.d9), posée ici (paquet 9s, 9e seule) ; formes existantes reprises par leur ctx (old) ou, sans étiquette,
   reconnues à leur énoncé (B) ; formes nouvelles modelées sur des épreuves et récitations de 9e de collègues (énoncés
   seulement : décimaux, priorités, arithmétique) et sur le MER 9e. Référentiel : LIENS9 / FORMES9 de tools/ref_co.py (bloc
   REF9 ci-dessous). Rien en dessous du plan d'études (automatismes de primaire : primaire.js, inchangé), rien au-dessus. */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 5) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
  const Dt = (v) => D(v).replace(/\{,\}/g, ",").replace(/\\text\{'\}/g, "'"); /* en texte simple */
  const TR = (v, m) => ({ v, m });
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const Qv = (q, value, sol, o = {}) => Object.assign({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [9] }, o.fig ? { fig: o.fig } : {}, o.shownOk ? { shownOk: true } : {});
  const shf = (a) => a.map((v) => [R.rand(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  /* choix numérotés : opts = [[proposition, explication si choisie à tort]…], la bonne en premier ; fixed : ordre gardé */
  const QC = (q, opts, sol, ctx, fixed, pre) => { /* pre (16.12) : étapes où l'élève produit le pas décisif, avant le choix */ const ord = fixed ? opts.map((_, i) => i) : shf(opts.map((_, i) => i)), k = ord.indexOf(0) + 1;
    const x = TRX.QN(q + ord.map((i, j) => "<br><b>" + (j + 1) + ")</b>&nbsp; " + opts[i][0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx, guide: (pre || []).concat([TRX.GR("Numéro de la bonne proposition ?", k, "La proposition " + k + " : " + opts[0][0] + ".")]), traps: ord.map((i, j) => (i ? TR(j + 1, opts[i][1]) : null)).filter(Boolean) });
    x.choix = opts.length; x.shownOk = true; x.co = [9]; return x; };
  /* formes existantes de la 9e (VAR / VARX des autres classes exclus, ni les niveaux de 9e eux-mêmes) */
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co || (f.co.includes(9) && !f.d9)), ((VARX[id] && VARX[id][lv]) || []).filter((f) => (!f.co || f.co.includes(9)) && !f.d9));
  const old = (id, lv, ctxs, tag, ok) => () => { const fs = pool(id, lv);
    for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx) && (!ok || ok(q))) return Object.assign(q, { co: [9] }, tag ? { ctx: q.ctx + "-" + tag } : {}); } return null; };
  /* forme de base (générateur ou variante sans ctx) reconnue à son énoncé ; étiquetée pour la 9e */
  const B = (id, lv, re, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && re.test(String(q.q))) return Object.assign(q, { ctx, co: [9] }); } return null; };
  const sansNeg = (q) => !/-\s*\d|−/.test(String(q.q).replace(/\\\(|\\\)/g, "")); /* ch. 1 : pas encore de relatifs */
  const L9 = {}, T9 = {}, C9 = {}, A9 = {};
  const add = (id, lv, fns) => { (A9[id] = A9[id] || {})[lv] = fns; (L9[id] = L9[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) { q.co = [9]; return q; } } return GEN[id](lv); }; };

  // ======================= Chapitre 1. Écritures décimale et fractionnaire décimale =======================
  // ---------- prio : gauche à droite, calculatrice, longues expressions, puissances (épreuves 9e : 8 : 2 : 4 + 2² · 5…) ----------
  const gaucheDroite = () => { const k = pk([1, 2, 3]);
    if (k === 1) { const c = R.int(2, 4), b = R.int(2, 5), q = R.int(2, 9), a = q * b * c; return Qv("Calcule : " + M(a + " : " + b + " : " + c), q, "Divisions enchaînées : de gauche à droite. " + M(a + " : " + b + " = " + a / b) + ", puis " + M(a / b + " : " + c + " = " + q) + ".",
      { ctx: "gauche-droite", guide: [GS(M(a + " : " + b) + " = ?", a / b, "On commence à gauche : " + M(a / b) + "."), GS(M(a / b + " : " + c) + " = ?", q, M(q) + ".")], traps: [TR(r6(a / (b / c)), "On calcule de gauche à droite : d'abord " + M(a + " : " + b) + ".")] }); }
    if (k === 2) { const b = R.int(2, 6), c = R.int(2, 5), q = R.int(2, 12), a = q * b; return Qv("Calcule : " + M(a + " : " + b + " \\cdot " + c), q * c, "Division et multiplication ont la même priorité : de gauche à droite. " + M(a + " : " + b + " = " + q) + ", puis " + M(q + " \\cdot " + c + " = " + q * c) + ".",
      { ctx: "gauche-droite", guide: [GS(M(a + " : " + b) + " = ?", q, M(q) + "."), GS(M(q + " \\cdot " + c) + " = ?", q * c, M(q * c) + ".")], traps: [TR(r6(a / (b * c)), "Pas de parenthèses : de gauche à droite, la division d'abord.")] }); }
    const a = R.int(5, 20), c = R.int(2, 5), m = c * R.int(2, 9), b2 = R.int(2, 5); return Qv("Calcule : " + M(a + " + " + m + " : " + c + " \\cdot " + b2), r6(a + (m / c) * b2), "La division et la multiplication d'abord, de gauche à droite : " + M(m + " : " + c + " = " + m / c) + ", " + M(m / c + " \\cdot " + b2 + " = " + (m / c) * b2) + ", puis " + M(a + " + " + (m / c) * b2 + " = " + (a + (m / c) * b2)) + ".",
      { ctx: "gauche-droite", guide: [GS(M(m + " : " + c) + " = ?", m / c, M(m / c) + "."), GS(M(m / c + " \\cdot " + b2) + " = ?", (m / c) * b2, M((m / c) * b2) + "."), GS("Résultat ?", a + (m / c) * b2, M(a + (m / c) * b2) + ".")], traps: [TR(r6((a + m) / c * b2), "L'addition vient en dernier."), TR(r6(a + m / (c * b2)), "De gauche à droite : la division d'abord, puis la multiplication.")] }); };
  const calculatrice = () => { const k = pk([1, 2]);
    if (k === 1) { const a = R.int(3, 19), b = R.int(2, 9), c = R.int(2, 9); return Qv("Sur sa calculatrice, Léa tape " + M(a + " + " + b + " \\cdot " + c) + " puis « = ». Quel nombre s'affiche ?", a + b * c, "La calculatrice respecte les priorités : " + M(b + " \\cdot " + c + " = " + b * c) + ", puis " + M(a + " + " + b * c + " = " + (a + b * c)) + ".",
      { ctx: "calculatrice", guide: [GS("La calculatrice fait d'abord la multiplication : " + M(b + " \\cdot " + c) + " = ?", b * c, M(b * c) + "."), GS("Nombre affiché ?", a + b * c, M(a + b * c) + ".")], traps: [TR((a + b) * c, "La calculatrice respecte les priorités : la multiplication avant l'addition.")] }); }
    const c = R.int(2, 6), q = R.int(3, 12), a = R.int(2, 9), b = q * c - a; if (b < 2) return null;
    return Qv("Pour calculer " + M("\\frac{" + a + " + " + b + "}{" + c + "}") + ", Tom tape " + M(a + " + " + b + " \\div " + c) + " puis « = » sur sa calculatrice. Quel résultat aurait-il dû obtenir ?", q, "La barre de fraction groupe le numérateur : il fallait taper " + M("(" + a + " + " + b + ") \\div " + c) + " = " + M(q) + ". Sans parenthèses, la calculatrice calcule " + M(a + " + " + D(r6(b / c))) + ".",
      { ctx: "calculatrice", guide: [GS("Numérateur " + M(a + " + " + b) + " = ?", a + b, M(a + b) + "."), GS("Divisé par " + M(c) + " ?", q, M(q) + ".")], traps: [TR(r6(a + b / c), "C'est ce que la calculatrice affiche sans parenthèses : il faut des parenthèses autour du numérateur.")] }); };
  const longue = () => { const a = R.int(2, 9), b = R.int(2, 5), c = R.int(2, 6), d = R.int(1, 5), e = R.int(1, 6), f = R.int(2, 5), h = pk([2, 3]), g = h * R.int(1, 4), w = a + b * (c + d) - e + f * g / h;
    if (w <= 0) return null;
    return Qv("Calcule en écrivant les étapes : " + M(a + " + " + b + " \\cdot (" + c + " + " + d + ") - " + e + " + " + f + " \\cdot " + g + " : " + h), w, "Parenthèse : " + M(c + " + " + d + " = " + (c + d)) + " ; produits et quotient : " + M(b + " \\cdot " + (c + d) + " = " + b * (c + d)) + ", " + M(f + " \\cdot " + g + " : " + h + " = " + f * g / h) + " ; enfin " + M(a + " + " + b * (c + d) + " - " + e + " + " + f * g / h + " = " + w) + ".",
      { ctx: "longue", guide: [GS(M(b + " \\cdot (" + c + " + " + d + ")") + " = ?", b * (c + d), M(b * (c + d)) + "."), GS(M(f + " \\cdot " + g + " : " + h) + " = ?", f * g / h, M(f * g / h) + " (de gauche à droite)."), GS("Résultat ?", w, M(w) + ".")],
        traps: [TR((a + b) * (c + d) - e + f * g / h, "La multiplication passe avant l'addition : on ne calcule pas " + M(a + " + " + b) + " d'abord."), TR(a + b * (c + d) - (e + f * g / h), "Sans parenthèses, « − " + e + " + … » : on soustrait " + e + " seulement.")] }); };
  const puissEpreuve = () => { const k = pk([1, 2, 3, 4]);
    if (k === 1) { const a = pk([2, 3, 4]), c = pk([2, 4]), b = c * R.int(2, 8), s = a ** 3 + b / c, d = pk([2, 3, 4, 5, 6, 8]); if (s % d) return null;
      return Qv("Calcule : " + M("(" + a + "^3 + " + b + " : " + c + ") : " + d), s / d, "Dans la parenthèse : " + M(a + "^3 = " + a ** 3) + " et " + M(b + " : " + c + " = " + b / c) + ", donc " + M(a ** 3 + b / c) + " ; puis " + M(s + " : " + d + " = " + s / d) + ".",
        { ctx: "puiss-epreuve", guide: [GS(M(a + "^3") + " = ?", a ** 3, M(a + " \\cdot " + a + " \\cdot " + a + " = " + a ** 3) + "."), GS("La parenthèse vaut ?", s, M(s) + "."), GS("Résultat ?", s / d, M(s / d) + ".")], traps: [TR((3 * a + b / c) / d, M(a + "^3") + " n'est pas " + M("3 \\cdot " + a) + "."), TR((a ** 3 + b) / c / d, "Dans la parenthèse, la division passe avant l'addition.")] }); }
    if (k === 2) { const c = 2, b = R.int(2, 3), r = R.int(2, 5), a = b * c ** 3 + r, d = pk([2, 3, 4]), e = pk([4, 5, 6]), v = r * r * d - 2 ** e; if (v <= 0) return null;
      return Qv("Calcule : " + M("(" + a + " - " + b + " \\cdot " + c + "^3)^2 \\cdot " + d + " - 2^" + e), v, "Dans la parenthèse : " + M(c + "^3 = " + c ** 3) + ", " + M(b + " \\cdot " + c ** 3 + " = " + b * c ** 3) + ", " + M(a + " - " + b * c ** 3 + " = " + r) + " ; puis " + M(r + "^2 \\cdot " + d + " = " + r * r * d) + " et " + M("2^" + e + " = " + 2 ** e) + " : " + M(r * r * d + " - " + 2 ** e + " = " + v) + ".",
        { ctx: "puiss-epreuve", guide: [GS("La parenthèse vaut ?", r, M(r) + "."), GS(M(r + "^2 \\cdot " + d) + " = ?", r * r * d, M(r * r * d) + "."), GS(M("2^" + e) + " = ?", 2 ** e, M(2 ** e) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR((a - b * c * 3) ** 2 * d - 2 * e, "Une puissance n'est pas un produit par l'exposant : " + M(c + "^3 = " + c ** 3) + "."), TR(r * 2 * d - 2 ** e, "Tu as calculé " + M(r + "^2") + " comme " + M(r + " \\cdot 2") + " : un carré, c'est le nombre multiplié par lui-même.")] }); }
    if (k === 3) { const a = R.int(2, 6), b = pk([2, 3]), s = a + b ** 3; if (s > 15) return null;
      return Qv("Calcule : " + M("(" + a + " + " + b + "^3)^2"), s * s, "D'abord la parenthèse : " + M(b + "^3 = " + b ** 3) + ", " + M(a + " + " + b ** 3 + " = " + s) + " ; puis " + M(s + "^2 = " + s * s) + ".",
        { ctx: "puiss-epreuve", guide: [GS("La parenthèse vaut ?", s, M(s) + "."), GS(M(s + "^2") + " = ?", s * s, M(s * s) + ".")], traps: [TR(a * a + b ** 6, "Le carré d'une somme n'est pas la somme des carrés : on calcule la parenthèse d'abord."), TR(2 * s, M(s + "^2 = " + s + " \\cdot " + s) + ", pas " + M("2 \\cdot " + s) + ".")] }); }
    const a = pk([24, 32, 48, 64, 72, 96]), b = 2, c = pk([2, 4]), e = R.int(2, 3), f = R.int(2, 6), q = a / b / c; if (!Number.isInteger(q)) return null; const v = q + e ** 2 * f;
    return Qv("Calcule : " + M(a + " : " + b + " : " + c + " + " + e + "^2 \\cdot " + f), v, M(a + " : " + b + " : " + c + " = " + q) + " (de gauche à droite) ; " + M(e + "^2 \\cdot " + f + " = " + e * e * f) + " ; " + M(q + " + " + e * e * f + " = " + v) + ".",
      { ctx: "puiss-epreuve", guide: [GS(M(a + " : " + b + " : " + c) + " = ?", q, "De gauche à droite : " + M(q) + "."), GS(M(e + "^2 \\cdot " + f) + " = ?", e * e * f, M(e * e * f) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(a / (b / c) + e * e * f, "Divisions enchaînées : de gauche à droite."), TR(q + (e * f) ** 2, "Le carré porte sur " + M(e) + " seulement.")] }); };
  add("prio", 1, [old("prio", 1, ["div", "pm"]), old("prio", 1, ["2prod"]), old("prio", 1, ["achat", "piscine", "taxi"]), gaucheDroite, calculatrice, old("prio", 2, ["paren"])]);
  add("prio", 2, [old("prio", 2, ["paren", "crochet"]), old("prio", 2, ["barre"]), old("prio", 2, ["erreur"]), longue, gaucheDroite]);
  add("prio", 3, [old("prio", 3, ["carre-pos", "quotient-carre"]), old("prio", 3, ["puiss-dec"]), old("prio", 3, ["crochet3"]), puissEpreuve, calculatrice, longue]);
  T9.prio = [["× et : avant + et −, de gauche à droite", ["div", "pm", "2prod", "gauche-droite", "longue"]], ["Parenthèses, crochets, barre de fraction", ["paren", "crochet", "barre", "crochet3"]], ["Puissances dans un calcul", ["carre-pos", "quotient-carre", "puiss-dec", "puiss-epreuve"]], ["Traduire une situation, trouver l'erreur, calculatrice", ["achat", "piscine", "taxi", "erreur", "calculatrice"]]];
  C9.prio = ["× et : avant + et −, de gauche à droite, calculatrice", "Parenthèses, crochets, barre, longues expressions", "Puissances et crochets (niveau de l'épreuve)"];

  // ---------- decread : rang, virgule, décomposition, fraction décimale (épreuves 9e : « place la virgule », « 18 854 millièmes ») ----------
  const RANGS = [[2, "centaines"], [1, "dizaines"], [0, "unités"], [-1, "dixièmes"], [-2, "centièmes"], [-3, "millièmes"]];
  const virgule = () => { let ds; do { ds = shf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6); } while (!ds[0]); const n = +ds.join(""), i = R.int(0, 5), [r, nm] = pk(RANGS), k = 5 - i - r; if (k < 1 || k > 3) return null;
    const v = r6(n / 10 ** k);
    return Qv("Dans le nombre " + M(n) + ", place la virgule pour que " + M(ds[i]) + " soit le chiffre des " + nm + ". Écris le nombre obtenu.", v, "Le chiffre des unités se trouve juste avant la virgule. Pour que " + M(ds[i]) + " soit le chiffre des " + nm + ", on écrit " + M(D(v)) + ".",
      { ctx: "virgule", guide: [GS("Combien de chiffres après la virgule ?", k, M(k) + " chiffre" + (k > 1 ? "s" : "") + " : " + M(D(v)) + "."), GS("Le nombre ?", v, M(D(v)) + ".")], traps: [TR(r6(n / 10 ** (k + 1)), "Vérifie : le chiffre des unités est juste avant la virgule."), TR(r6(n / 10 ** (k - 1)), "Vérifie le rang : " + nm + ".")] }); };
  const decompProd = () => { const rk = [[1000, "1000"], [100, "100"], [10, "10"], [1, ""], [0.1, "0{,}1"], [0.01, "0{,}01"], [0.001, "0{,}001"]]; let t = rk.map(([p, s]) => [p, s, R.rand() < 0.6 ? R.int(1, 9) : 0]); t[0][2] = R.rand() < 0.5 ? R.int(1, 9) : 0;
    const nz = t.filter((x) => x[2]); if (nz.length < 3 || !nz.some((x) => x[0] < 1) || !nz.some((x) => x[0] >= 1) || nz.length === 7) return null; const v = r6(nz.reduce((a, x) => a + x[0] * x[2], 0));
    const E = shf(nz).map((x) => (x[1] ? x[2] + " \\cdot " + x[1] : String(x[2]))).join(" + ");
    return Qv("Écris en nombre décimal : " + M(E), v, "On place chaque chiffre à son rang (0 aux rangs vides) : " + M(D(v)) + ".",
      { ctx: "decomp-produits", guide: [GS("Combien de chiffres après la virgule (jusqu'au dernier rang présent) ?", String(D(v)).split("{,}")[1].length, "Le plus petit rang présent."), GS("Le nombre ?", v, M(D(v)) + ".")], traps: [TR(+nz.map((x) => x[2]).join("") / 10 ** nz.filter((x) => x[0] < 1).length, "Les rangs vides s'écrivent 0."), TR(r6(v * 10), "Vérifie le rang des unités.")] }); };
  const decFrac = () => { const k = pk([10, 100, 1000]), n = R.int(k === 10 ? 11 : 101, k === 1000 ? 9999 : 999); if (n % 10 === 0) return null; const v = r6(n / k);
    return Qv("Complète : " + M(D(v) + " = \\frac{\\ ?\\ }{" + k + "}"), n, M(D(v) + " = \\frac{" + n + "}{" + k + "}") + " : il y a " + M(n) + " " + ({ 10: "dixièmes", 100: "centièmes", 1000: "millièmes" })[k] + " en tout.",
      { ctx: "dec-frac", guide: [GS("Multiplie " + M(D(v)) + " par " + M(k) + " : ?", n, M(n) + ".")], traps: [TR(n % 10, "On veut le nombre total de " + ({ 10: "dixièmes", 100: "centièmes", 1000: "millièmes" })[k] + ", pas un seul chiffre."), TR(Math.round(v * k / 10), "Multiplier par " + k + " : la virgule avance " + (String(k).length - 1 === 1 ? "d'un rang" : "de " + (String(k).length - 1) + " rangs") + ".") /* 04.12 (revue n° 2) : accord */] }); };
  const milliemes = () => { const u = R.int(11, 29), m = R.int(101, 999); if (m % 10 === 0) return null; const v = r6(u + m / 1000);
    if (R.rand() < 0.5) return Qv("Écris en nombre décimal : " + M(D(u * 1000 + m)) + " millièmes.", v, "Mille millièmes font une unité : " + M(D(u * 1000 + m) + " : 1000 = " + D(v)) + ".", { ctx: "milliemes", guide: [GS("Combien d'unités entières (1 unité = 1000 millièmes) ?", u, M(u) + "."), GS("Le nombre ?", v, M(D(v)) + ".")], traps: [TR(r6((u * 1000 + m) / 100), "Mille millièmes font une unité : on divise par 1000."), TR(r6(v * 10), "Divise par 1000 : la virgule recule de trois rangs.")] });
    return Qv("Écris en nombre décimal : " + M(u) + " unités et " + M(m) + " millièmes.", v, M(m) + " millièmes " + M("= 0{,}" + String(m).padStart(3, "0")) + " : " + M(D(v)) + ".", { ctx: "milliemes", guide: [GS(M(m) + " millièmes en nombre décimal ?", r6(m / 1000), M(D(r6(m / 1000))) + "."), GS("Le nombre ?", v, M(D(v)) + ".")], traps: [TR(r6(u + m / 100), "Des millièmes : trois chiffres après la virgule."), TR(r6(u + m / 10000), "Des millièmes : trois chiffres après la virgule, pas quatre.")] }); };
  add("decread", 1, [B("decread", 1, /quel est le chiffre des/, "rang"), B("decread", 2, /unités, .*dixièmes et/, "decomp-mots"), B("decread", 2, /\\frac\{\d+\}\{10\}/, "decomp-frac"), B("decread", 2, /en ajoutant/, "ajout"), virgule, decFrac]);
  add("decread", 2, [B("decread", 2, /dizaines?, /, "decomp-dizaines"), decompProd, B("decread", 3, /Écris \\\(\\frac/, "frac-dec"), decFrac, virgule]);
  add("decread", 3, [B("decread", 3, /Combien y a-t-il de/, "nb-parts"), milliemes, decompProd, decFrac, virgule]);
  T9.decread = [["Rang d'un chiffre, placer la virgule", ["rang", "virgule"]], ["Écrire un nombre à partir de sa décomposition", ["decomp-mots", "decomp-frac", "decomp-dizaines", "decomp-produits", "ajout", "milliemes"]], ["Écriture fractionnaire décimale ↔ écriture décimale", ["frac-dec", "dec-frac", "nb-parts"]]];
  C9.decread = ["Rang d'un chiffre, décomposition, ajouter des centièmes", "Décompositions, fraction décimale, placer la virgule", "Combien de centièmes, millièmes, décompositions (épreuve)"];

  // ---------- deccomp : comparer, ranger, droite graduée, écritures différentes (récitation : « 18 854 millièmes ») ----------
  const droite = (fin) => () => { const st = fin ? 0.01 : 0.1, a = fin ? r6(R.int(101, 989) / 10) : R.int(2, 28), k = R.int(2, 9), v = r6(a + k * st), b = r6(a + 10 * st);
    const W = 320, X = (j) => 20 + j * 28; let s = '<line x1="10" y1="40" x2="310" y2="40" class="f-line"/>';
    for (let j = 0; j <= 10; j++) s += '<line x1="' + X(j) + '" y1="' + (j % 10 ? 34 : 30) + '" x2="' + X(j) + '" y2="' + (j % 10 ? 46 : 50) + '" class="f-line"/>';
    s += '<text x="' + X(0) + '" y="70" class="f-txt" text-anchor="middle" font-size="13">' + Dt(a) + '</text><text x="' + X(10) + '" y="70" class="f-txt" text-anchor="middle" font-size="13">' + Dt(b) + "</text>";
    s += '<circle cx="' + X(k) + '" cy="40" r="5" class="f-accent"/><text x="' + X(k) + '" y="22" class="f-txt f-accent" text-anchor="middle" font-size="14">A</text>';
    const fig = '<svg class="fig" viewBox="0 0 ' + W + ' 80" role="img" aria-label="droite graduée" xmlns="http://www.w3.org/2000/svg">' + s + "</svg>";
    return Qv("Sur cette droite graduée, l'intervalle de " + M(D(a)) + " à " + M(D(b)) + " est partagé en 10 parts égales. Quel nombre correspond au point A ?", v, "Chaque graduation vaut " + M(D(st)) + " ; A est à " + M(k) + " graduations de " + M(D(a)) + " : " + M(D(a) + " + " + k + " \\cdot " + D(st) + " = " + D(v)) + ".",
      { ctx: "droite", fig, guide: [GS("Que vaut une graduation ?", st, M(D(b) + " - " + D(a) + " = " + D(r6(b - a))) + ", partagé en 10 : " + M(D(st)) + "."), GS("Nombre au point A ?", v, M(D(v)) + ".")], traps: [TR(r6(a + k * st * 10), "L'écart " + D(r6(b - a)) + " est partagé en 10 : une graduation vaut " + Dt(st) + "."), TR(r6(a + (k + 1) * st), "Compte les intervalles, pas les traits.")] }); };
  const ecritures = () => { const u = R.int(12, 19), base = R.int(1, 8) * 100; let t; do { t = [0, 1, 2, 3].map(() => base + R.int(0, 9) * 10 + R.int(0, 9)); } while (new Set(t).size < 4 || t.some((x) => x % 10 === 0));
    const t4 = Math.floor(t[3] / 10) * 10; t[3] = t4; if (new Set(t).size < 4) return null; const y = t4 / 100 | 0, x = (t4 % 100) / 10;
    const W = [M(D(r6(u + t[0] / 1000))), M(D(u * 1000 + t[1])) + " millièmes", M(u) + " unités et " + M(t[2]) + " millièmes", M(u + " + 0{,}0" + x + " + 0{,}" + y)], vals = t.map((z) => r6(u + z / 1000));
    if (!x || !y) return null; const big = R.rand() < 0.5, ans = big ? Math.max(...vals) : Math.min(...vals), s = vals.slice().sort((p, q) => p - q);
    return Qv("Voici quatre nombres écrits de façons différentes : " + shf(W).join(" ; ") + ". Quel est le plus " + (big ? "grand" : "petit") + " ? Écris-le en nombre décimal.", ans, "En nombres décimaux : " + vals.map((v) => M(D(v))).join(", ") + ". Rangés : " + M(s.map(D).join(" < ")) + ".",
      { ctx: "ecritures", guide: [GS(M(D(u * 1000 + t[1])) + " millièmes en nombre décimal ?", vals[1], M(D(vals[1])) + "."), GS(M(u + " + 0{,}0" + x + " + 0{,}" + y) + " = ?", vals[3], M(D(vals[3])) + " (attention à l'ordre des termes)."), GS("Le plus " + (big ? "grand" : "petit") + " ?", ans, M(D(ans)) + ".")], traps: [TR(big ? s[0] : s[3], "C'est le plus " + (big ? "petit" : "grand") + "."), TR(r6(u + (x * 100 + y * 10) / 1000), "Dans " + M(u + " + 0{,}0" + x + " + 0{,}" + y) + ", " + M("0{,}" + y) + " donne les dixièmes.")] }); };
  const sommeCompare = () => { const a = r6(R.int(101, 989) / 100), k = R.int(2, 9), s = r6(a + k * 0.01), w = pk([r6(a + k * 0.001), r6(s - 0.005), r6(s + 0.004), r6(s + 0.001)]);
    return Qv("Calcule " + M(D(a) + " + " + k + " \\cdot 0{,}01") + ", puis compare avec " + M(D(w)) + ". Donne le plus grand des deux nombres.", Math.max(s, w), M(k + " \\cdot 0{,}01 = 0{,}0" + k) + " ; " + M(D(a) + " + 0{,}0" + k + " = " + D(s)) + ". " + M(D(Math.min(s, w)) + " < " + D(Math.max(s, w))) + ".",
      { ctx: "somme-compare", guide: [GS(M(k + " \\cdot 0{,}01") + " = ?", r6(k * 0.01), M("0{,}0" + k) + "."), GS(M(D(a) + " + 0{,}0" + k) + " = ?", s, M(D(s)) + "."), GS("Le plus grand ?", Math.max(s, w), M(D(Math.max(s, w))) + ".")], traps: [TR(w, "Tu as pris le plus petit : compare rang par rang, d'abord la partie entière, puis les dixièmes, puis les centièmes.")] }); };
  /* 07.12 (/contenu, vision par compétence : 9NO1.04 « repérer un nombre sur une droite graduée » n'avait qu'une forme) */
  const graduation = () => { const p = pk([0.1, 0.01]), n = pk(p === 0.1 ? [4, 5, 10] : [5, 10]), a = r6(R.int(11, 89) * p * (p === 0.1 ? 1 : 10)), b = r6(a + p), k = R.int(2, n - 1), s = r6((b - a) / n), v = r6(a + k * s);
    return Qv("Sur une droite graduée, le point " + M("A") + " correspond à " + M(D(a)) + " et le point " + M("B") + " à " + M(D(b)) + ". Le segment " + M("[AB]") + " est partagé en " + M(n) + " parts égales. Quel nombre correspond à la " + k + "e graduation après " + M("A") + " ?", v,
      "Écart " + M(D(b) + " - " + D(a) + " = " + D(r6(b - a))) + ", partagé en " + M(n) + " : chaque part vaut " + M(D(s)) + ". " + M(D(a) + " + " + k + " \\cdot " + D(s) + " = " + D(v)) + ".",
      { ctx: "graduation-pas", guide: [GS("Valeur d'une part ?", s, M(D(r6(b - a)) + " : " + n + " = " + D(s)) + "."), GS("Nombre cherché ?", v, M(D(v)) + ".")], traps: [TR(r6(a + k * p), "Une part ne vaut pas " + Dt(p) + " : l'écart " + Dt(r6(b - a)) + " est partagé en " + n + "."), TR(r6(a + k / 10), "Compte la valeur d'une graduation : " + Dt(s) + "."), TR(r6(b - k * s), "On compte à partir de A, pas de B.")] }); };
  add("deccomp", 1, [B("deccomp", 1, /plus (grand|petit) de ces deux/, "deux"), B("deccomp", 2, /plus (grand|petit) de ces nombres/, "plusgrand"), B("deccomp", 2, /ordre croissant/, "ranger"), droite(false), sommeCompare]);
  add("deccomp", 2, [graduation, B("deccomp", 2, /plus (grand|petit) de ces nombres/, "plusgrand"), B("deccomp", 2, /ordre croissant/, "ranger"), droite(true), sommeCompare, B("deccomp", 3, /au milieu/, "milieu")]);
  add("deccomp", 3, [sommeCompare, ecritures, B("deccomp", 3, /plus petit nombre à deux chiffres/, "suivant"), B("deccomp", 3, /strictement compris/, "entre"), B("deccomp", 3, /au milieu/, "milieu"), droite(true)]);
  T9.deccomp = [["Comparer des nombres décimaux", ["deux", "plusgrand", "somme-compare"]], ["Ranger, écritures différentes", ["ranger", "ecritures"]], ["Droite graduée, intercaler", ["droite", "milieu", "suivant", "entre", "graduation-pas"]]];
  C9.deccomp = ["Comparer, ranger, droite graduée au dixième", "Ranger, droite au centième, milieu de deux nombres", "Écritures différentes, intercaler (épreuve)"];

  // ---------- decarr : arrondir, encadrer, par défaut / par excès (épreuves : 12,99 par défaut, 3,8444 par excès, 0,06 au dixième) ----------
  const defautExces = (fin) => () => { const p = fin ? pk([2, 3]) : pk([0, 1]), e = 10 ** p, ex = R.rand() < 0.5; let x; do { x = r6((R.int(10 * e, 99 * e) + R.int(1, 9) / 10 + R.int(0, 9) / 100) / e); } while (Math.abs(Math.round(x * e) - x * e) < 1e-6);
    const lo = r6(Math.floor(x * e + 1e-9) / e), hi = r6(lo + 1 / e), v = ex ? hi : lo, lab = ["à l'unité", "au dixième", "au centième", "au millième"][p], rv = r6(Math.round(x * e) / e);
    if (rv === v && !fin && R.rand() < 0.6) return null; /* de préférence : défaut ou excès ≠ arrondi */
    return Qv("Donne la valeur approchée " + (ex ? "par excès" : "par défaut") + " " + lab + " de " + M(D(x)) + ".", v, "Encadrement " + lab + " : " + M(D(lo) + " < " + D(x) + " < " + D(hi)) + ". " + (ex ? "Par excès : la borne supérieure, " : "Par défaut : la borne inférieure, ") + M(D(v)) + ".",
      { ctx: "defaut-exces", guide: [GS("Borne inférieure de l'encadrement " + lab + " ?", lo, M(D(lo)) + "."), GS("Valeur " + (ex ? "par excès" : "par défaut") + " ?", v, M(D(v)) + ".")], traps: [TR(ex ? lo : hi, ex ? "Par excès : la valeur juste au-dessus." : "Par défaut : la valeur juste en dessous (on coupe)."), TR(rv, "Ce n'est pas l'arrondi : " + (ex ? "par excès, on prend toujours la valeur au-dessus." : "par défaut, on coupe sans regarder le chiffre suivant."))] }); };
  const encadrerDiz = () => { const x = r6(R.int(11, 98) * 1 + R.int(1, 9) / 10 + R.int(1, 9) / 100), lo = Math.floor(x / 10) * 10, up = R.rand() < 0.5; if (lo === 0) return null;
    return Qv("On encadre " + M(D(x)) + " entre deux dizaines consécutives. Quelle est la plus " + (up ? "grande" : "petite") + " des deux ?", up ? lo + 10 : lo, M(lo + " < " + D(x) + " < " + (lo + 10)) + ".",
      { ctx: "encadrer-dizaine", guide: [GS("Chiffre des dizaines de " + M(D(x)) + " ?", Math.floor(x / 10) % 10, "Les dizaines : " + M(lo) + "."), GS("Dizaine " + (up ? "supérieure" : "inférieure") + " ?", up ? lo + 10 : lo, M(lo + " < " + D(x) + " < " + (lo + 10)) + ".")], traps: [TR(up ? lo : lo + 10, up ? "C'est la plus petite." : "C'est la plus grande."), TR(up ? Math.ceil(x) : Math.floor(x), "Des dizaines, pas des unités.")] }); };
  const piegeArr = () => { const k = pk([1, 2, 3, 4]); let x, p, lab;
    if (k === 1) { x = r6(R.int(1, 9) + 0.5 + R.int(1, 9) / 1000); p = 0; lab = "à l'unité"; }
    else if (k === 2) { x = r6(R.int(1, 9) + pk([0.06, 0.07, 0.08, 0.96, 0.97]) + R.int(0, 9) / 1000); p = 1; lab = "au dixième"; }
    else if (k === 3) { x = r6(R.int(10, 99) * 10 + 5 + R.int(1, 9) / 10 + R.int(1, 9) / 100); p = -1; lab = "à la dizaine"; }
    else { x = r6(R.int(2, 9) + 0.95 + R.int(1, 4) / 1000); p = 1; lab = "au dixième"; }
    const e = 10 ** p, v = r6(Math.round(x * e) / e), vt = p > 0 ? v.toFixed(p).replace(".", "{,}") : D(v);
    return Qv("Arrondis " + M(D(x)) + " " + lab + ".", v, "On regarde le chiffre juste après le rang demandé : 5 ou plus, on augmente de 1 (avec la retenue). " + M(D(x) + " \\approx " + vt) + ".",
      { ctx: "arr-piege", guide: [GS("Troncature " + lab + " (on coupe) ?", r6(Math.floor(x * e) / e), M(D(r6(Math.floor(x * e) / e))) + "."), GS("Arrondi ?", v, M(vt) + ".")], traps: [TR(r6(Math.floor(x * e) / e), "Le chiffre suivant est 5 ou plus : on arrondit au-dessus."), TR(r6(Math.round(x * e * 10) / (e * 10)), "Vérifie le rang demandé : " + lab + ".")] }); };
  add("decarr", 1, [B("decarr", 1, /au dixième\./, "arr-dixieme"), B("decarr", 1, /à l'unité\./, "arr-unite"), B("decarr", 1, /au centième\./, "arr-centieme"), B("decarr", 2, /On encadre/, "encadrer"), defautExces(false), piegeArr]);
  add("decarr", 2, [B("decarr", 3, /au centième\./, "retenue"), B("decarr", 2, /plus grand nombre à deux chiffres/, "plusgrand-arr"), B("decarr", 2, /On encadre/, "encadrer"), encadrerDiz, defautExces(false), piegeArr]);
  add("decarr", 3, [B("decarr", 3, /au centième\./, "retenue"), B("decarr", 3, /à la (dizaine|centaine)\./, "dizaine-centaine"), defautExces(true), piegeArr, B("decarr", 2, /plus grand nombre à deux chiffres/, "plusgrand-arr")]);
  T9.decarr = [["Arrondir à l'unité, au dixième, au centième (avec retenue)", ["arr-dixieme", "arr-unite", "arr-centieme", "retenue"]], ["Encadrer, valeur approchée par défaut ou par excès", ["encadrer", "encadrer-dizaine", "defaut-exces", "plusgrand-arr"]], ["Arrondir à la dizaine, à la centaine, cas pièges", ["arr-piege", "dizaine-centaine"]]];
  C9.decarr = ["Arrondir, encadrer, par défaut ou par excès", "Encadrer à la dizaine, plus grand nombre qui s'arrondit à…", "Retenues, dizaines et centaines, au millième par excès"];

  // ---------- ordgr : placer la virgule grâce à un ordre de grandeur ----------
  const placerVirgule = (fin) => () => { const a = fin ? r6(R.int(11, 99) / 10) : R.int(11, 99), b = r6(R.int(101, 999) / 10), p = r6(a * b), dig = String(p).replace(".", "");
    if (Number.isInteger(p) || a % 10 === 0 || (fin && Number.isInteger(a))) return null;
    const A = Math.round(a / (a >= 10 ? 10 : 1)) * (a >= 10 ? 10 : 1), Bb = Math.round(b / 10) * 10;
    return Qv("La calculatrice de Noé n'affiche plus la virgule : pour " + M(D(a) + " \\cdot " + D(b)) + ", elle montre les chiffres " + M(dig) + ". Grâce à un ordre de grandeur, écris le bon résultat.", p, "Ordre de grandeur : " + M(D(a) + " \\cdot " + D(b) + " \\approx " + A + " \\cdot " + Bb + " = " + D(A * Bb)) + ". Le résultat est donc " + M(D(p)) + ".",
      { ctx: "placer-virgule", guide: [GS("Ordre de grandeur " + M(A + " \\cdot " + Bb) + " ?", A * Bb, M(D(A * Bb)) + "."), GS("Le résultat (proche de cet ordre de grandeur) ?", p, M(D(p)) + ".")], traps: [TR(r6(p * 10), "Compare avec l'ordre de grandeur " + D(A * Bb) + " : dix fois trop grand."), TR(r6(p / 10), "Compare avec l'ordre de grandeur " + D(A * Bb) + " : dix fois trop petit.")] }); };
  /* 17.12 (/contenu ordgr) : N1 sans « produit » (deux arrondis) ni « verifier » (formes du N2, comme en 10e) ; un seul facteur à arrondir, l'autre à un chiffre */
  const produitSimple = () => { const a = R.int(3, 9), b = R.int(21, 98), B = Math.round(b / 10) * 10, v = a * B; if (b % 10 === 0 || b % 10 === 5 || B === 100) return null;
    return Qv("Estime " + M(a + " \\cdot " + b) + " en arrondissant " + M(b) + " à la dizaine.", v, M(b + " \\approx " + B) + " : " + M(a + " \\cdot " + B + " = " + D(v)) + ".",
      { ctx: "produit-simple", guide: [GS(M(b) + " arrondi à la dizaine ?", B, M(B) + "."), GS(M(a + " \\cdot " + B) + " = ?", v, M(D(v)) + ".")],
        traps: [TR(a * b, "C'est le calcul exact ; on demande une estimation avec " + b + " arrondi."), TR(a + B, "On multiplie, on n'additionne pas."), TR(a * Math.floor(b / 10) * 10, "Arrondir n'est pas tronquer : regarde le chiffre des unités.")] }); };
  add("ordgr", 1, [old("ordgr", 1, ["arrondir"]), old("ordgr", 1, ["somme", "difference"]), old("ordgr", 1, ["achats"]), produitSimple]);
  add("ordgr", 2, [old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), old("ordgr", 2, ["essence"]), placerVirgule(false), old("ordgr", 1, ["difference", "somme"])]);
  add("ordgr", 3, [old("ordgr", 3, ["fois-decimal"]), old("ordgr", 3, ["partage", "quotient"]), placerVirgule(true), old("ordgr", 2, ["verifier"])] /* 15.12 : achats = N1 */);
  T9.ordgr = [["Arrondir, estimer une somme ou une différence", ["arrondir", "somme", "difference", "achats"]], ["Estimer un produit ou un quotient", ["produit-simple", "produit", "essence", "fois-decimal", "partage", "quotient"]], ["Vérifier un calcul, placer la virgule", ["verifier", "placer-virgule"]]];
  C9.ordgr = ["Arrondir, estimer une somme, un produit", "Vérifier un calcul, placer la virgule", "Estimer un quotient, × un décimal, placer la virgule"];

  // ---------- decadd : regrouper, tableau d'écarts (récitation : bonshommes de neige) ----------
  const regrouper = (n4) => () => { const x1 = r6(R.int(11, 89) / 10 + R.int(1, 9) / 100), i1 = Math.ceil(x1) + R.int(0, 3), x2 = r6(i1 - x1), y1 = r6(R.int(11, 59) / 10), i2 = Math.ceil(y1) + R.int(0, 4), y2 = r6(i2 - y1);
    if ([x1, x2, y1, y2].some((v) => Number.isInteger(v) || v < 0.3)) return null; const L = n4 ? [x1, y1, x2, y2] : [x1, y1, x2], s = r6(L.reduce((a, b) => a + b, 0));
    return Qv("Calcule astucieusement (regroupe les termes qui donnent un nombre entier) : " + M(L.map(D).join(" + ")), s, "On regroupe : " + M("(" + D(x1) + " + " + D(x2) + ") = " + i1) + (n4 ? " et " + M("(" + D(y1) + " + " + D(y2) + ") = " + i2) : "") + " ; total " + M(D(s)) + ".",
      { ctx: "regrouper", guide: [GS(M(D(x1) + " + " + D(x2)) + " = ?", i1, M(i1) + "."), GS("Total ?", s, M(D(s)) + ".")], traps: [TR(r6(s - 1), "Vérifie les retenues."), TR(r6(s + 0.1), "Aligne les virgules.")] }); };
  const ecartsTab = () => { const [obj, unit] = pk([["bonhomme de neige", "m"], ["bougie", "cm"]]), n = 4, dep = [], fin = [];
    for (let i = 0; i < n; i++) { const d0 = unit === "m" ? r6(R.int(140, 240) / 100) : r6(R.int(150, 250) / 10), dd = unit === "m" ? r6(R.int(12, 68) / 100 + (R.rand() < 0.5 ? 0.005 : 0)) : r6(R.int(12, 95) / 10); dep.push(d0); fin.push(r6(d0 - dd)); }
    const diff = dep.map((d, i) => r6(d - fin[i])), mx = Math.max(...diff); if (diff.filter((x) => x === mx).length > 1 || new Set(diff).size < 4) return null; const im = diff.indexOf(mx);
    const tab = "<table class='tab'><tr><th></th><th>au départ</th><th>2 jours après</th></tr>" + dep.map((d, i) => "<tr><td>" + obj.replace(/^./, (c) => c.toUpperCase()) + " " + (i + 1) + "</td><td>" + Dt(d) + " " + unit + "</td><td>" + Dt(fin[i]) + " " + unit + "</td></tr>").join("") + "</table>";
    return Qv("On mesure la hauteur de quatre objets (" + obj + "s) au départ, puis deux jours après :" + tab + "De combien (en " + unit + ") a diminué celui qui a le plus diminué ?", mx, "Diminutions : " + diff.map((x, i) => "n° " + (i + 1) + " : " + M(D(x))).join(" ; ") + ". La plus grande : " + M(D(mx)) + " " + unit + " (n° " + (im + 1) + ").",
      { ctx: "ecarts-tableau", guide: [GS("Diminution du n° 1 (départ − après) ?", diff[0], M(D(dep[0]) + " - " + D(fin[0]) + " = " + D(diff[0])) + "."), GS("La plus grande diminution ?", mx, M(D(mx)) + " (n° " + (im + 1) + ").")], traps: [TR(Math.min(...diff), "C'est la plus petite diminution."), TR(r6(Math.max(...dep) - Math.min(...fin)), "Calcule la diminution de chaque objet séparément.")] }); };
  const okPos = (q) => sansNeg(q);
  add("decadd", 1, [old("decadd", 1, ["calcul"]), old("decadd", 1, ["complete"]), old("decadd", 1, ["monnaie"]), regrouper(false), old("decadd", 2, ["ecart-lancer", "ecart-course", "ecart-saut"])]);
  add("decadd", 2, [old("decadd", 2, ["calcul"]), old("decadd", 2, ["colis", "ruban", "bouteille"]), old("decadd", 2, ["ecart-lancer", "ecart-course", "ecart-saut"]), old("decadd", 3, ["parenthese"]), regrouper(true)]);
  add("decadd", 3, [old("decadd", 3, ["budget"]), old("decadd", 3, ["enchainement"]), old("decadd", 3, ["temperature"], null, okPos), old("decadd", 3, ["parenthese"]), ecartsTab, regrouper(true)]);
  T9.decadd = [["Additionner, soustraire (aligner les virgules)", ["calcul", "complete", "enchainement"]], ["Parenthèses, regrouper astucieusement", ["parenthese", "regrouper"]], ["Problèmes (monnaie, écarts, budget, tableaux)", ["monnaie", "colis", "ruban", "bouteille", "ecart-lancer", "ecart-course", "ecart-saut", "temperature", "budget", "ecarts-tableau"]]];
  C9.decadd = ["Calculer, compléter, rendre la monnaie, regrouper", "Soustractions, écarts, parenthèses", "Budget, températures, tableau d'écarts (épreuve)"];

  // ---------- dec10 : × et : par 10, 100, 1000, 0,1… ; retrouver le signe (épreuve : 13,8 … 0,1 = 138) ----------
  const signe = () => { const n = R.int(101, 9999); if (n % 10 === 0) return null; const x = r6(n / pk([10, 100])), k = pk([10, 100, 1000, 0.1, 0.01]), mul = R.rand() < 0.5, y = r6(mul ? x * k : x / k);
    if (y >= 1e5 || y < 0.001) return null;
    return QC("Complète par le bon signe : " + M(D(x) + " \\ \\ldots\\ \\ " + D(k) + " = " + D(y)), [[M("\\cdot") + " (multiplier)", "Avec " + M("\\cdot " + D(k)) + " on obtiendrait " + M(D(r6(x * k))) + "."], [M(":") + " (diviser)", "Avec " + M(": " + D(k)) + " on obtiendrait " + M(D(r6(x / k))) + "."]].map((o, i, a) => (mul ? a[i] : a[1 - i])),
      (mul ? "Multiplier" : "Diviser") + " par " + M(D(k)) + " : " + M(D(x) + (mul ? " \\cdot " : " : ") + D(k) + " = " + D(y)) + ".", "signe", false, [GS("Compare " + M(D(y)) + " à " + M(D(x)) + " : de combien de rangs la virgule a-t-elle bougé ?", Math.round(Math.abs(Math.log10(y / x))), "De " + Math.round(Math.abs(Math.log10(y / x))) + " rang" + (Math.round(Math.abs(Math.log10(y / x))) > 1 ? "s" : "") + " vers la " + (y > x ? "droite : le nombre a grandi." : "gauche : le nombre a rapetissé."))]); };
  add("dec10", 1, [B("dec10", 1, /Calcule : .*\\cdot (10|100|1000)\\\)/, "fois-10"), B("dec10", 1, /Par quel nombre/, "par-quel"), B("dec10", 1, /Complète : .*\\cdot/, "complete-fois"), B("dec10", 2, /Calcule : .*: (10|100|1000)\\\)/, "div-10"), B("dec10", 3, /Calcule : .*0\{,\}1\\\)/, "fois-01")]);
  add("dec10", 2, [B("dec10", 2, /Un paquet de/, "paquet"), old("dec10", 2, ["erreur"]), B("dec10", 2, /Complète : /, "complete-div"), B("dec10", 2, /Calcule : /, "div-10"), B("dec10", 3, /Calcule : .*0\{,\}1\\\)/, "fois-01")]);
  add("dec10", 3, [B("dec10", 3, /Calcule : /, "fois-01"), B("dec10", 3, /Par quel nombre/, "par-quel-01"), signe, old("dec10", 2, ["erreur"]), B("dec10", 2, /Complète : /, "complete-div")]);
  T9.dec10 = [["Multiplier par 10, 100, 1000", ["fois-10"]], ["Diviser par 10, 100, 1000", ["div-10", "paquet", "erreur"]], ["Multiplier ou diviser par 0,1 ; 0,01 ; 0,001", ["fois-01"]], ["Retrouver le facteur, le nombre ou le signe", ["par-quel", "par-quel-01", "complete-fois", "complete-div", "signe"]]];
  C9.dec10 = ["× 10, 100, 1000, retrouver le facteur, : 10", "÷ 10, 100, 1000, compléter, paquet de feuilles", "× et : par 0,1 ; 0,01, retrouver le signe (épreuve)"];

  // ---------- decmul / decdiv : produit connu, divisions posées de l'épreuve (5,95 : 3,5 ; 0,735 : 0,35) ----------
  const produitConnu = () => { const a = R.int(12, 89), b = R.int(11, 99) * pk([1, 10]); if (a % 10 === 0 || b % 100 === 0) return null; const p = a * b, ka = pk([0, 1, 2]), kb = pk([0, 1, 2, 3]); if (ka + kb === 0) return null; const x = r6(a / 10 ** ka), y = r6(b / 10 ** kb), v = r6(x * y);
    return Qv("Sachant que " + M(a + " \\cdot " + D(b) + " = " + D(p)) + ", combien vaut " + M(D(x) + " \\cdot " + D(y)) + " ?", v, "Les mêmes chiffres ; " + [[x, ka], [y, kb]].filter((z) => z[1]).map((z) => M(D(z[0])) + " est " + M(D(10 ** z[1])) + " fois plus petit").join(", ") + " : on divise " + M(D(p)) + " par " + M(D(10 ** (ka + kb))) + ". " + M(D(x) + " \\cdot " + D(y) + " = " + D(v)) + ".",
      { ctx: "produit-connu", guide: [GS("Par combien le produit est-il divisé ?", 10 ** (ka + kb), M(D(10 ** ka) + " \\cdot " + D(10 ** kb) + " = " + D(10 ** (ka + kb))) + "."), GS("Résultat ?", v, M(D(v)) + ".")], traps: [TR(r6(v * 10), "Il manque une décimale : combien de décimales en tout dans les deux facteurs ?"), TR(r6(v / 10), "Une décimale de trop : combien de décimales en tout dans les deux facteurs ?")] }); };
  const divPosee = () => { const [d, q] = pk([[3.5, 1.7], [0.35, 2.1], [2.3, 7.4], [1.5, 3.8], [0.25, 6.4], [4.5, 2.6], [0.12, 3.5], [2.4, 3.6], [0.45, 1.8], [1.6, 4.5]]), qq = r6(q + pk([0, 0, 0.1, -0.1, 0.2])), a = r6(d * qq); if (String(a).split(".")[1] && String(a).split(".")[1].length > 3) return null;
    const k = (String(d).split(".")[1] || "").length, e = 10 ** k;
    return Qv("Calcule sans calculatrice (pose la division) : " + M(D(a) + " : " + D(d)), qq, "On rend le diviseur entier : " + M(D(a) + " : " + D(d) + " = " + D(r6(a * e)) + " : " + D(r6(d * e))) + " = " + M(D(qq)) + ".",
      { ctx: "pose", guide: [GS("Par combien multiplie-t-on les deux nombres pour que le diviseur soit entier ?", e, M(e) + "."), GS(M(D(r6(a * e)) + " : " + D(r6(d * e))) + " = ?", qq, M(D(qq)) + ".")], traps: [TR(r6(qq * 10), "Vérifie avec un ordre de grandeur : " + M(D(d) + " \\cdot " + D(qq * 10)) + " est trop grand."), TR(r6(qq / 10), "Vérifie : " + M(D(d) + " \\cdot " + D(r6(qq / 10))) + " est trop petit.")] }); };
  const quotientConnu = () => { const d = R.int(12, 48), q = R.int(13, 89), a = d * q, k = pk([1, 2]); const x = r6(a / 10 ** k), y = r6(d / 10 ** k);
    return Qv("Sachant que " + M(D(a) + " : " + d + " = " + q) + ", combien vaut " + M(D(x) + " : " + D(y)) + " ?", q, "On a divisé les deux nombres par " + M(D(10 ** k)) + " : le quotient ne change pas, " + M(q) + ".",
      { ctx: "quotient-connu", shownOk: true, guide: [GS("Par combien a-t-on divisé le dividende et le diviseur ?", 10 ** k, M(D(10 ** k)) + "."), GS("Le quotient ?", q, "Il ne change pas : " + M(q) + ".")], traps: [TR(r6(q / 10 ** k), "Tu as divisé le quotient : regarde ce qui est arrivé aux DEUX nombres de la division."), TR(r6(q / 10 ** (2 * k)), "Tu as divisé le quotient : compare chaque nombre à celui du calcul connu.")] }); };
  add("decmul", 1, [old("decmul", 1, ["calcul"]), old("decmul", 1, ["puissance10"]), old("decmul", 1, ["achat"])]); /* 17.12 : aire (décimal · décimal) au N2 */
  add("decmul", 2, [old("decmul", 2, ["calcul"]), old("decmul", 2, ["erreur"]), old("decmul", 2, ["fromage", "tissu"]), old("decmul", 2, ["tapis", "aire"]), produitConnu]);
  add("decmul", 3, [old("decmul", 3, ["petit"]), old("decmul", 3, ["grammes"]), old("decmul", 3, ["carre"]), produitConnu]);
  T9.decmul = [["Multiplier des décimaux (placer la virgule)", ["calcul", "puissance10", "petit", "erreur", "produit-connu"]], ["Aires (rectangle, carré)", ["aire", "tapis", "carre"]], ["Prix (quantité · prix unitaire)", ["achat", "fromage", "tissu", "grammes"]]];
  C9.decmul = ["Produits, × 100, prix, aires", "Placer la virgule, produit connu, prix", "Petits décimaux, grammes, carrés (épreuve)"];
  add("decdiv", 1, [old("decdiv", 1, ["calcul"]), old("decdiv", 1, ["puissance10"]), old("decdiv", 1, ["facture", "dépense", "cadeau"]), quotientConnu]);
  add("decdiv", 2, [old("decdiv", 2, ["calcul"]), old("decdiv", 2, ["complete"]), old("decdiv", 2, ["sachets", "barre", "verres"]), quotientConnu, divPosee]);
  add("decdiv", 3, [old("decdiv", 3, ["calcul"]), old("decdiv", 3, ["prixkilo"]), old("decdiv", 3, ["inverse"]), divPosee]);
  T9.decdiv = [["Diviser par un entier, par 10, 100, 0,01…", ["puissance10", "inverse", "quotient-connu"]], ["Diviser par un décimal (rendre le diviseur entier)", ["calcul", "complete", "pose"]], ["Problèmes (partage, contenants, prix au kilo)", ["facture", "dépense", "cadeau", "sachets", "barre", "verres", "prixkilo"]]];
  C9.decdiv = ["÷ un entier, ÷ 100, partages, quotient connu", "÷ un décimal, compléter, contenants, division posée", "÷ 0,05, ÷ 0,01, prix au kilo, division posée (épreuve)"];

  // ---------- decprob : problèmes de l'épreuve (liste de courses, bateau chargé, bandes dessinées, tours de stade) ----------
  const courses = () => { const m1 = pk([0.65, 0.45, 0.35, 0.85]), p1 = pk([15.2, 18.4, 22, 16.8]), m2 = pk([0.25, 0.5]), p2 = pk([3.2, 4.8, 6.4]), n = R.int(4, 8), b = pk([0.35, 0.4, 0.45, 0.55, 0.6]), tot = r6(m1 * p1 + m2 * p2 + n * b);
    if (String(tot).split(".")[1] && String(tot).split(".")[1].length > 2) return null;
    return Qv("Liste de courses : " + M(D(m1)) + " kg de gruyère à " + M(D(p1)) + " CHF le kg, " + M(D(m2)) + " kg de beurre à " + M(D(p2)) + " CHF le kg et " + M(n) + " bananes. On paie en tout " + M(D(tot)) + " CHF. Quel est le prix d'une banane (en CHF) ?", b,
      "Gruyère : " + M(D(m1) + " \\cdot " + D(p1) + " = " + D(r6(m1 * p1))) + " ; beurre : " + M(D(m2) + " \\cdot " + D(p2) + " = " + D(r6(m2 * p2))) + " ; bananes : " + M(D(tot) + " - " + D(r6(m1 * p1)) + " - " + D(r6(m2 * p2)) + " = " + D(r6(n * b))) + " ; une banane : " + M(D(r6(n * b)) + " : " + n + " = " + D(b)) + " CHF.",
      { ctx: "courses", guide: [GS("Prix du gruyère (CHF) ?", r6(m1 * p1), M(D(r6(m1 * p1))) + "."), GS("Prix du beurre (CHF) ?", r6(m2 * p2), M(D(r6(m2 * p2))) + "."), GS("Prix des " + n + " bananes (CHF) ?", r6(n * b), M(D(r6(n * b))) + "."), GS("Une banane (CHF) ?", b, M(D(b)) + ".")], traps: [TR(r6(n * b), "C'est le prix des " + n + " bananes : divise par " + n + "."), TR(r6(tot / n), "Retire d'abord le gruyère et le beurre.")] }); };
  const bateau = () => { const m = r6(R.int(20000, 45000) / 1000), n = R.int(120, 300), c = pk([0.65, 0.45, 0.8, 0.35, 1.25]), v = r6(m + n * c);
    return Qv("Un bateau vide pèse " + M(D(m)) + " tonnes. On le charge de " + M(n) + " caisses de " + M(D(c)) + " tonne chacune. Quelle est la masse du bateau chargé (en t) ?", v, "Caisses : " + M(n + " \\cdot " + D(c) + " = " + D(r6(n * c))) + " t ; bateau chargé : " + M(D(m) + " + " + D(r6(n * c)) + " = " + D(v)) + " t.",
      { ctx: "bateau", guide: [GS("Masse des caisses (t) ?", r6(n * c), M(D(r6(n * c))) + "."), GS("Bateau chargé (t) ?", v, M(D(v)) + ".")], traps: [TR(r6(n * c), "Ajoute la masse du bateau vide."), TR(r6(m + c), "Il y a " + n + " caisses.")] }); };
  const bd = () => { const n = pk([32, 24, 16, 12]), u = pk([9.5, 8.5, 12.5, 7.5, 11.5]), p = r6(n * u), k = R.int(5, 19); if (k === n) return null;
    return Qv("Lisa a acheté " + M(n) + " bandes dessinées pour " + M(D(p)) + " CHF. Toutes coûtent le même prix. Combien paiera-t-elle pour " + M(k) + " bandes dessinées (en CHF) ?", r6(k * u), "Prix d'une bande dessinée : " + M(D(p) + " : " + n + " = " + D(u)) + " CHF ; " + M(k + " \\cdot " + D(u) + " = " + D(r6(k * u))) + " CHF.",
      { ctx: "bd", guide: [GS("Prix d'une bande dessinée (CHF) ?", u, M(D(u)) + "."), GS("Prix de " + k + " bandes dessinées (CHF) ?", r6(k * u), M(D(r6(k * u))) + ".")], traps: [TR(u, "C'est le prix d'une seule bande dessinée."), TR(r6(p * k / 10), "Calcule d'abord le prix d'une bande dessinée (divise par " + n + ").")] }); };
  const stade = () => { const t = pk([400, 450, 650, 800]), a = R.int(5, 9), b = R.int(2, 4), f = r6(R.int(12, 45) / 10), tot = r6((a + b) * t / 1000 + f);
    return Qv("Elena court deux fois par semaine. Le mercredi, elle fait " + M(a) + " tours de stade ; le samedi, " + M(b) + " tours de stade, puis " + M(D(f)) + " km en forêt. Un tour de stade mesure " + M(t) + " m. Combien de kilomètres court-elle par semaine ?", tot,
      "Tours : " + M((a + b) + " \\cdot " + t + " = " + D((a + b) * t)) + " m " + M("= " + D(r6((a + b) * t / 1000))) + " km ; avec la forêt : " + M(D(r6((a + b) * t / 1000)) + " + " + D(f) + " = " + D(tot)) + " km.",
      { ctx: "stade", guide: [GS("Distance des tours de stade (en m) ?", (a + b) * t, M(D((a + b) * t)) + " m."), GS("En km ?", r6((a + b) * t / 1000), M(D(r6((a + b) * t / 1000))) + " km."), GS("Total de la semaine (km) ?", tot, M(D(tot)) + " km.")], traps: [TR(r6((a + b) * t + f), "Convertis les mètres en kilomètres avant d'ajouter."), TR(r6(a * t / 1000), "Compte aussi le samedi.")] }); };
  add("decprob", 1, [B("decprob", 1, /sac de farine/, "farine"), B("decprob", 1, /cahier coûte/, "cahier"), B("decprob", 1, /verre contient/, "verre")]);
  add("decprob", 2, [bateau, B("decprob", 2, /taxi/, "taxi"), B("decprob", 2, /Tu achètes/, "rendu"), B("decprob", 2, /Tu as/, "cinema"), stade, bd]);
  add("decprob", 3, [B("decprob", 3, /corde/, "corde"), B("decprob", 3, /offrent un cadeau/, "cadeau"), B("decprob", 3, /addition/, "addition"), courses, stade, B("decprob", 2, /Tu as/, "cinema")]);
  T9.decprob = [["Une opération (prix, masse, contenance)", ["farine", "cahier", "verre"]], ["Plusieurs étapes (achats, rendu de monnaie)", ["bateau", "taxi", "rendu", "cinema"]], ["Changer d'unité en cours de route", ["stade"]], ["Partager, retrouver une valeur inconnue", ["corde", "cadeau", "addition", "courses", "bd"]]];
  C9.decprob = ["Prix, masses et contenances, rendu de monnaie, partage simple", "Bateau chargé, rendu de monnaie, taxi, tours de stade, bandes dessinées", "Partages, liste de courses (épreuve)"];

  // ---------- pow9 : puissances (carrés, cubes, puissances de 10, décimaux, enchaînements) ----------
  const p10 = () => { const k = pk([1, 2, 3]); if (k === 1) { const a = R.int(2, 9), e = R.int(3, 5), b = R.int(1, 9), f = R.int(1, e - 1), v = a * 10 ** e + b * 10 ** f; return Qv("Calcule : " + M(a + " \\cdot 10^" + e + " + " + b + " \\cdot 10^" + f), v, M("10^" + e + " = " + D(10 ** e)) + " et " + M("10^" + f + " = " + D(10 ** f)) + " : " + M(D(a * 10 ** e) + " + " + D(b * 10 ** f) + " = " + D(v)) + ".", { ctx: "puiss10", guide: [GS(M(a + " \\cdot 10^" + e) + " = ?", a * 10 ** e, M(D(a * 10 ** e)) + "."), GS(M(b + " \\cdot 10^" + f) + " = ?", b * 10 ** f, M(D(b * 10 ** f)) + "."), GS("Somme ?", v, M(D(v)) + ".")], traps: [TR(a * 10 * e + b * 10 * f, "Une puissance de 10 n'est pas un produit par l'exposant."), TR((a + b) * 10 ** e, "Les deux puissances de 10 sont différentes.")] }); }
    if (k === 2) { const e = R.int(2, 4), v = r6(0.1 ** e); return Qv("Calcule : " + M("0{,}1^" + e), v, M("0{,}1^" + e + " = " + Array(e).fill("0{,}1").join(" \\cdot ") + " = " + D(v)) + " : " + M(e) + " chiffres après la virgule.", { ctx: "puiss10", guide: [GS("Combien de chiffres après la virgule ?", e, M(e) + " (autant que l'exposant)."), GS("Résultat ?", v, M(D(v)) + ".")], traps: [TR(r6(0.1 * e), "Une puissance n'est pas un produit par l'exposant."), TR(r6(v * 10), "Il faut " + e + " chiffres après la virgule.")] }); }
    const b = pk([2, 3, 5]), e = b === 2 ? R.int(5, 7) : b === 3 ? R.int(3, 4) : 3, v = b ** e; return Qv("Complète : " + M(b + "^{\\,?} = " + v), e, M(v + " = " + Array(e).fill(b).join(" \\cdot ") + " = " + b + "^" + e) + ".", { ctx: "exposant", guide: [GS("Combien de fois " + b + " comme facteur ?", e, M(e) + ".")], traps: [TR(v / b, "L'exposant compte les facteurs."), TR(e + 1, "Compte les facteurs " + b + ".")] }); };
  const compPow = () => { const [a, b] = pk([[2, 5], [3, 4], [2, 6], [4, 3], [5, 3], [2, 7], [3, 5]]), x = a ** b, y = b ** a; if (x === y) return null;
    return Qv("Lequel est le plus grand : " + M(a + "^" + b) + " ou " + M(b + "^" + a) + " ? Donne sa valeur.", Math.max(x, y), M(a + "^" + b + " = " + x) + " et " + M(b + "^" + a + " = " + y) + " : le plus grand vaut " + M(Math.max(x, y)) + ".",
      { ctx: "comparer", guide: [GS(M(a + "^" + b) + " = ?", x, M(Array(b).fill(a).join(" \\cdot ") + " = " + x) + "."), GS(M(b + "^" + a) + " = ?", y, M(Array(a).fill(b).join(" \\cdot ") + " = " + y) + "."), GS("Le plus grand ?", Math.max(x, y), M(Math.max(x, y)) + ".")], traps: [TR(Math.min(x, y), "Tu as gardé la plus petite des deux puissances : calcule-les toutes les deux, puis compare."), TR(a * b, "Une puissance n'est pas un produit.")] }); };
  const cubeDec = () => { const k = pk([1, 2]); if (k === 1) { const c = pk([1.2, 1.5, 0.5, 2.5, 0.3]), v = r6(c ** 3); return Qv("Un cube a des arêtes de " + M(D(c)) + " cm. Calcule son volume " + M("c^3") + " (en cm³).", v, M(D(c) + "^3 = " + D(c) + " \\cdot " + D(c) + " \\cdot " + D(c) + " = " + D(v)) + " cm³.", { ctx: "cube-dec", guide: [GS(M(D(c) + "^2") + " = ?", r6(c * c), M(D(r6(c * c))) + "."), GS(M(D(c) + "^3") + " = ?", v, M(D(v)) + ".")], traps: [TR(r6(3 * c), "Le cube n'est pas le triple."), TR(r6(c * c), "C'est le carré ; il faut encore multiplier par " + D(c) + ".")] }); }
    const a = pk([1.5, 0.5, 1.2, 2.5]), b = pk([0.2, 0.3, 0.5]), v = r6(a * a + b ** 3); return Qv("Calcule : " + M(D(a) + "^2 + " + D(b) + "^3"), v, M(D(a) + "^2 = " + D(r6(a * a))) + " ; " + M(D(b) + "^3 = " + D(r6(b ** 3))) + " ; somme " + M(D(v)) + ".", { ctx: "cube-dec", guide: [GS(M(D(a) + "^2") + " = ?", r6(a * a), M(D(r6(a * a))) + "."), GS(M(D(b) + "^3") + " = ?", r6(b ** 3), M(D(r6(b ** 3))) + "."), GS("Somme ?", v, M(D(v)) + ".")], traps: [TR(r6(2 * a + 3 * b), "Une puissance n'est pas un produit par l'exposant."), TR(r6(a * a + b * b), "L'exposant de " + D(b) + " est 3.")] }); };
  add("pow9", 1, [B("pow9", 1, /élevé au carré/, "racine"), B("pow9", 1, /Calcule : /, "puiss-ent"), B("pow9", 1, /le (carré|cube) de/, "carre-cube"), compPow, p10, B("pow9", 2, /Calcule : /, "puiss-dec")]);
  add("pow9", 2, [B("pow9", 2, /puissance de 10/, "puiss10-exp"), B("pow9", 2, /Calcule : /, "puiss-dec"), old("pow9", 2, ["erreur"]), p10, compPow]);
  add("pow9", 3, [B("pow9", 3, /Calcule : /, "enchainer"), cubeDec, p10, old("pow9", 2, ["erreur"])]);
  T9.pow9 = [["Carrés et cubes (et retrouver la base)", ["racine", "puiss-ent", "carre-cube", "comparer"]], ["Puissances de 10, exposant manquant", ["puiss10", "puiss10-exp", "exposant"]], ["Puissances de décimaux", ["puiss-dec", "cube-dec"]], ["Enchaîner des puissances (priorités)", ["enchainer", "erreur"]]];
  C9.pow9 = ["Carrés, cubes, comparer, puissances de 10", "Puissances de décimaux, de 10, erreurs", "Enchaînements, cubes de décimaux, exposant manquant"];

  // ---------- tradexpr : vocabulaire des opérations (9NO2.01), choisir l'expression d'un énoncé (9NO3.03) ----------
  const vocab = () => { if (R.rand() < 0.5) { const a = R.int(3, 9), b = R.int(3, 9), p = a * b; const [w, ok] = pk([["quotient", p + " : " + a + " = " + b], ["produit", a + " \\cdot " + b + " = " + p], ["différence", (p + b) + " - " + b + " = " + p], ["somme", a + " + " + p + " = " + (a + p)]]);
      const all = [["quotient", "le résultat d'une division"], ["produit", "le résultat d'une multiplication"], ["différence", "le résultat d'une soustraction"], ["somme", "le résultat d'une addition"]];
      return QC("Dans " + M(ok) + ", comment s'appelle le résultat ?", [[w, ""]].concat(all.filter((x) => x[0] !== w).map((x) => [x[0], (x[0] === "somme" || x[0] === "différence" ? "La " : "Le ") + x[0] + " est " + x[1] + "."])), "C'est " + all.find((x) => x[0] === w)[1] + " : " + (w === "somme" || w === "différence" ? "la " : "le ") + w + ".", "vocabulaire"); }
    const s = R.int(14, 40), d = 2 * R.int(1, 6) + (s % 2), a = (s + d) / 2; if (a - d < 1) return null;
    return Qv("La somme de deux nombres est " + M(s) + " et leur différence est " + M(d) + ". Quel est le plus grand des deux ?", a, "Le plus grand dépasse l'autre de " + M(d) + " : " + M("(" + s + " + " + d + ") : 2 = " + a) + ". Contrôle : " + M(a + " + " + (a - d) + " = " + s) + ".", { ctx: "vocabulaire", guide: [GS("Si on enlève l'écart, il reste deux fois le petit : " + M(s + " - " + d) + " = ?", s - d, M(s - d) + "."), GS("Le petit ?", (s - d) / 2, M((s - d) / 2) + "."), GS("Le grand ?", a, M(a) + ".")], traps: [TR(a - d, "C'est le plus petit."), TR(s - d, "Divise encore par 2.")] }); };
  const choisirExpr = (dur) => () => { const n = R.int(2, 5), p = pk([2.5, 1.5, 3.2, 1.8]), b = pk([10, 20, 50]), c = pk([1.5, 2.4, 0.8]);
    if (!dur) { if (n * p >= b) return null; return QC("Léa achète " + M(n) + " cahiers à " + M(D(p)) + " CHF et paie avec un billet de " + M(b) + " CHF. Quelle expression donne la monnaie rendue ?", [[M(b + " - " + n + " \\cdot " + D(p)), ""], [M("(" + b + " - " + n + ") \\cdot " + D(p)), "Les parenthèses font soustraire " + n + " de " + b + " : ce n'est pas la situation."], [M(n + " \\cdot " + D(p) + " - " + b), "C'est l'opposé : on enlève le prix des cahiers du billet."], [M(b + " - " + n + " + " + D(p)), "Le prix des cahiers est un produit."]], "Le prix des cahiers est " + M(n + " \\cdot " + D(p)) + " ; on l'enlève du billet : " + M(b + " - " + n + " \\cdot " + D(p)) + ".", "choisir-expr"); }
    if ((n * p + c) * 2 >= b) return null;
    return QC("Deux amis achètent chacun " + M(n) + " cahiers à " + M(D(p)) + " CHF et un stylo à " + M(D(c)) + " CHF. Ils paient ensemble avec un billet de " + M(b) + " CHF. Quelle expression donne la monnaie rendue ?", [[M(b + " - 2 \\cdot (" + n + " \\cdot " + D(p) + " + " + D(c) + ")"), ""], [M(b + " - 2 \\cdot " + n + " \\cdot " + D(p) + " + " + D(c)), "Le stylo est acheté par chacun : il faut des parenthèses."], [M(b + " - 2 \\cdot " + n + " \\cdot (" + D(p) + " + " + D(c) + ")"), "Chacun achète un seul stylo, pas " + n + "."], [M("(" + b + " - 2) \\cdot " + n + " \\cdot " + D(p) + " + " + D(c)), "On enlève la dépense du billet."]], "Dépense d'un ami : " + M(n + " \\cdot " + D(p) + " + " + D(c)) + " ; des deux : le double ; on l'enlève du billet.", "choisir-expr"); };
  add("tradexpr", 1, [old("tradexpr", 1, ["somme-produit", "double-somme"]), old("tradexpr", 1, ["triple-diff", "quotient-somme"]), vocab, old("tradexpr", 2, ["litteral"]), choisirExpr(false)]);
  add("tradexpr", 2, [old("tradexpr", 2, ["prod-somme-diff", "diff-prod-quot"]), old("tradexpr", 2, ["moitie-produit"]), old("tradexpr", 2, ["litteral"]), choisirExpr(false), old("tradexpr", 3, ["carre-somme2"])]);
  add("tradexpr", 3, [old("tradexpr", 3, ["carre-somme", "somme-carres"]), old("tradexpr", 3, ["carre-diff", "diff-carre", "moitie-carre"]), choisirExpr(true), vocab]);
  T9.tradexpr = [["Traduire puis calculer (somme, produit, double, quotient…)", ["somme-produit", "triple-diff", "double-somme", "quotient-somme", "prod-somme-diff", "diff-prod-quot", "moitie-produit"]], ["Écrire une expression (avec x)", ["litteral", "carre-diff", "diff-carre", "moitie-carre"]], ["Carrés dans une phrase", ["carre-somme2", "carre-somme", "somme-carres"]], ["Vocabulaire des opérations, choisir l'expression d'un énoncé", ["vocabulaire", "choisir-expr"]]];
  C9.tradexpr = ["Somme, produit, double, vocabulaire des opérations", "Phrases à deux opérations, expression d'un énoncé", "Carrés, expressions avec x, énoncés à parenthèses"];

  // ======================= Chapitre 2. Unités et mesures (récitations 9e : intrus, camion chargé, bouteilles, trajet en tram) =======================
  const LAD = { long: [["km", 1000], ["hm", 100], ["dam", 10], ["m", 1], ["dm", 0.1], ["cm", 0.01], ["mm", 0.001]], masse: [["t", 1e6], ["kg", 1000], ["hg", 100], ["dag", 10], ["g", 1], ["dg", 0.1], ["cg", 0.01], ["mg", 0.001]],
    aire: [["km^2", 1e6], ["ha", 1e4], ["a", 100], ["m^2", 1], ["dm^2", 0.01], ["cm^2", 1e-4], ["mm^2", 1e-6]], cap: [["hL", 100], ["daL", 10], ["L", 1], ["dL", 0.1], ["cL", 0.01], ["mL", 0.001]] };
  const U = (u) => "\\ \\text{" + u.replace(/\^2/, "}^2\\text{") + "}";
  const intrus = (kind, ctx) => () => { const L = LAD[kind], base = pk(kind === "aire" ? [3, 4.5, 2.7, 0.8] : [4.3, 3.2, 2.75, 7.3, 0.56, 12.5]), u0 = pk(L.slice(1, 4))[1], v = r6(base * u0);
    const us = shf(L.filter((x) => { const y = r6(v / x[1]); return y >= 0.0001 && y <= 1e6 && String(y).replace(".", "").replace(/^0+/, "").length <= 7; })).slice(0, 4); if (us.length < 4) return null;
    const ok = us.slice(0, 3).map((x) => M(D(r6(v / x[1])) + U(x[0]))), bad = us[3], bv = r6(v / bad[1] * pk([10, 0.1, kind === "aire" ? 100 : 10])); if (bv > 1e6 || bv < 0.0001) return null;
    return QC("Parmi ces quatre mesures, laquelle n'est pas égale aux trois autres ?", [[M(D(bv) + U(bad[0])), ""]].concat(ok.map((t) => [t, "Celle-ci est égale à une autre : convertis les quatre mesures dans la même unité pour trouver celle qui diffère."]) /* 18.12 (lecture critique 9e ch. 2, n° 4) : le message donnait la valeur commune */),
      "Converties dans la même unité, trois mesures valent " + M(D(v) + U(kind === "long" ? "m" : kind === "masse" ? "g" : kind === "aire" ? "m^2" : "L")) + " ; l'intrus est " + M(D(bv) + U(bad[0])) + " (" + M(D(r6(v / bad[1])) + U(bad[0])) + " serait juste).", ctx || "intrus", false, [GS(ok[Math.max(0, us.slice(0, 3).findIndex((x) => x[1] !== 1))] + " en " + (kind === "long" ? "m" : kind === "masse" ? "g" : kind === "aire" ? "m²" : "L") + " ?", v, M(D(v)) + ".")]); }; /* 18.12 (lecture critique, n° 7) : jamais « 4,5 m² en m² ? » */
  const camion = () => { // 01.12 (enseignant) : masse totale au centième de tonne au plus (était jusqu'à 4 décimales)
    const a = pk([1, 1.5, 2, 3.5]), n1 = 8 * R.int(10, 30), m1 = pk([12.5, 25, 50]), n2 = 40 * R.int(1, 3), m2 = pk([250, 500, 750]), n3 = R.int(20, 100), m3 = pk([0.02, 0.05, 0.25]), v = r6(a + n1 * m1 / 1000 + n2 * m2 / 1e6 + n3 * m3);
    return Qv("Un camion vide de " + M(D(a)) + " t transporte " + M(n1) + " sacs de " + M(D(m1)) + " kg, " + M(n2) + " cartons de " + M(m2) + " g et " + M(n3) + " caisses de " + M(D(m3)) + " t. Quelle est la masse du camion chargé (en t) ?", v,
      "Sacs : " + M(n1 + " \\cdot " + D(m1) + " = " + D(n1 * m1)) + " kg " + M("= " + D(r6(n1 * m1 / 1000))) + " t ; cartons : " + M(n2 + " \\cdot " + m2 + " = " + D(n2 * m2)) + " g " + M("= " + D(r6(n2 * m2 / 1e6))) + " t ; caisses : " + M(n3 + " \\cdot " + D(m3) + " = " + D(r6(n3 * m3))) + " t ; total avec le camion vide : " + M(D(a) + " + " + D(r6(n1 * m1 / 1000)) + " + " + D(r6(n2 * m2 / 1e6)) + " + " + D(r6(n3 * m3)) + " = " + D(v)) + " t.",
      { ctx: "camion", guide: [GS("Masse des sacs (en t) ?", r6(n1 * m1 / 1000), M(D(r6(n1 * m1 / 1000))) + " t."), GS("Masse des cartons (en t) ?", r6(n2 * m2 / 1e6), M(D(r6(n2 * m2 / 1e6))) + " t."), GS("Masse des caisses (en t) ?", r6(n3 * m3), M(n3 + " \\cdot " + D(m3) + " = " + D(r6(n3 * m3))) + " t."), GS("Total avec le camion vide (en t) ?", v, M(D(a) + " + " + D(r6(n1 * m1 / 1000)) + " + " + D(r6(n2 * m2 / 1e6)) + " + " + D(r6(n3 * m3)) + " = " + D(v)) + " t.")] /* 18.12 (lecture critique, n° 6) : camion vide et caisses écrits */, traps: [TR(r6(a + n1 * m1 + n2 * m2 + n3 * m3), "Convertis tout en tonnes avant d'additionner."), TR(r6(n1 * m1 / 1000 + n2 * m2 / 1e6 + n3 * m3), "N'oublie pas le camion vide.")] }); };
  const terrain = (ha) => () => { const L = ha ? R.int(12, 48) * 10 : R.int(12, 45), l = ha ? R.int(8, 30) * 10 : R.int(8, 30), A = L * l, v = r6(A / (ha ? 1e4 : 100));
    return Qv("Un terrain rectangulaire mesure " + M(L) + " m sur " + M(l) + " m. Quelle est son aire, en " + (ha ? "hectares" : "ares") + " ?", v, M(L + " \\cdot " + l + " = " + D(A)) + " m² ; " + (ha ? "1 ha = 10'000 m²" : "1 a = 100 m²") + " : " + M(D(v)) + (ha ? " ha." : " a."),
      { ctx: "terrain", guide: [GS("Aire en m² ?", A, M(D(A)) + " m²."), GS("En " + (ha ? "hectares" : "ares") + " ?", v, M(D(v)) + ".")], traps: [TR(r6(A / (ha ? 100 : 10)), (ha ? "1 ha = 10'000 m²." : "1 a = 100 m² (un carré de 10 m de côté).")), TR(2 * (L + l), "C'est le périmètre.")] }); };
  const carrelage = () => { const c = pk([20, 25, 30, 40, 50]), L = pk([3, 4, 4.5, 5, 6]), l = pk([2, 3, 3.5, 4]), A = r6(L * l), n = r6(A * 1e4 / (c * c)); if (!Number.isInteger(n)) return null;
    return Qv("On carrelle une pièce de " + M(D(L)) + " m sur " + M(D(l)) + " m avec des carreaux carrés de " + M(c) + " cm de côté. Combien de carreaux faut-il ?", n, "Pièce : " + M(D(A)) + " m² " + M("= " + D(r6(A * 1e4))) + " cm² ; un carreau : " + M(c * c) + " cm² ; " + M(D(r6(A * 1e4)) + " : " + c * c + " = " + n) + ".",
      { ctx: "carrelage", guide: [GS("Aire de la pièce (en cm²) ?", r6(A * 1e4), M(D(r6(A * 1e4))) + " cm²."), GS("Aire d'un carreau (en cm²) ?", c * c, M(c * c) + " cm²."), GS("Nombre de carreaux ?", n, M(n) + ".")], traps: [TR(r6(A * 100 / (c * c)), "1 m² = 10'000 cm² (et non 100)."), TR(r6(A / (c / 100)), "Un carreau couvre une aire de " + c + " · " + c + " cm².")] }); };
  const sommeCap = () => { const a = pk([1.2, 0.75, 2.5, 1.5]), b = R.int(15, 85), c = pk([3, 4, 6]), v = r6(a * 100 + b + c * 10);
    return Qv("Calcule en cL : " + M(D(a) + U("L") + " + " + b + U("cL") + " + " + c + U("dL")), v, M(D(a) + U("L") + " = " + D(r6(a * 100)) + U("cL")) + ", " + M(c + U("dL") + " = " + c * 10 + U("cL")) + " ; total " + M(D(v)) + " cL.",
      { ctx: "somme-cap", guide: [GS(M(D(a) + U("L")) + " en cL ?", r6(a * 100), M(D(r6(a * 100))) + " cL."), GS(M(c + U("dL")) + " en cL ?", c * 10, M(c * 10) + " cL."), GS("Total (cL) ?", v, M(D(v)) + " cL.")], traps: [TR(r6(a + b + c), "Convertis d'abord dans la même unité."), TR(r6(a * 10 + b + c * 10), "1 L = 100 cL.")] }); };
  const bouteilles = () => { const V = pk([3.75, 2.4, 1.8, 4.2]), b = pk([7, 7.5, 5]), k = pk([6, 12]), n = Math.floor(V * 1e4 / b + 1e-9), c = Math.ceil(n / k); if (n % k === 0) return null;
    return Qv("Un vigneron transvase " + M(D(V)) + " kL de vin dans des bouteilles de " + M(D(b)) + " dL, puis range les bouteilles pleines par caisses de " + M(k) + ". Combien de caisses lui faut-il (la dernière peut être incomplète) ?", c,
      M(D(V) + U("kL") + " = " + D(r6(V * 1e4)) + U("dL")) + " ; " + M(D(r6(V * 1e4)) + " : " + D(b) + (Number.isInteger(r6(V * 1e4 / b)) ? " = " : " \\approx ") + D(Math.round(V * 1e4 / b * 10) / 10)) + " : " + M(n) + " bouteilles pleines ; " /* 18.12 (lecture critique, n° 8) : « = » quand la division tombe juste */ + M(n + " : " + k + " \\approx " + D(r6(Math.round(n / k * 100) / 100))) + " : il faut " + M(c) + " caisses.",
      { ctx: "bouteilles", guide: [GS(M(D(V)) + " kL en dL ?", r6(V * 1e4), M(D(r6(V * 1e4))) + " dL."), GS("Nombre de bouteilles pleines ?", n, M(D(r6(V * 1e4)) + " : " + D(b)) + (Number.isInteger(r6(V * 1e4 / b)) ? " = " + M(n) : ", partie entière " + M(n)) + "."), GS("Nombre de caisses ?", c, M(c) + " (on arrondit au-dessus).")], traps: [TR(Math.floor(n / k), "La dernière caisse, incomplète, compte aussi."), TR(Math.ceil(Math.floor(V * 1000 / b + 1e-9) / k), "Tu as compté 1 kL = 1000 dL : passe par les litres.")] /* 18.12 (lecture critique, n° 7 et 9) : division écrite ; piège atteignable */ }); };
  const trajetS = () => { const t = [[R.int(8, 15), R.int(10, 59)], [R.int(1, 4), R.int(10, 59)], [R.int(12, 25), R.int(10, 59)], [R.int(3, 8), R.int(10, 59)]], s = t.reduce((a, [m, x]) => a + 60 * m + x, 0), mm = Math.floor(s / 60);
    return Qv("Julien marche " + t[0][0] + " min " + t[0][1] + " s jusqu'au tram, attend " + t[1][0] + " min " + t[1][1] + " s, roule " + t[2][0] + " min " + t[2][1] + " s, puis marche encore " + t[3][0] + " min " + t[3][1] + " s. Combien de secondes dure son trajet en tout ?", s,
      "Minutes : " + M(t.reduce((a, x) => a + x[0], 0)) + " min ; secondes : " + M(t.reduce((a, x) => a + x[1], 0)) + " s ; total " + M(mm) + " min " + M(s % 60) + " s " + M("= " + mm + " \\cdot 60 + " + (s % 60) + " = " + D(s)) + " s.",
      { ctx: "trajet-s", guide: [GS("Total des minutes ?", t.reduce((a, x) => a + x[0], 0), M(t.reduce((a, x) => a + x[0], 0)) + " min."), GS("Total des secondes ?", t.reduce((a, x) => a + x[1], 0), M(t.reduce((a, x) => a + x[1], 0)) + " s."), GS("Durée en secondes ?", s, M(D(s)) + " s.")], traps: [TR(t.reduce((a, x) => a + 100 * x[0] + x[1], 0), "Une minute vaut 60 secondes, pas 100."), TR(t.reduce((a, x) => a + x[0], 0) * 60, "Ajoute aussi les secondes.")] }); };
  const okLong = (q) => /en (mm|cm|dm|m|km)\.$/.test(String(q.q).trim()), okMasse = (q) => /en (mg|g|kg|t)\.$/.test(String(q.q).trim());
  const Bf = (id, lv, ok, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && ok(q)) return Object.assign(q, { ctx, co: [9] }); } return null; };
  add("ulong", 1, [Bf("ulong", 1, okLong, "conv-long"), Bf("ulong", 1, okMasse, "conv-masse"), B("ulong", 3, /Calcule en mètres/, "calc-m"), intrus("long"), B("ulong", 3, /piste/, "piste")]);
  add("ulong", 2, [Bf("ulong", 2, okLong, "conv-long"), Bf("ulong", 2, okMasse, "conv-masse"), intrus("masse"), B("ulong", 3, /colis/, "colis")]);
  add("ulong", 3, [B("ulong", 3, /piste/, "piste"), B("ulong", 3, /colis/, "colis"), B("ulong", 3, /Calcule en mètres/, "calc-m"), camion]);
  T9.ulong = [["Convertir des longueurs, repérer l'intrus", ["conv-long", "calc-m", "intrus"]], ["Convertir des masses", ["conv-masse"]], ["Problèmes de longueurs (tours de piste)", ["piste"]], ["Problèmes de masses (colis, camion chargé)", ["colis", "camion"]]];
  C9.ulong = ["Convertir longueurs et masses, intrus", "Conversions vers une unité plus grande, colis", "Tours de piste, camion chargé (épreuve)"];
  add("uaire", 1, [B("uaire", 1, /Convertis/, "conv-rang"), B("uaire", 2, /Convertis/, "conv-2rangs"), terrain(false), intrus("aire")]);
  add("uaire", 2, [B("uaire", 2, /Convertis/, "conv-2rangs"), old("uaire", 2, ["erreur"]), B("uaire", 3, /Convertis/, "conv-ha"), terrain(false), intrus("aire")]);
  add("uaire", 3, [B("uaire", 3, /Convertis/, "conv-ha"), terrain(true), carrelage, intrus("aire"), old("uaire", 2, ["erreur"])]);
  T9.uaire = [["Convertir m², dm², cm², mm² (× 100 par rang)", ["conv-rang", "conv-2rangs", "erreur"]], ["Ares et hectares", ["conv-ha", "terrain"]], ["Comparer des aires, carrelage", ["intrus", "carrelage"]]];
  C9.uaire = ["Convertir d'un ou deux rangs, ares, intrus", "Deux rangs, erreur, ares et hectares", "Hectares, carrelage d'une pièce (épreuve)"];
  add("uvol", 1, [B("uvol", 1, /Convertis/, "cap"), B("uvol", 2, /Convertis/, "vol"), sommeCap, B("uvol", 3, /Convertis/, "vol-cap")]);
  add("uvol", 2, [B("uvol", 2, /Convertis/, "vol"), B("uvol", 3, /Convertis/, "vol-cap"), sommeCap, B("uvol", 1, /Convertis/, "cap"), intrus("cap", "intrus")]);
  add("uvol", 3, [bouteilles, B("uvol", 3, /Convertis/, "vol-cap"), B("uvol", 2, /Convertis/, "vol"), sommeCap, intrus("cap", "intrus")]);
  T9.uvol = [["Convertir des capacités (L, dL, cL, mL)", ["cap", "intrus"]], ["Convertir des volumes (m³, dm³, cm³)", ["vol"]], ["Passer d'un volume à une capacité", ["vol-cap"]], ["Problèmes (bouteilles, sommes de capacités)", ["somme-cap", "bouteilles"]]];
  C9.uvol = ["Capacités, volumes, somme en cL", "Volumes ↔ capacités, intrus", "Bouteilles et caisses (épreuve)"];
  add("utemps", 1, [old("utemps", 1, ["car", "rando", "jeu", "film"]), old("utemps", 1, ["course", "musique", "video"]), old("utemps", 1, ["match", "train", "cuisine"]), old("utemps", 2, ["conv", "batterie", "gps", "appli"])]);
  add("utemps", 2, [old("utemps", 2, ["erreur"]), old("utemps", 2, ["conv-s", "trajet", "natation", "concert"]), old("utemps", 3, ["train", "car", "avion"], "h"), old("utemps", 3, ["marathon", "film", "concert"], "s"), old("utemps", 1, ["match", "cuisine"])]);
  add("utemps", 3, [old("utemps", 3, ["hms"]), old("utemps", 3, ["geneve", "serie", "rando"], "dec"), old("utemps", 3, ["train", "car", "avion"], "h"), old("utemps", 3, ["marathon", "film", "concert"], "s"), trajetS]);
  T9.utemps = [["h, min, s → minutes ou secondes", ["car", "rando", "jeu", "film", "course", "musique", "video", "marathon-s", "film-s", "concert-s", "hms"]], ["Écriture décimale ↔ h et min", ["conv", "batterie", "gps", "appli", "erreur", "conv-s", "trajet", "natation", "concert", "geneve-dec", "serie-dec", "rando-dec"]], ["Durées et horaires", ["match", "train", "cuisine", "train-h", "car-h", "avion-h", "trajet-s"]]];
  C9.utemps = ["h min → min, s ; durées ; heures décimales", "Décimal ↔ h min, horaires, h min s → s", "h min s, arrondis, horaires, trajet en plusieurs étapes"];

  // ======================= Chapitre 3. Géométrie du plan (angles, triangles, quadrilatères ; bissectrice) =======================
  const rectAigu = () => { const a = R.int(21, 69); return Qv("Dans un triangle rectangle, un angle aigu mesure " + M(a + "°") + ". Que mesure l'autre angle aigu (en degrés) ?", 90 - a, "Les deux angles aigus d'un triangle rectangle sont complémentaires : " + M("90° - " + a + "° = " + (90 - a) + "°") + ".", { ctx: "rect-aigu", guide: [GS("Somme des deux angles aigus ?", 90, M("180° - 90° = 90°") + "."), GS("L'autre angle ?", 90 - a, M((90 - a) + "°") + ".")], traps: [TR(180 - a, "Il y a aussi l'angle droit : les deux angles aigus font 90° ensemble.")] }); };
  const isoEcart = () => { const bb = R.int(36, 58), dd = 180 - 3 * bb; if (dd <= 0) return null;
    return Qv("Dans un triangle isocèle, l'angle au sommet mesure " + M(dd + "°") + " de plus que chaque angle à la base. Que mesure l'angle au sommet (en degrés) ?", bb + dd,
      "Base " + M("b") + ", sommet " + M("b + " + dd + "°") + " : " + M("3b + " + dd + " = 180") + ", " + M("b = " + bb + "°") + " ; sommet " + M((bb + dd) + "°") + ".", { ctx: "iso-ecart", guide: [GS("Si on retire l'écart, il reste trois angles égaux : " + M("180 - " + dd) + " = ?", 180 - dd, M(180 - dd) + "°."), GS("Un angle à la base ?", bb, M(bb + "°") + "."), GS("L'angle au sommet ?", bb + dd, M((bb + dd) + "°") + ".")], traps: [TR(bb, "C'est un angle à la base."), TR(Math.round((180 - dd) / 2), "Les deux angles à la base sont égaux, et l'angle au sommet a " + dd + "° de plus.")] }); };
  const typeTri = () => { const k = pk([1, 2, 3, 4]); let A, ok, opts;
    const T = [["rectangle isocèle", "deux angles égaux et un angle droit"], ["équilatéral", "trois angles de 60°"], ["isocèle (non rectangle)", "deux angles égaux, pas d'angle droit"], ["rectangle (non isocèle)", "un angle droit, les autres différents"], ["quelconque", "trois angles différents, aucun droit"]];
    if (k === 1) { A = [45, 45, 90]; ok = 0; } else if (k === 2) { A = [60, 60, 60]; ok = 1; } else if (k === 3) { const b = pk([35, 40, 50, 55, 70, 75]); A = [b, b, 180 - 2 * b]; ok = 2; } else { const a = pk([25, 32, 37, 58, 64]); A = [a, 90 - a, 90]; ok = 3; }
    A = A.slice(0, 2);
    const c = 180 - A[0] - A[1];
    opts = [T[ok]].concat(T.filter((_, i) => i !== ok && i !== 4).slice(0, 2)).map((t, i) => [t[0], i ? "Calcule le troisième angle (" + c + "°) : le triangle a " + T[ok][1] + "." : ""]);
    return QC("Un triangle a deux angles de " + M(A[0] + "°") + " et " + M(A[1] + "°") + ". Quel est ce triangle ?", opts, "Le troisième angle mesure " + M("180° - " + A[0] + "° - " + A[1] + "° = " + c + "°") + " : " + T[ok][1] + ", le triangle est " + T[ok][0] + ".", "type-tri", false, [GS("Mesure du troisième angle (en degrés) ?", c, M("180° - " + A[0] + "° - " + A[1] + "° = " + c + "°") + ".")]); };
  const bissectrice = (dur) => () => { if (!dur) { const a = 2 * R.int(23, 79); return Qv("La bissectrice d'un angle de " + M(a + "°") + " le partage en deux. Combien mesure l'angle entre la bissectrice et un côté (en degrés) ?", a / 2, "La bissectrice partage l'angle en deux angles égaux : " + M(a + "° : 2 = " + a / 2 + "°") + ".", { ctx: "bissectrice", fig: GF.bisect(a, { lt: a + "°", l1: "?" }), guide: [GS("Angle entre la bissectrice et un côté ?", a / 2, M(a / 2 + "°") + ".")], traps: [TR(a * 2, "La bissectrice partage l'angle en deux."), TR(180 - a, "Ce n'est pas le supplémentaire.")] }); }
    const a = 2 * R.int(15, 50), b = 2 * R.int(15, 50); if (a + b >= 180 || a === b) return null; const v = (a + b) / 2;
    return Qv("Deux angles adjacents mesurent " + M(a + "°") + " et " + M(b + "°") + ". On trace la bissectrice de chacun. Quel angle forment les deux bissectrices (en degrés) ?", v, "Chaque bissectrice prend la moitié de son angle : " + M(a / 2 + "° + " + b / 2 + "° = " + v + "°") + ".", { ctx: "bissectrice", guide: [GS("Moitié du premier angle ?", a / 2, M(a / 2 + "°") + "."), GS("Moitié du second ?", b / 2, M(b / 2 + "°") + "."), GS("Angle entre les bissectrices ?", v, M(v + "°") + ".")], traps: [TR(a + b, "Chaque bissectrice ne garde que la moitié de son angle."), TR(Math.abs(a - b) / 2, "Les deux moitiés s'additionnent.")] }); };
  const proprietes = () => { const P = [["Ses diagonales ont la même longueur et se coupent en leur milieu, sans être perpendiculaires.", "un rectangle (non carré)"], ["Ses quatre côtés ont la même longueur, mais il n'a pas d'angle droit.", "un losange (non carré)"], ["Ses diagonales se coupent en leur milieu, sans être de même longueur ni perpendiculaires.", "un parallélogramme quelconque"], ["Ses diagonales sont perpendiculaires, de même longueur et se coupent en leur milieu.", "un carré"]], k = R.int(0, 3);
    return QC("Un quadrilatère a la propriété suivante : « " + P[k][0] + " » De quel quadrilatère s'agit-il ?", [[P[k][1], ""]].concat(P.filter((_, i) => i !== k).map((p) => [p[1], "Relis les propriétés des diagonales et des côtés."])), "C'est " + P[k][1] + ".", "proprietes"); };
  const paraCote = () => { const a = R.int(5, 19), b = R.int(3, 14); if (a === b || b < 0.35 * a || b > 1.5 * a) return null; return Qv("Dans un parallélogramme " + M("ABCD") + ", " + M("AB = " + a) + " cm et le périmètre mesure " + M(2 * (a + b)) + " cm. Combien mesure " + M("BC") + " (en cm) ?", b, "Les côtés opposés d'un parallélogramme sont égaux : " + M("2 \\cdot " + a + " + 2 \\cdot BC = " + 2 * (a + b)) + ", donc " + M("BC = " + b) + " cm.", { ctx: "para-cote", fig: GF.paraAngles(R.int(58, 72), { b: a, s: b, lw: a + " cm", lbc: "?", names: true }), guide: [GS("Somme " + M("AB + CD") + " ?", 2 * a, M(2 * a) + " cm (côtés opposés égaux)."), GS(M("BC + DA") + " ?", 2 * b, M(2 * b) + " cm."), GS(M("BC") + " ?", b, M(b) + " cm.")], traps: [TR(2 * (a + b) - a, "Il y a deux côtés de " + a + " cm (côtés opposés égaux)."), TR(2 * b, "C'est BC + DA : divise par 2.")] }); };
  add("angtri", 1, [old("angtri", 1, ["quadrilatere"]), old("angtri", 1, ["isocele"]), old("angtri", 1, ["triangle"]), old("angtri", 2, ["sommet"]), rectAigu]);
  add("angtri", 2, [old("angtri", 2, ["sommet"]), old("angtri", 2, ["parallelogramme"]), old("angtri", 2, ["exterieur"]), rectAigu, typeTri]);
  add("angtri", 3, [old("angtri", 3, ["proportion", "ecarts"]), old("angtri", 3, ["trapeze", "trois-egaux"]), isoEcart, typeTri]);
  T9.angtri = [["Somme des angles d'un triangle (180°)", ["triangle", "exterieur", "proportion", "ecarts", "rect-aigu"]], ["Triangles particuliers (isocèle, équilatéral, rectangle)", ["isocele", "sommet", "iso-ecart", "type-tri"]], ["Quadrilatères (somme 360°, parallélogramme, trapèze)", ["quadrilatere", "parallelogramme", "trapeze", "trois-egaux"]]];
  C9.angtri = ["Troisième angle, isocèle, quadrilatère, triangle rectangle", "Angle au sommet, angle extérieur, nature d'un triangle", "Angles proportionnels, écarts, isocèle (épreuve)"];
  /* 07.12 (/contenu, vision par compétence : 9ES1.04 « propriétés de la médiatrice et de la bissectrice » n'avait qu'une forme ; les
     constructions restent au cahier) */
  const mediatrice = () => { if (R.rand() < 0.5) { const m = r6(R.int(31, 89) / 10), ab = r6(R.int(20, 60) / 10); if (ab >= 2 * m) return null; const v = r6(2 * m + ab);
      return Qv("Le point " + M("M") + " est sur la médiatrice du segment " + M("[AB]") + ". On sait que " + M("MA = " + D(m)) + " cm et " + M("AB = " + D(ab)) + " cm. Quel est le périmètre du triangle " + M("ABM") + " (en cm) ?", v,
        "Un point de la médiatrice est à égale distance de " + M("A") + " et de " + M("B") + " : " + M("MB = MA = " + D(m)) + " cm. Périmètre : " + M(D(m) + " + " + D(m) + " + " + D(ab) + " = " + D(v)) + " cm.",
        { ctx: "mediatrice-perimetre", fig: GF.medi(ab, m, { lAB: D(ab) + " cm", lMA: D(m) + " cm" }), guide: [GS(M("MB") + " (en cm) ?", m, M("MB = MA = " + D(m)) + " cm.")], traps: [TR(r6(m + ab / 2 + ab), "M est à égale distance de A et de B : MB = MA, pas la moitié de AB."), TR(r6(m + ab), "Le triangle a trois côtés : MA, MB et AB.")] }); }
    const h = R.int(14, 82); return Qv("La bissectrice d'un angle le partage en deux angles de " + M(h + "°") + ". Combien mesure l'angle de départ (en degrés) ?", 2 * h, "La bissectrice partage l'angle en deux angles ÉGAUX : l'angle mesure " + M("2 \\cdot " + h + "° = " + 2 * h + "°") + ".",
      { ctx: "bissectrice-inverse", fig: GF.bisect(2 * h, { l1: h + "°", l2: h + "°", lt: "?" }), guide: [GS("Combien d'angles de " + M(h + "°") + " forment l'angle de départ ?", 2, "Deux angles égaux."), GS("Angle de départ ?", 2 * h, M(2 * h + "°") + ".")], traps: [TR(h / 2, "La bissectrice donne la moitié : l'angle entier est le DOUBLE."), TR(180 - h, "Ce n'est pas le supplémentaire.")] }); };
  add("angtype", 1, [mediatrice, B("angtype", 1, /angle plat est partagé/, "plat"), B("angtype", 1, /angle droit est partagé/, "droit"), B("angtype", 2, /pizza/, "pizza"), B("angtype", 3, /sont aigus/, "aigus"), bissectrice(false)]);
  add("angtype", 2, [mediatrice, B("angtype", 2, /Quatre angles/, "tour-4"), B("angtype", 2, /Trois angles/, "tour-3"), B("angtype", 3, /sont obtus/, "obtus"), bissectrice(false), B("angtype", 1, /angle droit est partagé/, "droit")]);
  add("angtype", 3, [B("angtype", 3, /sont obtus/, "obtus"), B("angtype", 3, /droits ou plats/, "droits-plats"), B("angtype", 3, /sont aigus/, "aigus"), bissectrice(true), B("angtype", 1, /angle plat est partagé/, "plat"), B("angtype", 2, /Quatre angles/, "tour-4")]);
  T9.angtype = [["Types d'angles (aigu, droit, obtus, plat, rentrant)", ["aigus", "obtus", "droits-plats"]], ["Angles complémentaires, supplémentaires, autour d'un point", ["plat", "droit", "tour-4", "tour-3", "pizza"]], ["Bissectrice d'un angle, médiatrice", ["bissectrice", "bissectrice-inverse", "mediatrice-perimetre"]]];
  C9.angtype = ["Partager un angle droit ou plat, bissectrice, types", "Tour complet, angles obtus, bissectrice", "Classer des angles, bissectrices de deux angles adjacents"];
  add("quadri", 1, [proprietes, paraCote, B("quadri", 3, /Les diagonales d'un rectangle mesurent/, "diag-long")]);
  add("quadri", 2, [B("quadri", 2, /un angle est le/, "multiple"), B("quadri", 2, /de plus que son voisin/, "plus-de"), old("quadri", 3, ["rect-diag"]), paraCote, proprietes]);
  add("quadri", 3, [old("quadri", 3, ["rect-diag"]), old("quadri", 3, ["losange-diag"]), B("quadri", 2, /un angle est le/, "multiple"), B("quadri", 2, /de plus que son voisin/, "plus-de")]);
  T9.quadri = [["Angles d'un parallélogramme", ["multiple", "plus-de"]], ["Diagonales du rectangle et du losange", ["diag-long", "rect-diag", "losange-diag"]], ["Côtés et propriétés des quadrilatères particuliers", ["proprietes", "para-cote"]]];
  C9.quadri = ["Angle opposé ou voisin, côtés opposés, diagonales du rectangle, propriétés", "Angles voisins, diagonales du rectangle, propriétés", "Angles et diagonales du rectangle et du losange, angles voisins (épreuve)"];

  // ======================= Chapitre 4. Arithmétique (récitations : diviseurs communs, nombres premiers, PGDC et PPMC) =======================
  const gcd2 = (a, b) => (b ? gcd2(b, a % b) : a);
  const communs = () => { const g = pk([6, 8, 12, 18, 24]), a = g * pk([2, 3, 5]), b = g * pk([5, 7, 3]); if (gcd2(a, b) !== g || a === b) return null; let n = 0; for (let d = 1; d <= g; d++) if (g % d === 0) n++;
    return Qv("Combien de diviseurs communs les nombres " + M(a) + " et " + M(b) + " ont-ils ?", n, "Les diviseurs communs sont les diviseurs du PGDC " + M(g) + " : " + Array.from({ length: g }, (_, i) => i + 1).filter((d) => g % d === 0).join(", ") + ", soit " + M(n) + ".",
      { ctx: "communs", guide: [GS("PGDC de " + a + " et " + b + " ?", g, M(g) + "."), GS("Nombre de diviseurs de " + g + " ?", n, M(n) + ".")], traps: [TR(n - 1, "Compte aussi 1 et le PGDC lui-même."), TR(g, "C'est le plus grand diviseur commun ; on demande combien il y en a.")] }); };
  const bouquets = () => { const g = pk([6, 8, 9, 12, 15]), p = R.int(3, 9), q = R.int(2, 8); if (gcd2(p, q) !== 1 || p === q) return null; const a = g * p, b = g * q;
    return Qv("Un fleuriste a " + M(a) + " roses et " + M(b) + " tulipes. Il fait le plus grand nombre possible de bouquets identiques, sans reste. Combien de roses y a-t-il dans chaque bouquet ?", p, "Nombre de bouquets = PGDC(" + a + " ; " + b + ") = " + M(g) + " ; roses par bouquet : " + M(a + " : " + g + " = " + p) + ".",
      { ctx: "bouquets", guide: [GS("Nombre de bouquets (PGDC) ?", g, M(g) + "."), GS("Roses par bouquet ?", p, M(p) + ".")], traps: [TR(g, "C'est le nombre de bouquets."), TR(q, "C'est le nombre de tulipes par bouquet.")] }); };
  const lequelPremier = (gros) => () => { const P = gros ? [101, 103, 107, 109, 113, 127, 131, 137, 139] : [41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], N = gros ? [111, 117, 119, 121, 133, 143, 129, 141] : [49, 51, 57, 63, 69, 77, 81, 87, 91, 93], p = pk(P), ns = shf(N).slice(0, 3);
    const why = (n) => { for (let d = 2; d < n; d++) if (n % d === 0) return M(n + " = " + d + " \\cdot " + n / d) + " : pas premier."; return ""; };
    return QC("Lequel de ces nombres est premier ?", [[M(p), ""]].concat(ns.map((n) => [M(n), why(n)])), M(p) + " n'est divisible ni par 2, ni par 3, ni par 5, ni par 7" + (gros ? ", ni par 11" : "") + " : il est premier.", "lequel-premier"); };
  add("arith", 1, [B("arith", 1, /Détermine le PGDC/, "pgdc"), B("arith", 1, /Par quel nombre faut-il simplifier/, "simp-pgdc"), B("arith", 1, /plus grand nombre qui divise/, "grand-div"), B("arith", 2, /Détermine le PPMC/, "ppcm"), B("arith", 3, /paver/, "pavage")]);
  add("arith", 2, [B("arith", 2, /plus petit dénominateur commun/, "ppcm-denom"), B("arith", 2, /à la fois multiple/, "ppcm-multiple"), B("arith", 1, /plus grand nombre qui divise/, "grand-div"), B("arith", 3, /sachets/, "sachets"), B("arith", 3, /bus/, "bus")]);
  add("arith", 3, [B("arith", 3, /bus/, "bus"), B("arith", 3, /sachets/, "sachets"), B("arith", 3, /paver/, "pavage"), bouquets, B("arith", 2, /Détermine le PPMC/, "ppcm"), B("arith", 1, /Détermine le PGDC/, "pgdc")]);
  T9.arith = [["PGDC (plus grand diviseur commun)", ["pgdc", "simp-pgdc", "grand-div"]], ["PPMC (plus petit multiple commun)", ["ppcm", "ppcm-denom", "ppcm-multiple"]], ["Problèmes (sachets, bus, pavage, bouquets)", ["sachets", "bus", "pavage", "bouquets"]]];
  C9.arith = ["PGDC, simplifier, PPMC, pavage", "PPMC, dénominateur commun, sachets, bus", "Problèmes de PGDC et de PPMC (épreuve)"];
  add("multdiv", 1, [B("multdiv", 1, /plus petit multiple/, "mult-sup"), B("multdiv", 1, /e multiple de/, "nieme"), B("multdiv", 1, /plus grand multiple/, "mult-inf"), B("multdiv", 2, /plus grand diviseur/, "grand-div"), B("multdiv", 3, /Combien y a-t-il de multiples/, "compte-mult")]);
  add("multdiv", 2, [B("multdiv", 2, /Combien de diviseurs/, "nb-div"), B("multdiv", 2, /plus petit diviseur/, "petit-div"), B("multdiv", 2, /plus grand diviseur/, "grand-div"), communs, B("multdiv", 1, /plus petit multiple/, "mult-sup")]);
  add("multdiv", 3, [B("multdiv", 3, /Combien y a-t-il de multiples/, "compte-mult"), B("multdiv", 3, /multiples à la fois/, "compte-commun"), communs, B("multdiv", 2, /Combien de diviseurs/, "nb-div")]);
  T9.multdiv = [["Multiples d'un nombre", ["mult-sup", "nieme", "mult-inf"]], ["Diviseurs d'un nombre", ["nb-div", "petit-div", "grand-div"]], ["Compter des multiples, multiples communs", ["compte-mult", "compte-commun"]], ["Diviseurs communs", ["communs"]]];
  C9.multdiv = ["Multiples, plus grand diviseur, compter des multiples", "Diviseurs, diviseurs communs", "Multiples communs, nombre de diviseurs (épreuve)"];
  add("divcrit", 1, [old("divcrit", 1, ["lequel-3", "lequel-9"]), old("divcrit", 1, ["chiffre-9", "chiffre-3"]), old("divcrit", 2, ["compte-4", "compte-25"]), old("divcrit", 2, ["compte-6", "compte-15"])]);
  add("divcrit", 2, [old("divcrit", 2, ["chiffre-6"]), old("divcrit", 2, ["plus-petit-12", "plus-petit-45", "plus-petit-30", "plus-petit-18"]), old("divcrit", 2, ["compte-4", "compte-25"]), old("divcrit", 2, ["compte-15", "compte-6"])]);
  add("divcrit", 3, [old("divcrit", 3, ["compte-intervalle-18", "compte-intervalle-6", "compte-intervalle-15"]), old("divcrit", 3, ["chiffre-12"]), old("divcrit", 3, ["combien-chiffres-9", "combien-chiffres-3"]), old("divcrit", 2, ["compte-4", "compte-25"]), old("divcrit", 2, ["plus-petit-30", "plus-petit-45"])]);
  T9.divcrit = [["Critères de divisibilité (2, 3, 4, 5, 9, 10, 25)", ["lequel-3", "lequel-9", "compte-4", "compte-25"]], ["Chiffre manquant", ["chiffre-9", "chiffre-3", "chiffre-6", "chiffre-12", "combien-chiffres-9", "combien-chiffres-3"]], ["Combiner deux critères", ["plus-petit-12", "plus-petit-45", "plus-petit-30", "plus-petit-18", "compte-15", "compte-6", "compte-intervalle-18", "compte-intervalle-6", "compte-intervalle-15"]]];
  C9.divcrit = ["Critères de 2, 3, 5, 9, chiffre manquant", "Deux critères à la fois, divisibles par 4 ou 25", "Compter dans un intervalle, chiffre manquant (épreuve)"];
  add("premiers", 1, [B("premiers", 1, /Combien y a-t-il de nombres premiers/, "compte-premiers"), B("premiers", 1, /strictement supérieur/, "premier-sup"), B("premiers", 1, /strictement inférieur/, "premier-inf"), lequelPremier(false), B("premiers", 2, /plus petit facteur premier/, "petit-facteur"), B("premiers", 3, /Quel nombre a pour décomposition/, "recompose")]);
  add("premiers", 2, [B("premiers", 2, /plus grand facteur premier/, "grand-facteur"), B("premiers", 2, /exposant de/, "exposant"), B("premiers", 2, /plus petit facteur premier/, "petit-facteur"), lequelPremier(false), B("premiers", 3, /Quel nombre a pour décomposition/, "recompose")]);
  add("premiers", 3, [B("premiers", 3, /premiers différents/, "nb-distincts"), B("premiers", 3, /Combien de facteurs le produit/, "nb-facteurs"), B("premiers", 3, /Quel nombre a pour décomposition/, "recompose"), lequelPremier(true), B("premiers", 2, /exposant de/, "exposant")]);
  T9.premiers = [["Reconnaître un nombre premier", ["compte-premiers", "premier-sup", "premier-inf", "lequel-premier"]], ["Décomposer en produit de facteurs premiers", ["petit-facteur", "grand-facteur", "exposant", "nb-distincts", "nb-facteurs"]], ["Recomposer un nombre à partir de sa décomposition", ["recompose"]]];
  C9.premiers = ["Nombres premiers, plus petit facteur, recomposer", "Décomposer : plus grand facteur, exposant", "Décompositions complètes, grands nombres premiers"];

  // ======================= Chapitre 5. Aires et périmètres (sans disque : 10e) =======================
  const piquets = () => { const e = pk([2, 2.5, 3, 4]), L = e * R.int(5, 14), l = e * R.int(3, 9), P = 2 * (L + l), n = P / e; if (!Number.isInteger(n) || L === l) return null;
    return Qv("On clôture un enclos rectangulaire de " + M(D(L)) + " m sur " + M(D(l)) + " m. On plante un piquet à chaque coin, puis tous les " + M(D(e)) + " m. Combien faut-il de piquets ?", n, "Périmètre : " + M("2 \\cdot (" + D(L) + " + " + D(l) + ") = " + D(P)) + " m ; sur un tour fermé, autant de piquets que d'intervalles : " + M(D(P) + " : " + D(e) + " = " + n) + ".",
      { ctx: "piquets", guide: [GS("Périmètre (m) ?", P, M(D(P)) + " m."), GS("Nombre de piquets ?", n, M(n) + ".")], traps: [TR(n + 1, "Sur un tour fermé, le dernier piquet est le premier : autant de piquets que d'intervalles."), TR(r6(L * l / e), "On répartit les piquets sur le tour : utilise le périmètre.")] }); };
  const cadrePerim = () => { const a = R.int(10, 30), b = R.int(8, 24), c = pk([1.5, 2, 2.5, 3]); if (a === b) return null; const P = r6(2 * (a + 2 * c + b + 2 * c));
    return Qv("Une photo de " + M(a) + " cm sur " + M(b) + " cm est entourée d'un cadre de " + M(D(c)) + " cm de large tout autour. Quel est le périmètre extérieur du cadre (en cm) ?", P, "Dimensions extérieures : " + M(D(a + 2 * c)) + " cm sur " + M(D(b + 2 * c)) + " cm ; périmètre " + M("2 \\cdot (" + D(a + 2 * c) + " + " + D(b + 2 * c) + ") = " + D(P)) + " cm.",
      { ctx: "cadre-perim", guide: [GS("Longueur extérieure (cm) ?", a + 2 * c, M(D(a + 2 * c)) + " cm (le cadre de chaque côté)."), GS("Largeur extérieure (cm) ?", b + 2 * c, M(D(b + 2 * c)) + " cm."), GS("Périmètre (cm) ?", P, M(D(P)) + " cm.")], traps: [TR(r6(2 * (a + c + b + c)), "Le cadre s'ajoute des deux côtés."), TR(2 * (a + b), "C'est le périmètre de la photo.")] }); };
  const rectAireLong = () => { const l = pk([1.2, 1.5, 2.5, 0.8, 3]), L = pk([4, 6, 3.5, 5, 7]), e = pk([0.6, 0.8, 1]), A = r6(L * l), P = r6(2 * (L + l)), v = r6(P - e);
    return Qv("Un potager rectangulaire a une aire de " + M(D(A)) + " m² et une largeur de " + M(D(l)) + " m. On l'entoure d'une bordure en bois, sauf une entrée de " + M(D(e)) + " m. Quelle longueur de bordure faut-il (en m) ?", v, "Longueur : " + M(D(A) + " : " + D(l) + " = " + D(L)) + " m ; tour " + M("2 \\cdot (" + D(L) + " + " + D(l) + ") = " + D(P)) + " m ; sans l'entrée : " + M(D(P) + " - " + D(e) + " = " + D(v)) + " m.",
      { ctx: "rect-aire-long", guide: [GS("Longueur (m) ?", L, M(D(L)) + " m."), GS("Tour du potager (m) ?", P, M(D(P)) + " m."), GS("Bordure (m) ?", v, M(D(v)) + " m.")], traps: [TR(P, "L'entrée n'a pas de bordure : retire-la du tour."), TR(r6(L + l - e), "Le tour compte deux longueurs et deux largeurs."), TR(r6(2 * (A + l) - e), "L'aire n'est pas une longueur : trouve d'abord la longueur du potager.")] }); };
  const Lforme = () => { const a = R.int(8, 16), b = R.int(6, 12), c = R.int(2, a - 3), d = R.int(2, b - 3), A = a * b - c * d, P = 2 * (a + b), aire = R.rand() < 0.5;
    const W = 300, k = 200 / Math.max(a, b), X = (x) => 40 + x * k, Y = (y) => 20 + y * k, pts = [[0, 0], [a, 0], [a, b - d], [a - c, b - d], [a - c, b], [0, b]];
    const fig = '<svg class="fig" viewBox="0 0 ' + W + " " + (Y(b) + 30) + '" role="img" aria-label="figure en L" xmlns="http://www.w3.org/2000/svg"><polygon points="' + pts.map((p) => X(p[0]) + "," + Y(p[1])).join(" ") + '" class="f-line f-soft"/>'
      + '<text x="' + X(a / 2) + '" y="' + (Y(0) - 6) + '" class="f-txt" text-anchor="middle" font-size="13">' + a + " cm</text>"
      + '<text x="' + (X(0) - 6) + '" y="' + Y(b / 2) + '" class="f-txt" text-anchor="end" font-size="13">' + b + " cm</text>"
      + '<text x="' + X(a - c / 2) + '" y="' + (Y(b - d) + 16) + '" class="f-txt" text-anchor="middle" font-size="13">' + c + " cm</text>"
      + '<text x="' + (X(a - c) - 6) + '" y="' + Y(b - d / 2) + '" class="f-txt" text-anchor="end" font-size="13">' + d + " cm</text></svg>";
    return Qv("Cette figure est un rectangle de " + M(a) + " cm sur " + M(b) + " cm auquel on a retiré, dans un coin, un rectangle de " + M(c) + " cm sur " + M(d) + " cm. " + (aire ? "Quelle est son aire (en cm²)" : "Quel est son périmètre (en cm)") + " ?", aire ? A : P,
      aire ? M(a + " \\cdot " + b + " - " + c + " \\cdot " + d + " = " + (a * b) + " - " + c * d + " = " + A) + " cm²." : "Les deux marches remplacent le coin : le périmètre est celui du grand rectangle, " + M("2 \\cdot (" + a + " + " + b + ") = " + P) + " cm.",
      { ctx: "L-perim", fig, guide: aire ? [GS("Aire du grand rectangle ?", a * b, M(a * b) + " cm²."), GS("Aire retirée ?", c * d, M(c * d) + " cm²."), GS("Aire de la figure ?", A, M(A) + " cm².")] : [GS("Les côtés horizontaux mis bout à bout font ?", 2 * a, M(2 * a) + " cm."), GS("Les côtés verticaux ?", 2 * b, M(2 * b) + " cm."), GS("Périmètre ?", P, M(P) + " cm.")],
        traps: aire ? [TR(a * b + c * d, "On retire le petit rectangle."), TR(P, "C'est le périmètre.")] : [TR(P - 2 * (c + d), "Le périmètre ne diminue pas : les marches remplacent le coin."), TR(A, "C'est l'aire.")] }); };
  const boiteOuverte = () => { const a = R.int(20, 40), b = R.int(10, 25), h = R.int(8, 20); if (a === b) return null; const A = a * b + 2 * a * h + 2 * b * h;
    return Qv("Une boîte sans couvercle en forme de pavé mesure " + M(a) + " cm sur " + M(b) + " cm, avec " + M(h) + " cm de hauteur. Quelle aire de carton faut-il (en cm²) ?", A, "Fond : " + M(a + " \\cdot " + b + " = " + a * b) + " ; côtés : " + M("2 \\cdot " + a + " \\cdot " + h + " + 2 \\cdot " + b + " \\cdot " + h + " = " + (2 * a * h + 2 * b * h)) + " ; total " + M(D(A)) + " cm² (pas de couvercle).",
      { ctx: "boite-ouverte", guide: [GS("Aire du fond (cm²) ?", a * b, M(a * b) + " cm²."), GS("Aire des quatre côtés (cm²) ?", 2 * a * h + 2 * b * h, M(2 * a * h + 2 * b * h) + " cm²."), GS("Total (cm²) ?", A, M(D(A)) + " cm².")], traps: [TR(A + a * b, "Il n'y a pas de couvercle."), TR(a * b * h, "C'est le volume.")] }); };
  add("perim", 1, [B("perim", 2, /triangle isocèle a un périmètre/, "isocele"), B("perim", 2, /rectangle a un périmètre/, "rect-largeur"), old("perim", 2, ["erreur"]), B("perim", 3, /On colle/, "colle"), piquets]);
  add("perim", 2, [B("perim", 2, /rectangle a un périmètre/, "rect-largeur"), old("perim", 2, ["erreur"]), B("perim", 3, /Dans un coin/, "coin"), B("perim", 3, /On colle/, "colle"), cadrePerim]);
  add("perim", 3, [B("perim", 3, /encoche/, "encoche"), B("perim", 3, /Dans un coin/, "coin"), piquets, cadrePerim, B("perim", 2, /triangle isocèle a un périmètre/, "isocele")]);
  T9.perim = [["Périmètre d'un polygone (formules, côté manquant)", ["isocele", "rect-largeur", "erreur"]], ["Figures assemblées ou découpées", ["colle", "coin", "encoche"]], ["Problèmes (clôture, cadre)", ["piquets", "cadre-perim"]]];
  C9.perim = ["Côté manquant, erreur, carrés accolés, piquets", "Figures découpées, cadre d'une photo", "Encoches, coins, clôtures (épreuve)"];
  add("aire1", 1, [B("aire1", 2, /Calcule l'aire d'un triangle/, "tri-aire"), B("aire1", 2, /triangle est rectangle/, "tri-rect"), old("aire1", 2, ["erreur"]), B("aire1", 2, /a une aire de/, "tri-hauteur"), B("aire1", 3, /chambre/, "chambre")]);
  add("aire1", 2, [B("aire1", 2, /a une aire de/, "tri-hauteur"), B("aire1", 3, /carré a un périmètre/, "carre-perim"), B("aire1", 2, /triangle est rectangle/, "tri-rect"), B("aire1", 3, /chambre/, "chambre"), B("aire1", 3, / dm et /, "tri-unites")]);
  add("aire1", 3, [B("aire1", 3, /carré a un périmètre/, "carre-perim"), B("aire1", 3, /chambre/, "chambre"), B("aire1", 3, / dm et /, "tri-unites"), old("aire1", 2, ["erreur"]), rectAireLong]);
  T9.aire1 = [["Aire du triangle, du rectangle, du carré", ["tri-aire", "tri-rect", "erreur"]], ["Retrouver une longueur (hauteur, côté)", ["tri-hauteur", "carre-perim", "rect-aire-long"]], ["Problèmes et unités (parquet, cm et dm)", ["chambre", "tri-unites"]]];
  C9.aire1 = ["Aire d'un triangle, hauteur, parquet", "Hauteur, côté du carré, unités différentes", "Du périmètre à l'aire, de l'aire au périmètre (épreuve)"];
  add("aire2", 1, [B("aire2", 1, /Calcule l'aire d'un parallélogramme/, "para-aire"), B("aire2", 1, /parallélogramme a une aire/, "para-hauteur"), B("aire2", 2, /Calcule l'aire d'un losange/, "losange-aire"), B("aire2", 3, /Un triangle a une base/, "tri-piege")]);
  add("aire2", 2, [B("aire2", 2, /cerf-volant/, "cerf-volant"), B("aire2", 2, /Calcule l'aire d'un losange/, "losange-aire"), B("aire2", 2, /losange a une aire/, "losange-diag"), B("aire2", 1, /parallélogramme a une aire/, "para-hauteur"), B("aire2", 3, /côté oblique/, "para-oblique")]);
  add("aire2", 3, [B("aire2", 3, /côté oblique/, "para-oblique"), B("aire2", 3, /Un triangle a une base/, "tri-piege"), B("aire2", 3, /des côtés de/, "para-2h"), B("aire2", 2, /losange a une aire/, "losange-diag")]);
  T9.aire2 = [["Aire du parallélogramme (base · hauteur)", ["para-aire", "para-hauteur", "para-2h"]], ["Aire du losange et du cerf-volant (diagonales)", ["cerf-volant", "losange-aire", "losange-diag"]], ["Choisir la bonne hauteur (côté oblique)", ["tri-piege", "para-oblique"]]];
  C9.aire2 = ["Parallélogramme, losange, bonne hauteur", "Losange, cerf-volant, diagonale manquante", "Côté oblique, deux hauteurs (épreuve)"];
  add("aire3", 1, [B("aire3", 1, /accolé/, "accoles"), B("aire3", 1, /surmonté d'un triangle/, "maison"), B("aire3", 1, /lettre T/, "lettre-t"), B("aire3", 3, /bassin carré/, "pelouse-bassin"), B("aire3", 2, /trapèze rectangle/, "trapeze-decoupe")]);
  add("aire3", 2, [B("aire3", 2, /trapèze rectangle/, "trapeze-decoupe"), B("aire3", 2, /guirlande/, "fanions"), B("aire3", 2, /façade/, "facade"), B("aire3", 3, /cadre/, "cadre"), Lforme]);
  add("aire3", 3, [B("aire3", 3, /chemin/, "chemin"), B("aire3", 3, /cadre/, "cadre"), B("aire3", 3, /bassin carré/, "pelouse-bassin"), Lforme, B("aire3", 2, /façade/, "facade")]);
  T9.aire3 = [["Additionner des aires (figures accolées)", ["accoles", "maison", "lettre-t", "facade", "fanions"]], ["Soustraire des aires (trous, bordures, chemins)", ["cadre", "chemin", "pelouse-bassin"]], ["Découper une figure, aire et périmètre d'une même figure", ["trapeze-decoupe", "L-perim"]]];
  C9.aire3 = ["Figures accolées, pelouse et bassin, trapèze découpé", "Façades, fanions, cadres, figure en L", "Chemins, bordures, aire et périmètre (épreuve)"];

  // ======================= Chapitre 6. Nombres relatifs (repérage, addition et soustraction ; pas de × ni de :) =======================
  const valAbs = () => { const k = pk([1, 2]); if (k === 1) { const n = R.int(3, 12); return Qv("Combien de nombres entiers ont une valeur absolue strictement inférieure à " + M(n) + " ?", 2 * n - 1, "Ce sont les entiers de " + M(-(n - 1)) + " à " + M(n - 1) + " (zéro compris) : " + M((n - 1) + " + 1 + " + (n - 1) + " = " + (2 * n - 1)) + ".", { ctx: "val-abs", guide: [GS("Combien d'entiers positifs (non nuls) conviennent ?", n - 1, "De 1 à " + (n - 1) + "."), GS("En tout (négatifs, zéro, positifs) ?", 2 * n - 1, M(2 * n - 1) + ".")], traps: [TR(n - 1, "Compte aussi les négatifs et zéro."), TR(2 * n - 2, "N'oublie pas zéro."), TR(2 * n + 1, "Strictement inférieure : " + n + " et " + (-n) + " ne comptent pas.")] }); }
    const ns = shf([-R.int(2, 9), R.int(2, 9), -R.int(10, 19), R.int(10, 19)]); if (new Set(ns.map(Math.abs)).size < 4) return null; const big = ns.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a));
    return Qv("Parmi " + ns.map((x) => M(x)).join(" ; ") + ", quel nombre a la plus grande valeur absolue ?", big, "Valeurs absolues : " + ns.map((x) => M("|" + x + "| = " + Math.abs(x))).join(", ") + " : c'est " + M(big) + ".", { ctx: "val-abs", guide: [GS("La plus grande valeur absolue ?", Math.abs(big), M(Math.abs(big)) + "."), GS("Le nombre correspondant ?", big, M(big) + ".")], traps: [TR(Math.max(...ns), "C'est le plus grand nombre ; on compare les distances à zéro."), TR(Math.abs(big), "Donne le nombre lui-même, avec son signe.")] }); };
  const repereDist = () => { const x1 = R.int(-9, -1), x2 = R.int(1, 9), y = R.nz(-6, 6), vert = R.rand() < 0.5; const A = vert ? [y, x1] : [x1, y], Bp = vert ? [y, x2] : [x2, y];
    return Qv("Dans un repère, " + M("A(" + A[0] + " \\,;\\, " + A[1] + ")") + " et " + M("B(" + Bp[0] + " \\,;\\, " + Bp[1] + ")") + ". Quelle est la longueur du segment " + M("[AB]") + " (en unités) ?", x2 - x1, (vert ? "Même abscisse : on compare les ordonnées, " : "Même ordonnée : on compare les abscisses, ") + M(x2 + " - (" + x1 + ") = " + (x2 - x1)) + ".",
      { ctx: "repere-dist", guide: [GS("Écart entre " + M(x1) + " et " + M(x2) + " ?", x2 - x1, M(x2 + " - (" + x1 + ") = " + (x2 - x1)) + ".")], traps: [TR(x2 + x1, "Distance de " + x1 + " à 0, puis de 0 à " + x2 + " : on additionne les deux distances."), TR(Math.abs(x2 + x1), "De " + x1 + " à " + x2 + " : " + (-x1) + " + " + x2 + ".")] }); };
  const simplifiee = (n) => () => { const t = []; for (let i = 0; i < n; i++) t.push([i ? pk(["+", "-"]) : "", (R.rand() < 0.5 ? -1 : 1) * R.int(2, 19)]);
    const S_ = (v) => (v < 0 ? "(" + v + ")" : "(+" + v + ")"), w = t.map(([op, v]) => (op === "-" ? -v : v)), s = w.reduce((a, b) => a + b, 0), E = t.map(([op, v], i) => (i ? " " + op + " " : "") + S_(v)).join(""), Es = w.map((x, i) => (i ? (x < 0 ? " - " : " + ") : x < 0 ? "-" : "") + Math.abs(x)).join("");
    if (t.filter(([op, v]) => op === "-" && v < 0).length < 1 || Math.abs(s) < 2) return null;
    return Qv("Écris sans parenthèses (écriture simplifiée), puis calcule : " + M(E), s, "Soustraire, c'est ajouter l'opposé : " + M(E + " = " + Es) + " = " + M(s) + ".",
      { ctx: "simplifiee", guide: [GS("Somme des termes positifs de " + M(Es) + " ?", w.filter((x) => x > 0).reduce((a, b) => a + b, 0), M(w.filter((x) => x > 0).join(" + ") || "0") + "."), GS("Somme des termes négatifs ?", w.filter((x) => x < 0).reduce((a, b) => a + b, 0), M(w.filter((x) => x < 0).reduce((a, b) => a + b, 0)) + "."), GS("Résultat ?", s, M(s) + ".")],
        traps: [TR(t.reduce((a, [op, v]) => a + (op === "-" ? -Math.abs(v) : v), 0), "« − (−a) » devient « + a » : moins un négatif, c'est plus."), TR(-s, "Vérifie le signe : compare le total des positifs et celui des négatifs.")] }); };
  const sommeDec = (n) => () => { const S_ = (v) => (v < 0 ? "(" + D(v) + ")" : "(+" + D(v) + ")"), t = []; for (let i = 0; i < n; i++) t.push((R.rand() < 0.55 ? -1 : 1) * pk([0.5, 0.75, 1.25, 2.5, 3.5, 4.25, 1.8, 2.4, 0.6]));
    const s = r6(t.reduce((a, b) => a + b, 0)); if (Math.abs(s) < 0.1 || t.every((x) => x < 0) || t.every((x) => x > 0)) return null; const sp = r6(t.filter((x) => x > 0).reduce((a, b) => a + b, 0)), sn = r6(t.filter((x) => x < 0).reduce((a, b) => a + b, 0));
    return Qv("Calcule : " + M(t.map(S_).join(" + ")), s, "Positifs : " + M(D(sp)) + " ; négatifs : " + M(D(sn)) + " ; somme " + M(D(s)) + ".",
      { ctx: "somme-dec", guide: [GS("Somme des positifs ?", sp, M(D(sp)) + "."), GS("Somme des négatifs ?", sn, M(D(sn)) + "."), GS("Somme totale ?", s, M(D(s)) + ".")], traps: [TR(r6(sp - sn), "Les signes comptent : un négatif fait reculer."), TR(-s, "Vérifie le signe du résultat.")] }); };
  add("relrep", 1, [old("relrep", 1, ["v27-releves", "v27-voisin"]), B("relrep", 1, /plus grand de/, "plus-grand"), B("relrep", 1, /plus petit de/, "plus-petit"), old("relrep", 2, ["v27-rel-gauche"]), B("relrep", 3, /égale distance/, "milieu")]);
  add("relrep", 2, [old("relrep", 2, ["v27-rel-gauche"]), B("relrep", 2, /quelle est la distance/, "distance"), old("relrep", 2, ["v27-rel-alti"]), B("relrep", 2, /De combien de degrés/, "monte"), valAbs, old("relrep", 3, ["v27-rel-plongeurs"])]);
  add("relrep", 3, [B("relrep", 3, /égale distance/, "milieu"), old("relrep", 3, ["v27-rel-plongeurs", "v27-rel-tiers"]), B("relrep", 3, /Le milieu de/, "milieu-b"), repereDist, valAbs, old("relrep", 1, ["v27-entre"])]);
  T9.relrep = [["Comparer, ranger, valeur absolue", ["v27-releves", "v27-voisin", "plus-grand", "plus-petit", "v27-entre", "val-abs"]], ["Droite graduée et repère : déplacements, distances", ["v27-rel-gauche", "distance", "v27-rel-alti", "monte", "repere-dist"]], ["Milieu, partage d'un segment", ["milieu", "v27-rel-plongeurs", "v27-rel-tiers", "milieu-b"]]];
  C9.relrep = ["Comparer, ranger, entiers voisins, déplacements", "Distances, écarts, valeur absolue", "Milieux, partages, distances dans un repère (épreuve)"];
  add("reladd", 1, [old("reladd", 1, ["signes-contraires", "meme-signe"]), old("reladd", 1, ["droite"]), old("reladd", 1, ["compte", "ascenseur"]), old("reladd", 2, ["moins-positif", "moins-negatif"])]);
  add("reladd", 2, [old("reladd", 2, ["erreur"]), old("reladd", 2, ["moins-positif", "moins-negatif"]), old("reladd", 2, ["ecart-altitude", "ecart-temperature"]), old("reladd", 2, ["temperature", "plongeur"]), sommeDec(3), simplifiee(4)]);
  add("reladd", 3, [old("reladd", 3, ["opposes"]), old("reladd", 3, ["regrouper"]), old("reladd", 3, ["solde"]), simplifiee(5), sommeDec(4)]);
  T9.reladd = [["Additionner des relatifs (entiers, décimaux)", ["signes-contraires", "meme-signe", "droite", "somme-dec"]], ["Soustraire (ajouter l'opposé), écriture simplifiée", ["moins-positif", "moins-negatif", "erreur", "simplifiee", "regrouper", "opposes"]], ["Problèmes (comptes, altitudes, températures)", ["compte", "ascenseur", "ecart-altitude", "ecart-temperature", "temperature", "plongeur", "solde"]]];
  C9.reladd = ["Additionner, soustraire, comptes et ascenseurs", "Écarts, écriture simplifiée, décimaux", "Longues sommes, regrouper, soldes (épreuve)"];

  // ======================= Chapitre 7. 3D (cube, pavé, prisme droit ; la pyramide est en 10e) =======================
  const prismeInv = (dur) => () => { const n = R.int(3, dur ? 12 : 8), k = pk(dur ? ["aretes-faces", "sommets-aretes", "faces-sommets"] : ["aretes-faces", "faces-aretes"]), F = n + 2, A = 3 * n, S = 2 * n;
    const [g, gv, a, av] = k === "aretes-faces" ? ["arêtes", A, "faces", F] : k === "sommets-aretes" ? ["sommets", S, "arêtes", A] : k === "faces-sommets" ? ["faces", F, "sommets", S] : ["faces", F, "arêtes", A];
    return Qv("Un prisme droit a " + M(gv) + " " + g + ". Combien a-t-il de " + a + " ?", av, "Sa base a " + M(n) + " côtés (" + (g === "arêtes" ? M(gv + " : 3 = " + n) : g === "sommets" ? M(gv + " : 2 = " + n) : M(gv + " - 2 = " + n)) + ") : " + M(F) + " faces, " + M(A) + " arêtes, " + M(S) + " sommets.",
      { ctx: "prisme-inverse", guide: [GS("Combien de côtés a la base ?", n, M(n) + "."), GS("Nombre de " + a + " ?", av, M(av) + ".")], traps: [TR(n, "C'est le nombre de côtés de la base."), TR(a === "faces" ? n : a === "arêtes" ? 2 * n : 3 * n, "Faces : \\(n + 2\\) ; arêtes : \\(3n\\) ; sommets : \\(2n\\).")] }); };
  const filReste = () => { const c = pk([6, 7, 8, 9]), L = pk([1, 1.5, 2]), u = 12 * c, r = L * 100 - u; if (r <= 0) return null;
    return Qv("Avec un fil de fer de " + M(D(L)) + " m, on fabrique l'armature (les arêtes) d'un cube de " + M(c) + " cm d'arête. Quelle longueur de fil reste-t-il (en cm) ?", r, "Un cube a 12 arêtes : " + M("12 \\cdot " + c + " = " + u) + " cm ; " + M(D(L)) + " m = " + M(L * 100) + " cm ; il reste " + M(L * 100 + " - " + u + " = " + r) + " cm.",
      { ctx: "fil-reste", guide: [GS("Longueur des arêtes (cm) ?", u, M(u) + " cm (12 arêtes)."), GS("Reste (cm) ?", r, M(r) + " cm.")], traps: [TR(L * 100 - 6 * c, "Un cube a 12 arêtes (6 faces)."), TR(L * 100 - 8 * c, "Un cube a 12 arêtes (8 sommets).")] }); };
  add("volpave", 1, [B("volpave", 1, /volume d'un pavé/, "pave-vol"), B("volpave", 1, /volume d'un cube/, "cube-vol"), B("volpave", 1, /a un volume/, "pave-hauteur"), B("volpave", 2, /aire totale d'un cube/, "cube-aire")]);
  add("volpave", 2, [B("volpave", 2, /aire totale d'un cube/, "cube-aire"), B("volpave", 2, /aire totale d'un pavé/, "pave-aire"), B("volpave", 2, /Un cube a une aire totale/, "cube-arete"), B("volpave", 3, /carton/, "carton-L")]);
  add("volpave", 3, [B("volpave", 3, /carton/, "carton-L"), B("volpave", 3, /aquarium/, "aquarium-L"), B("volpave", 3, /récipient/, "recipient-hauteur"), boiteOuverte]);
  T9.volpave = [["Volume du cube et du pavé (cm³, litres)", ["pave-vol", "cube-vol", "carton-L", "aquarium-L"]], ["Aire totale (développement)", ["cube-aire", "pave-aire", "boite-ouverte"]], ["Retrouver une dimension", ["pave-hauteur", "cube-arete", "recipient-hauteur"]]];
  C9.volpave = ["Volume du cube et du pavé, hauteur, aire du cube", "Aires totales, arête du cube, carton en litres", "Contenance, hauteur d'eau, boîte sans couvercle (épreuve)"];
  /* 10.12 (/contenu, « Je sais… » de 9e : reconnaître le développement d'un cube, d'un pavé, d'un prisme, ligne hors référentiel
     extrait ; « dessiner » reste en classe) : développements de 6 carrés tirés au hasard et triés par PLIAGE simulé (foldCube :
     chaque carré reçoit la normale de la face du cube où il arrive ; valide = 6 normales distinctes), face opposée, pavé et prisme. */
  const foldCube = (cells) => { const K = (c) => c[0] + "," + c[1], idx = new Map(cells.map((c, i) => [K(c), i])), N = [], neg = (v) => v.map((x) => -x);
    N[0] = [0, 0, -1]; const st = [[0, [0, 0, -1], [1, 0, 0], [0, 1, 0]]];
    while (st.length) { const [i, n, e, s] = st.pop(), [x, y] = cells[i];
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = idx.get(K([x + dx, y + dy])); if (j === undefined || N[j]) continue;
        const nn = dx === 1 ? [e, neg(n), s] : dx === -1 ? [neg(e), n, s] : dy === 1 ? [s, e, neg(n)] : [neg(s), e, n];
        N[j] = nn[0]; st.push([j, nn[0], nn[1], nn[2]]); } }
    return N; };
  const cubeOk = (cells) => { const N = foldCube(cells); return N.filter(Boolean).length === 6 && new Set(N.map(String)).size === 6; };
  const hexo = () => { const c = [[0, 0]], has = (x, y) => c.some((p) => p[0] === x && p[1] === y);
    while (c.length < 6) { const [x, y] = pk(c), [dx, dy] = pk([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + dx, y + dy)) c.push([x + dx, y + dy]); }
    const mx = Math.min(...c.map((p) => p[0])), my = Math.min(...c.map((p) => p[1])), o = c.map((p) => [p[0] - mx, p[1] - my]);
    const w = Math.max(...o.map((p) => p[0])) + 1, h = Math.max(...o.map((p) => p[1])) + 1; if (w > 5 || h > 4) return null;
    return w >= h ? o : o.map((p) => [p[1], p[0]]); /* couché plutôt que debout */ };
  const netKey = (c) => c.map(String).sort().join(" ");
  const tireNets = (nOk, nNon) => { const ok = [], non = [], seen = new Set();
    for (let t = 0; t < 400 && (ok.length < nOk || non.length < nNon); t++) { const c = hexo(); if (!c || seen.has(netKey(c))) continue; seen.add(netKey(c));
      const v = cubeOk(c); if (v && ok.length < nOk) ok.push(c); else if (!v && non.length < nNon && !(Math.max(...c.map((p) => p[1])) === 1 && Math.max(...c.map((p) => p[0])) === 2)) non.push(c); /* pas le bloc 3 × 2 (trop évident) */ }
    return ok.length === nOk && non.length === nNon ? [ok, non] : null; };
  const patronLequel = () => { const r = tireNets(1, 2); if (!r) return null; const L = shf([[r[0][0], 1]].concat(r[1].map((c) => [c, 0]))), k = L.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv("Un seul de ces trois assemblages de 6 carrés est un développement (patron) du cube. Lequel ? Tape son numéro.", k,
      "On plie en pensée : avec l'assemblage (" + k + "), les 6 carrés recouvrent les 6 faces du cube sans se chevaucher. Avec les autres, deux carrés arrivent sur la même face (et une face reste ouverte).",
      { ctx: "patron-cube-lequel", fig: FIG.nets(L.map((x) => x[0])), guide: [GS("Plie chaque assemblage en pensée (un carré au sol, les autres se relèvent). Numéro de celui qui ferme le cube ?", k, "L'assemblage (" + k + ").")],
        traps: L.map((x, i) => (x[1] ? null : TR(i + 1, "En pliant l'assemblage (" + (i + 1) + "), deux carrés se superposent : une face du cube reste ouverte."))).filter(Boolean) }), { choix: 3 }); };
  const patronCombien = () => { const nOk = R.int(1, 3), r = tireNets(nOk, 4 - nOk); if (!r) return null; const L = shf(r[0].map((c) => [c, 1]).concat(r[1].map((c) => [c, 0])));
    return Object.assign(Qv("Parmi ces quatre assemblages de 6 carrés, combien sont des développements (patrons) du cube ?", nOk,
      "On plie chaque assemblage en pensée. Développements du cube, " + L.map((x, i) => (x[1] ? "(" + (i + 1) + ")" : "")).filter(Boolean).join(", ") + ", soit " + M(nOk) + " développement" + (nOk > 1 ? "s" : "") + ". Pour les autres, deux carrés arrivent sur la même face.",
      { ctx: "patron-cube-combien", fig: FIG.nets(L.map((x) => x[0])), guide: L.map((x, i) => GS("L'assemblage (" + (i + 1) + ") ferme-t-il le cube ? (1 oui, 0 non)", x[1], x[1] ? "Oui." : "Non : deux carrés se superposent.")).concat([GS("Combien de développements du cube ?", nOk, M(nOk) + ".")]),
        traps: [TR(4, "Six carrés ne suffisent pas : il faut qu'ils se replient sans se chevaucher."), TR(nOk === 1 ? 2 : nOk - 1, "Vérifie chaque assemblage en le pliant en pensée.")] }), { choix: 5, choix0: true }); };
  const patronOppose = (dur) => () => { let c = null, i = 0, j = 0, ligne = false;
    for (let t = 0; t < 80 && !c; t++) { const x = hexo(); if (!x || !cubeOk(x)) continue; const N = foldCube(x), a = R.int(0, 5), b = N.findIndex((v) => String(v) === String(N[a].map((z) => -z)));
      const mid = (p, q) => x.some((m) => m[0] === (p[0] + q[0]) / 2 && m[1] === (p[1] + q[1]) / 2), dl = (x[a][1] === x[b][1] && Math.abs(x[a][0] - x[b][0]) === 2) || (x[a][0] === x[b][0] && Math.abs(x[a][1] - x[b][1]) === 2);
      const l = dl && mid(x[a], x[b]); if (dur === l) continue; /* niveau 2 : opposées dans une même rangée ; niveau 3 : il faut plier */
      c = x; i = a; j = b; ligne = l; }
    if (!c) return null; const lab = shf([1, 2, 3, 4, 5, 6]);
    return Object.assign(Qv("On plie ce développement pour former un cube (un dé). Quelle face sera opposée à la face " + lab[i] + " ?", lab[j],
      ligne ? "Dans une rangée de carrés, deux carrés séparés par un seul carré deviennent des faces opposées : la face " + lab[j] + "." : "On plie en pensée en partant de la face " + lab[i] + " posée au sol : la face qui arrive au plafond est la face " + lab[j] + ".",
      { ctx: dur ? "patron-oppose-plier" : "patron-oppose", fig: FIG.netNum(c, lab), guide: [GS("Les faces qui touchent la face " + lab[i] + " par un côté ne peuvent pas lui être opposées. Combien y en a-t-il ?", c.filter((p, k) => Math.abs(p[0] - c[i][0]) + Math.abs(p[1] - c[i][1]) === 1).length, "Elles deviennent des faces voisines (côtés du cube), pas la face d'en face."), GS("Face opposée ?", lab[j], "La face " + lab[j] + ".")],
        traps: c.map((p, k) => (k !== i && k !== j && Math.abs(p[0] - c[i][0]) + Math.abs(p[1] - c[i][1]) === 1 ? TR(lab[k], "La face " + lab[k] + " touche la face " + lab[i] + " par un côté : elles sont voisines sur le cube.") : null)).filter(Boolean).slice(0, 2) }), { choix: 6 }); };
  const patronPave = () => { const k = pk([1, 2, 3]); let a = R.int(3, 9), b = R.int(2, 8), h = R.int(2, 7); if (k === 3) b = a; if (k !== 3 && new Set([a, b, h]).size < 3) return null;
    if (k === 3) { const v = 4; if (h === a) return null;
      return Qv("On dessine le développement d'un pavé de " + M(a + "\\ \\text{cm} \\times " + a + "\\ \\text{cm} \\times " + h + "\\ \\text{cm}") + ". Combien de ses rectangles mesurent " + M(a + "\\ \\text{cm}") + " sur " + M(h + "\\ \\text{cm}") + " ?", v,
        "Le pavé a 2 faces carrées (" + M(a + " \\times " + a) + ", en haut et en bas) et 4 faces latérales identiques de " + M(a + " \\times " + h) + ".",
        { ctx: "patron-pave-faces", guide: [GS("Combien de faces carrées (" + M(a + " \\times " + a) + ") ?", 2, "2 : le dessus et le dessous."), GS("Combien de faces " + M(a + " \\times " + h) + " ?", v, "Les 6 − 2 = 4 autres.")], traps: [TR(2, "Les faces vont par paires, mais ici le dessus et le dessous sont carrés : les faces latérales sont alors toutes pareilles."), TR(6, "Le dessus et le dessous sont des carrés de " + M(a + " \\times " + a) + ".")] }); }
    if (k === 2) { const A = 2 * (a * b + a * h + b * h);
      return Qv("Quelle est l'aire totale du développement d'un pavé de " + M(a + "\\ \\text{cm} \\times " + b + "\\ \\text{cm} \\times " + h + "\\ \\text{cm}") + " (en cm²) ?", A,
        "Le développement a 3 paires de rectangles : " + M("2 \\cdot " + a + " \\cdot " + b + " + 2 \\cdot " + a + " \\cdot " + h + " + 2 \\cdot " + b + " \\cdot " + h + " = " + A) + " cm².",
        { ctx: "patron-pave-aire", guide: [GS("Aires des trois rectangles différents : somme " + M(a + " \\cdot " + b + " + " + a + " \\cdot " + h + " + " + b + " \\cdot " + h) + " ?", A / 2, M(a * b + " + " + a * h + " + " + b * h + " = " + A / 2) + "."), GS("Chaque rectangle apparaît deux fois. Aire totale ?", A, M("2 \\cdot " + A / 2 + " = " + A) + " cm².")],
          traps: [TR(A / 2, "Il y a 6 faces : chaque rectangle apparaît DEUX fois."), TR(a * b * h, "C'est le volume du pavé, pas l'aire de son développement."), TR(6 * a * b, "Les faces ne sont pas toutes pareilles : 3 paires de rectangles différents.")] }); }
    return Qv("Le développement d'un pavé de " + M(a + "\\ \\text{cm} \\times " + b + "\\ \\text{cm} \\times " + h + "\\ \\text{cm}") + " est formé de 6 rectangles. Combien de rectangles différents (de dimensions différentes) contient-il ?", 3,
      "Les faces vont par paires opposées identiques : " + M(a + " \\times " + b) + ", " + M(a + " \\times " + h) + " et " + M(b + " \\times " + h) + ", soit 3 rectangles différents, chacun 2 fois.",
      { ctx: "patron-pave-paires", guide: [GS("Combien de fois apparaît le rectangle " + M(a + " \\times " + b) + " ?", 2, "2 fois : le dessus et le dessous."), GS("Rectangles différents ?", 3, "6 : 2 = 3.")], traps: [TR(6, "Les faces opposées sont identiques : elles vont par paires."), TR(2, "Trois paires : " + M(a + " \\times " + b) + ", " + M(a + " \\times " + h) + ", " + M(b + " \\times " + h) + ".")] }); };
  const patronPrisme = () => { const [nm, n] = pk([["triangles", 3], ["pentagones", 5], ["hexagones", 6], ["octogones", 8], ["trapèzes", 4]]), tout = R.rand() < 0.5;
    return Qv("Le développement d'un prisme droit dont les bases sont des " + nm + " comporte deux " + nm + (tout ? ". Combien de faces (polygones) compte-t-il en tout ?" : " et combien de rectangles ?"), tout ? n + 2 : n,
      "Chaque côté de la base donne un rectangle (face latérale) : " + M(n) + " rectangles" + (tout ? ", plus les 2 bases, soit " + M(n + " + 2 = " + (n + 2)) + " faces." : "."),
      { ctx: "patron-prisme", guide: [GS("Combien de côtés a la base ?", n, M(n) + "."), GS(tout ? "Rectangles + 2 bases ?" : "Rectangles ?", tout ? n + 2 : n, tout ? M(n + 2) + " faces." : "Un par côté : " + M(n) + ".")],
        traps: [TR(tout ? n : n + 2, tout ? "N'oublie pas les 2 bases." : "Les 2 bases ne sont pas des rectangles."), TR(2 * n, "Un seul rectangle par côté de la base.")] }); };
  add("solides", 1, [B("solides", 2, /a pour base un polygone/, "prisme-aretes"), B("solides", 1, /longueur totale de ses arêtes/, "cube-fil"), prismeInv(false), B("solides", 3, /fil de fer/, "fil-pave"), () => pk2([patronLequel, patronPave, patronPrisme])()]);
  add("solides", 2, [B("solides", 2, /a pour base un polygone/, "prisme-aretes"), B("solides", 3, /pour bases deux polygones/, "prisme-aretes2"), B("solides", 3, /fil de fer/, "fil-pave"), prismeInv(false), () => pk2([patronOppose(false), patronPave, patronLequel])()]);
  add("solides", 3, [B("solides", 3, /possède .* faces/, "prisme-sommets"), prismeInv(true), B("solides", 3, /fil de fer/, "fil-pave"), filReste, B("solides", 3, /pour bases deux polygones/, "prisme-aretes2"), () => pk2([patronOppose(true), patronCombien])()]);
  T9.solides = [["Faces, arêtes, sommets d'un prisme droit", ["prisme-aretes", "prisme-aretes2", "prisme-sommets"]], ["Retrouver la base (problème inverse)", ["prisme-inverse"]], ["Longueur des arêtes (fil de fer)", ["cube-fil", "fil-pave", "fil-reste"]], ["Développements : cube, pavé, prisme", ["patron-cube-lequel", "patron-cube-combien", "patron-oppose", "patron-oppose-plier", "patron-pave-faces", "patron-pave-aire", "patron-pave-paires", "patron-prisme"]]];
  C9.solides = ["Arêtes d'un prisme, fil de fer, problème inverse, quel développement du cube ?", "Prismes, armature d'un pavé, face opposée d'un dé, développement d'un pavé", "Problèmes inverses, fil restant, plier un développement (épreuve)"];

  // ======================= Chapitre 8. Écriture fractionnaire dans Q+ (pas de fractions négatives ni de × / : de fractions : 10e) =======================
  const approxF = (dur) => () => { const d = pk(dur ? [7, 11, 13, 9, 6] : [3, 6, 7, 9]), n = R.int(1, 2 * d); if (n % d === 0 || gcd2(n, d) !== 1) return null; const p = dur ? 2 : 1, e = 10 ** p, v = r6(Math.round(n / d * e) / e);
    return Qv("Donne une approximation " + (dur ? "au centième" : "au dixième") + " de " + M("\\frac{" + n + "}{" + d + "}") + ".", v, M(n + " : " + d + " = " + D(r6(Math.floor(n / d * 1e4) / 1e4)) + "\\ldots") + " ; arrondi " + (dur ? "au centième" : "au dixième") + " : " + M(D(v)) + ".",
      { ctx: "approx", guide: [GS("Divise : " + M(n + " : " + d) + " (au millième, sans arrondir) ?", r6(Math.floor(n / d * 1000) / 1000), M(D(r6(Math.floor(n / d * 1000) / 1000))) + "…"), GS("Arrondi ?", v, M(D(v)) + ".")], traps: [TR(r6(Math.floor(n / d * e) / e), "Regarde le chiffre suivant : 5 ou plus, on arrondit au-dessus."), TR(r6(Math.round(d / n * e) / e), "C'est " + n + " divisé par " + d + ", pas l'inverse.")] }); };
  const egalesF = () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7], [5, 6], [3, 8]]), k = R.int(3, 9), j = R.int(2, 6); if (k === j) return null;
    return QC("Laquelle de ces fractions est égale à " + M("\\frac{" + a * k + "}{" + b * k + "}") + " ?", [[M("\\frac{" + a * j + "}{" + b * j + "}"), ""], [M("\\frac{" + (a * j + 1) + "}{" + (b * j + 1) + "}"), "Ajouter le même nombre en haut et en bas ne donne pas une fraction égale."], [M("\\frac{" + b * j + "}{" + a * j + "}"), "Numérateur et dénominateur sont inversés."], [M("\\frac{" + (a + k) + "}{" + (b + k) + "}"), "On amplifie en multipliant, pas en ajoutant."]],
      M("\\frac{" + a * k + "}{" + b * k + "} = \\frac{" + a + "}{" + b + "} = \\frac{" + a * j + "}{" + b * j + "}") + " (simplifier par " + k + ", puis amplifier par " + j + ").", "egales", false, [GS("Simplifie " + M("\\frac{" + a * k + "}{" + b * k + "}") + " : son numérateur irréductible ?", a, M("\\frac{" + a + "}{" + b + "}") + ".")]); };
  const pctDe = (dur) => () => { const p = pk(dur ? [15, 12, 35, 7.5, 2.5] : [10, 20, 25, 50, 75]), x = dur ? pk([0.2, 30, 48, 120, 2.4]) : R.int(2, 30) * 4, v = r6(p * x / 100); if (String(v).split(".")[1] && String(v).split(".")[1].length > 3) return null;
    return Qv("Calcule " + M(D(p) + "\\,\\%") + " de " + M(D(x)) + ".", v, M(D(p) + "\\,\\% = \\frac{" + D(p) + "}{100}") + " : " + M(D(x) + " \\cdot " + D(p) + " : 100 = " + D(v)) + ".",
      { ctx: "pct-de", guide: [GS(M(D(p) + "\\,\\%") + " en nombre décimal ?", r6(p / 100), M(D(r6(p / 100)))), GS("Résultat ?", v, M(D(v)) + ".")], traps: [TR(r6(p * x / 10), D(p) + " % = " + D(p) + " centièmes : divise par 100."), TR(r6(x - v), "C'est ce qui reste ; on demande le pourcentage.")] }); };
  add("fracadd", 1, [old("fracadd", 1, ["meme", "multiple"]), old("fracadd", 1, ["entier"]), old("fracadd", 1, ["fete", "reservoir", "trajet"]), old("fracadd", 2, ["ppcm"])]);
  add("fracadd", 2, [old("fracadd", 2, ["trois"]), old("fracadd", 2, ["erreur"]), old("fracadd", 2, ["ppcm"]), old("fracadd", 2, ["jardin", "budget", "pied"]), old("fracadd", 3, ["manquant"]), old("fracadd", 3, ["entier-moins"])]);
  add("fracadd", 3, [old("fracadd", 3, ["trois-pos"], null, (q) => q.spec.value > 0), old("fracadd", 3, ["entier-moins"]), old("fracadd", 3, ["manquant"]), old("fracadd", 2, ["jardin", "budget", "pied"])]);
  T9.fracadd = [["Avec un entier, même dénominateur ou multiple", ["meme", "multiple", "entier", "entier-moins"]], ["Dénominateur commun (PPMC)", ["ppcm", "trois", "trois-pos", "erreur"]], ["Problèmes, fraction manquante", ["fete", "reservoir", "trajet", "jardin", "budget", "pied", "manquant"]]];
  C9.fracadd = ["Même dénominateur, multiple, entier, problèmes", "Dénominateur commun, trois fractions, erreur", "Entier moins deux fractions, fraction manquante (épreuve)"];
  /* 10.12 (/contenu, « Je sais… » de 9e : représenter une fraction (dessin, droite graduée), 9NO6.01, sans question) :
     lire la fraction coloriée d'une bande, d'un quadrillage, d'un disque ; lire un point d'une droite graduée ; placer une
     fraction (combien de graduations) ; retrouver l'unité ; quel point représente une fraction équivalente. Figures sans la
     réponse (FIG.fracArea, FIG.fracLine). Étalons : MER 9e (fractions, droite graduée), TI de 9e. */
  const FR = (n, d) => M("\\frac{" + n + "}{" + d + "}");
  const pk2 = (a) => { R.rand(); R.rand(); return pk(a); }; /* tirage décorrélé du choix de la forme (sinon la même sous-forme revient) */
  const reprFig = (lv) => () => { const kind = lv === 1 ? pk(["bar", "disk", "bar"]) : pk(["grid", "disk", "grid"]);
    let d, r = 1; if (kind === "bar") d = R.int(3, 10); else if (kind === "disk") d = pk(lv === 1 ? [3, 4, 5, 6, 8] : [6, 8, 10, 12]); else { r = pk([2, 3]); d = r * R.int(3, 5); }
    const n = R.int(lv > 1 ? 2 : 1, d - 1); if (2 * n === d && lv > 1) return null;
    const idx = lv === 1 && kind !== "grid" ? [...Array(n).keys()] : shf([...Array(d).keys()]).slice(0, n);
    const nom = kind === "disk" ? "Le disque est découpé en parts égales." : kind === "grid" ? "Le rectangle est découpé en carrés égaux, dont certains sont coloriés (pas forcément côte à côte)." : "La bande est découpée en parts égales.";
    return Qv(nom + " Quelle fraction de la figure est coloriée ? (Réponds par une fraction, par exemple 2/7.)", n / d,
      "On compte les parts, " + n + " coloriée" + (n > 1 ? "s" : "") + " sur " + d + " en tout. La partie coloriée représente " + FR(n, d) + " de la figure" + (gcd2(n, d) > 1 ? " (" + M("= \\frac{" + n / gcd2(n, d) + "}{" + d / gcd2(n, d) + "}") + ")" : "") + ".",
      { ctx: lv === 1 ? "repr-figure" : "repr-quadrillage", fig: FIG.fracArea(kind, d, idx, { r }), guide: [GS("Combien de parts égales en tout ?", d, "C'est le dénominateur, " + M(d) + "."), GS("Combien de parts coloriées ?", n, "C'est le numérateur, " + M(n) + "."), GS("Fraction coloriée ?", n / d, FR(n, d) + ".")],
        traps: [TR(n / (d - n), "Tu as divisé par le nombre de parts non coloriées : on divise par le nombre de parts EN TOUT."), TR((d - n) / d, "C'est la partie NON coloriée."), TR(d / n, "Le numérateur compte les parts coloriées, le dénominateur toutes les parts.")] }); };
  const reprDroite = (u) => () => { const d = pk(u === 1 ? [3, 4, 5, 6, 8] : [2, 3, 4, 5]), n = R.int(1, u * d - 1); if (n % d === 0) return null;
    return Qv("Sur cette droite graduée, quelle fraction correspond au point " + M("A") + " ? (Réponds par une fraction" + (u > 1 ? " ; elle peut être plus grande que 1" : "") + ".)", n / d,
      "L'unité (de 0 à 1) est partagée en " + d + " parts égales : chaque petite graduation vaut " + FR(1, d) + ". Le point " + M("A") + " est à " + n + " graduations de 0, donc il correspond à " + FR(n, d) + (n > d ? " " + M("= " + Math.floor(n / d) + " + \\frac{" + (n % d) + "}{" + d + "}") : "") + ".",
      { ctx: u === 1 ? "repr-droite" : "repr-droite-2", fig: FIG.fracLine(u, d, [[n / d, "A"]]), guide: [GS("En combien de parts égales l'unité (de 0 à 1) est-elle partagée ?", d, "En " + M(d) + " parts, donc une graduation vaut " + FR(1, d) + "."), GS("Combien de graduations de 0 jusqu'à " + M("A") + " ?", n, M(n) + "."), GS("Fraction ?", n / d, FR(n, d) + ".")],
        traps: [TR(n / (u * d), "Le dénominateur est le nombre de parts dans UNE unité (de 0 à 1), pas sur toute la droite."), TR(n / (d + 1), "Tu as compté les traits : on compte les intervalles entre les graduations, dans une unité."), TR((n - 1) / d, "Compte les graduations à partir de 0.")] }); };
  const reprPlacer = (dur) => () => { const b = pk(dur ? [2, 3, 4] : [3, 4, 2]), m = dur ? pk([2, 3]) : 1, d = b * m, a = R.int(1, 2 * b - 1); if (a % b === 0 || gcd2(a, b) !== 1) return null; const v = a * m;
    return Qv("La droite est graduée de 0 à 2, avec " + d + " graduations par unité. En partant de 0, de combien de petites graduations faut-il avancer pour placer " + FR(a, b) + " ?", v,
      "Une graduation vaut " + FR(1, d) + ". " + (m > 1 ? FR(a, b) + " " + M("= \\frac{" + a * m + "}{" + d + "}") + " (on amplifie par " + m + ")" : FR(a, b) + " = " + a + " fois " + FR(1, b)) + ", donc il faut avancer de " + M(v) + " graduations.",
      { ctx: dur ? "repr-placer-equiv" : "repr-placer", shownOk: m === 1, fig: FIG.fracLine(2, d, []), guide: (m > 1 ? [GS("Par quel nombre amplifier " + FR(a, b) + " pour avoir le dénominateur " + d + " ?", m, M(d + " : " + b + " = " + m) + ".")] : []).concat([GS("Nombre de graduations ?", v, M(v) + ".")]),
        traps: [TR(m > 1 ? a : NaN, m > 1 ? "Une graduation vaut " + FR(1, d) + ", pas " + FR(1, b) + " : amplifie d'abord la fraction." : "Une graduation vaut " + FR(1, d) + "."), TR(b * m === v ? NaN : b, "Le dénominateur donne la taille des parts ; c'est le numérateur (après amplification) qui compte les graduations."), TR(a + d, "On part de 0, pas de 1.")] }); };
  const reprUnite = () => { const [a, b] = pk([[2, 3], [3, 4], [3, 5], [2, 5], [4, 5], [5, 6], [3, 8], [5, 4], [3, 2], [7, 4]]), m = R.int(1, 3), k = a * m, v = b * m; if (k === v || k > 12) return null;
    return Qv("La bande ci-dessous, formée de " + M(k) + " carreaux, représente " + FR(a, b) + " d'une tablette de chocolat. Combien de carreaux compte la tablette entière ?", v,
      FR(a, b) + " de la tablette = " + k + " carreaux, donc " + FR(1, b) + " = " + M(k + " : " + a + " = " + m) + " carreau" + (m > 1 ? "x" : "") + ", et la tablette entière (" + FR(b, b) + ") = " + M(b + " \\cdot " + m + " = " + v) + " carreaux.",
      { ctx: "repr-unite", fig: FIG.fracArea("bar", k, [...Array(k).keys()]), guide: [GS("Combien de carreaux pour " + FR(1, b) + " de la tablette ?", m, M(k + " : " + a + " = " + m) + "."), GS("Combien pour la tablette entière (" + FR(b, b) + ") ?", v, M(b + " \\cdot " + m + " = " + v) + ".")],
        traps: [TR((k * a) / b, "La bande est une PARTIE (" + FR(a, b) + ") de la tablette : on cherche le tout, il faut " + (a < b ? "plus" : "moins") + " de carreaux."), TR(k + b, "On ne fait pas une addition : on cherche d'abord la valeur de " + FR(1, b) + "."), TR(k * b, "D'abord " + FR(1, b) + " : divise par " + a + ", puis multiplie par " + b + ".")] }); };
  const reprQuel = () => { const d = pk([6, 8, 10, 12]), divs = [2, 3, 4, 5, 6].filter((q) => d % q === 0 && q < d), q = pk(divs), p = R.int(1, 2 * q - 1); if (p % q === 0 || gcd2(p, q) !== 1) return null;
    const v = (p * d) / q, others = []; /* piège classique : p graduations (numérateur sans amplifier), puis des points écartés d'au moins 2 graduations */
    const libre = (k) => k > 0 && k < 2 * d && k % d && [v].concat(others).every((x) => Math.abs(x - k) >= 2);
    if (libre(p)) others.push(p); for (const k of shf([...Array(2 * d).keys()])) { if (others.length >= 2) break; if (libre(k)) others.push(k); } if (others.length < 2) return null;
    const pos = shf([v].concat(others)), lab = ["A", "B", "C"], good = pos.indexOf(v);
    return Object.assign(Qv("Quel point représente la fraction " + FR(p, q) + " ? Tape 1 pour " + M("A") + ", 2 pour " + M("B") + ", 3 pour " + M("C") + ".", good + 1,
      "Chaque graduation vaut " + FR(1, d) + " ; " + FR(p, q) + " " + M("= \\frac{" + v + "}{" + d + "}") + ", donc il faut " + v + " graduations depuis 0, c'est le point " + M(lab[good]) + ".",
      { ctx: "repr-quel-point", shownOk: true, fig: FIG.fracLine(2, d, pos.map((x, i) => [x / d, lab[i]])), guide: [GS("Écris " + FR(p, q) + " avec le dénominateur " + d + " : numérateur ?", v, M("\\frac{" + p + "}{" + q + "} = \\frac{" + v + "}{" + d + "}") + "."), GS("Numéro du point (1 = A, 2 = B, 3 = C) ?", good + 1, M(lab[good]) + ".")],
        traps: pos.map((x, i) => (i === good ? null : TR(i + 1, "Le point " + M(lab[i]) + " est à " + x + " graduations, soit " + M("\\frac{" + x + "}{" + d + "}") + "."))).filter(Boolean) }), { choix: 3 }); };
  add("fracrep", 1, [B("fracrep", 1, /ordre croissant/, "ranger"), B("fracrep", 1, /de ces deux fractions/, "compare-meme"), B("fracrep", 2, /plus proche de 1/, "proche-un"), B("fracrep", 3, /comprise entre deux entiers/, "encadrer"), () => pk2([reprFig(1), reprDroite(1)])()]);
  add("fracrep", 2, [B("fracrep", 2, /de ces deux fractions/, "compare"), B("fracrep", 2, /plus proche de 1/, "proche-un"), B("fracrep", 3, /comprise entre deux entiers/, "encadrer"), approxF(false), B("fracrep", 1, /ordre croissant/, "ranger"), () => pk2([reprFig(2), reprDroite(2), reprPlacer(false)])()]);
  add("fracrep", 3, [B("fracrep", 3, /comprise entre deux entiers/, "encadrer"), B("fracrep", 3, /Combien de nombres entiers/, "compter"), approxF(true), B("fracrep", 2, /de ces deux fractions/, "compare"), B("fracrep", 2, /plus proche de 1/, "proche-un"), () => pk2([reprUnite, reprQuel, reprPlacer(true)])()]);
  T9.fracrep = [["Représenter une fraction (figure, droite graduée)", ["repr-figure", "repr-quadrillage", "repr-droite", "repr-droite-2", "repr-placer", "repr-placer-equiv", "repr-unite", "repr-quel-point"]], ["Comparer deux fractions", ["compare-meme", "compare"]], ["Ranger, proche de 1", ["ranger", "proche-un"]], ["Encadrer, donner une approximation", ["encadrer", "compter", "approx"]]];
  C9.fracrep = ["Lire une fraction (figure, droite graduée) ; comparer, ranger, encadrer", "Quadrillage, droite jusqu'à 2, placer une fraction ; dénominateurs différents, approximation au dixième", "Retrouver l'unité, point d'une fraction équivalente ; entiers compris entre deux fractions, approximation au centième"];
  add("fracsimp", 1, [B("fracsimp", 1, /amplifié/, "amplif"), B("fracsimp", 1, /Complète/, "complete"), B("fracsimp", 2, /Par quel nombre faut-il simplifier/, "simp-par"), egalesF]);
  add("fracsimp", 2, [B("fracsimp", 1, /Complète/, "complete"), B("fracsimp", 2, /Rends la fraction/, "irr-den"), B("fracsimp", 2, /Par quel nombre faut-il simplifier/, "simp-par"), egalesF, B("fracsimp", 3, /^Écris .*fraction irréductible/, "dec-frac")]);
  add("fracsimp", 3, [B("fracsimp", 3, /Rends la fraction/, "irr-grand"), B("fracsimp", 3, /^Écris .*fraction irréductible/, "dec-frac"), egalesF, B("fracsimp", 1, /Complète/, "complete")]);
  T9.fracsimp = [["Amplifier", ["amplif", "complete"]], ["Simplifier (fraction irréductible)", ["simp-par", "irr-den", "irr-grand"]], ["Fractions égales, décimal → fraction", ["egales", "dec-frac"]]];
  C9.fracsimp = ["Amplifier, compléter, simplifier, fractions égales", "Fraction irréductible, décimal en fraction", "Grandes fractions à rendre irréductibles (épreuve)"];
  add("fracconv", 1, [old("fracconv", 1, ["f2d", "d2f"]), old("fracconv", 1, ["p2d"]), old("fracconv", 1, ["test", "sport", "billes"]), old("fracconv", 2, ["compare"])]);
  add("fracconv", 2, [old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["per1"]), old("fracconv", 2, ["compare"]), old("fracconv", 1, ["d2f"]), pctDe(false)]);
  add("fracconv", 3, [pctDe(true), old("fracconv", 2, ["compare"]), old("fracconv", 2, ["f2p"]), old("fracconv", 2, ["per1"])]);
  T9.fracconv = [["Fraction ↔ nombre décimal (périodiques compris)", ["f2d", "d2f", "per1"]], ["Pourcentage ↔ fraction ou décimal", ["p2d", "p2f", "f2p"]], ["Comparer, pourcentage d'une quantité", ["compare", "test", "sport", "billes", "pct-de"]]];
  C9.fracconv = ["Fraction, décimal, pourcentage d'un effectif", "Pourcentages ↔ fractions, tiers et neuvièmes, % d'un nombre", "% d'un décimal, comparer trois écritures (épreuve)"];
  /* 07.12 (/contenu, vision par compétence : 9NO6.06 « convertir un nombre périodique en fraction » n'avait que 2 formes) */
  const perQcm2 = () => null; /* 16.12 nuit : per-qcm (période de deux chiffres, 10e LS) retiré de la 9e */
  add("fracper", 1, [B("fracper", 1, /répète le groupe/, "rang-groupe"), B("fracper", 1, /Dans l'écriture décimale de .*chiffre après/, "rang-frac"), B("fracper", 2, /Combien de chiffres contient la période/, "periode-long"), B("fracper", 3, /^(?!.*seul le).*sous forme de fraction/, "per-entier")]);
  add("fracper", 2, [B("fracper", 2, /Combien de chiffres contient la période/, "periode-long"), B("fracper", 2, /\+/, "somme-neuviemes"), B("fracper", 2, /groupe de deux chiffres/, "groupe-deux"), B("fracper", 1, /Dans l'écriture décimale de .*chiffre après/, "rang-frac"), B("fracper", 3, /^(?!.*seul le).*sous forme de fraction/, "per-entier"), B("fracper", 1, /répète le groupe/, "rang-groupe")]);
  add("fracper", 3, [perQcm2, B("fracper", 3, /^(?!.*seul le).*sous forme de fraction/, "per-entier"), B("fracper", 2, /\+/, "somme-neuviemes"), B("fracper", 2, /groupe de deux chiffres/, "groupe-deux"), B("fracper", 1, /répète le groupe/, "rang-groupe")]);
  T9.fracper = [["Écriture décimale d'une fraction (période)", ["rang-frac", "periode-long", "groupe-deux"]], ["Chiffre d'un rang donné", ["rang-groupe"]], ["Nombre périodique → fraction (tiers, neuvièmes)", ["per-entier", "somme-neuviemes"]]];
  C9.fracper = ["Période, chiffre d'un rang, tiers et neuvièmes", "Longueur de la période, sommes de neuvièmes", "Périodiques en fractions (épreuve)"];
  add("fractout", 1, [B("fractout", 1, /^Calcule les/, "de-nombre"), B("fractout", 1, /trajet/, "trajet"), B("fractout", 1, /minutes/, "minutes")]);
  add("fractout", 2, [B("fractout", 2, /réservoir/, "reservoir-reste"), B("fractout", 2, /classe/, "garcons"), old("fractout", 2, ["erreur"]), B("fractout", 2, /gâteau/, "gateau"), B("fractout", 3, /dépensé/, "argent"), B("fractout", 1, /trajet/, "trajet")]);
  add("fractout", 3, [B("fractout", 3, /d'un nombre valent/, "nombre"), B("fractout", 3, /dépensé/, "argent"), B("fractout", 3, /rempli aux/, "capacite"), B("fractout", 2, /classe/, "garcons")]);
  T9.fractout = [["Fraction d'une quantité", ["de-nombre", "trajet", "minutes"]], ["Ce qui reste", ["gateau", "reservoir-reste", "garcons", "erreur"]], ["Retrouver le tout", ["nombre", "argent", "capacite"]]];
  C9.fractout = ["Fraction d'un nombre, d'un trajet, d'une heure ; ce qui reste ; le tout à partir d'un quart", "Ce qui reste (gâteau, réservoir, classe)", "Retrouver le tout (épreuve)"];

  // ======================= Chapitre 9. Proportionnalité (quatrième proportionnelle, taux de change, agrandissement) =======================
  /* 16.12 (/contenu difficulté 9e) : l'élève teste lui-même une proposition (qui n'est pas la réponse) avant de choisir */
  const recoTest = (x) => GS("Teste une proposition : dans « " + x[0].charAt(0).toLowerCase() + x[0].slice(1) + " », si l'une des grandeurs double, l'autre double-t-elle ? Tape 1 pour « oui », 2 pour « non ».", x[1] ? 1 : 2, x[1] ? "Oui : c'est proportionnel." : "Non : ce n'est pas proportionnel.");
  const propReco = () => { const S = [["Le prix payé et le nombre de croissants achetés (même prix pour chaque croissant)", 1], ["La taille d'un enfant et son âge", 0], ["La distance parcourue à vitesse constante et la durée du trajet", 1], ["Le prix d'une course en taxi (prise en charge, puis prix par km) et la distance", 0], ["La masse de farine et le nombre de gâteaux identiques", 1], ["La note à un test et le temps passé à réviser", 0], ["Le périmètre d'un carré et la longueur de son côté", 1], ["L'aire d'un carré et la longueur de son côté", 0]], ok = pk(S.filter((x) => x[1])), no = shf(S.filter((x) => !x[1])).slice(0, 2);
    const yes = R.rand() < 0.5; if (yes) return QC("Laquelle de ces situations est une situation de proportionnalité ?", [[ok[0], ""]].concat(no.map((x) => [x[0], "Doubler l'une ne double pas l'autre : pas de proportionnalité."])), "Dans « " + ok[0].toLowerCase() + " », doubler l'une double l'autre : c'est proportionnel.", "reco", false, [recoTest(no[0])]);
    const n1 = pk(S.filter((x) => !x[1])), oks = shf(S.filter((x) => x[1])).slice(0, 2);
    return QC("Laquelle de ces situations n'est PAS une situation de proportionnalité ?", [[n1[0], ""]].concat(oks.map((x) => [x[0], "Ici, doubler l'une double l'autre : c'est proportionnel."])), "Dans « " + n1[0].toLowerCase() + " », doubler l'une ne double pas l'autre.", "reco", false, [recoTest(oks[0])]); };
  const recoTab = () => { const k = pk([2.5, 3, 4, 1.5, 6, 0.8]), xs = shf([2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b), ys = xs.map((x) => r6(k * x)), i = R.int(0, 2), bad = r6(ys[i] + pk([-1, 1, 2, -2]) * (k < 1 ? 0.1 : 1)); if (bad <= 0) return null;
    const row = (y) => "<table class=\"mtab\"><tr><th>x</th>" + xs.map((x) => "<td>" + Dt(x) + "</td>").join("") + "</tr><tr><th>y</th>" + y.map((v) => "<td>" + Dt(v) + "</td>").join("") + "</tr></table>";
    return Qv("Ce tableau devrait être un tableau de proportionnalité, mais un nombre de la 2e ligne est faux :" + row(ys.map((y, j) => (j === i ? bad : y))) + "Par quel nombre faut-il remplacer " + M(D(bad)) + " ?", ys[i], "Le coefficient vaut " + M(D(k)) + " (" + M(D(ys[(i + 1) % 3]) + " : " + xs[(i + 1) % 3] + " = " + D(k)) + ") : " + M(xs[i] + " \\cdot " + D(k) + " = " + D(ys[i])) + ".",
      { ctx: "reco-tab", guide: [GS("Coefficient (calculé sur une colonne juste) ?", k, M(D(k)) + "."), GS("Bonne valeur ?", ys[i], M(D(ys[i])) + ".")], traps: [TR(bad, "Ce nombre ne respecte pas le coefficient " + Dt(k) + ".")] }); };
  const perimK = () => { const P = R.int(9, 30), k = pk([2, 3, 1.5, 2.5, 0.5]), v = r6(P * k);
    return Qv("Un triangle de périmètre " + M(P) + " cm est " + (k < 1 ? "réduit" : "agrandi") + " : chaque longueur est multipliée par " + M(D(k)) + ". Quel est le périmètre de la nouvelle figure (en cm) ?", v, "Toutes les longueurs sont multipliées par " + M(D(k)) + ", le périmètre aussi : " + M(P + " \\cdot " + D(k) + " = " + D(v)) + " cm.",
      { ctx: "perim-k", guide: [GS("Nouveau périmètre (cm) ?", v, M(D(v)) + " cm.")], traps: [TR(r6(P + k), "On multiplie par " + Dt(k) + ", on n'ajoute pas."), TR(r6(P * k * k), "Le périmètre est une longueur : un seul facteur " + Dt(k) + ".")] }); };
  const angleK = () => { const a = R.int(25, 75), k = pk([2, 3, 4]);
    return Qv("Un triangle a un angle de " + M(a + "°") + ". On l'agrandit : chaque longueur est multipliée par " + M(k) + ". Combien mesure cet angle dans le triangle agrandi (en degrés) ?", a, "Un agrandissement conserve les angles : l'angle mesure toujours " + M(a + "°") + ".",
      { ctx: "angle-k", shownOk: true, guide: [GS("L'angle dans la figure agrandie ?", a, "Les angles ne changent pas : " + M(a + "°") + ".")], traps: [TR(a * k, "Les longueurs sont multipliées, pas les angles.")] }); };
  add("prop", 1, [B("prop", 1, /pommes/, "pommes"), B("prop", 1, /cahiers/, "cahiers"), B("prop", 1, /consomme/, "conso"), propReco]);
  add("prop", 2, [B("prop", 2, /robinet/, "robinet"), B("prop", 2, /recette/, "recette"), B("prop", 2, /machine/, "machine"), propReco, B("prop", 1, /pommes/, "pommes")]);
  add("prop", 3, [B("prop", 3, /imprimante/, "imprimante"), B("prop", 3, /tissu/, "tissu"), propReco, B("prop", 2, /recette/, "recette"), B("prop", 2, /robinet/, "robinet")]);
  T9.prop = [["Quatrième proportionnelle : prix", ["pommes", "cahiers", "tissu"]], ["Quatrième proportionnelle : autres grandeurs", ["conso", "robinet", "recette", "machine", "imprimante"]], ["Reconnaître une situation de proportionnalité", ["reco"]]];
  C9.prop = ["Prix, consommation, reconnaître la proportionnalité", "Recettes, débits, machines", "Décimaux (imprimante, tissu), situations (épreuve)"];
  add("proptab", 1, [B("proptab", 1, /pommes/, "coef-prix"), B("proptab", 1, /Par quel nombre multiplie/, "mult-par"), B("proptab", 1, /correspond à \\\(/, "tab-1"), recoTab]);
  add("proptab", 2, [B("proptab", 2, /Quel est le coefficient/, "coef"), B("proptab", 2, /correspond à \\\(/, "tab-2"), B("proptab", 2, /recette/, "par-personne"), recoTab, B("proptab", 3, /Le tableau est un tableau/, "complete")]);
  add("proptab", 3, [B("proptab", 3, /Tableau de proportionnalité :/, "complete-somme"), recoTab, B("proptab", 2, /Quel est le coefficient/, "coef")]);
  T9.proptab = [["Coefficient de proportionnalité", ["coef-prix", "mult-par", "coef"]], ["Compléter un tableau", ["tab-1", "tab-2", "par-personne", "complete", "complete-somme"]], ["Reconnaître et corriger un tableau", ["reco-tab"]]];
  C9.proptab = ["Coefficient, compléter, corriger un tableau", "Coefficients décimaux, par personne", "Compléter par sommes ou rapports (épreuve)"];
  add("change", 1, [B("change", 1, /Pour 1 CHF, on obtient/, "chf-eur"), B("change", 1, /Un repas coûte/, "repas"), B("change", 1, /Le taux de change est/, "taux-1")]);
  add("change", 2, [B("change", 2, /Le taux de change est/, "taux-2"), B("change", 2, /Tu as/, "tu-as"), B("change", 2, /Au taux/, "billet"), B("change", 1, /Un repas coûte/, "repas"), B("change", 3, /hôtel/, "hotel")]);
  add("change", 3, [B("change", 3, /Un jeu coûte/, "jeu"), B("change", 3, /hôtel/, "hotel"), B("change", 3, /baskets/, "baskets"), B("change", 2, /Au taux/, "billet")]);
  T9.change = [["Multiplier par le taux", ["chf-eur", "repas", "taux-1"]], ["Diviser par le taux", ["taux-2", "tu-as", "billet"]], ["Comparer des prix dans deux monnaies", ["jeu", "hotel", "baskets"]]];
  C9.change = ["CHF ↔ EUR dans les deux sens, repas à l'étranger, comparer un prix", "Convertir dans l'autre sens, billets de train", "Où est-ce moins cher ? Frais de change (épreuve)"];
  add("agrand", 1, [B("agrand", 1, /photocopie/, "facteur"), B("agrand", 1, /rectangle de/, "facteur-rect"), B("agrand", 1, /photo de/, "facteur-frac"), B("agrand", 2, /agrandit une photo/, "photo"), angleK]);
  add("agrand", 2, [B("agrand", 2, /agrandit une photo/, "photo"), B("agrand", 2, /triangle de côtés/, "triangle"), B("agrand", 2, /moitié/, "perim-moitie"), perimK, B("agrand", 1, /photocopie/, "facteur")]);
  add("agrand", 3, [B("agrand", 3, /transforme un plan/, "segment"), B("agrand", 3, /chaque longueur est multipliée/, "frac"), B("agrand", 3, /figure réduite/, "reduit"), perimK, B("agrand", 1, /photo de/, "facteur-frac")]);
  T9.agrand = [["Trouver le coefficient d'agrandissement", ["facteur", "facteur-rect", "facteur-frac"]], ["Calculer une longueur agrandie ou réduite", ["photo", "triangle", "segment", "frac", "reduit"]], ["Périmètres et angles", ["perim-moitie", "perim-k", "angle-k"]]];
  C9.agrand = ["Coefficient, photo agrandie, angles conservés", "Triangles, périmètres", "Plans, coefficients fractionnaires, réductions (épreuve)"];

  // ======================= Chapitre 10. Calcul littéral (conventions, substitution de naturels et de décimaux, élaboration ; pas de réduction : 10e) =======================
  const progCalc = (dur) => () => { const a = pk([3, 4, 5, 2]), b = R.int(2, 9), x = dur ? pk([2.5, 1.5, 0.5, 3.5]) : R.int(3, 12), c = pk([2, 3]);
    if (!dur) { const v = a * x + b; return Qv("Programme de calcul : choisis un nombre, multiplie-le par " + M(a) + ", puis ajoute " + M(b) + ". Quel résultat obtient-on en choisissant " + M(x) + " ?", v, M(a + " \\cdot " + x + " + " + b + " = " + v) + " (expression " + M(a + "n + " + b) + ").", { ctx: "programme", guide: [GS(M(a + " \\cdot " + x) + " = ?", a * x, M(a * x) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(a * (x + b), "D'abord multiplier, puis ajouter."), TR(x + b, "N'oublie pas de multiplier par " + a + ".")] }); }
    const v = r6((x + b) * (x + b) - c * x);
    return Qv("Programme de calcul : choisis un nombre, ajoute-lui " + M(b) + ", élève le résultat au carré, puis retire " + M(c) + " fois le nombre choisi. Quel résultat obtient-on en choisissant " + M(D(x)) + " ?", v, "Expression " + M("(n + " + b + ")^2 - " + c + "n") + " : " + M("(" + D(x) + " + " + b + ")^2 - " + c + " \\cdot " + D(x) + " = " + D(r6((x + b) ** 2)) + " - " + D(r6(c * x)) + " = " + D(v)) + ".",
      { ctx: "programme", guide: [GS(M(D(x) + " + " + b) + " = ?", r6(x + b), M(D(r6(x + b))) + "."), GS("Au carré ?", r6((x + b) ** 2), M(D(r6((x + b) ** 2))) + "."), GS("Résultat ?", v, M(D(v)) + ".")], traps: [TR(r6(x * x + b * b - c * x), "Le carré d'une somme n'est pas la somme des carrés."), TR(r6((x + b) * 2 - c * x), "Au carré : multiplier par lui-même, pas par 2.")] }); };
  const valNat = () => { const a = R.int(3, 12), b = pk([1.5, 2.5, 0.5, 4.5]), [E, f] = pk([["3a + 2b", (p, q) => 3 * p + 2 * q], ["a^2 + 4b", (p, q) => p * p + 4 * q], ["2(a + b)", (p, q) => 2 * (p + q)], ["ab - a", (p, q) => p * q - p], ["\\frac{a}{2} + 3b", (p, q) => p / 2 + 3 * q]]), v = r6(f(a, b)); if (v <= 0) return null;
    return Qv("Calcule " + M(E) + " pour " + M("a = " + a) + " et " + M("b = " + D(b)) + ".", v, "On remplace " + M("a") + " par " + M(a) + " et " + M("b") + " par " + M(D(b)) + " (" + M("ab = a \\cdot b") + ") : " + M(D(v)) + ".",
      { ctx: "val-nat", guide: [GS("Valeur de l'expression ?", v, M(D(v)) + ".")], traps: [TR(r6(f(b, a)), "Remplace a par " + a + " et b par " + Dt(b) + ", pas l'inverse.")] }); };
  const compareExpr = () => { const x = pk([1.5, 2.5, 0.5, 3]), A = r6(2 * x * x), Bv = r6(3 * x + 1), Cv = r6((x + 1) * (x + 1));
    return Qv("Pour " + M("x = " + D(x)) + ", calcule " + M("A = 2x^2") + ", " + M("B = 3x + 1") + " et " + M("C = (x + 1)^2") + ". Quelle est la plus grande des trois valeurs ?", Math.max(A, Bv, Cv), M("A = " + D(A)) + ", " + M("B = " + D(Bv)) + ", " + M("C = " + D(Cv)) + " : la plus grande vaut " + M(D(Math.max(A, Bv, Cv))) + ".",
      { ctx: "comparer", guide: [GS(M("A = 2x^2") + " = ?", A, M("2 \\cdot " + D(x) + "^2 = " + D(A)) + "."), GS(M("B") + " = ?", Bv, M(D(Bv)) + "."), GS(M("C") + " = ?", Cv, M(D(Cv)) + "."), GS("La plus grande ?", Math.max(A, Bv, Cv), M(D(Math.max(A, Bv, Cv))) + ".")], traps: [TR(r6((2 * x) ** 2), M("2x^2") + " : seul " + M("x") + " est au carré.")] }); };
  const okPosNat = (q) => !/=\s*-|\\frac\{-|-\\frac/.test(String(q.q)), noRed = (q) => !/réduite/.test(String(q.q));
  add("valnum", 1, [old("valnum", 1, ["perim", "aire"]), old("valnum", 2, ["trapeze"]), old("valnum", 2, ["dec"], null, okPosNat), progCalc(false)]);
  add("valnum", 2, [old("valnum", 2, ["dec"], null, okPosNat), old("valnum", 3, ["dec2"]), old("valnum", 3, ["formule-pave"]), progCalc(true), valNat]);
  add("valnum", 3, [old("valnum", 3, ["dec2"]), old("valnum", 3, ["carre-dec"]), old("valnum", 3, ["formule-pave"]), progCalc(true), compareExpr]);
  T9.valnum = [["Substituer dans une formule de géométrie", ["perim", "aire", "trapeze", "formule-pave"]], ["Valeur d'une expression (naturels, décimaux)", ["dec", "dec2", "carre-dec", "val-nat"]], ["Programmes de calcul, comparer des expressions", ["programme", "comparer"]]];
  C9.valnum = ["Formules, programme de calcul, décimaux", "Deux lettres, aire d'un pavé, programmes", "Carrés, comparer trois expressions (épreuve)"];
  /* 10.12 (/contenu, « Je sais… » de 9e : compléter une suite de nombres et trouver sa règle, ligne hors référentiel extrait) :
     suite à pas constant (suivant, manquant, pas), suite multiplicative ou à écarts croissants, 10e terme, rang d'un nombre,
     motif d'allumettes, expression du n-ième terme (lien avec l'écriture littérale). Étalons : MER 9e (régularités, suites). */
  const SU = (t) => M(t.join(" \\;;\\; ")) + " ; …";
  const arith = () => { let a = R.int(2, 40), d = R.int(3, 12); const dec = R.rand() < 0.3 && a < 6 * d + 20; if (dec) a += 5 * d; return { a, d: dec ? -d : d, t: [0, 1, 2, 3].map((k) => a + k * (dec ? -d : d)) }; };
  const suiteSuivant = () => { const { d, t } = arith(), v = t[3] + d; if (v <= 0) return null;
    return Qv("Complète la suite : " + SU(t) + " Quel est le nombre suivant ?", v, "D'un nombre au suivant, on " + (d > 0 ? "ajoute " + M(d) : "soustrait " + M(-d)) + ", donc " + M(t[3] + (d > 0 ? " + " + d : " - " + -d) + " = " + v) + ".",
      { ctx: "suite-suivant", guide: [GS("Écart entre deux nombres qui se suivent (" + M(t[1] + " - " + t[0]) + ") ?", d, M(d) + "."), GS("Nombre suivant ?", v, M(v) + ".")],
        traps: [TR(t[3] + 2 * d, "On cherche le nombre qui vient JUSTE après " + M(t[3]) + "."), TR(t[3] - d, d > 0 ? "La suite augmente : le nombre suivant est plus grand." : "La suite diminue : le nombre suivant est plus petit.")] }); };
  const suiteManquant = () => { const { a, d } = arith(), t = [0, 1, 2, 3, 4].map((k) => a + k * d); if (t[4] <= 0) return null; const k = R.int(1, 3), v = t[k];
    return Qv("Dans cette suite, on ajoute (ou on enlève) toujours le même nombre. Quel nombre manque ? " + M(t.map((x, i) => (i === k ? "\\ldots" : x)).join(" \\;;\\; ")), v,
      "L'écart constant vaut " + M(d) + " (par exemple " + M(t[k === 1 ? 3 : 1] + " - " + t[k === 1 ? 2 : 0] + " = " + d) + ") ; le nombre manquant est " + M(t[k - 1] + (d > 0 ? " + " + d : " - " + -d) + " = " + v) + ".",
      { ctx: "suite-manquant", guide: [GS("Écart constant entre deux nombres voisins ?", d, M(d) + "."), GS("Nombre manquant ?", v, M(v) + ".")],
        traps: [TR(t[k - 1] + 2 * d, "Il n'y a qu'un nombre qui manque : on ajoute une seule fois l'écart."), TR(t[k + 1] + d, "Le nombre manquant est ENTRE " + M(t[k - 1]) + " et " + M(t[k + 1]) + ".")] }); };
  const suitePas = () => { const { d, t } = arith(); if (d < 0) return null;
    return Qv("Dans la suite " + SU(t) + " on passe d'un nombre au suivant en ajoutant toujours le même nombre. Lequel ?", d, M(t[1] + " - " + t[0] + " = " + d) + ", et de même " + M(t[2] + " - " + t[1] + " = " + d) + ". On ajoute donc " + M(d) + ".",
      { ctx: "suite-pas", guide: [GS(M(t[1] + " - " + t[0]) + " = ?", d, M(d) + "."), GS("Et " + M(t[2] + " - " + t[1]) + " ?", d, M(d) + " : c'est toujours le même écart.")],
        traps: [TR(t[0] + t[1], "On cherche l'ÉCART entre deux nombres voisins : une soustraction.")] }); };
  const suiteMult = () => { const q = pk([2, 3, 2, 10]), a = q === 10 ? R.int(2, 9) : R.int(2, 7), t = [0, 1, 2, 3].map((k) => a * q ** k), v = t[3] * q;
    return Qv("Complète la suite : " + SU(t) + " Quel est le nombre suivant ?", v, "Les écarts ne sont pas constants (" + M(t[1] - t[0]) + ", " + M(t[2] - t[1]) + ", …) : chaque nombre est le précédent multiplié par " + M(q) + ". " + M(t[3] + " \\cdot " + q + " = " + v) + ".",
      { ctx: "suite-mult", guide: [GS("Par combien multiplie-t-on pour passer de " + M(t[1]) + " à " + M(t[2]) + " ?", q, M(t[2] + " : " + t[1] + " = " + q) + "."), GS("Nombre suivant ?", v, M(t[3] + " \\cdot " + q + " = " + v) + ".")],
        traps: [TR(t[3] + (t[3] - t[2]), "L'écart n'est pas constant : on ne rajoute pas le dernier écart, on MULTIPLIE."), TR(t[3] + t[1] - t[0], "Les écarts changent : la règle est une multiplication.")] }); };
  const suiteEcarts = () => { const a = R.int(1, 20), e0 = R.int(1, 4), s = pk([1, 2]), t = [a]; for (let k = 0; k < 4; k++) t.push(t[k] + e0 + s * k); const v = t[4] + e0 + 4 * s;
    return Qv("Complète la suite : " + SU(t) + " Quel est le nombre suivant ?", v, "Les écarts sont " + [1, 2, 3, 4].map((k) => M(t[k] - t[k - 1])).join(", ") + ", ils augmentent de " + M(s) + " à chaque fois. Le prochain écart vaut " + M(e0 + 4 * s) + ", donc " + M(t[4] + " + " + (e0 + 4 * s) + " = " + v) + ".",
      { ctx: "suite-ecarts", guide: [GS("Dernier écart (" + M(t[4] + " - " + t[3]) + ") ?", e0 + 3 * s, M(e0 + 3 * s) + "."), GS("Prochain écart ?", e0 + 4 * s, "Les écarts augmentent de " + M(s) + ", donc " + M(e0 + 4 * s) + "."), GS("Nombre suivant ?", v, M(v) + ".")],
        traps: [TR(t[4] + e0 + 3 * s, "Les écarts augmentent à chaque fois : le prochain écart est plus grand que le dernier."), TR(t[4] + e0, "Les écarts ne sont pas constants : regarde comment ils changent.")] }); };
  const suiteRang = () => { const a = R.int(2, 15), d = R.int(3, 9), n = pk([10, 20, 15, 50]), v = a + (n - 1) * d, t = [0, 1, 2, 3].map((k) => a + k * d);
    return Qv("Voici le début d'une suite : " + SU(t) + " On ajoute toujours " + M(d) + ". Quel est le " + n + "<sup>e</sup> nombre de la suite ?", v,
      "Du 1<sup>er</sup> au " + n + "<sup>e</sup> nombre, on ajoute " + M(d) + " exactement " + M(n - 1) + " fois : " + M(a + " + " + (n - 1) + " \\cdot " + d + " = " + v) + ".",
      { ctx: "suite-rang", guide: [GS("Combien de fois ajoute-t-on " + M(d) + " pour passer du 1<sup>er</sup> au " + n + "<sup>e</sup> nombre ?", n - 1, M(n - 1) + " fois (pas " + n + ")."), GS(n + "<sup>e</sup> nombre ?", v, M(a + " + " + (n - 1) + " \\cdot " + d + " = " + v) + ".")],
        traps: [TR(a + n * d, "Du 1er au " + n + "e nombre, il y a " + (n - 1) + " « sauts », pas " + n + "."), TR(n * d, "On part du premier nombre, " + M(a) + ", pas de 0.")] }); };
  const suiteAllum = () => { const [a, b, nom] = pk([[4, 3, "une rangée de carrés"], [3, 2, "une rangée de triangles"], [6, 5, "une rangée d'hexagones"], [5, 4, "une rangée de pentagones"]]), n = pk([10, 12, 20, 25, 30]), v = a + (n - 1) * b;
    return Qv("Avec des allumettes, on construit " + nom + " collés côte à côte. Il faut " + M(a) + " allumettes pour la figure 1, " + M(a + b) + " pour la figure 2 et " + M(a + 2 * b) + " pour la figure 3. Combien d'allumettes faut-il pour la figure " + n + " ?", v,
      "À chaque figure, on ajoute " + M(b) + " allumettes (un côté est partagé). Pour la figure " + n + ", " + M(a + " + " + (n - 1) + " \\cdot " + b + " = " + v) + ".",
      { ctx: "suite-allumettes", guide: [GS("Combien d'allumettes ajoute-t-on d'une figure à la suivante ?", b, M(b) + "."), GS("Combien d'ajouts de la figure 1 à la figure " + n + " ?", n - 1, M(n - 1) + "."), GS("Allumettes de la figure " + n + " ?", v, M(v) + ".")],
        traps: [TR(n * a, "Les formes sont collées : un côté est commun, on n'ajoute que " + b + " allumettes à chaque fois."), TR(a + n * b, "Tu as ajouté une fois de trop : de la figure 1 à la figure " + n + ", on ajoute une fois de moins que " + n + "."), TR(n * b, "Il faut partir des " + a + " allumettes de la figure 1.")] }); };
  const suiteQuelRang = () => { const a = R.int(2, 12), d = R.int(3, 8), n = R.int(15, 40), v = a + (n - 1) * d, t = [0, 1, 2, 3].map((k) => a + k * d);
    return Qv("Dans la suite " + SU(t) + " on ajoute toujours " + M(d) + ". À quel rang se trouve le nombre " + M(v) + " ? (Le premier nombre, " + M(a) + ", est au rang 1.)", n,
      "De " + M(a) + " à " + M(v) + ", on a ajouté " + M(v - a) + ", soit " + M((v - a) + " : " + d + " = " + (n - 1)) + " fois " + M(d) + ". Le nombre " + M(v) + " est donc au rang " + M(n - 1 + " + 1 = " + n) + ".",
      { ctx: "suite-quel-rang", guide: [GS("Combien a-t-on ajouté en tout de " + M(a) + " à " + M(v) + " ?", v - a, M(v + " - " + a + " = " + (v - a)) + "."), GS("Combien de fois " + M(d) + " ?", n - 1, M((v - a) + " : " + d + " = " + (n - 1)) + "."), GS("Rang ?", n, "On compte aussi le premier nombre, donc " + M(n) + ".")],
        traps: [TR(n - 1, "Le premier nombre est au rang 1 : ajoute 1 au nombre de sauts."), TR(Math.round(v / d), "On part de " + M(a) + ", pas de 0 : enlève d'abord le premier nombre.")] }); };
  const suiteExpr = () => { const d = R.int(2, 9), c = R.int(1, 9); if (c === d) return null; const t = [1, 2, 3, 4].map((n) => d * n + c);
    return QC("Voici une suite : " + SU(t) + " (" + M(t[0]) + " est au rang 1, " + M(t[1]) + " au rang 2, …). Quelle expression donne le nombre au rang " + M("n") + " ?",
      [[M(d + "n + " + c), ""], [M(c + "n + " + d), "Au rang 1, on obtient " + M(c + " \\cdot 1 + " + d + " = " + (c + d)) + (c + d === t[0] ? " ; mais au rang 2, on obtient " + M(2 * c + d) + " au lieu de " + M(t[1]) + "." : ", pas " + M(t[0]) + ".")], [M("n + " + d), "On ajoute " + M(d) + " à chaque rang : " + M("n") + " est multiplié par " + M(d) + "."], [M(d + "n + " + t[0]), "Au rang 1, on obtiendrait " + M(d + t[0]) + " au lieu de " + M(t[0]) + "."]],
      "On ajoute " + M(d) + " à chaque rang : le nombre vaut " + M(d + "n") + " plus une constante. Au rang 1, " + M(d + " \\cdot 1 + " + c + " = " + t[0]) + ". Expression : " + M(d + "n + " + c) + ".", "suite-expression"); };
  add("litelab", 1, [old("litelab", 1, ["phrase", "carre", "phrase-somme"]), old("litelab", 2, ["aire"]), old("litelab", 3, ["prix"]), () => pk2([suiteSuivant, suiteManquant, suitePas])()]);
  add("litelab", 2, [old("litelab", 2, ["entiers"], null, noRed), old("litelab", 2, ["aire"]), old("litelab", 1, ["phrase-somme"]), old("litelab", 3, ["decoupe"]), old("litelab", 1, ["carre"]), () => pk2([suiteMult, suiteEcarts, suiteRang])()]); /* 11.12 : carré du produit sorti du N3 → N2 (forme gardée à deux niveaux) */
  add("litelab", 3, [old("litelab", 3, ["pave"]), old("litelab", 3, ["prix"]), old("litelab", 3, ["decoupe"]), () => pk2([suiteAllum, suiteQuelRang, suiteExpr])()]);
  T9.litelab = [["Traduire une phrase en expression", ["phrase", "carre", "phrase-somme"]], ["Exprimer une grandeur d'une figure", ["aire", "pave", "decoupe"]], ["Exprimer une situation (prix, nombres consécutifs)", ["entiers", "prix"]], ["Suites de nombres : compléter, trouver la règle", ["suite-suivant", "suite-manquant", "suite-pas", "suite-mult", "suite-ecarts", "suite-rang", "suite-allumettes", "suite-quel-rang", "suite-expression"]]];
  C9.litelab = ["Traduire une phrase, aire d'un rectangle, prix, compléter une suite", "Nombres consécutifs, figures découpées, suites multiplicatives et 10e nombre", "Volume d'un pavé, figures découpées, motifs d'allumettes (épreuve)"];

  // ======================= Chapitre 11. Transformations du plan (symétries axiale et centrale, translation ; rotations et composées : 10e) =======================
  const transInv = () => { const A = [R.int(-5, 5), R.int(-5, 5)], v = [R.nz(-5, 5), R.nz(-5, 5)], Bp = [R.int(-5, 5), R.int(-5, 5)], A2 = [A[0] + v[0], A[1] + v[1]], B2 = [Bp[0] + v[0], Bp[1] + v[1]]; if (A[0] === Bp[0] && A[1] === Bp[1]) return null;
    const P = (p) => "(" + p[0] + " \\,;\\, " + p[1] + ")";
    return { q: "Une translation envoie " + M("A" + P(A)) + " sur " + M("A'" + P(A2)) + ". Quelles sont les coordonnées de l'image de " + M("B" + P(Bp)) + " ? Réponds « x ; y ».", spec: { kind: "pair", values: B2 }, sol: "La translation ajoute " + M(v[0]) + " à l'abscisse et " + M(v[1]) + " à l'ordonnée (de A à A') : " + M("B'" + P(B2)) + ".",
      guide: [GS("De combien augmente l'abscisse (de A à A') ?", v[0], M(A2[0] + " - (" + A[0] + ") = " + v[0]) + "."), GS("De combien augmente l'ordonnée ?", v[1], M(A2[1] + " - (" + A[1] + ") = " + v[1]) + "."), GS("Abscisse de B' ?", B2[0], M(B2[0]) + "."), GS("Ordonnée de B' ?", B2[1], M(B2[1]) + ".")], ctx: "trans-inverse", co: [9] }; };
  const noRot = (q) => !/rotation/.test(String(q.q));
  add("symetries", 1, [B("symetries", 1, /symétrie d'axe/, "sym-ox"), old("symetries", 1, ["v27-sym-inv"]), B("symetries", 2, /symétrie de centre/, "sym-o"), B("symetries", 2, /translation/, "translation")]);
  add("symetries", 2, [B("symetries", 2, /symétrie de centre/, "sym-o"), B("symetries", 2, /translation/, "translation"), old("symetries", 1, ["v27-sym-dist", "v27-sym-inv"]), transInv]);
  add("symetries", 3, [old("symetries", 3, ["v27-sym-axe-h"]), B("symetries", 3, /symétrie de centre/, "sym-c"), transInv, B("symetries", 2, /translation/, "translation")]);
  T9.symetries = [["Symétrie axiale", ["sym-ox", "v27-sym-inv", "v27-sym-dist", "v27-sym-axe-h"]], ["Symétrie centrale", ["sym-o", "sym-c"]], ["Translation", ["translation", "trans-inverse"]]];
  C9.symetries = ["Image et antécédent par une symétrie d'axe Ox ou Oy, centre O, translation", "Centre O, translations, distances", "Axe y = k, centre quelconque, translation donnée par un point (épreuve)"];
  /* 10.12 (/contenu, « Je sais… » de 9e : trouver les axes et le centre de symétrie d'une figure, ligne hors référentiel extrait) :
     axes d'un polygone usuel ou d'une lettre (figure seule, sans axe tracé), centre de symétrie (oui/non, lettres), propriétés
     combinées. Lettres retenues : axes et centre nets en majuscules d'imprimerie bâton (pas B, C, D, E, K, S : selon la police). */
  const FS = { /* [nom, axes, centre, piège sur les axes, message] */
    carre: ["ce carré", 4, 1, 2, "Le carré a 4 axes, les 2 droites qui joignent les milieux des côtés opposés ET les 2 diagonales."],
    rectangle: ["ce rectangle", 2, 1, 4, "Les diagonales d'un rectangle ne sont pas des axes : plie-le selon une diagonale, les moitiés ne se superposent pas."],
    losange: ["ce losange", 2, 1, 4, "Les axes d'un losange sont ses diagonales ; les droites qui joignent les milieux des côtés n'en sont pas."],
    parallelogramme: ["ce parallélogramme", 0, 1, 2, "Un parallélogramme quelconque n'a aucun axe : aucun pli ne superpose les deux moitiés (il a seulement un centre)."],
    equilateral: ["ce triangle équilatéral", 3, 0, 1, "Chaque sommet donne un axe, qui passe par le milieu du côté opposé."],
    isocele: ["ce triangle isocèle", 1, 0, 3, "Seul le pli qui passe par le sommet principal superpose les deux moitiés."],
    trapeze: ["ce trapèze isocèle", 1, 0, 2, "Un seul axe, la droite qui joint les milieux des deux bases parallèles."],
    cerfvolant: ["ce cerf-volant", 1, 0, 2, "Un seul axe, la diagonale qui passe par les sommets du haut et du bas."],
    pentagone: ["ce pentagone régulier", 5, 0, 10, "Un polygone régulier a autant d'axes que de côtés."],
    hexagone: ["cet hexagone régulier", 6, 1, 3, "Un polygone régulier a autant d'axes que de côtés, 3 par des sommets opposés et 3 par des milieux de côtés opposés."],
    octogone: ["cet octogone régulier", 8, 1, 4, "Un polygone régulier a autant d'axes que de côtés, 4 par des sommets opposés et 4 par des milieux de côtés opposés."] };
  const LT = { A: [1, 0], H: [2, 1], I: [2, 1], M: [1, 0], T: [1, 0], U: [1, 0], V: [1, 0], W: [1, 0], X: [2, 1], Y: [1, 0], F: [0, 0], G: [0, 0], J: [0, 0], L: [0, 0], N: [0, 1], P: [0, 0], R: [0, 0], Z: [0, 1] }; /* pas de S : en police bâton, ses deux boucles ne sont pas exactement symétriques */
  const pl = (n, s) => M(n) + " " + s + (n > 1 ? "s" : "");
  const axesFig = () => { const k = pk(Object.keys(FS)), [nom, ax, , tr, msg] = FS[k];
    return Qv("Combien d'axes de symétrie a " + nom + " ? (0 s'il n'en a aucun)", ax, "La figure a " + pl(ax, "axe") + " de symétrie. " + msg, { ctx: "axes-figure", fig: FIG.symFig(k),
      guide: [GS("Plie la figure en pensée. Combien de plis superposent exactement les deux moitiés ?", ax, pl(ax, "axe") + ".")], traps: [TR(tr, msg), TR(ax === 0 ? 2 : ax - 1, "Compte tous les plis qui superposent les deux moitiés : tu en as oublié ou compté un de trop.")] }); };
  const axesLettre = () => { const k = pk(Object.keys(LT).filter((c) => LT[c][0] > 0 || R.rand() < 0.4)), ax = LT[k][0];
    return Qv("Combien d'axes de symétrie a la lettre ci-dessous (majuscule d'imprimerie) ? (0 si elle n'en a aucun)", ax,
      ax === 2 ? "Deux axes, un vertical et un horizontal." : ax === 1 ? (k === "A" || k === "M" || k === "T" || k === "U" || k === "V" || k === "W" || k === "Y" ? "Un seul axe, vertical, au milieu de la lettre." : "Un seul axe.") : "Aucun pli ne superpose les deux moitiés de la lettre" + (LT[k][1] ? " (elle a seulement un centre de symétrie : un demi-tour la laisse inchangée)." : "."),
      { ctx: "axes-lettre", fig: FIG.symFig(k), guide: [GS("Un pli vertical (gauche-droite) superpose-t-il les deux moitiés ? Combien d'axes verticaux (0 ou 1) ?", "AHIMTUVWXY".includes(k) ? 1 : 0, "AHIMTUVWXY".includes(k) ? "Oui, 1." : "Non, 0."), GS("Et en comptant aussi un éventuel axe horizontal ?", ax, pl(ax, "axe") + ".")],
        traps: [TR(ax === 0 ? 1 : ax === 1 ? 2 : 1, ax === 0 ? (LT[k][1] ? "Un demi-tour la laisse inchangée (centre de symétrie), mais aucun pli ne la superpose : 0 axe." : "Aucun pli ne superpose les deux moitiés : 0 axe.") : ax === 1 ? "Un pli horizontal ne superpose pas le haut et le bas de cette lettre." : "Il y a aussi un axe horizontal.")] }); };
  const centreFig = () => { const k = pk(Object.keys(FS)), [nom, , c] = FS[k];
    return Object.assign(Qv("Est-ce que " + nom + " a un centre de symétrie ? Tape 1 pour oui, 2 pour non.", c ? 1 : 2,
      c ? "Oui (réponse 1) : un demi-tour autour du point d'intersection des diagonales (ou du centre) laisse la figure inchangée." : "Non (réponse 2) : après un demi-tour, la figure est « à l'envers »" + (k === "equilateral" || k === "pentagone" ? " (un polygone régulier avec un nombre impair de côtés n'a pas de centre de symétrie)." : "."),
      { ctx: "centre-figure", fig: FIG.symFig(k), guide: [GS("Fais tourner la figure d'un demi-tour autour de son milieu. Retombe-t-elle exactement sur elle-même ? (1 oui, 2 non)", c ? 1 : 2, c ? "Oui." : "Non.")],
        traps: [TR(c ? 2 : 1, c ? "Un demi-tour autour de son centre laisse " + nom.replace(/^c(e|et) /, "le ") + " inchangé : il a un centre de symétrie." : "Avoir un axe ne suffit pas : un demi-tour ne la laisse pas inchangée.")] }), { choix: 2 }); };
  const centreLettres = (n) => () => { const ks = shf(Object.keys(LT)).slice(0, n), c = ks.filter((k) => LT[k][1]); if (!c.length || c.length === n) return null;
    return Qv("Combien de ces lettres (majuscules d'imprimerie) ont un centre de symétrie ? " + ks.join(", "), c.length,
      "Un demi-tour laisse inchangées " + c.join(", ") + ", soit " + M(c.length) + " lettre" + (c.length > 1 ? "s" : "") + ". Les autres changent (elles peuvent avoir un axe sans avoir de centre).",
      { ctx: n > 5 ? "centre-lettres-6" : "centre-lettres", guide: ks.map((k) => GS("La lettre " + k + " reste-t-elle la même après un demi-tour ? (1 oui, 0 non)", LT[k][1], LT[k][1] ? "Oui." : "Non.")).slice(0, 3).concat([GS("Nombre de lettres avec un centre ?", c.length, M(c.length) + " (" + c.join(", ") + ").")]),
        traps: [TR(ks.filter((k) => LT[k][0] > 0).length, "Tu as compté les lettres qui ont un AXE. Le centre, c'est le demi-tour."), TR(ks.filter((k) => LT[k][0] > 0 || LT[k][1]).length, "Seulement le centre (demi-tour), pas les axes.")] }); };
  const axesCentreQC = () => { const cas = pk([
      ["exactement 2 axes de symétrie et un centre de symétrie", pk([["un rectangle (non carré)", ""], ["un losange (non carré)", ""]]), [["un carré", "Le carré a 4 axes."], ["un trapèze isocèle", "1 seul axe et pas de centre."], ["un parallélogramme quelconque", "Un centre mais aucun axe."], ["un triangle équilatéral", "3 axes et pas de centre."]]],
      ["un centre de symétrie mais aucun axe", ["un parallélogramme quelconque", ""], [["un rectangle (non carré)", "Il a aussi 2 axes."], ["un trapèze isocèle", "Un axe, pas de centre."], ["un triangle isocèle", "Un axe, pas de centre."], ["un losange (non carré)", "Il a aussi 2 axes."]]],
      ["exactement 1 axe de symétrie et pas de centre", pk([["un trapèze isocèle", ""], ["un triangle isocèle (non équilatéral)", ""], ["un cerf-volant", ""]]), [["un rectangle (non carré)", "2 axes et un centre."], ["un triangle équilatéral", "3 axes."], ["un parallélogramme quelconque", "Aucun axe."], ["un losange (non carré)", "2 axes et un centre."]]],
      ["exactement 3 axes de symétrie", ["un triangle équilatéral", ""], [["un carré", "4 axes."], ["un hexagone régulier", "6 axes."], ["un rectangle (non carré)", "2 axes."], ["un trapèze isocèle", "1 axe."]]]]);
    const others = shf(cas[2]).slice(0, 3);
    return QC("Quelle figure a " + cas[0] + " ?", [cas[1]].concat(others), cas[1][0][0].toUpperCase() + cas[1][0].slice(1) + " a " + cas[0] + ".", "axes-centre-qc"); };
  const axesRegulier = () => { const k = pk(["pentagone", "hexagone", "octogone", "heptagone"]), n = { pentagone: 5, hexagone: 6, octogone: 8, heptagone: 7 }[k];
    return Qv("Ce polygone est régulier (côtés et angles égaux). Combien a-t-il d'axes de symétrie ?", n, "Un polygone régulier a autant d'axes que de côtés : " + pl(n, "côté") + ", donc " + pl(n, "axe") + "." + (n % 2 ? " (Nombre impair : chaque axe passe par un sommet et par le milieu du côté opposé.)" : " (" + n / 2 + " par deux sommets opposés, " + n / 2 + " par les milieux de deux côtés opposés.)"),
      { ctx: "axes-regulier", fig: FIG.symFig(k), guide: [GS("Combien de côtés a ce polygone ?", n, M(n) + "."), GS("Nombre d'axes ?", n, "Autant que de côtés, " + pl(n, "axe") + ".")],
        traps: [TR(n % 2 ? 1 : n / 2, "Il n'y a pas que les axes par les sommets : compte aussi ceux qui passent par les milieux des côtés."), TR(2 * n, "Chaque axe passe par deux points de la figure : ne le compte pas deux fois.")] }); };
  add("isom", 1, [old("isom", 2, ["centre"]), old("isom", 1, ["nom3"]), old("isom", 1, ["translation-image"]), old("isom", 1, ["conserve-angle", "conserve-perimetre"], null, noRot), old("isom", 2, ["laquelle"]), () => pk2([axesFig, axesLettre])()]);
  add("isom", 2, [old("isom", 2, ["axe"]), old("isom", 2, ["centre"]), old("isom", 2, ["laquelle"]), old("isom", 1, ["translation-image"]), old("isom", 1, ["conserve-perimetre", "conserve-angle"], null, noRot), () => pk2([centreFig, centreLettres(5), axesRegulier])()]);
  add("isom", 3, [old("isom", 2, ["axe"]), old("isom", 2, ["centre"]), old("isom", 1, ["translation-image"]), old("isom", 1, ["nom3"]), old("isom", 2, ["laquelle"]), () => pk2([axesCentreQC, centreLettres(6)])()]);
  T9.isom = [["Reconnaître une isométrie", ["nom3", "laquelle"]], ["Retrouver l'axe ou le centre", ["axe", "centre"]], ["Image d'un point, propriétés conservées", ["translation-image", "conserve-angle", "conserve-perimetre"]], ["Axes et centre de symétrie d'une figure", ["axes-figure", "axes-lettre", "centre-figure", "centre-lettres", "axes-regulier", "axes-centre-qc", "centre-lettres-6"]]];
  C9.isom = ["Reconnaître, image par une translation, ce qui est conservé, axes d'une figure", "Axe, centre, quelle figure ? Centre de symétrie d'une figure", "Axe, centre, translations, axes et centre d'une figure (épreuve)"];

  // ======================= Chapitre 12. Diagrammes (lire un diagramme en colonnes, secteurs, moyennes) =======================
  const barres = (dur) => () => { const [titre, unite, cats] = pk([["Nombre de livres lus en un mois", "livres", ["Ana", "Ben", "Cléo", "Dan", "Eva"]], ["Élèves inscrits par activité", "élèves", ["foot", "danse", "chorale", "échecs", "théâtre"]], ["Visiteurs du musée par jour", "visiteurs", ["lun", "mar", "mer", "jeu", "ven"]]]), st = unite === "visiteurs" ? 50 : unite === "élèves" ? 2 : 1;
    const v = cats.map(() => st * R.int(2, 12)); if (new Set(v).size < 4) return null; const mx = Math.max(...v), W = 320, H = 170, bw = 40, Y = (y) => 140 - (y / (st * 12)) * 120;
    let s = '<line x1="34" y1="140" x2="314" y2="140" class="f-line"/><line x1="34" y1="140" x2="34" y2="12" class="f-line"/>';
    for (let g = 0; g <= 12; g += 2) s += '<line x1="30" y1="' + Y(g * st) + '" x2="314" y2="' + Y(g * st) + '" class="f-line" stroke-opacity=".25"/><text x="28" y="' + (Y(g * st) + 4) + '" class="f-txt" text-anchor="end" font-size="11">' + g * st + "</text>";
    v.forEach((y, i) => { s += '<rect x="' + (44 + i * 54) + '" y="' + Y(y) + '" width="' + bw + '" height="' + (140 - Y(y)) + '" class="f-accent" fill-opacity=".55"/><text x="' + (44 + i * 54 + bw / 2) + '" y="156" class="f-txt" text-anchor="middle" font-size="11">' + cats[i] + "</text>"; });
    const fig = '<svg class="fig" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="diagramme en colonnes" xmlns="http://www.w3.org/2000/svg">' + s + "</svg>";
    const k = dur ? pk([1, 2, 3]) : pk([1, 2]); let q, val, sol, g;
    if (k === 1) { const [i, j] = shf([0, 1, 2, 3, 4]).slice(0, 2); if (v[i] === v[j]) return null; const a = Math.max(v[i], v[j]) === v[i] ? i : j, b = a === i ? j : i; q = "Combien de " + unite + " de plus pour « " + cats[a] + " » que pour « " + cats[b] + " » ?"; val = v[a] - v[b]; sol = M(v[a] + " - " + v[b] + " = " + val) + "."; g = [GS("Valeur pour « " + cats[a] + " » ?", v[a], M(v[a]) + "."), GS("Différence ?", val, M(val) + ".")]; }
    else if (k === 2) { val = v.reduce((p, c) => p + c, 0); q = "Combien de " + unite + " en tout ?"; sol = M(v.join(" + ") + " = " + val) + "."; g = [GS("Total ?", val, M(val) + ".")]; }
    else { const tot = v.reduce((p, c) => p + c, 0); val = r6(tot / 5); if (!Number.isInteger(val * 10)) return null; q = "Quelle est la moyenne des cinq valeurs ?"; sol = "Total " + M(tot) + ", moyenne " + M(tot + " : 5 = " + D(val)) + "."; g = [GS("Total ?", tot, M(tot) + "."), GS("Moyenne ?", val, M(D(val)) + ".")]; }
    return Qv(titre + " (lis le diagramme). " + q, val, sol, { ctx: "barres", fig, guide: g, traps: [TR(mx, "C'est la plus grande valeur.")] }); };
  const moyAtteindre = () => { const n = pk([3, 4]), ns = Array.from({ length: n }, () => pk([3.5, 4, 4.5, 5, 5.5])), m = pk([4.5, 4.75, 5]), x = r6(m * (n + 1) - ns.reduce((a, b) => a + b, 0)); if (x < 3 || x > 6 || Math.round(x * 2) !== x * 2) return null;
    return Qv("Léa a obtenu les notes " + ns.map((t) => M(D(t))).join(" ; ") + ". Quelle note doit-elle obtenir au prochain test pour avoir exactement " + M(D(m)) + " de moyenne ?", x, "Il faut un total de " + M(D(m) + " \\cdot " + (n + 1) + " = " + D(r6(m * (n + 1)))) + " ; elle a déjà " + M(D(r6(ns.reduce((a, b) => a + b, 0)))) + " : il manque " + M(D(x)) + ".",
      { ctx: "moy-atteindre", guide: [GS("Total nécessaire pour " + (n + 1) + " notes ?", r6(m * (n + 1)), M(D(r6(m * (n + 1))))), GS("Total actuel ?", r6(ns.reduce((a, b) => a + b, 0)), M(D(r6(ns.reduce((a, b) => a + b, 0)))) + "."), GS("Note nécessaire ?", x, M(D(x)) + ".")], traps: [TR(m, "La moyenne visée n'est pas la note à obtenir."), TR(r6(m * n - ns.reduce((a, b) => a + b, 0)), "Avec la nouvelle note, il y a " + (n + 1) + " notes.")] }); };
  add("diagr", 1, [B("diagr", 1, /Calcule la moyenne/, "moyenne"), old("diagr", 1, ["v27-moy-somme"]), old("diagr", 1, ["v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut"]), barres(false), B("diagr", 2, /un secteur mesure/, "secteur-effectif")]);
  add("diagr", 2, [B("diagr", 2, /un secteur mesure/, "secteur-effectif"), barres(true), old("diagr", 1, ["v27-moy-somme"]), B("diagr", 3, /Notes d'un test/, "notes")]);
  add("diagr", 3, [B("diagr", 3, /Notes d'un test/, "notes"), barres(true), B("diagr", 2, /un secteur mesure/, "secteur-effectif"), moyAtteindre]);
  T9.diagr = [["Moyenne d'une série", ["moyenne", "v27-moy-somme", "v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut", "notes", "moy-atteindre"]], ["Lire un diagramme en colonnes", ["barres"]], ["Lire un diagramme circulaire", ["secteur-effectif"]]];
  C9.diagr = ["Moyennes, lire un diagramme en colonnes", "Secteurs, totaux et écarts lus, somme d'une série", "Moyenne pondérée, note à obtenir (épreuve)"];


  // ======================= 10–11.12 nuit (/contenu formes) : formes nouvelles des « Je sais… » les moins fournis =======================
  /* Critère 2 du must (≥ 9 formes par ligne « Je sais… ») : une AUTRE manière de poser la compétence (pas d'autres nombres),
     au niveau de la grille du 10.12 (N1 une étape de tête, N2 deux étapes ou petit contexte, N3 problème inverse / énoncé à
     comprendre). Ajoutées aux listes de niveaux ci-dessus (more), techniques T9 complétées (tech), formes par compétence :
     FORMES9 de tools/ref_co.py. Périodiques : tiers et neuvièmes seulement (tools/niveau_910.md). */
  const more = (id, lv, ...f) => A9[id][lv].push(...f);
  const tech = (id, i, ...c) => T9[id][i][1].push(...c);
  const V = (ctx, q, v, sol, g, tr, o) => Qv(q, v, sol, Object.assign({ ctx, guide: g, traps: tr }, o || {}));
  const F = (a, b) => "\\frac{" + a + "}{" + b + "}";
  const QL = (q, labs, k, sol, ctx) => { sol = sol + " Réponse : " + k + "."; const x = TRX.QN(q + "<br>Tape " + labs.map((l, i) => (i + 1) + " pour " + l).join(", ") + ".", k, sol, { ctx, guide: [TRX.GR("Numéro ?", k, sol)], traps: [] }); x.choix = labs.length; x.shownOk = true; x.co = [9]; return x; };
  const gcd9 = (a, b) => (b ? gcd9(b, a % b) : a);
  const NOMR = { 10: "dixièmes", 100: "centièmes", 1000: "millièmes" };

  // --- 9NO1.02 décimal ↔ fraction décimale (decread) ---
  const fdDen = () => { const k = pk([10, 100, 1000]), n = R.int(k === 10 ? 11 : 101, k === 1000 ? 9999 : 999); if (n % 10 === 0) return null; const v = r6(n / k), c = String(k).length - 1;
    return V("fd-den", "Complète : " + M(D(v) + " = " + F(n, "\\ ?\\ ")), k, M(D(v)) + " a " + c + " chiffre" + (c > 1 ? "s" : "") + " après la virgule : on compte des " + NOMR[k] + ", " + M(D(v) + " = " + F(n, k)) + ".",
      [GS("Combien de chiffres après la virgule ?", c, M(c) + " : des " + NOMR[k] + ".")], [TR(k * 10, "Tu t'es trompé d'un rang : le nombre de chiffres après la virgule donne le nombre de zéros du dénominateur."), TR(k / 10, "Le dernier chiffre est au rang des " + NOMR[k] + ".")]); };
  const fdQcm = () => { const a = R.int(1, 9), b = R.int(1, 9), v = r6(a + b / 100);
    return QC("Quelle écriture est égale à " + M(D(v)) + " ?", [[M(F(a * 100 + b, 100)), ""], [M(F(a * 10 + b, 10)), M(F(a * 10 + b, 10) + " = " + D(r6((a * 10 + b) / 10))) + " : le 0 des dixièmes compte."], [M(F(a * 100 + b, 10)), M(F(a * 100 + b, 10) + " = " + D(r6((a * 100 + b) / 10))) + "."], [M(F(a * 10 + b, 100)), M(F(a * 10 + b, 100) + " = " + D(r6((a * 10 + b) / 100))) + "."]],
      M(D(v)) + " a deux chiffres après la virgule : " + M(D(v) + " = " + F(a * 100 + b, 100)) + ".", "fd-qcm", false, [GS("Combien de centièmes en tout dans " + M(D(v)) + " ?", a * 100 + b, M(D(v) + " = " + (a * 100 + b)) + " centièmes.")]); };
  const fdIntrus = () => { const a = R.int(0, 9), d = R.int(1, 9), v = r6(a + d / 10), w = pk([r6(a / 10 + d / 100), r6(a + d / 100)]), wn = Math.round(w * 100);
    return QC("Une seule de ces fractions n'est PAS égale à " + M(D(v)) + ". Laquelle ?", [[M(F(wn, 100)), ""], [M(F(a * 10 + d, 10)), "Elle vaut bien " + Dt(v) + "."], [M(F(a * 100 + d * 10, 100)), "Elle vaut bien " + Dt(v) + " (le 0 à la fin ne change rien)."], [M(F(a * 1000 + d * 100, 1000)), "Elle vaut bien " + Dt(v) + "."]],
      M(F(wn, 100) + " = " + D(w)) + ", pas " + M(D(v)) + " ; les trois autres valent " + M(D(v)) + ".", "fd-intrus", false, [GS("Combien de centièmes en tout dans " + M(D(v)) + " ?", a * 100 + d * 10, M(D(v) + " = " + (a * 100 + d * 10)) + " centièmes ; une fraction sur 100 doit avoir ce numérateur.")]); };
  const fdAmpl = () => { const [d, k] = pk([[2, 5], [4, 25], [5, 2], [20, 5], [25, 4], [50, 2], [8, 125]]); let n = R.int(1, 2 * d - 1); if (n % d === 0 || gcd9(n, d) > 1 || (d === 2 && n === 1)) return null; const v = r6(n / d), K = d * k;
    return V("fd-ampl", "Écris " + M(F(n, d)) + " sous forme de fraction décimale, puis donne le nombre décimal.", v, "On amplifie par " + M(k) + " : " + M(F(n, d) + " = " + F(n * k, K) + " = " + D(v)) + ".",
      [GS("Par quel nombre amplifier pour obtenir un dénominateur " + K + " ?", k, M(d + " \\cdot " + k + " = " + K) + "."), GS("Numérateur ?", n * k, M(n + " \\cdot " + k + " = " + n * k) + "."), GS("Nombre décimal ?", v, M(D(v)) + ".")],
      [TR(+(n + "." + d), "Une fraction n'est pas « numérateur virgule dénominateur » : amplifie jusqu'à 10, 100 ou 1000."), TR(r6(d / n), "C'est " + d + " : " + n + ", pas " + n + " : " + d + ".")]); };
  const fdCompare = () => { const p = R.int(12, 88), t = Math.round(p / 10) + pk([0, 0, -1, 1]); if (t < 1 || t > 9 || p % 10 === 0) return null; const x = p / 100, y = t / 10, mx = Math.max(x, y), dec = R.rand() < 0.5;
    const A = dec ? M(D(x)) : M(F(p, 100)), B = dec ? M(F(t, 10)) : M(D(y));
    return V("fd-compare", "Quel est le plus grand : " + A + " ou " + B + " ? Écris-le en nombre décimal.", mx, "En nombres décimaux : " + M(D(x)) + " et " + M(D(y)) + " ; " + M(D(y) + " = " + D(r6(t / 10)).replace(/$/, "") + "0") + ", donc le plus grand est " + M(D(mx)) + ".",
      [GS(M(dec ? F(t, 10) : F(p, 100)) + " en nombre décimal ?", dec ? y : x, M(D(dec ? y : x)) + "."), GS("Le plus grand ?", mx, M(D(mx)) + ".")], [TR(Math.min(x, y), "Tu as gardé le plus petit des deux : écris-les tous deux en nombres décimaux, puis compare les dixièmes.")]); };
  const FDM = [["Une recette demande " , " kg de farine. Combien de kilogrammes, en nombre décimal ?", "kg"], ["Un ruban mesure ", " m. Écris sa longueur en mètres, en nombre décimal.", "m"], ["Une gourde contient ", " L d'eau. Combien de litres, en nombre décimal ?", "L"], ["Un sentier mesure ", " km. Écris sa longueur en kilomètres, en nombre décimal.", "km"]];
  const fdMesure = () => { const [a, b, u] = pk(FDM), k = pk([100, 1000]), n = k === 100 ? R.int(101, 999) : R.int(1001, 4999); if (n % 10 === 0) return null; const v = r6(n / k);
    return V("fd-mesure", a + M(F(n, k)) + b, v, M(F(n, k) + " = " + D(v)) + " : " + M(n) + " " + NOMR[k] + " de " + u + ".", [GS("Combien de chiffres après la virgule ?", String(k).length - 1, NOMR[k] + ".")], [TR(r6(n / (k * 10)), "Divise par " + k + " seulement."), TR(r6(n / (k / 10)), "Le dénominateur est " + k + ".")]); };
  const fdSomme = () => { const a = R.int(2, 9), b = R.int(11, 99); if (b % 10 === 0) return null; const v = r6(a / 10 + b / 100);
    return V("fd-somme", "Calcule " + M(F(a, 10) + " + " + F(b, 100)) + " et donne le résultat en nombre décimal.", v, M(F(a, 10) + " = " + D(a / 10)) + " et " + M(F(b, 100) + " = " + D(b / 100)) + ", donc " + M(D(a / 10) + " + " + D(b / 100) + " = " + D(v)) + ".",
      [GS(M(F(a, 10)) + " en nombre décimal ?", a / 10, M(D(a / 10)) + "."), GS(M(F(b, 100)) + " en nombre décimal ?", b / 100, M(D(b / 100)) + "."), GS("Somme ?", v, M(D(v)) + ".")], [TR(r6((a + b) / 110), "On n'additionne pas les numérateurs et les dénominateurs."), TR(r6((a + b) / 100), M(F(a, 10)) + " = " + M(F(a * 10, 100)) + " : des dixièmes, pas des centièmes.")]); };
  more("decread", 1, fdDen, fdQcm); more("decread", 2, fdIntrus, fdMesure, fdCompare); more("decread", 3, fdAmpl, fdSomme);
  tech("decread", 2, "fd-den", "fd-qcm", "fd-intrus", "fd-mesure", "fd-compare", "fd-ampl", "fd-somme");

  // --- 9NO1.04 droite graduée, 9NO1.05 comparer (deccomp) ---
  const DG = (n, labs, pts) => { const X = (j) => r6(20 + (j * 280) / n); let s = '<line x1="10" y1="40" x2="310" y2="40" class="f-line"/>';
    for (let j = 0; j <= n; j++) s += '<line x1="' + X(j) + '" y1="34" x2="' + X(j) + '" y2="46" class="f-line"/>';
    labs.forEach(([j, t]) => (s += '<text x="' + X(j) + '" y="66" class="f-txt" text-anchor="middle" font-size="13">' + t + "</text>"));
    pts.forEach(([j, t]) => (s += '<circle cx="' + X(j) + '" cy="40" r="4.5" class="f-accent"/><text x="' + X(j) + '" y="24" class="f-txt f-accent" text-anchor="middle" font-size="14">' + t + "</text>"));
    return '<svg class="fig" viewBox="0 0 320 76" role="img" aria-label="droite graduée" xmlns="http://www.w3.org/2000/svg">' + s + "</svg>"; };
  const drLettre = () => { const a = R.int(2, 28), ks = shf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), i = R.int(0, 2), v = r6(a + ks[i] / 10), L = ["A", "B", "C"];
    const x = QL("Sur cette droite graduée, l'intervalle de " + M(a) + " à " + M(a + 1) + " est partagé en 10 parts égales. Quel point est placé en " + M(D(v)) + " ?", L, i + 1, "Chaque graduation vaut " + M("0{,}1") + " : " + M(D(v)) + " est à " + ks[i] + " graduations de " + M(a) + ", c'est le point " + L[i] + ".", "droite-lettre"); x.guide.unshift(GS("Combien de graduations après " + a + " faut-il compter ?", ks[i], M(D(v) + " - " + a + " = " + D(ks[i] / 10)) + ", soit " + ks[i] + " graduations de 0,1."));
    x.fig = DG(10, [[0, a], [10, a + 1]], ks.map((k, j) => [k, L[j]])); return x; };
  const drPlacer = () => { const a = r6(R.int(11, 89) / 10), k = R.int(2, 9), v = r6(a + k / 100);
    return V("droite-placer", "On veut placer " + M(D(v)) + " sur cette droite graduée. Combien de graduations après " + M(D(a)) + " faut-il compter ?", k, "L'intervalle " + M("0{,}1") + " est partagé en 10 : une graduation vaut " + M("0{,}01") + ". " + M(D(v) + " - " + D(a) + " = " + D(k / 100)) + ", soit " + k + " graduations.",
      [GS("Que vaut une graduation ?", 0.01, M("0{,}1 : 10 = 0{,}01") + "."), GS("Combien de graduations ?", k, M(k) + ".")], [TR(k * 10, "Une graduation vaut un centième ici.")], { fig: DG(10, [[0, Dt(a)], [10, Dt(r6(a + 0.1))]], []) }); };
  const drEcart = () => { const fin = R.rand() < 0.5, p = fin ? 0.01 : 0.1, a = fin ? r6(R.int(201, 899) / 100) : r6(R.int(21, 89) / 10), k = R.int(6, 19), b = r6(a + k * p);
    return V("droite-ecart", "Sur une droite graduée de " + M(D(p)) + " en " + M(D(p)) + ", le point " + M("A") + " est en " + M(D(a)) + " et le point " + M("B") + " en " + M(D(b)) + ". Combien de graduations (de " + M(D(p)) + ") faut-il franchir pour aller de " + M("A") + " à " + M("B") + " ?", k,
      "Écart " + M(D(b) + " - " + D(a) + " = " + D(r6(k * p))) + ", et " + M(D(r6(k * p)) + " : " + D(p) + " = " + k) + ".", [GS("Écart entre les deux nombres ?", r6(k * p), M(D(r6(k * p))) + "."), GS("Combien de graduations de " + Dt(p) + " ?", k, M(k) + ".")], [TR(k + 1, "On compte les intervalles franchis, pas les traits."), TR(r6(k * p), "C'est l'écart ; divise-le par la valeur d'une graduation.")]); };
  const drFrac = () => { const a = R.int(1, 9), k = R.int(1, 9), n = a * 10 + k;
    return V("droite-frac", "Sur cette droite, l'intervalle de " + M(a) + " à " + M(a + 1) + " est partagé en 10 parts égales. Le point " + M("A") + " correspond à " + M(F("?", 10)) + ". Complète le numérateur.", n, M("A") + " est en " + M(D(r6(n / 10)) + " = " + F(n, 10)) + " : " + M(n) + " dixièmes.",
      [GS("Nombre décimal au point A ?", r6(n / 10), M(D(r6(n / 10))) + "."), GS("Combien de dixièmes en tout ?", n, M(n) + ".")], [TR(k, "Compte tous les dixièmes depuis 0 : " + a + " unités font " + a * 10 + " dixièmes.")], { fig: DG(10, [[0, a], [10, a + 1]], [[k, "A"]]) }); };
  const drReperes = () => { const p = pk([0.2, 0.5, 0.05, 0.02]), i = R.int(1, 3), j = i + R.int(3, 5), a = r6(R.int(1, 30) * p), b = r6(a + (j - i) * p), k = pk([0, j + 1, j + 2, 10].filter((x) => x !== i && x !== j && x <= 10)), v = r6(a + (k - i) * p);
    if (v < 0) return null;
    return V("droite-reperes", "Sur cette droite graduée, deux graduations portent un nombre : " + M(D(a)) + " et " + M(D(b)) + ". Quel nombre correspond au point " + M("A") + " ?", v, "Entre " + M(D(a)) + " et " + M(D(b)) + " il y a " + (j - i) + " graduations : chacune vaut " + M(D(r6(b - a)) + " : " + (j - i) + " = " + D(p)) + ". " + M("A") + " est " + Math.abs(k - i) + " graduation" + (Math.abs(k - i) > 1 ? "s" : "") + (k > i ? " à droite" : " à gauche") + " de " + M(D(a)) + " : " + M(D(v)) + ".",
      [GS("Que vaut une graduation ?", p, M(D(p)) + "."), GS("Nombre au point A ?", v, M(D(v)) + ".")], [TR(r6(a + (k - i) * 0.1), "Une graduation ne vaut pas forcément 0,1 : calcule-la avec les deux nombres donnés."), TR(r6(a + (k - i + (k > i ? 1 : -1)) * p), "Compte les intervalles, pas les traits.")], { fig: DG(10, [[i, Dt(a)], [j, Dt(b)]], [[k, "A"]]) }); };
  const drCm = () => { const a = r6(R.int(11, 49) / 10), d = R.int(4, 19), b = r6(a + d / 10), e = pk([1, 2]);
    return V("droite-cm", "Sur une droite graduée, " + (e === 1 ? "1 cm" : "2 cm") + " représente " + M("0{,}1") + ". On place " + M(D(a)) + " et " + M(D(b)) + ". À quelle distance (en cm) les deux points sont-ils l'un de l'autre ?", d * e, "Écart " + M(D(b) + " - " + D(a) + " = " + D(d / 10)) + ", soit " + M(d) + " fois " + M("0{,}1") + " : " + M(d + " \\cdot " + e + " = " + d * e) + " cm.",
      [GS("Écart entre les deux nombres ?", r6(d / 10), M(D(d / 10)) + "."), GS("Combien de fois 0,1 ?", d, M(d) + "."), GS("Distance en cm ?", d * e, M(d * e) + " cm.")], [TR(r6(d / 10), "C'est l'écart entre les nombres, pas la distance en cm."), TR(e === 1 ? d * 2 : d, "Une graduation de 0,1 mesure " + e + " cm.")]); };
  const decEgaux = () => { const a = R.int(1, 19), d = R.int(1, 9), v = r6(a + d / 10);
    return QC("Un seul de ces nombres n'est PAS égal aux autres. Lequel ?", [[M(D(r6(a + d / 100))), "C'est " + Dt(r6(a + d / 100)) + " : le chiffre " + d + " est au rang des centièmes."], [M(D(v)), ""], [M(D(v) + "0"), ""], [M(D(v) + "00"), ""]].map((o, i, A) => (i === 0 ? [o[0], ""] : [o[0], "Les zéros à la fin de la partie décimale ne changent pas le nombre : celui-ci est égal à deux autres."])),
      "Ajouter des zéros à la fin de la partie décimale ne change pas le nombre ; " + M(D(r6(a + d / 100))) + " est différent (" + d + " centièmes).", "egaux", false, [GS("Combien de centièmes en tout dans " + M(D(v)) + " ?", a * 100 + d * 10, M(D(v) + " = " + (a * 100 + d * 10)) + " centièmes : compte ceux de chaque nombre.")]); };
  const chiffreManq = () => { const u = R.int(1, 9), t = R.int(2, 8), c = R.int(1, 9), z = R.int(1, 9), big = R.rand() < 0.5;
    /* u,■z < u,tc : ■ ≤ t − 1 si z ≥ c, ■ ≤ t sinon ; plus grand chiffre. u,■z > u,tc : plus petit chiffre */
    const ans = big ? (z < c ? t : t - 1) : (z > c ? t : t + 1); if (ans < 1 || ans > 9 || z === c) return null;
    return V("chiffre-manquant", "Par quel chiffre peut-on remplacer ■ pour que " + M(u + "{,}■" + z + (big ? " < " : " > ") + u + "{,}" + t + c) + " ? Donne le plus " + (big ? "grand" : "petit") + " possible.", ans,
      "On compare les dixièmes, puis les centièmes : avec ■ = " + ans + ", " + M(u + "{,}" + ans + z + (big ? " < " : " > ") + u + "{,}" + t + c) + " ; avec " + (big ? ans + 1 : ans - 1) + ", ce n'est plus vrai.",
      [GS("Chiffre des dixièmes de " + M(u + "{,}" + t + c) + " ?", t, M(t) + "."), GS("Le chiffre cherché ?", ans, M(ans) + ".")], [TR(t, "Avec ce chiffre, les dixièmes sont égaux : compare encore les centièmes."), TR(big ? 9 : 0, "Il faut que l'inégalité reste vraie.")]); };
  more("deccomp", 1, drLettre, drPlacer, decEgaux); more("deccomp", 2, drEcart, drFrac, chiffreManq); more("deccomp", 3, drReperes, drCm, chiffreManq);
  tech("deccomp", 2, "droite-lettre", "droite-placer", "droite-ecart", "droite-frac", "droite-reperes", "droite-cm"); tech("deccomp", 0, "egaux", "chiffre-manquant");

  // --- 9NO2.01 livrets (tradexpr) ---
  const livret = () => { const k = R.int(3, 9), [a, b] = shf([2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== k)).slice(0, 2), p = k * a, q = k * b;
    const L = [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((m) => [p, q].every((n) => n % m === 0 && n / m <= 10)); if (L.length !== 1) return null;
    return V("livret", "Dans les livrets de 2 à 10 (de " + M("1 \\cdot n") + " à " + M("10 \\cdot n") + "), quel livret contient à la fois " + M(p) + " et " + M(q) + " ?", k, M(p + " = " + a + " \\cdot " + k) + " et " + M(q + " = " + b + " \\cdot " + k) + " : c'est le livret de " + k + ".",
      [GS(M(p) + " = ? " + M("\\cdot " + k), a, M(a) + "."), GS("Le livret ?", k, M(k) + ".")], [TR(a, "Tu as donné l'autre facteur de " + p + " : cherche un livret qui contient aussi " + q + "."), TR(b, "Le livret de " + b + " contient " + q + " mais pas " + p + ".")]); };
  more("tradexpr", 1, livret); tech("tradexpr", 3, "livret");

  // --- 9NO2.08 calculatrice (prio) ---
  const touches = () => { const a = R.int(2, 19), b = R.int(2, 19), c = R.int(2, 9), s = R.rand() < 0.5, K = (t) => M(t.replace(/:/g, "\\div"));
    const o = s ? [["(" + a + " + " + b + ") : " + c, ""], [a + " + " + b + " : " + c, "La calculatrice divise d'abord " + b + " par " + c + "."], [a + " + (" + b + " : " + c + ")", "Ces parenthèses entourent seulement " + b + " ÷ " + c + " : elles ne regroupent pas le numérateur."], ["(" + a + " + " + b + " : " + c + ")", "Ces parenthèses ne changent rien : la calculatrice divise encore " + b + " par " + c + " en premier."]]
      : [[a + " : (" + b + " + " + c + ")", ""], [a + " : " + b + " + " + c, "La calculatrice divise " + a + " par " + b + " puis ajoute " + c + "."], ["(" + a + " : " + b + ") + " + c, "Ici, " + a + " est divisé par " + b + " seulement : il faut diviser par toute la somme."], [a + " : (" + b + ") + " + c, "Les parenthèses doivent entourer tout le dénominateur."]];
    return QC("Pour calculer " + M(s ? F(a + " + " + b, c) : F(a, b + " + " + c)) + " sur une calculatrice, quelle suite de touches faut-il taper (puis « = ») ?", o.map(([t, m]) => [K(t), m]), "La barre de fraction groupe " + (s ? "le numérateur" : "le dénominateur") + " : il faut des parenthèses autour.", "touches", false, [GS("Quel nombre faut-il obtenir ? Calcule " + M(s ? F(a + " + " + b, c) : F(a, b + " + " + c)) + " (arrondi au centième).", Math.round((s ? (a + b) / c : a / (b + c)) * 100) / 100, M(D(Math.round((s ? (a + b) / c : a / (b + c)) * 100) / 100)) + " : la bonne suite de touches donne ce nombre.", 0.01)]); };
  const calcCarre = () => { const a = R.int(2, 15), b = R.int(3, 9), v = a + b * b;
    return V("calc-carre", "Léa tape " + M(a + " + " + b + "^2") + " puis « = » sur sa calculatrice. Quel nombre s'affiche ?", v, "La calculatrice respecte les priorités : le carré d'abord, " + M(b + "^2 = " + b * b) + ", puis " + M(a + " + " + b * b + " = " + v) + ".",
      [GS(M(b + "^2") + " = ?", b * b, M(b * b) + "."), GS("Nombre affiché ?", v, M(v) + ".")], [TR((a + b) ** 2, "Le carré porte sur " + b + " seulement : la calculatrice ne l'applique pas à la somme."), TR(a + 2 * b, M(b + "^2 = " + b + " \\cdot " + b) + ", pas " + M("2 \\cdot " + b) + ".")]); };
  const calcParen = () => { const a = R.int(3, 19), b = R.int(2, 15), c = R.int(3, 9), v = (a + b) * c;
    return V("calc-paren", "Pour calculer « la somme de " + a + " et de " + b + ", multipliée par " + c + " », Noé tape " + M(a + " + " + b + " \\cdot " + c) + " puis « = ». Il n'obtient pas le bon résultat. Quel résultat aurait-il dû obtenir ?", v,
      "La somme doit être calculée d'abord : il fallait taper " + M("(" + a + " + " + b + ") \\cdot " + c) + " = " + M(v) + ". Sans parenthèses, la calculatrice affiche " + M(a + b * c) + ".", [GS("La somme ?", a + b, M(a + b) + "."), GS("Multipliée par " + c + " ?", v, M(v) + ".")], [TR(a + b * c, "C'est ce que la calculatrice affiche sans parenthèses.")]); };
  const CARS = [["élèves", "cars de ", " places"], ["randonneurs", "minibus de ", " places"], ["supporters", "bus de ", " places"]];
  const calcQuot = (lv) => () => { const [g, v1, v2] = pk(CARS), p = pk([15, 18, 24, 48, 52]), n = R.int(3, 9) * p + R.int(2, p - 2), q = Math.ceil(n / p), r = q * p - n, z = (n / p).toFixed(4).replace(".", ",");
    if (lv === 2) return V("calc-quotient", "Pour transporter " + M(D(n)) + " " + g + " dans des " + v1 + M(p) + v2 + ", Léo tape " + M(n + " \\div " + p) + " et lit " + z + "… Combien de véhicules faut-il ?", q, "Le quotient n'est pas entier : " + Math.floor(n / p) + " véhicules pleins ne suffisent pas, il en faut " + M(q) + ".", [GS("Partie entière du quotient ?", Math.floor(n / p), M(Math.floor(n / p)) + "."), GS("Véhicules nécessaires ?", q, M(q) + " (un de plus pour les derniers).")], [TR(Math.floor(n / p), "Il resterait des " + g + " à pied : il faut un véhicule de plus.")]);
    return V("calc-quotient", "Pour transporter " + M(D(n)) + " " + g + " dans des " + v1 + M(p) + v2 + ", Léo tape " + M(n + " \\div " + p) + " et lit " + z + "… Combien de places resteront libres si on prend juste assez de véhicules ?", r, "Il faut " + M(q) + " véhicules (" + Math.floor(n / p) + " ne suffisent pas) : " + M(q + " \\cdot " + p + " = " + q * p) + " places, " + M(q * p + " - " + n + " = " + r) + " libres.",
      [GS("Véhicules nécessaires ?", q, M(q) + "."), GS("Places en tout ?", q * p, M(q * p) + "."), GS("Places libres ?", r, M(r) + ".")], [TR(n - Math.floor(n / p) * p, "C'est le nombre de " + g + " dans le dernier véhicule, pas les places libres."), TR(+z.split(",")[1].slice(0, 2), "Les chiffres après la virgule ne sont pas un nombre de places.")]); };
  const calcEstim = () => { const a = r6(R.int(31, 89) + pk([0.2, 0.4, 0.5, 0.8])), b = R.int(12, 58), v = r6(a * b);
    return QC("Sans faire le calcul exact, quel résultat est le seul possible pour " + M(D(a) + " \\cdot " + b) + " ?", [[M(D(v)), ""], [M(D(r6(v / 10))), "Trop petit : " + Math.round(a) + " · " + b + " fait environ " + Math.round(a) * b + "."], [M(D(r6(v * 10))), "Trop grand : " + Math.round(a) + " · " + b + " fait environ " + Math.round(a) * b + "."], [M(D(r6(a + b))), "C'est une somme, pas un produit."]],
      "Estimation : " + M(Math.round(a) + " \\cdot " + b + " \\approx " + Math.round(a) * b) + " ; seul " + M(D(v)) + " est de cet ordre.", "calc-estimer"); };
  const calcPuiss = () => { const a = R.int(2, 5), n = a === 2 ? R.int(4, 6) : a === 5 ? 3 : R.int(3, 4), v = a ** n;
    return V("calc-puiss", "Pour calculer " + M(a + "^" + n) + ", Mia tape " + M(a + " \\cdot " + n) + " sur sa calculatrice. Quel résultat aurait-elle dû obtenir ?", v, M(a + "^" + n) + " = " + M(Array(n).fill(a).join(" \\cdot ") + " = " + v) + " : on multiplie " + n + " facteurs " + a + ", pas " + a + " par " + n + ".",
      [GS(M(a + "^" + n) + " = ?", v, M(v) + ".")], [TR(a * n, "C'est ce qu'a tapé Mia : " + a + "^" + n + " n'est pas " + a + " · " + n + "."), TR(n ** a, "Les rôles sont inversés : base " + a + ", exposant " + n + ".")]); };
  more("prio", 1, calcCarre, calcPuiss, touches); more("prio", 2, calcParen, calcQuot(2), calcEstim); more("prio", 3, calcQuot(3), touches);
  tech("prio", 3, "touches", "calc-carre", "calc-paren", "calc-quotient", "calc-estimer", "calc-puiss");

  // --- 9GM1 unités (ulong, uaire, uvol) ---
  const mixte = () => { const k = pk([["m", "cm", 100], ["kg", "g", 1000], ["km", "m", 1000], ["L", "cL", 100]]), a = R.int(2, 9), b = k[2] === 100 ? R.int(1, 99) : pk([R.int(1, 9) * 10, R.int(11, 99), R.int(101, 999)]); if (b % 10 === 0 && b < 100 && k[2] === 1000) return null; const v = r6(a + b / k[2]);
    return V("mixte", "Écris en " + k[0] + " : " + M(a + "\\ \\text{" + k[0] + "}\\ " + b + "\\ \\text{" + k[1] + "}") + ".", v, M(b + "\\ \\text{" + k[1] + "} = " + D(r6(b / k[2])) + "\\ \\text{" + k[0] + "}") + ", donc " + M(D(v) + "\\ \\text{" + k[0] + "}") + ".",
      [GS(M(b + "\\ \\text{" + k[1] + "}") + " en " + k[0] + " ?", r6(b / k[2]), M(D(r6(b / k[2])) + "\\ \\text{" + k[0] + "}") + "."), GS("Total en " + k[0] + " ?", v, M(D(v)) + ".")], [TR(+(a + "." + b), "Il y a " + k[2] + " " + k[1] + " dans 1 " + k[0] + " : " + b + " " + k[1] + " = " + Dt(r6(b / k[2])) + " " + k[0] + ".")]); };
  const cmpLong = () => { const masse = R.rand() < 0.5, d = R.int(3, 9), base = d * 100, U = masse ? ["kg", "g", "t"] : ["km", "m", "cm"];
    /* 18.12 (/contenu, lecture 9e ch. 2, reste) : le corrigé écrit les quatre mesures converties dans la même unité (x[1] = valeur en kg ou en m). */
    const e1 = base - 10 * R.int(1, 5), e2 = 10 * d + R.int(1, 9), e3 = base - R.int(1, 9) * 10, mil = (x) => D(x).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}");
    const o = masse ? [[M(D(d / 10) + "\\ \\text{t}"), base], [M(D(e1) + "\\ \\text{kg}"), e1], [M(D(e2) + "\\ \\text{kg}"), e2], [M(mil(e3 * 1000) + "\\ \\text{g}"), e3]]
      : [[M(D(d / 10) + "\\ \\text{km}"), base], [M(D(e1) + "\\ \\text{m}"), e1], [M(mil(e2 * 100) + "\\ \\text{cm}"), e2], [M(mil(e3 * 1000) + "\\ \\text{mm}"), e3]];
    const u = masse ? "kg" : "m", conv = o.map((x) => x[0].includes("\\text{" + u + "}") ? M(D(x[1]) + "\\ \\text{" + u + "}") : M(x[0].replace(/^\\\(|\\\)$/g, "") + " = " + D(x[1]) + "\\ \\text{" + u + "}")).join(" ; ");
    return QC("Quelle " + (masse ? "masse" : "longueur") + " est la plus grande ?", o.map((x, i) => [x[0], i ? "Convertis tout dans la même unité (" + u + ") avant de comparer." : ""]), "En " + u + " : " + conv + ". La plus grande est " + o[0][0] + ".", "comparer", false, [GS(masse ? "1 t = combien de kg ?" : "1 km = combien de m ?", 1000, masse ? "1 t = 1'000 kg : convertis chaque masse en kg." : "1 km = 1'000 m : convertis chaque longueur en m.")]); };
  const AIRES = [["m²", "dm²", 100], ["dm²", "cm²", 100], ["km²", "ha", 100], ["ha", "m²", 10000], ["cm²", "mm²", 100], ["a", "m²", 100]];
  const TU = (w) => "\\ \\text{" + w.replace("²", "") + "}" + (w.includes("²") ? "^2" : "");
  const aireQcm = () => { const [u, w, f] = pk(AIRES), a = pk([R.int(2, 9), r6(R.int(12, 95) / 10)]), T = (x) => M(D(r6(x)).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + TU(w));
    const bad = [f / 10, f * 10, f === 100 ? 1000 * 10 : 100].filter((x) => x !== f);
    return QC("Quelle aire est égale à " + M(D(a) + TU(u)) + " ?", [[T(a * f), ""]].concat(bad.slice(0, 3).map((x) => [T(a * x), "Tu as multiplié par " + M(D(x)) + " : compte les rangs entre " + u + " et " + w + " ; pour les aires, chaque rang compte " + M("100") + "."]) /* 18.12 (lecture critique, n° 4) : nommer l'erreur, pas le facteur juste */), "1 " + u + " = " + f + " " + w + ", donc " + M(D(a) + TU(u)) + " = " + T(a * f) + ".", "egal-qcm", false, [GS("1 " + u + " = combien de " + w + " ?", f, "1 " + u + " = " + f + " " + w + ".")]); };
  const aireCmp = () => { const x = R.int(35, 65), y = x + pk([-6, -3, 4, 7]), z = x + pk([-5, -2, 2, 5]); if (new Set([x, y, z]).size < 3) return null; const mx = Math.max(x, y, z);
    return V("comparer", "Compare ces aires : " + M(D(x / 100) + "\\ \\text{m}^2") + " ; " + M(D(y * 100).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + "\\ \\text{cm}^2") + " ; " + M(z + "\\ \\text{dm}^2") + ". Laquelle est la plus grande ? Donne-la en dm².", mx,
      "En dm² : " + M(x + " ; " + y + " ; " + z) + " (1 m² = 100 dm², 100 cm² = 1 dm²). La plus grande : " + M(mx + "\\ \\text{dm}^2") + ".", [GS(M(D(x / 100) + "\\ \\text{m}^2") + " en dm² ?", x, M(x) + "."), GS(M(D(y * 100).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + "\\ \\text{cm}^2") + " en dm² ?", y, M(y) + "."), GS("La plus grande, en dm² ?", mx, M(mx) + ".")], [TR(y * 100, "Donne la réponse en dm²."), TR(Math.min(x, y, z), "C'est la plus petite.")]); };
  const VOLS = [["dm³", "L", 1], ["cm³", "mL", 1], ["m³", "L", 1000], ["L", "cm³", 1000], ["dL", "cm³", 100]];
  const volQcm = () => { const [u, w, f] = pk(VOLS), a = pk([R.int(2, 9), r6(R.int(12, 95) / 10)]), T = (x) => M(D(r6(x)).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + "\\ \\text{" + w + "}");
    const bad = [f * 10, f === 1 ? 0.1 : f / 10, f === 1 ? 100 : f * 100];
    return QC("Quelle quantité est égale à " + M(D(a) + "\\ \\text{" + u + "}") + " ?", [[T(a * f), ""]].concat(bad.map((x) => [T(a * x), (x < 1 ? "Tu as divisé par " + M(D(r6(1 / x))) : "Tu as multiplié par " + M(D(x))) + " : relis le lien entre " + u + " et " + w + " (volume et capacité : un litre est le volume d'un cube de 1 dm de côté)."]) /* 18.12 (lecture critique, n° 4) */), "1 " + u + " = " + f + " " + w + ", donc " + M(D(a) + "\\ \\text{" + u + "}") + " = " + T(a * f) + ".", "egal-qcm", false, [GS("1 " + u + " = combien de " + w + " ?", f, "1 " + u + " = " + D(f).replace("{,}", ",") + " " + w + ".")]); };
  const verres = () => { const c = pk([1, 1.5, 2, 2.5, 3]), g = pk([20, 25, 30, 15]), n = r6((c * 100) / g); if (!Number.isInteger(n)) return null; const [a, b] = pk([["Une carafe", "verres"], ["Une bouteille", "gobelets"], ["Une théière", "tasses"]]);
    return V("verres", a + " contient " + M(D(c) + "\\ \\text{L}") + ". Combien de " + b + " de " + M(g + "\\ \\text{cL}") + " peut-on remplir ?", n, M(D(c) + "\\ \\text{L} = " + c * 100 + "\\ \\text{cL}") + " ; " + M(c * 100 + " : " + g + " = " + n) + ".",
      [GS(M(D(c) + "\\ \\text{L}") + " en cL ?", c * 100, M(c * 100) + " cL."), GS("Nombre de " + b + " ?", n, M(n) + ".")], [TR(r6((c * 10) / g), "1 L = 100 cL, pas 10 cL."), TR(r6(c * g), "On divise la capacité totale par celle d'un " + b.slice(0, -1) + ".")]); };
  const aquarium = () => { const L = pk([40, 50, 60, 80, 100]), l = pk([20, 25, 30, 40]), h = pk([30, 40, 50]), V0 = L * l * h, b = pk([1.5, 2, 2.5]), n = r6(V0 / 1000 / b); if (!Number.isInteger(n)) return null;
    return V("aquarium", "Un aquarium contient " + M(D(V0).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + "\\ \\text{cm}^3") + " d'eau. Combien de bidons de " + M(D(b) + "\\ \\text{L}") + " faut-il pour le remplir ?", n, M(D(V0).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}") + "\\ \\text{cm}^3 = " + V0 / 1000 + "\\ \\text{dm}^3 = " + V0 / 1000 + "\\ \\text{L}") + " ; " + M(V0 / 1000 + " : " + D(b) + " = " + n) + " bidons.",
      [GS("Volume en dm³ (= L) ?", V0 / 1000, M(V0 / 1000) + " L."), GS("Nombre de bidons ?", n, M(n) + ".")], [TR(r6(V0 / 100 / b), "1 dm³ = 1000 cm³."), TR(r6(V0 / b), "Convertis d'abord les cm³ en litres.")]); };
  more("ulong", 1, cmpLong); more("ulong", 2, mixte); more("ulong", 3, mixte); tech("ulong", 0, "comparer", "mixte");
  more("uaire", 1, aireQcm); more("uaire", 2, aireCmp); more("uaire", 3, aireCmp); tech("uaire", 0, "egal-qcm"); tech("uaire", 2, "comparer");
  more("uvol", 1, volQcm); more("uvol", 2, verres); more("uvol", 3, aquarium); tech("uvol", 2, "egal-qcm"); tech("uvol", 3, "verres", "aquarium");

  // --- 9ES1.05 types d'angles, 9ES1.04 médiatrice et bissectrice (angtype) ---
  const TYP = ["nul", "aigu", "droit", "obtus", "plat", "rentrant", "plein"];
  const natAng = () => { const t = pk([1, 3, 5, 5, 3, 1]), v = t === 1 ? R.int(5, 85) : t === 3 ? R.int(95, 175) : R.int(185, 355), o = [t].concat(shf([1, 2, 3, 4, 5, 6].filter((x) => x !== t)).slice(0, 3));
    return QC("Un angle mesure " + M(v + "°") + ". De quel type est-il ?", o.map((k, i) => [TYP[k], i ? "Aigu : moins de 90° ; obtus : entre 90° et 180° ; rentrant : entre 180° et 360°." : ""]), M(v + "°") + " : angle " + TYP[t] + ".", "nature"); };
  const medPropr = () => { const S = pk([["Le point " + M("M") + " est sur la médiatrice du segment " + M("[AB]") + ". Que peut-on affirmer ?", [[M("MA = MB"), ""], [M("M") + " est le milieu de " + M("[AB]"), "Un seul point de la médiatrice est le milieu de [AB]."], [M("MA = AB"), "Rien ne relie MA et AB."], ["l'angle " + M("\\widehat{AMB}") + " est droit", "C'est la médiatrice qui est perpendiculaire à [AB], pas l'angle en M."]], "Tout point de la médiatrice de [AB] est à égale distance de A et de B : MA = MB."],
      ["Le point " + M("P") + " est sur la bissectrice de l'angle " + M("\\widehat{xOy}") + ". Que peut-on affirmer ?", [[M("P") + " est à la même distance des côtés " + M("[Ox)") + " et " + M("[Oy)"), ""], [M("[OP)") + " est perpendiculaire à " + M("[Ox)"), "La bissectrice partage l'angle en deux, elle n'est pas perpendiculaire à un côté."], [M("OP = Ox"), "Ce n'est pas une propriété de la bissectrice."], ["l'angle " + M("\\widehat{xOP}") + " mesure 90°", "Il mesure la moitié de l'angle xOy."]], "Tout point de la bissectrice d'un angle est à égale distance des deux côtés de l'angle."]]);
    return QC(S[0], S[1], S[2], "med-propriete"); };
  const medDist = () => { const a = r6(R.int(31, 95) / 10), b = r6(R.int(20, 80) / 10); if (a === b || a < b / 2 + 0.5) return null;
    return V("med-distance", "Le point " + M("M") + " est sur la médiatrice du segment " + M("[AB]") + ". On sait que " + M("AB = " + D(b)) + " cm et " + M("MA = " + D(a)) + " cm. Combien mesure " + M("MB") + " (en cm) ?", a, "M est sur la médiatrice de [AB] : il est à égale distance de A et de B, donc " + M("MB = MA = " + D(a)) + " cm (la longueur AB ne sert pas).",
      [GS(M("MB") + " = ?", a, M("MB = MA = " + D(a)) + " cm.")], [TR(b, "AB ne sert pas : la médiatrice donne MA = MB."), TR(r6(b / 2), "C'est la moitié de AB, pas MB.")], { fig: GF.medi(b, a, { lAB: D(b) + " cm", lMA: D(a) + " cm", lMB: "?" }) }); };
  const medMil = () => { const inv = R.rand() < 0.5, x = r6(R.int(21, 79) / 10);
    return V("med-milieu", "La médiatrice du segment " + M("[AB]") + " coupe " + M("[AB]") + " au point " + M("I") + ". " + (inv ? "On sait que " + M("IA = " + D(x)) + " cm. Combien mesure " + M("AB") + " (en cm) ?" : "On sait que " + M("AB = " + D(r6(2 * x))) + " cm. Combien mesure " + M("IB") + " (en cm) ?"), inv ? r6(2 * x) : x,
      "La médiatrice coupe [AB] en son milieu I : " + (inv ? M("AB = 2 \\cdot " + D(x) + " = " + D(r6(2 * x))) : M("IB = " + D(r6(2 * x)) + " : 2 = " + D(x))) + " cm.", [GS(inv ? M("AB") + " = ?" : M("IB") + " = ?", inv ? r6(2 * x) : x, M(D(inv ? r6(2 * x) : x)) + " cm.")], [TR(inv ? x : r6(2 * x), "I est le milieu de [AB].")], { fig: GF.medi(2 * x, 0, inv ? { lIA: D(x) + " cm", lAB: "?", I: true } : { lAB: D(r6(2 * x)) + " cm", lIB: "?", I: true }) }); };
  const bisTri = () => { const A = 2 * R.int(15, 40), B = 2 * R.int(15, 40), C = 180 - A - B; if (C < 30 || C % 2) return null; const h = C / 2, v = 180 - A - h;
    return V("bis-triangle", "Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + A + "°") + " et " + M("\\widehat{B} = " + B + "°") + ". La bissectrice de l'angle " + M("\\widehat{C}") + " coupe " + M("[AB]") + " en " + M("D") + ". Combien mesure l'angle " + M("\\widehat{ADC}") + " (en degrés) ?", v,
      M("\\widehat{C} = 180° - " + A + "° - " + B + "° = " + C + "°") + " ; la bissectrice le partage : " + M("\\widehat{ACD} = " + h + "°") + ". Dans le triangle ADC : " + M("\\widehat{ADC} = 180° - " + A + "° - " + h + "° = " + v + "°") + ".",
      [GS(M("\\widehat{C}") + " = ?", C, M(C + "°") + "."), GS(M("\\widehat{ACD}") + " = ?", h, M(h + "°") + "."), GS(M("\\widehat{ADC}") + " = ?", v, M(v + "°") + ".")], [TR(h, "C'est l'angle ACD ; il faut encore l'angle en D du triangle ADC."), TR(180 - B - h, "C'est l'angle BDC (triangle BDC)."), TR(C, "La bissectrice partage l'angle C en deux.")]); };
  const medEqui = () => QC(pk(["Trois villages " + M("A") + ", " + M("B") + " et " + M("C") + " veulent construire une salle de sport à la même distance des trois villages. Où faut-il la placer ?", "On veut placer une antenne à la même distance de trois maisons " + M("A") + ", " + M("B") + " et " + M("C") + ". Où faut-il la placer ?"]),
    [["à l'intersection des médiatrices de [AB], [BC] et [AC]", ""], ["à l'intersection des bissectrices du triangle ABC", "Les bissectrices donnent un point à égale distance des CÔTÉS, pas des sommets."], ["au milieu de [AB]", "Ce point n'est pas forcément à la même distance de C."], ["au point où se coupent les hauteurs", "Les hauteurs ne donnent pas l'égalité des distances."]],
    "Un point à égale distance de A et de B est sur la médiatrice de [AB] ; à égale distance des trois points : à l'intersection des médiatrices.", "med-equidistant");
  const medDef = () => { const S = pk([["La médiatrice du segment " + M("[AB]") + " est la droite…", [["perpendiculaire à " + M("[AB]") + " qui passe par son milieu", ""], ["qui passe par " + M("A") + " et par le milieu de " + M("[AB]"), "Elle passe par le milieu, mais pas par A."], ["perpendiculaire à " + M("[AB]") + " qui passe par " + M("A"), "Elle passe par le MILIEU de [AB]."], ["parallèle à " + M("[AB]") + " qui passe par son milieu", "Elle est perpendiculaire à [AB]."]]],
      ["La bissectrice d'un angle est la demi-droite…", [["qui partage l'angle en deux angles de même mesure", ""], ["perpendiculaire à un des côtés de l'angle", "Elle n'est pas perpendiculaire aux côtés."], ["qui passe par le milieu d'un des côtés", "Un angle n'a pas de « milieu de côté » : ses côtés sont des demi-droites."], ["qui forme un angle droit avec chaque côté", "Elle partage l'angle en deux moitiés égales."]]]]);
    return QC(S[0], S[1], S[0].replace("…", " " + S[1][0][0]) + ".", "med-definition"); };
  more("angtype", 1, natAng, medPropr, medDist, medMil, medDef); more("angtype", 2, natAng, medMil, medPropr, medDef); more("angtype", 3, bisTri, medEqui);
  tech("angtype", 0, "nature"); tech("angtype", 2, "med-definition", "med-propriete", "med-distance", "med-milieu", "bis-triangle", "med-equidistant");

  // --- 9ES2.02 quadrilatères, 9ES3.01 triangles particuliers ---
  const QN4 = ["un carré", "un rectangle", "un losange", "un parallélogramme quelconque"];
  const quadNat = () => { const [t, k] = pk([["Un parallélogramme qui a un angle droit est", 1], ["Un parallélogramme qui a deux côtés consécutifs de même longueur est", 2], ["Un rectangle dont les diagonales sont perpendiculaires est", 0], ["Un losange qui a un angle droit est", 0], ["Un parallélogramme dont les diagonales ont la même longueur est", 1], ["Un rectangle qui a deux côtés consécutifs de même longueur est", 0]]);
    return Object.assign(QC(t + " toujours…", [[QN4[k], ""]].concat(QN4.filter((_, i) => i !== k).map((x) => [x, "Relis les propriétés : côtés, angles, diagonales."])), t + " " + QN4[k] + ".", "nature"), { hint: "Un rectangle a quatre angles droits, un losange quatre côtés égaux, un carré les deux : regarde ce que la phrase ajoute." }); };
  const QVF = [["Tout carré est un losange.", 1, "Un carré a ses quatre côtés égaux."], ["Tout carré est un rectangle.", 1, "Un carré a quatre angles droits."], ["Tout losange est un parallélogramme.", 1, "Ses côtés opposés sont parallèles."], ["Tout rectangle est un carré.", 0, "Un rectangle n'a pas forcément quatre côtés égaux."], ["Tout losange est un carré.", 0, "Un losange n'a pas forcément d'angle droit."], ["Les diagonales d'un losange ont toujours la même longueur.", 0, "C'est vrai pour le rectangle, pas pour le losange."], ["Les diagonales d'un rectangle sont toujours perpendiculaires.", 0, "Seulement si c'est un carré."], ["Les diagonales d'un parallélogramme se coupent en leur milieu.", 1, "C'est la propriété de tout parallélogramme."]];
  const quadVF = () => { const [t, v, e] = pk(QVF); return Object.assign(QC("Vrai ou faux : « " + t + " »", v ? [["Vrai", ""], ["Faux", e]] : [["Faux", ""], ["Vrai", e]], (v ? "Vrai. " : "Faux. ") + e, "vrai-faux"), { hint: "Repasse la définition de chaque quadrilatère (côtés, angles) ; pour « faux », un seul contre-exemple suffit." }); };
  const triCotes = () => { const t = R.int(0, 2), a = r6(R.int(25, 90) / 10), b = r6(a + pk([-1.5, -1, 1, 2])), c = r6(a + pk([0.5, 2.5, 3])); const S = t === 0 ? [a, a, a] : t === 1 ? shf([a, a, b]) : shf([a, b, c]); const s3 = S.slice().sort((x, y) => x - y); if (new Set(S).size !== [1, 2, 3][t] || s3[0] + s3[1] <= s3[2] + 0.5) return null;
    const O = [["équilatéral", "Trois côtés égaux."], ["isocèle (non équilatéral)", "Exactement deux côtés égaux."], ["quelconque (trois côtés différents)", "Aucun côté égal."]];
    return QC("Un triangle a des côtés de " + S.map((x) => M(D(x))).join(", ") + " cm. Quel est ce triangle ?", [[O[t][0], ""]].concat(O.filter((_, i) => i !== t).map((o) => [o[0], "Compte les côtés de même longueur."])), O[t][1] + " Le triangle est " + O[t][0] + ".", "nature-cotes", false, [GS("Combien de côtés ont la même longueur qu'un autre côté ? (0, 2 ou 3)", [3, 2, 0][t], ["Les trois.", "Deux.", "Aucun."][t])]); };
  const equiPer = () => { const c = r6(R.int(21, 99) / 10), inv = R.rand() < 0.6;
    return V("equi-perim", inv ? "Un triangle équilatéral a un périmètre de " + M(D(r6(3 * c))) + " cm. Combien mesure un côté (en cm) ?" : "Un triangle équilatéral a un côté de " + M(D(c)) + " cm. Quel est son périmètre (en cm) ?", inv ? c : r6(3 * c), "Ses trois côtés sont égaux : " + (inv ? M(D(r6(3 * c)) + " : 3 = " + D(c)) : M("3 \\cdot " + D(c) + " = " + D(r6(3 * c)))) + " cm.",
      [GS(inv ? "Un côté ?" : "Périmètre ?", inv ? c : r6(3 * c), M(D(inv ? c : r6(3 * c))) + " cm.")], [TR(inv ? r6(3 * c / 2) : r6(2 * c), "Un triangle équilatéral a trois côtés égaux.")]); };
  const triPossible = () => { const S = pk([["un triangle isocèle dont un angle à la base mesure " + M("95°"), [["Non : les deux angles à la base feraient déjà 190°", ""], ["Oui", "Les deux angles à la base sont égaux : 2 · 95° dépasse 180°."], ["Non : un triangle isocèle n'a jamais d'angle obtus", "Un isocèle peut avoir un angle obtus… au sommet."]]],
      ["un triangle isocèle dont l'angle au sommet mesure " + M("110°"), [["Oui : les angles à la base mesurent 35° chacun", ""], ["Non : un isocèle n'a pas d'angle obtus", "L'angle au sommet peut être obtus : (180° − 110°) : 2 = 35°."], ["Non : la somme dépasserait 180°", "110° + 35° + 35° = 180°."]]],
      ["un triangle rectangle qui a aussi un angle obtus", [["Non : 90° + un angle obtus dépassent déjà 180°", ""], ["Oui", "90° + plus de 90° : plus de 180°, impossible."], ["Oui, s'il est isocèle", "La somme des angles reste 180°."]]],
      ["un triangle équilatéral qui a un angle de " + M("70°"), [["Non : ses trois angles mesurent 60°", ""], ["Oui", "Trois angles égaux : 180° : 3 = 60°."], ["Oui, s'il est grand", "La taille ne change pas les angles."]]],
      ["un triangle rectangle isocèle", [["Oui : ses angles mesurent 90°, 45° et 45°", ""], ["Non : un angle droit empêche deux angles égaux", "Les deux angles aigus peuvent être égaux : 45° chacun."], ["Non : la somme ferait 270°", "90° + 45° + 45° = 180°."]]]]);
    return QC("Peut-on construire " + S[0] + " ?", S[1], S[1][0][0] + ".", "possible"); };
  const triAxes = () => { const k = R.int(0, 2), O = [["un triangle isocèle non équilatéral", "exactement un axe de symétrie"], ["un triangle équilatéral", "exactement trois axes de symétrie"], ["un triangle quelconque", "aucun axe de symétrie"]];
    return QC("Quel triangle a " + O[k][1] + " ?", [[O[k][0], ""]].concat(O.filter((_, i) => i !== k).map((o) => [o[0], "Celui-ci a " + o[1] + "."])), "C'est " + O[k][0] + ".", "axes"); };
  more("quadri", 1, quadNat); more("quadri", 2, quadVF); more("quadri", 3, quadVF); tech("quadri", 2, "nature", "vrai-faux");
  more("angtri", 1, triCotes, equiPer); more("angtri", 2, triAxes, triCotes); more("angtri", 3, triPossible, triAxes); tech("angtri", 1, "nature-cotes", "equi-perim", "possible", "axes");

  // --- 9NO4.04 PGDC / PPMC, 9NO4.05 problèmes (arith) ---
  const PF = (e) => [[2, e[0]], [3, e[1]], [5, e[2]], [7, e[3] || 0]].filter((x) => x[1]).map(([p, k]) => p + (k > 1 ? "^" + k : "")).join(" \\cdot ");
  const facteurs = (ppcm) => () => { const e1 = [R.int(0, 3), R.int(0, 2), R.int(0, 1), pk([0, 0, 1])], e2 = [R.int(0, 3), R.int(0, 2), R.int(0, 1), pk([0, 0, 1])], val = (e) => 2 ** e[0] * 3 ** e[1] * 5 ** e[2] * 7 ** e[3];
    const a = val(e1), b = val(e2), g = gcd9(a, b), l = (a * b) / g; if (a === b || g < 2 || g === a || g === b || l > 2000 || a < 10 || b < 10) return null; const v = ppcm ? l : g;
    return V(ppcm ? "ppcm-facteurs" : "pgdc-facteurs", "On donne " + M("a = " + PF(e1)) + " et " + M("b = " + PF(e2)) + ". Calcule le " + (ppcm ? "PPMC" : "PGDC") + " de " + M("a") + " et " + M("b") + ".", v,
      (ppcm ? "PPMC : chaque facteur premier avec son plus GRAND exposant : " : "PGDC : les facteurs premiers communs avec leur plus PETIT exposant : ") + M(PF([0, 1, 2, 3].map((i) => (ppcm ? Math.max : Math.min)(e1[i], e2[i])))) + " = " + M(v) + ".",
      [GS("Quels facteurs premiers garder, avec quel exposant ?", v, M(PF([0, 1, 2, 3].map((i) => (ppcm ? Math.max : Math.min)(e1[i], e2[i]))) + " = " + v) + ".")], [TR(ppcm ? g : l, ppcm ? "C'est le PGDC (plus petits exposants)." : "C'est le PPMC (plus grands exposants)."), TR(a * b, "Le produit a · b n'est ni le PGDC ni le PPMC.")]); };
  const pgPpProd = () => { const g = pk([2, 3, 4, 5, 6, 8]), [u, w] = shf([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7]][R.int(0, 6)]), a = g * u, b = g * w, m = g * u * w;
    const C = []; for (let x = g; x <= m; x += g) if (m % x === 0 && gcd9(a, x) === g && (a * x) / g === m) C.push(x); if (C.length !== 1) return null;
    return V("produit", "Le PGDC de " + M(a) + " et d'un nombre " + M("n") + " vaut " + M(g) + ", et leur PPMC vaut " + M(m) + ". Trouve " + M("n") + ".", b, M("n") + " est un multiple de " + M(g) + " et un diviseur de " + M(m) + ". On essaie : seul " + M(b) + " convient (" + M("\\text{PGDC}(" + a + " ; " + b + ") = " + g) + ", " + M("\\text{PPMC} = " + m) + ").",
      [GS("Multiples de " + g + " qui divisent " + m + " : on teste. Lequel donne PGDC " + g + " et PPMC " + m + " ?", b, M(b) + ".")], [TR(m, "Avec n = " + m + ", le PGDC serait " + a + "."), TR(g, "Avec n = " + g + ", le PPMC serait " + a + ".")]); };
  const RANG = [["Les élèves d'une école se rangent par ", " ou par ", " : il n'en reste jamais. Ils sont entre ", " et ", ". Combien sont-ils ?"], ["Une fanfare défile par rangs de ", " ou de ", " musiciens sans qu'il en reste. Elle compte entre ", " et ", " musiciens. Combien ?"], ["Des œufs se rangent exactement en boîtes de ", " ou de ", ". Il y en a entre ", " et ", ". Combien ?"]];
  const rangs = () => { const [p, q] = pk([[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [9, 12]]), l = (p * q) / gcd9(p, q), t = l * R.int(2, 4), lo = t - R.int(1, l - 2), hi = t + R.int(1, l - 2), T = pk(RANG);
    return V("rangs", T[0] + p + T[1] + q + T[2] + lo + T[3] + hi + T[4], t, "Le nombre est un multiple commun de " + p + " et " + q + ", donc un multiple de leur PPMC " + M(l) + " ; entre " + lo + " et " + hi + " : " + M(t) + ".", [GS("PPMC de " + p + " et " + q + " ?", l, M(l) + "."), GS("Multiple de " + l + " entre " + lo + " et " + hi + " ?", t, M(t) + ".")], [TR(l, "C'est le PPMC ; cherche son multiple dans l'intervalle."), TR(p * q, "Le produit n'est pas forcément dans l'intervalle.")]); };
  const morceaux = () => { const g = pk([12, 14, 15, 18, 21, 24, 35, 42]), [u, w] = pk([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 6]]), a = g * u, b = g * w, [o, x] = pk([["deux rubans", "morceaux"], ["deux planches", "tasseaux"], ["deux cordes", "bouts"]]);
    return V("morceaux", "On coupe " + o + " de " + M(a) + " cm et " + M(b) + " cm en " + x + " tous de même longueur, les plus longs possible, sans perte. Combien de " + x + " obtient-on en tout ?", u + w, "Longueur : PGDC de " + a + " et " + b + " = " + M(g) + " cm. " + M(a + " : " + g + " = " + u) + " et " + M(b + " : " + g + " = " + w) + " : " + M(u + w) + " " + x + ".",
      [GS("Longueur d'un morceau (PGDC) ?", g, M(g) + " cm."), GS("Morceaux en tout ?", u + w, M(u + w) + ".")], [TR(g, "C'est la longueur d'un morceau ; on demande leur nombre."), TR(u * w, "On ajoute les morceaux des deux " + o.split(" ")[1] + ".")]); };
  const restes = () => { const [p, q] = pk([[4, 6], [3, 5], [4, 5], [6, 8], [3, 4], [5, 6]]), l = (p * q) / gcd9(p, q), r = R.int(1, Math.min(p, q) - 1), k = R.int(2, 4), v = l * k + r, lo = v - R.int(1, l - 1), hi = v + R.int(1, l - 1);
    const C = []; for (let x = lo; x <= hi; x++) if (x % p === r && x % q === r) C.push(x); if (C.length !== 1) return null; const [qui, quoi] = pk([["Mia", "billes"], ["Noé", "cartes"], ["Inès", "perles"]]);
    return V("restes", "Quand " + qui + " range ses " + quoi + " par paquets de " + p + ", il en reste " + r + " ; par paquets de " + q + ", il en reste aussi " + r + ". " + (qui === "Noé" ? "Il" : "Elle") + " en a entre " + lo + " et " + hi + ". Combien ?", v,
      "En enlevant les " + r + " qui restent, on obtient un multiple commun de " + p + " et " + q + " (multiple de " + l + ") : " + M(l * k + " + " + r + " = " + v) + ".", [GS("PPMC de " + p + " et " + q + " ?", l, M(l) + "."), GS("Nombre cherché ?", v, M(v) + ".")], [TR(l * k, "Il reste " + r + " " + quoi + " : ajoute-les."), TR(l * k - r, "On ajoute le reste, on ne l'enlève pas.")]); };
  const rects = () => { const n = pk([12, 18, 20, 24, 28, 30, 32, 36, 40, 45, 48]), c = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0 && d * d <= n).length;
    return V("rectangles", "Combien de rectangles différents ont une aire de " + M(n + "\\ \\text{cm}^2") + " avec des côtés en nombres entiers de cm ? (Un rectangle de 2 sur 3 et un de 3 sur 2 comptent pour un seul.)", c, "On cherche les diviseurs de " + n + " par paires : " + Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0 && d * d <= n).map((d) => d + " · " + n / d).join(", ") + " : " + M(c) + " rectangles (le carré compte s'il existe).",
      [GS("Combien de paires de diviseurs ?", c, M(c) + ".")], [TR(2 * c - (Number.isInteger(Math.sqrt(n)) ? 1 : 0), "C'est le nombre de diviseurs : 2 · 3 et 3 · 2 donnent le même rectangle.")]); };
  const equipes = () => { const n = pk([24, 30, 36, 42, 48, 60]), D0 = [3, 4, 5, 6, 7, 8, 9, 10, 12].filter((d) => n % d === 0), N0 = [4, 5, 7, 8, 9, 11].filter((d) => n % d); if (D0.length < 3 || !N0.length) return null; const bad = pk(N0), ok = shf(D0).slice(0, 3);
    return QC("On veut répartir " + n + " élèves en équipes qui ont toutes le même nombre d'élèves, sans en laisser de côté. Quelle taille d'équipe NE convient PAS ?", [[M(bad) + " élèves par équipe", ""]].concat(ok.map((d) => [M(d) + " élèves par équipe", M(n + " : " + d + " = " + n / d) + " équipes : ça convient."])), M(bad) + " ne divise pas " + M(n) + " (" + M(n + " : " + bad) + " n'est pas entier).", "equipes"); };
  more("arith", 2, facteurs(false), facteurs(true), rects); more("arith", 3, facteurs(true), pgPpProd, morceaux, restes, rects); more("arith", 1, equipes); more("arith", 2, rangs);
  tech("arith", 0, "pgdc-facteurs", "produit"); tech("arith", 1, "ppcm-facteurs"); tech("arith", 2, "rangs", "morceaux", "restes", "rectangles", "equipes");

  // --- 9GM2 périmètres et aires ---
  const losCote = () => { const c = r6(R.int(21, 95) / 10), inv = R.rand() < 0.6, f = pk([["losange", 4], ["carré", 4], ["triangle équilatéral", 3]]);
    return V("losange-cote", inv ? "Un " + f[0] + " a un périmètre de " + M(D(r6(f[1] * c))) + " cm. Combien mesure un côté (en cm) ?" : "Un " + f[0] + " a un côté de " + M(D(c)) + " cm. Quel est son périmètre (en cm) ?", inv ? c : r6(f[1] * c), "Ses " + f[1] + " côtés ont la même longueur : " + (inv ? M(D(r6(f[1] * c)) + " : " + f[1] + " = " + D(c)) : M(f[1] + " \\cdot " + D(c) + " = " + D(r6(f[1] * c)))) + " cm.",
      [GS(inv ? "Un côté ?" : "Périmètre ?", inv ? c : r6(f[1] * c), M(D(inv ? c : r6(f[1] * c))) + " cm.")], [TR(inv ? r6((f[1] * c) / 2) : r6(2 * c), "Le " + f[0] + " a " + f[1] + " côtés égaux.")]); };
  const triMoitie = () => { const a = R.int(4, 15), b = R.int(3, 12); if (a === b || (a * b) % 2) return null; const v = (a * b) / 2;
    return V("tri-moitie", "Un rectangle de " + M(a) + " cm sur " + M(b) + " cm est coupé en deux par une de ses diagonales. Quelle est l'aire d'un des deux triangles (en cm²) ?", v, "La diagonale partage le rectangle en deux triangles égaux : " + M(a + " \\cdot " + b + " : 2 = " + v) + " cm².", [GS("Aire du rectangle ?", a * b, M(a * b) + " cm²."), GS("Aire d'un triangle ?", v, M(v) + " cm².")], [TR(a * b, "C'est l'aire du rectangle : la diagonale le coupe en deux."), TR(a + b, "Une aire se calcule avec un produit.")]); };
  const a2Cmp = () => { const d1 = 2 * R.int(3, 9), d2 = R.int(4, 14), b = R.int(4, 12), h = R.int(3, 9), L = (d1 * d2) / 2, P = b * h; if (L === P) return null; const v = Math.abs(L - P);
    return V("comparer", "Un losange a des diagonales de " + M(d1) + " cm et " + M(d2) + " cm. Un parallélogramme a une base de " + M(b) + " cm et une hauteur de " + M(h) + " cm. De combien de cm² l'aire de la plus grande figure dépasse-t-elle l'autre ?", v,
      "Losange : " + M(d1 + " \\cdot " + d2 + " : 2 = " + L) + " cm² ; parallélogramme : " + M(b + " \\cdot " + h + " = " + P) + " cm². Écart : " + M(v) + " cm².", [GS("Aire du losange ?", L, M(L) + " cm²."), GS("Aire du parallélogramme ?", P, M(P) + " cm²."), GS("Écart ?", v, M(v) + " cm².")], [TR(Math.abs(d1 * d2 - P), "Aire du losange : produit des diagonales divisé par 2.")]); };
  more("perim", 1, losCote); tech("perim", 0, "losange-cote");
  more("aire1", 1, triMoitie); tech("aire1", 0, "tri-moitie");
  more("aire2", 2, a2Cmp); more("aire2", 3, a2Cmp); tech("aire2", 1, "comparer");

  // --- 9NO5 relatifs (relrep, reladd) ---
  const QDR = ["en haut à droite (x positif, y positif)", "en haut à gauche (x négatif, y positif)", "en bas à gauche (x négatif, y négatif)", "en bas à droite (x positif, y négatif)"];
  const quadrant = () => { const k = R.int(0, 3), x = (k === 0 || k === 3 ? 1 : -1) * R.int(1, 9), y = (k < 2 ? 1 : -1) * R.int(1, 9);
    return QC("Dans un repère, où se trouve le point " + M("A(" + x + " \\,;\\, " + y + ")") + " ?", [[QDR[k], ""]].concat(QDR.filter((_, i) => i !== k).map((t) => [t, "Regarde le signe de chaque coordonnée : x d'abord, y ensuite."])), "x = " + x + " et y = " + y + " : " + QDR[k] + ".", "quadrant"); };
  const oppose = () => { const v = r6(pk([-1, 1]) * pk([R.int(2, 40), r6(R.int(11, 99) / 10)])), dbl = R.rand() < 0.35;
    return V("oppose", dbl ? "Quel est l'opposé de l'opposé de " + M(D(v)) + " ?" : "Quel est l'opposé de " + M(D(v)) + " ?", dbl ? v : -v, dbl ? "L'opposé de " + M(D(v)) + " est " + M(D(-v)) + ", et son opposé redonne " + M(D(v)) + "." : "L'opposé de " + M(D(v)) + " est " + M(D(-v)) + " : même distance à 0, de l'autre côté.",
      [GS("Opposé ?", dbl ? v : -v, M(D(dbl ? v : -v)) + ".")], [TR(dbl ? -v : v, dbl ? "Deux fois l'opposé : on revient au nombre de départ." : "L'opposé change le signe.")]); };
  const absMax = () => { const S = shf([-R.int(5, 12), R.int(2, 9), -R.int(1, 4), R.int(3, 8)]), A = S.map(Math.abs), mx = Math.max(...A); if (A.filter((x) => x === mx).length > 1) return null; const v = S[A.indexOf(mx)];
    return V("abs-max", "Parmi " + S.map((x) => M(x)).join(" ; ") + ", quel nombre a la plus grande valeur absolue ?", v, "Valeurs absolues : " + S.map((x, i) => M("|" + x + "| = " + A[i])).join(", ") + " : c'est " + M(v) + ".", [GS("La plus grande valeur absolue ?", mx, M(mx) + "."), GS("Le nombre ?", v, M(v) + ".")], [TR(Math.max(...S), "C'est le plus grand nombre, pas la plus grande valeur absolue."), TR(mx, "Donne le nombre lui-même, avec son signe.")]); };
  const inegal = () => { const a = -R.int(2, 9), b = a + R.int(1, 5), T = [[M(a + " < " + b), ""], [M(a + " > " + b), M(a) + " est plus à gauche sur la droite : il est plus petit."], [M(-a + " < " + b), M(-a) + " est plus grand que " + M(b) + "."], [M(b + " < " + a), M(b) + " est à droite de " + M(a) + "."]]; if (-a < b) return null;
    return QC("Quelle inégalité est vraie ?", T, "Sur la droite graduée, " + M(a) + " est à gauche de " + M(b) + " : " + M(a + " < " + b) + ".", "inegalite"); };
  const FUS = [["New York", -6], ["Tokyo", 8], ["Rio de Janeiro", -4], ["Dubaï", 3], ["Los Angeles", -9], ["Moscou", 2]];
  const fuseau = (lv) => () => { const [v1, e1] = pk(FUS); if (lv === 1) { const h = R.int(10, 14); return V("fuseau", "Le décalage horaire de " + v1 + " par rapport à Genève est de " + M((e1 > 0 ? "+" : "") + e1) + " h. Quand il est " + h + " h à Genève, quelle heure est-il à " + v1 + " ?", h + e1, M(h + " + (" + (e1 > 0 ? "+" : "") + e1 + ") = " + (h + e1)) + " : il est " + (h + e1) + " h.", [GS("Heure à " + v1 + " ?", h + e1, M(h + e1) + " h.")], [TR(h - e1, "Un décalage de " + e1 + " h : on ajoute " + e1 + ".")]); }
    let v2, e2; do [v2, e2] = pk(FUS); while (v2 === v1 || e2 === e1); const h = R.int(1, 23), g = h - e1, w = g + e2; if (g < 0 || g > 23 || w < 0 || w > 23) return null;
    return V("fuseau", "Décalages par rapport à Genève : " + v1 + " " + M((e1 > 0 ? "+" : "") + e1) + " h, " + v2 + " " + M((e2 > 0 ? "+" : "") + e2) + " h. Quand il est " + h + " h à " + v1 + ", quelle heure est-il à " + v2 + " (le même jour) ?", w, "À Genève : " + M(h + " - (" + e1 + ") = " + g) + " h ; à " + v2 + " : " + M(g + " + (" + e2 + ") = " + w) + " h.",
      [GS("Heure à Genève ?", g, M(g) + " h."), GS("Heure à " + v2 + " ?", w, M(w) + " h.")], [TR(h + e2, "Repasse d'abord par l'heure de Genève."), TR(h + e1 + e2, "Pour revenir à Genève depuis " + v1 + ", on retire le décalage " + e1 + ".")]); };
  const golf = () => { const S = Array.from({ length: 4 }, () => pk([-3, -2, -1, 1, 2, 3])), v = S.reduce((a, b) => a + b, 0); if (!v) return null;
    return V("golf", "Au golf, chaque trou se note par rapport au « par » : " + M("-2") + " veut dire deux coups de moins que prévu. Sur quatre trous, Zoé a obtenu " + S.map((x) => M((x > 0 ? "+" : "") + x)).join(", ") + ". Quel est son total ?", v, M(S.map((x, i) => (i && x > 0 ? "+" : "") + x).join(" ") + " = " + v) + ".",
      [GS("Somme des scores négatifs ?", S.filter((x) => x < 0).reduce((a, b) => a + b, 0), "On regroupe les négatifs."), GS("Total ?", v, M(v) + ".")], [TR(S.map(Math.abs).reduce((a, b) => a + b, 0), "Les scores négatifs se soustraient."), TR(-v, "Attention au signe du total.")]); };
  more("relrep", 1, quadrant, oppose, inegal); more("relrep", 2, absMax); more("relrep", 3, absMax); tech("relrep", 0, "oppose", "abs-max", "inegalite"); tech("relrep", 1, "quadrant");
  more("reladd", 1, fuseau(1)); more("reladd", 2, golf, golf, fuseau(2)); more("reladd", 3, fuseau(2)); tech("reladd", 2, "fuseau", "golf");

  // --- 9NO6 fractions (fracrep, fracsimp, fracper, fractout, fracadd) ---
  const reprSeg = () => { const [a, b] = pk([[3, 4], [2, 3], [5, 6], [3, 5], [7, 10], [5, 8], [4, 3], [5, 4]]), u = b * R.int(2, 5), v = (u * a) / b;
    return V("repr-segment", "Un segment de " + M(u) + " cm représente l'unité. Quelle longueur (en cm) représente " + M(F(a, b)) + " ?", v, "On partage " + u + " cm en " + b + " : " + M(u / b) + " cm, puis on en prend " + a + " : " + M(a + " \\cdot " + u / b + " = " + v) + " cm.", [GS("Longueur de " + M(F(1, b)) + " ?", u / b, M(u / b) + " cm."), GS("Longueur de " + M(F(a, b)) + " ?", v, M(v) + " cm.")], [TR(u / b, "C'est " + F(1, b).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "1/$2") + " ; prends-en " + a + "."), TR((u * b) / a, "Partage par le dénominateur, multiplie par le numérateur.")]); };
  const reprCases = () => { const [r, c] = pk([[4, 6], [3, 8], [5, 6], [4, 5], [3, 6], [6, 6]]), N = r * c, b = pk([3, 4, 5, 6, 8, 10, 12].filter((x) => N % x === 0 && x !== N)), a = R.int(2, b - 1); if (!b || gcd9(a, b) > 1) return null; const v = (N / b) * a;
    return V("repr-cases", "Un rectangle est quadrillé en " + r + " rangées de " + c + " cases. Combien de cases faut-il colorier pour représenter " + M(F(a, b)) + " du rectangle ?", v, "Il y a " + M(N) + " cases ; " + M(F(1, b)) + " de " + N + " = " + M(N / b) + ", donc " + M(F(a, b)) + " = " + M(a + " \\cdot " + N / b + " = " + v) + " cases.", [GS("Nombre de cases en tout ?", N, M(N) + "."), GS(M(F(1, b)) + " des cases ?", N / b, M(N / b) + "."), GS("Cases à colorier ?", v, M(v) + ".")], [TR(a, "Tu as compté les cases d'une seule ligne : compte toutes les cases du rectangle."), TR(N / b, "C'est " + F(1, b) + " ; il en faut " + a + " fois plus.")]); };
  const reprTab = () => { const [r, c] = pk([[3, 4], [2, 5], [3, 5], [4, 6], [2, 7], [3, 8]]), N = r * c, k = R.int(2, N - 2); if (gcd9(k, N) > 1 && R.rand() < 0.6) return null;
    return V("repr-tablette", "Une tablette de chocolat a " + r + " rangées de " + c + " carrés. Lina en mange " + k + " carrés. Quelle fraction de la tablette a-t-elle mangée ?", k / N, "La tablette a " + M(r + " \\cdot " + c + " = " + N) + " carrés ; Lina en mange " + k + " : " + M(F(k, N)) + (gcd9(k, N) > 1 ? " = " + M(F(k / gcd9(k, N), N / gcd9(k, N))) : "") + " de la tablette.", [GS("Nombre de carrés en tout ?", N, M(N) + "."), GS("Fraction mangée ?", k / N, M(F(k, N)) + ".")], [TR(k / (N - k), "Le dénominateur est le nombre total de carrés, pas ce qui reste."), TR(k / (r + c), "La tablette a " + r + " · " + c + " carrés.")]); };
  const reprPlus = () => { const b = pk([2, 3, 4, 5, 6]), q = R.int(1, 3), a = q * b + R.int(1, b - 1);
    return V("repr-plus-un", "On représente " + M(F(a, b)) + " avec des disques tous partagés en " + b + " parts égales. Combien de disques faut-il colorier ENTIÈREMENT ?", q, M(F(a, b)) + " = " + M(a) + " parts de " + M(F(1, b)) + " ; un disque entier = " + b + " parts : " + M(a + " = " + q + " \\cdot " + b + " + " + (a - q * b)) + ", donc " + M(q) + " disques entiers (et " + (a - q * b) + " part" + (a - q * b > 1 ? "s" : "") + " d'un autre).", [GS("Combien de parts en tout ?", a, M(a) + "."), GS("Disques entiers ?", q, M(q) + ".")], [TR(q + 1, "Le dernier disque n'est colorié qu'en partie."), TR(a, "C'est le nombre de parts.")]); };
  const plusUn = () => { const b = R.int(3, 9), o = [[M(F(b + R.int(1, 4), b)), ""], [M(F(b - 1, b)), "Numérateur plus petit que le dénominateur : plus petit que 1."], [M(F(b, b + 1)), "Plus petit que 1."], [M(F(R.int(1, b - 1), b + 2)), "Plus petit que 1."]];
    return QC("Laquelle de ces fractions est plus grande que 1 ?", o, "Une fraction est plus grande que 1 quand son numérateur est plus grand que son dénominateur.", "plus-que-un"); };
  const memeNum = () => { const a = R.int(2, 9), b = a + R.int(1, 5), c = b + R.int(1, 6);
    return QC("Compare " + M(F(a, b)) + " et " + M(F(a, c)) + ".", [[M(F(a, b) + " > " + F(a, c)), ""], [M(F(a, b) + " < " + F(a, c)), "Même numérateur : plus le dénominateur est grand, plus les parts sont petites."], ["elles sont égales", "Les parts n'ont pas la même taille."]], "Même numérateur " + a + " : des " + b + "es sont plus grands que des " + c + "es, donc " + M(F(a, b) + " > " + F(a, c)) + ".", "meme-num", false, [GS("Les parts les plus grandes : des parts de " + M(F(1, b)) + " ou de " + M(F(1, c)) + " ? Tape le dénominateur.", b, "Partager en " + b + " donne de plus grandes parts qu'en " + c + ".")]); };
  const irrQcm = () => { const [p, q] = pk([[7, 9], [5, 8], [11, 12], [4, 9], [9, 10], [7, 12], [8, 15], [14, 15]]), R0 = shf([[12, 18], [15, 25], [21, 28], [14, 21], [18, 24], [10, 35], [22, 33], [27, 36]]).slice(0, 3);
    return QC("Laquelle de ces fractions est irréductible ?", [[M(F(p, q)), ""]].concat(R0.map(([x, y]) => [M(F(x, y)), "On peut la simplifier par " + gcd9(x, y) + "."])), M(F(p, q)) + " : " + p + " et " + q + " n'ont pas de diviseur commun autre que 1.", "irr-qcm", false, [GS("Par quel plus grand nombre peut-on simplifier " + M(F(R0[0][0], R0[0][1])) + " ?", gcd9(R0[0][0], R0[0][1]), "Par " + gcd9(R0[0][0], R0[0][1]) + " : elle n'est pas irréductible.")]); };
  const SIMPC = [["Dans une classe de ", " élèves, ", " font du sport. Quelle fraction des élèves fait du sport ? Écris-la sous forme de fraction irréductible."], ["Sur un trajet de ", " km, ", " km sont en montée. Quelle fraction du trajet est en montée ? Écris-la sous forme de fraction irréductible."], ["Un paquet contient ", " biscuits ; on en a mangé ", ". Quelle fraction du paquet a été mangée ? Écris-la sous forme de fraction irréductible."]];
  const simpCtx = () => { const [a, b] = pk([[3, 4], [2, 3], [5, 6], [3, 5], [4, 5], [5, 8], [7, 10]]), k = R.int(2, 6), N = b * k, n = a * k, T = pk(SIMPC);
    return V("simp-contexte", T[0] + N + T[1] + n + T[2], a / b, "Fraction : " + M(F(n, N)) + " ; on simplifie par " + k + " : " + M(F(a, b)) + ".", [GS("Fraction (sans simplifier) ?", n / N, M(F(n, N)) + "."), GS("Fraction irréductible ?", a / b, M(F(a, b)) + ".")], [TR(N / n, "Le tout (" + N + ") va au dénominateur.")]); };
  const perNot = () => { const [b, p] = pk([[9, R.int(1, 8)], [3, pk([1, 2, 4, 5, 7, 8])]]), n = b === 9 ? p : p, q = Math.floor(n / b), dg = b === 9 ? p : (n % 3) * 3;
    if (b === 9 && p % 3 === 0) return null; const ok = q + ",\\overline{" + dg + "}";
    return QC("Comment écrit-on " + M(F(n, b)) + " avec la notation de la période ?", [[M(ok), ""], [M(q + "{,}" + dg), "Il manque la barre : le chiffre " + dg + " se répète sans fin."], [M(q + "{,}\\overline{0" + dg + "}"), "Ce serait " + q + ",0" + dg + "0" + dg + "…"], [M("\\overline{" + q + "{,}" + dg + "}"), "La barre se place seulement sur les chiffres qui se répètent."]].map(([t, m]) => [t.replace(/,\\overline/, "{,}\\overline"), m]),
      M(F(n, b) + " = " + q + "{,}" + String(dg).repeat(4) + "\\ldots") + " : on écrit " + M(ok.replace(/,\\overline/, "{,}\\overline")) + ".", "notation"); };
  const finiPer = () => { const P = pk([[5, 9], [4, 3], [7, 9], [2, 3], [8, 9], [5, 3], [7, 3]]), Fi = shf([[3, 8], [7, 20], [9, 12], [6, 15], [11, 25], [3, 4], [13, 50], [7, 5]]).slice(0, 3);
    return QC("Laquelle de ces fractions a une écriture décimale périodique (qui ne s'arrête jamais) ?", [[M(F(P[0], P[1])), ""]].concat(Fi.map(([a, b]) => [M(F(a, b)), M(F(a, b) + " = " + D(r6(a / b))) + " : l'écriture s'arrête."])), M(F(P[0], P[1])) + " a un dénominateur " + P[1] + " (irréductible) : la division ne s'arrête pas.", "fini-periodique"); };
  const perArr = () => { const b = pk([3, 9]), n = R.int(b + 1, 5 * b); if (n % b === 0 || (b === 9 && n % 3 === 0)) return null; const v = Math.round((n / b) * 100) / 100, t = Math.floor((n / b) * 100) / 100; if (v === t) return null;
    return V("arrondi-per", "Arrondis " + M(F(n, b)) + " au centième.", v, M(F(n, b) + " = " + D(r6(Math.floor((n / b) * 10000) / 10000)) + "\\ldots") + " ; le chiffre des millièmes est 5 ou plus : on arrondit à " + M(D(v)) + ".", [GS("Écriture décimale (4 décimales) ?", r6(Math.floor((n / b) * 10000) / 10000), M(D(r6(Math.floor((n / b) * 10000) / 10000))) + "…"), GS("Arrondi au centième ?", v, M(D(v)) + ".")], [TR(t, "On ne tronque pas : le chiffre suivant (millièmes) est 5 ou plus, on arrondit au-dessus.")], { round: 0.01 }); };
  const perCmp = () => { const p = pk([2, 4, 5, 7, 8]), f = p / 9, o = [[F(p, 9), f], ["0{,}" + p + p, (11 * p) / 100], ["0{,}" + p + p + p, (111 * p) / 1000], ["0{,}" + p + (p + 1), (10 * p + p + 1) / 100]], up = R.rand() < 0.5 && p < 9, L = up ? o : o.slice(0, 3).concat([["0{,}" + p, p / 10]]), mx = L.reduce((a, b) => (b[1] > a[1] ? b : a));
    return QC("Quel est le plus grand de ces nombres ?", [[M(mx[0]), ""]].concat(L.filter((x) => x !== mx).map((x) => [M(x[0]), "Écris " + F(p, 9).replace(/\\frac\{(\d+)\}\{9\}/, "$1/9") + " = 0," + String(p).repeat(5) + "… et compare chiffre par chiffre."])), M(F(p, 9) + " = 0{,}" + String(p).repeat(5) + "\\ldots") + " : le plus grand est " + M(mx[0]) + ".", "compare-per"); };
  const PART = [["On partage un ruban de ", " m en ", " morceaux égaux. Longueur d'un morceau, en m, arrondie au centième ?"], ["Trois amis se partagent ", " CHF en ", " parts égales. Part de chacun, en CHF, arrondie au centime ?"], ["Une course de relais de ", " km est partagée en ", " relais égaux. Longueur d'un relais, en km, arrondie au centième ?"]];
  const perPart = () => { const T = pk(PART), b = T[0].startsWith("Trois") ? 3 : pk([3, 9]), n = R.int(b + 1, 6 * b); if (n % b === 0 || (b === 9 && n % 3 === 0)) return null; const v = Math.round((n / b) * 100) / 100;
    return V("partage", T[0] + n + T[1] + b + T[2], v, M(n + " : " + b + " = " + D(r6(Math.floor((n / b) * 10000) / 10000)) + "\\ldots") + " (division qui ne s'arrête pas) ; arrondi : " + M(D(v)) + ".", [GS("Division (quelques décimales) ?", r6(Math.floor((n / b) * 1000) / 1000), M(D(r6(Math.floor((n / b) * 1000) / 1000))) + "…"), GS("Arrondi au centième ?", v, M(D(v)) + ".")], [TR(Math.floor((n / b) * 100) / 100, "Arrondir n'est pas couper : regarde le chiffre suivant.")], { round: 0.01 }); };
  const comp9 = () => { const p = pk([2, 4, 5, 7]); return V("complement-per", "Calcule " + M("1 - 0{,}\\overline{" + p + "}") + " et donne le résultat sous forme de fraction.", (9 - p) / 9, M("0{,}\\overline{" + p + "} = " + F(p, 9)) + " ; " + M("1 - " + F(p, 9) + " = " + F(9, 9) + " - " + F(p, 9) + " = " + F(9 - p, 9)) + ".", [GS(M("0{,}\\overline{" + p + "}") + " en fraction ?", p / 9, M(F(p, 9)) + "."), GS("Résultat ?", (9 - p) / 9, M(F(9 - p, 9)) + ".")], [TR(r6(1 - p / 10), "La période continue : " + M("0{,}\\overline{" + p + "}") + " n'est pas 0," + p + "."), TR((10 - p) / 10, "Passe par les neuvièmes : " + M("0{,}\\overline{" + p + "} = " + F(p, 9)) + ".")]); };
  const tiers = () => { const k = pk([2, 4, 5, 7, 8]), q = Math.floor(k / 3), dg = (k % 3) * 3;
    return V("tiers", "Complète : " + M(q + "{,}\\overline{" + dg + "} = " + F("\\ ?\\ ", 3)), k, M("0{,}\\overline{3} = " + F(1, 3)) + " ; " + M(q + "{,}\\overline{" + dg + "} = " + F(k, 3)) + " (" + q + " unité" + (q > 1 ? "s" : "") + " = " + 3 * q + " tiers, plus " + k % 3 + ").", [GS("Combien de tiers dans " + q + " unité(s) ?", 3 * q, M(3 * q) + "."), GS("Numérateur ?", k, M(k) + ".")], [TR(dg, "Ce ne sont pas des neuvièmes : " + "0,333… = 1/3."), TR(k % 3, "Tu as oublié la partie entière : elle aussi s'écrit en tiers.")]); };
  const dixX = () => { const a = R.int(1, 4), p = pk([2, 4, 5, 7, 8]), v = 9 * a + p;
    return V("dix-x", "On pose " + M("x = " + a + "{,}\\overline{" + p + "}") + ". Calcule " + M("10x - x") + ".", v, M("10x = " + (10 * a + p) + "{,}\\overline{" + p + "}") + " ; " + M("10x - x = " + (10 * a + p) + "{,}\\overline{" + p + "} - " + a + "{,}\\overline{" + p + "} = " + v) + " (les périodes s'annulent). Donc " + M("9x = " + v) + " et " + M("x = " + F(v, 9)) + ".",
      [GS(M("10x") + " : partie entière ?", 10 * a + p, M(10 * a + p) + "."), GS(M("10x - x") + " ?", v, M(v) + ".")], [TR(9 * a, "Tu as oublié un chiffre : en multipliant par 10, la virgule avance d'un rang, la partie entière change."), TR(10 * a + p, "Retranche x : " + a + ",… ")]); };
  const neufPer = () => { const a = R.int(1, 6); return V("neuf-periode", "Combien vaut " + M(a + "{,}\\overline{9}") + " ? (Pense à " + M("0{,}\\overline{1} = " + F(1, 9)) + ".)", a + 1, M("0{,}\\overline{9} = 9 \\cdot 0{,}\\overline{1} = " + F(9, 9) + " = 1") + ", donc " + M(a + "{,}\\overline{9} = " + (a + 1)) + ".", [GS(M("0{,}\\overline{9}") + " en neuvièmes, simplifié ?", 1, M(F(9, 9) + " = 1") + "."), GS("Résultat ?", a + 1, M(a + 1) + ".")], [TR(r6(a + 0.99), "La période ne s'arrête jamais : 0,999… = 9/9.")]); };
  const foisNeuf = () => { const p = pk([2, 4, 5, 7, 8]), a = R.int(0, 2); return V("fois-neuf", "Calcule " + M("9 \\cdot " + a + "{,}\\overline{" + p + "}") + " (passe par une fraction).", 9 * a + p, M(a + "{,}\\overline{" + p + "} = " + F(9 * a + p, 9)) + ", donc " + M("9 \\cdot " + F(9 * a + p, 9) + " = " + (9 * a + p)) + ".", [GS(M(a + "{,}\\overline{" + p + "}") + " en neuvièmes : numérateur ?", 9 * a + p, M(F(9 * a + p, 9)) + "."), GS("Résultat ?", 9 * a + p, M(9 * a + p) + ".")], [TR(r6(9 * (a + p / 10)), "La période continue : ce n'est pas " + a + "," + p + "."), TR(r6(9 * (a + (11 * p) / 100)), "Utilise la fraction exacte.")]); };
  const sommePer = () => { const a = R.int(1, 3), b = R.int(0, 2), p = pk([2, 4, 5, 7]), q = 9 - p, v = a + b + 1;
    return V("somme-per", "Calcule " + M(a + "{,}\\overline{" + p + "} + " + b + "{,}\\overline{" + q + "}") + ".", v, "En neuvièmes : " + M(F(9 * a + p, 9) + " + " + F(9 * b + q, 9) + " = " + F(9 * v, 9) + " = " + v) + ".", [GS("Somme des numérateurs (neuvièmes) ?", 9 * v, M(9 * v) + "."), GS("Résultat ?", v, M(v) + ".")], [TR(r6(a + b + 0.99), M("0{,}\\overline{9}") + " vaut exactement 1."), TR(a + b, "Les périodes s'additionnent : " + p + " + " + q + " = 9 neuvièmes = 1.")]); };
  const ftMasse = () => { const [a, b] = pk([[3, 4], [2, 5], [3, 5], [1, 4], [3, 8], [2, 3], [5, 6]]), [u, w, f] = pk([["kg", "g", 1000], ["L", "mL", 1000], ["h", "min", 60], ["m", "cm", 100]]), q = R.int(2, 6), v = (q * f * a) / b; if (!Number.isInteger(v)) return null;
    return V("masse", "Combien de " + w + " font les " + M(F(a, b)) + " de " + M(q + "\\ \\text{" + u + "}") + " ?", v, M(q + "\\ \\text{" + u + "} = " + q * f + "\\ \\text{" + w + "}") + " ; " + M(F(a, b) + " \\cdot " + q * f + " = " + v) + " " + w + ".", [GS(M(q + "\\ \\text{" + u + "}") + " en " + w + " ?", q * f, M(q * f) + "."), GS("Les " + M(F(a, b)) + " ?", v, M(v) + " " + w + ".")], [TR(r6((q * a) / b), "La réponse est demandée en " + w + "."), TR((q * f) / b, "C'est " + F(1, b).replace(/\\frac\{1\}\{(\d+)\}/, "1/$1") + " ; prends-en " + a + ".")]); };
  const ftFrac = () => { const [a, b] = pk([[1, 2], [1, 3], [3, 4], [2, 3]]), [c, d] = pk([[2, 3], [3, 4], [2, 5], [4, 5], [5, 6]]), N = b * d * R.int(1, 3), v = (N * a * c) / (b * d); if (!Number.isInteger(v) || v < 2) return null;
    return V("de-fraction", "Une tarte est coupée en " + N + " parts égales. Léo en mange " + M(F(a, b)) + " des " + M(F(c, d)) + ". Combien de parts mange-t-il ?", v, M(F(c, d)) + " de " + N + " = " + M((N * c) / d) + " parts ; " + M(F(a, b)) + " de " + (N * c) / d + " = " + M(v) + " parts.", [GS("Les " + M(F(c, d)) + " de la tarte ?", (N * c) / d, M((N * c) / d) + " parts."), GS("Ce que mange Léo ?", v, M(v) + " parts.")], [TR((N * c) / d, "Il en mange seulement " + F(a, b).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2") + "."), TR((N * a) / b, "C'est une fraction d'une fraction : " + F(c, d).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2") + " d'abord.")]); };
  const complement = () => { const b = pk([4, 5, 6, 7, 8, 9, 10, 12]), a = R.int(1, b - 2); if (gcd9(a, b) > 1) return null;
    return V("complement", "Quelle fraction faut-il ajouter à " + M(F(a, b)) + " pour obtenir 1 ?", (b - a) / b, M("1 = " + F(b, b)) + " ; " + M(F(b, b) + " - " + F(a, b) + " = " + F(b - a, b)) + ".", [GS("1 en " + b + "e(s) ?", 1, M(F(b, b)) + "."), GS("Fraction à ajouter ?", (b - a) / b, M(F(b - a, b)) + ".")], [TR(a / b, "C'est la fraction de départ."), TR((b - a) / (2 * b), "1 = " + b + "/" + b + ".")]); };
  const rp = (lv, i) => A9.fracrep[lv][i == null ? A9.fracrep[lv].length - 1 : i]; /* représenter (pk2) et compare-meme : tirés plus souvent (9NO6.01, 9NO6.02) */
  more("fracrep", 1, rp(1), rp(1), rp(1, 1), reprSeg, reprTab, plusUn); more("fracrep", 2, rp(2), rp(2), reprCases, reprPlus, memeNum); more("fracrep", 3, rp(3), rp(3), reprCases, reprPlus); tech("fracrep", 0, "repr-segment", "repr-cases", "repr-tablette", "repr-plus-un"); tech("fracrep", 1, "meme-num", "plus-que-un");
  more("fracsimp", 1, irrQcm); more("fracsimp", 2, simpCtx); more("fracsimp", 3, simpCtx); tech("fracsimp", 1, "irr-qcm", "simp-contexte");
  more("fracper", 1, perNot, tiers); more("fracper", 2, comp9, finiPer, perArr, perPart, foisNeuf); more("fracper", 3, perCmp, dixX, neufPer, sommePer, perPart);
  tech("fracper", 0, "notation", "fini-periodique", "arrondi-per", "compare-per", "partage"); tech("fracper", 2, "complement-per", "tiers", "dix-x", "neuf-periode", "fois-neuf", "somme-per");
  more("fractout", 2, ftMasse); more("fractout", 3, ftFrac); tech("fractout", 0, "masse", "de-fraction");
  more("fracadd", 1, complement); tech("fracadd", 2, "complement");

  // --- 9FA1.01 reconnaître la proportionnalité (proptab) ---
  const recoProp = () => { const [t, ok, e] = pk([["Dans un tableau de proportionnalité, si la première grandeur double, la seconde…", "double aussi", "Proportionnalité : on multiplie les deux grandeurs par le même nombre."], ["Dans un tableau de proportionnalité, si on ajoute deux colonnes, la nouvelle colonne…", "est encore proportionnelle (on ajoute les deux lignes)", "Les sommes de colonnes restent proportionnelles."], ["Dans un tableau de proportionnalité, le quotient (deuxième ligne) : (première ligne)…", "est le même pour toutes les colonnes", "C'est le coefficient de proportionnalité."]]);
    return QC(t, [[ok, ""], ["augmente de 2", e], ["dépend de la colonne", e], ["ne change pas", e]].slice(0, 4), t.replace("…", " " + ok + ".") + " " + e, "reco-propriete"); };
  const recoPromo = () => { const p = r6(pk([1.5, 2, 2.5, 3, 4])), n = pk([3, 4, 5]), r = r6(p * n - pk([0.5, 1, 1.5]));
    return QC("Un cahier coûte " + M(D(p) + "\\ \\text{CHF}") + " ; le lot de " + n + " cahiers coûte " + M(D(r) + "\\ \\text{CHF}") + ". Le prix est-il proportionnel au nombre de cahiers ?", [["Non : " + n + " cahiers devraient coûter " + Dt(r6(p * n)) + " CHF", ""], ["Oui : plus on achète, plus on paie", "Payer plus ne suffit pas : il faudrait payer " + n + " fois plus."], ["Oui : le prix d'un cahier ne change pas", "Dans le lot, un cahier revient moins cher."]],
      "Proportionnel : " + n + " cahiers coûteraient " + M(n + " \\cdot " + D(p) + " = " + D(r6(p * n))) + " CHF ; le lot coûte " + M(D(r)) + " CHF : non.", "reco-promo"); };
  const recoQuel = () => { const k = pk([2, 3, 4, 1.5, 2.5]), xs = [2, 4, 5], ok = xs.map((x) => r6(k * x)), c1 = pk([3, 4, 5]), b1 = xs.map((x) => x + c1), b2 = [r6(k * 2), r6(k * 4), r6(k * 5 + 1)], b3 = xs.map((x) => x * x), T = (y) => "(" + xs.map((x, i) => x + " → " + Dt(y[i])).join(" ; ") + ")";
    return QC("Lequel de ces tableaux est un tableau de proportionnalité ?", [[T(ok), ""], [T(b1), "On ajoute toujours le même nombre : ce n'est pas multiplier."], [T(b2), "Le dernier quotient n'est pas le même."], [T(b3), "Les quotients ne sont pas égaux."]], "Dans " + T(ok) + ", chaque nombre est multiplié par " + Dt(k) + ".", "reco-quel-tableau"); };
  const recoCorr = () => { const k = pk([2.5, 3, 4, 1.5, 6]), x = [4, 6, 10], y = x.map((v) => r6(k * v)), e = pk([1, 2, -1]); y[2] = r6(y[2] + e);
    return V("reco-corriger", "Ce tableau devrait être un tableau de proportionnalité : " + M(x.map((v, i) => v + " \\to " + D(y[i])).join(" \\quad ")) + ". Une valeur de la deuxième ligne est fausse. Quelle valeur faudrait-il écrire à sa place ?", r6(k * 10),
      "Coefficient : " + M(D(y[0]) + " : 4 = " + D(k)) + " et " + M(D(y[1]) + " : 6 = " + D(k)) + " ; pour 10 : " + M("10 \\cdot " + D(k) + " = " + D(r6(k * 10))) + " (et non " + M(D(y[2])) + ").",
      [GS("Coefficient (avec les deux premières colonnes) ?", k, M(D(k)) + "."), GS("Valeur correcte pour 10 ?", r6(k * 10), M(D(r6(k * 10))) + ".")], [TR(y[2], "C'est la valeur fausse."), TR(r6(y[0] + y[1]), "4 + 6 = 10 : la somme des deux premières colonnes donne aussi la bonne valeur, vérifie ton calcul.")]); };
  more("proptab", 1, recoProp); more("proptab", 2, recoPromo, recoQuel); more("proptab", 3, recoCorr); tech("proptab", 2, "reco-propriete", "reco-promo", "reco-quel-tableau", "reco-corriger");

  // --- 9FA2.01 conventions d'écriture, 9FA2.03 écrire une expression (litelab) ---
  const convPuiss = () => { const [t, o] = pk([["a \\cdot a \\cdot a", ["a^3", "3a", "a + 3", "3 + a"]], ["a + a + a + a", ["4a", "a^4", "4 + a", "a4"]], ["3 \\cdot a \\cdot a", ["3a^2", "(3a)^2", "6a", "3 + a^2"]], ["b \\cdot b \\cdot 2", ["2b^2", "(2b)^2", "4b", "b^4"]]]);
    return QC("Quelle écriture est égale à " + M(t) + " ?", o.map((x, i) => [M(x), i ? "Un produit d'un même nombre s'écrit avec une puissance ; une somme répétée, avec un produit." : ""]), M(t + " = " + o[0]) + ".", "puissance-qcm"); };
  const convSens = () => { const n = R.int(2, 9), [t, o] = pk([[n + "x", [n + " \\cdot x", n + " + x", n + "0 + x", "x^" + n]], ["x^" + n, [Array(n > 4 ? 3 : n).fill("x").join(" \\cdot ") + (n > 4 ? " \\cdot \\ldots" : ""), n + " \\cdot x", "x + " + n, "x^2 \\cdot " + n]], [n + "(x + 1)", [n + " \\cdot (x + 1)", n + "x + 1", n + " + x + 1", "(" + n + "x)^1"]]]);
    if (t.startsWith("x^") && n > 4) return null; return QC("Que signifie " + M(t) + " ?", o.map((x, i) => [M(x), i ? "Entre un nombre et une lettre (ou une parenthèse), le signe · est sous-entendu ; l'exposant compte les facteurs." : ""]), M(t + " = " + o[0]) + ".", "sens"); };
  const convCarre = () => { const k = R.int(2, 5), a = R.int(2, 6), v = k * a * a;
    return V("conv-carre", "Calcule " + M(k + "a^2") + " pour " + M("a = " + a) + ".", v, "L'exposant porte seulement sur " + M("a") + " : " + M(k + " \\cdot " + a + "^2 = " + k + " \\cdot " + a * a + " = " + v) + ".", [GS(M(a + "^2") + " = ?", a * a, M(a * a) + "."), GS(M(k + "a^2") + " = ?", v, M(v) + ".")], [TR((k * a) ** 2, M(k + "a^2") + " n'est pas " + M("(" + k + "a)^2") + " : le carré porte sur a seulement."), TR(2 * k * a, M("a^2 = a \\cdot a") + ", pas " + M("2a") + ".")]); };
  const convParen = () => { const k = R.int(2, 6), a = R.int(2, 9), b = R.int(2, 9), v = k * (a + b);
    return V("conv-parenth", "Calcule " + M(k + "(a + b)") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M(k + "(a + b) = " + k + " \\cdot (" + a + " + " + b + ") = " + k + " \\cdot " + (a + b) + " = " + v) + ".", [GS(M("a + b") + " = ?", a + b, M(a + b) + "."), GS("Résultat ?", v, M(v) + ".")], [TR(k * a + b, "Le facteur " + k + " multiplie toute la parenthèse."), TR(k + a + b, "Le signe · est sous-entendu devant la parenthèse.")]); };
  const convErr = () => { const a = R.int(2, 5), b = R.int(2, 5), p = a * b; if (a === b) return null;
    return QC("Tom écrit : " + M("a \\cdot " + a + " \\cdot b \\cdot a \\cdot " + b + " = " + a + b + "a^2b") + ". Quelle est l'écriture correcte ?", [[M(p + "a^2b"), ""], [M(a + b + "a^2b"), "Les nombres se multiplient : " + a + " · " + b + " = " + p + "."], [M(p + "a^2b^2"), "b n'apparaît qu'une fois."], [M(p + "ab"), "a apparaît deux fois : a²."]], "On multiplie les nombres (" + M(a + " \\cdot " + b + " = " + p) + ") et on regroupe les lettres : " + M(p + "a^2b") + ".", "erreur-ecriture"); };
  const perimExpr = () => { const k = R.int(2, 9), f = pk(["carré", "triangle équilatéral", "losange"]), n = f === "triangle équilatéral" ? 3 : 4;
    return QC("Un " + f + " a des côtés de longueur " + M("a + " + k) + ". Quelle expression donne son périmètre ?", [[M(n + "(a + " + k + ")"), ""], [M(n + "a + " + k), "Les " + n + " côtés mesurent a + " + k + " : le " + k + " compte " + n + " fois."], [M("(a + " + k + ")^" + n), "Un périmètre est une somme de longueurs, pas une puissance."], [M("a + " + n * k), "Il manque les " + n + " fois a."]], "Périmètre = " + n + " côtés : " + M(n + "(a + " + k + ") = " + n + "a + " + n * k) + ".", "perim-expr"); };
  const ageExpr = () => { const k = R.int(2, 4), c = R.int(2, 6), d = R.int(3, 9);
    return QC("Léa a " + M("x") + " ans. Son père a " + k + " fois son âge plus " + c + " ans. Quelle expression donne l'âge du père dans " + d + " ans ?", [[M(k + "x + " + (c + d)), ""], [M(k + "(x + " + d + ") + " + c), "Dans " + d + " ans, le père aura " + d + " ans de plus, pas " + k * d + "."], [M(k + "x + " + c), "C'est son âge aujourd'hui."], [M("x + " + (k + c + d)), "Le père a " + k + " fois l'âge de Léa : " + k + "x."]], "Aujourd'hui : " + M(k + "x + " + c) + " ; dans " + d + " ans : " + M(k + "x + " + c + " + " + d + " = " + k + "x + " + (c + d)) + ".", "age"); };
  const billets = () => { const [p, q, s] = pk([[10, 20, "billets de"], [2, 5, "pièces de"], [20, 50, "billets de"]]);
    return QC("Noé a " + M("a") + " " + s + " " + p + " CHF et " + M("b") + " " + s + " " + q + " CHF. Quelle expression donne la somme qu'il possède (en CHF) ?", [[M(p + "a + " + q + "b"), ""], [M("(a + b) \\cdot " + (p + q)), "Chaque sorte de billet a sa propre valeur."], [M(p + q + "ab"), "On additionne les deux montants."], [M("a + b"), "C'est le nombre de " + s.split(" ")[0] + ", pas la somme d'argent."]], "Montant : " + M(p + " \\cdot a + " + q + " \\cdot b = " + p + "a + " + q + "b") + ".", "billets"); };
  const plusCourt = () => { const [t, o] = pk([["x \\cdot 4", ["4x", "x4", "4 + x", "x^4"]], ["a \\cdot b \\cdot 5", ["5ab", "ab5", "5 + ab", "a^5b"]], ["3 \\cdot (a + 2)", ["3(a + 2)", "3a + 2", "(a + 2)3", "3 + a + 2"]], ["y \\cdot y \\cdot 2", ["2y^2", "(2y)^2", "y^2 + 2", "2yy2"]], ["b \\cdot 7 \\cdot b \\cdot b", ["7b^3", "(7b)^3", "7 + b^3", "21b"]]]);
    return QC("Quelle est l'écriture la plus courte (et correcte) de " + M(t) + " ?", o.map((x, i) => [M(x), i ? "Conventions : le nombre devant, les lettres ensuite, sans signe · ; un même facteur répété s'écrit avec une puissance." : ""]), M(t + " = " + o[0]) + " : le nombre devant, puis les lettres (puissance pour un facteur répété).", "plus-court"); };
  T9.litelab.push(["Conventions d'écriture (3a, a², 2(a + b))", []]); const TL = T9.litelab.length - 1;
  more("litelab", 1, convPuiss, convSens, plusCourt, billets); more("litelab", 2, convCarre, convParen, perimExpr); more("litelab", 3, convErr, ageExpr);
  tech("litelab", TL, "plus-court", "puissance-qcm", "sens", "conv-carre", "conv-parenth", "erreur-ecriture"); tech("litelab", 2, "billets", "age"); tech("litelab", 1, "perim-expr");

  // ===================== 11.12 (/contenu intégration) : N1 légers des techniques sorties du N1 (grille du 10.12) =====================
  /* Les propositions de difficulté du 11.12 sortaient du N1 les formes lourdes (bateau, bd, « ce qui reste », « retrouver le tout »,
     sens inverse du change…) ; tests/ref_co.js exige ≥ 3 techniques et 4 formes par niveau. Chaque technique sortie garde donc au
     N1 une forme d'UNE étape, faisable de tête (règle tenue, pas assouplie). */
  const rendu1 = () => { const n = R.int(2, 3), p = pk([1.2, 1.5, 0.8, 2.5, 1.8, 2.2, 3.5]), b = n * p > 6 ? 20 : 10, t = r6(n * p), v = r6(b - t);
    return V("rendu-simple", "Tu achètes " + M(n) + " croissants à " + M(D(p)) + " CHF pièce et tu paies avec un billet de " + M(b) + " CHF. Combien te rend-on (en CHF) ?", v, "Prix : " + M(n + " \\cdot " + D(p) + " = " + D(t)) + " CHF ; rendu : " + M(b + " - " + D(t) + " = " + D(v)) + " CHF.",
      [GS("Prix des " + n + " croissants (CHF) ?", t, M(D(t)) + "."), GS("Rendu (CHF) ?", v, M(D(v)) + ".")], [TR(r6(b - p), "Tu achètes " + n + " croissants, pas un seul."), TR(t, "C'est le prix payé ; on demande la monnaie rendue.")]); };
  const partage1 = () => { const n = R.int(2, 5), u = pk([1.5, 2.5, 1.2, 0.8, 2.4, 1.6, 0.6, 3.5]), L = r6(n * u), [obj, un] = pk([["Un ruban", "m"], ["Une planche", "m"], ["Une corde", "m"]]);
    return V("partage-simple", obj + " de " + M(D(L)) + " " + un + " est coupé" + (obj.startsWith("Une") ? "e" : "") + " en " + M(n) + " morceaux de même longueur. Combien mesure un morceau (en " + un + ") ?", u, M(D(L) + " : " + n + " = " + D(u)) + " " + un + ".",
      [GS("Longueur d'un morceau (" + un + ") ?", u, M(D(u)) + ".")], [TR(r6(L * n), "On partage : c'est une division."), TR(r6(L - n), "On partage en " + n + " : on divise, on ne soustrait pas.")]); };
  more("decprob", 1, rendu1, partage1); tech("decprob", 1, "rendu-simple"); tech("decprob", 3, "partage-simple");
  const angVoisin = () => { const a = R.int(35, 145), opp = R.rand() < 0.4; if (a === 90) return null; const v = opp ? a : 180 - a;
    return V("angle-voisin", "Dans un parallélogramme " + M("ABCD") + ", l'angle " + M("\\widehat{A}") + " mesure " + M(a + "°") + ". Combien mesure l'angle " + M(opp ? "\\widehat{C}" : "\\widehat{B}") + " (en degrés) ?", v,
      opp ? "Dans un parallélogramme, les angles opposés sont égaux : " + M("\\widehat{C} = " + a + "°") + "." : "Deux angles voisins d'un parallélogramme sont supplémentaires : " + M("180° - " + a + "° = " + v + "°") + ".",
      [GS("Mesure de l'angle (en degrés) ?", v, M(v + "°") + ".")], [TR(opp ? 180 - a : a, opp ? "A et C sont opposés : ils sont égaux." : "A et B sont voisins : leur somme fait 180°."), TR(360 - a, "Deux angles voisins font 180°, pas 360°.")], { fig: GF.paraAngles(a, Object.assign({ la: a + "°", names: true }, opp ? { lc: "?" } : { lb: "?" })) }); };
  more("quadri", 1, angVoisin); tech("quadri", 0, "angle-voisin");
  const resteFrac = () => { const b = pk([3, 4, 5, 6, 8, 10]), a = R.int(1, b - 1); if (gcd9(a, b) > 1 || (b === 2)) return null; const [qui, quoi] = pk([["Léa mange", "d'une pizza"], ["On a peint", "d'un mur"], ["Tom a lu", "d'un livre"], ["On a vidé", "d'une bouteille"]]);
    return V("reste-simple", qui + " " + M(F(a, b)) + " " + quoi + ". Quelle fraction " + quoi.replace(/^d'une? /, (m) => (m === "d'une " ? "de la " : "du ")).replace(/^du ([aeiouh])/, "de l'$1") + " reste-t-il ?", (b - a) / b,
      "Le tout vaut " + M(F(b, b)) + " : " + M(F(b, b) + " - " + F(a, b) + " = " + F(b - a, b)) + ".", [GS("Fraction qui reste ?", (b - a) / b, M(F(b - a, b)) + ".")], [TR(a / b, "C'est la part déjà prise ; on demande ce qui reste."), TR(1 / (b - a), "Le tout vaut " + b + "/" + b + " : enlève " + a + "/" + b + ".")]); };
  const toutUnite = () => { const b = pk([2, 3, 4, 5, 10]), v = R.int(3, 12), N = b * v, nom = { 2: "La moitié", 3: "Le tiers", 4: "Le quart", 5: "Le cinquième", 10: "Le dixième" }[b];
    return V("tout-unite", nom + " " + M("(" + F(1, b) + ")") + " d'un nombre vaut " + M(v) + ". Quel est ce nombre ?", N, "Le nombre vaut " + M(b) + " fois " + M(v) + " : " + M(b + " \\cdot " + v + " = " + N) + ".",
      [GS("Le nombre ?", N, M(N) + ".")], [TR(r6(v / b), "On connaît une partie ; le tout est " + b + " fois plus grand."), TR(v + b, "Multiplie par " + b + ".")]); };
  more("fractout", 1, resteFrac, toutUnite); tech("fractout", 1, "reste-simple"); tech("fractout", 2, "tout-unite");
  const chDiv1 = () => { const t = pk([0.9, 1.1]), n = pk([10, 20, 30, 40, 50, 100]), c = r6(n * t);
    return V("taux-inverse-simple", "Le taux de change est " + M("1\\ \\text{EUR} = " + D(t) + "\\ \\text{CHF}") + ". Combien d'euros obtient-on pour " + M(D(c)) + " CHF ?", n, "Chaque euro coûte " + M(D(t)) + " CHF : " + M(D(c) + " : " + D(t) + " = " + n) + " EUR.",
      [GS("Nombre d'euros ?", n, M(n) + " EUR.")], [TR(r6(c * t), "Pour passer des CHF aux EUR, on divise par le taux."), TR(c, "Les montants changent avec la monnaie.")]); };
  const chCmp1 = () => { const t = 0.9, p = pk([10, 20, 30, 40, 50]), e = r6(p * t), ch = R.rand() < 0.5, q = ch ? r6(e - pk([1, 2, 3])) : p;
    return QL("Le taux de change est " + M("1\\ \\text{EUR} = 0{,}9\\ \\text{CHF}") + ". Un livre coûte " + M(p) + " EUR en France et " + M(D(q)) + " CHF en Suisse. Où est-il le moins cher ?", ["en France", "en Suisse"], ch ? 2 : 1,
      M(p + "\\ \\text{EUR} = " + p + " \\cdot 0{,}9 = " + D(e)) + " CHF, contre " + M(D(q)) + " CHF en Suisse : moins cher " + (ch ? "en Suisse" : "en France") + ".", "compare-simple"); };
  const chComm = () => { const t = pk([0.95, 0.93, 0.96, 1.05]), n = pk([150, 250, 350, 450, 120, 180]), k = pk([2, 3, 5]), c = r6(n * t), v = r6(c + k);
    return V("commission", "Au bureau de change, " + M("1\\ \\text{EUR} = " + D(t) + "\\ \\text{CHF}") + " et chaque opération coûte en plus " + M(k) + " CHF de frais. Combien paie-t-on en tout (en CHF) pour obtenir " + M(n) + " EUR ?", v,
      M(n + " \\cdot " + D(t) + " = " + D(c)) + " CHF, plus les frais : " + M(D(c) + " + " + k + " = " + D(v)) + " CHF.", [GS("Prix des " + n + " EUR (CHF) ?", c, M(D(c)) + "."), GS("Avec les frais (CHF) ?", v, M(D(v)) + ".")], [TR(c, "Ajoute les frais de " + k + " CHF."), TR(r6(n / t + k), "Des EUR aux CHF, on multiplie par le taux.")]); };
  more("change", 1, chDiv1, chCmp1); more("change", 3, chComm); tech("change", 0, "commission"); tech("change", 1, "taux-inverse-simple"); tech("change", 2, "compare-simple");


  // ===================== 11.12 (/contenu N3) : niveau 3 de 9e durci (grille du 10.12 : plusieurs étapes, problème inverse ou
  // transfert, énoncé à comprendre, papier-crayon) =====================
  /* Sonde v2 et lecture : le N3 de 9e ne remplissait la grille que 3 fois sur 16 (deux étapes de tête). Par ordre de préférence :
     (a) formes déjà exigeantes gardées au N3, formes légères rendues au N1–N2 (toujours servies) ; (b) N3 existants rendus
     exigeants ; (c) N3 neufs modelés sur les épreuves de 9e (tools/niveau_910.md). ≥ 3 techniques et ≥ 4 formes par niveau. */
  const rt = (f) => () => { for (let i = 0; i < 30; i++) { const q = f(); if (q) return q; } return null; }; /* forme à tirage contraint : réessayée sur place */
  const set = (id, lv, fns) => { const a = A9[id][lv]; a.length = 0; a.push(...fns); };
  const fct = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push([p, e]); } return o; };
  const PFs = (n) => fct(n).map(([p, e]) => p + (e > 1 ? "^{" + e + "}" : "")).join(" \\cdot ");
  const ndiv = (n) => fct(n).reduce((s, x) => s * (x[1] + 1), 1);
  const Ni = (n) => D(n).replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\text{'}"), Mi = (n) => M(Ni(n));
  // --- arithmétique : multdiv, premiers, divcrit, arith ---
  const compte3 = () => { const p = pk([7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 25]), lo = R.int(1001, 2400), hi = R.int(3600, 4999), a = Math.ceil(lo / p), b = Math.floor(hi / p), v = b - a + 1;
    return V("compte-grand", "Pour une tombola, on vend les billets numérotés de " + Mi(lo) + " à " + Mi(hi) + ". Un billet gagne un lot si son numéro est un multiple de " + M(p) + ". Combien de billets gagnants y a-t-il ?", v,
      "Premier multiple : " + M(a + " \\cdot " + p + " = " + a * p) + " ; dernier : " + M(b + " \\cdot " + p + " = " + b * p) + ". Ce sont les multiples " + M(a) + "e à " + M(b) + "e : " + M(b + " - " + a + " + 1 = " + v) + ".",
      [GS("Premier multiple de " + p + " à partir de " + lo + " ?", a * p, M(a + " \\cdot " + p + " = " + a * p) + "."), GS("Dernier multiple de " + p + " jusqu'à " + hi + " ?", b * p, M(b + " \\cdot " + p + " = " + b * p) + "."), GS("Combien de multiples ?", v, "Du " + a + "e au " + b + "e : " + M(b + " - " + a + " + 1 = " + v) + ".")],
      [TR(v - 1, "Du " + a + "e au " + b + "e multiple, il y en a " + b + " − " + a + " + 1 : n'oublie pas le premier."), TR(b, "Les multiples avant " + lo + " ne comptent pas."), TR(Math.round((hi - lo) / p), "Repère le premier et le dernier multiple, puis compte-les.")]); };
  const nbDivG = () => { const n = pk([84, 90, 96, 100, 108, 120, 126, 132, 144, 150, 156, 168, 180, 196, 225]), L = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) L.push(d); const v = ndiv(n), sq = Number.isInteger(Math.sqrt(n));
    return V("nb-div-grand", "Combien de diviseurs le nombre " + M(n) + " possède-t-il ? (Écris-les par paires.)", v,
      "Paires : " + L.map((d) => d + " · " + n / d).join(" ; ") + " ; " + M(L.length) + " paires" + (sq ? ", dont un carré (" + Math.sqrt(n) + " · " + Math.sqrt(n) + ") qui ne donne qu'un diviseur" : "") + " : " + M(v) + " diviseurs.",
      [GS("Combien de paires « " + M("d \\cdot \\frac{" + n + "}{d}") + " » avec " + M("d \\le \\frac{" + n + "}{d}") + " ?", L.length, L.map((d) => d + " · " + n / d).join(" ; ") + "."), GS("Combien de diviseurs ?", v, sq ? "Chaque paire donne deux diviseurs, sauf " + Math.sqrt(n) + " · " + Math.sqrt(n) + " : " + M(v) + "." : "Chaque paire donne deux diviseurs : " + M(v) + ".")],
      [TR(L.length, "Chaque paire donne DEUX diviseurs."), TR(v - 2, "1 et " + n + " sont aussi des diviseurs."), TR(sq ? v + 1 : v - 1, sq ? Math.sqrt(n) + " · " + Math.sqrt(n) + " ne donne qu'un diviseur." : "Compte chaque paire en entier.")]); };
  set("multdiv", 3, [rt(compte3), rt(nbDivG), B("multdiv", 3, /multiples à la fois/, "compte-commun"), communs]);
  tech("multdiv", 1, "nb-div-grand"); tech("multdiv", 2, "compte-grand");
  const carreP = () => { const m = pk([2, 3, 4, 5, 6]), k = pk([2, 3, 5, 6, 7, 10, 14, 15, 21]), n = m * m * k; if (n < 40 || n > 800 || k === m) return null;
    return V("carre-parfait", "Par quel plus petit nombre entier faut-il multiplier " + M(n) + " pour obtenir le carré d'un nombre entier ? (Décompose " + M(n) + " en facteurs premiers.)", k,
      M(n + " = " + PFs(n)) + ". Un carré a tous ses exposants pairs : il manque " + M(PFs(k)) + ", soit " + M(k) + ". Vérification : " + M(n + " \\cdot " + k + " = " + n * k + " = " + m * k + "^2") + ".",
      [GS("Décompose " + n + " : combien de facteurs premiers y ont un exposant IMPAIR ?", fct(k).length, M(n + " = " + PFs(n)) + " : " + fct(k).map((x) => x[0]).join(" et ") + "."), GS("Plus petit multiplicateur ?", k, M(PFs(k) + " = " + k) + " : " + M(n * k + " = " + m * k + "^2") + ".")],
      [TR(n, "Multiplier par lui-même donne bien un carré, mais pas le plus petit multiplicateur."), fct(k).length > 1 ? TR(fct(k)[0][0], "Il faut rendre pairs TOUS les exposants impairs.") : TR(k * k, "Tu as multiplié par le carré : un seul facteur de plus suffit à rendre l'exposant pair."), TR(m * k, "C'est le nombre dont on obtient le carré.")]); };
  const grandFP = () => { const P = pk([11, 13, 17, 19, 23, 29, 31]), s = pk([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [2, 2, 3], [2, 3, 3], [2, 2, 5], [3, 3], [5, 7]]), n = s.reduce((a, b) => a * b, P); if (n < 250 || n > 3000) return null;
    return V("grand-facteur-grand", "Pour décomposer " + Mi(n) + " en produit de facteurs premiers, Tom le divise successivement par 2, 3, 5, 7… autant de fois que possible. Quel est le plus grand facteur premier qu'il obtient ?", P,
      "On divise par les petits nombres premiers : " + M(n + " = " + s.join(" \\cdot ") + " \\cdot " + P) + " ; " + M(P) + " est premier (ni 2, ni 3, ni 5, ni 7" + (P > 25 ? ", ni 11, ni 13" : "") + " ne le divisent).",
      [GS("Plus petit facteur premier de " + n + " ?", s[0], M(n + " : " + s[0] + " = " + n / s[0]) + "."), GS("Que reste-t-il après avoir divisé par " + s.join(", ") + " ?", P, M(P) + ", premier.")],
      [TR(Math.max(...s), "Il reste un facteur plus grand après les petits nombres premiers."), TR(n / s[0], M(n / s[0]) + " n'est pas premier : continue la décomposition.")]); };
  set("premiers", 3, [rt(carreP), rt(grandFP), lequelPremier(true), B("premiers", 3, /premiers différents/, "nb-distincts"), B("premiers", 3, /Quel nombre a pour décomposition/, "recompose")]);
  more("premiers", 2, B("premiers", 3, /Combien de facteurs le produit/, "nb-facteurs")); tech("premiers", 1, "carre-parfait", "grand-facteur-grand");
  const div36 = () => { const cd = pk([12, 16, 24, 28, 32, 36, 48, 52, 56, 64, 72, 76, 84, 92, 96]), a = R.int(1, 9), b = R.int(0, 9), s = a + b + Math.floor(cd / 10) + (cd % 10), x = (9 - (s % 9)) % 9; if (x <= 1) return null;
    const x3 = (3 - (s % 3)) % 3;
    return V("chiffre-36", "Dans le nombre " + M(a + "\\," + b + "\\," + "\\square\\," + cd) + ", quel chiffre faut-il écrire à la place du carré pour obtenir un multiple de " + M(36) + " ? (" + M("36 = 4 \\cdot 9") + ")", x,
      "Divisible par 4 : " + M(cd) + " est un multiple de 4, c'est déjà bon. Divisible par 9 : somme des chiffres " + M(s + " + \\square") + " multiple de 9, donc " + M("\\square = " + x) + " (somme " + M(s + x) + ").",
      [GS(M(cd) + " est un multiple de 4. Somme des chiffres connus ?", s, M(a + " + " + b + " + " + Math.floor(cd / 10) + " + " + (cd % 10) + " = " + s) + "."), GS("Chiffre manquant ?", x, M(s + " + " + x + " = " + (s + x)) + ", multiple de 9.")],
      [TR(x3 === x ? x + 3 : x3, "Multiple de 3 ne suffit pas : 36 = 4 · 9, il faut la somme multiple de 9."), TR(9 - x, "On complète la somme jusqu'au multiple de 9 suivant.")]); };
  const etoiles = () => { const a = R.int(1, 9), b = R.int(0, 9), N = (u, w) => 1000 * a + 100 * u + 10 * b + w; let best = -1, b9 = -1, b5 = -1;
    for (let u = 0; u <= 9; u++) for (let w = 0; w <= 9; w++) { const n = N(u, w); if (n % 45 === 0) best = Math.max(best, n); if (n % 9 === 0) b9 = Math.max(b9, n); if (n % 5 === 0) b5 = Math.max(b5, n); }
    if (best < 0 || b9 === best) return null; const s = a + b;
    return V("deux-chiffres", "On remplace " + M("\\square") + " et " + M("\\triangle") + " par des chiffres dans " + M(a + "\\,\\square\\," + b + "\\,\\triangle") + " pour obtenir un nombre divisible par 5 et par 9. Quel est le plus grand nombre possible ?", best,
      "Divisible par 5 : " + M("\\triangle = 0") + " ou " + M("5") + ". Divisible par 9 : somme des chiffres multiple de 9. On prend " + M("\\square") + " le plus grand possible : " + Mi(best) + " (somme " + M(String(best).split("").reduce((x, y) => x + +y, 0)) + ").",
      [GS("Somme des chiffres connus ?", s, M(a + " + " + b + " = " + s) + "."), GS("Chiffre " + M("\\square") + " le plus grand possible (avec " + M("\\triangle") + " = 0 ou 5) ?", Math.floor(best / 100) % 10, "Somme " + M(String(best).split("").reduce((x, y) => x + +y, 0)) + " : multiple de 9."), GS("Le nombre ?", best, Mi(best) + ".")],
      [TR(b9, "Divisible par 9, mais pas par 5 : le dernier chiffre doit être 0 ou 5."), TR(b5, "Divisible par 5, mais la somme des chiffres n'est pas un multiple de 9.")]); };
  set("divcrit", 3, [rt(div36), rt(etoiles), old("divcrit", 3, ["compte-intervalle-18", "compte-intervalle-6", "compte-intervalle-15"]), old("divcrit", 3, ["combien-chiffres-9", "combien-chiffres-3"]), old("divcrit", 2, ["compte-4", "compte-25"])]);
  more("divcrit", 2, old("divcrit", 3, ["chiffre-12"])); tech("divcrit", 1, "deux-chiffres"); tech("divcrit", 2, "chiffre-36");
  set("arith", 3, [B("arith", 3, /bus/, "bus"), B("arith", 3, /sachets/, "sachets"), B("arith", 3, /paver/, "pavage"), bouquets, facteurs(true), pgPpProd, morceaux, restes, rects]);
  // --- proportionnalité, fractions : prop, proptab, change, fractout, fracsimp ---
  const PRD = [["Du fromage se vend au poids", "kg", "fromage"], ["Du tissu se vend au mètre", "m", "tissu"], ["De l'essence se vend au litre", "L", "essence"], ["Du raisin se vend au poids", "kg", "raisin"]];
  const prixDec = () => { const [t, u, o] = pk(PRD), pu = pk([2.4, 3.6, 4.8, 6.2, 12.4, 18.6, 1.84, 2.16, 24.8]), q1 = r6(R.int(3, 9) / 2 + pk([0, 0.2, 0.3])), q2 = r6(R.int(3, 11) / 2), p1 = r6(pu * q1), v = r6(pu * q2);
    if (q1 === q2 || Math.round(p1 * 100) !== r6(p1 * 100) || Math.round(v * 100) !== r6(v * 100) || Number.isInteger(q1)) return null;
    return V("prix-decimal", "Au marché. " + t + " : Lina paie " + M(D(p1)) + " CHF pour " + M(D(q1) + "\\ \\text{" + u + "}") + " de " + o + ". Son voisin en achète " + M(D(q2) + "\\ \\text{" + u + "}") + " au même prix. Combien paie-t-il (en CHF) ?", v,
      "Prix d'un " + u + " : " + M(D(p1) + " : " + D(q1) + " = " + D(pu)) + " CHF ; pour " + D(q2).replace("{,}", ",") + " " + u + " : " + M(D(q2) + " \\cdot " + D(pu) + " = " + D(v)) + " CHF.",
      [GS("Prix d'un " + u + " (CHF) ?", pu, M(D(p1) + " : " + D(q1) + " = " + D(pu)) + "."), GS("Prix de " + D(q2).replace("{,}", ",") + " " + u + " (CHF) ?", v, M(D(q2) + " \\cdot " + D(pu) + " = " + D(v)) + ".")],
      [TR(r6(p1 + (q2 - q1)), "On ne peut pas ajouter les quantités aux prix : passe par le prix d'un " + u + "."), TR(r6(p1 * q2), "Multiplie le prix d'UN " + u + ", pas celui de " + D(q1).replace("{,}", ",") + " " + u + "."), TR(r6(q1 / p1 * q2), "Prix d'un " + u + " = prix : quantité.")]); };
  const recMax = () => { const n = pk([4, 6, 8]), f = pk([50, 60, 75, 80, 90, 120]), c1 = R.int(7, 18), c2 = 2 * R.int(4, 9); if (c1 === c2) return null; const a = f * n, b = n / 2, F0 = f * c1, E = c2 / 2, v = Math.min(c1, c2);
    return V("recette-max", "Une recette pour " + M(n) + " personnes demande " + M(a) + " g de farine et " + M(b) + " œufs. Il reste " + Mi(F0) + " g de farine et " + M(E) + " œufs. Pour combien de personnes au plus peut-on préparer la recette ?", v,
      "Farine : " + M(a + " : " + n + " = " + f) + " g par personne, " + M(F0 + " : " + f + " = " + c1) + " personnes. Œufs : un œuf pour 2 personnes, " + M(E + " \\cdot 2 = " + c2) + " personnes. Le plus petit l'emporte : " + M(v) + ".",
      [GS("Farine par personne (g) ?", f, M(a + " : " + n + " = " + f) + " g."), GS("Personnes avec la farine ?", c1, M(F0 + " : " + f + " = " + c1) + "."), GS("Personnes avec les œufs ?", c2, "Un œuf pour 2 personnes : " + M(c2) + "."), GS("Au plus ?", v, "Le plus petit des deux : " + M(v) + ".")],
      [TR(Math.max(c1, c2), "Il faut assez de farine ET assez d'œufs : c'est le plus petit nombre qui compte."), TR(c1 + c2, "On ne fait pas la somme : chaque ingrédient limite le nombre de personnes.")]); };
  const autonomie = () => { const c = pk([4.8, 5.6, 6.4, 7.2, 4.5, 5.5, 6.5, 7.5]), R0 = pk([36, 40, 45, 48, 52, 54, 60]), v = r6((R0 / c) * 100); if (!Number.isInteger(v)) return null;
    return V("autonomie", "Une voiture consomme " + M(D(c)) + " L d'essence pour " + M(100) + " km. Son réservoir plein contient " + M(R0) + " L. Combien de kilomètres peut-elle parcourir avec un plein ?", v,
      M(R0 + " : " + D(c) + " = " + D(r6(R0 / c))) + " fois la consommation de 100 km : " + M(D(r6(R0 / c)) + " \\cdot 100 = " + v) + " km.",
      [GS("Combien de fois " + D(c).replace("{,}", ",") + " L dans " + R0 + " L ?", r6(R0 / c), M(R0 + " : " + D(c) + " = " + D(r6(R0 / c))) + "."), GS("Distance (km) ?", v, M(v) + " km.")],
      [TR(r6(R0 * c), "La consommation se divise : combien de fois " + D(c).replace("{,}", ",") + " L dans le réservoir ?"), TR(r6(R0 / c), "C'est le nombre de tranches de 100 km."), TR(r6((c / R0) * 100), "Divise le réservoir par la consommation, pas l'inverse.")]); };
  set("prop", 3, [rt(prixDec), rt(recMax), rt(autonomie), B("prop", 3, /tissu/, "tissu"), propReco]);
  more("prop", 2, B("prop", 3, /imprimante/, "imprimante")); tech("prop", 0, "prix-decimal"); tech("prop", 1, "recette-max", "autonomie");
  const tabInv = () => { const k = pk([1.25, 1.5, 1.6, 2.5, 0.8, 1.2, 0.6, 2.4]), x1 = pk([5, 10, 15, 20, 25]), x2 = R.int(3, 14), x3 = r6(R.int(5, 40) / 2), y1 = r6(k * x1), y2 = r6(k * x2), y3 = r6(k * x3);
    if (x3 === x1 || x3 === x2 || x1 === x2 || !Number.isInteger(r6(y3 * 100))) return null;
    return V("tab-inverse", "Tableau de proportionnalité : " + M(x1 + " \\to " + D(y1) + " \\quad " + x2 + " \\to " + D(y2) + " \\quad ? \\to " + D(y3)) + ". Retrouve le nombre de la première ligne qui correspond à " + M(D(y3)) + ".", x3,
      "Coefficient (1re ligne → 2e) : " + M(D(y1) + " : " + x1 + " = " + D(k)) + ". On remonte en divisant : " + M(D(y3) + " : " + D(k) + " = " + D(x3)) + ".",
      [GS("Coefficient de la 1re à la 2e ligne ?", k, M(D(y1) + " : " + x1 + " = " + D(k)) + "."), GS("Nombre cherché ?", x3, M(D(y3) + " : " + D(k) + " = " + D(x3)) + ".")],
      [TR(r6(y3 * k), "On remonte de la 2e ligne à la 1re : on DIVISE par le coefficient."), TR(r6(y3 - (y1 - x1)), "Dans un tableau de proportionnalité, on multiplie, on n'ajoute pas un écart.")]); };
  const coefInv = () => { const k = pk([1.25, 2.5, 0.8, 0.4, 1.6, 0.625, 2, 4, 5]), x = R.int(3, 12), y = r6(k * x), v = r6(1 / k); if (!Number.isInteger(r6(v * 1000))) return null;
    const [l1, l2] = pk([["la masse (kg)", "le prix (CHF)"], ["la durée (h)", "la distance (km)"], ["le volume (L)", "la masse (kg)"]]);
    return V("coef-inverse", "Dans un tableau de proportionnalité, la 1re ligne donne " + l1 + ", la 2e " + l2 + " ; " + M(x) + " correspond à " + M(D(y)) + ". Par quel nombre faut-il multiplier un nombre de la 2e ligne pour obtenir celui de la 1re ?", v,
      "De la 1re à la 2e ligne : " + M(D(y) + " : " + x + " = " + D(k)) + ". Dans l'autre sens : " + M(x + " : " + D(y) + " = " + D(v)) + " (vérification : " + M(D(y) + " \\cdot " + D(v) + " = " + x) + ").",
      [GS("Coefficient de la 1re à la 2e ligne ?", k, M(D(y) + " : " + x + " = " + D(k)) + "."), GS("Coefficient de la 2e à la 1re ligne ?", v, M(x + " : " + D(y) + " = " + D(v)) + ".")],
      [TR(k, "C'est le coefficient de la 1re ligne vers la 2e ; on demande l'autre sens."), TR(r6(-k), "Le coefficient inverse se trouve par une division, pas avec un signe.")]); };
  set("proptab", 3, [B("proptab", 3, /Tableau de proportionnalité :/, "complete-somme"), recoCorr, rt(tabInv), rt(coefInv)]);
  tech("proptab", 0, "coef-inverse"); tech("proptab", 1, "tab-inverse");
  const retour = () => { const t1 = pk([0.96, 0.95, 0.94]), t2 = r6(t1 - pk([0.02, 0.03, 0.04])), C = pk([240, 288, 300, 360, 380, 480, 570]), e = r6(C / t1), d = R.int(10, 25) * 10; if (!Number.isInteger(r6(e * 10)) || d >= e - 20) return null; const r = r6(e - d), v = r6(r * t2); if (!Number.isInteger(r6(v * 100))) return null;
    return V("retour", "Avant un voyage, Noé change " + M(C) + " CHF en euros au taux " + M("1\\ \\text{EUR} = " + D(t1) + "\\ \\text{CHF}") + ". Il dépense " + M(d) + " EUR. Au retour, il rechange ses euros au taux " + M("1\\ \\text{EUR} = " + D(t2) + "\\ \\text{CHF}") + ". Combien de francs récupère-t-il ?", v,
      M(C + " : " + D(t1) + " = " + D(e)) + " EUR ; il en reste " + M(D(e) + " - " + d + " = " + D(r)) + " EUR ; " + M(D(r) + " \\cdot " + D(t2) + " = " + D(v)) + " CHF.",
      [GS("Euros obtenus au départ ?", e, M(C + " : " + D(t1) + " = " + D(e)) + "."), GS("Euros qui restent ?", r, M(D(r)) + "."), GS("Francs récupérés ?", v, M(D(r) + " \\cdot " + D(t2) + " = " + D(v)) + ".")],
      [TR(r6(r * t1), "Au retour, le taux n'est plus le même : " + D(t2).replace("{,}", ",") + "."), TR(r6(C * t1), "Des CHF aux EUR, on divise par le taux."), TR(r6(C - d * t2), "Convertis d'abord en euros, puis enlève les dépenses.")]); };
  const tauxCh = () => { const t = pk([0.94, 0.95, 0.96, 0.92, 1.04, 1.05]), n = pk([150, 200, 250, 300, 350, 400]), k = pk([2, 3, 4, 5]), tot = r6(n * t + k);
    return V("taux-cherche", "Pour obtenir " + M(n) + " EUR, Mia a payé " + M(D(tot)) + " CHF, dont " + M(k) + " CHF de frais. Quel était le taux de change (1 EUR = ? CHF) ?", t,
      "Sans les frais : " + M(D(tot) + " - " + k + " = " + D(r6(n * t))) + " CHF pour " + n + " EUR ; " + M(D(r6(n * t)) + " : " + n + " = " + D(t)) + " CHF pour 1 EUR.",
      [GS("Prix des euros sans les frais (CHF) ?", r6(n * t), M(D(tot) + " - " + k + " = " + D(r6(n * t))) + "."), GS("Taux (CHF pour 1 EUR) ?", t, M(D(r6(n * t)) + " : " + n + " = " + D(t)) + ".")],
      [TR(r6(tot / n), "Enlève d'abord les frais : ils ne dépendent pas du montant."), TR(r6(n / (tot - k)), "Le taux donne les CHF pour 1 EUR : CHF : EUR.")]); };
  set("change", 3, [rt(retour), rt(tauxCh), B("change", 3, /Un jeu coûte/, "jeu"), B("change", 3, /hôtel/, "hotel"), B("change", 3, /baskets/, "baskets"), chComm]);
  tech("change", 1, "retour", "taux-cherche");
  const resteReste = () => { const [a, b] = pk([[1, 3], [2, 5], [1, 4], [3, 8], [2, 3], [1, 5]]), [c, d] = pk([[1, 4], [1, 3], [2, 5], [1, 6], [3, 4]]), T = b * d * R.int(2, 6) * 5, x = (T / b) * a, r1 = T - x, y = (r1 / d) * c, v = r1 - y; if (!Number.isInteger(y)) return null; const w = pk([{ n: "Lina", Il: "Elle" }, { n: "Noé", Il: "Il" }, { n: "Inès", Il: "Elle" }, { n: "Yanis", Il: "Il" }]);
    return V("reste-du-reste", w.n + " a " + M(T) + " CHF. " + w.Il + " dépense " + M(F(a, b)) + " de cette somme pour un vélo d'occasion, puis " + M(F(c, d)) + " de ce qui lui reste pour un casque. Combien lui reste-t-il (en CHF) ?", v,
      "Vélo : " + M(F(a, b) + " \\text{ de } " + T + " = " + x) + " ; reste " + M(T + " - " + x + " = " + r1) + ". Casque : " + M(F(c, d) + " \\text{ de } " + r1 + " = " + y) + " ; reste " + M(r1 + " - " + y + " = " + v) + " CHF.",
      [GS("Prix du vélo ?", x, M(T + " : " + b + " \\cdot " + a + " = " + x) + "."), GS("Reste après le vélo ?", r1, M(r1) + "."), GS("Prix du casque ?", y, M(F(c, d)) + " de " + r1 + " : " + M(y) + "."), GS("Reste à la fin ?", v, M(v) + ".")],
      [TR(T - x - (T / d) * c, "Le casque coûte " + c + "/" + d + " de ce qui RESTE, pas de la somme de départ."), TR(x + y, "C'est ce qu'il a dépensé ; on demande ce qui reste."), TR(r1, "Il faut encore payer le casque.")]); };
  const toutReste = () => { const [a, b] = pk([[3, 8], [2, 5], [5, 8], [3, 7], [4, 9], [3, 5], [5, 12]]), u = R.int(9, 45), T = b * u, rest = (b - a) * u, [o, p, verb] = pk([["livre", "pages", "Après avoir lu"], ["trajet", "km", "Après avoir parcouru"], ["puzzle", "pièces", "Après avoir posé"]]);
    return V("tout-reste", verb + " " + M(F(a, b)) + " de son " + o + ", Tom constate qu'il lui reste " + M(rest) + " " + p + ". Retrouve le nombre total de " + p + " du " + o + ".", T,
      "Il reste " + M(F(b - a, b)) + " du " + o + " : " + M(F(b - a, b) + " = " + rest) + ", donc " + M(F(1, b) + " = " + rest + " : " + (b - a) + " = " + u) + " et le tout vaut " + M(b + " \\cdot " + u + " = " + T) + ".",
      [GS("Quelle fraction reste-t-il ? (" + (b - a) + "/" + b + " : tape le numérateur)", b - a, M(F(b - a, b)) + "."), GS("Combien vaut " + M(F(1, b)) + " ?", u, M(rest + " : " + (b - a) + " = " + u) + "."), GS("Le tout ?", T, M(b + " \\cdot " + u + " = " + T) + ".")],
      [TR(Math.round((rest / a) * b), rest + " " + p + " est ce qui RESTE : " + (b - a) + "/" + b + ", pas " + a + "/" + b + "."), TR(rest * b, "Divise d'abord par " + (b - a) + " pour trouver 1/" + b + "."), TR(rest + Math.round(rest * a / b), "Le reste n'est pas une fraction du reste : retrouve 1/" + b + " du tout.")]); };
  const troisParts = () => { const [b1, b2] = pk([[4, 7], [3, 8], [4, 5], [3, 10], [6, 4], [5, 3]]), a1 = R.int(1, b1 - 1), a2 = R.int(1, b2 - 1), n = b1 * b2 * R.int(2, 5), x = (n / b1) * a1, y = (n / b2) * a2, v = n - x - y; if (v <= 0 || gcd9(a1, b1) > 1 || gcd9(a2, b2) > 1) return null;
    return V("trois-parts", "Un collège compte " + M(n) + " élèves de 9e. " + M(F(a1, b1)) + " des élèves viennent à pied, " + M(F(a2, b2)) + " en bus et les autres à vélo. Combien viennent à vélo ?", v,
      "À pied : " + M(F(a1, b1) + " \\text{ de } " + n + " = " + x) + " ; en bus : " + M(F(a2, b2) + " \\text{ de } " + n + " = " + y) + " ; à vélo : " + M(n + " - " + x + " - " + y + " = " + v) + ".",
      [GS("À pied ?", x, M(n + " : " + b1 + " \\cdot " + a1 + " = " + x) + "."), GS("En bus ?", y, M(n + " : " + b2 + " \\cdot " + a2 + " = " + y) + "."), GS("À vélo ?", v, M(v) + ".")],
      [TR(x + y, "C'est le nombre d'élèves à pied ou en bus ; on demande ceux qui viennent à vélo."), TR(n - x, "Enlève aussi ceux qui viennent en bus.")]); };
  set("fractout", 3, [rt(resteReste), rt(toutReste), rt(troisParts), B("fractout", 3, /d'un nombre valent/, "nombre"), B("fractout", 3, /dépensé/, "argent"), ftFrac]);
  more("fractout", 2, B("fractout", 3, /rempli aux/, "capacite")); tech("fractout", 0, "trois-parts"); tech("fractout", 1, "reste-du-reste"); tech("fractout", 2, "tout-reste");
  const irr3 = () => { const g = pk([12, 14, 15, 18, 21, 24, 28, 36, 42, 45]), [a, b] = pk([[2, 3], [3, 4], [4, 7], [5, 6], [3, 8], [5, 9], [4, 9], [7, 8], [2, 7], [5, 7]]), n = g * a, d = g * b; if (d < 100) return null;
    return V("irr-3ch", "Rends la fraction " + M(F(n, d)) + " irréductible. Quel est le numérateur de la fraction obtenue ?", a,
      "PGDC de " + n + " et " + d + " : " + M(g) + ". " + M(F(n, d) + " = " + F(n + " : " + g, d + " : " + g) + " = " + F(a, b)) + " (ou par étapes : " + fct(g).flatMap(([p, e]) => Array(e).fill("par " + p)).join(", ") + ")." /* 14.12 (lecteur critique 9 ch8) : « par 7 » ne divisait pas toujours */,
      [GS("PGDC de " + n + " et " + d + " (ou plus grand diviseur commun) ?", g, M(g) + "."), GS("Numérateur irréductible ?", a, M(n + " : " + g + " = " + a) + " ; " + M(F(a, b)) + ".")],
      [TR(n / fct(g)[0][0], "Ce n'est pas encore irréductible : continue de simplifier."), TR(b, "C'est le dénominateur ; on demande le numérateur.")]); };
  const sommeT = () => { const [a, b] = pk([[3, 8], [2, 7], [4, 9], [5, 6], [3, 10], [5, 12], [7, 9], [4, 11]]), k = R.int(4, 13), s = (a + b) * k, dif = R.rand() < 0.4;
    const S = dif ? (b - a) * k : s;
    return V("somme-termes", "Trouve la fraction égale à " + M(F(a, b)) + " dont " + (dif ? "le dénominateur dépasse le numérateur de " : "la somme du numérateur et du dénominateur vaut ") + M(S) + ". Quel est son numérateur ?", a * k,
      "En amplifiant " + M(F(a, b)) + " par " + M("k") + ", " + (dif ? "l'écart devient " + M((b - a) + "k") : "la somme devient " + M((a + b) + "k")) + " : " + M((dif ? b - a : a + b) + "k = " + S) + ", " + M("k = " + k) + " ; " + M(F(a, b) + " = " + F(a * k, b * k)) + ".",
      [GS((dif ? "Écart" : "Somme") + " des termes de " + M(F(a, b)) + " ?", dif ? b - a : a + b, M(dif ? b + " - " + a + " = " + (b - a) : a + " + " + b + " = " + (a + b)) + "."), GS("Amplifier par combien ?", k, M(S + " : " + (dif ? b - a : a + b) + " = " + k) + "."), GS("Numérateur ?", a * k, M(a + " \\cdot " + k + " = " + a * k) + ".")],
      [TR(b * k, "C'est le dénominateur."), TR(k, "C'est le nombre par lequel on amplifie."), TR(Math.round(S / 2), "Les deux termes ne sont pas égaux : amplifie " + a + "/" + b + ".")]); };
  set("fracsimp", 3, [rt(irr3), rt(sommeT), B("fracsimp", 3, /^Écris .*fraction irréductible/, "dec-frac"), simpCtx, egalesF]);
  more("fracsimp", 2, B("fracsimp", 3, /Rends la fraction/, "irr-grand")); tech("fracsimp", 0, "somme-termes"); tech("fracsimp", 1, "irr-3ch");
  // --- géométrie du plan : angtri, angtype, quadri, perim, aire1, aire2 ---
  const extIso = () => { const apex = R.rand() < 0.5, e = apex ? 2 * R.int(46, 85) : R.int(96, 170); const base = apex ? e / 2 : 180 - e, A = 180 - 2 * base; if (A <= 0 || base <= 0) return null;
    return V("ext-iso", "Le triangle " + M("ABC") + " est isocèle de sommet principal " + M("A") + ". " + (apex ? "L'angle extérieur en " + M("A") + " (entre " + M("[AB]") + " et le prolongement de " + M("[CA]") + ") mesure " + M(e + "°") + ". Combien mesure l'angle " + M("\\widehat{B}") + " (en degrés) ?" : "L'angle extérieur en " + M("C") + " (entre " + M("[CA]") + " et le prolongement de " + M("[BC]") + ") mesure " + M(e + "°") + ". Combien mesure l'angle " + M("\\widehat{A}") + " (en degrés) ?"), apex ? base : A,
      apex ? M("\\widehat{A} = 180° - " + e + "° = " + A + "°") + " ; les angles à la base sont égaux : " + M("(180° - " + A + "°) : 2 = " + base + "°") + "." : M("\\widehat{C} = 180° - " + e + "° = " + base + "°") + " ; " + M("\\widehat{B} = \\widehat{C} = " + base + "°") + " ; " + M("\\widehat{A} = 180° - 2 \\cdot " + base + "° = " + A + "°") + ".",
      apex ? [GS(M("\\widehat{A}") + " (en degrés) ?", A, M("180° - " + e + "° = " + A + "°") + "."), GS(M("\\widehat{B}") + " ?", base, M("(180° - " + A + "°) : 2 = " + base + "°") + ".")] : [GS(M("\\widehat{C}") + " (en degrés) ?", base, M("180° - " + e + "° = " + base + "°") + "."), GS(M("\\widehat{B}") + " ?", base, "Isocèle en A : " + M("\\widehat{B} = \\widehat{C}") + "."), GS(M("\\widehat{A}") + " ?", A, M("180° - 2 \\cdot " + base + "° = " + A + "°") + ".")],
      apex ? [TR(A, "C'est l'angle au sommet ; on demande un angle à la base."), TR(180 - e, "Calcule d'abord l'angle au sommet, puis partage le reste en deux.")] : [TR(base, "C'est un angle à la base ; on demande l'angle au sommet."), TR(180 - e, "Les DEUX angles à la base mesurent " + base + "°.")]); };
  const QP = [[1, 2, 3, 4], [2, 3, 4, 6], [2, 3, 5, 8], [3, 4, 5, 6], [1, 3, 4, 7], [2, 2, 3, 5]];
  const quadParts = () => { const P = pk(QP), s = P.reduce((a, b) => a + b, 0), u = 360 / s, big = R.rand() < 0.6, v = (big ? Math.max(...P) : Math.min(...P)) * u;
    return V("quad-parts", "Les quatre angles d'un quadrilatère sont proportionnels à " + P.join(", ").replace(/, (\d)$/, " et $1") + ". Combien mesure son " + (big ? "plus grand" : "plus petit") + " angle (en degrés) ?", v,
      "Somme des angles : " + M("360°") + " ; " + M(P.join(" + ") + " = " + s) + " parts ; une part : " + M("360° : " + s + " = " + u + "°") + " ; " + (big ? "plus grand" : "plus petit") + " angle : " + M((big ? Math.max(...P) : Math.min(...P)) + " \\cdot " + u + "° = " + v + "°") + ".",
      [GS("Nombre de parts ?", s, M(s) + "."), GS("Une part (en degrés) ?", u, M("360° : " + s + " = " + u + "°") + "."), GS("Angle demandé ?", v, M(v + "°") + ".")],
      [TR((big ? Math.max(...P) : Math.min(...P)) * (180 / s), "La somme des angles d'un QUADRILATÈRE vaut 360°."), TR(u, "C'est une part ; multiplie par " + (big ? Math.max(...P) : Math.min(...P)) + ".")]); };
  set("angtri", 3, [old("angtri", 3, ["proportion", "ecarts"]), old("angtri", 3, ["trapeze", "trois-egaux"]), isoEcart, rt(extIso), quadParts]);
  more("angtri", 2, triPossible); tech("angtri", 1, "ext-iso"); tech("angtri", 2, "quad-parts");
  const horloge = () => { const h = R.int(1, 11), m = pk([10, 20, 30, 40, 50]), H = 30 * h + m / 2, Mn = 6 * m; let a = Math.abs(H - Mn); if (a > 180) a = 360 - a; if (a < 20 || a === 90) return null;
    return V("horloge", "Il est " + h + " h " + m + ". Quel est le plus petit angle formé par les deux aiguilles de l'horloge (en degrés) ? (La petite aiguille avance aussi pendant l'heure.)", a,
      "Grande aiguille : " + M(m + " \\cdot 6° = " + Mn + "°") + " depuis le 12. Petite aiguille : " + M(h + " \\cdot 30° + " + m + " \\cdot 0{,}5° = " + D(H) + "°") + ". Écart : " + M(a + "°") + ".",
      [GS("Position de la grande aiguille (degrés depuis le 12) ?", Mn, "6° par minute : " + M(Mn + "°") + "."), GS("Position de la petite aiguille (degrés depuis le 12) ?", H, "30° par heure et 0,5° par minute : " + M(D(H) + "°") + "."), GS("Plus petit angle entre les aiguilles ?", a, M(a + "°") + ".")],
      [TR(Math.abs(30 * h - Mn) > 180 ? 360 - Math.abs(30 * h - Mn) : Math.abs(30 * h - Mn), "La petite aiguille a avancé de " + m / 2 + "° depuis " + h + " h."), TR(360 - a, "On demande le PLUS PETIT des deux angles.")]); };
  const tourParts = () => { const P = pk([[1, 2, 3], [2, 3, 4], [1, 3, 5], [3, 4, 5], [1, 2, 6], [2, 5, 8]]), s = P.reduce((a, b) => a + b, 0), u = 270 / s; if (!Number.isInteger(u)) return null; const v = Math.max(...P) * u;
    return V("tour-parts", "Autour d'un point " + M("O") + ", on a tracé un angle droit et trois autres angles, proportionnels à " + P.join(", ").replace(/, (\d)$/, " et $1") + ", qui complètent le tour. Combien mesure le plus grand de ces trois angles (en degrés) ?", v,
      "Il reste " + M("360° - 90° = 270°") + " pour " + M(s) + " parts : " + M("270° : " + s + " = " + u + "°") + " ; " + M(Math.max(...P) + " \\cdot " + u + "° = " + v + "°") + ".",
      [GS("Angle à partager (en degrés) ?", 270, M("360° - 90° = 270°") + "."), GS("Une part ?", u, M("270° : " + s + " = " + u + "°") + "."), GS("Plus grand angle ?", v, M(v + "°") + ".")],
      [TR(Math.max(...P) * 360 / s, "Enlève d'abord l'angle droit : il reste 270°."), TR(Math.max(...P) * (180 / s), "Un tour complet fait 360°, pas 180°.")]); };
  const rentrant = () => { const k = pk([2, 3, 4, 5, 7, 8, 9, 11]), s = 360 / (k + 1), v = k * s;
    return V("rentrant", "Un angle rentrant et un angle saillant forment ensemble un tour complet. L'angle rentrant mesure " + M(k) + " fois l'angle saillant. Combien mesure l'angle rentrant (en degrés) ?", v,
      "Tour complet : " + M("360°") + " = " + M(k + 1) + " fois l'angle saillant ; saillant " + M("360° : " + (k + 1) + " = " + s + "°") + " ; rentrant " + M(k + " \\cdot " + s + "° = " + v + "°") + " (entre 180° et 360° : rentrant)."
      , [GS("Le tour complet vaut combien de fois l'angle saillant ?", k + 1, M(k + " + 1 = " + (k + 1)) + "."), GS("Angle saillant ?", s, M(s + "°") + "."), GS("Angle rentrant ?", v, M(v + "°") + ".")],
      [TR(s, "C'est l'angle saillant."), TR(360 / k, "Tu as oublié l'angle saillant lui-même : le tour complet contient celui du rentrant, plus le saillant."), TR(r6((180 / (k + 1)) * k), "Un tour complet fait 360°.")]); };
  set("angtype", 3, [horloge, rt(tourParts), rentrant, bissectrice(true), bisTri]);
  more("angtype", 2, B("angtype", 3, /droits ou plats/, "droits-plats"), medEqui); tech("angtype", 0, "rentrant"); tech("angtype", 1, "horloge", "tour-parts");
  const los60 = () => Object.assign(los60b(), { hint: "Un losange a quatre côtés égaux : regarde le triangle formé par deux côtés voisins et la petite diagonale." });
  const los60b = () => { const c = r6(R.int(25, 95) / 10), g = R.rand() < 0.5 ? 60 : 120;
    return V("losange-60", "Un losange " + M("ABCD") + " a des côtés de " + M(D(c)) + " cm et l'angle " + M("\\widehat{A}") + " mesure " + M(g + "°") + ". Combien mesure la plus courte de ses deux diagonales (en cm) ?", c,
      (g === 120 ? "L'angle voisin " + M("\\widehat{B}") + " mesure " + M("180° - 120° = 60°") + ". " : "") + "La diagonale qui joint les deux sommets voisins de l'angle de 60° coupe le losange en deux triangles isocèles dont l'angle au sommet mesure 60° : leurs angles à la base valent " + M("(180° - 60°) : 2 = 60°") + ", ils sont équilatéraux. La petite diagonale mesure " + M(D(c)) + " cm.",
      [GS("Angle aigu du losange (en degrés) ?", 60, g === 120 ? "L'angle B (voisin de A) : 180° − 120° = 60°." : "L'angle A."), GS("Angles à la base du triangle isocèle formé ?", 60, M("(180° - 60°) : 2 = 60°") + " : triangle équilatéral."), GS("Petite diagonale (cm) ?", c, M(D(c)) + " cm.")],
      [TR(r6(2 * c), "La diagonale n'est pas le double du côté : le triangle est équilatéral."), TR(r6(c / 2), "Le triangle formé est équilatéral : la diagonale mesure autant qu'un côté."), TR(r6(4 * c), "C'est le périmètre du losange.")]); };
  const trapIso = () => Object.assign(trapIsob(), { hint: "Dans un trapèze, deux angles le long d'un côté non parallèle sont supplémentaires (180°) ; s'il est isocèle, les angles d'une même base sont égaux." });
  const trapIsob = () => { const k = pk([2, 3, 4, 5]), C = 180 / (k + 1), A = k * C;
    return V("trapeze-iso", "Dans un trapèze isocèle " + M("ABCD") + " de bases " + M("[AB]") + " et " + M("[CD]") + ", l'angle " + M("\\widehat{A}") + " mesure " + M(k) + " fois l'angle " + M("\\widehat{C}") + ". Combien mesure " + M("\\widehat{A}") + " (en degrés) ?", A,
      "Trapèze : " + M("\\widehat{A} + \\widehat{D} = 180°") + " (angles entre deux parallèles) ; isocèle : " + M("\\widehat{D} = \\widehat{C}") + ". Donc " + M("\\widehat{A} + \\widehat{C} = 180°") + ", soit " + M(k + 1) + " parts de " + M(C + "°") + " : " + M("\\widehat{A} = " + A + "°") + ".",
      [GS(M("\\widehat{A} + \\widehat{C}") + " (en degrés) ?", 180, "Â + D̂ = 180° et D̂ = Ĉ."), GS(M("\\widehat{C}") + " ?", C, M("180° : " + (k + 1) + " = " + C + "°") + "."), GS(M("\\widehat{A}") + " ?", A, M(k + " \\cdot " + C + "° = " + A + "°") + ".")],
      [TR(k * 360 / (k + 1), "Dans un trapèze isocèle, Â + Ĉ = 180° (et pas 360°)."), TR(C, "C'est l'angle Ĉ.")]); };
  set("quadri", 3, [old("quadri", 3, ["rect-diag"]), old("quadri", 3, ["losange-diag"]), los60, trapIso, B("quadri", 2, /un angle est le/, "multiple")]);
  tech("quadri", 1, "losange-60"); tech("quadri", 2, "trapeze-iso");
  const rectRap = () => { const l = r6(R.int(15, 64) / 10), k = pk([2, 3, 4, 5]), L = r6(k * l), P = r6(2 * (L + l));
    return V("rect-rapport", "Un rectangle a un périmètre de " + M(D(P)) + " cm et sa longueur vaut " + M(k) + " fois sa largeur. Combien mesure sa longueur (en cm) ?", L,
      "Demi-périmètre : " + M(D(P) + " : 2 = " + D(r6(P / 2))) + " cm = " + M(k + 1) + " largeurs ; largeur " + M(D(r6(P / 2)) + " : " + (k + 1) + " = " + D(l)) + " cm ; longueur " + M(k + " \\cdot " + D(l) + " = " + D(L)) + " cm.",
      [GS("Demi-périmètre (cm) ?", r6(P / 2), M(D(r6(P / 2))) + "."), GS("Largeur (cm) ?", l, M(D(r6(P / 2)) + " : " + (k + 1) + " = " + D(l)) + "."), GS("Longueur (cm) ?", L, M(D(L)) + ".")],
      [TR(r6(P / 2 / k), "Longueur + largeur = " + (k + 1) + " largeurs, pas " + k + "."), TR(r6((P / (k + 1)) * k), "Le périmètre compte deux longueurs et deux largeurs : partage d'abord en deux."), TR(l, "C'est la largeur.")]); };
  const memeP = () => { const a = r6(R.int(52, 160) / 10), b = r6(R.int(24, 90) / 10), c = r6((a + b) / 2); if (a <= b || !Number.isInteger(r6(c * 10))) return null; const v = r6(c * c);
    return V("meme-perim", "Un carré a le même périmètre qu'un rectangle de " + M(D(a)) + " cm sur " + M(D(b)) + " cm. Quelle est l'aire du carré (en cm²) ?", v,
      "Périmètre du rectangle : " + M("2 \\cdot (" + D(a) + " + " + D(b) + ") = " + D(r6(2 * (a + b)))) + " cm ; côté du carré : " + M(D(r6(2 * (a + b))) + " : 4 = " + D(c)) + " cm ; aire " + M(D(c) + " \\cdot " + D(c) + " = " + D(v)) + " cm².",
      [GS("Périmètre du rectangle (cm) ?", r6(2 * (a + b)), M(D(r6(2 * (a + b))))+ "."), GS("Côté du carré (cm) ?", c, M(D(c)) + "."), GS("Aire du carré (cm²) ?", v, M(D(v)) + ".")],
      [TR(r6(a * b), "Même PÉRIMÈTRE, pas même aire : calcule le côté du carré."), TR(r6(4 * c), "C'est le périmètre ; on demande l'aire."), TR(c, "C'est le côté du carré.")]); };
  set("perim", 3, [rectRap, rt(memeP), B("perim", 3, /encoche/, "encoche"), B("perim", 3, /Dans un coin/, "coin"), cadrePerim] /* 15.12 : piquets aussi en N1 */);
  tech("perim", 0, "rect-rapport", "meme-perim");
  const peinture = () => { const L = r6(R.int(7, 13) / 2), H = pk([2.4, 2.5, 2.6]), [o, ol, oh] = pk([["une porte", 0.9, 2], ["une fenêtre", 1.2, 1.5], ["une baie vitrée", 2, 2.2]]), c = pk([4, 5, 6, 8]), A = r6(L * H - ol * oh), n = Math.ceil(A / c - 1e-9); if (Number.isInteger(r6(A / c))) return null;
    return V("peinture", "On peint un mur rectangulaire de " + M(D(L)) + " m sur " + M(D(H)) + " m, dans lequel il y a " + o + " de " + M(D(ol)) + " m sur " + M(D(oh)) + " m (qu'on ne peint pas). Un pot de peinture couvre " + M(c + "\\ \\text{m}^2") + ". Combien de pots faut-il acheter ?", n,
      "Mur : " + M(D(L) + " \\cdot " + D(H) + " = " + D(r6(L * H))) + " m² ; à peindre : " + M(D(r6(L * H)) + " - " + D(r6(ol * oh)) + " = " + D(A)) + " m² ; " + M(D(A) + " : " + c + " \\approx " + D(r6(Math.round((A / c) * 100) / 100))) + " : il faut " + M(n) + " pots (on arrondit au-dessus).",
      [GS("Aire du mur (m²) ?", r6(L * H), M(D(r6(L * H)))+ "."), GS("Aire de " + o + " (m²) ?", r6(ol * oh), M(D(ol) + " \\cdot " + D(oh) + " = " + D(r6(ol * oh))) + "."), GS("Aire à peindre (m²) ?", A, M(D(r6(L * H)) + " - " + D(r6(ol * oh)) + " = " + D(A)) + "."), GS("Nombre de pots ?", n, "Arrondi au-dessus : " + M(n) + ".")],
      [TR(n - 1, "Avec " + (n - 1) + " pots, il manque de la peinture : on arrondit au-dessus."), TR(Math.ceil(r6(L * H) / c - 1e-9), "On ne peint pas " + o + " : enlève son aire."), TR(Math.ceil(r6(2 * (L + H)) / c), "C'est une aire qu'il faut, pas un périmètre.")]); };
  const hautHyp = () => { const k = pk([1, 1.5, 2, 2.5, 3, 4, 5]), a = r6(3 * k), b = r6(4 * k), c = r6(5 * k), h = r6(2.4 * k), S = r6(a * b / 2);
    return V("hauteur-hyp", "Le triangle " + M("ABC") + " est rectangle en " + M("A") + ", avec " + M("AB = " + D(a)) + " cm, " + M("AC = " + D(b)) + " cm et " + M("BC = " + D(c)) + " cm. Combien mesure la hauteur issue de " + M("A") + " (perpendiculaire à " + M("[BC]") + ") (en cm) ?", h,
      "Aire avec les côtés de l'angle droit : " + M(D(a) + " \\cdot " + D(b) + " : 2 = " + D(S)) + " cm². La même aire avec la base " + M("[BC]") + " : " + M(D(c) + " \\cdot h : 2 = " + D(S)) + ", donc " + M("h = " + D(r6(2 * S)) + " : " + D(c) + " = " + D(h)) + " cm.",
      [GS("Aire du triangle (cm²) ?", S, M(D(a) + " \\cdot " + D(b) + " : 2 = " + D(S)) + "."), GS(M("BC \\cdot h") + " = ?", r6(2 * S), "Le double de l'aire : " + M(D(r6(2 * S))) + "."), GS("Hauteur (cm) ?", h, M(D(r6(2 * S)) + " : " + D(c) + " = " + D(h)) + ".")],
      [TR(r6(S / c), "Aire = base · hauteur : 2 ; double d'abord l'aire."), TR(r6(c / 2), "La hauteur n'arrive pas au milieu de [BC] en général."), TR(a, "AB est une hauteur relative à [AC], pas à [BC].")]); };
  set("aire1", 3, [rt(peinture), hautHyp, rectAireLong, B("aire1", 3, / dm et /, "tri-unites")] /* 15.12 : chambre et erreur aussi plus bas */);
  tech("aire1", 1, "hauteur-hyp"); tech("aire1", 2, "peinture");
  const losCarre = () => { const s = R.int(4, 12), A = s * s, L = []; for (let d = 3; d <= 2 * A; d++) if ((2 * A) % d === 0 && d !== 2 * A / d && d !== s && d <= 30 && 2 * A / d <= 30) L.push(d); if (!L.length) return null; const d1 = pk(L), d2 = (2 * A) / d1;
    return V("losange-carre", "Un losange a la même aire qu'un carré de " + M(s) + " cm de côté. Une diagonale du losange mesure " + M(d1) + " cm. Combien mesure l'autre (en cm) ?", d2,
      "Aire du carré : " + M(s + " \\cdot " + s + " = " + A) + " cm². Losange : " + M(d1 + " \\cdot d : 2 = " + A) + ", donc " + M(d1 + " \\cdot d = " + 2 * A) + " et " + M("d = " + 2 * A + " : " + d1 + " = " + d2) + " cm.",
      [GS("Aire du carré (cm²) ?", A, M(A) + "."), GS("Produit des diagonales ?", 2 * A, "Le double de l'aire : " + M(2 * A) + "."), GS("Autre diagonale (cm) ?", d2, M(2 * A + " : " + d1 + " = " + d2) + ".")],
      [TR(A / d1, "Aire du losange \\(= \\frac{d \\cdot D}{2}\\) : double d'abord l'aire."), TR(s, "Le losange n'a pas forcément les mêmes diagonales que le carré.")]); };
  const paraPrix = () => { const b = r6(R.int(150, 480) / 10), h = R.int(12, 35), p = pk([85, 120, 150, 240]), A = r6(b * h), v = r6(A * p);
    return V("para-prix", "Un terrain a la forme d'un parallélogramme : un côté mesure " + M(D(b)) + " m et la distance entre ce côté et le côté opposé vaut " + M(h) + " m. Le terrain est vendu " + M(p) + " CHF le m². Quel est son prix (en CHF) ?", v,
      "La distance entre les côtés opposés est la hauteur : aire " + M(D(b) + " \\cdot " + h + " = " + D(A)) + " m² ; prix " + M(D(A) + " \\cdot " + p + " = " + Ni(v)) + " CHF.",
      [GS("Aire du terrain (m²) ?", A, M(D(b) + " \\cdot " + h + " = " + D(A)) + "."), GS("Prix (CHF) ?", v, M(D(A) + " \\cdot " + p) + ".")],
      [TR(r6((A / 2) * p), "Un parallélogramme : base · hauteur, sans diviser par 2."), TR(r6(2 * (b + h) * p), "C'est une aire qu'il faut.")]); };
  set("aire2", 3, [rt(losCarre), paraPrix, /* 17.12 : para-oblique (une étape, donnée inutile) au N2 seulement, avec sa figure */ B("aire2", 3, /Un triangle a une base/, "tri-piege"), B("aire2", 3, /des côtés de/, "para-2h"), a2Cmp]);
  tech("aire2", 0, "para-prix"); tech("aire2", 1, "losange-carre");
  // --- relatifs, 3D, unités, traduire : relrep, solides, uaire, tradexpr ---
  const progInv = () => { const x = R.int(3, 19), a = R.int(2, 6), c = pk([2, 3, 4, 5]), b0 = R.int(3, 13), b = b0 + ((c - ((a * x + b0) % c)) % c), u = a * x + b; const r = u / c, w = pk([["Lina", "elle"], ["Noé", "il"], ["Mia", "elle"], ["Sam", "il"]]);
    return V("programme-inverse", w[0] + " choisit un nombre de départ. " + w[1][0].toUpperCase() + w[1].slice(1) + " le multiplie par " + M(a) + ", ajoute " + M(b) + " au résultat, puis divise le tout par " + M(c) + ". " + w[1][0].toUpperCase() + w[1].slice(1) + " obtient " + M(r) + ". Quel était le nombre de départ ?", x,
      "On remonte le programme avec les opérations inverses : " + M(r + " \\cdot " + c + " = " + u) + ", puis " + M(u + " - " + b + " = " + (u - b)) + ", puis " + M((u - b) + " : " + a + " = " + x) + ". Vérification : " + M("(" + a + " \\cdot " + x + " + " + b + ") : " + c + " = " + r) + ".",
      [GS("Avant la division par " + c + " ?", u, M(r + " \\cdot " + c + " = " + u) + "."), GS("Avant d'ajouter " + b + " ?", u - b, M(u + " - " + b + " = " + (u - b)) + "."), GS("Nombre de départ ?", x, M((u - b) + " : " + a + " = " + x) + ".")],
      [TR(r6(((r - b) / a) * c), "On remonte dans l'ordre inverse : d'abord la division (× " + c + "), puis l'addition (− " + b + "), puis la multiplication (: " + a + ")."), TR(r6((a * r + b) / c), "C'est le programme appliqué à " + r + ", pas le programme remonté."), TR(u - b, "Il reste à défaire la multiplication par " + a + ".")]); };
  set("tradexpr", 3, [progInv, old("tradexpr", 3, ["carre-somme", "somme-carres"]), old("tradexpr", 3, ["carre-diff", "diff-carre", "moitie-carre"]), choisirExpr(true)]);
  tech("tradexpr", 0, "programme-inverse");
  const repAire = () => { const x1 = R.int(-9, -2), x2 = R.int(2, 9), y1 = R.int(-8, -1), y2 = R.int(2, 8), per = R.rand() < 0.4, L = x2 - x1, H = y2 - y1, v = per ? 2 * (L + H) : L * H, P = (x, y) => M("(" + x + " \\,;\\, " + y + ")");
    return V("repere-aire", "Dans un repère, " + M("A") + P(x1, y1) + ", " + M("B") + P(x2, y1) + " et " + M("C") + P(x2, y2) + " sont trois sommets du rectangle " + M("ABCD") + " (unité : 1 cm). Quel est " + (per ? "son périmètre (en cm)" : "son aire (en cm²)") + " ?", v,
      M("AB = " + x2 + " - (" + x1 + ") = " + L) + " cm (même ordonnée) ; " + M("BC = " + y2 + " - (" + y1 + ") = " + H) + " cm (même abscisse) ; " + (per ? "périmètre " + M("2 \\cdot (" + L + " + " + H + ") = " + v) + " cm." : "aire " + M(L + " \\cdot " + H + " = " + v) + " cm²."),
      [GS("Longueur " + M("AB") + " (en cm) ?", L, M(x2 + " - (" + x1 + ") = " + L) + "."), GS("Longueur " + M("BC") + " (en cm) ?", H, M(y2 + " - (" + y1 + ") = " + H) + "."), GS(per ? "Périmètre ?" : "Aire ?", v, M(v) + ".")],
      [TR(per ? 2 * (x2 + x1 + y2 + y1) : (x2 + x1) * (y2 + y1), "La distance entre deux abscisses de signes contraires : on soustrait, " + x2 + " − (" + x1 + ")."), TR(per ? L * H : 2 * (L + H), per ? "C'est l'aire ; on demande le périmètre." : "C'est le périmètre ; on demande l'aire.")]); };
  set("relrep", 3, [repAire, B("relrep", 3, /égale distance/, "milieu"), old("relrep", 3, ["v27-rel-plongeurs", "v27-rel-tiers"]), B("relrep", 3, /Le milieu de/, "milieu-b"), repereDist, absMax]);
  more("relrep", 2, old("relrep", 1, ["v27-entre"])); tech("relrep", 1, "repere-aire");
  const prismeTot = () => { const n = R.int(4, 15), T = 6 * n + 2, a = pk([0, 1, 2]), Q = ["d'arêtes", "de sommets", "de faces"][a], v = [3 * n, 2 * n, n + 2][a];
    return V("prisme-total", "Pour un prisme droit, on additionne son nombre de faces, son nombre de sommets et son nombre d'arêtes : on trouve " + M(T) + ". Combien ce prisme a-t-il " + Q + " ?", v,
      "Si la base a " + M("n") + " côtés : " + M("n + 2") + " faces, " + M("2n") + " sommets, " + M("3n") + " arêtes, en tout " + M("6n + 2 = " + T) + ". Donc " + M("n = (" + T + " - 2) : 6 = " + n) + " : " + M(v) + " " + Q.replace(/^d'|^de /, "") + ".",
      [GS("Chaque côté de la base donne 1 face latérale, 2 sommets et 3 arêtes : combien en tout pour un côté ?", 6, M("1 + 2 + 3 = 6") + "."), GS("Sans les 2 bases (faces), il reste ?", T - 2, M(T + " - 2 = " + (T - 2)) + "."), GS("Nombre de côtés de la base ?", n, M((T - 2) + " : 6 = " + n) + "."), GS("Nombre " + Q + " ?", v, M(v) + ".")],
      [TR(Math.round(T / 3), "Les trois nombres ne sont pas égaux : compte faces, sommets et arêtes en fonction des côtés de la base."), TR(a === 0 ? 2 * n : 3 * n, "Arêtes : 3 par côté de la base ; sommets : 2 par côté ; faces : 1 par côté, plus les 2 bases."), TR(n, "C'est le nombre de côtés de la base.")]); };
  set("solides", 3, [prismeTot, B("solides", 3, /possède .* faces/, "prisme-sommets"), prismeInv(true), /* 17.12 : fil-pave (12 arêtes, une étape) au N2 seulement, avec sa figure */ filReste, () => pk2([patronOppose(true), patronCombien])()]);
  tech("solides", 1, "prisme-total");
  const rendement = () => { const r = pk([35, 40, 45, 48, 52, 56, 60, 64, 72]), h = pk([1.2, 1.5, 1.6, 2.4, 2.5, 3.2, 0.8, 1.25]), t = r6((r * h) / 10), c = pk(["de blé", "de pommes de terre", "d'orge", "de maïs"]);
    return V("rendement", "Un agriculteur récolte " + M(D(t)) + " tonnes " + c + " sur un champ de " + M(D(h)) + " ha. Combien de kilogrammes récolte-t-il en moyenne par are ?", r,
      M(D(t) + "\\ \\text{t} = " + Ni(r6(t * 1000)) + "\\ \\text{kg}") + " ; " + M(D(h) + "\\ \\text{ha} = " + r6(h * 100) + "\\ \\text{a}") + " ; " + M(Ni(r6(t * 1000)) + " : " + r6(h * 100) + " = " + r) + " kg par are.",
      [GS("Récolte en kg ?", r6(t * 1000), M(D(t) + " \\cdot 1000 = " + Ni(r6(t * 1000)))+ "."), GS("Surface en ares ?", r6(h * 100), "1 ha = 100 a : " + M(r6(h * 100)) + " a."), GS("kg par are ?", r, M(r) + ".")],
      [TR(r6((t * 1000) / h), "Ta réponse est par hectare ; on demande par are."), TR(r6((t * 1000) / (h * 10000)), "Ta réponse est par m² ; on demande par are."), TR(r6(t / h), "Convertis les tonnes en kg et les hectares en ares.")]); };
  set("uaire", 3, [rendement, terrain(true), carrelage, old("uaire", 2, ["erreur"]), aireCmp]);
  tech("uaire", 1, "rendement");

  // ===================== 11.12 matin (/contenu N3 b) : suite du N3 de 9e (notions restantes, N3 le plus plat d'abord) =====================
  /* Même grille, même mécanique (set / rt / more / tech) ; les formes légères sorties du N3 restent servies au N2. */
  const Dc = (v) => (Math.round(v * 100) / 100).toFixed(2).replace(".", "{,}"), Dct = (v) => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",");
  const cts = (v) => Math.abs(Math.round(v * 100) - r6(v * 100)) < 1e-6;
  // --- décimaux (ch. 1, sans relatifs) : decdiv, dec10, decmul, decadd ---
  const rubanR = () => { const [o, w] = pk([["un rouleau de ruban", "des morceaux"], ["une bobine de fil de fer", "des bouts"], ["un rouleau de corde", "des cordelettes"]]), L = R.int(12, 40), p = pk([0.35, 0.45, 0.65, 0.75, 0.85, 1.15, 1.35, 1.45]), n = Math.floor(L / p + 1e-9), u = r6(n * p), r = r6(L - u), rc = Math.round(r * 100);
    if (rc < 5) return null;
    return V("ruban-reste", "Mia a " + o + " de " + M(L) + " m. Elle y coupe " + w + " de " + M(D(p)) + " m, autant que possible. Quelle longueur (en cm) lui reste-t-il ?", rc,
      M(L + " : " + D(p) + " \\approx " + D(r6(Math.floor(L / p * 100) / 100))) + " : " + M(n) + " morceaux entiers ; " + M(n + " \\cdot " + D(p) + " = " + D(u)) + " m ; reste " + M(L + " - " + D(u) + " = " + D(r)) + " m, soit " + M(rc) + " cm.",
      [GS("Combien de morceaux entiers ?", n, M(L + " : " + D(p)) + ", partie entière " + M(n) + "."), GS("Longueur coupée (m) ?", u, M(n + " \\cdot " + D(p) + " = " + D(u)) + "."), GS("Reste (m) ?", r, M(L + " - " + D(u) + " = " + D(r)) + "."), GS("Reste en cm ?", rc, M(rc) + " cm.")],
      [TR(n, "C'est le nombre de morceaux ; on demande la longueur qui reste."), TR(r, "C'est en mètres ; convertis en cm."), TR(Math.round(r6((n + 1) * p - L) * 100), "Il manque cette longueur pour un morceau de plus ; on demande ce qui reste.")]); };
  const prixCmp = () => { const [o] = pk([["café"], ["noix"], ["riz basmati"], ["fromage râpé"], ["chocolat"]]), us = shf([6.4, 7.2, 8, 8.4, 9.6, 10.5, 12, 12.8, 14.4]), ua = us[0], ub = us[1], qa = pk([0.4, 0.6, 0.75, 1.2, 1.5, 0.25]), qb = pk([0.5, 0.8, 1.25, 2.5, 0.2]), pa = r6(ua * qa), pb = r6(ub * qb), g = R.rand() < 0.5, v = Math.min(ua, ub);
    if (!cts(pa) || !cts(pb) || qa === qb) return null; const qA = g ? M(Math.round(qa * 1000)) + " g" : M(D(qa)) + " kg";
    return V("prix-compare", "Deux paquets de " + o + " : le paquet A pèse " + qA + " et coûte " + M(Dc(pa)) + " CHF ; le paquet B pèse " + M(D(qb)) + " kg et coûte " + M(Dc(pb)) + " CHF. Quel est le prix au kilo du paquet le plus avantageux (en CHF) ?", v,
      (g ? M(Math.round(qa * 1000) + "\\text{ g} = " + D(qa) + "\\text{ kg}") + " ; " : "") + "A : " + M(Dc(pa) + " : " + D(qa) + " = " + Dc(ua)) + " CHF/kg ; B : " + M(Dc(pb) + " : " + D(qb) + " = " + Dc(ub)) + " CHF/kg. Le plus avantageux : " + M(Dc(v)) + " CHF/kg.",
      [GS("Prix au kilo de A (CHF) ?", ua, (g ? "En kg : " + Dt(qa) + " ; " : "") + M(Dc(pa) + " : " + D(qa) + " = " + Dc(ua)) + "."), GS("Prix au kilo de B (CHF) ?", ub, M(Dc(pb) + " : " + D(qb) + " = " + Dc(ub)) + "."), GS("Le plus petit ?", v, M(Dc(v)) + " CHF/kg.")],
      [TR(Math.max(ua, ub), "Le plus avantageux est le prix au kilo le plus BAS."), TR(Math.min(pa, pb), "C'est le prix d'un paquet ; compare les prix au kilo."), TR(r6(Math.abs(ua - ub)), "On demande le prix au kilo, pas l'écart.")]); };
  const qc3 = () => { const d = R.int(12, 48), q = R.int(13, 89), a = d * q, i = pk([1, 2, 3]), j = pk([0, 1, 2, 3]); if (i === j || d % 10 === 0 || q % 10 === 0) return null; const x = r6(a / 10 ** i), y = r6(d / 10 ** j), v = r6(x / y), x2 = r6(x * 10 ** j);
    return V("quotient-connu-3", "On sait que " + M(Ni(a) + " : " + d + " = " + q) + ". Sans poser de division, calcule " + M(D(x) + " : " + D(y)) + ".", v,
      (j ? "On rend le diviseur entier en multipliant les deux nombres par " + M(10 ** j) + " : " + M(D(x) + " : " + D(y) + " = " + D(x2) + " : " + d) + ". " : "") + M(D(x2)) + " est " + (x2 < a ? M(Ni(r6(a / x2))) + " fois plus petit" : M(Ni(r6(x2 / a))) + " fois plus grand") + " que " + M(Ni(a)) + " ; le quotient aussi, d'où " + M(D(v)) + ".",
      [GS("Diviseur entier : " + M(D(x) + " : " + D(y) + " = \\ldots : " + d) + " ?" /* 12.12 : en formule, « : » rendu ÷ (avant : « 4 :⏎0,025 ») */, x2, (j ? "On multiplie les deux par " + 10 ** j : "Le diviseur est déjà entier") + " : " + M(D(x2)) + "."), GS("Quotient ?", v, M(D(x2) + " : " + d + " = " + D(v)) + ".")],
      [TR(q, "Les virgules ont bougé : le quotient n'est plus " + q + "."), TR(r6(q * 10 ** (i - j)), "Dans le mauvais sens : le dividende est " + (i > j ? "plus petit" : "plus grand") + ", le quotient aussi."), TR(r6(q / 10 ** (i + j)), "Diviser par un nombre plus petit donne un quotient plus grand.")]); };
  set("decdiv", 3, [rt(rubanR), rt(prixCmp), rt(qc3), divPosee, old("decdiv", 3, ["calcul"])]);
  more("decdiv", 2, old("decdiv", 3, ["inverse"]), old("decdiv", 3, ["prixkilo"])); tech("decdiv", 2, "ruban-reste", "prix-compare"); tech("decdiv", 0, "quotient-connu-3");
  const PILE = [["feuilles de papier identiques", 1000, [0.08, 0.09, 0.1, 0.11, 0.12], "d'une feuille"], ["cartes à jouer identiques", 100, [0.28, 0.3, 0.32], "d'une carte"], ["sous-verres en carton identiques", 100, [2.4, 2.5, 3.2, 1.8], "d'un sous-verre"], ["pièces de 1 franc", 100, [1.55], "d'une pièce"]];
  const pile = () => { const [o, n, ts, un] = pk(PILE), t = pk(ts), Hmm = r6(n * t), H = r6(Hmm / 10);
    return V("pile", "Une pile de " + Mi(n) + " " + o + " mesure " + M(D(H)) + " cm de haut. Quelle est l'épaisseur " + un + " (en mm) ?", t,
      M(D(H) + "\\text{ cm} = " + D(Hmm) + "\\text{ mm}") + " ; " + M(D(Hmm) + " : " + Ni(n) + " = " + D(t)) + " mm (la virgule recule de " + (String(n).length - 1) + (n > 10 ? " rangs)." : " rang)."),
      [GS("Hauteur en mm ?", Hmm, M(D(H) + " \\cdot 10 = " + D(Hmm)) + "."), GS("Épaisseur d'un objet (mm) ?", t, M(D(Hmm) + " : " + Ni(n) + " = " + D(t)) + ".")],
      [TR(r6(H / n), "C'est en cm ; on demande des mm."), TR(r6(Hmm / (n / 10)), "Divise par " + n + " : la virgule recule de " + (String(n).length - 1) + " rangs."), TR(r6(H * n), "On partage la hauteur entre les objets : on divise.")]); };
  const OPS = [["le multiplie par 10", 1], ["le multiplie par 100", 2], ["le multiplie par 1000", 3], ["le divise par 10", -1], ["le divise par 100", -2], ["le divise par 1000", -3], ["le multiplie par 0,1", -1], ["le multiplie par 0,01", -2]];
  const enchaine = () => { const ops = shf(OPS).slice(0, 3), e = ops.reduce((s, o) => s + o[1], 0); if (!e || Math.abs(e) > 3 || ops[0][1] + ops[1][1] === 0) return null; const x = r6(R.int(13, 987) / 10 ** R.int(0, 2)); if (Math.abs(e) < 2 || String(x).replace(".", "").replace(/^0+|0+$/g, "").length < 2) return null; const r = r6(x * 10 ** e);
    if (String(r).replace(/^0\.0*/, "").length > 6 || r < 0.001) return null; const w = pk([["Noé", "Il"], ["Léa", "Elle"], ["Yanis", "Il"]]);
    return V("enchaine", w[0] + " choisit un nombre, puis " + ops[0][0] + ", " + ops[1][0] + " et enfin " + ops[2][0] + ". " + w[1] + " obtient " + M(D(r)) + ". Quel était le nombre de départ ?", x,
      "Bilan des trois opérations : la virgule se déplace de " + M(Math.abs(e)) + " rang" + (Math.abs(e) > 1 ? "s" : "") + " vers la " + (e > 0 ? "droite" : "gauche") + ". Pour remonter, on la déplace de " + M(Math.abs(e)) + " rang" + (Math.abs(e) > 1 ? "s" : "") + " vers la " + (e > 0 ? "gauche" : "droite") + " : " + M(D(x)) + ".",
      [GS("Bilan : de combien de rangs la virgule a-t-elle avancé vers la droite (négatif si vers la gauche) ?", e, ops.map((o) => (o[1] > 0 ? "+" : "") + o[1]).join(" ") + " = " + e + "."), GS("Nombre de départ ?", x, "On défait : " + M(D(x)) + ".")],
      [TR(r6(r * 10 ** e), "Tu as refait les opérations ; il faut les DÉFAIRE (opérations inverses)."), TR(r6(r * 10 ** (-e + 1)), "Compte bien : multiplier par 0,1 = diviser par 10."), TR(r6(r * 10 ** (-e - 1)), "Compte bien chaque rang.")]); };
  const benef = () => { const [o, vd] = pk([["crayons", "vendus"], ["gommes", "vendues"], ["cartes postales", "vendues"], ["stylos", "vendus"]]), P = pk([185, 240, 285, 320, 365, 410, 445]), s = pk([0.45, 0.5, 0.6, 0.65, 0.8, 0.9, 0.95]), k = pk([100, 10]), c = r6(P / 1000), v = r6(k * s - k * c); if (s <= c + 0.05) return null;
    return V("benefice", "Un magasin achète " + Mi(1000) + " " + o + " pour " + M(P) + " CHF chez un grossiste, puis les revend " + M(Dc(s)) + " CHF pièce. Quel bénéfice (en CHF) fait-il sur " + M(k) + " " + o + " " + vd + " ?", v,
      "Prix d'achat de " + k + " " + o + " : " + M(P + " : " + (1000 / k) + " = " + D(r6(P * k / 1000))) + " CHF ; vente : " + M(k + " \\cdot " + Dc(s) + " = " + D(r6(k * s))) + " CHF ; bénéfice " + M(D(r6(k * s)) + " - " + D(r6(P * k / 1000)) + " = " + D(v)) + " CHF.",
      [GS("Prix d'achat de " + k + " " + o + " (CHF) ?", r6(P * k / 1000), M(P + " : " + (1000 / k) + " = " + D(r6(P * k / 1000))) + "."), GS("Prix de vente de " + k + " " + o + " (CHF) ?", r6(k * s), M(k + " \\cdot " + Dc(s) + " = " + D(r6(k * s))) + "."), GS("Bénéfice ?", v, M(D(v)) + " CHF.")],
      [TR(r6(1000 * s - P), "C'est le bénéfice sur les " + 1000 + " ; on demande pour " + k + "."), TR(r6(k * s - P), "Le prix d'achat " + P + " CHF est celui des 1000 " + o + "."), TR(r6(k * s), "C'est la recette ; retire le prix d'achat.")]); };
  set("dec10", 3, [rt(pile), rt(enchaine), rt(benef), old("dec10", 2, ["erreur"]), B("dec10", 3, /Par quel nombre/, "par-quel-01")]);
  more("dec10", 2, signe, B("dec10", 3, /Calcule : /, "fois-01")); tech("dec10", 1, "pile", "benefice"); tech("dec10", 2, "enchaine");
  const tapisR = () => { const L = pk([3.5, 4, 4.5, 5, 5.5, 6]), l = pk([2.8, 3, 3.2, 3.5, 3.6, 4]), a = pk([1.6, 1.8, 2, 2.4, 2.5]), b = pk([1.2, 1.4, 1.5, 1.6, 1.7]), S = r6(L * l), t = r6(a * b), v = r6(S - t); if (b >= a || a >= l) return null;
    return V("tapis-reste", "Une chambre rectangulaire mesure " + M(D(L)) + " m sur " + M(D(l)) + " m. On y pose un tapis rectangulaire de " + M(D(a)) + " m sur " + M(D(b)) + " m. Quelle surface de sol reste visible (en m²) ?", v,
      "Chambre : " + M(D(L) + " \\cdot " + D(l) + " = " + D(S)) + " m² ; tapis : " + M(D(a) + " \\cdot " + D(b) + " = " + D(t)) + " m² ; visible : " + M(D(S) + " - " + D(t) + " = " + D(v)) + " m².",
      [GS("Aire de la chambre (m²) ?", S, M(D(L) + " \\cdot " + D(l) + " = " + D(S)) + "."), GS("Aire du tapis (m²) ?", t, M(D(a) + " \\cdot " + D(b) + " = " + D(t)) + "."), GS("Surface visible ?", v, M(D(v)) + " m².")],
      [TR(r6((L - a) * (l - b)), "On ne soustrait pas les longueurs : on soustrait les AIRES."), TR(S, "C'est toute la chambre ; retire l'aire du tapis."), TR(t, "C'est l'aire du tapis.")]); };
  const FRU = [["pommes", 3.4], ["cerises", 12.8], ["tomates", 4.6], ["fromage", 24.5], ["abricots", 6.8], ["noisettes", 18.4]];
  const facture = () => { const f = shf(FRU), [o1, p1] = f[0], [o2, p2] = f[1], q1 = pk([0.5, 1.5, 2.5, 1.25, 0.75]), q2 = pk([0.4, 0.6, 0.8, 1.2, 0.25]), m1 = r6(q1 * p1), m2 = r6(q2 * p2), T = r6(m1 + m2), B0 = T < 18 ? 20 : T < 45 ? 50 : 100, v = r6(B0 - T); if (!cts(m1) || !cts(m2)) return null;
    return V("facture", "Au marché, Léa achète " + M(D(q1)) + " kg de " + o1 + " à " + M(Dc(p1)) + " CHF le kilo et " + M(D(q2)) + " kg de " + o2 + " à " + M(Dc(p2)) + " CHF le kilo. Elle paie avec un billet de " + M(B0) + " CHF. Combien lui rend-on (en CHF) ?", v,
      M(D(q1) + " \\cdot " + Dc(p1) + " = " + Dc(m1)) + " ; " + M(D(q2) + " \\cdot " + Dc(p2) + " = " + Dc(m2)) + " ; total " + M(Dc(T)) + " CHF ; on rend " + M(B0 + " - " + Dc(T) + " = " + Dc(v)) + " CHF.",
      [GS("Prix " + (o1 === "fromage" ? "du " : "des ") + o1 + " (CHF) ?", m1, M(D(q1) + " \\cdot " + Dc(p1) + " = " + Dc(m1)) + "."), GS("Prix " + (o2 === "fromage" ? "du " : "des ") + o2 + " (CHF) ?", m2, M(D(q2) + " \\cdot " + Dc(p2) + " = " + Dc(m2)) + "."), GS("Total (CHF) ?", T, M(Dc(T)) + "."), GS("Rendu ?", v, M(B0 + " - " + Dc(T) + " = " + Dc(v)) + ".")],
      [TR(T, "C'est ce qu'elle paie ; on demande ce qu'on lui rend."), TR(r6(B0 - p1 - p2), "Les prix sont au kilo : multiplie par les quantités."), TR(r6(B0 - m1), "N'oublie pas le deuxième achat.")]); };
  const pcDec = () => { const a = R.int(12, 89), b = R.int(11, 99); if (a % 10 === 0 || b % 10 === 0) return null; const P = a * b, i = pk([1, 2]), j = pk([1, 2, 3]), x = r6(a / 10 ** i), y = r6(b / 10 ** j), v = r6(P / 10 ** (i + j));
    return V("produit-dec", "On sait que " + M(a + " \\cdot " + b + " = " + Ni(P)) + ". Sans poser l'opération, calcule " + M(D(x) + " \\cdot " + D(y)) + ".", v,
      M(D(x)) + " a " + i + " décimale" + (i > 1 ? "s" : "") + ", " + M(D(y)) + " en a " + j + " : le produit en a " + (i + j) + ". " + M(D(x) + " \\cdot " + D(y) + " = " + D(v)) + ".",
      [GS("Nombre de décimales du produit ?", i + j, M(i + " + " + j + " = " + (i + j)) + "."), GS("Produit ?", v, M(D(v)) + ".")],
      [TR(r6(P / 10 ** (i + j - 1)), "Tu en as oublié une : le produit a autant de décimales que les deux facteurs ensemble."), TR(r6(P / 10 ** (i + j + 1)), "Le produit a " + (i + j) + " décimales, pas plus."), TR(r6(P / 10 ** Math.max(i, j)), "On ADDITIONNE les nombres de décimales des deux facteurs.")]); };
  set("decmul", 3, [rt(tapisR), rt(facture), rt(pcDec), old("decmul", 3, ["grammes"]), produitConnu]);
  more("decmul", 2, old("decmul", 3, ["carre"]), old("decmul", 3, ["petit"])); tech("decmul", 1, "tapis-reste"); tech("decmul", 2, "facture"); tech("decmul", 0, "produit-dec");
  const ART = [["un pain", 2.8, 4.6], ["un litre de lait", 1.55, 1.95], ["un paquet de pâtes", 1.9, 3.4], ["un fromage", 5.6, 9.8], ["une salade", 1.8, 2.9], ["une barquette de jambon", 4.35, 7.9]];
  const ticket = () => { const a = shf(ART), p = a.slice(0, 3).map((x) => r6(Math.round((x[1] + R.rand() * (x[2] - x[1])) * 20) / 20)), T = r6(p[0] + p[1] + p[2]), B0 = T < 19 ? 20 : 50, rd = r6(B0 - T), k = R.int(0, 2), v = p[k], o = a.slice(0, 3).map((x) => x[0]);
    const vus = [0, 1, 2].filter((i) => i !== k);
    return V("ticket", "Sami achète " + o[0] + ", " + o[1] + " et " + o[2] + ". " + o[vus[0]][0].toUpperCase() + o[vus[0]].slice(1) + " coûte " + M(Dc(p[vus[0]])) + " CHF, " + o[vus[1]] + " " + M(Dc(p[vus[1]])) + " CHF. Il paie avec un billet de " + M(B0) + " CHF et on lui rend " + M(Dc(rd)) + " CHF. Combien coûte " + o[k] + " (en CHF) ?", v,
      "Total payé : " + M(B0 + " - " + Dc(rd) + " = " + Dc(T)) + " CHF ; " + M(Dc(T) + " - " + Dc(p[vus[0]]) + " - " + Dc(p[vus[1]]) + " = " + Dc(v)) + " CHF.",
      [GS("Total des achats (CHF) ?", T, M(B0 + " - " + Dc(rd) + " = " + Dc(T)) + "."), GS("Prix cherché (CHF) ?", v, M(Dc(T) + " - " + Dc(r6(p[vus[0]] + p[vus[1]])) + " = " + Dc(v)) + ".")],
      [TR(r6(rd - p[vus[0]] - p[vus[1]]), "Le rendu n'est pas le total : total = billet − rendu."), TR(r6(B0 - p[vus[0]] - p[vus[1]]), "On t'a rendu " + Dct(rd) + " CHF : retire-le aussi."), TR(T, "C'est le total des trois achats.")]); };
  const relais = () => { const c = R.rand() < 0.5, t = c ? [0, 0, 0, 0].map(() => r6(R.int(1180, 1360) / 100)) : [0, 0, 0, 0].map(() => r6(R.int(38, 125) / 10 + pk([0, 0.05, 0.25, 0.75]))), T = r6(t[0] + t[1] + t[2] + t[3]), S3 = r6(t[0] + t[1] + t[2]), v = t[3];
    const q = c ? "Une équipe de relais 4 × 100 m court en " + M(D(T)) + " s. Les trois premiers coureurs ont mis " + M(D(t[0])) + " s, " + M(D(t[1])) + " s et " + M(D(t[2])) + " s. Combien de secondes le dernier coureur a-t-il mis ?"
      : "Une randonnée de " + M(D(T)) + " km se fait en quatre étapes. Les trois premières mesurent " + M(D(t[0])) + " km, " + M(D(t[1])) + " km et " + M(D(t[2])) + " km. Quelle est la longueur de la dernière étape (en km) ?";
    return V(c ? "relais" : "etapes", q, v, "Trois premiers : " + M(D(t[0]) + " + " + D(t[1]) + " + " + D(t[2]) + " = " + D(S3)) + " ; dernier : " + M(D(T) + " - " + D(S3) + " = " + D(v)) + ".",
      [GS("Somme des trois premiers ?", S3, M(D(S3)) + "."), GS("Dernier ?", v, M(D(T) + " - " + D(S3) + " = " + D(v)) + ".")],
      [TR(r6(T - t[0] - t[1] + t[2]), "On retire les TROIS premiers."), TR(r6(T / 4), "C'est la moyenne ; on demande le dernier."), TR(r6(T + S3), "On cherche ce qui manque : soustraction.")]); };
  const compPar = () => { const b = r6(R.int(12, 89) / 10 + R.int(1, 9) / 100), x = r6(R.int(11, 69) / 10 + pk([0, 0.05, 0.07])), c = r6(R.int(15, 95) / 10), k = R.rand() < 0.5;
    if (k) { const a = r6(c + x + b); return V("complete-par", "Complète : " + M(D(a) + " - (\\ ?\\ + " + D(b) + ") = " + D(c)), x, "La parenthèse vaut " + M(D(a) + " - " + D(c) + " = " + D(r6(a - c))) + " ; " + M("? = " + D(r6(a - c)) + " - " + D(b) + " = " + D(x)) + ".",
      [GS("Valeur de la parenthèse ?", r6(a - c), M(D(a) + " - " + D(c) + " = " + D(r6(a - c))) + "."), GS("Nombre manquant ?", x, M(D(r6(a - c)) + " - " + D(b) + " = " + D(x)) + ".")],
      [TR(r6(a - c + b), "La parenthèse est une somme : on retire " + Dt(b) + "."), TR(r6(a - b - c + 0), "Calcule d'abord la valeur de toute la parenthèse."), TR(r6(c - b), "La parenthèse vaut " + Dt(a) + " − " + Dt(c) + ".")]); }
    const a = r6(x + c - b); if (a <= x) return null;
    return V("complete-par", "Complète : " + M("(" + D(a) + " - \\ ?\\ ) + " + D(b) + " = " + D(c)), x, "La parenthèse vaut " + M(D(c) + " - " + D(b) + " = " + D(r6(c - b))) + " ; " + M("? = " + D(a) + " - " + D(r6(c - b)) + " = " + D(x)) + ".",
      [GS("Valeur de la parenthèse ?", r6(c - b), M(D(c) + " - " + D(b) + " = " + D(r6(c - b))) + "."), GS("Nombre manquant ?", x, M(D(a) + " - " + D(r6(c - b)) + " = " + D(x)) + ".")],
      [TR(r6(a + c - b), "On retire ? de " + Dt(a) + " : ? = " + Dt(a) + " − (valeur de la parenthèse)."), TR(r6(c - b), "C'est la valeur de la parenthèse."), TR(r6(a - c), "Calcule d'abord la parenthèse : " + Dt(c) + " − " + Dt(b) + ".")]); };
  set("decadd", 3, [rt(ticket), rt(relais), rt(compPar), regrouper(true), old("decadd", 3, ["budget"]), ecartsTab]);
  more("decadd", 2, old("decadd", 3, ["temperature"], null, okPos), old("decadd", 3, ["enchainement"])); tech("decadd", 2, "ticket", "relais", "etapes"); tech("decadd", 0, "complete-par");

  // --- transformations, agrandissement, moyennes : isom, symetries, agrand, diagr ---
  const P2 = (x, y) => M("(" + x + " \\,;\\, " + y + ")");
  const ISO3 = [["une symétrie axiale", "Une symétrie axiale"], ["une symétrie centrale", "Une symétrie centrale"], ["une translation", "Une translation"]];
  const conserveCalc = () => { const [t] = pk(ISO3), ang = R.rand() < 0.5;
    if (ang) { const a = R.int(35, 80), b = R.int(30, 85), c = 180 - a - b; if (c < 20 || a === b) return null;
      return V("conserve-angle-calc", "Dans le triangle " + M("ABC") + ", " + M("\\widehat{A} = " + a + "°") + " et " + M("\\widehat{B} = " + b + "°") + ". Par " + t + ", il a pour image le triangle " + M("A'B'C'") + ". Combien mesure l'angle " + M("\\widehat{C'}") + " (en degrés) ?", c,
        "Une isométrie conserve les angles : " + M("\\widehat{C'} = \\widehat{C}") + ". Dans " + M("ABC") + " : " + M("180 - " + a + " - " + b + " = " + c) + "°.",
        [GS("Angle " + M("\\widehat{C}") + " (degrés) ?", c, M("180 - " + a + " - " + b + " = " + c) + "."), GS("Angle " + M("\\widehat{C'}") + " ?", c, "Les angles sont conservés : " + M(c) + "°.")],
        [TR(180 - c, "C'est " + M("\\widehat{A} + \\widehat{B}") + " ; la somme des trois angles vaut 180°."), TR(360 - a - b, "Dans un triangle, la somme des angles vaut 180°, pas 360°.")]); }
    const a = R.int(5, 14), b = R.int(5, 14), c = R.int(Math.abs(a - b) + 2, a + b - 2), P = a + b + c; if (c === a || c === b) return null;
    return V("conserve-calcul", "Le triangle " + M("ABC") + " a un périmètre de " + M(P) + " cm, avec " + M("AB = " + a) + " cm et " + M("BC = " + b) + " cm. Par " + t + ", il a pour image le triangle " + M("A'B'C'") + ". Combien mesure " + M("A'C'") + " (en cm) ?", c,
      "Une isométrie conserve les longueurs : " + M("A'C' = AC") + ". " + M("AC = " + P + " - " + a + " - " + b + " = " + c) + " cm.",
      [GS("Longueur " + M("AC") + " (cm) ?", c, M(P + " - " + a + " - " + b + " = " + c) + "."), GS("Longueur " + M("A'C'") + " ?", c, "Les longueurs sont conservées : " + M(c) + " cm.")],
      [TR(a + b, "C'est " + M("AB + BC") + " ; retire-les du périmètre."), TR(P, "C'est le périmètre ; on demande un côté.")]); };
  const recoCoord = () => { const k = R.int(0, 3), A = [R.int(1, 6), -R.int(1, 6)], B0 = [-R.int(1, 5), R.int(1, 6)], u = [pk([-5, -3, -2, 2, 3, 4]), pk([-4, -3, 2, 3, 5])];
    const f = [(p) => [-p[0], -p[1]], (p) => [-p[0], p[1]], (p) => [p[0], -p[1]], (p) => [p[0] + u[0], p[1] + u[1]]][k], A1 = f(A), B1 = f(B0);
    const O = [["la symétrie de centre " + M("O") + " (origine)", ""], ["la symétrie d'axe " + M("Oy") + " (axe vertical)", "Avec l'axe vertical, seule l'abscisse change de signe."], ["la symétrie d'axe " + M("Ox") + " (axe horizontal)", "Avec l'axe horizontal, seule l'ordonnée change de signe."], ["une translation", "Une translation ajoute le même déplacement à tous les points ; compare les deux déplacements."]];
    const opts = [O[k]].concat(O.filter((_, i) => i !== k).map((o) => [o[0], o[1] || "Avec le centre O, les deux coordonnées changent de signe."]));
    const sol = ["Les deux coordonnées changent de signe : symétrie de centre O.", "Seule l'abscisse change de signe : symétrie d'axe Oy.", "Seule l'ordonnée change de signe : symétrie d'axe Ox.", "Les deux points se déplacent de la même façon (" + (u[0] > 0 ? "+" : "") + u[0] + " ; " + (u[1] > 0 ? "+" : "") + u[1] + ") : translation."][k];
    return QC("Une isométrie envoie " + M("A") + P2(A[0], A[1]) + " sur " + M("A'") + P2(A1[0], A1[1]) + " et " + M("B") + P2(B0[0], B0[1]) + " sur " + M("B'") + P2(B1[0], B1[1]) + ". Laquelle ?", opts, sol, "reco-coord"); };
  set("isom", 3, [rt(conserveCalc), recoCoord, old("isom", 2, ["axe"]), old("isom", 2, ["laquelle"]), () => pk2([axesCentreQC, centreLettres(6)])()]);
  more("isom", 2, old("isom", 1, ["nom3"])); tech("isom", 2, "conserve-calcul"); tech("isom", 0, "reco-coord");
  const centreRep = () => { const a = R.int(-3, 3), b = R.int(-3, 3), A = [R.int(-5, 5), R.int(-5, 5)], B0 = [R.int(-5, 5), R.int(-5, 5)], y = R.rand() < 0.5; if ((a === 0 && b === 0) || (A[0] === a && A[1] === b) || (B0[0] === A[0] && B0[1] === A[1]) || (B0[0] === a && B0[1] === b)) return null;
    const A1 = [2 * a - A[0], 2 * b - A[1]], B1 = [2 * a - B0[0], 2 * b - B0[1]], v = y ? B1[1] : B1[0], w = y ? "l'ordonnée" : "l'abscisse"; if (v === 0 || v === 1) return null;
    return V("centre-repere", "Une symétrie centrale envoie " + M("A") + P2(A[0], A[1]) + " sur " + M("A'") + P2(A1[0], A1[1]) + ". Quelle est " + w + " de l'image du point " + M("B") + P2(B0[0], B0[1]) + " par cette même symétrie ?", v,
      "Le centre est le milieu de " + M("[AA']") + " : " + P2(a, b) + ". Le centre est aussi le milieu de " + M("[BB']") + " : " + M("B'") + P2(B1[0], B1[1]) + ".",
      [GS("Abscisse du centre ?", a, M("(" + A[0] + " + " + (A1[0] < 0 ? "(" + A1[0] + ")" : A1[0]) + ") : 2 = " + a) + "."), GS("Ordonnée du centre ?", b, M("(" + A[1] + " + " + (A1[1] < 0 ? "(" + A1[1] + ")" : A1[1]) + ") : 2 = " + b) + "."), GS(w[0].toUpperCase() + w.slice(1) + " de " + M("B'") + " ?", v, M("B'") + P2(B1[0], B1[1]) + ".")],
      [TR(y ? -B0[1] : -B0[0], "Le centre n'est pas l'origine : c'est le milieu de " + M("[AA']") + "."), TR(y ? b : a, "C'est la coordonnée du centre ; on demande celle de " + M("B'") + "."), TR(y ? B0[1] + A1[1] - A[1] : B0[0] + A1[0] - A[0], "Ce n'est pas une translation : le centre est le milieu de " + M("[BB']") + ".")]); };
  const axeRep = () => { const vert = R.rand() < 0.5, a = R.int(-4, 4), A = [R.int(-6, 6), R.int(-6, 6)], B0 = [R.int(-6, 6), R.int(-6, 6)]; const ia = vert ? 0 : 1; if (A[ia] === a || B0[ia] === a || a === 0 || (B0[0] === A[0] && B0[1] === A[1])) return null;
    const A1 = vert ? [2 * a - A[0], A[1]] : [A[0], 2 * a - A[1]], B1 = vert ? [2 * a - B0[0], B0[1]] : [B0[0], 2 * a - B0[1]], v = B1[ia], w = vert ? "l'abscisse" : "l'ordonnée"; if (v === 0 || v === 1) return null;
    return V("axe-repere", "Une symétrie axiale envoie " + M("A") + P2(A[0], A[1]) + " sur " + M("A'") + P2(A1[0], A1[1]) + ". Quelle est " + w + " de l'image du point " + M("B") + P2(B0[0], B0[1]) + " par cette même symétrie ?", v,
      "L'axe est " + (vert ? "vertical" : "horizontal") + " et passe par le milieu de " + M("[AA']") + ", c'est la droite " + M((vert ? "x" : "y") + " = " + a) + ". Image de " + M("B") + " : " + M("B'") + P2(B1[0], B1[1]) + ".",
      [GS("L'axe est la droite " + (vert ? "x" : "y") + " = ?", a, M("(" + A[ia] + " + " + (A1[ia] < 0 ? "(" + A1[ia] + ")" : A1[ia]) + ") : 2 = " + a) + "."), GS("Distance de " + M("B") + " à l'axe ?", Math.abs(B0[ia] - a), M(Math.abs(B0[ia] - a)) + " unités."), GS(w[0].toUpperCase() + w.slice(1) + " de " + M("B'") + " ?", v, "De l'autre côté de l'axe, à la même distance : " + M(v) + ".")],
      [TR(-B0[ia], "L'axe n'est pas un axe du repère : c'est la droite " + (vert ? "x" : "y") + " = " + a + "."), TR(B0[ia] + A1[ia] - A[ia], "Ce n'est pas une translation : chaque point est à la même distance de l'axe que son image."), TR(a, "C'est la position de l'axe.")]); };
  set("symetries", 3, [rt(centreRep), rt(axeRep), transInv, old("symetries", 3, ["v27-sym-axe-h"]), B("symetries", 3, /symétrie de centre/, "sym-c")]);
  tech("symetries", 1, "centre-repere"); tech("symetries", 0, "axe-repere");
  const aireK = () => { const L = R.int(4, 9), l = R.int(2, L - 1), k = pk([1.5, 2.5, 3, 1.2, 0.5]), L2 = r6(L * k), l2 = r6(l * k), v = r6(L2 * l2); if (!cts(v) || (k === 0.5 && L % 2)) return null; const ag = k > 1;
    return V("aire-k", "Un rectangle de " + M(L) + " cm sur " + M(l) + " cm est " + (ag ? "agrandi" : "réduit") + " : sa longueur devient " + M(D(L2)) + " cm. Quelle est l'aire (en cm²) du rectangle " + (ag ? "agrandi" : "réduit") + " ?", v,
      "Coefficient : " + M(D(L2) + " : " + L + " = " + D(k)) + " ; largeur " + M(l + " \\cdot " + D(k) + " = " + D(l2)) + " cm ; aire " + M(D(L2) + " \\cdot " + D(l2) + " = " + D(v)) + " cm².",
      [GS("Coefficient ?", k, M(D(L2) + " : " + L + " = " + D(k)) + "."), GS("Nouvelle largeur (cm) ?", l2, M(l + " \\cdot " + D(k) + " = " + D(l2)) + "."), GS("Aire ?", v, M(D(v)) + " cm².")],
      [TR(r6(L * l * k), "Les DEUX dimensions sont multipliées par " + Dt(k) + "."), TR(r6(L2 * l), "La largeur change aussi."), TR(r6(L * l), "C'est l'aire de départ.")]); };
  const planInv = () => { const k = pk([50, 100, 200, 250]), p1 = r6(R.int(20, 120) / 10), r1 = r6(p1 * k / 100), p2 = r6(R.int(15, 90) / 10), v = r6(p2 * k / 100); if (p1 === p2 || !cts(r1) || !cts(v)) return null; const [o1, o2] = pk([["le salon", "la cuisine"], ["la chambre", "le couloir"], ["le garage", "l'atelier"]]);
    return V("plan-inverse", "Sur le plan d'un appartement, " + o1 + ", long de " + M(D(r1)) + " m, mesure " + M(D(p1)) + " cm. Sur le même plan, " + o2 + " mesure " + M(D(p2)) + " cm. Quelle est sa longueur réelle (en m) ?", v,
      M(D(r1) + "\\text{ m} = " + Ni(r6(r1 * 100)) + "\\text{ cm}") + " ; coefficient " + M(Ni(r6(r1 * 100)) + " : " + D(p1) + " = " + k) + " ; " + M(D(p2) + " \\cdot " + k + " = " + D(r6(p2 * k))) + " cm, soit " + M(D(v)) + " m.",
      [GS("Longueur réelle " + (o1.startsWith("le ") ? "du " + o1.slice(3) : "de " + o1) + " en cm ?", r6(r1 * 100), M(Ni(r6(r1 * 100))) + " cm."), GS("Coefficient (réel : plan) ?", k, M(Ni(r6(r1 * 100)) + " : " + D(p1) + " = " + k) + "."), GS("Longueur réelle (m) ?", v, M(D(p2) + " \\cdot " + k + " = " + D(r6(p2 * k))) + " cm = " + M(D(v)) + " m.")],
      [TR(r6(p2 * k), "C'est en cm ; on demande des mètres."), TR(r6(p2 * r1 / p1 / 100), "Mets les deux longueurs dans la même unité avant de diviser."), TR(r6(p2 * p1 / r1), "Le coefficient est réel : plan, pas l'inverse.")]); };
  set("agrand", 3, [rt(aireK), rt(planInv), B("agrand", 3, /transforme un plan/, "segment"), B("agrand", 3, /figure réduite/, "reduit"), perimK]); /* 15.12 : facteur-frac = N1 */
  more("agrand", 2, B("agrand", 3, /chaque longueur est multipliée/, "frac")); tech("agrand", 1, "plan-inverse"); tech("agrand", 2, "aire-k");
  const moyCorr = () => { const n = pk([4, 5]), m = pk([3.5, 4, 4.25, 4.5, 4.75, 5]), S = r6(n * m), w = pk([2.5, 3, 3.5, 4]), c = r6(w + pk([0.5, 1, 1.5, 2])), v = r6((S - w + c) / n); if (c > 6 || v > 6 || !cts(v) || !cts(m) || (n === 5 && m % 0.2 && !cts(S))) return null; if (!Number.isInteger(r6(S * 2))) return null;
    return V("moy-correction", "La moyenne de " + M(n) + " notes de Lou est " + M(D(m)) + ". L'enseignant s'aperçoit qu'une note de " + M(D(w)) + " aurait dû être " + M(D(c)) + ". Quelle est la moyenne corrigée ?", v,
      "Somme : " + M(n + " \\cdot " + D(m) + " = " + D(S)) + " ; corrigée : " + M(D(S) + " - " + D(w) + " + " + D(c) + " = " + D(r6(S - w + c))) + " ; moyenne " + M(D(r6(S - w + c)) + " : " + n + " = " + D(v)) + ".",
      [GS("Somme des " + n + " notes ?", S, M(n + " \\cdot " + D(m) + " = " + D(S)) + "."), GS("Somme corrigée ?", r6(S - w + c), M(D(S) + " - " + D(w) + " + " + D(c) + " = " + D(r6(S - w + c))) + "."), GS("Moyenne corrigée ?", v, M(D(v)) + ".")],
      [TR(r6(m + c - w), "La différence " + Dt(r6(c - w)) + " se partage entre les " + n + " notes."), TR(r6((m + c) / 2), "Repars de la SOMME des notes."), TR(r6((S + c) / (n + 1)), "On ne rajoute pas une note : on en remplace une.")]); };
  const moyGr = () => { const nA = R.int(12, 24), nB = R.int(8, 20), mA = pk([4, 4.2, 4.5, 4.6, 4.8]), mB = pk([4.4, 4.5, 5, 5.2, 3.9]), T = nA + nB, v = r6((nA * mA + nB * mB) / T); if (mA === mB || nA === nB || !cts(v)) return null;
    return V("moy-groupes", "À un test commun, les " + M(nA) + " élèves de la classe A ont " + M(D(mA)) + " de moyenne et les " + M(nB) + " élèves de la classe B ont " + M(D(mB)) + ". Quelle est la moyenne des " + M(T) + " élèves ?", v,
      "Somme A : " + M(nA + " \\cdot " + D(mA) + " = " + D(r6(nA * mA))) + " ; somme B : " + M(nB + " \\cdot " + D(mB) + " = " + D(r6(nB * mB))) + " ; moyenne " + M(D(r6(nA * mA + nB * mB)) + " : " + T + " = " + D(v)) + ".",
      [GS("Somme des notes de A ?", r6(nA * mA), M(nA + " \\cdot " + D(mA) + " = " + D(r6(nA * mA))) + "."), GS("Somme des notes de B ?", r6(nB * mB), M(nB + " \\cdot " + D(mB) + " = " + D(r6(nB * mB))) + "."), GS("Moyenne des " + T + " ?", v, M(D(r6(nA * mA + nB * mB)) + " : " + T + " = " + D(v)) + ".")],
      [TR(r6((mA + mB) / 2), "Les classes n'ont pas le même nombre d'élèves : on ne fait pas la moyenne des moyennes."), TR(r6(nA * mA + nB * mB), "C'est la somme ; divise par " + T + ".")]); };
  set("diagr", 3, [rt(moyCorr), rt(moyGr), B("diagr", 3, /Notes d'un test/, "notes"), barres(true), B("diagr", 2, /un secteur mesure/, "secteur-effectif"), moyAtteindre]);
  tech("diagr", 0, "moy-correction", "moy-groupes");

  // --- unités de volume, pavé, fractions : uvol, volpave, fracrep ---
  const doses = () => { const [o, u, F, Fu] = pk([["sirop contre la toux", "dL", 2.5, 250], ["sirop", "dL", 1.8, 180], ["gouttes pour le nez", "cL", 2, 20], ["sirop", "cL", 15, 150], ["médicament liquide", "dL", 1.2, 120]]), d = pk([5, 7.5, 10, 2.5, 1.5, 0.5]), n = pk([2, 3]), nd = Math.floor(Fu / d + 1e-9), v = Math.floor(nd / n);
    if (nd < 8 || nd > 120 || Fu % d === 0 && nd % n === 0) return null;
    return V("doses", "Un flacon de " + o + " contient " + M(D(F)) + " " + u + ". On en prend " + M(n) + " doses de " + M(D(d)) + " mL par jour. Pendant combien de jours complets le flacon suffit-il ?", v,
      M(D(F) + "\\text{ " + u + "} = " + Fu + "\\text{ mL}") + " ; " + M(Fu + " : " + D(d) + (Fu % d ? " \\approx " : " = ") + D(r6(Math.floor(Fu / d * 10) / 10))) + " : " + M(nd) + " doses entières ; " + M(nd + " : " + n + (nd % n ? " \\approx " : " = ") + D(r6(Math.floor(nd / n * 10) / 10))) + " : " + M(v) + " jours complets.",
      [GS("Contenu en mL ?", Fu, M(D(F) + "\\text{ " + u + "} = " + Fu + "\\text{ mL}") + "."), GS("Nombre de doses entières ?", nd, M(Fu + " : " + D(d)) + ", partie entière " + M(nd) + "."), GS("Jours complets ?", v, M(nd + " : " + n) + ", partie entière " + M(v) + ".")],
      [TR(nd, "C'est le nombre de doses ; il y en a " + n + " par jour."), TR(Math.ceil(nd / n), "Le dernier jour, il ne reste pas assez pour toutes les doses : on ne compte que les jours COMPLETS."), TR(Math.floor((F * n) / d), "Convertis d'abord le contenu en mL.")]); };
  const vidange = () => { const V0 = pk([24, 36, 45, 54, 72, 90, 108, 120]), q = pk([200, 300, 400, 450, 600, 750, 800, 900]), m = r6((V0 * 1000) / q); if (!Number.isInteger(m) || m < 30) return null; const h = Math.floor(m / 60), mn = m % 60, v = m;
    return V("vidange", "Une petite piscine contient " + M(V0) + " m³ d'eau. Une pompe la vide en retirant " + M(q) + " L par minute. Combien de minutes faut-il pour la vider entièrement ?", v,
      M(V0 + "\\text{ m}^3 = " + Ni(V0 * 1000) + "\\text{ dm}^3 = " + Ni(V0 * 1000) + "\\text{ L}") + " ; " + M(Ni(V0 * 1000) + " : " + q + " = " + m) + " minutes" + (h ? " (" + h + " h " + (mn ? mn + " min" : "") + ")" : "") + ".",
      [GS("Volume en litres ?", V0 * 1000, "1 m³ = 1000 dm³ = 1000 L : " + M(Ni(V0 * 1000)) + " L."), GS("Minutes ?", v, M(Ni(V0 * 1000) + " : " + q + " = " + m) + ".")],
      [TR(r6((V0 * 100) / q), "1 m³ = 1000 L (et non 100 L)."), TR(r6(V0 * 1000 * q), "On cherche combien de fois " + q + " L : division."), TR(r6(m / 60), "C'est en heures ; on demande des minutes.")]); };
  const uvol3 = A9.uvol[3].slice();
  set("uvol", 3, [rt(doses), rt(vidange), uvol3[0], uvol3[3], uvol3[4], aquarium]);
  more("uvol", 2, uvol3[1]); tech("uvol", 3, "doses"); tech("uvol", 2, "vidange");
  const cubesBoite = () => { const a = pk([2, 3, 4, 5]), L = R.int(4, 9) * a + R.int(0, a - 1), l = R.int(3, 7) * a + R.int(0, a - 1), h = R.int(2, 6) * a + R.int(0, a - 1), nL = Math.floor(L / a), nl = Math.floor(l / a), nh = Math.floor(h / a), v = nL * nl * nh, naif = Math.floor((L * l * h) / a ** 3);
    if (naif === v || L % a + l % a + h % a < 2) return null;
    return V("cubes-boite", "On range des cubes de " + M(a) + " cm d'arête dans une boîte en forme de pavé de " + M(L) + " cm sur " + M(l) + " cm, et " + M(h) + " cm de haut, sans les couper. Combien de cubes peut-on y mettre au maximum ?", v,
      "Sur la longueur : " + M(L + " : " + a) + ", soit " + M(nL) + " cubes ; largeur : " + M(nl) + " ; hauteur : " + M(nh) + ". En tout " + M(nL + " \\cdot " + nl + " \\cdot " + nh + " = " + v) + " cubes.",
      [GS("Cubes sur la longueur ?", nL, M(L + " : " + a) + ", partie entière " + M(nL) + "."), GS("Sur la largeur ?", nl, M(nl) + "."), GS("Sur la hauteur ?", nh, M(nh) + "."), GS("En tout ?", v, M(nL + " \\cdot " + nl + " \\cdot " + nh + " = " + v) + ".")],
      [TR(naif, "Le volume de la boîte divisé par celui d'un cube ne tient pas compte des espaces perdus : compte les cubes sur chaque arête."), TR(nL * nl, "Tu n'as compté qu'une seule couche : compte aussi combien de couches tiennent en hauteur."), TR(nL + nl + nh, "On multiplie les trois nombres.")]); };
  const niveauEau = () => { const L = pk([40, 50, 60, 80, 100]), l = pk([20, 25, 30, 40, 50]), d = pk([2, 2.5, 3, 4, 5, 1.5]), V0 = r6((L * l * d) / 1000); if (!cts(V0) || l >= L) return null;
    return V("niveau-eau", "Un aquarium en forme de pavé a un fond de " + M(L) + " cm sur " + M(l) + " cm. On y verse " + M(D(V0)) + " L d'eau. De combien de centimètres le niveau de l'eau monte-t-il ?", d,
      M(D(V0) + "\\text{ L} = " + D(V0) + "\\text{ dm}^3 = " + Ni(r6(V0 * 1000)) + "\\text{ cm}^3") + " ; aire du fond " + M(L + " \\cdot " + l + " = " + Ni(L * l)) + " cm² ; hauteur " + M(Ni(r6(V0 * 1000)) + " : " + Ni(L * l) + " = " + D(d)) + " cm.",
      [GS("Volume versé en cm³ ?", r6(V0 * 1000), "1 L = 1 dm³ = 1000 cm³ : " + M(Ni(r6(V0 * 1000))) + " cm³."), GS("Aire du fond (cm²) ?", L * l, M(L + " \\cdot " + l + " = " + Ni(L * l)) + "."), GS("Hausse du niveau (cm) ?", d, M(Ni(r6(V0 * 1000)) + " : " + Ni(L * l) + " = " + D(d)) + ".")],
      [TR(r6((V0 * 100) / (L * l)), "1 L = 1000 cm³."), TR(r6(V0 / (L * l)), "Convertis les litres en cm³ avant de diviser."), TR(r6((L * l) / (V0 * 1000)), "Hauteur = volume : aire du fond.")]); };
  const vp3 = A9.volpave[3].slice();
  set("volpave", 3, [rt(cubesBoite), rt(niveauEau), vp3[0], vp3[2], vp3[3]]);
  more("volpave", 2, vp3[1]); tech("volpave", 0, "cubes-boite"); tech("volpave", 2, "niveau-eau");
  const PFR = [[2, 3], [3, 4], [5, 6], [3, 5], [4, 5], [5, 8], [7, 12], [2, 5], [7, 10], [5, 12], [3, 8], [7, 8], [4, 9], [5, 9]];
  const compteEntre = () => { const p = shf(PFR), [a, b] = p[0], [c, d] = p[1], N = pk([24, 30, 36, 40, 60, 72]); if (a / b >= c / d || N % b || N % d) return null; const x = (a * N) / b, y = (c * N) / d, v = y - x - 1; if (v < 2 || v > 9) return null;
    return V("compte-entre", "Combien de fractions de dénominateur " + M(N) + " sont strictement comprises entre " + M(F(a, b)) + " et " + M(F(c, d)) + " ?", v,
      "On amplifie au dénominateur " + N + " : " + M(F(a, b) + " = " + F(x, N)) + " et " + M(F(c, d) + " = " + F(y, N)) + ". Les numérateurs de " + M(x + 1) + " à " + M(y - 1) + " conviennent : " + M((y - 1) + " - " + (x + 1) + " + 1 = " + v) + ".",
      [GS("Numérateur de " + a + "/" + b + " sur " + N + " ?", x, M(F(a, b) + " = " + F(x, N)) + "."), GS("Numérateur de " + c + "/" + d + " sur " + N + " ?", y, M(F(c, d) + " = " + F(y, N)) + "."), GS("Combien entre les deux (strictement) ?", v, "De " + (x + 1) + " à " + (y - 1) + " : " + M(v) + ".")],
      [TR(v + 2, "« Strictement » : " + x + "/" + N + " et " + y + "/" + N + " ne comptent pas."), TR(v + 1, "Compte les numérateurs de " + (x + 1) + " à " + (y - 1) + "."), TR(y - x, "Les bornes sont exclues.")]); };
  const plusGr4 = () => { const p = shf(PFR).slice(0, 4), vals = p.map(([a, b]) => a / b); if (new Set(vals.map((x) => r6(x))).size < 4) return null; const s = vals.slice().sort((x, y) => y - x); if (s[0] - s[1] < 0.01 || s[0] - s[1] > 0.1) return null; const k = vals.indexOf(s[0]);
    const opts = [[M(F(p[k][0], p[k][1])), ""]].concat(p.filter((_, i) => i !== k).map(([a, b]) => [M(F(a, b)), "Ce n'est pas la plus grande : amplifie les quatre fractions au même dénominateur pour comparer."]));
    const Lc = p.reduce((m, [, b]) => (m * b) / gcd9(m, b), 1);
    return QC("Laquelle de ces fractions est la plus grande ?", opts, "Au dénominateur commun " + Lc + " : " + p.map(([a, b]) => M(F(a, b) + " = " + F((a * Lc) / b, Lc))).join(", ") + ". La plus grande est " + M(F(p[k][0], p[k][1])) + ".", "plus-grande", false, [GS("Plus petit dénominateur commun des quatre fractions ?", Lc, M(Lc) + ".")]); };
  const fr3 = A9.fracrep[3].slice();
  set("fracrep", 3, [rt(compteEntre), rt(plusGr4), fr3[0], fr3[1], fr3[2], fr3[5], fr3[8]]);
  tech("fracrep", 3, "compte-entre"); tech("fracrep", 2, "plus-grande");

  // --- longueurs et masses, périodiques : ulong, fracper ---
  const pasD = () => { const p = pk([56, 58, 62, 64, 66, 68, 72, 74]), n = R.int(18, 58) * 50, m = r6((n * p) / 100), w = pk([["Léo", "l'école", "il"], ["Ana", "la piscine", "elle"], ["Tim", "la gare", "il"]]);
    return V("pas", "Un pas de " + w[0] + " mesure " + M(p) + " cm. Pour aller jusqu'à " + w[1] + ", " + w[0] + " fait " + Mi(n) + " pas. Quelle distance parcourt-" + w[2] + " (en km) ?", r6(m / 1000),
      M(Ni(n) + " \\cdot " + p + " = " + Ni(n * p)) + " cm ; " + M(Ni(n * p) + "\\text{ cm} = " + D(m) + "\\text{ m} = " + D(r6(m / 1000)) + "\\text{ km}") + ".",
      [GS("Distance en cm ?", n * p, M(Ni(n) + " \\cdot " + p + " = " + Ni(n * p)) + "."), GS("En m ?", m, M(D(m)) + " m."), GS("En km ?", r6(m / 1000), M(D(r6(m / 1000))) + " km.")],
      [TR(m, "C'est en mètres ; 1 km = 1000 m."), TR(r6(m / 100), "1 km = 1000 m, pas 100 m."), TR(n * p, "C'est en centimètres.")]); };
  const ascenseur = () => { const C = pk([450, 525, 630, 675, 800, 900]), t = R.rand() < 0.5, p = R.int(68, 95), c = pk([12.5, 15, 17.5, 22.5, 25, 32.5]), v = Math.floor((C - p) / c + 1e-9); if ((C - p) % c === 0 || v < 8) return null;
    return V("monte-charge", "Un monte-charge supporte au plus " + (t ? M(D(C / 1000)) + " t" : M(C) + " kg") + ". Un livreur de " + M(p) + " kg y entre avec des cartons de " + M(D(c)) + " kg chacun. Combien de cartons peut-il emporter au plus en un voyage ?", v,
      (t ? M(D(C / 1000) + "\\text{ t} = " + C + "\\text{ kg}") + " ; " : "") + "reste pour les cartons : " + M(C + " - " + p + " = " + (C - p)) + " kg ; " + M((C - p) + " : " + D(c) + " \\approx " + D(r6(Math.floor(((C - p) / c) * 10) / 10))) + ", donc au plus " + M(v) + " cartons.",
      [GS("Charge maximale en kg ?", C, M(C) + " kg."), GS("Masse disponible pour les cartons (kg) ?", C - p, M(C + " - " + p + " = " + (C - p)) + "."), GS("Nombre de cartons au plus ?", v, M((C - p) + " : " + D(c)) + ", partie entière " + M(v) + ".")],
      [TR(Math.floor(C / c), "Le livreur est aussi dans le monte-charge : retire sa masse."), TR(v + 1, "Avec ce nombre de cartons, le monte-charge supporte-t-il encore la charge ? Vérifie.")]); }; /* 18.12 (lecture critique, n° 4 et 9) : piège « au plus » qui nommait l'arrondi ; piège négatif inatteignable retiré */
  const ul3 = A9.ulong[3].slice();
  set("ulong", 3, [rt(pasD), rt(ascenseur), ul3[0], ul3[2], ul3[3], mixte]);
  more("ulong", 2, ul3[1]); tech("ulong", 2, "pas"); tech("ulong", 3, "monte-charge");
  const rangLoin = () => { const [b, T] = pk([[7, 6], [11, 2], [27, 3], [37, 3], [13, 6]]), a = R.int(1, b - 1); if (gcd9(a, b) > 1) return null; const ch = []; let r = a; for (let i = 0; i < T; i++) { r *= 10; ch.push(Math.floor(r / b)); r %= b; }
    const n = pk([50, 75, 100, 200, 30, 40]) + R.int(0, 3), k = ((n - 1) % T), v = ch[k], g = ch.join("");
    if (new Set(ch).size < 2) return null;
    return V("rang-loin", "Quel est le " + M(n) + "e chiffre après la virgule dans l'écriture décimale de " + M(F(a, b)) + " ?", v,
      M(F(a, b) + " = 0{,}\\overline{" + g + "}") + " ; la période « " + g + " » a " + T + " chiffre" + (T > 1 ? "s" : "") + ". " + M(n + " = " + T + " \\cdot " + Math.floor((n - 1) / T) + " + " + (k + 1)) + ", donc le " + n + "e chiffre est le " + (k + 1) + (k ? "e" : "er") + " de la période, " + M(v) + ".",
      [GS("Période de " + a + "/" + b + " (les chiffres qui se répètent) ?", +g, "En posant la division : " + M("0{,}" + g + g + "\\ldots") + "."), GS("Combien de chiffres dans la période ?", T, M(T) + "."), GS("Rang dans la période du " + n + "e chiffre ?", k + 1, "Reste de " + n + " : " + T + " = " + (k + 1) + "."), GS("Chiffre ?", v, M(v) + ".")],
      [TR(ch[(n % T)], "Tu t'es décalé d'un rang : le reste r donne le r-ième chiffre de la période (on compte depuis 1)."), TR(ch[T - 1] === v ? null : ch[T - 1], "Le " + n + "e chiffre n'est pas forcément le dernier de la période : cherche le reste de la division par " + T + ".")].filter((t) => t && t.v != null)); };
  const fp3 = A9.fracper[3].slice();
  set("fracper", 3, [rt(rangLoin), fp3[0], fp3[1]].concat(fp3.slice(5)));
  tech("fracper", 1, "rang-loin");
  /* 11.12 (/contenu couverture « Je sais… » 9e) : représenter une fraction (9NO6.01), nombre périodique en fraction (9NO6.06). */
  const reprCarreaux = () => { for (let t = 0; t < 30; t++) { const b = pk([3, 4, 5, 6, 8]), u = b * pk([2, 3, 4]), a = R.int(b + 1, 2 * b - 1); if (gcd9(a, b) > 1) continue; const v = (a * u) / b;
      return V("repr-carreaux", "Sur une droite graduée tracée sur une feuille quadrillée, le nombre 0 est au point " + M("O") + " et le nombre 1 se trouve " + M(u) + " carreaux plus loin. De combien de carreaux faut-il avancer depuis " + M("O") + " pour placer " + M(F(a, b)) + " ?", v,
        "L'unité (" + u + " carreaux) est partagée en " + b + ", donc " + M(u + " \\div " + b + " = " + u / b) + " carreaux pour " + M(F(1, b)) + " ; pour " + M(F(a, b)) + " : " + M(a + " \\cdot " + u / b + " = " + v) + " carreaux.",
        [GS("Combien de carreaux pour " + M(F(1, b)) + " ?", u / b, M(u + " \\div " + b + " = " + u / b) + "."), GS("Et pour " + M(F(a, b)) + " ?", v, M(a + " \\cdot " + u / b + " = " + v) + ".")],
        [TR(a, "Une graduation n'est pas un carreau : l'unité fait " + u + " carreaux."), TR(u / b, "Ça, c'est un seul " + b + "e ; il en faut " + a + "."), TR(a * b, "On partage l'unité en " + b + ", puis on en prend " + a + ".")]); }
    return null; };
  const reprDroiteInv = () => { for (let t = 0; t < 30; t++) { const [a, b] = pk([[3, 4], [2, 3], [3, 5], [5, 6], [2, 5], [4, 3]]), d = (a * pk([2, 3, 4])), [c, e] = pk([[5, 3], [7, 4], [3, 2], [6, 5], [7, 6], [5, 4]]); if (e === b || gcd9(c, e) > 1) continue;
      const one = (d * b) / a, v = r6((one * c) / e); if (!Number.isInteger(one) || Math.round(v * 10) !== v * 10) continue;
      return V("repr-droite-inverse", "Sur une droite graduée, 0 est au point " + M("O") + " et le point qui représente " + M(F(a, b)) + " est à " + M(d) + " cm de " + M("O") + ". À quelle distance de " + M("O") + " (en cm) faut-il placer " + M(F(c, e)) + " ?", v,
        "Plan : retrouver l'unité, puis placer. " + M(F(a, b)) + " ↔ " + d + " cm, donc " + M(F(1, b)) + " ↔ " + M(d / a) + " cm et l'unité ↔ " + M(one) + " cm. " + M(F(1, e)) + " ↔ " + M(D(r6(one / e))) + " cm ; " + M(F(c, e)) + " ↔ " + M(D(v)) + " cm.",
        [GS("Plan : distance de 0 à 1 (l'unité, en cm) ?", one, M(d + " \\div " + a + " \\cdot " + b + " = " + one) + " cm."), GS("Distance pour " + M(F(c, e)) + " (cm) ?", v, M(one + " \\div " + e + " \\cdot " + c + " = " + D(v)) + " cm.")],
        [TR(one, "C'est la place du nombre 1 ; on demande " + c + "/" + e + "."), TR(r6((d * c) / e), "Retrouve d'abord l'unité : " + d + " cm ne représentent que " + a + "/" + b + "."), TR(r6((d * e) / c), "On partage l'unité en " + e + " et on en prend " + c + ".")], { unit: "cm" }); }
    return null; };
  more("fracrep", 2, rt(reprCarreaux)); more("fracrep", 3, rt(reprDroiteInv)); tech("fracrep", 0, "repr-carreaux", "repr-droite-inverse");
  const perChoix = () => { const c = pk([2, 4, 5, 7, 8]), dx = "0{,}" + String(c).repeat(4) + "\\ldots", dt = M(dx);
    return QC("Quelle fraction est égale à " + dt + " ?", [[M(F(c, 9)), ""], [M(F(c, 10)), M(F(c, 10)) + " = " + M("0{,}" + c) + " : la décimale s'arrête."], [M(F(1, c)), "Ce n'est pas l'inverse : " + M(F(1, 9) + " = 0{,}111\\ldots") + ", donc " + M(c) + " neuvièmes."], [M(F(c, 99)), M(F(c, 99)) + " = " + M("0{,}0" + c + "0" + c + "\\ldots") + " (période de deux chiffres)."]],
      M(F(1, 9) + " = 0{,}111\\ldots") + ", donc " + M(dx + " = " + c + " \\cdot " + F(1, 9) + " = " + F(c, 9)) + ".", "per-choix"); };
  const perSimpl = () => { const [k, c] = pk([[0, 3], [0, 6], [1, 3], [1, 6], [2, 3], [2, 6], [0, 6]]), n = 9 * k + c, g = gcd9(n, 9), dx = (k ? k : 0) + "{,}" + String(c).repeat(4) + "\\ldots", dt = M(dx);
    return V("per-simplifier", "Écris " + dt + " sous forme de fraction irréductible.", n / 9,
      M("0{,}" + String(c).repeat(3) + "\\ldots = " + F(c, 9)) + (k ? " ; " + M(dx + " = " + k + " + " + F(c, 9) + " = " + F(n, 9)) : "") + " ; on simplifie par " + M(g) + ", " + M(F(n, 9) + " = " + F(n / g, 9 / g)) + ".",
      [GS("En neuvièmes : numérateur ?", n, M(F(n, 9)) + "."), GS("Fraction irréductible (dénominateur) ?", 9 / g, M(F(n / g, 9 / g)) + ".")],
      [TR(c / 10 + k, "La décimale ne s'arrête pas : ce n'est pas " + k + "," + c + "."), TR(c / 9, k ? "N'oublie pas la partie entière " + k + "." : "Simplifie.")]); };
  const perNote = () => { for (let t = 0; t < 30; t++) { const [n, nm] = pk([[3, "trois amis"], [3, "trois collègues"], [9, "neuf joueurs d'une équipe"], [3, "trois sœurs"]]), T = R.int(30, 140); if (T % n === 0) continue;
      const q = Math.floor(T / n), r = T % n, dec = r6(T / n), aff = (Math.floor((T / n) * 1e6) / 1e6).toFixed(6).replace(".", ",");
      return V("per-note", nm[0].toUpperCase() + nm.slice(1) + " partagent une dépense en parts égales. La calculatrice affiche la part de chacun : " + M(aff.replace(",", "{,}") + "\\ldots") + " CHF. Quel était le montant total exact (en CHF) ?", T,
        "Plan : écrire la part en fraction, puis multiplier. " + M(aff.replace(",", "{,}") + "\\ldots = " + q + " + " + F(r, n) + " = " + F(T, n)) + " ; " + M(n + " \\cdot " + F(T, n) + " = " + T) + " CHF.",
        [GS("Plan : la part s'écrit " + M(q + " + " + F("?", n)) + ". Numérateur ?", r, M(q + " + " + F(r, n)) + "."), GS("Montant total (CHF) ?", T, M(n + " \\cdot " + F(T, n) + " = " + T) + ".")],
        [TR(r6(Math.round(dec * 100) / 100 * n), "Avec la part arrondie, on ne retrouve pas le montant exact : passe par la fraction."), TR(q * n, "La part n'est pas " + q + " CHF : il y a une partie après la virgule.")]); }
    return null; };
  more("fracper", 1, perChoix); more("fracper", 2, perSimpl); more("fracper", 3, rt(perNote)); tech("fracper", 2, "per-choix", "per-simplifier", "per-note");


  // --- relatifs : reladd ---
  const Rs = (x) => (x < 0 ? "(" + D(x) + ")" : D(x)), Sg = (x) => (x < 0 ? "- " + D(-x) : "+ " + D(x));
  const relevesT = () => { const t0 = -r6(R.int(15, 85) / 10), a = r6(R.int(40, 125) / 10), b = r6(R.int(30, 110) / 10), c = r6(R.int(15, 60) / 10), t1 = r6(t0 + a), t2 = r6(t1 - b), v = r6(t2 - c), [l] = pk([["Dans une station de montagne"], ["À La Brévine"], ["Au col du Grand-Saint-Bernard"]]); if (v >= 0 || t1 <= 0 || v < -20) return null;
    return V("releves", l + ", il fait " + M(D(t0)) + " °C à 6 h. Jusqu'à midi, la température monte de " + M(D(a)) + " °C, puis elle baisse de " + M(D(b)) + " °C jusqu'à 18 h, et encore de " + M(D(c)) + " °C pendant la soirée. Quelle température fait-il le soir (en °C) ?", v,
      M(D(t0) + " + " + D(a) + " = " + D(t1)) + " ; " + M(D(t1) + " - " + D(b) + " = " + D(t2)) + " ; " + M(Rs(t2) + " - " + D(c) + " = " + D(v)) + " °C.",
      [GS("À midi (°C) ?", t1, M(D(t0) + " + " + D(a) + " = " + D(t1)) + "."), GS("À 18 h (°C) ?", t2, M(D(t1) + " - " + D(b) + " = " + D(t2)) + "."), GS("Le soir ?", v, M(Rs(t2) + " - " + D(c) + " = " + D(v)) + ".")],
      [TR(r6(-t0 + a - b - c), "La température de départ est négative : " + Dt(t0) + " °C."), TR(r6(t0 + a + b + c), "« Baisse » : on soustrait."), TR(r6(-v), "Attention au signe du résultat.")]); };
  const compteInv = () => { const S = -R.int(2, 18) * 5, r1 = R.int(6, 30) * 5, d = R.int(4, 24) * 5, r2 = R.int(3, 16) * 5, S0 = S + r1 - d + r2; if (S0 <= 0 || S0 === r1) return null;
    return V("compte-inverse", "En un mois, Zoé retire " + M(r1) + " CHF de son compte, y dépose " + M(d) + " CHF, puis paie un achat de " + M(r2) + " CHF. Son solde est alors de " + M(S) + " CHF. Quel était son solde au début du mois (en CHF) ?", S0,
      "On remonte les opérations : " + M(S + " + " + r2 + " - " + d + " + " + r1 + " = " + S0) + " CHF. Vérification : " + M(S0 + " - " + r1 + " + " + d + " - " + r2 + " = " + S) + ".",
      [GS("Avant l'achat (CHF) ?", S + r2, M(S + " + " + r2 + " = " + (S + r2)) + "."), GS("Avant le dépôt (CHF) ?", S + r2 - d, M(Rs(S + r2) + " - " + d + " = " + (S + r2 - d)) + "."), GS("Au début (CHF) ?", S0, M(Rs(S + r2 - d) + " + " + r1 + " = " + S0) + ".")],
      [TR(S - r1 + d - r2, "Tu as refait les opérations ; il faut les DÉFAIRE (un retrait se défait en ajoutant)."), TR(-S + r1 - d + r2, "Le solde final est négatif : " + S + " CHF."), TR(S + r1 + d + r2, "Le dépôt se défait en soustrayant.")]); };
  const trouRel = () => { const a = -r6(R.int(12, 95) / 10), b = -r6(R.int(11, 69) / 10), x = r6((R.rand() < 0.5 ? -1 : 1) * R.int(12, 89) / 10), c = r6(a + x - b); if (Math.abs(x) === Math.abs(a) || c === 0) return null;
    return V("trou-rel", "Complète : " + M(D(a) + " + \\ ?\\ - " + Rs(b) + " = " + D(c)), x,
      M(D(a) + " - " + Rs(b) + " = " + D(a) + " + " + D(-b) + " = " + D(r6(a - b))) + " ; il faut " + M(D(r6(a - b)) + " + \\ ?\\ = " + D(c)) + ", donc " + M("? = " + D(c) + " - " + Rs(r6(a - b)) + " = " + D(x)) + ".",
      [GS("Que vaut " + Dt(a) + " − (" + Dt(b) + ") ?", r6(a - b), "Soustraire " + Dt(b) + ", c'est ajouter " + Dt(-b) + " : " + M(D(r6(a - b))) + "."), GS("Nombre manquant ?", x, M(D(c) + " - " + Rs(r6(a - b)) + " = " + D(x)) + ".")],
      [TR(r6(c - a - b), "Soustraire " + Dt(b) + ", c'est AJOUTER son opposé " + Dt(-b) + "."), TR(r6(-x), "Vérifie le signe en remplaçant ? par ta réponse."), TR(r6(c + a - b), "Le nombre manquant = résultat − (ce qui est déjà calculé).")]); };
  const ra3 = A9.reladd[3].slice();
  set("reladd", 3, [rt(relevesT), rt(compteInv), rt(trouRel), ra3[2], ra3[3], ra3[4]]);
  more("reladd", 2, ra3[0], ra3[1]); tech("reladd", 2, "releves", "compte-inverse"); tech("reladd", 1, "trou-rel");

  // --- décimaux (comparer), priorités, aires composées : deccomp, prio, aire3 ---
  const classement = () => { const e = R.int(3, 7), noms = shf(["Léa", "Mia", "Zoé", "Ana", "Inès", "Lou"]).slice(0, 5), base = shf([r6(e + R.int(1, 9) / 10), r6(e + R.int(10, 99) / 100), r6(e + R.int(1, 9) / 100), r6(e + R.int(100, 999) / 1000), r6(e + R.int(1, 9) / 10 + R.int(1, 9) / 100), r6(e + R.int(1, 9) / 10)]).slice(0, 5);
    if (new Set(base).size < 5) return null; const tri = base.slice().sort((a, b) => b - a), k = R.int(1, 3), cible = base.indexOf(tri[k]), v = k + 1; if (base.filter((x) => Math.floor(x * 10) === Math.floor(tri[k] * 10)).length < 2) return null;
    return V("classement", "Au saut en longueur, on mesure : " + noms.map((n, i) => n + " " + M(D(base[i])) + " m").join(", ") + ". Le plus long saut est classé 1er. À quelle place est classée " + noms[cible] + " ?", v,
      "Rangement décroissant (on compare chiffre par chiffre, rang par rang) : " + tri.map((x) => M(D(x))).join(" > ") + ". " + noms[cible] + " (" + M(D(tri[k])) + " m) est " + v + "e.",
      [GS("Combien de sauts sont plus longs que celui de " + noms[cible] + " ?", k, tri.slice(0, k).map((x) => M(D(x))).join(", ") + "."), GS("Place ?", v, M(v) + "e.")],
      [TR(5 - k, "Le plus LONG saut est premier : on range dans l'ordre décroissant."), TR(1 + base.filter((x) => String(x).length > String(tri[k]).length).length, "Un nombre n'est pas plus grand parce qu'il a plus de chiffres : compare les dixièmes, puis les centièmes.")]); };
  set("deccomp", 3, [rt(classement)].concat(A9.deccomp[3].filter((_, i) => i !== 2 && i !== 3)));
  more("deccomp", 2, B("deccomp", 3, /plus petit nombre à deux chiffres/, "suivant"), B("deccomp", 3, /strictement compris/, "entre")); tech("deccomp", 1, "classement");
  const prioCible = () => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(3, 9), d = R.int(1, c - 1), E0 = a + b * c - d, E1 = (a + b) * c - d, E2 = a + b * (c - d), E3 = (a + b) * (c - d), k = R.rand() < 0.5; if (new Set([E0, E1, E2, E3]).size < 4) return null; const t = k ? E1 : E2;
    const ex = [M("(" + a + " + " + b + ") \\cdot " + c + " - " + d), M(a + " + " + b + " \\cdot (" + c + " - " + d + ")"), M("(" + a + " + " + b + " \\cdot " + c + ") - " + d), M(a + " + (" + b + " \\cdot " + c + " - " + d + ")")];
    const opts = [[ex[k ? 0 : 1], ""], [ex[k ? 1 : 0], "Elle vaut " + (k ? E2 : E1) + "."], [ex[2], "Ces parenthèses ne changent rien : elle vaut " + E0 + "."], [ex[3], "Ces parenthèses ne changent rien : elle vaut " + E0 + "."]];
    return QC("Sans parenthèses, " + M(a + " + " + b + " \\cdot " + c + " - " + d + " = " + E0) + ". Où faut-il placer une paire de parenthèses pour obtenir " + M(t) + " ?", opts, (k ? M("(" + a + " + " + b + ") \\cdot " + c + " - " + d + " = " + (a + b) + " \\cdot " + c + " - " + d + " = " + E1) : M(a + " + " + b + " \\cdot (" + c + " - " + d + ") = " + a + " + " + b + " \\cdot " + (c - d) + " = " + E2)) + ".", "prio-cible", false, [GS("Essaie une proposition : combien vaut " + ex[k ? 1 : 0] + " ?", k ? E2 : E1, M(k ? E2 : E1) + (" : ce n'est pas " + t + ". Essaie les autres de la même façon."))]); };
  set("prio", 3, [prioCible].concat(A9.prio[3]));
  tech("prio", 1, "prio-cible");
  const terrasse = () => { const a = R.int(6, 12), b = R.int(4, 9), c = R.int(2, a - 3), d = R.int(2, b - 2), A = a * b - c * d, p = pk([35, 42, 45, 48, 55, 65]), v = A * p; if (c * d >= A / 2) return null;
    return V("terrasse", "Une terrasse a la forme d'un rectangle de " + M(a) + " m sur " + M(b) + " m auquel il manque, dans un coin, un rectangle de " + M(c) + " m sur " + M(d) + " m (place d'un massif de fleurs). On la carrelle avec un carrelage à " + M(p) + " CHF le m². Combien coûte le carrelage (en CHF) ?", v,
      "Aire : " + M(a + " \\cdot " + b + " - " + c + " \\cdot " + d + " = " + (a * b) + " - " + (c * d) + " = " + A) + " m² ; coût " + M(A + " \\cdot " + p + " = " + Ni(v)) + " CHF.",
      [GS("Aire du grand rectangle (m²) ?", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GS("Aire de la terrasse (m²) ?", A, M(a * b + " - " + c * d + " = " + A) + "."), GS("Coût (CHF) ?", v, M(A + " \\cdot " + p + " = " + Ni(v)) + ".")],
      [TR(a * b * p, "Retire le coin du massif de fleurs."), TR((a * b + c * d) * p, "Le coin manque : on soustrait son aire."), TR(2 * (a + b) * p, "Le carrelage se paie à l'aire (m²), pas au périmètre.")]); };
  set("aire3", 3, [rt(terrasse)].concat(A9.aire3[3]));
  tech("aire3", 1, "terrasse");

  // --- puissances, fractions et pourcentages : pow9, fracconv, fracadd ---
  const cubeFace = () => { const a = R.int(3, 12), V0 = a ** 3, inv = R.rand() < 0.5, A = a * a, T = 6 * A;
    return inv ? V("cube-face", "Un cube a une aire totale de " + Mi(T) + " cm². Quel est son volume (en cm³) ?", V0,
        "Une face : " + M(Ni(T) + " : 6 = " + A) + " cm² ; arête " + M(a) + " cm car " + M(a + "^2 = " + A) + " ; volume " + M(a + "^3 = " + Ni(V0)) + " cm³.",
        [GS("Aire d'une face (cm²) ?", A, M(Ni(T) + " : 6 = " + A) + "."), GS("Arête (cm) ?", a, M(a + "^2 = " + A) + "."), GS("Volume (cm³) ?", V0, M(a + "^3 = " + Ni(V0)) + ".")],
        [TR(A * a, "Pars d'UNE face : l'aire totale compte 6 faces."), TR(T * a, "Trouve d'abord l'arête."), TR(A, "C'est l'aire d'une face.")])
      : V("cube-face", "Un cube a un volume de " + Mi(V0) + " cm³. Quelle est l'aire totale de ses six faces (en cm²) ?", T,
        "Arête : " + M(a) + " cm car " + M(a + "^3 = " + Ni(V0)) + " ; une face " + M(a + "^2 = " + A) + " cm² ; six faces " + M("6 \\cdot " + A + " = " + Ni(T)) + " cm².",
        [GS("Arête (cm) ?", a, M(a + "^3 = " + Ni(V0)) + "."), GS("Aire d'une face (cm²) ?", A, M(a + "^2 = " + A) + "."), GS("Aire totale ?", T, M("6 \\cdot " + A + " = " + Ni(T)) + ".")],
        [TR(A, "C'est une seule face ; il y en a 6."), TR(r6(V0 / 3), "L'arête se trouve en cherchant le nombre dont le cube vaut " + V0 + "."), TR(4 * A, "Un cube a 6 faces.")]); };
  const carresConsec = () => { const n = R.int(5, 19), S = n * n + (n + 1) * (n + 1), k = R.rand() < 0.5;
    return V("carres-consec", "La somme des carrés de deux nombres entiers positifs consécutifs vaut " + Mi(S) + ". Quel est " + (k ? "le plus grand" : "le plus petit") + " des deux ?", k ? n + 1 : n,
      "Les deux carrés valent environ la moitié de " + S + " chacun, soit environ " + Math.round(S / 2) + " ; on essaie autour de " + M("\\sqrt{" + Math.round(S / 2) + "}") + " : " + M(n + "^2 + " + (n + 1) + "^2 = " + (n * n) + " + " + ((n + 1) * (n + 1)) + " = " + S) + ".",
      [GS("Environ la moitié de " + S + " ?", Math.round(S / 2), M(Math.round(S / 2)) + "."), GS("Le plus petit des deux nombres ?", n, M(n + "^2 + " + (n + 1) + "^2 = " + S) + "."), GS(k ? "Le plus grand ?" : "Le plus petit ?", k ? n + 1 : n, M(k ? n + 1 : n) + ".")],
      [TR(k ? n : n + 1, "On demande " + (k ? "le plus grand" : "le plus petit") + "."), TR(Math.round(S / 4), "Ce sont des carrés : " + M("n^2") + ", pas " + M("2n") + ".")]); };
  const pw3 = A9.pow9[3].slice();
  set("pow9", 3, [rt(cubeFace), carresConsec].concat(pw3));
  tech("pow9", 0, "cube-face", "carres-consec");
  const pctClasse = () => { const [n, a, b] = pk([[25, [3, 5], 40], [20, [3, 4], 60], [24, [2, 3], 75], [30, [4, 5], 25], [25, [4, 5], 75], [20, [2, 5], 75]]), s = (n * a[0]) / a[1], f = (s * b) / 100, v = (f / n) * 100; if (!Number.isInteger(f) || !Number.isInteger(r6(v * 10))) return null; const [act, sub] = pk([["font du sport en club", "du football"], ["jouent d'un instrument", "du piano"], ["mangent à la cantine", "un menu végétarien"]]);
    return V("pct-classe", "Dans une classe de " + M(n) + " élèves, les " + M(F(a[0], a[1])) + " " + act + ". Parmi eux, " + M(b) + " % font " + sub + ". Quel pourcentage des élèves de la classe font " + sub + " ?", r6(v),
      M(F(a[0], a[1]) + " \\cdot " + n + " = " + s) + " élèves ; " + M(b + "\\ \\% \\cdot " + s + " = " + f) + " élèves ; " + M(f + " : " + n + " = " + D(r6(f / n)) + " = " + D(r6(v)) + "\\ \\%") + ".",
      [GS("Nombre d'élèves qui " + act + " ?", s, M(F(a[0], a[1]) + " \\cdot " + n + " = " + s) + "."), GS("Nombre d'élèves qui font " + sub + " ?", f, M(b + "\\ \\% \\cdot " + s + " = " + f) + "."), GS("Pourcentage de la classe ?", r6(v), M(f + " : " + n + " = " + D(r6(v)) + "\\ \\%") + ".")],
      [TR(b, "C'est " + b + " % de ceux qui " + act + ", pas de toute la classe."), TR(f, "C'est un nombre d'élèves ; on demande un pourcentage."), TR(r6((a[0] / a[1]) * 100), "C'est le pourcentage de ceux qui " + act + ".")]); };
  const propPct = () => { const c = shf([[18, 24], [14, 20], [21, 28], [12, 15], [13, 25], [9, 12], [11, 20], [16, 25], [27, 30], [7, 10]]), [a1, n1] = c[0], [a2, n2] = c[1], p1 = r6((a1 / n1) * 100), p2 = r6((a2 / n2) * 100); if (p1 === p2 || n1 === n2) return null; const v = Math.max(p1, p2);
    return V("proportion-pct", "Dans la classe A, " + M(a1) + " élèves sur " + M(n1) + " viennent à vélo ; dans la classe B, " + M(a2) + " sur " + M(n2) + ". Quel est le plus grand des deux pourcentages d'élèves qui viennent à vélo (en %) ?", v,
      "A : " + M(F(a1, n1) + " = " + D(r6(a1 / n1)) + " = " + D(p1) + "\\ \\%") + " ; B : " + M(F(a2, n2) + " = " + D(r6(a2 / n2)) + " = " + D(p2) + "\\ \\%") + ". Le plus grand : " + M(D(v) + "\\ \\%") + ".",
      [GS("Pourcentage dans A ?", p1, M(a1 + " : " + n1 + " = " + D(r6(a1 / n1))) + ", soit " + D(p1) + " %."), GS("Pourcentage dans B ?", p2, M(a2 + " : " + n2 + " = " + D(r6(a2 / n2))) + ", soit " + D(p2) + " %."), GS("Le plus grand ?", v, M(D(v)) + " %.")],
      [TR(Math.min(p1, p2), "On demande le plus GRAND."), TR(Math.max(a1, a2), "Le nombre d'élèves ne suffit pas : les classes n'ont pas le même effectif."), TR(r6(((a1 + a2) / (n1 + n2)) * 100), "On compare les deux classes séparément.")]); };
  const fc3 = A9.fracconv[3].slice();
  set("fracconv", 3, [rt(pctClasse), rt(propPct), fc3[0], fc3[2], fc3[3]]);
  more("fracconv", 2, fc3[1]); tech("fracconv", 2, "pct-classe"); tech("fracconv", 1, "proportion-pct");
  const resteTot = () => { const [p, q] = pk([[[1, 4], [2, 5]], [[1, 3], [1, 4]], [[2, 5], [1, 3]], [[1, 6], [3, 8]], [[1, 2], [1, 5]], [[3, 10], [1, 4]]]), Dn = (p[1] * q[1]) / gcd9(p[1], q[1]), u = (p[0] * Dn) / p[1] + (q[0] * Dn) / q[1], rN = Dn - u, g = gcd9(rN, Dn), rn = rN / g, rd = Dn / g, k = R.int(2, 9), R0 = rn * k, T = rd * k; const [o, un] = pk([["Un réservoir d'eau de pluie est plein", "L"], ["On a acheté un sac de terreau", "kg"], ["On a acheté un rouleau de grillage", "m"]]);
    return V("reste-total", o + ". Le lundi, on en utilise les " + M(F(p[0], p[1])) + " ; le mardi, les " + M(F(q[0], q[1])) + " de la quantité de départ. Il reste " + M(R0) + " " + un + ". Quelle était la quantité de départ (en " + un + ") ?", T,
      "Utilisé : " + M(F(p[0], p[1]) + " + " + F(q[0], q[1]) + " = " + F(u, Dn)) + " ; reste " + M("1 - " + F(u, Dn) + " = " + F(rN, Dn) + (g > 1 ? " = " + F(rn, rd) : "")) + " du tout ; " + M(F(rn, rd)) + " valent " + R0 + " " + un + ", donc " + M(F(1, rd)) + " vaut " + k + " et le tout " + M(rd + " \\cdot " + k + " = " + T) + " " + un + ".",
      [GS("Fraction utilisée (numérateur sur " + Dn + ") ?", u, M(F(u, Dn)) + "."), GS("Fraction qui reste : numérateur sur " + Dn + " ?", rN, M(F(rN, Dn)) + "."), GS("Quantité de départ ?", T, M(T) + " " + un + ".")],
      [TR(r6(R0 * (u / Dn)), "Les " + R0 + " " + un + " sont ce qui RESTE, pas ce qui a été utilisé."), TR(r6(R0 / (1 - p[0] / p[1])), "Retire les DEUX parts utilisées."), TR(R0 + p[0] + q[0], "On cherche le tout dont une fraction connue vaut " + R0 + ".")]); };
  set("fracadd", 3, [rt(resteTot)].concat(A9.fracadd[3]));
  tech("fracadd", 2, "reste-total");

  // ===================== 11.12 matin (/contenu N3 c) : ensco et fctlec de 9e (listes propres à la 9e) =====================
  /* Décision de l'enseignant (11.12) : ensco reste en 9e (9C08 : ℕ, ℤ, ℚ ; ℝ et irrationnels en 10e, riche_10.js inchangé).
     Périodiques : tiers et neuvièmes seulement ; fractions dans ℚ⁺, relatifs additifs seulement. fctlec en 9e : lecture de
     graphiques seulement (« reconnaître une fonction » en 10e, 01.12). Même grille : N1 une lecture ou un classement direct,
     N2 deux étapes, N3 plusieurs étapes, énoncé à comprendre, papier-crayon. */
  const ENS = ["\\(\\mathbb{N}\\) (entiers naturels)", "\\(\\mathbb{Z}\\) (entiers relatifs)", "\\(\\mathbb{Q}\\) (rationnels)"], ENN = ["\\mathbb{N}", "\\mathbb{Z}", "\\mathbb{Q}"];
  const periode9 = () => { const b = pk([3, 9]), a = R.int(b + 1, 4 * b); if (a % b === 0 || gcd9(a, b) > 1 && b === 9 && a % 3 === 0) return null; const e = Math.floor(a / b), c = Math.floor((a / b - e) * 10 + 1e-9); if (c < 2 || String(a).includes(String(c))) return null;
    return V("periode9", "On écrit " + M(F(a, b)) + " en écriture décimale. Quel chiffre se répète sans fin après la virgule ?", c,
      M(a + " : " + b + " = " + e) + " reste " + M(a - e * b) + " ; puis chaque étape redonne le même reste : " + M(F(a, b) + " = " + e + "{,}" + String(c).repeat(3) + "\\ldots") + " : le chiffre " + M(c) + " se répète.",
      [GS("Partie entière de " + M(a + " : " + b) + " ?", e, M(e) + ", reste " + M(a - e * b) + "."), GS("Chiffre qui se répète ?", c, M(c) + ".")],
      [TR(e, "C'est la partie entière ; on demande le chiffre qui se répète après la virgule."), TR(a - e * b, "C'est le reste ; continue la division : " + (a - e * b) + "0 : " + b + ".")]); };
  const CALC = { neg: () => { const a = R.int(3, 15), b = a + R.int(2, 12); return [a + " - " + b, a - b]; }, fint: () => { const b = pk([3, 4, 5, 6]), m = R.int(1, 3), a = R.int(1, m * b - 1); if (a % b === 0) return null; return [F(a, b) + " + " + F(m * b - a, b), m]; },
    fnon: () => { const b = pk([3, 4, 6, 8]), a = R.int(1, 2 * b), c = R.int(1, b); if ((a + c) % b === 0 || a % b === 0 || c % b === 0) return null; return [F(a, b) + " + " + F(c, b), (a + c) / b]; },
    dint: () => { const [x, k] = pk([[2.5, 4], [1.25, 8], [0.4, 5], [0.2, 15], [7.5, 2], [0.75, 4]]); return [D(x) + " \\cdot " + k, r6(x * k)]; },
    dnon: () => { const [x, k] = pk([[7, 4], [9, 2], [13, 5], [11, 8], [5, 4]]); return [x + " : " + k, x / k]; },
    dsum: () => { const x = r6(R.int(1, 9) / 10 + R.int(0, 3)), y = r6(R.int(1, 5) - x); if (y <= 0) return null; return [D(x) + " + " + D(y), r6(x + y)]; },
    dneg: () => { const x = pk([2.5, 1.5, 3.5, 0.5]), y = pk([6, 8, 10]); return [D(x) + " - " + y, r6(x - y)]; } };
  const compteCalc = () => { const Z = R.rand() < 0.5, L = []; for (const k of shf(Object.keys(CALC)).slice(0, 6)) { const c = CALC[k](); if (!c) return null; L.push(c); }
    const ok = L.filter(([, v]) => Number.isInteger(r6(v)) && (Z || v >= 0)), c = ok.length; if (c < 2 || c > 4) return null; const ints = L.filter(([, v]) => Number.isInteger(r6(v))).length;
    return V("compte-calculs", "Voici six calculs : " + L.map(([t]) => M(t)).join(" ; ") + ". Combien d'entre eux ont pour résultat un nombre de " + M(Z ? "\\mathbb{Z}" : "\\mathbb{N}") + " ?", c,
      "Résultats : " + L.map(([t, v]) => M(t + " = " + (Number.isInteger(r6(v)) ? v : Number.isInteger(r6(v * 100)) ? D(v) : D(Math.floor(v)) + "{,}" + String(Math.floor((v - Math.floor(v)) * 10 + 1e-9)).repeat(3) + "\\ldots"))).join(" ; ") + ". Dans " + M(Z ? "\\mathbb{Z}" : "\\mathbb{N}") + " : " + M(c) + ".",
      [GS("Combien de ces résultats sont des entiers (positifs ou négatifs) ?", ints, ints + "."), GS("Combien sont dans " + M(Z ? "\\mathbb{Z}" : "\\mathbb{N}") + " ?", c, M(c) + (Z ? "." : " : les entiers négatifs ne sont pas dans ℕ."))],
      [TR(6 - c, "Tu as compté les autres."), Z ? TR(L.filter(([, v]) => Number.isInteger(r6(v)) && v >= 0).length, "Un entier négatif est aussi dans ℤ.") : TR(ints, "Les entiers négatifs ne sont pas dans ℕ."), TR(L.filter(([t]) => !/frac|:/.test(t) && !/\{,\}/.test(t)).length, "Calcule chaque résultat : une fraction ou un décimal peut donner un entier.")]); };
  const STAB = [["La somme de deux entiers naturels est toujours un entier naturel.", 1, ""], ["La différence de deux entiers naturels est toujours un entier naturel.", 0, "3 − 5 = −2"],
    ["Le quotient de deux entiers naturels (non nuls) est toujours un entier naturel.", 0, "7 : 2 = 3,5"], ["Le quotient de deux entiers naturels (non nuls) est toujours un nombre rationnel.", 1, ""],
    ["Le quotient de deux nombres décimaux (non nuls) est toujours un nombre décimal.", 0, "1 : 3 = 0,333…"], ["Le produit de deux nombres décimaux est toujours un nombre décimal.", 1, ""], ["La somme de deux fractions qui ne sont pas des entiers n'est jamais un entier.", 0, "1/3 + 2/3 = 1"],
    ["Un entier relatif est toujours plus grand qu'un nombre qui n'est pas entier.", 0, "−4 < 0,5"]];
  const stabilite = () => { const S = shf(STAB).slice(0, 4), c = S.filter((x) => x[1]).length; if (c < 2 || c > 3) return null;
    return V("stabilite", "Combien de ces affirmations sont vraies ? Pour chaque affirmation fausse, cherche un contre-exemple. « " + S.map((x) => x[0]).join(" » ; « ") + " »", c,
      M(c) + " vraie" + (c > 1 ? "s" : "") + ". Fausses : " + S.filter((x) => !x[1]).map((x) => "« " + x[0] + " » (contre-exemple : " + x[2] + ")").join(" ; ") + ".",
      [GS("Combien d'affirmations as-tu réfutées par un contre-exemple ?", 4 - c, S.filter((x) => !x[1]).map((x) => x[2]).join(" ; ") + "."), GS("Combien sont vraies ?", c, M(c) + ".")],
      [TR(4 - c, "Tu as compté les fausses."), TR(4, "Pas toutes : cherche un contre-exemple (par exemple 3 − 5, 7 : 2 ou 1 : 3).")]); };
  add("ensco", 1, [old("ensco", 1, ["plus-petit"]), old("ensco", 1, ["compte-N"]), old("ensco", 1, ["compte-ZnonN"]), old("ensco", 2, ["plus-petit-frac"])]);
  add("ensco", 2, [old("ensco", 2, ["vrai-faux"]), rt(periode9), old("ensco", 3, ["QnonZ"]), old("ensco", 2, ["plus-petit-frac"]), old("ensco", 3, ["inclusions"])]);
  const perFrac = () => { const e = R.int(1, 7), b = pk([3, 9]), c = b === 3 ? pk([3, 6]) : R.int(1, 8), n = b === 3 ? c / 3 : c, N = e * b + n; if (b === 9 && c % 3 === 0) return null;
    return V("periodique-fraction", "Le nombre " + M(e + "{,}\\overline{" + c + "}") + " (" + M(e + "{,}" + String(c).repeat(3) + "\\ldots") + ") est rationnel : écris-le sous la forme d'une fraction " + M("\\frac{a}{" + b + "}") + ". Que vaut " + M("a") + " ?", N,
      M("0{,}\\overline{" + c + "} = " + F(n, b)) + (b === 3 ? " (car " + M("0{,}\\overline{3} = \\frac{1}{3}") + ")" : " (neuvièmes : " + M("0{,}\\overline{1} = \\frac{1}{9}") + ")") + " ; " + M(e + " = " + F(e * b, b)) + " ; " + M(e + "{,}\\overline{" + c + "} = " + F(e * b, b) + " + " + F(n, b) + " = " + F(N, b)) + ".",
      [GS("Partie après la virgule : " + M("0{,}\\overline{" + c + "} = \\frac{?}{" + b + "}") + " ?", n, M(F(n, b)) + "."), GS("Partie entière : " + M(e + " = \\frac{?}{" + b + "}") + " ?", e * b, M(F(e * b, b)) + "."), GS(M("a") + " = ?", N, M(e * b + " + " + n + " = " + N) + ".")],
      [TR(e * 10 + c, "Ce n'est pas une fraction décimale : la période s'écrit en " + (b === 3 ? "tiers" : "neuvièmes") + "."), TR(e + n, "Tu as ajouté la partie entière telle quelle au numérateur : écris-la d'abord avec le même dénominateur."), TR(n, "N'oublie pas la partie entière.")]); };
    T9.ensco = [["Plus petit ensemble (ℕ, ℤ, ℚ)", ["plus-petit", "plus-petit-frac"]], ["Appartenance à un ensemble, compter les éléments", ["compte-N", "compte-ZnonN", "vrai-faux", "QnonZ", "compte-calculs"]], ["Décimaux et périodiques (tiers, neuvièmes)", ["periode9", "periodique-fraction"]], ["Inclusions entre ensembles, propriétés", ["inclusions", "stabilite"]]];
  C9.ensco = ["ℕ, ℤ, ℚ : plus petit ensemble, compter", "Appartenance, nombres non décimaux, tiers et neuvièmes, inclusions", "Calculer puis classer, propriétés et contre-exemples, périodique en fraction"];

  // --- fctlec (9e) : lecture de graphiques ---
  const CG9 = [{ nom: "la distance (en km) entre une randonneuse et son point de départ, en fonction du temps (en heures)", ul: "heures", us: "heure", uy: "km", N: [6, 8], z: 1, tot: "Elle marche sur un même sentier : elle s'éloigne, fait des pauses, revient. Quelle distance (en km) a-t-elle parcourue en tout ?" },
    { nom: "le volume d'eau (en m³) dans une citerne, en fonction du temps (en jours)", ul: "jours", us: "jour", uy: "m³", N: [8, 10], z: 0, tot: "Quel volume d'eau (en m³) a été ajouté en tout pendant les périodes de remplissage ?" },
    { nom: "la température extérieure (en °C) pendant une journée de printemps, en fonction du nombre d'heures écoulées depuis 5 h", ul: "heures", us: "heure", uy: "°C", N: [7, 9], z: 0 }];
  const prof9g = (C) => { for (let t = 0; t < 60; t++) { const N = R.int(C.N[0], C.N[1]), y = [C.z ? 0 : R.int(2, 6)]; for (let i = 1; i <= N; i++) y.push(Math.max(0, Math.min(12, y[i - 1] + pk([-3, -2, -1, 0, 1, 2, 3, 2])))); const d = y.slice(1).map((v, i) => v - y[i]), mx = Math.max(...y);
      if (d.filter((v) => v > 0).length < 2 || !d.some((v) => v < 0) || !d.some((v) => v === 0) || y.filter((v) => v === mx).length !== 1) continue; return y; } return null; };
  const plot9 = (y, C) => { const N = y.length - 1, f = (x) => { const i = Math.min(Math.floor(x), N - 1); return y[i] + (y[i + 1] - y[i]) * (x - i); }, hi = Math.max(...y) + 1; return FIG.plot([{ f, from: 0, to: N }], [], { xr: [-1, N], yr: [-1, hi], numbers: true, squash: Math.min(1, (230 / 300) * (N / hi)), label: C.nom }); };
  const avec9 = (f, ok) => () => { const C = pk(CG9.filter((c) => !ok || ok(c))), y = prof9g(C); return y ? f(C, y, plot9(y, C)) : null; };
  const dur9 = (C, t) => M(t) + " " + (t > 1 ? C.ul : C.us);
  const quandVal = avec9((C, y, fig) => { const c = y.map((v, i) => [v, i]).filter(([v, i]) => i > 1 && v !== y[0] && y.indexOf(v) === i && v !== i && y[i - 1] !== v); if (!c.length) return null; const [v, t] = pk(c);
    return V("quand-valeur", "Le graphique représente " + C.nom + ". Au bout de combien de " + C.ul + " la valeur atteint-elle " + M(v) + " " + C.uy + " pour la première fois ?", t,
      "On part de " + M(v) + " sur l'axe VERTICAL, on avance horizontalement jusqu'au premier point du graphique à cette hauteur, puis on lit sur l'axe horizontal : " + dur9(C, t) + ".",
      [GS("Sur quel axe repère-t-on " + M(v) + " " + C.uy + " ? Tape 1 pour l'axe horizontal, 2 pour l'axe vertical.", 2, "C'est une valeur : axe vertical."), GS("Premier moment (en " + C.ul + ") ?", t, dur9(C, t) + ".")],
      [TR(y[v] != null ? y[v] : NaN, "Tu as lu à l'envers : " + v + " " + C.uy + " se repère sur l'axe vertical."), TR(y.lastIndexOf(v) !== t ? y.lastIndexOf(v) : NaN, "C'est une autre fois ; on demande la PREMIÈRE.")], { fig }); });
  const totalVar = avec9((C, y, fig) => { const d = y.slice(1).map((v, i) => v - y[i]), up = d.filter((v) => v > 0).reduce((s, v) => s + v, 0), dn = -d.filter((v) => v < 0).reduce((s, v) => s + v, 0), v = C.z ? up + dn : up; if (v === Math.max(...y) || v === Math.max(...y) - Math.min(...y)) return null;
    return V("variation-totale", "Le graphique représente " + C.nom + ". " + C.tot, v,
      "On additionne " + (C.z ? "toutes les montées et toutes les descentes : " + M(up + " + " + dn + " = " + v) + " " + C.uy + " (aller " + M(up) + ", retours " + M(dn) + ")." : "toutes les hausses : " + d.filter((x) => x > 0).join(" + ") + " = " + M(v) + " " + C.uy + "."),
      C.z ? [GS("Total des montées (km parcourus en s'éloignant) ?", up, M(up) + "."), GS("Total des descentes (km parcourus en revenant) ?", dn, M(dn) + "."), GS("Distance parcourue ?", v, M(v) + " km.")] : [GS("Combien de périodes de remplissage (le graphique monte) ?", d.filter((x) => x > 0).length, d.filter((x) => x > 0).length + "."), GS("Volume ajouté en tout ?", v, d.filter((x) => x > 0).join(" + ") + " = " + v + ".")],
      [TR(Math.max(...y), "C'est la plus grande valeur ; additionne " + (C.z ? "tous les déplacements." : "toutes les hausses.")), TR(y[y.length - 1] - y[0], "C'est la variation entre le début et la fin ; " + (C.z ? "elle a aussi marché en revenant." : "il y a eu aussi des baisses entre-temps.")), TR(C.z ? up : up - dn, C.z ? "Elle a aussi marché en revenant : ajoute les descentes." : "On ne retire pas les baisses : on demande ce qui a été ajouté.")], { fig }); }, (c) => !!c.tot);
  const coefInv9 = () => { const [u, pu, obj] = pk([["kg", [2.5, 3.5, 1.5], "de pommes"], ["kg", [1.5, 2.5], "de farine"], ["m", [3, 4, 2.5], "de tissu"]]), p = pk(pu), x = pk([2, 4]), yv = r6(p * x), Z = r6(p * R.int(5, 12) + (R.rand() < 0.4 ? p / 2 : 0)), v = r6(Z / p); if (!Number.isInteger(yv)) return null;
    const fig = FIG.plot([{ f: (t) => p * t, from: 0, to: 5 }], [[x, yv, ""]], { xr: [-1, 5], yr: [-1, Math.ceil(p * 5) + 1], numbers: true, step: 1, squash: Math.min(1, 6 / (p * 5 + 1)), label: "prix en fonction de la quantité" });
    return V("coef-inverse", "Le graphique donne le prix (en CHF) " + obj.replace(/^de /, "des ").replace("des farine", "de la farine").replace("des tissu", "du tissu") + " en fonction de la quantité (en " + u + ") : c'est une situation de proportionnalité. Lis les coordonnées du point marqué. Avec " + M(D(Z)) + " CHF, quelle quantité " + obj + " peut-on acheter (en " + u + ") ?", v,
      "Le point marqué : " + M(x) + " " + u + " coûtent " + M(D(yv)) + " CHF ; prix de 1 " + u + " : " + M(D(yv) + " : " + x + " = " + D(p)) + " CHF. Quantité : " + M(D(Z) + " : " + D(p) + " = " + D(v)) + " " + u + ".",
      [GS("Quantité au point marqué (en " + u + ") ?", x, M(x) + "."), GS("Prix au point marqué (CHF) ?", yv, M(D(yv)) + "."), GS("Prix de 1 " + u + " ?", p, M(D(p)) + " CHF."), GS("Quantité pour " + Dt(Z) + " CHF ?", v, M(D(v)) + " " + u + ".")],
      [TR(r6(Z * p), "On cherche une quantité : on DIVISE la somme par le prix unitaire."), TR(r6(Z / yv), "Ce prix est celui de " + x + " " + u + ", pas de 1 " + u + "."), TR(r6(Z / yv * x * x), "Calcule d'abord le prix de 1 " + u + ".")], { fig }); };
  const tarifLu = () => { const [nom, u, b0, a0, qq] = pk([["d'une course de taxi (en CHF) selon la distance (en km)", "km", [4, 5, 6, 8], [2, 3], "une course de"], ["de la location d'un vélo électrique (en CHF) selon la durée (en heures)", "h", [6, 8, 10], [2, 3, 4], "une location de"], ["d'un mois de fitness (en CHF) selon le nombre de séances", "séances", [10, 15, 20], [3, 5], "un mois avec"]]), b = pk(b0), a = pk(a0), xr = 4, d = pk([12, 15, 18, 20, 25]), v = b + a * d;
    const fig = FIG.plot([{ f: (t) => b + a * t, from: 0, to: 6 }], [], { xr: [-1, 6], yr: [-1, b + 6 * a + 2], numbers: true, step: b + 6 * a > 24 ? 5 : 2, squash: 0.7, label: "prix " + nom });
    return V("tarif-lu", "Le graphique donne le prix " + nom + ". Lis le prix pour 0 " + u + " (le montant fixe) et le prix pour " + M(xr) + " " + u + ". Combien coûte " + qq + " " + M(d) + " " + u + " (hors du graphique) ?", v,
      "Pour 0 : " + M(b) + " CHF (montant fixe) ; pour " + xr + " : " + M(b + a * xr) + " CHF. Chaque " + (u === "séances" ? "séance" : u) + " coûte " + M("(" + (b + a * xr) + " - " + b + ") : " + xr + " = " + a) + " CHF. Pour " + d + " : " + M(b + " + " + d + " \\cdot " + a + " = " + v) + " CHF.",
      [GS("Prix pour 0 " + u + " (CHF) ?", b, M(b) + "."), GS("Prix pour " + xr + " " + u + " (CHF) ?", b + a * xr, M(b + a * xr) + "."), GS("Prix de chaque " + (u === "séances" ? "séance" : u) + " en plus (CHF) ?", a, M(a) + "."), GS("Prix pour " + d + " " + u + " ?", v, M(v) + " CHF.")],
      [TR(r6((b + a * xr) / xr * d), "Ce n'est pas proportionnel : le montant fixe ne se paie qu'une fois."), TR(a * d, "N'oublie pas le montant fixe de " + b + " CHF."), TR(b + (b + a * xr) * d, "Le prix pour " + xr + " " + u + " contient déjà le montant fixe.")], { fig }); };
  const v2 = (q) => q.spec && q.spec.value > 1;
  add("fctlec", 1, [old("fctlec", 1, ["lire-image"], null, v2), old("fctlec", 1, ["lire-max"]), old("fctlec", 1, ["duree-hausse"])]);
  add("fctlec", 2, [old("fctlec", 2, ["difference"], null, v2), rt(quandVal), old("fctlec", 3, ["coef-graphe"])]);
  add("fctlec", 3, [old("fctlec", 3, ["taux-moyen"]), rt(totalVar), rt(coefInv9), rt(tarifLu)]);
  T9.fctlec = [["Lire depuis l'axe horizontal : valeur, maximum, durée", ["lire-image", "lire-max", "duree-hausse", "quand-valeur"]], ["Comparer deux valeurs lues depuis l'axe horizontal (écart, variation)", ["difference", "taux-moyen", "variation-totale"]], ["Graphique d'un prix : calculer à partir de points lus", ["coef-graphe", "coef-inverse", "tarif-lu"]]];
  C9.fctlec = ["Lire une valeur, un maximum, une durée", "Lecture inverse, écarts, prix proportionnel", "Variation moyenne ou totale, prix lus puis calculés"];

  // ===================== 11.12 matin (/contenu N3 c) : litelab et decprob de 9e (N3 durci) =====================
  /* litelab : élaborer sans réduire (réduction en 10e) ; « age » (hors programme de 9e, HORS_CO) sorti du N3 ; formes légères
     (pavé, prix) au N1–N2. decprob : problèmes à plusieurs étapes, inverses ou à interpréter ; addition et cinéma au N2. */
  const QX9 = (ctx, q, e, sol, g, tr) => ({ q, spec: { kind: "expr", expr: e }, sol, guide: g, traps: (tr || []).filter((t) => { try { return !Expr.equivalent(Expr.parse(t.e), Expr.parse(e)); } catch (er) { return false; } }), ctx, co: [9] });
  const GX9 = (ask, e, sol) => ({ ask, spec: { kind: "expr", expr: e }, sol });
  const paveTot = () => { const k = R.int(2, 6), m = R.int(2, 9); if (m === k) return null; const e = "2*(x*(x+" + k + ")+" + m + "*x+" + m + "*(x+" + k + "))";
    return QX9("pave-total", "Un pavé droit a pour dimensions " + M("x") + ", " + M("x + " + k) + " et " + M(m) + " (en cm). Écris l'aire totale de ses six faces (tu peux laisser les parenthèses).", e,
      "Trois paires de faces égales : " + M("x(x + " + k + ")") + ", " + M(m + "x") + " et " + M(m + "(x + " + k + ")") + ". Aire totale : " + M("A = 2(x(x + " + k + ") + " + m + "x + " + m + "(x + " + k + "))") + " cm².",
      [GX9("Aire de la face de dimensions " + M("x") + " et " + M("x + " + k) + " ?", "x*(x+" + k + ")", M("x(x + " + k + ")") + "."), GX9("Somme des aires de trois faces différentes ?", "x*(x+" + k + ")+" + m + "*x+" + m + "*(x+" + k + ")", M("x(x + " + k + ") + " + m + "x + " + m + "(x + " + k + ")") + "."), GX9("Aire totale (six faces) ?", e, "Chaque face a sa face opposée : on multiplie par 2.")],
      [{ e: m + "*x*(x+" + k + ")", m: "Ça, c'est le volume ; on demande l'aire des six faces." }, { e: "x*(x+" + k + ")+" + m + "*x+" + m + "*(x+" + k + ")", m: "Il y a six faces : chaque face a une face opposée identique (× 2)." }, { e: "6*x*(x+" + k + ")", m: "Les six faces ne sont pas toutes pareilles : il y en a trois sortes." }]); };
  const allee = () => { const k = R.int(2, 8), w = pk([1, 2]), e = "(x+" + 2 * w + ")*(x+" + (k + 2 * w) + ")-x*(x+" + k + ")";
    return QX9("allee", "Un jardin rectangulaire mesure " + M("x") + " m sur " + M("x + " + k) + " m. On l'entoure d'une allée de " + M(w) + " m de large, tout autour, à l'extérieur. Écris l'aire de l'allée (tu peux laisser les parenthèses).", e,
      "Grand rectangle (jardin et allée) : " + M("(x + " + 2 * w + ")(x + " + (k + 2 * w) + ")") + " (l'allée ajoute " + w + " m de chaque côté) ; on enlève le jardin : " + M("(x + " + 2 * w + ")(x + " + (k + 2 * w) + ") - x(x + " + k + ")") + " m².",
      [GX9("Largeur du grand rectangle (jardin et allée) ?", "x+" + 2 * w, M("x + " + w + " + " + w + " = x + " + 2 * w) + "."), GX9("Aire du grand rectangle ?", "(x+" + 2 * w + ")*(x+" + (k + 2 * w) + ")", M("(x + " + 2 * w + ")(x + " + (k + 2 * w) + ")") + "."), GX9("Aire de l'allée ?", e, "On enlève l'aire du jardin " + M("x(x + " + k + ")") + ".")],
      [{ e: "(x+" + w + ")*(x+" + (k + w) + ")-x*(x+" + k + ")", m: "L'allée est des DEUX côtés : chaque dimension augmente de " + 2 * w + " m." }, { e: "(x+" + 2 * w + ")*(x+" + (k + 2 * w) + ")", m: "C'est l'aire du grand rectangle ; enlève le jardin." }, { e: w + "*2*(x+x+" + k + ")", m: "Les quatre coins de l'allée manquent dans ce calcul." }]); };
  const progLit = () => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 5); if (c === b) return null; const e = b + "*(x+" + a + ")-" + c + "*x";
    return QX9("programme-expr", "Programme de calcul : choisis un nombre " + M("x") + " ; ajoute-lui " + M(a) + " ; multiplie le résultat par " + M(b) + " ; enlève enfin " + M(c) + " fois le nombre de départ. Écris le résultat avec " + M("x") + " (tu peux laisser les parenthèses).", e,
      M("x \\to x + " + a + " \\to " + b + "(x + " + a + ")") + " ; résultat : " + M(b + "(x + " + a + ") - " + c + "x") + ".",
      [GX9("Après « ajoute " + a + " » ?", "x+" + a, M("x + " + a) + "."), GX9("Après « multiplie par " + b + " » ?", b + "*(x+" + a + ")", M(b + "(x + " + a + ")") + " : toute la somme est multipliée."), GX9("Résultat ?", e, M(b + "(x + " + a + ") - " + c + "x") + ".")],
      [{ e: b + "*x+" + a + "-" + c + "*x", m: "Il faut des parenthèses : c'est le résultat " + M("x + " + a) + " qui est multiplié par " + b + "." }, { e: b + "*(x+" + a + ")-" + c, m: "On enlève " + c + " FOIS le nombre de départ : " + M(c + "x") + "." }, { e: b + "*(x+" + a + "-" + c + "*x)", m: "On enlève " + M(c + "x") + " APRÈS avoir multiplié par " + b + "." }]); };
  const sortie = () => { const [lieu, A, E] = pk([["au zoo", "adulte", "enfant"], ["au musée", "adulte", "étudiant"], ["à la patinoire", "adulte", "enfant"], ["au cinéma", "adulte", "enfant"]]), d = R.int(3, 9), na = R.int(2, 3), ne = R.int(2, 4), f = pk([0, 0, 5, 10]); if (na === ne) return null;
    const e = na + "*a+" + ne + "*(a-" + d + ")" + (f ? "-" + f : "");
    return QX9("sortie", "Une entrée " + A + " " + lieu + " coûte " + M("a") + " CHF ; une entrée " + E + " coûte " + M(d) + " CHF de moins. Une famille achète " + M(na) + " entrées " + A + " et " + M(ne) + " entrées " + E + (f ? ", avec un bon de réduction de " + M(f) + " CHF" : "") + ". Écris le prix total (tu peux laisser les parenthèses).", e,
      "Entrée " + E + " : " + M("a - " + d) + " ; total : " + M(na + "a + " + ne + "(a - " + d + ")" + (f ? " - " + f : "")) + " CHF.",
      [GX9("Prix d'une entrée " + E + " ?", "a-" + d, M("a - " + d) + "."), GX9("Prix des " + ne + " entrées " + E + " ?", ne + "*(a-" + d + ")", M(ne + "(a - " + d + ")") + "."), GX9("Prix total ?", e, M(na + "a + " + ne + "(a - " + d + ")" + (f ? " - " + f : "")) + ".")],
      [{ e: na + "*a+" + ne + "*a-" + d + (f ? "-" + f : ""), m: "Chaque entrée " + E + " coûte " + d + " CHF de moins : la réduction compte " + ne + " fois (parenthèses)." }, { e: (na + ne) + "*a" + (f ? "-" + f : ""), m: "Les entrées " + E + " sont moins chères." }, { e: na + "*a+" + ne + "*(a+" + d + ")" + (f ? "-" + f : ""), m: "« " + d + " CHF de moins » : on soustrait." }]); };
  more("litelab", 2, old("litelab", 3, ["pave"])); T9.litelab[2][1] = T9.litelab[2][1].filter((c) => c !== "age");
  tech("litelab", 1, "pave-total", "allee"); tech("litelab", 0, "programme-expr"); tech("litelab", 2, "sortie");
  C9.litelab = ["Traduire une phrase, aire d'un rectangle, prix, compléter une suite", "Nombres consécutifs, pavé, figures découpées, suites", "Aire totale d'un pavé, allée autour d'un jardin, programme de calcul, prix d'une sortie (épreuve)"];
  const carte = () => { const [lieu, obj] = pk([["À la piscine", "entrée"], ["Au téléski", "montée"], ["À la salle d'escalade", "entrée"], ["Au bus urbain", "course"]]), e = pk([3.5, 6.5, 7, 7.5, 8.5, 9]), n = pk([10, 12, 20, 6]), s = pk([0.4, 0.6, 0.75, 0.8, 1.05, 1.25, 0.95]), p = r6(e - s), C = r6(n * p); if (!cts(C) || p <= 0) return null;
    return V("carte", lieu + ", une " + obj + " coûte " + M(Dc(e)) + " CHF. Une carte de " + M(n) + " " + obj + "s coûte " + M(Dc(C)) + " CHF. Combien économise-t-on par " + obj + " avec la carte (en CHF) ?", s,
      "Prix d'une " + obj + " avec la carte : " + M(Dc(C) + " : " + n + " = " + Dc(p)) + " CHF ; économie : " + M(Dc(e) + " - " + Dc(p) + " = " + Dc(s)) + " CHF.",
      [GS("Prix d'une " + obj + " avec la carte (CHF) ?", p, M(Dc(C) + " : " + n + " = " + Dc(p)) + "."), GS("Économie par " + obj + " ?", s, M(Dc(s)) + " CHF.")],
      [TR(r6(n * e - C), "C'est l'économie sur les " + n + " " + obj + "s ; on la demande pour une seule."), TR(p, "C'est le prix d'une " + obj + " avec la carte ; on demande l'économie."), TR(r6(C - e), "Compare le prix d'UNE " + obj + " avec et sans carte.")]); };
  const plein = () => { const c = pk([4.8, 5.6, 6.4, 7.2, 8]), P = pk([1.85, 1.92, 1.78, 1.95, 1.88]), d = pk([150, 250, 350, 450, 125, 375]), L = r6(c * d / 100), v = r6(L * P); if (!cts(v) || !cts(L)) return null;
    return V("plein", "Une voiture consomme " + M(D(c)) + " L d'essence aux 100 km. L'essence coûte " + M(Dc(P)) + " CHF le litre. Combien coûte l'essence pour un trajet de " + M(d) + " km (en CHF) ?", v,
      "Litres : " + M(D(c) + " \\cdot " + D(d / 100) + " = " + D(L)) + " L (" + d + " km = " + D(d / 100) + " fois 100 km) ; prix : " + M(D(L) + " \\cdot " + Dc(P) + " = " + Dc(v)) + " CHF.",
      [GS("Combien de fois 100 km dans " + d + " km ?", r6(d / 100), M(D(d / 100)) + "."), GS("Litres consommés ?", L, M(D(c) + " \\cdot " + D(d / 100) + " = " + D(L)) + "."), GS("Prix (CHF) ?", v, M(Dc(v)) + ".")],
      [TR(r6(c * P), "C'est le prix pour 100 km ; le trajet fait " + d + " km."), TR(r6(c * d * P), "La consommation est donnée pour 100 km, pas pour 1 km."), TR(L, "Ce sont les litres ; on demande le prix.")]); };
  const renduInv = () => { const [o, u, ns, ps] = pk([["pommes", "kg", [1.5, 2, 2.5, 3], [2.9, 3.4, 4.2]], ["cerises", "kg", [0.5, 1.5, 1.2], [9.6, 12.8, 11.5]], ["fromage", "kg", [0.4, 0.5, 0.6], [18.5, 22, 24.5]], ["tomates", "kg", [1.5, 2, 2.5], [4.6, 5.6, 3.8]]]), n = pk(ns), p = pk(ps), b = pk([2.8, 3.5, 4.2, 1.9]), t = r6(n * p + b), B = t < 18 ? 20 : t < 45 ? 50 : 100, r = r6(B - t); if (!cts(n * p) || r < 1) return null;
    return V("rendu-inverse", "Au marché, Mia achète " + M(D(n)) + " " + u + " de " + o + " et une miche de pain à " + M(Dc(b)) + " CHF. Elle paie avec un billet de " + M(B) + " CHF et on lui rend " + M(Dc(r)) + " CHF. Quel est le prix d'un " + u + " de " + o + " (en CHF) ?", p,
      "Dépense : " + M(B + " - " + Dc(r) + " = " + Dc(t)) + " CHF ; " + o + " : " + M(Dc(t) + " - " + Dc(b) + " = " + Dc(r6(n * p))) + " CHF ; prix au " + u + " : " + M(Dc(r6(n * p)) + " : " + D(n) + " = " + Dc(p)) + " CHF.",
      [GS("Combien a-t-elle dépensé (CHF) ?", t, M(B + " - " + Dc(r) + " = " + Dc(t)) + "."), GS("Prix des " + o + " (CHF) ?", r6(n * p), M(Dc(t) + " - " + Dc(b) + " = " + Dc(r6(n * p))) + "."), GS("Prix d'un " + u + " ?", p, M(Dc(p)) + " CHF.")],
      [TR(r6(n * p), "C'est le prix des " + D(n).replace("{,}", ",") + " " + u + " ; divise par la quantité."), TR(r6((B - r) / n), "Retire d'abord le prix du pain."), TR(r6((B - r - b) * n), "Pour trouver le prix d'un " + u + ", on DIVISE par la quantité.")]); };
  const epargne = () => { const [qui, obj, il] = pk([["Noé", "un vélo", "il"], ["Lina", "une trottinette", "elle"], ["Sam", "une console de jeu", "il"], ["Inès", "un appareil photo", "elle"]]), s = r6(R.int(10, 90) + pk([0, 0.5, 0.4, 0.75])), w = pk([12.5, 15, 7.5, 9.5, 17.5, 20]), P = pk([189, 215, 249, 279, 320, 159]), x = (P - s) / w, v = Math.ceil(x - 1e-9); if (Number.isInteger(r6(x)) || v < 6 || v > 30) return null;
    return V("epargne", qui + " a déjà " + M(Dc(s)) + " CHF dans sa tirelire. " + (il === "il" ? "Il" : "Elle") + " met de côté " + M(Dc(w)) + " CHF chaque semaine. Au bout de combien de semaines au minimum pourra-t-" + il + " s'offrir " + obj + " à " + M(P) + " CHF ?", v,
      "Il manque " + M(P + " - " + Dc(s) + " = " + Dc(r6(P - s))) + " CHF ; " + M(Dc(r6(P - s)) + " : " + Dc(w) + " \\approx " + D(Math.round(x * 100) / 100)) + " : " + M(v - 1) + " semaines ne suffisent pas, il en faut " + M(v) + ".",
      [GS("Combien manque-t-il (CHF) ?", r6(P - s), M(Dc(r6(P - s))) + "."), GS("Après " + (v - 1) + " semaines, combien a-t-" + il + " mis de côté en plus (CHF) ?", r6((v - 1) * w), M((v - 1) + " \\cdot " + Dc(w) + " = " + Dc(r6((v - 1) * w))) + " : pas encore assez."), GS("Nombre de semaines (au minimum, un nombre entier) ?", v, M(Dc(r6(P - s)) + " : " + Dc(w)) + " ≈ " + Dt(Math.round(x * 100) / 100) + " : on arrondit à l'entier SUPÉRIEUR, " + M(v) + ".")],
      [TR(v - 1, "Après " + (v - 1) + " semaines, il manque encore un peu d'argent : arrondis vers le haut."), TR(Math.ceil(P / w), (il === "il" ? "Il" : "Elle") + " a déjà " + Dt(s) + " CHF : retire-les d'abord."), TR(Math.round(r6(P - s)), "On demande un nombre de semaines.")]); };
  more("decprob", 2, B("decprob", 3, /addition/, "addition"));
  tech("decprob", 1, "carte"); tech("decprob", 2, "plein"); tech("decprob", 3, "rendu-inverse", "epargne");
  C9.decprob = ["Prix, masses et contenances, rendu de monnaie, partage simple", "Bateau chargé, rendu de monnaie, taxi, tours de stade, addition partagée", "Carte d'abonnement, essence d'un trajet, prix retrouvé, épargne, courses (épreuve)"];


  // ===================== 11.12 matin (/contenu N3 c, lot 2) : N1 « données mâchées » (règle de l'enseignant du 11.12) =====================
  /* N1 = données directement utilisables, une seule application de la règle, rien à interpréter (tools/grille_difficulte.md).
     Déplacés du N1 au N2 : ensco plus-petit / compte-N / compte-ZnonN (fractions à simplifier : 72/9) ; decread virgule ;
     decarr arr-piege ; valnum dec (x² − 2x + 3 pour x = 0,5) ; utemps conv à décimales difficiles (4,65 h) filtré ;
     sysgraph (1re) bougies (situation à se représenter). Formes N1 mâchées neuves pour garder ≥ 3 techniques. */
  const NB1 = { nat: () => { const n = R.int(2, 60); return [String(n), 0]; }, neg: () => { const n = R.int(2, 40); return ["-" + n, 1]; }, dec: () => { const v = r6(R.int(11, 99) / 10); return Number.isInteger(v) ? null : [D(v), 2]; },
    decn: () => { const v = r6(R.int(11, 99) / 10); return Number.isInteger(v) ? null : ["-" + D(v), 2]; }, frac: () => { const d = pk([3, 4, 5, 7]), n = R.int(1, 3 * d); return n % d === 0 ? null : [F(n, d), 2]; } };
  const plusPetit1 = () => { const k = pk(["nat", "neg", "neg", "dec", "decn", "frac"]), x = NB1[k](); if (!x) return null; const [t, s] = x, why = ["un entier positif", "un entier négatif", "un nombre qui n'est pas entier"][s];
    return QL("Quel est le plus petit ensemble de nombres qui contient " + M(t) + " ?", [M("\\mathbb{N}"), M("\\mathbb{Z}"), M("\\mathbb{Q}")], s + 1, M(t) + " est " + why + " : " + M(ENN[s]) + ".", "plus-petit-1"); };
  const compte1 = (Z) => () => { const L = []; for (const k of shf(["nat", "nat", "neg", "neg", "dec", "frac", "decn"]).slice(0, 6)) { const x = NB1[k](); if (!x || L.some((y) => y[0] === x[0])) return null; L.push(x); }
    const ok = L.filter(([, s]) => (Z ? s === 1 : s === 0)), c = ok.length; if (c < 2 || c > 4) return null;
    return V(Z ? "compte-neg-1" : "compte-nat-1", "Parmi les nombres " + L.map(([t]) => M(t)).join(" ; ") + ", combien sont " + (Z ? "des entiers négatifs (dans " + M("\\mathbb{Z}") + " mais pas dans " + M("\\mathbb{N}") + ")" : "des entiers naturels (dans " + M("\\mathbb{N}") + ")") + " ?", c,
      "Ce sont " + ok.map(([t]) => M(t)).join(", ") + ", soit " + M(c) + ".", [GS("Combien ?", c, M(c) + ".")], [TR(L.filter(([, s]) => s <= 1).length, Z ? "Les entiers positifs sont aussi dans ℕ : ne les compte pas." : "Les entiers négatifs ne sont pas dans ℕ."), TR(6 - c, "Tu as compté les autres.")]); };
  set("ensco", 1, [plusPetit1, rt(compte1(false)), rt(compte1(true))]);
  more("ensco", 2, old("ensco", 1, ["plus-petit"]), old("ensco", 1, ["compte-N"]), old("ensco", 1, ["compte-ZnonN"]));
  tech("ensco", 0, "plus-petit-1"); tech("ensco", 1, "compte-nat-1", "compte-neg-1");
  // decread : « virgule » (repérer le rang dans un nombre sans virgule) reste au N2–N3
  set("decread", 1, A9.decread[1].filter((f) => f !== virgule));
  // decarr : « arr-piege » au N2–N3 ; N1 mâché de la 3e technique : arrondir un entier à la dizaine ou à la centaine
  const arrDiz1 = () => { const c = pk([10, 100]), n = R.int(120, 9800); if (n % c === 0 || n % c === c / 2) return null; const v = Math.round(n / c) * c;
    return V("dizaine-centaine-1", "Arrondis " + Mi(n) + " à la " + (c === 10 ? "dizaine" : "centaine") + ".", v, "Chiffre " + (c === 10 ? "des unités" : "des dizaines") + " : " + M(Math.floor(n % c / (c / 10))) + (n % c >= c / 2 ? " ≥ 5, on arrondit au-dessus" : " < 5, on garde") + " : " + Mi(v) + ".",
      [GS("Chiffre " + (c === 10 ? "des unités" : "des dizaines") + " de " + Mi(n) + " ?", Math.floor(n % c / (c / 10)), M(Math.floor(n % c / (c / 10))) + (n % c >= c / 2 ? " : 5 ou plus, on monte." : " : moins de 5, on garde.")), GS("Arrondi ?", v, Mi(v) + ".")], [TR(Math.floor(n / c) * c === v ? v + c : Math.floor(n / c) * c, "Regarde le chiffre juste à droite du rang demandé."), TR(Math.round(n / (c * 10)) * c * 10, "Arrondis à la " + (c === 10 ? "dizaine" : "centaine") + ", pas plus loin.")]); };
  set("decarr", 1, A9.decarr[1].filter((f) => f !== piegeArr).concat([rt(arrDiz1)])); tech("decarr", 2, "dizaine-centaine-1");
  // valnum : N1 = une substitution, naturels, de tête
  const valSimple = () => { const [E, f] = pk([["3a + 5", (a) => 3 * a + 5], ["4a - 7", (a) => 4 * a - 7], ["2a + 9", (a) => 2 * a + 9], ["5a - 3", (a) => 5 * a - 3], ["a^2", (a) => a * a], ["10 - a", (a) => 10 - a]]), a = R.int(2, 9), v = f(a); if (v < 2) return null;
    return V("val-simple", "Calcule " + M(E) + " pour " + M("a = " + a) + ".", v, M(E.replace("a^2", a + "^2").replace(/(\d)a/, "$1 \\cdot " + a).replace(/(^|[^\d])a/, "$1" + a) + " = " + v) + ".", [GS("Valeur ?", v, M(v) + ".")], [TR(Number(E.match(/^\d+/) ? E.match(/^\d+/)[0] + a : NaN), "\\(3a\\) veut dire \\(3 \\cdot a\\), pas « 3 suivi de \\(a\\) ».")]); };
  set("valnum", 1, A9.valnum[1].filter((_, i) => i !== 2).concat([valSimple])); tech("valnum", 1, "val-simple");
  // utemps : conversion décimale au N1 seulement si elle se fait de tête (un chiffre après la virgule, au plus 3 h)
  A9.utemps[1][3] = rt(old("utemps", 2, ["conv", "batterie", "gps", "appli"], null, (q) => q.spec && Number.isInteger(r6(q.spec.value / 6)) && q.spec.value <= 180)); more("utemps", 2, old("utemps", 2, ["conv"]));
  // fctlec : N1 avec figure = données sur la figure (titre du graphique), question d'une ligne (enseignant, 11.12)
  const lireImg1 = avec9((C, y, fig) => { const N = y.length - 1, t = R.int(1, N - 1), v = y[t]; if (v < 2) return null;
    return V("lire-image-1", "Valeur (en " + C.uy + ") au bout de " + dur9(C, t) + " ?", v, "On part de " + M(t) + " sur l'axe horizontal, on monte jusqu'au graphique, on lit " + M(v) + " sur l'axe vertical.",
      [GS("Valeur lue ?", v, M(v) + " " + C.uy + ".")], [TR(y[t - 1], "C'est la valeur à " + (t - 1) + "."), TR(y[t + 1], "C'est la valeur à " + (t + 1) + ".")], { fig }); });
  const lireMax1 = avec9((C, y, fig) => { const mx = Math.max(...y), t = y.indexOf(mx); if (t < 2) return null;
    return V("lire-max-1", "Au bout de combien de " + C.ul + " la valeur est-elle la plus grande ?", t, "Le point le plus haut est au-dessus de " + M(t) + " (valeur " + M(mx) + " " + C.uy + ").",
      [GS("Moment (en " + C.ul + ") ?", t, M(t) + ".")], [TR(mx, "C'est la valeur maximale ; on demande QUAND (axe horizontal).")], { fig }); });
  const valMax1 = avec9((C, y, fig) => { const mx = Math.max(...y), t = y.indexOf(mx); if (mx === t) return null;
    return V("valeur-max-1", "Plus grande valeur atteinte (en " + C.uy + ") ?", mx, "Le point le plus haut du graphique est à la hauteur " + M(mx) + ".",
      [GS("Plus grande valeur ?", mx, M(mx) + ".")], [TR(t, "C'est le moment ; on demande la valeur (axe vertical).")], { fig }); });
  set("fctlec", 1, [rt(lireImg1), rt(lireMax1), rt(valMax1)]);
  more("fctlec", 2, old("fctlec", 1, ["duree-hausse"]), old("fctlec", 1, ["lire-image"], null, v2));
  tech("fctlec", 0, "lire-image-1", "lire-max-1", "valeur-max-1");

  // ===================== 11.12 matin (/contenu N3 c, lot 3) : décisions structurelles de l'enseignant (grille, 11.12) =====================
  /* N3 = réponse construite (pas de choix multiple) : calcule-classe (choix ℕ / ℤ / ℚ) passe au N2, remplacé au N3 par
     entiers-entre (nombre construit). Pas à pas du N3 : la 1re étape demande le plan, avant les calculs (PL9). */
  const PL9 = (f, ask, opts, k) => () => { const q = f(); if (!q) return null;
    q.guide = [{ ask: ask + " Tape " + opts.map((o, i) => (i + 1) + " pour « " + o + " »").join(", ") + ".", spec: { kind: "value", value: k }, sol: opts[k - 1] + "." }].concat(q.guide || []); return q; };
  const entEntre = () => { const lo = -r6(R.int(1, 6) + R.int(1, 9) / 10), d = pk([3, 4, 5, 7]), n = R.int(2 * d + 1, 7 * d); if (n % d === 0) return null;
    const a = Math.ceil(lo), b = Math.floor(n / d), v = b - a + 1;
    return V("entiers-entre", "Combien d'entiers relatifs " + M("x") + " vérifient " + M(D(lo) + " < x < " + F(n, d)) + " ?", v,
      M(F(n, d) + " = " + D(Math.round(n / d * 100) / 100) + (Number.isInteger(r6(n / d * 100)) ? "" : "\\ldots")) + " : entiers de " + M(a) + " à " + M(b) + ", soit " + M(b + " - (" + a + ") + 1 = " + v) + " entiers (0 compris).",
      [GS("Plus petit entier plus grand que " + M(D(lo)) + " ?", a, M(a) + "."), GS("Plus grand entier plus petit que " + M(F(n, d)) + " ?", b, M(b) + "."), GS("Combien d'entiers de " + a + " à " + b + " ?", v, M(b + " - (" + a + ") + 1 = " + v) + ".")],
      [TR(v - 1, "N'oublie pas 0 : c'est un entier relatif."), TR(b - a, "De " + a + " à " + b + ", il y a " + v + " entiers (on compte les deux bouts)."), TR(b + 1, "Les entiers négatifs comptent aussi (dans ℤ).")]); };
  tech("ensco", 1, "entiers-entre");
  add("ensco", 3, [PL9(rt(entEntre), "Plan ?", ["compter les entiers d'un bout à l'autre, 0 compris", "soustraire les deux bornes", "compter seulement les entiers positifs"], 1),
    PL9(rt(compteCalc), "Plan ?", ["compter les fractions de l'énoncé", "calculer chaque résultat, puis trier", "compter les signes « − »"], 2),
    PL9(rt(stabilite), "Plan ?", ["croire les affirmations avec « toujours »", "tester un exemple qui marche", "chercher un contre-exemple pour chaque affirmation"], 3),
    PL9(rt(perFrac), "Par quoi commencer ?", ["écrire la partie qui se répète en tiers ou en neuvièmes", "écrire le nombre sur 10 ou sur 100", "arrondir au dixième"], 1)]);
  set("fctlec", 3, [A9.fctlec[3][0],
    PL9(rt(totalVar), "Plan ?", ["valeur finale − valeur initiale", "additionner chaque hausse (et chaque baisse) lue", "lire la plus grande valeur"], 2),
    PL9(rt(coefInv9), "Plan ?", ["prix de 1 unité, puis diviser la somme par ce prix", "multiplier la somme par le prix lu", "lire la réponse sur le graphique"], 1),
    PL9(rt(tarifLu), "Plan ?", ["proportionnalité depuis le point lu", "prolonger le graphique à la règle", "lire le montant fixe et le prix par unité, puis calculer"], 3)]);
  set("litelab", 3, [PL9(rt(paveTot), "Quelle formule ?", ["longueur · largeur · hauteur", "2 · (somme des aires de trois faces différentes)", "6 · aire d'une face"], 2),
    PL9(rt(allee), "Plan ?", ["aire du grand rectangle − aire du jardin", "périmètre du jardin · largeur de l'allée", "aire du jardin + largeur de l'allée"], 1),
    PL9(rt(progLit), "Plan ?", ["remplacer x par un nombre", "réduire avant d'écrire", "écrire chaque étape avec x, dans l'ordre, avec des parenthèses"], 3),
    PL9(rt(sortie), "Quelle inconnue écrire d'abord avec a ?", ["le prix d'une entrée réduite", "le nombre d'entrées", "la réduction totale"], 1),
    () => pk2([suiteAllum, suiteQuelRang, suiteExpr])(), convErr]);
  set("decprob", 3, [B("decprob", 3, /corde/, "corde"), B("decprob", 3, /offrent un cadeau/, "cadeau"), courses,
    PL9(rt(carte), "Plan ?", ["prix total de la carte − prix d'une entrée", "prix d'une unité avec la carte, puis comparer", "nombre d'unités · prix"], 2),
    PL9(rt(plein), "Plan ?", ["litres pour le trajet, puis prix", "consommation · distance · prix du litre", "prix du litre · distance"], 1),
    PL9(rt(renduInv), "Par quoi commencer ?", ["diviser le rendu par la quantité", "la dépense : billet − rendu", "ajouter le pain au rendu"], 2),
    PL9(rt(epargne), "Plan ?", ["prix : épargne par semaine", "arrondir au plus proche", "somme qui manque : épargne par semaine, arrondi vers le haut"], 3)]);

  /* 16.12 (/contenu figures 9e) : figure pour les formes de N1 de géométrie les plus tirées qui n'en avaient pas (grille : au
     N1, tout sur la figure) ; cotes = nombres de l'énoncé, l'inconnue en « ? », jamais la réponse. N2 et N3 inchangés. */
  { const nb = (q) => (String(q.q).replace(/\{,\}/g, ".").match(/\d+(?:\.\d+)?/g) || []).map(Number), L = (v, q) => String(v).replace(".", ",") + (/cm/.test(q.q) ? " cm" : " m"), dg = (a) => (a * Math.PI) / 180,
      iso = (ap0, lc, la, lb) => { /* 18.12 (robot, angtri-1-iva : écrit 62°, dessiné 76°) : angle au sommet dessiné fidèle (l'ancien minimum de 76° faussait la figure) ;
        sous 40°, triangle trop pointu (étiquettes chassées hors de la figure) : dessiné à 40° avec « (pas à l'échelle) ». */
        const fix = ap0 < 40, ap = fix ? 40 : ap0, s = Math.sin(dg(ap / 2)), g = GEO().pt("A", -s, 0, false).pt("B", s, 0, false).pt("C", 0, Math.cos(dg(ap / 2)), false).poly(["A", "B", "C"]).angle("C", "A", "B", lc, { r: ap > 100 ? 12 : 22 /* triangle plat : étiquette du sommet au-dessus de la base */ }).angle("A", "B", "C", la, { r: 26 }).angle("B", "C", "A", lb, { r: 15 });
        if (fix) g.add([s + 0.9, -0.12]).raw((T) => '<text x="' + (T.X([s, 0]) + 92).toFixed(1) + '" y="' + (T.Y([0, 0]) + 2).toFixed(1) + '" class="f-txt" text-anchor="end" font-size="10">(pas à l\'échelle)</text>');
        return g.svg("triangle isocèle"); },
      tri = (q, n) => FIG.triangleFig(L(n[0], q), L(n[1], q)),
      F = { aire1: { "tri-rect": (q, n) => GF.rightTri(n[0], n[1], { la: L(n[0], q), lb: L(n[1], q), names: false }), "tri-hauteur": (q, n) => FIG.triangleFig(L(n[1], q), "h = ?"), erreur: tri,
          "tri-moitie": (q, n) => GEO().pt("A", 0, 0, false).pt("B", n[0], 0, false).pt("C", n[0], n[1], false).pt("D", 0, n[1], false).poly(["A", "B", "C", "D"]).seg("A", "C").side("A", "B", L(n[0], q)).side("B", "C", L(n[1], q)).svg("rectangle et une diagonale") },
        aire2: { "para-hauteur": (q, n) => GF.para(n[1], n[1] * 0.5, { lb: L(n[1], q), lh: "h = ?" }),
          "tri-piege": (q, n) => { const [b, s, h] = n, x = Math.sqrt(s * s - h * h); return x < b ? GEO().pt("A", 0, 0, false).pt("B", b, 0, false).pt("C", x, h, false).pt("H", x, 0, false).poly(["A", "B", "C"]).seg("C", "H", { cls: "f-accent", dash: true }).right("H", "B", "C").side("A", "B", L(b, q)).side("A", "C", L(s, q)).side("C", "H", L(h, q), { inside: true }).svg("triangle et sa hauteur") : null; } },
        angtri: { isocele: (q, n) => iso(n[0], n[0] + "°", "?", ""), sommet: (q, n) => iso(180 - 2 * n[0], "?", n[0] + "°", ""), "rect-aigu": (q, n) => GF.rightTri(4 * Math.tan(dg(n[0])), 4, { angA: n[0] + "°", names: false }) },
        angtype: { droit: (q, n) => GEO().pt("O", 0, 0, false).pt("A", 3, 0, false).pt("B", 0, 3, false).pt("C", 3 * Math.cos(dg(n[0])), 3 * Math.sin(dg(n[0])), false).seg("O", "A").seg("O", "B").seg("O", "C").right("O", "A", "B").angle("O", "A", "C", n[0] + "°", { r: 34 }).angle("O", "C", "B", "?", { r: 52 }).svg("angle droit partagé en deux") },
        volpave: { "pave-hauteur": (q, n) => FIG.box(L(n[1], q), L(n[2], q), "h = ?") },
        perim: { erreur: (q, n) => GF.rect(n[0], n[1], { lw: L(n[0], q), lh: L(n[1], q) }),
          colle: (q, n) => { const g = GEO(); for (let i = 0; i < n[0]; i++) g.pt("a" + i, i, 0, false).pt("b" + i, i + 1, 0, false).pt("c" + i, i + 1, 1, false).pt("d" + i, i, 1, false).poly(["a" + i, "b" + i, "c" + i, "d" + i]); return g.side("a0", "b0", L(n[1], q)).svg("carrés collés en ligne"); } },
        aire3: { "trapeze-decoupe": (q, n) => GEO().pt("A", 0, 0, false).pt("B", n[0], 0, false).pt("C", n[1], n[2], false).pt("D", 0, n[2], false).pt("K", n[1], 0, false).poly(["A", "B", "C", "D"]).seg("C", "K", { dash: true }).right("A", "B", "D").side("A", "B", L(n[0], q)).side("D", "C", L(n[1], q)).side("A", "D", L(n[2], q)).svg("trapèze rectangle") } };
    /* 17.12 soir (/contenu figures 9e, MUST 8) : mêmes règles étendues au N2 (F2) et à d'autres formes de N1 ; N3 sans figure.
       Nombres : aussi « 3,5 » écrit hors formule ; la valeur cherchée (v) sert seulement aux proportions, jamais écrite. */
    const nb2 = (q) => nb({ q: String(q.q).replace(/(\d),(\d)/g, "$1.$2") }), S = (P, l, cls) => P.svg(l, 300, 190, cls || "");
    const quad = (q, n) => { const A = [n[0], n[1], n[2], 360 - n[0] - n[1] - n[2]], u = (h) => [Math.cos(dg(h)), Math.sin(dg(h))];
      let best = null; /* longueur de [BC] choisie pour des côtés les plus égaux possible */
      for (let bc = 0.3; bc < 2.7; bc += 0.1) { const h1 = 180 - A[1], h2 = h1 + 180 - A[2], h3 = h2 + 180 - A[3], C = [1 + bc * u(h1)[0], bc * u(h1)[1]], a = u(h2), b = u(h3), det = a[0] * b[1] - a[1] * b[0];
        const t = (-C[0] * b[1] + C[1] * b[0]) / det, r = (-a[0] * C[1] + a[1] * C[0]) / det, sc = Math.min(1, bc, t, r) / Math.max(1, bc, t, r); if (t > 0 && r > 0 && (!best || sc > best[0])) best = [sc, C, [C[0] + t * a[0], C[1] + t * a[1]]]; }
      if (best) { const [, C, D] = best;
        return S(GEO().pt("A", 0, 0, false).pt("B", 1, 0, false).pt("C", C[0], C[1], false).pt("D", D[0], D[1], false).poly(["A", "B", "C", "D"]).angle("A", "B", "D", A[0] + "°", { r: 20 }).angle("B", "C", "A", A[1] + "°", { r: 20 }).angle("C", "D", "B", A[2] + "°", { r: 20 }).angle("D", "A", "C", "?", { r: 20 }), "quadrilatère"); } return null; };
    const pizza = (q, n) => { const k = n[0], g = GEO().circle([0, 0], 1).pt("O", 0, 0, false); for (let i = 0; i < k; i++) g.pt("R" + i, Math.cos(dg(90 + (360 * i) / k)), Math.sin(dg(90 + (360 * i) / k)), false).seg("O", "R" + i);
      return S(g.angle("O", "R0", "R1", "?", { r: 16 }).dot("O"), "pizza coupée en parts égales"); };
    const tour = (q, n) => { const g = GEO().pt("O", 0, 0, false); let c = 15; const R = [c]; for (const a of n.slice(0, 3)) R.push(c += a); R.forEach((a, i) => g.pt("R" + i, Math.cos(dg(a)), Math.sin(dg(a)), false).seg("O", "R" + i));
      return S(g.angle("O", "R0", "R1", n[0] + "°", { r: 22 }).angle("O", "R1", "R2", n[1] + "°", { r: 22 }).angle("O", "R2", "R3", n[2] + "°", { r: 22 }).angle("O", "R3", "R0", "?", { r: 22 }).dot("O"), "quatre angles autour d'un point"); };
    const rdiag = (q, n) => { const w = Math.tan(dg(n[0] / 2)); return GEO().pt("A", 0, 0).pt("B", w, 0).pt("C", w, 1).pt("D", 0, 1).pt("O", w / 2, 0.5, false).poly(["A", "B", "C", "D"]).seg("A", "C").seg("B", "D").text("O", "O", -13, 4)
      .angle("O", "A", "B", n[0] + "°", { r: 18 }).angle("A", "B", "O", "?", { r: 18 }).svg("rectangle et ses diagonales", 300, 240, "f-halo"); };
    const cadre = (q, n) => { const [w, h, e] = n, x = w * 0.72; return S(GEO().pt("P", -e, -e, false).pt("Q", w + e, -e, false).pt("R", w + e, h + e, false).pt("T", -e, h + e, false).poly(["P", "Q", "R", "T"])
      .pt("A", 0, 0, false).pt("B", w, 0, false).pt("C", w, h, false).pt("D", 0, h, false).poly(["A", "B", "C", "D"], "f-shape2").side("A", "B", L(w, q), { inside: true }).side("B", "C", L(h, q), { inside: true })
      .seg([x, h], [x, h + e], { cls: "f-accent", w: 2 }).raw((T) => T.txt(T.X([x, h + e]) + 4, T.Y([x, h + e]) - 6, L(e, q), "start")), "photo et son cadre", "f-halo"); };
    const kite = (q, n) => { const V = Math.max(n[0], n[1]), H0 = Math.min(n[0], n[1]), H = Math.max(H0, 0.45 * V);
      return S(GEO().pt("T", 0, 0.3 * V, false).pt("E", H / 2, 0, false).pt("B", 0, -0.7 * V, false).pt("W", -H / 2, 0, false).poly(["T", "E", "B", "W"]).seg("T", "B", { dash: true }).seg("W", "E", { dash: true }).right([0, 0], "E", "T")
        .raw((T) => T.txt(T.X([0, -0.3 * V]) + 6, T.Y([0, -0.3 * V]) + 4, L(V, q), "start") + T.txt(T.X([0, 0]) - 6, T.Y([0, 0]) + 17, L(H0, q), "end")), "cerf-volant et ses diagonales", "f-halo"); };
    const fanions = (q, n) => { const [k, b, h] = n, g = GEO().pt("S0", -0.1 * b, 0, false).pt("S1", (k - 1) * 1.25 * b + 1.1 * b, 0, false).seg("S0", "S1");
      for (let i = 0; i < k; i++) { const x = i * 1.25 * b; g.pt("a" + i, x, 0, false).pt("b" + i, x + b, 0, false).pt("c" + i, x + b / 2, -h, false).poly(["a" + i, "b" + i, "c" + i]); }
      return S(g.pt("H", -0.25 * b, 0, false).pt("K", -0.25 * b, -h, false).seg("H", "K").seg("c0", [-0.3 * b, -h], { dash: true }).raw((T) => T.txt(T.X([-0.25 * b, -h / 2]) - 5, T.Y([-0.25 * b, -h / 2]) + 4, L(h, q), "end") + T.txt(T.X([b / 2, 0]), T.Y([b / 2, 0]) - 6, L(b, q))), "guirlande de fanions"); };
    /* isom : la figure et son image (translation, symétrie centrale ou axiale, selon l'énoncé) ; données sur la figure de départ, « ? » sur l'image */
    const imageDe = (q, P, deco) => { const xs = P.map((p) => p[1]), ys = P.map((p) => p[2]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), h = Math.max(...ys) - y0, w = x1 - x0, c = (x0 + x1) / 2, e = y0 - 0.6 * h /* 18.12 (/contenu, robot) : 0,45 → 0,6 : l'axe ne coupe plus les étiquettes des sommets voisins */, k = /translation/.test(q.q) ? 0 : /centrale/.test(q.q) ? 1 : 2, cote = P.length === 3 && h > 0.8 * w /* 18.12 (/contenu, robot) : 0,55 → 0,8 : triangle peu haut dessiné en grand, image dessous (étiquettes d'angle superposées) */, m = (y0 + y0 + h) / 2, ex = x1 + 0.4 * w;
      /* image SOUS la figure (pleine largeur à 360 px) : translation vers le bas et à gauche, symétrie de centre ou d'axe (horizontal) sous la figure ;
         triangle haut : image à DROITE (sinon trop petit) */
      const f = ([x, y]) => (cote ? (k === 0 ? [x + 1.6 * w, y + 0.25 * h] : k === 1 ? [2 * ex - x, 2 * m - y] : [2 * ex - x, y]) : k === 0 ? [x - w * 0.3, y - 1.9 * h] : k === 1 ? [2 * c - x, 2 * e - y] : [x, 2 * e - y]), g = GEO(); P.forEach(([n, x, y]) => g.pt(n, x, y)); P.forEach(([n, x, y]) => g.pt(n + "'", ...f([x, y])));
      g.poly(P.map((p) => p[0])).poly(P.map((p) => p[0] + "'")); /* 18.12 (/contenu, robot) : translation sans trait de A à A' (il coupait les étiquettes des sommets ; même entre les centres, il frôlait C') */ if (k === 1) g.dot(cote ? [ex, m] : [c, e]); if (k === 2) g.seg(cote ? [ex, y0 - 0.15 * h] : [x0 - w * 0.15, e], cote ? [ex, y0 + 1.15 * h] : [x1 + w * 0.15, e], { dash: true, cls: "f-accent" });
      return deco(g).svg("figure et son image", 300, cote ? 190 : 230); };
    const isAng = (q, n) => { const d = Math.sin(dg(n[1])) / Math.sin(dg(n[0] + n[1])); return imageDe(q, [["A", 0, 0], ["B", 1, 0], ["C", d * Math.cos(dg(n[0])), d * Math.sin(dg(n[0]))]], (g) => g.angle("A", "B", "C", n[0] + "°", { r: 16 }).angle("B", "C", "A", n[1] + "°", { r: 16 }).angle("C'", "A'", "B'", "?", { r: 16 })); };
    /* [AB] en haut, [BC] à droite : cotes dehors (l'image est dessous) */
    const isPer = (q, n) => { const a = n[0], b = Math.max(n[1], 0.35 * a), k = /rectangle/.test(q.q) ? 0 : 0.45 * b; return imageDe(q, [["A", 0, b], ["B", a, b], ["C", a - k, 0], ["D", -k, 0]], (g) => g.side("A", "B", L(n[0], q)).side("B", "C", L(n[1], q))); };
    F.isom = { "conserve-angle": isAng, "conserve-perimetre": isPer };
    Object.assign(F.angtri, { quadrilatere: quad }); Object.assign(F.angtype, { pizza });
    Object.assign(F.perim, { piquets: (q, n) => GF.rect(n[0], n[1], { lw: L(n[0], q), lh: L(n[1], q) }), isocele: (q, n, v) => GF.isoH(n[1], v, { lb: L(n[1], q), ls: "?", ll: "?", noH: true, names: false }) });
    F.aire1.chambre = (q, n) => GF.rect(n[0], n[1], { lw: L(n[0], q), lh: L(n[1], q) });
    const F2 = { angtri: { parallelogramme: (q, n) => GF.paraAngles(n[0], { la: n[0] + "°", lb: "?" }), "rect-aigu": F.angtri["rect-aigu"], sommet: F.angtri.sommet },
      perim: { erreur: F.perim.erreur, colle: F.perim.colle, "cadre-perim": cadre }, aire1: { chambre: F.aire1.chambre, "tri-rect": F.aire1["tri-rect"], "tri-hauteur": F.aire1["tri-hauteur"] },
      aire2: { "para-hauteur": F.aire2["para-hauteur"], "losange-diag": (q, n, v) => GF.losange(n[1], v, { lD: L(n[1], q), ld: "?" }), "cerf-volant": kite },
      aire3: { "trapeze-decoupe": F.aire3["trapeze-decoupe"], fanions }, volpave: { "cube-arete": () => FIG.cube("a = ?") }, angtype: { "tour-4": tour, droit: F.angtype.droit }, quadri: { "rect-diag": rdiag }, isom: F.isom };
    /* 17.12 (/contenu, attributs 9e) : formes passées au N2, avec la figure qu'elles avaient au N1 */
    Object.assign(F2.perim, { piquets: F.perim.piquets }); F2.volpave["pave-hauteur"] = F.volpave["pave-hauteur"]; F2.aire2["tri-piege"] = F.aire2["tri-piege"];
    for (const [lv, M] of [[1, F], [2, F2]]) for (const id in M) if (L9[id] && L9[id][lv]) { const g0 = L9[id][lv]; L9[id][lv] = () => { const q = g0(); const f = q && !q.fig && M[id][q.ctx]; if (f) { try { const s = f(q, nb2(q), q.spec && q.spec.value); if (s) q.fig = s; } catch (e) { /* figure facultative */ } } return q; }; } }

  // ===================== 16.12 (/contenu difficulté 9e, MUST 3) : N1 automatisme, N3 vrai problème (ch. 1 d'abord) =====================
  /* Lecture critique 9e ch. 1 du 16.12 (graves 1–2) et sonde CH9 (10/49) : plus aucune forme du N2 (ou du N1) reprise telle quelle
     au N3 ; N3 = problème inverse, plusieurs étapes ou situation (grille du 10.12) ; pas à pas : l'élève produit le pas décisif.
     Indices des tableaux A9 relevés le 16.12 (tests/difficulte.html vérifie les formes servies par niveau, DIFF_EXP). */
  const sans = (id, lv, ...ix) => set(id, lv, A9[id][lv].filter((_, i) => !ix.includes(i)));
  const Dk = (v, k) => (+v).toFixed(k).replace(".", "{,}");
  // --- pow9 : N1 = une puissance ; N2 = enchaîner, décimaux ; N3 = exposant inconnu, problème ---
  const expo1 = () => { const [a, e] = pk([[2, 3], [2, 4], [3, 2], [3, 3], [5, 2], [4, 2], [2, 5], [10, 3]]), n = a ** e;
    return V("exposant", "Complète : " + M(a + "^{\\,?} = " + Ni(n)), e, M(Ni(n) + " = " + Array(e).fill(a).join(" \\cdot ") + " = " + a + "^" + e) + ".",
      [GS("Écris " + M(Ni(n)) + " comme un produit de facteurs " + a + " : combien de facteurs ?", e, M(Array(e).fill(a).join(" \\cdot ")) + ".")], [TR(n / a, "L'exposant compte les facteurs " + a + " : ce n'est pas un quotient.")]); };
  const expoProd = () => { const b = pk([2, 2, 3, 5]), e = b === 2 ? R.int(4, 7) : b === 3 ? R.int(3, 5) : R.int(2, 4), k = pk([3, 5, 7, 6].filter((x) => x !== b && x % b)), p = b ** e, n = k * p, ctx = R.rand() < 0.5;
    return V("exposant-produit", ctx ? "Une culture compte " + M(k) + " bactéries. Leur nombre est multiplié par " + M(b) + " toutes les heures. Au bout de combien d'heures y a-t-il " + Mi(n) + " bactéries ?" : "Complète : " + M(k + " \\cdot " + b + "^{\\,?} = " + Ni(n)), e,
      (ctx ? "Après " + M("h") + " heures : " + M(k + " \\cdot " + b + "^h") + ". " : "") + M(Ni(n) + " \\div " + k + " = " + Ni(p)) + " et " + M(Ni(p) + " = " + b + "^" + e) + ", donc l'exposant vaut " + M(e) + (ctx ? ", soit " + e + " heures." : "."),
      [GS((ctx ? "Par combien le nombre de départ a-t-il été multiplié en tout ?" : "Que vaut la puissance seule ?"), p, M(Ni(n) + " \\div " + k + " = " + Ni(p)) + "."), GS("Exposant ?", e, M(b + "^" + e + " = " + Ni(p)) + ".")],
      [TR(e + 1, "Divise d'abord par " + k + " : l'exposant porte sur " + b + " seulement."), TR(p, "C'est la valeur de la puissance ; on demande l'exposant.")]); };
  const pliage = () => { const N = pk([50, 100, 200, 300, 500, 1000, 2000]), e = Math.ceil(Math.log2(N) - 1e-9), p = 2 ** e;
    return V("pliage", "On plie une feuille en deux, puis encore en deux, et ainsi de suite : à chaque pliage, le nombre d'épaisseurs double. Combien de pliages faut-il au minimum pour obtenir au moins " + Mi(N) + " épaisseurs ?", e,
      "Après " + M("n") + " pliages : " + M("2^n") + " épaisseurs. " + M("2^" + (e - 1) + " = " + Ni(p / 2)) + " < " + Mi(N) + " ≤ " + M("2^" + e + " = " + Ni(p)) + ", donc il faut " + M(e) + " pliages.",
      [GS("Plus petite puissance de 2 qui atteint au moins " + Ni(N).replace("\\text{'}", "'") + " ?", p, M("2^" + e + " = " + Ni(p)) + " (et " + M("2^" + (e - 1) + " = " + Ni(p / 2)) + ", trop peu)."), GS("Nombre de pliages ?", e, M(e) + ".")],
      [TR(e - 1, "Avec " + (e - 1) + " pliages, on n'a que " + Ni(p / 2).replace("\\text{'}", "'") + " épaisseurs : pas assez."), TR(N / 2, "Les épaisseurs doublent à chaque pliage : c'est une puissance de 2, pas une moitié.")]); };
  const consec2 = () => { const n = R.int(5, 19), S = n * n + (n + 1) * (n + 1), k = R.rand() < 0.5, h = Math.round(S / 2);
    return V("carres-consec", "La somme des carrés de deux nombres entiers positifs consécutifs vaut " + Mi(S) + ". Quel est " + (k ? "le plus grand" : "le plus petit") + " des deux ?", k ? n + 1 : n,
      "Chaque carré vaut environ la moitié de " + S + ", soit environ " + h + " ; on essaie les entiers dont le carré est proche : " + M(n + "^2 + " + (n + 1) + "^2 = " + (n * n) + " + " + ((n + 1) * (n + 1)) + " = " + S) + ".",
      [GS("Chaque carré vaut environ la moitié de " + S + " : combien ?", h, M(h) + "."), GS((k ? "Le plus grand" : "Le plus petit") + " des deux nombres ?", k ? n + 1 : n, M(n + "^2 + " + (n + 1) + "^2 = " + S) + ".")],
      [TR(k ? n : n + 1, "On demande " + (k ? "le plus grand" : "le plus petit") + "."), TR(Math.round(S / 4), "Ce sont des carrés : " + M("n^2") + ", pas " + M("2n") + ".")]); };
  { const p1 = A9.pow9[1], p3 = A9.pow9[3];
    set("pow9", 1, [p1[0], p1[1], p1[2], expo1]);
    more("pow9", 2, p3[2], p3[3]); /* enchainer, cube-dec : deux règles ou une puissance de décimal = N2 */
    set("pow9", 3, [rt(p3[0]), consec2, rt(expoProd), pliage]);
    tech("pow9", 1, "exposant-produit", "pliage"); }
  // --- decadd : regrouper reste aux N1–N2 (même forme) ; N3 = situations à organiser ---
  sans("decadd", 3, 3);
  // --- ordgr : N3 = estimation en plusieurs étapes ; 17.12 : « vérifier » (énoncé à contexte, produit de deux nombres arrondis) au N2 comme en 10e, plus au N1 ---
  const charge = () => { const A = pk([20, 30, 40]), B0 = pk([40, 50, 60]), c = pk([20, 40, 50]), k = c === 50 ? 2 * R.int(20, 60) : 5 * R.int(8, 24), C = A * B0 + c * k; if (C % 100) return null;
    const a = A + pk([-3, -2, -1, 1, 2, 3, 4]), b = B0 + pk([-4, -3, -2, 2, 3, 4]), cc = r6(c + pk([-2.6, -1.4, 1.2, 2.5, 3.8, -3.5]));
    return V("charge", "Un camion peut transporter " + Mi(C) + " kg. On y a déjà chargé " + M(a) + " sacs de " + M(b) + " kg. Environ combien de caisses de " + M(D(cc)) + " kg peut-on encore y mettre ? Estime en arrondissant chaque nombre à la dizaine (sauf la charge maximale).", k,
      "Déjà chargé : " + M(A + " \\cdot " + B0 + " = " + Ni(A * B0)) + " kg environ ; reste " + M(Ni(C) + " - " + Ni(A * B0) + " = " + Ni(C - A * B0)) + " kg ; " + M(Ni(C - A * B0) + " \\div " + c + " = " + k) + " caisses environ.",
      [GS("Masse déjà chargée, estimée (kg) ?", A * B0, M(A + " \\cdot " + B0 + " = " + Ni(A * B0)) + "."), GS("Masse encore disponible, estimée (kg) ?", C - A * B0, M(Ni(C - A * B0)) + "."), GS("Nombre de caisses, environ ?", k, M(Ni(C - A * B0) + " \\div " + c + " = " + k) + ".")],
      [TR(C / c, "Les sacs sont déjà dans le camion : retire d'abord leur masse."), TR(C - A * B0, "C'est la masse encore disponible ; divise-la par la masse d'une caisse.")]); };
  const impression = () => { const V0 = pk([20, 40, 50]), v = V0 + pk([-3, -2, -1, 1, 2, 3]), N0 = pk([20, 30, 40]), n = N0 + pk([-4, -2, -1, 1, 3, 4]), P0 = pk([100, 200]), m = P0 + pk([-4, -3, -2, 2, 3]), t = (N0 * P0) / V0;
    return V("impression", "Une imprimante imprime " + M(v) + " pages par minute. Environ combien de minutes faut-il pour imprimer " + M(n) + " exemplaires d'un dossier de " + M(m) + " pages ? Estime en arrondissant chaque nombre à la dizaine.", t,
      "Pages : " + M(N0 + " \\cdot " + P0 + " = " + Ni(N0 * P0)) + " environ ; durée " + M(Ni(N0 * P0) + " \\div " + V0 + " = " + t) + " min environ.",
      [GS("Nombre de pages à imprimer, estimé ?", N0 * P0, M(N0 + " \\cdot " + P0 + " = " + Ni(N0 * P0)) + "."), GS("Durée estimée (min) ?", t, M(Ni(N0 * P0) + " \\div " + V0 + " = " + t) + ".")],
      [TR(N0 * P0, "C'est le nombre de pages ; divise par le nombre de pages imprimées par minute."), TR(N0 * P0 * V0, "Plus l'imprimante est rapide, moins c'est long : on divise.")]); };
  { const o2 = A9.ordgr[2], o3 = A9.ordgr[3];
    set("ordgr", 2, [o2[0], o2[1], o2[2], o2[3], o3[0]]); /* fois-decimal (arrondis donnés, deux étapes) = N2 ; 17.12 : verifier au N2, somme / difference (N1) retirées (niveau plat) */
    set("ordgr", 3, [o3[1], o3[2], rt(charge), rt(impression)]);
    tech("ordgr", 1, "charge", "impression"); }
  // --- decarr : arrondi écrit au rang demandé (30,40 au centième), N1 sans retenue en cascade, N3 = problèmes ---
  const rang = (q) => { const t = String(q && q.q); return /au millième/.test(t) ? 3 : /au centième/.test(t) ? 2 : /au dixième/.test(t) ? 1 : 0; };
  const zer = (f) => () => { const q = f(); const k = rang(q); if (!q || !k || !/^Arrondis /.test(q.q)) return q;
    q.spec.zeros = k; (q.guide || []).forEach((g) => { if (g.spec && g.spec.kind === "value" && Math.abs(g.spec.value - q.spec.value) < 1e-9) g.spec.zeros = k; });
    q.sol = String(q.sol).replace(/\\approx\s*[\d{},']+/, "\\approx " + Dk(q.spec.value, k)); return q; };
  const sansCascade = (f) => rt(() => { const q = f(); const k = rang(q), m = q && String(q.q).match(/Arrondis \\\(([\d{},]+)\\\)/); if (!q || !k || !m) return q;
    const x = +m[1].replace("{,}", "."), t = Math.floor(x * 10 ** k + 1e-9); return Math.round(x * 10 ** k) > t && t % 10 === 9 ? null : q; });
  const plusPetitArr = () => { const u = R.int(1, 12), d = R.int(0, 9), c = r6(u + d / 10), v = r6(c - 0.05);
    return V("pluspetit-arr", "Quel est le plus petit nombre à deux chiffres après la virgule qui s'arrondit à " + M(Dk(c, 1)) + " au dixième ?", v,
      "Les nombres qui s'arrondissent à " + M(Dk(c, 1)) + " vont de " + M(Dk(v, 2)) + " à " + M(Dk(r6(c + 0.04), 2)) + " : " + M(Dk(r6(v - 0.01), 2)) + " s'arrondirait à " + M(Dk(r6(c - 0.1), 1)) + ".",
      [GS("Quel centième, juste en dessous de " + Dk(c, 1).replace("{,}", ",") + ", s'arrondit encore à " + Dk(c, 1).replace("{,}", ",") + " ? Chiffre des centièmes ?", 5, "5 : on arrondit vers le haut."), GS("Le nombre ?", v, M(Dk(v, 2)) + ".")],
      [TR(r6(c - 0.04), "On peut descendre plus bas : à partir de 5 centièmes, on arrondit vers le haut."), TR(r6(c - 0.09), "Ce nombre s'arrondit à " + Dk(r6(c - 0.1), 1).replace("{,}", ",") + " : regarde le chiffre des centièmes."), TR(c, "Il y a des nombres plus petits qui s'arrondissent à " + Dk(c, 1).replace("{,}", ",") + ".")]); };
  const prixArr = () => { const p = r6(R.int(1715, 1995) / 1000), l = R.int(21, 58), t = r6(p * l), v = Math.round(t * 20) / 20, q = Math.round(t * 100) / 100, f = Math.floor(t * 20) / 20; if (Math.abs((t * 20) % 1 - 0.5) < 1e-6 || Math.abs(q - v) < 1e-9) return null;
    return V("prix-arr", "À la station, l'essence coûte " + M(Dk(p, 3)) + " CHF le litre. Mia prend " + M(l) + " L. La caisse arrondit le montant aux 5 centimes les plus proches. Combien Mia paie-t-elle (en CHF) ?", v,
      "Prix exact : " + M(Dk(p, 3) + " \\cdot " + l + " = " + D(t)) + " CHF ; les multiples de 0,05 les plus proches sont " + M(Dk(f, 2)) + " et " + M(Dk(r6(f + 0.05), 2)) + " ; le plus proche est " + M(Dk(v, 2)) + " CHF.",
      [GS("Prix exact (CHF) ?", t, M(D(t)) + "."), GS("Entre quels multiples de 0,05 se trouve-t-il ? Le plus petit ?", f, M(Dk(f, 2)) + " et " + M(Dk(r6(f + 0.05), 2)) + "."), GS("Montant payé (CHF) ?", v, M(Dk(v, 2)) + ".")],
      [TR(q, "C'est l'arrondi au centime ; la caisse arrondit aux 5 centimes."), TR(Math.abs(f - v) < 1e-9 ? r6(f + 0.05) : f, "Prends le multiple de 0,05 le plus proche du prix exact.")]); };
  const arrMax = () => { const c = r6(R.int(12, 89) / 10), n = R.int(3, 8), v = r6(n * (c + 0.04)), o = pk([["planches", "m", "Chacune mesure"], ["rubans", "m", "Chacun mesure"], ["paquets de farine", "kg", "Chacun pèse"], ["bouteilles", "L", "Chacune contient"]]);
    return V("arr-max-total", "On a " + M(n) + " " + o[0] + " identiques. " + o[2] + " " + M(Dk(c, 1)) + " " + o[1] + ", arrondi au dixième ; la mesure exacte a deux chiffres après la virgule. Quelle est la plus grande mesure totale possible (en " + o[1] + ") ?", v,
      "Les mesures exactes qui s'arrondissent à " + M(Dk(c, 1)) + " vont de " + M(Dk(r6(c - 0.05), 2)) + " à " + M(Dk(r6(c + 0.04), 2)) + " ; au plus " + M(n + " \\cdot " + Dk(r6(c + 0.04), 2) + " = " + Dk(v, 2)) + " " + o[1] + ".",
      [GS("Plus grande mesure exacte possible d'un seul (en " + o[1] + ") ?", r6(c + 0.04), M(Dk(r6(c + 0.04), 2)) + " (" + Dk(r6(c + 0.05), 2).replace("{,}", ",") + " s'arrondirait au dixième suivant)."), GS("Mesure totale maximale ?", v, M(n + " \\cdot " + Dk(r6(c + 0.04), 2) + " = " + Dk(v, 2)) + ".")],
      [TR(r6(n * c), "C'est avec la mesure arrondie ; la mesure exacte peut être un peu plus grande."), TR(r6(n * (c + 0.05)), Dk(r6(c + 0.05), 2).replace("{,}", ",") + " s'arrondit déjà au dixième suivant."), TR(r6(n * (c + 0.09)), "Tu as pris un centième trop haut : ce nombre s'arrondit déjà au dixième suivant.")]); };
  const doubleArr = () => { const u = R.int(1, 9), d = R.int(1, 8), x = r6(u + d / 10 + 0.04 + pk([5, 6, 7, 8, 9]) / 1000), a1 = r6(Math.round(x * 100) / 100), a2 = r6(Math.round(a1 * 10 + 1e-9) / 10), b = r6(Math.round(x * 10) / 10), w = pk([["Tom", "Lina"], ["Lina", "Tom"], ["Noé", "Mia"]]);
    if (a2 === b) return null;
    return V("double-arr", "Pour arrondir " + M(D(x)) + " au dixième, " + w[0] + " l'arrondit d'abord au centième, puis arrondit ce résultat au dixième. " + w[1] + " arrondit directement au dixième. Ils ne trouvent pas le même résultat. Quel est le bon arrondi au dixième ?", b,
      w[0] + " : " + M(D(x) + " \\approx " + Dk(a1, 2)) + ", puis " + M(Dk(a2, 1)) + ". " + w[1] + " : " + M(D(x) + " \\approx " + Dk(b, 1)) + ", car seul le chiffre juste après les dixièmes (4) décide. On n'arrondit qu'une fois, à partir du nombre de départ.",
      [GS("Dans " + M(D(x)) + ", quel est le chiffre juste après celui des dixièmes ?", 4, M(4) + " : moins de 5."), GS("Le bon arrondi au dixième ?", b, M(Dk(b, 1)) + ".")],
      [TR(a2, "C'est le résultat de " + w[0] + " : arrondir deux fois fausse le résultat ; on part toujours du nombre de départ."), TR(a1, "C'est l'arrondi au centième ; on demande le dixième.")]); };
  { const d1 = A9.decarr[1], d2 = A9.decarr[2], d3 = A9.decarr[3].slice();
    set("decarr", 1, d1.map((f, i) => (i <= 2 ? zer(sansCascade(f)) : f)));
    set("decarr", 2, d2.map((f, i) => (i === 0 || i === 5 ? zer(f) : f)));
    set("decarr", 3, [rt(plusPetitArr), arrMax, rt(prixArr), rt(doubleArr)]);
    more("decarr", 2, d3[1]); /* dizaine-centaine (calcul nu) : N2 */
    tech("decarr", 1, "pluspetit-arr", "arr-max-total"); tech("decarr", 0, "prix-arr"); tech("decarr", 2, "double-arr"); }
  // --- decmul : « Sachant que… » (produit-dec) = N2 ; N3 = coût en plusieurs étapes ---
  const terrCout = () => { const L = r6(R.int(25, 60) / 10), l = r6(R.int(20, 45) / 10), p = r6(R.int(250, 690) / 10), po = r6(R.int(90, 180) / 10), A = r6(L * l), u = r6(p + po), v = r6(A * u);
    if (L === l || Number.isInteger(L) || Number.isInteger(l)) return null;
    return V("terrasse-cout", "Une terrasse rectangulaire mesure " + M(D(L)) + " m sur " + M(D(l)) + " m. Le carrelage coûte " + M(Dk(p, 2)) + " CHF le m² et la pose " + M(Dk(po, 2)) + " CHF le m². Combien coûte la terrasse, carrelage et pose compris (en CHF, arrondi au centime) ?", Math.round(v * 100) / 100,
      "Aire " + M(D(L) + " \\cdot " + D(l) + " = " + D(A)) + " m² ; prix d'un m² posé " + M(Dk(p, 2) + " + " + Dk(po, 2) + " = " + Dk(u, 2)) + " CHF ; coût " + M(D(A) + " \\cdot " + Dk(u, 2) + " = " + D(v)) + " ≈ " + M(Dk(v, 2)) + " CHF.",
      [GS("Aire de la terrasse (m²) ?", A, M(D(L) + " \\cdot " + D(l) + " = " + D(A)) + "."), GS("Prix d'un m², pose comprise (CHF) ?", u, M(Dk(u, 2)) + "."), GS("Coût total (CHF) ?", Math.round(v * 100) / 100, M(Dk(v, 2)) + ".", 0.01)],
      [TR(Math.round(A * p * 100) / 100, "N'oublie pas la pose : elle se paie aussi au m²."), TR(Math.round(2 * (L + l) * u * 100) / 100, "Le prix est au m² : il faut l'aire, pas le périmètre.")], { round: 0.01 }); };
  { const m3 = A9.decmul[3]; more("decmul", 2, m3[2]); set("decmul", 3, [m3[0], m3[1], m3[3], rt(terrCout)]); tech("decmul", 1, "terrasse-cout"); }
  // --- decdiv : « pose » et « calcul » = N2 ; N3 = problèmes ---
  const reservoir = () => { const c = pk([4.8, 5.6, 6.4, 7.2, 4.5, 7.5, 6.5, 5.5]), km = pk([500, 600, 700, 750, 800, 900, 1000]), r = r6(c * km / 100); if (r < 35 || r > 70 || !Number.isInteger(r6(r * 10))) return null;
    return V("reservoir-km", "Une voiture consomme " + M(D(c)) + " L d'essence aux 100 km. Son réservoir de " + M(D(r)) + " L est plein. Quelle distance peut-elle parcourir avec ce plein (en km) ?", km,
      "Le réservoir contient " + M(D(r) + " \\div " + D(c) + " = " + D(km / 100)) + " fois la consommation de 100 km, soit " + M(Ni(km)) + " km.",
      [GS("Combien de fois " + Dt(c) + " L tiennent-ils dans " + Dt(r) + " L ?", km / 100, M(D(r) + " \\div " + D(c) + " = " + D(km / 100)) + "."), GS("Distance (km) ?", km, M(D(km / 100) + " \\cdot 100 = " + Ni(km)) + ".")],
      [TR(km / 100, "C'est le nombre de fois 100 km : multiplie par 100."), TR(r6(r * c), "On cherche combien de fois la consommation tient dans le réservoir : on divise.")]); };
  { const v3 = A9.decdiv[3]; set("decdiv", 3, [v3[0], v3[1], v3[2], rt(reservoir)]); tech("decdiv", 2, "reservoir-km"); }
  // --- prio : N3 sans QCM ni calculatrice (N1–N2) ; pas de relatif au ch. 1 ; problème à traduire en une ligne ---
  const sansNegG = (f) => rt(() => { const q = f(); return q && !(q.guide || []).some((g) => g.spec && g.spec.value < 0) ? q : null; });
  const sortieCl = () => { const n = pk([18, 20, 22, 24, 25]), car = n * R.int(8, 16), e = R.int(5, 12), g = R.int(2, 6), v = car / n + e + g;
    return PL9(() => V("sortie-classe", "Pour une sortie, le car coûte " + Mi(car) + " CHF pour toute la classe ; l'entrée au musée coûte " + M(e) + " CHF par élève et le goûter " + M(g) + " CHF par élève. Les " + M(n) + " élèves se partagent tous les frais à parts égales. Combien paie chaque élève (en CHF) ?", v,
      "En une ligne : " + M(Ni(car) + " \\div " + n + " + " + e + " + " + g + " = " + car / n + " + " + (e + g) + " = " + v) + " CHF.",
      [GS("Part du car pour un élève (CHF) ?", car / n, M(Ni(car) + " \\div " + n + " = " + car / n) + "."), GS("Prix par élève (CHF) ?", v, M(car / n + " + " + e + " + " + g + " = " + v) + ".")],
      [TR(r6((car + e + g) / n), "L'entrée et le goûter se paient par élève : seul le car se partage."), TR(car + (e + g) * n, "C'est le prix pour toute la classe : partage-le entre les élèves.")]), "Quel calcul en une ligne ?", [Ni(car).replace("\\text{'}", "'") + " ÷ " + n + " + " + e + " + " + g, "(" + Ni(car).replace("\\text{'}", "'") + " + " + e + " + " + g + ") ÷ " + n, Ni(car).replace("\\text{'}", "'") + " + " + e + " + " + g + " ÷ " + n], 1)(); };
  const taxiNP = () => { const pc = pk([3, 3.5, 4, 5, 6]), p = pk([1.5, 2, 2.5, 3]), k1 = R.int(3, 5), k2 = k1 + R.int(2, 5), k3 = pk([k1 * 3, k2 + k1, 2 * k2]), P1 = r6(pc + p * k1), P2 = r6(pc + p * k2), v = r6(pc + p * k3), prop = r6(P1 * k3 / k1); if (k3 === k2 || prop === v) return null;
    return V("taxi-non-prop", "Une course en taxi de " + M(k1) + " km coûte " + M(D(P1)) + " CHF et une course de " + M(k2) + " km coûte " + M(D(P2)) + " CHF (même tarif). Combien coûte une course de " + M(k3) + " km (en CHF) ?", v,
      "Ce n'est pas proportionnel (prise en charge). " + M((k2 - k1) + "") + " km de plus coûtent " + M(D(P2) + " - " + D(P1) + " = " + D(r6(P2 - P1))) + " CHF, donc " + M(D(p)) + " CHF par km ; prise en charge " + M(D(P1) + " - " + k1 + " \\cdot " + D(p) + " = " + D(pc)) + " CHF ; " + M(D(pc) + " + " + k3 + " \\cdot " + D(p) + " = " + D(v)) + " CHF.",
      [GS("Prix d'un km (CHF) ?", p, M("(" + D(P2) + " - " + D(P1) + ") \\div " + (k2 - k1) + " = " + D(p)) + "."), GS("Prise en charge (CHF) ?", pc, M(D(P1) + " - " + k1 + " \\cdot " + D(p) + " = " + D(pc)) + "."), GS("Prix de la course (CHF) ?", v, M(D(pc) + " + " + k3 + " \\cdot " + D(p) + " = " + D(v)) + ".")],
      [TR(prop, "Le prix n'est pas proportionnel à la distance : il y a une prise en charge."), TR(r6(p * k3), "Tu as oublié la prise en charge.")]); };
  { set("prop", 3, A9.prop[3].filter((f) => f !== propReco).concat([rt(taxiNP)])); tech("prop", 2, "taxi-non-prop"); }
  { const r3 = A9.prio[3]; more("prio", 2, r3[0]); /* prio-cible (QCM) = N2 */ set("prio", 3, [r3[1], r3[2], sansNegG(r3[3]), r3[4], r3[6], r3[7], sortieCl]); tech("prio", 3, "sortie-classe"); }
  // --- deccomp : somme-compare (calcul nu) et droite (= N2) hors du N3 ---
  sans("deccomp", 3, 1, 4);
  // --- decread : N3 = devinette, compléments, cartes (les écritures en un pas descendent au N2) ---
  const devin = () => { const d = R.int(2, 8), u = R.int(0, 9), t = R.int(0, 9), c = R.int(1, 9), x = r6(10 * d + u + t / 10 + c / 100);
    const rel = (a, b, nom) => (a === 2 * b && b ? "le double de " + nom : 2 * a === b && a ? "la moitié de " + nom : a === b ? "le même que " + nom : a > b ? (a - b) + " de plus que " + nom : (b - a) + " de moins que " + nom);
    if (new Set([d, u, t, c]).size < 3) return null;
    return V("devinette", "Je suis un nombre décimal compris entre " + M(10 * d) + " et " + M(10 * d + 10) + ", avec deux chiffres après la virgule. Mon chiffre des unités est " + rel(u, d, "mon chiffre des dizaines") + ". Mon chiffre des dixièmes est " + rel(t, u, "mon chiffre des unités") + ". Mon chiffre des centièmes est " + rel(c, t, "mon chiffre des dixièmes") + ". Qui suis-je ?", x,
      "Dizaines " + M(d) + ", unités " + M(u) + ", dixièmes " + M(t) + ", centièmes " + M(c) + " : " + M(D(x)) + ".",
      [GS("Chiffre des unités ?", u, M(u) + "."), GS("Chiffre des dixièmes ?", t, M(t) + "."), GS("Le nombre ?", x, M(D(x)) + ".")],
      [TR(r6(10 * d + u + c / 10 + t / 100), "Juste après la virgule viennent les dixièmes, puis les centièmes."), TR(r6(d + u / 10 + t / 100 + c / 1000), "Le nombre est entre " + 10 * d + " et " + (10 * d + 10) + " : relis l'indice sur le chiffre des dizaines.")]); };
  const manque = () => { const k = pk([2, 3]), f = 10 ** k, x = r6(R.int(f + 1, 9 * f) / f); if (Math.round(x * f) % 10 === 0) return null; const ci = R.rand() < 0.5 ? Math.ceil(x) : r6(Math.ceil(x * 10 + 1e-9) / 10), m = Math.round((ci - x) * f), nom = k === 2 ? "centièmes" : "millièmes";
    if (m < 2) return null;
    return V("manque", "Combien de " + nom + " faut-il ajouter à " + M(D(x)) + " pour obtenir " + M(D(ci)) + " ?", m,
      M(D(x) + " = " + Math.round(x * f)) + " " + nom + " et " + M(D(ci) + " = " + Math.round(ci * f)) + " " + nom + " : " + M(Math.round(ci * f) + " - " + Math.round(x * f) + " = " + m) + " " + nom + ".",
      [GS("Combien de " + nom + " en tout dans " + M(D(x)) + " ?", Math.round(x * f), M(Math.round(x * f)) + "."), GS("Et dans " + M(D(ci)) + " ?", Math.round(ci * f), M(Math.round(ci * f)) + "."), GS("Combien faut-il en ajouter ?", m, M(m) + ".")],
      [TR(r6(ci - x), "C'est l'écart en nombre décimal ; on demande combien de " + nom + "."), TR(m % 10 || m + 10, "Compte tous les " + nom + " : écris les deux nombres en " + nom + ".")]); };
  const cartes = () => { const ds = shf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), grand = R.rand() < 0.5; if (!grand && !ds.includes(0)) ds[0] = 0;
    const s = ds.slice().sort((a, b) => (grand ? b - a : a - b)); if (grand && s[3] === 0) return null; if (!grand) { const i = s.findIndex((x) => x > 0); s.unshift(s.splice(i, 1)[0]); }
    const v = r6(10 * s[0] + s[1] + s[2] / 10 + s[3] / 100), sh0 = shf(ds);
    return V("cartes", "On a quatre cartes chiffres " + sh0.map((x) => "[" + x + "]").join(" ") + " et une carte virgule. Avec toutes ces cartes, on forme un nombre qui a deux chiffres avant la virgule et deux après. Quel est le " + (grand ? "plus grand" : "plus petit") + " nombre possible ?", v,
      (grand ? "Les plus grands chiffres aux plus grands rangs : " : "Les plus petits chiffres aux plus grands rangs, mais un nombre ne commence pas par 0 : ") + M(D(v)) + ".",
      [GS("Chiffre des dizaines ?", s[0], M(s[0]) + (grand ? "." : " : le plus petit chiffre qui n'est pas 0.")), GS("Le nombre ?", v, M(D(v)) + ".")],
      [grand ? TR(r6(10 * s[0] + s[1] + s[3] / 10 + s[2] / 100), "Après la virgule aussi, le plus grand chiffre va au plus grand rang (les dixièmes).") : TR(r6(s[1] * 10 + s[0] + s[2] / 10 + s[3] / 100), "Un nombre ne commence pas par 0 : 0" + s[0] + " ne fait pas deux chiffres avant la virgule.")]); };
  { const e2 = A9.decread[2], e3 = A9.decread[3]; set("decread", 2, e2.concat([e3[0], e3[1]])); /* nb-parts, milliemes : un pas = N2 */
    set("decread", 3, [e3[5], e3[6], rt(devin), rt(manque), rt(cartes)]); tech("decread", 1, "devinette", "cartes"); tech("decread", 2, "manque"); }
  // --- fracrep : « la plus grande » (QCM) = N2 (un QCM n'est jamais N3) ---
  { const f3 = A9.fracrep[3]; more("fracrep", 2, f3[1]); sans("fracrep", 3, 1); }
  // ===================== 16.12 nuit (/contenu N3 9e, MUST 3) : ≥ 3 vrais N3 par notion (déclarés N3 et classés N3 par la règle) =====================
  /* Vrais problèmes : 1re étape = un plan (PL9) ; pièges qui nomment la cause ; géométrie N3 sans figure (croquis) ; QCM et formes d'une
     étape sortis du N3 (→ N2) ; périodes de deux chiffres hors du N3 de 9e (tiers et neuvièmes seulement, tools/niveau_910.md). */
  const P1 = (f, a, b, c) => () => { const o = shf([a, b, c]); return PL9(rt(f), "Plan ?", o, o.indexOf(a) + 1)(); }, cm = (v) => M(D(v)) + " cm.";
  const sf = (f) => () => { const q = f(); if (!q || / (\d+) m sur \1 m/.test(q.q)) return null; delete q.fig; q.q = q.q.replace(/^Cette figure est /, "Une plaque a la forme d'").replace(/^La figure F' est l'image de F par (.*?)\. Le sommet/, "Par $1, le point");
    (q.guide || []).forEach((g) => { g.ask = g.ask.replace(/ mesure .*? \(/, " (").replace(/\)\. Son aire/, ") : son aire"); }); return q; }; /* N3 sans figure ; l'élève trouve lui-même les dimensions */
  const perimInv = () => { const L = R.int(5, 12), l = R.int(3, L - 1), k = pk([1.5, 2.5, 3, 4]), P = 2 * (L + l), Q = r6(k * P), v = r6(k * L);
    return V("perim-inverse", "Un rectangle de " + M(L) + " cm sur " + M(l) + " cm est agrandi. Le rectangle agrandi a un périmètre de " + M(D(Q)) + " cm. Quelle est sa longueur (en cm) ?", v,
      "Coefficient " + M(D(Q) + " \\div " + P + " = " + D(k)) + " ; longueur " + M(L + " \\cdot " + D(k) + " = " + D(v)) + " cm.",
      [GS("Périmètre de départ (cm) ?", P, cm(P)), GS("Coefficient ?", k, M(D(Q) + " \\div " + P + " = " + D(k)) + "."), GS("Longueur agrandie (cm) ?", v, cm(v))],
      [TR(r6(Q / 2 - l), "La largeur aussi est agrandie : cherche d'abord le coefficient."), TR(r6(Q / 4), "Le rectangle n'a pas quatre côtés égaux."), TR(k, "C'est le coefficient ; applique-le à la longueur.")]); };
  const rubanPer = () => { const r = pk([5, 6, 7]), q = R.int(1, 5), L = 9 * q + r, a = r6(q + (11 * r + 1) / 100), v = 9 - r, o = pk(["ruban", "câble", "tuyau"]);
    return V("ruban-per", "On coupe un " + o + " de " + M(L) + " m en " + M(9) + " morceaux de même longueur. Tom arrondit au centimètre la longueur d'un morceau (" + M(D(Math.floor(L / 9 * 1e4) / 1e4) + "\\ldots") + " m) et coupe ses morceaux à cette longueur. Combien de centimètres manquera-t-il au dernier morceau ?", v,
      M(L + " \\div 9 = " + q + " + " + F(r, 9)) + " ≈ " + M(D(a)) + " m, un peu trop ; " + M("9 \\cdot " + D(a) + " = " + D(r6(9 * a))) + " m : " + M(v) + " cm de trop.",
      [GS("Longueur arrondie d'un morceau (m) ?", a, M(D(a)) + " m (le chiffre suivant est " + r + ")."), GS("Longueur de 9 morceaux arrondis (m) ?", r6(9 * a), M("9 \\cdot " + D(a) + " = " + D(r6(9 * a))) + "."), GS("Il manque (cm) ?", v, M(D(r6(9 * a)) + " - " + L + " = " + D(r6(v / 100))) + " m.")],
      [TR(r6(v / 100), "C'est en mètres ; on demande des centimètres."), TR(0, "Chaque morceau arrondi est un peu trop long, et il y en a 9.")]); };
  const pctInv = () => { const [a, b] = pk([[3, 5], [2, 3], [3, 4], [4, 5], [5, 8]]), p = pk([20, 25, 40, 75]), N = R.int(10, 45) * 20, sw = R.rand() < 0.5, c = sw ? (N * p) / 100 : (N * a) / b, v = sw ? (c * a) / b : (c * p) / 100; if (c % 1 || v % 1) return null; const [s, t] = pk([["mangent à la cantine", "prennent le menu végétarien"], ["font du sport en club", "jouent au football"], ["viennent en bus", "ont un abonnement annuel"]]);
    const Pt = M(p) + " %", Ft = "les " + M(F(a, b)), d1 = sw ? D(p / 100) : F(b, a), d2 = sw ? F(b, a) : D(p / 100);
    return V(sw ? "pct-inverse2" : "pct-inverse", "Dans un collège, " + (sw ? Pt : Ft) + " des élèves " + s + ". Parmi eux, " + (sw ? Ft : Pt) + " " + t + ", soit " + M(v) + " élèves. Combien d'élèves le collège compte-t-il ?", N,
      M(v + (sw ? " \\cdot " : " \\div ") + d2 + " = " + c) + " élèves " + s + " ; puis " + M(c + (sw ? " \\div " : " \\cdot ") + d1 + " = " + N) + ".",
      [GS("Combien d'élèves " + s + " ?", c, M(c) + "."), GS("Élèves du collège ?", N, M(N) + ".")],
      [TR(c, "Ce sont ceux qui " + s + " ; ils ne sont qu'une partie du collège."), TR(r6(sw ? (c * p) / 100 : (c * a) / b), "On remonte au tout : on divise, on ne multiplie pas.")]); };
  const den2 = () => { const [p, q] = pk([[3, 4], [2, 3], [5, 6], [3, 7], [5, 8], [4, 9], [7, 12], [3, 5]]), m = R.int(3, 8), b = q * m, lo = Math.ceil(10 / q), hi = Math.floor(99 / q), v = hi - lo + 1, w = Math.floor(99 / b) - Math.ceil(10 / b) + 1;
    return V("denom-2ch", "Combien de fractions égales à " + M(F(p * m, b)) + " ont un dénominateur à deux chiffres ?", v,
      M(F(p * m, b) + " = " + F(p, q)) + " ; dénominateurs : multiples de " + q + " de " + M(q * lo) + " à " + M(q * hi) + ", soit " + M(hi + " - " + lo + " + 1 = " + v) + ".",
      [GS("Dénominateur de la fraction irréductible ?", q, M(F(p, q)) + "."), GS("Plus petit multiple de " + q + " à deux chiffres ?", q * lo, M(q * lo) + "."), GS("Combien de fractions ?", v, M(v) + ".")],
      [TR(w, "Simplifie d'abord : le dénominateur peut être plus petit que " + b + "."), TR(hi, "Relis la consigne : combien de chiffres doit avoir le dénominateur ?") /* 18.12 : « 10 au moins » donnait la réponse */, TR(v - 1, "Compte les deux bouts.")]); };
  const resteF = () => { const N = pk([240, 360, 420, 480, 600]), [p, q] = pk([[1, 4], [3, 8], [2, 5], [5, 12], [3, 10], [1, 6], [7, 15]]), c = (N * p) / q, b = R.int(2, 9) * 10; if (c % 1) return null; const a = N - c - b; if (a < 40) return null;
    return V("reste-frac", "Dans un collège de " + Mi(N) + " élèves, " + M(a) + " viennent en bus et " + M(b) + " à vélo ; les autres viennent à pied. Quelle fraction des élèves vient à pied ? Donne le dénominateur de la fraction irréductible.", q,
      "À pied : " + M(N + " - " + a + " - " + b + " = " + c) + " ; " + M(F(c, N) + " = " + F(p, q)) + " (simplifiée par " + M(N / q) + ").",
      [GS("Élèves à pied ?", c, M(c) + "."), GS("Dénominateur irréductible ?", q, M(F(c, N) + " = " + F(p, q)) + ".")],
      [TR(N, "Simplifie : " + c + " et " + N + " ont un diviseur commun."), TR(c, "C'est le nombre d'élèves à pied ; on demande le dénominateur de la fraction.")]); };
  const symRect = () => { const L = R.int(5, 14), l = R.int(2, L - 2), ab = R.rand() < 0.5, v = ab ? 2 * (L + 2 * l) : 2 * (2 * L + l);
    return V("sym-rect", "Le rectangle " + M("ABCD") + " a pour côtés " + M("AB = " + L) + " cm et " + M("BC = " + l) + " cm. On trace son image par la symétrie d'axe " + M(ab ? "(AB)" : "(BC)") + ". Le rectangle et son image forment un nouveau rectangle. Quel est son périmètre (en cm) ?", v,
      "Nouveau rectangle de " + M(ab ? L : 2 * L) + " cm sur " + M(ab ? 2 * l : l) + " cm, périmètre " + M(v) + " cm.",
      [GS("Côté qui double, dans le nouveau rectangle (cm) ?", ab ? 2 * l : 2 * L, "Le côté perpendiculaire à l'axe : " + cm(ab ? 2 * l : 2 * L)), GS("Périmètre (cm) ?", v, cm(v))],
      [TR(4 * (L + l), "Le côté commun est à l'intérieur : il n'est plus sur le bord."), TR(ab ? 2 * (2 * L + l) : 2 * (L + 2 * l), "Fais un croquis : c'est le côté perpendiculaire à l'axe qui double.")]); };
  const rangees = () => { const N = pk([48, 60, 72, 84, 90, 96, 120]), m = pk([3, 4]), ds = []; for (let d = 1; d <= N; d++) if (N % d === 0) ds.push(d); const v = ds.filter((d) => d >= m && N / d >= m).length;
    return V("rangees", "Un jardinier plante " + M(N) + " salades en rangées égales, au moins " + M(m) + " rangées de " + M(m) + " salades au moins. Combien de nombres de rangées sont possibles ?", v,
      "Diviseurs de " + N + " : " + ds.join(", ") + " ; on garde ceux de " + m + " à " + N / m + ", soit " + M(v) + ".",
      [GS("Combien " + N + " a-t-il de diviseurs ?", ds.length, M(ds.length) + "."), GS("Combien ne conviennent pas ?", ds.length - v, M(ds.length - v) + "."), GS("Nombres de rangées possibles ?", v, M(v) + ".")],
      [TR(ds.length, "Certains diviseurs donnent trop peu de rangées ou de salades par rangée.")]); };
  const multSauf = () => { const [a, b, c] = pk([[4, 6, 12], [6, 9, 18], [4, 10, 20], [6, 8, 24], [6, 10, 30], [10, 15, 30], [6, 4, 12]]), N = R.int(10, 30) * 10, f = (k) => Math.floor(N / k), v = f(a) - f(c);
    return V("mult-sauf", "Dans une rue numérotée de 1 à " + M(N) + ", un livreur dépose un journal à chaque numéro multiple de " + M(a) + ", sauf si c'est aussi un multiple de " + M(b) + ". Combien de journaux dépose-t-il ?", v,
      M(f(a)) + " multiples de " + a + " ; multiples de " + a + " et de " + b + " = multiples de " + c + " : " + M(f(c)) + " ; " + M(f(a) + " - " + f(c) + " = " + v) + ".",
      [GS("Multiples de " + a + " jusqu'à " + N + " ?", f(a), M(N + " \\div " + a) + " : " + f(a) + "."), GS("Plus petit multiple commun de " + a + " et " + b + " ?", c, M(c) + "."), GS("Journaux ?", v, M(f(a) + " - " + f(c) + " = " + v) + ".")],
      [TR(f(a) - f(a * b), "Multiple des deux : multiple du PPMC, pas forcément du produit."), TR(f(a) - f(b), "On n'enlève que les multiples de " + a + " qui sont aussi multiples de " + b + "."), TR(f(a), "Retire les multiples de " + b + ".")]); };
  const agesP = () => { const [x, y, z] = shf([2, 3, 5, 7, 11, 13]).slice(0, 3).sort((s, t) => s - t), P = x * y * z; if (P > 500) return null;
    return V("ages-produit", "Trois enfants ont des âges différents, tous plus d'un an (en années entières). Le produit de leurs âges vaut " + M(P) + ". Quelle est la somme de leurs âges ?", x + y + z,
      M(P + " = " + x + " \\cdot " + y + " \\cdot " + z) + " : seule écriture avec trois âges plus grands que 1 ; somme " + M(x + y + z) + ".",
      [GS("Plus petit facteur premier de " + P + " ?", x, M(x) + "."), GS("Le plus grand âge ?", z, M(z) + "."), GS("Somme des âges ?", x + y + z, M(x + y + z) + ".")],
      [TR(x + y * z, "Il y a trois âges : décompose jusqu'au bout."), TR(z + x * y, "Il y a trois âges : décompose jusqu'au bout.")]); };
  const prismeFil = () => { const [n, nom] = pk([[3, "triangulaire régulière"], [4, "carrée"], [5, "pentagonale régulière"], [6, "hexagonale régulière"]]), c = R.int(4, 9), h = R.int(8, 20), u = 2 * n * c + n * h, L = pk([1, 1.5, 2, 2.5]), v = L * 100 - u; if (v < 5) return null;
    return V("prisme-fil", "Avec un fil de fer de " + M(D(L)) + " m, on fait les arêtes d'un prisme droit à base " + nom + " de " + M(c) + " cm de côté, de hauteur " + M(h) + " cm. Quelle longueur de fil reste-t-il (en cm) ?", v,
      "Fil utilisé " + M("2 \\cdot " + n + " \\cdot " + c + " + " + n + " \\cdot " + h + " = " + u) + " cm ; reste " + M(L * 100 + " - " + u + " = " + v) + " cm.",
      [GS("Arêtes des deux bases (cm) ?", 2 * n * c, cm(2 * n * c)), GS("Arêtes latérales (cm) ?", n * h, cm(n * h)), GS("Reste (cm) ?", v, cm(v))],
      [TR(L * 100 - n * c - n * h, "Un prisme a deux bases : compte les arêtes des deux."), TR(u, "C'est le fil utilisé ; on demande ce qui reste.")]); };
  const phraseInv = () => { const x = R.int(3, 15), k = pk([2, 3, 4, 5]), b = k + R.int(1, 5), K = ["le double", "le triple", "le quadruple", "le quintuple"][k - 2], s = R.rand() < 0.5;
    if (s) { const T = k * (x + b); return V("phrase-inverse", "Je pense à un nombre. " + K[0].toUpperCase() + K.slice(1) + " de la somme de ce nombre et de " + M(b) + " vaut " + M(T) + ". Quel est ce nombre ?", x,
      "On défait d'abord le produit : " + M(T + " \\div " + k + " = " + (x + b)) + " ; puis " + M((x + b) + " - " + b + " = " + x) + ".",
      [GS("La somme vaut ?", x + b, M(T + " \\div " + k + " = " + (x + b)) + "."), GS("Le nombre ?", x, M(x) + ".")], [TR(r6((T - b) / k), "« " + K + " de la somme » : la somme est faite d'abord, on défait donc d'abord le produit."), TR(T / k + b, "Pour défaire « + " + b + " », on soustrait.")]); }
    return V("phrase-quotient", "Je pense à un nombre. Le quotient de la différence entre ce nombre et " + M(b) + " par " + M(k) + " vaut " + M(x) + ". Quel est ce nombre ?", k * x + b,
      "On défait la division (" + M(x + " \\cdot " + k + " = " + k * x) + "), puis la différence : " + M(k * x + " + " + b + " = " + (k * x + b)) + ".",
      [GS("La différence vaut ?", k * x, M(x + " \\cdot " + k + " = " + k * x) + "."), GS("Le nombre ?", k * x + b, M(k * x + b) + ".")], [TR(k * x - b, "Pour défaire « moins " + b + " », on ajoute."), TR(k * (x + b), "La division porte sur la différence : défais-la en premier.")]); };
  const deuxPh = () => { const a = R.int(3, 9), b = R.int(2, 8), k = pk([2, 3, 4]), K = ["double", "triple", "quadruple"][k - 2], w = pk([["Lina", "Noé"], ["Mia", "Sam"], ["Zoé", "Léo"]]), c = R.rand() < 0.5;
    if (a === b) return null; const [p1, p2, e1, e2] = c ? ["le carré de la somme de " + a + " et " + b, "la somme des carrés de " + a + " et " + b, (a + b) ** 2, a * a + b * b] : ["le " + K + " de la somme de " + a + " et " + b, "la somme du " + K + " de " + a + " et de " + b, k * (a + b), k * a + b];
    return V("deux-phrases", w[0] + " calcule « " + p1 + " ». " + w[1] + " calcule « " + p2 + " ». De combien le résultat de " + w[0] + " dépasse-t-il celui de " + w[1] + " ?", e1 - e2,
      w[0] + " : " + M(c ? "(" + a + " + " + b + ")^2 = " + e1 : k + " \\cdot (" + a + " + " + b + ") = " + e1) + " ; " + w[1] + " : " + M(c ? a + "^2 + " + b + "^2 = " + e2 : k + " \\cdot " + a + " + " + b + " = " + e2) + " ; écart " + M(e1 - e2) + ".",
      [GS("Résultat de " + w[0] + " ?", e1, M(e1) + "."), GS("Résultat de " + w[1] + " ?", e2, M(e2) + "."), GS("Écart ?", e1 - e2, M(e1 - e2) + ".")],
      [TR(0, "Les deux phrases ne disent pas le même calcul."), TR(e2 - e1, "On demande de combien le résultat de " + w[0] + " dépasse celui de " + w[1] + ".")]); };
  // agrand, aire1, aire3 (sans figure), fctlec (taux-moyen = N2), fracconv, fracper, fracsimp
  set("agrand", 3, A9.agrand[3].concat([P1(perimInv, "coefficient par les périmètres", "périmètre ÷ 4", "ajouter à chaque côté")])); tech("agrand", 2, "perim-inverse");
  set("aire3", 3, A9.aire3[3].map(sf));
  { const t = A9.fctlec[3]; more("fctlec", 2, t[0]); sans("fctlec", 3, 0); }
  { const t = A9.fracconv[3]; more("fracconv", 2, t[2]); set("fracconv", 3, [t[0], t[1], P1(pctInv, "remonter au groupe, puis au tout", "pourcentage du nombre donné", "nombre donné × fraction")]); tech("fracconv", 2, "pct-inverse", "pct-inverse2"); }
  { const t = A9.fracper[3]; more("fracper", 2, t[3]); set("fracper", 3, t.filter((_, i) => i !== 1 && i !== 2 && i !== 3).concat([P1(rubanPer, "arrondir, × 9, comparer", "lire la calculatrice", "longueur ÷ 9")])); tech("fracper", 1, "ruban-per"); }
  { const t = A9.fracsimp[3]; set("fracsimp", 3, t.slice(0, 4).concat([P1(den2, "simplifier, puis compter", "multiples de l'ancien dénominateur", "amplifier sans simplifier"), P1(resteF, "à pied, fraction, simplifier", "bus sur vélo", "simplifier la part du bus")])); tech("fracsimp", 2, "denom-2ch", "reste-frac"); }
  // isom (axe sans figure, QCM → N2), multdiv, premiers, solides, tradexpr
  { const t = A9.isom[3], ax = sf(t[2]); more("isom", 2, t[1], t[4]); set("isom", 3, [t[0], () => { const q = ax(); return q && Math.abs(q.spec.value) > 1 ? q : null; }, P1(symRect, "croquis, puis périmètre", "doubler le périmètre", "périmètre + axe")]); tech("isom", 2, "sym-rect", "conserve-angle-calc"); }
  set("multdiv", 3, A9.multdiv[3].concat([P1(rangees, "diviseurs, puis trier", "salades ÷ minimum", "multiples du minimum"), P1(multSauf, "multiples du 1er, sauf les communs", "multiples du 1er − du 2e", "multiples du produit")])); tech("multdiv", 2, "mult-sauf"); tech("multdiv", 1, "rangees");
  { const t = A9.premiers[3]; more("premiers", 2, t[2]); set("premiers", 3, t.filter((_, i) => i !== 2).concat([P1(agesP, "décomposer en facteurs premiers", "produit ÷ 3", "trois nombres consécutifs")])); tech("premiers", 1, "ages-produit"); }
  { const t = A9.solides[3]; more("solides", 2, t[4]); set("solides", 3, t.slice(0, 4).concat([P1(prismeFil, "arêtes par sorte, fil utilisé, reste", "côté × 12", "fil − (côté + hauteur)")])); tech("solides", 2, "prisme-fil"); }
  { const t = A9.tradexpr[3]; more("tradexpr", 2, t[1], t[2], t[3]); set("tradexpr", 3, [t[0], P1(phraseInv, "défaire, de la dernière à la première", "appliquer la phrase au résultat", "défaire dans l'ordre de la phrase"), P1(deuxPh, "traduire, calculer, soustraire", "calculer dans l'ordre des nombres", "même résultat")]); tech("tradexpr", 3, "phrase-inverse", "phrase-quotient", "deux-phrases"); }
  // prio (enseignant, 16.12 soir, prio-3-83d6f8 : « pas niv 3 même en 9e ! ») : calculs nus → N2 ; N3 = problèmes à écrire en une ligne
  const L1 = (ctx, q, v, sol, ex, g, tr) => { const o = shf(ex); return PL9(() => V(ctx, q, v, sol, g, tr), "Quel calcul en une ligne ?", o, o.indexOf(ex[0]) + 1)(); };
  const cine = () => { const a = R.int(2, 4), e = R.int(2, 5), p = R.int(14, 19), d = R.int(3, 6), r = pk([5, 10, 15]), v = a * p + e * (p - d) - r;
    return L1("cinema", "Au cinéma vont " + M(a) + " adultes et " + M(e) + " enfants. Une place adulte coûte " + M(p) + " CHF ; une place enfant coûte " + M(d) + " CHF de moins. Un bon retire " + M(r) + " CHF du total. Combien paient-ils (en CHF) ?", v,
      "En une ligne : " + M(a + " \\cdot " + p + " + " + e + " \\cdot (" + p + " - " + d + ") - " + r + " = " + v) + " CHF.",
      [a + " · " + p + " + " + e + " · (" + p + " − " + d + ") − " + r, a + " · " + p + " + " + e + " · " + p + " − " + d + " − " + r, "(" + a + " + " + e + ") · " + p + " − " + d + " − " + r],
      [GS("Place enfant (CHF) ?", p - d, M(p + " - " + d + " = " + (p - d)) + "."), GS("Total avant le bon (CHF) ?", v + r, M(a * p + " + " + e * (p - d) + " = " + (v + r)) + "."), GS("Prix payé (CHF) ?", v, M(v) + ".")],
      [TR(a * p + e * p - d - r, "La réduction vaut pour chaque place enfant : il faut des parenthèses."), TR(v + r, "N'oublie pas le bon.")]); };
  const gateau = () => { const n = pk([3, 4, 5]), b = R.int(2, 4), k = n + R.int(1, 3), G = n * R.int(6, 12) - k * b, v = (G + k * b) / n; if (G < 12) return null;
    return L1("partage-gateau", M(n) + " amis achètent un gâteau à " + M(G) + " CHF et " + M(k) + " boissons à " + M(b) + " CHF. Ils partagent la dépense à parts égales. Combien paie chacun (en CHF) ?", v,
      "En une ligne : " + M("(" + G + " + " + k + " \\cdot " + b + ") \\div " + n + " = " + (G + k * b) + " \\div " + n + " = " + v) + " CHF.",
      ["(" + G + " + " + k + " · " + b + ") ÷ " + n, G + " + " + k + " · " + b + " ÷ " + n, "(" + G + " + " + k + ") · " + b + " ÷ " + n],
      [GS("Dépense totale (CHF) ?", G + k * b, M(G + " + " + k + " \\cdot " + b + " = " + (G + k * b)) + "."), GS("Part de chacun (CHF) ?", v, M(v) + ".")],
      [TR(r6(G + (k * b) / n), "Toute la dépense se partage : mets des parenthèses."), TR(G + k * b, "C'est la dépense totale ; partage-la.")]); };
  const monnaie = () => { const B = pk([20, 50, 100]), n = R.int(2, 6), p = R.int(2, 7), k = R.int(2, 4), c = R.int(1, 3), u = n * p + k * c, v = B - u; if (v < 3) return null;
    return L1("rendu-monnaie", "Avec un billet de " + M(B) + " CHF, Noé achète " + M(n) + " cahiers à " + M(p) + " CHF et " + M(k) + " stylos à " + M(c) + " CHF. Combien lui rend-on (en CHF) ?", v,
      "En une ligne : " + M(B + " - (" + n + " \\cdot " + p + " + " + k + " \\cdot " + c + ") = " + B + " - " + u + " = " + v) + " CHF.",
      [B + " − (" + n + " · " + p + " + " + k + " · " + c + ")", B + " − " + n + " · " + p + " + " + k + " · " + c, "(" + B + " − " + n + ") · " + p + " + " + k + " · " + c],
      [GS("Dépense (CHF) ?", u, M(n + " \\cdot " + p + " + " + k + " \\cdot " + c + " = " + u) + "."), GS("Monnaie (CHF) ?", v, M(v) + ".")],
      [TR(B - n * p + k * c, "Toute la dépense se retire du billet : il faut des parenthèses."), TR(u, "C'est la dépense ; on demande la monnaie.")]); };
  { const t = A9.prio[3].filter((f) => f !== sortieCl); more("prio", 2, ...t); set("prio", 3, [sortieCl, rt(cine), rt(gateau), rt(monnaie)]); tech("prio", 3, "cinema", "partage-gateau", "rendu-monnaie"); }
  set("aire1", 3, A9.aire1[3].map((f) => (f === rectAireLong ? P1(rectAireLong, "longueur, tour, moins l'entrée", "aire ÷ 4", "aire − entrée") : f)));
  /* 17.12 (/contenu, rapport contenu_figures9_17-12, À décider n° 1, reco appliquée d'office : « suis tes recos ») : grille, N3 de
     géométrie SANS figure (croquis de l'élève). perim coin et aire1 tri-unites restent au N3 sans figure (vrais problèmes, aire1 n'a
     que 4 formes au N3) ; aire2 para-oblique et solides fil-pave quittent le N3 (ci-dessus) et restent au N2 avec leur figure ;
     symetries (sym-c, v27-sym-axe-h) gardent leur repère. */
  { const nf = (f) => Object.assign(() => { const q = f(); if (q) { delete q.fig; q.q = String(q.q).replace(/\s*\(voir la figure\)/g, ""); } return q; }, f);
    for (const id of ["perim", "aire1"]) set(id, 3, A9[id][3].map(nf)); }
  // ===================== 17.12 (/contenu, attributs 9e, MUST 3) : déplacements nets après lecture des 802 formes =====================
  /* Rapport : tools/archive/contenu_attributs9_17-12.md ; attributs : tools/diff_attr.json (source « lu »). Seulement des formes
     clairement mal classées : automatisme servi au N3, N1 plus dur que le N2, même énoncé servi au N1 et au N3. Listes 9e seulement
     (A9) ; une forme retirée d'un niveau y rend null (le niveau tire une autre de ses formes). */
  const hors = (id, lv, ...ctxs) => set(id, lv, A9[id][lv].map((f) => () => { const q = f(); return q && ctxs.includes(q.ctx) ? null : q; }));
  hors("dec10", 3, "par-quel-01"); more("dec10", 1, B("dec10", 3, /Par quel nombre/, "par-quel-01")); /* facteur 0,001 : même geste que par-quel */
  hors("fracper", 3, "dix-x"); more("fracper", 2, dixX); /* 10x − x avec x donné : une soustraction guidée */
  hors("litelab", 3, "erreur-ecriture"); more("litelab", 1, convErr); /* réduire un produit (QCM) : automatisme */
  hors("relrep", 3, "repere-dist", "milieu"); hors("relrep", 1, "milieu"); more("relrep", 2, repereDist, B("relrep", 3, /égale distance/, "milieu"));
  hors("perim", 1, "piquets"); more("perim", 2, piquets); /* tour fermé (intervalles) : piège, deux étapes */
  hors("volpave", 1, "pave-hauteur"); more("volpave", 2, B("volpave", 1, /a un volume/, "pave-hauteur")); /* inverse : aire de la base puis division */
  hors("decprob", 1, "rendu-simple"); more("decprob", 2, rendu1); /* produit puis rendu : deux étapes */
  hors("aire3", 1, "maison"); more("aire3", 2, B("aire3", 1, /surmonté d'un triangle/, "maison")); /* carré + triangle : deux formules */
  hors("aire2", 1, "tri-piege"); hors("aire2", 3, "tri-piege"); const triP = B("aire2", 3, /Un triangle a une base/, "tri-piege"), triNb = (q) => (String(q.q).replace(/\{,\}/g, ".").replace(/(\d),(\d)/g, "$1.$2").match(/\d+(?:\.\d+)?/g) || []).map(Number);
  more("aire2", 2, rt(() => { const q = triP(); if (!q) return null; const [b, s, h] = triNb(q); return Math.sqrt(s * s - h * h) < b ? q : null; })); /* même énoncé N1 / N3 : piège hauteur / côté ; au N2, toujours avec sa figure (pied de la hauteur sur la base) */
  hors("arith", 1, "pavage"); hors("arith", 3, "pavage"); more("arith", 2, B("arith", 3, /paver/, "pavage")); /* même énoncé N1 / N3 : PGDC à reconnaître */
  hors("ulong", 1, "piste", "calc-m"); hors("ulong", 3, "piste", "calc-m"); more("ulong", 2, B("ulong", 3, /piste/, "piste"), B("ulong", 3, /Calcule en mètres/, "calc-m")); /* même énoncé N1 / N3 */
  C9.arith = ["PGDC, simplifier, PPMC", "PPMC, dénominateur commun, sachets, bus, pavage", C9.arith[2]];
  C9.perim = ["Côté manquant, erreur, carrés accolés", "Figures découpées, cadre d'une photo, piquets", C9.perim[2]];
  C9.volpave = ["Volume du cube et du pavé, aire du cube", "Aires totales, hauteur et arête, carton en litres", C9.volpave[2]];
  C9.decprob = ["Prix, masses et contenances, partage simple", C9.decprob[1], C9.decprob[2]];
  C9.aire2 = ["Parallélogramme, losange", "Losange, cerf-volant, diagonale manquante, bonne hauteur", C9.aire2[2]];
  C9.relrep = [C9.relrep[0], "Distances, écarts, valeur absolue, milieu", C9.relrep[2]];
  C9.ulong = [C9.ulong[0], "Conversions vers une unité plus grande, colis, tours de piste", "Camion chargé, monte-charge (épreuve)"];
  // ===================== 17.12 nuit (/contenu N3 9e, MUST 3) : vrais N3 des 14 notions à moins de 3 (diff_attr), déplacements N1 → N2 =====================
  /* Rapport : tools/archive/contenu_n3_9e_17-12.md. Déplacements par la règle ici ; vrais N3 neufs : chapitres à la demande en fin de fichier (poids 9e). */
  set("ordgr", 3, A9.ordgr[3].slice(1)); more("ordgr", 1, old("ordgr", 3, ["partage", "quotient"])); /* partage, quotient : arrondis dits puis une division = automatisme (N1) */
  hors("utemps", 1, "train"); more("utemps", 2, old("utemps", 1, ["train"]));
  hors("arith", 1, "ppcm"); more("arith", 2, B("arith", 2, /Détermine le PPMC/, "ppcm"));
  hors("diagr", 1, "v27-moy-saut"); more("diagr", 2, old("diagr", 1, ["v27-moy-saut"])); /* N1 → N2 par la règle (deux étapes) */
  globalThis.N9 = { V, P1, TR, more, tech, pk, r6, D, Dc, F, Mi, Ni, gcd9, shf, hors, A9 };
  // ===================== enregistrement =====================
  for (const id of Object.keys(L9)) for (const lv of [1, 2, 3]) if (L9[id][lv]) { const f = () => L9[id][lv](); f.co = [9]; f.only = true; f.d9 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
  const prof9 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 9); };
  const getter = (O, id, v9) => { if (!O) return; const d = Object.getOwnPropertyDescriptor(O, id), get0 = d && d.get, v0 = d && !d.get ? d.value : undefined;
    Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof9() ? v9 : get0 ? get0() : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T9)) { if (typeof TECH !== "undefined") getter(TECH, id, T9[id]); if (typeof COMPS !== "undefined" && C9[id]) getter(COMPS, id, C9[id]); }
  /*@@REF9@@*/
  /* généré par tools/ref_co.py (LIENS9, FORMES9) : rattachements de 9e propres au paquet 9s */
  if (typeof REF_CO !== "undefined") { Object.assign(REF_CO.q, {"9NO1.01":["decread","numer"],"9NO1.02":["decread"],"9NO1.03":["decread"],"9NO1.04":["deccomp"],"9NO1.05":["deccomp"],"9NO1.06":["decarr"],"9NO1.07":["decarr"],"9NO2.01":["tradexpr"],"9NO2.02":["ordgr"],"9NO2.03":["decadd"],"9NO2.04":["dec10"],"9NO2.05":["decmul"],"9NO2.06":["decdiv"],"9NO2.07":["decprob"],"9NO2.08":["prio"],"9NO3.01":["pow9"],"9NO3.02":["prio"],"9NO3.03":["tradexpr"],"9GM1.01":["ulong"],"9GM1.02":["ulong"],"9GM1.03":["uaire"],"9GM1.04":["uvol"],"9GM1.05":["utemps"],"9GM1.06":["ulong","uvol","utemps"],"9ES1.04":["angtype"],"9ES1.05":["angtype"],"9ES2.02":["quadri"],"9ES3.01":["angtri"],"9ES3.06":["angtri"],"9NO4.01":["multdiv"],"9NO4.02":["divcrit"],"9NO4.03":["premiers"],"9NO4.04":["arith"],"9NO4.05":["arith"],"9GM2.01":["perim"],"9GM2.02":["aire1"],"9GM2.03":["aire2"],"9GM2.04":["aire3"],"9NO5.01":["relrep"],"9NO5.02":["relrep"],"9NO5.03":["reladd"],"9NO5.04":["reladd"],"9ES4.01":["solides"],"9GM3.01":["volpave"],"9NO6.01":["fracrep"],"9NO6.02":["fracrep"],"9NO6.03":["fracsimp"],"9NO6.04":["fracconv"],"9NO6.05":["fracper"],"9NO6.06":["fracper"],"9NO6.07":["fractout"],"9NO6.08":["fracadd"],"9NO6.09":["fractout","fracadd"],"9FA1.01":["proptab","prop"],"9FA1.02":["prop","proptab"],"9FA1.03":["change"],"9FA1.04":["agrand"],"9FA2.01":["litelab"],"9FA2.02":["valnum"],"9FA2.03":["litelab"],"9ES5.01":["symetries","isom"],"9DO1.01":["diagr","fctlec"]});
    Object.assign(REF_CO.f, {"9GM1.04":{"uvol":["cap","vol-cap","vol","somme-cap","intrus","bouteilles","egal-qcm","verres","aquarium","doses","vidange","citerne"]},"9GM1.05":{"utemps":["cuisine","jeu","conv","train","batterie","match","car","rando","video","course","gps","appli","film","musique","natation","train-h","marathon-s","conv-s","erreur","car-h","avion-h","trajet","concert","film-s","concert-s","hms","geneve-dec","rando-dec","serie-dec","tournoi","depart-differe"]},"9NO1.01":{"decread":["rang","virgule","devinette","cartes"]},"9NO1.02":{"decread":["frac-dec","dec-frac","nb-parts","fd-den","fd-qcm","fd-intrus","fd-ampl","fd-compare","fd-mesure","fd-somme","manque"]},"9NO1.03":{"decread":["decomp-mots","decomp-frac","decomp-dizaines","decomp-produits","ajout","milliemes"]},"9NO1.04":{"deccomp":["droite","milieu","graduation-pas","droite-lettre","droite-placer","droite-ecart","droite-frac","droite-reperes","droite-cm"]},"9NO1.05":{"deccomp":["deux","plusgrand","somme-compare","ranger","ecritures","entre","suivant","egaux","chiffre-manquant","classement","concours"]},"9NO1.06":{"decarr":["encadrer","encadrer-dizaine","defaut-exces","plusgrand-arr","pluspetit-arr","arr-max-total"]},"9NO1.07":{"decarr":["arr-dixieme","arr-unite","arr-centieme","retenue","arr-piege","dizaine-centaine","dizaine-centaine-1","prix-arr","double-arr"]},"9NO2.01":{"tradexpr":["vocabulaire","double-somme","triple-diff","quotient-somme","somme-produit","prod-somme-diff","diff-prod-quot","moitie-produit","livret"]},"9NO2.08":{"prio":["calculatrice","barre","gauche-droite","touches","calc-carre","calc-paren","calc-quotient","calc-estimer","calc-puiss"]},"9NO3.02":{"prio":["div","pm","2prod","gauche-droite","longue","paren","crochet","barre","crochet3","carre-pos","quotient-carre","puiss-dec","puiss-epreuve","achat","piscine","taxi","erreur","prio-cible","sortie-classe","cinema","partage-gateau","rendu-monnaie","camp-car"]},"9NO3.03":{"tradexpr":["somme-produit","triple-diff","double-somme","quotient-somme","prod-somme-diff","diff-prod-quot","moitie-produit","litteral","carre-diff","diff-carre","moitie-carre","carre-somme2","carre-somme","somme-carres","choisir-expr","programme-inverse","phrase-inverse","phrase-quotient","deux-phrases"]},"9GM1.01":{"ulong":["conv-long","calc-m","intrus","piste","comparer","mixte","pas","bobine"]},"9GM1.02":{"ulong":["conv-masse","colis","camion","comparer","mixte","monte-charge"]},"9GM1.06":{"ulong":["piste","colis","camion","pas","monte-charge","bobine"],"uvol":["bouteilles","somme-cap","citerne"],"utemps":["trajet-s","match","train","cuisine","train-h","car-h","avion-h","tournoi","depart-differe"]},"9ES1.04":{"angtype":["bissectrice","mediatrice-perimetre","bissectrice-inverse","med-definition","med-propriete","med-distance","med-milieu","bis-triangle","med-equidistant"]},"9ES1.05":{"angtype":["aigus","obtus","droits-plats","plat","droit","tour-4","tour-3","pizza","nature","horloge","tour-parts","rentrant"]},"9ES3.01":{"angtri":["isocele","sommet","iso-ecart","type-tri","rect-aigu","nature-cotes","equi-perim","possible","axes","ext-iso"]},"9ES3.06":{"angtri":["triangle","exterieur","proportion","ecarts","rect-aigu","quadrilatere","parallelogramme","trapeze","trois-egaux","quad-parts"]},"9NO4.04":{"arith":["pgdc","simp-pgdc","grand-div","ppcm","ppcm-denom","ppcm-multiple","pgdc-facteurs","ppcm-facteurs","produit"]},"9NO4.05":{"arith":["sachets","bus","pavage","bouquets","rangs","morceaux","restes","rectangles","equipes"]},"9NO5.01":{"relrep":["v27-rel-gauche","distance","v27-rel-alti","monte","repere-dist","milieu","v27-rel-plongeurs","v27-rel-tiers","milieu-b","quadrant","repere-aire"]},"9NO5.02":{"relrep":["v27-releves","v27-voisin","plus-grand","plus-petit","v27-entre","val-abs","oppose","abs-max","inegalite"]},"9NO5.03":{"reladd":["signes-contraires","meme-signe","droite","somme-dec","moins-positif","moins-negatif","erreur","simplifiee","regrouper","opposes","trou-rel"]},"9NO5.04":{"reladd":["compte","ascenseur","ecart-altitude","ecart-temperature","temperature","plongeur","solde","fuseau","golf","releves","compte-inverse","amplitude"]},"9NO6.01":{"fracrep":["repr-figure","repr-quadrillage","repr-droite","repr-droite-2","repr-placer","repr-placer-equiv","repr-unite","repr-quel-point","repr-segment","repr-cases","repr-tablette","repr-plus-un","repr-carreaux","repr-droite-inverse"]},"9NO6.02":{"fracrep":["compare-meme","compare","ranger","proche-un","encadrer","compter","approx","plus-que-un","meme-num","compte-entre","plus-grande"]},"9NO6.05":{"fracper":["rang-frac","periode-long","groupe-deux","rang-groupe","notation","fini-periodique","arrondi-per","compare-per","partage","rang-loin","ruban-per"]},"9NO6.06":{"fracper":["per-entier","somme-neuviemes","complement-per","tiers","dix-x","neuf-periode","fois-neuf","somme-per","per-choix","per-simplifier","per-note"]},"9NO6.07":{"fractout":["de-nombre","trajet","minutes","gateau","reservoir-reste","garcons","erreur","masse","de-fraction","reste-simple","trois-parts","reste-du-reste"]},"9NO6.08":{"fracadd":["meme","multiple","entier","entier-moins","ppcm","trois","trois-pos","erreur","complement"]},"9NO6.09":{"fractout":["nombre","argent","capacite","tout-unite","tout-reste"],"fracadd":["fete","reservoir","trajet","jardin","budget","pied","manquant","reste-total","club-ecart","expose-min"]},"9FA1.01":{"proptab":["reco-tab","coef-prix","mult-par","coef","reco-propriete","reco-promo","reco-quel-tableau","reco-corriger","coef-inverse"],"prop":["reco","taxi-non-prop"]},"9FA1.02":{"prop":["pommes","cahiers","tissu","conso","robinet","recette","machine","imprimante","prix-decimal","recette-max","autonomie"],"proptab":["tab-1","tab-2","par-personne","complete","complete-somme","tab-inverse"]},"9FA2.01":{"litelab":["phrase","carre","phrase-somme","plus-court","puissance-qcm","sens","conv-carre","conv-parenth","erreur-ecriture"]},"9FA2.03":{"litelab":["aire","pave","decoupe","entiers","prix","suite-expression","perim-expr","billets","pave-total","allee","sortie","programme-expr"]},"9DO1.01":{"diagr":["barres","secteur-effectif","moyenne","v27-moy-somme","v27-moy-lecture","v27-moy-vélo","v27-moy-saut","notes","moy-atteindre","moy-correction","moy-groupes"],"fctlec":["lire-max","duree-hausse","lire-image","difference","quand-valeur","coef-graphe","taux-moyen","variation-totale","coef-inverse","tarif-lu","lire-image-1","lire-max-1","valeur-max-1"]}}); }
  /*@@FIN REF9@@*/
})();

// ======================= 01.12 : défis (niveau 4) de 9e au niveau de la 9e (paquet 9s : 9e seule, pour le poids) =======================
(() => {
  if (typeof PROBX === "undefined") return;
  const ri = R.int, pk = R.pick;
  const r6 = (v) => Math.round(v * 1e6) / 1e6;
  const N = (v) => { const [i, f] = String(r6(v)).split("."); return (Math.abs(+i) >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i) + (f ? "{,}" + f : ""); };
  const PB = (q, parts, hints, sol) => ({ q, hints, sol,
    parts: parts.map(([label, value, rd]) => ({ label, spec: Object.assign({ kind: "value", value: Math.abs(value - r6(value)) < 1e-9 ? r6(value) : value /* fraction (2/9) gardée exacte */ }, rd ? { round: rd } : {}) })) });
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => (a * b) / gcd(a, b);
  const CX = (cx, q) => Object.assign(q, { ctx: cx });
  // ===================== 01.12 : défis de 9e au niveau de la 9e (co [9]) =====================
  /* Audit des niveaux 4 servis en 9e (sonde tests/_d9.html, sans graine, comme dans l'app) : formes hors programme de 9e
     écartées par HORS_CO[9] (src/engine.js) — produit de relatifs (tradexpr), racine carrée (valnum chute / freinage),
     équation (litelab), périodes de deux chiffres et périodes mixtes (fracper, fracconv), composée de symétries (isom) —
     et remplacées ici ; notions à une seule forme (arith, utemps) ou deux (angtri, isom) complétées. Valeurs naturelles ou
     décimales positives, pas de produit de relatifs, pas d'équation (réponses par calcul direct ou opérations inverses). */
  /* g.co : défi réservé à la 9e, marqué aussi sur la fonction (tools/poids.py ordre : registre PROBX restreint aux défis
     utilisables par la classe, comme VAR / VARX ; ce paquet 9s n'est pas chargé en 10e–11e). */
  const PX9 = (id, f) => { const g = () => Object.assign(f(), { co: [9] }); g.co = [9]; (PROBX[id] = PROBX[id] || []).push(g); };
  const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- valnum : formules à une ou deux lettres, substitution de naturels et de décimaux ----------
  PX9("valnum", () => {
    const cx = pk(["pointure", "fahrenheit-c", "pizzas"]);
    if (cx === "pointure") { const L1 = pk([22, 23, 24, 25, 27]), L2 = pk([24.5, 25.5, 26.5, 28.5]), k = pk([2, 4, 6]), P = (L) => r6(1.5 * (L + 1.5));
      return CX(cx, PB("En Europe, la pointure " + M("P") + " d'une chaussure se calcule à partir de la longueur du pied " + M("L") + " (en cm) : " + M("P = 1{,}5 \\cdot (L + 1{,}5)") + ".",
        [["a) P pour L = " + L1 + " cm", P(L1)], ["b) P pour L = " + String(L2).replace(".", ",") + " cm", P(L2)], ["c) Le pied grandit de " + k + " cm. De combien la pointure augmente-t-elle ?", r6(1.5 * k)]],
        ["Remplace L par sa valeur ; calcule d'abord la parenthèse.", "c) Essaie avec deux longueurs qui diffèrent de " + k + " cm et compare les pointures."],
        "a) " + M("1{,}5 \\cdot (" + L1 + " + 1{,}5) = 1{,}5 \\cdot " + N(L1 + 1.5) + " = " + N(P(L1))) + ". b) " + M("1{,}5 \\cdot " + N(L2 + 1.5) + " = " + N(P(L2))) + ". c) Chaque cm de plus ajoute " + M("1{,}5") + " : " + M(k + " \\cdot 1{,}5 = " + N(1.5 * k)) + ".")); }
    if (cx === "fahrenheit-c") { const C1 = pk([15, 20, 25, 30, 35]), C2 = pk([12.5, 22.5, 37.5]), k = pk([5, 10, 15, 20]), F = (C) => r6(1.8 * C + 32);
      return CX(cx, PB("Aux États-Unis, la température se mesure en degrés Fahrenheit : " + M("F = 1{,}8 \\cdot C + 32") + ", où " + M("C") + " est la température en degrés Celsius.",
        [["a) F pour C = " + C1 + " °C", F(C1)], ["b) F pour C = " + String(C2).replace(".", ",") + " °C", F(C2)], ["c) La température monte de " + k + " °C. De combien de °F monte-t-elle ?", r6(1.8 * k)]],
        ["Multiplie d'abord, puis ajoute 32 (priorité des opérations).", "c) Le « + 32 » ne change pas : seule la partie 1,8 · C augmente."],
        "a) " + M("1{,}8 \\cdot " + C1 + " + 32 = " + N(1.8 * C1) + " + 32 = " + N(F(C1))) + ". b) " + M("1{,}8 \\cdot " + N(C2) + " + 32 = " + N(F(C2))) + ". c) " + M("1{,}8 \\cdot " + k + " = " + N(1.8 * k)) + " °F."));
    }
    const pz = pk([13, 14, 15, 16]), bo = pk([3.5, 4, 4.5]), lv = pk([5, 6, 8]), P = (a, b) => r6(pz * a + bo * b + lv), [a1, b1] = pk([[2, 3], [3, 2], [2, 4]]), [a2, b2] = pk([[5, 6], [6, 4], [4, 7]]);
    return CX(cx, PB("Une pizzeria livre à domicile. Le prix d'une commande (en CHF) est " + M("P = " + pz + " \\cdot p + " + N(bo) + " \\cdot b + " + lv) + ", où " + M("p") + " est le nombre de pizzas et " + M("b") + " le nombre de boissons.",
      [["a) Prix pour p = " + a1 + " et b = " + b1 + " (CHF)", P(a1, b1)], ["b) Prix pour p = " + a2 + " et b = " + b2 + " (CHF)", P(a2, b2)], ["c) Combien la commande b) coûte-t-elle de plus que la commande a) (CHF) ?", r6(P(a2, b2) - P(a1, b1))]],
      ["Remplace p et b, multiplie, puis additionne (sans oublier la livraison).", "c) Soustrais les deux prix."],
      "a) " + M(pz + " \\cdot " + a1 + " + " + N(bo) + " \\cdot " + b1 + " + " + lv + " = " + N(P(a1, b1))) + ". b) " + M(pz + " \\cdot " + a2 + " + " + N(bo) + " \\cdot " + b2 + " + " + lv + " = " + N(P(a2, b2))) + ". c) " + M(N(P(a2, b2)) + " - " + N(P(a1, b1)) + " = " + N(r6(P(a2, b2) - P(a1, b1)))) + " CHF (la livraison se compense)."));
  });

  // ---------- litelab : élaborer et utiliser une expression (sans équation ni réduction) ----------
  PX9("litelab", () => {
    const cx = pk(["allumettes", "tables", "cinema"]);
    if (cx === "allumettes") { const [nom, k, base] = pk([["carrés", 3, "4 allumettes pour le premier carré, puis 3 pour chaque carré ajouté"], ["triangles", 2, "3 allumettes pour le premier triangle, puis 2 pour chaque triangle ajouté"], ["hexagones", 5, "6 allumettes pour le premier hexagone, puis 5 pour chaque hexagone ajouté"]]);
      const n1 = ri(4, 9), n2 = ri(15, 30), f = (n) => k * n + 1; let Mx; do { Mx = ri(60, 130); } while ((Mx - 1) % k === 0 || Mx === f(n2)); const c = Math.floor((Mx - 1) / k), de = nom === "hexagones" ? "d'" : "de ";
      return CX(cx, PB("On aligne des " + nom + " faits d'allumettes, côte à côte (deux voisins partagent une allumette) : " + base + ". Pour " + M("n") + " " + nom + ", il faut " + M(k + "n + 1") + " allumettes.",
        [["a) Nombre d'allumettes pour " + n1 + " " + nom, f(n1)], ["b) Nombre d'allumettes pour " + n2 + " " + nom, f(n2)], ["c) Avec " + Mx + " allumettes, combien " + de + nom + " complets peut-on aligner au maximum ?", c]],
        ["Remplace n par le nombre de " + nom + " dans " + M(k + "n + 1") + ".", "c) Enlève l'allumette du début, puis cherche combien de fois " + k + " allumettes il reste (division, partie entière)."],
        "a) " + M(k + " \\cdot " + n1 + " + 1 = " + f(n1)) + ". b) " + M(k + " \\cdot " + n2 + " + 1 = " + f(n2)) + ". c) " + M(Mx + " - 1 = " + (Mx - 1)) + " ; " + M((Mx - 1) + " \\div " + k) + " donne " + c + " (reste " + ((Mx - 1) % k) + ") : " + c + " " + nom + " (" + f(c) + " allumettes).")); }
    if (cx === "tables") { const n1 = pk([5, 6, 7, 8, 9]), G = ri(23, 49), t = Math.ceil((G - 2) / 2), add = pk([3, 4, 5]);
      return CX(cx, PB("Pour un repas, on met des tables carrées bout à bout en une longue rangée. Une table seule offre 4 places ; avec " + M("n") + " tables en rangée, il y a " + M("2n + 2") + " places.",
        [["a) Nombre de places avec " + n1 + " tables", 2 * n1 + 2], ["b) On ajoute " + add + " tables à la rangée. Combien de places de plus ?", 2 * add], ["c) Combien de tables faut-il au minimum, en une rangée, pour " + G + " invités ?", t]],
        ["Chaque table a 2 places sur les grands côtés, plus 1 place à chaque bout de la rangée.", "c) Retire les 2 places des bouts, puis 2 places par table : arrondis vers le haut."],
        "a) " + M("2 \\cdot " + n1 + " + 2 = " + (2 * n1 + 2)) + ". b) Chaque table ajoute 2 places : " + M("2 \\cdot " + add + " = " + 2 * add) + ". c) " + M("(" + G + " - 2) \\div 2 = " + N((G - 2) / 2)) + " : " + t + " tables (" + (2 * t + 2) + " places)."));
    }
    const pa = pk([14, 15, 16, 18]), pe = pk([8, 9, 10, 11]), P = (a, e) => pa * a + pe * e, [a1, e1] = pk([[2, 3], [2, 2], [1, 3]]), [a2, e2] = pk([[3, 5], [4, 6], [5, 8]]);
    return CX(cx, PB("Au cinéma, une place adulte coûte " + pa + " CHF et une place enfant " + pe + " CHF. Pour " + M("a") + " adultes et " + M("e") + " enfants, le prix total est " + M(pa + "a + " + pe + "e") + ".",
      [["a) Prix pour a = " + a1 + " et e = " + e1 + " (CHF)", P(a1, e1)], ["b) Prix pour a = " + a2 + " et e = " + e2 + " (CHF)", P(a2, e2)], ["c) Combien le groupe b) paie-t-il de plus que le groupe a) (CHF) ?", P(a2, e2) - P(a1, e1)]],
      ["Remplace a et e par leurs valeurs : " + M(pa + "a") + " veut dire " + M(pa + " \\cdot a") + ".", "c) Soustrais les deux prix."],
      "a) " + M(pa + " \\cdot " + a1 + " + " + pe + " \\cdot " + e1 + " = " + P(a1, e1)) + ". b) " + M(pa + " \\cdot " + a2 + " + " + pe + " \\cdot " + e2 + " = " + P(a2, e2)) + ". c) " + M(P(a2, e2) + " - " + P(a1, e1) + " = " + (P(a2, e2) - P(a1, e1))) + " CHF."));
  });

  // ---------- tradexpr : programme de calcul avec des nombres positifs ----------
  PX9("tradexpr", () => {
    const m = pk([2, 4, 6]), a = pk([4, 6, 8, 10]), x1 = ri(3, 9), x2 = pk([2.5, 4.5, 7.5, 1.5]), f = (x) => r6((m * x + a) / 2 - x);
    return CX("programme-pos", PB("Programme de calcul : « Choisis un nombre. Multiplie-le par " + m + ". Ajoute " + a + ". Divise le résultat par 2. Soustrais le nombre choisi. »",
      [["a) Résultat quand on choisit " + x1, f(x1)], ["b) Résultat quand on choisit " + String(x2).replace(".", ","), f(x2)], ["c) Résultat quand on choisit 100", f(100)]],
      ["Fais les étapes dans l'ordre, sans en sauter.", "Compare le résultat au nombre choisi : que remarques-tu ?"],
      "a) " + M(x1 + " \\cdot " + m + " = " + m * x1) + ", " + M("+ " + a + " = " + (m * x1 + a)) + ", " + M("\\div 2 = " + N((m * x1 + a) / 2)) + ", " + M("- " + x1 + " = " + N(f(x1))) + ". b) " + M(N(f(x2))) + ". c) " + M(N(f(100))) + "." + (m === 2 ? " Le résultat vaut toujours " + a / 2 + ", quel que soit le nombre choisi." : " Le résultat dépasse toujours le nombre choisi de la même façon.")));
  });

  // ---------- fracper : périodes d'un chiffre (neuvièmes, tiers) ----------
  PX9("fracper", () => {
    const cx = pk(["neuviemes", "entier", "irreductible"]), dg = (c) => M("0{,}" + String(c).repeat(3) + "\\ldots");
    if (cx === "neuviemes") { const [a, b] = pk([[4, 2], [5, 2], [5, 3], [6, 2]]);
      return CX(cx, PB("On sait que " + M("\\frac{1}{9} = 0{,}111\\ldots") + " (le chiffre 1 se répète sans fin) ; de même, " + M("\\frac{2}{9} = 0{,}222\\ldots") + ".",
        [["a) Écris " + dg(b) + " sous forme de fraction (tape la fraction)", b / 9], ["b) Calcule " + dg(a) + " + " + dg(b) + " sous forme de fraction (tape la fraction)", (a + b) / 9], ["c) Calcule " + dg(a) + " − " + dg(b) + " sous forme de fraction (tape la fraction)", (a - b) / 9]],
        ["Le numérateur est le chiffre qui se répète, le dénominateur est 9.", "b) et c) : chiffre par chiffre, il n'y a pas de retenue ; ou bien additionne (soustrais) les fractions."],
        "a) " + M("\\frac{" + b + "}{9}") + ". b) " + M("0{,}" + String(a + b).repeat(3) + "\\ldots = \\frac{" + (a + b) + "}{9}") + ". c) " + M("0{,}" + String(a - b).repeat(3) + "\\ldots = \\frac{" + (a - b) + "}{9}") + ((a - b) % 3 === 0 ? M(" = \\frac{" + (a - b) / 3 + "}{3}") : "") + "."));
    }
    if (cx === "entier") { const k = ri(1, 4), c = pk([2, 4, 5, 7, 8]), d = pk([1, 2, 4].filter((x) => x < c));
      return CX(cx, PB("Écrire un nombre périodique (un seul chiffre qui se répète) sous forme de fraction.",
        [["a) Écris " + dg(c) + " sous forme de fraction (tape la fraction)", c / 9], ["b) Écris " + M(k + "{,}" + String(c).repeat(3) + "\\ldots") + " sous forme de fraction (tape la fraction)", (9 * k + c) / 9], ["c) Calcule " + M(k + "{,}" + String(c).repeat(3) + "\\ldots") + " − " + dg(d) + " sous forme de fraction (tape la fraction)", (9 * k + c - d) / 9]],
        [M("0{,}" + String(c).repeat(3) + "\\ldots = \\frac{" + c + "}{9}") + ".", "b) " + M(k + " = \\frac{" + 9 * k + "}{9}") + " : ajoute les deux fractions."],
        "a) " + M("\\frac{" + c + "}{9}") + ". b) " + M(k + " + \\frac{" + c + "}{9} = \\frac{" + 9 * k + "}{9} + \\frac{" + c + "}{9} = \\frac{" + (9 * k + c) + "}{9}") + ". c) " + M("\\frac{" + (9 * k + c) + "}{9} - \\frac{" + d + "}{9} = \\frac{" + (9 * k + c - d) + "}{9}" + ((9 * k + c - d) % 3 === 0 ? " = " + ((9 * k + c - d) % 9 === 0 ? (9 * k + c - d) / 9 : "\\frac{" + (9 * k + c - d) / 3 + "}{3}") : "")) + "." /* 14.12 (lecteur critique 9 ch8) : « 30/9 » laissé non simplifié */));
    }
    const c = pk([3, 6]), k = pk([1, 2]), e = pk([3, 6].filter((x) => x !== c)), g = (n) => { const q = n % 3 === 0 ? [n / 3, 3] : [n, 9]; return "\\frac{" + q[0] + "}{" + q[1] + "}"; };
    return CX(cx, PB("Simplifier : on écrit des nombres périodiques sous forme de fraction <b>irréductible</b>.",
      [["a) Écris " + dg(c) + " sous forme de fraction irréductible (tape la fraction)", c / 9], ["b) Écris " + M(k + "{,}" + String(e).repeat(3) + "\\ldots") + " sous forme de fraction irréductible (tape la fraction)", (9 * k + e) / 9], ["c) Calcule " + dg(c) + " + " + M(k + "{,}" + String(e).repeat(3) + "\\ldots") + " (fraction ou nombre entier)", (9 * k + e + c) / 9]],
      [M("0{,}" + String(c).repeat(3) + "\\ldots = \\frac{" + c + "}{9}") + " : simplifie par 3.", "c) Additionne les deux fractions de b) et a)."],
      "a) " + M("\\frac{" + c + "}{9} = " + g(c)) + ". b) " + M(k + " + \\frac{" + e + "}{9} = \\frac{" + (9 * k + e) + "}{9} = " + g(9 * k + e)) + ". c) " + M("\\frac{" + c + "}{9} + \\frac{" + (9 * k + e) + "}{9} = \\frac{" + (9 * k + e + c) + "}{9} = " + (k + 1)) + " : un nombre entier !"));
  });

  // ---------- fracconv : fraction, décimal, pourcentage ----------
  PX9("fracconv", () => {
    /* 01.12 soir (enseignant : « magasins » écarté de la 9e, pourcentages successifs) : 3e contexte de 9e, trajets d'une classe */
    if (R.rand() < 0.5) { let f, dv, Nn; do { f = pk([[3, 8], [2, 5], [3, 10], [1, 4]]); dv = pk([0.2, 0.25, 0.3, 0.35]); Nn = pk([20, 24, 40, 60, 80]); } while (f[0] / f[1] + dv > 0.85 || (Nn * f[0]) % f[1] || !Number.isInteger(r6(Nn * dv)));
      const pa = r6((100 * f[0]) / f[1]), pv = r6(100 - pa - 100 * dv);
      return CX("trajets", PB("Dans une école de " + M(N(Nn * 10)) + " élèves, " + M("\\frac{" + f[0] + "}{" + f[1] + "}") + " des élèves viennent à pied, " + M(N(dv)) + " des élèves viennent en bus et les autres à vélo.",
        [["a) Pourcentage des élèves qui viennent à pied (%)", pa], ["b) Nombre d'élèves qui viennent en bus", r6(Nn * 10 * dv)], ["c) Pourcentage des élèves qui viennent à vélo (%)", pv]],
        ["Une fraction en % : divise le numérateur par le dénominateur, puis multiplie par 100.", "c) Le total fait 100 % : enlève les deux autres pourcentages."],
        "a) " + M("\\frac{" + f[0] + "}{" + f[1] + "} = " + N(f[0] / f[1]) + " = " + N(pa) + "\\,\\%") + ". b) " + M(N(dv) + " \\cdot " + N(Nn * 10) + " = " + N(r6(Nn * 10 * dv))) + " élèves. c) " + M("100 - " + N(pa) + " - " + N(r6(100 * dv)) + " = " + N(pv)) + " %.")); }
    const [n1, d1] = pk([[18, 24], [21, 28], [27, 36], [14, 20], [33, 44]]), dv = pk([0.7, 0.65, 0.8, 0.85]), p = pk([65, 72, 85, 90]), T = pk([40, 50, 60]);
    const pct = r6((100 * n1) / d1);
    return CX("test-trois", PB("Trois élèves comparent leurs résultats à un test : la première a réussi " + M("\\frac{" + n1 + "}{" + d1 + "}") + " du test, le deuxième " + M(N(dv)) + " du test et la troisième " + M(p + "\\,\\%") + ".",
      [["a) Résultat de la première, en %", pct], ["b) Résultat du deuxième, en %", r6(dv * 100)], ["c) Le test est noté sur " + T + " points. Combien de points la troisième a-t-elle obtenus ?", r6((p * T) / 100)]],
      ["Une fraction en % : simplifie-la ou divise le numérateur par le dénominateur, puis multiplie par 100.", "c) " + p + " % de " + T + " : " + M(T + " \\cdot " + N(p / 100)) + "."],
      "a) " + M("\\frac{" + n1 + "}{" + d1 + "} = " + N(n1 / d1) + " = " + N(pct) + "\\,\\%") + ". b) " + M(N(dv) + " = " + N(r6(dv * 100)) + "\\,\\%") + ". c) " + M(T + " \\cdot " + N(p / 100) + " = " + N(r6((p * T) / 100))) + " points."));
  });

  // ---------- solides : cube, pavé, prisme ----------
  PX9("solides", () => {
    const cx = pk(["cubes-peints", "armature"]);
    if (cx === "cubes-peints") { const n = pk([4, 5, 6]);
      return CX(cx, PB("On assemble " + M(n + " \\cdot " + n + " \\cdot " + n) + " petits cubes identiques pour former un grand cube, puis on peint en rouge toute la surface du grand cube.",
        [["a) Nombre de petits cubes", n ** 3], ["b) Nombre de petits cubes qui ont exactement 2 faces rouges (sur les arêtes, sans les coins)", 12 * (n - 2)], ["c) Nombre de petits cubes qui ont exactement 1 face rouge", 6 * (n - 2) ** 2], ["d) Nombre de petits cubes sans aucune face rouge", (n - 2) ** 3]],
        ["Les coins ont 3 faces rouges ; un cube a 8 sommets, 12 arêtes et 6 faces.", "Sur chaque arête, enlève les 2 coins ; sur chaque face, enlève le tour. À l'intérieur, il reste un cube de " + (n - 2) + " sur " + (n - 2) + " sur " + (n - 2) + "."],
        "a) " + M(n + "^3 = " + n ** 3) + ". b) 12 arêtes, " + (n - 2) + " cubes par arête sans les coins : " + M("12 \\cdot " + (n - 2) + " = " + 12 * (n - 2)) + ". c) 6 faces, " + M((n - 2) + " \\cdot " + (n - 2)) + " cubes au milieu de chaque face : " + M("6 \\cdot " + (n - 2) ** 2 + " = " + 6 * (n - 2) ** 2) + ". d) " + M((n - 2) + "^3 = " + (n - 2) ** 3) + ". Contrôle : " + M("8 + " + 12 * (n - 2) + " + " + 6 * (n - 2) ** 2 + " + " + (n - 2) ** 3 + " = " + n ** 3) + "."));
    }
    let a, h, L, Lr, nb, rs; do { a = pk([8, 10, 12, 15]); h = pk([20, 25, 30, 35]); L = a * 6 + h * 3; Lr = pk([5, 8, 10]); nb = Math.floor((Lr * 100) / L); rs = Lr * 100 - nb * L; } while (rs < 2 || nb < 2);
    return CX(cx, PB("On fabrique l'armature en fil de fer d'un prisme droit à base triangulaire équilatérale de côté " + a + " cm et de hauteur " + h + " cm. On dispose d'un rouleau de " + Lr + " m de fil.",
      [["a) Longueur de fil pour une armature (cm)", L], ["b) Combien d'armatures complètes peut-on fabriquer avec le rouleau ?", nb], ["c) Longueur de fil qui reste (cm)", rs]],
      ["Le prisme a 9 arêtes : 6 sur les deux triangles de base, 3 verticales.", "b) Convertis le rouleau en cm, puis divise ; c) le reste de la division."],
      "a) " + M("6 \\cdot " + a + " + 3 \\cdot " + h + " = " + L) + " cm. b) " + M(Lr + " \\text{ m} = " + Lr * 100 + " \\text{ cm}") + " ; " + M(Lr * 100 + " \\div " + L) + " donne " + nb + ". c) " + M(Lr * 100 + " - " + nb + " \\cdot " + L + " = " + rs) + " cm."));
  });

  // ---------- utemps : durées en h, min, s ----------
  PX9("utemps", () => {
    const cx = pk(["relais", "tram", "playlist"]);
    if (cx === "relais") { let t, S; do { t = [0, 1, 2].map(() => ri(4, 5) * 60 + ri(11, 58)); S = t[0] + t[1] + t[2]; } while (S % 60 < 2); const ms = (x) => Math.floor(x / 60) + " min " + String(x % 60).padStart(2, "0") + " s";
      return CX(cx, PB("Au relais de la course d'école, trois coureurs font chacun une boucle, l'un après l'autre : " + ms(t[0]) + ", " + ms(t[1]) + " et " + ms(t[2]) + ".",
        [["a) Temps du premier coureur, en secondes", t[0]], ["b) Temps total de l'équipe, en secondes", S], ["c) Temps total : nombre de minutes entières", Math.floor(S / 60)], ["d) …et nombre de secondes restantes", S % 60]],
        ["1 min = 60 s : " + ms(t[0]) + " = " + Math.floor(t[0] / 60) + " · 60 + " + (t[0] % 60) + " s.", "c) et d) : divise le total par 60 ; le reste donne les secondes."],
        "a) " + M(Math.floor(t[0] / 60) + " \\cdot 60 + " + (t[0] % 60) + " = " + t[0]) + " s. b) " + M(t[0] + " + " + t[1] + " + " + t[2] + " = " + S) + " s. c) et d) " + M(S + " = " + Math.floor(S / 60) + " \\cdot 60 + " + (S % 60)) + " : " + ms(S) + "."));
    }
    if (cx === "tram") { const m = ri(1, 3), sx = pk([10, 20, 40, 50]), tr = 60 * m + sx, ar = pk([20, 30, 40]), na = ri(6, 11), seg = na - 1, inter = na - 2, T = seg * tr + inter * ar;
      return CX(cx, PB("Sur une ligne de tram, il faut " + m + " min " + sx + " s entre deux arrêts voisins, et le tram reste " + ar + " s à chaque arrêt. Léa monte au premier arrêt et descend au " + na + "e arrêt.",
        [["a) Durée entre deux arrêts voisins, en s", tr], ["b) Nombre d'arrêts où le tram s'arrête pendant son trajet (sans compter le départ et l'arrivée)", inter], ["c) Durée totale du trajet de Léa, en s", T], ["d) Durée totale, en minutes (au dixième)", r6(Math.round(T / 6) / 10), 0.1]],
        ["Entre le 1er et le " + na + "e arrêt, il y a " + seg + " trajets.", "Les arrêts intermédiaires : tous sauf le premier et le dernier."],
        "a) " + M(m + " \\cdot 60 + " + sx + " = " + tr) + " s. b) " + M(na + " - 2 = " + inter) + ". c) " + M(seg + " \\cdot " + tr + " + " + inter + " \\cdot " + ar + " = " + T) + " s. d) " + M(T + " \\div 60 \\approx " + N(Math.round(T / 6) / 10)) + " min."));
    }
    const n = ri(9, 16), d = 3 * 60 + ri(5, 55), S = n * d, tj = pk([20, 25, 30, 40]), nc = Math.floor((tj * 60) / d);
    return CX(cx, PB("Une playlist contient " + n + " chansons qui durent chacune " + Math.floor(d / 60) + " min " + (d % 60) + " s.",
      [["a) Durée d'une chanson, en s", d], ["b) Durée de toute la playlist, en s", S], ["c) Durée de la playlist : nombre de minutes entières", Math.floor(S / 60)], ["d) Combien de chansons entières peut-on écouter pendant un trajet de " + tj + " min ?", nc]],
      ["1 min = 60 s.", "d) Convertis le trajet en secondes, puis divise par la durée d'une chanson (partie entière)."],
      "a) " + M("3 \\cdot 60 + " + (d % 60) + " = " + d) + " s. b) " + M(n + " \\cdot " + d + " = " + S) + " s. c) " + M(S + " \\div 60") + " : " + Math.floor(S / 60) + " min (et " + (S % 60) + " s). d) " + M(tj * 60 + " \\div " + d) + " : " + nc + " chansons."));
  });

  // ---------- isom : symétrie d'axe vertical ou horizontal (pas de composée en 9e) ----------
  PX9("isom", () => {
    const vert = R.rand() < 0.5, A = [ri(0, 3), ri(1, 5)], B = [A[0] + ri(2, 3), A[1]], C = [A[0], A[1] + ri(2, 4)], k = (vert ? B[0] : C[1]) + ri(1, 3), im = (P) => vert ? [2 * k - P[0], P[1]] : [P[0], 2 * k - P[1]];
    const dA = vert ? 2 * (k - A[0]) : 2 * (k - A[1]), aire = ((B[0] - A[0]) * (C[1] - A[1])) / 2;
    return CX(vert ? "axe-vertical" : "axe-horizontal", PB("Dans un repère, le triangle ABC a pour sommets A(" + A[0] + " ; " + A[1] + "), B(" + B[0] + " ; " + B[1] + ") et C(" + C[0] + " ; " + C[1] + "). On lui applique la symétrie d'axe la droite " + (vert ? "verticale " : "horizontale ") + M((vert ? "x" : "y") + " = " + k) + " : il devient A'B'C'.",
      [["a) " + (vert ? "Abscisse" : "Ordonnée") + " de A'", im(A)[vert ? 0 : 1]], ["b) " + (vert ? "Abscisse" : "Ordonnée") + " de " + (vert ? "B'" : "C'"), vert ? im(B)[0] : im(C)[1]], ["c) Longueur AA' (en unités)", dA], ["d) Aire du triangle A'B'C' (en unités d'aire)", aire]],
      ["Un point et son image sont à la même distance de l'axe, de part et d'autre.", "d) Une symétrie conserve les longueurs et les aires."],
      "a) A est à " + (vert ? k - A[0] : k - A[1]) + " unités de l'axe : son image est à " + (vert ? k - A[0] : k - A[1]) + " unités de l'autre côté, " + M((vert ? "x" : "y") + " = " + im(A)[vert ? 0 : 1]) + ". b) " + (vert ? im(B)[0] : im(C)[1]) + ". c) " + M("2 \\cdot " + (dA / 2) + " = " + dA) + ". d) Même aire que ABC : " + M("\\frac{" + (B[0] - A[0]) + " \\cdot " + (C[1] - A[1]) + "}{2} = " + N(aire)) + "."));
  });

  // ---------- arith : PGDC et PPMC en situation ----------
  PX9("arith", () => {
    const cx = pk(["arbres", "cyclistes"]);
    if (cx === "arbres") { const g = pk([6, 8, 9, 12, 15]), [p, q] = pk([[7, 5], [5, 3], [7, 4], [8, 5], [9, 7]]), L = g * p, l = g * q, n = (2 * (L + l)) / g;
      return CX(cx, PB("Un terrain rectangulaire mesure " + L + " m sur " + l + " m. On plante des arbres sur tout son pourtour, régulièrement espacés, un arbre à chaque coin, en laissant entre deux arbres voisins le plus grand écart possible (un nombre entier de mètres).",
        [["a) Écart entre deux arbres voisins (m)", g], ["b) Nombre d'arbres sur un grand côté (coins compris)", p + 1], ["c) Nombre d'arbres en tout", n]],
        ["L'écart doit diviser " + L + " et " + l + " : c'est leur plus grand diviseur commun.", "c) Sur le pourtour fermé, il y a autant d'arbres que d'intervalles."],
        "a) PGDC(" + L + " ; " + l + ") = " + g + " m. b) " + M(L + " \\div " + g + " = " + p) + " intervalles, donc " + (p + 1) + " arbres. c) Pourtour " + M("2 \\cdot (" + L + " + " + l + ") = " + 2 * (L + l)) + " m ; " + M(2 * (L + l) + " \\div " + g + " = " + n) + " arbres."));
    }
    const [a, b] = pk([[6, 8], [4, 6], [8, 12], [9, 12], [10, 15], [6, 10]]), m = lcm(a, b), T = pk([90, 120]);
    return CX(cx, PB("Deux cyclistes partent ensemble de la ligne de départ d'une piste. Le premier fait un tour en " + a + " min, le second en " + b + " min, toujours à la même vitesse.",
      [["a) Après combien de minutes repassent-ils ensemble sur la ligne de départ pour la première fois ?", m], ["b) Combien de tours le premier a-t-il faits à ce moment ?", m / a], ["c) Combien de fois se retrouvent-ils ensemble sur la ligne pendant " + T + " min (le départ non compris) ?", Math.floor(T / m)]],
      ["Ils sont ensemble sur la ligne à un multiple commun de " + a + " et de " + b + " : le plus petit est le PPMC.", "c) Combien de multiples de " + m + " jusqu'à " + T + " ?"],
      "a) Multiples de " + a + " : " + [1, 2, 3, 4].map((k) => a * k).join(", ") + "… ; de " + b + " : " + [1, 2, 3].map((k) => b * k).join(", ") + "… : PPMC(" + a + " ; " + b + ") = " + m + " min. b) " + M(m + " \\div " + a + " = " + m / a) + " tours. c) " + M(T + " \\div " + m) + " : " + Math.floor(T / m) + " fois."));
  });

  // ---------- angtri : angle extérieur, bissectrice ----------
  PX9("angtri", () => {
    let A, B; do { A = ri(35, 75); B = ri(35, 75); } while ((A + B) % 2 || A === B || A + B > 140 || A + B < 80);
    const C = 180 - A - B, E = 180 - C;
    return CX("exterieur", PB("Dans le triangle ABC, " + M("\\widehat{A} = " + A + "°") + " et " + M("\\widehat{B} = " + B + "°") + ". On prolonge le côté [BC] au-delà de C jusqu'à un point D.",
      [["a) Angle " + M("\\widehat{ACB}") + " (°)", C], ["b) Angle " + M("\\widehat{ACD}") + " (°)", E], ["c) La bissectrice de " + M("\\widehat{ACD}") + " coupe cet angle en deux. Mesure de chaque moitié (°)", E / 2]],
      ["La somme des angles d'un triangle vaut 180°.", "b) B, C et D sont alignés : " + M("\\widehat{ACB}") + " et " + M("\\widehat{ACD}") + " sont supplémentaires (180°)."],
      "a) " + M("180° - " + A + "° - " + B + "° = " + C + "°") + ". b) " + M("180° - " + C + "° = " + E + "°") + " (c'est aussi " + M(A + "° + " + B + "°") + "). c) " + M(E + "° \\div 2 = " + E / 2 + "°") + "."));
  });
})();
/* 15.12 (/contenu niveau 9e) : indices propres à chaque forme des notions de 9e qui avaient un indice unique (formes communes
   avec la 10e : mêmes textes que src/riche_10.js). Paquet 9s : 9e seule. */
(function () {
  const H = (L, h) => Object.fromEntries(L.split(" ").map((c) => [c, h])), I = (id, ...m) => indicesForme(id, Object.assign({}, ...m), { seul: 9 });
  I("ordgr", { "produit-simple": "Arrondis le nombre à deux chiffres, puis multiplie de tête.", "verifier": "Calcule l'ordre de grandeur de tête, puis compare-le au résultat trouvé.", "arrondir": "Regarde le chiffre juste à droite du rang demandé : de cinq à neuf, on arrondit vers le haut.", "achats": "Arrondis chaque prix comme demandé, puis additionne.", "somme": "Arrondis chaque terme comme demandé, puis additionne de tête.", "produit": "Arrondis chaque facteur comme demandé, puis multiplie de tête.", "difference": "Arrondis chaque terme comme demandé, puis soustrais de tête.", "essence": "Arrondis le prix et le volume comme demandé, puis multiplie.", "placer-virgule": "Estime d'abord l'ordre de grandeur du produit : il dit où placer la virgule.", "quotient": "Arrondis les deux nombres comme demandé, puis divise de tête.", "fois-decimal": "Arrondis le second nombre à la centaine, puis multiplie-le par l'arrondi donné ; un facteur plus petit que 1 donne un résultat plus petit.", "partage": "Arrondis la somme, puis divise par le nombre de projets." });
  I("decadd", H("ecart-saut ecart-course ecart-lancer", "Écart = le plus grand moins le plus petit ; aligne les virgules."), H("colis ruban bouteille", "Ce qui reste = départ − ce qu'on enlève ; aligne les virgules."), { "monnaie": "Rendu = somme donnée − prix ; complète par des zéros.", "regrouper": "Cherche deux termes dont les décimales se complètent pour faire un entier.", "calcul": "Écris les nombres l'un sous l'autre, virgule sous virgule.", "complete": "Le nombre manquant est une différence : soustrais.", "enchainement": "Additionne d'abord ce qu'on enlève, puis soustrais ce total.", "parenthese": "Calcule d'abord la parenthèse, puis soustrais.", "temperature": "Une hausse s'ajoute, une baisse se soustrait, dans l'ordre.", "ticket": "Additionne les prix connus, puis cherche ce qui manque pour arriver au total.", "ecarts-tableau": "Pour chaque objet, calcule départ − arrivée, puis compare.", "complete-par": "Calcule d'abord ce que vaut la parenthèse, puis le nombre manquant.", "budget": "Additionne les prix, puis soustrais ce total de la somme de départ.", "relais": "Additionne les temps connus, puis retire-les du temps total.", "etapes": "Additionne les étapes connues, puis retire-les de la longueur totale." });
  I("decmul", H("achat tissu fromage", "Prix total = prix à l'unité × quantité."), H("aire tapis", "Aire = longueur × largeur ; compte les décimales des deux facteurs."), H("produit-connu produit-dec", "Compte les décimales des deux facteurs : place-les dans le produit connu."), { "puissance10": "Fois dix, cent… : la virgule avance ; fois un dixième, un centième… : elle recule.", "calcul": "Multiplie sans la virgule, puis remets les décimales du facteur décimal.", "erreur": "Compte les décimales des deux facteurs : le produit en a autant.", "carre": "Aire du carré = côté × côté ; compte les décimales.", "petit": "Le produit a autant de décimales que les deux facteurs réunis ; ajoute des zéros devant si besoin.", "facture": "Calcule le prix de chaque article (masse × prix au kilo), puis additionne.", "grammes": "Convertis les grammes en kilo (÷ 1000), puis multiplie par le prix au kilo.", "tapis-reste": "Aire de la chambre moins aire du tapis." });
  I("decdiv", H("dépense cadeau facture", "Divise le total par le nombre de personnes ; continue après la virgule."), H("verres barre sachets", "Combien de fois la petite quantité tient-elle dans la grande ?"), { "quotient-connu": "Compare chaque nombre à celui du calcul connu : par quoi a-t-il été divisé ?", "puissance10": "Diviser par dix, cent, mille : la virgule recule d'autant de rangs que de zéros.", "calcul": "Multiplie les deux nombres par dix, cent… pour rendre le diviseur entier.", "inverse": "Diviser par ce nombre, c'est multiplier par son inverse : combien de fois tient-il dans 1 ?", "pose": "Multiplie les deux nombres par cent pour que le diviseur soit entier, puis pose la division.", "complete": "Facteur manquant = produit ÷ facteur connu.", "prixkilo": "Prix d'un kilo = prix payé ÷ masse en kg.", "ruban-reste": "Combien de morceaux entiers tiennent dans le rouleau ? Puis calcule ce qui reste.", "quotient-connu-3": "Compare chaque nombre à celui du calcul connu : le quotient change-t-il dans le même sens ?", "prix-compare": "Calcule le prix d'un kilo pour chaque paquet, puis compare." });
  I("premiers", H("premier-sup premier-inf", "Teste les nombres un à un : ont-ils un diviseur autre que 1 et eux-mêmes ?"), H("grand-facteur grand-facteur-grand", "Divise par les nombres premiers dans l'ordre ; le dernier facteur obtenu est le plus grand."), { "recompose": "Calcule chaque puissance, puis multiplie.", "compte-premiers": "Écris les nombres de l'intervalle, barre les pairs et les multiples de 3, puis teste le reste.", "lequel-premier": "Teste les petits diviseurs (2, 3, puis les suivants) pour chaque nombre.", "petit-facteur": "Essaie de diviser par les nombres premiers dans l'ordre : 2, 3, puis les suivants.", "nb-facteurs": "Décompose, puis compte tous les facteurs, répétitions comprises.", "exposant": "Divise par 2 autant de fois que possible : compte les divisions.", "carre-parfait": "Décompose le nombre : dans un carré parfait, chaque exposant est pair.", "nb-distincts": "Décompose, puis compte les facteurs premiers différents." });
  I("reladd", H("ecart-temperature ecart-altitude", "Écart = le plus grand moins le plus petit."), H("opposes regrouper", "Regroupe les nombres opposés : leur somme est nulle."), { "fuseau": "Un décalage positif s'ajoute à l'heure de Genève.", "moins-negatif": "Soustraire un négatif, c'est ajouter son opposé.", "signes-contraires": "Signes contraires : différence des distances à zéro, signe du plus éloigné.", "droite": "Vers la gauche, on soustrait.", "ascenseur": "Monter, c'est ajouter au niveau de départ.", "compte": "Déposer, c'est ajouter au solde.", "meme-signe": "Même signe : additionne les distances à zéro et garde le signe.", "moins-positif": "Le résultat est-il positif ou négatif ? Compare les deux nombres.", "erreur": "Vérifie le signe de chaque parenthèse quand on l'enlève.", "golf": "Additionne les scores relatifs, puis ajoute-les au total prévu.", "temperature": "Baisser, c'est soustraire.", "somme-dec": "Additionne les positifs, puis les négatifs, puis fais la différence.", "plongeur": "Descendre, c'est ajouter un nombre négatif.", "simplifiee": "Moins un négatif devient plus ; plus un négatif devient moins.", "trou-rel": "Écris sans parenthèses, regroupe les nombres connus, puis cherche le manquant.", "solde": "Additionne tous les dépôts, puis tous les retraits.", "releves": "Une hausse s'ajoute, une baisse se soustrait, dans l'ordre.", "compte-inverse": "Fais le chemin à l'envers : un retrait devient un dépôt." });
  I("fracrep", { "repr-segment": "Partage l'unité en autant de parts que le dénominateur, puis prends-en le numérateur.", "plus-que-un": "Une fraction dépasse 1 quand son numérateur dépasse son dénominateur.", "compare-meme": "Même dénominateur : compare les numérateurs.", "repr-figure": "Compte les parts coloriées et le nombre total de parts.", "encadrer": "Fais la division entière : le quotient est l'entier juste en dessous.", "repr-droite": "En combien de parts l'unité est-elle partagée ? Compte jusqu'au point.", "ranger": "Même dénominateur : range les numérateurs.", "repr-tablette": "Combien de carrés en tout ? La fraction est mangés ÷ total.", "proche-un": "Calcule ce qui manque à chaque fraction pour faire 1, puis compare ces écarts.", "compare": "Mets les deux fractions au même dénominateur.", "repr-plus-un": "Chaque disque fait une unité : combien d'unités entières faut-il dépasser ?", "repr-droite-2": "Compte les parts dans une unité, puis les parts jusqu'au point ; simplifie.", "repr-carreaux": "Combien de carreaux pour une unité ? Partage-la selon le dénominateur.", "meme-num": "Même numérateur : la fraction aux plus grandes parts est la plus grande.", "repr-quadrillage": "Compte les carrés coloriés et le nombre total de carrés, puis simplifie.", "approx": "Divise le numérateur par le dénominateur jusqu'aux centièmes, puis arrondis.", "repr-placer": "Chaque petit pas vaut une part de l'unité : compte les parts de la fraction.", "repr-cases": "Combien de cases en tout ? Prends-en la fraction demandée.", "compte-entre": "Écris les deux fractions avec le dénominateur demandé, puis compte entre elles.", "plus-grande": "Compare chaque fraction à un demi ou à 1, ou mets-les au même dénominateur.", "repr-droite-inverse": "Combien de cm pour une part ? Puis pour l'unité entière.", "repr-unite": "Combien de carreaux pour un quart ? Puis pour la tablette entière.", "compter": "Encadre chaque fraction par deux entiers, puis compte les entiers entre elles.", "repr-placer-equiv": "Écris la fraction avec le nombre de graduations par unité comme dénominateur.", "repr-quel-point": "Compte les parts dans chaque unité, puis repère la fraction sur la droite." });
  I("fracsimp", H("irr-grand irr-den irr-3ch", "Divise les deux termes par un diviseur commun, et recommence tant que c'est possible."), { "complete": "Par quel nombre passe-t-on d'un terme connu à l'autre ? Fais pareil pour l'autre terme.", "irr-qcm": "Pour chaque fraction, cherche un diviseur commun aux deux termes.", "amplif": "Divise un terme de la nouvelle fraction par le terme correspondant de départ.", "egales": "Simplifie chaque fraction, ou compare les produits en croix.", "simp-par": "Cherche le plus grand diviseur commun du numérateur et du dénominateur.", "simp-contexte": "Écris partie ÷ total en fraction, puis simplifie.", "dec-frac": "Écris le décimal en dixièmes, centièmes ou millièmes, puis simplifie.", "somme-termes": "Les fractions égales s'écrivent avec un même multiplicateur : l'écart des termes est multiplié lui aussi." });
  I("solides", H("patron-oppose patron-oppose-plier", "Deux faces séparées par une seule face, sur une ligne, sont opposées."), { "patron-cube-lequel": "Plie en pensée : deux faces se superposent-elles ? Il ne faut jamais plus de quatre carrés en ligne.", "cube-fil": "Un cube a douze arêtes de même longueur.", "patron-prisme": "Deux bases, et une face latérale par côté de la base.", "prisme-aretes": "Prisme : deux bases, plus une face latérale par côté de la base.", "prisme-inverse": "Prisme : trois fois plus d'arêtes que la base n'a de côtés.", "fil-pave": "Un pavé a quatre arêtes de chaque dimension.", "patron-pave-faces": "Un pavé a six faces, identiques deux à deux.", "patron-pave-aire": "Six faces, identiques deux à deux : calcule trois aires, puis double.", "prisme-aretes2": "Prisme : les arêtes des deux bases, plus une arête latérale par sommet de base.", "fil-reste": "Un cube a douze arêtes : longueur totale, dans la même unité que le fil.", "prisme-total": "Exprime faces, sommets et arêtes avec le nombre de côtés de la base.", "prisme-sommets": "Retire les deux bases : il reste une face latérale par côté de la base.", "patron-cube-combien": "Plie chaque assemblage en pensée : deux faces se superposent-elles ?" });
  I("agrand", H("facteur-rect facteur", "Divise une longueur de l'image par la longueur de départ qui lui correspond."), H("photo segment reduit", "Trouve le rapport avec la paire connue (image ÷ départ), puis applique-le à l'autre longueur."), { "angle-k": "Un agrandissement change les longueurs, pas les angles.", "facteur-frac": "Réduction : écris image ÷ départ sous forme de fraction, puis simplifie.", "perim-k": "Le périmètre est multiplié par le même nombre que chaque longueur.", "perim-moitie": "Divise chaque dimension par deux, puis calcule le périmètre.", "triangle": "Le plus long côté de l'image vient du plus long côté de départ.", "frac": "Multiplier par une fraction : divise par le dénominateur, puis multiplie par le numérateur.", "aire-k": "Trouve le rapport avec la longueur, applique-le à la largeur, puis calcule l'aire.", "plan-inverse": "Trouve le rapport avec la longueur connue, puis applique-le à l'autre." });
  I("aire3", H("accoles lettre-t", "Calcule l'aire de chaque rectangle, puis additionne."), H("maison facade", "Aire du rectangle, plus aire du triangle (base × hauteur ÷ 2)."), { "pelouse-bassin": "Aire du grand rectangle, moins l'aire du bassin.", "trapeze-decoupe": "Rectangle sur la petite base, plus triangle dont la base est l'écart entre les deux bases.", "cadre": "Aire extérieure moins aire intérieure ; dedans, chaque dimension perd deux fois la bordure.", "fanions": "Aire d'un fanion (base × hauteur ÷ 2), puis multiplie par le nombre de fanions.", "L-perim": "Le contour garde la même longueur que celui du grand rectangle : vérifie sur la figure.", "terrasse": "Aire du grand rectangle, moins le rectangle qui manque.", "chemin": "Grand rectangle (jardin et chemin des deux côtés), moins le jardin." });
  I("decarr", H("dizaine-centaine-1 dizaine-centaine", "Repère le chiffre des dizaines ou des centaines, puis regarde celui juste à sa droite."), { "arr-unite": "Regarde le premier chiffre après la virgule : de cinq à neuf, on monte d'une unité.", "arr-dixieme": "Garde un chiffre après la virgule ; le suivant décide : de cinq à neuf, on monte.", "arr-centieme": "Garde deux chiffres après la virgule ; le troisième décide.",  "defaut-exces": "Par défaut, on coupe sans arrondir ; par excès, on prend la valeur juste au-dessus.", "encadrer": "Coupe après le premier chiffre de la partie décimale, puis ajoute un dixième.", "arr-piege": "Seul le premier chiffre après le rang demandé compte.", "plusgrand-arr": "Quels nombres s'arrondissent à ce dixième ? Jusqu'où peut-on monter sans passer au suivant ?", "encadrer-dizaine": "Entre quelles dizaines se trouve le nombre ? Ignore la partie décimale.", "retenue": "Arrondir vers le haut peut faire une retenue sur plusieurs chiffres." });
  I("multdiv", H("nb-div nb-div-grand", "Écris les diviseurs par paires (produit égal au nombre), puis compte."), { "compte-mult": "Divise la borne par le nombre : le quotient entier compte les multiples.", "mult-sup": "Divise par le nombre, puis prends le multiple juste au-dessus.", "nieme": "Le n-ième multiple, c'est le nombre fois son rang.", "mult-inf": "Divise par le nombre, puis prends le multiple juste en dessous.", "grand-div": "Divise par le plus petit diviseur autre que 1.", "petit-div": "Essaie de diviser par 2, 3, puis les nombres suivants.", "communs": "Écris les diviseurs de chaque nombre, puis garde ceux qu'ils partagent.", "compte-grand": "Compte les multiples jusqu'à chaque borne, puis fais la différence.", "compte-commun": "Multiple des deux à la fois : multiple de leur plus petit multiple commun." });
  I("perim", { "rect-largeur": "Demi-périmètre = longueur + largeur.", "colle": "Dessine les carrés : les côtés collés ne sont plus sur le contour.", "erreur": "Périmètre = deux longueurs + deux largeurs : qu'a oublié l'élève ?", "losange-cote": "Quatre côtés égaux.", "piquets": "Calcule le périmètre, puis combien d'intervalles de piquet il contient.", "isocele": "Retire la base du périmètre, puis partage entre les deux côtés égaux.", "coin": "Dessine la figure : le contour garde-t-il la même longueur ?", "cadre-perim": "Ajoute la largeur du cadre des deux côtés de chaque dimension.", "meme-perim": "Calcule le périmètre du rectangle, puis divise par quatre.", "encoche": "Dessine la figure : l'encoche ajoute ses deux côtés au contour.", "rect-rapport": "Demi-périmètre = longueur + largeur, soit plusieurs largeurs : combien ?" });
  I("aire1", { "tri-aire": "Aire du triangle = base × hauteur ÷ 2.", "tri-rect": "Les côtés de l'angle droit sont une base et sa hauteur.", "erreur": "Dans l'aire d'un triangle, a-t-on divisé par deux ?", "tri-hauteur": "Double l'aire, puis divise par la base.", "tri-moitie": "La diagonale coupe le rectangle en deux triangles égaux.", "chambre": "Aire du sol, puis multiplie par le prix au m².", "carre-perim": "Trouve d'abord le côté (périmètre ÷ 4), puis l'aire.", "tri-unites": "Mets d'abord les deux longueurs dans la même unité.", "rect-aire-long": "Trouve la longueur (aire ÷ largeur), puis le tour, sans l'entrée.", "peinture": "Aire du mur, moins l'aire de la baie vitrée.", "hauteur-hyp": "Calcule l'aire avec les côtés de l'angle droit, puis utilise l'autre base." });
  I("aire2", { "losange-aire": "Aire du losange = produit des diagonales ÷ 2.", "tri-piege": "La hauteur est perpendiculaire à la base : quelle donnée ne sert pas ?", "para-aire": "Aire du parallélogramme = base × hauteur.", "para-hauteur": "Aire = base × hauteur : divise l'aire par la base.", "para-oblique": "Le côté oblique n'est pas la hauteur : base × hauteur.", "comparer": "Calcule les deux aires, puis compare.", "losange-diag": "Double l'aire, puis divise par la diagonale connue.", "cerf-volant": "Diagonales perpendiculaires : produit des diagonales ÷ 2.", "losange-carre": "Calcule l'aire du carré ; double-la, puis divise par la diagonale connue.", "para-prix": "Aire = côté × distance au côté opposé, puis multiplie par le prix au m².", "para-2h": "Calcule l'aire avec la première base, puis divise par l'autre côté." });
  /* 16.12 (/contenu difficulté 9e) : formes neuves ou déplacées du ch. 1 */
  I("pow9", { "exposant": "Écris le nombre comme un produit de facteurs égaux, puis compte-les.", "exposant-produit": "Divise d'abord par le nombre devant la puissance, puis compte les facteurs.", "pliage": "Les épaisseurs doublent à chaque pliage : écris les puissances de 2 jusqu'au nombre demandé.", "carres-consec": "Chaque carré vaut environ la moitié de la somme : quel entier a un carré proche ?" });
  I("decarr", { "pluspetit-arr": "Quels nombres s'arrondissent à ce dixième ? Jusqu'où peut-on descendre sans passer au dixième d'en dessous ?", "arr-max-total": "Quelle est la plus grande mesure exacte qui s'arrondit à cette valeur ? Puis multiplie.", "prix-arr": "Calcule le prix exact, puis arrondis aux 5 centimes les plus proches.", "double-arr": "Seul le chiffre juste après le rang demandé compte, dans le nombre de départ." });
  I("ordgr", { "charge": "Estime la masse déjà chargée, retire-la de la charge maximale, puis divise par la masse d'une caisse.", "impression": "Estime le nombre total de pages, puis divise par le nombre de pages imprimées en une minute." });
  I("decmul", { "terrasse-cout": "Aire de la terrasse, prix d'un m² posé (carrelage + pose), puis multiplie." });
  I("decdiv", { "reservoir-km": "Combien de fois la consommation pour 100 km tient-elle dans le réservoir ?" });
  I("prio", { "sortie-classe": "Seul le car se partage entre les élèves ; l'entrée et le goûter se paient par élève.", "prio-cible": "Calcule chaque proposition en respectant les priorités, puis compare au résultat voulu." });
  I("decread", { "devinette": "Trouve les chiffres un par un, dans l'ordre des indices.", "manque": "Écris les deux nombres en centièmes (ou en millièmes), puis soustrais.", "cartes": "Place les chiffres rang par rang, du plus grand rang au plus petit ; un nombre ne commence pas par 0." });
  I("symetries", H("sym-c centre-repere", "Le centre est le milieu du point et de son image."), { "translation": "Ajoute le déplacement à chaque coordonnée.", "v27-sym-inv": "Fais la symétrie inverse : c'est la même symétrie.", "sym-ox": "Symétrie d'axe : la coordonnée le long de l'axe reste, l'autre change de signe.", "sym-o": "Symétrie de centre l'origine : les deux coordonnées changent de signe.", "v27-sym-dist": "Fais un croquis : l'image est à la même distance de l'axe, de l'autre côté.", "trans-inverse": "Calcule le déplacement en abscisse et en ordonnée, puis applique-le.", "v27-sym-axe-h": "Mesure la distance du point à l'axe, puis reporte-la de l'autre côté.", "axe-repere": "L'axe passe au milieu du point et de son image." });
  /* 16.12 nuit (/contenu N3 9e) : indices des formes neuves */
  I("agrand", { "perim-inverse": "Le périmètre est multiplié comme chaque longueur." }); I("fracconv", H("pct-inverse pct-inverse2", "Remonte en deux temps : d'abord le groupe, puis tout le collège."));
  I("fracper", { "ruban-per": "Calcule la longueur totale des 9 morceaux arrondis." }); I("fracsimp", { "denom-2ch": "Rends d'abord la fraction irréductible : ses multiples donnent toutes les fractions égales.", "reste-frac": "Compte d'abord ceux qui viennent à pied, puis simplifie." });
  I("isom", { "sym-rect": "Fais un croquis : quel côté double, lequel reste ?" }); I("multdiv", { "rangees": "Le nombre de rangées est un diviseur du nombre de salades.", "mult-sauf": "Multiple des deux : multiple de leur plus petit multiple commun." });
  I("premiers", { "ages-produit": "Décompose le produit en facteurs premiers." }); I("solides", { "prisme-fil": "Deux bases, et une arête latérale par sommet de la base." });
  I("isom", { "conserve-angle-calc": "Une isométrie conserve les angles." });
  /* 17.12 (/contenu, mission validée par l'enseignant) : un indice propre à chaque forme du N3 de deccomp, tradexpr et prio en 9e
     (avant : une indication générale par notion) ; le premier pas de CETTE question, sans la réponse ni l'astuce toute faite. */
  I("tradexpr", { "deux-phrases": "Traduis chaque phrase : le premier mot dit la dernière opération.",
    "programme-inverse": "Pars du nombre obtenu à la fin : quel nombre avait-on juste avant la dernière opération ? Remonte ainsi le programme.",
    "phrase-inverse": "Dans la phrase, quelle opération est faite en premier, laquelle en dernier ? Commence par défaire la dernière.",
    "phrase-quotient": "On calcule d'abord la différence, puis on la divise : que valait la différence avant la division ?" });
  I("prio", { "cinema": "Cherche d'abord le prix d'une place enfant, puis le prix de toutes les places ; le bon vient en dernier.",
    "partage-gateau": "Que coûtent les boissons ? Puis : quelle est la dépense totale, avant de partager ?",
    "rendu-monnaie": "Combien Noé dépense-t-il en tout (cahiers et stylos) ? C'est cette dépense qu'on retire du billet." });
  I("deccomp", { "classement": "Range les sauts du plus long au plus court : compare les unités, puis les dixièmes, puis les centièmes.",
    "milieu": "Écris les deux nombres avec un chiffre de plus après la virgule : quel nombre est à mi-chemin ?",
    "ecritures": "Écris d'abord chacun des quatre nombres en nombre décimal, avec trois chiffres après la virgule.",
    "chiffre-manquant": "Les unités sont les mêmes : compare les dixièmes ; s'ils sont égaux, ce sont les centièmes qui décident.",
    "droite-cm": "Quel est l'écart entre les deux nombres ? Combien de dixièmes contient-il ?",
    "droite-reperes": "Compte les intervalles entre les deux nombres écrits : que vaut un seul intervalle ?" });
})();
// @chapitre dec10 deccomp decmul ordgr prio — 9e : vrais N3 (décimaux, ordre de grandeur, priorités ; 17.12 nuit, /contenu, rapport tools/archive/contenu_n3_9e_17-12.md)
(function () {
  const X = globalThis.N9; if (!X || typeof indicesForme === "undefined") return;
  const { V, P1, TR, more, tech, pk, r6, D, Dc, F, Mi, Ni, gcd9, shf } = X, I = (id, m) => indicesForme(id, m, { seul: 9 });
  const colliers = () => { const [o, b, c] = pk([["perles", "Léa enfile 100 perles sur un collier dont le fermoir pèse", "Quelle est la masse du collier"], ["clous", "Une boîte vide pèse", "Quelle est la masse d'une boîte pleine de 100 clous"], ["boutons", "Un sachet vide pèse", "Quelle est la masse d'un sachet de 100 boutons"]]), W = pk([0.38, 0.45, 0.62, 0.85, 1.2, 1.35]), f = pk([2.5, 3.5, 4.2, 6.8]), g = r6(W * 1000), h = r6(g / 10), v = r6(h + f);
    return V("colliers", Mi(1000) + " " + o + " identiques pèsent " + M(D(W)) + " kg. " + b + " " + M(D(f)) + " g. " + c + " (en g) ?", v,
      M(D(W) + "\\text{ kg} = " + D(g) + "\\text{ g}") + " pour 1000 ; " + M(D(g) + " : 10 = " + D(h)) + " g pour 100 ; " + M(D(h) + " + " + D(f) + " = " + D(v)) + " g.",
      [GS("Masse de 1000 " + o + " en g ?", g, M(D(W) + " \\cdot 1000 = " + D(g)) + "."), GS("Masse de 100 " + o + " (g) ?", h, M(D(g) + " : 10 = " + D(h)) + "."), GS("Masse totale (g) ?", v, M(D(h) + " + " + D(f) + " = " + D(v)) + ".")],
      [TR(r6(g + f), "Ces grammes sont pour 1000 " + o + " ; il en faut 100."), TR(r6(W * 10 + f), "Convertis d'abord : 1 kg = 1000 g."), TR(h, "N'oublie pas la masse du contenant.")]); };
  more("dec10", 3, P1(colliers, "convertir en grammes, passer de 1000 à 100, ajouter le contenant", "multiplier la masse par 100", "diviser la masse par 1000"));
  tech("dec10", 1, "colliers");
  const concours = () => { const nm = shf(["Léa", "Mia", "Zoé", "Ana", "Lou", "Inès"]).slice(0, 4), e = pk([3, 4]), val = () => (R.rand() < 0.4 ? r6(e + R.int(1, 9) / 10) : r6(e + R.int(1, 99) / 100)), J = nm.map(() => [val(), val(), val()]);
    if (J.some((j) => new Set(j).size < 3 || !j.some((x) => Number.isInteger(r6(x * 10))) && R.rand() < 0.5)) return null; const best = J.map((j) => Math.max(...j)); if (new Set(best).size < 4) return null;
    const t = R.int(0, 3), k = best.filter((b) => b > best[t]).length, pl = k + 1; if (pl === 1) return null; const first = J.map((j) => j[0]), pf = first.filter((b) => b > first[t]).length + 1;
    return V("concours", "Saut en longueur : chaque athlète a trois essais ; on classe selon le meilleur. " + nm.map((n, i) => n + " : " + J[i].map((x) => M(D(x))).join(" ; ") + " m").join(". ") + ". Quelle est la place de " + nm[t] + " au classement ?", pl,
      "Meilleurs essais : " + nm.map((n, i) => n + " " + M(D(best[i]))).join(", ") + " m. " + (k === 1 ? "Un saut est plus long" : M(k) + " sauts sont plus longs") + " que " + M(D(best[t])) + ", donc " + nm[t] + " est " + pl + "e.",
      [GS("Meilleur essai de " + nm[t] + " (m) ?", best[t], "Compare les dixièmes, puis les centièmes : " + M(D(best[t])) + "."), GS("Combien d'athlètes ont un meilleur essai plus long ?", k, M(k) + "."), GS("Place de " + nm[t] + " ?", pl, M(pl) + "e.")],
      [TR(5 - pl, "La 1re place va au saut le plus LONG."), TR(pf, "On classe selon le MEILLEUR des trois essais, pas le premier."), TR(k, "Compte aussi " + nm[t] + " : sa place vient juste après les sauts plus longs.")]); };
  more("deccomp", 3, P1(concours, "meilleur essai de chacune, compter les meilleurs sauts plus longs, en déduire la place", "additionner les trois essais", "comparer le nombre de chiffres"));
  tech("deccomp", 1, "concours");
  const carbu = () => { const c = pk([5.8, 6.4, 7.2, 4.8]), d = pk([18.5, 24, 32.5, 37.5, 26]), p = pk([1.85, 1.92, 1.79, 1.88]), j = pk([4, 5]), L0 = r6(2 * d * j), l = r6((L0 * c) / 100), v = r6(l * p);
    return V("carburant-semaine", "Une voiture consomme " + M(D(c)) + " L d'essence aux 100 km. Chaque jour de travail, sa conductrice fait un aller-retour de " + M(D(d)) + " km (aller). L'essence coûte " + M(Dc(p)) + " CHF le litre. Combien coûte l'essence pour " + M(j) + " jours de travail (en CHF, arrondi au centime) ?", v,
      "Distance : " + M("2 \\cdot " + D(d) + " \\cdot " + j + " = " + D(L0)) + " km ; essence : " + M(D(r6(L0 / 100)) + " \\cdot " + D(c) + " = " + D(l)) + " L ; coût : " + M(D(l) + " \\cdot " + Dc(p) + " \\approx " + Dc(v)) + " CHF.",
      [GS("Distance parcourue (km) ?", L0, M("2 \\cdot " + D(d) + " \\cdot " + j + " = " + D(L0)) + "."), GS("Essence consommée (L) ?", l, M(D(r6(L0 / 100)) + " \\cdot " + D(c) + " = " + D(l)) + "."), GS("Coût (CHF) ?", v, M(Dc(v)) + ".", 0.01)],
      [TR(r6(v / 2), "Un aller-retour, c'est deux fois la distance."), TR(r6(v / j), "C'est le coût d'un jour."), TR(r6(L0 * c * p), "La consommation est donnée pour 100 km.")], { round: 0.01 }); };
  more("decmul", 3, P1(carbu, "distance totale, litres d'essence, puis coût", "multiplier les nombres de l'énoncé", "diviser la distance par la consommation"));
  tech("decmul", 2, "carburant-semaine");
  const venteEst = () => { const G = pk([40, 50, 60]), B0 = pk([30, 40, 50, 70]), g = G + pk([-3, -2, -1, 1, 2, 3, 4]), b = B0 + pk([-4, -3, -2, 1, 2, 3]), PG = pk([4, 5, 6]), PB = pk([2, 3]), pg = r6(PG + pk([-0.2, -0.1, 0.2, 0.3, 0.4])), pb = r6(PB + pk([-0.3, -0.1, 0.1, 0.2])), FR = pk([40, 60, 70, 90]), fr = FR + pk([-3, -2, 1, 2, 4]), v = G * PG + B0 * PB - FR; if (v < 50) return null;
    return V("vente-estim", "Pour leur course d'école, des élèves vendent " + M(g) + " parts de gâteau à " + M(Dc(pg)) + " CHF et " + M(b) + " boissons à " + M(Dc(pb)) + " CHF. Les ingrédients ont coûté " + M(fr) + " CHF. Estime le bénéfice : arrondis les quantités et les frais à la dizaine, les prix à l'unité.", v,
      "Gâteaux : " + M(G + " \\cdot " + PG + " = " + G * PG) + " ; boissons : " + M(B0 + " \\cdot " + PB + " = " + B0 * PB) + " ; bénéfice " + M(G * PG + " + " + B0 * PB + " - " + FR + " = " + v) + " CHF environ.",
      [GS("Recette des gâteaux, estimée (CHF) ?", G * PG, M(G + " \\cdot " + PG + " = " + G * PG) + "."), GS("Recette des boissons, estimée (CHF) ?", B0 * PB, M(B0 + " \\cdot " + PB + " = " + B0 * PB) + "."), GS("Bénéfice estimé (CHF) ?", v, M(G * PG + " + " + B0 * PB + " - " + FR + " = " + v) + ".")],
      [TR(G * PG + B0 * PB, "C'est la recette ; retire les frais."), TR(G * PG - FR, "N'oublie pas les boissons."), TR(Math.round(g * pg + b * pb - fr), "On demande une ESTIMATION avec les arrondis demandés.")]); };
  more("ordgr", 3, P1(venteEst, "arrondir, estimer chaque recette, retirer les frais", "calculer le prix exact", "additionner tous les nombres arrondis")); tech("ordgr", 1, "vente-estim");
  const campCar = () => { const n = R.int(18, 26), p = pk([28, 32, 35, 38, 42]), k = pk([3, 4]), c = pk([25, 30, 35, 40]), T = p * k + c, C = n * c;
    return V("camp-car", "Pour un camp de " + M(k) + " nuits, chacun des " + M(n) + " élèves paie " + M(p) + " CHF par nuit pour la pension, plus sa part du car, partagé à égalité. Chaque élève paie en tout " + M(T) + " CHF. Combien coûte le car (en CHF) ?", C,
      "Pension d'un élève : " + M(p + " \\cdot " + k + " = " + p * k) + " CHF ; sa part du car : " + M(T + " - " + p * k + " = " + c) + " CHF ; le car : " + M(n + " \\cdot " + c + " = " + C) + " CHF.",
      [GS("Pension d'un élève pour le camp (CHF) ?", p * k, M(p + " \\cdot " + k + " = " + p * k) + "."), GS("Part du car payée par un élève (CHF) ?", c, M(T + " - " + p * k + " = " + c) + "."), GS("Prix du car (CHF) ?", C, M(n + " \\cdot " + c + " = " + C) + ".")],
      [TR(c, "C'est la part d'UN élève ; le car est payé par toute la classe."), TR(n * T - p * k, "La pension se paie par élève : retire-la pour chacun."), TR(n * (T - p), "La pension se paie pour chaque nuit.")]); };
  more("prio", 3, P1(campCar, "pension d'un élève, sa part du car, puis le car entier", "multiplier le total par le nombre d'élèves", "diviser le total par le nombre de nuits"));
  tech("prio", 3, "camp-car");
  I("dec10", { "colliers": "Passe les kilogrammes en grammes ; 100, c'est dix fois moins que 1000 ; n'oublie pas le contenant." });
  I("deccomp", { "concours": "Garde le meilleur essai de chacune ; compare unités, dixièmes, puis centièmes." });
  I("decmul", { "carburant-semaine": "Distance totale (aller et retour, chaque jour) ; combien de fois 100 km ? Puis litres, puis prix." });
  I("ordgr", { "vente-estim": "Arrondis comme demandé, estime chaque recette, puis retire les frais." });
  I("prio", { "camp-car": "Que paie un élève pour la pension ? Le reste de sa somme, c'est sa part du car." });
})();
// @chapitre ulong uaire uvol utemps — 9e : vrais N3 (grandeurs et mesures ; 17.12 nuit, /contenu, rapport tools/archive/contenu_n3_9e_17-12.md)
(function () {
  const X = globalThis.N9; if (!X || typeof indicesForme === "undefined") return;
  const { V, P1, TR, more, tech, pk, r6, D, Dc, F, Mi, Ni, gcd9, shf } = X, I = (id, m) => indicesForme(id, m, { seul: 9 });
  const hm9 = (m) => Math.floor(m / 60) + " h " + (m % 60 < 10 ? "0" : "") + (m % 60);
  const tournoi = () => { const [o, m, fe] = pk([["de volley", "matchs", ""], ["d'unihockey", "matchs", ""], ["d'échecs rapides", "parties", "e"]]), x = pk([0.3, 0.4, 0.45, 0.6, 0.75]), xm = Math.round(x * 60), n = R.int(4, 7), p = pk([5, 8, 10, 12]), h0 = 13 * 60 + pk([0, 15, 30]), T = n * xm + (n - 1) * p, f = 17 * 60 + pk([0, 30]), v = f - h0 - T; if (v < 10) return null;
    return V("tournoi", "Un tournoi " + o + " compte " + M(n) + " " + m + " de " + M(D(x)) + " h chacun" + fe + ", joué" + fe + "s l'un" + fe + " après l'autre, avec " + M(p) + " min de pause entre deux " + m + ". " + (fe ? "La première" : "Le premier") + " commence à " + hm9(h0) + " et la salle ferme à " + hm9(f) + ". Combien de minutes reste-t-il entre la fin du dernier" + fe + " et la fermeture ?", v,
      M(D(x) + " \\cdot 60 = " + xm) + " min par " + m.slice(0, -1) + " ; " + M(n - 1) + " pauses : " + M(n + " \\cdot " + xm + " + " + (n - 1) + " \\cdot " + p + " = " + T) + " min ; de " + hm9(h0) + " à " + hm9(f) + " : " + M(f - h0) + " min ; reste " + M((f - h0) + " - " + T + " = " + v) + " min.",
      [GS("Durée d'un" + fe + " " + m.slice(0, -1) + " en minutes ?", xm, M(D(x) + " \\cdot 60 = " + xm) + "."), GS("Durée du tournoi, pauses comprises (min) ?", T, M(n - 1) + " pauses entre " + M(n) + " " + m + " : " + M(n + " \\cdot " + xm + " + " + (n - 1) + " \\cdot " + p + " = " + T) + " min."), GS("Minutes de " + hm9(h0) + " à " + hm9(f) + " ?", f - h0, M(f - h0) + "."), GS("Minutes qui restent ?", v, M((f - h0) + " - " + T + " = " + v) + ".")],
      [TR(f - h0 - n * xm - n * p, "Entre " + n + " " + m + ", il y a une pause de moins que de " + m + "."), TR(f - h0 - n * Math.round(x * 100) - (n - 1) * p, "Une heure n'est pas cent minutes : convertis la partie décimale."), TR(T, "C'est la durée du tournoi ; on demande ce qui reste avant la fermeture.")]); };
  const differe = () => { const [o, il] = pk([["Le lave-linge", "il"], ["Le lave-vaisselle", "il"], ["La machine à pain", "elle"]]), d = pk([1.25, 1.4, 1.75, 2.25, 2.6, 3.5]), dm = Math.round(d * 60), f = 60 * R.int(17, 20) + pk([10, 20, 40, 50]), t0 = 60 * R.int(11, 14) + pk([5, 25, 35, 55]), s = f - dm, v = s - t0; if (v < 30) return null;
    return V("depart-differe", o + " a un programme de " + M(D(d)) + " h et doit avoir fini à " + hm9(f) + ". Il est " + hm9(t0) + " : dans combien de minutes doit-" + il + " démarrer ?", v,
      M(D(d) + " \\cdot 60 = " + dm) + " min ; démarrage à " + hm9(f) + " moins " + hm9(dm) + ", soit " + hm9(s) + " ; de " + hm9(t0) + " à " + hm9(s) + " : " + M(v) + " min.",
      [GS("Durée du programme en minutes ?", dm, M(D(d) + " \\cdot 60 = " + dm) + "."), GS("Heure de démarrage : nombre de minutes après " + Math.floor(s / 60) + " h ?", s % 60, hm9(s) + "."), GS("Dans combien de minutes ?", v, "De " + hm9(t0) + " à " + hm9(s) + " : " + M(v) + " min.")],
      [TR(f - t0, "C'est le temps jusqu'à la FIN ; il faut d'abord retirer la durée du programme."), TR(f - Math.round(d * 100) - t0, "Une heure n'est pas cent minutes : convertis la partie décimale."), TR(dm, "C'est la durée du programme.")]); };
  more("utemps", 3, P1(tournoi, "convertir une partie, compter les pauses, temps disponible, puis soustraire", "additionner toutes les durées données", "soustraire les deux horaires seulement"),
    P1(differe, "convertir la durée, trouver l'heure de démarrage, puis l'attente", "soustraire la durée de l'heure actuelle", "convertir l'heure de fin en minutes seulement"));
  tech("utemps", 2, "tournoi", "depart-differe");
  const domaine = () => { const L = pk([240, 180, 320, 150, 260]), l = pk([85, 65, 120, 75, 95]), pre = pk([1.8, 2.4, 0.95, 1.35]), s = pk([35, 48, 62, 120]), c = r6((L * l) / 1e4), T = r6(c + pre), v = r6(T - s / 100); if (v <= 0.5) return null;
    return V("domaine-ha", "Un agriculteur possède un champ rectangulaire de " + M(L) + " m sur " + M(l) + " m et un pré de " + M(D(pre)) + " ha. Il vend " + M(s) + " a de terrain. Quelle surface lui reste-t-il (en ha) ?", v,
      "Champ : " + M(L + " \\cdot " + l + " = " + Ni(L * l)) + " m² " + M("= " + D(c)) + " ha ; total " + M(D(c) + " + " + D(pre) + " = " + D(T)) + " ha ; " + M(s + "\\text{ a} = " + D(s / 100) + "\\text{ ha}") + " ; reste " + M(D(T) + " - " + D(s / 100) + " = " + D(v)) + " ha.",
      [GS("Aire du champ en ha ?", c, M(Ni(L * l)) + " m², et 1 ha = 10'000 m² : " + M(D(c)) + " ha."), GS("Surface totale (ha) ?", T, M(D(c) + " + " + D(pre) + " = " + D(T)) + "."), GS("Surface vendue en ha ?", s / 100, M(D(s / 100)) + " ha."), GS("Surface restante (ha) ?", v, M(D(v)) + ".")],
      [TR(r6(T - s / 10), "Un hectare vaut 100 ares."), TR(r6((L * l) / 1000 + pre - s / 100), "Un hectare vaut 10'000 m²."), TR(T, "Retire la surface vendue.")]); };
  more("uaire", 3, P1(domaine, "convertir le champ en ha, additionner, puis retirer les ares convertis", "additionner les trois nombres", "convertir le pré en m² seulement"));
  tech("uaire", 1, "domaine-ha");
  const bobine = () => { const o = pk(["cadeaux", "paquets", "boîtes"]), n = R.int(8, 16), r = pk([0.85, 1.15, 1.35, 1.2, 0.95]), k = pk([20, 25, 30, 35]), u = r6(r + k / 100), B0 = pk([15, 20, 25, 30]), t = r6(n * u), v = Math.round((B0 - t) * 100); if (v < 30 || v === 100) return null;
    return V("bobine", "Pour emballer " + M(n) + " " + o + ", il faut pour chaque emballage " + M(D(r)) + " m de ruban, plus " + M(k) + " cm pour le nœud. La bobine contient " + M(B0) + " m de ruban. Combien de centimètres en restera-t-il ?", v,
      "Pour un emballage : " + M(D(r) + " + " + D(k / 100) + " = " + D(u)) + " m ; tous : " + M(n + " \\cdot " + D(u) + " = " + D(t)) + " m ; reste " + M(B0 + " - " + D(t) + " = " + D(r6(B0 - t))) + " m, soit " + M(v) + " cm.",
      [GS("Ruban pour un seul, en m ?", u, M(D(r) + " + " + D(k / 100) + " = " + D(u)) + "."), GS("Ruban pour tous (m) ?", t, M(n + " \\cdot " + D(u) + " = " + D(t)) + "."), GS("Reste en cm ?", v, M(D(r6(B0 - t)) + "\\text{ m} = " + v + "\\text{ cm}") + ".")],
      [TR(r6(B0 - t), "C'est en mètres ; on demande des centimètres."), TR(Math.round((B0 - n * r) * 100), "Compte aussi le nœud de chaque emballage."), TR(Math.round((B0 - n * (r + k / 10)) * 100), "Un mètre vaut 100 cm.")]); };
  more("ulong", 3, P1(bobine, "ruban pour un emballage, pour tous, puis le reste converti", "diviser la bobine par le nombre d'emballages", "additionner mètres et centimètres sans convertir"));
  tech("ulong", 2, "bobine");
  const citerne = () => { const Vm = pk([1.2, 1.5, 2.4, 3]), n = R.int(12, 45), a = pk([8, 10, 11, 12]), m = 4 * R.int(10, 40), b = pk([50, 75, 150]), VL = Vm * 1000, A = n * a, Bt = r6((m * b) / 100), v = r6(VL - A - Bt); if (v < 101 || v === 1000) return null;
    return V("citerne", "Une citerne de " + M(D(Vm)) + " m³ est pleine d'eau de pluie. On en remplit " + M(n) + " arrosoirs de " + M(a) + " L et " + M(m) + " bouteilles de " + M(b) + " cL. Combien de litres d'eau reste-t-il dans la citerne ?", v,
      M(D(Vm) + "\\text{ m}^3 = " + Ni(VL) + "\\text{ L}") + " ; arrosoirs " + M(n + " \\cdot " + a + " = " + A) + " L ; bouteilles " + M(m + " \\cdot " + b + " = " + Ni(m * b)) + " cL " + M("= " + D(Bt)) + " L ; reste " + M(Ni(VL) + " - " + A + " - " + D(Bt) + " = " + D(v)) + " L.",
      [GS("Contenance de la citerne en L ?", VL, "1 m³ = 1000 L : " + M(Ni(VL)) + "."), GS("Eau des arrosoirs (L) ?", A, M(n + " \\cdot " + a + " = " + A) + "."), GS("Eau des bouteilles en L ?", Bt, M(Ni(m * b)) + " cL = " + M(D(Bt)) + " L."), GS("Reste (L) ?", v, M(D(v)) + ".")],
      [TR(r6(VL - A - m * b), "Les bouteilles sont en cL : convertis-les en litres."), TR(r6(VL - A - Bt * 10), "Un litre vaut 100 cL."), TR(r6(Vm * 100 - A - Bt), "Un mètre cube vaut 1000 litres.")]); };
  more("uvol", 3, P1(citerne, "convertir la citerne en L, l'eau des arrosoirs et des bouteilles en L, puis le reste", "soustraire tous les nombres de l'énoncé", "convertir la citerne en cL"));
  tech("uvol", 3, "citerne");
  I("ulong", { "bobine": "Ruban d'un emballage en mètres (nœud compris), pour tous, puis le reste en centimètres." });
  I("uaire", { "domaine-ha": "Mets tout en hectares : 1 ha = 100 a = 10'000 m²." });
  I("uvol", { "citerne": "Mets tout en litres : 1 m³ = 1000 L, 100 cL = 1 L." });
  I("utemps", { "tournoi": "Convertis une durée en minutes ; compte les pauses : une de moins que de parties.", "depart-differe": "Remonte de l'heure de fin la durée du programme : à quelle heure démarre-t-il ?" });
  /* 18.12 (lecture critique 9e ch. 2, suivi/lectures/2026-12-18_c9.md, n° 1–3) : niveaux 3 qui recopiaient un niveau 2 (ou le N1 en
     hectares), formes identiques au N1 et au N2 ; indices PAR FORME (l'indice unique de la notion contredisait le pas à pas). */
  const { hors } = X, dec2 = X.A9.utemps[3][1]; /* old("utemps", 3, [geneve, serie, rando], "dec"), avant le retrait du N3 */
  hors("uaire", 1, "terrain"); hors("uaire", 2, "intrus"); /* aire puis conversion : deux étapes (N2) ; intrus = une conversion répétée (N1 par la règle) */
  hors("uaire", 3, "terrain", "erreur", "comparer"); /* recopiaient le N1 (en ha) et le N2 */
  hors("uvol", 3, "somme-cap", "intrus"); hors("ulong", 3, "mixte"); /* recopiaient le N2 (« 4 m 56 cm en m » au N3) */
  hors("utemps", 1, "match", "cuisine"); /* heures en minutes PUIS addition : deux étapes, au N2 comme le train (17.12) */
  hors("utemps", 3, "car-h", "avion-h", "train-h", "marathon-s", "film-s", "concert-s", "geneve-dec", "serie-dec", "rando-dec"); /* mêmes générateurs qu'au N2 */
  const largeur = () => { const [L, l] = pk([[160, 150], [200, 120], [250, 96], [240, 125], [150, 80], [300, 75], [180, 125], [320, 75]]), A = L * l, h = r6(A / 1e4), c = pk(["champ", "verger", "pré"]);
    return V("largeur-ha", "Un " + c + " rectangulaire a une aire de " + M(D(h)) + " ha et une longueur de " + M(L) + " m. Quelle est sa largeur (en m) ?", l,
      M(D(h) + "\\text{ ha} = " + Ni(A) + "\\text{ m}^2") + " ; largeur " + M(Ni(A) + " \\div " + L + " = " + l) + " m.",
      [GS("Aire en m² ?", A, "1 ha = 10'000 m² : " + M(Ni(A)) + " m²."), GS("Largeur (m) ?", l, M(Ni(A) + " \\div " + L + " = " + l) + ".")],
      [TR(r6((h * 100) / L), "Un hectare vaut 10'000 m², pas 100 m²."), TR(r6((h * 1000) / L), "Un hectare vaut 10'000 m², pas 1000 m²."), TR(r6(h / L), "Convertis d'abord les hectares en m².")]); };
  more("uaire", 3, P1(largeur, "convertir l'aire en m², puis la diviser par la longueur", "diviser l'aire en ha par la longueur", "multiplier l'aire par la longueur"));
  tech("uaire", 1, "largeur-ha");
  if (dec2) more("utemps", 2, () => { const q = dec2(); return q && /-dec$/.test(q.ctx) ? q : null; }); /* arrondi au centième d'une conversion : N2 */
  I("ulong", { "monte-charge": "Masse disponible pour les cartons (en kg), puis combien de fois un carton y entre : on garde la partie entière.",
    "camion": "Mets toutes les masses en tonnes (1 t = 1000 kg, 1 kg = 1000 g), sans oublier le camion vide.", "pas": "Distance en cm (longueur d'un pas fois nombre de pas), puis en m, puis en km.",
    "colis": "Mets les deux masses en grammes avant de soustraire.", "piste": "Mets la distance en mètres, puis divise par la longueur d'un tour.", "calc-m": "Mets les deux longueurs en mètres avant d'additionner.",
    "comparer": "Convertis toutes les mesures dans la même unité, puis compare.", "intrus": "Convertis les quatre mesures dans la même unité, puis cherche celle qui diffère.", "mixte": "Convertis la petite unité dans la grande, puis ajoute." });
  I("uaire", { "terrain": "Aire en m² (longueur fois largeur), puis en ares : 1 a = 100 m² (carré de 10 m de côté).", "conv-ha": "1 a = 100 m² (carré de 10 m de côté) ; 1 ha = 100 a = 10'000 m² ; 1 km² = 100 ha.",
    "rendement": "Mets la récolte en kg et le champ en ares (1 ha = 100 a), puis divise.", "carrelage": "Mets les deux aires en cm² : 1 m² = 10'000 cm².", "largeur-ha": "Mets l'aire en m² (1 ha = 10'000 m²), puis divise par la longueur.",
    "intrus": "Convertis les quatre aires dans la même unité (×100 à chaque rang ; 1 a = 100 m², 1 ha = 10'000 m²), puis cherche celle qui diffère.", "comparer": "Convertis les trois aires en dm² (×100 à chaque rang), puis compare." });
  I("uvol", { "somme-cap": "Mets les trois capacités en cL (1 L = 100 cL, 1 dL = 10 cL), puis additionne.", "intrus": "Convertis les quatre capacités dans la même unité (×10 à chaque rang), puis cherche celle qui diffère.",
    "vidange": "Mets le volume en litres (1 m³ = 1000 L), puis divise par le débit.", "aquarium": "Mets le volume en litres (1 L = 1000 cm³), puis divise par la contenance d'un bidon.",
    "bouteilles": "Mets le vin en dL (1 kL = 1000 L = 10'000 dL) : nombre de bouteilles pleines, puis de caisses.", "doses": "Mets le flacon en mL (1 cL = 10 mL) : nombre de doses, puis de jours complets.", "verres": "Mets la bouteille en cL (1 L = 100 cL), puis divise par un verre." });
  I("utemps", { "match": "Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes.", "cuisine": "Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes.", "train": "Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes." });
})();
// @chapitre premiers reladd fracadd valnum symetries — 9e : vrais N3 (nombres premiers, relatifs, fractions, valeur numérique, symétries ; 17.12 nuit, /contenu, rapport tools/archive/contenu_n3_9e_17-12.md)
(function () {
  const X = globalThis.N9; if (!X || typeof indicesForme === "undefined") return;
  const { V, P1, TR, more, tech, pk, r6, D, Dc, F, Mi, Ni, gcd9, shf } = X, I = (id, m) => indicesForme(id, m, { seul: 9 });
  const tarifInv = () => { const o = pk(["kayak", "vélo électrique", "paddle"]), un = "heures", f = pk([8, 12, 15]), u = pk([4.5, 6.5, 7.5, 9]), h = R.int(2, 6), k = R.int(3, 5), p = r6(f + u * h), S = r6(k * p);
    return V("tarif-inverse", "Le prix (en CHF) de la location d'un " + o + " est donné par la formule " + M("P = " + f + " + " + D(u) + " \\cdot h") + ", où " + M("h") + " est le nombre d'" + un + ". " + M(k) + " amis louent chacun un " + o + " pour la même durée et paient ensemble " + M(D(S)) + " CHF. Pendant combien d'heures chacun a-t-il loué son " + o + " ?", h,
      "Un " + o + " : " + M(D(S) + " : " + k + " = " + D(p)) + " CHF ; sans la part fixe : " + M(D(p) + " - " + f + " = " + D(r6(u * h))) + " ; " + M(D(r6(u * h)) + " : " + D(u) + " = " + h) + ".",
      [GS("Prix payé pour UN " + o + " (CHF) ?", p, M(D(S) + " : " + k + " = " + D(p)) + "."), GS("Prix sans la part fixe (CHF) ?", r6(u * h), M(D(p) + " - " + f + " = " + D(r6(u * h))) + "."), GS("Nombre d'" + un + " ?", h, M(D(r6(u * h)) + " : " + D(u) + " = " + h) + ".")],
      [TR(r6((S - f) / u), "La somme est payée pour toutes les locations : trouve d'abord le prix d'une seule."), TR(r6(p / u), "Retire d'abord la part fixe, qui ne dépend pas de la durée."), TR(r6((S - k * f) / u), "Chaque location compte une seule fois les heures : divise aussi par le nombre d'amis.")]); };
  const seuilTarif = () => { const [o, en, de] = pk([["À la piscine", "entrées", "d'"], ["Au cinéma du quartier", "séances", "de "], ["À la patinoire", "entrées", "d'"]]), a = pk([2, 2.5, 3, 3.5, 4]), d = pk([1.5, 2, 2.5, 3]), b = r6(a + d), F0 = pk([30, 36, 40, 45, 48, 60]), q = r6(F0 / d), n = Math.floor(q + 1e-9) + 1; if (n < 6 || !Number.isInteger(r6(q * 100))) return null;
    return V("seuil-tarif", o + ", le tarif A coûte " + M("P = " + F0 + " + " + D(a) + " \\cdot n") + " (carte annuelle puis prix réduit) et le tarif B " + M("P = " + D(b) + " \\cdot n") + ", où " + M("n") + " est le nombre " + de + en + " (prix en CHF). À partir de combien " + de + en + " le tarif A est-il strictement moins cher ?", n,
      "À chaque fois, A coûte " + M(D(b) + " - " + D(a) + " = " + D(d)) + " CHF de moins que B ; il faut " + M(F0 + " : " + D(d) + " = " + D(q)) + " fois pour compenser la carte" + (Number.isInteger(q) ? " (à " + q + ", les deux tarifs sont égaux)" : "") + " ; A est moins cher dès " + M(n) + " " + en + ".",
      [GS("Économie par fois avec le tarif A (CHF) ?", d, M(D(b) + " - " + D(a) + " = " + D(d)) + "."), GS("Calcule " + M(F0 + " : " + D(d)) + ".", q, M(D(q)) + "."), GS("À partir de combien " + de + en + " ?", n, "Premier entier qui dépasse " + M(D(q)) + " : " + M(n) + ".")],
      [TR(q, Number.isInteger(q) ? "À ce nombre, les deux tarifs sont égaux : on veut A strictement moins cher." : "Le nombre " + de + en + " est un entier : lequel dépasse ce quotient ?"), TR(Math.floor(F0 / a) + 1, "Compare avec le tarif B : c'est l'écart entre les deux prix qui rembourse la carte."), TR(Math.floor(F0 / b) + 1, "La carte est remboursée par l'écart entre les deux prix, pas par le prix B.")]); };
  const boite = () => { const L = R.int(12, 30), c = pk([2, 4, 6, 8]), l = L - c, h = r6(l / 2), S = r6(L * l + L * h + l * h), A = r6(2 * S); if (l < 6) return null;
    return V("formule-boite", "Une boîte en carton a la forme d'un pavé droit de longueur " + M("L") + ", de largeur " + M("\\ell = L - " + c) + " et de hauteur " + M("h = \\ell : 2") + " (en cm). L'aire de carton est " + M("A = 2 \\cdot (L \\cdot \\ell + L \\cdot h + \\ell \\cdot h)") + ". Calcule " + M("A") + " (en cm²) pour " + M("L = " + L) + ".", A,
      M("\\ell = " + L + " - " + c + " = " + l) + " ; " + M("h = " + l + " : 2 = " + D(h)) + " ; " + M("A = 2 \\cdot (" + L * l + " + " + D(r6(L * h)) + " + " + D(r6(l * h)) + ") = 2 \\cdot " + D(S) + " = " + Ni(A)) + " cm².",
      [GS("Largeur " + M("\\ell") + " (cm) ?", l, M(L + " - " + c + " = " + l) + "."), GS("Hauteur " + M("h") + " (cm) ?", h, M(l + " : 2 = " + D(h)) + "."), GS("Aire " + M("A") + " (cm²) ?", A, M("2 \\cdot " + D(S) + " = " + Ni(A)) + ".")],
      [TR(S, "La parenthèse est multipliée par 2 (chaque face a sa face opposée)."), TR(r6(2 * L * l + L * h + l * h), "Le 2 multiplie toute la parenthèse."), TR(r6(2 * (L * L + L * h + L * h)), "Calcule d'abord la largeur : " + M("\\ell") + " n'est pas égale à " + M("L") + ".")]); };
  more("valnum", 3, P1(tarifInv, "prix d'une location, retirer la part fixe, diviser par le prix horaire", "diviser la somme par le prix horaire", "remplacer h par la somme payée"),
    P1(seuilTarif, "économie par fois, combien de fois pour payer la carte, puis l'entier suivant", "comparer les deux tarifs pour une seule fois", "diviser le prix de la carte par le prix B"),
    P1(boite, "calculer la largeur, puis la hauteur, puis remplacer dans la formule", "remplacer toutes les lettres par " + "L", "calculer seulement la parenthèse"));
  tech("valnum", 0, "formule-boite"); tech("valnum", 2, "tarif-inverse", "seuil-tarif");
  const clubEc = () => { const [o, s1, s2, s3] = pk([["Dans un club de sport", "font du tennis", "font de la natation", "jouent au basket"], ["Dans une école de musique", "jouent du piano", "jouent de la guitare", "jouent du violon"], ["Dans un sondage auprès des élèves d'un collège", "viennent à pied", "viennent en bus", "viennent à vélo"]]),
      [p, q] = pk([[[1, 4], [1, 3]], [[1, 6], [3, 8]], [[1, 5], [3, 10]], [[2, 9], [1, 3]], [[1, 8], [5, 12]], [[1, 6], [2, 5]]]), Dn = (p[1] * q[1]) / gcd9(p[1], q[1]), a = (p[0] * Dn) / p[1], u = a + (q[0] * Dn) / q[1], rN = Dn - u; if (rN <= a) return null; const N0 = Dn * R.int(4, 12), v = ((rN - a) * N0) / Dn;
    return V("club-ecart", o + " de " + Mi(N0) + " personnes, chacune a un seul choix : les " + M(F(p[0], p[1])) + " " + s1 + ", les " + M(F(q[0], q[1])) + " " + s2 + " et les autres " + s3 + ". Combien de personnes de plus " + s3 + " que de personnes qui " + s1 + " ?", v,
      "Déjà répartis : " + M(F(p[0], p[1]) + " + " + F(q[0], q[1]) + " = " + F(u, Dn)) + " ; les autres : " + M("1 - " + F(u, Dn) + " = " + F(rN, Dn)) + " ; écart " + M(F(rN, Dn) + " - " + F(a, Dn) + " = " + F(rN - a, Dn)) + " de " + Ni(N0) + ", soit " + M(v) + " personnes.",
      [GS("Fraction des deux premiers choix : numérateur sur " + Dn + " ?", u, M(F(u, Dn)) + "."), GS("Fraction des autres : numérateur sur " + Dn + " ?", rN, M(F(rN, Dn)) + "."), GS("Combien de personnes de plus ?", v, M(F(rN - a, Dn) + " \\cdot " + N0 + " = " + v) + ".")],
      [TR((rN * N0) / Dn, "C'est le nombre de personnes du dernier groupe ; on demande l'écart avec le premier."), TR((a * N0) / Dn, "C'est le premier groupe ; on demande de combien le dernier le dépasse."), TR(N0 - (u * N0) / Dn - (q[0] * N0) / q[1], "Compare le dernier groupe avec le PREMIER.")]); };
  const exposeMin = () => { const w = pk([["Mia", "un exposé", "chercher des documents", "rédiger", "préparer ses diapositives"], ["Noé", "son entraînement de foot", "s'échauffer", "faire des exercices de passes", "le petit match"], ["Inès", "ses révisions", "relire son cours", "faire des exercices", "un test d'entraînement"]]), T = pk([1.5, 2, 2.5]),
      [p, q] = pk([[[1, 4], [2, 3]], [[1, 3], [3, 4]], [[2, 5], [1, 3]], [[1, 6], [3, 4]], [[3, 10], [2, 3]], [[1, 4], [5, 6]], [[5, 12], [1, 3]]]), Dn = (p[1] * q[1]) / gcd9(p[1], q[1]), u = (p[0] * Dn) / p[1] + (q[0] * Dn) / q[1], TN = T * Dn, rN = TN - u, v = (rN * 60) / Dn; if (v < 15 || !Number.isInteger(TN)) return null;
    return V("expose-min", w[0] + " s'est donné " + (T === 1.5 ? "une heure et demie" : T === 2 ? "deux heures" : "deux heures et demie") + " pour " + w[1] + ". " + (w[0] === "Noé" ? "Il" : "Elle") + " passe les " + M(F(p[0], p[1])) + " d'une heure à " + w[2] + ", puis les " + M(F(q[0], q[1])) + " d'une heure à " + w[3] + ". Combien de minutes reste-t-il pour " + w[4] + " ?", v,
      "Déjà utilisé : " + M(F(p[0], p[1]) + " + " + F(q[0], q[1]) + " = " + F(u, Dn)) + " h ; reste " + M(D(T) + " - " + F(u, Dn) + " = " + F(TN, Dn) + " - " + F(u, Dn) + " = " + F(rN, Dn)) + " h, soit " + M(F(rN, Dn) + " \\cdot 60 = " + v) + " min.",
      [GS("Temps déjà utilisé, en heure : numérateur sur " + Dn + " ?", u, M(F(u, Dn)) + " h."), GS("Temps qui reste, en heure : numérateur sur " + Dn + " ?", rN, M(F(rN, Dn)) + " h."), GS("En minutes ?", v, M(F(rN, Dn) + " \\cdot 60 = " + v) + ".")],
      [TR(r6((u * 60) / Dn), "C'est le temps déjà utilisé ; on demande ce qui reste."), TR(r6(rN / Dn), "C'est en heures ; on demande des minutes."), TR(r6((T - (p[0] + q[0]) / (p[1] + q[1])) * 60), "Mets les deux fractions au même dénominateur avant de les additionner.")]); };
  more("fracadd", 3, P1(clubEc, "fraction des deux premiers groupes, fraction du dernier, puis écart en personnes", "additionner les deux fractions et s'arrêter", "soustraire les dénominateurs"),
    P1(exposeMin, "additionner les deux fractions d'heure, soustraire du temps prévu, convertir en minutes", "convertir chaque dénominateur en minutes", "soustraire les deux fractions"));
  tech("fracadd", 2, "club-ecart", "expose-min");
  const devFact = () => { const S = shf([2, 3, 5, 7, 11]).slice(0, 3).sort((a, b) => a - b), lo = 100 * R.int(1, 4), hi = lo + 100, ps = (n) => { const f = []; for (let p = 2, m = n; m > 1; p++) while (m % p === 0) { if (!f.includes(p)) f.push(p); m /= p; } return f.join(); };
    const C = []; for (let n = lo; n <= hi; n++) if (ps(n) === S.join()) C.push(n); if (C.length < 2 || C.length > 4) return null;
    const cond = shf([["n'est pas multiple de 4", (n) => n % 4 !== 0, "ne suis pas multiple de 4"], ["est impair", (n) => n % 2 === 1, "suis impair"], ["n'est pas multiple de 9", (n) => n % 9 !== 0, "ne suis pas multiple de 9"], ["est multiple de 4", (n) => n % 4 === 0, "suis multiple de 4"], ["est multiple de 9", (n) => n % 9 === 0, "suis multiple de 9"], ["est multiple de 25", (n) => n % 25 === 0, "suis multiple de 25"]]).find(([, t]) => C.filter(t).length === 1); if (!cond) return null; const v = C.find(cond[1]), P = S[0] * S[1] * S[2];
    return V("facteurs-devinette", "Je suis un nombre entre " + M(lo) + " et " + M(hi) + ". Mes seuls facteurs premiers sont " + M(S[0]) + ", " + M(S[1]) + " et " + M(S[2]) + " (chacun au moins une fois), et je " + cond[2] + ". Qui suis-je ?", v,
      "Le plus petit de ces nombres : " + M(S.join(" \\cdot ") + " = " + P) + ". Entre " + lo + " et " + hi + ", en répétant des facteurs : " + C.join(", ") + ". Seul " + M(v) + " " + cond[0] + ".",
      [GS("Produit " + M(S.join(" \\cdot ")) + " ?", P, M(P) + "."), GS("Combien de nombres entre " + lo + " et " + hi + " ont exactement ces facteurs premiers ?", C.length, C.join(", ") + "."), GS("Lequel " + cond[0] + " ?", v, M(v) + ".")],
      C.filter((n) => n !== v).map((n) => TR(n, "Ce nombre a bien ces facteurs premiers, mais relis la dernière condition.")).concat([TR(P, "Ce produit n'est pas dans l'intervalle : répète un ou plusieurs facteurs.")])); };
  more("premiers", 3, P1(devFact, "produit des trois facteurs, ses multiples sans autre facteur dans l'intervalle, puis la condition", "multiplier les trois facteurs et s'arrêter", "chercher un nombre premier de l'intervalle"));
  tech("premiers", 1, "facteurs-devinette");
  const ampli = () => { const lieu = pk(["À La Brévine", "À Saint-Moritz", "Au Säntis", "À La Chaux-de-Fonds"]), m = -r6(R.int(25, 125) / 10), e = r6(R.int(60, 180) / 10), mx = r6(m + e), dl = r6(R.int(15, 95) / 10), v = r6(mx - dl); if (v === 0 || mx <= 0 || dl >= e || v === m) return null;
    return V("amplitude", lieu + ", la température la plus basse de la semaine a été " + M(D(m)) + " °C, et l'écart entre la plus haute et la plus basse " + M(D(e)) + " °C. Lundi, il faisait " + M(D(dl)) + " °C de moins qu'au moment le plus chaud. Quelle température faisait-il lundi (en °C) ?", v,
      "Plus haute : " + M(D(m) + " + " + D(e) + " = " + D(mx)) + " °C ; lundi : " + M(D(mx) + " - " + D(dl) + " = " + D(v)) + " °C.",
      [GS("Température la plus haute (°C) ?", mx, M(D(m) + " + " + D(e) + " = " + D(mx)) + "."), GS("Lundi (°C) ?", v, M(D(mx) + " - " + D(dl) + " = " + D(v)) + ".")],
      [TR(r6(m - e), "La plus haute est AU-DESSUS de la plus basse : ajoute l'écart."), TR(r6(m + dl), "Lundi se compare au moment le plus CHAUD."), TR(r6(e - dl), "Pars de la plus basse, qui est négative.")]); };
  more("reladd", 3, P1(ampli, "trouver la plus haute, puis retirer l'écart de lundi", "soustraire l'écart de la plus basse", "soustraire les deux écarts"));
  tech("reladd", 2, "amplitude");
  const compoInv = () => { const M0 = [R.int(-6, 6), R.int(-6, 6)], u = [R.int(-5, 5), R.int(-5, 5)], N0 = [M0[0] + u[0], M0[1] + u[1]], P = [R.int(-7, 7), R.int(-7, 7)], Q = [P[0] + u[0], P[1] + u[1]], s = pk(["ox", "oy", "o"]);
    const Pp = s === "ox" ? [Q[0], -Q[1]] : s === "oy" ? [-Q[0], Q[1]] : [-Q[0], -Q[1]], i = R.int(0, 1), v = P[i]; if (!u[0] || !u[1] || !v || Math.abs(v) === 1 || !Pp[0] || !Pp[1] || !Q[0] || !Q[1] || P[0] === P[1] || Pp[i] === v || Math.abs(Pp[i]) === Math.abs(v)) return null;
    const pt = (a) => "(" + a[0] + "\\,;\\," + a[1] + ")", nomS = { ox: "la symétrie d'axe des abscisses", oy: "la symétrie d'axe des ordonnées", o: "la symétrie de centre l'origine" }[s];
    return V("compo-inverse", "On applique à un point " + M("P") + " la translation qui amène " + M("M" + pt(M0)) + " sur " + M("N" + pt(N0)) + ", puis " + nomS + ". On obtient " + M("P'" + pt(Pp)) + ". Quelle est " + (i ? "l'ordonnée" : "l'abscisse") + " de " + M("P") + " ?", v,
      "On défait dans l'ordre inverse : avant la symétrie, le point était " + M(pt(Q)) + " ; la translation ajoute " + M(u[0]) + " à l'abscisse et " + M(u[1]) + " à l'ordonnée ; donc " + M("P" + pt(P)) + ".",
      [GS("Avant la symétrie : " + (i ? "ordonnée" : "abscisse") + " du point ?", Q[i], M(pt(Q)) + "."), GS("Déplacement de la translation sur " + (i ? "l'ordonnée" : "l'abscisse") + " (de M à N) ?", u[i], M(N0[i] + " - " + (M0[i] < 0 ? "(" + M0[i] + ")" : M0[i]) + " = " + u[i]) + "."), GS((i ? "Ordonnée" : "Abscisse") + " de P ?", v, M(Q[i] + " - " + (u[i] < 0 ? "(" + u[i] + ")" : u[i]) + " = " + v) + ".")],
      [TR(Q[i] + u[i], "Pour revenir en arrière, on fait la translation dans l'autre sens."), TR(Pp[i] - u[i], "Défais d'abord la symétrie : elle a été faite en dernier."), TR(-v, "Vérifie le signe en refaisant les deux transformations.")]); };
  more("symetries", 3, P1(compoInv, "défaire la symétrie, trouver le déplacement de M à N, puis défaire la translation", "appliquer encore la translation puis la symétrie", "lire la coordonnée de P'"));
  tech("symetries", 2, "compo-inverse");
  I("premiers", { "facteurs-devinette": "Multiplie les trois facteurs ; quels multiples de ce produit, sans autre facteur premier, sont dans l'intervalle ?" });
  I("reladd", { "amplitude": "La plus haute est au-dessus de la plus basse d'une valeur égale à l'écart." });
  I("fracadd", { "club-ecart": "Quelle fraction reste pour le dernier groupe ? Compare-la à celle du premier, sur le même dénominateur.", "expose-min": "Additionne les deux fractions d'heure sur un même dénominateur, retire-les du temps prévu, puis passe en minutes." });
  I("valnum", { "tarif-inverse": "Que paie UN ami ? Retire ensuite la part qui ne dépend pas de la durée.", "seuil-tarif": "Que gagne-t-on à chaque fois avec le tarif A ? Combien de fois faut-il pour rembourser la carte ?", "formule-boite": "Calcule d'abord la largeur, puis la hauteur ; remplace ensuite dans la formule, parenthèse d'abord." });
  I("symetries", { "compo-inverse": "Défais les transformations à l'envers : d'abord la symétrie, puis la translation dans l'autre sens." });
})();
// @chapitre perim aire2 angtype quadri solides — 9e : figures N1–N2 (18.12, /contenu figures 9e suite, MUST 8 ; rapport tools/archive/contenu_figures11_9_18-12.md)
/* Formes N1–N2 encore sans figure (ou variantes sans figure) : rectangle dont la largeur est donnée, parallélogramme à base décimale,
   angle plat partagé (« le double de l'autre »), angles voisins d'un parallélogramme, losange et parallélogramme à comparer, pavé du
   développement. Cotes = nombres de l'énoncé, inconnue en « ? » ; la valeur cherchée sert seulement aux proportions, jamais écrite. 9e seule. */
(function () {
  if (typeof VARX === "undefined" || typeof FIG === "undefined" || typeof GF === "undefined" || typeof GEO === "undefined") return;
  const p9 = () => { const p = (typeof Engine !== "undefined" && Engine.curProf) || (typeof state !== "undefined" && state && state.profile); return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 9); };
  const nu = (q) => [...String(q.q).replace(/\{,\}/g, ",").replace(/\\text\{([^}]*)\}/g, "$1").replace(/\^\{?\d\}?|²|³/g, "").replace(/\\[ ,;]|\\\(|\\\)|<[^>]+>/g, " ")
    .matchAll(/(\d+(?:,\d+)?)\s*(cm|dm|m)?(?![\w])/g)].map((m) => ({ v: +m[1].replace(",", "."), s: m[1] + (m[2] ? " " + m[2] : "") }));
  const S = (x) => x.s, k = (q) => [2, 3, 4, 5][["double", "triple", "quadruple", "quintuple"].findIndex((w) => new RegExp("le " + w).test(q.q))] || 0;
  const voisins = (q, n) => { const m = k(q), a = m ? 180 / (m + 1) : n[0] ? (180 - n[0].v) / 2 : 0; return a > 0 ? GF.paraAngles(a, { la: " ", lb: "?" }) : null; };
  const F = {
    perim: { "rect-largeur": (q, n, v) => /largeur de/.test(q.q) && v ? GF.rect(v, n[1].v, { lw: "?", lh: S(n[1]) }) : null },
    aire2: { "para-aire": (q, n) => GF.para(n[0].v, n[1].v, { lb: S(n[0]), lh: S(n[1]) }),
      comparer: (q, n) => { const [D, d0, b, h] = n.map((x) => x.v), d = Math.max(d0, 0.45 * D), e = Math.max(D, b) * 0.25, g = GEO(), o = D + e;
        g.poly([[0, 0], [D / 2, d / 2], [D, 0], [D / 2, -d / 2]]).seg([0, 0], [D, 0], { dash: true }).seg([D / 2, d / 2], [D / 2, -d / 2], { dash: true })
          .poly([[o, -h / 2], [o + b, -h / 2], [o + b + h * 0.5, h / 2], [o + h * 0.5, h / 2]]).seg([o + h * 0.5, h / 2], [o + h * 0.5, -h / 2], { cls: "f-accent", dash: true })
          .raw((T) => T.txt(T.X([0, 0]) - 5, T.Y([0, 0]) + 4, S(n[0]), "end") + T.txt(T.X([D / 2, 0]), T.Y([0, d / 2]) - 6, S(n[1]))
            + T.txt(T.X([o + b / 2, 0]), T.Y([0, -h / 2]) + 16, S(n[2])) + T.txt(T.X([o + h * 0.5, 0]) + 5, T.Y([0, 0]) + 4, S(n[3]), "start"));
        return g.svg("losange et parallélogramme", 300, 170, "f-halo"); } },
    angtype: { plat: (q) => { const m = k(q); if (!m) return null; const a = (180 / (m + 1)) * Math.PI / 180;
      return GEO().pt("O", 0, 0, false).pt("A", 3, 0, false).pt("B", -3, 0, false).pt("C", 2.6 * Math.cos(a), 2.6 * Math.sin(a), false).seg("A", "B").seg("O", "C").angle("O", "A", "C", " ", { r: 24 }).angle("O", "C", "B", "?", { r: 30 }).svg("angle plat partagé en deux"); } },
    quadri: { multiple: voisins, "plus-de": voisins },
    solides: { "patron-pave-aire": (q, n) => FIG.box(S(n[0]), S(n[1]), S(n[2])) } };
  for (const id in F) for (const lv of [1, 2]) { const a = VARX[id] && VARX[id][lv]; if (a) a.forEach((f, i) => { const w = () => { const q = f(); const g = q && !q.fig && p9() && F[id][q.ctx]; if (g) { try { const s = g(q, nu(q), q.spec && q.spec.value); if (s) q.fig = s; } catch (e) { /* figure facultative */ } } return q; }; a[i] = Object.assign(w, f); }); }
})();
// @chapitre arith diagr prop angtri decprob volpave proptab change angtype ensco fctlec — 9e : indices propres à chaque forme (18.12, /contenu, rapport tools/archive/contenu_indices9_18-12.md)
/* 18.12 (/contenu, suite des correctifs 9e) : les 11 notions de 9e qui n'avaient qu'un indice général reçoivent un indice PAR FORME
   (même modèle que la 11e : le premier pas de CETTE question, sans calcul tout fait ni résultat, sans contredire le pas à pas ; relus
   sur des tirages réels). Chapitre à la demande (poids du premier chargement de la 9e inchangé) : chargé avec la notion. 9e seule. */
(function () {
  if (typeof indicesForme === "undefined") return;
  const H = (L, h) => Object.fromEntries(L.split(" ").map((c) => [c, h])), I = (id, ...m) => indicesForme(id, Object.assign({}, ...m), { seul: 9 });
  I("arith", H("grand-div pgdc", "Tout diviseur commun des deux nombres divise aussi leur différence : commence par elle."),
    H("ppcm ppcm-multiple", "Cherche d'abord le PGDC des deux nombres : le PPMC s'en déduit."),
    { "equipes": "Une taille d'équipe convient si elle divise exactement le nombre d'élèves : teste chaque proposition.",
      "simp-pgdc": "Pour arriver d'un coup à une fraction irréductible, on simplifie par le PGDC du numérateur et du dénominateur.",
      "ppcm-denom": "Le plus petit dénominateur commun est un multiple des deux dénominateurs : écris les multiples du plus grand.",
      "bus": "Les deux bus repartent ensemble après un multiple commun des deux durées : cherche le plus petit.",
      "sachets": "Le nombre de sachets divise le nombre de billes rouges et celui de billes bleues : c'est leur plus grand diviseur commun.",
      "rangs": "Le nombre d'œufs est un multiple commun des deux tailles de boîte : cherche d'abord leur PPMC.",
      "pgdc-facteurs": "PGDC : garde les facteurs premiers communs aux deux nombres, chacun avec le plus petit exposant.",
      "ppcm-facteurs": "PPMC : garde tous les facteurs premiers qui apparaissent, chacun avec le plus grand exposant.",
      "rectangles": "Les deux côtés sont des diviseurs dont le produit est l'aire : écris les paires de diviseurs.",
      "pavage": "Le côté du carré divise la longueur et la largeur du rectangle : c'est leur plus grand diviseur commun.",
      "bouquets": "Le nombre de bouquets divise le nombre de roses et celui de tulipes : c'est leur PGDC. Partage ensuite les roses.",
      "restes": "Retire le reste : le nombre de billes qui reste est un multiple commun des deux tailles de paquets.",
      "morceaux": "La longueur d'un bout divise les deux longueurs : c'est leur PGDC. Compte ensuite les bouts de chaque corde.",
      "produit": "Le nombre cherché est un multiple du PGDC et un diviseur du PPMC : teste ces nombres." });
  I("angtri", { "sommet": "Les deux angles à la base sont égaux : retire leur somme de 180°.",
    "quadrilatere": "Les quatre angles d'un quadrilatère font 360° : additionne d'abord les trois angles connus.",
    "rect-aigu": "L'angle droit et les deux angles aigus font 180° : que reste-t-il pour les deux angles aigus ?",
    "isocele": "Retire l'angle au sommet de 180°, puis partage le reste entre les deux angles à la base, qui sont égaux.",
    "equi-perim": "Les trois côtés d'un triangle équilatéral ont la même longueur.",
    "triangle": "Les trois angles d'un triangle font 180° : additionne d'abord les deux angles connus.",
    "nature-cotes": "Compare les longueurs : combien de côtés ont la même longueur ?",
    "parallelogramme": "Dans un parallélogramme, deux angles consécutifs sont supplémentaires : ensemble, ils font 180°.",
    "type-tri": "Calcule d'abord le troisième angle, puis regarde : y a-t-il un angle droit ? des angles égaux ?",
    "axes": "Dessine chaque triangle : un axe de symétrie échange deux côtés de même longueur.",
    "possible": "Ajoute un angle droit et un angle obtus : que resterait-il pour le troisième angle du triangle ?",
    "exterieur": "Calcule d'abord l'angle du triangle en \\(C\\) ; l'angle extérieur est son supplémentaire.",
    "ext-iso": "L'angle extérieur en \\(C\\) et l'angle \\(\\widehat{C}\\) sont supplémentaires ; le triangle est isocèle en \\(A\\) : ses angles en \\(B\\) et en \\(C\\) sont égaux.",
    "iso-ecart": "L'angle au sommet vaut un angle à la base plus l'écart : sans cet écart, les trois angles seraient égaux.",
    "ecarts": "Sans leurs écarts, les deux autres angles seraient égaux au plus petit : retire les écarts de 180°.",
    "trois-egaux": "Les quatre angles font 360° : que valent ensemble les trois angles égaux ?",
    "quad-parts": "Les quatre angles font 360° et se partagent en parts égales : combien de parts en tout ?",
    "trapeze": "Les quatre angles d'un quadrilatère font 360°, et deux d'entre eux sont droits.",
    "proportion": "Les trois angles font 180° en tout : combien de parts égales au total ?" });
  I("angtype", H("med-milieu", "La médiatrice coupe le segment en son milieu : \\(I\\) partage \\([AB]\\) en deux longueurs égales."),
    H("aigus", "Un angle aigu mesure strictement moins de 90° : teste chaque mesure."),
    H("obtus", "Un angle obtus mesure strictement entre 90° et 180° : teste chaque mesure."),
    { "med-distance": "Tout point de la médiatrice d'un segment est à la même distance des deux extrémités du segment.",
      "plat": "Les deux angles forment ensemble l'angle plat, qui mesure 180°.",
      "droit": "Les deux angles forment ensemble l'angle droit, qui mesure 90°.",
      "nature": "Compare la mesure à 90°, à 180° et à 360° : entre quelles bornes se trouve-t-elle ?",
      "pizza": "Les parts égales font ensemble le tour complet, qui mesure 360°.",
      "med-propriete": "Fais un croquis de la droite décrite et vérifie chaque proposition sur ton dessin.",
      "med-definition": "Fais un croquis de la droite décrite et vérifie chaque proposition sur ton dessin.",
      "mediatrice-perimetre": "\\(M\\) est sur la médiatrice de \\([AB]\\) : \\(MB = MA\\). Additionne ensuite les trois côtés.",
      "bissectrice": "La bissectrice partage l'angle en deux angles égaux.",
      "bissectrice@3": "L'angle entre les deux bissectrices est formé de la moitié de chacun des deux angles.",
      "bissectrice-inverse": "L'angle de départ est formé des deux moitiés égales.",
      "droits-plats": "Droit : exactement 90° ; plat : exactement 180°. Compte les deux sortes.",
      "med-equidistant": "Quels points sont à la même distance de deux villages ? Il en faut pour chaque paire de villages.",
      "tour-3": "Les trois angles forment ensemble le tour complet, qui mesure 360°.",
      "tour-4": "Les quatre angles forment le tour complet, 360° : additionne d'abord les trois angles connus.",
      "rentrant": "Compte en angles saillants : combien d'angles saillants le tour complet de 360° contient-il ?",
      "tour-parts": "Retire d'abord l'angle droit du tour complet ; le reste se partage en parts égales.",
      "bis-triangle": "Calcule d'abord l'angle \\(\\widehat{C}\\), puis sa moitié ; regarde ensuite le triangle \\(ADC\\).",
      "horloge": "Repère d'abord la position de chaque aiguille, en degrés depuis le haut du cadran : la petite aiguille avance aussi pendant l'heure." });
  I("diagr", H("moyenne v27-moy-vélo v27-moy-lecture v27-moy-saut", "Additionne toutes les valeurs, puis divise par le nombre de valeurs."),
    { "secteur-effectif": "Quelle fraction des 360° le secteur occupe-t-il ? Il représente la même fraction des élèves.",
      "v27-moy-somme": "La moyenne, c'est la somme divisée par le nombre de valeurs : fais l'opération inverse pour retrouver la somme.",
      "barres": "Lis la hauteur des deux barres sur l'axe vertical (vérifie la graduation), puis calcule l'écart.",
      "notes": "Chaque note compte autant de fois que son effectif : commence par le nombre total d'élèves.",
      "moy-correction": "Retrouve d'abord la somme des notes à partir de la moyenne, puis corrige-la de l'écart entre les deux notes.",
      "moy-atteindre": "Quelle somme de notes faut-il pour avoir cette moyenne avec une note de plus ? Retire les notes déjà obtenues.",
      "moy-groupes": "Calcule la somme des notes de chaque classe (moyenne fois effectif), puis divise par l'effectif total." });
  I("prop", H("pommes", "Calcule d'abord le prix d'un kilo (passage à l'unité), puis multiplie."),
    H("tissu prix-decimal", "Calcule d'abord le prix d'un mètre (passage à l'unité), puis multiplie."),
    { "reco": "Pour chaque situation : si une grandeur double, l'autre double-t-elle aussi ? Pour zéro, l'autre vaut-elle zéro ?",
      "cahiers": "Calcule d'abord le prix d'un cahier (passage à l'unité), puis multiplie.",
      "conso": "Calcule la consommation pour une distance plus petite (passage à l'unité), puis multiplie.",
      "robinet": "Calcule d'abord le nombre de litres par minute, puis le temps qu'il faut pour le volume voulu.",
      "recette": "Calcule d'abord la quantité de farine pour une personne, puis multiplie.",
      "imprimante": "Calcule d'abord le nombre de pages imprimées en une minute, puis multiplie.",
      "machine": "Calcule d'abord le nombre de pièces fabriquées en une heure, puis multiplie.",
      "taxi-non-prop": "Le prix n'est pas proportionnel à la distance : l'écart des prix correspond à l'écart des distances. Commence par le prix d'un km.",
      "recette-max": "Pour chaque ingrédient, cherche pour combien de personnes il suffit ; le plus petit de ces nombres l'emporte.",
      "autonomie": "Combien de fois la consommation pour 100 km tient-elle dans le réservoir ?" });
  I("decprob", H("addition cadeau", "Additionne d'abord toutes les dépenses, puis partage entre les amis."),
    H("cinema rendu", "Calcule d'abord ce que tu dépenses (les places, puis le pop-corn), puis retire-le de ce que tu as."),
    { "farine": "Multiplie la masse d'un sac par le nombre de sacs : calcule sans la virgule, puis replace-la.",
      "partage-simple": "Divise la longueur de la planche par le nombre de morceaux.",
      "verre": "Multiplie la contenance d'un verre par le nombre de verres : calcule sans la virgule, puis replace-la.",
      "cahier": "Multiplie le prix d'un cahier par le nombre de cahiers ; tu peux compter en centimes.",
      "taxi": "Calcule d'abord le prix des kilomètres, puis ajoute la prise en charge.",
      "stade": "Compte tous les tours de stade de la semaine et convertis-les en kilomètres, puis ajoute la forêt.",
      "bateau": "Calcule d'abord la masse de toutes les caisses, puis ajoute la masse du bateau vide.",
      "bd": "Calcule d'abord le prix d'une bande dessinée, puis multiplie.",
      "rendu-simple": "Calcule d'abord le prix des croissants, puis retire-le du billet.",
      "courses": "Calcule le prix du gruyère et celui du beurre : ce qui reste du total paie les bananes.",
      "epargne": "Combien manque-t-il encore ? Combien de semaines faut-il pour l'épargner, sans s'arrêter juste avant ?",
      "plein": "Combien de litres d'essence faut-il pour ce trajet ? Calcule ensuite leur prix.",
      "rendu-inverse": "Commence par la dépense : le billet moins le rendu. Retire ensuite le pain.",
      "corde": "Retire d'abord la partie abîmée, puis partage le reste.",
      "carte": "Calcule d'abord le prix d'une entrée avec la carte, puis compare-le au prix normal." });
  I("volpave", { "cube-vol": "Volume d'un cube : arête fois arête fois arête. Commence par l'aire d'une face.",
    "pave-vol": "Volume d'un pavé : aire de la base fois hauteur. Commence par l'aire de la base.",
    "cube-aire": "Un cube a six faces carrées identiques : calcule d'abord l'aire d'une face.",
    "pave-aire": "Un pavé a trois paires de faces identiques : calcule l'aire des trois faces différentes.",
    "cube-arete": "Divise l'aire totale par le nombre de faces : tu obtiens l'aire d'une face carrée.",
    "aquarium-L": "Convertis les dimensions en dm : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\).",
    "carton-L": "Exprime les trois dimensions dans la même unité, le dm : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\).",
    "pave-hauteur": "Volume = aire de la base fois hauteur : calcule l'aire de la base, puis divise.",
    "boite-ouverte": "Sans couvercle : il y a le fond et les quatre faces latérales seulement.",
    "recipient-hauteur": "Convertis le volume d'eau en cm³ (\\(1\\ \\text{L} = 1000\\ \\text{cm}^3\\)), puis divise par l'aire du fond.",
    "niveau-eau": "Convertis le volume d'eau en cm³ (\\(1\\ \\text{L} = 1000\\ \\text{cm}^3\\)), puis divise par l'aire du fond.",
    "cubes-boite": "Compte combien de cubes entiers tiennent sur la longueur, sur la largeur et sur la hauteur, sans les couper." });
  I("proptab", H("mult-par tab-1 tab-2 coef", "Coefficient : divise un nombre de la 2e ligne par le nombre qui lui correspond dans la 1re ligne."),
    H("reco-tab reco-corriger", "Calcule le coefficient sur une colonne juste, puis vérifie chaque colonne."),
    H("complete complete-somme", "Trouve le coefficient avec la colonne complète, puis applique-le au nombre connu."),
    { "reco-propriete": "Pense à un exemple : le prix d'un kilo de pommes, puis de deux kilos. Que devient le prix ?",
      "coef-prix": "Le coefficient, c'est le prix d'un kilo : divise le prix par la masse.",
      "reco-quel-tableau": "Dans chaque tableau, divise chaque nombre de la 2e ligne par celui de la 1re : obtiens-tu toujours le même quotient ?",
      "reco-promo": "Calcule le prix des cahiers du lot au prix d'un cahier, puis compare au prix du lot.",
      "par-personne": "Divise la quantité de farine par le nombre de personnes.",
      "tab-inverse": "Trouve le coefficient avec une colonne complète ; pour remonter de la 2e ligne à la 1re, divise par ce coefficient.",
      "coef-inverse": "De la 2e ligne vers la 1re, on fait l'inverse : divise le nombre de la 1re ligne par celui qui lui correspond dans la 2e." });
  I("change", H("taux-inverse-simple taux-2 tu-as billet", "Francs vers euros : chaque euro coûte le taux en francs. Combien de fois ce taux tient-il dans la somme ?"),
    H("repas taux-1", "Euros vers francs : chaque euro vaut le taux en francs, multiplie."),
    H("baskets jeu", "Convertis d'abord le prix en euros en francs, puis calcule l'écart avec le prix en francs."),
    { "chf-eur": "Pour chaque franc, on obtient le nombre d'euros indiqué : multiplie.",
      "compare-simple": "Convertis le prix en euros en francs, puis compare les deux prix en francs.",
      "hotel": "Calcule le prix en France de toutes les nuits, convertis-le en francs, puis compare au prix en Suisse.",
      "taux-cherche": "Retire d'abord les frais : il reste le prix des euros en francs. Cherche ensuite le prix d'un euro.",
      "commission": "Calcule d'abord le prix des euros en francs, puis ajoute les frais.",
      "retour": "Combien d'euros reçoit-il au départ ? Retire ce qu'il dépense, puis rechange le reste au nouveau taux." });
  I("ensco", H("compte-nat-1 compte-N", "Simplifie d'abord les fractions : un entier naturel est un entier positif ou nul."),
    H("plus-petit-1 plus-petit plus-petit-frac", "Le nombre est-il entier ? positif ? Essaie \\(\\mathbb{N}\\), puis \\(\\mathbb{Z}\\), puis \\(\\mathbb{Q}\\)."),
    { "compte-neg-1": "Un entier négatif est un entier plus petit que zéro : les décimaux et les fractions non entières n'en sont pas.",
      "compte-ZnonN": "Simplifie d'abord les fractions : on cherche les entiers plus petits que zéro.",
      "vrai-faux": "Simplifie d'abord chaque nombre (fractions, écritures périodiques), puis teste chaque appartenance.",
      "periode9": "Pose la division : quel reste revient à chaque étape ?",
      "QnonZ": "Simplifie chaque fraction : laquelle ne tombe pas juste ?",
      "inclusions": "Pour chaque phrase, cherche un exemple qui la contredit.",
      "stabilite": "Pour chaque phrase avec « toujours », cherche un contre-exemple ; si tu n'en trouves pas, explique pourquoi.",
      "entiers-entre": "Écris chaque borne en nombre décimal : quel est le premier entier après la borne de gauche, et le dernier avant celle de droite ?",
      "periodique-fraction": "Écris d'abord la partie qui se répète comme une fraction, puis ajoute la partie entière.",
      "compte-calculs": "Calcule chaque résultat, puis garde ceux qui sont entiers (positifs, nuls ou négatifs)." });
  I("fctlec", H("lire-image-1 lire-image", "Repère la valeur sur l'axe horizontal, monte jusqu'à la courbe, puis lis sur l'axe vertical."),
    { "lire-max-1": "Cherche le point le plus haut de la courbe, puis lis sa position sur l'axe horizontal.",
      "valeur-max-1": "Cherche le point le plus haut de la courbe, puis lis sa valeur sur l'axe vertical.",
      "coef-graphe": "Avec le point marqué, calcule le prix d'une unité, puis multiplie.",
      "quand-valeur": "Repère la valeur sur l'axe vertical, puis avance horizontalement : où touches-tu la courbe pour la première fois ?",
      "duree-hausse": "Repère les intervalles où la courbe monte, puis additionne leurs durées.",
      "difference": "Lis les deux valeurs aux instants demandés, puis calcule leur écart.",
      "taux-moyen": "Lis les valeurs aux deux instants, puis divise la variation par la durée.",
      "tarif-lu": "Lis le montant fixe (pour 0 km) ; la hausse jusqu'à l'autre point lu donne le prix des kilomètres parcourus.",
      "variation-totale": "Additionne chaque montée et chaque descente lues sur le graphique ; les pauses ne comptent pas.",
      "coef-inverse": "Avec le point marqué, calcule le prix d'une unité ; combien d'unités la somme permet-elle d'acheter ?" });
})();
