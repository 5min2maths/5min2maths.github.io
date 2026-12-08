
(function () {
if (typeof C34C14 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, __reg } = C34C14;
const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));


const VF_DER = [
["Si " + M("f") + " est dérivable en " + M("a") + ", alors " + M("f") + " est continue en " + M("a") + ".", true, "Dérivable implique continue (la réciproque est fausse)."],
["Si " + M("f") + " est continue en " + M("a") + ", alors " + M("f") + " est dérivable en " + M("a") + ".", false, "Contre-exemple : " + M("|x|") + " est continue en 0 mais pas dérivable."],
["Deux fonctions qui ont la même dérivée sur " + M("\\mathbb{R}") + " sont égales.", false, "Elles diffèrent d'une constante : " + M("x^2") + " et " + M("x^2 + 1") + "."],
["Si " + M("f'(a) = 0") + ", alors " + M("f") + " a un extremum local en " + M("a") + ".", false, "Contre-exemple : " + M("x^3") + " en 0 (palier)."],
["Si " + M("f") + " est dérivable sur " + M("[a \\,;\\, b]") + " et " + M("f(a) = f(b)") + ", la courbe a une tangente horizontale entre " + M("a") + " et " + M("b") + ".", true, "C'est le théorème de Rolle."],
["Si " + M("f' > 0") + " sur un intervalle, alors " + M("f") + " est croissante sur cet intervalle.", true, "C'est une conséquence du théorème des accroissements finis."],
["Une fonction dont la dérivée est nulle sur un intervalle y est constante.", true, "Accroissements finis : " + M("f(b) - f(a) = f'(c)(b - a) = 0") + "."],
["Si " + M("f") + " a un maximum local en " + M("a") + ", alors " + M("f'(a) = 0") + ".", false, "Seulement si " + M("f") + " est dérivable en " + M("a") + " : " + M("-|x|") + " a un maximum en 0 sans dérivée."],
];
const vraiFaux = () => { const [s, v, why] = pk(VF_DER);
return choose("Cette affirmation est-elle vraie ou fausse ?<br>« " + s + " »", [["vraie", v, why], ["fausse", !v, why]], why, { ctx: "vrai-faux-derivabilite" }); };

const tanHoriz = () => { for (let t = 0; t < 40; t++) { const p = ri(-4, 3), q = p + pk([2, 4, 6]), a = pk([1, -1, 2]), d = ri(-6, 6);
const cs = [a, -1.5 * a * (p + q), 3 * a * p * q, d]; if (!cs.every((c) => Number.isInteger(c)) || !cs[1] || !cs[2]) continue;
return QSet("En quelles abscisses la courbe de " + M("f(x) = " + P2(cs)) + " a-t-elle une tangente horizontale ? (séparées par « ; »)", [p, q],
M("f'(x) = " + P2([3 * a, 2 * cs[1], cs[2]]) + " = " + (3 * a === 1 ? "" : 3 * a === -1 ? "-" : 3 * a) + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M("f'(x) = 0") + " pour " + M("x = " + p) + " ou " + M("x = " + q) + " (Rolle : entre deux points de même hauteur, il y a une tangente horizontale).",
{ ctx: "tangente-horizontale-delta", guide: [GX("Dérivée " + M("f'(x)") + " ?", P2([3 * a, 2 * cs[1], cs[2]]).replace(/[{}]/g, ""), M(P2([3 * a, 2 * cs[1], cs[2]])) + "."), GSet("Zéros de " + M("f'") + " ?", [p, q], M(p + " \\,;\\, " + q) + ".")],
traps: [TSt([-p, -q], "Attention aux signes des zéros de f'."), TSt([p], "f' est de degré 2 : cherche ses deux zéros.")] }); } return null; };
add("derivth", 1, [old("derivth", 1, ["valeur-absolue-carre"]), old("derivth", 1, ["valeur-absolue-affine"]), old("derivth", 1, ["demi-tangentes"]), old("derivth", 1, ["rolle"]), vraiFaux]);
add("derivth", 2, [old("derivth", 2, ["lagrange-cube"]), old("derivth", 2, ["raccord-derivable"]), old("derivth", 2, ["lagrange-inverse"]), old("derivth", 2, ["lagrange-racine"]), tanHoriz, vraiFaux]);
add("derivth", 3, [old("derivth", 3, ["rolle-cubique"]), old("derivth", 3, ["radar-taf"]), old("derivth", 3, ["majoration"]), old("derivth", 3, ["angle-demi-tangentes"])]);
T14.derivth = [["Dérivabilité (valeur absolue, demi-tangentes, raccord)", ["valeur-absolue-carre", "valeur-absolue-affine", "demi-tangentes", "raccord-derivable", "angle-demi-tangentes"]],
["Théorème de Rolle (tangente horizontale)", ["rolle", "rolle-cubique", "tangente-horizontale-delta"]], ["Théorème des accroissements finis (Lagrange)", ["lagrange-cube", "lagrange-inverse", "lagrange-racine", "radar-taf", "majoration"]],
["Énoncés : vrai ou faux justifié", ["vrai-faux-derivabilite"]]];
C14L.derivth = ["Point non dérivable, demi-tangentes, Rolle, vrai ou faux", "Accroissements finis, raccord dérivable, tangentes horizontales", "Rolle pour une cubique, radar, majoration, angle des demi-tangentes"];

Object.assign(C34C14, { VF_DER, vraiFaux, tanHoriz });
__reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();

