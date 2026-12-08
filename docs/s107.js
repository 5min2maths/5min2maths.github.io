
(function () {
if (typeof C2C13 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax, DG, sn, cs, dg, cosExact, angleExact, ambigu, angleObtus, deuxVisees, medianeCos, coteAire, aireIsocele, losange, aireTroisCotes, __reg } = C2C13;
const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));


const amplitudeNeg = () => { const a = pk([2, 3, 4, 5]), b = pk([2, 3]), d = nz(-4, 4), f = pk(["sin", "cos"]);
return QN("Quelle est la valeur maximale de " + M("f(x) = -" + a + "\\" + f + "(" + b + "x)" + tm(d, "", false)) + " ?", a + d,
M("\\" + f + "(" + b + "x)") + " varie entre " + M("-1") + " et " + M("1") + " ; " + M("-" + a + "\\" + f + "(" + b + "x)") + " entre " + M(-a) + " et " + M(a) + " : maximum " + M(a + tm(d, "", false) + " = " + (a + d)) + ".",
{ ctx: "amplitude-neg", guide: [GR("Amplitude ?", a, M(a) + ".")], traps: [TR(d - a, "Le signe « − » échange maximum et minimum, mais l'amplitude reste " + M(a) + "."), TR(-a + d + 2 * a, "Maximum = d + amplitude.")] }); };
const zeroRad = () => { const [c, k] = pk([[3, 2], [6, 2], [4, 2], [3, 3], [6, 3], [2, 3]]), sh = Math.PI / c, x0 = sh / k;
const n = 1, den = c * k;
return QN("Quel est le plus petit zéro strictement positif de " + M("f(x) = \\sin\\left(" + k + "x - " + fr("\\pi", c) + "\\right)") + " (x en radians) ? (valeur exacte, avec " + M("\\pi") + ")", x0,
M("\\sin u = 0") + " pour " + M("u = m\\pi") + " ; " + M(k + "x - " + fr("\\pi", c) + " = 0") + " donne " + M("x = " + fr("\\pi", den)) + " (plus petit positif).", { ctx: "zero-rad", canon: "π/" + den, guide: [GR("Valeur de " + M(k + "x") + " (avec π) ?", sh, M(fr("\\pi", c)) + ".")], traps: [TR(sh, "Divise encore par " + M(k) + "."), TR(-sh / k, "On cherche un zéro POSITIF.")] }); };
const periodeParam = () => { const [b, P, Pt] = pk([[0.5, 4 * Math.PI, "4\\pi"], [0.25, 8 * Math.PI, "8\\pi"], [3, (2 * Math.PI) / 3, fr("2\\pi", 3)], [4, Math.PI / 2, fr("\\pi", 2)], [1 / 3, 6 * Math.PI, "6\\pi"]]), a = pk([2, 3, -2]);
return QN("Pour quelle valeur de " + M("b > 0") + " la fonction " + M("f(x) = " + a + "\\sin(bx)") + " (x en radians) a-t-elle pour période " + M(Pt) + " ? (fraction acceptée)", b,
"La période de " + M("\\sin(bx)") + " est " + M(fr("2\\pi", "b")) + " : " + M(fr("2\\pi", "b") + " = " + Pt) + ", " + M("b = " + fT(b)) + ".", { ctx: "periode-param", guide: [GR(M("b") + " ?", b, M(fT(b)) + ".")], traps: [TR(1 / b, M("b = " + fr("2\\pi", "\\text{période}")) + ", pas l'inverse."), TR(Math.abs(a), "L'amplitude ne change pas la période.")] }); };
add("trigfn", 1, [old("trigfn", 1, ["amplitude"]), old("trigfn", 1, ["extremum"]), old("trigfn", 1, ["position-min", "position-max"]), old("trigfn", 2, ["periode-deg"])]);
add("trigfn", 2, [old("trigfn", 2, ["periode-rad"]), old("trigfn", 2, ["image"]), amplitudeNeg, zeroRad]);
add("trigfn", 3, [old("trigfn", 3, ["max-min-d", "max-min-a"]), old("trigfn", 3, ["zeros"]), old("trigfn", 3, ["min-cos", "max-sin"]), periodeParam]);
T13.trigfn = [["Amplitude, extremums, axe d'équilibre", ["amplitude", "extremum", "amplitude-neg", "max-min-d", "max-min-a"]], ["Période (degrés, radians)", ["periode-deg", "periode-rad", "periode-param"]],
["Position des extremums, zéros, image", ["position-min", "position-max", "image", "zero-rad", "zeros", "min-cos", "max-sin"]]];
C13L.trigfn = ["Amplitude, extremum, position du maximum, période en degrés", "Période en radians, image, maximum avec a < 0, zéro en radians", "a et d par max et min, nombre de zéros, premier extremum, b par la période"];


