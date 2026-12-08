
(function () {
if (typeof C2C13 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, __reg } = C2C13;
const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));


const cubeSimple = () => { const k = nz(-9, 9), a = pk([2, 3, -2, -1]), V = a ** 3 + k;
return QN("La fonction " + M("f(x) = x^3" + tm(k, "", false)) + " est une bijection de " + M("\\mathbb{R}") + " vers " + M("\\mathbb{R}") + ". Calcule " + M("f^{-1}(" + V + ")") + ".", a, M("x^3" + tm(k, "", false) + " = " + V) + ", " + M("x^3 = " + a ** 3) + ", " + M("x = " + a) + ".",
{ ctx: "cube-simple", guide: [GR(M("x^3") + " = ?", a ** 3, M(a ** 3) + ".")], traps: [TR(V ** 3 + k, "On cherche " + M("x") + " tel que " + M("f(x) = " + V) + ", pas " + M("f(" + V + ")") + ".")] }); };
const pointSym = () => { const x = nz(-8, 8), y = nz(-8, 8); if (x === y) return null;
return QP("Le point " + M(pt("P", x, y)) + " est sur le graphe d'une bijection " + M("f") + ". Quel point est sûrement sur le graphe de " + M("f^{-1}") + " ? Réponds « x ; y ».", [y, x],
M("f(" + x + ") = " + y) + " donc " + M("f^{-1}(" + y + ") = " + x) + " : le point " + M(pt("", y, x)) + " (symétrique de " + M("P") + " par rapport à la droite " + M("y = x") + ").",
{ ctx: "point-symetrique", guide: [GR(M("f^{-1}(" + y + ")") + " ?", x, M(x) + ".")], traps: [TP([-x, -y], "Symétrie par rapport à la droite " + M("y = x") + " : on ÉCHANGE les coordonnées."), TP([x, -y], "On échange x et y.")] }); };
const recipAffFrac = () => { for (let t = 0; t < 30; t++) { const a = nz(-5, 5), b = nz(-7, 7), d = pk([2, 3, 4, 5, 7]); if (Math.abs(a) === 1 || g2(a, d) !== 1) continue;
const ex = "(" + d + "*x" + (b < 0 ? " + " + -b : " - " + b) + ")/(" + a + ")";
return QX("Soit " + M("f(x) = " + fr(lnT(a, b), d)) + ". Donne l'expression de " + M("f^{-1}(x)") + ".", ex,
M("y = " + fr(lnT(a, b), d)) + " : " + M(d + "y = " + lnT(a, b)) + ", " + M("x = " + fr(d + "y" + tm(-b, "", false), a)) + ". On échange les lettres : " + M("f^{-1}(x) = " + fr(d + "x" + tm(-b, "", false), a)) + ".",
{ ctx: "recip-affine-frac", guide: [GX("Isole " + M("x") + " dans " + M(d + "y = " + lnT(a, b)) + " (réponse en y)", "(" + d + "*y" + (b < 0 ? " + " + -b : " - " + b) + ")/(" + a + ")", M(fr(d + "y" + tm(-b, "", false), a)) + ".")], traps: [TX("(" + a + "*x" + (b < 0 ? " - " + -b : " + " + b) + ")/" + d, "C'est " + M("f") + " ; la réciproque inverse les opérations."), TX(d + "/(" + lnS(a, b) + ")", "La réciproque n'est pas l'inverse " + M(fr(1, "f(x)")) + ".")] }); } return null; };
const racineVal = () => { const h = ri(-5, 6), k = nz(-4, 4), y0 = k + pk([2, 3, 4, 5]), x0 = (y0 - k) ** 2 + h;
return QN("La fonction " + M("f(x) = \\sqrt{" + lnT(1, -h) + "}" + tm(k, "", false)) + " est une bijection de " + M("[" + h + " \\,;\\, +\\infty[") + " vers " + M("[" + k + " \\,;\\, +\\infty[") + ". Calcule " + M("f^{-1}(" + y0 + ")") + ".", x0,
M("\\sqrt{" + lnT(1, -h) + "} = " + (y0 - k)) + ", " + M(lnT(1, -h) + " = " + (y0 - k) ** 2) + ", " + M("x = " + x0) + ".", { ctx: "racine-valeur", guide: [GR(M("\\sqrt{" + lnT(1, -h) + "}") + " = ?", y0 - k, M(y0 - k) + ".")], traps: [TR(Math.sqrt(Math.abs(y0 - h)) + k, "On cherche " + M("x") + " tel que " + M("f(x) = " + y0) + ".")] }); };
const verifRecip = () => { const a = pk([2, 3, 4, 5]), b = nz(-9, 9), c = -b / a; if (!Number.isInteger(c * 2)) return null;
return QN("Pour quelle valeur de " + M("c") + " les fonctions " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = " + fr("x", a) + " + c") + " sont-elles réciproques l'une de l'autre ? (fraction acceptée)", c,
M("(g \\circ f)(x) = " + fr(lnT(a, b), a) + " + c = x" + tm(b / a, "", false) + " + c") + " doit valoir " + M("x") + " : " + M("c = " + fT(c)) + ".", { ctx: "verif-recip", guide: [GX(M("(g \\circ f)(x)") + " avec c inconnu, sans c : " + M("\\frac{" + lnT(a, b) + "}{" + a + "}") + " = ?", "x + " + fS(b / a), M("x" + tm(b / a, "", false)) + ".")], traps: [TR(b, "Divise aussi " + M(b) + " par " + M(a) + "."), TR(-c, "Attention au signe : " + M("c") + " doit annuler " + M(fT(b / a)) + ".")] }); };
const compoRecip = () => { const a = pk([2, 3]), b = nz(-6, 6), r = pk([2, 3, 4, 5]), V = a * r * r + b;
return QN("Soit " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = x^2") + " (pour " + M("x \\ge 0") + "). Calcule " + M("(f \\circ g)^{-1}(" + V + ")") + ".", r,
"On cherche " + M("x \\ge 0") + " tel que " + M("f(g(x)) = " + V) + " : " + M(a + "x^2" + tm(b, "", false) + " = " + V) + ", " + M("x^2 = " + r * r) + ", " + M("x = " + r) + " (car " + M("x \\ge 0") + ").",
{ ctx: "compo-recip", guide: [GR(M("f^{-1}(" + V + ")") + " = ?", r * r, M(r * r) + "."), GR(M("g^{-1}(" + r * r + ")") + " = ?", r, M(r) + ".")], traps: [TR(-r, "Le domaine impose " + M("x \\ge 0") + "."), TR(r * r, "C'est " + M("f^{-1}(" + V + ")") + " ; applique ensuite " + M("g^{-1}") + ".")] }); };
const recipPoints = () => { const m = nz(-4, 4), h = nz(-6, 6), x1 = ri(-3, 2), x2 = x1 + ri(2, 4), y1 = m * x1 + h, y2 = m * x2 + h;
return QX("Une fonction affine " + M("f") + " vérifie " + M("f^{-1}(" + y1 + ") = " + x1) + " et " + M("f^{-1}(" + y2 + ") = " + x2) + ". Donne l'expression de " + M("f(x)") + ".", lnS(m, h),
M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + " : pente " + M(fr(y2 + " - " + par(y1), x2 + " - " + par(x1)) + " = " + m) + ", " + M("f(x) = " + lnT(m, h)) + ".",
{ ctx: "recip-points", guide: [GR("Pente de " + M("f") + " ?", m, M(m) + ".")], traps: [TX(lnS(1 / m, x1 - y1 / m), "Ce serait " + M("f^{-1}") + " : on demande " + M("f") + ".")] }); };

