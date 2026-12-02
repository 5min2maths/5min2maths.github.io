








(function () {
if (typeof EQ1C === "undefined" || typeof VARX === "undefined") return;
const { Qv, Qs, Qx, GX, GSet, TV, TS, TN, TA, TX, L, P, sgn, tn, SS, ASKS, camarade, F } = EQ1C;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const G = (a, b) => (b ? G(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / G(a, b);
const S0 = [-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9];

const dd = (t) => typeof t === "string" ? t.replace(/\\\(1?([a-zA-Z]) = ([^\\]{1,24}?)\\\)(?:,? (?:donc|et|soit) )\\\(\1 = \2\\\)/g, "\\($1 = $2\\)") : t;
const C11 = (f) => () => { const q = f(); if (q) { q.co = [11]; q.sol = dd(q.sol); if (q.guide) q.guide.forEach((g) => (g.sol = dd(g.sol))); } return q; };


const add = (id, lv, fns) => { const f = C11(() => pk(fns)()); f.co = [11]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); };

const from10 = (id, lv, cx) => ((VARX[id] && VARX[id][lv]) || []).filter((f) => { try { const q = f(); return q && (q.co || []).includes(10) && cx.includes(q.ctx); } catch (e) { return false; } });
const ok = (t, s) => isFinite(t.v) && Math.abs(t.v - s) > 1e-9;


const E = F.eq1;


const paren1 = () => { let a, b, c, s, d; do { a = R.int(2, 6); c = R.int(1, a + 3); b = nz(-6, 6); s = pk(S0); d = a * (s + b) - c * s; } while (a === c || Math.abs(a - c) === 1 || d === 0 || Math.abs(d) > 40);
return Qv("Résous : " + M(a + "(" + L(1, b) + ") = " + L(c, d)) + ".", s, "On développe : " + M(L(a, a * b) + " = " + L(c, d)) + ", puis on regroupe : " + M(L(a - c, 0) + " = " + (d - a * b)) + ", donc " + M("x = " + s) + ".",
{ ctx: "paren1", guide: [GS("Développe " + M(a + "(" + L(1, b) + ")") + " : quel est le nombre seul ?", a * b, M(a + " \\cdot " + P(b) + " = " + a * b) + "."), GS("Regroupe : " + M(L(a - c, 0) + " = \\ ?"), d - a * b, M(d + sgn(-a * b) + " = " + (d - a * b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((d - b) / (a - c), "Le facteur " + a + " multiplie <b>chaque</b> terme de la parenthèse : " + M(a + " \\cdot " + P(b) + " = " + a * b) + "."), TV((d + a * b) / (a - c), "Le nombre " + M(a * b) + " change de membre : on le soustrait des deux côtés.")].filter((t) => ok(t, s)) }); };
const cas1 = () => { const w = pk(["zero", "none", "all"]), a = R.int(2, 9), b = nz(-12, 12);
if (w === "zero") { let c; do c = R.int(2, 12); while (c === a); return Qs("Résous : " + M(L(a, b) + " = " + L(c, b)) + "." + ASKS, [0], (b > 0 ? "On soustrait " + b : "On ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = " + L(c, 0)) + ", donc " + M(L(a - c, 0) + " = 0") + " et " + M("x = 0") + " : 0 est une vraie solution.",
{ ctx: "cas-zero", guide: [GS("Après avoir regroupé les " + M("x") + " à gauche : " + M(L(a - c, 0) + " = \\ ?"), 0, M(L(a - c, 0) + " = 0") + "."), GSet("Solution(s) ?", [0], SS([0]) + ".")], traps: [TN("Il reste " + M(L(a - c, 0) + " = 0") + " : c'est vrai pour " + M("x = 0") + "."), TA("Seul " + M("x = 0") + " convient : teste " + M("x = 1") + ".")] }); }
let c; do c = nz(-12, 12); while (c === b);
if (w === "none") return Qs("Résous : " + M(L(a, b) + " = " + c + " + " + L(a, 0)) + "." + ASKS, [], "On soustrait " + M(L(a, 0)) + " des deux côtés : il reste " + M(b + " = " + c) + ", ce qui est faux. Aucun nombre ne convient : " + M("S = \\varnothing") + ".",
{ ctx: "cas-aucune", guide: [GS("Soustrais " + M(L(a, 0)) + " des deux côtés : il reste « " + M(b + " = \\ ?") + " »", c, M(b + " = " + c) + " : c'est faux."), GSet("Solution(s) ?", [], M("S = \\varnothing") + ".")], traps: [TS([0], "Teste " + M("x = 0") + " : " + M(b) + " d'un côté, " + M(c) + " de l'autre. « Aucune solution » n'est pas « la solution 0 »."), TA("Il reste une égalité <b>fausse</b> : aucun nombre ne convient.")] });
const k = R.int(2, 5), m = nz(-6, 6);
return Qs("Résous : " + M(k + "(" + L(1, m) + ") = " + L(k, k * m)) + "." + ASKS, [], "On développe : " + M(L(k, k * m) + " = " + L(k, k * m)) + " : les deux membres sont égaux pour tout " + M("x") + ". Tous les nombres sont solutions.",
{ all: true, ctx: "cas-tous", guide: [GS("Développe le membre de gauche : quel est le nombre seul ?", k * m, M(k + "(" + L(1, m) + ") = " + L(k, k * m)) + " : c'est le membre de droite."), GSet("Solution(s) ?", [], "Tous les nombres.", true)], traps: [TS([0], M("x = 0") + " convient, mais 1, 5, −3… aussi : teste-les."), TN("Il reste " + M("0 = 0") + ", une égalité <b>vraie</b> : tous les nombres sont solutions.")] }); };
const carres1 = () => { const a = pk([2, 3, 4, 5, 6, 7, -2, -3, -4, -5]), s = pk(S0), b = a * s;
return Qv("Résous : " + M("x(" + L(1, a) + ") = x^2" + sgn(b)) + ".", s, "On développe : " + M("x^2" + sgn(a) + "x = x^2" + sgn(b)) + " ; les " + M("x^2") + " s'éliminent : " + M(L(a, 0) + " = " + b) + ", donc " + M("x = " + s) + ".",
{ ctx: "carres1", guide: [GS("Développe " + M("x(" + L(1, a) + ")") + " : coefficient de " + M("x") + " ?", a, M("x \\cdot x + x \\cdot " + P(a) + " = x^2" + sgn(a) + "x") + "."), GS("Soustrais " + M("x^2") + " des deux côtés, puis divise : " + M("x = \\ ?"), s, M(L(a, 0) + " = " + b) + ", " + M("x = " + s) + ".")],
traps: [TV(b - a, "On divise par " + M(P(a)) + " : on ne soustrait pas."), TV(-s, "Attention au signe en divisant par " + M(P(a)) + ".")].filter((t) => ok(t, s)) }); };

add("eq1", 1, [E[1][1], E[1][2], E[1][3], E[2][1], paren1, carres1, E[2][3]]);


const errParen = () => { let a, b, c, d, s, e, wr; do { a = R.int(3, 8); b = R.int(1, 6); c = R.int(1, a + 4); d = R.int(1, 9); s = pk(S0); e = (a - c) * s - a * b - d; wr = (e + a * b - d) / (a - c); } while (a === c || Math.abs(a - c) === 1 || Math.abs(e) > 60 || !isFinite(wr) || Math.abs(wr - s) < 1e-9);
const w = camarade(), lhs = a + "(x - " + b + ") - (" + L(c, d) + ")";
return Qv(w + " résout " + M(lhs + " = " + e) + " et écrit d'abord : " + M(L(a, -a * b) + " - " + L(c, 0) + " + " + d + " = " + e) + ". Trouve l'erreur, puis donne la bonne solution.", s,
"Erreur : le « − » devant la parenthèse change le signe de <b>chaque</b> terme : " + M("-(" + L(c, d) + ") = " + L(-c, -d)) + ". Donc " + M(L(a - c, -a * b - d) + " = " + e) + ", " + M(L(a - c, 0) + " = " + (e + a * b + d)) + " et " + M("x = " + s) + ".",
{ ctx: "erreur-paren", guide: [GS("Que devient " + M("-(" + L(c, d) + ")") + " ? Écris le nombre seul.", -d, M("-(" + L(c, d) + ") = " + L(-c, -d)) + "."), GS("Réduis le membre de gauche : quel est son nombre seul ?", -a * b - d, M(-a * b + " - " + d + " = " + (-a * b - d)) + "."), GS(M("x = \\ ?"), s, M(L(a - c, 0) + " = " + (e + a * b + d)) + ", " + M("x = " + s) + ".")],
traps: [TV(wr, "C'est le résultat de " + w + " : vérifie-le dans l'équation, il ne convient pas.")] }); };
add("eq1", 2, [E[2][0], E[2][2], errParen, cas1, ...from10("eq1", 2, ["moins-paren", "impossible", "indeterminee", "carres-simples"]), ...from10("eq1", 3, ["decparen"])]);

const cas3 = () => { const a = R.int(2, 6), all = R.rand() < 0.5;
if (all) return Qs("Résous : " + M("(x + " + a + ")^2 - " + 2 * a + "x = x^2 + " + a * a) + "." + ASKS, [], "On développe : " + M("x^2 + " + 2 * a + "x + " + a * a + " - " + 2 * a + "x = x^2 + " + a * a) + " : les deux membres sont égaux pour tout " + M("x") + ". Tous les nombres sont solutions.",
{ all: true, ctx: "cas-identite", guide: [GS("Développe " + M("(x + " + a + ")^2") + " : coefficient de " + M("x") + " ?", 2 * a, M("(x + " + a + ")^2 = x^2 + " + 2 * a + "x + " + a * a) + "."), GSet("Après réduction, les deux membres valent " + M("x^2 + " + a * a) + ". Solution(s) ?", [], "Tous les nombres.", true)], traps: [TS([0], M("x = 0") + " convient, mais les autres nombres aussi."), TN("Il reste " + M("0 = 0") + " : vrai pour tout " + M("x") + ".")] });
const k = nz(-9, 9);
return Qs("Résous : " + M("(x + " + a + ")^2 - (x - " + a + ")^2 = " + 4 * a + "x" + sgn(k)) + "." + ASKS, [], "On développe : " + M("x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + 2 * a + "x - " + a * a + " = " + 4 * a + "x") + ". Il reste " + M(4 * a + "x = " + 4 * a + "x" + sgn(k)) + ", donc " + M("0 = " + k) + " : faux. Aucune solution.",
{ ctx: "cas-identite", guide: [GS("Développe et réduis le membre de gauche : coefficient de " + M("x") + " ?", 4 * a, M(2 * a + "x + " + 2 * a + "x = " + 4 * a + "x") + " (le « − » change le signe de " + M("-" + 2 * a + "x") + ") ; les " + M("x^2") + " et les " + M(a * a) + " s'éliminent."), GSet("Il reste " + M("0 = " + k) + ". Solution(s) ?", [], M("S = \\varnothing") + ".")], traps: [TA("Il reste " + M("0 = " + k) + ", une égalité fausse : aucune solution."), TS([0], "Teste " + M("x = 0") + " : " + M(0) + " à gauche, " + M(k) + " à droite.")] }); };

const carreMots = () => { let a, b, s; do { a = R.int(2, 9); s = pk([-4, -3, -2, 2, 3, 4, 5, 6, 7, 8]); b = a * a - 2 * a * s; } while (b === 0 || Math.abs(b) > 60);
const tb = b > 0 ? "on additionne " + b + " au résultat" : "on soustrait " + -b + " au résultat";
return Qv("Si l'on élève un nombre au carré et que " + tb + ", on trouve la même valeur que si l'on soustrait " + a + " à ce nombre et qu'on élève cette différence au carré. Quel est ce nombre ?", s,
M("x^2" + sgn(b) + " = (x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " ; les " + M("x^2") + " s'éliminent : " + M(2 * a + "x = " + (a * a - b)) + ", donc " + M("x = " + s) + ".",
{ ctx: "carre-mots", guide: [GS("L'équation est " + M("x^2" + sgn(b) + " = (x - " + a + ")^2") + ". Développe le membre de droite : coefficient de " + M("x") + " ?", -2 * a, M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + "."), GS("Les " + M("x^2") + " s'éliminent : " + M(2 * a + "x = \\ ?"), a * a - b, M(a * a + sgn(-b) + " = " + (a * a - b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((a * a - b) / a, M("(x - " + a + ")^2") + " contient le double produit " + M("-" + 2 * a + "x") + "."), TV((-a * a - b) / (2 * a), M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : le dernier terme est positif.")].filter((t) => ok(t, s)) }); };
add("eq1", 3, [E[3][1], cas3, carreMots, ...from10("eq1", 3, ["paren3", "dec-deuxparen", "carres-deux"])]);


const Q = F.eqfrac;

const croix1 = () => { let p, q, a, b, s, ok1 = false; for (let t = 0; t < 80 && !ok1; t++) { [p, q] = pk([[2, 3], [3, 2], [2, 5], [5, 2], [3, 4], [4, 3], [3, 5], [5, 3], [4, 5]]); a = nz(-6, 6); s = pk(S0); const n = (q - p) * s + q * a; if (n % p) continue; b = n / p; ok1 = b !== 0 && Math.abs(b) <= 12 && b !== a; }
if (!ok1) return Q[1][0]();
return Qv("Résous : " + M("\\frac{" + L(1, a) + "}{" + p + "} = \\frac{" + L(1, b) + "}{" + q + "}") + ".", s, "Produit en croix : " + M(q + "(" + L(1, a) + ") = " + p + "(" + L(1, b) + ")") + ", soit " + M(L(q, q * a) + " = " + L(p, p * b)) + ", donc " + M(L(q - p, 0) + " = " + (p * b - q * a)) + " et " + M("x = " + s) + ".",
{ ctx: "croix1", guide: [GS("Produit en croix : " + M(q + "(" + L(1, a) + ") = " + p + "(" + L(1, b) + ")") + ". Développe : nombre seul du membre de gauche ?", q * a, M(q + " \\cdot " + P(a) + " = " + q * a) + "."), GS("Regroupe : " + M(L(q - p, 0) + " = \\ ?"), p * b - q * a, M(p * b + sgn(-q * a) + " = " + (p * b - q * a)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((b - a) / (q - p), "Le facteur multiplie <b>toute</b> la parenthèse : " + M(q + "(" + L(1, a) + ") = " + L(q, q * a)) + "."), TV((q * b - p * a) / (p - q), "Produit en croix : chaque numérateur est multiplié par le dénominateur de l'<b>autre</b> fraction.")].filter((t) => ok(t, s)) }); };
const moins1 = () => { let p, a, s, c; do { p = R.int(2, 5); a = nz(-9, 9); s = pk([-12, -9, -8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]); c = s - (s + a) / p; } while (!Number.isInteger(c) || c === 0 || s + a === 0);
return Qv("Résous : " + M("x - \\frac{" + L(1, a) + "}{" + p + "} = " + c) + ".", s, "On multiplie chaque terme par " + p + " : " + M(p + "x - (" + L(1, a) + ") = " + p * c) + ", soit " + M(L(p - 1, -a) + " = " + p * c) + ", donc " + M(L(p - 1, 0) + " = " + (p * c + a)) + " et " + M("x = " + s) + ".",
{ ctx: "moins1", guide: [GS("Multiplie chaque terme par " + p + " : que devient le membre de droite ?", p * c, M(p + " \\cdot " + P(c) + " = " + p * c) + "."), GS("Le « − » devant la fraction porte sur tout le numérateur : " + M(p + "x - (" + L(1, a) + ")") + ". Réduis : " + M(L(p - 1, 0) + " = \\ ?"), p * c + a, M(p * c + sgn(a) + " = " + (p * c + a)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((p * c - a) / (p - 1), "Le « − » devant la fraction change le signe de <b>chaque</b> terme du numérateur : " + M("-(" + L(1, a) + ") = " + L(-1, -a)) + "."), TV((c + a) / (p - 1), "Le membre de droite aussi est multiplié par " + p + ".")].filter((t) => ok(t, s)) }); };
const errFrac1 = () => { let a, b, c, s, wr; do { a = R.int(2, 7); b = nz(-9, 9); c = nz(-9, 12); s = a * (c - b); wr = a * c - b; } while (s === 0 || Math.abs(s) === 1 || wr === s);
const w = camarade();
return Qv(w + " résout " + M("\\frac{x}{" + a + "}" + sgn(b) + " = " + c) + " : « je multiplie par " + a + " : " + M("x" + sgn(b) + " = " + a * c) + ", donc " + M("x = " + wr) + " ». Trouve l'erreur, puis donne la bonne solution.", s,
"Erreur : on multiplie <b>chaque</b> terme des deux membres par " + a + ", le " + M(b) + " aussi : " + M("x" + sgn(a * b) + " = " + a * c) + ", donc " + M("x = " + s) + ". (Ou d'abord " + M("\\frac{x}{" + a + "} = " + (c - b)) + ", puis " + M("x = " + s) + ".)",
{ ctx: "erreur1", guide: [GS("En multipliant par " + a + ", que devient le terme " + M(b) + " ?", a * b, M(a + " \\cdot " + P(b) + " = " + a * b) + "."), GS(M("x = \\ ?"), s, M("x = " + a * c + sgn(-a * b) + " = " + s) + ".")], traps: [TV(wr, "C'est le résultat de " + w + " : vérifie-le, " + M("\\frac{" + wr + "}{" + a + "}" + sgn(b)) + " ne vaut pas " + c + ".")] }); };
add("eqfrac", 1, [Q[1][0], Q[1][1], Q[1][3], Q[2][0], croix1, moins1, errFrac1]);

add("eqfrac", 2, [Q[2][1], Q[2][2], Q[3][0], Q[3][2], ...from10("eqfrac", 2, ["troupeau"])]);

const trois = () => { let p, q, r, l, a, b, c, s, K, ok3 = false;
for (let t = 0; t < 200 && !ok3; t++) { [p, q, r] = pk([[4, 2, 3], [2, 3, 6], [3, 4, 6], [6, 4, 3], [2, 5, 10], [4, 3, 6], [3, 2, 4]]); l = lcm(lcm(p, q), r); a = R.int(1, 9); b = R.int(2, 5); c = nz(-6, 6);
K = -l / p - l / q - l + (l / r) * b; if (!K) continue; s = ((l / r) * c - (l / p) * a) / K; ok3 = Math.abs(s) >= 1.5 && Math.abs(s) <= 15 && Number.isInteger(s * 2) && Math.abs(s * 2) % 2 === 0; }
if (!ok3) return Q[3][1]();
const A = l / p, B = l / q, C = l / r;
return Qv("Résous : " + M("\\frac{" + a + " - x}{" + p + "} - \\frac{x}{" + q + "} = x - \\frac{" + L(b, -c) + "}{" + r + "}") + ".", s,
"On multiplie chaque terme par " + l + " : " + M(A + "(" + a + " - x) - " + L(B, 0) + " = " + L(l, 0) + " - " + C + "(" + L(b, -c) + ")") + ", soit " + M(L(-A - B, A * a) + " = " + L(l - C * b, C * c)) + ", donc " + M(L(K, 0) + " = " + (C * c - A * a)) + " et " + M("x = " + tn(s)) + ".",
{ ctx: "trois", guide: [GS("Par quel nombre (le plus petit) multiplier chaque terme ?", l, M(l) + ", le plus petit multiple commun de " + p + ", " + q + " et " + r + "."), GS("Développe et réduis le membre de droite " + M(L(l, 0) + " - " + C + "(" + L(b, -c) + ")") + " : coefficient de " + M("x") + " ?", l - C * b, M(l + " - " + C * b + " = " + (l - C * b)) + "."), GS(M("x = \\ ?"), s, M(L(K, 0) + " = " + (C * c - A * a)) + ", " + M("x = " + tn(s)) + ".")],
traps: [TV((C * c - A * a) / (-A - B - l - C * b), "Le « − » devant la dernière fraction porte sur tout son numérateur : " + M("-" + C + "(" + L(b, -c) + ") = " + L(-C * b, C * c)) + "."), TV((c - a) / K, "Les nombres aussi sont multipliés par " + l + ".")].filter((t) => ok(t, s)) }); };
const errFrac3 = () => { let p, q, l, a, b, c, s, A, B, wr, ok3 = false;
for (let t = 0; t < 200 && !ok3; t++) { [p, q] = pk([[2, 3], [3, 4], [4, 6], [2, 5], [3, 6], [4, 3], [6, 4]]); l = lcm(p, q); A = l / p; B = l / q; if (A === B || A === 1 || B === 1) continue; a = R.int(1, 7); b = R.int(1, 7); s = pk(S0); const n = A * (s + a) - B * (s - b); if (n % l) continue; c = n / l; wr = (l * c - A * a + B * b) / (A - B); ok3 = c !== 0 && Math.abs(wr - s) > 1e-9; }
if (!ok3) return Q[3][2]();
const w = camarade();
return Qv(w + " résout " + M("\\frac{x + " + a + "}{" + p + "} - \\frac{x - " + b + "}{" + q + "} = " + c) + " et écrit : " + M(A + "(x + " + a + ") - " + B + "x - " + B * b + " = " + l * c) + ". Trouve l'erreur, puis donne la bonne solution.", s,
"Erreur : le « − » devant la deuxième fraction porte sur tout son numérateur : " + M("-" + B + "(x - " + b + ") = -" + B + "x + " + B * b) + ". Donc " + M(L(A - B, A * a + B * b) + " = " + l * c) + " et " + M("x = " + s) + ".",
{ ctx: "erreur3", guide: [GS("Que donne " + M("-" + B + "(x - " + b + ")") + " ? Écris le nombre seul.", B * b, M("-" + B + " \\cdot (-" + b + ") = +" + B * b) + "."), GS(M("x = \\ ?"), s, M(L(A - B, 0) + " = " + (l * c - A * a - B * b)) + ", " + M("x = " + s) + ".")], traps: [TV(wr, "C'est le résultat de " + w + " : le signe de " + M(B * b) + " est faux.")] }); };
const croix3 = () => { let p, q, a, c, b, d, K, s; do { [p, q] = pk([[2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2], [4, 5], [5, 4], [3, 5], [6, 5]]); a = R.int(2, 5); c = R.int(2, 5); b = R.int(1, 6); d = R.int(1, 6); K = q * a - p * c; s = (q * a * b + p * c * d) / K; } while (G(a, p) > 1 || G(c, q) > 1 || !K || Math.abs(K) > 12 || Math.abs(s) > 20 || Math.abs(s) < 1.5);
return Qv("Résous : " + M("\\frac{" + a + "(x - " + b + ")}{" + p + "} = \\frac{" + c + "(x + " + d + ")}{" + q + "}") + " (valeur exacte).", s,
"Produit en croix : " + M(q * a + "(x - " + b + ") = " + p * c + "(x + " + d + ")") + ", soit " + M(L(q * a, -q * a * b) + " = " + L(p * c, p * c * d)) + ", donc " + M(L(K, 0) + " = " + (q * a * b + p * c * d)) + " et " + M("x = " + tn(s)) + ".",
{ ctx: "croix3", guide: [GS("Produit en croix : " + M(q + " \\cdot " + a + "(x - " + b + ") = " + p + " \\cdot " + c + "(x + " + d + ")") + ". Coefficient de " + M("x") + " à gauche ?", q * a, M(q + " \\cdot " + a + " = " + q * a) + "."), GS("Regroupe : " + M(L(K, 0) + " = \\ ?"), q * a * b + p * c * d, M(q * a * b + " + " + p * c * d + " = " + (q * a * b + p * c * d)) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M("x = " + tn(s)) + ".")],
traps: [TV((q * a * b - p * c * d) / K, "Vérifie les signes en regroupant : " + M(-q * a * b) + " passe à droite (on ajoute " + M(q * a * b) + ") et " + M(p * c * d) + " reste positif : " + M(L(K, 0) + " = " + q * a * b + " + " + p * c * d) + "."), TV((a * b + c * d) / (a - c), "Les dénominateurs ne disparaissent pas : produit en croix, chaque numérateur est multiplié par le dénominateur de l'autre fraction.")].filter((t) => ok(t, s)) }); };
add("eqfrac", 3, [Q[3][1], trois, errFrac3, croix3]);


const FO = F.formule;
const FX = (rows) => rows.map(([f, x, ans, ansT, steps, trap, ctx, pos, how]) => () => Qx("Dans la formule " + M(f) + ", exprime " + M(x) + " en fonction des autres lettres. (Écris par exemple « " + x + " = … » ou seulement l'expression" + (how || (/sqrt/.test(ans) ? " ; touche √ pour une racine" : "")) + ".)", ans,
M(x + " = " + ansT) + ". On isole " + M(x) + " comme une inconnue : on défait les opérations, de l'extérieur vers l'intérieur" + (/sqrt|\^\(1\/3\)/.test(ans) ? " ; la grandeur est positive, d'où la racine positive" : "") + ".",
{ ctx, pos, guide: [...steps.map(([ask, e, t]) => GX(ask, e, M(t) + ".", pos)), GX("Exprime " + M(x) + " :", ans, M(x + " = " + ansT) + ".", pos)], traps: [TX(trap[0], trap[1])] }));

const CHX = { 1: [
["A = \\frac{b \\cdot h}{2}", "b", "\\frac{2A}{h}", [["\\frac{A}{2h}", "on multiplie par 2 pour défaire « divisé par 2 »"], ["2Ah", "on divise par " + M("h") + ", on ne multiplie pas"], ["\\frac{Ah}{2}", "ce n'est pas l'aire qu'on divise par 2"]], "choix-triangle"],
["V = a \\cdot b \\cdot h", "h", "\\frac{V}{ab}", [["V - ab", "on divise par " + M("ab") + ", on ne soustrait pas"], ["Vab", "on divise par " + M("ab")], ["\\frac{ab}{V}", "c'est l'inverse"]], "choix-pave"],
["P = 2(L + \\ell)", "\\ell", "\\frac{P}{2} - L", [["\\frac{P - L}{2}", "on divise d'abord par 2, puis on soustrait " + M("L")], ["P - 2L", "il faudrait encore diviser par 2"], ["2P - L", "on divise par 2, on ne multiplie pas"]], "choix-rectangle"]],
3: [
["A = \\pi r^2", "r", "\\sqrt{\\frac{A}{\\pi}}", [["\\frac{A}{2\\pi}", "le carré se défait avec une racine, pas en divisant par 2"], ["\\frac{\\sqrt{A}}{\\pi^2}", "on divise par " + M("\\pi") + " avant de prendre la racine"], ["\\sqrt{A} - \\pi", "on divise par " + M("\\pi") + ", on ne soustrait pas"]], "choix-disque"],
["V = \\frac{\\pi r^2 h}{3}", "h", "\\frac{3V}{\\pi r^2}", [["\\frac{V}{3\\pi r^2}", "on multiplie par 3 pour défaire « divisé par 3 »"], ["3V\\pi r^2", "on divise par " + M("\\pi r^2")], ["\\frac{\\pi r^2}{3V}", "c'est l'inverse"]], "choix-cone"],
["V = \\frac{4 \\pi r^3}{3}", "r", "\\sqrt[3]{\\frac{3V}{4\\pi}}", [["\\frac{3V}{4\\pi}", "c'est " + M("r^3") + " : il manque la racine cubique"], ["\\sqrt{\\frac{3V}{4\\pi}}", "le cube se défait avec une racine <b>cubique</b>"], ["\\sqrt[3]{\\frac{4V}{3\\pi}}", "on multiplie par 3 et on divise par " + M("4\\pi")]], "choix-boule"]] };
const choix = (d) => () => { const [f, x, good, bad, ctx] = pk(CHX[d]), items = [[good, null], ...bad].sort(() => R.rand() - 0.5), k = items.findIndex((it) => it[1] === null) + 1;
return Object.assign(Qv("Dans la formule " + M(f) + ", on veut calculer " + M(x) + ". Laquelle de ces formules est juste ?" + items.map((it, i) => "<br>(" + (i + 1) + ") " + M(x + " = " + it[0])).join("") + "<br>Écris son numéro.", k,
"C'est (" + k + ") : " + M(x + " = " + good) + ". " + items.map((it, i) => (it[1] ? "(" + (i + 1) + ") : " + it[1] : "")).filter(Boolean).join(" ; ") + ". Contrôle : en remplaçant dans " + M(f) + ", on retrouve une égalité vraie.",
{ ctx, guide: [GS("Isole " + M(x) + " toi-même en défaisant les opérations, puis compare. Numéro de la bonne formule ?", k, "(" + k + ") : " + M(x + " = " + good) + ".")], traps: items.map((it, i) => (it[1] ? TV(i + 1, "(" + (i + 1) + ") : " + it[1] + ".") : null)).filter(Boolean) }), { choix: 4, shownOk: true }); };
add("formule", 1, [...FO[1], ...FX([
["P = 2a + b", "a", "(p-b)/2", "\\frac{P - b}{2}", [["Soustrais " + M("b") + " : que vaut " + M("2a") + " ?", "p-b", "2a = P - b"]], ["p/2-b", "On soustrait " + M("b") + " <b>avant</b> de diviser par 2 : " + M("a = \\frac{P - b}{2}") + "."], "isocele"],
["A = c^2", "c", "sqrt(a)", "\\sqrt{A}", [], ["a/2", "Pour défaire « au carré », on prend la racine carrée : on ne divise pas par 2."], "carre", true]]), choix(1)]);
add("formule", 2, [...FO[2], FO[3][0], ...FX([
["V = \\pi r^2 h", "r", "sqrt(v/(pi*h))", "\\sqrt{\\frac{V}{\\pi h}}", [["Divise par " + M("\\pi h") + " : que vaut " + M("r^2") + " ?", "v/(pi*h)", "r^2 = \\frac{V}{\\pi h}"]], ["v/(2*pi*h)", "Le rayon est au carré : on divise par " + M("\\pi h") + ", puis on prend la racine carrée."], "cylindre", true]])]);
add("formule", 3, [...[1, 2, 3, 5, 6, 7].map((i) => FO[3][i]), ...FX([
["A = \\frac{(B + c) \\cdot h}{2}", "c", "2*a/h-b", "\\frac{2A}{h} - B", [["Multiplie par 2 et divise par " + M("h") + " : que vaut " + M("B + c") + " ?", "2*a/h", "B + c = \\frac{2A}{h}"]], ["2*a/(h-b)", "On divise d'abord par " + M("h") + ", puis on soustrait " + M("B") + " : " + M("c = \\frac{2A}{h} - B") + "."], "trapeze-c"],
["S = 2\\pi r^2 + 2\\pi r h", "h", "(s-2*pi*r^2)/(2*pi*r)", "\\frac{S - 2\\pi r^2}{2\\pi r}", [["Soustrais " + M("2\\pi r^2") + " : que vaut " + M("2\\pi r h") + " ?", "s-2*pi*r^2", "2\\pi r h = S - 2\\pi r^2"]], ["(s-2*pi*r^2)/(2*pi)", "On divise par tout le facteur " + M("2\\pi r") + " de " + M("h") + ", le " + M("r") + " compris."], "cylindre-aire"],
["M = \\frac{a + b + c}{3}", "c", "3*m-a-b", "3M - a - b", [["Multiplie par 3 : que vaut " + M("a + b + c") + " ?", "3*m", "a + b + c = 3M"]], ["m/3-a-b", "On multiplie par 3 pour défaire « divisé par 3 », puis on soustrait " + M("a") + " et " + M("b") + "."], "moyenne3"],
["V = \\frac{\\pi r^2 h}{3}", "r", "sqrt(3*v/(pi*h))", "\\sqrt{\\frac{3V}{\\pi h}}", [["Multiplie par 3 et divise par " + M("\\pi h") + " : que vaut " + M("r^2") + " ?", "3*v/(pi*h)", "r^2 = \\frac{3V}{\\pi h}"]], ["3*v/(pi*h)", "C'est " + M("r^2") + " : il reste à prendre la racine carrée."], "cone-r", true],
["V = \\frac{4\\pi r^3}{3}", "r", "(3*v/(4*pi))^(1/3)", "\\sqrt[3]{\\frac{3V}{4\\pi}}", [["Multiplie par 3 et divise par " + M("4\\pi") + " : que vaut " + M("r^3") + " ?", "3*v/(4*pi)", "r^3 = \\frac{3V}{4\\pi}"]], ["sqrt(3*v/(4*pi))", "Le rayon est au <b>cube</b> : on prend la racine cubique, pas la racine carrée."], "boule", true, " ; la racine cubique de A s'écrit (A)^(1/3)"]]), choix(3)]);


const PQ = F.probeq;
const isocele = () => { let b, s; do { b = R.int(4, 16); s = R.int(5, 22) + pk([0, 0, 0.5]); } while (2 * s <= b + 1 || s === b);
const Pm = 2 * s + b, u = pk(["cm", "m"]);
return Qv("Le triangle " + M("ABC") + " est isocèle en " + M("A") + " (" + M("AB = AC") + "). Sa base " + M("BC") + " mesure " + M(b) + " " + u + " et son périmètre " + M(dec(Pm)) + " " + u + ". Combien mesure le côté " + M("AB") + " (en " + u + ") ?", s,
"Avec " + M("x = AB = AC") + " : " + M("2x + " + b + " = " + dec(Pm)) + ", donc " + M("2x = " + dec(Pm - b)) + " et " + M("x = " + dec(s)) + " " + u + ".",
{ ctx: "isocele", guide: [GS("Avec " + M("x") + " la longueur de " + M("AB") + " (et de " + M("AC") + "), le périmètre vaut " + M("2x + " + b) + ". Que vaut " + M("2x") + " ?", Pm - b, M(dec(Pm) + " - " + b + " = " + dec(Pm - b)) + "."), GS(M("x = \\ ?"), s, M("x = " + dec(s)) + " " + u + ".")],
traps: [TV((Pm - b) / 3, "Il y a deux côtés égaux, " + M("AB") + " et " + M("AC") + " : " + M("2x + " + b) + "."), TV(Pm / 2 - b, "On soustrait la base avant de diviser par 2.")].filter((t) => ok(t, s)) }); };
const croise = () => { const [who, v1s, v2s, fem] = pk([["deux cyclistes", [15, 18, 20, 24], [12, 16, 21, 25], false], ["deux randonneuses", [3, 4, 5], [4, 5, 6], true], ["deux voitures", [80, 90, 100, 120], [60, 70, 110], true]]);
const v1 = pk(v1s), v2 = pk(v2s), t = pk(who === "deux voitures" ? [0.5, 1, 1.5, 2] : [0.5, 1, 1.5, 2, 2.5, 3]), D = (v1 + v2) * t;
return Qv(who.charAt(0).toUpperCase() + who.slice(1) + " partent en même temps de deux villes distantes de " + M(dec(D)) + " km et " + (who === "deux randonneuses" ? "marchent " : "roulent ") + (fem ? "l'une vers l'autre" : "l'un vers l'autre") + " sur la même route, à " + v1 + " km/h et à " + v2 + " km/h. Au bout de combien d'heures se croisent-" + (fem ? "elles" : "ils") + " ?", t,
"En " + M("t") + " heures, les deux distances parcourues font ensemble " + M(dec(D)) + " km : " + M(v1 + "t + " + v2 + "t = " + dec(D)) + ", " + M((v1 + v2) + "t = " + dec(D)) + ", donc " + M("t = " + dec(t)) + " h.",
{ ctx: "croisement", guide: [GS("En une heure, de combien de km la distance entre eux diminue-t-elle ?", v1 + v2, M(v1 + " + " + v2 + " = " + (v1 + v2)) + " km."), GS(M((v1 + v2) + "t = " + dec(D)) + " : " + M("t = \\ ?"), t, M("t = " + dec(t)) + " h.")],
traps: [TV(D / Math.abs(v1 - v2), "Ils vont l'un <b>vers</b> l'autre : les vitesses s'additionnent."), TV(D / v1, "Les deux avancent : en une heure, l'écart diminue de " + M(v1 + " + " + v2) + " km.")].filter((t2) => ok(t2, t) && isFinite(t2.v)) }); };
const partage3 = () => { let x, k, d, Nn; do { x = 5 * R.int(3, 30); k = pk([2, 3]); d = 5 * R.int(1, 8); Nn = (2 * k + 1) * x + d; } while (Nn > 1500);
const [A, B, C, obj] = pk([["Ana", "Ben", "Chloé", "CHF"], ["Lina", "Noé", "Inès", "CHF"], ["la première équipe", "la deuxième", "la troisième", "points"]]), u = obj === "CHF" ? " CHF" : " points";
return Qv("On partage " + M(nb(Nn)) + u + " entre " + A + ", " + B + " et " + C + ". " + B.charAt(0).toUpperCase() + B.slice(1) + " reçoit " + (k === 2 ? "le double" : "le triple") + " de ce que reçoit " + A + ", et " + C + " reçoit " + d + u + " de plus que " + B + ". Combien reçoit " + A + " ?", x,
"Avec " + M("x") + " la part de " + A + " : " + M("x + " + k + "x + (" + k + "x + " + d + ") = " + nb(Nn)) + ", " + M((2 * k + 1) + "x = " + nb(Nn - d)) + ", donc " + M("x = " + x) + u + " (puis " + k * x + " et " + (k * x + d) + ").",
{ ctx: "partage3", guide: [GS("Avec " + M("x") + " la part de " + A + ", la somme des trois parts est " + M("x + " + k + "x + (" + k + "x + " + d + ")") + ". Coefficient de " + M("x") + " ?", 2 * k + 1, M("1 + " + k + " + " + k + " = " + (2 * k + 1)) + "."), GS(M((2 * k + 1) + "x = \\ ?"), Nn - d, M(nb(Nn) + " - " + d + " = " + nb(Nn - d)) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + ".")],
traps: [TV(Nn / (2 * k + 1), "On retire d'abord les " + d + u + " de plus que reçoit " + C + "."), TV((Nn - d) / (k + 2), B.charAt(0).toUpperCase() + B.slice(1) + " et " + C + " reçoivent chacun " + M(k + "x") + " (plus " + d + " pour " + C + ") : " + M("x + " + k + "x + " + k + "x") + "."), TV(k * x, "C'est la part de " + B + ".")].filter((t) => ok(t, x)) }); };
const rectAire = () => { let x, k, a, c; do { x = R.int(3, 15); k = R.int(2, 8); a = R.int(1, 4); c = 2 * a * x + a * k + a * a; } while (c > 200);
return Qv("La longueur d'un rectangle dépasse sa largeur de " + k + " cm. Si l'on augmente sa longueur et sa largeur de " + a + " cm chacune, son aire augmente de " + c + " cm². Quelle est sa largeur (en cm) ?", x,
"Largeur " + M("x") + ", longueur " + M("x + " + k) + " : " + M("(x + " + a + ")(x + " + (k + a) + ") - x(x + " + k + ") = " + c) + ". En développant, les " + M("x^2") + " s'éliminent : " + M(2 * a + "x + " + (a * k + a * a) + " = " + c) + ", donc " + M("x = " + x) + " cm.",
{ ctx: "rectangle-aire", guide: [GS("Développe " + M("(x + " + a + ")(x + " + (k + a) + ")") + " : coefficient de " + M("x") + " ?", k + 2 * a, M("(x + " + a + ")(x + " + (k + a) + ") = x^2 + " + (k + 2 * a) + "x + " + a * (k + a)) + "."), GS("Soustrais " + M("x(x + " + k + ") = x^2 + " + k + "x") + " : il reste " + M(2 * a + "x + " + a * (k + a)) + ". Que vaut " + M(2 * a + "x") + " ?", c - a * (k + a), M(c + " - " + a * (k + a) + " = " + (c - a * (k + a))) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + " cm.")],
traps: [TV((c - a * k) / (2 * a), "N'oublie pas le produit " + M(a + " \\cdot " + a) + " en développant."), TV(x + k, "C'est la longueur ; on demande la largeur.")].filter((t) => ok(t, x)) }); };
add("probeq", 1, [...PQ[1], isocele, croise]);
add("probeq", 2, [...PQ[2], partage3, ...from10("probeq", 2, ["ferme", "tirelire", "entrees", "angles", "angles-rect"])]);
add("probeq", 3, [...PQ[3], rectAire, ...from10("probeq", 3, ["ages-capitaine", "billets"])]);


const is11 = (q) => !!q.parts || (q.co || []).includes(11);
globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { eq1: [(q) => !is11(q)], eqfrac: [(q) => !is11(q)], formule: [(q) => !is11(q) || q.ctx === "lentille"], probeq: [(q) => !is11(q)] });


Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), {
eq1: { lesson: {
exemple: ["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).", "\\(7(3 + x) - 2(4x + 5) = 28 - 2x\\) : \\(-x + 11 = 28 - 2x\\), \\(x = 17\\).", "\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction.", "\\(x = x + 37\\) donne \\(0 = 37\\), faux : aucune solution ; \\(3(x + 2) = 3x + 6\\) donne \\(0 = 0\\) : tous les nombres ; \\(19x = 23x\\) donne \\(x = 0\\)."],
piege: "Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés. Un « − » devant une parenthèse change le signe de chaque terme : \\(-(4x + 6) = -4x - 6\\).",
} },
formule: { lesson: {
exemple: ["\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).", "\\(V = \\frac{\\pi r^2 h}{3}\\), \\(3V = \\pi r^2 h\\), \\(h = \\frac{3V}{\\pi r^2}\\).", "\\(V = \\frac{4\\pi r^3}{3}\\), \\(r^3 = \\frac{3V}{4\\pi}\\), \\(r = \\sqrt[3]{\\frac{3V}{4\\pi}}\\) (racine cubique)."],
} },
});
const T11 = {
eq1: [
["Résoudre en regroupant les x (nombres relatifs, solution fractionnaire)", ["deuxcotes", "negatif", "fraction"]],
["Résoudre avec des parenthèses (« − » devant une parenthèse)", ["paren1", "parentheses", "moins-paren", "paren3"]],
["Résoudre avec des nombres décimaux", ["decimaux", "decparen", "dec-deuxparen"]],
["Reconnaître aucune solution, tous les nombres, x = 0", ["cas-zero", "cas-aucune", "cas-tous", "impossible", "indeterminee", "cas-identite"]],
["Résoudre quand les x² s'éliminent (identités remarquables)", ["carres1", "carres-elimines", "carres-simples", "carres-deux", "identites", "carre-mots"]],
["Trouver l'erreur dans une résolution", ["erreur", "erreur-paren"]]],
eqfrac: [
["Résoudre avec une fraction", ["xsura", "numerateur", "coefficient"]],
["Résoudre avec deux fractions (dénominateur commun, produit en croix)", ["deuxfractions", "croix1", "croix", "xdeuxcotes", "troupeau", "croix3"]],
["Résoudre quand un « − » précède une fraction", ["moins1", "deuxnumerateurs", "sommefractions", "trois"]],
["Trouver l'erreur (multiplier chaque terme, signes)", ["erreur1", "erreur", "erreur3"]]],
formule: [
["Isoler une lettre en une opération", ["vitesse", "electricite", "perimetre", "droite", "force", "pression", "moyenne", "duree"]],
["Isoler une lettre en deux opérations ou plus", ["isocele", "triangle", "rectangle", "acceleration", "temperature", "milieu", "chaleur", "gaz", "trapeze-c", "cylindre-aire", "moyenne3"]],
["Isoler une lettre au carré ou au cube (racine)", ["carre", "disque", "cylindre", "cinetique", "cone", "pythagore", "puissance", "chute", "sphere", "cone-r", "boule"]],
["Choisir la bonne formule, trouver l'erreur", ["choix-triangle", "choix-pave", "choix-rectangle", "choix-disque", "choix-cone", "choix-boule", "erreur"]]],
probeq: [
["Mettre en équation : nombres (consécutifs, nombre cherché)", ["consecutifs", "calculatrices", "suite"]],
["Mettre en équation : géométrie (périmètre, angles, aire)", ["isocele", "trapeze", "angles", "angles-rect", "rectangle-aire"]],
["Mettre en équation : âges et partages", ["ages", "partage3", "ages-capitaine", "partage"]],
["Mettre en équation : prix, pourcentages, moyennes", ["notes", "reduction", "fractions", "ferme", "tirelire", "entrees", "billets", "tarifs", "salaire", "restaurant"]],
["Mettre en équation : mouvements", ["croisement", "poursuite"]]] };
const C11L = {
eq1: ["Résoudre une équation : cas directs", "Résoudre avec parenthèses, signes, cas particuliers", "Résoudre en plusieurs étapes (identités, décimaux)"],
eqfrac: ["Résoudre avec une ou deux fractions", "Résoudre avec produit en croix, « − » devant une fraction", "Résoudre avec plusieurs fractions"],
formule: ["Transformer une formule : cas directs", "Transformer une formule en deux étapes, avec un carré", "Transformer une formule (carré, cube, racine)"],
probeq: ["Mettre en équation : cas directs", "Mettre en équation (pourcentages, parts, angles)", "Mettre en équation en plusieurs étapes"] };
const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T11)) {
if (typeof TECH !== "undefined") getter(TECH, id, T11[id]);
if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]);
}



const S6 = ((globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C06"] = (globalThis.JJ_SUB["CO.11C06"] || []).filter((x) => x.label !== "Équations 1"));
S6.push({ label: "Équations 1", sub: "1er degré, fractions, formules, mise en équation", ids: ["eq1", "eqfrac", "formule", "probeq"] });
S6.sort((x, y) => x.label.localeCompare(y.label));
})();









(function () {
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
eq2: ["Utiliser le produit nul (cas directs)", "Produit nul : plusieurs facteurs, ramener à 0", "Ramener à un produit nul en plusieurs étapes"],
eq2fact: ["Résoudre en factorisant : cas directs", "Résoudre en factorisant : coefficients, choisir la méthode", "Résoudre en factorisant en plusieurs étapes"],
eq2disc: ["Discriminant et formule de Viète", "Formule avec a ≠ 1, Δ = 0, paramètre", "Formule : racines, paramètre, forme non ordonnée"],
});

if (typeof TECH !== "undefined") Object.assign(TECH, {
eq2: [
["Résoudre une équation produit nul", ["deux-facteurs", "facteur-frac", "x-facteur", "a-moins-x"]],
["Produit nul : carré, trois facteurs, facteur jamais nul", ["carre-nul1", "carre-nul", "trois-facteurs", "difference-carres", "facteur-positif", "trois-mix"]],
["Ramener à 0 avant d'utiliser le produit nul", ["ramener-x", "erreur", "pas-zero", "simplifier-interdit", "carre-ramener"]],
["Écrire une équation dont on connaît les solutions", ["construire1", "construire-eq", "construire"]],
],
eq2fact: [
["Résoudre x² = a (et (x + a)² = b)", ["direct", "direct-plus", "direct-frac", "carre-egal", "frac-coef"]],
["Résoudre en mettant en évidence", ["evidence", "evidence-frac", "facteur-commun"]],
["Résoudre avec une identité remarquable", ["diffcarres1", "carre-parfait", "carres-egaux", "carre-desordre"]],
["Résoudre en factorisant un trinôme (somme et produit)", ["trinome-simple", "trinome", "ramener-zero", "facteur-num"]],
["Choisir la méthode, trouver l'erreur", ["methode", "erreur"]],
],
eq2disc: [
["Calculer le discriminant, prévoir le nombre de solutions", ["delta", "nb-solutions", "delta-negatif"]],
["Résoudre avec la formule de Viète", ["formule-entiers", "formule-a", "delta-nul"]],
["Ramener à ax² + bx + c = 0, puis appliquer la formule", ["ramener1", "ramener", "developper"]],
["Solutions avec des racines carrées (valeurs exactes)", ["racines", "racines-a"]],
["Trouver un paramètre (une seule solution)", ["parametre-b", "parametre", "parametre-a"]],
["Trouver l'autre solution d'une équation", ["autre-solution", "viete"]],
],
probeq2: [
["Mettre en équation un problème de nombres", ["nombres", "consecutifs", "somme-produit", "inverse", "pense-nombre", "cartes"]],
["Mettre en équation un problème de longueurs et d'aires", ["rectangle", "bordure", "cadre", "aire-perimetre", "trois-carres", "jardin", "boite", "carre-double"]],
["Mettre en équation avec Pythagore", ["pythagore"]],
["Mettre en équation un mouvement, une vitesse, un prix", ["chute", "balle", "velo", "car-prix", "balle-formule"]],
],
});

globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { eq2disc: ["viete"], probeq2: ["carre-agrandi"] });

(CO_X.txt[11] = CO_X.txt[11] || {}).eq2disc = Object.assign(CO_X.txt[11].eq2disc || {}, { label: "Équations du 2e degré (formule de Viète)" });
if (typeof VARX !== "undefined") {
const xm = (r) => (r < 0 ? "x + " + -r : "x - " + r), Pn = (v) => (v < 0 ? "(" + v + ")" : String(v)), G3 = () => GEN.eq2disc(3);
const AUTRE = () => { let r1, r2; do { r1 = R.int(-9, 9); r2 = R.int(-9, 9); } while (!r1 || !r2 || r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2;
const T = "x^2" + (S < 0 ? " + " + -S : " - " + S) + "x" + (Pp < 0 ? " - " + -Pp : " + " + Pp);
return { co: [11], ctx: "autre-solution", q: "L'équation " + M(T + " = 0") + " a la solution " + M("x = " + r1) + ". Factorise-la sous la forme " + M("(" + xm(r1) + ")(x - r)") + " pour trouver l'autre solution " + M("r") + ".",
spec: { kind: "value", value: r2 },
sol: "Le terme constant de " + M("(" + xm(r1) + ")(x - r)") + " est " + M(Pn(-r1) + " \\cdot (-r) = " + r1 + "r") + " : " + M(r1 + "r = " + Pp) + ", donc " + M("r = " + r2) + ". Contrôle : " + M("(" + xm(r1) + ")(" + xm(r2) + ") = " + T) + ".",
guide: [GS("Développe " + M("(" + xm(r1) + ")(x - r)") + " : le terme constant vaut " + M(r1 + "r") + ". Il doit valoir " + M(Pp) + " : " + M("r = \\ ?"), r2, M(r1 + "r = " + Pp) + ", " + M("r = " + r2) + ".")],
traps: [{ v: -r2, m: "Les solutions sont les nombres qui annulent les facteurs : " + M(xm(r2) + " = 0") + " donne " + M("x = " + r2) + "." }, { v: Pp, m: "C'est le produit des deux solutions : divise par " + M(r1) + "." }, { v: S, m: "C'est la somme des deux solutions." }].filter((t) => t.v !== r2) }; };
VARX.eq2disc = VARX.eq2disc || {};
VARX.eq2disc[3] = (VARX.eq2disc[3] || []).concat([AUTRE, G3, G3, G3, G3, G3]);
}



const S6 = ((globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C06"] = (globalThis.JJ_SUB["CO.11C06"] || []).filter((s) => s.label !== "Équations 2"));
S6.push({ label: "Équations 2", sub: "2e degré : produit nul, factoriser, formule, problèmes", ids: ["eq2", "eq2fact", "eq2disc", "probeq2"] });
S6.sort((a, b) => a.label.localeCompare(b.label));
})();

