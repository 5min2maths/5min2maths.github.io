// 22.11 · Collège français (6e, 5e, 4e, 3e) : rattachements, masquage des notions suisses, progression par classe,
// et notions propres aux programmes français (programmes de calcul, ratios, droite des milieux, structure d'une
// expression, motifs évolutifs, automatismes). Sources : tools/couverture_fr.md, tools/referentiels_fr.json.
// Codage des classes (comme SYSTEMS_HIDDEN.FR) : 6e = 6, 5e = 7, 4e = 8, 3e = 9 (2nde = 10, géré ailleurs).
// Texte en vigueur en 2026-2027 : 6e = cycle 3 2025 ; 5e = cycle 4 2026 ; 4e et 3e = programme 2020 + attendus 2019.
// Classe d'une notion = première de ces classes où un attendu la mobilise, corrigée à la main quand le contenu des
// questions ne convient pas (voir FR_OVERRIDE). againFR = classes suivantes qui la reprennent (attendus 2019 et 2026).
// Mécanisme de masquage : une notion dont le champ FR est null n'entre pas dans le catalogue d'un élève français
// (Engine.catalog filtre sur placeOf(n, profile) = n.FR).

// ---------- 1. Classe française des notions existantes : [classe, reprises] ----------
const FR_COLLEGE = {
    // 6e
    aire1: [6, [7, 8]], angtri: [6, [7]], angtype: [6, [7]], dec10: [6, [7, 8]], decadd: [6, [7]], decarr: [6], deccomp: [6],
    decdiv: [6, [7]], decmul: [6, [7]], decprob: [6, [7]], decread: [6], disque: [6, [7]], fracadd: [6, [7, 8, 9]], fracconv: [6, [7, 8]],
    fracrep: [6, [7, 8]], fracsimp: [6, [7, 8, 9]], fractout: [6, [7, 8]], multdiv: [6, [7]], ordgr: [6, [8]], pct: [6, [7, 8, 9]],
    perim: [6, [7]], prop: [6, [7, 8, 9]], proptab: [6, [7]], uaire: [6, [7]], ulong: [6, [7]], utemps: [6], volpave: [6, [7]],
    // 5e
    aire2: [7], aire3: [7], angles: [7], diagr: [7, [8, 9]], distrib: [7, [8, 9]], divcrit: [7, [9]], eq1: [7, [8, 9]], eqverif: [7, [8]],
    factor: [7, [8, 9]], litelab: [7, [8, 9]], parenth: [7, [9]], pow9: [7, [8, 9]], prio: [7], proba: [7, [8, 9]], probeq: [7, [8, 9]],
    quadri: [7, [8]], reduire: [7, [8, 9]], reladd: [7, [8]], relrep: [7, [8, 9]], repere: [7, [8, 9]], statfreq: [7, [8, 9]],
    symetries: [7, [8]], tradexpr: [7, [8]], uvol: [7], valnum: [7, [8, 9]], vitesse: [7], vol: [7, [8]],
    // 4e
    agrand: [8, [9]], carres: [8], cercthales: [8, [9]], echelle: [8, [9]], eqfrac: [8], fracmul: [8], fracops: [8, [9]],
    lectgraph: [8, [9]], monomes: [8], premiers: [8, [9]], puiss: [8, [9]], pyth: [8, [9]], pythfig: [8], pythrec: [8], quartiles: [8, [9]],
    racenc: [8], rel: [8], sci: [8, [9]], solides: [8, [9]], ucomp: [8, [9]], volcone: [8, [9]],
    // 3e
    affine: [9], eq2: [9], eq2fact: [9], fimg: [9], gquot: [9], idrem: [9], modaff: [9], pctvar: [9], rac: [9], rotation: [9], scicalc: [9],
    simil: [9], tabval: [9], thales: [9], thalesrec: [9], trigo: [9], volcomp: [9],
    // notions créées ci-dessous
    motifs: [6, [7]], automat: [6, [7, 8, 9]], structexpr: [7, [8, 9]], progcalc: [7, [8, 9]] /* 25.11 soir : 5e (5e.NC.11, cycle 4 2026) ; formes de 4e : HORS_FR, fr_couv.js */, ratio: [8, [9]], milieux: [8, [9]],
};
// Corrections manuelles de la « première classe » (déjà appliquées dans le tableau ci-dessus), pour mémoire :
// symetries 6e → 5e (images par coordonnées, relatifs) ; proba 6e → 5e (deux dés, tirages) ; echelle 6e → 4e (aires × k²) ;
// ulong 5e → 6e (conversions du cycle 3) ; lectgraph 5e → 4e et tabval 5e → 3e (notation f(x) : fonctions en 3e) ;
// trigo 4e → 3e (le cosinus seul est en 4e-2019 ; les questions mélangent sin, cos, tan).

// ---------- 2. Notions suisses masquées au collège français (FR null ; liste pour mémoire et pour les tests) ----------
// Aucun attendu français, vocabulaire ou contexte suisse, ou contenu hors programme au collège.
const FR_MASK = ["change", "pente", "polyreg", "grandmanq", "airelat", "voldecomp", "airepyr", "volmanq", "fracper", "racprop",
  "probeq2", "sysprob", "sysgraph", "euclide", "denombr", "arith" /* PGDC/PPMC : vocabulaire suisse, PGCD en Tle expertes */,
  "vabs" /* |x| : 2nde */, "droitesrem" /* centre de gravité, bissectrices : hors collège */, "fracrat", "vecteurs" /* norme, produit scalaire */];

// ---------- 3. Progression annuelle par classe (ordre d'ouverture des notions de l'année) ----------
const FR_PROGRESSION = {
  6: ["automat", "decread", "deccomp", "decarr", "decadd", "angtype", "multdiv", "decmul", "dec10", "perim", "fracrep", "fracsimp", "ulong",
    "fractout", "disque", "decdiv", "motifs", "prop", "aire1", "fracconv", "fracadd", "uaire", "proptab", "utemps", "ordgr", "decprob",
    "pct", "volpave", "angtri"],
  7: ["prio", "relrep", "reladd", "structexpr", "tradexpr", "progcalc", "litelab", "valnum", "divcrit", "angles", "quadri", "repere", "symetries",
    "eqverif", "distrib", "reduire", "parenth", "factor", "aire2", "aire3", "uvol", "vol", "pow9", "eq1", "probeq", "statfreq", "diagr",
    "proba", "vitesse"],
  8: ["rel", "fracmul", "fracops", "puiss", "sci", "carres", "racenc", "pyth", "pythrec", "pythfig", "cercthales", "premiers",
    "monomes", "eqfrac", "milieux", "echelle", "agrand", "ratio", "solides", "volcone", "ucomp", "quartiles", "lectgraph"],
  9: ["idrem", "eq2", "eq2fact", "rac", "scicalc", "thales", "thalesrec", "trigo", "tabval", "fimg", "affine", "modaff", "pctvar",
    "gquot", "volcomp", "rotation", "simil"],
};
// 23.11 : table propre au collège (ORDRE.FR = 2nde, 1re, Tle) ; les mêmes notions ont un autre rang au lycée.
ORDRE.FR_COL = {};
[6, 7, 8, 9].flatMap((g) => FR_PROGRESSION[g]).forEach((id, i) => { ORDRE.FR_COL[id] = i; });

// Application (en fin de fichier, après la création des notions françaises) : seules les classes 6e–3e sont touchées ;
// une notion rattachée à la 2nde ou au-delà (FR ≥ 10) garde sa valeur (chantier lycée).
function applyFrCollege() {
  for (const n of NOTIONS) {
    const t = FR_COLLEGE[n.id];
    /* 25.11 (audit France, tools/france.md) : fr_college.js est chargé après fr_2nde.js ; les reprises de seconde et au-delà
       (againFR ≥ 10 : automatismes de 2nde) étaient effacées ici (2nde : 19 notions « de l'année » au lieu de 52). Gardées. */
    if (t) { n.FR = [t[0]]; n.againFR = [...new Set([...(t[1] || []), ...(n.againFR || []).filter((g) => g >= 10)])]; continue; }
    // Ancienne valeur collège non confirmée, ou notion de FR_MASK placée au collège : masquée. FR ≥ 10 : inchangé.
    if (n.FR && n.FR[0] <= 9) n.FR = null;
  }
}

