
(function () {
if (typeof C34C14 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, VF_DER, vraiFaux, tanHoriz, fact, Ar, Cb, nbT, factQuot, machines, anaRep, incompatibles, defectueuses, deuxEtapes, dixAuMoins, __reg } = C34C14;
const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));

const v3 = (a) => "\\begin{pmatrix} " + a.map(fT).join(" \\\\ ") + " \\end{pmatrix}";
const p3 = (n, a) => n + "(" + a.map(fT).join(" \\,;\\, ") + ")";
const partage = () => { for (let t = 0; t < 30; t++) { const A = [ri(-5, 5), ri(-5, 5), ri(-5, 5)], k = pk([2, 3, 4]), u = [nz(-3, 3), ri(-3, 3), nz(-3, 3)], B = A.map((x, i) => x + k * u[i]), j = ri(1, k - 1), Pt = A.map((x, i) => x + j * u[i]);
if (B.some((x) => Math.abs(x) > 12)) continue;
return QP("Soit " + M(p3("A", A)) + " et " + M(p3("B", B)) + ". Donne les coordonnées du point " + M("P") + " tel que " + M("\\vec{AP} = \\frac{" + j + "}{" + k + "}\\,\\vec{AB}") + ". Réponds « x ; y ; z ».", Pt,
M("\\vec{AB} = " + v3(B.map((x, i) => x - A[i]))) + " ; " + M("\\frac{" + j + "}{" + k + "}\\vec{AB} = " + v3(u.map((x) => j * x))) + " ; " + M("P = A + \\frac{" + j + "}{" + k + "}\\vec{AB} = " + p3("", Pt)) + ".",
{ ctx: "partage", guide: [GP(M("\\vec{AB}") + " ? (« x ; y ; z »)", B.map((x, i) => x - A[i]), M(v3(B.map((x, i) => x - A[i]))) + "."), GP(M("P") + " ? (« x ; y ; z »)", Pt, M(p3("P", Pt)) + ".")],
traps: [TP(u.map((x) => j * x), "C'est le vecteur AP : ajoute les coordonnées de A."), TP(B.map((x, i) => x - j * u[i]), "On part de A, pas de B.")] }); } return null; };
const alignesK = () => { for (let t = 0; t < 30; t++) { const A = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], u = [nz(-3, 3), nz(-3, 3), nz(-3, 3)], s = pk([2, 3, -1, -2]), C = A.map((x, i) => x + s * u[i]), B = A.map((x, i) => x + u[i]), k = C[2];
return QN("Pour quelle valeur de " + M("k") + " les points " + M(p3("A", A)) + ", " + M(p3("B", B)) + " et " + M("C(" + fT(C[0]) + " \\,;\\, " + fT(C[1]) + " \\,;\\, k)") + " sont-ils alignés ?", k,
M("\\vec{AB} = " + v3(u)) + " ; " + M("\\vec{AC}") + " doit être colinéaire : sa 1re composante " + M(C[0] - A[0]) + " donne le facteur " + M(s) + ", d'où " + M(xm(A[2], "k") + " = " + s + " \\cdot " + par(u[2])) + ", " + M("k = " + k) + ".",
{ ctx: "alignes-parametre", guide: [GR("Facteur " + M("\\lambda") + " tel que " + M("\\vec{AC} = \\lambda \\vec{AB}") + " (1re composante) ?", s, M(s) + "."), GR(M("k") + " ?", k, M(k) + ".")], traps: [TR(s * u[2], "C'est la 3e composante de AC : ajoute celle de A."), TR(A[2] + u[2], "C'est la cote de B.")] }); } return null; };
const gauches = () => { for (let t = 0; t < 30; t++) { const kind = ri(0, 2), A = [ri(-3, 3), ri(-3, 3), ri(-3, 3)], u = [nz(-2, 2), nz(-2, 2), nz(-2, 2)];
let v, B; if (kind === 0) { v = u.map((x) => 2 * x); B = [A[0] + ri(1, 3), A[1], A[2] + ri(1, 2)]; } else { v = [nz(-2, 2), nz(-2, 2), nz(-2, 2)]; if (v[0] * u[1] === v[1] * u[0] && v[1] * u[2] === v[2] * u[1]) continue;
if (kind === 1) { const s = ri(1, 2), r = ri(-2, 2); const I = A.map((x, i) => x + s * u[i]); B = I.map((x, i) => x - r * v[i]); } else B = [A[0] + 1, A[1] - 1, A[2] + 2]; }
const w = B.map((x, i) => x - A[i]), det = u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
const par0 = v[0] * u[1] === v[1] * u[0] && v[1] * u[2] === v[2] * u[1] && v[0] * u[2] === v[2] * u[0];
const real = par0 ? (w[0] * u[1] === w[1] * u[0] && w[1] * u[2] === w[2] * u[1] ? 3 : 0) : det === 0 ? 1 : 2; if (real === 3 || real !== kind) continue;
const dr = (P, d, l) => M(l + " : \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = " + v3(P) + " + " + (l === "d" ? "t" : "s") + v3(d));
return choose("Quelle est la position relative des droites " + dr(A, u, "d") + " et " + dr(B, v, "g") + " ?", [["parallèles (distinctes)", real === 0, "Les vecteurs directeurs sont-ils colinéaires ?"], ["sécantes", real === 1, "Cherche un point commun (système en t et s)."], ["gauches (ni parallèles ni sécantes)", real === 2, "Vecteurs directeurs non colinéaires : cherche un point commun."]],
real === 0 ? "Vecteurs directeurs colinéaires et le point " + M(p3("", B)) + " n'est pas sur " + M("d") + " : parallèles distinctes." : "Vecteurs directeurs non colinéaires ; le système " + M("A + t\\vec{u} = B + s\\vec{v}") + (real === 1 ? " a une solution : sécantes." : " n'a pas de solution : gauches."),
{ ctx: "position-droites" }); } return null; };
add("vect3d", 1, [old("vect3d", 1, ["composantes"]), old("vect3d", 1, ["milieu"]), old("vect3d", 1, ["combinaison"]), old("vect3d", 2, ["norme"])]);
add("vect3d", 2, [old("vect3d", 2, ["norme"]), old("vect3d", 2, ["parallelogramme"]), old("vect3d", 2, ["chasles"]), old("vect3d", 3, ["centre-gravite"])]);
add("vect3d", 3, [old("vect3d", 3, ["symetrique"]), old("vect3d", 3, ["norme-inconnue"]), old("vect3d", 3, ["centre-gravite"]), partage]);
T14.vect3d = [["Composantes, milieu, symétrique, centre de gravité", ["composantes", "milieu", "symetrique", "centre-gravite"]], ["Combinaisons, relation de Chasles, parallélogramme, partage", ["combinaison", "chasles", "parallelogramme", "partage"]], ["Norme", ["norme", "norme-inconnue"]]];
C14L.vect3d = ["Composantes, milieu, combinaison, norme", "Norme, parallélogramme, Chasles, centre de gravité", "Symétrique, norme inconnue, centre de gravité, point de partage"];
add("colin", 1, [old("colin", 1, ["colin-m"]), old("colin", 1, ["facteur"]), old("colin", 1, ["alignes"]), old("colin", 2, ["coplanaires"])]);
add("colin", 2, [old("colin", 2, ["alignes-deux"]), old("colin", 2, ["decomposition"]), old("colin", 2, ["coplanaires"]), old("colin", 3, ["colin-parametre"])]);
add("colin", 3, [old("colin", 3, ["colin-parametre"]), old("colin", 3, ["coplanaires-x"]), old("colin", 3, ["laser"]), alignesK]);
T14.colin = [["Vecteurs colinéaires (facteur, paramètre)", ["colin-m", "facteur", "colin-parametre"]], ["Points alignés", ["alignes", "alignes-deux", "laser", "alignes-parametre"]], ["Coplanarité, décomposition", ["coplanaires", "decomposition", "coplanaires-x"]]];
C14L.colin = ["Colinéarité, facteur, points alignés, coplanarité", "Alignement, décomposition, coplanarité, paramètre", "Paramètre, coplanarité, laser, alignement avec paramètre"];
add("droite3d", 1, [old("droite3d", 1, ["point-t"]), old("droite3d", 1, ["parametre"]), old("droite3d", 1, ["equation-AB"]), old("droite3d", 2, ["parallele"])]);
add("droite3d", 2, [old("droite3d", 2, ["plan-coord"]), old("droite3d", 2, ["coordonnee-manquante"]), old("droite3d", 2, ["parallele"]), old("droite3d", 3, ["parametre-direction"])]);
add("droite3d", 3, [old("droite3d", 3, ["intersection"]), old("droite3d", 3, ["avion"]), old("droite3d", 3, ["parametre-direction"]), old("droite3d", 2, ["plan-coord"])]);
T14.droite3d = [["Points d'une droite (paramètre, coordonnée manquante, trace)", ["point-t", "coordonnee-manquante", "plan-coord"]], ["Représentation paramétrique", ["parametre", "equation-AB", "parametre-direction"]], ["Droites parallèles ou sécantes", ["parallele", "intersection", "avion"]]];
C14L.droite3d = ["Point d'une droite, représentation paramétrique, parallèle", "Trace, coordonnée manquante, parallèle, direction", "Intersection, trajectoire d'avion, direction, trace"];
add("plans", 1, [old("plans", 1, ["point-st"]), old("plans", 1, ["point-plan-m"]), old("plans", 1, ["trace-axe"]), old("plans", 2, ["parallele"])]);
add("plans", 2, [old("plans", 2, ["parallele"]), old("plans", 2, ["param-appartenance"]), old("plans", 2, ["trace-plan"]), old("plans", 3, ["trois-points"])]);
add("plans", 3, [old("plans", 3, ["trois-points"]), old("plans", 3, ["param-cartesienne"]), old("plans", 3, ["toit"]), old("plans", 2, ["trace-plan"]), old("plans", 2, ["param-appartenance"])]);
T14.plans = [["Points d'un plan", ["point-st", "point-plan-m", "param-appartenance"]], ["Équation cartésienne (trois points, parallèle, paramétrique → cartésienne)", ["parallele", "trois-points", "param-cartesienne", "toit"]], ["Traces sur les axes et les plans de coordonnées", ["trace-axe", "trace-plan"]]];
C14L.plans = ["Point d'un plan, trace sur un axe, plan parallèle", "Plan parallèle, appartenance, traces, plan par trois points", "Plan par trois points, paramétrique → cartésienne, toit, traces"];
add("posrel", 1, [old("posrel", 1, ["droite-plan"]), old("posrel", 1, ["parallele-m"]), old("posrel", 1, ["plans-paralleles"]), old("posrel", 2, ["secantes-m"])]);
add("posrel", 2, [old("posrel", 2, ["deux-plans"]), old("posrel", 2, ["droite-contenue"]), old("posrel", 2, ["secantes-m"]), gauches]);
add("posrel", 3, [old("posrel", 3, ["trois-plans"]), old("posrel", 3, ["droite-AB-plan"]), old("posrel", 3, ["ombre"]), gauches]);
T14.posrel = [["Droite et plan", ["droite-plan", "parallele-m", "droite-contenue", "droite-AB-plan", "ombre"]], ["Deux ou trois plans", ["plans-paralleles", "deux-plans", "trois-plans"]], ["Deux droites (parallèles, sécantes, gauches)", ["secantes-m", "position-droites"]]];
C14L.posrel = ["Droite et plan, plans parallèles, droites sécantes", "Deux plans, droite contenue, droites gauches ou sécantes", "Trois plans, droite AB et plan, ombre, position de deux droites"];
add("pscal3d", 1, [old("pscal3d", 1, ["calcul"]), old("pscal3d", 1, ["orthogonal-m"]), old("pscal3d", 1, ["angle"]), old("pscal3d", 2, ["projection-longueur"])]);
add("pscal3d", 2, [old("pscal3d", 2, ["angle-triangle"]), old("pscal3d", 2, ["projection-longueur"]), old("pscal3d", 2, ["rectangle-m"]), old("pscal3d", 3, ["projection-vecteur"])]);
add("pscal3d", 3, [old("pscal3d", 3, ["projection-vecteur"]), old("pscal3d", 3, ["pied-droite"]), old("pscal3d", 3, ["pave-*"]), old("pscal3d", 2, ["angle-triangle"]), old("pscal3d", 2, ["rectangle-m"])]);
T14.pscal3d = [["Calcul du produit scalaire, orthogonalité", ["calcul", "orthogonal-m", "rectangle-m"]], ["Angle entre deux vecteurs", ["angle", "angle-triangle", "pave-*"]], ["Projection orthogonale", ["projection-longueur", "projection-vecteur", "pied-droite"]]];
C14L.pscal3d = ["Produit scalaire, orthogonalité, angle, projection", "Angle d'un triangle, projection, triangle rectangle", "Projection d'un vecteur, pied de la perpendiculaire, pavé, angle"];
add("distances", 1, [old("distances", 1, ["point-plan"]), old("distances", 1, ["plans-paralleles"]), old("distances", 1, ["aire-rectangle"]), old("distances", 2, ["point-droite"])]);
add("distances", 2, [old("distances", 2, ["point-droite"]), old("distances", 2, ["aire-formule"]), old("distances", 2, ["droite-plan"]), old("distances", 3, ["pyramide"])]);
add("distances", 3, [old("distances", 3, ["pyramide"]), old("distances", 3, ["distance-donnee"]), old("distances", 3, ["cable"]), old("distances", 2, ["aire-formule"])]);
T14.distances = [["Distance d'un point à un plan (plans parallèles, droite parallèle)", ["point-plan", "plans-paralleles", "droite-plan", "distance-donnee"]], ["Distance d'un point à une droite", ["point-droite", "cable"]], ["Aires et volumes", ["aire-rectangle", "aire-formule", "pyramide"]]];
C14L.distances = ["Distance point-plan, plans parallèles, aire, point-droite", "Point-droite, aire d'un triangle, droite-plan, pyramide", "Pyramide, distance donnée, câble, aire"];


