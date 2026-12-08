
(function () {
if (typeof C34C14 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, __reg } = C34C14;
const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));


const sinAx = () => { const a = pk([2, 3, 4, 5, 6]), b = pk([2, 3, 4, 5, 7]); if (a === b) return null; const v = a / b;
return QN("Calcule " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{" + b + "x}") + ".", v,
M("\\frac{\\sin(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + " et " + M(lim(0) + " \\frac{\\sin u}{u} = 1") + " (avec " + M("u = " + a + "x") + ") : la limite vaut " + M(fT(v)) + ".",
{ ctx: "sin-ax-bx", guide: [GR("On écrit " + M("\\frac{\\sin(" + a + "x)}{" + b + "x} = k \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + ". Que vaut " + M("k") + " ?", v, M("k = \\frac{" + a + "}{" + b + "}") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(1 / b, "Il manque le facteur " + a + " : fais apparaître sin(" + a + "x) ÷ (" + a + "x)."), TR(b / a, "C'est l'inverse."), TR(1, "sin(u)/u tend vers 1 seulement si le dénominateur est exactement u = " + a + "x.")] }); };
const tanAx = () => { const a = pk([2, 3, 4, 5]), b = pk([3, 4, 5, 6, 7]); if (a === b || g2(a, b) === Math.min(a, b) && a % b === 0) return null; const v = a / b;
return QN("Calcule " + M(lim(0) + " \\frac{\\tan(" + a + "x)}{" + b + "x}") + ".", v,
M("\\tan(" + a + "x) = \\frac{\\sin(" + a + "x)}{\\cos(" + a + "x)}") + " : " + M("\\frac{\\tan(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x} \\cdot \\frac{1}{\\cos(" + a + "x)}") + " ; les deux derniers facteurs tendent vers 1 : limite " + M(fT(v)) + ".",
{ ctx: "tan-ax-bx", guide: [GR("Limite de " + M("\\frac{1}{\\cos(" + a + "x)}") + " en 0 ?", 1, M("\\cos 0 = 1") + "."), GR("Limite ?", v, M("\\frac{" + a + "}{" + b + "}") + ".")],
traps: [TR(1 / b, "Fais apparaître sin(" + a + "x) ÷ (" + a + "x) : il reste le facteur " + a + " ÷ " + b + "."), TR(b / a, "C'est l'inverse.")] }); };

const cubique = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3, -2, 1, -1]), p = pk([1, 2]), q = nz(-4, 4), r = nz(-5, 5), u = pk([1, 2]), w = nz(-6, 6);
const N2 = [p, q, r], D1 = [u, w], num = [p, q - a * p, r - a * q, -a * r], dn = [u, w - a * u, -a * w], Nv = pv(N2, a), Dv = pv(D1, a); if (!Dv || !Nv || Math.abs(Nv) === Math.abs(Dv) || pv(N2, -w / u) === 0) continue; const v = Nv / Dv;
if (Number.isInteger(r6(v)) && Math.abs(v) > 12) continue;
return QN("Calcule " + M(lim(a) + " \\frac{" + P2(num) + "}{" + P2(dn) + "}") + ".", v,
"En " + M(a) + ", le numérateur et le dénominateur s'annulent (forme " + M("\\frac{0}{0}") + ") : ils sont divisibles par " + M("(" + xm(a) + ")") + ". " + M(P2(num) + " = (" + xm(a) + ")(" + P2(N2) + ")") + " et " + M(P2(dn) + " = (" + xm(a) + ")(" + P2(D1) + ")") + ". On simplifie : " + M("\\frac{" + P2(N2) + "}{" + P2(D1) + "}") + " tend vers " + M("\\frac{" + Nv + "}{" + Dv + "} = " + fT(v)) + ".",
{ ctx: "cubique", guide: [GR("Après division par " + M("(" + xm(a) + ")") + ", le numérateur devient " + M(P2(N2)) + ". Sa valeur en " + M(a) + " ?", Nv, M(Nv) + "."), GR("Le dénominateur devient " + M(P2(D1)) + ". Sa valeur en " + M(a) + " ?", Dv, M(Dv) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(0, "0 ÷ 0 n'est pas un résultat : divise par (x − " + fT(a) + ") (Horner)."), TR(Dv / Nv, "Numérateur divisé par dénominateur."), TR(p / u, "Ce serait une limite à l'infini.")] }); } return null; };

const conjCarre = () => { const c = pk([1, 2, 3, 4]), k = pk([1, 2, 3, 4, 5, 8, 9]), v = k / (2 * c); if (Number.isInteger(v) && v > 2) return null; const rt = "\\sqrt{" + (c * c) + (k === 1 ? " - x^2" : " - " + k + "x^2") + "}";
return QN("Calcule " + M(lim(0) + " \\frac{" + c + " - " + rt + "}{x^2}") + ".", v,
"Forme " + M("\\frac{0}{0}") + ". On multiplie par la quantité conjuguée " + M(c + " + " + rt) + " : le numérateur devient " + M(c * c + " - (" + c * c + (k === 1 ? " - x^2" : " - " + k + "x^2") + ") = " + (k === 1 ? "" : k) + "x^2") + ", d'où " + M("\\frac{" + k + "}{" + c + " + " + rt + "}") + ", qui tend vers " + M("\\frac{" + k + "}{" + 2 * c + "} = " + fT(v)) + ".",
{ ctx: "conj-carre", guide: [GR("Après multiplication par la quantité conjuguée, le numérateur vaut " + M("kx^2") + ". Que vaut " + M("k") + " ?", k, M(k) + "."), GR("Le dénominateur " + M(c + " + " + rt) + " tend vers ?", 2 * c, M(2 * c) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(0, "0 ÷ 0 n'est pas un résultat : multiplie par la quantité conjuguée."), TR(k / c, "Le dénominateur tend vers " + c + " + " + c + " = " + 2 * c + "."), TR(-v, "Le numérateur devient " + c * c + " − (" + c * c + " − " + k + "x²) = +" + k + "x².")] }); };
const sinFact = () => { const a = pk([2, 3, 4, 5, 6]), b = pk([2, 3, 4, 5, -2, -3]); if (Math.abs(a) === Math.abs(b)) return null; const v = a / b;
return QN("Calcule " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{x^2" + sg(b) + "x}") + ".", v,
M("x^2" + sg(b) + "x = x(" + xm(-b) + ")") + " : " + M("\\frac{\\sin(" + a + "x)}{x(" + xm(-b) + ")} = \\frac{\\sin(" + a + "x)}{x} \\cdot \\frac{1}{" + xm(-b) + "}") + ". " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{x} = " + a) + " et " + M("\\frac{1}{" + xm(-b) + "} \\to \\frac{1}{" + b + "}") + " : limite " + M(fT(v)) + ".",
{ ctx: "sin-factorise", guide: [GR("Limite de " + M("\\frac{\\sin(" + a + "x)}{x}") + " en 0 ?", a, M(a) + " (car " + M("\\frac{\\sin(" + a + "x)}{x} = " + a + " \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + ")."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(1 / b, "sin(" + a + "x) ÷ x tend vers " + a + ", pas vers 1."), TR(a, "Il reste le facteur 1 ÷ (x " + (b < 0 ? "− " + -b : "+ " + b) + "), qui tend vers 1 ÷ " + fT(b) + "."), TR(b / a, "C'est l'inverse.")] }); };
add("limites", 1, [old("limites", 1, ["lecture-gauche", "lecture-droite"]), old("limites", 1, ["polynome"]), old("limites", 1, ["rationnelle-directe"]), sinAx]);
add("limites", 2, [old("limites", 2, ["factorisation"]), old("limites", 2, ["deux-factorisations"]), old("limites", 2, ["cube"]), cubique, tanAx, old("limites", 3, ["conjuguee"])]);
add("limites", 3, [old("limites", 3, ["conjuguee"]), conjCarre, old("limites", 3, ["fractions-etagees"]), old("limites", 3, ["parametre"]), sinFact]);
T14.limites = [["Lire une limite sur un graphique", ["lecture-gauche", "lecture-droite"]], ["Limite par substitution", ["polynome", "rationnelle-directe"]], ["Forme 0/0 : factoriser et simplifier", ["factorisation", "deux-factorisations", "cube", "cubique", "fractions-etagees", "parametre"]],
["Forme 0/0 : quantité conjuguée", ["conjuguee", "conj-carre"]], ["Limites trigonométriques (sin u / u → 1)", ["sin-ax-bx", "tan-ax-bx", "sin-factorise"]]];
C14L.limites = ["Lire une limite, limite par substitution, sin(ax)/(bx)", "Forme 0/0 : factorisation (Horner), conjuguée, tan(ax)/(bx)", "Conjuguée, fractions étagées, paramètre, sin(ax)/(x² + bx)"];


const desordre = () => { const a = pk([2, 3, 4, 5, -2, -3]), d = pk([2, 3, 5, 6, -4]), b = nz(-6, 6), e = nz(-9, 9), c = nz(-7, 7), v = a / d; if (Math.abs(v) === 1 || Number.isInteger(r6(v)) && Math.abs(v) > 3) return null; const inf = pk(["+\\infty", "-\\infty"]);
const num = fT(c) + (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" + (a < 0 ? " - " : " + ") + Math.abs(a) + "x^2", dn = fT(e) + (d < 0 ? " - " : " + ") + Math.abs(d) + "x^2";
return QN("Calcule " + M(lim(inf) + " \\frac{" + num + "}{" + dn + "}") + ".", v,
"Les termes de plus haut degré sont " + M(fT(a) + "x^2") + " et " + M(fT(d) + "x^2") + " (ils ne sont pas écrits en premier) : la limite vaut " + M("\\frac{" + a + "}{" + d + "} = " + fT(v)) + ".",
{ ctx: "degres-desordre", guide: [GR("Coefficient du terme de plus haut degré du numérateur ?", a, M(fT(a) + "x^2") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(c / e, "Ce sont les termes constants : à l'infini, ce sont les termes en x² qui comptent."), TR(d / a, "Numérateur divisé par dénominateur."), b && TR(b / d, "Le terme dominant du numérateur est en x², pas en x.")] }); };
const racinePlus = () => { const a = pk([2, 3, 4, 5]), c = pk([2, 3, 4, 6, 8, -2, -3]), b = nz(-9, 9), d = nz(-7, 7), v = a / c; if (Math.abs(v) === 1) return null;
return QN("Calcule " + M(lim("+\\infty") + " \\frac{\\sqrt{" + P2([a * a, b, 0]) + "}}{" + P2([c, d]) + "}") + ".", v,
"Pour " + M("x > 0") + " : " + M("\\sqrt{" + P2([a * a, b, 0]) + "} = x\\sqrt{" + a * a + (b < 0 ? " - " : " + ") + "\\frac{" + Math.abs(b) + "}{x}}") + " (car " + M("\\sqrt{x^2} = x") + ") ; on divise par " + M("x") + " : la limite vaut " + M("\\frac{\\sqrt{" + a * a + "}}{" + c + "} = " + fT(v)) + ".",
{ ctx: "racine-plus-infini", guide: [GR(M("\\sqrt{" + P2([a * a, b, 0]) + "}") + " se comporte comme " + M("kx") + " pour " + M("x") + " très grand. Que vaut " + M("k") + " ?", a, M("\\sqrt{" + a * a + "} = " + a) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR((a * a) / c, "La racine de " + a * a + "x² est " + a + "x."), TR(-v, "Pour x > 0, √(x²) = x : pas de changement de signe ici."), TR(c / a, "C'est l'inverse.")] }); };
const deuxRacines = () => { const a = nz(-8, 8), b = nz(-8, 8); if (a === b || Math.abs(a - b) < 2) return null; const v = (a - b) / 2;
return QN("Calcule " + M(lim("+\\infty") + " \\left(\\sqrt{" + P2([1, a, 0]) + "} - \\sqrt{" + P2([1, b, 0]) + "}\\right)") + ".", v,
"Forme " + M("\\infty - \\infty") + " : on multiplie et on divise par la somme des racines. Le numérateur devient " + M("(" + P2([1, a, 0]) + ") - (" + P2([1, b, 0]) + ") = " + P2([a - b, 0])) + " ; le dénominateur se comporte comme " + M("2x") + " : la limite vaut " + M("\\frac{" + (a - b) + "}{2} = " + fT(v)) + ".",
{ ctx: "deux-racines", guide: [GR("Après multiplication par la quantité conjuguée, le numérateur vaut " + M("kx") + ". Que vaut " + M("k") + " ?", a - b, M(a - b) + "."), GR("Le dénominateur se comporte comme " + M("mx") + ". Que vaut " + M("m") + " ?", 2, M("x + x = 2x") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(0, "∞ − ∞ n'est pas 0 : multiplie par la quantité conjuguée."), TR(a - b, "Le dénominateur √… + √… se comporte comme 2x : divise par 2."), TR((b - a) / 2, "Attention à l'ordre de la soustraction.")] }); };
add("limitinf", 1, [old("limitinf", 1, ["degres-egaux"]), desordre, old("limitinf", 1, ["tableau-valeurs"]), old("limitinf", 1, ["concentration", "abonnes", "parachutiste"])]);
add("limitinf", 2, [old("limitinf", 2, ["carre"]), old("limitinf", 2, ["produit"]), old("limitinf", 2, ["difference"]), racinePlus]);
add("limitinf", 3, [old("limitinf", 3, ["conjuguee-infini"]), deuxRacines, old("limitinf", 3, ["racine-moins-infini"]), old("limitinf", 3, ["parametre-infini"]), old("limitinf", 2, ["difference"])]);
T14.limitinf = [["Termes de plus haut degré (quotient de polynômes)", ["degres-egaux", "degres-desordre", "carre", "produit", "parametre-infini"]], ["Lire une limite dans un tableau de valeurs", ["tableau-valeurs"]], ["Valeur limite d'un modèle", ["concentration", "abonnes", "parachutiste"]],
["Réduire au même dénominateur", ["difference"]], ["Racines à l'infini (√(x²) = |x|, quantité conjuguée)", ["racine-plus-infini", "conjuguee-infini", "deux-racines", "racine-moins-infini"]]];
C14L.limitinf = ["Limite d'un quotient à l'infini, valeur limite d'un modèle", "Quotients développés, différence de fractions, racine à l'infini", "Quantité conjuguée à l'infini, √(x²) = |x|, paramètre"];


const ahForme = () => { const k = nz(-6, 6), c = nz(-9, 9), a = nz(-5, 5); if (Math.abs(k) === 1 || k === a) return null; const askV = R.rand() < 0.5;
const f = "f(x) = " + fT(k) + (c < 0 ? " - " : " + ") + "\\frac{" + Math.abs(c) + "}{" + xm(a) + "}";
return QP("Donne les équations des asymptotes de " + M(f) + " : verticale " + M("x = p") + " et horizontale " + M("y = q") + ". Réponds « p ; q ».", [a, k],
M("\\frac{" + Math.abs(c) + "}{" + xm(a) + "}") + " n'est pas défini en " + M(a) + " et tend vers 0 à l'infini : asymptote verticale " + M("x = " + a) + ", asymptote horizontale " + M("y = " + k) + ".",
{ ctx: "ah-forme-k", guide: [GR("Valeur interdite (asymptote verticale) ?", a, M(a) + "."), GR("Limite de " + M("f") + " à l'infini ?", k, M(k) + ".")], traps: [TP([-a, k], "x − (" + fT(a) + ") s'annule en x = " + fT(a) + "."), TP([k, a], "Verticale d'abord, horizontale ensuite."), TP([a, c], "Le terme en fraction tend vers 0 : il reste " + fT(k) + ".")] }); };
const ahTrinomes = () => { for (let t = 0; t < 30; t++) { const a = pk([2, 3, 4, -2, -3]), d = pk([1, 2, 4, -1]), b = nz(-6, 6), c = nz(-9, 9), e = nz(-6, 6), f = nz(-9, 9); if (e * e - 4 * d * f >= 0 && R.rand() < 0.5) continue; const v = a / d; if (Math.abs(v) === 1 || !Number.isInteger(r6(2 * v))) continue;
return QN("La fonction " + M("f(x) = \\frac{" + P2([a, b, c]) + "}{" + P2([d, e, f]) + "}") + " a une asymptote horizontale " + M("y = k") + ". Que vaut " + M("k") + " ?", v,
"Numérateur et dénominateur sont de degré 2 : " + M(lim("\\pm\\infty") + " f(x) = \\frac{" + a + "}{" + d + "} = " + fT(v)) + ". Asymptote " + M("y = " + fT(v)) + ".",
{ ctx: "ah-trinomes", guide: [GR("Rapport des coefficients de " + M("x^2") + " ?", v, M(fT(v)) + ".")], traps: [TR(c / f, "C'est f(0) : à l'infini, ce sont les termes en x² qui comptent."), TR(d / a, "Numérateur divisé par dénominateur."), TR(0, "Les degrés sont égaux : l'asymptote n'est pas y = 0.")] }); } return null; };
const positionAH = () => { const k = nz(-5, 5), c = nz(-8, 8), a = nz(-5, 5), plus = R.rand() < 0.5; const dessus = plus ? c > 0 : c < 0;
return choose("Soit " + M("f(x) = " + fT(k) + (c < 0 ? " - " : " + ") + "\\frac{" + Math.abs(c) + "}{" + xm(a) + "}") + ". Quand " + M("x \\to " + (plus ? "+\\infty" : "-\\infty")) + ", où est la courbe de " + M("f") + " par rapport à son asymptote horizontale " + M("y = " + k) + " ?",
[["au-dessus de l'asymptote", dessus, "Étudie le signe de " + M("f(x) - " + par(k)) + " pour " + M("x") + " très " + (plus ? "grand" : "petit") + "."], ["en dessous de l'asymptote", !dessus, "Étudie le signe de " + M("f(x) - " + par(k)) + " pour " + M("x") + " très " + (plus ? "grand" : "petit") + "."]],
M("f(x) - " + par(k) + " = \\frac{" + c + "}{" + xm(a) + "}") + " ; pour " + M("x") + " très " + (plus ? "grand" : "petit (négatif)") + ", " + M(xm(a)) + " est " + (plus ? "positif" : "négatif") + ", donc " + M("f(x) - " + par(k)) + " est " + (dessus ? "positif : la courbe est au-dessus" : "négatif : la courbe est en dessous") + ".",
{ ctx: "position-ah", guide: [GR("Signe de " + M("f(x) - " + par(k)) + " (tape 1 si positif, −1 si négatif) ?", dessus ? 1 : -1, dessus ? "Positif." : "Négatif.")] }); };

const construire = () => { for (let t = 0; t < 30; t++) { const p = nz(-5, 5), q = nz(-5, 5), x0 = ri(-4, 4); if (x0 === p) continue; const y0 = ri(-6, 6), a = q, b = y0 * (x0 - p) - q * x0; if (!b || a * -p === b) continue;
return QP("La fonction " + M("f(x) = \\frac{ax + b}{" + xm(p) + "}") + " a pour asymptote horizontale " + M("y = " + q) + " et sa courbe passe par " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ". Donne " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
"Asymptote horizontale : " + M(lim("\\infty") + " f(x) = a") + ", donc " + M("a = " + a) + ". Point : " + M("\\frac{" + a + " \\cdot " + par(x0) + " + b}{" + x0 + " - " + par(p) + "} = " + y0) + ", " + M(a * x0 + " + b = " + y0 * (x0 - p)) + ", " + M("b = " + b) + ".",
{ ctx: "construire-ab", guide: [GR(M("a") + " (asymptote horizontale) ?", a, M(a) + "."), GR(M("b") + " ?", b, M(b) + ".")], traps: [TP([a, y0 - a * x0], "Le dénominateur vaut " + (x0 - p) + " au point donné : multiplie par lui."), TP([p, b], "L'asymptote verticale x = " + fT(p) + " vient du dénominateur ; a vient de l'asymptote horizontale.")] }); } return null; };

const trouPoint = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), c = nz(-5, 5), b = nz(-5, 5); if (c === a || b === a || b === c) continue; const y = (a - b) / (a - c);
return QP("La courbe de " + M("f(x) = \\frac{" + P2([1, -(a + b), a * b]) + "}{" + P2([1, -(a + c), a * c]) + "}") + " a une asymptote verticale et un « trou » (point manquant). Donne les coordonnées du trou. Réponds « x ; y ».", [a, y],
M(P2([1, -(a + b), a * b]) + " = (" + xm(a) + ")(" + xm(b) + ")") + " et " + M(P2([1, -(a + c), a * c]) + " = (" + xm(a) + ")(" + xm(c) + ")") + " : pour " + M("x \\neq " + a) + ", " + M("f(x) = \\frac{" + xm(b) + "}{" + xm(c) + "}") + ". En " + M("x = " + c) + ", asymptote verticale ; en " + M("x = " + a) + ", un trou à la hauteur " + M("\\frac{" + (a - b) + "}{" + (a - c) + "} = " + fT(y)) + ".",
{ ctx: "trou-point", guide: [GR("Abscisse du trou (facteur commun) ?", a, M(a) + "."), GR("Hauteur du trou ?", y, M(fT(y)) + ".")], traps: [TP([c, y], "En x = " + fT(c) + ", c'est l'asymptote verticale (le facteur ne se simplifie pas)."), TP([a, 0], "Simplifie d'abord, puis remplace x par " + fT(a) + ".")] }); } return null; };


const obliqueParam = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, 3, -1, -2]), p = nz(-4, 4), q = nz(-6, 6), c = nz(-6, 6), b = q - a * p; if (!b || a * p * p + b * p + c === 0) continue;
return QN("Pour quelle valeur de " + M("b") + " la droite " + M("y = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x" + sg(q)) + " est-elle asymptote oblique de " + M("f(x) = \\frac{" + (a === 1 ? "" : a === -1 ? "-" : a) + "x^2 + bx" + sg(c) + "}{" + xm(p) + "}") + " ?", b,
"Division de " + M(fT(a) + "x^2 + bx") + " par " + M(xm(p)) + " : quotient " + M(fT(a) + "x + (b" + sg(a * p) + ")") + ". L'asymptote oblique est " + M("y = " + fT(a) + "x + (b" + sg(a * p) + ")") + " : " + M("b" + sg(a * p) + " = " + q) + ", donc " + M("b = " + b) + ".",
{ ctx: "oblique-parametre", guide: [GR("Ordonnée à l'origine de l'asymptote quand " + M("b = 0") + " (quotient de " + M(fT(a) + "x^2") + " par " + M(xm(p)) + ") ?", a * p, M(fT(a) + "x^2 = (" + xm(p) + ")(" + fT(a) + "x" + sg(a * p) + ") + " + par(a * p * p)) + " : " + M(a * p) + "."), GR(M("b") + " ?", b, M(q + " - " + par(a * p) + " = " + b) + ".")],
traps: [TR(q + a * p, "On résout b + " + par(a * p) + " = " + q + " : b = " + q + " − " + par(a * p) + "."), TR(q, "Le dénominateur décale l'ordonnée à l'origine : divise vraiment."), TR(q - p, "Le terme " + par(a * p) + " vient de " + fT(a) + " · " + par(p) + " : multiplie par le coefficient de x².")] }); } return null; };
const obliquePos = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, -1]), q = nz(-5, 5), p = nz(-4, 4), r = nz(-6, 6), plus = R.rand() < 0.5, dessus = plus ? r > 0 : r < 0, B = q - a * p, C = r - q * p; if (!B || !C) continue;
return choose("Soit " + M("f(x) = \\frac{" + P2([a, B, C]) + "}{" + xm(p) + "}") + ", d'asymptote oblique " + M("y = " + P2([a, q])) + ". Quand " + M("x \\to " + (plus ? "+\\infty" : "-\\infty")) + ", où est la courbe de " + M("f") + " par rapport à cette asymptote ?",
[["au-dessus de l'asymptote", dessus, "Étudie le signe du reste " + M("\\frac{" + r + "}{" + xm(p) + "}") + "."], ["en dessous de l'asymptote", !dessus, "Étudie le signe du reste " + M("\\frac{" + r + "}{" + xm(p) + "}") + "."]],
M("f(x) = " + P2([a, q]) + " + \\frac{" + r + "}{" + xm(p) + "}") + " ; pour " + M("x") + " très " + (plus ? "grand, " : "petit (négatif), ") + M(xm(p)) + " est " + (plus ? "positif" : "négatif") + " : " + M("f(x) - (" + P2([a, q]) + ")") + " est " + (dessus ? "positif, la courbe est au-dessus." : "négatif, la courbe est en dessous."),
{ ctx: "oblique-position", guide: [GR("Reste de la division de " + M(P2([a, B, C])) + " par " + M(xm(p)) + " ?", r, M(P2([a, B, C]) + " = (" + xm(p) + ")(" + P2([a, q]) + ") " + (r < 0 ? "- " + -r : "+ " + r)) + ".")] }); } return null; };
add("asymptotes", 1, [old("asymptotes", 1, ["verticale"]), old("asymptotes", 1, ["horizontale"]), old("asymptotes", 1, ["lecture-verticale", "lecture-horizontale"]), ahForme]);
add("asymptotes", 2, [old("asymptotes", 2, ["deux-verticales"]), old("asymptotes", 2, ["trou"]), old("asymptotes", 2, ["centre"]), ahTrinomes, positionAH]);
add("asymptotes", 3, [old("asymptotes", 3, ["croise"]), old("asymptotes", 3, ["oblique"]), old("asymptotes", 3, ["une-seule-verticale"]), construire, trouPoint, obliqueParam, obliquePos]);
T14.asymptotes = [["Asymptote verticale (valeurs interdites, trou)", ["verticale", "deux-verticales", "trou", "trou-point", "une-seule-verticale"]], ["Asymptote horizontale ou oblique", ["horizontale", "ah-forme-k", "ah-trinomes", "centre", "oblique", "oblique-parametre", "oblique-position"]],
["Lecture graphique et position relative", ["lecture-verticale", "lecture-horizontale", "position-ah", "croise"]], ["Construire une fonction à partir de ses asymptotes", ["construire-ab"]]];
C14L.asymptotes = ["Asymptotes verticale et horizontale d'une fonction simple", "Plusieurs asymptotes, trou, centre, position relative", "Intersection avec l'asymptote, paramètre, trou, construire une fonction"];



const ouiNon = () => { const x0 = nz(-3, 3), m = nz(-3, 3), p = pk([1, -1]), yes = R.rand() < 0.5, q = nz(-4, 4), c = p * x0 * x0 + q, d = yes ? c - m * x0 : c - m * x0 + nz(-3, 3);
const f = cases([[P2([p, 0, q]), "x < " + x0], [P2([m, d]), "x \\ge " + x0]]);
return choose("La fonction " + M(f) + " est-elle continue en " + M("x = " + x0) + " ?", [["oui", yes, "Compare la limite à gauche et f(" + x0 + ")."], ["non", !yes, "Compare la limite à gauche et f(" + x0 + ")."]],
"Limite à gauche : " + M(P2([p, 0, q]) + " \\to " + c) + " ; " + M("f(" + x0 + ") = " + m + " \\cdot " + par(x0) + sg(d) + " = " + (m * x0 + d)) + (yes ? " : égales, f est continue en " + M(x0) + "." : " : différentes, f n'est pas continue en " + M(x0) + "."),
{ ctx: "continue-oui-non", guide: [GR("Limite à gauche en " + M(x0) + " ?", c, M(c) + "."), GR(M("f(" + x0 + ")") + " ?", m * x0 + d, M(m * x0 + d) + ".")] }); };

const discont = () => { for (let t = 0; t < 30; t++) { const x1 = ri(-3, 0), x2 = ri(1, 4), m = nz(-3, 3), b = ri(-4, 4), q = nz(-3, 3), s = pk([1, 2]);
const at1 = R.rand() < 0.5, c1 = x1 * x1 + q, d1 = m * x1 + b, l2 = m * x2 + b, e2 = at1 ? l2 - s * x2 : l2 - s * x2 + nz(-3, 3);
const q2 = at1 ? q + nz(-3, 3) : q; const cc1 = x1 * x1 + q2; if ((cc1 === d1) === at1) continue;
const f = cases([[P2([1, 0, q2]), "x < " + x1], [P2([m, b]), x1 + " \\le x \\le " + x2], [P2([s, e2]), "x > " + x2]]); const x = at1 ? x1 : x2;
return QN("En quelle abscisse la fonction " + M(f) + " n'est-elle pas continue ?", x,
"En " + M(x1) + " : à gauche " + M(cc1) + ", " + M("f(" + x1 + ") = " + d1) + (at1 ? " (différents)" : " (égaux)") + ". En " + M(x2) + " : " + M("f(" + x2 + ") = " + l2) + ", à droite " + M(s * x2 + e2) + (at1 ? " (égaux)" : " (différents)") + ". Discontinuité en " + M(x) + ".",
{ ctx: "discontinuite", guide: [GR("Limite à gauche en " + M(x1) + " ?", cc1, M(cc1) + "."), GR(M("f(" + x1 + ")") + " ?", d1, M(d1) + "."), GR("Limite à droite en " + M(x2) + " ?", s * x2 + e2, M(s * x2 + e2) + ".")], traps: [TR(at1 ? x2 : x1, "Compare de part et d'autre de chaque raccord.")] }); } return null; };

const prolongParam = () => { const a = nz(-4, 4), m = nz(-4, 4); if (m === 2) return null; const k = 2 * a - m * a; if (!k) return null;
const f = cases([["\\frac{" + P2([1, 0, -a * a]) + "}{" + xm(a) + "}", "x < " + a], [P2([m, 0]) + " + k", "x \\ge " + a]]);
return QN("Pour quelle valeur de " + M("k") + " la fonction " + M(f) + " est-elle continue en " + M(a) + " ?", k,
"À gauche : " + M("\\frac{" + P2([1, 0, -a * a]) + "}{" + xm(a) + "} = " + xm(-a)) + " (pour " + M("x \\neq " + a) + "), qui tend vers " + M(2 * a) + ". Continuité : " + M(m + " \\cdot " + par(a) + " + k = " + 2 * a) + ", donc " + M("k = " + k) + ".",
{ ctx: "prolong-param", guide: [GR("Limite à gauche en " + M(a) + " (simplifie d'abord) ?", 2 * a, M(xm(-a) + " \\to " + 2 * a) + "."), GR(M("k") + " ?", k, M(k) + ".")], traps: [TR(-m * a, "La limite à gauche n'est pas 0 : simplifie la fraction (forme 0/0)."), TR(2 * a + m * a, "Isole k : on soustrait " + fT(m * a) + ".")] }); };
add("continuite", 1, [old("continuite", 1, ["affine-morceaux"]), old("continuite", 1, ["lecture-saut"]), old("continuite", 1, ["lecture-hauteur"]), old("continuite", 1, ["prolongement"])]);
add("continuite", 2, [old("continuite", 2, ["parabole-droite"]), old("continuite", 2, ["parametre-deux-cotes"]), old("continuite", 2, ["tarif-*"]), ouiNon, prolongParam]);
add("continuite", 3, [old("continuite", 3, ["trois-morceaux"]), old("continuite", 3, ["prolongement-racine"]), old("continuite", 3, ["parametre-carres"]), discont]);
T14.continuite = [["Lire une discontinuité sur un graphique", ["lecture-saut", "lecture-hauteur"]], ["Paramètre qui rend une fonction continue", ["affine-morceaux", "parabole-droite", "parametre-deux-cotes", "trois-morceaux", "parametre-carres", "tarif-*"]],
["Prolongement par continuité (forme 0/0)", ["prolongement", "prolongement-racine", "prolong-param"]], ["Vérifier la continuité d'une fonction par morceaux", ["continue-oui-non", "discontinuite"]]];
C14L.continuite = ["Lire une discontinuité, paramètre, prolongement", "Fonction par morceaux continue ou non, tarif", "Trois morceaux, deux paramètres, prolongement d'une racine"];

Object.assign(C34C14, { sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam });
__reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();

