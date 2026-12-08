
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));



const eqMat = () => { for (let t = 0; t < 40; t++) { const A = [[nz(-3, 3), nz(-3, 3)], [nz(-3, 3), nz(-3, 3)]], d = det(A); if (Math.abs(d) !== 1 && Math.abs(d) !== 2) continue;
const X = [[nz(-4, 4), ri(-4, 4)], [ri(-4, 4), nz(-4, 4)]], B = mul(A, X), inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]], wrong = mul(B, inv);
if (wrong[0][0] === X[0][0] && wrong[0][1] === X[0][1]) continue;
return QP("Avec " + M("A = " + mX(A)) + " et " + M("B = " + mX(B)) + ", trouve la matrice " + M("X") + " telle que " + M("A \\cdot X = B") + ". Donne sa première ligne, « a ; b ».", X[0],
M("\\det A = " + d) + " : " + M("A^{-1} = " + mX(inv)) + ". On multiplie à GAUCHE par " + M("A^{-1}") + " : " + M("X = A^{-1}B = " + mX(X)) + ".",
{ ctx: "equation-matricielle", guide: [GR(M("\\det A") + " ?", d, M(d) + "."), GP("Première ligne de " + M("A^{-1}") + " ?", inv[0], M("(" + fT(inv[0][0]) + " \\,;\\, " + fT(inv[0][1]) + ")") + "."), GP("Première ligne de " + M("X = A^{-1}B") + " ?", X[0], M("(" + X[0][0] + " \\,;\\, " + X[0][1] + ")") + ".")],
traps: [TP(wrong[0], "Le produit n'est pas commutatif : X = A⁻¹B (A⁻¹ à gauche), pas BA⁻¹."), TP(mul(A, B)[0], "On multiplie par l'INVERSE de A."), TP([B[0][0] / A[0][0], B[0][1] / A[0][1]], "On ne divise pas une matrice terme à terme.")] }); } return null; };

const cisaillement = () => { const a = pk([1, 1, 2, -1]), k = nz(-4, 4), n = pk([3, 4, 5]); if (a === 2 && n === 5) return null; const v = n * a ** (n - 1) * k;
return QN("Soit " + M("A = " + mX([[a, k], [0, a]])) + ". Calcule " + M("A^{" + n + "}") + " et donne son coefficient en haut à droite.", v,
M("A^2 = " + mX([[a * a, 2 * a * k], [0, a * a]])) + ", " + M("A^3 = " + mX([[a ** 3, 3 * a * a * k], [0, a ** 3]])) + "… Par récurrence, " + M("A^{n} = " + "\\begin{pmatrix} a^{n} & n\\,a^{n-1}k \\\\ 0 & a^{n} \\end{pmatrix}") + " : ici " + M(n + " \\cdot " + par0(a ** (n - 1)) + " \\cdot " + par0(k) + " = " + v) + ".",
{ ctx: "puissance-cisaillement", guide: [GR("Coefficient en haut à droite de " + M("A^2") + " ?", 2 * a * k, M(2 * a * k) + "."), GR("Coefficient en haut à droite de " + M("A^3") + " ?", 3 * a * a * k, M(3 * a * a * k) + "."), GR("Et pour " + M("A^{" + n + "}") + " ?", v, M(v) + ".")],
traps: [TR(k ** n, "On ne met pas chaque coefficient à la puissance : calcule A², A³…"), TR(n * k, a === 1 ? "" : "Le coefficient diagonal " + a + " intervient aussi : \\(n·a^{n−1}·k\\)."), TR(a ** n * k, "Calcule A² puis A³ : le coefficient en haut à droite vaut \\(n·a^{n−1}·k\\).")].filter((x) => x.m) }); };
const par0 = (v) => (v < 0 ? "(" + v + ")" : String(v));
add("matrices", 1, [old("matrices", 1, ["matrice-vecteur"]), old("matrices", 1, ["combinaison"]), old("matrices", 1, ["determinant"]), old("matrices", 2, ["produit"]), old("matrices", 2, ["non-inversible"])]);
add("matrices", 2, [old("matrices", 2, ["inverse"]), old("matrices", 2, ["non-inversible"]), old("matrices", 3, ["carre"]), old("matrices", 3, ["det-produit"]), cisaillement]);
add("matrices", 3, [old("matrices", 3, ["det-multiple", "det-inverse"]), old("matrices", 3, ["cramer"]), eqMat, cisaillement]);
T15.matrices = [["Opérations (combinaison, produit, puissances, matrice × vecteur)", ["matrice-vecteur", "combinaison", "produit", "carre", "puissance-cisaillement"]], ["Déterminant et ses propriétés", ["determinant", "det-produit", "det-multiple", "det-inverse"]],
["Inverse ; équation A·X = B", ["inverse", "non-inversible", "equation-matricielle"]], ["Système par Cramer", ["cramer"]]];
C15L.matrices = ["Matrice × vecteur, combinaison, déterminant, produit, inversibilité", "Inverse, inversibilité, A², det(AB), puissances d'un cisaillement", "det(kA), det(A⁻¹), Cramer, A·X = B, puissances d'un cisaillement"];