const recipInter = () => { const a = pk([2, 3, 4, -2, -3]), x0 = nz(-6, 6), b = x0 * (1 - a);
return QP("Soit " + M("f(x) = " + red(a, b).slice(4)) + ". Les graphes de " + M("f") + " et de " + M("f^{-1}") + ", symétriques par rapport à la droite " + M("y = x") + ", se coupent sur cette droite. Donne les coordonnées de leur point d'intersection. Réponds « x ; y ».", [x0, x0],
"Le point est sur " + M("y = x") + " : on résout " + M("f(x) = x") + ", " + M(red(a, b).slice(4) + " = x") + ", " + M(tm(a - 1, "x", true) + " = " + fT(-b)) + ", " + M("x = " + x0) + ". Point " + M(pt("", x0, x0)) + ".",
{ ctx: "recip-intersection", guide: [GR("Équation " + M("f(x) = x") + " : solution ?", x0, M("x = " + x0) + ".")], traps: [TP([-b / a, 0], "C'est le zéro de f (intersection avec l'axe des x), pas avec la droite y = x."), TP([x0, -x0], "Sur la droite y = x, les deux coordonnées sont égales."), TP([0, b], "C'est l'ordonnée à l'origine de f.")] }); };
add("recip", 1, [oldT("recip", 1, /Calcule/, "recip-valeur"), old("recip", 2, ["recip-n3-0"]), cubeSimple, pointSym, recipInter]);
add("recip", 2, [recipAffFrac, racineVal, old("recip", 2, ["recip-n2-0"]), verifRecip]);
add("recip", 3, [old("recip", 3, ["sommet-restreint"]), old("recip", 3, ["parabole-restreinte"]), old("recip", 3, ["racine"]), old("recip", 3, ["cube"]), compoRecip, recipPoints]);
T13.recip = [["Réciproque d'une fonction affine (valeur, expression)", ["recip-valeur", "recip-n3-0", "recip-affine-frac", "recip-points"]], ["Réciproque d'une bijection (cube, racine, parabole restreinte)", ["cube-simple", "racine-valeur", "sommet-restreint", "parabole-restreinte", "racine", "cube"]],
["Composée et réciproque, graphe (symétrie par rapport à y = x)", ["point-symetrique", "recip-intersection", "recip-n2-0", "verif-recip", "compo-recip"]]];
C13L.recip = ["f⁻¹(k) affine, expression, cube, point de f⁻¹", "Affine fractionnaire, racine, composée, vérifier par composition", "Parabole restreinte, racine, cube, (f∘g)⁻¹, f par deux points de f⁻¹"];


