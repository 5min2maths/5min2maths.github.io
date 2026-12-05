






(function () {

const nb = (v) => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "−");
const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const plain = (html) => `<div class="act-out">${html}</div>`;
const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const hunt = (o) => Object.assign(hunt0(o), { o, mk: hunt0 });
const hunt0 = (o) => (box, onWin) => {
let x = o.ask ? null : o.start, step = 0;
const draw = () => {
const s = Math.min(step, o.wins.length - 1), fig = x === null ? (o.blank ? o.blank(s) : "") : o.show(x, s);
const ctl = o.ask ? actAnswerHtml(o.label || "Ta réponse") : actStepper(o.label || "x", nb(x), "x");
box.innerHTML = fig + ctl + (o.note ? `<div class="small muted">${o.note}</div>` : "");
if (o.ask) {
const inp = box.querySelector(".act-in"); if (x !== null) inp.value = nb(x).replace("−", "-");
const go = () => { const v = Number(String(inp.value).replace(/,/g, ".").replace("−", "-").replace(/\s/g, "")); if (inp.value.trim() === "" || !isFinite(v)) { $hint(box, "Tape un nombre."); return; } x = v; draw(); if (!check()) $hint(box, o.miss || "Pas encore : regarde la figure, puis recalcule."); };
actAnswerBind(box, go);
} else box.querySelectorAll('[data-st="x"]').forEach((b) => (b.onclick = () => { x = Math.max(o.min, Math.min(o.max, +(x + +b.dataset.d * (o.step || 1)).toFixed(6))); draw(); check(); }));
};
const check = () => { if (step >= o.wins.length) return false; const m = o.wins[step](x); if (m) { onWin(step, m); step++; if (o.ask) x = null; draw(); return true; } return false; };
draw();
};
const W = (target, msg) => (x) => (Math.abs(x - target) < 1e-9 ? msg : "");
const R = (x, y, w, h, cls, sw = 0.8) => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" class="${cls}" stroke="var(--ink)" stroke-width="${sw}"/>`;




const square = (n, cls) => { const u = 14, x0 = 104, yb = 117; let g = `<rect x="${x0}" y="${yb - 8 * u}" width="${8 * u}" height="${8 * u}" fill="none" stroke="var(--ink-soft)" stroke-dasharray="3 3"/>`;
for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<rect x="${x0 + i * u}" y="${yb - (j + 1) * u}" width="${u}" height="${u}" class="${cls}" stroke="var(--ink)" stroke-width="0.4"/>`;
return svg(320, 122, g, "carré de côté " + n); };

const cube = (n, cls) => { const u = 11, dx = 5.5, dy = -4.4, x0 = Math.round(160 - (n * (u + dx)) / 2), y0 = Math.round(66 + (n * (u - dy)) / 2), a = n * u, top = y0 - a;
const P = (pts) => pts.map((p) => p.map((v) => +v.toFixed(1)).join(",")).join(" ");
const ln = (x1, y1, x2, y2) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" stroke="var(--ink)" stroke-width="0.4"/>`;
let g = `<polygon points="${P([[x0, top], [x0 + a, top], [x0 + a + n * dx, top + n * dy], [x0 + n * dx, top + n * dy]])}" class="${cls}" opacity="0.55" stroke="var(--ink)" stroke-width="0.8"/>`
+ `<polygon points="${P([[x0 + a, y0], [x0 + a, top], [x0 + a + n * dx, top + n * dy], [x0 + a + n * dx, y0 + n * dy]])}" class="${cls}" opacity="0.75" stroke="var(--ink)" stroke-width="0.8"/>`
+ R(x0, top, a, a, cls);
for (let i = 1; i < n; i++) g += ln(x0 + i * u, top, x0 + i * u, y0) + ln(x0, top + i * u, x0 + a, top + i * u)
+ ln(x0 + i * u, top, x0 + i * u + n * dx, top + n * dy) + ln(x0 + i * dx, top + i * dy, x0 + a + i * dx, top + i * dy)
+ ln(x0 + a + i * dx, y0 + i * dy, x0 + a + i * dx, top + i * dy) + ln(x0 + a, top + i * u, x0 + a + n * dx, top + i * u + n * dy);
return svg(320, 132, g, "cube d'arête " + n); };



const rect28 = (x) => { const k = 34, a = k * Math.SQRT2, b = k * Math.sqrt(8), x0 = 100, y0 = 6 + b;
return svg(320, 172, R(x0 - a, y0, a, a, "f-soft") + T(x0 - a / 2, y0 + a / 2 + 4, "aire 2", "middle", 11)
+ R(x0, y0 - b, b, b, "f-soft") + T(x0 + b / 2, y0 - b / 2 + 4, "aire 8", "middle", 11)
+ R(x0, y0, b, a, "f-fill2", 1.4) + T(x0 + b / 2, y0 + a / 2 + 4, x === null ? "aire ?" : "aire " + nb(x), "middle", 12, "f-txt f-accent")
+ T(x0 + b + 6, y0 + a / 2 + 4, "√2", "start") + T(x0 + b / 2, y0 + a + 15, "√8"), "rectangle de côtés √2 et √8"); };

const sq72 = (x) => { const S = 120, u = S / 6, x0 = 90, y0 = 6; let g = R(x0, y0, S, S, "f-soft", 1.4);
if (x !== null && Number.isInteger(x) && x >= 1 && x <= 7) {
for (let i = 0; i < x; i++) for (let j = 0; j < x; j++) g += `<rect x="${x0 + i * u}" y="${y0 + j * u}" width="${u}" height="${u}" class="f-fill2" stroke-width="1"/>`;
g += T(x0 + u / 2, y0 + u / 2 + 4, "2", "middle", 10); }
return svg(320, 166, g + T(x0 + S / 2, y0 + S + 16, "aire 72") + T(x0 + S + 22, y0 + S / 2 + 4, "côté a√2", "start", 11), "carré d'aire 72"); };

const seg3 = (x) => { const k = 26, s3 = k * Math.sqrt(3), x0 = 20, l1 = k * Math.sqrt(12), l2 = k * Math.sqrt(27);
const ln = (a, b, y1, y2, cls, w) => `<line x1="${+a.toFixed(1)}" y1="${y1}" x2="${+b.toFixed(1)}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;
let g = ln(x0, x0 + l1, 30, 30, "f-line", 4) + ln(x0 + l1, x0 + l1 + l2, 30, 30, "f-accent", 4) + T(x0 + l1 / 2, 20, "√12") + T(x0 + l1 + l2 / 2, 20, "√27");
if (x !== null && Number.isInteger(x) && x >= 1 && x <= 12) { const L = Math.min(x * s3, 290); g += ln(x0, x0 + L, 64, 64, "f-line", 4);
for (let i = 0; i <= x && i * s3 <= 290; i++) g += ln(x0 + i * s3, x0 + i * s3, 57, 71, "f-line", 1.2);
g += T(x0, 88, nb(x) + " fois √3", "start", 11); }
return svg(320, 96, g, "segments de longueurs √12 et √27"); };

Object.assign(ACTIVE, {
rac: {
predict: { q: "Combien vaut \\(\\sqrt{9 + 16}\\) ?", choices: ["7", "5", "25"], good: 1, why: "On calcule d'abord sous la racine : \\(\\sqrt{25} = 5\\). Ce n'est pas \\(\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7\\) !" },
defis: ["Agrandis le carré jusqu'à une aire de 49.", "Maintenant c'est un cube : agrandis-le jusqu'à un volume de 125.", "Retour au carré : quel est le plus grand côté entier dont l'aire reste sous 50 ?"],
play: hunt({ label: "Côté", start: 2, min: 1, max: 8,
show: (x, s) => s === 1 ? cube(x, "f-fill") + plain("arête " + x + " → volume " + x + "³ = " + x + " · " + x + " · " + x + " = <b>" + x ** 3 + "</b>")
: square(x, s === 2 && x * x > 50 ? "f-fill2" : "f-fill") + plain("côté " + x + " → aire " + x + "² = <b>" + x * x + "</b>" + (s === 2 ? (x * x < 50 ? " (sous 50)" : " (dépasse 50)") : "")),
wins: [W(7, "Côté 7 : \\(7^2 = 49\\), donc \\(\\sqrt{49} = 7\\). La racine carrée donne le côté du carré."),
W(5, "Arête 5 : \\(5 \\cdot 5 \\cdot 5 = 125\\), donc \\(\\sqrt[3]{125} = 5\\). La racine cubique donne l'arête du cube."),
W(7, "\\(7^2 = 49 < 50 < 64 = 8^2\\), donc \\(\\sqrt{50}\\) est entre 7 et 8.")] }),
},
racprop: {

retiens: { regle: "\\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\) (\\(a, b\\) positifs). Pour simplifier, on sort le plus grand carré parfait : \\(\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}\\). On additionne seulement des racines semblables : \\(2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\). La racine cubique suit la même règle pour le produit : \\(\\sqrt[3]{a} \\cdot \\sqrt[3]{b} = \\sqrt[3]{ab}\\). Pour encadrer une racine cubique, on cherche les cubes voisins : \\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(-5 < \\sqrt[3]{-100} < -4\\).", exemple: ["\\(\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4\\).", "\\(\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\).", "\\(\\sqrt[3]{2} \\cdot \\sqrt[3]{4} = \\sqrt[3]{8} = 2\\)."] },
predict: { q: "Laquelle de ces égalités est vraie ?", choices: ["\\(\\sqrt{9} \\cdot \\sqrt{16} = \\sqrt{9 \\cdot 16}\\)", "\\(\\sqrt{9} + \\sqrt{16} = \\sqrt{9 + 16}\\)", "les deux"], good: 0,
why: "\\(\\sqrt{9} \\cdot \\sqrt{16} = 3 \\cdot 4 = 12\\), et \\(\\sqrt{144} = 12\\) aussi. Mais \\(\\sqrt{9} + \\sqrt{16} = 7\\), alors que \\(\\sqrt{25} = 5\\). La racine d'un produit est le produit des racines ; pour une somme, ça ne marche pas." },
defis: ["Le rectangle a pour côtés \\(\\sqrt{2}\\) et \\(\\sqrt{8}\\). Calcule son aire \\(\\sqrt{2} \\cdot \\sqrt{8}\\).", "Un carré a une aire de 72. Son côté s'écrit \\(a\\sqrt{2}\\) : trouve \\(a\\).", "\\(\\sqrt{12} + \\sqrt{27} = a\\sqrt{3}\\) : trouve \\(a\\).", "Même règle du produit pour les racines cubiques : calcule \\(\\sqrt[3]{2} \\cdot \\sqrt[3]{4}\\).",  "Encadrer : \\(\\sqrt[3]{-100}\\) est entre deux entiers consécutifs. Essaie des cubes et donne le plus petit des deux."],
play: hunt({ ask: true, label: "Ta réponse",
blank: (s) => [rect28(null), sq72(null), seg3(null), plain("∛2 · ∛4 = ?"), plain("Laisse le signe de côté : quel cube est juste en dessous de 100 ? Puis remets le « − ».")][s],
show: (x, s) => [rect28(x) + plain("tu proposes " + nb(x) + " ; " + nb(x) + "² = " + nb(x * x) + " (il faut 2 · 8 = 16)"),
sq72(x) + plain(nb(x) + " × " + nb(x) + " carrés d'aire 2 = " + nb(2 * x * x) + " (il faut 72)"),
seg3(x) + plain("√12 + √27 ≈ 8,66 ; " + nb(x) + "√3 ≈ " + nb(+(x * Math.sqrt(3)).toFixed(2))),
plain("tu proposes " + nb(x) + " ; " + nb(x) + "³ = " + nb(x ** 3) + " (il faut 2 · 4 = 8)"),
plain("(" + nb(x) + ")³ = " + nb(x ** 3) + (x ** 3 <= -100 ? " : en dessous de −100" : " : au-dessus de −100") + (Number.isInteger(x) && x < 0 ? " ; et (" + nb(x + 1) + ")³ = " + nb((x + 1) ** 3) : ""))][s],
wins: [W(4, "\\(\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{2 \\cdot 8} = \\sqrt{16} = 4\\). Le produit de deux racines est la racine du produit."),
W(6, "\\(72 = 36 \\cdot 2\\), donc \\(\\sqrt{72} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}\\). On sort le plus grand carré parfait (36 carrés d'aire 2)."),
W(5, "\\(\\sqrt{12} = 2\\sqrt{3}\\) et \\(\\sqrt{27} = 3\\sqrt{3}\\), donc la somme vaut \\(5\\sqrt{3}\\). On n'additionne que des racines semblables."),
W(2, "\\(\\sqrt[3]{2} \\cdot \\sqrt[3]{4} = \\sqrt[3]{8} = 2\\), car \\(2^3 = 8\\). La racine cubique suit la même règle pour le produit."),
W(-5, "\\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(4 < \\sqrt[3]{100} < 5\\). Avec le signe : \\(-5 < \\sqrt[3]{-100} < -4\\) (l'ordre s'inverse). Le plus petit est \\(-5\\).")] }),
},
});
})();



(function () {

const nb = (v) => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "−");
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n, d) => { const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n).replace("-", "−") : String(n).replace("-", "−") + "/" + d; };
const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const sup = (n) => String(n).split("").map((c) => SUP[c] || c).join("");
const ok = (good, low) => (good ? '<b class="act-ok">✓ égalité</b>' : low ? "trop petit" : "trop grand");
const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;





const hunt = (o) => Object.assign(hunt0(o), { o, mk: hunt0 });
const hunt0 = (o) => (box, onWin) => {
let x = o.ask ? null : o.start, step = 0;
const draw = () => {
const s = Math.min(step, o.wins.length - 1), fig = x === null ? (o.blank ? o.blank(s) : "") : o.show(x, s);
const ctl = o.ask ? (actAnswerHtml(o.label || "Ta réponse"))
: actStepper(o.label || "x", nb(x), "x");
box.innerHTML = fig + ctl + (o.note ? `<div class="small muted">${o.note}</div>` : "");
if (o.ask) {
const inp = box.querySelector(".act-in"); if (x !== null) inp.value = nb(x).replace("−", "-"); const go = () => { const v = Number(String(inp.value).replace(/,/g, ".").replace("−", "-").replace(/\s/g, "").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/, (s, u, w) => String(u / w))); if (inp.value.trim() === "" || !isFinite(v)) { $hint(box, "Tape un nombre."); return; } x = v; draw(); if (!check()) $hint(box, o.miss || (box.querySelector("svg.fig") ? "Pas encore : regarde la figure, puis recalcule." : "Pas encore : relis les calculs affichés, puis recalcule.")); };
actAnswerBind(box, go);
} else box.querySelectorAll('[data-st="x"]').forEach((b) => (b.onclick = () => { x = Math.max(o.min, Math.min(o.max, +(x + +b.dataset.d * (o.step || 1)).toFixed(6))); draw(); check(); }));
};
const check = () => { if (step >= o.wins.length) return false; const m = o.wins[step](x); if (m) { onWin(step, m); step++; if (o.ask) x = null; draw(); return true; } return false; };
draw();
};
const W = (target, msg) => (x) => (Math.abs(x - target) < 1e-9 ? msg : "");

const bar = (a, b, n, y, cls) => { const x0 = 20, w = 280; let g = `<rect x="${x0}" y="${y}" width="${w}" height="18" class="f-soft" stroke="var(--ink)" stroke-width="1"/><rect x="${x0}" y="${y}" width="${(w * a) / b}" height="18" class="${cls}"/>`;
if (n && n <= 60) for (let k = 1; k < n; k++) g += `<line x1="${x0 + (w * k) / n}" y1="${y}" x2="${x0 + (w * k) / n}" y2="${y + 18}" class="f-line" stroke-width="0.6"/>`;
return g; };
const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L = (x1, y1, x2, y2, cls = "f-line", w = 1.6) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;

const line = (from, to) => { const X = (v) => 160 + v * 12; let g = L(10, 30, 310, 30); for (let v = -12; v <= 12; v++) g += L(X(v), 26, X(v), 34, "f-line", v % 5 ? 0.6 : 1.2) + (v % 5 ? "" : T(X(v), 50, String(v).replace("-", "−"), "middle", 10));
if (from !== null) g += `<circle cx="${X(from)}" cy="30" r="5" class="f-dot"/>`; if (to !== null && Math.abs(to) <= 12) g += `<path d="M${X(from)},22 Q${(X(from) + X(to)) / 2},2 ${X(to)},22" class="f-accent" fill="none" stroke-width="2"/><circle cx="${X(to)}" cy="30" r="5" class="f-accent"/>`;
return svg(320, 58, g, "droite graduée"); };

const thal = (k, labs) => { const A = [30, 120], B = [290, 140], C = [230, 20], D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
let g = `<polygon points="${A} ${B} ${C}" class="f-shape"/>` + L(D[0], D[1], E[0], E[1], "f-accent", 2.4) + T(A[0] - 10, A[1] + 4, "A") + T(B[0] + 8, B[1] + 4, "B") + T(C[0] + 8, C[1], "C") + T(D[0], D[1] + 16, "D") + T(E[0] - 8, E[1] - 6, "E");
const mid = (P, Q, dy) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + dy];
for (const [k2, P, Q, dy] of [["AD", A, D, 16], ["DB", D, B, 16], ["AE", A, E, -8], ["EC", E, C, -8], ["DE", D, E, 0], ["BC", B, C, 0]]) if (labs[k2]) { const [x, y] = mid(P, Q, dy); g += T(x + (k2 === "DE" || k2 === "BC" ? 14 : 0), y, labs[k2], "middle", 12, /\?/.test(labs[k2]) ? "f-txt f-accent" : "f-txt"); }
return svg(320, 160, g, "configuration de Thalès"); };
const plain = (html) => `<div class="act-out">${html}</div>`;

Object.assign(ACTIVE, {
pct: {

retiens: { regle: "Une hausse de \\(p\\,\\%\\) multiplie par \\(1 + \\frac{p}{100}\\) ; une baisse de \\(p\\,\\%\\), par \\(1 - \\frac{p}{100}\\). Hausse en % : l'augmentation divisée par le prix de départ. Pour retrouver le prix de départ, on divise par le coefficient.", exemple: ["De 50 à 60 CHF : \\(\\frac{10}{50} = 20\\,\\%\\) de hausse.", "Après \\(+25\\,\\%\\), 100 CHF : départ \\(100 \\div 1{,}25 = 80\\) CHF.", "\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) : \\(\\cdot 1{,}2 \\cdot 0{,}8 = \\cdot 0{,}96\\), soit \\(-4\\,\\%\\)."], piege: "\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) ne ramène pas au prix de départ : la baisse porte sur un prix déjà augmenté." },
predict: { q: "Un prix augmente de 20 %, puis baisse de 20 %. Il est finalement…", choices: ["égal au prix de départ", "plus bas", "plus haut"], good: 1, why: "× 1,2 puis × 0,8 = × 0,96 : la baisse porte sur un prix déjà augmenté. Il baisse de 4 %." },
defis: ["Prix de départ 100 CHF : prix après +20 % puis −20 % ?", "Un prix passe de 50 à 60 CHF : hausse en % ?", "Après une hausse de 25 %, un objet coûte 100 CHF. Prix de départ ?"], garde: [1, 2],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["100 · 1,2 · 0,8", "(60 − 50) ÷ 50", "100 ÷ 1,25"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(96, "100 · 1,2 = 120, puis 120 · 0,8 = 96 CHF."), W(20, "10 ÷ 50 = 0,2 = 20 % : on divise par le prix de DÉPART."), W(80, "On divise par le coefficient 1,25 : 80 CHF (et non 100 − 25 % = 75).")] }),
},
racenc: {
predict: { q: "Entre quels entiers se trouve √50 ?", choices: ["7 et 8", "24 et 26", "5 et 6"], good: 0, why: "49 < 50 < 64, donc 7 < √50 < 8. La racine n'est pas la moitié !" },
defis: ["Plus petit entier au-dessus de √50 ?", "Combien d'entiers n vérifient 6 < √n < 7 ?", "Plus grand entier n tel que √n < 10 ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["vérifie : " + nb(x) + "² = " + nb(x * x) + " (comparer à 50)", "il faut 36 < n < 49 ; tu proposes " + nb(x), "vérifie : √" + nb(x) + " < 10 ⇔ " + nb(x) + " < 100"][s]),
wins: [W(8, "8² = 64 > 50 et 7² = 49 < 50."), W(12, "De 37 à 48 : 12 entiers."), W(99, "n < 100 : le plus grand est 99.")] }),
},
tradexpr: {
predict: { q: "« Le double de la somme de 3 et 4 » vaut…", choices: ["10", "14", "11"], good: 1, why: "Le premier mot dit la dernière opération : on double la SOMME, 2 · (3 + 4) = 14. 2 · 3 + 4 = 10 serait « la somme du double de 3 et de 4 »." },
defis: ["La somme de 5 et du triple de 4 ?", "Le triple de la somme de 5 et 4 ?", "Le carré de la différence entre 9 et 4 ?"],
play: hunt({ ask: true, label: "Résultat", show: (x, s) => plain(["5 + 3 · 4", "3 · (5 + 4)", "(9 − 4)²"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(17, "5 + 12 = 17 : la somme est la dernière opération."), W(27, "3 · 9 = 27 : le triple est la dernière opération."), W(25, "5² = 25 : on calcule la différence d'abord.")] }),
},
fimg: {
predict: { q: "f(x) = x² − 3. Combien de nombres ont pour image 6 ?", choices: ["un seul", "deux", "aucun"], good: 1, why: "x² − 3 = 6 ⇔ x² = 9 ⇔ x = 3 ou x = −3 : deux antécédents. Une image est unique, un antécédent pas forcément." },
defis: ["f(x) = x² − 3 : calcule f(−4).", "Antécédent POSITIF de 6 ?", "Antécédent NÉGATIF de 6 ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(s === 0 ? "f(−4) = (−4)² − 3 ; tu proposes <b>" + nb(x) + "</b>" : "f(" + nb(x) + ") = " + nb(x * x - 3)),
wins: [W(13, "(−4)² = 16, 16 − 3 = 13."), W(3, "f(3) = 9 − 3 = 6."), W(-3, "f(−3) = 9 − 3 = 6 aussi : deux antécédents.")] }),
},
modaff: {
predict: { q: "Taxi A : 6 CHF + 2 CHF/km. Taxi B : 3 CHF/km. Pour 10 km, le moins cher est…", choices: ["A", "B", "ils coûtent pareil"], good: 0, why: "A : 6 + 20 = 26 CHF ; B : 30 CHF. Au-delà de 6 km, la part fixe de A est « remboursée »." },
defis: ["Prix de A pour 10 km ?", "Pour combien de km les deux taxis coûtent-ils le même prix ?", "Prix commun à cette distance ?"], garde: [1, 2],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(s === 1 ? "A(" + nb(x) + ") = " + nb(6 + 2 * x) + " ; B(" + nb(x) + ") = " + nb(3 * x) : "tu proposes <b>" + nb(x) + "</b> CHF"),
wins: [W(26, "6 + 2 · 10 = 26 CHF."), W(6, "6 + 2x = 3x ⇔ x = 6 km."), W(18, "6 + 12 = 18 = 3 · 6 CHF.")] }),
},
f2: {
predict: { q: "La parabole f(x) = x² − 4x + 3 a son sommet en x = …", choices: ["2", "−2", "3"], good: 0, why: "x_S = −b ÷ (2a) = 4 ÷ 2 = 2 : c'est aussi le milieu des zéros 1 et 3." },
defis: ["Abscisse du sommet de x² − 6x + 5 ?", "Ordonnée du sommet ?", "Plus grand zéro ?"],
play: hunt({ ask: true, label: "Ta réponse", blank: () => FIG.plot([{ f: (t) => t * t - 6 * t + 5 }], [], { numbers: true, xr: [-2, 8], yr: [-5, 8] }), show: (x) => FIG.plot([{ f: (t) => t * t - 6 * t + 5 }], [[x, 0, ""]], { numbers: true, xr: [-2, 8], yr: [-5, 8] }) + plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "x_S = 6 ÷ 2 = 3."), W(-4, "f(3) = 9 − 18 + 5 = −4."), W(5, "(x − 1)(x − 5) = 0 : zéros 1 et 5.")] }),
},
optim: {

retiens: { exemple: ["Rectangle de périmètre 20 : aire \\(x(10 - x)\\), maximale au sommet \\(x = 5\\) : un carré de 25 m²."] },
predict: { q: "Avec 20 m de clôture, quel rectangle a la plus grande aire ?", choices: ["2 m × 8 m", "5 m × 5 m", "1 m × 9 m"], good: 1, why: "Aire x(10 − x), maximale au sommet x = 5 : un carré de 25 m²." },
defis: ["Règle la largeur pour une aire de 21 m².", "Puis pour 24 m².", "Trouve l'aire maximale (largeur 5)."],
play: hunt({ label: "Largeur (m)", start: 1, min: 1, max: 9,
show: (x) => { let g = `<rect x="40" y="10" width="${x * 24}" height="${(10 - x) * 12}" class="f-fill" stroke="var(--ink)"/>`; return svg(320, 130, g, "rectangle") + plain("largeur " + x + " m, longueur " + (10 - x) + " m → aire <b>" + x * (10 - x) + " m²</b>"); },
wins: [(x) => (x * (10 - x) === 21 ? "3 × 7 = 21 (ou 7 × 3)." : ""), (x) => (x * (10 - x) === 24 ? "4 × 6 = 24." : ""), W(5, "5 × 5 = 25 m² : le sommet de la parabole x(10 − x).")] }),
},
euclide: {

retiens: { regle: "Théorème de la hauteur : dans un triangle rectangle, la hauteur issue de l'angle droit coupe l'hypoténuse en deux segments \\(p\\) et \\(q\\), et \\(h^2 = p \\cdot q\\).", exemple: ["\\(p = 4\\) et \\(q = 9\\) : \\(h^2 = 36\\), donc \\(h = 6\\).", "\\(p = 2\\) et \\(q = 8\\) : \\(h^2 = 16\\), donc \\(h = 4\\)."], piege: "\\(h^2 = p \\cdot q\\) : la hauteur n'est pas la moyenne des deux segments (6, pas 6,5)." },
predict: { q: "Triangle rectangle : la hauteur coupe l'hypoténuse en 2 cm et 8 cm. La hauteur mesure…", choices: ["5 cm", "4 cm", "10 cm"], good: 1, why: "Théorème de la hauteur : h² = 2 · 8 = 16, h = 4 (et non la moyenne 5)." },
defis: ["h pour des segments de 4 et 9 ?", "Cathète a (projection 4, hypoténuse 13) au carré : a² = ?", "h pour des segments de 2 et 8 ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["h² = 4 · 9", "a² = p · c = 4 · 13", "h² = 2 · 8"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(6, "√36 = 6."), W(52, "a² = 52, a = 2√13."), W(4, "√16 = 4.")] }),
},
angtri: {
predict: { q: "La somme des angles d'un pentagone vaut…", choices: ["360°", "540°", "900°"], good: 1, why: "On le découpe en 3 triangles depuis un sommet : 3 · 180° = 540°. En général (n − 2) · 180°." },
defis: ["Chaque angle d'un hexagone régulier (en degrés) ?", "Nombre de côtés d'un polygone régulier dont chaque angle vaut 108° ?", "Un octogone se découpe en combien de triangles depuis un sommet ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["(6 − 2) · 180 = 720, divisé par 6", "angle extérieur 180 − 108 = 72° ; 360 ÷ 72", "n − 2 triangles"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(120, "720 ÷ 6 = 120°."), W(5, "360 ÷ 72 = 5 : le pentagone régulier."), W(6, "8 − 2 = 6 triangles : 6 · 180° = 1080°.")] }),
},
trigexact: {
predict: { q: "Une route de pente 100 % fait avec l'horizontale un angle de…", choices: ["90°", "45°", "100°"], good: 1, why: "Pente = tan(angle) ; 100 % ⇔ tan = 1 ⇔ 45° : on monte de 1 m pour 1 m d'avance." },
defis: ["Hypoténuse 12, angle 30° : côté opposé ?", "Pente d'une route inclinée à 45° (en %) ?", "Hypoténuse 20, angle 60° : côté adjacent ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["12 · sin 30° = 12 · 1/2", "tan 45° = 1", "20 · cos 60° = 20 · 1/2"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(6, "sin 30° = 1/2 : 6."), W(100, "tan 45° = 1 : 100 %."), W(10, "cos 60° = 1/2 : 10.")] }),
},
ensembles: {

retiens: { regle: "\\([a \\, ; b]\\) : bornes comprises. \\(]a \\, ; b[\\) : bornes exclues. \\([a \\, ; b[\\) : \\(a\\) compris, \\(b\\) exclu. Le crochet tourné vers l'extérieur exclut la borne." },
predict: { q: "Combien de nombres entiers l'intervalle ]2 ; 5] contient-il ?", choices: ["4", "3", "2"], good: 1, why: "Crochet tourné vers l'extérieur en 2 : 2 est exclu ; 5 est compris. Il reste 3, 4, 5." },
defis: ["Nombre d'entiers de [−3 ; 4] ?", "Nombre d'entiers de [−3 ; 4] ∩ ]0 ; 9[ ?", "Plus petit entier de ]−2 ; 7] ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["de −3 à 4, bornes comprises", "partie commune : ]0 ; 4]", "−2 est exclu"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(8, "−3, −2, −1, 0, 1, 2, 3, 4 : 8 entiers."), W(4, "]0 ; 4] : 1, 2, 3, 4."), W(-1, "−2 exclu : le plus petit est −1.")] }),
},
domaine: {
predict: { q: "Pour f(x) = √(x − 3), quel nombre est interdit ?", choices: ["3", "0", "2"], good: 2, why: "Sous la racine, il faut x − 3 ≥ 0, donc x ≥ 3 : 2 est interdit, 3 est permis (√0 = 0)." },
defis: ["f(x) = 1/(x − 7) : valeur interdite ?", "f(x) = √(x + 5) : plus petite valeur permise ?", "f(x) = 1/(x² − 16) : valeur interdite positive ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["dénominateur " + nb(x) + " − 7 = " + nb(x - 7), "sous la racine : " + nb(x) + " + 5 = " + nb(x + 5), "x² − 16 = " + nb(x * x - 16)][s]),
wins: [W(7, "x − 7 = 0 pour x = 7."), W(-5, "x + 5 ≥ 0 ⇔ x ≥ −5."), W(4, "x² = 16 : ±4 interdits.")] }),
},
racinv: {

retiens: { regle: "\\(\\sqrt{x}\\) n'existe que pour \\(x \\ge 0\\) ; \\(\\frac{1}{x}\\) n'existe que pour \\(x \\ne 0\\). Avec \\(f(x) = \\frac{12}{x}\\), quand \\(x\\) double, \\(f(x)\\) est divisé par 2. Pour résoudre \\(\\sqrt{x} = a\\) (\\(a \\ge 0\\)), on élève au carré : \\(x = a^2\\).", exemple: ["\\(f(x) = \\frac{12}{x}\\) : \\(f(3) = 4\\)", "\\(\\sqrt{x} = 9\\) : \\(x = 81\\)"], piege: "\\(\\sqrt{x} = 9\\) donne \\(x = 81\\), pas \\(x = 3\\) : on élève au carré." },
predict: { q: "Quand x double, que devient f(x) = 12/x ?", choices: ["il double", "il est divisé par 2", "il ne change pas"], good: 1, why: "12/(2x) = (12/x) ÷ 2 : la fonction inverse « fait l'inverse »." },
defis: ["f(x) = 12/x : f(3) ?", "Préimage de 4 par f ?", "√x = 9 : x ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(s < 2 ? "12 ÷ " + nb(x) + " = " + nb(12 / x) : "√" + nb(x) + " ≈ " + nb(Math.sqrt(Math.max(0, x)))),
wins: [W(4, "12 ÷ 3 = 4."), W(3, "12/x = 4 ⇔ x = 3."), W(81, "On élève au carré : x = 81.")] }),
},
transf: {

retiens: { regle: "\\(g(x) = f(x - a) + b\\) : translation de \\(a\\) horizontalement et de \\(b\\) verticalement. Le point \\((p ; q)\\) devient \\((p + a ; q + b)\\) ; le sommet de \\((x - a)^2 + b\\) est \\((a ; b)\\)." },
predict: { q: "Le graphe de (x − 3)² est celui de x² déplacé de…", choices: ["3 vers la gauche", "3 vers la droite", "3 vers le haut"], good: 1, why: "(x − 3)² vaut 0 en x = 3 : le sommet passe de 0 à 3, vers la DROITE (signe inversé dans la parenthèse)." },
defis: ["g(x) = (x − 3)² + 2 : abscisse du sommet ?", "Son ordonnée ?", "g(x) = (x + 4)² − 1 : abscisse du sommet ?"],
play: hunt({ ask: true, label: "Ta réponse", blank: (s) => FIG.plot([{ f: (t) => t * t, dash: true }, { f: s < 2 ? (t) => (t - 3) ** 2 + 2 : (t) => (t + 4) ** 2 - 1 }], [], { numbers: true, xr: [-7, 7], yr: [-3, 8] }), show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "(x − 3)² : 3 vers la droite."), W(2, "+ 2 : 2 vers le haut."), W(-4, "(x + 4)² = (x − (−4))² : 4 vers la gauche.")] }),
},
absval: {
predict: { q: "Combien de solutions a |x − 2| = 5 ?", choices: ["une", "deux", "aucune"], good: 1, why: "x est à distance 5 de 2 : x = 7 ou x = −3." },
defis: ["|x − 2| = 5 : plus grande solution ?", "Plus petite solution ?", "Distance entre −4 et 6 (|−4 − 6|) ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(s < 2 ? "|" + nb(x) + " − 2| = " + nb(Math.abs(x - 2)) : "tu proposes <b>" + nb(x) + "</b>"),
wins: [W(7, "2 + 5 = 7."), W(-3, "2 − 5 = −3."), W(10, "|−10| = 10.")] }),
},
ineq: {

retiens: { regle: "On résout une inéquation du 1er degré comme une équation, en isolant \\(x\\). En multipliant ou en divisant par un nombre négatif, on retourne le sens de l'inégalité.", exemple: ["\\(-2x > 6\\) : on divise par \\(-2\\), donc \\(x < -3\\).", "\\(5 - x < 2\\) : \\(-x < -3\\), donc \\(x > 3\\) ; plus petit entier : 4."], piege: "\\(-2x > 6\\) donne \\(x < -3\\), pas \\(x > -3\\) : le sens se retourne." },
predict: { q: "−3x > 12 donne…", choices: ["x > −4", "x < −4", "x > 4"], good: 1, why: "En divisant par −3 (négatif), on RETOURNE le sens : x < −4." },
defis: ["−2x > 6 : x < … ?", "3x − 4 ≤ 11 : x ≤ … ?", "Plus petit entier solution de 5 − x < 2 ?"],
play: hunt({ ask: true, label: "Borne", show: (x, s) => plain(["6 ÷ (−2)", "3x ≤ 15", "−x < −3 ⇔ x > 3"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(-3, "x < −3 (sens retourné)."), W(5, "x ≤ 5."), W(4, "x > 3 : le plus petit entier est 4.")] }),
},
trinfact: {

retiens: { regle: "Si \\(x_1\\) et \\(x_2\\) sont les zéros de \\(x^2 + bx + c\\), alors \\(x^2 + bx + c = (x - x_1)(x - x_2)\\). On cherche deux nombres de somme \\(-b\\) et de produit \\(c\\).", exemple: ["\\(x^2 - 5x + 6 = (x - 2)(x - 3)\\)", "\\(x^2 - 7x + 10 = (x - 2)(x - 5)\\) : zéros 2 et 5", "\\(x^2 + x - 12 = (x + 4)(x - 3)\\) : zéros \\(-4\\) et 3"], piege: "Les zéros ont le signe contraire du nombre dans la parenthèse : \\((x + 4)\\) s'annule en \\(-4\\)." },
predict: { q: "x² − 5x + 6 se factorise en…", choices: ["(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)"], good: 0, why: "Deux nombres de somme 5 et de produit 6 : 2 et 3. Zéros 2 et 3, donc (x − 2)(x − 3)." },
defis: ["x² − 7x + 10 : plus petit zéro ?", "Plus grand zéro ?", "x² + x − 12 : zéro positif ?"],
play: hunt({ ask: true, label: "Zéro", show: (x, s) => plain(s < 2 ? nb(x) + "² − 7·" + nb(x) + " + 10 = " + nb(x * x - 7 * x + 10) : nb(x) + "² + " + nb(x) + " − 12 = " + nb(x * x + x - 12)),
wins: [W(2, "4 − 14 + 10 = 0."), W(5, "(x − 2)(x − 5)."), W(3, "(x − 3)(x + 4) : zéros 3 et −4.")] }),
},
f2formes: {
predict: { q: "(x − 2)² + 3 a pour sommet…", choices: ["(2 ; 3)", "(−2 ; 3)", "(3 ; 2)"], good: 0, why: "Forme canonique a(x − h)² + k : sommet (h ; k) = (2 ; 3)." },
defis: ["x² − 8x + 20 = (x − h)² + k : h ?", "k ?", "Constante de (x + 3)² − 4 développé ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["h = 8 ÷ 2", "(x − 4)² = x² − 8x + 16 ; 20 − 16", "9 − 4"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(4, "h = 4."), W(4, "k = 20 − 16 = 4."), W(5, "(x + 3)² = x² + 6x + 9 ; 9 − 4 = 5.")] }),
},
f2trois: {
predict: { q: "Une parabole passe par (0 ; 7). Que vaut c dans ax² + bx + c ?", choices: ["7", "0", "on ne peut pas savoir"], good: 0, why: "f(0) = c : le point d'abscisse 0 donne directement c." },
defis: ["Points (0 ; 1), (1 ; 4), (−1 ; 0) : c ?", "a + b = ? (f(1) − c)", "a ?"], garde: [0, 1, 2],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["f(0)", "4 − 1", "(a + b) + (a − b) = 3 + (−1)"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(1, "c = f(0) = 1."), W(3, "a + b = 3 (et a − b = −1)."), W(1, "2a = 2 : a = 1, b = 2 ; f(x) = x² + 2x + 1.")] }),
},
inter: {
predict: { q: "Combien de points communs ont y = x² et y = −1 ?", choices: ["deux", "un", "aucun"], good: 2, why: "x² = −1 n'a pas de solution : un carré n'est jamais négatif. La droite passe sous la parabole." },
defis: ["y = x² et y = x + 6 : abscisse positive d'intersection ?", "Abscisse négative ?", "Ordonnée du point d'abscisse positive ?"],
play: hunt({ ask: true, label: "Ta réponse", blank: () => FIG.plot([{ f: (t) => t * t }, { f: (t) => t + 6 }], [], { numbers: true, xr: [-4, 4], yr: [-1, 10], squash: 0.6 }), show: (x, s) => plain(s < 2 ? nb(x) + "² = " + nb(x * x) + " ; " + nb(x) + " + 6 = " + nb(x + 6) : "tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "x² − x − 6 = (x − 3)(x + 2)."), W(-2, "x = −2."), W(9, "3² = 9 = 3 + 6.")] }),
},
geocomb: {

retiens: { regle: "On repère les triangles rectangles cachés dans la figure, puis on applique Pythagore. Losange : les diagonales se coupent en leur milieu à angle droit. Pavé : on calcule d'abord la diagonale d'une face, puis celle du pavé.", exemple: ["Losange de diagonales 6 et 8 : côté \\(\\sqrt{3^2 + 4^2} = 5\\).", "Pavé \\(2 \\times 3 \\times 6\\) : diagonale \\(\\sqrt{4 + 9 + 36} = 7\\)."] },
predict: { q: "Un losange a des diagonales de 10 et 24 cm. Son côté mesure…", choices: ["17 cm", "13 cm", "26 cm"], good: 1, why: "Les diagonales se coupent en leur milieu à angle droit : √(5² + 12²) = 13." },
defis: ["Côté du losange de diagonales 6 et 8 ?", "Hauteur d'un triangle isocèle de côtés 10, 10 et base 12 ?", "Diagonale d'un pavé 2 × 3 × 6 ?"],
play: hunt({ ask: true, label: "Longueur", show: (x, s) => plain(["√(3² + 4²)", "√(10² − 6²)", "√(4 + 9 + 36)"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(5, "Demi-diagonales 3 et 4 : 5."), W(8, "Demi-base 6 : √64 = 8."), W(7, "√49 = 7.")] }),
},
droitesrem: {

retiens: { regle: "Les médianes (sommet → milieu du côté opposé) se coupent au centre de gravité \\(G\\), situé aux \\(\\frac{2}{3}\\) de chaque médiane depuis le sommet. Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse.", exemple: ["Médiane de 12 cm : \\(AG = \\frac{2}{3} \\cdot 12 = 8\\) cm.", "Hypoténuse 10 : rayon du cercle circonscrit 5."], piege: "\\(G\\) est aux deux tiers depuis le sommet, pas au milieu de la médiane." },
predict: { q: "Le centre de gravité G partage la médiane [AM] en…", choices: ["deux moitiés", "AG = 2/3 de AM", "AG = 1/3 de AM"], good: 1, why: "G est aux deux tiers de chaque médiane en partant du sommet." },
defis: ["Médiane de 12 cm : AG ?", "GM ?", "Triangle rectangle d'hypoténuse 10 : rayon du cercle circonscrit ?"],
play: hunt({ ask: true, label: "Longueur", show: (x, s) => plain(["2/3 de 12", "1/3 de 12", "milieu de l'hypoténuse"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(8, "AG = 8."), W(4, "GM = 4."), W(5, "Rayon = 10 ÷ 2 = 5.")] }),
},
lectgraph: {

retiens: { regle: "Zéros : abscisses des points sur l'axe des \\(x\\). Les solutions de \\(f(x) = k\\) sont les abscisses des points d'intersection avec la droite horizontale \\(y = k\\)." },
predict: { q: "Pour lire les solutions de f(x) = 2 sur un graphique, on regarde…", choices: ["où la courbe coupe l'axe des y", "où la courbe croise la droite horizontale y = 2", "la valeur f(2)"], good: 1, why: "f(x) = 2 : on cherche les x dont l'image vaut 2, donc les points de la courbe à la hauteur 2." },
defis: ["f(x) = (x − 1)² − 4 : plus petit zéro ?", "Plus grand zéro ?", "Nombre de solutions de f(x) = −4 ?"],
play: hunt({ ask: true, label: "Ta réponse", blank: () => FIG.plot([{ f: (t) => (t - 1) ** 2 - 4 }], [], { numbers: true, xr: [-4, 6], yr: [-5, 6], hlines: [-4] }), show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(-1, "La courbe coupe l'axe en −1."), W(3, "… et en 3."), W(1, "y = −4 touche la courbe au sommet seulement.")] }),
},
morceaux: {
predict: { q: "f(x) = 2x si x < 3, et f(x) = 10 − x si x ≥ 3. Que vaut f(3) ?", choices: ["6", "7", "les deux"], good: 1, why: "x = 3 relève du 2e morceau (x ≥ 3) : f(3) = 10 − 3 = 7." },
defis: ["f(1) ?", "f(5) ?", "f(3) ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["1 < 3 : 2 · 1", "5 ≥ 3 : 10 − 5", "3 ≥ 3 : 10 − 3"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(2, "1er morceau : 2."), W(5, "2e morceau : 5."), W(7, "x = 3 est dans le 2e morceau : 7.")] }),
},
polyop: {

retiens: { regle: "Chaque terme de la première parenthèse multiplie chaque terme de la seconde. \\((a + b)^2 = a^2 + 2ab + b^2\\) : le double produit ne disparaît pas. Pour finir, on réduit.", exemple: ["\\((x + 3)^2 = x^2 + 6x + 9\\)", "\\((2x + 1)(x - 4) = 2x^2 - 8x + x - 4 = 2x^2 - 7x - 4\\)"], piege: "\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque \\(2 \\cdot x \\cdot 3 = 6x\\)." },
predict: { q: "(x + 3)² = …", choices: ["x² + 9", "x² + 6x + 9", "x² + 3x + 9"], good: 1, why: "(a + b)² = a² + 2ab + b² : le double produit 2 · x · 3 = 6x ne disparaît pas." },
defis: ["Coefficient de x dans (x + 3)² ?", "Terme constant de (x − 3)(x + 3) ?", "Coefficient de x dans (2x + 1)(x − 4) ?"],
play: hunt({ ask: true, label: "Coefficient", show: (x, s) => plain(["2 · x · 3", "−3 · 3", "2x · (−4) + 1 · x"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(6, "x² + 6x + 9."), W(-9, "x² − 9."), W(-7, "2x² − 7x − 4.")] }),
},
factor2: {

retiens: { regle: "Étape 1 : mise en évidence d'un facteur commun. Étape 2 : identités remarquables (\\(a^2 - b^2 = (a - b)(a + b)\\), carrés parfaits \\(a^2 + 2ab + b^2 = (a + b)^2\\)). On recommence tant qu'un facteur peut encore se factoriser.", exemple: ["\\(2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)\\)", "\\(x^2 + 10x + 25 = (x + 5)^2\\)"], piege: "\\(2(x^2 - 9)\\) n'est pas fini : \\(x^2 - 9\\) se factorise encore." },
predict: { q: "3x² − 12 factorisé au maximum, c'est…", choices: ["3(x² − 4)", "3(x − 2)(x + 2)", "(3x − 6)(x + 2)"], good: 1, why: "On met 3 en évidence, puis x² − 4 est une différence de carrés : 3(x − 2)(x + 2)." },
defis: ["Facteur mis en évidence dans 2x² − 18 ?", "Racine du carré parfait 9 ?", "x² + 10x + 25 = (x + ?)²"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(2, "2(x² − 9)."), W(3, "(x − 3)(x + 3)."), W(5, "(x + 5)² = x² + 10x + 25.")] }),
},
f2expr: {

retiens: { regle: "Si on connaît les zéros \\(x_1\\) et \\(x_2\\) : \\(f(x) = a(x - x_1)(x - x_2)\\). Un point de plus permet de calculer \\(a\\).", exemple: ["Zéros 1 et 5, \\(f(0) = 10\\) : \\(a(0 - 1)(0 - 5) = 5a = 10\\), donc \\(a = 2\\).", "Alors \\(f(3) = 2(3 - 1)(3 - 5) = -8\\)."] },
predict: { q: "Une parabole a pour zéros 1 et 5 et passe par (0 ; 10). Son coefficient a vaut…", choices: ["1", "2", "10"], good: 1, why: "f(x) = a(x − 1)(x − 5) ; f(0) = 5a = 10, donc a = 2." },
defis: ["Produit (0 − 1)(0 − 5) ?", "Valeur de a ?", "f(3) = a(3 − 1)(3 − 5) ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(5, "(−1)(−5) = 5."), W(2, "5a = 10."), W(-8, "2 · 2 · (−2) = −8 (sommet).")] }),
},
interpar: {

retiens: { regle: "On résout \\(f(x) = g(x)\\). Pour deux paraboles, si les \\(x^2\\) s'annulent, il reste une équation du 1er degré.", exemple: ["\\(x^2 + 1 = x^2 + 2x - 5 \\iff 1 = 2x - 5\\), donc \\(x = 3\\)", "\\(x^2 = -x^2 + 8 \\iff x^2 = 4\\), donc \\(x = 2\\) ou \\(x = -2\\)"] },
predict: { q: "Deux paraboles y = x² + 1 et y = x² + 2x − 5 se coupent en…", choices: ["deux points", "un point", "aucun"], good: 1, why: "Les x² s'annulent : 1 = 2x − 5, une équation du 1er degré, x = 3." },
defis: ["Abscisse du point commun ?", "Son ordonnée ?", "y = x² et y = −x² + 8 : abscisse positive ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "2x = 6."), W(10, "3² + 1 = 10."), W(2, "2x² = 8, x = ±2.")] }),
},
ineq2: {

retiens: { piege: "\\(x^2 \\le 16\\) donne \\(-4 \\le x \\le 4\\), pas seulement \\(x \\le 4\\)." },
predict: { q: "(x − 1)(x − 5) < 0 est vrai…", choices: ["entre 1 et 5", "en dehors de [1 ; 5]", "jamais"], good: 0, why: "Parabole tournée vers le haut : négative entre ses zéros." },
defis: ["Nombre d'entiers avec (x − 1)(x − 5) < 0 ?", "Et avec ≤ 0 ?", "x² ≤ 16 : plus grand entier ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(["entre 1 et 5 exclus", "bornes comprises", "−4 ≤ x ≤ 4"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "2, 3, 4."), W(5, "1 à 5."), W(4, "x ∈ [−4 ; 4].")] }),
},
ineqfrac: {

retiens: { exemple: ["\\(\\frac{x - 2}{x + 3} \\ge 0\\) : \\(S = \\,]-\\infty ; -3[ \\cup [2 ; +\\infty[\\)"], piege: "Le zéro du dénominateur est toujours exclu, même avec \\(\\ge\\) : \\(-3\\) n'est jamais solution." },
predict: { q: "Pour résoudre \\(\\dfrac{x - 2}{x + 3} \\ge 0\\), \\(x = -3\\) est…", choices: ["solution", "interdit", "la seule solution"], good: 1, why: "−3 annule le dénominateur : valeur interdite, jamais dans la solution." },
defis: ["Valeur interdite ?", "Zéro du numérateur ?", "Combien d'entiers de [−5 ; 5] vérifient \\(\\dfrac{x - 2}{x + 3} \\ge 0\\) ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(-3, "x + 3 = 0."), W(2, "x − 2 = 0."), W(6, "x < −3 : −5, −4 ; x ≥ 2 : 2, 3, 4, 5.")] }),
},
exactes: {

retiens: { regle: "Carré de côté \\(a\\) : diagonale \\(a\\sqrt{2}\\). Triangle équilatéral de côté \\(a\\) : hauteur \\(\\frac{a\\sqrt{3}}{2}\\).", exemple: ["Carré de côté 5 : diagonale \\(\\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}\\).", "Triangle équilatéral de côté 6 : hauteur \\(\\sqrt{36 - 9} = \\sqrt{27} = 3\\sqrt{3}\\)."] },
predict: { q: "La diagonale d'un carré de côté 5 mesure exactement…", choices: ["5√2", "10", "7,07"], good: 0, why: "√(25 + 25) = √50 = 5√2. 7,07 n'est qu'une valeur approchée." },
defis: ["(5√2)² = ?", "Hauteur² d'un équilatéral de côté 6 ?", "(3√3)² = ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(50, "25 · 2 = 50."), W(27, "36 − 9 = 27 : h = 3√3."), W(27, "9 · 3 = 27.")] }),
},
trigo: {

retiens: { exemple: ["Hypoténuse 10 et angle 30° : côté opposé \\(= 10 \\cdot \\sin 30° = 5\\).", "Hypoténuse 50 et \\(\\cos\\alpha = 0{,}6\\) : côté adjacent \\(= 50 \\cdot 0{,}6 = 30\\)."], piege: "Choisis le rapport selon les côtés en jeu : opposé et hypoténuse → sinus (SOH)." },
predict: { q: "Hypoténuse connue, on cherche le côté opposé à l'angle : on utilise…", choices: ["le sinus", "le cosinus", "la tangente"], good: 0, why: "SOH : sin = opposé / hypoténuse." },
defis: ["Hypoténuse 10, angle 30° : opposé ?", "Adjacent 8, angle 45° : opposé ?", "Hypoténuse 50, cos α = 0,6 : adjacent ?"],
play: hunt({ ask: true, label: "Longueur", show: (x, s) => plain(["10 · sin 30°", "8 · tan 45°", "50 · 0,6"][s] + " ; tu proposes <b>" + nb(x) + "</b>"),
wins: [W(5, "sin 30° = 0,5."), W(8, "tan 45° = 1."), W(30, "50 · 0,6 = 30.")] }),
},
trigrel: {
predict: { q: "Si sin α = 0,6 (α aigu), cos α vaut…", choices: ["0,4", "0,8", "0,6"], good: 1, why: "sin² + cos² = 1 : cos² = 1 − 0,36 = 0,64, cos = 0,8 (et non 1 − 0,6)." },
defis: ["sin α = 3/5 : cos α = 4/? (dénominateur)", "tan α = sin/cos = 3/?", "100 · (sin² + cos²) = ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(5, "cos = 4/5."), W(4, "tan = (3/5)/(4/5) = 3/4."), W(100, "sin² + cos² = 1.")] }),
},
vabs: {
predict: { q: "|2 − 9| vaut…", choices: ["−7", "7", "11"], good: 1, why: "On calcule l'intérieur, 2 − 9 = −7, puis la distance à zéro : 7. Une valeur absolue n'est jamais négative." },
defis: ["|3 − 8| ?", "Distance entre −4 et 7 ?", "|x − 2| = 6 : plus petite solution ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(5, "|−5| = 5."), W(11, "|−4 − 7| = 11."), W(-4, "2 − 6 = −4 (et 8).")] }),
},
ratden: {

retiens: { regle: "\\(\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b}\\) : on multiplie le numérateur et le dénominateur par \\(\\sqrt{b}\\).", exemple: ["\\(\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\)", "\\(\\frac{10}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}\\)"] },
predict: { q: "6/√3 s'écrit aussi…", choices: ["2√3", "6√3", "√2"], good: 0, why: "On multiplie haut et bas par √3 : 6√3/3 = 2√3." },
defis: ["(6/√3)² = ?", "(2 + √3)(2 − √3) = ?", "(10/√5)² = ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(12, "36/3 = 12."), W(1, "4 − 3 = 1 : le conjugué fait disparaître la racine."), W(20, "100/5 = 20.")] }),
},
fracrat: {

retiens: { regle: "Pour simplifier, on factorise le numérateur et le dénominateur, puis on supprime les facteurs communs. On note les valeurs interdites (dénominateur nul).", exemple: ["\\(\\frac{x^2 - 9}{x - 3} = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3\\) (pour \\(x \\ne 3\\)).", "\\(\\frac{3 - x}{x - 3} = -1\\) (pour \\(x \\ne 3\\))."] },
predict: { q: "(x² − 9)/(x − 3), pour x ≠ 3, se simplifie en…", choices: ["x − 3", "x + 3", "x² − 3"], good: 1, why: "x² − 9 = (x − 3)(x + 3) : on simplifie le FACTEUR x − 3, jamais terme à terme." },
defis: ["Valeur de (x² − 9)/(x − 3) pour x = 5 ?", "Pour x = 10 ?", "(3 − x)/(x − 3) pour x = 7 ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(8, "x + 3 = 8."), W(13, "x + 3 = 13."), W(-1, "Toujours −1 (opposés).")] }),
},
valint: {
predict: { q: "Combien de valeurs interdites a 1/(x² − 4) ?", choices: ["une", "deux", "aucune"], good: 1, why: "x² = 4 ⇔ x = 2 ou x = −2." },
defis: ["1/(x² − 4) : valeur interdite positive ?", "Négative ?", "1/(x² + 4) : nombre de valeurs interdites ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(2, "2² − 4 = 0."), W(-2, "(−2)² − 4 = 0."), W(0, "x² + 4 ≥ 4 : jamais nul.")] }),
},
eqparam: {
predict: { q: "(m − 3)x = 5 n'a aucune solution quand…", choices: ["m = 3", "m = 5", "m = −3"], good: 0, why: "Pour m = 3 : 0 · x = 5, impossible." },
defis: ["m pour aucune solution ?", "Pour m = 8, la solution x ?", "x² + mx + 9 = 0 : m > 0 pour une seule solution ?"],
play: hunt({ ask: true, label: "Ta réponse", show: (x) => plain("tu proposes <b>" + nb(x) + "</b>"),
wins: [W(3, "0 · x = 5 : impossible."), W(1, "5x = 5."), W(6, "Δ = m² − 36 = 0.")] }),
},
});
})();