const projDroite = () => { for (let t = 0; t < 60; t++) { const m = pk([1, 2, 3, -1, -2]), x = nz(-8, 8), y = nz(-8, 8), s = x + m * y, D = 1 + m * m; if (s % D !== 0 || s === 0) continue; const u = s / D, img = [u, m * u]; if (img[0] === x && img[1] === y) continue;
const dT = "y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x";
return QP("La projection orthogonale sur la droite " + M(dT) + " a pour matrice " + M("\\frac{1}{" + D + "}" + mX([[1, m], [m, m * m]])) + ". Donne l'image du point " + M("P(" + x + " \\,;\\, " + y + ")") + ". Réponds « x ; y ».", img,
M("\\frac{1}{" + D + "}\\begin{pmatrix} " + x + sg(m * y) + " \\\\ " + (m * x) + sg(m * m * y) + " \\end{pmatrix} = \\frac{1}{" + D + "}\\begin{pmatrix} " + s + " \\\\ " + m * s + " \\end{pmatrix} = \\begin{pmatrix} " + u + " \\\\ " + m * u + " \\end{pmatrix}") + ". Vérification : le point est sur " + M(dT) + ".",
{ ctx: "projection-droite", guide: [GR("Première composante avant division par " + M(D) + " ?", s, M(s) + "."), GP("Image ?", img, M("(" + u + " \\,;\\, " + m * u + ")") + ".")],
traps: [TP([s, m * s], "N'oublie pas le facteur 1/" + D + "."), TP([2 * u - x, 2 * m * u - y], "C'est l'image par la symétrie d'axe " + dT + " ; on demande la projection.")] }); } return null; };
add("translin", 1, [old("translin", 1, ["image-point"]), old("translin", 1, ["symdiag", "homothetie"]), old("translin", 1, ["rot90", "rot-90"]), old("translin", 1, ["aire-image"])]);
add("translin", 2, [old("translin", 2, ["antecedent"]), old("translin", 2, ["colonnes"]), old("translin", 2, ["composition"]), old("translin", 3, ["rotation-angle"]), projDroite]);
add("translin", 3, [old("translin", 3, ["aire-composee"]), old("translin", 3, ["aire-parametre"]), old("translin", 3, ["rotation-angle"]), projDroite, old("translin", 2, ["antecedent"])]);
T15.translin = [["Matrices des transformations usuelles (rotations, symétries, projections)", ["symdiag", "homothetie", "rot90", "rot-90", "rotation-angle", "projection-droite"]], ["Image, antécédent, matrice par les images", ["image-point", "antecedent", "colonnes"]],
["Composition de transformations", ["composition", "aire-composee"]], ["Déterminant et aires", ["aire-image", "aire-parametre"]]];
C15L.translin = ["Image d'un point, symétrie, homothétie, rotation d'un quart de tour, aire image", "Antécédent, matrice par les images, composition, rotation d'angle quelconque, projection", "Aire après composition, paramètre, rotation, projection sur une droite, antécédent"];


add("appllin", 1, [old("appllin", 1, ["noyau"]), old("appllin", 1, ["det-nul"]), old("appllin", 1, ["composantes-vers-canonique"]), old("appllin", 2, ["image"])]);
add("appllin", 2, [old("appllin", 2, ["image"]), old("appllin", 2, ["image-appartient"]), old("appllin", 2, ["composantes"]), old("appllin", 3, ["parametre-noyau"])]);
add("appllin", 3, [old("appllin", 3, ["image-par-base"]), old("appllin", 3, ["parametre-noyau"]), old("appllin", 3, ["changement-base"]), old("appllin", 2, ["image-appartient"])]);
T15.appllin = [["Noyau ; matrice non inversible", ["noyau", "det-nul", "parametre-noyau"]], ["Image d'une application linéaire", ["image", "image-appartient"]], ["Composantes dans une base ; image par une base", ["composantes-vers-canonique", "composantes", "changement-base", "image-par-base"]]];
C15L.appllin = ["Noyau, paramètre pour un noyau non nul, composantes, image", "Image, appartenance à l'image, composantes, paramètre et noyau", "Image par une base, paramètre et noyau, changement de base, appartenance"];


