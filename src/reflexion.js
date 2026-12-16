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
