
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));



const stylos = () => { const parts = pk([[40, 30, 20, 10], [35, 30, 25, 10], [50, 20, 20, 10], [30, 30, 25, 15]]), taux = [pk([1, 2]), pk([2, 3]), pk([1, 4]), pk([5, 6, 8])], cols = ["rouges", "bleus", "noirs", "verts"];
const pD = parts.reduce((s, p, i) => s + (p / 100) * (taux[i] / 100), 0), v = ((parts[3] / 100) * (taux[3] / 100)) / pD;
return QR("Une usine fabrique des stylos : " + parts.map((p, i) => M(p + " \\%") + " de " + cols[i] + " (dont " + M(taux[i] + " \\%") + " défectueux)").join(", ") + ". On prend un stylo défectueux au hasard. Quelle est la probabilité qu'il soit vert (arrondi au millième) ?", v, 0.001,
M("P(D) = " + parts.map((p, i) => "0{,}" + String(p).padStart(2, "0") + " \\cdot 0{,}" + String(taux[i]).padStart(2, "0")).join(" + ") + " = " + nb2(+pD.toFixed(5))) + " (probabilités totales). Bayes : " + M("P(V \\mid D) = \\frac{P(V)P(D \\mid V)}{P(D)} = \\frac{" + nb2(+((parts[3] * taux[3]) / 10000).toFixed(5)) + "}{" + nb2(+pD.toFixed(5)) + "} \\approx " + nb2(+v.toFixed(3))) + ".",
{ ctx: "stylos", guide: [GR(M("P(D)") + " (probabilités totales, au dix-millième) ?", pD, M(nb2(+pD.toFixed(4))) + ".", 0.0001), GR(M("P(V \\cap D)") + " ?", (parts[3] * taux[3]) / 10000, M(nb2((parts[3] * taux[3]) / 10000))), GR(M("P(V \\mid D)") + " (au millième) ?", v, M(nb2(+v.toFixed(3))) + ".", 0.001)],
traps: [TR(taux[3] / 100, "C'est P(D | V) ; on demande P(V | D) : Bayes."), TR((parts[3] * taux[3]) / 10000, "C'est P(V ∩ D) ; divise par P(D)."), TR(parts[3] / 100, "C'est P(V) avant de savoir que le stylo est défectueux.")] }); };
add("condbayes", 1, [old("condbayes", 1, ["arbre-contraire", "arbre-produit"]), old("condbayes", 1, ["tableau-*"]), old("condbayes", 1, ["independance-*"]), old("condbayes", 2, ["probas-totales-*"])]);
add("condbayes", 2, [old("condbayes", 2, ["probas-totales-*"]), old("condbayes", 2, ["definition", "definition-b"]), old("condbayes", 2, ["urne-*"]), old("condbayes", 3, ["independance-inconnue"]), old("condbayes", 3, ["test-*"])]);
add("condbayes", 3, [old("condbayes", 3, ["machines-*"]), old("condbayes", 3, ["test-*"]), old("condbayes", 3, ["independance-inconnue"]), stylos, old("condbayes", 2, ["urne-deux"])]);
T15.condbayes = [["Probabilité conditionnelle (arbre, tableau, définition, tirages)", ["arbre-contraire", "arbre-produit", "tableau-*", "definition", "definition-b", "urne-*"]], ["Événements indépendants", ["independance-*"]],
["Probabilités totales", ["probas-totales-*"]], ["Théorème de Bayes", ["test-*", "machines-*", "stylos"]]];
C15L.condbayes = ["Arbre, tableau, indépendance, probabilités totales", "Probabilités totales, définition, tirages sans remise, indépendance, test", "Bayes (machines, tests, stylos de 4 couleurs), indépendance, tirages"];