const sansAbs = () => { const a = nz(-5, 5), b = nz(-5, 5); if (a === b) return null; const lo = Math.min(a, b), hi = Math.max(a, b), zone = pk(["gauche", "milieu"]);
const ex = zone === "gauche" ? lnS(-2, a + b) : String(hi - lo), cond = zone === "gauche" ? "x < " + lo : lo + " \\le x \\le " + hi;
return QX("Pour " + M(cond) + ", écris " + M("|" + lnT(1, -a) + "| + |" + lnT(1, -b) + "|") + " sans valeur absolue (expression réduite).", ex,
(zone === "gauche" ? "Les deux expressions sont négatives : " + M("-(" + lnT(1, -a) + ") - (" + lnT(1, -b) + ") = " + lnT(-2, a + b)) : "Une expression est positive, l'autre négative : " + M("(x - " + par(lo) + ") - (x - " + par(hi) + ") = " + (hi - lo))) + ".",
{ ctx: "sans-abs", guide: [GX(M("|" + lnT(1, -a) + "|") + " sans valeur absolue ?", zone === "gauche" || a === hi ? lnS(-1, a) : lnS(1, -a), "Signe de " + M(lnT(1, -a)) + " sur l'intervalle.")], traps: [TX(lnS(2, -a - b), "Sur cet intervalle, " + M(lnT(1, -lo)) + (zone === "gauche" ? " est négatif." : " est positif, " + M(lnT(1, -hi)) + " négatif."))] }); };
const absCarre = () => { const k = pk([1, 4, 9]), s = pk([2, 3, 4, 5]), c = s * s - k, d = s * s - 2 * k;  const sols = [s, -s].concat(k - c > 0 ? [Math.sqrt(k - c), -Math.sqrt(k - c)] : k - c === 0 ? [0] : []).filter((v) => Number.isInteger(r6(v)));
if (c <= 0 || k - c > 0 && !Number.isInteger(Math.sqrt(k - c))) return null;
return QSet("Résous " + M("|x^2 - " + k + "| = " + c) + ".", sols, M("x^2 - " + k + " = " + c) + " donne " + M("x^2 = " + s * s) + ", " + M("x = \\pm " + s) + " ; " + M("x^2 - " + k + " = -" + c) + " donne " + M("x^2 = " + (k - c)) + (k - c < 0 ? " (impossible)" : k - c === 0 ? ", " + M("x = 0") : ", " + M("x = \\pm " + Math.sqrt(k - c))) + ". " + M("S = \\{" + zerosT(sols) + "\\}") + ".",
{ ctx: "abs-carre", guide: [GSet("Solutions de " + M("x^2 = " + s * s) + " ?", [s, -s], M("\\pm " + s) + ".")], traps: [TSt([s], M("x^2 = " + s * s) + " a deux solutions.")] }); };
const absSommeEq = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), b = nz(-4, 4); if (a >= b) continue; const L = b - a, c = L + 2 * ri(1, 4), x1 = (a + b - c) / 2, x2 = (a + b + c) / 2;
return QSet("Résous " + M("|" + lnT(1, -a) + "| + |" + lnT(1, -b) + "| = " + c) + ".", [x1, x2],
"La somme des distances de " + M("x") + " à " + M(a) + " et à " + M(b) + " vaut " + M(c) + " (plus que " + M(L) + ") : " + M("x") + " est hors de " + M("[" + a + " \\,;\\, " + b + "]") + ". À gauche : " + M(lnT(-2, a + b) + " = " + c) + ", " + M("x = " + fT(x1)) + " ; à droite : " + M(lnT(2, -a - b) + " = " + c) + ", " + M("x = " + fT(x2)) + ".",
{ ctx: "abs-somme-eq", guide: [GR("Solution à gauche de " + M(a) + " ?", x1, M(fT(x1)) + "."), GR("Solution à droite de " + M(b) + " ?", x2, M(fT(x2)) + ".")], traps: [TSt([x2], "Il y a une solution de chaque côté."), TSt([(a + b) / 2], "Entre " + M(a) + " et " + M(b) + ", la somme vaut toujours " + M(L) + ".")] }); } return null; };
add("absval", 1, [old("absval", 1, ["eq-simple"]), old("absval", 1, ["image"]), old("absval", 3, ["distance-inf"]), old("absval", 2, ["eq-lin"])]);
add("absval", 2, [old("absval", 2, ["isoler"]), old("absval", 2, ["impossible"]), old("absval", 2, ["preimage"]), old("absval", 3, ["inequation"]), sansAbs]);
add("absval", 3, [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup"]), old("absval", 3, ["verif"]), absCarre, absSommeEq]);
T13.absval = [["Équations avec valeur absolue (isoler, deux cas, aucune solution, vérification)", ["eq-simple", "eq-lin", "isoler", "impossible", "preimage", "verif", "abs-carre"]], ["Inéquations |ax + b| ≷ c (distance)", ["distance-inf", "inequation", "distance-sup", "plus-proche"]],
["Fonctions avec valeur absolue (image, sans valeur absolue, somme)", ["image", "sans-abs", "abs-somme-eq"]]];
C13L.absval = ["|x − a| = b, |ax + b| = c, image, |x − a| < b", "Isoler, aucune solution, préimages, inéquation, sans valeur absolue", "Plus proche, |ax + b| ≥ c, vérification, |x² − k| = c, somme"];


const absDeux = () => { const a = nz(-4, 3), b = a + ri(2, 5);
return QX("Pour " + M(a + " \\le x < " + b) + ", écris " + M("f(x) = |" + lnT(1, -b) + "| - |" + lnT(1, -a) + "|") + " sans valeur absolue (expression réduite).", lnS(-2, a + b),
"Sur cet intervalle, " + M(lnT(1, -b) + " < 0") + " et " + M(lnT(1, -a) + " \\ge 0") + " : " + M("f(x) = -(" + lnT(1, -b) + ") - (" + lnT(1, -a) + ") = " + lnT(-2, a + b)) + ".",
{ ctx: "abs-deux-morceaux", guide: [GX(M("|" + lnT(1, -b) + "|") + " sur l'intervalle ?", lnS(-1, b), M(lnT(-1, b)) + ".")], traps: [TX(String(a - b), M(lnT(1, -b)) + " est négatif sur l'intervalle : " + M("|" + lnT(1, -b) + "| = " + lnT(-1, b)) + ".")] }); };
const contParam2 = () => { for (let t = 0; t < 30; t++) { const x0 = pk([1, 2, -1]), a = nz(-4, 4), b = nz(-6, 6), x1 = x0 + pk([1, 2]), c = x0 * x0 + b; if (a * x0 + (c - a * x0) !== c) continue; const d = c - a * x0;  const y1 = x1 * x1 + b;
return QP("On donne " + M("f(x) = \\begin{cases} ax" + tm(d, "", false) + " & \\text{si } x < " + x0 + " \\\\ x^2 + b & \\text{si } x \\ge " + x0 + " \\end{cases}") + ". On sait que " + M("f(" + x1 + ") = " + y1) + " et que le graphe de " + M("f") + " est continu. Détermine " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
M("f(" + x1 + ") = " + x1 * x1 + " + b = " + y1) + " (second morceau, " + M(x1 + " \\ge " + x0) + ") : " + M("b = " + b) + ". Continuité en " + M(x0) + " : " + M(par(x0) + "a" + tm(d, "", false) + " = " + par(x0) + "^2 + " + par(b)) + ", " + M("a = " + a) + ".",
{ ctx: "continuite-param2", guide: [GR(M("b") + " ?", b, M(b) + "."), GR(M("a") + " ?", a, M(a) + ".")], traps: [TP([b, a], "Réponds « a ; b »."), TP([-a, b], "Continuité : les deux morceaux donnent la même valeur en " + M(x0) + ".")] }); } return null; };
const troisMorceaux = () => { const p = ri(-3, 0), q = p + ri(2, 4), a = nz(-3, 3), u = nz(-5, 5), v = nz(-4, 4);
const f = (x) => (x < p ? a * x + u : x < q ? x * x + v : -x + u + v); const S = f(p - 1) + f(p) + f(q);
return QN("On donne " + M("f(x) = \\begin{cases} " + lnT(a, u) + " & \\text{si } x < " + p + " \\\\ x^2" + tm(v, "", false) + " & \\text{si } " + p + " \\le x < " + q + " \\\\ " + lnT(-1, u + v) + " & \\text{si } x \\ge " + q + " \\end{cases}") + ". Calcule " + M("f(" + (p - 1) + ") + f(" + p + ") + f(" + q + ")") + ".", S,
M("f(" + (p - 1) + ") = " + f(p - 1)) + " (1er morceau), " + M("f(" + p + ") = " + f(p)) + " (2e morceau, car " + M(p + " \\le " + p) + "), " + M("f(" + q + ") = " + f(q)) + " (3e morceau). Somme : " + M(S) + ".",
{ ctx: "trois-morceaux", guide: [GR(M("f(" + p + ")") + " ?", f(p), M(f(p)) + " (deuxième morceau).")], traps: [TR(f(p - 1) + (a * p + u) + f(q), "En " + M("x = " + p) + ", c'est le DEUXIÈME morceau (inégalité large)."), TR(f(p - 1) + f(p) + (q * q + v), "En " + M("x = " + q) + ", c'est le TROISIÈME morceau.")] }); };
add("morceaux", 1, [old("morceaux", 1, ["image"]), old("morceaux", 1, ["lecture"]), old("morceaux", 1, ["tarif-taxi", "tarif-forfait", "tarif-velo", "tarif-parking"]), old("morceaux", 2, ["absmorceaux"])]);
add("morceaux", 2, [old("morceaux", 3, ["fof"]), old("morceaux", 2, ["equation"]), old("morceaux", 2, ["tarifinv-forfait", "tarifinv-velo", "tarifinv-taxi", "tarifinv-parking"]), old("morceaux", 3, ["continuite"])]);
add("morceaux", 3, [troisMorceaux, old("morceaux", 3, ["deux-affines"]), absDeux, contParam2]);
T13.morceaux = [["Image d'une fonction par morceaux (lecture, f(f(x)), frontières)", ["image", "lecture", "fof", "trois-morceaux"]], ["Équations et tarifs (problème inverse)", ["tarif-taxi", "tarif-forfait", "tarif-velo", "tarif-parking", "equation", "tarifinv-forfait", "tarifinv-velo", "tarifinv-taxi", "tarifinv-parking", "deux-affines"]],
["Valeur absolue par morceaux, continuité", ["absmorceaux", "continuite", "abs-deux-morceaux", "continuite-param2"]]];
C13L.morceaux = ["Image, lecture, tarif, |x − a| par morceaux", "f(f(x)), équation, tarif inverse, continuité", "Trois morceaux, deux affines, deux valeurs absolues, continuité à deux paramètres"];


const domaineSimple = () => { const a = pk([2, 3, 4, 5, 6]), k = pk([1, 2, 3, -2]);
return QSet("Soit " + M("f(x) = " + fr(k, "x")) + " et " + M("g(x) = x^2 - " + a * a) + ". Quelles valeurs faut-il exclure du domaine de " + M("f \\circ g") + " ?", [a, -a],
M("(f \\circ g)(x) = " + fr(k, "x^2 - " + a * a)) + " : il faut " + M("g(x) \\ne 0") + ", soit " + M("x \\ne " + -a) + " et " + M("x \\ne " + a) + ".", { ctx: "domaine-simple", guide: [GSet("Valeurs où " + M("g(x) = 0") + " ?", [a, -a], M("\\pm " + a) + ".")], traps: [TSt([0], "C'est la valeur interdite de " + M("f") + " ; pour " + M("f \\circ g") + ", c'est " + M("g(x)") + " qui ne doit pas valoir 0."), TSt([a * a], "Résous " + M("x^2 = " + a * a) + ".")] }); };
const compoFracVal = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), b = nz(-6, 6), d = nz(-5, 5), c = pk([1, 2, -1]), x0 = nz(-3, 3), gx = x0 * x0 + c, den = gx + d; if (!den || a * gx + b === 0) continue; const v = (a * gx + b) / den; if (Number.isInteger(r6(v)) && Math.abs(v) < 2) continue;
return QN("Soit " + M("f(x) = " + fr(lnT(a, b), lnT(1, d))) + " et " + M("g(x) = x^2" + tm(c, "", false)) + ". Calcule " + M("(f \\circ g)(" + x0 + ")") + " (fraction acceptée).", v,
M("g(" + x0 + ") = " + gx) + ", puis " + M("f(" + gx + ") = " + fr(a * gx + b, den) + " = " + fT(v)) + ".", { ctx: "compo-frac-valeur", guide: [GR(M("g(" + x0 + ")") + " ?", gx, M(gx) + "."), GR(M("f(" + gx + ")") + " ?", v, M(fT(v)) + ".")], traps: [TR(((a * x0 + b) / (x0 + d)) ** 2 + c, "C'est " + M("g \\circ f") + " : on applique d'abord " + M("g") + ".")] }); } return null; };
const compoEq = () => { const a = pk([2, 3, -2]), b = nz(-6, 6), r = pk([2, 3, 4, 5]), V = a * r * r + b;
return QSet("Soit " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = x^2") + ". Résous " + M("(f \\circ g)(x) = " + V) + ".", [r, -r],
M("(f \\circ g)(x) = " + a + "x^2" + tm(b, "", false)) + " ; " + M(a + "x^2" + tm(b, "", false) + " = " + V) + ", " + M("x^2 = " + r * r) + ", " + M("x = " + -r) + " ou " + M("x = " + r) + ".",
{ ctx: "compo-equation", guide: [GX("Expression de " + M("(f \\circ g)(x)") + " ?", a + "*x^2" + (b < 0 ? " - " + -b : " + " + b), M(a + "x^2" + tm(b, "", false)) + ".")], traps: [TSt([r], M("x^2 = " + r * r) + " a deux solutions."), TSt([Math.sqrt(Math.abs((V - b) * a)) || 99], "C'est " + M("f \\circ g") + " : on applique d'abord " + M("g") + ".")] }); };
const compoParam = () => { for (let t = 0; t < 30; t++) { const b = nz(-6, 6), c = pk([2, 3, -2, 4]), d = nz(-6, 6);  const a = (c * b + d - b) / d; if (!Number.isInteger(r6(a)) || a === 0 || a === 1 || a === c) continue;
return QN("Soit " + M("f(x) = ax" + tm(b, "", false)) + " et " + M("g(x) = " + lnT(c, d)) + ". Pour quelle valeur de " + M("a") + " a-t-on " + M("f \\circ g = g \\circ f") + " ?", a,
M("(f \\circ g)(x) = a(" + lnT(c, d) + ")" + tm(b, "", false) + " = " + c + "ax + " + par(d) + "a" + tm(b, "", false)) + " ; " + M("(g \\circ f)(x) = " + c + "(ax" + tm(b, "", false) + ")" + tm(d, "", false) + " = " + c + "ax" + tm(c * b + d, "", false)) + ". On égale les constantes : " + M(par(d) + "a" + tm(b, "", false) + " = " + (c * b + d)) + ", " + M("a = " + a) + ".",
{ ctx: "compo-param", guide: [GR("Constante de " + M("(g \\circ f)(x)") + " ?", c * b + d, M(c * b + d) + ".")], traps: [TR(c, "Les coefficients de " + M("x") + " sont toujours égaux ; ce sont les constantes qui décident.")] }); } return null; };
add("compo", 1, [old("compo", 1, ["v27-compo-tab"]), oldT("compo", 1, /Calcule/, "compo-valeur"), old("compo", 1, ["v27-compo-temp"]), old("compo", 1, ["v27-compo-expr"]), domaineSimple]);
add("compo", 2, [old("compo", 2, ["compo-n3-0"]), old("compo", 2, ["v27-compo-ff"]), old("compo", 2, ["compo-n2-0"]), compoEq]);
add("compo", 3, [old("compo", 3, ["domaine-racine"]), old("compo", 3, ["domaine-composee"]), old("compo", 3, ["homographique-affine"]), compoParam, compoFracVal]);
T13.compo = [["Image par une composée (tableau, contexte, f∘f, homographique)", ["v27-compo-tab", "compo-valeur", "v27-compo-temp", "compo-n3-0", "v27-compo-ff", "compo-frac-valeur"]], ["Expression d'une composée (affine, carré, homographique ; paramètre)", ["v27-compo-expr", "compo-n2-0", "homographique-affine", "compo-param"]],
["Domaine d'une composée, équation", ["domaine-simple", "compo-equation", "domaine-racine", "domaine-composee"]]];
C13L.compo = ["(f∘g)(a), tableau de valeurs, contexte, expression, valeur exclue", "Différence de composées, f∘f, expression, (f∘g)(x) = k", "Domaine avec racine, domaine de h∘f, homographique, f∘g = g∘f"];