add("syslin", 1, [old("syslin", 1, ["det-systeme"]), old("syslin", 1, ["determinant-Dx", "determinant-Dy"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 2, ["parametre-m"])]);
add("syslin", 2, [old("syslin", 2, ["det3"]), old("syslin", 2, ["parametre-m"]), old("syslin", 2, ["inverse"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 3, ["probleme-*"])]);
add("syslin", 3, [old("syslin", 3, ["cramer3"]), old("syslin", 3, ["infinite"]), old("syslin", 3, ["probleme-*"]), old("syslin", 2, ["det3"])]);
T15.syslin = [["Forme matricielle ; déterminants D, Dₓ, D_y", ["det-systeme", "determinant-Dx", "determinant-Dy"]], ["Règle de Cramer (2 × 2, 3 × 3) ; inverse", ["cramer-x", "cramer-y", "cramer3", "inverse"]],
["Système avec paramètre", ["parametre-m", "infinite"]], ["Déterminant 3 × 3", ["det3"]], ["Problème à mettre en système", ["probleme-*"]]];
C15L.syslin = ["Forme matricielle, Dₓ, D_y, Cramer, paramètre", "Déterminant 3 × 3, paramètre, inverse, Cramer, problème", "Cramer 3 × 3, infinité de solutions, problème, déterminant 3 × 3"];



const sevQ = () => { const k = nz(-4, 4), c = nz(-5, 5), ok = pk([["\\{(x \\,;\\, y) : y = " + fT(k) + "x\\}", "droite par l'origine"], ["\\{(x \\,;\\, y) : " + (k < 0 ? "x - " + -k : "x + " + k) + "y = 0\\}", "droite par l'origine"], ["\\{(t \\,;\\, " + fT(k) + "t) : t \\in \\mathbb{R}\\}", "droite par l'origine"]]);
const opts = [["\\(" + ok[0] + "\\)", true], ["\\(\\{(x \\,;\\, y) : y = " + fT(k) + "x " + (c < 0 ? "- " + -c : "+ " + c) + "\\}\\)", false, "Ne contient pas le vecteur nul (0 ; 0) : pas un sous-espace."], ["\\(\\{(x \\,;\\, y) : xy = 0\\}\\)", false, "Réunion de deux droites : (1 ; 0) + (0 ; 1) = (1 ; 1) n'y est plus (pas stable par addition)."], ["\\(\\{(x \\,;\\, y) : x \\geq 0\\}\\)", false, "Pas stable par multiplication par −1 : (1 ; 0) y est, (−1 ; 0) non."]];
for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
return choose("Lequel de ces ensembles est un sous-espace vectoriel de " + M("\\mathbb{R}^2") + " ?", opts, "Un sous-espace contient le vecteur nul et est stable par addition et par multiplication par un réel : seule la " + ok[1] + " convient.",
{ ctx: "sous-espace", guide: [GR("Combien de ces ensembles contiennent le vecteur nul (0 ; 0) ?", 3, "Tous sauf la droite qui ne passe pas par l'origine : 3.")] }); };
add("bases", 1, [old("bases", 1, ["composantes-plan"]), old("bases", 1, ["vers-usuelle"]), old("bases", 1, ["liee-plan"]), sok(old("bases", 3, ["dimension"])), sevQ]);
add("bases", 2, [old("bases", 2, ["composantes-espace"]), old("bases", 2, ["combinaison-coplanaire"]), old("bases", 2, ["liee-espace"]), old("bases", 3, ["changement-base"])]);
add("bases", 3, [old("bases", 3, ["changement-base"]), old("bases", 3, ["appartenance"]), sok(old("bases", 3, ["dimension"])), old("bases", 2, ["combinaison-coplanaire"])]);
T15.bases = [["Composantes dans une base", ["composantes-plan", "vers-usuelle", "composantes-espace"]], ["Famille liée ou libre, coplanarité", ["liee-plan", "liee-espace", "combinaison-coplanaire"]], ["Sous-espace, sous-espace engendré, dimension", ["sous-espace", "appartenance", "dimension"]], ["Changement de base", ["changement-base"]]];
C15L.bases = ["Composantes dans une base du plan, retour aux coordonnées, famille liée, dimension", "Composantes dans l'espace, coplanarité, famille liée, changement de base", "Changement de base, appartenance à un sous-espace, dimension, coplanarité"];

Object.assign(C34C15, { eqMat, cisaillement, par0, projDroite, sevQ });
__reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();