const EX = { 30: [["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2], ["\\frac{1}{2}", 0.5]], 45: [["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2], ["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2]], 60: [["\\frac{1}{2}", 0.5], ["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2]] };
const exactSimple = () => { const a = pk([30, 60]), f = pk(["cos", "sin"]), v = f === "cos" ? Math.cos(a * DG) : Math.sin(a * DG);
return QN("Donne la valeur exacte de " + M("\\" + f + " " + a + "°") + ".", v, M("\\" + f + " " + a + "° = " + (Math.abs(v - 0.5) < 1e-9 ? fr(1, 2) : fr("\\sqrt{3}", 2))) + " (triangle équilatéral coupé en deux).", { ctx: "exact-simple", canon: Math.abs(v - 0.5) < 1e-9 ? "1/2" : "√3/2", guide: [GR("Valeur ?", v, M(Math.abs(v - 0.5) < 1e-9 ? fr(1, 2) : fr("\\sqrt{3}", 2)) + ".")], traps: [TR(Math.abs(v - 0.5) < 1e-9 ? Math.sqrt(3) / 2 : 0.5, "Sinus et cosinus de " + M("30°") + " et " + M("60°") + " sont échangés.")] }); };
const coordAxe = () => { const a = pk([90, 180, 270, 360, -90]), P = [Math.round(Math.cos(a * DG)), Math.round(Math.sin(a * DG))];
return QP("Donne les coordonnées du point du cercle trigonométrique associé à l'angle " + M(a + "°") + ". Réponds « x ; y ».", P, "Le point est " + M("(\\cos(" + a + "°) \\,;\\, \\sin(" + a + "°)) = (" + P[0] + " \\,;\\, " + P[1] + ")") + " : sur un axe, à une distance 1 de l'origine.",
{ ctx: "coord-axe", guide: [GR(M("\\cos " + a + "°") + " ?", P[0], M(P[0]) + ".")], traps: [TP([P[1], P[0]], "x = cos, y = sin.")] }); };
const arc = () => { const r = pk([3, 4, 5, 6, 8, 10]), [tT, tv] = pk([[fr("\\pi", 3), Math.PI / 3], [fr("2\\pi", 3), (2 * Math.PI) / 3], [fr("3\\pi", 4), (3 * Math.PI) / 4], [fr("5\\pi", 6), (5 * Math.PI) / 6], ["1{,}5", 1.5], ["2", 2]]), L = r * tv;
return QR("Calcule la longueur d'un arc de cercle de rayon " + M(r) + " cm et d'angle au centre " + M(tT) + " rad (en cm, au centième).", L, 0.01, "En radians, " + M("L = r\\theta = " + r + " \\cdot " + tT + " \\approx " + nb(Math.round(L * 100) / 100)) + " cm.",
{ ctx: "arc", guide: [GR("Longueur (au centième) ?", L, M(nb(Math.round(L * 100) / 100)) + ".", 0.01)], traps: [TR((L * Math.PI) / 180, "L'angle est déjà en radians : " + M("L = r\\theta") + ".")] }); };
const radTours = () => { const [n, d] = pk([[17, 6], [13, 4], [11, 3], [19, 6], [9, 4], [-5, 6], [-7, 4]]), v = ((((n / d) % 2) + 2) % 2), num = Math.round(v * d);
return QN("Quel angle de " + M("[0 \\,;\\, 2\\pi[") + " a le même point sur le cercle trigonométrique que " + M(fr((n < 0 ? "-" : "") + Math.abs(n) + "\\pi", d)) + " ? (valeur exacte, avec " + M("\\pi") + ")", v * Math.PI,
"On " + (n > 0 ? "retire" : "ajoute") + " des tours de " + M("2\\pi = " + fr(2 * d + "\\pi", d)) + " : " + M(fr(num + "\\pi", d)) + ".", { ctx: "rad-tours", canon: num + "π/" + d, guide: [GR("Valeur (avec π) ?", v * Math.PI, M(fr(num + "\\pi", d)) + ".")], traps: [TR(((n / d) * Math.PI) % Math.PI, "Un tour vaut " + M("2\\pi") + ", pas " + M("\\pi") + ".")] }); };
add("trigcercle", 1, [old("trigcercle", 1, ["deg-rad", "rad-deg"]), old("trigcercle", 1, ["quadrant"]), exactSimple, coordAxe]);
add("trigcercle", 2, [old("trigcercle", 2, ["angle-cos", "angle-sin"]), old("trigcercle", 2, ["coordonnees"]), old("trigcercle", 2, ["sin-exact", "cos-exact"]), arc]);
add("trigcercle", 3, [old("trigcercle", 3, ["tours"]), old("trigcercle", 3, ["coord-rad"]), old("trigcercle", 3, ["tan-exact"]), radTours]);
T13.trigcercle = [["Degrés et radians, quadrants, tours, longueur d'arc", ["deg-rad", "rad-deg", "quadrant", "arc", "tours", "rad-tours"]], ["Valeurs exactes (sin, cos, tan)", ["exact-simple", "sin-exact", "cos-exact", "tan-exact"]],
["Coordonnées d'un point du cercle, angle depuis sin ou cos", ["coord-axe", "coordonnees", "angle-cos", "angle-sin", "coord-rad"]]];
C13L.trigcercle = ["Conversions, quadrant, sin et cos de 30° et 60°, points sur les axes", "Angle depuis sin ou cos, coordonnées, valeurs exactes, longueur d'arc", "Tours, coordonnées en radians, tangente, angle ramené à [0 ; 2π["];


