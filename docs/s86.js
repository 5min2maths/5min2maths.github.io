






(function () {


const nb = (v) => { const s = String(+(+v).toFixed(4)); const [i, d] = s.replace("-", "").split("."); return (v < 0 ? "−" : "") + i.replace(/\B(?=(\d{3})+(?!\d))/g, "'") + (d ? "," + d : ""); };
const ok = (good, low) => (good ? '<b class="act-ok">✓ juste</b>' : low ? "trop petit" : "trop grand");
const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L = (x1, y1, x2, y2, cls = "f-line", w = 1.6, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const plain = (html) => `<div class="act-out">${html}</div>`;
const Q = (x) => (x === null || x === undefined ? "?" : nb(x));
const QC = (x) => (x === null || x === undefined ? "f-txt f-accent" : "f-txt");


const hunt = (o) => Object.assign(hunt0(o), { o, mk: hunt0 });
const hunt0 = (o) => (box, onWin) => {
let x = null, step = 0;
const draw = () => {
const s = Math.min(step, o.wins.length - 1), fig = x === null ? (o.blank ? o.blank(s) : "") : o.show(x, s);
const lab = typeof o.label === "function" ? o.label(s) : o.label || "Ta réponse";
box.innerHTML = fig + actAnswerHtml(lab) + (o.note ? `<div class="small muted">${o.note}</div>` : "");
const inp = box.querySelector(".act-in");
const go = () => {
const raw = String(inp.value).replace(/π|pi/gi, "").replace(/['’\s]/g, "").replace(/,/g, ".").replace("−", "-");
const v = Number(raw.replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/, (m, u, w) => String(u / w)));
if (raw === "" || !isFinite(v)) { $hint(box, "Tape un nombre."); return; }
x = v; draw(); if (!check()) $hint(box, o.miss || "Pas encore : regarde la figure, puis recalcule.");
};
actAnswerBind(box, go);
};
const check = () => { if (step >= o.wins.length) return false; const m = o.wins[step](x); if (m) { onWin(step, m); step++; x = null; draw(); return true; } return false; };
draw();
};
const W = (target, msg) => (x) => (Math.abs(x - target) < 1e-9 ? msg : "");

const box3 = (x, y, w, h, dx, dy, cls = "f-fill2") => `<polygon points="${x},${y - h} ${x + w},${y - h} ${x + w + dx},${y - h + dy} ${x + dx},${y - h + dy}" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>`
+ `<polygon points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y - h + dy} ${x + w},${y - h}" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>`
+ `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" class="${cls}" stroke="var(--ink)" stroke-width="1.2"/>`;

const P = (cx, cy, r, a) => [+(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1), +(cy - r * Math.sin((a * Math.PI) / 180)).toFixed(1)];



const roue = () => { const r = 26, cx = 40, cy = 56, u = Math.PI * 2 * r; let g = L(10, cy + r, 315, cy + r);
g += `<circle cx="${cx}" cy="${cy}" r="${r}" class="f-soft" stroke="var(--ink)" stroke-width="2"/>` + L(cx - r, cy, cx + r, cy, "f-accent", 2) + T(cx, cy - 6, "70 cm", "middle", 11);
g += `<circle cx="${cx + u}" cy="${cy}" r="${r}" class="f-soft" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
g += `<path d="M${cx},${cy + r + 12} H${cx + u}" class="f-accent" stroke-width="2" fill="none"/>` + L(cx, cy + r + 7, cx, cy + r + 17, "f-accent", 2) + L(cx + u, cy + r + 7, cx + u, cy + r + 17, "f-accent", 2) + T(cx + u / 2, cy + r + 28, "1 tour = ?", "middle", 12, "f-txt f-accent");
return svg(320, 118, g, "roue de 70 cm de diamètre qui fait un tour"); };

const disc = (s) => { const cx = 160, cy = 78, R = 62; let g = "";
if (s === 0) g = `<circle cx="${cx}" cy="${cy}" r="${R}" class="f-soft" stroke="var(--ink)" stroke-width="2.4"/>` + L(cx, cy, cx + R, cy, "f-accent", 2) + T(cx + R / 2, cy - 6, "6 cm") + `<circle cx="${cx}" cy="${cy}" r="3" class="f-dot"/>`;
else if (s === 1) g = `<circle cx="${cx}" cy="${cy}" r="${R}" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>` + L(cx - R, cy, cx + R, cy, "f-accent", 2) + T(cx, cy - 6, "30 cm") + `<circle cx="${cx}" cy="${cy}" r="3" class="f-dot"/>`;
else { const cy2 = 120, R2 = 92, [ax, ay] = P(cx, cy2, R2, 30), [bx, by] = P(cx, cy2, R2, 150), [lx, ly] = P(cx, cy2, R2 / 2, 30);
g = `<path d="M${cx - R2},${cy2} A${R2} ${R2} 0 0 1 ${cx + R2},${cy2}" class="f-line" fill="none" stroke-dasharray="4 3" stroke-width="1"/>`
+ `<path d="M${cx},${cy2} L${ax},${ay} A${R2} ${R2} 0 0 0 ${bx},${by} Z" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>`
+ `<path d="M${P(cx, cy2, 18, 30)} A18 18 0 0 0 ${P(cx, cy2, 18, 150)}" class="f-accent" fill="none" stroke-width="1.6"/>` + T(cx, cy2 - 24, "120°", "middle", 11)
+ T(lx + 8, ly + 12, "9 m", "start") + `<circle cx="${cx}" cy="${cy2}" r="3" class="f-dot"/>` + T(cx, cy2 + 15, "arroseur", "middle", 10); }
return svg(320, s === 2 ? 142 : 156, g, ["cercle de rayon 6 cm", "pizza de 30 cm de diamètre", "secteur de 120° et de rayon 9 m"][s]); };

const triDev = () => svg(320, 130, `<polygon points="60,110 260,110 110,20" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>` + L(110, 20, 110, 110, "f-accent", 2, "5 4") + `<rect x="110" y="100" width="10" height="10" fill="none" class="f-line" stroke-width="1"/>`
+ T(160, 126, "8 cm") + T(116, 72, "h = ?", "start", 12, "f-txt f-accent") + T(178, 102, "aire 24 cm²", "middle", 11), "triangle d'aire 24 cm² et de base 8 cm");

const dimFig = (s, x) => { let g;
if (s === 0) g = `<rect x="40" y="30" width="240" height="84" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>` + T(160, 22, "longueur = " + Q(x) + " m", "middle", 12, QC(x)) + T(32, 76, "7 m", "end") + T(160, 78, "aire 84 m²");
else if (s === 1) g = `<polygon points="120,10 120,130 220,130" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>` + L(120, 10, 120, 130, "f-accent", 2) + T(112, 74, "h = " + Q(x) + " m", "end", 12, QC(x)) + T(170, 146, "base 5 m") + T(150, 112, "15 m²", "start", 11);
else g = `<polygon points="40,120 280,120 230,30 70,30" class="f-fill2" stroke="var(--ink)" stroke-width="1.6"/>` + L(100, 30, 100, 120, "f-accent", 2, "5 4") + T(160, 22, "b = 7 cm") + T(160, 138, "B = 11 cm") + T(108, 80, "h = " + Q(x) + " cm", "start", 12, QC(x)) + T(200, 104, "aire 45 cm²", "middle", 11);
return svg(320, 150, g, ["potager rectangulaire", "voile triangulaire", "trapèze"][s]); };

const piece = () => svg(320, 140, box3(70, 125, 150, 90, 70, -40, "f-fill2") + T(145, 138, "5 m") + T(270, 118, "4 m", "start") + T(62, 84, "3 m", "end") + T(145, 84, "4 murs à peindre", "middle", 11), "pièce de 5 m sur 4 m, haute de 3 m");


const latFig = (s) => { let g = "";
if (s === 0) { const A = [14, 104], B = [50, 104], C = [32, 73], d = [64, -40], m = (p) => [p[0] + d[0], p[1] + d[1]];
g += `<polygon points="${m(A)} ${m(B)} ${m(C)}" class="f-line" fill="none" stroke-width="1" stroke-dasharray="3 3"/>` + L(...A, ...m(A), "f-line", 1, "3 3")
+ `<polygon points="${C} ${m(C)} ${m(B)} ${B}" class="f-fill2" stroke="var(--ink)" stroke-width="1.2"/><polygon points="${A} ${B} ${C}" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>` + L(...C, ...m(C), "f-line", 1.2)
+ T(32, 120, "4 cm", "middle", 10) + T(88, 92, "20 cm", "start", 10);
for (let k = 0; k < 3; k++) g += `<rect x="${140 + k * 46}" y="12" width="46" height="110" class="f-fill2" stroke="var(--ink)" stroke-width="1.2"/>` + T(163 + k * 46, 136, "4 cm", "middle", 10);
g += T(284, 70, "20 cm", "start", 10) + T(110, 128, "déplié →", "middle", 11); return svg(320, 142, g, "boîte en prisme et ses trois faces latérales dépliées"); }
const y0 = s === 2 ? 44 : 28;
g += `<path d="M36,${y0} V${y0 + 80} A26 7 0 0 0 88,${y0 + 80} V${y0}" class="f-fill2" stroke="var(--ink)" stroke-width="1.2"/><ellipse cx="62" cy="${y0}" rx="26" ry="7" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>` + L(62, y0, 88, y0, "f-accent", 1.6) + T(75, y0 - 10, "4 cm", "middle", 10) + T(30, y0 + 44, "11 cm", "end", 10);
g += `<rect x="112" y="${y0}" width="196" height="80" class="f-fill2" stroke="var(--ink)" stroke-width="1.4"/>` + T(210, y0 + 44, "étiquette déroulée", "middle", 11) + T(116, y0 + 44, "11 cm", "start", 10) + T(210, y0 + 96, "longueur = périmètre du disque", "middle", 10);
if (s === 2) g += `<circle cx="210" cy="22" r="17" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/><circle cx="210" cy="164" r="17" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>` + T(234, 26, "fond", "start", 10) + T(234, 168, "couvercle", "start", 10);
return svg(320, s === 2 ? 186 : 132, g, s === 2 ? "cylindre déplié avec ses deux disques" : "cylindre et son étiquette déroulée"); };

const aquarium = () => svg(320, 140, box3(80, 128, 140, 100, 56, -24, "f-soft") + `<rect x="80" y="44" width="140" height="84" class="f-fill2" fill-opacity=".7"/>` + `<rect x="80" y="28" width="140" height="100" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`
+ T(150, 140, "50 cm", "middle", 11) + T(256, 114, "30 cm", "start", 11) + T(72, 82, "40 cm", "end", 11), "aquarium de 50 cm sur 30 cm sur 40 cm");

const volFig = (s) => { let g = "";
if (s === 0) { const k = 14, y = 128, dx = 40, dy = -20; g += box3(40, y, 5 * k, 3 * k, dx, dy) + box3(40 + 5 * k, y, 5 * k, 5 * k, dx, dy, "f-fill") + box3(40 + 10 * k, y, 5 * k, 2 * k, dx, dy);
g += T(40 + 2.5 * k, y - 1.5 * k + 4, "3 dm", "middle", 10) + T(40 + 7.5 * k, y - 2.5 * k + 4, "5 dm", "middle", 10, "f-on") + T(40 + 12.5 * k, y - k + 4, "2 dm", "middle", 10) + T(40 + 7.5 * k, y + 14, "5 dm chacun", "middle", 10) + T(40 + 15 * k + dx / 2 + 6, y + dy / 2, "4 dm", "start", 10);
return svg(320, 146, g, "podium de trois pavés"); }
if (s === 1) { const x = 50, y = 130, w = 120, h = 54, t = 36, dx = 110, dy = -38;
g += `<polygon points="${x + w / 2},${y - h - t} ${x + w / 2 + dx},${y - h - t + dy} ${x + w + dx},${y - h + dy} ${x + w},${y - h}" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>`
+ `<polygon points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y - h + dy} ${x + w},${y - h}" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>`
+ `<polygon points="${x},${y} ${x + w},${y} ${x + w},${y - h} ${x + w / 2},${y - h - t} ${x},${y - h}" class="f-fill2" stroke="var(--ink)" stroke-width="1.2"/>` + L(x, y - h, x + w, y - h, "f-line", 1, "4 3") + L(x + w / 2, y - h, x + w / 2, y - h - t, "f-accent", 1.6, "4 3");
g += T(x + w / 2, y + 14, "6 m", "middle", 11) + T(x - 6, y - h / 2 + 4, "3 m", "end", 11) + T(x + w / 2 + 5, y - h - t / 2 + 6, "2 m", "start", 11) + T(x + w + dx / 2 + 8, y + dy / 2 + 8, "10 m", "start", 11);
return svg(320, 150, g, "maison : pavé surmonté d'un toit en prisme"); }
g += box3(40, 110, 200, 50, 50, -30, "f-soft") + `<rect x="40" y="76" width="200" height="34" class="f-fill2"/>` + `<rect x="40" y="60" width="200" height="50" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`
+ T(140, 124, "8 m", "middle", 11) + T(270, 96, "4 m", "start", 11) + T(34, 97, "1,5 m", "end", 11) + T(140, 96, "eau", "middle", 11);
return svg(320, 132, g, "piscine de 8 m sur 4 m remplie sur 1,5 m"); };

Object.assign(ACTIVE, {
disque: {
predict: { q: "Une roue de vélo a un diamètre de 70 cm. Quand elle fait un tour complet, le vélo avance d'environ…", fig: roue(), choices: ["70 cm", "2,2 m", "1,4 m"], good: 1,
why: "Le vélo avance de la longueur du cercle : un peu plus de 3 fois le diamètre. Ce nombre, c'est π ≈ 3,14 : π · 70 ≈ 220 cm, soit 2,2 m." },
defis: ["Un cercle a un rayon de 6 cm. Son périmètre vaut … π cm. Tape le nombre devant π.", "L'aire d'un disque vaut π · r². Une pizza a 30 cm de diamètre : son aire vaut … π cm².", "Un arroseur tourne de 120° et arrose jusqu'à 9 m. Aire arrosée : … π m² ?"],
play: hunt({ ask: true, label: "Nombre devant π",
blank: (s) => disc(s),
show: (x, s) => disc(s) + plain(["Longueur du cercle : π · diamètre = π · (2 · 6)", "Rayon : 30 ÷ 2 = 15 cm ; aire : π · 15²", "120° sur 360° : c'est " + "1/3 du disque ; disque entier : π · 9² = 81π"][s] + "<br>tu proposes <b>" + nb(x) + "π</b> → " + ok(Math.abs(x - [12, 225, 27][s]) < 1e-9, x < [12, 225, 27][s])),
miss: "Pas encore : relis le calcul sous la figure.",
wins: [W(12, "Périmètre : π · 12 = 2 · π · 6 = 12π cm ≈ 37,7 cm."), W(225, "r = 15 cm : π · 15² = 225π cm² ≈ 706,9 cm². Avec le diamètre (π · 30²), on aurait 4 fois trop !"), W(27, "120/360 = 1/3 : 81π ÷ 3 = 27π m² ≈ 84,8 m².")] }),
},
grandmanq: {
predict: { q: "Un triangle a une aire de 24 cm² et une base de 8 cm. Sa hauteur mesure…", fig: triDev(), choices: ["3 cm", "6 cm", "16 cm"], good: 1,
why: "Aire = base · hauteur ÷ 2, donc 8 · h ÷ 2 = 24. On défait le calcul : 8 · h = 48, puis h = 48 ÷ 8 = 6 cm. 24 ÷ 8 = 3 oublie le ÷ 2." },
defis: ["Un potager rectangulaire de 84 m² est large de 7 m. Quelle est sa longueur (en m) ?", "Une voile triangulaire a une aire de 15 m² et une base de 5 m. Sa hauteur (en m) ?", "Aire d'un trapèze : (B + b) · h ÷ 2. Aire 45 cm², bases 11 cm et 7 cm. Hauteur (en cm) ?"],
play: hunt({ ask: true, label: "Longueur cherchée",
blank: (s) => dimFig(s, null),
show: (x, s) => dimFig(s, x) + plain(["7 · " + nb(x) + " = <b>" + nb(7 * x) + " m²</b> (cible 84) → " + ok(7 * x === 84, 7 * x < 84),
"5 · " + nb(x) + " ÷ 2 = <b>" + nb((5 * x) / 2) + " m²</b> (cible 15) → " + ok(5 * x === 30, 5 * x < 30),
"(11 + 7) · " + nb(x) + " ÷ 2 = 9 · " + nb(x) + " = <b>" + nb(9 * x) + " cm²</b> (cible 45) → " + ok(9 * x === 45, 9 * x < 45)][s]),
wins: [W(12, "7 · ℓ = 84, donc ℓ = 84 ÷ 7 = 12 m."), W(6, "5 · h ÷ 2 = 15 : on double d'abord (5 · h = 30), puis h = 30 ÷ 5 = 6 m."), W(5, "(11 + 7) ÷ 2 = 9 : 9 · h = 45, donc h = 5 cm.")] }),
},
airelat: {
predict: { q: "On repeint les 4 murs d'une pièce de 5 m sur 4 m, haute de 3 m (ni le sol ni le plafond). Surface à peindre ?", fig: piece(), choices: ["60 m²", "54 m²", "27 m²"], good: 1,
why: "On « déplie » les 4 murs : un long rectangle de 5 + 4 + 5 + 4 = 18 m sur 3 m, soit 54 m². 60, c'est 5 · 4 · 3 : le volume (en m³) ; 27 oublie deux murs." },
defis: ["Une boîte de chocolats est un prisme : base en triangle équilatéral de 4 cm, longueur 20 cm. Aire latérale (en cm²) ?", "Boîte de conserve : rayon 4 cm, hauteur 11 cm. Aire de l'étiquette : … π cm² ?", "Même boîte, avec le fond et le couvercle : aire totale … π cm² ?"],
play: hunt({ ask: true, label: (s) => (s ? "Nombre devant π" : "Aire latérale (cm²)"),
blank: (s) => latFig(s),
show: (x, s) => { const t = [240, 88, 120][s]; return latFig(s) + plain(["3 rectangles de 4 cm sur 20 cm : périmètre de la base · longueur = (4 + 4 + 4) · 20", "Périmètre du disque : 2 · π · 4 = 8π ; aire de l'étiquette : 8π · 11", "Étiquette 88π, plus 2 disques de π · 4² chacun"][s] + "<br>tu proposes <b>" + nb(x) + (s ? "π" : "") + "</b> → " + ok(Math.abs(x - t) < 1e-9, x < t)); },
miss: "Pas encore : relis le calcul sous la figure.",
wins: [W(240, "12 · 20 = 240 cm² : aire latérale = périmètre de la base · hauteur du prisme."), W(88, "2 · π · 4 · 11 = 88π cm² ≈ 276,5 cm²."), W(120, "88π + 2 · 16π = 120π cm² ≈ 377 cm². Aire totale = aire latérale + 2 bases.")] }),
},
voldecomp: {
predict: { q: "Un aquarium mesure 50 cm × 30 cm × 40 cm. Plein, il contient…", fig: aquarium(), choices: ["60 L", "600 L", "6 L"], good: 0,
why: "En dm : 5 · 3 · 4 = 60 dm³, et 1 dm³ = 1 L, donc 60 L. En cm : 60'000 cm³ ÷ 1000 = 60 L (1 L = 1000 cm³)." },
defis: ["Un podium est fait de 3 pavés de base 5 dm × 4 dm, hauts de 3, 5 et 2 dm. Volume total (en dm³) ?", "Maison : pavé de 10 m × 6 m × 3 m, toit en prisme (triangle de base 6 m, haut de 2 m). Volume (en m³) ?", "Une piscine de 8 m × 4 m est remplie sur 1,5 m. Combien de litres d'eau ?"],
play: hunt({ ask: true, label: (s) => ["Volume (dm³)", "Volume (m³)", "Contenance (L)"][s],
blank: (s) => volFig(s),
show: (x, s) => { const t = [200, 240, 48000][s]; return volFig(s) + plain(["Chaque marche : 5 · 4 · hauteur ; on additionne les 3 pavés", "Pavé 10 · 6 · 3 ; toit : aire du triangle (6 · 2 ÷ 2) · 10", "8 · 4 · 1,5 = 48 m³ ; 1 m³ = 1000 L"][s] + "<br>tu proposes <b>" + nb(x) + ["", "", " L"][s] + "</b> → " + ok(Math.abs(x - t) < 1e-9, x < t)); },
miss: "Pas encore : relis le calcul sous la figure.",
wins: [W(200, "20 · 3 + 20 · 5 + 20 · 2 = 60 + 100 + 40 = 200 dm³ (= 20 · 10, même base)."), W(240, "180 m³ + 60 m³ = 240 m³. Le toit n'est pas un pavé : on divise par 2."), W(48000, "48 m³ = 48'000 L.")] }),
},
});
})();