const injChoix = () => { const L = [["x^3", true], ["2x - 5", true], ["x^2", false], ["|x|", false], ["x^2 + 1", false], ["\\sqrt{x^2}", false]], good = pk(L.filter((x) => x[1])), bads = L.filter((x) => !x[1]).sort(() => R.rand() - 0.5).slice(0, 3), opts = [good].concat(bads).sort(() => R.rand() - 0.5);
return choose("Laquelle de ces fonctions, définies sur " + M("\\mathbb{R}") + ", est injective (deux nombres différents ont toujours des images différentes) ?", opts.map((o) => [M("f(x) = " + o[0]), o[1], M(o[0]) + " prend la même valeur en " + M("x") + " et en " + M("-x") + " : par exemple en " + M("2") + " et " + M("-2") + "."]),
M("f(x) = " + good[0]) + " est strictement croissante : elle ne prend jamais deux fois la même valeur.", { ctx: "injective-choix" }); };
const imageIntervalle = (neg) => () => { for (let t = 0; t < 30; t++) { const h = ri(-3, 3), k = nz(-6, 6), p = h - ri(1, 3), q = h + ri(1, 4), s = neg ? -1 : 1, f = (x) => s * (x - h) ** 2 + k, vals = [f(p), f(q), k], m = Math.min(...vals), Mx = Math.max(...vals);
const fx = (neg ? "-" : "") + (h ? "(x" + tm(-h, "", false) + ")^2" : "x^2") + tm(k, "", false);
return QP("Soit " + M("f(x) = " + fx) + ", restreinte à " + M("[" + p + " \\,;\\, " + q + "]") + ". Son ensemble image est un intervalle " + M("[m \\,;\\, M]") + ". Réponds « m ; M ».", [m, Mx],
"Le sommet " + M(pt("S", h, k)) + " est dans l'intervalle ; " + M("f(" + p + ") = " + f(p)) + ", " + M("f(" + q + ") = " + f(q)) + ". " + (neg ? "Maximum au sommet " : "Minimum au sommet ") + M(k) + " : image " + M("[" + m + " \\,;\\, " + Mx + "]") + ".",
{ ctx: neg ? "image-intervalle-neg" : "image-intervalle", guide: [GR(M("f(" + p + ")") + " ?", f(p), M(f(p)) + "."), GR(M("f(" + q + ")") + " ?", f(q), M(f(q)) + ".")], traps: [TP([Math.min(f(p), f(q)), Math.max(f(p), f(q))], "Le sommet est dans l'intervalle : " + (neg ? "le maximum" : "le minimum") + " est " + M(k) + ".")] }); } return null; };