const sinXPlus = () => { const c = pk([10, 20, 30, 40, 50, 60]), f = pk(["sin", "cos"]), v = f === "sin" ? 90 : 0, x = (((v - c) % 360) + 360) % 360;
return QSet("Résous " + M("\\" + f + "(x + " + c + "°) = 1") + " pour " + M("0° \\le x < 360°") + ". (en degrés)", [x], M("\\" + f + " u = 1") + " pour " + M("u = " + v + "° + k \\cdot 360°") + " : " + M("x + " + c + "° = " + (v || 360) + "°") + ", " + M("x = " + x + "°") + ".",
{ ctx: "sin-x-plus", guide: [GR("Angle " + M("u") + " tel que " + M("\\" + f + " u = 1") + " (entre 0° et 360°) ?", v || 360, M((v || 360) + "°") + ".")], traps: [TSt([v + c], "On SOUSTRAIT " + M(c + "°") + " pour isoler " + M("x") + ".")] }); };
const cosIntervalle = () => { const [k, r, f] = pk([["\\frac{1}{2}", 60, "cos"], ["\\frac{\\sqrt{2}}{2}", 45, "cos"], ["\\frac{\\sqrt{3}}{2}", 30, "cos"], ["\\frac{1}{2}", 30, "sin"], ["\\frac{\\sqrt{2}}{2}", 45, "sin"]]), sols = f === "cos" ? [r, -r, 360 - r, r - 360] : [r, 180 - r, r - 360, -180 - r];
return QSet("Résous " + M("\\" + f + " x = " + k) + " pour " + M("-360° \\le x < 360°") + ". (en degrés)", sols,
"Angle de référence " + M(r + "°") + " ; sur un tour " + M("[0° \\,;\\, 360°[") + " : " + M(zerosT(sols.filter((v) => v >= 0))) + " ; on retire un tour pour l'autre : " + M(zerosT(sols.filter((v) => v < 0))) + ". En tout " + M(zerosT(sols)) + ".",
{ ctx: "cos-intervalle", guide: [GSet("Solutions dans " + M("[0° \\,;\\, 360°[") + " ?", sols.filter((v) => v >= 0), M(zerosT(sols.filter((v) => v >= 0))) + ".")], traps: [TSt(sols.filter((v) => v >= 0), "L'intervalle contient DEUX tours : il y a quatre solutions.")] }); };
add("trigeq", 1, [old("trigeq", 1, ["cos-pos", "sin-pos"]), old("trigeq", 1, ["valeurs-cles"]), old("trigeq", 2, ["isoler-sin", "isoler-cos"]), sinXPlus]);
add("trigeq", 2, [old("trigeq", 2, ["tan"]), old("trigeq", 2, ["2cos+1", "2sin+1"]), old("trigeq", 1, ["cos-neg", "sin-neg"]), old("trigeq", 3, ["sin=cos"])]);
add("trigeq", 3, [old("trigeq", 3, ["sin-kx"]), old("trigeq", 3, ["sin-egal-sin"]), old("trigeq", 3, ["carre"]), old("trigeq", 3, ["isoler2-sin", "isoler2-cos"]), cosIntervalle]);
T13.trigeq = [["sin x = k, cos x = k (valeurs clés, intervalle de deux tours)", ["cos-pos", "sin-pos", "valeurs-cles", "cos-neg", "sin-neg", "cos-intervalle"]], ["Isoler la fonction, tangente", ["isoler-sin", "isoler-cos", "tan", "2cos+1", "2sin+1", "isoler2-sin", "isoler2-cos"]],
["sin(x + c), sin(kx), sin A = sin B, sin x = cos x, carré", ["sin-x-plus", "sin=cos", "sin-kx", "sin-egal-sin", "carre"]]];
C13L.trigeq = ["Valeurs clés, isoler, sin(x + c) = 1", "Tangente, 2 sin x + 1 = 0, cos et sin négatifs, sin x = cos x", "sin(kx), sin A = sin B, carré, deux tours"];


