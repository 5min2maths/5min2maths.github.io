// Chantier 11e · 5. Calcul littéral (15.11) : leçons actives (devine / manipule / retiens) et rappels de cours
// pour litelab, valnum, reduire, monomes, parenth, distrib, idrem, factor. Chargé après active.js et lessons2.js.
// Pas de TeX dans ce qui est redessiné (exposants en caractères ², ³…).
(function () {
  const R2 = {
    litelab: ["Écrire une expression littérale", "Une lettre remplace un nombre qu'on ne connaît pas, ou n'importe quel nombre.",
      "Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » commence par « le triple de » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » commence par « la somme » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\). Avec \\(n\\) entier : \\(2n\\) est pair, \\(2n + 1\\) est impair, \\(n\\) et \\(n + 1\\) sont consécutifs.",
      ["Le double de \\(x\\), diminué de 7 : \\(2x - 7\\).", "Le carré de la somme de \\(a\\) et \\(b\\) : \\((a + b)^2\\).", "Périmètre d'un rectangle \\(x\\) sur \\(x + 3\\) : \\(2x + 2(x + 3) = 4x + 6\\)."],
      "Sans parenthèses, la multiplication passe avant l'addition : \\(3x + 5\\) n'est pas \\(3(x + 5)\\)."],
    valnum: ["Calculer la valeur d'une expression", "Remplacer une lettre par un nombre, c'est substituer.",
      "On remplace chaque lettre par sa valeur, entre parenthèses si elle est négative. Puis on respecte les priorités : puissances, puis multiplications et divisions, puis additions et soustractions.",
      ["\\(3x^2 - 2x\\) pour \\(x = -2\\) : \\(3 \\cdot (-2)^2 - 2 \\cdot (-2) = 12 + 4 = 16\\).", "\\(a^2 - 3ab\\) pour \\(a = -1\\), \\(b = 2\\) : \\(1 + 6 = 7\\)."],
      "\\((-2)^2 = 4\\), mais \\(-2^2 = -4\\) : sans parenthèses, le carré ne porte que sur 2."],
    reduire: ["Réduire une expression", "Réduire, c'est regrouper les termes semblables.",
      "Deux termes sont semblables s'ils ont exactement la même partie littérale (mêmes lettres, mêmes exposants). On additionne leurs coefficients. On ordonne ensuite du plus grand exposant au plus petit.",
      ["\\(5x + 3 - 2x + 7 = 3x + 10\\).", "\\(3x^2 - 5x + 2x^2 + 7x = 5x^2 + 2x\\).", "\\(2xy + 3x - xy = xy + 3x\\)."],
      "\\(x\\) et \\(x^2\\) ne sont pas semblables : \\(3x + 2x^2\\) ne se réduit pas, et \\(x^2 + x^2 = 2x^2\\) (pas \\(x^4\\))."],
    monomes: ["Multiplier des monômes", "Un monôme est un produit d'un nombre (le coefficient) et de lettres.",
      "Pour multiplier des monômes, on multiplie les coefficients entre eux, puis les lettres entre elles : pour une même lettre, on additionne les exposants. Une lettre sans exposant a l'exposant 1. Pour une puissance, chaque facteur est élevé à cette puissance.",
      ["\\(3x \\cdot 4x = 12x^2\\).", "\\(2x^3 \\cdot 5x^2 = 10x^5\\).", "\\((-3x^2)^2 = 9x^4\\)."],
      "On additionne les exposants quand on multiplie : \\(x^2 \\cdot x^3 = x^5\\), pas \\(x^6\\)."],
    parenth: ["Supprimer des parenthèses", "Le signe devant une parenthèse décide de ce qui arrive aux termes à l'intérieur.",
      "Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe. Avec des crochets, on commence par l'intérieur.",
      ["\\(x + (3 - 2x) = x + 3 - 2x = -x + 3\\).", "\\(x - (3 - 2x) = x - 3 + 2x = 3x - 3\\).", "\\(-(4x - 7 + y) = -4x + 7 - y\\)."],
      "Le « − » change le signe de <b>tous</b> les termes, pas seulement du premier."],
    distrib: ["Développer", "Développer, c'est transformer un produit en somme.",
      "Simple distributivité : \\(k(a + b) = ka + kb\\). Double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la deuxième, \\((a + b)(c + d) = ac + ad + bc + bd\\). On réduit ensuite.",
      ["\\(3(2x - 5) = 6x - 15\\).", "\\((x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10\\).", "\\(2x(4x^2 + x - 3) = 8x^3 + 2x^2 - 6x\\)."],
      "Dans \\((x + 2)(x - 5)\\), il y a 4 produits : n'oublie pas les produits « croisés »."],
    idrem: ["Identités remarquables", "Trois produits reviennent si souvent qu'on les connaît par cœur.",
      "\\((a + b)^2 = a^2 + 2ab + b^2\\). \\((a - b)^2 = a^2 - 2ab + b^2\\). \\((a + b)(a - b) = a^2 - b^2\\). Le terme du milieu, \\(2ab\\), s'appelle le double produit.",
      ["\\((x + 3)^2 = x^2 + 6x + 9\\).", "\\((2x - 5)^2 = 4x^2 - 20x + 25\\).", "\\((x + 4)(x - 4) = x^2 - 16\\)."],
      "\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque le double produit \\(6x\\)."],
    factor: ["Factoriser", "Factoriser, c'est transformer une somme en produit : le contraire de développer.",
      "Mise en évidence : on cherche le facteur commun (nombre, lettre ou parenthèse) et on l'écrit devant, \\(ka + kb = k(a + b)\\). Sinon, on reconnaît une identité : \\(a^2 - b^2 = (a - b)(a + b)\\), \\(a^2 + 2ab + b^2 = (a + b)^2\\). Factoriser au maximum : on continue tant qu'un facteur se factorise encore. On vérifie toujours en développant.",
      ["\\(6x + 9 = 3(2x + 3)\\).", "\\(x^2 - 25 = (x - 5)(x + 5)\\).", "\\(2x^2 - 8 = 2(x^2 - 4) = 2(x - 2)(x + 2)\\)."],
      "Dans \\(3x(2x + 1) - (2x + 1)\\), le deuxième terme vaut \\(-1 \\cdot (2x + 1)\\) : il reste \\(-1\\), donc \\((2x + 1)(3x - 1)\\)."],
  };
  for (const [id, v] of Object.entries(R2)) LESSONS[id] = L_(...v);

  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = (n) => String(n).split("").map((d) => SUP[+d]).join("");
  const nb = (v) => String(+(+v).toFixed(3)).replace(".", ",").replace("-", "−");
  const term = (c, l, first) => { const s = c < 0 ? (first ? "−" : " − ") : first ? "" : " + "; const a = Math.abs(c); return s + (l ? (a === 1 ? "" : a) + l : a); };
  const g11 = () => typeof state !== "undefined" && !!state && !!state.profile && +state.profile.grade >= 11; /* 10.12 : ajouts de 11e (comme prio11, active.js) */
  const poly = (ts) => { const f = ts.filter(([c]) => c !== 0); return f.length ? f.map(([c, l], i) => term(c, l, i === 0)).join("") : "0"; };

  Object.assign(ACTIVE, {
    // ---- Écrire une expression : deux machines ----
    litelab: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: () => { const r = { regle: "Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\).", exemple: ["Machine A « × 3, puis + 5 » : \\(3x + 5\\) ; 5 donne 20.", "Machine B « + 5, puis × 3 » : \\(3(x + 5) = 3x + 15\\) ; 5 donne 30.", "Toujours \\(B - A = 3x + 15 - (3x + 5) = 10\\)."] }; if (g11()) r.exemple = r.exemple.concat(["Rectangle de largeur \\(x\\) et de longueur \\(2x\\) : aire \\(x \\cdot 2x = 2x^2\\), périmètre \\(2x + 2 \\cdot 2x = 6x\\).", "Les deux entiers qui suivent \\(n\\) : \\(n + 1\\) et \\(n + 2\\) ; leur somme : \\(n + 1 + n + 2 = 2n + 3\\).", "Quatre billets de bus à \\(3a + 2\\) CHF : \\(4(3a + 2) = 12a + 8\\), chaque billet a sa taxe de 2 CHF.", /* 17.12 (lecture critique 11e ch. 5, n° 2 : carré de la somme et mise en équation d'une situation pas préparés ; nombres hors des tirages) */ "« Le carré de la somme de \\(m\\) et de \\(n\\) » : \\((m + n)^2\\) ; « la somme des carrés de \\(m\\) et de \\(n\\) » : \\(m^2 + n^2\\). Ce n'est pas la même chose.", "Si Léo a \\(x\\) ans et que sa mère a 5 ans de moins que le triple de l'âge de Léo, alors sa mère a \\(3x - 5\\) ans ; à eux deux : \\(x + 3x - 5 = 4x - 5\\) ans."]); /* 17.12 (lecture critique 11e ch. 5, grave n° 1) : exemples (rectangle, entiers, courses) qui résolvaient les N3 et le défi avec les mêmes nombres → autres situations */ return r; },
      /* 10.12 (lecture critique ch. 5 de 11e, n° 8 : la leçon faisait résoudre, les questions font traduire une figure) */
      get plus() { return g11() ? [{ d: "Un rectangle a une largeur \\(x\\) et une longueur \\(x + 3\\). Son aire développée s'écrit \\(x^2 + kx\\). Tape \\(k\\).", ans: 3, ok: "Aire = largeur · longueur \\(= x(x + 3) = x^2 + 3x\\) : toute la longueur \\(x + 3\\) est multipliée par \\(x\\).", no: "Aire = largeur · longueur : \\(x \\cdot (x + 3)\\), avec des parenthèses." },
        /* 15.12 (lecture du 14.12, n° 8 : entiers qui précèdent n et somme en contexte, niveaux 2 et 3) */
        { d: "Soit \\(n\\) un entier. Le produit des deux entiers qui précèdent \\(n\\) se développe en \\(n^2 - 3n + c\\). Tape \\(c\\).", ans: 2, ok: "Les deux entiers avant \\(n\\) : \\(n - 1\\) et \\(n - 2\\). \\((n - 1)(n - 2) = n^2 - 2n - n + 2 = n^2 - 3n + 2\\).", no: "Les deux entiers qui précèdent \\(n\\) s'écrivent \\(n - 1\\) et \\(n - 2\\) : développe leur produit (quatre produits)." },
        { d: "Une entrée à la piscine coûte \\(4a + 3\\) CHF (\\(a\\) : nombre de leçons). Cinq entrées identiques coûtent \\(20a + b\\) CHF. Tape \\(b\\).", ans: 15, ok: "5(4a + 3) = 20a + 15 : chaque entrée a sa part fixe de 3 CHF.", no: "Multiplie TOUTE l'entrée par 5 : 5(4a + 3)." }] : undefined; }, /* 11e et au-delà */
      predict: { q: "« Le triple de la somme de x et 5 » s'écrit…", choices: ["\\(3x + 5\\)", "\\(3(x + 5)\\)"], good: 1, why: "La phrase commence par « le triple de… » : c'est l'opération qu'on fait en dernier. On calcule d'abord la somme \\(x + 5\\), puis on la triple. Il faut des parenthèses." },
      defis: ["Voici la machine A : « × 3, puis + 5 ». Trouve le nombre qui donne 20.", "Voici la machine B : « + 5, puis × 3 ». Trouve le nombre qui donne 30.", "Compare les deux machines : essaie trois nombres. Que vaut toujours \\(B - A\\) ?"],
      play(box, onWin) {
        let n = 2, step = 0; const seen = new Set();
        // Une machine à la fois (retour de l'utilisateur, 15.11) : A seule, puis B seule, puis les deux et l'écart.
        const draw = () => {
          const A = 3 * n + 5, B = 3 * (n + 5), sv = `<span class="sub-val">${nb(n)}</span>`; /* 16.12 : nombre mis à la place de n en surbrillance (comme valnum) */
          const mA = `<div class="act-out"><b>Machine A</b> <span class="small muted">(× 3, puis + 5)</span><br>3 · ${sv} + 5 = <b>${nb(A)}</b></div>`;
          const mB = `<div class="act-out"><b>Machine B</b> <span class="small muted">(+ 5, puis × 3)</span><br>(${sv} + 5) · 3 = <b>${nb(B)}</b></div>`;
          const body = step === 0 ? mA + '<div class="small muted">La machine A s\'écrit 3n + 5.</div>'
            : step === 1 ? mB + '<div class="small muted">Nouvelle machine : on ajoute 5 <b>d\'abord</b>. Elle s\'écrit 3(n + 5).</div>'
            : mA + mB + `<div class="act-out">B − A = ${nb(B)} − ${nb(A)} = <b>${nb(B - A)}</b></div><div class="small muted">Essais : ${seen.size} sur 3</div>`;
          box.innerHTML = actStepper("Nombre choisi", n, "n") + body;
          actBindStepper(box, "n", () => n, (v) => { n = v; seen.add(v); draw(); check(); }, -10, 20);
        };
        const check = () => {
          if (step === 0 && 3 * n + 5 === 20) { onWin(0, "n = 5 : 3 · 5 + 5 = 20."); step = 1; seen.clear(); draw(); }
          else if (step === 1 && 3 * (n + 5) === 30) { onWin(1, "n = 5 : (5 + 5) · 3 = 30. Même nombre de départ que pour A, mais pas le même résultat : l'ordre des opérations compte."); step = 2; seen.clear(); draw(); }
          else if (step === 2 && seen.size >= 3) { onWin(2, "B − A vaut toujours 10 : 3(n + 5) − (3n + 5) = 3n + 15 − 3n − 5 = 10. Le calcul littéral le prouve pour tous les nombres."); step = 3; }
        };
        draw();
      },
    },
    // ---- Valeur numérique : curseur ----
    valnum: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      /* 10.12 (lecture critique ch. 5 de 11e, n° 7 : la leçon ne préparait ni la valeur fractionnaire ni les deux lettres) : en 11e
         et au-delà seulement (la leçon de 9e, notion de base, et de 5e en France ne change pas), comme prio (active.js). */
      retiens: () => ({ exemple: g11() ? ["\\(2x^2 - 3x\\) pour \\(x = 3\\) : \\(2 \\cdot 9 - 9 = 9\\).", "Pour \\(x = -2\\) : \\(2 \\cdot (-2)^2 - 3 \\cdot (-2) = 8 + 6 = 14\\).", "Pour \\(x = -\\frac{2}{3}\\) : \\(x^2 = \\frac{4}{9}\\) (le carré d'un nombre négatif est positif).", "Deux lettres : \\(a^2 - 3ab\\) pour \\(a = -1\\) et \\(b = 2\\) : \\(1 + 6 = 7\\).", "\\(ax + b\\) vaut 7 pour \\(x = 1\\) et 13 pour \\(x = 3\\) : \\(a = (13 - 7) \\div 2 = 3\\), puis \\(b = 7 - 3 = 4\\).", "Formule à l'envers : \\(\\left(\\frac{v}{10}\\right)^2 = 49\\) donne \\(\\frac{v}{10} = 7\\), donc \\(v = 70\\)."] : ["\\(2x^2 - 3x\\) pour \\(x = 3\\) : \\(2 \\cdot 9 - 9 = 9\\).", "Pour \\(x = -2\\) : \\(2 \\cdot (-2)^2 - 3 \\cdot (-2) = 8 + 6 = 14\\).", "Pour \\(x = 1{,}5\\) : \\(2 \\cdot 2{,}25 - 4{,}5 = 0\\)."] }),
      get plus() { return g11() ? [{ d: "Pour \\(x = -\\frac{2}{3}\\), tape la valeur de \\(x^2\\) (fraction acceptée).", ans: 4 / 9, ok: "\\(\\left(-\\frac{2}{3}\\right)^2 = \\left(-\\frac{2}{3}\\right) \\cdot \\left(-\\frac{2}{3}\\right) = \\frac{4}{9}\\) : positif.", no: "Multiplie la fraction par elle-même : numérateurs entre eux, dénominateurs entre eux." },
        { d: "Calcule \\(a^2 - 3ab\\) pour \\(a = -1\\) et \\(b = 2\\).", ans: 7, ok: "\\((-1)^2 - 3 \\cdot (-1) \\cdot 2 = 1 + 6 = 7\\).", no: "Remplace chaque lettre par sa valeur entre parenthèses : \\((-1)^2 - 3 \\cdot (-1) \\cdot 2\\)." },
        /* 15.12 (lecture du 14.12, n° 8 : ax + b à partir de deux valeurs, formule à l'envers, niveau 3) */
        { d: "Une expression \\(ax + b\\) vaut 7 pour \\(x = 1\\) et 13 pour \\(x = 3\\). Tape \\(a\\).", ans: 3, ok: "\\(x\\) augmente de 2 et la valeur de \\(13 - 7 = 6\\) : \\(a = 6 \\div 2 = 3\\) (et \\(b = 7 - 3 = 4\\)).", no: "De combien \\(x\\) augmente-t-il ? Et la valeur ? Divise l'un par l'autre." },
        { d: "Distance de freinage : \\(d = \\left(\\frac{v}{10}\\right)^2\\) (\\(d\\) en m, \\(v\\) en km/h). Pour \\(d = 49\\) m, tape \\(v\\).", ans: 70, ok: "\\((v \\div 10)^2 = 49\\), donc \\(v \\div 10 = 7\\) et \\(v = 70\\) km/h.", no: "Quel nombre positif a pour carré 49 ? C'est \\(v \\div 10\\)." }] : undefined; },
      predict: { q: "Combien vaut \\(x^2\\) pour \\(x = -3\\) ?", choices: ["−9", "9", "−6"], good: 1, why: "\\((-3)^2 = (-3) \\cdot (-3) = 9\\) : le carré d'un nombre négatif est positif." },
      defis: ["Trouve un nombre \\(x\\) qui donne 9 pour \\(2x^2 - 3x\\).", "Trouve un nombre négatif \\(x\\) qui donne 14.", "Trouve un nombre \\(x\\) non nul qui donne 0."],
      play(box, onWin) {
        let k = 2, step = 0; const x = () => k / 2;
        const draw = () => {
          const v = 2 * x() * x() - 3 * x();
          /* 16.12 (enseignant, commentaire lecon-valnum) : la valeur mise à la place de x en surbrillance (rouge sur jaune, .sub-val) */
          const sv = `<span class="sub-val">${nb(x())}</span>`;
          box.innerHTML = actStepper("x", nb(x()), "x") + `<div class="act-out">2 · (${sv})² − 3 · (${sv}) = 2 · ${nb(x() * x())} ${-3 * x() < 0 ? "−" : "+"} ${nb(Math.abs(3 * x()))} = <b>${nb(v)}</b></div>`;
          box.querySelectorAll('[data-st="x"]').forEach((b) => (b.onclick = () => { k = Math.max(-8, Math.min(8, k + +b.dataset.d)); draw(); check(); }));
          $hint(box, "Chaque clic change x de 0,5.");
        };
        const check = () => {
          const v = 2 * x() * x() - 3 * x();
          if (step === 0 && v === 9) { onWin(0, "x = " + nb(x()) + " : 2 · " + nb(x() * x()) + " − " + nb(3 * x()).replace("−", "(−") + (x() < 0 ? ")" : "") + " = 9."); step = 1; }
          else if (step === 1 && v === 14 && x() < 0) { onWin(1, "x = −2 : 2 · 4 + 6 = 14. Le carré de −2 est positif, et −3 · (−2) = +6."); step = 2; }
          else if (step === 2 && v === 0 && x() !== 0) { onWin(2, "x = 1,5 : 2 · 2,25 − 4,5 = 0."); step = 3; }
        };
        draw();
      },
    },
    // ---- Monômes : tirer les rangées de facteurs x ----
    /* 16.12 (/contenu curseurs ; « pas de curseur +/− qui fait tâtonner ») : les boutons − / + de m et n sont remplacés par un
       geste sur la figure : on tire le bout de chaque rangée de facteurs x ; puis une question « à toi » tapée. */
    monomes: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Pour multiplier des puissances d'une même lettre, on additionne les exposants : \\(x^m \\cdot x^n = x^{m + n}\\), car on compte les facteurs \\(x\\).", exemple: ["\\(x^2 \\cdot x^3 = (x \\cdot x) \\cdot (x \\cdot x \\cdot x) = x^5\\).", "\\(x^3 \\cdot x^4 = x^7\\).", "\\(x^4 \\cdot x^4 = x^8\\)."] },
      predict: { q: "\\(x^2 \\cdot x^3\\) = ?", choices: ["\\(x^6\\)", "\\(x^5\\)", "\\(2x^5\\)"], good: 1, why: "\\(x^2 \\cdot x^3 = (x \\cdot x) \\cdot (x \\cdot x \\cdot x)\\) : cinq facteurs \\(x\\), donc \\(x^5\\). On additionne les exposants." },
      defis: ["Obtiens \\(x^7\\) avec \\(x^m \\cdot x^n\\), où \\(m = 3\\).", "Obtiens \\(x^5\\) avec \\(m = n + 1\\).", "Obtiens \\(x^8\\) avec \\(m = n\\)."],
      play: (() => {
        const X0 = 40, U = 34, YR = [32, 94];
        const o = { W: 320, H: 122, aria: "deux rangées de facteurs x",
          note: "Tire le bout de chaque rangée (ou flèches du clavier) : chaque case est un facteur x.",
          init: () => ({ m: 2, n: 2 }),
          handles: (st) => [st.m, st.n].map((v, k) => ({ x: X0 + v * U + 6, y: YR[k], label: (k ? "n = " : "m = ") + v, role: "slider", svg: '<rect x="-5" y="-20" width="10" height="40" rx="5" fill="var(--margin)" stroke="var(--paper)" stroke-width="2"/>', hit: { x: -26, y: -28, w: 52, h: 56 } })),
          move: (st, k, p) => { st[k ? "n" : "m"] = MANIP.clamp(Math.round((p.x - 6 - X0) / U), 1, 8); },
          nudge: (st, k, dx, dy) => { const c = k ? "n" : "m"; st[c] = MANIP.clamp(st[c] + dx + dy, 1, 8); },
          draw: (st) => { let g = ""; [st.m, st.n].forEach((v, k) => { const y = YR[k]; g += `<text x="${X0 - 6}" y="${y + 6}" text-anchor="end" class="f-txt" font-size="16" font-weight="700">x${sup(v)}</text>`;
            for (let i = 0; i < v; i++) g += `<rect x="${X0 + i * U + 2}" y="${y - 15}" width="${U - 4}" height="30" rx="5" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="${X0 + i * U + U / 2}" y="${y + 5}" text-anchor="middle" class="f-txt" font-size="15" font-weight="700">x</text>`; });
            return g; },
          out: (st) => `x${sup(st.m)} · x${sup(st.n)} = x${sup(st.m + st.n)} &nbsp;(${st.m} + ${st.n} = ${st.m + st.n} facteurs x)`,
          hint: (st, s) => (s === 0 ? (st.m !== 3 ? "m = 3 : la première rangée a 3 facteurs x." : "Il faut 7 facteurs x en tout.") : s === 1 ? (st.m + st.n === 5 ? "5 facteurs, oui ; mais m = n + 1 : une case de plus en haut." : "Il faut 5 facteurs x en tout.") : st.m + st.n === 8 ? "8 facteurs, oui ; mais m = n : deux rangées égales." : "Il faut 8 facteurs x en tout."),
          goal: [(st) => (st.m === 3 && st.n === 4 ? "x³ · x⁴ = x⁷ : 3 + 4 = 7 facteurs x." : ""), (st) => (st.m === 3 && st.n === 2 ? "x³ · x² = x⁵." : ""), (st) => (st.m === 4 && st.n === 4 ? "x⁴ · x⁴ = x⁸, c'est aussi (x⁴)²." : "")],
          ask: [{ q: "x² · x⁶ = xᵏ. Tape k.", ans: 8, ok: "2 + 6 = 8 facteurs x : x⁸.", no: "Compte les facteurs x : 2 dans x², 6 dans x⁶." }, null,
            { q: "x⁵ · x = xᵏ. Tape k.", ans: 6, ok: "x, c'est x¹ : 5 + 1 = 6, donc x⁶.", no: "x tout seul est un facteur x : x = x¹." }] };
        let f; return (box, onWin) => (f = f || manipLesson(o))(box, onWin);
      })(),
    },
    // ---- Parenthèses : retourner les signes ----
    parenth: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: () => ({ regle: "Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe.", exemple: ["\\(7 - (2x - 5 + y) = 7 - 2x + 5 - y\\).", "\\(4x + (3 - x) = 4x + 3 - x = 3x + 3\\).", "\\(-(-a + 2b - 6) = a - 2b + 6\\)."].concat(g11() ? ["De l'intérieur vers l'extérieur : \\(x - (x - (x - 7))\\) \\(= x - (x - x + 7) = x - 7\\).", "Parenthèse à trouver : \\(5x - (\\ldots) = 2x + 3\\), donc \\((\\ldots) = 5x - (2x + 3) = 3x - 3\\)."] : []) }),
      /* 15.12 (lecture du 14.12, n° 9 : parenthèses imbriquées et parenthèse à trouver, niveaux 2 et 3) : 11e et au-delà */
      get plus() { return g11() ? [{ d: "Simplifie \\(x - (x - (x - 7))\\) en commençant par l'intérieur. Le résultat s'écrit \\(x + c\\) : tape \\(c\\).", ans: -7, ok: "\\(x - (x - 7) = x - x + 7 = 7\\), puis \\(x - 7\\) : de l'intérieur vers l'extérieur.", no: "Simplifie d'abord \\(x - (x - 7)\\) : le « − » change les deux signes." },
        { d: "\\(5x - (\\ldots) = 2x + 3\\) pour tout \\(x\\). La parenthèse s'écrit \\(3x + b\\) : tape \\(b\\).", ans: -3, ok: "La parenthèse vaut \\(5x - (2x + 3) = 3x - 3\\). Contrôle : \\(5x - (3x - 3) = 2x + 3\\).", no: "La parenthèse, c'est ce qu'on enlève à \\(5x\\) pour obtenir \\(2x + 3\\) : calcule \\(5x - (2x + 3)\\)." }] : undefined; },
      predict: { q: "\\(x - (3 - 2x)\\) = ?", choices: ["\\(x - 3 - 2x\\)", "\\(x - 3 + 2x\\)"], good: 1, why: "Le « − » devant la parenthèse change le signe de chaque terme : \\(-(3 - 2x) = -3 + 2x\\)." },
      defis: ["Enlève la parenthèse de \\(7 - (2x - 5 + y)\\) : touche les termes dont le signe change.", "Même chose avec \\(4x + (3 - x)\\).", "Et avec \\(-(-a + 2b - 6)\\)."],
      play(box, onWin) {
        const E = [{ head: "7 − (", terms: [2, -5, 1], lit: ["x", "", "y"], minus: true }, { head: "4x + (", terms: [3, -1], lit: ["", "x"], minus: false }, { head: "−(", terms: [-1, 2, -6], lit: ["a", "b", ""], minus: true }];
        let step = 0, flip = [];
        const draw = () => {
          if (step >= E.length) return;
          const e = E[step]; if (flip.length !== e.terms.length) flip = e.terms.map(() => false);
          const shown = e.terms.map((c, i) => (flip[i] ? -c : c)), pre = e.head.replace(/[−+]\s*\($/, "").trim();
          box.innerHTML = `<div class="act-out">${e.head}${poly(e.terms.map((c, i) => [c, e.lit[i]]))})</div>
            <div class="small muted">Sans parenthèse : touche un terme pour changer son signe.</div>
            <div class="act-expr">${pre ? `<span class="act-op">${pre}</span>` : ""}${shown.map((c, i) => `<button type="button" class="act-num" data-i="${i}">${term(c, e.lit[i], i === 0 && !pre).trim()}</button>`).join("")}</div>
            <button type="button" class="btn-primary small" id="actok">C'est bon</button>`;
          box.querySelectorAll(".act-num").forEach((b) => (b.onclick = () => { flip[+b.dataset.i] = !flip[+b.dataset.i]; draw(); }));
          box.querySelector("#actok").onclick = check;
        };
        const check = () => {
          const e = E[step], ok = flip.every((f) => f === e.minus);
          if (ok) { onWin(step, e.minus ? "Précédée de « − », la parenthèse change le signe de <b>tous</b> les termes." : "Précédée de « + », rien ne change : on enlève simplement la parenthèse."); step++; flip = []; draw(); }
          else $hint(box, e.minus ? "Un « − » devant la parenthèse change le signe de chaque terme : vérifie-les tous." : "Un « + » devant la parenthèse ne change aucun signe.");
        };
        draw();
      },
    },
    /* reduire, distrib, idrem, factor : 16.12 (/contenu curseurs), anciennes versions à boutons − / + retirées : les leçons sont
       celles de act_manip2.js (tuiles et rectangles à glisser, 23.11), qui les écrasaient. */
  });
})();
