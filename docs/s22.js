



(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
const co = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
const P2 = (cs) => poly(ptrim(cs));

const show = (spec) => (spec.kind === "pair" || spec.kind === "set" ? spec.values.map(fS).join(" ; ") : "");
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.hint) x.hint = o.hint; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, form, sol, o) => mk(q, Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const DEV = "Développe et réduis : ", FAC = "Factorise au maximum dans \\(\\mathbb{R}\\) : ";
const fx = (a, p, q) => co(a) + "(" + xm(p) + ")(" + xm(q) + ")";


const PO = {
1: [
() => { const a = nz(-4, 4), b = nz(-7, 7), c = nz(-4, 4), e = nz(-7, 7), cs = pmul([a, b], [c, e]); if (Math.abs(a) === 1 && Math.abs(c) === 1) return null;
return QX(DEV + M("(" + lin(a, b) + ")(" + lin(c, e) + ")") + ".", P2(cs), "expanded", "Double distributivité : " + M(a * c + "x^2" + sg(a * e) + "x" + sg(b * c) + "x" + sg(b * e) + " = " + P2(cs)) + ".",
{ ctx: "double-distrib", guide: [GS("Coefficient de " + M("x^2") + " ?", a * c, M(a + " \\cdot " + par(c) + " = " + a * c) + "."), GS("Coefficient de " + M("x") + " (" + M(a + " \\cdot " + par(e) + " + " + b + " \\cdot " + par(c)) + ") ?", a * e + b * c, M(a * e + b * c) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a * c, 0, b * e]), "Il manque les produits croisés : chaque terme multiplie chaque terme."), TX(P2([a * c, a * e - b * c, b * e]), "Attention aux signes des produits croisés.")] }); },
() => { const a = R.int(2, 6), b = nz(-6, 6), c = R.int(2, 6), e = nz(-6, 6), cs = [a - c, a * b + c * e]; if (a === c) return null;
return QX(DEV + M(a + "(" + lin(1, b) + ") - " + c + "(" + lin(1, -e) + ")") + ".", P2(cs), "expanded", M(a + "x" + sg(a * b) + " - " + c + "x" + sg(c * e) + " = " + P2(cs)) + " : le « − » devant la parenthèse change tous les signes.",
{ ctx: "moins-parenthese", guide: [GX("Développe " + M("-" + c + "(" + lin(1, -e) + ")"), P2([-c, c * e]), M(P2([-c, c * e])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a - c, a * b - c * e]), "−" + c + " · (" + -e + ") = " + c * e + " : le moins change le signe du 2e terme aussi.")] }); },
() => { const a = nz(-8, 8), k = pk([1, 2, 3]), sq = R.rand() < 0.5, cs = sq ? [k * k, 2 * k * a, a * a] : [k * k, 0, -a * a];
return QX(DEV + M(sq ? "(" + lin(k, a) + ")^2" : "(" + lin(k, a) + ")(" + lin(k, -a) + ")") + ".", P2(cs), "expanded", (sq ? "Identité " + M("(A + B)^2 = A^2 + 2AB + B^2") : "Identité " + M("(A + B)(A - B) = A^2 - B^2")) + " : " + M(P2(cs)) + ".",
{ ctx: sq ? "identite-carre" : "identite-diff", guide: [GS(sq ? "Double produit " + M("2AB") + " (coefficient de x) ?" : "Coefficient de " + M("x^2") + " ?", sq ? 2 * k * a : k * k, M(sq ? 2 * k * a : k * k) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: sq ? [TX(P2([k * k, 0, a * a]), "(A + B)² n'est pas A² + B² : il manque le double produit 2AB."), TX(P2([k * k, k * a, a * a]), "Le double produit vaut 2AB.")] : [TX(P2([k * k, 0, a * a]), "(A + B)(A − B) = A² − B² : le dernier terme est négatif.")] }); },
],
2: [
() => { const a = R.int(2, 5), b = nz(-6, 6), c = R.int(1, 4), e = R.int(1, 7), cs = padd(pmul([a, b], [a, b]), pscale([c * c, 0, -e * e], -1));
return QX(DEV + M("(" + lin(a, b) + ")^2 - (" + lin(c, e) + ")(" + lin(c, -e) + ")") + ".", P2(cs), "expanded", M("(" + lin(a, b) + ")^2 = " + P2(pmul([a, b], [a, b]))) + " et " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ") = " + P2([c * c, 0, -e * e])) + " ; on soustrait : " + M(P2(cs)) + ".",
{ ctx: "carre-moins-produit", guide: [GX("Développe " + M("(" + lin(a, b) + ")^2"), P2(pmul([a, b], [a, b])), M(P2(pmul([a, b], [a, b]))) + "."), GX("Développe " + M("(" + lin(c, e) + ")(" + lin(c, -e) + ")"), P2([c * c, 0, -e * e]), M(P2([c * c, 0, -e * e])) + "."), GX("Différence", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2(padd(pmul([a, b], [a, b]), [-c * c, 0, -e * e])), "On soustrait TOUT le 2e produit : −(" + c * c + "x² − " + e * e + ") = −" + c * c + "x² + " + e * e + "."), TX(P2(padd([a * a, 0, b * b], [-c * c, 0, e * e])), "(A + B)² = A² + 2AB + B².")] }); },
() => { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-6, 6), cs = pmul([1, a], [1, b, c]);
return QX(DEV + M("(" + lin(1, a) + ")(" + P2([1, b, c]) + ")") + ".", P2(cs), "expanded", M("x(" + P2([1, b, c]) + ")" + sg(a) + "(" + P2([1, b, c]) + ") = " + P2(cs)) + ".",
{ ctx: "cubique", guide: [GX("Développe " + M("x(" + P2([1, b, c]) + ")"), P2([1, b, c, 0]), M(P2([1, b, c, 0])) + "."), GX("Développe " + M(a + "(" + P2([1, b, c]) + ")"), P2([a, a * b, a * c]), M(P2([a, a * b, a * c])) + "."), GX("Somme réduite", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([1, b, c + a]), "Chaque terme de la 1re parenthèse multiplie chaque terme de la 2e."), TX(P2([1, b + a, c + a * b, a * c + 1]), "Regroupe bien les termes de même degré.")] }); },
() => { const a = nz(-6, 6), b = nz(-6, 6); if (a === b || a === -b) return null; const cs = [2 * (a - b), a * a - b * b];
return QX(DEV + M("(" + lin(1, a) + ")^2 - (" + lin(1, b) + ")^2") + ".", P2(cs), "expanded", M(P2([1, 2 * a, a * a]) + " - (" + P2([1, 2 * b, b * b]) + ") = " + P2(cs)) + " : les " + M("x^2") + " s'annulent.",
{ ctx: "difference-carres", guide: [GS("Que devient " + M("x^2 - x^2") + " ?", 0, "0 : il ne reste qu'un 1er degré."), GS("Coefficient de " + M("x") + " ?", 2 * (a - b), M(2 * a + " - " + par(2 * b) + " = " + 2 * (a - b)) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([2 * (a + b), a * a + b * b]), "On soustrait tout le 2e carré : les signes changent."), TX(String(a * a - b * b), "N'oublie pas les doubles produits.")] }); },
],
3: [
() => { const a = pk([1, 2]), b = nz(-3, 3), p = nz(-4, 4), r = nz(-5, 5), cube = pmul(pmul([a, b], [a, b]), [a, b]), cs = padd(cube, pscale(pmul([1, p], [1, 0, r]), -1));
return QX(DEV + M("(" + lin(a, b) + ")^3 - (" + lin(1, p) + ")(" + P2([1, 0, r]) + ")") + ".", P2(cs), "expanded", M("(" + lin(a, b) + ")^3 = " + P2(cube)) + " ; " + M("(" + lin(1, p) + ")(" + P2([1, 0, r]) + ") = " + P2(pmul([1, p], [1, 0, r]))) + " ; différence : " + M(P2(cs)) + ".",
{ ctx: "cube", guide: [GX("Développe " + M("(" + lin(a, b) + ")^3"), P2(cube), M(P2(cube)) + "."), GX("Développe le produit", P2(pmul([1, p], [1, 0, r])), M(P2(pmul([1, p], [1, 0, r]))) + "."), GX("Différence", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2(padd([a ** 3, 0, 0, b ** 3], pscale(pmul([1, p], [1, 0, r]), -1))), "(A + B)³ n'est pas A³ + B³ : (A + B)³ = A³ + 3A²B + 3AB² + B³.")] }); },
() => { const a = nz(-4, 4), b = nz(-4, 4), c = nz(-4, 4); if (new Set([a, b, c]).size < 3) return null; const cs = pmul(pmul([1, a], [1, b]), [1, c]);
return QX(DEV + M("(" + lin(1, a) + ")(" + lin(1, b) + ")(" + lin(1, c) + ")") + ".", P2(cs), "expanded", M("(" + lin(1, a) + ")(" + lin(1, b) + ") = " + P2(pmul([1, a], [1, b]))) + ", puis fois " + M("(" + lin(1, c) + ")") + " : " + M(P2(cs)) + ".",
{ ctx: "trois-facteurs", guide: [GX("D'abord " + M("(" + lin(1, a) + ")(" + lin(1, b) + ")"), P2(pmul([1, a], [1, b])), M(P2(pmul([1, a], [1, b]))) + "."), GS("Terme constant (" + M(a + " \\cdot " + par(b) + " \\cdot " + par(c)) + ") ?", a * b * c, M(a * b * c) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([1, a + b + c, a * b * c]), "Le produit de trois facteurs du 1er degré est de degré 3.")] }); },
() => { const a = pk([1, 2, 3]), k = R.int(1, 5), cs = [a * a, 0, 0, 0, -(k ** 4)];
return QX(DEV + M("(" + co(a) + "x^2 - " + k * k + ")(" + co(a) + "x^2 + " + k * k + ")") + ".", P2(cs), "expanded", "Identité " + M("(A - B)(A + B) = A^2 - B^2") + " avec " + M("A = " + co(a) + "x^2") + " : " + M(P2(cs)) + ".",
{ ctx: "identite-x2", guide: [GX(M("A^2 = (" + co(a) + "x^2)^2"), P2([a * a, 0, 0, 0, 0]), M(P2([a * a, 0, 0, 0, 0])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")],
traps: [TX(P2([a * a, 0, -(k ** 4)]), "(x²)² = x⁴ : on multiplie les exposants."), TX(P2([a * a, 0, 0, 0, -k * k]), "B² = (" + k * k + ")² = " + k ** 4 + ".")] }); },
],
};


const FC = {
1: [
() => { const a = R.int(2, 6), m = nz(-9, 9), e = a + "x(" + lin(1, m) + ")";
return QX(FAC + M(P2([a, a * m, 0])) + ".", e, "product", "Mise en évidence de " + M(a + "x") + " : " + M(e) + ".",
{ ctx: "mise-en-evidence", guide: [GX("Facteur commun", a + "x", M(a + "x") + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX("x(" + a + "x" + (a * m < 0 ? "-" + -a * m : "+" + a * m) + ")", "On peut encore sortir " + a + " : factorise au maximum."), TX(a + "(x^2" + (m < 0 ? "-" + -m : "+" + m) + ")", "x aussi est commun aux deux termes.")] }); },
() => { const a = R.int(1, 6), k = R.int(1, 9), e = co(a) + "(x-" + k + ")(x+" + k + ")";
return QX(FAC + M(P2([a, 0, -a * k * k])) + ".", e, "product", (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "différence de carrés " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + (a > 1 ? " : " + M(a + "(x - " + k + ")(x + " + k + ")") : "") + ".",
{ ctx: "diff-carres", guide: [GS("Quel nombre au carré donne " + M(k * k) + " ?", k, M(k) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX(co(a) + "(x-" + k + ")^2", "x² − " + k * k + " = (x − " + k + ")(x + " + k + ") : différence de carrés, pas un carré."), ...(a > 1 ? [TX("(" + a + "x-" + a * k + ")(x+" + k + ")", "Mets d'abord " + a + " en évidence pour factoriser au maximum.")] : [])] }); },
() => { const k = nz(-8, 8), a = pk([1, 1, 2, 3]), e = co(a) + "(x" + (k < 0 ? "-" + -k : "+" + k) + ")^2";
return QX(FAC + M(P2([a, 2 * a * k, a * k * k])) + ".", e, "product", (a > 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "identité " + M("A^2 + 2AB + B^2 = (A + B)^2") + " : " + M(co(a) + "(" + xm(-k) + ")^2") + ".",
{ ctx: "carre-parfait", guide: [GS("Le terme constant (" + M(k * k) + ") est le carré de… (avec le signe du terme en x) ?", k, M(k) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX(co(a) + "(x" + (k < 0 ? "+" + -k : "-" + k) + ")^2", "Le signe dans la parenthèse est celui du terme en x."), TX(co(a) + "(x-" + Math.abs(k) + ")(x+" + Math.abs(k) + ")", "Ce n'est pas une différence de carrés : il y a un terme en x.")] }); },
],
2: [
() => { const p = nz(-7, 7), q = nz(-7, 7), a = pk([1, 1, 2, 3, -1]); if (p === q || p === -q) return null; const cs = pscale(pmul([1, -p], [1, -q]), a), e = co(a) + "(" + xm(p) + ")(" + xm(q) + ")";
return QX(FAC + M(P2(cs)) + ".", e.replace(/ /g, ""), "product", (a !== 1 ? "Mise en évidence de " + M(a) + ", puis " : "") + "deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q) + ". " + M(e) + ".",
{ ctx: "somme-produit", guide: [GSet("Zéros du trinôme ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(co(a) + "(" + xm(-p) + ")(" + xm(-q) + ")".replace(/ /g, ""), "Zéro p ↔ facteur (x − p) : le signe s'inverse.")] }); },
() => { const a = pk([2, 3, 4]), b = nz(-5, 5), c = R.int(1, 7), e = "(" + lin(a, b - c) + ")(" + lin(a, b + c) + ")";
return QX(FAC + M("(" + lin(a, b) + ")^2 - " + c * c) + ".", e.replace(/ /g, ""), "product", "Différence de carrés " + M("A^2 - B^2 = (A - B)(A + B)") + " avec " + M("A = " + lin(a, b)) + " et " + M("B = " + c) + " : " + M(e) + ".",
{ ctx: "diff-carres-bloc", guide: [GS(M("B") + " (" + M("B^2 = " + c * c) + ") ?", c, M(c) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(" + lin(a, b) + "-" + c + ")^2", "A² − B² = (A − B)(A + B), pas (A − B)².")] }); },
() => { const a = R.int(2, 5), p = nz(-6, 6), r = pk([1, 2, 3]) * pk([1, -1]), e = a + "x(x-" + Math.abs(r) + ")(x+" + Math.abs(r) + ")";
return QX(FAC + M(P2([a, 0, -a * r * r, 0])) + ".", e, "product", "Mise en évidence de " + M(a + "x") + " : " + M(a + "x(x^2 - " + r * r + ")") + ", puis différence de carrés : " + M(e) + ".",
{ ctx: "evidence-puis-diff", guide: [GX("Après la mise en évidence de " + M(a + "x"), a + "x(x^2-" + r * r + ")", M(a + "x(x^2 - " + r * r + ")") + "."), GX("Factorisation complète", e, M(e) + ".")], traps: [TX(a + "x(x^2-" + r * r + ")", "On peut encore factoriser x² − " + r * r + " (différence de carrés).")] }); },
],
3: [
() => { const p = nz(-5, 5), q = R.int(1, 5); if (Math.abs(p) === q) return null; const e = "(" + lin(1, p) + ")(x-" + q + ")(x+" + q + ")";
return QX(FAC + M(P2([1, p, -q * q, -p * q * q])) + ".", e.replace(/ /g, ""), "product", "Groupements : " + M("x^2(" + lin(1, p) + ") - " + q * q + "(" + lin(1, p) + ") = (" + lin(1, p) + ")(x^2 - " + q * q + ")") + ", puis différence de carrés.",
{ ctx: "groupement", guide: [GX("Après groupement", "(" + lin(1, p).replace(/ /g, "") + ")(x^2-" + q * q + ")", M("(" + lin(1, p) + ")(x^2 - " + q * q + ")") + "."), GX("Factorisation complète", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(" + lin(1, p).replace(/ /g, "") + ")(x^2-" + q * q + ")", "x² − " + q * q + " se factorise encore.")] }); },
() => { let a, b, c, e; do { a = R.int(2, 4); b = nz(-5, 5); c = R.int(1, 3); e = nz(-5, 5); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(e)) !== 1 || a * e === b * c); const f = "(" + lin(a, b) + ")(" + lin(c, e) + ")";
return QX(FAC + M(P2(pmul([a, b], [c, e]))) + ".", f.replace(/ /g, ""), "product", "Zéros " + M(fT(-b / a)) + " et " + M(fT(-e / c)) + " (discriminant) : " + M(f) + ".",
{ ctx: "non-unitaire", guide: [GSet("Zéros (fractions acceptées) ?", [-b / a, -e / c], M(fT(-b / a)) + " et " + M(fT(-e / c)) + "."), GX("Factorisation", f.replace(/ /g, ""), M(f) + ".")], traps: [TX("(x" + (b < 0 ? "-" + -b : "+" + b) + ")(x" + (e < 0 ? "-" + -e : "+" + e) + ")", "Le coefficient de x² n'est pas 1 : vérifie en développant.")] }); },
() => { const k = pk([1, 2, 3]), e = "(x-" + k + ")(x+" + k + ")(x^2+" + k * k + ")";
return QX(FAC + M("x^4 - " + k ** 4) + ".", e, "product", M("x^4 - " + k ** 4 + " = (x^2 - " + k * k + ")(x^2 + " + k * k + ")") + ", et " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " ; " + M("x^2 + " + k * k) + " ne se factorise pas.",
{ ctx: "x4", guide: [GX("Première différence de carrés", "(x^2-" + k * k + ")(x^2+" + k * k + ")", M("(x^2 - " + k * k + ")(x^2 + " + k * k + ")") + "."), GX("Factorisation complète", e, M(e) + ".")], traps: [TX("(x^2-" + k * k + ")(x^2+" + k * k + ")", "x² − " + k * k + " se factorise encore.")] }); },
],
};


const TF = {
1: [
() => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q || p === -q) return null; const e = "(" + xm(p) + ")(" + xm(q) + ")";
return QX("Factorise : " + M(P2([1, -(p + q), p * q])) + ".", e.replace(/ /g, ""), "product", "Deux nombres de somme " + M(p + q) + " et de produit " + M(p * q) + " : les zéros " + M(p) + " et " + M(q) + ". " + M(e) + ".",
{ ctx: "unitaire", guide: [GS("Plus petit zéro ?", Math.min(p, q), M(Math.min(p, q)) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(("(" + xm(-p) + ")(" + xm(-q) + ")").replace(/ /g, ""), "Zéro p ↔ facteur (x − p).")] }); },
() => { const p = nz(-6, 6), e = "(" + xm(p) + ")^2";
return QX("Factorise : " + M(P2([1, -2 * p, p * p])) + ".", e.replace(/ /g, ""), "product", "Un seul zéro (double) : " + M(p) + ". " + M(e) + ".",
{ ctx: "double", guide: [GS("Zéro double ?", p, M(p) + "."), GX("Factorisation", e.replace(/ /g, ""), M(e) + ".")], traps: [TX(("(" + xm(p) + ")(" + xm(-p) + ")").replace(/ /g, ""), "Développe pour vérifier : ce serait x² − " + p * p + ".")] }); },
() => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q || p === -q) return null;
return QSet("Quels sont les zéros de " + M(P2([1, -(p + q), p * q])) + " ?", [p, q], M(P2([1, -(p + q), p * q]) + " = (" + xm(p) + ")(" + xm(q) + ")") + " : zéros " + M(p) + " et " + M(q) + ".",
{ ctx: "zeros", guide: [GS("Produit des zéros ?", p * q, M(p * q) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Les zéros sont p et q quand le trinôme vaut (x − p)(x − q).")] }); },
],
2: [
() => { const a = pk([2, 3, -1, -2]), p = nz(-6, 6), q = nz(-6, 6); if (p === q) return null; const e = (a === -1 ? "-" : a + "*") + "(" + xm(p) + ")*(" + xm(q) + ")";
return QX("Factorise : " + M(P2([a, -a * (p + q), a * p * q])) + ".", e.replace(/ /g, ""), "product", "Zéros " + M(p) + " et " + M(q) + " : " + M(fx(a, p, q)) + ".",
{ ctx: "coef-a", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GX("Factorisation (n'oublie pas " + M("a") + ")", e.replace(/ /g, ""), M(fx(a, p, q)) + ".")], traps: [TX(("(" + xm(p) + ")(" + xm(q) + ")").replace(/ /g, ""), "N'oublie pas le coefficient " + a + " devant les parenthèses.")] }); },
() => { const a = pk([2, 3]), n = pk([1, -1, a === 2 ? 3 : 2, a === 2 ? -3 : -2]), q = nz(-6, 6), e = "(" + a + "x" + (n > 0 ? "-" + n : "+" + -n) + ")(" + xm(q).replace(/ /g, "") + ")";
return QX("Factorise : " + M(P2([a, -n - a * q, n * q])) + ".", e, "product", "Zéros " + M(fT(n / a)) + " et " + M(q) + " : " + M(a + "(x - " + (n < 0 ? "(" + fT(n / a) + ")" : fT(n / a)) + ")(" + xm(q) + ") = " + e) + ".",
{ ctx: "zero-fraction", guide: [GSet("Zéros (fraction acceptée) ?", [n / a, q], M(fT(n / a)) + " et " + M(q) + "."), GX("Factorisation", e, M(e) + ".")], traps: [TX("(x" + (n > 0 ? "-" + n : "+" + -n) + ")(" + xm(q).replace(/ /g, "") + ")", "Développe pour vérifier : le coefficient de x² doit être " + a + ".")] }); },
() => { const a = pk([2, 3, -1, 4]), p = nz(-5, 5), q = nz(-5, 5); if (p === q) return null;
return QX("Un trinôme a pour coefficient dominant " + M(a) + " et pour zéros " + M(p) + " et " + M(q) + ". Écris-le sous forme développée.", P2([a, -a * (p + q), a * p * q]), "expanded", M(fx(a, p, q) + " = " + P2([a, -a * (p + q), a * p * q])) + ".",
{ ctx: "reconstruire", guide: [GX("Forme factorisée", (a === -1 ? "-" : a + "*") + "(" + xm(p).replace(/ /g, "") + ")*(" + xm(q).replace(/ /g, "") + ")", M(fx(a, p, q)) + "."), GX("Forme développée", P2([a, -a * (p + q), a * p * q]), M(P2([a, -a * (p + q), a * p * q])) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "N'oublie pas le coefficient " + a + "."), TX(P2([a, a * (p + q), a * p * q]), "Zéro p ↔ facteur (x − p).")] }); },
],
3: [
() => { let a, b, c, d; do { a = pk([2, 3]); b = nz(-3, 3); c = pk([2, 3, 5]); d = nz(-4, 4); } while (gcd(a, Math.abs(b)) !== 1 || gcd(c, Math.abs(d)) !== 1 || a * d === b * c); const e = "(" + lin(a, b) + ")(" + lin(c, d) + ")";
return QX("Factorise : " + M(P2(pmul([a, b], [c, d]))) + ".", e.replace(/ /g, ""), "product", "Zéros " + M(fT(-b / a)) + " et " + M(fT(-d / c)) + " (discriminant) : " + M(e) + ".",
{ ctx: "deux-fractions", guide: [GSet("Zéros (fractions acceptées) ?", [-b / a, -d / c], M(fT(-b / a)) + " et " + M(fT(-d / c)) + "."), GX("Factorisation à coefficients entiers", e.replace(/ /g, ""), M(e) + ".")], traps: [TX("(x" + (b < 0 ? "-" + -b : "+" + b) + ")(x" + (d < 0 ? "-" + -d : "+" + d) + ")", "Le coefficient de x² vaut " + a * c + " : vérifie en développant.")] }); },
() => { const a = pk([2, 3, 4]), p = nz(-5, 5), e = a + "*(" + xm(p).replace(/ /g, "") + ")^2";
return QX("Factorise : " + M(P2([a, -2 * a * p, a * p * p])) + ".", e, "product", "Mise en évidence de " + M(a) + ", puis carré parfait : " + M(a + "(" + xm(p) + ")^2") + ".",
{ ctx: "double-coef", guide: [GX("Après la mise en évidence de " + M(a), "x^2" + (p > 0 ? "-" + 2 * p : "+" + -2 * p) + "*x+" + p * p, M(P2([1, -2 * p, p * p])) + "."), GX("Factorisation", e, M(a + "(" + xm(p) + ")^2") + ".")], traps: [TX("(" + a + "x" + (p > 0 ? "-" + p : "+" + -p) + ")^2", "(" + a + "x − …)² donnerait " + a * a + "x² : sors " + a + " en facteur.")] }); },
() => { const p = nz(-6, 6), q = nz(-6, 6), b = -(p + q), c = p * q; if (p === q) return null; const nb = R.int(0, 2), cc = nb === 0 ? Math.floor(b * b / 4) + R.int(1, 5) : nb === 1 ? b * b / 4 : c; if (nb === 1 && b % 2) return null;
return QN("Combien de zéros a le trinôme " + M(P2([1, b, cc])) + " ?", nb === 0 ? 0 : nb === 1 ? 1 : 2, M("\\Delta = " + par(b) + "^2 - 4 \\cdot " + par(cc) + " = " + (b * b - 4 * cc)) + " : " + (nb === 0 ? "négatif, aucun zéro (il ne se factorise pas)." : nb === 1 ? "nul, un zéro double." : "positif, deux zéros."),
{ ctx: "discriminant", guide: [GS(M("\\Delta = b^2 - 4ac") + " = ?", b * b - 4 * cc, M(b * b - 4 * cc) + "."), GS("Nombre de zéros ?", nb === 0 ? 0 : nb === 1 ? 1 : 2, "Selon le signe de Δ.")], traps: [TR(nb === 2 ? 0 : 2, "Δ > 0 : deux zéros ; Δ = 0 : un ; Δ < 0 : aucun."), TR(nb === 1 ? 2 : 1, "Regarde le signe de Δ.")] }); },
],
};


const F2 = {
1: [
() => { const p = nz(-6, 6), q = nz(-6, 6), a0 = pk([1, -1, 2, -2, 3]); if (p === q) return null;
return QSet("Détermine les zéros de " + M("f(x) = " + P2([a0, -a0 * (p + q), a0 * p * q])) + ".", [p, q], M("f(x) = " + fx(a0, p, q)) + " : zéros " + M(p) + " et " + M(q) + ".",
{ ctx: "zeros", guide: [GS("Somme des zéros (" + M("-\\frac{b}{a}") + ") ?", p + q, M(p + q) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes : (x − p) s'annule en p.")] }); },
() => { const h = nz(-5, 5), k = nz(-6, 6), a = pk([1, -1, 2, -3]);
return QP("Quel est le sommet de la parabole " + M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k)) + " ? Réponds « x ; y ».", [h, k], "Forme canonique " + M("a(x - h)^2 + k") + " : sommet " + M("(" + h + " ; " + k + ")") + ".",


{ ctx: "sommet-canon", hint: "Forme canonique a(x − h)² + k : le sommet est (h ; k). Dans (" + xm(h) + ")², h = " + h + " (signe contraire de celui écrit) ; k = " + k + " se lit tel quel.",
guide: [GS("Abscisse du sommet (" + M("h") + ") ?", h, M(h) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "Dans (x − h)², le sommet a pour abscisse h : (" + xm(h) + ") → " + h + "."), TP([h, -k], "Le + k ou − k se lit tel quel."), TP([-h, -k], "Les deux signes sont inversés : h a le signe contraire de celui écrit dans (" + xm(h) + ")², k garde le sien.")] }); },
() => { const p = nz(-5, 5), q = nz(-5, 5), a = pk([1, -1, 2, -2]); if (p === q || p * q === 0) return null;
return QN("Quelle est l'ordonnée à l'origine de la parabole " + M("f(x) = " + fx(a, p, q)) + " ?", a * p * q, M("f(0) = " + co(a) + "(" + -p + ")(" + -q + ") = " + a * p * q) + ".",
{ ctx: "ordonnee", guide: [GS(M("f(0)") + " = ?", a * p * q, M(a * p * q) + ".")], traps: [TR(p * q, "N'oublie pas le coefficient " + a + "."), TR(-a * p * q, "(0 − " + p + ")(0 − " + q + ") = " + p * q + ".")] }); },
],
2: [
() => { const h = nz(-4, 4), k = R.int(-6, 6), a = pk([1, -1, 2, -2, 3]);
return QP("Détermine le sommet de la parabole " + M("f(x) = " + P2([a, -2 * a * h, a * h * h + k])) + ". Réponds « x ; y ».", [h, k], M("x_S = -\\frac{b}{2a} = -\\frac{" + -2 * a * h + "}{" + 2 * a + "} = " + h) + " ; " + M("y_S = f(" + h + ") = " + k) + ".",
{ ctx: "sommet-dev", guide: [GS(M("x_S = -\\frac{b}{2a}") + " ?", h, M(h) + "."), GS(M("y_S = f(x_S)") + " ?", k, M(k) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "\\(x_S = −b ÷ (2a)\\) : attention au signe."), TP([h, a * h * h + k], "\\(y_S = f(" + h + ")\\), pas le terme constant.")] }); },
() => { let p, q, a; do { a = pk([2, 3, -2]); p = nz(-5, 5); q = nz(-5, 5); } while (p === q);
return QSet("Résous " + M(P2([a, -a * (p + q), a * p * q]) + " = 0") + ".", [p, q], "On divise par " + M(a) + " : " + M(P2([1, -(p + q), p * q]) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "equation-a", guide: [GX("Après division par " + M(a), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
() => { const h = nz(-4, 4), k = nz(-8, 8), a = pk([1, -1, 2, -2]), up = a > 0;
return QN("Quelle est la valeur " + (up ? "minimale" : "maximale") + " de " + M("f(x) = " + P2([a, -2 * a * h, a * h * h + k])) + " ?", k, "Sommet en " + M("x = " + h) + " ; " + M("f(" + h + ") = " + k) + " ; la parabole est tournée vers le " + (up ? "haut : c'est un minimum" : "bas : c'est un maximum") + ".",
{ ctx: up ? "min" : "max", guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GS("Valeur " + (up ? "minimale" : "maximale") + " ?", k, M(k) + ".")], traps: [TR(h, "La valeur est une ordonnée : calcule f(" + h + ")."), TR(a * h * h + k, "Ça, c'est f(0) ; le " + (up ? "minimum" : "maximum") + " est au sommet.")] }); },
],
3: [
() => { const a = pk([-2, 2, 3, -3, -1]), b = nz(-7, 7), c = R.int(-5, 5), xs = -b / (2 * a), ys = a * xs * xs + b * xs + c; if (Number.isInteger(xs)) return null;
return QP("Détermine le sommet de " + M("f(x) = " + P2([a, b, c])) + ". Réponds « x ; y » (fractions acceptées).", [xs, ys], M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + fT(xs)) + " ; " + M("y_S = f(x_S) = " + fT(ys)) + ".",
{ ctx: "sommet-frac", guide: [GS(M("x_S") + " (fraction) ?", xs, M(fT(xs)) + "."), GS(M("y_S") + " (fraction) ?", ys, M(fT(ys)) + "."), GP("Sommet ?", [xs, ys], M("(" + fT(xs) + " ; " + fT(ys) + ")") + ".")], traps: [TP([-xs, ys], "\\(x_S = −b ÷ (2a)\\)."), TP([xs, c], "\\(y_S = f(x_S)\\), pas c.")] }); },
() => { const b = 2 * nz(-6, 6), c = b * b / 4;
return QN("Pour quelle valeur de " + M("c") + " la parabole " + M("y = " + P2([1, b, 0]) + " + c") + " touche-t-elle l'axe des " + M("x") + " en un seul point ?", c, "Un seul zéro : " + M("\\Delta = " + b * b + " - 4c = 0") + ", donc " + M("c = " + c) + ".",
{ ctx: "tangent-axe", guide: [GS(M("\\Delta = b^2 - 4c") + " doit valoir… ?", 0, "0 (un seul zéro)."), GS(M("c") + " ?", c, M(b * b + " : 4 = " + c) + ".")], traps: [TR(b * b, "Δ = b² − 4c = 0 donne c = b² ÷ 4."), TR(b / 2, "Ça, c'est le zéro double (au signe près) ; on demande c.")] }); },
() => { const a = pk([1, 2, -1]), h = nz(-4, 4), d = R.int(1, 4), k = -a * d * d;
return QSet("Une parabole a pour sommet " + M("S(" + h + " ; " + k + ")") + " et coefficient " + M("a = " + a) + ". Quels sont ses zéros ?", [h - d, h + d], M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k) + " = 0 \\iff (" + xm(h) + ")^2 = " + d * d) + " : " + M("x = " + h + " \\pm " + d) + ", donc " + M("x = " + (h - d)) + " ou " + M("x = " + (h + d)) + ".",
{ ctx: "zeros-sommet", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(d * d) + "."), GSet("Zéros ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([-d, d], "Les zéros sont symétriques autour de " + h + ", pas de 0."), TSet([h + d], "Il y a deux zéros, symétriques par rapport au sommet.")] }); },
],
};


const FF = {
1: [
() => { const a = pk([1, 2, -1, -2, 3]), h = nz(-4, 4), k = nz(-6, 6), cs = [a, -2 * a * h, a * h * h + k];
return QX(DEV + M(co(a) + "(" + xm(h) + ")^2" + sg(k)) + ".", P2(cs), "expanded", M("(" + xm(h) + ")^2 = " + P2([1, -2 * h, h * h])) + ", fois " + M(a) + ", plus " + M(k) + " : " + M(P2(cs)) + ".",
{ ctx: "canon-dev", guide: [GX("Développe " + M("(" + xm(h) + ")^2"), P2([1, -2 * h, h * h]), M(P2([1, -2 * h, h * h])) + "."), GX("Résultat", P2(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -2 * a * h, a * h * h + a * k]), "Le " + k + " est hors de la parenthèse : il n'est pas multiplié par " + a + "."), TX(P2([a, 0, a * h * h + k]), "(x − h)² contient le double produit −2hx.")] }); },
() => { const h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), k = nz(-6, 6);
return QN("Pour " + M("f(x) = (" + xm(h) + ")^2" + sg(k)) + ", que vaut " + M("h") + " dans la forme " + M("(x - h)^2 + k") + " ?", h, M(xm(h) + " = x - " + par(h)) + " : " + M("h = " + h) + ".",
{ ctx: "lire-h", guide: [GS(M("h") + " ?", h, M(h) + ".")], traps: [TR(-h, M(xm(h)) + " = x − (" + h + ")."), TR(k, "Ça, c'est k.")] }); },
() => { const h = nz(-5, 5), k = nz(-8, 8);
return QN("On écrit " + M(P2([1, -2 * h, h * h + k])) + " sous la forme " + M("(x - h)^2 + k") + ". Que vaut " + M("k") + " ?", k, M("h = " + h) + " et " + M("(" + xm(h) + ")^2 = " + P2([1, -2 * h, h * h])) + ", donc " + M("k = " + (h * h + k) + " - " + h * h + " = " + k) + ".",
{ ctx: "lire-k", guide: [GS(M("h") + " (moitié du coefficient de x, au signe près) ?", h, M(h) + "."), GS(M("k") + " ?", k, M(k) + ".")], traps: [TR(h * h + k, "Il faut retirer " + h * h + " (le carré de h)."), TR(h * h + k + h * h, "(x − h)² apporte +" + h * h + " : on le soustrait.")] }); },
],
2: [
() => { const a = pk([1, 2, -1, -2, 3]), p = R.int(-5, 3), q = p + 2 * R.int(1, 3), h = (p + q) / 2, k = -a * ((q - p) / 2) ** 2; if (p === 0 || q === 0) return null;
return QN("Soit " + M("f(x) = " + fx(a, p, q)) + ". Dans la forme canonique " + M("a(x - h)^2 + k") + ", que vaut " + M("k") + " ?", k, "Le sommet est au milieu des zéros : " + M("h = " + h) + ". " + M("k = f(" + h + ") = " + k) + ".",
{ ctx: "fact-k", guide: [GS(M("h") + " (milieu des zéros) ?", h, M("\\frac{" + p + " + " + par(q) + "}{2} = " + h) + "."), GS(M("k = f(h)") + " ?", k, M(k) + ".")], traps: [TR(a * p * q, "Ça, c'est f(0)."), TR(-k, "Attention aux signes dans f(" + h + ").")] }); },
() => { const a = pk([1, -1, 2]), p = R.int(-5, 2), q = p + 2 * R.int(1, 3), h = (p + q) / 2, k = -a * ((q - p) / 2) ** 2;
return QP("Quel est le sommet de " + M("f(x) = " + fx(a, p, q)) + " ? Réponds « x ; y ».", [h, k], "Milieu des zéros : " + M("h = " + h) + " ; " + M("f(" + h + ") = " + k) + ".",
{ ctx: "fact-sommet", guide: [GS(M("h") + " ?", h, M(h) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "Les zéros sont " + p + " et " + q + " (signes inversés dans les parenthèses)."), TP([h, -k], "Calcule f(" + h + ") avec les signes.")] }); },
() => { const a = pk([2, 3, -2]), h = nz(-4, 4), k = nz(-8, 8), cs = [a, -2 * a * h, a * h * h + k];
return QN("On écrit " + M(P2(cs)) + " sous la forme " + M(a + "(x - h)^2 + k") + ". Que vaut " + M("k") + " ?", k, M("h = -\\frac{" + cs[1] + "}{" + 2 * a + "} = " + h) + " ; " + M("k = f(" + h + ") = " + k) + ".",
{ ctx: "dev-k-a", guide: [GS(M("h = -\\frac{b}{2a}") + " ?", h, M(h) + "."), GS(M("k = f(h)") + " ?", k, M(k) + ".")], traps: [TR(cs[2] - h * h, "Avec a = " + a + " : k = c − a·h² = " + cs[2] + " − " + a * h * h + "."), TR(cs[2], "Ça, c'est f(0).")] }); },
],
3: [
() => { const a = pk([2, -1, 3]), p = nz(-5, 5), q = nz(-5, 5), cs = [a, -a * (p + q), a * p * q];
return QX(DEV + M(fx(a, p, q)) + ".", P2(cs), "expanded", M("(" + xm(p) + ")(" + xm(q) + ") = " + P2([1, -(p + q), p * q])) + ", fois " + M(a) + " : " + M(P2(cs)) + ".",
{ ctx: "fact-dev", guide: [GX("D'abord " + M("(" + xm(p) + ")(" + xm(q) + ")"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GX("Fois " + M(a), P2(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -(p + q), p * q]), "Le coefficient " + a + " multiplie tous les termes."), TX(P2([a, -a * (p + q), -a * p * q]), (p > 0 ? "(−" + p + ")" : String(-p)) + " · " + (q > 0 ? "(−" + q + ")" : String(-q)) + " = " + p * q + ".")] }); },
() => { const a = pk([1, 2, -1, -2]), h = nz(-4, 4), d = R.int(1, 4), k = -a * d * d;
return QSet("Quels sont les zéros de " + M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k)) + " ?", [h - d, h + d], M("(" + xm(h) + ")^2 = " + d * d) + " : " + M(xm(h) + " = \\pm " + d) + ", donc " + M(h - d) + " et " + M(h + d) + ".",
{ ctx: "canon-zeros", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(-k + " : " + par(a) + " = " + d * d) + "."), GSet("Zéros ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([h + d], "Deux solutions : " + xm(h) + " = " + d + " ou −" + d + "."), TSet([-h - d, -h + d], "Attention au signe de h.")] }); },
() => { const a = pk([2, -2, 3]), h = nz(-4, 4), k = nz(-9, 9), cs = [a, -2 * a * h, a * h * h + k];
return QP("Écris " + M(P2(cs)) + " sous forme canonique " + M("a(x - h)^2 + k") + " et donne le couple « h ; k ».", [h, k], M(P2(cs) + " = " + a + "(" + xm(h) + ")^2" + sg(k)) + " : " + M("h = " + h) + ", " + M("k = " + k) + ".",
{ ctx: "canon-couple", guide: [GS(M("h") + " ?", h, M(h) + "."), GS(M("k") + " ?", k, M(k) + "."), GP("Couple ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([-h, k], "h = −b ÷ (2a)."), TP([h, cs[2] - h * h], "k = f(h) = c − a·h².")] }); },
],
};

const PROBS = {
polyop: [() => P("A(x) = (x + 3)² et B(x) = (x − 1)(x + 1).", [["a) Coefficient de x dans A", 6], ["b) Terme constant de A − B", 10], ["c) A(2) − B(2)", 22]], ["(x + 3)² = x² + 6x + 9.", "A − B = 6x + 10."], "a) 6 ; b) " + M("9 - (-1) = 10") + " ; c) " + M("25 - 3 = 22") + ".")],
factor2: [() => P("f(x) = 2x³ − 18x.", [["a) Coefficient mis en évidence (avec x) : quel nombre ?", 2], ["b) Nombre de facteurs du 1er degré après factorisation complète", 3], ["c) Plus grand zéro", 3]], ["2x(x² − 9).", "x² − 9 = (x − 3)(x + 3)."], "a) 2 (2x en évidence) ; b) " + M("2x(x - 3)(x + 3)") + " : 3 facteurs ; c) 3.")],
trinfact: [() => P("f(x) = 2x² − 2x − 12.", [["a) Discriminant Δ", 100], ["b) Plus grand zéro", 3], ["c) Plus petit zéro", -2]], ["Δ = 4 + 96.", "x = (2 ± 10) ÷ 4."], "a) 100 ; b) 3 ; c) −2 : " + M("f(x) = 2(x - 3)(x + 2)") + ".")],
f2: [() => P("f(x) = −x² + 4x + 5.", [["a) Abscisse du sommet", 2], ["b) Valeur maximale", 9], ["c) Plus grand zéro", 5]], ["x_S = −4 ÷ (−2).", "f(x) = −(x − 5)(x + 1)."], "a) 2 ; b) " + M("f(2) = 9") + " ; c) 5.")],
f2formes: [() => P("f(x) = x² − 8x + 12.", [["a) h de la forme canonique", 4], ["b) k de la forme canonique", -4], ["c) Plus petit zéro", 2]], ["(x − 4)² = x² − 8x + 16.", "(x − 4)² = 4 ⇔ x − 4 = ±2."], "a) 4 ; b) " + M("12 - 16 = -4") + " ; c) 2 (et 6).")],
};


F2[2].push(() => { const a = R.pick([1, 2, -1, -2]), xs = R.pick([-3, -2, 2, 3, 4]), b = -2 * a * xs, c = R.int(-6, 6), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return QN("Pour " + M("f(x) = " + P2([a, b, c])) + ", " + w + " calcule l'abscisse du sommet : « " + M("x_S = \\frac{b}{2a} = \\frac{" + b + "}{" + 2 * a + "} = " + -xs) + " ». Trouve l'erreur, puis donne " + M("x_S") + ".", xs,
"Erreur : la formule est " + M("x_S = -\\frac{b}{2a}") + ". Ici " + M("x_S = -\\frac{" + b + "}{" + 2 * a + "} = " + xs) + ".",
{ ctx: "erreur", guide: [GS("Formule " + M("x_S = -\\frac{b}{2a}") + " : combien vaut " + M("\\frac{b}{2a}") + " ?", -xs, M(-xs) + "."), GS("Avec le signe moins, " + M("x_S") + " = ?", xs, M(xs) + ".")],
traps: [TRAP(-xs, "C'est le calcul de " + w + " : il manque le signe moins de la formule.")] }); });


const PLf = (fns, pts = [], o = {}) => FIG.plot(fns, pts, Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const dC = (v) => String(v).replace(".", "{,}");
const sqE = (s, h, k) => (s === -1 ? "-" : s === 1 ? "" : s + "*") + "(x" + (h < 0 ? "+" + -h : "-" + h) + ")^2" + (k < 0 ? "-" + -k : "+" + k);
F2[1].push(
() => { const s = pk([1, -1, 0.5, -0.5]), p = R.int(-5, 3), q = p + R.int(2, 6), vy = -s * (q - p) ** 2 / 4; if (q > 5 || Math.abs(vy) > 6 || !p || !q || p === -q) return null;
return QSet("La parabole représente une fonction " + M("f") + ". Lis ses zéros sur le graphique.", [p, q], "La parabole coupe l'axe horizontal en " + M("x = " + p) + " et " + M("x = " + q) + " : ce sont les zéros de " + M("f") + ".",
{ ctx: "zeros-lus", fig: PLf([{ f: (x) => s * (x - p) * (x - q) }], [], { yr: [-7, 7] }), guide: [GS("Les zéros sont les abscisses des points où la courbe coupe l'axe HORIZONTAL. Le plus petit ?", p, M(p) + "."), GSet("Les deux zéros ?", [p, q], M(p) + " et " + M(q) + ".")],
traps: [TSet([-p, -q], "Lis les abscisses avec leur signe : à gauche de l'axe vertical, elles sont négatives."), TSet([s * p * q], "Ça, c'est l'ordonnée à l'origine f(0) (axe vertical). Les zéros se lisent sur l'axe horizontal."), TSet([q], "Il y a deux zéros.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5, 2, -2]), h = nz(-4, 4), k = nz(-5, 5); if (Math.abs(h) === Math.abs(k) || (s > 0 && k > 3) || (s < 0 && k < -3)) return null;
return QP("La parabole représente une fonction " + M("f") + ". Lis les coordonnées de son sommet. Réponds « x ; y ».", [h, k], "Le sommet est le point " + (s > 0 ? "le plus bas" : "le plus haut") + " de la parabole : " + M("S(" + h + " ; " + k + ")") + ".",
{ ctx: "sommet-lu", fig: PLf([{ f: (x) => s * (x - h) ** 2 + k }]), guide: [GS("Sommet = point " + (s > 0 ? "le plus bas" : "le plus haut") + ". Son abscisse (axe horizontal) ?", h, M(h) + "."), GP("Son ordonnée, puis le sommet « x ; y » ?", [h, k], M("(" + h + " ; " + k + ")") + ".")],
traps: [TP([k, h], "Abscisse d'abord (axe horizontal), puis ordonnée."), TP([-h, k], "Le sommet est " + (h < 0 ? "à gauche" : "à droite") + " de l'axe vertical : vérifie le signe de l'abscisse."), TP([h, -k], "Le sommet est " + (k < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); },
);
F2[2].push(
() => { const s = pk([1, -1]), h = nz(-3, 3), k = s > 0 ? R.int(-5, -1) : R.int(1, 5), e = sqE(s, h, k);
return QX("La parabole a pour expression " + M("f(x) = (x - h)^2 + k") + " ou " + M("f(x) = -(x - h)^2 + k") + ". Lis son sommet et son orientation, puis écris " + M("f(x)") + ".", e, null, "Sommet lu " + M("S(" + h + " ; " + k + ")") + ", parabole tournée vers le " + (s > 0 ? "haut (signe +)" : "bas (signe −)") + " : " + M("f(x) = " + (s < 0 ? "-" : "") + "(" + xm(h) + ")^2" + sg(k)) + ".",
{ ctx: "canonique-lue", fig: PLf([{ f: (x) => s * (x - h) ** 2 + k }]), guide: [GS("Abscisse du sommet ?", h, M(h) + "."), GS("Ordonnée du sommet ?", k, M(k) + "."), GX("Tournée vers le " + (s > 0 ? "haut" : "bas") + " : " + M("f(x)") + " = ?", e, M("f(x) = " + (s < 0 ? "-" : "") + "(" + xm(h) + ")^2" + sg(k)) + ".")],
traps: [TX(sqE(s, -h, k), "Dans (x − h)², h est l'abscisse du sommet : sommet en " + h + " donne (" + xm(h) + ")²."), TX(sqE(-s, h, k), "La parabole est tournée vers le " + (s > 0 ? "haut : coefficient positif." : "bas : signe − devant la parenthèse.")), TX(sqE(s, h, -k), "k est l'ordonnée du sommet, avec son signe.")] }); },
() => { const s = pk([1, -1, 0.5, -0.5]); let p, q; do { p = R.int(-5, 2); q = p + pk([1, 3, 5]); } while (q > 5); const ax = (p + q) / 2, vy = -s * ((q - p) / 2) ** 2; if (Math.abs(vy) > 6.5) return null;
return QN("Lis les deux zéros de la parabole, puis donne l'abscisse de son axe de symétrie (nombre décimal).", ax, "Zéros lus : " + M(p) + " et " + M(q) + ". L'axe de symétrie passe au milieu : " + M("x = \\frac{" + p + " + " + (q < 0 ? "(" + q + ")" : q) + "}{2} = " + dC(ax)) + ".",
{ ctx: "axe-sym", fig: PLf([{ f: (x) => s * (x - p) * (x - q) }], [], { yr: [-7, 7] }), guide: [GS("Plus petit zéro ?", p, M(p) + "."), GS("Plus grand zéro ?", q, M(q) + "."), GS("Milieu des deux (moyenne) ?", ax, M(dC(ax)) + ".")],
traps: [TR(p + q, "Divise la somme des zéros par 2 (milieu)."), TR(vy, "Ça, c'est l'ordonnée du sommet ; l'axe de symétrie est vertical, on donne son abscisse."), TR((q - p) / 2, "Le milieu, c'est la moyenne (somme ÷ 2), pas la demi-différence.")] }); },
);
F2[3].push(
() => { const a = pk([2, -2, 3, -3, 0.5, -0.5]), d = Math.abs(a) === 0.5 ? 2 : Math.abs(a) === 3 ? 1 : pk([1, 2]), h = R.int(-3, 2), k = a > 0 ? R.int(-5, -1) : R.int(1, 5), P = [h + d, k + a * d * d]; if (Math.abs(P[1]) > 6 || P[0] > 5) return null;
return QN("La parabole a pour sommet " + M("S") + " et passe par le point " + M("P") + " (marqués). Elle a pour expression " + M("f(x) = a(x - h)^2 + k") + ". Lis les coordonnées de " + M("S") + " et " + M("P") + ", puis trouve " + M("a") + (Number.isInteger(a) ? "." : " (fraction ou décimal accepté)."), a,
"Sommet lu " + M("S(" + h + " ; " + k + ")") + ", point " + M("P(" + P[0] + " ; " + P[1] + ")") + ". " + M(P[1] + " = a(" + P[0] + " - " + par(h) + ")^2 + " + par(k)) + ", soit " + M((P[1] - k) + " = " + d * d + "a") + " et " + M("a = " + fT(a)) + ".",
{ ctx: "a-sommet-point", fig: PLf([{ f: (x) => a * (x - h) ** 2 + k }], [[h, k, "S"], [P[0], P[1], "P"]]), guide: [GS("Écart horizontal entre " + M("S") + " et " + M("P") + " ?", d, M(d) + "."), GS("Écart vertical (de " + M("S") + " à " + M("P") + ", négatif si on descend) ?", a * d * d, M(a * d * d) + "."), GS(M("a") + " = écart vertical ÷ (écart horizontal)² ?", a, M(fT(a)) + ".")],
traps: d > 1 ? [TR(a * d * d, "Il faut diviser par (écart horizontal)² = " + d * d + "."), TR(a * d, "On divise par le CARRÉ de l'écart horizontal : " + d * d + "."), TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0."))] : [TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0.")), TR(P[1], "Ça, c'est l'ordonnée de P ; a se calcule avec l'écart à partir du sommet."), TR(1 / a, "a = écart vertical ÷ (écart horizontal)², pas l'inverse.")] }); },
() => { const a = pk([2, -2, 0.5, -0.5, 1.5, -1.5]); let p, q; do { p = nz(-4, 3); q = nz(-3, 4); } while (p >= q); const f0 = a * p * q, vy = -a * ((q - p) / 2) ** 2; if (!Number.isInteger(f0) || Math.abs(f0) < 2 || Math.abs(f0) > 6 || Math.abs(vy) > 8) return null;
return QN("La parabole a pour expression " + M("f(x) = a(x - x_1)(x - x_2)") + ". Lis ses zéros " + M("x_1") + ", " + M("x_2") + " et son ordonnée à l'origine (point marqué), puis trouve " + M("a") + (Number.isInteger(a) ? "." : " (fraction ou décimal accepté)."), a,
"Zéros lus : " + M(p) + " et " + M(q) + " ; " + M("f(0) = " + f0) + ". Or " + M("f(0) = a \\cdot " + par(-p) + " \\cdot " + par(-q) + " = " + p * q + "a") + ", donc " + M("a = \\frac{" + f0 + "}{" + p * q + "} = " + fT(a)) + ".",
{ ctx: "a-zeros-f0", fig: PLf([{ f: (x) => a * (x - p) * (x - q) }], [[0, f0, ""]], { yr: [-8, 8], squash: 0.8 }), guide: [GSet("Zéros lus ?", [p, q], M(p) + " et " + M(q) + "."), GS("Ordonnée à l'origine " + M("f(0)") + " (point marqué) ?", f0, M(f0) + "."), GS(M("f(0) = a \\cdot (0 - x_1)(0 - x_2) = " + p * q + "a") + ". Donc " + M("a") + " = ?", a, M(fT(a)) + ".")],
traps: [TR(f0, "f(0) n'est pas a : f(0) = a · x₁ · x₂."), TR(-a, "La parabole est tournée vers le " + (a > 0 ? "haut : a > 0." : "bas : a < 0.")), TR(f0 / (p + q), "f(0) = a · x₁ · x₂ : on divise par le PRODUIT des zéros.")] }); },
);

PO[2].push(() => { let a, b; do { a = R.int(2, 7); b = R.int(2, 7); } while (a === b); const w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
const sq = P2([1, -2 * b, b * b]), op = P2([-1, 2 * b, -b * b]), ans = P2([2 * (a + b), a * a - b * b]), faux = P2([2 * (a - b), a * a + b * b]);
return QX(w + " écrit : « " + M("(x + " + a + ")^2 - (x - " + b + ")^2 = x^2 + " + 2 * a + "x + " + a * a + " - x^2 - " + 2 * b + "x + " + b * b + " = " + faux) + " ». Trouve l'erreur, puis développe et réduis correctement.", ans, "expanded",
"Erreur : le signe moins s'applique à <b>tout</b> le carré. On développe d'abord " + M("(x - " + b + ")^2 = " + sq) + " entre parenthèses, puis on change tous les signes : " + M("-(" + sq + ") = " + op) + ". Donc " + M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + 2 * b + "x - " + b * b + " = " + ans) + ".",
{ ctx: "erreur", guide: [GX("Développe " + M("(x - " + b + ")^2") + " :", sq, M(sq) + "."), GX("Change tous les signes : " + M("-(x - " + b + ")^2") + " = ?", op, M(op) + "."), GX("Ajoute " + M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + " et réduis :", ans, M(ans) + ".")],
traps: [TX(faux, "C'est le résultat de " + w + " : le moins change le signe des trois termes du carré.")] }); });
const ALL = { polyop: PO, factor2: FC, trinfact: TF, f2: F2, f2formes: FF };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
polyop: "Chaque terme multiplie chaque terme ; identités (A ± B)² = A² ± 2AB + B², (A + B)(A − B) = A² − B². Un « − » devant une parenthèse change tous les signes.",
factor2: "Dans l'ordre : mise en évidence, identités (différence de carrés, carré parfait), trinôme (somme-produit), groupements. Recommence tant que c'est possible.",
trinfact: "Zéros x₁ et x₂ (somme-produit ou discriminant) : ax² + bx + c = a(x − x₁)(x − x₂). Δ < 0 : pas de factorisation.",
f2: "Zéros : factorise ou discriminant. Sommet : \\(x_S = −b/(2a)\\), \\(y_S = f(x_S)\\). a > 0 : minimum ; a < 0 : maximum.",
f2formes: "Développée ax² + bx + c ; factorisée a(x − x₁)(x − x₂) ; canonique a(x − h)² + k, sommet (h ; k), h = −b/(2a), k = f(h).",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
polyop: ["Distributivité, identités", "Carrés et produits, degré 3", "Cubes, trois facteurs, x⁴"],
factor2: ["Mise en évidence, identités", "Trinôme, différence de carrés", "Groupements, coefficients, x⁴"],
trinfact: ["Somme-produit, zéro double", "Coefficient a, zéros fractionnaires", "Deux fractions, discriminant"],
f2: ["Zéros, sommet canonique, f(0)", "Sommet par la formule, extremum", "Sommet fractionnaire, paramètre"],
f2formes: ["Développer, lire h et k", "Factorisée → canonique", "Toutes les conversions"],
});
})();




(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); return Math.round(v * d) + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));
const xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const co = (a) => (a === 1 ? "" : a === -1 ? "-" : fT(a));
const P2 = (cs) => poly(ptrim(cs));
const IT = (ivs) => (ivs.length ? SolSet.show(ivs) : "\\varnothing");
const isInt = (cs) => cs.every((c) => Number.isInteger(c));
const EX = (cs) => (isInt(cs) ? P2(cs) : pex(cs));

const show = (spec) => (spec.kind === "pair" || spec.kind === "set" ? spec.values.map(fS).join(" ; ") : SolSet.show(spec.ivs, false));
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map(fS).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({ canon: expr }, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TX = (e, m) => ({ e, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const PL = (fns, pts, o = {}) => FIG.plot(fns, pts || [], Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const quad = (cs) => (x) => cs[0] * x * x + cs[1] * x + cs[2];
const opp = { "<": ">=", "<=": ">", ">": "<=", ">=": "<" };


const FE = {
1: [
() => { let p, q, a; do { p = nz(-4, 3); q = nz(-3, 4); a = pk([-1, 2, -2, 1]); } while (p === q || Math.abs(a * p * q) > 5); const c = a * p * q, cs = [a, -a * (p + q), c];
return QX("La parabole coupe l'axe des " + M("x") + " en " + M(p) + " et " + M(q) + ", et l'axe des " + M("y") + " en " + M(c) + ". Donne l'expression de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M("f(0) = " + p * q + "a = " + c) + " donc " + M("a = " + a) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "zeros-ordonnee", fig: PL([{ f: quad(cs) }], [[p, 0, ""], [q, 0, ""], [0, c, ""]]), guide: [GS("Coefficient " + M("a") + " (avec " + M("f(0) = a \\cdot " + par(-p) + " \\cdot " + par(-q)) + ") ?", a, M(c + " : " + p * q + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "Il faut trouver a avec l'ordonnée à l'origine " + c + "."), TX(P2([a, a * (p + q), c]), "Zéro p ↔ facteur (x − p).")] }); },
() => { const h = nz(-4, 4), k = nz(-5, 5), a = pk([1, -1, 2, -2, 3]), cs = [a, -2 * a * h, a * h * h + k];
return QX("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et pour coefficient dominant " + M("a = " + a) + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), M("f(x) = " + co(a) + "(" + xm(h) + ")^2" + sg(k) + " = " + P2(cs)) + ".",
{ ctx: "sommet-a", guide: [GX("Forme canonique", (a === 1 ? "" : a + "*") + "(" + xm(h).replace(/ /g, "") + ")^2" + (k < 0 ? k : "+" + k), M(co(a) + "(" + xm(h) + ")^2" + sg(k)) + "."), GX("Forme développée", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)²."), TX(P2([a, -2 * a * h, a * (h * h + k)]), "k est hors de la parenthèse : il n'est pas multiplié par a.")] }); },
() => { const p = nz(-5, 4), q = p + R.int(1, 6), a = pk([2, -1, 3, -2]), cs = [a, -a * (p + q), a * p * q];
return QX("Une fonction du 2e degré a pour zéros " + M(p) + " et " + M(q) + ", et pour coefficient dominant " + M(a) + ". Donne son expression développée.", EX(cs), M("f(x) = " + co(a) + "(" + xm(p) + ")(" + xm(q) + ") = " + P2(cs)) + ".",
{ ctx: "zeros-a", guide: [GX("Forme factorisée", (a === -1 ? "-" : a + "*") + "(" + xm(p).replace(/ /g, "") + ")*(" + xm(q).replace(/ /g, "") + ")", M(co(a) + "(" + xm(p) + ")(" + xm(q) + ")") + "."), GX("Forme développée", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "N'oublie pas le coefficient " + a + "."), TX(P2([a, a * (p + q), a * p * q]), "Zéro p ↔ facteur (x − p).")] }); },
],
2: [
() => { const h = nz(-3, 3), k = R.int(-4, 4), a = pk([1, -1, 2, -2]), x1 = h + pk([-2, -1, 1, 2]), y1 = a * (x1 - h) ** 2 + k, cs = [a, -2 * a * h, a * h * h + k]; if (Math.abs(y1) > 6) return null;
return QX("Une parabole a pour sommet " + M("S(" + h + " \\,;\\, " + k + ")") + " et passe par " + M("P(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne l'expression de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(h) + ")^2" + sg(k)) + " ; avec " + M("P") + " : " + M(y1 + " = a \\cdot " + (x1 - h) ** 2 + sg(k)) + ", " + M("a = " + a) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "sommet-point", fig: PL([{ f: quad(cs) }], [[h, k, "S"], [x1, y1, "P"]]), guide: [GS("Valeur de " + M("a") + " ?", a, M("(" + y1 + " - " + par(k) + ") : " + (x1 - h) ** 2 + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -2 * h, h * h + k]), "Il faut calculer a avec le point P."), TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)².")] }); },
() => { const p = nz(-4, 2), q = p + R.int(2, 5), a = pk([1, -1, 2, -2]), x1 = pk([p - 1, q + 1, p + 1].filter((x) => x !== q && x !== 0)), y1 = a * (x1 - p) * (x1 - q), cs = [a, -a * (p + q), a * p * q];
return QX("Une parabole a pour zéros " + M(p) + " et " + M(q) + " et passe par " + M("P(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), M("f(x) = a(" + xm(p) + ")(" + xm(q) + ")") + " ; " + M(y1 + " = a \\cdot " + par(x1 - p) + " \\cdot " + par(x1 - q)) + " donne " + M("a = " + a) + " : " + M(P2(cs)) + ".",
{ ctx: "zeros-point", guide: [GS(M("(" + x1 + sg(-p) + ")(" + x1 + sg(-q) + ")") + " = ?", (x1 - p) * (x1 - q), M((x1 - p) * (x1 - q)) + "."), GS(M("a") + " ?", a, M(y1 + " : " + par((x1 - p) * (x1 - q)) + " = " + a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([1, -(p + q), p * q]), "Calcule a avec le point P."), TX(P2([-a, a * (p + q), -a * p * q]), "Vérifie le signe de a avec P.")] }); },
() => { const h = nz(-3, 3), k = R.int(-4, 3), a = pk([1, -1]), cs = [a, -2 * a * h, a * h * h + k];
return QX("Lis le sommet sur le graphique (la parabole a la même ouverture que " + M(a === 1 ? "y = x^2" : "y = -x^2") + ") et donne l'expression développée de " + M("f(x)") + ".", EX(cs), "Sommet " + M("(" + h + " \\,;\\, " + k + ")") + ", " + M("a = " + a) + " : " + M(co(a) + "(" + xm(h) + ")^2" + sg(k) + " = " + P2(cs)) + ".",
{ ctx: "graph-sommet", fig: PL([{ f: quad(cs) }]), guide: [GP("Sommet lu ? (« x ; y »)", [h, k], M("(" + h + " ; " + k + ")") + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, 2 * a * h, a * h * h + k]), "Sommet d'abscisse h ↔ (x − h)².")] }); },
],
3: [
() => { const a = nz(-2, 2), b = R.int(-4, 4), c = R.int(-4, 4), xs = [-1, 1, 2], cs = [a, b, c], ys = xs.map(quad(cs)); if (ys.some((y) => Math.abs(y) > 8)) return null;
return QX("Une parabole passe par " + xs.map((x, i) => M("(" + x + " \\,;\\, " + ys[i] + ")")).join(", ") + ". Donne l'expression " + M("f(x) = ax^2 + bx + c") + ".", EX(cs), "Système : " + M("a - b + c = " + ys[0]) + ", " + M("a + b + c = " + ys[1]) + ", " + M("4a + 2b + c = " + ys[2]) + " ; " + M("b = " + b) + ", " + M("a = " + a) + ", " + M("c = " + c) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "trois-points", fig: PL([{ f: quad(cs) }], xs.map((x, i) => [x, ys[i], ""]), { yr: [-8, 8], squash: 0.75 }), guide: [GS(M("b") + " (soustrais les deux premières équations) ?", b, M("2b = " + (ys[1] - ys[0])) + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "Vérifie le signe de b : (a + b + c) − (a − b + c) = 2b.")] }); },
() => { const p = nz(-4, 1), d = pk([1, 2, 3]), q = p + 2 * d, Mx = pk([2, 4, 6, -2, -4]) * (d === 1 ? 1 : 1), a = -Mx / (d * d), cs = [a, -a * (p + q), a * p * q]; if (!Number.isInteger(a * (p + q)) || !Number.isInteger(a * p * q)) return null;
return QX("Une parabole a pour zéros " + M(p) + " et " + M(q) + ", et sa valeur " + (Mx > 0 ? "maximale" : "minimale") + " est " + M(Mx) + ". Donne l'expression développée de " + M("f(x)") + ".", EX(cs), "Sommet au milieu des zéros : " + M("x_S = " + (p + q) / 2) + ". " + M("f(x_S) = a \\cdot " + par(d) + " \\cdot " + par(-d) + " = " + Mx) + " donne " + M("a = " + fT(a)) + " : " + M(P2(cs)) + ".",
{ ctx: "zeros-extremum", guide: [GS("Abscisse du sommet ?", (p + q) / 2, M((p + q) / 2) + "."), GS(M("a") + " (fraction acceptée) ?", a, M(fT(a)) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([-a, a * (p + q), -a * p * q]), Mx > 0 ? "Un maximum : la parabole est tournée vers le bas (a < 0)." : "Un minimum : a > 0.")] }); },
() => { const h = nz(-3, 3), a = pk([1, -1, 2]), c = R.int(-4, 4), b = -2 * a * h, x1 = pk([1, 2, -1].filter((x) => x !== h && x !== 2 * h)) , cs = [a, b, c], y1 = quad(cs)(x1);
return QX("Une parabole a pour axe de symétrie la droite " + M("x = " + h) + ", coupe l'axe des " + M("y") + " en " + M(c) + " et passe par " + M("(" + x1 + " \\,;\\, " + y1 + ")") + ". Donne son expression développée.", EX(cs), M("-\\frac{b}{2a} = " + h + " \\Rightarrow b = " + -2 * h + "a") + " ; " + M("c = " + c) + " ; avec le point : " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "axe-point", guide: [GX(M("b") + " en fonction de " + M("a"), -2 * h + "*a", M("b = " + -2 * h + "a") + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "Axe x = h ↔ −b ÷ (2a) = h.")] }); },
],
};


const pts3 = (xs, cs) => xs.map((x) => M("(" + x + " \\,;\\, " + fT(quad(cs)(x)) + ")")).join(", ");
const T3 = {
1: [
() => { const a = pk([1, 2, 3, -1, -2]), b = nz(-4, 4), c = nz(-5, 5), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([0, 1, -1], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), M("c = f(0) = " + c) + " ; " + M("a + b = " + (f(1) - c)) + " et " + M("a - b = " + (f(-1) - c)) + " : " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-0-1", guide: [GS(M("c = f(0)") + " ?", c, M(c) + "."), GS(M("a + b = f(1) - c") + " ?", a + b, M(a + b) + "."), GS(M("a") + " (moyenne de " + M("a + b") + " et " + M("a - b") + ") ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "a + b = f(1) − c et a − b = f(−1) − c : attention au signe de b.")] }); },
() => { const a = pk([2, 3, -2, -3]), b = nz(-4, 4), c = nz(-5, 5), cs = [a, b, c], f = quad(cs);
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([0, 1, -1], cs) + ". Que vaut " + M("a") + " ?", a, M("c = " + c) + " ; " + M("a + b = " + (a + b)) + ", " + M("a - b = " + (a - b)) + " ; en additionnant : " + M("2a = " + 2 * a) + ", donc " + M("a = " + a) + ".",
{ ctx: "a-0-1", guide: [GS(M("c") + " ?", c, M(c) + "."), GS(M("2a") + " (somme des deux équations) ?", 2 * a, M(2 * a) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(2 * a, "En additionnant, on obtient 2a : divise par 2."), TR(b, "Ça, c'est b.")] }); },
() => { const a = pk([1, 2, -1]), b = nz(-3, 3), c = nz(-4, 4), cs = [a, b, c], f = quad(cs);
return QN("Une parabole passe par " + pts3([0, 1, -1], cs) + ". Calcule " + M("f(2)") + ".", f(2), M("f(x) = " + P2(cs)) + " ; " + M("f(2) = " + 4 * a + sg(2 * b) + sg(c) + " = " + f(2)) + ".",
{ ctx: "f2-0-1", guide: [GX("Expression de " + M("f(x)"), EX(cs), M(P2(cs)) + "."), GS(M("f(2)") + " ?", f(2), M(f(2)) + ".")], traps: [TR(2 * f(1) - f(0), "La fonction n'est pas affine : trouve d'abord a, b et c.")] }); },
],
2: [
() => { const a = pk([1, 2, -1, -2]), b = nz(-4, 4), c = nz(-4, 4), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([0, 1, 2], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), M("c = " + c) + " ; " + M("a + b = " + (a + b)) + " ; " + M("4a + 2b = " + (4 * a + 2 * b)) + " ; d'où " + M("2a = " + 2 * a) + ", " + M("a = " + a) + ", " + M("b = " + b) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-0-2", guide: [GS(M("c") + " ?", c, M(c) + "."), GS(M("a") + " (soustrais 2 × (a + b) de 4a + 2b) ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([b, a, c]), "a est le coefficient de x², b celui de x.")] }); },
() => { const a = pk([1, 2, -1, 3]), b = pk([-4, -3, -2, 2, 3, 4]), c = nz(-4, 4), cs = [a, b, c];
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([0, 1, 2], cs) + ". Que vaut " + M("b") + " ?", b, M("c = " + c) + ", " + M("a + b = " + (a + b)) + ", " + M("4a + 2b = " + (4 * a + 2 * b)) + " : " + M("a = " + a) + ", " + M("b = " + b) + ".",
{ ctx: "b-0-2", guide: [GS(M("a") + " ?", a, M(a) + "."), GS(M("b") + " ?", b, M(b) + ".")], traps: [TR(a, "Ça, c'est a."), TR(a + b, "a + b = " + (a + b) + " ; il faut séparer a et b.")] }); },
() => { const v = R.int(15, 25), h0 = R.int(1, 3), cs = [-5, v, h0], f = quad(cs), t = 3;
return QN("On lance une balle. Sa hauteur (en m) vaut " + M(h0) + " au départ, " + M(f(1)) + " après " + M(1) + " s et " + M(f(2)) + " après " + M(2) + " s (trajectoire parabolique). Quelle est sa hauteur après " + M(t) + " s ?", f(t), M("h(t) = at^2 + bt + c") + " avec " + M("c = " + h0) + ", " + M("a + b = " + (f(1) - h0)) + ", " + M("4a + 2b = " + (f(2) - h0)) + " : " + M("a = -5") + ", " + M("b = " + v) + ". " + M("h(3) = " + f(3)) + " m.",
{ ctx: "balle", guide: [GS(M("a") + " ?", -5, M(-5) + "."), GS(M("b") + " ?", v, M(v) + "."), GS(M("h(3)") + " ?", f(3), M(f(3)) + " m.")], traps: [TR(2 * f(2) - f(1), "La hauteur n'augmente pas régulièrement : modélise par une parabole."), TR(f(2), "Calcule h(3).")] }); },
],
3: [
() => { const a = pk([1, 2, -1, -2]), b = nz(-3, 3), c = R.int(-4, 4), cs = [a, b, c], f = quad(cs);
return QX("Une parabole passe par " + pts3([-1, 1, 2], cs) + ". Détermine l'expression développée de " + M("f(x)") + ".", EX(cs), "Système : " + M("a - b + c = " + f(-1)) + ", " + M("a + b + c = " + f(1)) + ", " + M("4a + 2b + c = " + f(2)) + " : " + M("b = " + b) + ", puis " + M("a = " + a) + ", " + M("c = " + c) + " : " + M("f(x) = " + P2(cs)) + ".",
{ ctx: "expr-sans-0", guide: [GS(M("b") + " (soustrais les deux premières) ?", b, M("2b = " + (f(1) - f(-1))) + "."), GS(M("a") + " ?", a, M(a) + "."), GX("Expression", EX(cs), M(P2(cs)) + ".")], traps: [TX(P2([a, -b, c]), "(a + b + c) − (a − b + c) = 2b.")] }); },
() => { const a = pk([2, -2, 3, -3]), b = nz(-4, 4), c = R.int(-4, 4), cs = [a, b, c], f = quad(cs);
return QN("Une parabole " + M("f(x) = ax^2 + bx + c") + " passe par " + pts3([1, 2, 3], cs) + ". Que vaut " + M("a") + " ?", a, M("f(2) - f(1) = 3a + b = " + (f(2) - f(1))) + " ; " + M("f(3) - f(2) = 5a + b = " + (f(3) - f(2))) + " ; donc " + M("2a = " + 2 * a) + ".",
{ ctx: "a-1-3", guide: [GS(M("3a + b = f(2) - f(1)") + " ?", 3 * a + b, M(3 * a + b) + "."), GS(M("5a + b = f(3) - f(2)") + " ?", 5 * a + b, M(5 * a + b) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(2 * a, "On obtient 2a : divise par 2."), TR(f(2) - f(1), "Différences successives : il faut en faire deux.")] }); },
() => { const a = pk([1, -1, 2]), h = nz(-3, 3), k = R.int(-4, 4), cs = [a, -2 * a * h, a * h * h + k], xs = [h - 1, h + 1, h + 2];
return QP("Une parabole passe par " + pts3(xs, cs) + ". Quel est son sommet ? Réponds « x ; y ».", [h, k], M("f(" + (h - 1) + ") = f(" + (h + 1) + ")") + " : l'axe de symétrie est " + M("x = " + h) + ". " + M("f(x) = " + P2(cs)) + ", " + M("f(" + h + ") = " + k) + ".",
{ ctx: "sommet-3pts", guide: [GS("Les deux premiers points ont la même ordonnée : axe " + M("x") + " = ?", h, M(h) + "."), GX("Expression", EX(cs), M(P2(cs)) + "."), GP("Sommet ?", [h, k], M("(" + h + " ; " + k + ")") + ".")], traps: [TP([h, quad(cs)(h + 1)], "Le sommet est sur l'axe, mais son ordonnée est f(" + h + ").")] }); },
],
};


const IN = {
1: [
() => { const p = R.int(-3, 0), q = R.int(1, 4);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + P2([p + q, -p * q])) + " se coupent-ils ?", [p, q], M("x^2 = " + P2([p + q, -p * q]) + " \\iff " + P2([1, -(p + q), p * q]) + " = 0 \\iff (" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "x2-droite", guide: [GX("Ramène à « … = 0 »", P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q]) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes en factorisant."), TSet([p * p, q * q], "On demande les abscisses x.")] }); },
() => { const k = pk([-4, -1, 0, 1, 4, 9]), n = k > 0 ? 2 : k === 0 ? 1 : 0, c = R.int(-3, 3);
return QN("Combien de points d'intersection ont la parabole " + M("y = x^2" + (c ? sg(c) : "")) + " et la droite horizontale " + M("y = " + (k + c)) + " ?", n, M("x^2" + (c ? sg(c) : "") + " = " + (k + c) + " \\iff x^2 = " + k) + " : " + (n === 2 ? "deux solutions." : n === 1 ? "une seule (x = 0)." : "aucune (un carré n'est jamais négatif)."),
{ ctx: "horizontale", guide: [GS(M("x^2") + " = ?", k, M(k) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 1 : 2, "x² = k a deux solutions si k > 0, une si k = 0, aucune si k < 0.")] }); },
() => { const q = R.int(1, 4), p = -R.int(1, 3);
return QP("Les graphes de " + M("f(x) = x^2") + " et " + M("g(x) = " + P2([p + q, -p * q])) + " se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».", [q, q * q], "Abscisses " + M(p) + " et " + M(q) + " ; " + M("f(" + q + ") = " + q * q) + " : " + M("(" + q + " \\,;\\, " + q * q + ")") + ".",
{ ctx: "point", guide: [GSet("Abscisses des intersections ?", [p, q], M(p) + " et " + M(q) + "."), GP("Point d'abscisse positive ?", [q, q * q], M("(" + q + " ; " + q * q + ")") + ".")], traps: [TP([p, p * p], "On demande le point d'abscisse positive."), TP([q, q], "L'ordonnée est f(" + q + ") = " + q * q + ".")] }); },
],
2: [
() => { const p = nz(-4, 3), q = p + R.int(1, 5), m = nz(-3, 3), c = R.int(-5, 5), B = m - (p + q), k = c - p * q;
return QSet("Détermine les abscisses des points d'intersection de " + M("f(x) = " + P2([1, B, c])) + " et " + M("g(x) = " + P2([m, k])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([1, -(p + q), p * q]) + " = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "general", guide: [GX(M("f(x) - g(x)"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([p, q, 0], "Il n'y a que deux solutions.")] }); },
() => { const m = nz(-4, 4), c = R.int(-4, 4), D = R.int(0, 2), dl = D === 0 ? -pk([4, 8, 12]) : D === 1 ? 0 : pk([4, 8, 16, 20]), k = c - (m * m - dl) / 4 * 0; const kk = c + (dl - m * m) / 4 * -1;

const kv = c - (m * m - dl) / 4, n = dl > 0 ? 2 : dl === 0 ? 1 : 0; if (!Number.isInteger(kv)) return null; void k; void kk;
return QN("Combien de points d'intersection ont la parabole " + M("y = x^2" + (c ? sg(c) : "")) + " et la droite " + M("y = " + P2([m, kv])) + " ?", n, M("x^2 " + (-m < 0 ? "- " + m : "+ " + -m) + "x" + sg(c - kv) + " = 0") + ", " + M("\\Delta = " + dl) + " : " + (n === 2 ? M("2") + " points." : n === 1 ? M("1") + " point (droite tangente)." : M("0") + " point : aucun point commun.") ,
{ ctx: "delta", guide: [GS(M("\\Delta") + " de " + M("f(x) - g(x) = 0") + " ?", dl, M(dl) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Δ > 0 : 2 ; Δ = 0 : 1 ; Δ < 0 : 0.")] }); },
() => { const p = nz(-4, 2), q = p + R.int(1, 5), m = nz(-3, 3), c = R.int(-5, 5), B = m - (p + q), k = c - p * q, y = m * q + k;
return QP("Les graphes de " + M("f(x) = " + P2([1, B, c])) + " et " + M("g(x) = " + P2([m, k])) + " se coupent en deux points. Donne les coordonnées de celui le plus à droite. Réponds « x ; y ».", [q, y], "Abscisses " + M(p) + " et " + M(q) + " ; " + M("g(" + q + ") = " + y) + ".",
{ ctx: "point-droite", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GS("Ordonnée (" + M("g(" + q + ")") + ") ?", y, M(y) + "."), GP("Point ?", [q, y], M("(" + q + " ; " + y + ")") + ".")], traps: [TP([p, m * p + k], "Le plus à droite = la plus grande abscisse."), TP([q, q * q + B * q + c + 1], "Calcule l'ordonnée avec f ou g (même valeur).")] }); },
],
3: [
() => { const b = 2 * nz(-4, 4), c = R.int(-3, 6), v = c - b * b / 4;
return QN("Pour quelle valeur de " + M("k") + " la droite " + M("y = k") + " est-elle tangente à la parabole " + M("f(x) = " + P2([1, b, c])) + " (un seul point commun) ?", v, "La droite horizontale tangente passe par le sommet : " + M("x_S = " + -b / 2) + ", " + M("k = f(" + -b / 2 + ") = " + v) + ".",
{ ctx: "tangente-h", guide: [GS("Abscisse du sommet ?", -b / 2, M(-b / 2) + "."), GS(M("k") + " ?", v, M(v) + ".")], traps: [TR(c, "Ça, c'est f(0) ; la tangente horizontale passe par le sommet."), TR(-b / 2, "On demande k, l'ordonnée du sommet.")] }); },
() => { const a = pk([2, 3, -2]), p = nz(-3, 2), q = p + R.int(1, 4), m = nz(-3, 3), k = R.int(-4, 4), D = [a, -a * (p + q), a * p * q], fc = padd(D, [m, k]);
return QSet("Détermine les abscisses des points d'intersection de " + M("f(x) = " + P2(fc)) + " et " + M("g(x) = " + P2([m, k])) + ".", [p, q], M("f(x) - g(x) = " + P2(D) + " = " + a + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "coef-a", guide: [GX(M("f(x) - g(x)"), P2(D), M(P2(D)) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([a * p, a * q], "Divise d'abord par " + a + ".")] }); },
() => { const p = nz(-4, 2), d = R.int(2, 6), q = p + d, m = nz(-2, 2), c = R.int(-3, 3), B = m - (p + q), k = c - p * q;
return QN("La parabole " + M("f(x) = " + P2([1, B, c])) + " et la droite " + M("g(x) = " + P2([m, k])) + " se coupent en deux points. Quelle est la distance horizontale entre ces deux points ?", d, "Abscisses " + M(p) + " et " + M(q) + " : distance " + M(q + " - " + par(p) + " = " + d) + ".",
{ ctx: "distance", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GS("Distance ?", d, M(d) + ".")], traps: [TR(Math.abs(p + q), "Distance = différence des abscisses."), TR(q, "C'est l'écart entre les deux abscisses.")] }); },
],
};


const IP = {
1: [
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - 2 * (p + q), c1 = c2 + 2 * p * q;
return QSet("Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + P2([1, b1, c1])) + " et " + M("g(x) = " + P2([-1, b2, c2])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([2, -2 * (p + q), 2 * p * q]) + " = 0 \\iff 2(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + M("x = " + p) + " ou " + M("x = " + q) + ".",
{ ctx: "opposees", guide: [GX(M("f(x) - g(x)"), P2([2, -2 * (p + q), 2 * p * q]), M(P2([2, -2 * (p + q), 2 * p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes."), TSet([2 * p, 2 * q], "Divise par 2.")] }); },
() => { const p = R.int(-4, 2), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-4, 6), b1 = b2 - (p + q), c1 = c2 + p * q;
return QSet("Détermine les abscisses des points d'intersection des paraboles " + M("f(x) = " + P2([2, b1, c1])) + " et " + M("g(x) = " + P2([1, b2, c2])) + ".", [p, q], M("f(x) = g(x) \\iff " + P2([1, -(p + q), p * q]) + " = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "coef2", guide: [GX(M("f(x) - g(x)"), P2([1, -(p + q), p * q]), M(P2([1, -(p + q), p * q])) + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
() => { const r = R.int(1, 4), a = R.int(1, 6), b = 2 * r * r - a;
return QSet("Pour quelles valeurs de " + M("x") + " les paraboles " + M("f(x) = x^2" + sg(-a)) + " et " + M("g(x) = -x^2" + sg(b)) + " se coupent-elles ?", [-r, r], M("x^2 - " + a + " = -x^2" + sg(b) + " \\iff 2x^2 = " + 2 * r * r + " \\iff x^2 = " + r * r) + " : " + M("x = -" + r) + " ou " + M("x = " + r) + ".",
{ ctx: "symetriques", guide: [GS(M("x^2") + " = ?", r * r, M(r * r) + "."), GSet("Solutions ?", [-r, r], M(-r) + " et " + M(r) + ".")], traps: [TSet([r], "x² = " + r * r + " a deux solutions."), TSet([-r * r, r * r], "On cherche x, pas x².")] }); },
],
2: [
() => { const m = nz(-5, 5), n = Math.abs(m) < 2 ? 0 : Math.abs(m) === 2 ? 1 : 2;
return QN("Combien de points d'intersection l'hyperbole " + M("y = \\frac{1}{x}") + " et la droite " + M("y = -x" + sg(m)) + " ont-elles ?", n, M("\\frac{1}{x} = -x" + sg(m) + " \\iff x^2 " + (m < 0 ? "+ " + -m : "- " + m) + "x + 1 = 0") + ", " + M("\\Delta = " + (m * m - 4)) + " : " + (n === 0 ? M("0") + " point : aucun." : n === 1 ? M("1") + " seul point (droite tangente)." : M("2") + " points."),
{ ctx: "hyperbole", guide: [GS(M("\\Delta") + " ?", m * m - 4, M(m * m - 4) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Signe de Δ : > 0 → 2, = 0 → 1, < 0 → 0.")] }); },
() => { const p = nz(-3, 3), b2 = R.int(-3, 3), c2 = R.int(-4, 4), d = nz(-3, 3), b1 = b2 + d, c1 = c2 - d * p;
return QN("Les paraboles " + M("f(x) = " + P2([1, b1, c1])) + " et " + M("g(x) = " + P2([1, b2, c2])) + " se coupent en un seul point. Quelle est son abscisse ?", p, "Les termes en " + M("x^2") + " s'annulent : " + M(P2([d, -d * p]) + " = 0 \\iff x = " + p) + ".",
{ ctx: "meme-a", guide: [GX(M("f(x) - g(x)") + " (de degré 1)", P2([d, -d * p]), M(P2([d, -d * p])) + "."), GS(M("x") + " ?", p, M(p) + ".")], traps: [TR(-p, "Résous " + P2([d, -d * p]) + " = 0 : attention au signe."), TR(d * p, "Divise par " + d + ".")] }); },
() => { let p, q; do { p = nz(-5, 5); q = nz(-5, 5); } while (p === q || p + q === 0); const k = p * q, m = -(p + q);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + -k + "}{x}") + " et " + M("g(x) = " + P2([1, m])) + " se coupent-ils ?", [p, q], M("\\frac{" + -k + "}{x} = " + P2([1, m]) + " \\iff " + P2([1, m, k]) + " = 0") + " : " + M(p) + " et " + M(q) + ".",
{ ctx: "hyperbole-droite", guide: [GX("Multiplie par " + M("x") + " et ramène à « … = 0 »", P2([1, m, k]), M(P2([1, m, k]) + " = 0") + "."), GSet("Solutions ?", [p, q], M(p) + " et " + M(q) + ".")], traps: [TSet([-p, -q], "Attention aux signes.")] }); },
],
3: [
() => { const a1 = pk([2, 3]), a2 = 1, p = nz(-3, 3), q = p + R.int(1, 4), b2 = R.int(-3, 3), c2 = R.int(-3, 3), D = [a1 - a2, -(a1 - a2) * (p + q), (a1 - a2) * p * q], f1 = padd(D, [a2, b2, c2]);
return QP("Les paraboles " + M("f(x) = " + P2(f1)) + " et " + M("g(x) = " + P2([a2, b2, c2])) + " se coupent en deux points. Donne les coordonnées de celui le plus à gauche. Réponds « x ; y ».", [p, quad([a2, b2, c2])(p)], M("f(x) - g(x) = " + P2(D)) + " : " + M(p) + " et " + M(q) + " ; " + M("g(" + p + ") = " + quad([a2, b2, c2])(p)) + ".",
{ ctx: "point-paraboles", guide: [GSet("Abscisses ?", [p, q], M(p) + " et " + M(q) + "."), GP("Point le plus à gauche ?", [p, quad([a2, b2, c2])(p)], M("(" + p + " ; " + quad([a2, b2, c2])(p) + ")") + ".")], traps: [TP([q, quad([a2, b2, c2])(q)], "Le plus à gauche = la plus petite abscisse.")] }); },
() => { const b = nz(-4, 4), c = R.int(-3, 3), dl = pk([-8, -4, 0, 4, 8, 16]), cc = (b * b - dl) / 8; if (!Number.isInteger(cc)) return null; const n = dl > 0 ? 2 : dl === 0 ? 1 : 0;

const cc2 = (dl - b * b) / 8; if (!Number.isInteger(cc2)) return null;
return QN("Combien de points d'intersection ont les paraboles " + M("y = x^2" + (c ? sg(c) : "")) + " et " + M("y = " + P2([-1, b, c + cc2])) + " ?", n, M("2x^2 " + (b > 0 ? "- " + b : "+ " + -b) + "x" + sg(-cc2) + " = 0") + ", " + M("\\Delta = " + dl) + " : " + (n === 2 ? "deux points." : n === 1 ? "un point." : "aucun point."),
{ ctx: "delta-paraboles", guide: [GX("Équation " + M("f(x) - g(x) = 0"), P2([2, -b, -cc2]), M(P2([2, -b, -cc2]) + " = 0") + "."), GS(M("\\Delta") + " ?", dl, M(dl) + "."), GS("Nombre de points ?", n, M(n) + ".")], traps: [TR(n === 2 ? 0 : 2, "Signe de Δ.")] }); },
() => { const h = nz(-3, 3), k = R.int(-3, 3), d = R.int(1, 3);
return QSet("Les paraboles " + M("f(x) = " + P2([1, -2 * h, h * h + k])) + " et " + M("g(x) = " + P2([-1, 2 * h, -h * h + k + 2 * d * d])) + " sont symétriques par rapport à une droite horizontale. Résous " + M("f(x) = g(x)") + ".", [h - d, h + d], M("2(" + xm(h) + ")^2 = " + 2 * d * d + " \\iff (" + xm(h) + ")^2 = " + d * d) + " : " + M(h - d) + " et " + M(h + d) + ".",
{ ctx: "canon-symetrie", guide: [GS(M("(" + xm(h) + ")^2") + " = ?", d * d, M(d * d) + "."), GSet("Solutions ?", [h - d, h + d], M(h - d) + " et " + M(h + d) + ".")], traps: [TSet([-d, d], "Les solutions sont centrées en " + h + ", pas en 0.")] }); },
],
};


const opLabel = (op) => OPT[op];
const IQ = {
1: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-6, 4), q = p + R.int(1, 7), f = (x) => (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Résous " + M("(" + xm(p) + ")(" + xm(q) + ") " + opLabel(op) + " 0") + ".", ivs, "Parabole tournée vers le haut, zéros " + M(p) + " et " + M(q) + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "produit", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet(f, [p, q], [], opp[op]), "a > 0 : négatif entre les zéros, positif à l'extérieur."), TS(signSet(f, [p, q], [], op.length === 2 ? op[0] : op + "="), op.length === 2 ? "≤ ou ≥ : les zéros sont compris." : "Inégalité stricte : zéros exclus.")] }); },
() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(1, 6), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op);
return QS("Résous " + M("x^2 - " + k * k + " " + opLabel(op) + " 0") + ".", ivs, M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "diff-carres", guide: [GSet("Zéros ?", [-k, k], M(-k) + " et " + M(k) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet(f, [-k, k], [], opp[op]), "x² − " + k * k + " est négatif entre −" + k + " et " + k + "."), TS(op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]], "N'oublie pas la solution négative : x² = " + k * k + " ⇔ x = ±" + k + ".")] }); },
() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(1, 6), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op);
return QS("Résous " + M("x^2 " + opLabel(op) + " " + k * k) + ".", ivs, M("x^2 " + opLabel(op) + " " + k * k + " \\iff x^2 - " + k * k + " " + opLabel(op) + " 0") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "carre-borne", guide: [GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]], "x² ≤ 9 ne donne pas x ≤ 3 : (−4)² = 16 > 9. Pense aux nombres négatifs.")] }); },
],
2: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-6, 4), q = p + R.int(1, 7), a = pk([-1, 2, -2, -1]), f = (x) => a * (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Résous " + M(P2([a, -a * (p + q), a * p * q]) + " " + opLabel(op) + " 0") + ".", ivs, "Zéros " + M(p) + " et " + M(q) + ". " + M("a = " + a) + (a > 0 ? " > 0" : " < 0") + " : le trinôme est " + (a > 0 ? "positif" : "négatif") + " à l'extérieur des zéros : " + M("S = " + IT(ivs)) + ".",
{ ctx: "coef-a", guide: [GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet((x) => -f(x), [p, q], [], op), "a = " + a + (a < 0 ? " < 0 : la parabole est tournée vers le bas." : " > 0."))] }); },
() => { const op = pk(["<", "<=", ">", ">="]), b = R.int(-3, 3), c = R.int(Math.ceil((b * b) / 4) + 1, 9), f = (x) => x * x + b * x + c, ivs = signSet(f, [], [], op);
return QS("Résous " + M(P2([1, b, c]) + " " + opLabel(op) + " 0") + ".", ivs, M("\\Delta = " + (b * b - 4 * c)) + " < 0 et " + M("a > 0") + " : le trinôme est toujours positif. " + (ivs.length ? M("S = \\mathbb{R}") : "Aucune solution") + ".",
{ ctx: "delta-negatif", guide: [GS(M("\\Delta") + " ?", b * b - 4 * c, M(b * b - 4 * c) + " < 0 : pas de zéro."), GSS("Solution ?", ivs, ivs.length ? "Tous les réels." : "Aucune.")], traps: [TS(signSet(f, [], [], opp[op]), "a > 0 et Δ < 0 : le trinôme est toujours strictement positif.")] }); },
() => { const p = nz(-5, 5), gt = R.rand() < 0.5, f = (x) => (x - p) ** 2, ivs = gt ? [[-Infinity, false, p, false], [p, false, Infinity, false]] : [];
return QS("Résous " + M(P2([1, -2 * p, p * p]) + (gt ? " > " : " < ") + "0") + ".", ivs, M(P2([1, -2 * p, p * p]) + " = (" + xm(p) + ")^2") + " : un carré est " + (gt ? "strictement positif sauf en " + M(p) + " : " + M("S = \\mathbb{R} \\setminus \\{" + p + "\\}") : "jamais négatif : aucune solution") + ".",
{ ctx: "carre-parfait", guide: [GS("Zéro double ?", p, M(p) + "."), GSS("Solution ?", ivs, gt ? M("\\mathbb{R} \\setminus \\{" + p + "\\}") : "Aucune.")], traps: [TS(gt ? [[-Infinity, false, Infinity, false]] : [[p, true, p, true]], gt ? "En x = " + p + ", le carré vaut 0 : pas > 0." : "Un carré n'est jamais strictement négatif.")] }); },
],
3: [
() => { const op = pk(["<", "<=", ">", ">="]), p = nz(-4, 2), q = p + pk([1, 2, 3, 4, 5]), a = pk([-2, 2, -1, 1]), m = nz(-3, 3), k = R.int(-4, 4), D = pmul([1, -p], [1, -q]).map((v) => v * a), fc = padd(D, [m, k]), f = (x) => a * (x - p) * (x - q), ivs = signSet(f, [p, q], [], op);
return QS("Soit " + M("f(x) = " + P2(fc)) + " et " + M("g(x) = " + P2([m, k])) + ". Résous " + M("f(x) " + opLabel(op) + " g(x)") + ".", ivs, M("f(x) - g(x) = " + P2(D) + " = " + co(a) + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "f-g", guide: [GX(M("f(x) - g(x)"), P2(D), M(P2(D)) + "."), GSet("Zéros ?", [p, q], M(p) + " et " + M(q) + "."), GSS("Solution ?", ivs, M(IT(ivs)) + ".")], traps: [TS(signSet((x) => -f(x), [p, q], [], op), "Regarde le signe de a = " + a + ".")] }); },
() => { const p = nz(-5, 3), q = p + R.int(3, 8), lg = R.rand() < 0.5, n = q - p - 1 + (lg ? 2 : 0);
return QN("Combien de nombres entiers vérifient " + M("(" + xm(p) + ")(" + xm(q) + ") " + (lg ? "\\le" : "<") + " 0") + " ?", n, "Solution " + M((lg ? "[" : "]") + p + " \\,;\\, " + q + (lg ? "]" : "[")) + " : " + M(n) + " entiers.",
{ ctx: "compte-entiers", guide: [GSS("Solution ?", [[p, lg, q, lg]], M((lg ? "[" : "]") + p + " \\,;\\, " + q + (lg ? "]" : "[")) + "."), GS("Nombre d'entiers ?", n, M(n) + ".")], traps: [TR(lg ? n - 2 : n + 2, lg ? "≤ : les zéros sont compris." : "< : les zéros sont exclus."), TR(q - p, "Compte les entiers un par un.")] }); },
() => { const r1 = R.int(2, 5), r2 = r1 + R.int(2, 6), s = r1 + r2, A = r1 * r2;
return QS("Un rectangle a un périmètre de " + M(2 * s) + " cm. On note " + M("x") + " sa longueur (en cm). Pour quelles valeurs de " + M("x") + " son aire est-elle d'au moins " + M(A) + " cm² ?", [[r1, true, r2, true]], "Largeur " + M(s + " - x") + " ; aire " + M("x(" + s + " - x) \\ge " + A + " \\iff x^2 - " + s + "x + " + A + " \\le 0 \\iff (x - " + r1 + ")(x - " + r2 + ") \\le 0") + " : " + M("[" + r1 + " \\,;\\, " + r2 + "]") + ".",
{ ctx: "rectangle", guide: [GX("Aire en fonction de " + M("x"), "x*(" + s + "-x)", M("x(" + s + " - x)") + "."), GSet("Zéros de " + M("x^2 - " + s + "x + " + A) + " ?", [r1, r2], M(r1) + " et " + M(r2) + "."), GSS("Solution ?", [[r1, true, r2, true]], M("[" + r1 + " \\,;\\, " + r2 + "]") + ".")], traps: [TS([[-Infinity, false, r1, true], [r2, true, Infinity, false]], "L'aire est maximale au milieu : elle dépasse " + A + " ENTRE les zéros."), TS([[r1, false, r2, false]], "« Au moins » : ≥, les bornes sont comprises.")] }); },
],
};


const ANF = " Donne l'ensemble des solutions (intervalles).";
const linE = (a, b) => (a === 0 ? fT(b) : co(a) + "x" + (b ? sg(b) : ""));

const fracTraps = (f, zeros, poles, op) => [TS(signSet(f, zeros.concat(poles), [], op), "La valeur interdite (dénominateur nul) est toujours exclue : crochet ouvert."), TS(signSet(f, zeros, poles, opp[op]), "Relis le tableau des signes : tu as pris le signe contraire.")];
const fracGuide = (zeros, poles, ivs, extra) => (extra || []).concat([GSet("Zéro(s) du numérateur ?", zeros, zeros.map(fT).join(" et ") + "."), GSet("Valeur(s) interdite(s) (dénominateur nul) ?", poles, poles.map(fT).join(" et ") + " : exclue(s) de toute façon."), GSS("Tableau des signes. Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")]);
const IFQ = {
1: [
() => { const a = nz(-5, 5), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]); if (a === b) return null; const f = (x) => (x - a) / (x - b), ivs = signSet(f, [a], [b], op);
return QS("Résous " + M("\\frac{" + xm(a) + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Numérateur nul en " + M(a) + ", dénominateur nul en " + M(b) + " (valeur interdite, exclue). Tableau des signes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "simple", guide: fracGuide([a], [b], ivs), traps: fracTraps(f, [a], [b], op) }); },
() => { const k = nz(-6, 6), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]), f = (x) => k / (x - b), ivs = signSet(f, [], [b], op);
return QS("Résous " + M("\\frac{" + k + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Le numérateur " + M(k) + " est " + (k > 0 ? "positif" : "négatif") + " et jamais nul : le quotient a le signe " + (k > 0 ? "du" : "contraire du") + " dénominateur, qui change en " + M(b) + " (exclu). " + M("S = " + IT(ivs)) + ".",
{ ctx: "numerateur-constant", guide: [GS("Valeur interdite ?", b, M(b) + "."), GSS("Le numérateur " + M(k) + " ne change jamais de signe. Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")],
traps: [TS(signSet(f, [b], [], op.length === 2 ? op : op + "="), "La valeur interdite " + b + " est exclue."), TS(signSet(f, [], [b], opp[op]), k < 0 ? "Le numérateur est négatif : le quotient a le signe contraire du dénominateur." : "Relis le signe du dénominateur de part et d'autre de " + b + ".")] }); },
() => { const z = nz(-4, 4), p = nz(-4, 4), k1 = pk([-1, 1]) * R.int(1, 3), k2 = pk([-1, 1]) * R.int(1, 3), op = pk(["<", "<=", ">", ">="]); if (z === p || (k1 > 0 && k2 > 0)) return null;
const f = (x) => (k1 * (x - z)) / (k2 * (x - p)), ivs = signSet(f, [z], [p], op);
return QS("Résous " + M("\\frac{" + linE(k1, -k1 * z) + "}{" + linE(k2, -k2 * p) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Numérateur nul en " + M(z) + ", dénominateur nul en " + M(p) + " (exclu). Attention : un coefficient de " + M("x") + " est négatif, ce qui inverse le signe de ce facteur. " + M("S = " + IT(ivs)) + ".",
{ ctx: "coef-negatif", guide: fracGuide([z], [p], ivs), traps: [TS(signSet((x) => (x - z) / (x - p), [z], [p], op), "Un coefficient de x négatif inverse le signe de sa ligne dans le tableau."), ...fracTraps(f, [z], [p], op)] }); },
],
2: [
() => { const b = nz(-4, 4), pp = pk([2, 3, -1]), k = pk([1, 2, -1].filter((v) => v !== pp)), z = nz(-5, 5); if (z === b) return null;

const A = pp - k, q = -A * z - k * b, op = pk(["<", "<=", ">", ">="]), f = (x) => (A * (x - z)) / (x - b), ivs = signSet(f, [z], [b], op);
const wrongLin = signSet((x) => A * (x - z), [z], [], op);
return QS("Résous " + M("\\frac{" + linE(pp, q) + "}{" + xm(b) + "} " + OPT[op] + " " + k) + "." + ANF, ivs, "On ne multiplie pas par " + M(xm(b)) + " (signe inconnu) : on soustrait " + M(k) + " et on met au même dénominateur, " + M("\\frac{" + linE(A, -A * z) + "}{" + xm(b) + "} " + OPT[op] + " 0") + ". Tableau des signes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "comparer-k", guide: [GX("On soustrait " + M(k) + " : " + M("\\frac{" + linE(pp, q) + "}{" + xm(b) + "} - " + par(k) + " = \\frac{?}{" + xm(b) + "}") + ". Numérateur ?", linE(A, -A * z).replace(/\s/g, ""), M(linE(pp, q) + " - " + par(k) + "(" + xm(b) + ") = " + linE(A, -A * z)) + "."), ...fracGuide([z], [b], ivs)],
traps: [TS(wrongLin, "On ne peut pas multiplier par x − " + b + " sans connaître son signe : la valeur interdite disparaîtrait."), ...fracTraps(f, [z], [b], op)] }); },
() => { const a = nz(-5, 4), c = a + R.int(1, 5), b = nz(-5, 5), op = pk(["<", "<=", ">", ">="]); if (b === a || b === c) return null; const f = (x) => ((x - a) * (x - c)) / (x - b), ivs = signSet(f, [a, c], [b], op);
return QS("Résous " + M("\\frac{(" + xm(a) + ")(" + xm(c) + ")}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, "Zéros du numérateur : " + M(a) + " et " + M(c) + " ; valeur interdite : " + M(b) + ". Tableau des signes à trois lignes : " + M("S = " + IT(ivs)) + ".",
{ ctx: "trois-facteurs", guide: fracGuide([a, c], [b], ivs), traps: fracTraps(f, [a, c], [b], op) }); },
() => { const m = R.int(1, 5), b = nz(-6, 6), op = pk(["<", "<=", ">", ">="]); if (Math.abs(b) === m) return null; const f = (x) => (x * x - m * m) / (x - b), ivs = signSet(f, [-m, m], [b], op);
return QS("Résous " + M("\\frac{x^2 - " + m * m + "}{" + xm(b) + "} " + OPT[op] + " 0") + "." + ANF, ivs, M("x^2 - " + m * m + " = (x - " + m + ")(x + " + m + ")") + " : zéros " + M(-m) + " et " + M(m) + ", valeur interdite " + M(b) + ". " + M("S = " + IT(ivs)) + ".",
{ ctx: "diff-carres", guide: fracGuide([-m, m], [b], ivs, [GSet("On factorise " + M("x^2 - " + m * m) + ". Ses zéros ?", [-m, m], M("\\pm " + m) + ".")]).filter((g, i) => i !== 1), traps: [TS(signSet(f, [m], [b], op), "x² − " + m * m + " s'annule aussi en −" + m + "."), ...fracTraps(f, [-m, m], [b], op)] }); },
],
3: [
() => { const b = nz(-4, 4), c = nz(-4, 4), op = pk(["<", "<=", ">", ">="]); if (b === c) return null; const f = (x) => (b - c) / ((x - b) * (x - c)), ivs = signSet(f, [], [b, c], op);
return QS("Résous " + M("\\frac{1}{" + xm(b) + "} " + OPT[op] + " \\frac{1}{" + xm(c) + "}") + "." + ANF, ivs, "On ramène à 0 : " + M("\\frac{1}{" + xm(b) + "} - \\frac{1}{" + xm(c) + "} = \\frac{" + (b - c) + "}{(" + xm(b) + ")(" + xm(c) + ")}") + ". Le numérateur " + M(b - c) + " ne change pas de signe : tout dépend du dénominateur. " + M("S = " + IT(ivs)) + ".",
{ ctx: "deux-fractions", guide: [GS("On soustrait et on met au même dénominateur " + M("(" + xm(b) + ")(" + xm(c) + ")") + ". Numérateur (un nombre) ?", b - c, M("(" + xm(c) + ") - (" + xm(b) + ") = " + (b - c)) + "."), GSet("Valeurs interdites ?", [b, c], M(b) + " et " + M(c) + "."), GSS("Ensemble des solutions ?", ivs, M("S = " + IT(ivs)) + ".")],
traps: [TS(signSet((x) => (x - c) - (x - b) > 0 ? 1 : -1, [], [], op), "On ne « croise » pas les dénominateurs sans connaître leur signe."), TS(signSet(f, [], [b, c], opp[op]), "Relis le signe : numérateur " + (b - c) + ".")] }); },
() => { const m = R.int(1, 4), op = pk(["<", "<=", ">", ">="]), f = (x) => (x * x - m * m) / x, ivs = signSet(f, [-m, m], [0], op);
return QS("Résous " + M("x " + OPT[op] + " \\frac{" + m * m + "}{x}") + "." + ANF, ivs, "On ne multiplie pas par " + M("x") + " (signe inconnu) : " + M("x - \\frac{" + m * m + "}{x} = \\frac{x^2 - " + m * m + "}{x}") + ", zéros " + M("\\pm " + m) + ", valeur interdite " + M(0) + ". " + M("S = " + IT(ivs)) + ".",
{ ctx: "x-et-1sur-x", guide: [GX("On ramène à 0 : " + M("x - \\frac{" + m * m + "}{x} = \\frac{?}{x}") + ". Numérateur ?", "x^2-" + m * m, M("x^2 - " + m * m) + "."), ...fracGuide([-m, m], [0], ivs)],
traps: [TS(signSet((x) => x * x - m * m, [-m, m], [], op), "Multiplier par x change le sens quand x < 0 : on perd des solutions (ou on en ajoute)."), ...fracTraps(f, [-m, m], [0], op)] }); },
() => { const F = pk([120, 150, 200, 240, 300]), v = pk([2, 3, 4, 5]), s = v + pk([1, 2, 3]), t = F / (s - v), n = Number.isInteger(t) ? t : Math.ceil(t), c = pk([["t-shirts imprimés", "la machine d'impression", "par t-shirt"], ["gâteaux", "le four", "par gâteau"], ["badges", "la presse", "par badge"]]);
return QN("Pour fabriquer des " + c[0] + ", une association loue " + c[1] + " " + M(F) + " CHF, puis chaque pièce coûte " + M(v) + " CHF de matériel. Le coût moyen par pièce est " + M("\\frac{" + F + " + " + v + "n}{n}") + ". À partir de combien de pièces ce coût moyen est-il d'au plus " + M(s) + " CHF ?", n,
M("\\frac{" + F + " + " + v + "n}{n} \\le " + s) + " ; comme " + M("n > 0") + ", on peut multiplier par " + M("n") + " sans changer le sens : " + M(F + " + " + v + "n \\le " + s + "n") + ", " + M((s - v) + "n \\ge " + F) + ", " + M("n \\ge " + (Number.isInteger(t) ? t : String(+t.toFixed(2)).replace(".", "{,}"))) + " : à partir de " + M(n) + " pièces.",
{ ctx: "cout-moyen", guide: [GS("Ici " + M("n > 0") + " : on multiplie par " + M("n") + ", on regroupe. " + M((s - v) + "n \\ge") + " ?", F, M(F) + "."), GS("Plus petit nombre entier " + M("n") + " ?", n, M(n) + ".")],
traps: [TR(Math.floor(t) === t ? t - 1 : Math.floor(t), "Avec moins de pièces, les frais fixes pèsent trop : arrondis vers le haut."), TR(F / s, "Il faut retirer le coût du matériel : " + (s - v) + "n ≥ " + F + ".")] }); },
],
};

const PROBS = {
ineqfrac: [() => P("On étudie le quotient q(x) = (x − 2)/(x + 3).", [["a) Valeur interdite", -3], ["b) Zéro de q", 2], ["c) Nombre d'entiers x de −10 à 10 tels que q(x) < 0", 4]], ["Le dénominateur s'annule en −3.", "q(x) < 0 entre −3 et 2 (exclus)."], "a) −3 ; b) 2 ; c) " + M("S = \\,]-3 \\,;\\, 2[") + " : les entiers −2, −1, 0, 1, soit 4.")],
f2expr: [() => P("Une parabole a pour sommet S(1 ; −4) et passe par (3 ; 0).", [["a) Coefficient a", 1], ["b) f(0)", -3], ["c) L'autre zéro", -1]], ["f(x) = a(x − 1)² − 4.", "Les zéros sont symétriques par rapport à x = 1."], "a) " + M("0 = 4a - 4") + ", a = 1 ; b) " + M("f(0) = 1 - 4 = -3") + " ; c) −1.")],
f2trois: [() => P("Une parabole passe par (0 ; 3), (1 ; 0) et (−1 ; 8).", [["a) c", 3], ["b) a", 1], ["c) b", -4]], ["c = f(0).", "a + b = −3 et a − b = 5."], "a) 3 ; b) " + M("2a = 2") + " ; c) " + M("b = -4") + " : " + M("f(x) = x^2 - 4x + 3") + ".")],
inter: [() => P("f(x) = x² − 2x − 1 et g(x) = x + 3.", [["a) Plus petite abscisse d'intersection", -1], ["b) Plus grande abscisse d'intersection", 4], ["c) Ordonnée du point le plus à droite", 7]], ["x² − 3x − 4 = 0.", "(x − 4)(x + 1) = 0."], "a) −1 ; b) 4 ; c) " + M("g(4) = 7") + ".")],
interpar: [() => P("f(x) = x² − 4 et g(x) = −x² + 2x.", [["a) Plus petite abscisse d'intersection", -1], ["b) Plus grande abscisse d'intersection", 2], ["c) Ordonnée du point d'abscisse 2", 0]], ["2x² − 2x − 4 = 0.", "x² − x − 2 = (x − 2)(x + 1)."], "a) −1 ; b) 2 ; c) " + M("f(2) = 0") + ".")],
ineq2: [() => P("On résout x² − 2x − 8 ≤ 0.", [["a) Plus petit zéro", -2], ["b) Plus grand zéro", 4], ["c) Nombre d'entiers solutions", 7]], ["(x − 4)(x + 2).", "Solution [−2 ; 4]."], "a) −2 ; b) 4 ; c) de −2 à 4 : 7 entiers.")],
};


IQ[2].push(() => { const op = pk(["<", "<=", ">", ">="]), k = R.int(2, 9), f = (x) => x * x - k * k, ivs = signSet(f, [-k, k], [], op), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]),
faux = op[0] === "<" ? [[-Infinity, false, k, op === "<="]] : [[k, op === ">=", Infinity, false]];
return QS(w + " résout " + M("x^2 " + opLabel(op) + " " + k * k) + " : « je prends la racine : " + M("x " + opLabel(op) + " " + k) + " ». Trouve l'erreur, puis donne l'ensemble des solutions.", ivs,
"Erreur : " + w + " oublie les nombres négatifs ; par exemple " + M("(-" + (k + 1) + ")^2 = " + (k + 1) * (k + 1)) + (op[0] === "<" ? " ne vérifie pas l'inéquation, alors que " + M("-" + (k + 1) + " " + opLabel(op) + " " + k) + "." : " vérifie l'inéquation.") + " " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + ", zéros " + M(-k) + " et " + M(k) + " : " + M("S = " + IT(ivs)) + ".",
{ ctx: "erreur", guide: [GSet("Zéros de " + M("x^2 - " + k * k) + " ?", [-k, k], M(-k) + " et " + M(k) + "."), GSS("Solution ? (parabole tournée vers le haut)", ivs, M(IT(ivs)) + ".")],
traps: [TS(faux, "C'est la réponse de " + w + " : " + M("\\sqrt{x^2} = |x|") + ", il y a aussi des solutions négatives" + (op[0] === "<" ? " et une borne à gauche." : "."))] }); });


const DD = (grille) => { for (let t = 0; t < 60; t++) { const x0 = R.int(-4, 4), y0 = R.int(grille ? -4 : -6, grille ? 4 : 6), m1 = grille ? pk([-2, -1, 1, 2]) : nz(-4, 4), m2 = grille ? pk([-2, -1, 1, 2]) : nz(-4, 4), h1 = y0 - m1 * x0, h2 = y0 - m2 * x0;
if (m1 === m2 || x0 === 0 || Math.abs(x0) === Math.abs(y0) || !h1 || !h2 || h1 === h2 || (grille && (Math.abs(h1) > 6 || Math.abs(h2) > 6))) continue; return { x0, y0, m1, m2, h1, h2 }; } return null; };
const verif = (m, h, x0, y0) => M(m + " \\cdot " + par(x0) + sg(h) + " = " + y0);
IN[1].push(() => { const d = DD(false); if (!d) return null; const { x0, y0, m1, m2, h1, h2 } = d;
return QP("Les droites " + M("d : y = " + P2([m1, h1])) + " et " + M("e : y = " + P2([m2, h2])) + " se coupent en un point. Calcule ses coordonnées. Réponds « x ; y ».", [x0, y0],
"On égalise : " + M(P2([m1, h1]) + " = " + P2([m2, h2]) + " \\iff " + P2([m1 - m2, 0]) + " = " + (h2 - h1) + " \\iff x = " + x0) + ", puis " + M("y = " + y0) + " (" + verif(m1, h1, x0, y0) + ") : le point " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ".",
{ ctx: "deux-droites", guide: [GS("On égalise les deux expressions de " + M("y") + " : " + M(P2([m1, h1]) + " = " + P2([m2, h2])) + ". " + M("x") + " = ?", x0, M(P2([m1 - m2, 0]) + " = " + (h2 - h1)) + ", donc " + M("x = " + x0) + "."), GS(M("y") + " = ? (remplace " + M("x") + " dans " + M("d") + ")", y0, verif(m1, h1, x0, y0) + "."), GP("Point d'intersection ?", [x0, y0], M("(" + x0 + " ; " + y0 + ")") + ".")],
traps: [TP([y0, x0], "On donne d'abord l'abscisse x, puis l'ordonnée y."), TP([-x0, -m1 * x0 + h1], "En regroupant les x, attention au signe : " + M(P2([m1 - m2, 0]) + " = " + (h2 - h1)) + ".")] }); });
IN[1].push(() => { const d = DD(true); if (!d) return null; const { x0, y0, m1, m2, h1, h2 } = d;
return QP("On a tracé les droites " + M("d : y = " + P2([m1, h1])) + " et " + M("e : y = " + P2([m2, h2])) + ". Lis les coordonnées de leur point d'intersection sur le graphique, puis vérifie-les dans les deux équations. Réponds « x ; y ».", [x0, y0],
"Les droites se croisent sur le nœud " + M("(" + x0 + " \\,;\\, " + y0 + ")") + " du quadrillage. Vérification : " + verif(m1, h1, x0, y0) + " et " + verif(m2, h2, x0, y0) + ".",
{ ctx: "deux-droites-graphe", fig: PL([{ f: (x) => m1 * x + h1 }, { f: (x) => m2 * x + h2 }]), guide: [GS("Abscisse du point où les deux droites se croisent ?", x0, M(x0) + "."), GS("Contrôle avec " + M("d") + " : pour " + M("x = " + x0) + ", " + M("y") + " = ?", y0, verif(m1, h1, x0, y0) + " : la lecture est juste."), GP("Point d'intersection ?", [x0, y0], M("(" + x0 + " ; " + y0 + ")") + ".")],
traps: [TP([y0, x0], "On donne d'abord l'abscisse x (horizontale), puis l'ordonnée y."), TP([0, h1], "Ça, c'est l'ordonnée à l'origine de d ; on cherche le point commun aux deux droites.")] }); });
const ALL = { f2expr: FE, f2trois: T3, inter: IN, interpar: IP, ineq2: IQ, ineqfrac: IFQ };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
f2expr: "Zéros connus : f(x) = a(x − x₁)(x − x₂). Sommet connu : f(x) = a(x − h)² + k. Un point de plus donne a.",
f2trois: "f(x) = ax² + bx + c ; chaque point donne une équation. Le point d'abscisse 0 donne c ; f(1) et f(−1) donnent a + b et a − b.",
inter: "Résous f(x) = g(x) : ramène tout d'un côté (… = 0). Les solutions sont les abscisses ; l'ordonnée se calcule avec f ou g.",
interpar: "Égale les deux expressions et ramène à « … = 0 ». Si les x² s'annulent, l'équation est du 1er degré. Δ donne le nombre de points.",
ineq2: "Cherche les zéros, puis le signe : a > 0 → négatif entre les zéros, positif à l'extérieur (l'inverse si a < 0). ≤, ≥ : zéros compris.",
ineqfrac: "Ramène tout à « … ≷ 0 » sans multiplier par le dénominateur. Zéros du numérateur, valeurs interdites (toujours exclues), puis tableau des signes.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
f2expr: ["Zéros et ordonnée, sommet et a", "Sommet et point, zéros et point, lecture", "Trois points, extremum, axe de symétrie"],
f2trois: ["Points d'abscisses 0, 1, −1", "Points 0, 1, 2 ; balle", "Sans abscisse 0, différences, sommet"],
inter: ["Deux droites, x² et une droite, point", "Cas général, Δ, coordonnées", "Tangente, coefficient a, distance"],
interpar: ["Deux paraboles", "Hyperbole, même a", "Point, Δ, symétrie"],
ineq2: ["Produit, différence de carrés, x² ≤ k", "Coefficient a, Δ < 0, carré parfait", "f(x) ≤ g(x), entiers, rectangle"],
ineqfrac: ["Quotient simple, numérateur constant, coefficients négatifs", "Comparer à un nombre, trois facteurs, différence de carrés", "Deux fractions, x et 1/x, coût moyen"],
});
})();