// ======================= 4. Notions françaises (22.11) =======================
// Standard de l'app : 3 niveaux, au moins 3 formes par niveau, pas à pas (guide), erreurs typiques (traps), étiquette ctx,
// leçon [titre, idée, règle, exemples, piège], 3 compétences. Usages France appliqués ici seulement : milliers « 1 200 »
// (espace fine), × pour le produit, euros et villes françaises, « antécédent ». Notions sans CH (France seulement).
const FR_NEW = [
  { id: "progcalc", theme: "fa", label: "Programmes de calcul", ex: "x \\to x + 3 \\to 2(x + 3) \\to 2x + 1" },
  { id: "ratio", theme: "fa", label: "Ratios et partage proportionnel", ex: "120 \\text{ € selon } 2\\,:\\,3 \\to 48 \\text{ € et } 72 \\text{ €}" },
  { id: "milieux", theme: "es", label: "Droite des milieux", ex: "IJ = \\frac{1}{2}\\,BC" },
  { id: "structexpr", theme: "fa", label: "Somme ou produit ? Termes, facteurs, opposé", ex: "5(x + 4) \\text{ est un produit}" },
  { id: "motifs", theme: "fa", label: "Suites de motifs", ex: "\\text{étape } n : 3n + 1 \\text{ allumettes}" },
  { id: "automat", theme: "no", label: "Automatismes de calcul mental", ex: "25\\,\\% \\text{ de } 36 = 9" },
];
(function () {
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const r6 = (v) => +(+v).toFixed(6);
  // Nombre en TeX à la française : virgule décimale, espace fine pour les milliers (1 200).
  const N = (v) => { let [i, f] = String(r6(v)).split("."); const sg = i.startsWith("-") ? "-" : ""; i = i.replace("-", ""); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,"); return sg + i + (f ? "{,}" + f : ""); };
  const P = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
  const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && !seen.has(r6(t.v)) && seen.add(r6(t.v))); };
  const p15 = (v) => +(+v).toPrecision(15); /* 26.11 (recalcul) : valeur exacte dans la réponse attendue (r6 donnait 0,666667 pour 2/3 : la fraction tapée était refusée) ; r6 reste pour l'affichage */
  const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value: p15(value) }, sol, guide: o.guide, traps: keep(p15(value), o.traps), ctx: o.ctx }; if (o.fig) x.fig = o.fig; if (o.hint) x.hint = o.hint; /* 04.12 : indice propre à la forme (il était perdu) */ return x; };
  const G = (ask, value, sol) => GS(ask, p15(value), sol);
  const TR = (v, m) => TRAP(r6(v), m);
  const Qx = (q, e, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "expr", expr: e }, o.form ? { form: o.form } : {}), sol, guide: o.guide, ctx: o.ctx };
    let target = null; try { target = Expr.parse(e); } catch (er) {}
    x.traps = (o.traps || []).filter((tr) => { try { return !target || !Expr.equivalent(Expr.parse(tr.e), target); } catch (er) { return false; } });
    if (o.fig) x.fig = o.fig; return x; };
  const GX = (ask, e, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr: e }, form ? { form } : {}), sol });
  const TX = (e, m) => ({ e, m });
  const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: vals }, sol });
  const Pb = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value: p15(value) } })), hints, sol });
  const who = () => pk(["Léa", "Hugo", "Chloé", "Nathan", "Manon", "Louis", "Camille", "Jules", "Inès", "Gabriel"]);
  const ville = () => pk(["Lyon", "Lille", "Nantes", "Toulouse", "Bordeaux", "Strasbourg", "Rennes", "Marseille", "Montpellier", "Dijon"]);
  // Polynôme en x (coefficients [c0, c1, c2]) : écriture réduite (TeX et saisie : « 3x^2 - 5x + 2 »).
  const pol = (c, v = "x") => poly([c[2] || 0, c[1] || 0, c[0] || 0].filter((t, i, a) => i === 2 || a.slice(0, i + 1).some((u) => u !== 0)), v);

  // ===================== progcalc : programmes de calcul =====================
  // Étape : texte, effet sur un nombre (v = résultat courant, x0 = nombre de départ), effet sur le polynôme.
  const S = {
    add: (k) => ({ t: "Ajouter " + N(k) + ".", f: (v) => v + k, p: (c) => [c[0] + k, c[1], c[2]], tx: (e) => e + " + " + N(k), op: "+ " + k }),
    sub: (k) => ({ t: "Soustraire " + N(k) + ".", f: (v) => v - k, p: (c) => [c[0] - k, c[1], c[2]], tx: (e) => e + " - " + N(k), op: "− " + k }),
    mul: (k) => ({ t: "Multiplier par " + N(k) + ".", f: (v) => v * k, p: (c) => c.map((u) => u * k), tx: (e) => N(k) + "(" + e + ")", op: "× " + k }),
    sq: () => ({ t: "Élever le résultat au carré.", f: (v) => v * v, p: (c) => [c[0] * c[0], 2 * c[0] * c[1], c[1] * c[1]], tx: (e) => "(" + e + ")^2", op: "²" }),
    addX: () => ({ t: "Ajouter le nombre de départ.", f: (v, x0) => v + x0, p: (c) => [c[0], c[1] + 1, c[2]], tx: (e) => e + " + x", op: "+ départ" }),
    subX2: () => ({ t: "Soustraire le carré du nombre de départ.", f: (v, x0) => v - x0 * x0, p: (c) => [c[0], c[1], c[2] - 1], tx: (e) => e + " - x^2", op: "− départ²" }),
  };
  const prog = (steps, name) => "<b>" + (name || "Programme") + "</b><br>• Choisir un nombre.<br>" + steps.map((s) => "• " + s.t).join("<br>");
  const run = (steps, x0) => { const out = []; let v = x0; for (const s of steps) { v = s.f(v, x0); out.push(v); } return out; };
  const runP = (steps) => steps.reduce((c, s) => s.p(c), [0, 1, 0]);
  const stepGuide = (steps, x0) => { const vs = run(steps, x0); return steps.map((s, i) => G("« " + s.t.replace(/\.$/, "") + " » : résultat ?", vs[i], M((i ? N(vs[i - 1]) : N(x0)) + "\\ \\to\\ " + N(vs[i])) + ".")); };
  const PC = {
    1: [
      () => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 19), x0 = R.int(3, 12), st = [S.add(a), S.mul(b), S.sub(c)], v = run(st, x0)[2];
        return Qv(prog(st) + "<br>On choisit " + M(N(x0)) + ". Quel résultat obtient-on ?", v, M("(" + x0 + " + " + a + ") \\times " + b + " - " + c + " = " + (x0 + a) + " \\times " + b + " - " + c + " = " + N(v)) + ".",
          { ctx: "appliquer", guide: stepGuide(st, x0), traps: [TR(x0 + a * b - c, "On multiplie le résultat de l'étape précédente, " + (x0 + a) + ", pas seulement " + a + " : il faut des parenthèses."), TR((x0 + a) * b + c, "La dernière étape soustrait " + c + ".")] }); },
      () => { const b = R.int(2, 5), a = R.int(3, 12), c = R.int(2, 4), x0 = -R.int(2, 9), st = [S.mul(b), S.add(a), S.mul(c)], vs = run(st, x0), v = vs[2];
        if (vs[1] === 0) return null;
        return Qv(prog(st) + "<br>On choisit " + M(N(x0)) + ". Quel résultat obtient-on ?", v, M("(" + P(x0) + " \\times " + b + " + " + a + ") \\times " + c + " = " + P(vs[1]) + " \\times " + c + " = " + N(v)) + ".",
          { ctx: "negatif", guide: stepGuide(st, x0), traps: [TR((-x0 * b + a) * c, "Le nombre de départ est négatif : " + P(x0) + " × " + b + " = " + N(x0 * b) + "."), TR(x0 * b + a * c, "On multiplie tout le résultat " + P(vs[1]) + " par " + c + ".")] }); },
      () => { const b = R.int(2, 6), a = R.int(2, 15), x0 = R.int(4, 15), st = [S.mul(b), S.sub(a), S.addX()], vs = run(st, x0), v = vs[2];
        return Qv(prog(st) + "<br>On choisit " + M(N(x0)) + ". Quel résultat obtient-on ?", v, M(x0 + " \\times " + b + " - " + a + " + " + x0 + " = " + N(v)) + " : la dernière étape rajoute le nombre de départ, " + M(N(x0)) + ".",
          { ctx: "depart", guide: stepGuide(st, x0), traps: [TR(vs[1], "Il reste la dernière étape : ajouter le nombre de départ."), TR(vs[1] * 2, "On ajoute le nombre de départ (" + x0 + "), pas le résultat obtenu.")] }); },
      () => { const a = R.int(2, 7), x0 = R.int(2, 9), st = [S.add(a), S.sq()], v = run(st, x0)[1];
        return Qv(prog(st) + "<br>On choisit " + M(N(x0)) + ". Quel résultat obtient-on ?", v, M("(" + x0 + " + " + a + ")^2 = " + (x0 + a) + "^2 = " + v) + ".",
          { ctx: "carre", guide: stepGuide(st, x0), traps: [TR(x0 * x0 + a * a, "On élève au carré le résultat, " + (x0 + a) + ", pas chaque nombre séparément."), TR(2 * (x0 + a), "Élever au carré, c'est multiplier par lui-même, pas par 2.")] }); },
    ],
    2: [
      () => { const b = R.int(2, 5), a = R.int(2, 9), c = R.int(2, 4), x0 = R.int(2, 12), st = [S.mul(b), S.add(a), S.mul(c)], vs = run(st, x0), Rv = vs[2];
        return Qv(prog(st) + "<br>" + who() + " obtient " + M(N(Rv)) + ". Quel nombre a été choisi au départ ?", x0, "On remonte le programme avec les opérations inverses : " + M(N(Rv) + " \\div " + c + " = " + N(vs[1])) + ", " + M(N(vs[1]) + " - " + a + " = " + N(vs[0])) + ", " + M(N(vs[0]) + " \\div " + b + " = " + N(x0)) + ".",
          { ctx: "remonter", guide: [G("Avant « Multiplier par " + c + " », on avait ?", vs[1], M(N(Rv) + " \\div " + c + " = " + N(vs[1])) + "."), G("Avant « Ajouter " + a + " » ?", vs[0], M(N(vs[1]) + " - " + a + " = " + N(vs[0])) + "."), G("Nombre de départ ?", x0, M(N(vs[0]) + " \\div " + b + " = " + N(x0)) + ".")],
            traps: [TR(((Rv - a) / b) / c, "On défait les étapes dans l'ordre inverse : d'abord la dernière (÷ " + c + ")."), TR(run(st, Rv)[2], "On ne réapplique pas le programme : on le remonte avec les opérations inverses.")] }); },
      () => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 20), st = [S.add(a), S.mul(b), S.sub(c)], cf = runP(st);
        if (cf[0] === 0) return null;
        const e = pol(cf);
        return Qx(prog(st) + "<br>On choisit le nombre " + M("x") + ". Écris le résultat en fonction de " + M("x") + ", sous forme réduite.", e, M(b + "(x + " + a + ") - " + c + " = " + b + "x + " + a * b + " - " + c + " = " + e) + ".",
          { ctx: "expression", form: "reduced", guide: [GX("Après « Ajouter " + a + " » :", "x+" + a, M("x + " + a) + "."), GX("Après « Multiplier par " + b + " » (avec des parenthèses) :", b + "*(x+" + a + ")", M(b + "(x + " + a + ")") + "."), GX("Après « Soustraire " + c + " », réduit :", e, M(e) + ".", "reduced")],
            traps: [TX("x+" + (a * b - c), "On multiplie toute la somme " + M("x + " + a) + " par " + b + ", donc aussi \\(x\\)."), TX(b + "x+" + (a - c), "Développe : " + M(b + " \\times " + a) + " = " + a * b + ".")] }); },
      () => { const b = R.int(2, 5), a = R.int(2, 12), x0 = R.int(2, 11), st = [S.mul(b), S.sub(a), S.addX()], Rv = run(st, x0)[2], cf = runP(st), e = pol(cf);
        return Qv(prog(st) + "<br>Quel nombre faut-il choisir au départ pour obtenir " + M(N(Rv)) + " ?", x0, "Avec " + M("x") + " au départ, le programme donne " + M(b + "x - " + a + " + x = " + e) + ". On résout " + M(e + " = " + N(Rv)) + " : " + M((b + 1) + "x = " + N(Rv + a)) + ", " + M("x = " + N(x0)) + ".",
          { ctx: "equation", guide: [GX("Écris le résultat en fonction de " + M("x") + " (réduit).", e, M(e) + "."), G("Résous " + M(e + " = " + N(Rv)) + ". Que vaut " + M("x") + " ?", x0, M((b + 1) + "x = " + N(Rv + a)) + " donc " + M("x = " + N(x0)) + ".")],
            traps: [TR((Rv + a) / b, "Le nombre de départ est ajouté à la fin : il y a " + M((b + 1) + "x") + " en tout, pas " + M(b + "x") + "."), TR(Rv - a, "Mets le programme en équation : " + M(e + " = " + Rv) + ".")] }); },
    ],
    3: [
      () => { const a = R.int(2, 9), sg = pk([1, -1]), st = [sg > 0 ? S.add(a) : S.sub(a), S.sq(), S.subX2()], cf = runP(st), e = pol(cf), dv = sg > 0 ? "x^2 + " + 2 * a + "x + " + a * a : "x^2 - " + 2 * a + "x + " + a * a;
        return Qx(prog(st) + "<br>Montre que le résultat est une expression du premier degré : écris-le en fonction du nombre de départ " + M("x") + ", sous forme réduite.", e, M("(x " + (sg > 0 ? "+ " : "- ") + a + ")^2 - x^2 = " + dv + " - x^2 = " + e) + ".",
          { ctx: "prouver-carre", form: "reduced", guide: [GX("Après les deux premières étapes : écris le carré.", "(x" + (sg > 0 ? "+" : "-") + a + ")^2", M("(x " + (sg > 0 ? "+ " : "- ") + a + ")^2") + "."), GX("Développe ce carré (identité remarquable).", dv.replace(/ /g, ""), M(dv) + "."), GX("Soustrais " + M("x^2") + " et réduis.", e, M(e) + ".", "reduced")],
            traps: [TX(String(a * a), "N'oublie pas le double produit : (x " + (sg > 0 ? "+" : "−") + " " + a + ")² = x² " + (sg > 0 ? "+" : "−") + " " + 2 * a + "x + " + a * a + "."), TX((sg > 0 ? "" : "-") + 2 * a + "x-" + a * a, "Le carré " + a + "² = " + a * a + " est positif.")] }); },
      () => { const k = R.int(2, 5), m = R.int(2, 9), stA = [S.mul(k), S.add(k * m), S.mul(2)], stB = [S.add(m), S.mul(2 * k)], e = pol(runP(stA));
        return Qx(prog(stA, "Programme A") + "<br>" + prog(stB, "Programme B") + "<br>Prouve que les deux programmes donnent toujours le même résultat : écris ce résultat en fonction du nombre de départ " + M("x") + ", sous forme réduite.", e,
          "A : " + M("2(" + k + "x + " + k * m + ") = " + e) + ". B : " + M(2 * k + "(x + " + m + ") = " + e) + ". Même expression : même résultat pour tout nombre de départ.",
          { ctx: "prouver-egal", form: "reduced", guide: [GX("Programme A, en fonction de " + M("x") + " (réduit) :", e, M("2(" + k + "x + " + k * m + ") = " + e) + ".", "reduced"), GX("Programme B, en fonction de " + M("x") + " (réduit) :", e, M(2 * k + "(x + " + m + ") = " + e) + " : c'est la même expression.", "reduced")],
            traps: [TX(2 * k + "x+" + m, "Développe \\(2k(x + m)\\) : chaque terme est multiplié."), TX(k + "x+" + 2 * k * m, "Dans A, la dernière étape multiplie tout le résultat par 2.")] }); },
      () => { const a = R.int(2, 6), t = R.int(a + 1, 12), Rv = t * t - a * a, st = [S.add(a)];
        const txt = "<b>Programme</b><br>• Choisir un nombre.<br>• Lui ajouter " + a + ".<br>• Multiplier le résultat par le nombre de départ diminué de " + a + ".";
        return { q: txt + "<br>Quels nombres de départ donnent " + M(N(Rv)) + " ? (sépare les solutions par « ; »)", spec: { kind: "set", values: [-t, t] }, ctx: "produit",
          sol: "Avec " + M("x") + " : " + M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + ". On résout " + M("x^2 - " + a * a + " = " + N(Rv)) + " : " + M("x^2 = " + t * t) + ", donc " + M("x = " + t) + " ou " + M("x = -" + t) + ".",
          guide: [GX("Écris le résultat en fonction de " + M("x") + ", développé et réduit.", "x^2-" + a * a, M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + "."), G("Que vaut alors " + M("x^2") + " ?", t * t, M("x^2 = " + N(Rv) + " + " + a * a + " = " + t * t) + "."), GSet("Quels nombres ont pour carré " + t * t + " ?", [-t, t], M(t) + " et " + M("-" + t) + ".")],
          traps: [TR(t, "Deux nombres ont pour carré " + t * t + ", à savoir " + t + " et −" + t + "."), TR(Math.sqrt(Rv), "Calcule d'abord le résultat en fonction de x : x² − " + a * a + ".")] }; },
    ],
  };
  /* 26.11 soir (agent defisfr) : défis progcalc et ratio à 3 ou 4 contextes (tag ctx, avant : un seul), valeurs tirées,
     corrigé calculé ; recalcul indépendant : tests/recalc_oracles_fr.js. */
  const PCPROB = [() => {
    const mn = (v) => N(v).replace(/^-/, "−"); /* texte simple */
    const cx = pk(["deux-programmes", "retrouver", "carre"]);
    if (cx === "deux-programmes") {
      let a, b, c, e, xs, d, x0; do { a = R.int(2, 6); b = R.int(2, 4); c = R.int(1, 9); e = b + R.int(1, 3); xs = R.int(2, 9); d = (b - e) * xs + a * b - c; x0 = R.int(2, 7); } while (!d || x0 === xs);
      const stA = [S.add(a), S.mul(b), S.sub(c)], stB = [S.mul(e), d >= 0 ? S.add(d) : S.sub(-d)];
      return Object.assign(Pb(prog(stA, "Programme A") + "<br>" + prog(stB, "Programme B"), [["a) Résultat du programme A avec " + x0, run(stA, x0)[2]], ["b) Résultat du programme B avec " + x0, run(stB, x0)[1]], ["c) Nombre de départ qui donne le même résultat avec A et B", xs]],
        ["Avec \\(x\\) : A donne " + M(b + "(x + " + a + ") - " + c) + ".", "Écris aussi B avec x, puis résous l'égalité des deux expressions."],
        "a) " + M("(" + x0 + " + " + a + ") \\times " + b + " - " + c + " = " + run(stA, x0)[2]) + " ; b) " + M(x0 + " \\times " + e + (d >= 0 ? " + " + d : " - " + -d) + " = " + run(stB, x0)[1]) + " ; c) " + M(pol(runP(stA)) + " = " + pol(runP(stB))) + " donne " + M("x = " + xs) + "."), { ctx: cx });
    }
    if (cx === "retrouver") {
      const b = R.int(2, 5), a = R.int(2, 9), c = R.int(2, 4), st = [S.mul(b), S.add(a), S.mul(c)], x1 = R.int(3, 9); let x2, x3; do { x2 = R.int(4, 15); x3 = -R.int(2, 8); } while (x2 === x1 || b * x3 + a === 0);
      const f = (x) => run(st, x)[2], nom = pk(["Léa", "Hugo", "Chloé", "Nathan", "Manon", "Louis"]);
      return Object.assign(Pb(nom + " propose un tour de magie : « Choisis un nombre et applique mon programme ; annonce-moi le résultat et je retrouve ton nombre. »<br>" + prog(st), [["a) Résultat avec " + x1, f(x1)], ["b) Un ami annonce " + mn(f(x2)) + ". Quel était son nombre ?", x2], ["c) Une amie annonce " + mn(f(x3)) + ". Quel était son nombre ?", x3]],
        ["Pour remonter le programme, on fait les opérations inverses dans l'ordre inverse.", "Inverse de « multiplier par " + c + " » : diviser par " + c + " ; inverse de « ajouter " + a + " » : soustraire " + a + "."],
        "a) " + M("(" + x1 + " \\times " + b + " + " + a + ") \\times " + c + " = " + f(x1)) + " ; b) " + M("(" + N(f(x2)) + " \\div " + c + " - " + a + ") \\div " + b + " = " + x2) + " ; c) " + M("(" + N(f(x3)) + " \\div " + c + " - " + a + ") \\div " + b + " = " + N(x3)) + "."), { ctx: cx });
    }
    const a = R.int(2, 7), st = [S.add(a), S.sq(), S.subX2()], x1 = R.int(2, 9), x2 = -R.int(2, 9); let x3; do x3 = R.int(3, 15); while (x3 === x1);
    const f = (x) => run(st, x)[2];
    return Object.assign(Pb(prog(st), [["a) Résultat avec " + x1, f(x1)], ["b) Résultat avec " + mn(x2), f(x2)], ["c) Le résultat est " + mn(f(x3)) + ". Quel était le nombre de départ ?", x3]],
      ["Avec x : " + M("(x + " + a + ")^2 - x^2") + " ; développe.", M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + "."],
      "a) " + M("(" + x1 + " + " + a + ")^2 - " + x1 + "^2 = " + (x1 + a) ** 2 + " - " + x1 * x1 + " = " + f(x1)) + " ; b) " + M("(" + N(x2) + " + " + a + ")^2 - (" + N(x2) + ")^2 = " + (x2 + a) ** 2 + " - " + x2 * x2 + " = " + N(f(x2))) + " ; c) le résultat vaut " + M(2 * a + "x + " + a * a) + " : " + M(2 * a + "x + " + a * a + " = " + f(x3)) + " donne " + M("x = " + x3) + "."), { ctx: cx });
  }];

  // ===================== ratio : ratios et partage proportionnel =====================
  const RT = (a, b, c) => M(a + "\\,:\\," + b + (c ? "\\,:\\," + c : ""));
  const RAT = {
    1: [
      () => { const [a, b] = pk([[2, 3], [3, 5], [1, 4], [3, 4], [2, 5], [5, 7], [4, 5], [1, 3], [3, 7]]), u = R.int(4, 30), S0 = u * (a + b), p1 = who(), p2 = who(), two = R.rand() < 0.5, v = (two ? b : a) * u;
        if (p1 === p2) return null;
        return Qv(p1 + " et " + p2 + " se partagent " + M(N(S0)) + " € selon le ratio " + RT(a, b) + " (" + p1 + " d'abord). Combien reçoit " + (two ? p2 : p1) + " (en €) ?", v,
          "Il y a " + M(a + " + " + b + " = " + (a + b)) + " parts ; une part vaut " + M(N(S0) + " \\div " + (a + b) + " = " + N(u)) + " € ; " + (two ? p2 : p1) + " reçoit " + M((two ? b : a) + " \\times " + N(u) + " = " + N(v)) + " €.",
          { ctx: "partage", guide: [G("Combien de parts en tout ?", a + b, M(a + " + " + b + " = " + (a + b)) + "."), G("Valeur d'une part (en €) ?", u, M(N(S0) + " \\div " + (a + b) + " = " + N(u)) + " €."), G("Part de " + (two ? p2 : p1) + " (en €) ?", v, M((two ? b : a) + " \\times " + N(u) + " = " + N(v)) + " €.")],
            traps: [TR(S0 / 2, "Le partage n'est pas égal : il suit le ratio " + a + " ∶ " + b + "."), TR(u, "C'est la valeur d'une part ; " + (two ? p2 : p1) + " en reçoit " + (two ? b : a) + "."), TR((two ? a : b) * u, "C'est la part de " + (two ? p1 : p2) + ".")] }); },
      () => { const [a, b] = pk([[2, 3], [3, 4], [1, 2], [3, 5], [2, 7], [4, 5], [5, 6], [1, 3]]), k = R.int(2, 9), c = pk([["filles", "garçons", "Dans un club de basket de " + ville() + ", il y a"], ["romans", "BD", "Au CDI, on compte"], ["chats", "chiens", "Dans un refuge de " + ville() + ", il y a"], ["adultes", "enfants", "Dans un car pour " + ville() + ", il y a"]]);
        return { q: c[2] + " " + M(a * k) + " " + c[0] + " et " + M(b * k) + " " + c[1] + ". Écris le ratio " + c[0] + " : " + c[1] + " sous forme irréductible. Réponds « a ; b ».", spec: { kind: "pair", values: [a, b], ratio: true }, ctx: "simplifier",
          sol: "On divise les deux nombres par " + k + " : " + RT(a * k, b * k) + " = " + RT(a, b) + ".",
          guide: [G("Par quel plus grand nombre peut-on diviser " + (a * k) + " et " + (b * k) + " ?", k, M(a * k + " = " + k + " \\times " + a) + " et " + M(b * k + " = " + k + " \\times " + b) + "."), { ask: "Ratio irréductible ? Réponds « a ; b ».", spec: { kind: "pair", values: [a, b], ratio: true }, sol: RT(a, b) + "." }],
          traps: [TR(a / b, "Un ratio s'écrit avec deux nombres : réponds « " + a + " ; " + b + " ».")] }; },
      () => { const c = pk([["une vinaigrette", "d'huile", "de vinaigre", "cL", 3, 1], ["un mortier", "de sable", "de ciment", "seaux", 4, 1], ["un sirop dilué", "d'eau", "de sirop", "cL", 7, 1], ["une peinture verte", "de jaune", "de bleu", "L", 2, 3], ["un cocktail de fruits", "de jus d'orange", "de jus d'ananas", "cL", 3, 2]]), [, x, y, un, a, b] = c, k = R.int(2, 12), rev = R.rand() < 0.5;
        const given = rev ? a * k : b * k, v = rev ? b * k : a * k;
        return Qv("Pour " + c[0] + ", les quantités " + x + " et " + y + " sont dans le ratio " + RT(a, b) + ". On utilise " + M(given) + " " + un + " " + (rev ? x : y) + ". Combien de " + un + " " + (rev ? y : x) + " faut-il ?", v,
          "Une part vaut " + M(given + " \\div " + (rev ? a : b) + " = " + k) + " " + un + " ; il faut " + M((rev ? b : a) + " \\times " + k + " = " + v) + " " + un + ".",
          { ctx: "recette", guide: [G("Valeur d'une part (" + un + ") ?", k, M(given + " \\div " + (rev ? a : b) + " = " + k) + "."), G("Quantité cherchée (" + un + ") ?", v, M((rev ? b : a) + " \\times " + k + " = " + v) + ".")],
            traps: [TR(rev ? given * a / b : given * b / a, "Le ratio est " + a + " ∶ " + b + " dans l'ordre « " + x.replace(/^d(e |')/, "") + " : " + y.replace(/^d(e |')/, "") + " »."), TR(given + Math.abs(a - b), "Ce n'est pas une différence fixe : on multiplie chaque part par le même nombre.")] }); },
    ],
    2: [
      () => { const t = pk([[1, 2, 3], [2, 3, 5], [1, 3, 4], [2, 3, 4], [3, 4, 5], [1, 2, 5], [2, 5, 7]]), su = t[0] + t[1] + t[2], u = R.int(3, 25) * 2, Mt = su * u, i = R.int(0, 2), nm = ["premier", "deuxième", "troisième"][i];
        const c = pk([["Une coopérative de Bretagne partage", "kg de pommes", "entre trois épiceries"], ["Un producteur de la Drôme répartit", "kg d'abricots", "entre trois marchés"], ["Une boulangerie de " + ville() + " partage", "kg de farine", "entre trois fournées"]]);
        return Qv(c[0] + " " + M(N(Mt)) + " " + c[1] + " " + c[2] + " selon le ratio " + RT(t[0], t[1], t[2]) + ". Quelle masse reçoit le " + nm + " (en kg) ?", t[i] * u,
          M(t[0] + " + " + t[1] + " + " + t[2] + " = " + su) + " parts ; une part : " + M(N(Mt) + " \\div " + su + " = " + N(u)) + " kg ; le " + nm + " reçoit " + M(t[i] + " \\times " + N(u) + " = " + N(t[i] * u)) + " kg.",
          { ctx: "trois", guide: [G("Nombre total de parts ?", su, M(t[0] + " + " + t[1] + " + " + t[2] + " = " + su) + "."), G("Une part (kg) ?", u, M(N(Mt) + " \\div " + su + " = " + N(u)) + "."), G("Masse du " + nm + " (kg) ?", t[i] * u, M(t[i] + " \\times " + N(u) + " = " + N(t[i] * u)) + ".")],
            traps: [TR(Mt / 3, "Le partage suit le ratio, il n'est pas égal."), TR(Mt * t[i] / 10, "On divise par le nombre total de parts (" + su + "), pas par 10.")] }); },
      () => { const [a, b] = pk([[2, 3], [3, 5], [4, 7], [3, 4], [5, 8], [2, 5]]), u = R.int(3, 15), tot = R.rand() < 0.5, c = pk([["garçons", "filles", "Dans un collège de " + ville() + ", le ratio garçons : filles est"], ["élèves demi-pensionnaires", "élèves externes", "Dans une classe, le ratio demi-pensionnaires : externes est"], ["billes rouges", "billes bleues", "Dans un sac, le ratio rouges : bleues est"]]), v = tot ? (a + b) * u : b * u;
        return Qv(c[2] + " " + RT(a, b) + ". Il y a " + M(a * u) + " " + c[0] + ". " + (tot ? "Combien y en a-t-il en tout ?" : "Combien y a-t-il de " + c[1] + " ?"), v,
          M(a * u + " \\div " + a + " = " + u) + " par part ; " + (tot ? M((a + b) + " \\times " + u + " = " + v) + " en tout." : M(b + " \\times " + u + " = " + v) + " " + c[1] + "."),
          { ctx: "partconnue", guide: [G("Combien vaut une part ?", u, M(a * u + " \\div " + a + " = " + u) + "."), G(tot ? "Effectif total ?" : "Nombre de " + c[1] + " ?", v, (tot ? M((a + b) + " \\times " + u) : M(b + " \\times " + u)) + " " + M("= " + v) + ".")],
            traps: [TR(a * u + b, "Le ratio n'ajoute pas " + b + " : chaque part vaut " + u + "."), TR(tot ? b * u : (a + b) * u, tot ? "Ajoute aussi les " + c[0] + "." : "On demande seulement les " + c[1] + ".")] }); },
      () => { const g = R.int(2, 6), [a, b] = pk([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6]]), x = a * g, y = b * g, u = R.int(3, 20) * 5, S0 = (a + b) * u, old = R.rand() < 0.5;
        const c = pk([["Deux sœurs de " + x + " et " + y + " ans se partagent " + M(N(S0)) + " € proportionnellement à leur âge.", "la plus âgée", "la plus jeune"], ["Deux amis ont payé " + x + " € et " + y + " € un billet de loterie qui gagne " + M(N(S0)) + " €. Ils partagent le gain proportionnellement à leur mise.", "celui qui a payé " + y + " €", "celui qui a payé " + x + " €"]]);
        const v = (old ? b : a) * u;
        return Qv(c[0] + " Combien reçoit " + (old ? c[1] : c[2]) + " (en €) ?", v, "Ratio " + RT(x, y) + " = " + RT(a, b) + " ; " + (a + b) + " parts de " + M(N(S0) + " \\div " + (a + b) + " = " + N(u)) + " € ; part : " + M((old ? b : a) + " \\times " + N(u) + " = " + N(v)) + " €.",
          { ctx: "ages", guide: [G("Ratio simplifié " + x + " ∶ " + y + " = " + a + " ∶ … ?", b, RT(x, y) + " = " + RT(a, b) + " (on divise par " + g + ")."), G("Valeur d'une part (en €) ?", u, M(N(S0) + " \\div " + (a + b) + " = " + N(u)) + " €."), G("Part demandée (en €) ?", v, M((old ? b : a) + " \\times " + N(u) + " = " + N(v)) + " €.")],
            traps: [TR(S0 / 2, "Le partage est proportionnel, pas égal."), TR((old ? a : b) * u, "C'est l'autre part.")] }); },
    ],
    3: [
      () => { const [a, b] = pk([[3, 5], [4, 7], [2, 5], [5, 8], [3, 8], [5, 9]]), u = R.int(4, 30), d = (b - a) * u, S0 = (a + b) * u;
        return Qv("Une somme est partagée selon le ratio " + RT(a, b) + ". La plus grande part dépasse la plus petite de " + M(N(d)) + " €. Quelle est la somme partagée (en €) ?", S0,
          "L'écart correspond à " + M(b + " - " + a + " = " + (b - a)) + " parts, donc une part vaut " + M(N(d) + " \\div " + (b - a) + " = " + N(u)) + " € ; la somme est " + M((a + b) + " \\times " + N(u) + " = " + N(S0)) + " €.",
          { ctx: "ecart", guide: [G("L'écart correspond à combien de parts ?", b - a, M(b + " - " + a + " = " + (b - a)) + "."), G("Valeur d'une part (en €) ?", u, M(N(d) + " \\div " + (b - a) + " = " + N(u)) + " €."), G("Somme partagée (en €) ?", S0, M((a + b) + " \\times " + N(u) + " = " + N(S0)) + " €.")],
            traps: [TR(d * (a + b), "Divise d'abord l'écart par le nombre de parts d'écart (" + (b - a) + ")."), TR(b * u, "C'est seulement la plus grande part.")] }); },
      () => { const [a, b] = pk([[2, 3], [1, 4], [3, 5], [3, 7], [1, 3], [5, 7], [2, 7]]), c = pk([["garçons", "filles", "Dans une classe"], ["élèves qui mangent à la cantine", "élèves qui rentrent chez eux", "Dans un collège de " + ville()], ["voitures électriques", "voitures thermiques", "Sur un parking de " + ville()]]), pct = 100 % (a + b) === 0 && R.rand() < 0.5, v = pct ? 100 * b / (a + b) : b / (a + b);
        return Qv(c[2] + ", le ratio " + c[0] + " : " + c[1] + " est " + RT(a, b) + ". " + (pct ? "Quel pourcentage du total représentent les " + c[1] + " ?" : "Quelle fraction du total représentent les " + c[1] + " ? (fraction)"), v,
          "Sur " + M(a + " + " + b + " = " + (a + b)) + " parts, " + b + " sont des " + c[1] + " : " + M("\\frac{" + b + "}{" + (a + b) + "}") + (pct ? " " + M("= " + N(v) + "\\,\\%") : "") + ".",
          { ctx: "fraction", guide: [G("Nombre total de parts ?", a + b, M(a + " + " + b + " = " + (a + b)) + "."), G(pct ? "Pourcentage ?" : "Fraction du total ?", v, M("\\frac{" + b + "}{" + (a + b) + "}") + (pct ? " = " + N(v) + " %" : "") + ".")],
            traps: [TR(pct ? 100 * b / a : b / a, "Le ratio compare les deux groupes ; ici on compare au total (" + (a + b) + " parts)."), TR(pct ? 100 * a / (a + b) : a / (a + b), "C'est la part des " + c[0] + ".")] }); },
      () => { const [a, b] = pk([[2, 3], [1, 2], [3, 4], [2, 5], [3, 2]]), uj = R.int(2, 8), ub = uj + pk([-2, -1, 1, 2, 3]); if (ub < 1 || ub === uj) return null;
        const J = a * uj, B = b * ub, m = Math.min(uj, ub), v = (a + b) * m;
        return Qv("Pour obtenir du vert, on mélange du jaune et du bleu dans le ratio " + RT(a, b) + ". On dispose de " + M(J) + " L de jaune et de " + M(B) + " L de bleu. Quelle quantité maximale de vert peut-on préparer (en L) ?", v,
          "Le jaune permet " + M(J + " \\div " + a + " = " + uj) + " lots, le bleu " + M(B + " \\div " + b + " = " + ub) + " lots : on peut en faire " + m + ", soit " + M((a + b) + " \\times " + m + " = " + v) + " L.",
          { ctx: "melange", guide: [G("Nombre de « parts » possibles avec le jaune (" + J + " ÷ " + a + ") ?", uj, M(uj) + "."), G("Avec le bleu (" + B + " ÷ " + b + ") ?", ub, M(ub) + "."), G("Quantité maximale de vert (L) ?", v, "On est limité à " + m + " : " + M((a + b) + " \\times " + m + " = " + v) + " L.")],
            traps: [TR(J + B, "On ne peut pas tout utiliser : il faut respecter le ratio " + a + " ∶ " + b + "."), TR((a + b) * Math.max(uj, ub), "La couleur qui manque le plus limite la quantité.")] }); },
    ],
  };
  const RATPROB = [() => {
    const cx = pk(["associees", "patisserie", "beton", "cagnotte"]);
    if (cx === "associees") {
      const t = pk([[2, 3, 5], [1, 2, 3], [3, 4, 5], [2, 3, 4], [1, 3, 4], [2, 5, 6]]), k = R.int(2, 6) * 1000, su = t[0] + t[1] + t[2], u = R.int(2, 9) * 50, B = su * u;
      return Object.assign(Pb("Trois associées d'une entreprise de " + ville() + " ont apporté " + M(N(t[0] * k)) + " €, " + M(N(t[1] * k)) + " € et " + M(N(t[2] * k)) + " €. Elles partagent un bénéfice de " + M(N(B)) + " € proportionnellement à leurs apports.",
        [["a) Part de la première (€)", t[0] * u], ["b) Part de la deuxième (€)", t[1] * u], ["c) Part de la troisième (€)", t[2] * u]],
        ["Simplifie le ratio des apports : " + t.join(" ∶ ") + ".", "Une part vaut " + N(B).replace("\\,", " ") + " ÷ " + su + "."],
        "Ratio " + RT(t[0], t[1], t[2]) + ", " + su + " parts de " + M(N(u)) + " € : " + M(N(t[0] * u)) + " €, " + M(N(t[1] * u)) + " € et " + M(N(t[2] * u)) + " €."), { ctx: cx });
    }
    if (cx === "patisserie") {
      const [pate, ing, t] = pk([["une pâte sablée", ["farine", "beurre", "sucre"], [4, 2, 1]], ["une pâte brisée", ["farine", "beurre", "eau"], [4, 2, 1]], ["un crumble", ["farine", "beurre", "sucre"], [3, 2, 2]], ["une pâte à cookies", ["farine", "beurre", "sucre"], [5, 3, 2]]]), su = t[0] + t[1] + t[2], u = 10 * R.int(6, 20), Tm = su * u;
      return Object.assign(Pb("Pour " + pate + ", un pâtissier de " + ville() + " mélange " + ing.join(", ").replace(/, ([^,]*)$/, " et $1") + " au ratio " + RT(t[0], t[1], t[2]) + " (en masse). Il prépare " + M(N(Tm)) + " g de pâte.",
        [["a) Masse de " + ing[0] + " (g)", t[0] * u], ["b) Masse de " + ing[1] + " (g)", t[1] * u], ["c) Masse de " + ing[2] + " (g)", t[2] * u]],
        ["Le ratio " + t.join(" ∶ ") + " fait " + su + " parts en tout.", "Une part pèse " + Tm + " ÷ " + su + " g."],
        su + " parts de " + M(N(Tm) + " \\div " + su + " = " + u) + " g : " + ing.map((x, i) => x + " " + M(t[i] + " \\times " + u + " = " + t[i] * u) + " g").join(", ") + "."), { ctx: cx });
    }
    if (cx === "beton") {
      const t = pk([[1, 2, 3], [1, 2, 4], [1, 3, 5], [2, 3, 5]]), su = t[0] + t[1] + t[2], u = 10 * R.int(5, 40), Tm = su * u;
      return Object.assign(Pb("Pour couler une dalle de terrasse, un maçon de " + ville() + " mélange ciment, sable et gravier au ratio " + RT(t[0], t[1], t[2]) + " (en masse). Il lui faut " + M(N(Tm)) + " kg de mélange sec.",
        [["a) Masse de ciment (kg)", t[0] * u], ["b) Masse de sable (kg)", t[1] * u], ["c) Masse de gravier (kg)", t[2] * u]],
        ["Additionne les nombres du ratio : " + su + " parts.", "Une part pèse " + Tm + " ÷ " + su + " kg."],
        su + " parts de " + M(N(Tm) + " \\div " + su + " = " + u) + " kg : ciment " + M(N(t[0] * u)) + " kg, sable " + M(N(t[1] * u)) + " kg, gravier " + M(N(t[2] * u)) + " kg."), { ctx: cx });
    }
    const m = pk([[2, 3, 5], [1, 2, 2], [3, 3, 4], [2, 4, 6], [1, 4, 5]]), su = m[0] + m[1] + m[2], u = R.int(3, 40) * 10, G = su * u, noms = pk([["Inès", "Tom", "Lina"], ["Jules", "Maël", "Sarah"], ["Emma", "Noah", "Jade"]]);
    return Object.assign(Pb(noms[0] + ", " + noms[1] + " et " + noms[2] + " ont acheté ensemble un ticket de tombola de la fête de leur village, en payant " + m[0] + " €, " + m[1] + " € et " + m[2] + " €. Le ticket gagne un bon d'achat de " + M(N(G)) + " €, partagé proportionnellement aux mises.",
      [["a) Part de " + noms[0] + " (€)", m[0] * u], ["b) Part de " + noms[2] + " (€)", m[2] * u], ["c) Écart entre la plus grande et la plus petite part (€)", (Math.max(...m) - Math.min(...m)) * u]],
      ["Ratio des mises : " + m.join(" ∶ ") + ", soit " + su + " parts.", "Une part vaut " + G + " ÷ " + su + " €."],
      su + " parts de " + M(N(G) + " \\div " + su + " = " + u) + " € : " + noms[0] + " " + M(N(m[0] * u)) + " €, " + noms[1] + " " + M(N(m[1] * u)) + " €, " + noms[2] + " " + M(N(m[2] * u)) + " € ; écart " + M(N((Math.max(...m) - Math.min(...m)) * u)) + " €."), { ctx: cx });
  }];

  // ===================== milieux : droite des milieux =====================
  // Figure : triangle (sommets nommés), milieux marqués par des codages, longueurs données seulement.
  const TRI = [["A", "B", "C", "I", "J", "K"], ["E", "F", "G", "M", "N", "P"], ["R", "S", "T", "K", "L", "U"]];
  const triFig = (L, o = {}) => {
    const X = { A: [150 + (o.dx || 0), 18], B: [28, 182], C: [300, 172] }, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    X.I = mid(X.A, X.B); X.J = mid(X.A, X.C); X.K = mid(X.B, X.C);
    const seg = (p, q, cls = "f-line", extra = "") => '<line x1="' + X[p][0] + '" y1="' + X[p][1] + '" x2="' + X[q][0] + '" y2="' + X[q][1] + '" class="' + cls + '"' + extra + "/>";
    const tick = (p, q, n) => { const m = mid(X[p], X[q]), dx = X[q][0] - X[p][0], dy = X[q][1] - X[p][1], l = Math.hypot(dx, dy), ux = -dy / l, uy = dx / l, tx = dx / l, ty = dy / l; let g = "";
      for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 4; g += '<line x1="' + (m[0] + tx * off - ux * 6) + '" y1="' + (m[1] + ty * off - uy * 6) + '" x2="' + (m[0] + tx * off + ux * 6) + '" y2="' + (m[1] + ty * off + uy * 6) + '" class="f-accent" stroke-width="1.6"/>'; } return g; };
    const lab = (t, x, y) => '<text x="' + x + '" y="' + y + '" class="f-txt" font-size="15" text-anchor="middle">' + t + "</text>";
    const vlab = (p, q, t, side = 1, at = 0.5) => { const m = [X[p][0] + (X[q][0] - X[p][0]) * at, X[p][1] + (X[q][1] - X[p][1]) * at], dx = X[q][0] - X[p][0], dy = X[q][1] - X[p][1], l = Math.hypot(dx, dy), o = (16 + 14 * Math.abs(dy / l)) * side; return '<text x="' + (m[0] - dy / l * o) + '" y="' + (m[1] + dx / l * o + 5) + '" class="' + (/\?/.test(t) ? "f-accent f-txt" : "f-txt") + '" font-size="14" text-anchor="middle">' + t + "</text>"; }; // 30.11 (lot figures 2) : longueur donnée à l'encre, comme son côté ; seule l'inconnue en couleur
    let g = '<polygon points="' + ["A", "B", "C"].map((p) => X[p].join(",")).join(" ") + '" class="f-shape"/>';
    (o.segs || []).forEach(([p, q, dash]) => (g += seg(p, q, "f-blue", dash ? ' stroke-dasharray="5 4" stroke-width="1.8"' : ' stroke-width="2"')));
    (o.ticks || []).forEach(([p, q, n]) => (g += tick(p, q, n)));
    (o.pts || []).forEach((p) => (g += '<circle cx="' + X[p][0] + '" cy="' + X[p][1] + '" r="3" class="f-dot"/>'));
    const off = { A: [0, -4], B: [-12, 14], C: [12, 12], I: [-14, 0], J: [14, 0], K: [0, 22] };
    ["A", "B", "C", ...(o.pts || [])].forEach((p) => (g += lab(L["ABCIJK".indexOf(p)], X[p][0] + off[p][0], X[p][1] + off[p][1])));
    (o.vals || []).forEach(([p, q, t, side, at]) => (g += vlab(p, q, t, side, at)));
    return '<svg class="fig" viewBox="0 0 330 ' + (o.pts && o.pts.includes("K") ? 214 : 204) + '" role="img" aria-label="triangle et milieux">' + g + "</svg>";
  };
  const sq = (a, b) => "[" + a + b + "]", dr = (a, b) => "(" + a + b + ")";
  const MI = {
    1: [
      () => { const L = pk(TRI), [A, B, C, I, J] = L, bc = R.int(5, 30) + pk([0, 0, 0.4, 0.6]), v = bc / 2;
        return Qv(M(I) + " et " + M(J) + " sont les milieux des côtés " + M(sq(A, B)) + " et " + M(sq(A, C)) + " du triangle " + M(A + B + C) + ", et " + M(B + C + " = " + N(bc)) + " cm. Calcule " + M(I + J) + " (en cm).", v,
          "La droite des milieux : le segment qui joint les milieux de deux côtés mesure la moitié du troisième côté. " + M(I + J + " = " + N(bc) + " \\div 2 = " + N(v)) + " cm.",
          { ctx: "moitie", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2]], vals: [["B", "C", N(bc).replace("{,}", ",") + " cm", 1]] }),
            guide: [G(M(I + J) + " est-il la moitié ou le double de " + M(B + C) + " ? Coefficient (nombre par lequel on multiplie " + M(B + C) + ") :", 0.5, "La moitié : " + M(I + J + " = \\frac{1}{2}\\," + B + C) + "."), G(M(I + J) + " (en cm) ?", v, M(N(bc) + " \\div 2 = " + N(v)) + ".")],
            traps: [TR(2 * bc, "Le segment des milieux est plus court : c'est la moitié."), TR(bc, "Le segment des milieux mesure la moitié du troisième côté.")] }); },
      () => { const L = pk(TRI), [A, B, C, I, J] = L, ij = R.int(3, 19) + pk([0, 0, 0.5, 0.25]), v = 2 * ij;
        return Qv("Dans le triangle " + M(A + B + C) + ", " + M(I) + " est le milieu de " + M(sq(A, B)) + " et " + M(J) + " celui de " + M(sq(A, C)) + ". On mesure " + M(I + J + " = " + N(ij)) + " cm. Quelle est la longueur " + M(B + C) + " (en cm) ?", v,
          M(I + J + " = \\frac{1}{2}\\," + B + C) + ", donc " + M(B + C + " = 2 \\times " + N(ij) + " = " + N(v)) + " cm.",
          { ctx: "double", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2]], vals: [["I", "J", N(ij).replace("{,}", ",") + " cm", -1]] }),
            guide: [G("Par combien multiplie-t-on " + M(I + J) + " pour obtenir " + M(B + C) + " ?", 2, M(B + C + " = 2 \\times " + I + J) + "."), G(M(B + C) + " (en cm) ?", v, M("2 \\times " + N(ij) + " = " + N(v)) + ".")],
            traps: [TR(ij / 2, I + J + " est la moitié de " + B + C + " : " + B + C + " est donc le double."), TR(ij + 2, "On multiplie par 2, on n'ajoute pas 2.")] }); },
      () => { const L = pk(TRI), [A, B, C, I, J, K] = L, a = R.int(6, 20), b = R.int(6, 20), c = R.int(Math.abs(a - b) + 2, a + b - 2), P0 = a + b + c, v = P0 / 2;
        return Qv(M(I) + ", " + M(J) + " et " + M(K) + " sont les milieux des côtés " + M(sq(A, B)) + ", " + M(sq(A, C)) + " et " + M(sq(B, C)) + " du triangle " + M(A + B + C) + ", avec " + M(A + B + " = " + a) + " cm, " + M(A + C + " = " + b) + " cm et " + M(B + C + " = " + c) + " cm. Quel est le périmètre du triangle " + M(I + J + K) + " (en cm) ?", v,
          "Chaque côté de " + M(I + J + K) + " mesure la moitié d'un côté de " + M(A + B + C) + " : le périmètre est la moitié de " + M(a + " + " + b + " + " + c + " = " + P0) + ", soit " + M(N(v)) + " cm.",
          { ctx: "perimetre", fig: triFig(L, { pts: ["I", "J", "K"], segs: [["I", "J"], ["J", "K"], ["K", "I"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2], ["B", "K", 3], ["K", "C", 3]] }),
            guide: [G("Périmètre de " + M(A + B + C) + " (cm) ?", P0, M(a + " + " + b + " + " + c + " = " + P0) + "."), G("Périmètre de " + M(I + J + K) + " (cm) ?", v, "La moitié : " + M(N(v)) + ".")],
            traps: [TR(P0, "Chaque côté du petit triangle est la moitié d'un côté du grand."), TR(P0 / 4, "Les longueurs sont divisées par 2 (ce sont les aires qui sont divisées par 4).")] }); },
    ],
    2: [
      () => { const L = pk(TRI), [A, B, C, I, J] = L, ac = R.int(6, 30) + pk([0, 0, 0.4]), v = ac / 2;
        return Qv("Dans le triangle " + M(A + B + C) + ", " + M(I) + " est le milieu de " + M(sq(A, B)) + ". La parallèle à " + M(dr(B, C)) + " passant par " + M(I) + " coupe " + M(sq(A, C)) + " en " + M(J) + ". On sait que " + M(A + C + " = " + N(ac)) + " cm. Calcule " + M(A + J) + " (en cm).", v,
          "Une droite qui passe par le milieu d'un côté et qui est parallèle à un deuxième côté coupe le troisième côté en son milieu : " + M(J) + " est le milieu de " + M(sq(A, C)) + ", donc " + M(A + J + " = " + N(ac) + " \\div 2 = " + N(v)) + " cm.",
          { ctx: "parallele", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J", true]], ticks: [["A", "I", 1], ["I", "B", 1]], vals: [["A", "C", N(ac).replace("{,}", ",") + " cm", -1, 0.3]] }),
            guide: [G("D'après le théorème, " + M(J) + " est le milieu de " + M(sq(A, C)) + ". Quelle fraction de " + M(A + C) + " vaut " + M(A + J) + " ? (décimal)", 0.5, "La moitié."), G(M(A + J) + " (en cm) ?", v, M(N(ac) + " \\div 2 = " + N(v)) + ".")],
            traps: [TR(ac, M(J) + " est le milieu : " + A + J + " est la moitié de " + A + C + "."), TR(2 * ac, "On prend la moitié, pas le double.")] }); },
      () => { const L = pk(TRI), [A, B, C, I, J] = L, bc = R.int(8, 30), v = bc / 2;
        return Qv("Dans le triangle " + M(A + B + C) + ", la droite passant par le milieu " + M(I) + " de " + M(sq(A, B)) + " et parallèle à " + M(dr(B, C)) + " coupe " + M(sq(A, C)) + " en " + M(J) + ". Sachant que " + M(B + C + " = " + bc) + " cm, calcule " + M(I + J) + " (en cm).", v,
          "D'abord, " + M(J) + " est le milieu de " + M(sq(A, C)) + " (parallèle passant par un milieu). Puis " + M(I + J + " = \\frac{1}{2}\\," + B + C + " = " + N(v)) + " cm.",
          { ctx: "deuxtheoremes", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J", true]], ticks: [["A", "I", 1], ["I", "B", 1]], vals: [["B", "C", bc + " cm", 1]] }),
            guide: [G("Combien de milieux de côtés a-t-on maintenant (" + M(I) + " et " + M(J) + ") ?", 2, M(J) + " est aussi un milieu, d'après le premier théorème."), G(M(I + J) + " (en cm) ?", v, M(bc + " \\div 2 = " + N(v)) + ".")],
            traps: [TR(bc, "Le segment qui joint deux milieux mesure la moitié du troisième côté."), TR(2 * bc, "La moitié, pas le double.")] }); },
      () => { const p = R.int(6, 24), q = R.int(6, 24), v = p + q, Q = pk([["A", "B", "C", "D", "I", "J", "K", "L"], ["E", "F", "G", "H", "M", "N", "P", "R"]]);
        const X = { A: [40, 40], B: [250, 22], C: [300, 170], D: [70, 190] }, mid = (a, b) => [(X[a][0] + X[b][0]) / 2, (X[a][1] + X[b][1]) / 2], Mi = [mid("A", "B"), mid("B", "C"), mid("C", "D"), mid("D", "A")];
        let g = '<polygon points="' + ["A", "B", "C", "D"].map((k) => X[k].join(",")).join(" ") + '" class="f-shape"/>' + '<line x1="40" y1="40" x2="300" y2="170" class="f-line" stroke-dasharray="5 4"/><line x1="250" y1="22" x2="70" y2="190" class="f-line" stroke-dasharray="5 4"/>';
        g += '<polygon points="' + Mi.map((m) => m.join(",")).join(" ") + '" fill="none" class="f-blue" stroke-width="2"/>';
        const off = [[-12, -8], [14, 2], [6, 18], [-16, 4]], vo = [[-12, -6], [14, -4], [14, 14], [-14, 14]];
        ["A", "B", "C", "D"].forEach((k, i) => (g += '<text x="' + (X[k][0] + vo[i][0]) + '" y="' + (X[k][1] + vo[i][1]) + '" class="f-txt" font-size="15" text-anchor="middle">' + Q[i] + "</text>"));
        Mi.forEach((m, i) => (g += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="3" class="f-dot"/><text x="' + (m[0] + off[i][0]) + '" y="' + (m[1] + off[i][1]) + '" class="f-txt" font-size="15" text-anchor="middle">' + Q[4 + i] + "</text>"));
        const fig = '<svg class="fig" viewBox="0 0 330 214" role="img" aria-label="quadrilatère, ses diagonales et les milieux de ses côtés">' + g + "</svg>";
        const [qa, qb, qc, qd, qi, qj, qk, ql] = Q;
        return Qv(M(qi) + ", " + M(qj) + ", " + M(qk) + ", " + M(ql) + " sont les milieux des côtés " + M(sq(qa, qb)) + ", " + M(sq(qb, qc)) + ", " + M(sq(qc, qd)) + ", " + M(sq(qd, qa)) + " du quadrilatère " + M(qa + qb + qc + qd) + ". Ses diagonales mesurent " + M(qa + qc + " = " + p) + " cm et " + M(qb + qd + " = " + q) + " cm. Quel est le périmètre de " + M(qi + qj + qk + ql) + " (en cm) ?", v,
          "Dans le triangle " + M(qa + qb + qc) + ", " + M(qi + qj + " = \\frac{1}{2}\\," + qa + qc) + " ; de même " + M(qk + ql + " = \\frac{1}{2}\\," + qa + qc) + ", et " + M(qj + qk + " = " + ql + qi + " = \\frac{1}{2}\\," + qb + qd) + ". Périmètre : " + M(qa + qc + " + " + qb + qd + " = " + v) + " cm.",
          { ctx: "quadrilatere", fig, guide: [G(M(qi + qj) + " (dans le triangle " + M(qa + qb + qc) + ") en cm ?", p / 2, M("\\frac{1}{2} \\times " + p + " = " + N(p / 2)) + "."), G(M(qj + qk) + " (dans le triangle " + M(qb + qc + qd) + ") en cm ?", q / 2, M(N(q / 2)) + "."), G("Périmètre de " + M(qi + qj + qk + ql) + " (cm) ?", v, M("2 \\times " + N(p / 2) + " + 2 \\times " + N(q / 2) + " = " + v) + ".")],
            traps: [TR(v / 2, "Il y a deux segments égaux à la moitié de chaque diagonale."), TR(2 * v, "Chaque côté de " + qi + qj + qk + ql + " est la moitié d'une diagonale.")] }); },
    ],
    3: [
      () => { const L = pk(TRI), [A, B, C, I, J] = L, x = R.int(2, 9), p = R.int(2, 5), q = R.int(1, 9), d = pk([1, 2, 3, -1]), r = 2 * p + d, s = 2 * (p * x + q) - r * x;
        if (r <= 0 || s === 0) return null;
        const bcT = r + "x " + (s > 0 ? "+ " + s : "- " + -s);
        return Qv("Dans le triangle " + M(A + B + C) + ", " + M(I) + " et " + M(J) + " sont les milieux de " + M(sq(A, B)) + " et " + M(sq(A, C)) + ". On a " + M(I + J + " = " + p + "x + " + q) + " et " + M(B + C + " = " + bcT) + " (en cm). Trouve " + M("x") + ".", x,
          M(B + C + " = 2\\," + I + J) + " donne " + M(bcT + " = 2(" + p + "x + " + q + ") = " + 2 * p + "x + " + 2 * q) + ", donc " + M((r - 2 * p) + "x = " + (2 * q - s)) + " et " + M("x = " + x) + ".",
          { ctx: "equation", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2]] }),
            guide: [{ ask: "Écris " + M("2 \\times " + I + J) + " en fonction de " + M("x") + " (développé).", spec: { kind: "expr", expr: 2 * p + "x+" + 2 * q }, sol: M(2 * p + "x + " + 2 * q) + "." }, G("Résous " + M(bcT + " = " + 2 * p + "x + " + 2 * q) + " : " + M("x") + " = ?", x, M("x = " + x) + ".")],
            traps: [TR((2 * q - s) / (r - 2 * p) === x ? (q - s) / (r - p) : -x, "Utilise " + B + C + " = 2 " + I + J + ", pas " + B + C + " = " + I + J + "."), TR((q - s) / (r - p), "La relation est " + B + C + " = 2 × " + I + J + ".")] }); },
      () => { const L = pk(TRI), [A, B, C, I, J] = L, S0 = R.int(3, 40) + pk([0, 0, 0.5]), up = R.rand() < 0.5, v = up ? 4 * S0 : S0 / 4, big = up ? S0 : 4 * S0;
        return Qv("Dans le triangle " + M(A + B + C) + ", " + M(I) + " et " + M(J) + " sont les milieux de " + M(sq(A, B)) + " et " + M(sq(A, C)) + ". " + (up ? "Le triangle " + M(A + I + J) + " a une aire de " + M(N(S0)) + " cm². Quelle est l'aire du triangle " + M(A + B + C) + " (en cm²) ?" : "Le triangle " + M(A + B + C) + " a une aire de " + M(N(big)) + " cm². Quelle est l'aire du triangle " + M(A + I + J) + " (en cm²) ?"), v,
          M(A + I + J) + " est une réduction de " + M(A + B + C) + " de rapport " + M("\\frac{1}{2}") + " (côtés deux fois plus courts, " + M(dr(I, J) + " \\parallel " + dr(B, C)) + ") ; les aires sont multipliées par " + M("\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}") + ". " + (up ? M(N(S0) + " \\times 4 = " + N(v)) : M(N(big) + " \\div 4 = " + N(v))) + " cm².",
          { ctx: "aire", fig: triFig(L, { pts: ["I", "J"], segs: [["I", "J"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2]] }),
            guide: [G("Rapport de réduction des longueurs (de " + M(A + B + C) + " à " + M(A + I + J) + ") ?", 0.5, M("\\frac{1}{2}") + "."), G("Par quel nombre les aires sont-elles divisées ?", 4, M("2^2 = 4") + "."), G("Aire demandée (cm²) ?", v, M(N(v)) + " cm².")],
            traps: [TR(up ? 2 * S0 : big / 2, "Les longueurs sont divisées par 2 ; les aires, par 2² = 4."), TR(up ? S0 + 4 : big - 4, "On multiplie ou on divise par 4.")] }); },
      () => { const L = pk(TRI), [A, B, C, I, J, K] = L, a = R.int(6, 24), c = R.int(6, 24), b = R.int(Math.abs(a - c) + 2, a + c - 2), v = a + c;
        return Qv("Dans le triangle " + M(A + B + C) + ", " + M(I) + ", " + M(J) + ", " + M(K) + " sont les milieux de " + M(sq(A, B)) + ", " + M(sq(A, C)) + " et " + M(sq(B, C)) + ". " + M(A + B + " = " + a) + " cm, " + M(A + C + " = " + b) + " cm, " + M(B + C + " = " + c) + " cm. Quel est le périmètre du parallélogramme " + M(B + I + J + K) + " (en cm) ?", v,
          M(B + I + " = " + N(a / 2)) + ", " + M(I + J + " = \\frac{1}{2}\\," + B + C + " = " + N(c / 2)) + ", " + M(J + K + " = \\frac{1}{2}\\," + A + B + " = " + N(a / 2)) + ", " + M(K + B + " = " + N(c / 2)) + " : périmètre " + M(N(v)) + " cm.",
          { ctx: "parallelogramme", fig: triFig(L, { pts: ["I", "J", "K"], segs: [["I", "J"], ["J", "K"]], ticks: [["A", "I", 1], ["I", "B", 1], ["A", "J", 2], ["J", "C", 2], ["B", "K", 3], ["K", "C", 3]] }),
            guide: [G(M(B + I) + " et " + M(J + K) + " (en cm) ?", a / 2, M(N(a / 2)) + " : moitiés de " + M(A + B) + "."), G(M(I + J) + " et " + M(B + K) + " (en cm) ?", c / 2, M(N(c / 2)) + " : moitiés de " + M(B + C) + "."), G("Périmètre (cm) ?", v, M("2 \\times " + N(a / 2) + " + 2 \\times " + N(c / 2) + " = " + v) + ".")],
            traps: [TR((a + b + c) / 2, "C'est le périmètre du triangle des milieux ; ici le quadrilatère a deux côtés sur " + B + I + " et " + B + K + "."), TR(2 * (a + c), "Chaque côté du parallélogramme est une moitié de côté du triangle.")] }); },
    ],
  };

  // ===================== structexpr : somme ou produit, termes, facteurs, opposé =====================
  const sgn = (n) => (n < 0 ? " - " + Math.abs(n) : " + " + n);
  const mono = (c, v, first) => { const a = Math.abs(c), s0 = c < 0 ? (first ? "-" : " - ") : first ? "" : " + "; return s0 + (v ? (a === 1 ? "" : a) + v : a); };
  const sumT = (T) => T.map(([c, v], i) => mono(c, v, i === 0)).join("");
  const SE = {
    1: [
      () => { const vs = ["", "x", "x^2", "y", "x", ""], k = R.int(3, 5), T = []; for (let i = 0; i < k; i++) T.push([R.nz(-9, 9) || 2, pk(vs)]); if (T.every(([c]) => Math.abs(c) === 1)) return null;
        const e = sumT(T), sep = k - 1;
        return Qv("Combien de termes compte la somme " + M("E = " + e) + " ?", k, "Les termes sont séparés par les signes + et − : " + T.map(([c, v]) => M(mono(c, v, true))).join(", ") + ". Il y en a " + k + ".",
          { ctx: "compter", guide: [G("Combien de signes + ou − séparent deux termes ?", sep, M(sep) + " (un signe devant le premier terme ne sépare rien)."), G("Nombre de termes ?", k, M(sep + " + 1 = " + k) + ".")],
            traps: [TR(sep, "Il y a un terme de plus que de signes qui les séparent."), TR(T.filter(([, v]) => v).length, "Les nombres seuls sont aussi des termes.")] }); },
      () => { const a = R.nz(-9, 9), b = R.nz(-12, 12); if (Math.abs(a) === 1) return null;
        const e = mono(a, "x", true) + sgn(b), res = mono(-a, "x", true) + sgn(-b);
        return Qx("Écris l'opposé de " + M(e) + ", sans parenthèses.", res.replace(/ /g, ""), "L'opposé change le signe de chaque terme : " + M("-(" + e + ") = " + res) + ".",
          { ctx: "oppose", form: "reduced", guide: [GX("Écris l'opposé avec des parenthèses :", "-(" + e.replace(/ /g, "") + ")", M("-(" + e + ")") + "."), GX("Supprime les parenthèses (change chaque signe) :", res.replace(/ /g, ""), M(res) + ".", "reduced")],
            traps: [TX((mono(-a, "x", true) + sgn(b)).replace(/ /g, ""), "Le signe de chaque terme change, y compris celui de " + b + "."), TX(e.replace(/ /g, ""), "L'opposé de A est −A : tous les signes changent.")] }); },
      () => { const T = [[R.nz(-9, 9), ""], [R.nz(-9, 9), "x"], [R.nz(-6, 6), "x^2"]]; for (let i = 2; i > 0; i--) { const j = R.int(0, i); [T[i], T[j]] = [T[j], T[i]]; }
        if (T.some(([c]) => Math.abs(c) === 1)) return null;
        const e = sumT(T), cst = R.rand() < 0.5, v = T.find(([, w]) => w === (cst ? "" : "x"))[0], other = T.find(([, w]) => w === (cst ? "x" : "x^2"))[0];
        return Qv("Dans la somme " + M("E = " + e) + ", quel est " + (cst ? "le terme constant (avec son signe)" : "le coefficient de " + M("x") + " (avec son signe)") + " ?", v,
          "Les termes de " + M("E") + " sont " + T.map(([c, w]) => M(mono(c, w, true))).join(", ") + ". " + (cst ? "Le terme constant (sans lettre) est " : "Le terme en " + M("x") + " est " + M(mono(v, "x", true)) + " : son coefficient est ") + M(v) + ".",
          { ctx: cst ? "constante" : "coefficient", guide: [G("Combien de termes compte E ?", 3, "Trois termes."), G(cst ? "Terme sans lettre (avec son signe) ?" : "Coefficient du terme en x (avec son signe) ?", v, M(v) + ".")],
            traps: [TR(-v, "Le signe qui précède le terme fait partie du terme."), TR(other, cst ? "Le terme constant ne contient pas de lettre." : "On cherche le terme en x, pas en x².")] }); },
    ],
    2: [
      () => { const k = R.int(2, 9), a = R.nz(-9, 9), b = R.nz(-9, 9), first = R.rand() < 0.5; if (Math.abs(b) === 1) return null;
        const t1 = k + "(x" + sgn(a) + ")", t2 = mono(b, "x", true), E = t1 + (b < 0 ? " - " + Math.abs(b) + "x" : " + " + b + "x"), ans = first ? k + "*(x" + sgn(a).replace(/ /g, "") + ")" : b + "x";
        return Qx("L'expression " + M("A = " + E) + " est une somme de deux termes. Donne une expression réduite de son " + (first ? "premier" : "second") + " terme" + (first ? "" : " (avec son signe)") + ".", ans, "Le dernier calcul est l'addition : les deux termes sont " + M(t1) + " et " + M(t2) + "." + (first ? " Réduit : " + M(t1 + " = " + mono(k, "x", true) + sgn(k * a)) + "." : ""), /* 13.12 (commentaire de l'auteur structexpr-2-9iltam) : « Écris son premier terme » → expression réduite (la réponse est jugée par équivalence) */
          { ctx: "terme", guide: [G("Combien de termes compte A ?", 2, "Deux : " + M(t1) + " et " + M(t2) + "."), GX("Terme demandé :", ans, M(first ? t1 : t2) + ".")],
            traps: [TX("x" + sgn(a).replace(/ /g, ""), M("x " + (a < 0 ? "-" : "+") + " " + Math.abs(a)) + " est à l'intérieur d'un facteur : le premier terme est " + M(k + "(x " + (a < 0 ? "-" : "+") + " " + Math.abs(a) + ")") + "."), TX(first ? b + "x" : k + "*(x" + sgn(a).replace(/ /g, "") + ")", "C'est l'autre terme.")] }); },
      () => { const p0 = R.int(2, 7), q = R.nz(-9, 9), r = R.nz(-9, 9), first = R.rand() < 0.5, f1 = p0 + "x" + sgn(q), f2 = "x" + sgn(r), ans = (first ? f1 : f2).replace(/ /g, "");
        return Qx("L'expression " + M("B = (" + f1 + ")(" + f2 + ")") + " est un produit. Écris son " + (first ? "premier" : "second") + " facteur.", ans, "Le dernier calcul est la multiplication : les facteurs sont " + M(f1) + " et " + M(f2) + ".",
          { ctx: "facteur", guide: [G("Combien de facteurs compte B ?", 2, "Deux : " + M("(" + f1 + ")") + " et " + M("(" + f2 + ")") + "."), GX("Facteur demandé :", ans, M(first ? f1 : f2) + ".")],
            traps: [TX((first ? f2 : f1).replace(/ /g, ""), "C'est l'autre facteur."), TX(p0 + "x", "Un facteur est tout le contenu d'une parenthèse.")] }); },
      () => { const a = R.nz(-5, 5), b = R.nz(-9, 9), c = R.nz(-12, 12); if (Math.abs(b) === 1) return null;
        const e = mono(a, "x^2", true) + mono(b, "x") + sgn(c), res = mono(-a, "x^2", true) + mono(-b, "x") + sgn(-c);
        return Qx("Écris l'opposé de " + M(e) + ", sans parenthèses.", res.replace(/ /g, ""), M("-(" + e + ") = " + res) + " : chaque terme change de signe.",
          { ctx: "oppose3", form: "reduced", guide: [GX("Écris l'opposé avec des parenthèses :", "-(" + e.replace(/ /g, "") + ")", M("-(" + e + ")") + "."), GX("Change le signe de chaque terme :", res.replace(/ /g, ""), M(res) + ".", "reduced")],
            traps: [TX((mono(-a, "x^2", true) + mono(b, "x") + sgn(c)).replace(/ /g, ""), "Tous les termes changent de signe, pas seulement le premier."), TX((mono(-a, "x^2", true) + mono(-b, "x") + sgn(c)).replace(/ /g, ""), "N'oublie pas le terme constant.")] }); },
    ],
    3: [
      () => { const a = R.int(2, 9), b = R.int(2, 9), c = pk([
          ["la somme du produit de " + a + " par x et du carré de x", "le produit de " + a + " par x", a + "x", a + "x+x^2", a + "x^2", a + "x + x^2"],
          ["le produit de la somme de x et de " + a + " par la différence de x et de " + b, "la somme de x et de " + a, "x+" + a, "(x+" + a + ")*(x-" + b + ")", "x+" + a + "*(x-" + b + ")", "(x + " + a + ")(x - " + b + ")"],
          ["le carré de la somme de x et de " + a, "la somme de x et de " + a, "x+" + a, "(x+" + a + ")^2", "x^2+" + a * a, "(x + " + a + ")^2"],
          ["la différence entre le triple de x et le carré de la somme de x et de " + a, "le carré de la somme de x et de " + a, "(x+" + a + ")^2", "3x-(x+" + a + ")^2", "3x-x^2+" + a * a, "3x - (x + " + a + ")^2"],
          ["la somme de " + a + " et du produit de " + b + " par x", "le produit de " + b + " par x", b + "x", a + "+" + b + "x", (a + b) + "x", a + " + " + b + "x"]]);
        const ph = c[0].replace(/ x( |$)/g, " \\(x\\)$1"), sub = c[1].replace(/ x( |$)/g, " \\(x\\)$1");
        return Qx("Écris l'expression : « " + ph + " ».", c[3], M(c[5]) + ". Le début de la phrase donne le dernier calcul.",
          { ctx: "phrase", guide: [GX("Écris d'abord « " + sub + " ».", c[2], M(c[2].replace("*", "")) + "."), GX("Puis l'expression complète :", c[3], M(c[5]) + ".")], traps: [TX(c[4], "Le début de la phrase dit quel calcul est fait en dernier : respecte les parenthèses.")] }); },
      () => { const a = R.nz(-9, 9), b = R.int(2, 6), c = R.nz(-9, 9), d = R.int(2, 6), e = R.nz(-9, 9), k = R.int(2, 9), two = R.rand() < 0.5, f = "x" + sgn(-a);
        const E = two ? "(" + f + ")(" + b + "x" + sgn(c) + ") + (" + f + ")(" + d + "x" + sgn(e) + ")" : k + "(" + f + ") - (" + f + ")^2";
        return Qx("Dans " + M("E = " + E) + ", quel est le facteur commun aux deux termes ?", f.replace(/ /g, ""), "Les deux termes contiennent le facteur " + M("(" + f + ")") + " : c'est lui qu'on met en facteur pour factoriser " + M("E") + ".",
          { ctx: two ? "commun2" : "commun-carre", guide: [G("Combien de termes compte E ?", 2, "Deux termes, séparés par le signe central."), GX("Facteur présent dans les deux termes :", f.replace(/ /g, ""), M(f) + ".")],
            traps: [TX(two ? b + "x" + sgn(c).replace(/ /g, "") : String(k), "Ce facteur n'apparaît que dans un des deux termes."), TX(two ? "x" : "(" + f.replace(/ /g, "") + ")^2", two ? "Le facteur commun est toute la parenthèse." : M("(x " + (a < 0 ? "+" : "-") + " \\ldots)^2 = (\\ldots)(\\ldots)") + " : le facteur commun est la parenthèse, une seule fois.")] }); },
      () => { const k = R.int(2, 9), a = R.nz(-9, 9), m = R.int(2, 5), t = pk([-3, -2, 2, 3, 4]), u1 = k * (t + a), u2 = m * t * t, v = u1 - u2;
        if (t + a === 0) return null;
        return Qv("On considère " + M("E = " + k + "(x" + sgn(a) + ") - " + m + "x^2") + ". Calcule chacun des deux termes pour " + M("x = " + t) + ", puis " + M("E") + ".", v,
          "Premier terme : " + M(k + " \\times (" + t + sgn(a) + ") = " + k + " \\times " + P(t + a) + " = " + u1) + ". Second : " + M(m + " \\times " + P(t) + "^2 = " + u2) + ". " + M("E = " + u1 + " - " + P(u2) + " = " + v) + ".",
          { ctx: "valeur", guide: [G("Premier terme pour " + M("x = " + t) + " ?", u1, M(k + " \\times " + P(t + a) + " = " + u1) + "."), G("Second terme (sans son signe) ?", u2, M(m + " \\times " + P(t) + "^2 = " + m + " \\times " + t * t + " = " + u2) + "."), G("Valeur de E ?", v, M(u1 + " - " + P(u2) + " = " + v) + ".")],
            traps: [TR(k * t + a - u2, "Le facteur " + k + " multiplie toute la parenthèse."), TR(u1 - (m * t) ** 2, "Seul \\(x\\) est au carré : " + M(m + " \\times " + P(t) + "^2") + ", pas " + M("(" + m + " \\times " + P(t) + ")^2") + "."), TR(u1 + u2, "Un carré est positif, mais on le soustrait.")] }); },
    ],
  };

  // ===================== motifs : suites de motifs évolutifs =====================
  const PAT = [
    { nm: "carreaux", k: "L", f: (n) => { const c = []; for (let j = 0; j <= n; j++) c.push([0, j]); for (let i = 1; i <= n; i++) c.push([i, n]); return c; }, a: 2, b: 1 },
    { nm: "carreaux", k: "croix", f: (n) => { const c = [[n, n]]; for (let k = 1; k <= n; k++) c.push([n - k, n], [n + k, n], [n, n - k], [n, n + k]); return c; }, a: 4, b: 1 },
    { nm: "carreaux", k: "T", f: (n) => { const c = []; for (let i = 0; i <= 2 * n; i++) c.push([i, 0]); for (let j = 1; j <= n; j++) c.push([n, j]); return c; }, a: 3, b: 1 },
    { nm: "carreaux", k: "cadre", f: (n) => { const c = [], s0 = n + 2; for (let i = 0; i < s0; i++) for (let j = 0; j < s0; j++) if (i === 0 || j === 0 || i === s0 - 1 || j === s0 - 1) c.push([i, j]); return c; }, a: 4, b: 4 },
    { nm: "carreaux", k: "pont", f: (n) => { const c = [[0, 0], [1, 0], [2, 0]]; for (let j = 1; j <= n; j++) c.push([0, j], [2, j]); return c; }, a: 2, b: 3 },
    { nm: "allumettes", k: "carrés", st: "sq", a: 3, b: 1 },
    { nm: "allumettes", k: "triangles", st: "tri", a: 2, b: 1 },
  ];
  const QPAT = [
    { k: "carré", f: (n) => { const c = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c.push([i, j]); return c; }, v: (n) => n * n, s: (n) => "À l'étape " + n + ", le carré a " + n + " carreaux de côté : " + M(n + " \\times " + n + " = " + n * n) + " carreaux.", g: (n) => [G("À l'étape " + n + ", combien de carreaux par côté ?", n, M(n) + "."), G("Nombre de carreaux ?", n * n, M(n + " \\times " + n + " = " + n * n) + ".")] },
    { k: "rectangle", f: (n) => { const c = []; for (let i = 0; i <= n; i++) for (let j = 0; j < n; j++) c.push([i, j]); return c; }, v: (n) => n * (n + 1), s: (n) => "À l'étape " + n + ", le rectangle a " + n + " lignes de " + (n + 1) + " carreaux : " + M(n + " \\times " + (n + 1) + " = " + n * (n + 1)) + " carreaux.", g: (n) => [G("Nombre de lignes à l'étape " + n + " ?", n, M(n) + "."), G("Nombre de carreaux par ligne ?", n + 1, M(n + 1) + "."), G("Nombre de carreaux ?", n * (n + 1), M(n + " \\times " + (n + 1) + " = " + n * (n + 1)) + ".")] },
    { k: "escalier", f: (n) => { const c = []; for (let j = 0; j < n; j++) for (let i = 0; i <= j; i++) c.push([i, j]); return c; }, v: (n) => (n * (n + 1)) / 2, s: (n) => "À l'étape " + n + ", l'escalier a des marches de 1, 2, …, " + n + " carreaux : " + M("1 + 2 + \\dots + " + n + " = " + (n * (n + 1)) / 2) + " carreaux.", g: (n) => [G("Combien de carreaux sur la dernière marche (en bas) à l'étape " + n + " ?", n, M(n) + "."), G("Total " + M("1 + 2 + \\dots + " + n) + " ?", (n * (n + 1)) / 2, M("1 + 2 + \\dots + " + n + " = " + (n * (n + 1)) / 2) + ".")] },
  ];
  const patFig = (P0, steps = [1, 2, 3]) => {
    let g = "", x = 6;
    const parts = steps.map((n) => {
      if (P0.st) { const w = P0.st === "sq" ? n : (n + 1) / 2; return { n, w: w + 0.4, h: 1 }; }
      const c = P0.f(n), w = Math.max(...c.map((p) => p[0])) + 1, h = Math.max(...c.map((p) => p[1])) + 1; return { n, c, w, h };
    });
    const totW = parts.reduce((t, p) => t + p.w, 0), sz = Math.min(22, Math.floor((318 - 14 * steps.length) / totW)), H = Math.max(...parts.map((p) => p.h)) * sz;
    /* 30.11 (lot figures 2 : « Étape 1 » coupé au bord gauche, plus large que son motif d'un carreau) : chaque étape occupe au
       moins la largeur de son étiquette, motif centré dessous ; le cadre s'élargit si besoin. */
    parts.forEach((p) => { const lw = 7.6 * ("Étape " + p.n).length + 4; p.pad = Math.max(0, lw - p.w * sz); });
    for (const p of parts) {
      x += p.pad / 2;
      const y0 = 8 + H - p.h * sz;
      if (P0.st === "sq") { const L = (x1, y1, x2, y2) => (g += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="f-accent" stroke-width="3" stroke-linecap="round"/>');
        for (let k = 0; k < p.n; k++) { L(x + k * sz, y0, x + (k + 1) * sz, y0); L(x + k * sz, y0 + sz, x + (k + 1) * sz, y0 + sz); L(x + k * sz, y0, x + k * sz, y0 + sz); } L(x + p.n * sz, y0, x + p.n * sz, y0 + sz); }
      else if (P0.st === "tri") { const V = []; for (let k = 0; k < p.n + 2; k++) V.push([x + (k * sz) / 2, k % 2 ? y0 : y0 + sz]);
        const L = (a, b) => (g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="f-accent" stroke-width="3" stroke-linecap="round"/>');
        for (let k = 0; k + 1 < V.length; k++) L(V[k], V[k + 1]); for (let k = 0; k + 2 < V.length; k++) L(V[k], V[k + 2]); }
      else p.c.forEach(([i, j]) => (g += '<rect x="' + (x + i * sz) + '" y="' + (y0 + j * sz) + '" width="' + sz + '" height="' + sz + '" class="f-fill2"/>'));
      g += '<text x="' + (x + (p.w * sz) / 2) + '" y="' + (H + 28) + '" class="f-txt" font-size="13" text-anchor="middle">Étape ' + p.n + "</text>";
      x += p.w * sz + 14 + p.pad / 2;
    }
    return '<svg class="fig" viewBox="0 0 ' + Math.max(330, Math.ceil(x - 8)) + " " + (H + 36) + '" role="img" aria-label="motif aux étapes ' + steps.join(", ") + '">' + g + "</svg>";
  };
  const cnt = (P0, n) => P0.a * n + P0.b;
  const intro = (P0) => "Voici les trois premières étapes d'un motif " + de(P0.nm) + ". ";
  const de = (w) => (/^[aeiouéè]/.test(w) ? "d'" : "de ") + w;
  const MO = {
    1: [
      () => { const P0 = pk(PAT), n = 4, v = cnt(P0, n);
        return Qv(intro(P0) + "Combien " + de(P0.nm) + " faut-il pour l'étape " + n + " ?", v, "À chaque étape on ajoute " + P0.a + " " + P0.nm + " : étape 3 → " + cnt(P0, 3) + ", étape 4 → " + M(cnt(P0, 3) + " + " + P0.a + " = " + v) + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Combien " + de(P0.nm) + " ajoute-t-on d'une étape à la suivante ?", P0.a, M(cnt(P0, 2) + " - " + cnt(P0, 1) + " = " + P0.a) + "."), G("Nombre à l'étape 3 ?", cnt(P0, 3), M(cnt(P0, 3)) + "."), G("Nombre à l'étape 4 ?", v, M(cnt(P0, 3) + " + " + P0.a + " = " + v) + ".")],
            traps: [TR(cnt(P0, 3), "C'est l'étape 3 ; on demande la suivante."), TR(P0.a * n, "Attention à ce qui ne change pas : l'étape 1 compte " + cnt(P0, 1) + ", pas " + P0.a + "."), TR(cnt(P0, 1) * n, "Le motif ne double pas : on ajoute " + P0.a + " à chaque étape.")] }); },
      () => { const P0 = pk(PAT), v = P0.a;
        return Qv(intro(P0) + "Combien " + de(P0.nm) + " ajoute-t-on d'une étape à la suivante ?", v, "Étape 1 : " + cnt(P0, 1) + ", étape 2 : " + cnt(P0, 2) + ", étape 3 : " + cnt(P0, 3) + ". On ajoute " + v + " à chaque fois.",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Nombre à l'étape 1 ?", cnt(P0, 1), M(cnt(P0, 1)) + "."), G("Nombre à l'étape 2 ?", cnt(P0, 2), M(cnt(P0, 2)) + "."), G("Différence ?", v, M(cnt(P0, 2) + " - " + cnt(P0, 1) + " = " + v) + ".")],
            traps: [TR(cnt(P0, 2), "On demande ce qu'on ajoute, pas le total de l'étape 2."), TR(cnt(P0, 1), "Compare deux étapes qui se suivent.")] }); },
      () => { const P0 = pk(PAT), v = cnt(P0, 1) + cnt(P0, 2) + cnt(P0, 3);
        return Qv(intro(P0) + "Combien " + de(P0.nm) + " faut-il en tout pour construire les trois étapes dessinées ?", v, M(cnt(P0, 1) + " + " + cnt(P0, 2) + " + " + cnt(P0, 3) + " = " + v) + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Étape 1 ?", cnt(P0, 1), M(cnt(P0, 1)) + "."), G("Étape 2 ?", cnt(P0, 2), M(cnt(P0, 2)) + "."), G("Étape 3 ?", cnt(P0, 3), M(cnt(P0, 3)) + "."), G("Total ?", v, M(v) + ".")],
            traps: [TR(cnt(P0, 3), "On demande le total des trois étapes."), TR(3 * cnt(P0, 1), "Les étapes n'ont pas toutes le même nombre de " + P0.nm + ".")] }); },
    ],
    2: [
      /* 12.12 (commentaire motifs-2-fnby0x, Tle FR : « ou 1 + 10 × 4 ; mettre étape 100 pour éviter qu'un élève dessine ? ») : étape
         lointaine (30, 50 ou 100 : on ne la dessine pas), et l'autre lecture du motif (ce qui ne change pas + n ajouts) dans le corrigé. */
      () => { const P0 = pk(PAT), n = pk([30, 50, 100]), v = cnt(P0, n);
        return Qv(intro(P0) + "Combien " + de(P0.nm) + " faut-il pour l'étape " + n + " ?", v, "L'étape 1 compte " + cnt(P0, 1) + " ; on ajoute " + P0.a + " à chaque étape, " + (n - 1) + " fois : " + M(cnt(P0, 1) + " + " + (n - 1) + " \\times " + P0.a + " = " + v) + ". Autre façon : " + P0.b + " " + (P0.b === 1 ? P0.nm.replace(/x$|s$/, "") : P0.nm) + " qui ne " + (P0.b === 1 ? "change" : "changent") + " pas, plus " + n + " fois " + P0.a + " : " + M(P0.b + " + " + n + " \\times " + P0.a + " = " + v) + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Ajout à chaque étape ?", P0.a, M(P0.a) + "."), G("Nombre à l'étape 1 ?", cnt(P0, 1), M(cnt(P0, 1)) + "."), G("Étape " + n + " : étape 1 + " + (n - 1) + " ajouts ?", v, M(cnt(P0, 1) + " + " + (n - 1) + " \\times " + P0.a + " = " + v) + ".")],
            traps: [TR(cnt(P0, 1) * n, "Le motif n'est pas proportionnel : on n'a pas " + n + " fois l'étape 1."), TR(P0.a * n, P0.b === 1 ? "Il manque " + (P0.nm === "allumettes" ? "l'allumette" : "le carreau") + " de départ." : "Il manque les " + P0.b + " " + P0.nm + " de départ."), TR(cnt(P0, 1) + n * P0.a, "De l'étape 1 à l'étape " + n + ", il y a " + (n - 1) + " ajouts.")] }); },
      () => { const P0 = pk(PAT), k = R.int(8, 25), Nn = cnt(P0, k);
        return Qv(intro(P0) + "Quelle étape utilise exactement " + M(Nn) + " " + P0.nm + " ?", k, M(Nn + " - " + cnt(P0, 1) + " = " + (Nn - cnt(P0, 1))) + ", et " + M((Nn - cnt(P0, 1)) + " \\div " + P0.a + " = " + (k - 1)) + " ajouts après l'étape 1 : c'est l'étape " + k + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Nombre à l'étape 1 ?", cnt(P0, 1), M(cnt(P0, 1)) + "."), G("Combien d'ajouts de " + P0.a + " après l'étape 1 ?", k - 1, M("(" + Nn + " - " + cnt(P0, 1) + ") \\div " + P0.a + " = " + (k - 1)) + "."), G("Numéro de l'étape ?", k, M((k - 1) + " + 1 = " + k) + ".")],
            traps: [TR(Nn / P0.a, "Retire d'abord ce qui ne change pas (" + P0.b + ")."), TR(k - 1, "Après " + (k - 1) + " ajouts depuis l'étape 1, on est à l'étape " + k + ".")] }); },
      () => { const P0 = pk(PAT), k = R.int(6, 20), X = cnt(P0, k) + R.int(1, P0.a - 1 || 1); if (P0.a === 1 || X >= cnt(P0, k + 1)) return null;
        return Qv(intro(P0) + who() + " dispose de " + M(X) + " " + P0.nm + ". Quelle est la plus grande étape du motif qu'on peut construire (une seule figure) ?", k, "L'étape " + k + " utilise " + cnt(P0, k) + " " + P0.nm + ", l'étape " + (k + 1) + " en utiliserait " + cnt(P0, k + 1) + " : trop. Réponse : étape " + k + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [G("Nombre à l'étape 1 ?", cnt(P0, 1), M(cnt(P0, 1)) + "."), G("Combien d'ajouts complets de " + P0.a + " possibles avec le reste ?", k - 1, M("(" + X + " - " + cnt(P0, 1) + ") \\div " + P0.a) + " → " + (k - 1) + " ajouts complets."), G("Plus grande étape ?", k, M(k) + ".")],
            traps: [TR(k + 1, "L'étape " + (k + 1) + " demande " + cnt(P0, k + 1) + " " + P0.nm + " : il n'y en a pas assez."), TR(Math.floor(X / P0.a), "Retire d'abord ce qui ne change pas (" + P0.b + ").")] }); },
    ],
    3: [
      () => { const P0 = pk(PAT), e = P0.a + "n+" + P0.b;
        return Qx(intro(P0) + "Écris le nombre " + de(P0.nm) + " à l'étape " + M("n") + " en fonction de " + M("n") + ".", e, "On ajoute " + P0.a + " à chaque étape, et l'étape 1 compte " + cnt(P0, 1) + " = " + P0.a + " + " + P0.b + " : " + M(P0.a + "n + " + P0.b) + ".",
          { ctx: P0.k, form: "reduced", fig: patFig(P0), guide: [G("Ajout à chaque étape (coefficient de n) ?", P0.a, M(P0.a) + "."), G("Étape 1 moins l'ajout (ce qui ne change pas) ?", P0.b, M(cnt(P0, 1) + " - " + P0.a + " = " + P0.b) + "."), GX("Formule :", e, M(P0.a + "n + " + P0.b) + ".", "reduced")],
            traps: [TX(cnt(P0, 1) + "n", "Vérifie avec l'étape 2 : " + cnt(P0, 1) + " × 2 ne donne pas " + cnt(P0, 2) + "."), TX(P0.a + "n+" + cnt(P0, 1), "Vérifie avec l'étape 1 : on doit trouver " + cnt(P0, 1) + "."), TX(P0.a + "n", P0.b === 1 ? "Il manque " + (P0.nm === "allumettes" ? "l'allumette" : "le carreau") + " qui ne change pas." : "Il manque les " + P0.b + " " + P0.nm + " qui ne changent pas.")] }); },
      () => { const P0 = pk(PAT), n = pk([50, 100, 200]), v = cnt(P0, n);
        return Qv(intro(P0) + "Combien " + de(P0.nm) + " faudrait-il pour l'étape " + n + " ?", v, "À l'étape " + M("n") + " : " + M(P0.a + "n + " + P0.b) + " ; pour " + M("n = " + n) + " : " + M(P0.a + " \\times " + n + " + " + P0.b + " = " + v) + ".",
          { ctx: P0.k, fig: patFig(P0), guide: [{ ask: "Formule à l'étape " + M("n") + " ?", spec: { kind: "expr", expr: P0.a + "n+" + P0.b }, sol: M(P0.a + "n + " + P0.b) + "." }, G("Étape " + n + " ?", v, M(P0.a + " \\times " + n + " + " + P0.b + " = " + v) + ".")],
            traps: [TR(cnt(P0, 1) * n, "Le motif n'est pas proportionnel."), TR(P0.a * n, "Ajoute les " + P0.b + " " + P0.nm + " qui ne changent pas.")] }); },
      () => { const Q0 = pk(QPAT), n = R.int(6, 10), v = Q0.v(n), lin = Q0.v(3) + (n - 3) * (Q0.v(3) - Q0.v(2));
        return Qv("Voici les trois premières étapes d'un motif de carreaux en " + Q0.k + ". Combien de carreaux à l'étape " + n + " ?", v, "Ce motif ne grandit pas de façon régulière : on décrit sa forme. " + Q0.s(n) /* 07.12 (testeur collège FR, 3e ronde, n° 4 : « à l'étape 6. 6. 6 × 6 = 36. ») */,
          { ctx: "q" + Q0.k, fig: patFig(Q0, [1, 2, 3]), guide: Q0.g(n), traps: [TR(lin, "L'ajout n'est pas le même à chaque étape : décris plutôt la forme de l'étape " + n + "."), TR(Q0.v(3) * n / 3, "Le motif n'est pas proportionnel.")] }); },
    ],
  };

  // ===================== automat : automatismes de calcul mental =====================
  const SC = "Sans calculatrice : ";
  const AU = {
    1: [
      () => { const a = R.int(3, 9), b = R.int(6, 9), v = a * b;
        return Qv(SC + "calcule " + M(a + " \\times " + b) + ".", v, M(a + " \\times " + b + " = " + v) + ".", { ctx: "table", guide: [G(M(a + " \\times " + (b - 1)) + " = ?", a * (b - 1), M(a * (b - 1)) + "."), G("Ajoute " + a + " : " + M(a + " \\times " + b) + " = ?", v, M(a * (b - 1) + " + " + a + " = " + v) + ".")], traps: [TR(v - a, "C'est " + a + " × " + (b - 1) + "."), TR(v + a, "C'est " + a + " × " + (b + 1) + "."), TR(a + b, "On multiplie.")] }); },
      () => { const a = R.int(3, 9), b = R.int(3, 9), n = a * b;
        return Qv(SC + "complète " + M(a + " \\times \\ldots = " + n) + ".", b, M(a + " \\times " + b + " = " + n) + ", donc il manque " + M(b) + " (c'est " + M(n + " \\div " + a) + ").", { ctx: "trou", guide: [G("Il manque " + M(n + " \\div " + a) + " = ?", b, M(b) + ".")], traps: [TR(n - a, "On cherche un facteur : on divise " + n + " par " + a + "."), TR(n * a, "On divise, on ne multiplie pas.")] }); },
      () => { const big = pk([100, 1000]), a = big === 100 ? R.int(12, 88) : R.int(120, 880); if (a % 10 === 0) return null; const v = big - a;
        return Qv(SC + "combien faut-il ajouter à " + M(N(a)) + " pour obtenir " + M(N(big)) + " ?", v, M(N(a) + " + " + N(v) + " = " + N(big)) + ".", { ctx: "complement", guide: [G("Jusqu'à la dizaine suivante : combien ajouter à " + M(N(a)) + " ?", 10 - (a % 10), M(N(a) + " + " + (10 - (a % 10)) + " = " + N(a + 10 - (a % 10))) + "."), G("Puis jusqu'à " + M(N(big)) + " ? Total ajouté :", v, M(N(v)) + ".")], traps: [TR(v + 10, "Attention à la retenue : calcule " + M(N(a) + " + " + N(v + 10)) + ", ça ne fait pas " + M(N(big)) + "." /* 07.12 nuit (testeur collège FR) : TeX brut « 1\\,000 », et le message donnait la réponse */), TR(big - a - 10 < 0 ? v + 1 : v - 10, "Vérifie par une addition.")] }); },
      () => { const a = R.int(3, 9), b = R.int(4, 12), n = a * b;
        return Qv(SC + "calcule " + M(n + " \\div " + a) + ".", b, M(a + " \\times " + b + " = " + n) + ", donc " + M(n + " \\div " + a + " = " + b) + ".", { ctx: "division", guide: [G("Dans la table de " + a + ", quel nombre multiplié par " + a + " donne " + n + " ?", b, M(a + " \\times " + b + " = " + n) + ".")], traps: [TR(n - a, "Diviser, ce n'est pas soustraire."), TR(b + 1, "Vérifie : " + a + " × " + (b + 1) + " = " + a * (b + 1) + ".")] }); },
    ],
    2: [
      () => { const [n0, d] = pk([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [7, 20], [3, 20], [9, 25], [1, 20]]), k = d === 8 ? 125 : 100 / d, v = n0 / d;
        const x = { q: SC + "écris " + M("\\frac{" + n0 + "}{" + d + "}") + " sous forme décimale.", spec: { kind: "value", value: r6(v), plain: true }, ctx: "fracdec",
          sol: M("\\frac{" + n0 + "}{" + d + "} = \\frac{" + n0 * k + "}{" + d * k + "} = " + N(v)) + ".",
          guide: [G("Écris la fraction avec le dénominateur " + d * k + " : numérateur ?", n0 * k, M("\\frac{" + n0 + " \\times " + k + "}{" + d + " \\times " + k + "} = \\frac{" + n0 * k + "}{" + d * k + "}") + "."), G("Écriture décimale ?", v, M(N(v)) + ".")],
          traps: keep(r6(v), [TR(d / n0, "C'est l'inverse : on divise " + n0 + " par " + d + "."), TR(+("0." + n0 + d), "Ce n'est pas « 0, numérateur dénominateur » : divise " + n0 + " par " + d + "."), TR(n0 / 10, "Le dénominateur est " + d + ", pas 10.")]) };
        return x; },
      () => { const p0 = pk([10, 20, 25, 50, 75, 5, 15, 30]), c = p0 % 25 === 0 ? R.int(2, 30) * 4 : R.int(2, 40) * 20, v = (p0 * c) / 100, base = p0 % 25 === 0 ? c / 4 : c / 10;
        return Qv(SC + "calcule " + M(p0 + "\\,\\%") + " de " + M(N(c)) + ".", v, /* 14.12 (lecteur critique France 6e ch2, « 25 % = 1 fois plus ») : p % = k × 25 % (ou k × 10 %), et rien de plus quand k = 1 */
          (p0 % 25 === 0 ? M("25\\,\\%") + " de " + N(c) + " = " + M(N(c) + " \\div 4 = " + N(base)) : M("10\\,\\%") + " de " + N(c) + " = " + M(N(c) + " \\div 10 = " + N(base))) + (p0 === 25 || p0 === 10 ? "." : " ; " + M(p0 + "\\,\\% = " + (p0 % 25 === 0 ? p0 / 25 + " \\times 25\\,\\%" : N(p0 / 10) + " \\times 10\\,\\%")) + ", donc " + M(p0 + "\\,\\%") + " de " + N(c) + " = " + M((p0 % 25 === 0 ? p0 / 25 : N(p0 / 10)) + " \\times " + N(base) + " = " + N(v)) + "."),
          { ctx: "pourcent", guide: [G(p0 % 25 === 0 ? "25 % de " + N(c).replace("\\,", " ") + " (le quart) ?" : "10 % de " + N(c).replace("\\,", " ") + " (le dixième) ?", base, M(N(base)) + ".")].concat(p0 === 25 || p0 === 10 ? [] : [G(p0 + " % de " + N(c).replace("\\,", " ") + " ?", v, M(N(v)) + ".")]),
            traps: [TR(c - p0, "Un pourcentage n'est pas une soustraction."), TR(c * p0 / 10, p0 + " % = " + p0 + " ÷ 100 : divise par 100, pas par 10.")] }); },
      () => { const f = pk([[0.5, 2, "diviser par 2"], [0.25, 4, "diviser par 4"], [0.1, 10, "diviser par 10"]]), a = f[1] === 10 ? R.int(12, 99) : R.int(6, 60) * f[1], v = a * f[0];
        return Qv(SC + "calcule " + M(a + " \\times " + N(f[0])) + ".", v, "Multiplier par " + M(N(f[0])) + ", c'est " + f[2] + " : " + M(a + " \\div " + f[1] + " = " + N(v)) + ".",
          { ctx: "fois" + f[1], guide: [G("Multiplier par " + N(f[0]).replace("{,}", ",") + ", c'est diviser par ?", f[1], M(N(f[0]) + " = \\frac{1}{" + f[1] + "}") + "."), G("Résultat ?", v, M(a + " \\div " + f[1] + " = " + N(v)) + ".")],
            traps: [TR(a * f[1], "Multiplier par un nombre plus petit que 1 rend le résultat plus petit."), TR(a + f[0], "C'est une multiplication.")] }); },
      () => { const d = pk([3, 6, 7, 9, 11]), n0 = R.int(2, d - 1); if (gcd(n0, d) !== 1) return null; const v = n0 / d; // dénominateurs non décimaux
        return Qv("Quel nombre, multiplié par " + M(d) + ", donne " + M(n0) + " ? (écris-le en fraction)", v, "C'est le quotient de " + n0 + " par " + d + " : " + M("\\frac{" + n0 + "}{" + d + "}") + ", car " + M(d + " \\times \\frac{" + n0 + "}{" + d + "} = " + n0) + ".",
          { ctx: "quotient", guide: [G("Le nombre cherché est le quotient " + M(n0 + " \\div " + d) + ", écrit en fraction :", v, M("\\frac{" + n0 + "}{" + d + "}") + ".")], traps: [TR(d / n0, "C'est l'inverse : le numérateur est " + n0 + "."), TR(n0 * d, "On cherche un facteur : on divise."), TR(n0 - d, "On cherche un facteur, pas une différence.")] }); },
    ],
    3: [
      () => { const [n0, d] = pk([[3, 20], [7, 25], [9, 50], [3, 4], [11, 20], [2, 5], [13, 50], [17, 25]]), k = 100 / d, v = n0 * k;
        return Qv(SC + "écris " + M("\\frac{" + n0 + "}{" + d + "}") + " en pourcentage.", v, M("\\frac{" + n0 + "}{" + d + "} = \\frac{" + v + "}{100} = " + v + "\\,\\%") + ".",
          { ctx: "fracpct", guide: [G("Par quel nombre multiplier " + d + " pour obtenir 100 ?", k, M(d + " \\times " + k + " = 100") + "."), G("Pourcentage ?", v, M(n0 + " \\times " + k + " = " + v) + " : " + M(v + "\\,\\%") + ".")], traps: [TR(n0 * d, "On amplifie la fraction pour obtenir le dénominateur 100."), TR(r6(n0 / d), "C'est l'écriture décimale ; en pourcentage, on multiplie par 100.")] }); },
      () => { const c = pk([[25, 4], [50, 2], [125, 8]]), m = R.int(3, 12) * c[1] + (c[0] === 125 ? 0 : 0), v = c[0] * m;
        if (m % 10 === 0) return null;
        return Qv(SC + "calcule " + M(c[0] + " \\times " + m) + " astucieusement.", v, M(c[0] + " \\times " + m + " = " + c[0] + " \\times " + c[1] + " \\times " + m / c[1] + " = " + c[0] * c[1] + " \\times " + m / c[1] + " = " + N(v)) + ".",
          { ctx: "astuce", guide: [G(M(c[0] + " \\times " + c[1]) + " = ?", c[0] * c[1], M(c[0] * c[1]) + "."), G(M(m + " \\div " + c[1]) + " = ?", m / c[1], M(m / c[1]) + "."), G("Résultat ?", v, M(c[0] * c[1] + " \\times " + m / c[1] + " = " + N(v)) + ".")],
            traps: [TR(v / 10, "Ordre de grandeur : " + m + " fois " + c[0] + ", c'est bien plus que " + M(N(v / 10)) + "."), TR(c[0] * c[1] + m / c[1], "Tu as additionné " + c[0] * c[1] + " et " + m / c[1] + " : il faut les multiplier.")] }); }, /* 07.12 nuit (testeur collège FR, automat-2-lgd) : le piège donnait le résultat exact */
      () => { const t = pk(["pres100", "pres10"]);
        if (t === "pres100") { const sg2 = pk([1, -1]), k = R.int(2, 4), b = R.int(3, 9), a = 100 + sg2 * k, v = a * b;
          return Qv(SC + "calcule " + M(a + " \\times " + b) + ".", v, M(a + " \\times " + b + " = 100 \\times " + b + (sg2 > 0 ? " + " : " - ") + k + " \\times " + b + " = " + 100 * b + (sg2 > 0 ? " + " : " - ") + k * b + " = " + v) + ".",
            { ctx: "distrib100", guide: [G(M("100 \\times " + b) + " = ?", 100 * b, M(100 * b) + "."), G(M(k + " \\times " + b) + " = ?", k * b, M(k * b) + "."), G("Résultat ?", v, M(100 * b + (sg2 > 0 ? " + " : " - ") + k * b + " = " + v) + ".")], traps: [TR(100 * b + sg2 * k, "Le " + k + " est aussi multiplié par " + b + "."), TR(100 * b - sg2 * k * b, "Vérifie le signe : " + a + " est " + (sg2 > 0 ? "plus grand" : "plus petit") + " que 100.")] }); }
        const m = pk([20, 30, 40, 50]), k = R.int(1, 2), a = m + k, b = m - k, v = a * b;
        return Qv(SC + "calcule " + M(a + " \\times " + b) + ".", v, M(a + " \\times " + b + " = (" + m + " + " + k + ")(" + m + " - " + k + ") = " + m * m + " - " + k * k + " = " + v) + ".",
          { ctx: "difcarres", guide: [G(M(m + "^2") + " = ?", m * m, M(m * m) + "."), G(M(k + "^2") + " = ?", k * k, M(k * k) + "."), G("Résultat ?", v, M(m * m + " - " + k * k + " = " + v) + ".")], traps: [TR(m * m, "Il faut retirer " + k * k + " : (" + m + " + " + k + ")(" + m + " − " + k + ") = " + m + "² − " + k + "²."), TR(m * m + k * k, "On soustrait " + k + "².")] }); },
      () => { const p0 = pk([10, 20, 25, 50, 5]), up = R.rand() < 0.5, c = p0 === 25 ? R.int(2, 30) * 4 : R.int(2, 40) * 20, d = (p0 * c) / 100, v = up ? c + d : c - d;
        return Qv(SC + "un article à " + M(N(c)) + " € " + (up ? "augmente" : "baisse") + " de " + M(p0 + "\\,\\%") + ". Quel est son nouveau prix (en €) ?", v, M(p0 + "\\,\\%") + " de " + N(c) + " = " + M(N(d)) + " € ; nouveau prix : " + M(N(c) + (up ? " + " : " - ") + N(d) + " = " + N(v)) + " €.",
          { ctx: up ? "hausse" : "baisse", guide: [G(p0 + " % de " + N(c).replace("\\,", " ") + " (€) ?", d, M(N(d)) + " €."), G("Nouveau prix (€) ?", v, M(N(c) + (up ? " + " : " - ") + N(d) + " = " + N(v)) + " €.")],
            traps: [TR(up ? c + p0 : c - p0, "On ajoute ou retire " + p0 + " % du prix, pas " + p0 + " €."), TR(d, "C'est le montant de la " + (up ? "hausse" : "baisse") + " ; on demande le nouveau prix.")] }); },
    ],
  };

  const ALL = { progcalc: PC, ratio: RAT, milieux: MI, structexpr: SE, motifs: MO, automat: AU };
  for (const [id, lv] of Object.entries(ALL)) {
    GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
    if (typeof VAR !== "undefined") VAR[id] = {};
  }
  PROB_EXTRA.progcalc = PCPROB;
  PROB_EXTRA.ratio = RATPROB;
  /* 15.12 (session principale ; sonde robustesse « aide inutile » automat-2-b : l'indice unique de la notion contenait la réponse de
     « 25 × 28 astucieusement » et parlait de décompositions pour les yohakus et les pyramides) : un indice par forme, sans nombre
     de réponse ; France seulement. */
  if (typeof indicesForme === "function") { const H = (L, h) => Object.fromEntries(L.map((c) => [c, h]));
    const yS = "Commence par une ligne ou une colonne où il ne manque qu'un nombre : c'est le total moins ce qui est déjà écrit.";
    const yP = "Commence par une ligne ou une colonne où il ne manque qu'un nombre : divise le produit par ce qui est déjà écrit (attention aux signes).";
    indicesForme("automat", Object.assign(
      { "astuce": "Regroupe les facteurs pour faire apparaître un nombre rond (dix, cent, mille), puis finis le calcul.",
        "astuce-5": "Multiplier par cinq, c'est multiplier par dix puis prendre la moitié.",
        "baisse": "Calcule d'abord la baisse (le pourcentage du prix), puis enlève-la du prix de départ.",
        "hausse": "Calcule d'abord la hausse (le pourcentage du prix), puis ajoute-la au prix de départ.",
        "difcarres": "Les deux facteurs sont de part et d'autre d'un même nombre rond : \\((a + b)(a - b) = a^2 - b^2\\).",
        "distrib100": "Décompose le facteur proche de cent : cent fois l'autre facteur, plus le petit écart fois l'autre facteur.",
        "division": "Cherche dans la table du diviseur le nombre qui donne le dividende.",
        "duree": "Une heure fait soixante minutes : prends cette fraction de soixante.",
        "fois2": "Ce facteur décimal vaut un demi : prends la moitié.",
        "fois4": "Ce facteur décimal vaut un quart : prends la moitié de la moitié.",
        "fracdec": "Amplifie la fraction pour avoir dix, cent ou mille au dénominateur, puis écris le nombre décimal.",
        "fracpct": "Amplifie la fraction pour avoir cent au dénominateur : le numérateur est le pourcentage.",
        "pourcent": "Pars d'un pourcentage simple (la moitié, le quart, le dixième) et combine-les.",
        "pyramide-mult": "Chaque brique est le produit des deux briques du dessous ; pour une brique cachée, divise celle du dessus par sa voisine.",
        "quotient": "Le nombre qui, multiplié par le second nombre, donne le premier, c'est la fraction « premier nombre sur second nombre »." },
      H(["complement", "complement-1"], "Compte ce qui manque : d'abord jusqu'au nombre rond suivant, puis le reste."),
      H(["fois10", "fois10b", "fois100b"], "Ce facteur vaut un dixième (ou un centième) : divise par dix (ou par cent), la virgule se décale vers la gauche."),
      H(["pyramide", "pyramide-trou"], "Chaque brique est la somme des deux briques du dessous ; pour une brique cachée, cherche ce qu'il faut ajouter à sa voisine."),
      H(["table", "trou"], "Récite la table du nombre donné ; pour un trou, cherche le facteur qui manque."),
      H(["yohaku-somme", "yohaku-decimaux", "yohaku-relatifs", "yohaku-fractions", "yohaku-expressions"], yS),
      H(["yohaku-produit", "yohaku-produit-relatifs"], yP)), { sys: "FR" }); }
  Object.assign(HINTS_EXTRA, {
    structexpr: "Le dernier calcul effectué donne la nature de l'expression : une addition ou une soustraction → somme (de termes), une multiplication → produit (de facteurs). L'opposé change le signe de chaque terme.",
    motifs: "Compte ce qu'on ajoute d'une étape à la suivante, et ce qui ne change pas. Étape n : (ajout) × n + (ce qui reste).",
    automat: "Cherche le calcul le plus simple : moitié, quart, dixième, nombre rond, puis finis le calcul.", /* 15.12 : sans exemple chiffré (« 102 × 7 = 700 + 14 » donnait la réponse de « 25 × 28 ») */
    ratio: "Ratio a ∶ b : on partage en a + b parts égales. Une part = total ÷ (a + b) ; la première personne reçoit a parts, la seconde b parts.",
    milieux: "Le segment qui joint les milieux de deux côtés est parallèle au troisième côté et mesure sa moitié. Une parallèle à un côté passant par un milieu coupe le troisième côté en son milieu.",
    progcalc: "Applique les étapes dans l'ordre, chacune au résultat de la précédente. Avec x : mets des parenthèses, puis développe. Pour remonter, défais les étapes de la dernière à la première.",
  });
  Object.assign(LESSONS_EXTRA, {
    structexpr: ["Somme ou produit ?", "La nature d'une expression est donnée par le dernier calcul qu'on effectue en respectant les priorités.",
      "Si le dernier calcul est une addition ou une soustraction, l'expression est une somme ; ses morceaux sont des termes. Si c'est une multiplication, c'est un produit ; ses morceaux sont des facteurs. L'opposé d'une expression change le signe de chacun de ses termes : \\(-(a + b - c) = -a - b + c\\).",
      ["\\(3x + 2\\) est une somme de deux termes ; \\(5(x + 4)\\) est un produit de deux facteurs, \\(5\\) et \\(x + 4\\).", "L'opposé de \\(2x - 7\\) est \\(-2x + 7\\)."],
      "\\(5(x + 4) - 3\\) est une somme (le dernier calcul est la soustraction), même s'il contient un produit."],
    motifs: ["Suites de motifs", "Un motif qui grandit toujours de la même quantité se décrit par une formule simple.",
      "On repère ce qu'on ajoute d'une étape à la suivante (l'ajout) et ce qui ne bouge pas. À l'étape \\(n\\), il y a \\(\\text{ajout} \\times n + \\text{reste}\\). On vérifie la formule sur l'étape 1 et l'étape 2. Si l'ajout change à chaque étape (carrés, escaliers), on décrit plutôt la forme de l'étape.",
      ["Carrés d'allumettes en ligne : 4, 7, 10… On ajoute 3, il reste 1 : étape \\(n\\) : \\(3n + 1\\) ; étape 10 : 31.", "Pour 61 allumettes : \\(3n + 1 = 61\\), donc \\(n = 20\\)."],
      "Le motif n'est pas proportionnel : l'étape 10 n'est pas 10 fois l'étape 1."],
    automat: ["Automatismes de calcul mental", "Quelques faits connus par cœur et quelques astuces suffisent pour calculer vite et sans calculatrice.",
      "Tables de multiplication ; \\(\\frac{1}{4} = 0{,}25\\), \\(\\frac{1}{5} = 0{,}2\\), \\(\\frac{1}{8} = 0{,}125\\) ; 10 % = le dixième, 25 % = le quart, 50 % = la moitié ; multiplier par 0,5, c'est diviser par 2 ; \\(25 \\times 4 = 100\\) et \\(125 \\times 8 = 1\\,000\\). Le nombre qui, multiplié par 7, donne 3 est \\(\\frac{3}{7}\\). Grille Yohaku : au bout de chaque ligne et en bas de chaque colonne, la somme (ou le produit) de ses cases ; on commence par une ligne ou une colonne où il ne manque qu'un nombre.",
      ["\\(25 \\times 36 = 25 \\times 4 \\times 9 = 900\\).", "\\(102 \\times 7 = 700 + 14 = 714\\) ; 15 % de 60 : 10 % = 6, 5 % = 3, donc 9."],
      "Multiplier par un nombre plus petit que 1 (comme 0,5) rend le résultat plus petit."],
    ratio: ["Ratios et partage proportionnel", "Partager selon le ratio \\(2\\,:\\,3\\), c'est faire 2 + 3 = 5 parts égales ; l'un en prend 2, l'autre 3.",
      "Pour partager une quantité selon \\(a\\,:\\,b\\) : on compte \\(a + b\\) parts, on calcule une part (quantité ÷ \\((a + b)\\)), puis on multiplie par \\(a\\) et par \\(b\\). Un ratio se simplifie comme une fraction : \\(12\\,:\\,18 = 2\\,:\\,3\\). Partager proportionnellement à des âges ou à des mises, c'est partager selon leur ratio.",
      ["Partager 120 € selon \\(2\\,:\\,3\\) : 5 parts de 24 €, soit 48 € et 72 €.", "Ratio garçons : filles = \\(2\\,:\\,3\\) : les filles représentent \\(\\frac{3}{5}\\) de la classe."],
      "Le ratio \\(2\\,:\\,3\\) ne veut pas dire « 2 sur 3 » : il y a 5 parts en tout, donc la première personne a \\(\\frac{2}{5}\\) du total."],
    milieux: ["Droite des milieux", "Dans un triangle, relier les milieux de deux côtés donne un segment parallèle au troisième côté, deux fois plus court.",
      "Si \\(I\\) et \\(J\\) sont les milieux de \\([AB]\\) et \\([AC]\\) : \\((IJ) \\parallel (BC)\\) et \\(IJ = \\frac{1}{2}\\,BC\\). Réciproquement, la parallèle à \\((BC)\\) passant par le milieu \\(I\\) de \\([AB]\\) coupe \\([AC]\\) en son milieu.",
      ["\\(BC = 9\\) cm, \\(I\\) et \\(J\\) milieux de \\([AB]\\) et \\([AC]\\) : \\(IJ = 4{,}5\\) cm.", "Triangle de périmètre 30 cm : le triangle formé par les trois milieux a un périmètre de 15 cm."],
      "Le segment des milieux est parallèle au côté qu'il ne touche pas, pas à un côté qui contient l'un des milieux."],
    progcalc: ["Programmes de calcul", "Un programme de calcul est une suite d'opérations faites l'une après l'autre sur un nombre choisi.",
      "Chaque étape s'applique au résultat de l'étape précédente. En partant de \\(x\\), on obtient une expression : on met des parenthèses, puis on développe et on réduit. Pour retrouver le nombre de départ, on remonte le programme avec les opérations inverses (de la dernière étape à la première), ou on résout une équation.",
      ["Ajouter 3, multiplier par 2, soustraire 5. Avec 4 : \\(4 + 3 = 7\\), \\(7 \\times 2 = 14\\), \\(14 - 5 = 9\\).", "Avec \\(x\\) : \\(2(x + 3) - 5 = 2x + 6 - 5 = 2x + 1\\). Pour obtenir 21 : \\(2x + 1 = 21\\), donc \\(x = 10\\)."],
      "« Ajouter 3 puis multiplier par 2 » donne \\(2(x + 3)\\), pas \\(x + 3 \\times 2\\) : on multiplie tout le résultat."],
  });
  if (typeof COMPS !== "undefined") Object.assign(COMPS, {
    structexpr: ["Reconnaître termes, coefficients et opposé", "Repérer termes et facteurs d'une expression", "Lire la structure : phrase, facteur commun, calcul"],
    motifs: ["Poursuivre un motif évolutif", "Trouver une étape lointaine ou un numéro d'étape", "Écrire la formule d'un motif"],
    automat: ["Tables, divisions et compléments", "Fractions, pourcentages, nombre quotient", "Astuces de calcul et évolutions"],
    ratio: ["Partager selon un ratio", "Utiliser une part connue, partage proportionnel", "Écart, fraction du total, mélange limité"],
    milieux: ["Calculer avec le segment des milieux", "Utiliser la parallèle passant par un milieu", "Combiner : équation, aires, parallélogramme"],
    progcalc: ["Appliquer un programme de calcul à un nombre", "Remonter un programme, l'écrire avec x", "Prouver un résultat avec le calcul littéral"],
  });
  // Notions françaises au catalogue (CH : null ; classe FR posée par applyFrCollege).
  for (const f of FR_NEW) if (GEN[f.id] && !NOTIONS.some((n) => n.id === f.id)) NOTIONS.push({ ...f, CH: null, MP: null, FR: null });
})();