const complSimple = () => { const v = pk([0.2, 0.3, 0.6, 0.75, 0.8]), f = pk(["sin", "cos"]), g = f === "sin" ? "cos" : "sin";
return QN("On sait que " + M("\\" + f + "\\alpha = " + nb(v)) + ". Que vaut " + M("\\" + g + "(90° - \\alpha)") + " ?", v, "Angles complémentaires : " + M("\\" + g + "(90° - \\alpha) = \\" + f + "\\alpha = " + nb(v)) + ".",
{ ctx: "compl-simple", guide: [GR("Valeur ?", v, M(nb(v)) + ".")], traps: [TR(-v, "Pas de changement de signe : " + M("90° - \\alpha") + " est aussi un angle aigu si " + M("\\alpha") + " l'est."), TR(Math.sqrt(1 - v * v), "Avec " + M("90° - \\alpha") + ", sinus et cosinus s'échangent.")] }); };
const assocDeux = () => { const [s, c] = pk([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]]), w = pk(["cos180", "cos-180+", "sin360"]);
const V = w === "cos180" ? -c : w === "cos-180+" ? -c : -s, E = w === "cos180" ? "\\cos(180° - \\alpha)" : w === "cos-180+" ? "\\cos(180° + \\alpha)" : "\\sin(360° - \\alpha)";
return QN("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + nb(s)) + ". Calcule " + M(E) + ".", V,
M("\\cos\\alpha = \\sqrt{1 - " + nb(s) + "^2} = " + nb(c)) + " (angle aigu) ; " + M(E + " = " + (w === "sin360" ? "-\\sin\\alpha" : "-\\cos\\alpha") + " = " + nb(V)) + ".",
{ ctx: "assoc-deux", guide: [GR(M("\\cos\\alpha") + " ?", c, M(nb(c)) + ".")], traps: [TR(-V, "Attention au signe de l'angle associé."), TR(w === "sin360" ? -c : -s, "Associé de " + M("\\alpha") + " : " + (w === "sin360" ? "on garde le sinus." : "on garde le cosinus."))] }); };
const assocRad = () => { const v = pk([0.2, 0.3, 0.4, 0.6]), V = v + v + v;
return QN("On sait que " + M("\\sin x = " + nb(v)) + " (x en radians). Calcule " + M("\\sin(\\pi - x) + \\cos\\left(" + fr("\\pi", 2) + " - x\\right) - \\sin(-x)") + ".", V,
M("\\sin(\\pi - x) = \\sin x") + ", " + M("\\cos\\left(" + fr("\\pi", 2) + " - x\\right) = \\sin x") + ", " + M("\\sin(-x) = -\\sin x") + " : " + M("3\\sin x = " + nb(V)) + ".",
{ ctx: "assoc-rad", guide: [GR(M("\\cos\\left(" + fr("\\pi", 2) + " - x\\right)") + " ?", v, M(nb(v)) + ".")], traps: [TR(v, M("-\\sin(-x) = +\\sin x") + "."), TR(-v, "Trois termes valent " + M("\\sin x") + ".")] }); };
add("trigassoc", 1, [old("trigassoc", 1, ["reference"]), old("trigassoc", 1, ["assoc-sin180-alpha", "assoc-cos180-alpha", "assoc-sin180+alpha", "assoc-sin-alpha", "assoc-cos-alpha", "assoc-cos360-alpha"]), old("trigassoc", 1, ["pythagore"]), complSimple]);
add("trigassoc", 2, [old("trigassoc", 2, ["complementaire"]), old("trigassoc", 2, ["tan"]), old("trigassoc", 2, ["obtus"]), assocDeux]);
add("trigassoc", 3, [old("trigassoc", 3, ["quadrant-1", "quadrant-4"]), old("trigassoc", 3, ["expression"]), old("trigassoc", 3, ["combinaison"]), assocRad]);
T13.trigassoc = [["Angles associés (−α, 180° ± α, 360° − α, π − x)", ["reference", "assoc-sin180-alpha", "assoc-cos180-alpha", "assoc-sin180+alpha", "assoc-sin-alpha", "assoc-cos-alpha", "assoc-cos360-alpha", "assoc-deux", "assoc-rad"]],
["Relations fondamentales (sin² + cos² = 1, tangente, quadrant)", ["pythagore", "tan", "obtus", "quadrant-1", "quadrant-4", "expression"]], ["Angles complémentaires, combinaisons", ["compl-simple", "complementaire", "combinaison"]]];
C13L.trigassoc = ["Angle de référence, angles associés, Pythagore, complémentaire", "90° + α, tangente, angle obtus, associé et Pythagore", "Quadrant donné, sin² − cos², combinaison, radians"];