const miseEquitable = () => { const G1 = pk([18, 36, 72]), G2 = pk([9, 12, 18, 36]); const v = (G1 + 5 * G2) / 36; if (G2 >= G1) return null;
return QN("On lance deux dés équilibrés. Avec un double six, on gagne " + M(G1 + " \\text{ CHF}") + " ; avec un autre double, " + M(G2 + " \\text{ CHF}") + " ; sinon rien. Quelle mise (en CHF) rend le jeu équitable ?", v,
"Gain moyen : " + M("E = " + G1 + " \\cdot \\frac{1}{36} + " + G2 + " \\cdot \\frac{5}{36} = \\frac{" + (G1 + 5 * G2) + "}{36} = " + fT(v)) + " CHF. Le jeu est équitable si la mise vaut l'espérance de gain : " + M(fT(v)) + " CHF.",
{ ctx: "mise-equitable", guide: [GR("Probabilité d'un double autre que le double six ?", 5 / 36, M("\\frac{5}{36}") + "."), GR("Espérance de gain (sans la mise) ?", v, M(fT(v)) + ".")],
traps: [TR((G1 + 6 * G2) / 36, "Le double six est déjà compté à part : il reste 5 autres doubles."), TR((G1 + G2) / 36, "Il y a 5 doubles (hors double six), chacun de probabilité 1/36."), TR((G1 + G2) / 2, "Pondère chaque gain par sa probabilité.")] }); };
add("varalea", 1, [old("varalea", 1, ["esperance"]), old("varalea", 1, ["jeu-de"]), old("varalea", 1, ["loi-manquante"]), old("varalea", 2, ["variance"])]);
add("varalea", 2, [old("varalea", 2, ["ecart-type-ticket", "variance"]), old("varalea", 2, ["jeu-equitable"]), old("varalea", 3, ["valeur-inconnue"]), old("varalea", 3, ["transformation-E"]), miseEquitable]);
add("varalea", 3, [old("varalea", 3, ["transformation-V", "transformation-s"]), old("varalea", 3, ["urne-esperance"]), old("varalea", 3, ["valeur-inconnue"]), miseEquitable]);
T15.varalea = [["Loi de probabilité (compléter, établir)", ["loi-manquante", "jeu-de", "valeur-inconnue"]], ["Espérance ; jeu équitable", ["esperance", "jeu-equitable", "urne-esperance", "mise-equitable"]], ["Variance, écart-type", ["variance", "ecart-type-ticket"]], ["Transformation aX + b", ["transformation-*"]]];
C15L.varalea = ["Espérance, loi d'un jeu de dé, loi à compléter, variance", "Écart-type, jeu équitable, valeur inconnue, E(aX + b), mise équitable", "V(aX + b), espérance d'un tirage, valeur inconnue, mise équitable"];



const sommeDes = () => { const [s, c] = pk([[10, 3], [11, 2], [9, 4], [7, 6], [4, 3]]), n = pk([5, 6, 8]), k = c >= 4 ? pk([2, 3]) : 2, p = c / 36, v = Cb(n, k) * p ** k * (1 - p) ** (n - k);
return QR("On lance " + M(n) + " fois deux dés équilibrés. Quelle est la probabilité d'obtenir exactement " + M(k) + " fois une somme égale à " + M(s) + " (arrondi au millième) ?", v, 0.001,
"Une somme " + s + " : " + c + " cas sur 36, " + M("p = \\frac{" + c + "}{36}") + ". " + M("X \\sim B(" + n + " \\,;\\, p)") + " et " + M("P(X = " + k + ") = \\binom{" + n + "}{" + k + "}p^{" + k + "}(1 - p)^{" + (n - k) + "} = " + Cb(n, k) + " \\cdot \\left(\\frac{" + c + "}{36}\\right)^{" + k + "}\\left(\\frac{" + (36 - c) + "}{36}\\right)^{" + (n - k) + "} \\approx " + nb2(+v.toFixed(3))) + ".",
{ ctx: "somme-des", guide: [GR("Nombre de cas (sur 36) qui donnent une somme " + s + " ?", c, M(c) + "."), GR(M("\\binom{" + n + "}{" + k + "}") + " ?", Cb(n, k), M(Cb(n, k)) + "."), GR(M("P(X = " + k + ")") + " (au millième) ?", v, M(nb2(+v.toFixed(3))) + ".", 0.001)],
traps: [TR(p ** k * (1 - p) ** (n - k), "Il manque le nombre de façons de placer les " + k + " succès : C(" + n + " ; " + k + ") = " + Cb(n, k) + "."), TR(Cb(n, k) * p ** k, "Les " + (n - k) + " autres lancers doivent être des échecs : facteur \\((1 − p)^{" + (n - k) + "}\\)."), TR(Cb(n, k) * (1 / 11) ** k * (10 / 11) ** (n - k), "Les 11 sommes ne sont pas équiprobables : compte les cas sur 36.")] }); };
add("binomiale", 1, [old("binomiale", 1, ["loi-*"]), old("binomiale", 1, ["au-moins-un-*"]), old("binomiale", 1, ["esperance-*"]), old("binomiale", 2, ["coefficient-*"])]);
add("binomiale", 2, [old("binomiale", 2, ["au-plus-un", "au-moins-deux"]), old("binomiale", 2, ["coefficient-*"]), old("binomiale", 2, ["ecart-type", "variance"]), sommeDes, old("binomiale", 3, ["qcm-hasard"])]);
add("binomiale", 3, [old("binomiale", 3, ["retrouver-p", "retrouver-n"]), old("binomiale", 3, ["taille-minimale"]), old("binomiale", 3, ["qcm-hasard"]), sommeDes, old("binomiale", 2, ["au-moins-deux"])]);
T15.binomiale = [["Loi binomiale : P(X = k)", ["loi-*", "coefficient-*", "somme-des"]], ["« Au moins », « au plus »", ["au-moins-un-*", "au-plus-un", "au-moins-deux", "qcm-hasard"]], ["Espérance, variance, écart-type", ["esperance-*", "ecart-type", "variance"]], ["Retrouver n ou p ; taille minimale", ["retrouver-p", "retrouver-n", "taille-minimale"]]];
C15L.binomiale = ["P(X = k), au moins un, espérance, coefficient binomial", "Au plus un, au moins deux, écart-type, somme de deux dés, QCM au hasard", "Retrouver n ou p, taille minimale, QCM au hasard, somme de deux dés, au moins deux"];


