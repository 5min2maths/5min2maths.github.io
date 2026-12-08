
(function () {
if (typeof ACTIVE === "undefined" || !window.AMP34H) return;
const { nb, n0, clamp, svg, T, Tx, L, plain, tu, dot, hunt, hunt0, W, guide } = window.AMP34H;
Object.assign(ACTIVE, {

eqbic: {

retiens: { regle: "Bicarrée \\(ax^4 + bx^2 + c = 0\\) : on pose \\(X = x^2\\), on résout \\(aX^2 + bX + c = 0\\), puis on revient à \\(x\\) (\\(x^2 = X\\)). Une valeur \\(X < 0\\) est rejetée : un carré n'est jamais négatif.", exemple: ["\\(x^4 - 10x^2 + 9 = 0\\) : \\(X = 1\\) ou \\(9\\), \\(S = \\{-3 ; -1 ; 1 ; 3\\}\\)", "\\(x^4 + 3x^2 - 4 = 0\\) : \\(X = 1\\) ou \\(X = -4\\) (rejetée), \\(S = \\{-1 ; 1\\}\\)"], piege: "N'oublie pas de revenir à \\(x\\) : \\(X = 9\\) donne deux solutions, \\(x = 3\\) et \\(x = -3\\)." },
predict: { q: "Dans \\(x^4 - 13x^2 + 36 = 0\\), on pose \\(X = x^2\\). On obtient…", choices: ["\\(X^2 - 13X + 36 = 0\\)", "\\(X - 13X + 36 = 0\\)", "\\(X^4 - 13X + 36 = 0\\)"], good: 0,
why: "x⁴ = (x²)² = X² : l'équation de degré 4 devient une équation du 2e degré en X, qu'on sait résoudre." },
defis: ["\\(x^4 - 10x^2 + 9 = 0\\) : avec \\(X = x^2\\), on trouve \\(X = 1\\) ou \\(X = 9\\). Quelle est la plus grande solution \\(x\\) ?", "\\(x^4 + 3x^2 - 4 = 0\\) : combien de solutions réelles \\(x\\) ?"],
play: guide(["On revient à x : x² = 1 ou x² = 9, donc x = ±1 ou x = ±3", "X² + 3X − 4 = (X − 1)(X + 4) : X = 1 ou X = −4 ; puis x² = X"],
[W(3, "x² = 9 donne x = 3 ou x = −3, et x² = 1 donne x = 1 ou x = −1 : S = {−3 ; −1 ; 1 ; 3}. La plus grande : 3."),
W(2, "X = 1 donne x = 1 ou x = −1 ; X = −4 est rejetée, car un carré x² n'est jamais négatif. Deux solutions.")]),
},
eqirrmp: {

retiens: { regle: "1. Isoler la racine. 2. Élever au carré et résoudre. 3. Vérifier chaque solution dans l'équation de départ : élever au carré peut ajouter des solutions parasites.", exemple: ["\\(\\sqrt{2x + 1} = 5\\) : \\(2x + 1 = 25\\), \\(x = 12\\)", "\\(\\sqrt{x + 7} = x + 1\\) : \\(x^2 + x - 6 = 0\\), \\(x = 2\\) ou \\(x = -3\\) (parasite) ; \\(S = \\{2\\}\\)"], piege: "Une solution de l'équation élevée au carré n'est pas forcément une solution : \\(x = -3\\) donne \\(\\sqrt{4} = 2\\), mais \\(-3 + 1 = -2\\)." },
predict: { q: "\\(\\sqrt{x + 3} = x - 3\\). En élevant au carré, on trouve \\(x = 1\\) ou \\(x = 6\\). Les solutions de l'équation sont…", choices: ["6 seulement", "1 et 6", "1 seulement"], good: 0,
why: "On vérifie dans l'équation de départ : x = 6 donne √9 = 3 et 6 − 3 = 3 ✓ ; x = 1 donne √4 = 2, mais 1 − 3 = −2 ✗. Élever au carré a ajouté une solution parasite, 1." },
defis: ["Résous \\(\\sqrt{2x + 1} = 5\\).", "Résous \\(\\sqrt{x + 7} = x + 1\\) : élève au carré, résous, puis vérifie. Quelle est la solution ?"],
play: guide(["On élève au carré : 2x + 1 = 25", "x + 7 = (x + 1)² = x² + 2x + 1, donc x² + x − 6 = 0 : x = 2 ou x = −3. Vérifie les deux"],
[W(12, "2x + 1 = 25, donc x = 12. Vérification : √25 = 5 ✓."),
W(2, "x = 2 : √9 = 3 et 2 + 1 = 3 ✓. x = −3 : √4 = 2, mais −3 + 1 = −2 ✗ (solution parasite). S = {2}.")]),
},
eqratmp: {

retiens: { regle: "1. Valeurs interdites : celles qui annulent un dénominateur. 2. Multiplier les deux membres par le dénominateur. 3. Résoudre l'équation obtenue. 4. Rejeter les solutions interdites.", exemple: ["\\(\\frac{6}{x - 1} = 3\\) : \\(6 = 3(x - 1)\\), \\(x = 3\\) (pas interdite)", "Robinets : \\(\\frac{1}{6} + \\frac{1}{t} = \\frac{1}{4}\\), donc \\(t = 12\\) h"] },
predict: { q: "\\(\\dfrac{x}{x - 2} = \\dfrac{2}{x - 2}\\). Le nombre \\(x = 2\\) est-il solution ?", choices: ["Non : 2 est une valeur interdite", "Oui", "Oui, c'est la seule solution"], good: 0,
why: "Pour x = 2, le dénominateur x − 2 vaut 0 : les fractions n'existent pas. En multipliant, on trouve x = 2, mais il faut la rejeter : l'équation n'a pas de solution." },
defis: ["Résous \\(\\dfrac{6}{x - 1} = 3\\).", "Le robinet A remplit un bassin en 6 h. Avec le robinet B, les deux ensemble le remplissent en 4 h. Combien d'heures faut-il au robinet B seul ?"],
play: guide(["Valeur interdite : 1. On multiplie par (x − 1) : 6 = 3(x − 1)", "En 1 h, A remplit 1/6 du bassin, B en remplit 1/t, ensemble 1/4 : 1/6 + 1/t = 1/4"],
[W(3, "6 = 3x − 3, donc x = 3 (ce n'est pas la valeur interdite 1). Vérification : 6 ÷ 2 = 3 ✓."),
W(12, "1/t = 1/4 − 1/6 = 3/12 − 2/12 = 1/12, donc t = 12 h.")]),
},

puisrat: {

retiens: { regle: "\\(\\sqrt[q]{a} = a^{\\frac{1}{q}}\\) et \\(\\sqrt[q]{a^p} = a^{\\frac{p}{q}}\\) (\\(a > 0\\)) : on prend la racine, puis la puissance. \\(a^{-r} = \\frac{1}{a^r}\\).", exemple: ["\\(8^{\\frac{1}{3}} = \\sqrt[3]{8} = 2\\)", "\\(16^{\\frac{3}{4}} = 2^3 = 8\\)", "\\(9^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{9}} = \\frac{1}{3}\\)"] },
predict: { q: "\\(8^{\\frac{1}{3}}\\) vaut…", choices: ["2", "8/3", "24"], good: 0,
why: "L'exposant 1/3 est la racine cubique : 8 puissance 1/3 = ∛8 = 2, car 2³ = 8. Ce n'est ni 8 ÷ 3, ni 8 · 3." },
defis: ["Calcule \\(16^{\\frac{3}{4}}\\).", "Calcule \\(9^{-\\frac{1}{2}}\\) (fraction acceptée)."],
play: guide(["16 puissance 3/4 = (racine 4e de 16)³", "L'exposant négatif donne l'inverse : 9 puissance −1/2 = 1 ÷ 9 puissance 1/2 = 1 ÷ √9"],
[W(8, "La racine 4e de 16 vaut 2 (2⁴ = 16), puis 2³ = 8."),
W(1 / 3, "√9 = 3, puis l'inverse : 1/3. Un exposant négatif donne un inverse, pas un nombre négatif.")]),
},
logdef: {

retiens: { regle: "Pour \\(b > 0\\), \\(b \\ne 1\\) et \\(N > 0\\) : \\(\\log_b N = x \\iff b^x = N\\) (« \\(b\\) à quelle puissance donne \\(N\\) ? »). \\(\\log\\) (sans base) est le logarithme en base 10. Un logarithme peut être négatif, mais pas son argument.", exemple: ["\\(\\log_3 81 = 4\\) car \\(3^4 = 81\\)", "\\(\\log 0{,}001 = -3\\) car \\(0{,}001 = 10^{-3}\\)"] },
predict: { q: "\\(\\log_2 8\\) vaut…", choices: ["3", "4", "16"], good: 0,
why: "log₂ 8 répond à la question « 2 à quelle puissance donne 8 ? » : 2³ = 8, donc log₂ 8 = 3. (4, c'est 8 ÷ 2 : le logarithme est un exposant.)" },
defis: ["Calcule \\(\\log_3 81\\).", "Calcule \\(\\log 0{,}001\\) (logarithme en base 10)."],
play: guide(["3 à quelle puissance donne 81 ?", "0,001 = 1/1000 = 10 à quelle puissance ?"],
[W(4, "3⁴ = 81, donc log₃ 81 = 4."),
W(-3, "0,001 = 10⁻³, donc log 0,001 = −3. Un logarithme peut être négatif (mais pas son argument).")]),
},
logprop: {

retiens: { regle: "\\(\\log(ab) = \\log a + \\log b\\) et \\(\\log(a^n) = n \\log a\\).", exemple: ["\\(\\log 50 + \\log 2 = \\log 100 = 2\\)", "\\(\\log 8 + 3\\log 5 = \\log 8 + \\log 125 = \\log 1000 = 3\\)", "\\(\\log 16 = 4\\log 2 \\approx 1{,}204\\)"] },
predict: { q: "\\(\\log 50 + \\log 2\\) vaut…", choices: ["2", "\\(\\log 52\\)", "100"], good: 0,
why: "log a + log b = log(ab) : log 50 + log 2 = log(50 · 2) = log 100 = 2. La somme des logarithmes est le logarithme du produit, pas de la somme." },
defis: ["Calcule \\(\\log 8 + 3\\log 5\\) (indice : \\(3\\log 5 = \\log 5^3\\)).", "On sait que \\(\\log 2 \\approx 0{,}301\\). Calcule \\(\\log 16\\) avec cette valeur."],
play: guide(["3 log 5 = log 125, puis log 8 + log 125 = log(8 · 125)", "16 = 2⁴, donc log 16 = 4 log 2"],
[W(3, "log 8 + log 125 = log 1000 = 3."),
W(1.204, "log 16 = 4 · log 2 ≈ 4 · 0,301 = 1,204.")]),
},

eqexp: {

retiens: { regle: "Si les deux membres s'écrivent avec la même base : \\(b^A = b^B \\iff A = B\\). Sinon, on prend le logarithme : \\(b^x = c \\iff x = \\frac{\\log c}{\\log b}\\).", piege: "Écris d'abord les deux membres avec la même base (\\(27 = 3^3\\), \\(16 = 2^4\\)) avant d'égaler les exposants." },
predict: { q: "\\(2^{x + 1} = 16\\). Que vaut \\(x\\) ?", choices: ["3", "7", "8"], good: 0,
why: "16 = 2⁴ : les deux membres ont la même base 2, donc les exposants sont égaux : x + 1 = 4 et x = 3." },
defis: ["Résous \\(3^{2x - 1} = 27\\).", "Résous \\(2^x = 5\\) : \\(x = \\dfrac{\\log 5}{\\log 2}\\). Donne \\(x\\) au centième."],
play: guide(["27 = 3³ : même base, donc 2x − 1 = 3", "Calculatrice : log 5 ÷ log 2, puis arrondis au centième"],
[W(2, "2x − 1 = 3, donc x = 2. Vérification : 3³ = 27 ✓."),
W(2.32, "log 5 ÷ log 2 ≈ 0,699 ÷ 0,301 ≈ 2,32. Vérification : 2 puissance 2,32 ≈ 5 ✓.")]),
},
eqlog: {

retiens: { regle: "1. Domaine : chaque argument de logarithme doit être strictement positif. 2. Se ramener à \\(\\log_b A = k\\) (avec \\(\\log a + \\log b = \\log(ab)\\)), puis \\(A = b^k\\). 3. Résoudre et garder les solutions du domaine.", exemple: ["\\(\\log(2x + 4) = 2\\) : \\(2x + 4 = 100\\), \\(x = 48\\)", "\\(\\log x + \\log(x - 3) = 1\\) : \\(x(x - 3) = 10\\), \\(x = 5\\) (\\(-2\\) rejetée)"] },
predict: { q: "\\(\\log_2(x - 1) = 3\\). Que vaut \\(x\\) ?", choices: ["9", "7", "4"], good: 0,
why: "log₂ A = 3 signifie A = 2³ = 8 : x − 1 = 8, donc x = 9. Et 9 − 1 = 8 > 0 : x = 9 est dans le domaine." },
defis: ["Résous \\(\\log(2x + 4) = 2\\).", "Résous \\(\\log x + \\log(x - 3) = 1\\) (domaine : \\(x > 3\\))."],
play: guide(["log A = 2 signifie A = 10² = 100 : 2x + 4 = 100", "log x + log(x − 3) = log(x(x − 3)) = 1, donc x(x − 3) = 10 : x² − 3x − 10 = 0"],
[W(48, "2x + 4 = 100, donc x = 48 ; 2 · 48 + 4 = 100 > 0 ✓."),
W(5, "x² − 3x − 10 = (x − 5)(x + 2) : x = 5 ou x = −2. Le domaine impose x > 3 : seule 5 convient.")]),
},
croissexp: {

retiens: { regle: "Modèle exponentiel \\(f(n) = f_0 \\cdot q^n\\) : à chaque période, on multiplie par \\(q\\) (hausse de 10 % : \\(q = 1{,}1\\)). Doublement toutes les \\(T\\) heures : \\(f_0 \\cdot 2^{t/T}\\). Pour trouver la durée, on résout \\(q^n = k\\).", exemple: ["100 bactéries, doublement toutes les 3 h : après 12 h, \\(100 \\cdot 2^4 = 1\\text{'}600\\)", "\\(100 \\cdot 2^{t/3} = 6\\text{'}400\\) : \\(2^{t/3} = 64 = 2^6\\), \\(t = 18\\) h"], piege: "Ce n'est pas linéaire : deux hausses de 10 % font \\(1{,}1^2 = 1{,}21\\), soit +21 %, pas +20 %." },
predict: { q: "Un prix augmente de 10 % par an pendant 2 ans. Au total, il a augmenté de…", choices: ["21 %", "20 %", "12 %"], good: 0,
why: "Chaque année, on multiplie par 1,1 : 1,1 · 1,1 = 1,21, soit +21 %. Les pourcentages successifs ne s'additionnent pas." },
defis: ["Une population de 100 bactéries double toutes les 3 heures. Combien y en a-t-il après 12 heures ?", "Après combien d'heures y en a-t-il 6'400 ?"],
play: guide(["En 12 heures, la population double 12 ÷ 3 = 4 fois : 100 · 2⁴", "100 · 2 puissance (t ÷ 3) = 6'400, donc 2 puissance (t ÷ 3) = 64 = 2⁶"],
[W(1600, "12 ÷ 3 = 4 doublements : 100 · 2⁴ = 100 · 16 = 1'600 bactéries."),
W(18, "t ÷ 3 = 6, donc t = 18 heures.")]),
},

volmp: {

retiens: { regle: "Cylindre : \\(V = A_{\\text{base}} \\cdot h = \\pi r^2 h\\). Cône : \\(V = \\frac{A_{\\text{base}} \\cdot h}{3}\\), le tiers du cylindre de même base et de même hauteur.", exemple: ["Cylindre \\(r = 2\\), \\(h = 5\\) : \\(V = \\pi \\cdot 4 \\cdot 5 = 20\\pi\\) cm³", "Cône \\(r = 3\\), \\(V = 12\\pi\\) : \\(\\frac{9\\pi h}{3} = 12\\pi\\), \\(h = 4\\) cm"], piege: "Pour le cône, n'oublie pas de diviser par 3." },
predict: { q: "Un cône et un cylindre ont la même base et la même hauteur. Le volume du cône est…", choices: ["le tiers de celui du cylindre", "la moitié de celui du cylindre", "le même"], good: 0,
why: "Cylindre : A_base · h ; cône : A_base · h ÷ 3. Il faut trois cônes pleins pour remplir le cylindre." },
defis: ["Cylindre de rayon 2 cm et de hauteur 5 cm. Son volume vaut k · π cm³ : que vaut k ?", "Un cône a un volume de 12π cm³ et un rayon de 3 cm. Quelle est sa hauteur (en cm) ?"],
play: guide(["V = π · r² · h = π · 2² · 5", "V = π · r² · h ÷ 3 = π · 9 · h ÷ 3 = 3π · h"],
[W(20, "π · 4 · 5 = 20π ≈ 62,83 cm³."),
W(4, "3π · h = 12π, donc h = 4 cm.")]),
},
});

if (typeof manipLesson === "undefined") return;


{
const X = (v) => 160 + v * 14, LY = 108;
const E = [{ c: 3, d: 5, txt: "|x − 3| = 5" }, { c: 3, d: 5, txt: "|x − 3| = 5" }, { c: -2, d: 4, txt: "|x + 2| = 4" }];
const ex = (x, c) => "|" + n0(x) + (c < 0 ? " + " + -c : " − " + c) + "| = |" + n0(x - c) + "| = " + Math.abs(x - c);
ACTIVE.eqabs = {

retiens: { regle: "\\(|a - b|\\) est la distance entre \\(a\\) et \\(b\\) ; \\(|x + 2| = |x - (-2)|\\) est la distance entre \\(x\\) et \\(-2\\). \\(|A| = c\\) avec \\(c > 0\\) : \\(A = c\\) ou \\(A = -c\\), deux solutions. Avec \\(c < 0\\) : aucune solution.", exemple: ["\\(|x - 3| = 5\\) : \\(x = 8\\) ou \\(x = -2\\)", "\\(|x + 2| = 4\\) : \\(x = 2\\) ou \\(x = -6\\)", "\\(|2x - 1| = 7\\) : \\(2x - 1 = 7\\) ou \\(2x - 1 = -7\\), \\(x = 4\\) ou \\(x = -3\\)"] },
predict: { q: "Combien de solutions a l'équation \\(|x - 1| = 4\\) ?", choices: ["2", "1", "aucune"], good: 0,
why: "|x − 1| est la distance entre x et 1. Deux nombres sont à distance 4 de 1 : 5 (à droite) et −3 (à gauche)." },
defis: ["|x − 3| est la distance entre x et 3. Glisse le point x pour que cette distance vaille 5.", "Trouve l'autre solution de |x − 3| = 5.", "|x + 2| = |x − (−2)| est la distance entre x et −2. Place x sur une solution de |x + 2| = 4."],
play: manipLesson({ W: 320, H: 150, aria: "droite graduée avec un point à placer",
note: "Glisse le point rouge le long de la droite (ou flèches du clavier). On vérifie quand tu le lâches.",
init: (s, prev) => ({ x: s === 1 && prev ? prev.x : 0, first: s === 1 && prev ? prev.x : null }),
handles: (st) => [{ x: X(st.x), y: LY, label: "point x = " + n0(st.x), role: "slider", svg: dot("var(--margin)", "x"), R: 24 }],
move: (st, k, p) => { st.x = clamp(Math.round((p.x - 160) / 14), -10, 10); },
nudge: (st, k, dx, dy) => { st.x = clamp(st.x + dx + dy, -10, 10); },
draw: (st, s) => { const c = E[s].c; let g = Tx(8, 18, E[s].txt, "start", 15, ' font-weight="700"') + `<line x1="8" y1="${LY}" x2="312" y2="${LY}" stroke="var(--ink)" stroke-width="1.5"/>`;
for (let v = -10; v <= 10; v++) g += `<line x1="${X(v)}" y1="${LY - (v % 5 ? 4 : 7)}" x2="${X(v)}" y2="${LY + (v % 5 ? 4 : 7)}" stroke="var(--ink)"/>` + (v % 2 === 0 && v !== c ? T(X(v), LY + 22, n0(v), "middle", 10) : "");
g += `<circle cx="${X(c)}" cy="${LY}" r="5" fill="var(--ink)"/>` + Tx(X(c), LY + 22, n0(c), "middle", 11, ' font-weight="800"');
if (st.first !== null && st.first !== undefined) g += `<circle cx="${X(st.first)}" cy="${LY}" r="6" fill="var(--ok)" opacity=".7"/>` + Tx(X(st.first), LY + 36, "trouvé", "middle", 9, ' fill="var(--ok)"');
const d = Math.abs(st.x - c);
if (d) g += `<line x1="${X(c)}" y1="${LY - 30}" x2="${X(st.x)}" y2="${LY - 30}" stroke="var(--blue)" stroke-width="3"/><line x1="${X(c)}" y1="${LY - 36}" x2="${X(c)}" y2="${LY - 24}" stroke="var(--blue)" stroke-width="2"/><line x1="${X(st.x)}" y1="${LY - 36}" x2="${X(st.x)}" y2="${LY - 24}" stroke="var(--blue)" stroke-width="2"/>` + Tx((X(c) + X(st.x)) / 2, LY - 38, "distance " + d, "middle", 12, ' font-weight="700" fill="var(--blue)"');
return g; },
out: (st, s) => `x = ${n0(st.x)} : <b>${ex(st.x, E[s].c)}</b>`,
hint: (st, s) => { const { c, d } = E[s];
if (s === 1 && st.x === st.first) return "C'est la solution déjà trouvée : cherche de l'autre côté de 3.";
if (s === 2 && Math.abs(st.x - 2) === d && Math.abs(st.x - c) !== d) return "Attention : |x + 2| mesure la distance à −2, pas à 2.";
const e = Math.abs(st.x - c); return e === d ? "" : "La distance vaut " + e + " : il faut " + d + "."; },
goal: [(st) => (Math.abs(st.x - 3) === 5 ? "x = " + n0(st.x) + " est à distance 5 de 3 : " + ex(st.x, 3) + ". Il y a une autre solution, de l'autre côté de 3." : ""),
(st) => (Math.abs(st.x - 3) === 5 && st.x !== st.first ? "Les deux solutions : x = −2 et x = 8, de part et d'autre de 3. Par le calcul : x − 3 = 5 ou x − 3 = −5." : ""),
(st) => (Math.abs(st.x + 2) === 4 ? "|x + 2| = 4 : x = 2 ou x = −6, à distance 4 de −2. Par le calcul : x + 2 = 4 ou x + 2 = −4." : "")],
ask: [null, { q: "Sans la droite : combien de solutions a |x + 4| = −2 ?", ans: 0, ok: "Aucune : une valeur absolue est une distance, elle n'est jamais négative.", no: "Une distance peut-elle valoir −2 ?" },
{ q: "Sans la droite : quelle est la plus petite solution de |2x − 1| = 7 ?", ans: -3, ok: "2x − 1 = 7 ou 2x − 1 = −7 : x = 4 ou x = −3. La plus petite : −3.", no: "Écris les deux cas : 2x − 1 = 7 ou 2x − 1 = −7." }] }),
};
}


{
const AX = 120, AY = 232, HP = 200, RP = 92, HC = 12, VF = 640, px = HP / HC;
const vol = (h) => VF * Math.pow(h / HC, 3);
const r1 = (v) => nb(Math.round(v * 10) / 10);
const TG = [80, 270, 10];
ACTIVE.similmp = {

retiens: { regle: "Deux solides sont semblables si toutes les longueurs sont multipliées par le même rapport \\(k\\). Alors les volumes sont multipliés par \\(k^3\\).", exemple: ["Verre conique rempli à mi-hauteur : \\(\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}\\) du volume", "Rempli à mi-hauteur, il contient 30 mL : plein, \\(8 \\cdot 30 = 240\\) mL"] },
predict: { q: "Un verre conique est rempli jusqu'à la moitié de sa hauteur. Il contient…", choices: ["la moitié de son volume", "le quart de son volume", "le huitième de son volume"], good: 2,
why: "Le liquide forme un petit cône semblable au verre, de rapport k = 1/2 : les longueurs sont divisées par 2, le volume par 2³ = 8." },
defis: ["Le verre plein (12 cm de haut) contient 640 mL. Tire la surface du liquide pour qu'il contienne 80 mL.", "Remplis-le pour qu'il contienne 270 mL.", "Et pour qu'il ne contienne que 10 mL."],
play: manipLesson({ W: 320, H: 250, aria: "verre conique avec un niveau de liquide à régler",
note: "Glisse la poignée rouge le long de la règle : le niveau du liquide suit. On vérifie quand tu la lâches.",
init: (s, prev) => ({ h: prev ? prev.h : 12 }),
handles: (st) => [{ x: 262, y: AY - st.h * px, label: "niveau du liquide, " + nb(st.h) + " cm", role: "slider", svg: dot("var(--margin)", ""), R: 24 }],
move: (st, k, p) => { st.h = clamp(Math.round(((AY - p.y) / px) * 2) / 2, 0.5, 12); },
nudge: (st, k, dx, dy) => { st.h = clamp(st.h + 0.5 * (dx + dy), 0.5, 12); },
draw: (st) => { const yl = AY - st.h * px, w = (RP * st.h) / HC;
let g = `<polygon points="${AX},${AY} ${AX - w},${yl} ${AX + w},${yl}" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.5"/>`;
g += `<polyline points="${AX - RP},${AY - HP} ${AX},${AY} ${AX + RP},${AY - HP}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + L(AX - RP, AY - HP, AX + RP, AY - HP, "f-line", 1);
g += `<line x1="${AX + w}" y1="${yl}" x2="262" y2="${yl}" stroke="var(--margin)" stroke-dasharray="4 3"/>` + `<line x1="248" y1="${AY}" x2="248" y2="${AY - HP}" stroke="var(--ink)" stroke-width="1.5"/>`;
for (let c = 0; c <= HC; c++) g += `<line x1="${c % 2 ? 244 : 240}" y1="${AY - c * px}" x2="248" y2="${AY - c * px}" stroke="var(--ink)"/>` + (c % 2 ? "" : T(236, AY - c * px + 4, String(c), "end", 9));
g += T(248, AY + 14, "cm", "middle", 9) + Tx(AX, AY - HP - 6, "plein : 640 mL", "middle", 11, ' fill="var(--ink-soft)"');
return g; },
out: (st) => { const k = st.h / HC; return `h = ${nb(st.h)} cm : k = ${nb(st.h)} ÷ 12 ≈ ${nb(Math.round(k * 1000) / 1000)} ; volume = k³ · 640 ≈ <b>${r1(vol(st.h))} mL</b>`; },
hint: (st, s) => { const v = vol(st.h), t = TG[s];
if (s === 0 && st.h === 1.5) return "Hauteur divisée par 8 : le volume est divisé par bien plus. Le volume suit k³, pas k.";
return Math.abs(v - t) < 1e-9 ? "" : v < t ? "Pas assez : monte le niveau." : "Trop : baisse le niveau."; },
goal: [(st) => (st.h === 6 ? "h = 6 cm : k = 0,5 et 0,5³ = 0,125, soit 640 ÷ 8 = 80 mL. À mi-hauteur, le verre n'est rempli qu'au huitième !" : ""),
(st) => (st.h === 9 ? "h = 9 cm : k = 0,75 et 0,75³ = 0,421875 : 0,421875 · 640 = 270 mL. Aux trois quarts de la hauteur, moins de la moitié du volume." : ""),
(st) => (st.h === 3 ? "h = 3 cm : k = 0,25 et 0,25³ = 1/64 : 640 ÷ 64 = 10 mL." : "")],
ask: [{ q: "Sans la figure : un verre conique de 10 cm, rempli jusqu'à 5 cm, contient 30 mL. Combien contient-il plein (en mL) ?", ans: 240, ok: "k = 0,5, le volume est divisé par 8 : plein, il contient 8 · 30 = 240 mL.", no: "Le liquide est un cône de rapport 1/2 : son volume est 2³ = 8 fois plus petit que le verre plein." }, null,
{ q: "Sans la figure : jusqu'à quelle hauteur (au dixième de cm) faut-il remplir ce verre de 12 cm pour qu'il soit à moitié plein ?", ans: 9.5, ok: "k³ = 0,5, donc k = ∛0,5 ≈ 0,794 et h ≈ 0,794 · 12 ≈ 9,5 cm.", no: "Le volume est multiplié par k³ = 0,5 : calcule k = ∛0,5, puis h = 12k." }] }),
};
}

})();