const tripleSin = () => { const [k, r, kT] = pk([["\\frac{1}{2}", 30, "1/2"], ["\\frac{\\sqrt{2}}{2}", 45, "√2/2"], ["\\frac{\\sqrt{3}}{2}", 60, "√3/2"]]), sols = [r, 180 - r, 360 + r, 540 - r].map((u) => u / 3).filter((x) => x < 180);
return QSet("Résous " + M("\\sin(3x) = " + k) + " pour " + M("0° \\le x < 180°") + ". (en degrés)", sols,
"On pose " + M("u = 3x") + ", avec " + M("0° \\le u < 540°") + " : " + M("u = " + r + "°, " + (180 - r) + "°, " + (360 + r) + "°") + (540 - r < 540 ? " ou " + M((540 - r) + "°") : "") + " ; puis " + M("x = " + fr("u", 3)) + " : " + M(zerosT(sols)) + ".",
{ ctx: "triple-sin", guide: [GSet("Valeurs de " + M("u") + " dans " + M("[0° \\,;\\, 540°[") + " ?", [r, 180 - r, 360 + r, 540 - r], M(zerosT([r, 180 - r, 360 + r, 540 - r])) + ".")], traps: [TSt([r / 3, (180 - r) / 3], "Avec " + M("3x") + ", l'angle " + M("u") + " fait un tour et demi : il y a plus de solutions.")] }); };
const valeurModele = () => { const d = pk([4, 5, 6, 8, 10]), a = pk([1, 2, 3]), w = pk([30, 15]), t = pk(w === 30 ? [1, 5, 7, 11] : [2, 10, 14, 22]), v = d + a * sn(w * t);
return QN("La hauteur d'eau d'un port (en m) est " + M("h(t) = " + d + " + " + (a === 1 ? "" : a) + "\\sin(" + w + "t)") + " (t en heures, angle en degrés). Calcule " + M("h(" + t + ")") + ".", v,
M("h(" + t + ") = " + d + " + " + (a === 1 ? "" : a + " \\cdot ") + "\\sin(" + w * t + "°) = " + d + " + " + (a === 1 ? "" : a + " \\cdot ") + (sn(w * t) < 0 ? "\\left(" + fT(sn(w * t)) + "\\right)" : fT(sn(w * t))) + " = " + nb(v)) + " m.",
{ ctx: "valeur-modele", guide: [GR(M("\\sin(" + w * t + "°)") + " ?", sn(w * t), M(fT(sn(w * t))) + ".")], traps: [TR(d + a * Math.sin(w * t), "L'angle est en degrés."), TR(d + a, M("\\sin(" + w * t + "°)") + " ne vaut pas 1.")] }); };
add("trigeq2", 1, [old("trigeq2", 1, ["double-sin", "double-cos"]), old("trigeq2", 1, ["modele-max-bassin", "modele-min-serre", "modele-max-serre", "modele-min-bassin"]), old("trigeq2", 1, ["periode-min", "periode-h"]), valeurModele]);
add("trigeq2", 2, [tripleSin, old("trigeq2", 2, ["sinusoide-d", "sinusoide-a"]), old("trigeq2", 2, ["port-hauteur"]), old("trigeq2", 2, ["port-heure"])]);
add("trigeq2", 3, [old("trigeq2", 3, ["cos-bx-0"]), old("trigeq2", 3, ["roue-max", "roue-min"]), old("trigeq2", 3, ["port-equation"])]);
T13.trigeq2 = [["Équations sin(bx) = k, cos(bx) = k", ["double-sin", "double-cos", "triple-sin", "cos-bx-0"]], ["Modèle : amplitude, axe, période", ["modele-max-bassin", "modele-min-serre", "modele-max-serre", "modele-min-bassin", "periode-min", "periode-h", "sinusoide-d", "sinusoide-a", "roue-max", "roue-min"]],
["Modèle : valeur, instant (marée, grande roue)", ["valeur-modele", "port-hauteur", "port-heure", "port-equation"]]];
C13L.trigeq2 = ["sin(2x) = k, maximum d'un modèle, période, valeur du modèle", "sin(3x) = k, a et d d'une sinusoïde, hauteur et heure de marée", "cos(bx) = 0, grande roue, équation du port"];

Object.assign(C2C13, { amplitudeNeg, zeroRad, periodeParam, EX, exactSimple, coordAxe, arc, radTours, sinXPlus, cosIntervalle, complSimple, assocDeux, assocRad, tripleSin, valeurModele });
__reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();

