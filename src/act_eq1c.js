// Chantier 1re Collège · équations (16.11) : leçons actives (devine / manipule / retiens) et rappels de cours pour
// eq1, eqfrac, eqspec, formule, probeq, eq2fact, eq2, eq2disc, probeq2, eq3, bicarre, eqirr. Chargé après active.js et
// lessons2.js. Pas de TeX dans ce qui est redessiné (exposants en caractères ², ³, ⁴).
(function () {
  const R2 = {
    eq1: ["Équations du 1er degré", "Résoudre, c'est trouver tous les nombres qui rendent l'égalité vraie.",
      "Une équation est une balance : on peut faire la même opération des deux côtés (ajouter, soustraire, multiplier ou diviser par un nombre non nul) sans changer ses solutions. On regroupe les \\(x\\) d'un côté et les nombres de l'autre, puis on divise par le coefficient de \\(x\\), avec son signe. On contrôle en remplaçant \\(x\\) dans l'équation de départ.",
      ["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).", "\\(7 - 2x = 15\\), \\(-2x = 8\\), \\(x = -4\\).", "\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction."],
      "Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés."],
    eqfrac: ["Parenthèses et fractions", "On se ramène à une équation sans parenthèses ni fractions.",
      "Parenthèses : on développe (ou on divise d'abord les deux membres, si c'est plus simple). Un « − » devant une parenthèse change le signe de chaque terme. Fractions : on multiplie <b>chaque terme</b> des deux membres par le plus petit dénominateur commun ; un « − » devant une fraction porte sur tout son numérateur. Deux fractions égales : produit en croix.",
      ["\\(\\frac{x}{2} + \\frac{x}{3} = 5\\) ; fois 6 : \\(3x + 2x = 30\\), \\(x = 6\\).", "\\(\\frac{x + 1}{2} - \\frac{x - 3}{3} = 2\\) ; fois 6 : \\(3(x + 1) - 2(x - 3) = 12\\), \\(x = 3\\).", "\\(\\frac{2x - 1}{3} = \\frac{x + 4}{2}\\) ; en croix : \\(2(2x - 1) = 3(x + 4)\\), \\(x = 14\\)."],
      "Quand on multiplie par 6, le nombre seul du membre de droite est aussi multiplié par 6."],
    eqspec: ["Aucune solution, tous les nombres", "Une équation du 1er degré n'a pas toujours une seule solution.",
      "Si, en regroupant, les \\(x\\) disparaissent, il reste une égalité entre deux nombres. Fausse (\\(3 = 5\\)) : aucun nombre ne convient, \\(S = \\varnothing\\). Vraie (\\(0 = 0\\)) : tous les nombres conviennent, \\(S = \\mathbb{R}\\). Si les \\(x\\) ne disparaissent pas, il y a une seule solution, qui peut être \\(0\\).",
      ["\\(2x + 3 = 2x + 5\\) donne \\(3 = 5\\) : faux, aucune solution.", "\\(3(x + 2) = 3x + 6\\) donne \\(0 = 0\\) : vrai, tous les nombres.", "\\(5x + 2 = 3x + 2\\) donne \\(2x = 0\\), \\(x = 0\\) : une solution."],
      "« \\(x = 0\\) » est une solution ; « aucune solution » est tout autre chose."],
    formule: ["Transformer une formule", "Isoler une lettre, c'est résoudre une équation dont cette lettre est l'inconnue.",
      "Les autres lettres se traitent comme des nombres. On défait les opérations qui entourent la lettre cherchée, de l'extérieur vers l'intérieur, en faisant la même opération des deux côtés. Si la lettre est au carré et représente une grandeur positive, on termine par une racine carrée.",
      ["\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).", "\\(A = \\frac{(B + b)h}{2}\\), \\(B + b = \\frac{2A}{h}\\), \\(B = \\frac{2A}{h} - b\\).", "\\(A = \\pi r^2\\), \\(r^2 = \\frac{A}{\\pi}\\), \\(r = \\sqrt{\\frac{A}{\\pi}}\\)."],
      "Dans \\(v = u + at\\), on soustrait \\(u\\) <b>avant</b> de diviser par \\(a\\) : \\(t = \\frac{v - u}{a}\\)."],
    probeq: ["Mettre un problème en équation", "L'algèbre traduit un énoncé en une équation qu'on sait résoudre.",
      "1. Lire et repérer ce qu'on cherche. 2. Choisir l'inconnue et écrire ce qu'elle représente. 3. Traduire l'énoncé en équation (un dessin ou un tableau aide). 4. Résoudre. 5. Vérifier dans l'énoncé, pas seulement dans l'équation. 6. Répondre par une phrase.",
      ["Trois entiers consécutifs de somme 48 : \\(n + (n + 1) + (n + 2) = 48\\), \\(n = 15\\).", "Prix après 20 % de réduction : 300 CHF, donc \\(0{,}8x = 300\\), \\(x = 375\\) CHF.", "Notes 4 ; 4,5 ; 5 : pour 5 de moyenne avec une 4e note, \\(\\frac{13{,}5 + x}{4} = 5\\), \\(x = 6{,}5\\) : impossible !"],
      "Une solution de l'équation peut ne pas convenir au problème (note supérieure à 6, nombre d'objets non entier, âge négatif)."],
    eq2fact: ["Résoudre en factorisant", "Beaucoup d'équations du 2e degré se résolvent sans formule.",
      "Méthode directe : \\(x^2 = a\\) a deux solutions \\(\\pm\\sqrt{a}\\) si \\(a > 0\\), une (0) si \\(a = 0\\), aucune si \\(a < 0\\). Pour les autres équations : on ramène tout à gauche (\\(\\ldots = 0\\)), on factorise (mise en évidence, identité remarquable, trinôme) et on annule chaque facteur.",
      ["\\(4x^2 = 9\\), \\(x = \\pm\\frac{3}{2}\\).", "\\(x^2 = 5x\\), \\(x(x - 5) = 0\\) : \\(x = 0\\) ou \\(x = 5\\).", "\\(x^2 + 4x = 21\\), \\((x + 7)(x - 3) = 0\\) : \\(x = -7\\) ou \\(x = 3\\)."],
      "Ne divise jamais par \\(x\\) : tu perdrais la solution \\(x = 0\\)."],
    eq2: ["Le produit nul", "Un produit vaut zéro si et seulement si l'un de ses facteurs vaut zéro.",
      "\\(A \\cdot B = 0 \\iff A = 0\\) ou \\(B = 0\\). On écrit l'équation sous forme « produit \\(= 0\\) », puis on résout chaque facteur \\(= 0\\). Un facteur qui ne s'annule jamais (\\(3\\), \\(x^2 + 1\\)) ne donne pas de solution.",
      ["\\((x - 2)(x + 5) = 0\\) : \\(x = 2\\) ou \\(x = -5\\).", "\\((3x - 1)(x + 4)x = 0\\) : trois solutions, \\(\\frac{1}{3}\\), \\(-4\\) et \\(0\\).", "\\((x - 2)(x + 3) = 6\\) : on développe d'abord, \\(x^2 + x - 12 = 0\\), puis \\((x + 4)(x - 3) = 0\\)."],
      "Seul 0 a cette propriété : \\((x - 2)(x + 3) = 6\\) ne dit pas que \\(x - 2 = 6\\)."],
    eq2disc: ["La formule du 2e degré", "Une méthode qui marche pour toute équation \\(ax^2 + bx + c = 0\\).",
      "On calcule le discriminant \\(\\Delta = b^2 - 4ac\\). Si \\(\\Delta > 0\\) : deux solutions \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\). Si \\(\\Delta = 0\\) : une solution \\(x = \\frac{-b}{2a}\\). Si \\(\\Delta < 0\\) : aucune solution réelle. La somme des solutions vaut \\(-\\frac{b}{a}\\), leur produit \\(\\frac{c}{a}\\).",
      ["\\(5x^2 - 4x - 1 = 0\\) : \\(\\Delta = 36\\), \\(x = \\frac{4 \\pm 6}{10}\\), soit \\(1\\) ou \\(-\\frac{1}{5}\\).", "\\(x^2 - 2x + 1 = 0\\) : \\(\\Delta = 0\\), \\(x = 1\\).", "\\(x^2 - 2x - 1 = 0\\) : \\(\\Delta = 8\\), \\(x = 1 \\pm \\sqrt{2}\\)."],
      "On divise par \\(2a\\), et le numérateur commence par \\(-b\\) : si \\(b = -4\\), \\(-b = 4\\)."],
    probeq2: ["Problèmes du 2e degré", "Certains problèmes mènent à une équation qui contient \\(x^2\\).",
      "On pose l'inconnue, on écrit l'équation (aire, Pythagore, produit…), on la ramène à \\(ax^2 + bx + c = 0\\) et on la résout. Puis on garde seulement les solutions qui ont un sens : une longueur ou une durée est positive, une largeur d'allée ne dépasse pas le jardin.",
      ["Rectangle de largeur \\(x\\), longueur \\(x + 3\\), aire 40 : \\(x^2 + 3x - 40 = 0\\), \\(x = 5\\) (on écarte \\(-8\\)).", "Deux entiers consécutifs de produit 72 : \\(n(n + 1) = 72\\), \\(n = 8\\)."],
      "L'équation a souvent deux solutions ; le problème n'en garde parfois qu'une."],
    eq3: ["Équations de degré 3", "On se ramène à un produit nul.",
      "On ramène tout à gauche, on met en évidence \\(x\\) (ou \\(x^2\\), ou un groupe), on factorise ce qui reste, puis on annule chaque facteur. Une équation de degré 3 a au plus trois solutions.",
      ["\\(x^3 - 9x = 0\\), \\(x(x - 3)(x + 3) = 0\\) : \\(-3\\), \\(0\\), \\(3\\).", "\\(x^3 - 7x^2 + 12x = 0\\), \\(x(x - 3)(x - 4) = 0\\).", "\\(x^3 + 2x^2 - 9x - 18 = (x + 2)(x^2 - 9)\\) : \\(-3\\), \\(-2\\), \\(3\\)."],
      "Diviser par \\(x\\) fait perdre la solution \\(x = 0\\)."],
    bicarre: ["Équations bicarrées", "Une équation en \\(x^4\\) et \\(x^2\\) est du 2e degré « déguisée ».",
      "On pose \\(X = x^2\\), on résout \\(aX^2 + bX + c = 0\\), puis on revient à \\(x\\) : chaque \\(X > 0\\) donne deux solutions \\(\\pm\\sqrt{X}\\), \\(X = 0\\) donne \\(0\\), et \\(X < 0\\) n'en donne aucune.",
      ["\\(x^4 - 5x^2 + 4 = 0\\) : \\(X = 1\\) ou \\(X = 4\\), donc \\(x = \\pm 1\\) ou \\(x = \\pm 2\\).", "\\(x^4 + 3x^2 - 4 = 0\\) : \\(X = 1\\) ou \\(X = -4\\), donc \\(x = \\pm 1\\)."],
      "Les solutions sont les valeurs de \\(x\\), pas celles de \\(X\\) : il faut revenir à \\(x\\)."],
    eqirr: ["Équations irrationnelles", "L'inconnue est sous une racine carrée.",
      "On isole la racine, on élève les deux membres au carré, on résout, puis on <b>vérifie</b> chaque valeur dans l'équation de départ. Élever au carré peut ajouter des solutions « parasites » : si \\(A^2 = B^2\\), on a \\(A = B\\) ou \\(A = -B\\). Une racine carrée n'est jamais négative.",
      ["\\(\\sqrt{x + 3} = 4\\), \\(x + 3 = 16\\), \\(x = 13\\).", "\\(\\sqrt{x + 7} = x + 1\\), au carré \\(x^2 + x - 6 = 0\\) : \\(2\\) convient, \\(-3\\) est parasite (\\(x + 1 = -2 < 0\\))."],
      "\\(\\sqrt{x + 1} = -2\\) n'a aucune solution : une racine n'est jamais négative."],
  };
  for (const [id, v] of Object.entries(R2)) LESSONS[id] = L_(...v);

  // ---------- outils ----------
  const fr = (v) => { if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)).replace("-", "−"); for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (v < 0 ? "−" : "") + Math.abs(Math.round(v * d)) + "/" + d; return String(+v.toFixed(3)).replace(".", ",").replace("-", "−"); };
  const nb = (v) => String(+(+v).toFixed(3)).replace(".", ",").replace("-", "−");
  const cx = (a) => { const s = fr(Math.abs(a)); return (a < 0 ? "−" : "") + (s === "1" ? "x" : s.includes("/") ? s.replace("/", "x/") : s + "x"); };
  const side = (a, b) => { if (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) return "0"; let t = Math.abs(a) > 1e-9 ? cx(a) : ""; if (Math.abs(b) > 1e-9) t += t ? (b < 0 ? " − " : " + ") + fr(Math.abs(b)) : fr(b); return t; };
  const near = (u, v) => Math.abs(u - v) < 1e-9;

  // Balance : ax + b = cx + d ; on applique la même opération aux deux membres (k réglable).
  const balance = (E, opts = {}) => (box, onWin) => {
    let step = 0, k = 1, st, hist;
    const load = () => { if (step >= E.length) return; st = E[step].slice(0, 4); hist = [E[step][4] || side(st[0], st[1]) + " = " + side(st[2], st[3])]; k = 1; };
    load();
    const ops = [["+", "+ k"], ["-", "− k"], ["+x", "+ kx"], ["-x", "− kx"], ["*", "× k"], ["/", "÷ k"]];
    const draw = () => {
      if (step >= E.length) return;
      const [a, b, c, d] = st, gone = near(a, 0) && near(c, 0);
      box.innerHTML = `<div class="act-out">${hist.map((h, i) => (i ? "⇔ " : "") + h).join("<br>")}</div>
        ${gone ? `<div class="small muted">Plus de x : l'égalité ${fr(b)} = ${fr(d)} est ${near(b, d) ? "vraie" : "fausse"}. Que conclus-tu ?</div><div class="seg"><button type="button" data-c="none">Aucune solution</button><button type="button" data-c="all">Tous les nombres</button></div>`
          : `${actStepper("k", fr(k), "k")}<div class="seg act-ops">${ops.map(([o, l]) => `<button type="button" data-o="${o}">${l.replace("kx", Math.abs(k) === 1 ? (k < 0 ? "(−x)" : "x") : (k < 0 ? "(" + fr(k) + "x)" : fr(k) + "x")).replace("k", k < 0 ? "(" + fr(k) + ")" : fr(k))}</button>`).join("")}</div><div class="small muted">La même opération s'applique aux deux membres.</div>`}`;
      if (!gone) {
        actBindStepper(box, "k", () => k, (v) => { k = v === 0 ? (k > 0 ? -1 : 1) : v; draw(); }, -12, 12);
        box.querySelectorAll("[data-o]").forEach((el) => (el.onclick = () => {
          const o = el.dataset.o;
          if (o === "+") { st[1] += k; st[3] += k; } else if (o === "-") { st[1] -= k; st[3] -= k; }
          else if (o === "+x") { st[0] += k; st[2] += k; } else if (o === "-x") { st[0] -= k; st[2] -= k; }
          else if (o === "*") st = st.map((v) => v * k); else st = st.map((v) => v / k);
          st = st.map((v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v));
          hist.push(side(st[0], st[1]) + " = " + side(st[2], st[3])); if (hist.length > 6) hist.splice(1, 1); check();
        }));
      } else box.querySelectorAll("[data-c]").forEach((el) => (el.onclick = () => {
        const ok = (el.dataset.c === "all") === near(st[1], st[3]);
        if (!ok) { $hint(box, "Relis l'égalité qui reste : est-elle vraie ou fausse ?"); return; }
        onWin(step, E[step][5] || (near(st[1], st[3]) ? "0 = 0 est toujours vrai : tous les nombres sont solutions." : "L'égalité est fausse quel que soit x : aucune solution.")); step++; load(); draw();
      }));
    };
    const check = () => {
      const [a, b, c, d] = st;
      const sol = (near(a, 1) && near(b, 0) && near(c, 0)) ? d : (near(c, 1) && near(d, 0) && near(a, 0)) ? b : null;
      if (sol !== null) { onWin(step, E[step][5] || "Solution : x = " + fr(sol) + ".<br>Contrôle-la dans l'équation de départ."); step++; load(); }
      draw();
    };
    draw();
  };

  // Chercheur de solutions : un curseur sur x, l'expression calculée en direct ; chaque défi vérifie (x, vus).
  // o et mk gardés sur la fonction : actPrep (active.js) peut ne garder que 2 questions (22.11).
  const hunt = (o) => Object.assign(hunt0(o), { o, mk: hunt0 });
  const hunt0 = (o) => (box, onWin) => {
    let x = o.start, step = 0; const seen = new Set();
    const draw = () => {
      box.innerHTML = actStepper(o.label || "x", nb(x), "x") + o.show(x, step) + (o.note ? `<div class="small muted">${o.note}</div>` : "");
      box.querySelectorAll('[data-st="x"]').forEach((b) => (b.onclick = () => { x = Math.max(o.min, Math.min(o.max, +(x + +b.dataset.d * (o.step || 1)).toFixed(6))); draw(); check(); }));
    };
    const check = () => { if (step >= o.wins.length) return; const m = o.wins[step](x, seen); if (m) { onWin(step, m); step++; check(); } };
    draw();
  };

  // Choix des étapes : à chaque état, choisir la bonne opération à faire des deux côtés.
  const chooser = (D) => (box, onWin) => {
    let step = 0, j = 0;
    const draw = () => {
      if (step >= D.length) return;
      const S = D[step], cur = S[j];
      box.innerHTML = `<div class="act-out">${S.slice(0, j + 1).map((s) => s.f).join("<br>⇔ ")}</div><div class="small muted">${cur.ask}</div>
        <div class="seg">${cur.ch.map((c, i) => `<button type="button" data-ch="${i}">${c}</button>`).join("")}</div>`;
      box.querySelectorAll("[data-ch]").forEach((el) => (el.onclick = () => {
        if (+el.dataset.ch !== cur.good) { $hint(box, cur.no); return; }
        j++;
        if (j >= S.length - 1) { onWin(step, S[S.length - 1].f + ". " + S[S.length - 1].why); step++; j = 0; }
        draw();
      }));
    };
    draw();
  };

  const sq = (v) => nb(v * v);
  Object.assign(ACTIVE, {
    eq1: 0 /* 17.12 : ancienne version retirée, jamais servie (remplacée partout par act_manip.js / act_manip2.js) ; clé gardée pour l ordre */,
    eqfrac: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Fractions : on multiplie chaque terme des deux membres par le plus petit dénominateur commun (un multiple de tous les dénominateurs). Un nombre seul est lui aussi multiplié. Il reste une équation sans fraction, qu'on résout.", exemple: ["\\(\\frac{x}{2} + \\frac{x}{3} = 5\\) ; fois 6 : \\(3x + 2x = 30\\), \\(x = 6\\).", "\\(\\frac{x}{4} - 1 = \\frac{x}{6}\\) ; fois 12 : \\(3x - 12 = 2x\\), \\(x = 12\\).", "\\(\\frac{x + 1}{2} = \\frac{x - 3}{3} + 2\\) ; fois 6 : \\(3(x + 1) = 2(x - 3) + 12\\), \\(x = 3\\)."] },
      predict: { q: "Pour faire disparaître les fractions de \\(\\frac{x}{2} + \\frac{x}{3} = 5\\), on multiplie les deux membres par…", choices: ["5", "6", "2 + 3"], good: 1, why: "6 est un multiple de 2 et de 3 : \\(6 \\cdot \\frac{x}{2} = 3x\\) et \\(6 \\cdot \\frac{x}{3} = 2x\\). Et le 5 devient 30." },
      defis: ["Résous \\(\\frac{x}{2} + \\frac{x}{3} = 5\\) : multiplie d'abord par 6.", "Résous \\(\\frac{x}{4} - 1 = \\frac{x}{6}\\).", "Résous \\(\\frac{x + 1}{2} = \\frac{x - 3}{3} + 2\\)."],
      play: balance([[1 / 2 + 1 / 3, 0, 0, 5, "x/2 + x/3 = 5"], [1 / 4, -1, 1 / 6, 0, "x/4 − 1 = x/6"], [1 / 2, 1 / 2, 1 / 3, 1, "(x + 1)/2 = (x − 3)/3 + 2"]]),
    },
    eqspec: {
      predict: { q: "\\(3x + 1 = 3x + 4\\) : combien de solutions ?", choices: ["Une : \\(x = 0\\)", "Aucune", "Une infinité"], good: 1, why: "Quel que soit \\(x\\), le membre de droite vaut 3 de plus que celui de gauche : jamais égaux. Aucune solution." },
      defis: ["Résous \\(2x + 3 = 2x + 5\\).", "Résous \\(3(x + 1) = 3x + 3\\).", "Résous \\(4x + 1 = x + 1\\) (attention : les \\(x\\) ne disparaissent pas)."],
      play: balance([[2, 3, 2, 5], [3, 3, 3, 3, "3(x + 1) = 3x + 3"], [4, 1, 1, 1, "4x + 1 = x + 1", "x = 0 : c'est une vraie solution, pas « aucune solution »."]]),
    },
    formule: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Les autres lettres se traitent comme des nombres. On défait les opérations qui entourent la lettre cherchée, de l'extérieur vers l'intérieur, en faisant la même opération des deux côtés.", exemple: ["\\(P = 4c\\), \\(c = \\frac{P}{4}\\).", "\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).", "\\(A = \\frac{(B + b)h}{2}\\), \\(B + b = \\frac{2A}{h}\\), \\(B = \\frac{2A}{h} - b\\)."], piege: "Dans \\(A = \\frac{(B + b)h}{2}\\), on défait d'abord \\(: 2\\) et \\(\\cdot h\\), puis on soustrait \\(b\\) en dernier." },
      predict: { q: "Dans \\(v = \\frac{d}{t}\\), pour isoler \\(t\\), la première opération est…", choices: ["× t des deux côtés", "÷ v des deux côtés", "− d des deux côtés"], good: 0, why: "\\(t\\) est au dénominateur : on le fait remonter en multipliant par \\(t\\), \\(v \\cdot t = d\\) ; puis on divise par \\(v\\)." },
      defis: ["Isole \\(c\\) dans \\(P = 4c\\).", "Isole \\(t\\) dans \\(v = \\frac{d}{t}\\).", "Isole \\(B\\) dans \\(A = \\frac{(B + b) \\cdot h}{2}\\)."],
      play: chooser([
        [{ f: "P = 4c", ask: "Que fais-tu des deux côtés ?", ch: ["÷ 4", "− 4", "× 4"], good: 0, no: "c est multiplié par 4 : on défait une multiplication par une division." }, { f: "c = P/4", why: "On a défait « × 4 »." }],
        [{ f: "v = d/t", ask: "Première opération ?", ch: ["÷ t", "× t", "− d"], good: 1, no: "t est au dénominateur : on multiplie par t pour le faire remonter." }, { f: "v · t = d", ask: "Et maintenant ?", ch: ["÷ v", "× v", "− v"], good: 0, no: "t est multiplié par v : on divise par v." }, { f: "t = d/v", why: "On défait de l'extérieur vers l'intérieur." }],
        [{ f: "A = (B + b) · h / 2", ask: "Première opération ?", ch: ["− b", "× 2", "÷ h"], good: 1, no: "Commence par l'extérieur : la division par 2." }, { f: "2A = (B + b) · h", ask: "Ensuite ?", ch: ["÷ h", "− b", "÷ 2"], good: 0, no: "La parenthèse est multipliée par h : divise par h." }, { f: "2A/h = B + b", ask: "Enfin ?", ch: ["+ b", "− b", "÷ b"], good: 1, no: "On a B + b : on retire b." }, { f: "B = 2A/h − b", why: "Trois opérations défaites, dans l'ordre inverse." }],
      ]),
    },
    probeq: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { exemple: ["Trois entiers consécutifs de somme 48 : \\(n + (n + 1) + (n + 2) = 48\\), \\(n = 15\\).", "Somme 75 : \\(3n + 3 = 75\\), \\(n = 24\\) (24, 25, 26).", "Quatre consécutifs de somme 98 : \\(4n + 6 = 98\\), \\(n = 23\\)."], piege: "Écris ce que représente l'inconnue : ici \\(n\\) est le plus petit, celui du milieu est \\(n + 1\\)." },
      predict: { q: "Trois entiers consécutifs ont pour somme 36. Le plus petit est…", choices: ["12", "11", "10"], good: 1, why: "\\(n + (n + 1) + (n + 2) = 3n + 3 = 36\\), donc \\(n = 11\\) : \\(11 + 12 + 13 = 36\\). 12 est celui du milieu." },
      defis: ["Trouve trois entiers consécutifs de somme 48.", "Trouve trois entiers consécutifs de somme 75.", "Avec 4 nombres : trouve quatre entiers consécutifs de somme 98."],
      play(box, onWin) {
        let n = 10, k = 3, step = 0;
        const draw = () => {
          const L = Array.from({ length: k }, (_, i) => n + i), S = L.reduce((a, b) => a + b, 0);
          box.innerHTML = `<div class="seg">${[3, 4].map((v) => `<button type="button" data-k="${v}" aria-pressed="${v === k}">${v} nombres</button>`).join("")}</div>${actStepper("n (le plus petit)", n, "n")}
            <div class="act-out">${L.join(" + ")} = <b>${S}</b><br><span class="small muted">en écriture littérale : ${k}n + ${k === 3 ? 3 : 6} = ${k} · ${n} + ${k === 3 ? 3 : 6}</span></div>`;
          actBindStepper(box, "n", () => n, (v) => { n = v; draw(); check(); }, 1, 60);
          box.querySelectorAll("[data-k]").forEach((el) => (el.onclick = () => { k = +el.dataset.k; draw(); check(); }));
        };
        const T = [[3, 48, "3n + 3 = 48 ⇔ 3n = 45 ⇔ n = 15."], [3, 75, "3n + 3 = 75 ⇔ n = 24 : l'équation évite de tâtonner."], [4, 98, "4n + 6 = 98 ⇔ 4n = 92 ⇔ n = 23."]];
        const check = () => { if (step < 3) { const [kk, S, m] = T[step]; if (k === kk && kk * n + (kk === 3 ? 3 : 6) === S) { onWin(step, m); step++; } } };
        draw();
      },
    },
    eq2fact: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Méthode directe : \\(x^2 = a\\) a deux solutions \\(\\pm\\sqrt{a}\\) si \\(a > 0\\), une seule (0) si \\(a = 0\\), aucune si \\(a < 0\\). Pour les autres équations : on ramène tout à gauche (\\(\\ldots = 0\\)), on met en évidence et on annule chaque facteur.", exemple: ["\\(x^2 = 16\\), \\(x = 4\\) ou \\(x = -4\\).", "\\(x^2 = 3x\\), \\(x(x - 3) = 0\\) : \\(x = 0\\) ou \\(x = 3\\)."] },
      predict: { q: "\\(x^2 = 3x\\) : combien de solutions ?", choices: ["Une : \\(x = 3\\)", "Deux : 0 et 3", "Aucune"], good: 1, why: "\\(0^2 = 3 \\cdot 0 = 0\\) et \\(3^2 = 3 \\cdot 3 = 9\\) : deux solutions. Diviser par \\(x\\) aurait fait perdre \\(x = 0\\)." },
      defis: ["Trouve un nombre \\(x\\) tel que \\(x^2 = 3x\\).", "Trouves-en un autre !", "Mode \\(x^2 = 16\\) : trouve la solution négative."],
      /* 16.12 (enseignant, commentaire lecon-valnum) : valeur substituée en surbrillance (.sub-val), aussi dans eq2 */
      play: hunt({ start: 1, min: -6, max: 6, show: (x, st) => st < 2
        ? `<div class="act-out">Équation : x² = 3x<br>Membre de gauche : x² = (<span class="sub-val">${nb(x)}</span>)² = <b>${sq(x)}</b><br>Membre de droite : 3x = 3 · (<span class="sub-val">${nb(x)}</span>) = <b>${nb(3 * x)}</b><br>${x * x === 3 * x ? "<b>Égaux ✓</b>" : "Pas égaux"}</div>`
        : `<div class="act-out">Nouvelle équation : x² = 16<br>x² = (<span class="sub-val">${nb(x)}</span>)² = <b>${sq(x)}</b><br>${x * x === 16 ? "<b>Égal à 16 ✓</b>" : "Pas égal à 16"}</div>`, note: "Change x avec − et + ; compare les deux membres.",
        wins: [(x, s) => (x * x === 3 * x ? (s.add(x), "x = " + nb(x) + " : " + sq(x) + " = " + nb(3 * x) + ".") : null), (x, s) => (x * x === 3 * x && !s.has(x) ? "Deux solutions : 0 et 3. x(x − 3) = 0." : null), (x) => (x === -4 ? "x = −4 : (−4)² = 16. x² = 16 a deux solutions, ±4." : null)] }),
    },
    eq2: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "\\(A \\cdot B = 0 \\iff A = 0\\) ou \\(B = 0\\). On écrit l'équation sous forme « produit \\(= 0\\) », puis on résout chaque facteur \\(= 0\\).", exemple: ["\\((x - 2)(x + 5) = 0\\) : \\(x = 2\\) ou \\(x = -5\\).", "\\((x - 2)(x + 5) = -6\\) : on développe d'abord, \\(x^2 + 3x - 4 = 0\\), puis \\((x + 4)(x - 1) = 0\\)."] },
      predict: { q: "\\((x - 2)(x + 5) = 0\\). Une solution est…", choices: ["\\(x = -2\\)", "\\(x = 2\\)", "\\(x = 5\\)"], good: 1, why: "Si \\(x = 2\\), le premier facteur vaut 0, donc le produit vaut 0. L'autre solution est \\(x = -5\\)." },
      defis: ["Trouve un \\(x\\) qui rend \\((x - 2)(x + 5)\\) nul.", "Trouve l'autre.", "Trouve un \\(x\\) tel que \\((x - 2)(x + 5) = -6\\)."],
      play: hunt({ start: 0, min: -8, max: 6, show: (x) => `<div class="act-out">(<span class="sub-val">${nb(x)}</span> − 2) · (<span class="sub-val">${nb(x)}</span> + 5) = ${nb(x - 2)} · ${nb(x + 5)} = <b>${nb((x - 2) * (x + 5))}</b></div>`,
        wins: [(x, s) => ((x - 2) * (x + 5) === 0 ? (s.add(x), "x = " + nb(x) + " : un facteur vaut 0, donc le produit aussi.") : null), (x, s) => ((x - 2) * (x + 5) === 0 && !s.has(x) ? "Les deux solutions : 2 et −5, une par facteur." : null), (x) => ((x - 2) * (x + 5) === -6 ? "x = " + nb(x) + " convient, mais ni x − 2 ni x + 5 ne vaut −6 : le produit nul ne marche qu'avec 0. Il faut développer : x² + 3x − 4 = 0, soit x = 1 ou x = −4." : null)] }),
    },
    eq2disc: {
      /* 24.11 : la formule des solutions, en défis courts */
      plus: [{ d: "\\(x^2 - 4x - 12 = 0\\) : \\(\\Delta = 16 + 48 = 64\\). Avec \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\), tape la plus grande solution.", ans: 6, ok: "\\(x = (4 + 8) \\div 2 = 6\\). Ici \\(b = -4\\), donc \\(-b = 4\\), et \\(\\sqrt{64} = 8\\).", no: "\\(-b = 4\\), \\(\\sqrt{\\Delta} = 8\\) et \\(2a = 2\\)." },
        { d: "Et la plus petite solution ?", ans: -2, ok: "\\(x = (4 - 8) \\div 2 = -2\\). Vérification : \\(4 + 8 - 12 = 0\\).", no: "Prends le signe − devant \\(\\sqrt{\\Delta}\\)." }],
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "Pour \\(ax^2 + bx + c = 0\\), on calcule le discriminant \\(\\Delta = b^2 - 4ac\\). Si \\(\\Delta > 0\\) : deux solutions. Si \\(\\Delta = 0\\) : une solution. Si \\(\\Delta < 0\\) : aucune solution réelle (la parabole ne touche pas l'axe des x). Si \\(\\Delta \\ge 0\\), les solutions sont \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\).", exemple: ["\\(x^2 - 4x + c = 0\\) : \\(\\Delta = 16 - 4c\\).", "\\(c = 4\\) : \\(\\Delta = 0\\), une solution ; \\(c > 4\\) : aucune ; \\(c < 0\\) : deux.", "\\(x^2 - 4x - 12 = 0\\) : \\(\\Delta = 16 + 48 = 64\\), \\(x = \\frac{4 \\pm 8}{2}\\), donc \\(x = 6\\) ou \\(x = -2\\)."], piege: "Dans \\(\\Delta = b^2 - 4ac\\), \\(b^2\\) est toujours positif : avec \\(b = -4\\), \\(b^2 = 16\\)." },
      predict: { q: "\\(x^2 - 4x + c = 0\\). Si \\(c\\) devient très grand, le nombre de solutions…", choices: ["augmente", "devient 0", "reste 2"], good: 1, why: "La parabole monte : elle ne touche plus l'axe des \\(x\\). \\(\\Delta = 16 - 4c\\) devient négatif dès que \\(c > 4\\)." },
      /* 16.12 (/contenu curseurs ; « pas de curseur +/− qui fait tâtonner ») : c n'est plus réglé par − / + : on glisse la
         parabole y = x² − 4x + c vers le haut ou le bas par son sommet (c décale la courbe) ; on voit Δ et les points
         communs avec l'axe changer ensemble. */
      defis: ["Glisse la parabole pour que l'équation ait exactement une solution.", "Glisse-la pour qu'elle n'en ait aucune.", "Place-la avec \\(c\\) négatif : combien de solutions ?"],
      play: (() => {
        const gx = (x) => 160 + (x - 2) * 34, gy = (y) => 90 - y * 7;
        const o = { W: 320, H: 182, aria: "parabole y = x² − 4x + c à glisser par son sommet",
          note: "Glisse le sommet de la parabole vers le haut ou le bas (ou flèches du clavier) : c change de 1 à chaque cran.",
          init: (s, p) => ({ c: p ? p.c : 1 }),
          handles: (st) => [{ x: gx(2), y: gy(st.c - 4), label: "sommet, c = " + st.c, role: "slider", color: "var(--margin)" }],
          move: (st, k, p) => { st.c = MANIP.clamp(Math.round((90 - p.y) / 7 + 4), -8, 10); },
          nudge: (st, k, dx, dy) => { st.c = MANIP.clamp(st.c + dy + dx, -8, 10); },
          draw: (st) => { const c = st.c, D = 16 - 4 * c; let p = "";
            for (let x = -2.6; x <= 6.61; x += 0.1) p += (p ? " L" : "M") + gx(x).toFixed(1) + "," + MANIP.clamp(gy(x * x - 4 * x + c), -10, 192).toFixed(1);
            const sols = D > 0 ? [2 - Math.sqrt(D) / 2, 2 + Math.sqrt(D) / 2] : D === 0 ? [2] : [];
            return `<line x1="0" y1="${gy(0)}" x2="320" y2="${gy(0)}" stroke="var(--ink)" stroke-width="1.3"/><text x="314" y="${gy(0) - 5}" text-anchor="end" class="f-txt" font-size="11">x</text><path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.4"/>`
              + sols.map((x) => `<circle cx="${gx(x).toFixed(1)}" cy="${gy(0)}" r="5.5" fill="var(--ok)" stroke="var(--paper)" stroke-width="1.5"/>`).join("")
              + `<text x="8" y="176" class="f-txt" font-size="13" font-weight="700">y = x² − 4x ${c < 0 ? "− " + -c : "+ " + c}</text>`; },
          out: (st) => { const D = 16 - 4 * st.c, n = D > 0 ? 2 : D === 0 ? 1 : 0; return `Δ = 16 − 4 · ${nb(st.c)} = <b>${nb(D)}</b> · nombre de solutions : <b>${n}</b>`; },
          goal: [(st) => (st.c === 4 ? "c = 4 : Δ = 0, la parabole touche l'axe en x = 2 ; x² − 4x + 4 = (x − 2)²." : ""),
            (st) => (16 - 4 * st.c < 0 ? "c = " + st.c + " : Δ < 0, la parabole ne coupe pas l'axe : aucune solution réelle." : ""),
            (st) => (st.c < 0 ? "Si c < 0, −4c > 0 donc Δ > 0 : toujours deux solutions." : "")],
          ask: [{ q: "x² − 6x + c = 0 : quelle valeur de c donne exactement une solution ?", ans: 9, ok: "Δ = 36 − 4c = 0 pour c = 9 : x² − 6x + 9 = (x − 3)².", no: "Δ = b² − 4ac = 36 − 4c doit valoir 0." }, null,
            { q: "Calcule Δ pour x² − 4x − 5 = 0.", ans: 36, ok: "Δ = 16 − 4 · (−5) = 16 + 20 = 36 > 0 : deux solutions (5 et −1).", no: "Δ = b² − 4ac avec a = 1, b = −4, c = −5 : attention, −4 · (−5) = +20." }] };
        let f; return (box, onWin) => (f = f || manipLesson(o))(box, onWin);
      })(),
    },
    probeq2: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      /* 04.12 (commentaire de l'enseignant sur lecon-probeq2 : « rappel pas clair du tout ») : la méthode en 4 étapes, et des
         exemples qui montrent chaque étape (équation, forme « … = 0 », factorisation, solution écartée) au lieu du seul résultat. */
      retiens: { regle: "Méthode en 4 étapes : <b>1.</b> choisis l'inconnue (ici la largeur \\(x\\)) ; <b>2.</b> traduis l'énoncé en équation (aire = largeur · longueur : \\(x(x + 3) = 40\\)) ; <b>3.</b> ramène à « … = 0 » et résous (factorisation ou \\(\\Delta\\)) ; <b>4.</b> garde seulement les solutions qui ont un sens : une longueur est positive.",
        exemple: ["Aire 40 : \\(x(x + 3) = 40\\), donc \\(x^2 + 3x - 40 = 0\\), soit \\((x - 5)(x + 8) = 0\\) : \\(x = 5\\) ou \\(x = -8\\). Une largeur est positive : \\(x = 5\\), le rectangle mesure 5 sur 8.", "Aire 70 : \\(x^2 + 3x - 70 = 0\\), soit \\((x - 7)(x + 10) = 0\\) : on garde \\(x = 7\\) (rectangle 7 sur 10) et on écarte \\(-10\\)."] },
      predict: { q: "Un rectangle a une longueur égale à sa largeur + 3 et une aire de 40. Sa largeur est…", choices: ["5", "8", "10"], good: 0, why: "\\(5 \\cdot 8 = 40\\). L'équation \\(x(x + 3) = 40\\) a aussi la solution \\(-8\\), qu'on écarte : une largeur est positive." },
      defis: ["Trouve la largeur pour une aire de 40.", "Trouve la largeur pour une aire de 70.", "Et pour une aire de 28 ?"],
      /* 16.12 (/contenu curseurs) : la largeur n'est plus réglée par − / + : on tire le coin du rectangle (longueur = largeur + 3),
         son aire se lit en dessous ; puis une question « à toi » tapée (la solution écartée, un autre rectangle). */
      play: (() => {
        const K = 18, R = (x) => [42 + (x + 3) * K, 22 + x * K];
        const o = { W: 320, H: 190, aria: "rectangle de largeur x et de longueur x + 3",
          note: "Tire le coin rouge du rectangle (ou flèches du clavier) : la longueur reste la largeur + 3.",
          init: () => ({ x: 2 }),
          handles: (st) => { const [hx, hy] = R(st.x); return [{ x: hx, y: hy, label: "largeur " + st.x, role: "slider", color: "var(--margin)" }]; },
          move: (st, k, p) => { st.x = MANIP.clamp(Math.round(((p.x - 42) / K - 3 + (p.y - 22) / K) / 2), 1, 9); },
          nudge: (st, k, dx, dy) => { st.x = MANIP.clamp(st.x + dx - dy, 1, 9); },
          draw: (st) => { const [hx, hy] = R(st.x); return `<rect x="42" y="22" width="${hx - 42}" height="${hy - 22}" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>`
            + `<text x="${(42 + hx) / 2}" y="16" text-anchor="middle" class="f-txt" font-size="12">x + 3 = ${st.x + 3}</text><text x="36" y="${(22 + hy) / 2 + 4}" text-anchor="end" class="f-txt" font-size="11">x = ${st.x}</text>`; },
          out: (st) => `Largeur ${st.x}, longueur ${st.x + 3} · aire : ${st.x} · ${st.x + 3} = <b>${st.x * (st.x + 3)}</b>`,
          goal: [(st) => (st.x === 5 ? "x = 5 : 5 · 8 = 40. L'équation x(x + 3) = 40 s'écrit x² + 3x − 40 = 0, soit (x − 5)(x + 8) = 0." : ""),
            (st) => (st.x === 7 ? "x = 7 : 7 · 10 = 70. Équation : x² + 3x − 70 = 0, soit (x − 7)(x + 10) = 0 ; on écarte −10." : ""),
            (st) => (st.x === 4 ? "x = 4 : x² + 3x − 28 = 0, soit (x − 4)(x + 7) = 0 ; on écarte −7." : "")],
          ask: [{ q: "L'équation x² + 3x − 40 = 0 a une autre solution, qu'on écarte. Laquelle ?", ans: -8, ok: "(x − 5)(x + 8) = 0 : x = −8, impossible pour une largeur (une longueur est positive).", no: "(x − 5)(x + 8) = 0 : annule le second facteur." }, null,
            { q: "Un autre rectangle : longueur = largeur + 2, aire 35. Sa largeur ?", ans: 5, ok: "x(x + 2) = 35 : x² + 2x − 35 = 0, (x − 5)(x + 7) = 0 ; on garde 5 (rectangle 5 sur 7).", no: "Écris x(x + 2) = 35, ramène à « … = 0 » et factorise." }] };
        let f; return (box, onWin) => (f = f || manipLesson(o))(box, onWin);
      })(),
    },
    eq3: {
      /* Retiens limité à ce que présentent les défis (24.11, règle du 15.11) */
      retiens: { regle: "On ramène tout à gauche, on met en évidence \\(x\\), on factorise ce qui reste, puis on annule chaque facteur. Une équation de degré 3 a au plus trois solutions.", exemple: ["\\(x^3 - 4x = 0\\), \\(x(x - 2)(x + 2) = 0\\) : \\(-2\\), \\(0\\), \\(2\\).", "\\(x^3 - 9x = 0\\), \\(x(x - 3)(x + 3) = 0\\) : \\(-3\\), \\(0\\), \\(3\\)."] },
      predict: { q: "\\(x^3 - 4x = 0\\) : combien de solutions au plus ?", choices: ["1", "2", "3"], good: 2, why: "\\(x(x - 2)(x + 2) = 0\\) : trois facteurs, trois solutions : −2, 0 et 2." },
      defis: ["Trouve une solution positive de \\(x^3 - 4x = 0\\).", "Trouve une solution négative.", "Trouve la troisième."],
      play: hunt({ start: 1, min: -4, max: 4, show: (x) => `<div class="act-out">${nb(x)}³ − 4 · ${nb(x)} = ${nb(x ** 3)} − ${nb(4 * x).replace("−", "(−") + (x < 0 ? ")" : "")} = <b>${nb(x ** 3 - 4 * x)}</b></div>`,
        wins: [(x) => (x > 0 && x ** 3 === 4 * x ? "x = 2 : 8 − 8 = 0." : null), (x) => (x < 0 && x ** 3 === 4 * x ? "x = −2 : −8 + 8 = 0." : null), (x) => (x === 0 ? "x = 0 : x(x − 2)(x + 2) = 0 a trois solutions." : null)] }),
    },
    bicarre: {
      predict: { q: "\\(x^4 - 5x^2 + 4 = 0\\). Si l'on pose \\(X = x^2\\), l'équation devient…", choices: ["\\(X^2 - 5X + 4 = 0\\)", "\\(X^4 - 5X + 4 = 0\\)", "\\(X - 5X + 4 = 0\\)"], good: 0, why: "\\(x^4 = (x^2)^2 = X^2\\). C'est une équation du 2e degré en \\(X\\) : \\(X = 1\\) ou \\(X = 4\\)." },
      defis: ["Trouve une solution \\(x\\) de \\(x^4 - 5x^2 + 4 = 0\\).", "Trouve une solution x de valeur absolue différente.", "Trouve les quatre solutions."],
      play: hunt({ start: 0, min: -3, max: 3, show: (x) => `<div class="act-out">X = x² = <b>${sq(x)}</b><br>X² − 5X + 4 = ${sq(x * x)} − ${nb(5 * x * x)} + 4 = <b>${nb(x ** 4 - 5 * x * x + 4)}</b><br>${x ** 4 - 5 * x * x + 4 === 0 ? "<b>Solution ✓</b>" : "Pas une solution"}</div>`, note: "Chaque valeur de X positive donne deux x opposés.",
        wins: [(x, s) => (x ** 4 - 5 * x * x + 4 === 0 ? (s.add(x), "x = " + nb(x) + " : X = " + sq(x) + ".") : null), (x, s) => { if (x ** 4 - 5 * x * x + 4 === 0) s.add(x); return [...s].some((u) => Math.abs(u) !== Math.abs(x)) && x ** 4 - 5 * x * x + 4 === 0 ? "Deux valeurs de X : 1 et 4." : null; }, (x, s) => { if (x ** 4 - 5 * x * x + 4 === 0) s.add(x); return s.size === 4 ? "Quatre solutions : −2, −1, 1, 2 (X = 1 et X = 4 en donnent deux chacune)." : null; }] }),
    },
    eqirr: {
      predict: { q: "\\(\\sqrt{x + 3} = x - 3\\). En élevant au carré, on trouve \\(x = 6\\) ou \\(x = 1\\). Les deux conviennent-elles ?", choices: ["Oui", "Non, seulement 6", "Non, seulement 1"], good: 1, why: "Pour 1 : \\(\\sqrt{4} = 2\\), mais \\(x - 3 = -2\\). Une racine n'est jamais négative : 1 est une solution « parasite »." },
      defis: ["Trouve \\(x\\) tel que \\(\\sqrt{x + 7} = x + 1\\).", "Trouve un \\(x\\) tel que les carrés soient égaux mais pas les deux membres.", "Trouve \\(x\\) tel que \\(\\sqrt{x + 7} = 4\\)."],
      play: hunt({ start: 0, min: -7, max: 12, show: (x) => `<div class="act-out">Membre de gauche : √(x + 7) = <b>${nb(+Math.sqrt(x + 7).toFixed(3))}</b><br>Membre de droite : x + 1 = <b>${nb(x + 1)}</b><br><span class="small muted">Au carré, à gauche : x + 7 = ${nb(x + 7)}<br>Au carré, à droite : (x + 1)² = ${sq(x + 1)}</span></div>`,
        wins: [(x) => (Math.sqrt(x + 7) === x + 1 ? "x = 2 : √9 = 3 = 2 + 1." : null), (x) => (x + 7 === (x + 1) ** 2 && Math.sqrt(x + 7) !== x + 1 ? "x = −3 : 4 = 4 au carré, mais √4 = 2 ≠ −2. Le carré a « oublié » le signe : on vérifie toujours." : null), (x) => (Math.sqrt(x + 7) === 4 ? "x = 9 : x + 7 = 16." : null)] }),
    },
  });
})();
