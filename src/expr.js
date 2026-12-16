// Calculateur d'expressions : lecture souple de la réponse de l'élève, calcul, mise en forme TeX,
// équivalence d'expressions (par évaluation en plusieurs points) et contrôle de forme.
// Inspiré de Probability Puzzles (atorch) : on ne fixe pas le format de la réponse.

const Expr = (() => {
  /* 08.12 (commentaire de l'auteur sur cur-pise, 4e Collège : « touches cos, sin etc. ») : o.deg = angles en degrés (touches
     sin, cos, tan et réciproques du pavé de calcul, spec.trigKeys) : sin, cos, tan lisent des degrés, sin⁻¹, cos⁻¹, tan⁻¹
     (aussi « arcsin », « asin ») rendent des degrés, « ° » est ignoré. Sans o.deg : radians, comme avant (dérivation). */
  function tokenize(src, o = {}) {
    const s = String(src)
      .replace(/[−–]/g, "-").replace(/[×·∙⋅]/g, "*").replace(/[÷:]/g, "/")
      .replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/(\d)'(?=\d{3})/g, "$1")          // séparateur de milliers 1'200
      .replace(/(\d)\s+(?=\d{3}\b)/g, "$1")      // 1 200
      .replace(/\[/g, "(").replace(/\]/g, ")");
    const toks = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.,]/.test(c)) {
        let j = i, seenSep = false;
        while (j < s.length && (/[0-9]/.test(s[j]) || (!seenSep && /[.,]/.test(s[j]) && /[0-9]/.test(s[j + 1] || "")))) {
          if (/[.,]/.test(s[j])) seenSep = true;
          j++;
        }
        if (j === i) throw new Error("Nombre mal écrit");
        toks.push({ t: "num", v: parseFloat(s.slice(i, j).replace(",", ".")) });
        i = j; continue;
      }
      if (c === "√") { toks.push({ t: "fn", v: "sqrt" }); i++; continue; }
      if (c === "∛") { toks.push({ t: "fn", v: "cbrt" }); i++; continue; }
      if (c === "π") { toks.push({ t: "const", v: "pi" }); i++; continue; }
      if (c === "°" && o.deg) { i++; continue; }
      if (/[a-zA-Zéè]/.test(c)) {
        let j = i;
        while (j < s.length && /[a-zA-Zéè]/.test(s[j])) j++;
        const w = s.slice(i, j).toLowerCase();
        if (w === "sqrt" || w === "racine" || w === "rac") toks.push({ t: "fn", v: "sqrt" });
        else if (w === "cbrt") toks.push({ t: "fn", v: "cbrt" });
        else if (w === "ln") toks.push({ t: "fn", v: "ln" });
        else if (w === "log") toks.push({ t: "fn", v: "log" });
        // 23.11 (dérivation, 3e Collège) : fonctions sin, cos, tan (radians) et exp.
        else if (["sin", "cos", "tan"].includes(w) && s.startsWith("⁻¹", j)) { toks.push({ t: "fn", v: "a" + w, deg: !!o.deg }); j += 2; }
        else if (/^a(?:rc)?(sin|cos|tan)$/.test(w)) toks.push({ t: "fn", v: "a" + w.slice(-3), deg: !!o.deg });
        else if (["sin", "cos", "tan", "exp"].includes(w)) toks.push(w === "exp" ? { t: "fn", v: w } : { t: "fn", v: w, deg: !!o.deg });
        else if (w === "e" && !/[a-z]/i.test(s[j] || "")) toks.push({ t: "const", v: "e" });
        else if (w === "pi") toks.push({ t: "const", v: "pi" });
        // 24.11 (4e Collège, ln et exp) : dans un mot fait seulement de x et de e (« xe^x »), e est la constante e.
        else if (/^[xe]+$/.test(w) && w.includes("x")) for (const ch of w) toks.push(ch === "e" ? { t: "const", v: "e" } : { t: "var", v: ch });
        else for (const ch of w) toks.push({ t: "var", v: ch }); // xy = x·y
        i = j; continue;
      }
      if ("+-*/^();=".includes(c)) { toks.push({ t: "op", v: c }); i++; continue; }
      throw new Error("Caractère non reconnu : « " + c + " »");
    }
    return toks;
  }

  function parse(src, o) {
    const toks = tokenize(src, o);
    let p = 0;
    const peek = () => toks[p];
    const isOp = (v) => peek() && peek().t === "op" && peek().v === v;
    const startsFactor = () => {
      const k = peek();
      return k && (k.t === "num" || k.t === "var" || k.t === "const" || k.t === "fn" || (k.t === "op" && k.v === "("));
    };
    function list() {
      const items = [stripEq(expr())];
      while (isOp(";")) { p++; items.push(stripEq(expr())); }
      return items.length === 1 ? items[0] : { t: "list", items };
    }
    // « x = 4 » : on garde le membre de droite si le gauche est une variable seule.
    function stripEq(e) {
      if (isOp("=")) {
        p++;
        const r = expr();
        if (e.t === "var") return r;
        return { t: "eq", a: e, b: r };
      }
      return e;
    }
    function expr() {
      let a = term();
      while (isOp("+") || isOp("-")) {
        const o = toks[p++].v;
        a = { t: o === "+" ? "add" : "sub", a, b: term() };
      }
      return a;
    }
    function term() {
      let a = unary();
      for (;;) {
        if (isOp("*") || isOp("/")) {
          const o = toks[p++].v;
          a = { t: o === "*" ? "mul" : "div", a, b: unary() };
        } else if (startsFactor()) {
          a = { t: "mul", a, b: power(), implicit: true };
        } else break;
      }
      return a;
    }
    function unary() {
      if (isOp("-")) { p++; return { t: "neg", a: unary() }; }
      if (isOp("+")) { p++; return unary(); }
      return power();
    }
    function power() {
      const base = primary();
      if (isOp("^")) { p++; return { t: "pow", a: base, b: unary() }; }
      return base;
    }
    function primary() {
      const k = peek();
      if (!k) throw new Error("Expression incomplète");
      if (k.t === "num") { p++; return { t: "num", v: k.v }; }
      if (k.t === "var") { p++; return { t: "var", v: k.v }; }
      if (k.t === "const") { p++; return { t: "const", v: k.v }; }
      if (k.t === "fn") {
        p++;
        // √2, √(x+1), √x : l'argument est un facteur (avec sa puissance éventuelle)
        return k.deg ? { t: "fn", f: k.v, a: power(), deg: true } : { t: "fn", f: k.v, a: power() };
      }
      if (isOp("(")) {
        p++;
        const e = expr();
        if (!isOp(")")) throw new Error("Parenthèse non fermée");
        p++;
        return { t: "par", a: e };
      }
      throw new Error("Symbole inattendu : « " + k.v + " »");
    }
    const tree = list();
    if (p < toks.length) throw new Error("Symbole en trop : « " + toks[p].v + " »");
    return tree;
  }

  function evaluate(n, env = {}) {
    switch (n.t) {
      case "num": return n.v;
      case "const": return n.v === "e" ? Math.E : Math.PI;
      case "var": return env[n.v] !== undefined ? env[n.v] : NaN;
      case "par": return evaluate(n.a, env);
      case "neg": return -evaluate(n.a, env);
      case "add": return evaluate(n.a, env) + evaluate(n.b, env);
      case "sub": return evaluate(n.a, env) - evaluate(n.b, env);
      case "mul": return evaluate(n.a, env) * evaluate(n.b, env);
      case "div": return evaluate(n.a, env) / evaluate(n.b, env);
      case "pow": return Math.pow(evaluate(n.a, env), evaluate(n.b, env));
      case "fn": { const v = evaluate(n.a, env), D = Math.PI / 180;
        if (n.deg && /^(sin|cos|tan)$/.test(n.f)) return Math[n.f](v * D);
        if (/^a(sin|cos|tan)$/.test(n.f)) return Math[n.f](v) / (n.deg ? D : 1);
        return n.f === "sqrt" ? Math.sqrt(v) : n.f === "cbrt" ? Math.cbrt(v) : n.f === "ln" ? Math.log(v) : n.f === "sin" ? Math.sin(v) : n.f === "cos" ? Math.cos(v) : n.f === "tan" ? Math.tan(v) : n.f === "exp" ? Math.exp(v) : Math.log10(v); }
      default: return NaN;
    }
  }

  const fmtNum = (v) => String(+v.toPrecision(12)).replace(".", "{,}");
  function tex(n) {
    switch (n.t) {
      case "num": return fmtNum(n.v);
      case "const": return n.v === "e" ? "e" : "\\pi";
      case "var": return n.v;
      case "par": return "\\left(" + tex(n.a) + "\\right)";
      case "neg": return "-" + tex(n.a);
      case "add": return tex(n.a) + " + " + tex(n.b);
      case "sub": return tex(n.a) + " - " + tex(n.b);
      case "mul": return tex(n.a) + (n.implicit ? " " : " \\cdot ") + tex(n.b);
      case "div": return "\\frac{" + tex(unpar(n.a)) + "}{" + tex(unpar(n.b)) + "}";
      case "pow": return "{" + tex(n.a) + "}^{" + tex(unpar(n.b)) + "}";
      case "fn": return n.f === "sqrt" ? "\\sqrt{" + tex(unpar(n.a)) + "}" : n.f === "cbrt" ? "\\sqrt[3]{" + tex(unpar(n.a)) + "}" : /^a(sin|cos|tan)$/.test(n.f) ? "\\" + n.f.slice(1) + "^{-1}\\left(" + tex(unpar(n.a)) + "\\right)"
        : "\\" + n.f + "\\left(" + tex(unpar(n.a)) + (n.deg ? "^{\\circ}" : "") + "\\right)";
      case "list": return n.items.map(tex).join(" \\; ; \\; ");
      case "eq": return tex(n.a) + " = " + tex(n.b);
      default: return "?";
    }
  }
  const unpar = (n) => (n.t === "par" ? n.a : n);

  const vars = (n, s = new Set()) => {
    if (!n) return s;
    if (n.t === "var") s.add(n.v);
    for (const k of ["a", "b"]) if (n[k]) vars(n[k], s);
    if (n.items) n.items.forEach((i) => vars(i, s));
    return s;
  };
  const hasSum = (n) => {
    n = unpar(n);
    if (n.t === "add" || n.t === "sub") return vars(n).size > 0;
    if (n.t === "neg") return hasSum(n.a);
    return false;
  };
  // Forme « produit » : le nœud principal est un produit ou une puissance (signe moins mis à part).
  function isProduct(n) {
    n = unpar(n);
    while (n.t === "neg") n = unpar(n.a);
    return n.t === "mul" || (n.t === "pow" && hasSum(n.a));
  }
  // Forme « développée » : aucun produit ni puissance d'une somme contenant une lettre.
  function isExpanded(n) {
    if (!n) return true;
    if (n.t === "mul" && (hasSum(n.a) || hasSum(n.b))) return false;
    if (n.t === "pow" && hasSum(n.a)) return false;
    if (n.t === "div" && vars(n.b).size > 0) return false;
    return ["a", "b"].every((k) => isExpanded(n[k]));
  }

  // Forme « réduite » (calcul littéral 11e, 15.11) : somme de monômes, chacun écrit une seule fois
  // (un coefficient au plus, chaque lettre une seule fois), sans deux termes semblables ni terme nul.
  function monoSig(n) {
    const pw = {}; let nums = 0, dens = 0, ok = true;
    const walk = (m, den) => {
      m = unpar(m);
      if (m.t === "neg") return walk(m.a, den);
      if (m.t === "num") { if (den) dens++; else nums++; if (!den && m.v === 0) ok = false; return; }
      if (m.t === "const") { nums++; return; }
      /* 02.12 (/contenu, décision de l'enseignant : puissances littérales de 1re, l'élève écrit aᵐbⁿ) : exposant entier négatif
         (a^-3 b^4) et lettre au dénominateur (b^4/a^3) = monôme réduit, chaque lettre une seule fois. */
      const ex = (e) => { e = unpar(e); return e.t === "num" ? e.v : e.t === "neg" && unpar(e.a).t === "num" ? -unpar(e.a).v : null; };
      if (m.t === "var") { if (pw[m.v]) ok = false; pw[m.v] = den ? -1 : 1; return; }
      if (m.t === "pow" && unpar(m.a).t === "var" && ex(m.b) !== null && ex(m.b) !== 0) { const v = unpar(m.a).v; if (pw[v]) ok = false; pw[v] = den ? -ex(m.b) : ex(m.b); return; }
      if (den) { ok = false; return; }
      if (m.t === "mul") { walk(m.a, den); walk(m.b, den); return; }
      if (m.t === "div") { walk(m.a, den); walk(m.b, true); return; }
      ok = false;
    };
    walk(n, false);
    if (!ok || nums > 1 || dens > 1) return null;
    return Object.keys(pw).sort().map((k) => k + pw[k]).join("");
  }
  function isReduced(n) {
    const terms = [], split = (m) => { m = unpar(m); if (m.t === "add" || m.t === "sub") { split(m.a); split(m.b); } else if (m.t === "neg" && ["add", "sub"].includes(unpar(m.a).t)) split(m.a); else terms.push(m); };
    split(n);
    const sigs = terms.map(monoSig);
    return sigs.every((s) => s !== null) && new Set(sigs).size === sigs.length;
  }
  // Nombre de facteurs « somme » d'un produit (factorisation maximale : 2(x − 2)(x + 2) en a 2).
  function sumFactors(n) {
    n = unpar(n);
    while (n.t === "neg") n = unpar(n.a);
    if (n.t === "mul") return sumFactors(n.a) + sumFactors(n.b);
    if (n.t === "pow" && hasSum(n.a)) return unpar(n.b).t === "num" ? unpar(n.b).v : 1;
    return hasSum(n) ? 1 : 0;
  }

  /* 29.11 (décision de l'enseignant : « 2(10x + 4) accepté pour 4(5x + 2) ») : facteurs « somme » d'un produit qui
     contiennent encore un facteur commun (coefficients entiers de pgdc > 1, ou la lettre dans chaque terme : x² + 3x).
     Polynômes à une lettre seulement, coefficients lus par interpolation aux points 0…6 (degré ≤ 6). */
  function factorsOf(n, out = []) {
    n = unpar(n);
    while (n.t === "neg") n = unpar(n.a);
    if (n.t === "mul") { factorsOf(n.a, out); factorsOf(n.b, out); }
    else if (n.t === "pow" && hasSum(n.a)) factorsOf(n.a, out);
    else out.push(n);
    return out;
  }
  function coefs(n, v) {
    const N = 7, ys = [];
    for (let x = 0; x < N; x++) { const y = evaluate(n, { [v]: x }); if (!isFinite(y)) return null; ys.push(y); }
    const A = ys.map((y, i) => [...Array.from({ length: N }, (_, k) => i ** k), y]);
    for (let c = 0; c < N; c++) { let p = c; for (let r = c + 1; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]];
      for (let r = 0; r < N; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k <= N; k++) A[r][k] -= f * A[c][k]; } }
    const cs = A.map((row, i) => row[N] / row[i]);
    if (!cs.every((c) => Math.abs(c - Math.round(c)) < 1e-6)) return null;
    return cs.map(Math.round);
  }
  const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a));
  function loose(n) {
    let k = 0;
    for (const f of factorsOf(n)) {
      if (!hasSum(f)) continue;
      const vs = [...vars(f)]; if (vs.length !== 1) continue;
      const c = coefs(f, vs[0]); if (!c) continue;
      const nz = c.filter((x) => x !== 0); if (nz.length < 2) continue;
      if (c[0] === 0 || nz.reduce(gcdI) > 1) k++;
    }
    return k;
  }

  const SAMPLES = [-3.7, -1.3, 0.6, 2.2, 4.1];
  function sameValue(u, v, rel = 1e-9) {
    if (!isFinite(u) || !isFinite(v)) return false;
    return Math.abs(u - v) <= rel * Math.max(1, Math.abs(v));
  }
  // pos : lettres positives (formules de géométrie : racines définies).
  function equivalent(a, b, pos) {
    const vs = [...new Set([...vars(a), ...vars(b)])], S = pos ? [0.7, 1.3, 2.2, 3.7, 4.1, 5.9, 0.4] : SAMPLES;
    let valid = 0;
    for (let i = 0; i < S.length; i++) {
      const env = {};
      vs.forEach((v, j) => (env[v] = S[(i + 2 * j) % S.length] + (pos ? j * 0.37 : 0)));
      const want = evaluate(b, env);
      if (!isFinite(want)) continue; // point hors domaine de la réponse attendue
      valid++;
      if (!sameValue(evaluate(a, env), want, 1e-8)) return false;
    }
    return valid >= 2;
  }

  // Nombre de nœuds et présence d'une division par une expression littérale.
  const nodes = (n) => (!n || typeof n !== "object" ? 0 : 1 + nodes(n.a) + nodes(n.b));
  const hasDiv = (n) => !!n && typeof n === "object" && ((n.t === "div" && vars(n.b).size > 0) || hasDiv(n.a) || hasDiv(n.b));
  // « Une seule fraction » : un quotient (éventuellement précédé d'un signe), sans autre division littérale.
  function isOneFrac(n) {
    n = unpar(n);
    while (n.t === "neg") n = unpar(n.a);
    return n.t === "div" && !hasDiv(n.a) && !hasDiv(n.b);
  }
  return { parse, evaluate, tex, vars, isProduct, isExpanded, isReduced, sumFactors, loose, equivalent, sameValue, unpar, nodes, hasDiv, isOneFrac };
})();

