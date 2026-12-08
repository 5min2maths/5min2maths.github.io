











(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
const { r6, fS, QN, QR, QX, QSet, QP, GR } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const TR = (v, m) => ({ v, m });
const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const L11 = {}, T11 = {}, C11 = {};
const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 11); };

const fx = (t) => (typeof t === "string" ? t.replace(/\b([Ll])is (?:sa|la) pente\b/g, "$1is le coefficient directeur").replace(/\bsa pente\b/g, "son coefficient directeur").replace(/\b([Ll])a pente de la droite\b/g, (m, a) => (a === "L" ? "L" : "l") + "e coefficient directeur de la droite") : t);
const C11q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [11], q: fx(q.q), sol: fx(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: fx(g.ask), sol: fx(g.sol) })); return o; };

const HORS11 = /\\ln\b|\bln\s*\(|logarithme|primitive|intégrale|\\int\b|\\sqrt\[3\]|racine cubique|\\binom|loi binomiale|\\cos'|\\sin'|x\^\{\d\/\d\}|x\^\{\\frac|\bJass\b|\bjass\b/;
const ST11 = { profile: { system: "FR", grade: 11, track: "college" } };
const horsFR11 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST11, id, h); } catch (e) { return false; } };
const okId = (id, q) => !!q && !HORS11.test(String(q.q) + " " + String(q.sol || "")) && !horsFR11(id, q);
let CUR = null;
const FN11 = {};
const add = (id, lv, fns) => { (FN11[id] = FN11[id] || {})[lv] = fns; (L11[id] = L11[id] || {})[lv] = C11q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E11 = globalThis.__E11 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR || id, q)) return q; } return null; };
const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: fS(v) });
const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide: guide || [], traps: traps || [] });
const VS = (q, vals, sol, ctx, guide) => QSet(q, vals, sol, { ctx, guide: guide || [], traps: [] });
const VP = (q, vals, sol, ctx, guide, traps) => QP(q, vals, sol, { ctx, guide: guide || [], traps: traps || [] });
const choose = (q, opts, sol, ctx, guide) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), guide: guide || [], traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T11[id] = tech; C11[id] = comps; };



own("tauxevol", { 1: [old("tauxevol", 1, ["taux-vers-cm", "cm-vers-taux"]), old("tauxevol", 1, ["taux-deux-valeurs", "quotient", "difference"]), old("pctvar", 1, ["hausse", "baisse"]), old("pctvar", 2, ["avant-hausse"]), old("tauxevol", 2, ["successives"]), old("tauxevol", 3, ["reciproque"])],
2: [old("tauxevol", 2, ["valeur-initiale"]), old("tauxevol", 2, ["successives"]), old("pctvar", 2, ["taux", "quotidien"]), old("tauxevol", 3, ["reciproque"]), old("pctvar", 3, ["tva-ht", "tva-tva"]), old("pctvar", 2, ["erreur"])],
3: [old("tauxevol", 3, ["repetees"]), old("tauxevol", 3, ["taux-inconnu"]), old("tauxevol", 3, ["reciproque"]), old("pctvar", 3, ["avant-baisse"]), old("tauxevol", 2, ["pourcentage-de-pourcentage"])] },
[["Appliquer un taux : valeur finale ou initiale", ["taux-vers-cm", "cm-vers-taux", "hausse", "baisse", "avant-hausse", "avant-baisse", "valeur-initiale", "pourcentage-de-pourcentage", "tva-ht", "tva-tva"]], ["Calculer un taux d'évolution", ["taux-deux-valeurs", "quotient", "difference", "taux", "quotidien", "erreur", "taux-inconnu"]], ["Évolutions successives", ["successives", "repetees"]], ["Taux d'évolution réciproque", ["reciproque"]]],
["Coefficient multiplicateur, taux entre deux valeurs, valeur initiale, deux évolutions, taux réciproque", "Valeur initiale, évolutions successives, taux réciproque, TVA, erreur", "Évolutions répétées, taux inconnu, taux réciproque, pourcentage de pourcentage"]);

own("eq2", { 1: [old("eq2", 1, ["x-facteur"]), old("eq2", 1, ["facteur-frac", "a-moins-x"]), old("eq2", 1, ["deux-facteurs"]), old("eq2", 1, ["carre-nul1"]), old("eq2", 1, ["construire1"])],
2: [old("eq2", 2, ["facteur-positif"]), old("eq2", 2, ["ramener-x"]), old("eq2", 2, ["carre-nul"]), old("eq2", 2, ["erreur"]), old("eq2", 2, ["trois-facteurs"]), old("eq2", 2, ["construire-eq"]), old("eq2", 2, ["difference-carres"])],
3: [old("eq2", 3, ["trois-mix"]), old("eq2", 3, ["construire"]), old("eq2", 3, ["simplifier-interdit"]), old("eq2", 3, ["carre-ramener"]), old("eq2", 3, ["pas-zero"]), old("eq2", 2, ["difference-carres"])] },
[["Produit nul : deux ou trois facteurs", ["x-facteur", "facteur-frac", "a-moins-x", "deux-facteurs", "trois-facteurs", "trois-mix", "facteur-positif"]], ["Se ramener à un produit nul (factoriser d'abord)", ["ramener-x", "difference-carres", "carre-ramener", "carre-nul1", "carre-nul", "simplifier-interdit", "pas-zero"]], ["Construire une équation, repérer une erreur", ["construire1", "construire-eq", "construire", "erreur"]]],
["x(x − 3) = 0, (2x − 1)(x + 4) = 0, carré nul, construire une équation", "Facteur toujours positif, ramener à 0, trois facteurs, a² − b², erreur", "Trois facteurs, ne pas diviser par x, carré à ramener, construire"]);

own("affzero", { 1: [old("affzero", 1, ["signe+"]), old("affzero", 2, ["signe-"]), old("affzero", 2, ["zerofrac"]), old("tabsignes", 2, ["produit"]), old("tabsignes", 2, ["produit-negatif"]), old("affzero", 3, ["fg"])],
2: [old("affzero", 2, ["large"]), old("tabsignes", 2, ["factoriser"]), old("tabsignes", 3, ["quotient"]), old("affzero", 3, ["develop"]), old("tabsignes", 2, ["produit-negatif"])],
3: [old("affzero", 3, ["trottinette"]), old("affzero", 3, ["fg"]), old("tabsignes", 3, ["quotient-negatif"]), old("tabsignes", 3, ["ramener"]), old("affzero", 3, ["develop"])] },
[["Signe d'une expression du premier degré", ["signe+", "signe-", "zero", "zerofrac", "large", "reservoir", "bougie", "trottinette"]], ["Signe d'un produit factorisé (tableau de signes)", ["produit", "produit-negatif", "factoriser", "develop"]], ["Signe d'un quotient ; comparer deux fonctions", ["quotient", "quotient-negatif", "ramener", "fg"]]],
["Signe de ax + b, racine fractionnaire, signe d'un produit, comparer f et g", "Inégalité large, factoriser puis étudier le signe, quotient, développer", "Problème concret, comparer f et g, quotient, ramener à 0"]);

