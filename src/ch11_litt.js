// Chantier 11e · 5. Calcul littéral (15.11) : une seule source pour litelab, valnum, reduire, monomes, parenth,
// distrib (calcul littéral 1) et idrem, factor (calcul littéral 2). Même standard que ch11_prop.js : au moins
// 3 formes par niveau, pas à pas (guide) sur toutes les questions, erreurs typiques (traps : { e: expression }
// ou { v: valeur }), étiquette ctx ; défi = problèmes en plusieurs étapes. Réponses littérales contrôlées par
// équivalence et par la forme demandée (reduced : réduit ; product + minFactors : factorisé au maximum).
(function () {
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
  const gcd2 = (a, b) => (b ? gcd2(b, a % b) : Math.abs(a));
  // ---------- polynômes : liste de termes [coef, { lettre: exposant }] ----------
  const key = (v) => Object.keys(v).filter((k) => v[k]).sort().map((k) => k + v[k]).join("");
  const deg = (v) => Object.values(v).reduce((s, p) => s + p, 0);
  /* 26.11 (revue p5, n° 10 : corrigé « −12ab + 4a² + 9b² ») : à degré égal, ordre lexicographique (a², ab, b²) */
  const lexo = (v, w) => { for (const k of [...new Set([...Object.keys(v), ...Object.keys(w)])].sort()) { const d = (w[k] || 0) - (v[k] || 0); if (d) return d; } return 0; };
  const norm = (L) => { const m = new Map(); for (const [c, v] of L) { const k = key(v); const o = m.get(k); m.set(k, o ? [o[0] + c, o[1]] : [c, { ...v }]); }
    return [...m.values()].filter(([c]) => Math.abs(c) > 1e-12).sort((a, b) => deg(b[1]) - deg(a[1]) || lexo(a[1], b[1]) || key(a[1]).localeCompare(key(b[1]))); };
  const mulP = (A, B) => norm(A.flatMap(([c, v]) => B.map(([d, w]) => { const u = { ...v }; for (const k in w) u[k] = (u[k] || 0) + w[k]; return [c * d, u]; })));
  const addP = (...Ls) => norm(Ls.flat());
  const neg = (L) => L.map(([c, v]) => [-c, v]);
  const sc = (k, L) => L.map(([c, v]) => [k * c, v]);
  const lit = (v, tex) => Object.keys(v).filter((k) => v[k]).sort().map((k) => k + (v[k] > 1 ? (tex ? "^{" + v[k] + "}" : "^" + v[k]) : "")).join(tex ? "" : "*");
  const cTex = (c) => (Number.isInteger(c) ? String(Math.abs(c)) : dec(Math.abs(c)));
  const tex = (L) => !L.length ? "0" : L.map(([c, v], i) => { const l = lit(v, true), s = c < 0 ? (i ? " - " : "-") : i ? " + " : "";
    return s + (l ? (Math.abs(c) === 1 ? "" : cTex(c)) + l : cTex(c)); }).join("");
  const plain = (L) => !L.length ? "0" : L.map(([c, v]) => { const l = lit(v, false); return (c < 0 ? "-" : "+") + (l ? Math.abs(c) + "*" + l : Math.abs(c)); }).join("").replace(/^\+/, "");
  const X1 = (c, v = { x: 1 }) => [[c, v]];
  const lin = (a, b, x = "x") => norm([[a, { [x]: 1 }], [b, {}]]); // ax + b
  const raw = (terms) => terms.map(([c, s], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (s ? (Math.abs(c) === 1 ? "" : Math.abs(c)) + s : Math.abs(c))).join(""); // écriture non réduite
  const par = (t) => "(" + t + ")";
  const sg = (n) => (n < 0 ? "-" : "+");
  // ---------- constructeurs de questions ----------
  const Qx = (q, L, sol, o = {}) => { const e = typeof L === "string" ? L : plain(L);
    const x = { q, spec: Object.assign({ kind: "expr", expr: e }, o.form ? { form: o.form } : {}, o.minFactors ? { minFactors: o.minFactors } : {}), sol };
    if (o.guide) x.guide = o.guide; if (o.canon) x.canon = o.canon; /* 12.12 (robot) */ if (o.ctx) x.ctx = o.ctx; if (o.fig) x.fig = o.fig;
    // Un piège qui coïncide avec la bonne réponse (cas particuliers des nombres tirés) est retiré.
    let target = null; try { target = Expr.parse(e); } catch (er) {}
    x.traps = (o.traps || []).filter((tr) => { try { return !target || !Expr.equivalent(Expr.parse(tr.e), target); } catch (er) { return false; } });
    return x; };
  const Qn = (q, value, sol, o = {}) => { const x = QV(q, value, sol, o.fig ? { fig: o.fig } : {}); if (o.guide) x.guide = o.guide; x.traps = o.traps || []; if (o.ctx) x.ctx = o.ctx; return x; };
  const GX = (ask, L, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr: typeof L === "string" ? L : plain(L) }, form ? { form } : {}), sol });
  const TX = (L, m) => ({ e: typeof L === "string" ? L : plain(L), m });
  const red = { form: "reduced" };
  const MULT = ["", "", "le double", "le triple", "le quadruple", "le quintuple"];

  // ===================== litelab : écrire une expression littérale =====================
  const LIT = {
    1: [
      () => { const m = R.int(2, 5), k = R.int(2, 9), up = R.rand() < 0.5, L = lin(m, up ? k : -k);
        return Qx("Écris l'expression littérale : « " + MULT[m] + " de " + M("x") + ", " + (up ? "augmenté" : "diminué") + " de " + k + " ».", L, M(tex(L)) + " : on prend d'abord " + MULT[m] + " de " + M("x") + " (" + M(m + "x") + "), puis on " + (up ? "ajoute" : "retire") + " " + k + ".",
          { ctx: "phrase", guide: [GX("Écris d'abord « " + MULT[m] + " de " + M("x") + " ».", X1(m), M(m + "x") + "."), GX("Puis " + (up ? "ajoute" : "retire") + " " + k + " :", L, M(tex(L)) + ".")],
            traps: [TX(m + "*(x" + (up ? "+" : "-") + k + ")", "Avec des parenthèses, on " + (up ? "ajouterait" : "retirerait") + " " + k + " avant de multiplier. Ici, on multiplie d'abord " + M("x") + ", puis on " + (up ? "ajoute" : "retire") + ".")] }); },
      () => { const m = R.int(2, 5), k = R.int(2, 9), y = pk(["x", "y", "a"]), e = m + "*(" + y + "+" + k + ")";
        return Qx("Écris l'expression littérale : « " + MULT[m] + " de la somme de " + M(y) + " et de " + k + " ».", e, M(m + "(" + y + " + " + k + ")") + " : la somme est calculée d'abord, donc entre parenthèses.",
          { ctx: "phrase-somme", guide: [GX("Écris d'abord « la somme de " + M(y) + " et de " + k + " ».", y + "+" + k, M(y + " + " + k) + "."), GX("Prends " + MULT[m] + " de cette somme (avec des parenthèses) :", e, M(m + "(" + y + " + " + k + ")") + ".")],
            traps: [TX(m + "*" + y + "+" + k, "Sans parenthèses, seul " + M(y) + " est multiplié. Ici, c'est toute la somme qu'on multiplie : elle va entre parenthèses.")] /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */ }); },
      /* 17.12 (lecture critique 11e ch. 5, n° 3 et n° 4) : le message de piège nomme l'erreur (c[4]) ; le corrigé explique (c[5]) au lieu de répéter
         le message ; pas à pas en deux étapes (la première opération, puis la dernière) au lieu d'une étape qui répétait la question. */
      () => { const c = pk([["le produit de x et du carré de y", "x*y^2", "x y^2", "(x*y)^2", "Tu as mis tout le produit au carré : relis quel nombre est au carré.", "Seul \\(y\\) est au carré, puis on multiplie par \\(x\\).", ["Le carré de \\(y\\) :", "y^2", "y^2"], "Le produit de \\(x\\) et de ce carré :"],
          ["le carré du produit de x et de y", "(x*y)^2", "(x y)^2", "x*y^2", "Tu n'as mis au carré qu'un des deux nombres : relis ce qui est au carré.", "On calcule d'abord le produit \\(xy\\), puis on élève tout ce produit au carré.", ["Le produit de \\(x\\) et de \\(y\\) :", "x*y", "xy"], "Le carré de ce produit (avec des parenthèses) :"],
          ["la somme des carrés de a et de b", "a^2+b^2", "a^2 + b^2", "(a+b)^2", "Tu as élevé la somme au carré : relis le premier mot de la phrase (somme ou carré ?).", "On élève chaque nombre au carré, puis on additionne les deux carrés.", ["Le carré de \\(a\\) :", "a^2", "a^2"], "La somme du carré de \\(a\\) et du carré de \\(b\\) :"],
          ["le carré de la somme de a et de b", "(a+b)^2", "(a + b)^2", "a^2+b^2", "Tu as additionné deux carrés : relis le premier mot de la phrase (somme ou carré ?).", "On calcule d'abord la somme \\(a + b\\), puis on élève toute la somme au carré.", ["La somme de \\(a\\) et de \\(b\\) :", "a+b", "a + b"], "Le carré de cette somme (avec des parenthèses) :"]]);
        return Qx("Écris l'expression littérale : « " + c[0].replace(/ (x|y|a|b)( |$)/g, " \\($1\\)$2") + " ».", c[1], M(c[2]) + ". " + c[5],
          { ctx: "carre", guide: [GX("Le début de la phrase donne l'opération faite en dernier : commence par l'autre. " + c[6][0], c[6][1], M(c[6][2]) + "."), GX(c[7], c[1], M(c[2]) + ".")], traps: [TX(c[3], c[4])] }); },
    ],
    2: [
      () => { const c = pk([["le nombre entier qui suit n", "n+1", "n + 1", "n*1"], ["le nombre pair qui suit 2n", "2*n+2", "2n + 2", "2*n+1"], ["la somme de trois nombres entiers consécutifs, le plus petit étant n", "3*n+3", "n + (n + 1) + (n + 2) = 3n + 3", "3*n"], ["le nombre impair qui suit 2n + 1", "2*n+3", "2n + 3", "2*n+2"], ["le produit d'un nombre entier n et de son successeur", "n*(n+1)", "n(n + 1)", "n+n+1"]]);
        const som = /^la somme/.test(c[0]); /* 03.12 (commentaire litelab-2-xgl) : au niveau 2, la somme est demandée sous forme réduite (calcul non accepté) */
        return Qx("Avec " + M("n") + " un nombre entier, écris " + (som ? "sous forme réduite " : "") + c[0].replace(/ (n|2n|2n \+ 1)( |$)/g, " \\($1\\)$2") + ".", c[1], M(c[2]) + ".",
          { ...(som ? red : {}), ctx: "entiers", guide: [GX("Écris l'expression (essaie avec " + M("n = 5") + " pour vérifier).", c[1], M(c[2]) + ".")], traps: [TX(c[3], "Essaie avec " + M("n = 5") + " : ton expression ne donne pas le bon nombre.")] }); },
      () => { const k = R.int(2, 9), w = pk(["x", "a"]), P = norm([[4, { [w]: 1 }], [2 * k, {}]]);
        return Qx("Un rectangle a une largeur " + M(w) + " et une longueur " + M(w + " + " + k) + ". Écris son périmètre sous forme réduite.", P, M("2 \\cdot " + w + " + 2(" + w + " + " + k + ") = " + tex(P)) + ".",
          { ...red, ctx: "perim", fig: FIG.rectFig(9, 5, w + " + " + k, w), guide: [GX("Additionne les quatre côtés : " + M(w + " + " + w + " + (" + w + " + " + k + ") + (" + w + " + " + k + ")") + ". Réduis.", P, M(tex(P)) + ".", "reduced")],
            traps: [TX(w + "*(" + w + "+" + k + ")", "Ça, c'est l'aire. Le périmètre est la longueur du tour : on additionne les côtés."), TX("2*" + w + "+" + k, "Ça, c'est un demi-périmètre (une largeur et une longueur).")] }); },
      () => { const k = R.int(2, 9), e = "x*(x+" + k + ")";
        return Qx("Un rectangle a une largeur " + M("x") + " et une longueur " + M("x + " + k) + ". Écris son aire.", e, M("A = x(x + " + k + ") = x^2 + " + k + "x") + ".",
          { ctx: "aire", fig: FIG.rectFig(9, 5, "x + " + k, "x"), guide: [GX("Aire = longueur · largeur. Écris-la.", e, M("x(x + " + k + ")") + " (ou, développé, " + M("x^2 + " + k + "x") + ").")],
            traps: [TX("4*x+" + 2 * k, "Ça, c'est le périmètre. L'aire est le produit longueur · largeur."), TX("x*x+" + k, "Tu as oublié les parenthèses : c'est toute la longueur qu'on multiplie par " + M("x") + ".")] }); },
    ],
    3: [
      () => { const a = R.int(2, 9), m = R.int(2, 5), drop = R.rand() < 0.5;
        const L = drop ? X1(m, { n: 1 }) : X1(1, { n: 1 });
        return Qx("Tour de magie : choisis un nombre " + M("n") + ". Ajoute " + a + ". Multiplie le résultat par " + m + ". " + (drop ? "Retire " + m * a + "." : "Retire " + m * a + ", puis divise par " + m + ".") + " Écris le résultat sous la forme la plus simple.", L,
          M(m + "(n + " + a + ") - " + m * a + " = " + m + "n + " + m * a + " - " + m * a + " = " + m + "n") + (drop ? "" : " ; divisé par " + m + " : " + M("n")) + ". On retrouve toujours le même résultat, quel que soit " + M("n") + ".",
          { ...red, ctx: "magie", guide: [GX("Écris le résultat après « multiplie par " + m + " ».", m + "*(n+" + a + ")", M(m + "(n + " + a + ")") + "."), GX("Développe et retire " + m * a + " : il reste ?", X1(m, { n: 1 }), M(m + "n + " + m * a + " - " + m * a + " = " + m + "n") + ".", "reduced"), ...(drop ? [] : [GX("Divise par " + m + " :", "n", M("n") + " : on retrouve le nombre de départ !", "reduced")])],
            traps: [TX(m + "*n+" + a + "-" + m * a, "On multiplie toute la somme " + M("n + " + a) + " par " + m + " : " + M(m + "(n + " + a + ")") + ".")] }); },
      () => { const k = R.int(2, 6), c = pk([["carré de côté x", "x^2", "x^2"], ["rectangle de " + M("2x") + " sur " + M("x"), "2*x^2", "2x^2"]]), e = c[1] + "-" + k * k;
        return Qx("Dans un " + (c[0].startsWith("carré") ? "carré de côté " + M("x") : c[0]) + ", on découpe un carré de côté " + k + " dans un coin. Écris l'aire de la figure restante.", e, M(c[2] + " - " + k + "^2 = " + c[2] + " - " + k * k) + ".",
          { ctx: "decoupe", guide: [GX("Aire de la grande figure ?", c[1], M(c[2]) + "."), GX("Retire l'aire du petit carré (" + k + " · " + k + ") :", e, M(c[2] + " - " + k * k) + ".")],
            traps: [TX(c[0].startsWith("carré") ? "(x-" + k + ")^2" : "2*(x-" + k + ")^2", "On n'enlève pas " + k + " au côté : on retire l'aire du petit carré, " + k * k + "."), TX(c[1] + "-" + k, "On retire une aire : celle du petit carré, " + k + "² = " + k * k + ".")] }); },
      /* 15.12 (/contenu 11C05, lecture du 14.12, n° 6 et n° 7) : âge, prix et taxi tirés au hasard (avant : toujours les mêmes nombres) ;
         « 3 fois son âge plus 4 ans » (lu 3(x + 4)) → « 4 ans de plus que le triple de son âge » ; pas à pas en deux étapes, la 1re = le plan. */
      () => { const T = pk(["age", "prix", "taxi"]);
        if (T === "age") { const w = pk(["Léa", "Noé", "Inès", "Yanis", "Mia", "Elio"]), m = R.int(2, 4), k = R.int(2, 9), L = lin(m + 1, k), P = lin(m, k);
          return Qx(w + " a " + M("x") + " ans. Son père a " + k + " ans de plus que " + MULT[m] + " de l'âge " + (/^[AEIOUYÉÈÎ]/.test(w) ? "d'" : "de ") + w + ". Écris la somme de leurs âges sous forme réduite." /* 17.12 (lecture critique 11e ch. 5, n° 6 : « son âge » pouvait désigner le père) */, L, "Le père a " + M(m + "x + " + k) + " ans ; somme : " + M("x + (" + m + "x + " + k + ") = " + tex(L)) + ".",
            { ...red, ctx: "age", guide: [GX("Plan : l'âge du père d'abord. Âge du père (en ans) ?", P, M(m + "x + " + k) + " : on prend " + MULT[m] + " de l'âge, puis on ajoute " + k + "."), GX("Somme des deux âges, réduite :", L, M("x + " + m + "x + " + k + " = " + tex(L)) + ".", "reduced")],
              traps: [TX(P, "C'est l'âge du père seulement : ajoute celui de " + w + "."), TX(lin(m + 1, m * k), "« " + k + " ans de plus que " + MULT[m] + " » : on prend d'abord " + MULT[m] + " de l'âge, puis on ajoute " + k + " (pas " + M(m + "(x + " + k + ")") + ").")] }); }
        if (T === "prix") { const p = R.int(3, 8), q = pk([2, 3, 4, 5, 6].filter((t) => t !== p)), B = R.int(2, 5), L = norm([[p, { a: 1 }], [q, { b: 1 }], [-B, {}]]);
          return Qx("Un cahier coûte " + M("a") + " CHF et un stylo " + M("b") + " CHF. Écris le prix de " + p + " cahiers et de " + q + " stylos, moins un bon de " + B + " CHF.", L, M(p + "a + " + q + "b - " + B) + ".",
            { ...red, ctx: "prix", guide: [GX("Plan : article par article. Prix des " + p + " cahiers ?", X1(p, { a: 1 }), M(p + "a") + "."), GX("Prix total, moins le bon :", L, M(tex(L)) + ".", "reduced")],
              traps: [TX(norm([[p, { a: 1 }], [q, { b: 1 }]]), "N'oublie pas le bon de " + B + " CHF."), TX(norm([[p + q, { a: 1 }], [p + q, { b: 1 }], [-B, {}]]), "Chaque cahier coûte " + M("a") + " et chaque stylo " + M("b") + " : on ne mélange pas les deux prix.")] }); }
        const pc = R.int(5, 8), pu = pk([2, 3]), n = pk([2, 3]), U = lin(pu, pc, "k"), L = lin(n * pu, n * pc, "k");
        return Qx("Un taxi demande " + pc + " CHF de prise en charge et " + pu + " CHF par km. Écris, sous forme réduite, le prix total de " + (n === 2 ? "deux" : "trois") + " courses identiques de " + M("k") + " km chacune.", L, M(n + "(" + tex(U) + ") = " + tex(L)) + " : chaque course a sa prise en charge.",
          { ...red, ctx: "taxi", guide: [GX("Plan : le prix d'UNE course d'abord. Prix d'une course de " + M("k") + " km ?", U, M(tex(U)) + "."), GX("Prix des " + n + " courses, réduit :", L, M(n + "(" + tex(U) + ") = " + tex(L)) + ".", "reduced")],
            traps: [TX(U, "C'est le prix d'une seule course : on en veut " + n + "."), TX(lin(n * pu, pc, "k"), "Chaque course a sa propre prise en charge : elle compte " + n + " fois.")] }); },
    ],
  };

  // ===================== valnum : substituer =====================
  const VAL = {
    1: [
      () => { const a = R.int(2, 5), b = nz(-6, 6), x = -R.int(2, 4), v = a * x * x + b * x;
        return Qn("Calcule " + M(a + "x^2 " + (b < 0 ? "- " : "+ ") + Math.abs(b) + "x") + " pour " + M("x = " + x) + ".", v, M(a + " \\cdot (" + x + ")^2 " + (b < 0 ? "- " : "+ ") + Math.abs(b) + " \\cdot (" + x + ") = " + a * x * x + (b * x < 0 ? " - " : " + ") + Math.abs(b * x) + " = " + v) + ".",
          { ctx: "poly", guide: [GS("Calcule d'abord " + M("(" + x + ")^2") + ".", x * x, M("(" + x + ")^2 = " + x * x) + " : un carré est positif."), GS("Puis " + M(a + "x^2 = " + a + " \\cdot " + x * x) + " :", a * x * x, M(a * x * x) + "."), GS("Et " + M((b < 0 ? "-" : "") + Math.abs(b) + "x") + " pour " + M("x = " + x) + ", puis le total :", v, M(a * x * x + (b * x < 0 ? " - " : " + ") + Math.abs(b * x) + " = " + v) + ".")],
            traps: [{ v: -a * x * x + b * x, m: "Tu as gardé le signe « − » : on met la valeur négative entre parenthèses avant d'élever au carré, et un carré est positif." }, { v: (a * x) ** 2 + b * x, m: "Seul " + M("x") + " est au carré, pas " + M(a + "x") + "." }] }); },
      () => { const a = R.int(3, 12), b = R.int(2, 5), x = -R.int(2, 6), v = a - b * x;
        return Qn("Calcule " + M(a + " - " + b + "x") + " pour " + M("x = " + x) + ".", v, M(a + " - " + b + " \\cdot (" + x + ") = " + a + " + " + -b * x + " = " + v) + ".",
          { ctx: "lin", guide: [GS("Calcule " + M(b + " \\cdot (" + x + ")") + ".", b * x, M(b * x) + "."), GS("Puis " + M(a + " - (" + b * x + ")") + " :", v, "Moins un nombre négatif, c'est plus : " + M(v) + ".")],
            traps: [{ v: a + b * x, m: "Soustraire " + M(b * x) + ", c'est ajouter " + M(-b * x) + "." }] }); },
      () => { const L = R.int(5, 15) + pk([0, 0.5]), l = R.int(2, 9), c = pk([["P = 2(L + l)", 2 * (L + l), "2(" + dec(L) + " + " + l + ") = " + dec(2 * (L + l)), 2 * L + l, "Les parenthèses d'abord : on additionne L et l, puis on multiplie la somme par 2.", "perim"], ["A = L \\cdot l", L * l, dec(L) + " \\cdot " + l + " = " + dec(L * l), L + l, "L'aire est un produit, pas une somme.", "aire"]]);
        return Qn("Utilise la formule " + M(c[0]) + " pour un rectangle de longueur " + M("L = " + dec(L)) + " cm et de largeur " + M("l = " + l) + " cm (résultat en " + (c[5] === "aire" ? "cm²" : "cm") + ").", c[1], M(c[2]) + ".",
          { ctx: c[5], guide: [GS("Remplace " + M("L") + " et " + M("l") + " par leurs valeurs et calcule.", c[1], M(c[2]) + ".")], traps: [{ v: c[3], m: c[4] }] }); },
    ],
    2: [
      () => { const b = R.int(2, 5), c = R.int(2, 4), a = -pk([1, 2, 3, 4].filter((t) => t !== c * b)), v = a * a - c * a * b + b; /* 15.12 (lecture n° 5) : a ≠ −cb, sinon les deux pièges donnent la même valeur */
        return Qn("Calcule " + M("a^2 - " + c + "ab + b") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M("(" + a + ")^2 - " + c + " \\cdot (" + a + ") \\cdot " + b + " + " + b + " = " + a * a + " + " + -c * a * b + " + " + b + " = " + v) + ".",
          { ctx: "deux", guide: [GS("Calcule " + M("(" + a + ")^2") + ".", a * a, M(a * a) + "."), GS("Calcule " + M(c + " \\cdot (" + a + ") \\cdot " + b) + ".", c * a * b, M(c * a * b) + "."), GS("Total : " + M(a * a + " - (" + c * a * b + ") + " + b) + " ?", v, M(v) + ".")],
            traps: [{ v: -a * a - c * a * b + b, m: "Tu as gardé le signe « − » : un carré est positif." }, { v: a * a + c * a * b + b, m: "Tu t'es trompé de signe sur le produit : compte les facteurs négatifs." }] }); },
      () => { const x = pk([0.5, 1.5, 2.5]), a = R.int(2, 4), b = R.int(3, 7), v = +(x * x - a * x + b).toFixed(4);
        return Qn("Calcule " + M("x^2 - " + a + "x + " + b) + " pour " + M("x = " + dec(x)) + ".", v, M(dec(x) + "^2 - " + a + " \\cdot " + dec(x) + " + " + b + " = " + dec(x * x) + " - " + dec(a * x) + " + " + b + " = " + dec(v)) + ".",
          { ctx: "dec", guide: [GS("Calcule " + M(dec(x) + "^2") + ".", x * x, M(dec(x) + " \\cdot " + dec(x) + " = " + dec(x * x)) + "."), GS("Total ?", v, M(dec(v)) + ".")],
            traps: [{ v: +(2 * x - a * x + b).toFixed(4), m: M(dec(x) + "^2") + " veut dire " + M(dec(x) + " \\cdot " + dec(x)) + ", pas " + M("2 \\cdot " + dec(x)) + "." }] }); },
      () => { const B = R.int(6, 14), b = R.int(2, B - 2), h = R.int(3, 8), v = ((B + b) * h) / 2;
        return Qn("L'aire d'un trapèze est " + M("A = \\frac{(B + b) \\cdot h}{2}") + ". Calcule-la pour " + M("B = " + B) + " cm, " + M("b = " + b) + " cm et " + M("h = " + h) + " cm (en cm²).", v, M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = \\frac{" + (B + b) * h + "}{2} = " + dec(v)) + " cm².",
          { ctx: "trapeze", guide: [GS("Calcule d'abord la parenthèse " + M("B + b") + ".", B + b, M(B + b) + "."), GS("Puis " + M("\\frac{" + (B + b) + " \\cdot " + h + "}{2}") + " :", v, M(dec(v)) + " cm².")],
            traps: [{ v: B + (b * h) / 2, m: "La parenthèse se calcule d'abord : " + M("B + b") + ", puis on multiplie par " + M("h") + "." }] }); },
    ],
    3: [
      () => { const x = pk([[-2, 3], [2, 3], [-1, 2], [-3, 2]]), a = pk([6, 12]), b = R.int(2, 5), c = R.int(1, 5), xv = x[0] / x[1], v = a * xv * xv - b * xv + c;
        return Qn("Calcule " + M(a + "x^2 - " + b + "x + " + c) + " pour " + M("x = " + frac(x[0], x[1])) + " (résultat exact).", v, M(a + " \\cdot " + frac(x[0] * x[0], x[1] * x[1]) + " - " + b + " \\cdot (" + frac(x[0], x[1]) + ") + " + c + " = " + frac(a * x[0] * x[0], x[1] * x[1]) + (b * x[0] < 0 ? " + " : " - ") + frac(Math.abs(b * x[0]), x[1]) + " + " + c + " = " + frac(Math.round(v * 36), 36)) + ".",
          { ctx: "frac", guide: [GS("Calcule " + M("x^2 = (" + frac(x[0], x[1]) + ")^2") + ".", xv * xv, M(frac(x[0] * x[0], x[1] * x[1])) + "."), GS("Calcule " + M(a + "x^2") + ".", a * xv * xv, M(frac(a * x[0] * x[0], x[1] * x[1])) + "."), GS("Calcule " + M("-" + b + "x = -" + b + " \\cdot (" + frac(x[0], x[1]) + ")") + ".", -b * xv, M(frac(-b * x[0], x[1])) + "."), GS("Additionne les trois termes : " + M(frac(a * x[0] * x[0], x[1] * x[1]) + (b * x[0] < 0 ? " + " : " - ") + frac(Math.abs(b * x[0]), x[1]) + " + " + c) + " (résultat exact) ?", v, M(frac(Math.round(v * 36), 36)) + ".")], /* 10.12 (lecture critique ch. 5, n° 10 : le terme −bx était sauté) */
            traps: [{ v: -a * xv * xv - b * xv + c, m: "Le carré d'un nombre négatif est positif." }] }); },
      /* 10.12 (lecture critique ch. 5, n° 9 : « (a − b)² pour a = 3 et b = −5 » plus facile que le niveau 2) : deux lettres, un
         coefficient dans la parenthèse et un produit à soustraire, b négatif. */
      () => { const a = R.int(2, 5), b = -R.int(1, 4), u = a - 2 * b, v = u * u - a * b;
        return Qn("Calcule " + M("(a - 2b)^2 - ab") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M("(" + a + " - 2 \\cdot (" + b + "))^2 - " + a + " \\cdot (" + b + ") = " + u + "^2 + " + -a * b + " = " + u * u + " + " + -a * b + " = " + v) + ".",
          { ctx: "carre", guide: [GS("Calcule d'abord la parenthèse " + M("a - 2b = " + a + " - 2 \\cdot (" + b + ")") + ".", u, M(u) + "."), GS("Élève-la au carré :", u * u, M(u + "^2 = " + u * u) + "."), GS("Calcule " + M("ab = " + a + " \\cdot (" + b + ")") + ".", a * b, M(a * b) + "."), GS("Total " + M(u * u + " - (" + a * b + ")") + " ?", v, "Soustraire un nombre négatif, c'est ajouter : " + M(v) + ".")],
            traps: [{ v: a * a - 4 * b * b - a * b, m: M("(a - 2b)^2") + " n'est pas " + M("a^2 - (2b)^2") + " : on calcule la parenthèse, puis on élève au carré." }, { v: (a + 2 * b) ** 2 - a * b, m: "Attention au signe dans la parenthèse : on soustrait " + M("2 \\cdot (" + b + ")") + ", un nombre négatif." }, { v: u * u + a * b, m: "Attention au signe de " + M("ab") + " : " + M("b") + " est négatif, et on soustrait ce produit." }] }); },
      () => { const x = -R.int(2, 4), k = R.int(2, 5), v = x ** 3 - k * x;
        return Qn("Calcule " + M("x^3 - " + k + "x") + " pour " + M("x = " + x) + ".", v, M("(" + x + ")^3 - " + k + " \\cdot (" + x + ") = " + x ** 3 + " + " + -k * x + " = " + v) + ".",
          { ctx: "cube", guide: [GS("Calcule " + M("(" + x + ")^3") + " (trois facteurs négatifs).", x ** 3, M("(" + x + ") \\cdot (" + x + ") \\cdot (" + x + ") = " + x ** 3) + " : un cube garde le signe."), GS("Puis " + M("-" + k + "x") + " pour " + M("x = " + x) + ", et le total :", v, M("-" + k + " \\cdot (" + x + ") = +" + -k * x) + " ; " + M(x ** 3 + " + " + -k * x + " = " + v) + ".")] /* 17.12 (lecture critique 11e ch. 5, n° 4 : le +12 tombait du ciel) */,
            traps: [{ v: -(x ** 3) - k * x, m: "Le cube d'un nombre négatif est négatif (trois signes « − »)." }] }); },
    ],
  };

  // ===================== reduire : réduire, ordonner =====================
  const RED = {
    1: [
      () => { const v = pk(["x", "y", "a"]); let a, b, c, d; do { a = nz(-9, 9); c = nz(-9, 9); b = nz(-9, 9); d = nz(-9, 9); } while (a + c === 0 || b + d === 0 || a + c === 1);
        const L = norm([[a + c, { [v]: 1 }], [b + d, {}]]);
        return Qx("Réduis : " + M(raw([[a, v], [b, ""], [c, v], [d, ""]])) + ".", L, "Termes en " + M(v) + " : " + M(a + (c < 0 ? " - " : " + ") + Math.abs(c) + " = " + (a + c)) + ". Nombres : " + M(b + (d < 0 ? " - " : " + ") + Math.abs(d) + " = " + (b + d)) + ". Donc " + M(tex(L)) + ".",
          { ...red, ctx: "lin", guide: [GX("Regroupe les termes en " + M(v) + " :", X1(a + c, { [v]: 1 }), M((a + c) + v) + ".", "reduced"), GX("Ajoute les nombres seuls :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + b + c + d) + "*" + v, "On n'additionne pas des " + M(v) + " et des nombres seuls : ce ne sont pas des termes semblables.")] }); },
      () => { let a, b, c, d; do { a = nz(-8, 8); b = nz(-8, 8); c = nz(-8, 8); d = nz(-8, 8); } while (a + c === 0 || b + d === 0);
        const L = norm([[a + c, { a: 1 }], [b + d, { b: 1 }]]);
        return Qx("Réduis : " + M(raw([[a, "a"], [b, "b"], [c, "a"], [d, "b"]])) + ".", L, "Les " + M("a") + " ensemble, les " + M("b") + " ensemble : " + M(tex(L)) + ".",
          { ...red, ctx: "ab", guide: [GX("Regroupe les termes en " + M("a") + " :", X1(a + c, { a: 1 }), M((a + c) + "a") + ".", "reduced"), GX("Puis ceux en " + M("b") + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + b + c + d) + "*a*b", "On ne mélange pas les " + M("a") + " et les " + M("b") + " : ce ne sont pas des termes semblables.")] }); },
      () => { let a, b, c, k; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); k = nz(-9, 9); } while (a + b + c === 0);
        const L = norm([[a + b + c, { x: 1 }], [k, {}]]);
        return Qx("Réduis : " + M(raw([[a, "x"], [k, ""], [b, "x"], [c, "x"]])) + ".", L, M(raw([[a, "x"], [b, "x"], [c, "x"]]) + " = " + (a + b + c === 1 ? "" : a + b + c === -1 ? "-" : a + b + c) + "x") + ", donc " + M(tex(L)) + " (le nombre " + M(k) + " reste seul)." /* 17.12 (lecture critique 11e ch. 5, n° 6 : corrigé « −7x et le nombre 8 : » cassé) */,
          { ...red, ctx: "trois", guide: [GX("Combien de " + M("x") + " en tout ?", X1(a + b + c), M(a + " + " + par(b) + " + " + par(c) + " = " + (a + b + c)) + ".", "reduced"), GX("Écris le résultat réduit :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + b + c + k) + "*x", "Le nombre " + M(k) + " reste seul : il n'y a pas de " + M("x") + " avec lui.")] }); },
    ],
    2: [
      () => { let a, b, c, d, e; do { a = nz(-5, 5); b = nz(-7, 7); c = nz(-9, 9); d = nz(-5, 5); e = nz(-7, 7); } while (a + d === 0 || b + e === 0);
        const L = norm([[a + d, { x: 2 }], [b + e, { x: 1 }], [c, {}]]);
        return Qx("Réduis et ordonne : " + M(raw([[a, "x^2"], [b, "x"], [c, ""], [d, "x^2"], [e, "x"]])) + ".", L, "Les " + M("x^2") + " : " + M(tex(X1(a + d, { x: 2 }))) + " ; les " + M("x") + " : " + M(tex(X1(b + e))) + ". Donc " + M(tex(L)) + ".",
          { ...red, ctx: "x2", guide: [GX("Regroupe les termes en " + M("x^2") + " :", X1(a + d, { x: 2 }), M(tex(X1(a + d, { x: 2 }))) + " (l'exposant ne change pas).", "reduced"), GX("Regroupe les termes en " + M("x") + " :", X1(b + e), M(tex(X1(b + e))) + ".", "reduced"), GX("Écris le tout, du plus grand exposant au plus petit :", L, M(tex(L)) + ".", "reduced")], /* 10.12 (lecture critique ch. 5, n° 10) : étape des termes en x */
            traps: [TX((a + d) + "*x^4+" + (b + e) + "*x+" + c, "On n'additionne pas les exposants : " + M("x^2 + x^2 = 2x^2") + ", pas " + M("x^4") + "."), TX((a + d + b + e) + "*x^3+" + c, "Des " + M("x^2") + " et des " + M("x") + " ne sont pas semblables.")] }); },
      () => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + c === 0 || b + d === 0);
        const L = norm([[a + c, { x: 1, y: 1 }], [b + d, { x: 1 }]]);
        return Qx("Réduis : " + M(raw([[a, "xy"], [b, "x"], [c, "xy"], [d, "x"]])) + ".", L, "Les " + M("xy") + " ensemble, les " + M("x") + " ensemble : " + M(tex(L)) + ".",
          { ...red, ctx: "xy", guide: [GX("Regroupe les termes en " + M("xy") + " :", X1(a + c, { x: 1, y: 1 }), M(tex(X1(a + c, { x: 1, y: 1 }))) + ".", "reduced"), GX("Regroupe aussi les termes en " + M("x") + " : résultat ?", L, "Les " + M("x") + " : " + M(tex(X1(b + d))) + ", donc " + M(tex(L)) + ".", "reduced")], /* 15.12 (lecture n° 7) : les termes en x ont leur calcul (2 étapes : N1 ailleurs) */
            traps: [TX((a + b + c + d) + "*x*y", M("xy") + " et " + M("x") + " ne sont pas semblables : la partie littérale doit être exactement la même.")] }); },
      () => { let a, b, c, d, e; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); e = nz(-9, 9); } while (a + c === 0 || b + d === 0 || a + c + b + d === 0);
        const L = norm([[a + c, { x: 2 }], [b + d, { x: 1 }], [e, {}]]);
        return Qx("Réduis et ordonne : " + M(raw([[b, "x"], [e, ""], [a, "x^2"], [d, "x"], [c, "x^2"]])) + ".", L, M(tex(L)) + " : les termes semblables ont la même lettre avec le même exposant.",
          { ...red, ctx: "desordre", guide: [GX("Les termes en " + M("x^2") + " :", X1(a + c, { x: 2 }), M((a + c) + "x^2") + ".", "reduced"), GX("Les termes en " + M("x") + " :", X1(b + d), M((b + d) + "x") + ".", "reduced"), GX("Résultat ordonné :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + c + b + d) + "*x^2+" + e, "Des " + M("x") + " et des " + M("x^2") + " ne s'additionnent pas.")] }); },
    ],
    3: [
      /* 10.12 (lecture critique ch. 5, n° 1, grave) : pour 4 et 6, le corrigé disait « dénominateur commun le plus petit : 24 » ;
         c'est le ppmc (12), et les numérateurs sont amplifiés en conséquence. */
      () => { const [p, q] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5]]), a = R.int(1, 3), b = R.int(1, 3), sgn = pk([1, -1]), d = (p * q) / gcd2(p, q), na = a * (d / p), nb = b * (d / q), n = na + sgn * nb, g = gcd2(n, d), e = "(" + n / g + ")*x/" + d / g,
          cf = (k) => (k === 1 ? "" : k === -1 ? "-" : k), fxr = d / g === 1 ? cf(n / g) + "x" : (n < 0 ? "-" : "") + "\\frac{" + cf(Math.abs(n / g)) + "x}{" + d / g + "}";
        if (n === 0 || gcd2(a, p) !== 1 || gcd2(b, q) !== 1) return RED[3][0]();
        return Qx("Réduis : " + M("\\frac{" + (a > 1 ? a : "") + "x}{" + p + "} " + (sgn > 0 ? "+" : "-") + " \\frac{" + (b > 1 ? b : "") + "x}{" + q + "}") + ".", e,
          "Dénominateur commun " + M(d) + " : " + M("\\frac{" + na + "x}{" + d + "} " + (sgn > 0 ? "+" : "-") + " \\frac{" + nb + "x}{" + d + "} = " + fxr) + ".",
          { ...red, ctx: "fractions", guide: [GS("Quel est le dénominateur commun le plus petit ?", d, M(d) + " (plus petit multiple commun de " + p + " et de " + q + ")."), GX("Additionne les numérateurs sur ce dénominateur et simplifie :", e, M(fxr) + ".", "reduced")],
            traps: [TX("(" + (a + sgn * b) + ")*x/" + (p + q), "On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")] }); },
      () => { let a, b, c, d, e; do { a = nz(-4, 4); b = nz(-4, 4); c = nz(-4, 4); d = nz(-4, 4); e = nz(-4, 4); } while (a + c + e === 0 || b + d === 0);
        const L = norm([[a + c + e, { a: 2, b: 1 }], [b + d, { a: 1, b: 2 }]]);
        return Qx("Réduis : " + M(raw([[a, "a^2b"], [b, "ab^2"], [c, "a^2b"], [d, "ab^2"], [e, "a^2b"]])) + ".", L, M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables (exposants différents) : " + M(tex(L)) + ".",
          { ...red, ctx: "a2b", guide: [GX("Regroupe les termes en " + M("a^2b") + " :", X1(a + c + e, { a: 2, b: 1 }), M((a + c + e) + "a^2b") + ".", "reduced"), GX("Puis ceux en " + M("ab^2") + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + b + c + d + e) + "*a^2*b", M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables : les exposants ne sont pas les mêmes.")] }); },
      () => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 6), w = pk(["Max", "Lina", "Noé"]), L = norm([[b, { x: 2 }], [a + c, { x: 1 }]]);
        return Qx(w + " écrit : « " + M(a + "x + " + b + "x^2 = " + (a + b) + "x^3") + " ». Trouve l'erreur, puis réduis correctement " + M(a + "x + " + b + "x^2 + " + c + "x") + ".", L,
          "Erreur : " + M("x") + " et " + M("x^2") + " ne sont pas semblables ; on ne peut pas les additionner. " + M(a + "x + " + c + "x = " + (a + c) + "x") + ", donc " + M(tex(L)) + ".",
          { ...red, ctx: "erreur", guide: [GX("Quels termes sont semblables ? Additionne-les :", X1(a + c), M(a + "x + " + c + "x = " + (a + c) + "x") + ".", "reduced"), GX("Écris le résultat réduit et ordonné :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a + b + c) + "*x^3", "C'est l'erreur de " + w + " : " + M("x") + " et " + M("x^2") + " ne s'additionnent pas.")] }); },
      /* 25.11 (audit de niveau 11e, tools/niveau_11.md) : fractions à numérateur binôme, comme le dossier de calcul
         littéral de la classe pilote (Ex. 17 : (x + 5)/3 − (x − 1)/2) ; le niveau 3 n'avait que x/4 + x/6. */
      () => { let p, q, a1, b1, a2, b2, op, L, cx, c0;
        do { [p, q] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [6, 4], [5, 10], [3, 6]]); a1 = pk([1, 1, 2, 3]); a2 = pk([1, 1, 2, 3]); b1 = nz(-7, 7); b2 = nz(-7, 7); op = pk([1, -1]);
          L = (p * q) / gcd2(p, q); cx = (L / p) * a1 + op * (L / q) * a2; c0 = (L / p) * b1 + op * (L / q) * b2; }
        while (cx === 0 || c0 === 0 || gcd2(gcd2(cx, c0), L) !== 1);
        const num = (a, b) => (a === 1 ? "" : a) + "x" + (b < 0 ? " - " + -b : " + " + b), N = norm([[cx, { x: 1 }], [c0, {}]]), e = "(" + plain(N) + ")/" + L;
        const k1 = L / p, k2 = L / q, mul = (k, a, b) => (k === 1 ? "(" + num(a, b) + ")" : k + "(" + num(a, b) + ")");
        const wrong = norm([[cx, { x: 1 }], [k1 * b1 + k2 * b2, {}]]);
        return Qx("Réduis et écris en une seule fraction : " + M("\\frac{" + num(a1, b1) + "}{" + p + "} " + (op > 0 ? "+" : "-") + " \\frac{" + num(a2, b2) + "}{" + q + "}") + ".", e,
          "Dénominateur commun " + M(L) + " : " + M("\\frac{" + mul(k1, a1, b1) + (op > 0 ? " + " : " - ") + mul(k2, a2, b2) + "}{" + L + "} = \\frac{" + tex(N) + "}{" + L + "}") + (op < 0 ? " (le « − » s'applique à tout le second numérateur)." : "."),
          { form: "onefrac", ctx: "fractions-binomes",
            guide: [GS("Quel est le plus petit dénominateur commun ?", L, M(L) + "."), GX("Numérateur, une fois les parenthèses enlevées et réduit :", N, M(tex(N)) + ".", "reduced"), GX("Résultat en une seule fraction :", e, M("\\frac{" + tex(N) + "}{" + L + "}") + ".", "onefrac")],
            traps: [...(op < 0 ? [TX("(" + plain(wrong) + ")/" + L, "Le « − » devant la seconde fraction change le signe de TOUT son numérateur : " + M("-" + mul(k2, a2, b2)) + ".")] : []),
              TX("(" + plain(norm([[a1 + op * a2, { x: 1 }], [b1 + op * b2, {}]])) + ")/" + (p + q), "On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")] }); },
    ],
  };

  // ===================== monomes : multiplier des monômes =====================
  const MON = {
    1: [
      () => { const a = R.int(2, 9), b = R.int(2, 9), v = pk(["x", "a", "y"]), L = X1(a * b, { [v]: 2 });
        return Qx("Calcule : " + M(a + v + " \\cdot " + b + v) + ".", L, M(a + " \\cdot " + b + " = " + a * b) + " et " + M(v + " \\cdot " + v + " = " + v + "^2") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "simple", guide: [GS("Multiplie les coefficients :", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GX("Multiplie les parties littérales (" + M(v + " \\cdot " + v) + ") et écris le résultat :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX((a * b) + "*" + v, M(v + " \\cdot " + v + " = " + v + "^2") + ", pas " + M(v) + "."), TX((a + b) + "*" + v + "^2", "On multiplie les coefficients, on ne les additionne pas.")] }); },
      () => { const a = R.int(2, 7), b = R.int(3, 7), m = R.int(2, 4), n = R.int(2, 5), L = X1(a * b, { x: m + n });
        return Qx("Calcule : " + M(a + "x^{" + m + "} \\cdot " + b + "x^{" + n + "}") + ".", L, M(a * b) + " et " + M("x^{" + m + " + " + n + "} = x^{" + (m + n) + "}") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "exposants", guide: [GS("Multiplie les coefficients :", a * b, M(a * b) + "."), GS("Exposant de " + M("x") + " : on additionne les exposants. Lequel ?", m + n, M(m + " + " + n + " = " + (m + n)) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a * b + "*x^" + m * n, "On additionne les exposants (" + M("x^{" + m + "} \\cdot x^{" + n + "} = x^{" + (m + n) + "}") + "), on ne les multiplie pas."), TX((a + b) + "*x^" + (m + n), "Tu as additionné les coefficients : dans un produit, on les multiplie.")] }); },
      () => { const a = -R.int(2, 7), b = R.int(2, 7), L = X1(a * b, { y: 3 });
        return Qx("Calcule : " + M("(" + a + "y) \\cdot (" + b + "y^2)") + ".", L, "Signe : " + M("- \\cdot + = -") + ". " + M(Math.abs(a) * b) + " et " + M("y^3") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "signe", guide: [GS("Coefficient (avec son signe) :", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(-a * b + "*y^3", "Attention au signe : un négatif fois un positif donne un négatif.")] }); },
    ],
    2: [
      () => { const a = -R.int(2, 5), b = R.int(2, 5), m = R.int(2, 3), n = R.int(2, 4), L = X1(a * b, { a: m + 1, b: n + 1 });
        return Qx("Calcule : " + M("(" + a + "a^{" + m + "}b) \\cdot (" + b + "ab^{" + n + "})") + ".", L, M(a * b) + " ; " + M("a^{" + m + "} \\cdot a = a^{" + (m + 1) + "}") + " ; " + M("b \\cdot b^{" + n + "} = b^{" + (n + 1) + "}") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "deuxlettres", guide: [GS("Coefficient :", a * b, M(a * b) + "."), GS("Exposant de " + M("a") + " (" + M("a^{" + m + "} \\cdot a^1") + ") :", m + 1, M(m + 1) + "."), GX("Écris le monôme complet :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a * b + "*a^" + m + "*b^" + n, "Une lettre écrite sans exposant a l'exposant 1 : " + M("a^{" + m + "} \\cdot a = a^{" + (m + 1) + "}") + ".")] }); },
      () => { const a = R.int(2, 4), b = R.int(2, 4), c = -R.int(2, 3), L = X1(a * b * c, { x: 3, y: 4 });
        return Qx("Calcule : " + M("(" + a + "x^2y) \\cdot (" + b + "xy^2) \\cdot (" + c + "y)") + ".", L, M(a + " \\cdot " + b + " \\cdot (" + c + ") = " + a * b * c) + " ; " + M("x^{2+1} = x^3") + " ; " + M("y^{1+2+1} = y^4") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "trois", guide: [GS("Coefficient :", a * b * c, M(a * b * c) + "."), GS("Exposant de " + M("y") + " ?", 4, M("1 + 2 + 1 = 4") + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a * b * c + "*x^2*y^2", "Additionne les exposants de chaque lettre (une lettre seule = exposant 1).")] }); },
      () => { const k = pk([2, 3, 4, 5, -2, -3]), m = R.int(2, 4), L = X1(k * k, { x: 2 * m });
        return Qx("Calcule : " + M("(" + k + "x^{" + m + "})^2") + ".", L, M("(" + k + ")^2 = " + k * k) + " et " + M("(x^{" + m + "})^2 = x^{" + 2 * m + "}") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "carre", guide: [GS("Coefficient : " + M("(" + k + ")^2") + " ?", k * k, M(k * k) + "."), GS("Exposant : " + M("x^{" + m + "} \\cdot x^{" + m + "}") + " ?", 2 * m, M(m + " + " + m + " = " + 2 * m) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(k + "*x^" + 2 * m, "Tu n'as mis au carré que la lettre : le coefficient aussi est au carré."), TX(k * k + "*x^" + (m + 2), "Tu as ajouté 2 à l'exposant : au carré, l'exposant est multiplié par 2.")] }); },
    ],
    3: [
      () => { const a = R.int(2, 6), b = R.int(2, 6), m = R.int(1, 3), n = R.int(1, 3), L = X1(b, { x: n });
        return Qx("Trouve le monôme " + M("M") + " : " + M("M \\cdot " + a + "x^{" + m + "} = " + a * b + "x^{" + (m + n) + "}") + ".", L, "Coefficient : " + M(a * b + " : " + a + " = " + b) + ". Exposant : " + M((m + n) + " - " + m + " = " + n) + ". " + M("M = " + tex(L)) + ".",
          { ...red, ctx: "manquant", guide: [GS("Coefficient de " + M("M") + " (" + M(a + " \\cdot ? = " + a * b) + ") :", b, M(b) + "."), GS("Exposant de " + M("x") + " (" + M(m + " + ? = " + (m + n)) + ") :", n, M(n) + "."), GX("Écris " + M("M") + " :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a * b - a + "*x^" + n, "On cherche le facteur manquant : on divise les coefficients, on ne soustrait pas."), TX(b + "*x^" + (m + n), "Tu as recopié l'exposant du produit : celui de " + M("M") + " est ce qui manque pour l'atteindre."), TX(a * b + "*x^" + n, "Le coefficient de " + M("M") + " fois " + a + " doit donner " + a * b + ".")] }); },
      () => { const k = R.int(2, 9), m = R.int(2, 4), L = X1(k, { x: m });
        return Qx("Trouve le monôme " + M("M") + ", de coefficient positif, tel que " + M("M^2 = " + k * k + "x^{" + 2 * m + "}") + ".", L, M("(" + k + "x^{" + m + "})^2 = " + k * k + "x^{" + 2 * m + "}") + ", donc " + M("M = " + tex(L)) + ".",
          { ...red, ctx: "racine", guide: [GS("Quel nombre positif au carré donne " + k * k + " ?", k, M(k) + "."), GS("Quel exposant, doublé, donne " + 2 * m + " ?", m, M(m) + "."), GX("Écris " + M("M") + " :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(k + "*x^" + (2 * m - 2), "Tu as soustrait 2 à l'exposant : au carré, l'exposant est multiplié par 2 (cherche donc la moitié)."), TX(k + "*x^" + 2 * m, "Au carré, l'exposant double : celui de " + M("M") + " est la moitié de " + 2 * m + "."), TX(k * k + "*x^" + m, "Le coefficient de " + M("M") + " est le nombre dont le carré vaut " + k * k + ".")] }); },
      () => { const a = R.int(2, 6), b = R.int(2, 8), m = R.int(1, 2), n = R.int(1, 3), L = X1(b, { x: n });
        return Qx("Simplifie : " + M("\\frac{" + a * b + "x^{" + (m + n) + "}}{" + a + "x^{" + m + "}}") + ".", L, M(a * b + " : " + a + " = " + b) + " et " + M("x^{" + (m + n) + " - " + m + "} = x^{" + n + "}") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "quotient", guide: [GS("Divise les coefficients :", b, M(b) + "."), GS("Exposant de " + M("x") + " (on soustrait) :", n, M((m + n) + " - " + m + " = " + n) + "."), GX("Écris le résultat :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a * b - a + "*x^" + n, "On divise les coefficients, on ne les soustrait pas."), TX(b + "*x^" + (m + n), "Pour diviser, on soustrait les exposants : " + M((m + n) + " - " + m + " = " + n) + "."), TX(a * b + "*x^" + n, "Tu as oublié de diviser les coefficients : on divise les coefficients et on soustrait les exposants.")] }); },
    ],
  };

  // ===================== parenth : supprimer des parenthèses =====================
  const PAR = {
    1: [
      () => { const a = R.int(2, 9), b = R.int(2, 6), L = norm([[1 + b, { x: 1 }], [-a, {}]]);
        return Qx("Supprime les parenthèses et réduis : " + M("x - (" + a + " - " + b + "x)") + ".", L, "Le « − » devant la parenthèse change le signe de chaque terme : " + M("x - " + a + " + " + b + "x = " + tex(L)) + ".",
          { ...red, ctx: "moins", guide: [GX("Enlève la parenthèse en changeant les signes à l'intérieur (sans réduire) :", "x-" + a + "+" + b + "*x", M("x - " + a + " + " + b + "x") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX("x-" + a + "-" + b + "*x", "Le « − » devant la parenthèse change le signe de <b>tous</b> les termes : " + M("-(-" + b + "x) = +" + b + "x") + ".")] }); },
      () => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 9), L = norm([[-b, { x: 1 }], [a - c, {}]]);
        if (a === c) return PAR[1][1]();
        return Qx("Supprime les parenthèses et réduis : " + M(a + " - (" + b + "x + " + c + ")") + ".", L, M(a + " - " + b + "x - " + c + " = " + tex(L)) + ".",
          { ...red, ctx: "moins2", guide: [GX("Enlève la parenthèse (le « − » change les signes) :", a + "-" + b + "*x-" + c, M(a + " - " + b + "x - " + c) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(a + "-" + b + "*x+" + c, "Tous les termes changent de signe : " + M("-(+" + c + ") = -" + c) + ".")] }); },
      () => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 9); if (a === c || b === d) return PAR[1][2]();
        const L = norm([[a - c, { x: 1 }], [-b + d, {}]]);
        return Qx("Supprime les parenthèses et réduis : " + M("(" + a + "x - " + b + ") - (" + c + "x - " + d + ")") + ".", L, M(a + "x - " + b + " - " + c + "x + " + d + " = " + tex(L)) + ".",
          { ...red, ctx: "deux", guide: [GX("Enlève les parenthèses :", a + "*x-" + b + "-" + c + "*x+" + d, M(a + "x - " + b + " - " + c + "x + " + d) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a - c, { x: 1 }], [-b - d, {}]]), "Le deuxième terme de la parenthèse change aussi de signe : " + M("-(-" + d + ") = +" + d) + ".")] }); },
    ],
    2: [
      () => { const [a, b, c, d, e, f] = [R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7)], L = norm([[a + c - e, { a: 1 }], [-b - d + f, { b: 1 }]]);
        if (!L.length || L.length < 2) return PAR[2][0]();
        return Qx("Réduis : " + M("(" + a + "a - " + b + "b) + (" + c + "a - " + d + "b) - (" + e + "a - " + f + "b)") + ".", L, M(a + "a - " + b + "b + " + c + "a - " + d + "b - " + e + "a + " + f + "b = " + tex(L)) + ".",
          { ...red, ctx: "trois", guide: [GX("Enlève les parenthèses (attention à la dernière) :", a + "*a-" + b + "*b+" + c + "*a-" + d + "*b-" + e + "*a+" + f + "*b", M(a + "a - " + b + "b + " + c + "a - " + d + "b - " + e + "a + " + f + "b") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a + c - e, { a: 1 }], [-b - d - f, { b: 1 }]]), "La dernière parenthèse est précédée d'un « − » : " + M("-(-" + f + "b) = +" + f + "b") + ".")] }); },
      () => { const a = R.int(2, 6), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 6), L = norm([[-a + 1 + d, { x: 1 }], [b - c, {}]]);
        if (b === c || -a + 1 + d === 0) return PAR[2][1]();
        return Qx("Réduis : " + M("-(" + a + "x - " + b + ") - (" + c + " - x) + " + d + "x") + ".", L, M("-" + a + "x + " + b + " - " + c + " + x + " + d + "x = " + tex(L)) + ".",
          { ...red, ctx: "opposes", guide: [GX("Enlève les parenthèses :", "-" + a + "*x+" + b + "-" + c + "+x+" + d + "*x", M("-" + a + "x + " + b + " - " + c + " + x + " + d + "x") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[-a - 1 + d, { x: 1 }], [b - c, {}]]), M("-(" + c + " - x) = -" + c + " + x") + " : le « − x » devient « + x ».")] }); },
      () => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 6), L = norm([[-a, { x: 1 }], [-b, { y: 1 }], [c, {}]]);
        return Qx("Écris l'opposé de " + M(a + "x + " + b + "y - " + c) + " sans parenthèses.", L, M("-(" + a + "x + " + b + "y - " + c + ") = " + tex(L)) + " : chaque terme change de signe.",
          { ...red, ctx: "oppose", guide: [GX("Change le signe de chaque terme :", L, M(tex(L)) + ".", "reduced")], traps: [TX("-" + a + "*x+" + b + "*y-" + c, "Tous les termes changent de signe, pas seulement le premier.")] }); },
    ],
    3: [
      () => { const a = R.int(3, 7), b = R.int(2, 5), c = R.int(2, 5), L = norm([[a - b - 1, { a: 1 }], [2, { b: 1 }]]);
        if (a - b - 1 === 0) return PAR[3][0]();
        return Qx("Réduis : " + M(a + "a - [" + b + "a - b + (a - b)]") + ".", L, "D'abord la parenthèse dans le crochet : " + M(b + "a - b + a - b = " + (b + 1) + "a - 2b") + ". Puis " + M(a + "a - (" + (b + 1) + "a - 2b) = " + tex(L)) + ".",
          { ...red, ctx: "crochets", guide: [GX("Réduis l'intérieur du crochet :", (b + 1) + "*a-2*b", M((b + 1) + "a - 2b") + ".", "reduced"), GX("Enlève le crochet (précédé d'un « − ») et réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a - b - 1, { a: 1 }], [-2, { b: 1 }]]), "Le crochet est précédé d'un « − » : " + M("-(-2b) = +2b") + ".")] }); },
      () => { const k = R.int(2, 9), L = norm([[1, { x: 1 }], [-k, {}]]);
        return Qx("Simplifie : " + M("x - (x - (x - " + k + "))") + ".", L, "De l'intérieur vers l'extérieur : " + M("x - (x - x + " + k + ") = x - " + k) + ".",
          { ...red, ctx: "emboite", guide: [GX("Simplifie la parenthèse intérieure " + M("x - (x - " + k + ")") + " :", String(k), M("x - x + " + k + " = " + k) + "."), GX("Remplace la grande parenthèse par ce résultat et écris l'expression :", L, M(tex(L)) + ".", "reduced")], /* 15.12 (lecture n° 7) : l'étape ne recopie plus la réponse */
            traps: [TX("x+" + k, "Compte les « − » : simplifie d'abord la parenthèse intérieure " + M("x - (x - " + k + ")") + ", puis le « − » qui la précède change son signe.")] }); }, /* 10.12 (lecture critique ch. 5, n° 4) */
      () => { const a = R.int(2, 5), b = R.int(2, 9), c = R.int(2, 5), d = R.int(2, 9), w = pk(["Sam", "Inès", "Yanis"]), L = norm([[a - c, { x: 1 }], [-b + d, {}]]);
        if (a === c || b === d) return PAR[3][2]();
        return Qx(w + " écrit : « " + M("(" + a + "x - " + b + ") - (" + c + "x - " + d + ") = " + a + "x - " + b + " - " + c + "x - " + d) + " ». Trouve l'erreur, puis donne le résultat réduit correct.", L,
          "Erreur : le « − » devant la parenthèse change aussi le signe de " + M("-" + d) + ". " + M(a + "x - " + b + " - " + c + "x + " + d + " = " + tex(L)) + ".",
          { ...red, ctx: "erreur", guide: [GX("Réécris sans parenthèses, correctement :", a + "*x-" + b + "-" + c + "*x+" + d, M(a + "x - " + b + " - " + c + "x + " + d) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a - c, { x: 1 }], [-b - d, {}]]), "C'est le résultat de " + w + " : " + M("-(-" + d + ") = +" + d) + ".")] }); },
    ],
  };

  // ===================== distrib : développer =====================
  const DIS = {
    1: [
      () => { const k = R.int(2, 9), a = R.int(2, 7), b = nz(-9, 9), L = sc(k, lin(a, b));
        return Qx("Développe : " + M(k + "(" + tex(lin(a, b)) + ")") + ".", L, "On multiplie chaque terme par " + k + " : " + M(k + " \\cdot " + a + "x " + sg(b) + " " + k + " \\cdot " + Math.abs(b) + " = " + tex(L)) + ".",
          { ...red, ctx: "simple", fig: FIG.rectFig(10, 4, a + "x " + sg(b) + " " + Math.abs(b), String(k)), guide: [GX("Multiplie " + k + " par " + M(a + "x") + " :", X1(k * a), M(k * a + "x") + ".", "reduced"), GX("Multiplie " + k + " par " + M(b) + ", puis écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[k * a, { x: 1 }], [b, {}]]), "Il faut multiplier les deux termes par " + k + ", aussi " + M(b) + ".")] }); },
      () => { const k = -R.int(2, 9), a = R.int(2, 7), b = -R.int(2, 9), L = sc(k, lin(a, b));
        return Qx("Développe : " + M(k + "(" + tex(lin(a, b)) + ")") + ".", L, M(k + " \\cdot " + a + "x = " + k * a + "x") + " et " + M(k + " \\cdot (" + b + ") = " + k * b) + " : " + M(tex(L)) + ".",
          { ...red, ctx: "negatif", guide: [GX("Multiplie " + M(k) + " par " + M(a + "x") + " :", X1(k * a), M(k * a + "x") + ".", "reduced"), GX("Multiplie " + M(k) + " par " + M(b) + " (moins fois moins…), écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[k * a, { x: 1 }], [-k * b, {}]]), "Tu t'es trompé de signe : moins fois moins donne plus.")] }); },
      () => { const a = R.int(2, 6), b = nz(-9, 9), v = pk(["x", "a"]), L = mulP(X1(1, { [v]: 1 }), lin(a, b, v));
        return Qx("Développe : " + M(v + "(" + tex(lin(a, b, v)) + ")") + ".", L, M(v + " \\cdot " + a + v + " = " + a + v + "^2") + " et " + M(v + " \\cdot " + (b < 0 ? "(" + b + ")" : b) + " = " + b + v) + " : " + M(tex(L)) + ".", /* 15.12 (lecture du 14.12, n° 10) : « x · −6 » sans parenthèses */
          { ...red, ctx: "lettre", guide: [GX("Multiplie " + M(v) + " par " + M(a + v) + " :", X1(a, { [v]: 2 }), M(a + v + "^2") + ".", "reduced"), GX("Puis " + M(v) + " par " + M(b < 0 ? "(" + b + ")" : b) + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a, { [v]: 1 }], [b, { [v]: 1 }]]), M(v + " \\cdot " + a + v + " = " + a + v + "^2") + " (deux " + M(v) + " multipliés).")] }); },
    ],
    2: [
      /* 10.12 (lecture critique ch. 5, n° 9 : « (x + 5)(x + 4) » au niveau 1 ET au niveau 2, mot pour mot) : au niveau 2, un
         coefficient devant x et au moins un signe négatif, p. ex. (2x − 3)(x + 4) ; le niveau 1 garde (x + a)(x + b). */
      () => { const p = R.int(2, 4), a = nz(-7, 7), b = nz(-7, 7); if ((a > 0 && b > 0) || p * b + a === 0 || gcd2(p, Math.abs(a)) > 1) return DIS[2][0](); const L = mulP(lin(p, a), lin(1, b)), A = tex(lin(p, a)), B = tex(lin(1, b));
        const dev = M(p + "x^2 " + sg(p * b) + " " + Math.abs(p * b) + "x " + sg(a) + " " + Math.abs(a) + "x " + sg(a * b) + " " + Math.abs(a * b));
        return Qx("Développe et réduis : " + M("(" + A + ")(" + B + ")") + ".", L, "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : " + dev.replace(/\\\)$/, " = " + tex(L) + "\\)") + ".",
          { ...red, ctx: "double", guide: [GX("Développe sans réduire (4 produits, avec leurs signes) :", L, dev + "."), GX("Réduis les termes en " + M("x") + " :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[p, { x: 2 }], [a * b, {}]]), "Il manque les produits « croisés » : " + M(p + "x") + " multiplie aussi " + M(b) + ", et " + M(a) + " multiplie aussi " + M("x") + "."),
              TX(norm([[p, { x: 2 }], [p * b + a, { x: 1 }], [-a * b, {}]]), "Vérifie le signe du terme constant : " + M("(" + a + ") \\cdot (" + b + ")") + "."),
              TX(norm([[p, { x: 2 }], [b + a, { x: 1 }], [a * b, {}]]), "Le produit croisé de " + M(p + "x") + " et de " + M(b) + " n'est pas " + M(b + "x") + " : le coefficient " + M(p) + " compte aussi.")] }); },
      () => { const a = R.int(2, 5), b = nz(-6, 6), c = R.int(2, 5), d = nz(-6, 6); const L = mulP(lin(a, b), lin(c, d)); if (L.length < 3) return DIS[2][1]();
        return Qx("Développe et réduis : " + M("(" + tex(lin(a, b)) + ")(" + tex(lin(c, d)) + ")") + ".", L, M(a * c + "x^2 " + sg(a * d) + " " + Math.abs(a * d) + "x " + sg(b * c) + " " + Math.abs(b * c) + "x " + sg(b * d) + " " + Math.abs(b * d) + " = " + tex(L)) + ".",
          { ...red, ctx: "double2", fig: FIG.rectFig(10, 6, tex(lin(c, d)).replace(/\\/g, ""), tex(lin(a, b)).replace(/\\/g, "")), guide: [GX("Premier terme × premier terme :", X1(a * c, { x: 2 }), M(a * c + "x^2") + ".", "reduced"), GX("Les deux produits croisés, réduits :", X1(a * d + b * c), M(a * d + b * c + "x") + ".", "reduced"), GX("Le tout, réduit :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a * c, { x: 2 }], [b * d, {}]]), "Il manque les produits croisés (" + M(a + "x \\cdot (" + d + ")") + " et " + M(b + " \\cdot " + c + "x") + ").")] }); },
      () => { const k = R.int(2, 4), a = R.int(2, 5), b = nz(-5, 5), c = nz(-6, 6), P2 = norm([[a, { x: 2 }], [b, { x: 1 }], [c, {}]]), L = mulP(X1(k), P2);
        return Qx("Développe : " + M(k + "x(" + tex(P2) + ")") + ".", L, "Chaque terme multiplié par " + M(k + "x") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "trinome", guide: [GX(M(k + "x \\cdot " + a + "x^2") + " = ?", X1(k * a, { x: 3 }), M(k * a + "x^3") + ".", "reduced"), GX("Multiplie aussi " + M(tex(X1(b))) + " et " + M(c) + " par " + M(k + "x") + " : développement complet ?", L, M(k + "x \\cdot (" + tex(X1(b)) + ") = " + tex(X1(k * b, { x: 2 })) + "") + " et " + M(k + "x \\cdot " + (c < 0 ? "(" + c + ")" : c) + " = " + tex(X1(k * c))) + ", donc " + M(tex(L)) + ".", "reduced")], /* 15.12 (lecture n° 7) : les deux autres produits calculés (2 étapes : N1 en 1re) */
            traps: [TX(norm([[k * a, { x: 3 }], [b, { x: 1 }], [c, {}]]), "Les trois termes sont multipliés par " + M(k + "x") + ".")] }); },
    ],
    3: [
      () => { const [a, b, c, d] = [nz(-5, 5), nz(-5, 5), nz(-5, 5), nz(-5, 5)], L = addP(mulP(lin(1, a), lin(1, b)), neg(mulP(lin(1, c), lin(1, d)))); if (L.length < 2) return DIS[3][0]();
        return Qx("Développe et réduis : " + M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ") - (" + tex(lin(1, c)) + ")(" + tex(lin(1, d)) + ")") + ".", L, "Premier produit : " + M(tex(mulP(lin(1, a), lin(1, b))))+ ". Deuxième : " + M(tex(mulP(lin(1, c), lin(1, d)))) + ", à soustraire en entier (parenthèses !). Résultat : " + M(tex(L)) + ".",
          { ...red, ctx: "difference", guide: [GX("Développe le premier produit :", mulP(lin(1, a), lin(1, b)), M(tex(mulP(lin(1, a), lin(1, b)))) + ".", "reduced"), GX("Développe le deuxième :", mulP(lin(1, c), lin(1, d)), M(tex(mulP(lin(1, c), lin(1, d)))) + ".", "reduced"), GX("Soustrais le deuxième en entier et réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(addP(mulP(lin(1, a), lin(1, b)), neg(mulP(lin(1, c), lin(1, d))).map(([c0, v], i) => i === 0 ? [c0, v] : [-c0, v])), "Le « − » s'applique à tout le deuxième produit : mets-le entre parenthèses avant de changer les signes.")] }); },
      () => { const a = R.int(2, 4), k = R.int(2, 5), m = R.int(2, 6), L = addP(mulP(X1(1), lin(a, -1)), neg(sc(k, norm([[1, { x: 2 }], [m, {}]]))));
        return Qx("Développe et réduis : " + M("x(" + a + "x - 1) - " + k + "(x^2 + " + m + ")") + ".", L, M(a + "x^2 - x - " + k + "x^2 - " + k * m + " = " + tex(L)) + ".",
          { ...red, ctx: "deuxdev", guide: [GX("Développe " + M("x(" + a + "x - 1)") + " :", mulP(X1(1), lin(a, -1)), M(a + "x^2 - x") + ".", "reduced"), GX("Développe " + M("-" + k + "(x^2 + " + m + ")") + " :", neg(sc(k, norm([[1, { x: 2 }], [m, {}]]))), M("-" + k + "x^2 - " + k * m) + ".", "reduced"), GX("Réduis le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(addP(mulP(X1(1), lin(a, -1)), neg(X1(k, { x: 2 })), [[m, {}]]), "Le " + M("-" + k) + " multiplie aussi " + M(m) + " : " + M("-" + k + " \\cdot " + m + " = -" + k * m) + ".")] }); },
      () => { const a = R.int(1, 3), b = nz(-4, 4), c = R.int(1, 3), d = nz(-4, 4), e = nz(-5, 5), P2 = norm([[c, { x: 2 }], [d, { x: 1 }], [e, {}]]), L = mulP(lin(a, b), P2);
        return Qx("Développe et réduis : " + M("(" + tex(lin(a, b)) + ")(" + tex(P2) + ")") + ".", L, "6 produits, puis on réduit : " + M(tex(L)) + ".",
          { ...red, ctx: "degre3", guide: [GX("Multiplie " + M(tex(lin(a, b).slice(0, 1))) + " par chaque terme de la deuxième parenthèse :", mulP(lin(a, 0), P2), M(tex(mulP(lin(a, 0), P2))) + ".", "reduced"), GX("Multiplie " + M(b) + " par chaque terme de la deuxième parenthèse :", mulP([[b, {}]], P2), M(tex(mulP([[b, {}]], P2))) + ".", "reduced"), GX("Additionne les deux résultats et réduis :", L, M(tex(L)) + ".", "reduced")], /* 15.12 (lecture n° 7) */
            traps: [TX(norm([[a * c, { x: 3 }], [b * e, {}]]), "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : 6 produits.")] }); },
    ],
  };

  // ===================== idrem : identités remarquables =====================
  const IDR = {
    1: [
      () => { const a = R.int(2, 9), L = mulP(lin(1, a), lin(1, a));
        return Qx("Développe : " + M("(x + " + a + ")^2") + ".", L, M("(a + b)^2 = a^2 + 2ab + b^2") + " : " + M("x^2 + 2 \\cdot x \\cdot " + a + " + " + a + "^2 = " + tex(L)) + ".",
          { ...red, ctx: "plus", guide: [GX("Carré du premier terme :", X1(1, { x: 2 }), M("x^2") + ".", "reduced"), GX("Double produit " + M("2 \\cdot x \\cdot " + a) + " :", X1(2 * a), M(2 * a + "x") + ".", "reduced"), GX("Écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX("x^2+" + a * a, "Il manque le double produit : le carré d'une somme n'est pas la somme des carrés (développe la parenthèse multipliée par elle-même)."), TX("x^2+" + a + "*x+" + a * a, "Le terme du milieu est le <b>double</b> produit : " + M(2 * a + "x") + ".")] }); },
      () => { const a = R.int(2, 9), L = mulP(lin(1, -a), lin(1, -a));
        return Qx("Développe : " + M("(x - " + a + ")^2") + ".", L, M("(a - b)^2 = a^2 - 2ab + b^2") + " : " + M(tex(L)) + ".",
          { ...red, ctx: "moins", guide: [GX("Double produit (2 · premier terme · deuxième terme, avec son signe) :", X1(-2 * a), M("2 \\cdot x \\cdot (-" + a + ") = -" + 2 * a + "x") + ".", "reduced"), GX("Écris le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX("x^2-" + a * a, "Il manque le double produit, et le dernier terme est un carré : il est positif."), TX("x^2-" + 2 * a + "*x-" + a * a, "Tu t'es trompé de signe : le dernier terme est un carré, il est positif.")] }); },
      () => { const a = R.int(2, 9), L = norm([[1, { x: 2 }], [-a * a, {}]]);
        return Qx("Développe : " + M("(x + " + a + ")(x - " + a + ")") + ".", L, M("(a + b)(a - b) = a^2 - b^2") + " : " + M(tex(L)) + " (les produits croisés s'annulent).",
          { ...red, ctx: "diff", guide: [GX("Développe et réduis (les termes en " + M("x") + " s'annulent) :", L, M("x^2 - " + a + "x + " + a + "x - " + a * a + " = " + tex(L)) + ".", "reduced")],
            traps: [TX("x^2+" + a * a, "Le produit des derniers termes, " + M(a + " \\cdot (-" + a + ")") + ", est négatif : " + M("(a + b)(a - b) = a^2 - b^2") + ".")] }); }, /* 10.12 (lecture critique ch. 5, n° 4) : le piège ne donne plus le résultat */
    ],
    2: [
      () => { const b = R.int(2, 5), a = R.int(1, 7), L = mulP(lin(b, a), lin(b, a));
        return Qx("Développe : " + M("(" + b + "x + " + a + ")^2") + ".", L, M("(" + b + "x)^2 + 2 \\cdot " + b + "x \\cdot " + a + " + " + a + "^2 = " + tex(L)) + ".",
          { ...red, ctx: "coef", guide: [GX("Carré du premier terme " + M("(" + b + "x)^2") + " :", X1(b * b, { x: 2 }), M(b * b + "x^2") + " (le coefficient aussi est au carré).", "reduced"), GX("Double produit (2 · premier terme · deuxième terme) :", X1(2 * a * b), M("2 \\cdot " + b + "x \\cdot " + a + " = " + 2 * a * b + "x") + ".", "reduced") /* 17.12 (lecture critique 11e ch. 5, n° 4 : « 8x » tombait du ciel) */, GX("Le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[b, { x: 2 }], [2 * a * b, { x: 1 }], [a * a, {}]]), M("(" + b + "x)^2 = " + b * b + "x^2") + " : le coefficient est aussi au carré."), TX(norm([[b * b, { x: 2 }], [a * a, {}]]), "Il manque le double produit."),
              TX(norm([[b * b, { x: 2 }], [a * b, { x: 1 }], [a * a, {}]]), "Tu as oublié le 2 du double produit : le terme du milieu compte deux rectangles.") /* 17.12 (lecture critique 11e ch. 5, n° 3) : le message ne donne plus le terme */ /* 09.12 */] }); },
      () => { const a = R.int(1, 4), b = R.int(2, 5), L = mulP(norm([[a, { a: 1 }], [-b, { b: 1 }]]), norm([[a, { a: 1 }], [-b, { b: 1 }]]));
        return Qx("Développe : " + M("(" + (a > 1 ? a : "") + "a - " + b + "b)^2") + ".", L, M(tex(L)) + ".",
          { ...red, ctx: "deuxlettres", guide: [GX("Double produit " + M("2 \\cdot " + (a > 1 ? a : "") + "a \\cdot " + b + "b") + " (avec le signe) :", X1(-2 * a * b, { a: 1, b: 1 }), M("-" + 2 * a * b + "ab") + ".", "reduced"), GX("Le tout :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[a * a, { a: 2 }], [-b * b, { b: 2 }]]), "Ce n'est pas une différence de carrés : " + M("(a - b)^2 = a^2 - 2ab + b^2") + "."),
              /* 09.12 (rapport de testeur du 08.12, (2a − 2b)² : oubli du terme 2 · …) : double produit oublié, ou écrit sans le facteur 2 */
              TX(norm([[a * a, { a: 2 }], [b * b, { b: 2 }]]), "Il manque le double produit : " + M("(a - b)^2 = a^2 - 2ab + b^2") + "."),
              TX(norm([[a * a, { a: 2 }], [-a * b, { a: 1, b: 1 }], [b * b, { b: 2 }]]), "Le terme du milieu est le DOUBLE produit : " + M("2 \\cdot " + (a > 1 ? a : "") + "a \\cdot " + b + "b = " + 2 * a * b + "ab") + ", pas " + M(a * b + "ab") + ".")] }); },
      () => { const b = R.int(2, 6), a = R.int(1, 9), L = norm([[b * b, { x: 2 }], [-a * a, {}]]);
        return Qx("Développe : " + M("(" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".", L, M("(" + b + "x)^2 - " + a + "^2 = " + tex(L)) + ".",
          { ...red, ctx: "diff2", guide: [GX(M("(" + b + "x)^2") + " = ?", X1(b * b, { x: 2 }), M(b * b + "x^2") + ".", "reduced"), GX("Le résultat :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(norm([[b, { x: 2 }], [-a * a, {}]]), M("(" + b + "x)^2 = " + b * b + "x^2") + ".")] }); },
    ],
    3: [
      () => { const a = R.int(2, 7), b = R.int(2, 7), L = addP(mulP(lin(1, a), lin(1, a)), neg(mulP(lin(1, -b), lin(1, -b))));
        return Qx("Développe et réduis : " + M("(x + " + a + ")^2 - (x - " + b + ")^2") + ".", L, M("x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + 2 * b + "x + " + b * b + ") = " + tex(L)) + ".",
          { ...red, ctx: "diffcarres", guide: [GX("Développe " + M("(x + " + a + ")^2") + " :", mulP(lin(1, a), lin(1, a)), M(tex(mulP(lin(1, a), lin(1, a)))) + ".", "reduced"), GX("Développe " + M("(x - " + b + ")^2") + " :", mulP(lin(1, -b), lin(1, -b)), M(tex(mulP(lin(1, -b), lin(1, -b)))) + ".", "reduced"), GX("Soustrais-le en entier et réduis :", L, M(tex(L)) + ".", "reduced")],
            traps: [TX(addP(mulP(lin(1, a), lin(1, a)), [[-1, { x: 2 }], [-2 * b, { x: 1 }], [b * b, {}]]), "Le « − » change tous les signes de " + M("(x - " + b + ")^2") + " développé.")] }); },
      () => { const a = R.int(2, 9), c = pk([1, 2, 3]);
        return Qn("Complète : " + M("(x + \\ldots)^2 = x^2 + " + 2 * a + "x + \\ldots") + ". Quel nombre manque dans la parenthèse ?", a, "Le double produit " + M("2 \\cdot x \\cdot ? = " + 2 * a + "x") + " donne " + M(a) + " ; le dernier terme est " + M(a + "^2 = " + a * a) + ".",
          { ctx: "completer", guide: [GS("Double produit : " + M("2 \\cdot ? = " + 2 * a) + ". Le nombre ?", a, M(a) + ".")], traps: [{ v: 2 * a, m: "Le terme du milieu est le <b>double</b> produit : divise " + 2 * a + " par 2." }, { v: a * a, m: "C'est le dernier terme (un carré), pas le nombre de la parenthèse : prends sa racine." }] }); },
      () => { const n = pk([31, 41, 51, 61, 71, 99, 101, 49, 59]), v = n * n, r = Math.round(n / 10) * 10, d = n - r;
        return Qn("Calcule mentalement " + M(n + "^2") + " avec une identité remarquable.", v, M("(" + r + (d < 0 ? " - " : " + ") + Math.abs(d) + ")^2 = " + r * r + (d < 0 ? " - " : " + ") + 2 * r * Math.abs(d) + " + " + d * d + " = " + v) + ".",
          { ctx: "mental", guide: [GS("Écris " + n + " comme " + r + (d < 0 ? " − " : " + ") + Math.abs(d) + ". Calcule " + M(r + "^2") + ".", r * r, M(r * r) + "."), GS("Double produit " + M("2 \\cdot " + r + " \\cdot " + Math.abs(d)) + " :", 2 * r * Math.abs(d), M(2 * r * Math.abs(d)) + "."), GS("Résultat :", v, M(r * r + (d < 0 ? " - " : " + ") + 2 * r * Math.abs(d) + " + " + d * d + " = " + v) + ".")],
            traps: [{ v: r * r + d * d, m: "Tu as fait la somme des carrés : il manque le double produit." }] }); },
      /* 25.11 (audit de niveau 11e, tools/niveau_11.md) : 3e identité avec des racines, comme le dossier de la classe pilote
         (Ex. 20 : (5√3 − 4√2)(5√3 + 4√2)) et l'EVACOM (racines et calcul littéral). */
      () => { let a, b, m, n, v; do { a = R.int(2, 6); b = R.int(2, 5); [m, n] = pk([[3, 2], [2, 3], [5, 2], [5, 3], [7, 2], [7, 3], [6, 5], [3, 5], [2, 7]]); v = a * a * m - b * b * n; } while (Math.abs(v) < 2);
        const A = a + "\\sqrt{" + m + "}", B = b + "\\sqrt{" + n + "}";
        return Qn("Calcule avec une identité remarquable : " + M("(" + A + " - " + B + ")(" + A + " + " + B + ")") + ".", v,
          M("(" + A + ")^2 - (" + B + ")^2 = " + a * a + " \\cdot " + m + " - " + b * b + " \\cdot " + n + " = " + a * a * m + " - " + b * b * n + " = " + v) + ".",
          { ctx: "racines", guide: [GS("C'est " + M("(u - v)(u + v) = u^2 - v^2") + ". Calcule " + M("(" + A + ")^2") + " :", a * a * m, M(a + "^2 \\cdot " + m + " = " + a * a * m) + "."), GS("Calcule " + M("(" + B + ")^2") + " :", b * b * n, M(b + "^2 \\cdot " + n + " = " + b * b * n) + "."), GS("Résultat :", v, M(a * a * m + " - " + b * b * n + " = " + v) + ".")],
            traps: [{ v: a * a * m + b * b * n, m: "C'est une <b>différence</b> de carrés : " + M("u^2 - v^2") + "." }, { v: a * m - b * n, m: M("(" + A + ")^2 = " + a + "^2 \\cdot (\\sqrt{" + m + "})^2") + " : le " + a + " est aussi élevé au carré." }].filter((t) => t.v !== v) }); },
    ],
  };

  // ===================== factor : factoriser =====================
  /* 29.11 (décision de l'enseignant, mission « factorisation 11e et Jour J ») : les niveaux règlent la DIFFICULTÉ, plus le
     type de technique. Avant : niveau 1 = mise en évidence seule, niveau 2 = identités seules, niveau 3 = trinômes et « au
     maximum » ; un élève qui s'entraînait au niveau 1 ne voyait jamais d'identité (testé par l'enseignant le 28.11).
     Désormais chaque niveau mélange mise en évidence, identités, trinôme, « au maximum », « trouve l'erreur » :
     niveau 1 = cas directs (facteur commun évident, petits carrés ; trinôme à partir du niveau 2, décision du 30.11 soir) ;
     niveau 2 = coefficients, facteur binôme, a² − b²x², choisir la méthode ;
     niveau 3 = plusieurs étapes (mise en évidence puis identité, (x + a)² − b², trinôme après mise en évidence).
     Les techniques (TECH.factor, plus bas) servent la grille « Je sais… » et le test complet du Jour J (src/qcm.js). */
  const prod = { form: "product" };
  const fxe = (a) => "(x" + (a < 0 ? "" : "+") + a + ")"; // (x + a) en écriture de l'élève
  const fxp = (a) => "x" + (a < 0 ? " - " + -a : " + " + a); // x + a en TeX
  const trinT = (s, p) => tex(norm([[1, { x: 2 }], [s, { x: 1 }], [p, {}]])); // x² + sx + p
  const FAC = {
    1: [
      () => { const g = R.int(2, 6), a = R.int(2, 5), b = R.int(1, 7) * pk([1, -1]); if (gcd2(a, Math.abs(b)) !== 1) return FAC[1][0]();
        const e = g + "*(" + a + "*x" + (b < 0 ? "" : "+") + b + ")";
        return Qx("Factorise (mise en évidence) : " + M(g * a + "x " + sg(b) + " " + Math.abs(g * b)) + ".", e, "Le plus grand facteur commun est " + M(g) + " : " + M(g + "(" + a + "x " + sg(b) + " " + Math.abs(b) + ")") + ".",
          { ...prod, ctx: "nombre", guide: [GS("Plus grand facteur commun de " + M(g * a) + " et " + M(Math.abs(g * b)) + " ?", g, M(g) + "."), GX("Écris " + M(g + "(\\ldots)") + " :", e, M(g + "(" + a + "x " + sg(b) + " " + Math.abs(b) + ")") + ". Vérifie en développant.", "product")],
            traps: [TX(g + "*(" + a + "*x" + (b < 0 ? "" : "+") + g * b + ")", "Tu n'as divisé que le premier terme : divise <b>chaque</b> terme par " + M(g) + "."), TX(g + "*(" + g * a + "*x" + (b < 0 ? "" : "+") + b + ")", "Tu n'as divisé que le dernier terme : divise <b>chaque</b> terme par " + M(g) + ".")] }); },
      () => { const a = R.int(2, 6), b = nz(-9, 9), g = gcd2(a, Math.abs(b)), e = g + "*x*(" + a / g + "*x" + (b < 0 ? "" : "+") + b / g + ")";
        return Qx("Factorise au maximum : " + M(tex(norm([[a, { x: 2 }], [b, { x: 1 }]]))) + ".", e, "Facteur commun " + M((g > 1 ? g : "") + "x") + " : " + M((g > 1 ? g : "") + "x(" + tex(lin(a / g, b / g)) + ")") + ".",
          { ...prod, ctx: "lettre", guide: [GX("Quel est le facteur commun (nombre et lettre) ?", (g > 1 ? g + "*" : "") + "x", M((g > 1 ? g : "") + "x") + "."), GX("Écris la factorisation :", e, M((g > 1 ? g : "") + "x(" + tex(lin(a / g, b / g)) + ")") + ".", "product")],
            traps: [TX((g > 1 ? g + "*" : "") + "x*(" + a / g + "*x^2" + (b < 0 ? "" : "+") + b / g + ")", "Mettre " + M("x") + " en évidence retire un " + M("x") + " de chaque terme : " + M("x^2") + " devient " + M("x") + "."), TX((g > 1 ? g + "*" : "") + "x*(" + a / g + "*x" + (b < 0 ? "" : "+") + b / g + "*x)", "Le " + M("x") + " mis en évidence ne reste plus dans le deuxième terme.")] }); },
      // différence de deux carrés, petits carrés (4 à 36)
      () => { const a = R.int(2, 6), e = "(x-" + a + ")*(x+" + a + ")";
        return Qx("Factorise : " + M("x^2 - " + a * a) + ".", e, M("a^2 - b^2 = (a - b)(a + b)") + " : " + M("x^2 - " + a + "^2 = (x - " + a + ")(x + " + a + ")") + ".",
          { ...prod, ctx: "diffcarres", guide: [GS(M(a * a) + " est le carré de quel nombre ?", a, M(a + "^2 = " + a * a) + "."), GX("Applique " + M("a^2 - b^2 = (a - b)(a + b)") + " :", e, M("(x - " + a + ")(x + " + a + ")") + ".", "product")],
            traps: [TX("(x-" + a + ")^2", M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : ce n'est pas la même chose."), TX("(x-" + a * a + ")*(x+1)", "Cherche le nombre dont le carré vaut " + M(a * a) + " : c'est " + M(a) + ".")] }); },
      // carré parfait, petits nombres
      () => { const a = R.int(1, 5), s = pk([1, -1]), e = "(x" + (s > 0 ? "+" : "-") + a + ")^2";
        return Qx("Factorise : " + M("x^2 " + sg(s) + " " + 2 * a + "x + " + a * a) + ".", e, "C'est un carré parfait : " + M("x^2 " + sg(s) + " 2 \\cdot x \\cdot " + a + " + " + a + "^2 = (x " + sg(s) + " " + a + ")^2") + ".",
          { ...prod, ctx: "carre", guide: [GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Vérifie le double produit (" + M(2 * a + "x") + ") et écris le carré :", e, M("(x " + sg(s) + " " + a + ")^2") + ".", "product")],
            traps: [TX("(x-" + a + ")*(x+" + a + ")", "Ça, c'est " + M("x^2 - " + a * a) + ". Ici il y a un double produit : c'est un carré."), TX("(x" + (s > 0 ? "-" : "+") + a + ")^2", "Le signe du double produit (" + M((s > 0 ? "+" : "-") + 2 * a + "x") + ") est celui de la parenthèse.")] }); },
      // trouve l'erreur : différence de carrés écrite comme un carré (ou l'inverse)
      () => { const a = R.int(2, 6), w = camarade(), v = R.rand() < 0.5;
        if (v) { const e = "(x-" + a + ")*(x+" + a + ")";
          return Qx(w + " écrit : « " + M("x^2 - " + a * a + " = (x - " + a + ")^2") + " ». Trouve l'erreur, puis factorise correctement " + M("x^2 - " + a * a) + ".", e,
            "Erreur : " + M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " (il y a un terme en " + M("x") + " et le dernier terme est positif). " + M("x^2 - " + a * a) + " est une différence de deux carrés : " + M("(x - " + a + ")(x + " + a + ")") + ".",
            { ...prod, ctx: "erreur-id", guide: [GS("Développe la réponse de " + w + ", " + M("(x - " + a + ")^2") + " : coefficient de " + M("x") + " ?", -2 * a, M(-2 * a + "x") + " : ce n'est donc pas " + M("x^2 - " + a * a) + "."), GX("La bonne factorisation de " + M("x^2 - " + a * a) + " :", e, M("(x - " + a + ")(x + " + a + ")") + ".", "product")],
              traps: [TX("(x-" + a + ")^2", "C'est la réponse de " + w + " : développe-la, tu n'obtiens pas " + M("x^2 - " + a * a) + ".")] }); }
        const e = "(x+" + a + ")^2";
        return Qx(w + " écrit : « " + M("x^2 + " + 2 * a + "x + " + a * a + " = (x + " + a + ")(x - " + a + ")") + " ». Trouve l'erreur, puis factorise correctement.", e,
          "Erreur : " + M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + ", le terme en " + M("x") + " a disparu. Ici il y a un double produit " + M(2 * a + "x = 2 \\cdot x \\cdot " + a) + " : c'est un carré parfait, " + M("(x + " + a + ")^2") + ".",
          { ...prod, ctx: "erreur-id", guide: [GS("Développe la réponse de " + w + " : que vaut le terme constant ?", -a * a, M("-" + a * a) + " : au lieu de " + M("+" + a * a) + "."), GX("La bonne factorisation :", e, M("(x + " + a + ")^2") + ".", "product")],
            traps: [TX("(x+" + a + ")*(x-" + a + ")", "C'est la réponse de " + w + " : développe-la pour voir l'erreur.")] }); },
      // au maximum, cas direct : un nombre en évidence, puis x² − a²
      () => { const k = pk([2, 3, 5]), a = R.int(1, 3), e = k + "*(x-" + a + ")*(x+" + a + ")";
        return Qx("Factorise au maximum : " + M(k + "x^2 - " + k * a * a) + ".", e, "D'abord le facteur commun " + M(k) + " : " + M(k + "(x^2 - " + a * a + ")") + ". Puis " + M("x^2 - " + a * a) + " est une différence de carrés : " + M(k + "(x - " + a + ")(x + " + a + ")") + ".",
          { ...prod, minFactors: 2, ctx: "maximal1", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2-" + a * a + ")", M(k + "(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise encore la parenthèse :", e, M(k + "(x - " + a + ")(x + " + a + ")") + ".", "product")],
            traps: [TX(k + "*(x^2-" + a * a + ")", "Ce n'est pas fini : " + M("x^2 - " + a * a) + " se factorise encore."), TX("(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M(k) + " mis en évidence au début.")] }); },
    ],
    2: [
      () => { const a = R.int(2, 5), c = nz(-4, 4), b = nz(-6, 6), e = "(" + a + "*x" + (b < 0 ? "" : "+") + b + ")*(" + c + "*x-1)";
        if (Math.abs(c) === 1 || gcd2(a, Math.abs(b)) !== 1) return FAC[2][0](); /* 14.12 (lecteurs critiques France 3e ch5 et 2nde ch4) : (3x + 3)(−3x − 1) n'était pas factorisé au maximum */
        return Qx("Factorise : " + M(c + "x(" + tex(lin(a, b)) + ") - (" + tex(lin(a, b)) + ")") + ".", e, "Le facteur commun est la parenthèse " + M("(" + tex(lin(a, b)) + ")") + " : " + M("(" + tex(lin(a, b)) + ")(" + c + "x - 1)") + ".",
          { ...prod, ctx: "parenthese", guide: [GX("Quel est le facteur commun ?", "(" + a + "*x" + (b < 0 ? "" : "+") + b + ")", "La parenthèse " + M("(" + tex(lin(a, b)) + ")") + "."), GX("Que reste-t-il de chaque terme ? Écris le produit :", e, M("(" + tex(lin(a, b)) + ")(" + c + "x - 1)") + " : il reste " + M(c + "x") + " et " + M("-1") + ".", "product")],
            traps: [TX("(" + a + "*x" + (b < 0 ? "" : "+") + b + ")*" + c + "*x", "Le deuxième terme est " + M("-1 \\cdot (" + tex(lin(a, b)) + ")") + " : il reste " + M("-1") + ", pas rien.")] }); },
      // plus grand facteur commun (nombre et puissance de x) : on demande le facteur lui-même (x²(10x − 15) serait aussi un
      // produit égal : le correcteur ne verrait pas qu'il manque le 5)
      () => { const k = R.int(2, 5), a = R.int(2, 5), b = R.int(1, 7); if (gcd2(a, b) !== 1 || a === b) return FAC[2][1]();
        const e = k + "*x^2";
        return Qx("On factorise " + M(k * a + "x^3 - " + k * b + "x^2") + " en mettant en évidence le plus grand facteur commun. Quel est ce facteur ?", e, "Le plus grand diviseur commun de " + M(k * a) + " et " + M(k * b) + " est " + M(k) + ", et " + M("x^2") + " divise " + M("x^3") + " et " + M("x^2") + " (le plus petit exposant) : le facteur commun est " + M(k + "x^2") + ", et " + M(k * a + "x^3 - " + k * b + "x^2 = " + k + "x^2(" + a + "x - " + b + ")") + ".",
          { ctx: "lettre2", guide: [GS("Plus grand diviseur commun de " + M(k * a) + " et " + M(k * b) + " ?", k, M(k) + "."), GX("Plus grande puissance de " + M("x") + " commune aux deux termes ?", "x^2", M("x^2") + " (le plus petit exposant)."), GX("Le facteur commun :", e, M(k + "x^2") + " : " + M(k * a + "x^3 - " + k * b + "x^2 = " + k + "x^2(" + a + "x - " + b + ")") + ".")],
            traps: [TX(k + "*x", "Tu n'as pris qu'un " + M("x") + " : " + M("x^2") + " est aussi commun aux deux termes, il fait partie du facteur commun.") /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */, TX("x^2", "Tu as oublié le facteur commun numérique : les coefficients ont aussi un diviseur commun."), TX(k + "*x^3", M("x^3") + " ne divise pas " + M(k * b + "x^2") + " : on prend le plus petit exposant.")] }); },
      () => { const b = R.int(2, 6), a = R.int(1, 9), e = "(" + b + "*x-" + a + ")*(" + b + "*x+" + a + ")";
        if (gcd2(a, b) !== 1) return FAC[2][2]();
        return Qx("Factorise : " + M(b * b + "x^2 - " + a * a) + ".", e, M("(" + b + "x)^2 - " + a + "^2 = (" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".",
          { ...prod, ctx: "diffcarres2", guide: [GX(M(b * b + "x^2") + " est le carré de :", b + "*x", M(b + "x") + "."), GX("Écris la factorisation :", e, M("(" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".", "product")],
            traps: [TX("(" + b * b + "*x-" + a + ")*(x+" + a + ")", M(b * b + "x^2 = (" + b + "x)^2") + " : les deux facteurs commencent par " + M(b + "x") + ".")] }); },
      // a² − b²x² (le carré « x » en second)
      () => { let a, b; do { a = R.int(2, 9); b = R.int(1, 4); } while (gcd2(a, b) !== 1); const bx = (b > 1 ? b : "") + "x", e = "(" + a + "-" + (b > 1 ? b + "*" : "") + "x)*(" + a + "+" + (b > 1 ? b + "*" : "") + "x)";
        return Qx("Écris sous forme d'un produit : " + M(a * a + " - " + (b > 1 ? b * b : "") + "x^2") + ".", e, M(a * a + " = " + a + "^2") + " et " + M((b > 1 ? b * b : "") + "x^2 = (" + bx + ")^2") + " : " + M("(" + a + " - " + bx + ")(" + a + " + " + bx + ")") + ".",
          { ...prod, ctx: "diffcarres-inv", guide: [GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Écris " + M("a^2 - b^2 = (a - b)(a + b)") + " avec " + M("a = " + a) + " et " + M("b = " + bx) + " :", e, M("(" + a + " - " + bx + ")(" + a + " + " + bx + ")") + ".", "product")],
            traps: [TX("(" + (b > 1 ? b + "*" : "") + "x-" + a + ")*(" + (b > 1 ? b + "*" : "") + "x+" + a + ")", "Développe : " + M("(" + bx + " - " + a + ")(" + bx + " + " + a + ") = " + (b > 1 ? b * b : "") + "x^2 - " + a * a) + ", l'opposé de l'expression : tu as inversé les deux carrés.")] }); },
      // carré parfait avec coefficient
      () => { let b, a; do { b = R.int(2, 3); a = R.int(1, 5); } while (gcd2(a, b) !== 1); const s = pk([1, -1]), e = "(" + b + "*x" + (s > 0 ? "+" : "-") + a + ")^2";
        return Qx("Factorise : " + M(b * b + "x^2 " + sg(s) + " " + 2 * a * b + "x + " + a * a) + ".", e, M(b * b + "x^2 = (" + b + "x)^2") + ", " + M(a * a + " = " + a + "^2") + " et le double produit " + M("2 \\cdot " + b + "x \\cdot " + a + " = " + 2 * a * b + "x") + (s < 0 ? ", précédé d'un « − »" : "") + " : " + M("(" + b + "x " + sg(s) + " " + a + ")^2") + ".", /* 14.12 (lecteur critique France 2nde ch4) : le signe de la parenthèse tombait du ciel */
          { ...prod, ctx: "carre2", guide: [GX(M(b * b + "x^2") + " est le carré de :", b + "*x", M(b + "x") + "."), GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Le double produit est " + M((s < 0 ? "-" : "") + 2 * a * b + "x") + " : quel signe dans la parenthèse ? Écris le carré :", e, M("(" + b + "x " + sg(s) + " " + a + ")^2") + ".", "product")],
            traps: [TX("(" + b * b + "*x" + (s > 0 ? "+" : "-") + a + ")^2", M("(" + b * b + "x)^2 = " + b ** 4 + "x^2") + " : le premier terme est " + M(b + "x") + "."), TX("(" + b + "*x-" + a + ")*(" + b + "*x+" + a + ")", "Il y a un double produit : c'est un carré, pas une différence de carrés.")] }); },
      // trinôme, nombres de signes quelconques
      () => { let a, b; do { a = nz(-7, 7); b = nz(-7, 7); } while (a === b || a + b === 0 || (a > 0 && b > 0));
        const e = fxe(a) + "*" + fxe(b);
        /* 01.12 (revue élèves n° 7) : « … de somme −1. Ce sont 4 et −5. » : plus de « : » avant les nombres (coupé en retour à la ligne, il disparaissait) */
        return Qx("Factorise : " + M(trinT(a + b, a * b)) + ".", e, "On cherche deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + ". Ce sont " + M(a) + " et " + M(b) + ". Donc " + M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ")") + ".",
          { ...prod, ctx: "trinome", guide: [GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : donne le plus petit.", Math.min(a, b), M(a) + " et " + M(b) + " : " + M(a + " \\cdot " + par(b) + " = " + a * b) + ", " + M(a + " + " + par(b) + " = " + (a + b)) + "."), GX("Écris la factorisation :", e, M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ")") + ".", "product")],
            traps: [TX(fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M(a + b) + ".")] }); },
      // quelle méthode ? (reconnaître la forme avant de factoriser)
      () => { const a = R.int(2, 7), c = R.int(2, 6), s = R.int(2, 7); let p, q; do { p = R.int(1, 6); q = R.int(1, 6); } while (p === q || p * q === p + q);
        const want = pk(["diff", "carre", "evid"]);
        const items = shuffle([["diff", M("x^2 - " + a * a)], ["carre", M("x^2 + " + 2 * c + "x + " + c * c)], ["evid", M(s + "x^2 + " + s * (p + q) + "x")], ["trin", M(trinT(p + q, p * q))]]);
        const k = items.findIndex((it) => it[0] === want) + 1, what = { diff: "une différence de deux carrés", carre: "un carré parfait", evid: "un facteur commun qui contient " + M("x") }[want];
        const why = { diff: M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")"), carre: M("x^2 + " + 2 * c + "x + " + c * c + " = (x + " + c + ")^2"), evid: M(s + "x^2 + " + s * (p + q) + "x = " + s + "x(x + " + (p + q) + ")"), trin: M(trinT(p + q, p * q) + " = (x + " + Math.min(p, q) + ")(x + " + Math.max(p, q) + ")") };
        return Object.assign(Qn("Quelle méthode ? Laquelle de ces expressions se factorise avec " + what + " ?" + items.map((it, i) => "<br>(" + (i + 1) + ") " + it[1]).join("") + "<br>Écris son numéro.", k,
          "C'est " + (want === "evid" ? "la mise en évidence" : "une identité remarquable") + " : (" + k + ") " + why[want] + ". Les autres : " + items.filter((it) => it[0] !== want).map((it) => "(" + (items.indexOf(it) + 1) + ") " + why[it[0]]).join(" ; ") + ".",
          { ctx: "methode", guide: [GS("Repère d'abord la forme : deux termes au carré séparés par « − » (différence), trois termes dont deux carrés (carré parfait), ou un facteur commun. Numéro de l'expression qui se factorise avec " + what + " ?", k, "(" + k + ") : " + why[want] + ".")],
            traps: items.map((it, i) => (it[0] === want ? null : TRAP(i + 1, "(" + (i + 1) + ") se factorise autrement : " + why[it[0]] + "."))).filter(Boolean) }), { choix: 4, shownOk: true }); },
      // trouve l'erreur : mise en évidence où le « 1 » disparaît
      () => { const g = R.int(2, 6), a = R.int(2, 5), w = camarade(), e = g + "*x*(" + a + "*x+1)";
        return Qx(w + " écrit : « " + M(g * a + "x^2 + " + g + "x = " + g + "x \\cdot " + a + "x") + " ». Trouve l'erreur, puis factorise correctement.", e,
          "Erreur : en développant " + M(g + "x \\cdot " + a + "x") + ", on obtient " + M(g * a + "x^2") + " seulement : le deuxième terme a disparu. " + M(g + "x \\div " + g + "x = 1") + " : il reste " + M("1") + " dans la parenthèse. " + M(g * a + "x^2 + " + g + "x = " + g + "x(" + a + "x + 1)") + ".",
          { ...prod, ctx: "erreur-mise", guide: [GS("Que reste-t-il de " + M(g + "x") + " quand on le divise par " + M(g + "x") + " ?", 1, M("1") + " : il ne disparaît pas."), GX("La bonne factorisation :", e, M(g + "x(" + a + "x + 1)") + ".", "product")],
            traps: [TX(g + "*x*" + a + "*x", "C'est la réponse de " + w + " : développe-la, le terme " + M(g + "x") + " manque."), TX(g + "*x*(" + a + "*x)", "Développe ta réponse : le terme " + M(g + "x") + " ne revient pas. Que reste-t-il de lui dans la parenthèse ?") /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */] }); },
      // trinôme à petits nombres positifs : (x + a)(x + b) — 30.11 soir (décision de l'enseignant) : à partir du niveau 2 seulement
      () => { let a, b; do { a = R.int(1, 5); b = R.int(1, 5); } while (a === b || a * b === a + b); const e = fxe(a) + "*" + fxe(b), T = trinT(a + b, a * b);
        return Qx("Factorise " + M(T) + " sous la forme " + M("(x + \\ldots)(x + \\ldots)") + ".", e,
          "On cherche deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + ". Ce sont " + M(Math.min(a, b)) + " et " + M(Math.max(a, b)) + ". Donc " + M(T + " = (" + fxp(Math.min(a, b)) + ")(" + fxp(Math.max(a, b)) + ")") + ". Contrôle en développant.",
          { ...prod, ctx: "trinome-pos", guide: [GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : le plus petit ?", Math.min(a, b), M(Math.min(a, b)) + " et " + M(Math.max(a, b)) + " : " + M(a + " \\cdot " + b + " = " + a * b) + ", " + M(a + " + " + b + " = " + (a + b)) + "."), GX("Écris la factorisation :", e, M("(" + fxp(Math.min(a, b)) + ")(" + fxp(Math.max(a, b)) + ")") + ".", "product")],
            traps: [TX(fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M("+" + (a + b)) + "."), TX(fxe(a * b) + "*" + fxe(1), "Le produit " + M(a * b + " \\cdot 1") + " est juste, mais la somme " + M(a * b + " + 1") + " ne donne pas " + M(a + b) + ".")] }); },
    ],
    3: [
      () => { const k = R.int(2, 5), a = R.int(2, 7), e = k + "*(x-" + a + ")*(x+" + a + ")";
        return Qx("Factorise au maximum : " + M(k + "x^2 - " + k * a * a) + ".", e, "Mise en évidence de " + M(k) + " : " + M(k + "(x^2 - " + a * a + ")") + ", puis différence de carrés : " + M(k + "(x - " + a + ")(x + " + a + ")") + ".",
          { ...prod, minFactors: 2, ctx: "maximal", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2-" + a * a + ")", M(k + "(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise encore la parenthèse :", e, M(k + "(x - " + a + ")(x + " + a + ")") + ".", "product")],
            traps: [TX(k + "*(x-" + a + ")^2", M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : ce n'est pas " + M("x^2 - " + a * a) + "."), TX("(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M(k) + " mis en évidence au début.")] }); },
      () => { const a = R.int(2, 7), k = pk([1, 2, 3]), e = (k > 1 ? k + "*" : "") + "x*(x-" + a + ")*(x+" + a + ")";
        return Qx("Factorise au maximum : " + M((k > 1 ? k : "") + "x^3 - " + k * a * a + "x") + ".", e, "Facteur commun " + M((k > 1 ? k : "") + "x") + " : " + M((k > 1 ? k : "") + "x(x^2 - " + a * a + ") = " + (k > 1 ? k : "") + "x(x - " + a + ")(x + " + a + ")") + ".",
          { ...prod, minFactors: 2, ctx: "cube", guide: [GX("Mets le facteur commun en évidence :", (k > 1 ? k + "*" : "") + "x*(x^2-" + a * a + ")", M((k > 1 ? k : "") + "x(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise la parenthèse :", e, M((k > 1 ? k : "") + "x(x - " + a + ")(x + " + a + ")") + ".", "product")],
            traps: [TX((k > 1 ? k + "*" : "") + "x*(x-" + a + ")^2", M("x^2 - " + a * a) + " est une différence de carrés : " + M("(x - " + a + ")(x + " + a + ")") + ", pas un carré."), TX((k > 1 ? k + "*" : "") + "(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M("x") + " mis en évidence.")] }); },
      // au maximum : nombre en évidence, puis carré parfait
      () => { const k = R.int(2, 4), a = R.int(1, 6), s = pk([1, -1]), e = k + "*(x" + (s > 0 ? "+" : "-") + a + ")^2";
        return Qx("Factorise au maximum : " + M(k + "x^2 " + sg(s) + " " + 2 * k * a + "x + " + k * a * a) + ".", e, "Facteur commun " + M(k) + " : " + M(k + "(x^2 " + sg(s) + " " + 2 * a + "x + " + a * a + ")") + ", puis carré parfait : " + M(k + "(x " + sg(s) + " " + a + ")^2") + ".",
          { ...prod, minFactors: 2, ctx: "maximal-carre", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2" + (s > 0 ? "+" : "-") + 2 * a + "*x+" + a * a + ")", M(k + "(x^2 " + sg(s) + " " + 2 * a + "x + " + a * a + ")") + ".", "product"), GX("Reconnais un carré parfait dans la parenthèse :", e, M(k + "(x " + sg(s) + " " + a + ")^2") + ".", "product")],
            traps: [TX(k + "*(x^2" + (s > 0 ? "+" : "-") + 2 * a + "*x+" + a * a + ")", "Ce n'est pas fini : la parenthèse est un carré parfait."), TX("(x" + (s > 0 ? "+" : "-") + a + ")^2", "Il manque le facteur " + M(k) + " mis en évidence.")] }); },
      // (x + a)² − b² : différence de carrés dont le premier carré est une parenthèse
      () => { let a, b; do { a = nz(-6, 6); b = R.int(2, 7); } while (Math.abs(a) === b); const e = fxe(a - b) + "*" + fxe(a + b);
        return Qx("Factorise au maximum : " + M("(" + fxp(a) + ")^2 - " + b * b) + ". Réduis chaque facteur.", e,
          "C'est " + M("A^2 - B^2 = (A - B)(A + B)") + " avec " + M("A = " + fxp(a)) + " et " + M("B = " + b) + " : " + M("(" + fxp(a) + " - " + b + ")(" + fxp(a) + " + " + b + ") = (" + fxp(a - b) + ")(" + fxp(a + b) + ")") + ".",
          { ...prod, minFactors: 2, ctx: "binome-identite", guide: [GS(M(b * b) + " est le carré de :", b, M(b) + "."), GX("Écris " + M("(A - B)(A + B)") + " avec " + M("A = " + fxp(a)) + ", puis réduis chaque parenthèse :", e, M("(" + fxp(a - b) + ")(" + fxp(a + b) + ")") + ".", "product")],
            traps: [TX(fxe(a - b * b) + "*" + fxe(a + b * b), "Dans " + M("A^2 - B^2 = (A - B)(A + B)") + ", " + M(b * b) + " joue le rôle de " + M("B^2") + " : dans les parenthèses, on écrit " + M("B") + ", pas " + M("B^2") + ". De quel nombre " + M(b * b) + " est-il le carré ?"), TX(fxe(a - b) + "^2", "C'est une différence de deux carrés, pas un carré : " + M("(A - B)(A + B)") + ".")] }); },
      // trinôme après mise en évidence d'un nombre
      () => { let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (a === b || a + b === 0); const k = pk([2, 3, 5]), e = k + "*" + fxe(a) + "*" + fxe(b), P = norm([[k, { x: 2 }], [k * (a + b), { x: 1 }], [k * a * b, {}]]);
        return Qx("Factorise au maximum : " + M(tex(P)) + ".", e, "Facteur commun " + M(k) + " : " + M(k + "(" + trinT(a + b, a * b) + ")") + ". Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : " + M(a) + " et " + M(b) + ". Donc " + M(k + "(" + fxp(a) + ")(" + fxp(b) + ")") + ".",
          { ...prod, minFactors: 2, ctx: "trinome-max", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(" + plain(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])) + ")", M(k + "(" + trinT(a + b, a * b) + ")") + ".", "product"), GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : le plus petit ?", Math.min(a, b), M(a) + " et " + M(b) + "."), GX("Factorisation complète :", e, M(k + "(" + fxp(a) + ")(" + fxp(b) + ")") + ".", "product")],
            traps: [TX(k + "*(" + plain(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])) + ")", "Ce n'est pas fini : la parenthèse se factorise encore (somme et produit)."), TX(k + "*" + fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M(a + b) + ".")] }); },
    ],
  };

  // ===================== Défis : problèmes en plusieurs étapes (réponses numériques) =====================
  const Pb = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
  const PROBS = {
    litelab: [() => { const k = R.int(2, 6), x = R.int(3, 8), P = 4 * k + 2 * k; const per = 4 * R.int(k + 2, 12) + 2 * k, xs = (per - 2 * k) / 4;
      return Pb("Un rectangle a une largeur de " + M("x") + " cm et une longueur de " + M("(x + " + k + ")") + " cm.", /* 15.12 (lecture du 14.12, n° 6) : « x + 3 cm » se lisait x + (3 cm) */ [["a) Périmètre pour " + M("x = " + x) + " (cm)", 4 * x + 2 * k], ["b) Aire pour " + M("x = " + x) + " (cm²)", x * (x + k)], ["c) Valeur de " + M("x") + " pour un périmètre de " + per + " cm", xs]],
        ["Périmètre : " + M("4x + " + 2 * k) + " ; aire : " + M("x(x + " + k + ")") + ".", "c) Résous " + M("4x + " + 2 * k + " = " + per) + "."], "a) " + M("4 \\cdot " + x + " + " + 2 * k + " = " + (4 * x + 2 * k)) + " cm. b) " + M(x + " \\cdot " + (x + k) + " = " + x * (x + k)) + " cm². c) Périmètre " + M("2x + 2(x + " + k + ") = 4x + " + 2 * k) + ", donc " + M("4x + " + 2 * k + " = " + per) + " ; on enlève " + M(2 * k) + " des deux côtés : " + M("4x = " + (per - 2 * k)) + " ; on divise par 4 : " + M("x = " + xs) + "."); /* 24.11 : étapes détaillées (retour testeur) */ }],
    valnum: [() => { const v1 = pk([40, 50, 60]), v2 = 2 * v1;
      return Pb("La distance de freinage d'une voiture (en m) est environ " + M("d = \\frac{v^2}{200}") + ", avec " + M("v") + " en km/h.", [["a) d pour v = " + v1 + " km/h (m)", v1 * v1 / 200], ["b) d pour v = " + v2 + " km/h (m)", v2 * v2 / 200], ["c) Si la vitesse double, la distance est multipliée par…", 4]],
        ["Remplace v par sa valeur, calcule le carré, divise par 200.", "Compare les deux distances."], "a) " + M("\\frac{" + v1 * v1 + "}{200} = " + dec(v1 * v1 / 200)) + " m. b) " + M(dec(v2 * v2 / 200)) + " m. c) 4 : la distance dépend du carré de la vitesse."); }],
    reduire: [() => { const x = R.int(4, 8), P = 6 * x - 1, xs = R.int(5, 9);
      return Pb("Un triangle a des côtés de longueurs " + M("x") + ", " + M("2x + 1") + " et " + M("3x - 2") + " (en cm).", [["a) Coefficient de x dans le périmètre réduit", 6], ["b) Périmètre pour x = " + x + " (cm)", P], ["c) Valeur de x pour un périmètre de " + (6 * xs - 1) + " cm", xs]],
        ["Additionne les trois côtés et réduis : 6x − 1.", "c) Résous 6x − 1 = " + (6 * xs - 1) + "."], "a) " + M("x + 2x + 1 + 3x - 2 = 6x - 1") + " : 6. b) " + M("6 \\cdot " + x + " - 1 = " + P) + " cm. c) " + M("6x = " + 6 * xs) + ", " + M("x = " + xs) + "."); }],
    monomes: [() => { const x = R.int(2, 4);
      return Pb("Un cube a des arêtes de longueur " + M("3x") + " cm.", [["a) Coefficient du volume écrit sous forme de monôme", 27], ["b) Volume pour x = " + x + " (cm³)", 27 * x ** 3], ["c) Coefficient de l'aire totale (6 faces)", 54]],
        ["Volume : (3x)³ = 27x³.", "Une face : (3x)² = 9x² ; six faces : 54x²."], "a) " + M("(3x)^3 = 27x^3") + ". b) " + M("27 \\cdot " + x + "^3 = " + 27 * x ** 3) + " cm³. c) " + M("6 \\cdot 9x^2 = 54x^2") + "."); }],
    parenth: [() => { const a = R.int(4, 7), b = R.int(2, 9), c = R.int(2, 9), x = R.int(3, 8), k = a - 2 - 1, cst = b - c;
      if (cst === 0) return PROBS.parenth[0]();
      return Pb("On considère " + M("E = " + a + "x - (2x - " + b + ") - (x + " + c + ")") + ".", [["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Valeur de E pour x = " + x, k * x + cst]],
        ["Chaque « − » devant une parenthèse change les signes à l'intérieur.", "E = " + k + "x " + (cst < 0 ? "− " + -cst : "+ " + cst) + "."], "a) " + M(a + "x - 2x + " + b + " - x - " + c + " = " + tex(lin(k, cst))) + " : " + k + ". b) " + cst + ". c) " + M(k + " \\cdot " + x + (cst < 0 ? " - " + -cst : " + " + cst) + " = " + (k * x + cst)) + "."); }],
    distrib: [() => { const a = R.int(2, 6), b = R.int(1, 5), x = R.int(2, 6);
      return Pb("Dans un rectangle de " + M("(x + " + a + ")") + " sur " + M("(x + " + b + ")") + ", on retire un carré de côté " + M("x") + ".", [["a) Coefficient de x dans l'aire restante", a + b], ["b) Terme constant", a * b], ["c) Aire restante pour " + M("x = " + x), (a + b) * x + a * b]],
        ["Aire du rectangle : " + M("(x + " + a + ")(x + " + b + ")") + " ; retire " + M("x^2") + ".", "Développe " + M("(x + " + a + ")(x + " + b + ")") + " (quatre produits), puis retire " + M("x^2") + " : les deux réponses se lisent sur ce qui reste."] /* 15.12 (lecture du 14.12, n° 3) : l'indice donnait les réponses a et b */, "a) " + M("(x + " + a + ")(x + " + b + ") - x^2 = x^2 + " + (a + b) + "x + " + a * b + " - x^2 = " + (a + b) + "x + " + a * b) + " : le coefficient de " + M("x") + " est " + (a + b) + ". b) " + a * b + ". c) " /* 17.12 (lecture critique 11e ch. 5, n° 6 : corrigé « … − x² : 6 » cassé) */ + M((a + b) + " \\cdot " + x + " + " + a * b + " = " + ((a + b) * x + a * b)) + "."); }],
    idrem: [() => { const n = R.int(10, 40), m = R.int(20, 60);
      return Pb("On remarque que " + M("(n + 1)^2 - n^2 = 2n + 1") + ".", [["a) Calcule (n + 1)² − n² pour n = " + n, 2 * n + 1], ["b) Calcule mentalement 101² − 100²", 201], ["c) Pour quel n a-t-on (n + 1)² − n² = " + (2 * m + 1) + " ?", m]],
        ["Développe (n + 1)² = n² + 2n + 1.", "c) Résous 2n + 1 = " + (2 * m + 1) + "."], "a) " + M("2 \\cdot " + n + " + 1 = " + (2 * n + 1)) + ". b) " + M("2 \\cdot 100 + 1 = 201") + ". c) " + M("n = " + m) + "."); }],
    factor: [() => { const a = pk([53, 54, 56, 61]), b = 100 - a, c = pk([98, 97, 102, 103]), d = 200 - c;
      return Pb("Calcul mental avec les identités (sans calculatrice).", [["a) " + a + "² − " + b + "²", a * a - b * b], ["b) " + c + " · " + d, c * d], ["c) 29²", 841]],
        ["a² − b² = (a − b)(a + b).", c + " · " + d + " = (100 " + (c > 100 ? "+ " : "− ") + Math.abs(c - 100) + ")(100 " + (c > 100 ? "− " : "+ ") + Math.abs(c - 100) + ")."], "a) " + M("(" + a + " - " + b + ")(" + a + " + " + b + ") = " + (a - b) + " \\cdot 100 = " + (a * a - b * b)) + ". b) " + M("100^2 - " + (c - 100) ** 2 + " = " + c * d) + ". c) " + M("(30 - 1)^2 = 900 - 60 + 1 = 841") + "."); }],
  };

  // « Trouve l'erreur » (24.11, chantier I, suite) : exposants d'un produit, signe devant la parenthèse, carré d'une somme.
  const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
  MON[2].push(() => { let m, n; do { m = R.int(2, 5); n = R.int(2, 5); } while (m * n === m + n); const a = R.int(2, 6), b = R.int(2, 6), w = camarade();
    const L = X1(a * b, { x: m + n });
    return Qx(w + " écrit : « " + M(a + "x^{" + m + "} \\cdot " + b + "x^{" + n + "} = " + a * b + "x^{" + m * n + "}") + " ». Trouve l'erreur, puis donne le bon produit.", L,
      "Erreur : " + M("x^{" + m + "} \\cdot x^{" + n + "}") + " compte " + m + " + " + n + " facteurs " + M("x") + " : on <b>additionne</b> les exposants. " + M(a + " \\cdot " + b + " = " + a * b) + ", donc " + M(tex(L)) + ".",
      { ...red, ctx: "erreur", guide: [GS("Coefficient : " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + "."), GS("Exposant de " + M("x") + " : " + M(m + " + " + n) + " = ?", m + n, M(m + n) + "."), GX("Le bon produit :", L, M(tex(L)) + ".", "reduced")],
        traps: [TX(X1(a * b, { x: m * n }), "C'est le résultat de " + w + " : on multiplie les exposants seulement pour une puissance de puissance.")] }); });
  DIS[2].push(() => { const k = R.int(2, 7), a = R.int(2, 6), b = R.int(2, 9), L = lin(-k * a, k * b), F = lin(-k * a, -k * b), w = camarade();
    return Qx(w + " écrit : « " + M("-" + k + "(" + a + "x - " + b + ") = " + tex(F)) + " ». Trouve l'erreur, puis développe correctement.", L,
      "Erreur : le facteur " + M("-" + k) + " multiplie aussi " + M("-" + b) + ", et moins par moins donne plus : " + M("(-" + k + ") \\cdot (-" + b + ") = +" + k * b) + ". Donc " + M(tex(L)) + ".",
      { ...red, ctx: "erreur", guide: [GX("Premier terme : " + M("(-" + k + ") \\cdot " + a + "x") + " = ?", X1(-k * a), M(-k * a + "x") + ".", "reduced"), GS("Deuxième terme : " + M("(-" + k + ") \\cdot (-" + b + ")") + " = ?", k * b, M("+" + k * b) + "."), GX("Le bon développement :", L, M(tex(L)) + ".", "reduced")],
        traps: [TX(F, "C'est le résultat de " + w + " : attention au signe du deuxième produit.")] }); });
  IDR[2].push(() => { const b = pk([1, 1, 2, 3]), a = R.int(2, 9), s = pk([1, -1]), w = camarade(), bx = (b === 1 ? "" : b) + "x";
    const L = norm([[b * b, { x: 2 }], [2 * s * a * b, { x: 1 }], [a * a, {}]]), F = norm([[b * b, { x: 2 }], [a * a, {}]]);
    return Qx(w + " écrit : « " + M("(" + bx + (s > 0 ? " + " : " - ") + a + ")^2 = " + tex(F)) + " ». Trouve l'erreur, puis développe correctement.", L,
      "Erreur : un carré, c'est un produit : " + M("(" + bx + (s > 0 ? " + " : " - ") + a + ")(" + bx + (s > 0 ? " + " : " - ") + a + ")") + ". Il manque le double produit " + M((s > 0 ? "" : "-") + "2 \\cdot " + bx + " \\cdot " + a + " = " + 2 * s * a * b + "x") + ". Donc " + M(tex(L)) + ".",
      { ...red, ctx: "erreur", guide: [GS("Double produit : " + M("2 \\cdot " + bx + " \\cdot " + (s > 0 ? a : "(-" + a + ")")) + " ; coefficient de " + M("x") + " ?", 2 * s * a * b, M(2 * s * a * b + "x") + "."), GX("Le bon développement :", L, M(tex(L)) + ".", "reduced")],
        traps: [TX(F, "C'est le résultat de " + w + " : " + M("(a + b)^2 \\neq a^2 + b^2") + ", il manque le double produit.")] }); });

  // Lot 26.11 (référentiel du Collège 1.AL.03c : factoriser x² + sx + p par somme et produit) : deux formes de plus au
  // niveau 3, à côté de la forme « trinome » : compléter une factorisation commencée, corriger une erreur de signe.
  const trin = () => { let a, b; do { a = nz(-7, 7); b = nz(-7, 7); } while (a === b || a + b === 0 || Math.abs(a) === Math.abs(b) || Math.abs(a) < 2 || Math.abs(b) < 2); return [a, b]; };
  const xp = (a) => "x" + (a < 0 ? " - " + -a : " + " + a);
  const pq = (v) => (v < 0 ? "(" + v + ")" : String(v));
  const xe = (a) => "(x" + (a < 0 ? "" : "+") + a + ")";
  FAC[3].push(() => { for (let essai = 0; ; essai++) { const [a, b] = trin(), T = tex(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]]));
    const q = Qn("Complète la factorisation : " + M(T + " = (" + xp(a) + ")(x + \\ldots)") + ". Quel nombre manque ? (il peut être négatif)", b,
      "Les deux nombres ont pour produit " + M(a * b) + " et pour somme " + M(a + b) + " : " + M(a + " \\cdot " + pq(b) + " = " + a * b) + " et " + M(a + " + " + pq(b) + " = " + (a + b)) + ". Donc " + M(T + " = (" + xp(a) + ")(" + xp(b) + ")") + ".",
      { ctx: "trinome-complete", guide: [GS("Les deux nombres de la factorisation ont pour produit le terme constant. Que vaut ce produit ?", a * b, M(a * b) + "."), GS(M(a + " \\cdot \\ldots = " + a * b) + " : le nombre manquant ?", b, M(a * b + " \\div " + pq(a) + " = " + b) + " ; contrôle : " + M(a + " + " + pq(b) + " = " + (a + b)) + ", le coefficient de " + M("x") + ".")],
        /* 10.12 (lecture critique ch. 5, n° 4) : messages qui nomment l'erreur sans donner le nombre ; un seul message par valeur (a = 2 : a·b = 2a + b). */
        traps: [TRAP(-b, "Vérifie le signe : développe " + M("(" + xp(a) + ")(" + xp(-b) + ")") + " et compare au terme constant."), TRAP(a * b, "C'est le terme constant, le produit des deux nombres : le nombre manquant multiplié par " + M(a) + " doit le donner."), TRAP(a + b + a, "C'est la somme qui doit valoir le coefficient de " + M("x") + " : contrôle en développant.")].filter((t, i, T) => T.findIndex((u) => u.v === t.v) === i) });
    if (essai >= 20 || (!trivialQ(q, 0) && !answerShown(q))) return q; } });
  FAC[3].push(() => { const [a, b] = trin(), w = camarade(), T = tex(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])), e = xe(a) + "*" + xe(b), f = xe(-a) + "*" + xe(-b);
    return Qx(w + " écrit : « " + M(T + " = (" + xp(-a) + ")(" + xp(-b) + ")") + " ». Trouve l'erreur, puis factorise correctement.", e,
      "Erreur de signes : en développant " + M("(" + xp(-a) + ")(" + xp(-b) + ")") + ", le coefficient de " + M("x") + " vaut " + M(-(a + b)) + " au lieu de " + M(a + b) + ". Les deux nombres sont " + M(a) + " et " + M(b) + " (produit " + M(a * b) + ", somme " + M(a + b) + ") : " + M("(" + xp(a) + ")(" + xp(b) + ")") + ".",
      { ...prod, ctx: "erreur", guide: [GS("Somme des deux nombres choisis par " + w + " (" + M(-a) + " et " + M(-b) + ") ?", -(a + b), M(-(a + b)) + " : il fallait " + M(a + b) + "."), GX("La bonne factorisation :", e, M("(" + xp(a) + ")(" + xp(b) + ")") + ".", "product")],
        traps: [TX(f, "C'est la réponse de " + w + " : développe pour vérifier, le coefficient de " + M("x") + " doit être " + M(a + b) + ".")] }); });

  /* 26.11 soir (agent defisch) : litelab et parenth passés de 1 à 3 contextes (tag ctx, oracle par contexte dans
     tests/recalc_oracles.js). Notions communes avec la France : aucun lieu suisse. */
  {
    const CXQ = (cx, q) => Object.assign(q, { ctx: cx }), W0 = (id, cx) => { const f = PROBS[id][0]; PROBS[id][0] = () => CXQ(cx, f()); };
    W0("litelab", "rectangle"); W0("parenth", "expression");
    PROBS.litelab.push(
      () => { const k = R.int(2, 7), x = R.int(3, 9); let xs; do { xs = R.int(4, 15); } while (xs === x);
        return CXQ("triangle", Pb("Un triangle isocèle a une base de " + M("x") + " cm, et ses deux autres côtés mesurent chacun " + M("x + " + k) + " cm.",
          [["a) Périmètre pour " + M("x = " + x) + " (cm)", 3 * x + 2 * k], ["b) Valeur de " + M("x") + " pour un périmètre de " + (3 * xs + 2 * k) + " cm", xs], ["c) Longueur d'un des côtés égaux quand le périmètre vaut " + (3 * xs + 2 * k) + " cm (cm)", xs + k]],
          ["Périmètre : x + 2(x + " + k + ") = 3x + " + 2 * k + ".", "b) Résous 3x + " + 2 * k + " = " + (3 * xs + 2 * k) + "."],
          "a) " + M("3 \\cdot " + x + " + " + 2 * k + " = " + (3 * x + 2 * k)) + " cm. b) " + M("3x + " + 2 * k + " = " + (3 * xs + 2 * k)) + " ; " + M("3x = " + 3 * xs) + " ; " + M("x = " + xs) + ". c) " + M(xs + " + " + k + " = " + (xs + k)) + " cm.")); },
      () => { const k = R.int(2, 5), x = R.int(8, 14), nm = pk([["Tom", "sa sœur"], ["Lina", "son frère"], ["Noé", "sa sœur"]]); let xs; do { xs = R.int(8, 15); } while (xs === x);
        return CXQ("ages", Pb(nm[0] + " a " + M("x") + " ans. " + nm[1].charAt(0).toUpperCase() + nm[1].slice(1) + " a " + k + " ans de plus que " + (nm[0] === "Lina" ? "elle" : "lui") + ", et leur mère a le triple de l'âge de " + nm[0] + ".",
          [["a) Somme des trois âges pour " + M("x = " + x) + " (ans)", 5 * x + k], ["b) Valeur de x si la somme des trois âges vaut " + (5 * xs + k) + " ans", xs], ["c) Âge de la mère quand la somme des trois âges vaut " + (5 * xs + k) + " ans (ans)", 3 * xs]],
          ["Somme : " + M("x + (x + " + k + ") + 3x = 5x + " + k) + ".", "b) Résous " + M("5x + " + k + " = " + (5 * xs + k)) + "."],
          "a) " + M("5 \\cdot " + x + " + " + k + " = " + (5 * x + k)) + " ans. b) " + M("5x = " + 5 * xs) + ", " + M("x = " + xs) + ". c) " + M("3 \\cdot " + xs + " = " + 3 * xs) + " ans.")); });
    PROBS.parenth.push(
      () => { let a, b, c, x; do { a = R.int(4, 7); b = R.int(2, 9); c = R.int(2, 9); x = R.int(3, 8); } while (b === c);
        const k = a - 3, cst = b - c;
        return CXQ("programme", Pb("Programme : « Choisis un nombre " + M("x") + ", multiplie-le par " + a + ", soustrais " + M("(2x - " + b + ")") + ", puis soustrais encore " + M("(x + " + c + ")") + ". » On obtient " + M("E = " + a + "x - (2x - " + b + ") - (x + " + c + ")") + ".",
          [["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Résultat du programme pour " + M("x = " + x), k * x + cst]],
          ["Un signe − devant une parenthèse change le signe de chaque terme à l'intérieur.", M("E = " + a + "x - 2x + " + b + " - x - " + c) + "."],
          M("E = " + a + "x - 2x + " + b + " - x - " + c + " = " + (k === 1 ? "" : k) + "x " + (cst < 0 ? "- " + -cst : "+ " + cst)) + ". a) " + k + ". b) " + cst + ". c) " + M((k === 1 ? "" : k + " \\cdot ") + x + (cst < 0 ? " - " + -cst : " + " + cst) + " = " + (k * x + cst)) + ".")); },
      () => { let a, b, c, x; do { a = R.int(3, 7); b = R.int(3, 9); c = R.int(1, 3); x = R.int(4, 10); } while (x - c < 1);
        const k = a - 2, cst = a * b + 2 * c;
        return CXQ("decoupe", Pb("Dans une plaque rectangulaire de " + a + " cm sur " + M("(x + " + b + ")") + " cm, on découpe une fente rectangulaire de 2 cm sur " + M("(x - " + c + ")") + " cm. L'aire qui reste vaut " + M("E = " + a + "(x + " + b + ") - 2(x - " + c + ")") + " cm².",
          [["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Aire qui reste pour x = " + x + " (cm²)", k * x + cst]],
          ["Distribue chaque facteur, en faisant attention au signe − devant 2(x − " + c + ").", "−2 · (−" + c + ") = +" + 2 * c + "."],
          M("E = " + a + "x + " + a * b + " - 2x + " + 2 * c + " = " + (k === 1 ? "" : k) + "x + " + cst) + ". a) " + k + ". b) " + cst + ". c) " + M((k === 1 ? "" : k + " \\cdot ") + x + " + " + cst + " = " + (k * x + cst)) + " cm².")); });
  }

  /* 29.11 (mission « factorisation 11e et Jour J » : notions de 11e organisées « une technique par niveau ») : la double
     distributivité n'apparaissait qu'au niveau 2 ; or le test de Calcul littéral 1 de la classe pilote porte sur la simple ET la
     double distributivité. Niveau 1 : une double distributivité à petits nombres positifs (écartée en 10e : HORS_CO). */
  DIS[1].push(() => { let a, b; do { a = R.int(1, 6); b = R.int(2, 7); } while (a === b); const L = mulP(lin(1, a), lin(1, b));
    return Qx("Développe et réduis : " + M("(x + " + a + ")(x + " + b + ")") + ".", L, "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : " + M("x^2 + " + b + "x + " + a + "x + " + a * b + " = " + tex(L)) + ".",
      { ...red, ctx: "double1", fig: FIG.rectFig(10, 6, "x + " + b, "x + " + a), guide: [GX("Développe sans réduire (4 produits) :", L, M("x \\cdot x + x \\cdot " + b + " + " + a + " \\cdot x + " + a + " \\cdot " + b + " = x^2 + " + b + "x + " + a + "x + " + a * b) + "."), GX("Réduis les termes en " + M("x") + " :", L, M(tex(L)) + ".", "reduced")],
        traps: [TX(norm([[1, { x: 2 }], [a * b, {}]]), "Il manque les produits « croisés » : " + M("x \\cdot " + b) + " et " + M(a + " \\cdot x") + "."), TX(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a + b, {}]]), "Le terme constant est un produit, pas une somme : " + M(a + " \\cdot " + b) + ".")] }); });

  /* ===================== 29.11 : Jour J de « 5. Calcul littéral » (11e) =====================
     (mission approuvée par l'enseignant le 29.11 ; plan de séquence de 11e : test 7 « Calcul littéral 1 » = conventions,
     réduction, parenthèses, substitution, distributivité, expressions équivalentes ; test 8 « Calcul littéral 2 » =
     identités, factorisation, preuves courtes). Tout ce bloc est propre à la 11e (paquet 11). */
  // (1) La preuve (33-LI10) : demoalg (src/ch1c_arg.js, 1re Collège) ouverte à la 11e (chapitre 5, après factor : ch1c_arg.js).
  /* Formes de 11e (q.co = [11] : jamais servies au Collège), modelées sur les preuves courtes du dossier de 11e (Ex. 42–45 :
     carrés consécutifs, impairs, produit + 1). Les deux renvois au générateur gardent à ses formes leur part du tirage
     (Engine.build tire une forme parmi GEN et VARX à parts égales). */
  if (typeof VARX !== "undefined") {
    const C11 = (q) => Object.assign(q, { co: [11] }), G = (d) => () => GEN.demoalg(d);
    const D2 = [
      () => { const k = R.int(2, 5); const e = "2*n+" + k;
        return C11(Qx("Démontre que la différence des carrés de " + M("n + " + k) + " et de " + M("n") + " est toujours un multiple de " + M(k) + " (" + M("n") + " entier). Complète : " + M("(n + " + k + ")^2 - n^2 = " + k + "\\,(\\ldots)") + ".", e,
          M("(n + " + k + ")^2 - n^2 = n^2 + " + 2 * k + "n + " + k * k + " - n^2 = " + 2 * k + "n + " + k * k + " = " + k + "(2n + " + k + ")") + ". Comme " + M("2n + " + k) + " est un entier, c'est un multiple de " + M(k) + ".",
          { ctx: "carres-ecart", guide: [GX("Développe et réduis " + M("(n + " + k + ")^2 - n^2") + " :", 2 * k + "*n+" + k * k, M(2 * k + "n + " + k * k) + "."), GX("Mets " + M(k) + " en évidence : contenu de la parenthèse ?", e, M(k + "(2n + " + k + ")") + ".")],
            traps: [TX(2 * k + "*n+" + k * k, "Il reste à mettre " + M(k) + " en évidence."), TX("2*n+" + k * k, "Divise aussi " + M(k * k) + " par " + M(k) + " : " + M(k * k + " \\div " + k + " = " + k) + "."), TX("n+" + k, "Divise chaque terme par " + M(k) + " : " + M(2 * k + "n \\div " + k + " = 2n") + ".")] })); },
      // somme de deux impairs consécutifs (multiple de 4) ou de trois (multiple de 3)
      () => { const w = pk(["impairs", "trois"]);
      if (w === "impairs") return C11(Qx("Démontre que la somme de deux nombres impairs consécutifs est un multiple de 4. Avec " + M("2n + 1") + " et " + M("2n + 3") + " (" + M("n") + " entier), complète : " + M("(2n + 1) + (2n + 3) = 4\\,(\\ldots)") + ".", "n+1",
        M("(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)") + ", et " + M("n + 1") + " est un entier : la somme est un multiple de 4.",
        { ctx: "impairs-somme", guide: [GX("Réduis la somme :", "4*n+4", M("4n + 4") + "."), GX("Mets 4 en évidence : contenu de la parenthèse ?", "n+1", M("4(n + 1)") + ".")],
          traps: [TX("4*n+4", "Il reste à mettre 4 en évidence."), TX("n+4", "Divise aussi le 4 par 4 : " + M("4 \\div 4 = 1") + "."), TX("n+2", "Le terme constant de la somme est " + M("1 + 3 = 4") + ".")] }));
      return C11(Qx("Démontre que la somme de trois nombres impairs consécutifs est un multiple de 3. Avec " + M("2n + 1") + ", " + M("2n + 3") + " et " + M("2n + 5") + ", complète : " + M("(2n + 1) + (2n + 3) + (2n + 5) = 3\\,(\\ldots)") + ".", "2*n+3",
        M("6n + 9 = 3(2n + 3)") + ", et " + M("2n + 3") + " est un entier (c'est d'ailleurs le nombre du milieu).",
        { ctx: "impairs-trois", guide: [GX("Réduis la somme :", "6*n+9", M("6n + 9") + "."), GX("Mets 3 en évidence : contenu de la parenthèse ?", "2*n+3", M("3(2n + 3)") + ".")],
          traps: [TX("6*n+9", "Il reste à mettre 3 en évidence."), TX("2*n+9", "Divise aussi le 9 par 3."), TX("n+3", "Divise chaque terme par 3 : " + M("6n \\div 3 = 2n") + ".")] })); },
    ];
    const D3 = [
      () => { const k = R.int(1, 4), e = "n+" + k;
        return C11(Qx("Démontre que " + M("n(n + " + 2 * k + ") + " + k * k) + " est toujours le carré d'un entier (" + M("n") + " entier). Complète : " + M("n(n + " + 2 * k + ") + " + k * k + " = (\\ldots)^2") + ".", e,
          M("n(n + " + 2 * k + ") + " + k * k + " = n^2 + " + 2 * k + "n + " + k * k + " = (n + " + k + ")^2") + " : un carré parfait (identité remarquable). Exemple : " + M("n = 3") + " donne " + M((3 * (3 + 2 * k) + k * k) + " = " + (3 + k) + "^2") + ".",
          { ctx: "carre-produit", guide: [GX("Développe et réduis " + M("n(n + " + 2 * k + ") + " + k * k) + " :", "n^2+" + 2 * k + "*n+" + k * k, M("n^2 + " + 2 * k + "n + " + k * k) + "."), GX("Reconnais un carré parfait : ce qui est au carré ?", e, M("(n + " + k + ")^2") + ".")],
            /* 10.12 (lecture critique ch. 5, n° 4) : pièges qui nomment l'erreur sans donner « n + k » */
            traps: [TX("n+" + 2 * k, "Développe " + M("(n + " + 2 * k + ")^2") + " : retrouves-tu " + M(2 * k + "n") + " ? Le terme du milieu d'un carré est le DOUBLE produit."), TX("n+" + k * k, "Développe " + M("(n + " + k * k + ")^2") + " : le terme constant serait " + M(k ** 4) + ", pas " + M(k * k) + ".")].filter((t, i) => !(i === 1 && k * k === 2 * k)) /* 15.12 (lecture du 14.12, n° 5) : k = 2, deux pièges « n + 4 » */ })); },
    ];
    VARX.demoalg = VARX.demoalg || {};
    VARX.demoalg[2] = (VARX.demoalg[2] || []).concat(D2, [G(2), G(2)]);
    VARX.demoalg[3] = (VARX.demoalg[3] || []).concat(D3, [G(3), G(3)]);
  }
  /* (2) Formes et textes de demoalg hors de la 11e : plus grand diviseur toujours présent (n³ − n…), critères par 7 et 9,
     absurde (Collège) ; rappel de cours sans l'absurde. Lu par src/engine.js (CO_X : fusionné dans HORS_CO et TXT_CO). */
  globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
  Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { demoalg: [(q) => /^(divbank|critere-[79]|absurde)/.test(String(q.ctx || ""))] });
  Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), { demoalg: {
    label: "Prouver", /* 29.11 : décision de l'enseignant (« preuves courtes » de la séquence de 11e) ; 30.11 soir : « Prouver » (plus « Prouver en algèbre ») */
    hint: "Écris les nombres avec une lettre (n, n + 1 ; pair 2n, impair 2n + 1), développe et réduis, puis mets en évidence le facteur voulu : la parenthèse doit être un entier.",
    lesson: { regle: "Pour démontrer qu'une propriété est vraie pour tous les entiers, on écrit les nombres avec une lettre (\\(n\\), \\(n + 1\\) ; un pair \\(2n\\), un impair \\(2n + 1\\)), on calcule (développer, réduire), puis on fait apparaître la conclusion : « \\(= 3 \\cdot (\\text{entier})\\) » pour un multiple de 3, « \\(= 2 \\cdot (\\text{entier}) + 1\\) » pour un impair, « \\(= (\\ldots)^2\\) » pour un carré. Un contre-exemple suffit pour montrer qu'une affirmation est fausse.",
      exemple: ["\\(n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)\\) : la somme de trois entiers consécutifs est un multiple de 3.", "\\((n + 1)^2 - n^2 = 2n + 1\\) : la différence des carrés de deux entiers consécutifs est impaire."],
      piege: "Des exemples, même nombreux, ne démontrent rien : il faut le calcul avec la lettre. Et il faut dire pourquoi la parenthèse est un entier." } } });
  /* (3) Jour J : deux sous-groupes cochables d'un geste (un test chacun en classe) et l'ordre du cours (écrire, conventions,
     substituer, réduire, parenthèses, développer, identités, factoriser, prouver). Lu par screenPrep (src/app.js). */
  (globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C05"] = [
    { label: "Calcul littéral 1", sub: "écrire, substituer, réduire, développer", ids: ["litelab", "valnum", "reduire", "parenth", "distrib"] },
    { label: "Calcul littéral 2", sub: "identités, factoriser, prouver", ids: ["idrem", "factor", "demoalg"] },
  ];

  // ===================== Enregistrement =====================
  const ALL = { litelab: LIT, valnum: VAL, reduire: RED, monomes: MON, parenth: PAR, distrib: DIS, idrem: IDR, factor: FAC };
  for (const [id, lv] of Object.entries(ALL)) {
    GEN[id] = (d) => pk(lv[Math.min(Math.max(d, 1), 3)])();
    if (typeof VAR !== "undefined") VAR[id] = {};
    if (typeof PROB !== "undefined") delete PROB[id];
    PROB_EXTRA[id] = PROBS[id];
  }
  Object.assign(HINTS_EXTRA, {
    litelab: "Le début de la phrase donne l'opération faite en dernier : « le double de la somme… » → 2(… + …) ; « la somme du double… » → 2… + ….",
    valnum: "Remplace la lettre par sa valeur entre parenthèses, puis respecte les priorités : puissances, puis · et ÷, puis + et −.",
    reduire: "On additionne seulement les termes semblables : même lettre, même exposant.", /* 30.11 (revue, q-reduire-4-tim) : la phrase sur x² ne collait pas aux variantes du 1er degré */
    monomes: "Multiplie les coefficients ; pour chaque lettre, additionne les exposants (\\(x = x^1\\)).",
    parenth: "Un « − » devant une parenthèse change le signe de chaque terme à l'intérieur.",
    distrib: "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième, puis on réduit.",
    idrem: "\\((a + b)^2 = a^2 + 2ab + b^2\\) ; \\((a - b)^2 = a^2 - 2ab + b^2\\) ; \\((a + b)(a - b) = a^2 - b^2\\).",
    factor: "Cherche d'abord un facteur commun, puis une identité remarquable ; vérifie en développant.",
  });
  /* 10.12 (lecture critique ch. 5 de 11e, n° 5 : indice général qui parle d'une autre situation, « le double de la somme… » pour
     une aire, « 2L + 2l » pour des âges, « chaque terme de la première parenthèse… » pour −(5x + 7)) : un indice par forme, choisi
     par le ctx (hintVar, engine.js). Une phrase de méthode, jamais la réponse ; aucune unité monétaire (même texte en France). */
  { const X = (globalThis.HINT_VAR_X = globalThis.HINT_VAR_X || {}), add = (id, L) => { X[id] = (X[id] || []).concat(L); };
    add("litelab", [
      [/^carre$/, "Le début de la phrase donne l'opération faite en dernier : « le carré de la somme » → on additionne, puis on élève au carré ; « la somme des carrés » → on élève chaque nombre au carré, puis on additionne."],
      [/^aire$/, "Aire d'un rectangle = longueur · largeur ; la longueur est toute la somme : mets-la entre parenthèses."],
      [/^perim$/, "Périmètre = somme des quatre côtés (deux longueurs et deux largeurs) ; écris-la, puis réduis."],
      [/^entiers$/, "Pour passer d'un entier au suivant, on ajoute 1 ; d'un nombre pair au nombre pair suivant, on ajoute 2. Écris-le avec \\(n\\), puis vérifie ton expression avec \\(n = 5\\)."],
      [/^magie$/, "Écris chaque étape avec n, dans l'ordre ; quand on multiplie un résultat, il va entre parenthèses. Puis développe et réduis."],
      [/^decoupe$/, "Aire restante = aire de la grande figure − aire du carré découpé."],
      [/^age$/, "Écris l'âge de chacun avec x, puis additionne les deux âges et réduis."],
      [/^prix$/, "Pour chaque article : quantité · prix d'un article ; additionne, puis retire le bon."],
      [/^taxi$/, "Écris d'abord le prix d'une course (prise en charge + prix par km · k), puis multiplie cette course entière par le nombre de courses."]]);
    add("litinterp", [
      [/^sens-prix$/, "Lis l'expression comme un ticket de caisse : un nombre devant une lettre est une quantité (kilos, objets) ; « 50 − … », c'est ce qui reste d'un billet de 50."],
      [/^sens-age$/, "Chaque lettre est un âge aujourd'hui : « + 3 », c'est dans 3 ans ; « − 5 », il y a 5 ans ; « 2 · », le double ; une somme de deux lettres additionne deux âges."],
      [/^sens-cercle3?$/, "r est le rayon : 2r est le diamètre, 2πr la longueur du cercle, πr² l'aire du disque ; une fraction de ces nombres en donne une partie."],
      [/^sens-cube3?$/, "a est l'arête : quelle figure a une aire « côté × côté », quel solide un volume « côté × côté × côté » ? Compte ensuite combien de ces morceaux l'expression additionne."],
      [/^sens-cyl3$/, "πr² est l'aire d'un disque de base ; multiplié par h, c'est le volume ; 2πr est le tour de la base, et 2πrh l'aire latérale."],
      [/^sens-entiers$/, "\\(n\\) est un entier quelconque : \\(2n\\) est pair, \\(2n + 1\\) impair, \\(n + 1\\) le suivant. Essaie avec \\(n = 5\\) et lis le nombre obtenu."],
      [/^quelle-expr-/, "Essaie chaque proposition avec un nombre simple et compare avec ce que dit l'énoncé ; attention aux parenthèses."],
      [/^coef-/, "Dans \\(P = a \\cdot (\\text{nombre d'unités}) + b\\), chaque unité de plus ajoute \\(a\\) ; la part fixe \\(b\\) ne change pas. Calcule l'écart d'unités, puis multiplie par \\(a\\)."],
      [/^programme$/, "Suis le programme étape par étape avec n ; quand on multiplie le résultat d'une étape, il va entre parenthèses."],
      [/^programme-inverse$/, "Lis l'expression de l'intérieur vers l'extérieur : on calcule d'abord la parenthèse, puis ce qui la multiplie, puis le reste."],
      [/^compte-justes-/, "Choisis des valeurs simples pour les lettres, calcule le résultat attendu, puis teste chaque expression avec les mêmes valeurs."]]);
    add("distrib", [
      [/^v27-dist-moins$/, "Un « − » devant la parenthèse multiplie chaque terme par −1 : tous les signes à l'intérieur changent."],
      [/^(simple|negatif|lettre|sortie)$/, "Le facteur devant la parenthèse multiplie CHAQUE terme de la parenthèse, avec son signe."],
      [/^v27-dist-aire$/, "Aire d'un rectangle = largeur · longueur : la largeur multiplie chaque terme de la longueur."],
      [/^trinome$/, "Le monôme devant multiplie chacun des trois termes de la parenthèse ; pour les lettres, additionne les exposants (\\(x \\cdot x^2 = x^3\\))."],
      [/^erreur$/, "Refais chaque produit avec son signe : le facteur devant la parenthèse multiplie aussi le deuxième terme, et (−) · (−) donne (+)."],
      [/^degre3$/, "Chaque terme de la première parenthèse multiplie chacun des trois termes de la seconde (6 produits), puis regroupe les termes semblables."],
      [/^(difference|deuxdev)$/, "Développe chaque produit séparément ; le « − » devant le second produit change le signe de TOUS ses termes : garde-le entre parenthèses."]]); }
  if (typeof COMPS !== "undefined") Object.assign(COMPS, {
    litelab: ["Traduire une phrase en expression", "Écrire une expression (nombres, figure)", "Modéliser et simplifier une situation"],
    valnum: ["Calculer une expression pour une valeur", "Substituer plusieurs valeurs", "Substituer des fractions ou des puissances"],
    reduire: ["Réduire une expression du 1er degré", "Réduire et ordonner un polynôme", "Réduire avec fractions ou plusieurs lettres"],
    monomes: ["Multiplier des monômes", "Multiplier des monômes à plusieurs lettres", "Trouver un monôme manquant"],
    parenth: ["Supprimer une parenthèse précédée de −", "Supprimer plusieurs parenthèses", "Parenthèses et crochets"],
    distrib: ["Développer (simple et double distributivité)", "Développer avec coefficients et signes", "Développer et réduire une expression"], /* 29.11 : niveaux = difficulté (double distributivité dès le niveau 1) */
    idrem: ["Développer (a ± b)² et (a + b)(a − b)", "Identités avec coefficients", "Utiliser les identités (calcul, différence)"],
    factor: ["Factoriser : cas directs (facteur commun, identités)", "Factoriser avec coefficients, trinôme ; choisir la méthode", "Factoriser au maximum, en plusieurs étapes"], /* 29.11 : niveaux = difficulté */
  });
  /* 29.11 (Jour J : « les niveaux règlent la difficulté, pas le type de technique ») : techniques d'une notion dont les
     niveaux mélangent les techniques. Chaque ligne = [libellé « Je sais… », étiquettes ctx des formes qui l'entraînent].
     Lu par src/qcm.js (grille « Je sais… » et test complet du chapitre : une ligne par technique, question tirée dans
     n'importe quel niveau parmi les formes listées) ; les compétences notées (COMPS, Engine.recordComp) restent par niveau. */
  if (typeof TECH !== "undefined") Object.assign(TECH, {
    factor: [
      ["Mettre en évidence un facteur commun (nombre, lettre, parenthèse)", ["nombre", "lettre", "lettre2", "parenthese", "commun-par"]],
      ["Factoriser une différence de deux carrés", ["diffcarres", "diffcarres2", "diffcarres-inv"]],
      ["Reconnaître et factoriser un carré parfait", ["carre", "carre2"]],
      ["Factoriser un trinôme x² + sx + p (somme et produit)", ["trinome-pos", "trinome", "trinome-complete"]],
      ["Factoriser au maximum (plusieurs étapes)", ["maximal1", "maximal", "cube", "maximal-carre", "binome-identite", "trinome-max", "aire-l", "rect-perimetre", "preuve-multiple"]],
      ["Choisir la méthode, trouver l'erreur", ["methode", "erreur-id", "erreur-mise", "erreur"]],
    ],
    distrib: [
      ["Développer avec la simple distributivité", ["simple", "negatif", "lettre", "trinome", "erreur", "v27-dist-moins", "v27-dist-aire"]],
      ["Développer avec la double distributivité", ["double1", "double", "double2"]],
      ["Développer et réduire une somme de produits", ["deuxsimples", "difference", "troisdev", "deuxdev", "deuxlettres", "degre3", "dec-deux"]],
    ],
  });
  /* 11.12 (/contenu, DIFFICULTÉ DES NIVEAUX de 11e, grille tools/grille_difficulte.md validée le 10.12) : en 11e seulement
     (entrée VARX f.co = [11], f.only ; la MP, la 1re Collège en révision et la France gardent leur tirage), niveaux recomposés
     selon la grille. N1 = une étape, de tête ; N3 = plusieurs étapes, problème inverse ou énoncé à comprendre, sur papier.
     Formes reprises par leur étiquette ctx (old), formes nouvelles de 11e (N3 surtout). Rapport : tools/archive/contenu_difficulte11_10-12.md. */
  globalThis.LIT11_H = { pk, nz, gcd2, norm, mulP, addP, neg, tex, plain, X1, lin, raw, par, Qx, Qn, GX, TX, red, prod }; /* 15.12 : outils du morceau « 11o » ci-dessous */
})();
// @paquet 11o — 15.12 (/contenu 11C05, poids) : niveaux recomposés de la 11e (VARX f.co = [11], f.only, servis en 11e CO seulement) : chargés en 11e seulement, jamais en 9e–10e ni à partir de la 1re
(function () {
  const H = globalThis.LIT11_H; if (!H) return;
  const { pk, nz, gcd2, norm, mulP, addP, neg, tex, plain, X1, lin, raw, par, Qx, Qn, GX, TX, red, prod } = H;
  if (typeof VARX !== "undefined") {
    const pool11 = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co || f.co.includes(11)),
      ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.only && !f.lv11 && (!f.co || f.co.includes(11))));
    const old = (id, lv, ctxs) => () => { const fs = pool11(id, lv); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return q; } return null; };
    const add11 = (id, lv, fns) => { const f = () => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) { q.co = [11]; return q; } } return GEN[id](lv); };
      f.co = [11]; f.only = true; f.lv11 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).filter((g) => !(g.only && g.co && g.co.includes(11))).concat([f]); };
    const sx = (c) => (c < 0 ? " - " + -c : " + " + c); // « + 3 » / « − 3 »
    // ---------- parenth N3 : problème inverse, énoncé, valeur après réduction ----------
    const parTrou = () => { const a = R.int(5, 9), b = R.int(2, a - 2), c = nz(-9, 9), L = lin(a - b, -c), B = lin(b, c);
      return Qx("Quelle expression faut-il écrire dans la parenthèse pour que l'égalité soit vraie pour tout " + M("x") + " ? " + M(a + "x - (\\ldots) = " + tex(B)), L,
        "La parenthèse vaut " + M(a + "x - (" + tex(B) + ")") + " : " + M(a + "x - " + b + "x" + sx(-c) + " = " + tex(L)) + ". Contrôle : " + M(a + "x - (" + tex(L) + ") = " + a + "x - " + (a - b) + "x" + sx(c) + " = " + tex(B)) + ".",
        { ...red, ctx: "trou", guide: [GX("La parenthèse vaut " + M(a + "x - (" + tex(B) + ")") + ". Enlève cette parenthèse (sans réduire) :", a + "*x-" + b + "*x" + (c < 0 ? "+" + -c : "-" + c), M(a + "x - " + b + "x" + sx(-c)) + "."),
          GX("Réduis : la parenthèse cherchée est…", L, M(tex(L)) + ".", "reduced"), GX("Contrôle : " + M(a + "x - (" + tex(L) + ")") + " = ?", B, M(tex(B)) + " : c'est bien le membre de droite.", "reduced")],
          traps: [TX(lin(a - b, c), "Contrôle : remplace les points par ta réponse, puis enlève la parenthèse en changeant le signe de chaque terme. Retrouves-tu le membre de droite ?"), TX(lin(b - a, c), "C'est l'opposé de la bonne parenthèse : contrôle en l'écrivant dans l'égalité.")] }); };
    const parPerim = () => { const a = R.int(2, 4), b = R.int(2, 9), c = R.int(2, 5), d = R.int(1, 6), e = R.int(2, 4), f = nz(-5, 8), p = a + c + e, k = b - d + f;
      if (k === 0) return null; const L = lin(e, f), P = lin(p, k);
      return Qx("Le périmètre d'un triangle mesure " + M(tex(P)) + " cm. Deux de ses côtés mesurent " + M("(" + a + "x + " + b + ")") + " cm et " + M("(" + c + "x - " + d + ")") + " cm. Exprime la longueur du troisième côté, réduite.", L,
        "Troisième côté = périmètre − les deux côtés : " + M(tex(P) + " - (" + a + "x + " + b + ") - (" + c + "x - " + d + ") = " + tex(P) + " - " + a + "x - " + b + " - " + c + "x + " + d + " = " + tex(L)) + " (cm).",
        { ...red, ctx: "perim", guide: [GX("Écris le calcul : périmètre − premier côté − deuxième côté, sans parenthèses (sans réduire) :", plain(P) + "-" + a + "*x-" + b + "-" + c + "*x+" + d, M(tex(P) + " - " + a + "x - " + b + " - " + c + "x + " + d) + "."),
          GS("Termes en " + M("x") + " : " + M(p + "x - " + a + "x - " + c + "x") + " = ? " + M("x"), e, M(e + "x") + "."), GX("Le troisième côté, réduit :", L, M(tex(L)) + " cm.", "reduced")],
          traps: [TX(lin(e, f - 2 * d), "Le côté " + M("(" + c + "x - " + d + ")") + " est soustrait en entier : " + M("-(-" + d + ") = +" + d) + "."), TX(lin(p + a + c, k + b - d), "On cherche ce qui reste : on soustrait les deux côtés connus du périmètre.")] }); };
    const parVal = () => { const a = R.int(2, 5), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 4), k = R.int(2, 4), A = lin(-a - 1 - d, 7 + b + c), v = (a + 1 + d) * k + 7 + b + c;
      return Qn("On considère " + M("A = 7 - (" + a + "x - " + b + ") - [x - (" + c + " - " + d + "x)]") + ". Réduis " + M("A") + ", puis calcule sa valeur pour " + M("x = -" + k) + ".", v,
        "Parenthèse intérieure du crochet : " + M("x - (" + c + " - " + d + "x) = " + (1 + d) + "x - " + c) + ". Donc " + M("A = 7 - " + a + "x + " + b + " - " + (1 + d) + "x + " + c + " = " + tex(A)) + ". Pour " + M("x = -" + k) + " : " + M(tex(A).replace("x", " \\cdot (-" + k + ")") + " = " + v) + ".",
        { ctx: "valeur", guide: [GX("Réduis le crochet " + M("[x - (" + c + " - " + d + "x)]") + " :", lin(1 + d, -c), M((1 + d) + "x - " + c) + ".", "reduced"), GX("Réduis " + M("A") + " :", A, M("A = " + tex(A)) + ".", "reduced"),
          GS("Valeur de " + M("A") + " pour " + M("x = -" + k) + " ?", v, M(v) + ".")],
          traps: [{ v: (a - 1 - d) * k + 7 + b - c, m: "Le crochet est précédé d'un « − » : tous ses termes changent de signe, après avoir réduit l'intérieur." }, { v: -(a + 1 + d) * k + 7 + b + c, m: "Remplace " + M("x") + " par " + M("(-" + k + ")") + " : moins par moins donne plus." }] }); };
    add11("parenth", 2, [old("parenth", 1, ["deux"]), old("parenth", 2, ["trois"]), old("parenth", 2, ["opposes"]), old("parenth", 3, ["emboite"]), old("parenth", 3, ["erreur"]), old("parenth", 3, ["crochets"]), parVal /* 15.12 : calcul plus long, au N2 */]);
    /* parenth N3 : voir plus bas (15.12, parTrou, parPerim, parBenef, parEcart) */ /* 12.12 (audit de difficulté 11e) : crochets (réduction emboîtée, comme « emboite ») au N2 */
    // ---------- factor N3 : facteur commun parenthèse puis réduction ----------
    /* 17.12 (lecture critique 11e ch. 5, n° 5 : « Factorise au maximum » n'était qu'un exercice de technique) : la même factorisation
       par une parenthèse commune, posée comme un problème d'aires (rectangle et carré accolés, ou carré retiré) ; c > 0 pour des
       longueurs positives et un carré qui tient dans le rectangle. */
    const facPar = () => { const a = R.int(1, 7), b = R.int(2, 5), c = R.int(1, 7), s = R.rand() < 0.5, F = lin(1, -a), G = s ? lin(b - 1, c + a) : lin(b + 1, c - a);
      if (G.length < 2 || gcd2(G[0][0], G[1][0]) !== 1) return null; const L = mulP(F, G), B = tex(lin(b, c));
      const E = M("(x - " + a + ")(" + B + ") " + (s ? "-" : "+") + " (x - " + a + ")^2");
      const q = s ? "Dans un rectangle de " + M("(x - " + a + ")") + " cm sur " + M("(" + B + ")") + " cm, on découpe un carré de côté " + M("(x - " + a + ")") + " cm le long d'un des petits côtés (" + M("x > " + a) + "). Il reste un rectangle. Écris son aire sous la forme d'un produit de deux facteurs, chacun réduit."
        : "Un rectangle de " + M("(x - " + a + ")") + " cm sur " + M("(" + B + ")") + " cm et un carré de côté " + M("(x - " + a + ")") + " cm sont accolés le long d'un côté de " + M("(x - " + a + ")") + " cm (" + M("x > " + a) + ") : ils forment un grand rectangle. Écris son aire sous la forme d'un produit de deux facteurs, chacun réduit.";
      return Qx(q, plain(L),
        "Aire : " + E + ". Le facteur commun est " + M("(x - " + a + ")") + " : " + M("(x - " + a + ")[(" + B + ") " + (s ? "-" : "+") + " (x - " + a + ")] = (x - " + a + ")(" + tex(G) + ")") + " (cm²) : les dimensions du rectangle " + (s ? "qui reste" : "formé") + ".",
        { form: "product", minFactors: 2, canon: "(x-" + a + ")(" + plain(G) + ")", ctx: "commun-par", guide: [GX("Plan : écris l'aire " + (s ? "qui reste (rectangle moins carré)" : "totale (rectangle plus carré)") + ", sans développer :", "(x-" + a + ")*(" + plain(lin(b, c)) + ")" + (s ? "-" : "+") + "(x-" + a + ")^2", E + "."),
          GX("Quel est le facteur commun aux deux termes ?", F, M("x - " + a) + " : " + M("(x - " + a + ")^2 = (x - " + a + ")(x - " + a + ")") + "."),
          GX("Écris ce qui reste dans le crochet, réduit : " + M("(" + B + ") " + (s ? "-" : "+") + " (x - " + a + ")") + " = ?", G, M(tex(G)) + ".", "reduced"),
          GX("L'aire sous forme de produit :", plain(L), M("(x - " + a + ")(" + tex(G) + ")") + ".", "product")],
          traps: [TX(plain(mulP(F, s ? lin(b - 1, c - a) : lin(b + 1, c + a))), s ? "Tu as retiré le carré sans changer le signe de " + M("-" + a) + " : " + M("-(x - " + a + ") = -x + " + a) + "." : "Tu as changé le signe de " + M("-" + a) + " en recopiant le carré : " + M("+(x - " + a + ") = x - " + a) + "."),
            TX(plain(mulP(F, lin(b, c))), "Tu as gardé les dimensions du rectangle de départ : " + (s ? "le carré retiré" : "le carré ajouté") + " change l'autre dimension.")] }); };
    // ---------- idrem N3 : deux identités à réduire, énoncé (agrandissement d'un carré) ----------
    const idSomme = () => { const a = R.int(2, 7), b = R.int(2, 7); if (a === b) return null; const L = addP(mulP(lin(1, a), lin(1, a)), mulP(lin(1, -b), lin(1, b)), [[-2, { x: 2 }]]);
      return Qx("Développe et réduis : " + M("(x + " + a + ")^2 + (x - " + b + ")(x + " + b + ") - 2x^2") + ".", L,
        M("x^2 + " + 2 * a + "x + " + a * a + " + x^2 - " + b * b + " - 2x^2 = " + tex(L)) + ".",
        { ...red, ctx: "somme3", guide: [GX("Développe " + M("(x + " + a + ")^2") + " :", mulP(lin(1, a), lin(1, a)), M(tex(mulP(lin(1, a), lin(1, a)))) + ".", "reduced"),
          GX("Développe " + M("(x - " + b + ")(x + " + b + ")") + " :", mulP(lin(1, -b), lin(1, b)), M("x^2 - " + b * b) + ".", "reduced"), GX("Additionne, retire " + M("2x^2") + " et réduis :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(addP(L, [[-2 * a, { x: 1 }]]), M("(x + " + a + ")^2") + " a un double produit : " + M("2 \\cdot x \\cdot " + a + " = " + 2 * a + "x") + "."), TX(addP(L, [[2 * b * b, {}]]), M("(x - " + b + ")(x + " + b + ") = x^2 - " + b * b) + " : le carré de " + b + " est soustrait.")] }); };
    const idAgrandi = () => { const a = R.int(2, 9), L = norm([[2 * a, { x: 1 }], [a * a, {}]]);
      return Qx("On allonge de " + M(a) + " cm chaque côté d'un carré de côté " + M("x") + " cm. De combien son aire augmente-t-elle ? Écris l'expression réduite (en cm²).", L,
        "Nouvelle aire : " + M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + ". Augmentation : " + M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 = " + tex(L)) + " (cm²).",
        { ...red, ctx: "agrandi", guide: [GX("Nouvelle aire (expression) :", "(x+" + a + ")^2", M("(x + " + a + ")^2") + "."), GX("Développe-la :", mulP(lin(1, a), lin(1, a)), M(tex(mulP(lin(1, a), lin(1, a)))) + ".", "reduced"),
          GX("Retire l'ancienne aire " + M("x^2") + " :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(String(a * a), "Ce n'est que le petit carré du coin : il manque les bandes le long des côtés."), TX(norm([[a, { x: 1 }], [a * a, {}]]), "Tu as compté une seule bande : regarde le long de chaque côté du carré."), TX(norm([[1, { x: 2 }], [2 * a, { x: 1 }], [a * a, {}]]), "C'est la nouvelle aire ; on demande de combien elle augmente.")] }); };
    add11("idrem", 1, [old("idrem", 1, ["plus"]), old("idrem", 1, ["moins"]), old("idrem", 1, ["diff"]), old("idrem", 1, ["v27-idrem-trou"])]);
    // ---------- demoalg : N1 = compléter une preuve à un pas ; N3 = programme à traduire, plus grand diviseur ----------
    const progConsec = () => { const k = pk([1, 3, 5]), e = k === 1 ? "n+1" : "n+" + (k + 1) / 2, aj = (k + 1) / 2;
      return Qx("Programme : « Choisis un entier " + M("n") + ". Calcule le carré de l'entier qui le suit, soustrais le carré de " + M("n") + ", ajoute " + M(k) + ", puis divise par 2. » Écris le résultat en fonction de " + M("n") + ", réduit.", e,
        M("\\frac{(n + 1)^2 - n^2 + " + k + "}{2} = \\frac{2n + 1 + " + k + "}{2} = \\frac{2n + " + (k + 1) + "}{2} = " + (aj === 1 ? "n + 1" : "n + " + aj)) + " : le résultat est toujours un entier.",
        { ...red, ctx: "prog-consec", guide: [GX("Développe et réduis " + M("(n + 1)^2 - n^2") + " :", "2*n+1", M("n^2 + 2n + 1 - n^2 = 2n + 1") + ".", "reduced"), GX("Ajoute " + M(k) + " :", "2*n+" + (k + 1), M("2n + " + (k + 1)) + ".", "reduced"), GX("Divise par 2 :", e, M(e.replace("*", "")) + ".", "reduced")],
          traps: [TX("2*n+" + (k + 1), "Il reste à diviser par 2 : chaque terme est divisé."), TX("n+" + (k + 1), "Divise aussi le nombre seul par 2.")] }); };
    const carresConsec = () => { if (R.rand() < 0.5) { const e2 = "n^2+1";
        return Qx("Démontre que la somme des carrés de deux entiers qui encadrent " + M("n") + " (" + M("n - 1") + " et " + M("n + 1") + ") est toujours un nombre pair. Écris-la sous la forme " + M("2 \\cdot (\\ldots)") + " : que vaut la parenthèse ?", e2,
          M("(n - 1)^2 + (n + 1)^2 = n^2 - 2n + 1 + n^2 + 2n + 1 = 2n^2 + 2 = 2(n^2 + 1)") + ". Comme " + M("n^2 + 1") + " est un entier, la somme est paire.",
          { ...red, ctx: "carres-consec", guide: [GX("Développe " + M("(n - 1)^2") + " :", "n^2-2*n+1", M("n^2 - 2n + 1") + ".", "reduced"), GX("Additionne " + M("(n + 1)^2") + " et réduis :", "2*n^2+2", M("2n^2 + 2") + " : les termes en " + M("n") + " s'annulent.", "reduced"), GX("Mets 2 en évidence : la parenthèse ?", e2, M("2(n^2 + 1)") + ".")],
            traps: [TX("2*n^2+2", "Il reste à mettre 2 en évidence."), TX("n^2", "Tu as oublié de diviser le deuxième terme : en mettant 2 en évidence, chaque terme est divisé par 2.")] }); }
      const e = "n^2+n";
      return Qx("Démontre que la somme des carrés de deux entiers consécutifs, diminuée de 1, est toujours un nombre pair. Avec " + M("n") + " et " + M("n + 1") + ", écris-la sous la forme " + M("2 \\cdot (\\ldots)") + " : que vaut la parenthèse ?", e,
        M("n^2 + (n + 1)^2 - 1 = n^2 + n^2 + 2n + 1 - 1 = 2n^2 + 2n = 2(n^2 + n)") + ". Comme " + M("n^2 + n") + " est un entier, le nombre est pair.",
        { ...red, ctx: "carres-consec", guide: [GX("Écris la somme diminuée de 1, avec " + M("n") + " :", "n^2+(n+1)^2-1", M("n^2 + (n + 1)^2 - 1") + "."), GX("Développe et réduis :", "2*n^2+2*n", M("2n^2 + 2n") + ".", "reduced"), GX("Mets 2 en évidence : la parenthèse ?", e, M("2(n^2 + n)") + ".")],
          traps: [TX("2*n^2+2*n", "Il reste à mettre 2 en évidence."), TX("n^2+1", M("(n + 1)^2 = n^2 + 2n + 1") + " : n'oublie pas le double produit.")] }); };
    add11("demoalg", 3, [old("demoalg", 3, ["prog-carres"]), old("demoalg", 2, ["diff-carres-a"]), progConsec, carresConsec]);
    /* ===================== 11.12 (/contenu, passage « N1 mâché ») =====================
       Grille tools/grille_difficulte.md complétée par l'enseignant le 11.12 (règle du N1 « données mâchées », type « calcul
       littéral », décisions structurelles) : N1 = méthode dite, expression courte, coefficients entiers positifs, une seule
       règle, de tête ; N2 = deux règles, signes, fractions, petit contexte ; N3 = écrire l'expression à partir d'un texte,
       problème inverse, plusieurs étapes, réponse construite (jamais de choix multiple). En 11e seulement (add11).
       Rapport : tools/archive/contenu_n1mache_11-12.md. */
    // ---------- valnum : N1 valeurs positives (une substitution) ; N3 valeur inconnue à retrouver ----------
    const valPoly = () => { const a = R.int(2, 4), b = R.int(2, 6), x = R.int(2, 5), v = a * x * x + b * x;
      return Qn("Calcule " + M(a + "x^2 + " + b + "x") + " pour " + M("x = " + x) + ".", v, M(a + " \\cdot " + x + "^2 + " + b + " \\cdot " + x + " = " + a * x * x + " + " + b * x + " = " + v) + ".",
        { ctx: "pos-poly", guide: [GS("Remplace " + M("x") + " par " + x + " (le carré d'abord) : " + M(a + " \\cdot " + x * x + " + " + b + " \\cdot " + x) + " = ?", v, M(a * x * x + " + " + b * x + " = " + v) + ".")],
          traps: [{ v: (a * x) ** 2 + b * x, m: "Seul " + M("x") + " est au carré : " + M(a + " \\cdot " + x + "^2 = " + a + " \\cdot " + x * x) + "." }, { v: 2 * a * x + b * x, m: M(x + "^2 = " + x + " \\cdot " + x) + ", pas " + M("2 \\cdot " + x) + "." }] }); };
    const valDeux = () => { const a = R.int(2, 6), b = R.int(2, 9), k = R.int(2, 5), v = a * a + k * b;
      return Qn("Calcule " + M("a^2 + " + k + "b") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M(a + "^2 + " + k + " \\cdot " + b + " = " + a * a + " + " + k * b + " = " + v) + ".",
        { ctx: "pos-deux", guide: [GS("Remplace " + M("a") + " et " + M("b") + " : " + M(a + "^2 + " + k + " \\cdot " + b) + " = ?", v, M(a * a + " + " + k * b + " = " + v) + ".")],
          traps: [{ v: 2 * a + k * b, m: M(a + "^2 = " + a + " \\cdot " + a) + ", pas " + M("2 \\cdot " + a) + "." }, { v: a * a + k + b, m: M(k + "b") + " veut dire " + M(k + " \\cdot b") + "." }] }); };
    const valParen = () => { const k = R.int(2, 5), m = R.int(2, 4), x = R.int(3, 6), c = R.int(1, m * x - 1), v = k * (m * x - c);
      return Qn("Calcule " + M(k + "(" + m + "x - " + c + ")") + " pour " + M("x = " + x) + ".", v, M(k + "(" + m + " \\cdot " + x + " - " + c + ") = " + k + " \\cdot " + (m * x - c) + " = " + v) + ".",
        { ctx: "pos-paren", guide: [GS("La parenthèse d'abord : " + M(m + " \\cdot " + x + " - " + c) + " = ?", m * x - c, M(m * x - c) + "."), GS("Multiplie par " + k + " :", v, M(v) + ".")],
          traps: [{ v: k * m * x - c, m: "Le " + k + " multiplie toute la parenthèse, donc aussi le " + c + "." }] }); };
    const valCarre = () => { const x = R.int(2, 6), c = R.int(2, 5), v = (x + c) ** 2; if (x === c) return null;
      return Qn("Calcule " + M("(x + " + c + ")^2") + " pour " + M("x = " + x) + ".", v, M("(" + x + " + " + c + ")^2 = " + (x + c) + "^2 = " + v) + ".",
        { ctx: "pos-carre", guide: [GS("La parenthèse d'abord : " + M(x + " + " + c) + " = ?", x + c, M(x + c) + "."), GS("Élève au carré :", v, M((x + c) + "^2 = " + v) + ".")],
          traps: [{ v: x * x + c * c, m: "On calcule la parenthèse, puis on élève au carré : " + M("(" + x + " + " + c + ")^2 \\neq " + x + "^2 + " + c + "^2") + "." }, { v: 2 * (x + c), m: "Tu as multiplié par 2 : au carré, on multiplie le nombre par lui-même." }] }); };
    const pn = (v) => (v < 0 ? "(" + v + ")" : String(v)); /* 17.12 : nombre entre parenthèses seulement s'il est négatif */
    const valK = () => { const a = R.int(2, 4), b = R.int(2, 7), x = pk([2, 3, -2]), k = nz(-9, 9), s = a * x * x - b * x, V = s + k, px = x < 0 ? "(" + x + ")" : String(x);
      return Qn("L'expression " + M(a + "x^2 - " + b + "x + k") + " vaut " + M(V) + " pour " + M("x = " + x) + " (" + M("k") + " est un nombre). Trouve " + M("k") + ".", k,
        "Pour " + M("x = " + x) + " : " + M(a + " \\cdot " + px + "^2 - " + b + " \\cdot " + px + " = " + s) + ", donc " + M(s + " + k = " + V) + " et " + M("k = " + V + " - " + pn(s) + " = " + k) + ".",
        { ctx: "trouve-k", guide: [GS("Que vaut " + M(a + "x^2 - " + b + "x") + " pour " + M("x = " + x) + " ?", s, M(a + " \\cdot " + x * x + " - " + pn(b * x) + " = " + s) + "."), GS("Il manque " + M("k") + " pour arriver à " + M(V) + " : " + M("k") + " = ?", k, M(V + " - " + pn(s) + " = " + k) + ".")] /* 17.12 (lecture critique 11e ch. 5, n° 6) : parenthèses seulement autour d'un nombre négatif (« 4 · 9 − (21) ») */,
          traps: [{ v: V + s, m: "On cherche ce qu'il faut ajouter à " + M(s) + " pour obtenir " + M(V) + " : on soustrait." }, { v: V - (a * x * x + b * x), m: "Tu t'es trompé de signe sur le terme en " + M("x") + " : remplace " + M("x") + " avec son signe, entre parenthèses." }] }); };
    const valImages = () => { const a = R.int(2, 6), b = nz(-8, 8), x1 = 1, x2 = pk([3, 4]), P = a * x1 + b, Q = a * x2 + b, X = pk([10, 20]), v = a * X + b;
      return Qn("Une expression de la forme " + M("ax + b") + " vaut " + M(P) + " pour " + M("x = " + x1) + " et " + M(Q) + " pour " + M("x = " + x2) + ". Que vaut-elle pour " + M("x = " + X) + " ?", v,
        "Quand " + M("x") + " augmente de " + (x2 - x1) + ", l'expression augmente de " + M(Q + " - " + pn(P) + " = " + (Q - P)) + ", donc " + M("a = " + (Q - P) + " : " + (x2 - x1) + " = " + a) + " ; puis " + M("b = " + P + " - " + a + " = " + b) + ". Pour " + M("x = " + X) + " : " + M(a + " \\cdot " + X + (b < 0 ? " - " + -b : " + " + b) + " = " + v) + ".",
        { ctx: "deux-images", guide: [GS("Plan : trouver d'abord " + M("a") + ". Quand " + M("x") + " passe de " + x1 + " à " + x2 + ", de combien l'expression augmente-t-elle ?", Q - P, M(Q - P) + "."), GS("Donc " + M("a") + " = ?", a, M((Q - P) + " : " + (x2 - x1) + " = " + a) + "."), GS("Et " + M("b") + " (avec " + M("x = 1") + ") ?", b, M(P + " - " + a + " = " + b) + "."), GS("Valeur pour " + M("x = " + X) + " ?", v, M(v) + ".")],
          traps: [{ v: P * X, m: "L'expression n'est pas proportionnelle à " + M("x") + " (il y a le nombre " + M("b") + ") : trouve " + M("a") + " et " + M("b") + "." }, { v: (Q - P) * X + b, m: M(Q - P) + " est l'augmentation pour " + (x2 - x1) + " unités : divise par " + (x2 - x1) + " pour trouver " + M("a") + "." }] }); };
    add11("valnum", 1, [valPoly, valDeux, valParen, valCarre]);
    add11("valnum", 2, [old("valnum", 1, ["poly"]), old("valnum", 1, ["lin"]), old("valnum", 2, ["dec"]), old("valnum", 2, ["deux"]), old("valnum", 3, ["cube"]), old("valnum", 3, ["frac"]), old("valnum", 3, ["carre"]) /* 15.12 : calculs plus longs, au N2 */]);
    /* valnum N3 : voir plus bas (15.12, valFrein, valTrapeze) */
    // ---------- reduire : N1 coefficients positifs (termes semblables seulement) ; N3 problème inverse, périmètre à écrire ----------
    const redPos = (kind) => () => { const a = R.int(2, 7), b = R.int(2, 9), c = R.int(2, 7), d = R.int(2, 9);
      const K = { lin: [["x", ""], "x", ""], ab: [["a", "b"], "a", "b"], x2: [["x^2", "x"], "x^2", "x"], xy: [["xy", "x"], "xy", "x"] }[kind], [u, w] = K[0];
      const L = norm([[a + c, kind === "x2" ? { x: 2 } : kind === "xy" ? { x: 1, y: 1 } : kind === "ab" ? { a: 1 } : { x: 1 }], [b + d, kind === "lin" ? {} : kind === "ab" ? { b: 1 } : { x: 1 }]]);
      const disp = raw([[a, u], [b, w], [c, u], [d, w]]);
      return Qx((kind === "x2" ? "Réduis et ordonne : " : "Réduis : ") + M(disp) + ".", L, M(disp + " = " + tex(L)) + " : on additionne les termes semblables.",
        { ...red, ctx: "pos-" + kind, guide: [GX("Additionne les termes en " + M(u) + " :", X1(a + c, L[0][1]), M(a + u + " + " + c + u + " = " + (a + c) + u) + ".", "reduced"), GX("Puis les termes " + (w ? "en " + M(w) : "sans lettre") + ", et écris le tout :", L, M(tex(L)) + ".", "reduced")],
          traps: kind === "lin" ? [TX((a + b + c + d) + "*x", "On n'additionne que des termes semblables : les termes en " + M("x") + " ensemble, les nombres ensemble.")] : kind === "x2" ? [TX((a + b + c + d) + "*x^3", M("x^2") + " et " + M("x") + " ne sont pas semblables : on ne les additionne pas.")] : [] }); };
    const redTrou = () => { const a = R.int(2, 5), b = R.int(2, 7), c = R.int(1, 8), d = R.int(a + 1, 9), e = nz(-6, 6), f = R.int(2, 9), A = norm([[a, { x: 2 }], [-b, { x: 1 }], [c, {}]]), B = norm([[d, { x: 2 }], [e, { x: 1 }], [-f, {}]]), L = addP(B, neg(A));
      if (L.length < 3) return null;
      return Qx("Quel polynôme faut-il ajouter à " + M(tex(A)) + " pour obtenir " + M(tex(B)) + " ? Écris-le réduit.", L,
        "On cherche " + M("(" + tex(B) + ") - (" + tex(A) + ") = " + tex(L)) + ". Contrôle : " + M("(" + tex(A) + ") + (" + tex(L) + ") = " + tex(B)) + ".",
        { ...red, ctx: "red-trou", guide: [GX("Plan : le polynôme cherché est « ce qu'on veut obtenir − ce qu'on a ». Écris-le avec des parenthèses :", "(" + plain(B) + ")-(" + plain(A) + ")", M("(" + tex(B) + ") - (" + tex(A) + ")") + "."), GX("Supprime les parenthèses et réduis :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(plain(addP(B, A)), "On cherche ce qu'il faut AJOUTER : c'est la différence, pas la somme."), TX(plain(addP(B, [[-a, { x: 2 }], [-b, { x: 1 }], [-c, {}]])), "Le « − » devant la parenthèse change le signe de CHAQUE terme : " + M("-(-" + b + "x) = +" + b + "x") + ".")] }); };
    const redPerim = () => { const a = R.int(2, 5), b = R.int(1, 6), c = R.int(2, 9); if (c === b || 2 * c === 4 * b) return null;
      const l = lin(a, -b), Lg = lin(a + 1, c - b), P = lin(4 * a + 2, 2 * c - 4 * b);
      return Qx("La largeur d'un rectangle mesure " + M("(" + tex(l) + ")") + " cm. Sa longueur dépasse sa largeur de " + M("(x + " + c + ")") + " cm. Exprime son périmètre, réduit.", P,
        "Longueur : " + M("(" + tex(l) + ") + (x + " + c + ") = " + tex(Lg)) + ". Périmètre : " + M("2(" + tex(l) + ") + 2(" + tex(Lg) + ") = " + tex(P)) + " (cm).",
        { ...red, ctx: "red-perim", guide: [GX("Plan : longueur d'abord. Longueur = largeur + " + M("(x + " + c + ")") + ", réduite :", Lg, M(tex(Lg)) + ".", "reduced"), GX("Périmètre = 2 · largeur + 2 · longueur, réduit :", P, M(tex(P)) + ".", "reduced")],
          traps: [TX(plain(addP(l, Lg)), "Ça, c'est un demi-périmètre (une largeur et une longueur) : multiplie par 2."), TX(plain(lin(2 * a + 2, 2 * c - 2 * b)), "La longueur est la largeur PLUS " + M("(x + " + c + ")") + " : ajoute-les avant de doubler.")] }); };
    add11("reduire", 1, [redPos("lin"), redPos("ab"), redPos("x2"), redPos("xy")]);
    add11("reduire", 2, [old("reduire", 1, ["trois"]), old("reduire", 1, ["lin"]), old("reduire", 1, ["ab"]), old("reduire", 2, ["x2"]), old("reduire", 2, ["desordre"]), old("reduire", 2, ["xy"]), old("reduire", 3, ["erreur"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["fractions"]), old("reduire", 3, ["fractions-binomes"]) /* 15.12 : calculs plus longs, au N2 */]);
    /* reduire N3 : voir plus bas (15.12, redPyramide, redIsocele) */
    // ---------- distrib : N1 facteur positif, une règle ; signes et contexte au N2 ; N3 aire d'un cadre, programme ----------
    const distSimple3 = () => { const a = R.int(2, 5), b = R.int(2, 5), c = R.int(2, 7), d = R.int(2, 9), L = norm([[a * b, { x: 2 }], [a * c, { x: 1 }], [a * d, {}]]);
      return Qx("Développe : " + M(a + "(" + b + "x^2 + " + c + "x + " + d + ")") + ".", L, M(a + " \\cdot " + b + "x^2 + " + a + " \\cdot " + c + "x + " + a + " \\cdot " + d + " = " + tex(L)) + " : le facteur multiplie chacun des trois termes.",
        { ...red, ctx: "simple3", guide: [GX(M(a) + " multiplie chacun des trois termes. Écris le résultat :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(plain(norm([[a * b, { x: 2 }], [c, { x: 1 }], [d, {}]])), "Le " + a + " multiplie TOUS les termes de la parenthèse, pas seulement le premier.")] }); };
    const distCadre = () => { const a = R.int(3, 8), b = R.int(2, 6), c = R.int(1, a - 1), L = norm([[1, { x: 2 }], [2 * b + a - c, { x: 1 }], [a * b, {}]]);
      return Qx("Un cadre photo rectangulaire mesure " + M("(2x + " + a + ")") + " cm sur " + M("(x + " + b + ")") + " cm. La photo, au centre, mesure " + M("(x + " + c + ")") + " cm sur " + M("x") + " cm. Exprime l'aire du cadre seul (sans la photo), réduite.", L,
        "Aire totale : " + M("(2x + " + a + ")(x + " + b + ") = 2x^2 + " + (2 * b + a) + "x + " + a * b) + " ; photo : " + M("x(x + " + c + ") = x^2 + " + c + "x") + " ; cadre : " + M("2x^2 + " + (2 * b + a) + "x + " + a * b + " - x^2 - " + c + "x = " + tex(L)) + " (cm²).",
        { ...red, ctx: "aire-cadre", guide: [GX("Plan : aire du grand rectangle − aire de la photo. Aire du grand rectangle, développée :", plain(mulP(lin(2, a), lin(1, b))), M(tex(mulP(lin(2, a), lin(1, b)))) + ".", "reduced"), GX("Aire de la photo, développée :", plain(mulP(X1(1), lin(1, c))), M("x^2 + " + c + "x") + ".", "reduced"), GX("Aire du cadre, réduite :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(plain(addP(mulP(lin(2, a), lin(1, b)), [[-1, { x: 2 }], [c, { x: 1 }]])), "Le « − » devant l'aire de la photo change le signe de ses DEUX termes."), TX(plain(mulP(lin(2, a), lin(1, b))), "C'est l'aire du cadre AVEC la photo : retire l'aire de la photo.")] }); };
    const distProg = () => { const a = R.int(2, 9), b = R.int(2, 9); if (a === b) return null; const L = lin(a - b, -a * b);
      return Qx("Programme de calcul : « Choisis un nombre " + M("x") + ". Ajoute-lui " + a + ". Multiplie le résultat par le nombre de départ diminué de " + b + ". Soustrais le carré du nombre de départ. » Écris le résultat en fonction de " + M("x") + ", réduit.", L,
        M("(x + " + a + ")(x - " + b + ") - x^2 = x^2 - " + b + "x + " + a + "x - " + a * b + " - x^2 = " + tex(L)) + ".",
        { ...red, ctx: "prog-dist", guide: [GX("Plan : traduis le programme en une expression (avec les parenthèses) :", "(x+" + a + ")*(x-" + b + ")-x^2", M("(x + " + a + ")(x - " + b + ") - x^2") + "."), GX("Développe le produit :", plain(mulP(lin(1, a), lin(1, -b))), M(tex(mulP(lin(1, a), lin(1, -b)))) + ".", "reduced"), GX("Retire " + M("x^2") + " et réduis :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(plain(lin(a + b, -a * b)), "Attention au signe : " + M(a + " \\cdot (-" + b + ")") + " et " + M("x \\cdot (-" + b + ") = -" + b + "x") + "."), TX(plain(addP(mulP(lin(1, a), lin(1, -b)))), "Il reste à soustraire le carré du nombre de départ, " + M("x^2") + ".")] }); };
    /* 17.12 (lecture critique 11e ch. 5, n° 5 : le N2 « 8 cm sur (6x + 5) cm » était plus facile que le N1 x(3x − 6)) : en 11e, l'aire
       en contexte a une largeur avec la lettre (kx), comme le N1 « lettre », plus le contexte ; la forme à largeur numérique reste ailleurs. */
    const distAireX = () => { const k = R.int(2, 5), a = R.int(2, 6), b = R.int(2, 9), L = norm([[k * a, { x: 2 }], [k * b, { x: 1 }]]);
      return Qx("Un rectangle mesure " + M(k + "x") + " cm de large et " + M("(" + a + "x + " + b + ")") + " cm de long. Écris son aire (en cm²) sous forme développée.", L,
        "Aire = largeur · longueur : " + M(k + "x(" + a + "x + " + b + ") = " + k + "x \\cdot " + a + "x + " + k + "x \\cdot " + b + " = " + tex(L)) + " (cm²).",
        { form: "expanded", ctx: "aire-kx", guide: [GX("Plan : aire = largeur · longueur. Écris-la avec les parenthèses, sans développer :", k + "*x*(" + a + "*x+" + b + ")", M(k + "x(" + a + "x + " + b + ")") + "."),
          GX("Développe : " + M(k + "x") + " multiplie chacun des deux termes :", L, M(k + "x \\cdot " + a + "x = " + k * a + "x^2") + " et " + M(k + "x \\cdot " + b + " = " + k * b + "x") + " : " + M(tex(L)) + ".", "expanded")],
          traps: [TX(plain(norm([[k * a, { x: 2 }], [b, {}]])), "Tu n'as multiplié que le premier terme : " + M(k + "x") + " multiplie aussi " + M(b) + "."), TX(plain(norm([[k * a, { x: 1 }], [k * b, { x: 1 }]])), "Tu as oublié que " + M("x \\cdot x = x^2") + "."), TX("2*(" + k + "*x+" + a + "*x+" + b + ")", "Ça, c'est le périmètre. L'aire est largeur · longueur.")] }); };
    add11("distrib", 1, [old("distrib", 1, ["simple"]), old("distrib", 1, ["lettre"]), old("distrib", 1, ["double1"]), distSimple3]);
    /* 15.12 (lecture du 14.12, n° 2) : « −(2x + 8) » (v27-dist-moins) était plus facile que le N1 : retiré de distrib en 11e (déjà au N1 de parenth, « opposé d'une somme ») */
    add11("distrib", 2, [old("distrib", 1, ["negatif"]), distAireX, old("distrib", 2, ["double"]), old("distrib", 2, ["trinome"]), old("distrib", 2, ["erreur"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["degre3"]) /* 15.12 : calculs plus longs, au N2 */]);
    /* distrib N3 : voir plus bas (15.12, distAllees, distBoite) */
    if (typeof TECH !== "undefined" && TECH.distrib) { TECH.distrib[0][1].push("simple3", "aire-kx"); TECH.distrib[2][1].push("aire-cadre", "prog-dist"); }
    // ---------- litelab : N1 phrase courte ou figure cotée (question en une ligne) ; contextes au N2 ; N3 modéliser puis réduire ----------
    const litAireFig = () => { const k = R.int(2, 9), e = "x*(x+" + k + ")";
      return Qx("Écris l'aire de ce rectangle.", e, M("A = x(x + " + k + ")") + " (ou, développé, " + M("x^2 + " + k + "x") + ").",
        { ctx: "aire-fig", fig: FIG.rectFig(9, 5, "x + " + k, "x"), guide: [GX("Aire = longueur · largeur (mets la longueur entre parenthèses) :", e, M("x(x + " + k + ")") + ".")],
          traps: [TX("4*x+" + 2 * k, "Ça, c'est le périmètre. L'aire est le produit longueur · largeur."), TX("x*x+" + k, "Tu as oublié les parenthèses : c'est toute la longueur qu'on multiplie par " + M("x") + ".")] }); };
    const litBordure = () => { const a = R.int(2, 6), b = pk([1, 2]), L = lin(4 * b, 2 * a * b + 4 * b * b);
      return Qx("Un bassin rectangulaire mesure " + M("x") + " m sur " + M("(x + " + a + ")") + " m. Il est entouré d'une allée de " + b + " m de large. Exprime l'aire de l'allée (en m²), réduite.", L,
        "Avec l'allée, le rectangle mesure " + M("(x + " + 2 * b + ")") + " m sur " + M("(x + " + (a + 2 * b) + ")") + " m. Aire de l'allée : " + M("(x + " + 2 * b + ")(x + " + (a + 2 * b) + ") - x(x + " + a + ") = " + tex(mulP(lin(1, 2 * b), lin(1, a + 2 * b))) + " - x^2 - " + a + "x = " + tex(L)) + " (m²).",
        { ...red, ctx: "bordure", guide: [GX("Plan : grand rectangle (bassin + allée) − bassin. Longueur du grand rectangle (l'allée est des DEUX côtés) :", "x+" + (a + 2 * b), M("x + " + a + " + 2 \\cdot " + b + " = x + " + (a + 2 * b)) + "."),
          GX("Aire du grand rectangle, développée :", plain(mulP(lin(1, 2 * b), lin(1, a + 2 * b))), M(tex(mulP(lin(1, 2 * b), lin(1, a + 2 * b)))) + ".", "reduced"), GX("Retire l'aire du bassin et réduis :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(plain(lin(2 * b, a * b + b * b)), "L'allée fait le tour : elle ajoute " + 2 * b + " m à chaque dimension (" + b + " m de chaque côté)."), TX(plain(mulP(lin(1, 2 * b), lin(1, a + 2 * b))), "C'est l'aire du bassin AVEC l'allée : retire l'aire du bassin.")] }); };
    const litConsec = () => { const suit = R.rand() < 0.5, L = suit ? lin(3, 2, "n") : lin(-3, 2, "n"), e = suit ? "(n+1)*(n+2)-n^2" : "(n-1)*(n-2)-n^2";
      return Qx("Soit " + M("n") + " un nombre entier. Écris, sous forme réduite, la différence entre le produit des deux nombres entiers qui " + (suit ? "suivent" : "précèdent") + " " + M("n") + " et le carré de " + M("n") + ".", L,
        M((suit ? "\\((n + 1)(n + 2)\\)" : "(n - 1)(n - 2)") + " - n^2 = " + (suit ? "n^2 + 3n + 2" : "n^2 - 3n + 2") + " - n^2 = " + tex(L)) + ". Contrôle avec " + M("n = 5") + " : " + (suit ? "6 · 7 − 25 = 17" : "4 · 3 − 25 = −13") + ".",
        { ...red, ctx: "consec-prod", guide: [GX("Plan : écris d'abord les deux entiers qui " + (suit ? "suivent" : "précèdent") + " " + M("n") + ", puis l'expression complète :", e, M(e.replace(/\*/g, "").replace("^2", "^2")) + "."), GX("Développe le produit " + M(suit ? "\\((n + 1)(n + 2)\\)" : "(n - 1)(n - 2)") + " :", suit ? "n^2+3*n+2" : "n^2-3*n+2", M(suit ? "n^2 + 3n + 2" : "n^2 - 3n + 2") + ".", "reduced"), GX("Soustrais " + M("n^2") + " et réduis :", L, M(tex(L)) + ".", "reduced")], /* 15.12 (lecture n° 7) : le produit a son étape */
          traps: [TX(suit ? "n^2+3*n+2" : "n^2-3*n+2", "Il reste à soustraire le carré de " + M("n") + "."), TX(suit ? "2*n+2" : "-2*n+2", "Développe " + M(suit ? "\\((n + 1)(n + 2)\\)" : "(n - 1)(n - 2)") + " : quatre produits (double distributivité), chacun avec son signe.") /* 15.12 (lecture du 14.12, n° 3) : le message donnait la réponse */] }); };
    add11("litelab", 1, [old("litelab", 1, ["phrase"]), old("litelab", 1, ["phrase-somme"]), old("litelab", 1, ["carre"]), litAireFig]);
    add11("litelab", 2, [old("litelab", 2, ["aire"]), old("litelab", 2, ["perim"]), old("litelab", 2, ["entiers"]), old("litelab", 3, ["age"]), old("litelab", 3, ["prix"]), old("litelab", 3, ["decoupe"])]);
    add11("litelab", 3, [old("litelab", 3, ["magie"]), old("litelab", 3, ["taxi"]), litBordure, litConsec]);
    // ---------- parenth N1 : supprimer une parenthèse précédée de « − », sans réduire (une seule règle) ----------
    const parSans = () => { const b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 9), a = R.int(2, 9), s1 = R.rand() < 0.5, e = a + "*a-(" + b + "*b" + (s1 ? "-" : "+") + c + "*c+" + d + ")";
      return Qx("Supprime les parenthèses (sans réduire) : " + M(a + "a - (" + b + "b " + (s1 ? "-" : "+") + " " + c + "c + " + d + ")") + ".", e,
        M(a + "a - " + b + "b " + (s1 ? "+" : "-") + " " + c + "c - " + d) + " : le « − » devant la parenthèse change le signe de chaque terme.",
        { ctx: "moins-sans", guide: [GX("Change le signe de CHAQUE terme de la parenthèse et écris le résultat :", e, M(a + "a - " + b + "b " + (s1 ? "+" : "-") + " " + c + "c - " + d) + ".")],
          traps: [TX(a + "*a-" + b + "*b" + (s1 ? "-" : "+") + c + "*c+" + d, "Le « − » change le signe de TOUS les termes de la parenthèse, pas seulement du premier.")] }); };
    add11("parenth", 1, [old("parenth", 1, ["moins"]), old("parenth", 1, ["moins2"]), old("parenth", 2, ["oppose"]), parSans]);
    // ---------- idrem : le calcul mental (59²) au N2 (méthode dite, deux étapes) ----------
    add11("idrem", 2, [old("idrem", 2, ["coef"]), old("idrem", 2, ["deuxlettres"]), old("idrem", 2, ["diff2"]), old("idrem", 2, ["erreur"]), old("idrem", 1, ["v27-idrem-carre"]), old("idrem", 3, ["completer"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["racines"]), old("idrem", 3, ["diffcarres"]), idSomme /* 15.12 : calculs plus longs, au N2 */]);
    /* idrem N3 : voir plus bas (15.12, idAgrandi, idAgrandiInv, idAstuce, idCarreRect) */
    // ---------- factor N1 : la méthode est dite dans la consigne ; « trouve l'erreur » du trinôme au N2 ----------
    const dit = (f, txt) => () => { const q = f(); if (q && typeof q.q === "string") q.q = q.q.replace(/^Factorise[^:]*:\s*/, txt + " : "); return q; };
    add11("factor", 1, [dit(old("factor", 1, ["nombre"]), "Factorise en mettant le facteur commun en évidence"), dit(old("factor", 1, ["lettre"]), "Factorise en mettant le plus grand facteur commun en évidence"),
      dit(old("factor", 1, ["diffcarres"]), "Factorise avec l'identité " + M("a^2 - b^2 = (a - b)(a + b)")), dit(old("factor", 1, ["carre"]), "Factorise ce carré parfait (de la forme " + M("(a + b)^2") + " ou " + M("(a - b)^2") + ")")]);
    add11("factor", 2, [old("factor", 2, ["parenthese"]), old("factor", 2, ["trinome-pos", "trinome"]) /* 12.12 (tri) : trinome-pos reste au N2 (tests/ref_co : trinôme à petits nombres positifs au N2, jamais au N1) */, old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["erreur-mise"]), old("factor", 1, ["erreur-id"]),
      old("factor", 1, ["maximal1"]), old("factor", 3, ["trinome-complete"]), old("factor", 2, ["methode"]), old("factor", 2, ["lettre2", "carre2"]), old("factor", 3, ["erreur"]), old("factor", 3, ["binome-identite"]) /* 15.12 */]);
    /* 13.12 (/contenu, vrais N3 de 11e, MUST 3 : factor n'en avait aucun) : la factorisation au service d'un problème — écrire
       l'expression à partir d'un texte, problème inverse (aire → dimension), preuve par factorisation. Sans QCM, sans figure. */
    const facAireL = () => { let b, c; do { b = R.int(3, 9); c = R.int(1, b - 1); } while ((b - c) % 2 === 0); const F1 = lin(2, b - c), F2 = lin(2, b + c), e = "(" + plain(F1) + ")*(" + plain(F2) + ")";
      return Qx("Dans un carré de côté " + M("(2x + " + b + ")") + " cm, on découpe un carré de " + M(c) + " cm de côté dans un coin. Écris l'aire de la figure restante sous la forme d'un produit de deux facteurs du premier degré.", e,
        "Aire restante : " + M("(2x + " + b + ")^2 - " + c + "^2") + ", une différence de deux carrés : " + M("(2x + " + b + " - " + c + ")(2x + " + b + " + " + c + ") = (" + tex(F1) + ")(" + tex(F2) + ")") + " (cm²).",
        { form: "product", minFactors: 2, canon: e, ctx: "aire-l", guide: [GX("Plan : aire du grand carré moins aire du petit, puis factoriser. Écris l'aire restante (sans développer) :", "(2*x+" + b + ")^2-" + c * c, M("(2x + " + b + ")^2 - " + c * c) + "."),
          GS("C'est " + M("A^2 - B^2") + " avec " + M("A = 2x + " + b) + " : que vaut " + M("B") + " ?", c, M(c * c + " = " + c + "^2") + ", donc " + M("B = " + c) + "."), GX("La forme factorisée (facteurs réduits) :", e, M("(" + tex(F1) + ")(" + tex(F2) + ")") + ".", "product")],
          traps: [TX("(2*x+" + b + "-" + c * c + ")*(2*x+" + b + "+" + c * c + ")", M(c * c) + " est le carré de " + M(c) + " : dans " + M("A^2 - B^2") + ", " + M("B = " + c) + "."), TX("(2*x+" + (b - c) + ")^2", M("A^2 - B^2 = (A - B)(A + B)") + " : les deux facteurs sont différents.")] }); };
    const facRectPer = () => { let p, q; do { p = R.int(1, 6); q = R.int(1, 7); } while (p === q); const k = pk([1, 2, 3]), A = mulP(mulP([[k, {}]], lin(1, p)), lin(1, q)), P = lin(2 + 2 * k, 2 * p + 2 * k * q), Lg = mulP([[k, {}]], lin(1, q));
      return Qx("Un rectangle a pour aire " + M(tex(A)) + " (en cm²) et pour largeur " + M("(x + " + p + ")") + " cm. Exprime son périmètre en fonction de " + M("x") + ", réduit.", P,
        "On factorise l'aire" + (k > 1 ? " (" + M(k) + " en évidence, puis le trinôme)" : "") + " : " + M(tex(A) + " = " + (k > 1 ? k : "") + "(x + " + p + ")(x + " + q + ")") + ". La longueur est donc " + M(tex(Lg)) + " cm. Périmètre : " + M("2(x + " + p + ") + 2(" + tex(Lg) + ") = " + tex(P)) + " (cm).",
        { ...red, ctx: "rect-perimetre", guide: [GX("Plan : factoriser l'aire pour faire apparaître la largeur ; l'autre facteur est la longueur. Factorise l'aire :", k + "*(x+" + p + ")*(x+" + q + ")", M((k > 1 ? k : "") + "(x + " + p + ")(x + " + q + ")") + ".", "product"),
          GX("Longueur du rectangle (en cm) ?", Lg, M(tex(Lg)) + " cm.", "reduced"), GX("Périmètre, réduit :", P, M("2(x + " + p + ") + 2(" + tex(Lg) + ") = " + tex(P)) + ".", "reduced")],
          traps: [TX(lin(4, 2 * p + 2 * q), k > 1 ? "Le facteur " + M(k) + " fait partie de la longueur : " + M(tex(Lg)) + "." : "Vérifie la factorisation en développant."), TX(lin(1 + k, p + k * q), "Le périmètre compte chaque côté deux fois : 2 · (largeur + longueur)."), TX(lin(1, q), "C'est l'autre facteur ; on demande le périmètre.")] }); };
    const facPreuve = () => { let a, b; do { a = R.int(2, 9); b = R.int(1, 9); } while (a === b || (a - b) % 2); const m = 2 * (a + b), h = (a - b) / 2, F = lin(1, h, "n");
      return Qx("Montre que " + M("(n + " + a + ")^2 - (n - " + b + ")^2") + " est un multiple de " + M(m) + " pour tout entier " + M("n") + " : écris cette expression sous la forme " + M(m + " \\cdot (\\ldots)") + ". Que mets-tu dans la parenthèse ?", F,
        M("A^2 - B^2 = (A - B)(A + B)") + " : " + M("[(n + " + a + ") - (n - " + b + ")][(n + " + a + ") + (n - " + b + ")] = " + (a + b) + "(2n " + (a - b < 0 ? "- " + (b - a) : "+ " + (a - b)) + ") = " + m + "(" + tex(F) + ")") + ". Pour tout entier " + M("n") + ", " + M(tex(F)) + " est un entier : c'est un multiple de " + M(m) + ".",
        { ...red, ctx: "preuve-multiple", guide: [GS("Plan : c'est une différence de deux carrés. Premier facteur, " + M("(n + " + a + ") - (n - " + b + ")") + " = ?", a + b, M(a + b) + " (les " + M("n") + " s'éliminent ; attention au « − » devant la parenthèse)."),
          GX("Second facteur, " + M("(n + " + a + ") + (n - " + b + ")") + " réduit ?", lin(2, a - b, "n"), M(tex(lin(2, a - b, "n"))) + ".", "reduced"), GX("Mets " + M(2) + " en évidence dans le second facteur : " + M(m + " \\cdot (\\ldots)") + ", la parenthèse ?", F, M(tex(F)) + ".", "reduced")],
          traps: [TX(lin(2, a - b, "n"), "Le facteur " + M(a + b) + " ne suffit pas : mets aussi " + M(2) + " en évidence dans " + M(tex(lin(2, a - b, "n"))) + "."), TX(lin(1, (a + b) / 2, "n"), "Attention au « − » devant " + M("(n - " + b + ")") + " : " + M("-(n - " + b + ") = -n + " + b) + ".")] }); };
    /* 15.12 (lecture du 14.12, n° 2) : binome-identite (une identité, A binôme) au N2 ; « au maximum » (mise en évidence PUIS identité) reste au N3 (grille : choisir et enchaîner seul) */
    add11("factor", 3, [old("factor", 3, ["trinome-max"]), old("factor", 3, ["maximal-carre"]), old("factor", 3, ["cube"]), facPar, facAireL, facRectPer, facPreuve]);
    // ---------- demoalg N1 : compléter une preuve à un pas ; (n + 3)² − n² (identité puis mise en évidence) au N2 ----------
    add11("demoalg", 1, [old("demoalg", 1, ["somme-consecutifs"]), old("demoalg", 1, ["multiples-somme"]), old("demoalg", 1, ["pair-carre"]), old("demoalg", 2, ["impairs-somme"]), /* 12.12 (règle exécutable, tri des cas douteux) */ old("demoalg", 2, ["impairs-trois"]), old("demoalg", 3, ["critere-11"]) /* même structure à trous qu'impairs-somme */]);
    add11("demoalg", 2, [old("demoalg", 1, ["produit-pairs"]), old("demoalg", 1, ["impair-carre", "produit-impairs"]), old("demoalg", 2, ["carre-b", "carre-exemple"]), old("demoalg", 3, ["carre-produit"]),
      old("demoalg", 3, ["prog-constant"]), old("demoalg", 2, ["carres-ecart"])]);
    /* ===================== 15.12 (/contenu 11C05, lecture critique du 14.12, grave n° 2) =====================
       « Ces N3 sont des calculs plus longs, pas des problèmes » : les calculs longs (valnum frac et carre, reduire fractions,
       parenth valeur, distrib difference et degre3, idrem racines, diffcarres et somme3, factor binome-identite) passent au N2 ;
       vrais N3 selon la grille (tools/grille_difficulte.md) : un problème, une 1re étape du pas à pas = le plan, sans QCM,
       sans figure. Contextes repris du dossier de l'enseignant (freinage d = (v/10)², trapèze, pyramide de nombres, boîte). */
    // ---------- valnum N3 : formule à retourner (problème inverse) ----------
    const valFrein = () => { const v = 10 * R.int(4, 12), d = (v / 10) ** 2;
      if (R.rand() < 0.5) return Qn("Sur route sèche, la distance de freinage d'une voiture vaut environ " + M("d = \\left(\\frac{v}{10}\\right)^2") + " (" + M("d") + " en m, " + M("v") + " en km/h). Après un freinage, on mesure une distance de " + M(d) + " m. À quelle vitesse (en km/h) la voiture roulait-elle ?", v,
        M("\\left(\\frac{v}{10}\\right)^2 = " + d) + ", donc " + M("\\frac{v}{10} = " + v / 10) + " (une vitesse est positive) et " + M("v = " + v) + " km/h. Contrôle : " + M("(" + v + " \\div 10)^2 = " + d) + ".",
        { ctx: "frein-inverse", guide: [GS("Plan : on connaît " + M("d") + ", on remonte la formule. Quel nombre positif, élevé au carré, donne " + M(d) + " ?", v / 10, M((v / 10) + "^2 = " + d) + ", donc " + M("\\frac{v}{10} = " + v / 10) + "."), GS("Donc " + M("v") + " = ? (km/h)", v, M(v / 10 + " \\cdot 10 = " + v) + ".")],
          traps: [{ v: d * 10, m: "On ne multiplie pas " + M(d) + " par 10 : d'abord, quel nombre au carré donne " + M(d) + " ?" }, { v: v / 10, m: "C'est " + M("\\frac{v}{10}") + " : la vitesse est 10 fois plus grande." }, { v: d / 10, m: "La formule élève " + M("\\frac{v}{10}") + " au carré : il faut défaire le carré." }] });
      const k = pk([2, 3]), v1 = 10 * R.int(3, 6), d1 = (v1 / 10) ** 2, d2 = (k * v1 / 10) ** 2;
      return Qn("Sur route sèche, la distance de freinage vaut environ " + M("d = \\left(\\frac{v}{10}\\right)^2") + " (" + M("d") + " en m, " + M("v") + " en km/h). Une voiture roule " + (k === 2 ? "deux" : "trois") + " fois plus vite que l'autre. Par combien sa distance de freinage est-elle multipliée ?", k * k,
        "Avec la vitesse " + M(k + "v") + " : " + M("\\left(\\frac{" + k + "v}{10}\\right)^2 = " + k * k + " \\cdot \\left(\\frac{v}{10}\\right)^2") + ". La distance est multipliée par " + M(k * k) + ". Exemple : " + v1 + " km/h → " + d1 + " m, " + k * v1 + " km/h → " + d2 + " m.",
        { ctx: "frein-facteur", guide: [GS("Plan : essaie avec une vitesse. Distance pour " + M(v1) + " km/h ?", d1, M("(" + v1 + " \\div 10)^2 = " + d1) + " m."), GS("Distance pour " + M(k * v1) + " km/h ?", d2, M("(" + k * v1 + " \\div 10)^2 = " + d2) + " m."), GS("Par combien la distance est-elle multipliée ?", k * k, M(d2 + " \\div " + d1 + " = " + k * k) + " : c'est " + M(k + "^2") + ", pour toutes les vitesses.")],
          traps: [{ v: k, m: "Essaie avec deux vitesses : la distance augmente plus vite que la vitesse, car la vitesse est au carré." }, { v: 2 * k, m: "Le carré de " + k + " n'est pas " + M("2 \\cdot " + k) + "." }] }); };
    const valTrapeze = () => { for (let t = 0; t < 60; t++) { const B = R.int(6, 14), b = R.int(2, B - 2), h = R.int(3, 8), A2 = (B + b) * h; if (A2 % 2) continue; const A = A2 / 2;
        if ([B, h, A].includes(b)) continue;
        return Qn("L'aire d'un trapèze vaut " + M("A = \\frac{(B + b) \\cdot h}{2}") + ", où " + M("B") + " et " + M("b") + " sont les deux bases et " + M("h") + " la hauteur. Un trapèze a une aire de " + M(A) + " cm², une grande base de " + M(B) + " cm et une hauteur de " + M(h) + " cm. Combien mesure sa petite base (en cm) ?", b,
          M("\\frac{(" + B + " + b) \\cdot " + h + "}{2} = " + A) + " : " + M("(" + B + " + b) \\cdot " + h + " = " + A2) + ", " + M(B + " + b = " + (B + b)) + ", " + M("b = " + b) + " cm. Contrôle : " + M("\\frac{" + (B + b) + " \\cdot " + h + "}{2} = " + A) + ".",
          { ctx: "trapeze-inverse", guide: [GS("Plan : on défait les opérations de la formule en partant de la fin. Que vaut " + M("(B + b) \\cdot h") + " ?", A2, M(A + " \\cdot 2 = " + A2) + "."), GS("Que vaut " + M("B + b") + " ?", B + b, M(A2 + " \\div " + h + " = " + (B + b)) + "."), GS("Petite base " + M("b") + " ? (cm)", b, M((B + b) + " - " + B + " = " + b) + " cm.")],
            traps: [{ v: B + b, m: "C'est la somme des deux bases : retire la grande base." }, { v: A / h - B, m: "On a divisé par 2 au lieu de multiplier : la formule DIVISE par 2, donc on remonte en multipliant." }, { v: A - B, m: "Défais les opérations dans l'ordre inverse : d'abord le « ÷ 2 », puis le « · h », puis le « + b »." }] }); } return null; };
    // ---------- reduire N3 : pyramide de nombres, triangle isocèle ----------
    const redPyramide = () => { const a = R.int(1, 9), b = R.int(1, 9), c = R.int(1, 9), p = R.int(2, 3); const L = lin(2 + 2 * p, a - 2 * b + c); if (L.length < 2) return null;
      const M1 = lin(1 + p, a - b), M2 = lin(p + 1, c - b);
      /* 17.12 (lecture critique 11e ch. 5, n° 6 : pyramide décrite sans figure) : figure de la pyramide (cases du milieu vides, sommet « ? ») */
      const box = (x, y, t, hi) => "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"88\" height=\"34\" class=\"" + (hi ? "f-fill2" : "f-shape2") + "\"/><text x=\"" + (x + 44) + "\" y=\"" + (y + 23) + "\" class=\"" + (hi ? "f-accent f-txt" : "f-txt") + "\" text-anchor=\"middle\" font-size=\"15\">" + t + "</text>";
      const fig = "<svg class=\"fig\" viewBox=\"0 0 300 124\" role=\"img\" aria-label=\"pyramide de nombres\" xmlns=\"http://www.w3.org/2000/svg\">" + box(18, 84, "x + " + a) + box(106, 84, p + "x \u2212 " + b) + box(194, 84, "x + " + c) + box(62, 46, "") + box(150, 46, "") + box(106, 8, "?", 1) + "</svg>";
      return Qx("Dans cette pyramide de nombres, chaque case est la somme des deux cases sur lesquelles elle repose. La rangée du bas contient, de gauche à droite, " + M("x + " + a) + ", " + M(p + "x - " + b) + " et " + M("x + " + c) + ". Écris l'expression de la case du sommet, réduite.", L,
        "Rangée du milieu : " + M("(x + " + a + ") + (" + p + "x - " + b + ") = " + tex(M1)) + " et " + M("(" + p + "x - " + b + ") + (x + " + c + ") = " + tex(M2)) + ". Sommet : " + M("(" + tex(M1) + ") + (" + tex(M2) + ") = " + tex(L)) + ". La case du milieu du bas compte deux fois.",
        { ...red, ctx: "pyramide", fig, guide: [GX("Plan : on remplit d'abord la rangée du milieu. Case de gauche, réduite :", M1, M(tex(M1)) + ".", "reduced"), GX("Case de droite, réduite :", M2, M(tex(M2)) + ".", "reduced"), GX("Sommet = somme des deux cases du milieu, réduite :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(lin(2 + p, a - b + c), "Le sommet repose sur la rangée du MILIEU, pas sur celle du bas : la case centrale du bas compte deux fois."), TX(lin(2 + 2 * p, a + 2 * b + c), "Le terme " + M("-" + b) + " garde son signe : " + M("-" + b + " - " + b + " = -" + 2 * b) + ".")] }); };
    const redIsocele = () => { for (let t = 0; t < 60; t++) { const s = R.int(2, 5), r = R.int(2, 9), b = R.int(1, 4), c = R.int(1, 6); if (2 * r - c <= 0 && false) continue;
        const P = lin(2 * s + b, 2 * r - c), base = lin(b, -c), S = lin(s, r); if (P.length < 2 || 2 * r - c === 0) continue;
        return Qx("Le périmètre d'un triangle isocèle mesure " + M("(" + tex(P) + ")") + " cm et sa base " + M("(" + tex(base) + ")") + " cm. Exprime la longueur de chacun des deux autres côtés, réduite.", S,
          "Les deux côtés égaux mesurent ensemble " + M("(" + tex(P) + ") - (" + tex(base) + ") = " + tex(lin(2 * s, 2 * r)) + "") + " ; chacun mesure la moitié : " + M(tex(S)) + " cm.",
          { ...red, ctx: "isocele", guide: [GX("Plan : périmètre − base = les deux côtés égaux ensemble. Écris cette longueur, réduite :", lin(2 * s, 2 * r), M("(" + tex(P) + ") - (" + tex(base) + ") = " + tex(lin(2 * s, 2 * r))) + ".", "reduced"), GX("Un seul de ces côtés, réduit :", S, M(tex(S)) + " cm.", "reduced")],
            traps: [TX(lin(2 * s, 2 * r), "C'est la longueur des DEUX côtés égaux ensemble : partage en deux."), TX(lin(s, r - c), "Le « − » devant la base change aussi le signe de " + M("-" + c) + " : " + M("-(-" + c + ") = +" + c) + "."), TX(lin(s, 2 * r), "Partage TOUTE l'expression en deux : le nombre aussi.")] }); } return null; };
    // ---------- parenth N3 : bénéfice, écart de deux périmètres ----------
    const parBenef = () => { const p = R.int(5, 9), a = R.int(2, 3), f = R.int(15, 40), r = R.int(2, 9), K = p - a - 1, L = lin(K, r - f);
      return Qx("Une classe vend " + M("x") + " gâteaux à " + p + " CHF pièce. Les ingrédients ont coûté " + M("(" + a + "x + " + f + ")") + " CHF et les emballages " + M("(x - " + r + ")") + " CHF (avec un rabais de " + r + " CHF). Exprime le bénéfice de la classe (en CHF), réduit.", L,
        "Bénéfice = recette − dépenses : " + M(p + "x - (" + a + "x + " + f + ") - (x - " + r + ") = " + p + "x - " + a + "x - " + f + " - x + " + r + " = " + tex(L)) + " (CHF).",
        { ...red, ctx: "benefice", guide: [GX("Plan : bénéfice = recette − dépenses. Écris-le avec les parenthèses (sans réduire) :", p + "*x-(" + a + "*x+" + f + ")-(x-" + r + ")", M(p + "x - (" + a + "x + " + f + ") - (x - " + r + ")") + "."), GX("Supprime les parenthèses (chaque « − » change tous les signes) et réduis :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(lin(K, -r - f), "Le « − » devant " + M("(x - " + r + ")") + " change aussi le signe de " + M("-" + r) + " : " + M("+" + r) + "."), TX(lin(p - a + 1, r - f), "Le « − » devant " + M("(x - " + r + ")") + " change le signe de " + M("x") + " : " + M("-x") + "."), TX(lin(p + a + 1, f - r), "Les dépenses se SOUSTRAIENT de la recette.")] }); };
    const parEcart = () => { for (let t = 0; t < 60; t++) { const a = R.int(3, 5), d = R.int(1, a - 1), b = R.int(1, 9), c = R.int(1, 9), e = R.int(1, 9), g = R.int(1, 5);
        const PA = lin(2 * (a + 1), 2 * (b + c)), PB = lin(2 * (d + 1), 2 * (e - g)), D = addP(PA, neg(PB)); if (D.length < 2 || e === g) continue;
        return Qx("Le rectangle A mesure " + M("(" + a + "x + " + b + ")") + " cm sur " + M("(x + " + c + ")") + " cm ; le rectangle B mesure " + M("(" + d + "x + " + e + ")") + " cm sur " + M("(x - " + g + ")") + " cm. De combien le périmètre de A dépasse-t-il celui de B ? Écris l'écart (en cm), réduit.", D,
          "Périmètre de A : " + M("2(" + a + "x + " + b + ") + 2(x + " + c + ") = " + tex(PA)) + " ; de B : " + M("2(" + d + "x + " + e + ") + 2(x - " + g + ") = " + tex(PB)) + ". Écart : " + M("(" + tex(PA) + ") - (" + tex(PB) + ") = " + tex(D)) + " (cm).",
          { ...red, ctx: "ecart-perim", guide: [GX("Plan : les deux périmètres, puis leur différence. Périmètre de A, réduit :", PA, M(tex(PA)) + ".", "reduced"), GX("Périmètre de B, réduit :", PB, M(tex(PB)) + ".", "reduced"), GX("Écart : périmètre de A − (périmètre de B), réduit :", D, M(tex(D)) + ".", "reduced")],
            traps: [TX(addP(PA, neg(X1(2 * (d + 1))), [[2 * (e - g), {}]]), "Le périmètre de B est soustrait EN ENTIER : mets-le entre parenthèses, son nombre change aussi de signe."), TX(addP(lin(a + 1, b + c), neg(lin(d + 1, e - g))), "Le périmètre compte chaque côté deux fois : 2 · (longueur + largeur).")] }); } return null; };
    // ---------- distrib N3 : jardin traversé par deux allées, boîte pliée ----------
    const distAllees = () => { const a = R.int(3, 9), b = R.int(2, 8); if (a === b) return null; const L = mulP(lin(1, a - 1), lin(1, b - 1));
      return Qx("Un jardin rectangulaire mesure " + M("(x + " + a + ")") + " m sur " + M("(x + " + b + ")") + " m. Deux allées de 1 m de large le traversent, l'une parallèle à la longueur, l'autre parallèle à la largeur. Exprime l'aire du jardin sans les allées (en m²), réduite.", L,
        "On pousse les allées contre les bords : il reste un rectangle de " + M("(x + " + (a - 1) + ")") + " m sur " + M("(x + " + (b - 1) + ")") + " m. Aire : " + M("(x + " + (a - 1) + ")(x + " + (b - 1) + ") = " + tex(L)) + " (m²).",
        { ...red, ctx: "allees", guide: [GX("Plan : on pousse les deux allées contre les bords ; il reste un rectangle. Le côté de " + M("(x + " + a + ")") + " m perd la largeur d'une allée : il mesure (en m) ?", lin(1, a - 1), M("x + " + a + " - 1 = x + " + (a - 1)) + "."), GX("Et l'autre côté, de " + M("(x + " + b + ")") + " m (en m) ?", lin(1, b - 1), M("x + " + b + " - 1 = x + " + (b - 1)) + ".") /* 17.12 (lecture critique 11e ch. 5, n° 6 : « longueur » désignait parfois le côté le plus court) */, GX("Aire de ce rectangle, développée et réduite :", L, M(tex(L)) + ".", "reduced")],
          traps: [TX(addP(mulP(lin(1, a), lin(1, b)), neg(lin(1, a)), neg(lin(1, b))), "Le petit carré où les deux allées se croisent a été retiré deux fois : il faut le rajouter une fois."), TX(mulP(lin(1, a - 2), lin(1, b - 2)), "Chaque allée fait 1 m de large : elle retire 1 m à UNE seule dimension.")] }); };
    const distBoite = () => { const c = pk([2, 3]), p = R.int(1, 8); if (p === 2 * c) return null; const Lg = lin(1, p - 2 * c), lg = lin(1, -2 * c), V = mulP([[c, {}]], mulP(Lg, lg));
      return Qx("Dans une plaque rectangulaire de " + M("(x + " + p + ")") + " cm sur " + M("x") + " cm, on découpe aux quatre coins un carré de " + c + " cm de côté, puis on replie les bords pour former une boîte sans couvercle. Exprime le volume de la boîte (en cm³), développé et réduit.", V,
        "La boîte a pour hauteur " + c + " cm ; on retire " + c + " cm à chaque bout : longueur " + M("x + " + p + " - " + 2 * c + " = " + tex(Lg)) + ", largeur " + M("x - " + 2 * c) + ". Volume : " + M(c + "(" + tex(Lg) + ")(x - " + 2 * c + ") = " + tex(V)) + " (cm³).",
        { ...red, ctx: "boite", guide: [GX("Plan : les trois dimensions de la boîte, puis leur produit. La hauteur vaut " + c + " cm ; longueur du fond (on retire un carré à chaque bout) ?", Lg, M("x + " + p + " - 2 \\cdot " + c + " = " + tex(Lg)) + "."), GX("Largeur du fond ?", lg, M("x - " + 2 * c) + "."), GX("Volume = hauteur · longueur · largeur, développé et réduit :", V, M(tex(V)) + ".", "reduced")],
          traps: [TX(mulP([[c, {}]], mulP(lin(1, p - c), lin(1, -c))), "On découpe un carré à CHAQUE bout : chaque dimension perd " + M("2 \\cdot " + c) + " cm."), TX(mulP(Lg, lg), "C'est l'aire du fond : multiplie encore par la hauteur, " + c + " cm.")] }); };
    // ---------- idrem N3 : aire agrandie (problème inverse), calcul astucieux, carré → rectangle ----------
    const idAgrandiInv = () => { const a = R.int(2, 6), x = R.int(3, 15), A = 2 * a * x + a * a; if ([a, A].includes(x)) return null;
      return Qn("On allonge de " + a + " cm chaque côté d'un carré : son aire augmente de " + A + " cm². Combien mesurait le côté du carré de départ (en cm) ?", x,
        "Avec un côté de " + M("x") + " cm : " + M("(x + " + a + ")^2 - x^2 = " + 2 * a + "x + " + a * a) + ". Donc " + M(2 * a + "x + " + a * a + " = " + A) + ", " + M(2 * a + "x = " + (A - a * a)) + " et " + M("x = " + x) + " cm. Contrôle : " + M((x + a) + "^2 - " + x + "^2 = " + ((x + a) ** 2 - x * x)) + ".",
        { ctx: "agrandi-inverse", guide: [GX("Plan : on note " + M("x") + " le côté de départ et on écrit l'augmentation d'aire avec " + M("x") + ", réduite :", lin(2 * a, a * a), M("(x + " + a + ")^2 - x^2 = " + 2 * a + "x + " + a * a) + ".", "reduced"), GS("Elle vaut " + A + " : que vaut " + M(2 * a + "x") + " ?", A - a * a, M(A + " - " + a * a + " = " + (A - a * a)) + "."), GS("Côté de départ " + M("x") + " ? (cm)", x, M((A - a * a) + " \\div " + 2 * a + " = " + x) + " cm.")],
          traps: [{ v: A / (2 * a), m: "L'augmentation contient aussi le petit carré du coin, " + M(a + "^2 = " + a * a) + " cm² : retire-le d'abord." }, { v: (A - a * a) / a, m: "Tu as compté une seule bande : regarde le long de chaque côté du carré." /* 17.12 (lecture 11e ch. 5, n° 3) */ }] }); };
    const idAstuce = () => { const d = R.int(2, 9) + (R.rand() < 0.5 ? 10 : 20), S = pk([100, 100, 1000]), h = S / 2, A = h + d, B = h - d, v = 2 * d * S;
      return Qn("Sans calculatrice, calcule " + M(A + "^2 - " + B + "^2") + ".", v,
        "C'est une différence de deux carrés : " + M(A + "^2 - " + B + "^2 = (" + A + " - " + B + ")(" + A + " + " + B + ") = " + 2 * d + " \\cdot " + S + " = " + v) + ".",
        { ctx: "astuce-diff", guide: [GS("Plan : reconnaître une identité. " + M("a^2 - b^2 = (a - b)(a + b)") + " : que vaut " + M(A + " + " + B) + " ?", S, M(S) + " : un nombre rond, le calcul devient facile."), GS("Et " + M(A + " - " + B) + " ?", 2 * d, M(2 * d) + "."), GS("Résultat ?", v, M(2 * d + " \\cdot " + S + " = " + v) + ".")],
          traps: [{ v: (2 * d) ** 2, m: M("a^2 - b^2") + " n'est pas " + M("(a - b)^2") + " : c'est " + M("(a - b)(a + b)") + "." }, { v: 2 * d * S / 2, m: "Erreur dans la différence " + M(A + " - " + B) + " : refais-la." }] }); };
    const idCarreRect = () => { const a = R.int(2, 9), L = [[a * a, {}]];
      return Qx("On transforme un carré de côté " + M("x") + " cm en rectangle : un côté est allongé de " + a + " cm, l'autre est raccourci de " + a + " cm. L'aire a-t-elle changé ? Écris la différence « aire du carré − aire du rectangle » (en cm²), réduite.", L,
        "Rectangle : " + M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + " (3e identité). Différence : " + M("x^2 - (x^2 - " + a * a + ") = " + a * a) + " cm² : l'aire diminue toujours de " + M(a * a) + " cm², quel que soit " + M("x") + ".",
        { ...red, ctx: "carre-rect", guide: [GX("Plan : aire du rectangle, puis différence. Aire du rectangle, développée :", norm([[1, { x: 2 }], [-a * a, {}]]), M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + ".", "reduced"), GX("Aire du carré − aire du rectangle, réduite :", L, M("x^2 - (x^2 - " + a * a + ") = " + a * a) + ".", "reduced")],
          traps: [TX("0", "Le rectangle n'a pas la même aire : développe " + M("(x + " + a + ")(x - " + a + ")") + "."), TX(String(-a * a), "Tu as soustrait dans le mauvais sens : on demande aire du carré MOINS aire du rectangle."), TX(String(2 * a), "Tu as pris un double produit : dans " + M("(x + " + a + ")(x - " + a + ")") + ", les termes en " + M("x") + " s'annulent ; développe-le.")] /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */ }); };
    add11("valnum", 3, [valK, valImages, valFrein, valTrapeze]);
    add11("reduire", 3, [redTrou, redPerim, redPyramide, redIsocele]);
    add11("parenth", 3, [parTrou, parPerim, parBenef, parEcart]);
    add11("distrib", 3, [distCadre, distProg, distAllees, distBoite]);
    add11("idrem", 3, [idAgrandi, idAgrandiInv, idAstuce, idCarreRect]);
    if (typeof TECH !== "undefined" && TECH.distrib) TECH.distrib[2][1].push("allees", "boite");
  }
})();
// @paquet 11s — 09.12 (/contenu niveau 11e) : litecr, litinterp, litequiv ; à partir de la 11e (catalogues du Collège et de la MP), jamais en 9e–10e ; retiré en France (build.py)
/* 09.12 (/contenu niveau 11e, rapport tools/archive/contenu_11fa2_09-12.md) : les trois compétences du chapitre « 5. Calcul
   littéral » de 11e qui n'avaient aucune question, alors qu'elles sont au champ EVACOM 11e (« interpréter des expressions
   littérales et identifier celles qui sont équivalentes » ; conventions d'écriture entre crochets, années antérieures) :
   - litecr (11FA2.01, MSN 33) : règles et conventions d'écriture, vocabulaire du monôme (coefficient, partie littérale,
     degré, monômes semblables) ; étalons : dossier « Calcul littéral » de 11e (vocabulaire des monômes, exprimer à l'aide
     d'un monôme, trouve l'erreur : 2x · 3x = 6x²) ;
   - litinterp (11FA2.04) : sens d'une expression dans un contexte (figure, prix, âges, entiers), quelle expression décrit
     la situation, sens d'un coefficient ; étalon : « Interpréter une expression » (2L + 2l, L · l, L − l, L² + l²) ;
   - litequiv (11FA2.05) : expressions équivalentes, intrus, contre-exemple numérique, vrai ou faux justifié (un essai
     réussi ne prouve rien) ; étalons : « Expressions équivalentes » du dossier, révision EVACOM (croix devant chaque
     expression égale à (x − 3)²).
   Notions de 11e seulement (CH: [11]) ; rien en France (FR: null) ni en MP. Contrôles : tests/perco.html. */
(function () {
  if (typeof NOTIONS === "undefined" || typeof GEN === "undefined" || typeof TRX === "undefined") return;
  const { pk, nz, QN, QX, GR, GX, TR, TX, P, reg, W, toi } = TRX;
  const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const NOMS = ["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam", "Léo", "Zoé", "Elio", "Maé"];
  /* Question à choix (comme src/perco.js) : opts = [[proposition, explication si on la choisit à tort]…], la bonne en premier. */
  const QC = (q, opts, sol, o) => {
    const ord = shuf(opts.map((_, i) => i)), k = ord.indexOf(0) + 1;
    const list = ord.map((i, j) => "<br><b>" + (j + 1) + ")</b>&nbsp; " + opts[i][0]).join("");
    const traps = ord.map((i, j) => (i ? TR(j + 1, opts[i][1]) : null)).filter(Boolean);
    /* 15.12 (lecture du 14.12, n° 6) : o.quoi = ce qu'on cherche (« l'égalité fausse ») ; avant, « Tape le numéro de la bonne proposition » contredisait « Laquelle est fausse ? » */
    const quoi = o.quoi || "la bonne proposition", oo = Object.assign({}, o); delete oo.quoi;
    const guide = (o.guide || []).concat([GR("Numéro de " + quoi + " ?", k, "La proposition " + k + " : " + opts[0][0] + (/[.!?…]\s*$/.test(String(opts[0][0]).replace(/<[^>]+>/g, "")) ? "" : ".") /* 16.12 : pas de double point (« ne prouve rien.. ») */)]);
    const x = QN(q + list + "<br>Tape le numéro de " + quoi + ".", k, sol + " C'est la proposition " + k + ".", Object.assign(oo, { guide, traps }));
    x.choix = opts.length; x.shownOk = true;
    return x;
  };
  const F = (t) => "\\(" + t + "\\)";
  const red = (q) => { if (q) q.spec.form = "reduced"; return q; };
  // monôme : coefficient c, partie littérale L = [[lettre, exposant]…] → TeX (mT) et réponse à taper (mP)
  const lits = (L) => L.filter(([, e]) => e).sort((a, b) => a[0].localeCompare(b[0]));
  const lT = (L) => lits(L).map(([v, e]) => v + (e > 1 ? "^{" + e + "}" : "")).join("");
  const mT = (c, L) => (c === -1 ? "-" : c === 1 ? "" : dec(c)) + lT(L);
  const mP = (c, L) => (c === 1 ? [] : [String(c)]).concat(lits(L).map(([v, e]) => v + (e > 1 ? "^" + e : ""))).join("*");
  const fac = (f) => (typeof f === "number" ? (f < 0 ? "(" + dec(f) + ")" : dec(f)) : f); // facteur affiché : (−2), x, x^{2}
  const prodT = (L) => L.map(fac).join(" \\cdot ");
  const sg = (c) => (c < 0 ? " - " + -c : " + " + c);
  const mono = (c, v) => (c === 1 ? v : c === -1 ? "-" + v : c + v);

  // ======================= litecr : règles et conventions d'écriture (11FA2.01) =======================
  const EC = {
    1: [
      () => { const v = pk(["x", "a", "y", "n"]), w = pk(["b", "z", "c"]), c1 = R.int(2, 5), c2 = nz(-5, 5), k = R.int(2, 3), useW = R.rand() < 0.6;
        if (Math.abs(c2) < 2) return null;
        const c = c1 * c2, L = [[v, k]].concat(useW ? [[w, 1]] : []), f = shuf([c1, c2].concat(Array(k).fill(v), useW ? [w] : []));
        return red(QX("Écris le plus simplement possible, sans signe de multiplication : " + F(prodT(f)) + ".", mP(c, L),
          "On multiplie les nombres : " + F(fac(c1) + " \\cdot " + fac(c2) + " = " + c) + " ; la lettre " + F(v) + " apparaît " + k + " fois : " + F(v + "^{" + k + "}") + ". Résultat : " + F(mT(c, L)) + " (le nombre devant, puis les lettres dans l'ordre alphabétique).",
          { ctx: "ecrire-court", guide: [GR("Produit des nombres " + F(fac(c1) + " \\cdot " + fac(c2)) + " ?", c, F(c) + "."), GR("Combien de fois la lettre " + F(v) + " apparaît-elle ?", k, k + " fois : " + F(v + "^{" + k + "}") + "."), GX("Écris le monôme :", mP(c, L), F(mT(c, L)) + ".")],
            traps: [TX(mP(c, [[v, 1]].concat(useW ? [[w, 1]] : [])), F(v + " \\cdot " + v) + " = " + F(v + "^2") + " : un produit de lettres égales s'écrit avec un exposant."), TX(mP(c * k, [[v, 1]].concat(useW ? [[w, 1]] : [])), F(v + " \\cdot " + v + (k === 3 ? " \\cdot " + v : "")) + " = " + F(v + "^{" + k + "}") + ", pas " + F(k + v) + " : on multiplie, on n'additionne pas."), TX(mP(-c, L), "Tu t'es trompé de signe : compte les facteurs négatifs du produit."), TX(mP(c1 + c2, L), "On multiplie les nombres entre eux, on ne les additionne pas.")] })); },
      () => { const [v, w] = pk([["a", "b"], ["x", "y"], ["m", "n"]]), p = R.int(2, 3), q = R.int(1, 3), c = pk([2, 3, 4, 5, 6, 7, -2, -3, -4, -5]), extra = R.rand() < 0.5;
        const ev = p + 1, ew = q + (extra ? 1 : 0), D = ev + ew;
        if ([Math.abs(c), p, q].includes(D)) return null;
        const f = shuf([c, v + "^{" + p + "}", q > 1 ? w + "^{" + q + "}" : w, v].concat(extra ? [w] : []));
        return QN("Quel est le degré du monôme " + F(prodT(f)) + " ?", D,
          "Écrit de façon conventionnelle, ce monôme est " + F(mT(c, [[v, ev], [w, ew]])) + ". Son degré est la somme des exposants des lettres : " + F(ev + " + " + ew + " = " + D) + " (le coefficient ne compte pas).",
          { ctx: "degre", guide: [GR("Exposant de " + F(v) + " dans le monôme écrit simplement ? (" + F(v) + " seul = " + F(v + "^1") + ")", ev, F(v + "^{" + p + "} \\cdot " + v + " = " + v + "^{" + ev + "}") + "."), GR("Exposant de " + F(w) + " ?", ew, F(w + "^{" + ew + "}") + "."), GR("Degré (somme des exposants) ?", D, F(ev + " + " + ew + " = " + D) + ".")],
            traps: [TR(p + q, "Une lettre écrite sans exposant compte pour 1 : " + F(v + " = " + v + "^1") + "."), TR(2, "Le degré n'est pas le nombre de lettres : c'est la somme de leurs exposants."), TR(D + Math.abs(c), "Le coefficient ne compte pas dans le degré.")] }); },
      () => { const [A, B, C] = pk([["a", "b", "c"], ["x", "y", "z"], ["d", "h", "j"]]), c = pk([-0.3, 0.5, -1.5, 2.5, -0.7, 1.2, -4, 6]), e = R.int(2, 3);
        const L = [[A, e], [B, 1], [C, 1]], f = shuf([c].concat(Array(e).fill(A), [C, B]));
        return QX("Quelle est la partie littérale du monôme " + F(prodT(f)) + " ? (Écris seulement les lettres.)", mP(1, L),
          "Écrit de façon conventionnelle : " + F(mT(c, L)) + ". Le coefficient est " + F(dec(c)) + " ; la partie littérale est " + F(lT(L)) + ".",
          { ctx: "partie-litterale", guide: [GR("Combien de fois " + F(A) + " apparaît-il ?", e, e + " fois : " + F(A + "^{" + e + "}") + "."), GX("Partie littérale :", mP(1, L), F(lT(L)) + ".")],
            traps: [TX(A + "*" + B + "*" + C, F(A) + " apparaît " + e + " fois : " + F(A + "^{" + e + "}") + "."), TX(mP(c, L), "La partie littérale, ce sont les lettres seulement ; " + F(dec(c)) + " est le coefficient."), TX(e + "*" + A + "*" + B + "*" + C, F(A + " \\cdot " + A) + " = " + F(A + "^2") + ", pas " + F("2" + A) + ".")] }); },
      () => { const v = pk(["x", "a", "y"]), a = R.int(2, 5), b = R.int(2, 5); if (a === b) return null;
        const T = pk([
          ["(-" + v + ") \\cdot (-" + v + ") \\cdot (-" + v + ")", "-" + v + "^3", [[v + "^3", "Trois facteurs négatifs : le produit est négatif."], ["-3" + v, F(v + " \\cdot " + v + " \\cdot " + v) + " = " + F(v + "^3") + " : on multiplie, on n'additionne pas."], ["-3" + v + "^3", "Il n'y a pas de coefficient 3 : l'exposant 3 compte déjà les facteurs."]], "cube-moins"],
          [v + " \\cdot " + v + " + " + v + " \\cdot " + v + " + " + v + " \\cdot " + v, "3" + v + "^2", [[v + "^6", "On additionne trois fois " + F(v + "^2") + " : " + F("3" + v + "^2") + ". L'exposant ne change pas quand on additionne."], ["3" + v, F(v + " \\cdot " + v + " = " + v + "^2") + ", pas " + F(v) + "."], ["6" + v, F(v + " \\cdot " + v + " = " + v + "^2") + ", pas " + F("2" + v) + "."]], "somme-carres"],
          [a + v + " \\cdot " + b + v, a * b + v + "^2", [[a * b + v, F(v + " \\cdot " + v + " = " + v + "^2") + "."], [(a + b) + v + "^2", "Tu as additionné les coefficients : dans un produit, on les multiplie."], ["(" + a * b + v + ")^2", "Le carré ne porte que sur " + F(v) + " : " + F("(" + a * b + v + ")^2 = " + a * a * b * b + v + "^2") + "."]], "produit-court"],
          ["(-" + (a + 1) + v + ")^2", (a + 1) ** 2 + v + "^2", [["-" + (a + 1) ** 2 + v + "^2", "Un carré est positif : " + F("(-" + (a + 1) + ")^2 = " + (a + 1) ** 2) + "."], ["-" + (a + 1) + v + "^2", "Le carré porte sur toute la parenthèse, " + F("-" + (a + 1)) + " compris."], [2 * (a + 1) + v + "^2", F("(-" + (a + 1) + ")^2 = (-" + (a + 1) + ") \\cdot (-" + (a + 1) + ") = " + (a + 1) ** 2) + ", pas " + F(2 * (a + 1)) + "."]], "carre-paren"], /* a + 1 ≥ 3 : avec 2, 2 · 2 = 2² (deux propositions identiques) */
        ]);
        return QC("Laquelle de ces écritures est égale à " + F(T[0]) + " ?", [[F(T[1]), ""]].concat(T[2].map(([e, m]) => [F(e), m])),
          "Conventions : un produit de facteurs égaux s'écrit avec un exposant, le coefficient se place devant : " + F(T[0] + " = " + T[1]) + ".", { ctx: "choix-ecriture" }); },
    ],
    2: [
      () => { const [v, w] = pk([["a", "b"], ["x", "y"], ["m", "n"]]), c1 = nz(-5, 5), c2 = nz(-5, 5), p = R.int(1, 2), q = R.int(2, 3), r = R.int(1, 2);
        if (Math.abs(c1) < 2 || Math.abs(c2) < 2) return null;
        const c = c1 * c2, ev = p + 1, ew = q + r, L = [[v, ev], [w, ew]];
        const f = shuf([c1, c2, p > 1 ? v + "^{" + p + "}" : v, v, w + "^{" + q + "}", r > 1 ? w + "^{" + r + "}" : w]);
        return red(QX("Écris le plus simplement possible : " + F(prodT(f)) + ".", mP(c, L),
          "Nombres : " + F(fac(c1) + " \\cdot " + fac(c2) + " = " + c) + ". Lettres : on additionne les exposants de chaque lettre, " + F(v + "^{" + ev + "}") + " et " + F(w + "^{" + ew + "}") + ". Résultat : " + F(mT(c, L)) + ".",
          { ctx: "ecrire-long", guide: [GR("Coefficient (produit des nombres, avec son signe) ?", c, F(c) + "."), GR("Exposant de " + F(v) + " ?", ev, F(p + " + 1 = " + ev) + "."), GR("Exposant de " + F(w) + " ?", ew, F(q + " + " + r + " = " + ew) + "."), GX("Écris le monôme :", mP(c, L), F(mT(c, L)) + ".")], /* 15.12 (lecture n° 7) : étape de l'exposant de la première lettre */
            traps: [TX(mP(c, [[v, ev], [w, q * r]]), "Pour un produit, on additionne les exposants de " + F(w) + " : " + F(q + " + " + r + " = " + ew) + "."), TX(mP(-c, L), "Tu t'es trompé de signe : compte les facteurs négatifs du produit."), TX(mP(c, [[v, p], [w, ew]]), F(v) + " écrit seul vaut " + F(v + "^1") + " : il faut l'ajouter à l'exposant de " + F(v) + ".")] })); },
      () => { const [A, B, C] = pk([["a", "b", "c"], ["d", "h", "j"], ["x", "y", "z"]]), L = [[A, R.int(1, 2)], [B, R.int(2, 4)], [C, R.int(2, 3)]], c0 = nz(-9, 9), op = R.rand() < 0.4, c1 = op ? -c0 : nz(-9, 9);
        if (Math.abs(c0) < 2 || Math.abs(c1) < 2 || c1 === c0) return null;
        const Lf = L.map(([v, e], i) => [v, i === 1 ? e + 1 : e]);
        return QX("Écris le monôme semblable à " + F(mT(c0, L)) + (op ? " dont le coefficient est l'opposé du sien." : " dont le coefficient est " + F(c1) + "."), mP(c1, L),
          "Deux monômes semblables ont la même partie littérale (" + F(lT(L)) + ") ; seul le coefficient change : " + F(mT(c1, L)) + ".",
          { ctx: op ? "semblable-oppose" : "semblable", guide: [GX("Partie littérale de " + F(mT(c0, L)) + " (les lettres seulement) :", mP(1, L), F(lT(L)) + "."), GX("Écris le monôme avec le coefficient " + F(c1) + " :", mP(c1, L), F(mT(c1, L)) + ".")],
            traps: [TX(mP(c0 * c1, L), "Semblable : on garde la partie littérale et on remplace le coefficient, on ne multiplie pas."), TX(mP(c1, Lf), "La partie littérale doit être exactement la même : mêmes lettres, mêmes exposants."), TX(mP(-c1, L), "Attention au signe du coefficient.")] }); },
      () => { const v = pk(["x", "a", "y"]), t = -R.int(2, 4), c = R.int(2, 4), k = pk(["mc2", "c3", "pc2", "mix"]);
        const T = { mc2: ["-" + c + v + "^2", -c * t * t, [[(c * t) ** 2, "Tu as élevé tout le produit au carré : le carré ne porte que sur " + F(v) + "."], [c * t * t, "Tu as perdu le signe − devant " + F(c + v + "^2") + " : il reste après le calcul du carré."], [-((c * t) ** 2), "Seul " + F(v) + " est au carré, pas " + F(c + v) + "."]], ["Carré de " + F("(" + t + ")") + " ?", t * t]],
          c3: [c + v + "^3", c * t ** 3, [[-c * t ** 3, "Tu t'es trompé de signe : un nombre négatif au cube reste négatif."], [(c * t) ** 3, "Le cube ne porte que sur " + F(v) + "."], [c * 3 * t, F(v + "^3 = " + v + " \\cdot " + v + " \\cdot " + v) + ", pas " + F("3" + v) + "."]], ["Cube de " + F("(" + t + ")") + " ?", t ** 3]],
          pc2: ["(-" + c + v + ")^2", (c * t) ** 2, [[-c * t * t, "Le carré porte sur toute la parenthèse."], [-((c * t) ** 2), "Un carré n'est jamais négatif."], [c * c * t, "Le carré porte aussi sur " + F(v) + "."]], ["Valeur de " + F("-" + c + v) + " ?", -c * t]],
          mix: ["-" + v + "^2 + " + c + v, -t * t + c * t, [[t * t + c * t, "Tu as élevé le signe − au carré : " + F("-" + v + "^2 = -(" + v + "^2)") + ", on prend l'opposé du carré."], [-t * t - c * t, "Tu t'es trompé de signe sur " + F(c + v) + " : remplace " + F(v) + " avec son signe."], [2 * t + c * t, F(v + "^2 = " + v + " \\cdot " + v) + ", pas " + F("2" + v) + "."]], ["Valeur de " + F("-" + v + "^2") + " ?", -t * t]] }[k];
        if (Math.abs(T[1]) < 2) return null;
        /* 17.12 (lecture critique 11e ch. 5, n° 4 : « Résultat : −16 » sans le calcul) : le calcul complet, dans le corrigé et à la 2e étape */
        const CAL = { mc2: "-" + c + " \\cdot (" + t + ")^2 = -" + c + " \\cdot " + t * t + " = " + T[1], c3: c + " \\cdot (" + t + ")^3 = " + c + " \\cdot (" + t ** 3 + ") = " + T[1],
          pc2: "(-" + c + " \\cdot (" + t + "))^2 = " + (-c * t) + "^2 = " + T[1], mix: "-(" + t + ")^2 + " + c + " \\cdot (" + t + ") = -" + t * t + " " + (c * t < 0 ? "- " + -c * t : "+ " + c * t) + " = " + T[1] }[k];
        return QN("Calcule " + F(T[0]) + " pour " + F(v + " = " + t) + ".", T[1],
          "On remplace " + F(v) + " par " + F("(" + t + ")") + " ; l'exposant ne porte que sur ce qui le précède immédiatement : " + F(CAL) + ".",
          { ctx: "lire-" + k, guide: [GR(T[3][0], T[3][1], F(T[3][1]) + "."), GR("Valeur de l'expression ?", T[1], F(CAL) + ".")], traps: T[2].map(([x, m]) => TR(x, m)) }); },
      () => { const a = R.int(2, 6), b = R.int(2, 6), m = R.int(2, 4), n = R.int(2, 3); if (a === b) return null;
        const VR = [["x \\cdot y \\cdot x = x^2y", "deux \\(x\\) : \\(x^2y\\)."], [a + "x \\cdot " + b + "x = " + a * b + "x^2", "coefficients multipliés, \\(x \\cdot x = x^2\\)."], ["-1 \\cdot a \\cdot b = -ab", "le coefficient −1 s'écrit seulement « − »."], ["(-x)^2 = x^2", "\\((-x)(-x) = x^2\\)."], ["x^{" + m + "} \\cdot x^{" + n + "} = x^{" + (m + n) + "}", "on additionne les exposants."], [a + "x^2 + " + b + "x^2 = " + (a + b) + "x^2", "termes semblables : on additionne les coefficients."]];
        const FX = [[a + "x \\cdot " + b + "x = " + a * b + "x", F("x \\cdot x = x^2") + " : " + F(a + "x \\cdot " + b + "x = " + a * b + "x^2") + "."], ["x + x = x^2", F("x + x = 2x") + " ; c'est " + F("x \\cdot x") + " qui vaut " + F("x^2") + "."], ["x^{" + m + "} \\cdot x^{" + n + "} = x^{" + m * n + "}", "Pour un produit, on additionne les exposants : " + F("x^{" + (m + n) + "}") + "."], [a + "x^2 + " + b + "x^2 = " + (a + b) + "x^4", "Quand on additionne, l'exposant ne change pas : " + F((a + b) + "x^2") + "."], ["(-x)^2 = -x^2", F("(-x)^2 = (-x) \\cdot (-x) = x^2") + "."], ["(" + a + "x)^2 = " + a + "x^2", "Le carré porte sur " + a + " aussi : " + F("(" + a + "x)^2 = " + a * a + "x^2") + "."]];
        const i = R.int(0, FX.length - 1), conf = { 0: 1, 2: 4, 3: 5, 4: 3 }[i], tru = shuf(VR.filter((_, j) => j !== conf)).slice(0, 3);
        if (i === 2 && m * n === m + n) return null;
        return QC("Une seule de ces égalités est fausse. Laquelle ?", [[F(FX[i][0]), ""]].concat(tru.map(([e, m]) => [F(e), "Celle-ci est juste : " + m])),
          "L'égalité fausse est " + F(FX[i][0]) + ". " + FX[i][1], { ctx: "erreur", quoi: "l'égalité fausse" }); },
    ],
    3: [
      () => { const T = pk(["pave", "cube-aire", "triangle", "cube-vol"]), k1 = R.int(2, 5), k2 = R.int(2, 5), k3 = R.int(2, 4);
        const D = { pave: ["le volume d'un pavé droit de dimensions " + F(k1 + "a") + ", " + F(k2 + "a") + " et " + F(k3 + "b"), k1 * k2 * k3, [["a", 2], ["b", 1]], [[mP(k1 * k2 * k3, [["a", 1], ["b", 1]]), F("a \\cdot a = a^2") + "."], [mP(k1 + k2 + k3, [["a", 2], ["b", 1]]), "Volume = produit des trois dimensions : on multiplie les coefficients."]], "Volume = " + F(k1 + "a \\cdot " + k2 + "a \\cdot " + k3 + "b")],
          "cube-aire": ["l'aire totale des faces d'un cube d'arête " + F(k1 + "z"), 6 * k1 * k1, [["z", 2]], [[mP(6 * k1, [["z", 2]]), "L'aire d'une face est " + F("(" + k1 + "z)^2 = " + k1 + "z \\cdot " + k1 + "z") + " : le coefficient aussi est au carré."], [mP(k1 * k1, [["z", 2]]), "Un cube a 6 faces."], [mP(6 * k1, [["z", 1]]), "Une face est un carré : son aire est " + F("(" + k1 + "z)^2") + "."]], "Aire = " + F("6 \\cdot (" + k1 + "z)^2")],
          triangle: ["l'aire d'un triangle de base " + F(2 * k1 + "x") + " et de hauteur " + F(k2 + "x"), k1 * k2, [["x", 2]], [[mP(2 * k1 * k2, [["x", 2]]), "Aire d'un triangle = base · hauteur ÷ 2."], [mP(k1 * k2, [["x", 1]]), F("x \\cdot x = x^2") + "."]], "Aire = " + F("\\frac{" + 2 * k1 + "x \\cdot " + k2 + "x}{2}")],
          "cube-vol": ["le volume d'un cube d'arête " + F(k1 + "y"), k1 ** 3, [["y", 3]], [[mP(k1, [["y", 3]]), "Tu n'as mis au cube que la lettre : le coefficient aussi est au cube."] /* 10.12 (lecture critique ch. 5, n° 4) : sans donner le résultat */, [mP(3 * k1, [["y", 3]]), F(k1 + "^3 = " + k1 + " \\cdot " + k1 + " \\cdot " + k1) + ", pas " + F("3 \\cdot " + k1) + "."]], "Volume = " + F("(" + k1 + "y)^3")] }[T];
        return red(QX("Exprime par un monôme, écrit le plus simplement possible, " + D[0] + ".", mP(D[1], D[2]),
          D[4] + " " + F("= " + mT(D[1], D[2])) + ".",
          { ctx: "monome-" + T, guide: [GR({ pave: "Coefficient : " + F(k1 + " \\cdot " + k2 + " \\cdot " + k3) + " = ?", "cube-aire": "Coefficient : " + F("6 \\cdot " + k1 + "^2") + " = ?", triangle: "Coefficient : " + F(2 * k1 + " \\cdot " + k2 + " \\div 2") + " = ?", "cube-vol": "Coefficient : " + F(k1 + "^3") + " = ?" }[T], D[1], F(D[1]) + "."), /* 10.12 (lecture critique ch. 5, n° 10 : « Coefficient du monôme ? → 8 » tombait du ciel) */ GX("Écris le monôme :", mP(D[1], D[2]), F(mT(D[1], D[2])) + ".")], traps: D[3].map(([e, m]) => TX(e, m)) })); },
      () => { /* degré d'un polynôme : le plus grand degré de ses termes (un terme à deux lettres) */
        const c = [nz(-9, 9), nz(-9, 9), nz(-9, 9)], p = R.int(1, 3), q = R.int(2, 3), D = p + q, a = R.int(2, D - 1), b = R.int(1, D - 1);
        if (c.some((x) => Math.abs(x) < 2) || a >= D || b >= D) return null;
        const terms = shuf([[c[0], [["x", p], ["y", q]]], [c[1], [["x", a]]], [c[2], [["x", 1], ["y", b]]]]);
        const shown = [p, q, a, b].concat(c.map(Math.abs));
        if (shown.includes(D) || 1 + b === D) return null;
        const tex = terms.map(([k, L], i) => (i ? (k < 0 ? " - " + mT(-k, L) : " + " + mT(k, L)) : mT(k, L))).join("");
        return QN("Quel est le degré du polynôme " + F(tex) + " ?", D,
          "Degré de chaque terme : " + terms.map(([k, L]) => F(mT(k, L)) + " → " + L.reduce((s, [, e]) => s + e, 0)).join(" ; ") + ". Le degré du polynôme est le plus grand : " + F(D) + ".",
          { ctx: "degre-poly", guide: [GR("Degré du terme " + F(mT(c[0], [["x", p], ["y", q]])) + " (somme des exposants) ?", D, F(p + " + " + q + " = " + D) + "."), GR("Degré du polynôme (le plus grand degré des termes) ?", D, F(D) + ".")],
            traps: [TR(Math.max(p, q, a, b), "Dans un terme à deux lettres, le degré est la somme des exposants de toutes ses lettres.") /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */, TR(3, "Le degré n'est pas le nombre de termes."), TR(a, "Le terme " + F(mT(c[0], [["x", p], ["y", q]])) + " a un degré plus grand.")] }); },
      () => { const t = R.int(2, 5), c = R.int(2, 4), v = pk(["x", "a"]);
        const E = [["-" + c + v + "^2", -c * t * t], ["(-" + c + v + ")^2", c * c * t * t], ["-(" + c + v + ")^2", -c * c * t * t], [c + v + "^2", c * t * t]];
        const i = R.int(0, 3), V = E[i][1];
        return QC("Pour " + F(v + " = " + t) + ", laquelle de ces expressions vaut " + F(V) + " ?", [[F(E[i][0]), ""]].concat(E.filter((_, j) => j !== i).map(([e, x]) => [F(e), "Pour " + F(v + " = " + t) + ", " + F(e) + " vaut " + F(x) + ". " + (e.startsWith("(") ? "Le carré porte sur toute la parenthèse, le signe compris." : e.startsWith("-(") ? "On calcule le carré de " + F(c + v) + ", puis on prend l'opposé." : e.startsWith("-") ? "Le carré ne porte que sur " + F(v) + ", et le signe − reste devant." : "Le carré ne porte que sur " + F(v) + ".")])),
          "Le carré ne porte que sur ce qui le précède immédiatement : " + E.map(([e, x]) => F(e) + " vaut " + F(x)).join(", ") + ".",
          { ctx: "quelle-vaut", guide: [GR("Valeur de " + F(E[i][0]) + " pour " + F(v + " = " + t) + " ?", V, F(V) + ".")] }); },
    ],
  };
  const ECP = [
    () => { const k1 = R.int(2, 4), k2 = R.int(2, 5), k3 = R.int(2, 4), a = R.int(2, 4), b = R.int(2, 6), c = k1 * k2 * k3;
      return P("Un pavé droit a pour dimensions " + F(k1 + "a") + ", " + F(k2 + "a") + " et " + F(k3 + "b") + " (en cm).", [["a) Coefficient du monôme qui exprime son volume", c], ["b) Degré de ce monôme", 3], ["c) Volume (en cm³) pour " + M("a = " + a) + " et " + M("b = " + b), c * a * a * b]],
        ["Volume = longueur · largeur · hauteur ; on multiplie les coefficients, puis les lettres.", "Le degré est la somme des exposants : " + M("a^2 \\cdot b") + "."],
        "a) " + F(k1 + "a \\cdot " + k2 + "a \\cdot " + k3 + "b = " + c + "a^2b") + " ; b) degré " + F("2 + 1 = 3") + " ; c) " + F(c + " \\cdot " + a + "^2 \\cdot " + b + " = " + c * a * a * b) + " cm³."); },
    () => { const k = R.int(2, 5), t = R.int(2, 4), A = 6 * k * k;
      return P("Un cube a une arête de " + F(k + "x") + " cm.", [["a) Coefficient du monôme qui exprime l'aire totale de ses faces", A], ["b) Coefficient du monôme qui exprime son volume", k ** 3], ["c) Aire totale (en cm²) pour " + M("x = " + t), A * t * t]],
        ["Une face : " + F("(" + k + "x)^2") + " ; le cube a 6 faces.", "Volume : " + F("(" + k + "x)^3") + " ; le coefficient aussi est au cube."],
        "a) " + F("6 \\cdot (" + k + "x)^2 = " + A + "x^2") + " ; b) " + F("(" + k + "x)^3 = " + k ** 3 + "x^3") + " ; c) " + F(A + " \\cdot " + t + "^2 = " + A * t * t) + " cm²."); },
  ];

  // ======================= litinterp : interpréter une expression littérale (11FA2.04) =======================
  const SIT = {
    rect: ["Un rectangle a pour longueur " + F("L") + " et pour largeur " + F("l") + " (en cm).", [["2L + 2l", "son périmètre"], ["L \\cdot l", "son aire"], ["L - l", "de combien sa longueur dépasse sa largeur"], ["L + l", "la moitié de son périmètre"]], [["L^2 + l^2", "le carré de la longueur de sa diagonale"]]],
    cube: ["Un cube a pour arête " + F("a") + " (en cm).", [["6a^2", "l'aire totale de ses faces"], ["a^3", "son volume"], ["12a", "la somme des longueurs de toutes ses arêtes"], ["a^2", "l'aire d'une de ses faces"]], [["4a^2", "l'aire de ses quatre faces latérales"]]],
    cercle: ["Un cercle a pour rayon " + F("r") + " (en cm).", [["2\\pi r", "la longueur du cercle (son périmètre)"], ["\\pi r^2", "l'aire du disque"], ["2r", "son diamètre"], ["\\pi r", "la longueur d'un demi-cercle"]], [["\\frac{\\pi r^2}{4}", "l'aire d'un quart de disque"]]],
    cyl: ["Un cylindre a pour rayon " + F("r") + " et pour hauteur " + F("h") + " (en cm).", [["2\\pi r h", "son aire latérale"], ["\\pi r^2 h", "son volume"], ["\\pi r^2", "l'aire d'une de ses bases"], ["2\\pi r^2 + 2\\pi r h", "son aire totale"]], []],
  };
  const sens = (key, n3) => { const S = SIT[key], items = S[1].concat(S[2]), pool = n3 ? (S[2].length ? S[2] : S[1]) : S[1], T = pk(pool), oth = shuf(items.filter((x) => x !== T)).slice(0, 3);
    return QC(S[0] + " Que représente l'expression " + F(T[0]) + " ?", [[T[1][0].toUpperCase() + T[1].slice(1), ""]].concat(oth.map(([e, m]) => [m[0].toUpperCase() + m.slice(1), "Ça, c'est " + F(e) + "."])),
      F(T[0]) + " représente " + T[1] + ".", { ctx: "sens-" + key + (n3 ? "3" : "") }); };
  const IN = {
    1: [
      () => sens(pk(["rect", "cube", "cercle"]), false),
      () => { const [o1, o2] = pk([["pommes", "poires"], ["cerises", "abricots"], ["tomates", "carottes"]]), k1 = R.int(2, 5), k2 = R.int(2, 4), k = R.int(2, 6), B = pk([20, 50]), j = R.int(2, 4); if (k1 === k2) return null;
        const it = [[k1 + "p + " + k2 + "q", "le prix de " + k1 + " kg de " + o1 + " et de " + k2 + " kg de " + o2], [k + "(p + q)", "le prix de " + k + " kg de " + o1 + " et de " + k + " kg de " + o2], ["q - p", "de combien un kilo de " + o2 + " coûte plus cher qu'un kilo de " + o1], [B + " - " + j + "p", "la monnaie rendue sur un billet de " + B + " CHF pour " + j + " kg de " + o1]];
        const T = pk(it);
        return QC("Au marché, un kilo de " + o1 + " coûte " + F("p") + " CHF et un kilo de " + o2 + " coûte " + F("q") + " CHF. Que représente l'expression " + F(T[0]) + " ?", [[T[1][0].toUpperCase() + T[1].slice(1) + ".", ""]].concat(it.filter((x) => x !== T).map(([e, m]) => [m[0].toUpperCase() + m.slice(1) + ".", "Ça, c'est " + F(e) + "."])),
          F(T[0]) + " représente " + T[1] + ".", { ctx: "sens-prix" }); },
      () => { const w = pk(NOMS), k = R.int(3, 9), j = R.int(4, 12), c = R.int(2, 3);
        /* 10.12 (lecture critique ch. 5, n° 9 : « n + m → la somme de leurs âges », niveau 9e) : expressions composées (parenthèses,
           deux étapes) et propositions voisines (2(n + 3) / 2n + 3), comme dans les vraies évaluations de 11e. */
        const D = c === 2 ? "le double" : "le triple", it = [[c + "(n + " + k + ")", D + " de l'âge de " + w + " dans " + k + " ans"], [c + "n + " + k, D + " de l'âge de " + w + " aujourd'hui, augmenté de " + k + " ans"], ["n + m + " + 2 * k, "la somme de leurs âges dans " + k + " ans"], ["m - " + c + "n", "de combien l'âge de sa mère dépasse " + D + " de l'âge de " + w], [c + "(m - " + j + ")", D + " de l'âge de sa mère il y a " + j + " ans"]];
        const T = pk(it), oth = shuf(it.filter((x) => x !== T)).slice(0, 3);
        return QC("Aujourd'hui, " + w + " a " + F("n") + " ans et sa mère a " + F("m") + " ans. Que représente l'expression " + F(T[0]) + " ?", [[T[1][0].toUpperCase() + T[1].slice(1) + ".", ""]].concat(oth.map(([e, m]) => [m[0].toUpperCase() + m.slice(1) + ".", "Ça, c'est " + F(e) + "."])),
          F(T[0]) + " représente " + T[1] + ".", { ctx: "sens-age" }); },
    ],
    2: [
      () => { const T = pk(["cinema", "entiers", "rectangle", "taxi"]); let S;
        if (T === "cinema") { const k1 = R.int(2, 4), k2 = R.int(2, 5), B = pk([5, 8, 10]); if (k1 === k2) return null;
          S = ["Au cinéma, un billet adulte coûte " + F("a") + " CHF et un billet enfant " + F("e") + " CHF. Quelle expression donne le prix payé pour " + k1 + " adultes et " + k2 + " enfants, avec un bon de " + B + " CHF sur le total ?",
            [k1 + "a + " + k2 + "e - " + B, [[k1 + "a + " + k2 + "e + " + B, "Un bon fait baisser le prix : on soustrait " + B + "."], ["(" + k1 + " + " + k2 + ")(a + e) - " + B, "Chaque adulte paie " + F("a") + " et chaque enfant " + F("e") + " : on ne mélange pas les deux prix."], [k1 + "(a + " + k2 + "e) - " + B, "Les billets d'enfant ne sont pas multipliés par " + k1 + "."]]]]; }
        if (T === "entiers") { const k = R.int(2, 4), up = R.rand() < 0.5, nom = ["", "", "le double", "le triple", "le quadruple"][k], s = up ? " + 1" : " - 1";
          S = ["Avec " + F("n") + " un nombre entier, quelle expression donne " + nom + " du nombre entier qui " + (up ? "suit" : "précède") + " " + F("n") + " ?",
            [k + "(n" + s + ")", [[k + "n" + s, "Ça, c'est le nombre qui " + (up ? "suit" : "précède") + " " + nom + " de " + F("n") + " : il faut des parenthèses."], ["n" + (up ? " + " : " - ") + k, "Ça, c'est " + F("n") + (up ? " augmenté" : " diminué") + " de " + k + "."], [k + "(n" + (up ? " - 1" : " + 1") + ")", "Ça, c'est " + nom + " du nombre qui " + (up ? "précède" : "suit") + " " + F("n") + "."]]]]; }
        if (T === "rectangle") { const k = R.int(2, 9);
          S = ["Un rectangle a une largeur de " + F("x") + " cm ; sa longueur mesure " + k + " cm de plus que le double de sa largeur. Quelle expression donne son périmètre ?",
            ["6x + " + 2 * k, [["3x + " + k, "Ça, c'est la moitié du périmètre (une largeur et une longueur)."], ["6x + " + k, "Tu n'as compté les " + k + " cm qu'une fois : il y a deux longueurs."] /* 17.12 (lecture critique 11e ch. 5, n° 3 généralisé : message qui donnait la réponse) */, ["x(2x + " + k + ")", "Ça, c'est l'aire."]]]]; }
        if (T === "taxi") { const pc = pk([5, 6, 7, 8]), pu = pk([2.5, 3.5, 2.8, 3.2]);
          S = ["Un taxi demande " + pc + " CHF de prise en charge, puis " + dec(pu).replace("{,}", ",") + " CHF par kilomètre. Quelle expression donne le prix d'une course de " + F("k") + " km ?",
            [pc + " + " + dec(pu) + "k", [["(" + pc + " + " + dec(pu) + ")k", "La prise en charge n'est payée qu'une fois : elle n'est pas multipliée par " + F("k") + "."], [pc + "k + " + dec(pu), "C'est le prix par kilomètre qui est multiplié par le nombre de kilomètres."], [dec(pu) + "(k + " + pc + ")", "Ça reviendrait à payer " + pc + " kilomètres de plus."]]]]; }
        return QC(S[0], [[F(S[1][0]), ""]].concat(S[1][1].map(([e, m]) => [F(e), m])), "La bonne expression est " + F(S[1][0]) + ".", { ctx: "quelle-expr-" + T }); },
      () => { const C = pk([["fitness", "Le prix d'un abonnement de fitness", "m", "mois", 80, 70], ["telephone", "Le prix total d'un forfait de téléphone", "m", "mois", 15, 35], ["velo", "Le prix de la location d'un vélo électrique", "h", "heures", 15, 15], ["electricite", "Le montant d'une facture d'électricité", "k", "kWh", 0, 0]]);
        const el = C[0] === "electricite", a = el ? pk([0.2, 0.25, 0.3]) : R.int(Math.round(C[4] / 2), C[4]), b = el ? pk([12, 15, 18]) : C[0] === "velo" ? R.int(10, 20) : R.int(C[5] - 10, C[5] + 30); /* 09.12 (enseignant) : prix vraisemblables — fitness 40–80 CHF/mois + 60–100 ; vélo électrique 8–15 CHF/h + 10–20 */
        const m1 = el ? pk([150, 200, 250]) : R.int(2, 6), m2 = el ? m1 + pk([100, 150, 200]) : m1 + R.int(3, 7), d = +(a * (m2 - m1)).toFixed(2);
        if ([a, b, m1, m2].includes(d)) return null;
        return QN(C[1] + " (en CHF) est donné par " + F("P = " + dec(a) + C[2] + " + " + b) + ", où " + F(C[2]) + " est le nombre de " + C[3] + ". De combien de francs le prix augmente-t-il quand on passe de " + m1 + " à " + m2 + " " + C[3] + " ?", d,
          "Chaque " + ({ mois: "mois", heures: "heure", kWh: "kWh" })[C[3]] + " de plus coûte " + F(dec(a)) + " CHF (le coefficient de " + F(C[2]) + ") ; le terme " + b + " est payé une seule fois. " + F((m2 - m1) + " \\cdot " + dec(a) + " = " + dec(d)) + " CHF.",
          { ctx: "coef-" + C[0], guide: [GR("Combien de " + C[3] + " de plus ?", m2 - m1, F(m2 + " - " + m1 + " = " + (m2 - m1)) + "."), GR("Augmentation du prix (CHF) ?", d, F((m2 - m1) + " \\cdot " + dec(a) + " = " + dec(d)) + ".")],
            traps: [TR(+(a * m2 + b).toFixed(2), "Ça, c'est le prix pour " + m2 + " " + C[3] + " ; on demande l'augmentation."), TR(+(d + b).toFixed(2), "Le terme " + b + " (montant fixe) ne change pas : il disparaît dans la différence."), TR(+(a * m2).toFixed(2), "L'augmentation vient des " + (m2 - m1) + " " + C[3] + " de plus seulement.")] }); },
      () => { const it = [["2n + 1", "un nombre impair"], ["n(n + 1)", "le produit de deux nombres entiers consécutifs"], ["n + (n + 1) + (n + 2)", "la somme de trois nombres entiers consécutifs"], ["2n + 2", "le nombre pair qui suit " + F("2n")], ["(n + 1)^2", "le carré du nombre entier qui suit " + F("n")], ["n^2 + 1", "le nombre entier qui suit le carré de " + F("n")]];
        const T = pk(it), oth = shuf(it.filter((x) => x !== T)).slice(0, 3);
        return QC("Avec " + F("n") + " un nombre entier, que représente l'expression " + F(T[0]) + " ?", [[T[1][0].toUpperCase() + T[1].slice(1) + ".", ""]].concat(oth.map(([e, m]) => [m[0].toUpperCase() + m.slice(1) + ".", "Ça, c'est " + F(e) + "."])),
          F(T[0]) + " représente " + T[1] + ". Pour vérifier, essaie avec " + F("n = 5") + ".", { ctx: "sens-entiers" }); },
    ],
    3: [
      () => sens(pk(["rect", "cube", "cercle", "cyl"]), true),
      () => { const k = R.int(2, 5), T = pk([
          ["le périmètre d'un rectangle de longueur " + F("L") + " et de largeur " + F("l"), ["2L + 2l", "2(L + l)", "L + l + L + l", "(L + l) \\cdot 2"], ["2L + l", "L \\cdot l", "4(L + l)", "L + l"], "rect", "avec \\(L = 5\\) et \\(l = 3\\), le périmètre vaut 16"],
          ["l'aire totale des faces d'un cube d'arête " + F("a"), ["6a^2", "6 \\cdot a \\cdot a", "2a^2 + 4a^2", "a^2 + a^2 + a^2 + a^2 + a^2 + a^2"], ["(6a)^2", "6a", "a^6", "6 + a^2"], "cube", "avec \\(a = 2\\), l'aire vaut 24"],
          ["la somme de trois nombres entiers consécutifs, le plus petit étant " + F("n"), ["n + (n + 1) + (n + 2)", "3n + 3", "3(n + 1)", "(n + 1) \\cdot 3"], ["3n + 1", "n + 1 + 2", "3n", "n^3 + 3"], "entiers", "avec \\(n = 4\\), la somme vaut \\(4 + 5 + 6 = 15\\)"],
          ["le prix de " + k + " cahiers à " + F("c") + " CHF et de " + k + " stylos à " + F("s") + " CHF", [k + "c + " + k + "s", k + "(c + s)", "(c + s) \\cdot " + k, k + "s + " + k + "c"], [k + "c + s", "c + " + k + "s", k + "cs", k + " + c + s"], "prix", "avec \\(c = 3\\) et \\(s = 2\\), le prix vaut " + 5 * k + " CHF"]]);
        const nOk = R.int(2, 4), L = shuf(shuf(T[1]).slice(0, nOk).concat(shuf(T[2]).slice(0, 5 - nOk)));
        const x = QN("Parmi ces expressions, combien donnent " + T[0] + " ?" + L.map((e) => "<br>• " + F(e)).join(""), nOk, /* 15.12 (lecture du 14.12, n° 10) : une expression par ligne (« ; » disparaissait, liste collée) */
          "Les expressions justes sont " + L.filter((e) => T[1].includes(e)).map(F).join(", ") + " (" + nOk + " expressions) : elles sont équivalentes. Vérification " + T[4] + ".",
          { ctx: "compte-justes-" + T[3], guide: [GR("Teste chaque expression avec des valeurs simples (" + T[4] + ") : combien donnent le bon résultat ?", nOk, nOk + " expressions.")],
            traps: [TR(5 - nOk, "Tu as compté les expressions fausses."), TR(1, "Plusieurs écritures différentes peuvent être justes : elles sont équivalentes."), TR(nOk === 4 ? 3 : nOk + 1, "Une des expressions comptées ne donne pas le bon résultat : teste-la avec des valeurs.")] });
        x.shownOk = true; x.compte = true; return x; }, /* 10.12 (lecture critique ch. 5, n° 3) : comptage → pas de message générique « signe » */
      () => { const a = R.int(2, 6), b = R.int(2, 9), c = R.int(2, 5); if (a === c) return null;
        if (R.rand() < 0.5) return QC("Programme de calcul : choisis un nombre " + F("n") + " ; multiplie-le par " + a + " ; ajoute " + b + " ; multiplie le résultat par " + c + ". Quelle expression donne le résultat ?",
          [[F(c + "(" + a + "n + " + b + ")"), ""], [F(a + "n + " + b + " \\cdot " + c), "Sans parenthèses, seul " + b + " serait multiplié par " + c + "."], [F(c + " \\cdot " + a + "n + " + b), "On ajoute " + b + " AVANT de multiplier par " + c + " : il faut des parenthèses."], [F(a + "(n + " + b + ") \\cdot " + c), "On multiplie " + F("n") + " par " + a + " avant d'ajouter " + b + "."]],
          "Le résultat de « " + M(a + "n + " + b) + " » est multiplié en entier par " + c + " : " + F(c + "(" + a + "n + " + b + ")") + ".", { ctx: "programme" });
        return QC("Quel programme de calcul correspond à l'expression " + F(c + "(n + " + b + ") - " + a) + " ?",
          [["Choisis " + F("n") + ", ajoute " + b + ", multiplie par " + c + ", soustrais " + a + ".", ""], ["Choisis " + F("n") + ", multiplie par " + c + ", ajoute " + b + ", soustrais " + a + ".", "Ça, c'est " + F(c + "n + " + b + " - " + a) + " : l'addition doit venir avant la multiplication (parenthèses)."], ["Choisis " + F("n") + ", ajoute " + b + ", soustrais " + a + ", multiplie par " + c + ".", "Ça, c'est " + F(c + "(n + " + b + " - " + a + ")") + " : le " + a + " n'est pas multiplié."], ["Choisis " + F("n") + ", soustrais " + a + ", ajoute " + b + ", multiplie par " + c + ".", "Ça, c'est " + F(c + "(n - " + a + " + " + b + ")") + "."]],
          "Les parenthèses se calculent d'abord : on ajoute " + b + ", puis on multiplie par " + c + ", et on soustrait " + a + " à la fin.", { ctx: "programme-inverse" }); },
    ],
  };
  const INP = [
    () => { const a = R.int(12, 18), b = pk([30, 40, 50]), c = a + R.int(5, 8), m = R.int(3, 5), n0 = Math.floor(b / (c - a)) + 1;
      return P("Une salle de sport propose deux formules (prix en CHF, " + F("m") + " = nombre de mois) : formule A, " + F(a + "m + " + b) + " ; formule B, " + F(c + "m") + ".", [["a) Prix de la formule A pour " + m + " mois", a * m + b], ["b) Prix de la formule B pour " + m + " mois", c * m], ["c) Combien de francs coûte un mois de plus avec la formule B ?", c], ["d) À partir de combien de mois la formule A est-elle moins chère ?", n0]],
        ["Remplace m par " + m + ".", F(b) + " est payé une seule fois (inscription) ; chaque mois coûte " + a + " CHF avec A et " + c + " CHF avec B.", "Chaque mois, B coûte " + (c - a) + " CHF de plus que A : il faut rattraper les " + b + " CHF d'inscription."],
        "a) " + F(a + " \\cdot " + m + " + " + b + " = " + (a * m + b)) + " ; b) " + F(c + " \\cdot " + m + " = " + c * m) + " ; c) " + c + " CHF (le coefficient de m) ; d) " + F(b + " \\div " + (c - a) + " \\approx " + dec(+(b / (c - a)).toFixed(2))) + " : dès " + n0 + " mois."); },
  ];

  // ======================= litequiv : expressions équivalentes (11FA2.05) =======================
  const VF = (lvl) => { /* vrai ou faux justifié : [énoncé (TeX), vrai ?, justification, x où les deux membres sont égaux (faux seulement), x contre-exemple, valeurs] */
    const k = R.int(2, 6), a = R.int(2, 5), b = R.int(2, 6), m = R.int(2, 4), n = m === 2 ? 3 : R.int(2, 3);
    const P2 = [
      ["(a - b)^2 = (b - a)^2", true, "les deux membres se développent en " + F("a^2 - 2ab + b^2")],
      ["-(x - " + k + ") = " + k + " - x", true, "le signe − change le signe de chaque terme : " + F("-x + " + k)],
      ["(x + " + k + ")(x - " + k + ") = x^2 - " + k * k, true, "c'est la 3e identité remarquable"],
      ["(x + " + k + ")^2 = x^2 + " + k * k, false, "", 0, 1, [(1 + k) ** 2, 1 + k * k], [k * k, k * k]],
      ["(" + a + "x)^2 = " + a + "x^2", false, "", 0, 1, [a * a, a], [0, 0]],
      ["x^{" + m + "} \\cdot x^{" + n + "} = x^{" + m * n + "}", false, "", 1, 2, [2 ** (m + n), 2 ** (m * n)], [1, 1]],
      ["(x - " + k + ")^2 = x^2 - " + k * k, false, "", k, 0, [k * k, -k * k], [0, 0]],
    ];
    const P3 = [
      ["(x + " + k + ")^2 - (x - " + k + ")^2 = " + 4 * k + "x", true, "en développant : " + F("x^2 + " + 2 * k + "x + " + k * k + " - x^2 + " + 2 * k + "x - " + k * k + " = " + 4 * k + "x")],
      ["x(x + " + k + ") - " + k + "(x + " + k + ") = x^2 - " + k * k, true, "en développant : " + F("x^2 + " + k + "x - " + k + "x - " + k * k + " = x^2 - " + k * k)],
      ["(x + " + a + ")(x + " + b + ") = x^2 + " + (a + b) + "x + " + a * b, true, "en développant : " + F("x^2 + " + b + "x + " + a + "x + " + a * b)],
      ["(x + " + k + ")^3 = x^3 + " + k ** 3, false, "", 0, 1, [(1 + k) ** 3, 1 + k ** 3], [k ** 3, k ** 3]],
      ["(x + " + a + ")(x + " + b + ") = x^2 + " + a * b + "x + " + (a + b), false, "", 1, 2, [(2 + a) * (2 + b), 4 + 2 * a * b + a + b], [(1 + a) * (1 + b), 1 + a * b + a + b]],
      ["(2x + " + k + ")^2 = 4x^2 + " + k * k, false, "", 0, 1, [(2 + k) ** 2, 4 + k * k], [k * k, k * k]],
    ].filter((s) => !(s[0].includes("(x + " + a + ")(x + " + b + ")") && a === b));
    const S = pk(lvl === 3 ? P3 : P2);
    if (S[0].includes("(x + " + a + ")(x + " + b + ")") && (a + b === a * b)) return null;
    const ok = S[1] ? "Vrai : " + S[2] + "." : "Faux : pour " + F("x = " + S[4]) + ", le membre de gauche vaut " + F(S[5][0]) + " et celui de droite " + F(S[5][1]) + ".";
    const essai = S[1] ? "Vrai : on a essayé avec un exemple, et les deux membres donnent le même résultat." : "Vrai : pour " + F("x = " + S[3]) + ", les deux membres valent " + F(S[6][0]) + ".";
    const opts = [[ok, ""], [essai, S[1] ? "La conclusion est juste, mais un essai ne prouve rien : il faut le montrer pour toutes les valeurs (en développant)." : "Un essai qui marche ne prouve rien : pour " + F("x = " + S[4]) + ", on trouve " + F(S[5][0]) + " et " + F(S[5][1]) + "."],
      [(S[1] ? "Faux" : "Faux") + " : les deux membres ne s'écrivent pas de la même façon.", S[1] ? "Deux écritures différentes peuvent être équivalentes : " + S[2] + "." : "La conclusion est juste, mais pas la raison : deux écritures différentes peuvent être équivalentes. Il faut un contre-exemple."],
      ["On ne peut pas savoir : il faudrait essayer toutes les valeurs.", S[1] ? "Le calcul littéral (développer) le montre pour toutes les valeurs à la fois." : "Un seul contre-exemple suffit pour montrer que c'est faux."]];
    return QC("Vrai ou faux ? " + F(S[0]) + " pour toutes les valeurs de " + (S[0].includes("a - b") ? F("a") + " et de " + F("b") : F("x")) + ". Choisis la réponse correctement justifiée.", opts,
      S[1] ? "C'est vrai : " + S[2] + ". Un essai ne suffit pas pour le prouver." : "C'est faux : un seul contre-exemple suffit. Pour " + F("x = " + S[4]) + " : " + F(S[5][0]) + " et " + F(S[5][1]) + ". Attention : pour " + F("x = " + S[3]) + ", les deux membres sont égaux, mais un essai qui marche ne prouve rien.",
      { ctx: lvl === 3 ? "vrai-faux-3" : "vrai-faux" }); };
  const compte = (lvl) => { /* combien d'expressions sont égales à (px ∓ q)² pour tout x ? */
    const p = lvl === 3 ? R.int(2, 4) : 1, q = R.int(2, 7), plus = R.rand() < 0.5, s = plus ? " + " : " - ", o = plus ? " - " : " + ";
    const px = (p === 1 ? "" : p) + "x", p2 = (p === 1 ? "" : p * p) + "x^2";
    const cible = "(" + px + s + q + ")^2";
    const ok = [p2 + s + 2 * p * q + "x + " + q * q, plus ? "(" + q + " + " + px + ")^2" : "(" + q + " - " + px + ")^2", q * q + s + 2 * p * q + "x + " + p2, "(" + px + o + q + ")^2" + s + 4 * p * q + "x"];
    const ko = [p2 + " - " + q * q, p2 + " + " + q * q, p2 + s + p * q + "x + " + q * q, "(" + px + " - " + q + ")(" + px + " + " + q + ")", p2 + s + 2 * p * q + "x - " + q * q].concat(p > 1 ? [p + "x^2" + s + 2 * p * q + "x + " + q * q] : []);
    const nOk = R.int(2, 4), L = shuf(shuf(ok).slice(0, nOk).concat(shuf(ko).slice(0, 5 - nOk)));
    const x = QN("Parmi ces expressions, combien sont égales à " + F(cible) + " pour toutes les valeurs de " + F("x") + " ?" + L.map((e) => "<br>• " + F(e)).join(""), nOk, /* 15.12 : une expression par ligne */
      F(cible + " = " + p2 + s + 2 * p * q + "x + " + q * q) + ". Les expressions équivalentes sont celles qui se développent en cette forme : " + L.filter((e) => ok.includes(e)).map(F).join(", ") + ", soit " + nOk + " expressions.",
      { ctx: lvl === 3 ? "compte-carre3" : "compte-carre", guide: [GR("Développe " + F(cible) + " : terme constant ?", q * q, F(q + "^2 = " + q * q) + "."), GR("Coefficient de " + F("x") + " ?", plus ? 2 * p * q : -2 * p * q, F((plus ? "" : "-") + "2 \\cdot " + (p === 1 ? "" : p + " \\cdot ") + q + " = " + (plus ? 2 * p * q : -2 * p * q)) + "."), GR("Combien d'expressions se développent en " + F(p2 + s + 2 * p * q + "x + " + q * q) + " ?", nOk, nOk + ".")],
        traps: [TR(5 - nOk, "Tu as compté celles qui ne sont pas équivalentes."), TR(nOk - 1, "Il en manque une. Une expression écrite dans un autre ordre, ou un carré dont on a changé le signe de ce qui est dedans, peut être équivalente : développe chaque expression avant de l'écarter.") /* 15.12 (lecture n° 5) : message valable quelle que soit l'expression oubliée */, TR(nOk === 4 ? 3 : nOk + 1, "Une des expressions comptées n'est pas équivalente : développe-la, ou teste-la avec " + F("x = 1") + ".")] });
    x.shownOk = true; x.compte = true; return x; }; /* 10.12 (lecture critique ch. 5, n° 3 ; déjà signalé le 05.12) : « -3 » → « pas le signe » sur un comptage */
  const EQ = {
    1: [
      () => { const v = pk(["x", "a", "n"]), k = R.int(3, 7), m = R.int(2, 9) * pk([1, -1]), up = R.rand() < 0.5; if (k === Math.abs(m)) return null;
        const K = up ? k + 1 : k - 1, km = k * m, e = k + "(" + v + sg(m) + ")" + (up ? " + " : " - ") + v;
        return QC("Laquelle de ces expressions est égale à " + F(e) + " pour toutes les valeurs de " + F(v) + " ?",
          [[F(mono(K, v) + sg(km)), ""], [F(mono(K, v) + sg(m)), F(k) + " multiplie aussi " + F(m) + " : " + F(k + " \\cdot (" + m + ") = " + km) + "."], [F(mono(k, v) + sg(km)), "N'oublie pas le terme " + F((up ? "+ " : "- ") + v) + " : il se regroupe avec " + F(k + v) + "."], [F(mono(K, v) + sg(-km)), "Attention au signe : " + F(k + " \\cdot (" + m + ") = " + km) + "."]],
          "On développe et on réduit : " + F(e + " = " + k + v + sg(km) + (up ? " + " : " - ") + v + " = " + mono(K, v) + sg(km)) + ".",
          { ctx: "egale-a", guide: [GR("Coefficient de " + F(v) + " après réduction ?", K, F(k + (up ? " + 1" : " - 1") + " = " + K) + "."), GR("Terme constant ?", km, F(k + " \\cdot (" + m + ") = " + km) + ".")] }); },
      () => { const a = R.int(2, 6), t = R.int(2, 5), T = pk([["(x + " + a + ")^2", "x^2 + " + a * a, (t + a) ** 2, t * t + a * a], ["(2x)^2", "2x^2", 4 * t * t, 2 * t * t], ["(x - " + a + ")^2", "x^2 - " + a * a, (t - a) ** 2, t * t - a * a], ["x^3", "3x", t ** 3, 3 * t], [a + "(x + " + (a + 1) + ")", a + "x + " + (a + 1), a * (t + a + 1), a * t + a + 1]]);
        const d = T[2] - T[3]; if (Math.abs(d) < 2) return null;
        return QN("Les expressions " + F("A = " + T[0]) + " et " + F("B = " + T[1]) + " ne sont pas équivalentes. Calcule-les pour " + F("x = " + t) + ", puis tape " + F("A - B") + ".", d,
          "Pour " + F("x = " + t) + " : " + F("A = " + T[2]) + " et " + F("B = " + T[3]) + ", donc " + F("A - B = " + d) + ". Ce n'est pas 0 : ce seul contre-exemple suffit pour montrer que A et B ne sont pas équivalentes.",
          { ctx: "contre-exemple", guide: [GR("Valeur de " + F("A") + " pour " + F("x = " + t) + " ?", T[2], F(T[2]) + "."), GR("Valeur de " + F("B") + " ?", T[3], F(T[3]) + "."), GR(F("A - B") + " ?", d, F(T[2] + " - " + (T[3] < 0 ? "(" + T[3] + ")" : T[3]) + " = " + d) + ".")],
            traps: [TR(0, "Calcule vraiment les deux expressions : elles ne donnent pas la même valeur."), TR(-d, "On calcule A moins B."), TR(T[2] + T[3], "On demande la différence " + M("A - B") + ", pas la somme.")] }); },
      () => { const w = pk(NOMS), a = R.int(2, 6), same = R.rand() < 0.5;
        const S = pk([["(x + " + a + ")^2", "x^2 + " + a * a, 0, (x) => (x + a) ** 2, (x) => x * x + a * a], ["x^2", a + "x", a, (x) => x * x, (x) => a * x], ["(x + " + a + ")(x - " + a + ")", "x^2 - " + a + "x", a, (x) => (x + a) * (x - a), (x) => x * x - a * x]]);
        const t = same ? S[2] : R.int(1, 4) + (S[2] === 0 ? 0 : S[2]), vA = S[3](t), vB = S[4](t);
        if (!same && vA === vB) return null;
        const intro = F("A = " + S[0]) + " et " + F("B = " + S[1]) + " sont-elles équivalentes, c'est-à-dire égales pour toutes les valeurs de " + F("x") + " ? " + w + " essaie " + F("x = " + t) + " : " + (same ? "les deux valent " + F(vA) + "." : "on trouve " + F("A = " + vA) + " et " + F("B = " + vB) + ".") + (same ? " Cet essai suffit-il à conclure ?" : " Que peut-on conclure ?");
        /* 15.12 (lecture critique 11e ch5 du 14.12, grave n° 1) : « Que peut-on conclure ? » avec le choix « pas équivalentes »
           déclaré faux alors que le piège donnait le contre-exemple → la question porte sur CET essai ; les messages ne donnent plus
           de valeurs (l'élève ne peut pas en déduire une autre conclusion). */
        const opts = same ? [["Non : un essai qui donne la même valeur ne permet pas de conclure.", ""], ["Oui : cet essai prouve que A et B sont équivalentes.", "Un essai réussi ne prouve rien : il faudrait la même valeur pour TOUTES les valeurs de " + F("x") + "."], ["Oui : cet essai prouve que A et B ne sont pas équivalentes.", "Cet essai donne deux valeurs égales : il ne montre aucune différence. Pour montrer « pas équivalentes », il faut une valeur qui donne deux résultats différents."]]
          : [["A et B ne sont pas équivalentes : un seul contre-exemple suffit.", ""], ["On ne peut pas conclure : il faut essayer d'autres valeurs.", "Deux expressions équivalentes ont la même valeur pour TOUS les " + F("x") + " : une seule valeur qui donne deux résultats différents suffit."], ["A et B sont équivalentes.", "Pour " + F("x = " + t) + ", elles ne donnent pas la même valeur : elles ne peuvent pas être équivalentes."]];
        return QC(intro, opts, same ? "On ne peut rien conclure de cet essai : deux expressions qui ne sont pas équivalentes peuvent donner la même valeur pour un " + F("x") + ". Pour trancher, on développe, ou on essaie d'autres valeurs. (Ici, un deuxième essai, " + F("x = " + (S[2] + 1)) + ", donne " + F("A = " + S[3](S[2] + 1)) + " et " + F("B = " + S[4](S[2] + 1)) + " : c'est ce deuxième essai qui montre qu'elles ne sont pas équivalentes.)" /* 14.12 (lecteur critique 11e ch5) : le corrigé concluait « pas équivalentes » pour la réponse « Rien pour l'instant » */ : "Deux valeurs différentes pour un même " + F("x") + " : c'est un contre-exemple, A et B ne sont pas équivalentes.",
          { ctx: same ? "un-essai" : "conclure" }); },
    ],
    2: [
      () => compte(2),
      () => { const a = R.int(2, 7), k = R.int(2, 6), m = R.int(2, 8), K = k + 1, km = k * m;
        const Fm = pk([
          /* 10.12 (lecture critique ch. 5, n° 9 : l'intrus était « la seule expression avec un terme en x ») : les équivalentes sont écrites
             sous des formes à développer (dont des termes en x qui s'annulent), l'intrus peut être développé ou factorisé. */
          [["(x + " + a + ")(x - " + a + ")", "(" + a + " - x)(-" + a + " - x)", "x(x + " + a + ") - " + a + "(x + " + a + ")", "(x - " + a + ")^2 + " + 2 * a + "x - " + 2 * a * a, "-" + a * a + " + x^2"], [["(x - " + a + ")^2", "Elle se développe en " + F("x^2 - " + 2 * a + "x + " + a * a) + "."], ["(" + a + " - x)(" + a + " + x)", "Elle vaut " + F(a * a + " - x^2") + " : c'est l'opposé des autres."], ["x^2 + " + 2 * a + "x - " + a * a, "Elle n'est égale à aucune des autres : pour " + F("x = 1") + ", elle vaut " + F(1 + 2 * a - a * a) + " et les autres " + F(1 - a * a) + "."]] /* 10.12 (lecture critique ch. 5, n° 2, grave) : « essaie x = 0 » ne départageait pas (−a² des deux côtés) */, "x^2 - " + a * a],
          [["(x + " + a + ")^2", "x^2 + " + 2 * a + "x + " + a * a, "(-" + a + " - x)^2", "x(x + " + 2 * a + ") + " + a * a, "(x + " + 2 * a + ")^2 - " + 2 * a + "x - " + 3 * a * a], [["x^2 + " + a * a, "Il manque le terme " + F(2 * a + "x") + " : " + F("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + "."], ["x^2 + " + a + "x + " + a * a, "Le terme du milieu est " + F("2 \\cdot " + a + "x = " + 2 * a + "x") + "."], ["(x + " + a + ")(x - " + a + ")", "Elle vaut " + F("x^2 - " + a * a) + "."]], "x^2 + " + 2 * a + "x + " + a * a],
          [[k + "(x - " + m + ") + x", K + "x - " + km, "x - " + km + " + " + k + "x", K + "(x - " + m + ") + " + m], [[K + "x - " + m, F(k) + " multiplie aussi " + F(m) + "."], [K + "x - " + K * m, "Elle vaut " + F(K + "(x - " + m + ")") + ", sans le " + F("+ " + m) + "."], [k + "x - " + km, "Il manque le terme " + F("+ x") + "."]], K + "x - " + km],
        ]);
        const eqv = shuf(Fm[0]).slice(0, 3), [intr, why] = pk(Fm[1]);
        return QC("Trois de ces expressions sont équivalentes. Laquelle est l'intrus ?", [[F(intr), ""]].concat(eqv.map((e) => [F(e), "Celle-ci est équivalente aux autres : elle se développe en " + F(Fm[2]) + "."])),
          "Les trois autres se développent en " + F(Fm[2]) + ". L'intrus est " + F(intr) + " : " + why, { ctx: "intrus" }); },
      () => VF(2),
    ],
    3: [
      () => compte(3),
      /* 17.12 (lecture critique 11e ch. 5, n° 4 et n° 5) : « Trouve k » n'était que développer et réduire, et le pas à pas montrait
         « 4x − 8 » sans le x² − 4 ni le −(x² − 4x + 4). Les quatre variantes deviennent des comparaisons d'aires (situation à
         traduire, plan en 1re étape, développement montré, pièges qui nomment l'erreur) ; mêmes codes de forme. */
      () => { const a = R.int(2, 6), p = R.int(2, 3), T = pk(["diff", "cst", "cstp", "lin"]);
        if (T === "diff") { const k = 4 * a, E = "(x+" + a + ")^2-(x-" + a + ")^2";
          return QN("Deux carrés ont pour côtés " + F("(x + " + a + ")" ) + " cm" + " et " + F("(x - " + a + ")" ) + " cm" + ", avec " + F("x > " + a) + ". Quel que soit " + F("x") + ", l'aire du grand carré dépasse celle du petit de " + F("k \\cdot x") + " cm². Trouve " + F("k") + ".", k,
            "Différence des aires : " + F("(x + " + a + ")^2 - (x - " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + 2 * a + "x + " + a * a + ") = " + k + "x") + ". Donc " + F("k = " + k) + ".",
            { ctx: "trouve-k-diff", guide: [GX("Plan : aire du grand carré moins aire du petit. Écris cette différence, sans développer :", E, F("(x + " + a + ")^2 - (x - " + a + ")^2") + "."),
              GX("Développe l'aire du petit carré " + F("(x - " + a + ")^2") + " :", "x^2-" + 2 * a + "*x+" + a * a, F("x^2 - 2 \\cdot " + a + " \\cdot x + " + a + "^2 = x^2 - " + 2 * a + "x + " + a * a) + "."),
              GR("Soustrais-la de " + F("x^2 + " + 2 * a + "x + " + a * a) + " (le « − » change chaque signe) et réduis. Que vaut " + F("k") + " ?", k, F("x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + 2 * a + "x - " + a * a + " = " + k + "x") + ", donc " + F("k = " + k) + ".")],
              traps: [TR(2 * a, "Tu n'as compté que le double produit du grand carré : celui du petit carré est soustrait, il compte aussi."), TR(0, "Tu as gardé le signe du double produit du petit carré en soustrayant : le « − » devant son aire change le signe de chacun de ses termes."), TR(2 * a * a, "Tu as additionné les derniers termes des deux carrés au lieu de les annuler : ce sont les termes en " + F("x") + " qui restent.")] }); }
        if (T === "lin") { const k = 2 * a;
          return QN("Un rectangle mesure " + F("(x + " + a + ")" ) + " cm" + " sur " + F("(x - " + a + ")" ) + " cm" + " ; un carré a pour côté " + F("(x - " + a + ")" ) + " cm" + ", avec " + F("x > " + a) + ". L'aire du rectangle dépasse celle du carré de " + F("(k \\cdot x - " + 2 * a * a + ")") + " cm². Trouve " + F("k") + ".", k,
            "Rectangle : " + F("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + " ; carré : " + F("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + ". Écart : " + F("x^2 - " + a * a + " - (x^2 - " + 2 * a + "x + " + a * a + ") = " + k + "x - " + 2 * a * a) + ". Donc " + F("k = " + k) + ".",
            { ctx: "trouve-k-lin", guide: [GX("Plan : aire du rectangle moins aire du carré. Écris cette différence, sans développer :", "(x+" + a + ")*(x-" + a + ")-(x-" + a + ")^2", F("(x + " + a + ")(x - " + a + ") - (x - " + a + ")^2") + "."),
              GX("Aire du rectangle, développée (identité remarquable) :", "x^2-" + a * a, F("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + "."),
              GX("Aire du carré, développée :", "x^2-" + 2 * a + "*x+" + a * a, F("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + "."),
              GR("Soustrais (le « − » change chaque signe) et réduis. Que vaut " + F("k") + " ?", k, F("x^2 - " + a * a + " - x^2 + " + 2 * a + "x - " + a * a + " = " + k + "x - " + 2 * a * a) + ", donc " + F("k = " + k) + ".")],
              traps: [TR(-k, "Tu as gardé le signe du double produit du carré : le « − » devant l'aire du carré change le signe de chacun de ses termes."), TR(0, "Les " + F("x^2") + " s'annulent, mais pas les termes en " + F("x") + " : " + F("(x - " + a + ")^2") + " a un double produit."), TR(a, "Tu as oublié le 2 du double produit de " + F("(x - " + a + ")^2") + ".")] }); }
        const q = T === "cstp" ? p : 1, side = (q > 1 ? q : "") + "x + " + a, sx = (q > 1 ? q : "") + "x", L2 = (q > 1 ? q : "") + "x + " + 2 * a, c = a * a;
        if (T === "cstp" && [a, 2 * a, p].includes(c)) return null;
        return QN("Un carré a pour côté " + F("(" + side + ")" ) + " cm" + " ; un rectangle mesure " + F(sx ) + " cm" + " sur " + F("(" + L2 + ")" ) + " cm" + ". L'écart entre leurs aires ne dépend pas de " + F("x") + " : de combien de cm² l'aire du carré dépasse-t-elle celle du rectangle ?", c,
          "Carré : " + F("(" + side + ")^2 = " + (q > 1 ? q * q : "") + "x^2 + " + 2 * q * a + "x + " + c) + " ; rectangle : " + F(sx + "(" + L2 + ") = " + (q > 1 ? q * q : "") + "x^2 + " + 2 * q * a + "x") + ". Les " + F("x^2") + " et les termes en " + F("x") + " s'annulent : l'écart vaut toujours " + F(c) + " cm².",
          { ctx: "trouve-k-" + T, guide: [GX("Plan : aire du carré moins aire du rectangle. Écris cette différence, sans développer :", "(" + side.replace(/(\d)x/, "$1*x") + ")^2-" + sx.replace(/(\d)x/, "$1*x") + "*(" + L2.replace(/(\d)x/, "$1*x") + ")", F("(" + side + ")^2 - " + sx + "(" + L2 + ")") + "."),
            GX("Aire du carré, développée :", (q > 1 ? q * q + "*" : "") + "x^2+" + 2 * q * a + "*x+" + c, F("(" + side + ")^2 = " + (q > 1 ? q * q : "") + "x^2 + " + 2 * q * a + "x + " + c) + "."),
            GR("Retire l'aire du rectangle, " + F((q > 1 ? q * q : "") + "x^2 + " + 2 * q * a + "x") + ". Que reste-t-il ?", c, F((q > 1 ? q * q : "") + "x^2 + " + 2 * q * a + "x + " + c + " - " + (q > 1 ? q * q : "") + "x^2 - " + 2 * q * a + "x = " + c) + ".")],
            traps: [TR(-c, "Tu as changé le signe du dernier terme du carré : seule l'aire du rectangle est soustraite."), TR(2 * q * a, "Tu as gardé le coefficient de " + F("x") + " : les termes en " + F("x") + " s'annulent, cherche ce qui reste."), TR(0, "Tu as oublié le dernier terme de " + F("(" + side + ")^2") + ", le carré de " + F(a) + ".")] }); },
      () => { const [a, d] = pk([[4, 2], [6, 4], [4, 8], [6, 9], [6, 3], [6, 12], [8, 16], [6, 18]]), x0 = (a * a) / d, minus = R.rand() < 0.5, b = 2 * a + d, ans = minus ? -x0 : x0, sm = minus ? "-" : "";
        if ([a, b, 2, 1].includes(x0)) return null;
        const A = "(x " + (minus ? "-" : "+") + " " + a + ")^2", B = "x^2 " + (minus ? "-" : "+") + " " + b + "x";
        return QN("Les expressions " + F("A = " + A) + " et " + F("B = " + B) + " ne sont pas équivalentes. Pour quelle valeur de " + F("x") + " prennent-elles pourtant la même valeur ?", ans,
          F("A = x^2 " + (minus ? "-" : "+") + " " + 2 * a + "x + " + a * a) + ". " + F("A = B") + " : les " + F("x^2") + " s'annulent, il reste " + F(sm + 2 * a + "x + " + a * a + " = " + sm + b + "x") + ", donc " + F(a * a + " = " + sm + d + "x") + " et " + F("x = " + ans) + ". Vérification : " + F("A = B = " + (ans + (minus ? -a : a)) ** 2) + ".",
          { ctx: "meme-valeur", guide: [GR("Développe " + F("A") + " : coefficient de " + F("x") + " ?", minus ? -2 * a : 2 * a, F(sm + "2 \\cdot " + a + " = " + sm + 2 * a) + "."), GR("Il reste " + F(a * a + " = " + sm + d + "x") + " : " + F("x") + " ?", ans, F("x = " + ans) + ".")],
            traps: [TR(-ans, "Attention au signe en isolant " + F("x") + "."), TR(minus ? -a * a / b : a * a / b, "Tu as oublié le double produit en développant " + F(A) + " : il y a un terme en " + F("x") + "."), TR(a, "Ce n'est pas la valeur qui annule une parenthèse : il faut résoudre " + F("A = B") + ".")] }); },
      () => VF(3),
    ],
  };
  const EQP = [
    () => { const a = R.int(2, 6), t = R.int(2, 5), A = (t + a) ** 2 - t * t;
      return P("On compare " + F("A = (x + " + a + ")^2 - x^2") + " et " + F("B = " + a + "(2x + " + a + ")") + ".", [["a) Valeur de A pour " + M("x = " + t), A], ["b) Valeur de B pour " + M("x = " + t), a * (2 * t + a)], ["c) Coefficient de " + M("x") + " dans A réduite", 2 * a], ["d) Terme constant de A réduite", a * a]],
        ["Remplace x par " + t + " (parenthèse d'abord).", F("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + "."],
        "a) " + F((t + a) + "^2 - " + t + "^2 = " + A) + " ; b) " + F(a + " \\cdot " + (2 * t + a) + " = " + a * (2 * t + a)) + " ; c), d) " + F("A = " + 2 * a + "x + " + a * a + " = B") + " : A et B sont équivalentes (le calcul le prouve, l'essai seul ne suffisait pas)."); },
    () => { const k = R.int(2, 5), t = R.int(2, 4), A = (t + k) ** 2, B = t * t + k * k;
      return P(pk(NOMS) + " affirme que " + F("(x + " + k + ")^2 = x^2 + " + k * k) + " pour tout " + F("x") + ".", [["a) Valeur de (x + " + k + ")² pour x = 0", k * k], ["b) Valeur de x² + " + k * k + " pour x = 0", k * k], ["c) Valeur de (x + " + k + ")² pour x = " + t, A], ["d) Valeur de x² + " + k * k + " pour x = " + t, B]],
        ["Pour x = 0, les deux valent " + k * k + " : est-ce une preuve ?", "Un seul contre-exemple suffit pour montrer que c'est faux."],
        "a) et b) " + F(k * k) + " : l'essai marche, mais ne prouve rien ; c) " + F(A) + " ; d) " + F(B) + " : c'est un contre-exemple, l'affirmation est fausse (il manque " + F(2 * k + "x") + ")."); },
  ];

  reg([
    { id: "litecr", theme: "fa", label: "Règles et conventions d'écriture", ex: "3 \\cdot x \\cdot x \\cdot y = 3x^2y", CH: [11], lv: EC, probs: ECP,
      hint: "On n'écrit pas le signe · devant une lettre ; le nombre se place devant, les lettres ensuite (ordre alphabétique) ; des lettres égales multipliées s'écrivent avec un exposant : x · x · x = x³. L'exposant ne porte que sur ce qui le précède : 3x² = 3 · x · x, mais (3x)² = 9x².",
      lesson: ["Règles et conventions d'écriture", "Une expression littérale s'écrit de façon courte, avec des règles que tout le monde suit.",
        "On n'écrit pas le signe de multiplication devant une lettre ou une parenthèse : \\(3 \\cdot x = 3x\\), \\(2 \\cdot (x + 1) = 2(x + 1)\\). Le coefficient (le nombre) se place devant, puis les lettres dans l'ordre alphabétique : \\(y \\cdot 4 \\cdot x = 4xy\\). Un produit de lettres égales s'écrit avec un exposant : \\(x \\cdot x \\cdot x = x^3\\). On n'écrit ni le coefficient 1 ni l'exposant 1 : \\(1x = x\\), \\(-1x = -x\\). Un exposant ne porte que sur ce qui le précède immédiatement : \\(3x^2 = 3 \\cdot x \\cdot x\\), alors que \\((3x)^2 = 9x^2\\) et \\(-x^2 = -(x^2)\\). Vocabulaire du monôme \\(-5a^2b\\) : coefficient \\(-5\\), partie littérale \\(a^2b\\), degré \\(2 + 1 = 3\\) ; deux monômes semblables ont la même partie littérale.",
        ["\\(2 \\cdot a \\cdot (-3) \\cdot b \\cdot a = -6a^2b\\) : coefficient \\(-6\\), degré 3.", "Pour \\(x = -2\\) : \\(-3x^2 = -3 \\cdot 4 = -12\\), mais \\((-3x)^2 = 36\\)."],
        "\\(x \\cdot x = x^2\\) mais \\(x + x = 2x\\) : on multiplie ou on additionne, ce n'est pas la même écriture."],
      comps: ["Écrire un produit sous forme conventionnelle ; coefficient, partie littérale, degré, monômes semblables", "Lire une expression (où porte l'exposant, le signe −) ; exprimer une grandeur par un monôme ; degré d'un polynôme", "Calculer en plusieurs étapes : aire d'un pavé, valeur à deux lettres, problème inverse"], /* 11.12 : niveaux de la grille de difficulté */
      act: { retiens: { regle: "Coefficient devant, lettres ensuite dans l'ordre alphabétique ; \\(x \\cdot x = x^2\\) ; pas de 1 inutile. L'exposant ne porte que sur ce qui le précède : \\(3x^2 = 3 \\cdot x \\cdot x\\).", exemple: ["\\(2 \\cdot a \\cdot (-3) \\cdot b \\cdot a = -6a^2b\\).", "Degré de \\(-6a^2b\\) : \\(2 + 1 = 3\\) (somme des exposants).", /* 17.12 (lecture critique 11e ch. 5, n° 1 et 2) : monôme manquant hors des tirages du N3 (multiplicateur négatif, |m| ≤ 5) ; quotient de monômes et valeur d'un monôme (−4y² pour y = −2) préparés, nombres hors des tirages */ "Monôme manquant : \\(\\ldots \\cdot 3ab^2 = 24a^4b^3\\) : \\(24 \\div 3 = 8\\), exposants \\(4 - 1 = 3\\) et \\(3 - 2 = 1\\), c'est \\(8a^3b\\).", "Quotient : \\(18a^3b^2 \\div 6ab = 3a^2b\\) (on divise les coefficients, on soustrait les exposants).", "Valeur de \\(-3a^2\\) pour \\(a = -5\\) : le carré ne porte que sur \\(a\\), \\(-3 \\cdot (-5)^2 = -3 \\cdot 25 = -75\\)."], piege: "\\(x + x = 2x\\), mais \\(x \\cdot x = x^2\\)." },
        /* 15.12 (lecture du 14.12, n° 9 : monôme manquant, niveau 3) */
        plus: [/* 17.12 (lecture critique 11e ch. 5, grave n° 1) : nombres hors des tirages du N3 (k ≤ 5, |m| ≤ 5), l'exemple ne résout plus la question */ { d: "Par quel monôme faut-il multiplier \\(6a^2b\\) pour obtenir \\(-42a^3b^4\\) ? Il s'écrit \\(k a b^3\\) : tape \\(k\\).", ans: -7, ok: "\\(-42 \\div 6 = -7\\) ; pour chaque lettre, on soustrait les exposants : \\(a^3 \\div a^2 = a\\), \\(b^4 \\div b = b^3\\). C'est \\(-7ab^3\\).", no: "Divise les coefficients : \\((-42) \\div 6\\). Attention au signe." }],
        predict: { q: "\\(2x \\cdot 3x\\) s'écrit…", choices: ["\\(6x^2\\)", "\\(6x\\)", "\\(5x^2\\)"], good: 0, why: "On multiplie les coefficients (\\(2 \\cdot 3 = 6\\)) et les lettres (\\(x \\cdot x = x^2\\))." },
        defis: ["Écris \\(4 \\cdot y \\cdot (-2) \\cdot y \\cdot y\\) sous la forme \\(k y^3\\) : tape \\(k\\).", "Tape le degré du monôme \\(5a^2 \\cdot b \\cdot a\\)."],
        play: toi(["Multiplie les nombres : 4 · (−2).", "Écris d'abord le monôme : a² · a = a³, puis ajoute l'exposant de b."], [W(-8, "4 · (−2) = −8 : \\(-8y^3\\)."), W(4, "5a³b : degré 3 + 1 = 4.")]) } },
    { id: "litinterp", theme: "fa", label: "Interpréter une expression littérale", ex: "2L + 2l \\to \\text{périmètre}", CH: [11], lv: IN, probs: INP,
      hint: "Remplace les lettres par ce qu'elles représentent et lis l'expression comme une phrase : 2L + 2l, c'est deux longueurs et deux largeurs, donc le tour du rectangle. Pour vérifier, essaie avec des nombres simples.",
      lesson: ["Interpréter une expression littérale", "Une expression littérale raconte un calcul : on peut la lire dans la situation.",
        "Chaque lettre représente une grandeur (une longueur, un prix, un âge, un nombre entier). Pour interpréter une expression, on lit chaque morceau dans la situation : dans un rectangle de longueur \\(L\\) et de largeur \\(l\\), \\(2L + 2l\\) additionne deux longueurs et deux largeurs (le périmètre), \\(L \\cdot l\\) est l'aire. Dans une formule comme \\(P = 2{,}5k + 6\\), le coefficient \\(2{,}5\\) dit de combien \\(P\\) augmente quand \\(k\\) augmente de 1, et \\(6\\) est la part fixe. Pour choisir la bonne expression, on vérifie avec des valeurs simples, et on fait attention aux parenthèses : « le double de \\(n + 1\\) » s'écrit \\(2(n + 1)\\).",
        ["Avec \\(n\\) entier : \\(2n + 1\\) est un nombre impair ; \\(n(n + 1)\\) est le produit de deux entiers consécutifs.", "\\(P = 2{,}5k + 6\\) : passer de 10 à 14 km fait augmenter le prix de \\(4 \\cdot 2{,}5 = 10\\) CHF."],
        "Une partie fixe (inscription, prise en charge) n'est payée qu'une fois : elle n'est pas multipliée."],
      comps: ["Dire ce que représente une expression (figure, nombre entier)", "Interpréter une expression (prix, âges) ; choisir l'expression d'une situation ; sens d'un coefficient", "Traduire un programme ou une situation en expression ; compter les expressions justes"], /* 11.12 : niveaux de la grille de difficulté */
      act: { retiens: { regle: "On lit l'expression dans la situation, morceau par morceau. Un coefficient dit de combien le résultat change quand la lettre augmente de 1 ; un terme seul est une part fixe.", exemple: ["Rectangle : \\(2L + 2l\\) = périmètre, \\(L \\cdot l\\) = aire.", "\\(P = 2{,}5k + 6\\) : chaque km coûte 2,50 CHF, la prise en charge 6 CHF.", /* 17.12 (lecture critique 11e ch. 5, n° 1 et 2) : nombres hors des tirages du N3 ; entiers consécutifs préparés */ "Deux valeurs : 4 jours → 62 CHF, 9 jours → 122 CHF ; \\(a = 60 \\div 5 = 12\\), puis \\(b = 62 - 4 \\cdot 12 = 14\\).", "Si \\(n\\) est un entier, alors \\(n - 1\\) le précède et \\(n + 1\\) le suit : \\((n - 1) + n + (n + 1) = 3n\\) est la somme de trois entiers consécutifs.", "Deux programmes : \\(3x - 5 = 2(x + 1)\\) donne \\(x = 7\\)."], piege: "\\(2n + 1\\) (le nombre qui suit le double) n'est pas \\(2(n + 1)\\) (le double du nombre qui suit)." },
        predict: { q: "Un rectangle a pour longueur L et pour largeur l. Que représente \\(L \\cdot l\\) ?", choices: ["son aire", "son périmètre", "sa diagonale"], good: 0, why: "Longueur fois largeur : c'est l'aire. Le périmètre est \\(2L + 2l\\)." },
        defis: ["Un taxi coûte \\(P = 2{,}5k + 6\\) CHF pour \\(k\\) km. Tape de combien le prix augmente quand on passe de 10 km à 14 km.", "Avec \\(n = 7\\), tape la valeur de \\(n(n + 1)\\) (le produit de deux entiers consécutifs)."],
        play: toi(["4 km de plus, à 2,50 CHF chacun ; les 6 CHF ne changent pas.", "7 · 8."], [W(10, "4 · 2,5 = 10 CHF : la prise en charge ne compte qu'une fois."), W(56, "7 · 8 = 56.")]),
        /* 15.12 (lecture du 14.12, n° 8 : a et b à partir de deux valeurs, deux programmes égaux, niveau 3) */
        plus: [/* 17.12 (lecture critique 11e ch. 5, grave n° 1) : contexte et nombres hors des tirages du N3 (vélo, 2 h et 5 h) */ { d: "Location de kayak : \\(P = a \\cdot h + b\\). Pour 3 h, on paie 47 CHF ; pour 7 h, 87 CHF. Tape \\(a\\), le prix d'une heure.", ans: 10, ok: "4 h de plus coûtent \\(87 - 47 = 40\\) CHF : \\(a = 40 \\div 4 = 10\\). Puis \\(b = 47 - 3 \\cdot 10 = 17\\).", no: "De 3 h à 7 h : combien d'heures de plus, et combien de CHF de plus ?" },
          { d: "Programme A : « × 3, puis − 5 ». Programme B : « + 1, puis × 2 ». Pour quel nombre donnent-ils le même résultat ?", ans: 7, ok: "\\(3x - 5 = 2(x + 1) = 2x + 2\\), donc \\(x = 7\\) : \\(3 \\cdot 7 - 5 = 16\\) et \\(2 \\cdot 8 = 16\\).", no: "Écris les deux expressions, \\(3x - 5\\) et \\(2(x + 1)\\), puis cherche quand elles sont égales." }] } },
    { id: "litequiv", theme: "fa", label: "Reconnaître des expressions équivalentes", ex: "(x - 3)^2 = (3 - x)^2", CH: [11], lv: EQ, probs: EQP,
      hint: "Deux expressions sont équivalentes si elles ont la même valeur pour TOUTES les valeurs des lettres : on le montre en développant et en réduisant les deux. Pour montrer qu'elles ne le sont pas, un seul contre-exemple suffit. Un essai qui marche ne prouve rien.",
      lesson: ["Reconnaître des expressions équivalentes", "Deux expressions sont équivalentes si elles donnent la même valeur pour toutes les valeurs de \\(x\\)." /* 12.12 (commentaire lecon-litequiv : « sont-elles équivalentes de manière générale ») : « pour toutes les valeurs de x » dit partout */,
        "Pour montrer que deux expressions sont équivalentes, on les développe et on les réduit : si on obtient la même forme réduite, elles sont égales pour toutes les valeurs. Exemple : \\((x - 3)^2 = x^2 - 6x + 9\\) et \\((3 - x)^2 = 9 - 6x + x^2\\) : équivalentes. Pour montrer que deux expressions ne sont pas équivalentes, il suffit d'UNE valeur qui donne deux résultats différents (un contre-exemple) : pour \\(x = 1\\), \\((x + 3)^2 = 16\\) mais \\(x^2 + 9 = 10\\). Attention : un essai qui donne la même valeur ne prouve rien (pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent toutes deux 9).",
        ["\\(2(x + 3) - x\\), \\(x + 6\\) et \\(3x - (2x - 6)\\) sont équivalentes : toutes se réduisent à \\(x + 6\\).", "\\(2x + 3\\) et \\(5x\\) : pour \\(x = 0\\), 3 et 0. Pas équivalentes."],
        "\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque le terme \\(6x\\)."],
      comps: ["Reconnaître une expression équivalente ; un essai réussi ne prouve rien", "Contre-exemple numérique ; trouver l'intrus ; vrai ou faux justifié", /* 11.12 : niveaux de la grille de difficulté */ "Compter les expressions équivalentes ; trouver une forme équivalente"],
      act: { retiens: { regle: "Équivalentes : égales pour toutes les valeurs de \\(x\\), donc même forme réduite (on développe et on réduit). Pas équivalentes : un seul contre-exemple suffit. Un essai qui marche ne prouve rien.", exemple: ["\\((x - 3)^2\\) et \\((3 - x)^2\\) : toutes deux \\(x^2 - 6x + 9\\).", "\\((x + 3)^2\\) et \\(x^2 + 9\\) pour \\(x = 1\\) : 16 et 10.", "« Pour quelle valeur \\(A = B\\) ? » : on développe et on résout, \\((x + 3)^2 = x^2 + 15\\) donne \\(6x + 9 = 15\\), \\(x = 1\\).", "Trouver \\(k\\) : on développe et on réduit, \\((x + 4)^2 - x(x + 8) = 16\\)."], piege: "Pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent 9 : ça ne prouve pas qu'elles sont équivalentes." },
        /* 15.12 (lecture du 14.12, n° 8 : « pour quelle valeur A = B », « trouve k », niveau 3) : exemples dans le Retiens ci-dessous */
        predict: { q: "Pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent toutes deux 9. Sont-elles équivalentes, c'est-à-dire égales pour toutes les valeurs de \\(x\\) ?", choices: ["non", "oui"], good: 0, why: "Essaie \\(x = 1\\) : 16 et 10. Un seul contre-exemple suffit pour dire « non ». L'essai \\(x = 0\\), lui, ne prouvait rien." } /* 15.12 (lecture du 14.12, grave n° 1) : sans 3e choix, qui reprenait l'argument même de la question 1-3 */, /* 14.12 (lecteur critique 11e ch5) : le 3e choix « on ne peut rien dire d'autre » était juste au sens de l'essai x = 0, et déclaré faux */
        /* 10.12 : le Visualise « tuyaux » (déplacé ici, n° 7 de la lecture critique) montre (x + 3)² et x² + 9 pour x = 1 : le
           premier défi prend un autre couple, pour ne pas afficher sa réponse avant la question. */
        defis: ["Tape la valeur de \\((x + 2)^2 - (x^2 + 4)\\) pour \\(x = 3\\).", "\\((x + 5)^2 - (x - 5)^2\\) est équivalente à \\(k \\cdot x\\). Tape \\(k\\)."],
        play: toi(["(3 + 2)² = 25 et 3² + 4 = 13.", "Développe : (x² + 10x + 25) − (x² − 10x + 25)."], [W(12, "25 − 13 = 12, pas 0 : elles ne sont pas équivalentes."), W(20, "10x + 10x = 20x : k = 20.")]),
        plus: [{ d: "\\(A = (x + 3)^2\\) et \\(B = x^2 + 15\\) ne sont pas équivalentes. Pour quelle valeur de \\(x\\) ont-elles pourtant la même valeur ?", ans: 1, ok: "\\(A = x^2 + 6x + 9\\). \\(A = B\\) : les \\(x^2\\) s'annulent, \\(6x + 9 = 15\\), \\(x = 1\\) (\\(A = B = 16\\)).", no: "Développe A, écris \\(A = B\\) : les \\(x^2\\) s'annulent ; résous." },
          { d: "\\((x + 4)^2 - x(x + 8)\\) ne dépend pas de \\(x\\) : elle vaut un nombre \\(k\\). Tape \\(k\\).", ans: 16, ok: "\\(x^2 + 8x + 16 - (x^2 + 8x) = 16\\).", no: "Développe les deux morceaux ; le « − » change les signes de \\(x(x + 8)\\) développé." }] } },
  ]);
  if (typeof ORDRE !== "undefined" && ORDRE.CO) Object.assign(ORDRE.CO, { litecr: 42.2, litinterp: 42.4, litequiv: 42.6 });
  if (typeof ORDRE_THEME !== "undefined" && ORDRE_THEME.CO_BY) Object.assign(ORDRE_THEME.CO_BY, { litecr: { 11: "11C05" }, litinterp: { 11: "11C05" }, litequiv: { 11: "11C05" } });
  const JS = globalThis.JJ_SUB && globalThis.JJ_SUB["CO.11C05"];
  if (JS && JS[0] && !JS[0].ids.includes("litecr")) JS[0].ids.splice(1, 0, "litecr", "litinterp", "litequiv");
  /* 11.12 (/contenu, DIFFICULTÉ DES NIVEAUX de 11e, grille tools/grille_difficulte.md) : niveaux recomposés en 11e (entrée VARX
     f.co = [11], f.only ; ailleurs ces notions gardent leur tirage) : N1 = lire, reconnaître (une étape) ; N3 = calculs en
     plusieurs étapes, traduction d'un énoncé. Rapport : tools/archive/contenu_difficulte11_10-12.md. */
  if (typeof VARX !== "undefined") {
    const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    const old = (id, lv, ctxs) => () => { const h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = GEN[id](lv); } catch (e) { q = null; } if (q && h(q.ctx)) return q; } return null; };
    const add11 = (id, lv, fns) => { const f = () => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) { q.co = [11]; return q; } } return GEN[id](lv); };
      f.co = [11]; f.only = true; f.lv11 = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).filter((g) => !(g.only && g.co && g.co.includes(11))).concat([f]); };
    // litecr N3 : aire totale d'un pavé (trois sortes de faces, à réduire) ; valeur d'un polynôme à deux lettres (conventions et signes)
    const litPave = () => { const k1 = R.int(2, 5), k2 = R.int(2, 5), k3 = R.int(2, 6); if (k1 === k2) return null;
      const A = 2 * k1 * k2, B = 2 * (k1 + k2) * k3, e = A + "*a^2+" + B + "*a*b";
      return red(QX("Un pavé droit a pour dimensions " + F(k1 + "a") + ", " + F(k2 + "a") + " et " + F(k3 + "b") + ". Exprime l'aire totale de ses six faces, réduite.", e,
        "Faces : " + F(k1 + "a \\cdot " + k2 + "a = " + k1 * k2 + "a^2") + ", " + F(k1 + "a \\cdot " + k3 + "b = " + k1 * k3 + "ab") + ", " + F(k2 + "a \\cdot " + k3 + "b = " + k2 * k3 + "ab") + ", chacune deux fois : " + F("2(" + k1 * k2 + "a^2 + " + k1 * k3 + "ab + " + k2 * k3 + "ab) = " + A + "a^2 + " + B + "ab") + ".",
        { ctx: "aire-pave", guide: [GX("Aire de la face " + F(k1 + "a") + " sur " + F(k2 + "a") + " (un monôme) :", k1 * k2 + "*a^2", F(k1 * k2 + "a^2") + "."), GX("Aires des faces " + F(k1 + "a") + " sur " + F(k3 + "b") + " et " + F(k2 + "a") + " sur " + F(k3 + "b") + ", additionnées et réduites :", (k1 + k2) * k3 + "*a*b", F(k1 * k3 + "ab + " + k2 * k3 + "ab = " + (k1 + k2) * k3 + "ab") + "."),
          GX("Aire totale (chaque face compte deux fois), réduite :", e, F(A + "a^2 + " + B + "ab") + ".")],
          traps: [TX(k1 * k2 + "*a^2+" + (k1 + k2) * k3 + "*a*b", "Ce sont trois faces : chaque face a sa face opposée, de même aire."), TX(k1 * k2 * k3 + "*a^2*b", "C'est le volume ; on demande l'aire des faces.")] })); };
    const litVal2 = () => { const a = R.int(2, 3), b = R.int(2, 4), t1 = -a * a * b, t2 = -2 * a * b * b, t3 = -a * a * b * b, v = t1 + t2 + t3;
      return QN("Calcule " + F("-x^2y + 2xy^2 - (xy)^2") + " pour " + F("x = -" + a) + " et " + F("y = " + b) + ".", v,
        F("-(-" + a + ")^2 \\cdot " + b + " + 2 \\cdot (-" + a + ") \\cdot " + b + "^2 - ((-" + a + ") \\cdot " + b + ")^2 = " + t1 + " " + (t2 < 0 ? "- " + -t2 : "+ " + t2) + " - " + -t3 + " = " + v) + ".",
        { ctx: "valeur-2l", guide: [GR("Premier terme " + F("-x^2y") + " : l'exposant porte seulement sur " + F("x") + ". Valeur ?", t1, F("-(" + a * a + ") \\cdot " + b + " = " + t1) + "."),
          GR("Deuxième terme " + F("2xy^2") + " ?", t2, F("2 \\cdot (-" + a + ") \\cdot " + b * b + " = " + t2) + "."), GR("Troisième terme " + F("-(xy)^2") + " ?", t3, F("-(" + -a * b + ")^2 = " + t3) + "."), GR("Total ?", v, F(v) + ".")],
          traps: [TR(v - 2 * t1, F("-x^2") + " : on élève " + F("x") + " au carré, puis on prend l'opposé ; " + F("-(-" + a + ")^2 = -" + a * a) + "."), TR(v - 2 * t3, "Le carré de " + F("xy") + " est positif ; le « − » devant le change en négatif.")] }); };
    const litInv = () => { const k = R.int(2, 4), m = R.int(1, 3), v = pk(["a", "b", "y"]), e = k ** 3 + "*" + v + "^" + 3 * m, ar = k + "*" + v + (m > 1 ? "^" + m : "");
      const vm = (c, p) => F(c + v + (p > 1 ? "^{" + p + "}" : ""));
      return red(QX("L'aire d'une face d'un cube vaut " + vm(k * k, 2 * m) + ". Exprime le volume de ce cube par un monôme, écrit le plus simplement possible.", e,
        "La face est un carré : " + F("(" + k + v + (m > 1 ? "^{" + m + "}" : "") + ")^2 = " + k * k + v + "^{" + 2 * m + "}") + ", donc l'arête mesure " + vm(k, m) + ". Volume : " + F("(" + k + v + (m > 1 ? "^{" + m + "}" : "") + ")^3 = " + k ** 3 + v + "^{" + 3 * m + "}") + ".",
        { ctx: "cube-inverse", guide: [GR("Quel nombre, élevé au carré, donne " + F(k * k) + " ?", k, F(k + "^2 = " + k * k) + "."), GX("L'arête du cube (le monôme dont le carré est " + vm(k * k, 2 * m) + ") :", ar, vm(k, m) + " : en élevant au carré, on double l'exposant."),
          GX("Le volume (arête au cube) :", e, vm(k ** 3, 3 * m) + ".")],
          traps: [TX(k ** 3 + "*" + v + "^" + (m + 2), "Au cube, on multiplie l'exposant par 3 (" + F("(" + v + "^{" + m + "})^3 = " + v + "^{" + 3 * m + "}") + "), on ne lui ajoute pas 2."), TX(3 * k + "*" + v + "^" + 3 * m, "Tu as multiplié le coefficient par 3 : il est au cube (multiplié trois fois par lui-même)."), TX(k ** 3 * 6 + "*" + v + "^" + 3 * m, "C'est un volume, pas une aire totale.")] })); };
    add11("litecr", 1, [old("litecr", 1, ["choix-ecriture"]), old("litecr", 1, ["partie-litterale"]), old("litecr", 1, ["ecrire-court"]), old("litecr", 1, ["degre"]), old("litecr", 2, ["semblable", "semblable-oppose"])]);
    add11("litecr", 2, [old("litecr", 2, ["erreur"]), old("litecr", 2, ["ecrire-long"]), old("litecr", 2, ["lire-*"]), old("litecr", 3, ["degre-poly"]), old("litecr", 3, ["monome-*"]), old("litecr", 3, ["quelle-vaut"]), () => litVal2() /* 15.12 */]);
    add11("litinterp", 1, [old("litinterp", 1, ["sens-cercle", "sens-cube"]), old("litinterp", 1, ["sens-rect"]), old("litinterp", 2, ["sens-entiers"])]);
    /* 11.12 (/contenu, passage « N1 mâché », grille du 11.12 : décision structurelle 2, pas de choix multiple au N3) :
       litecr N3 + monôme manquant (problème inverse) ; litinterp : les choix multiples du N3 passent au N2, N3 = réponses
       construites (programme réduit, périmètre à écrire, formule retrouvée à partir de deux prix) ; litequiv : N1 = une seule
       règle (développer ou réduire, choix), « égale à 7(a + 2) + a » (deux règles) et le vrai / faux à choisir au N2. */
    const litMonManq = () => { const k = R.int(2, 5), p = R.int(1, 3), q = R.int(1, 2), r = R.int(1, 3), t = R.int(0, 2), m = nz(-5, 5); if (Math.abs(m) < 2) return null;
      const A = [["a", p], ["b", q]], Mm = [["a", r], ["b", t]], C = [["a", p + r], ["b", q + t]], e = mP(m, Mm);
      return red(QX("Par quel monôme faut-il multiplier " + F(mT(-k, A)) + " pour obtenir " + F(mT(-k * m, C)) + " ?", e,
        "Coefficient : " + F(dec(-k * m) + " : (" + -k + ") = " + m) + " ; exposants : on soustrait (" + F("a^{" + (p + r) + "} : a^{" + p + "} = a^{" + r + "}") + (t ? ", " + F("b^{" + (q + t) + "} : b^{" + q + "} = b^{" + t + "}") : ", " + F("b") + " a déjà le bon exposant") + "). Le monôme cherché est " + F(mT(m, Mm)) + ".",
        { ctx: "monome-manquant", guide: [GR("Plan : coefficient, puis chaque lettre. Par quel nombre multiplier " + F(-k) + " pour obtenir " + F(-k * m) + " ?", m, F(m) + "."), GX("Le monôme cherché (exposants : on soustrait) :", e, F(mT(m, Mm)) + ".")],
          traps: [TX(mP(-m, Mm), "Attention au signe : " + F("(" + -k + ") \\cdot (" + m + ") = " + -k * m) + "."), TX(mP(m, [["a", p + r + p], ["b", q + t + q]]), "En multipliant, on ADDITIONNE les exposants : pour trouver le monôme manquant, on les soustrait.")] })); };
    const interpProg = () => { const a = R.int(2, 5), b = R.int(2, 9), c = R.int(2, 4), d = R.int(1, 12); if (c * b === d) return null; const e = a * c + "*n" + (c * b - d > 0 ? "+" : "") + (c * b - d);
      return red(QX("Programme de calcul : « Choisis un nombre " + F("n") + ". Multiplie-le par " + a + ". Ajoute " + b + ". Multiplie le résultat par " + c + ". Soustrais " + d + ". » Écris le résultat en fonction de " + F("n") + ", réduit.", e,
        F(c + "(" + a + "n + " + b + ") - " + d + " = " + a * c + "n + " + c * b + " - " + d + " = " + a * c + "n" + sg(c * b - d)) + ".",
        { ctx: "programme-red", guide: [GX("Plan : traduis le programme dans l'ordre ; le résultat qu'on multiplie va entre parenthèses :", c + "*(" + a + "*n+" + b + ")-" + d, F(c + "(" + a + "n + " + b + ") - " + d) + "."), GX("Développe et réduis :", e, F(a * c + "n" + sg(c * b - d)) + ".")],
          traps: [TX(a * c + "*n+" + (b - d), "On multiplie TOUT le résultat par " + c + " : le " + b + " aussi."), TX(a + "*n+" + (c * b - d), "Le " + c + " multiplie aussi " + F(a + "n") + ".")] })); };
    const interpRect = () => { const k = pk([2, 3]), b = R.int(2, 9), e = (2 * k + 2) + "*x+" + 2 * b;
      return red(QX("Un rectangle a une largeur de " + F("x") + " cm ; sa longueur mesure " + b + " cm de plus que " + (k === 2 ? "le double" : "le triple") + " de sa largeur. Écris son périmètre (en cm), réduit.", e,
        "Longueur : " + F(k + "x + " + b) + " ; périmètre : " + F("2(x + " + k + "x + " + b + ") = " + (2 * k + 2) + "x + " + 2 * b) + ".",
        { ctx: "perim-rel", guide: [GX("Plan : la longueur d'abord. Longueur ?", k + "*x+" + b, F(k + "x + " + b) + "."), GX("Périmètre = 2 · (largeur + longueur), réduit :", e, F((2 * k + 2) + "x + " + 2 * b) + ".")],
          traps: [TX((k + 1) + "*x+" + b, "Ça, c'est un demi-périmètre : multiplie par 2."), TX("x*(" + k + "*x+" + b + ")", "Ça, c'est l'aire. Le périmètre est la longueur du tour.")] })); };
    const interpInv = () => { const [nom, u, v, a, b, x1, x2] = pk([["un forfait de téléphone", "m", "mois", R.int(9, 25), 10 * R.int(2, 8), 3, 6], ["la location d'un vélo électrique", "h", "heures", R.int(12, 18), R.int(10, 20), 2, 5], ["un abonnement de fitness", "m", "mois", R.int(35, 60), 10 * R.int(5, 9), 2, 4]]);
      const P1 = a * x1 + b, P2 = a * x2 + b, e = a + "*" + u + "+" + b;
      return red(QX("Le prix de " + nom + " est de la forme " + F("P = a \\cdot " + u + " + b") + " (en CHF ; " + F(u) + " = nombre de " + v + ", " + F("b") + " = frais fixes). Pour " + x1 + " " + v + ", on paie " + P1 + " CHF ; pour " + x2 + " " + v + ", " + P2 + " CHF. Écris " + F("P") + " en fonction de " + F(u) + ".", e,
        "En " + (x2 - x1) + " " + v + " de plus, on paie " + F(P2 + " - " + P1 + " = " + (P2 - P1)) + " CHF de plus, donc " + F("a = " + (P2 - P1) + " : " + (x2 - x1) + " = " + a) + " ; " + F("b = " + P1 + " - " + a + " \\cdot " + x1 + " = " + b) + ". Donc " + F("P = " + a + u + " + " + b) + ".",
        { ctx: "coef-inverse", guide: [GR("Plan : " + F("a") + " (prix par unité) d'abord. De combien le prix augmente-t-il entre " + x1 + " et " + x2 + " " + v + " ?", P2 - P1, F(P2 - P1) + " CHF."), GR(F("a") + " = ?", a, F((P2 - P1) + " : " + (x2 - x1) + " = " + a) + "."), GR("Pour " + x1 + " " + v + ", que vaut la partie " + F("a \\cdot " + u) + " (sans les frais fixes) ?", a * x1, F(a + " \\cdot " + x1 + " = " + a * x1) + " CHF."), GR(F("b") + " = ?", b, F(P1 + " - " + a * x1 + " = " + b) + "."), GX(F("P") + " en fonction de " + F(u) + " :", e, F(a + u + " + " + b) + ".")],
          traps: [TX((P2 - P1) + "*" + u + "+" + b, F(P2 - P1) + " CHF, c'est pour " + (x2 - x1) + " " + v + " de plus : divise pour avoir le prix d'une unité."), TX(P1 / x1 + "*" + u, "Il y a des frais fixes : le prix n'est pas proportionnel au nombre de " + v + ".")] })); };
    /* 13.12 (enseignant, carte 9 du tri 11e : « écrire d'abord un vrai N3 litinterp, puis descendre programme-red au N2 ») :
       deux programmes de calcul à traduire seul, puis à comparer (pour quel nombre donnent-ils le même résultat ?). */
    const interpDeuxProg = () => { for (let t = 0; t < 400; t++) { const a = R.int(2, 4), b = R.int(1, 6), c = R.int(2, 3), d = R.int(1, 9), f = R.int(2, 9), e = R.int(1, 9), A1 = a * c, A0 = c * b - d, num = f * e - A0, den = A1 - f;
        if (!den || num % den) continue; const n0 = num / den; if (!n0 || Math.abs(n0) > 12 || n0 === 1 || A0 === 0 || [a, b, c, d, e, f].includes(Math.abs(n0))) continue; /* réponse jamais lisible dans l'énoncé */
        const exA = A1 + "*n" + (A0 > 0 ? "+" : "") + A0, exB = f + "*n+" + f * e, sA = A1 + "n" + sg(A0), sB = f + "n + " + f * e, dT = den === 1 ? "n" : den === -1 ? "-n" : den + "n";
        return QN("Programme A : « Choisis un nombre. Multiplie-le par " + a + ". Ajoute " + b + ". Multiplie le résultat par " + c + ". Soustrais " + d + ". »<br>Programme B : « Choisis un nombre. Ajoute " + e + ". Multiplie le résultat par " + f + ". »<br>Quel nombre faut-il choisir au départ pour que les deux programmes donnent le même résultat ?", n0,
          "On note " + F("n") + " le nombre de départ. A : " + F(c + "(" + a + "n + " + b + ") - " + d + " = " + sA) + " ; B : " + F(f + "(n + " + e + ") = " + sB) + ". Même résultat : " + F(sA + " = " + sB) + (den === 1 ? "" : ", " + F(dT + " = " + num)) + ", " + F("n = " + n0) + ". Contrôle : A donne " + F(A1 * n0 + A0) + " et B donne " + F(f * (n0 + e)) + ".",
          { ctx: "programmes-egaux", guide: [GX("Plan : on note " + F("n") + " le nombre de départ et on écrit chaque programme en fonction de " + F("n") + ". Programme A, réduit :", exA, F(c + "(" + a + "n + " + b + ") - " + d + " = " + sA) + "."),
            GX("Programme B, réduit :", exB, F(f + "(n + " + e + ") = " + sB) + "."), GR("Résous " + F(sA + " = " + sB) + " : " + F("n") + " = ?", n0, (den === 1 ? "" : F(dT + " = " + num) + ", ") + F("n = " + n0) + ".")],
            traps: [TR(A1 * n0 + A0, "C'est le résultat commun des deux programmes ; on demande le nombre de départ."), TR((f * e - (b - d)) / (A1 - f), "« Multiplie le résultat par " + c + " » multiplie tout ce qui précède, le " + b + " ajouté compris : " + F(c + "(" + a + "n + " + b + ")") + ".")],
            /* 13.12 (session principale, relecture des N3 neufs) : indice propre (celui de la notion parlait du périmètre d'un rectangle) */
            hint: "Écris chaque programme avec n : « multiplie le résultat » met des parenthèses autour de tout ce qui précède. Puis égale les deux expressions et résous l'équation." }); } return null; };
    /* 15.12 (lecture du 14.12, n° 10 : « égale à 6(y + 7) » est du niveau 9e) : k(b − v), la bonne réponse écrite dans un autre ordre (−kv + kb) */
    const eqDev = () => { const k = R.int(2, 7), b = R.int(2, 9), v = pk(["x", "a", "y"]); if (k === b) return null;
      return QC("Laquelle de ces expressions est égale à " + F(k + "(" + b + " - " + v + ")") + " pour toutes les valeurs de " + F(v) + " ?", [[F("-" + k + v + " + " + k * b), ""], [F(k + v + " - " + k * b), "Tu as inversé les signes : détermine le signe de chaque produit (" + F(k + " \\cdot " + b) + ", puis " + F(k + " \\cdot (-" + v + ")") + ")." /* 17.12 (lecture 11e ch. 5, n° 3 : le message désignait la bonne proposition) */], [F(k * b + " - " + v), "Le " + k + " multiplie aussi " + F(v) + "."], [F("-" + k + v + " + " + b), "Le " + k + " multiplie aussi le " + b + "."]],
        "On développe : " + F(k + "(" + b + " - " + v + ") = " + k * b + " - " + k + v) + ", qu'on peut écrire " + F("-" + k + v + " + " + k * b) + " (on peut changer l'ordre des termes, chacun avec son signe).", { ctx: "egale-dev", guide: [] }); };
    const eqRed = () => { const a = R.int(2, 7), b = R.int(2, 9), c = R.int(2, 6), v = pk(["x", "a", "n"]);
      return QC("Laquelle de ces expressions est égale à " + F(a + v + " + " + b + " + " + c + v) + " ?", [[F((a + c) + v + " + " + b), ""], [F((a + b + c) + v), "On n'additionne pas un nombre et un terme en " + F(v) + "."], [F(a + v + " + " + (b + c)), "Le " + c + " est un terme en " + F(v) + " : il va avec " + F(a + v) + "."], [F((a + c) + v + "^2 + " + b), "En additionnant " + F(a + v) + " et " + F(c + v) + ", l'exposant ne change pas."]],
        "On réduit les termes semblables : " + F(a + v + " + " + c + v + " = " + (a + c) + v) + ".", { ctx: "egale-red", guide: [] }); };
    /* 15.12 (/contenu 11C05, lecture du 14.12, grave n° 2) : valeur-2l (calcul plus long) au N2 ; N3 = pave-hauteur (problème inverse). */
    const litPaveH = () => { const k = R.int(2, 4), m = R.int(2, 5), p = R.int(0, 1), q = R.int(1, 2), H = [["a", p], ["b", q]], V = [["a", 2 + p], ["b", q]], c = k * k * m;
      return red(QX("Un pavé droit a une base carrée de côté " + F(k + "a") + " et un volume de " + F(mT(c, V)) + ". Exprime sa hauteur par un monôme, écrit le plus simplement possible.", mP(m, H),
        "Aire de la base : " + F("(" + k + "a)^2 = " + k * k + "a^2") + ". Hauteur = volume ÷ aire de la base : " + F(mT(c, V) + " \\div " + k * k + "a^2 = " + mT(m, H)) + " (on divise les coefficients, on soustrait les exposants).",
        { ctx: "pave-hauteur", guide: [GX("Plan : volume = aire de la base · hauteur. Aire de la base (un monôme) :", k * k + "*a^2", F("(" + k + "a)^2 = " + k * k + "a^2") + "."), GR("Coefficient de la hauteur : " + F(c + " \\div " + k * k) + " = ?", m, F(m) + "."), GX("La hauteur (exposants : on soustrait) :", mP(m, H), F(mT(m, H)) + ".")],
          traps: [TX(mP(k * m, [["a", 1 + p], ["b", q]]), "La base est un CARRÉ : son aire est " + F("(" + k + "a)^2") + ", pas " + F(k + "a") + "."), TX(mP(m, [["a", 4 + p], ["b", q]]), "On divise : les exposants se soustraient, ils ne s'additionnent pas."), TX(mP(c / k, [["a", 1 + p], ["b", q]]), "L'aire de la base est " + F(k * k + "a^2") + " : le coefficient aussi est au carré.")] })); };
    add11("litecr", 3, [litPave, litPaveH, litInv, litMonManq]);
    add11("litinterp", 2, [old("litinterp", 1, ["sens-prix", "sens-age"]), old("litinterp", 2, ["coef-*"]), old("litinterp", 2, ["quelle-expr-entiers", "quelle-expr-taxi"]), old("litinterp", 3, ["sens-*"]), old("litinterp", 3, ["programme-inverse"]),
      old("litinterp", 3, ["programme"]), old("litinterp", 2, ["quelle-expr-cinema", "quelle-expr-rectangle"]), old("litinterp", 3, ["compte-justes-*"]), interpProg]);
    /* 15.12 (/contenu 11C05) : 4e vrai N3 de litinterp — lire la formule à l'envers (part fixe, puis coefficient). */
    const interpQte = () => { const C = pk([["taxi", "Un taxi", "k", "kilomètres", "km"], ["velo", "La location d'un vélo électrique", "h", "heures", "h"], ["fitness", "Un abonnement de fitness", "m", "mois", "mois"]]);
      const [a, b, n] = C[0] === "taxi" ? [pk([2.5, 3, 3.5]), R.int(5, 8), 2 * R.int(3, 10)] : C[0] === "velo" ? [R.int(8, 15), R.int(10, 20), R.int(2, 7)] : [R.int(40, 80), 10 * R.int(6, 10), R.int(3, 11)];
      const P = +(a * n + b).toFixed(2), da = dec(a);
      return QN(C[1] + " coûte " + F("P = " + da + C[2] + " + " + b) + " CHF, où " + F(C[2]) + " est le nombre de " + C[3] + ". " + pk(NOMS) + " a payé " + F(dec(P)) + " CHF. À combien de " + C[3] + " ce prix correspond-il ?", n,
        "Le terme " + b + " est la part fixe, payée une fois : il reste " + F(dec(P) + " - " + b + " = " + dec(+(P - b).toFixed(2))) + " CHF pour les " + C[3] + ", à " + da + " CHF chacun : " + F(dec(+(P - b).toFixed(2)) + " \\div " + da + " = " + n) + ".",
        { ctx: "coef-quantite", guide: [GR("Plan : on retire d'abord la part fixe. Combien reste-t-il pour les " + C[3] + " (CHF) ?", +(P - b).toFixed(2), F(dec(P) + " - " + b + " = " + dec(+(P - b).toFixed(2))) + "."), GR("Nombre de " + C[3] + " ?", n, F(dec(+(P - b).toFixed(2)) + " \\div " + da + " = " + n) + ".")],
          traps: [TR(+(P / a).toFixed(2), "La part fixe de " + b + " CHF n'est payée qu'une fois : retire-la avant de diviser."), TR(+((P + b) / a).toFixed(2), "La part fixe est déjà comprise dans le prix payé : on la RETIRE.")] }); };
    add11("litinterp", 3, [interpRect, interpInv, interpDeuxProg, interpQte]); /* 13.12 (enseignant, carte 9) : programme-red (traduire puis développer, deux étapes) au N2 après l'écriture de programmes-egaux */ /* 12.12 (audit de difficulté 11e) : « combien sont justes ? » (reconnaître, sans écrire) au N2 */
    add11("litequiv", 1, [old("litequiv", 1, ["conclure"]), old("litequiv", 1, ["un-essai"]), eqDev, eqRed]);
    add11("litequiv", 2, [old("litequiv", 1, ["contre-exemple"]), old("litequiv", 2, ["intrus"]), old("litequiv", 2, ["compte-carre"]), old("litequiv", 2, ["vrai-faux"]), old("litequiv", 1, ["egale-a"]), old("litequiv", 3, ["vrai-faux-3"]), old("litequiv", 3, ["compte-carre3"]) /* 12.12 (règle exécutable, tri des cas douteux) */]);
    add11("litequiv", 3, [old("litequiv", 3, ["meme-valeur"]), old("litequiv", 3, ["trouve-k-*"])]);
  }
})();
/* 14.12 (lectures de nuit, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : le premier pas de CETTE question, sans calcul tout fait ni résultat. */
/* 17.12 (lecture critique 11e ch. 5, n° 6 : « le dernier terme de l'élève » au lieu de Yanis) : les indices des formes « Trouve l'erreur »
   nomment le camarade de l'énoncé (« de Yanis », « d'Inès ») ; « de l'élève » seulement si l'énoncé ne commence pas par un prénom. */
indicesForme("litecr", {
  "monome-triangle": "Aire d'un triangle = base · hauteur ÷ 2 : multiplie les deux monômes, puis divise le coefficient par 2.",
  "lire-pc2": "Le carré porte sur toute la parenthèse : calcule d'abord ce qu'il y a dedans (signe compris), puis élève au carré.",
  "pave-hauteur": "Volume = aire de la base · hauteur : calcule d'abord l'aire de la base carrée.",
  "ecrire-court": "Regroupe les nombres d'un côté (avec leur signe) et les lettres de l'autre ; une lettre répétée devient une puissance.",
  "degre": "Écris d'abord le monôme simplement (exposant de chaque lettre), puis additionne les exposants.",
  "partie-litterale": "La partie littérale, ce sont seulement les lettres avec leurs exposants : compte combien de fois chaque lettre apparaît.",
  "choix-ecriture": "Trois facteurs négatifs : quel est le signe du produit ? Et l'exposant de x ?",
  "semblable-oppose": "Un monôme semblable a la même partie littérale ; seul le coefficient change.",
  "semblable": "Un monôme semblable a la même partie littérale ; seul le coefficient change.",
  "ecrire-long": "Multiplie tous les nombres avec leur signe, puis additionne les exposants de chaque lettre.",
  "erreur": "Pour chaque égalité, demande-toi sur quoi porte le carré : sur tout le produit, ou seulement sur la lettre ?",
  "degre-poly": "Calcule le degré de chaque terme (somme des exposants de ses lettres) ; le degré du polynôme est le plus grand.",
  "lire-mc2": "Le carré porte seulement sur la lettre : calcule le carré du nombre négatif, puis multiplie par le coefficient avec son signe.",
  "monome-cube-vol": "Volume d'un cube = arête au cube : le cube porte sur le nombre et sur la lettre.",
  "lire-mix": "Dans le terme « −lettre² », le carré porte seulement sur la lettre ; remplace-la par le nombre entre parenthèses.",
  "quelle-vaut": "Pour chaque expression, regarde sur quoi porte le carré, puis calcule pour x donné.",
  "monome-cube-aire": "Un cube a six faces carrées : aire d'une face = arête au carré.",
  "monome-pave": "Volume d'un pavé = produit des trois dimensions : multiplie les nombres, puis les lettres.",
  "lire-c3": "Le cube porte seulement sur la lettre : calcule le cube du nombre négatif (son signe reste), puis multiplie.",
  "valeur-2l": "Calcule terme par terme ; regarde sur quoi porte chaque exposant avant de remplacer.",
  "monome-manquant": "Le monôme cherché est le quotient : divise les coefficients, puis soustrais les exposants lettre par lettre.",
  "aire-pave": "Un pavé a trois paires de faces identiques : calcule l'aire de chaque sorte de face, puis additionne-les deux fois.",
  "cube-inverse": "Trouve d'abord l'arête : quel monôme, au carré, donne l'aire d'une face ?",
});
indicesForme("litinterp", {
  "coef-inverse": "Commence par a, le prix d'une unité : de combien le prix augmente-t-il entre les deux situations, et pour combien d'unités ?",
  "coef-quantite": "Retire d'abord la part fixe du prix payé ; ce qui reste correspond aux unités.",
  "sens-rect": "Lis l'expression comme une phrase : deux longueurs et deux largeurs, c'est le tour de quoi ?",
  "programme-red": "Écris chaque étape avec n ; « multiplie le résultat » met des parenthèses autour de ce qui précède.",
  "perim-rel": "Écris d'abord la longueur avec x, puis le périmètre (deux longueurs et deux largeurs).",
});
indicesForme("litequiv", {
  "egale-dev": "Le facteur devant la parenthèse multiplie chacun des termes à l'intérieur.",
  "un-essai": "Un seul essai où les valeurs sont égales suffit-il à prouver l'égalité pour TOUTES les valeurs de x ?",
  "egale-red": "Regroupe les termes qui contiennent la lettre ; le nombre seul ne se mélange pas à eux.",
  "conclure": "Une seule valeur de x où les résultats diffèrent suffit à montrer qu'elles ne sont pas équivalentes.",
  "contre-exemple": "Remplace x par la valeur donnée dans A et dans B, en respectant les priorités.",
  "compte-carre3": "Développe une fois l'expression de départ, puis compare chaque proposition à ce résultat.",
  "vrai-faux-3": "Pour prouver « pour toutes les valeurs », il faut un calcul littéral ; vérifie aussi les signes du développement proposé.",
  "vrai-faux": "Développe les deux carrés, ou pense que \\((b - a)\\) est l'opposé de \\((a - b)\\).",
  "compte-carre": "Développe une fois l'expression de départ, puis compare chaque proposition à ce résultat.",
  "egale-a": "Développe et réduis l'expression donnée, puis compare.",
  "intrus": "Réduis chaque expression, puis repère celle qui est différente des autres.",
  "meme-valeur": "Développe A, puis écris \\(A = B\\) : les \\(x^2\\) s'éliminent et il reste une équation simple.",
  "trouve-k-lin": "Écris l'aire du rectangle moins celle du carré, développe chacune, puis réduis : k est le coefficient de x.",
  "trouve-k-diff": "Écris la différence des deux aires, développe les deux carrés et réduis : seul un terme en x reste.",
  "trouve-k-cst": "Écris l'aire du carré moins celle du rectangle, développe et réduis : les termes en x s'éliminent.",
  "trouve-k-cstp": "Écris l'aire du carré moins celle du rectangle, développe et réduis : les termes en x s'éliminent.",
});

// @paquet 11s — 14.12 (/contenu, synthèse b4) : indices propres à chaque forme des notions de 11e et de 1re (indicesForme, src/generators.js : le premier pas de CETTE question, sans calcul tout fait ni résultat) ; « des: 11 » : servis à partir de la 11e (et en MP, en France), jamais chargés en 9e–10e (poids).
const deQui11 = (q) => { const m = /^([A-ZÉÈÎ][a-zéèëïî]+) (écrit|affirme|dit|pense)/.exec(String((q && q.q) || "")); return m ? (/^[AEIOUYÉÈÎ]/.test(m[1]) ? "d'" : "de ") + m[1] : "de l'élève"; };
indicesForme("valnum", {
  "frein-inverse": "On connaît d : remonte la formule, en défaisant d'abord le carré.",
  "frein-facteur": "Essaie avec une vitesse, puis avec le double (ou le triple) : compare les deux distances.",
  "trapeze-inverse": "Remplace ce que tu connais, puis défais les opérations en partant de la dernière (le « ÷ 2 »).",
  "pos-paren": "Remplace x par sa valeur, calcule la parenthèse, puis multiplie.",
  "pos-deux": "Remplace chaque lettre par sa valeur ; le carré passe avant la multiplication et l'addition.",
  "pos-carre": "Remplace x, calcule la parenthèse, puis élève le résultat au carré.",
  "pos-poly": "Remplace x : le carré d'abord, puis les produits, puis l'addition.",
  "deux": "Remplace a et b par leurs valeurs entre parenthèses ; le carré d'un nombre négatif est positif.",
  "cube": "Le cube d'un nombre négatif est négatif (trois facteurs négatifs) ; calcule-le avant le reste.",
  "poly": "Remplace x entre parenthèses ; calcule d'abord le carré, puis les produits avec leurs signes.",
  "lin": "Remplace x par sa valeur entre parenthèses ; attention au signe du produit.",
  "dec": "Remplace x par le décimal ; calcule d'abord son carré, puis les produits.",
  "frac": "Remplace x par la fraction entre parenthèses ; le carré porte sur le numérateur, le dénominateur et le signe.",
  "deux-images": "Quand x augmente de 1, l'expression ax + b augmente de a : trouve a à partir des deux valeurs données.",
  "trouve-k": "Calcule la partie connue de l'expression pour la valeur de x donnée ; k est ce qu'il manque pour atteindre le résultat.",
  "carre": "Remplace les lettres entre parenthèses et calcule d'abord la parenthèse, puis son carré.",
}, { des: 11 });
indicesForme("litelab", {
  "phrase-somme": "« Le … de la somme » : la somme est faite d'abord, elle va entre parenthèses.",
  "aire-fig": "Aire d'un rectangle = longueur fois largeur ; si un côté est une somme, mets-le entre parenthèses.",
  "phrase": "Lis la phrase dans l'ordre des opérations : la première calculée est celle qui est nommée à l'intérieur.",
  "consec-prod": (q) => "Les deux entiers qui " + (/suivent/.test(q.q) ? "suivent" : "précèdent") + " n s'écrivent avec n ; écris leur produit, puis développe et réduis.", /* 15.12 : « précèdent » était dit aussi pour « suivent » */
  "bordure": "Aire de l'allée = aire du grand rectangle (bassin et allée) moins aire du bassin ; l'allée ajoute sa largeur des deux côtés.",
}, { des: 11 });
indicesForme("reduire", {
  "pyramide": "Remplis d'abord la rangée du milieu (somme des deux cases du dessous), puis le sommet.",
  "isocele": "Périmètre moins base : c'est la longueur des deux côtés égaux ensemble.",
  "pos-x2": "Regroupe les termes en \\(x^2\\), puis les termes en \\(x\\) ; on additionne seulement leurs coefficients.",
  "pos-lin": "Regroupe les termes en x, puis les nombres seuls.",
  "pos-xy": "Les termes en xy et les termes en x ne sont pas semblables : regroupe chaque sorte à part.",
  "pos-ab": "Les termes en a et les termes en b ne sont pas semblables : regroupe chaque sorte à part.",
  "trois": "Regroupe tous les termes en x avec leur signe ; un « −x » compte pour −1 x.",
  "xy": "Regroupe les termes en xy d'un côté et les termes en x de l'autre, chacun avec son signe.",
  "desordre": "Repère les termes en \\(x^2\\), les termes en \\(x\\) et les nombres ; regroupe chaque sorte avec son signe, puis ordonne.",
  "erreur": "Un terme en \\(x\\) et un terme en \\(x^2\\) sont-ils semblables ? On n'additionne que les termes qui ont la même lettre et le même exposant.",
  "ab": "Regroupe les termes en a, puis les termes en b, chacun avec son signe.",
  "x2": "Regroupe les termes en \\(x^2\\), puis en \\(x\\), puis les nombres, chacun avec son signe.",
  "lin": "Regroupe les termes qui contiennent la lettre, avec leur signe, puis les nombres seuls.",
  "fractions-binomes": "Mets les deux fractions au même dénominateur ; le « − » devant la deuxième porte sur tout son numérateur.",
  "red-trou": "Le polynôme cherché est la différence entre ce qu'on veut obtenir et ce qu'on a.",
  "fractions": "Mets les deux fractions au même dénominateur, puis additionne les numérateurs.",
  "red-perim": (q) => /triangle/.test(q.q) ? "Le périmètre est la somme des trois côtés : regroupe les termes en x, puis les nombres." : "Exprime d'abord la longueur à l'aide de la largeur, puis le périmètre (deux longueurs et deux largeurs).",
}, { des: 11 });
indicesForme("distrib", {
  "aire-kx": "Aire = largeur · longueur : la largeur multiplie chacun des termes de la longueur.",
  "allees": "Imagine qu'on pousse les deux allées contre les bords : quelles sont les dimensions du rectangle qui reste ?",
  "boite": "La hauteur de la boîte est le côté du carré découpé ; chaque dimension du fond perd deux fois ce côté.",
  "simple3": "Le facteur devant la parenthèse multiplie chacun des termes à l'intérieur.",
  "double1": "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : quatre produits, puis réduis.",
  "double": "Quatre produits, chacun avec son signe ; puis regroupe les termes en x.",
  "double2": "Quatre produits, chacun avec son signe (moins par moins donne plus) ; puis regroupe les termes en x.",
  "aire-cadre": "Aire du cadre = aire du grand rectangle moins aire de la photo ; développe chacune séparément.",
  "prog-dist": "Écris chaque étape avec x ; « multiplie le résultat » met des parenthèses autour de ce qui précède.",
}, { des: 11 });
indicesForme("monomes", {
  "simple": "Multiplie les coefficients ; la lettre multipliée par elle-même devient un carré.",
  "exposants": "Multiplie les coefficients et additionne les exposants de la même lettre.",
  "signe": "Le signe d'abord (règle des signes), puis les coefficients et les exposants.",
  "deuxlettres": "Traite chaque lettre à part : additionne les exposants de a, puis ceux de b.",
  "erreur": "Regarde l'exposant de l'élève : dans un produit de même lettre, les exposants s'additionnent-ils ou se multiplient-ils ?",
  "carre": "Le carré porte sur le coefficient et sur la puissance : \\((x^n)^2\\) double l'exposant.",
  "trois": "Signe d'abord, puis coefficients, puis exposants lettre par lettre.",
  "racine": "Cherche un monôme dont le carré donne celui-ci : son coefficient au carré, et un exposant qui double.",
  "quotient": "Divise les coefficients ; pour la même lettre, on soustrait les exposants.",
  "manquant": "Le monôme cherché est le quotient du résultat par le monôme connu.",
}, { des: 11 });
indicesForme("idrem", {
  "agrandi-inverse": "Exprime l'augmentation d'aire en fonction du côté de départ (nouvelle aire moins ancienne) : elle doit valoir le nombre donné.",
  "astuce-diff": "C'est a² − b² : écris-le comme un produit de deux facteurs faciles.",
  "carre-rect": "Écris l'aire du rectangle avec \\(x\\), développe-la, puis soustrais-la de \\(x^2\\).",
  "v27-idrem-trou": "Le terme du milieu est le double produit des deux termes de la parenthèse.",
  "diff": "\\((a + b)(a - b)\\) : les deux produits croisés s'annulent, il reste \\(a^2 - b^2\\).",
  "plus": "(a + b)² donne trois termes : le carré du premier, le double produit, le carré du second.",
  "moins": "(a − b)² donne trois termes ; le double produit garde le signe « − ».",
  "erreur": (q) => "Il manque un terme dans la réponse " + deQui11(q) + " : (a + b)² en a trois, pense au double produit.",
  "coef": "Le premier terme a un coefficient : son carré porte sur le nombre et sur x.",
  "deuxlettres": "Applique (a − b)² avec a et b qui sont eux-mêmes des monômes : élève chacun au carré (nombre et lettre).",
  "diff2": "C'est \\((a - b)(a + b)\\) : il reste \\(a^2 - b^2\\), où \\(a\\) contient le coefficient de \\(x\\).",
  "completer": "Le double produit est le terme en x : quel nombre, doublé, donne son coefficient ?",
  "mental": "Écris le nombre comme une somme facile (dizaine ronde plus un petit nombre), puis utilise (a + b)².",
  "v27-idrem-carre": "Aire d'un carré = côté au carré : développe le carré de la somme avec l'identité remarquable.",
  "racines": "C'est \\((u - v)(u + v) = u^2 - v^2\\) ; le carré d'un produit avec une racine se calcule facteur par facteur.",
  "diffcarres": "Développe chaque carré séparément ; le « − » devant le deuxième change le signe de tous ses termes.",
  "agrandi": "Écris la nouvelle aire avec \\(x\\), puis soustrais l'ancienne aire \\(x^2\\).",
  "somme3": "Développe chaque produit séparément (deux identités), puis réduis.",
}, { des: 11 });
indicesForme("factor", {
  "nombre": "Cherche le plus grand nombre qui divise les deux termes, puis écris ce qui reste dans la parenthèse.",
  "lettre": "Les deux termes contiennent x : mets x en évidence (et un nombre si possible).",
  "carre": "Trois termes : vérifie si c'est le développement de (a + b)² (premier et dernier termes sont des carrés).",
  "diffcarres": "Deux carrés séparés par un « − » : c'est \\(a^2 - b^2 = (a - b)(a + b)\\).",
  "diffcarres2": "Deux carrés séparés par un « − » : de quoi chaque terme est-il le carré ?",
  "maximal1": "Mets d'abord le facteur commun en évidence, puis regarde si la parenthèse est une identité.",
  "erreur": (q) => "Développe la réponse " + deQui11(q) + " : retrouves-tu les signes de l'expression ?",
  "parenthese": "La même parenthèse apparaît dans les deux termes : c'est le facteur commun (le deuxième terme est cette parenthèse fois 1).",
  "methode": (q) => /deux carrés/.test(q.q) ? "Une différence de deux carrés : deux termes, chacun un carré, séparés par « − »." : /carré parfait/.test(q.q) ? "Un carré parfait a trois termes : le premier et le dernier sont des carrés, celui du milieu est leur double produit." : "Un facteur commun qui contient x : il faut que x soit dans CHAQUE terme.",
  "carre2": "Trois termes, le premier et le dernier sont des carrés : est-ce (a + b)² ?",
  "erreur-id": (q) => "Développe la réponse " + deQui11(q) + " : retrouves-tu l'expression de départ ? Deux carrés séparés par « − » donnent un autre produit.",
  "trinome-pos": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de x.",
  "trinome-complete": "Les deux nombres de la factorisation ont pour produit le terme constant.",
  "erreur-mise": (q) => "Développe la réponse " + deQui11(q) + " : retrouves-tu les deux termes ? Il reste quelque chose dans la parenthèse pour le terme mis en évidence en entier.",
  "diffcarres-inv": "Deux carrés séparés par un « − » : c'est \\(a^2 - b^2\\), ici dans l'ordre nombre puis \\(x\\).",
  "lettre2": "Cherche le plus grand diviseur commun des coefficients et la plus petite puissance de x commune.",
  "trinome": "Cherche deux nombres dont le produit est le terme constant et la somme le coefficient de x (attention aux signes).",
  "aire-l": "Aire restante = aire du grand carré moins aire du petit : c'est une différence de deux carrés.",
  "binome-identite": "C'est une différence de deux carrés : la parenthèse au carré joue le rôle de a.",
  "rect-perimetre": "Factorise l'aire pour faire apparaître la largeur ; l'autre facteur est la longueur.",
  "preuve-multiple": "C'est une différence de deux carrés : factorise, puis réduis chaque facteur.",
  "cube": "Mets d'abord le facteur commun en évidence, puis regarde si la parenthèse est une différence de carrés.",
  "maximal-carre": "Mets d'abord le facteur commun en évidence, puis reconnais un carré dans la parenthèse.",
  "trinome-max": "Mets d'abord le facteur commun en évidence, puis factorise le trinôme qui reste.",
  "commun-par": "Écris l'aire avec ses deux morceaux, sans développer, puis repère la parenthèse commune : l'aire du carré s'écrit avec elle deux fois.",
}, { des: 11 });
indicesForme("parenth", {
  "benefice": "Bénéfice = recette moins dépenses : chaque dépense est soustraite en entier, entre parenthèses.",
  "ecart-perim": "Calcule chaque périmètre (deux longueurs et deux largeurs), puis soustrais le second en entier.",
  "moins2": "Le « − » devant la parenthèse change le signe de chaque terme à l'intérieur.",
  "moins": "Le « − » devant la parenthèse change le signe de chaque terme, y compris celui du terme en x.",
  "moins-sans": "Le « − » devant la parenthèse change le signe de CHAQUE terme à l'intérieur, même le dernier.",
  "oppose": "L'opposé d'une somme change le signe de chacun de ses termes.",
  "emboite": "Commence par la parenthèse la plus intérieure : enlève-la, réduis, puis passe à la suivante.",
  "deux": "La première parenthèse (sans signe devant) s'enlève telle quelle ; le « − » devant la deuxième change tous ses signes.",
  "opposes": "Chaque « − » devant une parenthèse change tous les signes à l'intérieur ; puis regroupe les termes semblables.",
  "trois": "Seule la dernière parenthèse est précédée d'un « − » : c'est elle dont les signes changent.",
  "erreur": (q) => "Regarde le dernier terme " + deQui11(q) + " : le « − » devant la parenthèse change-t-il bien le signe de chaque terme ?",
  "crochets": "Réduis d'abord l'intérieur du crochet, puis enlève-le en changeant les signes.",
  "valeur": "Réduis d'abord A (parenthèses intérieures, puis crochet), puis remplace x par sa valeur.",
  "trou": "La parenthèse vaut le premier terme moins le membre de droite : écris cette différence, puis enlève la parenthèse.",
  "perim": "Troisième côté = périmètre moins la somme des deux côtés connus ; le « − » porte sur chaque côté entier.",
}, { des: 11 });
indicesForme("demoalg", {
  "impairs-trois": "Additionne les trois expressions et réduis, puis mets 3 en évidence.",
  "pair-carre": "Développe (2k)² : le carré porte sur 2 et sur k.",
  "somme-consecutifs": "Additionne les n et les nombres séparément, puis mets en évidence le facteur demandé.",
  "impairs-somme": "Additionne les deux expressions et réduis, puis mets 4 en évidence.",
  "multiples-somme": "Remplace x et y par leurs expressions, développe, puis mets en évidence le facteur commun.",
  "produit-impairs": "Développe le produit : tous les termes sauf le 1 contiennent un facteur 2.",
  "produit-pairs": "Développe le produit, puis mets 4 en évidence.",
  "carres-ecart": "Développe le premier carré et soustrais n² ; puis mets en évidence le facteur demandé.",
  "impair-carre": "Développe (2k + 1)² : tous les termes sauf le 1 contiennent un facteur 2.",
  "prog-consec": "Écris chaque étape avec \\(n\\) (pour l'entier suivant, on ajoute 1), développe et réduis avant de diviser.",
  "carres-consec": "Écris la somme des carrés de n et n + 1, développe, enlève 1, puis mets 2 en évidence.",
}, { des: 11 });
