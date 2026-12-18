// Chantier 1re Collège · équations (16.11) : une seule source pour eq1, eqfrac, eqspec, formule, probeq (1er degré)
// et eq2fact, eq2, eq2disc, probeq2, eq3, bicarre, eqirr (2e degré et au-delà). Même standard que ch11_litt.js :
// au moins 3 formes par niveau, pas à pas (guide) sur toutes les questions, erreurs typiques (traps : { v } pour une
// valeur, { s: [solutions] } pour un ensemble, { none } « aucune », { all } « tous »), étiquette ctx ; défi = problèmes
// en plusieurs étapes. Modèles : polycopié d'algèbre de 1re du Collège (équations, formules de physique, « gerbe de
// problèmes »), modelés et non recopiés.
(function () {
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const nz1 = () => { let v; do v = nz(-9, 9); while (v === 1); return v; }; /* 16.12 (robot : valeur triviale « x = 1 », eq1-1-hb0) : solution 1 exclue au N1 */
  const G = (a, b) => (b ? G(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a * b) / G(a, b);
  const tn = (v) => { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d); return dec(+v.toFixed(4)); };
  const uq = (vs) => [...new Set(vs.map((v) => +(+v).toFixed(10)))].sort((a, b) => a - b);
  const SS = (vs, texs) => M(vs.length || texs ? "S = \\{" + (texs || uq(vs).map(tn)).join(" \\,;\\, ") + "\\}" : "S = \\varnothing");
  const sgn = (b) => (b < 0 ? " - " + tn(-b) : " + " + tn(b));
  const P = (v) => (v < 0 ? "(" + tn(v) + ")" : tn(v));
  const L = (a, b, x = "x") => poly([a, b], x);
  const T2 = (a, b, c, x = "x") => poly([a, b, c], x);
  const xm = (r, x = "x") => (r === 0 ? x : x + sgn(-r)); // x − r
  const sameSet = (a, b) => { const A = uq(a), B = uq(b); return A.length === B.length && A.every((v, i) => Math.abs(v - B[i]) < 1e-9); };
  const Qv = (q, value, sol, o = {}) => Object.assign({ q, spec: { kind: "value", value }, sol, guide: o.guide, ctx: o.ctx,
    traps: (o.traps || []).filter((t, i, A) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && A.findIndex((u) => Math.abs(u.v - t.v) < 1e-9) === i) }, o.fig ? { fig: o.fig } : {});
  const Qs = (q, values, sol, o = {}) => { const spec = { kind: "set", values: o.all ? [] : uq(values) }; if (o.all) spec.all = true;
    const traps = (o.traps || []).filter((t) => !t.s || t.s.every(isFinite)).filter((t, i, A) => A.findIndex((u) => (t.s && u.s ? sameSet(t.s, u.s) : (t.none && u.none) || (t.all && u.all))) === i).filter((t) => (t.none ? !(spec.values.length === 0 && !spec.all) : t.all ? !spec.all : !(!spec.all && sameSet(t.s, spec.values))));
    return Object.assign({ q, spec, sol, guide: o.guide, ctx: o.ctx, traps }, o.fig ? { fig: o.fig } : {}); };
  const Qx = (q, expr, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "expr", expr }, o.pos ? { pos: true } : {}), sol, guide: o.guide, ctx: o.ctx };
    let target = null; try { target = Expr.parse(expr); } catch (er) {}
    x.traps = (o.traps || []).filter((tr) => { try { return !target || !Expr.equivalent(Expr.parse(tr.e), target, o.pos); } catch (er) { return false; } });
    return x; };
  const GSet = (ask, values, sol, all) => ({ ask, spec: Object.assign({ kind: "set", values: all ? [] : uq(values) }, all ? { all: true } : {}), sol });
  const GX = (ask, expr, sol, pos) => ({ ask, spec: Object.assign({ kind: "expr", expr }, pos ? { pos: true } : {}), sol });
  const TS = (s, m) => ({ s, m }), TN = (m) => ({ none: true, m }), TA = (m) => ({ all: true, m }), TV = (v, m) => ({ v, m }), TX = (e, m) => ({ e, m });
  const ASK = " Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
  const ASKS = " Écris les solutions séparées par « ; », ∅ ou « aucune » s'il n'y en a pas, « tous » si tout nombre est solution.";
  const WHO = ["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Léo"];
  const sq = (n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return [k * sq(n / (k * k))[0], sq(n / (k * k))[1]]; return [1, n]; }; // n = a²·b
  const rt = (n) => { const [a, b] = sq(n); return b === 1 ? String(a) : (a > 1 ? a : "") + "\\sqrt{" + b + "}"; };

  // ===================== eq1 : équations du 1er degré =====================
  const EQ1 = {
    1: [
      () => { const a = pk([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5]), s = nz1(), b = nz(-12, 12), c = a * s + b;
        return Qv("Résous : " + M(L(a, b) + " = " + c) + ".", s, "On " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = " + (c - b)) + ", puis on divise par " + M(P(a)) + " : " + M("x = " + s) + ".",
          { ctx: "simple", 
            guide: [GS((b > 0 ? "Soustrais " + b : "Ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = \\ ?"), c - b, M(L(a, 0) + " = " + c + sgn(-b) + " = " + (c - b)) + "."), GS("Divise les deux côtés par " + M(P(a)) + " : " + M("x = \\ ?"), s, M("x = \\frac{" + (c - b) + "}{" + a + "} = " + s) + ".")],
            traps: [TV((c + b) / a, "Pour enlever " + M(b) + " à gauche, on " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des <b>deux</b> côtés : tu ne l'as fait que d'un côté."), TV((c - b) * a, "Pour défaire « fois " + a + " », on divise par " + a + " : on ne multiplie pas."), TV((c - b) / -a, "Attention au signe : on divise par " + M(P(a)) + ", avec son signe.")] }); },
      () => { let a, c; do { a = R.int(2, 9); c = R.int(1, 9); } while (a === c); const s = nz1(), b = nz(-12, 12), d = (a - c) * s + b;
        return Qv("Résous : " + M(L(a, b) + " = " + L(c, d)) + ".", s, "Les " + M("x") + " à gauche, les nombres à droite : " + M(L(a - c, 0) + " = " + (d - b)) + (a - c === 1 ? "" : ", donc " + M("x = " + s)) + ".",
          { ctx: "deuxcotes", 
            guide: [GS("Soustrais " + M(L(c, 0)) + " des deux côtés. Combien reste-t-il de " + M("x") + " à gauche (coefficient) ?", a - c, M(a + "x - " + L(c, 0) + " = " + L(a - c, 0)) + "."), GS("Soustrais " + M(b) + " des deux côtés : " + M(L(a - c, 0) + " = \\ ?"), d - b, M(L(a - c, 0) + " = " + d + sgn(-b) + " = " + (d - b)) + "."), ...(a - c === 1 ? [] /* 06.12 (/contenu, parcours) : coefficient 1, l'étape « Divise » redemandait x */ : [GS("Divise : " + M("x = \\ ?"), s, M("x = " + s) + ".")])],
            traps: [TV((d - b) / (a + c), "Pour faire passer " + M(L(c, 0)) + " à gauche, on le <b>soustrait</b> des deux côtés : tu l'as ajouté."), TV((d + b) / (a - c), "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + " des deux côtés.")] }); },
      () => { const a = R.int(2, 9), s = nz1(), k = R.int(3, 20), c = k - a * s;
        return Qv("Résous : " + M(k + " - " + a + "x = " + c) + ".", s, M("-" + a + "x = " + c + " - " + k + " = " + (c - k)) + ", donc " + M("x = \\frac{" + (c - k) + "}{-" + a + "} = " + s) + ".",
          { ctx: "negatif",
            guide: [GS("Soustrais " + k + " des deux côtés : " + M("-" + a + "x = \\ ?"), c - k, M("-" + a + "x = " + c + " - " + k + " = " + (c - k)) + "."), GS("Divise par " + M("-" + a) + " (avec le signe) : " + M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV((c - k) / a, "Le coefficient de " + M("x") + " est " + M("-" + a) + " : on divise par " + M("-" + a) + ", ce qui change le signe."), TV((k - c) / -a, "Tu as ajouté " + k + " au lieu de le soustraire des deux côtés.")] }); },
      () => { const m = pk([2, 3, 4, 5]); let n; do n = nz(-17, 17); while (n % m === 0); const c = R.int(1, 6), a = c + m, b = nz(-9, 9), d = n + b;
        return Qv("Résous : " + M(L(a, b) + " = " + L(c, d)) + " (valeur exacte).", n / m, M(L(m, 0) + " = " + n) + ", donc " + M("x = " + frac(n, m)) + " : la solution n'est pas toujours un nombre entier.",
          { ctx: "fraction",
            guide: [GS("Regroupe : " + M(L(m, 0) + " = \\ ?"), n, M(a + "x - " + L(c, 0) + " = " + L(m, 0)) + " et " + M(d + sgn(-b) + " = " + n) + "."), GS("Divise par " + m + " (fraction irréductible) : " + M("x = \\ ?"), n / m, M("x = " + frac(n, m)) + ".")],
            traps: [TV(m / n, "Tu as inversé : on divise par le coefficient de " + M("x") + " (le nombre devant " + M("x") + "), pas l'inverse."), TV((d + b) / m, "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + " des deux côtés.")] }); },
    ],
    2: [
      () => { let a, c; do { a = R.int(2, 7); c = R.int(2, 6); } while (a === c); const b = R.int(1, 9), d = R.int(1, 9), s = pk([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]), e = a * (s + b) - c * (s - d); /* 25.11 : solution ≠ ±1 */
        return Qv("Résous : " + M(a + "(x + " + b + ") - " + c + "(x - " + d + ") = " + e) + ".", s, "On développe : " + M(a + "x + " + a * b + " - " + c + "x + " + c * d + " = " + e) + ", donc " + M(L(a - c, 0) + " = " + (e - a * b - c * d)) + " et " + M("x = " + s) + ".",
          { ctx: "parentheses",
            guide: [GS("Développe le membre de gauche. Quel est le nombre seul (" + M(a + " \\cdot " + b + " - " + c + " \\cdot (-" + d + ")") + ") ?", a * b + c * d, M(a * b + " + " + c * d + " = " + (a * b + c * d)) + " : " + M("-" + c + " \\cdot (-" + d + ") = +" + c * d) + "."), GS("Réduis : " + M(L(a - c, 0) + " + " + (a * b + c * d) + " = " + e) + ". Donc " + M(L(a - c, 0) + " = \\ ?"), e - a * b - c * d, M(L(a - c, 0) + " = " + (e - a * b - c * d)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV((e - a * b + c * d) / (a - c), "Le « − » devant " + M(c + "(x - " + d + ")") + " change les deux signes : tu as oublié de changer le signe du deuxième terme."), TV((e - b - d) / (a - c), "Tu n'as multiplié que le premier terme : on multiplie <b>chaque</b> terme de la parenthèse.")] }); },
      () => { const C = pk([[0.25, 0.75], [0.5, 1.5], [0.2, 0.7], [1.5, 0.5], [0.4, 1.4], [1.2, 0.2]]), [p, r] = C, v = pk(["x", "t", "R", "y"]), s = 2 * nz(-6, 6), q = nz(-9, 9), t = +((p - r) * s + q).toFixed(4);
        if (!Number.isInteger(t)) return EQ1[2][1]();
        const Ld = (a, b) => dec(a) + v + sgn(b);
        return Qv("Résous : " + M(Ld(p, q) + " = " + Ld(r, t)) + ".", s, M("(" + dec(p) + " - " + dec(r) + ")" + v + " = " + t + sgn(-q)) + ", soit " + M(dec(+(p - r).toFixed(4)) + v + " = " + (t - q)) + ", donc " + M(v + " = " + s) + ".",
          { ctx: "decimaux",
            guide: [GS("Regroupe les " + M(v) + " à gauche. Quel est leur coefficient (" + M(dec(p) + " - " + dec(r)) + ") ?", +(p - r).toFixed(4), M(dec(p) + " - " + dec(r) + " = " + dec(+(p - r).toFixed(4))) + "."), GS("Les nombres à droite : " + M(dec(+(p - r).toFixed(4)) + v + " = \\ ?"), t - q, M(t + sgn(-q) + " = " + (t - q)) + "."), GS(M(v + " = \\ ?"), s, M(v + " = \\frac{" + (t - q) + "}{" + dec(+(p - r).toFixed(4)) + "} = " + s) + ".")],
            traps: [TV((t - q) / (p + r), "Pour regrouper les " + M(v) + ", on <b>soustrait</b> " + M(dec(r) + v) + " des deux côtés."), TV((t + q) / (p - r), "Le nombre " + M(q) + " change de membre : on le soustrait des deux côtés.")] }); },
      () => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + b === c + d || [a, b].sort().join() === [c, d].sort().join());
        const s = pk([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), e = (a + b - c - d) * s + a * b - c * d; if (e === 0) return EQ1[2][2](); /* 25.11 : solution ≠ ±1 (robot) */
        const k = a + b - c - d;
        return Qv("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")" + sgn(e)) + ".", s, "On développe : " + M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d + e)) + ". Les " + M("x^2") + " s'éliminent : " + M(L(k, 0) + " = " + (c * d + e - a * b)) + (k === 1 ? "" : ", donc " + M("x = " + s)) + "." /* 07.12 nuit (ronde 6, n° 13) : pas de « x = −6, donc x = −6 » */,
          { ctx: "carres-elimines",
            guide: [GS("Développe le membre de gauche : coefficient de " + M("x") + " ?", a + b, M("(" + L(1, a) + ")(" + L(1, b) + ") = " + T2(1, a + b, a * b)) + "."), GS("Développe le membre de droite (sans oublier " + M(e) + ") : terme constant ?", c * d + e, M(T2(1, c + d, c * d + e)) + "."), GS("Les " + M("x^2") + " s'éliminent. Regroupe les " + M("x") + " à gauche : que vaut le membre de droite ?", c * d + e - a * b, M(L(k, 0) + " = " + (c * d + e - a * b)) + ".")].concat(k === 1 ? [] : [GS(M("x = \\ ?"), s, M("x = " + s) + " : l'équation avait l'air du 2e degré, mais elle est du 1er degré.")]),
            traps: [TV((c * d - a * b) / k, "N'oublie pas le terme " + M(e) + " du membre de droite.")] }); },
      () => { let a, c; do { a = R.int(3, 9); c = R.int(1, 8); } while (a - c < 2); /* 28.11 (nickel 10e) : a − c = 1 affichait « x = 11, donc x = 11 » */ const s = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), b = nz(-9, 9), d = (a - c) * s + b, w = pk(WHO), wrong = (d + b) / (a - c);
        if (Math.abs(wrong - s) < 1e-9) return EQ1[2][3]();
        return Qv(w + " résout " + M(L(a, b) + " = " + L(c, d)) + " ainsi : " + M(L(a - c, 0) + " = " + (d + b)) + ", donc " + M("x = " + tn(wrong)) + ". Trouve l'erreur, puis donne la bonne solution.", s, "Erreur : " + M(b) + " change de membre, donc de signe : " + M(L(a - c, 0) + " = " + d + sgn(-b) + " = " + (d - b)) + ", et " + M("x = " + s) + ". Vérification : " + M(a + " \\cdot " + P(s) + sgn(b) + " = " + (a * s + b)) + " et " + M(c + " \\cdot " + P(s) + sgn(d) + " = " + (c * s + d)) + ".",
          { ctx: "erreur",
            guide: [GS("Soustrais " + M(b) + " des deux côtés : " + M(L(a - c, 0) + " = \\ ?"), d - b, M(d + sgn(-b) + " = " + (d - b)) + " : " + w + " a ajouté au lieu de soustraire."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV(wrong, "C'est le résultat de " + w + " : vérifie-le dans l'équation, il ne marche pas.")] }); },
    ],
    3: [
      () => { const F = pk([
          ["3 - ax = b", "(3-b)/a", "\\frac{3 - b}{a}", [["Isole le terme en " + M("x") + " : " + M("-ax = \\ ?"), "b-3", "b - 3"]], ["(b-3)/a", "Le coefficient de " + M("x") + " est " + M("-a") + " : on divise par " + M("-a") + "."], "lit-a"],
          ["a(x - b) = c", "c/a+b", "\\frac{c}{a} + b", [["Divise par " + M("a") + " : " + M("x - b = \\ ?"), "c/a", "\\frac{c}{a}"]], ["c/a-b", "On ajoute " + M("b") + " des deux côtés : " + M("x = \\frac{c}{a} + b") + "."], "lit-b"],
          ["ax + b = cx", "b/(c-a)", "\\frac{b}{c - a}", [["Regroupe les " + M("x") + " à droite : " + M("b = (\\ldots)x") + ". Écris la parenthèse.", "c-a", "c - a"]], ["b/(a-c)", "Vérifie le signe : " + M("b = cx - ax = (c - a)x") + "."], "lit-c"],
          ["m(x - p) = nx", "m*p/(m-n)", "\\frac{mp}{m - n}", [["Développe et regroupe : " + M("(\\ldots)x = mp") + ". Écris la parenthèse.", "m-n", "m - n"]], ["m*p/(n-m)", M("mx - mp = nx") + " donne " + M("mx - nx = mp") + ", donc " + M("(m - n)x = mp") + "."], "lit-d"],
          ["a(x + c) = b(x - c)", "c*(a+b)/(b-a)", "\\frac{c(a + b)}{b - a}", [["Développe et regroupe les " + M("x") + " à droite : " + M("ac + bc = (\\ldots)x") + ". Écris la parenthèse.", "b-a", "b - a"]], ["c*(a-b)/(b-a)", M("-b \\cdot (-c) = +bc") + " : on ajoute " + M("bc") + " des deux côtés."], "lit-e"]]);
        return Qx("Résous par rapport à " + M("x") + " (les autres lettres sont des nombres, et l'on suppose qu'on ne divise jamais par 0) : " + M(F[0]) + ". Écris " + M("x = \\ldots") + " ou seulement l'expression.", F[1], M("x = " + F[2]) + ". On résout comme avec des nombres : la lettre " + M("x") + " est l'inconnue.",
          { ctx: F[5], guide: [...F[3].map(([ask, e, t]) => GX(ask, e, M(t) + ".")), GX("Isole " + M("x") + " :", F[1], M("x = " + F[2]) + ".")], traps: [TX(F[4][0], F[4][1])] }); },
      () => { let a, b; do { a = R.int(1, 6); b = R.int(1, 6); } while (a === b); let s; do s = nz(-6, 6); while (s === 1); /* 15.12 (robot, valeur triviale : x = 1) */ const k = 2 * (a + b), c = k * s + a * a - b * b;
        return Qv("Résous : " + M("(x + " + a + ")^2 - (x - " + b + ")^2 = " + c) + ".", s, M("x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + 2 * b + "x + " + b * b + ") = " + L(k, a * a - b * b)) + ", donc " + M(L(k, 0) + " = " + (c - a * a + b * b)) + " et " + M("x = " + s) + ".",
          { ctx: "identites",
            guide: [GS("Développe et réduis le membre de gauche : coefficient de " + M("x") + " ?", k, M(2 * a + "x + " + 2 * b + "x = " + k + "x") + " (le « − » change le signe de " + M("-" + 2 * b + "x") + ")."), GS("Terme constant du membre de gauche ?", a * a - b * b, M(a * a + " - " + b * b + " = " + (a * a - b * b)) + "."), GS(M("x = \\ ?"), s, M(L(k, 0) + " = " + (c - a * a + b * b)) + ", " + M("x = " + s) + ".")],
            traps: [...(a !== b ? [TV((c - a * a + b * b) / (2 * a - 2 * b), "Le « − » devant " + M("(x - " + b + ")^2") + " change tous les signes : " + M("-(x^2 - " + 2 * b + "x + " + b * b + ") = -x^2 + " + 2 * b + "x - " + b * b) + ".")] : []), TV((c - a * a - b * b) / k, M("-(x - " + b + ")^2") + " donne " + M("-" + b * b) + " : le carré est soustrait.")] }); },
      () => { const s = pk([2, 3, 4, 5, -1, -2, -3]), a = R.int(2, 6), b = pk([1, 2, 3, 4, 5].filter((v) => v !== a)), m = (a * s - b) / (s - 1);
        if (!Number.isInteger(m) || m === a || m === 0 || Math.abs(m) === 1) return EQ1[3][2]();
        return Qv("Pour quelle valeur de " + M("m") + " l'équation " + M("mx + " + b + " = " + a + "x + m") + " a-t-elle la solution " + M("x = " + s) + " ?", m, "On remplace " + M("x") + " par " + M(s) + " : " + M(P(s) + "m + " + b + " = " + a * s + " + m") + ", donc " + M("(" + s + " - 1)m = " + (a * s - b)) + " et " + M("m = " + m) + ".",
          { ctx: "parametre",
            guide: [GS("Remplace " + M("x") + " par " + M(s) + " et regroupe les " + M("m") + " à gauche : quel est leur coefficient ?", s - 1, M(P(s) + "m + " + b + " = " + a * s + " + m") + ", " + M(s + "m - m = " + (s - 1) + "m") + " : " + M("(" + (s - 1) + ")m = " + (a * s - b)) + "."), GS(M("m = \\ ?"), m, M("m = \\frac{" + (a * s - b) + "}{" + (s - 1) + "} = " + m) + ".")],
            traps: [TV((a * s - b) / s, "Le " + M("m") + " du membre de droite passe aussi à gauche : " + M(s + "m - m") + ".")] }); },
    ],
  };

  // ===================== eqfrac : parenthèses et fractions =====================
  const EQF = {
    1: [
      () => { const a = R.int(2, 9), b = nz(-9, 9), k = nz(-6, 7), s = a * k, c = k + b;
        return Qv("Résous : " + M("\\frac{x}{" + a + "}" + sgn(b) + " = " + c) + ".", s, M("\\frac{x}{" + a + "} = " + k) + ", donc " + M("x = " + k + " \\cdot " + a + " = " + s) + ".",
          { ctx: "xsura", guide: [GS((b > 0 ? "Soustrais " + b : "Ajoute " + -b) + " des deux côtés : " + M("\\frac{x}{" + a + "} = \\ ?"), k, M(c + sgn(-b) + " = " + k) + "."), GS("Multiplie par " + a + " : " + M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV(k / a, "Pour défaire « divisé par " + a + " », on <b>multiplie</b> par " + a + "."), TV((c + b) * a, "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + ".")] }); },
      () => { const a = R.int(2, 9), b = nz(-9, 9), c = nz(-6, 7), s = a * c - b;
        return Qv("Résous : " + M("\\frac{x" + sgn(b) + "}{" + a + "} = " + c) + ".", s, "On multiplie par " + a + " : " + M("x" + sgn(b) + " = " + a * c) + ", donc " + M("x = " + s) + ".",
          { ctx: "numerateur", guide: [GS("Multiplie les deux côtés par " + a + " : " + M("x" + sgn(b) + " = \\ ?"), a * c, M(a + " \\cdot " + P(c) + " = " + a * c) + "."), GS(M("x = \\ ?"), s, M("x = " + a * c + sgn(-b) + " = " + s) + ".")],
            traps: [TV(c / a - b, "Tu as divisé par " + a + " : pour défaire « divisé par " + a + " », on multiplie."), TV(a * c + b, "Le nombre " + M(b) + " change de membre : on le soustrait.")] }); },
      () => { const a = R.int(2, 7), b = nz(-8, 8), s = nz(-6, 9), c = a * (s + b);
        return Qv("Résous en divisant d'abord : " + M(a + "(x" + sgn(b) + ") = " + c) + ".", s, "On divise par " + a + " : " + M("x" + sgn(b) + " = " + (s + b)) + ", donc " + M("x = " + s) + ".",
          { ctx: "diviser", guide: [GS("Divise les deux côtés par " + a + " : " + M("x" + sgn(b) + " = \\ ?"), s + b, M("\\frac{" + c + "}{" + a + "} = " + (s + b)) + "."), GS(M("x = \\ ?"), s, M("x = " + (s + b) + sgn(-b) + " = " + s) + ".")],
            traps: [TV((c - b) / a, "Le facteur " + a + " multiplie toute la parenthèse : " + M(a + "(x" + sgn(b) + ") = " + a + "x" + sgn(a * b)) + "."), TV(c / a + b, "Pour enlever " + M(b) + ", on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + ".")] }); },
      () => { const a = R.int(2, 7), b = pk([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => G(v, a) === 1)); let c; do c = nz(-9, 9); while (G(a, c) === a); const s = (b * c) / a;
        return Qv("Résous : " + M("\\frac{" + a + "x}{" + b + "} = " + c) + " (valeur exacte).", s, M(a + "x = " + b * c) + ", donc " + M("x = " + frac(b * c, a)) + ".",
          { ctx: "coefficient", guide: [GS("Multiplie par " + b + " : " + M(a + "x = \\ ?"), b * c, M(b + " \\cdot " + P(c) + " = " + b * c) + "."), GS("Divise par " + a + " : " + M("x = \\ ?"), s, M("x = " + frac(b * c, a)) + ".")],
            traps: [TV((c * a) / b, "Tu as inversé : on multiplie par " + b + ", puis on divise par " + a + "."), TV(c * a * b, "Pour enlever le facteur " + a + ", on divise par " + a + ".")] }); },
    ],
    2: [
      () => { const [a, b] = pk([[2, 3], [2, 5], [3, 4], [4, 6], [3, 6], [2, 4], [4, 5], [6, 9]]), l = lcm(a, b), k = nz(-4, 5), s = l * k, c = s / a + s / b;
        return Qv("Résous : " + M("\\frac{x}{" + a + "} + \\frac{x}{" + b + "} = " + c) + ".", s, "On multiplie par " + l + " : " + M(l / a + "x + " + l / b + "x = " + l * c) + ", soit " + M((l / a + l / b) + "x = " + l * c) + ", donc " + M("x = " + s) + ".",
          { ctx: "deuxfractions", guide: [GS("Par quel nombre (le plus petit) multiplier pour faire disparaître les deux dénominateurs ?", l, M(l) + ", le plus petit multiple commun de " + a + " et " + b + "."), GS("Multiplie <b>chaque</b> terme par " + l + ". Que devient le membre de droite ?", l * c, M(l + " \\cdot " + P(c) + " = " + l * c) + "."), GS("Réduis le membre de gauche : coefficient de " + M("x") + " ?", l / a + l / b, M((l / a + l / b) + "x = " + l * c) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV(c / (l / a + l / b), "On multiplie <b>les deux</b> membres par " + l + " : le membre de droite aussi."), TV((c * (a + b)) / 2, "On n'additionne pas les dénominateurs : on met les fractions au même dénominateur.")] }); },
      () => { let a, d, c, f, b, e, s, ok = false;
        for (let k = 0; k < 60 && !ok; k++) { c = R.int(2, 6); f = R.int(2, 6); a = R.int(1, 4); d = R.int(1, 4); b = nz(-6, 6); s = nz(-6, 6); if (c === f || f * a === c * d) continue; const num = (f * a - c * d) * s + f * b; if (num % c) continue; e = num / c; ok = e !== 0 && Math.abs(e) <= 15; }
        if (!ok) return EQF[2][0]();
        const k = f * a - c * d;
        return Qv("Résous : " + M("\\frac{" + L(a, b) + "}{" + c + "} = \\frac{" + L(d, e) + "}{" + f + "}") + ".", s, "Produit en croix : " + M(f + "(" + L(a, b) + ") = " + c + "(" + L(d, e) + ")") + ", soit " + M(L(f * a, f * b) + " = " + L(c * d, c * e)) + ", donc " + M(L(k, 0) + " = " + (c * e - f * b)) + " et " + M("x = " + s) + ".",
          { ctx: "croix", guide: [GS("Produit en croix : " + M(f + "(" + L(a, b) + ") = " + c + "(" + L(d, e) + ")") + ". Développe et regroupe les " + M("x") + " à gauche : quel est leur coefficient ?", k, M(f * a + "x - " + L(c * d, 0) + " = " + L(k, 0)) + "."), GS("Les nombres à droite : " + M(L(k, 0) + " = \\ ?"), c * e - f * b, M(c * e + sgn(-f * b) + " = " + (c * e - f * b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
            traps: [TV((e - b) / k, "Le facteur multiplie toute la parenthèse : " + M(f + "(" + L(a, b) + ") = " + L(f * a, f * b)) + "."), TV((c * e - f * b) / (f * a + c * d), "Pour regrouper les " + M("x") + ", on soustrait " + M(L(c * d, 0)) + " des deux côtés.")] }); },
      () => { const [a, c] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [6, 4], [3, 2], [5, 2]]), l = lcm(a, c), k = nz(-3, 4), s = l * k, b = s / a - s / c;
        if (b === 0) return EQF[2][2]();
        /* 05.12 (vote 👎 eqfrac 2) : coefficient 1 après regroupement → « donc x = 6 et x = 6 » et deux étapes « x = ? » de suite : une seule */
        const kx = l / a - l / c, un = kx === 1;
        return Qv("Résous : " + M("\\frac{x}{" + a + "}" + sgn(-b) + " = \\frac{x}{" + c + "}") + ".", s, "On multiplie par " + l + " : " + M(l / a + "x" + sgn(-l * b) + " = " + l / c + "x") + ", donc " + (un ? M("x = " + s) : M(L(kx, 0) + " = " + l * b) + " et " + M("x = " + s)) + ".",
          { ctx: "xdeuxcotes", guide: [GS("Par quel nombre (le plus petit) multiplier les deux membres ?", l, M(l) + "."), un ? GS("Résous l'équation obtenue : " + M("x = \\ ?"), s, M(l / a + "x" + sgn(-l * b) + " = " + l / c + "x") + ", donc " + M("x = " + s) + ".") : GS("Les " + M("x") + " regroupés à gauche, quel est leur coefficient ?", kx, M(l / a + "x" + sgn(-l * b) + " = " + l / c + "x") + ", " + M(L(kx, 0) + " = " + l * b) + "."), ...(un ? [] : [GS(M("x = \\ ?"), s, M("x = " + s) + ".")])],
            traps: [TV(b / (l / a - l / c), "Le nombre " + M(tn(-b)) + " doit aussi être multiplié par " + l + ".")] }); },
    ],
    3: [
      () => { const [p, q] = pk([[2, 3], [3, 4], [4, 6], [2, 5], [3, 5], [6, 4], [4, 3], [5, 2]]), l = lcm(p, q), a = R.int(1, 7), b = R.int(1, 7), c = nz(-3, 4), A = l / p, B = l / q;
        if (A === B) return EQF[3][0]();
        const num = l * c - A * a - B * b, s = num / (A - B);
        return Qv("Résous : " + M("\\frac{x + " + a + "}{" + p + "} - \\frac{x - " + b + "}{" + q + "} = " + c) + " (valeur exacte).", s, "On multiplie par " + l + " : " + M(A + "(x + " + a + ") - " + B + "(x - " + b + ") = " + l * c) + ", soit " + M(L(A - B, A * a + B * b) + " = " + l * c) + ", donc " + M("x = " + tn(s)) + ".",
          { ctx: "deuxnumerateurs", guide: [GS("Par quel nombre multiplier (le plus petit) ?", l, M(l) + "."), GS("Développe " + M(A + "(x + " + a + ") - " + B + "(x - " + b + ")") + " : quel est le nombre seul ?", A * a + B * b, M(A * a + " + " + B * b + " = " + (A * a + B * b)) + " : " + M("-" + B + " \\cdot (-" + b + ") = +" + B * b) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M(L(A - B, 0) + " = " + num) + ", " + M("x = " + tn(s)) + ".")],
            traps: [TV((l * c - A * a + B * b) / (A - B), "Le « − » devant la deuxième fraction porte sur tout son numérateur : tu n'as changé le signe que du premier terme."), TV((c - A * a - B * b) / (A - B), "Le membre de droite aussi est multiplié par " + l + ".")] }); },
      () => { const [p, q] = pk([[3, 5], [2, 3], [4, 3], [3, 4], [5, 2], [6, 4]]), l = lcm(p, q), A = l / p, B = l / q, a = R.int(1, 3), b = nz(-5, 5), c = R.int(1, 3), d = nz(-5, 5), k = nz(-3, 3);
        const co = A * a + B * c, num = l * k - A * b - B * d, s = num / co;
        if (num === 0) return EQF[3][1]();
        return Qv("Résous : " + M("\\frac{" + L(a, b) + "}{" + p + "} + \\frac{" + L(c, d) + "}{" + q + "} = " + k) + " (valeur exacte).", s, "On multiplie par " + l + " : " + M(A + "(" + L(a, b) + ") + " + B + "(" + L(c, d) + ") = " + l * k) + ", soit " + M(L(co, A * b + B * d) + " = " + l * k) + ", donc " + M("x = " + tn(s)) + ".",
          { ctx: "sommefractions", guide: [GS("Multiplie par " + l + ". Que devient le membre de droite ?", l * k, M(l + " \\cdot " + P(k) + " = " + l * k) + "."), GS("Coefficient de " + M("x") + " à gauche ?", co, M(A + " \\cdot " + a + " + " + B + " \\cdot " + c + " = " + co) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M(L(co, 0) + " = " + num) + ", " + M("x = " + tn(s)) + ".")],
            traps: [TV((k - A * b - B * d) / co, "Tu as oublié de multiplier le membre de droite par " + l + ".")] }); },
      () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 6]]), l = lcm(a, b), k = nz(-3, 4), s = l * k, c = s / a + s / b, w = pk(WHO), wrong = c / (l / a + l / b);
        return Qv(w + " résout " + M("\\frac{x}{" + a + "} + \\frac{x}{" + b + "} = " + c) + " : « je multiplie par " + l + " : " + M(l / a + "x + " + l / b + "x = " + c) + ", donc " + M("x = " + tn(wrong)) + " ». Trouve l'erreur, puis donne la bonne solution.", s,
          w + " n'a pas multiplié le membre de droite : " + M(l / a + "x + " + l / b + "x = " + l * c) + ", donc " + M("x = " + s) + ".",
          { ctx: "erreur", guide: [GS("Multiplie <b>aussi</b> le membre de droite par " + l + " : il vaut ?", l * c, M(l + " \\cdot " + P(c) + " = " + l * c) + "."), GS(M("x = \\ ?"), s, M((l / a + l / b) + "x = " + l * c) + ", " + M("x = " + s) + ".")],
            traps: [TV(wrong, "C'est le résultat de " + w + " : une équation reste équilibrée seulement si l'on multiplie <b>les deux</b> membres.")] }); },
    ],
  };

  // ===================== eqspec : aucune solution, tous les nombres, x = 0 =====================
  const SPE = {
    1: [
      () => { const a = R.int(2, 9), b = nz(-9, 9); let c; do c = nz(-9, 9); while (c === b);
        return Qs("Résous : " + M(L(a, b) + " = " + c + " + " + a + "x") + "." + ASKS, [], "On soustrait " + M(a + "x") + " des deux côtés : " + M(b + " = " + c) + ", ce qui est faux. Aucun nombre ne convient : " + M("S = \\varnothing") + ".",
          { ctx: "impossible", guide: [GS("Soustrais " + M(a + "x") + " des deux côtés. Combien de " + M("x") + " reste-t-il ?", 0, "Aucun : il reste " + M(b + " = " + c) + "."), GSet("L'égalité " + M(b + " = " + c) + " est fausse. Quelles sont les solutions ?", [], "Aucune : quel que soit " + M("x") + ", les deux membres diffèrent de " + Math.abs(b - c) + ".")],
            traps: [TS([0], M("x = 0") + " ne marche pas : " + M(b + " \\ne " + c) + ". Les " + M("x") + " ont disparu et l'égalité restante est fausse : aucune solution."), TA("L'égalité " + M(b + " = " + c) + " est fausse : aucun nombre ne convient.")] }); },
      () => { const a = R.int(2, 7), b = nz(-8, 8);
        return Qs("Résous : " + M(a + "(x" + sgn(b) + ") = " + L(a, a * b)) + "." + ASKS, [], "On développe : " + M(L(a, a * b) + " = " + L(a, a * b)) + " ; les deux membres sont identiques. Tout nombre est solution : " + M("S = \\mathbb{R}") + ".",
          { ctx: "indeterminee", all: true, guide: [GS("Développe le membre de gauche : quel est le nombre seul ?", a * b, M(a + "(x" + sgn(b) + ") = " + L(a, a * b)) + "."), GSet("On obtient " + M(L(a, a * b) + " = " + L(a, a * b)) + ", soit " + M("0 = 0") + " : vrai. Quelles sont les solutions ?", [], "Tous les nombres (écris « tous ») : l'égalité est vraie pour n'importe quel " + M("x") + ".", true)],
            traps: [TS([0], M("0 = 0") + " ne veut pas dire " + M("x = 0") + " : l'égalité est vraie pour <b>tous</b> les nombres. Essaie " + M("x = 5") + "."), TN("L'égalité obtenue, " + M("0 = 0") + ", est vraie : tout nombre est solution, il y en a une infinité.")] }); },
      () => { let a, c; do { a = R.int(2, 9); c = R.int(1, 9); } while (a === c); const b = nz(-9, 9);
        return Qs("Résous : " + M(L(a, b) + " = " + L(c, b)) + "." + ASKS, [0], M(L(a - c, 0) + " = 0") + ", donc " + M("x = 0") + " : l'équation a <b>une</b> solution, le nombre 0.",
          { ctx: "xzero", guide: [GS("Regroupe : " + M(L(a - c, 0) + " = \\ ?"), 0, M(b + " - " + P(b) + " = 0") + "."), GSet("Un produit " + M(L(a - c, 0)) + " vaut 0 : solutions ?", [0], M("x = 0") + ". Vérification : les deux membres valent " + M(b) + ".")],
            traps: [TN("Les " + M("x") + " ne s'éliminent pas : " + M(L(a - c, 0) + " = 0") + " donne " + M("x = 0") + ", qui est une vraie solution."), TA("Essaie " + M("x = 1") + " : " + M(a + b) + " et " + M(c + b) + " ne sont pas égaux. Seul 0 convient.")] }); },
      () => { const a = R.int(2, 6), b = nz(-6, 6), c = R.int(1, 5), s = nz(-6, 6), d = (a + c) * s + b - a * c;
        return Qs("Résous : " + M(a + "(x - " + c + ")" + sgn(b) + " = " + L(-c, d)) + "." + ASKS, [s], M(L(a, b - a * c) + " = " + L(-c, d)) + ", soit " + M(L(a + c, 0) + " = " + (d - b + a * c)) + ", donc " + M("x = " + s) + ".",
          { ctx: "unique", guide: [GS("Développe et regroupe les " + M("x") + " à gauche : coefficient ?", a + c, M(a + "x + " + c + "x = " + (a + c) + "x") + "."), GSet("Résous " + M(L(a + c, 0) + " = " + (d - b + a * c)) + " :", [s], M("x = " + s) + ".")],
            traps: [TN("Les " + M("x") + " ne s'éliminent pas ici : il y a une solution unique."), TS([(d - b + a * c) / (a - c)], "Pour regrouper, on <b>ajoute</b> " + M(c + "x") + " des deux côtés.")] }); },
    ],
    2: [
      () => { const k = R.int(2, 5), p = R.int(2, 5), q = nz(-7, 7), r = nz(-7, 7), same = R.rand() < 0.5, t = same ? k * q - p * r : k * q - p * r + nz(-4, 4);
        return Qs("Résous : " + M(k + "(" + L(p, q) + ") - " + p + "(" + L(k, r) + ") = " + t) + "." + ASKS, [], "On développe : " + M(L(k * p, k * q) + " - " + p * k + "x" + sgn(-p * r) + " = " + t) + ", soit " + M((k * q - p * r) + " = " + t) + " : " + (same ? "vrai pour tout " + M("x") + " ; " + M("S = \\mathbb{R}") : "faux ; " + M("S = \\varnothing")) + ".",
          { ctx: "parentheses", all: same, guide: [GS("Développe : combien reste-t-il de " + M("x") + " ?", 0, M(k * p + "x - " + p * k + "x = 0") + "."), GS("Quel nombre reste-t-il à gauche ?", k * q - p * r, M(k * q + sgn(-p * r) + " = " + (k * q - p * r)) + "."), GSet(M((k * q - p * r) + " = " + t) + " est " + (same ? "vrai" : "faux") + ". Solutions ?", [], same ? "Tous les nombres." : "Aucune.", same)],
            traps: [TS([0], "Les " + M("x") + " ont disparu : la réponse n'est pas " + M("x = 0") + ", elle dépend de l'égalité qui reste."), same ? TN("L'égalité qui reste est <b>vraie</b> : tout nombre est solution.") : TA("L'égalité qui reste est <b>fausse</b> : aucun nombre ne convient.")] }); },
      () => { const a = R.int(1, 7), same = R.rand() < 0.5, c = same ? a * a : a * a + nz(-5, 5), s = pk([1, -1]);
        return Qs("Résous : " + M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2 = x^2 " + (s > 0 ? "+ " : "- ") + 2 * a + "x + " + c) + "." + ASKS, [], M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2 = x^2 " + (s > 0 ? "+ " : "- ") + 2 * a + "x + " + a * a) + " : il reste " + M(a * a + " = " + c) + ", " + (same ? "vrai : tous les nombres sont solutions" : "faux : aucune solution") + ".",
          { ctx: "identite", all: same, guide: [GS("Développe " + M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2") + " : terme constant ?", a * a, M(a + "^2 = " + a * a) + "."), GSet("Il reste " + M(a * a + " = " + c) + ". Solutions ?", [], same ? "Tous les nombres : c'est une identité." : "Aucune.", same)],
            traps: [same ? TN("Tu as répondu « aucune » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle fausse ?") : TA("Tu as répondu « tous » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle vraie ?"), TS([0], "Les " + M("x") + " s'éliminent : la réponse dépend de l'égalité qui reste, pas de " + M("x = 0") + ".")] }); },
      () => { const a = R.int(2, 6), w = pk(WHO);
        return Qs(w + " résout " + M(a + "(x + 1) = " + a + "x + " + a) + ". " + (w === "Léa" || w === "Inès" || w === "Mia" || w === "Lina" ? "Elle" : "Il") + " obtient " + M("0 = 0") + " et écrit " + M("S = \\{0\\}") + ". Corrige." + ASKS, [], M("0 = 0") + " est vraie quel que soit " + M("x") + " : tout nombre est solution, " + M("S = \\mathbb{R}") + ". Par exemple " + M("x = 3") + " : " + M(a + " \\cdot 4 = " + 4 * a) + " et " + M(3 * a + " + " + a + " = " + 4 * a) + ".",
          { ctx: "erreur", all: true, guide: [GS("Teste " + M("x = 3") + " : combien vaut le membre de gauche ?", 4 * a, M(a + " \\cdot 4 = " + 4 * a) + ", et le membre de droite aussi : 3 est solution."), GSet("Solutions ?", [], "Tous les nombres.", true)],
            traps: [TS([0], "C'est l'erreur de " + w + " : " + M("0 = 0") + " ne signifie pas " + M("x = 0") + "."), TN(M("0 = 0") + " est une égalité <b>vraie</b> : tout nombre convient.")] }); },
      () => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = a + b - c; } while (d === 0 || a * b === c * d || [a, b].sort().join() === [c, d].sort().join());
        return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")") + "." + ASKS, [], M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d)) + " : les " + M("x^2") + " et les " + M("x") + " s'éliminent, il reste " + M(a * b + " = " + c * d) + ", faux. Aucune solution.",
          { ctx: "produits", guide: [GS("Développe les deux membres. Coefficient de " + M("x") + " à gauche ? (compare avec la droite)", a + b, M(a + b) + " des deux côtés : les " + M("x") + " s'éliminent."), GSet("Il reste " + M(a * b + " = " + c * d) + ". Solutions ?", [], "Aucune.")],
            traps: [TS([0], "Il ne reste plus de " + M("x") + " : " + M(a * b + " = " + c * d) + " est faux, donc aucune solution."), TA(M(a * b + " = " + c * d) + " est faux : aucun nombre ne convient.")] }); },
    ],
    3: [
      () => { const a = R.int(2, 7), b = R.int(1, 8), c = a - 1;
        return Qv("Pour quelle valeur de " + M("k") + " l'équation " + M(a + "(x + " + b + ") - x = " + L(c, 0) + " + k") + " a-t-elle pour solutions tous les nombres ?", a * b, M(L(c, a * b) + " = " + L(c, 0) + " + k") + " : il faut " + M("k = " + a * b) + " (sinon, aucune solution).",
          { ctx: "param-tous", guide: [GS("Développe et réduis le membre de gauche : terme constant ?", a * b, M(a + "x + " + a * b + " - x = " + L(c, a * b)) + "."), GS("Pour que les deux membres soient identiques, " + M("k = \\ ?"), a * b, M("k = " + a * b) + ".")],
            traps: [TV(b, "On développe : " + M(a + "(x + " + b + ") = " + a + "x + " + a * b) + "."), TV(0, "Si " + M("k = 0") + ", il reste " + M(a * b + " = 0") + ", faux.")] }); },
      () => { const c = R.int(2, 5), b = R.int(1, 6), a = nz(-9, 9), m = 2 * c; if (a === 2 * b) return SPE[3][1]();
        return Qv("Pour quelle valeur de " + M("m") + " l'équation " + M("mx" + sgn(a) + " = 2(" + L(c, b) + ")") + " n'a-t-elle aucune solution ?", m, M("mx" + sgn(a) + " = " + L(2 * c, 2 * b)) + " ; si " + M("m = " + m) + ", les " + M("x") + " s'éliminent et il reste " + M(a + " = " + 2 * b) + ", faux : aucune solution.",
          { ctx: "param-aucune", guide: [GS("Développe le membre de droite : coefficient de " + M("x") + " ?", 2 * c, M("2(" + L(c, b) + ") = " + L(2 * c, 2 * b)) + "."), GS("Les " + M("x") + " s'éliminent si " + M("m = \\ ?"), m, "Avec " + M("m = " + m) + " : " + M(a + " = " + 2 * b) + " est faux, donc aucune solution.")],
            traps: [TV(c, "Développe d'abord : le 2 multiplie chaque terme de la parenthèse.")] }); },
      () => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + b === c + d || a + b === 0); const k = a + b - c - d, s = (c * d - a * b) / k;
        return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")") + " (valeur exacte)." + ASKS, [s], M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d)) + " : " + M(L(k, 0) + " = " + (c * d - a * b)) + ", donc " + M("x = " + tn(s)) + ".",
          { ctx: "produits-unique", guide: [GS("Développe : les " + M("x^2") + " s'éliminent. Coefficient de " + M("x") + " après regroupement à gauche ?", k, M((a + b) + " - " + P(c + d) + " = " + k) + "."), GSet("Solution ?", [s], M(L(k, 0) + " = " + (c * d - a * b)) + ", " + M("x = " + tn(s)) + ".")],
            traps: [TN("Les " + M("x^2") + " s'éliminent, mais pas les " + M("x") + " : il reste une équation du 1er degré, avec une solution."), TS([-s], "Vérifie le signe en regroupant : " + M(L(k, 0) + " = " + (c * d - a * b)) + ".")] }); },
    ],
  };

  // ===================== formule : transformer une formule =====================
  // [formule (TeX), lettre cherchée, réponse, réponse TeX, étapes [[consigne, expr, TeX]], piège [expr, message], contexte, pos]
  const FOR = {
    1: [
      ["v = \\frac{d}{t}", "d", "v*t", "v \\cdot t", [], ["v/t", "On multiplie par " + M("t") + " (on ne divise pas)."], "vitesse"],
      ["U = R \\cdot I", "I", "u/r", "\\frac{U}{R}", [], ["u*r", "Pour défaire « fois " + M("R") + " », on divise par " + M("R") + "."], "electricite"],
      ["P = 4c", "c", "p/4", "\\frac{P}{4}", [], ["p-4", "Le 4 multiplie " + M("c") + " : on divise par 4."], "perimetre"],
      ["y = 3x + b", "b", "y-3*x", "y - 3x", [], ["y+3*x", "On soustrait " + M("3x") + " des deux côtés."], "droite"],
      ["F = m \\cdot a", "m", "f/a", "\\frac{F}{a}", [], ["f*a", "On divise par " + M("a") + "."], "force"],
      ["p = \\frac{F}{S}", "F", "p*s", "p \\cdot S", [], ["p/s", "On multiplie les deux membres par " + M("S") + "."], "pression"],
      ["M = \\frac{S}{n}", "S", "m*n", "M \\cdot n", [], ["m/n", "Tu as divisé : pour retrouver la somme à partir de la moyenne, on défait « divisé par " + M("n") + " »."], "moyenne"],
      ["d = v \\cdot t", "t", "d/v", "\\frac{d}{v}", [], ["v/d", "On divise par " + M("v") + " : c'est " + M("d") + " qu'on divise, pas l'inverse."], "duree"],
    ],
    /* 04.12 (revue n° 1) : un piège ne donne jamais la réponse (« t = d/v ») : la méthode seule ; étape « Multiplie par t » : ce qu'il faut taper */
    2: [
      ["v = \\frac{d}{t}", "t", "d/v", "\\frac{d}{v}", [["Multiplie les deux membres par " + M("t") + " : " + M("d") + " = ?", "v*t", "v \\cdot t = d"]], ["v/d", "Multiplie d'abord par " + M("t") + ", puis divise par " + M("v") + " : qui se retrouve au numérateur ?"], "vitesse"],
      ["A = \\frac{b \\cdot h}{2}", "h", "2*a/b", "\\frac{2A}{b}", [["Multiplie par 2 : que vaut " + M("b \\cdot h") + " ?", "2*a", "b \\cdot h = 2A"]], ["a/(2*b)", "On multiplie par 2 (pour défaire « divisé par 2 »), puis on divise par " + M("b") + "."], "triangle"],
      ["P = 2(a + b)", "b", "p/2-a", "\\frac{P}{2} - a", [["Divise par 2 : que vaut " + M("a + b") + " ?", "p/2", "a + b = \\frac{P}{2}"]], ["p/2+a", "Après avoir divisé par 2, on <b>soustrait</b> " + M("a") + " des deux côtés."], "rectangle"],
      ["v = u + a \\cdot t", "t", "(v-u)/a", "\\frac{v - u}{a}", [["Soustrais " + M("u") + " : que vaut " + M("a \\cdot t") + " ?", "v-u", "a \\cdot t = v - u"]], ["v/a-u", "On soustrait " + M("u") + " <b>avant</b> de diviser par " + M("a") + "."], "acceleration"],
      ["C = \\frac{5(F - 32)}{9}", "F", "9*c/5+32", "\\frac{9C}{5} + 32", [["Multiplie par 9 et divise par 5 : que vaut " + M("F - 32") + " ?", "9*c/5", "F - 32 = \\frac{9C}{5}"]], ["5*c/9+32", "Pour défaire « fois 5, divisé par 9 », on multiplie par 9 et on divise par 5."], "temperature"],
      ["M = \\frac{a + b}{2}", "b", "2*m-a", "2M - a", [["Multiplie par 2 : que vaut " + M("a + b") + " ?", "2*m", "a + b = 2M"]], ["m/2-a", "On multiplie par 2 (on ne divise pas)."], "milieu"],
      ["Q = m \\cdot c \\cdot (f - i)", "f", "q/(m*c)+i", "\\frac{Q}{mc} + i", [["Divise par " + M("m \\cdot c") + " : que vaut " + M("f - i") + " ?", "q/(m*c)", "f - i = \\frac{Q}{mc}"]], ["q/(m*c)-i", "On <b>ajoute</b> " + M("i") + " des deux côtés."], "chaleur"],
      ["p \\cdot V = n \\cdot R \\cdot T", "T", "p*v/(n*r)", "\\frac{pV}{nR}", [], ["n*r/(p*v)", "Tu as inversé la fraction : on divise les deux membres par " + M("nR") + ", qui passe au dénominateur ; " + M("pV") + " reste au numérateur." /* 14.12 (lecteur critique 12 ch5) : « ce qui reste avec T passe au dénominateur » était faux */], "gaz"],
    ],
    3: [
      ["A = \\pi r^2", "r", "sqrt(a/pi)", "\\sqrt{\\frac{A}{\\pi}}", [["Divise par " + M("\\pi") + " : que vaut " + M("r^2") + " ?", "a/pi", "r^2 = \\frac{A}{\\pi}"]], ["a/(2*pi)", "Le rayon est au carré : on divise par " + M("\\pi") + ", puis on prend la racine carrée."], "disque", true],
      ["K = \\frac{m v^2}{2}", "v", "sqrt(2*k/m)", "\\sqrt{\\frac{2K}{m}}", [["Que vaut " + M("v^2") + " ?", "2*k/m", "v^2 = \\frac{2K}{m}"]], ["2*k/m", "C'est " + M("v^2") + " : il reste à prendre la racine carrée."], "cinetique", true],
      ["V = \\frac{\\pi r^2 h}{3}", "h", "3*v/(pi*r^2)", "\\frac{3V}{\\pi r^2}", [["Multiplie par 3 : que vaut " + M("\\pi r^2 h") + " ?", "3*v", "\\pi r^2 h = 3V"]], ["v/(3*pi*r^2)", "On multiplie par 3 (pour défaire « divisé par 3 »)."], "cone", true],
      ["c^2 = a^2 + b^2", "a", "sqrt(c^2-b^2)", "\\sqrt{c^2 - b^2}", [["Que vaut " + M("a^2") + " ?", "c^2-b^2", "a^2 = c^2 - b^2"]], ["c-b", "Tu as pris la racine de chaque carré séparément : la racine ne se distribue pas sur une différence, elle porte sur toute la différence."], "pythagore", true],
      ["\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}", "q", "p*f/(p-f)", "\\frac{pf}{p - f}", [["Que vaut " + M("\\frac{1}{q}") + " ?", "1/f-1/p", "\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p} = \\frac{p - f}{pf}"]], ["f-p", "On ne peut pas inverser terme à terme : on calcule d'abord " + M("\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p}") + ", puis on prend l'inverse."], "lentille", true],
      ["P = R \\cdot I^2", "I", "sqrt(p/r)", "\\sqrt{\\frac{P}{R}}", [["Que vaut " + M("I^2") + " ?", "p/r", "I^2 = \\frac{P}{R}"]], ["p/(2*r)", "Le carré se défait avec une racine carrée, pas en divisant par 2."], "puissance", true],
      ["d = \\frac{g t^2}{2}", "t", "sqrt(2*d/g)", "\\sqrt{\\frac{2d}{g}}", [["Que vaut " + M("t^2") + " ?", "2*d/g", "t^2 = \\frac{2d}{g}"]], ["2*d/g", "C'est " + M("t^2") + " : il reste la racine carrée."], "chute", true],
      ["A = 4\\pi r^2", "r", "sqrt(a/(4*pi))", "\\sqrt{\\frac{A}{4\\pi}}", [["Que vaut " + M("r^2") + " ?", "a/(4*pi)", "r^2 = \\frac{A}{4\\pi}"]], ["sqrt(a)/(4*pi)", "On divise d'abord par " + M("4\\pi") + ", puis on prend la racine de tout le quotient."], "sphere", true],
    ],
  };
  const FORMULE = {}; for (const d of [1, 2, 3]) FORMULE[d] = FOR[d].map((F) => () => {
    const [f, x, ans, ansT, steps, trap, ctx, pos] = F;
    return Qx("Dans la formule " + M(f) + ", exprime " + M(x) + " en fonction des autres lettres. (Écris par exemple « " + x + " = … » ou seulement l'expression" + (pos && /sqrt/.test(ans) ? " ; touche √ pour une racine" : "") + ".)", ans, M(x + " = " + ansT) + ". On isole " + M(x) + " comme une inconnue : on défait les opérations, de l'extérieur vers l'intérieur" + (pos && /sqrt/.test(ans) ? " ; la grandeur est positive, d'où la racine positive" : "") + ".", /* 29.11 : sans racine (cône : h), ni « touche √ » ni « racine positive » */
      { ctx, pos, guide: [...steps.map(([ask, e, t]) => GX(ask, e, M(t) + ".", pos)), GX("Exprime " + M(x) + " :", ans, M(x + " = " + ansT) + ".", pos)], traps: [TX(trap[0], trap[1])] }); });

  // ===================== probeq : mettre en équation (1er degré) =====================
  const PRQ = {
    1: [
      () => { const k = pk([3, 4, 5]), even = R.rand() < 0.4, n = even ? 2 * R.int(5, 40) : R.int(8, 60), st = even ? 2 : 1, cst = st * (k * (k - 1)) / 2, S = k * n + cst;
        const tl = Array.from({ length: k }, (_, i) => (i ? "(n + " + st * i + ")" : "n")), sumT = (k >= 5 ? [tl[0], tl[1], "\\ldots", tl[k - 1]] : tl).join(" + "); /* 25.11 : 5 termes trop larges sur téléphone : somme abrégée */
        return Qv("La somme de " + k + " nombres " + (even ? "pairs" : "entiers") + " consécutifs vaut " + M(S) + ". Quel est le plus petit ?", n, "Avec " + M("n") + " le plus petit : " + M(sumT + " = " + k + "n + " + cst + " = " + S) + ", donc " + M(k + "n = " + (S - cst)) + " et " + M("n = " + n) + ".",
          { ctx: "consecutifs", guide: [GS("Avec " + M("n") + " le plus petit, la somme s'écrit " + M(k + "n + \\ ?") + ". Que vaut le nombre ?", cst, M(st + (k > 2 ? " + " + 2 * st : "") + (k > 3 ? " + " + 3 * st : "") + (k > 4 ? " + " + 4 * st : "") + " = " + cst) + "."), GS(M(k + "n = \\ ?"), S - cst, M(S + " - " + cst + " = " + (S - cst)) + "."), GS(M("n = \\ ?"), n, M("n = " + n) + " ; vérifie en additionnant.")],
            traps: [TV(S / k, "C'est la moyenne des " + k + " nombres, donc celui du milieu" + (k % 2 ? "" : " (ou presque)") + " : on demande le plus petit.")] }); },
      () => { let a, c; do { a = R.int(2, 9); c = R.int(2, 9); } while (a <= c); const x = R.int(2, 15), b = R.int(1, 15), d = (a - c) * x - b; if (d <= 0) return PRQ[1][1]();
        const [u, v] = pk([["Catherine", "Michel"], ["Lina", "Noé"], ["Inès", "Yanis"]]);
        return Qv(u + " et " + v + " affichent le même nombre sur leurs calculatrices. " + u + " le multiplie par " + a + ", puis retire " + b + ". " + v + " le multiplie par " + c + ", puis ajoute " + d + ". Ils obtiennent le même résultat. Quel nombre avaient-ils affiché ?", x, M(a + "x - " + b + " = " + c + "x + " + d) + ", donc " + (a - c === 1 ? "" : M((a - c) + "x = " + (b + d)) + " et ") + M("x = " + x) + ". Vérification : " + M(a * x - b) + " des deux côtés.",
          { ctx: "calculatrices", guide: [GS("L'équation est " + M(a + "x - " + b + " = " + c + "x + " + d) + ". Regroupe : " + M((a - c) + "x = \\ ?"), b + d, M(d + " + " + b + " = " + (b + d)) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + ".")],
            traps: [TV((d - b) / (a - c), "En faisant passer " + M("-" + b) + " à droite, on ajoute " + b + " : " + M(d + " + " + b) + ".")] }); },
      () => { const n = R.int(4, 6); let notes, m, x; for (let k = 0; k < 50; k++) { notes = Array.from({ length: n }, () => pk([3, 3.5, 4, 4.5, 5, 5.5, 6])); m = pk([4, 4.5, 5]); x = m * (n + 1) - notes.reduce((s, v) => s + v, 0); if (x >= 2 && x <= 6 && x !== m) break; }
        if (!(x >= 2 && x <= 6 && x !== m)) return PRQ[1][0]();
        const S = notes.reduce((s, v) => s + v, 0);
        return Qv("Un élève a obtenu les notes " + notes.map((v) => M(dec(v))).join(", ") + ". Quelle note doit-il obtenir au prochain test pour avoir exactement " + M(dec(m)) + " de moyenne ?", x, "Avec " + M("x") + " la note : " + M("\\frac{" + dec(S) + " + x}{" + (n + 1) + "} = " + dec(m)) + ", donc " + M(dec(S) + " + x = " + dec(m * (n + 1))) + " et " + M("x = " + dec(x)) + ".",
          { ctx: "notes", guide: [GS("Somme des " + (n + 1) + " notes nécessaire pour une moyenne de " + M(dec(m)) + " ?", m * (n + 1), M(dec(m) + " \\cdot " + (n + 1) + " = " + dec(m * (n + 1))) + "."), GS("Somme des notes déjà obtenues ?", S, M(dec(S)) + "."), GS(M("x = \\ ?"), x, M(dec(m * (n + 1)) + " - " + dec(S) + " = " + dec(x)) + ".")],
            traps: [TV(m * n - S, "Il y aura " + (n + 1) + " notes en tout (avec la prochaine) : la somme doit valoir " + M(dec(m) + " \\cdot " + (n + 1)) + ".")] }); },
      () => { const k = pk([2, 3, 4]), x = k === 2 ? R.int(22, 32) : k === 3 ? R.int(10, 16) : R.int(15, 19), y = pk([3, 5, 10]), /* 26.11 : écart d'âge vraisemblable (avant : un père de 12 ans pour un fils de 6 ans) */ T = (k + 1) * x + 2 * y, who = k === 4 ? pk([["Une grand-mère", "son petit-fils", "la grand-mère"], ["Un grand-père", "sa petite-fille", "le grand-père"]]) : pk([["Un père", "son fils", "le père"], ["Une mère", "sa fille", "la mère"], ["Une tante", "son neveu", "la tante"]]);
        return Qv(who[0] + " a " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de l'âge de " + who[1] + ". Dans " + y + " ans, " + (/^Une/.test(who[0]) && /^sa /.test(who[1]) ? "elles" : "ils") + " auront à eux deux " + T + " ans. Quel âge a " + who[2] + " aujourd'hui ?", k * x,
          "Âge de " + who[1] + " : " + M("x") + ". Dans " + y + " ans : " + M("(x + " + y + ") + (" + k + "x + " + y + ") = " + T) + ", donc " + M((k + 1) + "x = " + (T - 2 * y)) + ", " + M("x = " + x) + ", et " + who[2] + " a " + M(k + " \\cdot " + x + " = " + k * x) + " ans.",
          { ctx: "ages", guide: [GS("Avec " + M("x") + " l'âge de " + who[1] + ", dans " + y + " ans la somme vaut " + M((k + 1) + "x + \\ ?") + ". Le nombre ?", 2 * y, M(y + " + " + y + " = " + 2 * y) + " : chacun vieillit de " + y + " ans."), GS("Âge de " + who[1] + " : " + M("x = \\ ?"), x, M((k + 1) + "x = " + (T - 2 * y)) + ", " + M("x = " + x) + "."), GS("Âge " + deArt(who[2]) + " aujourd'hui ?", k * x, M(k * x) + " ans.")],
            traps: [TV(x, "C'est l'âge de " + who[1] + " : on demande celui " + deArt(who[2]) + "."), TV((k * (T - y)) / (k + 1), "Dans " + y + " ans, <b>chacun</b> a " + y + " ans de plus : on retire " + 2 * y + " ans.")] }); },
    ],
    2: [
      () => { const p = pk([10, 15, 20, 25, 30, 40]), x = 20 * R.int(2, 30), P = (x * (100 - p)) / 100, obj = pk(["une veste", "un vélo", "une console", "un téléphone", "une tente"]);
        return Qv("Après une réduction de " + p + " %, " + obj + " coûte " + M(nb(P)) + " CHF. Quel était son prix avant la réduction (en CHF) ?", x, "Le prix payé représente " + (100 - p) + " % du prix initial : " + M(dec((100 - p) / 100) + " \\cdot x = " + nb(P)) + ", donc " + M("x = " + nb(x)) + " CHF.",
          { ctx: "reduction", guide: [GS("Le prix payé représente quel pourcentage du prix initial ?", 100 - p, M("100 - " + p + " = " + (100 - p)) + " %."), GS("Note " + M("x") + " le prix initial et mets en équation : " + M("x = \\ ?"), x, M(dec((100 - p) / 100) + " \\cdot x = " + nb(P)) + ", " + M("x = \\frac{" + nb(P) + "}{" + dec((100 - p) / 100) + "} = " + nb(x)) + " CHF.")],
            traps: [TV(P * (1 + p / 100), "Ajouter " + p + " % au prix réduit ne redonne pas le prix initial : les " + p + " % se calculaient sur le prix initial."), TV(P + p, "La réduction est un pourcentage, pas un montant en CHF.")] }); },
      () => { const C = pk([[[1, 4], [2, 3], "de rock", "de rap", "chansons", "autres chansons sont du reggae"], [[1, 3], [1, 2], "des romans", "des BD", "livres", "autres livres sont des atlas"], [[2, 5], [1, 3], "de pop", "de jazz", "chansons", "autres chansons sont du rap"], [[1, 6], [3, 4], "au football", "au basket", "élèves", "autres élèves jouent au tennis"], [[3, 8], [1, 4], "de rap", "de rock", "chansons", "autres chansons sont du jazz"]]);
        const [[a1, b1], [a2, b2]] = C, num = b1 * b2 - a1 * b2 - a2 * b1, den = b1 * b2, g = G(num, den), N = num / g, D = den / g, k = R.int(2, 6), x = D * k, left = N * k;
        return Qv("Dans une liste de " + C[4] + ", " + M(frac(a1, b1)) + " sont " + C[2] + ", " + M(frac(a2, b2)) + " sont " + C[3] + ", et les " + left + " " + C[5] + ". Combien y en a-t-il en tout ?", x, "Il reste " + M("1 - " + frac(a1, b1) + " - " + frac(a2, b2) + " = " + frac(N, D)) + " du total : " + M(frac(N, D) + "x = " + left) + ", donc " + M("x = " + x) + ".",
          { ctx: "fractions", guide: [GS("Quelle fraction du total reste-t-il ?", N / D, M(frac(N, D)) + "."), GS("Résous " + M(frac(N, D) + " x = " + left) + " : " + M("x = \\ ?"), x, M("x = " + left + " \\cdot " + frac(D, N) + " = " + x) + ".")],
            traps: [TV((left * N) / D, "On divise par la fraction (on multiplie par son inverse) : " + M(left + " \\cdot " + frac(D, N)) + "."), TV(left * (b1 + b2), "On cherche le total : la part qui reste, " + M(frac(N, D)) + ", correspond à " + left + ".")] }); },
      () => { const n = pk([3, 4, 5]), d = pk([5, 10, 15, 20]), x = 5 * R.int(4, 30), T = n * x + (d * n * (n - 1)) / 2, what = pk([["Paul lit un livre", "pages", "lit"], ["Une cycliste s'entraîne", "km", "parcourt"], ["Un apprenti range des cartons", "cartons", "range"]]);
        /* 25.11 (377 px sur téléphone) : 5 jours → somme abrégée « x + (x + d) + … + (x + 4d) ». */
        return Qv(what[0] + " en " + n + " jours : en tout " + T + " " + what[1] + ". Chaque jour, " + (what[2] === "lit" ? "il lit" : what[2] === "parcourt" ? "elle parcourt" : "il range") + " " + d + " " + what[1] + " de plus que la veille. Combien le premier jour ?", x, M(Array.from({ length: n }, (_, i) => (i ? "(x + " + d * i + ")" : "x")).filter((t, i) => n < 5 || i < 2 || i === n - 1).map((t, i) => (n >= 5 && i === 2 ? "\\ldots + " + t : t)).join(" + ") + " = " + n + "x + " + (d * n * (n - 1)) / 2 + " = " + T) + ", donc " + M(n + "x = " + (T - (d * n * (n - 1)) / 2)) + " et " + M("x = " + x) + ".",
          { ctx: "suite", guide: [GS("Avec " + M("x") + " le premier jour, le total s'écrit " + M(n + "x + \\ ?") + ". Le nombre ?", (d * n * (n - 1)) / 2, M(Array.from({ length: n - 1 }, (_, i) => d * (i + 1)).join(" + ") + " = " + (d * n * (n - 1)) / 2) + "."), GS(M("x = \\ ?"), x, M(n + "x = " + (T - (d * n * (n - 1)) / 2)) + ", " + M("x = " + x) + ".")],
            traps: [TV(T / n, "C'est la moyenne par jour : le premier jour est en dessous, car chaque jour en ajoute " + d + ".")] }); },
      () => { const b = pk([2, 3, 4, 5]), h = pk([1, 1.5, 2, 2.5]), B = b + pk([1, 2, 3, 4]), A = ((B + b) * h) / 2;
        return Qv("La coupe d'un canal est un trapèze de petite base " + M(b) + " m et de hauteur " + M(dec(h)) + " m. Quelle doit être la grande base (en m) pour que l'aire de la coupe soit " + M(dec(A)) + " m² ?", B, M("\\frac{(B + " + b + ") \\cdot " + dec(h) + "}{2} = " + dec(A)) + ", donc " + M("B + " + b + " = \\frac{2 \\cdot " + dec(A) + "}{" + dec(h) + "} = " + dec(B + b)) + " et " + M("B = " + dec(B)) + " m.",
          { ctx: "trapeze", fig: FIG.trapezoid("B = ?", b + " m", decTxt(h) + " m"), guide: [GS("Multiplie par 2 et divise par " + M(dec(h)) + " : que vaut " + M("B + " + b) + " ?", B + b, M("\\frac{2 \\cdot " + dec(A) + "}{" + dec(h) + "} = " + dec(B + b)) + "."), GS(M("B = \\ ?"), B, M(dec(B + b) + " - " + b + " = " + dec(B)) + " m.")],
            traps: [TV(B + b, "C'est la somme des deux bases : retire la petite base."), TV(A / h - b, "L'aire d'un trapèze se divise par 2 : on multiplie donc par 2 avant tout.")] }); },
    ],
    3: [
      () => { let n, k, a, x; for (let t = 0; t < 80; t++) { n = R.int(18, 30); k = R.int(2, 5); a = pk([1.5, 2, 2.5, 3, 4]); x = ((n - k) * a) / k; if (Number.isInteger(x * 2) && x >= 12 && x <= 45) break; }
        if (!(Number.isInteger(x * 2) && x >= 12 && x <= 45)) return PRQ[3][1]();
        return Qv("Les " + n + " élèves d'une classe vont au restaurant. Au moment de payer, " + k + " d'entre eux ont oublié leur porte-monnaie. Les autres paient chacun " + M(dec(a)) + " CHF de plus que le prix de leur menu. Quel est le prix d'un menu (en CHF) ?", x,
          "Prix " + M("x") + " : " + M("(" + n + " - " + k + ")(x + " + dec(a) + ") = " + n + "x") + ", soit " + M((n - k) + "x + " + dec((n - k) * a) + " = " + n + "x") + ", donc " + M(k + "x = " + dec((n - k) * a)) + " et " + M("x = " + dec(x)) + " CHF.",
          { ctx: "restaurant", guide: [GS("L'addition totale vaut " + M(n + "x") + ". Elle est payée par combien d'élèves ?", n - k, M(n + " - " + k + " = " + (n - k)) + "."), GS("Écris l'équation (ce que paient ces élèves = l'addition). Les " + M("x") + " regroupés d'un côté, quel est leur coefficient ?", k, M("(" + n + " - " + k + ")(x + " + dec(a) + ") = " + n + "x") + ", soit " + M(k + "x = " + dec((n - k) * a)) + "."), GS(M("x = \\ ?"), x, M("x = " + dec(x)) + " CHF.")],
            traps: [TV((n * a) / k, "Tu as partagé entre tous les élèves inscrits : ce sont seulement les élèves présents qui paient le supplément."), TV((n - k) * a, "C'est le supplément total : il couvre " + k + " menus.")] }); },
      () => { const w = pk([20, 22, 24, 25, 26]), h = R.int(3, 12), S = 40 * w + 1.5 * w * h;
        return Qv("Le salaire horaire d'un employé est de " + w + " CHF pour les 40 premières heures de la semaine ; chaque heure supplémentaire est payée une fois et demie le tarif normal. Cette semaine, il a gagné " + M(nb(S)) + " CHF. Combien d'heures supplémentaires a-t-il faites ?", h,
          M("40 \\cdot " + w + " + " + dec(1.5 * w) + " \\cdot h = " + nb(S)) + ", donc " + M(dec(1.5 * w) + "h = " + nb(S - 40 * w)) + " et " + M("h = " + h) + ".",
          { ctx: "salaire", guide: [GS("Salaire des 40 premières heures ?", 40 * w, M("40 \\cdot " + w + " = " + nb(40 * w)) + " CHF."), GS("Prix d'une heure supplémentaire ?", 1.5 * w, M("1{,}5 \\cdot " + w + " = " + dec(1.5 * w)) + " CHF."), GS(M("h = \\ ?"), h, M("\\frac{" + nb(S - 40 * w) + "}{" + dec(1.5 * w) + "} = " + h) + ".")],
            traps: [TV((S - 40 * w) / w, "Les heures supplémentaires sont payées " + M(dec(1.5 * w)) + " CHF, pas " + w + " CHF.")] }); },
      () => { const v1 = pk([15, 18, 20, 24]), v2 = pk([40, 45, 50, 60, 72]), t0 = pk([0.5, 1, 1.5, 2]), t = (v1 * t0) / (v2 - v1);
        if (!Number.isInteger(t * 4)) return PRQ[3][2]();
        return Qv("Une cycliste part de Genève à " + v1 + " km/h. " + decTxt(t0) + " h plus tard, une voiture part du même endroit, sur la même route, à " + v2 + " km/h. Au bout de combien de temps (en h, après son départ) la voiture rattrape-t-elle la cycliste ?", t,
          "En " + M("t") + " heures, la voiture fait " + M(v2 + "t") + " km et la cycliste " + M(v1 + "(t + " + dec(t0) + ")") + " km : " + M(v2 + "t = " + v1 + "t + " + dec(v1 * t0)) + ", donc " + M((v2 - v1) + "t = " + dec(v1 * t0)) + " et " + M("t = " + dec(t)) + " h.",
          { ctx: "poursuite", guide: [GS("Quelle avance (en km) la cycliste a-t-elle au départ de la voiture ?", v1 * t0, M(v1 + " \\cdot " + dec(t0) + " = " + dec(v1 * t0)) + " km."), GS("De combien de km/h la voiture va-t-elle plus vite ?", v2 - v1, M(v2 - v1) + " km/h : elle grignote l'avance."), GS(M("t = \\ ?"), t, M("\\frac{" + dec(v1 * t0) + "}{" + (v2 - v1) + "} = " + dec(t)) + " h.")],
            traps: [TV((v1 * t0) / (v2 + v1), "Elles roulent dans le même sens : l'écart diminue de " + M(v2 + " - " + v1) + " km/h, pas de " + M(v2 + " + " + v1) + ".")] }); },
      () => { const lieu = pk([["La piscine", "une entrée"], ["Le cinéma", "une séance"], ["La patinoire", "une entrée"]]), cine = lieu[0] === "Le cinéma" /* 26.11 (vraisemblance) : une séance de cinéma coûte 15 à 20 CHF */, a = cine ? pk([16, 17, 18, 19, 20]) : pk([6, 7, 8, 9, 10]), b = cine ? pk([10, 11, 12]) : pk([3, 4, 5].filter((v) => v < a)), x = R.int(8, 25), A = (a - b) * x;
        return Qv(lieu[0] + " propose " + lieu[1] + " à " + a + " CHF, ou un abonnement annuel à " + A + " CHF qui fait payer " + lieu[1] + " " + b + " CHF. Pour combien d'entrées les deux formules coûtent-elles la même chose ?", x, M(a + "x = " + A + " + " + b + "x") + ", donc " + M((a - b) + "x = " + A) + " et " + M("x = " + x) + ". Au-delà, l'abonnement est plus avantageux.",
          { ctx: "tarifs", guide: [GS("Écris " + M(a + "x = " + A + " + " + b + "x") + ". Regroupe : coefficient de " + M("x") + " ?", a - b, M(a + " - " + b + " = " + (a - b)) + "."), GS(M("x = \\ ?"), x, M("\\frac{" + A + "}{" + (a - b) + "} = " + x) + ".")],
            traps: [TV(A / a, "L'abonnement coûte " + A + " CHF <b>plus</b> " + b + " CHF par entrée : on compare " + M(a + "x") + " et " + M(A + " + " + b + "x") + ".")] }); },
      () => { const k = pk([2, 3]), r = pk([8, 12, 16, 24]), who = pk(["prunes", "cerises", "noix"]);
        const X = k === 3 ? (r * 27) / 8 : r * 4; if (!Number.isInteger(X)) return PRQ[3][4]();
        const frx = k === 3 ? "un tiers" : "la moitié", f = k === 3 ? 2 / 3 : 1 / 2, n = k === 3 ? 3 : 2;
        return Qv((n === 3 ? "Trois amis" : "Deux amis") + " partagent un sac de " + who + " pendant la nuit. Chacun se réveille à son tour et mange " + frx + " de ce qui reste dans le sac. Au matin, il reste " + r + " " + who + ". Combien y en avait-il au départ ?", X,
          "Chaque fois, il reste " + M(frac(k - 1, k)) + " du sac : " + M("x \\cdot (" + frac(k - 1, k) + ")^" + n + " = " + r) + ", donc " + M("x = " + r + " \\cdot (" + frac(k, k - 1) + ")^" + n + " = " + X) + ".",
          { ctx: "partage", guide: [GS("Quelle fraction du sac reste-t-il après les " + n + " réveils ?", f ** n, M("(" + frac(k - 1, k) + ")^" + n + " = " + frac((k - 1) ** n, k ** n)) + "."), GS(M("x = \\ ?"), X, M(r + " : " + frac((k - 1) ** n, k ** n) + " = " + X) + ".")],
            traps: [TV(r * (k / (k - 1)) ** (n - 1), "Il y a " + n + " réveils : on remonte " + n + " fois en divisant par " + M(frac(k - 1, k)) + "."), TV(r * (n + 1), "Chacun mange " + frx + " de <b>ce qui reste</b> : les fractions se multiplient, elles ne s'additionnent pas.")] }); },
    ],
  };

  // ===================== eq2fact : 2e degré par factorisation (et méthode directe) =====================
  const E2F = {
    1: [
      () => { const k = R.int(2, 12), c = pk([0, R.int(1, 20)]), v = pk(["x", "t", "u"]);
        return Qs("Résous : " + M(v + "^2" + (c ? " + " + c : "") + " = " + (k * k + c)) + "." + ASK, [-k, k], M(v + "^2 = " + k * k) + ", donc " + M(v + " = " + k) + " ou " + M(v + " = -" + k) + " : " + SS([-k, k]) + ".",
          { ctx: "direct", guide: [GS(M(v + "^2 = \\ ?"), k * k, M(v + "^2 = " + k * k) + "."), GSet("Quels nombres ont " + k * k + " pour carré ?", [-k, k], M(k) + " et " + M(-k) + " : " + M("(-" + k + ")^2 = " + k * k) + " aussi.")],
            traps: [TS([k], "Il manque une solution : un nombre négatif a le même carré."), TS([-(k * k), k * k], "C'est " + M(v + "^2") + " qui vaut " + k * k + " : il faut encore prendre la racine carrée.")] }); },
      () => { const [p, q] = pk([[3, 2], [5, 2], [2, 3], [4, 3], [5, 3], [3, 4], [5, 4], [1, 2], [1, 3], [7, 2]]);
        return Qs("Résous : " + M(q * q + "x^2 = " + p * p) + " (valeurs exactes)." + ASK, [-p / q, p / q], M("x^2 = " + frac(p * p, q * q)) + ", donc " + M("x = \\pm " + frac(p, q)) + " : " + SS([-p / q, p / q]) + ".",
          { ctx: "direct-frac", guide: [GS(M("x^2 = \\ ?"), (p * p) / (q * q), M(frac(p * p, q * q)) + "."), GSet("Solutions ?", [-p / q, p / q], M("\\pm\\sqrt{" + frac(p * p, q * q) + "} = \\pm " + frac(p, q)) + ".")],
            traps: [TS([p / q], "Il y a deux solutions : un nombre et son opposé ont le même carré."), TS([-(p * p) / (q * q), (p * p) / (q * q)], "C'est " + M("x^2") + " : prends la racine carrée.")] }); },
      () => { const c = R.int(1, 12);
        if (R.rand() < 0.4) { const r = R.int(2, 9); return Qs("Résous : " + M("x^2 + " + c + " = " + (r * r + c)) + "." + ASK, [-r, r], M("x^2 = " + r * r) + " : " + SS([-r, r]) + ".", { ctx: "direct-plus", guide: [GS(M("x^2 = \\ ?"), r * r, M(r * r) + "."), GSet("Solutions ?", [-r, r], M("\\pm " + r) + ".")], traps: [TS([r], "Il manque une solution : un autre nombre a aussi pour carré " + r * r + "."), TN(M("x^2 = " + r * r) + " est positif : il y a deux solutions.")] }); }
        const K = pk([1, 4, 9, 16, 25, 36, 2, 5, 7]), rhs = c - K;
        return Qs("Résous : " + M("x^2 + " + c + " = " + rhs) + "." + ASK, [], M("x^2 = " + (rhs - c)) + " : un carré n'est jamais négatif. Aucune solution, " + M("S = \\varnothing") + ".",
          { ctx: "direct-plus", guide: [GS(M("x^2 = \\ ?"), rhs - c, M(rhs + " - " + c + " = " + (rhs - c)) + "."), GSet("Un carré peut-il valoir " + (rhs - c) + " ? Solutions ?", [], "Aucune : un carré est toujours positif ou nul.")],
            traps: [TS([-Math.sqrt(K), Math.sqrt(K)], "Vérifie : " + M("(" + rt(K) + ")^2 = " + K) + ", pas " + M(-K) + ". Un carré n'est jamais négatif.")] }); },
      () => { const k = nz(-12, 12), v = pk(["x", "y", "t"]);
        return Qs("Résous : " + M(v + "^2 = " + k + v) + "." + ASK, [0, k], "On ramène tout à gauche : " + M(v + "^2 " + (k < 0 ? "+ " + -k : "- " + k) + v + " = 0") + ", soit " + M(v + "(" + xm(k, v) + ") = 0") + " : " + M(v + " = 0") + " ou " + M(v + " = " + k) + ".",
          { ctx: "evidence", guide: [GS("Ramène à 0 et mets " + M(v) + " en évidence : " + M(v + "(" + v + " - \\ ?) = 0") + ". Le nombre ?", k, M(v + "(" + xm(k, v) + ") = 0") + "."), GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [0, k], M(v + " = 0") + " ou " + M(v + " = " + k) + ".")],
            traps: [TS([k], "Tu as divisé par " + M(v) + " : s'il vaut 0, tu as perdu une solution. On ne divise jamais par l'inconnue.")] }); },
    ],
    2: [
      () => { const g = R.int(2, 7), p = R.int(1, 5), q = pk([1, 2, 3, 4, 5, 6].filter((v) => G(v, p) === 1 && v !== p)), s = pk([1, -1]), v = pk(["x", "t", "z"]);
        return Qs("Résous : " + M(g * q + v + "^2 " + (s > 0 ? "+ " : "- ") + g * p + v + " = 0") + " (valeurs exactes)." + ASK, [0, (-s * p) / q], M(g + v + "(" + q + v + (s > 0 ? " + " : " - ") + p + ") = 0") + " : " + M(v + " = 0") + " ou " + M(v + " = " + tn((-s * p) / q)) + ".",
          { ctx: "evidence-frac", guide: [GS("Plus grand facteur numérique commun ?", g, M(g) + " (avec " + M(v) + ") : " + M(g + v + "(" + q + v + (s > 0 ? " + " : " - ") + p + ")") + "."), GSet("Solutions ?", [0, (-s * p) / q], M(v + " = 0") + " ou " + M(q + v + (s > 0 ? " + " : " - ") + p + " = 0 \\iff " + v + " = " + tn((-s * p) / q)) + ".")],
            traps: [TS([(-s * p) / q], "Et le facteur " + M(g + v) + " ? Il peut aussi être nul."), TS([0, (s * p) / q], "Attention au signe : résous " + M(q + v + (s > 0 ? " + " : " - ") + p + " = 0") + " en isolant " + M(v) + ".")] }); },
      () => { const a = nz(-7, 7), b = R.int(1, 9);
        return Qs("Résous : " + M("(" + L(1, a) + ")^2 = " + b * b) + "." + ASK, [-a - b, -a + b], M(L(1, a) + " = " + b) + " ou " + M(L(1, a) + " = -" + b) + ", donc " + M("x = " + (b - a)) + " ou " + M("x = " + (-b - a)) + ".",
          { ctx: "carre-egal", guide: [GS(M(L(1, a) + " = \\pm \\ ?") + " (le nombre positif)", b, M("\\sqrt{" + b * b + "} = " + b) + "."), GSet("Résous " + M(L(1, a) + " = " + b) + " et " + M(L(1, a) + " = -" + b) + " :", [-a - b, -a + b], M("x = " + (b - a)) + " ou " + M("x = " + (-b - a)) + ".")],
            traps: [TS([b - a], "Tu as oublié le cas négatif : un carré égal à un nombre positif donne deux cas (la base positive <b>ou</b> négative)."), TS([b * b - a], "Tu as élevé au carré au lieu de prendre la racine : un carré égal à " + M(b * b) + " donne une base égale à la racine carrée, positive ou négative.")] }); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q);
        return Qs("Résous : " + M(T2(1, -(p + q), p * q) + " = 0") + "." + ASK, [p, q], "Deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q) + ". " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + ", donc " + SS([p, q]) + ".",
          { ctx: "trinome", guide: [GS("Factorise " + M("(x + a)(x + b)") + " : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Donne le plus petit.", Math.min(-p, -q), M(Math.min(-p, -q)) + " (l'autre est " + M(Math.max(-p, -q)) + ")."), /* 14.12 (lecteur critique 12 ch7) : l'étape demandait « le plus petit » et affichait les deux */ GSet("Solutions de " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " ?", [p, q], SS([p, q]) + " : les solutions sont les <b>opposés</b> des nombres trouvés.")],
            traps: [TS([-p, -q], "Ce sont les nombres de la factorisation, pas les solutions : chaque facteur nul donne une solution de signe contraire.")] }); },
      () => { const a = nz(-9, 9);
        return Qs("Résous : " + M(T2(1, -2 * a, a * a) + " = 0") + "." + ASK, [a], M("(" + xm(a) + ")^2 = 0") + " : une seule solution, " + M("x = " + a) + ".",
          { ctx: "carre-parfait", guide: [GS("C'est un carré parfait " + M("(x - a)^2") + " : " + M("a = \\ ?"), a, M("(" + xm(a) + ")^2 = " + T2(1, -2 * a, a * a)) + "."), GSet("Solutions ?", [a], M("x = " + a) + " (solution double).")],
            traps: [TS([-a, a], M("(" + xm(a) + ")^2 = 0") + " seulement si " + M(xm(a) + " = 0") + " : une seule solution."), TS([-a], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { let p, q; do { p = R.int(2, 9); q = -R.int(2, 9); } while (p === -q); const b = -(p + q), c = -p * q;
        return Qs("Résous : " + M("x^2" + sgn(b) + "x = " + c) + "." + ASK, [p, q], "On ramène à 0 : " + M(T2(1, b, -c) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([p, q]) + ".",
          { ctx: "ramener-zero", guide: [GS("Ramène à 0 : " + M("x^2" + sgn(b) + "x - \\ ? = 0") + ". Le nombre ?", c, M(T2(1, b, -c) + " = 0") + "."), GS("Deux nombres de produit " + M(-c) + " et de somme " + M(b) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
            traps: [TS([c, c - b], "Le produit nul ne marche qu'avec 0 de l'autre côté : " + M("x(x" + sgn(b) + ") = " + c) + " ne dit pas que " + M("x = " + c) + ".")] }); },
    ],
    3: [
      () => { const a = nz(-7, 7), b = nz(-6, 6), c = nz(-6, 6); if (b + c === -a || b + c === 0) return E2F[3][0]();
        return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(2, -b) + ") - (" + L(1, a) + ")(" + L(1, c) + ") = 0") + "." + ASK, [-a, b + c], "Facteur commun " + M("(" + L(1, a) + ")") + " : " + M("(" + L(1, a) + ")[(" + L(2, -b) + ") - (" + L(1, c) + ")] = (" + L(1, a) + ")(" + L(1, -b - c) + ") = 0") + " : " + SS([-a, b + c]) + ".",
          { ctx: "facteur-commun", guide: [GS("Mets " + M("(" + L(1, a) + ")") + " en évidence. Il reste " + M("(" + L(2, -b) + ") - (" + L(1, c) + ") = x - \\ ?"), b + c, M(L(1, -b - c)) + "."), GSet("Solutions ?", [-a, b + c], SS([-a, b + c]) + ".")],
            traps: [TS([b + c], "Tu as divisé par " + M("(" + L(1, a) + ")") + " : s'il vaut 0, tu as perdu une solution."), TS([-a, b - c], "Attention : " + M("-(" + L(1, c) + ") = " + L(-1, -c)) + ".")] }); },
      () => { const [a, c] = pk([[3, 1], [2, 1], [3, 2], [4, 1], [5, 3]]); let r1, r2, b, d, ok = false;
        for (let t = 0; t < 60 && !ok; t++) { r1 = nz(-6, 6); r2 = nz(-6, 6); const A = (a - c) * r1, B = -(a + c) * r2; if ((A + B) % 2) continue; d = (A + B) / 2; b = (B - A) / 2; ok = r1 !== r2 && b !== 0 && d !== 0 && b !== d; }
        if (!ok) return E2F[3][1]();
        const x1 = (d - b) / (a - c), x2 = -(d + b) / (a + c);
        return Qs("Résous : " + M("(" + L(a, b) + ")^2 = (" + L(c, d) + ")^2") + "." + ASK, [x1, x2], M("A^2 = B^2 \\iff A = B") + " ou " + M("A = -B") + " : " + M(L(a, b) + " = " + L(c, d)) + " donne " + M("x = " + tn(x1)) + " ; " + M(L(a, b) + " = " + L(-c, -d)) + " donne " + M("x = " + tn(x2)) + ".",
          { ctx: "carres-egaux", guide: [GS("Premier cas, " + M(L(a, b) + " = " + L(c, d)) + " : " + M("x = \\ ?"), x1, M("x = " + tn(x1)) + "."), GSet("Deuxième cas, " + M(L(a, b) + " = -(" + L(c, d) + ")") + ". Toutes les solutions ?", [x1, x2], SS([x1, x2]) + ".")],
            traps: [TS([x1], "Deux carrés égaux : " + M("A = B") + " <b>ou</b> " + M("A = -B") + ". Il manque un cas.")] }); },
      () => { const k = pk([2, 3, 5]); let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q || p === -q);
        return Qs("Résous : " + M(T2(k, -k * (p + q), k * p * q) + " = 0") + "." + ASK, [p, q], M(k + "(" + T2(1, -(p + q), p * q) + ") = " + k + "(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([p, q]) + " (le facteur " + k + " ne s'annule jamais).",
          { ctx: "facteur-num", guide: [GS("Mets le facteur numérique en évidence :", k, M(k + "(" + T2(1, -(p + q), p * q) + ")") + "."), GS("Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
            traps: [TS([-p, -q], "Les solutions sont les opposés des nombres de la factorisation."), TS([0, p, q], "Le facteur " + k + " ne vaut jamais 0 : il ne donne pas de solution.")] }); },
      () => { let p, q; do { p = R.int(2, 9); q = R.int(1, 8); } while (p === q); const a = p - q, c = p * q, w = pk(WHO);
        return Qs(w + " résout " + M("x(x - " + a + ") = " + c) + " : « " + M("x = " + c) + " ou " + M("x - " + a + " = " + c) + ", donc " + M("x = " + c) + " ou " + M("x = " + (c + a)) + " ». Trouve l'erreur et résous correctement." + ASK, [p, -q],
          "Le produit nul ne marche qu'avec 0 : on ramène à " + M(T2(1, -a, -c) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(-q) + ") = 0") + " : " + SS([p, -q]) + ".",
          { ctx: "erreur", guide: [GS("Ramène à 0 : " + M("x^2 - " + a + "x - \\ ? = 0") + ". Le nombre ?", c, M(T2(1, -a, -c) + " = 0") + "."), GSet("Factorise et résous :", [p, -q], M("(" + xm(p) + ")(" + xm(-q) + ") = 0") + ", " + SS([p, -q]) + ".")],
            traps: [TS([c, c + a], "C'est l'erreur de " + w + " : un produit égal à " + c + " ne dit rien sur chaque facteur. Seul 0 le permet.")] }); },
    ],
  };
  /* 29.11 (mission « factorisation 11e et Jour J » : notions de 11e organisées « une technique par niveau ») : le trinôme
     n'apparaissait qu'au niveau 2 ; niveau 1 : un trinôme à petits nombres de même signe (deux solutions entières). */
  E2F[1].push(() => { let p, q; const s = pk([1, -1]); do { p = R.int(1, 6); q = R.int(1, 6); } while (p === q || p * q === p + q); p *= s; q *= s;
    return Qs("Résous en factorisant : " + M(T2(1, -(p + q), p * q) + " = 0") + "." + ASK, [p, q], "Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : " + M(-p) + " et " + M(-q) + ". " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + ", donc " + SS([p, q]) + ".",
      { ctx: "trinome-simple", guide: [GS("Factorise : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Donne le plus petit.", Math.min(-p, -q), M(Math.min(-p, -q)) + " (l'autre est " + M(Math.max(-p, -q)) + ") : " + M("(" + xm(p) + ")(" + xm(q) + ")") + "."), GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [p, q], SS([p, q]) + ".")],
        traps: [TS([-p, -q], "Ce sont les nombres de la factorisation, pas les solutions : chaque facteur nul donne une solution de signe contraire.")] }); });

  // ===================== eq2 : équations produit nul =====================
  const EPN = {
    1: [
      () => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a === -b);
        return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = 0") + "." + ASK, [a, -b], "Un produit est nul si l'un de ses facteurs est nul : " + M(xm(a) + " = 0") + " ou " + M(L(1, b) + " = 0") + ", donc " + SS([a, -b]) + ".",
          { ctx: "deux-facteurs", guide: [GS("Premier facteur nul : " + M(xm(a) + " = 0 \\iff x = \\ ?"), a, M("x = " + a) + "."), GSet("Toutes les solutions ?", [a, -b], SS([a, -b]) + ".")],
            traps: [TS([-a, b], "Tu as gardé le signe du nombre dans la parenthèse : pour qu'un facteur « x + a » soit nul, x doit valoir l'opposé de a."), TS([a], "Chaque facteur donne une solution : " + M(L(1, b) + " = 0") + " aussi.")] }); },
      () => { const a = R.int(2, 7), b = pk([1, 2, 3, 4, 5, 6, 7].filter((v) => G(v, a) === 1)), c = nz(-8, 8), s = pk([1, -1]);
        return Qs("Résous : " + M("(" + L(a, -s * b) + ")(" + L(1, c) + ") = 0") + " (valeurs exactes)." + ASK, [(s * b) / a, -c], M(L(a, -s * b) + " = 0 \\iff x = " + tn((s * b) / a)) + " ; " + M(L(1, c) + " = 0 \\iff x = " + -c) + ".",
          { ctx: "facteur-frac", guide: [GS(M(L(a, -s * b) + " = 0 \\iff x = \\ ?"), (s * b) / a, M(a + "x = " + s * b) + ", " + M("x = " + tn((s * b) / a)) + "."), GSet("Toutes les solutions ?", [(s * b) / a, -c], SS([(s * b) / a, -c]) + ".")],
            traps: [TS([a / (s * b), -c], "Tu as inversé : on divise par le coefficient de " + M("x") + " (le nombre devant " + M("x") + "), pas l'inverse."), TS([s * b - a, -c], "On divise par " + a + " : " + M(a + "x = " + s * b) + ".")] }); },
      () => { const a = nz(-9, 9), v = pk(["x", "t", "y"]);
        return Qs("Résous : " + M(v + "(" + L(1, a, v) + ") = 0") + "." + ASK, [0, -a], M(v + " = 0") + " ou " + M(L(1, a, v) + " = 0") + " : " + SS([0, -a]) + ".",
          { ctx: "x-facteur", guide: [GS("Le facteur " + M(v) + " est nul pour " + M(v + " = \\ ?"), 0, M(v + " = 0") + " est une solution."), GSet("Toutes les solutions ?", [0, -a], SS([0, -a]) + ".")],
            traps: [TS([-a], "Il manque une solution : le facteur " + M(v) + " peut aussi valoir 0."), TS([0, a], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { const a = R.int(2, 9), b = nz(-9, 9); if (b === -a) return EPN[1][3]();
        return Qs("Résous : " + M("(" + a + " - x)(" + L(1, b) + ") = 0") + "." + ASK, [a, -b], M(a + " - x = 0 \\iff x = " + a) + " ; " + M(L(1, b) + " = 0 \\iff x = " + -b) + ".",
          { ctx: "a-moins-x", guide: [GS(M(a + " - x = 0 \\iff x = \\ ?"), a, M("x = " + a) + "."), GSet("Toutes les solutions ?", [a, -b], SS([a, -b]) + ".")],
            traps: [TS([-a, -b], M(a + " - x = 0") + " donne " + M("x = " + a) + " (on ajoute " + M("x") + " des deux côtés).")] }); },
    ],
    2: [
      () => { const a = nz(-6, 6), b = R.int(2, 5), c = pk([1, 3, 5, 7].filter((v) => G(v, b) === 1)), d = nz(-6, 6); if (a === -d) return EPN[2][0]();
        return Qs("Résous : " + M("(" + xm(a) + ")(" + L(b, c) + ")(" + L(1, d) + ") = 0") + " (valeurs exactes)." + ASK, [a, -c / b, -d], "Trois facteurs, trois solutions : " + SS([a, -c / b, -d]) + ".",
          { ctx: "trois-facteurs", guide: [GS(M(L(b, c) + " = 0 \\iff x = \\ ?"), -c / b, M("x = " + tn(-c / b)) + "."), GSet("Toutes les solutions ?", [a, -c / b, -d], SS([a, -c / b, -d]) + ".")],
            traps: [TS([a, -d], "Il y a trois facteurs : " + M(L(b, c) + " = 0") + " donne aussi une solution.")] }); },
      () => { const k = R.int(2, 9), b = nz(-9, 9);
        return Qs("Résous : " + M(k + "(" + xm(b) + ")^2 = 0") + "." + ASK, [b], M(k) + " ne vaut jamais 0 ; " + M("(" + xm(b) + ")^2 = 0 \\iff x = " + b) + " : une seule solution.",
          { ctx: "carre-nul", guide: [GSet("Quels facteurs peuvent s'annuler ? Solutions ?", [b], M(xm(b) + " = 0") + " : " + M("x = " + b) + ". Le facteur " + k + " ne s'annule jamais.")],
            traps: [TS([-b, b], "Un carré est nul seulement si le nombre est nul : " + M(xm(b) + " = 0") + ", une seule solution."), TS([0, b], "Le facteur " + k + " n'est jamais nul : il ne donne pas " + M("x = 0") + "."), TS([-b], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { const k = pk([1, 4, 9, 16, 25]), a = nz(-9, 9);
        return Qs("Résous : " + M("(x^2 + " + k + ")(" + xm(a) + ") = 0") + "." + ASK, [a], M("x^2 + " + k) + " est toujours positif (au moins " + k + ") : il ne s'annule jamais. Seule solution : " + M("x = " + a) + ".",
          { ctx: "facteur-positif", guide: [GS("Combien de solutions a " + M("x^2 + " + k + " = 0") + " ?", 0, "Aucune : " + M("x^2 = -" + k) + " est impossible."), GSet("Solutions de l'équation ?", [a], M("x = " + a) + ".")],
            traps: [TS([a, -Math.sqrt(k), Math.sqrt(k)], M("x^2 + " + k + " = 0") + " donne " + M("x^2 = -" + k) + ", impossible ; ce n'est pas " + M("x^2 - " + k) + "."), TS([-a], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { const k = R.int(2, 8), a = nz(-9, 9); if (Math.abs(a) === k) return EPN[2][3]();
        return Qs("Résous : " + M("(x^2 - " + k * k + ")(" + L(1, a) + ") = 0") + "." + ASK, [-k, k, -a], M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : trois solutions, " + SS([-k, k, -a]) + ".",
          { ctx: "difference-carres", guide: [GS(M("x^2 - " + k * k + " = 0") + " : la solution positive ?", k, M("x = " + k) + " (et aussi " + M("x = -" + k) + ")."), GSet("Toutes les solutions ?", [-k, k, -a], SS([-k, k, -a]) + ".")],
            traps: [TS([k, -a], M("x^2 = " + k * k) + " a deux solutions : un nombre et son opposé.")] }); },
    ],
    3: [
      () => { let a, b, r1, r2, c; for (let t = 0; t < 80; t++) { a = nz(-6, 6); b = nz(-6, 6); r1 = nz(-8, 8); r2 = a - b - r1; c = -a * b - r1 * r2; if (c !== 0 && r1 !== r2 && r2 !== 0 && ![a, -b].includes(r1) && ![a, -b].includes(r2)) break; c = 0; }
        if (!c) return EPN[3][1]();
        return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = " + c) + "." + ASK, [r1, r2], "Le produit vaut " + c + ", pas 0 : on développe et on ramène à 0. " + M(T2(1, b - a, -a * b - c) + " = 0") + ", soit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " : " + SS([r1, r2]) + ".",
          { ctx: "pas-zero", guide: [GS("Développe et ramène à 0 : " + M("x^2" + sgn(b - a) + "x + c = 0") + ". Que vaut " + M("c") + " ?", -a * b - c, M(-a * b + " - " + P(c) + " = " + (-a * b - c)) + "."), GSet("Factorise et résous :", [r1, r2], M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " : " + SS([r1, r2]) + ".")],
            traps: [TS([a + c, c - b], "Le produit nul ne marche qu'avec 0 à droite. Ici, il faut développer et ramener à 0."), TS([a, -b], "Ce sont les solutions de " + M("(" + xm(a) + ")(" + L(1, b) + ") = 0") + ", mais le produit vaut " + c + ".")] }); },
      () => { const a = nz(-7, 7), b = nz(-6, 6), c = nz(-6, 6); if (b + c === a || b + c === 0) return EPN[3][1]();
        return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = (" + xm(a) + ")(" + L(2, -c) + ")") + "." + ASK, [a, b + c], "On ramène tout à gauche et on met " + M("(" + xm(a) + ")") + " en évidence : " + M("(" + xm(a) + ")\\left[(" + L(1, b) + ") - (" + L(2, -c) + ")\\right] = (" + xm(a) + ")(" + L(-1, b + c) + ") = 0") /* 13.12 (lecture critique 1re C ch. 7, n° 2) : crochets, le « − » devant le 2e facteur n'était pas distribué */ + " : " + SS([a, b + c]) + ".",
          { ctx: "simplifier-interdit", guide: [GS("Ramène à 0 et mets " + M("(" + xm(a) + ")") + " en évidence : il reste " + M("(" + L(1, b) + ") - (" + L(2, -c) + ") = -x + \\ ?"), b + c, M(L(-1, b + c)) + "."), GSet("Solutions ?", [a, b + c], SS([a, b + c]) + ".")],
            traps: [TS([b + c], "Tu as simplifié par " + M("(" + xm(a) + ")") + " : interdit, car il peut valoir 0. Tu as perdu la solution qui annule ce facteur.")] }); }, /* 11.12 (tests/revues_eleves) : le piège ne donne plus la solution manquante */
      () => { let r1, r2; do { r1 = nz(-8, 8); r2 = nz(-8, 8); } while (r1 === r2 || r1 === -r2);
        return Qv("L'équation " + M("x^2 + bx + c = 0") + " a pour solutions " + M(r1) + " et " + M(r2) + ". Que vaut " + M("c") + " ?", r1 * r2, "Elle s'écrit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + ", soit " + M(T2(1, -(r1 + r2), r1 * r2) + " = 0") + " : " + M("c = " + r1 * r2) + ".",
          { ctx: "construire", guide: [GS("Elle s'écrit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + ". Développe : coefficient " + M("b") + " ?", -(r1 + r2), M("b = " + -(r1 + r2)) + "."), GS("Terme constant " + M("c") + " ?", r1 * r2, M(P(-r1) + " \\cdot " + P(-r2) + " = " + r1 * r2) + ".")],
            traps: [TV(-r1 * r2, "Attention au signe : dans " + M("(x - a)(x - b)") + ", le terme constant est le produit " + M("(-a) \\cdot (-b)") + "."), TV(r1 + r2, "C'est en lien avec la somme des solutions ; " + M("c") + " est leur produit.")] }); },
    ],
  };

  // ===================== eq2disc : formule et discriminant =====================
  const DIS = {
    1: [
      () => { const a = pk([1, 2, 3, -1, -2]), b = nz(-9, 9), c = nz(-9, 9), D = b * b - 4 * a * c;
        return Qv("Calcule le discriminant de " + M(T2(a, b, c) + " = 0") + ".", D, M("\\Delta = b^2 - 4ac = " + P(b) + "^2 - 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = " + b * b + sgn(-4 * a * c) + " = " + D) + ".",
          { ctx: "delta", guide: [GS(M("b^2 = " + P(b) + "^2 = \\ ?"), b * b, M(b * b) + " (un carré est positif)."), GS(M("4ac = 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = \\ ?"), 4 * a * c, M(4 * a * c) + "."), GS(M("\\Delta = " + b * b + " - " + P(4 * a * c) + " = \\ ?"), D, M("\\Delta = " + D) + ".")],
            traps: [TV(b * b + 4 * a * c, "La formule est " + M("b^2 - 4ac") + " : on soustrait " + M("4ac") + "."), TV(-b * b - 4 * a * c, "Tu as gardé le signe « − » : " + M("b^2") + " est un carré, il est positif."), TV(b * b - a * c, "N'oublie pas le facteur 4 : " + M("4ac") + ".")] }); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const b = -(p + q), c = p * q, D = b * b - 4 * c, r = Math.abs(p - q);
        return Qs("Résous avec la formule : " + M(T2(1, b, c) + " = 0") + "." + ASK, [p, q], M("\\Delta = " + D + " = " + r + "^2") + ", " + M("x = \\frac{" + -b + " \\pm " + r + "}{2}") + " : " + SS([p, q]) + ".",
          { ctx: "formule-entiers", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(P(b) + "^2 - 4 \\cdot " + P(c) + " = " + D) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), r, M(r) + "."), GSet(M("x = \\frac{" + -b + " \\pm " + r + "}{2}") + " : solutions ?", [p, q], SS([p, q]) + ".")],
            traps: [TS([-p, -q], "Dans la formule, c'est " + M("-b = " + -b) + " : attention au signe."), TS([(-b + r), (-b - r)], "N'oublie pas de diviser par " + M("2a = 2") + ".")] }); },
      () => { const a = pk([1, 2, 3]), b = nz(-6, 6), c = Math.floor((b * b) / (4 * a)) + R.int(1, 6), D = b * b - 4 * a * c;
        return Qs("Résous : " + M(T2(a, b, c) + " = 0") + "." + ASK, [], M("\\Delta = " + b * b + " - " + 4 * a * c + " = " + D + " < 0") + " : aucune solution réelle (la racine d'un nombre négatif n'existe pas).",
          { ctx: "delta-negatif", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + " - " + 4 * a * c + " = " + D) + "."), GSet(M("\\Delta < 0") + " : solutions ?", [], "Aucune : " + M("\\sqrt{" + D + "}") + " n'existe pas.")],
            traps: [TS([(-b + Math.sqrt(-D)) / (2 * a), (-b - Math.sqrt(-D)) / (2 * a)], "Tu as pris " + M("\\sqrt{" + -D + "}") + " au lieu de " + M("\\sqrt{" + D + "}") + " : la racine d'un nombre négatif n'existe pas.")] }); },
    ],
    2: [
      () => { let m, n, r; do { m = R.int(2, 5); n = nz(-7, 7); r = nz(-6, 6); } while (G(m, n) !== 1 || n / m === r); const a = m, b = -(m * r + n), c = n * r, D = b * b - 4 * a * c, s = Math.sqrt(D);
        return Qs("Résous : " + M(T2(a, b, c) + " = 0") + " (valeurs exactes)." + ASK, [n / m, r], M("\\Delta = " + D) + ", " + M("\\sqrt{\\Delta} = " + s) + ", " + M("x = \\frac{" + -b + " \\pm " + s + "}{" + 2 * a + "}") + " : " + SS([n / m, r]) + ".",
          { ctx: "formule-a", guide: [GS(M("\\Delta = \\ ?"), D, M(P(b) + "^2 - 4 \\cdot " + a + " \\cdot " + P(c) + " = " + D) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), s, M(s) + "."), GSet(M("x = \\frac{" + -b + " \\pm " + s + "}{" + 2 * a + "}") + " : solutions ?", [n / m, r], SS([n / m, r]) + ".")],
            traps: [TS([(-b + s) / 2, (-b - s) / 2], "On divise par " + M("2a = " + 2 * a) + ", pas par 2."), TS([-n / m, -r], "Le numérateur commence par " + M("-b = " + -b) + ".")] }); },
      () => { const p = R.int(1, 5), q = pk([1, 2, 3, 4, 5, 7].filter((v) => G(v, p) === 1)), s = pk([1, -1]), a = p * p, b = -2 * p * q * s, c = q * q;
        return Qs("Résous : " + M(T2(a, b, c) + " = 0") + "." + ASK, [(s * q) / p], M("\\Delta = " + b * b + " - " + 4 * a * c + " = 0") + " : une seule solution, " + M("x = \\frac{" + -b + "}{" + 2 * a + "} = " + tn((s * q) / p)) + ".",
          { ctx: "delta-nul", guide: [GS(M("\\Delta = \\ ?"), 0, M(b * b + " - " + 4 * a * c + " = 0") + "."), GSet(M("\\Delta = 0") + " : " + M("x = \\frac{-b}{2a}") + ". Solution ?", [(s * q) / p], M("x = " + tn((s * q) / p)) + ".")],
            traps: [TS([(-s * q) / p, (s * q) / p], M("\\Delta = 0") + " : une seule solution, " + M("\\frac{-b}{2a}") + "."), TS([(-s * q) / p], "Tu as oublié le signe « − » de la formule " + M("\\frac{-b}{2a}") + ".")] }); },
      () => { let m, n, r; do { m = R.int(2, 4); n = nz(-7, 7); r = nz(-5, 5); } while (G(m, n) !== 1 || n / m === r); const B = m * r + n, C = n * r;
        return Qs("Résous : " + M(m + "x^2" + sgn(C) + " = " + L(B, 0)) + " (valeurs exactes)." + ASK, [n / m, r], "On ramène à 0 : " + M(T2(m, -B, C) + " = 0") + " ; " + M("\\Delta = " + (B * B - 4 * m * C)) + " : " + SS([n / m, r]) + ".",
          { ctx: "ramener", guide: [GS("Ramène à " + M("ax^2 + bx + c = 0") + " : " + M("b = \\ ?"), -B, M("b = " + -B) + " (on soustrait " + M(L(B, 0)) + ")."), GS(M("\\Delta = \\ ?"), B * B - 4 * m * C, M(B * B + sgn(-4 * m * C) + " = " + (B * B - 4 * m * C)) + "."), GSet("Solutions ?", [n / m, r], SS([n / m, r]) + ".")],
            traps: [TS([-n / m, -r], "Tu as oublié de changer le signe : en ramenant tout du même côté (« … = 0 »), le terme qui change de côté change de signe.")] }); },
    ],
    3: [
      () => { const p = nz(-6, 6), m = pk([2, 3, 5, 6, 7, 8, 12]), b = -2 * p, c = p * p - m, D = 4 * m, [k, rr] = sq(m);
        return Qs("Résous : " + M(T2(1, b, c) + " = 0") + " (valeurs exactes, avec √)." + ASK, [p - Math.sqrt(m), p + Math.sqrt(m)], M("\\Delta = " + D) + ", " + M("\\sqrt{\\Delta} = " + rt(D)) + ", " + M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{2} = " + (p ? p + " \\pm " : "\\pm ") + rt(m)) + ".",
          { ctx: "racines", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + sgn(-4 * c) + " = " + D) + "."), GSR(M("\\sqrt{\\Delta} = \\ ?") + " (forme simplifiée)", Math.sqrt(D), M("\\sqrt{" + D + "} = " + rt(D)) + "."), GSet("Solutions ?", [p - Math.sqrt(m), p + Math.sqrt(m)], M("x = " + (p ? p + " \\pm " : "\\pm ") + rt(m)) + ".")],
            traps: [TS([p - m, p + m], "Il manque la racine carrée : " + M("\\pm " + rt(m)) + ".")] }); },
      () => { const b = 2 * nz(-7, 7), v = pk(["c", "k", "m"]);
        return Qv("Pour quelle valeur de " + M(v) + " l'équation " + M("x^2" + sgn(b) + "x + " + v + " = 0") + " a-t-elle une seule solution ?", (b * b) / 4, "Une seule solution quand " + M("\\Delta = 0") + " : " + M(b * b + " - 4" + v + " = 0") + ", donc " + M(v + " = " + (b * b) / 4) + ". Alors " + M("x^2" + sgn(b) + "x + " + (b * b) / 4 + " = (x" + sgn(b / 2) + ")^2") + ".",
          { ctx: "parametre", guide: [GS("Une seule solution " + M("\\iff \\Delta = 0") + ". Que vaut " + M("b^2") + " ?", b * b, M(P(b) + "^2 = " + b * b) + "."), GS(M(b * b + " - 4" + v + " = 0 \\iff " + v + " = \\ ?"), (b * b) / 4, M(v + " = " + (b * b) / 4) + ".")],
            traps: [TV((b * b) / 2, M("\\Delta = b^2 - 4" + v) + " : on divise par 4."), TV(Math.abs(b) / 2, "Tu as pris la moitié de b : une seule solution, c'est " + M("\\Delta = 0") + " ; écris cette équation avec " + M(v) + ".")] }); },
      () => { let a, b, c, D; for (let t = 0; t < 80; t++) { a = pk([2, 3]); b = nz(-6, 6); c = nz(-5, 5); D = b * b - 4 * a * c; if (D > 0 && sq(D)[1] !== 1) break; D = 0; }
        if (!D) return DIS[3][0]();
        const x1 = (-b - Math.sqrt(D)) / (2 * a), x2 = (-b + Math.sqrt(D)) / (2 * a);
        return Qs("Résous : " + M(T2(a, b, c) + " = 0") + " (valeurs exactes, avec √)." + ASK, [x1, x2], M("\\Delta = " + D) + " : " + M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{" + 2 * a + "}") + ".",
          { ctx: "racines-a", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + sgn(-4 * a * c) + " = " + D) + "."), GSet(M("x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}") + " : solutions ?", [x1, x2], M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{" + 2 * a + "}") + ".")],
            traps: [TS([(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2], "On divise par " + M("2a = " + 2 * a) + "."), TS([(b - Math.sqrt(D)) / (2 * a), (b + Math.sqrt(D)) / (2 * a)], "Le numérateur commence par " + M("-b = " + -b) + ".")] }); },
      () => { let r1, r2; do { r1 = nz(-9, 9); r2 = nz(-9, 9); } while (r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2;
        return Qv("L'équation " + M(T2(1, -S, Pp) + " = 0") + " a la solution " + M("x = " + r1) + ". Trouve l'autre sans calculer " + M("\\Delta") + ".", r2, "La somme des solutions vaut " + M("-\\frac{b}{a} = " + S) + " : l'autre est " + M(S + " - " + P(r1) + " = " + r2) + " (et le produit " + M(P(r1) + " \\cdot " + P(r2) + " = " + Pp) + " vaut bien " + M("\\frac{c}{a}") + ").",
          { ctx: "viete", guide: [GS("Somme des solutions " + M("-\\frac{b}{a} = \\ ?"), S, M(S) + "."), GS("L'autre solution ?", r2, M(S + " - " + P(r1) + " = " + r2) + ".")],
            traps: [TV(-S - r1, "La somme vaut " + M("-\\frac{b}{a} = " + S) + ", attention au signe de " + M("b") + "."), TV(S + r1, "On soustrait la solution connue de la somme.")] }); },
    ],
  };

  // ===================== probeq2 : problèmes du 2e degré =====================
  const JARDINS = []; for (let Lg = 10; Lg <= 40; Lg++) for (let l = 6; l < Lg; l++) for (let x = 1; x < l; x++) if (2 * (Lg - x) * (l - x) === Lg * l && x <= l / 2) JARDINS.push([Lg, l, x]);
  const VELOS = []; for (let v = 10; v <= 30; v++) for (const k of [2, 3, 4, 5, 6]) for (let D = 10; D <= 120; D += 2) { const t = D / v - D / (v + k); if (Math.abs(t * 4 - Math.round(t * 4)) < 1e-9 && t > 0 && Number.isInteger(D / v * 4)) VELOS.push([v, k, D, Math.round(t * 4) / 4]); }
  const PRQ2 = {
    1: [
      () => { const n = R.int(5, 20), Pr = n * (n + 1);
        return Qv("Le produit de deux nombres entiers positifs consécutifs vaut " + M(Pr) + ". Quel est le plus petit ?", n, M("n(n + 1) = " + Pr) + ", soit " + M("n^2 + n - " + Pr + " = 0") + " ; " + M("\\Delta = " + (1 + 4 * Pr) + " = " + (2 * n + 1) + "^2") + ", " + M("n = " + n) + " ou " + M("n = " + -(n + 1)) + " (refusé : négatif).",
          { ctx: "consecutifs", guide: [GS("Écris " + M("n^2 + n - " + Pr + " = 0") + ". " + M("\\Delta = \\ ?"), 1 + 4 * Pr, M("1 + 4 \\cdot " + Pr + " = " + (1 + 4 * Pr)) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), 2 * n + 1, M(2 * n + 1) + "."), GS("Solution positive " + M("n = \\ ?"), n, M("\\frac{-1 + " + (2 * n + 1) + "}{2} = " + n) + " ; l'autre, " + M(-(n + 1)) + ", ne convient pas.")],
            traps: [TV(-(n + 1), "L'énoncé demande des nombres positifs : on écarte la solution négative."), TV(Pr / 2, "On cherche deux nombres consécutifs dont le <b>produit</b> vaut " + Pr + ".")] }); },
      /* 29.11 (lot B) : « La longueur d'rectangle », « d'potager » (slice) ; potager en m, étiquette au lieu d'affiche (3 cm sur 5 cm) */
      () => { const l = R.int(3, 12), d = R.int(2, 7), A = l * (l + d), [obj, u] = pk([["d'un rectangle", "cm"], ["d'un potager rectangulaire", "m"], ["d'une étiquette rectangulaire", "cm"]]);
        return Qv("La longueur " + obj + " dépasse sa largeur de " + d + " " + u + ". Son aire vaut " + A + " " + u + "². Quelle est sa largeur (en " + u + ") ?", l, M("x(x + " + d + ") = " + A) + ", soit " + M("x^2 + " + d + "x - " + A + " = 0") + " ; " + M("\\Delta = " + (d * d + 4 * A)) + ", " + M("x = " + l) + " (l'autre solution, " + M(-(l + d)) + ", est négative).",
          { ctx: "rectangle", guide: [GS("Équation " + M("x^2 + " + d + "x - " + A + " = 0") + " : " + M("\\Delta = \\ ?"), d * d + 4 * A, M(d * d + " + " + 4 * A + " = " + (d * d + 4 * A)) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), 2 * l + d, M(2 * l + d) + "."), GS("Largeur ?", l, M("\\frac{-" + d + " + " + (2 * l + d) + "}{2} = " + l) + " " + u + ".")],
            traps: [TV(-(l + d), "Une largeur est positive : on écarte cette solution."), TV(l + d, "C'est la longueur : on demande la largeur.")] }); },
      () => { const k = R.int(1, 5), x = R.int(3, 15), A = 2 * k * x + k * k;
        return Qv("Si l'on augmente de " + k + " cm le côté d'un carré, son aire augmente de " + A + " cm². Quel est le côté du carré (en cm) ?", x, M("(x + " + k + ")^2 - x^2 = " + A) + ", soit " + M(2 * k + "x + " + k * k + " = " + A) + " : les " + M("x^2") + " s'éliminent, " + M("x = " + x) + " cm.",
          { ctx: "carre-agrandi", guide: [GS("Développe " + M("(x + " + k + ")^2 - x^2") + " : coefficient de " + M("x") + " ?", 2 * k, M(2 * k + "x + " + k * k) + " : l'équation est du 1er degré !"), GS(M("x = \\ ?"), x, M(2 * k + "x = " + (A - k * k)) + ", " + M("x = " + x) + ".")],
            traps: [TV(Math.sqrt(A) - k, "L'augmentation n'est pas un carré : " + M("(x + " + k + ")^2 - x^2 = " + 2 * k + "x + " + k * k) + "."), TV((A - k * k) / k, "Le double produit vaut " + M(2 * k + "x") + ".")] }); },
      () => { let b, n0, c, a; do { b = R.int(2, 5); n0 = R.int(b + 2, 12); c = R.int(1, 9); a = n0 * (n0 - b) - b - c; } while (a <= 0);
        return Qv("Trouve un nombre entier positif " + M("n") + " tel que son carré diminué de " + a + " soit égal à " + b + " fois le nombre suivant, augmenté de " + c + ".", n0, M("n^2 - " + a + " = " + b + "(n + 1) + " + c) + ", soit " + M("n^2 - " + b + "n - " + (a + b + c) + " = 0") + " : " + M("n = " + n0) + " ou " + M("n = " + (b - n0)) + " (négatif, refusé).",
          { ctx: "nombres", guide: [GS("Ramène à " + M("n^2 - " + b + "n - c = 0") + " : " + M("c = \\ ?"), a + b + c, M(a + " + " + b + " + " + c + " = " + (a + b + c)) + "."), GS("Solution positive ?", n0, M("(n - " + n0 + ")(n + " + (n0 - b) + ") = 0") + " : " + M("n = " + n0) + ".")],
            traps: [TV(b - n0, "On cherche un entier <b>positif</b>."), TV(Math.sqrt(a + c), "Le nombre suivant est " + M("n + 1") + " : " + M(b + "(n + 1)") + ".")] }); },
    ],
    2: [
      () => { const w = pk([10, 12, 15, 18, 20]), h = pk([8, 10, 12, 15]), x = R.int(1, 5), A = (w + 2 * x) * (h + 2 * x), c = w * h - A;
        return Qv("Une photo de " + w + " cm sur " + h + " cm est entourée d'un cadre de largeur constante " + M("x") + ". L'ensemble (photo et cadre) a une aire de " + A + " cm². Quelle est la largeur du cadre (en cm) ?", x,
          M("(" + w + " + 2x)(" + h + " + 2x) = " + A) + ", soit " + M("4x^2 + " + 2 * (w + h) + "x " + sgn(c).trim() + " = 0") + " : " + M("x = " + x) + " cm (l'autre solution est négative).",
          { ctx: "cadre", guide: [GS("Dimensions extérieures : " + M("(" + w + " + 2x)") + " sur " + M("(" + h + " + 2x)") + ". Développe : coefficient de " + M("x") + " ?", 2 * (w + h), M("2 \\cdot " + w + " + 2 \\cdot " + h + " = " + 2 * (w + h)) + " (avec " + M("4x^2") + ")."), GS("Ramène à 0 : terme constant ?", c, M(w * h + " - " + A + " = " + c) + "."), GS("Largeur positive du cadre ?", x, M("x = " + x) + " cm.")],
            traps: [TV(-(w + h) / 2 - x, "Une largeur est positive : on écarte cette solution."), TV((A - w * h) / (2 * (w + h)), "N'oublie pas le terme " + M("4x^2") + " (les quatre coins).")] }); },
      () => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [20, 21, 29], [7, 24, 25], [12, 16, 20]]), d = b - a;
        return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + c + " cm et l'un des côtés de l'angle droit dépasse l'autre de " + d + " cm. Combien mesure le plus petit côté (en cm) ?", a, M("x^2 + (x + " + d + ")^2 = " + c * c) + ", soit " + M("2x^2 + " + 2 * d + "x - " + (c * c - d * d) + " = 0") + ", ou " + M("x^2 + " + d + "x - " + (c * c - d * d) / 2 + " = 0") + " : " + M("x = " + a) + " cm (l'autre solution, " + M(-b) + ", est négative : refusée, une longueur est positive).",
          { ctx: "pythagore", guide: [GS("Pythagore : " + M("x^2 + (x + " + d + ")^2 = " + c * c) + ". Divise par 2 après avoir ramené à 0 : terme constant ?", -(c * c - d * d) / 2, M("x^2 + " + d + "x - " + (c * c - d * d) / 2 + " = 0") + "."), GS("Solution positive ?", a, M("x = " + a) + " cm (l'autre côté : " + b + " cm).")],
            traps: [TV(b, "C'est le plus grand côté de l'angle droit."), TV(-b, "Une longueur est positive.")] }); },
      () => { let p, q; do { p = R.int(2, 15); q = R.int(2, 15); } while (p === q); const S = p + q, Pr = p * q;
        return Qv("Deux nombres positifs ont pour somme " + S + " et pour produit " + Pr + ". Quel est le plus grand ?", Math.max(p, q), M("x(" + S + " - x) = " + Pr) + ", soit " + M("x^2 - " + S + "x + " + Pr + " = 0") + " : " + M("x = " + Math.min(p, q)) + " ou " + M("x = " + Math.max(p, q)) + ". Les deux nombres sont " + Math.min(p, q) + " et " + Math.max(p, q) + ".",
          { ctx: "somme-produit", guide: [GS("Équation " + M("x^2 - " + S + "x + " + Pr + " = 0") + " : " + M("\\Delta = \\ ?"), S * S - 4 * Pr, M(S * S + " - " + 4 * Pr + " = " + (S * S - 4 * Pr)) + "."), GS("Le plus grand nombre ?", Math.max(p, q), M("\\frac{" + S + " + " + Math.abs(p - q) + "}{2} = " + Math.max(p, q)) + ".")],
            traps: [TV(Math.min(p, q), "C'est le plus petit des deux."), TV(S / 2, "Les deux nombres ne sont pas égaux.")] }); },
      () => { const T = R.int(2, 6), k = R.int(1, T - 1), v = 5 * k, h0 = 5 * T * (T - k);
        return Qv("Depuis le haut d'une falaise de " + h0 + " m, on lance une pierre vers le haut. Sa hauteur au-dessus de la mer est " + M("h(t) = -5t^2 + " + v + "t + " + h0) + " (en m, " + M("t") + " en s). Au bout de combien de secondes touche-t-elle l'eau ?", T,
          M("-5t^2 + " + v + "t + " + h0 + " = 0") + " ; on divise par " + M("-5") + " : " + M("t^2 - " + k + "t - " + T * (T - k) + " = 0") + ", " + M("(t - " + T + ")(t + " + (T - k) + ") = 0") + " : " + M("t = " + T) + " s (l'autre est négative).",
          { ctx: "balle", guide: [GS("Divise par " + M("-5") + " : " + M("t^2 - " + k + "t - \\ ? = 0") + ". Le nombre ?", T * (T - k), M(h0 + " : 5 = " + T * (T - k)) + "."), GS("Solution positive ?", T, M("t = " + T) + " s.")],
            traps: [TV(-(T - k), "Un temps négatif n'a pas de sens ici."), TV(Math.sqrt(h0 / 5), "Le lancer vers le haut compte : il y a un terme en " + M("t") + ".")] }); },
    ],
    3: [
      () => { const [Lg, l, x] = pk(JARDINS), c = Lg * l / 2;
        return Qv("Un jardin rectangulaire de " + Lg + " m sur " + l + " m est traversé par deux allées perpendiculaires de même largeur " + M("x") + " (une dans chaque sens). Le reste est du gazon. Quelle largeur faut-il aux allées pour que les allées et le gazon aient la même aire ?", x,
          "Le gazon forme un rectangle de " + M("(" + Lg + " - x)") + " sur " + M("(" + l + " - x)") + " ; il doit valoir la moitié du jardin, " + c + " m² : " + M("x^2 - " + (Lg + l) + "x + " + (Lg * l - c) + " = 0") + ", " + M("x = " + x) + " m (l'autre solution, " + (Lg + l - x) + " m, dépasse la largeur du jardin).",
          { ctx: "jardin", fig: GF.allees(Lg, l, { L: Lg + " m", l: l + " m", x: "x" }), guide: [GS("Aire que doit avoir le gazon (m²) ?", c, "La moitié de " + M(Lg + " \\cdot " + l) + " : " + M(c) + "."), GS(M("(" + Lg + " - x)(" + l + " - x) = " + c) + " : ramène à " + M("x^2 - " + (Lg + l) + "x + k = 0") + ". " + M("k = \\ ?"), Lg * l - c, M(Lg * l + " - " + c + " = " + (Lg * l - c)) + "."), GS("Largeur des allées ?", x, M("x = " + x) + " m.")],
            traps: [TV(Lg + l - x, "Une allée de " + (Lg + l - x) + " m serait plus large que le jardin : on écarte cette solution.")] }); },
      () => { const c = pk([2, 3, 4, 5]), k = R.int(3, 12), V = c * k * k, s = k + 2 * c;
        return Qv("Dans une plaque carrée, on découpe un carré de " + c + " cm de côté à chaque coin, puis on plie les bords pour faire une boîte sans couvercle de " + V + " cm³. Quel est le côté de la plaque (en cm) ?", s,
          "Le fond est un carré de côté " + M("s - " + 2 * c) + " et la hauteur vaut " + c + " : " + M(c + "(s - " + 2 * c + ")^2 = " + V) + ", donc " + M("(s - " + 2 * c + ")^2 = " + k * k) + ", " + M("s - " + 2 * c + " = " + k) + " (et non " + M(-k) + " : une longueur est positive) et " + M("s = " + s) + " cm.",
          { ctx: "boite", guide: [GS("Que vaut " + M("(s - " + 2 * c + ")^2") + " ?", k * k, M(V + " : " + c + " = " + k * k) + "."), GS("Côté du fond " + M("s - " + 2 * c) + " ?", k, M(k) + " (une longueur est positive)."), GS("Côté de la plaque ?", s, M(k + " + " + 2 * c + " = " + s) + " cm.")],
            traps: [TV(k, "C'est le côté du fond : on a découpé " + c + " cm de chaque côté."), TV(k + c, "On découpe un carré à <b>chaque</b> coin : " + 2 * c + " cm en tout sur chaque côté.")] }); },
      () => { const [p, q] = pk([[3, 1], [2, 1], [3, 2], [4, 3], [5, 2], [5, 3], [4, 1]]), S = (p * p + q * q) / (p * q);
        return Qv("Un nombre positif augmenté de son inverse vaut " + M(frac(p * p + q * q, p * q)) + ". Quel est ce nombre, s'il est plus grand que 1 ?", p / q,
          M("x + \\frac{1}{x} = " + frac(p * p + q * q, p * q)) + " ; on multiplie par " + M(p * q + "x") + " : " + M(p * q + "x^2 - " + (p * p + q * q) + "x + " + p * q + " = 0") + ", " + M("x = " + frac(p, q)) + " ou " + M("x = " + frac(q, p)) + ".",
          { ctx: "inverse", guide: [GS("Multiplie par " + M(p * q + "x") + " : " + M(p * q + "x^2 - b x + " + p * q + " = 0") + ". " + M("b = \\ ?"), p * p + q * q, M(p * p + q * q) + "."), GS("Solution plus grande que 1 ?", p / q, M(frac(p, q)) + " (l'autre, " + M(frac(q, p)) + ", est son inverse).")],
            traps: [TV(q / p, "C'est la solution plus petite que 1 (l'inverse de l'autre)."), TV(S, "C'est la somme donnée : on cherche le nombre.")] }); },
      () => { if (!VELOS.length) return PRQ2[3][0](); const [v, k, D, t] = pk(VELOS);
        return Qv("Une cycliste parcourt " + D + " km. Si elle roulait " + k + " km/h plus vite, elle mettrait " + decTxt(t) + " h de moins. Quelle est sa vitesse (en km/h) ?", v,
          M("\\frac{" + D + "}{v} - \\frac{" + D + "}{v + " + k + "} = " + dec(t)) + " ; on multiplie par " + M("v(v + " + k + ")") + " : " + M(D * k + " = " + dec(t) + "v(v + " + k + ")") + ", donc " + M("v^2 + " + k + "v - " + (D * k) / t + " = 0") + " et " + M("v = " + v) + " km/h (l'autre solution, " + M(-(v + k)) + ", est négative : refusée).",
          { ctx: "velo", guide: [GS("Multiplie par " + M("v(v + " + k + ")") + " et divise par " + M(dec(t)) + " : " + M("v^2 + " + k + "v - c = 0") + ". " + M("c = \\ ?"), (D * k) / t, M(D + " \\cdot " + k + " : " + dec(t) + " = " + (D * k) / t) + "."), GS("Vitesse positive ?", v, M("v = " + v) + " km/h.")],
            traps: [TV(-(v + k), "Une vitesse est positive ici."), TV(v + k, "C'est la vitesse plus rapide ; on demande sa vitesse réelle.")] }); },
    ],
  };

  /* ===================== 29.11 (lot B, « Équations 2 de 11e prêt pour le test ») =====================
     Règle de l'enseignant (factor, 29.11) : les niveaux règlent la DIFFICULTÉ ; chaque niveau mélange les techniques.
     Avant : eq2 niveau 1 = produits seuls ; eq2disc : paramètre au niveau 3 seulement ; probeq2 : 4 formes par niveau.
     Formes modelées sur les MER 11e (FA316–FA333 : x² = a, produit nul, « trouve une équation dont les solutions
     sont… », formule de Viète, forme non canonique, méthodes à choix ; FA321, FA325–FA330 : problèmes), modelées et non
     recopiées. Communes à la 11e et à la 1re Collège (au Collège, le niveau 1 tire le niveau 2 : UPC). Techniques
     (grille « Je sais… », test complet) : TECH, en fin de fichier (morceau de 11e). */
  const SHUF = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // eq2, niveau 1 : carré nul, écrire une équation de solutions données (MER FA318)
  EPN[1].push(
    () => { const a = nz(-9, 9), v = pk(["x", "t", "y"]);
      return Qs("Résous : " + M("(" + xm(a, v) + ")^2 = 0") + "." + ASK, [a], M("(" + xm(a, v) + ")^2 = (" + xm(a, v) + ")(" + xm(a, v) + ")") + " : les deux facteurs sont égaux, ils s'annulent pour la même valeur. Une seule solution : " + SS([a]) + ".",
        { ctx: "carre-nul1", guide: [GS("Le carré est nul quand " + M(xm(a, v) + " = 0") + ", soit " + M(v + " = \\ ?"), a, M(v + " = " + a) + "."), GSet("Toutes les solutions ?", [a], SS([a]) + " : une seule.")],
          traps: [TS([-a, a], "Un carré est nul seulement si ce qui est au carré est nul : " + M(xm(a, v) + " = 0") + ", une seule solution."), TS([-a], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
    () => { let r1, r2; do { r1 = nz(-9, 9); r2 = -R.int(1, 9); } while (r1 === r2 || r1 === -r2);
      return Object.assign(Qv("On veut une équation produit nul dont les solutions sont " + M(r1) + " et " + M(r2) + ". Complète : " + M("(" + xm(r1) + ")(x + c) = 0") + ". Que vaut " + M("c") + " ?", -r2,
        "Le facteur " + M("x + c") + " doit s'annuler pour " + M("x = " + r2) + " : " + M(r2 + " + c = 0") + ", donc " + M("c = " + -r2) + ". L'équation " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " a bien pour solutions " + M(r1) + " et " + M(r2) + ".",
        { ctx: "construire1", guide: [GS("Le facteur " + M("x + c") + " doit valoir 0 pour " + M("x = " + r2) + " : " + M(r2 + " + c = 0") + ", donc " + M("c = \\ ?"), -r2, M("c = " + -r2) + ".")],
          traps: [TV(r2, "Avec cette valeur de " + M("c") + ", le facteur s'annule pour l'opposé du nombre voulu : attention au signe.")] }), { shownOk: true /* c = l'opposé d'une donnée, par nature */ }); },
  );
  // eq2, niveau 2 : écrire l'équation développée (FA318), ramener à 0 avant le produit nul
  EPN[2].push(
    () => { let r1, r2; do { r1 = nz(-7, 7); r2 = nz(-7, 7); } while (r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2, X = (s, p) => "x^2" + (s < 0 ? "+" : "-") + Math.abs(s) + "*x" + (p < 0 ? "-" : "+") + Math.abs(p), ex = X(S, Pp);
      const q = Qx("Trouve une équation de la forme " + M("x^2 + bx + c = 0") + " dont les solutions sont " + M(r1) + " et " + M(r2) + ". Écris son membre de gauche, développé et réduit.", ex,
        "Le produit " + M("(" + xm(r1) + ")(" + xm(r2) + ")") + " s'annule exactement pour " + M(r1) + " et " + M(r2) + ". Développé : " + M(T2(1, -S, Pp)) + ". L'équation : " + M(T2(1, -S, Pp) + " = 0") + ".",
        { ctx: "construire-eq", guide: [{ ask: "Écris d'abord un produit qui s'annule pour " + M(r1) + " et pour " + M(r2) + " :", spec: { kind: "expr", expr: "(x" + (r1 < 0 ? "+" : "-") + Math.abs(r1) + ")*(x" + (r2 < 0 ? "+" : "-") + Math.abs(r2) + ")", form: "product" }, sol: M("(" + xm(r1) + ")(" + xm(r2) + ")") + "." }, GX("Développe et réduis :", ex, M(T2(1, -S, Pp)) + ".")],
          traps: [TX(X(-S, Pp), "Ce trinôme a pour solutions " + M(-r1) + " et " + M(-r2) + " : pour la solution " + M(r1) + ", le facteur est " + M(xm(r1)) + ".")] });
      q.spec.form = "reduced"; return q; },
    () => { let a, k; do { a = nz(-9, 9); k = nz(-9, 9); } while (k === a); const v = pk(["x", "t", "y"]), r = k - a;
      return Qs("Résous : " + M(v + "(" + L(1, a, v) + ") = " + L(k, 0, v)) + "." + ASK, [0, r], "On développe et on ramène tout à gauche : " + M(v + "^2" + sgn(a - k) + v + " = 0") + ", soit " + M(v + "(" + L(1, a - k, v) + ") = 0") + " : " + SS([0, r]) + ".",
        { ctx: "ramener-x", guide: [GS("Développe et ramène à 0 : " + M(v + "^2 + b" + v + " = 0") + ". Que vaut " + M("b") + " ?", a - k, M(a + " - " + P(k) + " = " + (a - k)) + "."), GSet("Mets " + M(v) + " en évidence et résous :", [0, r], M(v + "(" + L(1, a - k, v) + ") = 0") + " : " + SS([0, r]) + ".")],
          traps: [TS([r], "Tu as divisé par " + M(v) + " : s'il vaut 0, tu as perdu une solution. On ramène à 0 et on met en évidence."), TS([0, -a], "Ce sont les solutions de " + M(v + "(" + L(1, a, v) + ") = 0") + " ; ici, le membre de droite n'est pas 0.")] }); },
  );
  // eq2, niveau 3 : facteur commun caché, trois facteurs mêlés
  EPN[3].push(
    () => { let a, k; do { a = nz(-7, 7); k = nz(-6, 6); } while (k === a); const r = k - a;
      return Qs("Résous : " + M("(" + L(1, a) + ")^2 = " + L(k, k * a)) + "." + ASK, [-a, r], M(L(k, k * a) + " = " + k + "(" + L(1, a) + ")") + " : on ramène à 0 et on met " + M("(" + L(1, a) + ")") + " en évidence, " + M("(" + L(1, a) + ")[(" + L(1, a) + ") - " + P(k) + "] = (" + L(1, a) + ")(" + L(1, a - k) + ") = 0") + " : " + SS([-a, r]) + ".",
        { ctx: "carre-ramener", guide: [GS("Mets un nombre en évidence à droite : " + M(L(k, k * a) + " = \\ ? \\cdot (" + L(1, a) + ")") + ". Le nombre ?", k, M(k + "(" + L(1, a) + ")") + "."), GS("Ramène à 0 et mets " + M("(" + L(1, a) + ")") + " en évidence. L'autre facteur s'annule pour " + M("x") + " = ?", r, M("(" + L(1, a) + ")(" + L(1, a - k) + ") = 0") + "."), GSet("Toutes les solutions ?", [-a, r], SS([-a, r]) + ".")],
          traps: [TS([r], "Tu as divisé par " + M("(" + L(1, a) + ")") + " : il peut valoir 0, et tu as perdu une solution."), TS([-a, a - k], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
    () => { const k = R.int(2, 7), m = pk([1, 2, 4, 5, 9]);
      return Qs("Résous : " + M("x(x^2 - " + k * k + ")(x^2 + " + m + ") = 0") + "." + ASK, [-k, 0, k], "Trois facteurs : " + M("x = 0") + " ; " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " donne " + M("x = \\pm " + k) + " ; " + M("x^2 + " + m) + " vaut au moins " + m + " : il ne s'annule jamais. " + SS([-k, 0, k]) + ".",
        { ctx: "trois-mix", guide: [GS("Combien de solutions a " + M("x^2 + " + m + " = 0") + " ?", 0, "Aucune : " + M("x^2 = -" + m) + " est impossible (un carré n'est jamais négatif)."), GSet("Toutes les solutions de l'équation ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
          traps: [TS([-k, k], "Il manque une solution : le facteur " + M("x") + " peut aussi être nul."), TS([0, k], M("x^2 = " + k * k) + " a deux solutions : un nombre et son opposé."), TS([-k, 0, k, -Math.sqrt(m), Math.sqrt(m)], M("x^2 + " + m + " = 0") + " n'a pas de solution : un carré n'est jamais négatif.")] }); },
  );
  // eq2fact : identité dès le niveau 1, « quelle méthode ? » (MER FA324) au niveau 2, formes non ordonnées au niveau 3
  E2F[1].push(() => { const k = R.int(4, 12);
    return Qs("Résous en factorisant (différence de deux carrés) : " + M("x^2 - " + k * k + " = 0") + "." + ASK, [-k, k], M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : " + M("x - " + k + " = 0") + " ou " + M("x + " + k + " = 0") + ", donc " + SS([-k, k]) + ".",
      { ctx: "diffcarres1", guide: [{ ask: "Factorise " + M("x^2 - " + k * k) + " :", spec: { kind: "expr", expr: "(x-" + k + ")*(x+" + k + ")", form: "product" }, sol: M("x^2 - " + k + "^2 = (x - " + k + ")(x + " + k + ")") + "." }, GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [-k, k], SS([-k, k]) + ".")],
        traps: [TS([k], "Il manque une solution : le facteur " + M("x + " + k) + " peut aussi être nul."), TS([-k * k, k * k], "Ce sont des carrés, pas les solutions : " + M(k * k) + " est un carré parfait, factorise avec " + M("a^2 - b^2 = (a - b)(a + b)") + ".")] }); });
  E2F[2].push(() => {
    const k = R.int(3, 11), a = R.int(2, 6), b = nz(-9, 9), sa = R.int(2, 5); let r; do { r = R.int(1, 9); } while (r % sa === 0 || (sa === 4 && r % 2 === 0) || (sa === 2 && r === 1) ); let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q);
    const T = { evidence: [M(T2(a, b, 0) + " = 0"), "en mettant " + M("x") + " en évidence", "deux termes qui contiennent tous les deux " + M("x") + ", et 0 de l'autre côté : " + M("x(" + L(a, b) + ") = 0")],
      carre: [M("x^2 = " + k * k), "en prenant la racine carrée", "pas de terme en " + M("x") + " : " + M("x = \\pm " + k)],
      trinome: [M(T2(1, -(p + q), p * q) + " = 0"), "en factorisant un trinôme (somme et produit)", "trois termes : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ", " + M("(" + xm(p) + ")(" + xm(q) + ") = 0")],
      /* 16.12 (commentaire de l'auteur eq2fact-2 : « liste de propositions… on peut parler d'identité remarquable ») : 4e méthode, équations en liste */
      ident: [M(T2(sa * sa, -2 * sa * r, r * r) + " = 0"), "avec une identité remarquable", "un carré parfait : " + M(T2(sa * sa, -2 * sa * r, r * r) + " = (" + sa + "x - " + r + ")^2") + " (le coefficient de " + M("x^2") + " n'est pas 1 : somme et produit ne marche pas directement)"] };
    const order = SHUF(["evidence", "carre", "trinome", "ident"]), want = pk(order), idx = order.indexOf(want) + 1;
    const q0 = Qv("Voici quatre équations :" + order.map((w, i) => "<br>(" + (i + 1) + ") " + T[w][0]).join("") + "<br>Laquelle se résout le plus directement " + T[want][1] + " ? Donne son numéro.", idx,
      "(" + idx + ") : " + T[want][2] + ". " + order.map((w, i) => w === want ? "" : "(" + (i + 1) + ") se résout " + T[w][1] + ".").filter(Boolean).join(" "),
      { ctx: "methode", guide: [GS("Regarde la forme : deux termes avec " + M("x") + " (mise en évidence), pas de terme en " + M("x") + " (racine carrée), un carré parfait " + M("a^2 - 2ab + b^2") + " (identité remarquable) ou un autre trinôme (somme et produit). Numéro ?", idx, "(" + idx + ").")],
        traps: order.map((w, i) => w === want ? null : TV(i + 1, "L'équation (" + (i + 1) + ") se résout " + T[w][1] + " : " + T[w][2] + ".")).filter(Boolean) });
    q0.choix = 4; q0.shownOk = true; return q0; }); /* numéro ou nombre de solutions : un choix, pas une donnée recopiée */
  E2F[3].push(
    () => { let s, m, n, k; do { s = R.int(3, 12); m = R.int(2, 5); n = R.int(1, 9); k = s * s - m * n; } while (k <= 0);
      const nk = Math.sqrt(n + k);
      return Qs("Résous : " + M("\\frac{x^2 - " + k + "}{" + m + "} = " + n) + "." + ASK, [-s, s], "On multiplie par " + m + " : " + M("x^2 - " + k + " = " + m * n) + ", donc " + M("x^2 = " + s * s) + " et " + SS([-s, s]) + ".",
        { ctx: "frac-coef", guide: [GS("Chasse le dénominateur : que vaut le membre de droite ?", m * n, M("x^2 - " + k + " = " + m * n) + "."), GS("Isole " + M("x^2") + " : " + M("x^2 = \\ ?"), s * s, M(m * n + " + " + k + " = " + s * s) + "."), GSet("Solutions ?", [-s, s], SS([-s, s]) + ".")],
          traps: [TS([s], "Il manque une solution : un nombre négatif a le même carré.")].concat(Number.isInteger(nk) && nk !== s ? [TS([-nk, nk], "Multiplie d'abord les deux membres par " + m + " : " + M("x^2 - " + k + " = " + m * n) + ".")] : []) }); },
    () => { const k = pk([2, 3, 4, 5]), q = nz(-6, 6), b = 2 * k * q, c = k * q * q, v = R.rand() < 0.5;
      const eq = v ? M(L(b, 0) + " + " + c + " + " + k + "x^2 = 0") : M(k + "x^2 + " + c + " = " + L(-b, 0));
      return Qs("Résous : " + eq + "." + ASK, [-q], "On ordonne" + (v ? "" : " et on ramène à 0") + " : " + M(T2(k, b, c) + " = 0") + ", puis on met " + k + " en évidence : " + M(k + "(" + T2(1, 2 * q, q * q) + ") = " + k + "(" + L(1, q) + ")^2 = 0") + ". Une seule solution : " + SS([-q]) + ".",
        { ctx: "carre-desordre", guide: [GS("Ordonne et ramène à 0 (" + M("ax^2 + bx + c = 0") + "). Quel nombre peut-on mettre en évidence ?", k, M(k + "(" + T2(1, 2 * q, q * q) + ")") + "."), GSet("Reconnais un carré parfait et résous :", [-q], M("(" + L(1, q) + ")^2 = 0") + " : " + SS([-q]) + ".")],
          traps: [TS([-q, q], "C'est un carré parfait : " + M("(" + L(1, q) + ")^2 = 0") + " n'a qu'une solution."), TS([q], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
  );
  /* 13.12 (/contenu, vrais N3 de 11e, MUST 3) : eq2fact au N3 = une phrase à mettre en équation sans aide, puis la méthode à
     reconnaître (trinôme, A² = B²) et TOUTES les solutions ; 11e seulement (globalThis.EQ2F11N3, lu par add11 plus bas). */
  globalThis.EQ2F11N3 = [
    () => { let r1, r2; do { r1 = R.int(3, 11); r2 = -R.int(2, 9); } while (r1 + r2 < 2 || r1 === -r2); const p = r1 + r2, c = -r1 * r2;
      return Qs("Le carré d'un nombre dépasse de " + M(c) + " le produit de ce nombre par " + M(p) + ". Trouve tous les nombres possibles." + ASK, [r1, r2],
        "On note " + M("x") + " le nombre : " + M("x^2 = " + p + "x + " + c) + ", soit " + M(T2(1, -p, -c) + " = 0") + ". Deux nombres de produit " + M(-c) + " et de somme " + M(-p) + " : " + M(-r1) + " et " + M(-r2) + ", d'où " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " : " + SS([r1, r2]) + ". Contrôle : " + M(r1 + "^2 = " + r1 * r1 + " = " + p + " \\cdot " + r1 + " + " + c) + ".",
        { ctx: "nombre-trinome", guide: [GS("Plan : note " + M("x") + " le nombre et écris l'équation, ramenée à 0 sous la forme " + M("x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", -c, M("x^2 = " + p + "x + " + c) + ", soit " + M(T2(1, -p, -c) + " = 0") + "."),
          GS("Deux nombres de produit " + M(-c) + " et de somme " + M(-p) + " : le plus petit ?", Math.min(-r1, -r2), M(-r1) + " et " + M(-r2) + " : " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + "."), GSet("Tous les nombres possibles ?", [r1, r2], SS([r1, r2]) + ".")],
          traps: [TS([r1], "Il y a un deuxième nombre : la factorisation a deux facteurs, et un nombre négatif peut convenir (vérifie-le dans la phrase)."), TS([-r1, -r2], "Attention aux signes : " + M("x - a = 0") + " donne " + M("x = a") + "."), TS([c / p], "On ne peut pas « diviser » : ramène tout à 0 et factorise.")] }); },
    () => { const [m, k] = pk([[4, 3], [4, 6], [4, 9], [4, 12], [9, 4], [9, 8], [9, 12], [9, 20]]), r = Math.sqrt(m), x1 = k / (r - 1), x2 = -k / (r + 1);
      return Qs("On ajoute " + M(k) + " à un nombre. Le carré du résultat est égal à " + M(m) + " fois le carré du nombre de départ. Trouve tous les nombres de départ possibles." + ASK, [x1, x2],
        "On note " + M("x") + " le nombre : " + M("(x + " + k + ")^2 = " + m + "x^2 = (" + r + "x)^2") + ". Deux carrés égaux : " + M("x + " + k + " = " + r + "x") + " donne " + M("x = " + tn(x1)) + " ; " + M("x + " + k + " = -" + r + "x") + " donne " + M("x = " + tn(x2)) + ". " + SS([x1, x2]) + ".",
        { ctx: "carre-fois", guide: [GS("Plan : note " + M("x") + " le nombre et écris l'équation. Le membre de droite est lui aussi un carré : " + M(m + "x^2 = (\\ ?\\, x)^2") + ". Le nombre ?", r, M("(x + " + k + ")^2 = " + m + "x^2 = (" + r + "x)^2") + " : deux carrés égaux."),
          GS("Deux carrés sont égaux quand les nombres sont égaux ou opposés. Cas « égaux » : " + M("x") + " = ?", x1, M("x + " + k + " = " + r + "x") + ", " + M("x = " + tn(x1)) + "."),
          GS("Cas « opposés » : " + M("x") + " = ?", x2, M("x + " + k + " = -" + r + "x") + ", " + M("x = " + tn(x2)) + "."), GSet("Tous les nombres possibles ?", [x1, x2], SS([x1, x2]) + ".")],
          traps: [TS([x1], M("A^2 = B^2") + " donne " + M("A = B") + " OU " + M("A = -B") + " : il manque le cas négatif."), TS([x1, -x1], "Tu as pris l'opposé de la première solution : le second cas « A = −B » est une autre équation, qu'il faut résoudre."), TS([k / (m - 1)], M("(x + " + k + ")^2") + " n'est pas " + M("x^2 + " + k * k) + " : c'est une identité remarquable, ou mieux, deux carrés égaux.")] }); },
  ];
  // eq2disc : nombre de solutions dès le niveau 1, paramètre dès le niveau 2, forme non canonique (MER FA323 h) au niveau 3
  DIS[1].push(() => { const w = pk([0, 1, 2]); let a, b, c;
    if (w === 1) { const p = R.int(1, 3), t = nz(-6, 6), s = pk([1, -1]); a = s * p * p; b = 2 * s * p * t; c = s * t * t; }
    else if (w === 2) { do { a = pk([1, 2, 3, -1, -2]); b = nz(-9, 9); c = nz(-9, 9); } while (b * b - 4 * a * c <= 0); }
    else { a = pk([1, 2, 3]); b = nz(-6, 6); c = Math.floor((b * b) / (4 * a)) + R.int(1, 6); if (R.rand() < 0.3) { a = -a; b = -b; c = -c; } }
    const D = b * b - 4 * a * c, why = D > 0 ? M("\\Delta > 0") + " : deux solutions" : D === 0 ? M("\\Delta = 0") + " : une seule solution" : M("\\Delta < 0") + " : aucune solution";
    const q0 = Qv("Sans la résoudre, combien de solutions l'équation " + M(T2(a, b, c) + " = 0") + " a-t-elle (0, 1 ou 2) ?", w, M("\\Delta = " + P(b) + "^2 - 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = " + D) + " ; " + why + ".",
      { ctx: "nb-solutions", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(b * b + sgn(-4 * a * c) + " = " + D) + "."), GS("Signe de " + M("\\Delta") + " : nombre de solutions ?", w, why + ".")],
        traps: [0, 1, 2].filter((x) => x !== w).map((x) => TV(x, "Calcule le discriminant " + M("\\Delta = b^2 - 4ac") + ", puis regarde son signe (" + M("\\Delta > 0") + " → 2 solutions, " + M("\\Delta = 0") + " → 1, " + M("\\Delta < 0") + " → 0)." /* 07.12 nuit (ronde 7, n° 3) : ni « : » coupé ni réponse au 1er essai */)) });
    q0.choix = 3; q0.choix0 = true; q0.shownOk = true; /* 06.12 nuit (commentaire de l'auteur, eq2disc-1-xi : « 0 n'était pas proposé ») : touches 0, 1, 2 */ return q0; }); /* numéro ou nombre de solutions : un choix, pas une donnée recopiée */
  DIS[1].push(() => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const S = p + q, Pp = p * q, D = (p - q) ** 2, r = Math.abs(p - q);
    return Qs("Résous avec la formule : " + M("x^2 = " + L(S, -Pp)) + "." + ASK, [p, q], "On ramène à 0 : " + M(T2(1, -S, Pp) + " = 0") + " ; " + M("\\Delta = " + D + " = " + r + "^2") + ", " + M("x = \\frac{" + S + " \\pm " + r + "}{2}") + " : " + SS([p, q]) + ".",
      { ctx: "ramener1", guide: [GS("Ramène à " + M("x^2 + bx + c = 0") + " : que vaut " + M("b") + " ?", -S, M("b = " + -S) + " (le terme " + M(L(S, 0)) + " change de membre, donc de signe)."), GS(M("\\Delta = \\ ?"), D, M(P(-S) + "^2 - 4 \\cdot " + P(Pp) + " = " + D) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
        traps: [TS([-p, -q], "Tu as oublié de changer les signes : en ramenant tout du même côté (« … = 0 »), les termes qui changent de côté changent de signe.")] }); });
  DIS[2].push(() => { const t = R.int(2, 9), a = pk([1, 1, 4, 9]), p = Math.sqrt(a), v = pk(["b", "m"]), A = a > 1 ? String(a) : "";
    return Qv("Pour quelle valeur <b>positive</b> de " + M(v) + " l'équation " + M(A + "x^2 + " + v + "x + " + t * t + " = 0") + " a-t-elle une seule solution ?", 2 * p * t,
      "Une seule solution quand " + M("\\Delta = 0") + " : " + M(v + "^2 - 4 \\cdot " + a + " \\cdot " + t * t + " = 0") + ", soit " + M(v + "^2 = " + 4 * a * t * t) + " : " + M(v + " = " + 2 * p * t) + " ou " + M(v + " = -" + 2 * p * t) + ". La valeur positive est " + M(2 * p * t) + " ; alors " + M(A + "x^2 + " + 2 * p * t + "x + " + t * t + " = (" + (p > 1 ? p : "") + "x + " + t + ")^2") + ".",
      { ctx: "parametre-b", guide: [GS(M("\\Delta = " + v + "^2 - 4ac") + " : que vaut " + M("4ac") + " ?", 4 * a * t * t, M("4 \\cdot " + a + " \\cdot " + t * t + " = " + 4 * a * t * t) + "."), GS(M(v + "^2 = " + 4 * a * t * t) + " : valeur positive de " + M(v) + " ?", 2 * p * t, M("\\sqrt{" + 4 * a * t * t + "} = " + 2 * p * t) + ".")],
        traps: [TV(-2 * p * t, "Ta valeur convient aussi, mais elle est négative : on demande la valeur <b>positive</b>."), TV(4 * a * t * t, "C'est " + M(v + "^2") + " : prends encore la racine carrée."), TV(p * t, M(v + "^2 = 4ac") + " : n'oublie pas le facteur 4.")] }); });
  DIS[3].push(
    () => { let m, n, k; do { m = R.int(2, 5); n = R.int(1, 6); k = pk([1, 2]); } while (G(m, n) !== 1 || m === n || m === 2 * n); const s = pk([1, -1]), b = 2 * k * m * n * s, c = k * n * n, A = k * m * m;
      return Qv("Pour quelle valeur de " + M("a") + " l'équation " + M("ax^2" + sgn(b) + "x + " + c + " = 0") + " a-t-elle une seule solution ?", A,
        "Une seule solution quand " + M("\\Delta = 0") + " : " + M(P(b) + "^2 - 4 \\cdot a \\cdot " + c + " = " + b * b + " - " + 4 * c + "a = 0") + ", donc " + M("a = \\frac{" + b * b + "}{" + 4 * c + "} = " + A) + ".",
        { ctx: "parametre-a", guide: [GS(M("\\Delta = b^2 - 4ac") + " : que vaut " + M("b^2") + " ?", b * b, M(P(b) + "^2 = " + b * b) + "."), GS(M(b * b + " - " + 4 * c + "a = 0 \\iff a = \\ ?"), A, M("a = " + A) + ".")],
          traps: [TV(b * b / c, "N'oublie pas le facteur 4 de " + M("4ac") + "."), TV(b * b / 4, "Le coefficient " + M("c = " + c) + " compte aussi : " + M("4ac = " + 4 * c + "a") + ".")] }); },
    () => { let a, n, r1, p, q, K, ok = false;
      for (let t = 0; t < 100 && !ok; t++) { a = R.int(2, 5); n = nz(-9, 9); r1 = nz(-6, 6); p = nz(-6, 6); q = -n - a * (r1 + p); K = p * q - r1 * n; ok = G(a, n) === 1 && q !== 0 && K !== 0 && Math.abs(K) <= 120 && -p !== r1 && G(a, Math.abs(q)) !== a; }
      if (!ok) return DIS[3][0]();
      const B = q + a * p, C = r1 * n, D = B * B - 4 * a * C, s = Math.sqrt(D);
      return Qs("Résous : " + M("(" + L(1, p) + ")(" + L(a, q) + ") = " + K) + " (valeurs exactes)." + ASK, [r1, n / a], "Le produit ne vaut pas 0 : on développe et on ramène à 0, " + M(T2(a, B, C) + " = 0") + ". " + M("\\Delta = " + D + " = " + s + "^2") + ", " + M("x = \\frac{" + -B + " \\pm " + s + "}{" + 2 * a + "}") + " : " + SS([r1, n / a]) + ".",
        { ctx: "developper", guide: [GS("Développe et ramène à 0 : " + M(a + "x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", C, M(p * q + " - " + P(K) + " = " + C) + "."), GS(M("\\Delta = \\ ?"), D, M(P(B) + "^2 - 4 \\cdot " + a + " \\cdot " + P(C) + " = " + D) + "."), GSet("Solutions ?", [r1, n / a], SS([r1, n / a]) + ".")],
          traps: [TS([-p, -q / a], "Ce sont les solutions de " + M("(" + L(1, p) + ")(" + L(a, q) + ") = 0") + " ; ici le produit vaut " + K + " : on développe et on ramène à 0.")] }); },
  );
  // probeq2 : contextes variés, réalistes ; la solution écartée est toujours expliquée (MER FA321, FA325, FA326, FA330)
  const CARS = []; for (let n = 12; n <= 30; n++) for (const k of [2, 3, 4, 5]) for (const d of [2, 3, 4, 5, 6, 8, 10]) { const T = (d * n * (n - k)) / k; if (Number.isInteger(T) && T >= 300 && T <= 1500 && T % 10 === 0 && Number.isInteger(T / n) && Number.isInteger(T / (n - k))) CARS.push([n, k, d, T]); }
  const FEM = { Léa: 1, Inès: 1, Mia: 1, Lina: 1 };
  const thP = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'"), thT = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); // milliers : 1'500 (texte), 1\text{'}500 (formule)
  PRQ2[1].push(
    () => { const w = pk(WHO), m = pk([2, 3, 4, 5]); let k; do k = R.int(1, 15); while (k === m); const r = k / m, ex = Number.isInteger(r) ? "" : " (valeurs exactes)";
      return Qs(w + " pense à un nombre. Le carré de ce nombre, multiplié par " + m + ", donne " + (k === 1 ? "le nombre de départ" : k + " fois le nombre de départ") + ". Quels nombres " + w + " a-t-" + (FEM[w] ? "elle" : "il") + " pu choisir ?" + ex + ASK, [0, r],
        M(m + "x^2 = " + (k === 1 ? "" : k) + "x") + ", soit " + M(m + "x^2 - " + (k === 1 ? "" : k) + "x = 0") + " et " + M("x(" + m + "x - " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + tn(r)) + ". Les deux conviennent (pour 0 : " + M(m + " \\cdot 0^2 = 0 = " + k + " \\cdot 0") + ").",
        { ctx: "pense-nombre", guide: [GS("Équation " + M(m + "x^2 = " + (k === 1 ? "" : k) + "x") + ". Ramène à 0 et mets " + M("x") + " en évidence : " + M("x(" + m + "x - \\ ?) = 0") + ". Le nombre ?", k, M("x(" + m + "x - " + k + ") = 0") + "."), GSet("Solutions ?", [0, r], M("x = 0") + " ou " + M("x = " + tn(r)) + " : les deux conviennent.")],
          traps: [TS([r], "0 convient aussi : " + M(m + " \\cdot 0^2 = 0") + " et " + M(k + " \\cdot 0 = 0") + ". Tu as divisé par " + M("x") + ", qui peut valoir 0."), TS([0, m / k], "Isole " + M("x") + " dans " + M(m + "x = " + k) + " : on divise par " + M(m) + ", pas par " + M(k) + ".")] }); },
    () => { const [suj, dex, bord, b] = pk([["Une terrasse carrée est entourée", "de la terrasse", "une plate-bande", 1], ["Un bassin carré est entouré", "du bassin", "une allée", 2], ["Une pelouse carrée est entourée", "de la pelouse", "un chemin", 1], ["Une piscine carrée est entourée", "de la piscine", "une plage dallée", 2]]);
      const x = R.int(3, 12), s = x + 2 * b, T = s * s;
      return Qv(suj + " d'" + bord + " de " + b + " m de large. Avec " + (bord.startsWith("une") ? "elle" : "lui") + ", l'ensemble forme un carré de " + T + " m². Quel est le côté " + dex + " (en m) ?", x,
        "Le grand carré a pour côté " + M("x + " + 2 * b) + " (" + b + " m de chaque côté) : " + M("(x + " + 2 * b + ")^2 = " + T) + ", donc " + M("x + " + 2 * b + " = " + s) + " ou " + M("x + " + 2 * b + " = -" + s) + ". " + M("x = " + x) + " m ; l'autre solution, " + M("x = " + (-s - 2 * b)) + ", est négative : refusée (une longueur est positive).",
        { ctx: "bordure", guide: [GS("Côté du grand carré (avec la bordure) : " + M("\\sqrt{" + T + "} = \\ ?"), s, M(s) + " m (on garde la racine positive)."), GS("Côté " + dex + " : on enlève la bordure des deux côtés. " + M("x = \\ ?"), x, M(s + " - 2 \\cdot " + b + " = " + x) + " m.")],
          traps: [TV(s - b, "La bordure est des <b>deux</b> côtés : on enlève " + M("2 \\cdot " + b) + " m."), TV(s, "C'est le côté du grand carré, bordure comprise."), TV(-s - 2 * b, "Une longueur est positive : on écarte cette solution.")] }); },
    () => { const [lieu, h, ou] = pk([["d'un pont", 20, "l'eau"], ["d'un pont", 45, "l'eau"], ["du haut d'une falaise", 80, "la mer"], ["du haut d'une falaise", 125, "le sol"], ["du haut d'un barrage", 180, "le fond de la vallée"]]), t = Math.sqrt(h / 5);
      return Qv("On lâche un caillou " + lieu + " de " + h + " m de haut. On néglige la résistance de l'air : après " + M("t") + " secondes, il a parcouru " + M("d = 5t^2") + " mètres. Au bout de combien de secondes atteint-il " + ou + " ?", t,
        M("5t^2 = " + h) + ", donc " + M("t^2 = " + h / 5) + " et " + M("t = " + t) + " ou " + M("t = -" + t) + ". Un temps négatif (avant le lâcher) n'a pas de sens ici : " + M("t = " + t) + " s.",
        { ctx: "chute", guide: [GS(M("5t^2 = " + h) + " : " + M("t^2 = \\ ?"), h / 5, M(h + " \\div 5 = " + h / 5) + "."), GS("Temps positif " + M("t") + " (s) ?", t, M("\\sqrt{" + h / 5 + "} = " + t) + " s ; " + M("-" + t) + " est écarté.")],
          traps: [TV(h / 5, "C'est " + M("t^2") + " : prends la racine carrée."), TV(h / 10, "La distance n'est pas proportionnelle au temps : " + M("d = 5t^2") + "."), TV(-t, "Un temps négatif n'a pas de sens ici.")] }); },
  );
  PRQ2[2].push(
    () => { const n = R.int(8, 28), N = n * (n - 1), [txt, qui, tot] = pk([["Dans une classe, chaque élève envoie une carte de vœux à chacun des autres", "élèves", "cartes ont été envoyées"], ["Dans un club de sport, chaque membre envoie un message de bonne année à chacun des autres", "membres", "messages ont été envoyés"], ["Dans un tournoi d'échecs, chaque joueur affronte deux fois chacun des autres (une fois avec les blancs, une fois avec les noirs)", "joueurs", "parties ont été jouées"]]);
      return Qv(txt + ". En tout, " + N + " " + tot + ". Combien y a-t-il de " + qui + " ?", n,
        "Avec " + M("n") + " " + qui + " : " + M("n(n - 1) = " + N) + ", soit " + M("n^2 - n - " + N + " = 0") + " ; " + M("\\Delta = " + thT(1 + 4 * N) + " = " + (2 * n - 1) + "^2") + ", " + M("n = " + n) + " ou " + M("n = " + (1 - n)) + " (négatif : refusé, on compte des personnes).",
        { ctx: "cartes", guide: [GS("Chacun des " + M("n") + " " + qui + " en envoie (ou en joue) " + M("n - 1") + ". Équation " + M("n^2 - n - " + N + " = 0") + " : " + M("\\Delta = \\ ?"), 1 + 4 * N, M("1 + 4 \\cdot " + N + " = " + thT(1 + 4 * N)) + "."), GS("Solution positive " + M("n") + " ?", n, M("\\frac{1 + " + (2 * n - 1) + "}{2} = " + n) + " ; l'autre, " + M(1 - n) + ", est négative.")],
          traps: [TV(1 - n, "On compte des personnes : la solution négative est écartée."), TV(Math.round(Math.sqrt(N)), "Chacun envoie " + M("n - 1") + " (pas " + M("n") + ") : " + M("n(n - 1) = " + N) + ".")] }); },
    () => { const [obj, u, lo, hi] = pk([["Un terrain de jeu rectangulaire", "m", 10, 40], ["Une salle de classe rectangulaire", "m", 6, 12], ["Un panneau d'affichage rectangulaire", "cm", 40, 120]]); let l, Lg; do { l = R.int(lo, hi); Lg = R.int(lo, hi); } while (Lg <= l || Lg > 3 * l);
      const A = l * Lg, s = l + Lg;
      return Qv(obj + " a une aire de " + thP(A) + " " + u + "² et un périmètre de " + 2 * s + " " + u + ". Quelle est sa largeur (la plus petite dimension, en " + u + ") ?", l,
        "Demi-périmètre : " + s + " " + u + ". Avec " + M("x") + " la largeur, la longueur vaut " + M(s + " - x") + " et " + M("x(" + s + " - x) = " + thT(A)) + ", soit " + M(T2(1, -s, A).replace(/\d{4,}/g, thT) + " = 0") + " : " + M("x = " + l) + " ou " + M("x = " + Lg) + ". Ici aucune solution n'est écartée : ce sont les deux dimensions du même rectangle. Largeur : " + l + " " + u + ", longueur : " + Lg + " " + u + ".",
        { ctx: "aire-perimetre", guide: [GS("Longueur + largeur (demi-périmètre) ?", s, M(2 * s + " \\div 2 = " + s) + " " + u + "."), GS("Équation " + M(T2(1, -s, A).replace(/\d{4,}/g, thT) + " = 0") + " : " + M("\\Delta = \\ ?"), s * s - 4 * A, M(thT(s * s) + " - " + thT(4 * A) + " = " + thT(s * s - 4 * A)) + "."), GS("Largeur ?", l, M("\\frac{" + s + " - " + (Lg - l) + "}{2} = " + l) + " " + u + ".")],
          traps: [TV(Lg, "C'est la longueur (la plus grande dimension)."), TV(s / 2, "Ce serait un carré ; ici les deux dimensions sont différentes."), TV(s, "C'est le demi-périmètre.")] }); },
    () => { const n = R.int(5, 40), S = (n - 1) ** 2 + n * n + (n + 1) ** 2, x = n - 1, c = (S - 5) / 3;
      return Qv("Trois carrés ont des côtés de longueurs entières consécutives (en cm). La somme de leurs aires vaut " + thP(S) + " cm². Quel est le côté du plus petit (en cm) ?", x,
        "Avec " + M("x") + " le plus petit côté : " + M("x^2 + (x + 1)^2 + (x + 2)^2 = " + thT(S)) + ", soit " + M("3x^2 + 6x + 5 = " + thT(S)) + " et " + M("x^2 + 2x - " + thT(c) + " = 0") + " ; " + M("\\Delta = " + thT(4 + 4 * c) + " = " + 2 * n + "^2") + ", " + M("x = " + x) + " ou " + M("x = " + (-n - 1)) + " (négatif : refusé, une longueur est positive). Les côtés mesurent " + x + ", " + n + " et " + (n + 1) + " cm.",
        { ctx: "trois-carres", guide: [GS("Développe et réduis " + M("x^2 + (x + 1)^2 + (x + 2)^2") + " : " + M("3x^2 + 6x + \\ ?"), 5, M("0 + 1 + 4 = 5") + "."), GS("Ramène à 0 et divise par 3 : " + M("x^2 + 2x - c = 0") + ". " + M("c = \\ ?"), c, M("\\frac{" + thT(S) + " - 5}{3} = " + thT(c)) + "."), GS("Solution positive ?", x, M("x = " + x) + " cm ; l'autre, " + M(-n - 1) + ", est négative.")],
          traps: [TV(n, "C'est le côté du carré du milieu."), TV(n + 1, "C'est le côté du plus grand."), TV(-n - 1, "Une longueur est positive : on écarte cette solution.")] }); },
  );
  PRQ2[3].push(
    () => { if (!CARS.length) return PRQ2[3][0](); const [n, k, d, T] = pk(CARS), [txt, qui] = pk([["Une classe loue un car pour une sortie", "élèves"], ["Un groupe d'amis loue un chalet pour un week-end", "personnes"], ["Une chorale loue une salle pour son concert", "choristes"]]);
      return Qv(txt + " : " + thP(T) + " CHF, partagés à parts égales entre les participants. S'il y avait " + k + " participants de moins, chacun paierait " + d + " CHF de plus. Combien de " + qui + " participent ?", n,
        "Avec " + M("n") + " participants, chacun paie " + M("\\frac{" + thT(T) + "}{n}") + " : " + M("\\frac{" + thT(T) + "}{n - " + k + "} - \\frac{" + thT(T) + "}{n} = " + d) + ". On multiplie par " + M("n(n - " + k + ")") + " : " + M(thT(T * k) + " = " + d + "n(n - " + k + ")") + ", soit " + M("n^2 - " + k + "n - " + thT((T * k) / d) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - k) + ") = 0") + " : " + M("n = " + n) + " (l'autre solution, " + M(k - n) + ", est négative : refusée). Contrôle : " + T / n + " CHF chacun, " + T / (n - k) + " CHF s'ils étaient " + (n - k) + ".",
        { ctx: "car-prix", guide: [GS("Multiplie par " + M("n(n - " + k + ")") + " et divise par " + d + " : " + M("n^2 - " + k + "n - c = 0") + ". " + M("c = \\ ?"), (T * k) / d, M(thT(T) + " \\cdot " + k + " \\div " + d + " = " + thT((T * k) / d)) + "."), GS("Nombre de participants (solution positive) ?", n, M("n = " + n) + " ; l'autre, " + M(k - n) + ", est négative.")],
          traps: [TV(n - k, "C'est le nombre de participants s'il y en avait " + k + " de moins."), TV(k - n, "On compte des personnes : la solution négative est écartée."), TV(T / n, "C'est le prix par personne (CHF).")] }); },
    () => { const k = R.int(2, 8), x = k * (1 + Math.SQRT2), [obj, dex] = pk([["un jardin carré", "du jardin"], ["une place de jeux carrée", "de la place"], ["une parcelle carrée", "de la parcelle"]]), K = k === 1 ? "" : k;
      const q0 = Qv("Si l'on allonge de " + k + " m le côté d'" + obj + ", son aire double. Quel est le côté " + dex + " (en m, au centième) ?", x,
        M("(x + " + k + ")^2 = 2x^2") + ", soit " + M("x^2 - " + 2 * k + "x - " + k * k + " = 0") + " ; " + M("\\Delta = " + 8 * k * k) + " et " + M("x = " + k + " \\pm " + K + "\\sqrt{2}") + ". " + M("x = " + k + " + " + K + "\\sqrt{2} \\approx " + dec(+x.toFixed(2))) + " m ; l'autre solution, " + M(k + " - " + K + "\\sqrt{2} \\approx " + dec(+(k * (1 - Math.SQRT2)).toFixed(2))) + ", est négative : refusée.",
        { ctx: "carre-double", guide: [GS("Développe " + M("(x + " + k + ")^2 = 2x^2") + " et ramène à " + M("x^2 + bx + c = 0") + ". " + M("c = \\ ?"), -k * k, M("x^2 - " + 2 * k + "x - " + k * k + " = 0") + "."), GS(M("\\Delta = \\ ?"), 8 * k * k, M(4 * k * k + " + " + 4 * k * k + " = " + 8 * k * k) + "."), GS("Solution positive (au centième) ?", x, M(k + " + " + K + "\\sqrt{2} \\approx " + dec(+x.toFixed(2))) + " m.", 0.01)],
          traps: [TV(k * Math.SQRT2, "L'aire double, pas le côté : " + M("(x + " + k + ")^2 = 2x^2") + "."), TV(k * (Math.SQRT2 - 1), "Tu as pris la solution négative : vérifie le signe devant la racine (une longueur est positive).")] });
      q0.spec.round = 0.01; return q0; },
    () => { const [qui, h0, pr, vs] = pk([["Au lancer du poids, la boule quitte la main", 2, "elle", [6, 7, 8, 9]], ["Une balle de tennis est frappée vers le haut", 1, "elle", [8, 10, 12, 14]], ["Au volley, le ballon est frappé vers le haut", 2, "il", [5, 6, 7, 8]]]), v = pk(vs), D = v * v + 20 * h0, t = (v + Math.sqrt(D)) / 10, t2 = (v - Math.sqrt(D)) / 10;
      const q0 = Qv(qui + " à " + h0 + " m du sol. Sa hauteur (en m) après " + M("t") + " secondes vaut " + M("h(t) = -5t^2 + " + v + "t + " + h0) + ". Au bout de combien de secondes touche-t-" + pr + " le sol (au centième) ?", t,
        M("-5t^2 + " + v + "t + " + h0 + " = 0") + " ; " + M("\\Delta = " + v * v + " + " + 20 * h0 + " = " + D) + ", " + M("t = \\frac{-" + v + " \\pm \\sqrt{" + D + "}}{-10}") + " : " + M("t \\approx " + dec(+t.toFixed(2))) + " s ou " + M("t \\approx " + dec(+t2.toFixed(2))) + " s. Le temps négatif (avant le lancer) est écarté : " + M("t \\approx " + dec(+t.toFixed(2))) + " s.",
        { ctx: "balle-formule", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(v + "^2 - 4 \\cdot (-5) \\cdot " + h0 + " = " + D) + "."), GS("Solution positive (au centième) ?", t, M("\\frac{-" + v + " - \\sqrt{" + D + "}}{-10} \\approx " + dec(+t.toFixed(2))) + " s.", 0.01)],
          traps: [TV(v / 5, "C'est l'instant où " + (pr === "il" ? "il" : "elle") + " repasse à " + h0 + " m ; le sol est plus bas."), TV(t2, "Un temps négatif n'a pas de sens ici.")] });
      q0.spec.round = 0.01; return q0; },
  );

  // ===================== eq3 : degré 3 par factorisation =====================
  const EQ3 = {
    1: [
      () => { const k = R.int(2, 9);
        return Qs("Résous : " + M("x^3 - " + k * k + "x = 0") + "." + ASK, [-k, 0, k], M("x(x^2 - " + k * k + ") = x(x - " + k + ")(x + " + k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
          { ctx: "evidence", guide: [GS("Mets " + M("x") + " en évidence : " + M("x(x^2 - \\ ?)") + ". Le nombre ?", k * k, M("x(x^2 - " + k * k + ")") + "."), GSet("Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
            traps: [TS([-k, k], "Tu as divisé par " + M("x") + " : tu perds " + M("x = 0") + "."), TS([0, k], M("x^2 = " + k * k) + " a deux solutions.")] }); },
      () => { const b = nz(-9, 9);
        return Qs("Résous : " + M("x^3" + sgn(b) + "x^2 = 0") + "." + ASK, [0, -b], M("x^2(x" + sgn(b) + ") = 0") + " : " + M("x = 0") + " (solution double) ou " + M("x = " + -b) + ".",
          { ctx: "x2-evidence", guide: [GS("Mets " + M("x^2") + " en évidence : " + M("x^2(x + \\ ?)") + ". Le nombre ?", b, M("x^2(x" + sgn(b) + ")") + "."), GSet("Solutions ?", [0, -b], SS([0, -b]) + ".")],
            traps: [TS([-b], M("x^2 = 0") + " donne aussi une solution : " + M("x = 0") + "."), TS([0, b], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { const a = nz(-6, 6), b = R.int(1, 6); if (Math.abs(a) === b) return EQ3[1][2]();
        return Qs("Résous : " + M("(" + xm(a) + ")(x^2 - " + b * b + ") = 0") + "." + ASK, [a, -b, b], M("(" + xm(a) + ")(x - " + b + ")(x + " + b + ") = 0") + " : " + SS([a, -b, b]) + ".",
          { ctx: "produit", guide: [GS("Factorise " + M("x^2 - " + b * b) + " : la racine positive ?", b, M("(x - " + b + ")(x + " + b + ")") + "."), GSet("Solutions ?", [a, -b, b], SS([a, -b, b]) + ".")],
            traps: [TS([a, b], M("x^2 = " + b * b) + " a deux solutions : un nombre et son opposé.")] }); },
      () => { const a = pk([2, 3, 5]), k = R.int(2, 7);
        return Qs("Résous : " + M(a + "x^3 = " + a * k * k + "x") + "." + ASK, [-k, 0, k], "On ramène à 0 : " + M(a + "x(x^2 - " + k * k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
          { ctx: "ramener", guide: [GS("Ramène à 0 et mets " + M(a + "x") + " en évidence : " + M(a + "x(x^2 - \\ ?)") + ". Le nombre ?", k * k, M(a * k * k + " : " + a + " = " + k * k) + "."), GSet("Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
            traps: [TS([-k, k], "Diviser par " + M("x") + " fait perdre la solution " + M("x = 0") + ".")] }); },
    ],
    2: [
      () => { let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q || p === -q);
        return Qs("Résous : " + M(poly([1, -(p + q), p * q, 0]) + " = 0") + "." + ASK, [0, p, q], M("x(" + T2(1, -(p + q), p * q) + ") = x(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([0, p, q]) + ".",
          { ctx: "trinome", guide: [GS("Après la mise en évidence de " + M("x") + ", factorise le trinôme : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [0, p, q], SS([0, p, q]) + ".")],
            traps: [TS([p, q], "Et le facteur " + M("x") + " ? Il donne " + M("x = 0") + "."), TS([0, -p, -q], "Les solutions sont les opposés des nombres de la factorisation.")] }); },
      () => { const k = pk([1, 2, 3, 4, 5, 9, 16]);
        return Qs("Résous : " + M("x^3 + " + k + "x = 0") + "." + ASK, [0], M("x(x^2 + " + k + ") = 0") + " ; " + M("x^2 + " + k) + " ne s'annule jamais. Seule solution : " + M("x = 0") + ".",
          { ctx: "facteur-positif", guide: [GS("Combien de solutions a " + M("x^2 + " + k + " = 0") + " ?", 0, "Aucune : un carré ne vaut jamais " + M(-k) + "."), GSet("Solutions de l'équation ?", [0], M("x = 0") + ".")],
            traps: [TS([-Math.sqrt(k), 0, Math.sqrt(k)], M("x^2 + " + k + " = 0") + " n'a pas de solution (ce n'est pas " + M("x^2 - " + k) + ")."), TN(M("x = 0") + " est solution : " + M("0^3 + " + k + " \\cdot 0 = 0") + ".")] }); },
      () => { const a = nz(-7, 7);
        return Qs("Résous : " + M(poly([1, -2 * a, a * a, 0]) + " = 0") + "." + ASK, [0, a], M("x(" + T2(1, -2 * a, a * a) + ") = x(" + xm(a) + ")^2 = 0") + " : " + SS([0, a]) + ".",
          { ctx: "carre-parfait", guide: [GS("Après " + M("x") + " en évidence, " + M(T2(1, -2 * a, a * a)) + " est le carré " + M("(x - a)^2") + " : " + M("a = \\ ?"), a, M("(" + xm(a) + ")^2") + "."), GSet("Solutions ?", [0, a], SS([0, a]) + ".")],
            traps: [TS([-a, 0, a], "Un carré est nul seulement si le nombre est nul : " + M("(" + xm(a) + ")^2 = 0") + " n'a qu'une solution."), TS([a], "Et " + M("x = 0") + " ?")] }); },
      () => { const k = nz(-9, 9);
        return Qs("Résous : " + M("x^3 = " + k + "x^2") + "." + ASK, [0, k], M("x^2(" + xm(k) + ") = 0") + " : " + SS([0, k]) + ".",
          { ctx: "x2-ramener", guide: [GSet("Ramène à 0 et mets " + M("x^2") + " en évidence : " + M("x^2(" + xm(k) + ") = 0") + ". Solutions ?", [0, k], SS([0, k]) + ".")],
            traps: [TS([k], "Diviser par " + M("x^2") + " fait perdre " + M("x = 0") + ".")] }); },
    ],
    3: [
      () => { const a = nz(-6, 6), b = R.int(1, 6); if (Math.abs(a) === b) return EQ3[3][0]();
        return Qs("Résous : " + M(poly([1, a, -b * b, -a * b * b]) + " = 0") + "." + ASK, [-a, -b, b], "Par groupements : " + M("x^2(" + L(1, a) + ") - " + b * b + "(" + L(1, a) + ") = (" + L(1, a) + ")(x^2 - " + b * b + ")") + " : " + SS([-a, -b, b]) + ".",
          { ctx: "groupements", guide: [GS("Groupe : " + M("x^2(" + L(1, a) + ") - k(" + L(1, a) + ")") + ". " + M("k = \\ ?"), b * b, M(b * b) + "."), GSet("Solutions ?", [-a, -b, b], SS([-a, -b, b]) + ".")],
            traps: [TS([-a], "Le facteur " + M("x^2 - " + b * b) + " donne aussi deux solutions."), TS([a, -b, b], "Attention au signe : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + ".")] }); },
      () => { const k = pk([2, 3, 5]); let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q);
        return Qs("Résous : " + M(poly([k, -k * (p + q), k * p * q, 0]) + " = 0") + "." + ASK, [0, p, q], M(k + "x(" + T2(1, -(p + q), p * q) + ") = " + k + "x(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([0, p, q]) + ".",
          { ctx: "facteur-num", guide: [GS("Facteur commun numérique ?", k, M(k + "x") + " en évidence."), GS("Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [0, p, q], SS([0, p, q]) + ".")],
            traps: [TS([p, q], "Le facteur " + M(k + "x") + " donne " + M("x = 0") + ".")] }); },
      () => { const m = pk([2, 3, 5, 6, 7]), b = nz(-6, 6);
        return Qs("Résous : " + M("(x^2 - " + m + ")(" + xm(b) + ") = 0") + " (valeurs exactes, avec √)." + ASK, [-Math.sqrt(m), Math.sqrt(m), b], M("x^2 = " + m) + " donne " + M("x = \\pm\\sqrt{" + m + "}") + " ; " + M(xm(b) + " = 0") + " donne " + M("x = " + b) + ".",
          { ctx: "racines", guide: [GSR("Solution positive de " + M("x^2 = " + m) + " ?", Math.sqrt(m), M("\\sqrt{" + m + "}") + "."), GSet("Toutes les solutions ?", [-Math.sqrt(m), Math.sqrt(m), b], M("-\\sqrt{" + m + "}") + ", " + M("\\sqrt{" + m + "}") + " et " + M(b) + ".")],
            traps: [TS([b], "Le facteur " + M("x^2 - " + m) + " s'annule aussi."), TS([Math.sqrt(m), b], M("x^2 = " + m) + " a deux solutions.")] }); },
      () => { const k = R.int(2, 7), w = pk(WHO);
        return Qs(w + " résout " + M("x^3 = " + k * k + "x") + " : « je divise par " + M("x") + " : " + M("x^2 = " + k * k) + ", donc " + M("x = " + k) + " ». Corrige." + ASK, [-k, 0, k], "Deux erreurs : diviser par " + M("x") + " perd " + M("x = 0") + ", et " + M("x^2 = " + k * k) + " a deux solutions. " + M("x(x - " + k + ")(x + " + k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
          { ctx: "erreur", guide: [GSet("Ramène à 0 et factorise : " + M("x(x - " + k + ")(x + " + k + ") = 0") + ". Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
            traps: [TS([k], "C'est la réponse de " + w + " : il en manque deux."), TS([-k, k], "Diviser par " + M("x") + " fait perdre " + M("x = 0") + ".")] }); },
    ],
  };

  // ===================== bicarre : équations bicarrées =====================
  const BIC = {
    1: [
      () => { const p = R.int(1, 4), q = p + R.int(1, 3);
        return Qs("Résous : " + M(poly([1, 0, -(p * p + q * q), 0, p * p * q * q]) + " = 0") + "." + ASK, [-q, -p, p, q], "Avec " + M("X = x^2") + " : " + M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + ", " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ", donc " + M("x = \\pm " + p) + " ou " + M("x = \\pm " + q) + ".",
          { ctx: "quatre", guide: [GS("Pose " + M("X = x^2") + " : " + M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + ". La plus petite valeur de " + M("X") + " ?", p * p, M("X = " + p * p) + " ou " + M("X = " + q * q) + "."), GSet("Reviens à " + M("x") + " : toutes les solutions ?", [-q, -p, p, q], SS([-q, -p, p, q]) + ".")],
            traps: [TS([p * p, q * q], "Ce sont les valeurs de " + M("X = x^2") + " : il faut revenir à " + M("x") + "."), TS([p, q], M("x^2 = " + q * q) + " a deux solutions, " + M("\\pm " + q) + ".")] }); },
      () => { const p = R.int(2, 7);
        return Qs("Résous : " + M("x^4 - " + p * p + "x^2 = 0") + "." + ASK, [-p, 0, p], M("x^2(x^2 - " + p * p + ") = 0") + " : " + M("x = 0") + " ou " + M("x = \\pm " + p) + ".",
          { ctx: "evidence", guide: [GS("Mets " + M("x^2") + " en évidence : " + M("x^2(x^2 - \\ ?)") + ". Le nombre ?", p * p, M("x^2(x^2 - " + p * p + ")") + "."), GSet("Solutions ?", [-p, 0, p], SS([-p, 0, p]) + ".")],
            traps: [TS([-p, p], M("x^2 = 0") + " donne aussi " + M("x = 0") + ".")] }); },
      () => { const k = R.int(2, 4);
        return Qs("Résous : " + M("x^4 = " + k ** 4) + "." + ASK, [-k, k], M("x^4 - " + k ** 4 + " = (x^2 - " + k * k + ")(x^2 + " + k * k + ") = 0") + " ; " + M("x^2 = -" + k * k) + " est impossible, donc " + M("x = \\pm " + k) + ".",
          { ctx: "puissance4", guide: [GS(M("(x^2)^2 = " + k ** 4) + " : la valeur positive de " + M("x^2") + " ?", k * k, M("x^2 = " + k * k) + " (et " + M("x^2 = -" + k * k) + " est impossible)."), GSet("Solutions ?", [-k, k], SS([-k, k]) + ".")],
            traps: [TS([k], "Il manque des solutions : un nombre négatif a la même puissance 4."), TS([-k * k, k * k], "Ce sont les valeurs de " + M("x^2") + " (et " + M("-" + k * k) + " est impossible).")] }); },
    ],
    2: [
      () => { const p = R.int(1, 5), n = R.int(1, 6);
        return Qs("Résous : " + M(poly([1, 0, n - p * p, 0, -n * p * p]) + " = 0") + "." + ASK, [-p, p], "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + -n) + " (impossible : un carré n'est pas négatif). Donc " + M("x = \\pm " + p) + ".",
          { ctx: "un-negatif", guide: [GS("Pose " + M("X = x^2") + ". La valeur négative de " + M("X") + " ?", -n, M("X = " + -n) + " ou " + M("X = " + p * p) + "."), GSet(M("x^2 = " + -n) + " est impossible. Solutions ?", [-p, p], SS([-p, p]) + ".")],
            traps: [TS([-n, p * p], "Ce sont les valeurs de " + M("X") + " : reviens à " + M("x") + "."), TS([p], M("x^2 = " + p * p) + " a deux solutions.")] }); },
      () => { const m = R.int(1, 5), n = R.int(1, 5);
        return Qs("Résous : " + M(poly([1, 0, m + n, 0, m * n]) + " = 0") + "." + ASK, [], "Avec " + M("X = x^2") + " : " + M("X = " + -m) + " ou " + M("X = " + -n) + " ; un carré n'est jamais négatif. Aucune solution.",
          { ctx: "aucune", guide: [GS("Pose " + M("X = x^2") + ". La plus petite valeur de " + M("X") + " ?", -Math.max(m, n), M("X = " + -m) + (m !== n ? " ou " + M("X = " + -n) : "") + "."), GSet("Les deux valeurs sont négatives. Solutions ?", [], "Aucune.")],
            traps: [TS([-m, -n], "Ce sont les valeurs de " + M("X = x^2") + ", et elles sont négatives : aucun " + M("x") + " ne convient.")] }); },
      () => { const a = R.int(2, 7), b = pk([1, 3, 4, 9, 16]);
        return Qs("Résous : " + M("(x^2 - " + a * a + ")(x^2 + " + b + ") = 0") + "." + ASK, [-a, a], M("x^2 = " + a * a) + " donne " + M("\\pm " + a) + " ; " + M("x^2 = -" + b) + " est impossible.",
          { ctx: "produit", guide: [GSet("Quels facteurs peuvent s'annuler ? Solutions ?", [-a, a], SS([-a, a]) + " ; " + M("x^2 + " + b) + " est toujours positif.")],
            traps: [TS([-Math.sqrt(b), Math.sqrt(b), -a, a], M("x^2 + " + b + " = 0") + " donne " + M("x^2 = -" + b) + ", impossible."), TS([a], "Il en manque une : " + M("x^2 = " + a * a) + " a deux solutions, une positive et une négative.")] }); },
      () => { const p = R.int(2, 6);
        return Qs("Résous : " + M(poly([1, 0, -2 * p * p, 0, p ** 4]) + " = 0") + "." + ASK, [-p, p], M("(x^2 - " + p * p + ")^2 = 0") + " : " + M("x^2 = " + p * p) + ", " + M("x = \\pm " + p) + ".",
          { ctx: "carre", guide: [GS("Pose " + M("X = x^2") + " : " + M("(X - \\ ?)^2 = 0") + ". Le nombre ?", p * p, M("X = " + p * p) + "."), GSet("Solutions ?", [-p, p], SS([-p, p]) + ".")],
            traps: [TS([p * p], "C'est la valeur de " + M("X = x^2") + " : reviens à " + M("x") + ".")] }); },
    ],
    3: [
      () => { const p = R.int(1, 3), m = pk([2, 3, 5, 6, 7].filter((v) => v !== p * p));
        return Qs("Résous : " + M(poly([1, 0, -(p * p + m), 0, p * p * m]) + " = 0") + " (valeurs exactes)." + ASK, [-Math.sqrt(m), -p, p, Math.sqrt(m)], "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + m) + ", donc " + M("x = \\pm " + p) + " ou " + M("x = \\pm\\sqrt{" + m + "}") + ".",
          { ctx: "racines", guide: [GS("Pose " + M("X = x^2") + ". La valeur de " + M("X") + " qui est un carré parfait ?", p * p, M("X = " + p * p) + " ou " + M("X = " + m) + "."), GSet("Toutes les solutions ?", [-Math.sqrt(m), -p, p, Math.sqrt(m)], M("\\pm " + p) + " et " + M("\\pm\\sqrt{" + m + "}") + ".")],
            traps: [TS([p * p, m], "Ce sont les valeurs de " + M("X") + " : reviens à " + M("x") + ".")] }); },
      () => { const a = pk([2, 3]), q = R.int(2, 3);
        return Qs("Résous : " + M(poly([a * a, 0, -(a * a * q * q + 1), 0, q * q]) + " = 0") + " (valeurs exactes)." + ASK, [-q, -1 / a, 1 / a, q], "Avec " + M("X = x^2") + " : " + M("X = " + q * q) + " ou " + M("X = \\frac{1}{" + a * a + "}") + ", donc " + M("x = \\pm " + q) + " ou " + M("x = \\pm \\frac{1}{" + a + "}") + ".",
          { ctx: "fractions", guide: [GS("Pose " + M("X = x^2") + ". La plus grande valeur de " + M("X") + " ?", q * q, M("X = " + q * q) + " ou " + M("X = \\frac{1}{" + a * a + "}") + "."), GSet("Toutes les solutions ?", [-q, -1 / a, 1 / a, q], SS([-q, -1 / a, 1 / a, q]) + ".")],
            traps: [TS([1 / (a * a), q * q], "Ce sont les valeurs de " + M("X") + ".")] }); },
      () => { const y1 = R.int(1, 3), y2 = y1 + R.int(1, 4), c = R.int(1, 3);
        const xs = [y1 + c, y2 + c], vals = xs.flatMap((v) => [-Math.sqrt(v), Math.sqrt(v)]);
        return Qs("Résous : " + M("(x^2 - " + c + ")^2 - " + (y1 + y2) + "(x^2 - " + c + ") + " + y1 * y2 + " = 0") + " (valeurs exactes, avec √ si besoin)." + ASK, vals,
          "Avec " + M("Y = x^2 - " + c) + " : " + M("Y^2 - " + (y1 + y2) + "Y + " + y1 * y2 + " = 0") + ", " + M("Y = " + y1) + " ou " + M("Y = " + y2) + ", donc " + M("x^2 = " + xs[0]) + " ou " + M("x^2 = " + xs[1]) + " : " + M("x = \\pm " + rt(xs[0])) + " ou " + M("x = \\pm " + rt(xs[1])) + ".",
          { ctx: "substitution", guide: [GS("Pose " + M("Y = x^2 - " + c) + ". La plus petite valeur de " + M("Y") + " ?", y1, M("Y = " + y1) + " ou " + M("Y = " + y2) + "."), GS("Alors " + M("x^2 = Y + " + c) + ". La plus petite valeur de " + M("x^2") + " ?", xs[0], M(xs[0]) + " (et " + M(xs[1]) + ")."), GSet("Toutes les solutions ?", vals, M("\\pm " + rt(xs[0])) + " et " + M("\\pm " + rt(xs[1])) + ".")],
            traps: [TS([y1, y2], "Ce sont les valeurs de " + M("Y") + " : reviens à " + M("x") + " (" + M("x^2 = Y + " + c) + ")."), TS([-Math.sqrt(y1), Math.sqrt(y1), -Math.sqrt(y2), Math.sqrt(y2)], M("Y = x^2 - " + c) + " : on ajoute " + c + " avant de prendre la racine.")] }); },
      () => { const p = 1, q = R.int(2, 4), w = pk(WHO);
        return Qs(w + " résout " + M(poly([1, 0, -(1 + q * q), 0, q * q]) + " = 0") + " et donne " + M("S = \\{1 \\,;\\, " + q * q + "\\}") + ". Corrige." + ASK, [-q, -1, 1, q], w + " a donné les valeurs de " + M("X = x^2") + ". On revient à " + M("x") + " : " + M("x^2 = 1") + " ou " + M("x^2 = " + q * q) + ", donc " + SS([-q, -1, 1, q]) + ".",
          { ctx: "erreur", guide: [GSet("Reviens à " + M("x") + " : " + M("x^2 = 1") + " ou " + M("x^2 = " + q * q) + ". Solutions ?", [-q, -1, 1, q], SS([-q, -1, 1, q]) + ".")],
            traps: [TS([1, q * q], "C'est la réponse de " + w + " : ce sont les valeurs de " + M("X") + "."), TS([1, q], "Chaque " + M("x^2 = X > 0") + " donne deux solutions.")] }); },
    ],
  };

  // ===================== eqirr : équations irrationnelles =====================
  const IRR = {
    1: [
      () => { const a = nz(-9, 9), b = R.int(2, 9);
        return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = " + b) + "." + ASK, [b * b - a], "On élève au carré : " + M(L(1, a) + " = " + b * b) + ", donc " + M("x = " + (b * b - a)) + ". Vérification : " + M("\\sqrt{" + b * b + "} = " + b) + ".",
          { ctx: "simple", guide: [GS("Élève au carré : " + M(L(1, a) + " = \\ ?"), b * b, M(b + "^2 = " + b * b) + "."), GSet("Solution (vérifiée) ?", [b * b - a], M("x = " + (b * b - a)) + ".")],
            traps: [TS([b - a], "On élève les <b>deux</b> membres au carré : " + M(L(1, a) + " = " + b * b) + ".")] }); },
      () => { const a = R.int(2, 5), b = nz(-9, 9), c = R.int(2, 7); if ((c * c - b) % a) return IRR[1][1]();
        return Qs("Résous : " + M("\\sqrt{" + L(a, b) + "} = " + c) + "." + ASK, [(c * c - b) / a], M(L(a, b) + " = " + c * c) + ", donc " + M("x = " + tn((c * c - b) / a)) + ".",
          { ctx: "coefficient", guide: [GS("Élève au carré : " + M(L(a, b) + " = \\ ?"), c * c, M(c * c) + "."), GSet("Solution ?", [(c * c - b) / a], M("x = " + tn((c * c - b) / a)) + ".")],
            traps: [TS([(c - b) / a], "Élève au carré les deux membres : " + M(c + "^2 = " + c * c) + ".")] }); },
      () => { const a = nz(-9, 9), b = R.int(2, 7);
        return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = -" + b) + "." + ASK, [], "Une racine carrée n'est jamais négative : aucune solution. (En élevant au carré, on trouverait " + M("x = " + (b * b - a)) + ", mais " + M("\\sqrt{" + b * b + "} = " + b + " \\ne -" + b) + ".)",
          { ctx: "negatif", guide: [GSet("Une racine carrée peut-elle valoir " + M("-" + b) + " ? Solutions ?", [], "Aucune : une racine carrée est toujours positive ou nulle.")],
            traps: [TS([b * b - a], "Vérifie : " + M("\\sqrt{" + b * b + "} = " + b) + ", pas " + M("-" + b) + ". C'est une solution parasite.")] }); },
      () => { const a = R.int(1, 9), d = R.int(2, 8), v = pk(["x", "t"]);
        return Qs("Résous : " + M("\\sqrt{" + v + "} + " + a + " = " + (a + d)) + "." + ASK, [d * d], "On isole la racine : " + M("\\sqrt{" + v + "} = " + d) + ", puis " + M(v + " = " + d * d) + ".",
          { ctx: "isoler", guide: [GS("Isole la racine : " + M("\\sqrt{" + v + "} = \\ ?"), d, M((a + d) + " - " + a + " = " + d) + "."), GSet("Solution ?", [d * d], M(v + " = " + d * d) + ".")],
            traps: [TS([(a + d) ** 2 - a * a], "Isole d'abord la racine, puis élève au carré : " + M("(\\sqrt{" + v + "} + " + a + ")^2 \\ne " + v + " + " + a * a) + "."), TS([d], "C'est " + M("\\sqrt{" + v + "}") + " qui vaut " + d + " : " + M(v + " = " + d + "^2") + ".")] }); },
    ],
    2: [
      () => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(-3, 4); r = R.int(Math.max(1 - b, -2), 7); p = 1 - 2 * b - r; a = b * b - r * p; if (p + b < 0 && r !== p && p + a >= 0) break; a = null; }
        if (a === null) return IRR[2][1]();
        return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = " + L(1, b)) + "." + ASK, [r], "Au carré : " + M(L(1, a) + " = (" + L(1, b) + ")^2") + ", soit " + M(T2(1, 2 * b - 1, b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + ". Vérification : pour " + M("x = " + p) + ", " + M(L(1, b) + " = " + (p + b) + " < 0") + " : solution parasite. " + SS([r]) + ".",
          { ctx: "parasite", guide: [GS("Élève au carré et ramène à 0, sous la forme " + M("x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", b * b - a, M(T2(1, 2 * b - 1, b * b - a) + " = 0") + " (" + M(b * b + " - " + P(a) + " = " + (b * b - a)) + ")."), GS("Solutions de cette équation : la plus petite ?", p, M("x = " + p) + " ou " + M("x = " + r) + "."), GSet("Vérifie dans l'équation de départ. Solutions ?", [r], "Pour " + M("x = " + p) + ", le membre de droite vaut " + M(p + b) + " < 0 : refusé. " + SS([r]) + ".")],
            traps: [TS([r, p], "Vérifie " + M("x = " + p) + " : " + M("\\sqrt{" + (p + a) + "} = " + Math.sqrt(p + a)) + ", mais " + M(L(1, b) + " = " + (p + b)) + ". Le carré a créé une solution parasite.")] }); },
      () => { let a, b, c, d, s; for (let t = 0; t < 60; t++) { a = R.int(2, 6); c = R.int(1, 5); b = nz(-9, 9); s = nz(-6, 8); d = (a - c) * s + b; if (a !== c && a * s + b >= 0) break; s = null; }
        if (s === null) return IRR[2][0]();
        return Qs("Résous : " + M("\\sqrt{" + L(a, b) + "} = \\sqrt{" + L(c, d) + "}") + "." + ASK, [s], "Au carré : " + M(L(a, b) + " = " + L(c, d)) + ", donc " + M("x = " + s) + ". Vérification : les deux radicandes valent " + M(a * s + b) + " (positif).",
          { ctx: "deux-racines", guide: [GS("Au carré : " + M(L(a, b) + " = " + L(c, d)) + ". " + M("x = \\ ?"), s, M(L(a - c, 0) + " = " + (d - b)) + ", " + M("x = " + s) + "."), GSet("Les radicandes sont-ils positifs pour cette valeur ? Solutions ?", [s], "Oui (" + M(a * s + b) + ") : " + SS([s]) + ".")],
            traps: [TN("Il y a une solution qui convient : élève au carré, résous, puis vérifie que les radicandes sont positifs.")] }); },
      () => { const b = R.int(1, 5), x0 = R.int(-b + 1, 8), a = 2 * b * x0 + b * b; if (a <= 0) return IRR[2][2]();
        return Qs("Résous : " + M("\\sqrt{x^2 + " + a + "} = x + " + b) + "." + ASK, [x0], "Au carré : " + M("x^2 + " + a + " = x^2 + " + 2 * b + "x + " + b * b) + ", donc " + M(2 * b + "x = " + (a - b * b)) + " et " + M("x = " + x0) + ". Vérification : " + M("x + " + b + " = " + (x0 + b) + " \\ge 0") + ".",
          { ctx: "carres-elimines", guide: [GS("Élève au carré et simplifie : il reste une équation du 1er degré. Coefficient de " + M("x") + " ?", 2 * b, M("x^2 + " + a + " = x^2 + " + 2 * b + "x + " + b * b) + " : " + M(2 * b + "x = " + (a - b * b)) + "."), GSet("Solution (vérifiée) ?", [x0], M("x = " + x0) + ".")],
            traps: [TS([(a - b * b) / b], M("(x + " + b + ")^2 = x^2 + " + 2 * b + "x + " + b * b) + " : le double produit vaut " + M(2 * b + "x") + "."), TS([a / (2 * b)], "N'oublie pas le " + M(b * b) + " de " + M("(x + " + b + ")^2 = x^2 + " + 2 * b + "x + " + b * b) + ".")] }); },
    ],
    3: [
      () => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(1, 6); r = R.int(b + 1, b + 8); p = 2 * b + 1 - r; a = r * p - b * b; a = -a; if (p - b < 0 && p + a >= 0 && r !== p) break; a = null; }
        // x − b = √(x + a) ; au carré : x² − (2b + 1)x + b² − a = 0, de solutions r et p.
        if (a === null) return IRR[2][0]();
        return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} + " + b + " = x") + "." + ASK, [r], "On isole la racine : " + M("\\sqrt{" + L(1, a) + "} = x - " + b) + ". Au carré : " + M(T2(1, -(2 * b + 1), b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + " ; pour " + M("x = " + p) + ", " + M("x - " + b + " = " + (p - b) + " < 0") + " : parasite. " + SS([r]) + ".",
          { ctx: "isoler-parasite", guide: [GS("Isole la racine : " + M("\\sqrt{" + L(1, a) + "} = x - \\ ?"), b, M("x - " + b) + "."), GS("Au carré et ramené à 0, l'équation a deux solutions : la plus petite ?", p, M("x = " + p) + " ou " + M("x = " + r) + "."), GSet("Vérifie. Solutions ?", [r], SS([r]) + " : " + M(p) + " est parasite.")],
            traps: [TS([r, p], "Vérifie " + M("x = " + p) + " dans l'équation de départ : " + M("\\sqrt{" + (p + a) + "} + " + b + " = " + (Math.sqrt(p + a) + b) + " \\ne " + p) + ".")] }); },
      () => { const a = pk([3, 5, 7, 9, 11, 13]), h = (a - 1) / 2;
        return Qs("Résous : " + M("\\sqrt{x + " + a + "} = \\sqrt{x} + 1") + "." + ASK, [h * h], "Au carré : " + M("x + " + a + " = x + 2\\sqrt{x} + 1") + ", donc " + M("2\\sqrt{x} = " + (a - 1)) + ", " + M("\\sqrt{x} = " + h) + " et " + M("x = " + h * h) + ". Vérification : " + M("\\sqrt{" + (h * h + a) + "} = " + (h + 1)) + ".",
          { ctx: "deux-carres", guide: [GS("Élève les deux membres au carré et simplifie. Que vaut alors " + M("2\\sqrt{x}") + " ?", a - 1, M("x + " + a + " = x + 2\\sqrt{x} + 1") + ", donc " + M("2\\sqrt{x} = " + (a - 1)) + "."), GS(M("\\sqrt{x} = \\ ?"), h, M(h) + "."), GSet("Solution ?", [h * h], M("x = " + h * h) + ".")],
            traps: [TN(M("(\\sqrt{x} + 1)^2 = x + 2\\sqrt{x} + 1") + ", pas " + M("x + 1") + " : il y a le double produit."), TS([h], "C'est " + M("\\sqrt{x}") + " : élève au carré.")] }); },
      () => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(1, 5); r = R.int(b + 3, b + 9); p = 2 * b + 2 - r; a = b * b - r * p; if (p - b < 0 && 2 * p + a >= 0 && r !== p) break; a = null; }
        if (a === null) return IRR[3][1]();
        return Qs("Résous : " + M("\\sqrt{" + L(2, a) + "} = x - " + b) + "." + ASK, [r], "Au carré : " + M(L(2, a) + " = (x - " + b + ")^2") + ", soit " + M(T2(1, -(2 * b + 2), b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + " ; " + M(p) + " est parasite (" + M("x - " + b + " < 0") + ").",
          { ctx: "coeff-parasite", guide: [GS("Élève au carré et ramène à 0, sous la forme " + M("x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", b * b - a, M(T2(1, -(2 * b + 2), b * b - a) + " = 0") + "."), GSet("Résous et vérifie. Solutions ?", [r], SS([r]) + ".")],
            traps: [TS([r, p], "Vérifie " + M("x = " + p) + " : " + M("x - " + b + " = " + (p - b)) + " est négatif, alors qu'une racine ne l'est jamais.")] }); },
      () => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(-2, 3); r = R.int(Math.max(1 - b, 0), 6); p = 1 - 2 * b - r; a = b * b - r * p; if (p + b < 0 && r !== p && p + a >= 0) break; a = null; }
        if (a === null) return IRR[3][1]();
        const w = pk(WHO);
        return Qs(w + " résout " + M("\\sqrt{" + L(1, a) + "} = " + L(1, b)) + " et donne " + M("S = \\{" + [p, r].sort((u, v) => u - v).join(" \\,;\\, ") + "\\}") + ". A-t-" + (["Léa", "Inès", "Mia", "Lina"].includes(w) ? "elle" : "il") + " raison ? Corrige si besoin." + ASK, [r], "Il faut vérifier : pour " + M("x = " + p) + ", " + M("\\sqrt{" + (p + a) + "} = " + Math.sqrt(p + a)) + " mais " + M(L(1, b) + " = " + (p + b)) + ". Seule " + M("x = " + r) + " convient : " + SS([r]) + ".",
          { ctx: "erreur", guide: [GS("Vérifie " + M("x = " + p) + " : combien vaut le membre de droite ?", p + b, M(p + b) + ", négatif : impossible pour une racine."), GSet("Solutions ?", [r], SS([r]) + ".")],
            traps: [TS([p, r], "C'est la réponse de " + w + " : il manque la vérification ; " + M(p) + " est une solution parasite.")] }); },
    ],
  };

  // ===================== Défis : problèmes en plusieurs étapes (réponses numériques) =====================
  const Pb = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
  const PROBS = {
    eq1: [() => { const h1 = pk([24, 30, 36]), a = pk([3, 4, 6]), b = pk([1, 1.5, 2]), t = pk([4, 5, 6]), h2 = h1 - (a - b) * t; if (h2 <= 0 || h2 >= h1 || h1 - a * t < 3) return PROBS.eq1[0](); /* 25.11 : hauteur commune non nulle (sinon les bougies sont consumées) */
      return Pb("Deux bougies sont allumées en même temps. La bougie A mesure " + h1 + " cm et raccourcit de " + a + " cm par heure ; la bougie B mesure " + M(dec(h2)) + " cm et raccourcit de " + M(dec(b)) + " cm par heure.", [["a) Hauteur de A après 2 h (cm)", h1 - 2 * a], ["b) Au bout de combien d'heures ont-elles la même hauteur ?", t], ["c) Quelle est alors cette hauteur (cm) ?", h1 - a * t]],
        ["Hauteur de A : " + h1 + " − " + a + "t ; de B : " + decTxt(h2) + " − " + (b === 1 ? "" : decTxt(b)) + "t.", "Résous " + h1 + " − " + a + "t = " + decTxt(h2) + " − " + (b === 1 ? "" : decTxt(b)) + "t."], "a) " + M(h1 + " - " + 2 * a + " = " + (h1 - 2 * a)) + " cm. b) " + M(h1 + " - " + a + "t = " + dec(h2) + " - " + (b === 1 ? "" : dec(b)) + "t") + " donne " + M(dec(a - b) + "t = " + dec(h1 - h2)) + ", " + M("t = " + t) + " h. c) " + M(h1 + " - " + a * t + " = " + (h1 - a * t)) + " cm."); }],
    /* 26.11 soir (agent defis3) : eqfrac et bicarre tirés au hasard, 3 contextes (avant : un seul énoncé, valeurs choisies dans une courte liste). */
    eqfrac: [() => { const [cx, txt, u, L] = pk([["robinets", "Un robinet remplit une cuve en # h ; un autre la remplit en # h. On les ouvre ensemble.", "h", [[3, 6], [4, 12], [2, 3], [6, 3], [10, 15], [4, 6], [2, 6], [5, 20]]],
        ["imprimantes", "Une imprimante imprime un lot de brochures en # min ; une autre, plus lente, en # min. On partage le travail entre les deux, qui impriment en même temps.", "min", [[20, 30], [30, 60], [12, 24], [15, 30], [40, 60], [10, 15]]],
        ["peintres", "Lina peint une clôture seule en # h ; Noé la peindrait seul en # h. Ils peignent ensemble.", "h", [[3, 6], [4, 12], [6, 12], [2, 3], [10, 15], [5, 20]]]]), [a, b] = pk(L), t = (a * b) / (a + b);
      let k = 0; const q = txt.replace(/#/g, () => [a, b][k++]), w = cx === "imprimantes" ? ["en 1 min par la première", "en 1 min par les deux", "Durée pour imprimer le lot ensemble (min)"] : cx === "peintres" ? ["en 1 h par Lina", "en 1 h par les deux", "Durée pour peindre la clôture ensemble (h)"] : ["en 1 h par le premier", "en 1 h par les deux ensemble", "Durée pour remplir la cuve ensemble (h)"];
      return Object.assign(Pb(q, [["a) Fraction du travail faite " + w[0], 1 / a], ["b) Fraction faite " + w[1], 1 / a + 1 / b], ["c) " + w[2], t]],
        ["En 1 " + u + ", le premier fait " + M("\\frac{1}{" + a + "}") + " du travail.", "Résous " + M("\\frac{t}{" + a + "} + \\frac{t}{" + b + "} = 1") + "."], "a) " + M("\\frac{1}{" + a + "}") + ". b) " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = " + frac(a + b, a * b)) + ". c) " + M("\\frac{t}{" + a + "} + \\frac{t}{" + b + "} = 1 \\iff t = " + tn(t)) + " " + u + "."), { ctx: cx }); }],
    eqspec: [() => { const a = R.int(2, 9), m = pk([2, 3]);
      return Pb("Programme : « Choisis un nombre. Ajoute " + a + ". Multiplie par " + m + ". Retire " + m + " fois le nombre de départ. »", [["a) Résultat pour 5", m * a], ["b) Résultat pour −3", m * a], ["c) Combien de nombres donnent " + (m * a + 1) + " ?", 0]],
        ["Écris le programme avec n : " + m + "(n + " + a + ") − " + m + "n.", "c) Résous " + m + "(n + " + a + ") − " + m + "n = " + (m * a + 1) + "."], "a) et b) " + M(m * a) + " : " + M(m + "(n + " + a + ") - " + m + "n = " + m * a) + " pour tout " + M("n") + ". c) " + M(m * a + " = " + (m * a + 1)) + " est faux : aucun nombre, donc 0."); }],
    formule: [() => { const C1 = pk([20, 25, 30, 35, 40]), F2 = pk([212, 50, 68, 86, 104]);
      return Pb("La température en degrés Fahrenheit vaut " + M("F = \\frac{9C}{5} + 32") + ", avec " + M("C") + " en degrés Celsius.", [["a) F pour C = " + C1, (9 * C1) / 5 + 32], ["b) C pour F = " + F2, ((F2 - 32) * 5) / 9], ["c) Température où C et F sont égaux", -40]],
        ["b) Isole C : C = 5(F − 32)/9.", "c) Résous x = 9x/5 + 32."], "a) " + M("\\frac{9 \\cdot " + C1 + "}{5} + 32 = " + ((9 * C1) / 5 + 32)) + ". b) " + M("C = \\frac{5(" + F2 + " - 32)}{9} = " + tn(((F2 - 32) * 5) / 9)) + ". c) " + M("x = \\frac{9x}{5} + 32 \\iff -\\frac{4x}{5} = 32 \\iff x = -40") + "."); }],
    probeq: [() => { const a = pk([8, 9, 10, 12]), b = pk([4, 5, 6].filter((v) => v < a)), x = R.int(10, 25), A = (a - b) * x;
      return Pb("Un musée propose l'entrée à " + a + " CHF, ou un abonnement de " + A + " CHF qui fait payer l'entrée " + b + " CHF.", [["a) Prix de 10 entrées sans abonnement (CHF)", 10 * a], ["b) Nombre d'entrées pour lequel les deux formules coûtent autant", x], ["c) Prix payé alors (CHF)", a * x]],
        ["Sans abonnement : " + M(a + "x") + " ; avec : " + M(A + " + " + b + "x") + ".", "Résous " + M(a + "x = " + A + " + " + b + "x") + "."], "a) " + 10 * a + " CHF. b) " + M((a - b) + "x = " + A) + ", " + M("x = " + x) + ". c) " + M(a + " \\cdot " + x + " = " + a * x) + " CHF : au-delà, l'abonnement est plus avantageux."); }],
    eq2fact: [() => { const T = pk([3, 4, 5]), h0 = 5 * T * T, t2 = T - 1;
      return Pb("On lâche une bille du haut d'une tour de " + h0 + " m. Sa hauteur est " + M("h = " + h0 + " - 5t^2") + " (m, " + M("t") + " en s).", [["a) Hauteur après 1 s (m)", h0 - 5], ["b) Instant où elle touche le sol (s)", T], ["c) Instant où elle est à " + (h0 - 5 * t2 * t2) + " m (s)", t2]],
        ["b) Résous " + h0 + " − 5t² = 0 (t positif).", "c) Résous " + h0 + " − 5t² = " + (h0 - 5 * t2 * t2) + "."], "a) " + (h0 - 5) + " m. b) " + M("t^2 = " + T * T) + ", " + M("t = " + T) + " s (" + M("t = -" + T) + " refusé). c) " + M("5t^2 = " + 5 * t2 * t2) + ", " + M("t = " + t2) + " s."); }],
    eq2: [() => { let a, b, c; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); } while (new Set([a, -b, c]).size < 3);
      return Pb("On considère l'équation " + M("(" + xm(a) + ")(" + L(1, b) + ")(" + xm(c) + ") = 0") + ".", [["a) Nombre de solutions", 3], ["b) Plus grande solution", Math.max(a, -b, c)], ["c) Somme des solutions", a - b + c]],
        ["Un produit est nul si l'un de ses facteurs est nul.", "Les solutions : " + a + ", " + -b + " et " + c + "."], "a) 3 : chaque facteur donne une solution. b) " + Math.max(a, -b, c) + ". c) " + M(a + " + " + P(-b) + " + " + P(c) + " = " + (a - b + c)) + "."); }],
    eq2disc: [() => { let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q); const b = -(p + q), c = p * q;
      return Pb("On considère " + M(T2(1, b, c) + " = 0") + ".", [["a) Discriminant Δ", b * b - 4 * c], ["b) Plus petite solution", Math.min(p, q)], ["c) Valeur de " + M("k") + " pour que " + M("x^2 " + (b < 0 ? "- " + -b : "+ " + b) + "x + k = 0") + " ait une seule solution", (b * b) / 4]],
        ["\\(\\Delta = b^2 - 4ac\\).", "c) Une seule solution quand \\(\\Delta = 0\\)."], "a) " + M("\\Delta = " + (b * b - 4 * c)) + ". b) " + M(Math.min(p, q)) + ". c) " + M(b * b + " - 4k = 0 \\iff k = " + tn((b * b) / 4)) + "."); }],
    probeq2: [() => { const w = pk([12, 15, 20]), h = pk([8, 10]), x = pk([2, 3, 4]), A = (w + 2 * x) * (h + 2 * x);
      return Pb("Une photo de " + w + " cm sur " + h + " cm est entourée d'un cadre de largeur " + M("x") + ". L'ensemble mesure " + A + " cm².", [["a) Aire de la photo (cm²)", w * h], ["b) Largeur du cadre (cm)", x], ["c) Aire du cadre seul (cm²)", A - w * h]],
        ["(" + w + " + 2x)(" + h + " + 2x) = " + A + ".", "Garde la solution positive."], "a) " + w * h + " cm². b) " + M("4x^2 + " + 2 * (w + h) + "x - " + (A - w * h) + " = 0") + ", " + M("x = " + x) + " cm. c) " + (A - w * h) + " cm²."); }],
    eq3: [() => { let p, q; do { p = R.int(1, 7); q = R.int(1, 7); } while (p === q);
      return Pb("On considère " + M(poly([1, -(p + q), p * q, 0]) + " = 0") + ".", [["a) Nombre de solutions", 3], ["b) Plus grande solution", Math.max(p, q)], ["c) Somme des solutions", p + q]],
        ["Mets " + M("x") + " en évidence, puis factorise le trinôme.", M("x(x - " + p + ")(x - " + q + ") = 0") + "."], "a) 3 : " + SS([0, p, q]) + ". b) " + Math.max(p, q) + ". c) " + (p + q) + "."); }],
    bicarre: [
      () => { const p = R.int(1, 4), neg = R.rand() < 0.4, q = neg ? R.int(1, 9) : p + R.int(1, 3), X1 = neg ? -q : p * p, X2 = neg ? p * p : q * q, n = neg ? 2 : 4;
        return Object.assign(Pb("On considère " + M(poly([1, 0, -(X1 + X2), 0, X1 * X2]) + " = 0") + " et l'on pose " + M("X = x^2") + ".", [["a) Plus petite valeur de X", X1], ["b) Plus grande valeur de X", X2], ["c) Nombre de solutions x", n]],
          [M("X^2 " + (X1 + X2 < 0 ? "+ " + -(X1 + X2) : "- " + (X1 + X2)) + "X " + (X1 * X2 < 0 ? "- " + -(X1 * X2) : "+ " + X1 * X2) + " = 0") + " : cherche deux nombres de somme " + (X1 + X2) + " et de produit " + X1 * X2 + ".", "Chaque " + M("X") + " positif donne deux valeurs de " + M("x") + " ; un " + M("X") + " négatif n'en donne aucune (" + M("x^2 \\ge 0") + ")."],
          "a) " + X1 + ". b) " + X2 + ". c) " + n + " : " + (neg ? M("x^2 = " + X1) + " est impossible, il reste " + SS([-p, p]) : SS([-q, -p, p, q])) + "."), { ctx: neg ? "bicarre-2" : "bicarre-4" }); },
      () => { const [p, q, d] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]), A = p * q;
        return Object.assign(Pb("Un rectangle a une aire de " + M(A) + " cm² et une diagonale de " + M(d) + " cm. On note " + M("x") + " sa largeur : sa longueur vaut " + M("\\frac{" + A + "}{x}") + ", et Pythagore donne " + M("x^4 - " + d * d + "x^2 + " + A * A + " = 0") + ".", [["a) Plus petite valeur de " + M("X = x^2"), p * p], ["b) Largeur du rectangle (cm)", p], ["c) Longueur du rectangle (cm)", q]],
          ["Pose " + M("X = x^2") + " : " + M("X^2 - " + d * d + "X + " + A * A + " = 0") + ".", "Les deux valeurs positives de " + M("x") + " sont la largeur et la longueur."],
          M("X^2 - " + d * d + "X + " + A * A + " = 0") + " donne " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ". a) " + p * p + ". b) " + M("x = \\sqrt{" + p * p + "} = " + p) + " cm. c) " + M("\\frac{" + A + "}{" + p + "} = " + q) + " cm."), { ctx: "rectangle" }); },
      () => { let p, q; do { p = R.int(2, 8); q = R.int(3, 9); } while (p >= q);
        return Object.assign(Pb("Le produit de deux nombres positifs vaut " + M(p * q) + " et la somme de leurs carrés vaut " + M(p * p + q * q) + ". En notant " + M("x") + " l'un d'eux, on obtient " + M("x^4 - " + (p * p + q * q) + "x^2 + " + p * p * q * q + " = 0") + ".", [["a) Plus grande valeur de " + M("X = x^2"), q * q], ["b) Le plus grand des deux nombres", q], ["c) Le plus petit des deux nombres", p]],
          ["L'autre nombre vaut " + M("\\frac{" + p * q + "}{x}") + " : " + M("x^2 + \\left(\\frac{" + p * q + "}{x}\\right)^2 = " + (p * p + q * q)) + ".", "Pose " + M("X = x^2") + ", résous, puis garde les racines positives."],
          M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + " : " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ". a) " + q * q + ". b) " + q + ". c) " + p + " (vérification : " + M(p + " \\cdot " + q + " = " + p * q) + ")."), { ctx: "nombres" }); },
    ],
    eqirr: [() => { const d1 = pk([18, 32, 50, 72]), v2 = pk([40, 60, 100]);
      return Pb("D'après la longueur " + M("d") + " (en m) de ses traces de freinage, la vitesse d'une voiture est environ " + M("v = \\sqrt{200d}") + " (en km/h).", [["a) v pour d = " + d1 + " m", Math.sqrt(200 * d1)], ["b) d pour v = " + v2 + " km/h (m)", (v2 * v2) / 200], ["c) Si d est multipliée par 4, v est multipliée par…", 2]],
        ["b) Résous √(200d) = " + v2 + " : élève au carré.", "c) √(200 · 4d) = 2√(200d)."], "a) " + M("\\sqrt{" + 200 * d1 + "} = " + Math.sqrt(200 * d1)) + " km/h. b) " + M("200d = " + v2 * v2 + " \\iff d = " + tn((v2 * v2) / 200)) + " m. c) 2, car " + M("\\sqrt{4} = 2") + "."); }],
  };

  // « Trouve l'erreur » (24.11, chantier I, suite) : division par x (solution perdue), formule mal retournée.
  const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
  EPN[2].push(() => { const a = pk([1, 1, 2, 3]), r = pk([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), w = camarade(), ax = (a === 1 ? "" : a) + "x";
    return Qs(w + " résout " + M(ax + "^2 = " + a * r + "x") + " : « je divise les deux membres par " + M("x") + " : " + M(ax + " = " + a * r) + (a === 1 ? "" : ", donc " + M("x = " + r)) + " ». Trouve l'erreur." + ASK /* 02.12 (revue n° 2) : pas de « donc x = r » répété quand a = 1, consigne une seule fois (ASK) */, [0, r],
      "Erreur : on ne peut pas diviser par " + M("x") + " sans savoir s'il est nul, et justement " + M("x = 0") + " est solution. On ramène tout à gauche et on factorise : " + M(ax + "^2 " + sgn(-a * r) + "x = 0 \\iff x(" + ax + sgn(-a * r) + ") = 0") + ", donc " + SS([0, r]) + ".",
      { ctx: "erreur", guide: [GS("Ramène tout à gauche et mets " + M("x") + " en évidence. Quelle solution la division par " + M("x") + " a-t-elle fait perdre ?", 0, M("x(" + ax + sgn(-a * r) + ") = 0") + " : " + M("x = 0") + " est solution."), GSet("Toutes les solutions ?", [0, r], SS([0, r]) + ".")],
        traps: [TS([r], "C'est la réponse de " + w + " : en divisant par " + M("x") + ", on a perdu la solution " + M("x = 0") + ".")] }); });
  FORMULE[2].push(() => { const w = camarade(), c = pk([
      ["v = \\frac{d}{t}", "t", "d/v", "\\frac{d}{v}", "v*d", "v \\cdot d", [["Multiplie les deux membres par " + M("t") + " : " + M("v \\cdot t") + " = ?", "d", "d"], ["Divise par " + M("v") + " : " + M("t") + " = ?", "d/v", "\\frac{d}{v}"]], "vitesse"],
      ["A = \\frac{b \\cdot h}{2}", "h", "2*a/b", "\\frac{2A}{b}", "a/(2*b)", "\\frac{A}{2b}", [["Multiplie les deux membres par 2 : " + M("2A") + " = ?", "b*h", "b \\cdot h"], ["Divise par " + M("b") + " : " + M("h") + " = ?", "2*a/b", "\\frac{2A}{b}"]], "triangle"],
      ["I = \\frac{U}{R}", "R", "u/i", "\\frac{U}{I}", "u*i", "U \\cdot I", [["Multiplie les deux membres par " + M("R") + " : " + M("I \\cdot R") + " = ?", "u", "U"], ["Divise par " + M("I") + " : " + M("R") + " = ?", "u/i", "\\frac{U}{I}"]], "ohm"]]);
    return Qx("Dans la formule " + M(c[0]) + ", " + w + " isole " + M(c[1]) + " : « " + M(c[1] + " = " + c[5]) + " ». Trouve l'erreur, puis exprime correctement " + M(c[1]) + " (écris par exemple « " + c[1] + " = … » ou seulement l'expression).", c[2],
      "Erreur : " + M(c[1]) + " est au dénominateur ; on ne peut pas simplement « faire passer » les lettres. On multiplie d'abord par le dénominateur, puis on divise : " + M(c[1] + " = " + c[3]) + ". Contrôle : en remplaçant dans " + M(c[0]) + ", on retrouve une égalité vraie.",
      { ctx: "erreur", guide: c[6].map(([ask, e, t]) => GX(ask, e, M(t) + ".")), traps: [TX(c[4], "C'est la formule de " + w + " : vérifie avec des nombres, elle ne redonne pas " + M(c[0]) + ".")] }); });

  /* 26.11 soir (agent defisch) : eq1, probeq, probeq2 passés de 1 à 3 contextes (tag ctx, oracle par contexte dans
     tests/recalc_oracles.js). Notions communes avec la France : aucun lieu suisse (CHF devient € par frLocal). */
  {
    const CXQ = (cx, q) => Object.assign(q, { ctx: cx }), W0 = (id, cx) => { const f = PROBS[id][0]; PROBS[id][0] = () => CXQ(cx, f()); };
    W0("eq1", "bougies"); W0("probeq", "musee"); W0("probeq2", "cadre");
    PROBS.eq1.push(
      () => { let hA, a, b, t, hB; do { hA = pk([600, 750, 900]); a = pk([30, 40, 50]); b = pk([10, 15, 20]); t = R.int(5, 12); hB = hA - (a - b) * t; } while (hB <= 100 || hA - a * t < 60);
        return CXQ("citernes", Pb("Deux citernes se vident en même temps. La citerne A contient " + M(hA) + " L et perd " + a + " L par minute ; la citerne B contient " + M(hB) + " L et perd " + b + " L par minute.",
          [["a) Volume dans A après 3 minutes (L)", hA - 3 * a], ["b) Au bout de combien de minutes contiennent-elles le même volume ?", t], ["c) Quel est alors ce volume (L) ?", hA - a * t]],
          ["Volume de A : " + hA + " − " + a + "t ; de B : " + hB + " − " + b + "t.", "Résous " + hA + " − " + a + "t = " + hB + " − " + b + "t."],
          "a) " + M(hA + " - 3 \\cdot " + a + " = " + (hA - 3 * a)) + " L. b) " + M(hA + " - " + a + "t = " + hB + " - " + b + "t") + " donne " + M((a - b) + "t = " + (hA - hB)) + ", " + M("t = " + t) + " min. c) " + M(hA + " - " + a * t + " = " + (hA - a * t)) + " L.")); },
      () => { let A0, a, b, t, B0; do { a = pk([15, 20, 25]); b = pk([5, 8, 10]); t = R.int(6, 15); A0 = 10 * R.int(2, 12); B0 = A0 + (a - b) * t; } while (B0 > 400);
        const nm = pk([["Lina", "Tom"], ["Mia", "Noé"], ["Zoé", "Sam"]]);
        return CXQ("economies", Pb(nm[0] + " a " + A0 + " CHF dans sa tirelire et y ajoute " + a + " CHF chaque semaine. " + nm[1] + " a " + B0 + " CHF et y ajoute " + b + " CHF chaque semaine.",
          [["a) Somme de " + nm[0] + " après 4 semaines (CHF)", A0 + 4 * a], ["b) Au bout de combien de semaines ont-ils la même somme ?", t], ["c) Quelle est alors cette somme (CHF) ?", A0 + a * t]],
          ["Somme de " + nm[0] + " : " + M(A0 + " + " + a + "t") + " ; de " + nm[1] + " : " + M(B0 + " + " + b + "t") + ".", "Résous " + M(A0 + " + " + a + "t = " + B0 + " + " + b + "t") + "."],
          "a) " + M(A0 + " + 4 \\cdot " + a + " = " + (A0 + 4 * a)) + " CHF. b) " + M(A0 + " + " + a + "t = " + B0 + " + " + b + "t") + " donne " + M((a - b) + "t = " + (B0 - A0)) + ", " + M("t = " + t) + " semaines. c) " + M(A0 + " + " + a * t + " = " + (A0 + a * t)) + " CHF.")); });
    PROBS.probeq.push(
      () => { let p1, p2, F1, x, F2; do { p1 = pk([0.45, 0.5, 0.6]); p2 = pk([0.25, 0.3]); F1 = pk([40, 50, 60]); x = pk([150, 200, 250, 300]); F2 = +(F1 + (p1 - p2) * x).toFixed(6); } while (!Number.isInteger(F2));
        return CXQ("voiture", Pb("Pour louer une voiture une journée, l'agence A demande " + F1 + " CHF plus " + M(dec(p1)) + " CHF par km ; l'agence B demande " + F2 + " CHF plus " + M(dec(p2)) + " CHF par km.",
          [["a) Prix chez A pour 100 km (CHF)", +(F1 + 100 * p1).toFixed(6)], ["b) Nombre de km pour lequel les deux agences coûtent autant", x], ["c) Prix payé alors (CHF)", +(F1 + p1 * x).toFixed(6)]],
          ["Chez A : " + M(F1 + " + " + dec(p1) + "x") + " ; chez B : " + M(F2 + " + " + dec(p2) + "x") + ".", "Résous " + M(F1 + " + " + dec(p1) + "x = " + F2 + " + " + dec(p2) + "x") + "."],
          "a) " + M(F1 + " + 100 \\cdot " + dec(p1) + " = " + dec(+(F1 + 100 * p1).toFixed(6))) + " CHF. b) " + M(dec(+(p1 - p2).toFixed(6)) + "x = " + (F2 - F1)) + ", " + M("x = " + x) + " km. c) " + M(F1 + " + " + dec(p1) + " \\cdot " + x + " = " + dec(+(F1 + p1 * x).toFixed(6))) + " CHF : au-delà, l'agence B est plus avantageuse.")); },
      () => { let f1, a, f2, b, x; do { a = pk([1.2, 1.3, 1.5]); b = pk([0.6, 0.7, 0.8]); f1 = pk([30, 40, 50]); x = pk([100, 150, 200, 250]); f2 = +(f1 + (a - b) * x).toFixed(6); } while (!Number.isInteger(f2));
        return CXQ("imprimerie", Pb("Pour imprimer des affiches, l'imprimerie A facture " + f1 + " CHF de frais fixes plus " + M(dec(a)) + " CHF par affiche ; l'imprimerie B facture " + f2 + " CHF de frais fixes plus " + M(dec(b)) + " CHF par affiche.",
          [["a) Prix chez A pour 50 affiches (CHF)", +(f1 + 50 * a).toFixed(6)], ["b) Nombre d'affiches pour lequel les deux imprimeries coûtent autant", x], ["c) Prix payé alors (CHF)", +(f1 + a * x).toFixed(6)]],
          ["Chez A : " + M(f1 + " + " + dec(a) + "x") + " ; chez B : " + M(f2 + " + " + dec(b) + "x") + ".", "Résous " + M(f1 + " + " + dec(a) + "x = " + f2 + " + " + dec(b) + "x") + "."],
          "a) " + M(f1 + " + 50 \\cdot " + dec(a) + " = " + dec(+(f1 + 50 * a).toFixed(6))) + " CHF. b) " + M(dec(+(a - b).toFixed(6)) + "x = " + (f2 - f1)) + ", " + M("x = " + x) + ". c) " + M(f1 + " + " + dec(a) + " \\cdot " + x + " = " + dec(+(f1 + a * x).toFixed(6))) + " CHF.")); });
    PROBS.probeq2.push(
      () => { const n = R.int(8, 25);
        return CXQ("consecutifs", Pb("Le produit de deux nombres entiers positifs consécutifs vaut " + M(n * (n + 1)) + ". On note " + M("x") + " le plus petit : " + M("x(x + 1) = " + n * (n + 1)) + ".",
          [["a) Le plus petit des deux nombres", n], ["b) Le plus grand des deux nombres", n + 1], ["c) Somme de leurs carrés", n * n + (n + 1) * (n + 1)]],
          [M("x^2 + x - " + n * (n + 1) + " = 0") + " : cherche deux nombres de produit −" + n * (n + 1) + " et de somme 1.", "Garde la solution positive."],
          M("x^2 + x - " + n * (n + 1) + " = (x - " + n + ")(x + " + (n + 1) + ") = 0") + " : " + M("x = " + n) + " (l'autre solution est négative). a) " + n + ". b) " + (n + 1) + ". c) " + M(n + "^2 + " + (n + 1) + "^2 = " + (n * n + (n + 1) * (n + 1))) + ".")); },
      () => { const c = R.int(6, 20), x = R.int(2, 6), D = x * (2 * c + x);
        return CXQ("carre", Pb("On agrandit un carré de " + c + " cm de côté en allongeant chaque côté de " + M("x") + " cm. Son aire augmente alors de " + D + " cm².",
          [["a) Aire du carré de départ (cm²)", c * c], ["b) Allongement x (cm)", x], ["c) Périmètre du nouveau carré (cm)", 4 * (c + x)]],
          ["(" + c + " + x)² − " + c * c + " = " + D + ".", "Développe : x² + " + 2 * c + "x − " + D + " = 0, puis garde la solution positive."],
          "a) " + c * c + " cm². b) " + M("x^2 + " + 2 * c + "x - " + D + " = (x - " + x + ")(x + " + (2 * c + x) + ") = 0") + ", " + M("x = " + x) + " cm. c) " + M("4 \\cdot " + (c + x) + " = " + 4 * (c + x)) + " cm.")); });
  }

  // ===================== Enregistrement =====================
  const ALL = { eq1: EQ1, eqfrac: EQF, eqspec: SPE, formule: FORMULE, probeq: PRQ, eq2fact: E2F, eq2: EPN, eq2disc: DIS, probeq2: PRQ2, eq3: EQ3, bicarre: BIC, eqirr: IRR };
  /* 29.11 (Équations 1 de 11e) : outils et formes repris par le morceau « @paquet 11 » en fin de fichier. */
  globalThis.EQ1C = { Qv, Qs, Qx, GX, GSet, TV, TS, TN, TA, TX, L, P, sgn, tn, SS, ASKS, camarade, F: { eq1: EQ1, eqfrac: EQF, formule: FORMULE, probeq: PRQ } };
  for (const [id, lv] of Object.entries(ALL)) {
    GEN[id] = (d) => pk(lv[Math.min(Math.max(d, 1), 3)])();
    if (typeof VAR !== "undefined") VAR[id] = {};
    if (typeof PROB !== "undefined") delete PROB[id];
    PROB_EXTRA[id] = PROBS[id];
  }
  Object.assign(HINTS_EXTRA, {
    eq1: "Même opération des deux côtés : les x d'un côté, les nombres de l'autre, puis on divise par le coefficient (avec son signe).",
    eqfrac: "Multiplie chaque terme des deux membres par le dénominateur commun ; un « − » devant une fraction porte sur tout son numérateur.",
    eqspec: "Si les \\(x\\) disparaissent : égalité fausse → aucune solution ; égalité vraie → tous les nombres. \\(x = 0\\) est une vraie solution.",
    formule: "La lettre cherchée est l'inconnue : on défait les opérations de l'extérieur vers l'intérieur, les mêmes des deux côtés.",
    probeq: "Choisis l'inconnue, traduis l'énoncé en équation, résous, puis vérifie la réponse dans l'énoncé.",
    eq2fact: "Ramène à « … = 0 », factorise, puis annule chaque facteur. Ne divise jamais par x.",
    eq2: "Un produit est nul si (et seulement si) l'un de ses facteurs est nul — mais seulement avec 0 de l'autre côté.",
    eq2disc: "Δ = b² − 4ac ; Δ > 0 : x = (−b ± √Δ) / 2a ; Δ = 0 : x = −b / 2a ; Δ < 0 : aucune solution.",
    probeq2: "Pose l'inconnue, écris l'équation, ramène à ax² + bx + c = 0, résous et garde les solutions qui ont un sens.",
    eq3: "Mets \\(x\\) (ou \\(x^2\\)) en évidence, factorise ce qui reste, puis annule chaque facteur.",
    bicarre: "Pose \\(X = x^2\\), résous en \\(X\\), puis reviens à \\(x\\) : \\(x^2 = X\\) donne \\(\\pm\\sqrt{X}\\) si \\(X \\ge 0\\), rien si \\(X < 0\\).",
    eqirr: "Isole la racine, élève au carré, résous, puis vérifie chaque solution dans l'équation de départ.",
  });
  if (typeof COMPS !== "undefined") Object.assign(COMPS, {
    eq1: ["Résoudre une équation du 1er degré", "Résoudre avec parenthèses, décimaux, développements", "Résoudre avec des lettres ou un paramètre"],
    eqfrac: ["Résoudre avec une fraction simple", "Résoudre avec deux fractions, produit en croix", "Résoudre avec plusieurs numérateurs"],
    eqspec: ["Reconnaître aucune solution, tous les nombres, x = 0", "Cas particuliers avec parenthèses", "Choisir un paramètre"],
    formule: ["Transformer une formule simple", "Transformer une formule en deux étapes", "Transformer une formule avec carré ou inverse"],
    probeq: ["Mettre en équation un problème simple", "Mettre en équation (pourcentages, fractions)", "Mettre en équation un problème en plusieurs étapes"],
    eq2fact: ["Résoudre x² = a, x² = kx, un trinôme simple", "Résoudre par mise en évidence ou trinôme", "Résoudre en factorisant au maximum"], /* 29.11 : trinôme dès le niveau 1 */
    eq2: ["Utiliser le produit nul", "Produit nul à trois facteurs", "Ramener à un produit nul"],
    eq2disc: ["Calculer Δ et résoudre", "Résoudre avec a ≠ 1 ou Δ = 0", "Racines irrationnelles, paramètre, somme des solutions"] /* 29.11 : « Viète » = la formule (MER), pas la somme */,
    probeq2: ["Problème du 2e degré simple", "Problème du 2e degré (géométrie, mouvement)", "Problème du 2e degré en plusieurs étapes"],
    eq3: ["Résoudre par mise en évidence", "Mise en évidence et trinôme", "Groupements et racines"],
    bicarre: ["Résoudre une bicarrée simple", "Bicarrée avec valeurs de X négatives", "Bicarrée avec racines ou substitution"],
    eqirr: ["Résoudre √(…) = nombre", "Rejeter une solution parasite", "Isoler, élever au carré deux fois"],
  });
  /* 29.11 (décision de l'enseignant) : « formule de Viète » aussi en 1re Collège (la 11e l'a dans son @paquet 11) */
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  (CO_X.txt[12] = CO_X.txt[12] || {}).eq2disc = Object.assign(CO_X.txt[12].eq2disc || {}, { label: "Équations du 2e degré (formule de Viète)" });
})();

// @paquet 11s (02.12, DECOUPE_0212 de build.py : avant 11) — Équations 1 de 11e (29.11, /contenu, mission « Équations 1 prêt pour le test »)
/* ===================== 29.11 : Équations 1 de 11e (eq1, eqfrac, formule, probeq) =====================
   Calibré sur le PER (33-EQ1, 33-EQ4, 33-EQ7) et les MER 11e (FA236–FA289 : FA253–FA255 « Dix équations », FA267, FA275,
   FA281 « Avec attention », FA282 « Avec des fractions », FA284–FA285 formules, FA239, FA259–FA266, FA279) : il n'y a pas
   encore de dossier d'exercices classe pilote sur les équations. Règle de l'enseignant (28–29.11, modèle : factor) : les niveaux règlent
   la DIFFICULTÉ, chaque niveau MÉLANGE les techniques. En 11e, les formes du Collège (sans q.co) sont écartées (CO_X.hors[11]) :
   la 11e tire seulement les formes ci-dessous (formes du Collège et de 10e reprises, et formes nouvelles), toutes q.co = [11].
   Techniques (TECH, grille « Je sais… » et test complet du Jour J) et compétences par niveau (COMPS) propres à la 11e :
   accesseurs qui lisent le profil de l'élève (comme TXT_CO). Sous-groupes du Jour J « Équations 1 / 2 » (JJ_SUB). */
(function () {
  if (typeof EQ1C === "undefined" || typeof VARX === "undefined") return;
  const { Qv, Qs, Qx, GX, GSet, TV, TS, TN, TA, TX, L, P, sgn, tn, SS, ASKS, camarade, F } = EQ1C;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const G = (a, b) => (b ? G(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a * b) / G(a, b);
  const S0 = [-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]; // solutions entières, jamais 0 ni ±1
  /* « 2x = 8, donc x = 4 » ; avec un coefficient 1, les formes reprises écrivaient « x = 4, donc x = 4 » : doublon retiré */
  const dd = (t) => typeof t === "string" ? t.replace(/\\\(1?([a-zA-Z]) = ([^\\]{1,24}?)\\\)(?:,? (?:donc|et|soit) )\\\(\1 = \2\\\)/g, "\\($1 = $2\\)") : t;
  const C11 = (f) => () => { const q = f(); if (q) { q.co = [11]; q.sol = dd(q.sol); if (q.guide) q.guide.forEach((g) => (g.sol = dd(g.sol))); } return q; };
  /* Une seule entrée VARX par niveau, qui tire parmi les formes de 11e, marquée f.co = [11] et f.only (Engine.build) : la 11e
     ne tire qu'elle, les autres classes ne la voient pas (leur tirage reste celui d'avant). */
  const add = (id, lv, fns) => { const f = C11(() => pk(fns)()); f.co = [11]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); };
  /* formes de 10e (variantes.js, « nickel » 10e, MER 10e) reprises en 11e : repérées par leur étiquette ctx */
  const from10 = (id, lv, cx) => ((VARX[id] && VARX[id][lv]) || []).filter((f) => { try { const q = f(); return q && (q.co || []).includes(10) && cx.includes(q.ctx); } catch (e) { return false; } });
  const ok = (t, s) => isFinite(t.v) && Math.abs(t.v - s) > 1e-9;

  // ===================== eq1 =====================
  const E = F.eq1;
  /* niveau 1 (cas directs) : regrouper, négatifs, solution fractionnaire, décimaux, une parenthèse, cas particuliers, x² qui
     s'éliminent, trouver l'erreur */
  const paren1 = () => { let a, b, c, s, d; do { a = R.int(2, 6); c = R.int(1, a + 3); b = nz(-6, 6); s = pk(S0); d = a * (s + b) - c * s; } while (a === c || Math.abs(a - c) === 1 || d === 0 || Math.abs(d) > 40);
    return Qv("Résous : " + M(a + "(" + L(1, b) + ") = " + L(c, d)) + ".", s, "On développe : " + M(L(a, a * b) + " = " + L(c, d)) + ", puis on regroupe : " + M(L(a - c, 0) + " = " + (d - a * b)) + ", donc " + M("x = " + s) + ".",
      { ctx: "paren1", guide: [GS("Développe " + M(a + "(" + L(1, b) + ")") + " : quel est le nombre seul ?", a * b, M(a + " \\cdot " + P(b) + " = " + a * b) + "."), GS("Regroupe : " + M(L(a - c, 0) + " = \\ ?"), d - a * b, M(d + sgn(-a * b) + " = " + (d - a * b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
        traps: [TV((d - b) / (a - c), "Tu n'as multiplié que le premier terme : le facteur " + a + " multiplie <b>chaque</b> terme de la parenthèse."), TV((d + a * b) / (a - c), "Le nombre " + M(a * b) + " change de membre : on le soustrait des deux côtés.")].filter((t) => ok(t, s)) }); };
  const cas1 = () => { const w = pk(["zero", "none", "all"]), a = R.int(2, 9), b = nz(-12, 12);
    if (w === "zero") { let c; do c = R.int(2, 12); while (c === a); return Qs("Résous : " + M(L(a, b) + " = " + L(c, b)) + "." + ASKS, [0], (b > 0 ? "On soustrait " + b : "On ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = " + L(c, 0)) + ", donc " + M(L(a - c, 0) + " = 0") + " et " + M("x = 0") + " : 0 est une vraie solution.",
      { ctx: "cas-zero", guide: [GS("Après avoir regroupé les " + M("x") + " à gauche : " + M(L(a - c, 0) + " = \\ ?"), 0, M(L(a - c, 0) + " = 0") + "."), GSet("Solution(s) ?", [0], SS([0]) + ".")], traps: [TN("Tu as répondu « aucune » : l'égalité qui reste a bien une solution, cherche-la."), TA("Tu as répondu « tous » : teste " + M("x = 1") + " dans l'équation.")] }); }
    let c; do c = nz(-12, 12); while (c === b);
    if (w === "none") return Qs("Résous : " + M(L(a, b) + " = " + c + " + " + L(a, 0)) + "." + ASKS, [], "On soustrait " + M(L(a, 0)) + " des deux côtés : il reste " + M(b + " = " + c) + ", ce qui est faux. Aucun nombre ne convient : " + M("S = \\varnothing") + ".",
      { ctx: "cas-aucune", guide: [GS("Soustrais " + M(L(a, 0)) + " des deux côtés : il reste « " + M(b + " = \\ ?") + " »", c, M(b + " = " + c) + " : c'est faux."), GSet("Solution(s) ?", [], M("S = \\varnothing") + ".")], traps: [TS([0], "Remplace " + M("x") + " par 0 dans l'équation de départ : les deux membres sont-ils égaux ?"), TA("Tu as répondu « tous » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle vraie ?")] });
    const k = R.int(2, 5), m = nz(-6, 6);
    return Qs("Résous : " + M(k + "(" + L(1, m) + ") = " + L(k, k * m)) + "." + ASKS, [], "On développe : " + M(L(k, k * m) + " = " + L(k, k * m)) + " : les deux membres sont égaux pour tout " + M("x") + ". Tous les nombres sont solutions.",
      { all: true, ctx: "cas-tous", guide: [GS("Développe le membre de gauche : quel est le nombre seul ?", k * m, M(k + "(" + L(1, m) + ") = " + L(k, k * m)) + " : c'est le membre de droite."), GSet("Solution(s) ?", [], "Tous les nombres.", true)], traps: [TS([0], "Tu n'as donné que 0 : teste d'autres nombres (1, 5, −3…) dans l'équation."), TN("Tu as répondu « aucune » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle fausse ?")] }); };
  const carres1 = () => { const a = pk([2, 3, 4, 5, 6, 7, -2, -3, -4, -5]), s = pk(S0), b = a * s;
    return Qv("Résous : " + M("x(" + L(1, a) + ") = x^2" + sgn(b)) + ".", s, "On développe : " + M("x^2" + sgn(a) + "x = x^2" + sgn(b)) + " ; les " + M("x^2") + " s'éliminent : " + M(L(a, 0) + " = " + b) + ", donc " + M("x = " + s) + ".",
      { ctx: "carres1", guide: [GS("Développe " + M("x(" + L(1, a) + ")") + " : coefficient de " + M("x") + " ?", a, M("x \\cdot x + x \\cdot " + P(a) + " = x^2" + sgn(a) + "x") + "."), GS("Soustrais " + M("x^2") + " des deux côtés, puis divise : " + M("x = \\ ?"), s, M(L(a, 0) + " = " + b) + ", " + M("x = " + s) + ".")],
        traps: [TV(b - a, "On divise par " + M(P(a)) + " : on ne soustrait pas."), TV(-s, "Attention au signe en divisant par " + M(P(a)) + ".")].filter((t) => ok(t, s)) }); };
  /* 30.11 soir (décision de l'enseignant) : « aucune / tous / x = 0 » (cas1) à partir du niveau 2 seulement */
  add("eq1", 1, [E[1][1], E[1][2], E[1][3], E[2][1], paren1, carres1, E[2][3]]);
  /* niveau 2 (coefficients et signes) : « − » devant une parenthèse, deux parenthèses, décimaux avec parenthèse, cas
     particuliers après développement, x² qui s'éliminent, erreur de signe */
  const errParen = () => { let a, b, c, d, s, e, wr; do { a = R.int(3, 8); b = R.int(1, 6); c = R.int(1, a + 4); d = R.int(1, 9); s = pk(S0); e = (a - c) * s - a * b - d; wr = (e + a * b - d) / (a - c); } while (a === c || Math.abs(a - c) === 1 || Math.abs(e) > 60 || !isFinite(wr) || Math.abs(wr - s) < 1e-9);
    const w = camarade(), lhs = a + "(x - " + b + ") - (" + L(c, d) + ")";
    return Qv(w + " résout " + M(lhs + " = " + e) + " et écrit d'abord : " + M(L(a, -a * b) + " - " + L(c, 0) + " + " + d + " = " + e) + ". Trouve l'erreur, puis donne la bonne solution.", s,
      "Erreur : le « − » devant la parenthèse change le signe de <b>chaque</b> terme : " + M("-(" + L(c, d) + ") = " + L(-c, -d)) + ". Donc " + M(L(a - c, -a * b - d) + " = " + e) + ", " + M(L(a - c, 0) + " = " + (e + a * b + d)) + " et " + M("x = " + s) + ".",
      { ctx: "erreur-paren", guide: [GS("Que devient " + M("-(" + L(c, d) + ")") + " ? Écris le nombre seul.", -d, M("-(" + L(c, d) + ") = " + L(-c, -d)) + "."), GS("Réduis le membre de gauche : quel est son nombre seul ?", -a * b - d, M(-a * b + " - " + d + " = " + (-a * b - d)) + "."), GS(M("x = \\ ?"), s, M(L(a - c, 0) + " = " + (e + a * b + d)) + ", " + M("x = " + s) + ".")],
        traps: [TV(wr, "C'est le résultat de " + w + " : vérifie-le dans l'équation, il ne convient pas.")] }); };
  add("eq1", 2, [E[2][0], E[2][2], errParen, cas1, ...from10("eq1", 2, ["moins-paren", "impossible", "indeterminee", "carres-simples"]), ...from10("eq1", 3, ["decparen"])]);
  /* niveau 3 (plusieurs étapes) : parenthèses des deux côtés, décimaux, identités remarquables, cas particuliers avec identités */
  const cas3 = () => { const a = R.int(2, 6), all = R.rand() < 0.5;
    if (all) return Qs("Résous : " + M("(x + " + a + ")^2 - " + 2 * a + "x = x^2 + " + a * a) + "." + ASKS, [], "On développe : " + M("x^2 + " + 2 * a + "x + " + a * a + " - " + 2 * a + "x = x^2 + " + a * a) + " : les deux membres sont égaux pour tout " + M("x") + ". Tous les nombres sont solutions.",
      { all: true, ctx: "cas-identite", guide: [GS("Développe " + M("(x + " + a + ")^2") + " : coefficient de " + M("x") + " ?", 2 * a, M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + "."), GSet("Après réduction, les deux membres valent " + M("x^2 + " + a * a) + ". Solution(s) ?", [], "Tous les nombres.", true)], traps: [TS([0], "Tu n'as donné que 0 : teste d'autres nombres dans l'équation."), TN("Tu as répondu « aucune » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle fausse ?")] });
    const k = nz(-9, 9);
    return Qs("Résous : " + M("(x + " + a + ")^2 - (x - " + a + ")^2 = " + 4 * a + "x" + sgn(k)) + "." + ASKS, [], "On développe : " + M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + 2 * a + "x - " + a * a + " = " + 4 * a + "x") + ". Il reste " + M(4 * a + "x = " + 4 * a + "x" + sgn(k)) + ", donc " + M("0 = " + k) + " : faux. Aucune solution.",
      { ctx: "cas-identite", guide: [GS("Développe et réduis le membre de gauche : coefficient de " + M("x") + " ?", 4 * a, M(2 * a + "x + " + 2 * a + "x = " + 4 * a + "x") + " (le « − » change le signe de " + M("-" + 2 * a + "x") + ") ; les " + M("x^2") + " et les " + M(a * a) + " s'éliminent."), GSet("Il reste " + M("0 = " + k) + ". Solution(s) ?", [], M("S = \\varnothing") + ".")], traps: [TA("Tu as répondu « tous » : regarde l'égalité qui reste une fois les " + M("x") + " éliminés. Est-elle vraie ?"), TS([0], "Teste " + M("x = 0") + " : " + M(0) + " à gauche, " + M(k) + " à droite.")] }); };
  /* FA279 (MER 11e) : « le carré d'un nombre augmenté de b est égal au carré de ce nombre diminué de a » */
  const carreMots = () => { let a, b, s; do { a = R.int(2, 9); s = pk([-4, -3, -2, 2, 3, 4, 5, 6, 7, 8]); b = a * a - 2 * a * s; } while (b === 0 || Math.abs(b) > 60);
    const tb = b > 0 ? "on additionne " + b + " au résultat" : "on soustrait " + -b + " au résultat";
    return Qv("Si l'on élève un nombre au carré et que " + tb + ", on trouve la même valeur que si l'on soustrait " + a + " à ce nombre et qu'on élève cette différence au carré. Quel est ce nombre ?", s,
      M("x^2" + sgn(b) + " = (x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " ; les " + M("x^2") + " s'éliminent : " + M(2 * a + "x = " + (a * a - b)) + ", donc " + M("x = " + s) + ".",
      { ctx: "carre-mots", guide: [GS("L'équation est " + M("x^2" + sgn(b) + " = (x - " + a + ")^2") + ". Développe le membre de droite : coefficient de " + M("x") + " ?", -2 * a, M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + "."), GS("Les " + M("x^2") + " s'éliminent : " + M(2 * a + "x = \\ ?"), a * a - b, M(a * a + sgn(-b) + " = " + (a * a - b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
        traps: [TV((a * a - b) / a, "Tu as oublié le double produit en développant " + M("(x - " + a + ")^2") + "."), TV((-a * a - b) / (2 * a), M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : le dernier terme est positif.")].filter((t) => ok(t, s)) }); };
  add("eq1", 3, [E[3][1], cas3, carreMots, ...from10("eq1", 3, ["paren3", "dec-deuxparen", "carres-deux"])]);

  // ===================== eqfrac =====================
  const Q = F.eqfrac;
  /* niveau 1 : une fraction, produit en croix simple, « − » devant une fraction, multiplier TOUS les termes (erreur) */
  const croix1 = () => { let p, q, a, b, s, ok1 = false; for (let t = 0; t < 80 && !ok1; t++) { [p, q] = pk([[2, 3], [3, 2], [2, 5], [5, 2], [3, 4], [4, 3], [3, 5], [5, 3], [4, 5]]); a = nz(-6, 6); s = pk(S0); const n = (q - p) * s + q * a; if (n % p) continue; b = n / p; ok1 = b !== 0 && Math.abs(b) <= 12 && b !== a; }
    if (!ok1) return Q[1][0]();
    return Qv("Résous : " + M("\\frac{" + L(1, a) + "}{" + p + "} = \\frac{" + L(1, b) + "}{" + q + "}") + ".", s, "Produit en croix : " + M(q + "(" + L(1, a) + ") = " + p + "(" + L(1, b) + ")") + ", soit " + M(L(q, q * a) + " = " + L(p, p * b)) + ", donc " + M(L(q - p, 0) + " = " + (p * b - q * a)) + " et " + M("x = " + s) + ".",
      { ctx: "croix1", guide: [GS("Produit en croix : " + M(q + "(" + L(1, a) + ") = " + p + "(" + L(1, b) + ")") + ". Développe : nombre seul du membre de gauche ?", q * a, M(q + " \\cdot " + P(a) + " = " + q * a) + "."), GS("Regroupe : " + M(L(q - p, 0) + " = \\ ?"), p * b - q * a, M(p * b + sgn(-q * a) + " = " + (p * b - q * a)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
        traps: [TV((b - a) / (q - p), "Tu n'as multiplié que le premier terme : le facteur multiplie <b>toute</b> la parenthèse."), TV((q * b - p * a) / (p - q), "Produit en croix : chaque numérateur est multiplié par le dénominateur de l'<b>autre</b> fraction.")].filter((t) => ok(t, s)) }); };
  const moins1 = () => { let p, a, s, c; do { p = R.int(2, 5); a = nz(-9, 9); s = pk([-12, -9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]); c = s - (s + a) / p; } while (!Number.isInteger(c) || c === 0 || s + a === 0);
    return Qv("Résous : " + M("x - \\frac{" + L(1, a) + "}{" + p + "} = " + c) + ".", s, "On multiplie chaque terme par " + p + " : " + M(p + "x - (" + L(1, a) + ") = " + p * c) + ", soit " + M(L(p - 1, -a) + " = " + p * c) + ", donc " + M(L(p - 1, 0) + " = " + (p * c + a)) + " et " + M("x = " + s) + ".",
      { ctx: "moins1", guide: [GS("Multiplie chaque terme par " + p + " : que devient le membre de droite ?", p * c, M(p + " \\cdot " + P(c) + " = " + p * c) + "."), GS("Le « − » devant la fraction porte sur tout le numérateur : " + M(p + "x - (" + L(1, a) + ")") + ". Réduis : " + M(L(p - 1, 0) + " = \\ ?"), p * c + a, M(p * c + sgn(a) + " = " + (p * c + a)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
        traps: [TV((p * c - a) / (p - 1), "Le « − » devant la fraction change le signe de <b>chaque</b> terme du numérateur : " + M("-(" + L(1, a) + ") = " + L(-1, -a)) + "."), TV((c + a) / (p - 1), "Le membre de droite aussi est multiplié par " + p + ".")].filter((t) => ok(t, s)) }); };
  const errFrac1 = () => { let a, b, c, s, wr; do { a = R.int(2, 7); b = nz(-9, 9); c = nz(-9, 12); s = a * (c - b); wr = a * c - b; } while (s === 0 || Math.abs(s) === 1 || wr === s);
    const w = camarade();
    return Qv(w + " résout " + M("\\frac{x}{" + a + "}" + sgn(b) + " = " + c) + " : « je multiplie par " + a + " : " + M("x" + sgn(b) + " = " + a * c) + ", donc " + M("x = " + wr) + " ». Trouve l'erreur, puis donne la bonne solution.", s,
      "Erreur : on multiplie <b>chaque</b> terme des deux membres par " + a + ", le " + M(b) + " aussi : " + M("x" + sgn(a * b) + " = " + a * c) + ", donc " + M("x = " + s) + ". (Ou d'abord " + M("\\frac{x}{" + a + "} = " + (c - b)) + ", puis " + M("x = " + s) + ".)",
      { ctx: "erreur1", guide: [GS("En multipliant par " + a + ", que devient le terme " + M(b) + " ?", a * b, M(a + " \\cdot " + P(b) + " = " + a * b) + "."), GS(M("x = \\ ?"), s, M("x = " + a * c + sgn(-a * b) + " = " + s) + ".")], traps: [TV(wr, "C'est le résultat de " + w + " : vérifie-le, " + M("\\frac{" + wr + "}{" + a + "}" + sgn(b)) + " ne vaut pas " + c + ".")] }); };
  add("eqfrac", 1, [Q[1][0], Q[1][1], Q[1][3], Q[2][0], croix1, moins1, errFrac1]);
  /* niveau 2 : produit en croix général, x des deux côtés, deux numérateurs avec « − », erreur (membre de droite), le troupeau */
  add("eqfrac", 2, [Q[2][1], Q[2][2], Q[3][0], Q[3][2], ...from10("eqfrac", 2, ["troupeau"])]);
  /* niveau 3 (FA282 g–h) : trois fractions, x des deux côtés, numérateurs à soustraire ; erreur de signe */
  const trois = () => { let p, q, r, l, a, b, c, s, K, ok3 = false;
    for (let t = 0; t < 200 && !ok3; t++) { [p, q, r] = pk([[4, 2, 3], [2, 3, 6], [3, 4, 6], [6, 4, 3], [2, 5, 10], [4, 3, 6], [3, 2, 4]]); l = lcm(lcm(p, q), r); a = R.int(1, 9); b = R.int(2, 5); c = nz(-6, 6);
      K = -l / p - l / q - l + (l / r) * b; if (!K) continue; s = ((l / r) * c - (l / p) * a) / K; ok3 = Math.abs(s) >= 1.5 && Math.abs(s) <= 15 && Number.isInteger(s * 2) && Math.abs(s * 2) % 2 === 0; }
    if (!ok3) return Q[3][1]();
    const A = l / p, B = l / q, C = l / r;
    return Qv("Résous : " + M("\\frac{" + a + " - x}{" + p + "} - \\frac{x}{" + q + "} = x - \\frac{" + L(b, -c) + "}{" + r + "}") + ".", s,
      "On multiplie chaque terme par " + l + " : " + M(A + "(" + a + " - x) - " + L(B, 0) + " = " + L(l, 0) + " - " + C + "(" + L(b, -c) + ")") + ", soit " + M(L(-A - B, A * a) + " = " + L(l - C * b, C * c)) + ", donc " + M(L(K, 0) + " = " + (C * c - A * a)) + " et " + M("x = " + tn(s)) + ".",
      { ctx: "trois", guide: [GS("Par quel nombre (le plus petit) multiplier chaque terme ?", l, M(l) + ", le plus petit multiple commun de " + p + ", " + q + " et " + r + "."), GS("Développe et réduis le membre de droite " + M(L(l, 0) + " - " + C + "(" + L(b, -c) + ")") + " : coefficient de " + M("x") + " ?", l - C * b, M(l + " - " + C * b + " = " + (l - C * b)) + "."), GS(M("x = \\ ?"), s, M(L(K, 0) + " = " + (C * c - A * a)) + ", " + M("x = " + tn(s)) + ".")],
        traps: [TV((C * c - A * a) / (-A - B - l - C * b), "Le « − » devant la dernière fraction porte sur tout son numérateur : tu n'as changé le signe que du premier terme."), TV((c - a) / K, "Les nombres aussi sont multipliés par " + l + ".")].filter((t) => ok(t, s)) }); };
  const errFrac3 = () => { let p, q, l, a, b, c, s, A, B, wr, ok3 = false;
    for (let t = 0; t < 200 && !ok3; t++) { [p, q] = pk([[2, 3], [3, 4], [4, 6], [2, 5], [3, 6], [4, 3], [6, 4]]); l = lcm(p, q); A = l / p; B = l / q; if (A === B || A === 1 || B === 1) continue; a = R.int(1, 7); b = R.int(1, 7); s = pk(S0); const n = A * (s + a) - B * (s - b); if (n % l) continue; c = n / l; wr = (l * c - A * a + B * b) / (A - B); ok3 = c !== 0 && Math.abs(wr - s) > 1e-9; }
    if (!ok3) return Q[3][2]();
    const w = camarade();
    return Qv(w + " résout " + M("\\frac{x + " + a + "}{" + p + "} - \\frac{x - " + b + "}{" + q + "} = " + c) + " et écrit : " + M(A + "(x + " + a + ") - " + B + "x - " + B * b + " = " + l * c) + ". Trouve l'erreur, puis donne la bonne solution.", s,
      "Erreur : le « − » devant la deuxième fraction porte sur tout son numérateur : " + M("-" + B + "(x - " + b + ") = -" + B + "x + " + B * b) + ". Donc " + M(L(A - B, A * a + B * b) + " = " + l * c) + " et " + M("x = " + s) + ".",
      { ctx: "erreur3", guide: [GS("Que donne " + M("-" + B + "(x - " + b + ")") + " ? Écris le nombre seul.", B * b, M("-" + B + " \\cdot (-" + b + ") = +" + B * b) + "."), GS(M("x = \\ ?"), s, M(L(A - B, 0) + " = " + (l * c - A * a - B * b)) + ", " + M("x = " + s) + ".")], traps: [TV(wr, "C'est le résultat de " + w + " : le signe de " + M(B * b) + " est faux.")] }); };
  const croix3 = () => { let p, q, a, c, b, d, K, s; do { [p, q] = pk([[2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2], [4, 5], [5, 4], [3, 5], [6, 5]]); a = R.int(2, 5); c = R.int(2, 5); b = R.int(1, 6); d = R.int(1, 6); K = q * a - p * c; s = (q * a * b + p * c * d) / K; } while (G(a, p) > 1 || G(c, q) > 1 || !K || Math.abs(K) > 12 || Math.abs(s) > 20 || Math.abs(s) < 1.5);
    return Qv("Résous : " + M("\\frac{" + a + "(x - " + b + ")}{" + p + "} = \\frac{" + c + "(x + " + d + ")}{" + q + "}") + " (valeur exacte).", s,
      "Produit en croix : " + M(q * a + "(x - " + b + ") = " + p * c + "(x + " + d + ")") + ", soit " + M(L(q * a, -q * a * b) + " = " + L(p * c, p * c * d)) + ", donc " + M(L(K, 0) + " = " + (q * a * b + p * c * d)) + " et " + M("x = " + tn(s)) + ".",
      { ctx: "croix3", guide: [GS("Fais le produit en croix : coefficient de " + M("x") + " à gauche ?", q * a, M(q + " \\cdot " + a + "(x - " + b + ") = " + p + " \\cdot " + c + "(x + " + d + ")") + " : " + M(q * a) + "."), GS("Regroupe les " + M("x") + " à gauche, les nombres à droite : coefficient de " + M("x") + " ?", K, M(L(K, 0) + " = " + (q * a * b + p * c * d)) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M("x = " + tn(s)) + ".")],
        traps: [TV((q * a * b - p * c * d) / K, "Tu as gardé le signe de " + M(-q * a * b) + " en le passant de l'autre côté : un terme qui change de membre change de signe."), TV((a * b + c * d) / (a - c), "Les dénominateurs ne disparaissent pas : produit en croix, chaque numérateur est multiplié par le dénominateur de l'autre fraction.")].filter((t) => ok(t, s)) }); };
  add("eqfrac", 3, [Q[3][1], trois, errFrac3, croix3]);

  // ===================== formule =====================
  const FO = F.formule;
  const FX = (rows) => rows.map(([f, x, ans, ansT, steps, trap, ctx, pos, how]) => () => Qx("Dans la formule " + M(f) + ", exprime " + M(x) + " en fonction des autres lettres. (Écris par exemple « " + x + " = … » ou seulement l'expression" + (how || (/sqrt/.test(ans) ? " ; touche √ pour une racine" : "")) + ".)", ans,
    M(x + " = " + ansT) + ". On isole " + M(x) + " comme une inconnue : on défait les opérations, de l'extérieur vers l'intérieur" + (/sqrt|\^\(1\/3\)/.test(ans) ? " ; la grandeur est positive, d'où la racine positive" : "") + ".",
    { ctx, pos, guide: [...steps.map(([ask, e, t]) => GX(ask, e, M(t) + ".", pos)), GX("Exprime " + M(x) + " :", ans, M(x + " = " + ansT) + ".", pos)], traps: [TX(trap[0], trap[1])] }));
  /* « Laquelle de ces formules permet de calculer … ? » (FA284) : [formule, lettre, bonne (TeX), 3 fausses (TeX) avec leur erreur, ctx] */
  const CHX = { 1: [
      ["A = \\frac{b \\cdot h}{2}", "b", "\\frac{2A}{h}", [["\\frac{A}{2h}", "on multiplie par 2 pour défaire « divisé par 2 »"], ["2Ah", "on divise par " + M("h") + ", on ne multiplie pas"], ["\\frac{Ah}{2}", "ce n'est pas l'aire qu'on divise par 2"]], "choix-triangle"],
      ["V = a \\cdot b \\cdot h", "h", "\\frac{V}{ab}", [["V - ab", "on divise par " + M("ab") + ", on ne soustrait pas"], ["Vab", "on divise par " + M("ab")], ["\\frac{ab}{V}", "c'est l'inverse"]], "choix-pave"],
      ["P = 2(L + \\ell)", "\\ell", "\\frac{P}{2} - L", [["\\frac{P - L}{2}", "on divise d'abord par 2, puis on soustrait " + M("L")], ["P - 2L", "il faudrait encore diviser par 2"], ["2P - L", "on divise par 2, on ne multiplie pas"]], "choix-rectangle"]],
    3: [
      ["A = \\pi r^2", "r", "\\sqrt{\\frac{A}{\\pi}}", [["\\frac{A}{2\\pi}", "le carré se défait avec une racine, pas en divisant par 2"], ["\\frac{\\sqrt{A}}{\\pi^2}", "on divise par " + M("\\pi") + " avant de prendre la racine"], ["\\sqrt{A} - \\pi", "on divise par " + M("\\pi") + ", on ne soustrait pas"]], "choix-disque"],
      ["V = \\frac{\\pi r^2 h}{3}", "h", "\\frac{3V}{\\pi r^2}", [["\\frac{V}{3\\pi r^2}", "on multiplie par 3 pour défaire « divisé par 3 »"], ["3V\\pi r^2", "on divise par " + M("\\pi r^2")], ["\\frac{\\pi r^2}{3V}", "c'est l'inverse"]], "choix-cone"],
      ["V = \\frac{4 \\pi r^3}{3}", "r", "\\sqrt[3]{\\frac{3V}{4\\pi}}", [["\\frac{3V}{4\\pi}", "c'est " + M("r^3") + " : il manque la racine cubique"], ["\\sqrt{\\frac{3V}{4\\pi}}", "le cube se défait avec une racine <b>cubique</b>"], ["\\sqrt[3]{\\frac{4V}{3\\pi}}", "on multiplie par 3 et on divise par " + M("4\\pi")]], "choix-boule"]] };
  const choix = (d) => () => { const [f, x, good, bad, ctx] = pk(CHX[d]), items = [[good, null], ...bad].sort(() => R.rand() - 0.5), k = items.findIndex((it) => it[1] === null) + 1;
    return Object.assign(Qv("Dans la formule " + M(f) + ", on veut calculer " + M(x) + ". Laquelle de ces formules est juste ?" + items.map((it, i) => "<br>(" + (i + 1) + ") " + M(x + " = " + it[0])).join("") + "<br>Écris son numéro.", k,
      "C'est (" + k + ") : " + M(x + " = " + good) + ". " + items.map((it, i) => (it[1] ? "(" + (i + 1) + ") : " + it[1] : "")).filter(Boolean).join(" ; ") + ". Contrôle : en remplaçant dans " + M(f) + ", on retrouve une égalité vraie.",
      { ctx, guide: [GS("Isole " + M(x) + " toi-même en défaisant les opérations, puis compare. Numéro de la bonne formule ?", k, "(" + k + ") : " + M(x + " = " + good) + ".")], traps: items.map((it, i) => (it[1] ? TV(i + 1, "(" + (i + 1) + ") : " + it[1] + ".") : null)).filter(Boolean) }), { choix: 4, shownOk: true }); };
  add("formule", 1, [...FO[1], FO[2][7] /* 12.12 (règle exécutable, tri des cas douteux) : gaz = une seule opération (÷ nR), au N1 */, ...FX([
    ["A = c^2", "c", "sqrt(a)", "\\sqrt{A}", [], ["a/2", "Pour défaire « au carré », on prend la racine carrée : on ne divise pas par 2."], "carre", true]]), choix(1)]);
  add("formule", 2, [...FO[2].filter((f, i) => i !== 4 && i !== 7) /* tout le N2 sauf temperature (4) et gaz (7) ; erreur poussée en fin de liste */, FO[3][0], ...[2, 3, 5, 7].map((i) => FO[3][i]), ...FX([
    ["S = 2\\pi r^2 + 2\\pi r h", "h", "(s-2*pi*r^2)/(2*pi*r)", "\\frac{S - 2\\pi r^2}{2\\pi r}", [["Soustrais " + M("2\\pi r^2") + " : que vaut " + M("2\\pi r h") + " ?", "s-2*pi*r^2", "2\\pi r h = S - 2\\pi r^2"]], ["(s-2*pi*r^2)/(2*pi)", "On divise par tout le facteur " + M("2\\pi r") + " de " + M("h") + ", le " + M("r") + " compris."], "cylindre-aire"],
    ["M = \\frac{a + b + c}{3}", "c", "3*m-a-b", "3M - a - b", [["Multiplie par 3 : que vaut " + M("a + b + c") + " ?", "3*m", "a + b + c = 3M"]], ["m/3-a-b", "On multiplie par 3 pour défaire « divisé par 3 », puis on soustrait " + M("a") + " et " + M("b") + "."], "moyenne3"],
    ["P = 2a + b", "a", "(p-b)/2", "\\frac{P - b}{2}", [["Soustrais " + M("b") + " : que vaut " + M("2a") + " ?", "p-b", "2a = P - b"]], ["p/2-b", "Tu as divisé seulement P par 2 : on soustrait " + M("b") + " <b>avant</b> de diviser par 2 (toute la différence est divisée)."], "isocele"],
    ["V = \\pi r^2 h", "r", "sqrt(v/(pi*h))", "\\sqrt{\\frac{V}{\\pi h}}", [["Divise par " + M("\\pi h") + " : que vaut " + M("r^2") + " ?", "v/(pi*h)", "r^2 = \\frac{V}{\\pi h}"]], ["v/(2*pi*h)", "Le rayon est au carré : on divise par " + M("\\pi h") + ", puis on prend la racine carrée."], "cylindre", true]]), choix(3)]); /* 11.12 (grille, décision 2) : le QCM « quelle formule ? » du N3 passe au N2 */
  /* 12.12 (règle exécutable, enseignant : R6–R8 ; tri des cas douteux) : étapes = opérations à défaire. Deux opérations
     (cone, pythagore, puissance, sphere, cylindre-aire, moyenne3, isocele) → N2 ; trois (temperature) → N3 ; une (gaz) → N1. 11e seule. */
  /* 16.12 (/contenu difficulté 11e, sonde : N3 = N2 sans contexte) : vrais N3 = une formule de physique ou de géométrie dans
     son contexte ; l'élève isole lui-même la grandeur demandée (problème inverse), puis calcule. Calculatrice permise (N3). */
  const thd = (v) => { const [i, f] = String(+(+v).toFixed(6)).split("."); return i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") + (f ? "{,}" + f : ""); };
  const fx = (v, k) => v.toFixed(k).replace(".", "{,}");
  const rnd = (q, r) => { if (q) q.spec.round = r; return q; };
  const fProb = [
    () => { const m = pk([54, 63, 72, 81, 90]), I = pk([20, 22.5, 24, 25]), t = Math.sqrt(m / I);
      return rnd(Qv("L'indice de masse corporelle vaut " + M("I = \\frac{m}{t^2}") + ", où " + M("m") + " est la masse en kg et " + M("t") + " la taille en m. Une personne de " + M(m) + " kg a un indice de " + M(thd(I)) + ". Quelle est sa taille (en m, au centième) ?", t,
        M("t^2 = \\frac{m}{I} = \\frac{" + m + "}{" + thd(I) + "} = " + thd(+(m / I).toFixed(4))) + ", donc " + M("t = \\sqrt{" + thd(+(m / I).toFixed(4)) + "} \\approx " + fx(t, 2)) + " m.",
        { ctx: "prob-imc", guide: [GS("Plan : isole " + M("t^2") + ", puis prends la racine. Que vaut " + M("t^2") + " (au centième) ?", m / I, M("t^2 = \\frac{m}{I} \\approx " + thd(+(m / I).toFixed(2))) + ".", 0.01), GS("Taille (m, au centième) ?", t, M("t \\approx " + fx(t, 2)) + " m.", 0.01)],
          traps: [{ v: m / I, m: "C'est " + M("t^2") + " : il reste à prendre la racine carrée." }, { v: Math.sqrt(m * I), m: "On divise la masse par l'indice : " + M("t^2 = \\frac{m}{I}") + "." }] }), 0.01); },
    () => { const h = pk([9, 10, 12, 15]), V = pk([150, 200, 250, 300]), r = Math.sqrt((3 * V) / (Math.PI * h));
      return rnd(Qv("Le volume d'un cône vaut " + M("V = \\frac{\\pi r^2 h}{3}") + ". Un verre en forme de cône, de " + M(h) + " cm de profondeur, contient " + M(V) + " cm³ quand il est plein. Quel est le rayon de son ouverture (en cm, au dixième) ?", r,
        M("r^2 = \\frac{3V}{\\pi h} = \\frac{" + 3 * V + "}{" + h + "\\pi} \\approx " + thd(+(r * r).toFixed(2))) + ", donc " + M("r \\approx " + fx(r, 1)) + " cm.",
        { ctx: "prob-cone", guide: [GS("Plan : isole " + M("r^2") + " dans la formule, puis prends la racine. Que vaut " + M("r^2") + " (au centième) ?", r * r, M("r^2 = \\frac{3V}{\\pi h} \\approx " + thd(+(r * r).toFixed(2))) + ".", 0.01), GS("Rayon (cm, au dixième) ?", r, M("r \\approx " + fx(r, 1)) + " cm.", 0.1)],
          traps: [{ v: r * r, m: "C'est " + M("r^2") + " : il reste la racine carrée." }, { v: Math.sqrt(V / (Math.PI * h)), m: "Tu as oublié le « divisé par 3 » de la formule." }] }), 0.1); },
    () => { const d = pk([30, 45, 60, 70, 90, 125, 150]), t = Math.sqrt(d / 5), nom = pk(["d'un pont", "du haut d'une falaise", "d'une tour"]);
      return rnd(Qv("On lâche une pierre " + nom + " de " + M(d) + " m de haut. Sans frottement de l'air, la distance parcourue après " + M("t") + " secondes vaut " + M("d = 5t^2") + " (en m). Au bout de combien de secondes touche-t-elle le sol (au dixième) ?", t,
        M("t^2 = \\frac{d}{5} = \\frac{" + d + "}{5} = " + d / 5) + ", donc " + M("t = \\sqrt{" + d / 5 + "} \\approx " + fx(t, 1)) + " s.",
        { ctx: "prob-chute", guide: [GS("Plan : isole " + M("t^2") + ", puis prends la racine. Que vaut " + M("t^2") + " ?", d / 5, M("t^2 = \\frac{" + d + "}{5} = " + d / 5) + "."), GS("Durée (s, au dixième) ?", t, M("t \\approx " + fx(t, 1)) + " s.", 0.1)],
          traps: [{ v: d / 5, m: "C'est " + M("t^2") + " : il reste la racine carrée." }, { v: d / 10, m: "Le 5 multiplie " + M("t^2") + " : ce n'est pas la moitié de " + M("t") + " qu'on cherche." }, { v: Math.sqrt(d * 5), m: "Pour défaire « fois 5 », on divise par 5." }] }), 0.1); },
    () => { const C = pk([180, 200, 220, 37, 25, -10, 160]), F = (9 * C) / 5 + 32, w = C === 37 ? "Un thermomètre médical indique" : C === 25 ? "Un jour d'été, il fait" : C === -10 ? "Un matin d'hiver à la montagne, il fait" : "Une recette demande un four à";
      return Qv("Pour passer des degrés Fahrenheit aux degrés Celsius, on utilise " + M("C = \\frac{5(F - 32)}{9}") + ". " + w + " " + M(C) + " °C. Combien de degrés Fahrenheit est-ce ?", F,
        M("F = \\frac{9C}{5} + 32 = \\frac{9 \\cdot " + (C < 0 ? "(" + C + ")" : C) + "}{5} + 32 = " + thd(F)) + " °F.",
        { ctx: "prob-fahrenheit", guide: [GS("Plan : isole " + M("F") + " (défais « divisé par 9 », « fois 5 », « moins 32 »). Que vaut " + M("F - 32") + " ?", (9 * C) / 5, M("F - 32 = \\frac{9C}{5} = " + thd((9 * C) / 5)) + "."), GS("Degrés Fahrenheit ?", F, M("F = " + thd(F)) + " °F.")],
          traps: [{ v: (5 * (C - 32)) / 9, m: "Tu as appliqué la formule telle quelle, avec " + C + " à la place de " + M("F") + " : ici on connaît " + M("C") + "." }, { v: (9 * C) / 5, m: "C'est " + M("F - 32") + " : il reste à ajouter 32." }, { v: (9 * (C + 32)) / 5, m: "On défait dans l'ordre inverse : le « moins 32 » se défait en dernier." }] }); },
  ];
  add("formule", 3, [...[1, 6].map((i) => FO[3][i]), FO[2][4], ...FX([
    ["A = \\frac{(B + c) \\cdot h}{2}", "c", "2*a/h-b", "\\frac{2A}{h} - B", [["Multiplie par 2 et divise par " + M("h") + " : que vaut " + M("B + c") + " ?", "2*a/h", "B + c = \\frac{2A}{h}"]], ["2*a/(h-b)", "Tu as divisé par " + M("h - B") + " : on divise d'abord par " + M("h") + ", puis on soustrait " + M("B") + "."], "trapeze-c"],
    ["V = \\frac{\\pi r^2 h}{3}", "r", "sqrt(3*v/(pi*h))", "\\sqrt{\\frac{3V}{\\pi h}}", [["Multiplie par 3 et divise par " + M("\\pi h") + " : que vaut " + M("r^2") + " ?", "3*v/(pi*h)", "r^2 = \\frac{3V}{\\pi h}"]], ["3*v/(pi*h)", "C'est " + M("r^2") + " : il reste à prendre la racine carrée."], "cone-r", true],
    ["V = \\frac{4\\pi r^3}{3}", "r", "(3*v/(4*pi))^(1/3)", "\\sqrt[3]{\\frac{3V}{4\\pi}}", [["Multiplie par 3 et divise par " + M("4\\pi") + " : que vaut " + M("r^3") + " ?", "3*v/(4*pi)", "r^3 = \\frac{3V}{4\\pi}"]], ["sqrt(3*v/(4*pi))", "Le rayon est au <b>cube</b> : on prend la racine cubique, pas la racine carrée."], "boule", true, " ; la racine cubique de A s'écrit (A)^(1/3)"]]), ...fProb]); /* 16.12 : + 4 problèmes en contexte (fProb) */

  // ===================== probeq =====================
  const PQ = F.probeq;
  const isocele = () => { let b, s; do { b = R.int(4, 16); s = R.int(5, 22) + pk([0, 0, 0.5]); } while (2 * s <= b + 1 || s === b);
    const Pm = 2 * s + b, u = pk(["cm", "m"]);
    return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " (" + M("AB = AC") + "). Sa base " + M("BC") + " mesure " + M(b) + " " + u + " et son périmètre " + M(dec(Pm)) + " " + u + ". Combien mesure le côté " + M("AB") + " (en " + u + ") ?", s,
      "Avec " + M("x = AB = AC") + " : " + M("2x + " + b + " = " + dec(Pm)) + ", donc " + M("2x = " + dec(Pm - b)) + " et " + M("x = " + dec(s)) + " " + u + ".",
      { ctx: "isocele", fig: GF.isoH(b, s, { noH: true, names: ["B", "C", "A"], lb: b + " " + u, ll: "?" }), guide: [GS("Avec " + M("x") + " la longueur de " + M("AB") + " (et de " + M("AC") + "), le périmètre vaut " + M("2x + " + b) + ". Que vaut " + M("2x") + " ?", Pm - b, M(dec(Pm) + " - " + b + " = " + dec(Pm - b)) + "."), GS(M("x = \\ ?"), s, M("x = " + dec(s)) + " " + u + ".")],
        traps: [TV((Pm - b) / 3, "Il y a deux côtés égaux, " + M("AB") + " et " + M("AC") + " : " + M("2x + " + b) + "."), TV(Pm / 2 - b, "On soustrait la base avant de diviser par 2.")].filter((t) => ok(t, s)) }); };
  const croise = () => { const [who, v1s, v2s, fem] = pk([["deux cyclistes", [15, 18, 20, 24], [12, 16, 21, 25], false], ["deux randonneuses", [3, 4, 5], [4, 5, 6], true], ["deux voitures", [80, 90, 100, 120], [60, 70, 110], true]]);
    const v1 = pk(v1s), v2 = pk(v2s), t = pk(who === "deux voitures" ? [0.5, 1, 1.5, 2] : [0.5, 1, 1.5, 2, 2.5, 3]), D = (v1 + v2) * t;
    return Qv(who.charAt(0).toUpperCase() + who.slice(1) + " partent en même temps de deux villes distantes de " + M(dec(D)) + " km et " + (who === "deux randonneuses" ? "marchent " : "roulent ") + (fem ? "l'une vers l'autre" : "l'un vers l'autre") + " sur la même route, à " + v1 + " km/h et à " + v2 + " km/h. Au bout de combien d'heures se croisent-" + (fem ? "elles" : "ils") + " ?", t,
      "En " + M("t") + " heures, les deux distances parcourues font ensemble " + M(dec(D)) + " km : " + M(v1 + "t + " + v2 + "t = " + dec(D)) + ", " + M((v1 + v2) + "t = " + dec(D)) + ", donc " + M("t = " + dec(t)) + " h.",
      { ctx: "croisement", guide: [GS("En une heure, de combien de km la distance entre eux diminue-t-elle ?", v1 + v2, M(v1 + " + " + v2 + " = " + (v1 + v2)) + " km."), GS(M((v1 + v2) + "t = " + dec(D)) + " : " + M("t = \\ ?"), t, M("t = " + dec(t)) + " h.")],
        traps: [TV(D / Math.abs(v1 - v2), "Ils vont l'un <b>vers</b> l'autre : les vitesses s'additionnent."), TV(D / v1, "Les deux avancent : en une heure, l'écart diminue de " + M(v1 + " + " + v2) + " km.")].filter((t2) => ok(t2, t) && isFinite(t2.v)) }); };
  const partage3 = () => { let x, k, d, Nn; do { x = 5 * R.int(3, 30); k = pk([2, 3]); d = 5 * R.int(1, 8); Nn = (2 * k + 1) * x + d; } while (Nn > 1500);
    const [A, B, C, obj] = pk([["Ana", "Ben", "Chloé", "CHF"], ["Lina", "Noé", "Inès", "CHF"], ["la première équipe", "la deuxième", "la troisième", "points"]]), u = obj === "CHF" ? " CHF" : " points";
    return Qv("On partage " + M(nb(Nn)) + u + " entre " + A + ", " + B + " et " + C + ". " + B.charAt(0).toUpperCase() + B.slice(1) + " reçoit " + (k === 2 ? "le double" : "le triple") + " de ce que reçoit " + A + ", et " + C + " reçoit " + d + u + " de plus que " + B + ". Combien reçoit " + A + " ?", x,
      "Avec " + M("x") + " la part de " + A + " : " + M("x + " + k + "x + (" + k + "x + " + d + ") = " + nb(Nn)) + ", " + M((2 * k + 1) + "x = " + nb(Nn - d)) + ", donc " + M("x = " + x) + u + " (puis " + k * x + " et " + (k * x + d) + ").",
      { ctx: "partage3", guide: [GS("Avec " + M("x") + " la part de " + A + ", la somme des trois parts est " + M("x + " + k + "x + (" + k + "x + " + d + ")") + ". Coefficient de " + M("x") + " ?", 2 * k + 1, M("1 + " + k + " + " + k + " = " + (2 * k + 1)) + "."), GS(M((2 * k + 1) + "x = \\ ?"), Nn - d, M(nb(Nn) + " - " + d + " = " + nb(Nn - d)) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + ".")],
        traps: [TV(Nn / (2 * k + 1), "On retire d'abord les " + d + u + " de plus que reçoit " + C + "."), TV((Nn - d) / (k + 2), B.charAt(0).toUpperCase() + B.slice(1) + " et " + C + " reçoivent chacun " + M(k + "x") + " (plus " + d + " pour " + C + ") : " + M("x + " + k + "x + " + k + "x") + "."), TV(k * x, "C'est la part de " + B + ".")].filter((t) => ok(t, x)) }); };
  const rectAire = () => { let x, k, a, c; do { x = R.int(3, 15); k = R.int(2, 8); a = R.int(1, 4); c = 2 * a * x + a * k + a * a; } while (c > 200);
    return Qv("La longueur d'un rectangle dépasse sa largeur de " + k + " cm. Si l'on augmente sa longueur et sa largeur de " + a + " cm chacune, son aire augmente de " + c + " cm². Quelle est sa largeur (en cm) ?", x,
      "Largeur " + M("x") + ", longueur " + M("x + " + k) + " : " + M("(x + " + a + ")(x + " + (k + a) + ") - x(x + " + k + ") = " + c) + ". En développant, les " + M("x^2") + " s'éliminent : " + M(2 * a + "x + " + (a * k + a * a) + " = " + c) + ", donc " + M("x = " + x) + " cm.",
      { ctx: "rectangle-aire", guide: [GS("Développe " + M("(x + " + a + ")(x + " + (k + a) + ")") + " : coefficient de " + M("x") + " ?", k + 2 * a, M("(x + " + a + ")(x + " + (k + a) + ") = x^2 + " + (k + 2 * a) + "x + " + a * (k + a)) + "."), GS("Soustrais " + M("x(x + " + k + ") = x^2 + " + k + "x") + " : il reste " + M(2 * a + "x + " + a * (k + a)) + ". Que vaut " + M(2 * a + "x") + " ?", c - a * (k + a), M(c + " - " + a * (k + a) + " = " + (c - a * (k + a))) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + " cm.")],
        traps: [TV((c - a * k) / (2 * a), "N'oublie pas le produit " + M(a + " \\cdot " + a) + " en développant."), TV(x + k, "C'est la longueur ; on demande la largeur.")].filter((t) => ok(t, x)) }); };
  add("probeq", 1, [...PQ[1], isocele, croise]);
  add("probeq", 2, [...PQ[2], partage3, ...from10("probeq", 2, ["ferme", "tirelire", "entrees", "angles", "angles-rect"])]);
  add("probeq", 3, [...PQ[3], rectAire, ...from10("probeq", 3, ["ages-capitaine", "billets"])]);

  // ===================== 11e : formes du Collège écartées, techniques, compétences, Jour J =====================
  const is11 = (q) => !!q.parts || (q.co || []).includes(11); /* défis (problèmes à parties) : inchangés, communs */
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { eq1: [(q) => !is11(q)], eqfrac: [(q) => !is11(q)], formule: [(q) => !is11(q) || q.ctx === "lentille"], probeq: [(q) => !is11(q)] });
  /* rappel de cours de 11e (TXT_CO, accesseurs d'engine.js) : les cas particuliers et le « − » devant une parenthèse sont
     dans les formes d'eq1 de 11e (MER 11e FA253–FA255, FA281) ; la racine cubique dans celles de formule (FA285, théorie de 11e). */
  Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
    eq1: { lesson: {
      exemple: ["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).", "\\(7(3 + x) - 2(4x + 5) = 28 - 2x\\) : \\(-x + 11 = 28 - 2x\\), \\(x = 17\\).", "\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction.", "\\(x = x + 37\\) donne \\(0 = 37\\), faux : aucune solution ; \\(3(x + 2) = 3x + 6\\) donne \\(0 = 0\\) : tous les nombres ; \\(19x = 23x\\) donne \\(x = 0\\)."],
      piege: "Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés. Un « − » devant une parenthèse change le signe de chaque terme : \\(-(4x + 6) = -4x - 6\\).",
    } },
    formule: { lesson: {
      exemple: ["\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).", "\\(V = \\frac{\\pi r^2 h}{3}\\), \\(3V = \\pi r^2 h\\), \\(h = \\frac{3V}{\\pi r^2}\\).", "\\(V = \\frac{4\\pi r^3}{3}\\), \\(r^3 = \\frac{3V}{4\\pi}\\), \\(r = \\sqrt[3]{\\frac{3V}{4\\pi}}\\) (racine cubique)."],
    } },
  });
  const T11 = {
    eq1: [
      ["Résoudre en regroupant les x (nombres relatifs, solution fractionnaire)", ["deuxcotes", "negatif", "fraction", "frac-deuxcotes"]],
      ["Résoudre avec des parenthèses (« − » devant une parenthèse)", ["paren1", "parentheses", "moins-paren", "paren3", "frac-paren", "frac-paren2"]],
      ["Résoudre avec des nombres décimaux", ["decimaux", "decparen", "dec-deuxparen"]],
      ["Reconnaître aucune solution, tous les nombres, x = 0", ["cas-zero", "cas-aucune", "cas-tous", "impossible", "indeterminee", "cas-identite"]],
      ["Résoudre quand les x² s'éliminent (identités remarquables)", ["carres1", "carres-elimines", "carres-simples", "carres-deux", "identites", "carre-mots", "frac-identites"]],
      ["Trouver l'erreur dans une résolution", ["erreur", "erreur-paren"]]],
    eqfrac: [
      ["Résoudre avec une fraction", ["xsura", "numerateur", "coefficient"]],
      ["Résoudre avec deux fractions (dénominateur commun, produit en croix)", ["deuxfractions", "croix1", "croix", "xdeuxcotes", "troupeau", "croix3", "frac-croix", "frac-trois"]],
      ["Résoudre quand un « − » précède une fraction", ["moins1", "deuxnumerateurs", "sommefractions", "trois", "frac-moins", "frac-deuxnum"]],
      ["Trouver l'erreur (multiplier chaque terme, signes)", ["erreur1", "erreur", "erreur3"]]],
    formule: [
      ["Isoler une lettre en une opération", ["vitesse", "electricite", "perimetre", "droite", "force", "pression", "moyenne", "duree"]],
      ["Isoler une lettre en deux opérations ou plus", ["isocele", "triangle", "rectangle", "acceleration", "temperature", "milieu", "chaleur", "gaz", "trapeze-c", "cylindre-aire", "moyenne3", "prob-fahrenheit"]],
      ["Isoler une lettre au carré ou au cube (racine)", ["carre", "disque", "cylindre", "cinetique", "cone", "pythagore", "puissance", "chute", "sphere", "cone-r", "boule", "prob-imc", "prob-cone", "prob-chute"]],
      ["Choisir la bonne formule, trouver l'erreur", ["choix-triangle", "choix-pave", "choix-rectangle", "choix-disque", "choix-cone", "choix-boule", "erreur"]]],
    probeq: [
      ["Mettre en équation : nombres (consécutifs, nombre cherché)", ["consecutifs", "calculatrices", "suite"]],
      ["Mettre en équation : géométrie (périmètre, angles, aire)", ["isocele", "trapeze", "angles", "angles-rect", "rectangle-aire"]],
      ["Mettre en équation : âges et partages", ["ages", "partage3", "ages-capitaine", "partage"]],
      ["Mettre en équation : prix, pourcentages, moyennes", ["notes", "reduction", "fractions", "ferme", "tirelire", "entrees", "billets", "tarifs", "salaire", "restaurant"]],
      ["Mettre en équation : mouvements", ["croisement", "poursuite"]]] };
  const C11L = {
    eq1: ["Résoudre une équation : cas directs", "Résoudre avec parenthèses, signes, cas particuliers", "Résoudre en plusieurs étapes (identités, décimaux)"],
    eqfrac: ["Résoudre avec une ou deux fractions", "Résoudre avec produit en croix, « − » devant une fraction", "Résoudre avec plusieurs fractions"],
    formule: ["Transformer une formule : cas directs", "Transformer une formule en deux étapes, avec un carré", "Transformer une formule (carré, cube, racine)"],
    probeq: ["Mettre en équation : cas directs", "Mettre en équation (pourcentages, parts, angles)", "Mettre en équation en plusieurs étapes"] };
  const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
  const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  for (const id of Object.keys(T11)) {
    if (typeof TECH !== "undefined") getter(TECH, id, T11[id]);
    if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]);
  }
  /* Jour J : « 6. Équations » en deux sous-groupes cochables d'un geste (un test chacun en classe : Équations 1,
     Équations 2 le 26.02), ordre du cours. Lu par screenPrep (src/app.js). On n'ajoute ici que « Équations 1 » : « Équations 2 »
     est défini par le lot B (même mécanisme : filtre, ajout, tri par libellé), quel que soit l'ordre des deux morceaux. */
  const S6 = ((globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C06"] = (globalThis.JJ_SUB["CO.11C06"] || []).filter((x) => x.label !== "Équations 1"));
  S6.push({ label: "Équations 1", sub: "1er degré, fractions, formules, mise en équation", ids: ["eq1", "eqfrac", "formule", "probeq"] });
  S6.sort((x, y) => x.label.localeCompare(y.label));
})();
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("formule", {
  "electricite": "I est multiplié par R : pour l'isoler, divise les deux membres par R.",
  "choix-pave": "h est multiplié par a et par b : quelle opération des deux côtés le laisse seul ?",
  "droite": "b est ajouté à 3x : pour l'isoler, enlève 3x des deux côtés.",
  "pression": "F est divisé par S : pour l'isoler, multiplie les deux membres par S.",
  "vitesse": "d est divisé par t : pour l'isoler, multiplie les deux membres par t.",
  "duree": "t est multiplié par v : pour l'isoler, divise les deux membres par v.",
  "choix-triangle": "b est multiplié par h puis divisé par 2 : défais ces deux opérations dans l'ordre inverse.",
  "moyenne": "S est divisé par n : pour l'isoler, multiplie les deux membres par n.",
  "force": "m est multiplié par a : pour l'isoler, divise les deux membres par a.",
  "choix-rectangle": "Défais d'abord la multiplication par 2, puis enlève L.",
  "carre": "c est élevé au carré : l'opération inverse est la racine carrée.",
  "gaz": "T est multiplié par n et par R : divise les deux membres par ce qui l'accompagne.",
  "perimetre": "c est multiplié par 4 : divise les deux membres par 4.",
  "rectangle": "Défais d'abord la multiplication par 2, puis enlève a.",
  "pythagore": "Isole d'abord \\(a^2\\) (enlève \\(b^2\\) des deux côtés), puis prends la racine carrée.",
  "cone": "Défais d'abord la division par 3, puis divise par ce qui multiplie h.",
  "moyenne3": "Défais d'abord la division par 3, puis enlève a et b.",
  "isocele": "Isole d'abord 2a (enlève b), puis divise par 2.",
  "cylindre-aire": "Isole d'abord le terme qui contient h (enlève l'autre terme), puis divise par ce qui multiplie h.",
  "disque": "Isole d'abord r² (divise par π), puis prends la racine carrée.",
  "choix-boule": "r est au cube : il faudra une racine cubique ; isole d'abord r³.",
  "acceleration": "Isole d'abord le produit \\(a \\cdot t\\) (enlève \\(u\\)), puis divise par \\(a\\).",
  "milieu": "Défais d'abord la division par 2, puis enlève a.",
  "cylindre": "Isole d'abord \\(r^2\\) (divise par ce qui le multiplie), puis prends la racine carrée.",
  "puissance": "Isole d'abord \\(I^2\\) (divise par \\(R\\)), puis prends la racine carrée.",
  "chaleur": "Isole d'abord la parenthèse (divise par ce qui la multiplie), puis ajoute i.",
  "triangle": "Défais d'abord la division par 2, puis divise par b.",
  "sphere": "Isole d'abord \\(r^2\\) (divise par ce qui le multiplie), puis prends la racine carrée.",
  "choix-disque": "Isole d'abord r² (divise par π), puis prends la racine carrée.",
  "choix-cone": "Défais d'abord la division par 3, puis divise par ce qui multiplie h.",
  "chute": "Isole d'abord t² (multiplie par 2, divise par g), puis prends la racine carrée.",
  "trapeze-c": "Isole d'abord la parenthèse (multiplie par 2, divise par h), puis enlève B.",
  "prob-imc": "Repère la grandeur inconnue dans la formule, isole-la (elle est au carré), puis remplace par les nombres.",
  "prob-cone": "Repère la grandeur inconnue dans la formule, isole-la (elle est au carré), puis remplace par les nombres.",
  "prob-chute": "Repère la grandeur inconnue dans la formule, isole-la (elle est au carré), puis remplace par les nombres.",
  "prob-fahrenheit": "On connaît C et on cherche F : isole F en défaisant les opérations dans l'ordre inverse.",
  "cone-r": "Isole d'abord \\(r^2\\) (multiplie par 3, divise par ce qui le multiplie), puis prends la racine carrée.",
  "cinetique": "Isole d'abord \\(v^2\\) (multiplie par 2, divise par \\(m\\)), puis prends la racine carrée.",
  "temperature": "Isole d'abord la parenthèse (multiplie par 9, divise par 5), puis ajoute 32.",
  "boule": "Isole d'abord \\(r^3\\) (multiplie par 3, divise par ce qui le multiplie), puis prends la racine cubique.",
});

// @paquet 11s (02.12, DECOUPE_0212 de build.py : avant 11)
/* ===================== 29.11 (lot B) : Équations 2 de 11e — Jour J, techniques, compétences =====================
   Mission « Équations 2 de 11e prêt pour le test » (test de la classe pilote : 2e degré, factorisation, formule de Viète).
   Calibré sur le PER (33-EQ6 : « par factorisation ou à l'aide de la formule de Viète ») et les MER 11e (FA316–FA333) :
   pas encore de dossier d'exercices classe pilote sur les équations. En Suisse romande, « formule de Viète » = formule de
   résolution x = (−b ± √Δ) / 2a ; les relations somme / produit des solutions (−b/a, c/a) ne sont ni au PER ni aux
   MER 11e : la forme « viete » d'eq2disc est écartée en 11e et remplacée par « autre-solution » (factorisation). */
(function () {
  if (typeof COMPS !== "undefined") Object.assign(COMPS, { /* niveaux = difficulté (techniques mélangées à chaque niveau) */
    eq2: ["Utiliser le produit nul (cas directs)", "Produit nul : plusieurs facteurs, ramener à 0", "Ramener à un produit nul en plusieurs étapes"],
    eq2fact: ["Résoudre en factorisant : cas directs", "Résoudre en factorisant : coefficients, choisir la méthode", "Résoudre en factorisant en plusieurs étapes"],
    eq2disc: ["Discriminant et formule de Viète", "Formule avec a ≠ 1, Δ = 0, paramètre", "Formule : racines, paramètre, forme non ordonnée"],
  });
  /* Techniques (src/qcm.js : grille « Je sais… » et test complet du Jour J, une ligne par technique) : [libellé, ctx…]. */
  if (typeof TECH !== "undefined") Object.assign(TECH, {
    eq2: [
      ["Résoudre une équation produit nul", ["deux-facteurs", "facteur-frac", "x-facteur", "a-moins-x"]],
      ["Produit nul : carré, trois facteurs, facteur jamais nul", ["carre-nul1", "carre-nul", "trois-facteurs", "difference-carres", "facteur-positif", "trois-mix", "frac-trois"]],
      ["Ramener à 0 avant d'utiliser le produit nul", ["ramener-x", "erreur", "pas-zero", "simplifier-interdit", "carre-ramener", "frac-ramener", "frac-facteurcommun", "frac-carrefacteur"]],
      ["Écrire une équation dont on connaît les solutions", ["construire1", "construire-eq", "construire"]],
    ],
    eq2fact: [
      ["Résoudre x² = a (et (x + a)² = b)", ["direct", "direct-plus", "direct-frac", "carre-egal", "frac-coef", "frac-carreegal"]],
      ["Résoudre en mettant en évidence", ["evidence", "evidence-frac", "facteur-commun"]],
      ["Résoudre avec une identité remarquable", ["diffcarres1", "carre-parfait", "carres-egaux", "carre-desordre", "carre-fois", "frac-carresegaux"]],
      ["Résoudre en factorisant un trinôme (somme et produit)", ["trinome-simple", "trinome", "ramener-zero", "facteur-num", "nombre-trinome", "frac-trinome", "frac-ramener"]],
      ["Choisir la méthode, trouver l'erreur", ["methode", "erreur"]],
    ],
    eq2disc: [
      ["Calculer le discriminant, prévoir le nombre de solutions", ["delta", "nb-solutions", "delta-negatif"]],
      ["Résoudre avec la formule de Viète", ["formule-entiers", "formule-a", "delta-nul"]],
      ["Ramener à ax² + bx + c = 0, puis appliquer la formule", ["ramener1", "ramener", "developper"]],
      ["Solutions avec des racines carrées (valeurs exactes)", ["racines", "racines-a"]],
      ["Trouver un paramètre (une seule solution)", ["parametre-b", "parametre", "parametre-a"]],
      ["Trouver l'autre solution d'une équation", ["autre-solution", "viete"]],
    ],
    probeq2: [
      ["Mettre en équation un problème de nombres", ["mise-en-eq", "nombres", "consecutifs", "somme-produit", "inverse", "pense-nombre", "cartes"]],
      ["Mettre en équation un problème de longueurs et d'aires", ["rectangle", "bordure", "cadre", "aire-perimetre", "trois-carres", "jardin", "boite", "carre-double"]],
      ["Mettre en équation avec Pythagore", ["pythagore"]],
      ["Mettre en équation un mouvement, une vitesse, un prix", ["chute", "balle", "velo", "car-prix", "balle-formule"]],
    ],
  });
  /* 11e : la forme « viete » (relations somme / produit) est écartée ; à sa place, la même question par factorisation. */
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { eq2disc: ["viete"], probeq2: ["carre-agrandi"] });
  /* 13.12 (enseignant, planche contenu_12-12_soir, eqverif combien-x2 : « ça peut pas être niveau 3 en 11e ») : en 11e (rappel de
     10e), la question « Combien de ces nombres… » dans une équation avec x² (tirage de base, N3 seulement) n'est plus servie ; la
     10e garde ses niveaux (ref_co : ≥ 4 formes au N3 ; à revoir à l'AUDIT 10e). */
  Object.assign(CO_X.hors[11], { eqverif: [(q) => !q.ctx && /Combien de ces nombres/.test(String(q.q)) && /x\^2/.test(String(q.q))] });
  /* 29.11 (décision de l'enseignant : « formule de Viète, comme les MER ») : libellé de la notion en 11e (TXT_CO.label) */
  (CO_X.txt[11] = CO_X.txt[11] || {}).eq2disc = Object.assign(CO_X.txt[11].eq2disc || {}, { label: "Équations du 2e degré (formule de Viète)" }); /* 29.11 (décision de l'enseignant) : « carré agrandi » se ramène au 1er degré : retiré en 11e, gardé en 1re Collège */
  if (typeof VARX !== "undefined") {
    const xm = (r) => (r < 0 ? "x + " + -r : "x - " + r), Pn = (v) => (v < 0 ? "(" + v + ")" : String(v)), G3 = () => GEN.eq2disc(3);
    const AUTRE = () => { let r1, r2; do { r1 = R.int(-9, 9); r2 = R.int(-9, 9); } while (!r1 || !r2 || r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2;
      const T = "x^2" + (S < 0 ? " + " + -S : " - " + S) + "x" + (Pp < 0 ? " - " + -Pp : " + " + Pp);
      return { co: [11], ctx: "autre-solution", q: "L'équation " + M(T + " = 0") + " a la solution " + M("x = " + r1) + ". Factorise-la sous la forme " + M("(" + xm(r1) + ")(x - r)") + " pour trouver l'autre solution " + M("r") + ".",
        spec: { kind: "value", value: r2 },
        sol: "Le terme constant de " + M("(" + xm(r1) + ")(x - r)") + " est " + M(Pn(-r1) + " \\cdot (-r) = " + r1 + "r") + " : " + M(r1 + "r = " + Pp) + ", donc " + M("r = " + r2) + ". Contrôle : " + M("(" + xm(r1) + ")(" + xm(r2) + ") = " + T) + ".",
        guide: [GS("Développe " + M("(" + xm(r1) + ")(x - r)") + " : le terme constant vaut " + M(r1 + "r") + ". Il doit valoir " + M(Pp) + " : " + M("r = \\ ?"), r2, M(r1 + "r = " + Pp) + ", " + M("r = " + r2) + ".")],
        traps: [{ v: -r2, m: "Les solutions sont les nombres qui annulent les facteurs : attention au signe." }, { v: Pp, m: "C'est le produit des deux solutions : divise par " + M(r1) + "." }, { v: S, m: "C'est la somme des deux solutions." }].filter((t) => t.v !== r2) }; };
    VARX.eq2disc = VARX.eq2disc || {};
    VARX.eq2disc[3] = (VARX.eq2disc[3] || []).concat([AUTRE, G3, G3, G3, G3, G3]); /* 1 part sur 7, comme chaque forme du générateur (6 formes) */
  }
  /* Jour J : « 6. Équations » en deux sous-groupes cochables d'un geste (Équations 1 : 1er degré ; Équations 2 : 2e degré),
     ordre du cours (MER : produit nul, factorisation, formule, problèmes). Le sous-groupe « Équations 1 » (eq1, eqfrac,
     formule, probeq) est celui de l'agent du lot A : on n'ajoute ici que le nôtre, sans écraser l'autre. */
  const S6 = ((globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C06"] = (globalThis.JJ_SUB["CO.11C06"] || []).filter((s) => s.label !== "Équations 2"));
  S6.push({ label: "Équations 2", sub: "2e degré : produit nul, factoriser, formule, problèmes", ids: ["eq2", "eq2fact", "eq2disc", "probeq2"] });
  S6.sort((a, b) => a.label.localeCompare(b.label));
  /* 11.12 (/contenu, DIFFICULTÉ DES NIVEAUX de 11e, grille tools/grille_difficulte.md) : en 11e seulement (entrée VARX f.co = [11],
     f.only ; la MP, la 1re Collège et la France gardent leur tirage), niveaux recomposés : eq2disc N1 = Δ et nombre de solutions
     (une étape) ; eq2 « construire » au N2 ; probeq2 N1 = mettre en équation (QCM) ou équation directe (5t² = 45), les
     problèmes à résoudre en entier au N2–N3. Rapport : tools/archive/contenu_difficulte11_10-12.md. */
  if (typeof VARX !== "undefined") {
    const pk = (a) => a[Math.floor(R.rand() * a.length)];
    const pool11 = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co || f.co.includes(11)),
      ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.only && !f.lv11 && (!f.co || f.co.includes(11))));
    const old = (id, lv, ctxs) => () => { const fs = pool11(id, lv); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return q; } return null; };
    const add11 = (id, lv, fns) => { const f = () => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) { q.co = [11]; return q; } } return GEN[id](lv); };
      f.co = [11]; f.only = true; f.lv11 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).filter((g) => !(g.only && g.co && g.co.includes(11))).concat([f]); };
    // probeq2 N1 : quelle équation traduit l'énoncé ? (une étape : la mise en équation, sans résoudre)
    const eqChoix = () => { const w = pk(["consec", "rect", "nombre", "carre"]), sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
      let txt, opts;
      if (w === "consec") { const n = R.int(5, 9), p = n * (n + 1); txt = "Le produit de deux entiers consécutifs vaut " + p + " ; " + M("n") + " est le plus petit. Quelle équation ?";
        opts = [["n(n + 1) = " + p, ""], ["n + (n + 1) = " + p, "C'est la somme des deux nombres, pas leur produit."], ["n^2 + 1 = " + p, "Le nombre suivant est \\(n + 1\\) : on multiplie \\(n\\) par \\((n + 1)\\) en entier."], ["2n = " + p, "Les deux nombres ne sont pas égaux : le second est \\(n + 1\\)."]]; }
      else if (w === "rect") { const k = R.int(2, 5), x = R.int(4, 8), A = x * (x + k); if (A > 100) return null; txt = "Un rectangle de largeur " + M("x") + " cm est " + k + " cm plus long que large. Son aire vaut " + A + " cm². Quelle équation ?";
        opts = [["x(x + " + k + ") = " + A, ""], ["2x + 2(x + " + k + ") = " + A, "C'est le périmètre ; l'énoncé donne l'aire."], ["x^2 + " + k + " = " + A, "Aire = largeur · longueur, et la longueur est x + " + k + " en entier."], ["x \\cdot " + k + " = " + A, "La longueur n'est pas " + k + " : elle dépasse la largeur de " + k + "."]]; }
      else if (w === "nombre") { const a = R.int(2, 9), b = R.int(10, 60); txt = "Le carré d'un nombre " + M("x") + ", augmenté de " + a + " fois ce nombre, vaut " + b + ". Quelle équation ?";
        opts = [["x^2 + " + a + "x = " + b, ""], ["(x + " + a + ")^2 = " + b, "On augmente le carré de " + M(a + "x") + " ; on n'élève pas x + " + a + " au carré."], ["2x + " + a + "x = " + b, "Le carré de x est x², pas 2x."], ["x^2 + " + a + " = " + b, "On ajoute " + a + " FOIS le nombre, soit " + M(a + "x") + "."]]; }
      else { const a = R.int(2, 5), b = pk([36, 49, 64, 81, 100]); txt = "On allonge de " + a + " cm le côté " + M("x") + " d'un carré : la nouvelle aire vaut " + b + " cm². Quelle équation ?";
        opts = [["(x + " + a + ")^2 = " + b, ""], ["x^2 + " + a + " = " + b, "C'est le CÔTÉ qui augmente de " + a + " : le nouveau côté est x + " + a + ", à élever au carré en entier."], ["4(x + " + a + ") = " + b, "C'est le périmètre du nouveau carré ; l'énoncé donne l'aire."], ["x^2 + " + a * a + " = " + b, M("(x + " + a + ")^2") + " n'est pas " + M("x^2 + " + a * a) + " : il manque le double produit."]]; }
      const ord = sh([0, 1, 2, 3]), k = ord.indexOf(0) + 1;
      const q = QV(txt + ord.map((i, j) => "<br><b>" + (j + 1) + ")</b>&nbsp; " + M(opts[i][0])).join("") + "<br>Tape le numéro de la bonne proposition.", k,
        "On traduit chaque morceau de la phrase : " + M(opts[0][0]) + ". C'est la proposition " + k + ".", { ctx: "mise-en-eq", traps: ord.map((i, j) => (i ? TRAP(j + 1, opts[i][1]) : null)).filter(Boolean),
          guide: [GS("Numéro de la bonne proposition ?", k, "La proposition " + k + " : " + M(opts[0][0]) + ".")] });
      q.choix = 4; q.shownOk = true; return q; };
    add11("eq2", 2, [old("eq2", 2, ["difference-carres"]), old("eq2", 2, ["trois-facteurs", "facteur-positif"]), old("eq2", 2, ["erreur", "ramener-x"]), old("eq2", 2, ["carre-nul"]), old("eq2", 3, ["construire"]), old("eq2", 3, ["trois-mix"]) /* 16.12 (difficulté 11e) : trois facteurs = le N2 trois-facteurs + un facteur jamais nul (deux étapes, aucune modélisation) */]);
    add11("eq2", 3, [old("eq2", 2, ["construire-eq"]) /* 12.12 (règle exécutable, tri des cas douteux) */ /* problème inverse : produit puis développer */, old("eq2", 3, ["carre-ramener"]), old("eq2", 3, ["simplifier-interdit"]), old("eq2", 3, ["pas-zero"])]); /* ref_co : ≥ 3 techniques par niveau ; 12.12 (audit de difficulté 11e) : construire (c = produit des solutions, une étape) au N2 seulement */
    add11("eq2disc", 1, [old("eq2disc", 1, ["delta"]), old("eq2disc", 1, ["nb-solutions"]), old("eq2disc", 1, ["delta-negatif"]), old("eq2disc", 1, ["formule-entiers"]), old("eq2disc", 1, ["ramener1"])]);
    add11("eq2disc", 2, [old("eq2disc", 2, ["delta-nul"]), old("eq2disc", 2, ["ramener"]), old("eq2disc", 2, ["formule-a"]), old("eq2disc", 1, ["formule-entiers"]), old("eq2disc", 1, ["ramener1"]), old("eq2disc", 3, ["autre-solution"]), old("eq2disc", 3, ["racines-a"]) /* 12.12 (règle exécutable, tri des cas douteux) */ /* formule, racine non simplifiable : comme formule-a */]);
    /* 12.12 (audit de difficulté 11e, grille N1–N3) : au N3, plus de forme guidée en une étape — autre-solution (« factorise-la sous la
       forme (x − 6)(x − r) ») au N2 ; eq2fact frac-coef ((x² − 78) ÷ 3 = 1 : deux opérations puis x² = k) au N2. 11e seule (add11). */
    add11("eq2disc", 3, [old("eq2disc", 2, ["parametre-b"]) /* 12.12 (attributs 11e) : poser Δ = 0 puis m² = … , au N3 comme parametre */, old("eq2disc", 3, ["parametre-a"]), old("eq2disc", 3, ["developper"]), old("eq2disc", 3, ["racines"]), old("eq2disc", 3, ["parametre"])]);
    /* 13.12 (enseignant, tri 11e : eq2fact evidence N1 → N2) : ramener à 0 puis mettre en évidence, piège « diviser par x » (R8 :
       jamais N1). Liste N1 propre à la 11e (la liste de base reste commune avec la 1re Collège). */
    add11("eq2fact", 1, [old("eq2fact", 1, ["direct"]), old("eq2fact", 1, ["direct-plus"]), old("eq2fact", 1, ["direct-frac"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 1, ["trinome-simple"])]);
    add11("eq2fact", 2, [old("eq2fact", 1, ["evidence"]), old("eq2fact", 2, ["carre-parfait"]), old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 2, ["methode"]), old("eq2fact", 2, ["trinome"]), old("eq2fact", 2, ["ramener-zero"]), old("eq2fact", 3, ["frac-coef"])]);
    add11("eq2fact", 3, [old("eq2fact", 3, ["carre-desordre"]), old("eq2fact", 3, ["carres-egaux"]), old("eq2fact", 3, ["facteur-num"]), old("eq2fact", 3, ["erreur"]), old("eq2fact", 3, ["facteur-commun"]), ...(globalThis.EQ2F11N3 || []) /* 13.12 : vrais N3 (mise en équation sans aide) */]);
    /* 11.12 (grille, équations : N1 = équation donnée) : l'équation est écrite (et factorisée) dans l'énoncé, il reste à résoudre et à
       choisir la solution qui a un sens ; bordure et « pense à un nombre » (mise en équation à faire) au niveau 2. */
    const carreAire = () => { const c = pk([12, 13, 14, 15, 16, 18, 20, 25, 30]), A = c * c, o = pk([["Un terrain carré", "m"], ["Une nappe carrée", "dm"], ["Un carrelage carré", "cm"], ["Une parcelle carrée", "m"]]);
      return QV(o[0] + " a une aire de " + M(A) + " " + o[1] + "². On note " + M("x") + " son côté : " + M("x^2 = " + A) + ". Quel est son côté (en " + o[1] + ") ?", c,
        M("x^2 = " + A) + " a deux solutions, " + M("x = " + c) + " et " + M("x = -" + c) + " ; un côté est positif : " + M(c) + " " + o[1] + ".",
        { ctx: "aire-perimetre" /* étiquette d'une technique existante (TECH partagé avec la 1re) */, guide: [GS("Quel nombre positif a pour carré " + M(A) + " ?", c, M(c + "^2 = " + A) + ".")],
          traps: [{ v: -c, m: "Une longueur ne peut pas être négative : garde la solution positive." }, { v: A / 2, m: "\\(x^2\\) n'est pas \\(2x\\) : cherche le nombre qui, multiplié par lui-même, donne " + A + "." }, { v: A / 4, m: "Ça serait le côté si " + A + " était le périmètre ; ici c'est l'aire." }] }); };
    const penseGuide = () => { const a = pk([3, 4, 5, 6, 7, 8, 9, 11, 12]), b = pk([1, 2, 3]), w = pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam"]);
      return Object.assign({ co: [11] }, { q: w + " pense à un nombre " + M("x") + ". Le carré de ce nombre, multiplié par " + M(b) + ", est égal à " + M(a * b) + " fois ce nombre : " + M(cq(b) + "x^2 = " + a * b + "x") + ", c'est-à-dire " + M(cq(b) + "x(x - " + a + ") = 0") + ". Quels nombres " + w + " a-t-" + (/^(Léa|Inès|Mia)$/.test(w) ? "elle" : "il") + " pu choisir ? Écris-les séparés par « ; ».", spec: { kind: "set", values: [0, a] },
        sol: "Produit nul : " + M("x = 0") + " ou " + M("x - " + a + " = 0") + ", donc " + M("x = 0") + " ou " + M("x = " + a) + ".",
        ctx: "pense-nombre", guide: [{ ask: "Un produit est nul quand un de ses facteurs est nul. Solutions ?", spec: { kind: "set", values: [0, a] }, sol: M("0") + " et " + M(a) + "." }],
          traps: [{ s: [a], m: "Ne divise pas par x : x = 0 est aussi une solution (vérifie : 0 = 0)." }, { s: [-a, 0], m: "x − " + a + " = 0 donne x = " + a + "." }] }); };
    const cq = (k) => (k === 1 ? "" : k);
    add11("probeq2", 1, [eqChoix, eqChoix, old("probeq2", 1, ["chute"]), carreAire, penseGuide]); /* carre-agrandi : hors programme de 11e (CO_X) */
    add11("probeq2", 2, [old("probeq2", 1, ["bordure"]), old("probeq2", 1, ["pense-nombre", "nombres"]), old("probeq2", 1, ["rectangle", "consecutifs"]), old("probeq2", 2, ["somme-produit"]), old("probeq2", 2, ["balle"]), old("probeq2", 3, ["balle-formule"])]);
    const NF = (f) => () => { const q = f(); if (q) delete q.fig; return q; }; /* 11.12 (grille) : niveau 3 sans figure, l'élève fait son croquis */
    add11("probeq2", 3, [old("probeq2", 2, ["pythagore", "cartes"]) /* 12.12 (règle exécutable, tri des cas douteux) */ /* modéliser seul (Pythagore + identité ; n(n − 1)) */, NF(old("probeq2", 3, ["jardin"])), old("probeq2", 3, ["car-prix", "velo"]), old("probeq2", 3, ["carre-double", "inverse"]), old("probeq2", 3, ["boite"]), old("probeq2", 2, ["aire-perimetre", "trois-carres", "cadre"])]);
  }
})();

// @paquet 11s — 14.12 (/contenu, synthèse b4) : indices propres à chaque forme des notions de 11e et de 1re (indicesForme, src/generators.js : le premier pas de CETTE question, sans calcul tout fait ni résultat) ; « des: 11 » : servis à partir de la 11e (et en MP, en France), jamais chargés en 9e–10e (poids).
indicesForme("eq1", {
  "fraction": "Rassemble les x d'un côté et les nombres de l'autre ; la solution peut être une fraction.",
  "deuxcotes": "Il y a des x des deux côtés : enlève le plus petit terme en x des deux membres.",
  "paren1": "Développe d'abord la parenthèse, puis rassemble les x d'un côté.",
  "erreur": "Regarde le passage du nombre de l'autre côté : quand on enlève un nombre d'un côté, on l'enlève aussi de l'autre.",
  "negatif": "Isole d'abord le terme en x, puis divise par son coefficient, avec son signe.",
  "decimaux": "Rassemble les termes avec l'inconnue d'un côté, les nombres de l'autre ; tu peux aussi tout multiplier pour enlever les virgules.",
  "erreur-paren": "Regarde le « − » devant la deuxième parenthèse : il change le signe de chaque terme à l'intérieur.",
  "parentheses": "Développe chaque parenthèse avec le signe du facteur devant elle, puis réduis.",
  "decparen": "Développe la parenthèse (le facteur multiplie chaque terme), puis rassemble les x.",
  "moins-paren": "Développe le membre de droite ; le « − » devant la parenthèse change le signe de chaque terme.",
  "paren3": "Développe et réduis chaque membre séparément, puis rassemble les x d'un côté.",
  "dec-deuxparen": "Développe chaque parenthèse avec le signe de son facteur, puis réduis le membre de gauche.",
}, { des: 11 });
indicesForme("probeq", {
  "croisement": "Les deux se rapprochent l'un de l'autre : de combien la distance qui les sépare diminue-t-elle chaque heure ?",
  "isocele": "Appelle x la longueur des deux côtés égaux et écris le périmètre avec x.",
  "notes": "Pour une moyenne donnée, la somme des notes doit valoir la moyenne fois le nombre de notes.",
  "consecutifs": "Appelle \\(n\\) le plus petit ; les nombres consécutifs suivants s'écrivent \\(n + 1\\), \\(n + 2\\)…",
  "calculatrices": "Appelle x le nombre affiché et écris le calcul de chacun avec x : les deux résultats sont égaux.",
  "ages": "Appelle x l'âge de l'enfant, écris l'âge de l'adulte avec x, puis les deux âges dans quelques années.",
  "fractions": "Quelle fraction du total représente la dernière catégorie ? Elle correspond au nombre donné.",
  "partage3": "Appelle x la part de la première personne et écris les deux autres parts avec x.",
  "angles": "Appelle x le premier angle, écris les deux autres avec x ; la somme des angles d'un triangle vaut 180°.",
  "suite": "Appelle x la quantité du premier jour ; chaque jour ajoute la même quantité à la veille.",
  "entrees": "Appelle x le nombre d'enfants ; le nombre d'adultes est le total moins x.",
  "trapeze": "Écris la formule de l'aire du trapèze avec la grande base inconnue, puis résous.",
  "reduction": "Après une réduction, on paie le prix de départ moins le pourcentage enlevé : quel pourcentage du prix de départ reste-t-il ?",
  "tirelire": "Appelle x le nombre de petites pièces ; les autres pièces sont le total moins x.",
  "angles-rect": "Les deux angles aigus d'un triangle rectangle font 90° ensemble.",
  "ages-capitaine": "Appelle x le nombre d'années : écris les deux âges dans x ans, puis la relation entre eux.",
  "poursuite": "Calcule l'avance de la cycliste au départ de la voiture ; chaque heure, la voiture regagne la différence des vitesses.",
  "rectangle-aire": "Appelle x la largeur et écris l'aire avant et après l'agrandissement.",
  "partage": "Chaque réveil laisse une partie de ce qui restait : pars de la fin et remonte.",
  "billets": "Les deux ont la même somme : écris-la de deux façons avec x, le prix d'un billet.",
  "restaurant": "L'addition totale est la même : écris-la avec tous les élèves, puis avec ceux qui paient.",
  "tarifs": "Écris le prix de chaque formule pour x entrées, puis cherche quand ils sont égaux.",
  "salaire": "Calcule d'abord le salaire des heures normales, puis le tarif d'une heure supplémentaire.",
}, { des: 11 });
indicesForme("eqfrac", {
  "numerateur": "Multiplie les deux membres par le dénominateur pour enlever la fraction.",
  "erreur1": "Regarde ce que l'élève a multiplié : a-t-il multiplié TOUS les termes ?",
  "croix1": "Deux fractions égales : fais le produit en croix, puis développe.",
  "deuxfractions": "Multiplie chaque terme par un multiple commun des deux dénominateurs (le plus petit).",
  "xsura": "Isole d'abord la fraction, puis multiplie par son dénominateur.",
  "coefficient": "Multiplie par le dénominateur, puis divise par le coefficient de x ; la solution peut être une fraction.",
  "moins1": "Multiplie chaque terme par le dénominateur ; le « − » devant la fraction porte sur tout son numérateur.",
  "deuxnumerateurs": "Multiplie chaque terme par le plus petit dénominateur commun ; le « − » porte sur tout le deuxième numérateur.",
  "xdeuxcotes": "Multiplie chaque terme des deux membres par le plus petit dénominateur commun.",
  "troupeau": "Appelle x le nombre de timbres, traduis chaque fraction de l'énoncé en fraction de x, puis enlève les dénominateurs.",
  "erreur": "Regarde le membre de droite : quand on multiplie l'équation pour enlever les dénominateurs, l'élève l'a-t-il multiplié aussi ?",
  "croix": "Deux fractions égales : fais le produit en croix, puis développe chaque membre.",
  "croix3": "Deux fractions égales : fais le produit en croix, puis développe chaque membre.",
  "sommefractions": "Multiplie chaque terme par le plus petit dénominateur commun, y compris le membre de droite.",
  "trois": "Cherche le plus petit multiple commun de tous les dénominateurs, puis multiplie chaque terme des deux membres par lui.",
  "erreur3": "Regarde le « − » devant la deuxième fraction : après multiplication, il porte sur tout le numérateur.",
}, { des: 11 });
indicesForme("eq2", {
  "a-moins-x": "Produit nul : chaque facteur peut valoir 0 ; résous chacune des deux petites équations.",
  "carre-nul1": "Un carré est nul seulement si ce qui est au carré est nul.",
  "x-facteur": "Produit nul : le facteur formé de la lettre seule peut valoir 0, ou l'autre facteur.",
  "facteur-frac": "Produit nul : chaque facteur peut valoir 0 ; la solution d'un des facteurs est une fraction.",
  "construire1": "Le facteur avec c doit s'annuler pour la deuxième solution.",
  "deux-facteurs": "Produit nul : écris chaque facteur égal à 0 et résous.",
  "carre-nul": "Le nombre devant ne peut pas être nul : seul le carré peut s'annuler.",
  "difference-carres": "Un des facteurs est une différence de carrés : il donne deux solutions.",
  "erreur": "Diviser par x, c'est oublier le cas où x vaut 0 : ramène tout d'un côté et factorise.",
  "facteur-positif": "Un des facteurs ne peut jamais valoir 0 (un carré plus un nombre positif) : seul l'autre compte.",
  "ramener-x": "Le membre de droite n'est pas 0 : ramène tout du même côté, puis factorise.",
  "trois-facteurs": "Trois facteurs : chacun peut valoir 0, donc jusqu'à trois solutions.",
  "construire": "Écris l'équation sous forme de produit nul avec ces deux solutions, puis développe.",
  "construire-eq": "Écris d'abord un produit de deux facteurs qui s'annulent pour chacune des solutions, puis développe.",
  "simplifier-interdit": "Ne simplifie pas par le facteur commun (il peut valoir 0) : ramène tout à gauche et mets-le en évidence.",
  "pas-zero": "Le membre de droite n'est pas 0 : ramène tout du même côté et réduis avant de factoriser.",
  "trois-mix": "Trois facteurs : regarde lesquels peuvent valoir 0 (un carré plus un nombre positif ne s'annule jamais).",
  "carre-ramener": "Écris le membre de droite avec la même parenthèse, ramène tout à gauche et mets-la en évidence.",
}, { des: 11 });
indicesForme("eq2disc", {
  "delta-negatif": "Calcule le discriminant : son signe dit combien il y a de solutions.",
  "delta": "Repère \\(a\\), \\(b\\) et \\(c\\) avec leurs signes, puis calcule \\(b^2 - 4ac\\).",
  "nb-solutions": "Le signe du discriminant suffit : pas besoin de calculer les solutions.",
  "formule-entiers": "Repère a, b et c, calcule le discriminant, puis applique la formule des deux solutions.",
  "racines-a": "Calcule le discriminant ; s'il n'est pas un carré parfait, garde sa racine dans les solutions exactes.",
  "autre-solution": "Développe le produit : le terme constant doit être celui de l'équation.",
  "ramener1": "Ramène d'abord l'équation à la forme \\(ax^2 + bx + c = 0\\) (tout du même côté).",
  "formule-a": "Repère a, b et c (a n'est pas 1), calcule le discriminant, puis la formule.",
  "ramener": "Ramène d'abord l'équation à la forme \\(ax^2 + bx + c = 0\\) (tout du même côté).",
  "delta-nul": "Calcule le discriminant : s'il est nul, il n'y a qu'une solution.",
  "parametre": "Une seule solution : le discriminant doit être nul ; écris-le avec le paramètre.",
  "parametre-a": "Une seule solution : le discriminant doit être nul ; écris-le avec a.",
  "developper": "Développe le membre de gauche et ramène tout à gauche pour obtenir ax² + bx + c = 0.",
  "parametre-b": "Une seule solution : le discriminant doit être nul ; écris-le avec le paramètre.",
  "racines": "Calcule le discriminant ; il n'est pas un carré parfait : simplifie sa racine dans les solutions.",
}, { des: 11 });
indicesForme("eq2fact", {
  "diffcarres1": "Factorise avec \\(a^2 - b^2 = (a - b)(a + b)\\), puis annule chaque facteur.",
  "trinome-simple": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de x, puis factorise.",
  "direct-frac": "Isole x² (divise par son coefficient) ; un nombre positif a deux racines carrées, une positive et une négative.",
  "direct": "Un nombre positif a deux racines carrées : une positive et son opposée.",
  "direct-plus": "Isole d'abord \\(x^2\\) ; un carré peut-il être négatif ?",
  "methode": (q) => /racine carrée/.test(q.q) ? "Pour prendre directement la racine carrée, il ne faut pas de terme en x : seulement x² et un nombre." : /évidence/.test(q.q) ? "Pour mettre x en évidence, les deux termes doivent contenir x, avec 0 de l'autre côté." : "Une factorisation « somme et produit » sert pour trois termes : x², un terme en x et un nombre.",
  "evidence": "Ramène tout du même côté, puis mets la lettre en évidence ; ne divise pas par elle.",
  "evidence-frac": "Mets le facteur commun en évidence (nombre et lettre), puis annule chaque facteur.",
  "carre-egal": "Si un carré vaut un nombre positif, alors ce qui est au carré vaut sa racine ou l'opposé de sa racine.",
  "frac-coef": "Chasse d'abord le dénominateur, puis isole \\(x^2\\).",
  "carre-parfait": "Reconnais un carré parfait (a + b)² ; un carré est nul seulement si ce qui est au carré est nul.",
  "trinome": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de x (attention aux signes).",
  "ramener-zero": "Le membre de droite n'est pas 0 : ramène tout du même côté, puis factorise.",
  "facteur-num": "Mets d'abord le facteur numérique en évidence, puis factorise le trinôme qui reste.",
  "carre-desordre": "Ordonne les termes (\\(x^2\\), puis \\(x\\), puis le nombre) ; un facteur commun peut simplifier.",
  "facteur-commun": "La même parenthèse apparaît dans les deux termes : mets-la en évidence.",
  "nombre-trinome": "Appelle \\(x\\) le nombre, traduis la phrase en équation, puis ramène tout du même côté.",
  "carres-egaux": "Deux carrés égaux : ce qui est au carré est égal, ou opposé ; deux cas à résoudre.",
  "carre-fois": "Appelle x le nombre, écris l'équation ; deux carrés égaux donnent deux cas.",
  "erreur": "La règle du produit nul ne marche qu'avec 0 de l'autre côté : ramène tout à gauche d'abord.",
}, { des: 11 });
indicesForme("probeq2", {
  "aire-perimetre": "Quel nombre positif a ce carré ? Une longueur ne peut pas être négative.",
  "mise-en-eq": "Deux entiers consécutifs s'écrivent \\(n\\) et \\(n + 1\\) ; leur produit, c'est l'un fois l'autre.",
  "chute": "Écris l'équation distance = hauteur de la falaise, puis isole \\(t^2\\) ; une durée est positive.",
  "pense-nombre": "Produit nul : chaque facteur peut valoir 0.",
  "balle": "La pierre touche l'eau quand la hauteur vaut 0 : résous \\(h(t) = 0\\) et garde une durée positive.",
  "rectangle": "Appelle x la largeur, écris la longueur avec x, puis l'aire ; ramène l'équation à 0.",
  "somme-produit": "Appelle x un des nombres ; l'autre est la somme moins x ; écris leur produit.",
  "nombres": "Traduis la phrase avec \\(n\\) et \\(n + 1\\), puis ramène tout du même côté.",
  "balle-formule": "La balle touche le sol quand la hauteur vaut 0 : résous \\(h(t) = 0\\) et garde une durée positive.",
  "consecutifs": "Deux entiers consécutifs s'écrivent \\(n\\) et \\(n + 1\\) : écris leur produit, puis ramène à 0.",
  "bordure": "La bande ajoute sa largeur des deux côtés : appelle x le côté cherché et écris le côté du grand carré.",
  "velo": "Écris la durée dans chaque cas (distance divisée par vitesse) : la deuxième vaut la première moins le temps gagné.",
  "cadre": "Le cadre ajoute sa largeur des deux côtés : écris les dimensions extérieures avec x, puis l'aire.",
  "jardin": "Le gazon forme un rectangle dont chaque dimension perd la largeur d'une allée.",
  "cartes": "Chacun des n élèves envoie une carte à tous les autres : combien de cartes chacun envoie-t-il ?",
  "carre-double": "Écris l'aire du nouveau carré et le double de l'ancienne, puis ramène à 0.",
  "boite": "Le fond de la boîte a pour côté celui de la plaque moins deux coins ; la hauteur est le côté d'un coin.",
  "trois-carres": "Trois entiers consécutifs s'écrivent x, x + 1, x + 2 : écris la somme de leurs carrés.",
  "pythagore": "Appelle x le plus petit côté, écris l'autre avec x, puis applique Pythagore.",
  "car-prix": "Écris la part de chacun avec n participants, puis avec moins de participants : la seconde vaut la première plus le supplément.",
}, { des: 11 });