const restreindreNeg = (frac) => () => { const b = frac ? pk([-7, -5, -3, -1, 1, 3, 5, 7]) : 2 * nz(-5, 5), c = nz(-6, 6), h = b / 2, k = c + (b * b) / 4, side = pk(["droite", "gauche"]);
return QP("La fonction " + M("f(x) = -x^2" + tm(b, "x", false) + tm(c, "", false)) + " est une bijection de " + (side === "droite" ? M("[a \\,;\\, +\\infty[") + ", avec " + M("a") + " le plus petit possible," : M("]-\\infty \\,;\\, a]") + ", avec " + M("a") + " le plus grand possible,") + " vers " + M("]-\\infty \\,;\\, b]") + ". Réponds « a ; b ».", [h, k],
"Forme canonique : " + M("f(x) = -(x" + tm(-h, "", false) + ")^2" + tm(k, "", false)) + ", sommet " + M(pt("S", h, k)) + " (maximum). On garde une branche : " + M("a = " + fT(h)) + ", et les images forment " + M("]-\\infty \\,;\\, " + fT(k) + "]") + " : " + M("b = " + fT(k)) + ".",
{ ctx: "restreindre-neg", guide: [GR("Abscisse du sommet " + M(fr("-b", "2a")) + " ?", h, M(fT(h)) + "."), GR("Ordonnée du sommet ?", k, M(fT(k)) + ".")], traps: [TP([-h, k], "Sommet " + M("x = " + fr("-b", "2a")) + " avec " + M("a = -1") + " : attention au signe."), TP([h, c], "Le maximum est atteint au sommet, pas en " + M("x = 0") + ".")] }); };
const preimageNeg = () => { const h = nz(-4, 4), k = nz(-3, 8), d = pk([2, 3, 4]), y = k - d * d, x = h - d;
return QN("La fonction " + M("f(x) = -(x" + tm(-h, "", false) + ")^2" + tm(k, "", false)) + " est une bijection de " + M("]-\\infty \\,;\\, " + h + "]") + " vers " + M("]-\\infty \\,;\\, " + k + "]") + ". Quel nombre de " + M("]-\\infty \\,;\\, " + h + "]") + " a pour image " + M(y) + " ?", x,
M("-(x" + tm(-h, "", false) + ")^2" + tm(k, "", false) + " = " + y) + ", " + M("(x" + tm(-h, "", false) + ")^2 = " + d * d) + ", " + M("x = " + h + " \\pm " + d) + " ; dans " + M("]-\\infty \\,;\\, " + h + "]") + " : " + M("x = " + x) + ".",
{ ctx: "preimage-neg", guide: [GR(M("(x" + tm(-h, "", false) + ")^2") + " = ?", d * d, M(d * d) + ".")], traps: [TR(h + d, "Cette solution n'est pas dans " + M("]-\\infty \\,;\\, " + h + "]") + ".")] }); };
const restreindreNegFrac = () => { const q = restreindreNeg(true)(); return q && Object.assign(q, { ctx: "restreindre-frac" }); };
add("bijection", 1, [old("bijection", 1, ["v27-bij-preimage"]), old("bijection", 1, ["v27-bij-gauche"]), oldT("bijection", 2, /plus petit possible/, "bij-canonique"), injChoix]);
add("bijection", 2, [old("bijection", 2, ["v27-bij2-gauche"]), old("bijection", 2, ["v27-bij2-preimage"]), imageIntervalle(false), restreindreNeg(false)]);
add("bijection", 3, [oldT("bijection", 3, /injectives/, "compter-injectives"), preimageNeg, imageIntervalle(true), restreindreNegFrac]);