add("normale", 1, [old("normale", 1, ["intervalle-centre-*"]), old("normale", 1, ["demi-intervalle", "queue"]), old("normale", 2, ["effectif"]), old("normale", 2, ["centrer-reduire"])]);
add("normale", 2, [old("normale", 2, ["effectif"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["centrer-reduire"]), old("normale", 2, ["intervalle-asymetrique"])]);
add("normale", 3, [old("normale", 3, ["conditionnelle", "union-queues"]), old("normale", 3, ["trouver-mu"]), old("normale", 3, ["seuil"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["effectif"])]);
T15.normale = [["Intervalles usuels (68-95-99,7)", ["intervalle-centre-*", "demi-intervalle", "queue"]], ["Centrer et réduire (table)", ["centrer-reduire", "intervalle-asymetrique", "conditionnelle", "union-queues", "seuil"]], ["Retrouver μ ou σ", ["trouver-mu", "trouver-sigma"]], ["Effectif attendu", ["effectif"]]];
C15L.normale = ["Intervalles centrés, demi-intervalle, queue, effectif, valeur centrée réduite", "Effectif, retrouver σ, centrer-réduire, intervalle non centré", "Conditionnelle, union de queues, retrouver μ, seuil, retrouver σ, effectif"];


add("statdesc", 1, [old("statdesc", 1, ["moyenne-classes"]), old("statdesc", 1, ["ecart-type-*"]), old("statdesc", 1, ["konig-*"]), old("statdesc", 2, ["affine-m-*"])]);
add("statdesc", 2, [old("statdesc", 2, ["effectif-inconnu"]), old("statdesc", 2, ["mediane-classes"]), old("statdesc", 2, ["affine-s-*", "affine-m-*"]), old("statdesc", 3, ["centree-reduite"])]);
add("statdesc", 3, [old("statdesc", 2, ["affine-s-*"]), old("statdesc", 3, ["deux-groupes"]), old("statdesc", 3, ["ajout-valeur"]), old("statdesc", 3, ["centree-reduite"]), old("statdesc", 2, ["mediane-classes"])]);
T15.statdesc = [["Moyenne et médiane d'une série en classes", ["moyenne-classes", "mediane-classes", "effectif-inconnu"]], ["Écart-type ; formule de König", ["ecart-type-*", "konig-*"]], ["Transformation affine des données", ["affine-*"]], ["Comparer, regrouper, valeur centrée réduite", ["deux-groupes", "ajout-valeur", "centree-reduite"]]];
C15L.statdesc = ["Moyenne d'une série en classes, écart-type, König, moyenne après transformation", "Effectif inconnu, médiane interpolée, transformation affine, valeur centrée réduite", "Écart-type après transformation, deux groupes, ajout d'une valeur, valeur centrée réduite, médiane interpolée"];


add("bayes", 1, [old("bayes", 1, ["arbre-*"]), old("bayes", 1, ["tableau-*"]), old("bayes", 1, ["formule"]), old("bayes", 2, ["effectifs"])]);
add("bayes", 2, [old("bayes", 2, ["faux-negatif"]), old("bayes", 2, ["effectifs"]), old("bayes", 2, ["trois-causes-*"]), old("bayes", 1, ["arbre-*"]), stylos]);
add("bayes", 3, [old("bayes", 3, ["prevalence"]), old("bayes", 3, ["inconnue"]), old("bayes", 3, ["deux-tests"]), old("bayes", 2, ["trois-causes-*"])]);
T15.bayes = [["Bayes avec un arbre", ["arbre-*"]], ["Bayes avec un tableau d'effectifs", ["tableau-*", "effectifs"]], ["Formule de Bayes ; probabilité inconnue", ["formule", "inconnue"]], ["Plusieurs causes", ["trois-causes-*", "stylos"]], ["Tests diagnostiques (faux négatifs, prévalence, deux tests)", ["faux-negatif", "prevalence", "deux-tests"]]];
C15L.bayes = ["Bayes avec un arbre, un tableau, la formule, des effectifs", "Faux négatifs, effectifs, trois causes, quatre causes (stylos)", "Prévalence, probabilité inconnue, deux tests, trois causes"];


add("densite", 1, [old("densite", 1, ["constante-*"]), old("densite", 1, ["uniforme-*"]), old("densite", 2, ["proba-lineaire"]), old("densite", 2, ["exponentielle-*"])]);
add("densite", 2, [old("densite", 2, ["exponentielle-*"]), old("densite", 2, ["proba-lineaire", "esperance-lineaire"]), old("densite", 2, ["mediane"]), old("densite", 1, ["constante-carre"])]);
add("densite", 3, [old("densite", 3, ["densite-parabole"]), old("densite", 3, ["variance-uniforme"]), old("densite", 3, ["sans-memoire-*"]), old("densite", 3, ["exponentielle-mediane-*"])]);
T15.densite = [["Constante d'une densité", ["constante-*"]], ["Loi uniforme", ["uniforme-*", "variance-uniforme"]], ["Probabilité, espérance, médiane avec une densité", ["proba-lineaire", "esperance-lineaire", "mediane", "densite-parabole"]], ["Loi exponentielle", ["exponentielle-*", "sans-memoire-*"]]];
C15L.densite = ["Constante, loi uniforme, probabilité, loi exponentielle", "Loi exponentielle, probabilité et espérance, médiane, constante", "Densité parabolique, variance d'une loi uniforme, absence de mémoire, médiane exponentielle"];


add("approxnorm", 1, [old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["parametres-sigma"]), old("approxnorm", 1, ["regle-68-95"]), old("approxnorm", 2, ["proba-inf"])]);
add("approxnorm", 2, [old("approxnorm", 2, ["proba-sup"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["regle-68-95"])]);
add("approxnorm", 3, [old("approxnorm", 3, ["surreservation"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 3, ["seuil"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 1, ["correction-z"])]);
T15.approxnorm = [["Paramètres μ et σ ; règle 68-95-99,7", ["parametres-sigma", "regle-68-95"]], ["Valeur centrée réduite avec correction de continuité", ["correction-z"]], ["Probabilités P(X ≤ k), P(X ≥ k), P(a ≤ X ≤ b)", ["proba-inf", "proba-sup", "proba-stricte", "proba-intervalle"]], ["Problèmes (surréservation, seuil)", ["surreservation", "seuil"]]];
C15L.approxnorm = ["Valeur centrée réduite, σ, règle 68-95-99,7, P(X ≤ k)", "P(X ≥ k), inégalité stricte, intervalle, correction de continuité", "Surréservation, intervalle, seuil, inégalité stricte"];

Object.assign(C34C15, { stylos, miseEquitable, sommeDes });
__reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();