const normal2D = () => { for (let t = 0; t < 30; t++) { const A = [nz(-6, 6), nz(-6, 6)], d = [2 * nz(-4, 4), 2 * nz(-4, 4)], B = [A[0] + d[0], A[1] + d[1]], g = g2(d[0], d[1]) * (d[0] < 0 ? -1 : 1), n = [d[0] / g, d[1] / g]; if (Math.abs(n[0]) === Math.abs(n[1])) continue;
const med = R.rand() < 0.5, C = [nz(-6, 6), nz(-6, 6)], P = med ? [A[0] + d[0] / 2, A[1] + d[1] / 2] : C, c = -(n[0] * P[0] + n[1] * P[1]); if (!c || (!med && (C[0] - A[0]) * d[1] === (C[1] - A[1]) * d[0])) continue;
const eq = M(P2([n[0], 0]) + (n[1] < 0 ? " - " : " + ") + (Math.abs(n[1]) === 1 ? "" : Math.abs(n[1])) + "y + c = 0"), pt = (X, Y) => "(" + X + " \\,;\\, " + Y + ")";
return QN((med ? "Dans le plan, la médiatrice de " + M("[AB]") + ", avec " + M("A" + pt(...A)) + " et " + M("B" + pt(...B)) : "Dans le triangle " + M("A" + pt(...A)) + ", " + M("B" + pt(...B)) + ", " + M("C" + pt(...C)) + ", la hauteur issue de " + M("C")) + " a une équation de la forme " + eq + ". Que vaut " + M("c") + " ?", c,
"Elle est perpendiculaire à " + M("(AB)") + " : " + M("\\overrightarrow{AB} = " + pt(...d)) + " est un vecteur normal, comme " + M(pt(...n)) + ". Elle passe par " + (med ? "le milieu " + M("M" + pt(...P)) + " de " + M("[AB]") : M("C" + pt(...C))) + " : " + M(n[0] + " \\cdot " + par(P[0]) + " + " + par(n[1]) + " \\cdot " + par(P[1]) + " + c = 0") + ", donc " + M("c = " + c) + ".",
{ ctx: med ? "mediatrice-plan" : "hauteur-plan", guide: (med ? [GP("Milieu " + M("M") + " de " + M("[AB]") + " ? Réponds « x ; y ».", P, M(pt(...P)) + ".")] : [GP("Composantes de " + M("\\overrightarrow{AB}") + " ? Réponds « x ; y ».", d, M(pt(...d)) + ".")]).concat([GR(M("c") + " ?", c, M(c) + ".")]),
traps: [TR(-c, "Signe : " + M("c = -(" + n[0] + "x_0 + " + par(n[1]) + "y_0)") + "."), med ? TR(-(n[0] * A[0] + n[1] * A[1]), "La médiatrice passe par le MILIEU de [AB], pas par A.") : TR(-(n[0] * A[0] + n[1] * A[1]), "La hauteur issue de C passe par C, pas par A.")] }); } return null; };
add("sphere", 1, [old("sphere", 1, ["plan-normal"]), old("sphere", 1, ["sphere-centre"]), old("sphere", 1, ["rayon-point"]), old("sphere", 2, ["plan-tangent"])]);
add("sphere", 2, [old("sphere", 2, ["plan-mediateur"]), old("sphere", 2, ["sphere-developpee"]), old("sphere", 2, ["plan-tangent"]), old("sphere", 3, ["cercle-section"]), normal2D]);
add("sphere", 3, [old("sphere", 3, ["cercle-section"]), old("sphere", 3, ["sphere-tangente"]), old("sphere", 3, ["droite-sphere"]), old("sphere", 2, ["sphere-developpee"])]);
T14.sphere = [["Plan normal, plan médiateur ; médiatrice et hauteur dans le plan", ["plan-normal", "plan-mediateur", "mediatrice-plan", "hauteur-plan"]], ["Équation d'une sphère (centre, rayon)", ["sphere-centre", "rayon-point", "sphere-developpee"]], ["Plan tangent, sphère tangente", ["plan-tangent", "sphere-tangente"]], ["Intersections (cercle de section, droite et sphère)", ["cercle-section", "droite-sphere"]]];
C14L.sphere = ["Plan normal, sphère (centre, rayon), plan tangent", "Plan médiateur, équation développée, plan tangent, section", "Cercle de section, sphère tangente, droite et sphère"];
add("pvect", 1, [old("pvect", 1, ["produit-vectoriel"]), old("pvect", 1, ["aire-parallelogramme"]), old("pvect", 1, ["produit-mixte"]), old("pvect", 2, ["aire-triangle"])]);
add("pvect", 2, [old("pvect", 2, ["aire-triangle"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"]), old("pvect", 2, ["plan-normal"]), old("pvect", 3, ["distance-point-droite"])]);
add("pvect", 3, [old("pvect", 3, ["distance-point-droite"]), old("pvect", 3, ["droites-gauches"]), old("pvect", 3, ["coplanaires-m"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"])]);
T14.pvect = [["Produit vectoriel, vecteur normal", ["produit-vectoriel", "plan-normal"]], ["Aires et volumes", ["aire-parallelogramme", "aire-triangle", "volume-parallelepipede", "volume-tetraedre"]], ["Produit mixte, coplanarité", ["produit-mixte", "coplanaires-m"]], ["Distances (point-droite, droites gauches)", ["distance-point-droite", "droites-gauches"]]];
C14L.pvect = ["Produit vectoriel, aire, produit mixte", "Aire d'un triangle, volume, vecteur normal, distance", "Distance point-droite, droites gauches, coplanarité, volume"];

Object.assign(C34C14, { v3, p3, partage, alignesK, gauches, normal2D });
__reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();