T13.bijection = [["Restreindre une parabole (A et B les plus grands possibles)", ["v27-bij-gauche", "bij-canonique", "v27-bij2-gauche", "restreindre-neg", "restreindre-frac"]], ["Préimage par une bijection restreinte", ["v27-bij-preimage", "v27-bij2-preimage", "preimage-neg"]],
["Injective, ensemble image", ["injective-choix", "image-intervalle", "image-intervalle-neg", "compter-injectives"]]];
C13L.bijection = ["Branche gauche ou droite, préimage, fonction injective", "Forme développée, préimage, ensemble image, parabole tournée vers le bas", "Compter les injectives, préimage sur la branche gauche, image d'un intervalle"];


const decOrdre = () => { const c = ri(2, 7), first = pk([0, 1]), opts = [["h(x) = \\sqrt{x + " + c + "}", true, "Ici, on ajoute " + M(c) + " APRÈS la racine : c'est " + M("g \\circ f") + "."], ["h(x) = \\sqrt{x} + " + c, false, "On applique d'abord " + M("g") + " (ajouter " + M(c) + "), puis " + M("f") + " (la racine)."]];
if (first) opts.reverse();
return choose("Soit " + M("f(x) = \\sqrt{x}") + " et " + M("g(x) = x + " + c) + ". Laquelle de ces fonctions est " + M("h = f \\circ g") + " ?", opts, M("(f \\circ g)(x) = f(g(x)) = \\sqrt{x + " + c + "}") + " : on applique " + M("g") + " d'abord.", { ctx: "dec-ordre" }); };
const decTrois = () => { const c = nz(-5, 5), n = pk([2, 3, 4]);
return QX("On écrit " + M("h(x) = (\\sqrt{x}" + tm(c, "", false) + ")^{" + n + "}") + " sous la forme " + M("h = f \\circ g \\circ k") + " avec " + M("k(x) = \\sqrt{x}") + " et " + M("f(x) = x^{" + n + "}") + ". Donne " + M("g(x)") + ".", lnS(1, c),
"On part de " + M("x") + " : " + M("k") + " donne " + M("\\sqrt{x}") + ", " + M("g") + " ajoute " + M(c) + ", puis " + M("f") + " élève à la puissance " + M(n) + " : " + M("g(x) = " + lnT(1, c)) + ".", { ctx: "dec-trois", guide: [GX(M("g(x)") + " ?", lnS(1, c), M(lnT(1, c)) + ".")], traps: [TX("sqrt(x) + " + c, "C'est " + M("g \\circ k") + " ; " + M("g") + " seule ajoute " + M(c) + ".")] }); };
const decFFrac = () => { const a = pk([2, 3, 4]), b = nz(-5, 5), k = pk([3, 5, 7]), c = nz(-4, 4);
return QX("On écrit " + M("h(x) = " + fr(k, "(" + lnT(a, b) + ")^2") + tm(c, "", false)) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = " + lnT(a, b)) + ". Donne " + M("f(x)") + ".", k + "/x^2" + (c < 0 ? " - " + -c : " + " + c),
"On remplace " + M(lnT(a, b)) + " par " + M("x") + " : " + M("f(x) = " + fr(k, "x^2") + tm(c, "", false)) + ".", { ctx: "dec-f-frac", guide: [GX(M("f(x)") + " ?", k + "/x^2" + (c < 0 ? " - " + -c : " + " + c), M(fr(k, "x^2") + tm(c, "", false)) + ".")], traps: [TX(k + "/x" + (c < 0 ? " - " + -c : " + " + c), "Le carré reste : " + M("f(x) = " + fr(k, "x^2") + "\\ldots") + ".")] }); };
const decMax = () => { const h = nz(-4, 4), q = pk([1, 2, 3, 4]), k = q * pk([2, 3, 4, 5]), M0 = k / q;
return QN("La fonction " + M("h(x) = " + fr(k, "(x" + tm(-h, "", false) + ")^2 + " + q)) + " s'écrit " + M("f(g(x))") + " avec " + M("g(x) = (x" + tm(-h, "", false) + ")^2 + " + q) + " et " + M("f(x) = " + fr(k, "x")) + ". Quel est le maximum de " + M("h") + " ?", M0,
M("g(x) \\ge " + q) + " (minimum en " + M("x = " + h) + ") et " + M("f") + " est décroissante pour " + M("x > 0") + " : " + M("h") + " est maximale quand " + M("g") + " est minimale, " + M("h(" + h + ") = " + fr(k, q) + " = " + fT(M0)) + ".",
{ ctx: "dec-max", guide: [GR("Minimum de " + M("g") + " ?", q, M(q) + "."), GR("Maximum de " + M("h") + " ?", M0, M(fT(M0)) + ".")], traps: [TR(k, "Le dénominateur ne descend jamais sous " + M(q) + "."), TR(h, "C'est l'abscisse du maximum ; on demande la valeur.")] }); };
add("decomp", 1, [oldT("decomp", 1, /avec \\\(f\(x\)/, "dec-g-puiss"), old("decomp", 1, ["v27-dec-f"]), decOrdre, old("decomp", 2, ["v27-dec2-rac"])]);
add("decomp", 2, [old("decomp", 2, ["v27-dec2-f"]), oldT("decomp", 2, /avec \\\(f\(x\)/, "dec-g-puiss"), decTrois, decFFrac]);
add("decomp", 3, [oldT("decomp", 3, /avec \\\(g\(x\)/, "dec-f-canon"), old("decomp", 3, ["v27-dec3-somme"]), old("decomp", 3, ["v27-dec3-g"]), decMax]);
T13.decomp = [["Trouver la fonction intérieure g", ["dec-g-puiss", "v27-dec2-rac", "v27-dec3-g"]], ["Trouver la fonction extérieure f", ["v27-dec-f", "v27-dec2-f", "dec-f-frac", "dec-f-canon", "v27-dec3-somme"]],
["Ordre de composition, trois fonctions, extremum par décomposition", ["dec-ordre", "dec-trois", "dec-max"]]];
C13L.decomp = ["Intérieur d'une puissance ou d'une racine, extérieur, ordre de composition", "Extérieur d'une fraction, intérieur, trois fonctions", "Forme canonique, somme, intérieur, maximum par décomposition"];

Object.assign(C2C13, { cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax });
__reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();