// Ensembles de solutions (inéquations, domaines) : réunion d'intervalles [a, aIncl, b, bIncl].
const SolSet = (() => {
  const INF = /^\s*(\+?\s*(∞|inf(ini)?|oo))\s*$/i, NINF = /^\s*-\s*(∞|inf(ini)?|oo)\s*$/i;
  const num = (s) => {
    if (INF.test(s)) return Infinity;
    if (NINF.test(s)) return -Infinity;
    const t = Expr.parse(s);
    if (Expr.vars(t).size) throw new Error("Borne illisible : " + s);
    return Expr.evaluate(t);
  };
  const inside = (ivs, x) => ivs.some(([a, ai, b, bi]) => (x > a || (ai && x === a) || (ai && Expr.sameValue(x, a))) && (x < b || (bi && x === b) || (bi && Expr.sameValue(x, b))));
  // Lecture de la réponse de l'élève → liste d'intervalles (ou exclusions).
  function parse(input) {
    let s = String(input).trim().replace(/≤|=</g, "<=").replace(/≥|=>/g, ">=").replace(/≠|=\/=|<>/g, "!=").replace(/−/g, "-").replace(/\s+/g, " ");
    if (/^(aucune?s?|∅|\{\s*\}|vide|pas de solution|impossible)/i.test(s)) return [];
    const ALL = "(?:ℝ|R|IR|tous|tout)";
    if (new RegExp("^" + ALL + "$", "i").test(s)) return [[-Infinity, false, Infinity, false]];
    let m = s.match(new RegExp("^" + ALL + "\\s*(?:\\\\|\\-|privé de|sauf)\\s*\\{?([^}]*)\\}?$", "i"));
    if (m) return excl(m[1].split(/;|\s+et\s+/).map((x) => num(x)));
    const pieces = s.split(/\s*(?:∪|\bU\b|\bou\b|\bor\b)\s*/i);
    let out = [], ex = [];
    for (const pc of pieces) {
      let q = pc.trim();
      if (!q) continue;
      if ((m = q.match(/^([\[\]\(])\s*(.+?)\s*;\s*(.+?)\s*([\[\]\)])$/)) || (m = q.match(/^([\[\]\(])\s*([^,;]+?)\s*,\s*([^,;]+?)\s*([\[\]\)])$/))) {
        out.push([num(m[2]), m[1] === "[", num(m[3]), m[4] === "]"]); continue;
      }
      if ((m = q.match(/^(.+?)\s*(<=|<)\s*x\s*(<=|<)\s*(.+)$/i))) { out.push([num(m[1]), m[2] === "<=", num(m[4]), m[3] === "<="]); continue; }
      if ((m = q.match(/^(.+?)\s*(>=|>)\s*x\s*(>=|>)\s*(.+)$/i))) { out.push([num(m[4]), m[3] === ">=", num(m[1]), m[2] === ">="]); continue; }
      if ((m = q.match(/^x\s*(<=|>=|<|>|!=|=)\s*(.+)$/i))) { add(out, ex, m[1], num(m[2])); continue; }
      if ((m = q.match(/^(.+?)\s*(<=|>=|<|>)\s*x$/i))) { add(out, ex, { "<=": ">=", ">=": "<=", "<": ">", ">": "<" }[m[2]], num(m[1])); continue; }
      throw new Error("Écris par exemple « x <= -2 ou x > 3 », « -1 < x <= 4 » ou « ]-∞ ; 2] ∪ [5 ; +∞[ » (∞ : touche ∞ du clavier, ou « inf »).");
    }
    if (ex.length) { const e = excl(ex); return out.length ? out.concat(e) : e; }
    return out;
  }
  function add(out, ex, op, v) {
    if (op === "<") out.push([-Infinity, false, v, false]);
    else if (op === "<=") out.push([-Infinity, false, v, true]);
    else if (op === ">") out.push([v, false, Infinity, false]);
    else if (op === ">=") out.push([v, true, Infinity, false]);
    else if (op === "=") out.push([v, true, v, true]);
    else ex.push(v);
  }
  function excl(vals) {
    const v = [...vals].sort((a, b) => a - b), out = [];
    let lo = -Infinity;
    v.forEach((x) => { out.push([lo, false, x, false]); lo = x; });
    out.push([lo, false, Infinity, false]);
    return out;
  }
  // Points de test : bornes des deux ensembles, voisins immédiats, milieux, au-delà.
  function check(want, got) {
    const bs = [...new Set(want.concat(got).flatMap(([a, , b]) => [a, b]).filter(isFinite))].sort((a, b) => a - b);
    const pts = [], edges = new Set(bs);
    if (!bs.length) pts.push(0, 1e4, -1e4);
    bs.forEach((b, i) => { pts.push(b, b - 1e-6, b + 1e-6); if (i < bs.length - 1) pts.push((b + bs[i + 1]) / 2); });
    if (bs.length) pts.push(bs[0] - 1.7, bs[bs.length - 1] + 1.7, -1e5, 1e5);
    let edgeOnly = true, bad = false;
    for (const x of pts) if (inside(want, x) !== inside(got, x)) { bad = true; if (!edges.has(x)) edgeOnly = false; }
    if (!bad) return { status: "correct" };
    if (edgeOnly) return { status: "close", message: "Les intervalles sont justes : vérifie si les bornes sont comprises ou exclues." };
    return { status: "wrong" };
  }
  // Écriture : fraction simple si possible.
  const nstr = (v, tex) => {
    if (v === Infinity) return tex ? "+\\infty" : "+∞";
    if (v === -Infinity) return tex ? "-\\infty" : "-∞";
    if (Number.isInteger(v)) return String(v);
    for (let d = 2; d <= 30; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return tex ? (v < 0 ? "-" : "") + "\\frac{" + Math.abs(Math.round(v * d)) + "}{" + d + "}" : Math.round(v * d) + "/" + d;
    return tex ? String(+v.toFixed(3)).replace(".", "{,}") : String(v);
  };
  function show(ivs, tex = true) {
    if (!ivs.length) return tex ? "\\varnothing" : "aucune";
    const sep = tex ? " \\cup " : " ∪ ";
    return ivs.map(([a, ai, b, bi]) => a === b ? (tex ? "\\{" + nstr(a, tex) + "\\}" : "[" + nstr(a) + " ; " + nstr(a) + "]") : (ai ? "[" : "]") + nstr(a, tex) + (tex ? " \\, ; \\, " : " ; ") + nstr(b, tex) + (bi ? "]" : "[")).join(sep);
  }
  return { parse, check, show, inside };
})();

// Diagnostic d'une réponse fausse (13.11, élèves en difficulté) : pièges propres à la question (q.traps), puis erreurs
// typiques reconnues sur la valeur : signe, virgule ou unité, fraction inversée, racine ou carré oublié.
/* 12.12 : textes de la question (énoncé, corrigé, pas à pas) sans balises ni délimiteurs, pour diagnose */
const NEG_CTX = /(?:^|[(\[{=,;:<>×·÷^≤≥*/]|\\cdot|\\times|\\div|\\le|\\ge|\\left|\s(?:de|à|et|vaut|est|égale?|entre|par|pour|soit|ou|donne|devient|obtient|a|en|sur|on|reste))\s*[-−–]\s*(?:\d|\\d?frac|\(|[a-zπ](?![\p{L}]))|négati|relatif|\\mathbb\{Z\}/u;
/* équation ou expression à inconnue (« 3x + 9 = 33 » : −8 vient d'un terme transposé sans changer son signe) ; grandeurs signées */
const SIGNED_CTX = /coefficient directeur|ordonnée|abscisse|coordonn|repère|températur|altitude|variation|taux|évolution|baisse|diminu|gain|perte|solde|dette|déficit|bénéfice|sous le niveau/i;
const eqCtx = (q) => ([q.q, q.sol, ...(q.guide || []).map((g) => (g && (g.ask || "") + " " + (g.sol || "")) || "")].join(" ").match(/\\\((.*?)\\\)/gs) || []).some((m) => { const t = m.replace(/\\(?:text|mathrm)\{[^{}]*\}/g, " ").replace(/\\[a-zA-Z]+/g, " "); return /=/.test(t) && /(?:^|[^a-zA-Z])[a-z](?![a-zA-Z])\s*[+\-−]|[+\-−]\s*[\d,.]*\s*[a-z](?![a-zA-Z])/.test(t); });
const POW_CTX = /\^|[²³]|\\sqrt|√|racine|carré|cube|puissance|\baires?\b|\bvolume|exposant/i;
const diagCtx = (q) => [q.q, q.sol, ...(q.guide || []).map((g) => (g && (g.ask || "") + " " + (g.sol || "")) || "")].map((s) => String(s || "")).join(" ")
  .replace(/<[^>]*>/g, " ").replace(/\\[()]/g, " ").replace(/\{,\}/g, ",");
/* 14.12 (/contenu, décision de l'enseignant du 13.12) : erreur typique « 9x = 17 → x = 9/17 », reconnue pour les ensembles et les couples
   (pour un nombre seul, le message générique « Tu as inversé » plus bas). */
const INV_NE = "Fraction à l'envers : « a·x = b » donne x = b/a (on divise par le coefficient de x), pas a/b.";
const invNE = (x) => (!x || Number.isInteger(x) ? x : 1 / x);
function diagnose(q, input) {
  const spec = q.spec, hit = (tr) => ((diagnose.t = tr), tr.m); /* 16.12 (pilote 3) : piège reconnu (cause de l'erreur, diagnose.t) */
  diagnose.t = null;
  // Réponse en expression (calcul littéral, 15.11) : pièges { e: "expression", m } reconnus par équivalence.
  if (spec && spec.kind === "expr") {
    let g; try { g = Expr.parse(String(input)); } catch (e) { return null; }
    for (const tr of q.traps || []) if (tr.e) { try { if (Expr.equivalent(g, Expr.parse(tr.e))) return hit(tr); } catch (e) {} }
    try { if (Expr.equivalent(g, Expr.parse("-(" + spec.expr + ")"))) return "Tous les signes sont inversés : vérifie le signe devant la parenthèse (un « − » change tous les signes)."; } catch (e) {}
    return null;
  }
  // Couple, inégalité, intervalle (systèmes, 18.11) : piège { spec, m } reconnu si la réponse est juste pour cette spec.
  if (spec && ["pair", "ineq", "solset"].includes(spec.kind)) {
    for (const tr of q.traps || []) if (tr.spec) { try { if (checkAnswer(tr.spec, input).status === "correct") return hit(tr); } catch (e) {} }
    /* 14.12 (/contenu, solutions non entières, décision du 13.12) : piège « fraction à l'envers » reconnu pour tout couple / triplet */
    if (spec.kind === "pair" && Array.isArray(spec.values) && spec.values.some((x) => x && !Number.isInteger(x))) { try { if (checkAnswer({ ...spec, values: spec.values.map(invNE) }, input).status === "correct") return INV_NE; } catch (e) {} }
    if (spec.kind !== "pair") return null;
  }
  // Ensemble de solutions (équations, 16.11) : pièges { s: [valeurs] }, { none } (« aucune »), { all } (« tous »).
  if (spec && spec.kind === "set") {
    const raw = setInput(input), none = NONE_RE.test(String(input)), all = ALL_RE.test(raw);
    let got = null;
    if (!none && !all) { try { const t = Expr.parse(raw); const items = t.t === "list" ? t.items : [t]; if (items.some((i) => Expr.vars(i).size)) return null; got = items.map((i) => Expr.evaluate(i)); } catch (e) { return null; } }
    const same = (A, B) => A.every((x) => B.some((y) => Expr.sameValue(x, y))) && B.every((y) => A.some((x) => Expr.sameValue(x, y)));
    for (const tr of q.traps || []) {
      if (tr.none && none) return hit(tr);
      if (tr.all && all) return hit(tr);
      if (tr.s && got && same(got, tr.s)) return hit(tr);
      /* 07.12 nuit (testeur FR ronde 7, n° 1 : pièges TSet { spec: { kind: "set", values } } jamais déclenchés, 44 sur 292) */
      if (tr.spec && tr.spec.kind === "set" && Array.isArray(tr.spec.values) && got && same(got, tr.spec.values)) return hit(tr);
    }
    if (got && !spec.all && spec.values.some((x) => x && !Number.isInteger(x)) && got.length === spec.values.length && same(got, spec.values.map(invNE))) return INV_NE; /* 14.12 : fraction à l'envers */
    if (got && !spec.all && spec.values.length && got.length === spec.values.length && same(got.map((x) => -x), spec.values)) return "Les nombres sont bons, mais pas les signes : " + "x − a = 0 donne x = a.";
    return null;
  }
  if (!spec || spec.kind !== "value") return null;
  let v; try { const t = Expr.parse(input); if (Expr.vars(t).size) return null; v = Expr.evaluate(t); } catch (e) { return null; }
  if (!isFinite(v)) return null;
  const w = spec.value, tol = (x, y) => Math.abs(x - y) <= Math.max(spec.round ? spec.round * 0.6 : 0, 1e-6 * (Math.abs(y) >= 1 ? Math.abs(y) : Math.max(Math.abs(y), 1e-300))); // relative : très petits nombres (17.11)
  { let best = null; for (const tr of q.traps || []) if (tr.v !== undefined && tol(v, tr.v) && (!best || Math.abs(v - tr.v) < Math.abs(v - best.v))) best = tr; if (best) return hit(best); }
  /* 16.12 (lectures critiques 15.12 c10 et 16.12 11e ch. 4, faible 10, 2e signalement : pièges « 0,833333 », « 8,571428571 »
     inatteignables) : un piège à décimales infinies est reconnu quand l'élève l'écrit arrondi ou tronqué à 2 décimales ou plus
     (« 0,83 », « 8,57 », « 8,571 »). Seulement si le piège a plus de décimales que la réponse tapée ; change des messages, jamais un statut. */
  { const k = ((String(input).trim().match(/[.,](\d+)$/) || [])[1] || "").length;
    if (k >= 2) { const u = 10 ** -k; let best = null;
      for (const tr of q.traps || []) { if (tr.v === undefined || !isFinite(tr.v) || Math.abs(tr.v - Math.round(tr.v / u) * u) <= 1e-9 * Math.max(1, Math.abs(tr.v))) continue;
        const d = Math.abs(v - tr.v); if ((d <= u / 2 + 1e-12 || (Math.abs(v) <= Math.abs(tr.v) && d < u)) && (!best || d < Math.abs(v - best.v))) best = tr; }
      if (best) return hit(best); } }
  /* 05.12 (lecteur critique ch. 2, n° 3 : « −3 » → « pas le signe » pour un numéro de choix) : réponse = numéro d'un choix (q.choix)
     ou comptage (q.compte) : seuls les pièges écrits pour la question ont un sens, pas les messages de calcul génériques. */
  if (q.choix || q.compte) return null;
  /* 12.12 (lecteur critique 11e ch. 7, n° 5, 3e signalement après le 05.12 et le 11.12 : « racine carrée de la bonne réponse »
     pour 7 quand la réponse est l'angle 49°, « règles des signes » pour −3 quand la réponse est la longueur 3) : les messages
     génériques ne sont émis que si leur calcul a lieu dans la question. Signe : réponse négative, ou nombre négatif / relatifs
     dans l'énoncé, le corrigé ou le pas à pas (un « − » binaire, « 180° − 48° », n'en est pas un). Carré, cube, racine :
     puissance, racine, aire ou volume dans ces textes. Sinon : le retour habituel « pas encore ». */
  const ctxT = diagCtx(q), sansTxt = !ctxT.trim(), /* question sans texte (appel direct, tests) : contexte inconnu, messages gardés */
    negOk = sansTxt || w < 0 || NEG_CTX.test(ctxT) || SIGNED_CTX.test(ctxT) || eqCtx(q), powOk = sansTxt || POW_CTX.test(ctxT);
  /* 15.12 (lecture critique 11e ch. 3, n° 9 : « règles des signes » pour −3 quand on demande la distance OF, repère de l'espace) */
  if (w !== 0 && negOk && tol(v, -w)) return w > 0 && /(calcule la|à quelle) distance/i.test(q.q) ? "Une distance est toujours positive." : "Le nombre est bon, mais pas le signe : vérifie les règles des signes.";
  const tolK = (x, y, f) => Math.abs(x - y) <= Math.max(spec.round ? spec.round * 0.6 * f : 0, 1e-6 * Math.max(Math.abs(y), 1e-300));
  for (const k of [1, 2, 3]) if (w !== 0 && (tolK(v, w * 10 ** k, 10 ** k) || tolK(v, w / 10 ** k, 10 ** -k))) return "Les chiffres sont bons, mais pas la virgule (ou l'unité) : vérifie la conversion ou le rang.";
  /* 16.12 (lecture critique 11e ch. 4, n° 3 : « Tu as inversé » pour 7 comme pour −3 sur une estimation à 20 près) : avec une
     tolérance d'arrondi large, la cible générique (1/w, w², √w…) tombe dans la fenêtre de n'importe quelle petite réponse.
     Les messages génériques ne valent que si la tolérance reste petite devant la cible (moins du quart). */
  const tolG = (x, y) => tol(x, y) && (!spec.round || spec.round * 0.6 < Math.abs(y) * 0.25);
  if (w !== 0 && Math.abs(w) !== 1 && tolG(v, 1 / w)) return "Tu as inversé : c'est l'inverse de la bonne réponse (numérateur et dénominateur échangés ?).";
  /* 26.11 soir (revue d'un testeur : « n'oublie pas la racine carrée » pour une boule, où c'est la racine cubique) : messages
     génériques EXACTS dans tous les cas — ils décrivent la réponse, sans deviner l'opération oubliée. */
  if (!powOk) return null;
  if (Math.abs(w) > 1 && tolG(v, w * w * w)) return "Ta réponse est le cube de la bonne réponse : il manque une dernière étape (une racine cubique ?).";
  if (Math.abs(w) > 1 && tolG(v, w * w)) return "Ta réponse est le carré de la bonne réponse : il manque une dernière étape.";
  if (w > 1 && tolG(v, Math.sqrt(w))) return "Ta réponse est la racine carrée de la bonne réponse : il manque une dernière étape.";
  return null;
}

// Saisie d'un ensemble de solutions (16.11) : « x = 3 ou x = -2 », « x1 = 3 ; x2 = -2 », « S = {3 ; -2} » sont lus comme « 3 ; -2 ».
/* 25.11 : Ø, ø, ⌀ (sosies de ∅) et { } acceptés pour « aucune ». */
/* 06.12 (parcours /contenu : « 8 km », « 46,88 CHF », « 78,5 cm » refusés ; décision de l'enseignant « ok pour les unités, fais-le
   dès que possible ») : une unité courante tapée après un nombre est ignorée pour les réponses numériques (kind "value").
   Une seule unité, en fin de réponse, après un chiffre, π, √ ou une parenthèse ; « % » garde son traitement (pctOk). */
const UNIT_ALT = "(km\\/h|m\\/s|km\\/l|km[²³23]|[mcd]?m[²³23]|mm[²³23]?|km|cm|dm|m|ha|[mcdh]?[lL]|mg|kg|g|t|tonnes?|min|h|s|sec|secondes?|minutes?|heures?|jours?|j|ans?|années?|semaines?|mois|CHF|[Ff]r\\.?|francs?|€|euros?|EUR|cts?|centimes?|°C|°|degrés?|pixels?|personnes?|élèves?|habitants?|litres?|mètres?|kilomètres?|centimètres?|grammes?|kilos?|kilogrammes?)",
  UNIT_RE = RegExp("^(.*[\\dπ)²³])\\s*" + UNIT_ALT + "\\.?\\s*$");
function stripUnit(s) { const m = String(s).trim().match(UNIT_RE); return m && /\d/.test(m[1]) ? m[1].trim() : String(s); }
/* 08.12 (décision de l'enseignant, 2e série n° 3) : unité tapée comparée à l'unité attendue (spec.unit, lue dans le corrigé par
   unitOf, Engine.finalize). Clé commune des écritures d'une même unité ; "" = mot non vérifié (personnes, élèves…) : comme avant. */
const UNIT_SYN = { l: "l", litre: "l", kilo: "kg", kilogramme: "kg", gramme: "g", tonne: "t", fr: "CHF", "fr.": "CHF", franc: "CHF", euro: "€", eur: "€", sec: "s", seconde: "s", minute: "min", heure: "h", jour: "j", an: "an", année: "an", semaine: "sem", degré: "°", mètre: "m", kilomètre: "km", centimètre: "cm", ct: "ct", centime: "ct", "dm³": "l", "cm³": "ml", "°c": "°" };
function unitKey(u) {
  u = String(u).replace(/(m)2$/, "$1²").replace(/(m)3$/, "$1³");
  if (/^(pixel|personne|élève|habitant)/.test(u)) return "";
  if (/^[mcdh]?L$/.test(u)) u = u.toLowerCase();
  const b = u.length > 2 && !/^(cts|ans|mois)$|\//.test(u) ? u.replace(/s$/, "") : u, k = b.toLowerCase();
  return UNIT_SYN[k] || (k === "cts" ? "ct" : k === "ans" ? "an" : u);
}
/* Unité attendue : les nombres du corrigé égaux à la réponse (à l'arrondi écrit près) suivis d'une unité ; une seule clé, sinon rien. */
function unitOf(sol, sp, ask) {
  if (!sp || sp.kind !== "value" || !isFinite(sp.value) || sp.pctOk) return;
  const t = String(sol || "").replace(/\\(?:text|mathrm)\s*\{([^{}]*)\}/g, " $1").replace(/\\[,;:! ()]|~|\\quad|[\u202f\u00a0]/g, " ").replace(/\{,\}/g, ",")
    .replace(/\^\{?2\}?/g, "²").replace(/\^\{?3\}?/g, "³").replace(/\^\{?\\circ\}?/g, "°").replace(/\\euro\b/g, "€");
  const ks = new Set(), re = RegExp("(\\d[\\d'’]*(?:,\\d+)?)(?:\\s*(?=[°€])|\\s+)" + UNIT_ALT + "(?![\\wÀ-ÿ²³/^'’])", "g");
  for (const m of t.matchAll(re)) {
    const n = +m[1].replace(/['’]/g, "").replace(",", "."), dec = (m[1].split(",")[1] || "").length, v = Math.abs(sp.value);
    if (Math.abs(n - v) <= (sp.round ? sp.round / 2 : 0) + (dec ? 0.5 * 10 ** -dec : 0) + 1e-9 * Math.max(1, v)) ks.add(unitKey(m[2]));
  }
  /* consigne « en X » (« Quel est son volume, en litres ? ») : l'unité du corrigé doit en être une, sinon rien */
  const k = ks.size === 1 && [...ks][0], en = [...String(ask || "").matchAll(RegExp("\\ben " + UNIT_ALT + "(?![\\wÀ-ÿ²³])", "g"))].map((m) => unitKey(m[1]));
  return k && (!en.length || en.includes(k)) ? k : undefined;
}
const NONE_RE = /aucun|∅|Ø|ø|⌀|vide|pas de solution|impossible|\{\s*\}/i, ALL_RE = /\btou[st]e?s?\b|ℝ|\bR\b|infinit/;
const setInput = (input) => String(input).replace(/\bou\b/gi, ";").replace(/\b[a-zA-Z]\w*\s*=(?!=)/g, " ").replace(/[{}]/g, " ").replace(/^\s*;|;\s*$/g, "").trim();
/* 25.11 : forme « résultat final » (spec.final). Renvoie null si la réponse est un résultat, sinon le message à afficher
   (bienveillant : la réponse n'est pas comptée fausse). */
function finalForm(input, spec) {
  let raw = String(input).replace(/^\s*[a-zA-Z]\s*=/, "").replace(/[\s'’]/g, "").replace(/,/g, ".").replace(/[−–]/g, "-")
    .replace(/sqrt|racine/gi, "√").replace(/pi/gi, "π").replace(/[·×]/g, "*").replace(/°$/, "");
  raw = raw.replace(/([\d)])\*(?=[√π])/g, "$1").replace(/^(-?)\((\d*√\d+)\)(\/\d+)$/, "$1$2$3").replace(/√\((\d+)\)/g, "√$1");
  const num = "\\d+(\\.\\d+)?", pow = "\\(?-?\\d+(\\.\\d+)?\\)?\\^\\(?-?\\d+\\)?";
  const rad = "\\d*√\\d+", ok = new RegExp("^-?(" + num + "|\\(?-?\\d+/\\d+\\)?|" + rad + "(/\\d+)?|\\d+/√\\d+|(" + num + ")?π(/\\d+)?" +
    "|\\(?\\d+/\\d+\\)?π" + "|\\(?-?\\d+[+-]" + rad + "\\)?(/\\d+)?|\\(?-?" + rad + "[+-]\\d+\\)?(/\\d+)?" + (spec.pow ? "|" + pow : "") + ")$"); /* a ± b√c (dénominateur rendu rationnel) */
  const res = "donne le résultat final, pas le calcul : " + (spec.pow ? "un nombre ou une seule puissance." : "un seul nombre (ou une fraction irréductible).");
  if (!ok.test(raw)) return res.charAt(0).toUpperCase() + res.slice(1);
  // Fraction : irréductible exigée (commentaire testeur du 15.11).
  const fr = raw.match(/^-?\(?-?(\d+)\/(\d+)\)?$/), g = (u, v) => (v ? g(v, u % v) : u);
  if (fr && (g(+fr[1], +fr[2]) > 1 || +fr[2] === 1)) return +fr[2] === 1 ? "Écris simplement le nombre entier." : "Simplifie la fraction : elle doit être irréductible.";
  // aπ/b, a√c/b : coefficient et dénominateur premiers entre eux (30π/180 → π/6).
  const cf = raw.match(/^-?(\d*)[√π]\d*\/(\d+)$/) || raw.match(/^-?\(?(\d+)\/(\d+)\)?π$/); /* (5/3)π, 1/6π : affichage du QCM */
  if (cf && g(+(cf[1] || 1), +cf[2]) > 1) return "Simplifie : le coefficient et le dénominateur ont un diviseur commun.";
  // Racine d'un carré parfait (√16, 3√25) : la racine se calcule.
  const rc = raw.match(/√(\d+)/);
  if (rc && Number.isInteger(Math.sqrt(+rc[1]))) return "Calcule la racine : le nombre sous le signe √ est un carré parfait.";
  return null;
}
/* 26.11 (décision de l'enseignant, n° 10) : un décimal pour une fraction est accepté s'il est exact (0,75 pour 3/4), refusé
   sans compter faux s'il est arrondi (0,33 pour 1/3). Valeur attendue = fraction non décimale (dénominateur irréductible
   ≤ 1000 avec un facteur autre que 2 et 5) et nombre décimal tapé, à moins d'une unité de son dernier chiffre : arrondi. */
const ROUNDED_FRAC = "C'est une valeur arrondie : donne la valeur exacte, en fraction.";
function nonDecFrac(x) {
  if (!isFinite(x) || Math.abs(x - Math.round(x)) < 1e-9) return false;
  for (let q = 2; q <= 1000; q++) { const p = x * q; if (Math.abs(p - Math.round(p)) < 1e-7 * Math.max(1, Math.abs(p))) { while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q > 1; } }
  return false;
}
function roundedFrac(node, want) {
  const neg = node && node.t === "neg", t = neg ? node.a : node;
  if (!t || t.t !== "num" || Number.isInteger(t.v) || !nonDecFrac(want)) return false;
  const d = neg ? -t.v : t.v, k = (String(t.v).split(".")[1] || "").length;
  /* valeur de machine (écart ≤ 10⁻⁹, déjà admise par sameValue, p. ex. 0,666666667) : gardée telle quelle */
  return Math.abs(d - want) > 1e-9 * Math.max(1, Math.abs(want)) && Math.abs(d - want) <= Math.pow(10, -k) + 1e-12;
}
// Vérifie la réponse de l'élève selon la spécification de la question.
// spec.kind : "value" (valeur numérique, round = précision demandée), "expr" (expression en x,
// form = "product" | "expanded"), "set" (liste de solutions), "choice" (index d'option).
// Résultat : { status: "correct" | "close" | "wrong" | "invalid" | "form", message }
/* 01.12 (enseignant : « il faut traiter toutes ces formules qui s'affichent mal dans la zone rouge de correction ») :
   bonne réponse d'une spécification, en HTML avec formules \( … \), pour « Les bonnes réponses » des problèmes
   (src/app.js) et partout où l'on montre la réponse attendue. Avant : l'expression interne brute
   (« (11*x+(-37))/(1*x+(-14)) ») et rien pour les ensembles, couples, inéquations et intervalles.
   Contrôle sur tout le catalogue : tests/corrige_valeur.html#section=reponses_parties. */
const AnsShow = (() => {
  const P = (t, a) => ({ t, a }), B = (t, a, b, x) => Object.assign({ t, a, b }, x || {});
  const atom = (n) => ["num", "var", "const", "fn", "par", "pow"].includes(n.t) && !(n.t === "num" && n.v < 0);
  const isSum = (n) => n.t === "add" || n.t === "sub";
  const negOf = (n) => (n.t === "neg" ? n.a : n.t === "num" && n.v < 0 ? { t: "num", v: -n.v } : n.t === "par" && (n.a.t === "neg" || (n.a.t === "num" && n.a.v < 0)) ? negOf(n.a) : null);
  const isNum = (n, v) => n.t === "num" && Math.abs(n.v - v) < 1e-12;
  function pretty(n) {
    if (!n || typeof n !== "object") return n;
    switch (n.t) {
      case "par": { const a = pretty(n.a); return atom(a) || a.t === "div" ? a : P("par", a); }
      case "neg": { const a = pretty(n.a); if (a.t === "num") return { t: "num", v: -a.v }; if (a.t === "neg") return a.a; return P("neg", isSum(a) ? P("par", a) : a); }
      case "add": case "sub": {
        let a = pretty(n.a), b = pretty(n.b), t = n.t;
        if (isNum(a, 0)) return t === "add" ? b : pretty(P("neg", b));
        if (isNum(b, 0)) return a;
        const nb = negOf(b); if (nb) { b = nb; t = t === "add" ? "sub" : "add"; }
        if (t === "sub" && isSum(b)) b = P("par", b);
        return B(t, a, b);
      }
      case "mul": {
        let a = pretty(n.a), b = pretty(n.b);
        if (isNum(a, 1)) return b; if (isNum(b, 1)) return a;
        if (isNum(a, -1)) return pretty(P("neg", b));
        if (isSum(a)) a = P("par", a); if (isSum(b)) b = P("par", b);
        if (b.t === "neg" || (b.t === "num" && b.v < 0)) b = P("par", b);
        const bNeg = b.t === "par" && (b.a.t === "neg" || (b.a.t === "num" && b.a.v < 0));
        const imp = !bNeg && (["var", "const", "par", "fn"].includes(b.t) || (b.t === "pow" && b.a.t !== "num"));
        return B("mul", a, b, imp ? { implicit: true } : {});
      }
      case "div": { const a = Expr.unpar(pretty(n.a)), b = Expr.unpar(pretty(n.b)); if (isNum(b, 1)) return a; if (b.t === "num" && b.v < 0) return pretty(P("neg", B("div", a, { t: "num", v: -b.v }))); return B("div", a, b); }
      case "pow": { const a = pretty(n.a), b = pretty(n.b); if (isNum(b, 1)) return a; return B("pow", atom(a) && a.t !== "pow" ? a : P("par", a), b); }
      case "fn": return Object.assign({}, n, { a: pretty(n.a) });
      case "list": return Object.assign({}, n, { items: n.items.map(pretty) });
      case "eq": return B("eq", pretty(n.a), pretty(n.b));
      default: return n;
    }
  }
  const M = (t) => "\\(" + t + "\\)";
  const texOf = (src) => { try { return Expr.tex(pretty(Expr.parse(String(src)))); } catch (e) { return null; } };
  // nombre : entier, décimal court (virgule), sinon fraction (dénominateur ≤ 100) ; arrondi demandé respecté
  const numTex = (v, round) => {
    if (!isFinite(v)) return v > 0 ? "+\\infty" : "-\\infty";
    if (round) return String(+(Math.round(+(v / round).toPrecision(12)) * round).toPrecision(12)).replace(".", "{,}");
    const r = +v.toPrecision(10);
    if (Number.isInteger(r) || String(Math.abs(r)).split(".")[1].length <= 4) return milliers(r);
    for (let d = 2; d <= 100; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (v < 0 ? "-" : "") + "\\frac{" + Math.abs(Math.round(v * d)) + "}{" + d + "}";
    return String(+v.toPrecision(6)).replace(".", "{,}");
  };
  const milliers = (r) => { const [e, d] = String(Math.abs(r)).split("."); const g = Math.abs(r) >= 10000 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : e; return (r < 0 ? "-" : "") + g + (d ? "{,}" + d : ""); };
  const OP = { "<": "<", ">": ">", "<=": "\\leq", ">=": "\\geq" };
  function html(sp) {
    if (!sp) return "";
    switch (sp.kind) {
      case "value": return isFinite(sp.value) ? M(sp.zeros ? milliers(+sp.value.toFixed(sp.zeros)).replace(/(\{,\}\d*)?$/, (m) => "{,}" + ((m || "").slice(3) + "0".repeat(sp.zeros)).slice(0, sp.zeros)) : numTex(sp.value, sp.round)) : ""; /* 16.12 : zeros = chiffres après la virgule exigés (arrondi au centième : 30,40) */
      case "expr": { const t = sp.expr ? texOf(sp.expr) : null; return t ? M(t) : ""; }
      case "set":
        if (sp.all) return "tous les nombres";
        if (!sp.values || !sp.values.length) return M("S = \\varnothing");
        return M(sp.values.map((v) => (typeof v === "number" ? numTex(v) : texOf(v) || String(v))).join(" \\; ; \\; "));
      case "pair": return sp.values ? M("(" + sp.values.map((v) => (typeof v === "number" ? numTex(v) : texOf(v) || String(v))).join(" \\, ; \\, ") + ")") : "";
      case "ineq": return isFinite(sp.value) && OP[sp.op] ? M("x " + OP[sp.op] + " " + numTex(sp.value)) : "";
      case "solset": return typeof SolSet !== "undefined" && sp.ivs ? M(SolSet.show(sp.ivs, true)) : "";
      case "choice": { const c = sp.choices || sp.options; return c && c[sp.index] != null ? String(c[sp.index]) : ""; }
      default: return "";
    }
  }
  return { html, pretty, texOf };
})();

function checkAnswer(spec, input) {
  /* 09.12 (commentaire auteur, binomiale-4 : « accepter réponse en décimal, proba se donne souvent entre 0 et 1 ») : probabilité
     demandée « en % » (spec.pctIn, posé par Engine.finalize) : un décimal ou une fraction entre 0 et 1 est aussi accepté. */
  if (spec.pctIn && spec.kind === "value" && spec.value > 1) {
    if (/%\s*$/.test(String(input))) return checkAns(Object.assign({}, spec, { pctIn: false }), String(input).replace(/%\s*$/, "").trim()); /* « 34,9 % » */
    const a = checkAns({ kind: "value", value: spec.value / 100, round: (spec.round || 0.1) / 100 }, input);
    if (a.status === "correct" || a.status === "close") return a;
  }
  const m = spec.unit && spec.kind === "value" && String(input).trim().match(UNIT_RE), r = checkAns(spec, input), u = m && /\d/.test(m[1]) && unitKey(m[2]);
  return u && u !== spec.unit && r.status === "correct" ? { status: "form", message: "Vérifie l'unité." } : r;
}
function checkAns(spec, input) {
  if (spec.kind === "value" && !(spec.pctOk && /%\s*$/.test(String(input)))) input = stripUnit(input);
  if (spec.kind === "choice") return { status: input === spec.index ? "correct" : "wrong" };
  if (spec.kind === "ineq") {
    const m = String(input).replace(/≤/g, "<=").replace(/≥/g, ">=").match(/^\s*x\s*(<=|>=|<|>)\s*(.+)$/i);
    if (!m) {
      // Écriture en intervalle (« [3 ; +∞[ ») : même ensemble que l'inégalité attendue.
      const v = spec.value, want = { "<": [[-Infinity, false, v, false]], "<=": [[-Infinity, false, v, true]], ">": [[v, false, Infinity, false]], ">=": [[v, true, Infinity, false]] }[spec.op];
      if (want && /[\[\]∞]/.test(String(input))) return checkAnswer({ kind: "solset", ivs: want }, input);
      return { status: "invalid", message: "Écris par exemple « x > 4 », « x <= -3 » ou « [3 ; +∞[ »." };
    }
    let v;
    try { const t = Expr.parse(m[2]); v = Expr.evaluate(t); } catch (e) { return { status: "invalid", message: e.message }; }
    const okVal = Expr.sameValue(v, spec.value), okOp = m[1] === spec.op;
    if (okVal && okOp) return { status: "correct" };
    if (okVal) return { status: "close", message: "La borne est juste ; vérifie le sens de l'inégalité (et s'il faut retourner le signe)." };
    return { status: "wrong" };
  }
  if (spec.kind === "solset") {
    let got;
    try { got = SolSet.parse(input); } catch (e) { return { status: "invalid", message: e.message }; }
    return SolSet.check(spec.ivs, got);
  }
  /* 01.12 (probabilités, spec.pctOk posé par Engine.finalize) : « 86 % » ou « 33,33 % » = 0,86 ou 1/3 (pourcentage arrondi au centième admis). */
  if (spec.kind === "value" && spec.pctOk && /%\s*$/.test(String(input))) {
    const raw = String(input).replace(/%\s*$/, "").trim().replace(/[\s'’]/g, "").replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(raw)) return { status: "invalid", message: "Écris le pourcentage avec un nombre, par exemple 86 %." };
    const p = +raw / 100;
    if (Expr.sameValue(p, spec.value) || Math.abs(p - spec.value) <= 5e-5 + 1e-12) return { status: "correct" };
    if (Math.abs(p - spec.value) <= 5e-3) return { status: "close", message: "Presque : vérifie l'arrondi du pourcentage (au centième, par exemple 33,33 %)." };
    return { status: "wrong" };
  }
  const none = NONE_RE.test(String(input));
  // « tous » (équation indéterminée, 16.11) : tout nombre est solution.
  if (spec.kind === "set" && (spec.all || ALL_RE.test(String(input)))) return { status: spec.all && ALL_RE.test(String(input)) && !none ? "correct" : "wrong" };
  if (spec.kind === "set" && (none || spec.values.length === 0)) return { status: none && spec.values.length === 0 ? "correct" : spec.values.length === 0 ? "wrong" : "wrong" };
  let tree;
  /* 27.11 (agent recalcfr : « (−5 ; −2) » refusé, « Parenthèse non fermée ») : coordonnées entre parenthèses ou crochets acceptées */
  const pairIn = (t) => { const m = String(t).trim().match(/^[(\[]\s*([^()\[\]]*;[^()\[\]]*)\s*[)\]]$/); return m ? m[1] : String(t); };
  try { tree = Expr.parse(spec.kind === "set" ? setInput(input) : spec.kind === "pair" ? pairIn(spec.ratio ? String(input).replace(/\s*[:∶]\s*/g, " ; ") : input) /* 07.12 nuit (ronde 6, n° 7) : ratio « 1 : 3 » accepté */ : String(input), spec.trigKeys ? { deg: true } : undefined); }
  catch (e) { return { status: "invalid", message: e.message }; }
  if (spec.kind === "value") {
    // final (14.11, retour testeur : « on peut taper le calcul ») : la réponse est le résultat, pas l'opération.
    // 25.11 (commentaire de l'enseignant sur vol-4-lsr, tools/calculatrice.md) : final est posé par Engine.finalize selon
    // la notion (calcul = compétence évaluée), plus seulement au CO. Admis : entier, décimal, fraction a/b irréductible,
    // a√b, a√b/c, a/√b, aπ, aπ/b (avec signe, « x = » devant, séparateur de milliers) ; a^n seulement si la consigne
    // demande une puissance (spec.pow). Refusé sans compter faux : un calcul, une fraction non simplifiée, √16, 2^5.
    if (spec.final) {
      const fm = finalForm(input, spec);
      if (fm) {
        let same = false;
        try { same = !Expr.vars(tree).size && Expr.sameValue(Expr.evaluate(tree), spec.value); } catch (e) {}
        return { status: "form", calc: true, message: same ? "C'est la bonne valeur, mais " + fm.charAt(0).toLowerCase() + fm.slice(1) : fm };
      }
    }
    // plain : on attend un nombre écrit en chiffres (conversion, écriture décimale), pas une fraction ni un calcul
    if (spec.plain && !/^\s*-?\s*\d[\d'’ ]*([.,]\d+)?\s*$/.test(String(input))) return { status: "invalid", message: "Écris le résultat comme un nombre décimal (pas de fraction ni de calcul)." };
    if (Expr.vars(tree).size) return { status: "invalid", message: "La réponse est un nombre : pas de lettre." };
    const v = Expr.evaluate(tree);
    if (!isFinite(v)) return { status: "invalid", message: "Ce calcul n'a pas de valeur (division par zéro ?)." };
    if (spec.round) {
      /* 16.12 (enseignant, planche 10e, rac-calc : « À la calculatrice, donne √3 arrondi au centième » : √3 tapé était accepté et
         l'aperçu affichait ≈ 1,7320508) : spec.arr (Engine.finalize) = l'arrondi est la compétence : un calcul ou une valeur non
         arrondie est redemandé sans compter faux. */
      if (spec.arr) { const raw = String(input).replace(/[\s'’]/g, "").replace(/,/g, "."), k = Math.max(0, Math.round(-Math.log10(spec.round)));
        if (!/^-?\d+(\.\d+)?$/.test(raw)) return { status: "form", calc: true, message: "Donne l'arrondi en chiffres (un nombre décimal), pas le calcul." };
        if ((raw.split(".")[1] || "").length > k) return { status: "form", message: "Arrondis : garde " + (k === 0 ? "aucun chiffre" : k === 1 ? "un chiffre" : k + " chiffres") + " après la virgule." }; }
      if (Math.abs(v - spec.value) <= spec.round / 2 + 1e-9) return { status: "correct" };
      /* 26.11 soir (revue des élèves joués, n° 4 : « à 20 kg près », 150,975 au lieu de 237 traité comme un arrondi raté,
         « (au près) ») : pour une graduation d'au moins 1, « presque » = à une graduation près ; libellé avec le pas. */
      const r = spec.round, lab = r === 0.01 ? "au centième" : r === 0.1 ? "au dixième" : r === 0.001 ? "au millième" : r === 1 ? "à l'unité" : "à " + String(r).replace(".", ",") + " près";
      if (Math.abs(v - spec.value) <= (r >= 1 ? r : r * 5)) return { status: "close", message: "Presque : vérifie l'arrondi (" + lab + ")." };
      return { status: "wrong" };
    }
    if (!spec.plain && !spec.radical && roundedFrac(tree, spec.value)) return { status: "form", message: ROUNDED_FRAC };
    /* 03.12 (revue des élèves Claude, n° 1, haute : 6 · 10⁻¹² compté juste pour 6 · 10⁻¹⁴, 5 · 10⁻⁶ « très proche » de 10⁻⁵) :
       valeur attendue très petite (|v| < 10⁻³, non nulle) : comparaison RELATIVE à la valeur (avant : écart absolu de 10⁻⁹ et 10⁻³). */
    const tiny = spec.value !== 0 && Math.abs(spec.value) < 1e-3, same = tiny ? Math.abs(v - spec.value) <= 1e-9 * Math.abs(spec.value) : Expr.sameValue(v, spec.value);
    if (same) {
      // Forme exigée par la consigne (audit 13.11) : notation scientifique, racine simplifiée a√b.
      const raw = String(input).replace(/\s+/g, "").replace(/[·×]/g, "*").replace(/,/g, ".");
      /* 16.12 (/contenu difficulté 9e ; lecture critique 9e ch. 1, grave 2) : arrondi à un rang (spec.zeros = nombre de chiffres
         après la virgule) : « 30,4 » pour un arrondi au centième est redemandé (« 30,40 »), sans compter faux. */
      if (spec.zeros && /^-?\d+(\.\d*)?$/.test(raw) && ((raw.split(".")[1] || "").length < spec.zeros)) return { status: "form", message: "La valeur est juste ; " + (spec.zeros === 1 ? "au dixième, on écrit un chiffre" : spec.zeros === 2 ? "au centième, on écrit deux chiffres" : "au millième, on écrit trois chiffres") + " après la virgule, même si c'est un 0 : " + (+spec.value).toFixed(spec.zeros).replace(".", ",") + "." };
      if (spec.sci) {
        /* 15.12 (commentaire de l'auteur sur scicalc-1 : « 4.2*10 » refusé, seul 4.2*10^1 accepté) : a · 10 = a · 10¹, accepté */
        const raw1 = raw.replace(/^(-?\d+(?:\.\d+)?)\*10$/, "$1*10^1");
        const m = raw1.match(/^(-?\d+(?:\.\d+)?)\*10\^\(?(-?\d+)\)?$/), a = m ? Math.abs(+m[1]) : 0;
        /* 04.12 (commentaire de l'enseignant sur sci-1-x9r : « le calculateur donne la valeur décimale ») : un calcul recopié de
           l'énoncé (0,00205*10^-1) n'est pas une réponse : on ne dit pas « la valeur est juste », on demande le résultat. */
        const calcul = !m && !/^-?\d+(\.\d+)?$/.test(raw) && !/^10\^\(?-?\d+\)?$/.test(raw);
        if (calcul) return { status: "form", calc: true, message: "Donne le résultat, pas le calcul : un seul nombre a · 10^n avec 1 ≤ a < 10 (par exemple 4,5*10^-3)." };
        if (!(m && a >= 1 && a < 10) && !(/^-?\d+(\.\d+)?$/.test(raw) && Math.abs(v) >= 1 && Math.abs(v) < 10)) return { status: "form", message: "La valeur est juste ; écris-la en notation scientifique : a · 10^n avec 1 ≤ a < 10 (par exemple 4,5*10^-3)." };
      }
      /* 26.11 (revue élèves, A11 : 12,2262409946 accepté pour 120√3/17) : racine exacte demandée (spec.radical, pas d'arrondi prévu) :
         un décimal de calculatrice (4 décimales ou plus, moins de 15 chiffres) n'est pas la valeur exacte. */
      if ((spec.radical || spec.exact) /* 26.11 (revue p3, n° 12) : « valeur exacte » demandée */ && /^-?\d+\.\d{4,}$/.test(raw) && raw !== String(+spec.value) /* valeur stockée arrondie par le générateur */ && raw.replace(/\D/g, "").replace(/^0+/, "").length < 15 && !/^-?\d+(\.\d{1,8})?$/.test(String(+(+spec.value).toPrecision(12)))) return { status: "form", message: "C'est une valeur approchée ; donne la valeur exacte (fraction, racine ou π)." };
      /* 26.11 (revue p5, n° 14) : la consigne demande une fraction : un décimal exact (0,9375 pour 15/16) n'est pas compté faux,
         mais il est refusé. */
      if (spec.frac && /^-?\d*\.\d+$/.test(raw)) return { status: "form", message: "La valeur est juste ; écris-la sous forme de fraction irréductible (par exemple 3/4)." };
      if (spec.radical) {
        // a√b, et aussi a√b/c, (a√b)/c, a/√b (20.11 : √21/5 ou √2/2 étaient refusés) ; « sqrt » tapé au clavier = √.
        const rr = raw.replace(/sqrt/gi, "√").replace(/^\((.*)\)(\/\d+)$/, "$1$2");
        const m = rr.match(/^-?(\d*)\*?√\(?(\d+)\)?(?:\/(\d+))?$/) || rr.match(/^-?(\d+)\/√\(?(\d+)\)?$/), sqf = (n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false; return true; };
        /* 04.12 (robot : « 6+2√7 », « 32+10√7 », « √2+1 » refusés avec « simplifie ») : somme d'un rationnel et d'une racine simplifiée,
           p ± q√r ou q√r ± p, éventuellement le tout sur un entier : ((p ± q√r)/s) ; chaque radicande sans facteur carré. */
        const rad = "(\\d*)\\*?√\\(?(\\d+)\\)?", rat = "\\d+(?:\\/\\d+)?";
        const ms = rr.match(new RegExp("^\\(?-?" + rat + "[+-]" + rad + "\\)?(?:\\/\\d+)?$")) || rr.match(new RegExp("^\\(?-?" + rad + "[+-]" + rat + "\\)?(?:\\/\\d+)?$"));
        if (ms && sqf(+ms[2]) && +ms[2] > 1) return { status: "correct" };
        if (!(/^-?\d+(\/\d+|\.\d+)?$/.test(raw) || (m && sqf(+m[2])))) return { status: "form", message: "La valeur est juste ; simplifie : écris a√b avec b le plus petit possible (par exemple 6√3)." };
      }
      return { status: "correct" };
    }
    if (!spec.sci && Math.abs(v - spec.value) <= 1e-3 * (tiny ? Math.abs(spec.value) : Math.max(1, Math.abs(spec.value)))) return { status: "close", message: "Très proche : donne la valeur exacte (fraction, racine, π…)." };
    return { status: "wrong" };
  }
  if (spec.kind === "set") {
    const items = tree.t === "list" ? tree.items : [tree];
    if (items.some((i) => Expr.vars(i).size)) return { status: "invalid", message: "Sépare les solutions par « ; »." };
    const got = items.map((i) => Expr.evaluate(i));
    const want = spec.values;
    const okAll = want.every((w) => got.some((g) => Expr.sameValue(g, w))) && got.every((g) => want.some((w) => Expr.sameValue(g, w)));
    if (okAll) return { status: "correct" };
    /* 26.11 (décision n° 10) : toutes les solutions trouvées, mais une fraction donnée en décimal arrondi */
    if (got.length === want.length && want.every((w) => items.some((it, k) => Expr.sameValue(got[k], w) || roundedFrac(it, w)))) return { status: "form", message: ROUNDED_FRAC };
    // 24.11 (commentaire de l'auteur) : message selon le cas, quel que soit le nombre de solutions manquantes ou en trop.
    if (want.some((w) => got.some((g) => Expr.sameValue(g, w)))) {
      const manque = want.some((w) => !got.some((g) => Expr.sameValue(g, w))), trop = got.some((g) => !want.some((w) => Expr.sameValue(g, w)));
      return { status: "close", message: manque && trop ? "Une partie est juste, mais il manque des solutions et certaines sont fausses." : manque ? "Ce que tu as trouvé est juste, mais il manque des solutions." : "Toutes les solutions sont là, mais certaines valeurs sont en trop : vérifie-les." };
    }
    return { status: "wrong" };
  }
  if (spec.kind === "pair") {
    const items = tree.t === "list" ? tree.items : [tree];
    const n = spec.values.length;
    if (items.length !== n || items.some((i) => Expr.vars(i).size)) return { status: "invalid", message: n === 3 ? "Donne trois nombres séparés par « ; » (x, puis y, puis z)." : spec.ratio ? "Donne deux nombres séparés par « ; », dans l'ordre de l'énoncé." : "Donne deux nombres séparés par « ; » (x d'abord, puis y)." };
    /* 26.11 (décision n° 10) : coordonnées justes, mais une fraction donnée en décimal arrondi */
    { const g = items.map((i) => Expr.evaluate(i)); if (!g.every((x, k) => Expr.sameValue(x, spec.values[k])) && items.every((it, k) => Expr.sameValue(g[k], spec.values[k]) || roundedFrac(it, spec.values[k]))) return { status: "form", message: ROUNDED_FRAC }; }
    if (n === 3) { const g = items.map((i) => Expr.evaluate(i)); if (g.every((v, k) => Expr.sameValue(v, spec.values[k]))) return { status: "correct" }; return g.filter((v, k) => Expr.sameValue(v, spec.values[k])).length >= 1 ? { status: "close", message: "Une partie est juste : vérifie chaque valeur dans les trois équations." } : { status: "wrong" }; }
    const [u, v] = items.map((i) => Expr.evaluate(i));
    if (Expr.sameValue(u, spec.values[0]) && Expr.sameValue(v, spec.values[1])) return { status: "correct" };
    if (Expr.sameValue(u, spec.values[1]) && Expr.sameValue(v, spec.values[0])) return { status: "close", message: spec.ratio ? "Les deux nombres sont justes, mais dans le mauvais ordre : respecte l'ordre de l'énoncé." : "Les deux valeurs sont justes, mais dans le mauvais ordre : x d'abord." };
    /* 07.12 nuit (ronde 6, n° 7 : « 9 ; 27 » sans diagnostic) : ratio égal mais pas irréductible */
    if (spec.ratio && v && spec.values[1] && Expr.sameValue(u / v, spec.values[0] / spec.values[1]) && Math.abs(u) > Math.abs(spec.values[0])) return { status: "close", message: "C'est le bon ratio, mais pas sous forme irréductible : divise encore les deux nombres par un même nombre." };
    return { status: "wrong" };
  }
  if (spec.kind === "expr") {
    const target = Expr.parse(spec.expr);
    if (tree.t === "list" || tree.t === "eq") return { status: "invalid", message: "Donne une seule expression." };
    if (!Expr.equivalent(tree, target, spec.pos)) {
      /* 13.12 soir : gabarit « Complète : … = (…)² » (spec.trou, Engine.finalize) : l'écriture entière, parenthèse remplie, est juste
         si elle garde la structure demandée (puissance de ±(réponse), ou produit) ; égale mais développée → forme. */
      if (spec.trou) { try { const full = Expr.parse(spec.trou.replace("#", spec.expr)); if (Expr.equivalent(tree, full, spec.pos)) {
        const T = Expr.unpar(tree), F = Expr.unpar(full);
        if (F.t === "pow" && T.t === "pow" && Expr.equivalent(T.b, F.b) && (Expr.equivalent(T.a, target, spec.pos) || Expr.equivalent(T.a, Expr.parse("-(" + spec.expr + ")"), spec.pos))) return { status: "correct" };
        if (F.t === "mul" && Expr.isProduct(tree)) return { status: "correct" };
        if ((F.t === "add" || F.t === "sub") && T.t === F.t && Expr.equivalent(T.a, F.a) && Expr.equivalent(T.b, F.b)) return { status: "correct" };
        return { status: "form", message: "C'est égal, mais écris la forme demandée : complète la parenthèse." }; } } catch (e) {} }
      return { status: "wrong" };
    }
    if (spec.form === "nodiv" && Expr.hasDiv(tree)) return { status: "form", message: "C'est égal, mais on peut encore simplifier : il ne doit plus rester de fraction." };
    if (spec.form === "onefrac" && !Expr.isOneFrac(tree)) return { status: "form", message: "C'est égal, mais écris le résultat comme une seule fraction." };
    if (spec.maxNodes && Expr.nodes(tree) > spec.maxNodes) return { status: "form", message: "C'est égal, mais la fraction n'est pas simplifiée." };
    if (spec.form === "product" && !Expr.isProduct(tree)) return { status: "form", message: "C'est égal, mais ce n'est pas factorisé : écris un produit." };
    if (spec.form === "expanded" && !Expr.isExpanded(tree)) return { status: "form", message: "C'est égal, mais il reste des parenthèses : développe complètement." };
    if (spec.form === "reduced" && !(Expr.isExpanded(tree) && Expr.isReduced(tree))) return { status: "form", message: "C'est égal, mais ce n'est pas réduit : enlève les parenthèses et regroupe les termes semblables (chaque lettre une seule fois par terme)." };
    if (spec.minFactors && Expr.sumFactors(tree) < spec.minFactors) return { status: "form", message: "C'est égal et factorisé, mais pas au maximum : un des facteurs se factorise encore." };
    /* 29.11 (décision de l'enseignant) : 2(10x + 4) pour 4(5x + 2), 2(x² + 3x) pour 2x(x + 3) : juste, mais le facteur
       commun mis en évidence n'est pas le plus grand (statut forme, comme une fraction à simplifier). */
    if (spec.form === "product" && Expr.loose(tree) > Expr.loose(target)) return { status: "form", message: "C'est juste, mais pas au maximum : une parenthèse contient encore un facteur commun. Mets en évidence le plus grand facteur commun." };
    return { status: "correct" };
  }
  return { status: "invalid" };
}