// ======================= Fin : application des rattachements =======================
applyFrCollege();

// ---------- Jour J de 6e : intitulés COURTS (décision de l'enseignant du 05.12) ----------
/* 06.12 : la grille « Je sais… », le test rapide et le test complet de 6e affichent ces intitulés courts ; l'intitulé
   officiel (REF_FR, cycle 3 2025) s'affiche au toucher (qcm.js, jjLabel). Seuls les attendus rattachés à une notion dont l'officiel dépasse 48 signes ou se dit plus simplement ; en 6e seulement. */
globalThis.REF_FR_COURT = {
  "6e.NC.01": "La valeur d'un chiffre selon son rang", "6e.NC.02": "Unités, dizaines… dixièmes, centièmes, millièmes",
  "6e.NC.03": "Les grands nombres entiers", "6e.NC.05": "Ce qu'est un pourcentage",
  "6e.NC.06": "Virgule, fraction, nombre mixte, pourcentage", "6e.NC.07": "Placer un décimal sur une demi-droite graduée",
  "6e.NC.08": "Lire un décimal sur une demi-droite graduée", "6e.NC.09": "Comparer deux décimaux", "6e.NC.10": "Ranger des décimaux",
  "6e.NC.11": "Arrondir à l'unité, au dixième, au centième", "6e.NC.12": "Arrondir un nombre non décimal",
  "6e.NC.13": "Encadrer, intercaler un décimal", "6e.NC.14": "Additionner, soustraire des décimaux",
  "6e.NC.15": "Multiplier par 0,1 ; 0,01 ; 0,001", "6e.NC.16": "Diviser par 10, 100, 1 000", "6e.NC.17": "Le sens du produit de deux décimaux",
  "6e.NC.18": "Multiplier deux décimaux", "6e.NC.19": "Contrôler avec un ordre de grandeur", "6e.NC.20": "Problèmes de multiplication",
  "6e.NC.21": "Diviser un décimal par un entier < 10", "6e.NC.22": "Problèmes de division décimale", "6e.NC.23": "La division euclidienne",
  "6e.NC.24": "Problèmes de division euclidienne", "6e.NC.25": "Une fraction est une division", "6e.NC.26": "Le quotient de a par b",
  "6e.NC.27": "Égalités à trous (× ?)", "6e.NC.28": "Placer une fraction sur une demi-droite", "6e.NC.30": "Fraction : entier, décimal ou non",
  "6e.NC.31": "Prendre une fraction d'un nombre", "6e.NC.32": "Fractions égales", "6e.NC.33": "Comparer, encadrer des fractions",
  "6e.NC.34": "Ranger des fractions", "6e.NC.35": "Additionner, soustraire des fractions", "6e.NC.36": "Fraction × entier",
  "6e.NC.37": "Problèmes de fractions", "6e.NC.39": "Le sens d'un pourcentage", "6e.NC.40": "Une proportion en pourcentage",
  "6e.NC.41": "Appliquer un pourcentage", "6e.NC.42": "Problèmes avec un schéma en barres", "6e.NC.43": "Motifs qui grandissent",
  "6e.DP.04": "Filtrer un tableau", "6e.DP.05": "Une probabilité, entre 0 et 1", "6e.DP.06": "Calculer une probabilité simple",
  "6e.DP.07": "Fréquence et probabilité", "6e.PF.01": "Ce qu'est la proportionnalité", "6e.PF.02": "Proportionnel ou non ?",
  "6e.PF.03": "Problèmes de proportionnalité", "6e.PF.04": "Tableau de proportionnalité", "6e.PF.05": "Les échelles",
  "6e.GM.01": "Périmètre du disque et diamètre", "6e.GM.02": "Formule du périmètre du disque",
  "6e.GM.04": "Périmètre d'une figure composée", "6e.GM.05": "Problèmes de longueurs", "6e.GM.06": "Convertir des aires",
  "6e.GM.07": "Formule de l'aire d'un carré, d'un rectangle", "6e.GM.08": "Aire d'un carré, d'un rectangle", "6e.GM.09": "Le centimètre cube",
  "6e.GM.11": "Calculer un volume", "6e.GM.12": "Calculer avec des horaires et des durées",
  "6e.GM.13": "Problèmes d'horaires et de durées", "6e.EG.01": "Distance entre deux points",
  "6e.EG.02": "Le milieu d'un segment", "6e.EG.03": "Cercle, disque, rayon, diamètre, corde", "6e.EG.04": "Cercle et disque, à distance d'un point",
  "6e.EG.05": "Problèmes de distance à un point", "6e.EG.06": "La médiatrice d'un segment", "6e.EG.07": "Propriété de la médiatrice",
  "6e.EG.08": "Problèmes avec la médiatrice", "6e.EG.11": "La bissectrice d'un angle",
  "6e.EG.12": "Utiliser la bissectrice", "6e.EG.14": "Angles des triangles particuliers", "6e.EG.15": "Somme des angles d'un triangle",
  "6e.EG.16": "Calculer un angle d'un triangle", "6e.EG.17": "Les médiatrices d'un triangle", "6e.EG.19": "Le symétrique d'un point",
  "6e.EG.18": "Le cercle circonscrit à un triangle", "6e.EG.20": "Propriétés de la symétrie axiale", "6e.EG.21": "Assemblages de cubes",
};