own("distrib", { 1: [old("distrib", 2, ["double"]), old("distrib", 1, ["double1"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["trinome"])],
2: [old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"]), old("distrib", 3, ["degre3"])],
3: [old("distrib", 3, ["degre3"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["double2"]), old("distrib", 2, ["erreur"])] },
[["Simple distributivité, erreur de signe", ["trinome", "erreur", "simple", "negatif", "lettre", "deuxsimples"]], ["Double distributivité", ["double", "double1", "double2", "deuxlettres"]], ["Développer et réduire une somme de produits", ["difference", "deuxdev", "troisdev", "dec-deux"]], ["Produit de degré 3", ["degre3"]]],
["(x + 3)(2x − 5), différence de produits, x(3x − 8)", "Double distributivité, différence de produits, erreur, degré 3", "Degré 3, différence de deux produits, trois produits, deux lettres"]);
own("idrem", { 1: [old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["diff2"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"]), old("idrem", 1, ["diff"])],
2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["coef", "deuxlettres"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"]), old("idrem", 3, ["mental"])],
3: [old("idrem", 3, ["racines"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["diffcarres"]), old("idrem", 3, ["completer"])] },
[["(a + b)², (a − b)²", ["coef", "deuxlettres", "completer", "plus", "moins"]], ["(a + b)(a − b)", ["diff", "diff2", "diffcarres"]], ["Repérer une erreur", ["erreur"]], ["Calcul mental, radicaux", ["mental", "racines"]]],
["(3x − 2)², (2x + 5)(2x − 5), compléter, erreur", "Identités avec coefficients, compléter un carré, erreur, calcul mental", "(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
own("factor", { 1: [old("factor", 2, ["lettre2"]), old("factor", 2, ["carre2"]), old("factor", 2, ["diffcarres-inv", "diffcarres2"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["trinome"])],
2: [old("factor", 2, ["trinome-pos"]), old("factor", 2, ["methode"]), old("factor", 2, ["erreur-mise"]), old("factor", 2, ["diffcarres2"]), old("factor", 2, ["parenthese"]), old("factor", 3, ["maximal"])],
3: [old("factor", 3, ["maximal-carre"]), old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 3, ["cube"]), old("factor", 3, ["trinome-complete", "trinome-max"]), old("factor", 3, ["erreur"])] },
[["Facteur commun", ["nombre", "lettre", "lettre2", "erreur-mise", "parenthese", "maximal1", "maximal", "cube"]], ["Identité a² − b²", ["diffcarres", "diffcarres2", "diffcarres-inv", "erreur-id", "binome-identite"]], ["Carré parfait (a ± b)²", ["carre", "carre2", "maximal-carre"]], ["Trinôme : racines, méthode", ["trinome", "trinome-pos", "methode", "trinome-complete", "trinome-max", "erreur"]]],
["10x³ − 15x², 9x² − 6x + 1, 36 − x², facteur entre parenthèses, x² + 5x + 6", "Trinôme, méthode, erreur, a² − b², facteur entre parenthèses", "Factorisation complète, (x − 5)² − 4, x³ − 4x, trinôme, erreur"]);

own("lectgraph", { 1: [old("lectgraph", 1, ["lire-antecedent"]), old("lectgraph", 1, ["nb-zeros", "zero"]), old("lectgraph", 2, ["nb-solutions"]), old("lectgraph", 2, ["decroissance", "valeur-max", "valeur-min"]), old("lectgraph", 3, ["signe-graph"])],
2: [old("lectgraph", 2, ["nb-solutions"]), old("lectgraph", 2, ["min-intervalle", "max-local"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["signe-graph"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["f-de-f"])],
3: [old("lectgraph", 3, ["f-sup-g"]), old("lectgraph", 3, ["f-de-f"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["signe-graph"])] },
[["Lire images et antécédents", ["ordonnee", "lire-antecedent", "lire-image", "f-de-f"]], ["Résoudre graphiquement f(x) = k, f(x) < k, f(x) = g(x)", ["nb-zeros", "zero", "nb-solutions", "f-sup-g", "f-egal-g"]], ["Signe et variations lus sur la courbe", ["signe-graph", "variations", "decroissance", "valeur-max", "valeur-min", "min-intervalle", "max-local", "symetrie"]]],
["Antécédents, racines, nombre de solutions, extremum, signe lu", "Nombre de solutions, extremum sur un intervalle, f(x) = g(x), signe, variations", "f(x) ≥ g(x), f(f(x)), f(x) = g(x), variations, signe"]);
own("tabvar", { 1: [old("tabvar", 1, ["minimum", "maximum"]), old("tabvar", 1, ["comparer"]), old("tabvar", 1, ["decroissante", "croissante"]), old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["zeros"])],
2: [old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["zeros"]), old("tabvar", 3, ["image-intervalle"]), old("tabvar", 1, ["comparer"])],
3: [old("tabvar", 3, ["nb-solutions-partiel"]), old("tabvar", 3, ["canonique"]), old("tabvar", 3, ["image-intervalle"]), old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["nb-solutions"])] },
[["Lire un tableau de variations (sens, extremums)", ["minimum", "maximum", "decroissante", "croissante", "extremum-partiel"]], ["Comparer des images, encadrer", ["comparer", "image-intervalle"]], ["Nombre de solutions de f(x) = k, signe", ["nb-solutions", "nb-solutions-partiel", "zeros"]], ["Tableau d'un trinôme (forme canonique)", ["canonique"]]],
["Extremum, comparer deux images, sens de variation, nombre de solutions", "Nombre de solutions, extremum sur un intervalle, encadrer f(x), comparer", "Solutions sur un intervalle, tableau d'un trinôme, encadrer f(x), extremum"]);

own("droites", { 1: [old("affine", 1, ["pente"]), old("affine", 2, ["expression-lue"]), old("affine", 1, ["b-lu"]), old("droites", 1, ["vecteur-directeur"]), old("droites", 1, ["cartesienne-reduite"])],
2: [old("affine", 2, ["pente-fraction"]), old("affine", 2, ["graphe"]), old("droites", 2, ["parallele"]), old("affine", 2, ["expression-lue"]), old("droites", 3, ["point-sur-droite"])],
3: [old("droites", 3, ["bougie", "taxi"]), old("droites", 3, ["point-sur-droite"]), old("droites", 3, ["systeme"]), old("droites", 2, ["parallele"]), old("affine", 2, ["pente-fraction"])] },
[["Coefficient directeur à partir de deux points", ["pente", "pente-fraction"]], ["Lire l'équation réduite d'une droite", ["expression-lue", "b-lu", "graphe"]], ["Équation cartésienne, vecteur directeur", ["vecteur-directeur", "cartesienne-reduite", "parametre", "point-sur-droite"]], ["Droites parallèles, point d'intersection", ["parallele", "systeme", "bougie", "taxi"]]],
["Coefficient directeur par deux points, équation réduite lue, vecteur directeur, équation cartésienne → réduite", "Coefficient directeur fractionnaire, droite tracée, parallèles, équation réduite lue, point sur une droite", "Intersection de deux droites (problème), point sur une droite, parallèles"]);

own("stats", { 1: [old("stats", 1, ["ponderee"]), old("stats", 2, ["valeur-manquante"]), old("stats", 2, ["mediane-tableau"]), old("stats", 2, ["mediane-pair", "mediane-impair"]), old("stats", 3, ["decalage-moyenne"])],
2: [old("stats", 2, ["valeur-manquante"]), old("stats", 2, ["mediane-tableau"]), old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation"]), old("stats", 3, ["decalage-moyenne"])],
3: [old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation"]), old("stats", 3, ["decalage-sigma"]), old("stats", 3, ["decalage-moyenne"]), old("stats", 2, ["valeur-manquante"])] },
[["Moyenne (pondérée), valeur manquante", ["moyenne", "ponderee", "ponderee-20", "valeur-manquante", "note-manquante-20"]], ["Médiane, mode", ["mode", "mode-20", "mediane-tableau", "mediane-pair", "mediane-impair"]], ["Écart type", ["ecart-type"]], ["Effet d'une transformation (décalage, coefficient)", ["transformation", "decalage-sigma", "decalage-moyenne"]]],
["Moyenne pondérée, valeur manquante, médiane d'un tableau, décalage", "Valeur manquante, médiane, écart type, transformation affine", "Écart type, transformation, décalage de la moyenne et de l'écart type"]);
own("quartiles", { 1: [old("quartiles", 2, ["quartile-Q1", "quartile-Q3"]), old("quartiles", 2, ["lecture-boite"]), old("quartiles", 2, ["mediane-paire"]), old("quartiles", 1, ["q1"]), old("quartiles", 1, ["etendue"])],
2: [old("quartiles", 2, ["quartile-Q3"]), old("quartiles", 2, ["lecture-boite"]), old("quartiles", 2, ["boite"]), old("quartiles", 2, ["salaires"]), old("quartiles", 3, ["mediane-effectifs"])],
3: [old("quartiles", 3, ["valeur-extreme"]), old("quartiles", 3, ["eiq", "eiq-15"]), old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 2, ["boite"])] },
[["Médiane d'une série", ["mediane-triee", "mediane-5", "mediane-sens", "mediane-trajet", "mediane-paire", "mediane-temp", "mediane-ajout", "mediane-effectifs"]], ["Quartiles, écart interquartile, étendue", ["q1", "quartile-Q3", "quartile-Q1", "salaires", "eiq", "eiq-15", "valeur-extreme", "etendue", "max", "temperature"]], ["Lire un diagramme en boîte", ["lecture-boite", "boite"]]],
["Quartiles, diagramme en boîte, médiane d'un nombre pair de valeurs, étendue", "Q3, diagramme en boîte, salaires, médiane d'un tableau d'effectifs", "Valeur extrême, écart interquartile, médiane d'un tableau, ajout d'une valeur"]);

own("probcond", { 1: [old("probcond", 1, ["conditionnelle"]), old("probcond", 1, ["marginale", "case-manquante"]), old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-inter"]), old("probcond", 3, ["definition"])],
2: [old("probcond", 2, ["arbre-inter"]), old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-totale"]), old("probcond", 3, ["pba-tableau"]), old("probcond", 3, ["definition"])],
3: [old("probcond", 3, ["pba-tableau"]), old("probcond", 3, ["faux-positifs"]), old("probcond", 3, ["definition"]), old("probcond", 2, ["arbre-totale"])] },
[["Tableau croisé : probabilités, probabilités conditionnelles", ["case-manquante", "conditionnelle", "marginale", "pab-tableau", "pba-tableau"]], ["Arbre pondéré : intersection, probabilités totales", ["arbre-inter", "arbre-totale", "faux-positifs"]], ["Distinguer P(A ∩ B), P_A(B), P_B(A)", ["definition"]]],
["Probabilité conditionnelle lue dans un tableau, marginale, P(A ∩ B), arbre", "Arbre : intersection et probabilités totales, P_B(A) dans un tableau, définition", "P_B(A) dans un tableau, faux positifs, définition, probabilités totales"]);


own("eq2disc", { 1: [old("eq2disc", 1, ["nb-solutions"]), old("eq2disc", 1, ["delta", "delta-negatif"]), old("eq2disc", 1, ["formule-entiers"]), old("eq2disc", 1, ["ramener1"])],
2: [old("eq2disc", 2, ["delta-nul"]), old("eq2disc", 2, ["formule-a"]), old("eq2disc", 2, ["parametre-b"]), old("eq2disc", 2, ["ramener"]), old("eq2disc", 3, ["viete"])],
3: [old("eq2disc", 3, ["developper"]), old("eq2disc", 3, ["parametre-a", "parametre"]), old("eq2disc", 3, ["viete"]), old("eq2disc", 3, ["racines-a", "racines"]), old("eq2disc", 3, ["autre-solution"])] },
[["Discriminant, nombre de solutions", ["nb-solutions", "delta", "delta-negatif", "delta-nul"]], ["Résoudre avec les formules (discriminant)", ["formule-entiers", "formule-a", "racines", "racines-a"]], ["Se ramener à ax² + bx + c = 0", ["ramener1", "ramener", "developper"]], ["Paramètre ; somme et produit des racines", ["parametre-b", "parametre-a", "parametre", "viete", "autre-solution"]]],
["Discriminant, nombre de solutions, résoudre (racines entières), ramener à 0", "Racine double, a ≠ 1, paramètre, ramener à 0, somme et produit des racines", "Développer d'abord, paramètre, somme et produit, racines non entières, autre racine"]);
own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus", "direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 1, ["trinome-simple"])],
2: [old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["ramener-zero"]), old("eq2fact", 2, ["methode"]), old("eq2fact", 2, ["carre-egal", "carre-parfait"]), old("eq2fact", 2, ["trinome"])],
3: [old("eq2fact", 3, ["facteur-num", "facteur-commun"]), old("eq2fact", 3, ["carres-egaux"]), old("eq2fact", 3, ["carre-desordre"]), old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["erreur"])] },
[["Facteur commun, racine évidente", ["direct", "direct-plus", "direct-frac", "evidence", "evidence-frac", "facteur-commun", "facteur-num"]], ["Identités remarquables (a² − b², carré parfait)", ["diffcarres1", "carre-egal", "carre-parfait", "carres-egaux", "carre-desordre"]], ["Trinôme : racines par somme et produit", ["trinome-simple", "trinome", "methode", "frac-coef"]], ["Ramener à 0 ; repérer une erreur", ["ramener-zero", "erreur"]]],
["Factorisation directe, racine évidente, a² − b², trinôme (somme et produit)", "Racine évidente fractionnaire, ramener à 0, méthode, carrés, trinôme", "Facteur commun, carrés égaux, carré dans le désordre, coefficients fractionnaires, erreur"]);
own("f2", { 1: [old("f2", 1, ["zeros-lus"]), old("f2", 1, ["zeros"]), old("f2", 1, ["sommet-lu", "ordonnee"]), old("f2", 1, ["sommet-canon"]), old("f2", 2, ["min", "max"])],
2: [old("f2", 2, ["max", "min"]), old("f2", 2, ["canonique-lue"]), old("f2", 2, ["erreur"]), old("f2", 2, ["equation-a"]), old("f2", 2, ["axe-sym"]), old("f2", 2, ["sommet-dev"])],
3: [old("f2", 3, ["zeros-sommet"]), old("f2", 3, ["a-sommet-point"]), old("f2", 3, ["sommet-frac"]), old("f2", 3, ["tangent-axe"]), old("f2", 3, ["a-zeros-f0"])] },
[["Lire racines, sommet, ordonnée à l'origine", ["zeros-lus", "ordonnee", "sommet-lu", "canonique-lue"]], ["Calculer racines et sommet (forme canonique, −b/2a)", ["zeros", "sommet-canon", "sommet-dev", "axe-sym", "sommet-frac", "zeros-sommet"]], ["Extremum et allure selon le signe de a", ["max", "min", "tangent-axe", "erreur"]], ["Retrouver l'expression (coefficient a)", ["equation-a", "a-sommet-point", "a-zeros-f0"]]],
["Racines lues ou calculées, sommet, ordonnée à l'origine, minimum ou maximum", "Extremum, forme canonique lue, axe de symétrie, sommet par −b/2a, coefficient a, erreur", "Sommet à partir des racines, a par le sommet et un point, parabole tangente à l'axe"]);
own("f2formes", { 1: [old("f2formes", 1, ["lire-k"]), old("f2formes", 1, ["lire-h"]), old("f2formes", 1, ["canon-dev"]), old("f2formes", 2, ["fact-sommet"]), old("f2", 1, ["sommet-canon"])],
2: [old("f2formes", 2, ["fact-k"]), old("f2formes", 2, ["dev-k-a"]), old("f2formes", 2, ["fact-sommet"]), old("f2formes", 3, ["canon-couple"]), old("f2", 2, ["canonique-lue"]), old("f2", 2, ["axe-sym"]), old("f2formes", 1, ["canon-dev"])],
3: [old("f2formes", 3, ["canon-zeros"]), old("f2formes", 3, ["fact-dev"]), old("f2formes", 3, ["canon-couple"]), old("f2formes", 2, ["dev-k-a"]), old("f2", 3, ["sommet-frac"]), old("f2formes", 2, ["fact-sommet"]), old("f2formes", 2, ["fact-k"])] },
[["Sommet : lire ou calculer la forme canonique", ["lire-k", "lire-h", "sommet-canon", "canonique-lue", "sommet-frac", "axe-sym"]], ["Passer d'une forme à l'autre (développer, factoriser)", ["canon-dev", "dev-k-a", "fact-dev", "fact-k"]], ["Choisir la forme adaptée (racines, sommet)", ["fact-sommet", "canon-zeros", "canon-couple"]]],
["Lire h et k dans a(x − h)² + k, développer, sommet par la forme factorisée", "Passer de la forme factorisée à k, forme développée, choisir la forme", "Racines à partir de la forme canonique, développer la forme factorisée, sommet fractionnaire"]);
const nbCommuns = (lv) => () => { const t = ri(0, 2), m = R.nz(-3, 3), p = ri(-4, 4); let B, C;
if (t === 2) { const x1 = ri(-4, 3), x2 = x1 + ri(1, lv === 1 ? 4 : 6); B = -(x1 + x2); C = x1 * x2; } else if (t === 1) { const h = R.nz(-4, 4); B = -2 * h; C = h * h; } else { const h = R.nz(-3, 3); B = -2 * h; C = h * h + ri(1, 5); }
const b = m + B, c = p + C, D = B * B - 4 * C; if (b === 0 || c === 0) return null;
const F = "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + sg(c), G = (m === 1 ? "" : m === -1 ? "-" : m) + "x" + (p ? sg(p) : "");
return choose("Combien de points communs ont la parabole d'équation " + M("y = " + F) + " et la droite d'équation " + M("y = " + G) + " ?", [["aucun", t === 0, "Calcule le discriminant de l'équation obtenue en égalant les deux expressions."], ["un seul", t === 1, "Le discriminant n'est pas nul."], ["deux", t === 2, "Le signe du discriminant décide."]],
"On résout " + M(F + " = " + G) + ", soit " + M("x^2" + (B ? (B < 0 ? " - " : " + ") + (Math.abs(B) === 1 ? "" : Math.abs(B)) + "x" : "") + (C ? sg(C) : "") + " = 0") + " : " + M("\\Delta = " + D) + (D > 0 ? " > 0, deux points communs." : D === 0 ? ", un seul point commun (la droite est tangente)." : " < 0, aucun point commun."), "nb-communs",
[GR("Discriminant de l'équation " + M(F + " = " + G) + " ?", D, M("\\Delta = " + D) + ".")]); };
own("inter", { 1: [old("inter", 1, ["deux-droites-graphe", "point"]), old("inter", 1, ["x2-droite"]), old("inter", 1, ["horizontale"]), old("inter", 1, ["deux-droites"]), nbCommuns(1)],
2: [old("inter", 2, ["general"]), old("inter", 2, ["point-droite"]), old("inter", 2, ["delta"]), nbCommuns(2), old("inter", 3, ["coef-a"]), old("inter", 3, ["distance"])],
3: [old("inter", 3, ["coef-a"]), old("inter", 3, ["tangente-h"]), old("inter", 3, ["distance"]), old("inter", 2, ["general"]), old("inter", 2, ["point-droite"])] },
[["Lire graphiquement des points d'intersection", ["deux-droites-graphe", "point"]], ["Résoudre f(x) = g(x) par le calcul", ["deux-droites", "x2-droite", "horizontale", "general", "point-droite"]], ["Nombre de points communs, tangence, paramètre", ["delta", "nb-communs", "coef-a", "tangente-h"]], ["Écart vertical entre deux courbes (optimisation)", ["distance"]]],
["Point d'intersection lu, parabole et droite, droite horizontale, nombre de points communs", "Parabole et droite (calcul), point commun connu, discriminant, paramètre", "Paramètre, tangente horizontale, écart maximal entre deux courbes"]);
own("ineq2", { 1: [old("ineq2", 1, ["diff-carres"]), old("ineq2", 1, ["produit"]), old("ineq2", 1, ["carre-borne"]), old("ineq2", 2, ["coef-a"])],
2: [old("ineq2", 2, ["carre-parfait"]), old("ineq2", 2, ["delta-negatif"]), old("ineq2", 2, ["coef-a"]), old("ineq2", 2, ["erreur"]), old("ineq2", 3, ["f-g"])],
3: [old("ineq2", 3, ["f-g"]), old("ineq2", 3, ["rectangle"]), old("ineq2", 3, ["compte-entiers"]), old("ineq2", 2, ["delta-negatif"]), old("ineq2", 2, ["carre-parfait"])] },
[["Signe d'un produit, d'une différence de carrés", ["produit", "diff-carres"]], ["Inéquations x² ≤ k, carré parfait", ["carre-borne", "carre-parfait"]], ["ax² + bx + c ≥ 0 : racines puis signe de a", ["coef-a", "delta-negatif", "erreur"]], ["Problèmes (comparer deux courbes, aire, entiers)", ["f-g", "rectangle", "compte-entiers"]]],
["Signe d'un produit factorisé, x² − 9 < 0, x² ≥ k, trinôme de coefficient a ≠ 1", "Carré parfait, discriminant négatif, signe de a, erreur, comparer deux courbes", "Comparer deux courbes, aire d'un rectangle, nombre d'entiers solutions"]);
own("trinfact", { 1: [old("trinfact", 1, ["zeros"]), old("trinfact", 1, ["double"]), old("trinfact", 1, ["unitaire"]), old("trinfact", 2, ["reconstruire"]), old("trinfact", 2, ["coef-a"])],
2: [old("trinfact", 2, ["zero-fraction"]), old("trinfact", 2, ["reconstruire"]), old("trinfact", 2, ["coef-a"]), old("trinfact", 3, ["discriminant"])],
3: [old("trinfact", 3, ["deux-fractions"]), old("trinfact", 3, ["double-coef"]), old("trinfact", 3, ["discriminant"]), old("trinfact", 2, ["reconstruire"])] },
[["Factoriser à partir des racines (a = 1)", ["zeros", "unitaire", "double"]], ["Coefficient a ≠ 1, racines fractionnaires", ["coef-a", "zero-fraction", "deux-fractions", "double-coef"]], ["Trinôme qui s'annule en deux réels donnés", ["reconstruire"]], ["Factoriser avec le discriminant", ["discriminant"]]],
["a(x − x₁)(x − x₂) avec a = 1, racine double, trinôme de racines données, a ≠ 1", "Racine fractionnaire, trinôme de racines données, a ≠ 1, discriminant", "Deux racines fractionnaires, racine double avec a ≠ 1, discriminant"]);
own("optim", { 1: [gen("optim", 1, "sommet-x"), old("f2", 1, ["sommet-canon"]), old("optim", 2, ["cout"]), old("optim", 2, ["recette"]), old("optim", 3, ["rect"])],
2: [old("optim", 2, ["jet", "vertical"]), old("optim", 2, ["benefice"]), old("optim", 2, ["cout"]), old("optim", 2, ["recette"]), old("optim", 3, ["nombres"]), old("f2", 3, ["sommet-frac"])],
3: [old("optim", 3, ["rect"]), old("optim", 3, ["verger"]), old("optim", 3, ["nombres"]), old("optim", 3, ["prix"]), old("optim", 2, ["benefice"]), old("f2", 3, ["sommet-frac"])] },
[["Extremum d'un trinôme (abscisse du sommet)", ["sommet-x", "sommet-canon", "sommet-frac"]], ["Problèmes concrets : hauteur, coût, recette, bénéfice", ["jet", "vertical", "benefice", "cout", "recette"]], ["Modéliser puis optimiser (aire, produit, prix)", ["rect", "verger", "nombres", "prix"]]],
["Abscisse du sommet, coût minimal, recette maximale, enclos", "Hauteur maximale, bénéfice, coût, recette, produit minimal", "Enclos, rendement d'une serre, produit minimal, prix optimal"]);


own("suitedef", { 1: [old("suitedef", 1, ["explicite"]), old("suitedef", 1, ["recurrence"]), old("suitedef", 1, ["puissance", "explicite-quotient"]), old("suitedef", 2, ["difference"]), old("suitedef", 2, ["motif"])],
2: [old("suitedef", 2, ["asso", "cerfs", "mediatheque"]), old("suitedef", 2, ["difference"]), old("suitedef", 2, ["motif"]), old("suitedef", 2, ["recurrence-n"]), old("suitedef", 3, ["conjecture-limite"])],
3: [old("suitedef", 3, ["algo-seuil"]), old("suitedef", 3, ["sens-variation"]), old("suitedef", 3, ["conjecture-limite"]), old("suitedef", 3, ["point-fixe"]), old("suitedef", 2, ["asso", "cerfs", "mediatheque"])] },
[["Calculer des termes (explicite, récurrence)", ["puissance", "explicite-quotient", "explicite", "recurrence", "recurrence-n"]], ["Modéliser : motif, situation concrète", ["motif", "asso", "cerfs", "mediatheque"]], ["Sens de variation (signe de u(n + 1) − u(n))", ["difference", "sens-variation"]], ["Algorithme de seuil, limite conjecturée", ["algo-seuil", "conjecture-limite", "point-fixe"]]],
["Terme d'une suite explicite ou récurrente, motif, signe de u(n + 1) − u(n)", "Modéliser une situation, motif, sens de variation, terme de rang n, limite conjecturée", "Seuil par un algorithme, sens de variation, limite conjecturée, point fixe"]);
own("suitearith", { 1: [old("suitearith", 1, ["u1-r", "u0-r"]), old("suitearith", 1, ["deux-termes"]), old("suitearith", 1, ["graphique"]), old("suitearith", 2, ["plante", "club", "livret"])],
2: [old("suitearith", 2, ["rang"]), old("suitearith", 2, ["plante", "club", "livret"]), old("suitearith", 2, ["u0-deux-termes"]), old("suitearith", 2, ["formule-u1", "formule-u0"])],
3: [old("suitearith", 3, ["forfaits", "forfait"]), old("suitearith", 3, ["systeme"]), old("suitearith", 3, ["stock", "citerne"]), old("suitearith", 2, ["rang"])] },
[["Terme général u(n) = u(0) + nr", ["u1-r", "u0-r", "formule-u1", "formule-u0", "rang"]], ["Retrouver la raison, le premier terme", ["deux-termes", "u0-deux-termes", "systeme", "graphique"]], ["Modéliser une croissance linéaire", ["plante", "club", "livret", "forfaits", "forfait", "stock", "citerne"]]],
["Terme de rang n, raison par deux termes, lecture graphique, modèle linéaire", "Rang d'un terme, modèle linéaire, premier terme et raison, formule explicite", "Comparer deux forfaits, deux termes donnés, stock qui baisse, rang"]);
own("suitegeo", { 1: [old("suitegeo", 1, ["u1-q", "u0-q"]), old("suitegeo", 1, ["taux-raison"]), old("suitegeo", 1, ["retour-u0"]), old("suitegeo", 2, ["capital"])],
2: [old("suitegeo", 2, ["formule-geo"]), old("suitegeo", 2, ["q-deux-termes"]), old("suitegeo", 2, ["medicament", "radio"]), old("suitegeo", 2, ["capital", "decote"])],
3: [old("suitegeo", 3, ["u0-q-positive"]), old("suitegeo", 3, ["placements"]), old("suitegeo", 3, ["commune", "glacier", "lac"]), old("suitegeo", 2, ["q-deux-termes"]), old("suitegeo", 2, ["formule-geo"])] },
[["Terme général u(n) = u(0) × qⁿ", ["u1-q", "u0-q", "retour-u0", "formule-geo"]], ["Raison : taux d'évolution, deux termes", ["taux-raison", "q-deux-termes", "u0-q-positive"]], ["Modéliser une croissance ou décroissance à taux constant", ["medicament", "radio", "capital", "decote", "commune", "placements", "glacier", "lac"]]],
["Terme de rang n, raison à partir d'un taux, retrouver u(0), capital", "Formule explicite, raison par deux termes, médicament, décote", "Raison positive par deux termes, comparer deux placements, évolution d'une population"]);
own("suitesomme", { 1: [old("suitesomme", 1, ["somme-arith"]), old("suitesomme", 1, ["gauss"]), old("suitesomme", 1, ["somme-puissances"]), old("suitesomme", 2, ["pairs", "impairs"])],
2: [old("suitesomme", 2, ["impairs", "pairs"]), old("suitesomme", 2, ["somme-partielle"]), old("suitesomme", 2, ["message", "chaine"]), old("suitesomme", 2, ["amphi", "canettes"]), old("suitesomme", 3, ["gauss-inverse"])],
3: [old("suitesomme", 3, ["echiquier"]), old("suitesomme", 3, ["gauss-inverse"]), old("suitesomme", 3, ["versements"]), old("suitesomme", 2, ["amphi", "canettes"])] },
[["Somme 1 + 2 + … + n", ["gauss", "gauss-inverse"]], ["Somme de termes consécutifs d'une suite arithmétique", ["somme-arith", "pairs", "impairs", "somme-partielle", "amphi", "canettes"]], ["Somme de termes d'une suite géométrique (1 + q + … + qⁿ)", ["somme-puissances", "message", "chaine", "echiquier", "versements"]]],
["1 + 2 + … + n, somme de termes arithmétiques, 1 + 2 + 4 + … + 2ⁿ", "Nombres pairs ou impairs, somme partielle, chaîne de messages, amphithéâtre", "Échiquier, retrouver n, versements"]);


own("tauxvar", { 1: [old("tauxvar", 1, ["graphique"]), old("tauxvar", 1, ["polynome"]), old("tauxvar", 1, ["vidange", "culture", "balle"]), old("tauxvar", 3, ["petit-intervalle"])],
2: [old("tauxvar", 2, ["inverse"]), old("tauxvar", 2, ["inconnue"]), old("tauxvar", 2, ["chute-luge", "chute-skieur", "chute-bille"]), old("tauxvar", 3, ["quotient-h"])],
3: [old("tauxvar", 3, ["quotient-h"]), old("tauxvar", 3, ["petit-intervalle"]), old("tauxvar", 3, ["cout"]), old("tauxvar", 2, ["inverse"])] },
[["Taux de variation, pente d'une sécante", ["polynome", "graphique", "inverse", "inconnue"]], ["Vitesse moyenne, taux en contexte (coût)", ["vidange", "culture", "balle", "chute-luge", "chute-skieur", "chute-bille", "cout"]], ["Taux sur un petit intervalle (vers le nombre dérivé)", ["petit-intervalle", "quotient-h"]]],
["Pente d'une sécante lue ou calculée, vitesse moyenne, petit intervalle", "Taux de la fonction inverse, inconnue, vitesse moyenne d'une chute, taux en fonction de h", "Taux en fonction de h, petit intervalle, coût moyen d'une unité supplémentaire"]);
own("nbderive", { 1: [old("nbderive", 1, ["tangente-lue"]), old("nbderive", 1, ["definition-x2"]), old("nbderive", 1, ["eq-tangente-val", "eq-tangente-der"]), old("nbderive", 2, ["pente-parabole"])],
2: [old("nbderive", 2, ["definition-inverse"]), old("nbderive", 2, ["definition-x2b"]), old("nbderive", 2, ["pente-parabole"]), old("nbderive", 2, ["derivee-nulle"]), old("nbderive", 3, ["vitesse-instantanee"])],
3: [old("nbderive", 3, ["vitesse-instantanee"]), old("nbderive", 3, ["definition-cube"]), old("nbderive", 3, ["definition-racine"]), old("nbderive", 2, ["derivee-nulle"]), old("nbderive", 2, ["definition-inverse"]), old("nbderive", 2, ["definition-x2b"]), old("nbderive", 2, ["pente-parabole"])] },
[["Lire un nombre dérivé (pente de la tangente)", ["tangente-lue", "eq-tangente-der", "eq-tangente-val", "derivee-nulle"]], ["Nombre dérivé comme limite du taux de variation", ["definition-x2", "definition-inverse", "definition-x2b", "definition-cube", "definition-racine"]], ["Interpréter : vitesse instantanée, pente", ["pente-parabole", "vitesse-instantanee"]]],
["Nombre dérivé lu sur la tangente, par le taux de variation de x², tangente", "Taux de la fonction inverse, de ax², tangente horizontale, vitesse instantanée", "Vitesse instantanée, nombre dérivé de x³ et de √x par le taux de variation"]);
const invVal = () => { const k = pk([2, 3, 4, 5, 6, 8]), a = pk([-3, -2, 2, 3, 4]); const v = -k / (a * a);
return VF("Soit " + M("f(x) = \\frac{" + k + "}{x}") + " sur " + M(a > 0 ? "]0 \\,;\\, +\\infty[" : "]-\\infty \\,;\\, 0[") + ". Calcule " + M("f'(" + a + ")") + " (fraction acceptée).", v, M("f'(x) = -\\frac{" + k + "}{x^2}") + ", donc " + M("f'(" + a + ") = -\\frac{" + k + "}{" + a * a + "}") + ".", "inverse-valeur",
[GR("Dérivée de 1/x en x = " + a + " ?", -1 / (a * a), M("-\\frac{1}{" + a * a + "}") + ".")], [TR(k / (a * a), "La dérivée de 1/x est −1/x² : n'oublie pas le signe −."), TR(-k / a, "On divise par x², pas par x.")]); };
const racVal = () => { const k = pk([2, 3, 4, 5, 6, 8, 10]), a = pk([4, 9, 16, 25, 36]), s = Math.sqrt(a), v = k / (2 * s);
return VF("Soit " + M("f(x) = " + k + "\\sqrt{x}") + " sur " + M("]0 \\,;\\, +\\infty[") + ". Calcule " + M("f'(" + a + ")") + " (fraction acceptée).", v, M("f'(x) = " + k + " \\times \\frac{1}{2\\sqrt{x}}") + ", donc " + M("f'(" + a + ") = \\frac{" + k + "}{2 \\times " + s + "}") + ".", "racine-valeur",
[GR("Que vaut √" + a + " ?", s, M("\\sqrt{" + a + "} = " + s) + ".")], [TR(k * s / 2, "La dérivée de √x est 1/(2√x)."), TR(k / s, "N'oublie pas le facteur 2 du dénominateur.")]); };
const xnNeg = () => { const n = pk([2, 3]), k = pk([1, 2, 3, 4, 6]), a = pk([-2, -1, 2]), v = -n * k / Math.pow(a, n + 1);
return VF("Soit " + M("f(x) = \\frac{" + k + "}{x^{" + n + "}}") + ", c'est-à-dire " + M("f(x) = " + (k === 1 ? "" : k) + "x^{-" + n + "}") + ". Calcule " + M("f'(" + a + ")") + " (fraction acceptée).", v, M("f'(x) = " + (k === 1 ? "" : k + " \\times ") + "(-" + n + ")x^{-" + (n + 1) + "} = -\\frac{" + n * k + "}{x^{" + (n + 1) + "}}") + ", donc " + M("f'(" + a + ") = -\\frac{" + n * k + "}{" + NP(a) + "^{" + (n + 1) + "}}") + ".", "xn-negatif",
[GR("Exposant de x dans f'(x) ?", -(n + 1), M("-" + n + " - 1 = -" + (n + 1)) + ".")], [TR(-n * k / Math.pow(a, n - 1), "x⁻ⁿ se dérive en −n x⁻ⁿ⁻¹ : l'exposant diminue de 1."), TR(n * k / Math.pow(a, n + 1), "Attention au signe : (x⁻ⁿ)' = −n x⁻ⁿ⁻¹.")]); };
own("derivref", { 1: [old("derivref", 1, ["multiple"]), old("derivref", 1, ["puissance"]), old("derivref", 1, ["valeur-puissance"]), invVal, old("derivref", 2, ["racine"])],
2: [old("derivref", 2, ["inverse-puissance"]), old("derivref", 2, ["racine"]), xnNeg, racVal, old("derivref", 3, ["coefficient"])],
3: [old("derivref", 3, ["coefficient"]), xnNeg, racVal, old("derivref", 2, ["inverse-puissance"]), invVal] },
[["Dérivée de xⁿ (n entier relatif), multiples", ["multiple", "puissance", "xn-negatif"]], ["Dérivées de 1/x et de √x", ["inverse-puissance", "racine"]], ["Nombre dérivé en un point avec les formules", ["valeur-puissance", "inverse-valeur", "racine-valeur", "coefficient"]]],
["Dérivée de kxⁿ, f'(a) pour une puissance, f'(a) pour k/x, dérivée de √x", "Dérivée de 1/xⁿ, de √x, f'(a) pour k√x, coefficient", "Coefficient, f'(a) pour k/xⁿ et k√x, 1/xⁿ"]);
own("derivregles", { 1: [old("derivregles", 1, ["degre3"]), old("derivregles", 1, ["degre2"]), old("derivregles", 1, ["valeur-poly"]), old("derivregles", 2, ["puissance-inverse"])],
2: [old("derivregles", 2, ["puissance-inverse"]), old("derivregles", 2, ["developper"]), old("derivregles", 2, ["simplifier-1", "simplifier-2"]), old("derivregles", 3, ["pente-donnee"])],
3: [old("derivregles", 3, ["parametre"]), old("derivregles", 3, ["vitesse-max"]), old("derivregles", 3, ["pente-donnee"]), old("derivregles", 2, ["simplifier-1", "simplifier-2"])] },
[["Dériver un polynôme", ["degre3", "degre2", "developper"]], ["Nombre dérivé, tangente de pente donnée, paramètre", ["valeur-poly", "pente-donnee", "parametre"]], ["Sommes avec 1/x et √x ; simplifier d'abord", ["puissance-inverse", "simplifier-1", "simplifier-2"]], ["Interpréter (vitesse maximale)", ["vitesse-max"]]],
["Dérivée d'un polynôme de degré 2 ou 3, f'(a), somme avec 1/x", "Somme avec 1/x et √x, développer puis dériver, simplifier, pente donnée", "Paramètre, vitesse maximale, point où la pente est donnée, simplifier"]);
own("derivprodquot", { 1: [old("derivprodquot", 1, ["produit-affines"]), old("derivprodquot", 1, ["inverse-affine"]), old("derivprodquot", 1, ["produit-valeur"]), old("derivprodquot", 2, ["quotient-affines"])],
2: [old("derivprodquot", 2, ["quotient-affines"]), old("derivprodquot", 2, ["produit-racine"]), old("derivprodquot", 2, ["quotient-valeur"]), old("derivprodquot", 3, ["quotient-degre2"])],
3: [old("derivprodquot", 3, ["tangentes-horizontales"]), old("derivprodquot", 3, ["quotient-degre2"]), old("derivprodquot", 3, ["medicament-t", "medicament-C"]), old("derivprodquot", 2, ["produit-racine"])] },
[["Dérivée d'un produit", ["produit-affines", "produit-racine"]], ["Dérivée de 1/v et d'un quotient", ["inverse-affine", "quotient-affines", "quotient-degre2"]], ["Nombre dérivé en un point ; exploiter la dérivée", ["produit-valeur", "quotient-valeur", "tangentes-horizontales", "medicament-t", "medicament-C"]]],
["(ax + b)(cx + d), 1/(ax + b), f'(a) d'un produit, quotient de deux fonctions affines", "Quotient, produit avec √x, f'(a) d'un quotient, quotient de degré 2", "Tangentes horizontales, quotient de degré 2, concentration d'un médicament, produit avec √x"]);
own("tangente", { 1: [old("tangente", 1, ["donnees"]), old("tangente", 1, ["parabole"]), old("tangente", 1, ["ordonnee-origine"]), old("tangente", 2, ["approx-racine"])],
2: [old("tangente", 2, ["cubique"]), old("tangente", 2, ["hyperbole"]), old("tangente", 2, ["approx-racine"]), old("tangente", 3, ["point-pente"])],
3: [old("tangente", 3, ["tangentes-origine"]), old("tangente", 3, ["point-pente"]), old("tangente", 3, ["newton"]), old("tangente", 2, ["hyperbole"]), old("tangente", 2, ["approx-racine"]), old("tangente", 2, ["cubique"])] },
[["Équation de la tangente y = f'(a)(x − a) + f(a)", ["donnees", "parabole", "cubique", "hyperbole"]], ["Exploiter la tangente (ordonnée à l'origine, point de contact)", ["ordonnee-origine", "point-pente", "tangentes-origine"]], ["Approximation affine de f(a + h), méthode de Newton", ["approx-racine", "newton"]]],
["Tangente avec f(a) et f'(a) donnés, tangente à une parabole, ordonnée à l'origine, approximation", "Tangente à une cubique, à l'hyperbole, approximation de f(a + h), point de pente donnée", "Tangentes passant par l'origine, point de pente donnée, méthode de Newton"]);
own("variations", { 1: [old("variations", 1, ["racine-double"]), old("variations", 1, ["signe-derivee"]), old("variations", 1, ["cubique-symetrique"]), old("variations", 2, ["somme-inverse-val"]), old("variations", 2, ["decroissance"])],
2: [old("variations", 2, ["cubique-max"]), old("variations", 2, ["decroissance"]), old("variations", 2, ["somme-inverse-val"]), old("variations", 2, ["somme-inverse-abs"]), old("variations", 1, ["racine-double"])],
3: [old("variations", 3, ["degre4"]), old("variations", 3, ["rationnelle-min"]), old("variations", 3, ["parametre-extremum"]), old("variations", 2, ["decroissance"])] },
[["Signe de la dérivée et sens de variation", ["signe-derivee", "decroissance", "racine-double"]], ["Extremums d'un polynôme", ["cubique-symetrique", "cubique-max", "degre4", "parametre-extremum"]], ["Fonctions avec 1/x : minimum, extremum", ["somme-inverse-val", "somme-inverse-abs", "rationnelle-min"]]],
["Signe de f', racine double de f', extremums d'une cubique, x + k/x", "Maximum local d'une cubique, intervalle de décroissance, x + k/x", "Degré 4, minimum d'une fonction rationnelle, paramètre pour un extremum"]);
own("optimderiv", { 1: [old("optimderiv", 1, ["produit-y", "produit-P"]), old("optimderiv", 1, ["cout-moyen-CM", "cout-moyen-q"]), old("optimderiv", 1, ["boite-surface-V", "boite-surface-x"])],
2: [old("optimderiv", 2, ["rectangle-parabole-A", "rectangle-parabole-x"]), old("optimderiv", 2, ["usine-q", "usine-B"]), old("optimderiv", 2, ["boite-x", "boite-V"])],
3: [old("optimderiv", 3, ["boite-ouverte-x", "boite-ouverte-S"]), old("optimderiv", 3, ["camion"]), old("optimderiv", 3, ["conserve-h", "conserve-r"]), old("optimderiv", 2, ["rectangle-parabole-A", "rectangle-parabole-x"])] },
[["Optimiser un produit, une aire", ["produit-y", "produit-P", "rectangle-parabole-A", "rectangle-parabole-x"]], ["Coût moyen, bénéfice", ["cout-moyen-CM", "cout-moyen-q", "usine-q", "usine-B", "camion"]], ["Boîtes et volumes", ["boite-surface-V", "boite-surface-x", "boite-x", "boite-V", "boite-ouverte-x", "boite-ouverte-S", "conserve-h", "conserve-r"]]],
["Produit maximal, coût moyen minimal, boîte de surface donnée", "Rectangle sous une parabole, bénéfice d'une usine, boîte de volume maximal", "Boîte ouverte, vitesse économique d'un camion, boîte de conserve"]);
own("posrelc", { 1: [old("posrelc", 1, ["intersection"]), old("posrelc", 1, ["affine-diff"]), old("posrelc", 1, ["contact"]), old("posrelc", 2, ["parabole-droite"]), old("inter", 1, ["x2-droite"])],
2: [old("posrelc", 2, ["exp-droite"]), old("posrelc", 2, ["parabole-droite"]), old("posrelc", 2, ["deux-paraboles"]), old("posrelc", 1, ["intersection"]), old("posrelc", 3, ["parametre-m"])],
3: [old("posrelc", 3, ["tangente-recoupe"]), old("posrelc", 3, ["cubique-signe"]), old("posrelc", 3, ["parametre-m"]), old("posrelc", 2, ["deux-paraboles"])] },
[["Signe de f − g pour deux droites", ["affine-diff"]], ["Position d'une parabole et d'une droite, de deux paraboles", ["parabole-droite", "deux-paraboles"]], ["Points d'intersection, point de contact", ["intersection", "contact", "tangente-recoupe", "x2-droite"]], ["Étudier une différence par la dérivée ; paramètre", ["exp-droite", "cubique-signe", "parametre-m"]]],
["Points d'intersection, signe de f − g, contact, parabole et droite, exponentielle et tangente", "Exponentielle au-dessus de sa tangente, parabole et droite, deux paraboles", "Tangente qui recoupe la courbe, signe d'une cubique, paramètre"]);


const expKt = () => { const k = pk([0.2, 0.5, 0.8, 1.5, 2]), neg = pk([true, false]), K = (neg ? "-" : "") + N(k) + "t", c = pk([1, 2, 3, 5]);
return choose("On considère la fonction " + M("f") + " définie sur " + M("\\mathbb{R}") + " par " + M("f(t) = " + (c === 1 ? "" : c) + "\\mathrm{e}^{" + K + "}") + ". Quelle affirmation est vraie ?",
sh([["La fonction " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = " + c) + ".", true], ["La fonction " + M("f") + " est " + (neg ? "croissante" : "décroissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = " + c) + ".", false, "Regarde le signe de " + M("f'(t) = " + (neg ? "-" : "") + D0(k * c).replace(",", "{,}") + " e^{" + (neg ? "-" : "") + D0(k).replace(",", "{,}") + "t}") + "."], ["La fonction " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = 0") + ".", false, "e⁰ = 1."], ["La courbe de " + M("f") + " coupe l'axe des abscisses.", false, "Une exponentielle est toujours strictement positive."]]),
M("f'(t) = " + (neg ? "-" : "") + N(r6(k * c)) + "\\mathrm{e}^{" + K + "}") + " est " + (neg ? "négative" : "positive") + " (l'exponentielle est strictement positive) : " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " ; " + M("f(0) = " + c + " \\times \\mathrm{e}^0 = " + c) + ".", "exp-kt",
[GR("Valeur de f(0) ?", c, M("\\mathrm{e}^0 = 1") + ", donc " + M("f(0) = " + c) + ".")]); };
const D0 = (v) => String(r6(v)).replace(".", ",");
const modVal = () => { const t = pk([["Une population de bactéries", "N", pk([500, 800, 1200]), pk([0.1, 0.2, 0.3]), "h", "heures", "bactéries"], ["La masse d'un échantillon radioactif", "m", pk([200, 400, 50]), -pk([0.05, 0.1, 0.2]), "ans", "ans", "grammes"], ["L'écart de température entre un café et la pièce", "T", pk([60, 70, 80]), -pk([0.1, 0.15, 0.2]), "min", "minutes", "degrés"]]),
[lab, X, x0, k, u, uu, unit] = t, tt = pk([2, 3, 5, 8]), v = x0 * Math.exp(k * tt);
return VR(lab + " est modélisée par " + M(X + "(t) = " + x0 + "\\,\\mathrm{e}^{" + N(k) + "t}") + ", " + M("t") + " en " + uu + ". Calcule " + M(X + "(" + tt + ")") + " (en " + unit + ", arrondi à l'unité).", v, 1, M(X + "(" + tt + ") = " + x0 + "\\,\\mathrm{e}^{" + N(r6(k * tt)) + "} \\approx " + N(Math.round(v))) + ".", "modele-valeur",
[GR("Exposant k × t ?", r6(k * tt), M(N(k) + " \\times " + tt + " = " + N(r6(k * tt))) + ".")], [TR(Math.round(x0 * (1 + k * tt)), "On calcule \\(e^{kt}\\) à la calculatrice, pas 1 + kt."), TR(Math.round(x0 * Math.exp(k) * tt), "L'exposant est k × t.")]); };
own("expfn", { 1: [old("expfn", 1, ["puissance"]), old("expfn", 1, ["equation"]), old("expfn", 1, ["produit", "quotient"]), expKt],
2: [old("expfn", 2, ["simplifier"]), old("expfn", 2, ["inequation"]), old("expfn", 2, ["puissance-x"]), old("expfn", 2, ["equation-2"]), old("expfn", 3, ["signe-produit"])],
3: [old("expfn", 3, ["signe-produit"]), old("expfn", 3, ["equation-carre"]), old("expfn", 3, ["refroidissement"]), old("expfn", 2, ["inequation"]), old("expfn", 2, ["simplifier"])] },
[["Propriétés algébriques : produit, quotient, puissance", ["puissance", "produit", "quotient", "simplifier", "puissance-x"]], ["Équations et inéquations (e^a = e^b)", ["equation", "inequation", "equation-2", "equation-carre"]], ["Signe, sens de variation, modèles", ["signe-produit", "refroidissement", "exp-kt"]]],
["eᵃ × eᵇ, (eᵃ)ⁿ, quotient, e^(ax + b) = e^c, sens de variation de e^(kt)", "Simplifier, inéquation, (eˣ)ⁿ, équation, signe d'un produit", "Signe d'un produit, équation en e^(2x), refroidissement, inéquation"]);
own("expderiv", { 1: [old("expderiv", 1, ["somme"]), old("expderiv", 1, ["valeur-0"]), old("expderiv", 1, ["eax"]), modVal, old("expderiv", 2, ["tangente-0"])],
2: [old("expderiv", 2, ["minimum"]), old("expderiv", 2, ["produit"]), old("expderiv", 2, ["tangente-0"]), old("expderiv", 3, ["decroissance-radioactif", "decroissance-cafe"]), modVal],
3: [old("expderiv", 3, ["extremums-trinome"]), old("expderiv", 3, ["maximum-x", "maximum-valeur"]), old("expderiv", 3, ["decroissance-medicament"]), old("expderiv", 3, ["decroissance-radioactif", "decroissance-cafe"]), old("expderiv", 2, ["produit"])] },
[["Dériver e^(ax + b), une somme, un produit", ["somme", "eax", "valeur-0", "produit"]], ["Tangente, extremum", ["tangente-0", "minimum", "maximum-x", "maximum-valeur", "extremums-trinome"]], ["Modéliser une croissance ou décroissance exponentielle", ["modele-valeur", "decroissance-medicament", "decroissance-radioactif", "decroissance-cafe"]]],
["Dérivée de e^(ax) et d'une somme, f'(0), valeur d'un modèle exponentiel, tangente en 0", "Minimum, dérivée d'un produit, tangente en 0, décroissance exponentielle, modèle", "Extremums de (x² + bx + c)eˣ, maximum, médicament, décroissance radioactive"]);


own("trigrad", { 1: [old("trigrad", 1, ["rad-deg", "deg-rad"]), old("trigrad", 1, ["point"]), old("trigrad", 1, ["valeur-sin", "valeur-cos"]), old("trigrad", 2, ["associe-cos", "associe-sin"])],
2: [old("trigrad", 2, ["associe-sin", "associe-cos"]), old("trigrad", 2, ["pythagore-sin", "pythagore-cos"]), old("trigrad", 2, ["mesure-principale"]), old("trigrad", 3, ["lecture-cos", "lecture-sin"])],
3: [old("trigrad", 3, ["associe-quadrant"]), old("trigrad", 3, ["lecture-cos", "lecture-sin"]), old("trigrad", 3, ["somme"]), old("trigrad", 2, ["mesure-principale"]), old("trigrad", 2, ["pythagore-sin", "pythagore-cos"])] },
[["Radians, placer un point sur le cercle trigonométrique", ["rad-deg", "deg-rad", "point", "mesure-principale"]], ["Valeurs remarquables de cos et sin", ["valeur-sin", "valeur-cos", "lecture-cos", "lecture-sin", "somme"]], ["Angles associés ; cos² + sin² = 1", ["associe-sin", "associe-cos", "associe-quadrant", "pythagore-sin", "pythagore-cos"]]],
["Degrés ↔ radians, placer un point, valeurs remarquables, angle associé", "Angles associés, cos² + sin² = 1, mesure principale, lecture sur le cercle", "Angle associé dans un autre quart, lecture sur le cercle, somme de valeurs remarquables"]);


own("pscal", { 1: [old("pscal", 1, ["coordonnees"]), old("pscal", 1, ["orthogonal"]), old("pscal", 1, ["norme-angle"]), old("pscal", 2, ["projection"])],
2: [old("pscal", 2, ["projection"]), old("pscal", 2, ["cosinus"]), old("pscal", 2, ["polarisation"]), old("pscal", 2, ["al-kashi"]), old("pscal", 1, ["orthogonal"])],
3: [old("pscal", 3, ["norme-somme"]), old("pscal", 3, ["developper"]), old("pscal", 3, ["projete"]), old("pscal", 2, ["al-kashi"]), old("pscal", 2, ["cosinus"])] },
[["Produit scalaire : coordonnées, normes et angle", ["coordonnees", "norme-angle", "cosinus"]], ["Projection orthogonale", ["projection", "projete"]], ["Orthogonalité", ["orthogonal"]], ["Normes : ‖u + v‖², Al-Kashi, développer", ["polarisation", "al-kashi", "norme-somme", "developper"]]],
["Produit scalaire en coordonnées, orthogonalité, avec normes et angle, par projection", "Projection, angle par le cosinus, polarisation, Al-Kashi, orthogonalité", "‖u + v‖², développer, projeté orthogonal, Al-Kashi, angle"]);
own("droitenorm", { 1: [old("droitenorm", 1, ["normal-c", "normal-m"]), old("droitenorm", 1, ["directeur"]), old("droitenorm", 2, ["mediatrice"]), old("droitenorm", 3, ["projete"])],
2: [old("droitenorm", 2, ["perpendiculaire"]), old("droitenorm", 2, ["tangente-cercle"]), old("droitenorm", 2, ["mediatrice"]), old("droitenorm", 3, ["projete"])],
3: [old("droitenorm", 3, ["projete"]), old("droitenorm", 3, ["projete-directeur"]), old("droitenorm", 3, ["hauteur"]), old("droitenorm", 2, ["tangente-cercle"]), old("droitenorm", 2, ["perpendiculaire"])] },
[["Vecteur normal : équation cartésienne, perpendiculaire", ["normal-c", "normal-m", "directeur", "perpendiculaire"]], ["Médiatrice, hauteur, tangente à un cercle", ["tangente-cercle", "mediatrice", "hauteur"]], ["Projeté orthogonal d'un point sur une droite", ["projete", "projete-directeur"]]],
["Équation par un point et un vecteur normal, vecteur directeur, médiatrice, projeté", "Perpendiculaire, tangente à un cercle, médiatrice, projeté orthogonal", "Projeté orthogonal (vecteur normal ou directeur), hauteur, tangente à un cercle"]);

const bx = (v, x) => (v > 0 ? "(" + x + " - " + v + ")" : "(" + x + " + " + -v + ")");
const cRed = (a, b, k) => bx(a, "x") + "^2 + " + bx(b, "y") + "^2 = " + k;
const ab = () => { const a = R.nz(-6, 6), b = R.nz(-6, 6); return a === b || a === -b ? null : [a, b]; };
const lin2 = (p, v) => (p ? (p < 0 ? " - " : " + ") + (Math.abs(p) === 1 ? "" : Math.abs(p)) + v : "");
const cDev = (a, b, c) => "x^2 + y^2" + lin2(-2 * a, "x") + lin2(-2 * b, "y") + (c ? sg(c) : "") + " = 0";
const cRayon = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(2, 9);
return V("Quel est le rayon du cercle d'équation " + M(cRed(a, b, r * r)) + " ?", r, "L'équation est de la forme " + M("(x - a)^2 + (y - b)^2 = r^2") + " avec " + M("r^2 = " + r * r) + ", donc " + M("r = " + r) + ".", "cercle-rayon",
[GR("Que vaut r² ?", r * r, M("r^2 = " + r * r) + ".")], [TR(r * r, "Le membre de droite est r², pas r : prends la racine carrée.")]); };
const cCentre = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(2, 8);
return VP("Donne les coordonnées du centre du cercle d'équation " + M(cRed(a, b, r * r)) + ". Réponds « x ; y ».", [a, b], M(bx(a, "x") + " = (x - (" + a + "))") + " : le centre est " + M("\\Omega(" + a + " \\,;\\, " + b + ")") + ".", "cercle-centre",
[GR("Abscisse du centre ?", a, M(a) + ".")], [{ spec: { kind: "pair", values: [-a, -b] }, m: "(x − a)² : l'abscisse du centre est a ; avec (x + 3)², a = −3." }]); };
const cEq = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(2, 9);
return V("Le cercle de centre " + M("\\Omega(" + a + " \\,;\\, " + b + ")") + " et de rayon " + M(r) + " a pour équation " + M(bx(a, "x") + "^2 + " + bx(b, "y") + "^2 = k") + ". Que vaut " + M("k") + " ?", r * r, "Un point " + M("M(x \\,;\\, y)") + " est sur le cercle si " + M("\\Omega M^2 = r^2") + " : " + M("k = " + r + "^2 = " + r * r) + ".", "cercle-eq",
[GR("Rayon au carré ?", r * r, M(r * r) + ".")], [TR(r, "L'équation fait intervenir r², pas r."), TR(2 * r, "r² = r × r, pas 2r.")]); };
const cPasse = (lv) => () => { const p = ab(); if (!p) return null; const [a, b] = p, dx = R.nz(-6, 6), dy = R.nz(-6, 6), k = dx * dx + dy * dy, mx = a + dx, my = b + dy;
return V("Le cercle de centre " + M("\\Omega(" + a + " \\,;\\, " + b + ")") + " passe par " + M("A(" + mx + " \\,;\\, " + my + ")") + ". Son équation est " + M(bx(a, "x") + "^2 + " + bx(b, "y") + "^2 = k") + ". Que vaut " + M("k") + " ?", k, M("k = \\Omega A^2 = (" + mx + " - " + NP(a) + ")^2 + (" + my + " - " + NP(b) + ")^2 = " + dx * dx + " + " + dy * dy + " = " + k) + ".", "cercle-passe",
[GR(M("x_A - x_Ω") + " ?", dx, M(dx) + "."), GR(M("y_A - y_Ω") + " ?", dy, M(dy) + "."), GR("k = ΩA² ?", k, M(k) + ".")], [TR(Math.abs(dx) + Math.abs(dy), "On additionne les CARRÉS des écarts."), TR(Math.sqrt(k), "k est le carré du rayon.")]); };
const cDevR = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(2, 7), c = a * a + b * b - r * r; if (!c) return null;
return V("Montre que l'équation " + M(cDev(a, b, c)) + " est celle d'un cercle, puis donne son rayon.", r, "On complète les carrés : " + M("(x " + (a > 0 ? "- " + a : "+ " + -a) + ")^2 - " + a * a + " + (y " + (b > 0 ? "- " + b : "+ " + -b) + ")^2 - " + b * b + sg(c) + " = 0") + ", soit " + M(cRed(a, b, r * r)) + " : rayon " + M(r) + ".", "cercle-dev",
[GR("Abscisse du centre (moitié du coefficient de x, changé de signe) ?", a, M(a) + "."), GR("Ordonnée du centre ?", b, M(b) + "."), GR("r² = a² + b² − c ?", r * r, M(a * a + " + " + b * b + " - " + NP(c) + " = " + r * r) + ".")], [TR(r * r, "On demande le rayon, pas son carré.")]); };
const cDevC = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(2, 7), c = a * a + b * b - r * r; if (!c) return null;
return VP("L'équation " + M(cDev(a, b, c)) + " est celle d'un cercle. Donne les coordonnées de son centre. Réponds « x ; y ».", [a, b], M("x^2" + lin2(-2 * a, "x") + " = (x " + (a > 0 ? "- " + a : "+ " + -a) + ")^2 - " + a * a) + " et de même pour " + M("y") + " : centre " + M("\\Omega(" + a + " \\,;\\, " + b + ")") + ".", "cercle-dev-centre",
[GR("Abscisse du centre ?", a, M(a) + ".")], [{ spec: { kind: "pair", values: [-2 * a, -2 * b] }, m: "Le coefficient de x vaut −2a : divise par −2." }, { spec: { kind: "pair", values: [-a, -b] }, m: "Attention au signe : x² − 2ax = (x − a)² − a²." }]); };
const cDiam = () => { const x1 = ri(-6, 4), y1 = ri(-6, 4), dx = 2 * R.nz(-4, 4), dy = 2 * R.nz(-4, 4), x2 = x1 + dx, y2 = y1 + dy, k = (dx * dx + dy * dy) / 4, a = x1 + dx / 2, b = y1 + dy / 2; if (!a || !b) return null;
return V("Le cercle de diamètre " + M("[AB]") + ", avec " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ", a pour équation " + M(bx(a, "x") + "^2 + " + bx(b, "y") + "^2 = k") + ". Que vaut " + M("k") + " ?", k, "Le centre est le milieu " + M("\\Omega(" + a + " \\,;\\, " + b + ")") + " de " + M("[AB]") + " et " + M("r^2 = \\left(\\frac{AB}{2}\\right)^2 = \\frac{" + (dx * dx + dy * dy) + "}{4} = " + k) + ".", "cercle-diametre",
[GR("AB² ?", dx * dx + dy * dy, M(dx * dx + " + " + dy * dy + " = " + (dx * dx + dy * dy)) + "."), GR("r² = AB²/4 ?", k, M(k) + ".")], [TR(dx * dx + dy * dy, "AB est le diamètre : le rayon est AB/2, donc r² = AB²/4."), TR((dx * dx + dy * dy) / 2, "r² = (AB/2)² = AB²/4.")]); };
const TRIP = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
const cInter = (lv) => () => { const [b0, d, r] = pk(TRIP), a = R.nz(-5, 5), b = pk([b0, -b0]), yk = lv === 3 ? R.nz(-3, 3) : 0, B = b + yk;
const xs = [a - d, a + d];
return VS("Détermine les abscisses des points d'intersection du cercle " + M(cRed(a, B, r * r)) + " et de " + (yk ? "la droite d'équation " + M("y = " + yk) : "l'axe des abscisses") + " (sépare par « ; »).", xs, "On remplace " + M("y") + " par " + M(yk) + " : " + M(bx(a, "x") + "^2 + " + NP(yk - B) + "^2 = " + r * r) + ", soit " + M(bx(a, "x") + "^2 = " + d * d) + " : " + M("x = " + a + " - " + d) + " ou " + M("x = " + a + " + " + d) + ".", lv === 3 ? "cercle-droite" : "cercle-axe",
[GR("Valeur de (x − a)² après avoir remplacé y ?", d * d, M(r * r + " - " + (yk - B) * (yk - B) + " = " + d * d) + ".")]); };
const cNature = () => { const p = ab(); if (!p) return null; const [a, b] = p, t = ri(0, 2), r2 = t === 0 ? ri(4, 30) : t === 1 ? 0 : -ri(1, 9), c = a * a + b * b - r2; if (!c) return null;
return choose("Que représente, dans un repère orthonormé, l'ensemble des points " + M("M(x \\,;\\, y)") + " tels que " + M(cDev(a, b, c)) + " ?", [["un cercle", t === 0, "Complète les carrés : le membre de droite est-il positif ?"], ["un seul point", t === 1, "Le membre de droite après complétion n'est pas nul."], ["l'ensemble vide", t === 2, "Complète les carrés et regarde le signe du membre de droite."]],
"On complète les carrés : " + M(cRed(a, b, r2)) + (t === 0 ? " : cercle de centre " + M("(" + a + " \\,;\\, " + b + ")") + " et de rayon " + M("\\sqrt{" + r2 + "}") + "." : t === 1 ? " : seul le point " + M("(" + a + " \\,;\\, " + b + ")") + " convient." : " : une somme de carrés ne peut pas être négative, aucun point."), "cercle-nature",
[GR("Membre de droite après complétion des carrés ?", r2, M(a * a + " + " + b * b + " - " + NP(c) + " = " + r2) + ".")]); };
const cPos = () => { const p = ab(); if (!p) return null; const [a, b] = p, r = ri(3, 7), dx = R.nz(-6, 6), dy = R.nz(-6, 6), d2 = dx * dx + dy * dy, R2 = r * r; if (Math.abs(d2 - R2) > 12) return null;
return choose("Le point " + M("M(" + (a + dx) + " \\,;\\, " + (b + dy) + ")") + " est-il à l'intérieur, sur ou à l'extérieur du cercle " + M(cRed(a, b, R2)) + " ?", [["à l'intérieur", d2 < R2, "Compare ΩM² et r²."], ["sur le cercle", d2 === R2, "ΩM² n'est pas égal à r²."], ["à l'extérieur", d2 > R2, "Compare ΩM² et r²."]],
M("\\Omega M^2 = " + NP(dx) + "^2 + " + NP(dy) + "^2 = " + d2) + (d2 < R2 ? " < " : d2 === R2 ? " = " : " > ") + M(R2) + " : " + (d2 < R2 ? "à l'intérieur" : d2 === R2 ? "sur le cercle" : "à l'extérieur") + ".", "cercle-position",
[GR("ΩM² ?", d2, M(d2) + ".")]); };
own("cercle", { 1: [cRayon, cCentre, cEq, cPasse(1), cDiam, cPos],
2: [cDevR, cDevC, cPasse(2), cDiam, cPos],
3: [cInter(2), cInter(3), cNature, cDevR, cPos, cDiam] },
[["Lire le centre et le rayon (équation réduite)", ["cercle-rayon", "cercle-centre"]], ["Écrire l'équation d'un cercle (centre, rayon, point, diamètre)", ["cercle-eq", "cercle-passe", "cercle-diametre"]], ["Reconnaître une équation de cercle (compléter les carrés)", ["cercle-dev", "cercle-dev-centre", "cercle-nature"]], ["Utiliser l'équation : position d'un point, intersection avec une droite", ["cercle-position", "cercle-droite", "cercle-axe"]]],
["Rayon et centre lus, équation à partir du centre et du rayon, d'un point, d'un diamètre", "Compléter les carrés (centre, rayon), point du cercle, diamètre, position d'un point", "Intersection avec une droite parallèle à l'axe des abscisses, nature de l'ensemble, compléter les carrés"]);



const BERN = [["Une joueuse marque un tir au but avec la probabilité", "tirs au but", "qu'elle marque les n tirs", "qu'elle ne marque aucun tir", "qu'elle marque au moins une fois", (k) => "qu'elle marque exactement " + k + " fois", [0.6, 0.7, 0.8]],
["Une graine de tomate germe avec la probabilité", "graines semées", "que les n graines germent", "qu'aucune graine ne germe", "qu'au moins une graine germe", (k) => "qu'exactement " + k + " graine" + (k > 1 ? "s" : "") + " germe" + (k > 1 ? "nt" : ""), [0.7, 0.8, 0.9]],
["Une ampoule produite par une usine est défectueuse avec la probabilité", "ampoules prises au hasard", "que les n ampoules soient défectueuses", "qu'aucune ampoule ne soit défectueuse", "qu'au moins une ampoule soit défectueuse", (k) => "qu'exactement " + k + " ampoule" + (k > 1 ? "s soient défectueuses" : " soit défectueuse"), [0.1, 0.2]],
["Un visiteur d'une boutique en ligne fait un achat avec la probabilité", "visiteurs", "que les n visiteurs fassent un achat", "qu'aucun visiteur ne fasse d'achat", "qu'au moins un visiteur fasse un achat", (k) => "qu'exactement " + k + " visiteur" + (k > 1 ? "s fassent" : " fasse") + " un achat", [0.2, 0.3, 0.4]]];
const bern = (lv) => () => { const [txt, many, tous, aucun, aumoins, exa, ps] = pk(BERN), p = pk(ps), n = lv === 1 ? 3 : pk([3, 4]), q = r6(1 - p), t = lv === 1 ? pk([0, 1]) : lv === 2 ? pk([1, 2]) : pk([2, 3]);
const ctx = "bernoulli-" + ["tous", "aucun", "au-moins", "exactement"][t], intro = txt + " " + M(N(p)) + ", de façon indépendante. On considère " + n + " " + many + " (arbre à " + n + " niveaux). Quelle est la probabilité ";
if (t === 0) return V(intro + tous.replace(" n ", " " + n + " ") + " ? (valeur exacte)", r6(Math.pow(p, n)), "Un seul chemin de l'arbre : " + M(N(p) + "^{" + n + "} = " + N(r6(Math.pow(p, n)))) + ".", ctx, [GR("Probabilité d'un succès sur une épreuve ?", p, M(N(p)) + ".")], [TR(r6(n * p), "On multiplie les probabilités le long du chemin."), TR(r6(p / n), "Indépendance : produit des probabilités.")]);
if (t === 1) return V(intro + aucun + " ? (valeur exacte)", r6(Math.pow(q, n)), "Un seul chemin : " + M(N(q) + "^{" + n + "} = " + N(r6(Math.pow(q, n)))) + ".", ctx, [GR("Probabilité d'un échec sur une épreuve ?", q, M("1 - " + N(p) + " = " + N(q)) + ".")], [TR(r6(Math.pow(p, n)), "Chaque épreuve doit être un échec, de probabilité 1 − p."), TR(r6(1 - Math.pow(p, n)), "Pense à l'évènement « que des échecs ».")]);
if (t === 2) return V(intro + aumoins + " ? (valeur exacte)", r6(1 - Math.pow(q, n)), "Évènement contraire « aucun succès » : " + M("1 - " + N(q) + "^{" + n + "} = " + N(r6(1 - Math.pow(q, n)))) + ".", ctx, [GR("Probabilité de l'évènement contraire (aucun succès) ?", r6(Math.pow(q, n)), M(N(q) + "^{" + n + "} = " + N(r6(Math.pow(q, n)))) + "."), GR("Probabilité cherchée ?", r6(1 - Math.pow(q, n)), "Contraire.")], [TR(r6(Math.pow(q, n)), "C'est la probabilité de l'évènement contraire."), TR(r6(n * p), "On ne peut pas additionner : passe par le contraire.")]);
const k = n === 3 ? pk([1, 2]) : pk([1, 2, 3]), C = { 3: [1, 3, 3, 1], 4: [1, 4, 6, 4, 1] }[n][k], v = r6(C * Math.pow(p, k) * Math.pow(q, n - k));
return VR(intro + exa(k) + " ? (arrondie au millième)", v, 0.001, "Sur l'arbre, " + C + " chemins comportent exactement " + k + " succès, chacun de probabilité " + M(N(p) + "^{" + k + "} \\times " + N(q) + "^{" + (n - k) + "}") + " : " + M(C + " \\times " + N(p) + "^{" + k + "} \\times " + N(q) + "^{" + (n - k) + "} \\approx " + N(Math.round(v * 1000) / 1000)) + ".", ctx,
[GR("Nombre de chemins avec exactement " + k + " succès ?", C, C + " chemins."), GR("Probabilité d'un de ces chemins (au millième) ?", r6(Math.pow(p, k) * Math.pow(q, n - k)), "Produit le long du chemin.", 0.001)], [TR(r6(Math.pow(p, k) * Math.pow(q, n - k)), "Plusieurs chemins réalisent l'évènement : compte-les."), TR(r6(Math.pow(p, k)), "Les échecs du chemin comptent aussi.")]); };
own("probarbre", { 1: [old("probarbre", 1, ["exactement-une"]), old("probarbre", 1, ["serie-parallele-*"]), old("probarbre", 1, ["premier-succes-*"]), bern(1), old("probarbre", 2, ["urne-deux-couleurs"])],
2: [old("probarbre", 2, ["au-moins-un-*"]), old("probarbre", 2, ["urne-sans-remise"]), old("probarbre", 2, ["urne-deux-couleurs"]), bern(2), old("probarbre", 3, ["deux-urnes-*"])],
3: [old("probarbre", 3, ["deux-urnes-*"]), old("probarbre", 3, ["second-tirage"]), old("probarbre", 3, ["trois-meme-couleur"]), bern(3), old("probarbre", 2, ["au-moins-un-*"])] },
[["Deux épreuves indépendantes (arbre, tableau)", ["exactement-une", "serie-parallele-*", "deux-urnes-*"]], ["Répétition d'épreuves de Bernoulli (n ≤ 4)", ["premier-succes-*", "au-moins-un-*", "bernoulli-*"]], ["Tirages sans remise, épreuves successives", ["urne-sans-remise", "urne-deux-couleurs", "second-tirage", "trois-meme-couleur"]]],
["Exactement un succès sur deux épreuves, montage en série ou en parallèle, premier succès, tous ou aucun succès", "Au moins un succès, tirages sans remise, deux urnes, Bernoulli (contraire)", "Deux urnes, second tirage, trois boules de même couleur, exactement k succès"]);
const PTOT1 = ["lycee", "ski", "usine", "boulangerie", "retard", "depistage"], PTOT1c = PTOT1.map((x) => x + "-cond"), PTOT2 = PTOT1.map((x) => x + "-inverse"), PTOT2t = PTOT1.map((x) => x + "-totales"), PTOT3 = PTOT1.map((x) => x + "-retrouver");
own("condbayes", { 1: [old("condbayes", 1, ["arbre-produit", "arbre-contraire"]), old("condbayes", 1, ["tableau-*"]), old("condbayes", 1, ["independance-*"]), old("probtot", 1, PTOT1), old("probtot", 1, PTOT1c), old("condbayes", 2, ["probas-totales-*"])],
2: [old("condbayes", 2, ["probas-totales-*"]), old("condbayes", 2, ["definition", "definition-b"]), old("condbayes", 2, ["urne-*"]), old("probtot", 2, PTOT2), old("probtot", 2, PTOT2t), old("condbayes", 3, ["independance-inconnue"])],
3: [old("condbayes", 3, ["machines-*"]), old("condbayes", 3, ["test-*"]), old("condbayes", 3, ["independance-inconnue"]), old("probtot", 3, ["trois-machines", "panneaux"]), old("probtot", 3, PTOT3), old("condbayes", 2, ["definition", "definition-b"])] },
[["Probabilités conditionnelles : arbre, tableau, définition", ["arbre-produit", "arbre-contraire", "tableau-*", "definition", "definition-b", "urne-*"].concat(PTOT1, PTOT1c)], ["Formule des probabilités totales ; inverser le conditionnement", ["probas-totales-*", "machines-*", "test-*", "trois-machines", "panneaux"].concat(PTOT2, PTOT2t, PTOT3)], ["Indépendance de deux évènements", ["independance-*"]]],
["Arbre pondéré, tableau croisé, indépendance, probabilité d'une intersection", "Probabilités totales, définition, urnes, inverser le conditionnement, indépendance", "Trois machines, test de dépistage, indépendance avec une inconnue, retrouver une probabilité"]);
own("vaesp", { 1: [old("vaesp", 1, ["loi-manquante"]), old("vaesp", 1, ["p-x-inf"]), old("vaesp", 1, ["esperance"]), old("varalea", 1, ["jeu-de"]), old("vaesp", 2, ["variance"])],
2: [old("vaesp", 2, ["kermesse"]), old("vaesp", 2, ["variance"]), old("vaesp", 2, ["ecart-type"]), old("varalea", 2, ["jeu-equitable"]), old("varalea", 2, ["ecart-type-ticket"]), old("vaesp", 1, ["p-x-inf"])],
3: [old("vaesp", 3, ["lineaire-E", "lineaire-V"]), old("vaesp", 3, ["valeur-inconnue"]), old("vaesp", 3, ["urne-equitable"]), old("varalea", 3, ["transformation-s", "transformation-E"]), old("varalea", 3, ["urne-esperance"]), old("vaesp", 1, ["loi-manquante"])] },
[["Loi de probabilité ; notations P(X = a), P(X ≤ a)", ["loi-manquante", "p-x-inf"]], ["Espérance ; jeu équitable", ["esperance", "jeu-de", "kermesse", "jeu-equitable", "urne-equitable", "urne-esperance", "valeur-inconnue"]], ["Variance, écart type ; transformation aX + b", ["variance", "ecart-type", "ecart-type-ticket", "lineaire-E", "lineaire-V", "transformation-E", "transformation-s"]]],
["Probabilité manquante de la loi, P(X ≤ a), espérance, jeu de dé, variance", "Kermesse, variance, écart type, jeu équitable, P(X ≤ a)", "E(aX + b) et V(aX + b), valeur inconnue, mise pour un jeu équitable, loi manquante"]);



const plus = (id, lv, fns, tech) => { const L = FN11[id] && FN11[id][lv]; if (!L) return; L.push(...fns); if (!tech) return;
const T = (T11[id] = T11[id] || []), g = T.find((x) => x[0] === tech[0]); if (g) tech[1].forEach((c) => g[1].includes(c) || g[1].push(c)); else T.push([tech[0], tech[1].slice()]);
if (C11[id] && typeof C11[id][lv - 1] === "string" && !C11[id][lv - 1].includes(tech[0])) C11[id][lv - 1] += " ; " + tech[0]; };
const rt = (f) => () => { for (let k = 0; k < 60; k++) { const q = f(); if (q) return q; } return null; };
const opt = (ok, t, m) => [t, ok, m];
const mon = (c, p, first) => { if (c === 0) return ""; const a = Math.abs(c), s = c < 0 ? (first ? "-" : " - ") : first ? "" : " + "; return s + (a === 1 && p ? "" : N(a)) + (p === 2 ? "x^2" : p === 1 ? "x" : ""); };
const poly = (a, b, c) => { let s = ""; [[a, 2], [b, 1], [c, 0]].forEach(([k, p]) => { if (k !== 0) s += mon(k, p, s === ""); }); return s || "0"; };
const pX = (a, b, c) => [a ? a + "*x^2" : "", b ? (b < 0 ? "-" : "+") + Math.abs(b) + "*x" : "", c ? (c < 0 ? "-" : "+") + Math.abs(c) : ""].join("").replace(/^\+/, "") || "0";

const redSom = () => { const a1 = pk([2, 3, 4, 5, -2]), a2 = pk([-1, 1, -3, 2]), b1 = pk([1, -1]) * ri(2, 8), b2 = pk([1, -1]) * ri(2, 9), c1 = pk([1, -1]) * ri(2, 9), c2 = pk([1, -1]) * ri(2, 9);
const A = a1 + a2, B = b1 + b2, C = c1 + c2; if (A === 0 || B === 0 || C === 0 || Math.abs(A) === 1 && Math.abs(B) === 1) return null;
const ex = poly(a1, b1, c1) + mon(a2, 2) + mon(b2, 1) + mon(c2, 0);
return QX("Réduis l'expression " + M("A = " + ex) + ".", pX(A, B, C), "On regroupe les termes de même degré : " + M("x^2") + " : " + M(N(a1) + sg(a2) + " = " + N(A)) + " ; " + M("x") + " : " + M(N(b1) + sg(b2) + " = " + N(B)) + " ; constantes : " + M(N(c1) + sg(c2) + " = " + N(C)) + ". " + M("A = " + poly(A, B, C)) + ".",
{ ctx: "reduire-somme", guide: [GR("Coefficient de " + M("x^2") + " ?", A, M(N(A)) + "."), GR("Coefficient de " + M("x") + " ?", B, M(N(B)) + "."), GR("Terme constant ?", C, M(N(C)) + ".")],
traps: [{ e: pX(a1 + a2, b1 - b2, C), m: "Garde le signe placé devant chaque terme." }, { e: pX(0, A + B, C), m: "On n'additionne pas des x² et des x : ce ne sont pas des termes semblables." }] }); };
const supMoins = () => { const a = pk([2, 3, 4, 5]), b = pk([1, -1]) * ri(2, 9), k = pk([2, 3, 4, -2]), d = pk([1, -1]) * ri(2, 7), c = ri(2, 12);
const B = -a + k, C = c - b + k * d; if (B === 0 || C === 0 || Math.abs(B) === 1 && Math.abs(C) === 1) return null;
return QX("Développe et réduis " + M("B = " + c + " - (" + a + "x" + sg(b) + ") " + (k < 0 ? "- " + -k : "+ " + k) + "(x" + sg(d) + ")") + ".", pX(0, B, C),
"Un signe « − » devant une parenthèse change tous les signes : " + M("-(" + a + "x" + sg(b) + ") = -" + a + "x" + sg(-b)) + " ; " + M((k < 0 ? "-" + -k : k) + "(x" + sg(d) + ") = " + poly(0, k, k * d)) + ". " + M("B = " + poly(0, B, C)) + ".",
{ ctx: "parenthese-moins", guide: [GR("Coefficient de " + M("x") + " ?", B, M(N(-a) + sg(k) + " = " + N(B)) + "."), GR("Terme constant ?", C, M(N(c) + sg(-b) + sg(k * d) + " = " + N(C)) + ".")],
traps: [{ e: pX(0, B, c + b + k * d), m: "Le signe « − » change aussi le signe du deuxième terme de la parenthèse." }, { e: pX(0, -a + k, c - b + d), m: "Multiplie chaque terme de la parenthèse par " + k + "." }] }); };
const valExpr = () => { const a = pk([2, 3, -2, 4]), b = pk([1, -1]) * ri(2, 7), c = pk([1, -1]) * ri(1, 9), x = pk([-2, -3, -4, -1]), v = a * x * x + b * x + c; if (Math.abs(v) < 2 || v === c || x === -1 && Math.abs(b) === 1) return null;
return V("Calcule la valeur de " + M(poly(a, b, c)) + " pour " + M("x = " + x) + ".", v,
"On remplace " + M("x") + " par " + M("(" + x + ")") + ", avec des parenthèses : " + M(N(a) + " \\times (" + x + ")^2" + (b < 0 ? " - " + -b : " + " + b) + " \\times (" + x + ")" + sg(c)) + " " + M("= " + N(a * x * x) + sg(b * x) + sg(c) + " = " + N(v)) + ".", "valeur-x-negatif",
[GR(M("(" + x + ")^2") + " ?", x * x, M(String(x * x)) + " (un carré est positif)."), GR(M(N(a) + " \\times (" + x + ")^2") + " ?", a * x * x, M(N(a * x * x)) + "."), GR("Valeur de l'expression ?", v, M(N(v)) + ".")],
[{ e: -a * x * x + b * x + c, m: "(" + x + ")² est positif : le carré porte aussi sur le signe −." }, { e: a * x * x - b * x + c, m: "Attention au produit de deux nombres négatifs." }]); };
plus("distrib", 1, [rt(redSom), rt(supMoins), rt(valExpr)], ["Réduire, supprimer des parenthèses, calculer une valeur", ["reduire-somme", "parenthese-moins", "valeur-x-negatif"]]);

const arbreLu = () => { const p = pk([0.2, 0.3, 0.4, 0.6, 0.7, 0.35, 0.45]), q = pk([0.1, 0.15, 0.25, 0.8, 0.65, 0.9]), r = pk([0.05, 0.12, 0.3, 0.55, 0.75]); if (q === r) return null;
const C = pk([["A", "B", "un client achète l'abonnement A", "il est satisfait (événement B)"], ["M", "T", "un patient est malade (M)", "son test est positif (T)"], ["F", "R", "une pièce vient de l'usine F", "elle est défectueuse (événement R)"]]), [A, B] = C, t = ri(0, 2);
const ask = [["P_{" + A + "}(" + B + ")", q, "la probabilité portée par la branche de " + M(A) + " vers " + M(B)], ["P(" + A + " \\cap " + B + ")", r6(p * q), "le produit des probabilités le long du chemin " + M(A) + " puis " + M(B)], ["P_{\\overline{" + A + "}}(" + B + ")", r, "la probabilité portée par la branche de " + M("\\overline{" + A + "}") + " vers " + M(B)]][t];
return choose("Dans un arbre pondéré, la première branche porte " + M("P(" + A + ") = " + N(p)) + " ; de " + M(A) + " vers " + M(B) + " la branche porte " + M(N(q)) + " ; de " + M("\\overline{" + A + "}") + " vers " + M(B) + ", " + M(N(r)) + ". Que vaut " + M(ask[0]) + " ?",
sh([opt(true, M(N(ask[1]))), ...[q, r6(p * q), r, r6(1 - q), r6(p + q)].filter((v, i, L) => v !== ask[1] && L.indexOf(v) === i && v > 0 && v < 1).slice(0, 3).map((v) => opt(false, M(N(v)), v === r6(p * q) ? "Ça, c'est P(A ∩ B) : le produit le long du chemin." : v === q ? "Ça, c'est " + M("P_A(B)") + ", la probabilité sur la branche, sachant A." : v === r6(1 - q) ? "C'est la probabilité de l'événement contraire." : "Relis où se trouve chaque probabilité sur l'arbre."))]),
M(ask[0]) + " est " + ask[2] + " : " + M(ask[0] + " = " + N(ask[1])) + ".", ["arbre-conditionnelle", "arbre-intersection", "arbre-contraire-conditionnelle"][t],
[GR("Une probabilité inscrite sur une branche de deuxième niveau est-elle conditionnelle ? Tape 1 pour oui, 2 pour non.", 1, "Oui : elle est conditionnée par l'événement d'où part la branche.")]); };
plus("probcond", 1, [rt(arbreLu)], ["Lire un arbre pondéré : P_A(B), P(A ∩ B)", ["arbre-conditionnelle", "arbre-intersection", "arbre-contraire-conditionnelle"]]);

const derQcm = () => { const a = pk([2, 3, 4, -2, 5]), b = pk([1, -1]) * ri(2, 9), c = pk([1, -1]) * ri(2, 9), k = pk([2, 3, 5, -3]), t = ri(0, 1);
const f = t === 0 ? poly(a, b, c) + " " + (k < 0 ? "- " + -k : "+ " + k) + "\\sqrt{x}" : poly(a, b, c) + " " + (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{x}";
const good = poly(0, 2 * a, b) + " " + (t === 0 ? (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{2\\sqrt{x}}" : (k < 0 ? "+ " : "- ") + "\\frac{" + Math.abs(k) + "}{x^2}");
const w1 = poly(0, 2 * a, b) + " " + (t === 0 ? (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{\\sqrt{x}}" : (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{x^2}");
const w2 = poly(0, 2 * a, b + c) + " " + (t === 0 ? (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{2\\sqrt{x}}" : (k < 0 ? "+ " : "- ") + "\\frac{" + Math.abs(k) + "}{x^2}");
const w3 = poly(0, a, b) + " " + (t === 0 ? (k < 0 ? "- " : "+ ") + "\\frac{" + Math.abs(k) + "}{2\\sqrt{x}}" : (k < 0 ? "+ " : "- ") + "\\frac{" + Math.abs(k) + "}{x^2}");
return choose("Soit " + M("f(x) = " + f) + " sur " + M("]0 \\,;\\, +\\infty[") + ". Quelle est l'expression de " + M("f'(x)") + " ?",
sh([opt(true, M(good)), opt(false, M(w1), t === 0 ? "La dérivée de √x est 1/(2√x)." : "La dérivée de 1/x est −1/x² : attention au signe."), opt(false, M(w2), "La dérivée d'une constante est nulle."), opt(false, M(w3), "La dérivée de x² est 2x.")]),
"On dérive terme à terme : " + M("(x^2)' = 2x") + ", " + M("(x)' = 1") + ", constante → 0, " + (t === 0 ? M("(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}") : M("\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}")) + ". " + M("f'(x) = " + good) + ".", t === 0 ? "derivee-qcm-racine" : "derivee-qcm-inverse",
[GR("Coefficient de " + M("x") + " dans " + M("f'(x)") + " ?", 2 * a, M(String(2 * a)) + ".")]); };
plus("derivregles", 1, [rt(derQcm)], ["Reconnaître la dérivée d'une somme de fonctions usuelles", ["derivee-qcm-racine", "derivee-qcm-inverse"]]);

const tauxH = () => { const a = pk([1, 2, 3, -1]), b = pk([0, 1, -2, 3]), x0 = pk([1, 2, 3, -1, -2]), h = pk([0.1, 0.01, 0.5]); const f = (x) => a * x * x + b * x, tx = r6((f(x0 + h) - f(x0)) / h);
if (Math.abs(tx) < 0.5 || Math.abs(2 * a * x0 + b) < 2) return null;
return Object.assign(V("Soit " + M("f(x) = " + poly(a, b, 0)) + ". Calcule le taux de variation " + M("\\frac{f(" + N(x0) + " + h) - f(" + N(x0) + ")}{h}") + " pour " + M("h = " + N(h)) + ".", tx,
M("f(" + N(x0) + ") = " + N(f(x0))) + ", " + M("f(" + N(r6(x0 + h)) + ") = " + N(r6(f(x0 + h)))) + ". Taux : " + M("\\frac{" + N(r6(f(x0 + h))) + sg(-f(x0)) + "}{" + N(h) + "} = " + N(tx)) + ". Quand " + M("h") + " tend vers 0, il tend vers " + M("f'(" + N(x0) + ") = " + N(2 * a * x0 + b)) + ".", "taux-h",
[GR(M("f(" + N(x0) + ")") + " ?", f(x0), M(N(f(x0))) + "."), GR(M("f(" + N(r6(x0 + h)) + ")") + " ?", r6(f(x0 + h)), M(N(r6(f(x0 + h)))) + "."), GR("Taux ?", tx, M(N(tx)) + ".")],
[{ e: 2 * a * x0 + b, m: "C'est la limite quand h tend vers 0 ; ici h vaut " + String(h).replace(".", ",") + "." }, { e: r6(f(x0 + h) - f(x0)), m: "Divise encore par h." }]), { shownOk: true }); };
plus("nbderive", 1, [rt(tauxH)], ["Quotient (f(a + h) − f(a))/h pour un petit h", ["taux-h"]]);

const tanQcm = () => { const a = pk([1, 2, 3, -1, -2]), fa = pk([1, -1]) * ri(2, 9), d = pk([1, -1]) * ri(2, 6), b = fa - d * a; if (b === 0 || d === fa) return null;
const eq = (m, p) => "y = " + poly(0, m, p);
return choose("Une fonction " + M("f") + " vérifie " + M("f(" + a + ") = " + fa) + " et " + M("f'(" + a + ") = " + d) + ". Quelle est l'équation de la tangente à sa courbe au point d'abscisse " + M(String(a)) + " ?",
sh([opt(true, M(eq(d, b))), opt(false, M(eq(fa, d - fa * a === 0 ? 1 : d - fa * a)), "Le coefficient directeur est f'(a), pas f(a)."), opt(false, M(eq(d, fa)), "y = f'(a)(x − a) + f(a) : il faut développer (x − a)."), opt(false, M(eq(d, fa + d * a)), "Attention au signe : (x − a), pas (x + a).")]),
M("y = f'(a)(x - a) + f(a) = " + d + "(x " + sg(-a) + ")" + sg(fa)) + ", soit " + M(eq(d, b)) + ".", "tangente-qcm-formule",
[GR("Coefficient directeur de la tangente ?", d, M("f'(" + a + ") = " + d) + ".")]); };
plus("tangente", 1, [rt(tanQcm)], ["Équation de la tangente avec f(a) et f'(a)", ["tangente-qcm-formule"]]);
const natUV2 = () => { const t = ri(0, 2), u = [pk([1, -1]) * ri(1, 6), pk([1, -1]) * ri(1, 6)]; let v;
if (t === 0) { const k = pk([2, 3, -2, -3]); v = [k * u[0], k * u[1]]; } else if (t === 1) { const k = pk([1, 2, -1, -2]); v = [-k * u[1], k * u[0]]; } else { v = [u[0] + pk([1, 2]), u[1] - pk([1, 3])]; if (u[0] * v[0] + u[1] * v[1] === 0 || u[0] * v[1] - u[1] * v[0] === 0) return null; }
const ps = u[0] * v[0] + u[1] * v[1], det = u[0] * v[1] - u[1] * v[0];
return choose("Dans un repère orthonormé du plan, " + M("\\vec{u}\\begin{pmatrix} " + u[0] + " \\\\ " + u[1] + " \\end{pmatrix}") + " et " + M("\\vec{v}\\begin{pmatrix} " + v[0] + " \\\\ " + v[1] + " \\end{pmatrix}") + ". Les vecteurs " + M("\\vec{u}") + " et " + M("\\vec{v}") + " sont :",
[opt(t === 0, "colinéaires", "Le déterminant vaut " + det + " : il n'est pas nul."), opt(t === 1, "orthogonaux", "Le produit scalaire vaut " + ps + " : il n'est pas nul."), opt(t === 2, "ni colinéaires ni orthogonaux")],
"Produit scalaire " + M("xx' + yy' = " + ps) + " ; déterminant " + M("xy' - yx' = " + det) + ". " + (t === 0 ? "Déterminant nul : colinéaires." : t === 1 ? "Produit scalaire nul : orthogonaux." : "Aucun des deux n'est nul : ni l'un ni l'autre."), "nature-uv-plan",
[GR("Produit scalaire " + M("\\vec{u}\\cdot\\vec{v}") + " ?", ps, M(String(ps)) + ".")]); };
plus("pscal", 1, [rt(natUV2)], ["Reconnaître deux vecteurs orthogonaux ou colinéaires", ["nature-uv-plan"]]);









{
const F = FRX.F, SC = "Sans calculatrice : ", PC = (t) => M(N(t) + "\\,\\%"), fr = (n, d) => F(n / d), lcm = (a, b) => (a * b) / FRX.g2(a, b);
const Fq = (n, d) => "\\frac{" + n + "}{" + d + "}";
const Fi = (v) => { const d = FRX.den(v); if (d <= 1) return N(v); const n = Math.round(v * d); return (n < 0 ? "-" : "") + Fq(Math.abs(n), d); };
const lc = (t) => t.charAt(0).toLowerCase() + t.slice(1);
const pw = (b, e) => b + "^{" + e + "}";
const okDen = (v, mx) => { const d = FRX.den(v); return d > 1 && d <= mx; };
const AE = {
1: [

rt(() => { const D = [2, 3, 4, 5, 6, 8, 10, 12], b = pk(D), d = pk(D), a = ri(1, 2 * b - 1), c = ri(1, 2 * d - 1), op = pk(["+", "-", "÷"]); if (FRX.g2(a, b) !== 1 || FRX.g2(c, d) !== 1 || a === b || c === d) return null;
const v = op === "+" ? a / b + c / d : op === "-" ? a / b - c / d : (a / b) / (c / d); if (!okDen(v, 60) || Math.abs(v) < 1e-9) return null; const L = lcm(b, d);
const tex = Fq(a, b) + (op === "÷" ? " \\div " : " " + op + " ") + Fq(c, d);
const traps = op === "÷" ? [TR((a * c) / (b * d), "Diviser par une fraction, c'est multiplier par son inverse : on retourne la deuxième fraction."), TR((b * c) / (a * d), "C'est la deuxième fraction qu'on retourne, pas la première.")]
: [b !== d ? TR(op === "+" ? (a + c) / (b + d) : (a - c) / (b - d), "On n'ajoute pas les dénominateurs : on réduit d'abord au même dénominateur.") : null, TR(op === "+" ? (a + c) / (b * d) : (a - c) / (b * d), "Au même dénominateur, il faut aussi multiplier les numérateurs.")].filter(Boolean);
return VF(SC + "calcule " + M(tex) + ". Donne le résultat sous forme de fraction irréductible.", v,
(() => { const nu = op === "÷" ? a * d : op === "+" ? a * (L / b) + c * (L / d) : a * (L / b) - c * (L / d), de = op === "÷" ? b * c : L, red = FRX.g2(Math.abs(nu), de) > 1;
return M((op === "÷" ? Fq(a, b) + " \\times " + Fq(d, c) : Fq(a * (L / b), L) + " " + op + " " + Fq(c * (L / d), L)) + " = " + (nu < 0 ? "-" : "") + Fq(Math.abs(nu), de) + (red ? " = " + Fi(v) : "")) + (red ? " (on simplifie)." : "."); })(),
"ea-fraction", op === "÷" ? [GR("Inverse de " + M(Fq(c, d)) + " : son dénominateur ?", c, M(Fq(d, c)) + ".")] : [GR("Plus petit dénominateur commun ?", L, M(L) + ".")], traps); }),

rt(() => { const b = pk([10, 10, 2, 3, 5]), p = R.nz(-5, 7), q = R.nz(-6, 6), r = R.nz(-4, 5), n = p + q - r; if ([0, 1].includes(n) || (p > 0 && q > 0 && r > 0) || [p, q, r].includes(n)) return null;
return V(SC + M("\\frac{" + pw(b, p) + " \\times " + pw(b, q) + "}{" + pw(b, r) + "} = " + b + "^{n}") + ". Quelle est la valeur de " + M("n") + " ?", n,
"Même base : on ajoute les exposants du produit, puis on soustrait celui du dénominateur : " + M(p + " + " + NP(q) + " - " + NP(r) + " = " + n) + ".", "ea-puissance",
[GR("Exposant du numérateur " + M(pw(b, p) + " \\times " + pw(b, q)) + " ?", p + q, M(b + "^{" + (p + q) + "}") + ".")],
[TR(p * q - r, "Pour un produit de puissances de même base, on ADDITIONNE les exposants."), TR(p + q + r, "Diviser par " + M(pw(b, r)) + " : on SOUSTRAIT son exposant."), TR(p - q - r, "Attention au signe de l'exposant " + q + ".")]); }),

rt(() => { const [t, mul] = pk([[15, 20], [35, 20], [45, 20], [12, 25], [24, 25], [65, 20], [8, 25], [75, 4]]), T = mul * ri(12, 90), v = (T * t) / 100; if (!Number.isInteger(v)) return null;
const cx = pk([["Un lycée compte", "élèves ;", "sont demi-pensionnaires", "demi-pensionnaires"], ["Une salle de concert a vendu", "billets ;", "sont des billets à tarif réduit", "billets à tarif réduit"], ["Une commune compte", "foyers ;", "sont équipés de panneaux solaires", "foyers équipés"]]);
return V(SC + lc(cx[0]) + " " + M(N(T)) + " " + cx[1] + " " + PC(t) + " d'entre eux " + cx[2] + ". Combien de " + cx[3] + " cela représente-t-il ?", v,
PC(t) + " de " + M(N(T)) + " : " + M(N(T) + " \\times \\frac{" + t + "}{100} = " + N(v)) + ".", "ea-proportion",
[GR("Combien font " + PC(10) + " de " + M(N(T)) + " ?", T / 10, M(N(T / 10)) + ".")],
[TR(T - v, "C'est le reste ; on demande les " + PC(t) + "."), TR(T * t / 10, "Diviser par 100, pas par 10."), TR(T + v, "On calcule " + PC(t) + " du total, sans l'ajouter.")]); }),

rt(() => { const t = pk([3, 4, 7, 8, 12, 15, 18, 22, 35, 40]), up = R.rand() < 0.5, k = r6(1 + (up ? t : -t) / 100), dir = R.rand() < 0.6;
if (dir) return V(SC + (up ? "augmenter" : "diminuer") + " une quantité de " + PC(t) + " revient à la multiplier par quel nombre ?", k, (up ? M("1 + \\frac{" + t + "}{100} = " + N(k)) : M("1 - \\frac{" + t + "}{100} = " + N(k))) + ".", "ea-coef",
[GR("Que vaut " + M("\\frac{" + t + "}{100}") + " ?", t / 100, M(N(t / 100)) + ".")],
[TR(t / 100, "Ce nombre donne la " + (up ? "hausse" : "baisse") + " seule ; on garde la quantité de départ : " + M("1 " + (up ? "+" : "-") + " " + N(t / 100)) + "."), TR(r6(1 + (up ? -t : t) / 100), up ? "Augmenter : on ajoute à 1." : "Diminuer : on retranche de 1."), TR(r6(1 + (up ? t : -t) / 10), "Un pourcentage se divise par 100.")]);
return V(SC + "multiplier un prix par " + M(N(k)) + " revient à " + (up ? "l'augmenter" : "le diminuer") + " de combien de pourcents ?", t, M(N(k) + (up ? " = 1 + " : " = 1 - ") + N(t / 100)) + " : " + (up ? "hausse" : "baisse") + " de " + PC(t) + ".", "ea-coef",
[GR("Écart entre " + M(N(k)) + " et 1 ?", t / 100, M(N(t / 100)) + ".")],
[TR(r6(k * 100), "Le coefficient " + N(k).replace("{,}", ",") + " correspond à " + (up ? "une hausse" : "une baisse") + " de " + t + " %, pas à " + r6(k * 100) + " %."), TR(t / 100, "On demande un pourcentage : multiplie par 100.")]); }),

rt(() => { const c = ri(0, 4);
if (c === 0) { const v = pk([18, 36, 54, 72, 90, 108, 126]); return V(SC + "convertis " + M(v + "\\text{ km/h}") + " en m/s.", v / 3.6, M(v + "\\text{ km/h} = \\frac{" + N(v * 1000) + "\\text{ m}}{3\\,600\\text{ s}} = " + N(v / 3.6) + "\\text{ m/s}") + ".", "ea-conversion",
[GR("Combien de mètres en " + M(v + "\\text{ km}") + " ?", v * 1000, M(N(v * 1000)) + " m.")], [TR(v * 3.6, "Des km/h aux m/s, on divise par 3,6."), TR(v / 60, "Une heure dure 3 600 s, pas 60 s."), TR(v * 1000 / 60, "Une heure dure 3 600 s.")]); }
if (c === 1) { const v = pk([5, 12, 15, 25, 30, 35]); return V(SC + "convertis " + M(v + "\\text{ m/s}") + " en km/h.", r6(v * 3.6), M(v + "\\text{ m/s} = " + v + " \\times 3{,}6\\text{ km/h} = " + N(r6(v * 3.6)) + "\\text{ km/h}") + ".", "ea-conversion",
[GR("Combien de mètres en une heure (3 600 s) ?", v * 3600, M(N(v * 3600)) + " m.")], [TR(r6(v / 3.6), "Des m/s aux km/h, on multiplie par 3,6."), TR(v * 60, "Une heure dure 3 600 s : " + M(v + " \\times 3\\,600") + " m.")]); }
if (c === 2) { const a = pk([250, 1500, 2500, 4200, 750, 12500]); return V(SC + "convertis " + M(N(a) + "\\text{ cm}^2") + " en m².", r6(a / 10000), "1 m² = 100 cm × 100 cm = 10 000 cm² : " + M(N(a) + " \\div 10\\,000 = " + N(r6(a / 10000))) + " m².", "ea-conversion",
[GR("Combien de cm² dans 1 m² ?", 10000, M("10\\,000") + ".")], [TR(r6(a / 100), "1 m = 100 cm, mais 1 m² = 10 000 cm²."), TR(r6(a / 1000), "1 m² = 10 000 cm².")]); }
if (c === 3) { const l = pk([0.75, 1.5, 2.5, 0.33, 1.2, 0.25]); return V(SC + "convertis " + M(N(l) + "\\text{ L}") + " en cm³.", r6(l * 1000), "1 L = 1 dm³ = 1 000 cm³ : " + M(N(l) + " \\times 1\\,000 = " + N(r6(l * 1000))) + " cm³.", "ea-conversion",
[GR("Combien de cm³ dans 1 L ?", 1000, M("1\\,000") + ".")], [TR(r6(l * 100), "1 L = 1 dm³ = 1 000 cm³ (et non 100)."), TR(r6(l * 10), "1 L = 1 000 cm³.")]); }
const [m, h] = pk([[45, 0.75], [12, 0.2], [36, 0.6], [15, 0.25], [48, 0.8], [54, 0.9], [6, 0.1]]), H = ri(1, 3);
return V(SC + "écris " + M(H + "\\text{ h }" + m + "\\text{ min}") + " en heures, sous forme décimale.", r6(H + h), M(m + "\\text{ min} = \\frac{" + m + "}{60}\\text{ h} = " + N(h) + "\\text{ h}") + ", donc " + M(N(r6(H + h)) + "\\text{ h}") + ".", "ea-conversion",
[GR("Combien d'heures font " + M(m + "\\text{ min}") + " ?", h, M(N(h)) + " h.")], [TR(r6(H + m / 100), "Une heure fait 60 min, pas 100 : " + m + " min = " + N(h).replace("{,}", ",") + " h.")]); }),

rt(() => { if (R.rand() < 0.5) { const r = ri(2, 9), b = ri(2, 9), v = ri(1, 6), n = r + b + v, col = pk([["rouges", r], ["bleues", b], ["vertes", v]]);
return VF(SC + "une urne contient " + r + " boules rouges, " + b + " bleues et " + v + " vertes, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle ne soit pas " + col[0].slice(0, -1) + " ?", (n - col[1]) / n,
"Il y a " + n + " boules dont " + col[1] + " " + col[0] + " : " + M("1 - " + Fq(col[1], n) + " = " + Fi((n - col[1]) / n)) + ".", "ea-proba",
[GR("Nombre total de boules ?", n, M(n) + ".")], [TR(col[1] / n, "C'est la probabilité qu'elle soit " + col[0].slice(0, -1) + " ; on demande l'événement contraire."), TR(n - col[1], "Une probabilité est un nombre entre 0 et 1 : on divise par le nombre total de boules.")]); }
const f = pk([6, 8, 10, 12, 20]), ev = pk([["un multiple de 3", (k) => k % 3 === 0], ["un nombre premier", (k) => k > 1 && [2, 3, 5, 7, 11, 13, 17, 19].includes(k)], ["un diviseur de " + f, (k) => f % k === 0], ["un nombre supérieur ou égal à 5", (k) => k >= 5]]);
const nf = Array.from({ length: f }, (_, i) => i + 1).filter(ev[1]).length; if (nf < 2 || nf === f) return null;
return VF(SC + "on lance un dé équilibré à " + f + " faces numérotées de 1 à " + f + ". Quelle est la probabilité d'obtenir " + ev[0] + " ?", nf / f,
"Issues favorables : " + Array.from({ length: f }, (_, i) => i + 1).filter(ev[1]).join(", ") + ", soit " + nf + " sur " + f + " : " + M(Fq(nf, f) + (FRX.g2(nf, f) > 1 ? " = " + Fi(nf / f) : "")) + ".", "ea-proba",
[GR("Nombre d'issues favorables ?", nf, M(nf) + ".")], [TR(nf, "Une probabilité est un nombre entre 0 et 1 : on divise par " + f + "."), TR((f - nf) / f, "C'est la probabilité du contraire.")]); }),
],
2: [

rt(() => { const [a, na] = pk([[0.49, 0.5], [0.51, 0.5], [0.26, 0.25], [19.8, 20], [51.2, 50], [0.098, 0.1], [9.97, 10], [3.02, 3]]), [b, nb2] = pk([[2013, 2000], [398, 400], [61.4, 60], [8012, 8000], [1196, 1200], [41.7, 40]]), e = r6(na * nb2);
const L = sh([opt(true, M(N(e))), opt(false, M(N(r6(e * 10))), "Trop grand : vérifie l'ordre de grandeur de chaque facteur."), opt(false, M(N(r6(e / 10))), "Trop petit : " + N(a).replace("{,}", ",") + " ≈ " + N(na).replace("{,}", ",") + "."), opt(false, M(N(r6(e * 100))), "Beaucoup trop grand.")]);
return choose(SC + "un ordre de grandeur de " + M(N(a) + " \\times " + N(b)) + " est :", L, M(N(a) + " \\approx " + N(na)) + " et " + M(N(b) + " \\approx " + N(nb2)) + ", donc le produit vaut environ " + M(N(na) + " \\times " + N(nb2) + " = " + N(e)) + ".", "ea-ordre",
[GR("Arrondi simple de " + M(N(b)) + " ?", nb2, M(N(nb2)) + ".")]); }),

rt(() => { const t1 = pk([10, 20, 25, 30, 40, 50]), t2 = pk([10, 20, 25, 30, 40, 50]), s1 = pk([1, -1]), s2 = pk([1, -1]); if (s1 === s2 && R.rand() < 0.5) return null; const g = r6(((1 + (s1 * t1) / 100) * (1 + (s2 * t2) / 100) - 1) * 100); if (g === 0 || g === s1 * t1 + s2 * t2) return null;
const w = (s, t) => (s > 0 ? "augmente" : "baisse") + " de " + PC(t);
return V(SC + "un prix " + w(s1, t1) + ", puis " + w(s2, t2) + ". Quel est le taux d'évolution global, en % (négatif pour une baisse) ?", g,
"Coefficients : " + M(N(r6(1 + (s1 * t1) / 100)) + " \\times " + N(r6(1 + (s2 * t2) / 100)) + " = " + N(r6(1 + g / 100))) + ", soit " + (g > 0 ? "+" : "") + N(g).replace("{,}", ",") + " %.", "ea-evol2",
[GR("Produit des deux coefficients multiplicateurs ?", r6(1 + g / 100), M(N(r6(1 + g / 100))) + ".")],
[TR(s1 * t1 + s2 * t2, "Les pourcentages ne s'additionnent pas : on multiplie les coefficients."), TR(r6(1 + g / 100), "C'est le coefficient global ; le taux est ce coefficient moins 1, en %.")]); }),

rt(() => { const t = pk([15, 20, 25, 30, 35, 40, 45, 60, 75, 12, 24]), T = ri(4, 40) * (100 / FRX.g2(100, t)), v = (T * t) / 100; if (!Number.isInteger(v) || T > 2000 || v < 6 || v === t) return null;
const cx = pk([["Dans un club de sport, ", "adhérents ont moins de 18 ans", "Combien le club compte-t-il d'adhérents ?"], ["Dans un lycée, ", "élèves viennent à vélo", "Combien le lycée compte-t-il d'élèves ?"], ["Lors d'un sondage, ", "personnes ont répondu « oui »", "Combien de personnes ont été interrogées ?"]]);
return V(SC + lc(cx[0]) + M(N(v)) + " " + cx[1] + ", soit " + PC(t) + " du total. " + cx[2], T,
"Si " + PC(t) + " du total valent " + M(N(v)) + ", alors le total vaut " + M(N(v) + " \\div " + N(t / 100) + " = " + N(T)) + " (ou " + M(N(v) + " \\times \\frac{100}{" + t + "}") + ").", "ea-partie-tout",
[GR("Combien font " + PC(1) + " du total ?", v / t, M(N(r6(v / t))) + ".")],
[TR(r6((v * t) / 100), "On ne calcule pas " + t + " % de " + v + " : " + v + " est déjà " + t + " % du total."), TR(r6(v + (v * t) / 100), "Le total est plus grand que la partie : on divise par " + N(t / 100).replace("{,}", ",") + ".")]); }),

rt(() => { const a = R.nz(-7, 9), c = R.nz(-6, 6), b = R.nz(-12, 12), d = ri(-12, 12); if (a === c || b === d) return null; const v = (d - b) / (a - c); if (!okDen(v, 9) && !Number.isInteger(v)) return null; if ([0, 1].includes(v)) return null;
const lhs = poly(0, a, b), rhs = poly(0, c, d);
return VF(SC + "résous " + M(lhs + " = " + rhs) + ". Donne la solution (fraction acceptée).", v,
M(poly(0, a, 0) + (c < 0 ? " + " + poly(0, -c, 0) : " - " + poly(0, c, 0)) + " = " + N(d) + (b < 0 ? " + " + N(-b) : " - " + N(b))) + ", soit " + M(poly(0, a - c, 0) + " = " + N(d - b)) + " et " + M("x = " + Fi(v)) + ".", "ea-equation",
[GR("Après regroupement, coefficient de " + M("x") + " ?", a - c, M(N(a - c)) + ".")],
[TR((d + b) / (a - c), "En passant " + M(N(b)) + " de l'autre côté, on change son signe."), TR((d - b) / (a + c), "En passant " + M(N(c) + "x") + " de l'autre côté, on change son signe."), TR((a - c) / (d - b), "On divise par le coefficient de x, pas l'inverse.")]); }),

rt(() => { const c = ri(0, 3);
if (c === 0) { const d = pk([150, 240, 180, 300, 90]), t = pk([1.25, 1.5, 2.5, 0.75]), v = r6(d / t); if (!Number.isInteger(v)) return null; return V(SC + "la vitesse moyenne est " + M("v = \\frac{d}{t}") + ". Un train parcourt " + M(d + "\\text{ km}") + " en " + M(N(t) + "\\text{ h}") + ". Calcule " + M("v") + " (en km/h).", v, M("v = \\frac{" + d + "}{" + N(t) + "} = " + N(v)) + " km/h.", "ea-formule",
[GR("Valeur de " + M("d") + " ?", d, M(d) + " km.")], [TR(r6(d * t), "Une vitesse est un quotient : " + M("d \\div t") + "."), TR(r6(t / d), "C'est " + M("d \\div t") + ", pas " + M("t \\div d") + ".")]); }
if (c === 1) { const U = 230, I = pk([2, 4, 5, 8, 10]); return V(SC + "en électricité, " + M("P = U \\times I") + ". Un appareil de puissance " + M(N(U * I) + "\\text{ W}") + " est branché sous " + M(U + "\\text{ V}") + ". Calcule l'intensité " + M("I") + " (en A).", I, M("I = \\frac{P}{U} = \\frac{" + N(U * I) + "}{230} = " + I) + " A.", "ea-formule",
[GR("On isole " + M("I") + " : par quoi divise-t-on " + M("P") + " ?", U, M("U = 230") + ".")], [TR(U * I * U, "On isole I : on divise P par U."), TR(r6(U / (U * I)), "C'est P ÷ U, pas U ÷ P.")]); }
if (c === 2) { const m = pk([2, 4, 6, 800, 1200]), v = m >= 800 ? pk([10, 20, 30]) : pk([3, 4, 5, 6]), E = (m * v * v) / 2; return V(SC + "l'énergie cinétique est " + M("E = \\frac{1}{2} m v^2") + ". Calcule " + M("E") + " (en J) pour " + M("m = " + N(m) + "\\text{ kg}") + " et " + M("v = " + v + "\\text{ m/s}") + ".", E,
M("E = \\frac{1}{2} \\times " + N(m) + " \\times " + v + "^2 = \\frac{1}{2} \\times " + N(m) + " \\times " + v * v + " = " + N(E)) + " J.", "ea-formule",
[GR("Que vaut " + M(v + "^2") + " ?", v * v, M(v * v) + ".")], [TR((m * v) / 2, "La vitesse est au carré."), TR(m * v * v, "N'oublie pas le facteur 1/2."), TR(((m * v) / 2) ** 2, "Seule la vitesse est au carré.")]); }
const m = pk([540, 270, 1350, 810]), V0 = pk([200, 100, 500, 300]), rho = r6(m / V0); if (!Number.isInteger(rho * 10)) return null;
return V(SC + "la masse volumique est " + M("\\rho = \\frac{m}{V}") + ". Un objet de " + M(N(m) + "\\text{ g}") + " a un volume de " + M(N(V0) + "\\text{ cm}^3") + ". Calcule " + M("\\rho") + " (en g/cm³).", rho, M("\\rho = \\frac{" + N(m) + "}{" + N(V0) + "} = " + N(rho)) + " g/cm³.", "ea-formule",
[GR("Valeur de " + M("V") + " (cm³) ?", V0, M(N(V0)) + ".")], [TR(r6(V0 / m), "C'est la masse divisée par le volume."), TR(m * V0, "On divise, on ne multiplie pas.")]); }),

rt(() => { const a = R.nz(-3, 3), b = R.nz(-6, 6), c = R.nz(-9, 9), x = R.nz(-4, 4), y = a * x * x + b * x + c; if (x === 1 || Math.abs(y) > 60 || y === 0) return null;
return V(SC + "le point " + M("A(" + N(x) + " \\,;\\, y)") + " appartient à la courbe d'équation " + M("y = " + poly(a, b, c)) + ". Quelle est son ordonnée " + M("y") + " ?", y,
"On remplace " + M("x") + " par " + M(NP(x)) + " : " + M(N(a) + " \\times " + NP(x) + "^2 " + (b < 0 ? "- " + N(-b) : "+ " + N(b)) + " \\times " + NP(x) + (c < 0 ? " - " + N(-c) : " + " + N(c)) + " = " + N(y)) + ".", "ea-courbe",
[GR("Que vaut " + M(NP(x) + "^2") + " ?", x * x, M(x * x) + ".")],
[x < 0 ? TR(-a * x * x + b * x + c, "Le carré d'un nombre négatif est positif : " + M(NP(x) + "^2 = " + x * x) + ".") : null, TR(a * 2 * x + b * x + c, "x² est x × x, pas 2x.")].filter(Boolean)); }),

rt(() => { const a = pk([1, -1]), h = ri(-2, 2), k = ri(-3, 3), f = (x) => a * (x - h) ** 2 + k, dd = pk([1, 2]), cval = f(h + dd); if (Math.abs(cval) > 5) return null;
const fig = FIG.plot([{ f, from: -6, to: 6 }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "courbe de f" });
if (R.rand() < 0.5) { const x1 = pk([h - 2, h - 1, h + 1, h + 2].filter((x) => Math.abs(f(x)) <= 5 && x !== 0 && f(x) !== 0 && f(x) !== x)); if (x1 === undefined) return null;
return Object.assign(V("On a tracé la courbe d'une fonction " + M("f") + " ; les points utiles sont sur le quadrillage. Lis l'image de " + M(N(x1)) + " par " + M("f") + ".", f(x1),
"On part de " + M(N(x1)) + " sur l'axe des abscisses, on va jusqu'à la courbe et on lit l'ordonnée : " + M("f(" + N(x1) + ") = " + N(f(x1))) + ".", "ea-lecture",
[GR("Abscisse de départ, sur l'axe horizontal ?", x1, M(N(x1)) + ".")], [TR(x1, "L'image se lit sur l'axe des ordonnées (vertical).")]), { fig }); }
return Object.assign(V("On a tracé la courbe d'une fonction " + M("f") + " ; les points utiles sont sur le quadrillage. L'équation " + M("f(x) = " + N(cval)) + " a deux solutions : quelle est la plus grande ?", h + dd,
"On trace la droite horizontale d'ordonnée " + M(N(cval)) + " : elle coupe la courbe aux points d'abscisses " + M(N(h - dd)) + " et " + M(N(h + dd)) + ". La plus grande : " + M(N(h + dd)) + ".", "ea-lecture",
[GR("La plus petite solution ?", h - dd, M(N(h - dd)) + ".")], [TR(h - dd, "C'est la plus petite des deux solutions."), TR(cval, "Les solutions se lisent sur l'axe des abscisses (horizontal).")]), { fig }); }),

rt(() => { const n = ri(3, 4), V0 = Array.from({ length: n }, () => ri(6, 19)), C = Array.from({ length: n }, () => ri(1, 4)), S = V0.reduce((s, v, i) => s + v * C[i], 0), W = C.reduce((s, c) => s + c, 0), m = S / W; if (!Number.isInteger(m * 10) || C.every((c) => c === C[0])) return null;
const tm = V0.reduce((s, v) => s + v, 0) / n;
return V(SC + "un élève a obtenu les notes " + V0.map((v, i) => M(v) + " (coefficient " + C[i] + ")").join(", ") + ". Quelle est sa moyenne ?", r6(m),
M("\\frac{" + V0.map((v, i) => v + " \\times " + C[i]).join(" + ") + "}{" + C.join(" + ") + "} = \\frac{" + S + "}{" + W + "} = " + N(r6(m))) + ".", "ea-moyenne",
[GR("Somme des produits note × coefficient ?", S, M(S) + "."), GR("Somme des coefficients ?", W, M(W) + ".")],
[Math.abs(tm - m) > 0.05 ? TR(r6(tm), "C'est la moyenne sans les coefficients ; chaque note compte autant de fois que son coefficient.") : null, TR(r6(S / n), "On divise par la somme des coefficients (" + W + "), pas par le nombre de notes.")].filter(Boolean)); }),
],
3: [

rt(() => { const a = pk([2, 3, 4, 5, 6, 8, 1.5, 2.5]), b = pk([2, 3, 4, 5, 6, 8, 1.2, 2.5]), p = R.nz(-9, 9), q = R.nz(-9, 9), div = R.rand() < 0.4, m0 = div ? a / b : a * b, e0 = div ? p - q : p + q; if (!Number.isInteger(r6(m0 * 100)) || m0 < 0.1) return null;
const sh10 = m0 >= 10 ? 1 : m0 < 1 ? -1 : 0, n = e0 + sh10, man = r6(m0 / 10 ** sh10); if (sh10 === 0 || [0, 1].includes(n)) return null;
const tex = div ? "\\frac{" + N(a) + " \\times 10^{" + p + "}}{" + N(b) + " \\times 10^{" + q + "}}" : "(" + N(a) + " \\times 10^{" + p + "}) \\times (" + N(b) + " \\times 10^{" + q + "})";
return V(SC + "l'écriture scientifique de " + M(tex) + " est " + M(N(man) + " \\times 10^{n}") + ". Quelle est la valeur de " + M("n") + " ?", n,
M(tex + " = " + N(r6(m0)) + " \\times 10^{" + e0 + "} = " + N(man) + " \\times 10^{" + n + "}") + " : " + (sh10 > 0 ? "la mantisse " + N(r6(m0)).replace("{,}", ",") + " dépasse 10, on gagne 1 à l'exposant." : "la mantisse " + N(r6(m0)).replace("{,}", ",") + " est inférieure à 1, on perd 1 à l'exposant."),
"ea-sci", [GR("Exposant avant d'ajuster la mantisse ?", e0, M(e0) + ".")],
[TR(e0, "La mantisse doit être entre 1 et 10 : " + N(r6(m0)).replace("{,}", ",") + (sh10 > 0 ? " = " + N(man).replace("{,}", ",") + " × 10." : " = " + N(man).replace("{,}", ",") + " × 0,1.")), TR(div ? p + q : p * q, div ? "Pour un quotient, on SOUSTRAIT les exposants." : "Pour un produit, on ADDITIONNE les exposants."), TR(e0 - sh10, "Dans quel sens ajuster ? " + (sh10 > 0 ? "24 × 10ⁿ = 2,4 × 10ⁿ⁺¹." : "0,4 × 10ⁿ = 4 × 10ⁿ⁻¹."))]); }),

rt(() => { const b = pk([2, 3, 5]), p = ri(2, 7), q = R.nz(-4, 3), r = ri(3, 9), n = p + q - r; if (n >= 0 || n < -4 || b ** -n > 130) return null; const v = b ** n;
return VF(SC + "donne la valeur de " + M("\\frac{" + pw(b, p) + " \\times " + pw(b, q) + "}{" + pw(b, r) + "}") + " sous forme de fraction.", v,
M("\\frac{" + pw(b, p) + " \\times " + pw(b, q) + "}{" + pw(b, r) + "} = " + b + "^{" + p + " + " + NP(q) + " - " + r + "} = " + b + "^{" + n + "} = \\frac{1}{" + b ** -n + "}") + ".", "ea-puiss3",
[GR("Exposant final " + M("n") + " (" + M(b + "^{n}") + ") ?", n, M(n) + ".")],
[TR(-(b ** -n), "Un exposant négatif ne rend pas le nombre négatif : " + M(b + "^{" + n + "} = \\frac{1}{" + b ** -n + "}") + "."), TR(b * n, "Une puissance n'est pas un produit : " + M(b + "^{" + n + "}") + " ≠ " + b + " × (" + n + ")."), TR(b ** -n, M(b + "^{" + n + "}") + " est l'inverse de " + M(b + "^{" + -n + "}") + ".")]); }),

rt(() => { const [h, bs] = pk([[25, 20], [60, 37.5], [100, 50]]);  const up = R.rand() < 0.5, t = up ? h : bs, w = up ? bs : h;
return V(SC + (up ? "après une hausse" : "après une baisse") + " de " + PC(t) + ", de combien de pourcents faut-il " + (up ? "diminuer" : "augmenter") + " le prix pour revenir au prix de départ ?", w,
"Coefficient " + M(N(r6(1 + (up ? t : -t) / 100))) + " ; son inverse : " + M("\\frac{1}{" + N(r6(1 + (up ? t : -t) / 100)) + "} = " + N(r6(1 + (up ? -w : w) / 100))) + ", soit " + (up ? "une baisse" : "une hausse") + " de " + PC(w) + ".", "ea-reciproque",
[GR("Coefficient multiplicateur de l'évolution réciproque ?", r6(1 + (up ? -w : w) / 100), "L'inverse de " + M(N(r6(1 + (up ? t : -t) / 100))) + ".")],
[TR(t, "Une " + (up ? "baisse" : "hausse") + " de " + t + " % ne compense pas : elle s'applique à un prix " + (up ? "plus grand" : "plus petit") + "."), TR(r6(1 + (up ? -w : w) / 100), "C'est le coefficient ; on demande le pourcentage.")]); }),

rt(() => { const p1 = pk([20, 25, 40, 50, 60, 75, 80]), p2 = pk([10, 20, 25, 30, 40, 50, 60]), v = (p1 * p2) / 100; if (!Number.isInteger(v * 2) || p1 === p2) return null;
const cx = pk([["Dans une entreprise, ", "des salariés sont des femmes", "d'entre elles travaillent à temps partiel", "des salariés sont des femmes à temps partiel"], ["Dans un lycée, ", "des élèves sont en 1re", "d'entre eux ont choisi la spécialité mathématiques", "des élèves du lycée sont en 1re avec la spécialité mathématiques"], ["Dans une ville, ", "des habitants ont un vélo", "d'entre eux l'utilisent pour aller travailler", "des habitants vont travailler à vélo"]]);
return V(SC + lc(cx[0]) + PC(p1) + " " + cx[1] + " ; " + PC(p2) + " " + cx[2] + ". Quel pourcentage " + cx[3] + " ?", v,
"Proportion de proportion : on multiplie, " + M(N(p1 / 100) + " \\times " + N(p2 / 100) + " = " + N(r6(v / 100))) + ", soit " + PC(v) + ".", "ea-propprop",
[GR("Écriture décimale de " + PC(p1) + " ?", p1 / 100, M(N(p1 / 100)) + ".")],
[TR(p1 + p2, "On n'additionne pas : c'est " + p2 + " % de " + p1 + " %."), TR(p2, "C'est la proportion parmi le sous-groupe seulement."), TR(r6(v / 100), "On demande un pourcentage : multiplie par 100.")]); }),

rt(() => { const v = pk([12, 15, 18, 20, 24, 30, 36, 45, 60, 72, 90]), [mn, hf] = pk([[15, 0.25], [20, 1 / 3], [30, 0.5], [40, 2 / 3], [45, 0.75], [12, 0.2], [36, 0.6]]), H = ri(0, 2), t = H + hf, d = r6(v * t); if (!Number.isInteger(r6(d * 10)) || (H === 0 && mn < 20)) return null;
const who = v <= 20 ? pk(["Une cycliste", "Un cycliste"]) : v <= 45 ? pk(["Un bus", "Un cyclomoteur"]) : pk(["Une voiture", "Un car"]);
return V(SC + who.toLowerCase() + " roule à " + M(v + "\\text{ km/h}") + " de moyenne pendant " + (H ? M(H + "\\text{ h }" + mn + "\\text{ min}") : M(mn + "\\text{ min}")) + ". Quelle distance parcourt-" + (/^Une/.test(who) ? "elle" : "il") + " (en km) ?", d,
M(mn + "\\text{ min} = " + F(hf) + "\\text{ h}") + ", donc " + M("d = " + v + " \\times " + (H ? "\\left(" + H + " + " + F(hf) + "\\right)" : F(hf)) + " = " + N(d)) + " km.", "ea-vitesse",
[GR("Durée en heures (fraction acceptée) ?", r6(t), M(F(t)) + " h.")],
[TR(r6(v * (H + mn / 100)), "Une heure fait 60 minutes : " + mn + " min ≠ 0," + mn + " h."), TR(r6(v * (H * 60 + mn)), "La vitesse est en km/h : convertis la durée en heures.")]); }),

rt(() => { const pr = ri(10, 45) / 100, pv = ri(10, 40) / 100, pb = r6(1 - pr - pv); if (pb <= 0.05 || pb === pr || pb === pv) return null; const two = R.rand() < 0.5;
if (two) return V(SC + "dans une urne, on tire une boule au hasard ; elle est rouge avec la probabilité " + M(N(pr)) + ", verte avec la probabilité " + M(N(pv)) + ", et sinon bleue. Quelle est la probabilité de tirer une boule qui n'est pas verte ?", r6(1 - pv),
"Événement contraire : " + M("1 - " + N(pv) + " = " + N(r6(1 - pv))) + " (c'est aussi " + M(N(pr) + " + " + N(pb)) + ").", "ea-proba2",
[GR("Probabilité de tirer une boule bleue ?", pb, M("1 - " + N(pr) + " - " + N(pv) + " = " + N(pb)) + ".")], [TR(pv, "C'est la probabilité de tirer une verte ; on veut le contraire."), TR(pb, "Les rouges aussi ne sont pas vertes.")]);
return V(SC + "dans une urne, on tire une boule au hasard ; elle est rouge avec la probabilité " + M(N(pr)) + ", verte avec la probabilité " + M(N(pv)) + ", et sinon bleue. Quelle est la probabilité de tirer une boule bleue ?", pb,
"La somme des probabilités des issues vaut 1 : " + M("1 - " + N(pr) + " - " + N(pv) + " = " + N(pb)) + ".", "ea-proba2",
[GR("Probabilité de tirer une rouge ou une verte ?", r6(pr + pv), M(N(pr) + " + " + N(pv) + " = " + N(r6(pr + pv))) + ".")], [TR(r6(pr + pv), "C'est la probabilité de « rouge ou verte » ; il reste à prendre le contraire."), TR(r6(1 - pr * pv), "Les issues s'ajoutent, elles ne se multiplient pas.")]); }),
],
};

const AEP = [() => { const p = pk([20, 25, 40]), T = ri(6, 30) * 20, k = pk([[45, 0.75], [30, 0.5], [12, 0.2]]), v = pk([60, 90, 120]), n = pk([8, 10, 12, 20]), m = ri(2, n - 3);
const P0 = (q, parts, hints, sol) => Object.assign(FRX.P(q, parts, hints, sol), { ctx: "ea-serie" });
return P0("Série express d'automatismes, sans calculatrice. Un article coûte " + T + " € ; un trajet de " + k[0] + " min se fait à " + v + " km/h ; une urne contient " + n + " boules dont " + m + " gagnantes.",
[["a) Prix de l'article après une baisse de " + p + " % (en €)", r6(T * (1 - p / 100))], ["b) Longueur du trajet (en km)", r6(v * k[1])], ["c) Probabilité de tirer une boule perdante (fraction acceptée)", (n - m) / n]],
["a) Baisser de " + p + " %, c'est multiplier par " + String(r6(1 - p / 100)).replace(".", ",") + ". b) " + k[0] + " min = " + String(k[1]).replace(".", ",") + " h.", "c) Événement contraire : 1 − " + m + "/" + n + "."],
"a) " + M(T + " \\times " + N(r6(1 - p / 100)) + " = " + N(r6(T * (1 - p / 100)))) + " € ; b) " + M(v + " \\times " + N(k[1]) + " = " + N(r6(v * k[1]))) + " km ; c) " + M("1 - " + Fq(m, n) + " = " + Fi((n - m) / n)) + "."); }];
FRX.reg([{ id: "autoea", theme: "no", label: "Automatismes de l'épreuve anticipée", ex: "\\frac{2}{3} \\div \\frac{4}{9} = \\frac{3}{2}", FR: [11, 0], g: AE,
hint: "Sans calculatrice. Fractions : même dénominateur pour + et −, diviser = multiplier par l'inverse. Puissances : on ajoute les exposants d'un produit. Évolution de t % : coefficient 1 ± t/100, deux évolutions : on multiplie. 1 h = 60 min = 3 600 s.",
comps: ["Fractions, puissances, proportions, coefficients, conversions, probabilités", "Ordre de grandeur, évolutions successives, le tout d'une partie, équations, formules, courbes", "Écriture scientifique, évolution réciproque, proportion de proportion, vitesse, probabilités"],
lesson: ["Automatismes de l'épreuve anticipée", "L'épreuve anticipée de 1re commence par des automatismes sans calculatrice : ceux de seconde, entretenus en 1re.",
"Fractions : \\(\\frac{a}{b} + \\frac{c}{d}\\) se calcule au même dénominateur ; \\(\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}\\). Puissances : \\(a^m \\times a^n = a^{m + n}\\), \\(\\frac{a^m}{a^n} = a^{m - n}\\), \\(a^{-n} = \\frac{1}{a^n}\\). Proportion : partie \\(=\\) proportion \\(\\times\\) tout ; proportion d'une proportion : on multiplie. Évolution de \\(t\\,\\%\\) : on multiplie par \\(1 + \\frac{t}{100}\\) (hausse) ou \\(1 - \\frac{t}{100}\\) (baisse) ; deux évolutions : on multiplie les coefficients ; évolution réciproque : coefficient inverse. Conversions : \\(1\\text{ m/s} = 3{,}6\\text{ km/h}\\), \\(1\\text{ m}^2 = 10\\,000\\text{ cm}^2\\), \\(1\\text{ L} = 1\\,000\\text{ cm}^3\\), \\(45\\text{ min} = 0{,}75\\text{ h}\\). Probabilités : \\(P(\\bar{A}) = 1 - P(A)\\) ; en équiprobabilité, issues favorables sur issues possibles.",
["\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) : \\(1{,}2 \\times 0{,}8 = 0{,}96\\), soit \\(-4\\,\\%\\).", "\\((3 \\times 10^{5}) \\times (4 \\times 10^{-8}) = 12 \\times 10^{-3} = 1{,}2 \\times 10^{-2}\\).", "\\(60\\,\\%\\) des salariés sont des femmes, \\(30\\,\\%\\) d'entre elles à temps partiel : \\(0{,}6 \\times 0{,}3 = 0{,}18\\), soit \\(18\\,\\%\\)."],
"Les pourcentages successifs ne s'additionnent pas, et une baisse de 20 % ne compense pas une hausse de 20 %."],
probs: AEP }]);

if (typeof LESSONS !== "undefined" && typeof L_ === "function" && LESSONS_EXTRA.autoea) LESSONS.autoea = L_(...LESSONS_EXTRA.autoea);
own("autoea", AE,
[["Calcul numérique : fractions, puissances, ordres de grandeur", ["ea-fraction", "ea-puissance", "ea-ordre", "ea-sci", "ea-puiss3"]], ["Proportions, pourcentages et évolutions", ["ea-proportion", "ea-coef", "ea-evol2", "ea-partie-tout", "ea-reciproque", "ea-propprop"]],
["Conversions, formules et équations", ["ea-conversion", "ea-formule", "ea-equation", "ea-vitesse"]], ["Courbes, lecture graphique, statistiques et probabilités", ["ea-proba", "ea-courbe", "ea-lecture", "ea-moyenne", "ea-proba2"]]],
["Fractions, puissances, proportions, coefficients multiplicateurs, conversions, probabilités", "Ordre de grandeur, évolutions successives, le tout d'une partie, équations, formules, courbes, moyenne", "Écriture scientifique, puissances, évolution réciproque, proportion de proportion, vitesse, probabilités"]);


if (typeof REF_FR !== "undefined") {
const AU = { "2nde.AU.02": ["ea-fraction"], "2nde.AU.03": ["ea-puissance", "ea-puiss3", "ea-sci"], "2nde.AU.05": ["ea-ordre"], "2nde.AU.07": ["ea-conversion", "ea-vitesse"], "2nde.AU.10": ["ea-equation"], "2nde.AU.12": ["ea-formule"],
"2nde.AU.13": ["ea-proportion", "ea-propprop"], "2nde.AU.14": ["ea-partie-tout"], "2nde.AU.15": ["ea-coef", "ea-evol2"], "2nde.AU.16": ["ea-lecture"], "2nde.AU.17": ["ea-courbe"], "2nde.AU.25": ["ea-moyenne"], "2nde.AU.28": ["ea-proba", "ea-proba2"], "2nde.AU.29": ["ea-proba2"], "2nde.AU.30": ["ea-proba"],
"1re.AU.03": ["ea-evol2"], "1re.AU.04": ["ea-reciproque"] };
REF_FR.f = REF_FR.f || {};
for (const [c, fs] of Object.entries(AU)) { if (!REF_FR.c.some((r) => r[0] === c)) continue; REF_FR.q[c] = (REF_FR.q[c] || []).filter((x) => x !== "autoea").concat(["autoea"]); REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, { autoea: fs }); }
}
ORDRE.FR = ORDRE.FR || {}; ORDRE_THEME.FR = ORDRE_THEME.FR || {}; ORDRE.FR.autoea = 999; ORDRE_THEME.FR.autoea = "2AU";
}



const GP11 = TRX.GP;
const apCarre = () => { const a = ri(2, 9), h = pk([0.1, 0.01, -0.1, 0.02, -0.01, 0.05]), v = r6(a * a + 2 * a * h);
return V("Soit " + M("f(x) = x^2") + ". En utilisant la tangente en " + M(a) + " (approximation affine " + M("f(a + h) \\approx f(a) + f'(a)\\,h") + "), donne une valeur approchée de " + M("f(" + N(r6(a + h)) + ")") + ".", v,
M("f(" + a + ") = " + a * a) + ", " + M("f'(x) = 2x") + ", " + M("f'(" + a + ") = " + 2 * a) + ", " + M("h = " + N(h)) + " : " + M("f(" + N(r6(a + h)) + ") \\approx " + a * a + " + " + 2 * a + " \\times " + NP(h) + " = " + N(v)) + " (valeur exacte : " + M(N(r6((a + h) * (a + h)))) + ").", "approx-carre",
[GR("Que vaut " + M("f'(" + a + ")") + " ?", 2 * a, M(2 * a) + "."), GR("Que vaut " + M("h") + " ?", h, M(N(h)) + ".")], [TR(r6((a + h) * (a + h)), "C'est la valeur exacte ; on demande l'approximation par la tangente."), TR(r6(a * a + a * h), "f'(" + a + ") = 2 × " + a + " = " + 2 * a + "."), TR(r6(a * a + h), "Multiplie h par f'(" + a + ").")]); };
const apDonnees = () => { const a = ri(-3, 5), fa = pk([1, -1]) * ri(2, 12), m = pk([1, -1]) * ri(2, 9), h = pk([0.1, 0.2, -0.1, 0.05, 0.3]), v = r6(fa + m * h);
return V("Une fonction dérivable " + M("f") + " vérifie " + M("f(" + a + ") = " + fa) + " et " + M("f'(" + a + ") = " + m) + ". Donne une valeur approchée de " + M("f(" + N(r6(a + h)) + ")") + " à l'aide de la tangente en " + M(a) + ".", v,
M("f(a + h) \\approx f(a) + f'(a)\\,h") + " avec " + M("h = " + N(h)) + " : " + M(fa + (m < 0 ? " - " + -m : " + " + m) + " \\times " + NP(h) + " = " + N(v)) + ".", "approx-donnees",
[GR("Que vaut " + M("h") + " ?", h, M(N(r6(a + h)) + " - " + NP(a) + " = " + N(h)) + ".")], [TR(r6(fa + m * (a + h)), "On multiplie f'(a) par h = " + N(h) + ", pas par " + N(r6(a + h)) + "."), TR(r6(m + fa * h), "C'est f'(a) qui multiplie h."), TR(r6(fa - m * h), "Attention au signe : + f'(a) h.")]); };
const apInv = () => { const a = pk([2, 4, 5, 10]), h = pk([0.1, -0.1, 0.2, -0.2]), v = r6(1 / a - h / (a * a));
return V("Soit " + M("f(x) = \\frac{1}{x}") + ". Donne une valeur approchée de " + M("f(" + N(r6(a + h)) + ")") + " à l'aide de la tangente en " + M(a) + " (valeur décimale).", v,
M("f(" + a + ") = " + N(1 / a)) + ", " + M("f'(x) = -\\frac{1}{x^2}") + ", " + M("f'(" + a + ") = " + N(r6(-1 / (a * a)))) + " : " + M("f(" + N(r6(a + h)) + ") \\approx " + N(1 / a) + " + " + NP(r6(-1 / (a * a))) + " \\times " + NP(h) + " = " + N(v)) + " (valeur exacte " + M("\\approx " + N(r6(Math.round(1e5 / (a + h)) / 1e5))) + ").", "approx-inverse",
[GR("Que vaut " + M("f'(" + a + ")") + " ?", r6(-1 / (a * a)), M(N(r6(-1 / (a * a)))) + "."), GR("Que vaut " + M("h") + " ?", h, M(N(h)) + ".")], [TR(r6(1 / a + h / (a * a)), "f'(x) = −1/x² est négative : le signe compte."), TR(r6(1 / a - h), "f'(" + a + ") = −1/" + a * a + ", pas −1.")]); };
plus("tangente", 1, [rt(apCarre), rt(apDonnees)], ["Valeur approchée de f(a + h) par la tangente", ["approx-carre", "approx-donnees"]]);
plus("tangente", 2, [rt(apInv), rt(apDonnees)], ["Valeur approchée de f(a + h) par la tangente", ["approx-inverse", "approx-donnees"]]);
const projCart = (dist) => () => { const [a, b] = pk([[1, 2], [2, 1], [1, -1], [3, 4], [4, -3], [1, 3], [2, -1]]), H = [ri(-4, 4), ri(-4, 4)], t = pk([1, -1, 2, -2]), A = [H[0] + t * a, H[1] + t * b], c = -(a * H[0] + b * H[1]);
if (dist && a * a + b * b !== 25) return null;
const eq = (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "y" + (c ? (c < 0 ? " - " + -c : " + " + c) : "") + " = 0";
if (!c) return null;
if (dist) { const d = Math.abs(t) * 5;
return V("Soit la droite " + M("d : " + eq) + " et le point " + M("A(" + A[0] + " \\,;\\, " + A[1] + ")") + ". Calcule la distance du point " + M("A") + " à la droite " + M("d") + " (longueur " + M("AH") + ", où " + M("H") + " est le projeté orthogonal de " + M("A") + " sur " + M("d") + ").", d,
M("\\vec{n}(" + a + " \\,;\\, " + b + ")") + " est normal à " + M("d") + " : " + M("H = A + t\\,\\vec{n}") + " avec " + M("H \\in d") + " donne " + M("t = " + -t) + ", " + M("H(" + H[0] + " \\,;\\, " + H[1] + ")") + ". " + M("AH = |t|\\,\\|\\vec{n}\\| = " + Math.abs(t) + " \\times 5 = " + d) + ".", "distance-point-droite",
[GP11("Coordonnées de " + M("H") + " (« x ; y ») ?", H, M("H(" + H[0] + " \\,;\\, " + H[1] + ")") + "."), GR("Norme de " + M("\\vec{n}(" + a + " \\,;\\, " + b + ")") + " ?", 5, M("\\sqrt{" + a * a + " + " + b * b + "} = 5") + ".")], [TR(Math.abs(t), "C'est |t| ; la distance vaut |t| × ‖n‖ = " + Math.abs(t) + " × 5."), TR(d * d, "AH² = " + d * d + " : il reste la racine.")]); }
return VP("Soit la droite " + M("d : " + eq) + " et le point " + M("A(" + A[0] + " \\,;\\, " + A[1] + ")") + ". Donne les coordonnées du projeté orthogonal " + M("H") + " de " + M("A") + " sur " + M("d") + " (« x ; y »).", H,
M("\\vec{n}(" + a + " \\,;\\, " + b + ")") + " est normal à " + M("d") + ", donc " + M("H = A + t\\,\\vec{n} = (" + A[0] + " + " + a + "t \\,;\\, " + A[1] + (b < 0 ? " - " + -b : " + " + b) + "t)") + ". " + M("H \\in d") + " : " + M(a + "(" + A[0] + " + " + a + "t)" + (b < 0 ? " - " + -b : " + " + b) + "(" + A[1] + (b < 0 ? " - " + -b : " + " + b) + "t)" + (c < 0 ? " - " + -c : " + " + c) + " = 0") + ", soit " + M("t = " + -t) + " : " + M("H(" + H[0] + " \\,;\\, " + H[1] + ")") + ".", "projete-cartesienne",
[GR("Vecteur normal " + M("\\vec{n}(a \\,;\\, b)") + " : que vaut " + M("a") + " ?", a, M("a = " + a) + "."), GR("Valeur de " + M("t") + " ?", -t, M("t = " + -t) + ".")], [{ v: A, m: "C'est le point A ; H est sur d." }]); };
plus("droitenorm", 2, [rt(projCart(false))], ["Projeté orthogonal sur une droite donnée par une équation cartésienne ; distance", ["projete-cartesienne"]]);
plus("droitenorm", 3, [rt(projCart(true)), rt(projCart(false))], ["Projeté orthogonal sur une droite donnée par une équation cartésienne ; distance", ["distance-point-droite", "projete-cartesienne"]]);
const LOI = () => { const xs = pk([[-2, 0, 1, 3], [0, 1, 2, 5], [-5, 0, 2, 10], [1, 2, 3, 4], [0, 2, 4, 6]]), ps = pk([[0.1, 0.2, 0.3, 0.4], [0.25, 0.25, 0.3, 0.2], [0.4, 0.3, 0.2, 0.1], [0.15, 0.35, 0.3, 0.2], [0.5, 0.1, 0.25, 0.15]]);
return { xs, ps, tab: M("\\begin{array}{c|cccc} x_i & " + xs.map(N).join(" & ") + " \\\\ \\hline P(X = x_i) & " + ps.map(N).join(" & ") + " \\end{array}") }; };
const pxSup = () => { const { xs, ps, tab } = LOI(), k = ri(1, 2), strict = R.rand() < 0.5, idx = xs.map((x, i) => i).filter((i) => (strict ? xs[i] > xs[k] : xs[i] >= xs[k])), v = r6(idx.reduce((s, i) => s + ps[i], 0));
return V("La loi de probabilité d'une variable aléatoire " + M("X") + " est donnée par le tableau : " + tab + " Calcule " + M("P(X " + (strict ? "\\gt" : "\\geqslant") + " " + xs[k] + ")") + ".", v,
M("\\{X " + (strict ? "\\gt" : "\\geqslant") + " " + xs[k] + "\\}") + " = " + idx.map((i) => M("\\{X = " + xs[i] + "\\}")).join(" ou ") + " : " + M(idx.map((i) => N(ps[i])).join(" + ") + " = " + N(v)) + ".", "p-x-sup",
[GR("Combien de valeurs de " + M("X") + " conviennent ?", idx.length, M(idx.length) + ".")], [TR(r6(strict ? v + ps[k] : v - ps[k]), strict ? "« > » exclut la valeur " + xs[k] + "." : "« ⩾ » inclut la valeur " + xs[k] + "."), TR(r6(1 - v), "C'est la probabilité de l'événement contraire.")]); };
const notaQ = () => { const g = ri(2, 6), t = ri(0, 2);
const T = [["{X \\geqslant " + g + "}", "Le joueur gagne au moins " + g + " €.", ["Le joueur gagne au plus " + g + " €.", "Le joueur gagne plus de " + g + " € (strictement).", "La probabilité de gagner est supérieure à " + g + "."]],
["{X \\lt " + g + "}", "Le joueur gagne strictement moins de " + g + " €.", ["Le joueur gagne au moins " + g + " €.", "Le joueur gagne au plus " + g + " € (" + g + " compris).", "La probabilité de gagner est inférieure à " + g + "."]],
["{X \\leqslant " + g + "}", "Le joueur gagne au plus " + g + " €.", ["Le joueur gagne strictement moins de " + g + " €.", "Le joueur gagne au moins " + g + " €.", "La probabilité de gagner vaut au plus " + g + "."]]][t];
const opts = sh([[T[1], true], ...T[2].map((x) => [x, false, "Traduis le symbole : ⩾ « au moins », ⩽ « au plus », < « strictement moins », > « strictement plus » ; X est un gain, pas une probabilité."])]);
return choose("À un jeu, " + M("X") + " désigne le gain (en euros) d'un joueur. Que signifie l'événement " + M("\\" + T[0].slice(0, -1) + "\\}") + " ?", opts, M("\\" + T[0].slice(0, -1) + "\\}") + " : " + T[1].charAt(0).toLowerCase() + T[1].slice(1), "notation-qcm"); };
plus("vaesp", 1, [rt(pxSup), rt(notaQ)], ["Notations {X = a}, {X ⩽ a}, P(X ⩽ a)", ["p-x-sup", "notation-qcm"]]);
plus("vaesp", 2, [rt(pxSup)], ["Notations {X = a}, {X ⩽ a}, P(X ⩽ a)", ["p-x-sup"]]);
const nbExt = () => { let a, b; do { a = ri(-5, 5); b = ri(-5, 5); } while (a === b); const t = ri(0, 3), k = pk([1, 2, -1, 3]), K = k === 1 ? "" : k === -1 ? "-" : k;
const F = ["(x" + sg(-a) + ")(x" + sg(-b) + ")", "(x" + sg(-a) + ")(x" + sg(-b) + ")^2", "(x" + sg(-a) + ")^2(x" + sg(-b) + ")^2", "(x" + sg(-a) + ")^2 + " + ri(1, 5)][t], n = [2, 1, 0, 0][t];
const why = ["f' s'annule et change de signe en " + a + " et en " + b + " : deux extremums locaux.", "f' change de signe en " + a + " (facteur simple) mais pas en " + b + " (carré, positif) : un seul extremum local.", "f' est un produit de carrés, positive : elle ne change jamais de signe, f est croissante, aucun extremum local.", "f' est une somme d'un carré et d'un nombre positif : elle ne s'annule pas, aucun extremum local."][t];
const opts = [0, 1, 2, 3].map((x) => [x === 0 ? "aucun" : x === 1 ? "un seul" : x === 2 ? "deux" : "trois", x === n, x > n ? "Un zéro de f' ne suffit pas : il faut que f' CHANGE de signe (un facteur au carré, ou un carré plus un nombre positif, ne change pas de signe)." : "Compte les valeurs où f' change de signe."]);
return choose("La dérivée d'une fonction " + M("f") + " définie sur " + M("\\mathbb{R}") + " est " + M("f'(x) = " + K + F) + ". Combien " + M("f") + " a-t-elle d'extremums locaux ?", opts, why.replace(/f'/g, M("f'")) + " Un extremum local correspond à un changement de signe de " + M("f'") + ".", "nb-extremums"); };
const ineqMin = () => { const a = pk([1, 2]), c = ri(3, 20), t = ri(0, 1), m = t ? c - 2 * a * a * a : c - a * a;
const f = t ? "x^3 - " + 3 * a * a + "x + " + c : "x^2 - " + 2 * a + "x + " + c, xm = a;
return V("Pour tout réel " + M("x \\geqslant 0") + ", on veut montrer que " + M(f + " \\geqslant m") + ". Quelle est la plus grande valeur possible de " + M("m") + " ? (étudie les variations)", m,
(t ? M("f'(x) = 3x^2 - " + 3 * a * a + " = 3(x - " + a + ")(x + " + a + ")") : M("f'(x) = 2x - " + 2 * a)) + " : sur " + M("[0 \\,;\\, +\\infty[") + ", " + M("f") + " décroît jusqu'à " + M(xm) + " puis croît. Minimum : " + M("f(" + xm + ") = " + m) + ". Donc " + M(f + " \\geqslant " + m) + ", et " + M(m) + " est la meilleure valeur.", "inegalite-minimum",
[GR("En quelle valeur de " + M("x \\geqslant 0") + " la dérivée s'annule-t-elle ?", xm, M(xm) + "."), GR("Minimum de " + M("f") + " ?", m, M(m) + ".")], [TR(c, "f(0) = " + c + " n'est pas le minimum : f décroît d'abord."), TR(xm, "C'est l'abscisse du minimum ; on demande sa valeur f(" + xm + ").")]); };
plus("variations", 2, [rt(nbExt)], ["Extremums et signe de f' ; inégalité par les variations", ["nb-extremums"]]);
plus("variations", 3, [rt(ineqMin), rt(nbExt)], ["Extremums et signe de f' ; inégalité par les variations", ["inegalite-minimum", "nb-extremums"]]);
const sgTri = () => { let r1, r2; do { r1 = ri(-6, 5); r2 = ri(-5, 7); } while (r2 <= r1); const a = pk([1, 2, 3, -1, -2]), neg = R.rand() < 0.5, A = a === 1 ? "" : a === -1 ? "-" : a;
const inside = (a > 0) === neg;
const I1 = M("]" + r1 + " \\,;\\, " + r2 + "["), I2 = M("]-\\infty \\,;\\, " + r1 + "[ \\cup ]" + r2 + " \\,;\\, +\\infty[");
const opts = sh([[I1, inside, "Le trinôme est du signe de a à l'extérieur des racines, du signe contraire entre elles."], [I2, !inside, "Le trinôme est du signe de a à l'extérieur des racines, du signe contraire entre elles."], [M("]-\\infty \\,;\\, " + r1 + "["), false, "Il y a deux racines : regarde les deux côtés."], [M("]" + r1 + " \\,;\\, +\\infty["), false, "Le signe change en " + r1 + " et en " + r2 + "."]]);
return choose("Sur quel ensemble le trinôme " + M(A + "(x" + sg(-r1) + ")(x" + sg(-r2) + ")") + " est-il strictement " + (neg ? "négatif" : "positif") + " ?", opts,
"Racines " + M(r1) + " et " + M(r2) + ", coefficient " + M("a = " + a) + (a > 0 ? " positif" : " négatif") + " : le trinôme est du signe de " + M("a") + " à l'extérieur des racines, du signe contraire entre elles. Il est " + (neg ? "négatif" : "positif") + " sur " + (inside ? I1 : I2) + ".", "signe-trinome-qcm"); };
const borneI = () => { let r1, r2; do { r1 = ri(-7, 4); r2 = ri(-3, 9); } while (r2 - r1 < 2); const a = pk([1, 2, -1]), b = -a * (r1 + r2), c = a * r1 * r2, up = R.rand() < 0.5, A = a === 1 ? "" : a === -1 ? "-" : a;
const ineq = a > 0 ? "\\lt 0" : "\\gt 0", v = up ? r2 : r1;
if ([Math.abs(b), Math.abs(c), Math.abs(a)].includes(Math.abs(v))) return null;
return V("L'ensemble des solutions de " + M(A + "x^2" + (b ? sg(b) + "x" : "") + (c ? sg(c) : "") + " " + ineq) + " est un intervalle " + M("]\\alpha \\,;\\, \\beta[") + ". Donne " + M(up ? "\\beta" : "\\alpha") + ".", v,
M("\\Delta = " + NP(b) + "^2 - 4 \\times " + NP(a) + " \\times " + NP(c) + " = " + (b * b - 4 * a * c)) + " ; racines " + M(r1) + " et " + M(r2) + ". Le trinôme est du signe contraire de " + M("a = " + a) + " entre les racines : solutions " + M("]" + r1 + " \\,;\\, " + r2 + "[") + ", donc " + M((up ? "\\beta = " : "\\alpha = ") + v) + ".", "borne-intervalle",
[GR("Que vaut " + M("\\Delta") + " ?", b * b - 4 * a * c, M(b * b - 4 * a * c) + "."), GR("Plus petite racine ?", r1, M(r1) + ".")], [TR(up ? r1 : r2, "C'est l'autre borne."), TR(-v, "Racines de a(x − x₁)(x − x₂) : attention aux signes.")]); };
plus("ineq2", 1, [rt(sgTri)], ["Signe d'un trinôme factorisé ; intervalle des solutions", ["signe-trinome-qcm"]]);
plus("ineq2", 2, [rt(borneI), rt(sgTri)], ["Signe d'un trinôme factorisé ; intervalle des solutions", ["borne-intervalle", "signe-trinome-qcm"]]);

if (typeof REF_FR !== "undefined") {
const F = {
"1re.AU.05": { "eq2": ["a-moins-x", "carre-nul1", "construire1", "deux-facteurs", "facteur-frac", "x-facteur", "carre-nul", "construire-eq", "difference-carres", "erreur", "facteur-positif", "ramener-x", "trois-facteurs", "carre-ramener", "construire", "pas-zero", "simplifier-interdit", "trois-mix"], "eq2fact": ["diffcarres1", "direct", "direct-frac", "direct-plus", "evidence", "carre-egal", "carre-parfait", "evidence-frac", "ramener-zero", "carres-egaux", "facteur-commun", "facteur-num"] },
"1re.AU.06": { "affzero": ["signe+", "signe-", "zerofrac", "produit", "produit-negatif", "large", "factoriser", "fg"], "ineq2": ["produit", "diff-carres", "carre-borne", "signe-trinome-qcm"], "eq2": ["facteur-positif"] },
"1re.AL.07": { "ineq2": ["produit", "coef-a", "diff-carres", "carre-borne", "carre-parfait", "erreur", "f-g", "compte-entiers", "rectangle", "delta-negatif", "signe-trinome-qcm", "borne-intervalle"], "affzero": ["produit", "produit-negatif", "factoriser", "quotient", "quotient-negatif", "develop", "ramener", "trottinette"] },
"1re.GE.06": { "cercle": ["cercle-eq", "cercle-passe", "cercle-diametre", "cercle-position", "cercle-droite", "cercle-axe"] },
"1re.GE.07": { "cercle": ["cercle-centre", "cercle-rayon", "cercle-dev", "cercle-dev-centre", "cercle-nature"] },
"1re.GE.08": { "cercle": ["cercle-position", "cercle-droite", "cercle-axe", "cercle-diametre"], "droitenorm": ["mediatrice", "hauteur", "tangente-cercle", "perpendiculaire", "distance-point-droite"], "pscal": ["coordonnees", "nature-uv-plan", "orthogonal", "norme-angle"] },
"1re.AU.16": { "probcond": ["arbre-conditionnelle", "arbre-contraire-conditionnelle", "arbre-inter", "arbre-intersection", "case-manquante", "conditionnelle", "marginale", "pab-tableau", "pba-tableau"], "condbayes": ["arbre-contraire", "arbre-produit", "boulangerie-cond", "depistage-cond", "lycee-cond", "ski-cond", "usine-cond", "tableau-colonne-lunettes", "tableau-colonne-sport", "tableau-colonne-transport", "tableau-lunettes", "tableau-sport", "tableau-transport"] },
"1re.AU.17": { "probcond": ["definition", "pab-tableau", "pba-tableau", "arbre-inter", "faux-positifs"], "condbayes": ["definition", "definition-b", "depistage-inverse", "lycee-inverse", "retard-inverse", "usine-inverse"] },
"1re.SP.01": { "probcond": ["arbre-totale", "faux-positifs"], "condbayes": ["probas-totales-defaut", "probas-totales-retard", "probas-totales-tennis", "boulangerie-totales", "depistage-totales", "retard-totales", "ski-totales", "usine-totales", "urne-second", "depistage", "retard", "ski", "usine", "boulangerie-retrouver", "depistage-retrouver", "retard-retrouver", "usine-retrouver", "machines-ampoules", "machines-pièces", "machines-téléphones", "trois-machines", "test-allergie", "test-maladie", "test-virus"] },
"1re.SP.02": { "condbayes": ["independance-inter", "independance-union", "independance-inconnue"] },
"1re.GE.04": { "droitenorm": ["normal-c", "normal-m", "directeur", "mediatrice", "perpendiculaire", "hauteur", "tangente-cercle"] },
"1re.GE.05": { "droitenorm": ["projete", "projete-directeur", "projete-cartesienne", "distance-point-droite"] },
"1re.AU.11": { "droites": ["b-lu", "expression-lue", "graphe", "pente", "vecteur-directeur", "cartesienne-reduite"] },
"1re.AU.12": { "droites": ["pente", "pente-fraction", "point-sur-droite", "parallele", "systeme", "bougie", "taxi"] },
"1re.AL.09": { "trinfact": ["coef-a", "discriminant", "zero-fraction", "deux-fractions", "double-coef", "double", "unitaire", "zeros"], "eq2fact": ["trinome-simple", "trinome", "methode", "carre-desordre", "erreur", "frac-coef"], "eq2disc": ["viete", "racines", "racines-a", "developper"] },
"1re.AL.08": { "trinfact": ["reconstruire", "zeros", "unitaire", "coef-a", "double"] },
"1re.AL.10": { "eq2disc": ["delta", "delta-negatif", "formule-entiers", "nb-solutions", "ramener1", "delta-nul", "formule-a", "parametre-b", "ramener", "parametre", "parametre-a"], "f2formes": ["canon-dev", "fact-sommet", "lire-k", "sommet-canon", "fact-k", "canon-zeros", "fact-dev", "canonique-lue"], "optim": ["cout", "recette", "rect", "benefice", "jet", "nombres", "vertical", "prix", "verger", "sommet-x", "sommet-canon", "sommet-frac"], "f2": ["zeros", "zeros-lus", "ordonnee", "equation-a", "a-sommet-point", "a-zeros-f0", "zeros-sommet", "tangent-axe"] },
"1re.AN.10": { "variations": ["racine-double", "cubique-symetrique"], "f2": ["max", "min", "sommet-canon", "sommet-lu", "axe-sym", "canonique-lue", "sommet-dev", "sommet-frac"], "f2formes": ["axe-sym", "sommet-canon", "fact-sommet", "sommet-frac"] },
"1re.AN.14": { "expderiv": ["modele-valeur", "decroissance-cafe", "decroissance-radioactif", "decroissance-medicament"], "suitegeo": ["capital", "decote", "medicament", "radio", "commune", "glacier", "lac", "placements"] },
"1re.AN.12": { "expderiv": ["eax", "somme", "produit", "tangente-0", "valeur-0", "minimum", "extremums-trinome", "maximum-valeur", "maximum-x"] },
"1re.AN.13": { "expderiv": ["modele-valeur", "valeur-0", "decroissance-cafe", "decroissance-radioactif", "decroissance-medicament"] },
"1re.AU.08": { "lectgraph": ["lire-antecedent", "nb-solutions", "nb-zeros", "zero", "f-egal-g", "f-sup-g", "f-de-f"] },
"1re.AU.09": { "lectgraph": ["signe-graph", "decroissance", "variations", "valeur-max", "valeur-min", "max-local", "min-intervalle"] },
"1re.AU.13": { "lectgraph": ["valeur-max", "valeur-min", "lire-antecedent"], "quartiles": ["lecture-boite", "boite"], "stats": ["mediane-tableau", "mode-20"] },
"1re.AU.14": { "lectgraph": ["variations", "signe-graph"], "quartiles": ["boite", "lecture-boite", "valeur-extreme"] },
"1re.AU.15": { "stats": ["decalage-moyenne", "mediane-impair", "mediane-pair", "mediane-tableau", "note-manquante-20", "ponderee-20", "ecart-type", "transformation", "decalage-sigma"], "quartiles": ["etendue", "mediane-paire", "q1", "quartile-Q1", "quartile-Q3", "mediane-effectifs", "salaires", "eiq", "eiq-15", "mediane-ajout"] },
"1re.AN.02": { "nbderive": ["vitesse-instantanee", "pente-parabole", "derivee-nulle", "tangente-lue"], "tangente": ["donnees", "point-pente", "tangente-qcm-formule"] },
"1re.AN.03": { "nbderive": ["tangente-lue", "eq-tangente-val", "taux-h", "definition-x2", "definition-x2b", "definition-inverse", "pente-parabole", "derivee-nulle"] },
"1re.AN.04": { "tangente": ["donnees", "ordonnee-origine", "parabole", "tangente-qcm-formule", "cubique", "hyperbole", "point-pente", "tangentes-origine"] },
"1re.AN.05": { "tangente": ["approx-racine", "approx-carre", "approx-donnees", "approx-inverse"] },
"1re.AN.08": { "optim": ["cout", "recette", "rect", "benefice", "jet", "nombres", "vertical", "prix", "verger"] },
"1re.AN.09": { "variations": ["somme-inverse-val", "somme-inverse-abs", "parametre-extremum", "inegalite-minimum"], "posrelc": ["affine-diff", "intersection", "parabole-droite", "x2-droite", "deux-paraboles", "parametre-m", "cubique-signe", "tangente-recoupe"] },
"1re.AN.07": { "variations": ["cubique-symetrique", "decroissance", "racine-double", "cubique-max", "degre4", "parametre-extremum", "rationnelle-min", "somme-inverse-val", "nb-extremums"] },
"1re.SP.03": { "probarbre": ["urne-deux-couleurs", "urne-sans-remise", "deux-urnes-de", "deux-urnes-piece", "second-tirage", "trois-meme-couleur", "serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau", "exactement-une"] },
"1re.SP.04": { "probarbre": ["bernoulli-aucun", "bernoulli-tous", "bernoulli-au-moins", "bernoulli-exactement", "premier-succes-archere", "premier-succes-basket", "premier-succes-de", "au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines"] },
"1re.GE.01": { "pscal": ["orthogonal", "norme-angle", "cosinus", "al-kashi", "norme-somme", "nature-uv-plan"] },
"1re.GE.02": { "pscal": ["coordonnees", "projection", "polarisation", "developper", "projete"] },
"1re.GE.03": { "pscal": ["al-kashi", "cosinus", "projete", "orthogonal", "norme-somme"] },
"1re.AL.01": { "suitedef": ["explicite", "explicite-quotient", "recurrence", "recurrence-n", "motif", "difference", "puissance", "sens-variation"] },
"1re.AL.02": { "suitedef": ["cerfs", "mediatheque", "asso", "motif"], "suitearith": ["club", "livret", "plante", "citerne", "forfaits", "stock"], "suitegeo": ["capital", "decote", "medicament", "radio", "commune", "glacier", "lac", "placements"] },
"1re.AL.03": { "suitedef": ["explicite", "explicite-quotient", "recurrence", "recurrence-n", "puissance", "algo-seuil", "point-fixe"], "suitearith": ["u0-r", "u1-r", "deux-termes", "graphique"], "suitegeo": ["u0-q", "u1-q", "retour-u0"] },
"1re.AL.04": { "suitearith": ["formule-u0", "formule-u1", "rang", "u0-deux-termes", "systeme", "u0-r", "u1-r", "deux-termes"], "suitegeo": ["formule-geo", "q-deux-termes", "u0-q-positive", "taux-raison", "u0-q", "u1-q"] },
"1re.AL.05": { "suitearith": ["club", "livret", "plante", "citerne", "forfaits", "stock"], "suitegeo": ["capital", "decote", "medicament", "radio", "commune", "glacier", "lac", "placements", "taux-raison"] },
"1re.AL.06": { "suitedef": ["conjecture-limite", "point-fixe", "algo-seuil"] },
"1re.AU.01": { "tauxevol": ["hausse", "baisse", "avant-hausse", "avant-baisse", "taux-vers-cm", "valeur-initiale", "quotidien", "repetees"] },
"1re.AU.02": { "tauxevol": ["taux-deux-valeurs", "cm-vers-taux", "taux", "quotient", "erreur", "pourcentage-de-pourcentage", "taux-inconnu"] },
"1re.AN.15": { "trigrad": ["point", "deg-rad", "rad-deg", "mesure-principale", "associe-quadrant"] },
"1re.AN.16": { "trigrad": ["associe-cos", "associe-sin", "valeur-cos", "valeur-sin", "lecture-cos", "lecture-sin", "pythagore-cos", "pythagore-sin", "somme", "associe-quadrant"] },
"1re.SP.05": { "vaesp": ["p-x-inf", "loi-manquante", "p-x-sup", "notation-qcm"] },
"1re.SP.06": { "vaesp": ["jeu-de", "kermesse", "urne-esperance", "ecart-type-ticket"] },
"1re.SP.07": { "vaesp": ["loi-manquante", "p-x-inf", "jeu-de", "valeur-inconnue", "p-x-sup"] },
"1re.SP.08": { "vaesp": ["esperance", "variance", "ecart-type", "lineaire-E", "lineaire-V", "transformation-E", "transformation-s", "ecart-type-ticket"] },
"1re.SP.09": { "vaesp": ["jeu-equitable", "urne-equitable", "kermesse", "urne-esperance", "valeur-inconnue"] },
};
const Q = {};
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}




globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 11: ["pct", "puiss", "fracops", "pctvar", "fimg", "ineq1", "compdiff", "probtot", "varalea"] });

globalThis.FR_THEME_G = Object.assign(globalThis.FR_THEME_G || {}, { 11: { autoea: "2AU", tauxevol: "2AU", eq2: "2AU", affzero: "2AU", distrib: "2AU", idrem: "2AU", factor: "2AU", lectgraph: "2AU", tabvar: "2AU", droites: "2AU", stats: "2AU", quartiles: "2AU", probcond: "2AU" } });
globalThis.NOFR11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
globalThis.TECH11 = T11; globalThis.COMPS11 = C11;
globalThis.PRETFR11 = (globalThis.PRETFR11 || []).concat(Object.keys(L11).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[11]) for (const id of Object.keys(L11)) delete UPFR[11][id];
for (const id of Object.keys(L11)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L11[id][lv]) continue; const f = () => NOFR11(id, lv); f.fr = [11]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined" && T11[id] && T11[id].length) getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined" && C11[id]) getter(COMPS, id, C11[id]); }
})();