(function () {

const nb = (v) => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "−");

const mil = (v) => { const s = String(+(+v).toFixed(4)).split("."); return (s[0].replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "'")) + (s[1] ? "," + s[1] : ""); };
const par = (v) => (v < 0 ? "(" + nb(v) + ")" : nb(v));
const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L = (x1, y1, x2, y2, cls = "f-line", w = 1.6, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ""}/>`;
const plain = (html) => `<div class="act-out">${html}</div>`;
const W = (target, msg) => (x) => (Math.abs(x - target) < 1e-9 ? msg : "");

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



const EQ = [
{ g: (x) => 2 * x + 5, d: () => 17, tg: (x) => "2 · " + par(x) + " + 5", td: () => "17", lg: "2x + 5", ld: "17" },
{ g: (x) => 5 * x + 7, d: (x) => 2 * x - 2, tg: (x) => "5 · " + par(x) + " + 7", td: (x) => "2 · " + par(x) + " − 2", lg: "5x + 7", ld: "2x − 2" },
{ g: (x) => x * x + 6, d: (x) => 5 * x, tg: (x) => par(x) + "² + 6", td: (x) => "5 · " + par(x), lg: "x² + 6", ld: "5x" },
];
const balance = (x, s) => {
const e = EQ[s], a = e.g(x), b = e.d(x), th = (Math.max(-14, Math.min(14, (a - b) * 1.5)) * Math.PI) / 180;
const cx = 160, cy = 42, r = 112, xl = cx - r * Math.cos(th), yl = cy + r * Math.sin(th), xr = cx + r * Math.cos(th), yr = cy - r * Math.sin(th);
const pan = (px, py, val, cls) => L(px, py, px - 30, py + 34, "f-line", 1) + L(px, py, px + 30, py + 34, "f-line", 1) + `<rect x="${px - 38}" y="${py + 34}" width="76" height="20" rx="4" class="${cls}"/>` + T(px, py + 49, val, "middle", 13, "f-txt");
let g = `<polygon points="${cx - 16},150 ${cx + 16},150 ${cx},${cy}" class="f-shape2"/>` + L(xl, yl, xr, yr, "f-line", 3) + `<circle cx="${cx}" cy="${cy}" r="4" class="f-dot"/>`;
g += pan(xl, yl, nb(a), "f-fill2") + pan(xr, yr, nb(b), "f-fill2");
g += T(cx - 100, 166, e.lg, "middle", 12, "f-txt") + T(cx + 100, 166, e.ld, "middle", 12, "f-txt");
const eq = Math.abs(a - b) < 1e-9;
return svg(320, 172, g, "balance : " + e.lg + " et " + e.ld) + plain("x = <b>" + nb(x) + "</b> : à gauche " + e.tg(x) + " = <b>" + nb(a) + "</b> ; à droite " + (s ? e.td(x) + " = " : "") + "<b>" + nb(b) + "</b>" + (eq ? ' <b class="act-ok">✓ égalité</b>' : " → " + "pas égaux (" + (a > b ? "gauche" : "droite") + " plus grand)"));
};


const plan = (s, ans) => {
let g = "";
if (s === 0) {
g += `<rect x="40" y="20" width="240" height="110" class="f-soft" stroke="var(--ink)" stroke-width="2"/>` + L(150, 20, 150, 130, "f-line", 2) + L(40, 80, 150, 80, "f-line", 2);
g += L(40, 20, 280, 20, "f-accent", 4) + T(160, 14, "7 cm sur le plan", "middle", 11, "f-txt f-accent") + T(160, 150, "échelle 1 : 200" + (ans === undefined ? "" : " · en vrai : " + ans), "middle", 11);
return svg(320, 158, g, "plan d'un appartement");
}
if (s === 1) {
g += `<rect x="20" y="10" width="280" height="120" rx="6" class="f-soft"/>` + `<path d="M22,126 C100,104 190,132 298,108" class="f-blue" fill="none" stroke-width="2"/>`;
g += `<circle cx="60" cy="96" r="5" class="f-dot"/>` + T(60, 114, "village", "middle", 11) + `<circle cx="260" cy="50" r="5" class="f-dot"/>` + T(260, 38, "ferme", "middle", 11);
g += L(60, 96, 260, 50, "f-accent", 1.6, true) + T(150, 62, ans === undefined ? "? cm" : ans, "middle", 12, "f-txt f-accent");
g += T(160, 148, "carte au 1 : 25'000 · en vrai : 3 km à vol d'oiseau", "middle", 11);
return svg(320, 156, g, "carte avec deux villages");
}

const u = 32; g += `<rect x="${160 - 2 * u}" y="18" width="${4 * u}" height="${3 * u}" class="f-fill2"/>`;
g += T(160, 12, "4 cm", "middle", 11) + T(160 + 2 * u + 6, 18 + 1.5 * u + 4, "3 cm", "start", 11) + T(160, 18 + 1.5 * u + 4, ans === undefined ? "aire réelle ?" : ans, "middle", 12, "f-txt f-accent");
g += T(160, 140, "plan au 1 : 100", "middle", 11);
return svg(320, 150, g, "plan d'une pièce");
};



const ramp = (labs, p, q) => {
const x0 = 20, y0 = 96, w = 240, k = 3;
const yt = y0 - Math.min(84, (w * p * k) / 100);
let g = `<polygon points="${x0},${y0} ${x0 + w},${y0} ${x0 + w},${yt}" class="f-shape"/>`;
if (q !== null && isFinite(q) && q >= 0) { const yq = y0 - Math.min(90, (w * q * k) / 100); g += L(x0, y0, x0 + w, yq, "f-accent", 2.4, true); }
g += T(x0 + w / 2, y0 + 16, labs.h, "middle", 12) + T(x0 + w + 5, (y0 + yt) / 2 + 4, labs.v, "start", 12, /\?/.test(labs.v) ? "f-txt f-accent" : "f-txt") + T(x0 + w / 2 - 20, (y0 + yt) / 2 - 8, labs.p, "middle", 12, /\?/.test(labs.p) ? "f-txt f-accent" : "f-txt");
return svg(320, 120, g, "profil d'une route") + `<div class="small muted">Hauteurs exagérées (× 3) pour mieux voir la montée.${q !== null ? " En pointillé : ta proposition." : ""}</div>`;
};


const poly = (n, labC, labI) => {
const cx = 160, cy = 80, r = 66, P = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * i) / n; P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
let g = `<polygon points="${P.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" class="f-shape"/>`;

const i0 = Math.floor(n / 2), Q1 = P[i0 - 1 < 0 ? n - 1 : i0 - 1], Q2 = P[i0];
g += L(cx, cy, Q1[0], Q1[1], "f-line", 1.2) + L(cx, cy, Q2[0], Q2[1], "f-line", 1.2) + `<circle cx="${cx}" cy="${cy}" r="3" class="f-dot"/>` + T(cx - 8, cy - 6, "O", "end", 11);
if (labC) { const m = [(Q1[0] + Q2[0]) / 2, (Q1[1] + Q2[1]) / 2]; g += T(cx + (m[0] - cx) * 0.42, cy + (m[1] - cy) * 0.42 + 4, labC, "middle", 12, /\?/.test(labC) ? "f-txt f-accent" : "f-txt f-blue"); }
if (labI) {
const j = (i0 + Math.ceil(n / 2)) % n, V = P[j], U = P[(j + n - 1) % n], Z = P[(j + 1) % n], rr = 16;
const e1 = [V[0] + ((U[0] - V[0]) * rr) / Math.hypot(U[0] - V[0], U[1] - V[1]), V[1] + ((U[1] - V[1]) * rr) / Math.hypot(U[0] - V[0], U[1] - V[1])], e2 = [V[0] + ((Z[0] - V[0]) * rr) / Math.hypot(Z[0] - V[0], Z[1] - V[1]), V[1] + ((Z[1] - V[1]) * rr) / Math.hypot(Z[0] - V[0], Z[1] - V[1])];
g += `<path d="M${e1[0].toFixed(1)},${e1[1].toFixed(1)} A${rr},${rr} 0 0 1 ${e2[0].toFixed(1)},${e2[1].toFixed(1)}" class="f-accent" fill="none" stroke-width="1.6"/>`;
g += T(V[0] + (cx - V[0]) * 0.42, V[1] + (cy - V[1]) * 0.42 + 4, labI, "middle", 12, /\?/.test(labI) ? "f-txt f-accent" : "f-txt f-blue");
}
return svg(320, 160, g, "polygone régulier à " + n + " côtés");
};
const NOMS = { 3: "triangle équilatéral", 4: "carré", 5: "pentagone", 6: "hexagone", 7: "heptagone", 8: "octogone", 9: "ennéagone", 10: "décagone", 12: "dodécagone" };


const ROT = (pts, a, cx, cy) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return pts.map(([x, y]) => [cx + x * c - y * s, cy - (x * s + y * c)]); };
const FLAG = [[34, 8], [34, 56], [70, 46], [34, 36]];
const flag = (a, cls, dash) => { const p = ROT(FLAG, a, 160, 84); return `<polygon points="${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}" class="${cls}"${dash ? ' stroke-dasharray="5 4" fill="none" stroke="var(--margin)" stroke-width="1.6"' : ' stroke="var(--ink)" stroke-width="1.4"'}/>`; };
const rot = (x, s) => {
const sens = '<div class="small muted">α &gt; 0 : sens inverse des aiguilles d\'une montre ↺ · α &lt; 0 : sens des aiguilles ↻</div>';
const ang = (x > 0 ? "+" : "") + nb(x) + "°";
if (s < 2) {
const tgt = s === 0 ? 90 : -60, P0 = ROT([FLAG[1]], 0, 160, 84)[0], Px = ROT([FLAG[1]], x, 160, 84)[0];
let g = `<circle cx="160" cy="84" r="58" fill="none" stroke="var(--line)" stroke-dasharray="2 4"/>` + flag(0, "f-soft") + flag(tgt, "", true) + flag(x, "f-fill2");
g += L(160, 84, P0[0], P0[1], "f-line", 0.8, true) + L(160, 84, Px[0], Px[1], "f-blue", 1.2) + `<circle cx="160" cy="84" r="3.5" class="f-dot"/>` + T(150, 100, "O", "end", 12);
const note = s === 1 && Math.abs(x - 300) < 1e-9 ? "<br>Même position que le pointillé, mais en tournant dans l'autre sens : cherche l'angle négatif." : "";
return svg(320, 168, g, "drapeau tourné de " + ang) + plain("Rotation de centre O, d'angle α = <b>" + ang + "</b>" + note) + sens;
}

let g = `<circle cx="160" cy="84" r="70" class="f-soft" stroke="var(--ink)" stroke-width="1.4"/>`;
for (let h = 1; h <= 12; h++) { const a = (90 - 30 * h) * Math.PI / 180; g += L(160 + 62 * Math.cos(a), 84 - 62 * Math.sin(a), 160 + 70 * Math.cos(a), 84 - 70 * Math.sin(a), "f-line", 1.2) + T(160 + 52 * Math.cos(a), 84 - 52 * Math.sin(a) + 4, h, "middle", 10); }
const hand = (a, cls, dash) => { const t = ((90 + a) * Math.PI) / 180; return L(160, 84, 160 + 48 * Math.cos(t), 84 - 48 * Math.sin(t), cls, dash ? 1.6 : 3, dash); };
g += hand(-120, "f-accent", true) + hand(x, "f-line") + `<circle cx="160" cy="84" r="4" class="f-dot"/>`;
return svg(320, 168, g, "horloge, aiguille tournée de " + ang) + plain("La grande aiguille a tourné de α = <b>" + ang + "</b>") + sens;
};

Object.assign(ACTIVE, {
eqverif: {
predict: { q: "Le nombre 3 est-il solution de l'équation 4x − 5 = x + 4 ?", choices: ["Oui", "Non"], good: 0, why: "On remplace x par 3 dans chaque membre, séparément : à gauche 4 · 3 − 5 = 7, à droite 3 + 4 = 7. Les deux membres sont égaux : 3 est solution." },
defis: ["Teste des valeurs de x jusqu'à équilibrer la balance 2x + 5 = 17.", "Équilibre 5x + 7 = 2x − 2 : cette fois, les deux plateaux changent.", "x² + 6 = 5x a deux solutions : trouve l'une d'elles."],
play: hunt({ label: "x", start: 1, min: -10, max: 10,
show: (x, s) => balance(x, s),
wins: [W(6, "x = 6 : 2 · 6 + 5 = 17. Les deux membres sont égaux : 6 est solution."), W(-3, "x = −3 : à gauche 5 · (−3) + 7 = −8, à droite 2 · (−3) − 2 = −8. Une solution peut être négative."),
(x) => (x === 2 || x === 3 ? "x = " + x + " : " + x + "² + 6 = " + (x * x + 6) + " et 5 · " + x + " = " + 5 * x + ". L'autre solution est " + (5 - x) + " (" + (5 - x) + "² + 6 = " + ((5 - x) ** 2 + 6) + " = 5 · " + (5 - x) + ")." : "")] }),
},
echelle: {

retiens: { regle: "Échelle \\(1\\,:\\,200\\) : 1 cm sur le plan représente 200 cm en réalité. On multiplie, puis on convertit les unités (100 cm = 1 m, 100'000 cm = 1 km).", exemple: ["Échelle \\(1\\,:\\,200\\), 7 cm sur le plan : \\(7 \\cdot 200 = 1\\text{'}400\\) cm, soit 14 m.", "3 km au \\(1\\,:\\,25\\text{'}000\\) : \\(300\\text{'}000 : 25\\text{'}000 = 12\\) cm.", "Pièce de 4 cm sur 3 cm au \\(1\\,:\\,100\\) : 4 m sur 3 m, aire 12 m²."], piege: "Le piège, c'est la conversion des unités : \\(100\\text{'}000\\) cm = 1 km." },
predict: { q: "Sur une carte au 1 : 25'000, deux points sont à 4 cm l'un de l'autre. En vrai, ils sont à…", choices: ["1 km", "100 m", "10 km"], good: 0, why: "1 cm sur la carte = 25'000 cm en vrai. 4 · 25'000 = 100'000 cm = 1'000 m = 1 km. Le piège, c'est la conversion des unités." },
defis: ["Sur ce plan au 1 : 200, le mur du haut mesure 7 cm. Sa longueur réelle, en m ?", "Le village et la ferme sont à 3 km l'un de l'autre. Distance sur la carte au 1 : 25'000, en cm ?", "Sur ce plan au 1 : 100, la pièce mesure 4 cm sur 3 cm. Son aire réelle, en m² ?"],
play: hunt({ ask: true, label: "Ta réponse",
blank: (s) => plan(s),
show: (x, s) => [
() => plan(0, nb(x) + " m") + plain("Tu proposes " + nb(x) + " m = " + mil(x * 100) + " cm. Sur le plan : " + mil(x * 100) + " ÷ 200 = <b>" + nb(x / 2) + " cm</b> (il faut 7 cm)."),
() => plan(1, nb(x) + " cm") + plain("Tu proposes " + nb(x) + " cm sur la carte : en vrai " + nb(x) + " · 25'000 = " + mil(x * 25000) + " cm = <b>" + nb(x / 4) + " km</b> (il faut 3 km)."),
() => plan(2, nb(x) + " m²") + plain("Tu proposes <b>" + nb(x) + " m²</b>." + (Math.abs(x - 0.12) < 1e-9 || Math.abs(x - 1200) < 1e-9 ? " Attention : 12 cm² × 100 ne suffit pas. Convertis d'abord chaque côté en vrai, puis calcule l'aire." : " Convertis chaque côté en vrai (en m), puis calcule l'aire.")),
][s](),
wins: [W(14, "7 · 200 = 1'400 cm = 14 m."), W(12, "3 km = 300'000 cm ; 300'000 ÷ 25'000 = 12 cm."), W(12, "En vrai : 4 m sur 3 m, donc 12 m². Sur le plan, 12 cm² : les longueurs sont × 100, l'aire est × 100² = 10'000 (120'000 cm² = 12 m²).")] }),
},
pente: {
predict: { q: "Un panneau indique une pente de 100 %. La route est…", choices: ["verticale", "inclinée à 45°", "impossible à construire"], good: 1, why: "100 % : on monte de 100 m pour 100 m à l'horizontale. Dénivelé = distance horizontale : c'est la diagonale d'un carré, un angle de 45°." },
defis: ["La route monte de 18 m pour 300 m à l'horizontale. Sa pente, en % ?", "Une route a une pente de 12 %. Sur 250 m à l'horizontale, de combien de mètres monte-t-elle ?", "Une rampe d'accès a une pente de 6 % et monte de 0,9 m. Sa longueur horizontale, en m ?"],
play: hunt({ ask: true, label: "Ta réponse",
blank: (s) => ramp([{ h: "300 m", v: "18 m", p: "pente ?" }, { h: "250 m", v: "? m", p: "12 %" }, { h: "? m", v: "0,9 m", p: "6 %" }][s], [6, 12, 6][s], null),
show: (x, s) => [
() => ramp({ h: "300 m", v: "18 m", p: nb(x) + " %" }, 6, x) + plain("Avec " + nb(x) + " %, on monterait de " + nb(x / 100) + " · 300 = <b>" + nb(3 * x) + " m</b> (la route monte de 18 m)."),
() => ramp({ h: "250 m", v: nb(x) + " m", p: "12 %" }, 12, (x / 250) * 100) + plain("Ta montée : " + nb(x) + " ÷ 250 = " + nb(x / 250) + " = <b>" + nb((x / 250) * 100) + " %</b> (il faut 12 %)."),
() => x > 0 ? ramp({ h: nb(x) + " m", v: "0,9 m", p: "6 %" }, 6, 90 / x) + plain("Ta rampe : 0,9 ÷ " + nb(x) + " = " + nb(0.9 / x) + " = <b>" + nb(90 / x) + " %</b> (il faut 6 %).") : plain("Une longueur est positive."),
][s](),
wins: [W(6, "18 ÷ 300 = 0,06 = 6 % : 6 m de montée pour 100 m à l'horizontale."), W(30, "12 % = 0,12 ; 0,12 · 250 = 30 m."), W(15, "0,9 ÷ 0,06 = 15 m : une pente faible demande une longue rampe.")] }),
},
polyreg: {

retiens: { piege: "L'angle au centre et l'angle intérieur ne sont pas le même angle : 72° et 108° pour le pentagone régulier." },
predict: { q: "Chaque angle d'un hexagone régulier mesure…", choices: ["60°", "120°", "135°"], good: 1, why: "Du centre, l'hexagone se découpe en 6 triangles équilatéraux (angles de 60°). À chaque sommet, deux angles de 60° se rejoignent : 120°." },
defis: ["Pentagone régulier : mesure de l'angle au centre ?", "Même pentagone : mesure de chaque angle intérieur ?", "Chaque angle intérieur d'un polygone régulier mesure 140°. Combien a-t-il de côtés ?"],
play: hunt({ ask: true, label: "Ta réponse",
blank: (s) => s === 0 ? poly(5, "?", "") : s === 1 ? poly(5, "72°", "?") : plain("Angle intérieur : 140°. Nombre de côtés ?"),
show: (x, s) => [
() => poly(5, nb(x) + "°", "") + plain("5 angles au centre font un tour : 5 · " + nb(x) + "° = <b>" + nb(5 * x) + "°</b> (un tour : 360°)."),
() => poly(5, "72°", nb(x) + "°") + plain("Le triangle au centre est isocèle : ses angles à la base valent la moitié de l'angle intérieur. 72° + " + nb(x / 2) + "° + " + nb(x / 2) + "° = <b>" + nb(72 + x) + "°</b> (il faut 180°)."),
() => Number.isInteger(x) && x >= 3 && x <= 24 ? poly(x, nb(360 / x) + "°", nb(180 - 360 / x) + "°") + plain((NOMS[x] ? NOMS[x] + " : " : "") + x + " côtés → angle au centre 360° ÷ " + x + " = " + nb(+(360 / x).toFixed(2)) + "°, angle intérieur <b>" + nb(+(180 - 360 / x).toFixed(2)) + "°</b> (il faut 140°).") : plain("Un polygone a un nombre entier de côtés, au moins 3."),
][s](),
wins: [W(72, "360° ÷ 5 = 72°."), W(108, "180° − 72° = 108° : les deux angles à la base (54° chacun) forment l'angle intérieur."), W(9, "Angle au centre : 180° − 140° = 40°, et 360° ÷ 40° = 9 côtés (un ennéagone).")] }),
},
rotation: {
predict: { q: "On fait tourner une figure autour d'un point. Son image est…", choices: ["plus petite", "identique : même forme, même taille", "retournée, comme dans un miroir"], good: 1, why: "Une rotation conserve les longueurs et les angles, et ne retourne pas la figure (contrairement à une symétrie axiale) : on la fait seulement tourner." },
defis: ["Fais tourner le drapeau autour de O pour le poser sur le drapeau pointillé.", "Pose-le sur le nouveau pointillé en tournant dans le sens des aiguilles d'une montre.", "La grande aiguille va du 12 au 4. Fais-la tourner : quel angle ?"],
play: hunt({ label: "Angle α (°)", start: 0, min: -330, max: 330, step: 30,
show: (x, s) => rot(x, s),
wins: [W(90, "α = +90° : un quart de tour dans le sens inverse des aiguilles d'une montre. Le drapeau garde sa forme et sa taille."), W(-60, "α = −60° : on tourne dans le sens des aiguilles d'une montre, l'angle est négatif."), W(-120, "D'un nombre au suivant : 360° ÷ 12 = 30°. Du 12 au 4 : 4 · 30° = 120°, dans le sens des aiguilles, donc α = −120°.")] }),
},
});
})();

