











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
const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E11 = globalThis.__E11 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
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
[GR("Discriminant de l'équation " + F + " = " + G + " ?", D, M("\\Delta = " + D) + ".")]); };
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
sh([["La fonction " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = " + c) + ".", true], ["La fonction " + M("f") + " est " + (neg ? "croissante" : "décroissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = " + c) + ".", false, "Regarde le signe de f'(t) = " + (neg ? "−" : "") + D0(k * c) + " e^(" + (neg ? "−" : "") + D0(k) + "t)."], ["La fonction " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " sur " + M("\\mathbb{R}") + " et " + M("f(0) = 0") + ".", false, "e⁰ = 1."], ["La courbe de " + M("f") + " coupe l'axe des abscisses.", false, "Une exponentielle est toujours strictement positive."]]),
M("f'(t) = " + (neg ? "-" : "") + N(r6(k * c)) + "\\mathrm{e}^{" + K + "}") + " est " + (neg ? "négative" : "positive") + " (l'exponentielle est strictement positive) : " + M("f") + " est " + (neg ? "décroissante" : "croissante") + " ; " + M("f(0) = " + c + " \\times \\mathrm{e}^0 = " + c) + ".", "exp-kt",
[GR("Valeur de f(0) ?", c, M("\\mathrm{e}^0 = 1") + ", donc " + M("f(0) = " + c) + ".")]); };
const D0 = (v) => String(r6(v)).replace(".", ",");
const modVal = () => { const t = pk([["Une population de bactéries", "N", pk([500, 800, 1200]), pk([0.1, 0.2, 0.3]), "h", "heures", "bactéries"], ["La masse d'un échantillon radioactif", "m", pk([200, 400, 50]), -pk([0.05, 0.1, 0.2]), "ans", "ans", "grammes"], ["L'écart de température entre un café et la pièce", "T", pk([60, 70, 80]), -pk([0.1, 0.15, 0.2]), "min", "minutes", "degrés"]]),
[lab, X, x0, k, u, uu, unit] = t, tt = pk([2, 3, 5, 8]), v = x0 * Math.exp(k * tt);
return VR(lab + " est modélisée par " + M(X + "(t) = " + x0 + "\\,\\mathrm{e}^{" + N(k) + "t}") + ", " + M("t") + " en " + uu + ". Calcule " + M(X + "(" + tt + ")") + " (en " + unit + ", arrondi à l'unité).", v, 1, M(X + "(" + tt + ") = " + x0 + "\\,\\mathrm{e}^{" + N(r6(k * tt)) + "} \\approx " + N(Math.round(v))) + ".", "modele-valeur",
[GR("Exposant k × t ?", r6(k * tt), M(N(k) + " \\times " + tt + " = " + N(r6(k * tt))) + ".")], [TR(Math.round(x0 * (1 + k * tt)), "On calcule e^(kt) à la calculatrice, pas 1 + kt."), TR(Math.round(x0 * Math.exp(k) * tt), "L'exposant est k × t.")]); };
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
[GR("x_A − x_Ω ?", dx, M(dx) + "."), GR("y_A − y_Ω ?", dy, M(dy) + "."), GR("k = ΩA² ?", k, M(k) + ".")], [TR(Math.abs(dx) + Math.abs(dy), "On additionne les CARRÉS des écarts."), TR(Math.sqrt(k), "k est le carré du rayon.")]); };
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




globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 11: ["pct", "puiss", "fracops", "pctvar", "fimg", "ineq1", "compdiff", "probtot", "varalea"] });

globalThis.FR_THEME_G = Object.assign(globalThis.FR_THEME_G || {}, { 11: { tauxevol: "2AU", eq2: "2AU", affzero: "2AU", distrib: "2AU", idrem: "2AU", factor: "2AU", lectgraph: "2AU", tabvar: "2AU", droites: "2AU", stats: "2AU", quartiles: "2AU", probcond: "2AU" } });
globalThis.NOFR11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
globalThis.TECH11 = T11; globalThis.COMPS11 = C11;
globalThis.PRETFR11 = (globalThis.PRETFR11 || []).concat(Object.keys(L11).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[11]) for (const id of Object.keys(L11)) delete UPFR[11][id];
for (const id of Object.keys(L11)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L11[id][lv]) continue; const f = () => NOFR11(id, lv); f.fr = [11]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined" && T11[id] && T11[id].length) getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined" && C11[id]) getter(COMPS, id, C11[id]); }
})();

