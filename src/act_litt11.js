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
      retiens: () => { const r = { regle: "Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\).", exemple: ["Machine A « × 3, puis + 5 » : \\(3x + 5\\) ; 5 donne 20.", "Machine B « + 5, puis × 3 » : \\(3(x + 5) = 3x + 15\\) ; 5 donne 30.", "Toujours \\(B - A = 3x + 15 - (3x + 5) = 10\\)."] }; if (g11()) r.exemple = r.exemple.concat(["Rectangle de largeur \\(x\\) et de longueur \\(x + 3\\) : aire \\(x(x + 3) = x^2 + 3x\\), périmètre \\(2x + 2(x + 3) = 4x + 6\\).", "Les deux entiers qui précèdent \\(n\\) : \\(n - 1\\) et \\(n - 2\\) ; \\((n - 1)(n - 2) = n^2 - 3n + 2\\).", "Trois courses à \\(2k + 5\\) CHF : \\(3(2k + 5) = 6k + 15\\), chaque course a sa prise en charge."]); return r; },
      /* 10.12 (lecture critique ch. 5 de 11e, n° 8 : la leçon faisait résoudre, les questions font traduire une figure) */
      get plus() { return g11() ? [{ d: "Un rectangle a une largeur \\(x\\) et une longueur \\(x + 3\\). Son aire développée s'écrit \\(x^2 + kx\\). Tape \\(k\\).", ans: 3, ok: "Aire = largeur · longueur = x(x + 3) = x² + 3x : toute la longueur x + 3 est multipliée par x.", no: "Aire = largeur · longueur : x · (x + 3), avec des parenthèses." },
        /* 15.12 (lecture du 14.12, n° 8 : entiers qui précèdent n et somme en contexte, niveaux 2 et 3) */
        { d: "Soit \\(n\\) un entier. Le produit des deux entiers qui précèdent \\(n\\) se développe en \\(n^2 - 3n + c\\). Tape \\(c\\).", ans: 2, ok: "Les deux entiers avant n : n − 1 et n − 2. (n − 1)(n − 2) = n² − 2n − n + 2 = n² − 3n + 2.", no: "Les deux entiers qui précèdent n s'écrivent n − 1 et n − 2 : développe leur produit (quatre produits)." },
        { d: "Une course de taxi coûte \\(2k + 5\\) CHF pour \\(k\\) km. Trois courses identiques coûtent \\(6k + b\\) CHF. Tape \\(b\\).", ans: 15, ok: "3(2k + 5) = 6k + 15 : chaque course a sa prise en charge de 5 CHF.", no: "Multiplie TOUTE la course par 3 : 3(2k + 5)." }] : undefined; }, /* 11e et au-delà */
      predict: { q: "« Le triple de la somme de x et 5 » s'écrit…", choices: ["3x + 5", "3(x + 5)"], good: 1, why: "La phrase commence par « le triple de… » : c'est l'opération qu'on fait en dernier. On calcule d'abord la somme x + 5, puis on la triple. Il faut des parenthèses." },
      defis: ["Voici la machine A : « × 3, puis + 5 ». Trouve le nombre qui donne 20.", "Voici la machine B : « + 5, puis × 3 ». Trouve le nombre qui donne 30.", "Compare les deux machines : essaie trois nombres. Que vaut toujours B − A ?"],
      play(box, onWin) {
        let n = 2, step = 0; const seen = new Set();
        // Une machine à la fois (retour de l'utilisateur, 15.11) : A seule, puis B seule, puis les deux et l'écart.
        const draw = () => {
          const A = 3 * n + 5, B = 3 * (n + 5);
          const mA = `<div class="act-out"><b>Machine A</b> <span class="small muted">(× 3, puis + 5)</span><br>3 · ${nb(n)} + 5 = <b>${nb(A)}</b></div>`;
          const mB = `<div class="act-out"><b>Machine B</b> <span class="small muted">(+ 5, puis × 3)</span><br>(${nb(n)} + 5) · 3 = <b>${nb(B)}</b></div>`;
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
      get plus() { return g11() ? [{ d: "Pour \\(x = -\\frac{2}{3}\\), tape la valeur de \\(x^2\\) (fraction acceptée).", ans: 4 / 9, ok: "(−2/3)² = (−2/3) · (−2/3) = 4/9 : positif.", no: "Multiplie la fraction par elle-même : numérateurs entre eux, dénominateurs entre eux." },
        { d: "Calcule \\(a^2 - 3ab\\) pour \\(a = -1\\) et \\(b = 2\\).", ans: 7, ok: "(−1)² − 3 · (−1) · 2 = 1 + 6 = 7.", no: "Remplace chaque lettre par sa valeur entre parenthèses : (−1)² − 3 · (−1) · 2." },
        /* 15.12 (lecture du 14.12, n° 8 : ax + b à partir de deux valeurs, formule à l'envers, niveau 3) */
        { d: "Une expression \\(ax + b\\) vaut 7 pour \\(x = 1\\) et 13 pour \\(x = 3\\). Tape \\(a\\).", ans: 3, ok: "x augmente de 2 et la valeur de 13 − 7 = 6 : a = 6 ÷ 2 = 3 (et b = 7 − 3 = 4).", no: "De combien x augmente-t-il ? Et la valeur ? Divise l'un par l'autre." },
        { d: "Distance de freinage : \\(d = \\left(\\frac{v}{10}\\right)^2\\) (\\(d\\) en m, \\(v\\) en km/h). Pour \\(d = 49\\) m, tape \\(v\\).", ans: 70, ok: "(v ÷ 10)² = 49, donc v ÷ 10 = 7 et v = 70 km/h.", no: "Quel nombre positif a pour carré 49 ? C'est v ÷ 10." }] : undefined; },
      predict: { q: "Combien vaut x² pour x = −3 ?", choices: ["−9", "9", "−6"], good: 1, why: "(−3)² = (−3) · (−3) = 9 : le carré d'un nombre négatif est positif." },
      defis: ["Trouve un nombre x qui donne 9 pour 2x² − 3x.", "Trouve un nombre négatif x qui donne 14.", "Trouve un nombre x non nul qui donne 0."],
      play(box, onWin) {
        let k = 2, step = 0; const x = () => k / 2;
        const draw = () => {
          const v = 2 * x() * x() - 3 * x();
          box.innerHTML = actStepper("x", nb(x()), "x") + `<div class="act-out">2 · (${nb(x())})² − 3 · (${nb(x())}) = 2 · ${nb(x() * x())} ${-3 * x() < 0 ? "−" : "+"} ${nb(Math.abs(3 * x()))} = <b>${nb(v)}</b></div>`;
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
    // ---- Réduire : tuiles ----
    reduire: {
      predict: { q: "3x + 2x² se réduit en…", choices: ["5x³", "5x²", "on ne peut pas réduire"], good: 2, why: "x et x² ne sont pas semblables (comme des carrés et des barres de tailles différentes) : on ne peut pas les additionner." },
      defis: ["Compte les tuiles : écris 3x + 5 − x + 2 − 4 sous forme réduite.", "Même chose : 2x² + 3x − x² + x − 6.", "Et : −x² + 4x + 3x² − 7x + 1."],
      play(box, onWin) {
        const E = [[[3, "x"], [5, ""], [-1, "x"], [2, ""], [-4, ""]], [[2, "x²"], [3, "x"], [-1, "x²"], [1, "x"], [-6, ""]], [[-1, "x²"], [4, "x"], [3, "x²"], [-7, "x"], [1, ""]]];
        let step = 0, c2 = 0, c1 = 0, c0 = 0;
        const want = () => { const s = { "x²": 0, x: 0, "": 0 }; E[step].forEach(([c, l]) => (s[l] += c)); return s; };
        const draw = () => {
          if (step >= E.length) return;
          let g = "", x0 = 6;
          E[step].forEach(([c, l]) => { for (let i = 0; i < Math.abs(c); i++) { const w = l === "x²" ? 30 : l === "x" ? 30 : 12, h = l === "x²" ? 30 : 12, y = l === "x²" ? 8 : l === "x" ? 26 : 26; g += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" class="' + (c < 0 ? "f-soft" : "f-fill") + '" stroke="var(--ink)" stroke-width="1"' + (c < 0 ? ' stroke-dasharray="3 2"' : "") + "/>"; x0 += w + 3; } x0 += 8; });
          box.innerHTML = `<div class="act-out">${poly(E[step])}</div>
            <svg class="fig" viewBox="0 0 ${Math.max(320, x0)} 46" role="img" aria-label="tuiles">${g}</svg>
            <div class="small muted">Grand carré = x², barre = x, petit carré = 1 ; en pointillé : à retirer.</div>
            ${actStepper("x²", c2, "c2")}${actStepper("x", c1, "c1")}${actStepper("nombre", c0, "c0")}
            <div class="act-out">Ta réponse : <b>${poly([[c2, "x²"], [c1, "x"], [c0, ""]])}</b></div>`;
          actBindStepper(box, "c2", () => c2, (v) => { c2 = v; draw(); check(); }, -9, 9);
          actBindStepper(box, "c1", () => c1, (v) => { c1 = v; draw(); check(); }, -9, 9);
          actBindStepper(box, "c0", () => c0, (v) => { c0 = v; draw(); check(); }, -9, 9);
        };
        const check = () => {
          const w = want();
          if (c2 === w["x²"] && c1 === w.x && c0 === w[""]) {
            onWin(step, poly(E[step]) + " = " + poly([[c2, "x²"], [c1, "x"], [c0, ""]]) + " : on a regroupé les tuiles de même forme.");
            step++; c2 = c1 = c0 = 0; draw();
          }
        };
        draw();
      },
    },
    // ---- Monômes : empiler les facteurs x ----
    monomes: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Pour multiplier des puissances d'une même lettre, on additionne les exposants : \\(x^m \\cdot x^n = x^{m + n}\\), car on compte les facteurs \\(x\\).", exemple: ["\\(x^2 \\cdot x^3 = (x \\cdot x) \\cdot (x \\cdot x \\cdot x) = x^5\\).", "\\(x^3 \\cdot x^4 = x^7\\).", "\\(x^4 \\cdot x^4 = x^8\\)."] },
      predict: { q: "x² · x³ = ?", choices: ["x⁶", "x⁵", "2x⁵"], good: 1, why: "x² · x³ = (x · x) · (x · x · x) : cinq facteurs x, donc x⁵. On additionne les exposants." },
      defis: ["Obtiens x⁷ avec xᵐ · xⁿ, où m = 3.", "Obtiens x⁵ avec m = n + 1.", "Obtiens x⁸ avec m = n."],
      play(box, onWin) {
        let m = 2, n = 2, step = 0;
        const draw = () => {
          const xs = (k, cls) => Array.from({ length: k }, () => `<span class="act-prime ${cls}" style="min-width:30px;height:30px">x</span>`).join("");
          box.innerHTML = actStepper("m", m, "m") + actStepper("n", n, "n") + `<div class="act-lamps">${xs(m, "")}<b style="align-self:center">·</b>${xs(n, "")}</div>
            <div class="act-out">x${sup(m)} · x${sup(n)} = x${sup(m + n)} &nbsp;(${m} + ${n} = ${m + n} facteurs x)</div>`;
          actBindStepper(box, "m", () => m, (v) => { m = v; draw(); check(); }, 1, 8);
          actBindStepper(box, "n", () => n, (v) => { n = v; draw(); check(); }, 1, 8);
        };
        const check = () => {
          if (step === 0 && m === 3 && m + n === 7) { onWin(0, "x³ · x⁴ = x⁷ : 3 + 4 = 7."); step = 1; }
          else if (step === 1 && m === n + 1 && m + n === 5) { onWin(1, "x³ · x² = x⁵."); step = 2; }
          else if (step === 2 && m === n && m + n === 8) { onWin(2, "x⁴ · x⁴ = x⁸, c'est aussi (x⁴)²."); step = 3; }
        };
        draw();
      },
    },
    // ---- Parenthèses : retourner les signes ----
    parenth: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: () => ({ regle: "Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe.", exemple: ["\\(7 - (2x - 5 + y) = 7 - 2x + 5 - y\\).", "\\(4x + (3 - x) = 4x + 3 - x = 3x + 3\\).", "\\(-(-a + 2b - 6) = a - 2b + 6\\)."].concat(g11() ? ["De l'intérieur vers l'extérieur : \\(x - (x - (x - 7))\\) \\(= x - (x - x + 7) = x - 7\\).", "Parenthèse à trouver : \\(5x - (\\ldots) = 2x + 3\\), donc \\((\\ldots) = 5x - (2x + 3) = 3x - 3\\)."] : []) }),
      /* 15.12 (lecture du 14.12, n° 9 : parenthèses imbriquées et parenthèse à trouver, niveaux 2 et 3) : 11e et au-delà */
      get plus() { return g11() ? [{ d: "Simplifie \\(x - (x - (x - 7))\\) en commençant par l'intérieur. Le résultat s'écrit \\(x + c\\) : tape \\(c\\).", ans: -7, ok: "x − (x − 7) = x − x + 7 = 7, puis x − 7 : de l'intérieur vers l'extérieur.", no: "Simplifie d'abord x − (x − 7) : le « − » change les deux signes." },
        { d: "\\(5x - (\\ldots) = 2x + 3\\) pour tout \\(x\\). La parenthèse s'écrit \\(3x + b\\) : tape \\(b\\).", ans: -3, ok: "La parenthèse vaut 5x − (2x + 3) = 3x − 3. Contrôle : 5x − (3x − 3) = 2x + 3.", no: "La parenthèse, c'est ce qu'on enlève à 5x pour obtenir 2x + 3 : calcule 5x − (2x + 3)." }] : undefined; },
      predict: { q: "x − (3 − 2x) = ?", choices: ["x − 3 − 2x", "x − 3 + 2x"], good: 1, why: "Le « − » devant la parenthèse change le signe de chaque terme : −(3 − 2x) = −3 + 2x." },
      defis: ["Enlève la parenthèse de 7 − (2x − 5 + y) : touche les termes dont le signe change.", "Même chose avec 4x + (3 − x).", "Et avec −(−a + 2b − 6)."],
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
    // ---- Développer : le rectangle découpé ----
    distrib: {
      predict: { q: "3(2x + 5) = ?", choices: ["6x + 5", "6x + 15", "5x + 8"], good: 1, why: "Le 3 multiplie les deux termes : 3 · 2x = 6x et 3 · 5 = 15. Comme l'aire d'un rectangle coupé en deux." },
      defis: ["Règle le rectangle pour obtenir 6x + 15.", "Obtiens 12x + 8 avec une largeur de 4.", "Obtiens 10x + 10."],
      play(box, onWin) {
        let k = 2, a = 1, b = 3, step = 0;
        const draw = () => {
          const W1 = 40 + a * 30, W2 = 12 + b * 10, H = 20 + k * 12, x0 = 30;
          let g = '<rect x="' + x0 + '" y="10" width="' + W1 + '" height="' + H + '" class="f-fill" opacity="0.5" stroke="var(--ink)"/><rect x="' + (x0 + W1) + '" y="10" width="' + W2 + '" height="' + H + '" class="f-soft" stroke="var(--ink)"/>';
          g += '<text x="' + (x0 + W1 / 2) + '" y="' + (16 + H / 2) + '" class="f-txt" text-anchor="middle" font-size="13">' + k * a + 'x</text><text x="' + (x0 + W1 + W2 / 2) + '" y="' + (16 + H / 2) + '" class="f-txt" text-anchor="middle" font-size="13">' + k * b + "</text>";
          g += '<text x="' + (x0 + W1 / 2) + '" y="' + (H + 26) + '" class="f-txt" text-anchor="middle" font-size="12">' + (a === 1 ? "" : a) + 'x</text><text x="' + (x0 + W1 + W2 / 2) + '" y="' + (H + 26) + '" class="f-txt" text-anchor="middle" font-size="12">' + b + '</text><text x="' + (x0 - 8) + '" y="' + (14 + H / 2) + '" class="f-txt" text-anchor="end" font-size="12">' + k + "</text>";
          box.innerHTML = `<svg class="fig" viewBox="0 0 ${Math.max(320, x0 + W1 + W2 + 10)} ${H + 34}" role="img" aria-label="rectangle">${g}</svg>
            ${actStepper("largeur", k, "k")}${actStepper("coefficient de x", a, "a")}${actStepper("nombre", b, "b")}
            <div class="act-out">${k}(${a === 1 ? "" : a}x + ${b}) = <b>${k * a}x + ${k * b}</b></div>`;
          actBindStepper(box, "k", () => k, (v) => { k = v; draw(); check(); }, 1, 6);
          actBindStepper(box, "a", () => a, (v) => { a = v; draw(); check(); }, 1, 5);
          actBindStepper(box, "b", () => b, (v) => { b = v; draw(); check(); }, 1, 9);
        };
        const check = () => {
          if (step === 0 && k * a === 6 && k * b === 15) { onWin(0, k + "(" + (a === 1 ? "" : a) + "x + " + b + ") = 6x + 15 : chaque morceau du rectangle est un produit."); step = 1; }
          else if (step === 1 && k === 4 && k * a === 12 && k * b === 8) { onWin(1, "4(3x + 2) = 12x + 8."); step = 2; }
          else if (step === 2 && k * a === 10 && k * b === 10) { onWin(2, k + "(" + (a === 1 ? "" : a) + "x + " + b + ") = 10x + 10. Il y a plusieurs réponses : 5(2x + 2), 2(5x + 5)…"); step = 3; }
        };
        draw();
      },
    },
    // ---- Identités : le carré (x + a)² ----
    idrem: {
      predict: { q: "(x + 3)² = ?", choices: ["x² + 9", "x² + 6x + 9", "x² + 3x + 9"], good: 1, why: "(x + 3)² = (x + 3)(x + 3) : 4 morceaux, x², 3x, 3x et 9. Le terme du milieu est le double produit 6x." },
      defis: ["Règle a pour obtenir x² + 10x + 25.", "Trouve a pour que le double produit soit 14x.", "Trouve a pour que le dernier terme soit 36."],
      play(box, onWin) {
        let a = 2, step = 0;
        const draw = () => {
          const X = 90, A = 14 * a, o = 20;
          let g = '<rect x="' + o + '" y="' + o + '" width="' + X + '" height="' + X + '" class="f-fill" opacity="0.55" stroke="var(--ink)"/>';
          g += '<rect x="' + (o + X) + '" y="' + o + '" width="' + A + '" height="' + X + '" class="f-soft" stroke="var(--ink)"/><rect x="' + o + '" y="' + (o + X) + '" width="' + X + '" height="' + A + '" class="f-soft" stroke="var(--ink)"/>';
          g += '<rect x="' + (o + X) + '" y="' + (o + X) + '" width="' + A + '" height="' + A + '" class="f-fill" stroke="var(--ink)"/>';
          g += '<text x="' + (o + X / 2) + '" y="' + (o + X / 2 + 5) + '" class="f-txt" text-anchor="middle" font-size="14">x²</text>';
          g += '<text x="' + (o + X + A / 2) + '" y="' + (o + X / 2 + 5) + '" class="f-txt" text-anchor="middle" font-size="11">' + a + 'x</text><text x="' + (o + X / 2) + '" y="' + (o + X + A / 2 + 4) + '" class="f-txt" text-anchor="middle" font-size="11">' + a + "x</text>";
          g += '<text x="' + (o + X / 2) + '" y="14" class="f-txt" text-anchor="middle" font-size="12">x</text><text x="' + (o + X + A / 2) + '" y="14" class="f-txt" text-anchor="middle" font-size="12">' + a + "</text>";
          box.innerHTML = `<svg class="fig" viewBox="0 0 320 ${o + X + A + 10}" role="img" aria-label="carré de côté x + ${a}">${g}</svg>
            ${actStepper("a", a, "a")}<div class="act-out">(x + ${a})² = x² + ${a}x + ${a}x + ${a * a} = <b>x² + ${2 * a}x + ${a * a}</b></div>`;
          actBindStepper(box, "a", () => a, (v) => { a = v; draw(); check(); }, 1, 9);
        };
        const check = () => {
          if (step === 0 && a === 5) { onWin(0, "(x + 5)² = x² + 10x + 25 : deux rectangles de 5x."); step = 1; }
          else if (step === 1 && a === 7) { onWin(1, "2 · 7 = 14 : le double produit est 2 · x · 7."); step = 2; }
          else if (step === 2 && a === 6) { onWin(2, "6² = 36 : le dernier terme est le carré de a."); step = 3; }
        };
        draw();
      },
    },
    // ---- Factoriser : le rectangle à l'envers ----
    factor: {
      predict: { q: "Factoriser 10x + 15, c'est l'écrire…", choices: ["comme un produit", "comme une somme plus courte"], good: 0, why: "Factoriser = écrire un produit : 10x + 15 = 5(2x + 3). C'est l'inverse de développer." },
      defis: ["Factorise 6x + 9 : choisis la largeur du rectangle.", "Factorise 10x − 15.", "Factorise 12x + 18 au maximum."],
      play(box, onWin) {
        const E = [[6, 9], [10, -15], [12, 18]];
        let k = 2, step = 0;
        const draw = () => {
          if (step >= E.length) return;
          const [p, q] = E[step], okDiv = p % k === 0 && q % k === 0;
          // Le rectangle dessiné (commentaires testeurs des 15 et 16.11 : « on ne voit pas le rectangle ») : largeur k, longueur partagée en deux.
          const L1 = Math.abs(p) / k, L2 = Math.abs(q) / k, W = 300, sc = Math.min(22, 230 / (L1 * 2 + L2 + 0.001)), hk = Math.min(90, 14 * k), w1 = okDiv ? 2 * L1 * sc : 150, w2 = okDiv ? L2 * sc : 70, x0 = 40, y0 = 14;
          const svg = `<svg class="fig" viewBox="0 0 ${W} ${hk + 48}" role="img" aria-label="rectangle de largeur ${k}">
            <rect x="${x0}" y="${y0}" width="${w1}" height="${hk}" class="f-soft" stroke="var(--ink)" stroke-width="1.5"/>
            <rect x="${x0 + w1}" y="${y0}" width="${w2}" height="${hk}" class="f-soft" stroke="var(--ink)" stroke-width="1.5"${q < 0 ? ' stroke-dasharray="4 3"' : ""}/>
            <text x="${x0 + w1 / 2}" y="${y0 + hk / 2 + 5}" class="f-txt" text-anchor="middle" font-size="14">${okDiv ? p + "x" : "?"}</text>
            <text x="${x0 + w1 + w2 / 2}" y="${y0 + hk / 2 + 5}" class="f-txt" text-anchor="middle" font-size="14">${okDiv ? (q < 0 ? "−" + Math.abs(q) : q) : "?"}</text>
            <text x="${x0 - 8}" y="${y0 + hk / 2 + 5}" class="f-accent f-txt" text-anchor="end" font-size="15" font-weight="700">${k}</text>
            <text x="${x0 + w1 / 2}" y="${y0 + hk + 22}" class="f-txt" text-anchor="middle" font-size="13">${okDiv ? (L1 === 1 ? "" : L1) + "x" : "?"}</text>
            <text x="${x0 + w1 + w2 / 2}" y="${y0 + hk + 22}" class="f-txt" text-anchor="middle" font-size="13">${okDiv ? (q < 0 ? "−" : "") + L2 : "?"}</text></svg>`;
          box.innerHTML = `<div class="act-out">Aire : <b>${poly([[p, "x"], [q, ""]])}</b></div><div class="small muted">On range l'aire dans un rectangle de largeur ${k} : que mesure sa longueur ?${q < 0 ? " (partie en pointillé : aire à retirer)" : ""}</div>${svg}${actStepper("largeur (facteur)", k, "k")}
            <div class="act-out">${okDiv ? `${p}x ${q < 0 ? "−" : "+"} ${Math.abs(q)} = <b>${k}(${poly([[p / k, "x"], [q / k, ""]])})</b>` : `${k} ne divise pas ${p} et ${Math.abs(q)} : pas de rectangle entier.`}</div>
            <button type="button" class="btn-primary small" id="actok">C'est factorisé</button>`;
          actBindStepper(box, "k", () => k, (v) => { k = v; draw(); }, 1, 12);
          box.querySelector("#actok").onclick = check;
        };
        const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
        const check = () => {
          const [p, q] = E[step], G = g(p, q);
          if (p % k || q % k || k === 1) { $hint(box, "Choisis un facteur qui divise les deux nombres (et pas 1)."); return; }
          if (k !== G) { $hint(box, k + "(" + poly([[p / k, "x"], [q / k, ""]]) + ") est factorisé, mais pas au maximum : il reste un facteur commun dans la parenthèse."); return; }
          onWin(step, p + "x " + (q < 0 ? "−" : "+") + " " + Math.abs(q) + " = " + G + "(" + poly([[p / G, "x"], [q / G, ""]]) + ") : " + G + " est le plus grand facteur commun."); step++; k = 2; draw();
        };
        draw();
      },
    },
  });
})();
