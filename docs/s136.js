


(function () {
const R2 = {
utemps: ["Durées : on compte par 60", "Une heure n'a pas 100 minutes : le temps se compte par 60.",
"\\(1\\ \\text{h} = 60\\ \\text{min}\\) et \\(1\\ \\text{min} = 60\\ \\text{s}\\), donc \\(1\\ \\text{h} = 3600\\ \\text{s}\\). Pour passer des minutes aux heures décimales, on divise par 60. Pour passer des heures décimales aux minutes, on multiplie la partie décimale par 60. Pour une durée entre deux horaires, on complète jusqu'à l'heure pleine, puis on ajoute.",
["\\(45\\ \\text{min} = \\frac{45}{60}\\ \\text{h} = 0{,}75\\ \\text{h}\\).", "\\(2{,}4\\ \\text{h} = 2\\ \\text{h} + 0{,}4 \\cdot 60\\ \\text{min} = 2\\ \\text{h}\\ 24\\ \\text{min}\\).", "\\(7\\text{'}274\\ \\text{s}\\) : 2 h (7'200 s), reste 74 s = 1 min 14 s. Donc 2 h 01 min 14 s."],
"\\(1\\ \\text{h}\\ 30\\ \\text{min}\\) s'écrit \\(1{,}5\\ \\text{h}\\), pas \\(1{,}3\\ \\text{h}\\) ; et \\(1{,}5\\ \\text{h}\\) n'est pas 1 h 50 min."],
ucomp: ["Unités composées", "Une vitesse en km/h dit combien de kilomètres on parcourt en une heure : on convertit chaque unité séparément.",
"En une heure (3600 s), on parcourt 3600 fois la distance d'une seconde. Comme 1 km = 1000 m, \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des m/s vers les km/h, on multiplie par 3,6. Des km/h vers les m/s, on divise par 3,6. Pour les masses volumiques : \\(1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3\\), car un m³ contient un million de cm³.",
["\\(108\\ \\text{km/h}\\) : en 1 h, 108'000 m ; en 1 s, \\(108\\text{'}000 : 3600 = 30\\ \\text{m/s}\\).", "\\(12\\ \\text{m/s} = 12 \\cdot 3{,}6 = 43{,}2\\ \\text{km/h}\\).", "Débit \\(12\\ \\text{L/min}\\) : en une heure, \\(720\\ \\text{L} = 0{,}72\\ \\text{m}^3\\), donc \\(0{,}72\\ \\text{m}^3\\text{/h}\\)."],
"Vérifie le sens : le même mouvement s'écrit avec un plus grand nombre en km/h qu'en m/s."],
vitesse: ["Vitesse, distance, durée", "La vitesse moyenne, c'est la distance parcourue en une unité de temps.",
"\\(v = \\frac{d}{t}\\), donc \\(d = v \\cdot t\\) et \\(t = \\frac{d}{v}\\). Les unités doivent aller ensemble : des km et des heures donnent des km/h. Une durée en heures et minutes s'écrit d'abord en heures décimales. Sur un trajet en plusieurs parties, la vitesse moyenne est la distance totale divisée par la durée totale.",
["42 km en 1 h 45 min : \\(1{,}75\\ \\text{h}\\), donc \\(v = 42 : 1{,}75 = 24\\ \\text{km/h}\\).", "À 72 km/h pendant 25 min : \\(72 : 60 = 1{,}2\\) km par minute, donc \\(d = 1{,}2 \\cdot 25 = 30\\ \\text{km}\\).", "Aller 120 km à 60 km/h (2 h), retour à 40 km/h (3 h) : \\(v = 240 : 5 = 48\\ \\text{km/h}\\)."],
"On ne fait jamais la moyenne de deux vitesses : on roule plus longtemps à la vitesse la plus lente."],
gquot: ["Masse volumique et débit", "La masse volumique dit combien pèse une unité de volume d'une matière. Le débit dit quel volume coule par unité de temps.",
"Masse volumique : \\(\\rho = \\frac{m}{V}\\), donc \\(m = \\rho \\cdot V\\) et \\(V = \\frac{m}{\\rho}\\). Débit : \\(\\text{débit} = \\frac{V}{t}\\), donc \\(V = \\text{débit} \\cdot t\\) et \\(t = \\frac{V}{\\text{débit}}\\). Avant de calculer, on met les unités d'accord (g et cm³, kg et m³, L et min).",
["Or : \\(19{,}3\\ \\text{g/cm}^3\\). Un lingot de \\(50\\ \\text{cm}^3\\) pèse \\(19{,}3 \\cdot 50 = 965\\ \\text{g}\\).", "Air : \\(1{,}2\\ \\text{kg/m}^3\\). Une salle de \\(200\\ \\text{m}^3\\) contient \\(240\\ \\text{kg}\\) d'air.", "Piscine de \\(2{,}4\\ \\text{m}^3 = 2\\text{'}400\\ \\text{L}\\) à \\(15\\ \\text{L/min}\\) : \\(2\\text{'}400 : 15 = 160\\ \\text{min}\\)."],
"Un kilo de plomb et un kilo de plumes ont la même masse : c'est leur volume qui change."],
};
for (const [id, v] of Object.entries(R2)) LESSONS[id] = L_(...v);

const dec = (v, k = 2) => String(+(+v).toFixed(k)).replace(".", ",");
const two = (n) => (n < 10 ? "0" : "") + n;
const svgW = 320;

Object.assign(ACTIVE, {

utemps: {
predict: { q: "Un film dure 1,5 h. Combien de temps est-ce ?", choices: ["1 h 50 min", "1 h 30 min", "1 h 05 min"], good: 1,
why: "0,5 h, c'est une demi-heure : la moitié de 60 min, donc 30 min. Une heure n'a pas 100 minutes." },
defis: ["Règle la barre sur 0,75 h.", "Combien de minutes font 0,2 h ? Règle la barre.", "Trouve la durée qui s'écrit 0,35 h."],
play(box, onWin) {
let m = 30, step = 0;
const draw = () => {
const x0 = 26, w = 268, xm = x0 + (w * m) / 60;
let g = '<rect x="' + x0 + '" y="20" width="' + w + '" height="34" rx="6" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>';
g += '<rect x="' + x0 + '" y="20" width="' + (xm - x0).toFixed(1) + '" height="34" rx="6" class="f-fill"/>';
for (let k = 0; k <= 60; k += 5) { const x = x0 + (w * k) / 60; g += '<line x1="' + x + '" y1="' + (k % 15 ? 48 : 40) + '" x2="' + x + '" y2="54" class="f-line"/>'; if (k % 15 === 0) g += '<text x="' + x + '" y="72" class="f-txt" text-anchor="middle" font-size="11">' + k + " min</text>"; }
g += '<text x="' + (x0 + w / 2) + '" y="13" class="f-txt" text-anchor="middle" font-size="12">1 heure = 60 minutes</text>';
g += '<rect class="act-hit" x="' + x0 + '" y="14" width="' + w + '" height="46" fill="transparent" style="cursor:pointer"/>';
box.innerHTML = `<svg class="fig" viewBox="0 0 ${svgW} 80" role="img" aria-label="barre d'une heure, ${m} minutes">${g}</svg>
            ${actStepper("Minutes", m, "m")}
            <div class="act-out"><b>${m} min</b> = ${m} ÷ 60 h = <b>${dec(m / 60, 4)} h</b></div>
            <div class="small muted">Touche la barre, puis ajuste avec − et +.</div>`;
actBindStepper(box, "m", () => m, (v) => { m = v; draw(); check(); }, 0, 60);
const hit = box.querySelector(".act-hit");
hit.onclick = (e) => { const r = hit.getBoundingClientRect(); m = Math.max(0, Math.min(60, Math.round(((e.clientX - r.left) / r.width) * 60))); draw(); check(); };
};
const check = () => {
if (step === 0 && m === 45) { onWin(0, "45 min = 45 ÷ 60 = 0,75 h : trois quarts d'heure."); step = 1; }
else if (step === 1 && m === 12) { onWin(1, "0,2 h = 0,2 · 60 = 12 min (un cinquième d'heure)."); step = 2; }
else if (step === 2 && m === 21) { onWin(2, "0,35 h = 0,35 · 60 = 21 min. Pour passer des heures aux minutes, on multiplie par 60."); step = 3; }
};
draw();
},
},


ucomp: {

retiens: { regle: "En une heure (3600 s), on parcourt 3600 fois la distance d'une seconde. Comme 1 km = 1000 m, \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des m/s vers les km/h, on multiplie par 3,6. Des km/h vers les m/s, on divise par 3,6. Même méthode pour un débit ou une masse volumique : on convertit chaque unité séparément.", exemple: ["\\(30\\ \\text{m/s}\\) : en 1 h, 108'000 m, soit \\(108\\ \\text{km/h}\\).", "\\(90\\ \\text{km/h} = 90 : 3{,}6 = 25\\ \\text{m/s}\\).", "\\(12\\ \\text{L/min}\\) : en 1 h, 720 L, soit \\(0{,}72\\ \\text{m}^3\\text{/h}\\).", "\\(920\\ \\text{kg/m}^3 = 920'000\\ \\text{g}\\) pour \\(1'000'000\\ \\text{cm}^3\\), soit \\(0{,}92\\ \\text{g/cm}^3\\)."] },

plus: [{ d: "Un robinet a un débit de 12 L/min. Exprime ce débit en \\(\\text{m}^3\\text{/h}\\) (\\(1\\ \\text{m}^3 = 1'000\\ \\text{L}\\)).", ans: 0.72, ok: "En une heure : 12 · 60 = 720 L ; 720 L = 0,72 m³. Débit : 0,72 m³/h.", no: "D'abord le temps : en une heure, 60 fois plus de litres. Puis le volume : divise par 1000 pour des m³." },
{ d: "La glace a une masse volumique de \\(920\\ \\text{kg/m}^3\\). Exprime-la en \\(\\text{g/cm}^3\\).", ans: 0.92, ok: "920 kg = 920'000 g, et 1 m³ = 1'000'000 cm³ : 920'000 ÷ 1'000'000 = 0,92 g/cm³.", no: "Convertis séparément : les kg en g (× 1000), le m³ en cm³ (1 m³ = 1'000'000 cm³), puis divise." }],
predict: { q: "Un guépard court à 30 m/s. Va-t-il plus vite qu'une voiture à 100 km/h ?", choices: ["Oui", "Non"], good: 0,
why: "En une heure (3600 s), il parcourrait 30 · 3600 = 108'000 m = 108 km : 30 m/s = 108 km/h, plus que 100 km/h." },
defis: ["Trouve la vitesse en m/s qui fait exactement 36 km/h.", "Une voiture roule à 90 km/h : combien de m/s ?", "Quelle est la plus petite vitesse en m/s (nombre entier) qui dépasse 100 km/h ?"],
play(box, onWin) {
let v = 5, step = 0;
const draw = () => {
const kmh = +(v * 3.6).toFixed(1), x0 = 20, w = 280, cap = 150;
let g = '<text x="' + x0 + '" y="16" class="f-txt" font-size="12">en 1 seconde : ' + v + " m</text>";
g += '<rect x="' + x0 + '" y="22" width="' + ((w * v) / 50).toFixed(1) + '" height="14" rx="4" class="f-fill"/>';
g += '<text x="' + x0 + '" y="58" class="f-txt" font-size="12">en 1 heure : ' + (v * 3600).toLocaleString("fr-CH").replace(/\s/g, "'") + " m = " + String(kmh).replace(".", ",") + " km</text>";
g += '<rect x="' + x0 + '" y="64" width="' + Math.min(w, (w * kmh) / cap).toFixed(1) + '" height="14" rx="4" class="f-fill" opacity="0.55"/>';
g += '<line x1="' + (x0 + (w * 100) / cap) + '" y1="60" x2="' + (x0 + (w * 100) / cap) + '" y2="84" class="f-line" stroke-dasharray="3 3"/><text x="' + (x0 + (w * 100) / cap) + '" y="96" class="f-txt" text-anchor="middle" font-size="10">100 km/h</text>';
box.innerHTML = `<svg class="fig" viewBox="0 0 ${svgW} 100" role="img" aria-label="${v} mètres par seconde">${g}</svg>
            ${actStepper("Vitesse (m/s)", v, "v")}
            <div class="act-out"><b>${v} m/s</b> = ${v} · 3600 m par heure = <b>${String(kmh).replace(".", ",")} km/h</b></div>`;
actBindStepper(box, "v", () => v, (x) => { v = x; draw(); check(); }, 1, 45);
};
const check = () => {
if (step === 0 && v === 10) { onWin(0, "10 m/s : 36'000 m en une heure, soit 36 km/h. C'est le « × 3,6 »."); step = 1; }
else if (step === 1 && v === 25) { onWin(1, "90 km/h = 90 ÷ 3,6 = 25 m/s. Des km/h vers les m/s, on divise par 3,6."); step = 2; }
else if (step === 2 && v === 28) { onWin(2, "27 m/s = 97,2 km/h, mais 28 m/s = 100,8 km/h : c'est 28 m/s."); step = 3; }
else if (step === 2 && v > 28) $hint(box, v + " m/s = " + String(+(v * 3.6).toFixed(1)).replace(".", ",") + " km/h dépasse bien 100 km/h… mais y a-t-il plus petit ?");
};
draw();
},
},


vitesse: {
predict: { q: "Une voiture fait l'aller à 60 km/h et le retour à 40 km/h (même route). Sa vitesse moyenne est…", choices: ["50 km/h", "moins de 50 km/h", "plus de 50 km/h"], good: 1,
why: "Elle roule plus longtemps à 40 km/h qu'à 60 km/h : la moyenne penche vers 40. Avec 120 km : 2 h + 3 h, donc 240 km en 5 h = 48 km/h." },
defis: ["Parcours exactement 150 km en 2 h 30 min.", "À 80 km/h, règle la durée pour parcourir 100 km.", "Trouve deux réglages différents qui font 90 km."],
play(box, onWin) {
let k = 6, t = 60, step = 0; const found = new Set();
const v = () => 10 * k, d = () => (v() * t) / 60;
const draw = () => {
const x0 = 26, w = 266, D = d(), xc = x0 + Math.min(w, (w * D) / 200);
let g = '<rect x="' + x0 + '" y="34" width="' + w + '" height="22" rx="4" class="f-soft"/><line x1="' + x0 + '" y1="45" x2="' + (x0 + w) + '" y2="45" class="f-on" stroke-dasharray="12 8" stroke-width="2"/>';
for (let km = 0; km <= 200; km += 50) { const x = x0 + (w * km) / 200; g += '<line x1="' + x + '" y1="56" x2="' + x + '" y2="62" class="f-line"/><text x="' + x + '" y="76" class="f-txt" text-anchor="middle" font-size="10">' + km + " km</text>"; }
g += '<rect x="' + (xc - 15).toFixed(1) + '" y="18" width="30" height="14" rx="4" class="f-fill"/><circle cx="' + (xc - 8).toFixed(1) + '" cy="33" r="3.5" class="f-dot"/><circle cx="' + (xc + 8).toFixed(1) + '" cy="33" r="3.5" class="f-dot"/>';
const hm = Math.floor(t / 60) + " h " + two(t % 60) + " min";
box.innerHTML = `<svg class="fig" viewBox="0 0 ${svgW} 82" role="img" aria-label="voiture après ${dec(D)} km">${g}</svg>
            ${actStepper("Vitesse (km/h)", v(), "v")}${actStepper("Durée (min)", t, "t")}
            <div class="act-out">Durée : ${hm} = <b>${dec(t / 60)} h</b><br>Distance : d = v · t = ${v()} · ${dec(t / 60)} = <b>${dec(D)} km</b></div>`;
actBindStepper(box, "v", () => v(), (x) => { k = Math.round(x / 10); draw(); check(); }, 10, 130);
box.querySelectorAll('[data-st="v"]').forEach((b) => (b.onclick = () => { k = Math.max(1, Math.min(13, k + +b.dataset.d)); draw(); check(); }));
box.querySelectorAll('[data-st="t"]').forEach((b) => (b.onclick = () => { t = Math.max(15, Math.min(240, t + 15 * +b.dataset.d)); draw(); check(); }));
};
const check = () => {
const D = d();
if (step === 0 && t === 150 && D === 150) { onWin(0, "2 h 30 min = 2,5 h ; 150 ÷ 2,5 = 60 km/h."); step = 1; }
else if (step === 0 && D === 150) $hint(box, "150 km, c'est bien, mais en 2 h 30 min exactement.");
else if (step === 1 && v() === 80 && D === 100) { onWin(1, "t = 100 ÷ 80 = 1,25 h = 1 h 15 min = 75 min."); step = 2; }
else if (step === 2 && D === 90) { found.add(v() + "|" + t); if (found.size >= 2) { onWin(2, "Plusieurs réglages donnent 90 km : si la vitesse double, la durée est divisée par deux (ex. 60 km/h en 1 h 30, 90 km/h en 1 h)."); step = 3; } else $hint(box, "Bien : " + v() + " km/h pendant " + t + " min. Trouves-en un autre."); }
};
draw();
},
},


gquot: {

retiens: { regle: "Masse volumique : \\(\\rho = \\frac{m}{V}\\), donc \\(m = \\rho \\cdot V\\) et \\(V = \\frac{m}{\\rho}\\). Avant de calculer, on met les unités d'accord (g et cm³).", exemple: ["Or : \\(19{,}3\\ \\text{g/cm}^3\\). 6 cm³ pèsent \\(19{,}3 \\cdot 6 = 115{,}8\\ \\text{g}\\).", "Glace : \\(0{,}92\\ \\text{g/cm}^3\\). Un glaçon de 46 g : \\(V = 46 : 0{,}92 = 50\\ \\text{cm}^3\\)."] },
predict: { q: "Qu'est-ce qui pèse le plus : 1 kg de plomb ou 1 kg de plumes ?", choices: ["Le plomb", "Les plumes", "C'est pareil"], good: 2,
why: "Les deux pèsent 1 kg ! Les plumes prennent beaucoup plus de place : leur masse volumique est bien plus petite." },
defis: ["Fabrique un bloc d'or de plus de 100 g avec le moins de cm³ possible.", "Avec de l'aluminium, approche au mieux la masse d'un seul cm³ d'or (19,3 g).", "Un glaçon pèse 46 g : trouve son volume."],
play(box, onWin) {
const MAT = [["or", 19.3], ["fer", 7.9], ["aluminium", 2.7], ["glace", 0.92], ["bois", 0.6]];
let mi = 0, V = 3, step = 0;
const draw = () => {
const [nom, rho] = MAT[mi], m = +(rho * V).toFixed(2), c = 10, cols = 12, sz = 22;
let g = "";
for (let i = 0; i < Math.min(V, 60); i++) { const r = Math.floor(i / cols), q = i % cols; g += '<rect x="' + (12 + q * (sz + 3)) + '" y="' + (6 + r * (sz + 3)) + '" width="' + sz + '" height="' + sz + '" rx="3" class="f-fill" opacity="' + Math.min(1, 0.25 + rho / 20).toFixed(2) + '"/>'; }
const H = 12 + Math.ceil(Math.min(V, 60) / cols) * (sz + 3);
box.innerHTML = `<div class="seg act-mat">${MAT.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === mi}">${x[0]}</button>`).join("")}</div>
            <div class="small muted">1 cm³ ${nom === "or" ? "d'" : "de "}${nom} pèse ${dec(rho)} g · chaque carré = 1 cm³</div>
            <svg class="fig" viewBox="0 0 ${svgW} ${H}" role="img" aria-label="${V} centimètres cubes">${g}</svg>
            ${actStepper("Volume (cm³)", V, "V")}
            <div class="act-out">m = ρ · V = ${dec(rho)} · ${V} = <b>${dec(m)} g</b></div>`;
box.querySelectorAll(".act-mat button").forEach((b) => (b.onclick = () => { mi = +b.dataset.i; draw(); check(); }));
actBindStepper(box, "V", () => V, (x) => { V = x; draw(); check(); }, 1, 60);
};
const check = () => {
const [nom, rho] = MAT[mi], m = rho * V;
if (step === 0 && nom === "or" && V === 6) { onWin(0, "5 cm³ d'or pèsent 96,5 g, 6 cm³ pèsent 115,8 g : il faut 6 cm³."); step = 1; }
else if (step === 0 && nom === "or" && V > 6) $hint(box, "Plus de 100 g, oui… mais avec moins de cm³ ?");
else if (step === 1 && nom === "aluminium" && V === 7) { onWin(1, "7 cm³ d'aluminium pèsent 18,9 g : il faut environ 7 fois plus d'aluminium que d'or pour la même masse."); step = 2; }
else if (step === 2 && nom === "glace" && Math.abs(m - 46) < 1e-9) { onWin(2, "V = m ÷ ρ = 46 ÷ 0,92 = 50 cm³."); step = 3; }
};
draw();
},
},
});


DYN.vitesse = {
min: 0, max: 3, step: 0.25, start: 1.5,
label: (x) => "durée " + dec(x) + " h = " + Math.floor(x) + " h " + two(Math.round((x % 1) * 60)) + " min · distance " + dec(80 * x) + " km",
render(x) {
const W = 330, H = 176, gx = (t) => 40 + t * 90, gy = (d) => 150 - d * 0.5, D = 80 * x;
let g = '<line x1="' + gx(0) + '" y1="' + gy(0) + '" x2="' + gx(3.2) + '" y2="' + gy(0) + '" class="f-line"/><line x1="' + gx(0) + '" y1="' + gy(0) + '" x2="' + gx(0) + '" y2="' + gy(260) + '" class="f-line"/>';
for (let t = 1; t <= 3; t++) g += '<text x="' + gx(t) + '" y="' + (gy(0) + 14) + '" class="f-txt" text-anchor="middle" font-size="11">' + t + " h</text>";
for (let d = 80; d <= 240; d += 80) g += '<line x1="' + gx(0) + '" y1="' + gy(d) + '" x2="' + gx(3) + '" y2="' + gy(d) + '" class="f-grid"/><text x="' + (gx(0) - 4) + '" y="' + (gy(d) + 4) + '" class="f-txt" text-anchor="end" font-size="11">' + d + "</text>";
g += '<text x="' + (gx(0) + 4) + '" y="' + (gy(260) + 2) + '" class="f-txt" font-size="11">distance (km)</text>';
g += '<line x1="' + gx(0) + '" y1="' + gy(0) + '" x2="' + gx(3) + '" y2="' + gy(240) + '" class="f-line" stroke-dasharray="4 3"/>';
g += '<line x1="' + gx(x) + '" y1="' + gy(0) + '" x2="' + gx(x) + '" y2="' + gy(D) + '" class="f-accent" stroke-width="1.5"/><line x1="' + gx(0) + '" y1="' + gy(D) + '" x2="' + gx(x) + '" y2="' + gy(D) + '" class="f-accent" stroke-width="1" stroke-dasharray="2 2"/>';
g += '<circle cx="' + gx(x) + '" cy="' + gy(D) + '" r="5" class="f-dot"/>';
g += '<text x="' + Math.min(gx(x) + 8, 250) + '" y="' + (gy(D) - 8) + '" class="f-accent f-txt" font-size="13">' + dec(D) + " km</text>";
return '<svg class="fig" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="distance parcourue à 80 km/h en fonction de la durée">' + g + "</svg>";
},
};
if (typeof LESSON_FIGS !== "undefined") LESSON_FIGS.vitesse = () => '<p class="small muted">Une voiture roule à 80 km/h. Fais glisser la durée : chaque heure ajoute 80 km.</p>' + dynHtml("vitesse");
})();




(function () {
const R2 = {
litelab: ["Écrire une expression littérale", "Une lettre remplace un nombre qu'on ne connaît pas, ou n'importe quel nombre.",
"Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » commence par « le triple de » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » commence par « la somme » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\). Avec \\(n\\) entier : \\(2n\\) est pair, \\(2n + 1\\) est impair, \\(n\\) et \\(n + 1\\) sont consécutifs.",
["Le double de \\(x\\), diminué de 7 : \\(2x - 7\\).", "Le carré de la somme de \\(a\\) et \\(b\\) : \\((a + b)^2\\).", "Périmètre d'un rectangle \\(x\\) sur \\(x + 3\\) : \\(2x + 2(x + 3) = 4x + 6\\)."],
"Sans parenthèses, la multiplication passe avant l'addition : \\(3x + 5\\) n'est pas \\(3(x + 5)\\)."],
valnum: ["Calculer la valeur d'une expression", "Remplacer une lettre par un nombre, c'est substituer.",
"On remplace chaque lettre par sa valeur, entre parenthèses si elle est négative. Puis on respecte les priorités : puissances, puis multiplications et divisions, puis additions et soustractions.",
["\\(3x^2 - 2x\\) pour \\(x = -2\\) : \\(3 \\cdot (-2)^2 - 2 \\cdot (-2) = 12 + 4 = 16\\).", "\\(a^2 - 3ab\\) pour \\(a = -1\\), \\(b = 2\\) : \\(1 + 6 = 7\\)."],
"\\((-2)^2 = 4\\), mais \\(-2^2 = -4\\) : sans parenthèses, le carré ne porte que sur 2."],
reduire: ["Réduire une expression", "Réduire, c'est regrouper les termes semblables.",
"Deux termes sont semblables s'ils ont exactement la même partie littérale (mêmes lettres, mêmes exposants). On additionne leurs coefficients. On ordonne ensuite du plus grand exposant au plus petit.",
["\\(5x + 3 - 2x + 7 = 3x + 10\\).", "\\(3x^2 - 5x + 2x^2 + 7x = 5x^2 + 2x\\).", "\\(2xy + 3x - xy = xy + 3x\\)."],
"\\(x\\) et \\(x^2\\) ne sont pas semblables : \\(3x + 2x^2\\) ne se réduit pas, et \\(x^2 + x^2 = 2x^2\\) (pas \\(x^4\\))."],
monomes: ["Multiplier des monômes", "Un monôme est un produit d'un nombre (le coefficient) et de lettres.",
"Pour multiplier des monômes, on multiplie les coefficients entre eux, puis les lettres entre elles : pour une même lettre, on additionne les exposants. Une lettre sans exposant a l'exposant 1. Pour une puissance, chaque facteur est élevé à cette puissance.",
["\\(3x \\cdot 4x = 12x^2\\).", "\\(2x^3 \\cdot 5x^2 = 10x^5\\).", "\\((-3x^2)^2 = 9x^4\\)."],
"On additionne les exposants quand on multiplie : \\(x^2 \\cdot x^3 = x^5\\), pas \\(x^6\\)."],
parenth: ["Supprimer des parenthèses", "Le signe devant une parenthèse décide de ce qui arrive aux termes à l'intérieur.",
"Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe. Avec des crochets, on commence par l'intérieur.",
["\\(x + (3 - 2x) = x + 3 - 2x = -x + 3\\).", "\\(x - (3 - 2x) = x - 3 + 2x = 3x - 3\\).", "\\(-(4x - 7 + y) = -4x + 7 - y\\)."],
"Le « − » change le signe de <b>tous</b> les termes, pas seulement du premier."],
distrib: ["Développer", "Développer, c'est transformer un produit en somme.",
"Simple distributivité : \\(k(a + b) = ka + kb\\). Double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la deuxième, \\((a + b)(c + d) = ac + ad + bc + bd\\). On réduit ensuite.",
["\\(3(2x - 5) = 6x - 15\\).", "\\((x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10\\).", "\\(2x(4x^2 + x - 3) = 8x^3 + 2x^2 - 6x\\)."],
"Dans \\((x + 2)(x - 5)\\), il y a 4 produits : n'oublie pas les produits « croisés »."],
idrem: ["Identités remarquables", "Trois produits reviennent si souvent qu'on les connaît par cœur.",
"\\((a + b)^2 = a^2 + 2ab + b^2\\). \\((a - b)^2 = a^2 - 2ab + b^2\\). \\((a + b)(a - b) = a^2 - b^2\\). Le terme du milieu, \\(2ab\\), s'appelle le double produit.",
["\\((x + 3)^2 = x^2 + 6x + 9\\).", "\\((2x - 5)^2 = 4x^2 - 20x + 25\\).", "\\((x + 4)(x - 4) = x^2 - 16\\)."],
"\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque le double produit \\(6x\\)."],
factor: ["Factoriser", "Factoriser, c'est transformer une somme en produit : le contraire de développer.",
"Mise en évidence : on cherche le facteur commun (nombre, lettre ou parenthèse) et on l'écrit devant, \\(ka + kb = k(a + b)\\). Sinon, on reconnaît une identité : \\(a^2 - b^2 = (a - b)(a + b)\\), \\(a^2 + 2ab + b^2 = (a + b)^2\\). Factoriser au maximum : on continue tant qu'un facteur se factorise encore. On vérifie toujours en développant.",
["\\(6x + 9 = 3(2x + 3)\\).", "\\(x^2 - 25 = (x - 5)(x + 5)\\).", "\\(2x^2 - 8 = 2(x^2 - 4) = 2(x - 2)(x + 2)\\)."],
"Dans \\(3x(2x + 1) - (2x + 1)\\), le deuxième terme vaut \\(-1 \\cdot (2x + 1)\\) : il reste \\(-1\\), donc \\((2x + 1)(3x - 1)\\)."],
};
for (const [id, v] of Object.entries(R2)) LESSONS[id] = L_(...v);

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = (n) => String(n).split("").map((d) => SUP[+d]).join("");
const nb = (v) => String(+(+v).toFixed(3)).replace(".", ",").replace("-", "−");
const term = (c, l, first) => { const s = c < 0 ? (first ? "−" : " − ") : first ? "" : " + "; const a = Math.abs(c); return s + (l ? (a === 1 ? "" : a) + l : a); };
const poly = (ts) => { const f = ts.filter(([c]) => c !== 0); return f.length ? f.map(([c, l], i) => term(c, l, i === 0)).join("") : "0"; };

Object.assign(ACTIVE, {

litelab: {

retiens: { regle: "Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\).", exemple: ["Machine A « × 3, puis + 5 » : \\(3x + 5\\) ; 5 donne 20.", "Machine B « + 5, puis × 3 » : \\(3(x + 5) = 3x + 15\\) ; 5 donne 30.", "Toujours \\(B - A = 3x + 15 - (3x + 5) = 10\\)."] },
predict: { q: "« Le triple de la somme de x et 5 » s'écrit…", choices: ["3x + 5", "3(x + 5)"], good: 1, why: "La phrase commence par « le triple de… » : c'est l'opération qu'on fait en dernier. On calcule d'abord la somme x + 5, puis on la triple. Il faut des parenthèses." },
defis: ["Voici la machine A : « × 3, puis + 5 ». Trouve le nombre qui donne 20.", "Voici la machine B : « + 5, puis × 3 ». Trouve le nombre qui donne 30.", "Compare les deux machines : essaie trois nombres. Que vaut toujours B − A ?"],
play(box, onWin) {
let n = 2, step = 0; const seen = new Set();

const draw = () => {
const A = 3 * n + 5, B = 3 * (n + 5);
const mA = `<div class="act-out"><b>Machine A</b> <span class="small muted">(× 3, puis + 5)</span><br>3 · ${nb(n)} + 5 = <b>${nb(A)}</b></div>`;
const mB = `<div class="act-out"><b>Machine B</b> <span class="small muted">(+ 5, puis × 3)</span><br>(${nb(n)} + 5) · 3 = <b>${nb(B)}</b></div>`;
const body = step === 0 ? mA + '<div class="small muted">La machine A s\'écrit 3n + 5.</div>'
: step === 1 ? mB + '<div class="small muted">Nouvelle machine : on ajoute 5 <b>d\'abord</b>. Elle s\'écrit 3(n + 5).</div>'
: mA + mB + `<div class="act-out">B − A = ${nb(B)} − ${nb(A)} = <b>${nb(B - A)}</b></div><div class="small muted">Essais : ${seen.size} sur 3</div>`;
box.innerHTML = actStepper("Nombre choisi", n, "n") + body;
actBindStepper(box, "n", () => n, (v) => { n = v; seen.add(v); draw(); check(); }, -10, 20);
};
const check = () => {
if (step === 0 && 3 * n + 5 === 20) { onWin(0, "n = 5 : 3 · 5 + 5 = 20."); step = 1; seen.clear(); draw(); }
else if (step === 1 && 3 * (n + 5) === 30) { onWin(1, "n = 5 : (5 + 5) · 3 = 30. Même nombre de départ que pour A, mais pas le même résultat : l'ordre des opérations compte."); step = 2; seen.clear(); draw(); }
else if (step === 2 && seen.size >= 3) { onWin(2, "B − A vaut toujours 10 : 3(n + 5) − (3n + 5) = 3n + 15 − 3n − 5 = 10. Le calcul littéral le prouve pour tous les nombres."); step = 3; }
};
draw();
},
},

valnum: {

retiens: { exemple: ["\\(2x^2 - 3x\\) pour \\(x = 3\\) : \\(2 \\cdot 9 - 9 = 9\\).", "Pour \\(x = -2\\) : \\(2 \\cdot (-2)^2 - 3 \\cdot (-2) = 8 + 6 = 14\\).", "Pour \\(x = 1{,}5\\) : \\(2 \\cdot 2{,}25 - 4{,}5 = 0\\)."] },
predict: { q: "Combien vaut x² pour x = −3 ?", choices: ["−9", "9", "−6"], good: 1, why: "(−3)² = (−3) · (−3) = 9 : le carré d'un nombre négatif est positif." },
defis: ["Trouve un nombre x qui donne 9 pour 2x² − 3x.", "Trouve un nombre négatif x qui donne 14.", "Trouve un nombre x non nul qui donne 0."],
play(box, onWin) {
let k = 2, step = 0; const x = () => k / 2;
const draw = () => {
const v = 2 * x() * x() - 3 * x();
box.innerHTML = actStepper("x", nb(x()), "x") + `<div class="act-out">2 · (${nb(x())})² − 3 · (${nb(x())}) = 2 · ${nb(x() * x())} ${-3 * x() < 0 ? "−" : "+"} ${nb(Math.abs(3 * x()))} = <b>${nb(v)}</b></div>`;
box.querySelectorAll('[data-st="x"]').forEach((b) => (b.onclick = () => { k = Math.max(-8, Math.min(8, k + +b.dataset.d)); draw(); check(); }));
$hint(box, "Chaque clic change x de 0,5.");
};
const check = () => {
const v = 2 * x() * x() - 3 * x();
if (step === 0 && v === 9) { onWin(0, "x = " + nb(x()) + " : 2 · " + nb(x() * x()) + " − " + nb(3 * x()).replace("−", "(−") + (x() < 0 ? ")" : "") + " = 9."); step = 1; }
else if (step === 1 && v === 14 && x() < 0) { onWin(1, "x = −2 : 2 · 4 + 6 = 14. Le carré de −2 est positif, et −3 · (−2) = +6."); step = 2; }
else if (step === 2 && v === 0 && x() !== 0) { onWin(2, "x = 1,5 : 2 · 2,25 − 4,5 = 0."); step = 3; }
};
draw();
},
},

reduire: {
predict: { q: "3x + 2x² se réduit en…", choices: ["5x³", "5x²", "on ne peut pas réduire"], good: 2, why: "x et x² ne sont pas semblables (comme des carrés et des barres de tailles différentes) : on ne peut pas les additionner." },
defis: ["Compte les tuiles : écris 3x + 5 − x + 2 − 4 sous forme réduite.", "Même chose : 2x² + 3x − x² + x − 6.", "Et : −x² + 4x + 3x² − 7x + 1."],
play(box, onWin) {
const E = [[[3, "x"], [5, ""], [-1, "x"], [2, ""], [-4, ""]], [[2, "x²"], [3, "x"], [-1, "x²"], [1, "x"], [-6, ""]], [[-1, "x²"], [4, "x"], [3, "x²"], [-7, "x"], [1, ""]]];
let step = 0, c2 = 0, c1 = 0, c0 = 0;
const want = () => { const s = { "x²": 0, x: 0, "": 0 }; E[step].forEach(([c, l]) => (s[l] += c)); return s; };
const draw = () => {
if (step >= E.length) return;
let g = "", x0 = 6;
E[step].forEach(([c, l]) => { for (let i = 0; i < Math.abs(c); i++) { const w = l === "x²" ? 30 : l === "x" ? 30 : 12, h = l === "x²" ? 30 : 12, y = l === "x²" ? 8 : l === "x" ? 26 : 26; g += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" class="' + (c < 0 ? "f-soft" : "f-fill") + '" stroke="var(--ink)" stroke-width="1"' + (c < 0 ? ' stroke-dasharray="3 2"' : "") + "/>"; x0 += w + 3; } x0 += 8; });
box.innerHTML = `<div class="act-out">${poly(E[step])}</div>
            <svg class="fig" viewBox="0 0 ${Math.max(320, x0)} 46" role="img" aria-label="tuiles">${g}</svg>
            <div class="small muted">Grand carré = x², barre = x, petit carré = 1 ; en pointillé : à retirer.</div>
            ${actStepper("x²", c2, "c2")}${actStepper("x", c1, "c1")}${actStepper("nombre", c0, "c0")}
            <div class="act-out">Ta réponse : <b>${poly([[c2, "x²"], [c1, "x"], [c0, ""]])}</b></div>`;
actBindStepper(box, "c2", () => c2, (v) => { c2 = v; draw(); check(); }, -9, 9);
actBindStepper(box, "c1", () => c1, (v) => { c1 = v; draw(); check(); }, -9, 9);
actBindStepper(box, "c0", () => c0, (v) => { c0 = v; draw(); check(); }, -9, 9);
};
const check = () => {
const w = want();
if (c2 === w["x²"] && c1 === w.x && c0 === w[""]) {
onWin(step, poly(E[step]) + " = " + poly([[c2, "x²"], [c1, "x"], [c0, ""]]) + " : on a regroupé les tuiles de même forme.");
step++; c2 = c1 = c0 = 0; draw();
}
};
draw();
},
},

monomes: {

retiens: { regle: "Pour multiplier des puissances d'une même lettre, on additionne les exposants : \\(x^m \\cdot x^n = x^{m + n}\\), car on compte les facteurs \\(x\\).", exemple: ["\\(x^2 \\cdot x^3 = (x \\cdot x) \\cdot (x \\cdot x \\cdot x) = x^5\\).", "\\(x^3 \\cdot x^4 = x^7\\).", "\\(x^4 \\cdot x^4 = x^8\\)."] },
predict: { q: "x² · x³ = ?", choices: ["x⁶", "x⁵", "2x⁵"], good: 1, why: "x² · x³ = (x · x) · (x · x · x) : cinq facteurs x, donc x⁵. On additionne les exposants." },
defis: ["Obtiens x⁷ avec xᵐ · xⁿ, où m = 3.", "Obtiens x⁵ avec m = n + 1.", "Obtiens x⁸ avec m = n."],
play(box, onWin) {
let m = 2, n = 2, step = 0;
const draw = () => {
const xs = (k, cls) => Array.from({ length: k }, () => `<span class="act-prime ${cls}" style="min-width:30px;height:30px">x</span>`).join("");
box.innerHTML = actStepper("m", m, "m") + actStepper("n", n, "n") + `<div class="act-lamps">${xs(m, "")}<b style="align-self:center">·</b>${xs(n, "")}</div>
            <div class="act-out">x${sup(m)} · x${sup(n)} = x${sup(m + n)} &nbsp;(${m} + ${n} = ${m + n} facteurs x)</div>`;
actBindStepper(box, "m", () => m, (v) => { m = v; draw(); check(); }, 1, 8);
actBindStepper(box, "n", () => n, (v) => { n = v; draw(); check(); }, 1, 8);
};
const check = () => {
if (step === 0 && m === 3 && m + n === 7) { onWin(0, "x³ · x⁴ = x⁷ : 3 + 4 = 7."); step = 1; }
else if (step === 1 && m === n + 1 && m + n === 5) { onWin(1, "x³ · x² = x⁵."); step = 2; }
else if (step === 2 && m === n && m + n === 8) { onWin(2, "x⁴ · x⁴ = x⁸, c'est aussi (x⁴)²."); step = 3; }
};
draw();
},
},

parenth: {

retiens: { regle: "Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe.", exemple: ["\\(7 - (2x - 5 + y) = 7 - 2x + 5 - y\\).", "\\(4x + (3 - x) = 4x + 3 - x = 3x + 3\\).", "\\(-(-a + 2b - 6) = a - 2b + 6\\)."] },
predict: { q: "x − (3 − 2x) = ?", choices: ["x − 3 − 2x", "x − 3 + 2x"], good: 1, why: "Le « − » devant la parenthèse change le signe de chaque terme : −(3 − 2x) = −3 + 2x." },
defis: ["Enlève la parenthèse de 7 − (2x − 5 + y) : touche les termes dont le signe change.", "Même chose avec 4x + (3 − x).", "Et avec −(−a + 2b − 6)."],
play(box, onWin) {
const E = [{ head: "7 − (", terms: [2, -5, 1], lit: ["x", "", "y"], minus: true }, { head: "4x + (", terms: [3, -1], lit: ["", "x"], minus: false }, { head: "−(", terms: [-1, 2, -6], lit: ["a", "b", ""], minus: true }];
let step = 0, flip = [];
const draw = () => {
if (step >= E.length) return;
const e = E[step]; if (flip.length !== e.terms.length) flip = e.terms.map(() => false);
const shown = e.terms.map((c, i) => (flip[i] ? -c : c)), pre = e.head.replace(/[−+]\s*\($/, "").trim();
box.innerHTML = `<div class="act-out">${e.head}${poly(e.terms.map((c, i) => [c, e.lit[i]]))})</div>
            <div class="small muted">Sans parenthèse : touche un terme pour changer son signe.</div>
            <div class="act-expr">${pre ? `<span class="act-op">${pre}</span>` : ""}${shown.map((c, i) => `<button type="button" class="act-num" data-i="${i}">${term(c, e.lit[i], i === 0 && !pre).trim()}</button>`).join("")}</div>
            <button type="button" class="btn-primary small" id="actok">C'est bon</button>`;
box.querySelectorAll(".act-num").forEach((b) => (b.onclick = () => { flip[+b.dataset.i] = !flip[+b.dataset.i]; draw(); }));
box.querySelector("#actok").onclick = check;
};
const check = () => {
const e = E[step], ok = flip.every((f) => f === e.minus);
if (ok) { onWin(step, e.minus ? "Précédée de « − », la parenthèse change le signe de <b>tous</b> les termes." : "Précédée de « + », rien ne change : on enlève simplement la parenthèse."); step++; flip = []; draw(); }
else $hint(box, e.minus ? "Un « − » devant la parenthèse change le signe de chaque terme : vérifie-les tous." : "Un « + » devant la parenthèse ne change aucun signe.");
};
draw();
},
},

distrib: {
predict: { q: "3(2x + 5) = ?", choices: ["6x + 5", "6x + 15", "5x + 8"], good: 1, why: "Le 3 multiplie les deux termes : 3 · 2x = 6x et 3 · 5 = 15. Comme l'aire d'un rectangle coupé en deux." },
defis: ["Règle le rectangle pour obtenir 6x + 15.", "Obtiens 12x + 8 avec une largeur de 4.", "Obtiens 10x + 10."],
play(box, onWin) {
let k = 2, a = 1, b = 3, step = 0;
const draw = () => {
const W1 = 40 + a * 30, W2 = 12 + b * 10, H = 20 + k * 12, x0 = 30;
let g = '<rect x="' + x0 + '" y="10" width="' + W1 + '" height="' + H + '" class="f-fill" opacity="0.5" stroke="var(--ink)"/><rect x="' + (x0 + W1) + '" y="10" width="' + W2 + '" height="' + H + '" class="f-soft" stroke="var(--ink)"/>';
g += '<text x="' + (x0 + W1 / 2) + '" y="' + (16 + H / 2) + '" class="f-txt" text-anchor="middle" font-size="13">' + k * a + 'x</text><text x="' + (x0 + W1 + W2 / 2) + '" y="' + (16 + H / 2) + '" class="f-txt" text-anchor="middle" font-size="13">' + k * b + "</text>";
g += '<text x="' + (x0 + W1 / 2) + '" y="' + (H + 26) + '" class="f-txt" text-anchor="middle" font-size="12">' + (a === 1 ? "" : a) + 'x</text><text x="' + (x0 + W1 + W2 / 2) + '" y="' + (H + 26) + '" class="f-txt" text-anchor="middle" font-size="12">' + b + '</text><text x="' + (x0 - 8) + '" y="' + (14 + H / 2) + '" class="f-txt" text-anchor="end" font-size="12">' + k + "</text>";
box.innerHTML = `<svg class="fig" viewBox="0 0 ${Math.max(320, x0 + W1 + W2 + 10)} ${H + 34}" role="img" aria-label="rectangle">${g}</svg>
            ${actStepper("largeur", k, "k")}${actStepper("coefficient de x", a, "a")}${actStepper("nombre", b, "b")}
            <div class="act-out">${k}(${a === 1 ? "" : a}x + ${b}) = <b>${k * a}x + ${k * b}</b></div>`;
actBindStepper(box, "k", () => k, (v) => { k = v; draw(); check(); }, 1, 6);
actBindStepper(box, "a", () => a, (v) => { a = v; draw(); check(); }, 1, 5);
actBindStepper(box, "b", () => b, (v) => { b = v; draw(); check(); }, 1, 9);
};
const check = () => {
if (step === 0 && k * a === 6 && k * b === 15) { onWin(0, k + "(" + (a === 1 ? "" : a) + "x + " + b + ") = 6x + 15 : chaque morceau du rectangle est un produit."); step = 1; }
else if (step === 1 && k === 4 && k * a === 12 && k * b === 8) { onWin(1, "4(3x + 2) = 12x + 8."); step = 2; }
else if (step === 2 && k * a === 10 && k * b === 10) { onWin(2, k + "(" + (a === 1 ? "" : a) + "x + " + b + ") = 10x + 10. Il y a plusieurs réponses : 5(2x + 2), 2(5x + 5)…"); step = 3; }
};
draw();
},
},

idrem: {
predict: { q: "(x + 3)² = ?", choices: ["x² + 9", "x² + 6x + 9", "x² + 3x + 9"], good: 1, why: "(x + 3)² = (x + 3)(x + 3) : 4 morceaux, x², 3x, 3x et 9. Le terme du milieu est le double produit 6x." },
defis: ["Règle a pour obtenir x² + 10x + 25.", "Trouve a pour que le double produit soit 14x.", "Trouve a pour que le dernier terme soit 36."],
play(box, onWin) {
let a = 2, step = 0;
const draw = () => {
const X = 90, A = 14 * a, o = 20;
let g = '<rect x="' + o + '" y="' + o + '" width="' + X + '" height="' + X + '" class="f-fill" opacity="0.55" stroke="var(--ink)"/>';
g += '<rect x="' + (o + X) + '" y="' + o + '" width="' + A + '" height="' + X + '" class="f-soft" stroke="var(--ink)"/><rect x="' + o + '" y="' + (o + X) + '" width="' + X + '" height="' + A + '" class="f-soft" stroke="var(--ink)"/>';
g += '<rect x="' + (o + X) + '" y="' + (o + X) + '" width="' + A + '" height="' + A + '" class="f-fill" stroke="var(--ink)"/>';
g += '<text x="' + (o + X / 2) + '" y="' + (o + X / 2 + 5) + '" class="f-txt" text-anchor="middle" font-size="14">x²</text>';
g += '<text x="' + (o + X + A / 2) + '" y="' + (o + X / 2 + 5) + '" class="f-txt" text-anchor="middle" font-size="11">' + a + 'x</text><text x="' + (o + X / 2) + '" y="' + (o + X + A / 2 + 4) + '" class="f-txt" text-anchor="middle" font-size="11">' + a + "x</text>";
g += '<text x="' + (o + X / 2) + '" y="14" class="f-txt" text-anchor="middle" font-size="12">x</text><text x="' + (o + X + A / 2) + '" y="14" class="f-txt" text-anchor="middle" font-size="12">' + a + "</text>";
box.innerHTML = `<svg class="fig" viewBox="0 0 320 ${o + X + A + 10}" role="img" aria-label="carré de côté x + ${a}">${g}</svg>
            ${actStepper("a", a, "a")}<div class="act-out">(x + ${a})² = x² + ${a}x + ${a}x + ${a * a} = <b>x² + ${2 * a}x + ${a * a}</b></div>`;
actBindStepper(box, "a", () => a, (v) => { a = v; draw(); check(); }, 1, 9);
};
const check = () => {
if (step === 0 && a === 5) { onWin(0, "(x + 5)² = x² + 10x + 25 : deux rectangles de 5x."); step = 1; }
else if (step === 1 && a === 7) { onWin(1, "2 · 7 = 14 : le double produit est 2 · x · 7."); step = 2; }
else if (step === 2 && a === 6) { onWin(2, "6² = 36 : le dernier terme est le carré de a."); step = 3; }
};
draw();
},
},

factor: {
predict: { q: "Factoriser 10x + 15, c'est l'écrire…", choices: ["comme un produit", "comme une somme plus courte"], good: 0, why: "Factoriser = écrire un produit : 10x + 15 = 5(2x + 3). C'est l'inverse de développer." },
defis: ["Factorise 6x + 9 : choisis la largeur du rectangle.", "Factorise 10x − 15.", "Factorise 12x + 18 au maximum."],
play(box, onWin) {
const E = [[6, 9], [10, -15], [12, 18]];
let k = 2, step = 0;
const draw = () => {
if (step >= E.length) return;
const [p, q] = E[step], okDiv = p % k === 0 && q % k === 0;

const L1 = Math.abs(p) / k, L2 = Math.abs(q) / k, W = 300, sc = Math.min(22, 230 / (L1 * 2 + L2 + 0.001)), hk = Math.min(90, 14 * k), w1 = okDiv ? 2 * L1 * sc : 150, w2 = okDiv ? L2 * sc : 70, x0 = 40, y0 = 14;
const svg = `<svg class="fig" viewBox="0 0 ${W} ${hk + 48}" role="img" aria-label="rectangle de largeur ${k}">
            <rect x="${x0}" y="${y0}" width="${w1}" height="${hk}" class="f-soft" stroke="var(--ink)" stroke-width="1.5"/>
            <rect x="${x0 + w1}" y="${y0}" width="${w2}" height="${hk}" class="f-soft" stroke="var(--ink)" stroke-width="1.5"${q < 0 ? ' stroke-dasharray="4 3"' : ""}/>
            <text x="${x0 + w1 / 2}" y="${y0 + hk / 2 + 5}" class="f-txt" text-anchor="middle" font-size="14">${okDiv ? p + "x" : "?"}</text>
            <text x="${x0 + w1 + w2 / 2}" y="${y0 + hk / 2 + 5}" class="f-txt" text-anchor="middle" font-size="14">${okDiv ? (q < 0 ? "−" + Math.abs(q) : q) : "?"}</text>
            <text x="${x0 - 8}" y="${y0 + hk / 2 + 5}" class="f-accent f-txt" text-anchor="end" font-size="15" font-weight="700">${k}</text>
            <text x="${x0 + w1 / 2}" y="${y0 + hk + 22}" class="f-txt" text-anchor="middle" font-size="13">${okDiv ? (L1 === 1 ? "" : L1) + "x" : "?"}</text>
            <text x="${x0 + w1 + w2 / 2}" y="${y0 + hk + 22}" class="f-txt" text-anchor="middle" font-size="13">${okDiv ? (q < 0 ? "−" : "") + L2 : "?"}</text></svg>`;
box.innerHTML = `<div class="act-out">Aire : <b>${poly([[p, "x"], [q, ""]])}</b></div><div class="small muted">On range l'aire dans un rectangle de largeur ${k} : que mesure sa longueur ?${q < 0 ? " (partie en pointillé : aire à retirer)" : ""}</div>${svg}${actStepper("largeur (facteur)", k, "k")}
            <div class="act-out">${okDiv ? `${p}x ${q < 0 ? "−" : "+"} ${Math.abs(q)} = <b>${k}(${poly([[p / k, "x"], [q / k, ""]])})</b>` : `${k} ne divise pas ${p} et ${Math.abs(q)} : pas de rectangle entier.`}</div>
            <button type="button" class="btn-primary small" id="actok">C'est factorisé</button>`;
actBindStepper(box, "k", () => k, (v) => { k = v; draw(); }, 1, 12);
box.querySelector("#actok").onclick = check;
};
const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
const check = () => {
const [p, q] = E[step], G = g(p, q);
if (p % k || q % k || k === 1) { $hint(box, "Choisis un facteur qui divise les deux nombres (et pas 1)."); return; }
if (k !== G) { $hint(box, k + "(" + poly([[p / k, "x"], [q / k, ""]]) + ") est factorisé, mais pas au maximum : il reste un facteur commun dans la parenthèse."); return; }
onWin(step, p + "x " + (q < 0 ? "−" : "+") + " " + Math.abs(q) + " = " + G + "(" + poly([[p / G, "x"], [q / G, ""]]) + ") : " + G + " est le plus grand facteur commun."); step++; k = 2; draw();
};
draw();
},
},
});
})();