// ---------- 07.12 nuit (/contenu, décision n° 5 de l'enseignant) : sujets riches suisses (banques « (9e) », « (10e) ») servis en France ----------
// Maths au programme de la classe française : version française (contexte, vocabulaire, euros, notes sur 20) ; sinon l'exercice
// n'est pas tiré (FR_RICH_MIN : classe française minimale, 6 = 6e … 9 = 3e ; le lycée reçoit tout, en révision). Lu par richFn
// (src/sujet.js). Suisse inchangée : fichier chargé en France seulement, et profil vérifié à l'appel (pages de test).
const FR_RICH_MIN = { geo9E2: 7, geo9R1: 7, dec9E2: 7, dec9R1: 7, frac9E1: 7, frac9R0: 7, frac9E3: 8, frac10E1: 8, frac10E2: 8, frac10R1: 8,
  transf9E1: 8, transf9E2: 8, transf9E3: 8, transf9R1: 8, rel10E1: 8, diagrE1: 8, diagrR0: 8, prop9E3: 9, prop10E3: 9, transf10E1: 9, transf10E3: 9, transf10R0: 9 };
const FR_RICH_W = [[/\bCHF\b/g, "€"] /* avant le contrôle des sujets « change CHF ↔ € » (horsCO, src/engine.js), qui gardent « EUR » */, [/arrondissant chaque prix au franc/g, "arrondissant chaque prix à l'euro"], [/Justifie \(PPMC\)\./g, "Justifie (plus petit multiple commun)."],
  [/\b([Ll])e rabais\b/g, "$1a remise"], [/\bun rabais\b/g, "une remise"], [/\bRabais\b/g, "Remise"], [/\brabais\b/g, "remise"], [/\bcourse d'école\b/g, "sortie scolaire"]];
function frRichQ(q) {
  const t = (s) => (typeof s === "string" ? FR_QWORDS.concat(FR_RICH_W).reduce((a, [re, by]) => a.replace(re, by), s) : s);
  return q && typeof q === "object" ? { ...q, titre: t(q.titre), q: t(q.q), sol: t(q.sol), parts: Array.isArray(q.parts) ? q.parts.map((p) => ({ ...p, label: t(p.label) })) : q.parts } : q;
}
const FR_RICH_EX = (() => {
  const r6 = (v) => Math.round(v * 1e6) / 1e6, sum = (a) => a.reduce((x, y) => x + y, 0);
  return {
    /* 10e · relatifs : altitude (Genève et sommets valaisans → Chamonix et sommets français) */
    rel10E0: () => { const { X, ul, N, A, pk, u } = RICHH, T0 = pk([6, 9, 12]), a1 = pk([1700, 2200, 2700]), [mt, S] = pk([["du mont Blanc", 4806], ["du mont Maudit", 4465], ["de la Barre des Écrins", 4102], ["de l'Aiguille Verte", 4122]]),
        t1 = r6(T0 - (0.6 * (a1 - 1000)) / 100), tS = r6(T0 - (0.6 * (S - 1000)) / 100), z = 1000 + (T0 / 0.6) * 100;
      return X({ id: "rel", lv: 1, titre: "Il fait plus froid en altitude",
        q: "À Chamonix (altitude " + N(1000) + " m), il fait " + M(N(T0) + u("°C")) + ". En montagne, la température baisse d'environ " + M("0{,}6" + u("°C")) + " chaque fois qu'on monte de 100 m. Le téléphérique le plus proche a coûté " + pk([12, 25, 40]) + " millions d'euros.",
        parts: [{ label: "Quelle température fait-il à " + N(a1) + " m d'altitude ?", pts: 2 }, { label: "Quelle température fait-il au sommet " + mt + " (" + N(S) + " m) ? Arrondis au dixième.", pts: 2 }, { label: "À quelle altitude fait-il 0 °C ?", pts: 1 }, { label: "Quel est l'écart de température entre Chamonix et le sommet ?", pts: 1 }],
        sol: ul(["On monte de " + N(a1 - 1000) + " m : " + M(T0 + " - " + N((a1 - 1000) / 100) + " \\times 0{,}6 = " + N(t1)) + " °C.", M(T0 + " - " + N((S - 1000) / 100) + " \\times 0{,}6 \\approx " + A(tS, 1)) + " °C.", "Il faut perdre " + T0 + " °C : " + M(T0 + " : 0{,}6 = " + N(T0 / 0.6)) + " fois 100 m, donc " + M(N(1000) + " + " + N(z - 1000) + " = " + N(z)) + " m. Le prix du téléphérique ne sert à rien.", M(T0 + " - (" + A(tS, 1) + ") = " + A(T0 - tS, 1)) + " °C."]),
        chk: [[tS < 0 && t1 !== 0, "signes"]], vals: [t1, tS, z, T0 - tS] }); },
    /* 10e · pourcentages : TVA suisse (8,1 %) → TVA française (20 %), HT / TTC */
    prop10E1: () => { const { X, ul, N, pk, u } = RICHH, E = (v) => M(N(v) + u("€")), P = pk([240, 380, 520]), ttc = r6(P * 1.2), s = pk([15, 20, 30]), sold = r6(P * (1 - s / 100)), Qn = pk([150, 200, 250]), orig = Qn / 1.25, dbl = r6(P * 0.96);
      return X({ id: "pctvar", lv: 2, titre: "Prix et pourcentages", q: "Un vélo coûte " + E(P) + " hors taxes (HT). La TVA est de " + M("20\\,\\%") + ".",
        parts: [{ label: "Quel est son prix TTC (toutes taxes comprises) ? Par quel nombre multiplie-t-on ?", pts: 2 }, { label: "En solde, le prix HT baisse de " + s + " %. Quel est le nouveau prix HT ?", pts: 1 }, { label: "Après une hausse de 25 %, un casque coûte " + E(Qn) + ". Quel était son prix avant la hausse ?", pts: 2 }, { label: "Le prix HT du vélo augmente de 20 %, puis baisse de 20 %. Revient-il à " + E(P) + " ? Calcule.", pts: 1 }],
        sol: ul([M(P + " \\times 1{,}2 = " + N(ttc)) + " € (100 % + 20 % = 120 %).", M(P + " \\times " + N(1 - s / 100) + " = " + N(sold)) + " €.", M(Qn + " : 1{,}25 = " + N(orig)) + " € (et non " + Qn + " − 25 %, car les 25 % portaient sur l'ancien prix).", M(P + " \\times 1{,}2 \\times 0{,}8 = " + P + " \\times 0{,}96 = " + N(dbl)) + " € : non, il a baissé de 4 %."]),
        chk: [[Math.abs(orig * 1.25 - Qn) < 1e-9, "inverse"], [dbl < P, "baisse"]], vals: [ttc, sold, orig, dbl] }); },
    /* diagrammes : notes suisses (1 à 6, « test ») → notes sur 20, « contrôle » */
    diagrE1: () => { const { X, ul, tab, N, A } = RICHH, notes = [6, 8, 10, 12, 14, 16, 18]; let e; do e = notes.map(() => R.int(0, 6)); while (sum(e) < 16 || sum(e) > 26 || e[0] + e[1] === 0 || e.slice(2).every((x) => !x));
      const n = sum(e), S = sum(notes.map((x, i) => x * e[i])), ok = sum(e.slice(2)), list = []; notes.forEach((x, i) => { for (let k = 0; k < e[i]; k++) list.push(x); }); const med = n % 2 ? list[(n - 1) / 2] : (list[n / 2 - 1] + list[n / 2]) / 2;
      return X({ id: "diagr", lv: 2, titre: "Les notes du contrôle", q: "Voici les notes (sur 20) d'une classe à un contrôle." + tab(["note", ...notes.map(String)], [["effectif", ...e.map(String)]]),
        parts: [{ label: "Combien d'élèves ont passé le contrôle ?", pts: 1 }, { label: "Calcule la moyenne de la classe (au centième).", pts: 2 }, { label: "Quel pourcentage des élèves a obtenu au moins 10 ? (au dixième)", pts: 1 }, { label: "Quelle est la médiane ? Explique comment tu la trouves.", pts: 2 }],
        sol: ul([M(e.join(" + ") + " = " + n) + " élèves.", M("\\frac{" + notes.map((x, i) => (e[i] ? e[i] + " \\times " + x : "")).filter(Boolean).join(" + ") + "}{" + n + "} = \\frac{" + S + "}{" + n + "} \\approx " + A(S / n, 2)) + ".", M("\\frac{" + ok + "}{" + n + "} \\approx " + A((ok / n) * 100, 1) + "\\,\\%") + ".", "On range les " + n + " notes : " + (n % 2 ? "la " + (n + 1) / 2 + "e" : "la moyenne de la " + n / 2 + "e et de la " + (n / 2 + 1) + "e") + " est " + M(N(med)) + " (autant d'élèves au-dessus qu'en dessous)."]),
        chk: [[ok > 0 && ok < n, "pourcentage"]], vals: [n, S / n, (ok / n) * 100, med] }); },
    diagrE3: () => { const { X, ul, A, pk, who } = RICHH; let t, goal, need; do { t = [R.int(8, 15), R.int(8, 16), R.int(9, 16), R.int(7, 15)]; goal = pk([12, 14]); need = 5 * goal - sum(t); } while (new Set(t).size < 3 || need < 6 || need > 21);
      const s = sum(t), w = who();
      return X({ id: "diagr", lv: 2, titre: "La moyenne à atteindre", q: w.n + " a obtenu ces notes (sur 20) aux quatre premiers contrôles du trimestre : " + t.join(" ; ") + ". Il y aura un cinquième contrôle, et la moyenne se calcule sur les cinq notes.",
        parts: [{ label: "Calcule sa moyenne actuelle (au centième).", pts: 1 }, { label: "Quelle note doit-" + w.il + " obtenir au 5e contrôle pour avoir exactement " + goal + " de moyenne ? Est-ce possible (notes de 0 à 20) ?", pts: 2 }, { label: "Quelle moyenne aurait-" + w.il + " avec un 20 au 5e contrôle ?", pts: 1 }],
        sol: ul([M("(" + t.join(" + ") + ") : 4 = " + s + " : 4 \\approx " + A(s / 4, 2)) + ".", "Il faut une somme de " + M("5 \\times " + goal + " = " + 5 * goal) + " : " + M(5 * goal + " - " + s + " = " + need) + ". " + (need <= 20 ? "C'est possible." : "Impossible : il faudrait plus de 20."), M("(" + s + " + 20) : 5 = " + A((s + 20) / 5, 2)) + "."]),
        chk: [[(s + need) / 5 === goal, "inverse"]], vals: [s / 4, need, (s + 20) / 5] }); },
    diagrR1: () => { const { X, ul, tab, A, pk, who } = RICHH, v = [10, 12, 14, 16]; let e; do e = [pk([2, 3]), pk([5, 6]), pk([7, 8]), pk([2, 4])]; while (Math.abs(sum(v.map((x, i) => x * e[i])) / sum(e) - 13) < 0.005);
      const n = sum(e), S = sum(v.map((x, i) => x * e[i])), w = who();
      return X({ id: "diagr", lv: 2, titre: "Trouve l'erreur", q: "Notes (sur 20) d'un groupe :" + tab(["note", ...v.map(String)], [["effectif", ...e.map(String)]]) + w.n + " calcule la moyenne : " + M("(10 + 12 + 14 + 16) : 4 = 13") + ".",
        parts: [{ label: "Quelle est son erreur ?", pts: 1 }, { label: "Calcule la vraie moyenne (au centième).", pts: 1 }],
        sol: ul([w.Il + " n'a pas tenu compte des effectifs : chaque note compte autant de fois qu'elle a été obtenue.", M("\\frac{" + v.map((x, i) => e[i] + " \\times " + x).join(" + ") + "}{" + n + "} = \\frac{" + S + "}{" + n + "} \\approx " + A(S / n, 2)) + "."]),
        chk: [[Math.abs(S / n - 13) > 0.004, "différent"]], vals: [S / n] }); },
  };
})();
function frRichEx(ch, kind, k, f) {
  const p = typeof state !== "undefined" && state && state.profile, key = ch + (kind === "raison" ? "R" : "E") + k;
  if (!p || p.system !== "FR") return f;
  if (p.grade < (FR_RICH_MIN[key] || 0)) return null;
  const o = FR_RICH_EX[key] || f;
  return () => frRichQ(o());
}

// ======================= 5. Chapitres de chaque classe française (09.12) =======================
/* 09.12 (/contenu, mission urgente « découpage des chapitres » ; testeur 2nde : « c'est le bazar, on a tout plein de trucs différents
   dans Nombres et calculs », « y'a vraiment tout et n'importe quoi dans ce chapitre ») : au collège, les « chapitres » étaient les
   4 domaines du cycle (5e « Nombres et calculs » : 29 notions, dont 12 de 6e) ; en 2nde, « Automatismes » (15 notions de collège) et
   « Nombres et calculs » (multiples de 6e, arrondis…). Désormais, VRAIS chapitres de chaque classe, comme dans un cahier ou un manuel
   (progressions de type Sésamath / maths-et-tiques / coopmaths : modèle, pas copie), dans l'ordre habituel de l'année.
   Règle : un chapitre de l'année ne contient que des notions du programme de CETTE classe : notions placées dans la classe, et
   reprises explicitement au programme de la classe (againFR / FR_SHOW, ex. fractions en 5e, Pythagore, Thalès, trigonométrie en
   2nde). Une notion d'une classe antérieure qui n'est pas listée ici va dans le chapitre de SA classe (« 6e · Fractions »), replié
   sous « Chapitres des années précédentes » (Engine.themeKey). Notions retirées d'une classe (FR_HIDE : cercthales, milieux, ineq1,
   vecgeo, racinv, ineq, probaxiomes) rangées quand même, pour qu'aucune ne retombe dans un domaine. Contrôle :
   tests/chapitre_classe.html#section=decoupage, tests/denominations.html. */
const FR_CHAPITRES = {
  6: [
    ["C6DEC", "Nombres décimaux", ["decread", "deccomp", "decarr"]],
    ["C6CAL", "Calculer avec les décimaux", ["automat", "decadd", "decmul", "dec10", "decdiv", "ordgr", "decprob"]],
    ["C6ARI", "Multiples et diviseurs", ["multdiv"]],
    ["C6FRA", "Fractions", ["fracrep", "fracsimp", "fractout", "fracadd", "fracconv"]],
    ["C6PRO", "Proportionnalité et pourcentages", ["prop", "proptab", "echelle6", "pct"]],
    ["C6MOT", "Suites de motifs", ["motifs"]],
    ["C6DON", "Données et probabilités", ["filtre6", "proba6"]],
    ["C6MES", "Longueurs, masses et durées", ["ulong", "utemps"]],
    ["C6AIR", "Périmètres, aires et volumes", ["perim", "aire1", "uaire", "disque", "volpave"]],
    ["C6ANG", "Angles", ["angtype", "angtri", "bissec6"]],
    ["C6SYM", "Symétrie axiale et médiatrice", ["symax", "mediatrice"]],
    ["C6CER", "Cercle", ["cercle6"]],
  ],
  7: [
    ["C5PRI", "Priorités opératoires", ["prio", "structexpr", "tradexpr", "pow9"]],
    ["C5REL", "Nombres relatifs et repérage", ["relrep", "reladd", "repere"]],
    ["C5DIV", "Divisibilité", ["multdiv", "divcrit"]],
    ["C5FRA", "Fractions", ["fracrep", "fracsimp", "fractout", "fracadd"]],
    ["C5LIT", "Calcul littéral", ["progcalc", "litelab", "valnum", "distrib", "reduire", "parenth", "factor"]],
    ["C5EQ", "Équations", ["eqverif", "eq1", "probeq"]],
    ["C5PRO", "Proportionnalité", ["prop", "proptab", "pct", "vitesse"]],
    ["C5GRA", "Tableaux de valeurs et graphiques", ["tabform5"]],
    ["C5STA", "Statistiques", ["statfreq", "diagr"]],
    ["C5PRB", "Probabilités", ["proba6", "proba"]],
    ["C5ANG", "Angles et parallélisme", ["angtype", "angtri", "angles"]],
    ["C5TRI", "Triangles : hauteurs et médiatrices", ["mediatrice", "hauteurs5"]],
    ["C5QUA", "Parallélogrammes", ["quadri"]],
    ["C5SYM", "Symétries", ["symax", "symetries"]],
    ["C5AIR", "Périmètres et aires", ["perim", "aire1", "disque", "aire2", "aire3"]],
    ["C5VOL", "Solides et volumes", ["volpave", "uvol", "vol", "empil"]],
  ],
  8: [
    ["C4REL", "Nombres relatifs", ["rel"]],
    ["C4FRA", "Fractions", ["fracmul", "fracops"]],
    ["C4PUI", "Puissances", ["puiss", "sci"]],
    ["C4PRE", "Nombres premiers", ["premiers"]],
    ["C4LIT", "Calcul littéral", ["distrib", "reduire", "monomes"]],
    ["C4EQ", "Équations", ["eq1", "eqfrac", "probeq"]],
    ["C4PYT", "Théorème de Pythagore", ["carres", "racenc", "pyth", "pythrec", "pythfig", "cercthales"]],
    ["C4COS", "Cosinus", ["cos4e"]],
    ["C4THA", "Triangles emboîtés et proportionnalité", ["thales4e", "milieux"]],
    ["C4PRO", "Proportionnalité et ratios", ["prop", "ratio"]],
    ["C4AGR", "Échelles, agrandissements et réductions", ["echelle", "agrand"]],
    ["C4GRA", "Lire et interpréter des graphiques", ["lectgraph"]],
    ["C4STA", "Statistiques", ["statfreq", "diagr", "quartiles"]],
    ["C4PRB", "Probabilités", ["proba"]],
    ["C4TRA", "Translations et symétries", ["symetries"]],
    ["C4REP", "Se repérer dans le plan et l'espace", ["repere"]],
    ["C4SOL", "Solides et volumes", ["solides", "volcone"]],
    ["C4UNI", "Grandeurs composées", ["ucomp"]],
  ],
  9: [
    ["C3AUT", "Automatismes du brevet", ["autodnb"]],
    ["C3ARI", "Arithmétique", ["divcrit", "premiers"]],
    ["C3PUI", "Puissances et notation scientifique", ["puiss", "scicalc"]],
    ["C3RAC", "Racines carrées", ["rac"]],
    ["C3LIT", "Calcul littéral et identités remarquables", ["distrib", "reduire", "factor", "idrem"]],
    ["C3EQ", "Équations", ["eq1", "probeq", "eq2", "eq2fact", "ineq1"]],
    ["C3FON", "Notion de fonction", ["lectgraph", "tabval", "fimg"]],
    ["C3AFF", "Fonctions affines et linéaires", ["affine", "linfn", "modaff"]],
    ["C3PCT", "Pourcentages et évolutions", ["pctvar"]],
    ["C3GQ", "Grandeurs composées", ["ucomp", "gquot"]],
    ["C3STA", "Statistiques", ["statfreq", "diagr", "quartiles"]],
    ["C3PRB", "Probabilités", ["proba", "proba2"]],
    ["C3THA", "Théorème de Thalès", ["thales", "thalesrec"]],
    ["C3TRI", "Trigonométrie", ["trigo"]],
    ["C3TRA", "Rotations et homothéties", ["rotation", "simil", "vecgeo"]],
    ["C3ESP", "Espace : solides, sections et volumes", ["repere", "volcone", "volcomp"]],
  ],
  10: [
    ["2NB", "Nombres et intervalles", ["ensembles", "decarr", "ordgr"]],
    ["2AR", "Multiples, diviseurs, nombres premiers", ["multdiv"]],
    ["2CN", "Fractions, puissances, racines", ["fracops", "puiss", "rac"]],
    ["2CL", "Calcul littéral", ["valnum", "parenth", "distrib", "idrem", "factor", "formule"]],
    ["2EQ", "Équations et inéquations", ["eq1", "eq2fact", "compdiff", "ineq1", "ineq", "tabsignes"]],
    ["2VE", "Vecteurs et repérage", ["vect3e", "cart"]],
    ["2DR", "Droites et systèmes", ["droites", "droitesinter"]],
    ["2TR", "Triangles : Pythagore, Thalès, trigonométrie", ["pyth", "thales", "trigo"]],
    ["2FG", "Fonctions : généralités", ["fimg", "lectgraph", "tabvar"]],
    ["2FR", "Fonctions de référence", ["fref", "racinv", "absval"]],
    ["2FA", "Fonctions affines", ["affine", "modaff", "affzero"]],
    ["2EV", "Proportions et évolutions", ["fracconv", "pct", "tauxevol", "ucomp"]],
    ["2ST", "Statistiques", ["statfreq", "stats", "quartiles"]],
    ["2PR", "Probabilités", ["proba", "probaxiomes", "probcond"]],
    ["2AL", "Algorithmique et programmation", ["algopy"]],
  ],
  /* 1re : automatismes de l'épreuve anticipée (programme 2026-2027) en deux chapitres, en tête de l'année ; les autres chapitres de 1re
     et de Tle sont ceux de fr_couv.js (ORDRE_THEME.FR). */
  11: [
    ["1AC", "Automatismes (épreuve anticipée) : calculs", ["autoea", "distrib", "idrem", "factor", "eq2", "eq2fact", "tauxevol"]],
    ["1AF", "Automatismes (épreuve anticipée) : fonctions et données", ["droites", "lectgraph", "affzero", "tabvar", "stats", "quartiles", "probcond"]],
  ],
};
(function () {
  if (typeof THEME_LABEL === "undefined") return;
  THEME_LABEL.FR = THEME_LABEL.FR || {};
  const G = (globalThis.FR_THEME_G = globalThis.FR_THEME_G || {});
  for (const [g, L] of Object.entries(FR_CHAPITRES)) {
    const m = (G[g] = Object.assign({}, G[g] || {}));
    for (const [k, lab, ids] of L) { THEME_LABEL.FR[k] = lab; for (const id of ids) m[id] = k; }
  }
  /* anciens chapitres de 2nde (src/fr_2nde.js : Automatismes, Nombres et calculs, Géométrie, Fonctions, Statistiques et probabilités,
     Algorithmique) : remplacés par les chapitres ci-dessus ; plus aucune notion ne s'y range (contrôle : libellé « undefined »). */
  for (const k of ["2AU", "2NC", "2GE", "2AN", "2SP", "2AP"]) delete THEME_LABEL.FR[k];
})();
/* 14.12 (/contenu, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("fractout", {
  "grandeur": "Commence par une seule part : divise la quantité par le dénominateur.",
  "heure": "Une heure, c'est 60 minutes : combien de minutes dans une seule part de l'heure ?",
  "tiers-quart": "Le dixième (le tiers, le quart…) d'un nombre, c'est ce nombre partagé en autant de parts égales.",
  "trou": "Quel nombre, multiplié par le facteur donné, donne le résultat ? Une division, écrite comme une fraction.",
  "fraction-de": "Calcule d'abord une seule part (divise par le dénominateur), puis prends-en autant que le numérateur.",
  "gateau": "Calcule d'abord la part décrite par la fraction ; les autres élèves sont ce qui reste.",
  "non-entier": "Prendre les \\(\\frac{a}{b}\\) d'un nombre, c'est le multiplier par \\(\\frac{a}{b}\\) : multiplie le numérateur par ce nombre.",
  "trou2": "Quel nombre, multiplié par le facteur donné, donne le résultat ? On l'obtient par une division, écrite en fraction.",
  "classe": "Calcule le nombre d'élèves de chaque groupe donné par une fraction ; le dernier groupe est ce qui reste.",
  "deux-fois": "Calcule d'abord le nombre de membres de la première partie ; la seconde fraction porte sur ce nombre, pas sur tout le club.",
  "erreur": "Pour prendre les a/b d'une quantité, on divise par le dénominateur et on multiplie par le numérateur : l'élève a-t-il fait cela ?",
  "nombre-cherche": "La fraction du nombre est connue : que vaut une seule part (le numérateur indique combien de parts) ?",
}, { sys: "FR" });
indicesForme("mediatrice", {
  "circonscrit-concours": "Le point O est à la même distance de A, de B et de C : que peut-on en dire pour le segment [BC] ?",
  "circonscrit-diametre": "O est le centre du cercle circonscrit : OA est un rayon.",
  "circonscrit-somme": "O est sur les trois médiatrices : il est à la même distance des trois sommets.",
  "droite-graduee": "La médiatrice coupe [AB] en son milieu : l'abscisse cherchée est au milieu de celles de A et de B.",
  "isocele-angle": "M est sur la médiatrice de [AB] : MA = MB, le triangle MAB est isocèle en M ; ses angles à la base sont égaux.",
  "cerf-volant": "Un point de la médiatrice est à la même distance de A et de B : trouve les quatre côtés.",
  "circonscrit-perimetre": "O est à la même distance des trois sommets : OB et OC valent OA.",
  "graduee-inverse": "Le point de la médiatrice sur la droite est le milieu de [AB] : B est aussi loin de ce milieu que A, de l'autre côté.",
  "isocele-sommet": "M est sur la médiatrice de [AB] : MA = MB, le triangle MAB est isocèle en M ; les deux angles à la base se partagent ce qui reste de 180°.",
  "perimetre-inverse": "M est sur la médiatrice de [AB] : MA = MB ; enlève AB du périmètre, puis partage le reste.",
  "circonscrit-rectangle": "Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse.",
}, { sys: "FR" });
indicesForme("prop", {
  "fois-inverse": "Le nombre cherché est-il plus grand ou plus petit que celui qui est donné ? Choisis l'opération en conséquence.",
  "lin-moitie": "Passe par un nombre d'objets intermédiaire : combien coûtent 2 objets ?",
  "modele2": "Dans une situation de proportionnalité, si une grandeur double, l'autre double aussi : teste chaque situation.",
  "pdt": "Par combien multiplie-t-on la masse ? Fais de même pour le prix.",
  "recette": "Passe par une quantité facile : pour 1 ou 2 personnes.",
  "relation-inverse": "Le nombre cherché est-il plus grand ou plus petit que celui qui est donné ? Défais l'opération.",
  "robinet": "Commence par la quantité pour une personne.",
  "fois-calcul": "Le trajet cherché est-il plus long ou plus court que le trajet connu ? Choisis l'opération en conséquence.",
  "graphique-prop": "Une situation de proportionnalité donne des points alignés : sur quelle sorte de droite ?",
  "nuage-coef": "Calcule l'ordonnée ÷ l'abscisse pour un point connu : c'est le coefficient.",
  "nuage-intrus": "Calcule l'ordonnée ÷ l'abscisse pour chaque point : lequel ne donne pas le même nombre ?",
  "pommes35": "Commence par le prix d'un kilo, ou cherche par combien la masse est divisée.",
  "inverse": "Combien de kilos pour 1 € ? Ou : par combien multiplie-t-on le prix ?",
  "relation-chaine": "Fais les opérations dans l'ordre de la phrase en commençant par la fin : d'abord le triple.",
}, { sys: "FR" });
indicesForme("symetries", {
  "centre-milieu": "O est le milieu de [AA'] : AA' fait deux fois OA.",
  "demi-tour-longueur": "Une symétrie conserve les longueurs.",
  "image-axe": (q) => (/Ox|horizontal/.test(q.q) ? "Axe horizontal : l'abscisse ne change pas, l'ordonnée devient son opposée." : "Axe vertical : l'ordonnée ne change pas, l'abscisse devient son opposée."),
  "v27-sym-dist": "A et son image sont à la même distance de l'axe, de part et d'autre : une seule coordonnée change.",
  "v27-sym-inv": (q) => (/Ox|horizontal/.test(q.q) ? "Axe horizontal : l'abscisse ne change pas, l'ordonnée devient son opposée ; c'est vrai dans les deux sens." : "Axe vertical : l'ordonnée ne change pas, l'abscisse devient son opposée ; c'est vrai dans les deux sens."),
  "demi-tour-angle": "Un demi-tour conserve les angles : calcule d'abord l'angle C du triangle de départ.",
  "demi-tour-graduee": "O est le milieu de [AA'] : A' est aussi loin de O que A, de l'autre côté.",
  "image-centre": "Regarde la transformation décrite : de combien bouge chaque coordonnée ?",
  "demi-tour-graduee2": "O est le milieu de [AA'] : A' est aussi loin de O que A, de l'autre côté.",
  "demi-tour-perimetre": "Le symétrique par rapport au milieu de [BC] donne un parallélogramme : ses côtés opposés ont la même longueur.",
  "v27-sym-axe-h": "L'axe est horizontal : l'abscisse ne change pas ; A et son image sont à la même distance de l'axe, de part et d'autre.",
}, { sys: "FR" });
indicesForme("motifs", {
  "ajout": "Compte les carreaux de deux étapes qui se suivent : combien en ajoute-t-on ?",
  "comparer-motifs": "Prolonge les deux suites étape par étape (chacune avec son ajout) jusqu'à ce que A dépasse B.",
  "etape-suivante": "Combien de carreaux ajoute-t-on d'une étape à la suivante ? Ajoute-les à la dernière étape.",
  "suite-proche": "Combien de chaises ajoute chaque nouvelle table ? Continue la suite.",
  "total-trois": "Compte les carreaux de chaque étape dessinée, puis additionne.",
  "ecart": "Chaque motif ajoute le même nombre de perles : combien de motifs de plus ?",
  "etape-lointaine": "Écris le nombre de carreaux à l'étape n : (ajout) × n + (ce qui reste).",
  "plus-grande-etape": "Écris le nombre d'allumettes en fonction de l'étape, puis cherche la plus grande étape qui ne dépasse pas ton stock.",
  "quelle-etape": "Écris le nombre de carreaux à l'étape n, puis cherche quelle étape donne le nombre voulu.",
  "suite-25": "Chaque nouveau carré ajoute le même nombre d'allumettes : écris le nombre d'allumettes pour n carrés.",
  "ecart-inverse": "Entre les deux étapes données, combien d'étapes et combien de jetons de plus ? Déduis l'ajout par étape.",
  "etape-100": "Le fermoir compte une fois, chaque motif ajoute le même nombre de perles.",
  "non-regulier": "Ce motif est un carré : combien de carreaux par côté à cette étape ? L'ajout n'est pas toujours le même.",
  "suite-max": "Écris le nombre d'allumettes pour n triangles, puis cherche le plus grand n qui ne dépasse pas ton stock.",
}, { sys: "FR" });
indicesForme("ratio", {
  "partage": "Combien de parts en tout ? Partage la somme en ce nombre de parts.",
  "recette": "Le ratio dit combien de parts pour chaque ingrédient : que vaut une part ?",
  "simplifier": "Divise les deux nombres par leur plus grand diviseur commun.",
  "ages": "Le gain se partage dans le même ratio que les mises : écris ce ratio, puis compte les parts.",
  "partconnue": "La quantité connue correspond à son nombre de parts : que vaut une part ?",
  "trois": "Combien de parts en tout ? Partage la quantité, puis prends le nombre de parts voulu.",
  "ecart": "L'écart entre les deux quantités correspond à combien de parts ?",
  "fraction": "Combien de parts en tout ? La fraction est le nombre de parts du groupe sur ce total.",
  "melange": "Calcule combien de « parts » de mélange permet chaque couleur : c'est celle qui manque en premier qui décide.",
}, { sys: "FR" });
