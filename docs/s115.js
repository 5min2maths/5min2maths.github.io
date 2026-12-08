
(function () {
if (typeof C34C14 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, VF_DER, vraiFaux, tanHoriz, __reg } = C34C14;
const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const Ar = (n, k) => fact(n) / fact(n - k), Cb = (n, k) => Ar(n, k) / fact(k);
const nbT = (v) => (typeof nb === "function" ? nb(v) : String(v));

const factQuot = () => { const n = ri(7, 30), k = pk([2, 3]); const v = Ar(n, k);
return QN("Calcule " + M("\\frac{" + n + "!}{" + (n - k) + "!}") + ".", v, M("\\frac{" + n + "!}{" + (n - k) + "!} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + " (les facteurs de " + M((n - k) + "!") + " se simplifient).",
{ ctx: "factorielle-quotient", guide: [GR("Combien de facteurs restent après simplification ?", k, M(k) + " : de " + M(n) + " à " + M(n - k + 1) + ".")], traps: [TR(n / (n - k), "On ne simplifie pas n!/(n − k)! en n/(n − k)."), TR(fact(k), "C'est " + k + "! ; ici il reste " + Array.from({ length: k }, (_, i) => n - i).join(" · ") + ".")] }); };

const machines = () => { const n = ri(8, 14), k = pk([3, 4]), C = pk([["amis s'installent chacun devant une machine à sous différente d'une rangée de", "machines"], ["amis choisissent chacun un vélo différent dans une station de", "vélos"], ["randonneurs prennent chacun un lit différent d'un dortoir de", "lits"]]), v = Ar(n, k);
return QN(k + " " + C[0] + " " + n + " " + C[1] + ". De combien de façons peuvent-ils le faire ?", v,
"Les personnes sont distinctes (l'ordre compte), deux personnes n'ont pas la même place : " + M("A_{" + n + "}^{" + k + "} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + ".",
{ ctx: "machines", guide: [GR("Nombre de choix pour le premier ?", n, M(n) + "."), GR("Nombre total ?", v, M(nbT(v)) + ".")], traps: [TR(Cb(n, k), "C'est le nombre de groupes de " + n + " " + C[1] + " ; ici chacun a SA place : l'ordre compte."), TR(n ** k, "Deux personnes ne prennent pas la même place.")] }); };

const anaRep = () => { const W = pk([["ANANAS", { A: 3, N: 2, S: 1 }], ["BANANE", { A: 2, N: 2, B: 1, E: 1 }], ["ARRÊTER", { R: 3, E: 1, "Ê": 1, A: 1, T: 1 }], ["PAPAYE", { P: 2, A: 2, Y: 1, E: 1 }], ["COCOTTE", { C: 2, O: 2, T: 2, E: 1 }], ["ASSASSIN", { A: 2, S: 4, I: 1, N: 1 }]]), n = W[0].length, reps = Object.values(W[1]).filter((x) => x > 1), v = fact(n) / reps.reduce((a, x) => a * fact(x), 1);
return QN("Combien de « mots » différents (anagrammes, avec ou sans signification) peut-on écrire avec toutes les lettres du mot " + W[0] + " ?", v,
W[0] + " a " + n + " lettres, dont " + Object.entries(W[1]).filter(([, x]) => x > 1).map(([l, x]) => x + " « " + l + " »").join(", ") + " : " + M("\\frac{" + n + "!}{" + reps.map((x) => x + "!").join(" \\cdot ") + "} = " + nbT(v)) + ".",
{ ctx: "anagramme-repetition", guide: [GR("Nombre de lettres ?", n, M(n) + "."), GR("Nombre d'anagrammes ?", v, M(nbT(v)) + ".")], traps: [TR(fact(n), "Les lettres répétées sont indiscernables : divise par les factorielles des répétitions."), TR(fact(n) / reps.reduce((a, x) => a * x, 1), "On divise par la FACTORIELLE du nombre de répétitions.")] }); };

const incompatibles = () => { const a = pk([0.15, 0.2, 0.25, 0.3, 0.35]), b = pk([0.1, 0.2, 0.3, 0.4]), inc = true, ab = inc ? 0 : pk([0.05, 0.1]); const v = r6(a + b - ab);
const C = pk([["Dans un lycée, on choisit un élève au hasard.", "il fait du football", "il fait de la natation"], ["On tire une carte d'un jeu.", "c'est un as", "c'est un roi"], ["On interroge un client au hasard.", "il paie par carte", "il paie en espèces"]]);
return QN(C[0] + " " + M("A") + " : « " + C[1] + " », " + M("P(A) = " + nbT(a)) + " ; " + M("B") + " : « " + C[2] + " », " + M("P(B) = " + nbT(b)) + (inc ? ". Les événements " + M("A") + " et " + M("B") + " sont incompatibles." : " ; " + M("P(A \\cap B) = " + nbT(ab)) + ".") + " Calcule " + M("P(A \\cup B)") + ".", v,
M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = " + nbT(a) + " + " + nbT(b) + " - " + nbT(ab) + " = " + nbT(v)) + (inc ? " (incompatibles : " + M("P(A \\cap B) = 0") + ")." : "."),
{ ctx: inc ? "incompatibles" : "reunion-donnee", guide: [GR(M("P(A \\cap B)") + " ?", ab, M(nbT(ab)) + (inc ? " (incompatibles)." : ".")), GR(M("P(A \\cup B)") + " ?", v, M(nbT(v)) + ".")], traps: [inc ? TR(r6(a * b), "Incompatibles : ils ne peuvent pas se produire ensemble, P(A ∩ B) = 0.") : TR(r6(a + b), "Enlève P(A ∩ B), comptée deux fois."), TR(r6(1 - v), "C'est la probabilité de l'événement contraire.")] }); };

const defectueuses = () => { const n = ri(8, 12), k = pk([2, 3]), v = 1 / Cb(n, k);
return QN("Une rangée de " + n + " machines à café compte " + k + " machines en panne. " + k + " collègues choisissent chacun une machine différente, au hasard. Quelle est la probabilité qu'ils tombent tous sur les machines en panne ? (fraction)", v,
"Cas possibles : " + M("A_{" + n + "}^{" + k + "} = " + Ar(n, k)) + " ; cas favorables : les " + k + " machines en panne, dans n'importe quel ordre : " + M(k + "! = " + fact(k)) + ". " + M("P = \\frac{" + fact(k) + "}{" + Ar(n, k) + "} = " + fT(v)) + ".",
{ ctx: "machines-panne", guide: [GR("Nombre de cas possibles ?", Ar(n, k), M(Ar(n, k)) + "."), GR("Nombre de cas favorables ?", fact(k), M(fact(k)) + "."), GR("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(1 / Ar(n, k), "Les " + k + " collègues peuvent se répartir entre les machines en panne de " + fact(k) + " façons."), TR(k / n, "C'est la probabilité pour UN collègue.")] }); };

const deuxEtapes = () => { const C = pk([["Il pleut demain avec la probabilité", "S'il pleut, Léa prend le bus avec la probabilité", "s'il ne pleut pas, avec la probabilité", "Léa prend le bus"], ["Un élève a révisé avec la probabilité", "S'il a révisé, il réussit le test avec la probabilité", "sinon, avec la probabilité", "il réussit le test"], ["Une machine est réglée avec la probabilité", "Si elle est réglée, une pièce est conforme avec la probabilité", "sinon, avec la probabilité", "une pièce tirée au hasard est conforme"]]);
const p = pk([0.2, 0.3, 0.4, 0.6, 0.7]), a = pk([0.6, 0.7, 0.8, 0.9]), b = pk([0.1, 0.2, 0.3, 0.4]), v = r6(p * a + (1 - p) * b);
return QN(C[0] + " " + M(nbT(p)) + ". " + C[1] + " " + M(nbT(a)) + " ; " + C[2] + " " + M(nbT(b)) + ". Quelle est la probabilité que " + C[3] + " ?", v,
"Deux branches de l'arbre mènent à l'événement : " + M(nbT(p) + " \\cdot " + nbT(a) + " + " + nbT(r6(1 - p)) + " \\cdot " + nbT(b) + " = " + nbT(r6(p * a)) + " + " + nbT(r6((1 - p) * b)) + " = " + nbT(v)) + ".",
{ ctx: "arbre-deux-branches", guide: [GR("Probabilité de la première branche ?", p * a, M(nbT(r6(p * a))) + "."), GR("Probabilité de la seconde branche ?", (1 - p) * b, M(nbT(r6((1 - p) * b))) + "."), GR("Probabilité cherchée ?", v, M(nbT(v)) + ".")],
traps: [TR(r6(p * a), "Il y a deux branches : ajoute la seconde."), TR(r6(a + b), "Multiplie le long de chaque branche avant d'additionner."), TR(r6((a + b) / 2), "Les deux branches n'ont pas le même poids.")] }); };

const dixAuMoins = () => { const S = pk([[10, 3], [9, 4], [11, 2], [8, 5]]), n = pk([3, 4, 5, 6]), p = S[1] / 36, v = r6(1 - (1 - p) ** n);
return { ...QN("On lance " + n + " fois deux dés équilibrés. Quelle est la probabilité d'obtenir au moins une fois une somme égale à " + S[0] + " ? (arrondi au millième)", v,
"Somme " + S[0] + " : " + S[1] + " issues sur 36, " + M("p = \\frac{" + S[1] + "}{36}") + ". Contraire : jamais " + S[0] + " en " + n + " lancers, " + M("\\left(1 - \\frac{" + S[1] + "}{36}\\right)^{" + n + "}") + ". " + M("P = 1 - \\left(\\frac{" + (36 - S[1]) + "}{36}\\right)^{" + n + "} \\approx " + nbT(+v.toFixed(3))) + ".",
{ ctx: "somme-au-moins", guide: [GR("Nombre d'issues donnant la somme " + S[0] + " (sur 36) ?", S[1], M(S[1]) + "."), GR("Probabilité de n'obtenir jamais " + S[0] + " (arrondie au millième) ?", +((1 - p) ** n).toFixed(3), M(nbT(+((1 - p) ** n).toFixed(3))) + ".", 0.001), GR("Probabilité cherchée ?", +v.toFixed(3), M(nbT(+v.toFixed(3))) + ".", 0.001)],
traps: [TR(r6(n * p), "On n'additionne pas les probabilités des lancers : passe par le contraire."), TR(r6((1 - p) ** n), "C'est la probabilité de ne JAMAIS l'obtenir.")] }), spec: { kind: "value", value: +v.toFixed(3), round: 0.001 }, canon: String(+v.toFixed(3)).replace(".", ",") }; };
add("combi", 1, [old("combi", 1, ["groupe-jass", "groupe-loto", "groupe-livres"]), old("combi", 1, ["podium", "bureau", "tierce"]), old("combi", 1, ["course", "etagere", "photo"]), factQuot]);
add("combi", 2, [old("combi", 2, ["combinaisons-pizza", "combinaisons-mains", "combinaisons-deleg"]), old("combi", 2, ["puissance-qcm", "puissance-code", "puissance-cadenas"]), old("combi", 2, ["anagramme"]), machines, anaRep]);
add("combi", 3, [old("combi", 3, ["comite-exact"]), old("combi", 3, ["au-moins-une"]), old("combi", 3, ["poignees-inverse"]), old("combi", 3, ["cote-a-cote"]), old("combi", 3, ["chiffres-distincts"])]);
T14.combi = [["Principe multiplicatif (avec répétition, chiffres)", ["puissance-qcm", "puissance-code", "puissance-cadenas", "chiffres-distincts"]], ["Permutations (avec ou sans répétition)", ["course", "etagere", "photo", "anagramme", "anagramme-repetition", "cote-a-cote"]],
["Arrangements (l'ordre compte)", ["podium", "bureau", "tierce", "machines", "factorielle-quotient"]], ["Combinaisons (l'ordre ne compte pas)", ["groupe-jass", "groupe-loto", "groupe-livres", "combinaisons-pizza", "combinaisons-mains", "combinaisons-deleg", "comite-exact", "poignees-inverse", "au-moins-une"]]];
C14L.combi = ["Factorielles, permutations, arrangements, combinaisons", "Choisir le modèle : combinaisons, répétitions, anagrammes, places", "Comité exact, au moins un, poignées de main, côte à côte, chiffres distincts"];
add("probaxiomes", 1, [old("probaxiomes", 1, ["simultane-mixte", "simultane-deux"]), old("probaxiomes", 1, ["tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires"]), old("probaxiomes", 1, ["au-moins-un-six", "au-moins-un-as"]), incompatibles]);
add("probaxiomes", 2, [old("probaxiomes", 2, ["sondage-lecture", "sondage-animaux", "sondage-loisirs"]), old("probaxiomes", 2, ["jass"]), old("probaxiomes", 2, ["intersection", "reunion"]), defectueuses, old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
add("probaxiomes", 3, [old("probaxiomes", 3, ["a-seulement"]), old("probaxiomes", 3, ["deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart"]), old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
T14.probaxiomes = [["Équiprobabilité : dénombrer les cas", ["simultane-mixte", "simultane-deux", "tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires", "jass", "machines-panne", "deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart"]],
["Événement contraire (« au moins un »)", ["au-moins-un-six", "au-moins-un-as"]], ["Réunion, intersection, incompatibles", ["incompatibles", "reunion", "intersection", "sondage-lecture", "sondage-animaux", "sondage-loisirs", "a-seulement"]], ["Axiomes : dé truqué", ["de-truque-pair", "de-truque-six", "de-truque-petit"]]];
C14L.probaxiomes = ["Tirage simultané, tous différents, au moins un, incompatibles", "Réunion et intersection, carte de jass, machines en panne, dé truqué", "A seulement, deux dés, dé truqué"];
add("probarbre", 1, [old("probarbre", 1, ["exactement-une"]), old("probarbre", 1, ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau"]), old("probarbre", 1, ["premier-succes-de", "premier-succes-archere", "premier-succes-basket"]), deuxEtapes]);
add("probarbre", 2, [old("probarbre", 2, ["urne-sans-remise"]), old("probarbre", 2, ["urne-deux-couleurs"]), old("probarbre", 2, ["au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines"]), dixAuMoins]);
add("probarbre", 3, [old("probarbre", 3, ["deux-urnes-de", "deux-urnes-piece"]), old("probarbre", 3, ["second-tirage"]), old("probarbre", 3, ["trois-meme-couleur"]), dixAuMoins]);
T14.probarbre = [["Tirages sans remise", ["exactement-une", "urne-sans-remise", "second-tirage", "trois-meme-couleur"]], ["Produit le long d'une branche (indépendance)", ["premier-succes-de", "premier-succes-archere", "premier-succes-basket", "urne-deux-couleurs"]],
["Plusieurs branches (deux étapes, deux urnes)", ["arbre-deux-branches", "deux-urnes-de", "deux-urnes-piece"]], ["Contraire et montages (« au moins un », série-parallèle)", ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau", "au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines", "somme-au-moins"]]];
C14L.probarbre = ["Exactement une, série-parallèle, premier succès, deux branches", "Sans remise, avec remise, au moins un, somme de deux dés répétée", "Deux urnes, second tirage, trois de même couleur, au moins une fois"];

Object.assign(C34C14, { fact, Ar, Cb, nbT, factQuot, machines, anaRep, incompatibles, defectueuses, deuxEtapes, dixAuMoins });
__reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();

