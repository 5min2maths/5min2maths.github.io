// @paquet 9s
// @chapitre fracadd — 9e : « Qui a raison ? » sur la somme de fractions (pilote 1, 16.12)
// Pilote 1 des pistes asiatiques (16.12, cahier suivi/pistes_asie_cahier_2026-12-15.md, validé par l'enseignant) : formes de
// RÉFLEXION du cycle 9e–11e (CO), servies dans le tirage de la classe (entrée VARX de la classe, f.co + f.only), avec une part fixe :
//  · « Trouve la première ligne fausse » (ctx « ligne-fausse ») : une résolution numérotée, UNE seule erreur, les lignes
//    suivantes en sont des conséquences justes ; N2 = numéro de la ligne (choix), N3 = deux parties (pas à pas : la ligne,
//    puis la bonne solution tapée ; la question demande la bonne solution, réponse construite comme le veut la grille) ;
//  · « Qui a raison ? » (ctx « qui-a-raison », N2 seulement : au N3, pas de QCM, grille du 11.12) : deux élèves, quatre
//    réponses (A, B, les deux, aucun) à fréquence égale ; « les deux » = deux méthodes justes.
// Un message par mauvais choix, qui ne donne pas la réponse. France inchangée (formes servies en CO seulement).
// Contrôles : tests/trouve_erreur.html (section « pilote 1 », lignes vérifiées par calcul, sans passer par ce fichier).
// Poids (15.12, plafonds inchangés) : morceaux de classe, chapitres à la demande (build.py).
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], f = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const fs = (n, d) => f(n, d) + (gcd(n, d) > 1 ? " = " + frac(n, d) : "");
  const QAR = (intro, A, B, okA, okB, erA, erB, sol, g1, ctx) => { const t = okA && okB ? 3 : okA ? 1 : okB ? 2 : 4, nm = [A[0], B[0]];
    const m = [okA ? "Vérifie aussi le travail de " + nm[1] + " avant de conclure." : erA, okB ? "Vérifie aussi le travail de " + nm[0] + " avant de conclure." : erB,
      nm[0] + " et " + nm[1] + " ne trouvent pas le même résultat : ils ne peuvent pas avoir raison tous les deux.", "Refais le calcul toi-même" + (okA || okB ? " : un des deux résultats est juste." : ", puis compare.")];
    const q = { q: intro + "<br><b>" + nm[0] + "</b> : " + A[1] + "<br><b>" + nm[1] + "</b> : " + B[1] + "<br>Qui a raison ?<br>(1) " + nm[0] + "<br>(2) " + nm[1] + "<br>(3) Les deux<br>(4) Aucun des deux<br>Écris son numéro.",
      spec: { kind: "value", value: t }, sol, ctx, choix: 4, shownOk: true, hint: "Fais le calcul toi-même, puis compare avec le résultat de chacun.", traps: [1, 2, 3, 4].filter((j) => j !== t).map((j) => TRAP(j, m[j - 1])) };
    q.guide = [g1, { ask: "Qui a raison ? Écris son numéro.", spec: { kind: "value", value: t }, sol: "(" + t + ").", traps: q.traps }];
    return q; };
  const who2 = () => { const a = pk(["Lina", "Mia", "Zoé", "Inès", "Léa"]), b = pk(["Noé", "Sam", "Tom", "Yanis", "Elio"]); return R.rand() < 0.5 ? [a, b] : [b, a]; };
  const D = [[4, 6], [6, 8], [6, 9], [4, 10], [6, 10], [8, 12], [9, 12], [10, 12], [3, 6], [4, 8], [2, 6], [5, 10], [3, 12], [4, 12]];
  const fracQAR = () => { for (;;) {
    let [b, d] = pk(D); if (R.rand() < 0.5) [b, d] = [d, b];
    const a = R.int(1, b - 1), c = R.int(1, d - 1); if (gcd(a, b) > 1 || gcd(c, d) > 1) continue;
    const m = b * d / gcd(b, d), N = a * m / b + c * m / d, v = N / m, v1 = (a + c) / (b + d), v2 = (a + c) / m, S = f(a, b) + " + " + f(c, d) + " = ";
    if ([v1, v2].some((x) => Math.abs(x - v) < 1e-9) || Math.abs(v1 - v2) < 1e-9) continue;
    const C = [["c1", M(S + f(a * m / b, m) + " + " + f(c * m / d, m) + " = " + fs(N, m))], ["c2", M(S + f(a * d, b * d) + " + " + f(c * b, b * d) + " = " + fs(a * d + c * b, b * d))]];
    const W = [[M(S + fs(a + c, b + d)), "On n'additionne pas les dénominateurs : il faut d'abord un dénominateur commun."], [M(S + f(a, m) + " + " + f(c, m) + " = " + fs(a + c, m)), "En changeant le dénominateur, il faut aussi multiplier le numérateur par le même nombre."]];
    const t = R.int(1, 4), [A, B] = who2(), ok = [t === 1 || t === 3, t === 2 || t === 3], ws = R.rand() < 0.5 ? W : [W[1], W[0]], cs = R.rand() < 0.5 ? C : [C[1], C[0]];
    const x = [ok[0] ? cs[0][1] : ws[0][0], ok[1] ? cs[1][1] : ws[ok[0] ? 0 : 1][0]], er = [ws[0][1], ws[ok[0] ? 0 : 1][1]];
    return QAR(A + " et " + B + " calculent " + M(f(a, b) + " + " + f(c, d)) + ".", [A, x[0]], [B, x[1]], ok[0], ok[1], ok[0] ? "" : A + " fait une erreur : " + er[0][0].toLowerCase() + er[0].slice(1), ok[1] ? "" : B + " fait une erreur : " + er[1][0].toLowerCase() + er[1].slice(1),
      "Avec le dénominateur commun " + M(m) + " : " + M(S + f(a * m / b, m) + " + " + f(c * m / d, m) + " = " + fs(N, m)) + "." + (t === 3 ? " Les deux méthodes sont justes (dénominateur commun le plus petit, ou produit des dénominateurs puis simplification)." : t === 4 ? " Aucun des deux n'a raison." : ""),
      GS("Calcule toi-même la somme (fraction simplifiée) :", v, M(S + frac(N, m)) + "."), "qui-a-raison");
  } };
  const P1 = (globalThis.PILOTE1 = globalThis.PILOTE1 || {}); P1.fracadd = fracQAR;
  const L = VARX.fracadd && VARX.fracadd[2];
  if (L) L.forEach((g, i) => { if (!g.only || !g.co || !g.co.includes(9)) return;
    const w = () => { const p = typeof Engine !== "undefined" && Engine.curProf; if (p && p.system === "CH" && p.track !== "mp" && p.grade === 9 && R.rand() < 0.12) { const q = fracQAR(); q.co = [9]; return q; } return g(); };
    L[i] = Object.assign(w, g); });
  // Techniques (TECH : grille « Je sais… », test du Jour J) : la forme rejoint la technique qu'elle exerce, dans les classes visées
  // seulement (accesseur posé après ceux des classes, copie : les tableaux partagés ne sont pas modifiés).
  const TA = (globalThis.P1TECH = globalThis.P1TECH || ((gs, id, re, cx) => { if (typeof TECH === "undefined") return; const d0 = Object.getOwnPropertyDescriptor(TECH, id), prev = () => (d0 ? (d0.get ? d0.get.call(TECH) : d0.value) : undefined);
    Object.defineProperty(TECH, id, { configurable: true, enumerable: true, get: () => { const T = prev(), p = typeof state !== "undefined" && state && state.profile; if (!Array.isArray(T) || !p || p.system !== "CH" || p.track === "mp" || !gs.includes(p.grade)) return T;
      const k = T.findIndex((t) => re.test(t[0])); return k < 0 || T[k][1].includes(cx) ? T : T.map((t, j) => (j === k ? [t[0], t[1].concat(cx)] : t)); },
      set: (v) => Object.defineProperty(TECH, id, { value: v, writable: true, configurable: true, enumerable: true }) }); }));
  TA([9], "fracadd", /PPMC/, "qui-a-raison");
})();
// @paquet 10p
// @chapitre eq1 distrib reduire idrem — 10e et 11e : première ligne fausse (pilote 1, 16.12 ; morceau retiré hors 10e–11e, build.py)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], nz = (a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
  /* Termes [coef, degré] écrits dans l'ordre (rien n'est réduit) ; P = écriture pour Expr. Bloc : { t } terme seul, ou
     { k, t, u } = k·(t), k·(t)², k·(t)(u) (k = monôme [coef, degré]). Une résolution = blocs → développé → transposé ou
     regroupé → réduit (→ divisé) ; l'erreur d'une ligne est appliquée là, les lignes suivantes sont calculées à partir d'elle. */
  const V = ["", "x", "x^2"], A = Math.abs, J = (a) => [].concat(...a), neg = ([c, d]) => [-c, d];
  const T = (L) => L.map(([c, d], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (d ? (A(c) === 1 ? "" : A(c)) + V[d] : A(c))).join("");
  const P = (L) => L.map(([c, d]) => (c < 0 ? "-" : "+") + A(c) + (d ? "*" + V[d] : "")).join("").replace(/^\+/, "");
  const W = (bs) => bs.map((b, i) => { const k = b.k || [b.t[0][0], b.t[0][1]], ng = k[0] < 0; return (ng ? (i ? " - " : "-") : i ? " + " : "") + (b.k ? (A(k[0]) === 1 ? "" : A(k[0])) + V[k[1]] + "(" + T(b.t) + ")" + (b.u === 2 ? "^2" : b.u ? "(" + T(b.u) + ")" : "") : T([[A(k[0]), k[1]]])); }).join("");
  const mul = (k, t) => [k[0] * t[0], k[1] + t[1]];
  const ex = (b, er) => { const k = b.k; if (!k) return b.t;
    if (b.u === 2) { const c = b.t[1][0]; return [[1, 2], ...(er === 1 ? [] : [[2 * c, 1]]), [er === 2 ? -c * c : c * c, 0]].map((t) => mul(k, t)); }
    if (b.u) { const L = J(b.t.map((t) => b.u.map((w) => mul(t, w)))); if (er === 1) L.splice(2, 1); return L.map((t) => mul(k, t)); }
    return b.t.map((t, i) => (i && er === 1 ? t : mul(i && er === 2 ? [-k[0], k[1]] : k, t))); };
  const errs = (b) => !b.k ? [] : b.u === 2 ? (b.t[1][0] < 0 ? [1, 2] : [1]) : b.u ? [1] : (A(b.k[0]) !== 1 || b.k[1] ? [1] : []).concat(b.k[0] < 0 ? [2] : []);
  const exM = (b, er) => M(W([b]) + " = " + T(ex(b, 0))) + (b.u === 2 ? (er === 1 ? " : il manque le double produit" : " : le carré d'un nombre est positif") : b.u ? " : chaque terme de la première parenthèse multiplie chaque terme de la seconde" : " : " + M(T([b.k])) + " multiplie chaque terme" + (b.k[0] < 0 ? ", avec son signe" : ""));
  const fr = (v) => { for (let d = 1; d <= 60; d++) if (A(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d); return dec(v); };
  const MD = (k) => "en divisant par " + M(k < 0 ? "(" + k + ")" : k) + ", attention à la règle des signes";
  const WHY = { d: "le développement est correct", t: "les " + M("x") + " sont passés à gauche, les nombres à droite, avec le bon signe", r: "on a regroupé les termes semblables, avec leur signe", s: "la réduction est correcte" };
  // Une résolution avec l'erreur à la ligne e (0 : aucune) ; o = choix de l'erreur [bloc, variante, indice] tirés une fois.
  const chain = (Lb, Rb, e, o) => { const L = [], Y = []; let n = 0, ex0 = "", X = null, F = null; const ici = () => ++n === e;
    const all = Lb.concat(Rb), dev = (bs) => J(bs.map((b) => ex(b, ici0 && all.indexOf(b) === o[0] ? o[1] : 0))); let ici0 = false;
    if (all.some((b) => b.k)) { ici0 = ici(); if (ici0) ex0 = exM(all[o[0]], o[1]); }
    const Le = dev(Lb), Re = Rb ? dev(Rb) : null; if (all.some((b) => b.k)) { L.push(T(Le) + (Re ? " = " + T(Re) : "")); Y.push("d"); }
    if (Re) { const lc = Le.filter((t) => !t[1]), j = o[2] % lc.length, er = ici(), lft = Le.filter((t) => t[1]).concat(Re.filter((t) => t[1]).map(neg)), rgt = Re.filter((t) => !t[1]).concat(lc.map((t, i) => (er && i === j ? t : neg(t))));
      if (er) ex0 = M(lc[j][0]) + " change de côté sans changer de signe"; L.push(T(lft) + " = " + T(rgt)); Y.push("t");
      const er3 = ici(), jj = 1 + (o[2] % (lft.length - 1)), k = lft.reduce((s, t, i) => s + (er3 && i === jj ? -t[0] : t[0]), 0), Rv = rgt.reduce((s, t) => s + t[0], 0);
      if (er3) ex0 = M(T(lft) + " = " + T([[lft.reduce((s, t) => s + t[0], 0), 1]])); if (!k) return null; L.push(T([[k, 1]]) + " = " + Rv); Y.push("s");
      const er4 = ici(); X = er4 ? (k < 0 ? -Rv / k : Rv - k) : Rv / k; if (er4) ex0 = k < 0 ? MD(k) : "pour isoler " + M("x") + " dans " + M(k + "x") + ", on divise par " + M(k) + ", on ne soustrait pas";
      L.push("x = " + (er4 && k > 0 ? Rv - k : fr(X))); Y.push("x"); if (!Rv || (er4 && k === 1)) return null; }
    else { const G = [2, 1, 0].map((d) => Le.filter((t) => t[1] === d)), mv = J(G.map((g) => g.slice(1))), er = ici(), w = mv[o[2] % Math.max(1, mv.length)];
      if (!mv.length) return null; const G2 = G.map((g) => g.map((t) => (er && t === w ? neg(t) : t))); if (er) ex0 = "en déplaçant " + M(T([w])) + ", son signe a changé";
      L.push(T(J(G2))); Y.push("r"); const er3 = ici(), gs = G2.filter((g) => g.length > 1), g3 = gs[o[2] % Math.max(1, gs.length)];
      if (!g3) return null; F = G2.map((g) => [g.reduce((s, t, i) => s + (er3 && g === g3 && i === 1 ? -t[0] : t[0]), 0), g.length ? g[0][1] : 0]).filter((t) => t[0]);
      const s3 = g3.reduce((s, t) => s + t[0], 0); if (er3) ex0 = M(T(g3) + " = " + (s3 ? T([[s3, g3[0][1]]]) : "0")); if (!F.length) return null; L.push(T(F)); Y.push("s"); }
    return { L, Y, ex: ex0, X, F }; };
  // Formes : [blocs de gauche, blocs de droite (équation) ou null (expression)] ; nombres tirés, résultat contrôlé dans lf.
  const t1 = (c, d) => ({ t: [[c, d]] }), B = (k, a, p, kd = 0) => ({ k: [k, kd], t: [[a, 1], [p, 0]] });
  const SH = {
    P: () => [[B(R.int(2, 6), 1, nz(-9, 9))], [t1(R.int(1, 7), 1), t1(nz(-40, 40), 0)]],
    M: () => [[t1(R.int(2, 15), 0), B(-1, 1, nz(-9, 9))], [t1(R.int(2, 5), 1), t1(nz(-40, 40), 0)]],
    D: () => [[t1(R.int(2, 15), 0), t1(-R.int(2, 6), 1)], [t1(R.int(1, 6), 1), t1(nz(-40, 40), 0)]],
    P2: () => [[B(R.int(2, 6), 1, nz(-9, 9)), B(-R.int(2, 5), 1, nz(-9, 9))], [t1(R.int(1, 6), 1), t1(nz(-40, 40), 0)]],
    Q2: () => [[t1(R.int(2, 15), 0), B(-1, R.int(2, 5), nz(-9, 9))], [B(R.int(2, 5), 1, nz(-9, 9))]],
    distrib: () => [[B(R.int(2, 5), R.int(2, 4), nz(-9, 9)), B(-R.int(2, 5), 1, nz(-9, 9))], null],
    reduire: () => [[t1(R.int(3, 9), 1), B(-1, R.int(2, 6), nz(-9, 9)), t1(nz(-5, 5), 1), t1(nz(-9, 9), 0)], null],
    idrem: () => [[{ k: [1, 0], t: [[1, 1], [nz(-9, 9), 0]], u: 2 }, B(-1, 1, nz(-9, 9), 1)], null],
    distrib3: () => [[{ k: [1, 0], t: [[R.int(2, 4), 1], [nz(-9, 9), 0]], u: [[1, 1], [nz(-9, 9), 0]] }, B(-R.int(2, 5), 1, nz(-9, 9))], null],
  };
  const VERB = { eq1: "résout", distrib: "développe et réduit", reduire: "réduit", idrem: "développe et réduit" };
  // Première ligne fausse : id, forme sh, n3 = deux parties (la bonne solution est demandée)
  const lf = (id, sh, n3) => { for (let it = 0; it < 600; it++) {
    const [Lb, Rb] = SH[sh](), all = Lb.concat(Rb || []), op = J(all.map((b, i) => errs(b).map((v) => [i, v]))), o = (op.length ? pk(op) : [0, 0]).concat(R.int(0, 5));
    const ok = chain(Lb, Rb, 0, o); if (!ok) continue; const n = ok.L.length, e = R.int(1, n), ko = chain(Lb, Rb, e, o); if (!ko) continue;
    if (ko.L.some((l, i) => (i && l === ko.L[i - 1]) || l === ok.L[i] && i + 1 === e) || ok.L.some((l, i) => i && l === ok.L[i - 1])) continue;
    const eq = !!Rb, st = W(Lb) + (eq ? " = " + W(Rb) : ""), good = eq ? ok.X : ok.F;
    if (eq ? !Number.isInteger(good) && !n3 || A(good) < 1.5 || A(good) > 15 || A(ko.X - good) < 1e-9 || !isFinite(ko.X) : P(ko.F) === P(good)) continue;
    const nm = pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam", "Léa", "Tom"]), bon = eq ? M("x = " + fr(good)) : M("A = " + T(good));
    const intro = nm + " " + VERB[id] + " " + M(eq ? st : "A = " + st) + " :" + ko.L.map((l, i) => "<br>(" + (i + 1) + ")&nbsp; " + M(eq ? l : "= " + l)).join("");
    const errL = "La ligne (" + e + ") est fausse : " + ko.ex + ".", spe = eq ? { kind: "value", value: good } : { kind: "expr", expr: P(good), form: "reduced" };
    const tr = ok.Y.map((y, j) => j + 1).filter((j) => j !== e).map((j) => TRAP(j, j > e ? "La ligne (" + j + ") découle correctement de la ligne d'avant : l'erreur est plus haut." : "La ligne (" + j + ") est juste : " + WHY[ok.Y[j - 1]] + ". L'erreur est plus bas."));
    const gl = { ask: "Numéro de la première ligne fausse ?", spec: { kind: "value", value: e }, sol: errL, traps: tr }, gb = { ask: (eq ? "La bonne solution : " + M("x = \\ ?") : "Développe et réduis toi-même " + M("A") + " :"), spec: spe, sol: bon + "." };
    const q = n3 ? { q: intro + "<br>Trouve la première ligne fausse, puis " + (eq ? "donne la bonne solution : " + M("x = \\ ?") : "écris " + M("A") + " développée et réduite."), spec: spe,
        traps: [eq ? TRAP(ko.X, "") : { e: P(ko.F) }].map((t) => Object.assign(t, { m: "C'est le résultat de " + nm + " : son calcul contient une erreur. Trouve la première ligne fausse et reprends à partir d'elle." })) }
      : { q: intro + "<br>Quelle est la première ligne fausse ? Écris son numéro.", spec: { kind: "value", value: e }, choix: n, traps: tr };
    return Object.assign(q, { sol: errL + " Bon résultat : " + bon + "." + (n3 ? "" : " Première ligne fausse : (" + e + ")."), ctx: "ligne-fausse", shownOk: true, hint: "Contrôle chaque ligne à partir de celle d'avant : quelle opération a été faite, et est-elle juste ?", guide: n3 ? [gl, gb] : [gb, gl] });
  } return null; };
  const P1 = (globalThis.PILOTE1 = globalThis.PILOTE1 || {}); P1.lf = lf;
  // Part de chaque forme dans le tirage de la classe (une forme parmi 8 à 14 au même niveau) : entrées de la classe enveloppées.
  const add = (id, lv, g, fs) => { const L = VARX[id] && VARX[id][lv]; if (L) L.forEach((f, i) => { if (!f.only || !f.co || !f.co.includes(g)) return;
    const w = () => { const p = typeof Engine !== "undefined" && Engine.curProf; if (p && p.system === "CH" && p.track !== "mp" && p.grade === g) { const r = R.rand(); for (const [pp, mk] of fs) if (r < pp) { const q = mk(); if (q) { q.co = [g]; return q; } break; } } return f(); };
    L[i] = Object.assign(w, f); }); };
  for (const g of [10, 11]) {
    add("eq1", 2, g, [[0.12, () => lf("eq1", pk(["P", "M", "D"]))]]);
    add("eq1", 3, g, [[0.12, () => lf("eq1", pk(["P2", "Q2"]), true)]]);
    add("distrib", 2, g, [[0.12, () => lf("distrib", "distrib")]]);
    add("distrib", 3, g, [[0.12, () => lf("distrib", "distrib3", true)]]);
    add("reduire", 2, g, [[0.12, () => lf("reduire", "reduire")]]);
  }
  add("idrem", 2, 11, [[0.12, () => lf("idrem", "idrem")]]);
  // Techniques (TECH : grille « Je sais… », test du Jour J) : la forme rejoint la technique qu'elle exerce, dans les classes visées
  // seulement (accesseur posé après ceux des classes, copie : les tableaux partagés ne sont pas modifiés).
  const TA = (globalThis.P1TECH = globalThis.P1TECH || ((gs, id, re, cx) => { if (typeof TECH === "undefined") return; const d0 = Object.getOwnPropertyDescriptor(TECH, id), prev = () => (d0 ? (d0.get ? d0.get.call(TECH) : d0.value) : undefined);
    Object.defineProperty(TECH, id, { configurable: true, enumerable: true, get: () => { const T = prev(), p = typeof state !== "undefined" && state && state.profile; if (!Array.isArray(T) || !p || p.system !== "CH" || p.track === "mp" || !gs.includes(p.grade)) return T;
      const k = T.findIndex((t) => re.test(t[0])); return k < 0 || T[k][1].includes(cx) ? T : T.map((t, j) => (j === k ? [t[0], t[1].concat(cx)] : t)); },
      set: (v) => Object.defineProperty(TECH, id, { value: v, writable: true, configurable: true, enumerable: true }) }); }));
  TA([10], "eq1", /parenthèses/, "ligne-fausse"); TA([11], "eq1", /erreur/, "ligne-fausse");
  TA([10], "distrib", /puis réduire/, "ligne-fausse"); TA([11], "distrib", /somme de produits/, "ligne-fausse"); TA([10], "reduire", /une lettre/, "ligne-fausse");
})();
// @paquet 10s
// @chapitre eq1 pctvar — 10e : « Qui a raison ? » (équation, deux pourcentages successifs) (pilote 1, 16.12)
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], nz = (a, b) => { let v; do v = R.int(a, b); while (!v); return v; }, r2 = (v) => Math.round(v * 100) / 100, dd = (v) => dec(r2(v)), A = Math.abs, V = ["", "x"];
  const T = (L) => L.map(([c, d], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (d ? (A(c) === 1 ? "" : A(c)) + V[d] : A(c))).join(""), fr = (v) => { for (let d = 1; d <= 60; d++) if (A(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d); return dec(v); };
  const MD = (k) => "en divisant par " + M(k < 0 ? "(" + k + ")" : k) + ", attention à la règle des signes";
  const QAR = (intro, A0, B0, okA, okB, erA, erB, sol, g1, ctx) => { const t = okA && okB ? 3 : okA ? 1 : okB ? 2 : 4, nm = [A0[0], B0[0]];
    const m = [okA ? "Vérifie aussi le travail de " + nm[1] + " avant de conclure." : erA, okB ? "Vérifie aussi le travail de " + nm[0] + " avant de conclure." : erB,
      nm[0] + " et " + nm[1] + " ne trouvent pas le même résultat : ils ne peuvent pas avoir raison tous les deux.", "Refais le calcul toi-même" + (okA || okB ? " : un des deux résultats est juste." : ", puis compare.")];
    const q = { q: intro + "<br><b>" + nm[0] + "</b> : " + A0[1] + "<br><b>" + nm[1] + "</b> : " + B0[1] + "<br>Qui a raison ?<br>(1) " + nm[0] + "<br>(2) " + nm[1] + "<br>(3) Les deux<br>(4) Aucun des deux<br>Écris son numéro.",
      spec: { kind: "value", value: t }, sol, ctx, choix: 4, shownOk: true, hint: "Fais le calcul toi-même, puis compare avec le résultat de chacun.", traps: [1, 2, 3, 4].filter((j) => j !== t).map((j) => TRAP(j, m[j - 1])) };
    q.guide = [g1, { ask: "Qui a raison ? Écris son numéro.", spec: { kind: "value", value: t }, sol: "(" + t + ").", traps: q.traps }];
    return q; };
  const who2 = () => { const a = pk(["Lina", "Mia", "Zoé", "Inès", "Léa"]), b = pk(["Noé", "Sam", "Tom", "Yanis", "Elio"]); return R.rand() < 0.5 ? [a, b] : [b, a]; };
  // eq1 : ax + b = cx + d ; les x à gauche ou à droite ; erreur possible : signe en changeant de côté, ou division
  const eqQAR = () => { for (;;) {
    const a = R.int(2, 9), c = nz(-6, 9), b = nz(-12, 12), s = nz(-9, 9), k = a - c, d = k * s + b; if (A(k) < 2 || !d || A(d) > 60 || A(s) < 2) continue;
    const vf = (u, w) => (u === 1 ? "" : u === -1 ? "-" : u + " \\cdot ") + (s < 0 ? "(" + s + ")" : s) + (w < 0 ? " - " : " + ") + A(w) + " = " + (u * s + w);
    const res = (D0, er) => { const kk = D0 ? c - a : k, RR = D0 ? (er === 1 ? b + d : b - d) : (er === 1 ? d + b : d - b), x = er === 2 ? (kk < 0 ? -RR / kk : RR - kk) : RR / kk;
      const l1 = D0 ? T([[b, 0], [er === 1 ? d : -d, 0]]) + " = " + T([[c, 1], [-a, 1]]) : T([[a, 1], [-c, 1]]) + " = " + T([[d, 0], [er === 1 ? b : -b, 0]]);
      return { x, t: M(l1) + " ; " + M(D0 ? RR + " = " + T([[kk, 1]]) : T([[kk, 1]]) + " = " + RR) + " ; " + M("x = " + (er === 2 && kk > 0 ? RR - kk : fr(x))),
        er: er === 1 ? "en changeant de côté, " + M(D0 ? d : b) + " doit changer de signe." : kk < 0 ? MD(kk) + "." : "pour isoler " + M("x") + ", on divise par " + M(kk) + ", on ne soustrait pas." }; };
    const t = R.int(1, 4), [nA, nB] = who2(), dA = R.rand() < 0.5, ok = [t === 1 || t === 3, t === 2 || t === 3], rA = res(dA, ok[0] ? 0 : R.int(1, 2)), rB = res(!dA, ok[1] ? 0 : R.int(1, 2));
    if ([[rA, ok[0]], [rB, ok[1]]].some(([r, o]) => !o && (A(r.x - s) < 1e-9 || !isFinite(r.x))) || (t !== 3 && A(rA.x - rB.x) < 1e-9)) continue;
    return QAR(nA + " et " + nB + " résolvent " + M(T([[a, 1], [b, 0]]) + " = " + T([[c, 1], [d, 0]])) + ".", [nA, rA.t], [nB, rB.t], ok[0], ok[1], nA + " fait une erreur : " + rA.er, nB + " fait une erreur : " + rB.er,
      "La solution est " + M("x = " + s) + " (vérification : " + M(vf(a, b)) + " et " + M(vf(c, d)) + ")." + (t === 3 ? " Les deux méthodes sont justes : on peut regrouper les " + M("x") + " d'un côté ou de l'autre." : ""),
      GS("Résous toi-même l'équation : " + M("x = \\ ?"), s, M("x = " + s) + "."), "qui-a-raison"); } };
  const pctQAR = () => { for (;;) {
    const Pr = pk([40, 50, 60, 80, 120, 150, 200, 250]), t1 = pk([10, 20, 25, 30, 40, 50]), t2 = pk([10, 20, 25, 30, 40]), s1 = pk([1, -1]), s2 = -s1 * pk([1, 1, -1]);
    const u = 1 + s1 * t1 / 100, v = 1 + s2 * t2 / 100, P1 = Pr * u, F = P1 * v, F1 = Pr * (1 + (s1 * t1 + s2 * t2) / 100), F2 = P1 * t2 / 100;
    if ([P1, F, F2].some((x) => A(r2(x) - x) > 1e-9) || [F1, F2].some((x) => A(x - F) < 0.005) || A(F1 - F2) < 0.005 || F1 <= 0) continue;
    const vb = (s) => (s > 0 ? "augmente" : "baisse"), sg = (s, t) => (s > 0 ? "+" : "-") + t + "\\,\\%", net = s1 * t1 + s2 * t2;
    const C = [M(Pr + " \\cdot " + dec(u) + " \\cdot " + dec(v) + " = " + dd(F)) + " CHF", M(sg(s1, t1)) + " : " + M(dd(P1)) + " CHF, puis " + M(sg(s2, t2)) + " de " + M(dd(P1)) + " : " + M(dd(F)) + " CHF"];
    const W = [[M(sg(s1, t1) + (s2 > 0 ? " + " : " - ") + t2 + "\\,\\% = " + (net > 0 ? "+" : "") + net + "\\,\\%") + " : " + M(dd(F1)) + " CHF", "les pourcentages ne s'additionnent pas : le deuxième porte sur le prix déjà modifié."],
      [M(Pr + " \\cdot " + dec(u) + " \\cdot " + dec(t2 / 100) + " = " + dd(F2)) + " CHF", "pour " + (s2 > 0 ? "une hausse" : "une baisse") + " de " + M(t2 + "\\,\\%") + ", on multiplie par " + M(dec(v)) + ", pas par " + M(dec(t2 / 100)) + "."]];
    const t = R.int(1, 4), [nA, nB] = who2(), ok = [t === 1 || t === 3, t === 2 || t === 3], ws = R.rand() < 0.5 ? W : [W[1], W[0]], cs = R.rand() < 0.5 ? C : [C[1], C[0]];
    const x = [ok[0] ? cs[0] : ws[0][0], ok[1] ? cs[1] : ws[ok[0] ? 0 : 1][0]], er = [ws[0][1], ws[ok[0] ? 0 : 1][1]];
    return QAR("Un article coûte " + M(Pr) + " CHF. Son prix " + vb(s1) + " de " + M(t1 + "\\,\\%") + ", puis " + vb(s2) + " de " + M(t2 + "\\,\\%") + ". " + nA + " et " + nB + " calculent le prix final.", [nA, x[0]], [nB, x[1]], ok[0], ok[1], nA + " fait une erreur : " + er[0], nB + " fait une erreur : " + er[1],
      "Prix final : " + M(Pr + " \\cdot " + dec(u) + " \\cdot " + dec(v) + " = " + dd(F)) + " CHF." + (t === 3 ? " Les deux méthodes sont justes (coefficients multiplicateurs, ou les deux prix l'un après l'autre)." : ""),
      GS("Prix final, en CHF ?", r2(F), M(dd(F)) + " CHF."), "qui-a-raison"); } };
  Object.assign(globalThis.PILOTE1 = globalThis.PILOTE1 || {}, { eqQAR, pctQAR });
  for (const [id, mk] of [["eq1", eqQAR], ["pctvar", pctQAR]]) { const L = VARX[id] && VARX[id][2];
    if (L) L.forEach((g, i) => { if (!g.only || !g.co || !g.co.includes(10)) return;
      const w = () => { const p = typeof Engine !== "undefined" && Engine.curProf; if (p && p.system === "CH" && p.track !== "mp" && p.grade === 10 && R.rand() < 0.12) { const q = mk(); q.co = [10]; return q; } return g(); };
      L[i] = Object.assign(w, g); }); }
  // Techniques (TECH : grille « Je sais… », test du Jour J) : la forme rejoint la technique qu'elle exerce, dans les classes visées
  // seulement (accesseur posé après ceux des classes, copie : les tableaux partagés ne sont pas modifiés).
  const TA = (globalThis.P1TECH = globalThis.P1TECH || ((gs, id, re, cx) => { if (typeof TECH === "undefined") return; const d0 = Object.getOwnPropertyDescriptor(TECH, id), prev = () => (d0 ? (d0.get ? d0.get.call(TECH) : d0.value) : undefined);
    Object.defineProperty(TECH, id, { configurable: true, enumerable: true, get: () => { const T = prev(), p = typeof state !== "undefined" && state && state.profile; if (!Array.isArray(T) || !p || p.system !== "CH" || p.track === "mp" || !gs.includes(p.grade)) return T;
      const k = T.findIndex((t) => re.test(t[0])); return k < 0 || T[k][1].includes(cx) ? T : T.map((t, j) => (j === k ? [t[0], t[1].concat(cx)] : t)); },
      set: (v) => Object.defineProperty(TECH, id, { value: v, writable: true, configurable: true, enumerable: true }) }); }));
  TA([10], "eq1", /deux membres/, "qui-a-raison"); TA([10], "pctvar", /successives/, "qui-a-raison");
})();
// @paquet cos
// @chapitre fractout pct probeq — 9e–10e : modèle en barres (pilote 2, 16.12 ; morceau retiré de la 11e, build.py)
// Pilote 2 des pistes asiatiques (16.12, cahier suivi/pistes_asie_cahier_2026-12-15.md, validé par l'enseignant) : MODÈLE EN
// BARRES (Singapour), cycle CO, système romand seulement (France inchangée) : fractout 9e–10e, pct 10e, probeq 10e (11e : pas
// de place, plafond « tous chapitres » ; rapport tools/archive/contenu_pilote2_16-12.md). Figure GF.barres ici, dans le chapitre
// à la demande, et non dans figures.js (code commun : 9e premier chargement à 3 Ko du plafond).
//  · N1 : tout sur le schéma (le texte ne donne aucun nombre) ; N2 : données dans le texte, schéma vierge (parts, « ? » seul) ;
//    N3 : pas de schéma, « fais le schéma au brouillon » dans le pas à pas.
//  · Pas à pas : 1re étape « Combien vaut une part ? » (l'élève fait le pas décisif ; aucune méthode dans l'étape), puis la réponse.
//  · Jamais la réponse ni la valeur d'une part sur la figure : « ? » sur l'inconnue seulement. Trois formes par notion et par niveau.
// Servies dans le tirage de la classe (entrée VARX f.only + f.co de la classe), part fixe P. Contrôles : tests/trouve_erreur.html,
// section « pilote 2 » (réponses recalculées depuis l'énoncé ou la figure, sans passer par ce fichier ; rendu 360 px).
(function () {
  if (typeof VARX === "undefined" || typeof GF === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], I = (a, b) => R.int(a, b), P = 0.25;
  const nb = (v) => (Number.isInteger(v) ? mille(v) : String(+v.toFixed(2)).replace(".", ","));
  const fr = (a, b) => M("\\frac{" + a + "}{" + b + "}"), X = (s) => M(s), u_ = (v, u) => nb(v) + " " + u;
  /* ---------- figure : barres en parts égales, accolades ancrées aux parts, « ? » sur l'inconnue ----------
     rows = [{ l: nom, n: parts, s: parts colorées (à gauche), c: parts barrées (à droite), x: bloc en plus (largeur en parts),
     xl: texte du bloc }] ; b = [[ligne, de, à (en parts), texte, 1 dessus | -1 dessous]] ; T = accolade du total (à droite) ;
     ins = [[ligne, part, texte]] (texte dans une part). */
  const SV = (x, y, s, cls, a) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="' + cls + '" text-anchor="' + (a || "middle") + '" font-size="14">' + s + "</text>";
  const brH = (x1, x2, y, s) => { const m = (x1 + x2) / 2, h = 7 * s, q = Math.min(8, (x2 - x1) / 4);
    return '<path d="M' + x1.toFixed(1) + "," + y + " q0," + -h + " " + q + "," + -h + " L" + (m - q).toFixed(1) + "," + (y - h) + " q" + q + ",0 " + q + "," + -h + " q0," + h + " " + q + "," + h + " L" + (x2 - q).toFixed(1) + "," + (y - h) + " q" + q + ",0 " + q + "," + h + '" class="f-line" fill="none"/>'; };
  GF.barres = (rows, b = [], T, ins = []) => {
    const W = 340, lw = rows.some((r) => r.l) ? 58 : 10, rw = T != null ? 62 : 10, U = Math.max(...rows.map((r) => r.n + (r.x || 0)));
    const cw = Math.min(70, (W - lw - rw) / U), X0 = (k) => lw + k * cw, Y = [], h = 28; let y = 4, g = "";
    rows.forEach((r, i) => { y += b.some((z) => z[0] === i && z[4] > 0) ? 36 : 4; Y.push(y); y += h + (b.some((z) => z[0] === i && z[4] < 0) ? 41 : 6); });
    rows.forEach((r, i) => { const y0 = Y[i];
      for (let k = 0; k < r.n; k++) { const cut = k >= r.n - (r.c || 0);
        g += '<rect x="' + X0(k).toFixed(1) + '" y="' + y0 + '" width="' + cw.toFixed(1) + '" height="' + h + '" class="' + (cut ? "f-soft" : k < (r.s || 0) ? "f-fill" : "f-shape2") + '"' + (cut ? ' stroke-dasharray="4 3"' : "") + "/>"; }
      if (r.x) { g += '<rect x="' + X0(r.n).toFixed(1) + '" y="' + y0 + '" width="' + (r.x * cw).toFixed(1) + '" height="' + h + '" class="f-shape2" stroke-dasharray="2 2"/>';
        if (r.xl) g += SV(X0(r.n + r.x / 2), y0 + 19, r.xl, "f-txt"); }
      if (r.l) g += SV(lw - 6, y0 + 19, r.l, "f-txt", "end"); });
    ins.forEach(([i, k, s]) => { g += SV(X0(k + 0.5), Y[i] + 19, s, "f-txt"); });
    b.forEach(([i, a, z, s, d]) => { const x1 = X0(a) + 1, x2 = X0(z) - 1, yb = d > 0 ? Y[i] - 3 : Y[i] + h + 3, w = String(s).length * 7.4 + 6;
      g += brH(x1, x2, yb, d) + (s === "" ? "" : SV(Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, (x1 + x2) / 2)), d > 0 ? yb - 17 : yb + 30, s, (s === "?" ? "f-accent " : "") + "f-txt f-tick")); });
    if (T != null) { const xr = X0(U) + 6, y1 = Y[0], y2 = Y[Y.length - 1] + h, m = (y1 + y2) / 2;
      g += '<path d="M' + xr.toFixed(1) + "," + y1 + " q7,0 7,8 L" + (xr + 7).toFixed(1) + "," + (m - 6) + " q0,6 7,6 q-7,0 -7,6 L" + (xr + 7).toFixed(1) + "," + (y2 - 8) + " q0,8 -7,8" + '" class="f-line" fill="none"/>' + (T === "" ? "" : SV(xr + 17, m + 5, T, (T === "?" ? "f-accent " : "") + "f-txt", "start")); }
    return '<svg class="fig" viewBox="0 0 ' + W + " " + y + '" role="img" aria-label="modèle en barres" xmlns="http://www.w3.org/2000/svg">' + g + "</svg>";
  };
  /* ---------- question : guide = une part, puis la réponse ; N3 : schéma au brouillon ---------- */
  const BR = "Fais le schéma au brouillon (des barres en parts égales). ", dv = (x, d) => (d === 1 ? X(nb(x)) : X(nb(x) + " \\div " + d + " = " + nb(x / d)));
  const el = (t) => (typeof t === "string" ? t.replace(/\b(de|que) (?=(?:Elio|Inès|Alice)\b)/g, (m, w) => (w === "de" ? "d'" : "qu'")) : t);
  const Q = (ctx, lv, q, val, unit, part, partSol, ask, sol, traps, fig, partQ) => {
    const g1 = GS((lv === 3 ? BR : "") + "Combien vaut une part" + (partQ ? " (" + partQ + ")" : "") + " ?", part, partSol + "."), o = { ctx, traps: traps.filter(([v]) => v > 0).map(([v, m]) => TRAP(v, m)),
      guide: [g1, GS(ask, val, X(nb(val)) + (unit ? " " + unit : "") + ".")], fig };
    o.guide.forEach((z) => { z.ask = el(z.ask); z.sol = el(z.sol); }); o.traps.forEach((z) => { z.m = el(z.m); });
    const r = QV(el(q), val, el(sol), o); r.hint = lv === 3 ? "Fais un schéma en barres : des parts égales, puis cherche ce que vaut une part." : "Cherche d'abord ce que vaut une part."; return r; };
  const NF = ["Lina", "Mia", "Zoé", "Inès", "Léa", "Nina", "Alice"], NG = ["Noé", "Sam", "Tom", "Yanis", "Elio", "Hugo", "Luca"], NOMS = NF.concat(NG);
  const tri = () => { const a = pk(NF), b = pk(NG); let c; do c = pk(NOMS); while (c === a || c === b); return R.rand() < 0.5 ? [a, b, c] : [b, a, c]; };
  const deux = () => { const a = pk(NOMS); let b; do b = pk(NOMS); while (b === a); return [a, b]; };
  /* Contextes « un tout et deux parties » : A = partie colorée, B = le reste ; [n1 (schéma), phrase A avec #, qT, qA, qB, unité, mini, maxi, écart] */
  const CT = [
    ["les élèves d'une classe ; en couleur, ceux qui font du sport en club", "Dans une classe, les # des élèves font du sport en club", "Combien d'élèves la classe compte-t-elle ?", "Combien d'élèves font du sport en club ?", "Combien d'élèves ne font pas de sport en club ?", "élèves", 16, 30, "Il y a @ élèves de plus qui font du sport en club que d'élèves qui n'en font pas.", "Les @ autres élèves n'en font pas."],
    ["les pages d'un roman ; en couleur, celles que Lina a déjà lues", "Lina a déjà lu les # des pages de son roman", "Combien de pages le roman a-t-il ?", "Combien de pages Lina a-t-elle déjà lues ?", "Combien de pages lui reste-t-il à lire ?", "pages", 120, 480, "Elle a lu @ pages de plus qu'il ne lui en reste.", "Il lui reste @ pages à lire."],
    ["une randonnée ; en couleur, la distance déjà parcourue", "Une famille a déjà parcouru les # d'une randonnée", "Quelle est la longueur de la randonnée (en km) ?", "Quelle distance la famille a-t-elle déjà parcourue (en km) ?", "Quelle distance lui reste-t-il à parcourir (en km) ?", "km", 9, 36, "La distance parcourue dépasse de @ km celle qui reste.", "Il lui reste @ km à parcourir."],
    ["les pièces d'un puzzle ; en couleur, celles qui sont déjà posées", "Tom a déjà posé les # des pièces de son puzzle", "Combien de pièces le puzzle compte-t-il ?", "Combien de pièces Tom a-t-il déjà posées ?", "Combien de pièces lui reste-t-il à poser ?", "pièces", 200, 1000, "Il a posé @ pièces de plus qu'il ne lui en reste.", "Il lui reste @ pièces à poser."],
    ["les arbres d'un verger ; en couleur, les pommiers, les autres sont des poiriers", "Dans un verger, les # des arbres sont des pommiers, les autres des poiriers", "Combien d'arbres le verger compte-t-il ?", "Combien y a-t-il de pommiers ?", "Combien y a-t-il de poiriers ?", "arbres", 24, 180, "Il y a @ pommiers de plus que de poiriers.", "Il y a @ poiriers."],
    ["les places d'une salle de concert ; en couleur, les places déjà vendues", "Pour un concert, les # des places de la salle sont déjà vendues", "Combien de places la salle compte-t-elle ?", "Combien de places sont déjà vendues ?", "Combien de places sont encore libres ?", "places", 120, 900, "Il y a @ places vendues de plus que de places libres.", "Il reste @ places libres."],
    ["l'eau d'une citerne pleine ; en couleur, l'eau utilisée pour l'arrosage", "On a utilisé pour l'arrosage les # de l'eau d'une citerne pleine", "Quelle est la contenance de la citerne (en L) ?", "Combien de litres a-t-on utilisés ?", "Combien de litres reste-t-il ?", "L", 300, 3000, "On a utilisé @ L de plus qu'il n'en reste.", "Il reste @ L dans la citerne."],
  ];
  const FAB = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 6], [3, 8], [5, 8], [7, 8], [4, 9], [7, 10]];
  // tout = b parts ; part entière, nombres plausibles pour le contexte ; jamais une donnée égale à la réponse
  const tirFr = (C, ok) => { for (;;) { const [a, b] = pk(FAB), step = C[7] >= 300 ? 10 : 1, u = step * I(1, Math.floor(C[7] / b / step)), T = u * b;
    if (T >= C[6] && T <= C[7] && u > 1 && (!ok || ok(a, b))) return [a, b, u, T]; } };
  const FO = {
    1: [() => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a) => a >= 2), v = a * u;
        return Q("barres-tout", 1, "Le schéma représente " + C[0] + ". " + C[2], T, C[5], u, X(nb(v) + " \\div " + a + " = " + nb(u)), C[2], a + " parts valent " + u_(v, C[5]) + " : une part vaut " + X(nb(v) + " \\div " + a + " = " + nb(u)) + ", et le tout (" + b + " parts) " + X(b + " \\cdot " + nb(u) + " = " + nb(T)) + " " + C[5] + ".",
          [[u, "C'est la valeur d'une seule part : le tout en compte " + b + "."], [v * a / b, "Ce sont les parts colorées qui valent " + u_(v, C[5]) + ", pas le tout."], [v * b, "Divise d'abord par le nombre de parts colorées."]], GF.barres([{ n: b, s: a }], [[0, 0, b, "?", 1], [0, 0, a, u_(v, C[5]), -1]])); },
      () => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a) => a >= 2), v = a * u;
        return Q("barres-partie", 1, "Le schéma représente " + C[0] + ". " + C[3], v, C[5], u, X(nb(T) + " \\div " + b + " = " + nb(u)), C[3], "Le tout (" + b + " parts) vaut " + u_(T, C[5]) + " : une part vaut " + X(nb(T) + " \\div " + b + " = " + nb(u)) + ", et " + a + " parts " + X(a + " \\cdot " + nb(u) + " = " + nb(v)) + " " + C[5] + ".",
          [[u, "C'est une seule part : il y en a " + a + " en couleur."], [(b - a) * u, "Ce sont les parts sans couleur."], [T - a, "On ne soustrait pas le nombre de parts : cherche ce que vaut une part."]], GF.barres([{ n: b, s: a }], [[0, 0, b, u_(T, C[5]), 1], [0, 0, a, "?", -1]])); },
      () => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a, b) => b - a >= 2), v = (b - a) * u;
        return Q("barres-reste", 1, "Le schéma représente " + C[0] + ". " + C[4], v, C[5], u, X(nb(T) + " \\div " + b + " = " + nb(u)), C[4], "Le tout (" + b + " parts) vaut " + u_(T, C[5]) + " : une part vaut " + X(nb(T) + " \\div " + b + " = " + nb(u)) + ", et les " + (b - a) + " parts sans couleur " + X((b - a) + " \\cdot " + nb(u) + " = " + nb(v)) + " " + C[5] + ".",
          [[u, "C'est une seule part."], [a * u, "Ce sont les parts en couleur ; on demande les autres."]], GF.barres([{ n: b, s: a }], [[0, 0, b, u_(T, C[5]), 1], [0, a, b, "?", -1]])); }],
    2: [() => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a, b) => b - a >= 2), v = (b - a) * u;
        return Q("barres-reste-tout", 2, C[1].replace("#", fr(a, b)) + ". " + C[9].replace("@", nb(v)) + " " + C[2], T, C[5], u, X(nb(v) + " \\div " + (b - a) + " = " + nb(u)), C[2], "Le reste, ce sont " + (b - a) + " parts sur " + b + " : une part vaut " + X(nb(v) + " \\div " + (b - a) + " = " + nb(u)) + ", et le tout " + X(b + " \\cdot " + nb(u) + " = " + nb(T)) + " " + C[5] + ".",
          [[v * b / a, "Les " + u_(v, C[5]) + " sont le reste (" + (b - a) + " parts), pas les " + fr(a, b) + "."], [u, "C'est une seule part."], [a * u, "C'est la partie utilisée ; on demande le tout."]], GF.barres([{ n: b, s: a }], [[0, 0, b, "?", 1], [0, a, b, "", -1]])); },
      () => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a, b) => b - a >= 2), v = (b - a) * u, w = a * u;
        return Q("barres-reste-partie", 2, C[1].replace("#", fr(a, b)) + ". " + C[9].replace("@", nb(v)) + " " + C[3], w, C[5], u, X(nb(v) + " \\div " + (b - a) + " = " + nb(u)), C[3], "Le reste, ce sont " + (b - a) + " parts sur " + b + " : une part vaut " + X(nb(v) + " \\div " + (b - a) + " = " + nb(u)) + ", et les " + a + " parts " + X(a + " \\cdot " + nb(u) + " = " + nb(w)) + " " + C[5] + ".",
          [[T, "C'est le tout ; on demande seulement la partie."], [u, "C'est une seule part."], [v * a / b, "Les " + u_(v, C[5]) + " sont le reste, pas le tout."]], GF.barres([{ n: b, s: a }], [[0, 0, a, "?", 1], [0, a, b, "", -1]])); },
      () => { const C = pk(CT), [a, b, u, T] = tirFr(C, (a, b) => 2 * a > b), d = (2 * a - b) * u;
        return Q("barres-ecart", 2, C[1].replace("#", fr(a, b)) + ". " + C[8].replace("@", nb(d)) + " " + C[2], T, C[5], u, dv(d, 2 * a - b), C[2], "Les deux parties : " + a + " parts et " + (b - a) + " parts ; l'écart, " + (2 * a - b) + " part" + (2 * a - b > 1 ? "s" : "") + ", vaut " + u_(d, C[5]) + " : une part vaut " + dv(d, 2 * a - b) + ", et le tout " + X(b + " \\cdot " + nb(u) + " = " + nb(T)) + " " + C[5] + ".",
          [[d * b, "L'écart ne vaut pas une part : compte les parts de différence."], [a * u, "C'est la plus grande partie ; on demande le tout."], [d * b / a, "L'écart n'est pas les " + fr(a, b) + " : compare les deux parties."]], GF.barres([{ n: b, s: a }], [[0, 0, b, "?", 1], [0, b - a, a, "", -1]])); }],
    3: [() => { const [A, B] = deux(), it = pk([["cartes à collectionner", "cartes"], ["timbres", "timbres"], ["billes", "billes"], ["autocollants", "autocollants"]]);
        for (;;) { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8]]), u = I(3, 15), T = (a + b) * u, w = b * u; if (T > 200 || T === w) continue;
          return Q("barres-compare", 3, A + " a les " + fr(a, b) + " du nombre de " + it[0] + " de " + B + ". À eux deux, ils en ont " + T + ". Combien de " + it[1] + " a " + B + " ?", w, it[1], u, X(T + " \\div " + (a + b) + " = " + u), "Combien de " + it[1] + " a " + B + " ?",
            B + " : " + b + " parts ; " + A + " : " + a + " de ces parts ; ensemble " + (a + b) + " parts = " + T + " : une part vaut " + X(T + " \\div " + (a + b) + " = " + u) + ", et " + B + " a " + X(b + " \\cdot " + u + " = " + w) + " " + it[1] + ".",
            [[T - T * a / b, "Les " + fr(a, b) + " se rapportent à ce qu'a " + B + ", pas au total."], [a * u, "C'est ce qu'a " + A + "."], [u, "C'est une seule part."]], null, fr(1, b) + " de ce qu'a " + B); } },
      () => { const g = pk([["un club de judo", "membres"], ["une chorale", "choristes"], ["un camp de ski", "participants"], ["un club d'échecs", "membres"]]);
        for (;;) { const [a, b] = pk([[3, 5], [4, 7], [5, 9], [5, 8], [7, 12], [2, 3]]), u = I(2, 9), k = (2 * a - b) * u, T = b * u; if (T > 60 || k === T || k < 2) continue;
          return Q("barres-equilibre", 3, "Dans " + g[0] + ", les " + fr(a, b) + " des " + g[1] + " sont des filles. " + k + " garçons s'inscrivent : il y a alors autant de garçons que de filles. Combien de " + g[1] + " y avait-il avant ?", T, g[1], u, dv(k, 2 * a - b), "Combien de " + g[1] + " avant ?",
            "Filles : " + a + " parts, garçons : " + (b - a) + " parts. Les " + k + " garçons comblent l'écart de " + (2 * a - b) + " part" + (2 * a - b > 1 ? "s" : "") + " : une part vaut " + dv(k, 2 * a - b) + ", et le groupe de départ " + X(b + " \\cdot " + u + " = " + T) + " " + g[1] + ".",
            [[T + k, "C'est l'effectif après l'arrivée des garçons."], [a * u, "C'est le nombre de filles."], [k * b, "Les " + k + " garçons comblent l'écart entre filles et garçons : combien de parts ?"]], null, fr(1, b) + " du groupe de départ"); } },
      () => { const c = pk([["Pour son anniversaire, # a reçu de l'argent. Il en dépense @ pour un livre, puis % de ce qui reste pour un jeu. Il lui reste & CHF. Combien d'argent avait-il reçu (en CHF) ?", "CHF", 40, 240, "l'argent reçu"],
          ["Une citerne est pleine. En mai, on utilise @ de son eau, puis en juin % de ce qui reste. Il reste & L. Quelle est la contenance de la citerne (en L) ?", "L", 600, 3000, "la contenance"],
          ["Une randonnée dure trois jours. Le premier jour, on parcourt @ du trajet, le deuxième jour % de ce qui reste. Il reste & km pour le troisième jour. Quelle est la longueur du trajet (en km) ?", "km", 24, 90, "le trajet"]]);
        for (;;) { const n = pk([3, 4, 5]), j = I(1, n - 2), m = n - 1, gj = gcd(j, m), T = I(2, 40) * n * (c[2] >= 600 ? 10 : 1), u = T / n, v = (n - 1 - j) * u; if (T < c[2] || T > c[3] || !Number.isInteger(u)) continue;
          const f2 = j * 2 === m ? "la moitié" : fr(j / gj, m / gj), q = c[0].replace("#", pk(NG)).replace("@", "le " + ["", "", "", "tiers", "quart", "cinquième"][n] + " (" + fr(1, n) + ")").replace("%", f2).replace("&", nb(v));
          return Q("barres-reste-reste", 3, q, T, c[1], u, dv(v, n - 1 - j), "Et " + c[4] + " ?",
            "Barre en " + n + " parts : la 1re part part d'abord ; " + f2 + " des " + m + " parts qui restent, c'est " + j + " part" + (j > 1 ? "s" : "") + ". Il reste " + (n - 1 - j) + " part" + (n - 1 - j > 1 ? "s" : "") + " = " + u_(v, c[1]) + " : une part vaut " + dv(v, n - 1 - j) + ", et le tout " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " " + c[1] + ".",
            [[v * n, "Après la 1re dépense, il ne reste pas une seule part : compte les parts qui restent à la fin."], [v * n / (n - 1), "N'oublie pas la 2e étape."], [u, "C'est une seule part."]], null, "le " + ["", "", "", "tiers", "quart", "cinquième"][n] + " du tout"); } }],
  };
  /* ---------- pourcentages (10e) ---------- */
  const PP = [[4, 25], [5, 20], [10, 10]], ART = [["un vélo", 280, 900], ["un casque de ski", 60, 200], ["une veste", 60, 240], ["une console", 200, 480], ["un sac à dos", 40, 160], ["une trottinette", 80, 320]];
  const tirP = (lo, hi, n, st) => { for (;;) { const u = st * I(1, Math.floor(hi / n / st)), T = u * n; if (T >= lo && T <= hi && u > 1) return [u, T]; } };
  const PO = {
    1: [() => { const C = pk(CT), [n, p] = pk(PP), k = I(2, n - 1), [u, T] = tirP(C[6], C[7], n, C[7] >= 300 ? 10 : 1), v = k * u;
        return Q("barres-pct-tout", 1, "Le schéma représente " + C[0] + ". " + C[2], T, C[5], u, X(nb(v) + " \\div " + k + " = " + nb(u)) + " (" + p + " %)", C[2], k * p + " % (" + k + " parts de " + p + " %) valent " + u_(v, C[5]) + " : une part vaut " + X(nb(v) + " \\div " + k + " = " + nb(u)) + ", et 100 % (" + n + " parts) " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " " + C[5] + ".",
          [[v * n, "Les " + u_(v, C[5]) + " représentent " + k * p + " %, pas " + p + " %."], [u, "C'est une seule part (" + p + " %)."], [v + v * (100 - k * p) / 100, "Le pourcentage manquant se calcule sur le tout, pas sur " + u_(v, C[5]) + "."]], GF.barres([{ n, s: k }], [[0, 0, n, "100 % : ?", 1], [0, 0, k, k * p + " % : " + u_(v, C[5]), -1]])); },
      () => { const C = pk(CT), [n, p] = pk(PP), k = I(2, n - 1), [u, T] = tirP(C[6], C[7], n, C[7] >= 300 ? 10 : 1), v = k * u;
        return Q("barres-pct-partie", 1, "Le schéma représente " + C[0] + ". " + C[3], v, C[5], u, X(nb(T) + " \\div " + n + " = " + nb(u)) + " (" + p + " %)", C[3], "100 % (" + n + " parts) valent " + u_(T, C[5]) + " : une part (" + p + " %) vaut " + X(nb(T) + " \\div " + n + " = " + nb(u)) + ", et " + k * p + " % (" + k + " parts) " + X(k + " \\cdot " + nb(u) + " = " + nb(v)) + " " + C[5] + ".",
          [[u, "C'est une seule part : il y en a " + k + " en couleur."], [(n - k) * u, "Ce sont les parts sans couleur."], [k * p, "C'est le pourcentage ; on demande le nombre de " + C[5] + "."]], GF.barres([{ n, s: k }], [[0, 0, n, "100 % : " + u_(T, C[5]), 1], [0, 0, k, k * p + " % : ?", -1]])); },
      () => { const [o, lo, hi] = pk(ART), [n, p] = pk(PP.slice(0, 2)), [u, T] = tirP(lo, hi, n, 5), v = (n - 1) * u;
        return Q("barres-pct-baisse", 1, "Le schéma montre la baisse du prix d'" + o + ". Quel était le prix avant la baisse (en CHF) ?", T, "CHF", u, X(nb(v) + " \\div " + (n - 1) + " = " + nb(u)), "Prix avant la baisse (en CHF) ?",
          "Le prix soldé, ce sont " + (n - 1) + " parts sur " + n + " : une part (" + p + " %) vaut " + X(nb(v) + " \\div " + (n - 1) + " = " + nb(u)) + ", et le prix de départ " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " CHF.",
          [[v + v * p / 100, "Le pourcentage se calcule sur le prix de départ, pas sur le prix soldé."], [v + p, "On n'ajoute pas un pourcentage à un prix."], [u, "C'est une seule part (" + p + " %)."]], GF.barres([{ n, s: n - 1, c: 1 }], [[0, 0, n, "prix de départ : ?", 1], [0, 0, n - 1, "prix soldé : " + nb(v) + " CHF", -1]], null, [[0, n - 1, "−" + p + " %"]])); }],
    2: [() => { const [o, lo, hi] = pk(ART), [n, p] = pk(PP), [u, T] = tirP(lo, hi, n, n === 10 ? 2 : 5), v = (n - 1) * u;
        return Q("barres-pct-baisse-depart", 2, "Après une baisse de " + p + " %, " + o + " coûte " + nb(v) + " CHF. Quel était son prix avant la baisse (en CHF) ?", T, "CHF", u, X(nb(v) + " \\div " + (n - 1) + " = " + nb(u)) + " (" + p + " %)", "Prix avant la baisse (en CHF) ?",
          "Le nouveau prix, c'est " + (100 - p) + " % = " + (n - 1) + " parts de " + p + " % : une part vaut " + X(nb(v) + " \\div " + (n - 1) + " = " + nb(u)) + ", et le prix de départ (" + n + " parts) " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " CHF.",
          [[v + v * p / 100, "La baisse de " + p + " % se calcule sur le prix de départ, pas sur le nouveau prix."], [u, "C'est une seule part (" + p + " %)."], [v + p, "On n'ajoute pas un pourcentage à un prix."]], GF.barres([{ n, s: n - 1, c: 1 }], [[0, 0, n, "?", 1], [0, 0, n - 1, "", -1]])); },
      () => { const it = pk([["un abonnement de bus", 200, 900], ["le loyer d'un local de répétition", 300, 1200], ["un billet de train", 40, 160], ["un abonnement de fitness", 300, 900]]), [n, p] = pk(PP), [u, T] = tirP(it[1], it[2], n, n === 10 ? 2 : 5), v = (n + 1) * u;
        return Q("barres-pct-hausse-depart", 2, "Après une hausse de " + p + " %, " + it[0] + " coûte " + nb(v) + " CHF. Combien coûtait-il avant la hausse (en CHF) ?", T, "CHF", u, X(nb(v) + " \\div " + (n + 1) + " = " + nb(u)) + " (" + p + " %)", "Prix avant la hausse (en CHF) ?",
          "Le nouveau prix, c'est " + (100 + p) + " % = " + (n + 1) + " parts de " + p + " % : une part vaut " + X(nb(v) + " \\div " + (n + 1) + " = " + nb(u)) + ", et l'ancien prix (" + n + " parts) " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " CHF.",
          [[v - v * p / 100, "La hausse de " + p + " % se calcule sur l'ancien prix, pas sur le nouveau."], [v - p, "On ne retire pas un pourcentage d'un prix."], [u, "C'est une seule part (" + p + " %)."]], GF.barres([{ n, x: 1 }], [[0, 0, n, "?", 1], [0, 0, n + 1, "", -1]])); },
      () => { const [o, lo, hi] = pk(ART), k = pk([2, 3, 4]), p = 10 * k, [u, T] = tirP(lo, hi, 10, 2), r = k * u, v = T - r;
        return Q("barres-pct-reduc-final", 2, "Pendant les soldes, la réduction de " + p + " % sur " + o + " vaut " + nb(r) + " CHF. Combien coûte l'article soldé (en CHF) ?", v, "CHF", u, X(nb(r) + " \\div " + k + " = " + nb(u)) + " (10 %)", "Prix soldé (en CHF) ?",
          "La réduction, c'est " + p + " % = " + k + " parts de 10 % : une part vaut " + X(nb(r) + " \\div " + k + " = " + nb(u)) + ". Le prix soldé, c'est " + (10 - k) + " parts : " + X((10 - k) + " \\cdot " + nb(u) + " = " + nb(v)) + " CHF.",
          [[T, "C'est le prix avant les soldes ; on demande le prix soldé."], [r * (10 - k), "Les " + nb(r) + " CHF valent " + k + " parts, pas une seule."], [u, "C'est une seule part (10 %)."]], GF.barres([{ n: 10, s: 10 - k, c: k }], [[0, 10 - k, 10, "", 1], [0, 0, 10 - k, "?", -1]])); }],
    3: [() => { const A = pk(NG), B = pk(NF), c = pk([["Ce mois, # a gagné @ de plus que $ en gardant des enfants. À eux deux, ils ont gagné & CHF. Combien # a-t-il gagné (en CHF) ?", "CHF", 5, "gagné"],
          ["Pour une course caritative, # a récolté @ de plus que $. À eux deux, ils ont récolté & CHF. Combien # a-t-il récolté (en CHF) ?", "CHF", 5, "récolté"]]), [n, p] = pk(PP);
        for (;;) { const u = c[2] * I(2, 40 / (n === 10 ? 2 : 1)), w = (n + 1) * u, T = (2 * n + 1) * u; if (T > 1500) continue;
          return Q("barres-pct-plus-ensemble", 3, c[0].replace(/#/g, A).replace("$", B).replace("@", p + " %").replace("&", nb(T)), w, c[1], u, X(nb(T) + " \\div " + (2 * n + 1) + " = " + nb(u)), "Combien " + A + " a-t-il " + c[3] + " (en CHF) ?",
            B + " : 100 % = " + n + " parts de " + p + " % ; " + A + " : " + (100 + p) + " % = " + (n + 1) + " parts. Ensemble " + (2 * n + 1) + " parts = " + nb(T) + " CHF : une part vaut " + X(nb(T) + " \\div " + (2 * n + 1) + " = " + nb(u)) + ", et " + A + " " + X((n + 1) + " \\cdot " + nb(u) + " = " + nb(w)) + " CHF.",
            [[T / 2, "Ils n'ont pas la même somme : " + A + " a " + p + " % de plus."], [n * u, "C'est la somme de " + B + "."], [Math.round(T / 2 * (1 + p / 100)), "Les " + p + " % se calculent sur la somme de " + B + ", pas sur la moitié du total."]], null, p + " % de la somme de " + B); } },
      () => { const g = pk([["un camp de ski", "participants"], ["un club de natation", "membres"], ["une fanfare", "musiciens"], ["un tournoi de basket", "joueurs"]]), [n, p, k] = pk([[4, 25, 3], [5, 20, 3], [5, 20, 4], [10, 10, 6], [10, 10, 7]]);
        for (;;) { const u = I(2, 30), d = (2 * k - n) * u, T = n * u; if (T > 400 || T < 20 || d === T) continue;
          return Q("barres-pct-ecart", 3, "Dans " + g[0] + ", " + k * p + " % des " + g[1] + " sont des filles. Il y a " + d + " filles de plus que de garçons. Combien y a-t-il de " + g[1] + " ?", T, g[1], u, X(d + " \\div " + (2 * k - n) + " = " + u) + " (" + p + " %)", "Combien de " + g[1] + " ?",
            "Filles : " + k * p + " %, garçons : " + (100 - k * p) + " % ; l'écart, " + (2 * k - n) * p + " % = " + (2 * k - n) + " part" + (2 * k - n > 1 ? "s" : "") + " de " + p + " %, vaut " + d + " : une part vaut " + X(d + " \\div " + (2 * k - n) + " = " + u) + ", et 100 % " + X(n + " \\cdot " + u + " = " + T) + " " + g[1] + ".",
            [[Math.round(d * 100 / (k * p)), "Les " + d + " sont l'écart entre filles et garçons, pas les filles."], [k * u, "C'est le nombre de filles."], [d * n, "L'écart vaut " + (2 * k - n) * p + " %, pas " + p + " %."]], null, p + " % des " + g[1]); } },
      () => { const C = pk([["Sam", "CHF", "de son argent pour un jeu, puis", "de ce qui lui reste pour un livre. Il lui reste", "Combien avait-il au départ (en CHF) ?", 40, 400, 1],
          ["Une boulangerie", "pains", "de ses pains le matin, puis", "de ceux qui restent l'après-midi. Il lui reste", "Combien de pains avait-elle au départ ?", 40, 400, 1]]);
        const [n, p, j, f] = pk([[4, 25, 1, "le tiers"], [4, 25, 2, "les deux tiers"], [5, 20, 1, "le quart"], [5, 20, 2, "la moitié"], [5, 20, 3, "les trois quarts"], [10, 10, 3, "le tiers"], [10, 10, 6, "les deux tiers"]]);
        for (;;) { const u = I(2, 40), T = n * u, v = (n - 1 - j) * u; if (T < C[5] || T > C[6]) continue;
          return Q("barres-pct-reste-reste", 3, C[0] + (C[1] === "CHF" ? " dépense " : " vend ") + p + " % " + C[2] + " " + f + " " + C[3] + " " + nb(v) + " " + C[1] + ". " + C[4], T, C[1], u, dv(v, n - 1 - j) + " (" + p + " %)", C[4],
            "Barre de 100 % en " + n + " parts de " + p + " % : 1 part d'abord ; " + f + " des " + (n - 1) + " parts qui restent, c'est " + j + " part" + (j > 1 ? "s" : "") + ". Il reste " + (n - 1 - j) + " part" + (n - 1 - j > 1 ? "s" : "") + " = " + u_(v, C[1]) + " : une part vaut " + dv(v, n - 1 - j) + ", et le départ " + X(n + " \\cdot " + nb(u) + " = " + nb(T)) + " " + C[1] + ".",
            [[Math.round(v * 100 / (100 - p)), "N'oublie pas la 2e étape : " + f + " de ce qui reste."], [v * n / (n - 1), "Après la 1re dépense, il reste " + (n - 1) + " parts : " + f + " de ces parts part ensuite."], [u, "C'est une seule part (" + p + " %)."]], null, p + " % du départ"); } }],
  };
  /* ---------- problèmes (10e) : une barre par personne ---------- */
  const OBJ = [["billes", "Combien de billes a #"], ["cartes", "Combien de cartes a #"], ["timbres", "Combien de timbres a #"], ["autocollants", "Combien d'autocollants a #"], ["coquillages", "Combien de coquillages a #"]];
  const tit = (o, N) => o[1].replace("#", N) + " ?";
  const MULT = ["", "", "le double", "le triple", "le quadruple"];
  const BO = {
    1: [() => { const [A, B] = deux(), o = pk(OBJ); for (;;) { const m = I(2, 4), k = I(2, 15), u = I(3, 30), T = (m + 1) * u + k, w = m * u + k; if (T > 200 || u === k) continue;
        return Q("barres-plus-k", 1, "Le schéma compare les " + o[0] + " de " + A + " et de " + B + ". " + tit(o, B), w, o[0], u, X("(" + T + " - " + k + ") \\div " + (m + 1) + " = " + u), tit(o, B),
          "Sans les " + k + " en plus : " + (m + 1) + " parts = " + X(T + " - " + k + " = " + (T - k)) + " ; une part vaut " + X((T - k) + " \\div " + (m + 1) + " = " + u) + ", et " + B + " a " + X(m + " \\cdot " + u + " + " + k + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'a " + A + " (une part)."], [m * u, "N'oublie pas les " + k + " en plus."], [m * T / (m + 1) + k, "Retire d'abord les " + k + " en plus avant de partager."]], GF.barres([{ l: A, n: 1 }, { l: B, n: m, x: 0.7, xl: k }], [[1, 0, m + 0.7, "?", -1]], T)); } },
      () => { const [A, B] = deux(), o = pk(OBJ); for (;;) { const d = I(3, 25), u = I(5, 40), T = 2 * u + d, w = u + d; if (T > 200 || u === d) continue;
        return Q("barres-ecart-total", 1, "Le schéma compare les " + o[0] + " de " + A + " et de " + B + ". " + tit(o, B), w, o[0], u, X("(" + T + " - " + d + ") \\div 2 = " + u), tit(o, B),
          "Sans les " + d + " en plus : 2 parts = " + X(T + " - " + d + " = " + (T - d)) + " ; une part vaut " + X((T - d) + " \\div 2 = " + u) + ", et " + B + " a " + X(u + " + " + d + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'a " + A + "."], [T / 2, "Ils n'ont pas autant : " + B + " a " + d + " de plus."], [T - d, "Ce sont les deux parts ensemble."]], GF.barres([{ l: A, n: 1 }, { l: B, n: 1, x: 0.6, xl: d }], [[1, 0, 1.6, "?", -1]], T)); } },
      () => { const N = tri(), o = pk(OBJ); for (;;) { const m = I(2, 3), m3 = m + I(1, 2), u = I(3, 20), T = (1 + m + m3) * u, w = m3 * u; if (T > 240) continue;
        return Q("barres-trois", 1, "Le schéma compare les " + o[0] + " de " + N[0] + ", de " + N[1] + " et de " + N[2] + ". " + tit(o, N[2]), w, o[0], u, X(T + " \\div " + (1 + m + m3) + " = " + u), tit(o, N[2]),
          "En tout " + (1 + m + m3) + " parts = " + T + " : une part vaut " + X(T + " \\div " + (1 + m + m3) + " = " + u) + ", et " + N[2] + " a " + X(m3 + " \\cdot " + u + " = " + w) + " " + o[0] + ".",
          [[Math.round(T / 3), "Ils n'ont pas autant : compte les parts de chacun."], [u, "C'est une seule part."], [T - u, "C'est ce qu'ont " + N[1] + " et " + N[2] + " ensemble."]], GF.barres([{ l: N[0], n: 1 }, { l: N[1], n: m }, { l: N[2], n: m3 }], [[2, 0, m3, "?", -1]], T)); } }],
    2: [() => { const [A, B] = deux(), o = pk(OBJ); for (;;) { const m = I(2, 4), k = I(2, 15), u = I(3, 30), T = (m + 1) * u + k, w = m * u + k; if (T > 200 || [T, k, m].includes(w) || u === k) continue;
        return Q("barres-plus-k", 2, B + " a " + k + " " + o[0] + " de plus que " + MULT[m] + " de ce qu'a " + A + ". À eux deux, ils en ont " + T + ". " + tit(o, B), w, o[0], u, X("(" + T + " - " + k + ") \\div " + (m + 1) + " = " + u), tit(o, B),
          A + " : 1 part ; " + B + " : " + m + " parts + " + k + ". Sans les " + k + " : " + (m + 1) + " parts = " + (T - k) + " ; une part vaut " + X((T - k) + " \\div " + (m + 1) + " = " + u) + ", et " + B + " a " + X(m + " \\cdot " + u + " + " + k + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'a " + A + "."], [m * u, "N'oublie pas les " + k + " en plus."], [m * (T + k) / (m + 1) === w ? -1 : m * (T + k) / (m + 1), "Les " + k + " en plus se retirent du total, ils ne s'ajoutent pas."]], GF.barres([{ l: A, n: 1 }, { l: B, n: m, x: 0.7 }], [[1, 0, m + 0.7, "?", -1]], "")); } },
      () => { const [A, B] = deux(), o = pk(OBJ); for (;;) { const m = I(2, 4), u = I(3, 30), d = (m - 1) * u, w = m * u; if (w > 200 || d === w) continue;
        return Q("barres-fois-ecart", 2, B + " a " + MULT[m] + " du nombre de " + o[0] + " de " + A + ", soit " + d + " " + o[0] + " de plus que " + A + ". " + tit(o, B), w, o[0], u, X(d + " \\div " + (m - 1) + " = " + u), tit(o, B),
          A + " : 1 part ; " + B + " : " + m + " parts. L'écart, " + (m - 1) + " part" + (m > 2 ? "s" : "") + ", vaut " + d + " : une part vaut " + X(d + " \\div " + (m - 1) + " = " + u) + ", et " + B + " a " + X(m + " \\cdot " + u + " = " + w) + " " + o[0] + ".",
          [[d * m, "L'écart n'est pas une part : compte les parts de différence."], [u, "C'est ce qu'a " + A + "."], [d, "C'est l'écart entre " + B + " et " + A + ", pas ce qu'a " + B + "."]], GF.barres([{ l: A, n: 1 }, { l: B, n: m }], [[1, 1, m, "", -1], [1, 0, m, "?", 1]])); } },
      () => { const N = tri(), o = pk(OBJ); for (;;) { const d1 = I(2, 12), d2 = d1 + I(2, 12), u = I(5, 30), T = 3 * u + d1 + d2, w = u + d2; if (T > 240 || [d1, d2, T].includes(w) || u === d1 || u === d2) continue;
        return Q("barres-trois-ecarts", 2, N[1] + " a " + d1 + " " + o[0] + " de plus que " + N[0] + ", et " + N[2] + " en a " + d2 + " de plus que " + N[0] + ". À eux trois, ils en ont " + T + ". " + tit(o, N[2]), w, o[0], u, X("(" + T + " - " + d1 + " - " + d2 + ") \\div 3 = " + u), tit(o, N[2]),
          "Une part = ce qu'a " + N[0] + ". Sans les " + d1 + " et les " + d2 + " en plus : 3 parts = " + X(T + " - " + d1 + " - " + d2 + " = " + (3 * u)) + " ; une part vaut " + X(3 * u + " \\div 3 = " + u) + ", et " + N[2] + " a " + X(u + " + " + d2 + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'a " + N[0] + "."], [u + d1, "C'est ce qu'a " + N[1] + "."], [T / 3 === Math.round(T / 3) ? T / 3 : -1, "Ils n'ont pas autant : retire d'abord ce qu'ils ont en plus."]], GF.barres([{ l: N[0], n: 1 }, { l: N[1], n: 1, x: 0.5 }, { l: N[2], n: 1, x: 1 }], [[2, 0, 2, "?", -1]], "")); } }],
    3: [() => { const [A, B] = deux(), o = pk(OBJ.slice(0, 3)); for (;;) { const [m, n] = pk([[4, 2], [3, 2], [5, 2], [5, 3], [6, 3], [7, 3]]), k0 = I(2, 12), u = k0 * (n + 1) / (m - n), k = k0; if (!Number.isInteger(u) || u < 4 || m * u < 20 || m * u > 200 || k >= m * u) continue;
        const w = m * u; return Q("barres-transfert", 3, A + " a " + ["", "", "deux", "trois", "quatre", "cinq", "six", "sept"][m] + " fois plus de " + o[0] + " que " + B + ". " + A + " en donne " + k + " à " + B + " : " + A + " en a alors " + ["", "", "deux", "trois", "quatre"][n] + " fois plus que " + B + ". Combien de " + o[0] + " avait " + A + " au départ ?", w, o[0], u, X(u), "Combien de " + o[0] + " avait " + A + " au départ ?",
          "Au départ : " + B + " 1 part, " + A + " " + m + " parts. Après le don : " + A + " a " + m + " parts − " + k + ", " + B + " 1 part + " + k + ", et " + X(m + "u - " + k + " = " + n + "(u + " + k + ")") + " : " + (m - n) + " part" + (m - n > 1 ? "s" : "") + " = " + (n + 1) * k + ", une part vaut " + X(u) + ". " + A + " avait " + X(m + " \\cdot " + u + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'avait " + B + "."], [w - k, "C'est ce qu'il reste à " + A + " après le don."], [m * k, "Écris la situation après le don avec des parts."]], null, "ce que " + B + " avait au départ"); } },
      () => { const N = tri(), c = pk([["Trois amis se partagent & CHF gagnés à un vide-grenier. # reçoit le double de ce que reçoit @, et % reçoit ! CHF de plus que @. Combien reçoit la personne qui reçoit le plus (en CHF) ?", "CHF", "Le plus grand montant (en CHF) ?"],
          ["Trois classes récoltent & kg de déchets lors d'un nettoyage. La classe de # en récolte le double de celle de @, et celle de % ! kg de plus que celle de @. Quelle masse récolte la classe qui en récolte le plus (en kg) ?", "kg", "La plus grande masse (en kg) ?"]]);
        for (;;) { const u = I(6, 40), d = I(2, u - 2), T = 4 * u + d, w = 2 * u; if (T > 300 || d === u) continue;
          return Q("barres-trois-relations", 3, c[0].replace("&", T).replace("#", N[1]).replace(/@/g, N[0]).replace("%", N[2]).replace("!", d), w, c[1], u, X("(" + T + " - " + d + ") \\div 4 = " + u), c[2],
            N[0] + " : 1 part ; " + N[1] + " : 2 parts ; " + N[2] + " : 1 part + " + d + ". Sans les " + d + " : 4 parts = " + (T - d) + " ; une part vaut " + X((T - d) + " \\div 4 = " + u) + ". " + N[1] + " a le plus : " + X("2 \\cdot " + u + " = " + w) + " " + c[1] + " (" + N[2] + " : " + (u + d) + ").",
            [[u + d, "C'est la part de " + N[2] + " : compare les trois."], [u, "C'est la part de " + N[0] + "."], [Math.round(T / 2), "Compte les parts : il y en a 4, plus les " + d + "."]], null, "la part de " + N[0]); } },
      () => { const [A, B] = deux(), o = pk(OBJ); for (;;) { const m = I(3, 4), k = I(2, 12), u = I(k + 1, 30), T = (m + 1) * u - k, w = m * u - k; if (T > 200 || w === u || [T, k].includes(w)) continue;
        return Q("barres-moins-k", 3, B + " a " + k + " " + o[0] + " de moins que " + MULT[m] + " de ce qu'a " + A + ". À eux deux, ils en ont " + T + ". " + tit(o, B), w, o[0], u, X("(" + T + " + " + k + ") \\div " + (m + 1) + " = " + u), tit(o, B),
          A + " : 1 part ; " + B + " : " + m + " parts − " + k + ". Avec les " + k + " qui manquent : " + (m + 1) + " parts = " + X(T + " + " + k + " = " + (T + k)) + " ; une part vaut " + X((T + k) + " \\div " + (m + 1) + " = " + u) + ", et " + B + " a " + X(m + " \\cdot " + u + " - " + k + " = " + w) + " " + o[0] + ".",
          [[u, "C'est ce qu'a " + A + "."], [Number.isInteger((T - k) / (m + 1)) ? m * (T - k) / (m + 1) - k : -1, "Il manque " + k + " : on les ajoute au total, on ne les retire pas."], [m * u, "N'oublie pas les " + k + " en moins."]], null, "ce qu'a " + A); } }],
  };
  /* ---------- branchement : part fixe P dans le tirage de la classe (f.only + f.co), système romand hors MP ---------- */
  /* tirage refait (40 essais) tant que la réponse ou la valeur d'une part est écrite sur la figure, ou que la réponse se lit dans
     l'énoncé (answerShown) ou que la question est triviale */
  const fnum = (q) => ((q.fig || "").replace(/<[^>]+>/g, " ").replace(/'/g, "").match(/\d+(?:,\d+)?/g) || []).map((t) => +t.replace(",", "."));
  const OK = (f) => () => { let q; for (let i = 0; i < 40; i++) { q = f(); const fn = fnum(q); if (!fn.includes(q.spec.value) && !fn.includes(q.guide[0].spec.value) && !answerShown(q) && !trivialQ(q, 0) && !(q.traps || []).some((z) => new RegExp("(^|[^\\d,'])" + q.spec.value + "([^\\d,']|$)").test(z.m))) break; } return q; };
  for (const T of [FO, PO, BO]) for (const lv in T) T[lv] = T[lv].map(OK);
  const PB = (globalThis.PILOTE2 = { fractout: FO, pct: PO, probeq: BO }), G = { fractout: [9, 10], pct: [10], probeq: [10] };
  for (const id in G) for (const lv of [1, 2, 3]) { const L = VARX[id] && VARX[id][lv]; if (!L) continue;
    L.forEach((g, i) => { if (!g.only || !g.co || !g.co.some((c) => G[id].includes(c))) return;
      const w = () => { const p = typeof Engine !== "undefined" && Engine.curProf; if (p && p.system === "CH" && p.track !== "mp" && G[id].includes(p.grade) && g.co.includes(p.grade) && R.rand() < P) { const q = pk(PB[id][lv])(); q.co = [p.grade]; return q; } return g(); };
      L[i] = Object.assign(w, g); }); }
  // Techniques (TECH : grille « Je sais… », test du Jour J), classes visées seulement (accesseur posé après ceux des classes, copie).
  const TB = (gs, id, M2) => { if (typeof TECH === "undefined") return; const d0 = Object.getOwnPropertyDescriptor(TECH, id), prev = () => (d0 ? (d0.get ? d0.get.call(TECH) : d0.value) : undefined);
    Object.defineProperty(TECH, id, { configurable: true, enumerable: true, get: () => { const T = prev(), p = typeof state !== "undefined" && state && state.profile; if (!Array.isArray(T) || !p || p.system !== "CH" || p.track === "mp" || !gs.includes(p.grade)) return T;
      return T.map((t) => { const add = M2.filter(([re, cx]) => re.test(t[0]) && !t[1].includes(cx)).map((z) => z[1]); return add.length ? [t[0], t[1].concat(add)] : t; }); },
      set: (v) => Object.defineProperty(TECH, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
  const tout = /Retrouver le tout/, qte = /Fraction d'une quantité/, reste = /Ce qui reste/;
  TB([9, 10], "fractout", [[tout, "barres-tout"], [tout, "barres-reste-tout"], [tout, "barres-ecart"], [tout, "barres-compare"], [tout, "barres-equilibre"], [qte, "barres-partie"], [qte, "barres-reste-partie"], [reste, "barres-reste"], [tout, "barres-reste-reste"]]);
  const dep = /Retrouver la valeur/, pq = /Pourcentage d'une quantité/, var_ = /Augmentation, diminution/;
  TB([10], "pct", [[dep, "barres-pct-tout"], [pq, "barres-pct-partie"], [dep, "barres-pct-baisse"], [dep, "barres-pct-baisse-depart"], [dep, "barres-pct-hausse-depart"], [var_, "barres-pct-reduc-final"], [var_, "barres-pct-plus-ensemble"], [dep, "barres-pct-ecart"], [dep, "barres-pct-reste-reste"]]);
  TB([10], "probeq", ["barres-plus-k", "barres-ecart-total", "barres-trois", "barres-fois-ecart", "barres-trois-ecarts", "barres-transfert", "barres-trois-relations", "barres-moins-k"].map((cx) => [/Nombres et âges/, cx]));
})();
