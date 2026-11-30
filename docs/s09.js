





(function () {
const r6 = (v) => Math.round(v * 1e6) / 1e6;

const N = (v) => {
let [i, f] = String(r6(v)).split(".");
const neg = i.startsWith("-"); if (neg) i = i.slice(1);
if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}");
return (neg ? "-" : "") + i + (f ? "{,}" + f : "");
};
const T = (v) => M(N(v));
const u = (s) => ("\\ \\text{" + s.replace(/\^3/, "}^3\\text{").replace(/\^2/, "}^2\\text{") + "}").replace(/\\text\{\}$/, "");
const Q = (v, s) => M(N(v) + u(s));
const two = (n) => (n < 10 ? "0" : "") + n;
const hmT = (min) => (min < 60 ? min + " min" : Math.floor(min / 60) + " h " + two(min % 60) + " min");
const hmsT = (s) => Math.floor(s / 3600) + " h " + two(Math.floor((s % 3600) / 60)) + " min " + two(s % 60) + " s";
const horaire = (min) => Math.floor(min / 60) % 24 + " h " + two(min % 60);
const Qv = (q, value, sol, o) => {
const x = QV(q, value, sol, o.round ? { round: o.round, fig: o.fig } : { fig: o.fig });
if (o.guide) x.guide = o.guide; if (o.traps) x.traps = o.traps; if (o.ctx) x.ctx = o.ctx;
return x;
};

const GSd = (ask, v, sol) => GS(ask, v, sol, Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6 ? undefined : 10 ** (Math.floor(Math.log10(Math.abs(v))) - 2));
const pickBy = (arr) => arr[Math.floor(R.rand() * arr.length)];


const UTEMPS = {
1: [
() => { const h = R.int(2, 5), m = R.int(7, 53), c = pickBy([["Un film dure", "film"], ["Une randonnée a duré", "rando"], ["Le trajet en car dure", "car"], ["Une partie de jeu vidéo a duré", "jeu"]]);
return Qv(c[0] + " " + M(h + u("h") + "\\ " + m + u("min")) + ". Combien de minutes cela fait-il ?", 60 * h + m,
M(h + u("h") + " = " + h + " \\cdot 60 = " + 60 * h + u("min")) + ". Puis " + M(60 * h + " + " + m + " = " + (60 * h + m)) + " min.",
{ ctx: c[1], guide: [GS("Combien de minutes dans " + M(h + u("h")) + " ?", 60 * h, M(h + " \\cdot 60 = " + 60 * h) + " min."), GS("Ajoute les " + M(m) + " minutes : total ?", 60 * h + m, M(60 * h + " + " + m + " = " + (60 * h + m)) + " min.")],
traps: [TRAP(100 * h + m, "Une heure ne vaut pas 100 minutes, mais 60."), TRAP(60 * h, "Tu as oublié d'ajouter les " + m + " minutes.")] }); },
() => { const m = R.int(3, 19), s = R.int(7, 53), c = pickBy([["Un morceau de musique dure", "musique"], ["Le record de l'élève au 3000 m est de", "course"], ["La vidéo dure", "video"]]);
return Qv(c[0] + " " + M(m + u("min") + "\\ " + s + u("s")) + ". Combien de secondes cela fait-il ?", 60 * m + s,
M(m + " \\cdot 60 + " + s + " = " + (60 * m + s)) + " s.",
{ ctx: c[1], guide: [GS("Combien de secondes dans " + M(m + u("min")) + " ?", 60 * m, M(m + " \\cdot 60 = " + 60 * m) + " s."), GS("Ajoute les " + M(s) + " secondes : total ?", 60 * m + s, M(60 * m + " + " + s + " = " + (60 * m + s)) + " s.")],
traps: [TRAP(100 * m + s, "Une minute vaut 60 secondes, pas 100.")] }); },
() => { const a = 60 * R.int(1, 2) + R.int(12, 48), b = R.int(35, 55), c = pickBy([["Une recette demande " + hmT(a) + " de cuisson puis " + b + " min de repos.", "cuisine"], ["Un match dure " + hmT(a) + ", puis il y a " + b + " min de prolongations et de tirs au but.", "match"], ["Le trajet en train dure " + hmT(a) + ", puis il faut " + b + " min de bus.", "train"]]);
if ((a % 60) + b < 60) return UTEMPS[1][2]();
return Qv(c[0] + " Quelle est la durée totale, en minutes ?", a + b, hmT(a) + " = " + a + " min. Total : " + M(a + " + " + b + " = " + (a + b)) + " min, soit " + hmT(a + b) + ".",
{ ctx: c[1], guide: [GS("Écris " + hmT(a) + " en minutes.", a, M(Math.floor(a / 60) + " \\cdot 60 + " + (a % 60) + " = " + a) + " min."), GS("Ajoute les " + M(b) + " min : total ?", a + b, M(a + " + " + b + " = " + (a + b)) + " min.")],
traps: [TRAP(Math.floor(a / 60) * 100 + (a % 60) + b, "Une heure vaut 60 minutes : écris d'abord " + hmT(a) + " en minutes.")] }); },
],
2: [
() => { const k = pickBy([3, 7, 9, 11, 13, 17, 19, 21, 23, 27, 29, 33, 37, 39, 43, 47]), h = R.int(1, 4), v = r6(h + k / 20), min = Math.round(v * 60);
return Qv("Convertis " + Q(v, "h") + " en minutes.", min, M(N(v) + " \\cdot 60 = " + min) + " min, soit " + hmT(min) + ".",
{ ctx: "conv", guide: [GS("Combien de minutes dans " + M(h + u("h")) + " ?", 60 * h, M(h + " \\cdot 60 = " + 60 * h) + " min."), GS("Et dans " + Q(r6(k / 20), "h") + " ?", 3 * k, M(N(r6(k / 20)) + " \\cdot 60 = " + 3 * k) + " min."), GS("Total en minutes ?", min, M(60 * h + " + " + 3 * k + " = " + min) + " min.")],
traps: [TRAP(60 * h + Math.round(100 * (v - h)), "Attention : " + N(v).replace("{,}", ",") + " h n'est pas " + h + " h " + Math.round(100 * (v - h)) + " min. La partie décimale est une fraction d'heure : on la multiplie par 60.")] }); },
() => { const m = 3 * R.int(2, 19), h = R.int(1, 5), v = r6(h + m / 60), c = pickBy([["Le trajet dure", "trajet"], ["Une séance de natation dure", "natation"], ["Le concert a duré", "concert"]]);
return Qv(c[0] + " " + M(h + u("h") + "\\ " + m + u("min")) + ". Écris cette durée en heures (nombre décimal).", v, M(m + u("min") + " = \\frac{" + m + "}{60}" + u("h") + " = " + N(r6(m / 60)) + u("h")) + ", donc " + Q(v, "h") + ".",
{ ctx: c[1], guide: [GSd("Une minute, c'est un soixantième d'heure. Combien d'heures font " + M(m + u("min")) + " ? (divise par 60)", m / 60, M(m + " : 60 = " + N(r6(m / 60))) + " h."), GS("Ajoute les " + M(h) + " heures : durée en heures ?", v, M(h + " + " + N(r6(m / 60)) + " = " + N(v)) + " h.")],
traps: [TRAP(r6(h + m / 100), "Ce n'est pas " + h + "," + two(m) + " h : " + m + " min, c'est " + m + "/60 d'heure.")] }); },
() => { const s = 6 * R.int(1, 9), m = R.int(2, 14), v = r6(m + s / 60);
return Qv("Écris " + M(m + u("min") + "\\ " + s + u("s")) + " en minutes (nombre décimal).", v, M(s + u("s") + " = \\frac{" + s + "}{60}" + u("min") + " = " + N(r6(s / 60)) + u("min")) + ", donc " + Q(v, "min") + ".",
{ ctx: "conv-s", guide: [GSd("Combien de minutes font " + M(s + u("s")) + " ? (divise par 60)", s / 60, M(s + " : 60 = " + N(r6(s / 60))) + " min."), GS("Durée totale en minutes ?", v, M(m + " + " + N(r6(s / 60)) + " = " + N(v)) + " min.")],
traps: [TRAP(r6(m + s / 100), "Une minute vaut 60 secondes : " + s + " s, c'est " + s + "/60 de minute.")] }); },
() => { const k = pickBy([1, 2, 3, 4, 6, 7, 8, 9]), h = R.int(0, 2), v = r6(h + k / 10), min = Math.round(v * 60), c = pickBy([["Selon l'appli, Lina a couru", "appli"], ["Le GPS annonce un trajet de", "gps"], ["La batterie du téléphone tient encore", "batterie"]]);
if (min < 20) return UTEMPS[2][3]();
return Qv(c[0] + " " + Q(v, "h") + ". Combien de minutes cela fait-il ?", min, M(N(v) + " \\cdot 60 = " + min) + " min, soit " + hmT(min) + ".",
{ ctx: c[1], guide: [GS("Une heure = 60 min. Calcule " + M(N(v) + " \\cdot 60") + ".", min, M(N(v) + " \\cdot 60 = " + min) + " min.")],
traps: [TRAP(60 * h + k, "La partie décimale est une fraction d'heure : " + N(r6(k / 10)).replace("{,}", ",") + " h = " + 6 * k + " min, pas " + k + " min."), TRAP(60 * h + 10 * k, "0,1 h = 6 min (un dixième de 60), pas 10 min.")] }); },
],
3: [
() => { const h = R.int(1, 3), m = R.int(4, 58), s = R.int(4, 58), t = 3600 * h + 60 * m + s, c = pickBy([["Un concert est enregistré pendant", "concert"], ["Un marathonien termine en", "marathon"], ["Le film le plus long de la soirée dure", "film"]]);
return Qv(c[0] + " " + M(h + u("h") + "\\ " + m + u("min") + "\\ " + s + u("s")) + ". Combien de secondes cela fait-il ?", t,
M(h + " \\cdot 3600 + " + m + " \\cdot 60 + " + s + " = " + N(t)) + " s.",
{ ctx: c[1], guide: [GS("Une heure = 3600 s. Combien de secondes dans " + M(h + u("h")) + " ?", 3600 * h, M(h + " \\cdot 3600 = " + N(3600 * h)) + " s."), GS("Combien dans " + M(m + u("min")) + " ?", 60 * m, M(m + " \\cdot 60 = " + 60 * m) + " s."), GS("Total en secondes ?", t, M(N(3600 * h) + " + " + 60 * m + " + " + s + " = " + N(t)) + " s.")],
traps: [TRAP(60 * h + 60 * m + s, "Une heure vaut 3600 s (60 · 60), pas 60 s."), TRAP(3600 * h + 100 * m + s, "Une minute vaut 60 s.")] }); },
() => { const h = R.int(1, 7), m = R.int(3, 57), s = R.int(5, 55), t = 3600 * h + 60 * m + s;
return Qv("Écris " + M(N(t) + u("s")) + " en heures, minutes et secondes. Combien de <b>minutes</b> restent après les heures entières ?", m,
M(N(t) + " : 3600") + " : " + h + " h entières (" + M(N(3600 * h)) + " s). Reste " + M(N(t - 3600 * h) + " s") + " ; " + M(N(t - 3600 * h) + " : 60") + " : " + m + " min et " + s + " s. Donc " + hmsT(t) + ".",
{ ctx: "hms", guide: [GS("Combien d'heures entières dans " + M(N(t) + u("s")) + " ? (une heure = 3600 s)", h, M(h + " \\cdot 3600 = " + N(3600 * h)) + " ≤ " + M(N(t)) + " < " + M(N(3600 * (h + 1))) + "."), GS("Combien de secondes restent après ces heures ?", t - 3600 * h, M(N(t) + " - " + N(3600 * h) + " = " + N(t - 3600 * h)) + " s."), GS("Combien de minutes entières dans ce reste ?", m, M(N(t - 3600 * h) + " = " + m + " \\cdot 60 + " + s) + " : " + m + " min et " + s + " s.")],
traps: [TRAP(Math.floor(t / 60), "Ça, c'est le nombre total de minutes. Il faut d'abord retirer les heures entières.")] }); },
() => {  const m = pickBy([5, 10, 25, 35, 40, 50, 55, 20]), c = pickBy([["Un épisode de série dure", "serie", [1]], ["Le film a duré", "film", [1, 2]], ["Le trajet Genève–Berne en voiture dure", "geneve", [1, 2]], ["La randonnée a duré", "rando", [2, 3, 4]]]), h = pickBy(c[2]), v = h + m / 60;
return Qv(c[0] + " " + M(h + u("h") + "\\ " + two(m) + u("min")) + ". Écris cette durée en heures, arrondie au centième.", v,
M(m + " : 60 \\approx " + N(+(m / 60).toFixed(4))) + " h, donc environ " + Q(+v.toFixed(2), "h") + ".",
{ round: 0.01, ctx: c[1], guide: [GS("Calcule " + M(m + " : 60") + " (au centième).", m / 60, M(m + " : 60 \\approx " + N(+(m / 60).toFixed(2))) + ".", 0.01), GS("Durée en heures, au centième ?", v, M(h + " + " + N(+(m / 60).toFixed(2)) + " \\approx " + N(+v.toFixed(2))) + " h.", 0.01)],
traps: [TRAP(h + m / 100, "Ce n'est pas " + h + "," + two(m) + " h : il faut diviser " + m + " min par 60.")] }); },
() => { const s = 60 * R.int(7, 13) + R.int(1, 3) * 15, h0 = R.int(6, 9), m0 = R.int(36, 58), dep = 60 * h0 + m0, dur = R.int(140, 330), arr = dep + dur, c = pickBy([["Un train", "train"], ["Un car scolaire", "car"], ["Un vol pour Lisbonne", "avion"]]);
return Qv(c[0] + " part à " + horaire(dep) + " et arrive à " + horaire(arr) + ". Combien de minutes dure le voyage ?", dur,
"De " + horaire(dep) + " à " + (h0 + 1) + " h 00 : " + (60 - m0) + " min. De " + (h0 + 1) + " h 00 à " + horaire(arr) + " : " + hmT(arr - 60 * (h0 + 1)) + ". Total : " + hmT(dur) + " = " + dur + " min.",
{ ctx: c[1], guide: [GS("Combien de minutes de " + horaire(dep) + " à " + (h0 + 1) + " h 00 ?", 60 - m0, M("60 - " + m0 + " = " + (60 - m0)) + " min."), GS("Combien de minutes de " + (h0 + 1) + " h 00 à " + horaire(arr) + " ?", arr - 60 * (h0 + 1), hmT(arr - 60 * (h0 + 1)) + " = " + (arr - 60 * (h0 + 1)) + " min."), GS("Durée totale en minutes ?", dur, M((60 - m0) + " + " + (arr - 60 * (h0 + 1)) + " = " + dur) + " min.")],
traps: [TRAP((Math.floor(arr / 60) - h0) * 100 + (arr % 60) - m0, "On ne soustrait pas les horaires comme des nombres décimaux : une heure vaut 60 min. Complète d'abord jusqu'à l'heure pleine.")] }); },
],
};


const UCOMP = {
1: [
() => { const c = pickBy([["Un guépard court à", 30, "guepard"], ["Un tram roule à", 15, "tram"], ["Une skieuse descend à", 25, "ski"], ["Un TGV roule à", 80, "tgv"], ["Une cycliste roule à", 7.5, "velo"], ["Un cheval galope à", 12.5, "cheval"]]), ms = c[1], kmh = r6(ms * 3.6);
return Qv(c[0] + " " + Q(kmh, "km/h") + ". Quelle est sa vitesse en m/s ?", ms,
"En une heure : " + Q(kmh * 1000, "m") + ". En une seconde, 3600 fois moins : " + M(N(kmh * 1000) + " : 3600 = " + N(ms)) + " m/s. (Raccourci : " + M(N(kmh) + " : 3{,}6") + ".)",
{ ctx: c[2], guide: [GS("Combien de mètres parcourt-il en une heure ?", kmh * 1000, Q(kmh, "km") + " = " + Q(kmh * 1000, "m") + "."), GS("Une heure = 3600 s. Combien de mètres en une seconde ?", ms, M(N(kmh * 1000) + " : 3600 = " + N(ms)) + " m/s.")],
traps: [TRAP(r6(kmh * 3.6), "Une vitesse en m/s est plus petite qu'en km/h : on divise par 3,6, on ne multiplie pas."), TRAP(r6(kmh * 1000 / 60), "Ça, ce sont des mètres par minute. Une heure vaut 3600 secondes.")] }); },
() => { const c = pickBy([["Un sprinteur court à", 10, "sprint"], ["Une hirondelle vole à", 15, "oiseau"], ["Le vent souffle à", 18, "vent"], ["Un nageur olympique nage à", 2, "nage"], ["Un drone vole à", 14, "drone"], ["Une trottinette roule à", 6, "trott"]]), ms = c[1], kmh = r6(ms * 3.6);
return Qv(c[0] + " " + Q(ms, "m/s") + ". Quelle est sa vitesse en km/h ?", kmh,
"En une heure (3600 s) : " + M(ms + " \\cdot 3600 = " + N(ms * 3600)) + " m = " + Q(kmh, "km") + ". Donc " + Q(kmh, "km/h") + ".",
{ ctx: c[2], guide: [GS("Une heure = 3600 s. Combien de mètres en une heure ?", ms * 3600, M(ms + " \\cdot 3600 = " + N(ms * 3600)) + " m."), GS("Écris cette distance en km : c'est la vitesse en km/h.", kmh, M(N(ms * 3600) + " : 1000 = " + N(kmh)) + " km/h.")],
traps: [TRAP(r6(ms / 3.6), "Une vitesse en km/h est plus grande qu'en m/s : on multiplie par 3,6."), TRAP(ms * 60 / 1000, "Une heure vaut 3600 secondes, pas 60.")] }); },
() => { const c = pickBy([["Un nageur avance à", 75, "nage"], ["Une marcheuse avance à", 90, "marche"], ["Un escalator monte à", 30, "escalator"], ["Un coureur de fond court à", 250, "course"]]), mm = c[1], kmh = r6(mm * 60 / 1000);
return Qv(c[0] + " " + Q(mm, "m/min") + ". Quelle est sa vitesse en km/h ?", kmh,
"En une heure (60 min) : " + M(mm + " \\cdot 60 = " + N(mm * 60)) + " m, soit " + Q(kmh, "km") + ". Donc " + Q(kmh, "km/h") + ".",
{ ctx: c[2], guide: [GS("Combien de mètres en une heure (60 min) ?", mm * 60, M(mm + " \\cdot 60 = " + N(mm * 60)) + " m."), GS("En km, c'est la vitesse en km/h :", kmh, M(N(mm * 60) + " : 1000 = " + N(kmh)) + " km/h.")],
traps: [TRAP(r6(mm * 3.6), "3,6 sert pour les m/s. Ici ce sont des mètres par minute : une heure = 60 min."), TRAP(mm * 60, "C'est en mètres par heure : il faut encore passer en km.")] }); },
],
2: [
() => { const c = pickBy([["une fourmi", 3.2, "fourmi"], ["une coccinelle", 5, "coccinelle"], ["une tortue", 7.5, "tortue"], ["un paresseux", 4.5, "paresseux"]]), cms = c[1], kmh = cms * 3600 / 100000;
return Qv("On observe " + c[0] + " qui avance à " + Q(cms, "cm/s") + ". Quelle est sa vitesse en km/h (au centième) ?", kmh,
"En une heure : " + M(N(cms) + " \\cdot 3600 = " + N(cms * 3600)) + " cm. " + M("1\\ \\text{km} = 100\\text{'}000" + u("cm")) + ", donc " + M(N(cms * 3600) + " : 100\\text{'}000 \\approx " + N(+kmh.toFixed(2))) + " km/h.",
{ round: 0.01, ctx: c[2], guide: [GS("Combien de centimètres en une heure (3600 s) ?", cms * 3600, M(N(cms) + " \\cdot 3600 = " + N(cms * 3600)) + " cm."), GS("Un kilomètre = 100'000 cm. Vitesse en km/h (au centième) ?", kmh, M(N(cms * 3600) + " : 100\\text{'}000 \\approx " + N(+kmh.toFixed(2))) + " km/h.", 0.01)],
traps: [TRAP(cms * 3.6, "3,6 transforme des m/s en km/h. Ici ce sont des cm/s : passe d'abord en m/s."), TRAP(cms * 3600 / 1000, "1 km = 100'000 cm (et non 1000 cm).")] }); },
() => { const c = pickBy([["L'aluminium", 2.7, "alu"], ["Le fer", 7.9, "fer"], ["Le cuivre", 8.9, "cuivre"], ["L'argent", 10.5, "argent"], ["Le plomb", 11.3, "plomb"], ["L'or", 19.3, "or"], ["Le verre", 2.5, "verre"]]), g = c[1];
return Qv(c[0] + " a une masse volumique de " + Q(g, "g/cm^3") + ". Exprime-la en " + M("\\text{kg/m}^3") + ".", r6(g * 1000),
"Un mètre cube contient " + M("1\\text{'}000\\text{'}000" + u("cm^3")) + " : il pèse " + M(N(g) + " \\cdot 1\\text{'}000\\text{'}000 = " + N(g * 1e6)) + " g = " + Q(g * 1000, "kg") + ". Donc " + Q(g * 1000, "kg/m^3") + ".",
{ ctx: c[2], guide: [GS("Combien de " + M("\\text{cm}^3") + " dans " + M("1" + u("m^3")) + " ? (100 cm de côté)", 1e6, M("100 \\cdot 100 \\cdot 100 = 1\\text{'}000\\text{'}000") + "."), GS("Masse de " + M("1" + u("m^3")) + " en grammes ?", g * 1e6, M(N(g) + " \\cdot 1\\text{'}000\\text{'}000 = " + N(g * 1e6)) + " g."), GSd("En kg : c'est la masse volumique en " + M("\\text{kg/m}^3") + ".", g * 1000, M(N(g * 1e6) + " : 1000 = " + N(g * 1000)) + " kg.")],
traps: [TRAP(r6(g * 1e6), "Ça, ce sont des grammes par m³ : il faut encore passer en kg."), TRAP(r6(g / 1000), "Un m³ est bien plus grand qu'un cm³ : le nombre doit augmenter.")] }); },
() => { const c = pickBy([["Un robinet", 12, "robinet"], ["Une pompe d'arrosage", 25, "pompe"], ["Une fontaine", 40, "fontaine"], ["Une lance d'incendie", 350, "pompier"]]), q = c[1], m3h = r6(q * 60 / 1000);
return Qv(c[0] + " a un débit de " + Q(q, "L/min") + ". Exprime ce débit en " + M("\\text{m}^3\\text{/h}") + ".", m3h,
"En une heure : " + M(q + " \\cdot 60 = " + N(q * 60)) + " L. " + M("1" + u("m^3") + " = 1000" + u("L")) + ", donc " + M(N(q * 60) + " : 1000 = " + N(m3h)) + " m³/h.",
{ ctx: c[2], guide: [GS("Combien de litres en une heure ?", q * 60, M(q + " \\cdot 60 = " + N(q * 60)) + " L."), GS("Un mètre cube = 1000 L. Débit en m³/h ?", m3h, M(N(q * 60) + " : 1000 = " + N(m3h)) + " m³/h.")],
traps: [TRAP(q * 60, "C'est en litres par heure : il faut encore passer en m³."), TRAP(r6(q / 1000 / 60), "En une heure il coule 60 fois plus qu'en une minute : on multiplie par 60.")] }); },
() => { const c = pickBy([["L'eau de mer", 1025, "mer"], ["Le béton", 2400, "beton"], ["La glace", 920, "glace"], ["Le granit", 2700, "granit"], ["Le bois de chêne", 750, "chene"]]), k = c[1];
return Qv(c[0] + " a une masse volumique de " + Q(k, "kg/m^3") + ". Exprime-la en " + M("\\text{g/cm}^3") + ".", r6(k / 1000),
M("1" + u("m^3")) + " pèse " + Q(k * 1000, "g") + " et contient " + M("1\\text{'}000\\text{'}000" + u("cm^3")) + ". Un cm³ pèse donc " + M(N(k * 1000) + " : 1\\text{'}000\\text{'}000 = " + N(k / 1000)) + " g.",
{ ctx: c[2], guide: [GS("Masse de " + M("1" + u("m^3")) + " en grammes ?", k * 1000, Q(k, "kg") + " = " + Q(k * 1000, "g") + "."), GSd("Un m³ = 1'000'000 cm³. Masse d'un cm³ (en g) ?", k / 1000, M(N(k * 1000) + " : 1\\text{'}000\\text{'}000 = " + N(k / 1000)) + " g.")],
traps: [TRAP(k * 1000, "Un cm³ est bien plus petit qu'un m³ : le nombre doit diminuer."), TRAP(r6(k / 1e6), "Passe aussi les kg en g (× 1000).")] }); },
],
3: [
() => { const a = pickBy([[14, 56, "Un chamois", "un lièvre", "montagne"], [25, 85, "Un faucon en piqué", "un pigeon", "oiseaux"], [11, 36, "Un cycliste", "un scooter", "route"], [9, 30, "Une coureuse", "un trottinettiste", "parc"]]), ms = a[0], kmh = a[1], d = r6(Math.abs(ms * 3.6 - kmh));
if (d === 0) return UCOMP[3][0]();
const fast = ms * 3.6 > kmh ? a[2] : a[3];
return Qv(a[2] + " va à " + Q(ms, "m/s") + " et " + a[3] + " à " + Q(kmh, "km/h") + ". Quelle est la différence entre leurs vitesses, en km/h ?", d,
M(ms + u("m/s") + " = " + ms + " \\cdot 3{,}6 = " + N(ms * 3.6) + u("km/h")) + ". Différence : " + M(N(Math.max(ms * 3.6, kmh)) + " - " + N(Math.min(ms * 3.6, kmh)) + " = " + N(d)) + " km/h (le plus rapide : " + fast.toLowerCase() + ").",
{ ctx: a[4], guide: [GSd("Pour comparer, il faut la même unité. Convertis " + Q(ms, "m/s") + " en km/h.", ms * 3.6, M(ms + " \\cdot 3{,}6 = " + N(ms * 3.6)) + " km/h."), GS("Différence des vitesses en km/h ?", d, M(N(Math.max(ms * 3.6, kmh)) + " - " + N(Math.min(ms * 3.6, kmh)) + " = " + N(d)) + " km/h.")],
traps: [TRAP(Math.abs(kmh - ms), "On ne compare pas des m/s et des km/h directement : convertis d'abord."), TRAP(r6(Math.abs(ms / 3.6 - kmh)), "Des m/s vers des km/h, on multiplie par 3,6.")] }); },
() => { const c = pickBy([[1.2, "Une pompe vide une cave à raison de", "cave"], [0.9, "Un arroseur automatique débite", "jardin"], [4.8, "Une station de lavage consomme", "lavage"], [2.4, "Une petite cascade débite", "cascade"]]), q = c[0], lmin = r6(q * 1000 / 60);
return Qv(c[1] + " " + Q(q, "m^3/h") + ". Exprime ce débit en L/min.", lmin,
Q(q, "m^3") + " = " + Q(q * 1000, "L") + " en une heure. En une minute : " + M(N(q * 1000) + " : 60 = " + N(lmin)) + " L/min.",
{ ctx: c[2], guide: [GS("Combien de litres en une heure ?", q * 1000, M(N(q) + " \\cdot 1000 = " + N(q * 1000)) + " L."), GS("Une heure = 60 min. Litres par minute ?", lmin, M(N(q * 1000) + " : 60 = " + N(lmin)) + " L/min.")],
traps: [TRAP(q * 1000, "C'est le débit en L/h : divise encore par 60."), TRAP(r6(q * 1000 / 3600), "On veut des litres par minute (et non par seconde) : une heure = 60 min.")] }); },
() => { const c = pickBy([[20400, "Le son parcourt environ", "dans l'air", "son-air"], [88800, "Le son parcourt environ", "dans l'eau", "son-eau"], [1800, "Une balle de tennis de table parcourt", "lors d'un smash", "pingpong"], [840, "Un colibri parcourt", "en vol", "colibri"]]), mm = c[0], ms = r6(mm / 60);
return Qv(c[1] + " " + Q(mm, "m") + " par minute " + c[2] + ". Quelle est sa vitesse en m/s ?", ms,
"Une minute = 60 s : " + M(N(mm) + " : 60 = " + N(ms)) + " m/s.",
{ ctx: c[3], guide: [GS("En une seconde, on parcourt 60 fois moins qu'en une minute. Vitesse en m/s ?", ms, M(N(mm) + " : 60 = " + N(ms)) + " m/s.")],
traps: [TRAP(r6(mm / 3.6), "3,6 sert à passer des km/h aux m/s. Ici, ce sont des mètres par minute."), TRAP(r6(mm / 3600), "Une minute vaut 60 s, pas 3600 s.")] }); },
],
};


const VIT = {
1: [
() => { const c = pickBy([["Un faucon pèlerin en chasse parcourt", "m", "s", 50, 3, "faucon", "m/s"], ["Une cycliste parcourt", "km", "h", 18, 3, "velo", "km/h"], ["Un TGV parcourt", "km", "h", 280, 2, "tgv", "km/h"], ["Une coureuse parcourt", "m", "s", 6, 45, "course", "m/s"], ["Un bateau parcourt", "km", "h", 24, 4, "bateau", "km/h"]]);
const v = c[3] + R.int(-2, 2) * (c[3] >= 50 ? 5 : 1), t = c[4] + R.int(0, 2), d = v * t;
return Qv(c[0] + " " + Q(d, c[1]) + " en " + Q(t, c[2]) + ". Quelle est sa vitesse moyenne (en " + c[6] + ") ?", v,
M("v = \\frac{d}{t} = \\frac{" + N(d) + "}{" + t + "} = " + N(v)) + " " + c[6] + ".",
{ ctx: c[5],
guide: [GS("La vitesse est la distance parcourue en une unité de temps : " + M("v = \\frac{d}{t}") + ". Calcule " + M(N(d) + " : " + t) + ".", v, M(N(d) + " : " + t + " = " + N(v)) + " " + c[6] + ".")],
traps: [TRAP(d * t, "On ne multiplie pas : la vitesse, c'est la distance divisée par la durée."), TRAP(r6(t / d), "C'est l'inverse : distance divisée par durée.")] }); },
() => { const c = pickBy([["Pendant un orage, on entend le tonnerre", "s", "après avoir vu l'éclair. Le son va à 340 m/s. À quelle distance (en m) la foudre est-elle tombée ?", 340, [3, 4, 5, 6, 7, 9], "m", "orage"], ["Un train roule à 120 km/h pendant", "h", ". Quelle distance parcourt-il (en km) ?", 120, [1.5, 2.5, 3.5, 0.75], "km", "train"], ["Une hirondelle vole à 15 m/s pendant", "s", ". Quelle distance parcourt-elle (en m) ?", 15, [12, 25, 40, 75], "m", "oiseau"]]);
const t = pickBy(c[4]), v = c[3], d = r6(v * t);
return Qv(c[0] + " " + Q(t, c[1]) + (/^[.,]/.test(c[2]) ? "" : " ") + c[2] , d, M("d = v \\cdot t = " + v + " \\cdot " + N(t) + " = " + N(d)) + " " + c[5] + ".",
{ ctx: c[6], guide: [GS("En une " + (c[1] === "h" ? "heure" : "seconde") + ", on parcourt " + v + " " + c[5] + ". Et en " + Q(t, c[1]) + " ? (" + M("d = v \\cdot t") + ")", d, M(v + " \\cdot " + N(t) + " = " + N(d)) + " " + c[5] + ".")],
traps: [TRAP(r6(v / t), "La distance augmente avec la durée : on multiplie la vitesse par la durée.")] }); },
() => { const c = pickBy([[80, [260, 340, 180, 300], "Une voiture roule à 80 km/h. Combien d'heures lui faut-il pour parcourir", "voiture"], [12, [30, 54, 42], "Un randonneur à vélo roule à 12 km/h. Combien d'heures lui faut-il pour parcourir", "rando"], [900, [3150, 2250, 4950], "Un avion de ligne vole à 900 km/h. Combien d'heures dure un vol de", "avion"]]);
const v = c[0], d = pickBy(c[1]), t = r6(d / v);
return Qv(c[2] + " " + Q(d, "km") + " ?", t, M("t = \\frac{d}{v} = \\frac{" + N(d) + "}{" + v + "} = " + N(t)) + " h" + (Number.isInteger(t) ? "" : ", soit " + hmT(Math.round(t * 60))) + ".",
{ ctx: c[3], guide: [GS("Chaque heure, on parcourt " + v + " km. Combien de fois " + v + " km dans " + N(d) + " km ? (" + M("t = \\frac{d}{v}") + ")", t, M(N(d) + " : " + v + " = " + N(t)) + " h.")],
traps: [TRAP(d * v, "On ne multiplie pas : la durée, c'est la distance divisée par la vitesse."), TRAP(r6(v / d), "C'est l'inverse : distance divisée par vitesse.")] }); },
],
2: [
() => { const c = pickBy([[24, 105, "Une cycliste parcourt", "velo"], [16, 75, "Une équipe d'aviron parcourt", "aviron"], [64, 45, "Un car parcourt", "car"], [48, 135, "Un train régional parcourt", "train"]]);
const v = c[0], min = c[1], d = r6(v * min / 60);
return Qv(c[2] + " " + Q(d, "km") + " en " + hmT(min) + ". Quelle est sa vitesse moyenne en km/h ?", v,
hmT(min) + " = " + Q(r6(min / 60), "h") + ". " + M("v = \\frac{" + N(d) + "}{" + N(r6(min / 60)) + "} = " + v) + " km/h.",
{ ctx: c[3], guide: [GSd("Écris " + hmT(min) + " en heures (nombre décimal).", min / 60, M((min % 60) + " : 60 = " + N(r6((min % 60) / 60))) + ", donc " + Q(r6(min / 60), "h") + "."), GS("Vitesse en km/h ?", v, M(N(d) + " : " + N(r6(min / 60)) + " = " + v) + " km/h.")],
traps: [TRAP(r6(d / (Math.floor(min / 60) + (min % 60) / 100)), "Attention : " + hmT(min) + " n'est pas " + Math.floor(min / 60) + "," + two(min % 60) + " h. Divise les minutes par 60.")] }); },
() => { const v = pickBy([72, 90, 84, 96, 66]), min = pickBy([25, 35, 40, 50, 55]), d = r6(v * min / 60), c = pickBy([["Une voiture roule à", "voiture"], ["Un train roule à", "train"], ["Un bus express roule à", "bus"]]);
return Qv(c[0] + " " + Q(v, "km/h") + ". Combien de minutes lui faut-il pour parcourir " + Q(d, "km") + " ?", min,
M("t = \\frac{" + N(d) + "}{" + v + "} = " + N(r6(d / v))) + " h, soit " + M(N(r6(d / v)) + " \\cdot 60 = " + min) + " min. (Ou : " + v + " km/h = " + N(r6(v / 60)).replace("{,}", ",") + " km par minute.)",
{ ctx: c[1], guide: [GSd("Combien de km parcourt-on en une minute ? (" + M(v + " : 60") + ")", v / 60, M(v + " : 60 = " + N(r6(v / 60))) + " km par minute."), GS("Combien de minutes pour " + Q(d, "km") + " ?", min, M(N(d) + " : " + N(r6(v / 60)) + " = " + min) + " min.")],
traps: [TRAP(r6(d / v), "Ça, c'est la durée en heures. La question demande des minutes."), TRAP(r6(d / v * 100), "Une heure vaut 60 minutes, pas 100.")] }); },
() => { const v = pickBy([85, 75, 95, 65]), min = pickBy([144, 108, 132, 156]), d = r6(v * min / 60), c = pickBy([["Un camion roule à", "camion"], ["Un bateau à moteur file à", "bateau"], ["Un car de touristes roule à", "car"]]);
return Qv(c[0] + " " + Q(v, "km/h") + " pendant " + hmT(min) + ". Quelle distance parcourt-il (en km) ?", d,
hmT(min) + " = " + Q(r6(min / 60), "h") + ". " + M("d = " + v + " \\cdot " + N(r6(min / 60)) + " = " + N(d)) + " km.",
{ ctx: c[1], guide: [GSd("Écris " + hmT(min) + " en heures (nombre décimal).", min / 60, M((min % 60) + " : 60 = " + N(r6((min % 60) / 60))) + ", donc " + Q(r6(min / 60), "h") + "."), GS("Distance : " + M("d = v \\cdot t") + " ?", d, M(v + " \\cdot " + N(r6(min / 60)) + " = " + N(d)) + " km.")],
traps: [TRAP(r6(v * (Math.floor(min / 60) + (min % 60) / 100)), "Attention : " + hmT(min) + " n'est pas " + Math.floor(min / 60) + "," + two(min % 60) + " h.")] }); },
() => { const c = pickBy([[1.5, "Un escargot avance à", "mm/s", "escargot"], [3, "Une chenille avance à", "mm/s", "chenille"] , [5, "Un glacier de montagne avance de", "cm/jour", "glacier"]]);
if (c[2] === "cm/jour") { const j = pickBy([30, 365, 120]), d = r6(c[0] * j / 100); return Qv(c[1] + " " + Q(c[0], "cm") + " par jour. De combien de mètres avance-t-il en " + j + " jours ?", d, M(c[0] + " \\cdot " + j + " = " + c[0] * j) + " cm = " + Q(d, "m") + ".", { ctx: c[3], guide: [GS("Combien de cm en " + j + " jours ?", c[0] * j, M(c[0] + " \\cdot " + j + " = " + c[0] * j) + " cm."), GS("En mètres ?", d, M(c[0] * j + " : 100 = " + N(d)) + " m.")], traps: [TRAP(c[0] * j, "C'est en centimètres : 1 m = 100 cm.")] }); }
const d = r6(c[0] * 3600 / 1000);
return Qv(c[1] + " " + Q(c[0], c[2]) + ". Quelle distance parcourt-il en une heure (en m) ?", d, "Une heure = 3600 s : " + M(N(c[0]) + " \\cdot 3600 = " + N(c[0] * 3600)) + " mm = " + Q(d, "m") + ".",
{ ctx: c[3], guide: [GS("Combien de mm en une heure (3600 s) ?", c[0] * 3600, M(N(c[0]) + " \\cdot 3600 = " + N(c[0] * 3600)) + " mm."), GS("En mètres (1 m = 1000 mm) ?", d, M(N(c[0] * 3600) + " : 1000 = " + N(d)) + " m.")], traps: [TRAP(c[0] * 60 / 1000, "Une heure vaut 3600 secondes, pas 60."), TRAP(c[0] * 3600, "C'est en millimètres : 1 m = 1000 mm.")] }); },
],
3: [
() => { const [v1, v2, dd] = pickBy([[40, 60, 120], [60, 120, 120], [30, 60, 60], [60, 90, 180], [40, 120, 120], [60, 40, 240], [90, 60, 180], [80, 120, 240]]), tt = dd / v1 + dd / v2, vm = (2 * dd) / tt, c = pickBy([["Une voiture fait un aller", "voiture"], ["Un motard fait un aller", "moto"], ["Une cycliste fait un aller", "velo"]]);
const V1 = c[1] === "velo" ? v1 / 4 : v1, V2 = c[1] === "velo" ? v2 / 4 : v2, D = c[1] === "velo" ? dd / 4 : dd;
return Qv(c[0] + " de " + Q(D, "km") + " à " + Q(V1, "km/h") + " et le retour à " + Q(V2, "km/h") + ". Quelle est sa vitesse moyenne sur l'aller-retour (en km/h) ?", (2 * D) / (D / V1 + D / V2),
"Durées : " + M(N(D) + " : " + N(V1) + " = " + N(r6(D / V1))) + " h et " + M(N(D) + " : " + N(V2) + " = " + N(r6(D / V2))) + " h. Total " + M(N(r6(D / V1 + D / V2))) + " h pour " + M(N(2 * D)) + " km : " + M("v = " + N(r6(vm * D / dd))) + " km/h (et non la moyenne des deux vitesses).",
{ ctx: c[1],
guide: [GSd("Durée de l'aller (en h) ?", D / V1, M(N(D) + " : " + N(V1) + " = " + N(r6(D / V1))) + " h."), GSd("Durée du retour (en h) ?", D / V2, M(N(D) + " : " + N(V2) + " = " + N(r6(D / V2))) + " h."), GS("Vitesse moyenne = distance totale ÷ durée totale. Combien ?", (2 * D) / (D / V1 + D / V2), M(N(2 * D) + " : " + N(r6(D / V1 + D / V2)) + " = " + N(r6(vm * D / dd))) + " km/h.")],
traps: [TRAP((V1 + V2) / 2, "On ne fait jamais la moyenne des vitesses : on roule plus longtemps à la vitesse la plus lente. Divise la distance totale par la durée totale.")] }); },
() => { const [m1, v1, m2, v2] = pickBy([[30, 60, 90, 100], [20, 90, 40, 60], [45, 80, 15, 120], [40, 45, 80, 90], [30, 50, 90, 110]]), d1 = v1 * m1 / 60, d2 = v2 * m2 / 60, vm = (d1 + d2) / ((m1 + m2) / 60), c = pickBy([["Un car roule", "car"], ["Une voiture roule", "voiture"], ["Un train régional roule", "train"]]);
if (vm === (v1 + v2) / 2) return VIT[3][1]();
return Qv(c[0] + " " + m1 + " min à " + Q(v1, "km/h") + ", puis " + (m2 >= 60 ? hmT(m2) : m2 + " min") + " à " + Q(v2, "km/h") + ". Quelle est sa vitesse moyenne sur tout le trajet (en km/h) ?", vm,
"Distances : " + M(v1 + " \\cdot " + N(r6(m1 / 60)) + " = " + N(d1)) + " km et " + M(v2 + " \\cdot " + N(r6(m2 / 60)) + " = " + N(d2)) + " km. Total " + M(N(d1 + d2)) + " km en " + M(N(r6((m1 + m2) / 60))) + " h : " + M("v = " + N(r6(vm))) + " km/h.",
{ ctx: c[1], guide: [GS("Distance de la première partie (km) ?", d1, M(v1 + " \\cdot " + N(r6(m1 / 60)) + " = " + N(d1)) + " km."), GS("Distance de la deuxième partie (km) ?", d2, M(v2 + " \\cdot " + N(r6(m2 / 60)) + " = " + N(d2)) + " km."), GS("Distance totale : durée totale (en h). Vitesse moyenne ?", vm, M(N(d1 + d2) + " : " + N(r6((m1 + m2) / 60)) + " = " + N(r6(vm))) + " km/h.")],
traps: [TRAP((v1 + v2) / 2, "On ne fait pas la moyenne des deux vitesses : les deux parties ne durent pas aussi longtemps.")] }); },
() => { const c = pickBy([[100, 9.58, "Usain Bolt détient le record du 100 m", "bolt"], [400, 43.03, "Wayde van Niekerk détient le record du 400 m", "400m"], [200, 21.34, "Florence Griffith-Joyner détient le record du 200 m", "flojo"], [1500, 206, "Hicham El Guerrouj détient le record du 1500 m", "1500m"]]), d = c[0], t = c[1], kmh = d / t * 3.6;
return Qv(c[2] + " en " + (t > 60 ? Math.floor(t / 60) + " min " + two(t % 60) + " s" : Q(t, "s")) + ". Quelle a été sa vitesse moyenne en km/h (au dixième) ?", kmh,
M("v = \\frac{" + N(d) + "}{" + N(t) + "} \\approx " + N(+(d / t).toFixed(3))) + " m/s, puis " + M("\\cdot 3{,}6") + " : environ " + Q(+kmh.toFixed(1), "km/h") + ".",
{ round: 0.1, ctx: c[3], guide: [...(t > 60 ? [GS("Durée en secondes ?", t, Math.floor(t / 60) + " min " + (t % 60) + " s = " + M(N(t)) + " s.")] : []), GS("Vitesse en m/s (au millième) ?", d / t, M(N(d) + " : " + N(t) + " \\approx " + N(+(d / t).toFixed(3))) + " m/s.", 0.001), GS("En km/h (au dixième) ?", kmh, M(N(+(d / t).toFixed(3)) + " \\cdot 3{,}6 \\approx " + N(+kmh.toFixed(1))) + " km/h.", 0.1)],
traps: [TRAP(d / t, "Ça, c'est la vitesse en m/s. On la demande en km/h (× 3,6)."), TRAP(d / t / 3.6, "Des m/s vers les km/h, on multiplie par 3,6.")] }); },
() => { const t = pickBy([4, 6, 7, 9, 12]), v = 340, d = v * t, c = pickBy([["Pendant un orage, Noé compte", "orage"], ["En montagne, une randonneuse compte", "montagne"]]);
return Qv(c[0] + " " + t + " secondes entre l'éclair et le tonnerre. Le son va à " + Q(v, "m/s") + " et la lumière arrive presque instantanément. À quelle distance (en km) la foudre est-elle tombée ?", d / 1000,
M("d = 340 \\cdot " + t + " = " + N(d)) + " m = " + Q(d / 1000, "km") + ". (Raccourci : environ 3 secondes par kilomètre.)",
{ ctx: c[1], guide: [GS("Distance parcourue par le son, en mètres ?", d, M("340 \\cdot " + t + " = " + N(d)) + " m."), GS("En km ?", d / 1000, M(N(d) + " : 1000 = " + N(d / 1000)) + " km.")],
traps: [TRAP(d, "C'est la distance en mètres : la question demande des km."), TRAP(r6(t / 3), "Le raccourci « 3 s par km » donne une estimation ; ici on calcule avec 340 m/s.")] }); },
],
};


const MET = [["d'aluminium", 2.7, "alu"], ["de fer", 7.9, "fer"], ["de cuivre", 8.9, "cuivre"], ["d'argent", 10.5, "argent"], ["de plomb", 11.3, "plomb"], ["d'or", 19.3, "or"], ["de verre", 2.5, "verre"]];
const GQ = {
1: [
() => { const m = pickBy(MET), V = R.int(12, 80), mass = r6(m[1] * V);
return Qv("Un cube " + m[0] + " a un volume de " + Q(V, "cm^3") + " et une masse de " + Q(mass, "g") + ". Calcule sa masse volumique (en " + M("\\text{g/cm}^3") + ").", m[1],
M("\\rho = \\frac{m}{V} = \\frac{" + N(mass) + "}{" + V + "} = " + N(m[1])) + " g/cm³ : chaque cm³ pèse " + N(m[1]).replace("{,}", ",") + " g.",
{ ctx: m[2], guide: [GS("La masse volumique est la masse d'un cm³ : " + M("\\rho = \\frac{m}{V}") + ". Calcule " + M(N(mass) + " : " + V) + ".", m[1], M(N(mass) + " : " + V + " = " + N(m[1])) + " g/cm³.")],
traps: [TRAP(r6(V / mass), "C'est l'inverse : masse divisée par volume."), TRAP(r6(mass * V), "On divise la masse par le volume.")] }); },
() => { const c = pickBy([["L'huile d'olive", 0.92, "L", "kg", "Quelle est la masse de", "huile"], ["Le lait", 1.03, "L", "kg", "Quelle est la masse de", "lait"], ["L'essence", 0.75, "L", "kg", "Quelle est la masse de", "essence"], ["Le miel", 1.4, "L", "kg", "Quelle est la masse de", "miel"]]), V = pickBy([5, 12, 20, 25, 8]), mass = r6(c[1] * V);
return Qv(c[0] + " a une masse volumique de " + M(N(c[1]) + u("kg/L")) + ". " + c[4] + " " + Q(V, "L") + " (en kg) ?", mass, M("m = \\rho \\cdot V = " + N(c[1]) + " \\cdot " + V + " = " + N(mass)) + " kg.",
{ ctx: c[5], guide: [GS("Un litre pèse " + N(c[1]).replace("{,}", ",") + " kg. Et " + V + " litres ? (" + M("m = \\rho \\cdot V") + ")", mass, M(N(c[1]) + " \\cdot " + V + " = " + N(mass)) + " kg.")],
traps: [TRAP(r6(V / c[1]), "On cherche une masse : masse = masse volumique × volume.")] }); },
() => { const m = pickBy(MET), V = R.int(6, 60), mass = r6(m[1] * V), obj = pickBy(["Une statuette", "Un presse-papier", "Une médaille", "Une pièce de collection"]);
return Qv(obj + " " + m[0] + " (" + M(N(m[1]) + u("g/cm^3")) + ") a une masse de " + Q(mass, "g") + ". Quel est son volume (en " + M("\\text{cm}^3") + ") ?", V, M("V = \\frac{m}{\\rho} = \\frac{" + N(mass) + "}{" + N(m[1]) + "} = " + V) + " cm³.",
{ ctx: m[2] + "-obj", guide: [GS("Chaque cm³ pèse " + N(m[1]).replace("{,}", ",") + " g. Combien de cm³ pour " + N(mass).replace("{,}", ",").replace("\\text{'}", "'") + " g ? (" + M("V = \\frac{m}{\\rho}") + ")", V, M(N(mass) + " : " + N(m[1]) + " = " + V) + " cm³.")],
traps: [TRAP(r6(mass * m[1]), "On cherche un volume : volume = masse ÷ masse volumique."), TRAP(r6(m[1] / mass), "C'est l'inverse : masse divisée par masse volumique.")] }); },
],
2: [
() => { const L = R.int(7, 12), l = R.int(5, 8), h = pickBy([2.5, 3, 3.5, 4]), V = r6(L * l * h), mass = r6(1.2 * V), c = pickBy([["une salle de classe", "classe"], ["une chambre", "chambre"], ["un local de musique", "musique"]]);
return Qv("À 20 °C, l'air a une masse volumique de " + M("1{,}2" + u("kg/m^3")) + ". Quelle est la masse de l'air contenu dans " + c[0] + " de " + Q(L, "m") + " sur " + Q(l, "m") + " et " + Q(h, "m") + " de haut (en kg) ?", mass,
M("V = " + L + " \\cdot " + l + " \\cdot " + N(h) + " = " + N(V)) + " m³ ; " + M("m = 1{,}2 \\cdot " + N(V) + " = " + N(mass)) + " kg. Plus qu'on ne le pense !",
{ ctx: c[1], fig: FIG.box(L + " m", l + " m", N(h).replace("{,}", ",") + " m"), guide: [GS("Volume de la pièce (en m³) ?", V, M(L + " \\cdot " + l + " \\cdot " + N(h) + " = " + N(V)) + " m³."), GS("Masse de l'air : " + M("m = \\rho \\cdot V") + " ?", mass, M("1{,}2 \\cdot " + N(V) + " = " + N(mass)) + " kg.")],
traps: [TRAP(r6(V / 1.2), "On cherche une masse : masse = masse volumique × volume."), TRAP(r6(1.2 * (L + l + h)), "Le volume d'un pavé est le produit des trois dimensions.")] }); },
() => { const m = pickBy(MET), V = R.int(2, 9), mass = r6(m[1] * V), obj = pickBy(["Une bague", "Un pendentif", "Une pièce", "Un bouton"]);
return Qv(obj + " " + m[0] + " a une masse de " + Q(mass, "g") + ". La masse volumique de ce métal est " + Q(m[1] * 1000, "kg/m^3") + ". Quel est son volume (en " + M("\\text{cm}^3") + ") ?", V,
Q(m[1] * 1000, "kg/m^3") + " = " + M(N(m[1]) + u("g/cm^3")) + ". " + M("V = \\frac{" + N(mass) + "}{" + N(m[1]) + "} = " + V) + " cm³.",
{ ctx: m[2] + "-bijou", guide: [GS("Convertis la masse volumique en " + M("\\text{g/cm}^3") + " (divise par 1000).", m[1], M(N(m[1] * 1000) + u("kg/m^3") + " = " + N(m[1]) + u("g/cm^3")) + "."), GS("Volume : " + M("V = \\frac{m}{\\rho}") + " ?", V, M(N(mass) + " : " + N(m[1]) + " = " + V) + " cm³.")],
traps: [TRAP(r6(mass / (m[1] * 1000)), "Les unités ne vont pas ensemble : convertis d'abord la masse volumique en g/cm³."), TRAP(r6(mass * m[1]), "Volume = masse ÷ masse volumique.")] }); },
() => { const c = pickBy([[4.3, 8.2, "tonnes de bois de sapin occupent", "sapin"], [6.5, 5.2, "tonnes de sable sec occupent", "sable"], [3.6, 4.8, "tonnes de neige tassée occupent", "neige"], [9.2, 3.4, "tonnes de pierres occupent", "pierre"]]), rho = c[0] * 1000 / c[1];
return Qv(M(N(c[0])) + " " + c[2] + " " + Q(c[1], "m^3") + ". Quelle est leur masse volumique en " + M("\\text{kg/m}^3") + " (à l'unité) ?", rho,
Q(c[0], "t") + " = " + Q(c[0] * 1000, "kg") + ". " + M("\\rho = \\frac{" + N(c[0] * 1000) + "}{" + N(c[1]) + "} \\approx " + N(Math.round(rho))) + " kg/m³.",
{ round: 1, ctx: c[3], guide: [GS("Convertis la masse en kg.", c[0] * 1000, Q(c[0], "t") + " = " + Q(c[0] * 1000, "kg") + "."), GS("Masse volumique (à l'unité) ?", rho, M(N(c[0] * 1000) + " : " + N(c[1]) + " \\approx " + N(Math.round(rho))) + " kg/m³.", 1)],
traps: [TRAP(c[0] / c[1], "C'est en tonnes par m³ : on la demande en kg/m³ (1 t = 1000 kg)."), TRAP(c[1] / c[0] * 1000, "Masse divisée par volume, pas l'inverse.")] }); },
],
3: [
() => { const c = pickBy([[2.4, 15, "Une piscine gonflable de", "remplie avec un tuyau qui débite", "piscine"], [1.8, 12, "Une cuve de récupération d'eau de pluie de", "remplie par une pompe qui débite", "cuve"], [0.9, 18, "Un aquarium de", "rempli avec un robinet qui débite", "aquarium"]]), V = c[0], q = c[1], t = V * 1000 / q;
return Qv(c[2] + " " + Q(V, "m^3") + " est " + c[3] + " " + Q(q, "L/min") + ". Combien de minutes faut-il pour la remplir ?", t,
Q(V, "m^3") + " = " + Q(V * 1000, "L") + ". " + M("t = \\frac{" + N(V * 1000) + "}{" + q + "} = " + N(t)) + " min" + (t >= 60 ? ", soit " + hmT(t) : "") + ".",
{ ctx: c[4], guide: [GS("Convertis le volume en litres.", V * 1000, Q(V, "m^3") + " = " + Q(V * 1000, "L") + "."), GS("Il coule " + q + " L chaque minute. Combien de minutes ? (" + M("t = \\frac{V}{\\text{débit}}") + ")", t, M(N(V * 1000) + " : " + q + " = " + N(t)) + " min.")],
traps: [TRAP(V / q, "Convertis d'abord les m³ en litres (1 m³ = 1000 L)."), TRAP(V * 1000 * q, "Durée = volume ÷ débit.")] }); },
() => { const c = pickBy([[10, 25, "Une fontaine remplit un seau de", "fontaine"], [6, 15, "Un robinet remplit un arrosoir de", "arrosoir"], [1.5, 9, "Un distributeur remplit une bouteille de", "bouteille"]]), V = c[0], s = c[1], q = V / s * 60;
return Qv(c[2] + " " + Q(V, "L") + " en " + Q(s, "s") + ". Quel est son débit en L/min ?", q,
"En une seconde : " + M(N(V) + " : " + s + " = " + N(r6(V / s))) + " L. En une minute : " + M(N(r6(V / s)) + " \\cdot 60 = " + N(q)) + " L/min.",
{ ctx: c[3], guide: [GS("Combien de litres en une seconde ?", V / s, M(N(V) + " : " + s + " = " + N(r6(V / s))) + " L/s."), GS("Et en une minute ?", q, M(N(r6(V / s)) + " \\cdot 60 = " + N(q)) + " L/min.")],
traps: [TRAP(V / s, "Ça, c'est le débit en litres par seconde : il en coule 60 fois plus en une minute."), TRAP(s / V, "Débit = volume ÷ durée.")] }); },
() => { const q = pickBy([8, 9, 12, 15]), m = R.int(4, 9), s = 30, t = m + s / 60, V = q * t, c = pickBy([["Une douche", "douche"], ["Un tuyau d'arrosage", "jardin"], ["Le robinet de la cuisine", "cuisine"]]);
return Qv(c[0] + " a un débit de " + Q(q, "L/min") + ". Combien de litres coulent en " + M(m + u("min") + "\\ " + s + u("s")) + " ?", V,
M(m + u("min") + "\\ 30" + u("s") + " = " + N(t) + u("min")) + ". " + M("V = " + q + " \\cdot " + N(t) + " = " + N(V)) + " L.",
{ ctx: c[1], guide: [GS("Écris la durée en minutes (nombre décimal).", t, M("30" + u("s") + " = 0{,}5" + u("min")) + ", donc " + Q(t, "min") + "."), GS("Volume : débit × durée ?", V, M(q + " \\cdot " + N(t) + " = " + N(V)) + " L.")],
traps: [TRAP(q * (m + 0.3), "30 s, c'est une demi-minute : 0,5 min (pas 0,3)."), TRAP(q * m, "N'oublie pas les 30 secondes.")] }); },
],
};



const who = () => pickBy(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
UTEMPS[2].push(() => { const h = R.int(1, 4), k = pickBy([2, 3, 4, 5]), v = r6(h + k / 10), min = Math.round(v * 60), w = who();
return Qv(w + " écrit : « " + Q(v, "h") + " = " + h + " h " + 10 * k + " min ». Trouve son erreur, puis donne la bonne durée <b>en minutes</b>.", min,
"Erreur : la partie décimale est une fraction d'heure, pas des minutes. " + M("0{,}" + k + " \\cdot 60 = " + 6 * k) + " min, donc " + h + " h " + two(6 * k) + " min = " + M(min) + " min.",
{ ctx: "erreur", guide: [GS("Combien de minutes font " + M("0{,}" + k + u("h")) + " ? (multiplie par 60)", 6 * k, M("0{,}" + k + " \\cdot 60 = " + 6 * k) + " min, et non " + 10 * k + " min."), GS("Durée totale en minutes ?", min, M(60 * h + " + " + 6 * k + " = " + min) + " min.")],
traps: [TRAP(60 * h + 10 * k, "C'est le résultat de " + w + " : " + N(v).replace("{,}", ",") + " h n'est pas " + h + " h " + 10 * k + " min.")] }); });
UCOMP[2].push(() => { const ms = pickBy([15, 20, 25, 12.5]), kmh = r6(ms * 3.6), w = who();
return Qv(w + " convertit " + Q(kmh, "km/h") + " en m/s : « " + M(N(kmh) + " \\cdot 3{,}6 = " + N(r6(kmh * 3.6))) + " m/s ». Trouve l'erreur, puis donne la bonne vitesse en m/s.", ms,
"Erreur : une vitesse en m/s est plus petite qu'en km/h ; il fallait diviser. " + M(N(kmh) + " : 3{,}6 = " + N(ms)) + " m/s.",
{ ctx: "erreur", guide: [GS("Des km/h vers les m/s, le nombre doit diminuer : on divise par 3,6. Résultat ?", ms, M(N(kmh) + " : 3{,}6 = " + N(ms)) + " m/s.")],
traps: [TRAP(r6(kmh * 3.6), "C'est le résultat de " + w + " : " + N(r6(kmh * 3.6)).replace("{,}", ",") + " m/s, ce serait plus de " + Math.round(kmh * 13) + " km/h !")] }); });
VIT[3].push(() => { const mn = pickBy([15, 45, 20, 40]), v = pickBy([60, 72, 48]), d = r6(v * (1 + mn / 60)), wrong = d / (1 + mn / 100), w = who();
return Qv("Un car parcourt " + Q(d, "km") + " en 1 h " + mn + " min. " + w + " écrit : « 1 h " + mn + " min " + M("= 1{,}" + mn + u("h")) + ", donc " + M("v = " + N(d) + " : 1{,}" + mn + " \\approx " + N(+wrong.toFixed(1))) + " km/h ». Trouve l'erreur, puis donne la bonne vitesse (en km/h).", v,
"Erreur : " + mn + " min ne font pas 0," + mn + " h. " + M(mn + " : 60 = " + N(r6(mn / 60))) + ", donc " + M(N(r6(1 + mn / 60)) + u("h")) + " et " + M("v = " + N(d) + " : " + N(r6(1 + mn / 60)) + " = " + v) + " km/h.",
{ ctx: "erreur", guide: [GSd("Écris 1 h " + mn + " min en heures décimales.", 1 + mn / 60, M(mn + " : 60 = " + N(r6(mn / 60))) + ", donc " + M(N(r6(1 + mn / 60))) + " h."), GS("Bonne vitesse ?", v, M(N(d) + " : " + N(r6(1 + mn / 60)) + " = " + v) + " km/h.")],
traps: [TRAP(wrong, "C'est le résultat de " + w + " : une heure vaut 60 min, pas 100.")] }); });
GQ[2].push(() => { const m = pickBy(MET.slice(0, 5)), V = R.int(12, 40), mass = r6(m[1] * V), w = who();
return Qv("Un bloc " + m[0] + " de " + Q(V, "cm^3") + " pèse " + Q(mass, "g") + ". " + w + " calcule sa masse volumique : « " + M("\\rho = " + V + " : " + N(mass) + " \\approx " + N(+(V / mass).toFixed(3))) + " g/cm³ ». Trouve l'erreur, puis donne la bonne masse volumique.", m[1],
"Erreur : " + w + " a divisé le volume par la masse. " + M("\\rho = \\frac{m}{V} = " + N(mass) + " : " + V + " = " + N(m[1])) + " g/cm³.",
{ ctx: "erreur", guide: [GS("La masse volumique, c'est la masse d'un cm³ : " + M("\\rho = \\frac{m}{V}") + ". Calcule-la.", m[1], M(N(mass) + " : " + V + " = " + N(m[1])) + " g/cm³.")],
traps: [TRAP(V / mass, "C'est le résultat de " + w + " : il faut la masse divisée par le volume.")] }); });

VIT[2].push(() => { const c = pickBy([[300, 2, "Un TGV", "tgv"], [240, 3, "Un car", "car"], [180, 2, "Une voiture", "voiture"], [450, 5, "Un camion", "camion"]]), d = c[0] - R.int(2, 6), mn = 60 * c[1] - R.int(2, 4), v = d / (mn / 60);
return Qv("<b>Sans calculatrice</b> : " + c[2] + " parcourt " + Q(d, "km") + " en " + hmT(mn) + ". Donne un ordre de grandeur de sa vitesse moyenne (à 10 km/h près).", v,
"Environ " + c[0] + " km en environ " + c[1] + " h : " + M(c[0] + " : " + c[1] + " = " + c[0] / c[1]) + " km/h. (Valeur exacte : " + M("\\approx " + N(+v.toFixed(1))) + " km/h.)",
{ round: 10, ctx: "estim-" + c[3], guide: [GS("Arrondis : la distance fait environ " + c[0] + " km et la durée environ " + c[1] + " h. Combien font " + M(c[0] + " : " + c[1]) + " ?", c[0] / c[1], M(c[0] + " : " + c[1] + " = " + c[0] / c[1]) + " km/h environ.", 10), GS("Ton ordre de grandeur de la vitesse moyenne (à 10 km/h près) ?", v, "Environ " + M(c[0] / c[1]) + " km/h (valeur exacte " + M("\\approx " + N(+v.toFixed(1))) + ").", 10)],
traps: [TRAP(d * mn / 60, "On divise la distance par la durée, on ne multiplie pas.")] }); });
GQ[2].push(() => { const L = r6(10 + pickBy([-0.1, 0.1])), l = r6(6 + pickBy([-0.1, 0.1])), h = 3, V = L * l * h, m = 1.2 * V;
return Qv("<b>Sans calculatrice</b> : une salle mesure " + Q(L, "m") + " sur " + Q(l, "m") + " et " + Q(h, "m") + " de haut ; l'air pèse " + M("1{,}2" + u("kg/m^3")) + ". Estime la masse de l'air de la salle (à 20 kg près).", m,
"Environ " + M("10 \\cdot 6 \\cdot 3 = 180") + " m³, et " + M("180 \\cdot 1{,}2 = 216") + " kg. (Valeur exacte : " + M("\\approx " + N(+m.toFixed(1))) + " kg.)",
{ round: 20, ctx: "estim-air", guide: [GS("Arrondis les dimensions à 10 m, 6 m et 3 m : volume environ ?", 180, M("10 \\cdot 6 \\cdot 3 = 180") + " m³.", 20), GS("Masse de l'air environ ? (" + M("180 \\cdot 1{,}2") + ")", m, M("180 \\cdot 1{,}2 = 216") + " kg environ.", 20)],
traps: [TRAP(V / 1.2, "La masse, c'est la masse volumique fois le volume.")] }); });


const P = (fig, q, parts, hints, sol) => ({ fig, q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const PROBS = {
utemps: [
() => { const h = R.int(9, 12), m = R.int(5, 55), t = 60 * h + m;
return P(null, "Un avion relie Genève à une ville lointaine en " + M(h + u("h") + "\\ " + m + u("min")) + ".",
[["a) Durée du vol en minutes", t], ["b) Durée du vol en secondes", 60 * t], ["c) Durée du vol en heures (au centième)", t / 60, 0.01]],
["1 h = 60 min, 1 min = 60 s.", "Pour les heures décimales, divise les minutes par 60."],
"a) " + M(h + " \\cdot 60 + " + m + " = " + t) + " min. b) " + M(t + " \\cdot 60 = " + N(60 * t)) + " s. c) " + M(t + " : 60 \\approx " + N(+(t / 60).toFixed(2))) + " h."); },
() => { const dep = 60 * R.int(20, 22) + R.int(31, 58), dur = R.int(380, 560), arr = dep + dur;
return P(null, "Un train de nuit part à " + horaire(dep) + " et arrive le lendemain à " + horaire(arr) + ".",
[["a) Minutes jusqu'à minuit", 24 * 60 - dep], ["b) Durée du voyage en minutes", dur], ["c) Durée du voyage en heures (au centième)", dur / 60, 0.01]],
["Compte d'abord jusqu'à minuit (24 h 00), puis de minuit à l'arrivée.", "Heures décimales : minutes ÷ 60."],
"a) " + M(24 * 60 - dep) + " min. b) " + M((24 * 60 - dep) + " + " + (arr - 24 * 60) + " = " + dur) + " min. c) " + M(dur + " : 60 \\approx " + N(+(dur / 60).toFixed(2))) + " h."); },
() => { const t = 3600 * R.int(1, 4) + 60 * R.int(10, 50) + R.int(5, 55), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
return P(null, "À l'arrivée d'une course de relais, l'ordinateur de chronométrage donne le temps total de l'équipe en secondes : " + M(N(t)) + " s. Écris-le en heures, minutes et secondes." ,
[["a) Nombre d'heures entières", h], ["b) Minutes restantes", m], ["c) Secondes restantes", s]],
["Une heure = 3600 s : combien de fois 3600 dans le total ?", "Le reste, divise-le par 60."],
M(N(t) + " = " + h + " \\cdot 3600 + " + m + " \\cdot 60 + " + s) + " : " + hmsT(t) + "."); },
],
ucomp: [
() => P(null, "La lumière va à environ " + M("300\\text{'}000" + u("km/s")) + " et le son à environ " + M("18\\text{'}000" + u("m/min")) + ".",
[["a) Vitesse du son en m/s", 300], ["b) Vitesse de la lumière en m/s", 3e8], ["c) Combien de fois la lumière est-elle plus rapide que le son ?", 1e6]],
["Son : une minute = 60 s. Lumière : 1 km = 1000 m.", "Pour comparer, divise les deux vitesses dans la même unité."],
"a) " + M("18\\text{'}000 : 60 = 300") + " m/s. b) " + M("300\\text{'}000 \\cdot 1000 = 300\\text{'}000\\text{'}000") + " m/s. c) " + M("300\\text{'}000\\text{'}000 : 300 = 1\\text{'}000\\text{'}000") + " fois."),
() => { const g = pickBy([30, 28, 31]), a = pickBy([80, 90, 72]), t = 10;
return P(null, "Un guépard court à " + Q(g, "m/s") + " et une antilope à " + Q(a, "km/h") + ". Le guépard la poursuit pendant " + t + " s.",
[["a) Vitesse de l'antilope en m/s (au centième)", a / 3.6, 0.01], ["b) Distance parcourue par le guépard en 10 s (m)", g * t], ["c) Mètres gagnés par le guépard en 10 s (au mètre)", (g - a / 3.6) * t, 1]],
["km/h → m/s : divise par 3,6.", "Distance gagnée = (vitesse du guépard − vitesse de l'antilope) × durée."],
"a) " + M(a + " : 3{,}6 \\approx " + N(+(a / 3.6).toFixed(2))) + " m/s. b) " + M(g + " \\cdot 10 = " + g * t) + " m. c) " + M("(" + g + " - " + N(+(a / 3.6).toFixed(2)) + ") \\cdot 10 \\approx " + Math.round((g - a / 3.6) * t)) + " m."); },
() => { const q = pickBy([1.5, 1.8, 2.1]), V = pickBy([45, 63, 72]);
return P(null, "Une pompe vide une piscine de " + Q(V, "m^3") + " avec un débit de " + Q(q, "m^3/h") + ".",
[["a) Débit en L/min", q * 1000 / 60], ["b) Durée de la vidange en heures", V / q], ["c) Durée de la vidange en jours (au dixième)", V / q / 24, 0.1]],
["1 m³ = 1000 L, 1 h = 60 min.", "Durée = volume ÷ débit."],
"a) " + M(N(q * 1000) + " : 60 = " + N(q * 1000 / 60)) + " L/min. b) " + M(V + " : " + N(q) + " = " + N(V / q)) + " h. c) " + M(N(V / q) + " : 24 \\approx " + N(+(V / q / 24).toFixed(1))) + " jours."); },
],
vitesse: [
() => { const d = 10 * R.int(6, 18), v1 = pickBy([60, 80, 90, 100, 120]), v2 = pickBy([40, 50, 60, 75].filter((v) => v !== v1)), t1 = d / v1, t2 = d / v2, vm = (2 * d) / (t1 + t2);
return P(undefined, "Une voiture fait l'aller de " + M(d) + " km à " + M(v1) + " km/h et le retour à " + M(v2) + " km/h.",
[["a) Durée de l'aller (min)", t1 * 60, 0.01], ["b) Durée du retour (min)", t2 * 60, 0.01], ["c) Vitesse moyenne sur l'aller-retour (km/h, au centième)", vm, 0.01]],
["La vitesse moyenne n'est pas la moyenne des vitesses : c'est la distance totale divisée par la durée totale.", "t = d / v pour chaque trajet ; v moyenne = " + 2 * d + " km / (durée aller + durée retour)."],
"a) " + M(N(+(t1 * 60).toFixed(2))) + " min. b) " + M(N(+(t2 * 60).toFixed(2))) + " min. c) " + M("\\frac{" + 2 * d + "}{" + N(+(t1 + t2).toFixed(4)) + "} \\approx " + N(+vm.toFixed(2))) + " km/h (et non " + String((v1 + v2) / 2).replace(".", ",") + ")."); },
() => { const dep = 60 * R.int(6, 9) + pickBy([12, 18, 24, 36, 42, 48]), dur = pickBy([135, 150, 165, 105]), v = pickBy([84, 92, 76, 88]), d = v * dur / 60, arr = dep + dur;
return P(null, "Un train part à " + horaire(dep) + " et arrive à " + horaire(arr) + " après avoir parcouru " + Q(d, "km") + ".",
[["a) Durée du trajet en minutes", dur], ["b) Durée en heures (nombre décimal)", dur / 60], ["c) Vitesse moyenne en km/h", v], ["d) Vitesse moyenne en m/s (au dixième)", v / 3.6, 0.1]],
["Complète jusqu'à l'heure pleine, puis ajoute.", "v = d ÷ t avec t en heures ; puis km/h → m/s : divise par 3,6."],
"a) " + hmT(dur) + " = " + dur + " min. b) " + M(dur + " : 60 = " + N(dur / 60)) + " h. c) " + M(N(d) + " : " + N(dur / 60) + " = " + v) + " km/h. d) " + M(v + " : 3{,}6 \\approx " + N(+(v / 3.6).toFixed(1))) + " m/s."); },
() => { const t1 = pickBy([1.3, 1.2, 1.4]), mn = 8, s = pickBy([20, 10, 30]), T = 60 * mn + s;
return P(null, "La lumière va à environ " + M("300\\text{'}000" + u("km/s")) + ".",
[["a) Elle met " + N(t1).replace("{,}", ",") + " s d'un satellite à la Terre : distance (km)", 300000 * t1], ["b) Elle met " + mn + " min " + s + " s pour venir du Soleil : durée en secondes", T], ["c) Distance Terre–Soleil (km)", 300000 * T]],
["d = v · t, avec t en secondes.", "8 min = 480 s."],
"a) " + M("300\\text{'}000 \\cdot " + N(t1) + " = " + N(300000 * t1)) + " km. b) " + M(mn + " \\cdot 60 + " + s + " = " + T) + " s. c) " + M("300\\text{'}000 \\cdot " + T + " = " + N(300000 * T)) + " km (environ 150 millions de km)."); },
() => { const v = 100 / 9.58, d = 42195, t = d / v;
return P(null, "Usain Bolt a couru le 100 m en " + M("9{,}58" + u("s")) + ". Un marathon mesure " + M("42\\text{'}195" + u("m")) + ".",
[["a) Vitesse de Bolt en m/s (au centième)", v, 0.01], ["b) Durée d'un marathon à cette vitesse, en secondes (à l'unité)", t, 1], ["c) Combien de minutes entières (après l'heure) ?", Math.floor((t - 3600) / 60)]],
["v = d ÷ t.", "t = d ÷ v ; puis 1 h = 3600 s, le reste en minutes."],
"a) " + M("100 : 9{,}58 \\approx 10{,}44") + " m/s. b) " + M("42\\text{'}195 : 10{,}438 \\approx " + N(Math.round(t))) + " s. c) " + hmsT(Math.round(t)) + " (le vrai record est d'environ 2 h)."); },
],
gquot: [
() => { const d = pickBy([22, 24, 20]), e = pickBy([1.3, 1.5, 2]), V = Math.PI * (d / 20) ** 2 * (e / 10), m = V * 19.3;
return P(null, "Bob le pirate a trouvé des pièces qui ont l'air d'être en or. Une pièce a un diamètre de " + Q(d, "mm") + " et une épaisseur de " + Q(e, "mm") + ". L'or a une masse volumique de " + M("19{,}3" + u("g/cm^3")) + ".",
[["a) Rayon de la pièce en cm", d / 20], ["b) Volume de la pièce en cm³ (au centième)", V, 0.01], ["c) Masse qu'elle doit avoir si elle est en or (g, au dixième)", m, 0.1]],
["Passe tout en cm : 10 mm = 1 cm. La pièce est un cylindre : V = π r² h.", "m = ρ · V."],
"a) " + M(N(d / 20)) + " cm. b) " + M("\\pi \\cdot " + N(d / 20) + "^2 \\cdot " + N(e / 10) + " \\approx " + N(+V.toFixed(2))) + " cm³. c) " + M("19{,}3 \\cdot " + N(+V.toFixed(2)) + " \\approx " + N(+m.toFixed(1))) + " g. Si elle pèse moins, ce n'est pas de l'or massif."); },
() => { const m = pickBy(MET.slice(0, 6)), L = pickBy([20, 25, 30]), l = pickBy([4, 5, 6]), h = pickBy([2, 3]), V = L * l * h, mass = r6(m[1] * V);
return P(FIG.box(L + " cm", l + " cm", h + " cm"), "Une barre métallique (pavé droit) mesure " + Q(L, "cm") + " sur " + Q(l, "cm") + " sur " + Q(h, "cm") + " et a une masse de " + Q(mass / 1000, "kg") + ".",
[["a) Volume en cm³", V], ["b) Masse en g", mass], ["c) Masse volumique en g/cm³", m[1]]],
["Volume d'un pavé : L · l · h.", "ρ = m ÷ V, avec m en g et V en cm³. Compare : alu 2,7 ; fer 7,9 ; cuivre 8,9 ; argent 10,5 ; plomb 11,3 ; or 19,3."],
"a) " + M(L + " \\cdot " + l + " \\cdot " + h + " = " + V) + " cm³. b) " + Q(mass, "g") + ". c) " + M(N(mass) + " : " + V + " = " + N(m[1])) + " g/cm³ : c'est une barre " + m[0] + "."); },
() => { const L = pickBy([60, 80, 100]), l = pickBy([30, 40]), h = pickBy([35, 40, 50]), q = pickBy([6, 8, 12]), V = L * l * h / 1000, vide = pickBy([18, 23, 27, 35]);
return P(FIG.box(L + " cm", l + " cm", h + " cm"), "Un aquarium (pavé droit) mesure " + Q(L, "cm") + " sur " + Q(l, "cm") + " et " + Q(h, "cm") + " de haut. On le remplit avec un robinet qui débite " + Q(q, "L/min") + ".",
[["a) Volume de l'aquarium en litres", V], ["b) Durée du remplissage en minutes", V / q], ["c) L'aquarium vide pèse " + vide + " kg. Masse totale une fois plein (kg) ? (1 L d'eau pèse 1 kg)", V + vide]],
["1 L = 1 dm³ = 1000 cm³.", "Durée = volume ÷ débit."],
"a) " + M(L + " \\cdot " + l + " \\cdot " + h + " = " + N(L * l * h)) + " cm³ = " + Q(V, "L") + ". b) " + M(N(V) + " : " + q + " = " + N(V / q)) + " min. c) " + M(N(V) + " + " + vide + " = " + N(V + vide)) + " kg."); },
],
};


const ALL = { utemps: UTEMPS, ucomp: UCOMP, vitesse: VIT, gquot: GQ };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickBy(lv[Math.min(Math.max(d, 1), 3)])();
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}

{ const n = NOTIONS.find((x) => x.id === "gquot"); if (n) Object.assign(n, { label: "Masse volumique et débit", ex: "\\rho = \\frac{m}{V}, \\; \\text{débit} = \\frac{V}{t}" }); }
Object.assign(HINTS_EXTRA, {
utemps: "Le temps se compte par 60 : 1 h = 60 min, 1 min = 60 s. 1,5 h = 1 h 30 min, pas 1 h 50.",
ucomp: "Convertis chaque unité séparément : combien de mètres en une heure ? puis en une seconde ? (km/h → m/s : divise par 3,6.)",
vitesse: "v = d ÷ t, d = v · t, t = d ÷ v. Écris la durée en heures décimales (1 h 45 min = 1,75 h).",
gquot: "Masse volumique : ρ = m ÷ V (masse d'un cm³ ou d'un m³). Débit : volume ÷ durée. Vérifie que les unités vont ensemble.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
utemps: ["Convertir des durées (h, min, s)", "Passer des heures décimales aux minutes", "Calculer une durée, écrire en h min s"],
ucomp: ["Convertir une vitesse (km/h, m/s)", "Convertir une masse volumique ou un débit", "Comparer des grandeurs dans des unités différentes"],
vitesse: ["Calculer une vitesse, une distance ou une durée", "Calculer avec des durées en h et min", "Calculer une vitesse moyenne"],
gquot: ["Utiliser la masse volumique", "Masse volumique avec conversions", "Utiliser un débit"],
});
})();






(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const gcd2 = (a, b) => (b ? gcd2(b, a % b) : Math.abs(a));

const key = (v) => Object.keys(v).filter((k) => v[k]).sort().map((k) => k + v[k]).join("");
const deg = (v) => Object.values(v).reduce((s, p) => s + p, 0);

const lexo = (v, w) => { for (const k of [...new Set([...Object.keys(v), ...Object.keys(w)])].sort()) { const d = (w[k] || 0) - (v[k] || 0); if (d) return d; } return 0; };
const norm = (L) => { const m = new Map(); for (const [c, v] of L) { const k = key(v); const o = m.get(k); m.set(k, o ? [o[0] + c, o[1]] : [c, { ...v }]); }
return [...m.values()].filter(([c]) => Math.abs(c) > 1e-12).sort((a, b) => deg(b[1]) - deg(a[1]) || lexo(a[1], b[1]) || key(a[1]).localeCompare(key(b[1]))); };
const mulP = (A, B) => norm(A.flatMap(([c, v]) => B.map(([d, w]) => { const u = { ...v }; for (const k in w) u[k] = (u[k] || 0) + w[k]; return [c * d, u]; })));
const addP = (...Ls) => norm(Ls.flat());
const neg = (L) => L.map(([c, v]) => [-c, v]);
const sc = (k, L) => L.map(([c, v]) => [k * c, v]);
const lit = (v, tex) => Object.keys(v).filter((k) => v[k]).sort().map((k) => k + (v[k] > 1 ? (tex ? "^{" + v[k] + "}" : "^" + v[k]) : "")).join(tex ? "" : "*");
const cTex = (c) => (Number.isInteger(c) ? String(Math.abs(c)) : dec(Math.abs(c)));
const tex = (L) => !L.length ? "0" : L.map(([c, v], i) => { const l = lit(v, true), s = c < 0 ? (i ? " - " : "-") : i ? " + " : "";
return s + (l ? (Math.abs(c) === 1 ? "" : cTex(c)) + l : cTex(c)); }).join("");
const plain = (L) => !L.length ? "0" : L.map(([c, v]) => { const l = lit(v, false); return (c < 0 ? "-" : "+") + (l ? Math.abs(c) + "*" + l : Math.abs(c)); }).join("").replace(/^\+/, "");
const X1 = (c, v = { x: 1 }) => [[c, v]];
const lin = (a, b, x = "x") => norm([[a, { [x]: 1 }], [b, {}]]);
const raw = (terms) => terms.map(([c, s], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (s ? (Math.abs(c) === 1 ? "" : Math.abs(c)) + s : Math.abs(c))).join("");
const par = (t) => "(" + t + ")";
const sg = (n) => (n < 0 ? "-" : "+");

const Qx = (q, L, sol, o = {}) => { const e = typeof L === "string" ? L : plain(L);
const x = { q, spec: Object.assign({ kind: "expr", expr: e }, o.form ? { form: o.form } : {}, o.minFactors ? { minFactors: o.minFactors } : {}), sol };
if (o.guide) x.guide = o.guide; if (o.ctx) x.ctx = o.ctx; if (o.fig) x.fig = o.fig;

let target = null; try { target = Expr.parse(e); } catch (er) {}
x.traps = (o.traps || []).filter((tr) => { try { return !target || !Expr.equivalent(Expr.parse(tr.e), target); } catch (er) { return false; } });
return x; };
const Qn = (q, value, sol, o = {}) => { const x = QV(q, value, sol, o.fig ? { fig: o.fig } : {}); if (o.guide) x.guide = o.guide; x.traps = o.traps || []; if (o.ctx) x.ctx = o.ctx; return x; };
const GX = (ask, L, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr: typeof L === "string" ? L : plain(L) }, form ? { form } : {}), sol });
const TX = (L, m) => ({ e: typeof L === "string" ? L : plain(L), m });
const red = { form: "reduced" };
const MULT = ["", "", "le double", "le triple", "le quadruple", "le quintuple"];


const LIT = {
1: [
() => { const m = R.int(2, 5), k = R.int(2, 9), up = R.rand() < 0.5, L = lin(m, up ? k : -k);
return Qx("Écris l'expression littérale : « " + MULT[m] + " de " + M("x") + ", " + (up ? "augmenté" : "diminué") + " de " + k + " ».", L, M(tex(L)) + " : on prend d'abord " + MULT[m] + " de " + M("x") + " (" + M(m + "x") + "), puis on " + (up ? "ajoute" : "retire") + " " + k + ".",
{ ctx: "phrase", guide: [GX("Écris d'abord « " + MULT[m] + " de " + M("x") + " ».", X1(m), M(m + "x") + "."), GX("Puis " + (up ? "ajoute" : "retire") + " " + k + " :", L, M(tex(L)) + ".")],
traps: [TX(m + "*(x" + (up ? "+" : "-") + k + ")", "Avec des parenthèses, on " + (up ? "ajouterait" : "retirerait") + " " + k + " avant de multiplier. Ici, on multiplie d'abord " + M("x") + ", puis on " + (up ? "ajoute" : "retire") + ".")] }); },
() => { const m = R.int(2, 5), k = R.int(2, 9), y = pk(["x", "y", "a"]), e = m + "*(" + y + "+" + k + ")";
return Qx("Écris l'expression littérale : « " + MULT[m] + " de la somme de " + M(y) + " et de " + k + " ».", e, M(m + "(" + y + " + " + k + ")") + " : la somme est calculée d'abord, donc entre parenthèses.",
{ ctx: "phrase-somme", guide: [GX("Écris d'abord « la somme de " + M(y) + " et de " + k + " ».", y + "+" + k, M(y + " + " + k) + "."), GX("Prends " + MULT[m] + " de cette somme (avec des parenthèses) :", e, M(m + "(" + y + " + " + k + ")") + ".")],
traps: [TX(m + "*" + y + "+" + k, "Sans parenthèses, seul " + M(y) + " est multiplié. Ici, c'est toute la somme qu'on multiplie : " + M(m + "(" + y + " + " + k + ")") + ".")] }); },
() => { const c = pk([["le produit de x et du carré de y", "x*y^2", "x y^2", "(x*y)^2", "Ici seul y est au carré : x · y²."], ["le carré du produit de x et de y", "(x*y)^2", "(x y)^2", "x*y^2", "C'est tout le produit qui est au carré : (xy)²."], ["la somme des carrés de a et de b", "a^2+b^2", "a^2 + b^2", "(a+b)^2", "On élève chaque nombre au carré, puis on additionne."], ["le carré de la somme de a et de b", "(a+b)^2", "(a + b)^2", "a^2+b^2", "On additionne d'abord, puis on élève la somme au carré."]]);
return Qx("Écris l'expression littérale : « " + c[0].replace(/ (x|y|a|b)( |$)/g, " \\($1\\)$2") + " ».", c[1], M(c[2]) + ". " + c[4],
{ ctx: "carre", guide: [GX("Le début de la phrase donne l'opération faite en dernier. Écris l'expression.", c[1], M(c[2]) + ". " + c[4])], traps: [TX(c[3], c[4])] }); },
],
2: [
() => { const c = pk([["le nombre entier qui suit n", "n+1", "n + 1", "n*1"], ["le nombre pair qui suit 2n", "2*n+2", "2n + 2", "2*n+1"], ["la somme de trois nombres entiers consécutifs, le plus petit étant n", "3*n+3", "n + (n + 1) + (n + 2) = 3n + 3", "3*n"], ["le nombre impair qui suit 2n + 1", "2*n+3", "2n + 3", "2*n+2"], ["le produit d'un nombre entier n et de son successeur", "n*(n+1)", "n(n + 1)", "n+n+1"]]);
return Qx("Avec " + M("n") + " un nombre entier, écris " + c[0].replace(/ (n|2n|2n \+ 1)( |$)/g, " \\($1\\)$2") + ".", c[1], M(c[2]) + ".",
{ ctx: "entiers", guide: [GX("Écris l'expression (essaie avec n = 5 pour vérifier).", c[1], M(c[2]) + ".")], traps: [TX(c[3], "Essaie avec n = 5 : ton expression ne donne pas le bon nombre.")] }); },
() => { const k = R.int(2, 9), w = pk(["x", "a"]), P = norm([[4, { [w]: 1 }], [2 * k, {}]]);
return Qx("Un rectangle a une largeur " + M(w) + " et une longueur " + M(w + " + " + k) + ". Écris son périmètre sous forme réduite.", P, M("2 \\cdot " + w + " + 2(" + w + " + " + k + ") = " + tex(P)) + ".",
{ ...red, ctx: "perim", fig: FIG.rectFig(9, 5, w + " + " + k, w), guide: [GX("Additionne les quatre côtés : " + M(w + " + " + w + " + (" + w + " + " + k + ") + (" + w + " + " + k + ")") + ". Réduis.", P, M(tex(P)) + ".", "reduced")],
traps: [TX(w + "*(" + w + "+" + k + ")", "Ça, c'est l'aire. Le périmètre est la longueur du tour : on additionne les côtés."), TX("2*" + w + "+" + k, "Ça, c'est un demi-périmètre (une largeur et une longueur).")] }); },
() => { const k = R.int(2, 9), e = "x*(x+" + k + ")";
return Qx("Un rectangle a une largeur " + M("x") + " et une longueur " + M("x + " + k) + ". Écris son aire.", e, M("A = x(x + " + k + ") = x^2 + " + k + "x") + ".",
{ ctx: "aire", fig: FIG.rectFig(9, 5, "x + " + k, "x"), guide: [GX("Aire = longueur · largeur. Écris-la.", e, M("x(x + " + k + ")") + " (ou, développé, " + M("x^2 + " + k + "x") + ").")],
traps: [TX("4*x+" + 2 * k, "Ça, c'est le périmètre. L'aire est le produit longueur · largeur."), TX("x*x+" + k, "Il faut des parenthèses : c'est toute la longueur " + M("x + " + k) + " qu'on multiplie par " + M("x") + ".")] }); },
],
3: [
() => { const a = R.int(2, 9), m = R.int(2, 5), drop = R.rand() < 0.5;
const L = drop ? X1(m, { n: 1 }) : X1(1, { n: 1 });
return Qx("Tour de magie : choisis un nombre " + M("n") + ". Ajoute " + a + ". Multiplie le résultat par " + m + ". " + (drop ? "Retire " + m * a + "." : "Retire " + m * a + ", puis divise par " + m + ".") + " Écris le résultat sous la forme la plus simple.", L,
M(m + "(n + " + a + ") - " + m * a + " = " + m + "n + " + m * a + " - " + m * a + " = " + m + "n") + (drop ? "" : " ; divisé par " + m + " : " + M("n")) + ". On retrouve toujours le même résultat, quel que soit " + M("n") + ".",
{ ...red, ctx: "magie", guide: [GX("Écris le résultat après « multiplie par " + m + " ».", m + "*(n+" + a + ")", M(m + "(n + " + a + ")") + "."), GX("Développe et retire " + m * a + " : il reste ?", X1(m, { n: 1 }), M(m + "n + " + m * a + " - " + m * a + " = " + m + "n") + ".", "reduced"), ...(drop ? [] : [GX("Divise par " + m + " :", "n", M("n") + " : on retrouve le nombre de départ !", "reduced")])],
traps: [TX(m + "*n+" + a + "-" + m * a, "On multiplie toute la somme " + M("n + " + a) + " par " + m + " : " + M(m + "(n + " + a + ")") + ".")] }); },
() => { const k = R.int(2, 6), c = pk([["carré de côté x", "x^2", "x^2"], ["rectangle de " + M("2x") + " sur " + M("x"), "2*x^2", "2x^2"]]), e = c[1] + "-" + k * k;
return Qx("Dans un " + (c[0].startsWith("carré") ? "carré de côté " + M("x") : c[0]) + ", on découpe un carré de côté " + k + " dans un coin. Écris l'aire de la figure restante.", e, M(c[2] + " - " + k + "^2 = " + c[2] + " - " + k * k) + ".",
{ ctx: "decoupe", guide: [GX("Aire de la grande figure ?", c[1], M(c[2]) + "."), GX("Retire l'aire du petit carré (" + k + " · " + k + ") :", e, M(c[2] + " - " + k * k) + ".")],
traps: [TX(c[0].startsWith("carré") ? "(x-" + k + ")^2" : "2*(x-" + k + ")^2", "On n'enlève pas " + k + " au côté : on retire l'aire du petit carré, " + k * k + "."), TX(c[1] + "-" + k, "On retire une aire : celle du petit carré, " + k + "² = " + k * k + ".")] }); },
() => { const c = pk([["Léa a \\(x\\) ans. Son père a 3 fois son âge plus 4 ans. Écris la somme de leurs âges sous forme réduite.", [[4, { x: 1 }], [4, {}]], "x + (3x + 4) = 4x + 4", "3*x+4", "C'est l'âge du père seulement : ajoute celui de Léa.", "age"],
["Un cahier coûte \\(a\\) CHF et un stylo \\(b\\) CHF. Écris le prix de 5 cahiers et de 3 stylos, moins un bon de 2 CHF.", "5*a+3*b-2", "5a + 3b - 2", "5*a+3*b", "N'oublie pas le bon de 2 CHF.", "prix"],
["Un taxi demande 6 CHF de prise en charge et 3 CHF par km. Écris le prix d'une course de \\(k\\) km, puis celui de deux courses identiques, sous forme réduite.", [[6, { k: 1 }], [12, {}]], "2(6 + 3k) = 12 + 6k", "6+3*k", "C'est le prix d'une seule course : on en veut deux.", "taxi"]]);
return Qx(c[0], c[1], M(c[2]) + ".", { ...red, ctx: c[5], guide: [GX("Écris l'expression, puis réduis-la.", c[1], M(c[2]) + ".", "reduced")], traps: [TX(c[3], c[4])] }); },
],
};


const VAL = {
1: [
() => { const a = R.int(2, 5), b = nz(-6, 6), x = -R.int(2, 4), v = a * x * x + b * x;
return Qn("Calcule " + M(a + "x^2 " + (b < 0 ? "- " : "+ ") + Math.abs(b) + "x") + " pour " + M("x = " + x) + ".", v, M(a + " \\cdot (" + x + ")^2 " + (b < 0 ? "- " : "+ ") + Math.abs(b) + " \\cdot (" + x + ") = " + a * x * x + (b * x < 0 ? " - " : " + ") + Math.abs(b * x) + " = " + v) + ".",
{ ctx: "poly", guide: [GS("Calcule d'abord " + M("(" + x + ")^2") + ".", x * x, M("(" + x + ")^2 = " + x * x) + " : un carré est positif."), GS("Puis " + M(a + "x^2 = " + a + " \\cdot " + x * x) + " :", a * x * x, M(a * x * x) + "."), GS("Et " + M((b < 0 ? "-" : "") + Math.abs(b) + "x") + " pour " + M("x = " + x) + ", puis le total :", v, M(a * x * x + (b * x < 0 ? " - " : " + ") + Math.abs(b * x) + " = " + v) + ".")],
traps: [{ v: -a * x * x + b * x, m: "Attention : " + M("(" + x + ")^2 = " + x * x) + ", positif. On met la valeur négative entre parenthèses avant d'élever au carré." }, { v: (a * x) ** 2 + b * x, m: "Seul " + M("x") + " est au carré, pas " + M(a + "x") + "." }] }); },
() => { const a = R.int(3, 12), b = R.int(2, 5), x = -R.int(2, 6), v = a - b * x;
return Qn("Calcule " + M(a + " - " + b + "x") + " pour " + M("x = " + x) + ".", v, M(a + " - " + b + " \\cdot (" + x + ") = " + a + " + " + -b * x + " = " + v) + ".",
{ ctx: "lin", guide: [GS("Calcule " + M(b + " \\cdot (" + x + ")") + ".", b * x, M(b * x) + "."), GS("Puis " + M(a + " - (" + b * x + ")") + " :", v, "Moins un nombre négatif, c'est plus : " + M(v) + ".")],
traps: [{ v: a + b * x, m: "Soustraire " + M(b * x) + ", c'est ajouter " + M(-b * x) + "." }] }); },
() => { const L = R.int(5, 15) + pk([0, 0.5]), l = R.int(2, 9), c = pk([["P = 2(L + l)", 2 * (L + l), "2(" + dec(L) + " + " + l + ") = " + dec(2 * (L + l)), 2 * L + l, "Les parenthèses d'abord : on additionne L et l, puis on multiplie la somme par 2.", "perim"], ["A = L \\cdot l", L * l, dec(L) + " \\cdot " + l + " = " + dec(L * l), L + l, "L'aire est un produit, pas une somme.", "aire"]]);
return Qn("Utilise la formule " + M(c[0]) + " pour un rectangle de longueur " + M("L = " + dec(L)) + " cm et de largeur " + M("l = " + l) + " cm (résultat en " + (c[5] === "aire" ? "cm²" : "cm") + ").", c[1], M(c[2]) + ".",
{ ctx: c[5], guide: [GS("Remplace " + M("L") + " et " + M("l") + " par leurs valeurs et calcule.", c[1], M(c[2]) + ".")], traps: [{ v: c[3], m: c[4] }] }); },
],
2: [
() => { const a = -R.int(1, 4), b = R.int(2, 5), c = R.int(2, 4), v = a * a - c * a * b + b;
return Qn("Calcule " + M("a^2 - " + c + "ab + b") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M("(" + a + ")^2 - " + c + " \\cdot (" + a + ") \\cdot " + b + " + " + b + " = " + a * a + " + " + -c * a * b + " + " + b + " = " + v) + ".",
{ ctx: "deux", guide: [GS("Calcule " + M("(" + a + ")^2") + ".", a * a, M(a * a) + "."), GS("Calcule " + M(c + " \\cdot (" + a + ") \\cdot " + b) + ".", c * a * b, M(c * a * b) + "."), GS("Total : " + M(a * a + " - (" + c * a * b + ") + " + b) + " ?", v, M(v) + ".")],
traps: [{ v: -a * a - c * a * b + b, m: M("(" + a + ")^2 = " + a * a) + " (positif)." }, { v: a * a + c * a * b + b, m: "Attention au signe : " + M("-" + c + " \\cdot (" + a + ") \\cdot " + b + " = " + -c * a * b) + "." }] }); },
() => { const x = pk([0.5, 1.5, 2.5]), a = R.int(2, 4), b = R.int(3, 7), v = +(x * x - a * x + b).toFixed(4);
return Qn("Calcule " + M("x^2 - " + a + "x + " + b) + " pour " + M("x = " + dec(x)) + ".", v, M(dec(x) + "^2 - " + a + " \\cdot " + dec(x) + " + " + b + " = " + dec(x * x) + " - " + dec(a * x) + " + " + b + " = " + dec(v)) + ".",
{ ctx: "dec", guide: [GS("Calcule " + M(dec(x) + "^2") + ".", x * x, M(dec(x) + " \\cdot " + dec(x) + " = " + dec(x * x)) + "."), GS("Total ?", v, M(dec(v)) + ".")],
traps: [{ v: +(2 * x - a * x + b).toFixed(4), m: M(dec(x) + "^2") + " veut dire " + M(dec(x) + " \\cdot " + dec(x)) + ", pas " + M("2 \\cdot " + dec(x)) + "." }] }); },
() => { const B = R.int(6, 14), b = R.int(2, B - 2), h = R.int(3, 8), v = ((B + b) * h) / 2;
return Qn("L'aire d'un trapèze est " + M("A = \\frac{(B + b) \\cdot h}{2}") + ". Calcule-la pour " + M("B = " + B) + " cm, " + M("b = " + b) + " cm et " + M("h = " + h) + " cm (en cm²).", v, M("\\frac{(" + B + " + " + b + ") \\cdot " + h + "}{2} = \\frac{" + (B + b) * h + "}{2} = " + dec(v)) + " cm².",
{ ctx: "trapeze", guide: [GS("Calcule d'abord la parenthèse " + M("B + b") + ".", B + b, M(B + b) + "."), GS("Puis " + M("\\frac{" + (B + b) + " \\cdot " + h + "}{2}") + " :", v, M(dec(v)) + " cm².")],
traps: [{ v: B + (b * h) / 2, m: "La parenthèse se calcule d'abord : " + M("B + b") + ", puis on multiplie par " + M("h") + "." }] }); },
],
3: [
() => { const x = pk([[-2, 3], [2, 3], [-1, 2], [-3, 2]]), a = pk([6, 12]), b = R.int(2, 5), c = R.int(1, 5), xv = x[0] / x[1], v = a * xv * xv - b * xv + c;
return Qn("Calcule " + M(a + "x^2 - " + b + "x + " + c) + " pour " + M("x = " + frac(x[0], x[1])) + " (résultat exact).", v, M(a + " \\cdot " + frac(x[0] * x[0], x[1] * x[1]) + " - " + b + " \\cdot (" + frac(x[0], x[1]) + ") + " + c + " = " + frac(a * x[0] * x[0], x[1] * x[1]) + (b * x[0] < 0 ? " + " : " - ") + frac(Math.abs(b * x[0]), x[1]) + " + " + c + " = " + frac(Math.round(v * 36), 36)) + ".",
{ ctx: "frac", guide: [GS("Calcule " + M("x^2 = (" + frac(x[0], x[1]) + ")^2") + ".", xv * xv, M(frac(x[0] * x[0], x[1] * x[1])) + "."), GS("Calcule " + M(a + "x^2") + ".", a * xv * xv, M(frac(a * x[0] * x[0], x[1] * x[1])) + "."), GS("Résultat exact ?", v, M(frac(Math.round(v * 36), 36)) + ".")],
traps: [{ v: -a * xv * xv - b * xv + c, m: "Le carré d'un nombre négatif est positif." }] }); },
() => { const a = R.int(2, 6), b = -R.int(2, 6), v = (a - b) ** 2;
return Qn("Calcule " + M("(a - b)^2") + " pour " + M("a = " + a) + " et " + M("b = " + b) + ".", v, M("(" + a + " - (" + b + "))^2 = " + (a - b) + "^2 = " + v) + ".",
{ ctx: "carre", guide: [GS("Calcule d'abord " + M("a - b = " + a + " - (" + b + ")") + ".", a - b, M(a - b) + "."), GS("Élève au carré :", v, M((a - b) + "^2 = " + v) + ".")],
traps: [{ v: a * a - b * b, m: M("(a - b)^2") + " n'est pas " + M("a^2 - b^2") + " : on calcule la parenthèse, puis on élève au carré." }, { v: (a + b) ** 2, m: "Moins un nombre négatif, c'est plus : " + M(a + " - (" + b + ") = " + (a - b)) + "." }] }); },
() => { const x = -R.int(2, 4), k = R.int(2, 5), v = x ** 3 - k * x;
return Qn("Calcule " + M("x^3 - " + k + "x") + " pour " + M("x = " + x) + ".", v, M("(" + x + ")^3 - " + k + " \\cdot (" + x + ") = " + x ** 3 + " + " + -k * x + " = " + v) + ".",
{ ctx: "cube", guide: [GS("Calcule " + M("(" + x + ")^3") + " (trois facteurs négatifs).", x ** 3, M("(" + x + ") \\cdot (" + x + ") \\cdot (" + x + ") = " + x ** 3) + " : un cube garde le signe."), GS("Résultat ?", v, M(x ** 3 + " + " + -k * x + " = " + v) + ".")],
traps: [{ v: -(x ** 3) - k * x, m: "Le cube d'un nombre négatif est négatif (trois signes « − »)." }] }); },
],
};


const RED = {
1: [
() => { const v = pk(["x", "y", "a"]); let a, b, c, d; do { a = nz(-9, 9); c = nz(-9, 9); b = nz(-9, 9); d = nz(-9, 9); } while (a + c === 0 || b + d === 0 || a + c === 1);
const L = norm([[a + c, { [v]: 1 }], [b + d, {}]]);
return Qx("Réduis : " + M(raw([[a, v], [b, ""], [c, v], [d, ""]])) + ".", L, "Termes en " + M(v) + " : " + M(a + (c < 0 ? " - " : " + ") + Math.abs(c) + " = " + (a + c)) + ". Nombres : " + M(b + (d < 0 ? " - " : " + ") + Math.abs(d) + " = " + (b + d)) + ". Donc " + M(tex(L)) + ".",
{ ...red, ctx: "lin", guide: [GX("Regroupe les termes en " + M(v) + " :", X1(a + c, { [v]: 1 }), M((a + c) + v) + ".", "reduced"), GX("Ajoute les nombres seuls :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c + d) + "*" + v, "On n'additionne pas des " + M(v) + " et des nombres seuls : ce ne sont pas des termes semblables.")] }); },
() => { let a, b, c, d; do { a = nz(-8, 8); b = nz(-8, 8); c = nz(-8, 8); d = nz(-8, 8); } while (a + c === 0 || b + d === 0);
const L = norm([[a + c, { a: 1 }], [b + d, { b: 1 }]]);
return Qx("Réduis : " + M(raw([[a, "a"], [b, "b"], [c, "a"], [d, "b"]])) + ".", L, "Les " + M("a") + " ensemble, les " + M("b") + " ensemble : " + M(tex(L)) + ".",
{ ...red, ctx: "ab", guide: [GX("Regroupe les termes en " + M("a") + " :", X1(a + c, { a: 1 }), M((a + c) + "a") + ".", "reduced"), GX("Puis ceux en " + M("b") + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c + d) + "*a*b", "On ne mélange pas les " + M("a") + " et les " + M("b") + " : ce ne sont pas des termes semblables.")] }); },
() => { let a, b, c, k; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); k = nz(-9, 9); } while (a + b + c === 0);
const L = norm([[a + b + c, { x: 1 }], [k, {}]]);
return Qx("Réduis : " + M(raw([[a, "x"], [k, ""], [b, "x"], [c, "x"]])) + ".", L, M((a + b + c) + "x") + " et le nombre " + M(k) + " : " + M(tex(L)) + ".",
{ ...red, ctx: "trois", guide: [GX("Combien de " + M("x") + " en tout ?", X1(a + b + c), M(a + " + " + par(b) + " + " + par(c) + " = " + (a + b + c)) + ".", "reduced"), GX("Écris le résultat réduit :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c + k) + "*x", "Le nombre " + M(k) + " reste seul : il n'y a pas de " + M("x") + " avec lui.")] }); },
],
2: [
() => { let a, b, c, d, e; do { a = nz(-5, 5); b = nz(-7, 7); c = nz(-9, 9); d = nz(-5, 5); e = nz(-7, 7); } while (a + d === 0 || b + e === 0);
const L = norm([[a + d, { x: 2 }], [b + e, { x: 1 }], [c, {}]]);
return Qx("Réduis et ordonne : " + M(raw([[a, "x^2"], [b, "x"], [c, ""], [d, "x^2"], [e, "x"]])) + ".", L, "Les " + M("x^2") + " : " + M((a + d) + "x^2") + " ; les " + M("x") + " : " + M((b + e) + "x") + ". Donc " + M(tex(L)) + ".",
{ ...red, ctx: "x2", guide: [GX("Regroupe les termes en " + M("x^2") + " :", X1(a + d, { x: 2 }), M((a + d) + "x^2") + " (l'exposant ne change pas).", "reduced"), GX("Écris le tout, du plus grand exposant au plus petit :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + d) + "*x^4+" + (b + e) + "*x+" + c, "On n'additionne pas les exposants : " + M("x^2 + x^2 = 2x^2") + ", pas " + M("x^4") + "."), TX((a + d + b + e) + "*x^3+" + c, "Des " + M("x^2") + " et des " + M("x") + " ne sont pas semblables.")] }); },
() => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + c === 0 || b + d === 0);
const L = norm([[a + c, { x: 1, y: 1 }], [b + d, { x: 1 }]]);
return Qx("Réduis : " + M(raw([[a, "xy"], [b, "x"], [c, "xy"], [d, "x"]])) + ".", L, "Les " + M("xy") + " ensemble, les " + M("x") + " ensemble : " + M(tex(L)) + ".",
{ ...red, ctx: "xy", guide: [GX("Regroupe les termes en " + M("xy") + " :", X1(a + c, { x: 1, y: 1 }), M((a + c) + "xy") + ".", "reduced"), GX("Écris le résultat :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c + d) + "*x*y", M("xy") + " et " + M("x") + " ne sont pas semblables : la partie littérale doit être exactement la même.")] }); },
() => { let a, b, c, d, e; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); e = nz(-9, 9); } while (a + c === 0 || b + d === 0 || a + c + b + d === 0);
const L = norm([[a + c, { x: 2 }], [b + d, { x: 1 }], [e, {}]]);
return Qx("Réduis et ordonne : " + M(raw([[b, "x"], [e, ""], [a, "x^2"], [d, "x"], [c, "x^2"]])) + ".", L, M(tex(L)) + " : les termes semblables ont la même lettre avec le même exposant.",
{ ...red, ctx: "desordre", guide: [GX("Les termes en " + M("x^2") + " :", X1(a + c, { x: 2 }), M((a + c) + "x^2") + ".", "reduced"), GX("Les termes en " + M("x") + " :", X1(b + d), M((b + d) + "x") + ".", "reduced"), GX("Résultat ordonné :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + c + b + d) + "*x^2+" + e, "Des " + M("x") + " et des " + M("x^2") + " ne s'additionnent pas.")] }); },
],
3: [
() => { const [p, q] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5]]), a = R.int(1, 3), b = R.int(1, 3), sgn = pk([1, -1]), n = a * q + sgn * b * p, d = p * q, g = gcd2(n, d), e = "(" + n / g + ")*x/" + d / g;
if (n === 0 || gcd2(a, p) !== 1 || gcd2(b, q) !== 1) return RED[3][0]();
return Qx("Réduis : " + M("\\frac{" + (a > 1 ? a : "") + "x}{" + p + "} " + (sgn > 0 ? "+" : "-") + " \\frac{" + (b > 1 ? b : "") + "x}{" + q + "}") + ".", e,
"Dénominateur commun " + M(d) + " : " + M("\\frac{" + a * q + "x}{" + d + "} " + (sgn > 0 ? "+" : "-") + " \\frac{" + b * p + "x}{" + d + "} = " + (d / g === 1 ? n / g + "x" : "\\frac{" + n / g + "x}{" + d / g + "}")) + ".",
{ ...red, ctx: "fractions", guide: [GS("Quel est le dénominateur commun le plus petit ?", d / gcd2(p, q) === d ? d : d, M(d) + " (multiple de " + p + " et de " + q + ")."), GX("Additionne les numérateurs sur ce dénominateur et simplifie :", e, M("\\frac{" + n / g + "x}{" + d / g + "}") + ".", "reduced")],
traps: [TX("(" + (a + sgn * b) + ")*x/" + (p + q), "On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")] }); },
() => { let a, b, c, d, e; do { a = nz(-4, 4); b = nz(-4, 4); c = nz(-4, 4); d = nz(-4, 4); e = nz(-4, 4); } while (a + c + e === 0 || b + d === 0);
const L = norm([[a + c + e, { a: 2, b: 1 }], [b + d, { a: 1, b: 2 }]]);
return Qx("Réduis : " + M(raw([[a, "a^2b"], [b, "ab^2"], [c, "a^2b"], [d, "ab^2"], [e, "a^2b"]])) + ".", L, M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables (exposants différents) : " + M(tex(L)) + ".",
{ ...red, ctx: "a2b", guide: [GX("Regroupe les termes en " + M("a^2b") + " :", X1(a + c + e, { a: 2, b: 1 }), M((a + c + e) + "a^2b") + ".", "reduced"), GX("Puis ceux en " + M("ab^2") + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c + d + e) + "*a^2*b", M("a^2b") + " et " + M("ab^2") + " ne sont pas semblables : les exposants ne sont pas les mêmes.")] }); },
() => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 6), w = pk(["Max", "Lina", "Noé"]), L = norm([[b, { x: 2 }], [a + c, { x: 1 }]]);
return Qx(w + " écrit : « " + M(a + "x + " + b + "x^2 = " + (a + b) + "x^3") + " ». Trouve l'erreur, puis réduis correctement " + M(a + "x + " + b + "x^2 + " + c + "x") + ".", L,
"Erreur : " + M("x") + " et " + M("x^2") + " ne sont pas semblables ; on ne peut pas les additionner. " + M(a + "x + " + c + "x = " + (a + c) + "x") + ", donc " + M(tex(L)) + ".",
{ ...red, ctx: "erreur", guide: [GX("Quels termes sont semblables ? Additionne-les :", X1(a + c), M(a + "x + " + c + "x = " + (a + c) + "x") + ".", "reduced"), GX("Écris le résultat réduit et ordonné :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a + b + c) + "*x^3", "C'est l'erreur de " + w + " : " + M("x") + " et " + M("x^2") + " ne s'additionnent pas.")] }); },


() => { let p, q, a1, b1, a2, b2, op, L, cx, c0;
do { [p, q] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [6, 4], [5, 10], [3, 6]]); a1 = pk([1, 1, 2, 3]); a2 = pk([1, 1, 2, 3]); b1 = nz(-7, 7); b2 = nz(-7, 7); op = pk([1, -1]);
L = (p * q) / gcd2(p, q); cx = (L / p) * a1 + op * (L / q) * a2; c0 = (L / p) * b1 + op * (L / q) * b2; }
while (cx === 0 || c0 === 0 || gcd2(gcd2(cx, c0), L) !== 1);
const num = (a, b) => (a === 1 ? "" : a) + "x" + (b < 0 ? " - " + -b : " + " + b), N = norm([[cx, { x: 1 }], [c0, {}]]), e = "(" + plain(N) + ")/" + L;
const k1 = L / p, k2 = L / q, mul = (k, a, b) => (k === 1 ? "(" + num(a, b) + ")" : k + "(" + num(a, b) + ")");
const wrong = norm([[cx, { x: 1 }], [k1 * b1 + k2 * b2, {}]]);
return Qx("Réduis et écris en une seule fraction : " + M("\\frac{" + num(a1, b1) + "}{" + p + "} " + (op > 0 ? "+" : "-") + " \\frac{" + num(a2, b2) + "}{" + q + "}") + ".", e,
"Dénominateur commun " + M(L) + " : " + M("\\frac{" + mul(k1, a1, b1) + (op > 0 ? " + " : " - ") + mul(k2, a2, b2) + "}{" + L + "} = \\frac{" + tex(N) + "}{" + L + "}") + (op < 0 ? " (le « − » s'applique à tout le second numérateur)." : "."),
{ form: "onefrac", ctx: "fractions-binomes",
guide: [GS("Quel est le plus petit dénominateur commun ?", L, M(L) + "."), GX("Numérateur, une fois les parenthèses enlevées et réduit :", N, M(tex(N)) + ".", "reduced"), GX("Résultat en une seule fraction :", e, M("\\frac{" + tex(N) + "}{" + L + "}") + ".", "onefrac")],
traps: [...(op < 0 ? [TX("(" + plain(wrong) + ")/" + L, "Le « − » devant la seconde fraction change le signe de TOUT son numérateur : " + M("-" + mul(k2, a2, b2)) + ".")] : []),
TX("(" + plain(norm([[a1 + op * a2, { x: 1 }], [b1 + op * b2, {}]])) + ")/" + (p + q), "On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")] }); },
],
};


const MON = {
1: [
() => { const a = R.int(2, 9), b = R.int(2, 9), v = pk(["x", "a", "y"]), L = X1(a * b, { [v]: 2 });
return Qx("Calcule : " + M(a + v + " \\cdot " + b + v) + ".", L, M(a + " \\cdot " + b + " = " + a * b) + " et " + M(v + " \\cdot " + v + " = " + v + "^2") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "simple", guide: [GS("Multiplie les coefficients :", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GX("Multiplie les parties littérales (" + M(v + " \\cdot " + v) + ") et écris le résultat :", L, M(tex(L)) + ".", "reduced")],
traps: [TX((a * b) + "*" + v, M(v + " \\cdot " + v + " = " + v + "^2") + ", pas " + M(v) + "."), TX((a + b) + "*" + v + "^2", "On multiplie les coefficients, on ne les additionne pas.")] }); },
() => { const a = R.int(2, 7), b = R.int(3, 7), m = R.int(2, 4), n = R.int(2, 5), L = X1(a * b, { x: m + n });
return Qx("Calcule : " + M(a + "x^{" + m + "} \\cdot " + b + "x^{" + n + "}") + ".", L, M(a * b) + " et " + M("x^{" + m + " + " + n + "} = x^{" + (m + n) + "}") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "exposants", guide: [GS("Multiplie les coefficients :", a * b, M(a * b) + "."), GS("Exposant de " + M("x") + " : on additionne les exposants. Lequel ?", m + n, M(m + " + " + n + " = " + (m + n)) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a * b + "*x^" + m * n, "On additionne les exposants (" + M("x^{" + m + "} \\cdot x^{" + n + "} = x^{" + (m + n) + "}") + "), on ne les multiplie pas."), TX((a + b) + "*x^" + (m + n), "On multiplie les coefficients : " + M(a + " \\cdot " + b + " = " + a * b) + ".")] }); },
() => { const a = -R.int(2, 7), b = R.int(2, 7), L = X1(a * b, { y: 3 });
return Qx("Calcule : " + M("(" + a + "y) \\cdot (" + b + "y^2)") + ".", L, "Signe : " + M("- \\cdot + = -") + ". " + M(Math.abs(a) * b) + " et " + M("y^3") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "signe", guide: [GS("Coefficient (avec son signe) :", a * b, M(a + " \\cdot " + b + " = " + a * b) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(-a * b + "*y^3", "Attention au signe : un négatif fois un positif donne un négatif.")] }); },
],
2: [
() => { const a = -R.int(2, 5), b = R.int(2, 5), m = R.int(2, 3), n = R.int(2, 4), L = X1(a * b, { a: m + 1, b: n + 1 });
return Qx("Calcule : " + M("(" + a + "a^{" + m + "}b) \\cdot (" + b + "ab^{" + n + "})") + ".", L, M(a * b) + " ; " + M("a^{" + m + "} \\cdot a = a^{" + (m + 1) + "}") + " ; " + M("b \\cdot b^{" + n + "} = b^{" + (n + 1) + "}") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "deuxlettres", guide: [GS("Coefficient :", a * b, M(a * b) + "."), GS("Exposant de " + M("a") + " (" + M("a^{" + m + "} \\cdot a^1") + ") :", m + 1, M(m + 1) + "."), GX("Écris le monôme complet :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a * b + "*a^" + m + "*b^" + n, "Une lettre écrite sans exposant a l'exposant 1 : " + M("a^{" + m + "} \\cdot a = a^{" + (m + 1) + "}") + ".")] }); },
() => { const a = R.int(2, 4), b = R.int(2, 4), c = -R.int(2, 3), L = X1(a * b * c, { x: 3, y: 4 });
return Qx("Calcule : " + M("(" + a + "x^2y) \\cdot (" + b + "xy^2) \\cdot (" + c + "y)") + ".", L, M(a + " \\cdot " + b + " \\cdot (" + c + ") = " + a * b * c) + " ; " + M("x^{2+1} = x^3") + " ; " + M("y^{1+2+1} = y^4") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "trois", guide: [GS("Coefficient :", a * b * c, M(a * b * c) + "."), GS("Exposant de " + M("y") + " ?", 4, M("1 + 2 + 1 = 4") + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a * b * c + "*x^2*y^2", "Additionne les exposants de chaque lettre (une lettre seule = exposant 1).")] }); },
() => { const k = pk([2, 3, 4, 5, -2, -3]), m = R.int(2, 4), L = X1(k * k, { x: 2 * m });
return Qx("Calcule : " + M("(" + k + "x^{" + m + "})^2") + ".", L, M("(" + k + ")^2 = " + k * k) + " et " + M("(x^{" + m + "})^2 = x^{" + 2 * m + "}") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "carre", guide: [GS("Coefficient : " + M("(" + k + ")^2") + " ?", k * k, M(k * k) + "."), GS("Exposant : " + M("x^{" + m + "} \\cdot x^{" + m + "}") + " ?", 2 * m, M(m + " + " + m + " = " + 2 * m) + "."), GX("Écris le monôme :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(k + "*x^" + 2 * m, "Le coefficient aussi est au carré : " + M("(" + k + ")^2 = " + k * k) + "."), TX(k * k + "*x^" + (m + 2), "On double l'exposant : " + M("(x^{" + m + "})^2 = x^{" + 2 * m + "}") + ".")] }); },
],
3: [
() => { const a = R.int(2, 6), b = R.int(2, 6), m = R.int(1, 3), n = R.int(1, 3), L = X1(b, { x: n });
return Qx("Trouve le monôme " + M("M") + " : " + M("M \\cdot " + a + "x^{" + m + "} = " + a * b + "x^{" + (m + n) + "}") + ".", L, "Coefficient : " + M(a * b + " : " + a + " = " + b) + ". Exposant : " + M((m + n) + " - " + m + " = " + n) + ". " + M("M = " + tex(L)) + ".",
{ ...red, ctx: "manquant", guide: [GS("Coefficient de " + M("M") + " (" + M(a + " \\cdot ? = " + a * b) + ") :", b, M(b) + "."), GS("Exposant de " + M("x") + " (" + M(m + " + ? = " + (m + n)) + ") :", n, M(n) + "."), GX("Écris " + M("M") + " :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a * b - a + "*x^" + n, "On cherche le facteur manquant : on divise les coefficients, on ne soustrait pas."), TX(b + "*x^" + (m + n), "L'exposant de " + M("M") + " est ce qui manque : " + M((m + n) + " - " + m + " = " + n) + "."), TX(a * b + "*x^" + n, "Le coefficient de " + M("M") + " fois " + a + " doit donner " + a * b + ".")] }); },
() => { const k = R.int(2, 9), m = R.int(2, 4), L = X1(k, { x: m });
return Qx("Trouve le monôme " + M("M") + ", de coefficient positif, tel que " + M("M^2 = " + k * k + "x^{" + 2 * m + "}") + ".", L, M("(" + k + "x^{" + m + "})^2 = " + k * k + "x^{" + 2 * m + "}") + ", donc " + M("M = " + tex(L)) + ".",
{ ...red, ctx: "racine", guide: [GS("Quel nombre positif au carré donne " + k * k + " ?", k, M(k) + "."), GS("Quel exposant, doublé, donne " + 2 * m + " ?", m, M(m) + "."), GX("Écris " + M("M") + " :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(k + "*x^" + (2 * m - 2), "Au carré, l'exposant est multiplié par 2 : il faut " + M(m) + ", la moitié de " + 2 * m + "."), TX(k + "*x^" + 2 * m, "Au carré, l'exposant double : celui de " + M("M") + " est la moitié de " + 2 * m + "."), TX(k * k + "*x^" + m, "Le coefficient de " + M("M") + " est le nombre dont le carré vaut " + k * k + ".")] }); },
() => { const a = R.int(2, 6), b = R.int(2, 8), m = R.int(1, 2), n = R.int(1, 3), L = X1(b, { x: n });
return Qx("Simplifie : " + M("\\frac{" + a * b + "x^{" + (m + n) + "}}{" + a + "x^{" + m + "}}") + ".", L, M(a * b + " : " + a + " = " + b) + " et " + M("x^{" + (m + n) + " - " + m + "} = x^{" + n + "}") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "quotient", guide: [GS("Divise les coefficients :", b, M(b) + "."), GS("Exposant de " + M("x") + " (on soustrait) :", n, M((m + n) + " - " + m + " = " + n) + "."), GX("Écris le résultat :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a * b - a + "*x^" + n, "On divise les coefficients, on ne les soustrait pas."), TX(b + "*x^" + (m + n), "Pour diviser, on soustrait les exposants : " + M((m + n) + " - " + m + " = " + n) + "."), TX(a * b + "*x^" + n, "Divise aussi les coefficients : " + M(a * b + " \\div " + a + " = " + b) + ".")] }); },
],
};


const PAR = {
1: [
() => { const a = R.int(2, 9), b = R.int(2, 6), L = norm([[1 + b, { x: 1 }], [-a, {}]]);
return Qx("Supprime les parenthèses et réduis : " + M("x - (" + a + " - " + b + "x)") + ".", L, "Le « − » devant la parenthèse change le signe de chaque terme : " + M("x - " + a + " + " + b + "x = " + tex(L)) + ".",
{ ...red, ctx: "moins", guide: [GX("Enlève la parenthèse en changeant les signes à l'intérieur (sans réduire) :", "x-" + a + "+" + b + "*x", M("x - " + a + " + " + b + "x") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX("x-" + a + "-" + b + "*x", "Le « − » devant la parenthèse change le signe de <b>tous</b> les termes : " + M("-(-" + b + "x) = +" + b + "x") + ".")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 9), L = norm([[-b, { x: 1 }], [a - c, {}]]);
if (a === c) return PAR[1][1]();
return Qx("Supprime les parenthèses et réduis : " + M(a + " - (" + b + "x + " + c + ")") + ".", L, M(a + " - " + b + "x - " + c + " = " + tex(L)) + ".",
{ ...red, ctx: "moins2", guide: [GX("Enlève la parenthèse (le « − » change les signes) :", a + "-" + b + "*x-" + c, M(a + " - " + b + "x - " + c) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(a + "-" + b + "*x+" + c, "Tous les termes changent de signe : " + M("-(+" + c + ") = -" + c) + ".")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 9); if (a === c || b === d) return PAR[1][2]();
const L = norm([[a - c, { x: 1 }], [-b + d, {}]]);
return Qx("Supprime les parenthèses et réduis : " + M("(" + a + "x - " + b + ") - (" + c + "x - " + d + ")") + ".", L, M(a + "x - " + b + " - " + c + "x + " + d + " = " + tex(L)) + ".",
{ ...red, ctx: "deux", guide: [GX("Enlève les parenthèses :", a + "*x-" + b + "-" + c + "*x+" + d, M(a + "x - " + b + " - " + c + "x + " + d) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a - c, { x: 1 }], [-b - d, {}]]), "Le deuxième terme de la parenthèse change aussi de signe : " + M("-(-" + d + ") = +" + d) + ".")] }); },
],
2: [
() => { const [a, b, c, d, e, f] = [R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7), R.int(2, 7)], L = norm([[a + c - e, { a: 1 }], [-b - d + f, { b: 1 }]]);
if (!L.length || L.length < 2) return PAR[2][0]();
return Qx("Réduis : " + M("(" + a + "a - " + b + "b) + (" + c + "a - " + d + "b) - (" + e + "a - " + f + "b)") + ".", L, M(a + "a - " + b + "b + " + c + "a - " + d + "b - " + e + "a + " + f + "b = " + tex(L)) + ".",
{ ...red, ctx: "trois", guide: [GX("Enlève les parenthèses (attention à la dernière) :", a + "*a-" + b + "*b+" + c + "*a-" + d + "*b-" + e + "*a+" + f + "*b", M(a + "a - " + b + "b + " + c + "a - " + d + "b - " + e + "a + " + f + "b") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a + c - e, { a: 1 }], [-b - d - f, { b: 1 }]]), "La dernière parenthèse est précédée d'un « − » : " + M("-(-" + f + "b) = +" + f + "b") + ".")] }); },
() => { const a = R.int(2, 6), b = R.int(2, 9), c = R.int(2, 9), d = R.int(2, 6), L = norm([[-a + 1 + d, { x: 1 }], [b - c, {}]]);
if (b === c || -a + 1 + d === 0) return PAR[2][1]();
return Qx("Réduis : " + M("-(" + a + "x - " + b + ") - (" + c + " - x) + " + d + "x") + ".", L, M("-" + a + "x + " + b + " - " + c + " + x + " + d + "x = " + tex(L)) + ".",
{ ...red, ctx: "opposes", guide: [GX("Enlève les parenthèses :", "-" + a + "*x+" + b + "-" + c + "+x+" + d + "*x", M("-" + a + "x + " + b + " - " + c + " + x + " + d + "x") + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[-a - 1 + d, { x: 1 }], [b - c, {}]]), M("-(" + c + " - x) = -" + c + " + x") + " : le « − x » devient « + x ».")] }); },
() => { const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 6), L = norm([[-a, { x: 1 }], [-b, { y: 1 }], [c, {}]]);
return Qx("Écris l'opposé de " + M(a + "x + " + b + "y - " + c) + " sans parenthèses.", L, M("-(" + a + "x + " + b + "y - " + c + ") = " + tex(L)) + " : chaque terme change de signe.",
{ ...red, ctx: "oppose", guide: [GX("Change le signe de chaque terme :", L, M(tex(L)) + ".", "reduced")], traps: [TX("-" + a + "*x+" + b + "*y-" + c, "Tous les termes changent de signe, pas seulement le premier.")] }); },
],
3: [
() => { const a = R.int(3, 7), b = R.int(2, 5), c = R.int(2, 5), L = norm([[a - b - 1, { a: 1 }], [2, { b: 1 }]]);
if (a - b - 1 === 0) return PAR[3][0]();
return Qx("Réduis : " + M(a + "a - [" + b + "a - b + (a - b)]") + ".", L, "D'abord la parenthèse dans le crochet : " + M(b + "a - b + a - b = " + (b + 1) + "a - 2b") + ". Puis " + M(a + "a - (" + (b + 1) + "a - 2b) = " + tex(L)) + ".",
{ ...red, ctx: "crochets", guide: [GX("Réduis l'intérieur du crochet :", (b + 1) + "*a-2*b", M((b + 1) + "a - 2b") + ".", "reduced"), GX("Enlève le crochet (précédé d'un « − ») et réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a - b - 1, { a: 1 }], [-2, { b: 1 }]]), "Le crochet est précédé d'un « − » : " + M("-(-2b) = +2b") + ".")] }); },
() => { const k = R.int(2, 9), L = norm([[1, { x: 1 }], [-k, {}]]);
return Qx("Simplifie : " + M("x - (x - (x - " + k + "))") + ".", L, "De l'intérieur vers l'extérieur : " + M("x - (x - x + " + k + ") = x - " + k) + ".",
{ ...red, ctx: "emboite", guide: [GX("Simplifie la parenthèse intérieure " + M("x - (x - " + k + ")") + " :", String(k), M("x - x + " + k + " = " + k) + "."), GX("Puis " + M("x - " + k) + " :", L, M(tex(L)) + ".", "reduced")],
traps: [TX("x+" + k, "Compte les « − » : la parenthèse intérieure donne " + M(k) + ", puis " + M("x - " + k) + ".")] }); },
() => { const a = R.int(2, 5), b = R.int(2, 9), c = R.int(2, 5), d = R.int(2, 9), w = pk(["Sam", "Inès", "Yanis"]), L = norm([[a - c, { x: 1 }], [-b + d, {}]]);
if (a === c || b === d) return PAR[3][2]();
return Qx(w + " écrit : « " + M("(" + a + "x - " + b + ") - (" + c + "x - " + d + ") = " + a + "x - " + b + " - " + c + "x - " + d) + " ». Trouve l'erreur, puis donne le résultat réduit correct.", L,
"Erreur : le « − » devant la parenthèse change aussi le signe de " + M("-" + d) + ". " + M(a + "x - " + b + " - " + c + "x + " + d + " = " + tex(L)) + ".",
{ ...red, ctx: "erreur", guide: [GX("Réécris sans parenthèses, correctement :", a + "*x-" + b + "-" + c + "*x+" + d, M(a + "x - " + b + " - " + c + "x + " + d) + "."), GX("Réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a - c, { x: 1 }], [-b - d, {}]]), "C'est le résultat de " + w + " : " + M("-(-" + d + ") = +" + d) + ".")] }); },
],
};


const DIS = {
1: [
() => { const k = R.int(2, 9), a = R.int(2, 7), b = nz(-9, 9), L = sc(k, lin(a, b));
return Qx("Développe : " + M(k + "(" + tex(lin(a, b)) + ")") + ".", L, "On multiplie chaque terme par " + k + " : " + M(k + " \\cdot " + a + "x " + sg(b) + " " + k + " \\cdot " + Math.abs(b) + " = " + tex(L)) + ".",
{ ...red, ctx: "simple", fig: FIG.rectFig(10, 4, a + "x " + sg(b) + " " + Math.abs(b), String(k)), guide: [GX("Multiplie " + k + " par " + M(a + "x") + " :", X1(k * a), M(k * a + "x") + ".", "reduced"), GX("Multiplie " + k + " par " + M(b) + ", puis écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[k * a, { x: 1 }], [b, {}]]), "Il faut multiplier les deux termes par " + k + ", aussi " + M(b) + ".")] }); },
() => { const k = -R.int(2, 9), a = R.int(2, 7), b = -R.int(2, 9), L = sc(k, lin(a, b));
return Qx("Développe : " + M(k + "(" + tex(lin(a, b)) + ")") + ".", L, M(k + " \\cdot " + a + "x = " + k * a + "x") + " et " + M(k + " \\cdot (" + b + ") = " + k * b) + " : " + M(tex(L)) + ".",
{ ...red, ctx: "negatif", guide: [GX("Multiplie " + M(k) + " par " + M(a + "x") + " :", X1(k * a), M(k * a + "x") + ".", "reduced"), GX("Multiplie " + M(k) + " par " + M(b) + " (moins fois moins…), écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[k * a, { x: 1 }], [-k * b, {}]]), "Signe : " + M("(" + k + ") \\cdot (" + b + ") = +" + k * b) + " (moins fois moins donne plus).")] }); },
() => { const a = R.int(2, 6), b = nz(-9, 9), v = pk(["x", "a"]), L = mulP(X1(1, { [v]: 1 }), lin(a, b, v));
return Qx("Développe : " + M(v + "(" + tex(lin(a, b, v)) + ")") + ".", L, M(v + " \\cdot " + a + v + " = " + a + v + "^2") + " et " + M(v + " \\cdot " + b + " = " + b + v) + " : " + M(tex(L)) + ".",
{ ...red, ctx: "lettre", guide: [GX("Multiplie " + M(v) + " par " + M(a + v) + " :", X1(a, { [v]: 2 }), M(a + v + "^2") + ".", "reduced"), GX("Puis " + M(v) + " par " + M(b) + " ; écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a, { [v]: 1 }], [b, { [v]: 1 }]]), M(v + " \\cdot " + a + v + " = " + a + v + "^2") + " (deux " + M(v) + " multipliés).")] }); },
],
2: [
() => { const a = nz(-7, 7), b = nz(-7, 7); if (a + b === 0) return DIS[2][0](); const L = mulP(lin(1, a), lin(1, b));
return Qx("Développe et réduis : " + M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ")") + ".", L, "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : " + M("x^2 " + sg(b) + " " + Math.abs(b) + "x " + sg(a) + " " + Math.abs(a) + "x " + sg(a * b) + " " + Math.abs(a * b) + " = " + tex(L)) + ".",
{ ...red, ctx: "double", guide: [GX("Développe sans réduire (4 produits) :", L, M("x^2 " + sg(b) + " " + Math.abs(b) + "x " + sg(a) + " " + Math.abs(a) + "x " + sg(a * b) + " " + Math.abs(a * b)) + "."), GX("Réduis les termes en " + M("x") + " :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[1, { x: 2 }], [a * b, {}]]), "Il manque les produits « croisés » : " + M("x \\cdot (" + b + ")") + " et " + M(a + " \\cdot x") + "."), TX(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a + b, {}]]), "Le terme constant est un produit : " + M(a + " \\cdot (" + b + ") = " + a * b) + ".")] }); },
() => { const a = R.int(2, 5), b = nz(-6, 6), c = R.int(2, 5), d = nz(-6, 6); const L = mulP(lin(a, b), lin(c, d)); if (L.length < 3) return DIS[2][1]();
return Qx("Développe et réduis : " + M("(" + tex(lin(a, b)) + ")(" + tex(lin(c, d)) + ")") + ".", L, M(a * c + "x^2 " + sg(a * d) + " " + Math.abs(a * d) + "x " + sg(b * c) + " " + Math.abs(b * c) + "x " + sg(b * d) + " " + Math.abs(b * d) + " = " + tex(L)) + ".",
{ ...red, ctx: "double2", fig: FIG.rectFig(10, 6, tex(lin(c, d)).replace(/\\/g, ""), tex(lin(a, b)).replace(/\\/g, "")), guide: [GX("Premier terme × premier terme :", X1(a * c, { x: 2 }), M(a * c + "x^2") + ".", "reduced"), GX("Les deux produits croisés, réduits :", X1(a * d + b * c), M(a * d + b * c + "x") + ".", "reduced"), GX("Le tout, réduit :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a * c, { x: 2 }], [b * d, {}]]), "Il manque les produits croisés (" + M(a + "x \\cdot (" + d + ")") + " et " + M(b + " \\cdot " + c + "x") + ").")] }); },
() => { const k = R.int(2, 4), a = R.int(2, 5), b = nz(-5, 5), c = nz(-6, 6), P2 = norm([[a, { x: 2 }], [b, { x: 1 }], [c, {}]]), L = mulP(X1(k), P2);
return Qx("Développe : " + M(k + "x(" + tex(P2) + ")") + ".", L, "Chaque terme multiplié par " + M(k + "x") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "trinome", guide: [GX(M(k + "x \\cdot " + a + "x^2") + " = ?", X1(k * a, { x: 3 }), M(k * a + "x^3") + ".", "reduced"), GX("Écris le développement complet :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[k * a, { x: 3 }], [b, { x: 1 }], [c, {}]]), "Les trois termes sont multipliés par " + M(k + "x") + ".")] }); },
],
3: [
() => { const [a, b, c, d] = [nz(-5, 5), nz(-5, 5), nz(-5, 5), nz(-5, 5)], L = addP(mulP(lin(1, a), lin(1, b)), neg(mulP(lin(1, c), lin(1, d)))); if (L.length < 2) return DIS[3][0]();
return Qx("Développe et réduis : " + M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ") - (" + tex(lin(1, c)) + ")(" + tex(lin(1, d)) + ")") + ".", L, "Premier produit : " + M(tex(mulP(lin(1, a), lin(1, b))))+ ". Deuxième : " + M(tex(mulP(lin(1, c), lin(1, d)))) + ", à soustraire en entier (parenthèses !). Résultat : " + M(tex(L)) + ".",
{ ...red, ctx: "difference", guide: [GX("Développe le premier produit :", mulP(lin(1, a), lin(1, b)), M(tex(mulP(lin(1, a), lin(1, b)))) + ".", "reduced"), GX("Développe le deuxième :", mulP(lin(1, c), lin(1, d)), M(tex(mulP(lin(1, c), lin(1, d)))) + ".", "reduced"), GX("Soustrais le deuxième en entier et réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(addP(mulP(lin(1, a), lin(1, b)), neg(mulP(lin(1, c), lin(1, d))).map(([c0, v], i) => i === 0 ? [c0, v] : [-c0, v])), "Le « − » s'applique à tout le deuxième produit : mets-le entre parenthèses avant de changer les signes.")] }); },
() => { const a = R.int(2, 4), k = R.int(2, 5), m = R.int(2, 6), L = addP(mulP(X1(1), lin(a, -1)), neg(sc(k, norm([[1, { x: 2 }], [m, {}]]))));
return Qx("Développe et réduis : " + M("x(" + a + "x - 1) - " + k + "(x^2 + " + m + ")") + ".", L, M(a + "x^2 - x - " + k + "x^2 - " + k * m + " = " + tex(L)) + ".",
{ ...red, ctx: "deuxdev", guide: [GX("Développe " + M("x(" + a + "x - 1)") + " :", mulP(X1(1), lin(a, -1)), M(a + "x^2 - x") + ".", "reduced"), GX("Développe " + M("-" + k + "(x^2 + " + m + ")") + " :", neg(sc(k, norm([[1, { x: 2 }], [m, {}]]))), M("-" + k + "x^2 - " + k * m) + ".", "reduced"), GX("Réduis le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(addP(mulP(X1(1), lin(a, -1)), neg(X1(k, { x: 2 })), [[m, {}]]), "Le " + M("-" + k) + " multiplie aussi " + M(m) + " : " + M("-" + k + " \\cdot " + m + " = -" + k * m) + ".")] }); },
() => { const a = R.int(1, 3), b = nz(-4, 4), c = R.int(1, 3), d = nz(-4, 4), e = nz(-5, 5), P2 = norm([[c, { x: 2 }], [d, { x: 1 }], [e, {}]]), L = mulP(lin(a, b), P2);
return Qx("Développe et réduis : " + M("(" + tex(lin(a, b)) + ")(" + tex(P2) + ")") + ".", L, "6 produits, puis on réduit : " + M(tex(L)) + ".",
{ ...red, ctx: "degre3", guide: [GX("Multiplie " + M(tex(lin(a, b).slice(0, 1))) + " par chaque terme de la deuxième parenthèse :", mulP(lin(a, 0), P2), M(tex(mulP(lin(a, 0), P2))) + ".", "reduced"), GX("Puis " + M(b) + " par chaque terme ; additionne et réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a * c, { x: 3 }], [b * e, {}]]), "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : 6 produits.")] }); },
],
};


const IDR = {
1: [
() => { const a = R.int(2, 9), L = mulP(lin(1, a), lin(1, a));
return Qx("Développe : " + M("(x + " + a + ")^2") + ".", L, M("(a + b)^2 = a^2 + 2ab + b^2") + " : " + M("x^2 + 2 \\cdot x \\cdot " + a + " + " + a + "^2 = " + tex(L)) + ".",
{ ...red, ctx: "plus", guide: [GX("Carré du premier terme :", X1(1, { x: 2 }), M("x^2") + ".", "reduced"), GX("Double produit " + M("2 \\cdot x \\cdot " + a) + " :", X1(2 * a), M(2 * a + "x") + ".", "reduced"), GX("Écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX("x^2+" + a * a, "Il manque le double produit " + M("2 \\cdot x \\cdot " + a + " = " + 2 * a + "x") + " : " + M("(x + " + a + ")^2 = (x + " + a + ")(x + " + a + ")") + "."), TX("x^2+" + a + "*x+" + a * a, "Le terme du milieu est le <b>double</b> produit : " + M(2 * a + "x") + ".")] }); },
() => { const a = R.int(2, 9), L = mulP(lin(1, -a), lin(1, -a));
return Qx("Développe : " + M("(x - " + a + ")^2") + ".", L, M("(a - b)^2 = a^2 - 2ab + b^2") + " : " + M(tex(L)) + ".",
{ ...red, ctx: "moins", guide: [GX("Double produit (avec son signe) :", X1(-2 * a), M("-" + 2 * a + "x") + ".", "reduced"), GX("Écris le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX("x^2-" + a * a, "Il manque le double produit, et " + M("(-" + a + ")^2 = +" + a * a) + "."), TX("x^2-" + 2 * a + "*x-" + a * a, "Le dernier terme est un carré : " + M("(-" + a + ")^2 = +" + a * a) + ".")] }); },
() => { const a = R.int(2, 9), L = norm([[1, { x: 2 }], [-a * a, {}]]);
return Qx("Développe : " + M("(x + " + a + ")(x - " + a + ")") + ".", L, M("(a + b)(a - b) = a^2 - b^2") + " : " + M(tex(L)) + " (les produits croisés s'annulent).",
{ ...red, ctx: "diff", guide: [GX("Développe et réduis (les termes en " + M("x") + " s'annulent) :", L, M("x^2 - " + a + "x + " + a + "x - " + a * a + " = " + tex(L)) + ".", "reduced")],
traps: [TX("x^2+" + a * a, M(a + " \\cdot (-" + a + ") = -" + a * a) + " : le résultat est une différence de carrés.")] }); },
],
2: [
() => { const b = R.int(2, 5), a = R.int(1, 7), L = mulP(lin(b, a), lin(b, a));
return Qx("Développe : " + M("(" + b + "x + " + a + ")^2") + ".", L, M("(" + b + "x)^2 + 2 \\cdot " + b + "x \\cdot " + a + " + " + a + "^2 = " + tex(L)) + ".",
{ ...red, ctx: "coef", guide: [GX("Carré du premier terme " + M("(" + b + "x)^2") + " :", X1(b * b, { x: 2 }), M(b * b + "x^2") + " (le coefficient aussi est au carré).", "reduced"), GX("Double produit :", X1(2 * a * b), M(2 * a * b + "x") + ".", "reduced"), GX("Le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[b, { x: 2 }], [2 * a * b, { x: 1 }], [a * a, {}]]), M("(" + b + "x)^2 = " + b * b + "x^2") + " : le coefficient est aussi au carré."), TX(norm([[b * b, { x: 2 }], [a * a, {}]]), "Il manque le double produit.")] }); },
() => { const a = R.int(1, 4), b = R.int(2, 5), L = mulP(norm([[a, { a: 1 }], [-b, { b: 1 }]]), norm([[a, { a: 1 }], [-b, { b: 1 }]]));
return Qx("Développe : " + M("(" + (a > 1 ? a : "") + "a - " + b + "b)^2") + ".", L, M(tex(L)) + ".",
{ ...red, ctx: "deuxlettres", guide: [GX("Double produit " + M("2 \\cdot " + (a > 1 ? a : "") + "a \\cdot " + b + "b") + " (avec le signe) :", X1(-2 * a * b, { a: 1, b: 1 }), M("-" + 2 * a * b + "ab") + ".", "reduced"), GX("Le tout :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[a * a, { a: 2 }], [-b * b, { b: 2 }]]), "Ce n'est pas une différence de carrés : " + M("(a - b)^2 = a^2 - 2ab + b^2") + ".")] }); },
() => { const b = R.int(2, 6), a = R.int(1, 9), L = norm([[b * b, { x: 2 }], [-a * a, {}]]);
return Qx("Développe : " + M("(" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".", L, M("(" + b + "x)^2 - " + a + "^2 = " + tex(L)) + ".",
{ ...red, ctx: "diff2", guide: [GX(M("(" + b + "x)^2") + " = ?", X1(b * b, { x: 2 }), M(b * b + "x^2") + ".", "reduced"), GX("Le résultat :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[b, { x: 2 }], [-a * a, {}]]), M("(" + b + "x)^2 = " + b * b + "x^2") + ".")] }); },
],
3: [
() => { const a = R.int(2, 7), b = R.int(2, 7), L = addP(mulP(lin(1, a), lin(1, a)), neg(mulP(lin(1, -b), lin(1, -b))));
return Qx("Développe et réduis : " + M("(x + " + a + ")^2 - (x - " + b + ")^2") + ".", L, M("x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + 2 * b + "x + " + b * b + ") = " + tex(L)) + ".",
{ ...red, ctx: "diffcarres", guide: [GX("Développe " + M("(x - " + b + ")^2") + " :", mulP(lin(1, -b), lin(1, -b)), M(tex(mulP(lin(1, -b), lin(1, -b)))) + ".", "reduced"), GX("Soustrais-le en entier et réduis :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(addP(mulP(lin(1, a), lin(1, a)), [[-1, { x: 2 }], [-2 * b, { x: 1 }], [b * b, {}]]), "Le « − » change tous les signes de " + M("(x - " + b + ")^2") + " développé.")] }); },
() => { const a = R.int(2, 9), c = pk([1, 2, 3]);
return Qn("Complète : " + M("(x + \\ldots)^2 = x^2 + " + 2 * a + "x + \\ldots") + ". Quel nombre manque dans la parenthèse ?", a, "Le double produit " + M("2 \\cdot x \\cdot ? = " + 2 * a + "x") + " donne " + M(a) + " ; le dernier terme est " + M(a + "^2 = " + a * a) + ".",
{ ctx: "completer", guide: [GS("Double produit : " + M("2 \\cdot ? = " + 2 * a) + ". Le nombre ?", a, M(a) + ".")], traps: [{ v: 2 * a, m: "Le terme du milieu est le <b>double</b> produit : divise " + 2 * a + " par 2." }, { v: a * a, m: "C'est le dernier terme (" + M(a + "^2") + "), pas le nombre de la parenthèse." }] }); },
() => { const n = pk([31, 41, 51, 61, 71, 99, 101, 49, 59]), v = n * n, r = Math.round(n / 10) * 10, d = n - r;
return Qn("Calcule mentalement " + M(n + "^2") + " avec une identité remarquable.", v, M("(" + r + (d < 0 ? " - " : " + ") + Math.abs(d) + ")^2 = " + r * r + (d < 0 ? " - " : " + ") + 2 * r * Math.abs(d) + " + " + d * d + " = " + v) + ".",
{ ctx: "mental", guide: [GS("Écris " + n + " comme " + r + (d < 0 ? " − " : " + ") + Math.abs(d) + ". Calcule " + M(r + "^2") + ".", r * r, M(r * r) + "."), GS("Double produit " + M("2 \\cdot " + r + " \\cdot " + Math.abs(d)) + " :", 2 * r * Math.abs(d), M(2 * r * Math.abs(d)) + "."), GS("Résultat :", v, M(r * r + (d < 0 ? " - " : " + ") + 2 * r * Math.abs(d) + " + " + d * d + " = " + v) + ".")],
traps: [{ v: r * r + d * d, m: "Il manque le double produit " + M("2 \\cdot " + r + " \\cdot " + Math.abs(d)) + "." }] }); },


() => { let a, b, m, n, v; do { a = R.int(2, 6); b = R.int(2, 5); [m, n] = pk([[3, 2], [2, 3], [5, 2], [5, 3], [7, 2], [7, 3], [6, 5], [3, 5], [2, 7]]); v = a * a * m - b * b * n; } while (Math.abs(v) < 2);
const A = a + "\\sqrt{" + m + "}", B = b + "\\sqrt{" + n + "}";
return Qn("Calcule avec une identité remarquable : " + M("(" + A + " - " + B + ")(" + A + " + " + B + ")") + ".", v,
M("(" + A + ")^2 - (" + B + ")^2 = " + a * a + " \\cdot " + m + " - " + b * b + " \\cdot " + n + " = " + a * a * m + " - " + b * b * n + " = " + v) + ".",
{ ctx: "racines", guide: [GS("C'est " + M("(u - v)(u + v) = u^2 - v^2") + ". Calcule " + M("(" + A + ")^2") + " :", a * a * m, M(a + "^2 \\cdot " + m + " = " + a * a * m) + "."), GS("Calcule " + M("(" + B + ")^2") + " :", b * b * n, M(b + "^2 \\cdot " + n + " = " + b * b * n) + "."), GS("Résultat :", v, M(a * a * m + " - " + b * b * n + " = " + v) + ".")],
traps: [{ v: a * a * m + b * b * n, m: "C'est une <b>différence</b> de carrés : " + M("u^2 - v^2") + "." }, { v: a * m - b * n, m: M("(" + A + ")^2 = " + a + "^2 \\cdot (\\sqrt{" + m + "})^2") + " : le " + a + " est aussi élevé au carré." }].filter((t) => t.v !== v) }); },
],
};










const prod = { form: "product" };
const fxe = (a) => "(x" + (a < 0 ? "" : "+") + a + ")";
const fxp = (a) => "x" + (a < 0 ? " - " + -a : " + " + a);
const fpq = (v) => (v < 0 ? "(" + v + ")" : String(v));
const trinT = (s, p) => tex(norm([[1, { x: 2 }], [s, { x: 1 }], [p, {}]]));
const FAC = {
1: [
() => { const g = R.int(2, 6), a = R.int(2, 5), b = R.int(1, 7) * pk([1, -1]); if (gcd2(a, Math.abs(b)) !== 1) return FAC[1][0]();
const e = g + "*(" + a + "*x" + (b < 0 ? "" : "+") + b + ")";
return Qx("Factorise (mise en évidence) : " + M(g * a + "x " + sg(b) + " " + Math.abs(g * b)) + ".", e, "Le plus grand facteur commun est " + M(g) + " : " + M(g + "(" + a + "x " + sg(b) + " " + Math.abs(b) + ")") + ".",
{ ...prod, ctx: "nombre", guide: [GS("Plus grand facteur commun de " + M(g * a) + " et " + M(Math.abs(g * b)) + " ?", g, M(g) + "."), GX("Écris " + M(g + "(\\ldots)") + " :", e, M(g + "(" + a + "x " + sg(b) + " " + Math.abs(b) + ")") + ". Vérifie en développant.", "product")],
traps: [TX(g + "*(" + a + "*x" + (b < 0 ? "" : "+") + g * b + ")", "Divise <b>chaque</b> terme par " + M(g) + " : " + M(Math.abs(g * b) + " \\div " + g + " = " + Math.abs(b)) + "."), TX(g + "*(" + g * a + "*x" + (b < 0 ? "" : "+") + b + ")", "Divise <b>chaque</b> terme par " + M(g) + " : " + M(g * a + "x \\div " + g + " = " + a + "x") + ".")] }); },
() => { const a = R.int(2, 6), b = nz(-9, 9), g = gcd2(a, Math.abs(b)), e = g + "*x*(" + a / g + "*x" + (b < 0 ? "" : "+") + b / g + ")";
return Qx("Factorise au maximum : " + M(tex(norm([[a, { x: 2 }], [b, { x: 1 }]]))) + ".", e, "Facteur commun " + M((g > 1 ? g : "") + "x") + " : " + M((g > 1 ? g : "") + "x(" + tex(lin(a / g, b / g)) + ")") + ".",
{ ...prod, ctx: "lettre", guide: [GX("Quel est le facteur commun (nombre et lettre) ?", (g > 1 ? g + "*" : "") + "x", M((g > 1 ? g : "") + "x") + "."), GX("Écris la factorisation :", e, M((g > 1 ? g : "") + "x(" + tex(lin(a / g, b / g)) + ")") + ".", "product")],
traps: [TX((g > 1 ? g + "*" : "") + "x*(" + a / g + "*x^2" + (b < 0 ? "" : "+") + b / g + ")", "Mettre " + M("x") + " en évidence retire un " + M("x") + " de chaque terme : " + M("x^2") + " devient " + M("x") + "."), TX((g > 1 ? g + "*" : "") + "x*(" + a / g + "*x" + (b < 0 ? "" : "+") + b / g + "*x)", "Le " + M("x") + " mis en évidence ne reste plus dans le deuxième terme.")] }); },

() => { const a = R.int(2, 6), e = "(x-" + a + ")*(x+" + a + ")";
return Qx("Factorise : " + M("x^2 - " + a * a) + ".", e, M("a^2 - b^2 = (a - b)(a + b)") + " : " + M("x^2 - " + a + "^2 = (x - " + a + ")(x + " + a + ")") + ".",
{ ...prod, ctx: "diffcarres", guide: [GS(M(a * a) + " est le carré de quel nombre ?", a, M(a + "^2 = " + a * a) + "."), GX("Applique " + M("a^2 - b^2 = (a - b)(a + b)") + " :", e, M("(x - " + a + ")(x + " + a + ")") + ".", "product")],
traps: [TX("(x-" + a + ")^2", M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : ce n'est pas la même chose."), TX("(x-" + a * a + ")*(x+1)", "Cherche le nombre dont le carré vaut " + M(a * a) + " : c'est " + M(a) + ".")] }); },

() => { const a = R.int(1, 5), s = pk([1, -1]), e = "(x" + (s > 0 ? "+" : "-") + a + ")^2";
return Qx("Factorise : " + M("x^2 " + sg(s) + " " + 2 * a + "x + " + a * a) + ".", e, "C'est un carré parfait : " + M("x^2 " + sg(s) + " 2 \\cdot x \\cdot " + a + " + " + a + "^2 = (x " + sg(s) + " " + a + ")^2") + ".",
{ ...prod, ctx: "carre", guide: [GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Vérifie le double produit (" + M(2 * a + "x") + ") et écris le carré :", e, M("(x " + sg(s) + " " + a + ")^2") + ".", "product")],
traps: [TX("(x-" + a + ")*(x+" + a + ")", "Ça, c'est " + M("x^2 - " + a * a) + ". Ici il y a un double produit : c'est un carré."), TX("(x" + (s > 0 ? "-" : "+") + a + ")^2", "Le signe du double produit (" + M((s > 0 ? "+" : "-") + 2 * a + "x") + ") est celui de la parenthèse.")] }); },

() => { const a = R.int(2, 6), w = camarade(), v = R.rand() < 0.5;
if (v) { const e = "(x-" + a + ")*(x+" + a + ")";
return Qx(w + " écrit : « " + M("x^2 - " + a * a + " = (x - " + a + ")^2") + " ». Trouve l'erreur, puis factorise correctement " + M("x^2 - " + a * a) + ".", e,
"Erreur : " + M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " (il y a un terme en " + M("x") + " et le dernier terme est positif). " + M("x^2 - " + a * a) + " est une différence de deux carrés : " + M("(x - " + a + ")(x + " + a + ")") + ".",
{ ...prod, ctx: "erreur-id", guide: [GS("Développe la réponse de " + w + ", " + M("(x - " + a + ")^2") + " : coefficient de " + M("x") + " ?", -2 * a, M(-2 * a + "x") + " : ce n'est donc pas " + M("x^2 - " + a * a) + "."), GX("La bonne factorisation de " + M("x^2 - " + a * a) + " :", e, M("(x - " + a + ")(x + " + a + ")") + ".", "product")],
traps: [TX("(x-" + a + ")^2", "C'est la réponse de " + w + " : développe-la, tu n'obtiens pas " + M("x^2 - " + a * a) + ".")] }); }
const e = "(x+" + a + ")^2";
return Qx(w + " écrit : « " + M("x^2 + " + 2 * a + "x + " + a * a + " = (x + " + a + ")(x - " + a + ")") + " ». Trouve l'erreur, puis factorise correctement.", e,
"Erreur : " + M("(x + " + a + ")(x - " + a + ") = x^2 - " + a * a) + ", le terme en " + M("x") + " a disparu. Ici il y a un double produit " + M(2 * a + "x = 2 \\cdot x \\cdot " + a) + " : c'est un carré parfait, " + M("(x + " + a + ")^2") + ".",
{ ...prod, ctx: "erreur-id", guide: [GS("Développe la réponse de " + w + " : que vaut le terme constant ?", -a * a, M("-" + a * a) + " : au lieu de " + M("+" + a * a) + "."), GX("La bonne factorisation :", e, M("(x + " + a + ")^2") + ".", "product")],
traps: [TX("(x+" + a + ")*(x-" + a + ")", "C'est la réponse de " + w + " : développe-la pour voir l'erreur.")] }); },

() => { const k = pk([2, 3, 5]), a = R.int(1, 3), e = k + "*(x-" + a + ")*(x+" + a + ")";
return Qx("Factorise au maximum : " + M(k + "x^2 - " + k * a * a) + ".", e, "D'abord le facteur commun " + M(k) + " : " + M(k + "(x^2 - " + a * a + ")") + ". Puis " + M("x^2 - " + a * a) + " est une différence de carrés : " + M(k + "(x - " + a + ")(x + " + a + ")") + ".",
{ ...prod, minFactors: 2, ctx: "maximal1", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2-" + a * a + ")", M(k + "(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise encore la parenthèse :", e, M(k + "(x - " + a + ")(x + " + a + ")") + ".", "product")],
traps: [TX(k + "*(x^2-" + a * a + ")", "Ce n'est pas fini : " + M("x^2 - " + a * a) + " se factorise encore."), TX("(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M(k) + " mis en évidence au début.")] }); },
],
2: [
() => { const a = R.int(2, 5), c = nz(-4, 4), b = nz(-6, 6), e = "(" + a + "*x" + (b < 0 ? "" : "+") + b + ")*(" + c + "*x-1)";
if (Math.abs(c) === 1) return FAC[2][0]();
return Qx("Factorise : " + M(c + "x(" + tex(lin(a, b)) + ") - (" + tex(lin(a, b)) + ")") + ".", e, "Le facteur commun est la parenthèse " + M("(" + tex(lin(a, b)) + ")") + " : " + M("(" + tex(lin(a, b)) + ")(" + c + "x - 1)") + ".",
{ ...prod, ctx: "parenthese", guide: [GX("Quel est le facteur commun ?", "(" + a + "*x" + (b < 0 ? "" : "+") + b + ")", "La parenthèse " + M("(" + tex(lin(a, b)) + ")") + "."), GX("Que reste-t-il de chaque terme ? Écris le produit :", e, M("(" + tex(lin(a, b)) + ")(" + c + "x - 1)") + " : il reste " + M(c + "x") + " et " + M("-1") + ".", "product")],
traps: [TX("(" + a + "*x" + (b < 0 ? "" : "+") + b + ")*" + c + "*x", "Le deuxième terme est " + M("-1 \\cdot (" + tex(lin(a, b)) + ")") + " : il reste " + M("-1") + ", pas rien.")] }); },


() => { const k = R.int(2, 5), a = R.int(2, 5), b = R.int(1, 7); if (gcd2(a, b) !== 1 || a === b) return FAC[2][1]();
const e = k + "*x^2";
return Qx("On factorise " + M(k * a + "x^3 - " + k * b + "x^2") + " en mettant en évidence le plus grand facteur commun. Quel est ce facteur ?", e, "Le plus grand diviseur commun de " + M(k * a) + " et " + M(k * b) + " est " + M(k) + ", et " + M("x^2") + " divise " + M("x^3") + " et " + M("x^2") + " (le plus petit exposant) : le facteur commun est " + M(k + "x^2") + ", et " + M(k * a + "x^3 - " + k * b + "x^2 = " + k + "x^2(" + a + "x - " + b + ")") + ".",
{ ctx: "lettre2", guide: [GS("Plus grand diviseur commun de " + M(k * a) + " et " + M(k * b) + " ?", k, M(k) + "."), GX("Plus grande puissance de " + M("x") + " commune aux deux termes ?", "x^2", M("x^2") + " (le plus petit exposant)."), GX("Le facteur commun :", e, M(k + "x^2") + " : " + M(k * a + "x^3 - " + k * b + "x^2 = " + k + "x^2(" + a + "x - " + b + ")") + ".")],
traps: [TX(k + "*x", M("x^2") + " est aussi commun aux deux termes : " + M(k * a + "x^3 = " + k + "x^2 \\cdot " + a + "x") + "."), TX("x^2", M(k * a) + " et " + M(k * b) + " ont aussi " + M(k) + " en commun."), TX(k + "*x^3", M("x^3") + " ne divise pas " + M(k * b + "x^2") + " : on prend le plus petit exposant.")] }); },
() => { const b = R.int(2, 6), a = R.int(1, 9), e = "(" + b + "*x-" + a + ")*(" + b + "*x+" + a + ")";
if (gcd2(a, b) !== 1) return FAC[2][2]();
return Qx("Factorise : " + M(b * b + "x^2 - " + a * a) + ".", e, M("(" + b + "x)^2 - " + a + "^2 = (" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".",
{ ...prod, ctx: "diffcarres2", guide: [GX(M(b * b + "x^2") + " est le carré de :", b + "*x", M(b + "x") + "."), GX("Écris la factorisation :", e, M("(" + b + "x - " + a + ")(" + b + "x + " + a + ")") + ".", "product")],
traps: [TX("(" + b * b + "*x-" + a + ")*(x+" + a + ")", M(b * b + "x^2 = (" + b + "x)^2") + " : les deux facteurs commencent par " + M(b + "x") + ".")] }); },

() => { let a, b; do { a = R.int(2, 9); b = R.int(1, 4); } while (gcd2(a, b) !== 1); const bx = (b > 1 ? b : "") + "x", e = "(" + a + "-" + (b > 1 ? b + "*" : "") + "x)*(" + a + "+" + (b > 1 ? b + "*" : "") + "x)";
return Qx("Écris sous forme d'un produit : " + M(a * a + " - " + (b > 1 ? b * b : "") + "x^2") + ".", e, M(a * a + " = " + a + "^2") + " et " + M((b > 1 ? b * b : "") + "x^2 = (" + bx + ")^2") + " : " + M("(" + a + " - " + bx + ")(" + a + " + " + bx + ")") + ".",
{ ...prod, ctx: "diffcarres-inv", guide: [GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Écris " + M("a^2 - b^2 = (a - b)(a + b)") + " avec " + M("a = " + a) + " et " + M("b = " + bx) + " :", e, M("(" + a + " - " + bx + ")(" + a + " + " + bx + ")") + ".", "product")],
traps: [TX("(" + (b > 1 ? b + "*" : "") + "x-" + a + ")*(" + (b > 1 ? b + "*" : "") + "x+" + a + ")", "Développe : " + M("(" + bx + " - " + a + ")(" + bx + " + " + a + ") = " + (b > 1 ? b * b : "") + "x^2 - " + a * a) + ", l'opposé de l'expression. Le premier carré est " + M(a * a) + ".")] }); },

() => { let b, a; do { b = R.int(2, 3); a = R.int(1, 5); } while (gcd2(a, b) !== 1); const s = pk([1, -1]), e = "(" + b + "*x" + (s > 0 ? "+" : "-") + a + ")^2";
return Qx("Factorise : " + M(b * b + "x^2 " + sg(s) + " " + 2 * a * b + "x + " + a * a) + ".", e, M(b * b + "x^2 = (" + b + "x)^2") + ", " + M(a * a + " = " + a + "^2") + " et le double produit " + M("2 \\cdot " + b + "x \\cdot " + a + " = " + 2 * a * b + "x") + " : " + M("(" + b + "x " + sg(s) + " " + a + ")^2") + ".",
{ ...prod, ctx: "carre2", guide: [GX(M(b * b + "x^2") + " est le carré de :", b + "*x", M(b + "x") + "."), GS(M(a * a) + " est le carré de :", a, M(a) + "."), GX("Contrôle le double produit (" + M(2 * a * b + "x") + ") et écris le carré :", e, M("(" + b + "x " + sg(s) + " " + a + ")^2") + ".", "product")],
traps: [TX("(" + b * b + "*x" + (s > 0 ? "+" : "-") + a + ")^2", M("(" + b * b + "x)^2 = " + b ** 4 + "x^2") + " : le premier terme est " + M(b + "x") + "."), TX("(" + b + "*x-" + a + ")*(" + b + "*x+" + a + ")", "Il y a un double produit : c'est un carré, pas une différence de carrés.")] }); },

() => { let a, b; do { a = nz(-7, 7); b = nz(-7, 7); } while (a === b || a + b === 0 || (a > 0 && b > 0));
const e = fxe(a) + "*" + fxe(b);
return Qx("Factorise : " + M(trinT(a + b, a * b)) + ".", e, "On cherche deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : " + M(a) + " et " + M(b) + ". Donc " + M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ")") + ".",
{ ...prod, ctx: "trinome", guide: [GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : donne le plus petit.", Math.min(a, b), M(a) + " et " + M(b) + " : " + M(a + " \\cdot " + par(b) + " = " + a * b) + ", " + M(a + " + " + par(b) + " = " + (a + b)) + "."), GX("Écris la factorisation :", e, M("(" + tex(lin(1, a)) + ")(" + tex(lin(1, b)) + ")") + ".", "product")],
traps: [TX(fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M(a + b) + ".")] }); },

() => { const a = R.int(2, 7), c = R.int(2, 6), s = R.int(2, 7); let p, q; do { p = R.int(1, 6); q = R.int(1, 6); } while (p === q || p * q === p + q);
const want = pk(["diff", "carre", "evid"]);
const items = shuffle([["diff", M("x^2 - " + a * a)], ["carre", M("x^2 + " + 2 * c + "x + " + c * c)], ["evid", M(s + "x^2 + " + s * (p + q) + "x")], ["trin", M(trinT(p + q, p * q))]]);
const k = items.findIndex((it) => it[0] === want) + 1, what = { diff: "une différence de deux carrés", carre: "un carré parfait", evid: "un facteur commun qui contient " + M("x") }[want];
const why = { diff: M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")"), carre: M("x^2 + " + 2 * c + "x + " + c * c + " = (x + " + c + ")^2"), evid: M(s + "x^2 + " + s * (p + q) + "x = " + s + "x(x + " + (p + q) + ")"), trin: M(trinT(p + q, p * q) + " = (x + " + Math.min(p, q) + ")(x + " + Math.max(p, q) + ")") };
return Object.assign(Qn("Quelle méthode ? Laquelle de ces expressions se factorise avec " + what + " ?" + items.map((it, i) => "<br>(" + (i + 1) + ") " + it[1]).join("") + "<br>Écris son numéro.", k,
"C'est " + (want === "evid" ? "la mise en évidence" : "une identité remarquable") + " : (" + k + ") " + why[want] + ". Les autres : " + items.filter((it) => it[0] !== want).map((it) => "(" + (items.indexOf(it) + 1) + ") " + why[it[0]]).join(" ; ") + ".",
{ ctx: "methode", guide: [GS("Repère d'abord la forme : deux termes au carré séparés par « − » (différence), trois termes dont deux carrés (carré parfait), ou un facteur commun. Numéro de l'expression qui se factorise avec " + what + " ?", k, "(" + k + ") : " + why[want] + ".")],
traps: items.map((it, i) => (it[0] === want ? null : TRAP(i + 1, "(" + (i + 1) + ") se factorise autrement : " + why[it[0]] + "."))).filter(Boolean) }), { choix: 4, shownOk: true }); },

() => { const g = R.int(2, 6), a = R.int(2, 5), w = camarade(), e = g + "*x*(" + a + "*x+1)";
return Qx(w + " écrit : « " + M(g * a + "x^2 + " + g + "x = " + g + "x \\cdot " + a + "x") + " ». Trouve l'erreur, puis factorise correctement.", e,
"Erreur : en développant " + M(g + "x \\cdot " + a + "x") + ", on obtient " + M(g * a + "x^2") + " seulement : le deuxième terme a disparu. " + M(g + "x \\div " + g + "x = 1") + " : il reste " + M("1") + " dans la parenthèse. " + M(g * a + "x^2 + " + g + "x = " + g + "x(" + a + "x + 1)") + ".",
{ ...prod, ctx: "erreur-mise", guide: [GS("Que reste-t-il de " + M(g + "x") + " quand on le divise par " + M(g + "x") + " ?", 1, M("1") + " : il ne disparaît pas."), GX("La bonne factorisation :", e, M(g + "x(" + a + "x + 1)") + ".", "product")],
traps: [TX(g + "*x*" + a + "*x", "C'est la réponse de " + w + " : développe-la, le terme " + M(g + "x") + " manque."), TX(g + "*x*(" + a + "*x)", "Il reste " + M("1") + " de " + M(g + "x") + " : " + M(g + "x(" + a + "x + 1)") + ".")] }); },

() => { let a, b; do { a = R.int(1, 5); b = R.int(1, 5); } while (a === b || a * b === a + b); const e = fxe(a) + "*" + fxe(b), T = trinT(a + b, a * b);
return Qx("Factorise " + M(T) + " sous la forme " + M("(x + \\ldots)(x + \\ldots)") + ".", e,
"On cherche deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : " + M(Math.min(a, b)) + " et " + M(Math.max(a, b)) + ". Donc " + M(T + " = (" + fxp(Math.min(a, b)) + ")(" + fxp(Math.max(a, b)) + ")") + ". Contrôle en développant.",
{ ...prod, ctx: "trinome-pos", guide: [GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : le plus petit ?", Math.min(a, b), M(Math.min(a, b)) + " et " + M(Math.max(a, b)) + " : " + M(a + " \\cdot " + b + " = " + a * b) + ", " + M(a + " + " + b + " = " + (a + b)) + "."), GX("Écris la factorisation :", e, M("(" + fxp(Math.min(a, b)) + ")(" + fxp(Math.max(a, b)) + ")") + ".", "product")],
traps: [TX(fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M("+" + (a + b)) + "."), TX(fxe(a * b) + "*" + fxe(1), "Le produit " + M(a * b + " \\cdot 1") + " est juste, mais la somme " + M(a * b + " + 1") + " ne donne pas " + M(a + b) + ".")] }); },
],
3: [
() => { const k = R.int(2, 5), a = R.int(2, 7), e = k + "*(x-" + a + ")*(x+" + a + ")";
return Qx("Factorise au maximum : " + M(k + "x^2 - " + k * a * a) + ".", e, "Mise en évidence de " + M(k) + " : " + M(k + "(x^2 - " + a * a + ")") + ", puis différence de carrés : " + M(k + "(x - " + a + ")(x + " + a + ")") + ".",
{ ...prod, minFactors: 2, ctx: "maximal", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2-" + a * a + ")", M(k + "(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise encore la parenthèse :", e, M(k + "(x - " + a + ")(x + " + a + ")") + ".", "product")],
traps: [TX(k + "*(x-" + a + ")^2", M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + " : ce n'est pas " + M("x^2 - " + a * a) + "."), TX("(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M(k) + " mis en évidence au début.")] }); },
() => { const a = R.int(2, 7), k = pk([1, 2, 3]), e = (k > 1 ? k + "*" : "") + "x*(x-" + a + ")*(x+" + a + ")";
return Qx("Factorise au maximum : " + M((k > 1 ? k : "") + "x^3 - " + k * a * a + "x") + ".", e, "Facteur commun " + M((k > 1 ? k : "") + "x") + " : " + M((k > 1 ? k : "") + "x(x^2 - " + a * a + ") = " + (k > 1 ? k : "") + "x(x - " + a + ")(x + " + a + ")") + ".",
{ ...prod, minFactors: 2, ctx: "cube", guide: [GX("Mets le facteur commun en évidence :", (k > 1 ? k + "*" : "") + "x*(x^2-" + a * a + ")", M((k > 1 ? k : "") + "x(x^2 - " + a * a + ")") + ".", "product"), GX("Factorise la parenthèse :", e, M((k > 1 ? k : "") + "x(x - " + a + ")(x + " + a + ")") + ".", "product")],
traps: [TX((k > 1 ? k + "*" : "") + "x*(x-" + a + ")^2", M("x^2 - " + a * a) + " est une différence de carrés : " + M("(x - " + a + ")(x + " + a + ")") + ", pas un carré."), TX((k > 1 ? k + "*" : "") + "(x-" + a + ")*(x+" + a + ")", "Il manque le facteur " + M("x") + " mis en évidence.")] }); },

() => { const k = R.int(2, 4), a = R.int(1, 6), s = pk([1, -1]), e = k + "*(x" + (s > 0 ? "+" : "-") + a + ")^2";
return Qx("Factorise au maximum : " + M(k + "x^2 " + sg(s) + " " + 2 * k * a + "x + " + k * a * a) + ".", e, "Facteur commun " + M(k) + " : " + M(k + "(x^2 " + sg(s) + " " + 2 * a + "x + " + a * a + ")") + ", puis carré parfait : " + M(k + "(x " + sg(s) + " " + a + ")^2") + ".",
{ ...prod, minFactors: 2, ctx: "maximal-carre", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(x^2" + (s > 0 ? "+" : "-") + 2 * a + "*x+" + a * a + ")", M(k + "(x^2 " + sg(s) + " " + 2 * a + "x + " + a * a + ")") + ".", "product"), GX("Reconnais un carré parfait dans la parenthèse :", e, M(k + "(x " + sg(s) + " " + a + ")^2") + ".", "product")],
traps: [TX(k + "*(x^2" + (s > 0 ? "+" : "-") + 2 * a + "*x+" + a * a + ")", "Ce n'est pas fini : la parenthèse est un carré parfait."), TX("(x" + (s > 0 ? "+" : "-") + a + ")^2", "Il manque le facteur " + M(k) + " mis en évidence.")] }); },

() => { let a, b; do { a = nz(-6, 6); b = R.int(2, 7); } while (Math.abs(a) === b); const e = fxe(a - b) + "*" + fxe(a + b);
return Qx("Factorise au maximum : " + M("(" + fxp(a) + ")^2 - " + b * b) + ". Réduis chaque facteur.", e,
"C'est " + M("A^2 - B^2 = (A - B)(A + B)") + " avec " + M("A = " + fxp(a)) + " et " + M("B = " + b) + " : " + M("(" + fxp(a) + " - " + b + ")(" + fxp(a) + " + " + b + ") = (" + fxp(a - b) + ")(" + fxp(a + b) + ")") + ".",
{ ...prod, minFactors: 2, ctx: "binome-identite", guide: [GS(M(b * b) + " est le carré de :", b, M(b) + "."), GX("Écris " + M("(A - B)(A + B)") + " avec " + M("A = " + fxp(a)) + ", puis réduis chaque parenthèse :", e, M("(" + fxp(a - b) + ")(" + fxp(a + b) + ")") + ".", "product")],
traps: [TX(fxe(a - b * b) + "*" + fxe(a + b * b), "Le nombre à mettre dans les parenthèses est " + M(b) + " (la racine de " + M(b * b) + "), pas " + M(b * b) + "."), TX(fxe(a - b) + "^2", "C'est une différence de deux carrés, pas un carré : " + M("(A - B)(A + B)") + ".")] }); },

() => { let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (a === b || a + b === 0); const k = pk([2, 3, 5]), e = k + "*" + fxe(a) + "*" + fxe(b), P = norm([[k, { x: 2 }], [k * (a + b), { x: 1 }], [k * a * b, {}]]);
return Qx("Factorise au maximum : " + M(tex(P)) + ".", e, "Facteur commun " + M(k) + " : " + M(k + "(" + trinT(a + b, a * b) + ")") + ". Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : " + M(a) + " et " + M(b) + ". Donc " + M(k + "(" + fxp(a) + ")(" + fxp(b) + ")") + ".",
{ ...prod, minFactors: 2, ctx: "trinome-max", guide: [GX("Mets " + M(k) + " en évidence :", k + "*(" + plain(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])) + ")", M(k + "(" + trinT(a + b, a * b) + ")") + ".", "product"), GS("Deux nombres de produit " + M(a * b) + " et de somme " + M(a + b) + " : le plus petit ?", Math.min(a, b), M(a) + " et " + M(b) + "."), GX("Factorisation complète :", e, M(k + "(" + fxp(a) + ")(" + fxp(b) + ")") + ".", "product")],
traps: [TX(k + "*(" + plain(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])) + ")", "Ce n'est pas fini : la parenthèse se factorise encore (somme et produit)."), TX(k + "*" + fxe(-a) + "*" + fxe(-b), "Vérifie les signes en développant : la somme doit être " + M(a + b) + ".")] }); },
],
};


const Pb = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const PROBS = {
litelab: [() => { const k = R.int(2, 6), x = R.int(3, 8), P = 4 * k + 2 * k; const per = 4 * R.int(k + 2, 12) + 2 * k, xs = (per - 2 * k) / 4;
return Pb("Un rectangle a une largeur " + M("x") + " cm et une longueur " + M("x + " + k) + " cm.", [["a) Périmètre pour x = " + x + " (cm)", 4 * x + 2 * k], ["b) Aire pour x = " + x + " (cm²)", x * (x + k)], ["c) Valeur de x pour un périmètre de " + per + " cm", xs]],
["Périmètre : 4x + " + 2 * k + " ; aire : x(x + " + k + ").", "c) Résous 4x + " + 2 * k + " = " + per + "."], "a) " + M("4 \\cdot " + x + " + " + 2 * k + " = " + (4 * x + 2 * k)) + " cm. b) " + M(x + " \\cdot " + (x + k) + " = " + x * (x + k)) + " cm². c) Périmètre " + M("2x + 2(x + " + k + ") = 4x + " + 2 * k) + ", donc " + M("4x + " + 2 * k + " = " + per) + " ; on enlève " + M(2 * k) + " des deux côtés : " + M("4x = " + (per - 2 * k)) + " ; on divise par 4 : " + M("x = " + xs) + ".");  }],
valnum: [() => { const v1 = pk([40, 50, 60]), v2 = 2 * v1;
return Pb("La distance de freinage d'une voiture (en m) est environ " + M("d = \\frac{v^2}{200}") + ", avec " + M("v") + " en km/h.", [["a) d pour v = " + v1 + " km/h (m)", v1 * v1 / 200], ["b) d pour v = " + v2 + " km/h (m)", v2 * v2 / 200], ["c) Si la vitesse double, la distance est multipliée par…", 4]],
["Remplace v par sa valeur, calcule le carré, divise par 200.", "Compare les deux distances."], "a) " + M("\\frac{" + v1 * v1 + "}{200} = " + dec(v1 * v1 / 200)) + " m. b) " + M(dec(v2 * v2 / 200)) + " m. c) 4 : la distance dépend du carré de la vitesse."); }],
reduire: [() => { const x = R.int(4, 8), P = 6 * x - 1, xs = R.int(5, 9);
return Pb("Un triangle a des côtés de longueurs " + M("x") + ", " + M("2x + 1") + " et " + M("3x - 2") + " (en cm).", [["a) Coefficient de x dans le périmètre réduit", 6], ["b) Périmètre pour x = " + x + " (cm)", P], ["c) Valeur de x pour un périmètre de " + (6 * xs - 1) + " cm", xs]],
["Additionne les trois côtés et réduis : 6x − 1.", "c) Résous 6x − 1 = " + (6 * xs - 1) + "."], "a) " + M("x + 2x + 1 + 3x - 2 = 6x - 1") + " : 6. b) " + M("6 \\cdot " + x + " - 1 = " + P) + " cm. c) " + M("6x = " + 6 * xs) + ", " + M("x = " + xs) + "."); }],
monomes: [() => { const x = R.int(2, 4);
return Pb("Un cube a des arêtes de longueur " + M("3x") + " cm.", [["a) Coefficient du volume écrit sous forme de monôme", 27], ["b) Volume pour x = " + x + " (cm³)", 27 * x ** 3], ["c) Coefficient de l'aire totale (6 faces)", 54]],
["Volume : (3x)³ = 27x³.", "Une face : (3x)² = 9x² ; six faces : 54x²."], "a) " + M("(3x)^3 = 27x^3") + ". b) " + M("27 \\cdot " + x + "^3 = " + 27 * x ** 3) + " cm³. c) " + M("6 \\cdot 9x^2 = 54x^2") + "."); }],
parenth: [() => { const a = R.int(4, 7), b = R.int(2, 9), c = R.int(2, 9), x = R.int(3, 8), k = a - 2 - 1, cst = b - c;
if (cst === 0) return PROBS.parenth[0]();
return Pb("On considère " + M("E = " + a + "x - (2x - " + b + ") - (x + " + c + ")") + ".", [["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Valeur de E pour x = " + x, k * x + cst]],
["Chaque « − » devant une parenthèse change les signes à l'intérieur.", "E = " + k + "x " + (cst < 0 ? "− " + -cst : "+ " + cst) + "."], "a) " + M(a + "x - 2x + " + b + " - x - " + c + " = " + tex(lin(k, cst))) + " : " + k + ". b) " + cst + ". c) " + M(k + " \\cdot " + x + (cst < 0 ? " - " + -cst : " + " + cst) + " = " + (k * x + cst)) + "."); }],
distrib: [() => { const a = R.int(2, 6), b = R.int(1, 5), x = R.int(2, 6);
return Pb("Dans un rectangle de " + M("(x + " + a + ")") + " sur " + M("(x + " + b + ")") + ", on retire un carré de côté " + M("x") + ".", [["a) Coefficient de x dans l'aire restante", a + b], ["b) Terme constant", a * b], ["c) Aire restante pour x = " + x, (a + b) * x + a * b]],
["Aire du rectangle : (x + " + a + ")(x + " + b + ") ; retire x².", "Il reste " + (a + b) + "x + " + a * b + "."], "a) " + M("x^2 + " + (a + b) + "x + " + a * b + " - x^2") + " : " + (a + b) + ". b) " + a * b + ". c) " + M((a + b) + " \\cdot " + x + " + " + a * b + " = " + ((a + b) * x + a * b)) + "."); }],
idrem: [() => { const n = R.int(10, 40), m = R.int(20, 60);
return Pb("On remarque que " + M("(n + 1)^2 - n^2 = 2n + 1") + ".", [["a) Calcule (n + 1)² − n² pour n = " + n, 2 * n + 1], ["b) Calcule mentalement 101² − 100²", 201], ["c) Pour quel n a-t-on (n + 1)² − n² = " + (2 * m + 1) + " ?", m]],
["Développe (n + 1)² = n² + 2n + 1.", "c) Résous 2n + 1 = " + (2 * m + 1) + "."], "a) " + M("2 \\cdot " + n + " + 1 = " + (2 * n + 1)) + ". b) " + M("2 \\cdot 100 + 1 = 201") + ". c) " + M("n = " + m) + "."); }],
factor: [() => { const a = pk([53, 54, 56, 61]), b = 100 - a, c = pk([98, 97, 102, 103]), d = 200 - c;
return Pb("Calcul mental avec les identités (sans calculatrice).", [["a) " + a + "² − " + b + "²", a * a - b * b], ["b) " + c + " · " + d, c * d], ["c) 29²", 841]],
["a² − b² = (a − b)(a + b).", c + " · " + d + " = (100 " + (c > 100 ? "+ " : "− ") + Math.abs(c - 100) + ")(100 " + (c > 100 ? "− " : "+ ") + Math.abs(c - 100) + ")."], "a) " + M("(" + a + " - " + b + ")(" + a + " + " + b + ") = " + (a - b) + " \\cdot 100 = " + (a * a - b * b)) + ". b) " + M("100^2 - " + (c - 100) ** 2 + " = " + c * d) + ". c) " + M("(30 - 1)^2 = 900 - 60 + 1 = 841") + "."); }],
};


const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
MON[2].push(() => { let m, n; do { m = R.int(2, 5); n = R.int(2, 5); } while (m * n === m + n); const a = R.int(2, 6), b = R.int(2, 6), w = camarade();
const L = X1(a * b, { x: m + n });
return Qx(w + " écrit : « " + M(a + "x^{" + m + "} \\cdot " + b + "x^{" + n + "} = " + a * b + "x^{" + m * n + "}") + " ». Trouve l'erreur, puis donne le bon produit.", L,
"Erreur : " + M("x^{" + m + "} \\cdot x^{" + n + "}") + " compte " + m + " + " + n + " facteurs " + M("x") + " : on <b>additionne</b> les exposants. " + M(a + " \\cdot " + b + " = " + a * b) + ", donc " + M(tex(L)) + ".",
{ ...red, ctx: "erreur", guide: [GS("Coefficient : " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + "."), GS("Exposant de " + M("x") + " : " + M(m + " + " + n) + " = ?", m + n, M(m + n) + "."), GX("Le bon produit :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(X1(a * b, { x: m * n }), "C'est le résultat de " + w + " : on multiplie les exposants seulement pour une puissance de puissance.")] }); });
DIS[2].push(() => { const k = R.int(2, 7), a = R.int(2, 6), b = R.int(2, 9), L = lin(-k * a, k * b), F = lin(-k * a, -k * b), w = camarade();
return Qx(w + " écrit : « " + M("-" + k + "(" + a + "x - " + b + ") = " + tex(F)) + " ». Trouve l'erreur, puis développe correctement.", L,
"Erreur : le facteur " + M("-" + k) + " multiplie aussi " + M("-" + b) + ", et moins par moins donne plus : " + M("(-" + k + ") \\cdot (-" + b + ") = +" + k * b) + ". Donc " + M(tex(L)) + ".",
{ ...red, ctx: "erreur", guide: [GX("Premier terme : " + M("(-" + k + ") \\cdot " + a + "x") + " = ?", X1(-k * a), M(-k * a + "x") + ".", "reduced"), GS("Deuxième terme : " + M("(-" + k + ") \\cdot (-" + b + ")") + " = ?", k * b, M("+" + k * b) + "."), GX("Le bon développement :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(F, "C'est le résultat de " + w + " : attention au signe du deuxième produit.")] }); });
IDR[2].push(() => { const b = pk([1, 1, 2, 3]), a = R.int(2, 9), s = pk([1, -1]), w = camarade(), bx = (b === 1 ? "" : b) + "x";
const L = norm([[b * b, { x: 2 }], [2 * s * a * b, { x: 1 }], [a * a, {}]]), F = norm([[b * b, { x: 2 }], [a * a, {}]]);
return Qx(w + " écrit : « " + M("(" + bx + (s > 0 ? " + " : " - ") + a + ")^2 = " + tex(F)) + " ». Trouve l'erreur, puis développe correctement.", L,
"Erreur : un carré, c'est un produit : " + M("(" + bx + (s > 0 ? " + " : " - ") + a + ")(" + bx + (s > 0 ? " + " : " - ") + a + ")") + ". Il manque le double produit " + M((s > 0 ? "" : "-") + "2 \\cdot " + bx + " \\cdot " + a + " = " + 2 * s * a * b + "x") + ". Donc " + M(tex(L)) + ".",
{ ...red, ctx: "erreur", guide: [GS("Double produit : " + M("2 \\cdot " + bx + " \\cdot " + (s > 0 ? a : "(-" + a + ")")) + " ; coefficient de " + M("x") + " ?", 2 * s * a * b, M(2 * s * a * b + "x") + "."), GX("Le bon développement :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(F, "C'est le résultat de " + w + " : " + M("(a + b)^2 \\neq a^2 + b^2") + ", il manque le double produit.")] }); });



const trin = () => { let a, b; do { a = nz(-7, 7); b = nz(-7, 7); } while (a === b || a + b === 0 || Math.abs(a) === Math.abs(b) || Math.abs(a) < 2 || Math.abs(b) < 2); return [a, b]; };
const xp = (a) => "x" + (a < 0 ? " - " + -a : " + " + a);
const pq = (v) => (v < 0 ? "(" + v + ")" : String(v));
const xe = (a) => "(x" + (a < 0 ? "" : "+") + a + ")";
FAC[3].push(() => { for (let essai = 0; ; essai++) { const [a, b] = trin(), T = tex(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]]));
const q = Qn("Complète la factorisation : " + M(T + " = (" + xp(a) + ")(x + \\ldots)") + ". Quel nombre manque ? (il peut être négatif)", b,
"Les deux nombres ont pour produit " + M(a * b) + " et pour somme " + M(a + b) + " : " + M(a + " \\cdot " + pq(b) + " = " + a * b) + " et " + M(a + " + " + pq(b) + " = " + (a + b)) + ". Donc " + M(T + " = (" + xp(a) + ")(" + xp(b) + ")") + ".",
{ ctx: "trinome-complete", guide: [GS("Les deux nombres de la factorisation ont pour produit le terme constant. Que vaut ce produit ?", a * b, M(a * b) + "."), GS(M(a + " \\cdot \\ldots = " + a * b) + " : le nombre manquant ?", b, M(a * b + " \\div " + pq(a) + " = " + b) + " ; contrôle : " + M(a + " + " + pq(b) + " = " + (a + b)) + ", le coefficient de " + M("x") + ".")],
traps: [TRAP(-b, "Vérifie le signe : le produit " + M(a + " \\cdot " + pq(-b)) + " ne donne pas " + M(a * b) + "."), TRAP(a * b, "C'est le produit ; on cherche le nombre qui, multiplié par " + a + ", donne " + a * b + "."), TRAP(a + b + a, "La somme des deux nombres doit valoir " + (a + b) + " : on soustrait " + a + ", on n'ajoute pas.")] });
if (essai >= 20 || (!trivialQ(q, 0) && !answerShown(q))) return q; } });
FAC[3].push(() => { const [a, b] = trin(), w = camarade(), T = tex(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a * b, {}]])), e = xe(a) + "*" + xe(b), f = xe(-a) + "*" + xe(-b);
return Qx(w + " écrit : « " + M(T + " = (" + xp(-a) + ")(" + xp(-b) + ")") + " ». Trouve l'erreur, puis factorise correctement.", e,
"Erreur de signes : en développant " + M("(" + xp(-a) + ")(" + xp(-b) + ")") + ", le coefficient de " + M("x") + " vaut " + M(-(a + b)) + " au lieu de " + M(a + b) + ". Les deux nombres sont " + M(a) + " et " + M(b) + " (produit " + M(a * b) + ", somme " + M(a + b) + ") : " + M("(" + xp(a) + ")(" + xp(b) + ")") + ".",
{ ...prod, ctx: "erreur", guide: [GS("Somme des deux nombres choisis par " + w + " (" + M(-a) + " et " + M(-b) + ") ?", -(a + b), M(-(a + b)) + " : il fallait " + M(a + b) + "."), GX("La bonne factorisation :", e, M("(" + xp(a) + ")(" + xp(b) + ")") + ".", "product")],
traps: [TX(f, "C'est la réponse de " + w + " : développe pour vérifier, le coefficient de " + M("x") + " doit être " + M(a + b) + ".")] }); });



{
const CXQ = (cx, q) => Object.assign(q, { ctx: cx }), W0 = (id, cx) => { const f = PROBS[id][0]; PROBS[id][0] = () => CXQ(cx, f()); };
W0("litelab", "rectangle"); W0("parenth", "expression");
PROBS.litelab.push(
() => { const k = R.int(2, 7), x = R.int(3, 9); let xs; do { xs = R.int(4, 15); } while (xs === x);
return CXQ("triangle", Pb("Un triangle isocèle a une base de " + M("x") + " cm, et ses deux autres côtés mesurent chacun " + M("x + " + k) + " cm.",
[["a) Périmètre pour x = " + x + " (cm)", 3 * x + 2 * k], ["b) Valeur de x pour un périmètre de " + (3 * xs + 2 * k) + " cm", xs], ["c) Longueur d'un des côtés égaux quand le périmètre vaut " + (3 * xs + 2 * k) + " cm (cm)", xs + k]],
["Périmètre : x + 2(x + " + k + ") = 3x + " + 2 * k + ".", "b) Résous 3x + " + 2 * k + " = " + (3 * xs + 2 * k) + "."],
"a) " + M("3 \\cdot " + x + " + " + 2 * k + " = " + (3 * x + 2 * k)) + " cm. b) " + M("3x + " + 2 * k + " = " + (3 * xs + 2 * k)) + " ; " + M("3x = " + 3 * xs) + " ; " + M("x = " + xs) + ". c) " + M(xs + " + " + k + " = " + (xs + k)) + " cm.")); },
() => { const k = R.int(2, 5), x = R.int(8, 14), nm = pk([["Tom", "sa sœur"], ["Lina", "son frère"], ["Noé", "sa sœur"]]); let xs; do { xs = R.int(8, 15); } while (xs === x);
return CXQ("ages", Pb(nm[0] + " a " + M("x") + " ans. " + nm[1].charAt(0).toUpperCase() + nm[1].slice(1) + " a " + k + " ans de plus que " + (nm[0] === "Lina" ? "elle" : "lui") + ", et leur mère a le triple de l'âge de " + nm[0] + ".",
[["a) Somme des trois âges pour x = " + x + " (ans)", 5 * x + k], ["b) Valeur de x si la somme des trois âges vaut " + (5 * xs + k) + " ans", xs], ["c) Âge de la mère quand la somme des trois âges vaut " + (5 * xs + k) + " ans (ans)", 3 * xs]],
["Somme : x + (x + " + k + ") + 3x = 5x + " + k + ".", "b) Résous 5x + " + k + " = " + (5 * xs + k) + "."],
"a) " + M("5 \\cdot " + x + " + " + k + " = " + (5 * x + k)) + " ans. b) " + M("5x = " + 5 * xs) + ", " + M("x = " + xs) + ". c) " + M("3 \\cdot " + xs + " = " + 3 * xs) + " ans.")); });
PROBS.parenth.push(
() => { let a, b, c, x; do { a = R.int(4, 7); b = R.int(2, 9); c = R.int(2, 9); x = R.int(3, 8); } while (b === c);
const k = a - 3, cst = b - c;
return CXQ("programme", Pb("Programme : « Choisis un nombre " + M("x") + ", multiplie-le par " + a + ", soustrais " + M("(2x - " + b + ")") + ", puis soustrais encore " + M("(x + " + c + ")") + ". » On obtient " + M("E = " + a + "x - (2x - " + b + ") - (x + " + c + ")") + ".",
[["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Résultat du programme pour x = " + x, k * x + cst]],
["Un signe − devant une parenthèse change le signe de chaque terme à l'intérieur.", "E = " + a + "x − 2x + " + b + " − x − " + c + "."],
M("E = " + a + "x - 2x + " + b + " - x - " + c + " = " + (k === 1 ? "" : k) + "x " + (cst < 0 ? "- " + -cst : "+ " + cst)) + ". a) " + k + ". b) " + cst + ". c) " + M((k === 1 ? "" : k + " \\cdot ") + x + (cst < 0 ? " - " + -cst : " + " + cst) + " = " + (k * x + cst)) + ".")); },
() => { let a, b, c, x; do { a = R.int(3, 7); b = R.int(3, 9); c = R.int(1, 3); x = R.int(4, 10); } while (x - c < 1);
const k = a - 2, cst = a * b + 2 * c;
return CXQ("decoupe", Pb("Dans une plaque rectangulaire de " + a + " cm sur " + M("(x + " + b + ")") + " cm, on découpe une fente rectangulaire de 2 cm sur " + M("(x - " + c + ")") + " cm. L'aire qui reste vaut " + M("E = " + a + "(x + " + b + ") - 2(x - " + c + ")") + " cm².",
[["a) Coefficient de x dans E réduite", k], ["b) Terme constant de E réduite", cst], ["c) Aire qui reste pour x = " + x + " (cm²)", k * x + cst]],
["Distribue chaque facteur, en faisant attention au signe − devant 2(x − " + c + ").", "−2 · (−" + c + ") = +" + 2 * c + "."],
M("E = " + a + "x + " + a * b + " - 2x + " + 2 * c + " = " + (k === 1 ? "" : k) + "x + " + cst) + ". a) " + k + ". b) " + cst + ". c) " + M((k === 1 ? "" : k + " \\cdot ") + x + " + " + cst + " = " + (k * x + cst)) + " cm².")); });
}




DIS[1].push(() => { let a, b; do { a = R.int(1, 6); b = R.int(2, 7); } while (a === b); const L = mulP(lin(1, a), lin(1, b));
return Qx("Développe et réduis : " + M("(x + " + a + ")(x + " + b + ")") + ".", L, "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : " + M("x^2 + " + b + "x + " + a + "x + " + a * b + " = " + tex(L)) + ".",
{ ...red, ctx: "double1", fig: FIG.rectFig(10, 6, "x + " + b, "x + " + a), guide: [GX("Développe sans réduire (4 produits) :", L, M("x \\cdot x + x \\cdot " + b + " + " + a + " \\cdot x + " + a + " \\cdot " + b + " = x^2 + " + b + "x + " + a + "x + " + a * b) + "."), GX("Réduis les termes en " + M("x") + " :", L, M(tex(L)) + ".", "reduced")],
traps: [TX(norm([[1, { x: 2 }], [a * b, {}]]), "Il manque les produits « croisés » : " + M("x \\cdot " + b) + " et " + M(a + " \\cdot x") + "."), TX(norm([[1, { x: 2 }], [a + b, { x: 1 }], [a + b, {}]]), "Le terme constant est un produit : " + M(a + " \\cdot " + b + " = " + a * b) + ".")] }); });









if (typeof VARX !== "undefined") {
const C11 = (q) => Object.assign(q, { co: [11] }), G = (d) => () => GEN.demoalg(d);
const D2 = [
() => { const k = R.int(2, 5); const e = "2*n+" + k;
return C11(Qx("Démontre que la différence des carrés de " + M("n + " + k) + " et de " + M("n") + " est toujours un multiple de " + M(k) + " (" + M("n") + " entier). Complète : " + M("(n + " + k + ")^2 - n^2 = " + k + "\\,(\\ldots)") + ".", e,
M("(n + " + k + ")^2 - n^2 = n^2 + " + 2 * k + "n + " + k * k + " - n^2 = " + 2 * k + "n + " + k * k + " = " + k + "(2n + " + k + ")") + ". Comme " + M("2n + " + k) + " est un entier, c'est un multiple de " + M(k) + ".",
{ ctx: "carres-ecart", guide: [GX("Développe et réduis " + M("(n + " + k + ")^2 - n^2") + " :", 2 * k + "*n+" + k * k, M(2 * k + "n + " + k * k) + "."), GX("Mets " + M(k) + " en évidence : contenu de la parenthèse ?", e, M(k + "(2n + " + k + ")") + ".")],
traps: [TX(2 * k + "*n+" + k * k, "Il reste à mettre " + M(k) + " en évidence."), TX("2*n+" + k * k, "Divise aussi " + M(k * k) + " par " + M(k) + " : " + M(k * k + " \\div " + k + " = " + k) + "."), TX("n+" + k, "Divise chaque terme par " + M(k) + " : " + M(2 * k + "n \\div " + k + " = 2n") + ".")] })); },

() => { const w = pk(["impairs", "trois"]);
if (w === "impairs") return C11(Qx("Démontre que la somme de deux nombres impairs consécutifs est un multiple de 4. Avec " + M("2n + 1") + " et " + M("2n + 3") + " (" + M("n") + " entier), complète : " + M("(2n + 1) + (2n + 3) = 4\\,(\\ldots)") + ".", "n+1",
M("(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)") + ", et " + M("n + 1") + " est un entier : la somme est un multiple de 4.",
{ ctx: "impairs-somme", guide: [GX("Réduis la somme :", "4*n+4", M("4n + 4") + "."), GX("Mets 4 en évidence : contenu de la parenthèse ?", "n+1", M("4(n + 1)") + ".")],
traps: [TX("4*n+4", "Il reste à mettre 4 en évidence."), TX("n+4", "Divise aussi le 4 par 4 : " + M("4 \\div 4 = 1") + "."), TX("n+2", "Le terme constant de la somme est " + M("1 + 3 = 4") + ".")] }));
return C11(Qx("Démontre que la somme de trois nombres impairs consécutifs est un multiple de 3. Avec " + M("2n + 1") + ", " + M("2n + 3") + " et " + M("2n + 5") + ", complète : " + M("(2n + 1) + (2n + 3) + (2n + 5) = 3\\,(\\ldots)") + ".", "2*n+3",
M("6n + 9 = 3(2n + 3)") + ", et " + M("2n + 3") + " est un entier (c'est d'ailleurs le nombre du milieu).",
{ ctx: "impairs-trois", guide: [GX("Réduis la somme :", "6*n+9", M("6n + 9") + "."), GX("Mets 3 en évidence : contenu de la parenthèse ?", "2*n+3", M("3(2n + 3)") + ".")],
traps: [TX("6*n+9", "Il reste à mettre 3 en évidence."), TX("2*n+9", "Divise aussi le 9 par 3."), TX("n+3", "Divise chaque terme par 3 : " + M("6n \\div 3 = 2n") + ".")] })); },
];
const D3 = [
() => { const k = R.int(1, 4), e = "n+" + k;
return C11(Qx("Démontre que " + M("n(n + " + 2 * k + ") + " + k * k) + " est toujours le carré d'un entier (" + M("n") + " entier). Complète : " + M("n(n + " + 2 * k + ") + " + k * k + " = (\\ldots)^2") + ".", e,
M("n(n + " + 2 * k + ") + " + k * k + " = n^2 + " + 2 * k + "n + " + k * k + " = (n + " + k + ")^2") + " : un carré parfait (identité remarquable). Exemple : " + M("n = 3") + " donne " + M((3 * (3 + 2 * k) + k * k) + " = " + (3 + k) + "^2") + ".",
{ ctx: "carre-produit", guide: [GX("Développe et réduis " + M("n(n + " + 2 * k + ") + " + k * k) + " :", "n^2+" + 2 * k + "*n+" + k * k, M("n^2 + " + 2 * k + "n + " + k * k) + "."), GX("Reconnais un carré parfait : ce qui est au carré ?", e, M("(n + " + k + ")^2") + ".")],
traps: [TX("n+" + 2 * k, "Développe : le double produit vaut " + M(2 * k + "n") + ", donc le nombre au carré est " + M("n + " + k) + "."), TX("n+" + k * k, "Le dernier terme " + M(k * k) + " est le carré de " + M(k) + ".")] })); },
];
VARX.demoalg = VARX.demoalg || {};
VARX.demoalg[2] = (VARX.demoalg[2] || []).concat(D2, [G(2), G(2)]);
VARX.demoalg[3] = (VARX.demoalg[3] || []).concat(D3, [G(3), G(3)]);
}


globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
Object.assign((CO_X.hors[11] = CO_X.hors[11] || {}), { demoalg: [(q) => /^(divbank|critere-[79]|absurde)/.test(String(q.ctx || ""))] });
Object.assign((CO_X.txt[11] = CO_X.txt[11] || {}), { demoalg: {
label: "Prouver",
hint: "Écris les nombres avec une lettre (n, n + 1 ; pair 2n, impair 2n + 1), développe et réduis, puis mets en évidence le facteur voulu : la parenthèse doit être un entier.",
lesson: { regle: "Pour démontrer qu'une propriété est vraie pour tous les entiers, on écrit les nombres avec une lettre (\\(n\\), \\(n + 1\\) ; un pair \\(2n\\), un impair \\(2n + 1\\)), on calcule (développer, réduire), puis on fait apparaître la conclusion : « \\(= 3 \\cdot (\\text{entier})\\) » pour un multiple de 3, « \\(= 2 \\cdot (\\text{entier}) + 1\\) » pour un impair, « \\(= (\\ldots)^2\\) » pour un carré. Un contre-exemple suffit pour montrer qu'une affirmation est fausse.",
exemple: ["\\(n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)\\) : la somme de trois entiers consécutifs est un multiple de 3.", "\\((n + 1)^2 - n^2 = 2n + 1\\) : la différence des carrés de deux entiers consécutifs est impaire."],
piege: "Des exemples, même nombreux, ne démontrent rien : il faut le calcul avec la lettre. Et il faut dire pourquoi la parenthèse est un entier." } } });


(globalThis.JJ_SUB = globalThis.JJ_SUB || {})["CO.11C05"] = [
{ label: "Calcul littéral 1", sub: "écrire, substituer, réduire, développer", ids: ["litelab", "litconv", "valnum", "reduire", "parenth", "distrib"] },
{ label: "Calcul littéral 2", sub: "identités, factoriser, prouver", ids: ["idrem", "factor", "demoalg"] },
];


const ALL = { litelab: LIT, valnum: VAL, reduire: RED, monomes: MON, parenth: PAR, distrib: DIS, idrem: IDR, factor: FAC };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pk(lv[Math.min(Math.max(d, 1), 3)])();
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
litelab: "Le début de la phrase donne l'opération faite en dernier : « le double de la somme… » → 2(… + …) ; « la somme du double… » → 2… + ….",
valnum: "Remplace la lettre par sa valeur entre parenthèses, puis respecte les priorités : puissances, puis · et ÷, puis + et −.",
reduire: "On additionne seulement les termes semblables : même lettre, même exposant.",
monomes: "Multiplie les coefficients ; pour chaque lettre, additionne les exposants (x = x¹).",
parenth: "Un « − » devant une parenthèse change le signe de chaque terme à l'intérieur.",
distrib: "Chaque terme de la première parenthèse multiplie chaque terme de la deuxième, puis on réduit.",
idrem: "(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².",
factor: "Cherche d'abord un facteur commun, puis une identité remarquable ; vérifie en développant.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
litelab: ["Traduire une phrase en expression", "Écrire une expression (nombres, figure)", "Modéliser et simplifier une situation"],
valnum: ["Calculer une expression pour une valeur", "Substituer plusieurs valeurs", "Substituer des fractions ou des puissances"],
reduire: ["Réduire une expression du 1er degré", "Réduire et ordonner un polynôme", "Réduire avec fractions ou plusieurs lettres"],
monomes: ["Multiplier des monômes", "Multiplier des monômes à plusieurs lettres", "Trouver un monôme manquant"],
parenth: ["Supprimer une parenthèse précédée de −", "Supprimer plusieurs parenthèses", "Parenthèses et crochets"],
distrib: ["Développer (simple et double distributivité)", "Développer avec coefficients et signes", "Développer et réduire une expression"],
idrem: ["Développer (a ± b)² et (a + b)(a − b)", "Identités avec coefficients", "Utiliser les identités (calcul, différence)"],
factor: ["Factoriser : cas directs (facteur commun, identités)", "Factoriser avec coefficients, trinôme ; choisir la méthode", "Factoriser au maximum, en plusieurs étapes"],
});




if (typeof TECH !== "undefined") Object.assign(TECH, {
factor: [
["Mettre en évidence un facteur commun (nombre, lettre, parenthèse)", ["nombre", "lettre", "lettre2", "parenthese"]],
["Factoriser une différence de deux carrés", ["diffcarres", "diffcarres2", "diffcarres-inv"]],
["Reconnaître et factoriser un carré parfait", ["carre", "carre2"]],
["Factoriser un trinôme x² + sx + p (somme et produit)", ["trinome-pos", "trinome", "trinome-complete"]],
["Factoriser au maximum (plusieurs étapes)", ["maximal1", "maximal", "cube", "maximal-carre", "binome-identite", "trinome-max"]],
["Choisir la méthode, trouver l'erreur", ["methode", "erreur-id", "erreur-mise", "erreur"]],
],
distrib: [
["Développer avec la simple distributivité", ["simple", "negatif", "lettre", "trinome", "erreur", "v27-dist-moins", "v27-dist-aire"]],
["Développer avec la double distributivité", ["double1", "double", "double2"]],
["Développer et réduire une somme de produits", ["deuxsimples", "difference", "troisdev", "deuxdev", "deuxlettres", "degre3", "dec-deux"]],
],
});
})();







(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const G = (a, b) => (b ? G(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / G(a, b);
const tn = (v) => { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return frac(Math.round(v * d), d); return dec(+v.toFixed(4)); };
const uq = (vs) => [...new Set(vs.map((v) => +(+v).toFixed(10)))].sort((a, b) => a - b);
const SS = (vs, texs) => M(vs.length || texs ? "S = \\{" + (texs || uq(vs).map(tn)).join(" \\,;\\, ") + "\\}" : "S = \\varnothing");
const sgn = (b) => (b < 0 ? " - " + tn(-b) : " + " + tn(b));
const P = (v) => (v < 0 ? "(" + tn(v) + ")" : tn(v));
const L = (a, b, x = "x") => poly([a, b], x);
const T2 = (a, b, c, x = "x") => poly([a, b, c], x);
const xm = (r, x = "x") => (r === 0 ? x : x + sgn(-r));
const sameSet = (a, b) => { const A = uq(a), B = uq(b); return A.length === B.length && A.every((v, i) => Math.abs(v - B[i]) < 1e-9); };
const Qv = (q, value, sol, o = {}) => Object.assign({ q, spec: { kind: "value", value }, sol, guide: o.guide, ctx: o.ctx,
traps: (o.traps || []).filter((t, i, A) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9 && A.findIndex((u) => Math.abs(u.v - t.v) < 1e-9) === i) }, o.fig ? { fig: o.fig } : {});
const Qs = (q, values, sol, o = {}) => { const spec = { kind: "set", values: o.all ? [] : uq(values) }; if (o.all) spec.all = true;
const traps = (o.traps || []).filter((t) => !t.s || t.s.every(isFinite)).filter((t, i, A) => A.findIndex((u) => (t.s && u.s ? sameSet(t.s, u.s) : (t.none && u.none) || (t.all && u.all))) === i).filter((t) => (t.none ? !(spec.values.length === 0 && !spec.all) : t.all ? !spec.all : !(!spec.all && sameSet(t.s, spec.values))));
return Object.assign({ q, spec, sol, guide: o.guide, ctx: o.ctx, traps }, o.fig ? { fig: o.fig } : {}); };
const Qx = (q, expr, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "expr", expr }, o.pos ? { pos: true } : {}), sol, guide: o.guide, ctx: o.ctx };
let target = null; try { target = Expr.parse(expr); } catch (er) {}
x.traps = (o.traps || []).filter((tr) => { try { return !target || !Expr.equivalent(Expr.parse(tr.e), target, o.pos); } catch (er) { return false; } });
return x; };
const GSet = (ask, values, sol, all) => ({ ask, spec: Object.assign({ kind: "set", values: all ? [] : uq(values) }, all ? { all: true } : {}), sol });
const GX = (ask, expr, sol, pos) => ({ ask, spec: Object.assign({ kind: "expr", expr }, pos ? { pos: true } : {}), sol });
const TS = (s, m) => ({ s, m }), TN = (m) => ({ none: true, m }), TA = (m) => ({ all: true, m }), TV = (v, m) => ({ v, m }), TX = (e, m) => ({ e, m });
const ASK = " Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
const ASKS = " Écris les solutions séparées par « ; », ∅ ou « aucune » s'il n'y en a pas, « tous » si tout nombre est solution.";
const WHO = ["Léa", "Noé", "Inès", "Yanis", "Mia", "Sam", "Lina", "Léo"];
const sq = (n) => { for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return [k * sq(n / (k * k))[0], sq(n / (k * k))[1]]; return [1, n]; };
const rt = (n) => { const [a, b] = sq(n); return b === 1 ? String(a) : (a > 1 ? a : "") + "\\sqrt{" + b + "}"; };


const EQ1 = {
1: [
() => { const a = pk([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5]), s = nz(-9, 9), b = nz(-12, 12), c = a * s + b;
return Qv("Résous : " + M(L(a, b) + " = " + c) + ".", s, "On " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = " + (c - b)) + ", puis on divise par " + M(P(a)) + " : " + M("x = " + s) + ".",
{ ctx: "simple",
guide: [GS((b > 0 ? "Soustrais " + b : "Ajoute " + -b) + " des deux côtés : " + M(L(a, 0) + " = \\ ?"), c - b, M(L(a, 0) + " = " + c + sgn(-b) + " = " + (c - b)) + "."), GS("Divise les deux côtés par " + M(P(a)) + " : " + M("x = \\ ?"), s, M("x = \\frac{" + (c - b) + "}{" + a + "} = " + s) + ".")],
traps: [TV((c + b) / a, "Pour enlever " + M(b) + " à gauche, on " + (b > 0 ? "soustrait " + b : "ajoute " + -b) + " des <b>deux</b> côtés : " + M(c + sgn(-b) + " = " + (c - b)) + "."), TV((c - b) * a, "Pour défaire « fois " + a + " », on divise par " + a + " : on ne multiplie pas."), TV((c - b) / -a, "Attention au signe : on divise par " + M(P(a)) + ", avec son signe.")] }); },
() => { let a, c; do { a = R.int(2, 9); c = R.int(1, 9); } while (a === c); const s = nz(-9, 9), b = nz(-12, 12), d = (a - c) * s + b;
return Qv("Résous : " + M(L(a, b) + " = " + L(c, d)) + ".", s, "Les " + M("x") + " à gauche, les nombres à droite : " + M(L(a - c, 0) + " = " + (d - b)) + ", donc " + M("x = " + s) + ".",
{ ctx: "deuxcotes",
guide: [GS("Soustrais " + M(L(c, 0)) + " des deux côtés. Combien reste-t-il de " + M("x") + " à gauche (coefficient) ?", a - c, M(a + "x - " + L(c, 0) + " = " + L(a - c, 0)) + "."), GS("Soustrais " + M(b) + " des deux côtés : " + M(L(a - c, 0) + " = \\ ?"), d - b, M(L(a - c, 0) + " = " + d + sgn(-b) + " = " + (d - b)) + "."), GS("Divise : " + M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((d - b) / (a + c), "Pour faire passer " + M(L(c, 0)) + " à gauche, on le <b>soustrait</b> des deux côtés : " + M(a + "x - " + L(c, 0) + " = " + L(a - c, 0)) + "."), TV((d + b) / (a - c), "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + " des deux côtés.")] }); },
() => { const a = R.int(2, 9), s = nz(-9, 9), k = R.int(3, 20), c = k - a * s;
return Qv("Résous : " + M(k + " - " + a + "x = " + c) + ".", s, M("-" + a + "x = " + c + " - " + k + " = " + (c - k)) + ", donc " + M("x = \\frac{" + (c - k) + "}{-" + a + "} = " + s) + ".",
{ ctx: "negatif",
guide: [GS("Soustrais " + k + " des deux côtés : " + M("-" + a + "x = \\ ?"), c - k, M("-" + a + "x = " + c + " - " + k + " = " + (c - k)) + "."), GS("Divise par " + M("-" + a) + " (avec le signe) : " + M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((c - k) / a, "Le coefficient de " + M("x") + " est " + M("-" + a) + " : on divise par " + M("-" + a) + ", ce qui change le signe."), TV((k - c) / -a, "Pour enlever " + k + ", on soustrait " + k + " des deux côtés : " + M(c + " - " + k + " = " + (c - k)) + ".")] }); },
() => { const m = pk([2, 3, 4, 5]); let n; do n = nz(-17, 17); while (n % m === 0); const c = R.int(1, 6), a = c + m, b = nz(-9, 9), d = n + b;
return Qv("Résous : " + M(L(a, b) + " = " + L(c, d)) + " (valeur exacte).", n / m, M(L(m, 0) + " = " + n) + ", donc " + M("x = " + frac(n, m)) + " : la solution n'est pas toujours un nombre entier.",
{ ctx: "fraction",
guide: [GS("Regroupe : " + M(L(m, 0) + " = \\ ?"), n, M(a + "x - " + L(c, 0) + " = " + L(m, 0)) + " et " + M(d + sgn(-b) + " = " + n) + "."), GS("Divise par " + m + " (fraction irréductible) : " + M("x = \\ ?"), n / m, M("x = " + frac(n, m)) + ".")],
traps: [TV(m / n, "Tu as inversé : " + M(m + "x = " + n) + " donne " + M("x = " + frac(n, m)) + "."), TV((d + b) / m, "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + " des deux côtés.")] }); },
],
2: [
() => { let a, c; do { a = R.int(2, 7); c = R.int(2, 6); } while (a === c); const b = R.int(1, 9), d = R.int(1, 9), s = pk([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]), e = a * (s + b) - c * (s - d);
return Qv("Résous : " + M(a + "(x + " + b + ") - " + c + "(x - " + d + ") = " + e) + ".", s, "On développe : " + M(a + "x + " + a * b + " - " + c + "x + " + c * d + " = " + e) + ", donc " + M(L(a - c, 0) + " = " + (e - a * b - c * d)) + " et " + M("x = " + s) + ".",
{ ctx: "parentheses",
guide: [GS("Développe le membre de gauche. Quel est le nombre seul (" + M(a + " \\cdot " + b + " - " + c + " \\cdot (-" + d + ")") + ") ?", a * b + c * d, M(a * b + " + " + c * d + " = " + (a * b + c * d)) + " : " + M("-" + c + " \\cdot (-" + d + ") = +" + c * d) + "."), GS("Réduis : " + M(L(a - c, 0) + " + " + (a * b + c * d) + " = " + e) + ". Donc " + M(L(a - c, 0) + " = \\ ?"), e - a * b - c * d, M(L(a - c, 0) + " = " + (e - a * b - c * d)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((e - a * b + c * d) / (a - c), "Le « − » devant " + M(c + "(x - " + d + ")") + " change les deux signes : " + M("-" + c + " \\cdot (-" + d + ") = +" + c * d) + "."), TV((e - b - d) / (a - c), "On multiplie <b>chaque</b> terme de la parenthèse : " + M(a + "(x + " + b + ") = " + a + "x + " + a * b) + ".")] }); },
() => { const C = pk([[0.25, 0.75], [0.5, 1.5], [0.2, 0.7], [1.5, 0.5], [0.4, 1.4], [1.2, 0.2]]), [p, r] = C, v = pk(["x", "t", "R", "y"]), s = 2 * nz(-6, 6), q = nz(-9, 9), t = +((p - r) * s + q).toFixed(4);
if (!Number.isInteger(t)) return EQ1[2][1]();
const Ld = (a, b) => dec(a) + v + sgn(b);
return Qv("Résous : " + M(Ld(p, q) + " = " + Ld(r, t)) + ".", s, M("(" + dec(p) + " - " + dec(r) + ")" + v + " = " + t + sgn(-q)) + ", soit " + M(dec(+(p - r).toFixed(4)) + v + " = " + (t - q)) + ", donc " + M(v + " = " + s) + ".",
{ ctx: "decimaux",
guide: [GS("Regroupe les " + M(v) + " à gauche. Quel est leur coefficient (" + M(dec(p) + " - " + dec(r)) + ") ?", +(p - r).toFixed(4), M(dec(p) + " - " + dec(r) + " = " + dec(+(p - r).toFixed(4))) + "."), GS("Les nombres à droite : " + M(dec(+(p - r).toFixed(4)) + v + " = \\ ?"), t - q, M(t + sgn(-q) + " = " + (t - q)) + "."), GS(M(v + " = \\ ?"), s, M(v + " = \\frac{" + (t - q) + "}{" + dec(+(p - r).toFixed(4)) + "} = " + s) + ".")],
traps: [TV((t - q) / (p + r), "Pour regrouper les " + M(v) + ", on <b>soustrait</b> " + M(dec(r) + v) + " des deux côtés."), TV((t + q) / (p - r), "Le nombre " + M(q) + " change de membre : on le soustrait des deux côtés.")] }); },
() => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + b === c + d || [a, b].sort().join() === [c, d].sort().join());
const s = pk([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), e = (a + b - c - d) * s + a * b - c * d; if (e === 0) return EQ1[2][2]();
const k = a + b - c - d;
return Qv("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")" + sgn(e)) + ".", s, "On développe : " + M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d + e)) + ". Les " + M("x^2") + " s'éliminent : " + M(L(k, 0) + " = " + (c * d + e - a * b)) + ", donc " + M("x = " + s) + ".",
{ ctx: "carres-elimines",
guide: [GS("Développe le membre de gauche : coefficient de " + M("x") + " ?", a + b, M("(" + L(1, a) + ")(" + L(1, b) + ") = " + T2(1, a + b, a * b)) + "."), GS("Développe à droite (sans oublier " + M(e) + "), puis soustrais " + M("x^2") + " des deux côtés : " + M(L(k, 0) + " = \\ ?"), c * d + e - a * b, M(T2(1, c + d, c * d + e)) + " ; il reste " + M(L(k, 0) + " = " + (c * d + e - a * b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + " : l'équation avait l'air du 2e degré, mais elle est du 1er degré.")],
traps: [TV((c * d - a * b) / k, "N'oublie pas le terme " + M(e) + " du membre de droite.")] }); },
() => { let a, c; do { a = R.int(3, 9); c = R.int(1, 8); } while (a - c < 2);  const s = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), b = nz(-9, 9), d = (a - c) * s + b, w = pk(WHO), wrong = (d + b) / (a - c);
if (Math.abs(wrong - s) < 1e-9) return EQ1[2][3]();
return Qv(w + " résout " + M(L(a, b) + " = " + L(c, d)) + " ainsi : " + M(L(a - c, 0) + " = " + (d + b)) + ", donc " + M("x = " + tn(wrong)) + ". Trouve l'erreur, puis donne la bonne solution.", s, "Erreur : " + M(b) + " change de membre, donc de signe : " + M(L(a - c, 0) + " = " + d + sgn(-b) + " = " + (d - b)) + ", et " + M("x = " + s) + ". Vérification : " + M(a + " \\cdot " + P(s) + sgn(b) + " = " + (a * s + b)) + " et " + M(c + " \\cdot " + P(s) + sgn(d) + " = " + (c * s + d)) + ".",
{ ctx: "erreur",
guide: [GS("Soustrais " + M(b) + " des deux côtés : " + M(L(a - c, 0) + " = \\ ?"), d - b, M(d + sgn(-b) + " = " + (d - b)) + " : " + w + " a ajouté au lieu de soustraire."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV(wrong, "C'est le résultat de " + w + " : vérifie-le dans l'équation, il ne marche pas.")] }); },
],
3: [
() => { const F = pk([
["3 - ax = b", "(3-b)/a", "\\frac{3 - b}{a}", [["Isole le terme en " + M("x") + " : " + M("-ax = \\ ?"), "b-3", "b - 3"]], ["(b-3)/a", "Le coefficient de " + M("x") + " est " + M("-a") + " : on divise par " + M("-a") + "."], "lit-a"],
["a(x - b) = c", "c/a+b", "\\frac{c}{a} + b", [["Divise par " + M("a") + " : " + M("x - b = \\ ?"), "c/a", "\\frac{c}{a}"]], ["c/a-b", "On ajoute " + M("b") + " des deux côtés : " + M("x = \\frac{c}{a} + b") + "."], "lit-b"],
["ax + b = cx", "b/(c-a)", "\\frac{b}{c - a}", [["Regroupe les " + M("x") + " à droite : " + M("b = (\\ldots)x") + ". Écris la parenthèse.", "c-a", "c - a"]], ["b/(a-c)", "Vérifie le signe : " + M("b = cx - ax = (c - a)x") + "."], "lit-c"],
["m(x - p) = nx", "m*p/(m-n)", "\\frac{mp}{m - n}", [["Développe et regroupe : " + M("(\\ldots)x = mp") + ". Écris la parenthèse.", "m-n", "m - n"]], ["m*p/(n-m)", M("mx - mp = nx") + " donne " + M("mx - nx = mp") + ", donc " + M("(m - n)x = mp") + "."], "lit-d"],
["a(x + c) = b(x - c)", "c*(a+b)/(b-a)", "\\frac{c(a + b)}{b - a}", [["Développe et regroupe les " + M("x") + " à droite : " + M("ac + bc = (\\ldots)x") + ". Écris la parenthèse.", "b-a", "b - a"]], ["c*(a-b)/(b-a)", M("-b \\cdot (-c) = +bc") + " : on ajoute " + M("bc") + " des deux côtés."], "lit-e"]]);
return Qx("Résous par rapport à " + M("x") + " (les autres lettres sont des nombres, et l'on suppose qu'on ne divise jamais par 0) : " + M(F[0]) + ". Écris " + M("x = \\ldots") + " ou seulement l'expression.", F[1], M("x = " + F[2]) + ". On résout comme avec des nombres : la lettre " + M("x") + " est l'inconnue.",
{ ctx: F[5], guide: [...F[3].map(([ask, e, t]) => GX(ask, e, M(t) + ".")), GX("Isole " + M("x") + " :", F[1], M("x = " + F[2]) + ".")], traps: [TX(F[4][0], F[4][1])] }); },
() => { let a, b; do { a = R.int(1, 6); b = R.int(1, 6); } while (a === b); const s = nz(-6, 6), k = 2 * (a + b), c = k * s + a * a - b * b;
return Qv("Résous : " + M("(x + " + a + ")^2 - (x - " + b + ")^2 = " + c) + ".", s, M("x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + 2 * b + "x + " + b * b + ") = " + L(k, a * a - b * b)) + ", donc " + M(L(k, 0) + " = " + (c - a * a + b * b)) + " et " + M("x = " + s) + ".",
{ ctx: "identites",
guide: [GS("Développe et réduis le membre de gauche : coefficient de " + M("x") + " ?", k, M(2 * a + "x + " + 2 * b + "x = " + k + "x") + " (le « − » change le signe de " + M("-" + 2 * b + "x") + ")."), GS("Terme constant du membre de gauche ?", a * a - b * b, M(a * a + " - " + b * b + " = " + (a * a - b * b)) + "."), GS(M("x = \\ ?"), s, M(L(k, 0) + " = " + (c - a * a + b * b)) + ", " + M("x = " + s) + ".")],
traps: [...(a !== b ? [TV((c - a * a + b * b) / (2 * a - 2 * b), "Le « − » devant " + M("(x - " + b + ")^2") + " change tous les signes : " + M("-(x^2 - " + 2 * b + "x + " + b * b + ") = -x^2 + " + 2 * b + "x - " + b * b) + ".")] : []), TV((c - a * a - b * b) / k, M("-(x - " + b + ")^2") + " donne " + M("-" + b * b) + " : le carré est soustrait.")] }); },
() => { const s = pk([2, 3, 4, 5, -1, -2, -3]), a = R.int(2, 6), b = pk([1, 2, 3, 4, 5].filter((v) => v !== a)), m = (a * s - b) / (s - 1);
if (!Number.isInteger(m) || m === a || m === 0 || Math.abs(m) === 1) return EQ1[3][2]();
return Qv("Pour quelle valeur de " + M("m") + " l'équation " + M("mx + " + b + " = " + a + "x + m") + " a-t-elle la solution " + M("x = " + s) + " ?", m, "On remplace " + M("x") + " par " + M(s) + " : " + M(P(s) + "m + " + b + " = " + a * s + " + m") + ", donc " + M("(" + s + " - 1)m = " + (a * s - b)) + " et " + M("m = " + m) + ".",
{ ctx: "parametre",
guide: [GS("Remplace " + M("x") + " par " + M(s) + ". Regroupe les " + M("m") + " à gauche : " + M("(\\ldots)m = " + (a * s - b)) + ". Quel est le coefficient de " + M("m") + " ?", s - 1, M(s + "m - m = " + (s - 1) + "m") + "."), GS(M("m = \\ ?"), m, M("m = \\frac{" + (a * s - b) + "}{" + (s - 1) + "} = " + m) + ".")],
traps: [TV((a * s - b) / s, "Le " + M("m") + " du membre de droite passe aussi à gauche : " + M(s + "m - m") + ".")] }); },
],
};


const EQF = {
1: [
() => { const a = R.int(2, 9), b = nz(-9, 9), k = nz(-6, 7), s = a * k, c = k + b;
return Qv("Résous : " + M("\\frac{x}{" + a + "}" + sgn(b) + " = " + c) + ".", s, M("\\frac{x}{" + a + "} = " + k) + ", donc " + M("x = " + k + " \\cdot " + a + " = " + s) + ".",
{ ctx: "xsura", guide: [GS((b > 0 ? "Soustrais " + b : "Ajoute " + -b) + " des deux côtés : " + M("\\frac{x}{" + a + "} = \\ ?"), k, M(c + sgn(-b) + " = " + k) + "."), GS("Multiplie par " + a + " : " + M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV(k / a, "Pour défaire « divisé par " + a + " », on <b>multiplie</b> par " + a + "."), TV((c + b) * a, "Le nombre " + M(b) + " change de membre : on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + ".")] }); },
() => { const a = R.int(2, 9), b = nz(-9, 9), c = nz(-6, 7), s = a * c - b;
return Qv("Résous : " + M("\\frac{x" + sgn(b) + "}{" + a + "} = " + c) + ".", s, "On multiplie par " + a + " : " + M("x" + sgn(b) + " = " + a * c) + ", donc " + M("x = " + s) + ".",
{ ctx: "numerateur", guide: [GS("Multiplie les deux côtés par " + a + " : " + M("x" + sgn(b) + " = \\ ?"), a * c, M(a + " \\cdot " + P(c) + " = " + a * c) + "."), GS(M("x = \\ ?"), s, M("x = " + a * c + sgn(-b) + " = " + s) + ".")],
traps: [TV(c / a - b, "On multiplie par " + a + " (on ne divise pas) : " + M("x" + sgn(b) + " = " + a * c) + "."), TV(a * c + b, "Le nombre " + M(b) + " change de membre : on le soustrait.")] }); },
() => { const a = R.int(2, 7), b = nz(-8, 8), s = nz(-6, 9), c = a * (s + b);
return Qv("Résous en divisant d'abord : " + M(a + "(x" + sgn(b) + ") = " + c) + ".", s, "On divise par " + a + " : " + M("x" + sgn(b) + " = " + (s + b)) + ", donc " + M("x = " + s) + ".",
{ ctx: "diviser", guide: [GS("Divise les deux côtés par " + a + " : " + M("x" + sgn(b) + " = \\ ?"), s + b, M("\\frac{" + c + "}{" + a + "} = " + (s + b)) + "."), GS(M("x = \\ ?"), s, M("x = " + (s + b) + sgn(-b) + " = " + s) + ".")],
traps: [TV((c - b) / a, "Le facteur " + a + " multiplie toute la parenthèse : " + M(a + "(x" + sgn(b) + ") = " + a + "x" + sgn(a * b)) + "."), TV(c / a + b, "Pour enlever " + M(b) + ", on " + (b > 0 ? "soustrait" : "ajoute") + " " + Math.abs(b) + ".")] }); },
() => { const a = R.int(2, 7), b = pk([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => G(v, a) === 1)); let c; do c = nz(-9, 9); while (G(a, c) === a); const s = (b * c) / a;
return Qv("Résous : " + M("\\frac{" + a + "x}{" + b + "} = " + c) + " (valeur exacte).", s, M(a + "x = " + b * c) + ", donc " + M("x = " + frac(b * c, a)) + ".",
{ ctx: "coefficient", guide: [GS("Multiplie par " + b + " : " + M(a + "x = \\ ?"), b * c, M(b + " \\cdot " + P(c) + " = " + b * c) + "."), GS("Divise par " + a + " : " + M("x = \\ ?"), s, M("x = " + frac(b * c, a)) + ".")],
traps: [TV((c * a) / b, "Tu as inversé : on multiplie par " + b + ", puis on divise par " + a + "."), TV(c * a * b, "Pour enlever le facteur " + a + ", on divise par " + a + ".")] }); },
],
2: [
() => { const [a, b] = pk([[2, 3], [2, 5], [3, 4], [4, 6], [3, 6], [2, 4], [4, 5], [6, 9]]), l = lcm(a, b), k = nz(-4, 5), s = l * k, c = s / a + s / b;
return Qv("Résous : " + M("\\frac{x}{" + a + "} + \\frac{x}{" + b + "} = " + c) + ".", s, "On multiplie par " + l + " : " + M(l / a + "x + " + l / b + "x = " + l * c) + ", soit " + M((l / a + l / b) + "x = " + l * c) + ", donc " + M("x = " + s) + ".",
{ ctx: "deuxfractions", guide: [GS("Par quel nombre (le plus petit) multiplier pour faire disparaître les deux dénominateurs ?", l, M(l) + ", le plus petit multiple commun de " + a + " et " + b + "."), GS("Multiplie <b>chaque</b> terme par " + l + ". Que devient le membre de droite ?", l * c, M(l + " \\cdot " + P(c) + " = " + l * c) + "."), GS(M((l / a + l / b) + "x = " + l * c) + ", donc " + M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV(c / (l / a + l / b), "On multiplie <b>les deux</b> membres par " + l + " : le membre de droite aussi."), TV((c * (a + b)) / 2, "On n'additionne pas les dénominateurs : on met les fractions au même dénominateur.")] }); },
() => { let a, d, c, f, b, e, s, ok = false;
for (let k = 0; k < 60 && !ok; k++) { c = R.int(2, 6); f = R.int(2, 6); a = R.int(1, 4); d = R.int(1, 4); b = nz(-6, 6); s = nz(-6, 6); if (c === f || f * a === c * d) continue; const num = (f * a - c * d) * s + f * b; if (num % c) continue; e = num / c; ok = e !== 0 && Math.abs(e) <= 15; }
if (!ok) return EQF[2][0]();
const k = f * a - c * d;
return Qv("Résous : " + M("\\frac{" + L(a, b) + "}{" + c + "} = \\frac{" + L(d, e) + "}{" + f + "}") + ".", s, "Produit en croix : " + M(f + "(" + L(a, b) + ") = " + c + "(" + L(d, e) + ")") + ", soit " + M(L(f * a, f * b) + " = " + L(c * d, c * e)) + ", donc " + M(L(k, 0) + " = " + (c * e - f * b)) + " et " + M("x = " + s) + ".",
{ ctx: "croix", guide: [GS("Produit en croix : " + M(f + "(" + L(a, b) + ") = " + c + "(" + L(d, e) + ")") + ". Développe et regroupe les " + M("x") + " à gauche : quel est leur coefficient ?", k, M(f * a + "x - " + L(c * d, 0) + " = " + L(k, 0)) + "."), GS("Les nombres à droite : " + M(L(k, 0) + " = \\ ?"), c * e - f * b, M(c * e + sgn(-f * b) + " = " + (c * e - f * b)) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV((e - b) / k, "Le facteur multiplie toute la parenthèse : " + M(f + "(" + L(a, b) + ") = " + L(f * a, f * b)) + "."), TV((c * e - f * b) / (f * a + c * d), "Pour regrouper les " + M("x") + ", on soustrait " + M(L(c * d, 0)) + " des deux côtés.")] }); },
() => { const [a, c] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [6, 4], [3, 2], [5, 2]]), l = lcm(a, c), k = nz(-3, 4), s = l * k, b = s / a - s / c;
if (b === 0) return EQF[2][2]();
return Qv("Résous : " + M("\\frac{x}{" + a + "}" + sgn(-b) + " = \\frac{x}{" + c + "}") + ".", s, "On multiplie par " + l + " : " + M(l / a + "x" + sgn(-l * b) + " = " + l / c + "x") + ", donc " + M(L(l / a - l / c, 0) + " = " + l * b) + " et " + M("x = " + s) + ".",
{ ctx: "xdeuxcotes", guide: [GS("Par quel nombre (le plus petit) multiplier les deux membres ?", l, M(l) + "."), GS("Après la multiplication, regroupe les " + M("x") + " à gauche : " + M(L(l / a - l / c, 0) + " = \\ ?"), l * b, M(l + " \\cdot " + P(b) + " = " + l * b) + "."), GS(M("x = \\ ?"), s, M("x = " + s) + ".")],
traps: [TV(b / (l / a - l / c), "Le nombre " + M(tn(-b)) + " doit aussi être multiplié par " + l + ".")] }); },
],
3: [
() => { const [p, q] = pk([[2, 3], [3, 4], [4, 6], [2, 5], [3, 5], [6, 4], [4, 3], [5, 2]]), l = lcm(p, q), a = R.int(1, 7), b = R.int(1, 7), c = nz(-3, 4), A = l / p, B = l / q;
if (A === B) return EQF[3][0]();
const num = l * c - A * a - B * b, s = num / (A - B);
return Qv("Résous : " + M("\\frac{x + " + a + "}{" + p + "} - \\frac{x - " + b + "}{" + q + "} = " + c) + " (valeur exacte).", s, "On multiplie par " + l + " : " + M(A + "(x + " + a + ") - " + B + "(x - " + b + ") = " + l * c) + ", soit " + M(L(A - B, A * a + B * b) + " = " + l * c) + ", donc " + M("x = " + tn(s)) + ".",
{ ctx: "deuxnumerateurs", guide: [GS("Par quel nombre multiplier (le plus petit) ?", l, M(l) + "."), GS("Développe " + M(A + "(x + " + a + ") - " + B + "(x - " + b + ")") + " : quel est le nombre seul ?", A * a + B * b, M(A * a + " + " + B * b + " = " + (A * a + B * b)) + " : " + M("-" + B + " \\cdot (-" + b + ") = +" + B * b) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M(L(A - B, 0) + " = " + num) + ", " + M("x = " + tn(s)) + ".")],
traps: [TV((l * c - A * a + B * b) / (A - B), "Le « − » devant la deuxième fraction porte sur tout son numérateur : " + M("-" + B + "(x - " + b + ") = -" + B + "x + " + B * b) + "."), TV((c - A * a - B * b) / (A - B), "Le membre de droite aussi est multiplié par " + l + ".")] }); },
() => { const [p, q] = pk([[3, 5], [2, 3], [4, 3], [3, 4], [5, 2], [6, 4]]), l = lcm(p, q), A = l / p, B = l / q, a = R.int(1, 3), b = nz(-5, 5), c = R.int(1, 3), d = nz(-5, 5), k = nz(-3, 3);
const co = A * a + B * c, num = l * k - A * b - B * d, s = num / co;
if (num === 0) return EQF[3][1]();
return Qv("Résous : " + M("\\frac{" + L(a, b) + "}{" + p + "} + \\frac{" + L(c, d) + "}{" + q + "} = " + k) + " (valeur exacte).", s, "On multiplie par " + l + " : " + M(A + "(" + L(a, b) + ") + " + B + "(" + L(c, d) + ") = " + l * k) + ", soit " + M(L(co, A * b + B * d) + " = " + l * k) + ", donc " + M("x = " + tn(s)) + ".",
{ ctx: "sommefractions", guide: [GS("Multiplie par " + l + ". Que devient le membre de droite ?", l * k, M(l + " \\cdot " + P(k) + " = " + l * k) + "."), GS("Coefficient de " + M("x") + " à gauche ?", co, M(A + " \\cdot " + a + " + " + B + " \\cdot " + c + " = " + co) + "."), GS(M("x = \\ ?") + " (valeur exacte)", s, M(L(co, 0) + " = " + num) + ", " + M("x = " + tn(s)) + ".")],
traps: [TV((k - A * b - B * d) / co, "Le membre de droite aussi est multiplié par " + l + " : " + M(l * k) + ".")] }); },
() => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 6]]), l = lcm(a, b), k = nz(-3, 4), s = l * k, c = s / a + s / b, w = pk(WHO), wrong = c / (l / a + l / b);
return Qv(w + " résout " + M("\\frac{x}{" + a + "} + \\frac{x}{" + b + "} = " + c) + " : « je multiplie par " + l + " : " + M(l / a + "x + " + l / b + "x = " + c) + ", donc " + M("x = " + tn(wrong)) + " ». Trouve l'erreur, puis donne la bonne solution.", s,
w + " n'a pas multiplié le membre de droite : " + M(l / a + "x + " + l / b + "x = " + l * c) + ", donc " + M("x = " + s) + ".",
{ ctx: "erreur", guide: [GS("Multiplie <b>aussi</b> le membre de droite par " + l + " : il vaut ?", l * c, M(l + " \\cdot " + P(c) + " = " + l * c) + "."), GS(M("x = \\ ?"), s, M((l / a + l / b) + "x = " + l * c) + ", " + M("x = " + s) + ".")],
traps: [TV(wrong, "C'est le résultat de " + w + " : une équation reste équilibrée seulement si l'on multiplie <b>les deux</b> membres.")] }); },
],
};


const SPE = {
1: [
() => { const a = R.int(2, 9), b = nz(-9, 9); let c; do c = nz(-9, 9); while (c === b);
return Qs("Résous : " + M(L(a, b) + " = " + c + " + " + a + "x") + "." + ASKS, [], "On soustrait " + M(a + "x") + " des deux côtés : " + M(b + " = " + c) + ", ce qui est faux. Aucun nombre ne convient : " + M("S = \\varnothing") + ".",
{ ctx: "impossible", guide: [GS("Soustrais " + M(a + "x") + " des deux côtés. Combien de " + M("x") + " reste-t-il ?", 0, "Aucun : il reste " + M(b + " = " + c) + "."), GSet("L'égalité " + M(b + " = " + c) + " est fausse. Quelles sont les solutions ?", [], "Aucune : quel que soit " + M("x") + ", les deux membres diffèrent de " + Math.abs(b - c) + ".")],
traps: [TS([0], M("x = 0") + " ne marche pas : " + M(b + " \\ne " + c) + ". Les " + M("x") + " ont disparu et l'égalité restante est fausse : aucune solution."), TA("L'égalité " + M(b + " = " + c) + " est fausse : aucun nombre ne convient.")] }); },
() => { const a = R.int(2, 7), b = nz(-8, 8);
return Qs("Résous : " + M(a + "(x" + sgn(b) + ") = " + L(a, a * b)) + "." + ASKS, [], "On développe : " + M(L(a, a * b) + " = " + L(a, a * b)) + " ; les deux membres sont identiques. Tout nombre est solution : " + M("S = \\mathbb{R}") + ".",
{ ctx: "indeterminee", all: true, guide: [GS("Développe le membre de gauche : quel est le nombre seul ?", a * b, M(a + "(x" + sgn(b) + ") = " + L(a, a * b)) + "."), GSet("On obtient " + M(L(a, a * b) + " = " + L(a, a * b)) + ", soit " + M("0 = 0") + " : vrai. Quelles sont les solutions ?", [], "Tous les nombres (écris « tous ») : l'égalité est vraie pour n'importe quel " + M("x") + ".", true)],
traps: [TS([0], M("0 = 0") + " ne veut pas dire " + M("x = 0") + " : l'égalité est vraie pour <b>tous</b> les nombres. Essaie " + M("x = 5") + "."), TN("L'égalité obtenue, " + M("0 = 0") + ", est vraie : tout nombre est solution, il y en a une infinité.")] }); },
() => { let a, c; do { a = R.int(2, 9); c = R.int(1, 9); } while (a === c); const b = nz(-9, 9);
return Qs("Résous : " + M(L(a, b) + " = " + L(c, b)) + "." + ASKS, [0], M(L(a - c, 0) + " = 0") + ", donc " + M("x = 0") + " : l'équation a <b>une</b> solution, le nombre 0.",
{ ctx: "xzero", guide: [GS("Regroupe : " + M(L(a - c, 0) + " = \\ ?"), 0, M(b + " - " + P(b) + " = 0") + "."), GSet("Un produit " + M(L(a - c, 0)) + " vaut 0 : solutions ?", [0], M("x = 0") + ". Vérification : les deux membres valent " + M(b) + ".")],
traps: [TN("Les " + M("x") + " ne s'éliminent pas : " + M(L(a - c, 0) + " = 0") + " donne " + M("x = 0") + ", qui est une vraie solution."), TA("Essaie " + M("x = 1") + " : " + M(a + b) + " et " + M(c + b) + " ne sont pas égaux. Seul 0 convient.")] }); },
() => { const a = R.int(2, 6), b = nz(-6, 6), c = R.int(1, 5), s = nz(-6, 6), d = (a + c) * s + b - a * c;
return Qs("Résous : " + M(a + "(x - " + c + ")" + sgn(b) + " = " + L(-c, d)) + "." + ASKS, [s], M(L(a, b - a * c) + " = " + L(-c, d)) + ", soit " + M(L(a + c, 0) + " = " + (d - b + a * c)) + ", donc " + M("x = " + s) + ".",
{ ctx: "unique", guide: [GS("Développe et regroupe les " + M("x") + " à gauche : coefficient ?", a + c, M(a + "x + " + c + "x = " + (a + c) + "x") + "."), GSet("Résous " + M(L(a + c, 0) + " = " + (d - b + a * c)) + " :", [s], M("x = " + s) + ".")],
traps: [TN("Les " + M("x") + " ne s'éliminent pas ici : il y a une solution unique."), TS([(d - b + a * c) / (a - c)], "Pour regrouper, on <b>ajoute</b> " + M(c + "x") + " des deux côtés.")] }); },
],
2: [
() => { const k = R.int(2, 5), p = R.int(2, 5), q = nz(-7, 7), r = nz(-7, 7), same = R.rand() < 0.5, t = same ? k * q - p * r : k * q - p * r + nz(-4, 4);
return Qs("Résous : " + M(k + "(" + L(p, q) + ") - " + p + "(" + L(k, r) + ") = " + t) + "." + ASKS, [], "On développe : " + M(L(k * p, k * q) + " - " + p * k + "x" + sgn(-p * r) + " = " + t) + ", soit " + M((k * q - p * r) + " = " + t) + " : " + (same ? "vrai pour tout " + M("x") + " ; " + M("S = \\mathbb{R}") : "faux ; " + M("S = \\varnothing")) + ".",
{ ctx: "parentheses", all: same, guide: [GS("Développe : combien reste-t-il de " + M("x") + " ?", 0, M(k * p + "x - " + p * k + "x = 0") + "."), GS("Quel nombre reste-t-il à gauche ?", k * q - p * r, M(k * q + sgn(-p * r) + " = " + (k * q - p * r)) + "."), GSet(M((k * q - p * r) + " = " + t) + " est " + (same ? "vrai" : "faux") + ". Solutions ?", [], same ? "Tous les nombres." : "Aucune.", same)],
traps: [TS([0], "Les " + M("x") + " ont disparu : la réponse n'est pas " + M("x = 0") + ", elle dépend de l'égalité qui reste."), same ? TN("L'égalité qui reste est <b>vraie</b> : tout nombre est solution.") : TA("L'égalité qui reste est <b>fausse</b> : aucun nombre ne convient.")] }); },
() => { const a = R.int(1, 7), same = R.rand() < 0.5, c = same ? a * a : a * a + nz(-5, 5), s = pk([1, -1]);
return Qs("Résous : " + M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2 = x^2 " + (s > 0 ? "+ " : "- ") + 2 * a + "x + " + c) + "." + ASKS, [], M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2 = x^2 " + (s > 0 ? "+ " : "- ") + 2 * a + "x + " + a * a) + " : il reste " + M(a * a + " = " + c) + ", " + (same ? "vrai : tous les nombres sont solutions" : "faux : aucune solution") + ".",
{ ctx: "identite", all: same, guide: [GS("Développe " + M("(x " + (s > 0 ? "+ " : "- ") + a + ")^2") + " : terme constant ?", a * a, M(a + "^2 = " + a * a) + "."), GSet("Il reste " + M(a * a + " = " + c) + ". Solutions ?", [], same ? "Tous les nombres : c'est une identité." : "Aucune.", same)],
traps: [same ? TN("Les deux membres sont égaux pour tout " + M("x") + " : c'est l'identité remarquable.") : TA("Il reste " + M(a * a + " = " + c) + ", faux : aucune solution."), TS([0], "Les " + M("x") + " s'éliminent : la réponse dépend de l'égalité qui reste, pas de " + M("x = 0") + ".")] }); },
() => { const a = R.int(2, 6), w = pk(WHO);
return Qs(w + " résout " + M(a + "(x + 1) = " + a + "x + " + a) + ". " + (w === "Léa" || w === "Inès" || w === "Mia" || w === "Lina" ? "Elle" : "Il") + " obtient " + M("0 = 0") + " et écrit " + M("S = \\{0\\}") + ". Corrige." + ASKS, [], M("0 = 0") + " est vraie quel que soit " + M("x") + " : tout nombre est solution, " + M("S = \\mathbb{R}") + ". Par exemple " + M("x = 3") + " : " + M(a + " \\cdot 4 = " + 4 * a) + " et " + M(3 * a + " + " + a + " = " + 4 * a) + ".",
{ ctx: "erreur", all: true, guide: [GS("Teste " + M("x = 3") + " : combien vaut le membre de gauche ?", 4 * a, M(a + " \\cdot 4 = " + 4 * a) + ", et le membre de droite aussi : 3 est solution."), GSet("Solutions ?", [], "Tous les nombres.", true)],
traps: [TS([0], "C'est l'erreur de " + w + " : " + M("0 = 0") + " ne signifie pas " + M("x = 0") + "."), TN(M("0 = 0") + " est une égalité <b>vraie</b> : tout nombre convient.")] }); },
() => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = a + b - c; } while (d === 0 || a * b === c * d || [a, b].sort().join() === [c, d].sort().join());
return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")") + "." + ASKS, [], M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d)) + " : les " + M("x^2") + " et les " + M("x") + " s'éliminent, il reste " + M(a * b + " = " + c * d) + ", faux. Aucune solution.",
{ ctx: "produits", guide: [GS("Développe les deux membres. Coefficient de " + M("x") + " à gauche ? (compare avec la droite)", a + b, M(a + b) + " des deux côtés : les " + M("x") + " s'éliminent."), GSet("Il reste " + M(a * b + " = " + c * d) + ". Solutions ?", [], "Aucune.")],
traps: [TS([0], "Il ne reste plus de " + M("x") + " : " + M(a * b + " = " + c * d) + " est faux, donc aucune solution."), TA(M(a * b + " = " + c * d) + " est faux : aucun nombre ne convient.")] }); },
],
3: [
() => { const a = R.int(2, 7), b = R.int(1, 8), c = a - 1;
return Qv("Pour quelle valeur de " + M("k") + " l'équation " + M(a + "(x + " + b + ") - x = " + L(c, 0) + " + k") + " a-t-elle pour solutions tous les nombres ?", a * b, M(L(c, a * b) + " = " + L(c, 0) + " + k") + " : il faut " + M("k = " + a * b) + " (sinon, aucune solution).",
{ ctx: "param-tous", guide: [GS("Développe et réduis le membre de gauche : terme constant ?", a * b, M(a + "x + " + a * b + " - x = " + L(c, a * b)) + "."), GS("Pour que les deux membres soient identiques, " + M("k = \\ ?"), a * b, M("k = " + a * b) + ".")],
traps: [TV(b, "On développe : " + M(a + "(x + " + b + ") = " + a + "x + " + a * b) + "."), TV(0, "Si " + M("k = 0") + ", il reste " + M(a * b + " = 0") + ", faux.")] }); },
() => { const c = R.int(2, 5), b = R.int(1, 6), a = nz(-9, 9), m = 2 * c; if (a === 2 * b) return SPE[3][1]();
return Qv("Pour quelle valeur de " + M("m") + " l'équation " + M("mx" + sgn(a) + " = 2(" + L(c, b) + ")") + " n'a-t-elle aucune solution ?", m, M("mx" + sgn(a) + " = " + L(2 * c, 2 * b)) + " ; si " + M("m = " + m) + ", les " + M("x") + " s'éliminent et il reste " + M(a + " = " + 2 * b) + ", faux : aucune solution.",
{ ctx: "param-aucune", guide: [GS("Développe le membre de droite : coefficient de " + M("x") + " ?", 2 * c, M("2(" + L(c, b) + ") = " + L(2 * c, 2 * b)) + "."), GS("Les " + M("x") + " s'éliminent si " + M("m = \\ ?"), m, "Avec " + M("m = " + m) + " : " + M(a + " = " + 2 * b) + " est faux, donc aucune solution.")],
traps: [TV(c, "Développe d'abord : " + M("2(" + L(c, b) + ") = " + L(2 * c, 2 * b)) + ".")] }); },
() => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + b === c + d || a + b === 0); const k = a + b - c - d, s = (c * d - a * b) / k;
return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(1, b) + ") = (" + L(1, c) + ")(" + L(1, d) + ")") + " (valeur exacte)." + ASKS, [s], M(T2(1, a + b, a * b) + " = " + T2(1, c + d, c * d)) + " : " + M(L(k, 0) + " = " + (c * d - a * b)) + ", donc " + M("x = " + tn(s)) + ".",
{ ctx: "produits-unique", guide: [GS("Développe : les " + M("x^2") + " s'éliminent. Coefficient de " + M("x") + " après regroupement à gauche ?", k, M((a + b) + " - " + P(c + d) + " = " + k) + "."), GSet("Solution ?", [s], M(L(k, 0) + " = " + (c * d - a * b)) + ", " + M("x = " + tn(s)) + ".")],
traps: [TN("Les " + M("x^2") + " s'éliminent, mais pas les " + M("x") + " : il reste une équation du 1er degré, avec une solution."), TS([-s], "Vérifie le signe en regroupant : " + M(L(k, 0) + " = " + (c * d - a * b)) + ".")] }); },
],
};



const FOR = {
1: [
["v = \\frac{d}{t}", "d", "v*t", "v \\cdot t", [], ["v/t", "On multiplie par " + M("t") + " (on ne divise pas)."], "vitesse"],
["U = R \\cdot I", "I", "u/r", "\\frac{U}{R}", [], ["u*r", "Pour défaire « fois " + M("R") + " », on divise par " + M("R") + "."], "electricite"],
["P = 4c", "c", "p/4", "\\frac{P}{4}", [], ["p-4", "Le 4 multiplie " + M("c") + " : on divise par 4."], "perimetre"],
["y = 3x + b", "b", "y-3*x", "y - 3x", [], ["y+3*x", "On soustrait " + M("3x") + " des deux côtés."], "droite"],
["F = m \\cdot a", "m", "f/a", "\\frac{F}{a}", [], ["f*a", "On divise par " + M("a") + "."], "force"],
["p = \\frac{F}{S}", "F", "p*s", "p \\cdot S", [], ["p/s", "On multiplie les deux membres par " + M("S") + "."], "pression"],
["M = \\frac{S}{n}", "S", "m*n", "M \\cdot n", [], ["m/n", "La moyenne est la somme divisée par le nombre de notes : la somme vaut " + M("M \\cdot n") + "."], "moyenne"],
["d = v \\cdot t", "t", "d/v", "\\frac{d}{v}", [], ["v/d", "On divise par " + M("v") + " : " + M("t = \\frac{d}{v}") + ", pas l'inverse."], "duree"],
],
2: [
["v = \\frac{d}{t}", "t", "d/v", "\\frac{d}{v}", [["Multiplie par " + M("t") + " :", "v*t", "v \\cdot t = d"]], ["v/d", M("vt = d") + ", puis on divise par " + M("v") + " : " + M("t = \\frac{d}{v}") + "."], "vitesse"],
["A = \\frac{b \\cdot h}{2}", "h", "2*a/b", "\\frac{2A}{b}", [["Multiplie par 2 : que vaut " + M("b \\cdot h") + " ?", "2*a", "b \\cdot h = 2A"]], ["a/(2*b)", "On multiplie par 2 (pour défaire « divisé par 2 »), puis on divise par " + M("b") + "."], "triangle"],
["P = 2(a + b)", "b", "p/2-a", "\\frac{P}{2} - a", [["Divise par 2 : que vaut " + M("a + b") + " ?", "p/2", "a + b = \\frac{P}{2}"]], ["p/2+a", "On soustrait " + M("a") + " : " + M("b = \\frac{P}{2} - a") + "."], "rectangle"],
["v = u + a \\cdot t", "t", "(v-u)/a", "\\frac{v - u}{a}", [["Soustrais " + M("u") + " : que vaut " + M("a \\cdot t") + " ?", "v-u", "a \\cdot t = v - u"]], ["v/a-u", "On soustrait " + M("u") + " <b>avant</b> de diviser : " + M("t = \\frac{v - u}{a}") + "."], "acceleration"],
["C = \\frac{5(F - 32)}{9}", "F", "9*c/5+32", "\\frac{9C}{5} + 32", [["Multiplie par 9 et divise par 5 : que vaut " + M("F - 32") + " ?", "9*c/5", "F - 32 = \\frac{9C}{5}"]], ["5*c/9+32", "Pour défaire « fois 5, divisé par 9 », on multiplie par 9 et on divise par 5."], "temperature"],
["M = \\frac{a + b}{2}", "b", "2*m-a", "2M - a", [["Multiplie par 2 : que vaut " + M("a + b") + " ?", "2*m", "a + b = 2M"]], ["m/2-a", "On multiplie par 2 (on ne divise pas)."], "milieu"],
["Q = m \\cdot c \\cdot (f - i)", "f", "q/(m*c)+i", "\\frac{Q}{mc} + i", [["Divise par " + M("m \\cdot c") + " : que vaut " + M("f - i") + " ?", "q/(m*c)", "f - i = \\frac{Q}{mc}"]], ["q/(m*c)-i", "On <b>ajoute</b> " + M("i") + " des deux côtés."], "chaleur"],
["p \\cdot V = n \\cdot R \\cdot T", "T", "p*v/(n*r)", "\\frac{pV}{nR}", [], ["n*r/(p*v)", "On divise les deux membres par " + M("nR") + " : " + M("T = \\frac{pV}{nR}") + "."], "gaz"],
],
3: [
["A = \\pi r^2", "r", "sqrt(a/pi)", "\\sqrt{\\frac{A}{\\pi}}", [["Divise par " + M("\\pi") + " : que vaut " + M("r^2") + " ?", "a/pi", "r^2 = \\frac{A}{\\pi}"]], ["a/(2*pi)", "Le rayon est au carré : on divise par " + M("\\pi") + ", puis on prend la racine carrée."], "disque", true],
["K = \\frac{m v^2}{2}", "v", "sqrt(2*k/m)", "\\sqrt{\\frac{2K}{m}}", [["Que vaut " + M("v^2") + " ?", "2*k/m", "v^2 = \\frac{2K}{m}"]], ["2*k/m", "C'est " + M("v^2") + " : il reste à prendre la racine carrée."], "cinetique", true],
["V = \\frac{\\pi r^2 h}{3}", "h", "3*v/(pi*r^2)", "\\frac{3V}{\\pi r^2}", [["Multiplie par 3 : que vaut " + M("\\pi r^2 h") + " ?", "3*v", "\\pi r^2 h = 3V"]], ["v/(3*pi*r^2)", "On multiplie par 3 (pour défaire « divisé par 3 »)."], "cone", true],
["c^2 = a^2 + b^2", "a", "sqrt(c^2-b^2)", "\\sqrt{c^2 - b^2}", [["Que vaut " + M("a^2") + " ?", "c^2-b^2", "a^2 = c^2 - b^2"]], ["c-b", M("\\sqrt{c^2 - b^2}") + " n'est pas " + M("c - b") + " : la racine ne se distribue pas sur une différence."], "pythagore", true],
["\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}", "q", "p*f/(p-f)", "\\frac{pf}{p - f}", [["Que vaut " + M("\\frac{1}{q}") + " ?", "1/f-1/p", "\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p} = \\frac{p - f}{pf}"]], ["f-p", "On ne peut pas inverser terme à terme : on calcule d'abord " + M("\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p}") + ", puis on prend l'inverse."], "lentille", true],
["P = R \\cdot I^2", "I", "sqrt(p/r)", "\\sqrt{\\frac{P}{R}}", [["Que vaut " + M("I^2") + " ?", "p/r", "I^2 = \\frac{P}{R}"]], ["p/(2*r)", "Le carré se défait avec une racine carrée, pas en divisant par 2."], "puissance", true],
["d = \\frac{g t^2}{2}", "t", "sqrt(2*d/g)", "\\sqrt{\\frac{2d}{g}}", [["Que vaut " + M("t^2") + " ?", "2*d/g", "t^2 = \\frac{2d}{g}"]], ["2*d/g", "C'est " + M("t^2") + " : il reste la racine carrée."], "chute", true],
["A = 4\\pi r^2", "r", "sqrt(a/(4*pi))", "\\sqrt{\\frac{A}{4\\pi}}", [["Que vaut " + M("r^2") + " ?", "a/(4*pi)", "r^2 = \\frac{A}{4\\pi}"]], ["sqrt(a)/(4*pi)", "On divise d'abord par " + M("4\\pi") + ", puis on prend la racine de tout le quotient."], "sphere", true],
],
};
const FORMULE = {}; for (const d of [1, 2, 3]) FORMULE[d] = FOR[d].map((F) => () => {
const [f, x, ans, ansT, steps, trap, ctx, pos] = F;
return Qx("Dans la formule " + M(f) + ", exprime " + M(x) + " en fonction des autres lettres. (Écris par exemple « " + x + " = … » ou seulement l'expression" + (pos && /sqrt/.test(ans) ? " ; touche √ pour une racine" : "") + ".)", ans, M(x + " = " + ansT) + ". On isole " + M(x) + " comme une inconnue : on défait les opérations, de l'extérieur vers l'intérieur" + (pos && /sqrt/.test(ans) ? " ; la grandeur est positive, d'où la racine positive" : "") + ".",
{ ctx, pos, guide: [...steps.map(([ask, e, t]) => GX(ask, e, M(t) + ".", pos)), GX("Exprime " + M(x) + " :", ans, M(x + " = " + ansT) + ".", pos)], traps: [TX(trap[0], trap[1])] }); });


const PRQ = {
1: [
() => { const k = pk([3, 4, 5]), even = R.rand() < 0.4, n = even ? 2 * R.int(5, 40) : R.int(8, 60), st = even ? 2 : 1, cst = st * (k * (k - 1)) / 2, S = k * n + cst;
const tl = Array.from({ length: k }, (_, i) => (i ? "(n + " + st * i + ")" : "n")), sumT = (k >= 5 ? [tl[0], tl[1], "\\ldots", tl[k - 1]] : tl).join(" + ");
return Qv("La somme de " + k + " nombres " + (even ? "pairs" : "entiers") + " consécutifs vaut " + M(S) + ". Quel est le plus petit ?", n, "Avec " + M("n") + " le plus petit : " + M(sumT + " = " + k + "n + " + cst + " = " + S) + ", donc " + M(k + "n = " + (S - cst)) + " et " + M("n = " + n) + ".",
{ ctx: "consecutifs", guide: [GS("Avec " + M("n") + " le plus petit, la somme s'écrit " + M(k + "n + \\ ?") + ". Que vaut le nombre ?", cst, M(st + (k > 2 ? " + " + 2 * st : "") + (k > 3 ? " + " + 3 * st : "") + (k > 4 ? " + " + 4 * st : "") + " = " + cst) + "."), GS(M(k + "n = \\ ?"), S - cst, M(S + " - " + cst + " = " + (S - cst)) + "."), GS(M("n = \\ ?"), n, M("n = " + n) + " ; vérifie en additionnant.")],
traps: [TV(S / k, "C'est la moyenne des " + k + " nombres, donc celui du milieu" + (k % 2 ? "" : " (ou presque)") + " : on demande le plus petit.")] }); },
() => { let a, c; do { a = R.int(2, 9); c = R.int(2, 9); } while (a <= c); const x = R.int(2, 15), b = R.int(1, 15), d = (a - c) * x - b; if (d <= 0) return PRQ[1][1]();
const [u, v] = pk([["Catherine", "Michel"], ["Lina", "Noé"], ["Inès", "Yanis"]]);
return Qv(u + " et " + v + " affichent le même nombre sur leurs calculatrices. " + u + " le multiplie par " + a + ", puis retire " + b + ". " + v + " le multiplie par " + c + ", puis ajoute " + d + ". Ils obtiennent le même résultat. Quel nombre avaient-ils affiché ?", x, M(a + "x - " + b + " = " + c + "x + " + d) + ", donc " + (a - c === 1 ? "" : M((a - c) + "x = " + (b + d)) + " et ") + M("x = " + x) + ". Vérification : " + M(a * x - b) + " des deux côtés.",
{ ctx: "calculatrices", guide: [GS("L'équation est " + M(a + "x - " + b + " = " + c + "x + " + d) + ". Regroupe : " + M((a - c) + "x = \\ ?"), b + d, M(d + " + " + b + " = " + (b + d)) + "."), GS(M("x = \\ ?"), x, M("x = " + x) + ".")],
traps: [TV((d - b) / (a - c), "En faisant passer " + M("-" + b) + " à droite, on ajoute " + b + " : " + M(d + " + " + b) + ".")] }); },
() => { const n = R.int(4, 6); let notes, m, x; for (let k = 0; k < 50; k++) { notes = Array.from({ length: n }, () => pk([3, 3.5, 4, 4.5, 5, 5.5, 6])); m = pk([4, 4.5, 5]); x = m * (n + 1) - notes.reduce((s, v) => s + v, 0); if (x >= 2 && x <= 6 && x !== m) break; }
if (!(x >= 2 && x <= 6 && x !== m)) return PRQ[1][0]();
const S = notes.reduce((s, v) => s + v, 0);
return Qv("Un élève a obtenu les notes " + notes.map((v) => M(dec(v))).join(", ") + ". Quelle note doit-il obtenir au prochain test pour avoir exactement " + M(dec(m)) + " de moyenne ?", x, "Avec " + M("x") + " la note : " + M("\\frac{" + dec(S) + " + x}{" + (n + 1) + "} = " + dec(m)) + ", donc " + M(dec(S) + " + x = " + dec(m * (n + 1))) + " et " + M("x = " + dec(x)) + ".",
{ ctx: "notes", guide: [GS("Somme des " + (n + 1) + " notes nécessaire pour une moyenne de " + M(dec(m)) + " ?", m * (n + 1), M(dec(m) + " \\cdot " + (n + 1) + " = " + dec(m * (n + 1))) + "."), GS("Somme des notes déjà obtenues ?", S, M(dec(S)) + "."), GS(M("x = \\ ?"), x, M(dec(m * (n + 1)) + " - " + dec(S) + " = " + dec(x)) + ".")],
traps: [TV(m * n - S, "Il y aura " + (n + 1) + " notes en tout (avec la prochaine) : la somme doit valoir " + M(dec(m) + " \\cdot " + (n + 1)) + ".")] }); },
() => { const k = pk([2, 3, 4]), x = k === 2 ? R.int(22, 32) : k === 3 ? R.int(10, 16) : R.int(15, 19), y = pk([3, 5, 10]),  T = (k + 1) * x + 2 * y, who = k === 4 ? pk([["Une grand-mère", "son petit-fils", "la grand-mère"], ["Un grand-père", "sa petite-fille", "le grand-père"]]) : pk([["Un père", "son fils", "le père"], ["Une mère", "sa fille", "la mère"], ["Une tante", "son neveu", "la tante"]]);
return Qv(who[0] + " a " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de l'âge de " + who[1] + ". Dans " + y + " ans, " + (/^Une/.test(who[0]) && /^sa /.test(who[1]) ? "elles" : "ils") + " auront à eux deux " + T + " ans. Quel âge a " + who[2] + " aujourd'hui ?", k * x,
"Âge de " + who[1] + " : " + M("x") + ". Dans " + y + " ans : " + M("(x + " + y + ") + (" + k + "x + " + y + ") = " + T) + ", donc " + M((k + 1) + "x = " + (T - 2 * y)) + ", " + M("x = " + x) + ", et " + who[2] + " a " + M(k + " \\cdot " + x + " = " + k * x) + " ans.",
{ ctx: "ages", guide: [GS("Avec " + M("x") + " l'âge de " + who[1] + ", dans " + y + " ans la somme vaut " + M((k + 1) + "x + \\ ?") + ". Le nombre ?", 2 * y, M(y + " + " + y + " = " + 2 * y) + " : chacun vieillit de " + y + " ans."), GS("Âge de " + who[1] + " : " + M("x = \\ ?"), x, M((k + 1) + "x = " + (T - 2 * y)) + ", " + M("x = " + x) + "."), GS("Âge de " + who[2] + " aujourd'hui ?", k * x, M(k * x) + " ans.")],
traps: [TV(x, "C'est l'âge de " + who[1] + " : on demande celui de " + who[2] + "."), TV((k * (T - y)) / (k + 1), "Dans " + y + " ans, <b>chacun</b> a " + y + " ans de plus : on retire " + 2 * y + " ans.")] }); },
],
2: [
() => { const p = pk([10, 15, 20, 25, 30, 40]), x = 20 * R.int(2, 30), P = (x * (100 - p)) / 100, obj = pk(["une veste", "un vélo", "une console", "un téléphone", "une tente"]);
return Qv("Après une réduction de " + p + " %, " + obj + " coûte " + M(nb(P)) + " CHF. Quel était son prix avant la réduction (en CHF) ?", x, "Le prix payé représente " + (100 - p) + " % du prix initial : " + M(dec((100 - p) / 100) + " \\cdot x = " + nb(P)) + ", donc " + M("x = " + nb(x)) + " CHF.",
{ ctx: "reduction", guide: [GS("Le prix payé représente quel pourcentage du prix initial ?", 100 - p, M("100 - " + p + " = " + (100 - p)) + " %."), GS("Résous " + M(dec((100 - p) / 100) + " \\cdot x = " + nb(P)) + " : " + M("x = \\ ?"), x, M("x = \\frac{" + nb(P) + "}{" + dec((100 - p) / 100) + "} = " + nb(x)) + " CHF.")],
traps: [TV(P * (1 + p / 100), "Ajouter " + p + " % au prix réduit ne redonne pas le prix initial : les " + p + " % se calculaient sur le prix initial."), TV(P + p, "La réduction est un pourcentage, pas un montant en CHF.")] }); },
() => { const C = pk([[[1, 4], [2, 3], "de rock", "de rap", "chansons", "autres chansons sont du reggae"], [[1, 3], [1, 2], "des romans", "des BD", "livres", "autres livres sont des atlas"], [[2, 5], [1, 3], "de pop", "de jazz", "chansons", "autres chansons sont du rap"], [[1, 6], [3, 4], "au football", "au basket", "élèves", "autres élèves jouent au tennis"], [[3, 8], [1, 4], "de rap", "de rock", "chansons", "autres chansons sont du jazz"]]);
const [[a1, b1], [a2, b2]] = C, num = b1 * b2 - a1 * b2 - a2 * b1, den = b1 * b2, g = G(num, den), N = num / g, D = den / g, k = R.int(2, 6), x = D * k, left = N * k;
return Qv("Dans une liste de " + C[4] + ", " + M(frac(a1, b1)) + " sont " + C[2] + ", " + M(frac(a2, b2)) + " sont " + C[3] + ", et les " + left + " " + C[5] + ". Combien y en a-t-il en tout ?", x, "Il reste " + M("1 - " + frac(a1, b1) + " - " + frac(a2, b2) + " = " + frac(N, D)) + " du total : " + M(frac(N, D) + "x = " + left) + ", donc " + M("x = " + x) + ".",
{ ctx: "fractions", guide: [GS("Quelle fraction du total reste-t-il ?", N / D, M(frac(N, D)) + "."), GS("Résous " + M(frac(N, D) + " x = " + left) + " : " + M("x = \\ ?"), x, M("x = " + left + " \\cdot " + frac(D, N) + " = " + x) + ".")],
traps: [TV((left * N) / D, "On divise par la fraction (on multiplie par son inverse) : " + M(left + " \\cdot " + frac(D, N)) + "."), TV(left * (b1 + b2), "On cherche le total : la part qui reste, " + M(frac(N, D)) + ", correspond à " + left + ".")] }); },
() => { const n = pk([3, 4, 5]), d = pk([5, 10, 15, 20]), x = 5 * R.int(4, 30), T = n * x + (d * n * (n - 1)) / 2, what = pk([["Paul lit un livre", "pages", "lit"], ["Une cycliste s'entraîne", "km", "parcourt"], ["Un apprenti range des cartons", "cartons", "range"]]);

return Qv(what[0] + " en " + n + " jours : en tout " + T + " " + what[1] + ". Chaque jour, " + (what[2] === "lit" ? "il lit" : what[2] === "parcourt" ? "elle parcourt" : "il range") + " " + d + " " + what[1] + " de plus que la veille. Combien le premier jour ?", x, M(Array.from({ length: n }, (_, i) => (i ? "(x + " + d * i + ")" : "x")).filter((t, i) => n < 5 || i < 2 || i === n - 1).map((t, i) => (n >= 5 && i === 2 ? "\\ldots + " + t : t)).join(" + ") + " = " + n + "x + " + (d * n * (n - 1)) / 2 + " = " + T) + ", donc " + M(n + "x = " + (T - (d * n * (n - 1)) / 2)) + " et " + M("x = " + x) + ".",
{ ctx: "suite", guide: [GS("Avec " + M("x") + " le premier jour, le total s'écrit " + M(n + "x + \\ ?") + ". Le nombre ?", (d * n * (n - 1)) / 2, M(Array.from({ length: n - 1 }, (_, i) => d * (i + 1)).join(" + ") + " = " + (d * n * (n - 1)) / 2) + "."), GS(M("x = \\ ?"), x, M(n + "x = " + (T - (d * n * (n - 1)) / 2)) + ", " + M("x = " + x) + ".")],
traps: [TV(T / n, "C'est la moyenne par jour : le premier jour est en dessous, car chaque jour en ajoute " + d + ".")] }); },
() => { const b = pk([2, 3, 4, 5]), h = pk([1, 1.5, 2, 2.5]), B = b + pk([1, 2, 3, 4]), A = ((B + b) * h) / 2;
return Qv("La coupe d'un canal est un trapèze de petite base " + M(b) + " m et de hauteur " + M(dec(h)) + " m. Quelle doit être la grande base (en m) pour que l'aire de la coupe soit " + M(dec(A)) + " m² ?", B, M("\\frac{(B + " + b + ") \\cdot " + dec(h) + "}{2} = " + dec(A)) + ", donc " + M("B + " + b + " = \\frac{2 \\cdot " + dec(A) + "}{" + dec(h) + "} = " + dec(B + b)) + " et " + M("B = " + dec(B)) + " m.",
{ ctx: "trapeze", fig: FIG.trapezoid("B = ?", b + " m", decTxt(h) + " m"), guide: [GS("Multiplie par 2 et divise par " + M(dec(h)) + " : que vaut " + M("B + " + b) + " ?", B + b, M("\\frac{2 \\cdot " + dec(A) + "}{" + dec(h) + "} = " + dec(B + b)) + "."), GS(M("B = \\ ?"), B, M(dec(B + b) + " - " + b + " = " + dec(B)) + " m.")],
traps: [TV(B + b, "C'est la somme des deux bases : retire la petite base."), TV(A / h - b, "L'aire d'un trapèze se divise par 2 : on multiplie donc par 2 avant tout.")] }); },
],
3: [
() => { let n, k, a, x; for (let t = 0; t < 80; t++) { n = R.int(18, 30); k = R.int(2, 5); a = pk([1.5, 2, 2.5, 3, 4]); x = ((n - k) * a) / k; if (Number.isInteger(x * 2) && x >= 12 && x <= 45) break; }
if (!(Number.isInteger(x * 2) && x >= 12 && x <= 45)) return PRQ[3][1]();
return Qv("Les " + n + " élèves d'une classe vont au restaurant. Au moment de payer, " + k + " d'entre eux ont oublié leur porte-monnaie. Les autres paient chacun " + M(dec(a)) + " CHF de plus que le prix de leur menu. Quel est le prix d'un menu (en CHF) ?", x,
"Prix " + M("x") + " : " + M("(" + n + " - " + k + ")(x + " + dec(a) + ") = " + n + "x") + ", soit " + M((n - k) + "x + " + dec((n - k) * a) + " = " + n + "x") + ", donc " + M(k + "x = " + dec((n - k) * a)) + " et " + M("x = " + dec(x)) + " CHF.",
{ ctx: "restaurant", guide: [GS("L'addition totale vaut " + M(n + "x") + ". Elle est payée par combien d'élèves ?", n - k, M(n + " - " + k + " = " + (n - k)) + "."), GS("Développe " + M((n - k) + "(x + " + dec(a) + ") = " + n + "x") + " et regroupe : " + M(k + "x = \\ ?"), (n - k) * a, M((n - k) + " \\cdot " + dec(a) + " = " + dec((n - k) * a)) + "."), GS(M("x = \\ ?"), x, M("x = " + dec(x)) + " CHF.")],
traps: [TV((n * a) / k, "Ce sont les " + (n - k) + " élèves présents qui paient le supplément, pas les " + n + "."), TV((n - k) * a, "C'est le supplément total : il couvre " + k + " menus.")] }); },
() => { const w = pk([20, 22, 24, 25, 26]), h = R.int(3, 12), S = 40 * w + 1.5 * w * h;
return Qv("Le salaire horaire d'un employé est de " + w + " CHF pour les 40 premières heures de la semaine ; chaque heure supplémentaire est payée une fois et demie le tarif normal. Cette semaine, il a gagné " + M(nb(S)) + " CHF. Combien d'heures supplémentaires a-t-il faites ?", h,
M("40 \\cdot " + w + " + " + dec(1.5 * w) + " \\cdot h = " + nb(S)) + ", donc " + M(dec(1.5 * w) + "h = " + nb(S - 40 * w)) + " et " + M("h = " + h) + ".",
{ ctx: "salaire", guide: [GS("Salaire des 40 premières heures ?", 40 * w, M("40 \\cdot " + w + " = " + nb(40 * w)) + " CHF."), GS("Prix d'une heure supplémentaire ?", 1.5 * w, M("1{,}5 \\cdot " + w + " = " + dec(1.5 * w)) + " CHF."), GS(M("h = \\ ?"), h, M("\\frac{" + nb(S - 40 * w) + "}{" + dec(1.5 * w) + "} = " + h) + ".")],
traps: [TV((S - 40 * w) / w, "Les heures supplémentaires sont payées " + M(dec(1.5 * w)) + " CHF, pas " + w + " CHF.")] }); },
() => { const v1 = pk([15, 18, 20, 24]), v2 = pk([40, 45, 50, 60, 72]), t0 = pk([0.5, 1, 1.5, 2]), t = (v1 * t0) / (v2 - v1);
if (!Number.isInteger(t * 4)) return PRQ[3][2]();
return Qv("Une cycliste part de Genève à " + v1 + " km/h. " + decTxt(t0) + " h plus tard, une voiture part du même endroit, sur la même route, à " + v2 + " km/h. Au bout de combien de temps (en h, après son départ) la voiture rattrape-t-elle la cycliste ?", t,
"En " + M("t") + " heures, la voiture fait " + M(v2 + "t") + " km et la cycliste " + M(v1 + "(t + " + dec(t0) + ")") + " km : " + M(v2 + "t = " + v1 + "t + " + dec(v1 * t0)) + ", donc " + M((v2 - v1) + "t = " + dec(v1 * t0)) + " et " + M("t = " + dec(t)) + " h.",
{ ctx: "poursuite", guide: [GS("Quelle avance (en km) la cycliste a-t-elle au départ de la voiture ?", v1 * t0, M(v1 + " \\cdot " + dec(t0) + " = " + dec(v1 * t0)) + " km."), GS("De combien de km/h la voiture va-t-elle plus vite ?", v2 - v1, M(v2 - v1) + " km/h : elle grignote l'avance."), GS(M("t = \\ ?"), t, M("\\frac{" + dec(v1 * t0) + "}{" + (v2 - v1) + "} = " + dec(t)) + " h.")],
traps: [TV((v1 * t0) / (v2 + v1), "Elles roulent dans le même sens : l'écart diminue de " + M(v2 + " - " + v1) + " km/h, pas de " + M(v2 + " + " + v1) + ".")] }); },
() => { const lieu = pk([["La piscine", "une entrée"], ["Le cinéma", "une séance"], ["La patinoire", "une entrée"]]), cine = lieu[0] === "Le cinéma" , a = cine ? pk([16, 17, 18, 19, 20]) : pk([6, 7, 8, 9, 10]), b = cine ? pk([10, 11, 12]) : pk([3, 4, 5].filter((v) => v < a)), x = R.int(8, 25), A = (a - b) * x;
return Qv(lieu[0] + " propose " + lieu[1] + " à " + a + " CHF, ou un abonnement annuel à " + A + " CHF qui fait payer " + lieu[1] + " " + b + " CHF. Pour combien d'entrées les deux formules coûtent-elles la même chose ?", x, M(a + "x = " + A + " + " + b + "x") + ", donc " + M((a - b) + "x = " + A) + " et " + M("x = " + x) + ". Au-delà, l'abonnement est plus avantageux.",
{ ctx: "tarifs", guide: [GS("Écris " + M(a + "x = " + A + " + " + b + "x") + ". Regroupe : coefficient de " + M("x") + " ?", a - b, M(a + " - " + b + " = " + (a - b)) + "."), GS(M("x = \\ ?"), x, M("\\frac{" + A + "}{" + (a - b) + "} = " + x) + ".")],
traps: [TV(A / a, "L'abonnement coûte " + A + " CHF <b>plus</b> " + b + " CHF par entrée : on compare " + M(a + "x") + " et " + M(A + " + " + b + "x") + ".")] }); },
() => { const k = pk([2, 3]), r = pk([8, 12, 16, 24]), who = pk(["prunes", "cerises", "noix"]);
const X = k === 3 ? (r * 27) / 8 : r * 4; if (!Number.isInteger(X)) return PRQ[3][4]();
const frx = k === 3 ? "un tiers" : "la moitié", f = k === 3 ? 2 / 3 : 1 / 2, n = k === 3 ? 3 : 2;
return Qv((n === 3 ? "Trois amis" : "Deux amis") + " partagent un sac de " + who + " pendant la nuit. Chacun se réveille à son tour et mange " + frx + " de ce qui reste dans le sac. Au matin, il reste " + r + " " + who + ". Combien y en avait-il au départ ?", X,
"Chaque fois, il reste " + M(frac(k - 1, k)) + " du sac : " + M("x \\cdot (" + frac(k - 1, k) + ")^" + n + " = " + r) + ", donc " + M("x = " + r + " \\cdot (" + frac(k, k - 1) + ")^" + n + " = " + X) + ".",
{ ctx: "partage", guide: [GS("Quelle fraction du sac reste-t-il après les " + n + " réveils ?", f ** n, M("(" + frac(k - 1, k) + ")^" + n + " = " + frac((k - 1) ** n, k ** n)) + "."), GS(M("x = \\ ?"), X, M(r + " : " + frac((k - 1) ** n, k ** n) + " = " + X) + ".")],
traps: [TV(r * (k / (k - 1)) ** (n - 1), "Il y a " + n + " réveils : on remonte " + n + " fois en divisant par " + M(frac(k - 1, k)) + "."), TV(r * (n + 1), "Chacun mange " + frx + " de <b>ce qui reste</b> : les fractions se multiplient, elles ne s'additionnent pas.")] }); },
],
};


const E2F = {
1: [
() => { const k = R.int(2, 12), c = pk([0, R.int(1, 20)]), v = pk(["x", "t", "u"]);
return Qs("Résous : " + M(v + "^2" + (c ? " + " + c : "") + " = " + (k * k + c)) + "." + ASK, [-k, k], M(v + "^2 = " + k * k) + ", donc " + M(v + " = " + k) + " ou " + M(v + " = -" + k) + " : " + SS([-k, k]) + ".",
{ ctx: "direct", guide: [GS(M(v + "^2 = \\ ?"), k * k, M(v + "^2 = " + k * k) + "."), GSet("Quels nombres ont " + k * k + " pour carré ?", [-k, k], M(k) + " et " + M(-k) + " : " + M("(-" + k + ")^2 = " + k * k) + " aussi.")],
traps: [TS([k], "N'oublie pas la solution négative : " + M("(-" + k + ")^2 = " + k * k) + "."), TS([-(k * k), k * k], "C'est " + M(v + "^2") + " qui vaut " + k * k + " : il faut encore prendre la racine carrée.")] }); },
() => { const [p, q] = pk([[3, 2], [5, 2], [2, 3], [4, 3], [5, 3], [3, 4], [5, 4], [1, 2], [1, 3], [7, 2]]);
return Qs("Résous : " + M(q * q + "x^2 = " + p * p) + " (valeurs exactes)." + ASK, [-p / q, p / q], M("x^2 = " + frac(p * p, q * q)) + ", donc " + M("x = \\pm " + frac(p, q)) + " : " + SS([-p / q, p / q]) + ".",
{ ctx: "direct-frac", guide: [GS(M("x^2 = \\ ?"), (p * p) / (q * q), M(frac(p * p, q * q)) + "."), GSet("Solutions ?", [-p / q, p / q], M("\\pm\\sqrt{" + frac(p * p, q * q) + "} = \\pm " + frac(p, q)) + ".")],
traps: [TS([p / q], "Il y a deux solutions : " + M(frac(p, q)) + " et " + M("-" + frac(p, q)) + "."), TS([-(p * p) / (q * q), (p * p) / (q * q)], "C'est " + M("x^2") + " : prends la racine carrée.")] }); },
() => { const c = R.int(1, 12);
if (R.rand() < 0.4) { const r = R.int(2, 9); return Qs("Résous : " + M("x^2 + " + c + " = " + (r * r + c)) + "." + ASK, [-r, r], M("x^2 = " + r * r) + " : " + SS([-r, r]) + ".", { ctx: "direct-plus", guide: [GS(M("x^2 = \\ ?"), r * r, M(r * r) + "."), GSet("Solutions ?", [-r, r], M("\\pm " + r) + ".")], traps: [TS([r], "Et " + M(-r) + " ? Son carré vaut aussi " + r * r + "."), TN(M("x^2 = " + r * r) + " est positif : il y a deux solutions.")] }); }
const K = pk([1, 4, 9, 16, 25, 36, 2, 5, 7]), rhs = c - K;
return Qs("Résous : " + M("x^2 + " + c + " = " + rhs) + "." + ASK, [], M("x^2 = " + (rhs - c)) + " : un carré n'est jamais négatif. Aucune solution, " + M("S = \\varnothing") + ".",
{ ctx: "direct-plus", guide: [GS(M("x^2 = \\ ?"), rhs - c, M(rhs + " - " + c + " = " + (rhs - c)) + "."), GSet("Un carré peut-il valoir " + (rhs - c) + " ? Solutions ?", [], "Aucune : un carré est toujours positif ou nul.")],
traps: [TS([-Math.sqrt(K), Math.sqrt(K)], "Vérifie : " + M("(" + rt(K) + ")^2 = " + K) + ", pas " + M(-K) + ". Un carré n'est jamais négatif.")] }); },
() => { const k = nz(-12, 12), v = pk(["x", "y", "t"]);
return Qs("Résous : " + M(v + "^2 = " + k + v) + "." + ASK, [0, k], "On ramène tout à gauche : " + M(v + "^2 " + (k < 0 ? "+ " + -k : "- " + k) + v + " = 0") + ", soit " + M(v + "(" + xm(k, v) + ") = 0") + " : " + M(v + " = 0") + " ou " + M(v + " = " + k) + ".",
{ ctx: "evidence", guide: [GS("Ramène à 0 et mets " + M(v) + " en évidence : " + M(v + "(" + v + " - \\ ?) = 0") + ". Le nombre ?", k, M(v + "(" + xm(k, v) + ") = 0") + "."), GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [0, k], M(v + " = 0") + " ou " + M(v + " = " + k) + ".")],
traps: [TS([k], "Tu as divisé par " + M(v) + " : tu as perdu la solution " + M(v + " = 0") + ". On ne divise jamais par l'inconnue.")] }); },
],
2: [
() => { const g = R.int(2, 7), p = R.int(1, 5), q = pk([1, 2, 3, 4, 5, 6].filter((v) => G(v, p) === 1 && v !== p)), s = pk([1, -1]), v = pk(["x", "t", "z"]);
return Qs("Résous : " + M(g * q + v + "^2 " + (s > 0 ? "+ " : "- ") + g * p + v + " = 0") + " (valeurs exactes)." + ASK, [0, (-s * p) / q], M(g + v + "(" + q + v + (s > 0 ? " + " : " - ") + p + ") = 0") + " : " + M(v + " = 0") + " ou " + M(v + " = " + tn((-s * p) / q)) + ".",
{ ctx: "evidence-frac", guide: [GS("Plus grand facteur numérique commun ?", g, M(g) + " (avec " + M(v) + ") : " + M(g + v + "(" + q + v + (s > 0 ? " + " : " - ") + p + ")") + "."), GSet("Solutions ?", [0, (-s * p) / q], M(v + " = 0") + " ou " + M(q + v + (s > 0 ? " + " : " - ") + p + " = 0 \\iff " + v + " = " + tn((-s * p) / q)) + ".")],
traps: [TS([(-s * p) / q], "Et le facteur " + M(g + v) + " ? Il s'annule pour " + M(v + " = 0") + "."), TS([0, (s * p) / q], "Attention au signe : " + M(q + v + (s > 0 ? " + " : " - ") + p + " = 0") + " donne " + M(v + " = " + tn((-s * p) / q)) + ".")] }); },
() => { const a = nz(-7, 7), b = R.int(1, 9);
return Qs("Résous : " + M("(" + L(1, a) + ")^2 = " + b * b) + "." + ASK, [-a - b, -a + b], M(L(1, a) + " = " + b) + " ou " + M(L(1, a) + " = -" + b) + ", donc " + M("x = " + (b - a)) + " ou " + M("x = " + (-b - a)) + ".",
{ ctx: "carre-egal", guide: [GS(M(L(1, a) + " = \\pm \\ ?") + " (le nombre positif)", b, M("\\sqrt{" + b * b + "} = " + b) + "."), GSet("Résous " + M(L(1, a) + " = " + b) + " et " + M(L(1, a) + " = -" + b) + " :", [-a - b, -a + b], M("x = " + (b - a)) + " ou " + M("x = " + (-b - a)) + ".")],
traps: [TS([b - a], "Il y a deux cas : " + M(L(1, a) + " = " + b) + " <b>ou</b> " + M(L(1, a) + " = -" + b) + "."), TS([b * b - a], "On prend la racine carrée : " + M(L(1, a) + " = \\pm " + b) + ".")] }); },
() => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q);
return Qs("Résous : " + M(T2(1, -(p + q), p * q) + " = 0") + "." + ASK, [p, q], "Deux nombres de somme " + M(-(p + q)) + " et de produit " + M(p * q) + " : " + M(-p) + " et " + M(-q) + ". " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + ", donc " + SS([p, q]) + ".",
{ ctx: "trinome", guide: [GS("Factorise " + M("(x + a)(x + b)") + " : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Donne le plus petit.", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions de " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " ?", [p, q], SS([p, q]) + " : les solutions sont les <b>opposés</b> des nombres trouvés.")],
traps: [TS([-p, -q], "Ce sont les nombres de la factorisation : " + M("x " + (p < 0 ? "+ " + -p : "- " + p) + " = 0") + " donne " + M("x = " + p) + ". Les solutions sont leurs opposés.")] }); },
() => { const a = nz(-9, 9);
return Qs("Résous : " + M(T2(1, -2 * a, a * a) + " = 0") + "." + ASK, [a], M("(" + xm(a) + ")^2 = 0") + " : une seule solution, " + M("x = " + a) + ".",
{ ctx: "carre-parfait", guide: [GS("C'est un carré parfait " + M("(x - a)^2") + " : " + M("a = \\ ?"), a, M("(" + xm(a) + ")^2 = " + T2(1, -2 * a, a * a)) + "."), GSet("Solutions ?", [a], M("x = " + a) + " (solution double).")],
traps: [TS([-a, a], M("(" + xm(a) + ")^2 = 0") + " seulement si " + M(xm(a) + " = 0") + " : une seule solution."), TS([-a], "Attention au signe : " + M(xm(a) + " = 0 \\iff x = " + a) + ".")] }); },
() => { let p, q; do { p = R.int(2, 9); q = -R.int(2, 9); } while (p === -q); const b = -(p + q), c = -p * q;
return Qs("Résous : " + M("x^2" + sgn(b) + "x = " + c) + "." + ASK, [p, q], "On ramène à 0 : " + M(T2(1, b, -c) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([p, q]) + ".",
{ ctx: "ramener-zero", guide: [GS("Ramène à 0 : " + M("x^2" + sgn(b) + "x - \\ ? = 0") + ". Le nombre ?", c, M(T2(1, b, -c) + " = 0") + "."), GS("Deux nombres de produit " + M(-c) + " et de somme " + M(b) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
traps: [TS([c, c - b], "Le produit nul ne marche qu'avec 0 de l'autre côté : " + M("x(x" + sgn(b) + ") = " + c) + " ne dit pas que " + M("x = " + c) + ".")] }); },
],
3: [
() => { const a = nz(-7, 7), b = nz(-6, 6), c = nz(-6, 6); if (b + c === -a || b + c === 0) return E2F[3][0]();
return Qs("Résous : " + M("(" + L(1, a) + ")(" + L(2, -b) + ") - (" + L(1, a) + ")(" + L(1, c) + ") = 0") + "." + ASK, [-a, b + c], "Facteur commun " + M("(" + L(1, a) + ")") + " : " + M("(" + L(1, a) + ")[(" + L(2, -b) + ") - (" + L(1, c) + ")] = (" + L(1, a) + ")(" + L(1, -b - c) + ") = 0") + " : " + SS([-a, b + c]) + ".",
{ ctx: "facteur-commun", guide: [GS("Mets " + M("(" + L(1, a) + ")") + " en évidence. Il reste " + M("(" + L(2, -b) + ") - (" + L(1, c) + ") = x - \\ ?"), b + c, M(L(1, -b - c)) + "."), GSet("Solutions ?", [-a, b + c], SS([-a, b + c]) + ".")],
traps: [TS([b + c], "Tu as divisé par " + M("(" + L(1, a) + ")") + " : tu as perdu la solution " + M("x = " + -a) + "."), TS([-a, b - c], "Attention : " + M("-(" + L(1, c) + ") = " + L(-1, -c)) + ".")] }); },
() => { const [a, c] = pk([[3, 1], [2, 1], [3, 2], [4, 1], [5, 3]]); let r1, r2, b, d, ok = false;
for (let t = 0; t < 60 && !ok; t++) { r1 = nz(-6, 6); r2 = nz(-6, 6); const A = (a - c) * r1, B = -(a + c) * r2; if ((A + B) % 2) continue; d = (A + B) / 2; b = (B - A) / 2; ok = r1 !== r2 && b !== 0 && d !== 0 && b !== d; }
if (!ok) return E2F[3][1]();
const x1 = (d - b) / (a - c), x2 = -(d + b) / (a + c);
return Qs("Résous : " + M("(" + L(a, b) + ")^2 = (" + L(c, d) + ")^2") + "." + ASK, [x1, x2], M("A^2 = B^2 \\iff A = B") + " ou " + M("A = -B") + " : " + M(L(a, b) + " = " + L(c, d)) + " donne " + M("x = " + tn(x1)) + " ; " + M(L(a, b) + " = " + L(-c, -d)) + " donne " + M("x = " + tn(x2)) + ".",
{ ctx: "carres-egaux", guide: [GS("Premier cas, " + M(L(a, b) + " = " + L(c, d)) + " : " + M("x = \\ ?"), x1, M("x = " + tn(x1)) + "."), GSet("Deuxième cas, " + M(L(a, b) + " = -(" + L(c, d) + ")") + ". Toutes les solutions ?", [x1, x2], SS([x1, x2]) + ".")],
traps: [TS([x1], "Deux carrés égaux : " + M("A = B") + " <b>ou</b> " + M("A = -B") + ". Il manque un cas.")] }); },
() => { const k = pk([2, 3, 5]); let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q || p === -q);
return Qs("Résous : " + M(T2(k, -k * (p + q), k * p * q) + " = 0") + "." + ASK, [p, q], M(k + "(" + T2(1, -(p + q), p * q) + ") = " + k + "(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([p, q]) + " (le facteur " + k + " ne s'annule jamais).",
{ ctx: "facteur-num", guide: [GS("Mets le facteur numérique en évidence :", k, M(k + "(" + T2(1, -(p + q), p * q) + ")") + "."), GS("Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
traps: [TS([-p, -q], "Les solutions sont les opposés des nombres de la factorisation."), TS([0, p, q], "Le facteur " + k + " ne vaut jamais 0 : il ne donne pas de solution.")] }); },
() => { let p, q; do { p = R.int(2, 9); q = R.int(1, 8); } while (p === q); const a = p - q, c = p * q, w = pk(WHO);
return Qs(w + " résout " + M("x(x - " + a + ") = " + c) + " : « " + M("x = " + c) + " ou " + M("x - " + a + " = " + c) + ", donc " + M("x = " + c) + " ou " + M("x = " + (c + a)) + " ». Trouve l'erreur et résous correctement." + ASK, [p, -q],
"Le produit nul ne marche qu'avec 0 : on ramène à " + M(T2(1, -a, -c) + " = 0") + ", soit " + M("(" + xm(p) + ")(" + xm(-q) + ") = 0") + " : " + SS([p, -q]) + ".",
{ ctx: "erreur", guide: [GS("Ramène à 0 : " + M("x^2 - " + a + "x - \\ ? = 0") + ". Le nombre ?", c, M(T2(1, -a, -c) + " = 0") + "."), GSet("Factorise et résous :", [p, -q], M("(" + xm(p) + ")(" + xm(-q) + ") = 0") + ", " + SS([p, -q]) + ".")],
traps: [TS([c, c + a], "C'est l'erreur de " + w + " : un produit égal à " + c + " ne dit rien sur chaque facteur. Seul 0 le permet.")] }); },
],
};


E2F[1].push(() => { let p, q; const s = pk([1, -1]); do { p = R.int(1, 6); q = R.int(1, 6); } while (p === q || p * q === p + q); p *= s; q *= s;
return Qs("Résous en factorisant : " + M(T2(1, -(p + q), p * q) + " = 0") + "." + ASK, [p, q], "Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : " + M(-p) + " et " + M(-q) + ". " + M("(" + xm(p) + ")(" + xm(q) + ") = 0") + ", donc " + SS([p, q]) + ".",
{ ctx: "trinome-simple", guide: [GS("Factorise : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Donne le plus petit.", Math.min(-p, -q), M(-p) + " et " + M(-q) + " : " + M("(" + xm(p) + ")(" + xm(q) + ")") + "."), GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [p, q], SS([p, q]) + ".")],
traps: [TS([-p, -q], "Ce sont les nombres de la factorisation : " + M(xm(p) + " = 0") + " donne " + M("x = " + p) + ". Les solutions sont leurs opposés.")] }); });


const EPN = {
1: [
() => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a === -b);
return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = 0") + "." + ASK, [a, -b], "Un produit est nul si l'un de ses facteurs est nul : " + M(xm(a) + " = 0") + " ou " + M(L(1, b) + " = 0") + ", donc " + SS([a, -b]) + ".",
{ ctx: "deux-facteurs", guide: [GS("Premier facteur nul : " + M(xm(a) + " = 0 \\iff x = \\ ?"), a, M("x = " + a) + "."), GSet("Toutes les solutions ?", [a, -b], SS([a, -b]) + ".")],
traps: [TS([-a, b], "Attention aux signes : " + M(xm(a) + " = 0") + " donne " + M("x = " + a) + "."), TS([a], "Chaque facteur donne une solution : " + M(L(1, b) + " = 0") + " aussi.")] }); },
() => { const a = R.int(2, 7), b = pk([1, 2, 3, 4, 5, 6, 7].filter((v) => G(v, a) === 1)), c = nz(-8, 8), s = pk([1, -1]);
return Qs("Résous : " + M("(" + L(a, -s * b) + ")(" + L(1, c) + ") = 0") + " (valeurs exactes)." + ASK, [(s * b) / a, -c], M(L(a, -s * b) + " = 0 \\iff x = " + tn((s * b) / a)) + " ; " + M(L(1, c) + " = 0 \\iff x = " + -c) + ".",
{ ctx: "facteur-frac", guide: [GS(M(L(a, -s * b) + " = 0 \\iff x = \\ ?"), (s * b) / a, M(a + "x = " + s * b) + ", " + M("x = " + tn((s * b) / a)) + "."), GSet("Toutes les solutions ?", [(s * b) / a, -c], SS([(s * b) / a, -c]) + ".")],
traps: [TS([a / (s * b), -c], "Tu as inversé : " + M(a + "x = " + s * b) + " donne " + M("x = " + tn((s * b) / a)) + "."), TS([s * b - a, -c], "On divise par " + a + " : " + M(a + "x = " + s * b) + ".")] }); },
() => { const a = nz(-9, 9), v = pk(["x", "t", "y"]);
return Qs("Résous : " + M(v + "(" + L(1, a, v) + ") = 0") + "." + ASK, [0, -a], M(v + " = 0") + " ou " + M(L(1, a, v) + " = 0") + " : " + SS([0, -a]) + ".",
{ ctx: "x-facteur", guide: [GS("Le facteur " + M(v) + " est nul pour " + M(v + " = \\ ?"), 0, M(v + " = 0") + " est une solution."), GSet("Toutes les solutions ?", [0, -a], SS([0, -a]) + ".")],
traps: [TS([-a], "Le facteur " + M(v) + " peut aussi valoir 0 : " + M(v + " = 0") + " est une solution."), TS([0, a], "Attention au signe : " + M(L(1, a, v) + " = 0 \\iff " + v + " = " + -a) + ".")] }); },
() => { const a = R.int(2, 9), b = nz(-9, 9); if (b === -a) return EPN[1][3]();
return Qs("Résous : " + M("(" + a + " - x)(" + L(1, b) + ") = 0") + "." + ASK, [a, -b], M(a + " - x = 0 \\iff x = " + a) + " ; " + M(L(1, b) + " = 0 \\iff x = " + -b) + ".",
{ ctx: "a-moins-x", guide: [GS(M(a + " - x = 0 \\iff x = \\ ?"), a, M("x = " + a) + "."), GSet("Toutes les solutions ?", [a, -b], SS([a, -b]) + ".")],
traps: [TS([-a, -b], M(a + " - x = 0") + " donne " + M("x = " + a) + " (on ajoute " + M("x") + " des deux côtés).")] }); },
],
2: [
() => { const a = nz(-6, 6), b = R.int(2, 5), c = pk([1, 3, 5, 7].filter((v) => G(v, b) === 1)), d = nz(-6, 6); if (a === -d) return EPN[2][0]();
return Qs("Résous : " + M("(" + xm(a) + ")(" + L(b, c) + ")(" + L(1, d) + ") = 0") + " (valeurs exactes)." + ASK, [a, -c / b, -d], "Trois facteurs, trois solutions : " + SS([a, -c / b, -d]) + ".",
{ ctx: "trois-facteurs", guide: [GS(M(L(b, c) + " = 0 \\iff x = \\ ?"), -c / b, M("x = " + tn(-c / b)) + "."), GSet("Toutes les solutions ?", [a, -c / b, -d], SS([a, -c / b, -d]) + ".")],
traps: [TS([a, -d], "Il y a trois facteurs : " + M(L(b, c) + " = 0") + " donne aussi une solution.")] }); },
() => { const k = R.int(2, 9), b = nz(-9, 9);
return Qs("Résous : " + M(k + "(" + xm(b) + ")^2 = 0") + "." + ASK, [b], M(k) + " ne vaut jamais 0 ; " + M("(" + xm(b) + ")^2 = 0 \\iff x = " + b) + " : une seule solution.",
{ ctx: "carre-nul", guide: [GSet("Quels facteurs peuvent s'annuler ? Solutions ?", [b], M(xm(b) + " = 0") + " : " + M("x = " + b) + ". Le facteur " + k + " ne s'annule jamais.")],
traps: [TS([-b, b], "Un carré est nul seulement si le nombre est nul : " + M(xm(b) + " = 0") + ", une seule solution."), TS([0, b], "Le facteur " + k + " n'est jamais nul : il ne donne pas " + M("x = 0") + "."), TS([-b], "Attention au signe : " + M(xm(b) + " = 0 \\iff x = " + b) + ".")] }); },
() => { const k = pk([1, 4, 9, 16, 25]), a = nz(-9, 9);
return Qs("Résous : " + M("(x^2 + " + k + ")(" + xm(a) + ") = 0") + "." + ASK, [a], M("x^2 + " + k) + " est toujours positif (au moins " + k + ") : il ne s'annule jamais. Seule solution : " + M("x = " + a) + ".",
{ ctx: "facteur-positif", guide: [GS("Combien de solutions a " + M("x^2 + " + k + " = 0") + " ?", 0, "Aucune : " + M("x^2 = -" + k) + " est impossible."), GSet("Solutions de l'équation ?", [a], M("x = " + a) + ".")],
traps: [TS([a, -Math.sqrt(k), Math.sqrt(k)], M("x^2 + " + k + " = 0") + " donne " + M("x^2 = -" + k) + ", impossible ; ce n'est pas " + M("x^2 - " + k) + "."), TS([-a], "Attention au signe : " + M(xm(a) + " = 0 \\iff x = " + a) + ".")] }); },
() => { const k = R.int(2, 8), a = nz(-9, 9); if (Math.abs(a) === k) return EPN[2][3]();
return Qs("Résous : " + M("(x^2 - " + k * k + ")(" + L(1, a) + ") = 0") + "." + ASK, [-k, k, -a], M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : trois solutions, " + SS([-k, k, -a]) + ".",
{ ctx: "difference-carres", guide: [GS(M("x^2 - " + k * k + " = 0") + " : la solution positive ?", k, M("x = \\pm " + k) + "."), GSet("Toutes les solutions ?", [-k, k, -a], SS([-k, k, -a]) + ".")],
traps: [TS([k, -a], M("x^2 = " + k * k) + " a deux solutions : " + M(k) + " et " + M(-k) + ".")] }); },
],
3: [
() => { let a, b, r1, r2, c; for (let t = 0; t < 80; t++) { a = nz(-6, 6); b = nz(-6, 6); r1 = nz(-8, 8); r2 = a - b - r1; c = -a * b - r1 * r2; if (c !== 0 && r1 !== r2 && r2 !== 0 && ![a, -b].includes(r1) && ![a, -b].includes(r2)) break; c = 0; }
if (!c) return EPN[3][1]();
return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = " + c) + "." + ASK, [r1, r2], "Le produit vaut " + c + ", pas 0 : on développe et on ramène à 0. " + M(T2(1, b - a, -a * b - c) + " = 0") + ", soit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " : " + SS([r1, r2]) + ".",
{ ctx: "pas-zero", guide: [GS("Développe et ramène à 0 : " + M("x^2" + sgn(b - a) + "x + c = 0") + ". Que vaut " + M("c") + " ?", -a * b - c, M(-a * b + " - " + P(c) + " = " + (-a * b - c)) + "."), GSet("Factorise et résous :", [r1, r2], M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " : " + SS([r1, r2]) + ".")],
traps: [TS([a + c, c - b], "Le produit nul ne marche qu'avec 0 à droite. Ici, il faut développer et ramener à 0."), TS([a, -b], "Ce sont les solutions de " + M("(" + xm(a) + ")(" + L(1, b) + ") = 0") + ", mais le produit vaut " + c + ".")] }); },
() => { const a = nz(-7, 7), b = nz(-6, 6), c = nz(-6, 6); if (b + c === a || b + c === 0) return EPN[3][1]();
return Qs("Résous : " + M("(" + xm(a) + ")(" + L(1, b) + ") = (" + xm(a) + ")(" + L(2, -c) + ")") + "." + ASK, [a, b + c], "On ramène tout à gauche et on met " + M("(" + xm(a) + ")") + " en évidence : " + M("(" + xm(a) + ")(" + L(1, b) + " - " + L(2, -c) + ") = (" + xm(a) + ")(" + L(-1, b + c) + ") = 0") + " : " + SS([a, b + c]) + ".",
{ ctx: "simplifier-interdit", guide: [GS("Ramène à 0 et mets " + M("(" + xm(a) + ")") + " en évidence : il reste " + M("(" + L(1, b) + ") - (" + L(2, -c) + ") = -x + \\ ?"), b + c, M(L(-1, b + c)) + "."), GSet("Solutions ?", [a, b + c], SS([a, b + c]) + ".")],
traps: [TS([b + c], "Tu as simplifié par " + M("(" + xm(a) + ")") + " : interdit, car il peut valoir 0. Tu as perdu " + M("x = " + a) + ".")] }); },
() => { let r1, r2; do { r1 = nz(-8, 8); r2 = nz(-8, 8); } while (r1 === r2 || r1 === -r2);
return Qv("L'équation " + M("x^2 + bx + c = 0") + " a pour solutions " + M(r1) + " et " + M(r2) + ". Que vaut " + M("c") + " ?", r1 * r2, "Elle s'écrit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + ", soit " + M(T2(1, -(r1 + r2), r1 * r2) + " = 0") + " : " + M("c = " + r1 * r2) + ".",
{ ctx: "construire", guide: [GS("Elle s'écrit " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + ". Développe : coefficient " + M("b") + " ?", -(r1 + r2), M("b = " + -(r1 + r2)) + "."), GS("Terme constant " + M("c") + " ?", r1 * r2, M(P(-r1) + " \\cdot " + P(-r2) + " = " + r1 * r2) + ".")],
traps: [TV(-r1 * r2, M("(" + xm(r1) + ")(" + xm(r2) + ")") + " : le terme constant est " + M(P(-r1) + " \\cdot " + P(-r2) + " = " + r1 * r2) + "."), TV(r1 + r2, "C'est en lien avec la somme des solutions ; " + M("c") + " est leur produit.")] }); },
],
};


const DIS = {
1: [
() => { const a = pk([1, 2, 3, -1, -2]), b = nz(-9, 9), c = nz(-9, 9), D = b * b - 4 * a * c;
return Qv("Calcule le discriminant de " + M(T2(a, b, c) + " = 0") + ".", D, M("\\Delta = b^2 - 4ac = " + P(b) + "^2 - 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = " + b * b + sgn(-4 * a * c) + " = " + D) + ".",
{ ctx: "delta", guide: [GS(M("b^2 = " + P(b) + "^2 = \\ ?"), b * b, M(b * b) + " (un carré est positif)."), GS(M("4ac = 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = \\ ?"), 4 * a * c, M(4 * a * c) + "."), GS(M("\\Delta = " + b * b + " - " + P(4 * a * c) + " = \\ ?"), D, M("\\Delta = " + D) + ".")],
traps: [TV(b * b + 4 * a * c, "La formule est " + M("b^2 - 4ac") + " : on soustrait " + M("4ac") + "."), TV(-b * b - 4 * a * c, M(P(b) + "^2 = " + b * b) + " est positif."), TV(b * b - a * c, "N'oublie pas le facteur 4 : " + M("4ac") + ".")] }); },
() => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const b = -(p + q), c = p * q, D = b * b - 4 * c, r = Math.abs(p - q);
return Qs("Résous avec la formule : " + M(T2(1, b, c) + " = 0") + "." + ASK, [p, q], M("\\Delta = " + D + " = " + r + "^2") + ", " + M("x = \\frac{" + -b + " \\pm " + r + "}{2}") + " : " + SS([p, q]) + ".",
{ ctx: "formule-entiers", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(P(b) + "^2 - 4 \\cdot " + P(c) + " = " + D) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), r, M(r) + "."), GSet(M("x = \\frac{" + -b + " \\pm " + r + "}{2}") + " : solutions ?", [p, q], SS([p, q]) + ".")],
traps: [TS([-p, -q], "Dans la formule, c'est " + M("-b = " + -b) + " : attention au signe."), TS([(-b + r), (-b - r)], "N'oublie pas de diviser par " + M("2a = 2") + ".")] }); },
() => { const a = pk([1, 2, 3]), b = nz(-6, 6), c = Math.floor((b * b) / (4 * a)) + R.int(1, 6), D = b * b - 4 * a * c;
return Qs("Résous : " + M(T2(a, b, c) + " = 0") + "." + ASK, [], M("\\Delta = " + b * b + " - " + 4 * a * c + " = " + D + " < 0") + " : aucune solution réelle (la racine d'un nombre négatif n'existe pas).",
{ ctx: "delta-negatif", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + " - " + 4 * a * c + " = " + D) + "."), GSet(M("\\Delta < 0") + " : solutions ?", [], "Aucune : " + M("\\sqrt{" + D + "}") + " n'existe pas.")],
traps: [TS([(-b + Math.sqrt(-D)) / (2 * a), (-b - Math.sqrt(-D)) / (2 * a)], "Tu as pris " + M("\\sqrt{" + -D + "}") + " au lieu de " + M("\\sqrt{" + D + "}") + " : la racine d'un nombre négatif n'existe pas.")] }); },
],
2: [
() => { let m, n, r; do { m = R.int(2, 5); n = nz(-7, 7); r = nz(-6, 6); } while (G(m, n) !== 1 || n / m === r); const a = m, b = -(m * r + n), c = n * r, D = b * b - 4 * a * c, s = Math.sqrt(D);
return Qs("Résous : " + M(T2(a, b, c) + " = 0") + " (valeurs exactes)." + ASK, [n / m, r], M("\\Delta = " + D) + ", " + M("\\sqrt{\\Delta} = " + s) + ", " + M("x = \\frac{" + -b + " \\pm " + s + "}{" + 2 * a + "}") + " : " + SS([n / m, r]) + ".",
{ ctx: "formule-a", guide: [GS(M("\\Delta = \\ ?"), D, M(P(b) + "^2 - 4 \\cdot " + a + " \\cdot " + P(c) + " = " + D) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), s, M(s) + "."), GSet(M("x = \\frac{" + -b + " \\pm " + s + "}{" + 2 * a + "}") + " : solutions ?", [n / m, r], SS([n / m, r]) + ".")],
traps: [TS([(-b + s) / 2, (-b - s) / 2], "On divise par " + M("2a = " + 2 * a) + ", pas par 2."), TS([-n / m, -r], "Le numérateur commence par " + M("-b = " + -b) + ".")] }); },
() => { const p = R.int(1, 5), q = pk([1, 2, 3, 4, 5, 7].filter((v) => G(v, p) === 1)), s = pk([1, -1]), a = p * p, b = -2 * p * q * s, c = q * q;
return Qs("Résous : " + M(T2(a, b, c) + " = 0") + "." + ASK, [(s * q) / p], M("\\Delta = " + b * b + " - " + 4 * a * c + " = 0") + " : une seule solution, " + M("x = \\frac{" + -b + "}{" + 2 * a + "} = " + tn((s * q) / p)) + ".",
{ ctx: "delta-nul", guide: [GS(M("\\Delta = \\ ?"), 0, M(b * b + " - " + 4 * a * c + " = 0") + "."), GSet(M("\\Delta = 0") + " : " + M("x = \\frac{-b}{2a}") + ". Solution ?", [(s * q) / p], M("x = " + tn((s * q) / p)) + ".")],
traps: [TS([(-s * q) / p, (s * q) / p], M("\\Delta = 0") + " : une seule solution, " + M("\\frac{-b}{2a}") + "."), TS([(-s * q) / p], "Attention au signe : " + M("-b = " + -b) + ".")] }); },
() => { let m, n, r; do { m = R.int(2, 4); n = nz(-7, 7); r = nz(-5, 5); } while (G(m, n) !== 1 || n / m === r); const B = m * r + n, C = n * r;
return Qs("Résous : " + M(m + "x^2" + sgn(C) + " = " + L(B, 0)) + " (valeurs exactes)." + ASK, [n / m, r], "On ramène à 0 : " + M(T2(m, -B, C) + " = 0") + " ; " + M("\\Delta = " + (B * B - 4 * m * C)) + " : " + SS([n / m, r]) + ".",
{ ctx: "ramener", guide: [GS("Ramène à " + M("ax^2 + bx + c = 0") + " : " + M("b = \\ ?"), -B, M("b = " + -B) + " (on soustrait " + M(L(B, 0)) + ")."), GS(M("\\Delta = \\ ?"), B * B - 4 * m * C, M(B * B + sgn(-4 * m * C) + " = " + (B * B - 4 * m * C)) + "."), GSet("Solutions ?", [n / m, r], SS([n / m, r]) + ".")],
traps: [TS([-n / m, -r], "En ramenant à 0, " + M(L(B, 0)) + " change de signe : " + M("b = " + -B) + ".")] }); },
],
3: [
() => { const p = nz(-6, 6), m = pk([2, 3, 5, 6, 7, 8, 12]), b = -2 * p, c = p * p - m, D = 4 * m, [k, rr] = sq(m);
return Qs("Résous : " + M(T2(1, b, c) + " = 0") + " (valeurs exactes, avec √)." + ASK, [p - Math.sqrt(m), p + Math.sqrt(m)], M("\\Delta = " + D) + ", " + M("\\sqrt{\\Delta} = " + rt(D)) + ", " + M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{2} = " + (p ? p + " \\pm " : "\\pm ") + rt(m)) + ".",
{ ctx: "racines", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + sgn(-4 * c) + " = " + D) + "."), GSR(M("\\sqrt{\\Delta} = \\ ?") + " (forme simplifiée)", Math.sqrt(D), M("\\sqrt{" + D + "} = " + rt(D)) + "."), GSet("Solutions ?", [p - Math.sqrt(m), p + Math.sqrt(m)], M("x = " + (p ? p + " \\pm " : "\\pm ") + rt(m)) + ".")],
traps: [TS([p - m, p + m], "Il manque la racine carrée : " + M("\\pm " + rt(m)) + ".")] }); },
() => { const b = 2 * nz(-7, 7), v = pk(["c", "k", "m"]);
return Qv("Pour quelle valeur de " + M(v) + " l'équation " + M("x^2" + sgn(b) + "x + " + v + " = 0") + " a-t-elle une seule solution ?", (b * b) / 4, "Une seule solution quand " + M("\\Delta = 0") + " : " + M(b * b + " - 4" + v + " = 0") + ", donc " + M(v + " = " + (b * b) / 4) + ". Alors " + M("x^2" + sgn(b) + "x + " + (b * b) / 4 + " = (x" + sgn(b / 2) + ")^2") + ".",
{ ctx: "parametre", guide: [GS("Une seule solution " + M("\\iff \\Delta = 0") + ". Que vaut " + M("b^2") + " ?", b * b, M(P(b) + "^2 = " + b * b) + "."), GS(M(b * b + " - 4" + v + " = 0 \\iff " + v + " = \\ ?"), (b * b) / 4, M(v + " = " + (b * b) / 4) + ".")],
traps: [TV((b * b) / 2, M("\\Delta = b^2 - 4" + v) + " : on divise par 4."), TV(Math.abs(b) / 2, "Écris " + M("\\Delta = 0") + " : " + M(b * b + " - 4" + v + " = 0") + ".")] }); },
() => { let a, b, c, D; for (let t = 0; t < 80; t++) { a = pk([2, 3]); b = nz(-6, 6); c = nz(-5, 5); D = b * b - 4 * a * c; if (D > 0 && sq(D)[1] !== 1) break; D = 0; }
if (!D) return DIS[3][0]();
const x1 = (-b - Math.sqrt(D)) / (2 * a), x2 = (-b + Math.sqrt(D)) / (2 * a);
return Qs("Résous : " + M(T2(a, b, c) + " = 0") + " (valeurs exactes, avec √)." + ASK, [x1, x2], M("\\Delta = " + D) + " : " + M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{" + 2 * a + "}") + ".",
{ ctx: "racines-a", guide: [GS(M("\\Delta = \\ ?"), D, M(b * b + sgn(-4 * a * c) + " = " + D) + "."), GSet(M("x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}") + " : solutions ?", [x1, x2], M("x = \\frac{" + -b + " \\pm " + rt(D) + "}{" + 2 * a + "}") + ".")],
traps: [TS([(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2], "On divise par " + M("2a = " + 2 * a) + "."), TS([(b - Math.sqrt(D)) / (2 * a), (b + Math.sqrt(D)) / (2 * a)], "Le numérateur commence par " + M("-b = " + -b) + ".")] }); },
() => { let r1, r2; do { r1 = nz(-9, 9); r2 = nz(-9, 9); } while (r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2;
return Qv("L'équation " + M(T2(1, -S, Pp) + " = 0") + " a la solution " + M("x = " + r1) + ". Trouve l'autre sans calculer " + M("\\Delta") + ".", r2, "La somme des solutions vaut " + M("-\\frac{b}{a} = " + S) + " : l'autre est " + M(S + " - " + P(r1) + " = " + r2) + " (et le produit " + M(P(r1) + " \\cdot " + P(r2) + " = " + Pp) + " vaut bien " + M("\\frac{c}{a}") + ").",
{ ctx: "viete", guide: [GS("Somme des solutions " + M("-\\frac{b}{a} = \\ ?"), S, M(S) + "."), GS("L'autre solution ?", r2, M(S + " - " + P(r1) + " = " + r2) + ".")],
traps: [TV(-S - r1, "La somme vaut " + M("-\\frac{b}{a} = " + S) + ", attention au signe de " + M("b") + "."), TV(S + r1, "On soustrait la solution connue de la somme.")] }); },
],
};


const JARDINS = []; for (let Lg = 10; Lg <= 40; Lg++) for (let l = 6; l < Lg; l++) for (let x = 1; x < l; x++) if (2 * (Lg - x) * (l - x) === Lg * l && x <= l / 2) JARDINS.push([Lg, l, x]);
const VELOS = []; for (let v = 10; v <= 30; v++) for (const k of [2, 3, 4, 5, 6]) for (let D = 10; D <= 120; D += 2) { const t = D / v - D / (v + k); if (Math.abs(t * 4 - Math.round(t * 4)) < 1e-9 && t > 0 && Number.isInteger(D / v * 4)) VELOS.push([v, k, D, Math.round(t * 4) / 4]); }
const PRQ2 = {
1: [
() => { const n = R.int(5, 20), Pr = n * (n + 1);
return Qv("Le produit de deux nombres entiers positifs consécutifs vaut " + M(Pr) + ". Quel est le plus petit ?", n, M("n(n + 1) = " + Pr) + ", soit " + M("n^2 + n - " + Pr + " = 0") + " ; " + M("\\Delta = " + (1 + 4 * Pr) + " = " + (2 * n + 1) + "^2") + ", " + M("n = " + n) + " ou " + M("n = " + -(n + 1)) + " (refusé : négatif).",
{ ctx: "consecutifs", guide: [GS("Écris " + M("n^2 + n - " + Pr + " = 0") + ". " + M("\\Delta = \\ ?"), 1 + 4 * Pr, M("1 + 4 \\cdot " + Pr + " = " + (1 + 4 * Pr)) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), 2 * n + 1, M(2 * n + 1) + "."), GS("Solution positive " + M("n = \\ ?"), n, M("\\frac{-1 + " + (2 * n + 1) + "}{2} = " + n) + " ; l'autre, " + M(-(n + 1)) + ", ne convient pas.")],
traps: [TV(-(n + 1), "L'énoncé demande des nombres positifs : on écarte la solution négative."), TV(Pr / 2, "On cherche deux nombres consécutifs dont le <b>produit</b> vaut " + Pr + ".")] }); },

() => { const l = R.int(3, 12), d = R.int(2, 7), A = l * (l + d), [obj, u] = pk([["d'un rectangle", "cm"], ["d'un potager rectangulaire", "m"], ["d'une étiquette rectangulaire", "cm"]]);
return Qv("La longueur " + obj + " dépasse sa largeur de " + d + " " + u + ". Son aire vaut " + A + " " + u + "². Quelle est sa largeur (en " + u + ") ?", l, M("x(x + " + d + ") = " + A) + ", soit " + M("x^2 + " + d + "x - " + A + " = 0") + " ; " + M("\\Delta = " + (d * d + 4 * A)) + ", " + M("x = " + l) + " (l'autre solution, " + M(-(l + d)) + ", est négative).",
{ ctx: "rectangle", guide: [GS("Équation " + M("x^2 + " + d + "x - " + A + " = 0") + " : " + M("\\Delta = \\ ?"), d * d + 4 * A, M(d * d + " + " + 4 * A + " = " + (d * d + 4 * A)) + "."), GS(M("\\sqrt{\\Delta} = \\ ?"), 2 * l + d, M(2 * l + d) + "."), GS("Largeur ?", l, M("\\frac{-" + d + " + " + (2 * l + d) + "}{2} = " + l) + " " + u + ".")],
traps: [TV(-(l + d), "Une largeur est positive : on écarte cette solution."), TV(l + d, "C'est la longueur : on demande la largeur.")] }); },
() => { const k = R.int(1, 5), x = R.int(3, 15), A = 2 * k * x + k * k;
return Qv("Si l'on augmente de " + k + " cm le côté d'un carré, son aire augmente de " + A + " cm². Quel est le côté du carré (en cm) ?", x, M("(x + " + k + ")^2 - x^2 = " + A) + ", soit " + M(2 * k + "x + " + k * k + " = " + A) + " : les " + M("x^2") + " s'éliminent, " + M("x = " + x) + " cm.",
{ ctx: "carre-agrandi", guide: [GS("Développe " + M("(x + " + k + ")^2 - x^2") + " : coefficient de " + M("x") + " ?", 2 * k, M(2 * k + "x + " + k * k) + " : l'équation est du 1er degré !"), GS(M("x = \\ ?"), x, M(2 * k + "x = " + (A - k * k)) + ", " + M("x = " + x) + ".")],
traps: [TV(Math.sqrt(A) - k, "L'augmentation n'est pas un carré : " + M("(x + " + k + ")^2 - x^2 = " + 2 * k + "x + " + k * k) + "."), TV((A - k * k) / k, "Le double produit vaut " + M(2 * k + "x") + ".")] }); },
() => { let b, n0, c, a; do { b = R.int(2, 5); n0 = R.int(b + 2, 12); c = R.int(1, 9); a = n0 * (n0 - b) - b - c; } while (a <= 0);
return Qv("Trouve un nombre entier positif " + M("n") + " tel que son carré diminué de " + a + " soit égal à " + b + " fois le nombre suivant, augmenté de " + c + ".", n0, M("n^2 - " + a + " = " + b + "(n + 1) + " + c) + ", soit " + M("n^2 - " + b + "n - " + (a + b + c) + " = 0") + " : " + M("n = " + n0) + " ou " + M("n = " + (b - n0)) + " (négatif, refusé).",
{ ctx: "nombres", guide: [GS("Ramène à " + M("n^2 - " + b + "n - c = 0") + " : " + M("c = \\ ?"), a + b + c, M(a + " + " + b + " + " + c + " = " + (a + b + c)) + "."), GS("Solution positive ?", n0, M("(n - " + n0 + ")(n + " + (n0 - b) + ") = 0") + " : " + M("n = " + n0) + ".")],
traps: [TV(b - n0, "On cherche un entier <b>positif</b>."), TV(Math.sqrt(a + c), "Le nombre suivant est " + M("n + 1") + " : " + M(b + "(n + 1)") + ".")] }); },
],
2: [
() => { const w = pk([10, 12, 15, 18, 20]), h = pk([8, 10, 12, 15]), x = R.int(1, 5), A = (w + 2 * x) * (h + 2 * x), c = w * h - A;
return Qv("Une photo de " + w + " cm sur " + h + " cm est entourée d'un cadre de largeur constante " + M("x") + ". L'ensemble (photo et cadre) a une aire de " + A + " cm². Quelle est la largeur du cadre (en cm) ?", x,
M("(" + w + " + 2x)(" + h + " + 2x) = " + A) + ", soit " + M("4x^2 + " + 2 * (w + h) + "x " + sgn(c).trim() + " = 0") + " : " + M("x = " + x) + " cm (l'autre solution est négative).",
{ ctx: "cadre", guide: [GS("Dimensions extérieures : " + M("(" + w + " + 2x)") + " sur " + M("(" + h + " + 2x)") + ". Développe : coefficient de " + M("x") + " ?", 2 * (w + h), M("2 \\cdot " + w + " + 2 \\cdot " + h + " = " + 2 * (w + h)) + " (avec " + M("4x^2") + ")."), GS("Ramène à 0 : terme constant ?", c, M(w * h + " - " + A + " = " + c) + "."), GS("Largeur positive du cadre ?", x, M("x = " + x) + " cm.")],
traps: [TV(-(w + h) / 2 - x, "Une largeur est positive : on écarte cette solution."), TV((A - w * h) / (2 * (w + h)), "N'oublie pas le terme " + M("4x^2") + " (les quatre coins).")] }); },
() => { const [a, b, c] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [20, 21, 29], [7, 24, 25], [12, 16, 20]]), d = b - a;
return Qv("Dans un triangle rectangle, l'hypoténuse mesure " + c + " cm et l'un des côtés de l'angle droit dépasse l'autre de " + d + " cm. Combien mesure le plus petit côté (en cm) ?", a, M("x^2 + (x + " + d + ")^2 = " + c * c) + ", soit " + M("2x^2 + " + 2 * d + "x - " + (c * c - d * d) + " = 0") + ", ou " + M("x^2 + " + d + "x - " + (c * c - d * d) / 2 + " = 0") + " : " + M("x = " + a) + " cm (l'autre solution, " + M(-b) + ", est négative : refusée, une longueur est positive).",
{ ctx: "pythagore", guide: [GS("Pythagore : " + M("x^2 + (x + " + d + ")^2 = " + c * c) + ". Divise par 2 après avoir ramené à 0 : terme constant ?", -(c * c - d * d) / 2, M("x^2 + " + d + "x - " + (c * c - d * d) / 2 + " = 0") + "."), GS("Solution positive ?", a, M("x = " + a) + " cm (l'autre côté : " + b + " cm).")],
traps: [TV(b, "C'est le plus grand côté de l'angle droit."), TV(-b, "Une longueur est positive.")] }); },
() => { let p, q; do { p = R.int(2, 15); q = R.int(2, 15); } while (p === q); const S = p + q, Pr = p * q;
return Qv("Deux nombres positifs ont pour somme " + S + " et pour produit " + Pr + ". Quel est le plus grand ?", Math.max(p, q), M("x(" + S + " - x) = " + Pr) + ", soit " + M("x^2 - " + S + "x + " + Pr + " = 0") + " : " + M("x = " + Math.min(p, q)) + " ou " + M("x = " + Math.max(p, q)) + ". Les deux nombres sont " + Math.min(p, q) + " et " + Math.max(p, q) + ".",
{ ctx: "somme-produit", guide: [GS("Équation " + M("x^2 - " + S + "x + " + Pr + " = 0") + " : " + M("\\Delta = \\ ?"), S * S - 4 * Pr, M(S * S + " - " + 4 * Pr + " = " + (S * S - 4 * Pr)) + "."), GS("Le plus grand nombre ?", Math.max(p, q), M("\\frac{" + S + " + " + Math.abs(p - q) + "}{2} = " + Math.max(p, q)) + ".")],
traps: [TV(Math.min(p, q), "C'est le plus petit des deux."), TV(S / 2, "Les deux nombres ne sont pas égaux.")] }); },
() => { const T = R.int(2, 6), k = R.int(1, T - 1), v = 5 * k, h0 = 5 * T * (T - k);
return Qv("Depuis le haut d'une falaise de " + h0 + " m, on lance une pierre vers le haut. Sa hauteur au-dessus de la mer est " + M("h(t) = -5t^2 + " + v + "t + " + h0) + " (en m, " + M("t") + " en s). Au bout de combien de secondes touche-t-elle l'eau ?", T,
M("-5t^2 + " + v + "t + " + h0 + " = 0") + " ; on divise par " + M("-5") + " : " + M("t^2 - " + k + "t - " + T * (T - k) + " = 0") + ", " + M("(t - " + T + ")(t + " + (T - k) + ") = 0") + " : " + M("t = " + T) + " s (l'autre est négative).",
{ ctx: "balle", guide: [GS("Divise par " + M("-5") + " : " + M("t^2 - " + k + "t - \\ ? = 0") + ". Le nombre ?", T * (T - k), M(h0 + " : 5 = " + T * (T - k)) + "."), GS("Solution positive ?", T, M("t = " + T) + " s.")],
traps: [TV(-(T - k), "Un temps négatif n'a pas de sens ici."), TV(Math.sqrt(h0 / 5), "Le lancer vers le haut compte : il y a un terme en " + M("t") + ".")] }); },
],
3: [
() => { const [Lg, l, x] = pk(JARDINS), c = Lg * l / 2;
return Qv("Un jardin rectangulaire de " + Lg + " m sur " + l + " m est traversé par deux allées perpendiculaires de même largeur " + M("x") + " (une dans chaque sens). Le reste est du gazon. Quelle largeur faut-il aux allées pour que les allées et le gazon aient la même aire ?", x,
"Le gazon forme un rectangle de " + M("(" + Lg + " - x)") + " sur " + M("(" + l + " - x)") + " ; il doit valoir la moitié du jardin, " + c + " m² : " + M("x^2 - " + (Lg + l) + "x + " + (Lg * l - c) + " = 0") + ", " + M("x = " + x) + " m (l'autre solution, " + (Lg + l - x) + " m, dépasse la largeur du jardin).",
{ ctx: "jardin", fig: GF.allees(Lg, l, { L: Lg + " m", l: l + " m", x: "x" }), guide: [GS("Aire que doit avoir le gazon (m²) ?", c, "La moitié de " + M(Lg + " \\cdot " + l) + " : " + M(c) + "."), GS(M("(" + Lg + " - x)(" + l + " - x) = " + c) + " : ramène à " + M("x^2 - " + (Lg + l) + "x + k = 0") + ". " + M("k = \\ ?"), Lg * l - c, M(Lg * l + " - " + c + " = " + (Lg * l - c)) + "."), GS("Largeur des allées ?", x, M("x = " + x) + " m.")],
traps: [TV(Lg + l - x, "Une allée de " + (Lg + l - x) + " m serait plus large que le jardin : on écarte cette solution.")] }); },
() => { const c = pk([2, 3, 4, 5]), k = R.int(3, 12), V = c * k * k, s = k + 2 * c;
return Qv("Dans une plaque carrée, on découpe un carré de " + c + " cm de côté à chaque coin, puis on plie les bords pour faire une boîte sans couvercle de " + V + " cm³. Quel est le côté de la plaque (en cm) ?", s,
"Le fond est un carré de côté " + M("s - " + 2 * c) + " et la hauteur vaut " + c + " : " + M(c + "(s - " + 2 * c + ")^2 = " + V) + ", donc " + M("(s - " + 2 * c + ")^2 = " + k * k) + ", " + M("s - " + 2 * c + " = " + k) + " (et non " + M(-k) + " : une longueur est positive) et " + M("s = " + s) + " cm.",
{ ctx: "boite", guide: [GS("Que vaut " + M("(s - " + 2 * c + ")^2") + " ?", k * k, M(V + " : " + c + " = " + k * k) + "."), GS("Côté du fond " + M("s - " + 2 * c) + " ?", k, M(k) + " (une longueur est positive)."), GS("Côté de la plaque ?", s, M(k + " + " + 2 * c + " = " + s) + " cm.")],
traps: [TV(k, "C'est le côté du fond : on a découpé " + c + " cm de chaque côté."), TV(k + c, "On découpe un carré à <b>chaque</b> coin : " + 2 * c + " cm en tout sur chaque côté.")] }); },
() => { const [p, q] = pk([[3, 1], [2, 1], [3, 2], [4, 3], [5, 2], [5, 3], [4, 1]]), S = (p * p + q * q) / (p * q);
return Qv("Un nombre positif augmenté de son inverse vaut " + M(frac(p * p + q * q, p * q)) + ". Quel est ce nombre, s'il est plus grand que 1 ?", p / q,
M("x + \\frac{1}{x} = " + frac(p * p + q * q, p * q)) + " ; on multiplie par " + M(p * q + "x") + " : " + M(p * q + "x^2 - " + (p * p + q * q) + "x + " + p * q + " = 0") + ", " + M("x = " + frac(p, q)) + " ou " + M("x = " + frac(q, p)) + ".",
{ ctx: "inverse", guide: [GS("Multiplie par " + M(p * q + "x") + " : " + M(p * q + "x^2 - b x + " + p * q + " = 0") + ". " + M("b = \\ ?"), p * p + q * q, M(p * p + q * q) + "."), GS("Solution plus grande que 1 ?", p / q, M(frac(p, q)) + " (l'autre, " + M(frac(q, p)) + ", est son inverse).")],
traps: [TV(q / p, "C'est la solution plus petite que 1 (l'inverse de l'autre)."), TV(S, "C'est la somme donnée : on cherche le nombre.")] }); },
() => { if (!VELOS.length) return PRQ2[3][0](); const [v, k, D, t] = pk(VELOS);
return Qv("Une cycliste parcourt " + D + " km. Si elle roulait " + k + " km/h plus vite, elle mettrait " + decTxt(t) + " h de moins. Quelle est sa vitesse (en km/h) ?", v,
M("\\frac{" + D + "}{v} - \\frac{" + D + "}{v + " + k + "} = " + dec(t)) + " ; on multiplie par " + M("v(v + " + k + ")") + " : " + M(D * k + " = " + dec(t) + "v(v + " + k + ")") + ", donc " + M("v^2 + " + k + "v - " + (D * k) / t + " = 0") + " et " + M("v = " + v) + " km/h (l'autre solution, " + M(-(v + k)) + ", est négative : refusée).",
{ ctx: "velo", guide: [GS("Multiplie par " + M("v(v + " + k + ")") + " et divise par " + M(dec(t)) + " : " + M("v^2 + " + k + "v - c = 0") + ". " + M("c = \\ ?"), (D * k) / t, M(D + " \\cdot " + k + " : " + dec(t) + " = " + (D * k) / t) + "."), GS("Vitesse positive ?", v, M("v = " + v) + " km/h.")],
traps: [TV(-(v + k), "Une vitesse est positive ici."), TV(v + k, "C'est la vitesse plus rapide ; on demande sa vitesse réelle.")] }); },
],
};








const SHUF = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

EPN[1].push(
() => { const a = nz(-9, 9), v = pk(["x", "t", "y"]);
return Qs("Résous : " + M("(" + xm(a, v) + ")^2 = 0") + "." + ASK, [a], M("(" + xm(a, v) + ")^2 = (" + xm(a, v) + ")(" + xm(a, v) + ")") + " : les deux facteurs sont égaux, ils s'annulent pour la même valeur. Une seule solution : " + SS([a]) + ".",
{ ctx: "carre-nul1", guide: [GS("Le carré est nul quand " + M(xm(a, v) + " = 0") + ", soit " + M(v + " = \\ ?"), a, M(v + " = " + a) + "."), GSet("Toutes les solutions ?", [a], SS([a]) + " : une seule.")],
traps: [TS([-a, a], "Un carré est nul seulement si ce qui est au carré est nul : " + M(xm(a, v) + " = 0") + ", une seule solution."), TS([-a], "Attention au signe : " + M(xm(a, v) + " = 0 \\iff " + v + " = " + a) + ".")] }); },
() => { let r1, r2; do { r1 = nz(-9, 9); r2 = -R.int(1, 9); } while (r1 === r2 || r1 === -r2);
return Object.assign(Qv("On veut une équation produit nul dont les solutions sont " + M(r1) + " et " + M(r2) + ". Complète : " + M("(" + xm(r1) + ")(x + c) = 0") + ". Que vaut " + M("c") + " ?", -r2,
"Le facteur " + M("x + c") + " doit s'annuler pour " + M("x = " + r2) + " : " + M(r2 + " + c = 0") + ", donc " + M("c = " + -r2) + ". L'équation " + M("(" + xm(r1) + ")(" + xm(r2) + ") = 0") + " a bien pour solutions " + M(r1) + " et " + M(r2) + ".",
{ ctx: "construire1", guide: [GS("Le facteur " + M("x + c") + " doit valoir 0 pour " + M("x = " + r2) + " : " + M(r2 + " + c = 0") + ", donc " + M("c = \\ ?"), -r2, M("c = " + -r2) + ".")],
traps: [TV(r2, "Avec " + M("c = " + r2) + ", le facteur " + M("x - " + -r2) + " s'annule pour " + M("x = " + -r2) + " : il faut l'opposé.")] }), { shownOk: true  }); },
);

EPN[2].push(
() => { let r1, r2; do { r1 = nz(-7, 7); r2 = nz(-7, 7); } while (r1 === r2 || r1 === -r2); const S = r1 + r2, Pp = r1 * r2, X = (s, p) => "x^2" + (s < 0 ? "+" : "-") + Math.abs(s) + "*x" + (p < 0 ? "-" : "+") + Math.abs(p), ex = X(S, Pp);
const q = Qx("Trouve une équation de la forme " + M("x^2 + bx + c = 0") + " dont les solutions sont " + M(r1) + " et " + M(r2) + ". Écris son membre de gauche, développé et réduit.", ex,
"Le produit " + M("(" + xm(r1) + ")(" + xm(r2) + ")") + " s'annule exactement pour " + M(r1) + " et " + M(r2) + ". Développé : " + M(T2(1, -S, Pp)) + ". L'équation : " + M(T2(1, -S, Pp) + " = 0") + ".",
{ ctx: "construire-eq", guide: [{ ask: "Écris d'abord un produit qui s'annule pour " + M(r1) + " et pour " + M(r2) + " :", spec: { kind: "expr", expr: "(x" + (r1 < 0 ? "+" : "-") + Math.abs(r1) + ")*(x" + (r2 < 0 ? "+" : "-") + Math.abs(r2) + ")", form: "product" }, sol: M("(" + xm(r1) + ")(" + xm(r2) + ")") + "." }, GX("Développe et réduis :", ex, M(T2(1, -S, Pp)) + ".")],
traps: [TX(X(-S, Pp), "Ce trinôme a pour solutions " + M(-r1) + " et " + M(-r2) + " : pour la solution " + M(r1) + ", le facteur est " + M(xm(r1)) + ".")] });
q.spec.form = "reduced"; return q; },
() => { let a, k; do { a = nz(-9, 9); k = nz(-9, 9); } while (k === a); const v = pk(["x", "t", "y"]), r = k - a;
return Qs("Résous : " + M(v + "(" + L(1, a, v) + ") = " + L(k, 0, v)) + "." + ASK, [0, r], "On développe et on ramène tout à gauche : " + M(v + "^2" + sgn(a - k) + v + " = 0") + ", soit " + M(v + "(" + L(1, a - k, v) + ") = 0") + " : " + SS([0, r]) + ".",
{ ctx: "ramener-x", guide: [GS("Développe et ramène à 0 : " + M(v + "^2 + b" + v + " = 0") + ". Que vaut " + M("b") + " ?", a - k, M(a + " - " + P(k) + " = " + (a - k)) + "."), GSet("Mets " + M(v) + " en évidence et résous :", [0, r], M(v + "(" + L(1, a - k, v) + ") = 0") + " : " + SS([0, r]) + ".")],
traps: [TS([r], "Tu as divisé par " + M(v) + " : tu as perdu la solution " + M(v + " = 0") + ". On ramène à 0 et on met en évidence."), TS([0, -a], "Ce sont les solutions de " + M(v + "(" + L(1, a, v) + ") = 0") + " ; ici, le membre de droite n'est pas 0.")] }); },
);

EPN[3].push(
() => { let a, k; do { a = nz(-7, 7); k = nz(-6, 6); } while (k === a); const r = k - a;
return Qs("Résous : " + M("(" + L(1, a) + ")^2 = " + L(k, k * a)) + "." + ASK, [-a, r], M(L(k, k * a) + " = " + k + "(" + L(1, a) + ")") + " : on ramène à 0 et on met " + M("(" + L(1, a) + ")") + " en évidence, " + M("(" + L(1, a) + ")[(" + L(1, a) + ") - " + P(k) + "] = (" + L(1, a) + ")(" + L(1, a - k) + ") = 0") + " : " + SS([-a, r]) + ".",
{ ctx: "carre-ramener", guide: [GS("Mets un nombre en évidence à droite : " + M(L(k, k * a) + " = \\ ? \\cdot (" + L(1, a) + ")") + ". Le nombre ?", k, M(k + "(" + L(1, a) + ")") + "."), GSet("Ramène à 0, mets " + M("(" + L(1, a) + ")") + " en évidence et résous :", [-a, r], M("(" + L(1, a) + ")(" + L(1, a - k) + ") = 0") + " : " + SS([-a, r]) + ".")],
traps: [TS([r], "Tu as divisé par " + M("(" + L(1, a) + ")") + " : il peut valoir 0, tu as perdu " + M("x = " + -a) + "."), TS([-a, a - k], "Attention au signe : " + M(L(1, a - k) + " = 0 \\iff x = " + r) + ".")] }); },
() => { const k = R.int(2, 7), m = pk([1, 2, 4, 5, 9]);
return Qs("Résous : " + M("x(x^2 - " + k * k + ")(x^2 + " + m + ") = 0") + "." + ASK, [-k, 0, k], "Trois facteurs : " + M("x = 0") + " ; " + M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " donne " + M("x = \\pm " + k) + " ; " + M("x^2 + " + m) + " vaut au moins " + m + " : il ne s'annule jamais. " + SS([-k, 0, k]) + ".",
{ ctx: "trois-mix", guide: [GS("Combien de solutions a " + M("x^2 + " + m + " = 0") + " ?", 0, "Aucune : " + M("x^2 = -" + m) + " est impossible (un carré n'est jamais négatif)."), GSet("Toutes les solutions de l'équation ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
traps: [TS([-k, k], "Le facteur " + M("x") + " s'annule aussi : " + M("x = 0") + "."), TS([0, k], M("x^2 = " + k * k) + " a deux solutions : " + M(k) + " et " + M(-k) + "."), TS([-k, 0, k, -Math.sqrt(m), Math.sqrt(m)], M("x^2 + " + m + " = 0") + " n'a pas de solution : un carré n'est jamais négatif.")] }); },
);

E2F[1].push(() => { const k = R.int(4, 12);
return Qs("Résous en factorisant (différence de deux carrés) : " + M("x^2 - " + k * k + " = 0") + "." + ASK, [-k, k], M("x^2 - " + k * k + " = (x - " + k + ")(x + " + k + ")") + " : " + M("x - " + k + " = 0") + " ou " + M("x + " + k + " = 0") + ", donc " + SS([-k, k]) + ".",
{ ctx: "diffcarres1", guide: [{ ask: "Factorise " + M("x^2 - " + k * k) + " :", spec: { kind: "expr", expr: "(x-" + k + ")*(x+" + k + ")", form: "product" }, sol: M("x^2 - " + k + "^2 = (x - " + k + ")(x + " + k + ")") + "." }, GSet("Un produit est nul si l'un des facteurs est nul. Solutions ?", [-k, k], SS([-k, k]) + ".")],
traps: [TS([k], "Le facteur " + M("x + " + k) + " s'annule aussi : " + M("x = -" + k) + "."), TS([-k * k, k * k], M(k * k + " = " + k + "^2") + " : la factorisation est " + M("(x - " + k + ")(x + " + k + ")") + ".")] }); });
E2F[2].push(() => {
const k = R.int(3, 11), a = R.int(2, 6), b = nz(-9, 9); let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q);
const T = { evidence: [M(T2(a, b, 0) + " = 0"), "en mettant " + M("x") + " en évidence", "deux termes qui contiennent tous les deux " + M("x") + ", et 0 de l'autre côté : " + M("x(" + L(a, b) + ") = 0")],
carre: [M("x^2 = " + k * k), "en prenant la racine carrée", "pas de terme en " + M("x") + " : " + M("x = \\pm " + k)],
trinome: [M(T2(1, -(p + q), p * q) + " = 0"), "en factorisant un trinôme (somme et produit)", "trois termes : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ", " + M("(" + xm(p) + ")(" + xm(q) + ") = 0")] };
const order = SHUF(["evidence", "carre", "trinome"]), want = pk(order), idx = order.indexOf(want) + 1;
const q0 = Qv("Voici trois équations : (1) " + T[order[0]][0] + " ; (2) " + T[order[1]][0] + " ; (3) " + T[order[2]][0] + ". Laquelle se résout le plus directement " + T[want][1] + " ? Donne son numéro.", idx,
"(" + idx + ") : " + T[want][2] + ". " + order.map((w, i) => w === want ? "" : "(" + (i + 1) + ") se résout " + T[w][1] + ".").filter(Boolean).join(" "),
{ ctx: "methode", guide: [GS("Regarde la forme : deux termes avec " + M("x") + " (mise en évidence), pas de terme en " + M("x") + " (racine carrée) ou un trinôme complet (somme et produit). Numéro ?", idx, "(" + idx + ").")],
traps: order.map((w, i) => w === want ? null : TV(i + 1, "L'équation (" + (i + 1) + ") se résout " + T[w][1] + " : " + T[w][2] + ".")).filter(Boolean) });
q0.choix = 3; q0.shownOk = true; return q0; });
E2F[3].push(
() => { let s, m, n, k; do { s = R.int(3, 12); m = R.int(2, 5); n = R.int(1, 9); k = s * s - m * n; } while (k <= 0);
const nk = Math.sqrt(n + k);
return Qs("Résous : " + M("\\frac{x^2 - " + k + "}{" + m + "} = " + n) + "." + ASK, [-s, s], "On multiplie par " + m + " : " + M("x^2 - " + k + " = " + m * n) + ", donc " + M("x^2 = " + s * s) + " et " + SS([-s, s]) + ".",
{ ctx: "frac-coef", guide: [GS("Multiplie par " + m + ", puis isole " + M("x^2") + " : " + M("x^2 = \\ ?"), s * s, M(m * n + " + " + k + " = " + s * s) + "."), GSet("Solutions ?", [-s, s], SS([-s, s]) + ".")],
traps: [TS([s], "N'oublie pas la solution négative : " + M("(-" + s + ")^2 = " + s * s) + ".")].concat(Number.isInteger(nk) && nk !== s ? [TS([-nk, nk], "Multiplie d'abord les deux membres par " + m + " : " + M("x^2 - " + k + " = " + m * n) + ".")] : []) }); },
() => { const k = pk([2, 3, 4, 5]), q = nz(-6, 6), b = 2 * k * q, c = k * q * q, v = R.rand() < 0.5;
const eq = v ? M(L(b, 0) + " + " + c + " + " + k + "x^2 = 0") : M(k + "x^2 + " + c + " = " + L(-b, 0));
return Qs("Résous : " + eq + "." + ASK, [-q], "On ordonne" + (v ? "" : " et on ramène à 0") + " : " + M(T2(k, b, c) + " = 0") + ", puis on met " + k + " en évidence : " + M(k + "(" + T2(1, 2 * q, q * q) + ") = " + k + "(" + L(1, q) + ")^2 = 0") + ". Une seule solution : " + SS([-q]) + ".",
{ ctx: "carre-desordre", guide: [GS("Ordonne et ramène à 0 (" + M("ax^2 + bx + c = 0") + "). Quel nombre peut-on mettre en évidence ?", k, M(k + "(" + T2(1, 2 * q, q * q) + ")") + "."), GSet("Reconnais un carré parfait et résous :", [-q], M("(" + L(1, q) + ")^2 = 0") + " : " + SS([-q]) + ".")],
traps: [TS([-q, q], "C'est un carré parfait : " + M("(" + L(1, q) + ")^2 = 0") + " n'a qu'une solution."), TS([q], "Attention au signe : " + M(L(1, q) + " = 0 \\iff x = " + -q) + ".")] }); },
);

DIS[1].push(() => { const w = pk([0, 1, 2]); let a, b, c;
if (w === 1) { const p = R.int(1, 3), t = nz(-6, 6), s = pk([1, -1]); a = s * p * p; b = 2 * s * p * t; c = s * t * t; }
else if (w === 2) { do { a = pk([1, 2, 3, -1, -2]); b = nz(-9, 9); c = nz(-9, 9); } while (b * b - 4 * a * c <= 0); }
else { a = pk([1, 2, 3]); b = nz(-6, 6); c = Math.floor((b * b) / (4 * a)) + R.int(1, 6); if (R.rand() < 0.3) { a = -a; b = -b; c = -c; } }
const D = b * b - 4 * a * c, why = D > 0 ? M("\\Delta > 0") + " : deux solutions" : D === 0 ? M("\\Delta = 0") + " : une seule solution" : M("\\Delta < 0") + " : aucune solution";
const q0 = Qv("Sans la résoudre, combien de solutions l'équation " + M(T2(a, b, c) + " = 0") + " a-t-elle (0, 1 ou 2) ?", w, M("\\Delta = " + P(b) + "^2 - 4 \\cdot " + P(a) + " \\cdot " + P(c) + " = " + D) + " ; " + why + ".",
{ ctx: "nb-solutions", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(b * b + sgn(-4 * a * c) + " = " + D) + "."), GS("Signe de " + M("\\Delta") + " : nombre de solutions ?", w, why + ".")],
traps: [0, 1, 2].filter((x) => x !== w).map((x) => TV(x, "Calcule " + M("\\Delta = " + D) + " : " + why + " (" + M("\\Delta > 0") + " : 2, " + M("\\Delta = 0") + " : 1, " + M("\\Delta < 0") + " : 0).")) });
q0.choix = 3; q0.shownOk = true; return q0; });
DIS[1].push(() => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const S = p + q, Pp = p * q, D = (p - q) ** 2, r = Math.abs(p - q);
return Qs("Résous avec la formule : " + M("x^2 = " + L(S, -Pp)) + "." + ASK, [p, q], "On ramène à 0 : " + M(T2(1, -S, Pp) + " = 0") + " ; " + M("\\Delta = " + D + " = " + r + "^2") + ", " + M("x = \\frac{" + S + " \\pm " + r + "}{2}") + " : " + SS([p, q]) + ".",
{ ctx: "ramener1", guide: [GS("Ramène à " + M("x^2 + bx + c = 0") + " : que vaut " + M("b") + " ?", -S, M("b = " + -S) + " (le terme " + M(L(S, 0)) + " change de membre, donc de signe)."), GS(M("\\Delta = \\ ?"), D, M(P(-S) + "^2 - 4 \\cdot " + P(Pp) + " = " + D) + "."), GSet("Solutions ?", [p, q], SS([p, q]) + ".")],
traps: [TS([-p, -q], "En ramenant à 0, " + M(L(S, 0)) + " et " + M(-Pp) + " changent de signe : " + M("b = " + -S) + ", " + M("c = " + Pp) + ".")] }); });
DIS[2].push(() => { const t = R.int(2, 9), a = pk([1, 1, 4, 9]), p = Math.sqrt(a), v = pk(["b", "m"]), A = a > 1 ? String(a) : "";
return Qv("Pour quelle valeur <b>positive</b> de " + M(v) + " l'équation " + M(A + "x^2 + " + v + "x + " + t * t + " = 0") + " a-t-elle une seule solution ?", 2 * p * t,
"Une seule solution quand " + M("\\Delta = 0") + " : " + M(v + "^2 - 4 \\cdot " + a + " \\cdot " + t * t + " = 0") + ", soit " + M(v + "^2 = " + 4 * a * t * t) + " : " + M(v + " = " + 2 * p * t) + " ou " + M(v + " = -" + 2 * p * t) + ". La valeur positive est " + M(2 * p * t) + " ; alors " + M(A + "x^2 + " + 2 * p * t + "x + " + t * t + " = (" + (p > 1 ? p : "") + "x + " + t + ")^2") + ".",
{ ctx: "parametre-b", guide: [GS(M("\\Delta = " + v + "^2 - 4ac") + " : que vaut " + M("4ac") + " ?", 4 * a * t * t, M("4 \\cdot " + a + " \\cdot " + t * t + " = " + 4 * a * t * t) + "."), GS(M(v + "^2 = " + 4 * a * t * t) + " : valeur positive de " + M(v) + " ?", 2 * p * t, M("\\sqrt{" + 4 * a * t * t + "} = " + 2 * p * t) + ".")],
traps: [TV(-2 * p * t, "On demande la valeur <b>positive</b> (" + M(-2 * p * t) + " convient aussi, mais elle est négative)."), TV(4 * a * t * t, "C'est " + M(v + "^2") + " : prends encore la racine carrée."), TV(p * t, M(v + "^2 = 4ac") + " : n'oublie pas le facteur 4.")] }); });
DIS[3].push(
() => { let m, n, k; do { m = R.int(2, 5); n = R.int(1, 6); k = pk([1, 2]); } while (G(m, n) !== 1 || m === n || m === 2 * n); const s = pk([1, -1]), b = 2 * k * m * n * s, c = k * n * n, A = k * m * m;
return Qv("Pour quelle valeur de " + M("a") + " l'équation " + M("ax^2" + sgn(b) + "x + " + c + " = 0") + " a-t-elle une seule solution ?", A,
"Une seule solution quand " + M("\\Delta = 0") + " : " + M(P(b) + "^2 - 4 \\cdot a \\cdot " + c + " = " + b * b + " - " + 4 * c + "a = 0") + ", donc " + M("a = \\frac{" + b * b + "}{" + 4 * c + "} = " + A) + ".",
{ ctx: "parametre-a", guide: [GS(M("\\Delta = b^2 - 4ac") + " : que vaut " + M("b^2") + " ?", b * b, M(P(b) + "^2 = " + b * b) + "."), GS(M(b * b + " - " + 4 * c + "a = 0 \\iff a = \\ ?"), A, M("a = " + A) + ".")],
traps: [TV(b * b / c, "N'oublie pas le facteur 4 de " + M("4ac") + "."), TV(b * b / 4, "Le coefficient " + M("c = " + c) + " compte aussi : " + M("4ac = " + 4 * c + "a") + ".")] }); },
() => { let a, n, r1, p, q, K, ok = false;
for (let t = 0; t < 100 && !ok; t++) { a = R.int(2, 5); n = nz(-9, 9); r1 = nz(-6, 6); p = nz(-6, 6); q = -n - a * (r1 + p); K = p * q - r1 * n; ok = G(a, n) === 1 && q !== 0 && K !== 0 && Math.abs(K) <= 120 && -p !== r1 && G(a, Math.abs(q)) !== a; }
if (!ok) return DIS[3][0]();
const B = q + a * p, C = r1 * n, D = B * B - 4 * a * C, s = Math.sqrt(D);
return Qs("Résous : " + M("(" + L(1, p) + ")(" + L(a, q) + ") = " + K) + " (valeurs exactes)." + ASK, [r1, n / a], "Le produit ne vaut pas 0 : on développe et on ramène à 0, " + M(T2(a, B, C) + " = 0") + ". " + M("\\Delta = " + D + " = " + s + "^2") + ", " + M("x = \\frac{" + -B + " \\pm " + s + "}{" + 2 * a + "}") + " : " + SS([r1, n / a]) + ".",
{ ctx: "developper", guide: [GS("Développe et ramène à 0 : " + M(a + "x^2 + bx + c = 0") + ". Que vaut " + M("c") + " ?", C, M(p * q + " - " + P(K) + " = " + C) + "."), GS(M("\\Delta = \\ ?"), D, M(P(B) + "^2 - 4 \\cdot " + a + " \\cdot " + P(C) + " = " + D) + "."), GSet("Solutions ?", [r1, n / a], SS([r1, n / a]) + ".")],
traps: [TS([-p, -q / a], "Ce sont les solutions de " + M("(" + L(1, p) + ")(" + L(a, q) + ") = 0") + " ; ici le produit vaut " + K + " : on développe et on ramène à 0.")] }); },
);

const CARS = []; for (let n = 12; n <= 30; n++) for (const k of [2, 3, 4, 5]) for (const d of [2, 3, 4, 5, 6, 8, 10]) { const T = (d * n * (n - k)) / k; if (Number.isInteger(T) && T >= 300 && T <= 1500 && T % 10 === 0 && Number.isInteger(T / n) && Number.isInteger(T / (n - k))) CARS.push([n, k, d, T]); }
const FEM = { Léa: 1, Inès: 1, Mia: 1, Lina: 1 };
const thP = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'"), thT = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}");
PRQ2[1].push(
() => { const w = pk(WHO), m = pk([2, 3, 4, 5]); let k; do k = R.int(1, 15); while (k === m); const r = k / m, ex = Number.isInteger(r) ? "" : " (valeurs exactes)";
return Qs(w + " pense à un nombre. Le carré de ce nombre, multiplié par " + m + ", donne " + (k === 1 ? "le nombre de départ" : k + " fois le nombre de départ") + ". Quels nombres " + w + " a-t-" + (FEM[w] ? "elle" : "il") + " pu choisir ?" + ex + ASK, [0, r],
M(m + "x^2 = " + (k === 1 ? "" : k) + "x") + ", soit " + M(m + "x^2 - " + (k === 1 ? "" : k) + "x = 0") + " et " + M("x(" + m + "x - " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + tn(r)) + ". Les deux conviennent (pour 0 : " + M(m + " \\cdot 0^2 = 0 = " + k + " \\cdot 0") + ").",
{ ctx: "pense-nombre", guide: [GS("Équation " + M(m + "x^2 = " + (k === 1 ? "" : k) + "x") + ". Ramène à 0 et mets " + M("x") + " en évidence : " + M("x(" + m + "x - \\ ?) = 0") + ". Le nombre ?", k, M("x(" + m + "x - " + k + ") = 0") + "."), GSet("Solutions ?", [0, r], M("x = 0") + " ou " + M("x = " + tn(r)) + " : les deux conviennent.")],
traps: [TS([r], "0 convient aussi : " + M(m + " \\cdot 0^2 = 0") + " et " + M(k + " \\cdot 0 = 0") + ". Tu as divisé par " + M("x") + ", qui peut valoir 0."), TS([0, m / k], M(m + "x = " + k) + " donne " + M("x = " + frac(k, m)) + ".")] }); },
() => { const [suj, dex, bord, b] = pk([["Une terrasse carrée est entourée", "de la terrasse", "une plate-bande", 1], ["Un bassin carré est entouré", "du bassin", "une allée", 2], ["Une pelouse carrée est entourée", "de la pelouse", "un chemin", 1], ["Une piscine carrée est entourée", "de la piscine", "une plage dallée", 2]]);
const x = R.int(3, 12), s = x + 2 * b, T = s * s;
return Qv(suj + " d'" + bord + " de " + b + " m de large. Avec " + (bord.startsWith("une") ? "elle" : "lui") + ", l'ensemble forme un carré de " + T + " m². Quel est le côté " + dex + " (en m) ?", x,
"Le grand carré a pour côté " + M("x + " + 2 * b) + " (" + b + " m de chaque côté) : " + M("(x + " + 2 * b + ")^2 = " + T) + ", donc " + M("x + " + 2 * b + " = " + s) + " ou " + M("x + " + 2 * b + " = -" + s) + ". " + M("x = " + x) + " m ; l'autre solution, " + M("x = " + (-s - 2 * b)) + ", est négative : refusée (une longueur est positive).",
{ ctx: "bordure", guide: [GS("Côté du grand carré (avec la bordure) : " + M("\\sqrt{" + T + "} = \\ ?"), s, M(s) + " m (on garde la racine positive)."), GS("Côté " + dex + " : on enlève la bordure des deux côtés. " + M("x = \\ ?"), x, M(s + " - 2 \\cdot " + b + " = " + x) + " m.")],
traps: [TV(s - b, "La bordure est des <b>deux</b> côtés : on enlève " + M("2 \\cdot " + b) + " m."), TV(s, "C'est le côté du grand carré, bordure comprise."), TV(-s - 2 * b, "Une longueur est positive : on écarte cette solution.")] }); },
() => { const [lieu, h, ou] = pk([["d'un pont", 20, "l'eau"], ["d'un pont", 45, "l'eau"], ["du haut d'une falaise", 80, "la mer"], ["du haut d'une falaise", 125, "le sol"], ["du haut d'un barrage", 180, "le fond de la vallée"]]), t = Math.sqrt(h / 5);
return Qv("On lâche un caillou " + lieu + " de " + h + " m de haut. On néglige la résistance de l'air : après " + M("t") + " secondes, il a parcouru " + M("d = 5t^2") + " mètres. Au bout de combien de secondes atteint-il " + ou + " ?", t,
M("5t^2 = " + h) + ", donc " + M("t^2 = " + h / 5) + " et " + M("t = " + t) + " ou " + M("t = -" + t) + ". Un temps négatif (avant le lâcher) n'a pas de sens ici : " + M("t = " + t) + " s.",
{ ctx: "chute", guide: [GS(M("5t^2 = " + h) + " : " + M("t^2 = \\ ?"), h / 5, M(h + " \\div 5 = " + h / 5) + "."), GS("Temps positif " + M("t") + " (s) ?", t, M("\\sqrt{" + h / 5 + "} = " + t) + " s ; " + M("-" + t) + " est écarté.")],
traps: [TV(h / 5, "C'est " + M("t^2") + " : prends la racine carrée."), TV(h / 10, "La distance n'est pas proportionnelle au temps : " + M("d = 5t^2") + "."), TV(-t, "Un temps négatif n'a pas de sens ici.")] }); },
);
PRQ2[2].push(
() => { const n = R.int(8, 28), N = n * (n - 1), [txt, qui, tot] = pk([["Dans une classe, chaque élève envoie une carte de vœux à chacun des autres", "élèves", "cartes ont été envoyées"], ["Dans un club de sport, chaque membre envoie un message de bonne année à chacun des autres", "membres", "messages ont été envoyés"], ["Dans un tournoi d'échecs, chaque joueur affronte deux fois chacun des autres (une fois avec les blancs, une fois avec les noirs)", "joueurs", "parties ont été jouées"]]);
return Qv(txt + ". En tout, " + N + " " + tot + ". Combien y a-t-il de " + qui + " ?", n,
"Avec " + M("n") + " " + qui + " : " + M("n(n - 1) = " + N) + ", soit " + M("n^2 - n - " + N + " = 0") + " ; " + M("\\Delta = " + thT(1 + 4 * N) + " = " + (2 * n - 1) + "^2") + ", " + M("n = " + n) + " ou " + M("n = " + (1 - n)) + " (négatif : refusé, on compte des personnes).",
{ ctx: "cartes", guide: [GS("Chacun des " + M("n") + " " + qui + " en envoie (ou en joue) " + M("n - 1") + ". Équation " + M("n^2 - n - " + N + " = 0") + " : " + M("\\Delta = \\ ?"), 1 + 4 * N, M("1 + 4 \\cdot " + N + " = " + thT(1 + 4 * N)) + "."), GS("Solution positive " + M("n") + " ?", n, M("\\frac{1 + " + (2 * n - 1) + "}{2} = " + n) + " ; l'autre, " + M(1 - n) + ", est négative.")],
traps: [TV(1 - n, "On compte des personnes : la solution négative est écartée."), TV(Math.round(Math.sqrt(N)), "Chacun envoie " + M("n - 1") + " (pas " + M("n") + ") : " + M("n(n - 1) = " + N) + ".")] }); },
() => { const [obj, u, lo, hi] = pk([["Un terrain de jeu rectangulaire", "m", 10, 40], ["Une salle de classe rectangulaire", "m", 6, 12], ["Un panneau d'affichage rectangulaire", "cm", 40, 120]]); let l, Lg; do { l = R.int(lo, hi); Lg = R.int(lo, hi); } while (Lg <= l || Lg > 3 * l);
const A = l * Lg, s = l + Lg;
return Qv(obj + " a une aire de " + thP(A) + " " + u + "² et un périmètre de " + 2 * s + " " + u + ". Quelle est sa largeur (la plus petite dimension, en " + u + ") ?", l,
"Demi-périmètre : " + s + " " + u + ". Avec " + M("x") + " la largeur, la longueur vaut " + M(s + " - x") + " et " + M("x(" + s + " - x) = " + thT(A)) + ", soit " + M(T2(1, -s, A).replace(/\d{4,}/g, thT) + " = 0") + " : " + M("x = " + l) + " ou " + M("x = " + Lg) + ". Ici aucune solution n'est écartée : ce sont les deux dimensions du même rectangle. Largeur : " + l + " " + u + ", longueur : " + Lg + " " + u + ".",
{ ctx: "aire-perimetre", guide: [GS("Longueur + largeur (demi-périmètre) ?", s, M(2 * s + " \\div 2 = " + s) + " " + u + "."), GS("Équation " + M(T2(1, -s, A).replace(/\d{4,}/g, thT) + " = 0") + " : " + M("\\Delta = \\ ?"), s * s - 4 * A, M(thT(s * s) + " - " + thT(4 * A) + " = " + thT(s * s - 4 * A)) + "."), GS("Largeur ?", l, M("\\frac{" + s + " - " + (Lg - l) + "}{2} = " + l) + " " + u + ".")],
traps: [TV(Lg, "C'est la longueur (la plus grande dimension)."), TV(s / 2, "Ce serait un carré ; ici les deux dimensions sont différentes."), TV(s, "C'est le demi-périmètre.")] }); },
() => { const n = R.int(5, 40), S = (n - 1) ** 2 + n * n + (n + 1) ** 2, x = n - 1, c = (S - 5) / 3;
return Qv("Trois carrés ont des côtés de longueurs entières consécutives (en cm). La somme de leurs aires vaut " + thP(S) + " cm². Quel est le côté du plus petit (en cm) ?", x,
"Avec " + M("x") + " le plus petit côté : " + M("x^2 + (x + 1)^2 + (x + 2)^2 = " + thT(S)) + ", soit " + M("3x^2 + 6x + 5 = " + thT(S)) + " et " + M("x^2 + 2x - " + thT(c) + " = 0") + " ; " + M("\\Delta = " + thT(4 + 4 * c) + " = " + 2 * n + "^2") + ", " + M("x = " + x) + " ou " + M("x = " + (-n - 1)) + " (négatif : refusé, une longueur est positive). Les côtés mesurent " + x + ", " + n + " et " + (n + 1) + " cm.",
{ ctx: "trois-carres", guide: [GS("Développe et réduis " + M("x^2 + (x + 1)^2 + (x + 2)^2") + " : " + M("3x^2 + 6x + \\ ?"), 5, M("0 + 1 + 4 = 5") + "."), GS("Ramène à 0 et divise par 3 : " + M("x^2 + 2x - c = 0") + ". " + M("c = \\ ?"), c, M("\\frac{" + thT(S) + " - 5}{3} = " + thT(c)) + "."), GS("Solution positive ?", x, M("x = " + x) + " cm ; l'autre, " + M(-n - 1) + ", est négative.")],
traps: [TV(n, "C'est le côté du carré du milieu."), TV(n + 1, "C'est le côté du plus grand."), TV(-n - 1, "Une longueur est positive : on écarte cette solution.")] }); },
);
PRQ2[3].push(
() => { if (!CARS.length) return PRQ2[3][0](); const [n, k, d, T] = pk(CARS), [txt, qui] = pk([["Une classe loue un car pour une sortie", "élèves"], ["Un groupe d'amis loue un chalet pour un week-end", "personnes"], ["Une chorale loue une salle pour son concert", "choristes"]]);
return Qv(txt + " : " + thP(T) + " CHF, partagés à parts égales entre les participants. S'il y avait " + k + " participants de moins, chacun paierait " + d + " CHF de plus. Combien de " + qui + " participent ?", n,
"Avec " + M("n") + " participants, chacun paie " + M("\\frac{" + thT(T) + "}{n}") + " : " + M("\\frac{" + thT(T) + "}{n - " + k + "} - \\frac{" + thT(T) + "}{n} = " + d) + ". On multiplie par " + M("n(n - " + k + ")") + " : " + M(thT(T * k) + " = " + d + "n(n - " + k + ")") + ", soit " + M("n^2 - " + k + "n - " + thT((T * k) / d) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - k) + ") = 0") + " : " + M("n = " + n) + " (l'autre solution, " + M(k - n) + ", est négative : refusée). Contrôle : " + T / n + " CHF chacun, " + T / (n - k) + " CHF s'ils étaient " + (n - k) + ".",
{ ctx: "car-prix", guide: [GS("Multiplie par " + M("n(n - " + k + ")") + " et divise par " + d + " : " + M("n^2 - " + k + "n - c = 0") + ". " + M("c = \\ ?"), (T * k) / d, M(thT(T) + " \\cdot " + k + " \\div " + d + " = " + thT((T * k) / d)) + "."), GS("Nombre de participants (solution positive) ?", n, M("n = " + n) + " ; l'autre, " + M(k - n) + ", est négative.")],
traps: [TV(n - k, "C'est le nombre de participants s'il y en avait " + k + " de moins."), TV(k - n, "On compte des personnes : la solution négative est écartée."), TV(T / n, "C'est le prix par personne (CHF).")] }); },
() => { const k = R.int(2, 8), x = k * (1 + Math.SQRT2), [obj, dex] = pk([["un jardin carré", "du jardin"], ["une place de jeux carrée", "de la place"], ["une parcelle carrée", "de la parcelle"]]), K = k === 1 ? "" : k;
const q0 = Qv("Si l'on allonge de " + k + " m le côté d'" + obj + ", son aire double. Quel est le côté " + dex + " (en m, au centième) ?", x,
M("(x + " + k + ")^2 = 2x^2") + ", soit " + M("x^2 - " + 2 * k + "x - " + k * k + " = 0") + " ; " + M("\\Delta = " + 8 * k * k) + " et " + M("x = " + k + " \\pm " + K + "\\sqrt{2}") + ". " + M("x = " + k + " + " + K + "\\sqrt{2} \\approx " + dec(+x.toFixed(2))) + " m ; l'autre solution, " + M(k + " - " + K + "\\sqrt{2} \\approx " + dec(+(k * (1 - Math.SQRT2)).toFixed(2))) + ", est négative : refusée.",
{ ctx: "carre-double", guide: [GS("Développe " + M("(x + " + k + ")^2 = 2x^2") + " et ramène à " + M("x^2 + bx + c = 0") + ". " + M("c = \\ ?"), -k * k, M("x^2 - " + 2 * k + "x - " + k * k + " = 0") + "."), GS(M("\\Delta = \\ ?"), 8 * k * k, M(4 * k * k + " + " + 4 * k * k + " = " + 8 * k * k) + "."), GS("Solution positive (au centième) ?", x, M(k + " + " + K + "\\sqrt{2} \\approx " + dec(+x.toFixed(2))) + " m.", 0.01)],
traps: [TV(k * Math.SQRT2, "L'aire double, pas le côté : " + M("(x + " + k + ")^2 = 2x^2") + "."), TV(k * (Math.SQRT2 - 1), "Signe : " + M("x = \\frac{" + 2 * k + " \\pm \\sqrt{" + 8 * k * k + "}}{2}") + ".")] });
q0.spec.round = 0.01; return q0; },
() => { const [qui, h0, pr, vs] = pk([["Au lancer du poids, la boule quitte la main", 2, "elle", [6, 7, 8, 9]], ["Une balle de tennis est frappée vers le haut", 1, "elle", [8, 10, 12, 14]], ["Au volley, le ballon est frappé vers le haut", 2, "il", [5, 6, 7, 8]]]), v = pk(vs), D = v * v + 20 * h0, t = (v + Math.sqrt(D)) / 10, t2 = (v - Math.sqrt(D)) / 10;
const q0 = Qv(qui + " à " + h0 + " m du sol. Sa hauteur (en m) après " + M("t") + " secondes vaut " + M("h(t) = -5t^2 + " + v + "t + " + h0) + ". Au bout de combien de secondes touche-t-" + pr + " le sol (au centième) ?", t,
M("-5t^2 + " + v + "t + " + h0 + " = 0") + " ; " + M("\\Delta = " + v * v + " + " + 20 * h0 + " = " + D) + ", " + M("t = \\frac{-" + v + " \\pm \\sqrt{" + D + "}}{-10}") + " : " + M("t \\approx " + dec(+t.toFixed(2))) + " s ou " + M("t \\approx " + dec(+t2.toFixed(2))) + " s. Le temps négatif (avant le lancer) est écarté : " + M("t \\approx " + dec(+t.toFixed(2))) + " s.",
{ ctx: "balle-formule", guide: [GS(M("\\Delta = b^2 - 4ac = \\ ?"), D, M(v + "^2 - 4 \\cdot (-5) \\cdot " + h0 + " = " + D) + "."), GS("Solution positive (au centième) ?", t, M("\\frac{-" + v + " - \\sqrt{" + D + "}}{-10} \\approx " + dec(+t.toFixed(2))) + " s.", 0.01)],
traps: [TV(v / 5, "C'est l'instant où " + (pr === "il" ? "il" : "elle") + " repasse à " + h0 + " m ; le sol est plus bas."), TV(t2, "Un temps négatif n'a pas de sens ici.")] });
q0.spec.round = 0.01; return q0; },
);


const EQ3 = {
1: [
() => { const k = R.int(2, 9);
return Qs("Résous : " + M("x^3 - " + k * k + "x = 0") + "." + ASK, [-k, 0, k], M("x(x^2 - " + k * k + ") = x(x - " + k + ")(x + " + k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
{ ctx: "evidence", guide: [GS("Mets " + M("x") + " en évidence : " + M("x(x^2 - \\ ?)") + ". Le nombre ?", k * k, M("x(x^2 - " + k * k + ")") + "."), GSet("Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
traps: [TS([-k, k], "Tu as divisé par " + M("x") + " : tu perds " + M("x = 0") + "."), TS([0, k], M("x^2 = " + k * k) + " a deux solutions.")] }); },
() => { const b = nz(-9, 9);
return Qs("Résous : " + M("x^3" + sgn(b) + "x^2 = 0") + "." + ASK, [0, -b], M("x^2(x" + sgn(b) + ") = 0") + " : " + M("x = 0") + " (solution double) ou " + M("x = " + -b) + ".",
{ ctx: "x2-evidence", guide: [GS("Mets " + M("x^2") + " en évidence : " + M("x^2(x + \\ ?)") + ". Le nombre ?", b, M("x^2(x" + sgn(b) + ")") + "."), GSet("Solutions ?", [0, -b], SS([0, -b]) + ".")],
traps: [TS([-b], M("x^2 = 0") + " donne aussi une solution : " + M("x = 0") + "."), TS([0, b], "Attention au signe : " + M("x" + sgn(b) + " = 0 \\iff x = " + -b) + ".")] }); },
() => { const a = nz(-6, 6), b = R.int(1, 6); if (Math.abs(a) === b) return EQ3[1][2]();
return Qs("Résous : " + M("(" + xm(a) + ")(x^2 - " + b * b + ") = 0") + "." + ASK, [a, -b, b], M("(" + xm(a) + ")(x - " + b + ")(x + " + b + ") = 0") + " : " + SS([a, -b, b]) + ".",
{ ctx: "produit", guide: [GS("Factorise " + M("x^2 - " + b * b) + " : la racine positive ?", b, M("(x - " + b + ")(x + " + b + ")") + "."), GSet("Solutions ?", [a, -b, b], SS([a, -b, b]) + ".")],
traps: [TS([a, b], M("x^2 = " + b * b) + " a deux solutions : " + M(b) + " et " + M(-b) + ".")] }); },
() => { const a = pk([2, 3, 5]), k = R.int(2, 7);
return Qs("Résous : " + M(a + "x^3 = " + a * k * k + "x") + "." + ASK, [-k, 0, k], "On ramène à 0 : " + M(a + "x(x^2 - " + k * k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
{ ctx: "ramener", guide: [GS("Ramène à 0 et mets " + M(a + "x") + " en évidence : " + M(a + "x(x^2 - \\ ?)") + ". Le nombre ?", k * k, M(a * k * k + " : " + a + " = " + k * k) + "."), GSet("Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
traps: [TS([-k, k], "Diviser par " + M("x") + " fait perdre la solution " + M("x = 0") + ".")] }); },
],
2: [
() => { let p, q; do { p = nz(-8, 8); q = nz(-8, 8); } while (p === q || p === -q);
return Qs("Résous : " + M(poly([1, -(p + q), p * q, 0]) + " = 0") + "." + ASK, [0, p, q], M("x(" + T2(1, -(p + q), p * q) + ") = x(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([0, p, q]) + ".",
{ ctx: "trinome", guide: [GS("Après la mise en évidence de " + M("x") + ", factorise le trinôme : deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + ". Le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [0, p, q], SS([0, p, q]) + ".")],
traps: [TS([p, q], "Et le facteur " + M("x") + " ? Il donne " + M("x = 0") + "."), TS([0, -p, -q], "Les solutions sont les opposés des nombres de la factorisation.")] }); },
() => { const k = pk([1, 2, 3, 4, 5, 9, 16]);
return Qs("Résous : " + M("x^3 + " + k + "x = 0") + "." + ASK, [0], M("x(x^2 + " + k + ") = 0") + " ; " + M("x^2 + " + k) + " ne s'annule jamais. Seule solution : " + M("x = 0") + ".",
{ ctx: "facteur-positif", guide: [GS("Combien de solutions a " + M("x^2 + " + k + " = 0") + " ?", 0, "Aucune : un carré ne vaut jamais " + M(-k) + "."), GSet("Solutions de l'équation ?", [0], M("x = 0") + ".")],
traps: [TS([-Math.sqrt(k), 0, Math.sqrt(k)], M("x^2 + " + k + " = 0") + " n'a pas de solution (ce n'est pas " + M("x^2 - " + k) + ")."), TN(M("x = 0") + " est solution : " + M("0^3 + " + k + " \\cdot 0 = 0") + ".")] }); },
() => { const a = nz(-7, 7);
return Qs("Résous : " + M(poly([1, -2 * a, a * a, 0]) + " = 0") + "." + ASK, [0, a], M("x(" + T2(1, -2 * a, a * a) + ") = x(" + xm(a) + ")^2 = 0") + " : " + SS([0, a]) + ".",
{ ctx: "carre-parfait", guide: [GS("Après " + M("x") + " en évidence, " + M(T2(1, -2 * a, a * a)) + " est le carré " + M("(x - a)^2") + " : " + M("a = \\ ?"), a, M("(" + xm(a) + ")^2") + "."), GSet("Solutions ?", [0, a], SS([0, a]) + ".")],
traps: [TS([-a, 0, a], M("(" + xm(a) + ")^2 = 0") + " seulement pour " + M("x = " + a) + "."), TS([a], "Et " + M("x = 0") + " ?")] }); },
() => { const k = nz(-9, 9);
return Qs("Résous : " + M("x^3 = " + k + "x^2") + "." + ASK, [0, k], M("x^2(" + xm(k) + ") = 0") + " : " + SS([0, k]) + ".",
{ ctx: "x2-ramener", guide: [GSet("Ramène à 0 et mets " + M("x^2") + " en évidence : " + M("x^2(" + xm(k) + ") = 0") + ". Solutions ?", [0, k], SS([0, k]) + ".")],
traps: [TS([k], "Diviser par " + M("x^2") + " fait perdre " + M("x = 0") + ".")] }); },
],
3: [
() => { const a = nz(-6, 6), b = R.int(1, 6); if (Math.abs(a) === b) return EQ3[3][0]();
return Qs("Résous : " + M(poly([1, a, -b * b, -a * b * b]) + " = 0") + "." + ASK, [-a, -b, b], "Par groupements : " + M("x^2(" + L(1, a) + ") - " + b * b + "(" + L(1, a) + ") = (" + L(1, a) + ")(x^2 - " + b * b + ")") + " : " + SS([-a, -b, b]) + ".",
{ ctx: "groupements", guide: [GS("Groupe : " + M("x^2(" + L(1, a) + ") - k(" + L(1, a) + ")") + ". " + M("k = \\ ?"), b * b, M(b * b) + "."), GSet("Solutions ?", [-a, -b, b], SS([-a, -b, b]) + ".")],
traps: [TS([-a], "Le facteur " + M("x^2 - " + b * b) + " donne aussi deux solutions."), TS([a, -b, b], "Attention au signe : " + M(L(1, a) + " = 0 \\iff x = " + -a) + ".")] }); },
() => { const k = pk([2, 3, 5]); let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q);
return Qs("Résous : " + M(poly([k, -k * (p + q), k * p * q, 0]) + " = 0") + "." + ASK, [0, p, q], M(k + "x(" + T2(1, -(p + q), p * q) + ") = " + k + "x(" + xm(p) + ")(" + xm(q) + ") = 0") + " : " + SS([0, p, q]) + ".",
{ ctx: "facteur-num", guide: [GS("Facteur commun numérique ?", k, M(k + "x") + " en évidence."), GS("Deux nombres de produit " + M(p * q) + " et de somme " + M(-(p + q)) + " : le plus petit ?", Math.min(-p, -q), M(-p) + " et " + M(-q) + "."), GSet("Solutions ?", [0, p, q], SS([0, p, q]) + ".")],
traps: [TS([p, q], "Le facteur " + M(k + "x") + " donne " + M("x = 0") + ".")] }); },
() => { const m = pk([2, 3, 5, 6, 7]), b = nz(-6, 6);
return Qs("Résous : " + M("(x^2 - " + m + ")(" + xm(b) + ") = 0") + " (valeurs exactes, avec √)." + ASK, [-Math.sqrt(m), Math.sqrt(m), b], M("x^2 = " + m) + " donne " + M("x = \\pm\\sqrt{" + m + "}") + " ; " + M(xm(b) + " = 0") + " donne " + M("x = " + b) + ".",
{ ctx: "racines", guide: [GSR("Solution positive de " + M("x^2 = " + m) + " ?", Math.sqrt(m), M("\\sqrt{" + m + "}") + "."), GSet("Toutes les solutions ?", [-Math.sqrt(m), Math.sqrt(m), b], M("-\\sqrt{" + m + "}") + ", " + M("\\sqrt{" + m + "}") + " et " + M(b) + ".")],
traps: [TS([b], "Le facteur " + M("x^2 - " + m) + " s'annule aussi."), TS([Math.sqrt(m), b], M("x^2 = " + m) + " a deux solutions.")] }); },
() => { const k = R.int(2, 7), w = pk(WHO);
return Qs(w + " résout " + M("x^3 = " + k * k + "x") + " : « je divise par " + M("x") + " : " + M("x^2 = " + k * k) + ", donc " + M("x = " + k) + " ». Corrige." + ASK, [-k, 0, k], "Deux erreurs : diviser par " + M("x") + " perd " + M("x = 0") + ", et " + M("x^2 = " + k * k) + " a deux solutions. " + M("x(x - " + k + ")(x + " + k + ") = 0") + " : " + SS([-k, 0, k]) + ".",
{ ctx: "erreur", guide: [GSet("Ramène à 0 et factorise : " + M("x(x - " + k + ")(x + " + k + ") = 0") + ". Solutions ?", [-k, 0, k], SS([-k, 0, k]) + ".")],
traps: [TS([k], "C'est la réponse de " + w + " : il en manque deux."), TS([-k, k], "Diviser par " + M("x") + " fait perdre " + M("x = 0") + ".")] }); },
],
};


const BIC = {
1: [
() => { const p = R.int(1, 4), q = p + R.int(1, 3);
return Qs("Résous : " + M(poly([1, 0, -(p * p + q * q), 0, p * p * q * q]) + " = 0") + "." + ASK, [-q, -p, p, q], "Avec " + M("X = x^2") + " : " + M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + ", " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ", donc " + M("x = \\pm " + p) + " ou " + M("x = \\pm " + q) + ".",
{ ctx: "quatre", guide: [GS("Pose " + M("X = x^2") + " : " + M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + ". La plus petite valeur de " + M("X") + " ?", p * p, M("X = " + p * p) + " ou " + M("X = " + q * q) + "."), GSet("Reviens à " + M("x") + " : toutes les solutions ?", [-q, -p, p, q], SS([-q, -p, p, q]) + ".")],
traps: [TS([p * p, q * q], "Ce sont les valeurs de " + M("X = x^2") + " : il faut revenir à " + M("x") + "."), TS([p, q], M("x^2 = " + q * q) + " a deux solutions, " + M("\\pm " + q) + ".")] }); },
() => { const p = R.int(2, 7);
return Qs("Résous : " + M("x^4 - " + p * p + "x^2 = 0") + "." + ASK, [-p, 0, p], M("x^2(x^2 - " + p * p + ") = 0") + " : " + M("x = 0") + " ou " + M("x = \\pm " + p) + ".",
{ ctx: "evidence", guide: [GS("Mets " + M("x^2") + " en évidence : " + M("x^2(x^2 - \\ ?)") + ". Le nombre ?", p * p, M("x^2(x^2 - " + p * p + ")") + "."), GSet("Solutions ?", [-p, 0, p], SS([-p, 0, p]) + ".")],
traps: [TS([-p, p], M("x^2 = 0") + " donne aussi " + M("x = 0") + ".")] }); },
() => { const k = R.int(2, 4);
return Qs("Résous : " + M("x^4 = " + k ** 4) + "." + ASK, [-k, k], M("x^4 - " + k ** 4 + " = (x^2 - " + k * k + ")(x^2 + " + k * k + ") = 0") + " ; " + M("x^2 = -" + k * k) + " est impossible, donc " + M("x = \\pm " + k) + ".",
{ ctx: "puissance4", guide: [GS(M("(x^2)^2 = " + k ** 4) + " : la valeur positive de " + M("x^2") + " ?", k * k, M("x^2 = " + k * k) + " (et " + M("x^2 = -" + k * k) + " est impossible)."), GSet("Solutions ?", [-k, k], SS([-k, k]) + ".")],
traps: [TS([k], "Et " + M(-k) + " ? " + M("(-" + k + ")^4 = " + k ** 4) + "."), TS([-k * k, k * k], "Ce sont les valeurs de " + M("x^2") + " (et " + M("-" + k * k) + " est impossible).")] }); },
],
2: [
() => { const p = R.int(1, 5), n = R.int(1, 6);
return Qs("Résous : " + M(poly([1, 0, n - p * p, 0, -n * p * p]) + " = 0") + "." + ASK, [-p, p], "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + -n) + " (impossible : un carré n'est pas négatif). Donc " + M("x = \\pm " + p) + ".",
{ ctx: "un-negatif", guide: [GS("Pose " + M("X = x^2") + ". La valeur négative de " + M("X") + " ?", -n, M("X = " + -n) + " ou " + M("X = " + p * p) + "."), GSet(M("x^2 = " + -n) + " est impossible. Solutions ?", [-p, p], SS([-p, p]) + ".")],
traps: [TS([-n, p * p], "Ce sont les valeurs de " + M("X") + " : reviens à " + M("x") + "."), TS([p], M("x^2 = " + p * p) + " a deux solutions.")] }); },
() => { const m = R.int(1, 5), n = R.int(1, 5);
return Qs("Résous : " + M(poly([1, 0, m + n, 0, m * n]) + " = 0") + "." + ASK, [], "Avec " + M("X = x^2") + " : " + M("X = " + -m) + " ou " + M("X = " + -n) + " ; un carré n'est jamais négatif. Aucune solution.",
{ ctx: "aucune", guide: [GS("Pose " + M("X = x^2") + ". La plus petite valeur de " + M("X") + " ?", -Math.max(m, n), M("X = " + -m) + (m !== n ? " ou " + M("X = " + -n) : "") + "."), GSet("Les deux valeurs sont négatives. Solutions ?", [], "Aucune.")],
traps: [TS([-m, -n], "Ce sont les valeurs de " + M("X = x^2") + ", et elles sont négatives : aucun " + M("x") + " ne convient.")] }); },
() => { const a = R.int(2, 7), b = pk([1, 3, 4, 9, 16]);
return Qs("Résous : " + M("(x^2 - " + a * a + ")(x^2 + " + b + ") = 0") + "." + ASK, [-a, a], M("x^2 = " + a * a) + " donne " + M("\\pm " + a) + " ; " + M("x^2 = -" + b) + " est impossible.",
{ ctx: "produit", guide: [GSet("Quels facteurs peuvent s'annuler ? Solutions ?", [-a, a], SS([-a, a]) + " ; " + M("x^2 + " + b) + " est toujours positif.")],
traps: [TS([-Math.sqrt(b), Math.sqrt(b), -a, a], M("x^2 + " + b + " = 0") + " donne " + M("x^2 = -" + b) + ", impossible."), TS([a], "Et " + M(-a) + " ?")] }); },
() => { const p = R.int(2, 6);
return Qs("Résous : " + M(poly([1, 0, -2 * p * p, 0, p ** 4]) + " = 0") + "." + ASK, [-p, p], M("(x^2 - " + p * p + ")^2 = 0") + " : " + M("x^2 = " + p * p) + ", " + M("x = \\pm " + p) + ".",
{ ctx: "carre", guide: [GS("Pose " + M("X = x^2") + " : " + M("(X - \\ ?)^2 = 0") + ". Le nombre ?", p * p, M("X = " + p * p) + "."), GSet("Solutions ?", [-p, p], SS([-p, p]) + ".")],
traps: [TS([p * p], "C'est la valeur de " + M("X = x^2") + " : reviens à " + M("x") + ".")] }); },
],
3: [
() => { const p = R.int(1, 3), m = pk([2, 3, 5, 6, 7].filter((v) => v !== p * p));
return Qs("Résous : " + M(poly([1, 0, -(p * p + m), 0, p * p * m]) + " = 0") + " (valeurs exactes)." + ASK, [-Math.sqrt(m), -p, p, Math.sqrt(m)], "Avec " + M("X = x^2") + " : " + M("X = " + p * p) + " ou " + M("X = " + m) + ", donc " + M("x = \\pm " + p) + " ou " + M("x = \\pm\\sqrt{" + m + "}") + ".",
{ ctx: "racines", guide: [GS("Pose " + M("X = x^2") + ". La valeur de " + M("X") + " qui est un carré parfait ?", p * p, M("X = " + p * p) + " ou " + M("X = " + m) + "."), GSet("Toutes les solutions ?", [-Math.sqrt(m), -p, p, Math.sqrt(m)], M("\\pm " + p) + " et " + M("\\pm\\sqrt{" + m + "}") + ".")],
traps: [TS([p * p, m], "Ce sont les valeurs de " + M("X") + " : reviens à " + M("x") + ".")] }); },
() => { const a = pk([2, 3]), q = R.int(2, 3);
return Qs("Résous : " + M(poly([a * a, 0, -(a * a * q * q + 1), 0, q * q]) + " = 0") + " (valeurs exactes)." + ASK, [-q, -1 / a, 1 / a, q], "Avec " + M("X = x^2") + " : " + M("X = " + q * q) + " ou " + M("X = \\frac{1}{" + a * a + "}") + ", donc " + M("x = \\pm " + q) + " ou " + M("x = \\pm \\frac{1}{" + a + "}") + ".",
{ ctx: "fractions", guide: [GS("Pose " + M("X = x^2") + ". La plus grande valeur de " + M("X") + " ?", q * q, M("X = " + q * q) + " ou " + M("X = \\frac{1}{" + a * a + "}") + "."), GSet("Toutes les solutions ?", [-q, -1 / a, 1 / a, q], SS([-q, -1 / a, 1 / a, q]) + ".")],
traps: [TS([1 / (a * a), q * q], "Ce sont les valeurs de " + M("X") + ".")] }); },
() => { const y1 = R.int(1, 3), y2 = y1 + R.int(1, 4), c = R.int(1, 3);
const xs = [y1 + c, y2 + c], vals = xs.flatMap((v) => [-Math.sqrt(v), Math.sqrt(v)]);
return Qs("Résous : " + M("(x^2 - " + c + ")^2 - " + (y1 + y2) + "(x^2 - " + c + ") + " + y1 * y2 + " = 0") + " (valeurs exactes, avec √ si besoin)." + ASK, vals,
"Avec " + M("Y = x^2 - " + c) + " : " + M("Y^2 - " + (y1 + y2) + "Y + " + y1 * y2 + " = 0") + ", " + M("Y = " + y1) + " ou " + M("Y = " + y2) + ", donc " + M("x^2 = " + xs[0]) + " ou " + M("x^2 = " + xs[1]) + " : " + M("x = \\pm " + rt(xs[0])) + " ou " + M("x = \\pm " + rt(xs[1])) + ".",
{ ctx: "substitution", guide: [GS("Pose " + M("Y = x^2 - " + c) + ". La plus petite valeur de " + M("Y") + " ?", y1, M("Y = " + y1) + " ou " + M("Y = " + y2) + "."), GS("Alors " + M("x^2 = Y + " + c) + ". La plus petite valeur de " + M("x^2") + " ?", xs[0], M(xs[0]) + " (et " + M(xs[1]) + ")."), GSet("Toutes les solutions ?", vals, M("\\pm " + rt(xs[0])) + " et " + M("\\pm " + rt(xs[1])) + ".")],
traps: [TS([y1, y2], "Ce sont les valeurs de " + M("Y") + " : reviens à " + M("x") + " (" + M("x^2 = Y + " + c) + ")."), TS([-Math.sqrt(y1), Math.sqrt(y1), -Math.sqrt(y2), Math.sqrt(y2)], M("Y = x^2 - " + c) + " : on ajoute " + c + " avant de prendre la racine.")] }); },
() => { const p = 1, q = R.int(2, 4), w = pk(WHO);
return Qs(w + " résout " + M(poly([1, 0, -(1 + q * q), 0, q * q]) + " = 0") + " et donne " + M("S = \\{1 \\,;\\, " + q * q + "\\}") + ". Corrige." + ASK, [-q, -1, 1, q], w + " a donné les valeurs de " + M("X = x^2") + ". On revient à " + M("x") + " : " + M("x^2 = 1") + " ou " + M("x^2 = " + q * q) + ", donc " + SS([-q, -1, 1, q]) + ".",
{ ctx: "erreur", guide: [GSet("Reviens à " + M("x") + " : " + M("x^2 = 1") + " ou " + M("x^2 = " + q * q) + ". Solutions ?", [-q, -1, 1, q], SS([-q, -1, 1, q]) + ".")],
traps: [TS([1, q * q], "C'est la réponse de " + w + " : ce sont les valeurs de " + M("X") + "."), TS([1, q], "Chaque " + M("x^2 = X > 0") + " donne deux solutions.")] }); },
],
};


const IRR = {
1: [
() => { const a = nz(-9, 9), b = R.int(2, 9);
return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = " + b) + "." + ASK, [b * b - a], "On élève au carré : " + M(L(1, a) + " = " + b * b) + ", donc " + M("x = " + (b * b - a)) + ". Vérification : " + M("\\sqrt{" + b * b + "} = " + b) + ".",
{ ctx: "simple", guide: [GS("Élève au carré : " + M(L(1, a) + " = \\ ?"), b * b, M(b + "^2 = " + b * b) + "."), GSet("Solution (vérifiée) ?", [b * b - a], M("x = " + (b * b - a)) + ".")],
traps: [TS([b - a], "On élève les <b>deux</b> membres au carré : " + M(L(1, a) + " = " + b * b) + ".")] }); },
() => { const a = R.int(2, 5), b = nz(-9, 9), c = R.int(2, 7); if ((c * c - b) % a) return IRR[1][1]();
return Qs("Résous : " + M("\\sqrt{" + L(a, b) + "} = " + c) + "." + ASK, [(c * c - b) / a], M(L(a, b) + " = " + c * c) + ", donc " + M("x = " + tn((c * c - b) / a)) + ".",
{ ctx: "coefficient", guide: [GS("Élève au carré : " + M(L(a, b) + " = \\ ?"), c * c, M(c * c) + "."), GSet("Solution ?", [(c * c - b) / a], M("x = " + tn((c * c - b) / a)) + ".")],
traps: [TS([(c - b) / a], "Élève au carré les deux membres : " + M(c + "^2 = " + c * c) + ".")] }); },
() => { const a = nz(-9, 9), b = R.int(2, 7);
return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = -" + b) + "." + ASK, [], "Une racine carrée n'est jamais négative : aucune solution. (En élevant au carré, on trouverait " + M("x = " + (b * b - a)) + ", mais " + M("\\sqrt{" + b * b + "} = " + b + " \\ne -" + b) + ".)",
{ ctx: "negatif", guide: [GSet("Une racine carrée peut-elle valoir " + M("-" + b) + " ? Solutions ?", [], "Aucune : une racine carrée est toujours positive ou nulle.")],
traps: [TS([b * b - a], "Vérifie : " + M("\\sqrt{" + b * b + "} = " + b) + ", pas " + M("-" + b) + ". C'est une solution parasite.")] }); },
() => { const a = R.int(1, 9), d = R.int(2, 8), v = pk(["x", "t"]);
return Qs("Résous : " + M("\\sqrt{" + v + "} + " + a + " = " + (a + d)) + "." + ASK, [d * d], "On isole la racine : " + M("\\sqrt{" + v + "} = " + d) + ", puis " + M(v + " = " + d * d) + ".",
{ ctx: "isoler", guide: [GS("Isole la racine : " + M("\\sqrt{" + v + "} = \\ ?"), d, M((a + d) + " - " + a + " = " + d) + "."), GSet("Solution ?", [d * d], M(v + " = " + d * d) + ".")],
traps: [TS([(a + d) ** 2 - a * a], "Isole d'abord la racine, puis élève au carré : " + M("(\\sqrt{" + v + "} + " + a + ")^2 \\ne " + v + " + " + a * a) + "."), TS([d], "C'est " + M("\\sqrt{" + v + "}") + " qui vaut " + d + " : " + M(v + " = " + d + "^2") + ".")] }); },
],
2: [
() => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(-3, 4); r = R.int(Math.max(1 - b, -2), 7); p = 1 - 2 * b - r; a = b * b - r * p; if (p + b < 0 && r !== p && p + a >= 0) break; a = null; }
if (a === null) return IRR[2][1]();
return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} = " + L(1, b)) + "." + ASK, [r], "Au carré : " + M(L(1, a) + " = (" + L(1, b) + ")^2") + ", soit " + M(T2(1, 2 * b - 1, b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + ". Vérification : pour " + M("x = " + p) + ", " + M(L(1, b) + " = " + (p + b) + " < 0") + " : solution parasite. " + SS([r]) + ".",
{ ctx: "parasite", guide: [GS("Élève au carré et ramène à 0 : " + M(T2(1, 2 * b - 1, 0) + " + c = 0") + ". " + M("c = \\ ?"), b * b - a, M(b * b + " - " + P(a) + " = " + (b * b - a)) + "."), GS("Solutions de cette équation : la plus petite ?", p, M("x = " + p) + " ou " + M("x = " + r) + "."), GSet("Vérifie dans l'équation de départ. Solutions ?", [r], "Pour " + M("x = " + p) + ", le membre de droite vaut " + M(p + b) + " < 0 : refusé. " + SS([r]) + ".")],
traps: [TS([r, p], "Vérifie " + M("x = " + p) + " : " + M("\\sqrt{" + (p + a) + "} = " + Math.sqrt(p + a)) + ", mais " + M(L(1, b) + " = " + (p + b)) + ". Le carré a créé une solution parasite.")] }); },
() => { let a, b, c, d, s; for (let t = 0; t < 60; t++) { a = R.int(2, 6); c = R.int(1, 5); b = nz(-9, 9); s = nz(-6, 8); d = (a - c) * s + b; if (a !== c && a * s + b >= 0) break; s = null; }
if (s === null) return IRR[2][0]();
return Qs("Résous : " + M("\\sqrt{" + L(a, b) + "} = \\sqrt{" + L(c, d) + "}") + "." + ASK, [s], "Au carré : " + M(L(a, b) + " = " + L(c, d)) + ", donc " + M("x = " + s) + ". Vérification : les deux radicandes valent " + M(a * s + b) + " (positif).",
{ ctx: "deux-racines", guide: [GS("Au carré : " + M(L(a, b) + " = " + L(c, d)) + ". " + M("x = \\ ?"), s, M(L(a - c, 0) + " = " + (d - b)) + ", " + M("x = " + s) + "."), GSet("Les radicandes sont-ils positifs pour cette valeur ? Solutions ?", [s], "Oui (" + M(a * s + b) + ") : " + SS([s]) + ".")],
traps: [TN("Pour " + M("x = " + s) + ", les radicandes valent " + M(a * s + b) + " : la solution convient.")] }); },
() => { const b = R.int(1, 5), x0 = R.int(-b + 1, 8), a = 2 * b * x0 + b * b; if (a <= 0) return IRR[2][2]();
return Qs("Résous : " + M("\\sqrt{x^2 + " + a + "} = x + " + b) + "." + ASK, [x0], "Au carré : " + M("x^2 + " + a + " = x^2 + " + 2 * b + "x + " + b * b) + ", donc " + M(2 * b + "x = " + (a - b * b)) + " et " + M("x = " + x0) + ". Vérification : " + M("x + " + b + " = " + (x0 + b) + " \\ge 0") + ".",
{ ctx: "carres-elimines", guide: [GS("Au carré, les " + M("x^2") + " s'éliminent : " + M(2 * b + "x = \\ ?"), a - b * b, M(a + " - " + b * b + " = " + (a - b * b)) + "."), GSet("Solution (vérifiée) ?", [x0], M("x = " + x0) + ".")],
traps: [TS([(a - b * b) / b], M("(x + " + b + ")^2 = x^2 + " + 2 * b + "x + " + b * b) + " : le double produit vaut " + M(2 * b + "x") + "."), TS([a / (2 * b)], "N'oublie pas le " + M(b * b) + " de " + M("(x + " + b + ")^2 = x^2 + " + 2 * b + "x + " + b * b) + ".")] }); },
],
3: [
() => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(1, 6); r = R.int(b + 1, b + 8); p = 2 * b + 1 - r; a = r * p - b * b; a = -a; if (p - b < 0 && p + a >= 0 && r !== p) break; a = null; }

if (a === null) return IRR[2][0]();
return Qs("Résous : " + M("\\sqrt{" + L(1, a) + "} + " + b + " = x") + "." + ASK, [r], "On isole la racine : " + M("\\sqrt{" + L(1, a) + "} = x - " + b) + ". Au carré : " + M(T2(1, -(2 * b + 1), b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + " ; pour " + M("x = " + p) + ", " + M("x - " + b + " = " + (p - b) + " < 0") + " : parasite. " + SS([r]) + ".",
{ ctx: "isoler-parasite", guide: [GS("Isole la racine : " + M("\\sqrt{" + L(1, a) + "} = x - \\ ?"), b, M("x - " + b) + "."), GS("Au carré et ramené à 0, l'équation a deux solutions : la plus petite ?", p, M("x = " + p) + " ou " + M("x = " + r) + "."), GSet("Vérifie. Solutions ?", [r], SS([r]) + " : " + M(p) + " est parasite.")],
traps: [TS([r, p], "Vérifie " + M("x = " + p) + " dans l'équation de départ : " + M("\\sqrt{" + (p + a) + "} + " + b + " = " + (Math.sqrt(p + a) + b) + " \\ne " + p) + ".")] }); },
() => { const a = pk([3, 5, 7, 9, 11, 13]), h = (a - 1) / 2;
return Qs("Résous : " + M("\\sqrt{x + " + a + "} = \\sqrt{x} + 1") + "." + ASK, [h * h], "Au carré : " + M("x + " + a + " = x + 2\\sqrt{x} + 1") + ", donc " + M("2\\sqrt{x} = " + (a - 1)) + ", " + M("\\sqrt{x} = " + h) + " et " + M("x = " + h * h) + ". Vérification : " + M("\\sqrt{" + (h * h + a) + "} = " + (h + 1)) + ".",
{ ctx: "deux-carres", guide: [GS("Au carré : " + M("x + " + a + " = x + 2\\sqrt{x} + 1") + ". Que vaut " + M("2\\sqrt{x}") + " ?", a - 1, M(a + " - 1 = " + (a - 1)) + "."), GS(M("\\sqrt{x} = \\ ?"), h, M(h) + "."), GSet("Solution ?", [h * h], M("x = " + h * h) + ".")],
traps: [TN(M("(\\sqrt{x} + 1)^2 = x + 2\\sqrt{x} + 1") + ", pas " + M("x + 1") + " : il y a le double produit."), TS([h], "C'est " + M("\\sqrt{x}") + " : élève au carré.")] }); },
() => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(1, 5); r = R.int(b + 3, b + 9); p = 2 * b + 2 - r; a = b * b - r * p; if (p - b < 0 && 2 * p + a >= 0 && r !== p) break; a = null; }
if (a === null) return IRR[3][1]();
return Qs("Résous : " + M("\\sqrt{" + L(2, a) + "} = x - " + b) + "." + ASK, [r], "Au carré : " + M(L(2, a) + " = (x - " + b + ")^2") + ", soit " + M(T2(1, -(2 * b + 2), b * b - a) + " = 0") + " : " + M("x = " + r) + " ou " + M("x = " + p) + " ; " + M(p) + " est parasite (" + M("x - " + b + " < 0") + ").",
{ ctx: "coeff-parasite", guide: [GS("Au carré et ramené à 0 : " + M("x^2 - " + (2 * b + 2) + "x + c = 0") + ". " + M("c = \\ ?"), b * b - a, M(b * b + " - " + P(a) + " = " + (b * b - a)) + "."), GSet("Résous et vérifie. Solutions ?", [r], SS([r]) + ".")],
traps: [TS([r, p], "Vérifie " + M("x = " + p) + " : " + M("x - " + b + " = " + (p - b)) + " est négatif, alors qu'une racine ne l'est jamais.")] }); },
() => { let b, r, p, a; for (let t = 0; t < 80; t++) { b = R.int(-2, 3); r = R.int(Math.max(1 - b, 0), 6); p = 1 - 2 * b - r; a = b * b - r * p; if (p + b < 0 && r !== p && p + a >= 0) break; a = null; }
if (a === null) return IRR[3][1]();
const w = pk(WHO);
return Qs(w + " résout " + M("\\sqrt{" + L(1, a) + "} = " + L(1, b)) + " et donne " + M("S = \\{" + [p, r].sort((u, v) => u - v).join(" \\,;\\, ") + "\\}") + ". A-t-" + (["Léa", "Inès", "Mia", "Lina"].includes(w) ? "elle" : "il") + " raison ? Corrige si besoin." + ASK, [r], "Il faut vérifier : pour " + M("x = " + p) + ", " + M("\\sqrt{" + (p + a) + "} = " + Math.sqrt(p + a)) + " mais " + M(L(1, b) + " = " + (p + b)) + ". Seule " + M("x = " + r) + " convient : " + SS([r]) + ".",
{ ctx: "erreur", guide: [GS("Vérifie " + M("x = " + p) + " : combien vaut le membre de droite ?", p + b, M(p + b) + ", négatif : impossible pour une racine."), GSet("Solutions ?", [r], SS([r]) + ".")],
traps: [TS([p, r], "C'est la réponse de " + w + " : il manque la vérification ; " + M(p) + " est une solution parasite.")] }); },
],
};


const Pb = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });
const PROBS = {
eq1: [() => { const h1 = pk([24, 30, 36]), a = pk([3, 4, 6]), b = pk([1, 1.5, 2]), t = pk([4, 5, 6]), h2 = h1 - (a - b) * t; if (h2 <= 0 || h2 >= h1 || h1 - a * t < 3) return PROBS.eq1[0]();
return Pb("Deux bougies sont allumées en même temps. La bougie A mesure " + h1 + " cm et raccourcit de " + a + " cm par heure ; la bougie B mesure " + M(dec(h2)) + " cm et raccourcit de " + M(dec(b)) + " cm par heure.", [["a) Hauteur de A après 2 h (cm)", h1 - 2 * a], ["b) Au bout de combien d'heures ont-elles la même hauteur ?", t], ["c) Quelle est alors cette hauteur (cm) ?", h1 - a * t]],
["Hauteur de A : " + h1 + " − " + a + "t ; de B : " + decTxt(h2) + " − " + (b === 1 ? "" : decTxt(b)) + "t.", "Résous " + h1 + " − " + a + "t = " + decTxt(h2) + " − " + (b === 1 ? "" : decTxt(b)) + "t."], "a) " + M(h1 + " - " + 2 * a + " = " + (h1 - 2 * a)) + " cm. b) " + M(h1 + " - " + a + "t = " + dec(h2) + " - " + (b === 1 ? "" : dec(b)) + "t") + " donne " + M(dec(a - b) + "t = " + dec(h1 - h2)) + ", " + M("t = " + t) + " h. c) " + M(h1 + " - " + a * t + " = " + (h1 - a * t)) + " cm."); }],

eqfrac: [() => { const [cx, txt, u, L] = pk([["robinets", "Un robinet remplit une cuve en # h ; un autre la remplit en # h. On les ouvre ensemble.", "h", [[3, 6], [4, 12], [2, 3], [6, 3], [10, 15], [4, 6], [2, 6], [5, 20]]],
["imprimantes", "Une imprimante imprime un lot de brochures en # min ; une autre, plus lente, en # min. On partage le travail entre les deux, qui impriment en même temps.", "min", [[20, 30], [30, 60], [12, 24], [15, 30], [40, 60], [10, 15]]],
["peintres", "Lina peint une clôture seule en # h ; Noé la peindrait seul en # h. Ils peignent ensemble.", "h", [[3, 6], [4, 12], [6, 12], [2, 3], [10, 15], [5, 20]]]]), [a, b] = pk(L), t = (a * b) / (a + b);
let k = 0; const q = txt.replace(/#/g, () => [a, b][k++]), w = cx === "imprimantes" ? ["en 1 min par la première", "en 1 min par les deux", "Durée pour imprimer le lot ensemble (min)"] : cx === "peintres" ? ["en 1 h par Lina", "en 1 h par les deux", "Durée pour peindre la clôture ensemble (h)"] : ["en 1 h par le premier", "en 1 h par les deux ensemble", "Durée pour remplir la cuve ensemble (h)"];
return Object.assign(Pb(q, [["a) Fraction du travail faite " + w[0], 1 / a], ["b) Fraction faite " + w[1], 1 / a + 1 / b], ["c) " + w[2], t]],
["En 1 " + u + ", le premier fait 1/" + a + " du travail.", "Résous t/" + a + " + t/" + b + " = 1."], "a) " + M("\\frac{1}{" + a + "}") + ". b) " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = " + frac(a + b, a * b)) + ". c) " + M("\\frac{t}{" + a + "} + \\frac{t}{" + b + "} = 1 \\iff t = " + tn(t)) + " " + u + "."), { ctx: cx }); }],
eqspec: [() => { const a = R.int(2, 9), m = pk([2, 3]);
return Pb("Programme : « Choisis un nombre. Ajoute " + a + ". Multiplie par " + m + ". Retire " + m + " fois le nombre de départ. »", [["a) Résultat pour 5", m * a], ["b) Résultat pour −3", m * a], ["c) Combien de nombres donnent " + (m * a + 1) + " ?", 0]],
["Écris le programme avec n : " + m + "(n + " + a + ") − " + m + "n.", "c) Résous " + m + "(n + " + a + ") − " + m + "n = " + (m * a + 1) + "."], "a) et b) " + M(m * a) + " : " + M(m + "(n + " + a + ") - " + m + "n = " + m * a) + " pour tout " + M("n") + ". c) " + M(m * a + " = " + (m * a + 1)) + " est faux : aucun nombre, donc 0."); }],
formule: [() => { const C1 = pk([20, 25, 30, 35, 40]), F2 = pk([212, 50, 68, 86, 104]);
return Pb("La température en degrés Fahrenheit vaut " + M("F = \\frac{9C}{5} + 32") + ", avec " + M("C") + " en degrés Celsius.", [["a) F pour C = " + C1, (9 * C1) / 5 + 32], ["b) C pour F = " + F2, ((F2 - 32) * 5) / 9], ["c) Température où C et F sont égaux", -40]],
["b) Isole C : C = 5(F − 32)/9.", "c) Résous x = 9x/5 + 32."], "a) " + M("\\frac{9 \\cdot " + C1 + "}{5} + 32 = " + ((9 * C1) / 5 + 32)) + ". b) " + M("C = \\frac{5(" + F2 + " - 32)}{9} = " + tn(((F2 - 32) * 5) / 9)) + ". c) " + M("x = \\frac{9x}{5} + 32 \\iff -\\frac{4x}{5} = 32 \\iff x = -40") + "."); }],
probeq: [() => { const a = pk([8, 9, 10, 12]), b = pk([4, 5, 6].filter((v) => v < a)), x = R.int(10, 25), A = (a - b) * x;
return Pb("Un musée propose l'entrée à " + a + " CHF, ou un abonnement de " + A + " CHF qui fait payer l'entrée " + b + " CHF.", [["a) Prix de 10 entrées sans abonnement (CHF)", 10 * a], ["b) Nombre d'entrées pour lequel les deux formules coûtent autant", x], ["c) Prix payé alors (CHF)", a * x]],
["Sans abonnement : " + a + "x ; avec : " + A + " + " + b + "x.", "Résous " + a + "x = " + A + " + " + b + "x."], "a) " + 10 * a + " CHF. b) " + M((a - b) + "x = " + A) + ", " + M("x = " + x) + ". c) " + M(a + " \\cdot " + x + " = " + a * x) + " CHF : au-delà, l'abonnement est plus avantageux."); }],
eq2fact: [() => { const T = pk([3, 4, 5]), h0 = 5 * T * T, t2 = T - 1;
return Pb("On lâche une bille du haut d'une tour de " + h0 + " m. Sa hauteur est " + M("h = " + h0 + " - 5t^2") + " (m, " + M("t") + " en s).", [["a) Hauteur après 1 s (m)", h0 - 5], ["b) Instant où elle touche le sol (s)", T], ["c) Instant où elle est à " + (h0 - 5 * t2 * t2) + " m (s)", t2]],
["b) Résous " + h0 + " − 5t² = 0 (t positif).", "c) Résous " + h0 + " − 5t² = " + (h0 - 5 * t2 * t2) + "."], "a) " + (h0 - 5) + " m. b) " + M("t^2 = " + T * T) + ", " + M("t = " + T) + " s (" + M("t = -" + T) + " refusé). c) " + M("5t^2 = " + 5 * t2 * t2) + ", " + M("t = " + t2) + " s."); }],
eq2: [() => { let a, b, c; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); } while (new Set([a, -b, c]).size < 3);
return Pb("On considère l'équation " + M("(" + xm(a) + ")(" + L(1, b) + ")(" + xm(c) + ") = 0") + ".", [["a) Nombre de solutions", 3], ["b) Plus grande solution", Math.max(a, -b, c)], ["c) Somme des solutions", a - b + c]],
["Un produit est nul si l'un de ses facteurs est nul.", "Les solutions : " + a + ", " + -b + " et " + c + "."], "a) 3 : chaque facteur donne une solution. b) " + Math.max(a, -b, c) + ". c) " + M(a + " + " + P(-b) + " + " + P(c) + " = " + (a - b + c)) + "."); }],
eq2disc: [() => { let p, q; do { p = nz(-7, 7); q = nz(-7, 7); } while (p === q || p === -q); const b = -(p + q), c = p * q;
return Pb("On considère " + M(T2(1, b, c) + " = 0") + ".", [["a) Discriminant Δ", b * b - 4 * c], ["b) Plus petite solution", Math.min(p, q)], ["c) Valeur de k pour que x² " + (b < 0 ? "− " + -b : "+ " + b) + "x + k = 0 ait une seule solution", (b * b) / 4]],
["Δ = b² − 4ac.", "c) Une seule solution quand Δ = 0."], "a) " + M("\\Delta = " + (b * b - 4 * c)) + ". b) " + M(Math.min(p, q)) + ". c) " + M(b * b + " - 4k = 0 \\iff k = " + tn((b * b) / 4)) + "."); }],
probeq2: [() => { const w = pk([12, 15, 20]), h = pk([8, 10]), x = pk([2, 3, 4]), A = (w + 2 * x) * (h + 2 * x);
return Pb("Une photo de " + w + " cm sur " + h + " cm est entourée d'un cadre de largeur " + M("x") + ". L'ensemble mesure " + A + " cm².", [["a) Aire de la photo (cm²)", w * h], ["b) Largeur du cadre (cm)", x], ["c) Aire du cadre seul (cm²)", A - w * h]],
["(" + w + " + 2x)(" + h + " + 2x) = " + A + ".", "Garde la solution positive."], "a) " + w * h + " cm². b) " + M("4x^2 + " + 2 * (w + h) + "x - " + (A - w * h) + " = 0") + ", " + M("x = " + x) + " cm. c) " + (A - w * h) + " cm²."); }],
eq3: [() => { let p, q; do { p = R.int(1, 7); q = R.int(1, 7); } while (p === q);
return Pb("On considère " + M(poly([1, -(p + q), p * q, 0]) + " = 0") + ".", [["a) Nombre de solutions", 3], ["b) Plus grande solution", Math.max(p, q)], ["c) Somme des solutions", p + q]],
["Mets x en évidence, puis factorise le trinôme.", "x(x − " + p + ")(x − " + q + ") = 0."], "a) 3 : " + SS([0, p, q]) + ". b) " + Math.max(p, q) + ". c) " + (p + q) + "."); }],
bicarre: [
() => { const p = R.int(1, 4), neg = R.rand() < 0.4, q = neg ? R.int(1, 9) : p + R.int(1, 3), X1 = neg ? -q : p * p, X2 = neg ? p * p : q * q, n = neg ? 2 : 4;
return Object.assign(Pb("On considère " + M(poly([1, 0, -(X1 + X2), 0, X1 * X2]) + " = 0") + " et l'on pose " + M("X = x^2") + ".", [["a) Plus petite valeur de X", X1], ["b) Plus grande valeur de X", X2], ["c) Nombre de solutions x", n]],
["X² " + (X1 + X2 < 0 ? "+ " + -(X1 + X2) : "− " + (X1 + X2)) + "X " + (X1 * X2 < 0 ? "− " + -(X1 * X2) : "+ " + X1 * X2) + " = 0 : cherche deux nombres de somme " + (X1 + X2) + " et de produit " + X1 * X2 + ".", "Chaque X positif donne deux valeurs de x ; un X négatif n'en donne aucune (x² ≥ 0)."],
"a) " + X1 + ". b) " + X2 + ". c) " + n + " : " + (neg ? M("x^2 = " + X1) + " est impossible, il reste " + SS([-p, p]) : SS([-q, -p, p, q])) + "."), { ctx: neg ? "bicarre-2" : "bicarre-4" }); },
() => { const [p, q, d] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]), A = p * q;
return Object.assign(Pb("Un rectangle a une aire de " + M(A) + " cm² et une diagonale de " + M(d) + " cm. On note " + M("x") + " sa largeur : sa longueur vaut " + M("\\frac{" + A + "}{x}") + ", et Pythagore donne " + M("x^4 - " + d * d + "x^2 + " + A * A + " = 0") + ".", [["a) Plus petite valeur de X = x²", p * p], ["b) Largeur du rectangle (cm)", p], ["c) Longueur du rectangle (cm)", q]],
["Pose X = x² : X² − " + d * d + "X + " + A * A + " = 0.", "Les deux valeurs positives de x sont la largeur et la longueur."],
M("X^2 - " + d * d + "X + " + A * A + " = 0") + " donne " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ". a) " + p * p + ". b) " + M("x = \\sqrt{" + p * p + "} = " + p) + " cm. c) " + M("\\frac{" + A + "}{" + p + "} = " + q) + " cm."), { ctx: "rectangle" }); },
() => { let p, q; do { p = R.int(2, 8); q = R.int(3, 9); } while (p >= q);
return Object.assign(Pb("Le produit de deux nombres positifs vaut " + M(p * q) + " et la somme de leurs carrés vaut " + M(p * p + q * q) + ". En notant " + M("x") + " l'un d'eux, on obtient " + M("x^4 - " + (p * p + q * q) + "x^2 + " + p * p * q * q + " = 0") + ".", [["a) Plus grande valeur de X = x²", q * q], ["b) Le plus grand des deux nombres", q], ["c) Le plus petit des deux nombres", p]],
["L'autre nombre vaut " + p * q + "/x : x² + (" + p * q + "/x)² = " + (p * p + q * q) + ".", "Pose X = x², résous, puis garde les racines positives."],
M("X^2 - " + (p * p + q * q) + "X + " + p * p * q * q + " = 0") + " : " + M("X = " + p * p) + " ou " + M("X = " + q * q) + ". a) " + q * q + ". b) " + q + ". c) " + p + " (vérification : " + M(p + " \\cdot " + q + " = " + p * q) + ")."), { ctx: "nombres" }); },
],
eqirr: [() => { const d1 = pk([18, 32, 50, 72]), v2 = pk([40, 60, 100]);
return Pb("D'après la longueur " + M("d") + " (en m) de ses traces de freinage, la vitesse d'une voiture est environ " + M("v = \\sqrt{200d}") + " (en km/h).", [["a) v pour d = " + d1 + " m", Math.sqrt(200 * d1)], ["b) d pour v = " + v2 + " km/h (m)", (v2 * v2) / 200], ["c) Si d est multipliée par 4, v est multipliée par…", 2]],
["b) Résous √(200d) = " + v2 + " : élève au carré.", "c) √(200 · 4d) = 2√(200d)."], "a) " + M("\\sqrt{" + 200 * d1 + "} = " + Math.sqrt(200 * d1)) + " km/h. b) " + M("200d = " + v2 * v2 + " \\iff d = " + tn((v2 * v2) / 200)) + " m. c) 2, car " + M("\\sqrt{4} = 2") + "."); }],
};


const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
EPN[2].push(() => { const a = pk([1, 1, 2, 3]), r = pk([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), w = camarade(), ax = (a === 1 ? "" : a) + "x";
return Qs(w + " résout " + M(ax + "^2 = " + a * r + "x") + " : « je divise les deux membres par " + M("x") + " : " + M(ax + " = " + a * r) + ", donc " + M("x = " + r) + " ». Trouve l'erreur, puis donne toutes les solutions." + ASK, [0, r],
"Erreur : on ne peut pas diviser par " + M("x") + " sans savoir s'il est nul, et justement " + M("x = 0") + " est solution. On ramène tout à gauche et on factorise : " + M(ax + "^2 " + sgn(-a * r) + "x = 0 \\iff x(" + ax + sgn(-a * r) + ") = 0") + ", donc " + SS([0, r]) + ".",
{ ctx: "erreur", guide: [GS("Tout à gauche et factorisé : " + M("x(" + ax + sgn(-a * r) + ") = 0") + ". Premier facteur nul : " + M("x") + " = ?", 0, M("x = 0") + "."), GSet("Toutes les solutions ?", [0, r], SS([0, r]) + ".")],
traps: [TS([r], "C'est la réponse de " + w + " : en divisant par " + M("x") + ", on a perdu la solution " + M("x = 0") + ".")] }); });
FORMULE[2].push(() => { const w = camarade(), c = pk([
["v = \\frac{d}{t}", "t", "d/v", "\\frac{d}{v}", "v*d", "v \\cdot d", [["Multiplie les deux membres par " + M("t") + " : " + M("v \\cdot t") + " = ?", "d", "d"], ["Divise par " + M("v") + " : " + M("t") + " = ?", "d/v", "\\frac{d}{v}"]], "vitesse"],
["A = \\frac{b \\cdot h}{2}", "h", "2*a/b", "\\frac{2A}{b}", "a/(2*b)", "\\frac{A}{2b}", [["Multiplie les deux membres par 2 : " + M("2A") + " = ?", "b*h", "b \\cdot h"], ["Divise par " + M("b") + " : " + M("h") + " = ?", "2*a/b", "\\frac{2A}{b}"]], "triangle"],
["I = \\frac{U}{R}", "R", "u/i", "\\frac{U}{I}", "u*i", "U \\cdot I", [["Multiplie les deux membres par " + M("R") + " : " + M("I \\cdot R") + " = ?", "u", "U"], ["Divise par " + M("I") + " : " + M("R") + " = ?", "u/i", "\\frac{U}{I}"]], "ohm"]]);
return Qx("Dans la formule " + M(c[0]) + ", " + w + " isole " + M(c[1]) + " : « " + M(c[1] + " = " + c[5]) + " ». Trouve l'erreur, puis exprime correctement " + M(c[1]) + " (écris par exemple « " + c[1] + " = … » ou seulement l'expression).", c[2],
"Erreur : " + M(c[1]) + " est au dénominateur ; on ne peut pas simplement « faire passer » les lettres. On multiplie d'abord par le dénominateur, puis on divise : " + M(c[1] + " = " + c[3]) + ". Contrôle : en remplaçant dans " + M(c[0]) + ", on retrouve une égalité vraie.",
{ ctx: "erreur", guide: c[6].map(([ask, e, t]) => GX(ask, e, M(t) + ".")), traps: [TX(c[4], "C'est la formule de " + w + " : vérifie avec des nombres, elle ne redonne pas " + M(c[0]) + ".")] }); });



{
const CXQ = (cx, q) => Object.assign(q, { ctx: cx }), W0 = (id, cx) => { const f = PROBS[id][0]; PROBS[id][0] = () => CXQ(cx, f()); };
W0("eq1", "bougies"); W0("probeq", "musee"); W0("probeq2", "cadre");
PROBS.eq1.push(
() => { let hA, a, b, t, hB; do { hA = pk([600, 750, 900]); a = pk([30, 40, 50]); b = pk([10, 15, 20]); t = R.int(5, 12); hB = hA - (a - b) * t; } while (hB <= 100 || hA - a * t < 60);
return CXQ("citernes", Pb("Deux citernes se vident en même temps. La citerne A contient " + M(hA) + " L et perd " + a + " L par minute ; la citerne B contient " + M(hB) + " L et perd " + b + " L par minute.",
[["a) Volume dans A après 3 minutes (L)", hA - 3 * a], ["b) Au bout de combien de minutes contiennent-elles le même volume ?", t], ["c) Quel est alors ce volume (L) ?", hA - a * t]],
["Volume de A : " + hA + " − " + a + "t ; de B : " + hB + " − " + b + "t.", "Résous " + hA + " − " + a + "t = " + hB + " − " + b + "t."],
"a) " + M(hA + " - 3 \\cdot " + a + " = " + (hA - 3 * a)) + " L. b) " + M(hA + " - " + a + "t = " + hB + " - " + b + "t") + " donne " + M((a - b) + "t = " + (hA - hB)) + ", " + M("t = " + t) + " min. c) " + M(hA + " - " + a * t + " = " + (hA - a * t)) + " L.")); },
() => { let A0, a, b, t, B0; do { a = pk([15, 20, 25]); b = pk([5, 8, 10]); t = R.int(6, 15); A0 = 10 * R.int(2, 12); B0 = A0 + (a - b) * t; } while (B0 > 400);
const nm = pk([["Lina", "Tom"], ["Mia", "Noé"], ["Zoé", "Sam"]]);
return CXQ("economies", Pb(nm[0] + " a " + A0 + " CHF dans sa tirelire et y ajoute " + a + " CHF chaque semaine. " + nm[1] + " a " + B0 + " CHF et y ajoute " + b + " CHF chaque semaine.",
[["a) Somme de " + nm[0] + " après 4 semaines (CHF)", A0 + 4 * a], ["b) Au bout de combien de semaines ont-ils la même somme ?", t], ["c) Quelle est alors cette somme (CHF) ?", A0 + a * t]],
["Somme de " + nm[0] + " : " + A0 + " + " + a + "t ; de " + nm[1] + " : " + B0 + " + " + b + "t.", "Résous " + A0 + " + " + a + "t = " + B0 + " + " + b + "t."],
"a) " + M(A0 + " + 4 \\cdot " + a + " = " + (A0 + 4 * a)) + " CHF. b) " + M(A0 + " + " + a + "t = " + B0 + " + " + b + "t") + " donne " + M((a - b) + "t = " + (B0 - A0)) + ", " + M("t = " + t) + " semaines. c) " + M(A0 + " + " + a * t + " = " + (A0 + a * t)) + " CHF.")); });
PROBS.probeq.push(
() => { let p1, p2, F1, x, F2; do { p1 = pk([0.45, 0.5, 0.6]); p2 = pk([0.25, 0.3]); F1 = pk([40, 50, 60]); x = pk([150, 200, 250, 300]); F2 = +(F1 + (p1 - p2) * x).toFixed(6); } while (!Number.isInteger(F2));
return CXQ("voiture", Pb("Pour louer une voiture une journée, l'agence A demande " + F1 + " CHF plus " + M(dec(p1)) + " CHF par km ; l'agence B demande " + F2 + " CHF plus " + M(dec(p2)) + " CHF par km.",
[["a) Prix chez A pour 100 km (CHF)", +(F1 + 100 * p1).toFixed(6)], ["b) Nombre de km pour lequel les deux agences coûtent autant", x], ["c) Prix payé alors (CHF)", +(F1 + p1 * x).toFixed(6)]],
["Chez A : " + F1 + " + " + decTxt(p1) + "x ; chez B : " + F2 + " + " + decTxt(p2) + "x.", "Résous " + F1 + " + " + decTxt(p1) + "x = " + F2 + " + " + decTxt(p2) + "x."],
"a) " + M(F1 + " + 100 \\cdot " + dec(p1) + " = " + dec(+(F1 + 100 * p1).toFixed(6))) + " CHF. b) " + M(dec(+(p1 - p2).toFixed(6)) + "x = " + (F2 - F1)) + ", " + M("x = " + x) + " km. c) " + M(F1 + " + " + dec(p1) + " \\cdot " + x + " = " + dec(+(F1 + p1 * x).toFixed(6))) + " CHF : au-delà, l'agence B est plus avantageuse.")); },
() => { let f1, a, f2, b, x; do { a = pk([1.2, 1.3, 1.5]); b = pk([0.6, 0.7, 0.8]); f1 = pk([30, 40, 50]); x = pk([100, 150, 200, 250]); f2 = +(f1 + (a - b) * x).toFixed(6); } while (!Number.isInteger(f2));
return CXQ("imprimerie", Pb("Pour imprimer des affiches, l'imprimerie A facture " + f1 + " CHF de frais fixes plus " + M(dec(a)) + " CHF par affiche ; l'imprimerie B facture " + f2 + " CHF de frais fixes plus " + M(dec(b)) + " CHF par affiche.",
[["a) Prix chez A pour 50 affiches (CHF)", +(f1 + 50 * a).toFixed(6)], ["b) Nombre d'affiches pour lequel les deux imprimeries coûtent autant", x], ["c) Prix payé alors (CHF)", +(f1 + a * x).toFixed(6)]],
["Chez A : " + f1 + " + " + decTxt(a) + "x ; chez B : " + f2 + " + " + decTxt(b) + "x.", "Résous " + f1 + " + " + decTxt(a) + "x = " + f2 + " + " + decTxt(b) + "x."],
"a) " + M(f1 + " + 50 \\cdot " + dec(a) + " = " + dec(+(f1 + 50 * a).toFixed(6))) + " CHF. b) " + M(dec(+(a - b).toFixed(6)) + "x = " + (f2 - f1)) + ", " + M("x = " + x) + ". c) " + M(f1 + " + " + dec(a) + " \\cdot " + x + " = " + dec(+(f1 + a * x).toFixed(6))) + " CHF.")); });
PROBS.probeq2.push(
() => { const n = R.int(8, 25);
return CXQ("consecutifs", Pb("Le produit de deux nombres entiers positifs consécutifs vaut " + M(n * (n + 1)) + ". On note " + M("x") + " le plus petit : " + M("x(x + 1) = " + n * (n + 1)) + ".",
[["a) Le plus petit des deux nombres", n], ["b) Le plus grand des deux nombres", n + 1], ["c) Somme de leurs carrés", n * n + (n + 1) * (n + 1)]],
["x² + x − " + n * (n + 1) + " = 0 : cherche deux nombres de produit −" + n * (n + 1) + " et de somme 1.", "Garde la solution positive."],
M("x^2 + x - " + n * (n + 1) + " = (x - " + n + ")(x + " + (n + 1) + ") = 0") + " : " + M("x = " + n) + " (l'autre solution est négative). a) " + n + ". b) " + (n + 1) + ". c) " + M(n + "^2 + " + (n + 1) + "^2 = " + (n * n + (n + 1) * (n + 1))) + ".")); },
() => { const c = R.int(6, 20), x = R.int(2, 6), D = x * (2 * c + x);
return CXQ("carre", Pb("On agrandit un carré de " + c + " cm de côté en allongeant chaque côté de " + M("x") + " cm. Son aire augmente alors de " + D + " cm².",
[["a) Aire du carré de départ (cm²)", c * c], ["b) Allongement x (cm)", x], ["c) Périmètre du nouveau carré (cm)", 4 * (c + x)]],
["(" + c + " + x)² − " + c * c + " = " + D + ".", "Développe : x² + " + 2 * c + "x − " + D + " = 0, puis garde la solution positive."],
"a) " + c * c + " cm². b) " + M("x^2 + " + 2 * c + "x - " + D + " = (x - " + x + ")(x + " + (2 * c + x) + ") = 0") + ", " + M("x = " + x) + " cm. c) " + M("4 \\cdot " + (c + x) + " = " + 4 * (c + x)) + " cm.")); });
}


const ALL = { eq1: EQ1, eqfrac: EQF, eqspec: SPE, formule: FORMULE, probeq: PRQ, eq2fact: E2F, eq2: EPN, eq2disc: DIS, probeq2: PRQ2, eq3: EQ3, bicarre: BIC, eqirr: IRR };

globalThis.EQ1C = { Qv, Qs, Qx, GX, GSet, TV, TS, TN, TA, TX, L, P, sgn, tn, SS, ASKS, camarade, F: { eq1: EQ1, eqfrac: EQF, formule: FORMULE, probeq: PRQ } };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pk(lv[Math.min(Math.max(d, 1), 3)])();
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
eq1: "Même opération des deux côtés : les x d'un côté, les nombres de l'autre, puis on divise par le coefficient (avec son signe).",
eqfrac: "Multiplie chaque terme des deux membres par le dénominateur commun ; un « − » devant une fraction porte sur tout son numérateur.",
eqspec: "Si les x disparaissent : égalité fausse → aucune solution ; égalité vraie → tous les nombres. x = 0 est une vraie solution.",
formule: "La lettre cherchée est l'inconnue : on défait les opérations de l'extérieur vers l'intérieur, les mêmes des deux côtés.",
probeq: "Choisis l'inconnue, traduis l'énoncé en équation, résous, puis vérifie la réponse dans l'énoncé.",
eq2fact: "Ramène à « … = 0 », factorise, puis annule chaque facteur. Ne divise jamais par x.",
eq2: "Un produit est nul si (et seulement si) l'un de ses facteurs est nul — mais seulement avec 0 de l'autre côté.",
eq2disc: "Δ = b² − 4ac ; Δ > 0 : x = (−b ± √Δ) / 2a ; Δ = 0 : x = −b / 2a ; Δ < 0 : aucune solution.",
probeq2: "Pose l'inconnue, écris l'équation, ramène à ax² + bx + c = 0, résous et garde les solutions qui ont un sens.",
eq3: "Mets x (ou x²) en évidence, factorise ce qui reste, puis annule chaque facteur.",
bicarre: "Pose X = x², résous en X, puis reviens à x : x² = X donne ±√X si X ≥ 0, rien si X < 0.",
eqirr: "Isole la racine, élève au carré, résous, puis vérifie chaque solution dans l'équation de départ.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
eq1: ["Résoudre une équation du 1er degré", "Résoudre avec parenthèses, décimaux, développements", "Résoudre avec des lettres ou un paramètre"],
eqfrac: ["Résoudre avec une fraction simple", "Résoudre avec deux fractions, produit en croix", "Résoudre avec plusieurs numérateurs"],
eqspec: ["Reconnaître aucune solution, tous les nombres, x = 0", "Cas particuliers avec parenthèses", "Choisir un paramètre"],
formule: ["Transformer une formule simple", "Transformer une formule en deux étapes", "Transformer une formule avec carré ou inverse"],
probeq: ["Mettre en équation un problème simple", "Mettre en équation (pourcentages, fractions)", "Mettre en équation un problème en plusieurs étapes"],
eq2fact: ["Résoudre x² = a, x² = kx, un trinôme simple", "Résoudre par mise en évidence ou trinôme", "Résoudre en factorisant au maximum"],
eq2: ["Utiliser le produit nul", "Produit nul à trois facteurs", "Ramener à un produit nul"],
eq2disc: ["Calculer Δ et résoudre", "Résoudre avec a ≠ 1 ou Δ = 0", "Racines irrationnelles, paramètre, somme des solutions"] ,
probeq2: ["Problème du 2e degré simple", "Problème du 2e degré (géométrie, mouvement)", "Problème du 2e degré en plusieurs étapes"],
eq3: ["Résoudre par mise en évidence", "Mise en évidence et trinôme", "Groupements et racines"],
bicarre: ["Résoudre une bicarrée simple", "Bicarrée avec valeurs de X négatives", "Bicarrée avec racines ou substitution"],
eqirr: ["Résoudre √(…) = nombre", "Rejeter une solution parasite", "Isoler, élever au carré deux fois"],
});

globalThis.CO_X = globalThis.CO_X || { hors: {}, txt: {} };
(CO_X.txt[12] = CO_X.txt[12] || {}).eq2disc = Object.assign(CO_X.txt[12].eq2disc || {}, { label: "Équations du 2e degré (formule de Viète)" });
})();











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






(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const gcd2 = (a, b) => (b ? gcd2(b, a % b) : Math.abs(a));
const den = (v) => { for (let d = 1; d <= 120; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fS = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(6)); const n = Math.round(v * d); return n + "/" + d; };
const fT = (v) => { const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(+v.toFixed(4)).replace(".", "{,}"); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const pT = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const caT = (v) => (v === 0 ? "" : v === 1 ? "a + " : v === -1 ? "-a + " : pT(v) + "a + ");
const N = (v) => { let [i, f] = String(+(+v).toFixed(6)).split("."); if (i.replace("-", "").length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return i + (f ? "{,}" + f : ""); };
const term = (c, v, first) => (c === 0 ? "" : (first ? (c < 0 ? "-" : "") : c < 0 ? " - " : " + ") + (Math.abs(c) === 1 ? "" : fT(Math.abs(c))) + v);
const lhs = (cs, vs = ["x", "y", "z"]) => { let s = "", f = true; cs.forEach((c, i) => { if (c) { s += term(c, vs[i], f); f = false; } }); return s || "0"; };
const lin = (a, b) => (a === 0 ? fT(b) : term(a, "x", true) + (b ? (b < 0 ? " - " : " + ") + fT(Math.abs(b)) : ""));
const linP = (a, b) => (a === 0 ? fS(b) : (a === 1 ? "" : a === -1 ? "-" : fS(a) + "*") + "x" + (b ? (b < 0 ? "-" : "+") + fS(Math.abs(b)) : ""));
const sys = (...rows) => M("\\begin{cases} " + rows.join(" \\\\ ") + " \\end{cases}");
const pairS = (vals) => vals.map(fS).join(" ; ");
const pairT = (vals) => M("(" + vals.map(fT).join(" \\,;\\, ") + ")");
const same = (A, B) => A.length === B.length && A.every((v, i) => Math.abs(v - B[i]) < 1e-9);

const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { const c = tr.spec.kind === "pair" ? pairS(tr.spec.values) : tr.spec.kind === "ineq" ? "x " + tr.spec.op + " " + fS(tr.spec.value) : SolSet.show(tr.spec.ivs, false);

try { if (seen.has(c) || tr.spec.kind !== spec.kind || (tr.spec.kind === "pair" && !tr.spec.values.every(isFinite)) || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status !== "wrong") return false; } catch (e) { return false; }
seen.add(c); return true; }
return isFinite(tr.v) && Math.abs(tr.v - spec.value) > 1e-9; }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: pairS(vals) }, o));
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);
const QX = (q, expr, sol, o) => mk(q, { kind: "expr", expr }, sol, Object.assign({}, o, { traps: (o.traps || []).filter((tr) => { try { return !Expr.equivalent(Expr.parse(tr.e), Expr.parse(expr)); } catch (e) { return false; } }) }));
const QI = (q, op, value, sol, o) => mk(q, { kind: "ineq", op, value }, sol, Object.assign({ canon: "x " + op + " " + fS(value) }, o));
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GI = (ask, op, value, sol) => ({ ask, spec: { kind: "ineq", op, value }, sol });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GX = (ask, expr, sol) => ({ ask, spec: { kind: "expr", expr }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TI = (op, value, m) => ({ spec: { kind: "ineq", op, value }, m });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TX = (e, m) => ({ e, m });
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const r6 = (v) => +(+v).toFixed(6);
const PAIR = " Réponds « x ; y ».";
const who = () => pk(["Lina", "Noé", "Inès", "Yanis", "Mia", "Sam"]);


const SYS2 = {
1: [
() => { const x = nz(-6, 7), y = nz(-6, 7), a = nz(-4, 4), b = y - a * x, c = nz(-4, 5), e = nz(-3, 4), r = c * x + e * y;
if ((Math.abs(a) === 1 && b === 0) || c + e * a === 0 || Math.abs(c + e * a) === 1) return null;
return QP("Résous par substitution : " + sys("y = " + lin(a, b), lhs([c, e]) + " = " + r) + "." + PAIR, [x, y],
"On remplace " + M("y") + " dans la 2e équation : " + M(lhs([c]) + (e < 0 ? " - " : " + ") + (Math.abs(e) === 1 ? "" : Math.abs(e)) + "(" + lin(a, b) + ") = " + r) + ", donc " + M((c + e * a) + "x = " + (r - e * b)) + ", " + M("x = " + x) + " ; puis " + M("y = " + y) + ".",
{ ctx: "subst", guide: [GN("On remplace " + M("y") + " par " + M(lin(a, b)) + " dans la 2e équation. On obtient une équation en " + M("x") + " : " + M((c + e * a) + "x = " + (r - e * b)) + ". Que vaut " + M("x") + " ?", x, M("x = " + x) + "."), GN("Puis " + M("y = " + lin(a, b)) + " avec " + M("x = " + x) + " : " + M("y") + " = ?", y, M("y = " + y) + "."), GP("La solution (« x ; y ») ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord, puis y."), TP([x, a * x - b], "Attention au signe de l'ordonnée à l'origine en calculant y.")] }); },
() => { const x = nz(-5, 9), y = nz(-5, 9), s = x + y, t = x - y; if (s === 0 || t === 0) return null;
return QP("Résous par combinaison (addition) : " + sys("x + y = " + s, "x - y = " + t) + "." + PAIR, [x, y], "En additionnant : " + M("2x = " + (s + t)) + ", " + M("x = " + x) + ". Puis " + M("y = " + s + " - " + pT(x) + " = " + y) + ".",
{ ctx: "addition", guide: [GN("Additionne les deux équations : les " + M("y") + " disparaissent. " + M("2x") + " = ?", 2 * x, M("2x = " + s + " + " + pT(t) + " = " + 2 * x) + "."), GN(M("x") + " = ?", x, M("x = " + x) + "."), GP("Avec " + M("x + y = " + s) + " : solution « x ; y » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord, puis y."), TP([x, -y], "Vérifie dans la 2e équation : " + M("x - y = " + t) + ".")] }); },
() => { const cine = R.rand() < 0.5 , pa = cine ? pk([15, 16, 18, 20]) : pk([6, 7, 8, 9]), pe = cine ? pk([9, 10, 12]) : pk([3, 4, 5]), [n1, m1, n2, m2] = pk([[2, 3, 1, 1], [1, 2, 1, 1], [3, 2, 1, 1], [2, 1, 1, 1]]);
if (pa === pe) return null;
const x = (cine ? (L) => L[0] : (L) => L[1])([
[`Au cinéma, ${n1} adulte${n1 > 1 ? "s" : ""} et ${m1} enfant${m1 > 1 ? "s" : ""} paient ${n1 * pa + m1 * pe} CHF ; ${n2} adulte et ${m2} enfant paient ${n2 * pa + m2 * pe} CHF. Quel est le prix d'un billet adulte, puis d'un billet enfant ?`, "cinema"],
[`À la piscine, ${n1} entrée${n1 > 1 ? "s" : ""} adulte et ${m1} entrée${m1 > 1 ? "s" : ""} enfant coûtent ${n1 * pa + m1 * pe} CHF ; ${n2} adulte et ${m2} enfant, ${n2 * pa + m2 * pe} CHF. Prix d'une entrée adulte, puis enfant ?`, "piscine"]]);
return QP(x[0] + " Réponds « adulte ; enfant ».", [pa, pe], "Avec " + M("a") + " et " + M("e") + " : " + sys(lhs([n1, m1], ["a", "e"]) + " = " + (n1 * pa + m1 * pe), "a + e = " + (pa + pe)) + ". On remplace " + M("e = " + (pa + pe) + " - a") + " : " + M("a = " + pa) + ", " + M("e = " + pe) + ".",
{ ctx: x[1], guide: [GN("Avec " + M("a") + " (adulte) et " + M("e") + " (enfant), la 2e information donne " + M("a + e") + " = ?", pa + pe, M("a + e = " + (pa + pe)) + "."), GN("Dans la 1re, remplace " + M("e") + " par " + M((pa + pe) + " - a") + " : " + M("a") + " = ?", pa, M("a = " + pa) + " CHF."), GP("Réponse « adulte ; enfant » ?", [pa, pe], pa + " CHF et " + pe + " CHF.")],
traps: [TP([pe, pa], "Dans l'ordre demandé : adulte d'abord.")] }); },
],
2: [
() => { let a, b, c, e; const x = nz(-6, 7), y = nz(-6, 7); do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); e = nz(-6, 6); } while (a * e - b * c === 0 || [a, b, c, e].filter((v) => Math.abs(v) === 1).length > 1);
const r1 = a * x + b * y, r2 = c * x + e * y, k = a * e - b * c;
return QP("Résous " + sys(lhs([a, b]) + " = " + r1, lhs([c, e]) + " = " + r2) + "." + PAIR, [x, y], "On multiplie la 1re par " + M(pT(e)) + ", la 2e par " + M(pT(b)) + " et on soustrait : " + M(k + "x = " + (r1 * e - r2 * b)) + ", " + M("x = " + x) + " ; puis " + M("y = " + y) + ".",
{ ctx: "combin", guide: [GN("Pour éliminer " + M("y") + " : 1re × " + pT(e) + " moins 2e × " + pT(b) + ". On obtient " + M(k + "x = " + (r1 * e - r2 * b)) + ". Que vaut " + M("x") + " ?", x, M("x = " + x) + "."), GN("Remplace dans la 1re : " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Solution « x ; y » ?", [x, y], pairT([x, y]) + ". Vérifie dans les deux équations.")],
traps: [TP([y, x], "x d'abord, puis y."), TP([-x, -y], "Les signes sont inversés : vérifie la soustraction des équations.")] }); },
() => { let a, b, c, e; const X = pk([-7, -5, -3, -1, 1, 3, 5, 7]) / 2, Y = nz(-5, 5); do { a = 2 * nz(-3, 3); b = nz(-5, 5); c = 2 * nz(-3, 3); e = nz(-5, 5); } while (a * e - b * c === 0);
const r1 = a * X + b * Y, r2 = c * X + e * Y;
return QP("Résous " + sys(lhs([a, b]) + " = " + fT(r1), lhs([c, e]) + " = " + fT(r2)) + ". Réponds « x ; y » (fractions acceptées).", [X, Y], "Par combinaison : " + M("x = " + fT(X)) + " et " + M("y = " + Y) + ".",
{ ctx: "fraction", guide: [GN("Élimine " + M("x") + " : 1re × " + pT(c) + " moins 2e × " + pT(a) + " donne " + M((b * c - e * a) + "y = " + fT(r1 * c - r2 * a)) + ". " + M("y") + " = ?", Y, M("y = " + Y) + "."), GN("Remplace : " + M("x") + " = ? (fraction)", X, M("x = " + fT(X)) + "."), GP("Solution « x ; y » ?", [X, Y], pairT([X, Y]) + ".")],
traps: [TP([Math.round(X), Y], "La valeur de x n'est pas entière : garde la fraction " + M(fT(X)) + ".")] }); },
() => { const x = nz(-4, 6), y = nz(-4, 6), a = R.int(2, 5), k = R.int(2, 3), b = R.int(1, 4), c = R.int(2, 4);

const r1 = a * x - b * y, r2 = k * (x + y) - c * y;
return QP("Résous " + sys(a + "x = " + term(b, "y", true) + (r1 ? (r1 < 0 ? " - " : " + ") + Math.abs(r1) : ""), k + "(x + y) = " + (r2 ? r2 + " + " : "") + term(c, "y", true))  + " (commence par ordonner chaque équation)." + PAIR, [x, y],
"Ordonné : " + sys(lhs([a, -b]) + " = " + r1, lhs([k, k - c]) + " = " + r2) + ", puis combinaison : " + pairT([x, y]) + ".",
{ ctx: "ordonner", guide: [GX("Écris la 1re sous la forme « ax + by = c » : le membre de gauche ?", linP(a, 0).replace("x", "x") + "-" + b + "*y", M(lhs([a, -b]) + " = " + r1) + "."), GN("Après avoir ordonné la 2e (" + M(lhs([k, k - c]) + " = " + r2) + ") et combiné, que vaut " + M("x") + " ?", x, M("x = " + x) + "."), GP("Solution « x ; y » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord."), TP([x, -y], "En faisant passer " + M(b + "y") + " à gauche, il change de signe.")] }); },
],
3: [
() => { const x = 6 * nz(-3, 3), y = 4 * nz(-3, 3), A = x / 2 + y / 4, B = x / 3 - y / 2;
return QP("Résous " + sys("\\frac{x}{2} + \\frac{y}{4} = " + fT(A), "\\frac{x}{3} - \\frac{y}{2} = " + fT(B)) + "." + PAIR, [x, y], "On multiplie par 4 et par 6 : " + sys("2x + y = " + 4 * A, "2x - 3y = " + 6 * B) + " ; on soustrait : " + M("4y = " + (4 * A - 6 * B)) + ", " + M("y = " + y) + ", puis " + M("x = " + x) + ".",
{ ctx: "fracsys", guide: [GN("Multiplie la 1re par 4 : " + M("2x + y = ?") + " (membre de droite)", 4 * A, M("2x + y = " + 4 * A) + "."), GN("Multiplie la 2e par 6 : " + M("2x - 3y = ?"), 6 * B, M("2x - 3y = " + 6 * B) + "."), GN("Soustrais : " + M("4y = " + (4 * A - 6 * B)) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Solution « x ; y » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord."), TP([x / 2, y], "Tu as gardé une fraction : vérifie x dans la 1re équation.")] }); },
() => { let x1, y1, x2, y2; do { x1 = R.int(-4, 3); x2 = x1 + R.int(1, 5); const a = nz(-3, 3) * (R.rand() < 0.3 ? 0.5 : 1), b = R.int(-5, 5); y1 = a * x1 + b; y2 = a * x2 + b; } while (!Number.isInteger(y1) || !Number.isInteger(y2) || y1 === y2);
const a = (y2 - y1) / (x2 - x1), b = y1 - a * x1;
return QP("Trouve " + M("a") + " et " + M("b") + " pour que la droite " + M("y = ax + b") + " passe par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Réponds « a ; b ».", [a, b],
"Système " + sys(caT(x1) + "b = " + y1, caT(x2) + "b = " + y2) + " ; on soustrait : " + M((x2 - x1 === 1 ? "" : x2 - x1) + "a = " + (y2 - y1)) + ", " + M("a = " + fT(a)) + ", puis " + M("b = " + fT(b)) + ".",
{ ctx: "droite", guide: [GN("En remplaçant les deux points, on soustrait les équations : " + M((x2 - x1 === 1 ? "" : x2 - x1) + "a = " + (y2 - y1)) + ". " + M("a") + " = ?", a, M("a = " + fT(a)) + "."), GN("Puis " + M("b = " + y1 + " - " + pT(a) + " \\cdot " + pT(x1)) + " = ?", b, M("b = " + fT(b)) + "."), GP("Réponse « a ; b » ?", [a, b], M("y = " + lin(a, b)) + ".")],
traps: [TP([b, a], "a (la pente) d'abord, puis b."), TP([(x2 - x1) / (y2 - y1), b], "La pente est (différence des y) ÷ (différence des x).")] }); },
() => { const pf = pk([8, 9, 10, 12]), ab = pk([40, 50, 60, 80]), n1 = R.int(4, 9), n2 = n1 + R.int(3, 8);
return QP("Un club de sport facture un abonnement fixe plus un prix par séance. " + who() + " a payé " + (ab + pf * n1) + " CHF pour " + n1 + " séances ; une amie a payé " + (ab + pf * n2) + " CHF pour " + n2 + " séances. Quel est le prix d'une séance, puis celui de l'abonnement ? Réponds « séance ; abonnement ».", [pf, ab],
"Avec " + M("s") + " et " + M("f") + " : " + sys(n1 + "s + f = " + (ab + pf * n1), n2 + "s + f = " + (ab + pf * n2)) + ". On soustrait : " + M((n2 - n1) + "s = " + pf * (n2 - n1)) + ", " + M("s = " + pf) + ", puis " + M("f = " + ab) + ".",
{ ctx: "abonnement", guide: [GN("La différence de prix correspond à " + (n2 - n1) + " séances : combien coûte une séance ?", pf, M((pf * (n2 - n1)) + " : " + (n2 - n1) + " = " + pf) + " CHF."), GN("Abonnement : " + M((ab + pf * n1) + " - " + n1 + " \\cdot " + pf) + " = ?", ab, M(ab) + " CHF."), GP("Réponse « séance ; abonnement » ?", [pf, ab], pf + " CHF et " + ab + " CHF.")],
traps: [TP([ab, pf], "Dans l'ordre demandé : la séance d'abord."), TP([(ab + pf * n1) / n1, 0], "Il y a un abonnement fixe : le prix n'est pas proportionnel au nombre de séances.")] }); },
],
};
const GN = (ask, value, sol) => GS(ask, value, sol);


const SPROB = {
1: [
() => { const a = R.int(10, 16), d = R.int(2, 9), b = a + d, w1 = who();
return QP(w1 + " et sa sœur ont ensemble " + (a + b) + " ans. La sœur a " + d + " ans de plus. Quel âge a " + w1 + ", puis sa sœur ? Réponds « " + w1 + " ; sœur ».", [a, b], sys("x + y = " + (a + b), "y = x + " + d) + " : " + M("2x + " + d + " = " + (a + b)) + ", " + M("x = " + a) + ", " + M("y = " + b) + ".",
{ ctx: "ages", guide: [GN("Avec " + M("x") + " (" + w1 + ") et " + M("y = x + " + d) + " : " + M("2x + " + d + " = " + (a + b)) + ". " + M("x") + " = ?", a, M("x = " + a) + "."), GP("Réponse « " + w1 + " ; sœur » ?", [a, b], a + " ans et " + b + " ans.")],
traps: [TP([(a + b) / 2, (a + b) / 2], "Ils n'ont pas le même âge : la sœur a " + d + " ans de plus."), TP([b, a], "Dans l'ordre demandé.")] }); },
() => { const n10 = R.int(3, 12), n20 = R.int(2, 10), n = n10 + n20, s = 10 * n10 + 20 * n20;
return QP("Dans une caisse, il y a " + n + " billets de 10 CHF et de 20 CHF, pour un total de " + s + " CHF. Combien y a-t-il de billets de 10, puis de 20 ? Réponds « billets de 10 ; billets de 20 ».", [n10, n20], sys("x + y = " + n, "10x + 20y = " + s) + " : " + M("10x + 20(" + n + " - x) = " + s) + ", " + M("x = " + n10) + ", " + M("y = " + n20) + ".",
{ ctx: "billets", guide: [GN("Si tous les billets étaient des 10 CHF, on aurait combien ?", 10 * n, M(10 * n) + " CHF."), GN("Chaque billet de 20 ajoute 10 CHF de plus. Combien de billets de 20 ?", n20, M("(" + s + " - " + 10 * n + ") : 10 = " + n20) + "."), GP("Réponse « 10 ; 20 » ?", [n10, n20], n10 + " et " + n20 + ".")],
traps: [TP([n20, n10], "Dans l'ordre demandé : les billets de 10 d'abord.")] }); },
() => { const L = R.int(8, 20), l = R.int(3, L - 2), p = 2 * (L + l), dd = L - l;
return QP("Un rectangle a un périmètre de " + p + " cm. Sa longueur dépasse sa largeur de " + dd + " cm. Donne sa longueur, puis sa largeur (en cm). Réponds « longueur ; largeur ».", [L, l], sys("2L + 2\\ell = " + p, "L - \\ell = " + dd) + " : " + M("L + \\ell = " + (L + l)) + ", donc " + M("L = " + L) + ", " + M("\\ell = " + l) + ".",
{ ctx: "rectangle", guide: [GN("Le demi-périmètre " + M("L + \\ell") + " vaut ?", L + l, M(p + " : 2 = " + (L + l)) + "."), GN("Avec " + M("L - \\ell = " + dd) + ", en additionnant : " + M("2L") + " = ?", 2 * L, M(2 * L) + ", donc " + M("L = " + L) + "."), GP("Réponse « longueur ; largeur » ?", [L, l], L + " cm et " + l + " cm.")],
traps: [TP([(p + dd) / 2, (p - dd) / 2], "Le périmètre compte deux longueurs et deux largeurs : divise d'abord par 2.")] }); },
],
2: [
() => { const [p1, p2] = pk([[18, 30], [24, 36], [20, 32], [16, 28]]), q1 = R.int(2, 8), q2 = R.int(2, 8), tot = q1 + q2, cost = p1 * q1 + p2 * q2;
return QP("Un torréfacteur mélange un café à " + p1 + " CHF/kg et un café à " + p2 + " CHF/kg. Il obtient " + tot + " kg de mélange qui valent " + cost + " CHF en tout. Combien de kilos de chaque café ? Réponds « café à " + p1 + " ; café à " + p2 + " ».", [q1, q2],
sys("x + y = " + tot, p1 + "x + " + p2 + "y = " + cost) + " : " + M(p1 + "x + " + p2 + "(" + tot + " - x) = " + cost) + ", " + M("x = " + q1) + ", " + M("y = " + q2) + ".",
{ ctx: "melange", guide: [GN("Si tout était du café à " + p1 + ", le mélange vaudrait ?", p1 * tot, M(p1 * tot) + " CHF."), GN("Chaque kilo du café cher ajoute " + (p2 - p1) + " CHF. Combien de kilos du café à " + p2 + " ?", q2, M("(" + cost + " - " + p1 * tot + ") : " + (p2 - p1) + " = " + q2) + "."), GP("Réponse ?", [q1, q2], q1 + " kg et " + q2 + " kg.")],
traps: [TP([q2, q1], "Dans l'ordre demandé."), TP([tot / 2, tot / 2], "Ce n'est pas moitié-moitié : vérifie le prix total.")] }); },
() => { const v = pk([12, 15, 18, 20]), c = pk([2, 3, 4]), d = pk([30, 36, 48, 60]), t1 = d / (v + c), t2 = d / (v - c);
if (!Number.isInteger(t1 * 4) || !Number.isInteger(t2 * 4)) return null;
return QP("Un bateau parcourt " + d + " km en descendant une rivière en " + M(N(t1)) + " h, et remonte la même distance en " + M(N(t2)) + " h. Quelle est la vitesse du bateau en eau calme, puis celle du courant (en km/h) ? Réponds « bateau ; courant ».", [v, c],
"En descendant : " + M("v + c = " + d + " : " + N(t1) + " = " + (v + c)) + " ; en remontant : " + M("v - c = " + (v - c)) + ". Donc " + M("v = " + v) + " et " + M("c = " + c) + ".",
{ ctx: "courant", guide: [GN("Vitesse en descendant (" + M("v + c") + ") ?", v + c, M(d + " : " + N(t1) + " = " + (v + c)) + " km/h."), GN("Vitesse en remontant (" + M("v - c") + ") ?", v - c, M(v - c) + " km/h."), GP("Réponse « bateau ; courant » ?", [v, c], v + " km/h et " + c + " km/h.")],
traps: [TP([c, v], "Dans l'ordre : le bateau d'abord."), TP([v + c, v - c], "Ce sont les vitesses en descendant et en remontant ; résous le système v + c = " + (v + c) + ", v − c = " + (v - c) + ".")] }); },
() => { const t = R.int(1, 8), u = R.int(t + 1, 9), n = 10 * t + u, s = t + u, sw = 10 * u + t;
return QN("Un nombre de deux chiffres a une somme des chiffres égale à " + s + ". Si on permute ses chiffres, on obtient un nombre plus grand de " + (sw - n) + ". Quel est ce nombre ?", n,
"Avec dizaines " + M("d") + " et unités " + M("u") + " : " + sys("d + u = " + s, "(10u + d) - (10d + u) = " + (sw - n)) + ", soit " + M("u - d = " + (u - t)) + ". Donc " + M("u = " + u) + ", " + M("d = " + t) + " : le nombre est " + M(n) + ".",
{ ctx: "chiffres", guide: [GN("La permutation ajoute " + M("9(u - d)") + ". Combien vaut " + M("u - d") + " ?", u - t, M((sw - n) + " : 9 = " + (u - t)) + "."), GN("Avec " + M("u + d = " + s) + ", le chiffre des unités ?", u, M("u = " + u) + "."), GN("Le nombre ?", n, M(n) + ".")],
traps: [{ v: sw, m: "C'est le nombre après permutation ; on demande le nombre de départ (plus petit)." }] }); },
],
3: [
() => { const c1 = pk([20, 30, 40]), c2 = pk([60, 70, 80]), V = pk([10, 20, 40]), x = R.int(1, V - 1), cm = (c1 * x + c2 * (V - x)) / V;
if (!Number.isInteger(cm) || c1 === c2) return null;
return QP("On mélange une solution de sirop à " + c1 + " % de sucre et une autre à " + c2 + " %, pour obtenir " + V + " L à " + cm + " %. Combien de litres de chaque solution ? Réponds « à " + c1 + " % ; à " + c2 + " % ».", [x, V - x],
sys("x + y = " + V, "0{,}" + String(c1).slice(0, 1) + "x + 0{,}" + String(c2).slice(0, 1) + "y = " + N((cm * V) / 100)) + " : " + M("x = " + x) + " L et " + M("y = " + (V - x)) + " L.",
{ ctx: "concentration", guide: [GN("Quantité de sucre dans le mélange final (en L) ?", (cm * V) / 100, M(cm + "\\,\\% \\cdot " + V + " = " + N((cm * V) / 100)) + " L."), GN("Litres de la solution à " + c1 + " % ?", x, M("x = " + x) + " (en résolvant " + M("x + y = " + V) + ")."), GP("Réponse ?", [x, V - x], x + " L et " + (V - x) + " L.")],
traps: [TP([V - x, x], "Dans l'ordre demandé."), TP([V / 2, V / 2], "Ce n'est pas moitié-moitié : la concentration finale n'est pas la moyenne.")] }); },
() => { const va = pk([60, 80, 90]), vb = pk([40, 50, 70]), D = (va + vb) * pk([2, 3]), t = D / (va + vb);
return QP("Deux trains partent en même temps de deux villes distantes de " + D + " km, l'un vers l'autre, à " + va + " km/h et " + vb + " km/h. Au bout de combien d'heures se croisent-ils, et à quelle distance de la ville du premier train (km) ? Réponds « heures ; km ».", [t, va * t],
"Ils se rapprochent de " + M((va + vb) + "\\ \\text{km/h}") + " : " + M("t = " + D + " : " + (va + vb) + " = " + t) + " h ; le premier a parcouru " + M(va + " \\cdot " + t + " = " + va * t) + " km.",
{ ctx: "trains", guide: [GN("De combien de km se rapprochent-ils chaque heure ?", va + vb, M(va + " + " + vb + " = " + (va + vb)) + "."), GN("Après combien d'heures ?", t, M(t) + " h."), GP("Réponse « heures ; km » ?", [t, va * t], t + " h, à " + va * t + " km.")],
traps: [TP([t, vb * t], "On demande la distance depuis la ville du premier train (" + va + " km/h).")] }); },
() => { const pa = pk([3, 4, 5]), pb = pk([6, 7, 8]), na = R.int(5, 15), nb = R.int(5, 15), mon = pa * na + pb * nb, nt = na + nb;
if (pa === pb) return null;
return QP("Pour une fête, la classe achète " + nt + " boissons : des jus à " + pa + " CHF et des smoothies à " + pb + " CHF. Elle dépense exactement " + mon + " CHF. Combien de jus et de smoothies ? Réponds « jus ; smoothies ».", [na, nb],
sys("j + s = " + nt, pa + "j + " + pb + "s = " + mon) + " : " + M("j = " + na) + ", " + M("s = " + nb) + ".",
{ ctx: "fete", guide: [GN("Si toutes les boissons étaient des jus, la dépense serait ?", pa * nt, M(pa * nt) + " CHF."), GN("Chaque smoothie coûte " + (pb - pa) + " CHF de plus. Combien de smoothies ?", nb, M("(" + mon + " - " + pa * nt + ") : " + (pb - pa) + " = " + nb) + "."), GP("Réponse « jus ; smoothies » ?", [na, nb], na + " et " + nb + ".")],
traps: [TP([nb, na], "Dans l'ordre demandé : les jus d'abord.")] }); },
],
};


const SGRAPH = {
1: [
() => { const x0 = R.int(-3, 3), y0 = R.int(-3, 3); let a, c; do { a = nz(-2, 2); c = nz(-2, 2); } while (a === c); const b = y0 - a * x0, d = y0 - c * x0;
return QP("Le graphique montre les droites d'équations " + M("y = " + lin(a, b)) + " et " + M("y = " + lin(c, d)) + ". Lis la solution du système formé par ces deux équations." + PAIR, [x0, y0], "La solution est le point d'intersection " + pairT([x0, y0]) + " : on vérifie " + M(y0 + " = " + pT(a) + " \\cdot " + pT(x0) + (b < 0 ? " - " + -b : " + " + b)) + ".",
{ ctx: "lecture", fig: FIG.plot([{ f: (x) => a * x + b }, { f: (x) => c * x + d }], [], { numbers: true }), guide: [GN("Repère le point où les droites se coupent. Son abscisse ?", x0, M("x = " + x0) + "."), GP("Son ordonnée, puis la solution « x ; y » ?", [x0, y0], pairT([x0, y0]) + ".")],
traps: [TP([y0, x0], "Un point s'écrit (abscisse ; ordonnée) : x d'abord."), TP([0, b], "C'est l'ordonnée à l'origine d'une droite, pas le point d'intersection.")] }); },
() => { let a, b, c, d, x0; do { a = nz(-4, 4); c = nz(-4, 4); b = R.int(-6, 6); d = R.int(-6, 6); x0 = (d - b) / (a - c); } while (a === c || !Number.isInteger(x0));
const y0 = a * x0 + b;
return QP("Calcule le point d'intersection des droites " + M("y = " + lin(a, b)) + " et " + M("y = " + lin(c, d)) + "." + PAIR, [x0, y0], "On égalise : " + M(lin(a, b) + " = " + lin(c, d)) + ", " + M((a - c) + "x = " + (d - b)) + ", " + M("x = " + x0) + " ; " + M("y = " + y0) + ".",
{ ctx: "egaliser", guide: [GN("Au point commun, les deux " + M("y") + " sont égaux : " + M(lin(a, b) + " = " + lin(c, d)) + ". " + M("x") + " = ?", x0, M("x = " + x0) + "."), GN(M("y") + " = ?", y0, M("y = " + y0) + "."), GP("Point d'intersection « x ; y » ?", [x0, y0], pairT([x0, y0]) + ".")],
traps: [TP([y0, x0], "x d'abord.")] }); },
() => { const a = nz(-5, 5), b = R.int(-6, 6), c = b + nz(-5, 5);
return QN("Pour quelle valeur de " + M("m") + " le système " + sys("y = " + lin(a, b), "2y = mx" + (2 * c < 0 ? " - " + -2 * c : " + " + 2 * c)) + " n'a-t-il aucune solution ?", 2 * a, "La 2e s'écrit " + M("y = \\frac{m}{2}x" + (c < 0 ? " - " + -c : " + " + c)) + ". Aucune solution : droites parallèles distinctes, même pente " + M("\\frac{m}{2} = " + a) + ", donc " + M("m = " + 2 * a) + ".",
{ ctx: "paralleles", guide: [GN("Divise la 2e équation par 2 : la pente de la 2e droite est " + M("\\frac{m}{2}") + ". Aucune solution veut dire droites parallèles : quelle pente doit-elle avoir ?", a, "La même que la 1re : " + M(a) + "."), GN(M("m") + " = ?", 2 * a, M("m = " + 2 * a) + ".")],
traps: [{ v: a, m: "La pente de la 2e droite est m/2 (on divise par 2) : m vaut le double." }] }); },
],
2: [
() => { const a = R.int(2, 5), b = R.int(2, 6), k = R.int(2, 4), c = R.int(1, 9), d = k * c + nz(-4, 4);
return QN("Pour quelle valeur de " + M("m") + " le système " + sys(a + "x + " + b + "y = " + c, k * a + "x + my = " + d) + " n'a-t-il aucune solution ?", k * b, "Les membres de gauche doivent être proportionnels (facteur " + M(k) + ") : " + M("m = " + k * b) + " ; les membres de droite ne le sont pas (" + M(d + " \\neq " + k * c) + "), donc aucune solution.",
{ ctx: "propor", guide: [GN("La 2e ligne a " + M(k * a + "x") + ", soit " + k + " fois " + M(a + "x") + ". Quel est le facteur ?", k, M(k) + "."), GN("Pour des droites parallèles, " + M("m") + " = ?", k * b, M(k + " \\cdot " + b + " = " + k * b) + ".")], traps: [{ v: b, m: "Les coefficients doivent être proportionnels : m = " + k + " · " + b + "." }] }); },
() => { const a = R.int(2, 5), b = R.int(2, 6), k = R.int(2, 4), c = R.int(1, 9);
return QN("Pour quelle valeur de " + M("m") + " le système " + sys(a + "x + " + b + "y = " + c, k * a + "x + " + k * b + "y = m") + " a-t-il une infinité de solutions ?", k * c, "Les deux équations doivent être proportionnelles (facteur " + M(k) + ") : " + M("m = " + k * c) + " ; les droites sont alors confondues.",
{ ctx: "confondues", guide: [GN("Facteur entre les deux membres de gauche ?", k, M(k) + "."), GN(M("m") + " = ?", k * c, M(k + " \\cdot " + c + " = " + k * c) + ".")], traps: [{ v: c, m: "Toute l'équation est multipliée par " + k + ", le membre de droite aussi." }] }); },
() => { let a, b, c, d, x0; do { a = nz(-4, 4); c = nz(-4, 4); b = R.int(-6, 6); d = R.int(-6, 6); x0 = (d - b) / (a - c); } while (a === c || Number.isInteger(x0) || den(x0) > 6);
const y0 = a * x0 + b;
return QP("Calcule le point d'intersection des droites " + M("y = " + lin(a, b)) + " et " + M("y = " + lin(c, d)) + " (fractions acceptées)." + PAIR, [x0, y0], M((a - c) + "x = " + (d - b)) + ", " + M("x = " + fT(x0)) + ", " + M("y = " + fT(y0)) + ".",
{ ctx: "egaliser-frac", guide: [GN(M("x") + " = ? (fraction)", x0, M("x = " + fT(x0)) + "."), GN(M("y") + " = ? (fraction)", y0, M("y = " + fT(y0)) + "."), GP("Point « x ; y » ?", [x0, y0], pairT([x0, y0]) + ".")],
traps: [TP([y0, x0], "x d'abord."), TP([Math.round(x0), Math.round(y0)], "Le point n'a pas des coordonnées entières : garde les fractions.")] }); },
],
3: [
() => { const a = R.int(2, 4), b = R.int(2, 5), c = R.int(1, 6);
return QN("Pour quelle valeur de " + M("m") + " le système " + sys(a + "x + " + b + "y = " + c, "mx + " + 2 * b + "y = " + (c + 1)) + " n'a-t-il pas une seule solution ? (Pour toute autre valeur, il en a exactement une.)", 2 * a, "Pas de solution unique quand les droites sont parallèles : " + M("\\frac{m}{" + a + "} = \\frac{" + 2 * b + "}{" + b + "}") + ", donc " + M("m = " + 2 * a) + " (et alors aucune solution, car " + M((c + 1) + " \\neq " + 2 * c) + ").",
{ ctx: "unique", guide: [GN("Facteur entre les coefficients de " + M("y") + " ?", 2, M(2 * b + " : " + b + " = 2") + "."), GN(M("m") + " = ?", 2 * a, M("m = 2 \\cdot " + a + " = " + 2 * a) + ".")], traps: [{ v: a, m: "Le facteur entre les coefficients de y est 2 : m = 2 · " + a + "." }] }); },
() => { const x0 = nz(-3, 3), y0 = nz(-3, 4); let a, c; do { a = nz(-3, 3); c = nz(-3, 3); } while (a === c); const b = y0 - a * x0, e = R.int(2, 4);
return QN("Les droites " + M("y = " + lin(a, b)) + ", " + M("y = " + lin(c, y0 - c * x0)) + " et " + M("y = " + e + "x + k") + " passent par un même point. Que vaut " + M("k") + " ?", y0 - e * x0, "Intersection des deux premières : " + pairT([x0, y0]) + ". La 3e doit y passer : " + M(y0 + " = " + e + " \\cdot " + pT(x0) + " + k") + ", donc " + M("k = " + (y0 - e * x0)) + ".",
{ ctx: "concourantes", guide: [GN("Abscisse du point d'intersection des deux premières droites ?", x0, M("x = " + x0) + "."), GN("Son ordonnée ?", y0, M("y = " + y0) + "."), GN("La 3e passe par ce point : " + M("k") + " = ?", y0 - e * x0, M("k = " + y0 + " - " + e + " \\cdot " + pT(x0) + " = " + (y0 - e * x0)) + ".")],
traps: [{ v: y0 + e * x0, m: "k = y − " + e + "x : attention au signe." }] }); },
() => { const a = R.int(2, 4), b = nz(-4, 4), k = R.int(2, 3);
return QN("Pour quelle valeur de " + M("m") + " le système " + sys("y = " + lin(a, b), k + "y - " + k * a + "x = m") + " a-t-il une infinité de solutions ?", k * b, "La 2e s'écrit " + M("y = " + a + "x + \\frac{m}{" + k + "}") + " : les droites sont confondues si " + M("\\frac{m}{" + k + "} = " + b) + ", donc " + M("m = " + k * b) + ".",
{ ctx: "confondues2", guide: [GN("Isole " + M("y") + " dans la 2e : son ordonnée à l'origine est " + M("\\frac{m}{" + k + "}") + ". Quelle valeur doit-elle avoir ?", b, M(b) + " (la même que la 1re)."), GN(M("m") + " = ?", k * b, M(k * b) + ".")], traps: [{ v: b, m: "C'est m/" + k + " qui vaut " + b + "." }] }); },
],
};


const tri = (vals) => vals.map(fS).join(" ; ");
const QT = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: tri(vals) }, o));
const GT = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const TT = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const row3 = (c, v) => lhs(c) + " = " + (c[0] * v[0] + c[1] * v[1] + c[2] * v[2]);
const TRI = " Réponds « x ; y ; z ».";
const SYS3 = {
1: [
() => { const v = [nz(-4, 5), nz(-4, 5), nz(-4, 5)], b = nz(-3, 3), c = nz(-3, 3);
return QT("Résous " + sys(row3([1, 1, 1], v), row3([0, 1, b], v), row3([0, 0, c], v)) + "." + TRI, v, "On remonte : " + M("z = " + v[2]) + ", puis " + M("y = " + v[1]) + ", puis " + M("x = " + v[0]) + ".",
{ ctx: "triangle", guide: [GN("La 3e ligne donne " + M("z") + " = ?", v[2], M("z = " + v[2]) + "."), GN("La 2e donne " + M("y") + " = ?", v[1], M("y = " + v[1]) + "."), GN("La 1re donne " + M("x") + " = ?", v[0], M("x = " + v[0]) + "."), GT("Solution « x ; y ; z » ?", v, M("(" + v.join(" ; ") + ")") + ".")],
traps: [TT([v[2], v[1], v[0]], "Dans l'ordre x, y, z.")] }); },
() => { const v = [nz(-4, 6), nz(-4, 6), nz(-4, 6)];
return QT("Résous " + sys(row3([1, 1, 1], v), row3([1, -1, 0], v), row3([0, 1, -1], v)) + "." + TRI, v, "De la 2e, " + M("x = y + " + pT(v[0] - v[1])) + " ; de la 3e, " + M("z = y - " + pT(v[1] - v[2])) + " ; dans la 1re : " + M("3y = " + (v[0] + v[1] + v[2] - (v[0] - v[1]) + (v[1] - v[2]))) + ", " + M("y = " + v[1]) + ", puis " + M("x = " + v[0]) + " et " + M("z = " + v[2]) + ".",
{ ctx: "chaine", guide: [GN("Exprime " + M("x") + " et " + M("z") + " en fonction de " + M("y") + ", remplace dans la 1re : " + M("y") + " = ?", v[1], M("y = " + v[1]) + "."), GN(M("x") + " = ?", v[0], M("x = " + v[0]) + "."), GT("Solution « x ; y ; z » ?", v, M("(" + v.join(" ; ") + ")") + ".")],
traps: [TT([v[1], v[0], v[2]], "Dans l'ordre x, y, z.")] }); },
() => { const a = R.int(10, 16), b = a + R.int(1, 4), c = b + R.int(1, 4), w = [who(), who(), who()];
return QT("Trois frères et sœurs ont ensemble " + (a + b + c) + " ans. Le deuxième a " + (b - a) + " ans de plus que le plus jeune, et le troisième " + (c - b) + " ans de plus que le deuxième. Donne leurs âges, du plus jeune au plus âgé. Réponds « x ; y ; z ».", [a, b, c],
"Avec " + M("x") + " : " + M("x + (x + " + (b - a) + ") + (x + " + (c - a) + ") = " + (a + b + c)) + ", " + M("3x = " + 3 * a) + ", " + M("x = " + a) + " : " + M(a + ", " + b + ", " + c) + ".",
{ ctx: "fratrie", guide: [GN("En exprimant tout avec l'âge " + M("x") + " du plus jeune : " + M("3x + " + (c - a + b - a) + " = " + (a + b + c)) + ". " + M("x") + " = ?", a, M("x = " + a) + "."), GT("Les trois âges « x ; y ; z » ?", [a, b, c], M(a + ", " + b + ", " + c) + ".")],
traps: [TT([(a + b + c) / 3, (a + b + c) / 3, (a + b + c) / 3], "Ils n'ont pas le même âge.")] }); },
],
2: [
() => { const v = [nz(-4, 5), nz(-4, 5), nz(-4, 5)]; let m; const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
do m = [[1, R.int(-2, 2), R.int(-2, 2)], [R.int(1, 3), nz(-2, 3), R.int(-2, 2)], [R.int(-2, 3), R.int(-2, 2), nz(-3, 3)]]; while (det(m) === 0);
return QT("Résous " + sys(row3(m[0], v), row3(m[1], v), row3(m[2], v)) + "." + TRI, v, "Par élimination (méthode de Gauss) : " + M("(" + v.join(" ; ") + ")") + ". Vérifie dans les trois équations.",
{ ctx: "gauss", guide: [GN("Élimine " + M("x") + " des lignes 2 et 3 avec la ligne 1, puis " + M("y") + " : tu obtiens " + M("z") + ". Que vaut " + M("z") + " ?", v[2], M("z = " + v[2]) + "."), GN("En remontant, " + M("y") + " = ?", v[1], M("y = " + v[1]) + "."), GN(M("x") + " = ?", v[0], M("x = " + v[0]) + "."), GT("Solution « x ; y ; z » ?", v, M("(" + v.join(" ; ") + ")") + ".")],
traps: [TT([v[2], v[1], v[0]], "Dans l'ordre x, y, z.")] }); },
() => { const v = [nz(-5, 5), nz(-5, 5), nz(-5, 5)];
return QT("Résous " + sys(row3([1, 1, 0], v), row3([0, 1, 1], v), row3([1, 0, 1], v)) + " (astuce : additionne les trois équations)." + TRI, v, "En additionnant : " + M("2(x + y + z) = " + 2 * (v[0] + v[1] + v[2])) + ", donc " + M("x + y + z = " + (v[0] + v[1] + v[2])) + ". On retranche chaque ligne : " + M("z = " + v[2]) + ", " + M("x = " + v[0]) + ", " + M("y = " + v[1]) + ".",
{ ctx: "somme", guide: [GN("Additionne les trois lignes et divise par 2 : " + M("x + y + z") + " = ?", v[0] + v[1] + v[2], M(v[0] + v[1] + v[2]) + "."), GN("Retranche la 1re ligne (" + M("x + y") + ") : " + M("z") + " = ?", v[2], M("z = " + v[2]) + "."), GT("Solution « x ; y ; z » ?", v, M("(" + v.join(" ; ") + ")") + ".")],
traps: [TT([v[1], v[2], v[0]], "Vérifie l'ordre x, y, z.")] }); },
() => { const pc = pk([2, 3]), pj = pk([4, 5]), pg = pk([6, 7]), q = [[2, 1, 1], [1, 2, 1], [1, 1, 3]], v = [pc, pj, pg], t = q.map((r) => r[0] * pc + r[1] * pj + r[2] * pg);
return QT("À la cafétéria : 2 cafés, 1 jus et 1 gâteau coûtent " + t[0] + " CHF ; 1 café, 2 jus et 1 gâteau, " + t[1] + " CHF ; 1 café, 1 jus et 3 gâteaux, " + t[2] + " CHF. Prix d'un café, d'un jus, d'un gâteau ? Réponds « café ; jus ; gâteau ».", v,
sys("2c + j + g = " + t[0], "c + 2j + g = " + t[1], "c + j + 3g = " + t[2]) + " : " + M("c = " + pc) + ", " + M("j = " + pj) + ", " + M("g = " + pg) + ".",
{ ctx: "cafeteria", guide: [GN("1re moins 2e : " + M("c - j = " + (t[0] - t[1])) + ". Garde-le. 3e moins 2e : " + M("-j + 2g = " + (t[2] - t[1])) + ". En combinant avec la 1re, le prix du gâteau ?", pg, M("g = " + pg) + " CHF."), GN("Le jus ?", pj, M("j = " + pj) + " CHF."), GT("Réponse « café ; jus ; gâteau » ?", v, pc + ", " + pj + " et " + pg + " CHF.")],
traps: [TT([pg, pj, pc], "Dans l'ordre demandé.")] }); },
],
3: [
() => { const a = nz(-2, 2), b = R.int(-4, 4), c = R.int(-4, 4), xs = [-1, 1, 2], ys = xs.map((x) => a * x * x + b * x + c);
return QT("Trouve " + M("a") + ", " + M("b") + " et " + M("c") + " pour que la parabole " + M("y = ax^2 + bx + c") + " passe par " + xs.map((x, i) => M("(" + x + " \\,;\\, " + ys[i] + ")")).join(", ") + ". Réponds « a ; b ; c ».", [a, b, c],
sys("a - b + c = " + ys[0], "a + b + c = " + ys[1], "4a + 2b + c = " + ys[2]) + " : 2e − 1re donne " + M("2b = " + (ys[1] - ys[0])) + ", etc. " + M("a = " + a) + ", " + M("b = " + b) + ", " + M("c = " + c) + ".",
{ ctx: "parabole", fig: FIG.plot([{ f: (x) => a * x * x + b * x + c }], xs.map((x, i) => [x, ys[i], ""]), { numbers: true, yr: [-8, 8], squash: 0.75 }), guide: [GN("En remplaçant les points, 2e ligne − 1re ligne donne " + M("2b = " + (ys[1] - ys[0])) + ". " + M("b") + " = ?", b, M("b = " + b) + "."), GN("Puis 3e − 2e : " + M("3a + b = " + (ys[2] - ys[1])) + ". " + M("a") + " = ?", a, M("a = " + a) + "."), GT("Réponse « a ; b ; c » ?", [a, b, c], M("y = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + (b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c ? (c < 0 ? " - " : " + ") + Math.abs(c) : "")) + ".")],
traps: [TT([c, b, a], "Dans l'ordre a, b, c.")] }); },
() => { const v = [nz(-4, 4), nz(-4, 4), nz(-4, 4)]; let m; const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
do m = [0, 1, 2].map(() => [nz(-4, 4), nz(-4, 4), nz(-4, 4)]); while (det(m) === 0 || m.some((r) => r.every((x) => Math.abs(x) === 1)));
return QT("Résous " + sys(row3(m[0], v), row3(m[1], v), row3(m[2], v)) + "." + TRI, v, "Par élimination : " + M("(" + v.join(" ; ") + ")") + ".",
{ ctx: "gauss3", guide: [GN("Après élimination de " + M("x") + " puis " + M("y") + ", que vaut " + M("z") + " ?", v[2], M("z = " + v[2]) + "."), GN(M("y") + " = ?", v[1], M("y = " + v[1]) + "."), GT("Solution « x ; y ; z » ?", v, M("(" + v.join(" ; ") + ")") + ".")],
traps: [TT([v[2], v[1], v[0]], "Dans l'ordre x, y, z."), TT([-v[0], -v[1], -v[2]], "Tous les signes sont inversés : vérifie une équation.")] }); },
() => { const n = [R.int(4, 10), R.int(3, 8), R.int(2, 6)], tot = n[0] + n[1] + n[2], pts = 1 * n[0] + 2 * n[1] + 3 * n[2], d = n[0] - n[2];
return QT("Dans un match de basket, une équipe a marqué " + tot + " paniers (à 1, 2 et 3 points) pour " + pts + " points. Elle a réussi " + (d >= 0 ? d + " lancers francs (1 point) de plus que de paniers à 3 points" : -d + " paniers à 3 points de plus que de lancers francs") + ". Combien de paniers de chaque sorte ? Réponds « 1 pt ; 2 pts ; 3 pts ».", n,
sys("u + d + t = " + tot, "u + 2d + 3t = " + pts, "u - t = " + d) + " : " + M("(" + n.join(" ; ") + ")") + ".",
{ ctx: "basket", guide: [GN("2e − 1re : " + M("d + 2t = " + (pts - tot)) + ". Avec " + M("u = t + " + pT(d)) + " dans la 1re : " + M("d + 2t = " + (tot - d)) + "... Combine : nombre de paniers à 3 points ?", n[2], M("t = " + n[2]) + "."), GT("Réponse « 1 ; 2 ; 3 » ?", n, M(n.join(", ")) + ".")],
traps: [TT([n[2], n[1], n[0]], "Dans l'ordre : 1 point, 2 points, 3 points.")] }); },
],
};


const AFF = {
1: [
() => { const a = nz(-5, 5), b = nz(-9, 9), k = nz(-5, 6), v = a * k + b;
return QN("Soit " + M("f(x) = " + lin(a, b)) + ". Calcule " + M("f(" + k + ")") + ".", v, M("f(" + k + ") = " + pT(a) + " \\cdot " + pT(k) + (b < 0 ? " - " + -b : " + " + b) + " = " + v) + ".",
{ ctx: "image", guide: [GN(M(pT(a) + " \\cdot " + pT(k)) + " = ?", a * k, M(a * k) + "."), GN("Ajoute " + M(b) + " : " + M("f(" + k + ")") + " = ?", v, M(v) + ".")], traps: [{ v: a + k + b, m: "On multiplie a par x : f(" + k + ") = " + a + " · " + k + (b < 0 ? " − " + -b : " + " + b) + "." }, { v: a * k - b, m: "Attention au signe de b." }] }); },
() => { let x1, x2, a, b; do { x1 = R.int(-4, 4); x2 = R.int(-4, 5); a = nz(-4, 4) * (R.rand() < 0.3 ? 0.5 : 1); b = R.int(-5, 5); } while (x1 === x2 || !Number.isInteger(a * x1) || !Number.isInteger(a * x2));
const y1 = a * x1 + b, y2 = a * x2 + b;
return QN("Une fonction affine vérifie " + M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + ". Calcule sa pente.", a, M("a = \\frac{" + y2 + " - " + pT(y1) + "}{" + x2 + " - " + pT(x1) + "} = \\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + fT(a)) + ".",
{ ctx: "pente", guide: [GN("Variation des images : " + M(y2 + " - " + pT(y1)) + " = ?", y2 - y1, M(y2 - y1) + "."), GN("Variation des " + M("x") + " : " + M(x2 + " - " + pT(x1)) + " = ?", x2 - x1, M(x2 - x1) + "."), GN("Pente (quotient) ?", a, M("a = " + fT(a)) + ".")],
traps: [{ v: (x2 - x1) / (y2 - y1), m: "La pente est (différence des images) ÷ (différence des x), pas l'inverse." }, { v: -a, m: "Garde le même ordre en haut et en bas." }] }); },
() => { const pc = pk([6, 7, 8]), pk_ = pk([2.5, 3, 3.5, 4]), k = R.int(4, 25), v = pc + pk_ * k, x = pk([["Un taxi facture " + pc + " CHF de prise en charge, puis " + N(pk_).replace("{,}", ",") + " CHF par kilomètre.", "taxi", "km"], ["Une location de vélo coûte " + pc + " CHF, plus " + N(pk_).replace("{,}", ",") + " CHF par heure.", "velo", "h"]]);
return QN(x[0] + " Combien paie-t-on pour " + k + " " + x[2] + " ? (CHF)", v, M("f(x) = " + N(pk_) + "x + " + pc) + " ; " + M("f(" + k + ") = " + N(pk_) + " \\cdot " + k + " + " + pc + " = " + N(v)) + " CHF.",
{ ctx: x[1], guide: [GN("Partie variable : " + M(N(pk_) + " \\cdot " + k) + " = ?", pk_ * k, M(N(pk_ * k))), GN("Total avec la partie fixe ?", v, M(N(v)) + " CHF.")], traps: [{ v: pk_ * k, m: "N'oublie pas la partie fixe de " + pc + " CHF." }, { v: (pc + pk_) * k, m: "La partie fixe ne se paie qu'une fois." }] }); },
],
2: [
() => { let x1, x2, a, b; do { x1 = R.int(-4, 3); x2 = x1 + R.int(1, 5); a = nz(-4, 4); b = R.int(-6, 6); } while (b === 0 && R.rand() < 0.7);
const y1 = a * x1 + b, y2 = a * x2 + b;
return QX("Détermine l'expression de la fonction affine " + M("f") + " telle que " + M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + ". Écris " + M("f(x)") + ".", linP(a, b), "Pente " + M("a = \\frac{" + (y2 - y1) + "}{" + (x2 - x1) + "} = " + a) + " ; " + M("b = " + y1 + " - " + pT(a) + " \\cdot " + pT(x1) + " = " + b) + " : " + M("f(x) = " + lin(a, b)) + ".",
{ ctx: "expression", guide: [GN("Pente ?", a, M("a = " + a) + "."), GN("Ordonnée à l'origine " + M("b = f(" + x1 + ") - a \\cdot " + pT(x1)) + " = ?", b, M("b = " + b) + "."), GX(M("f(x)") + " = ?", linP(a, b), M("f(x) = " + lin(a, b)) + ".")],
traps: [TX(linP(a, -b), "Attention au signe de b : b = f(x) − a·x."), TX(linP(b, a), "La pente multiplie x ; b est le terme constant.")] }); },
() => { const a = nz(-5, 5), b = nz(-8, 8), x = nz(-6, 6), v = a * x + b;
return QN("Soit " + M("f(x) = " + lin(a, b)) + ". Quel nombre a pour image " + M(v) + " ? (Résous " + M("f(x) = " + v) + ".)", x, M(lin(a, b) + " = " + v) + ", " + M(a + "x = " + (v - b)) + ", " + M("x = " + x) + ".",
{ ctx: "antecedent", guide: [GN(M(a + "x") + " = ? (on retire " + M(b) + ")", v - b, M(a + "x = " + (v - b)) + "."), GN(M("x") + " = ?", x, M("x = " + x) + ".")], traps: [{ v: a * v + b, m: "On cherche une préimage (le x), pas l'image de "  + v + "." }, { v: (v + b) / a, m: "Pour isoler ax, on soustrait b." }] }); },
() => { const a = pk([-2, -1, 1, 2, 0.5, -0.5, 3]), b = R.int(-3, 3);
return QN("Lis sur le graphique la pente de la droite.", a, "En avançant de " + (Number.isInteger(a) ? 1 : 2) + " vers la droite, la droite " + (a > 0 ? "monte" : "descend") + " de " + Math.abs(Number.isInteger(a) ? a : 2 * a) + " : " + M("a = " + fT(a)) + ".",
{ ctx: "graphe", fig: FIG.plot([{ f: (x) => a * x + b }], [[0, b, ""], [Number.isInteger(a) ? 1 : 2, b + (Number.isInteger(a) ? a : 2 * a), ""]], { numbers: true }), guide: [GN("Entre les deux points marqués, de combien avance-t-on horizontalement ?", Number.isInteger(a) ? 1 : 2, Number.isInteger(a) ? "De 1." : "De 2."), GN("Et de combien monte-t-on (négatif si on descend) ?", Number.isInteger(a) ? a : 2 * a, M(Number.isInteger(a) ? a : 2 * a) + "."), GN("Pente = montée ÷ avancée ?", a, M("a = " + fT(a)) + ".")],
traps: [{ v: b, m: "C'est l'ordonnée à l'origine ; la pente se lit en avançant d'une unité." }, { v: -a, m: "La droite " + (a > 0 ? "monte" : "descend") + " : le signe de la pente est " + (a > 0 ? "positif" : "négatif") + "." }] }); },
],
3: [
() => { const a = nz(-4, 4), b0 = R.int(-5, 5), x0 = nz(-4, 4), y0 = R.int(-6, 6), b = y0 - a * x0;
return QX("Écris l'expression de la fonction affine dont la droite est parallèle à celle de " + M("g(x) = " + lin(a, b0)) + " et passe par " + M("P(" + x0 + " \\,;\\, " + y0 + ")") + ".", linP(a, b), "Parallèle : même pente " + M(a) + ". " + M("b = " + y0 + " - " + pT(a) + " \\cdot " + pT(x0) + " = " + b) + " : " + M("f(x) = " + lin(a, b)) + ".",
{ ctx: "parallele", guide: [GN("Pente d'une droite parallèle ?", a, M(a) + " (la même)."), GN(M("b") + " = ?", b, M("b = " + b) + "."), GX(M("f(x)") + " = ?", linP(a, b), M("f(x) = " + lin(a, b)) + ".")], traps: [TX(linP(a, b0), "Cette droite est g elle-même : elle ne passe pas par P."), TX(linP(-1 / a, b), "Parallèle = même pente (pas la pente inverse).")] }); },
() => { const fa = pk([5, 10, 15]), pa = pk([0.5, 0.4]), pb = pk([0.8, 0.9, 1]), x = fa / (pb - pa);
if (!Number.isInteger(x)) return null;
return QN("Forfait A : " + fa + " CHF par mois plus " + N(pa).replace("{,}", ",") + " CHF par minute. Forfait B : " + N(pb).replace("{,}", ",") + " CHF par minute, sans frais fixes. Pour combien de minutes les deux forfaits coûtent-ils la même chose ?", x, M(N(pa) + "x + " + fa + " = " + N(pb) + "x") + ", " + M(N(+(pb - pa).toFixed(2)) + "x = " + fa) + ", " + M("x = " + x) + " minutes.",
{ ctx: "forfaits", guide: [GN("On égalise : " + M(N(pa) + "x + " + fa + " = " + N(pb) + "x") + ". Coefficient de " + M("x") + " après regroupement ?", +(pb - pa).toFixed(2), M(N(+(pb - pa).toFixed(2))) + "."), GN(M("x") + " = ?", x, M(x) + " minutes.")], traps: [{ v: fa / pb, m: "Les deux forfaits ont une partie variable : regroupe les x." }] }); },
() => { const c = pk([10, 25, 35, 40, -10, 20]), F = 1.8 * c + 32;
return QN("Les températures en degrés Fahrenheit sont une fonction affine des degrés Celsius : " + M("0^\\circ\\text{C} = 32^\\circ\\text{F}") + " et " + M("100^\\circ\\text{C} = 212^\\circ\\text{F}") + ". Combien de degrés Fahrenheit font " + M(c + "^\\circ\\text{C}") + " ?", F, "Pente " + M("\\frac{212 - 32}{100} = 1{,}8") + " : " + M("F = 1{,}8C + 32") + ", donc " + M(N(F)) + " °F.",
{ ctx: "temperature", guide: [GN("Pente " + M("\\frac{212 - 32}{100 - 0}") + " = ?", 1.8, M("1{,}8") + "."), GN("Ordonnée à l'origine (valeur pour 0 °C) ?", 32, "32."), GN(M("F") + " pour " + c + " °C ?", F, M(N(F)) + " °F.")], traps: [{ v: 1.8 * c, m: "N'oublie pas l'ordonnée à l'origine 32." }, { v: (c - 32) / 1.8, m: "C'est la conversion inverse (de °F vers °C)." }] }); },
],
};


const AZ = {
1: [
() => { const a = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = nz(-12, 12), z = -b / a;
return QN("Détermine le zéro de " + M("f(x) = " + lin(a, b)) + " (fraction acceptée).", z, M(lin(a, b) + " = 0") + " donne " + M("x = " + fT(z)) + ".",
{ ctx: "zero", guide: [GN(M(a + "x") + " = ? (on retire " + M(b) + " des deux côtés)", -b, M(a + "x = " + -b) + "."), GN(M("x") + " = ?", z, M("x = " + fT(z)) + ".")], traps: [{ v: b, m: "Le zéro n'est pas b (l'ordonnée à l'origine) : résous f(x) = 0." }, { v: b / a, m: "Signe : ax = −b, donc x = −b/a." }] }); },
() => { const v0 = pk([40, 50, 60]), r = pk([4, 5, 8, 10]), x = pk([["Un réservoir contient " + v0 + " L d'eau. Il se vide de " + r + " L par minute : il contient " + M("V(t) = " + v0 + " - " + r + "t") + " litres après " + M("t") + " minutes. Après combien de minutes est-il vide ?", "reservoir"], ["Une bougie mesure " + v0 + " mm et raccourcit de " + r + " mm par heure : " + M("h(t) = " + v0 + " - " + r + "t") + ". Après combien d'heures est-elle entièrement consumée ?", "bougie"]]);
return QN(x[0], v0 / r, "On résout " + M(v0 + " - " + r + "t = 0") + " : " + M("t = " + fT(v0 / r)) + ".", { ctx: x[1], guide: [GN("On cherche le zéro : " + M(r + "t") + " = ?", v0, M(r + "t = " + v0) + "."), GN(M("t") + " = ?", v0 / r, M("t = " + fT(v0 / r)) + ".")], traps: [{ v: v0 * r, m: "On divise " + v0 + " par " + r + "." }] }); },
() => { const a = R.int(2, 6), z = R.int(-6, 6);
return QI("Soit " + M("f(x) = " + lin(a, -a * z)) + ". Pour quelles valeurs de " + M("x") + " a-t-on " + M("f(x) > 0") + " ? Réponds par exemple « x > 4 ».", ">", z, "Zéro : " + M(z) + ". Pente positive : " + M("f(x) > 0") + " pour " + M("x > " + z) + ".",
{ ctx: "signe+", guide: [GN("Zéro de " + M("f") + " ?", z, M("x = " + z) + "."), GI("La pente est positive (la droite monte). Où " + M("f(x) > 0") + " ? (« x > … » ou « x < … »)", ">", z, M("x > " + z) + ".")], traps: [TI("<", z, "La pente est positive : f est négative avant le zéro et positive après."), TI(">", -z, "Le zéro est " + z + ".")] }); },
],
2: [
() => { const a = -R.int(2, 6), z = R.int(-6, 6);
return QI("Soit " + M("f(x) = " + lin(a, -a * z)) + ". Pour quelles valeurs de " + M("x") + " a-t-on " + M("f(x) > 0") + " ?", "<", z, "Zéro : " + M(z) + ". Pente négative : " + M("f") + " est positive avant le zéro : " + M("x < " + z) + ".",
{ ctx: "signe-", guide: [GN("Zéro ?", z, M(z) + "."), GI("La pente est négative (la droite descend). Où " + M("f(x) > 0") + " ?", "<", z, M("x < " + z) + ".")], traps: [TI(">", z, "La pente est négative : f est positive avant le zéro.")] }); },
() => { const a = nz(-5, 5), z = R.int(-5, 5), op = pk([">=", "<="]), res = a > 0 ? op : op === ">=" ? "<=" : ">=";
return QI("Résous " + M(lin(a, -a * z) + (op === ">=" ? " \\ge 0" : " \\le 0")) + ". Réponds par exemple « x >= 2 » ou « x <= -1 ».", res, z, M(a + "x " + (op === ">=" ? "\\ge" : "\\le") + " " + a * z) + (a < 0 ? " ; on divise par " + M(a) + " (négatif) : le sens change" : "") + " : " + M("x " + (res === ">=" ? "\\ge" : "\\le") + " " + z) + ".",
{ ctx: "large", guide: [GN("Zéro ?", z, M(z) + "."), GI("Solution (avec ≥ ou ≤) ?", res, z, M("x " + (res === ">=" ? "\\ge" : "\\le") + " " + z) + (a < 0 ? " (sens retourné : a < 0)." : "."))], traps: [TI(op, z, a < 0 ? "En divisant par un nombre négatif, on retourne le sens de l'inégalité." : "Vérifie le sens."), TI(res === ">=" ? ">" : "<", z, "Le zéro fait partie des solutions (≥ ou ≤) : inégalité large.")] }); },
() => { const n = R.int(1, 9), d = pk([2, 3, 4, 5]), c = nz(-6, 6), z = -c * d / n; if (gcd(n, d) !== 1 || n === 1) return null;
return QN("Détermine le zéro de " + M("f(x) = \\frac{" + n + "}{" + d + "}x" + (c < 0 ? " - " + -c : " + " + c)) + " (fraction acceptée).", z, M("\\frac{" + n + "}{" + d + "}x = " + -c) + ", " + M("x = " + -c + " \\cdot \\frac{" + d + "}{" + n + "} = " + fT(z)) + ".",
{ ctx: "zerofrac", guide: [GN(M("\\frac{" + n + "}{" + d + "}x") + " = ?", -c, M(-c) + "."), GN(M("x") + " = ? (on multiplie par l'inverse " + M("\\frac{" + d + "}{" + n + "}") + ")", z, M("x = " + fT(z)) + ".")], traps: [{ v: -c * n / d, m: "Pour isoler x, on multiplie par l'inverse " + d + "/" + n + "." }] }); },
],
3: [
() => { let a, b, c, e; do { a = nz(-5, 5); c = nz(-5, 5); b = R.int(-8, 8); e = R.int(-8, 8); } while (a === c || !Number.isInteger((e - b) / (a - c)));
const z = (e - b) / (a - c), res = a - c > 0 ? ">" : "<";
return QI("Pour quelles valeurs de " + M("x") + " a-t-on " + M("f(x) > g(x)") + ", avec " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = " + lin(c, e)) + " ?", res, z, M((a - c) + "x > " + (e - b)) + (a - c < 0 ? " ; on divise par un négatif, le sens change" : "") + " : " + M("x " + res + " " + z) + ".",
{ ctx: "fg", guide: [GN("Regroupe : " + M((a - c) + "x > " + (e - b)) + ". Valeur frontière ?", z, M(z) + "."), GI("Solution ?", res, z, M("x " + res + " " + z) + ".")], traps: [TI(res === ">" ? "<" : ">", z, "Attention au sens : si le coefficient de x est négatif, on retourne l'inégalité.")] }); },
() => { const fa = pk([20, 30]), pa = pk([0.5, 1]), pb = pk([1.5, 2, 2.5]), x0 = fa / (pb - pa);
if (!Number.isInteger(x0)) return null;
return QI("Location de trottinette : formule A, " + fa + " CHF d'abonnement plus " + N(pa).replace("{,}", ",") + " CHF par trajet ; formule B, " + N(pb).replace("{,}", ",") + " CHF par trajet. Pour quels nombres de trajets " + M("x") + " la formule A est-elle moins chère ? Réponds « x > … ».", ">", x0,
M(N(pa) + "x + " + fa + " < " + N(pb) + "x") + ", " + M(fa + " < " + N(+(pb - pa).toFixed(2)) + "x") + ", " + M("x > " + x0) + " trajets.",
{ ctx: "trottinette", guide: [GN("Nombre de trajets pour lequel les prix sont égaux ?", x0, M(x0) + "."), GI("Au-delà ou en deçà ? Solution ?", ">", x0, M("x > " + x0) + " : A devient avantageuse quand on roule beaucoup.")], traps: [TI("<", x0, "Avec peu de trajets, l'abonnement de A pèse : A est moins chère au-delà de " + x0 + " trajets.")] }); },
() => { const a = R.int(2, 4), b = R.int(1, 5), c = R.int(2, 5), d = R.int(1, 5), coef = a - c, cst = -a * b - c * d; if (coef === 0) return null;
const z = -cst / coef, res = coef > 0 ? "<=" : ">=";
return QI("Résous " + M(a + "(x - " + b + ") - " + c + "(x + " + d + ") \\le 0") + ".", res, z, "On développe : " + M(lin(coef, cst) + " \\le 0") + ", donc " + M("x " + (res === "<=" ? "\\le" : "\\ge") + " " + fT(z)) + (coef < 0 ? " (on a divisé par un négatif)" : "") + ".",
{ ctx: "develop", guide: [GX("Développe et réduis le membre de gauche :", linP(coef, cst), M(lin(coef, cst)) + "."), GI("Solution ?", res, z, M("x " + (res === "<=" ? "\\le" : "\\ge") + " " + fT(z)) + ".")], traps: [TI(res === "<=" ? ">=" : "<=", z, "Vérifie le sens (division par un négatif ?)."), TI(res, -z, "Vérifie le signe de la valeur frontière.")] }); },
],
};


const iv = (lo, li, hi, hi_) => [lo, li, hi, hi_];
const andIv = (A, B) => { const lo = Math.max(A[0], B[0]), hi = Math.min(A[2], B[2]); const li = lo === A[0] && lo === B[0] ? A[1] && B[1] : lo === A[0] ? A[1] : B[1]; const hc = hi === A[2] && hi === B[2] ? A[3] && B[3] : hi === A[2] ? A[3] : B[3]; if (lo > hi || (lo === hi && !(li && hc))) return null; return [lo, li, hi, hc]; };
const ivOp = (op, b) => (op === ">" ? iv(b, false, Infinity, false) : op === ">=" ? iv(b, true, Infinity, false) : op === "<" ? iv(-Infinity, false, b, false) : iv(-Infinity, false, b, true));
const opT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const flip = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };
const ANS = " Donne l'ensemble des solutions (intervalle, ou « aucune »).";
const SI = {
1: [
() => { const a = R.int(-5, 3), b = a + R.int(2, 7), o1 = pk([">", ">="]), o2 = pk(["<", "<="]), I = andIv(ivOp(o1, a), ivOp(o2, b));
return QS("Résous le système " + sys("x " + opT[o1] + " " + a, "x " + opT[o2] + " " + b) + "." + ANS, [I], "Partie commune des deux conditions : " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "direct", guide: [GSS("Les nombres qui vérifient les deux conditions (intervalle) ?", [I], M("S = " + SolSet.show([I])) + ".")].length ? [GN("Borne de gauche ?", a, M(a) + (o1 === ">=" ? " (comprise)." : " (exclue).")), GN("Borne de droite ?", b, M(b) + (o2 === "<=" ? " (comprise)." : " (exclue).")), GSS("Ensemble des solutions ?", [I], M("S = " + SolSet.show([I])) + ".")] : [],
traps: [TS([iv(a, !I[1], b, !I[3])], "Crochets : « ≥ » et « ≤ » incluent la borne ([), « > » et « < » l'excluent (])."), TS([iv(-Infinity, false, Infinity, false)], "On garde seulement la partie commune.")] }); },
() => { const a = R.int(1, 4), p = R.int(-3, 4), b = R.int(1, 5), q = p + R.int(2, 6), o1 = pk([">", ">="]), o2 = pk(["<", "<="]), I = andIv(ivOp(o1, p), ivOp(o2, q));
return QS("Résous le système " + sys(lin(a, -a * p + 1) + " " + opT[o1] + " 1", "x + " + b + " " + opT[o2] + " " + (q + b)) + "." + ANS, [I], "1re ligne : " + M("x " + opT[o1] + " " + p) + " ; 2e : " + M("x " + opT[o2] + " " + q) + ". " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "simple", guide: [GI("Résous la 1re inéquation :", o1, p, M("x " + opT[o1] + " " + p) + "."), GI("Résous la 2e :", o2, q, M("x " + opT[o2] + " " + q) + "."), GSS("Partie commune ?", [I], M("S = " + SolSet.show([I])) + ".")],
traps: [TS([iv(q, o2 === "<=" ? true : false, Infinity, false)], "Ce n'est pas l'union : on garde les x qui vérifient les deux lignes.")] }); },
() => { const a = R.int(-3, 4), b = a - R.int(1, 5);
return QS("Résous le système " + sys("x > " + a, "x < " + b) + "." + ANS, [], "Il faudrait " + M("x > " + a) + " et " + M("x < " + b) + " avec " + M(b + " < " + a) + " : aucun nombre. " + M("S = \\varnothing") + ".",
{ ctx: "vide", guide: [GN("Le plus petit nombre possible (borne de la 1re) ?", a, M(a) + "."), GN("La borne de la 2e ?", b, M(b) + " : elle est plus petite que " + M(a) + "."), GSS("Ensemble des solutions (tape « aucune » s'il est vide) ?", [], M("S = \\varnothing") + ".")],
traps: [TS([iv(b, false, a, false)], "Les deux conditions ne se chevauchent pas : il n'y a aucune solution.")] }); },
],
2: [
() => { const k1 = -R.int(2, 5), a = R.int(-4, 2), o1 = pk([">", ">="]), rs = flip[o1], b = R.int(a + 2, a + 8), o2 = pk(["<", "<="]), k2 = R.int(2, 4), I1 = ivOp(rs, a), I = andIv(I1, ivOp(o2, b)) || andIv(ivOp(o1, a), ivOp(o2, b));

const Ireal = andIv(ivOp(rs, a), ivOp(o2, b));
return QS("Résous le système " + sys(k1 + "x " + opT[o1] + " " + k1 * a, k2 + "x " + opT[o2] + " " + k2 * b) + "." + ANS, Ireal ? [Ireal] : [], "1re : on divise par " + M(k1) + " (négatif), le sens change : " + M("x " + opT[rs] + " " + a) + ". 2e : " + M("x " + opT[o2] + " " + b) + ". " + M("S = " + (Ireal ? SolSet.show([Ireal]) : "\\varnothing")) + ".",
{ ctx: "negatif", guide: [GI("1re ligne : on divise par " + M(k1) + ". Résultat ?", rs, a, M("x " + opT[rs] + " " + a) + " (sens retourné)."), GI("2e ligne ?", o2, b, M("x " + opT[o2] + " " + b) + "."), GSS("Partie commune ?", Ireal ? [Ireal] : [], M("S = " + (Ireal ? SolSet.show([Ireal]) : "\\varnothing")) + ".")],
traps: [TS(I && andIv(ivOp(o1, a), ivOp(o2, b)) ? [andIv(ivOp(o1, a), ivOp(o2, b))] : [], "En divisant par un nombre négatif, on retourne le sens de l'inégalité.")] }); },
() => { const a = R.int(2, 4), b = nz(-5, 5), lo = R.int(-4, 2), hi = lo + R.int(2, 6), ol = pk(["<", "<="]), oh = pk(["<", "<="]), I = iv(lo, ol === "<=", hi, oh === "<=");
return QS("Résous " + M((a * lo + b) + " " + opT[ol] + " " + lin(a, b) + " " + opT[oh] + " " + (a * hi + b)) + "." + ANS, [I], "On soustrait " + M(b) + " partout, puis on divise par " + M(a) + " : " + M(lo + " " + opT[ol] + " x " + opT[oh] + " " + hi) + ", " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "double", guide: [GN("On retire " + M(b) + " aux trois membres, puis on divise par " + M(a) + ". Borne de gauche ?", lo, M(lo) + "."), GN("Borne de droite ?", hi, M(hi) + "."), GSS("Ensemble des solutions ?", [I], M("S = " + SolSet.show([I])) + ".")],
traps: [TS([iv(a * lo + b, ol === "<=", a * hi + b, oh === "<=")], "Il faut isoler x : retire " + b + " et divise par " + a + " dans les trois membres.")] }); },
() => { const m0 = pk([4, 4.5]), notes = [pk([3.5, 4, 4.5]), pk([4, 5, 5.5])], s = notes[0] + notes[1], lo = 3 * m0 - s, I = andIv(ivOp(">=", lo), ivOp("<=", 6));
if (lo > 6 || lo < 1) return null;
return QS(who() + " a obtenu " + notes.map((n) => N(n).replace("{,}", ",")).join(" et ") + ". Quelles notes " + M("x") + " (entre 1 et 6) au 3e test lui donnent une moyenne d'au moins " + N(m0).replace("{,}", ",") + " ?" + ANS, [I], M("\\frac{" + N(s) + " + x}{3} \\ge " + N(m0)) + " donne " + M("x \\ge " + N(lo)) + " ; avec " + M("x \\le 6") + " : " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "notes", guide: [GN("Il faut " + M(N(s) + " + x \\ge 3 \\cdot " + N(m0)) + ". Note minimale ?", lo, M("x \\ge " + N(lo)) + "."), GSS("Avec la note maximale 6, ensemble des solutions ?", [I], M("S = " + SolSet.show([I])) + ".")],
traps: [TS([ivOp(">=", lo)], "La note ne peut pas dépasser 6 : ajoute la condition x ≤ 6.")] }); },
],
3: [
() => { const a = R.int(-6, 0), b = a + R.int(3, 6), c = R.int(a + 1, b - 1), I = andIv(andIv(ivOp(">", a), ivOp("<=", b)), ivOp(">=", c));
return QS("Résous le système " + sys("2x - 1 > " + (2 * a - 1), "3 - x \\ge " + (3 - b), "x + 4 \\ge " + (c + 4)) + "." + ANS, [I], "Les trois lignes : " + M("x > " + a) + ", " + M("x \\le " + b) + " (sens retourné), " + M("x \\ge " + c) + ". " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "trois", guide: [GI("1re ligne ?", ">", a, M("x > " + a) + "."), GI("2e ligne (attention au signe de x) ?", "<=", b, M("x \\le " + b) + "."), GI("3e ligne ?", ">=", c, M("x \\ge " + c) + "."), GSS("Partie commune ?", [I], M("S = " + SolSet.show([I])) + ".")],
traps: [TS([andIv(ivOp(">", a), ivOp(">=", b)) || []].flat().length ? [andIv(ivOp(">", a), ivOp(">=", b))] : [], "Dans 3 − x ≥ …, on divise par −1 : le sens change.")] }); },
() => { const d = pk([2, 3, 4]), lo = R.int(-3, 2), hi = lo + R.int(2, 5), I = iv(lo, false, hi, true);
return QS("Résous le système " + sys("\\frac{x}{" + d + "} > " + fT(lo / d), "\\frac{x - " + hi + "}{2} \\le 0") + "." + ANS, [I], M("x > " + lo) + " et " + M("x \\le " + hi) + " : " + M("S = " + SolSet.show([I])) + ".",
{ ctx: "fractions", guide: [GI("1re ligne (multiplie par " + d + ") ?", ">", lo, M("x > " + lo) + "."), GI("2e ligne ?", "<=", hi, M("x \\le " + hi) + "."), GSS("Ensemble des solutions ?", [I], M("S = " + SolSet.show([I])) + ".")],
traps: [TS([iv(lo / d, false, hi, true)], "Multiplie la 1re par " + d + " des deux côtés.")] }); },
() => { const L = pk([40, 48, 50, 60]), w = pk([6, 8, 10]);
if (L / 4 <= w) return null;
return QS("Un rectangle a un périmètre de " + L + " cm et une largeur " + M("x") + ". On veut que la largeur dépasse " + w + " cm et que la longueur soit au moins égale à la largeur. Quelles valeurs de " + M("x") + " conviennent ?" + ANS, [iv(w, false, L / 4, true)].map((J) => andIv(J, ivOp(">", w)) || J),
"Longueur " + M(L / 2 + " - x") + " ; " + M(L / 2 + " - x \\ge x") + " donne " + M("x \\le " + N(L / 4)) + ". Avec " + M("x > " + w) + " : " + M("S = \\,]" + w + " \\,;\\, " + N(L / 4) + "]") + ".",
{ ctx: "rectangle", guide: [GX("Longueur en fonction de " + M("x") + " ?", L / 2 + "-x", M(L / 2 + " - x") + "."), GI(M(L / 2 + " - x \\ge x") + " donne ?", "<=", L / 4, M("x \\le " + N(L / 4)) + "."), GSS("Ensemble des solutions ?", [iv(w, false, L / 4, true)], M("S = \\,]" + w + " \\,;\\, " + N(L / 4) + "]") + ".")],
traps: [TS([iv(w, false, L / 2, true)], "La longueur vaut " + L / 2 + " − x (demi-périmètre moins la largeur).")] }); },
],
};




const TR = TRAP, sg = (v) => (v < 0 ? " - " + -v : " + " + v), par = (v) => (v < 0 ? "(" + v + ")" : String(v)), xm = (r) => (r === 0 ? "x" : r > 0 ? "x - " + r : "x + " + -r);
const ANI = " Réponds par exemple « x > 4 », « x <= -3 » ou avec un intervalle.";
const ops = [">", ">=", "<", "<="];
const SX = (op, v) => M("x " + opT[op] + " " + fT(v));
const IQ = {
1: [
() => { const a = R.int(2, 7), x0 = nz(-6, 6), b = nz(-9, 9), op = pk(ops), c = a * x0 + b, I = [ivOp(op, x0)];
return QS("Résous " + M(lin(a, b) + " " + opT[op] + " " + c) + "." + ANI, I, "On retire " + M(fT(b)) + " : " + M(a + "x " + opT[op] + " " + (c - b)) + ". On divise par " + M(a) + " (positif, le sens ne change pas) : " + SX(op, x0) + ", " + M("S = " + SolSet.show(I)) + ".",
{ ctx: "direct", guide: [GN("On retire " + M(fT(b)) + " des deux côtés : " + M(a + "x " + opT[op]) + " ?", c - b, M(c + sg(-b) + " = " + (c - b)) + "."), GSS("On divise par " + M(a) + " (positif : le sens ne change pas). Solutions ?", I, SX(op, x0) + ".")],
traps: [TS([ivOp(flip[op], x0)], "On ne retourne le sens que si on multiplie ou divise par un nombre négatif."), TS([ivOp(op, (c + b) / a)], "Pour faire disparaître " + fS(b) + ", on fait l'opération contraire.")] }); },
() => { const a = -R.int(2, 6), x0 = nz(-6, 6), b = nz(-9, 9), op = pk(ops), c = a * x0 + b, rs = flip[op], I = [ivOp(rs, x0)];
return QS("Résous " + M(lin(a, b) + " " + opT[op] + " " + c) + "." + ANI, I, M(a + "x " + opT[op] + " " + (c - b)) + ". On divise par " + M(a) + ", un nombre négatif : le sens de l'inégalité se retourne. " + SX(rs, x0) + ".",
{ ctx: "negatif", guide: [GN("On retire " + M(fT(b)) + " : " + M(a + "x " + opT[op]) + " ?", c - b, M(c - b) + "."), GSS("On divise par " + M(a) + " (négatif !). Solutions ?", I, "Le sens se retourne : " + SX(rs, x0) + ".")],
traps: [TS([ivOp(op, x0)], "En divisant par " + a + " (négatif), il faut retourner le sens de l'inégalité.")] }); },
() => { const pr = pk([1.5, 2.5, 3.5, 4, 4.5, 6.5, 7]), B = R.int(20, 80), n = Math.floor(B / pr + 1e-9); if (Math.abs(n * pr - B) < 1e-9 || n < 3) return null;
const chf = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", "{,}")), c = pk([["cahiers", "un cahier coûte"], ["billets", "un billet de bus coûte"], ["glaces", "une glace coûte"], ["entrées à la piscine", "une entrée à la piscine coûte"]]) ;
return QN("Avec " + M(B) + " CHF, combien de " + c[0] + " peut-on acheter au maximum si " + c[1] + " " + M(chf(pr)) + " CHF ?", n, M(chf(pr) + " \\cdot n \\le " + B) + " donne " + M("n \\le " + B + " \\div " + chf(pr) + " \\approx " + N(+(B / pr).toFixed(2))) + " : au maximum " + M(n) + " (un nombre entier, arrondi vers le bas).",
{ ctx: "budget", guide: [GN("Inéquation " + M(chf(pr) + " \\cdot n \\le " + B) + ". " + M(B + " \\div " + chf(pr)) + " ≈ ? (au centième)", +(B / pr).toFixed(2), M("\\approx " + N(+(B / pr).toFixed(2))) + "."), GN("Plus grand nombre entier possible ?", n, M(n) + " : on arrondit vers le bas, sinon on dépasse le budget.")],
traps: [TR(n + 1, "Avec " + (n + 1) + " " + c[0] + ", on dépasserait " + B + " CHF : on arrondit vers le bas."), TR(+(B / pr).toFixed(2), "On ne peut acheter qu'un nombre entier.")] }); },
],
2: [
() => { const a = nz(-6, 6), cc = nz(-6, 6), k = a - cc; if (k === 0 || Math.abs(k) === 1 && R.rand() < 0.5) return null; const x0 = nz(-6, 6), b = nz(-9, 9), d = k * x0 + b, op = pk(ops), rs = k < 0 ? flip[op] : op, I = [ivOp(rs, x0)];
return QS("Résous " + M(lin(a, b) + " " + opT[op] + " " + lin(cc, d)) + "." + ANI, I, "On regroupe les " + M("x") + " à gauche : " + M(lin(k, 0) + " " + opT[op] + " " + (d - b)) + ". " + (k < 0 ? "On divise par " + M(k) + " (négatif) : le sens se retourne, " : "On divise par " + M(k) + " : ") + SX(rs, x0) + ".",
{ ctx: "deux-membres", guide: [GN("On regroupe les " + M("x") + " à gauche et les nombres à droite. Coefficient de " + M("x") + " à gauche ?", k, M(a + sg(-cc) + " = " + k) + "."), GN("Membre de droite (constante) ?", d - b, M(d + sg(-b) + " = " + (d - b)) + "."), GSS("Solutions ?", I, (k < 0 ? "Division par un négatif, sens retourné : " : "") + SX(rs, x0) + ".")],
traps: [TS([ivOp(k < 0 ? op : flip[op], x0)], k < 0 ? "Le coefficient " + k + " est négatif : on retourne le sens en divisant." : "Le coefficient " + k + " est positif : le sens ne change pas."), TS([ivOp(rs, (d + b) / k)], "Un terme qui change de membre change de signe.")] }); },
() => { const k = pk([2, 3, 4, 5]), p = nz(-5, 5), m = pk([2, 3]), q = nz(-5, 5), A = k - m, B = m * q + k * p; if (A === 0 || B % A !== 0) return null; const x0 = B / A, op = pk(ops), rs = A < 0 ? flip[op] : op, I = [ivOp(rs, x0)];
return QS("Résous " + M(k + "(" + xm(p) + ") " + opT[op] + " " + m + "(x" + sg(q) + ")") + "." + ANI, I, "On développe : " + M(lin(k, -k * p) + " " + opT[op] + " " + lin(m, m * q)) + ", puis " + M(lin(A, 0) + " " + opT[op] + " " + B) + (A < 0 ? " ; division par " + M(A) + ", sens retourné" : "") + " : " + SX(rs, x0) + ".",
{ ctx: "parentheses", guide: [GN("On développe " + M(k + "(" + xm(p) + ")") + ". Terme constant ?", -k * p, M(lin(k, -k * p)) + "."), GN("On regroupe : " + M(lin(A, 0) + " " + opT[op]) + " ?", B, M(lin(A, 0) + " " + opT[op] + " " + B) + "."), GSS("Solutions ?", I, SX(rs, x0) + ".")],
traps: [TS([ivOp(rs, (m * q + p) / A)], "On multiplie " + k + " par les deux termes de la parenthèse."), TS([ivOp(A < 0 ? op : flip[op], x0)], "Le sens ne se retourne que si on divise par un négatif.")] }); },
() => { const [p, r] = pk([[2, 3], [3, 4], [2, 5], [4, 6], [3, 6]]), L = (p * r) / gcd2(p, r), q = R.int(1, 6), op = pk(ops), A = L / p - L / r; if (A === 0) return null; const x0 = (q * L) / A; if (!Number.isInteger(x0)) return null; const rs = A < 0 ? flip[op] : op, I = [ivOp(rs, x0)];
return QS("Résous " + M("\\frac{x}{" + p + "} - " + q + " " + opT[op] + " \\frac{x}{" + r + "}") + "." + ANI, I, "On multiplie par " + M(L) + " (positif, le sens ne change pas) : " + M((L / p) + "x - " + q * L + " " + opT[op] + " " + (L / r) + "x") + ", donc " + M(lin(A, 0) + " " + opT[op] + " " + q * L) + (A === 1 ? "" : " : " + SX(rs, x0)) + ".",
{ ctx: "fractions", guide: [GN("On multiplie tout par le dénominateur commun (positif). Lequel ?", L, M(L) + "."), GN("On obtient " + M((L / p) + "x - " + q * L + " " + opT[op] + " " + (L / r) + "x") + ". Après regroupement, " + M(lin(A, 0) + " " + opT[op]) + " ?", q * L, M(q * L) + "."), GSS("Solutions ?", I, SX(rs, x0) + ".")],
traps: [TS([ivOp(rs, q / A)], "On multiplie aussi " + q + " par " + L + "."), TS([ivOp(flip[rs], x0)], "Multiplier par " + L + " (positif) ne change pas le sens.")] }); },
],
3: [
() => { const a = -R.int(2, 4), b = nz(-6, 6), lo = R.int(-4, 1), hi = lo + R.int(2, 6), ol = pk(["<", "<="]), oh = pk(["<", "<="]);

const L = a * hi + b, H = a * lo + b, I = [iv(lo, ol === "<=", hi, oh === "<=")];
return QS("Résous " + M(L + " " + opT[oh] + " " + lin(a, b) + " " + opT[ol] + " " + H) + ". Donne l'ensemble des solutions (intervalle).", I, "On retire " + M(fT(b)) + " aux trois membres : " + M((L - b) + " " + opT[oh] + " " + a + "x " + opT[ol] + " " + (H - b)) + ". On divise par " + M(a) + " (négatif) : les deux sens se retournent, " + M(lo + " " + opT[ol] + " x " + opT[oh] + " " + hi) + ", " + M("S = " + SolSet.show(I)) + ".",
{ ctx: "double-negatif", guide: [GN("On retire " + M(fT(b)) + " aux trois membres, puis on divise par " + M(a) + " (les sens se retournent). Borne de gauche de x ?", lo, M(fT(H - b) + " \\div " + par(a) + " = " + lo) + "."), GN("Borne de droite ?", hi, M(fT(L - b) + " \\div " + par(a) + " = " + hi) + "."), GSS("Ensemble des solutions ?", I, M("S = " + SolSet.show(I)) + " (vérifie les crochets).")],
traps: [ol !== oh && TS([iv(lo, oh === "<=", hi, ol === "<=")], "En retournant l'inégalité, chaque borne garde son crochet : regarde quel signe va avec quelle borne."), TS([iv(-hi, false, -lo, false)], "On divise par " + a + " (avec son signe).")] }); },
() => { const fA = R.int(0, 10), pA = R.int(4, 9), fB = R.int(15, 60), pB = R.int(1, pA - 2), t = (fB - fA) / (pA - pB), n = Math.floor(t) + 1;
const c = pk([["salle de sport", "par séance", "séances"], ["cinéma", "par film", "films"], ["piscine", "par entrée", "entrées"], ["location de kayak", "par sortie", "sorties"]]);
return QN(c[0][0].toUpperCase() + c[0].slice(1) + " : formule A, " + (fA ? M(fA) + " CHF d'inscription et " : "") + M(pA) + " CHF " + c[1] + " ; formule B, " + M(fB) + " CHF d'abonnement et " + M(pB) + " CHF " + c[1] + ". À partir de combien de " + c[2] + " la formule B est-elle strictement moins chère ?", n,
M(fB + " + " + pB + "n < " + fA + " + " + pA + "n") + " donne " + M((pA - pB) + "n > " + (fB - fA)) + ", " + M("n > " + N(+t.toFixed(2))) + " : à partir de " + M(n) + " " + c[2] + ".",
{ ctx: "offres", guide: [GN("Inéquation " + M(fB + " + " + pB + "n < " + fA + " + " + pA + "n") + ". On regroupe : " + M((pA - pB) + "n >") + " ?", fB - fA, M(fB + " - " + fA + " = " + (fB - fA)) + "."), GN(M("n >") + " ? (au centième)", +t.toFixed(2), M(N(+t.toFixed(2))) + "."), GN("Plus petit nombre entier qui convient ?", n, M(n) + (Number.isInteger(t) ? " : à " + t + " " + c[2] + " les deux formules coûtent pareil (inégalité stricte)." : "."))],
traps: [TR(Number.isInteger(t) ? t : Math.floor(t), Number.isInteger(t) ? "À " + t + " " + c[2] + ", les deux formules coûtent autant : B n'est pas encore « strictement » moins chère." : "n doit être plus grand que " + String(+t.toFixed(2)).replace(".", ",") + " : on arrondit vers le haut."), TR(Math.ceil((fB + fA) / (pA - pB)), "On soustrait les frais fixes : " + fB + " − " + fA + ".")] }); },
() => { const k = pk([2, 3, 4, -2]), p = nz(-5, 5), q = nz(-8, 8), op = pk(ops), lhsC = k * p, holds = (op === ">" ? lhsC > q : op === ">=" ? lhsC >= q : op === "<" ? lhsC < q : lhsC <= q); if (lhsC === q) return null;
const I = holds ? [[-Infinity, false, Infinity, false]] : [];
return QS("Résous " + M(k + "(x" + sg(p) + ") " + opT[op] + " " + lin(k, q)) + ". (Réponds « aucune » ou « tous » si besoin.)", I, "On développe : " + M(lin(k, lhsC) + " " + opT[op] + " " + lin(k, q)) + ". Les " + M("x") + " s'éliminent : " + M(lhsC + " " + opT[op] + " " + q) + ", " + (holds ? "toujours vrai : tous les nombres sont solutions, " + M("S = \\mathbb{R}") : "toujours faux : aucune solution, " + M("S = \\varnothing")) + ".",
{ ctx: "aucune-tous", guide: [GN("On développe " + M(k + "(x" + sg(p) + ")") + ". Terme constant ?", lhsC, M(lin(k, lhsC)) + "."), GSS("Les termes en " + M("x") + " s'éliminent : il reste " + M(lhsC + " " + opT[op] + " " + q) + ". Solutions (« tous » ou « aucune ») ?", I, holds ? "Vrai pour tout x : " + M("S = \\mathbb{R}") + "." : "Faux pour tout x : " + M("S = \\varnothing") + ".")],
traps: [TS(holds ? [] : [[-Infinity, false, Infinity, false]], holds ? M(lhsC + " " + opT[op] + " " + q) + " est vrai : tous les x conviennent." : M(lhsC + " " + opT[op] + " " + q) + " est faux : aucun x ne convient.")] }); },
],
};

const PROBS = {
ineq: [() => P("Un rectangle a une largeur de x cm et une longueur de (x + 7) cm. Son périmètre ne doit pas dépasser 60 cm, et sa largeur doit valoir au moins 3 cm.", [["a) Périmètre en fonction de x : coefficient de x", 4], ["b) Largeur maximale (cm)", 11.5], ["c) Combien de largeurs entières sont possibles ?", 9]], ["P = 2x + 2(x + 7).", "c) 3 ≤ x ≤ 11,5."], "a) " + M("P = 4x + 14") + " ; b) " + M("4x + 14 \\le 60") + ", " + M("x \\le 11{,}5") + " ; c) " + M("x \\in \\{3, 4, \\ldots, 11\\}") + " : 9 valeurs.")],
sys2: [
() => P("Au marché, 3 kg de pommes et 2 kg de poires coûtent 13 CHF ; 2 kg de pommes et 3 kg de poires coûtent 14,50 CHF.", [["a) Prix d'un kg de pommes (CHF)", 2], ["b) Prix d'un kg de poires (CHF)", 3.5], ["c) Prix de 5 kg de pommes et 1 kg de poires (CHF)", 13.5]],
["Additionne les deux équations : 5p + 5q = 27,5.", "Puis soustrais-les : p − q = −1,5."], "a) 2 CHF ; b) 3,50 CHF ; c) " + M("5 \\cdot 2 + 3{,}5 = 13{,}5") + " CHF."),
() => P("La droite " + M("y = ax + b") + " passe par " + M("A(1 \\,;\\, 5)") + " et " + M("B(4 \\,;\\, -1)") + ".", [["a) a", -2], ["b) b", 7], ["c) Abscisse du point où elle coupe l'axe des x", 3.5]],
["a + b = 5 et 4a + b = −1.", "c) Résous −2x + 7 = 0."], "a) " + M("a = -2") + " ; b) " + M("b = 7") + " ; c) " + M("x = 3{,}5") + "."),
],

sysprob: [
() => { const [cx, txt, n1, l1, n2, l2, tw, lw, lo, hi] = pk([["ferme", "Dans une ferme, il y a des poules et des lapins : on compte # têtes et # pattes.", "poules", 2, "lapins", 4, "têtes", "pattes", [8, 30], [5, 20]],
["parking", "Sur un parking, il y a des voitures et des motos : on compte # véhicules et # roues.", "motos", 2, "voitures", 4, "véhicules", "roues", [5, 25], [10, 40]],
["salle", "Dans une salle, il y a des tabourets à 3 pieds et des chaises à 4 pieds : on compte # sièges et # pieds.", "tabourets", 3, "chaises", 4, "sièges", "pieds", [6, 20], [10, 30]]]);
const a = R.int(lo[0], lo[1]), b = R.int(hi[0], hi[1]), T = a + b, P0 = a * l1 + b * l2;
let i = 0; const q = txt.replace(/#/g, () => [T, P0][i++]);
return Object.assign(P(q, [["a) Nombre de " + n1, a], ["b) Nombre de " + n2, b]],
["Si tous étaient des " + n1 + " : " + T + " · " + l1 + " = " + T * l1 + " " + lw + ".", "Chaque " + n2.replace(/s$/, "") + " ajoute " + (l2 - l1) + " " + lw + " de plus."],
"Avec x " + n1 + " et y " + n2 + " : " + sys("x + y = " + T, l1 + "x + " + l2 + "y = " + P0) + ". Si tous étaient des " + n1 + " : " + M(T * l1) + " " + lw + " ; il en manque " + M(P0 - T * l1) + ", donc " + M("y = " + (P0 - T * l1) + " : " + (l2 - l1) + " = " + b) + " " + n2 + " et " + M("x = " + T + " - " + b + " = " + a) + " " + n1 + "."), { ctx: cx }); },
() => { const [cx, txt, u, mm, tt] = pk([["avion", "Un avion parcourt # km en # h avec le vent dans le dos, et en # h contre le vent.", "km/h", [170, 200, 10], [[4, 5]]],
["bateau", "Un bateau parcourt # km sur une rivière en # h en descendant le courant, et en # h en le remontant.", "km/h", [4, 10, 2], [[2, 3], [3, 4]]],
["kayak", "Une kayakiste parcourt # km en # h en descendant une rivière, et en # h en la remontant.", "km/h", [2, 4, 2], [[2, 3], [1, 2]]]]);
const [t1, t2] = pk(tt), m = mm[0] + mm[2] * R.int(0, Math.floor((mm[1] - mm[0]) / mm[2])), D = m * t1 * t2, s1 = D / t1, s2 = D / t2, v = (s1 + s2) / 2, w = (s1 - s2) / 2, fl = cx === "avion" ? "du vent" : "du courant";
let i = 0; const q = txt.replace(/#/g, () => [N(D), t1, t2][i++]);
return Object.assign(P(q, [["a) Vitesse dans le sens favorable (" + u + ")", s1], ["b) Vitesse dans le sens contraire (" + u + ")", s2], ["c) Vitesse propre (sans " + (cx === "avion" ? "vent" : "courant") + ", " + u + ")", v], ["d) Vitesse " + fl + " (" + u + ")", w]],
["Avec v la vitesse propre et w celle " + fl + " : v + w = " + N(s1).replace(/\\text\{'\}/g, "'") + " et v − w = " + N(s2).replace(/\\text\{'\}/g, "'") + ".", "Additionne les deux équations, puis soustrais-les."],
"a) " + M(N(D) + " : " + t1 + " = " + N(s1)) + " ; b) " + M(N(D) + " : " + t2 + " = " + N(s2)) + " ; " + sys("v + w = " + N(s1), "v - w = " + N(s2)) + " ; c) " + M("2v = " + N(s1 + s2)) + ", " + M("v = " + N(v)) + " " + u + " ; d) " + M("w = " + N(s1) + " - " + N(v) + " = " + N(w)) + " " + u + "."), { ctx: cx }); },
],
sysgraph: [
() => { let a1, b1, f, x0, y0, m0; do { a1 = R.int(1, 5); b1 = R.int(1, 5); f = pk([2, 3]); x0 = R.int(-3, 4); y0 = R.int(-3, 4); m0 = R.int(1, 9); } while (gcd2(a1, b1) !== 1 || m0 === f * b1 || x0 === 0 || y0 === 0);
const c1 = a1 * x0 + b1 * y0, a2 = f * a1, k0 = a2 * x0 + m0 * y0;
return Object.assign(P("On considère " + sys(lhs([a1, b1]) + " = " + c1, a2 + "x + my = k") + " (m et k sont des nombres).", [["a) Pour quel m les deux droites sont-elles parallèles ?", f * b1], ["b) Avec ce m, pour quel k y a-t-il une infinité de solutions ?", f * c1], ["c) Avec m = " + m0 + " et k = " + k0 + " : abscisse x de la solution", x0], ["d) Avec m = " + m0 + " et k = " + k0 + " : ordonnée y de la solution", y0]],
["Parallèles : coefficients de x et de y proportionnels (facteur " + f + ").", "c) Résous le système (par exemple par combinaison)."],
"a) " + M(a2 + " = " + f + " \\cdot " + a1) + ", donc " + M("m = " + f + " \\cdot " + b1 + " = " + f * b1) + " ; b) confondues si aussi " + M("k = " + f + " \\cdot " + pT(c1) + " = " + f * c1) + " ; c) et d) " + sys(lhs([a1, b1]) + " = " + c1, a2 + "x + " + m0 + "y = " + k0) + " donne " + pairT([x0, y0]) + "."), { ctx: "parametre" }); },
() => { const [cx, txt, unit, pAs, pBs] = pk([["operateur", "Deux opérateurs : A coûte # CHF par mois plus # CHF la minute ; B coûte # CHF la minute.", "minutes", [0.05, 0.1], [0.2, 0.25, 0.3]],
["velo", "Location de vélo : l'agence A demande # CHF de frais de dossier plus # CHF de l'heure ; l'agence B demande # CHF de l'heure.", "heures", [2, 3], [5, 6, 7]],
["sport", "Salle de sport : la formule A coûte # CHF par an plus # CHF la séance ; la formule B coûte # CHF la séance.", "séances", [4, 5, 6], [9, 10, 12]]]);
let pA, pB, xe, F; for (let t = 0; t < 50; t++) { pA = pk(pAs); pB = pk(pBs); xe = unit === "minutes" ? 10 * R.int(5, 20) : unit === "heures" ? R.int(3, 8) : R.int(8, 20); F = r6((pB - pA) * xe); if (F >= 4 && Number.isInteger(r6(F * 100))) break; }
const n = unit === "minutes" ? 10 * R.int(3, 25) : unit === "heures" ? R.int(2, 10) : R.int(5, 25), cA = r6(F + pA * n), cB = r6(pB * n);
let i = 0; const q = txt.replace(/#/g, () => N([F, pA, pB][i++]));
return Object.assign(P(q, [["a) Coût de A pour " + n + " " + unit + " (CHF)", cA], ["b) Coût de B pour " + n + " " + unit + " (CHF)", cB], ["c) Nombre de " + unit + " pour lequel les deux coûts sont égaux", xe]],
["Écris deux fonctions affines : A(x) = " + N(F).replace("{,}", ",") + " + " + N(pA).replace("{,}", ",") + "x et B(x) = " + N(pB).replace("{,}", ",") + "x.", "c) Résous A(x) = B(x) : les deux droites se coupent."],
"a) " + M(N(F) + " + " + N(pA) + " \\cdot " + n + " = " + N(cA)) + " CHF ; b) " + M(N(pB) + " \\cdot " + n + " = " + N(cB)) + " CHF ; c) " + M(N(F) + " + " + N(pA) + "x = " + N(pB) + "x") + ", " + M(N(r6(pB - pA)) + "x = " + N(F)) + ", " + M("x = " + xe) + " " + unit + "."), { ctx: cx }); },
],
sys3: [
() => P("Trois amis comparent leurs économies : A et B ont ensemble 70 CHF, B et C 90 CHF, A et C 80 CHF.", [["a) Total des trois (CHF)", 120], ["b) Économies de A", 30], ["c) Économies de B", 40], ["d) Économies de C", 50]], ["Additionne les trois équations : 2(A + B + C) = 240.", "A = total − (B + C)."], "a) 120 ; A = 30, B = 40, C = 50."),
() => P("Une parabole " + M("y = ax^2 + bx + c") + " passe par " + M("(0 \\,;\\, 3)") + ", " + M("(1 \\,;\\, 2)") + " et " + M("(2 \\,;\\, 3)") + ".", [["a) c", 3], ["b) a", 1], ["c) b", -2]], ["c se lit avec x = 0.", "a + b = −1 et 4a + 2b = 0."], M("y = x^2 - 2x + 3") + "."),
],
affine: [
() => P("Un plombier facture un déplacement fixe et un tarif horaire : 2 h coûtent 230 CHF, 5 h coûtent 470 CHF.", [["a) Tarif horaire (CHF)", 80], ["b) Déplacement (CHF)", 70], ["c) Prix pour 3 h 30 (CHF)", 350]], ["Pente : (470 − 230) ÷ 3.", "c) 3,5 h."], "a) 80 ; b) 70 ; c) " + M("80 \\cdot 3{,}5 + 70 = 350") + " CHF."),
() => P("Une bougie de 24 cm brûle régulièrement : elle mesure 18 cm après 2 h.", [["a) Vitesse (cm par heure)", 3], ["b) Hauteur après 5 h (cm)", 9], ["c) Durée totale de combustion (h)", 8]], ["h(t) = 24 − 3t.", "c) h(t) = 0."], "c) " + M("t = 8") + " h."),
],
affzero: [
() => P("Un club propose : formule A, 60 CHF par an plus 5 CHF par entrée ; formule B, 9 CHF par entrée.", [["a) Nombre d'entrées où les deux coûtent pareil", 15], ["b) Coût commun (CHF)", 135], ["c) À partir de combien d'entrées A est-elle strictement moins chère ? (le plus petit entier)", 16]],
["60 + 5x = 9x.", "c) 60 + 5x < 9x."], "a) 15 ; b) 135 CHF ; c) " + M("x > 15") + ", donc dès 16 entrées."),
() => P("Soit " + M("f(x) = 3x - 7") + " et " + M("g(x) = -x + 5") + ".", [["a) Zéro de f (fraction : 7/3)", 7 / 3], ["b) Zéro de g", 5], ["c) Abscisse où f(x) = g(x)", 3]], ["Résous f(x) = 0, puis g(x) = 0.", "c) 3x − 7 = −x + 5."], "a) " + M("\\frac{7}{3}") + " ; b) 5 ; c) " + M("x = 3") + "."),
],
sysineq: [
() => { const [cx, txt, who, Cs, ps, mins] = pk([["sortie", "Pour une sortie, la classe dispose de # CHF. Le car coûte # CHF et l'entrée # CHF par élève. Il faut au moins # élèves pour que la sortie ait lieu.", "élèves", [180, 240, 300], [8, 10, 12, 15], [10, 12]],
["anniversaire", "Pour un anniversaire, Léa dispose de # CHF. La salle coûte # CHF et le repas # CHF par invité. Elle veut inviter au moins # personnes.", "invités", [60, 80, 100], [12, 15, 18, 20], [8, 10]],
["club", "Un club de foot dispose de # CHF pour un tournoi. La location du terrain coûte # CHF et l'inscription # CHF par joueur. Il faut au moins # joueurs.", "joueurs", [100, 150, 200], [6, 8, 10], [11, 14]]]);
let B, C, p, mn, mx; for (let t = 0; t < 80; t++) { C = pk(Cs); p = pk(ps); mn = pk(mins); mx = mn + R.int(4, 14); B = C + p * mx + R.int(0, p - 1); if (Math.floor((B - C) / p) === mx && B % 10 === 0) break; }
mx = Math.floor((B - C) / p); const dw = /^[éiaeou]/.test(who) ? "d'" : "de ", ex = (B - C) % p === 0;
let i = 0; const q = txt.replace(/#/g, () => N([B, C, p, mn][i++]));
return Object.assign(P(q, [["a) Nombre maximal " + dw + who, mx], ["b) Nombre minimal " + dw + who, mn], ["c) Combien de valeurs possibles pour le nombre " + dw + who + " ?", mx - mn + 1]],
[C + " + " + p + "x ≤ " + B + ".", "c) Les entiers de " + mn + " à " + mx + "."],
"a) " + M(C + " + " + p + "x \\le " + N(B)) + ", " + M(p + "x \\le " + (B - C)) + ", " + M("x \\le \\frac{" + (B - C) + "}{" + p + "}" + (ex ? " = " + mx : " \\approx " + N(Math.floor(((B - C) / p) * 10) / 10) + "\\ldots")) + ", donc au plus " + M(mx) + " ; b) " + M(mn) + " ; c) de " + mn + " à " + mx + " : " + M(mx + " - " + mn + " + 1 = " + (mx - mn + 1)) + " valeurs."), { ctx: cx }); },
() => { let Lb, Rb, a, b, d; do { Lb = R.int(-4, 4); Rb = Lb + R.int(3, 8); a = R.int(2, 5); b = R.int(1, 9); d = R.int(1, 9); } while (d - Rb === 0 || a * Lb - b === 0);
const strictL = R.rand() < 0.5, cnt = Rb - Lb + (strictL ? 0 : 1), c1 = a * Lb - b, e = d - Rb;
return Object.assign(P("On cherche les nombres x qui vérifient à la fois " + M(a + "x - " + b + (strictL ? " > " : " \\ge ") + c1) + " et " + M(d + " - x \\ge " + e) + ".", [["a) Borne de gauche (" + (strictL ? "exclue" : "comprise") + ")", Lb], ["b) Borne de droite (comprise)", Rb], ["c) Combien d'entiers vérifient le système ?", cnt]],
[M(a + "x" + (strictL ? " > " : " \\ge ") + (c1 + b)) + " ; " + M("-x \\ge " + (e - d)) + ", donc " + M("x \\le " + Rb) + " (on change le sens en divisant par −1).", "c) Compte les entiers de l'intervalle."],
M(a + "x" + (strictL ? " > " : " \\ge ") + (c1 + b)) + ", " + M("x" + (strictL ? " > " : " \\ge ") + Lb) + " ; " + M("x \\le " + Rb) + " : " + M("S = \\," + (strictL ? "]" : "[") + Lb + " \\,;\\, " + Rb + "]") + " ; " + cnt + " entiers."), { ctx: "algebre" }); },
],
};



SYS2[2].push(() => { const x = R.nz(-5, 6), y = R.nz(-5, 6), s = x + y, d = x - y, w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
if (s === d || s + d === s - d) return SYS2[2][0]();
return QN("Pour résoudre " + M("\\begin{cases} x + y = " + s + " \\\\ x - y = " + d + " \\end{cases}") + ", " + w + " écrit : « j'additionne : " + M("2x = " + s + " - " + par(d) + " = " + (s - d)) + " ». Trouve l'erreur, puis donne la valeur de " + M("x") + ".", x,
"Erreur : en additionnant, les " + M("y") + " s'éliminent et les seconds membres s'<b>additionnent</b> : " + M("2x = " + s + " + " + par(d) + " = " + 2 * x) + ", donc " + M("x = " + x) + ".",
{ ctx: "erreur", guide: [GS("On additionne les deux équations : " + M(s + " + " + par(d)) + " = ? (c'est 2x)", 2 * x, M("2x = " + 2 * x) + "."), GS("x = ?", x, M("x = " + x) + ".")],
traps: [TRAP((s - d) / 2, "C'est le calcul de " + w + " : on additionne aussi les seconds membres.")] }); });



const PLT = (fns, pts = [], o = {}) => FIG.plot(fns, pts, Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6] }, o));
const dC = (v) => String(v).replace(".", ",");
SGRAPH[1].push(
() => { const x0 = R.int(-3, 3), y0 = R.int(-3, 3); if (x0 === y0 || (!x0 && !y0)) return null; const a1 = nz(-3, 3), b1 = nz(-2, 2), a2 = nz(-3, 3), b2 = nz(-2, 2); if (a1 * b2 === a2 * b1) return null;
const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
return QP("Le graphique montre les droites des deux équations du système " + sys(lhs([a1, b1]) + " = " + c1, lhs([a2, b2]) + " = " + c2) + ". Lis sa solution sur le graphique." + PAIR, [x0, y0], "Les deux droites se coupent en " + pairT([x0, y0]) + ". Vérification dans la 1re équation : " + M(a1 + " \\cdot " + pT(x0) + (b1 < 0 ? " - " : " + ") + Math.abs(b1) + " \\cdot " + pT(y0) + " = " + c1) + ".",
{ ctx: "lecture-general", fig: PLT([{ f: (x) => (c1 - a1 * x) / b1 }, { f: (x) => (c2 - a2 * x) / b2, cls: "f-blue" }]), guide: [GN("Repère le point où les deux droites se coupent. Son abscisse (axe horizontal) ?", x0, M("x = " + x0) + "."), GN("Son ordonnée (axe vertical) ?", y0, M("y = " + y0) + "."), GP("Solution « x ; y » ?", [x0, y0], pairT([x0, y0]) + ".")],
traps: [TP([y0, x0], "Un point s'écrit (abscisse ; ordonnée) : x d'abord."), TP([0, c1 / b1], "C'est là qu'une droite coupe l'axe vertical, pas le point commun aux deux droites."), TP([x0, -y0], "Vérifie le signe de l'ordonnée : le point est " + (y0 < 0 ? "sous" : "au-dessus de") + " l'axe horizontal.")] }); },
() => { const [a, b] = pk([[1, 0.5], [2, 1], [2, 0.5], [1, 2], [0.5, 2], [0.5, 1]]), t = R.int(2, 6), H = R.int(2, 6), hA = H + a * t, hB = H + b * t; if (hA > 10 || hB > 10 || !Number.isInteger(hA) || !Number.isInteger(hB)) return null;
return QP("Deux bougies se consument. Le graphique donne leur hauteur (en cm, axe vertical) en fonction du temps (en heures, axe horizontal) : bougie A en trait plein, bougie B en bleu. Après combien d'heures ont-elles la même hauteur, et quelle est cette hauteur ? Réponds « heures ; cm ».", [t, H],
"Les deux droites se coupent au point " + pairT([t, H]) + " : après " + M(t) + " h, les deux bougies mesurent " + M(H) + " cm. (A : " + M(hA) + " cm au départ, B : " + M(hB) + " cm.)",
{ ctx: "bougies", fig: FIG.plot([{ f: (x) => hA - a * x, from: 0, to: hA / a }, { f: (x) => hB - b * x, from: 0, to: hB / b, cls: "f-blue" }], [], { numbers: true, xr: [-1, 11], yr: [-1, 11], squash: 0.85 }), guide: [GN("Repère le point où les deux droites se croisent. Temps (axe horizontal) ?", t, M(t) + " h."), GN("Hauteur à ce moment (axe vertical) ?", H, M(H) + " cm."), GP("Réponse « heures ; cm » ?", [t, H], pairT([t, H]) + ".")],
traps: [TP([H, t], "Le temps se lit sur l'axe horizontal, la hauteur sur l'axe vertical : temps d'abord."), TP([0, hA], "Ça, c'est la hauteur de départ de la bougie A.")] }); },
);
SGRAPH[2].push(
() => { const a = pk([2, -2, 3, -3, 0.5, -0.5]), b = nz(-3, 3); let p; do p = nz(-4, 4); while (p === b || Math.abs(p) === Math.abs(a) || Math.abs(p) < 2);
return QN("La droite tracée a pour équation " + M("y = mx + h") + ". Pour quelle valeur de " + M("k") + " le système formé par cette droite et " + M("y = kx" + (p < 0 ? " - " + -p : " + " + p)) + " n'a-t-il aucune solution ?" + (Number.isInteger(a) ? "" : " (fraction ou décimal accepté)"), a,
"Aucune solution : droites parallèles distinctes, donc même pente. On lit la pente de la droite tracée : en avançant de " + (Number.isInteger(a) ? 1 : 2) + ", elle " + (a > 0 ? "monte" : "descend") + " de " + Math.abs(Number.isInteger(a) ? a : 2 * a) + ", donc " + M("m = " + fT(a)) + " et " + M("k = " + fT(a)) + ". (Les ordonnées à l'origine " + M(b) + " et " + M(p) + " sont différentes : les droites ne sont pas confondues.)",
{ ctx: "pente-lue-parallele", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Aucune solution = droites parallèles = même pente. Lis la pente de la droite tracée : de combien monte-t-elle (négatif si elle descend) quand on avance de " + (Number.isInteger(a) ? "1" : "2") + " ?", Number.isInteger(a) ? a : 2 * a, M(Number.isInteger(a) ? a : 2 * a) + "."), GN("Pente " + M("m") + " (montée ÷ avancée), donc " + M("k") + " = ?", a, M("k = " + fT(a)) + ".")],
traps: [{ v: b, m: "Ça, c'est l'ordonnée à l'origine (h) ; pour des droites parallèles, ce sont les PENTES qui sont égales." }, { v: -a, m: "La droite " + (a > 0 ? "monte" : "descend") + " : sa pente est " + (a > 0 ? "positive" : "négative") + "." }, { v: 1 / a, m: "Pente = montée verticale ÷ avancée horizontale, pas l'inverse." }] }); },
() => { const SL = [-3, -2, -1, 1, 2, 3, 0.5, -0.5]; let L, i, j, X, Y, g = 0;
do { L = [0, 1, 2].map(() => [pk(SL), R.int(-4, 4)]); i = R.int(0, 2); j = (i + R.int(1, 2)) % 3; X = (L[j][1] - L[i][1]) / (L[i][0] - L[j][0]); Y = L[i][0] * X + L[i][1]; g++; }
while (g < 200 && (new Set(L.map((l) => l[0])).size < 3 || new Set(L.map((l) => l[1])).size < 3 || !Number.isInteger(X) || !Number.isInteger(Y) || Math.abs(X) > 4 || Math.abs(Y) > 5 || X === Y || (!X && !Y)));
if (g >= 200) return null; const [i1, j1] = i < j ? [i, j] : [j, i], k = 3 - i1 - j1, eq = (l) => "y = " + lin(l[0], l[1]);
const other = (u, w) => { const x = (L[w][1] - L[u][1]) / (L[u][0] - L[w][0]); return [x, L[u][0] * x + L[u][1]]; };
return QP("Les trois droites tracées ont pour équations " + M("(1)\\ " + eq(L[0])) + ", " + M("(2)\\ " + eq(L[1])) + " et " + M("(3)\\ " + eq(L[2])) + ". Reconnais-les, puis lis la solution du système formé par " + M("(" + (i1 + 1) + ")") + " et " + M("(" + (j1 + 1) + ")") + "." + PAIR, [X, Y],
"La droite " + M("(" + (i1 + 1) + ")") + " coupe l'axe vertical en " + M(L[i1][1]) + ", la droite " + M("(" + (j1 + 1) + ")") + " en " + M(L[j1][1]) + " : elles se coupent en " + pairT([X, Y]) + ".",
{ ctx: "trois-droites", fig: PLT([{ f: (x) => L[0][0] * x + L[0][1] }, { f: (x) => L[1][0] * x + L[1][1], cls: "f-blue" }, { f: (x) => L[2][0] * x + L[2][1], cls: "f-line", dash: true }]), guide: [GN("Pour reconnaître " + M("(" + (i1 + 1) + ")") + " : où coupe-t-elle l'axe vertical (ordonnée à l'origine) ?", L[i1][1], M(L[i1][1]) + " ; elle " + (L[i1][0] > 0 ? "monte" : "descend") + "."), GN("Et " + M("(" + (j1 + 1) + ")") + " ?", L[j1][1], M(L[j1][1]) + " ; elle " + (L[j1][0] > 0 ? "monte" : "descend") + "."), GP("Point d'intersection de ces deux droites « x ; y » ?", [X, Y], pairT([X, Y]) + ".")],
traps: [TP([Y, X], "x d'abord, puis y."), TP(other(i1, k), "Ça, c'est l'intersection de (" + (i1 + 1) + ") avec (" + (k + 1) + ") : vérifie quelle droite est laquelle."), TP(other(j1, k), "Ça, c'est l'intersection de (" + (j1 + 1) + ") avec (" + (k + 1) + ") : vérifie quelle droite est laquelle.")] }); },
);
SGRAPH[3].push(
() => { const SL = [1, -1, 3, -3]; let a, c, b, d, x0, y0, g = 0;
do { a = pk(SL); c = pk(SL); b = R.int(-4, 4); d = R.int(-4, 4); x0 = (d - b) / (a - c); y0 = a * x0 + b; g++; } while (g < 200 && (a === c || Number.isInteger(x0) || !Number.isInteger(2 * x0) || !Number.isInteger(2 * y0) || Math.abs(x0) > 4 || Math.abs(y0) > 4.5));
if (g >= 200) return null;
return QP("Le graphique montre les deux droites d'un système. Leur point d'intersection est entre les lignes du quadrillage (demi-unités). Lis la solution du système." + PAIR + " (Nombres décimaux acceptés.)", [x0, y0], "Les droites se coupent à mi-chemin entre deux lignes verticales : " + M("x = " + dC(x0).replace(",", "{,}")) + " ; " + (Number.isInteger(y0) ? "sur une ligne horizontale" : "à mi-chemin entre deux lignes horizontales") + " : " + M("y = " + dC(y0).replace(",", "{,}")) + ".",
{ ctx: "demi-unites", canon: dC(x0) + " ; " + dC(y0), fig: PLT([{ f: (x) => a * x + b }, { f: (x) => c * x + d, cls: "f-blue" }]), guide: [GN("Abscisse du point d'intersection (au milieu entre deux graduations : ajoute 0,5 à la plus petite) ?", x0, M(dC(x0).replace(",", "{,}")) + "."), GN("Ordonnée ?", y0, M(dC(y0).replace(",", "{,}")) + "."), GP("Solution « x ; y » ?", [x0, y0], M("(" + dC(x0).replace(",", "{,}") + " \\,;\\, " + dC(y0).replace(",", "{,}") + ")") + ".")],
traps: [TP([y0, x0], "x d'abord, puis y."), TP([Math.floor(x0), Math.floor(y0)], "Le point n'est pas sur un nœud du quadrillage : il est à mi-chemin (0,5)."), TP([Math.ceil(x0), Math.ceil(y0)], "Le point n'est pas sur un nœud du quadrillage : il est à mi-chemin (0,5).")] }); },
() => { const x0 = nz(-3, 3), y0 = nz(-3, 3); let a, c; if (Math.abs(x0) === Math.abs(y0)) return null; do { a = nz(-3, 3); c = nz(-3, 3); } while (a === c); const b = y0 - a * x0, d = y0 - c * x0, e = pk([2, 3, -2, 4]), k = y0 - e * x0; if (Math.abs(b) > 6 || Math.abs(d) > 6 || Math.abs(k) < 2) return null;
return QN("Lis sur le graphique le point d'intersection des deux droites tracées. Pour quelle valeur de " + M("k") + " la droite " + M("y = " + e + "x + k") + " passe-t-elle aussi par ce point (trois droites concourantes) ?", k, "Point commun lu : " + pairT([x0, y0]) + ". La 3e droite y passe : " + M(y0 + " = " + e + " \\cdot " + pT(x0) + " + k") + ", donc " + M("k = " + k) + ".",
{ ctx: "concourantes-lues", fig: PLT([{ f: (x) => a * x + b }, { f: (x) => c * x + d, cls: "f-blue" }]), guide: [GN("Abscisse du point d'intersection ?", x0, M(x0) + "."), GN("Son ordonnée ?", y0, M(y0) + "."), GN("Remplace dans " + M("y = " + e + "x + k") + " : " + M("k") + " = ?", k, M("k = " + y0 + " - " + e + " \\cdot " + pT(x0) + " = " + k) + ".")],
traps: [{ v: y0 + e * x0, m: "k = y − " + e + "x : attention au signe." }, { v: x0 - e * y0, m: "Tu as inversé x et y : le point est (" + x0 + " ; " + y0 + ")." }, { v: y0, m: "k n'est pas l'ordonnée du point : la droite a une pente " + e + "." }] }); },
);

AFF[1].push(
() => { const a = pk([1, -1, 2, -2, 3, -3]), b = R.pick([-4, -3, -2, 2, 3, 4]);
return QN("La droite représente une fonction affine " + M("f(x) = ax + b") + ". Lis son ordonnée à l'origine " + M("b") + ".", b, "L'ordonnée à l'origine est la hauteur où la droite coupe l'axe vertical : " + M("b = f(0) = " + b) + ".",
{ ctx: "b-lu", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Où la droite coupe-t-elle l'axe VERTICAL ? (valeur lue sur cet axe)", b, M(b) + ".")],
traps: [{ v: -b / a, m: "Ça, c'est là où la droite coupe l'axe horizontal (le zéro). L'ordonnée à l'origine se lit sur l'axe vertical." }, { v: a, m: "Ça, c'est la pente. L'ordonnée à l'origine est la hauteur du point d'abscisse 0." }, { v: -b, m: "Le point est " + (b < 0 ? "sous" : "au-dessus de") + " l'axe horizontal : vérifie le signe." }] }); },
() => { const a = pk([1, -1, 2, -2, 3, -3, 0.5, -0.5]), b = R.int(-3, 3), xs = [-4, -3, -2, 2, 3, 4].filter((x) => { const v = a * x + b; return Number.isInteger(v) && Math.abs(v) >= 2 && Math.abs(v) <= 6 && Math.abs(v) !== Math.abs(x); }); if (!xs.length) return null; const k = pk(xs), v = a * k + b;
return QN("La droite représente une fonction affine " + M("f") + ". Lis " + M("f(" + k + ")") + " sur le graphique.", v, "Au-dessus (ou au-dessous) de " + M("x = " + k) + ", la droite est à la hauteur " + M(v) + " : " + M("f(" + k + ") = " + v) + ".",
{ ctx: "image-lue", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Repère " + M(k) + " sur l'axe horizontal, va verticalement jusqu'à la droite. Hauteur du point ?", v, M(v) + ".")],
traps: [{ v: k, m: "f(" + k + ") se lit sur l'axe vertical : c'est la hauteur du point, pas son abscisse." }, { v: -v, m: "Le point est " + (v < 0 ? "sous" : "au-dessus de") + " l'axe horizontal." }, { v: a * -k + b, m: "Ça, c'est f(" + -k + ") : " + k + " est " + (k < 0 ? "à gauche" : "à droite") + " de l'axe vertical." }] }); },
);
AFF[2].push(
() => { const a = pk([2, -2, 3, -3, 1, -1]), b = R.pick([-4, -3, -2, 2, 3, 4]);
return QX("La droite représente une fonction affine " + M("f") + ". Lis sa pente et son ordonnée à l'origine, puis écris " + M("f(x)") + ".", linP(a, b), "La droite coupe l'axe vertical en " + M(b) + " (" + M("b = " + b) + ") ; en avançant de 1, elle " + (a > 0 ? "monte" : "descend") + " de " + Math.abs(a) + " (" + M("a = " + a) + ") : " + M("f(x) = " + lin(a, b)) + ".",
{ ctx: "expression-lue", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Ordonnée à l'origine " + M("b") + " (lue sur l'axe vertical) ?", b, M(b) + "."), GN("Pente " + M("a") + " : de combien la droite monte-t-elle (négatif si elle descend) quand on avance de 1 ?", a, M(a) + "."), GX(M("f(x)") + " = ?", linP(a, b), M("f(x) = " + lin(a, b)) + ".")],
traps: [TX(linP(b, a), "La pente multiplie x ; l'ordonnée à l'origine est le terme constant."), TX(linP(-a, b), "La droite " + (a > 0 ? "monte" : "descend") + " : la pente est " + (a > 0 ? "positive" : "négative") + "."), TX(linP(a, -b), "Vérifie le signe de b : la droite coupe l'axe vertical " + (b < 0 ? "sous" : "au-dessus de") + " l'origine.")] }); },
() => { const q = pk([2, 3]), p = pk(q === 2 ? [1, -1, 3, -3, 5, -5] : [1, -1, 2, -2, 4, -4]), x1 = R.int(-3, 0), y1 = R.int(-3, 2), a = p / q, b = y1 - a * x1;
if (Math.abs(y1 + p) > 6 || Math.abs(y1 + 2 * p) > 7 && x1 + 2 * q <= 6) return null;
return QN("Lis la pente de la droite tracée (fraction acceptée). Aide : cherche deux points de la droite placés exactement sur des nœuds du quadrillage.", a, "La droite passe par " + pairT([x1, y1]) + " et " + pairT([x1 + q, y1 + p]) + " : en avançant de " + M(q) + ", elle " + (p > 0 ? "monte" : "descend") + " de " + M(Math.abs(p)) + ". Pente " + M("\\frac{" + p + "}{" + q + "} = " + fT(a)) + ".",
{ ctx: "pente-fraction", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Trouve deux nœuds du quadrillage sur la droite. De combien avance-t-on horizontalement de l'un à l'autre (le plus petit écart) ?", q, M(q) + "."), GN("De combien monte-t-on (négatif si on descend) ?", p, M(p) + "."), GN("Pente = montée ÷ avancée ?", a, M(fT(a)) + ".")],
traps: [{ v: q / p, m: "Pente = variation verticale ÷ variation horizontale (pas l'inverse)." }, { v: -a, m: "La droite " + (p > 0 ? "monte" : "descend") + " : la pente est " + (p > 0 ? "positive" : "négative") + "." }, { v: p, m: "Divise la montée par l'avancée (" + q + ")." }] }); },
);
AFF[3].push(
() => { const x0 = nz(-3, 3); let a, c; do { a = nz(-3, 3); c = nz(-3, 3); } while (a === c); const y0 = R.int(-3, 3), b = y0 - a * x0, d = y0 - c * x0; if (Math.abs(b) > 7 || Math.abs(d) > 7 || Math.abs(x0) === Math.abs(y0)) return null;
const op = pk([">", "<", ">=", "<="]), up = op[0] === ">", OP = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" }, flip = { ">": "<", "<": ">", ">=": "<=", "<=": ">=" }, res = (a > c) === up ? op.replace("<", ">") : flip[op.replace("<", ">")];

return QI("On a tracé les droites représentant " + M("f") + " (trait plein) et " + M("g") + " (pointillé). Résous graphiquement " + M("f(x) " + OP[op] + " g(x)") + ". Réponds par une inégalité, par exemple « x > 2 ».", res, x0,
"Les droites se coupent en " + M("x = " + x0) + ". La droite de " + M("f") + " est " + (up ? "au-dessus" : "en dessous") + " de celle de " + M("g") + " " + (res[0] === ">" ? "à droite" : "à gauche") + " de ce point : " + M("x " + OP[res] + " " + x0) + ".",
{ ctx: "f-sup-g-droites", fig: PLT([{ f: (x) => a * x + b }, { f: (x) => c * x + d, cls: "f-line", dash: true }]), guide: [GN("Abscisse du point d'intersection ?", x0, M(x0) + "."), GI("De quel côté de ce point le trait plein est-il " + (up ? "au-dessus" : "en dessous") + " du pointillé ? Solution :", res, x0, M("x " + OP[res] + " " + x0) + ".")],
traps: [TI(res, y0, "La borne est l'abscisse du point d'intersection (" + x0 + "), pas son ordonnée."), TI(flip[res], y0, "La borne est l'abscisse du point d'intersection (" + x0 + "), pas son ordonnée."), TI(res, -x0, "Vérifie le signe de l'abscisse du point d'intersection.")] }); },
() => { const p = pk([1, -1, 3, -3, 5, -5]), x1 = pk([-3, -1, 1]), y1 = R.int(-3, 2), a = p / 2, b = y1 - a * x1; if (Math.abs(b) > 5 || Math.abs(y1 + p) > 6) return null;
return QX("La droite représente une fonction affine " + M("f") + ". Son ordonnée à l'origine est entre deux graduations. Lis deux points de la droite placés sur des nœuds du quadrillage, puis écris " + M("f(x)") + " (fractions acceptées).", linP(a, b), "La droite passe par " + pairT([x1, y1]) + " et " + pairT([x1 + 2, y1 + p]) + " : pente " + M("a = \\frac{" + p + "}{2}") + ". Puis " + M("b = " + y1 + " - " + pT(a) + " \\cdot " + pT(x1) + " = " + fT(b)) + " : " + M("f(x) = " + lin(a, b)) + ".",
{ ctx: "expression-fraction", fig: PLT([{ f: (x) => a * x + b }]), guide: [GN("Pente : en avançant de 2, de combien la droite monte-t-elle (négatif si elle descend) ? Divise par 2 :", a, M("a = " + fT(a)) + "."), GN("Ordonnée à l'origine " + M("b") + " (à mi-chemin entre deux graduations, ou calcule-la avec un point) ?", b, M("b = " + fT(b)) + "."), GX(M("f(x)") + " = ?", linP(a, b), M("f(x) = " + lin(a, b)) + ".")],
traps: [TX(linP(2 / p, b), "Pente = variation verticale ÷ variation horizontale (pas l'inverse)."), TX(linP(a, Math.round(b)), "L'ordonnée à l'origine n'est pas entière : elle est à mi-chemin entre deux graduations."), TX(linP(-a, b), "Vérifie si la droite monte ou descend.")] }); },
);

IQ[2].push(() => { const a = R.int(2, 6), x0 = nz(-6, 6), b = nz(-9, 9), op = pk(ops), c = -a * x0 + b, rs = flip[op], I = [ivOp(rs, x0)], w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return QS(w + " résout " + M(lin(-a, b) + " " + opT[op] + " " + c) + " : « " + M("-" + a + "x " + opT[op] + " " + (c - b)) + ", je divise par " + M("-" + a) + " : " + SX(op, x0) + " ». Trouve l'erreur, puis donne les solutions." + ANI, I,
"Erreur : en divisant (ou multipliant) par un nombre <b>négatif</b>, on retourne le sens de l'inégalité. " + M("-" + a + "x " + opT[op] + " " + (c - b)) + " donne " + SX(rs, x0) + ". Contrôle avec " + M("x = " + (x0 + (rs[0] === ">" ? 1 : -1))) + " : " + M(lin(-a, b) + " = " + (-a * (x0 + (rs[0] === ">" ? 1 : -1)) + b)) + ", ça marche.",
{ ctx: "erreur", guide: [GN("On retire " + M(fT(b)) + " des deux côtés : " + M("-" + a + "x " + opT[op]) + " ?", c - b, M(c + sg(-b) + " = " + (c - b)) + "."), GSS("On divise par " + M("-" + a) + " (négatif : le sens se retourne). Solutions ?", I, SX(rs, x0) + ".")],
traps: [TS([ivOp(op, x0)], "C'est la réponse de " + w + " : il a oublié de retourner le sens en divisant par " + M("-" + a) + ".")] }); });






const CH = (q, k, n, sol, o) => Object.assign(QN(q + "<br>Écris son numéro.", k, sol, o), { choix: n, shownOk: true });

const verif = () => { let a, b, c, e, x, y; do { x = nz(-5, 6); y = nz(-5, 6); a = nz(-4, 5); b = nz(-4, 5); c = nz(-4, 5); e = nz(-4, 5); } while (a * e - b * c === 0 || x === y);
const r1 = a * x + b * y, r2 = c * x + e * y, cands = [[x, y], [y, x], [x, y + pk([-2, -1, 1, 2])]].filter((p, i, t) => t.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i);
const ok1 = (p) => a * p[0] + b * p[1] === r1, ok2 = (p) => c * p[0] + e * p[1] === r2;
if (cands.length < 3 || cands.slice(1).some((p) => ok1(p) && ok2(p))) return null;
const L = cands.map((p, i) => [p, i]).sort(() => R.rand() - 0.5), k = L.findIndex((t) => t[1] === 0) + 1;
return CH("Lequel de ces couples " + M("(x \\,;\\, y)") + " est solution du système " + sys(lhs([a, b]) + " = " + r1, lhs([c, e]) + " = " + r2) + " ?" + L.map((t, i) => "<br>(" + (i + 1) + ") " + pairT(t[0])).join(""), k, 3,
"Réponse (" + k + ") : " + pairT([x, y]) + " vérifie les deux équations : " + M(lhs([a, b]).replace(/x/g, "\\cdot " + pT(x)).replace(/y/g, "\\cdot " + pT(y)).replace(/^\\cdot /, "").replace(/([+-] )\\cdot /g, "$1") + " = " + r1) + " et la 2e de même. Un couple qui ne vérifie qu'UNE équation n'est pas solution.",
{ ctx: "verif", guide: [GN("Remplace " + M("x") + " et " + M("y") + " dans les DEUX équations. Numéro du couple qui les vérifie toutes les deux ?", k, "(" + k + ").")],
traps: L.map((t, i) => (t[1] === 0 ? null : { v: i + 1, m: "(" + (i + 1) + ") : " + (ok1(t[0]) || ok2(t[0]) ? "ce couple ne vérifie qu'une des deux équations." : t[1] === 1 ? "x et y sont inversés : vérifie dans les deux équations." : "ce couple ne vérifie pas les équations.") })).filter(Boolean) }); };

const substX = () => { const x = nz(-6, 7), y = nz(-5, 6), a = nz(-4, 4), b = x - a * y, c = nz(-4, 5), e = nz(-4, 5), r = c * x + e * y;
if (c * a + e === 0 || Math.abs(c * a + e) === 1 || (a === 1 && b === 0)) return null;
return QP("Résous par substitution : " + sys("x = " + lin(a, b).replace(/x/g, "y"), lhs([c, e]) + " = " + r) + "." + PAIR, [x, y],
"On remplace " + M("x") + " dans la 2e équation : " + M((c * a + e) + "y " + (c * b < 0 ? "- " + -c * b : "+ " + c * b) + " = " + r) + ", donc " + M("y = " + y) + ", puis " + M("x = " + x) + ".",
{ ctx: "subst-x", guide: [GN("On remplace " + M("x") + " par " + M(lin(a, b).replace(/x/g, "y")) + " dans la 2e équation : " + M((c * a + e) + "y = " + (r - c * b)) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Puis " + M("x") + " ; réponse « x ; y » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord, puis y."), TP([a * y - b, y], "Attention au signe en calculant x.")] }); };
const subst2 = () => { const x = nz(-6, 7), y = nz(-5, 6), b = nz(-8, 8), c = nz(-6, 7), e = nz(-9, 9), r1 = x - b * y, r2 = c * x + e * y;
if (Math.abs(c) < 2 || c * b + e === 0 || Math.abs(c * b + e) === 1) return null;
return QP("Résous par substitution : " + sys(lhs([c, e]) + " = " + r2, lhs([1, -b]) + " = " + r1) + "." + PAIR, [x, y],
"On isole " + M("x") + " dans la 2e : " + M("x = " + r1 + (b < 0 ? " - " + -b : " + " + b) + "y") + ". Dans la 1re : " + M((c * b + e) + "y = " + (r2 - c * r1)) + ", " + M("y = " + y) + ", puis " + M("x = " + x) + ".",
{ ctx: "subst-isoler", guide: [GN("Isole " + M("x") + " dans la 2e équation et remplace dans la 1re : " + M((c * b + e) + "y = " + (r2 - c * r1)) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Réponse « x ; y » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "x d'abord, puis y."), TP([x, -y], "En isolant x, le terme en y change de côté et de signe.")] }); };

const special = () => { const a = nz(-5, 6), b = nz(-6, 6), r = nz(-9, 9), k = pk([2, 3, 4, -2]), kind = pk([0, 1, 2]);
if (a === b || Math.abs(a) === Math.abs(b)) return null;
let c, e, r2; if (kind === 2) { c = nz(-6, 6); e = nz(-6, 6); if (a * e - b * c === 0) return null; r2 = nz(-9, 9); } else { c = k * a; e = k * b; r2 = kind === 1 ? k * r : k * r + pk([-3, -1, 1, 2, 5]); }
const ans = kind === 2 ? 1 : kind === 0 ? 2 : 3, sol0 = ["", "Une seule solution : les coefficients ne sont pas proportionnels (" + M(a + " \\cdot " + pT(e) + " \\ne " + pT(b) + " \\cdot " + pT(c)) + ") ; les droites sont sécantes.",
"Aucune solution : la 2e équation est la 1re multipliée par " + M(pT(k)) + " à gauche, mais pas à droite (" + M(pT(k) + " \\cdot " + pT(r) + " = " + k * r + " \\ne " + r2) + ") : on arrive à « 0 = " + (r2 - k * r) + " », impossible. Droites parallèles (distinctes).",
"Une infinité de solutions : la 2e équation est la 1re multipliée par " + M(pT(k)) + " ; on arrive à « 0 = 0 ». Droites confondues."][ans];
return CH("Combien de solutions a le système " + sys(lhs([a, b]) + " = " + r, lhs([c, e]) + " = " + r2) + " ? Que représente-t-il graphiquement ?<br>(1) une seule solution : deux droites sécantes<br>(2) aucune solution : deux droites parallèles<br>(3) une infinité de solutions : deux droites confondues", ans, 3, "Réponse (" + ans + ") : " + sol0,
{ ctx: "special", guide: [GN("Compare les coefficients : la 2e équation est-elle la 1re multipliée par un même nombre (à gauche ? à droite ?) Numéro ?", ans, "(" + ans + ").")],
traps: [1, 2, 3].filter((v) => v !== ans).map((v) => ({ v, m: v === 1 ? "Les coefficients de x et y sont proportionnels : les droites ont la même pente." : v === 2 ? "Les membres de droite suivent aussi le même facteur : c'est la même droite." : "Les membres de droite ne suivent pas le même facteur : droites parallèles distinctes." })) }); };



const sommeDiff = () => { const x = nz(-30, 25), y = nz(-30, 25); if (x <= y || x + y === 0 || x - y === x + y) return null;
return QP("La somme de deux nombres relatifs est égale à " + M(x + y) + ". La différence entre le premier et le second est égale à " + M(x - y) + ". Quels sont ces deux nombres ? Réponds « premier ; second ».", [x, y],
sys("x + y = " + (x + y), "x - y = " + (x - y)) + " : en additionnant, " + M("2x = " + 2 * x) + ", " + M("x = " + x) + " ; puis " + M("y = " + (x + y) + " - " + pT(x) + " = " + y) + ".",
{ ctx: "somme-diff", guide: [GN("Avec " + M("x + y = " + (x + y)) + " et " + M("x - y = " + (x - y)) + ", en additionnant : " + M("2x") + " = ?", 2 * x, M("2x = " + 2 * x) + "."), GP("Réponse « premier ; second » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "Le premier moins le second vaut " + (x - y) + " : le premier est le plus grand."), TP([(x + y) / 2, (x + y) / 2], "Les deux nombres ne sont pas égaux : leur différence vaut " + (x - y) + ".")] }); };

const tirelire = () => { const [v1, v2] = pk([[2, 5], [1, 2], [2, 5], [5, 10]]), n1 = R.int(20, 90), n2 = R.int(15, 70), n = n1 + n2, s = v1 * n1 + v2 * n2;
return QP("Dans ma tirelire, il y a " + M(n) + " pièces, toutes de " + v1 + " fr. ou de " + v2 + " fr., pour une somme de " + M(s) + " fr. Combien ai-je de pièces de " + v1 + " fr., puis de " + v2 + " fr. ? Réponds « pièces de " + v1 + " ; pièces de " + v2 + " ».", [n1, n2],
sys("x + y = " + n, v1 + "x + " + v2 + "y = " + s) + " : on remplace " + M("x = " + n + " - y") + " : " + M(v1 * n + " + " + (v2 - v1) + "y = " + s) + ", " + M("y = " + n2) + ", " + M("x = " + n1) + ".",
{ ctx: "tirelire", guide: [GN("Avec " + M("x") + " pièces de " + v1 + " et " + M("y") + " de " + v2 + " : " + M("x + y = " + n) + " et " + M(v1 + "x + " + v2 + "y = " + s) + ". En remplaçant " + M("x = " + n + " - y") + ", " + M((v2 - v1) + "y = " + (s - v1 * n)) + ". " + M("y") + " = ?", n2, M("y = " + n2) + "."), GP("Réponse « pièces de " + v1 + " ; pièces de " + v2 + " » ?", [n1, n2], pairT([n1, n2]) + ".")],
traps: [TP([n2, n1], "Dans l'ordre demandé : les pièces de " + v1 + " fr. d'abord.")] }); };

const echange = () => { const [o1, o2, u1, u2] = pk([["pains au chocolat", "croissants", "un pain au chocolat", "un croissant"], ["sandwichs", "jus de fruits", "un sandwich", "un jus de fruits"], ["cahiers", "classeurs", "un cahier", "un classeur"]]), pa = pk([2.5, 3, 2, 3.5, 4]), pb = pa - pk([0.5, 1]), a = R.int(6, 12), b = R.int(3, a - 2), d = (a - b) * (pa - pb);
const w = who(), t1 = r6(a * pa + b * pb);
return QP(w + " commande " + a + " " + o1 + " et " + b + " " + o2 + " et paie " + M(N(t1)) + " fr. Puis " + w + " se ravise et demande l'inverse : " + b + " " + o1 + " et " + a + " " + o2 + ". Le vendeur lui rend " + M(N(d)) + " fr. Quel est le prix d'" + u1 + ", puis d'" + u2 + " (en fr.) ? Réponds « prix 1 ; prix 2 ».", [pa, pb],
sys(a + "x + " + b + "y = " + N(t1), b + "x + " + a + "y = " + N(r6(t1 - d))) + " : en additionnant, " + M((a + b) + "(x + y) = " + N(r6(2 * t1 - d))) + ", " + M("x + y = " + N(r6(pa + pb))) + " ; en soustrayant, " + M((a - b) + "(x - y) = " + N(d)) + ", " + M("x - y = " + N(r6(pa - pb))) + ". Donc " + M("x = " + N(pa)) + " et " + M("y = " + N(pb)) + ".",
{ ctx: "echange", guide: [GN("Combien coûte la deuxième commande ?", r6(t1 - d), M(N(t1) + " - " + N(d) + " = " + N(r6(t1 - d))) + " fr."), GN("En additionnant les deux équations : " + M((a + b) + "(x + y)") + " = " + N(r6(2 * t1 - d)) + ". Que vaut " + M("x + y") + " ?", r6(pa + pb), M(N(r6(pa + pb)))), GP("Réponse « prix 1 ; prix 2 » ?", [pa, pb], pairT([pa, pb]) + ".")],
traps: [TP([pb, pa], "Dans l'ordre demandé."), TP([r6(t1 / (a + b)), r6(t1 / (a + b))], "Les deux articles n'ont pas le même prix.")] }); };

const poches = () => { const y = R.int(8, 30), m = pk([2, 3]), g = pk([4, 5, 6, 8]), x = m * (y + g) + g, d = x - y; const [A, B] = pk([["Xavier", "Yuri"], ["Lina", "Noé"], ["Inès", "Sam"]]);
return QP(A + " a dans ses poches " + d + " fr. de plus que " + B + ". Si " + A + " donne " + g + " fr. à " + B + ", " + A + " aura exactement " + (m === 2 ? "deux" : "trois") + " fois plus d'argent que " + B + ". Combien a chacun ? Réponds « " + A + " ; " + B + " ».", [x, y],
sys("x = y + " + d, "x - " + g + " = " + m + "(y + " + g + ")") + " : " + M("y + " + d + " - " + g + " = " + m + "y + " + m * g) + ", " + M((m - 1) + "y = " + (d - g - m * g)) + ", " + M("y = " + y) + ", " + M("x = " + x) + ". Contrôle : " + (x - g) + " = " + m + " · " + (y + g) + ".",
{ ctx: "poches", guide: [GN("Avec " + M("x") + " (" + A + ") et " + M("y") + " (" + B + ") : " + M("x = y + " + d) + " et " + M("x - " + g + " = " + m + "(y + " + g + ")") + ". En remplaçant, " + M((m - 1 === 1 ? "" : m - 1) + "y = " + (d - g - m * g)) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Réponse « " + A + " ; " + B + " » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "Dans l'ordre demandé : " + A + " d'abord."), TP([m * (y + g) + g - 2 * g, y], "Après le don, " + A + " a " + g + " fr. de moins ET " + B + " " + g + " fr. de plus.")] }); };

const nombres3 = () => { const x = nz(-12, 15), y = nz(-12, 15), a = pk([2, 3, 4]), b = pk([3, 5, 2]); if (a === b || x === y) return null; const s = a * x + b * y, d = x - y;
return QP("Le " + (a === 2 ? "double" : a === 3 ? "triple" : "quadruple") + " d'un premier nombre augmenté du " + (b === 2 ? "double" : b === 3 ? "triple" : "quintuple") + " d'un second vaut " + M(s) + ". La différence entre le premier et le second vaut " + M(d) + ". Quels sont ces nombres ? Réponds « premier ; second ».", [x, y],
sys(a + "x + " + b + "y = " + s, "x - y = " + d) + " : " + M("x = y " + (d < 0 ? "- " + -d : "+ " + d)) + ", " + M((a + b) + "y " + (a * d < 0 ? "- " + -a * d : "+ " + a * d) + " = " + s) + ", " + M("y = " + y) + ", " + M("x = " + x) + ".",
{ ctx: "nombres", guide: [GN("Isole " + M("x = y " + (d < 0 ? "- " + -d : "+ " + d)) + " et remplace : " + M((a + b) + "y = " + (s - a * d)) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Réponse « premier ; second » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "Dans l'ordre : le premier d'abord."), TP([x, -y], "Vérifie le signe : " + M("x - y = " + d) + ".")] }); };


const verifParam = () => { const x0 = nz(-4, 5), y0 = nz(-4, 5), a = nz(-5, 6), b = nz(-5, 6), m = nz(-4, 5), e = nz(-3, 4); if (Math.abs(x0) === 1 || a === m) return null;
const c = a * x0 + b * y0, d = m * x0 + e * y0;
return QP("Le couple " + pairT([x0, y0]) + " est solution du système " + sys("a x " + (b < 0 ? "- " + (b === -1 ? "" : -b) : "+ " + (b === 1 ? "" : b)) + "y = " + c, "m x " + (e < 0 ? "- " + (e === -1 ? "" : -e) : "+ " + (e === 1 ? "" : e)) + "y = " + d) + ". Trouve " + M("a") + " et " + M("m") + ". Réponds « a ; m ».", [a, m],
"On remplace " + M("x = " + x0) + " et " + M("y = " + y0) + " : " + M(pT(x0) + "a " + (b * y0 < 0 ? "- " + -b * y0 : "+ " + b * y0) + " = " + c) + ", donc " + M("a = " + a) + " ; " + M(pT(x0) + "m " + (e * y0 < 0 ? "- " + -e * y0 : "+ " + e * y0) + " = " + d) + ", donc " + M("m = " + m) + ".",
{ ctx: "verif-param", guide: [GN("Dans la 1re équation, remplace " + M("x") + " et " + M("y") + " : " + M(pT(x0) + "a = " + (c - b * y0)) + ". " + M("a") + " = ?", a, M("a = " + a) + "."), GP("De même dans la 2e ; réponse « a ; m » ?", [a, m], pairT([a, m]) + ".")],
traps: [TP([m, a], "Dans l'ordre : a d'abord."), TP([c / x0, d / x0], "Il faut d'abord retirer le terme en y avant de diviser par x.")] }); };
SYS2[1].push(verif, substX);
SYS2[3].push(verifParam);
SYS2[2].push(subst2, special);
SPROB[1].push(sommeDiff, tirelire);
SPROB[2].push(echange);
SPROB[3].push(poches, nombres3);







const lectureGraphe = () => { let x0, y0, a, c, b, d; do { x0 = nz(-4, 4); y0 = nz(-4, 4); a = pk([-2, -1, 1, 2, 3]); c = pk([-3, -2, -1, 1, 2]); b = y0 - a * x0; d = y0 + c * x0; } while (a === -c || x0 === y0 || Math.abs(b) > 7 || Math.abs(d) > 7 || b === 0 || d === 0);

const e2 = (c === 1 ? "" : c === -1 ? "-" : c) + "x + y = " + d;
return QP("Le graphique montre les droites d'équations " + M("y = " + lin(a, b)) + " et " + M(e2) + ". Lis la solution du système " + sys("y = " + lin(a, b), e2) + " sur le graphique." + PAIR, [x0, y0],
"La solution est le point d'intersection des deux droites, lu sur le quadrillage : " + pairT([x0, y0]) + ". Contrôle : " + M(y0 + " = " + pT(a) + " \\cdot " + pT(x0) + (b < 0 ? " - " + -b : " + " + b)) + " et " + M(pT(c) + " \\cdot " + pT(x0) + " + " + pT(y0) + " = " + d) + ".",
{ ctx: "lecture-graphe", co: [11], fig: FIG.plot([{ f: (x) => a * x + b }, { f: (x) => -c * x + d }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "deux droites dans un repère" }),
guide: [GN("Repère le point où les deux droites se coupent. Son abscisse ?", x0, M("x = " + x0) + "."), GN("Son ordonnée ?", y0, M("y = " + y0) + "."), GP("Contrôle dans les deux équations ; la solution « x ; y » ?", [x0, y0], pairT([x0, y0]) + ".")],
traps: [TP([y0, x0], "Un point s'écrit (abscisse ; ordonnée) : x d'abord."), TP([0, b], "C'est l'ordonnée à l'origine d'une droite, pas le point d'intersection."), TP([0, d], "C'est l'ordonnée à l'origine de la 2e droite.")] }); };
const isoPerim = () => { const cote = R.int(6, 20), dlt = R.int(2, 7), plus = R.rand() < 0.5, base = plus ? cote + dlt : cote - dlt, P0 = 2 * cote + base; if (base < 3 || 2 * cote <= base) return null;
return QP("Un triangle isocèle a un périmètre de " + M(P0) + " cm. Sa base mesure " + M(dlt) + " cm de " + (plus ? "plus" : "moins") + " que chacun des deux côtés égaux. Combien mesurent un côté égal, puis la base (en cm) ? Réponds « côté ; base ».", [cote, base],
sys("2x + y = " + P0, "y = x " + (plus ? "+ " : "- ") + dlt) + " : " + M("2x + x " + (plus ? "+ " : "- ") + dlt + " = " + P0) + ", " + M("3x = " + 3 * cote) + ", " + M("x = " + cote) + " ; " + M("y = " + base) + ". Contrôle : " + M(cote + " + " + cote + " + " + base + " = " + P0) + ".",
{ ctx: "iso-perim", co: [11], guide: [GN("Avec " + M("x") + " (côté égal) et " + M("y") + " (base) : " + M("2x + y = " + P0) + " et " + M("y = x " + (plus ? "+ " : "- ") + dlt) + ". En remplaçant, " + M("3x") + " = ?", 3 * cote, M("3x = " + P0 + (plus ? " - " : " + ") + dlt + " = " + 3 * cote) + "."), GP("Réponse « côté ; base » ?", [cote, base], pairT([cote, base]) + ".")],
traps: [TP([base, cote], "Dans l'ordre demandé : le côté égal d'abord."), TP([(P0 - (plus ? dlt : -dlt)) / 2, base], "Il y a DEUX côtés égaux : 2x + y = " + P0 + ".")] }); };
const agesFutur = () => { const [m, n] = pk([[3, 2], [4, 2], [4, 3], [5, 3], [5, 2]]), y = R.int(4, 14), k = ((m - n) * y) / (n - 1), x = m * y; if (!Number.isInteger(k) || k < 2 || k > 24 || x < 20 || x > 60) return null;
const [A, B] = pk([["une mère", "sa fille"], ["un père", "son fils"], ["une grand-mère", "sa petite-fille"], ["un oncle", "son neveu"]]), mot = (v) => ({ 2: "deux", 3: "trois", 4: "quatre", 5: "cinq" })[v];
return QP("Aujourd'hui, " + A + " a " + mot(m) + " fois l'âge de " + B + ". Dans " + k + " ans, " + (/^une /.test(A) ? "elle" : "il") + " aura " + mot(n) + " fois l'âge de " + B + ". Quels sont leurs âges aujourd'hui ? Réponds « âge de l'adulte ; âge de l'enfant ».", [x, y],
sys("x = " + m + "y", "x + " + k + " = " + n + "(y + " + k + ")") + " : " + M(m + "y + " + k + " = " + n + "y + " + n * k) + ", " + M((m - n === 1 ? "" : m - n) + "y = " + (n - 1) * k) + ", " + M("y = " + y) + " ; " + M("x = " + x) + ". Contrôle : dans " + k + " ans, " + (x + k) + " = " + n + " · " + (y + k) + ".",
{ ctx: "ages-futur", co: [11], guide: [GN("Avec " + M("x") + " (adulte) et " + M("y") + " (enfant) : " + M("x = " + m + "y") + " et " + M("x + " + k + " = " + n + "(y + " + k + ")") + ". En remplaçant, " + M((m - n === 1 ? "" : m - n) + "y = " + (n - 1) * k) + ". " + M("y") + " = ?", y, M("y = " + y) + "."), GP("Réponse « adulte ; enfant » ?", [x, y], pairT([x, y]) + ".")],
traps: [TP([y, x], "Dans l'ordre demandé : l'âge de l'adulte d'abord."), TP([n * (y + k) , y + k], "Ce sont les âges dans " + k + " ans ; on demande les âges d'aujourd'hui.")] }); };
{
const byCtx = (L, cx) => L.filter((f) => { for (let t = 0; t < 60; t++) { try { const q = f(); if (q && q.ctx === cx) return true; } catch (e) {  } } return false; });
const P1C = ["courant", "concentration", "trains", "chiffres"];
const S11 = {
sys2: { 1: SYS2[1].concat([lectureGraphe]) },
sysprob: { 2: [...byCtx(SPROB[2], "echange"), ...byCtx(SPROB[2], "melange"), isoPerim, agesFutur], 3: SPROB[3].concat(byCtx(SPROB[2], "courant"), byCtx(SPROB[2], "chiffres")) },
};
if (S11.sysprob[3].length < SPROB[3].length + 2 || S11.sysprob[2].length !== 4) throw new Error("ch1c_sys 30.11 soir : formes de 11e introuvables (" + S11.sysprob[2].length + ", " + S11.sysprob[3].length + ")");
if (typeof VARX !== "undefined") for (const id in S11) for (const lv in S11[id]) {
const L = S11[id][lv], f = () => { let q = null; for (let t = 0; t < 30 && !q; t++) q = L[Math.floor(R.rand() * L.length)](); if (q) q.co = [11]; return q; };
f.co = [11]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]);
}
globalThis.SYS11_1C = P1C;
}

const ALL = { sys2: SYS2, sysprob: SPROB, sysgraph: SGRAPH, sys3: SYS3, affine: AFF, affzero: AZ, sysineq: SI, ineq: IQ };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
sys2: "Substitution (une inconnue déjà isolée) ou combinaison (multiplier pour éliminer une inconnue) ; vérifie dans les deux équations.",
sysprob: "Choisis deux inconnues, écris une équation par information, résous, puis vérifie dans l'énoncé.",
sysgraph: "Chaque équation est une droite : sécantes → une solution ; parallèles → aucune ; confondues → une infinité.",
sys3: "Élimine une inconnue avec deux paires de lignes, résous le système 2 × 2 obtenu, puis remonte.",
affine: "f(x) = ax + b : a = (différence des images) ÷ (différence des x) ; b = f(0), l'ordonnée à l'origine.",
affzero: "Zéro : résous ax + b = 0. Si a > 0, f est négative avant le zéro et positive après ; si a < 0, l'inverse.",
sysineq: "Résous chaque inéquation (en retournant le sens si tu divises par un négatif), puis garde la partie commune.",
ineq: "Comme une équation : on isole x. Mais en multipliant ou divisant par un nombre négatif, on retourne le sens de l'inégalité.",
});


if (typeof TECH !== "undefined") Object.assign(TECH, {
sys2: [
["Vérifier qu'un couple est solution ; nombre de solutions, lecture graphique (droites sécantes, parallèles, confondues)", ["verif", "special", "verif-param", "lecture-graphe"]],
["Résoudre par substitution", ["subst", "subst-x", "subst-isoler", "cinema", "piscine", "droite"]],
["Résoudre par combinaison (addition, multiplication)", ["addition", "combin", "fraction", "ordonner", "erreur", "fracsys", "abonnement"]],
],
sysprob: [
["Nombres et géométrie (somme, différence, chiffres, rectangle, triangle)", ["somme-diff", "rectangle", "chiffres", "nombres", "iso-perim"]],
["Quantités et prix (billets, pièces, mélanges, achats)", ["billets", "tirelire", "melange", "echange", "concentration", "fete"]],
["Situations qui changent (âges, argent donné, vitesses)", ["ages", "courant", "trains", "poches", "ages-futur"]],
],
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
sys2: ["Vérifier un couple, substitution, addition", "Isoler puis substituer, combinaison, nombre de solutions", "Systèmes à fractions, droite par deux points, abonnement"],
sysprob: ["Mettre en système (somme et différence, pièces, âges, rectangle)", "Mélanges, commande inversée, courant, chiffres", "Argent donné, concentrations, rencontres"],
sysgraph: ["Lire et calculer une intersection", "Parallèles ou confondues : paramètre", "Unicité, droites concourantes"],
sys3: ["Système triangulaire, simple", "Élimination de Gauss", "Parabole par trois points, problèmes"],
affine: ["Image, pente, tarif", "Expression par deux points, antécédent, graphique", "Parallèles, comparaison, conversion"],
affzero: ["Zéro et signe", "Inéquation avec coefficient négatif", "f(x) > g(x), problèmes"],
sysineq: ["Système direct, sans solution", "Sens retourné, double inégalité", "Trois inéquations, problèmes"],
ineq: ["Résoudre, coefficient négatif, budget", "x des deux côtés, parenthèses, fractions", "Double inégalité, comparer des offres, aucune ou tous"],
});
})();







(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const gcd2 = (a, b) => (b ? gcd2(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / gcd2(a, b);

const rq = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd2(n, d) || 1; return [n / g, d / g]; };
const qa = (x, y) => rq(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const qs = (x, y) => qa(x, [-y[0], y[1]]);
const qm = (x, y) => rq(x[0] * y[0], x[1] * y[1]);
const qd = (x, y) => rq(x[0] * y[1], x[1] * y[0]);
const qv = (x) => x[0] / x[1];
const qT = (x) => frac(x[0], x[1]);
const fT = (n, d) => (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}";


const conv3 = (F, res) => { const L = F.reduce((m, [, d]) => lcm(m, d), 1), ns = F.map(([n, d]) => (n * L) / d), tot = ns.reduce((x, y) => x + y, 0);
return "Dénominateur commun " + M(L) + " : " + M(ns.map((n, i) => (i ? (n < 0 ? " - " : " + ") + fT(Math.abs(n), L) : fT(n, L))).join("") + " = " + fT(tot, L) + (res[1] !== L ? " = " + qT(res) : "")) + "."; };
const fP = (n, d) => (n < 0 ? "\\left(-\\frac{" + -n + "}{" + d + "}\\right)" : "\\frac{" + n + "}{" + d + "}");
const sg = (n) => (n < 0 ? " - " : " + ");

const r12 = (v) => +(+v).toPrecision(12);
const N = (v) => {
v = r12(v); let s = Math.abs(v) < 1e-6 && v !== 0 ? Math.abs(v).toFixed(15).replace(/0+$/, "") : String(Math.abs(v));
let [i, f] = s.split(".");
if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}");
return (v < 0 ? "-" : "") + i + (f ? "{,}" + f : "");
};
const T = (v) => M(N(v));
const S = (m, e) => N(m) + " \\cdot 10^{" + e + "}";
const sv = (m, e) => r12(m * 10 ** e);
const norm = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [r12(v / 10 ** e), e]; };
const u = (s) => "\\ \\text{" + s + "}";

const keep = (value, traps) => { const seen = new Set(); return (traps || []).filter((t) => { if (!t || !isFinite(t.v) || Math.abs(t.v - value) <= 1e-9 * Math.max(1, Math.abs(value))) return false; const k = r12(t.v); if (seen.has(k)) return false; seen.add(k); return true; }); };
const Qv = (q, value, sol, o = {}) => {
const spec = Object.assign({ kind: "value", value }, o.plain ? { plain: true } : {}, o.sci ? { sci: true } : {}, o.final ? { final: true } : {}, o.round ? { round: o.round } : {});
const x = { q, spec, sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx };
if (o.fig) x.fig = o.fig;
if (o.sci) { const [m, e] = norm(value); x.canon = String(m).replace(".", ",") + "*10^" + e; }
return x;
};
const GSci = (ask, value, sol) => ({ ask, spec: { kind: "value", value, sci: true }, sol });
const TR = TRAP;
const P = (q, parts, hints, sol) => ({ q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const irr = (d, hi = 12) => { let a; do a = R.int(1, hi); while (gcd2(a, d) !== 1 || a === d); return a; };
const ne1 = (a, b) => { let v; do v = R.int(a, b); while (v === 0 || v === 1); return v; };
const FI = "Calcule et donne le résultat sous forme de fraction irréductible : ";


const PRIO = {
1: [
() => { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9);
return Qv("Calcule : " + M(a + " + " + b + " \\cdot " + c), a + b * c, M(a + " + " + b * c + " = " + (a + b * c)) + " : la multiplication passe avant l'addition.",
{ ctx: "pm", guide: [GS("D'abord la multiplication : " + M(b + " \\cdot " + c) + " = ?", b * c, M(b + " \\cdot " + c + " = " + b * c) + "."), GS("Puis l'addition : " + M(a + " + " + b * c) + " = ?", a + b * c, M(a + " + " + b * c + " = " + (a + b * c)) + ".")],
traps: [TR((a + b) * c, "Tu as calculé de gauche à droite. La multiplication passe avant l'addition.")] }); },
() => { let a = R.int(3, 9), b = R.int(3, 9), c = R.int(2, 9), d = R.int(2, 6); if (a * b <= c * d) [a, b, c, d] = [c + 2, d + 1, a - 1, b - 1];
const v = a * b - c * d;
return Qv("Calcule : " + M(a + " \\cdot " + b + " - " + c + " \\cdot " + d), v, M(a * b + " - " + c * d + " = " + v) + " : les deux produits d'abord.",
{ ctx: "2prod", guide: [GS("Premier produit : " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + "."), GS("Deuxième produit : " + M(c + " \\cdot " + d) + " = ?", c * d, M(c * d) + "."), GS("Soustraction : " + M(a * b + " - " + c * d) + " = ?", v, M(a * b + " - " + c * d + " = " + v) + ".")],
traps: [TR((a * b - c) * d, "Après " + M(a * b) + ", tu as fait la soustraction avant le deuxième produit. Les deux multiplications passent avant.")] }); },
() => { const a = R.int(15, 40), c = R.int(2, 6), k = R.int(2, 9), b = c * k;
return Qv("Calcule : " + M(a + " - " + b + " : " + c), a - k, M(a + " - " + k + " = " + (a - k)) + " : la division passe avant la soustraction.",
{ ctx: "div", guide: [GS("D'abord la division : " + M(b + " : " + c) + " = ?", k, M(b + " : " + c + " = " + k) + "."), GS("Puis " + M(a + " - " + k) + " = ?", a - k, M(a - k) + ".")],
traps: [TR((a - b) / c, "Tu as soustrait avant de diviser. La division passe avant la soustraction.")] }); },
() => { const a = R.int(2, 9), b = R.int(3, 8), c = R.int(2, 9), x = pk([
["Léa achète " + b + " cahiers à " + c + " CHF et une gomme à " + a + " CHF.", "achat", b + " cahiers", "la gomme", "un nombre de cahiers", "Seuls les " + b + " cahiers coûtent " + c + " CHF chacun"],
["À la piscine, une famille paie " + b + " entrées à " + c + " CHF et une glace à " + a + " CHF.", "piscine", b + " entrées", "la glace", "un nombre d'entrées", "Seules les " + b + " entrées coûtent " + c + " CHF chacune"] ,

["Un taxi facture " + a + " CHF de prise en charge, puis " + c + " CHF par kilomètre. La course fait " + b + " km.", "taxi", b + " km", "la prise en charge", "un nombre de kilomètres", "Seuls les " + b + " km coûtent " + c + " CHF chacun"]]);
return Qv(x[0] + " Écris le calcul en une seule ligne, puis calcule le prix total (en CHF).", a + b * c, "Calcul : " + M(a + " + " + b + " \\cdot " + c + " = " + a + " + " + b * c + " = " + (a + b * c)) + " CHF.",
{ ctx: x[1], guide: [GS("Prix des " + x[2] + " : " + M(b + " \\cdot " + c) + " = ?", b * c, M(b * c) + " CHF."), GS("Ajoute les " + a + " CHF de " + x[3] + " : total ?", a + b * c, M(b * c + " + " + a + " = " + (a + b * c)) + " CHF.")],
traps: [TR(a + b + c, "On ne peut pas additionner " + x[4] + " et un prix : multiplie d'abord " + b + " par " + c + "."), TR((a + b) * c, x[5] + " : " + M(a + " + " + b + " \\cdot " + c) + ".")] }); },
],
2: [
() => { const a = R.int(20, 45), b = R.int(2, 6), c = R.int(6, 9), e = R.int(1, 4), v = a - b * (c - e);
return Qv("Calcule : " + M(a + " - " + b + " \\cdot (" + c + " - " + e + ")"), v, M(a + " - " + b + " \\cdot " + (c - e) + " = " + a + " - " + b * (c - e) + " = " + v) + ".",
{ ctx: "paren", guide: [GS("D'abord la parenthèse : " + M(c + " - " + e) + " = ?", c - e, M(c - e) + "."), GS("Puis la multiplication : " + M(b + " \\cdot " + (c - e)) + " = ?", b * (c - e), M(b * (c - e)) + "."), GS("Enfin " + M(a + " - " + b * (c - e)) + " = ?", v, M(v) + ".")],
traps: [TR((a - b) * (c - e), "Tu as fait la soustraction avant la multiplication."), TR(a - b * c - e, "La parenthèse se calcule d'abord : " + M(b + " \\cdot (" + c + " - " + e + ")") + ", pas " + M(b + " \\cdot " + c + " - " + e) + ".")] }); },
() => { const k = R.int(2, 6), m = R.int(2, 9), s = k * m, a = R.int(1, s - 1), b = s - a, c = R.int(k + 2, k + 9), e = c - k;
return Qv("Calcule : " + M("\\frac{" + a + " + " + b + "}{" + c + " - " + e + "}"), m, M("\\frac{" + s + "}{" + k + "} = " + m) + " : la barre de fraction agit comme des parenthèses.",
{ ctx: "barre", guide: [GS("Le numérateur : " + M(a + " + " + b) + " = ?", s, M(s) + "."), GS("Le dénominateur : " + M(c + " - " + e) + " = ?", k, M(k) + "."), GS("Le quotient : " + M(s + " : " + k) + " = ?", m, M(m) + ".")],
traps: [TR(a + b / c - e, "La barre de fraction groupe tout le haut et tout le bas : calcule-les d'abord, puis divise.")] }); },
() => { const a = R.int(2, 5), c = R.int(6, 12), d = R.int(1, 5), b = R.int(c - d + 2, c - d + 9), v = a * (b - (c - d));
return Qv("Calcule : " + M(a + " \\cdot [" + b + " - (" + c + " - " + d + ")]"), v, M(a + " \\cdot [" + b + " - " + (c - d) + "] = " + a + " \\cdot " + (b - c + d) + " = " + v) + ".",
{ ctx: "crochet", guide: [GS("La parenthèse intérieure : " + M(c + " - " + d) + " = ?", c - d, M(c - d) + "."), GS("Le crochet : " + M(b + " - " + (c - d)) + " = ?", b - c + d, M(b - c + d) + "."), GS("Le produit : " + M(a + " \\cdot " + (b - c + d)) + " = ?", v, M(v) + ".")],
traps: [TR(a * (b - c - d), "Le « − » devant la parenthèse change le signe de " + M(d) + " : " + M(b + " - (" + c + " - " + d + ") = " + b + " - " + c + " + " + d) + "."), TR(a * b - (c - d), "Le crochet entier est multiplié par " + M(a) + ".")] }); },
() => { const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 9), d = R.int(1, 9), v = -a + b * c + d;
return Qv("Calcule : " + M("(-" + a + ") - " + b + " \\cdot (-" + c + ") + " + d), v, M("(-" + a + ") - (-" + b * c + ") + " + d + " = -" + a + " + " + b * c + " + " + d + " = " + v) + ".",
{ ctx: "rel", guide: [GS("Le produit : " + M(b + " \\cdot (-" + c + ")") + " = ?", -b * c, M(-b * c) + "."), GS(M("(-" + a + ") - (-" + b * c + ")") + " = ? (soustraire un négatif, c'est ajouter)", b * c - a, M("-" + a + " + " + b * c + " = " + (b * c - a)) + "."), GS("Ajoute " + M(d) + " : résultat ?", v, M(v) + ".")],
traps: [TR(-a - b * c + d, "Soustraire " + M("(-" + b * c + ")") + ", c'est ajouter " + M(b * c) + "."), TR((-a - b) * -c + d, "La multiplication passe avant la soustraction.")] }); },
],
3: [
() => { const k = R.int(2, 4), b = R.int(1, 6), c = b + k, a = R.int(2 * k * k + 1, 2 * k * k + 20), v = a - 2 * k * k;
return Qv("Calcule : " + M(a + " - 2 \\cdot (" + b + " - " + c + ")^2"), v, M(a + " - 2 \\cdot (-" + k + ")^2 = " + a + " - 2 \\cdot " + k * k + " = " + a + " - " + 2 * k * k + " = " + v) + ".",
{ ctx: "carre", guide: [GS("La parenthèse : " + M(b + " - " + c) + " = ?", -k, M(-k) + "."), GS("Son carré : " + M("(-" + k + ")^2") + " = ?", k * k, M(k * k) + " (un carré est positif)."), GS("Puis " + M(a + " - 2 \\cdot " + k * k) + " = ?", v, M(a + " - " + 2 * k * k + " = " + v) + ".")],
traps: [TR(a - 4 * k * k, "Le carré porte seulement sur la parenthèse, pas sur le 2 : " + M("2 \\cdot " + k * k) + "."), TR((a - 2) * k * k, "La multiplication passe avant la soustraction."), TR(a + 2 * k * k, "On retire " + M("2 \\cdot " + k * k) + " : le carré est positif, mais le signe « − » devant reste.")] }); },
() => { const a = R.int(2, 6), k = R.int(2, 3), b = R.int(1, 7), c = b + k, v = -(a * a) - k ** 3;
return Qv("Calcule : " + M("-" + a + "^2 + (" + b + " - " + c + ")^3"), v, M("-" + a * a + " + (-" + k + ")^3 = -" + a * a + " + (-" + k ** 3 + ") = " + v) + ".",
{ ctx: "puiss", guide: [GS(M("-" + a + "^2") + " = ? (le carré ne porte que sur " + M(a) + ")", -(a * a), M(-(a * a)) + "."), GS(M("(" + b + " - " + c + ")^3 = (-" + k + ")^3") + " = ?", -(k ** 3), M(-(k ** 3)) + " (exposant impair : négatif)."), GS("Somme : " + M("-" + a * a + " + (-" + k ** 3 + ")") + " = ?", v, M(v) + ".")],
traps: [TR(a * a - k ** 3, M("-" + a + "^2") + " vaut " + M(-(a * a)) + " : le carré ne porte que sur " + M(a) + ", pas sur le signe."), TR(-(a * a) + k ** 3, "Le cube d'un nombre négatif est négatif.")] }); },
() => { let a, m, k, b, d, e, c; do { a = R.int(2, 6); k = pk([-5, -4, -3, -2, 2, 3, 4, 5]); m = nz(-6, 6); b = k * m - a * a; d = R.int(2, 5); e = R.int(2, 5); c = k + d * e; } while (b < 1 || b > 40 || Math.abs(m) === 1 || c < 2);
return Qv("Calcule : " + M("\\frac{(-" + a + ")^2 + " + b + "}{" + c + " - " + d + " \\cdot " + e + "}"), m, M("\\frac{" + a * a + " + " + b + "}{" + c + " - " + d * e + "} = \\frac{" + (a * a + b) + "}{" + k + "} = " + m) + ".",
{ ctx: "frac", guide: [GS("Numérateur : " + M("(-" + a + ")^2 + " + b) + " = ?", a * a + b, M(a * a + " + " + b + " = " + (a * a + b)) + "."), GS("Dénominateur : " + M(c + " - " + d + " \\cdot " + e) + " = ?", k, M(c + " - " + d * e + " = " + k) + "."), GS("Le quotient : " + M(par(a * a + b) + " : " + par(k)) + " = ?", m, M(m) + ".")],
traps: [TR((b - a * a) / k, M("(-" + a + ")^2") + " est positif : " + M(a * a) + "."), TR((a * a + b) / ((c - d) * e), "Au dénominateur, la multiplication passe avant la soustraction.")] }); },
() => { const d = R.int(2, 4), e = R.int(2, 5), c = R.int(1, 9), inner = c - d * e, b = R.int(1, 8), mid = b - inner, f = R.int(2, 4), a = Math.max(2, R.int(mid * f - 15, mid * f + 15)), v = a - mid * f;
return Qv("Calcule : " + M(a + " - [" + b + " - (" + c + " - " + d + " \\cdot " + e + ")] \\cdot " + f), v, M(a + " - [" + b + " - (" + inner + ")] \\cdot " + f + " = " + a + " - " + mid + " \\cdot " + f + " = " + v) + ".",
{ ctx: "crochet3", guide: [GS("Parenthèse : " + M(c + " - " + d + " \\cdot " + e) + " = ?", inner, M(c + " - " + d * e + " = " + inner) + "."), GS("Crochet : " + M(b + " - " + par(inner)) + " = ?", mid, M(mid) + "."), GS("Produit : " + M(par(mid) + " \\cdot " + f) + " = ?", mid * f, M(mid * f) + "."), GS("Enfin " + M(a + " - " + par(mid * f)) + " = ?", v, M(v) + ".")],
traps: [TR((a - mid) * f, "La multiplication par " + M(f) + " passe avant la soustraction."), TR(a - (b - c - d * e) * f, "Le « − » devant la parenthèse change le signe de chaque terme.")] }); },
],
};


const cop = (lo, d) => { let a; do a = R.int(lo, d - 1); while (gcd2(a, d) !== 1); return a; };
const PAIRS = [[4, 6], [6, 8], [6, 9], [10, 15], [8, 12], [9, 12], [12, 18], [4, 10], [6, 10], [8, 10], [12, 16], [15, 20]];
const TRIPLES = [[2, 3, 4], [3, 4, 6], [2, 5, 10], [4, 6, 12], [3, 5, 15], [2, 3, 8], [4, 5, 10], [3, 4, 12]];
const addGuide = (fs, res) => {
const L = fs.reduce((l, f) => lcm(l, f[1]), 1), nums = fs.map(([n, d]) => n * (L / d)), sum = nums.reduce((s, x) => s + x, 0);
return [GS("Plus petit dénominateur commun de " + fs.map((f) => M(f[1])).join(", ").replace(/, ([^,]*)$/, " et $1") + " ?", L, M(L) + "."),
...fs.length === 2 ? [GS("Numérateur de " + M(fT(...fs[0])) + " avec le dénominateur " + M(L) + " ?", nums[0], M(fT(...fs[0]) + " = " + fT(nums[0], L)) + ".")] : [],
GS("Additionne les numérateurs (avec leurs signes) : " + M(nums.map((x, i) => (i ? sg(x) : x < 0 ? "-" : "") + Math.abs(x)).join("")) + " = ?", sum, M(sum) + ", donc " + M(fT(sum, L)) + "."),
GS("Simplifie si possible : résultat ?", qv(res), M(fT(sum, L) + (gcd2(sum, L) > 1 ? " = " + qT(res) : "")) + ".")]; };
const FADD = {
1: [
() => { const b = R.int(5, 15); let a, c; do { a = R.int(1, b - 1); c = R.int(1, b - 1); } while (a === c || a + c === b);
const res = rq(a + c, b);
return Qv(FI + M(fT(a, b) + " + " + fT(c, b)), qv(res), M(fT(a + c, b) + (gcd2(a + c, b) > 1 ? " = " + qT(res) : "")) + " : même dénominateur, on additionne les numérateurs.",
{ ctx: "meme", guide: [GS("Les dénominateurs sont égaux. Somme des numérateurs : " + M(a + " + " + c) + " = ?", a + c, M(fT(a + c, b)) + "."), GS("Simplifie si possible : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR((a + c) / (2 * b), "On garde le dénominateur " + M(b) + " : on n'additionne que les numérateurs.")] }); },
() => { const b = pk([2, 3, 4, 5]), k = pk([2, 3, 4]), B = b * k, a = cop(1, b), c = cop(1, B), minus = R.rand() < 0.5;
const res = minus ? qs([a, b], [c, B]) : qa([a, b], [c, B]);
return Qv(FI + M(fT(a, b) + (minus ? " - " : " + ") + fT(c, B)), qv(res), M(fT(a * k, B) + (minus ? " - " : " + ") + fT(c, B) + " = " + fT(res[0] * (B / res[1]), B) + (res[1] !== B ? " = " + qT(res) : "")) + ".",
{ ctx: "multiple", guide: [GS(M(B) + " est un multiple de " + M(b) + ". Écris " + M(fT(a, b)) + " avec le dénominateur " + M(B) + " : numérateur ?", a * k, M(fT(a, b) + " = " + fT(a * k, B)) + "."), GS((minus ? "Soustrais" : "Additionne") + " les numérateurs, puis simplifie : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(minus ? (a - c) / (b - B) : (a + c) / (b + B), "On n'opère jamais sur les dénominateurs : on les rend égaux, puis on " + (minus ? "soustrait" : "additionne") + " les numérateurs."), TR(minus ? (a - c) / B : (a + c) / B, "Le dénominateur commun est bon, mais il faut aussi multiplier le numérateur de " + M(fT(a, b)) + " par " + M(k) + ".")] }); },
() => { const n = R.int(1, 4), b = R.int(3, 9), a = cop(1, b), minus = R.rand() < 0.6, res = minus ? rq(n * b - a, b) : rq(n * b + a, b);
return Qv(FI + M(n + (minus ? " - " : " + ") + fT(a, b)), qv(res), M(fT(n * b, b) + (minus ? " - " : " + ") + fT(a, b) + " = " + qT(res)) + ".",
{ ctx: "entier", guide: [GS("Écris " + M(n) + " comme une fraction de dénominateur " + M(b) + " : numérateur ?", n * b, M(n + " = " + fT(n * b, b)) + "."), GS("Résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(minus ? (n - a) / b : (n + a) / b, M(n) + " vaut " + M(fT(n * b, b)) + " : écris-le d'abord sur " + M(b) + ".")] }); },
() => { let b, e, a, c; do { [b, e] = pk([[2, 3], [3, 4], [4, 6], [3, 8], [5, 10], [4, 5], [6, 8], [2, 5]]); if (R.rand() < 0.5) [b, e] = [e, b]; a = cop(1, b); c = cop(1, e); } while (a / b + c / e >= 1);
const res = qa([a, b], [c, e]), x = pk([
["Pour une fête, Lina prépare les " + M(fT(a, b)) + " des sandwichs et Tom les " + M(fT(c, e)) + ". Quelle fraction des sandwichs ont-ils préparée ensemble ?", "fete"],
["Un réservoir est rempli aux " + M(fT(a, b)) + ". On ajoute " + M(fT(c, e)) + " du réservoir. À quelle fraction est-il rempli ?", "reservoir"],
["Noé fait " + M(fT(a, b)) + " de son trajet à vélo et " + M(fT(c, e)) + " en bus. Quelle fraction du trajet a-t-il faite ?", "trajet"]]);
return Qv(x[0] + " (fraction irréductible)", qv(res), M(fT(a, b) + " + " + fT(c, e) + " = " + qT(res)) + ".", { ctx: x[1], guide: addGuide([[a, b], [c, e]], res),
traps: [TR((a + c) / (b + e), "On n'additionne pas les dénominateurs : mets d'abord les deux fractions sur le même dénominateur.")] }); },
],
2: [
() => { const [b, e] = pk(PAIRS), a = cop(1, b), c = cop(1, e), minus = R.rand() < 0.4, res = minus ? qs([a, b], [c, e]) : qa([a, b], [c, e]), L = lcm(b, e);
return Qv(FI + M(fT(a, b) + (minus ? " - " : " + ") + fT(c, e)), qv(res), "Dénominateur commun " + M(L) + " (et non " + M(b * e) + ") : " + M(fT(a * L / b, L) + (minus ? " - " : " + ") + fT(c * L / e, L) + " = " + qT(res)) + ".",
{ ctx: "ppcm", guide: addGuide([[a, b], [minus ? -c : c, e]], res),
traps: [TR(minus ? (a - c) / (b - e) : (a + c) / (b + e), "On n'opère pas sur les dénominateurs : il faut un dénominateur commun."), TR(minus ? (a - c) / L : (a + c) / L, "Le dénominateur commun est bon, mais les numérateurs doivent être multipliés par le même nombre que leur dénominateur.")] }); },
() => { let b, e, a, c; do { [b, e] = pk(PAIRS); if (R.rand() < 0.5) [b, e] = [e, b]; a = cop(1, b); c = cop(1, e); } while (a / b >= c / e);
const res = qs([a, b], [c, e]);
return Qv(FI + M(fT(a, b) + " - " + fT(c, e)), qv(res), M(fT(a * lcm(b, e) / b, lcm(b, e)) + " - " + fT(c * lcm(b, e) / e, lcm(b, e)) + " = " + qT(res)) + " (résultat négatif : " + M(fT(c, e)) + " est plus grand).",
{ ctx: "negatif", guide: addGuide([[a, b], [-c, e]], res),
traps: [TR(-qv(res), "Attention au signe : " + M(fT(c, e)) + " est plus grand que " + M(fT(a, b)) + ", le résultat est négatif."), TR((a - c) / (b - e), "On n'opère pas sur les dénominateurs.")] }); },
() => { const [b, e, h] = pk(TRIPLES), a = cop(1, b), c = cop(1, e), g = cop(1, h), res = qs(qa([a, b], [c, e]), [g, h]);
return Qv(FI + M(fT(a, b) + " + " + fT(c, e) + " - " + fT(g, h)), qv(res), conv3([[a, b], [c, e], [-g, h]], res),
{ ctx: "trois", guide: addGuide([[a, b], [c, e], [-g, h]], res),
traps: [TR((a + c - g) / (b + e + h), "On n'additionne pas les dénominateurs : il faut un dénominateur commun aux trois fractions.")] }); },
() => { let b, e, a, c; do { [b, e] = pk([[3, 4], [4, 6], [3, 5], [5, 10], [6, 8], [4, 5], [3, 8], [2, 5], [6, 9]]); a = cop(1, b); c = cop(1, e); } while (a / b + c / e >= 0.95);
const used = qa([a, b], [c, e]), res = qs([1, 1], used), x = pk([
["Sur un trajet, Mia fait " + M(fT(a, b)) + " à vélo, " + M(fT(c, e)) + " en bus et le reste à pied. Quelle fraction du trajet fait-elle à pied ?", "pied"],
["Une famille consacre " + M(fT(a, b)) + " de son budget au loyer et " + M(fT(c, e)) + " à la nourriture. Quelle fraction du budget reste-t-il ?", "budget"],
["Dans un jardin, " + M(fT(a, b)) + " de la surface est un potager et " + M(fT(c, e)) + " une pelouse. Le reste est une terrasse. Quelle fraction occupe la terrasse ?", "jardin"]]);
return Qv(x[0] + " (fraction irréductible)", qv(res), M("1 - \\left(" + fT(a, b) + " + " + fT(c, e) + "\\right) = 1 - " + qT(used) + " = " + qT(res)) + ".",
{ ctx: x[1], guide: [GS("Fraction déjà utilisée : " + M(fT(a, b) + " + " + fT(c, e)) + " = ?", qv(used), M(qT(used)) + "."), GS("Le tout vaut 1 : reste " + M("1 - " + qT(used)) + " = ?", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(used), "C'est la partie déjà utilisée ; on demande ce qui reste : " + M("1 - " + qT(used)) + "."), TR(1 - (a + c) / (b + e), "On n'additionne pas les dénominateurs.")] }); },
],
3: [
() => { const [b, e, h] = pk(TRIPLES), a = irr(b), c = irr(e), g = irr(h), A = -a, res = qs(qa([A, b], [c, e]), [g, h]);
return Qv(FI + M(fT(A, b) + " + " + fT(c, e) + " - " + fT(g, h)), qv(res), conv3([[A, b], [c, e], [-g, h]], res),
{ ctx: "rel3", guide: addGuide([[A, b], [c, e], [-g, h]], res),
traps: [TR(qv(qs(qa([a, b], [c, e]), [g, h])), "La première fraction est négative : son numérateur compte avec le signe « − »."), TR(-qv(res), "Vérifie le signe du résultat.")] }); },
() => { const [b, e, h] = pk(TRIPLES), a = cop(1, b), c = cop(1, e), g = cop(1, h), inner = qs([c, e], [g, h]), res = qs([a, b], inner);
if (inner[0] === 0) return null;
return Qv(FI + M(fT(a, b) + " - \\left(" + fT(c, e) + " - " + fT(g, h) + "\\right)"), qv(res), M(fT(a, b) + " - " + fP(...inner) + " = " + qT(res)) + ".",
{ ctx: "parmoins", guide: [GS("D'abord la parenthèse : " + M(fT(c, e) + " - " + fT(g, h)) + " = ?", qv(inner), M(qT(inner)) + "."), GS("Puis " + M(fT(a, b) + " - " + fP(...inner)) + " = ?", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(qs(qs([a, b], [c, e]), [g, h])), "Le « − » devant la parenthèse change le signe de chaque terme : " + M("-\\left(" + fT(c, e) + " - " + fT(g, h) + "\\right) = -" + fT(c, e) + " + " + fT(g, h)) + ".")] }); },
() => { let b, e, a, c; do { [b, e] = pk(PAIRS); if (R.rand() < 0.5) [b, e] = [e, b]; a = cop(1, b); c = cop(1, e); } while (a / b >= c / e);
const res = qs([c, e], [a, b]);
return Qv("Quelle fraction faut-il ajouter à " + M(fT(a, b)) + " pour obtenir " + M(fT(c, e)) + " ? (fraction irréductible)", qv(res), M(fT(c, e) + " - " + fT(a, b) + " = " + qT(res)) + ". Vérification : " + M(fT(a, b) + " + " + qT(res) + " = " + fT(c, e)) + ".",
{ ctx: "manquant", guide: [GS("On cherche " + M("x") + " tel que " + M(fT(a, b) + " + x = " + fT(c, e)) + ". Donc " + M("x = " + fT(c, e) + " - " + fT(a, b)) + ". Dénominateur commun ?", lcm(b, e), M(lcm(b, e)) + "."), GS("Calcule " + M(fT(c, e) + " - " + fT(a, b)) + " : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(a / b + c / e, "Tu as additionné les deux fractions. On cherche l'écart entre elles : " + M(fT(c, e) + " - " + fT(a, b)) + "."), TR(-qv(res), "Dans l'ordre : on part de " + M(fT(a, b)) + " pour arriver à " + M(fT(c, e)) + " (plus grand), on ajoute donc une quantité positive.")] }); },
],
};


const FMUL = {
1: [
() => { let a, b, c, e; do { b = R.int(3, 12); e = R.int(3, 12); a = cop(1, b); c = cop(1, e); } while (gcd2(a * c, b * e) === 1 || a * c === b * e);
const res = rq(a * c, b * e);
return Qv(FI + M(fT(a, b) + " \\cdot " + fT(c, e)), qv(res), M("\\frac{" + a + " \\cdot " + c + "}{" + b + " \\cdot " + e + "} = " + fT(a * c, b * e) + " = " + qT(res)) + " (on peut aussi simplifier avant de multiplier).",
{ ctx: "produit", guide: [GS("Numérateur : " + M(a + " \\cdot " + c) + " = ?", a * c, M(a * c) + "."), GS("Dénominateur : " + M(b + " \\cdot " + e) + " = ?", b * e, M(b * e) + "."), GS("Simplifie " + M(fT(a * c, b * e)) + " : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR((a * e) / (b * c), "Ça, c'est la division. Pour multiplier : numérateur fois numérateur, dénominateur fois dénominateur."), TR((a + c) / (b + e), "On multiplie les numérateurs entre eux et les dénominateurs entre eux, on n'additionne pas.")] }); },
() => { let n, b, a; do { n = R.int(2, 12); b = R.int(3, 12); a = cop(1, b); } while (gcd2(n, b) === 1 || (n * a) % b === 0);
const res = rq(n * a, b);
return Qv(FI + M(n + " \\cdot " + fT(a, b)), qv(res), M(fT(n * a, b) + " = " + qT(res)) + " : seul le numérateur est multiplié par " + M(n) + ".",
{ ctx: "entierx", guide: [GS(M(n + " \\cdot " + fT(a, b) + " = \\frac{" + n + " \\cdot " + a + "}{" + b + "}") + ". Numérateur ?", n * a, M(n * a) + "."), GS("Simplifie " + M(fT(n * a, b)) + " : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(a / b, "Tu as multiplié aussi le dénominateur par " + M(n) + " : seul le numérateur l'est (" + M(n + " = " + fT(n, 1)) + ")."), TR(a / (n * b), "Multiplier par " + M(n) + " agrandit : c'est le numérateur qu'on multiplie.")] }); },
() => { const b = pk([3, 4, 5, 6, 8, 10]), a = cop(2, b), m = R.int(3, 25), x = pk([
["Les " + M(fT(a, b)) + " des " + M(b * m) + " élèves d'une école mangent à la cantine. Combien d'élèves mangent à la cantine ?", "cantine", ""],
["Un randonneur a parcouru les " + M(fT(a, b)) + " d'un sentier de " + M(b * m) + " km. Combien de kilomètres a-t-il parcourus ?", "sentier", " km"],
["Sara dépense les " + M(fT(a, b)) + " de ses " + M(b * m * 10) + " CHF d'économies pour un vélo. Combien coûte le vélo (CHF) ?", "velo", " CHF"]]);
const N0 = x[1] === "velo" ? b * m * 10 : b * m, part = N0 / b;
return Qv(x[0], a * part, M(fT(a, b) + " \\cdot " + N(N0) + " = " + N(N0) + " : " + b + " \\cdot " + a + " = " + N(a * part)) + x[2] + ".",
{ ctx: x[1], guide: [GS("Un " + ({ 3: "tiers", 4: "quart", 5: "cinquième", 6: "sixième", 8: "huitième", 10: "dixième" })[b] + " : " + M(N(N0) + " : " + b) + " = ?", part, M(N(part)) + "."), GS("Les " + M(fT(a, b)) + " : " + M(a + " \\cdot " + N(part)) + " = ?", a * part, M(N(a * part)) + x[2] + ".")],
traps: [TR(part, "Ça, c'est " + M(fT(1, b)) + " seulement : il faut encore multiplier par " + M(a) + "."), TR((N0 * b) / a, "Prendre les " + M(fT(a, b)) + " de " + M(N(N0)) + ", c'est " + M(N(N0) + " : " + b + " \\cdot " + a) + ".")] }); },
],
2: [
() => { let a, b, c, e; do { b = R.int(2, 10); e = R.int(2, 10); a = irr(b); c = irr(e); } while (a * e === b * c || a * c === b * e);
const res = rq(a * e, b * c);
return Qv(FI + M(fT(a, b) + " : " + fT(c, e)), qv(res), "Diviser, c'est multiplier par l'inverse : " + M(fT(a, b) + " \\cdot " + fT(e, c) + " = " + qT(res)) + ".",
{ ctx: "division", guide: [GS("L'inverse de " + M(fT(c, e)) + " est " + M(fT(e, c)) + ". Sa valeur ? (tape la fraction)", e / c, M(fT(e, c)) + "."), GS("Calcule " + M(fT(a, b) + " \\cdot " + fT(e, c)) + " : résultat ?", qv(res), M(fT(a * e, b * c) + (gcd2(a * e, b * c) > 1 ? " = " + qT(res) : "")) + ".")],
traps: [TR((a * c) / (b * e), "Tu as multiplié sans inverser la deuxième fraction."), TR((b * c) / (a * e), "On inverse la deuxième fraction (le diviseur), pas la première.")] }); },
() => { let a, b, n; do { b = R.int(2, 9); a = R.int(2, 15); n = R.int(2, 9); } while (gcd2(a, b) !== 1 || gcd2(a, n) === 1);
const res = rq(a, b * n);
return Qv(FI + M(fT(a, b) + " : " + n), qv(res), M(fT(a, b) + " \\cdot " + fT(1, n) + " = " + fT(a, b * n) + " = " + qT(res)) + ".",
{ ctx: "parentier", guide: [GS("Diviser par " + M(n) + ", c'est multiplier par son inverse. L'inverse de " + M(n) + " ?", 1 / n, M(fT(1, n)) + "."), GS("Calcule " + M(fT(a, b) + " \\cdot " + fT(1, n)) + " : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR((a * n) / b, "Tu as multiplié par " + M(n) + " au lieu de diviser."), TR(a / n / b * n * n, "Diviser par " + M(n) + " : le dénominateur est multiplié par " + M(n) + ".")] }); },
() => { let a, b, c, e; do { b = R.int(2, 9); e = R.int(2, 9); a = irr(b); c = irr(e); } while (a * c === b * e || a * e === b * c);
const div = R.rand() < 0.5, sA = -1, sC = pk([1, -1]), res = div ? qd([sA * a, b], [sC * c, e]) : qm([sA * a, b], [sC * c, e]);
return Qv(FI + M(fP(sA * a, b) + (div ? " : " : " \\cdot ") + fP(sC * c, e)), qv(res), "Signe : " + (sC < 0 ? "deux négatifs donnent un positif" : "un seul négatif, le résultat est négatif") + ". " + M(qT(res)) + ".",
{ ctx: "signes", guide: [GS("Le signe du résultat : tape " + M("1") + " s'il est positif, " + M("-1") + " s'il est négatif.", sC < 0 ? 1 : -1, sC < 0 ? "Positif (− par − donne +)." : "Négatif (− par + donne −)."), GS("Le résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(-qv(res), "Vérifie le signe : " + (sC < 0 ? "deux facteurs négatifs donnent un résultat positif." : "un seul facteur négatif donne un résultat négatif.")), TR(div ? qv(qm([sA * a, b], [sC * c, e])) : qv(qd([sA * a, b], [sC * c, e])), div ? "Pour diviser, il faut inverser la deuxième fraction." : "Pour multiplier, on n'inverse rien.")] }); },
() => { const [a, b] = pk([[3, 4], [1, 4], [2, 5], [3, 2], [1, 3], [3, 5], [5, 4]]), k = R.int(2, 8), N0 = a * k, x = pk([
["Avec " + M(N0) + " litres de jus, combien de bouteilles de " + M(fT(a, b) + u("L")) + " peut-on remplir ?", "bouteilles"],
["On coupe un ruban de " + M(N0) + " m en morceaux de " + M(fT(a, b) + u("m")) + ". Combien de morceaux obtient-on ?", "ruban"],
["Une recette demande " + M(fT(a, b)) + " de kilo de farine. Combien de recettes peut-on faire avec " + M(N0) + " kg ?", "recette"]]);
return Qv(x[0], k * b, M(N0 + " : " + fT(a, b) + " = " + N0 + " \\cdot " + fT(b, a) + " = " + k * b) + ".",
{ ctx: x[1], guide: [GS("On cherche combien de fois " + M(fT(a, b)) + " entre dans " + M(N0) + " : c'est une division. L'inverse de " + M(fT(a, b)) + " ?", b / a, M(fT(b, a)) + "."), GS("Calcule " + M(N0 + " \\cdot " + fT(b, a)) + " = ?", k * b, M(k * b) + ".")],
traps: [TR((N0 * a) / b, "Tu as multiplié par " + M(fT(a, b)) + " : on cherche combien de fois la portion entre dans le total, c'est une division.")] }); },
],
3: [
() => {
let b, e, a, c, g, h, inner, res, ok = false;
for (let t = 0; t < 300 && !ok; t++) {
[b, e] = pk([[4, 3], [6, 4], [2, 5], [3, 5], [6, 9], [4, 6]]); a = cop(1, b); c = cop(1, e); g = R.int(2, 7); h = irr(g, 9); inner = qs([a, b], [c, e]);
if (inner[0] === 0 || h === 1) continue;
res = qd(inner, [g, h]);
ok = (gcd2(inner[0], g) > 1 || gcd2(h, inner[1]) > 1) && res[1] <= 12 && Math.abs(res[0]) <= 20 && Math.abs(res[0]) !== res[1];
}
if (!ok) return null;
return Qv(FI + M("\\left(" + fT(a, b) + " - " + fT(c, e) + "\\right) : " + fT(g, h)), qv(res), M(qT(inner) + " \\cdot " + fT(h, g) + " = " + qT(res)) + ".",
{ ctx: "parendiv", guide: [GS("La parenthèse : " + M(fT(a, b) + " - " + fT(c, e)) + " = ?", qv(inner), M(qT(inner)) + "."), GS("L'inverse de " + M(fT(g, h)) + " ?", h / g, M(fT(h, g)) + "."), GS("Le produit : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(qm(inner, [g, h])), "Diviser par " + M(fT(g, h)) + ", c'est multiplier par son inverse " + M(fT(h, g)) + ".")] }); },
() => {


let b, a, c, e, g, h, prod, res, ok = false;
for (let t = 0; t < 400 && !ok; t++) {
b = R.int(2, 6); a = cop(1, b); e = R.int(2, 9); c = R.int(1, 8); h = R.int(2, 9); g = R.int(2, 9);
if (gcd2(c, e) > 1 || gcd2(g, h) > 1 || c === e || g === h || c * g === e * h) continue;
if (gcd2(c, h) === 1 && gcd2(g, e) === 1) continue;
prod = qm([c, e], [g, h]); res = qa([a, b], prod);
ok = prod[1] > 1 && prod[1] <= 8 && lcm(b, prod[1]) <= 12 && res[1] > 1 && res[0] <= 30;
}
if (!ok) return null;
return Qv(FI + M(fT(a, b) + " + " + fT(c, e) + " \\cdot " + fT(g, h)), qv(res), "La multiplication d'abord : " + M(fT(a, b) + " + " + qT(prod) + " = " + qT(res)) + ".",
{ ctx: "priofrac", guide: [GS("D'abord le produit : " + M(fT(c, e) + " \\cdot " + fT(g, h)) + " = ?", qv(prod), M(qT(prod)) + "."), GS("Puis " + M(fT(a, b) + " + " + qT(prod)) + " = ?", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(qm(qa([a, b], [c, e]), [g, h])), "La multiplication passe avant l'addition, avec des fractions aussi.")] }); },
() => {
let n, b, a, e, c, top, res, ok = false;
for (let t = 0; t < 300 && !ok; t++) {
n = R.int(1, 3); b = R.int(2, 6); a = cop(1, b); e = R.int(3, 7); c = cop(2, e);  top = rq(n * b + a, b); res = qd(top, [c, e]);
ok = (gcd2(top[0], c) > 1 || gcd2(e, b) > 1) && res[1] <= 10 && res[0] <= 30;
}
if (!ok) return null;
return Qv(FI + M("\\frac{" + n + " + " + fT(a, b) + "}{" + fT(c, e) + "}"), qv(res), M("\\frac{" + qT(top) + "}{" + fT(c, e) + "} = " + qT(top) + " \\cdot " + fT(e, c) + " = " + qT(res)) + ".",
{ ctx: "etagee", guide: [GS("Le numérateur : " + M(n + " + " + fT(a, b)) + " = ?", qv(top), M(qT(top)) + "."), GS("Puis on divise par " + M(fT(c, e)) + " (on multiplie par " + M(fT(e, c)) + ") : résultat ?", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(qm(top, [c, e])), "La grande barre est une division : on multiplie par l'inverse " + M(fT(e, c)) + "."), TR(qv(qd([n + a, b], [c, e])), M(n) + " vaut " + M(fT(n * b, b)) + " : écris-le sur " + M(b) + " avant d'additionner.")] }); },
() => { const [a, b] = pk([[2, 5], [3, 4], [2, 3], [3, 5], [5, 8]]), [c, e] = pk([[3, 4], [1, 3], [2, 5], [1, 4], [3, 8], [2, 3]]), m = pk([200, 400, 600, 1200, 2400, 3000]), N0 = b * e * m, got = N0 / b * a, spent = got / e * c;
if (!Number.isInteger(spent)) return null;
return Qv("Ana reçoit les " + M(fT(a, b)) + " d'un héritage de " + M(N(N0)) + " CHF. Elle en dépense les " + M(fT(c, e)) + ". Combien lui reste-t-il (CHF) ?", got - spent,
"Elle reçoit " + M(fT(a, b) + " \\cdot " + N(N0) + " = " + N(got)) + " CHF, dépense " + M(fT(c, e) + " \\cdot " + N(got) + " = " + N(spent)) + " CHF ; il reste " + M(N(got - spent)) + " CHF.",
{ ctx: "heritage", guide: [GS("Part reçue : " + M(fT(a, b) + " \\cdot " + N(N0)) + " = ?", got, M(N(got)) + " CHF."), GS("Dépense : les " + M(fT(c, e)) + " de " + M(N(got)) + " = ?", spent, M(N(spent)) + " CHF."), GS("Reste ?", got - spent, M(N(got) + " - " + N(spent) + " = " + N(got - spent)) + " CHF.")],
traps: [TR(spent, "C'est ce qu'elle dépense ; on demande ce qui reste."), TR(N0 * (a / b - c / e), "Les " + M(fT(c, e)) + " portent sur sa part, pas sur tout l'héritage.")] }); },
],
};


const per = (s) => "0{,}\\overline{" + s + "}";
const FCONV = {
1: [
() => { const [a, b] = pk([[3, 4], [1, 8], [3, 8], [7, 8], [9, 20], [13, 25], [3, 40], [17, 50], [7, 20], [11, 25], [5, 16]]);
return Qv("Écris " + M(fT(a, b)) + " en nombre décimal.", a / b, M(a + " : " + b + " = " + N(a / b)) + ".",
{ plain: true, ctx: "f2d", guide: 100 % b === 0 ? [GS("Écris la fraction sur 100 : " + M(fT(a, b) + " = \\frac{?}{100}") + ". Numérateur ?", a * 100 / b, M(fT(a * 100 / b, 100)) + "."), GS("Écriture décimale ?", a / b, M(N(a / b)) + ".")]
: [GS("Divise " + M(a) + " par " + M(b) + " (pose la division). Le chiffre des dixièmes ?", Math.floor(a / b * 10) % 10, "Premier chiffre après la virgule."), GS("Écriture décimale complète ?", a / b, M(N(a / b)) + ".")],
traps: [TR(+(a + "." + b), "La barre de fraction n'est pas une virgule : " + M(fT(a, b)) + " veut dire " + M(a + " : " + b) + "."), TR(b / a, "C'est le numérateur qu'on divise par le dénominateur : " + M(a + " : " + b) + ".")] }); },
() => { const v = pk([0.35, 0.24, 0.125, 0.4, 0.08, 0.45, 0.6, 0.375, 0.65, 1.25, 0.15, 0.025, 2.4]), s = String(v).split(".")[1].length, p = 10 ** s, n = Math.round(v * p), res = rq(n, p);
return Qv("Écris " + T(v) + " sous forme de fraction irréductible.", v, M(N(v) + " = " + fT(n, p) + " = " + qT(res)) + ".",
{ ctx: "d2f", guide: [GS(M(N(v) + " = \\frac{?}{" + p + "}") + " (" + s + " chiffre" + (s > 1 ? "s" : "") + " après la virgule). Numérateur ?", n, M(fT(n, p)) + "."), GS("Simplifie par " + M(gcd2(n, p)) + " : fraction irréductible ?", v, M(qT(res)) + ".")],
traps: [TR(n / 10 ** (s + 1), "Le nombre de zéros du dénominateur est le nombre de chiffres après la virgule : ici " + M(p) + ".")] }); },
() => { const p = pk([7, 45, 120, 2.5, 3, 0.5, 150, 85, 12.5, 4]);
return Qv("Écris " + M(N(p) + "\\,\\%") + " en nombre décimal.", p / 100, M(N(p) + "\\,\\% = \\frac{" + N(p) + "}{100} = " + N(p / 100)) + ".",
{ plain: true, ctx: "p2d", guide: [GS("Pour cent veut dire « sur 100 » : " + M(N(p) + "\\,\\% = \\frac{?}{100}") + ". Numérateur ?", p, M("\\frac{" + N(p) + "}{100}") + "."), GS("Divise par 100 : écriture décimale ?", p / 100, M(N(p) + " : 100 = " + N(p / 100)) + ".")],
traps: [TR(p / 10, "Pour cent : on divise par 100, pas par 10."), TR(p, "Il faut diviser par 100.")] }); },
() => { const [n, k] = pk([[20, 7], [25, 9], [40, 14], [50, 17], [20, 13], [25, 16], [40, 26], [50, 33], [80, 28]]), x = pk([
[(n > 28 ? "Parmi les " + n + " élèves interrogés, " : "Dans une classe de " + n + " élèves, ") + k + " font partie d'un club de sport.", "Quel pourcentage des élèves fait partie d'un club ?", "sport"],
["À un test de " + n + " questions, Liam répond juste à " + k + " questions.", "Quel est son pourcentage de réponses justes ?", "test"],
["Un sac contient " + n + " billes, dont " + k + " rouges.", "Quel pourcentage des billes est rouge ?", "billes"]]);
return Qv(x[0] + " " + x[1] + " (donne seulement le nombre)", k / n * 100, M(fT(k, n) + " = " + N(k / n) + " = " + N(k / n * 100) + "\\,\\%") + ".",
{ plain: true, ctx: x[2], guide: [GS("La fraction " + M(fT(k, n)) + " en nombre décimal ?", k / n, M(N(k / n)) + "."), GS("En pourcentage (multiplie par 100) ?", k / n * 100, M(N(k / n * 100) + "\\,\\%") + ".")],
traps: [TR(k / n, "C'est l'écriture décimale ; pour un pourcentage, multiplie par 100."), TR(k, "Le nombre " + k + " n'est un pourcentage que si le total vaut 100.")] }); },
],
2: [
() => { const [a, b] = pk([[1, 8], [3, 8], [5, 8], [7, 40], [9, 40], [3, 16], [13, 40], [7, 8], [11, 20], [3, 125], [21, 25]]);
return Qv("Écris " + M(fT(a, b)) + " en pourcentage (donne seulement le nombre).", a / b * 100, M(fT(a, b) + " = " + N(a / b) + " = " + N(a / b * 100) + "\\,\\%") + ".",
{ plain: true, ctx: "f2p", guide: [GS("Écriture décimale de " + M(fT(a, b)) + " ?", a / b, M(N(a / b)) + "."), GS("En pourcentage (multiplie par 100) ?", a / b * 100, M(N(a / b * 100) + "\\,\\%") + ".")],
traps: [TR(a / b, "C'est l'écriture décimale ; multiplie par 100 pour le pourcentage.")] }); },
() => { const a = pk([1, 2, 4, 5, 7, 8, 3, 6]), res = rq(a, 9);
return Qv("Écris " + M(per(a)) + " (soit " + M("0{,}" + String(a).repeat(4) + "\\ldots") + ") sous forme de fraction irréductible.", a / 9, "Avec " + M("x = " + per(a)) + " : " + M("10x - x = " + a) + ", donc " + M("9x = " + a) + " et " + M("x = " + fT(a, 9) + (res[1] !== 9 ? " = " + qT(res) : "")) + ".",
{ ctx: "per1", guide: [GS("Pose " + M("x = 0{,}" + String(a).repeat(3) + "\\ldots") + ". Alors " + M("10x = " + a + "{,}" + String(a).repeat(3) + "\\ldots") + ". Combien vaut " + M("10x - x") + " ?", a, M("10x - x = " + a) + " : les décimales s'annulent."), GS("Donc " + M("9x = " + a) + ". Que vaut " + M("x") + " (fraction irréductible) ?", a / 9, M("x = " + qT(res)) + ".")],
traps: [TR(a / 10, M(fT(a, 10) + " = 0{," + "}" + a) + " s'arrête après un chiffre ; " + M(per(a)) + " continue : c'est " + M(fT(a, 9)) + ".")] }); },
() => { let f, d, p; do { f = pk([[3, 8], [2, 5], [5, 8], [3, 4], [7, 20], [9, 25], [1, 3], [2, 3]]); d = pk([0.38, 0.4, 0.62, 0.72, 0.36, 0.35, 0.3, 0.65]); p = pk([37, 41, 60, 74, 33, 66, 39]); } while (new Set([f[0] / f[1], d, p / 100]).size < 3 || [f[0] / f[1], d, p / 100].sort((x, y) => y - x)[0] - [f[0] / f[1], d, p / 100].sort((x, y) => y - x)[1] < 0.004);
const vals = [f[0] / f[1], d, p / 100], best = Math.max(...vals), second = vals.sort((x, y) => y - x)[1];
return Qv("Quel est le plus grand de ces nombres : " + M(fT(f[0], f[1])) + ", " + T(d) + " ou " + M(p + "\\,\\%") + " ? Donne sa valeur en nombre décimal" + (f[1] === 3 ? " (arrondie au millième s'il le faut)" : "") + ".", r12(best),
M(fT(f[0], f[1]) + (f[1] === 3 ? " \\approx " + N(+(f[0] / f[1]).toFixed(3)) : " = " + N(f[0] / f[1]))) + ", " + M(p + "\\,\\% = " + N(p / 100)) + " : le plus grand vaut " + M(N(+best.toFixed(3))) + ".",
{ plain: true, ctx: "compare", round: f[1] === 3 && best === f[0] / f[1] ? 0.001 : undefined, guide: [GS("Écris " + M(fT(f[0], f[1])) + " en décimal" + (f[1] === 3 ? " (au millième)" : "") + ".", f[0] / f[1], M(N(+(f[0] / f[1]).toFixed(3))) + ".", f[1] === 3 ? 0.001 : undefined), GS("Écris " + M(p + "\\,\\%") + " en décimal.", p / 100, M(N(p / 100)) + "."), GS("Le plus grand des trois ?", r12(best), M(N(+best.toFixed(3))) + ".", f[1] === 3 && best === f[0] / f[1] ? 0.001 : undefined)],
traps: [TR(r12(second), "Compare les trois écritures décimales : il y a plus grand.")] }); },
() => { const p = pk([35, 12, 24, 36, 45, 64, 85, 4, 15, 125, 8, 140]), res = rq(p, 100), g = gcd2(p, 100);
return Qv("Écris " + M(p + "\\,\\%") + " sous forme de fraction irréductible.", p / 100, M(p + "\\,\\% = " + fT(p, 100) + " = " + qT(res)) + " (simplifiée par " + M(g) + ").",
{ ctx: "p2f", guide: [GS(M(p + "\\,\\% = " + fT(p, 100)) + ". Par quel nombre (le plus grand possible) peut-on simplifier ?", g, "PGDC de " + M(p) + " et " + M(100) + " : " + M(g) + "."), GS("Fraction irréductible ?", p / 100, M(qT(res)) + ".")],
traps: [TR(100 / p, "La fraction est " + M(fT(p, 100)) + " : " + M(p) + " au numérateur."), TR(p / 10, "Pour cent : sur 100.")] }); },
],
3: [
() => { const ab = pk([12, 27, 36, 45, 18, 54, 81, 15, 24, 63, 9, 72]), s = ab < 10 ? "0" + ab : String(ab), res = rq(ab, 99);
return Qv("Écris " + M(per(s)) + " sous forme de fraction irréductible.", ab / 99, "Avec " + M("x = " + per(s)) + " : " + M("100x - x = " + ab) + ", donc " + M("x = " + fT(ab, 99) + " = " + qT(res)) + ".",
{ ctx: "per2", guide: [GS("La période a 2 chiffres : on multiplie par 100. Avec " + M("x = 0{,}" + s + s + "\\ldots") + ", combien vaut " + M("100x - x") + " ?", ab, M("100x - x = " + ab) + "."), GS("Donc " + M("99x = " + ab) + ". Que vaut " + M("x") + " (fraction irréductible) ?", ab / 99, M(qT(res)) + ".")],
traps: [TR(ab / 100, M(fT(ab, 100)) + " s'arrête ; " + M(per(s)) + " se répète : on divise par 99."), TR(ab / 9, "La période a deux chiffres : multiplie par 100 (et non 10), d'où 99.")] }); },
() => { const [a, b] = pk([[1, 6], [8, 3], [4, 6], [2, 3], [1, 3], [5, 8], [3, 8], [7, 2], [5, 4]]), top = 10 * a + b - a, res = rq(top, 90);
return Qv("Écris " + M("0{," + "}" + a + "\\overline{" + b + "}") + " (soit " + M("0{,}" + a + String(b).repeat(4) + "\\ldots") + ") sous forme de fraction irréductible.", top / 90,
"Avec " + M("x = 0{,}" + a + "\\overline{" + b + "}") + " : " + M("100x - 10x = " + (10 * a + b) + " - " + a + " = " + top) + ", donc " + M("90x = " + top) + " et " + M("x = " + qT(res)) + ".",
{ ctx: "permixte", guide: [GS(M("10x = " + a + "{,}" + String(b).repeat(3) + "\\ldots") + " et " + M("100x = " + (10 * a + b) + "{,}" + String(b).repeat(3) + "\\ldots") + ". Combien vaut " + M("100x - 10x") + " ?", top, M((10 * a + b) + " - " + a + " = " + top) + "."), GS("Donc " + M("90x = " + top) + ". Que vaut " + M("x") + " (fraction irréductible) ?", top / 90, M(qT(res)) + ".")],
traps: [TR((10 * a + b) / 99, "La période ne commence pas tout de suite : le chiffre " + M(a) + " ne se répète pas."), TR((10 * a + b) / 90, "Il faut retirer la partie qui ne se répète pas : " + M((10 * a + b) + " - " + a) + ".")] }); },
() => { const p = pk([20, 25, 40, 50, 60, 75, 30, 80]), b = pk([3, 4, 5, 7, 8, 9]), a = cop(1, b), res = qm([p, 100], [a, b]);
return Qv("Calcule " + M(p + "\\,\\%") + " de " + M(fT(a, b)) + " (fraction irréductible).", qv(res), M(fT(p, 100) + " \\cdot " + fT(a, b) + " = " + qT(rq(p, 100)) + " \\cdot " + fT(a, b) + " = " + qT(res)) + ".",
{ ctx: "pdefrac", guide: [GS(M(p + "\\,\\%") + " en fraction irréductible ?", p / 100, M(fT(p, 100) + " = " + qT(rq(p, 100))) + "."), GS("« De » veut dire « fois » : " + M(qT(rq(p, 100)) + " \\cdot " + fT(a, b)) + " = ?", qv(res), M(qT(res)) + ".")],
traps: [TR(p * a / b, "Il faut d'abord écrire " + M(p + "\\,\\%") + " comme " + M(fT(p, 100)) + "."), TR(a / b - p / 100, "« " + p + " % de » est une multiplication.")] }); },
() => { const [a, b] = pk([[1, 5], [1, 4], [1, 10], [1, 2], [2, 5], [3, 10]]), p = pk([10, 20, 25, 50, 30]), k1 = 1 - a / b, k2 = 1 - p / 100, tot = r12(100 * (1 - k1 * k2));
return Qv("Un prix baisse d'abord de " + M(fT(a, b)) + ", puis le nouveau prix baisse de " + M(p + "\\,\\%") + ". De quel pourcentage le prix a-t-il baissé en tout ? (donne seulement le nombre)", tot,
"Il reste " + M(N(r12(k1)) + " \\cdot " + N(k2) + " = " + N(r12(k1 * k2))) + " du prix, soit une baisse de " + M(N(tot) + "\\,\\%") + " (et non " + M(N(r12(100 * a / b + p)) + "\\,\\%") + ").",
{ plain: true, ctx: "soldes", guide: [GS("Après la première baisse, quelle part du prix reste-t-il ? (décimal)", r12(k1), M("1 - " + fT(a, b) + " = " + N(r12(k1)))), GS("Après la deuxième, quelle part reste-t-il ? (" + M(N(r12(k1)) + " \\cdot " + N(k2)) + ")", r12(k1 * k2), M(N(r12(k1 * k2))) + "."), GS("Baisse totale en % ?", tot, M("1 - " + N(r12(k1 * k2)) + " = " + N(r12(1 - k1 * k2))) + ", soit " + M(N(tot) + "\\,\\%") + ".")],
traps: [TR(r12(100 * a / b + p), "Les baisses ne s'additionnent pas : la deuxième porte sur le prix déjà baissé.")] }); },
],
};


const B = () => pk([2, 3, 5, 7, 10, 4, 6]);
const box = "\\square";
const PUISS = {
1: [
() => { const a = B(), m = R.int(2, 6), n = R.int(2, 6);
return Qv("Complète : " + M(a + "^{" + m + "} \\cdot " + a + "^{" + n + "} = " + a + "^{" + box + "}") + ". Quel est l'exposant ?", m + n, "Même base : on additionne les exposants. " + M(a + "^{" + m + "+" + n + "} = " + a + "^{" + (m + n) + "}") + ".",
{ final: true, ctx: "prod", guide: [GS(M(a + "^{" + m + "}") + " contient " + M(m) + " facteurs " + M(a) + ", et " + M(a + "^{" + n + "}") + " en contient " + M(n) + ". Combien de facteurs " + M(a) + " en tout ?", m + n, M(m + " + " + n + " = " + (m + n)) + "."), GS("Donc l'exposant ?", m + n, M(a + "^{" + (m + n) + "}") + ".")],
traps: [TR(m * n, "On ne multiplie pas les exposants : " + M(a + "^{" + m + "} \\cdot " + a + "^{" + n + "}") + " compte " + M(m + " + " + n) + " facteurs.")] }); },
() => { const a = B(), m = R.int(2, 5), n = R.int(2, 4);
return Qv("Complète : " + M("(" + a + "^{" + m + "})^{" + n + "} = " + a + "^{" + box + "}") + ". Quel est l'exposant ?", m * n, "Puissance d'une puissance : on multiplie les exposants. " + M(a + "^{" + m + " \\cdot " + n + "} = " + a + "^{" + m * n + "}") + ".",
{ final: true, ctx: "pp", guide: [GS(M("(" + a + "^{" + m + "})^{" + n + "}") + " = " + M(n) + " fois le facteur " + M(a + "^{" + m + "}") + ". Combien de facteurs " + M(a) + " en tout ? (" + M(n + " \\cdot " + m) + ")", m * n, M(m * n) + "."), GS("Donc l'exposant ?", m * n, M(a + "^{" + m * n + "}") + ".")],
traps: [TR(m + n, "Ici, on n'additionne pas : " + M(n) + " fois " + M(m) + " facteurs, c'est " + M(m + " \\cdot " + n) + ".")] }); },
() => { const a = R.int(2, 5), n = pk([2, 3, 4]), kind = R.int(0, 1), v = kind ? (-a) ** n : -(a ** n);
return Qv("Calcule : " + M(kind ? "(-" + a + ")^{" + n + "}" : "-" + a + "^{" + n + "}"), v, kind ? M("(-" + a + ")^{" + n + "} = " + v) + " : exposant " + (n % 2 ? "impair, résultat négatif" : "pair, résultat positif") + "." : M("-" + a + "^{" + n + "} = -(" + a + "^{" + n + "}) = " + v) + " : la puissance ne porte que sur " + M(a) + ".",
{ final: true, ctx: "signe", guide: [GS("D'abord " + M(a + "^{" + n + "}") + " = ?", a ** n, M(a ** n) + "."), GS(kind ? "Le signe : " + M(n) + " facteurs négatifs. Résultat ?" : "Le « − » devant n'est pas dans la puissance. Résultat ?", v, M(v) + ".")],
traps: [TR(-v, kind ? "Un nombre pair de facteurs négatifs donne un résultat positif, un nombre impair un résultat négatif." : "Sans parenthèses, la puissance ne porte que sur " + M(a) + " : le signe « − » reste devant."), TR(kind ? -a * n : -(a * n), M(a + "^{" + n + "}") + " n'est pas " + M(a + " \\cdot " + n) + " : c'est " + M(a) + " multiplié " + M(n) + " fois par lui-même.")] }); },
() => { const a = B(), n = R.int(2, 5), m = n + R.int(2, 6);
return Qv("Complète : " + M("\\frac{" + a + "^{" + m + "}}{" + a + "^{" + n + "}} = " + a + "^{" + box + "}") + ". Quel est l'exposant ?", m - n, "Quotient de même base : on soustrait les exposants. " + M(a + "^{" + m + " - " + n + "} = " + a + "^{" + (m - n) + "}") + ".",
{ final: true, ctx: "quot", guide: [GS("On simplifie " + M(n) + " facteurs " + M(a) + " en haut et en bas. Combien en reste-t-il en haut ? (" + M(m + " - " + n) + ")", m - n, M(m - n) + "."), GS("Donc l'exposant ?", m - n, M(a + "^{" + (m - n) + "}") + ".")],
traps: [TR(m / n, "Pour un quotient, on soustrait les exposants (on ne les divise pas)."), TR(m + n, "Pour un quotient, on soustrait les exposants.")] }); },
],
2: [
() => { const a = B(), m = R.int(2, 5), n = m + R.int(2, 5);
return Qv("Complète : " + M("\\frac{" + a + "^{" + m + "}}{" + a + "^{" + n + "}} = " + a + "^{" + box + "}") + ". Quel est l'exposant ?", m - n, M(a + "^{" + m + " - " + n + "} = " + a + "^{" + (m - n) + "}") + " : il reste plus de facteurs en bas, l'exposant est négatif.",
{ final: true, ctx: "quotneg", guide: [GS("On soustrait les exposants : " + M(m + " - " + n) + " = ?", m - n, M(m - n) + "."), GS("Donc l'exposant ?", m - n, M(a + "^{" + (m - n) + "} = \\frac{1}{" + a + "^{" + (n - m) + "}}") + ".")],
traps: [TR(n - m, "Il y a plus de facteurs au dénominateur : l'exposant est négatif (" + M(m + " - " + n) + ")."), TR(m + n, "Pour un quotient, on soustrait les exposants.")] }); },
() => { const a = R.int(2, 5), n = pk([1, 2, 3]), v = 1 / a ** n;
return Qv("Calcule " + M(a + "^{-" + n + "}") + " (fraction).", v, M(a + "^{-" + n + "} = \\frac{1}{" + a + "^{" + n + "}} = " + fT(1, a ** n)) + ".",
{ final: true, ctx: "negexp", guide: [GS("Un exposant négatif donne l'inverse : " + M(a + "^{-" + n + "} = \\frac{1}{" + a + "^{" + n + "}}") + ". Combien vaut " + M(a + "^{" + n + "}") + " ?", a ** n, M(a ** n) + "."), GS("Donc " + M(a + "^{-" + n + "}") + " = ?", v, M(fT(1, a ** n)) + ".")],
traps: [TR(-(a ** n), "Un exposant négatif ne rend pas le nombre négatif : il donne l'inverse, " + M(fT(1, a ** n)) + "."), TR(-a * n, M(a + "^{-" + n + "}") + " n'est pas " + M(a + " \\cdot (-" + n + ")") + ".")] }); },
() => { const [a, b] = pk([[2, 5], [4, 25], [5, 20], [2, 50]]), n = R.int(2, 4), v = (a * b) ** n;
return Qv("Calcule astucieusement : " + M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "}"), v, "Même exposant : " + M("(" + a + " \\cdot " + b + ")^{" + n + "} = " + a * b + "^{" + n + "} = " + N(v)) + ".",
{ final: true, ctx: "astuce", guide: [GS("Même exposant : on regroupe les bases. " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + "."), GS(M(a * b + "^{" + n + "}") + " = ?", v, M(N(v)) + ".")],
traps: [TR((a * b) ** (2 * n), "On n'additionne les exposants que si la base est la même ; ici les bases diffèrent mais les exposants sont égaux."), TR(a * b * n, M(a * b + "^{" + n + "}") + " n'est pas " + M(a * b + " \\cdot " + n) + ".")] }); },
() => { const m = nz(-6, 7), n = nz(-6, 6), p = nz(-5, 5), e = m + n - p; if (e === 0 || e === 1) return null;
return Qv("Complète : " + M("\\frac{10^{" + m + "} \\cdot 10^{" + n + "}}{10^{" + p + "}} = 10^{" + box + "}") + ". Quel est l'exposant ?", e, M("10^{" + m + " + (" + n + ") - (" + p + ")} = 10^{" + e + "}") + ".",
{ final: true, ctx: "dix", guide: [GS("Numérateur : " + M("10^{" + m + "} \\cdot 10^{" + n + "} = 10^{" + box + "}") + ". Exposant ?", m + n, M(m + " + (" + n + ") = " + (m + n)) + "."), GS("Divise par " + M("10^{" + p + "}") + " : exposant final ?", e, M((m + n) + " - (" + p + ") = " + e) + ".")],
traps: [TR(m + n + p, "On divise par " + M("10^{" + p + "}") + " : on soustrait son exposant."), TR(m - n - p, "Attention aux signes : " + M(m + " + (" + n + ")") + ", puis on soustrait " + M(par(p)) + ".")] }); },
],
3: [
() => { const a = pk([2, 3, 5, 7]), m = nz(-3, 4), n = R.int(2, 3), p = nz(-5, 5), q = nz(-5, 5), e = m * n + p - q; if (e === 0 || e === 1 || m === 1) return null;
return Qv("Complète : " + M("\\frac{(" + a + "^{" + m + "})^{" + n + "} \\cdot " + a + "^{" + p + "}}{" + a + "^{" + q + "}} = " + a + "^{" + box + "}") + ". Quel est l'exposant ?", e,
M(a + "^{" + m * n + "} \\cdot " + a + "^{" + p + "} : " + a + "^{" + q + "} = " + a + "^{" + (m * n) + " + (" + p + ") - (" + q + ")} = " + a + "^{" + e + "}") + ".",
{ final: true, ctx: "mix", guide: [GS(M("(" + a + "^{" + m + "})^{" + n + "} = " + a + "^{" + box + "}") + " : exposant ?", m * n, M(m + " \\cdot " + n + " = " + m * n) + "."), GS("Fois " + M(a + "^{" + p + "}") + " : exposant ?", m * n + p, M(m * n + " + (" + p + ") = " + (m * n + p)) + "."), GS("Divisé par " + M(a + "^{" + q + "}") + " : exposant final ?", e, M((m * n + p) + " - (" + q + ") = " + e) + ".")],
traps: [TR(m + n + p - q, "Puissance d'une puissance : on multiplie les exposants (" + M(m + " \\cdot " + n) + ")."), TR(m * n + p + q, "On divise : on soustrait l'exposant du dénominateur.")] }); },
() => { const [a, n, b, k] = pk([[2, 1, 4, 1], [2, 2, 3, 1], [3, 1, 6, 1], [2, 1, 3, 2], [5, 1, 2, 2], [4, 1, 2, 3], [3, 2, 2, 1], [10, 1, 5, 1]]), res = qa([1, a ** n], [1, b ** k]);
return Qv(FI + M(a + "^{-" + n + "} + " + b + "^{-" + k + "}"), qv(res), M(fT(1, a ** n) + " + " + fT(1, b ** k) + " = " + qT(res)) + ".",
{ final: true, ctx: "sommeneg", guide: [GS(M(a + "^{-" + n + "}") + " = ? (fraction)", 1 / a ** n, M(fT(1, a ** n)) + "."), GS(M(b + "^{-" + k + "}") + " = ? (fraction)", 1 / b ** k, M(fT(1, b ** k)) + "."), GS("Somme ?", qv(res), M(qT(res)) + ".")],
traps: [TR(-(a ** n) - b ** k, "Un exposant négatif donne l'inverse, pas un nombre négatif."), TR(1 / (a ** n + b ** k), "On n'additionne pas les dénominateurs : mets les fractions au même dénominateur.")] }); },
() => { const [a, b] = pk([[2, 3], [2, 5], [3, 5]]), n = R.int(3, 5), p = R.int(1, n - 1), q = R.int(1, n), v = a ** (n - p) * b ** (n - q); if (n - p === 1 && n - q <= 1) return null;
return Qv("Calcule sans calculatrice : " + M("\\frac{" + a * b + "^{" + n + "}}{" + a + "^{" + p + "} \\cdot " + b + "^{" + q + "}}").replace(/\^\{1\}/g, ""), v,
M(a * b + "^{" + n + "} = " + a + "^{" + n + "} \\cdot " + b + "^{" + n + "}") + ", donc " + M(a + "^{" + (n - p) + "} \\cdot " + b + "^{" + (n - q) + "} = " + v).replace(/\^\{1\}/g, "").replace(/ \\cdot [235]\^\{0\}/, "") + ".",
{ final: true, ctx: "decomp", guide: [GS(M(a * b + "^{" + n + "} = " + a + "^{" + n + "} \\cdot " + b + "^{" + n + "}") + ". Il reste " + M(a + "^{" + box + "}") + " : exposant ?", n - p, M(n + " - " + p + " = " + (n - p)) + "."), GS("Et " + M(b + "^{" + box + "}") + " : exposant ?", n - q, M(n + " - " + q + " = " + (n - q)) + "."), GS("Valeur ?", v, M(v) + ".")],
traps: [TR(a * b, "Simplifie facteur par facteur : décompose " + M(a * b + "^{" + n + "}") + " en " + M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "}") + "."), TR((a * b) ** (n - p - q), "Les bases " + M(a) + " et " + M(b) + " se traitent séparément.")] }); },
() => { let a, b; do { a = R.int(2, 5); b = R.int(2, 7); } while (gcd2(a, b) !== 1 || a === b); const n = pk([2, 3]), v = b ** n / a ** n;
return Qv("Calcule " + M("\\left(" + fT(a, b) + "\\right)^{-" + n + "}") + " (fraction).", v, "Exposant négatif : on inverse. " + M("\\left(" + fT(b, a) + "\\right)^{" + n + "} = " + fT(b ** n, a ** n)) + ".",
{ final: true, ctx: "fracneg", guide: [GS("On inverse la fraction : " + M("\\left(" + fT(a, b) + "\\right)^{-" + n + "} = \\left(" + fT(b, a) + "\\right)^{" + n + "}") + ". Numérateur " + M(b + "^{" + n + "}") + " = ?", b ** n, M(b ** n) + "."), GS("Résultat ?", v, M(fT(b ** n, a ** n)) + ".")],
traps: [TR(a ** n / b ** n, "L'exposant négatif inverse la fraction."), TR(-(a ** n) / b ** n, "Un exposant négatif ne change pas le signe : il inverse.")] }); },
],
};


const mant = () => pk([1.2, 1.5, 2.4, 3.6, 4.2, 4.5, 5.8, 6.3, 7.25, 8.1, 9.4, 2.05, 3.08, 1.75, 6.02]);
const sciGuide = (v, m, e, what) => [
GS("Le nombre entre 1 et 10 (on garde les chiffres significatifs" + (what ? ", " + what : "") + ") ?", m, M(N(m)) + "."),
GS("De combien de rangs faut-il déplacer la virgule pour passer de " + M(N(m)) + " à " + M(N(v)) + " ? L'exposant (" + (e < 0 ? "négatif : le nombre est plus petit que 1" : "positif : le nombre est plus grand que 10") + ") ?", e, M("10^{" + e + "}") + "."),
GSci("Écris le résultat en notation scientifique (par exemple " + M("4{,}5 \\cdot 10^{-3}") + ").", v, M(S(m, e)) + ".")];
const SCI = {
1: [
() => { const m = mant(), e = R.int(4, 9), v = sv(m, e);
return Qv("Écris " + T(v) + " en notation scientifique.", v, M(N(v) + " = " + S(m, e)) + ".", { sci: true, ctx: "grand", guide: sciGuide(v, m, e),
traps: [TR(sv(m, e + 1), "Compte les rangs : de " + M(N(m)) + " à " + M(N(v)) + ", la virgule se déplace de " + M(e) + " rangs."), TR(sv(m, e - 1), "Compte les rangs : il en faut " + M(e) + "."), TR(sv(m, -e), "Le nombre est plus grand que 10 : l'exposant est positif.")] }); },
() => { const m = mant(), e = -R.int(2, 7), v = sv(m, e);
return Qv("Écris " + T(v) + " en notation scientifique.", v, M(N(v) + " = " + S(m, e)) + ".", { sci: true, ctx: "petit", guide: sciGuide(v, m, e),
traps: [TR(sv(m, -e), "Le nombre est plus petit que 1 : l'exposant est négatif."), TR(sv(m, e + 1), "Compte les rangs : de " + M(N(m)) + " à " + M(N(v)) + ", la virgule se déplace de " + M(-e) + " rangs."), TR(sv(m, e - 1), "Compte les rangs : il en faut " + M(-e) + ".")] }); },
() => { const m = mant(), e = pk([-4, -3, -2, 3, 4, 5]), v = sv(m, e);
return Qv("Écris " + M(S(m, e)) + " en nombre décimal.", v, M(S(m, e) + " = " + N(v)) + " (virgule déplacée de " + Math.abs(e) + " rangs vers la " + (e > 0 ? "droite" : "gauche") + ").",
{ plain: true, ctx: "versdec", guide: [GS("L'exposant est " + M(e) + " : la virgule se déplace de " + M(Math.abs(e)) + " rangs vers la " + (e > 0 ? "droite (le nombre grandit)" : "gauche (le nombre devient plus petit que 1)") + ". Dans quel sens ? Tape " + M("1") + " pour la droite, " + M("-1") + " pour la gauche.", e > 0 ? 1 : -1, e > 0 ? "Vers la droite." : "Vers la gauche."), GS("Écriture décimale ?", v, M(N(v)) + ".")],
traps: [TR(sv(m, -e), "Exposant " + (e > 0 ? "positif : le nombre est grand" : "négatif : le nombre est plus petit que 1") + "."), TR(sv(m, e > 0 ? e - 1 : e + 1), "Compte bien : " + Math.abs(e) + " rangs.")] }); },
() => { const x = pk([
["La distance moyenne de la Terre au Soleil est d'environ 150 millions de km.", 1.5, 8, "km", "dist"],
["Un cheveu a une épaisseur d'environ " + M("0{,}00007") + " m.", 7, -5, "m", "cheveu"],
["Un virus de la grippe mesure environ " + M("0{,}0000001") + " m.", 1, -7, "m", "virus"],
["La Terre compte environ 8,1 milliards d'habitants.", 8.1, 9, "", "pop"],
["Une bactérie mesure environ " + M("0{,}000002") + " m.", 2, -6, "m", "bacterie"],
["La masse de la Lune est d'environ 73 milliards de milliards de tonnes, soit " + M("73\\text{'}000\\text{'}000\\text{'}000\\text{'}000\\text{'}000\\text{'}000") + " t.", 7.3, 19, "t", "lune"],
["Le cœur humain bat environ 3 milliards de fois au cours d'une vie.", 3, 9, "", "coeur"]]);
const v = sv(x[1], x[2]);
return Qv(x[0] + " Écris ce nombre en notation scientifique" + (x[3] ? " (en " + x[3] + ")" : "") + ".", v, M(S(x[1], x[2])) + (x[3] ? " " + x[3] : "") + ".",
{ sci: true, ctx: x[4], guide: x[0].includes("\\(") ? sciGuide(v, x[1], x[2]) : [GS("Écris d'abord ce nombre en chiffres" + (x[3] ? " (en " + x[3] + ")" : "") + ".", v, M(N(v)) + "."), ...sciGuide(v, x[1], x[2]).slice(1)],
traps: [TR(sv(x[1], -x[2]), "Vérifie le signe de l'exposant : " + (x[2] > 0 ? "nombre plus grand que 10, exposant positif." : "nombre plus petit que 1, exposant négatif.")), TR(sv(x[1], x[2] + (x[2] > 0 ? 1 : -1)), "Compte les rangs un par un.")] }); },
],
2: [
() => { const m = mant(), sh = pk([1, 2, -1, -2, -3]), e = nz(-6, 8), shown = r12(m * 10 ** sh), e0 = e - sh, v = sv(m, e);
if (e0 === 0 || e0 === 1) return null;
return Qv("Écris en notation scientifique : " + M(N(shown) + " \\cdot 10^{" + e0 + "}"), v, M(N(shown) + " = " + S(m, sh)) + ", donc " + M(S(m, sh) + " \\cdot 10^{" + e0 + "} = " + S(m, e)) + ".",
{ sci: true, ctx: "renorm", guide: [GS("Écris " + M(N(shown)) + " en notation scientifique : " + M(N(m) + " \\cdot 10^{" + box + "}") + ". Exposant ?", sh, M(N(shown) + " = " + S(m, sh)) + "."), GS("Additionne les exposants : " + M(sh + " + (" + e0 + ")") + " = ?", e, M(e) + "."), GSci("Résultat en notation scientifique ?", v, M(S(m, e)) + ".")],
traps: [TR(sv(m, e0 - sh), "Si le premier nombre devient " + (sh > 0 ? "plus petit" : "plus grand") + ", l'exposant doit " + (sh > 0 ? "augmenter" : "diminuer") + " d'autant : on additionne " + M(par(sh)) + "."), TR(sv(m, e0), "Le premier facteur a changé : il faut corriger l'exposant.")] }); },
() => { let m1, e1, m2, e2; do { m1 = mant(); m2 = mant(); e1 = nz(-6, 9); e2 = e1 + pk([-1, 1, 0]); } while (sv(m1, e1) === sv(m2, e2));
const a = sv(m1, e1), b = sv(m2, e2), big = Math.max(a, b), small = Math.min(a, b);
return Qv("Quel est le plus grand nombre : " + M(S(m1, e1)) + " ou " + M(S(m2, e2)) + " ? Recopie-le.", big, "On compare d'abord les exposants" + (e1 === e2 ? " (égaux), puis les nombres devant" : "") + " : le plus grand est " + M(S(...norm(big))) + ".",
{ sci: true, ctx: "comparer", guide: [GS("Le plus grand exposant ?", Math.max(e1, e2), e1 === e2 ? "Les exposants sont égaux : on compare les nombres devant." : "Le plus grand exposant l'emporte, quel que soit le nombre devant."), GSci("Le plus grand nombre ?", big, M(S(...norm(big))) + ".")],
traps: [TR(small, e1 === e2 ? "Même exposant : compare les nombres devant." : "C'est l'exposant qui compte d'abord : " + M("10^{" + Math.max(e1, e2) + "}") + " est " + (10 ** Math.abs(e1 - e2)) + " fois plus grand que " + M("10^{" + Math.min(e1, e2) + "}") + ".")] }); },
() => { const x = pk([
[R.int(15, 95) / 10, 5, "km", "m", 3, "dist-km"],
[pk([450, 520, 680, 380, 700]), 0, "nm", "m", -9, "nm"],
[pk([7, 12, 25, 80, 3.5]), 0, "µm", "m", -6, "um"],
[pk([1.5, 3.2, 6.4, 2.8]), 6, "km", "m", 3, "km6"],
[pk([2.5, 4, 7.5, 1.2, 35]), 0, "mg", "kg", -6, "mg"]]);
const val = x[1] ? sv(x[0], x[1]) : x[0], v = r12(val * 10 ** x[4]), [mm, ee] = norm(v);
return Qv("Convertis " + M((x[1] ? S(x[0], x[1]) : N(x[0])) + u(x[2])) + " en " + x[3] + ". Écris le résultat en notation scientifique.", v,
M("1" + u(x[2]) + " = 10^{" + x[4] + "}" + u(x[3])) + " ; " + M((x[1] ? S(x[0], x[1]) : N(x[0])) + " \\cdot 10^{" + x[4] + "} = " + S(mm, ee)) + " " + x[3] + ".",
{ sci: true, ctx: x[5], guide: [GS("Combien de " + x[3] + " dans 1 " + x[2] + " ? Donne l'exposant de 10.", x[4], M("1" + u(x[2]) + " = 10^{" + x[4] + "}" + u(x[3])) + "."), GSci("Multiplie et écris en notation scientifique.", v, M(S(mm, ee)) + ".")],
traps: [TR(r12(val * 10 ** -x[4]), "Tu as converti dans le mauvais sens : " + x[2] + " → " + x[3] + (x[4] > 0 ? ", le nombre grandit." : ", le nombre devient plus petit."))] }); },
],
3: [
() => { const x = pk([[2.5, "km²", "m²", 6, "km2"], [35, "mm²", "m²", -6, "mm2"], [4.2, "cm³", "m³", -6, "cm3"], [1.8, "km³", "m³", 9, "km3"], [450, "cm²", "m²", -4, "cm2"], [6, "dm³", "m³", -3, "dm3"]]), v = r12(x[0] * 10 ** x[3]), [mm, ee] = norm(v);
return Qv("Convertis " + M(N(x[0])) + " " + x[1] + " en " + x[2] + ". Écris le résultat en notation scientifique.", v, M("1" + u(x[1].replace(/[²³]/, "")) + " = 10^{" + x[3] / (x[1].includes("³") ? 3 : 2) + "}" + u(x[2].replace(/[²³]/, ""))) + ", donc 1 " + x[1] + " " + M("= 10^{" + x[3] + "}") + " " + x[2] + " ; " + M(N(x[0]) + " \\cdot 10^{" + x[3] + "} = " + S(mm, ee)) + " " + x[2] + ".",
{ sci: true, ctx: x[4], guide: [GS("Combien de " + x[2] + " dans 1 " + x[1] + " ? Donne l'exposant de 10 (pense " + (x[1].includes("³") ? "au cube" : "au carré") + ").", x[3], M("10^{" + x[3] + "}") + " : l'exposant de la conversion des longueurs, " + (x[1].includes("³") ? "multiplié par 3." : "multiplié par 2.")), GSci("Multiplie et écris en notation scientifique.", v, M(S(mm, ee)) + ".")],
traps: [TR(r12(x[0] * 10 ** (x[3] / (x[1].includes("³") ? 3 : 2))), "Pour des " + (x[1].includes("³") ? "volumes, l'exposant est triplé" : "aires, l'exposant est doublé") + " : 1 " + x[1] + " = " + M("10^{" + x[3] + "}") + " " + x[2] + ".")] }); },
() => { const m1 = pk([3, 4, 5, 6, 2]), e1 = R.int(3, 6), m2 = pk([2, 1.5, 5, 4]), e2 = e1 - R.int(0, 2), v = sv(m1, e1) + sv(m2, e2), [mm, ee] = norm(v);
return Qv("Calcule et donne le résultat en notation scientifique : " + M(S(m1, e1) + " + " + S(m2, e2)), v, "Pour additionner, on écrit les deux nombres avec la même puissance de 10 (ou en décimal) : " + M(N(sv(m1, e1)) + " + " + N(sv(m2, e2)) + " = " + N(v) + " = " + S(mm, ee)) + ".",
{ sci: true, ctx: "somme", guide: [GS("Écris " + M(S(m1, e1)) + " en nombre décimal.", sv(m1, e1), M(N(sv(m1, e1))) + "."), GS("Et " + M(S(m2, e2)) + " ?", sv(m2, e2), M(N(sv(m2, e2))) + "."), GSci("Additionne et écris en notation scientifique.", v, M(N(v) + " = " + S(mm, ee)) + ".")],
traps: [TR(sv(m1 + m2, e1 + e2), "Pour une somme, on n'additionne pas les exposants : il faut la même puissance de 10."), TR(sv(m1 + m2, e1), "Les puissances de 10 sont différentes : on ne peut pas additionner directement les nombres devant.")] }); },
() => { const m = pk([6, 4.5, 3, 2.4, 8, 7.2]), e = ne1(-4, 9), sh = R.int(1, 3);
if (e - sh === 0 || e - sh === 1) return null;
const shownM = r12(m / 10 ** sh), v = sv(m, e - sh);
return Qv("Écris en notation scientifique : " + M(N(shownM) + " \\cdot 10^{" + e + "}"), v, M(N(shownM) + " = " + S(m, -sh)) + ", donc " + M(S(m, -sh) + " \\cdot 10^{" + e + "} = " + S(m, e - sh)) + ".",
{ sci: true, ctx: "renorm-petit", guide: [GS(M(N(shownM) + " = " + N(m) + " \\cdot 10^{" + box + "}") + " : exposant ?", -sh, M(-sh) + "."), GS("Additionne les exposants : " + M("-" + sh + " + " + e) + " = ?", e - sh, M(e - sh) + "."), GSci("Résultat ?", v, M(S(m, e - sh)) + ".")],
traps: [TR(sv(m, e + sh), "Le premier facteur grandit (" + M(N(shownM) + " \\to " + N(m)) + ") : l'exposant doit diminuer."), TR(sv(m, e), "Le premier facteur a changé : corrige l'exposant.")] }); },
],
};


const SC = (a, m, b, n, op) => { const v = op === "*" ? sv(a * b, m + n) : sv(a / b, m - n); return [v, ...norm(v)]; };
const scGuide = (a, m, b, n, op, v, mm, ee) => [
GS("Les nombres devant : " + M(N(a) + (op === "*" ? " \\cdot " : " : ") + N(b)) + " = ?", r12(op === "*" ? a * b : a / b), M(N(r12(op === "*" ? a * b : a / b))) + "."),
GS("Les puissances de 10 : exposant de " + M("10^{" + m + "}" + (op === "*" ? " \\cdot " : " : ") + "10^{" + n + "}") + " ?", op === "*" ? m + n : m - n, M(op === "*" ? m + " + (" + n + ") = " + (m + n) : m + " - (" + n + ") = " + (m - n)) + "."),
GSci("Écris le résultat en notation scientifique (le nombre devant entre 1 et 10).", v, M(S(mm, ee)) + ".")];
const SCALC = {
1: [
() => { const [a, b] = pk([[2, 3], [2, 4], [1.5, 2], [2.5, 2], [1.2, 3], [3, 3], [1.5, 4], [2, 4.5], [1.1, 5]]), m = R.int(2, 6), n = R.int(2, 6), [v, mm, ee] = SC(a, m, b, n, "*");
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ") \\cdot (" + S(b, n) + ")"), v, M(N(a) + " \\cdot " + N(b) + " = " + N(r12(a * b))) + " et " + M("10^{" + m + "} \\cdot 10^{" + n + "} = 10^{" + (m + n) + "}") + " : " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "prod", guide: scGuide(a, m, b, n, "*", v, mm, ee), traps: [TR(sv(a * b, m * n), "On additionne les exposants (on ne les multiplie pas)."), TR(sv(a + b, m + n), "Les nombres devant se multiplient.")] }); },
() => { const [a, b] = pk([[8, 2], [9, 3], [6, 4], [7.5, 2.5], [8.4, 2], [9.6, 3], [6, 1.5], [4.8, 1.6]]), m = R.int(5, 9), n = R.int(2, 4), [v, mm, ee] = SC(a, m, b, n, "/");
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ") : (" + S(b, n) + ")"), v, M(N(a) + " : " + N(b) + " = " + N(r12(a / b))) + " et " + M("10^{" + m + " - " + n + "} = 10^{" + (m - n) + "}") + " : " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "quot", guide: scGuide(a, m, b, n, "/", v, mm, ee), traps: [TR(sv(a / b, m + n), "Pour une division, on soustrait les exposants."), TR(sv(a / b, m / n), "On soustrait les exposants, on ne les divise pas.")] }); },
() => { const [a, b] = pk([[4, 5], [5, 6], [2.5, 8], [6, 7], [8, 5], [4, 7.5], [3, 9], [5, 5]]), m = R.int(2, 5), n = R.int(2, 5), [v, mm, ee] = SC(a, m, b, n, "*");
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ") \\cdot (" + S(b, n) + ")"), v, M(N(a) + " \\cdot " + N(b) + " = " + N(r12(a * b))) + " : plus grand que 10, on le réécrit " + M(S(mm, 1)) + ", donc " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "prod-renorm", guide: scGuide(a, m, b, n, "*", v, mm, ee), traps: [TR(sv(mm, m + n), "Le produit " + M(N(r12(a * b))) + " vaut " + M(S(mm, 1)) + " : l'exposant augmente de 1.")] }); },
() => { const x = pk([
["Un ordinateur effectue " + M(S(3, 9)) + " opérations par seconde. Combien d'opérations effectue-t-il en " + M(S(2, 3)) + " secondes ?", 3, 9, 2, 3, "ordi"],
["Un pays compte " + M(S(8, 6)) + " habitants. Chacun produit environ " + M(S(4, 2)) + " kg de déchets par an. Combien de kilos de déchets par an au total ?", 8, 6, 4, 2, "dechets"],
["Une colonie compte " + M(S(1.5, 4)) + " abeilles. Chacune visite environ " + M(S(2, 3)) + " fleurs par jour. Combien de fleurs sont visitées par jour ?", 1.5, 4, 2, 3, "abeilles"],
["Un câble de fibre optique transporte " + M(S(2.5, 9)) + " bits par seconde. Combien de bits en " + M(S(3, 2)) + " secondes ?", 2.5, 9, 3, 2, "fibre"]]);
const [v, mm, ee] = SC(x[1], x[2], x[3], x[4], "*");
return Qv(x[0] + " Réponds en notation scientifique.", v, M("(" + S(x[1], x[2]) + ") \\cdot (" + S(x[3], x[4]) + ") = " + S(mm, ee)) + ".",
{ sci: true, ctx: x[5], guide: scGuide(x[1], x[2], x[3], x[4], "*", v, mm, ee), traps: [TR(sv(x[1] * x[3], x[2] * x[4]), "On additionne les exposants (on ne les multiplie pas)."), TR(sv(x[1] + x[3], x[2] + x[4]), "Les nombres devant se multiplient.")] }); },
],
2: [
() => { const [a, b] = pk([[2, 3], [1.5, 4], [2.5, 3], [3, 3], [1.2, 4], [4, 2], [6, 5], [8, 2.5]]), m = ne1(-8, 5), n = nz(-6, -2), [v, mm, ee] = SC(a, m, b, n, "*");
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ") \\cdot (" + S(b, n) + ")"), v, M(N(r12(a * b)) + " \\cdot 10^{" + m + " + (" + n + ")} = " + S(mm, ee)) + ".",
{ sci: true, ctx: "prodneg", guide: scGuide(a, m, b, n, "*", v, mm, ee), traps: [TR(sv(r12(a * b), m - n), "Attention aux signes : " + M(m + " + (" + n + ") = " + (m + n)) + "."), TR(sv(a * b, m * n), "On additionne les exposants.")] }); },
() => { const [a, b] = pk([[2, 5], [1.2, 4], [3, 6], [1.5, 2.5], [2.4, 8], [1, 4], [3.6, 9]]), m = R.int(2, 6), n = ne1(-4, 3), [v, mm, ee] = SC(a, m, b, n, "/");
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ") : (" + S(b, n) + ")"), v, M(N(a) + " : " + N(b) + " = " + N(r12(a / b))) + " (plus petit que 1, on le réécrit " + M(S(mm, -1)) + ") et " + M("10^{" + m + " - (" + n + ")} = 10^{" + (m - n) + "}") + " : " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "quot-renorm", guide: scGuide(a, m, b, n, "/", v, mm, ee), traps: [TR(sv(mm, m - n), M(N(r12(a / b))) + " est plus petit que 1 : " + M(N(r12(a / b)) + " = " + S(mm, -1)) + ", l'exposant baisse de 1."), TR(sv(a / b, m + n), "Pour une division, on soustrait les exposants.")] }); },
() => { const a = pk([2, 3, 4, 1.5, 5, 1.2, 6]), m = ne1(-5, 6), k = 2, v = sv(a * a, 2 * m), [mm, ee] = norm(v);
return Qv("Calcule et donne le résultat en notation scientifique : " + M("(" + S(a, m) + ")^{2}"), v, M(N(a) + "^2 = " + N(r12(a * a))) + " et " + M("(10^{" + m + "})^2 = 10^{" + 2 * m + "}") + " : " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "carre", guide: [GS(M(N(a) + "^2") + " = ?", r12(a * a), M(N(r12(a * a))) + "."), GS("Exposant de " + M("(10^{" + m + "})^2") + " ?", 2 * m, M(2 * m) + "."), GSci("Résultat en notation scientifique ?", v, M(S(mm, ee)) + ".")],
traps: [TR(sv(a * a, m + k), "Puissance d'une puissance : on multiplie l'exposant par 2."), TR(sv(2 * a, 2 * m), "Le nombre devant est aussi élevé au carré.")] }); },
() => { const x = pk([
["Une feuille de papier a une épaisseur de " + M(S(1, -4)) + " m. Quelle est l'épaisseur d'une rame de " + M(S(5, 2)) + " feuilles (en m) ?", 1, -4, 5, 2, "feuille"],
["Un globule rouge mesure environ " + M(S(7, -6)) + " m de diamètre. On en aligne " + M(S(2.5, 13)) + " (le nombre de globules rouges d'un adulte). Quelle longueur obtient-on (en m) ?", 7, -6, 2.5, 13, "globules"],
["Une goutte d'eau contient environ " + M(S(1.7, 21)) + " molécules. Combien de molécules y a-t-il dans " + M(S(2, 4)) + " gouttes ?", 1.7, 21, 2, 4, "gouttes"],
["Un grain de sable a une masse d'environ " + M(S(6, -5)) + " kg. Quelle est la masse de " + M(S(4, 8)) + " grains (en kg) ?", 6, -5, 4, 8, "sable"]]);
const [v, mm, ee] = SC(x[1], x[2], x[3], x[4], "*");
return Qv(x[0] + " Réponds en notation scientifique.", v, M("(" + S(x[1], x[2]) + ") \\cdot (" + S(x[3], x[4]) + ") = " + S(mm, ee)) + ".",
{ sci: true, ctx: x[5], guide: scGuide(x[1], x[2], x[3], x[4], "*", v, mm, ee), traps: [TR(sv(x[1] * x[3], x[2] * x[4]), "On additionne les exposants."), TR(sv(x[1] / x[3], x[2] - x[4]), "Il faut multiplier : la quantité totale, c'est la valeur d'un élément fois le nombre d'éléments.")] }); },
],
3: [
() => { const x = pk([["la Terre au Soleil", 1.5, 8], ["la Terre à la Lune", 3.84, 5], ["la Terre à Mars (au plus près)", 5.4, 7], ["Jupiter au Soleil", 7.8, 8], ["la Terre à Vénus (au plus près)", 3.9, 7]]), [v, mm, ee] = SC(x[1], x[2], 3, 5, "/");
return Qv("La lumière parcourt " + M(S(3, 5)) + " km par seconde. La distance de " + x[0] + " vaut environ " + M(S(x[1], x[2])) + " km. Combien de secondes la lumière met-elle pour la parcourir ? (notation scientifique)", v,
"Durée = distance : vitesse = " + M("(" + S(x[1], x[2]) + ") : (" + S(3, 5) + ") = " + S(mm, ee)) + " s" + (ee >= 2 ? " (environ " + N(Math.round(v / 60)) + " min)" : "") + ".",
{ sci: true, ctx: "lumiere", guide: [GS("Durée = distance : vitesse. Les nombres devant : " + M(N(x[1]) + " : 3") + " = ?", r12(x[1] / 3), M(N(r12(x[1] / 3))) + "."), GS("Les puissances : exposant de " + M("10^{" + x[2] + "} : 10^{5}") + " ?", x[2] - 5, M(x[2] - 5) + "."), GSci("La durée en secondes, en notation scientifique ?", v, M(S(mm, ee)) + " s.")],
traps: [TR(sv(x[1] * 3, x[2] + 5), "Durée = distance divisée par la vitesse, pas multipliée."), TR(sv(r12(x[1] / 3), x[2] - 5), "Le nombre devant doit être entre 1 et 10 : réécris " + M(N(r12(x[1] / 3))) + ".")] }); },
() => { const x = pk([["une baleine bleue", 1.5, 5, "une fourmi", 3, -6, "fourmi"], ["un éléphant", 6, 3, "une abeille", 1.2, -4, "abeille"], ["la Terre", 6, 24, "la Lune", 7.5, 22, "terrelune"], ["un camion", 4, 4, "un grain de riz", 2.5, -5, "riz"]]), [v, mm, ee] = SC(x[1], x[2], x[4], x[5], "/");
return Qv("La masse de " + x[0] + " est d'environ " + M(S(x[1], x[2])) + " kg, celle de " + x[3] + " d'environ " + M(S(x[4], x[5])) + " kg. Combien de fois " + x[0] + " est-elle plus lourde ? (notation scientifique)".replace(/est-elle plus lourde/, x[0].startsWith("un ") ? "est-il plus lourd" : "est-elle plus lourde"), v,
M("(" + S(x[1], x[2]) + ") : (" + S(x[4], x[5]) + ") = " + S(mm, ee)) + ".",
{ sci: true, ctx: x[6], guide: scGuide(x[1], x[2], x[4], x[5], "/", v, mm, ee), traps: [TR(sv(x[4] / x[1], x[5] - x[2]), "On divise la grande masse par la petite."), TR(sv(r12(x[1] / x[4]), x[2] + x[5]), "Pour une division, on soustrait les exposants : " + M(x[2] + " - (" + x[5] + ")") + ".")] }); },
() => { const x = pk([[1000, 1, 9, "un milliard"], [200, 5, 8, "500 millions"], [100, 2, 8, "200 millions"], [50, 1, 7, "10 millions"]]), billets = sv(x[1], x[2]) / x[0], ep = 1e-4, v = r12(billets * ep), [mm, ee] = norm(v), [bm, be] = norm(billets);
return Qv("Un billet de " + x[0] + " CHF a une épaisseur d'environ " + M(S(1, -4)) + " m. Quelle serait la hauteur d'une pile de " + x[3] + " de francs en billets de " + x[0] + " CHF (en m, notation scientifique) ?", v,
"Nombre de billets : " + M("(" + S(x[1], x[2]) + ") : " + N(x[0]) + " = " + S(bm, be)) + " ; hauteur : " + M("(" + S(bm, be) + ") \\cdot 10^{-4} = " + S(mm, ee)) + " m.",
{ sci: true, ctx: "billets", guide: [GSci("Combien de billets ? (notation scientifique)", billets, M(S(bm, be)) + "."), GSci("Hauteur de la pile en m ?", v, M(S(mm, ee)) + " m.")],
traps: [TR(r12(sv(x[1], x[2]) * ep), "Il faut d'abord le nombre de billets : divise la somme par " + x[0] + " CHF."), TR(sv(bm, be + 4), "L'épaisseur vaut " + M("10^{-4}") + " m : on ajoute −4 à l'exposant.")] }); },
() => { const [a, b, c] = pk([[6, 4, 3], [8, 3, 4], [2, 9, 6], [5, 6, 2], [4, 4.5, 3], [9, 2, 6]]), m = ne1(-4, 6), n = ne1(-5, 5), p = ne1(-6, 4), v = sv(a * b / c, m + n - p), [mm, ee] = norm(v);
return Qv("Calcule et donne le résultat en notation scientifique : " + M("\\frac{(" + S(a, m) + ") \\cdot (" + S(b, n) + ")}{" + S(c, p) + "}"), v, M("\\frac{" + N(a * b) + "}{" + c + "} = " + N(r12(a * b / c))) + " et " + M("10^{" + m + " + (" + n + ") - (" + p + ")} = 10^{" + (m + n - p) + "}") + " : " + M(S(mm, ee)) + ".",
{ sci: true, ctx: "frac", guide: [GS("Les nombres : " + M("\\frac{" + a + " \\cdot " + N(b) + "}{" + c + "}") + " = ?", r12(a * b / c), M(N(r12(a * b / c))) + "."), GS("L'exposant : " + M(m + " + (" + n + ") - (" + p + ")") + " = ?", m + n - p, M(m + n - p) + "."), GSci("Résultat en notation scientifique ?", v, M(S(mm, ee)) + ".")],
traps: [TR(sv(a * b / c, m + n + p), "On divise par " + M("10^{" + p + "}") + " : on soustrait son exposant."), TR(sv(a * b * c, m + n - p), "On divise par " + M(c) + " : le nombre du dénominateur divise.")] }); },
],
};


const PROBS = {
prio: [
() => { const n = R.int(3, 6), p = pk([12, 15, 18]), r = R.int(2, 4), s = pk([4, 5, 6]);
return P("Une classe va au musée. Le bus coûte " + M(n * 40) + " CHF pour tout le groupe. L'entrée coûte " + M(p) + " CHF par élève, avec une réduction de " + M(r) + " CHF par élève. Il y a " + M(s * 4) + " élèves.",
[["a) Prix d'entrée par élève après réduction (CHF)", p - r], ["b) Prix total des entrées (CHF)", (p - r) * s * 4], ["c) Coût total de la sortie (CHF)", n * 40 + (p - r) * s * 4]],
["Écris le calcul en une ligne avec des parenthèses : " + n * 40 + " + " + s * 4 + " · (" + p + " − " + r + ").", "La parenthèse d'abord, puis la multiplication, puis l'addition."],
"a) " + M(p + " - " + r + " = " + (p - r)) + " CHF. b) " + M(s * 4 + " \\cdot " + (p - r) + " = " + (p - r) * s * 4) + " CHF. c) " + M(n * 40 + " + " + s * 4 + " \\cdot (" + p + " - " + r + ") = " + n * 40 + " + " + (p - r) * s * 4 + " = " + (n * 40 + (p - r) * s * 4)) + " CHF.");  },
() => { const a = R.int(2, 5), b = R.int(6, 9), c = R.int(2, 4);
return P("Place des parenthèses dans " + M(a + " + " + b + " \\cdot " + c + " - 1") + " pour obtenir différents résultats. Calcule :",
[["a) " + a + " + " + b + " · " + c + " − 1 (sans parenthèses)", a + b * c - 1], ["b) (" + a + " + " + b + ") · " + c + " − 1", (a + b) * c - 1], ["c) " + a + " + " + b + " · (" + c + " − 1)", a + b * (c - 1)], ["d) (" + a + " + " + b + ") · (" + c + " − 1)", (a + b) * (c - 1)]],
["Sans parenthèses : la multiplication d'abord.", "Les parenthèses changent l'ordre des calculs."], "a) " + (a + b * c - 1) + " ; b) " + ((a + b) * c - 1) + " ; c) " + (a + b * (c - 1)) + " ; d) " + (a + b) * (c - 1) + "."); },
],

fracadd: [
() => { const [a, b, c, e] = pk([[1, 3, 1, 4], [2, 5, 1, 3], [1, 4, 1, 6], [3, 8, 1, 4], [1, 6, 2, 5], [1, 5, 3, 10], [2, 7, 1, 4]]), rest = qs([1, 1], qa([a, b], [c, e])), L = lcm(b, e), tot = L * R.int(Math.ceil(120 / L), Math.floor(480 / L)), [n1, n2, n3] = pk([["Ana", "Ben", "Chloé"], ["Yanis", "Léa", "Noé"], ["Inès", "Sam", "Lina"]]);
return Object.assign(P("Lors d'une élection de délégué, " + M(fT(a, b)) + " des élèves votent pour " + n1 + ", " + M(fT(c, e)) + " pour " + n2 + ", et le reste pour " + n3 + ". L'école compte " + tot + " élèves.",
[["a) Fraction des voix pour " + n3 + " (tape la fraction)", qv(rest)], ["b) Nombre de voix pour " + n1, (tot * a) / b], ["c) Nombre de voix pour " + n3, tot * qv(rest)]],
["a) 1 − (" + a + "/" + b + " + " + c + "/" + e + ").", "b) et c) : fraction × nombre d'élèves."], "a) " + M("1 - \\left(" + fT(a, b) + " + " + fT(c, e) + "\\right) = " + qT(rest)) + " ; b) " + M(fT(a, b) + " \\cdot " + tot + " = " + (tot * a) / b) + " ; c) " + M(qT(rest) + " \\cdot " + tot + " = " + r12(tot * qv(rest))) + "."), { ctx: "election" }); },
() => { const [a, b, c, e] = pk([[1, 6, 2, 3], [1, 5, 1, 2], [1, 8, 1, 2], [1, 4, 1, 2], [1, 10, 3, 5], [1, 6, 1, 2]]), rest = qs([1, 1], qa([a, b], [c, e])), [boi, s1, s2] = pk([["sirop", "de sirop", "d'eau plate"], ["thé glacé", "de thé", "d'eau"], ["cocktail de fruits", "de jus d'orange", "de jus de pomme"]]);
let V = 1.2; for (let t = 0; t < 40; t++) { const v = pk([0.6, 0.9, 1.2, 1.5, 1.8, 2, 2.4, 3]); if (Number.isInteger(r12((v * 1000 * a) / b)) && Number.isInteger(r12((v * 1000 * c) / e))) { V = v; break; } }
return Object.assign(P("Pour préparer un " + boi + ", on met " + M(fT(a, b)) + " " + s1 + ", " + M(fT(c, e)) + " " + s2 + " et le reste d'eau gazeuse.",
[["a) Fraction d'eau gazeuse (tape la fraction)", qv(rest)], ["b) Pour " + N(V).replace("{,}", ",") + " L de boisson, volume " + s1 + " (L)", r12((V * a) / b)], ["c) Volume " + s2 + " dans ces " + N(V).replace("{,}", ",") + " L (L)", r12((V * c) / e)]],
["a) 1 − " + a + "/" + b + " − " + c + "/" + e + ", au même dénominateur.", "b) " + a + "/" + b + " de " + N(V).replace("{,}", ",") + " L."], "a) " + M("1 - " + fT(a, b) + " - " + fT(c, e) + " = " + qT(rest)) + " ; b) " + M(fT(a, b) + " \\cdot " + N(V) + " = " + N(r12((V * a) / b))) + " L ; c) " + M(fT(c, e) + " \\cdot " + N(V) + " = " + N(r12((V * c) / e))) + " L."), { ctx: "boisson" }); },
() => { const [a, b, c, e] = pk([[1, 3, 1, 4], [1, 4, 2, 5], [1, 2, 1, 5], [2, 5, 1, 4], [1, 3, 1, 6], [3, 10, 1, 4]]), rest = qs([1, 1], qa([a, b], [c, e])), L = lcm(b, e), A = L * pk([1, 2, 3, 4].filter((k) => L * k >= 20 && L * k <= 120)), nm = pk(["Léa", "Noé", "Inès", "Yanis"]);
return Object.assign(P(nm + " reçoit " + A + " CHF d'argent de poche : " + M(fT(a, b)) + " part dans une sortie au cinéma, " + M(fT(c, e)) + " dans un livre, et le reste est mis de côté.",
[["a) Fraction mise de côté (tape la fraction)", qv(rest)], ["b) Prix du cinéma (CHF)", (A * a) / b], ["c) Montant mis de côté (CHF)", A * qv(rest)]],
["a) 1 − (" + a + "/" + b + " + " + c + "/" + e + ").", "b) et c) : fraction × " + A + " CHF."], "a) " + M("1 - \\left(" + fT(a, b) + " + " + fT(c, e) + "\\right) = " + qT(rest)) + " ; b) " + M(fT(a, b) + " \\cdot " + A + " = " + (A * a) / b) + " CHF ; c) " + M(qT(rest) + " \\cdot " + A + " = " + r12(A * qv(rest))) + " CHF."), { ctx: "argent" }); },
],

fracmul: [
() => { const [[a, b], [c, e]] = pk([[[2, 5], [3, 4]], [[3, 5], [2, 3]], [[3, 4], [1, 3]], [[2, 3], [3, 4]], [[4, 5], [1, 4]], [[5, 6], [2, 5]], [[3, 8], [2, 3]], [[2, 5], [5, 6]]]), fr = rq(a * c, b * e);
const cx = pk([["foret", "Une commune de # hectares : les A sont couverts de forêts ; les C des forêts sont des feuillus.", "Surface de forêt (ha)", "Fraction de la commune couverte de feuillus (tape la fraction)", "Surface de feuillus (ha)", [300, 900]],
["sport", "Un collège compte # élèves : les A font partie d'un club de sport ; les C de ces sportifs jouent au football.", "Nombre d'élèves dans un club de sport", "Fraction des élèves du collège qui jouent au football (tape la fraction)", "Nombre d'élèves qui jouent au football", [240, 720]],
["jardin", "Un jardin mesure # m² : les A sont occupés par un potager ; les C du potager sont plantés de tomates.", "Aire du potager (m²)", "Fraction du jardin plantée de tomates (tape la fraction)", "Aire plantée de tomates (m²)", [60, 240]]]);
const st = b * e, lo = Math.ceil(cx[5][0] / st), hi = Math.floor(cx[5][1] / st), N0 = st * R.int(lo, Math.max(lo, hi)), A1 = (N0 * a) / b, A2 = (N0 * qv(fr));
return Object.assign(P(cx[1].replace("#", N(N0)).replace("A", M(fT(a, b))).replace("C", M(fT(c, e))), [["a) " + cx[2], A1], ["b) " + cx[3], qv(fr)], ["c) " + cx[4], A2]],
["b) Les " + c + "/" + e + " des " + a + "/" + b + ", c'est " + c + "/" + e + " · " + a + "/" + b + ".", "c) Cette fraction de " + N0 + "."],
"a) " + M(fT(a, b) + " \\cdot " + N(N0) + " = " + N(A1)) + " ; b) " + M(fT(c, e) + " \\cdot " + fT(a, b) + " = " + qT(fr)) + " ; c) " + M(qT(fr) + " \\cdot " + N(N0) + " = " + N(A2)) + "."), { ctx: cx[0] }); },
() => { const cx = pk([["ruban", "Un ruban mesure # m. On en coupe d'abord K, puis on coupe le reste en morceaux de Q m.", "Longueur coupée d'abord (m)", "Longueur restante (m)", "Nombre de morceaux", [6, 24]],
["jus", "Une fontaine à jus contient # L. Au petit-déjeuner, on en boit K, puis on verse le reste dans des gourdes de Q L.", "Volume bu au petit-déjeuner (L)", "Volume restant (L)", "Nombre de gourdes remplies", [6, 15]],
["planche", "Une planche mesure # m. On en scie d'abord K, puis on découpe le reste en lattes de Q m.", "Longueur sciée d'abord (m)", "Longueur restante (m)", "Nombre de lattes", [3, 6]]]);
let L0 = 12, k = 3, p = 2, q = 5;
for (let t = 0; t < 200; t++) { const kk = R.int(3, 5), [pp, qq] = pk([[2, 5], [3, 4], [2, 3], [3, 5], [1, 4]]), LL = R.int(cx[5][0], cx[5][1]); const rest = (LL * (kk - 1)) / kk, n = (rest * qq) / pp;
if (LL % kk === 0 && Number.isInteger(n) && n >= 3 && n <= 40 && !(pp === 1 && qq === kk)) { L0 = LL; k = kk; p = pp; q = qq; break; } }
const cut = L0 / k, rest = L0 - cut, n = (rest * q) / p, KW = { 3: "le tiers", 4: "le quart", 5: "le cinquième" }[k];
return Object.assign(P(cx[1].replace("#", N(L0)).replace("K", KW + " (" + M(fT(1, k)) + ")").replace("Q", M(fT(p, q))), [["a) " + cx[2], cut], ["b) " + cx[3], rest], ["c) " + cx[4], n]],
["a) " + M(fT(1, k)) + " de " + L0 + ".", "c) Divise par " + p + "/" + q + " : multiplie par " + q + "/" + p + "."],
"a) " + M(N(L0) + " : " + k + " = " + N(cut)) + " ; b) " + M(N(L0) + " - " + N(cut) + " = " + N(rest)) + " ; c) " + M(N(rest) + " : " + fT(p, q) + " = " + N(rest) + " \\cdot " + fT(q, p) + " = " + n) + "."), { ctx: cx[0] }); },
],
fracconv: [
() => { const obj = pk(["un casque audio", "une paire de chaussures de sport", "une trottinette", "un sac de randonnée", "une veste de ski"]);
let P0 = 80, f = [1, 4], p = 22, h = 10, d = 3;
for (let t = 0; t < 200; t++) { const PP = pk([60, 80, 120, 140, 160, 180, 200, 240]), ff = pk([[1, 4], [1, 5], [3, 10], [1, 3]]), pp = R.int(15, 32), hh = pk([5, 10, 20]), dd = pk([2, 25, 3]);
const a = PP * (1 - ff[0] / ff[1]), b = (PP * (100 - pp)) / 100, c = (PP * (100 + hh) * (dd === 25 ? 75 : 100 - 10 * dd)) / 10000;
const ok = [a, b, c].every((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6) && new Set([a, b, c].map((v) => Math.round(v * 100))).size === 3 && Math.min(Math.abs(a - b), Math.abs(a - c), Math.abs(b - c)) >= 0.5;
if (ok) { P0 = PP; f = ff; p = pp; h = hh; d = dd; break; } }
const dT = d === 25 ? "0{,}25" : "0{,}" + d, dv = d === 25 ? 0.25 : d / 10, A = r12(P0 * (1 - f[0] / f[1])), B = r12((P0 * (100 - p)) / 100), C = r12(P0 * (1 + h / 100) * (1 - dv)), best = Math.min(A, B, C);
return Object.assign(P("Trois magasins vendent " + obj + " au même prix de " + M(P0) + " CHF. Le premier fait un rabais de " + M(fT(f[0], f[1])) + " du prix, le deuxième un rabais de " + M(p + "\\,\\%") + ", le troisième augmente d'abord son prix de " + M(h + "\\,\\%") + ", puis retire " + M(dT) + " du nouveau prix.",
[["a) Prix au premier magasin (CHF)", A], ["b) Prix au deuxième (CHF)", B], ["c) Prix au troisième (CHF)", C]],
["a) " + P0 + " · (1 − " + f[0] + "/" + f[1] + ").", "c) " + P0 + " · " + String(1 + h / 100).replace(".", ",") + " · " + String(r12(1 - dv)).replace(".", ",") + "."],
"a) " + M(P0 + " \\cdot \\left(1 - " + fT(f[0], f[1]) + "\\right) = " + N(A)) + " ; b) " + M(P0 + " \\cdot " + N(r12(1 - p / 100)) + " = " + N(B)) + " ; c) " + M(P0 + " \\cdot " + N(r12(1 + h / 100)) + " \\cdot " + N(r12(1 - dv)) + " = " + N(C)) + " : le " + (best === A ? "premier" : best === B ? "deuxième" : "troisième") + " est le moins cher."), { ctx: "magasins" }); },
() => { const d = R.int(1, 8), ab = pk([12, 18, 27, 36, 45, 54, 63, 72, 81, 15, 24, 42, 51, 57, 78]), u = R.int(1, 8), A = rq(d, 9), B = rq(ab, 99), C = rq(u + 1, 10);
return Object.assign(P("Nombres périodiques : écris chacun sous forme de fraction irréductible (tape la fraction).", [["a) 0," + String(d).repeat(3) + "…", qv(A)], ["b) " + ("0," + String(ab).repeat(2) + "…"), qv(B)], ["c) 0," + u + "999…", qv(C)]],
["a) Avec x = 0," + d + d + d + "… : 10x − x = " + d + ".", "c) 0,999… = 1, donc 0," + u + "999… = 0," + u + " + 0,0999… = 0," + (u + 1) + "."],
"a) " + M("9x = " + d) + ", donc " + M("x = " + fT(d, 9) + (A[1] !== 9 ? " = " + qT(A) : "")) + " ; b) " + M("99x = " + ab) + ", donc " + M("x = " + fT(ab, 99) + " = " + qT(B)) + " ; c) " + M("0{," + u + "}999\\ldots = 0{," + (u + 1) + "} = " + qT(C)) + "."), { ctx: "periodique" }); },
() => { let a = 3, b = 8, p = 20, Nn = 200; for (let t = 0; t < 200; t++) { const [aa, bb] = pk([[3, 8], [1, 8], [5, 8], [2, 5], [3, 20], [7, 20], [1, 4]]), pp = pk([15, 20, 25, 30, 35, 12]), nn = 40 * R.int(3, 10), rr = 100 - (100 * aa) / bb - pp;
if (rr >= 8 && Number.isInteger((nn * rr) / 100) && Number.isInteger((nn * aa) / bb)) { a = aa; b = bb; p = pp; Nn = nn; break; } }
const rest = r12(100 - (100 * a) / b - p), sp = pk([["le ski", "le vélo", "la natation"], ["le football", "le basket", "le tennis"], ["la lecture", "les jeux vidéo", "la musique"]]), ns = (Nn * a) / b, nr = (Nn * rest) / 100;
return Object.assign(P("Lors d'un sondage auprès de " + M(N(Nn)) + " élèves, les " + M(fT(a, b)) + " préfèrent " + sp[0] + ", " + M(p + "\\,\\%") + " préfèrent " + sp[1] + " et les autres " + sp[2] + ".",
[["a) La fraction " + a + "/" + b + " en nombre décimal", a / b], ["b) Nombre d'élèves qui préfèrent " + sp[0], ns], ["c) Pourcentage des élèves qui préfèrent " + sp[2] + " (%)", rest], ["d) Nombre d'élèves qui préfèrent " + sp[2], nr]],
["a) " + a + " : " + b + ".", "c) 100 % − " + String(r12((100 * a) / b)).replace(".", ",") + " % − " + p + " %."],
"a) " + M(a + " : " + b + " = " + N(a / b)) + " ; b) " + M(fT(a, b) + " \\cdot " + N(Nn) + " = " + N(ns)) + " ; c) " + M("100 - " + N(r12((100 * a) / b)) + " - " + p + " = " + N(rest)) + " % ; d) " + M(N(rest) + "\\,\\% \\cdot " + N(Nn) + " = " + N(nr)) + "."), { ctx: "sondage" }); },
],
puiss: [
() => P("Une feuille pliée en deux double d'épaisseur à chaque pliage. Elle mesure " + M("0{,}1") + " mm d'épaisseur.",
[["a) Nombre de couches après 5 pliages", 32], ["b) Épaisseur après 10 pliages (mm, arrondi à l'unité)", 102.4, 1], ["c) Combien de pliages pour dépasser 1 m (1000 mm) ?", 14]],
["Après n pliages : 2ⁿ couches.", "c) 2ⁿ · 0,1 > 1000, donc 2ⁿ > 10'000."], "a) " + M("2^5 = 32") + " ; b) " + M("2^{10} \\cdot 0{,}1 = 102{,}4") + " mm ; c) " + M("2^{13} = 8192 < 10\\text{'}000 < 2^{14}") + " : 14 pliages."),
() => P("Calcule sans calculatrice, en utilisant les propriétés des puissances.", [["a) 2⁵ · 2⁻³", 4], ["b) (3²)³ ÷ 3⁵", 3], ["c) 5⁻² · 10²", 4], ["d) 2¹⁰ ÷ 4⁴", 4]],
["Même base : additionne ou soustrais les exposants.", "d) 4⁴ = (2²)⁴ = 2⁸."], "a) " + M("2^2 = 4") + " ; b) " + M("3^6 : 3^5 = 3") + " ; c) " + M("\\frac{100}{25} = 4") + " ; d) " + M("2^{10} : 2^8 = 4") + "."),
],
sci: [
() => P("Un atome d'hydrogène a un diamètre d'environ " + M("1{,}06 \\cdot 10^{-10}") + " m.",
[["a) Ce diamètre en nm (1 nm = 10⁻⁹ m)", 0.106], ["b) Combien d'atomes alignés pour faire 1 mm ? (arrondi au million)", 1e-3 / 1.06e-10, 1e6]],
["a) Divise par 10⁻⁹.", "b) 10⁻³ ÷ (1,06 · 10⁻¹⁰)."], "a) " + M("0{,}106") + " nm ; b) " + M("\\frac{10^{-3}}{1{,}06 \\cdot 10^{-10}} \\approx 9{,}4 \\cdot 10^6") + " atomes."),
() => P("La Terre a un rayon d'environ " + M("6{,}4 \\cdot 10^3") + " km.", [["a) Rayon en m (nombre entier)", 6400000], ["b) Circonférence de l'équateur en km (2πr, arrondie au millier)", 2 * Math.PI * 6400, 1000]],
["1 km = 10³ m.", "b) 2 · π · 6400."], "a) " + M("6{,}4 \\cdot 10^6 = 6\\text{'}400\\text{'}000") + " m ; b) " + M("2\\pi \\cdot 6400 \\approx 40\\text{'}000") + " km."),
],

scicalc: [
() => { const [nm, d] = pk([["Proxima du Centaure", 4.2], ["Sirius", 8.6], ["Altaïr", 16.7], ["Véga", 25], ["Arcturus", 37]]), al = 9.45e12, D = d * al, e = Math.floor(Math.log10(D)), st = 10 ** (e - 2);
return Object.assign(P("Une année-lumière est la distance parcourue par la lumière en un an. La lumière va à " + M("3 \\cdot 10^5") + " km/s, et une année compte environ " + M("3{,}15 \\cdot 10^7") + " s. L'étoile " + nm + " est à " + M(N(d)) + " années-lumière.",
[["a) Une année-lumière en km (notation scientifique)", al], ["b) Distance de " + nm + " en km (notation scientifique, deux décimales)", Math.round(D / st) * st, st]],
["a) Vitesse × durée.", "b) " + N(d).replace("{,}", ",") + " × le résultat a)."],
"a) " + M("3 \\cdot 10^5 \\cdot 3{,}15 \\cdot 10^7 = 9{,}45 \\cdot 10^{12}") + " km ; b) " + M(N(d) + " \\cdot 9{,}45 \\cdot 10^{12} \\approx " + S(r12(Math.round(D / st) / 100), e)) + " km."), { ctx: "etoile" }); },
() => { const V = pk([4.5, 5, 5.5, 6]), c = pk([4.5, 5, 5.2]), tot = V * 1e6 * c * 1e6, [m, e] = norm(tot);
return Object.assign(P("Le corps d'un adulte contient environ " + M(N(V)) + " L de sang, et chaque mm³ de sang contient environ " + M(S(c, 6)) + " globules rouges.",
[["a) Nombre de mm³ dans 1 L (tape la puissance de 10, ex. 10^3)", 1e6], ["b) Nombre de globules rouges dans " + N(V).replace("{,}", ",") + " L (notation scientifique)", tot]],
["1 L = 1 dm³ = 10⁶ mm³.", "b) " + M(N(V) + " \\cdot 10^6 \\cdot " + S(c, 6)) + "."],
"a) " + M("10^6 = 1\\text{'}000\\text{'}000") + " ; b) " + M(N(V) + " \\cdot 10^6 \\cdot " + S(c, 6) + " = " + S(m, e)) + "."), { ctx: "sang" }); },
() => { const b = pk([60, 65, 70, 75, 80]), A = pk([75, 80, 85, 90]), an = b * 5.26e5, vie = an * A, st1 = 10 ** (Math.floor(Math.log10(an)) - 1), st2 = 10 ** (Math.floor(Math.log10(vie)) - 1), r1 = Math.round(an / st1) * st1, r2 = Math.round(vie / st2) * st2, F1 = (v) => { const e = Math.floor(Math.log10(v) + 1e-9); return (v / 10 ** e).toFixed(1).replace(".", "{,}") + " \\cdot 10^{" + e + "}"; };
return Object.assign(P("Au repos, un cœur bat environ " + M(b) + " fois par minute. Une année compte environ " + M("5{,}26 \\cdot 10^5") + " minutes.",
[["a) Nombre de battements en une année (notation scientifique, une décimale)", r1, st1], ["b) Nombre de battements en " + A + " ans (notation scientifique, une décimale)", r2, st2]],
["a) " + M(b + " \\cdot 5{,}26 \\cdot 10^5") + " : multiplie les nombres devant, garde la puissance de 10.", "b) Multiplie le résultat exact de a) par " + A + "."],
"a) " + M(b + " \\cdot 5{,}26 \\cdot 10^5 = " + S(r12(an / 10 ** Math.floor(Math.log10(an))), Math.floor(Math.log10(an))) + " \\approx " + F1(r1)) + " ; b) " + M(A + " \\cdot " + N(an) + " = " + S(r12(vie / 10 ** Math.floor(Math.log10(vie))), Math.floor(Math.log10(vie))) + " \\approx " + F1(r2)) + " battements."), { ctx: "coeur" }); },
],
};



PUISS[2].push(() => { const a = R.pick([2, 3, 5, 10]), m = R.int(2, 5), n = R.int(3, 6), w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return Qv(w + " écrit : « " + M(a + "^{" + m + "} \\cdot " + a + "^{" + n + "} = " + a + "^{" + m * n + "}") + " ». Trouve l'erreur, puis donne le bon exposant.", m + n,
"Erreur : " + M(a + "^{" + m + "}") + " compte " + m + " facteurs " + a + " et " + M(a + "^{" + n + "}") + " en compte " + n + " : en tout " + M(m + " + " + n + " = " + (m + n)) + " facteurs, donc " + M(a + "^{" + (m + n) + "}") + ". On multiplie les exposants pour une puissance de puissance, " + M("(" + a + "^{" + m + "})^{" + n + "}") + ".",
{ ctx: "erreur", guide: [GS("Combien de facteurs " + a + " dans " + M(a + "^{" + m + "}") + " ?", m, M(m) + "."), GS("Et dans " + M(a + "^{" + n + "}") + " ?", n, M(n) + "."), GS("En tout (le bon exposant) ?", m + n, M(m + n) + ".")],
traps: [TRAP(m * n, "C'est l'exposant de " + w + " : on additionne les exposants quand on multiplie deux puissances de même base.")] }); });

const camarade = () => pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);

PRIO[2].push(() => { const b = R.int(2, 5), c = R.int(2, 6), d = R.int(2, 7), v = R.int(3, 15), a = b * (c + d) + v, faux = (a - b) * (c + d), w = camarade();
if ([a, b, c, d, c + d, a - b, faux].includes(v)) return null;
return Qv(w + " écrit : « " + M(a + " - " + b + " \\cdot (" + c + " + " + d + ") = " + (a - b) + " \\cdot " + (c + d) + " = " + faux) + " ». Trouve l'erreur, puis calcule correctement.", v,
"Erreur : " + w + " a soustrait avant de multiplier. Parenthèses d'abord, puis la multiplication, enfin la soustraction : " + M(a + " - " + b + " \\cdot " + (c + d) + " = " + a + " - " + b * (c + d) + " = " + v) + ".",
{ ctx: "erreur", guide: [GS("Parenthèses d'abord : " + M(c + " + " + d) + " = ?", c + d, M(c + d) + "."), GS("Puis la multiplication : " + M(b + " \\cdot " + (c + d)) + " = ?", b * (c + d), M(b * (c + d)) + "."), GS("Enfin " + M(a + " - " + b * (c + d)) + " = ?", v, M(v) + ".")],
traps: [TR(faux, "C'est le calcul de " + w + " : la multiplication passe avant la soustraction.")] }); });

FADD[2].push(() => { const [b, e] = pk(PAIRS), a = cop(1, b), c = cop(1, e), res = qa([a, b], [c, e]), w = camarade(), f = rq(a + c, b + e), L = lcm(b, e);
return Qv(w + " écrit : « " + M(fT(a, b) + " + " + fT(c, e) + " = " + fT(a + c, b + e)) + " ». Trouve l'erreur, puis donne le bon résultat (fraction irréductible).", qv(res),
"Erreur : on n'additionne pas les dénominateurs (sinon " + M(fT(1, 2) + " + " + fT(1, 2)) + " ferait " + M(fT(2, 4)) + ", une demie !). Même dénominateur d'abord : " + M(fT(a * L / b, L) + " + " + fT(c * L / e, L) + " = " + qT(res)) + ".",
{ ctx: "erreur", guide: [GS("Plus petit dénominateur commun de " + M(b) + " et " + M(e) + " ?", L, M(L) + "."), GS("Numérateur de la somme : " + M(a + " \\cdot " + L / b + " + " + c + " \\cdot " + L / e) + " = ?", (a * L) / b + (c * L) / e, M((a * L) / b + (c * L) / e) + ", sur " + M(L) + "."), GS("Résultat (fraction irréductible) ?", qv(res), M(fT((a * L) / b + (c * L) / e, L) + (gcd2((a * L) / b + (c * L) / e, L) > 1 ? " = " + qT(res) : "")) + ".")], traps: [TR(qv(f), "C'est le résultat de " + w + " : on met les fractions au même dénominateur, puis on additionne les numérateurs seulement.")] }); });

FMUL[2].push(() => { let a, b, c, e; do { b = R.int(2, 9); e = R.int(2, 9); a = irr(b, 9); c = irr(e, 9); } while (a * e === b * c || c === e || a * c === b * e);
const res = rq(a * e, b * c), f = rq(a * c, b * e), w = camarade();
return Qv(w + " écrit : « " + M(fT(a, b) + " : " + fT(c, e) + " = " + fT(a, b) + " \\cdot " + fT(c, e) + " = " + qT(f)) + " ». Trouve l'erreur, puis donne le bon quotient (fraction irréductible).", qv(res),
"Erreur : diviser par " + M(fT(c, e)) + ", c'est multiplier par son <b>inverse</b> " + M(fT(e, c)) + " : " + M(fT(a, b) + " \\cdot " + fT(e, c) + " = " + qT(res)) + ".",
{ ctx: "erreur", guide: [GS("L'inverse de " + M(fT(c, e)) + " ? (tape la fraction)", e / c, M(fT(e, c)) + "."), GS("Calcule " + M(fT(a, b) + " \\cdot " + fT(e, c)) + " (fraction irréductible) :", qv(res), M(qT(res)) + ".")],
traps: [TR(qv(f), "C'est le résultat de " + w + " : il a multiplié par " + M(fT(c, e)) + " au lieu de son inverse.")] }); });

SCALC[2].push(() => { const [a, b] = pk([[8, 2], [6, 3], [9, 3], [8, 4], [7.5, 2.5], [6, 2], [9, 2], [4.8, 1.6]]), m = R.int(3, 8), n = -R.int(2, 6), k = r12(a / b), w = camarade();
if (m + n === 0 || m + n === 1) return null;
const v = sv(k, m - n), f = sv(k, m + n);
return Qv(w + " écrit : « " + M("\\frac{" + S(a, m) + "}{" + S(b, n) + "} = " + S(k, m + n)) + " ». Trouve l'erreur, puis donne le bon résultat en notation scientifique.", v,
"Erreur : pour un quotient, on <b>soustrait</b> les exposants : " + M(m + " - (" + n + ") = " + (m - n)) + ". " + M(N(a) + " : " + N(b) + " = " + N(k)) + ", donc " + M(S(k, m - n)) + ".",
{ sci: true, ctx: "erreur", guide: [GS("Nombres devant : " + M(N(a) + " : " + N(b)) + " = ?", k, M(N(k)) + "."), GS("Exposant : " + M(m + " - (" + n + ")") + " = ?", m - n, M(m - n) + " (soustraire un négatif, c'est ajouter)."), GSci("Résultat en notation scientifique ?", v, M(S(k, m - n)) + ".")],
traps: [TR(f, "C'est le résultat de " + w + " : " + M("10^{" + m + "} : 10^{" + n + "} = 10^{" + m + " - (" + n + ")}") + ".")] }); });

{ const [f0, f1] = PROBS.prio; PROBS.prio = [() => Object.assign(f0(), { ctx: "musee" }), () => Object.assign(f1(), { ctx: "parentheses" }),
() => { let n, p, k, b, r, m, tot; do { n = R.int(3, 6); p = pk([14, 16, 18, 22]); k = R.int(6, 12); b = pk([2, 3, 4]); r = pk([5, 10, 15]); m = R.int(5, 9); tot = n * p + k * b - r; } while (tot % m !== 0);
return Object.assign(P("Pour un anniversaire, " + m + " amis commandent " + M(n) + " pizzas à " + M(p) + " CHF et " + M(k) + " boissons à " + M(b) + " CHF. Ils ont un bon de réduction de " + M(r) + " CHF, puis partagent la note en parts égales.",
[["a) Prix des pizzas et des boissons, avant la réduction (CHF)", n * p + k * b], ["b) Montant de la note après la réduction (CHF)", tot], ["c) Part de chacun (CHF)", tot / m]],
["Écris le calcul en une ligne : (" + n + " · " + p + " + " + k + " · " + b + " − " + r + ") ÷ " + m + ".", "Les multiplications d'abord, puis l'addition et la soustraction, enfin la division de toute la parenthèse."],
"a) " + M(n + " \\cdot " + p + " + " + k + " \\cdot " + b + " = " + n * p + " + " + k * b + " = " + (n * p + k * b)) + " CHF. b) " + M((n * p + k * b) + " - " + r + " = " + tot) + " CHF. c) " + M(tot + " \\div " + m + " = " + tot / m) + " CHF."), { ctx: "anniversaire" }); }]; }
const ALL = { prio: PRIO, fracadd: FADD, fracmul: FMUL, fracconv: FCONV, puiss: PUISS, sci: SCI, scicalc: SCALC };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
prio: "Ordre des calculs : parenthèses (et barres de fraction), puis puissances, puis · et ÷, enfin + et −, de gauche à droite.",
fracadd: "Même dénominateur d'abord (le plus petit possible), puis on additionne les numérateurs ; on simplifie à la fin.",
fracmul: "Numérateurs entre eux, dénominateurs entre eux ; diviser, c'est multiplier par l'inverse. Simplifie avant de multiplier.",
fracconv: "Fraction → décimal : divise. Décimal → fraction : sur 10, 100, 1000…, puis simplifie. Pour cent = sur 100. Période de 1 chiffre : sur 9 ; de 2 chiffres : sur 99.",
puiss: "Même base : on additionne les exposants (produit), on les soustrait (quotient), on les multiplie (puissance d'une puissance). Exposant négatif : inverse.",
sci: "a · 10ⁿ avec 1 ≤ a < 10 ; n compte les rangs dont on déplace la virgule (n < 0 pour un nombre plus petit que 1).",
scicalc: "On calcule séparément les nombres devant et les puissances de 10, puis on remet le nombre devant entre 1 et 10.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
prio: ["Respecter les priorités (· avant +)", "Parenthèses, crochets, barre de fraction", "Puissances et nombres relatifs"],
fracadd: ["Additionner des fractions simples", "Dénominateur commun, plusieurs fractions", "Fractions relatives et parenthèses"],
fracmul: ["Multiplier des fractions, fraction d'un nombre", "Diviser des fractions", "Calculs mêlés et problèmes"],
fracconv: ["Fraction, décimal, pourcentage", "Pourcentages et nombres périodiques", "Périodes longues, pourcentages successifs"],
puiss: ["Produit, quotient, puissance d'une puissance", "Exposants négatifs", "Calculer avec plusieurs propriétés"],
sci: ["Écrire en notation scientifique", "Comparer, convertir des unités", "Aires, volumes, sommes"],
scicalc: ["Multiplier et diviser", "Exposants négatifs, carrés, contextes", "Problèmes en plusieurs étapes"],
});
})();







(function () {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const r12 = (v) => +(+v).toPrecision(12);
const N = (v) => { v = r12(v); let [i, f] = String(Math.abs(v)).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return (v < 0 ? "-" : "") + i + (f ? "{,}" + f : ""); };
const T = (v) => M(N(v));
const rd = (v, s) => Math.round(v / s) * s;
const cm = (v, un = "cm") => M(N(v) + "\\ \\text{" + un + "}");

const simp = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
const rT = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k) + "\\sqrt{" + m + "}");
const rC = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k) + "√" + m);
const piT = (k) => (k === 1 ? "" : N(k)) + "\\pi";

const keep = (value, traps, round) => { const seen = new Set(); return (traps || []).filter((t) => { if (!t || !isFinite(t.v) || Math.abs(t.v - value) <= Math.max(round || 0, 1e-9 * Math.max(1, Math.abs(value)))) return false; const k = r12(t.v); if (seen.has(k)) return false; seen.add(k); return true; }); };
const Qv = (q, value, sol, o = {}) => {
const spec = Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}, o.radical ? { radical: true } : {});
const x = { q, spec, sol, guide: o.guide, traps: keep(value, o.traps, o.round), ctx: o.ctx };
if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon;
return x;
};
const GSR = (ask, value, sol) => ({ ask, spec: { kind: "value", value, radical: true }, sol });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints, sol });
const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41], [15, 20, 25]];
const trip = (maxC = 41) => pk(TRIP.filter((t) => t[2] <= maxC));
const EXA = " (valeur exacte : écris par exemple " + M("3\\sqrt{5}") + ")";
const PIX = " (valeur exacte avec " + M("\\pi") + ", par exemple " + M("12\\pi") + ")";

const RT = (a, b, la, lb, lc, names) => GF.rightTri(a, b, { la, lb, lc, ...(names ? { names } : {}) });


const radHyp = () => { let a, b, n; do { a = R.int(1, 9); b = R.int(2, 9); n = a * a + b * b; } while (a >= b || Number.isInteger(Math.sqrt(n)) || simp(n)[0] === 1 && R.rand() < 0.5); return [a, b, n]; };
const radCat = () => { let c, a, n; do { c = R.int(4, 12); a = R.int(1, c - 1); n = c * c - a * a; } while (Number.isInteger(Math.sqrt(n)) || simp(n)[0] === 1 && R.rand() < 0.5); return [c, a, n]; };
const PYTH = {
1: [
() => { const [a, b, c] = trip(), k = pk([1, 1, 2, 0.5]), [A, B, C] = [a * k, b * k, c * k];
return Qv("Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("BC = " + N(A)) + " cm et " + M("AC = " + N(B)) + " cm. Calcule " + M("AB") + " (en cm).", C, M("AB^2 = " + N(A) + "^2 + " + N(B) + "^2 = " + N(A * A) + " + " + N(B * B) + " = " + N(C * C)) + ", donc " + M("AB = " + N(C)) + " cm.",
{ ctx: "hyp", fig: RT(A, B, N(A) + " cm", N(B) + " cm", "?"), guide: [GS(M(N(A) + "^2") + " = ?", A * A, M(N(A * A)) + "."), GS(M(N(B) + "^2") + " = ?", B * B, M(N(B * B)) + "."), GS(M("AB^2") + " est la somme : " + M("AB^2") + " = ?", C * C, M(N(C * C)) + "."), GS("Racine carrée : " + M("AB") + " = ?", C, M("\\sqrt{" + N(C * C) + "} = " + N(C)) + ".")],
traps: [TR(A + B, "On n'additionne pas les côtés : on additionne leurs carrés, puis on prend la racine."), TR(C * C, "C'est " + M("AB^2") + " : il manque la racine carrée.")] }); },
() => { const [a, b, c] = trip(), k = pk([1, 1, 2]), [A, B, C] = [a * k, b * k, c * k];
return Qv("Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AB = " + C) + " cm et " + M("BC = " + A) + " cm. Calcule " + M("AC") + " (en cm).", B, M("AC^2 = " + C + "^2 - " + A + "^2 = " + C * C + " - " + A * A + " = " + B * B) + ", donc " + M("AC = " + B) + " cm.",
{ ctx: "cath", fig: RT(A, B, A + " cm", "?", C + " cm"), guide: [GS("L'hypoténuse est " + M("AB") + " (en face de l'angle droit). " + M(C + "^2") + " = ?", C * C, M(C * C) + "."), GS(M(A + "^2") + " = ?", A * A, M(A * A) + "."), GS("Pour une cathète, on soustrait : " + M("AC^2") + " = ?", B * B, M(C * C + " - " + A * A + " = " + B * B) + "."), GS(M("AC") + " = ?", B, M("\\sqrt{" + B * B + "} = " + B) + ".")],
traps: [TR(Math.sqrt(C * C + A * A), "Ici on cherche une cathète : on soustrait, " + M("AC^2 = AB^2 - BC^2") + "."), TR(B * B, "C'est " + M("AC^2") + " : prends la racine."), TR(C - A, "On ne soustrait pas les longueurs, mais leurs carrés.")] }); },
() => { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [1.2, 1.6, 2], [1.5, 2, 2.5], [1.8, 2.4, 3], [2.4, 3.2, 4], [0.9, 1.2, 1.5], [2.1, 2.8, 3.5]]), x = pk([
["Une échelle de " + cm(c, "m") + " est appuyée contre un mur vertical. Son pied est à " + cm(a, "m") + " du mur. À quelle hauteur l'échelle touche-t-elle le mur (en m) ?", "echelle"],
["Un cerf-volant est retenu par une ficelle tendue de " + cm(c * 10, "m") + ". Il se trouve exactement au-dessus d'un arbre situé à " + cm(a * 10, "m") + " de l'enfant. À quelle hauteur vole-t-il (en m, sans compter la taille de l'enfant) ?", "cerfvolant"],
["Un mât vertical est tenu par un câble de " + cm(c, "m") + " fixé au sol à " + cm(a, "m") + " du pied du mât. À quelle hauteur le câble est-il attaché (en m) ?", "mat"]]);
const f = x[1] === "cerfvolant" ? 10 : 1, C = c * f, A = a * f, B = r12(b * f);
return Qv(x[0], B, "Triangle rectangle d'hypoténuse " + T(C) + " : " + M("h^2 = " + N(C) + "^2 - " + N(A) + "^2 = " + N(r12(C * C - A * A))) + ", donc " + M("h = " + N(B)) + " m.",
{ ctx: x[1], guide: [GS("L'hypoténuse est " + (x[1] === "echelle" ? "l'échelle" : x[1] === "mat" ? "le câble" : "la ficelle") + " : " + M(N(C) + "^2") + " = ?", r12(C * C), M(N(r12(C * C))) + "."), GS(M("h^2 = " + N(r12(C * C)) + " - " + N(r12(A * A))) + " = ?", r12(C * C - A * A), M(N(r12(C * C - A * A))) + "."), GS(M("h") + " = ?", B, M(N(B)) + " m.")],
traps: [TR(Math.sqrt(C * C + A * A), "La longueur la plus grande est l'hypoténuse : on cherche une cathète, on soustrait."), TR(C - A, "On soustrait les carrés, pas les longueurs.")] }); },
],
2: [
() => { const [a, b, n] = radHyp(), [k, m] = simp(n);
return Qv("Le triangle " + M("DEF") + " est rectangle en " + M("F") + ", avec " + M("DF = " + a) + " cm et " + M("EF = " + b) + " cm. Calcule " + M("DE") + EXA + ".", k * Math.sqrt(m), M("DE^2 = " + a * a + " + " + b * b + " = " + n) + ", donc " + M("DE = \\sqrt{" + n + "}" + (k > 1 ? " = " + rT(k, m) : "")) + " cm.",
{ radical: true, canon: rC(k, m), ctx: "hyp-exact", fig: RT(b, a, b + " cm", a + " cm", "?", ["F", "E", "D"]), guide: [GS(M("DE^2 = " + a + "^2 + " + b + "^2") + " = ?", n, M(n) + "."), ...(k > 1 ? [GS("Le plus grand carré qui divise " + M(n) + " ?", k * k, M(n + " = " + k * k + " \\cdot " + m) + ".")] : []), GSR(M("DE = \\sqrt{" + n + "}") + (k > 1 ? " : simplifie" : "") + ".", k * Math.sqrt(m), M(rT(k, m)) + " cm.")],
traps: [TR(a + b, "On additionne les carrés, pas les côtés."), TR(n, "C'est " + M("DE^2") + " : prends la racine.")] }); },
() => { const [c, a, n] = radCat(), [k, m] = simp(n);
return Qv("Le triangle " + M("RST") + " est rectangle en " + M("S") + ", avec " + M("RT = " + c) + " cm et " + M("RS = " + a) + " cm. Calcule " + M("ST") + EXA + ".", k * Math.sqrt(m), M("ST^2 = " + c * c + " - " + a * a + " = " + n) + ", donc " + M("ST = " + (k > 1 ? "\\sqrt{" + n + "} = " : "") + rT(k, m)) + " cm.",
{ radical: true, canon: rC(k, m), ctx: "cath-exact", guide: [GS("L'hypoténuse est " + M("RT") + ". " + M("ST^2 = " + c + "^2 - " + a + "^2") + " = ?", n, M(n) + "."), GSR(M("ST = \\sqrt{" + n + "}") + (k > 1 ? " : simplifie" : "") + ".", k * Math.sqrt(m), M(rT(k, m)) + " cm.")],
traps: [TR(Math.sqrt(c * c + a * a), M("RT") + " est l'hypoténuse : on soustrait."), TR(n, "C'est " + M("ST^2") + ".")] }); },
() => { const a = pk([30, 40, 45, 60, 80, 50]), b = pk([25, 35, 55, 70, 90, 65]), d = Math.sqrt(a * a + b * b), g = a + b - d, x = pk([["Pour traverser un parc rectangulaire de " + a + " m sur " + b + " m, Léo coupe en diagonale au lieu de longer deux côtés.", "parc", "il"], ["Un terrain de football improvisé mesure " + a + " m sur " + b + " m. Zoé va d'un coin au coin opposé en diagonale plutôt que par les bords.", "terrain", "elle"]]);

return Qv(x[0] + " Combien de mètres économise-t-" + x[2] + " ? (arrondi au dixième)", g, "Diagonale : " + M("\\sqrt{" + a + "^2 + " + b + "^2} \\approx " + N(rd(d, 0.01))) + " m ; économie : " + M(a + b + " - " + N(rd(d, 0.01)) + " \\approx " + N(rd(g, 0.1))) + " m.",
{ round: 0.1, ctx: x[1], guide: [GS("Longueur du chemin par les bords ?", a + b, M(a + " + " + b + " = " + (a + b)) + " m."), GS("Longueur de la diagonale (au centième) ?", d, M("\\sqrt{" + (a * a + b * b) + "} \\approx " + N(rd(d, 0.01))) + " m.", 0.01), GS("Économie (au dixième) ?", g, M(N(rd(g, 0.1))) + " m.", 0.1)],
traps: [TR(d, "C'est la longueur de la diagonale ; on demande la différence avec le chemin par les bords."), TR(a + b, "C'est le chemin par les bords.")] }); },
() => { let x1, y1, x2, y2, n; do { x1 = R.int(-5, 5); y1 = R.int(-5, 5); x2 = R.int(-5, 6); y2 = R.int(-5, 6); n = (x2 - x1) ** 2 + (y2 - y1) ** 2; } while (x1 === x2 || y1 === y2 || Number.isInteger(Math.sqrt(n)) && R.rand() < 0.6);
const [k, m] = simp(n), dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);
return Qv("Dans un repère orthonormé (unité : 1 cm), " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Calcule la distance " + M("AB") + EXA + ".", k * Math.sqrt(m), "Écart horizontal " + M(dx) + ", écart vertical " + M(dy) + " : " + M("AB^2 = " + dx + "^2 + " + dy + "^2 = " + n) + ", donc " + M("AB = " + rT(k, m)) + " cm.",
{ radical: true, canon: rC(k, m), ctx: "repere", guide: [GS("Écart horizontal entre " + M("A") + " et " + M("B") + " (différence des abscisses, positive) ?", dx, M("|" + x2 + " - " + (x1 < 0 ? "(" + x1 + ")" : x1) + "| = " + dx) + "."), GS("Écart vertical ?", dy, M(dy) + "."), GS(M("AB^2 = " + dx + "^2 + " + dy + "^2") + " = ?", n, M(n) + "."), GSR(M("AB") + " = ?", k * Math.sqrt(m), M(rT(k, m)) + ".")],
traps: [TR(dx + dy, "On additionne les carrés des écarts, puis on prend la racine."), TR(Math.sqrt((x2 + x1) ** 2 + (y2 + y1) ** 2), "Les écarts sont des différences de coordonnées, pas des sommes.")] }); },
],
3: [
() => { const c = pk([4, 6, 8, 10, 12, 14]), k = c / 2;
return Qv("Un triangle rectangle isocèle a une hypoténuse de " + M(c) + " cm. Calcule la longueur de ses cathètes" + EXA + ".", k * Math.SQRT2, "Cathètes égales : " + M("2x^2 = " + c * c) + ", " + M("x^2 = " + c * c / 2) + ", donc " + M("x = \\sqrt{" + c * c / 2 + "} = " + rT(...simp(c * c / 2))) + " cm.",
{ radical: true, canon: rC(...simp(c * c / 2)), ctx: "isorect", guide: [GS("Les deux cathètes valent " + M("x") + " : " + M("x^2 + x^2 = " + c + "^2") + ". Combien vaut " + M("x^2") + " ?", c * c / 2, M("2x^2 = " + c * c) + ", donc " + M("x^2 = " + c * c / 2) + "."), GSR(M("x") + " = ? (simplifie la racine)", k * Math.SQRT2, M(rT(...simp(c * c / 2))) + " cm.")],
traps: [TR(c / 2, "Les cathètes ne valent pas la moitié de l'hypoténuse : " + M("x^2 + x^2 = " + c + "^2") + "."), TR(c * c / 2, "C'est " + M("x^2") + ".")] }); },
() => { const r = pk([3, 4, 5, 6, 7, 2.5]), A = 2 * r * r;
return Qv("Un carré " + M("ABCD") + " est inscrit dans un cercle de rayon " + cm(r) + ". Calcule l'aire du carré (en cm²).", A, "La diagonale du carré est un diamètre : " + M(N(2 * r)) + " cm. Côté " + M("c") + " : " + M("c^2 + c^2 = " + N(2 * r) + "^2") + ", donc l'aire " + M("c^2 = " + N(4 * r * r) + " : 2 = " + N(A)) + " cm².",
{ ctx: "carrecercle", guide: [GS("La diagonale du carré est un diamètre du cercle. Sa longueur ?", 2 * r, M(N(2 * r)) + " cm."), GS("Pythagore dans un demi-carré : " + M("c^2 + c^2 = " + N(2 * r) + "^2") + ". Combien vaut " + M("2c^2") + " ?", 4 * r * r, M(N(4 * r * r)) + "."), GS("L'aire du carré est " + M("c^2") + " : combien ?", A, M(N(A)) + " cm².")],
traps: [TR(4 * r * r, "C'est " + M("2c^2") + " ; l'aire vaut " + M("c^2") + ", la moitié."), TR(r * r, "Le côté du carré n'est pas le rayon : c'est la diagonale qui vaut " + M("2r") + "."), TR(Math.PI * r * r, "On demande l'aire du carré, pas celle du disque.")] }); },
() => { const h = pk([0.8, 1.2, 0.9, 1.5, 0.6]), d = pk([6, 8, 10, 12, 9]), L = Math.sqrt(h * h + d * d), x = pk([["Une rampe d'accès pour fauteuils roulants monte de " + cm(h, "m") + " sur une distance horizontale de " + cm(d, "m") + ".", "rampe"], ["Un toboggan droit descend de " + cm(h * 2, "m") + " sur une distance horizontale de " + cm(d / 2, "m") + ".", "toboggan"]]);
const H = x[1] === "toboggan" ? h * 2 : h, D = x[1] === "toboggan" ? d / 2 : d, LL = Math.sqrt(H * H + D * D);
return Qv(x[0] + " Quelle est la longueur de la pente (en m, arrondie au centième) ?", LL, M("\\sqrt{" + N(D) + "^2 + " + N(H) + "^2} = \\sqrt{" + N(r12(D * D + H * H)) + "} \\approx " + N(rd(LL, 0.01))) + " m.",
{ round: 0.01, ctx: x[1], guide: [GS("La pente est l'hypoténuse. " + M(N(D) + "^2 + " + N(H) + "^2") + " = ?", r12(D * D + H * H), M(N(r12(D * D + H * H))) + "."), GS("Racine carrée, arrondie au centième ?", LL, M(N(rd(LL, 0.01))) + " m.", 0.01)],
traps: [TR(D + H, "On additionne les carrés, puis on prend la racine."), TR(Math.sqrt(Math.abs(D * D - H * H)), "La pente est l'hypoténuse : on additionne les carrés.")] }); },
() => { const [a, b, c] = trip(30), k = pk([1, 2, 3]);
return Qv("Un triangle rectangle a des cathètes de " + M(a * k) + " cm et " + M(b * k) + " cm. Calcule son périmètre (en cm).", (a + b + c) * k, "Hypoténuse : " + M("\\sqrt{" + a * k + "^2 + " + b * k + "^2} = " + c * k) + " ; périmètre : " + M(a * k + " + " + b * k + " + " + c * k + " = " + (a + b + c) * k) + " cm.",
{ ctx: "perimetre", fig: RT(b * k, a * k, b * k + " cm", a * k + " cm", "", false), guide: [GS("Il manque l'hypoténuse : " + M(a * k + "^2 + " + b * k + "^2") + " = ?", (c * k) ** 2, M((c * k) ** 2) + "."), GS("Hypoténuse ?", c * k, M(c * k) + " cm."), GS("Périmètre ?", (a + b + c) * k, M((a + b + c) * k) + " cm.")],
traps: [TR((a + b) * k, "Le périmètre compte les trois côtés : calcule d'abord l'hypoténuse."), TR(a * b * k * k / 2, "C'est l'aire ; on demande le périmètre.")] }); },
],
};


const QUAD = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [2, 10, 11, 15], [2, 4, 4, 6], [4, 6, 12, 14], [3, 6, 6, 9], [4, 8, 8, 12]];
const PFIG = {
1: [
() => { const [a, b, c] = trip(), k = pk([1, 2]), x = pk([["Un rectangle mesure " + M(b * k) + " cm sur " + M(a * k) + " cm. Calcule la longueur de sa diagonale (en cm).", "rect"], ["Un écran rectangulaire mesure " + M(b * k) + " cm de large et " + M(a * k) + " cm de haut. Calcule sa diagonale (en cm).", "ecran"], ["Un portail rectangulaire de " + M(b * k) + " dm sur " + M(a * k) + " dm est renforcé par une barre en diagonale. Quelle est la longueur de la barre (en dm) ?", "portail"]]);
return Qv(x[0], c * k, "La diagonale coupe le rectangle en deux triangles rectangles : " + M("d^2 = " + b * k + "^2 + " + a * k + "^2 = " + (c * k) ** 2) + ", " + M("d = " + c * k) + ".",
{ ctx: x[1], fig: GF.rect(b, a, { lw: b * k + "", lh: a * k + "", diag: "?" }), guide: [GS("Le triangle rectangle : les deux côtés du rectangle et la diagonale. " + M(b * k + "^2 + " + a * k + "^2") + " = ?", (c * k) ** 2, M((c * k) ** 2) + "."), GS("Diagonale ?", c * k, M(c * k) + ".")],
traps: [TR((a + b) * k, "On additionne les carrés des côtés, puis on prend la racine.")] }); },
() => { const s = R.int(2, 12);
return Qv("Calcule la diagonale d'un carré de côté " + M(s) + " cm" + EXA + ".", s * Math.SQRT2, M("d^2 = " + s + "^2 + " + s + "^2 = " + 2 * s * s) + ", donc " + M("d = \\sqrt{" + 2 * s * s + "} = " + rT(s, 2)) + " cm.",
{ radical: true, canon: rC(s, 2), ctx: "carre", fig: FIG.square(s + " cm"), guide: [GS(M(s + "^2 + " + s + "^2") + " = ?", 2 * s * s, M(2 * s * s) + "."), GSR("Diagonale : " + M("\\sqrt{" + 2 * s * s + "}") + " simplifiée ?", s * Math.SQRT2, M(rT(s, 2)) + " cm.")],
traps: [TR(2 * s, "La diagonale n'est pas le double du côté : " + M("d^2 = c^2 + c^2") + "."), TR(2 * s * s, "C'est " + M("d^2") + ".")] }); },
() => { const [a, h, c] = trip(29);
return Qv("Un triangle isocèle a deux côtés de " + M(c) + " cm et une base de " + M(2 * a) + " cm. Calcule la hauteur relative à la base (en cm).", h, "La hauteur coupe la base en deux segments de " + M(a) + " cm : " + M("h^2 = " + c + "^2 - " + a + "^2 = " + h * h) + ", donc " + M("h = " + h) + " cm.",
{ ctx: "isocele", fig: GF.isoH(2 * a, c, { lb: 2 * a + " cm", ls: c + " cm", lh: "h" }), guide: [GS("La hauteur coupe la base en son milieu. Demi-base ?", a, M(2 * a + " : 2 = " + a) + " cm."), GS(M("h^2 = " + c + "^2 - " + a + "^2") + " = ?", h * h, M(h * h) + "."), GS(M("h") + " = ?", h, M(h) + " cm.")],
traps: [TR(c > 2 * a ? Math.sqrt(c * c - 4 * a * a) : NaN, "La hauteur coupe la base en deux : on utilise la demi-base " + M(a) + "."), TR(Math.sqrt(c * c + a * a), "Le côté " + M(c) + " est l'hypoténuse : on soustrait.")] }); },
],
2: [
() => { const [a, b, c, d] = pk(QUAD);
return Qv("Un pavé droit mesure " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm. Calcule la longueur de sa grande diagonale (d'un sommet au sommet opposé, en cm).", d, "Diagonale de la base : " + M(a + "^2 + " + b + "^2 = " + (a * a + b * b)) + " ; puis " + M("d^2 = " + (a * a + b * b) + " + " + c + "^2 = " + d * d) + ", donc " + M("d = " + d) + " cm.",
{ ctx: "pave", fig: FIG.box(a + " cm", b + " cm", c + " cm"), guide: [GS("Diagonale de la base, au carré : " + M(a + "^2 + " + b + "^2") + " = ?", a * a + b * b, M(a * a + b * b) + "."), GS("Avec la hauteur : " + M("d^2 = " + (a * a + b * b) + " + " + c + "^2") + " = ?", d * d, M(d * d) + "."), GS(M("d") + " = ?", d, M(d) + " cm.")],
traps: [TR(Math.sqrt(a * a + b * b), "C'est la diagonale de la base ; la grande diagonale monte aussi de " + M(c) + " cm."), TR(a + b + c, "On additionne les carrés : " + M("d^2 = a^2 + b^2 + c^2") + ".")] }); },
() => { const a = R.int(2, 9);
return Qv("Calcule la longueur de la grande diagonale d'un cube d'arête " + M(a) + " cm" + EXA + ".", a * Math.sqrt(3), M("d^2 = " + a + "^2 + " + a + "^2 + " + a + "^2 = " + 3 * a * a) + ", donc " + M("d = " + rT(a, 3)) + " cm.",
{ radical: true, canon: rC(a, 3), ctx: "cube", fig: FIG.cube(a + " cm"), guide: [GS("Diagonale d'une face, au carré : " + M(a + "^2 + " + a + "^2") + " = ?", 2 * a * a, M(2 * a * a) + "."), GS("Grande diagonale au carré : " + M(2 * a * a + " + " + a + "^2") + " = ?", 3 * a * a, M(3 * a * a) + "."), GSR(M("d") + " = ? (simplifiée)", a * Math.sqrt(3), M(rT(a, 3)) + " cm.")],
traps: [TR(a * Math.SQRT2, "C'est la diagonale d'une face ; la grande diagonale traverse le cube."), TR(3 * a, "On additionne les carrés : " + M("d^2 = 3a^2") + ".")] }); },
() => { const c = 2 * R.int(1, 7);
return Qv("Calcule la hauteur d'un triangle équilatéral de côté " + M(c) + " cm" + EXA + ".", (c / 2) * Math.sqrt(3), "La hauteur coupe le côté en deux : " + M("h^2 = " + c + "^2 - " + c / 2 + "^2 = " + 3 * c * c / 4) + ", donc " + M("h = " + rT(c / 2, 3)) + " cm.",
{ radical: true, canon: rC(c / 2, 3), ctx: "equi", fig: GF.isoH(c, c, { lb: c + " cm", ls: c + " cm", lh: "h" }), guide: [GS("Demi-côté ?", c / 2, M(c / 2) + " cm."), GS(M("h^2 = " + c + "^2 - " + c / 2 + "^2") + " = ?", 3 * c * c / 4, M(3 * c * c / 4) + "."), GSR(M("h") + " = ? (simplifiée)", (c / 2) * Math.sqrt(3), M(rT(c / 2, 3)) + " cm.")],
traps: [TR(Math.sqrt(c * c + c * c / 4), "Le côté est l'hypoténuse : on soustrait."), TR(c, "La hauteur est plus courte que le côté.")] }); },
() => { let a, b, n; do { a = R.int(2, 9); b = R.int(2, 9); n = a * a + b * b; } while (a === b || Number.isInteger(Math.sqrt(n)));
const [k, m] = simp(n);
return Qv("Calcule la diagonale d'un rectangle de " + M(a) + " cm sur " + M(b) + " cm" + EXA + ".", k * Math.sqrt(m), M("d^2 = " + a + "^2 + " + b + "^2 = " + n) + ", donc " + M("d = " + (k > 1 ? "\\sqrt{" + n + "} = " : "") + rT(k, m)) + " cm.",
{ radical: true, canon: rC(k, m), ctx: "rect-exact", fig: GF.rect(a, b, { lw: a + " cm", lh: b + " cm", diag: "d" }), guide: [GS(M(a + "^2 + " + b + "^2") + " = ?", n, M(n) + "."), GSR(M("d") + " = ? (simplifiée)", k * Math.sqrt(m), M(rT(k, m)) + " cm.")],
traps: [TR(a + b, "On additionne les carrés, puis on prend la racine."), TR(n, "C'est " + M("d^2") + ".")] }); },
],
3: [
() => { const [c, s, h] = pk([[8, 6, 2], [8, 9, 7], [12, 11, 7], [12, 9, 3], [16, 12, 4], [16, 18, 14], [12, 19, 17]]);
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et des arêtes latérales de " + M(s) + " cm. Calcule sa hauteur (en cm).", h,
"Demi-diagonale de la base : " + M("\\frac{d}{2}") + " avec " + M("\\left(\\frac{d}{2}\\right)^2 = \\frac{" + c + "^2 + " + c + "^2}{4} = " + c * c / 2) + ". Puis " + M("h^2 = " + s + "^2 - " + c * c / 2 + " = " + h * h) + ", donc " + M("h = " + h) + " cm.",
{ ctx: "pyrhaut", fig: FIG.pyramid(c + " cm", "h"), guide: [GS("Diagonale de la base, au carré : " + M(c + "^2 + " + c + "^2") + " = ?", 2 * c * c, M(2 * c * c) + "."), GS("Le sommet est au-dessus du centre : la demi-diagonale au carré vaut le quart. Combien ?", c * c / 2, M(2 * c * c + " : 4 = " + c * c / 2) + "."), GS("Triangle rectangle (hauteur, demi-diagonale, arête) : " + M("h^2 = " + s + "^2 - " + c * c / 2) + " = ?", h * h, M(h * h) + "."), GS(M("h") + " = ?", h, M(h) + " cm.")],
traps: [TR(Math.sqrt(s * s - c * c / 4), "Sous l'arête latérale, il y a la demi-diagonale de la base, pas le demi-côté."), TR(Math.sqrt(s * s - 2 * c * c), "Il faut la demi-diagonale, pas la diagonale entière.")] }); },
() => { const [r, h, g] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25]]), ask = R.int(0, 1);
return ask ? Qv("Un cône a un rayon de " + M(r) + " cm et une hauteur de " + M(h) + " cm. Calcule sa génératrice (longueur de la pointe au bord de la base, en cm).", g, M("g^2 = " + r + "^2 + " + h + "^2 = " + g * g) + ", donc " + M("g = " + g) + " cm.",
{ ctx: "conegen", fig: FIG.cone("r = " + r, "h = " + h), guide: [GS("Triangle rectangle (rayon, hauteur, génératrice) : " + M(r + "^2 + " + h + "^2") + " = ?", g * g, M(g * g) + "."), GS(M("g") + " = ?", g, M(g) + " cm.")], traps: [TR(r + h, "On additionne les carrés.")] })
: Qv("Un cône a une génératrice de " + M(g) + " cm et un rayon de " + M(r) + " cm. Calcule sa hauteur (en cm).", h, M("h^2 = " + g + "^2 - " + r + "^2 = " + h * h) + ", donc " + M("h = " + h) + " cm.",
{ ctx: "conehaut", fig: FIG.cone("r = " + r, "h"), guide: [GS("La génératrice est l'hypoténuse. " + M(g + "^2 - " + r + "^2") + " = ?", h * h, M(h * h) + "."), GS(M("h") + " = ?", h, M(h) + " cm.")], traps: [TR(Math.sqrt(g * g + r * r), "La génératrice est l'hypoténuse : on soustrait."), TR(g - r, "On soustrait les carrés.")] }); },
() => { let a, b, c, n; do { a = R.int(1, 6); b = R.int(2, 7); c = R.int(2, 8); n = a * a + b * b + c * c; } while (Number.isInteger(Math.sqrt(n)) || simp(n)[0] === 1 && R.rand() < 0.4);
const [k, m] = simp(n);
return Qv("Un pavé droit " + M("ABCDEFGH") + " a pour dimensions " + M(a) + " cm, " + M(b) + " cm et " + M(c) + " cm. Calcule la longueur de la diagonale " + M("[AG]") + EXA + ".", k * Math.sqrt(m), M("AG^2 = " + a + "^2 + " + b + "^2 + " + c + "^2 = " + n) + ", donc " + M("AG = " + rT(k, m)) + " cm.",
{ radical: true, canon: rC(k, m), ctx: "pave-exact", fig: FIG.box(a + " cm", b + " cm", c + " cm"), guide: [GS("Diagonale de la base au carré : " + M(a + "^2 + " + b + "^2") + " = ?", a * a + b * b, M(a * a + b * b) + "."), GS(M("AG^2") + " = ?", n, M(n) + "."), GSR(M("AG") + " = ? (simplifiée)", k * Math.sqrt(m), M(rT(k, m)) + " cm.")],
traps: [TR(a + b + c, "On additionne les carrés des trois dimensions."), TR(Math.sqrt(a * a + b * b), "C'est la diagonale de la base seulement.")] }); },
() => { const c = 35.4, h = 21.6, a = Math.sqrt(h * h + (c / 2) ** 2);
return Qv("La pyramide du Louvre, à Paris, est une pyramide régulière à base carrée de côté " + cm(c, "m") + " et de hauteur " + cm(h, "m") + ". Calcule son apothème (hauteur d'une face triangulaire, en m, arrondie au centième).", a,
M("a^2 = " + N(h) + "^2 + " + N(c / 2) + "^2 = " + N(r12(h * h + c * c / 4))) + ", donc " + M("a \\approx " + N(rd(a, 0.01))) + " m.",
{ round: 0.01, ctx: "louvre", fig: FIG.pyramid(N(c).replace("{,}", ",") + " m", "h"), guide: [GS("L'apothème, la hauteur et le demi-côté forment un triangle rectangle. Demi-côté ?", c / 2, M(N(c / 2)) + " m."), GS(M(N(h) + "^2 + " + N(c / 2) + "^2") + " = ?", r12(h * h + c * c / 4), M(N(r12(h * h + c * c / 4))) + "."), GS("Apothème (au centième) ?", a, M(N(rd(a, 0.01))) + " m.", 0.01)],
traps: [TR(Math.sqrt(h * h + c * c), "Sous l'apothème, il y a le demi-côté, pas le côté entier."), TR(Math.sqrt(h * h + c * c / 2), "Sous l'apothème, il y a le demi-côté (pas la demi-diagonale, qui sert pour l'arête).")] }); },
],
};


const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const PREC = {
1: [
() => { const [a, b, c] = trip(), s = shuf([a, b, c]);
return Qv("Un triangle a pour côtés " + M(s[0]) + " cm, " + M(s[1]) + " cm et " + M(s[2]) + " cm. Pour savoir s'il est rectangle, calcule la somme des carrés des deux plus petits côtés.", a * a + b * b, "Plus petits côtés " + M(a) + " et " + M(b) + " : " + M(a * a + " + " + b * b + " = " + (a * a + b * b)) + ". C'est égal à " + M(c + "^2") + " : le triangle est rectangle (réciproque de Pythagore).",
{ ctx: "somme", guide: [GS(M(a + "^2") + " = ?", a * a, M(a * a) + "."), GS(M(b + "^2") + " = ?", b * b, M(b * b) + "."), GS("Somme ?", a * a + b * b, M(a * a + b * b) + ", égale à " + M(c + "^2") + ".")],
traps: [TR(a * a + c * c, "Le plus grand côté est " + M(c) + " : on additionne les carrés des deux autres."), TR(a + b, "On additionne les carrés.")] }); },
() => { const ts = [0, 1, 2, 3].map(() => { const t = trip(); return R.rand() < 0.5 ? t : [t[0], t[1], t[2] + pk([-1, 1])]; }), ok = ts.filter((t) => t[0] ** 2 + t[1] ** 2 === t[2] ** 2).length;
return Qv("Combien de ces triangles sont rectangles ? Côtés (en cm) : " + ts.map((t) => M("(" + t.join(" \\,;\\, ") + ")")).join(", "), ok, ts.map((t) => M(t[0] ** 2 + " + " + t[1] ** 2 + (t[0] ** 2 + t[1] ** 2 === t[2] ** 2 ? " = " : " \\neq ") + t[2] ** 2)).join(" ; ") + " : " + ok + " rectangle" + (ok > 1 ? "s" : "") + ".",
{ ctx: "compter", guide: [...ts.slice(0, 2).map((t, i) => GS("Triangle " + (i + 1) + " : " + M(t[0] + "^2 + " + t[1] + "^2") + " = ? (à comparer avec " + M(t[2] + "^2 = " + t[2] ** 2) + ")", t[0] ** 2 + t[1] ** 2, M(t[0] ** 2 + t[1] ** 2) + (t[0] ** 2 + t[1] ** 2 === t[2] ** 2 ? " : rectangle." : " : pas rectangle."))), GS("Fais de même pour les deux autres. Nombre de triangles rectangles ?", ok, ok + ".")],
traps: [TR(4, "Un triangle n'est rectangle que si l'égalité est exacte."), TR(ok + 1, "Vérifie chaque égalité exactement : un écart d'une unité suffit à rendre le triangle non rectangle.")] }); },



() => { let a, b, c, x; do { [a, b, c] = trip(25); x = c + pk([1, 2, 3]); } while (x >= a + b);  const s = shuf([a, b, x]), e = x * x - a * a - b * b;
return Qv("Un triangle a pour côtés " + M(s[0]) + " cm, " + M(s[1]) + " cm et " + M(s[2]) + " cm. Est-il rectangle ? Pour le savoir, calcule de combien le carré du plus grand côté dépasse la somme des carrés des deux autres.", e, "Plus grand côté " + M(x) + " : " + M(x + "^2 - (" + a + "^2 + " + b + "^2) = " + x * x + " - " + (a * a + b * b) + " = " + e) + " : ce n'est pas 0, le triangle n'est pas rectangle (il a un angle obtus).",
{ ctx: "ecart", guide: [GS("Quel est le plus grand côté (en cm) ?", x, M(x) + " cm."), GS(M(x + "^2") + " = ?", x * x, M(x * x) + "."), GS("Somme des carrés des deux autres : " + M(a + "^2 + " + b + "^2") + " = ?", a * a + b * b, M(a * a + b * b) + "."), GS("Différence ?", e, M(e) + ".")],
traps: [TR(x - a - b, "On compare les carrés, pas les longueurs."), TR(-e, "Dans l'ordre : le carré du plus grand côté moins la somme des deux autres."), TR(a * a - b * b - x * x, "Le plus grand côté est " + M(x) + " cm : c'est son carré qu'on compare."), TR(b * b - a * a - x * x, "Le plus grand côté est " + M(x) + " cm : c'est son carré qu'on compare.")] }); },
],
2: [
() => { const [a, b, c] = pk([[1.5, 2, 2.5], [0.9, 1.2, 1.5], [2.4, 3.2, 4], [1.2, 1.6, 2], [3.6, 4.8, 6], [0.6, 0.8, 1], [2.7, 3.6, 4.5]]);
return Qv("Un triangle a pour côtés " + cm(a, "m") + ", " + cm(b, "m") + " et " + cm(c, "m") + ". Calcule la somme des carrés des deux plus petits côtés.", r12(a * a + b * b), M(N(r12(a * a)) + " + " + N(r12(b * b)) + " = " + N(r12(a * a + b * b))) + ", égal à " + M(N(c) + "^2") + " : le triangle est rectangle.",
{ ctx: "decimaux", guide: [GS(M(N(a) + "^2") + " = ?", r12(a * a), M(N(r12(a * a))) + "."), GS(M(N(b) + "^2") + " = ?", r12(b * b), M(N(r12(b * b))) + "."), GS("Somme ?", r12(a * a + b * b), M(N(r12(a * a + b * b))) + ".")],
traps: [TR(a + b, "On additionne les carrés."), TR(r12(a * 2 + b * 2), "Le carré d'un nombre n'est pas son double : " + M(N(a) + "^2 = " + N(a) + " \\cdot " + N(a)) + ".")] }); },
() => { const [p, q, r] = trip(15), x0 = R.int(-4, 2), y0 = R.int(-4, 2);
const A = [x0, y0], B = [x0 + p, y0], C = [x0 + p, y0 + q], ab2 = p * p, bc2 = q * q, ac2 = p * p + q * q;
return Qv("Dans un repère, " + M("A(" + A[0] + " \\,;\\, " + A[1] + ")") + ", " + M("B(" + B[0] + " \\,;\\, " + B[1] + ")") + " et " + M("C(" + C[0] + " \\,;\\, " + C[1] + ")") + ". Calcule " + M("AC^2") + ".", ac2, "Écarts " + M(p) + " et " + M(q) + " : " + M("AC^2 = " + p + "^2 + " + q + "^2 = " + ac2) + ". Et " + M("AB^2 + BC^2 = " + ab2 + " + " + bc2 + " = " + ac2) + " : le triangle est rectangle en " + M("B") + ".",
{ ctx: "repere", guide: [GS("Écart horizontal entre " + M("A") + " et " + M("C") + " ?", p, M(p) + "."), GS("Écart vertical ?", q, M(q) + "."), GS(M("AC^2") + " = ?", ac2, M(ac2) + ".")],
traps: [TR(p + q, "On additionne les carrés des écarts."), TR(Math.sqrt(ac2), "On demande " + M("AC^2") + ", pas " + M("AC") + ".")] }); },
() => { const [a, b, c] = trip(30), k = pk([1, 2, 3]);
return Qv("On veut qu'un triangle de côtés " + M(a * k) + " cm, " + M(b * k) + " cm et " + M("x") + " cm soit rectangle, " + M("x") + " étant le plus grand côté. Quelle doit être la valeur de " + M("x") + " (en cm) ?", c * k, M("x^2 = " + a * k + "^2 + " + b * k + "^2 = " + (c * k) ** 2) + ", donc " + M("x = " + c * k) + " cm.",
{ ctx: "trouverx", guide: [GS(M("x^2 = " + a * k + "^2 + " + b * k + "^2") + " = ?", (c * k) ** 2, M((c * k) ** 2) + "."), GS(M("x") + " = ?", c * k, M(c * k) + " cm.")],
traps: [TR((a + b) * k, "On additionne les carrés, puis on prend la racine.")] }); },
],
3: [
() => { const [a, b, c] = pk([[30, 40, 50], [60, 80, 100], [45, 60, 75], [90, 120, 150]]);
return Qv("Pour vérifier qu'un angle est droit, un menuisier marque " + M(a) + " cm sur un côté et " + M(b) + " cm sur l'autre, à partir du coin. Quelle distance doit-il mesurer entre les deux marques pour que l'angle soit droit (en cm) ?", c, M("\\sqrt{" + a + "^2 + " + b + "^2} = \\sqrt{" + c * c + "} = " + c) + " cm : si la mesure vaut " + M(c) + " cm, l'angle est droit (réciproque).",
{ ctx: "menuisier", fig: GF.rightTri(a, b, { la: a + " cm", lb: b + " cm", lc: "?", names: false }), guide: [GS(M(a + "^2 + " + b + "^2") + " = ?", c * c, M(c * c) + "."), GS("Distance ?", c, M(c) + " cm.")], traps: [TR(a + b, "On additionne les carrés.")] }); },
() => { const [n1, n2, n3] = pk([[5, 20, 25], [2, 7, 9], [3, 13, 16], [8, 17, 25], [6, 10, 16], [5, 11, 16]]);
return Qv("Un triangle a pour côtés " + M("\\sqrt{" + n1 + "}") + " cm, " + M("\\sqrt{" + n2 + "}") + " cm et " + M(Math.sqrt(n3) % 1 ? "\\sqrt{" + n3 + "}" : Math.sqrt(n3)) + " cm. Calcule la somme des carrés des deux plus petits côtés.", n1 + n2, M("(\\sqrt{" + n1 + "})^2 + (\\sqrt{" + n2 + "})^2 = " + n1 + " + " + n2 + " = " + (n1 + n2)) + ", égal au carré du plus grand côté : rectangle.",
{ ctx: "racines", guide: [GS(M("(\\sqrt{" + n1 + "})^2") + " = ?", n1, "Le carré d'une racine redonne le nombre : " + M(n1) + "."), GS("Somme des deux carrés ?", n1 + n2, M(n1 + n2) + ".")],
traps: [TR(Math.sqrt(n1) + Math.sqrt(n2), "On additionne les carrés : " + M("(\\sqrt{" + n1 + "})^2 = " + n1) + "."), TR(2 * n1 + 2 * n2, "Le carré de " + M("\\sqrt{" + n1 + "}") + " est " + M(n1) + ", pas " + M(2 * n1) + ".")] }); },
() => { const L = pk([120, 150, 200, 90]), l = pk([50, 80, 60, 40]), d = Math.sqrt(L * L + l * l), dm = rd(d, 1) + pk([2, 3, -2, -3]);
return Qv("Un cadre rectangulaire doit mesurer " + M(L) + " cm sur " + M(l) + " cm. Le menuisier mesure une diagonale de " + M(dm) + " cm. Quelle devrait être la diagonale d'un cadre bien d'équerre (en cm, au dixième) ?", d, M("\\sqrt{" + L + "^2 + " + l + "^2} \\approx " + N(rd(d, 0.1))) + " cm : avec " + M(dm) + " cm, les angles ne sont pas droits.",
{ round: 0.1, ctx: "cadre", fig: GF.rect(L, l, { lw: L + " cm", lh: l + " cm", diag: "?" }), guide: [GS(M(L + "^2 + " + l + "^2") + " = ?", L * L + l * l, M(L * L + l * l) + "."), GS("Diagonale au dixième ?", d, M(N(rd(d, 0.1))) + " cm.", 0.1)], traps: [TR(dm, "C'est la mesure du menuisier ; on demande la diagonale théorique."), TR(L + l, "On additionne les carrés.")] }); },
],
};


const VOL = {
1: [
() => { const a = R.int(3, 12), b = R.int(2, 9), c = R.int(2, 8);
return Qv("Calcule le volume d'un pavé droit de " + M(a) + " cm × " + M(b) + " cm × " + M(c) + " cm (en cm³).", a * b * c, M(a + " \\cdot " + b + " \\cdot " + c + " = " + a * b * c) + " cm³.",
{ ctx: "pave", fig: FIG.box(a + " cm", b + " cm", c + " cm"), guide: [GS("Aire de la base : " + M(a + " \\cdot " + b) + " = ?", a * b, M(a * b) + " cm²."), GS("Volume = aire de la base × hauteur : ?", a * b * c, M(a * b * c) + " cm³.")],
traps: [TR(a + b + c, "Le volume se calcule en multipliant les trois dimensions."), TR(2 * (a * b + b * c + a * c), "C'est l'aire totale ; le volume est " + M("a \\cdot b \\cdot c") + ".")] }); },
() => { const b = R.int(3, 12), h = 2 * R.int(1, 5), L = R.int(4, 15), Ab = b * h / 2;
return Qv("Un prisme droit a pour base un triangle de base " + M(b) + " cm et de hauteur " + M(h) + " cm. La longueur du prisme est " + M(L) + " cm. Calcule son volume (en cm³).", Ab * L, "Aire de la base : " + M("\\frac{" + b + " \\cdot " + h + "}{2} = " + Ab) + " cm² ; volume : " + M(Ab + " \\cdot " + L + " = " + Ab * L) + " cm³.",
{ ctx: "prisme", fig: FIG.prism(b + " cm", h + " cm", L + " cm"), guide: [GS("Aire du triangle de base : " + M("\\frac{" + b + " \\cdot " + h + "}{2}") + " = ?", Ab, M(Ab) + " cm²."), GS("Volume = aire de la base × longueur : ?", Ab * L, M(Ab * L) + " cm³.")],
traps: [TR(b * h * L, "La base est un triangle : son aire est " + M("\\frac{b \\cdot h}{2}") + "."), TR(Ab * L / 3, "Un prisme n'est pas une pyramide : pas de division par 3.")] }); },
() => { const r = R.int(2, 8), h = R.int(2, 12);
return Qv("Calcule le volume d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm" + PIX + ".", r * r * h * Math.PI, M("\\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(r * r * h)) + " cm³ " + M("\\approx " + N(rd(r * r * h * Math.PI, 0.01))) + " cm³.",
{ canon: r * r * h + "π", ctx: "cylindre", fig: FIG.cylinder("r = " + r, "h = " + h), guide: [GS("Aire de la base " + M("\\pi r^2") + " : le nombre devant " + M("\\pi") + " (" + M(r + "^2") + ") ?", r * r, M(piT(r * r)) + " cm²."), GS("Volume en " + M("\\pi") + " : tape-le (par exemple " + M("12\\pi") + ").", r * r * h * Math.PI, M(piT(r * r * h)) + " cm³.")],
traps: [TR(2 * r * h * Math.PI, M("2\\pi r h") + " est l'aire latérale ; le volume est " + M("\\pi r^2 h") + "."), TR(4 * r * r * h * Math.PI, "Tu as pris le diamètre comme rayon.")] }); },
],
2: [
() => { let B, b, hh; do { B = R.int(6, 14); b = R.int(3, B - 2); hh = R.int(2, 8); } while ((B + b) * hh % 2); const L = R.int(5, 20), Ab = (B + b) * hh / 2;
return Qv("Un prisme droit a pour base un trapèze de bases " + M(B) + " cm et " + M(b) + " cm, et de hauteur " + M(hh) + " cm. La profondeur du prisme est " + M(L) + " cm. Calcule son volume (en cm³).", Ab * L, "Base : " + M("\\frac{(" + B + " + " + b + ") \\cdot " + hh + "}{2} = " + Ab) + " cm² ; volume : " + M(Ab + " \\cdot " + L + " = " + Ab * L) + " cm³.",
{ ctx: "trapeze", guide: [GS("Aire du trapèze : " + M("\\frac{(" + B + " + " + b + ") \\cdot " + hh + "}{2}") + " = ?", Ab, M(Ab) + " cm²."), GS("Volume ?", Ab * L, M(Ab * L) + " cm³.")],
traps: [TR(B * b * hh * L, "L'aire du trapèze est " + M("\\frac{(B + b) \\cdot h}{2}") + "."), TR((B + b) * hh * L, "N'oublie pas de diviser par 2 dans l'aire du trapèze.")] }); },
() => { const a = pk([40, 50, 60, 80, 100]), b = pk([25, 30, 40, 50]), c = pk([30, 35, 40, 45]), V = a * b * c, x = pk([["Un aquarium a la forme d'un pavé de " + a + " cm × " + b + " cm × " + c + " cm. Combien de litres d'eau contient-il quand il est plein ?", "aquarium"], ["Un bac à fleurs mesure " + a + " cm × " + b + " cm × " + c + " cm. Combien de litres de terre faut-il pour le remplir ?", "bac"]]);
return Qv(x[0], V / 1000, M(a + " \\cdot " + b + " \\cdot " + c + " = " + N(V)) + " cm³ ; " + M("1\\ \\text{L} = 1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3") + ", donc " + M(N(V / 1000)) + " L.",
{ ctx: x[1], fig: FIG.box(a + " cm", b + " cm", c + " cm"), guide: [GS("Volume en cm³ ?", V, M(N(V)) + " cm³."), GS("En litres (1 L = 1000 cm³) ?", V / 1000, M(N(V / 1000)) + " L.")],
traps: [TR(V / 100, "1 L = 1 dm³ = 1000 cm³ : on divise par 1000."), TR(V, "C'est le volume en cm³ ; convertis en litres.")] }); },
() => { const [r, h] = pk([[3.3, 11.5], [3, 12], [4, 15], [2.5, 10], [5, 18]]), V = Math.PI * r * r * h, x = pk([["Une canette cylindrique", "canette"], ["Un verre cylindrique", "verre"], ["Une boîte de conserve", "conserve"]]);
return Qv(x[0] + " a un rayon intérieur de " + cm(r) + " et une hauteur de " + cm(h) + ". Quelle est sa contenance, en cL (arrondie à l'unité) ?", V / 10, M("\\pi \\cdot " + N(r) + "^2 \\cdot " + N(h) + " \\approx " + N(rd(V, 0.1))) + " cm³ ; " + M("1\\ \\text{cL} = 10\\ \\text{cm}^3") + ", donc environ " + M(N(rd(V / 10, 1))) + " cL.",
{ round: 1, ctx: x[1], fig: FIG.cylinder("r = " + N(r).replace("{,}", ","), "h = " + N(h).replace("{,}", ",")), guide: [GS("Volume en cm³ (à l'unité) ?", V, M(N(rd(V, 1))) + " cm³.", 1), GS("En cL (1 cL = 10 cm³), à l'unité ?", V / 10, M(N(rd(V / 10, 1))) + " cL.", 1)],
traps: [TR(V, "C'est le volume en cm³ : 1 cL = 10 cm³."), TR(V / 1000, "Ça, ce sont des litres ; on demande des centilitres.")] }); },
],
3: [
() => { const r = R.int(2, 7), h = R.int(3, 12), k = 2 * r * r + 2 * r * h;
return Qv("Calcule l'aire totale d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm" + PIX + ".", k * Math.PI, "Deux disques : " + M("2\\pi \\cdot " + r + "^2 = " + piT(2 * r * r)) + " ; surface latérale (un rectangle) : " + M("2\\pi \\cdot " + r + " \\cdot " + h + " = " + piT(2 * r * h)) + " ; total " + M(piT(k)) + " cm².",
{ canon: k + "π", ctx: "airecyl", fig: FIG.cylinder("r = " + r, "h = " + h), guide: [GS("Les deux disques : " + M("2 \\cdot \\pi \\cdot " + r + "^2") + " ; nombre devant " + M("\\pi") + " ?", 2 * r * r, M(piT(2 * r * r)) + "."), GS("Surface latérale déroulée : un rectangle de " + M("2\\pi r") + " sur " + M("h") + ". Nombre devant " + M("\\pi") + " ?", 2 * r * h, M(piT(2 * r * h)) + "."), GS("Aire totale (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm².")],
traps: [TR(2 * r * h * Math.PI, "C'est la surface latérale seule : ajoute les deux disques."), TR((r * r + 2 * r * h) * Math.PI, "Il y a deux disques (le haut et le bas)."), TR(r * r * h * Math.PI, "C'est le volume.")] }); },
() => { const [a, b, c] = trip(17), L = R.int(4, 15), Ab = a * b / 2, At = 2 * Ab + (a + b + c) * L;
return Qv("Un prisme droit a pour base un triangle rectangle de cathètes " + M(a) + " cm et " + M(b) + " cm. Sa longueur est " + M(L) + " cm. Calcule son aire totale (en cm²).", At, "Hypoténuse : " + M(c) + " cm (Pythagore). Deux bases : " + M("2 \\cdot " + Ab + " = " + 2 * Ab) + " ; trois rectangles : " + M("(" + a + " + " + b + " + " + c + ") \\cdot " + L + " = " + (a + b + c) * L) + " ; total " + M(At) + " cm².",
{ ctx: "aireprisme", fig: FIG.prism(a + " cm", b + " cm", L + " cm", { right: true }), guide: [GS("Hypoténuse du triangle (Pythagore) ?", c, M(c) + " cm."), GS("Aire des deux triangles ?", 2 * Ab, M(2 * Ab) + " cm²."), GS("Aire des trois rectangles (périmètre × longueur) ?", (a + b + c) * L, M((a + b + c) * L) + " cm²."), GS("Aire totale ?", At, M(At) + " cm².")],
traps: [TR(Ab * L, "C'est le volume ; on demande l'aire totale."), TR(Ab + (a + b + c) * L, "Il y a deux bases triangulaires."), TR(2 * Ab + (a + b) * L, "N'oublie pas la face rectangulaire sur l'hypoténuse.")] }); },
() => { const R0 = R.int(3, 8), r = R.int(1, R0 - 1), h = R.int(5, 20), k = (R0 * R0 - r * r) * h;
return Qv("Un tuyau a la forme d'un cylindre creux : rayon extérieur " + M(R0) + " cm, rayon intérieur " + M(r) + " cm, longueur " + M(h) + " cm. Calcule le volume de matière" + PIX + ".", k * Math.PI, M("\\pi \\cdot " + R0 + "^2 \\cdot " + h + " - \\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(R0 * R0 * h) + " - " + piT(r * r * h) + " = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "tuyau", fig: FIG.pipeSection(R0 + " cm", r + " cm", R0, r) , guide: [GS("Volume du grand cylindre (nombre devant " + M("\\pi") + ") ?", R0 * R0 * h, M(piT(R0 * R0 * h)) + "."), GS("Volume du trou ?", r * r * h, M(piT(r * r * h)) + "."), GS("Volume de matière (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR((R0 - r) ** 2 * h * Math.PI, "On ne soustrait pas les rayons : on soustrait les volumes (" + M("R^2 - r^2") + ")."), TR(R0 * R0 * h * Math.PI, "Il faut retirer le volume du trou.")] }); },
],
};


const VCONE = {
1: [
() => { const c = R.int(2, 12), h = 3 * R.int(1, 5), V = c * c * h / 3;
return Qv("Calcule le volume d'une pyramide à base carrée de côté " + M(c) + " cm et de hauteur " + M(h) + " cm (en cm³).", V, M("\\frac{1}{3} \\cdot " + c + "^2 \\cdot " + h + " = \\frac{" + c * c * h + "}{3} = " + V) + " cm³.",
{ ctx: "pyr", fig: FIG.pyramid(c + " cm", "h = " + h), guide: [GS("Aire de la base ?", c * c, M(c * c) + " cm²."), GS("Aire de la base × hauteur ?", c * c * h, M(c * c * h) + "."), GS("Divisé par 3 : volume ?", V, M(V) + " cm³.")],
traps: [TR(c * c * h, "Pour une pyramide, on divise par 3."), TR(c * h / 3, "La base est un carré : son aire est " + M(c + "^2") + ".")] }); },
() => { const r = R.int(2, 9), h = 3 * R.int(1, 5), k = r * r * h / 3;
return Qv("Calcule le volume d'un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm" + PIX + ".", k * Math.PI, M("\\frac{1}{3} \\cdot \\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "cone", fig: FIG.cone("r = " + r, "h = " + h), guide: [GS("Nombre devant " + M("\\pi") + " pour l'aire de la base ?", r * r, M(piT(r * r)) + "."), GS("Volume (avec " + M("\\pi") + ") : " + M("\\frac{1}{3} \\cdot " + piT(r * r) + " \\cdot " + h) + " ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR(r * r * h * Math.PI, "Un cône : on divise par 3 (comme une pyramide)."), TR(4 * k * Math.PI, "Tu as pris le diamètre comme rayon.")] }); },
() => { const r = 3 * R.int(1, 3), k = 4 * r ** 3 / 3;
return Qv("Calcule le volume d'une boule de rayon " + M(r) + " cm" + PIX + ".", k * Math.PI, M("\\frac{4}{3} \\cdot \\pi \\cdot " + r + "^3 = \\frac{4 \\cdot " + r ** 3 + "}{3}\\pi = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "boule", fig: FIG.sphere("r = " + r), guide: [GS(M(r + "^3") + " = ?", r ** 3, M(r ** 3) + "."), GS(M("\\frac{4}{3} \\cdot " + r ** 3) + " = ?", k, M(k) + "."), GS("Volume (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR(4 * r * r * Math.PI, M("4\\pi r^2") + " est l'aire de la sphère ; le volume est " + M("\\frac{4}{3}\\pi r^3") + "."), TR(4 * r ** 3 * Math.PI, "N'oublie pas de diviser par 3.")] }); },
],
2: [
() => { const a = R.int(3, 12), b = R.int(2, 10), h = 3 * R.int(1, 5); if (a === b) return null; const V = a * b * h / 3;
return Qv("Une pyramide a pour base un rectangle de " + M(a) + " cm sur " + M(b) + " cm, et une hauteur de " + M(h) + " cm. Calcule son volume (en cm³).", V, M("\\frac{1}{3} \\cdot " + a + " \\cdot " + b + " \\cdot " + h + " = " + V) + " cm³.",
{ ctx: "pyrrect", guide: [GS("Aire de la base ?", a * b, M(a * b) + " cm²."), GS("Volume ?", V, M(V) + " cm³.")], traps: [TR(a * b * h, "On divise par 3 pour une pyramide.")] }); },
() => { const d = 2 * R.int(2, 3), h = 3 * R.int(3, 4), r = d / 2, k = r * r * h / 3;
return Qv("Un cornet de glace a la forme d'un cône de diamètre " + M(d) + " cm et de hauteur " + M(h) + " cm. Calcule son volume" + PIX + ".", k * Math.PI, "Rayon : " + M(r) + " cm. " + M("\\frac{1}{3}\\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "cornet", fig: FIG.cone("d = " + d, "h = " + h), guide: [GS("Le rayon ?", r, M(d + " : 2 = " + r) + " cm."), GS("Volume (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR(d * d * h / 3 * Math.PI, "On a donné le diamètre : le rayon en est la moitié.")] }); },
() => { const a = 3 * R.int(1, 4), V = a ** 3 / 3;
return Qv("Une pyramide est inscrite dans un cube d'arête " + M(a) + " cm : sa base est une face du cube et son sommet est le centre de la face opposée. Calcule le volume de la pyramide (en cm³).", V, "Base " + M(a * a) + " cm², hauteur " + M(a) + " cm : " + M("\\frac{1}{3} \\cdot " + a * a + " \\cdot " + a + " = " + V) + " cm³, soit le tiers du cube.",
{ ctx: "pyrcube", fig: FIG.cube(a + " cm", true), guide: [GS("La hauteur de la pyramide ?", a, "L'arête du cube : " + M(a) + " cm."), GS("Volume ?", V, M(V) + " cm³.")],
traps: [TR(a ** 3, "C'est le volume du cube ; la pyramide en vaut le tiers."), TR(a ** 3 / 6, "La hauteur est l'arête entière : le sommet est sur la face opposée.")] }); },
() => { const r = 3 * R.int(1, 3), k = 2 * r ** 3 / 3;
return Qv("Un bol a la forme d'une demi-boule de rayon intérieur " + M(r) + " cm. Calcule son volume" + PIX + ".", k * Math.PI, "Demi-boule : " + M("\\frac{1}{2} \\cdot \\frac{4}{3}\\pi \\cdot " + r + "^3 = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "demiboule", fig: FIG.halfBall("r = " + r + " cm"), guide: [GS("Volume de la boule entière (nombre devant " + M("\\pi") + ") ?", 4 * r ** 3 / 3, M(piT(4 * r ** 3 / 3)) + "."), GS("La moitié (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR(2 * k * Math.PI, "C'est la boule entière ; le bol en est la moitié.")] }); },
],
3: [
() => { const [r, h, g] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), k = r * r * h / 3;
if (!Number.isInteger(k)) return null;
return Qv("Un cône a un rayon de " + M(r) + " cm et une génératrice de " + M(g) + " cm. Calcule son volume" + PIX + ".", k * Math.PI, "Hauteur : " + M("\\sqrt{" + g + "^2 - " + r + "^2} = " + h) + " cm. Volume : " + M("\\frac{1}{3}\\pi \\cdot " + r + "^2 \\cdot " + h + " = " + piT(k)) + " cm³.",
{ canon: k + "π", ctx: "conegen", fig: FIG.cone("r = " + r, "h"), guide: [GS("Il faut la hauteur (Pythagore) : " + M(g + "^2 - " + r + "^2") + " = ?", h * h, M(h * h) + "."), GS("Hauteur ?", h, M(h) + " cm."), GS("Volume (avec " + M("\\pi") + ") ?", k * Math.PI, M(piT(k)) + " cm³.")],
traps: [TR(r * r * g / 3 * Math.PI, "La génératrice n'est pas la hauteur : calcule " + M("h") + " avec Pythagore.")] }); },
() => { const r = R.int(2, 9), k = 4 * r * r;
return Qv("Calcule l'aire d'une sphère de rayon " + M(r) + " cm" + PIX + ".", k * Math.PI, M("4\\pi \\cdot " + r + "^2 = " + piT(k)) + " cm².",
{ canon: k + "π", ctx: "sphere", fig: FIG.sphere("r = " + r), guide: [GS(M(r + "^2") + " = ?", r * r, M(r * r) + "."), GS("Aire (avec " + M("\\pi") + ") : " + M("4\\pi r^2") + " ?", k * Math.PI, M(piT(k)) + " cm².")],
traps: [TR(4 * r ** 3 / 3 * Math.PI, "C'est le volume de la boule ; l'aire est " + M("4\\pi r^2") + "."), TR(r * r * Math.PI, "C'est l'aire d'un disque ; la sphère vaut 4 disques.")] }); },
() => { const x = pk([["le rayon d'une boule", 2, 3, "boule"], ["le rayon d'une boule", 3, 3, "boule3"], ["le rayon de la base d'un cône (même hauteur)", 2, 2, "conr"], ["la hauteur d'un cône (même base)", 3, 1, "coneh"], ["l'arête d'un cube", 2, 3, "cube"], ["le rayon d'un cylindre (même hauteur)", 3, 2, "cyl"], ["toutes les dimensions d'une pyramide", 2, 3, "pyr"]]), f = x[1] ** x[2];
return Qv("On multiplie " + x[0] + " par " + M(x[1]) + ". Par combien son volume est-il multiplié ?", f, "Le volume dépend de cette longueur " + (x[2] === 1 ? "au premier degré" : x[2] === 2 ? "au carré" : "au cube") + " : " + M(x[1] + (x[2] > 1 ? "^" + x[2] : "") + " = " + f) + ".",
{ ctx: x[3], guide: [GS("Dans la formule, cette longueur apparaît avec quel exposant ? (" + (x[3].startsWith("boule") || x[3] === "cube" || x[3] === "pyr" ? M("r^3") + ", " + M("a^3") + "…" : M("r^2") + " ou " + M("h") + ")") + ")", x[2], "Exposant " + M(x[2]) + "."), GS("Facteur : " + M(x[1] + (x[2] > 1 ? "^" + x[2] : "")) + " = ?", f, M(f) + ".")],
traps: [TR(x[1], "Le volume ne suit pas la longueur : la longueur est " + (x[2] === 2 ? "au carré" : "au cube") + " dans la formule."), TR(x[1] * x[2], "C'est une puissance : " + M(x[1] + "^" + x[2]) + ", pas " + M(x[1] + " \\cdot " + x[2]) + ".")] }); },
],
};


const APYR = {
1: [
() => { const c = R.int(4, 12), a = R.int(5, 15); if (a === c) return null;
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et un apothème de " + M(a) + " cm. Calcule son aire latérale (en cm²).", 2 * c * a, "Quatre triangles : " + M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + 2 * c * a) + " cm².",
{ ctx: "lat", fig: FIG.pyramid(c + " cm", "", { apo: a + " cm" }), guide: [GS("Aire d'une face triangulaire : " + M("\\frac{" + c + " \\cdot " + a + "}{2}") + " = ?", c * a / 2, M(c * a / 2) + " cm²."), GS("Quatre faces ?", 2 * c * a, M(2 * c * a) + " cm².")],
traps: [TR(c * a / 2, "C'est une seule face ; il y en a quatre."), TR(4 * c * a, "L'aire d'un triangle se divise par 2.")] }); },
() => { const c = R.int(4, 12), a = R.int(5, 15); if (a === c) return null;
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et un apothème de " + M(a) + " cm. Calcule son aire totale (en cm²).", c * c + 2 * c * a, "Base : " + M(c * c) + " cm² ; faces : " + M(2 * c * a) + " cm² ; total " + M(c * c + 2 * c * a) + " cm².",
{ ctx: "tot", fig: FIG.pyramid(c + " cm", "", { apo: a + " cm" }), guide: [GS("Aire de la base ?", c * c, M(c * c) + " cm²."), GS("Aire latérale (4 triangles) ?", 2 * c * a, M(2 * c * a) + " cm²."), GS("Aire totale ?", c * c + 2 * c * a, M(c * c + 2 * c * a) + " cm².")],
traps: [TR(2 * c * a, "C'est l'aire latérale : ajoute la base."), TR(c * c + c * a / 2, "Il y a quatre faces triangulaires.")] }); },
() => { const c = R.int(4, 16), a = R.int(5, 15), x = pk([["une tente en forme de pyramide", "tente"], ["le toit d'une tour, en forme de pyramide", "toit"]]); if (a === c) return null;
return Qv("On veut recouvrir de toile les quatre faces " + (x[0].startsWith("le ") ? "du " + x[0].slice(3) : "d'" + x[0]) + " (base carrée de " + M(c) + " dm, apothème " + M(a) + " dm). Quelle surface de toile faut-il (en dm²) ?", 2 * c * a, M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + 2 * c * a) + " dm² (sans le sol).",
{ ctx: x[1], fig: FIG.pyramid(c + " dm", "", { apo: a + " dm" }), guide: [GS("Une face ?", c * a / 2, M(c * a / 2) + " dm²."), GS("Quatre faces ?", 2 * c * a, M(2 * c * a) + " dm².")], traps: [TR(c * c + 2 * c * a, "Le sol n'est pas recouvert de toile.")] }); },
],
2: [
() => { const [c2, h, a] = pk([[3, 4, 5], [5, 12, 13], [8, 6, 10], [6, 8, 10], [9, 12, 15], [12, 5, 13], [4, 3, 5], [8, 15, 17]]), c = 2 * c2;
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et une hauteur de " + M(h) + " cm. Calcule son apothème (en cm).", a, "Triangle rectangle (hauteur, demi-côté, apothème) : " + M("a^2 = " + h + "^2 + " + c2 + "^2 = " + a * a) + ", " + M("a = " + a) + " cm.",
{ ctx: "apo", fig: FIG.pyramid(c + " cm", "h = " + h), guide: [GS("Demi-côté de la base ?", c2, M(c2) + " cm."), GS(M(h + "^2 + " + c2 + "^2") + " = ?", a * a, M(a * a) + "."), GS("Apothème ?", a, M(a) + " cm.")],
traps: [TR(Math.sqrt(h * h + c * c), "Sous l'apothème, il y a le demi-côté."), TR(h + c2, "On additionne les carrés.")] }); },
() => { const [c2, h, a] = pk([[3, 4, 5], [5, 12, 13], [8, 6, 10], [6, 8, 10], [9, 12, 15], [4, 3, 5]]), c = 2 * c2;
return Qv("Une pyramide régulière à base carrée a un côté de base de " + M(c) + " cm et une hauteur de " + M(h) + " cm. Calcule son aire latérale (en cm²).", 2 * c * a, "Apothème : " + M("\\sqrt{" + h + "^2 + " + c2 + "^2} = " + a) + " cm ; aire latérale : " + M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + 2 * c * a) + " cm².",
{ ctx: "lath", fig: FIG.pyramid(c + " cm", "h = " + h, { apo: "a" }), guide: [GS("Apothème (Pythagore avec le demi-côté) ?", a, M(a) + " cm."), GS("Aire latérale ?", 2 * c * a, M(2 * c * a) + " cm².")],
traps: [TR(2 * c * h, "Les faces ont pour hauteur l'apothème, pas la hauteur de la pyramide.")] }); },
() => { const [c2, a, s] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [4, 3, 5]]), c = 2 * c2;
return Qv("Une pyramide régulière à base carrée a des arêtes latérales de " + M(s) + " cm et un côté de base de " + M(c) + " cm. Calcule son aire totale (en cm²).", c * c + 2 * c * a, "Apothème (dans une face) : " + M("\\sqrt{" + s + "^2 - " + c2 + "^2} = " + a) + " cm ; total : " + M(c * c + " + " + 2 * c * a + " = " + (c * c + 2 * c * a)) + " cm².",
{ ctx: "arete", fig: FIG.pyramid(c + " cm", "", { edge: s + " cm", apo: "a" }), guide: [GS("Dans une face, l'apothème coupe la base en deux : " + M(s + "^2 - " + c2 + "^2") + " = ?", a * a, M(a * a) + "."), GS("Apothème ?", a, M(a) + " cm."), GS("Aire totale ?", c * c + 2 * c * a, M(c * c + 2 * c * a) + " cm².")],
traps: [TR(c * c + 2 * c * s, "L'arête n'est pas l'apothème : calcule l'apothème avec Pythagore."), TR(2 * c * a, "N'oublie pas la base.")] }); },
],
3: [
() => { const c = 35.4, h = 21.6, a = Math.sqrt(h * h + (c / 2) ** 2), A = 2 * c * a;
return Qv("La pyramide du Louvre a une base carrée de côté " + cm(c, "m") + " et une hauteur de " + cm(h, "m") + ". Ses quatre faces sont en verre. Calcule la surface de verre (en m², arrondie à l'unité).", A, "Apothème : " + M("\\sqrt{" + N(h) + "^2 + " + N(c / 2) + "^2} \\approx " + N(rd(a, 0.01))) + " m ; surface : " + M("2 \\cdot " + N(c) + " \\cdot " + N(rd(a, 0.01)) + " \\approx " + N(rd(A, 1))) + " m².",
{ round: 1, ctx: "louvre", fig: FIG.pyramid(N(c) + " m", "h = " + N(h)), guide: [GS("Apothème (au centième) ?", a, M(N(rd(a, 0.01))) + " m.", 0.01), GS("Surface des quatre faces (à l'unité) ?", A, M(N(rd(A, 1))) + " m².", 1)],
traps: [TR(c * c + A, "Le sol n'est pas en verre."), TR(2 * c * h, "La hauteur des faces est l'apothème.")] }); },

() => { const [c2, h, a] = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [9, 12, 15], [8, 15, 17]]), c = 2 * c2, p = pk([35, 40, 45, 60]), A = 2 * c * a;
return Qv("Le toit d'une tour est une pyramide régulière à base carrée de " + M(c) + " m de côté et de " + M(h) + " m de haut. On couvre ses quatre pans d'ardoises à " + M(p) + " CHF le m². Combien coûtent les ardoises (en CHF) ?", A * p, "Apothème : " + M("\\sqrt{" + h + "^2 + " + c2 + "^2} = " + a) + " m ; pans : " + M("4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + A) + " m² ; prix : " + M(A + " \\cdot " + p + " = " + N(A * p)) + " CHF.",
{ ctx: "ardoises", fig: FIG.pyramid(c + " m", "h = " + h), guide: [GS("Apothème (Pythagore avec le demi-côté) ?", a, M(a) + " m."), GS("Aire des quatre pans (m²) ?", A, M(A) + " m²."), GS("Prix (CHF) ?", A * p, M(N(A * p)) + " CHF.")],
traps: [TR(2 * c * h * p, "Les pans ont pour hauteur l'apothème, pas la hauteur du toit."), TR((c * c + A) * p, "Le plancher n'est pas couvert d'ardoises.")] }); },
() => { const c = 2 * R.int(2, 8), a = R.int(c / 2 + 1, c + 8), A = c * c + 2 * c * a, cost = pk([12, 15, 18, 25]);
return Qv("Un artisan fabrique une boîte en forme de pyramide régulière (base carrée de " + M(c) + " cm, apothème " + M(a) + " cm), entièrement fermée. Le carton coûte " + M(cost) + " CHF le m². Quel est le prix du carton pour une boîte (en CHF, au centime) ?", A / 10000 * cost, "Aire : " + M(c * c + " + " + 2 * c * a + " = " + A) + " cm² " + M("= " + N(A / 10000)) + " m² ; prix : " + M(N(A / 10000) + " \\cdot " + cost + " \\approx " + N(rd(A / 10000 * cost, 0.01))) + " CHF.",
{ round: 0.01, ctx: "boite", fig: FIG.pyramid(c + " cm", "", { apo: a + " cm" }), guide: [GS("Aire totale en cm² ?", A, M(A) + " cm²."), GS("En m² (1 m² = 10'000 cm²) ?", A / 10000, M(N(A / 10000)) + " m²."), GS("Prix (au centime) ?", A / 10000 * cost, M(N(rd(A / 10000 * cost, 0.01))) + " CHF.", 0.01)],
traps: [TR(A / 100 * cost, "1 m² = 10'000 cm² (et non 100)."), TR(A * cost, "Convertis d'abord les cm² en m².")] }); },
],
};


const VCOMP = {
1: [
() => { const a = R.int(3, 9), h = 3 * R.int(1, 4), V = a ** 3 + a * a * h / 3;
return Qv("Un solide est formé d'un cube d'arête " + M(a) + " cm, surmonté d'une pyramide de même base et de hauteur " + M(h) + " cm. Calcule son volume (en cm³).", V, "Cube : " + M(a ** 3) + " ; pyramide : " + M("\\frac{1}{3} \\cdot " + a * a + " \\cdot " + h + " = " + a * a * h / 3) + " ; total " + M(V) + " cm³.",
{ ctx: "cubepyr", fig: GF.profile("pyr", a, a, h, { a: a + " cm", h1: a + " cm", h2: h + " cm" }), guide: [GS("Volume du cube ?", a ** 3, M(a ** 3) + " cm³."), GS("Volume de la pyramide ?", a * a * h / 3, M(a * a * h / 3) + " cm³."), GS("Total ?", V, M(V) + " cm³.")],
traps: [TR(a ** 3 + a * a * h, "La pyramide vaut le tiers du prisme de même base."), TR(a ** 3 * h, "On additionne les deux volumes.")] }); },
() => { const r = R.int(2, 6), h = R.int(3, 9), k3 = 3 * R.int(1, 3), K = r * r * h + r * r * k3 / 3;
return Qv("Un solide est formé d'un cylindre de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm, surmonté d'un cône de même base et de hauteur " + M(k3) + " cm. Calcule son volume" + PIX + ".", K * Math.PI, "Cylindre : " + M(piT(r * r * h)) + " ; cône : " + M(piT(r * r * k3 / 3)) + " ; total " + M(piT(K)) + " cm³.",
{ canon: K + "π", ctx: "cylcone", fig: GF.profile("cone", 2 * r, h, k3, { r: "r = " + r, h1: h + " cm", h2: k3 + " cm" }), guide: [GS("Cylindre : nombre devant " + M("\\pi") + " ?", r * r * h, M(piT(r * r * h)) + "."), GS("Cône : nombre devant " + M("\\pi") + " ?", r * r * k3 / 3, M(piT(r * r * k3 / 3)) + "."), GS("Total (avec " + M("\\pi") + ") ?", K * Math.PI, M(piT(K)) + " cm³.")],
traps: [TR((r * r * h + r * r * k3) * Math.PI, "Le cône vaut le tiers d'un cylindre.")] }); },
() => { const L = R.int(6, 15), l = R.int(4, 10), h = R.int(3, 8), t = 2 * R.int(1, 3), V = L * l * h + l * t / 2 * L;
return Qv("Une maison est formée d'un pavé de " + M(L) + " m × " + M(l) + " m × " + M(h) + " m, surmonté d'un toit en prisme dont la base est un triangle de base " + M(l) + " m et de hauteur " + M(t) + " m (sur toute la longueur " + M(L) + " m). Calcule le volume total (en m³).", V, "Pavé : " + M(L * l * h) + " ; toit : " + M("\\frac{" + l + " \\cdot " + t + "}{2} \\cdot " + L + " = " + l * t / 2 * L) + " ; total " + M(V) + " m³.",
{ ctx: "maison", fig: GF.house(l, h, t, { a: l + " m", b: h + " m", h: t + " m" }), guide: [GS("Volume du pavé ?", L * l * h, M(L * l * h) + " m³."), GS("Aire du triangle du toit ?", l * t / 2, M(l * t / 2) + " m²."), GS("Volume du toit ?", l * t / 2 * L, M(l * t / 2 * L) + " m³."), GS("Total ?", V, M(V) + " m³.")],
traps: [TR(L * l * h + l * t * L, "Le toit a une base triangulaire : son aire se divise par 2."), TR(L * l * h + l * t / 2 * L / 3, "Le toit est un prisme, pas une pyramide.")] }); },
],
2: [
() => { const r = 3 * R.int(1, 3), h = R.int(4, 12), K = r * r * h + 2 * r ** 3 / 3;
return Qv("Un silo est formé d'un cylindre de rayon " + M(r) + " m et de hauteur " + M(h) + " m, surmonté d'une demi-boule de même rayon. Calcule son volume" + PIX + ".", K * Math.PI, "Cylindre : " + M(piT(r * r * h)) + " ; demi-boule : " + M("\\frac{2}{3}\\pi \\cdot " + r + "^3 = " + piT(2 * r ** 3 / 3)) + " ; total " + M(piT(K)) + " m³.",
{ canon: K + "π", ctx: "silo", fig: GF.profile("dome", 2 * r, h, 0, { r: "r = " + r, h1: h + " m" }), guide: [GS("Cylindre : nombre devant " + M("\\pi") + " ?", r * r * h, M(piT(r * r * h)) + "."), GS("Demi-boule : nombre devant " + M("\\pi") + " ?", 2 * r ** 3 / 3, M(piT(2 * r ** 3 / 3)) + "."), GS("Total (avec " + M("\\pi") + ") ?", K * Math.PI, M(piT(K)) + " m³.")],
traps: [TR((r * r * h + 4 * r ** 3 / 3) * Math.PI, "C'est une demi-boule : la moitié de " + M("\\frac{4}{3}\\pi r^3") + ".")] }); },
() => { const r = 3, L = pk([8, 10, 12, 14]), K = 4 * r ** 3 / 3 + r * r * (L - 2 * r);
return Qv("Une gélule a la forme d'un cylindre terminé par deux demi-boules. Son diamètre est " + M(2 * r) + " mm et sa longueur totale " + M(L) + " mm. Calcule son volume" + PIX + ".", K * Math.PI, "Les deux demi-boules forment une boule : " + M(piT(4 * r ** 3 / 3)) + ". Partie cylindrique : longueur " + M(L - 2 * r) + " mm, " + M(piT(r * r * (L - 2 * r))) + ". Total " + M(piT(K)) + " mm³.",
{ canon: K + "π", ctx: "gelule", fig: FIG.capsule("d = " + 2 * r + " mm", L + " mm", 2 * r, L), guide: [GS("Longueur de la partie cylindrique (on retire deux rayons) ?", L - 2 * r, M(L + " - 2 \\cdot " + r + " = " + (L - 2 * r)) + " mm."), GS("Les deux demi-boules : nombre devant " + M("\\pi") + " ?", 4 * r ** 3 / 3, M(piT(4 * r ** 3 / 3)) + "."), GS("Cylindre : nombre devant " + M("\\pi") + " ?", r * r * (L - 2 * r), M(piT(r * r * (L - 2 * r))) + "."), GS("Total (avec " + M("\\pi") + ") ?", K * Math.PI, M(piT(K)) + " mm³.")],
traps: [TR((4 * r ** 3 / 3 + r * r * L) * Math.PI, "La partie cylindrique est plus courte : on retire les deux demi-boules (2 rayons)."), TR((r * r * L) * Math.PI, "Ajoute les deux demi-boules.")] }); },
() => { const a = pk([6, 8, 10, 12]), r = pk([1, 2, 3].filter((x) => 2 * x < a)), V = a ** 3 - Math.PI * r * r * a;
return Qv("On perce un trou cylindrique de rayon " + M(r) + " cm de part en part dans un cube d'arête " + M(a) + " cm (perpendiculairement à une face). Calcule le volume restant (en cm³, arrondi à l'unité).", V, M(a + "^3 - \\pi \\cdot " + r + "^2 \\cdot " + a + " \\approx " + a ** 3 + " - " + N(rd(Math.PI * r * r * a, 0.01)) + " \\approx " + N(rd(V, 1))) + " cm³.",
{ round: 1, ctx: "cubetrou", fig: FIG.cubeHole(a + " cm", "r = " + r, r / a), guide: [GS("Volume du cube ?", a ** 3, M(a ** 3) + " cm³."), GS("Volume du trou (au centième) ?", Math.PI * r * r * a, M("\\pi \\cdot " + r * r + " \\cdot " + a + " \\approx " + N(rd(Math.PI * r * r * a, 0.01))) + " cm³.", 0.01), GS("Volume restant (à l'unité) ?", V, M(N(rd(V, 1))) + " cm³.", 1)],
traps: [TR(a ** 3 - Math.PI * 4 * r * r * a, "Le rayon est " + M(r) + " : l'aire du disque est " + M("\\pi \\cdot " + r * r) + "."), TR(a ** 3, "Il faut retirer le volume du trou.")] }); },
],
3: [
() => { const r = 3 * R.int(1, 2), h = 3 * R.int(2, 4), K = r * r * h / 3 + 2 * r ** 3 / 3;
return Qv("Une glace : un cône de rayon " + M(r) + " cm et de hauteur " + M(h) + " cm, rempli et surmonté d'une demi-boule de glace de même rayon. Calcule le volume total de glace" + PIX + ".", K * Math.PI, "Cône : " + M(piT(r * r * h / 3)) + " ; demi-boule : " + M(piT(2 * r ** 3 / 3)) + " ; total " + M(piT(K)) + " cm³.",
{ canon: K + "π", ctx: "glace", fig: FIG.iceCone("r = " + r + " cm", "h = " + h + " cm", r, h), guide: [GS("Cône : nombre devant " + M("\\pi") + " ?", r * r * h / 3, M(piT(r * r * h / 3)) + "."), GS("Demi-boule : nombre devant " + M("\\pi") + " ?", 2 * r ** 3 / 3, M(piT(2 * r ** 3 / 3)) + "."), GS("Total (avec " + M("\\pi") + ") ?", K * Math.PI, M(piT(K)) + " cm³.")],
traps: [TR((r * r * h + 2 * r ** 3 / 3) * Math.PI, "Le cône vaut le tiers du cylindre."), TR((r * r * h / 3 + 4 * r ** 3 / 3) * Math.PI, "C'est une demi-boule.")] }); },
() => { const a = 3 * R.int(1, 4), V = 2 * a ** 3 / 3;
return Qv("On découpe dans un cube d'arête " + M(a) + " cm la plus grande pyramide possible (base = une face, sommet = centre de la face opposée). Quel volume de matière enlève-t-on (en cm³) ?", V, "Cube " + M(a ** 3) + ", pyramide " + M(a ** 3 / 3) + " : on enlève " + M(a ** 3 + " - " + a ** 3 / 3 + " = " + V) + " cm³, les deux tiers.",
{ ctx: "decoupe", fig: FIG.cube(a + " cm", true), guide: [GS("Volume du cube ?", a ** 3, M(a ** 3) + " cm³."), GS("Volume de la pyramide ?", a ** 3 / 3, M(a ** 3 / 3) + " cm³."), GS("Volume enlevé ?", V, M(V) + " cm³.")],
traps: [TR(a ** 3 / 3, "C'est le volume de la pyramide qui reste ; on demande ce qu'on enlève.")] }); },
() => { const [hb, s, b2] = pk([[4, 5, 3], [12, 13, 5], [8, 10, 6], [6, 10, 8]]), L = R.int(18, 25) , b = 2 * b2, V = b * hb / 2 * L;
return Qv("Une tente a la forme d'un prisme droit couché. Sa face avant est un triangle isocèle de base " + M(b) + " dm et de côtés " + M(s) + " dm ; la tente est longue de " + M(L) + " dm. Calcule son volume (en dm³).", V, "Hauteur du triangle : " + M("\\sqrt{" + s + "^2 - " + b2 + "^2} = " + hb) + " dm ; aire " + M("\\frac{" + b + " \\cdot " + hb + "}{2} = " + b * hb / 2) + " dm² ; volume " + M(V) + " dm³.",
{ ctx: "tente", fig: GF.isoH(b, s, { lb: b + " dm", ls: s + " dm", lh: "h" }), guide: [GS("Hauteur du triangle (Pythagore avec la demi-base) ?", hb, M(hb) + " dm."), GS("Aire du triangle ?", b * hb / 2, M(b * hb / 2) + " dm²."), GS("Volume ?", V, M(V) + " dm³.")],
traps: [TR(b * s / 2 * L, "Le côté oblique n'est pas la hauteur du triangle : calcule-la avec Pythagore."), TR(b * hb * L, "L'aire du triangle se divise par 2.")] }); },
],
};


const VMAN = {
1: [
() => { const a = R.int(3, 12), b = R.int(2, 8), h = R.int(2, 12); if (h === a || h === b || a === b) return null;
return Qv("Un pavé droit a un volume de " + M(a * b * h) + " cm³ et une base de " + M(a) + " cm sur " + M(b) + " cm. Quelle est sa hauteur (en cm) ?", h, M(a * b + " \\cdot h = " + a * b * h) + ", donc " + M("h = " + a * b * h + " : " + a * b + " = " + h) + " cm.",
{ ctx: "pave", fig: FIG.box(a + " cm", b + " cm", "h = ?"), guide: [GS("Aire de la base ?", a * b, M(a * b) + " cm²."), GS(M("h") + " = volume divisé par l'aire de la base : ?", h, M(h) + " cm.")], traps: [TR(a * b * h / a, "Divise par l'aire de la base entière, " + M(a + " \\cdot " + b) + ".")] }); },
() => { const r = R.int(2, 7), h = R.int(2, 12); if (h === r) return null;
return Qv("Un cylindre de rayon " + M(r) + " cm a un volume de " + M(piT(r * r * h)) + " cm³. Quelle est sa hauteur (en cm) ?", h, M("\\pi \\cdot " + r + "^2 \\cdot h = " + piT(r * r * h)) + ", donc " + M("h = " + r * r * h + " : " + r * r + " = " + h) + " cm.",
{ ctx: "cyl", fig: FIG.cylinder("r = " + r + " cm", "h = ?"), guide: [GS("Aire de la base : nombre devant " + M("\\pi") + " ?", r * r, M(piT(r * r)) + "."), GS(M("h") + " = ?", h, M(r * r * h + " : " + r * r + " = " + h) + " cm.")], traps: [TR(r * h, "L'aire de la base est " + M("\\pi r^2") + " : divise par " + M(r * r) + ".")] }); },
() => { const b = R.int(3, 10), hh = 2 * R.int(1, 5), L = R.int(4, 15), Ab = b * hh / 2; if (L === b) return null;
return Qv("Un prisme droit a pour base un triangle de base " + M(b) + " cm et de hauteur " + M(hh) + " cm. Son volume est " + M(Ab * L) + " cm³. Quelle est sa longueur (en cm) ?", L, "Aire de la base : " + M(Ab) + " cm² ; " + M("L = " + Ab * L + " : " + Ab + " = " + L) + " cm.",
{ ctx: "prisme", fig: FIG.prism(b + " cm", hh + " cm", "L = ?"), guide: [GS("Aire du triangle de base ?", Ab, M(Ab) + " cm²."), GS("Longueur ?", L, M(L) + " cm.")], traps: [TR(Ab * L / (b * hh), "L'aire du triangle se divise par 2 : " + M(Ab) + " cm².")] }); },
],
2: [
() => { const r = R.int(2, 6), h = 3 * R.int(1, 4); if (r === h) return null;
return Qv("Un cône de hauteur " + M(h) + " cm a un volume de " + M(piT(r * r * h / 3)) + " cm³. Quel est le rayon de sa base (en cm) ?", r, M("\\frac{1}{3}\\pi r^2 \\cdot " + h + " = " + piT(r * r * h / 3)) + ", donc " + M("r^2 = " + r * r) + " et " + M("r = " + r) + " cm.",
{ ctx: "cone", fig: FIG.cone("r = ?", "h = " + h + " cm"), guide: [GS(M("\\frac{1}{3} \\cdot r^2 \\cdot " + h + " = " + r * r * h / 3) + " : combien vaut " + M("r^2") + " ?", r * r, M(r * r * h / 3 + " \\cdot 3 : " + h + " = " + r * r) + "."), GS(M("r") + " = ?", r, M(r) + " cm.")], traps: [TR(r * r, "C'est " + M("r^2") + " : prends la racine."), TR(Math.sqrt(r * r / 3), "N'oublie pas de multiplier par 3 (le cône vaut le tiers du cylindre).")] }); },
() => { const c = R.int(3, 10), h = R.int(2, 15), V = c * c * h; if (V % 3 || h === c) return null;
return Qv("Une pyramide à base carrée de côté " + M(c) + " cm a un volume de " + M(V / 3) + " cm³. Quelle est sa hauteur (en cm) ?", h, M("\\frac{1}{3} \\cdot " + c * c + " \\cdot h = " + V / 3) + ", donc " + M("h = " + V / 3 + " \\cdot 3 : " + c * c + " = " + h) + " cm.",
{ ctx: "pyr", fig: FIG.pyramid(c + " cm", "h = ?"), guide: [GS("Aire de la base ?", c * c, M(c * c) + " cm²."), GS("Volume × 3 ?", V, M(V) + "."), GS("Hauteur ?", h, M(V + " : " + c * c + " = " + h) + " cm.")], traps: [TR(V / 3 / (c * c), "Une pyramide : " + M("h = \\frac{3V}{A_{\\text{base}}}") + ", n'oublie pas le facteur 3.")] }); },
() => { const r = pk([3, 6, 9]), k = 4 * r ** 3 / 3;
return Qv("Une boule a un volume de " + M(piT(k)) + " cm³. Quel est son rayon (en cm) ?", r, M("\\frac{4}{3}\\pi r^3 = " + piT(k)) + ", donc " + M("r^3 = " + k + " \\cdot \\frac{3}{4} = " + r ** 3) + " et " + M("r = " + r) + " cm.",
{ ctx: "boule", fig: FIG.sphere("r = ?"), guide: [GS("Combien vaut " + M("r^3") + " ? (" + M(k + " \\cdot 3 : 4") + ")", r ** 3, M(r ** 3) + "."), GS(M("r") + " = ? (racine cubique)", r, M(r + "^3 = " + r ** 3) + ", donc " + M("r = " + r) + " cm.")], traps: [TR(r ** 3, "C'est " + M("r^3") + " : cherche le nombre dont le cube vaut " + M(r ** 3) + "."), TR(Math.sqrt(r ** 3), "C'est un cube : racine cubique, pas carrée.")] }); },
],
3: [
() => { const a = pk([8, 10, 12, 15]), b = pk([4, 5, 6]), V = pk([96, 120, 150, 180, 240]), h = V / (a * b); if (h > 3 || h < 0.5) return null;
return Qv("Une piscine rectangulaire de " + M(a) + " m sur " + M(b) + " m doit contenir " + M(N(V)) + " m³ d'eau. Quelle doit être la profondeur de l'eau (en m, au centième) ?", h, M("h = " + V + " : (" + a + " \\cdot " + b + ") = " + V + " : " + a * b + " \\approx " + N(rd(h, 0.01))) + " m.",
{ round: 0.01, ctx: "piscine", fig: FIG.box(a + " m", b + " m", "h = ?"), guide: [GS("Aire du fond ?", a * b, M(a * b) + " m²."), GS("Profondeur (au centième) ?", h, M(N(rd(h, 0.01))) + " m.", 0.01)], traps: [TR(V / a, "Divise par l'aire du fond, " + M(a + " \\cdot " + b) + ".")] }); },
() => { const r = pk([3, 4, 5, 6, 3.5]), L = pk([0.5, 1, 1.5, 0.75, 2]), V = L * 1000, h = V / (Math.PI * r * r);
return Qv("Une boîte cylindrique de rayon " + cm(r) + " doit contenir " + M(N(L)) + " L. Quelle doit être sa hauteur (en cm, au dixième) ?", h, M(N(L) + "\\ \\text{L} = " + N(V)) + " cm³ ; " + M("h = \\frac{" + N(V) + "}{\\pi \\cdot " + N(r) + "^2} \\approx " + N(rd(h, 0.1))) + " cm.",
{ round: 0.1, ctx: "boite", fig: FIG.cylinder("r = " + N(r) + " cm", "h = ?"), guide: [GS("Volume en cm³ (1 L = 1000 cm³) ?", V, M(N(V)) + " cm³."), GS("Aire de la base (au centième) ?", Math.PI * r * r, M("\\pi \\cdot " + N(r) + "^2 \\approx " + N(rd(Math.PI * r * r, 0.01))) + " cm².", 0.01), GS("Hauteur (au dixième) ?", h, M(N(rd(h, 0.1))) + " cm.", 0.1)],
traps: [TR(L / (Math.PI * r * r), "Convertis d'abord les litres en cm³ (1 L = 1000 cm³)."), TR(V / (Math.PI * 2 * r), "L'aire de la base est " + M("\\pi r^2") + ".")] }); },
() => { const d = 2 * R.int(2, 6), r = d / 2, h = 3 * R.int(1, 5), k = r * r * h / 3; if (!Number.isInteger(k)) return null;
return Qv("Un entonnoir en forme de cône a un diamètre de " + M(d) + " cm et contient " + M(piT(k)) + " cm³. Quelle est sa profondeur (hauteur, en cm) ?", h, "Rayon " + M(r) + " : " + M("\\frac{1}{3}\\pi \\cdot " + r * r + " \\cdot h = " + piT(k)) + ", donc " + M("h = " + k + " \\cdot 3 : " + r * r + " = " + h) + " cm.",
{ ctx: "entonnoir", fig: FIG.cone("d = " + d + " cm", "h = ?"), guide: [GS("Le rayon ?", r, M(r) + " cm."), GS(M("r^2 \\cdot h") + " vaut " + M(k + " \\cdot 3") + ". Combien ?", 3 * k, M(3 * k) + "."), GS("Hauteur ?", h, M(3 * k + " : " + r * r + " = " + h) + " cm.")],
traps: [TR(3 * k / (d * d), "On a donné le diamètre : le rayon en est la moitié."), TR(k / (r * r), "N'oublie pas le facteur 3 du cône.")] }); },
],
};


const PROBS = {
pyth: [
() => P("Un écran de télévision 16:9 a une diagonale de 55 pouces (1 pouce = 2,54 cm). Sa largeur vaut " + M("16k") + " et sa hauteur " + M("9k") + ".",
[["a) Diagonale en cm (au dixième)", 139.7, 0.1], ["b) k (au centième), sachant que (16k)² + (9k)² = diagonale²", 139.7 / Math.sqrt(337), 0.01], ["c) Largeur de l'écran en cm (à l'unité)", 16 * 139.7 / Math.sqrt(337), 1]],
["a) 55 · 2,54.", "b) 337k² = diagonale², donc k = diagonale ÷ √337."], "a) " + M("139{,}7") + " cm ; b) " + M("k \\approx 7{,}61") + " ; c) " + M("\\approx 122") + " cm."),
() => P("Deux bateaux partent du même port : l'un vers le nord à 12 km/h, l'autre vers l'est à 16 km/h.",
[["a) Distance parcourue vers le nord en 2 h (km)", 24], ["b) Distance vers l'est en 2 h (km)", 32], ["c) Distance entre les deux bateaux après 2 h (km)", 40]],
["Nord et est forment un angle droit.", "c) √(24² + 32²)."], "c) " + M("\\sqrt{24^2 + 32^2} = 40") + " km."),
],

pythfig: [
() => { const cx = pk([["boite", "Une boîte en carton (un pavé) mesure # cm de long, # cm de large et # cm de haut.", [[20, 40], [15, 30], [30, 60]], ["une règle de", "un tube d'affiche de"]],
["coffre", "Le coffre d'une voiture a la forme d'un pavé : # cm de large, # cm de profondeur et # cm de haut.", [[90, 110], [70, 95], [40, 55]], ["une canne à pêche de", "un parasol de"]],
["placard", "Un placard (un pavé) mesure # cm de large, # cm de profondeur et # cm de haut.", [[70, 100], [45, 60], [190, 220]], ["une planche de", "une tringle à rideau de"]]]);
const [a, b, c] = cx[2].map(([lo, hi]) => R.int(lo, hi)), db = Math.sqrt(a * a + b * b), d = Math.sqrt(a * a + b * b + c * c), L = Math.round(d * (R.rand() < 0.5 ? R.int(85, 97) : R.int(103, 112)) / 100), ok = L < d ? 1 : 0, ob = pk(cx[3]);
let k = 0; const txt = cx[1].replace(/#/g, () => [a, b, c][k++]);
return Object.assign(P(txt + " On veut y ranger, en diagonale, " + ob + " " + M(L) + " cm.", [["a) Diagonale du fond (cm, au dixième)", db, 0.1], ["b) Grande diagonale du pavé (cm, au dixième)", d, 0.1], ["c) L'objet entre-t-il ? Tape 1 pour oui, 0 pour non.", ok]],
["a) Le fond est un rectangle : " + M("\\sqrt{" + a + "^2 + " + b + "^2}") + ".", "b) Avec la hauteur : " + M("\\sqrt{d^2 + " + c + "^2}") + ", soit " + M("\\sqrt{" + a + "^2 + " + b + "^2 + " + c + "^2}") + "."],
"a) " + M("\\sqrt{" + (a * a + b * b) + "} \\approx " + N(rd(db, 0.1))) + " cm ; b) " + M("\\sqrt{" + (a * a + b * b) + " + " + c * c + "} = \\sqrt{" + (a * a + b * b + c * c) + "} \\approx " + N(rd(d, 0.1))) + " cm ; c) " + (ok ? "oui : " + M(L + " < " + N(rd(d, 0.1))) : "non : " + M(L + " > " + N(rd(d, 0.1)))) + "."), { ctx: cx[0] }); },
() => { const cx = pk([["planche", "Dans un disque de bois de rayon # cm, un menuisier découpe la plus grande planche carrée possible : ses quatre coins touchent le bord du disque.", [8, 20], "cm"],
["parterre", "Dans un parterre circulaire de rayon # m, on aménage un carré de gazon dont les quatre coins touchent le bord.", [2, 7], "m"],
["vitrail", "Un vitrail rond de rayon # cm contient un carré de verre bleu dont les quatre coins touchent le cercle.", [15, 45], "cm"]]);
const r = R.int(cx[2][0], cx[2][1]), u = cx[3], A = 2 * r * r, rest = Math.PI * r * r - A;
return Object.assign(P(cx[1].replace("#", r), [["a) Diagonale du carré (" + u + ")", 2 * r], ["b) Aire du carré (" + u + "²)", A], ["c) Aire restante entre le cercle et le carré (" + u + "², au centième)", rest, 0.01]],
["La diagonale du carré est un diamètre du cercle.", "b) Côté c : " + M("c^2 + c^2 = " + 2 * r + "^2") + ", et l'aire du carré vaut " + M("c^2") + "."],
"a) " + M("2 \\cdot " + r + " = " + 2 * r) + " " + u + " ; b) " + M("2c^2 = " + 4 * r * r + "") + ", donc " + M("c^2 = " + A) + " " + u + "² ; c) " + M("\\pi \\cdot " + r + "^2 - " + A + " = " + r * r + "\\pi - " + A + " \\approx " + N(rd(rest, 0.01))) + " " + u + "²."), { ctx: cx[0] }); },
],
pythrec: [
() => { const cx = pk([["repere", "Dans un repère, un triangle a pour sommets"], ["carte", "Sur une carte quadrillée (1 carreau = 1 km), trois villages ont pour coordonnées"], ["voile", "Une voile d'ombrage triangulaire est fixée à trois crochets ; dans un repère (en m), ils ont pour coordonnées"]]);
let A, B, C; for (let t = 0; t < 50; t++) { const p = R.int(1, 4), q = R.int(1, 4), s = pk([1, 1, 2]), dev = R.rand() < 0.35 ? pk([[1, 0], [0, 1], [-1, 0]]) : [0, 0]; A = [R.int(0, 3), R.int(0, 3)]; B = [A[0] + p, A[1] + q]; C = [B[0] - q * s + dev[0], B[1] + p * s + dev[1]]; if (C[0] >= -2 && C[1] <= 12 && !(A[0] === C[0] && A[1] === C[1])) break; }
const d2 = (U, V) => (U[0] - V[0]) ** 2 + (U[1] - V[1]) ** 2, ab = d2(A, B), bc = d2(B, C), ac = d2(A, C), S = [ab, bc, ac].sort((x, y) => x - y), rect = S[0] + S[1] === S[2] ? 1 : 0, pt = (n, P0) => n + "(" + P0[0] + " ; " + P0[1] + ")";
return Object.assign(P(cx[1] + " " + pt("A", A) + ", " + pt("B", B) + " et " + pt("C", C) + ".", [["a) AB²", ab], ["b) BC²", bc], ["c) AC²", ac], ["d) Le triangle ABC est-il rectangle ? Tape 1 pour oui, 0 pour non.", rect]],
["Écarts de coordonnées au carré, additionnés : " + M("AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2") + ".", "Compare le plus grand des trois carrés avec la somme des deux autres."],
"a) " + M(ab) + " ; b) " + M(bc) + " ; c) " + M(ac) + " ; d) " + M(S[0] + " + " + S[1] + " = " + (S[0] + S[1]) + (rect ? " = " : " \\neq ") + S[2]) + " : " + (rect ? "oui, rectangle (réciproque de Pythagore)" : "non, pas rectangle") + "."), { ctx: cx[0] }); },
() => { const n = R.int(2, 7), a = n * n - 1, b = 2 * n, c = n * n + 1;
return Object.assign(P("Les côtés d'un triangle mesurent " + M("n^2 - 1") + ", " + M("2n") + " et " + M("n^2 + 1") + " (n entier, n ≥ 2). On prend " + M("n = " + n) + ".", [["a) Le plus grand côté", c], ["b) (n² − 1)² + (2n)² pour n = " + n, a * a + b * b], ["c) (n² + 1)² pour n = " + n, c * c]],
["Remplace n par " + n + ".", "Ces triangles sont toujours rectangles : vérifie en développant."], "a) " + M(c) + " ; b) " + M(a + "^2 + " + b + "^2 = " + a * a + " + " + b * b + " = " + (a * a + b * b)) + " ; c) " + M(c + "^2 = " + c * c) + " : égalité, le triangle est rectangle."), { ctx: "formule" }); },
() => { const [p, q, s] = pk(TRIP.filter((t) => t[2] <= 25)), ks = [5, 10, 20].filter((z) => s * z <= 250 && Math.min(p, q) * z >= 30), k = ks.length ? pk(ks) : 10, a = p * k, b = q * k, d = s * k + pk([0, 0, -2, -1, 1, 2, 3]), ok = a * a + b * b === d * d ? 1 : 0, obj = pk([["Un menuisier vérifie un cadre de fenêtre", "cm"], ["Une maçonne vérifie l'angle d'une dalle", "cm"], ["Un jardinier vérifie le coin d'une plate-bande", "cm"]]);
return Object.assign(P(obj[0] + " : deux côtés mesurent " + M(a) + " " + obj[1] + " et " + M(b) + " " + obj[1] + ", et la diagonale mesure " + M(d) + " " + obj[1] + ".", [["a) Somme des carrés des deux côtés", a * a + b * b], ["b) Carré de la diagonale", d * d], ["c) L'angle est-il droit ? Tape 1 pour oui, 0 pour non.", ok]],
["Calcule " + M(a + "^2 + " + b + "^2") + " et " + M(d + "^2") + ".", "Égalité : angle droit (réciproque de Pythagore) ; sinon, l'angle n'est pas droit."],
"a) " + M(a + "^2 + " + b + "^2 = " + (a * a + b * b)) + " ; b) " + M(d + "^2 = " + d * d) + " ; c) " + (ok ? "oui, égalité : l'angle est droit." : "non : " + M((a * a + b * b) + " \\neq " + d * d) + ", l'angle n'est pas droit.")), { ctx: "equerrage" }); },
],
vol: [
() => { const cx = pk(["piscine", "canal", "tente"]);
if (cx === "piscine") { const L = pk([20, 25, 30, 40, 50]), l = R.int(8, 16), h1 = pk([0.8, 1, 1.2, 1.4]), h2 = pk([1.8, 2, 2.2, 2.5, 3]), A = ((h1 + h2) * L) / 2, V = A * l;
return Object.assign(P("Une piscine de " + M(L) + " m de long et " + M(l) + " m de large a une profondeur de " + M(N(h1)) + " m d'un côté et " + M(N(h2)) + " m de l'autre (fond en pente régulière).", [["a) Aire de la face latérale (trapèze) en m²", A], ["b) Volume de la piscine (m³)", V], ["c) Nombre de litres", V * 1000]],
["La piscine est un prisme dont la base est un trapèze : (" + N(h1).replace("{,}", ",") + " + " + N(h2).replace("{,}", ",") + ") · " + L + " ÷ 2.", "1 m³ = 1000 L."], "a) " + M("\\frac{(" + N(h1) + " + " + N(h2) + ") \\cdot " + L + "}{2} = " + N(A)) + " m² ; b) " + M(N(A) + " \\cdot " + l + " = " + N(V)) + " m³ ; c) " + M(N(V * 1000)) + " L."), { ctx: cx }); }
if (cx === "canal") { const B = pk([1.2, 1.5, 2, 2.5]), b = pk([0.6, 0.8, 1]), h = pk([0.5, 0.6, 0.8, 1]), L = pk([50, 80, 120, 150, 200]), A = r12(((B + b) * h) / 2), V = r12(A * L);
return Object.assign(P("Un canal d'irrigation a un profil en trapèze : " + M(N(B)) + " m de large en haut, " + M(N(b)) + " m au fond et " + M(N(h)) + " m de profondeur. Il mesure " + M(L) + " m de long et il est plein.", [["a) Aire du profil (m²)", A], ["b) Volume d'eau (m³)", V], ["c) Volume d'eau en litres", r12(V * 1000)]],
["Aire d'un trapèze : (grande base + petite base) · hauteur ÷ 2.", "Le canal est un prisme : aire du profil · longueur ; 1 m³ = 1000 L."], "a) " + M("\\frac{(" + N(B) + " + " + N(b) + ") \\cdot " + N(h) + "}{2} = " + N(A)) + " m² ; b) " + M(N(A) + " \\cdot " + L + " = " + N(V)) + " m³ ; c) " + M(N(r12(V * 1000))) + " L."), { ctx: cx }); }
const b = pk([1.6, 1.8, 2, 2.4]), h = pk([1.1, 1.2, 1.4, 1.5]), L = pk([2, 2.2, 2.5, 3]), A = r12((b * h) / 2), V = r12(A * L);
return Object.assign(P("Une tente canadienne a la forme d'un prisme à base triangulaire : l'entrée est un triangle de " + M(N(b)) + " m de base et " + M(N(h)) + " m de haut, et la tente mesure " + M(N(L)) + " m de long.", [["a) Aire de l'entrée (m²)", A], ["b) Volume de la tente (m³)", V], ["c) Ce volume en litres", r12(V * 1000)]],
["Aire d'un triangle : base · hauteur ÷ 2.", "Prisme : aire de la base · longueur ; 1 m³ = 1000 L."], "a) " + M("\\frac{" + N(b) + " \\cdot " + N(h) + "}{2} = " + N(A)) + " m² ; b) " + M(N(A) + " \\cdot " + N(L) + " = " + N(V)) + " m³ ; c) " + M(N(r12(V * 1000))) + " L."), { ctx: cx }); },
() => { const [cx, nm, cl, rs] = pk([["canette", "Une canette", [33, 50], [3.2, 3.3]], ["conserve", "Une boîte de conserve", [40, 85], [4, 5]], ["pot", "Un pot de peinture", [75, 100], [5, 5.5]]]), V0 = pk(cl), r = pk(rs), V = V0 * 10, Ab = Math.PI * r * r, h = V / Ab, hm = Math.ceil(r12(h * 10)) / 10, Vm = Ab * (hm - 0.1);
return Object.assign(P(nm + " cylindrique doit contenir " + M(V0) + " cL. Son rayon intérieur est de " + M(N(r)) + " cm.", [["a) Volume en cm³", V], ["b) Aire de la base (cm², au centième)", Ab, 0.01], ["c) Hauteur minimale pour contenir les " + V0 + " cL (cm, au dixième supérieur)", hm, 0.01]],
["1 cL = 10 cm³.", "c) Volume ÷ aire de la base, puis arrondir AU-DESSUS : une hauteur plus petite ne contiendrait pas tout."],
"a) " + M(V) + " cm³ ; b) " + M("\\pi \\cdot " + N(r) + "^2 \\approx " + N(rd(Ab, 0.01))) + " cm² ; c) " + M(V + " : " + N(rd(Ab, 0.01)) + " \\approx " + N(rd(h, 0.001))) + ", donc " + M(N(hm)) + " cm (avec " + M(N(r12(hm - 0.1))) + " cm, on n'aurait que " + M("\\approx " + N(Math.round(Vm))) + " cm³)."), { ctx: cx }); },
],
volcone: [
() => P("Une boule de rayon 3 cm est posée dans un cylindre de même rayon et de hauteur 6 cm.", [["a) Volume du cylindre (cm³, au centième)", 54 * Math.PI, 0.01], ["b) Volume de la boule (cm³, au centième)", 36 * Math.PI, 0.01], ["c) Quelle fraction du cylindre la boule occupe-t-elle ? (fraction)", 2 / 3]],
["Cylindre 54π, boule 36π.", "c) 36π ÷ 54π."], "c) " + M("\\frac{36\\pi}{54\\pi} = \\frac{2}{3}") + " : le résultat d'Archimède."),
() => P("Un cône et un cylindre ont la même base (rayon 4 cm) et le même volume. Le cylindre mesure 5 cm de haut.", [["a) Volume du cylindre (cm³, au centième)", 80 * Math.PI, 0.01], ["b) Hauteur du cône (cm)", 15]],
["Le cône vaut le tiers d'un cylindre de même base et même hauteur.", "b) Il doit être 3 fois plus haut."], "b) " + M("3 \\cdot 5 = 15") + " cm."),
],
airepyr: [
() => { const [cx, txt, u, TT] = pk([["toit", "Le toit d'une tour est une pyramide régulière à base carrée de # m de côté et de # m de haut.", "m", [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]],
["tente", "Une tente a la forme d'une pyramide régulière à base carrée de # m de côté et de # m de haut.", "m", [[1.5, 2, 2.5], [1.2, 1.6, 2], [0.9, 1.2, 1.5]]],
["presse-papier", "Un presse-papier en verre est une pyramide régulière à base carrée de # cm de côté et de # cm de haut.", "cm", [[3, 4, 5], [4, 3, 5], [6, 8, 10], [1.5, 2, 2.5], [4.5, 6, 7.5]]]]);
const [s, h, a] = pk(TT), c = r12(2 * s), AL = 2 * c * a, V = (c * c * h) / 3, ex = Number.isInteger(r12(V * 100));
let i = 0; const q = txt.replace(/#/g, () => N([c, h][i++]));
return Object.assign(P(q, [["a) Apothème (hauteur d'une face, en " + u + ")", a], ["b) Aire latérale (" + u + "²)", r12(AL)], ["c) Volume (" + u + "³" + (ex ? "" : ", au centième") + ")", ex ? r12(V) : V, ex ? 0 : 0.01]],
["a) Triangle rectangle : hauteur, demi-côté de la base et apothème : " + M("\\sqrt{" + N(h) + "^2 + " + N(s) + "^2}") + ".", "b) 4 triangles de base " + N(c).replace("{,}", ",") + " et de hauteur l'apothème ; c) aire de la base · hauteur ÷ 3."],
"a) " + M("\\sqrt{" + N(r12(h * h)) + " + " + N(r12(s * s)) + "} = " + N(a)) + " ; b) " + M("4 \\cdot \\frac{" + N(c) + " \\cdot " + N(a) + "}{2} = " + N(r12(AL))) + " ; c) " + M("\\frac{" + N(r12(c * c)) + " \\cdot " + N(h) + "}{3} " + (ex ? "= " : "\\approx ") + N(rd(V, 0.01))) + "."), { ctx: cx, fig: FIG.pyramid(N(c) + " " + u, "h = " + N(h)) }); },
() => { const [cx, nm] = pk([["patron", "Patron d'une pyramide régulière en carton"], ["emballage", "Patron d'un emballage de chocolats en forme de pyramide régulière"], ["lampe", "Patron d'un abat-jour en papier en forme de pyramide régulière (fermée)"]]);
const [s, h, a] = pk([[8, 6, 10], [6, 8, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [3, 4, 5], [4, 3, 5]]), c = 2 * s, Ap = c * c + 2 * c * a, V = (c * c * h) / 3;
return Object.assign(P(nm + " : un carré de " + M(c) + " cm de côté et quatre triangles isocèles d'apothème (hauteur) " + M(a) + " cm.", [["a) Aire du patron (cm²)", Ap], ["b) Hauteur de la pyramide montée (cm)", h], ["c) Volume (cm³)", V]],
["a) Carré + 4 triangles.", "b) " + M("\\sqrt{" + a + "^2 - " + s + "^2}") + " (demi-côté de la base) ; c) aire de la base · hauteur ÷ 3."],
"a) " + M(c * c + " + 4 \\cdot \\frac{" + c + " \\cdot " + a + "}{2} = " + Ap) + " cm² ; b) " + M("\\sqrt{" + a * a + " - " + s * s + "} = " + h) + " cm ; c) " + M("\\frac{" + c * c + " \\cdot " + h + "}{3} = " + N(V)) + " cm³."), { ctx: cx, fig: FIG.pyramid(c + " cm", "", { apo: a + " cm" }) }); },
],
volcomp: [
() => { const [cx, nm, rr, HH, hh] = pk([["silo", "Un silo à grain est un cylindre de rayon # m et de hauteur # m, avec un fond en cône de même rayon et de hauteur # m.", [2, 2.5, 3], [6, 8, 10], [1, 1.5, 2]],
["reservoir", "Un réservoir d'eau est un cylindre de rayon # m et de hauteur # m, avec un fond en cône de même rayon et de hauteur # m.", [1, 1.2, 1.5], [2, 3, 4], [0.6, 0.9, 1.2]]]);
const r = pk(rr), H = pk(HH), h = pk(hh), Vc = Math.PI * r * r * H, Vk = (Math.PI * r * r * h) / 3, L = (Vc + Vk) * 1000;
let i = 0; const q = nm.replace(/#/g, () => N([r, H, h][i++]));
return Object.assign(P(q, [["a) Volume du cylindre (m³, au centième)", Vc, 0.01], ["b) Volume du cône (m³, au centième)", Vk, 0.01], ["c) Contenance totale en litres (à l'unité)", L, 1]],
["Cylindre : π · r² · h ; cône : ⅓ · π · r² · h.", "1 m³ = 1000 L."],
"a) " + M("\\pi \\cdot " + N(r) + "^2 \\cdot " + N(H) + " \\approx " + N(rd(Vc, 0.01))) + " m³ ; b) " + M("\\frac{1}{3} \\pi \\cdot " + N(r) + "^2 \\cdot " + N(h) + " \\approx " + N(rd(Vk, 0.01))) + " m³ ; c) " + M("\\approx " + N(rd(Vc + Vk, 0.001))) + " m³, soit " + M("\\approx " + N(Math.round(L))) + " L."), { ctx: cx, fig: GF.silo(2 * r, H, h, { r: "r = " + N(r) + " m", h1: N(H) + " m", h2: N(h) + " m" }) }); },
() => { const [cx, txt, rho, mat] = pk([["bougie", "Une bougie : un cube de # cm d'arête surmonté d'une pyramide de même base et de # cm de hauteur.", 0.9, "de cire"], ["presse-papier", "Un presse-papier en verre : un cube de # cm d'arête surmonté d'une pyramide de même base et de # cm de hauteur.", 2.5, "de verre"],
["savon", "Un savon décoratif : un cube de # cm d'arête surmonté d'une pyramide de même base et de # cm de hauteur.", 1.1, "de savon"]]);
const a = pk([4, 5, 6, 8]), h = pk([3, 6, 9].filter((z) => z <= 1.5 * a)), Vc = a ** 3, Vp = (a * a * h) / 3, m = r12((Vc + Vp) * rho);
let i = 0; const q = txt.replace(/#/g, () => [a, h][i++]);
return Object.assign(P(q, [["a) Volume du cube (cm³)", Vc], ["b) Volume de la pyramide (cm³)", Vp], ["c) Masse " + mat + " si 1 cm³ pèse " + N(rho).replace("{,}", ",") + " g (g)", m]],
["Pyramide : " + a * a + " · " + h + " ÷ 3.", "Masse = volume total · " + N(rho).replace("{,}", ",") + "."],
"a) " + M(a + "^3 = " + Vc) + " cm³ ; b) " + M("\\frac{" + a * a + " \\cdot " + h + "}{3} = " + Vp) + " cm³ ; c) " + M("(" + Vc + " + " + Vp + ") \\cdot " + N(rho) + " = " + N(m)) + " g."), { ctx: cx, fig: GF.profile("pyr", a, a, h, { a: a + " cm", h1: a + " cm", h2: h + " cm" }) }); },
],
volmanq: [
() => P("Un verre conique de 6 cm de rayon doit contenir 20 cL.", [["a) 20 cL en cm³", 200], ["b) Hauteur du verre (cm, au dixième)", 600 / (36 * Math.PI), 0.1]],
["1 cL = 10 cm³.", "h = 3V ÷ (π r²)."], "b) " + M("h = \\frac{600}{36\\pi} \\approx 5{,}3") + " cm."),
() => P("On fond une boule de métal de rayon 3 cm pour fabriquer un cylindre de rayon 2 cm.", [["a) Volume de la boule (cm³, au centième)", 36 * Math.PI, 0.01], ["b) Hauteur du cylindre (cm)", 9]],
["Même volume : π · 2² · h = 36π.", "h = 36 ÷ 4."], "b) " + M("h = 36 : 4 = 9") + " cm."),
],
};



PYTH[2].push(() => { const [p, q, r] = R.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), k = R.pick([1, 2]), a = p * k, b = q * k, c = r * k, w = R.pick(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return Qv("Un triangle est rectangle ; son hypoténuse mesure " + M(c) + " cm et une cathète " + M(a) + " cm. " + w + " écrit : « " + M("b = \\sqrt{" + c + "^2 + " + a + "^2}") + " ». Trouve l'erreur, puis calcule l'autre cathète " + M("b") + " (en cm).", b,
"Erreur : l'hypoténuse est le plus grand côté ; " + M("c^2 = a^2 + b^2") + " donne " + M("b^2 = c^2 - a^2 = " + c * c + " - " + a * a + " = " + b * b) + ", donc " + M("b = " + b) + " cm.",
{ ctx: "erreur", guide: [GS(M("b^2 = c^2 - a^2") + " : " + M(c * c + " - " + a * a) + " = ?", b * b, M(b * b) + "."), GS(M("b = \\sqrt{" + b * b + "}") + " = ?", b, M(b) + " cm.")],
traps: [TRAP(+Math.sqrt(c * c + a * a).toFixed(2), "C'est le calcul de " + w + " : une cathète est plus courte que l'hypoténuse, on soustrait les carrés.")] }); });

VCONE[2].push(() => { const r = R.int(2, 8), h = R.int(4, 15), v = (Math.PI * r * r * h) / 3, faux = Math.PI * r * r * h, base = Math.PI * r * r, w = pk(["Sam", "Lina", "Noé", "Inès", "Yanis", "Léa"]);
return Qv("Un cône a un rayon de " + cm(r) + " et une hauteur de " + cm(h) + ". " + w + " calcule son volume : « " + M("V = \\pi \\cdot " + r + "^2 \\cdot " + h + " \\approx " + N(Math.round(faux))) + " cm³ ». Trouve l'erreur, puis donne le bon volume (au cm³ près).", v,
"Erreur : " + w + " a calculé le volume du <b>cylindre</b> de même base et même hauteur. Un cône (comme une pyramide) en contient le tiers : " + M("V = \\frac{\\pi \\cdot " + r + "^2 \\cdot " + h + "}{3} \\approx " + N(Math.round(v))) + " cm³.",
{ round: 1, ctx: "erreur", guide: [GS("Aire de la base " + M("\\pi \\cdot " + r + "^2") + " ≈ ? (au dixième, en cm²)", base, M("\\approx " + N(Math.round(base * 10) / 10)) + " cm².", 0.1), GS("Volume : aire de la base · hauteur, divisé par 3 ≈ ? (au cm³ près)", v, M("\\approx " + N(Math.round(v))) + " cm³.", 1)],
traps: [TR(faux, "C'est le résultat de " + w + " : c'est le volume du cylindre ; celui du cône est 3 fois plus petit."), TR((2 * Math.PI * r * h) / 3, "La base est un disque : son aire est " + M("\\pi r^2") + ".")] }); });
const ALL = { pyth: PYTH, pythfig: PFIG, pythrec: PREC, vol: VOL, volcone: VCONE, airepyr: APYR, volcomp: VCOMP, volmanq: VMAN };
for (const [id, lv] of Object.entries(ALL)) {
GEN[id] = (d) => pickForm(lv[Math.min(Math.max(d, 1), 3)]);
if (typeof VAR !== "undefined") VAR[id] = {};
if (typeof PROB !== "undefined") delete PROB[id];
PROB_EXTRA[id] = PROBS[id];
}
Object.assign(HINTS_EXTRA, {
pyth: "Repère l'hypoténuse (en face de l'angle droit). Hypoténuse² = somme des carrés des cathètes ; pour une cathète, on soustrait.",
pythfig: "Cherche le triangle rectangle caché : diagonale d'un rectangle, hauteur d'un triangle isocèle (demi-base), diagonale d'un pavé (a² + b² + c²), hauteur d'une pyramide.",
pythrec: "Compare le carré du plus grand côté avec la somme des carrés des deux autres : égalité → rectangle ; sinon, pas rectangle.",
vol: "Prisme et cylindre : V = aire de la base × hauteur. 1 L = 1 dm³ = 1000 cm³, 1 cL = 10 cm³.",
volcone: "Pyramide et cône : V = ⅓ · aire de la base · hauteur. Boule : V = ⁴⁄₃ π r³ ; sphère : A = 4 π r².",
airepyr: "Aire latérale d'une pyramide régulière : 4 triangles de base c et de hauteur l'apothème (si l'apothème n'est pas donné : Pythagore avec le demi-côté).",
volcomp: "Découpe le solide en solides simples, calcule chaque volume (garde π), puis additionne ou soustrais.",
volmanq: "Écris la formule du volume, remplace ce que tu connais, puis isole la dimension cherchée.",
});
if (typeof COMPS !== "undefined") Object.assign(COMPS, {
pyth: ["Calculer un côté d'un triangle rectangle", "Valeur exacte, distance dans un repère", "Problèmes en plusieurs étapes"],
pythfig: ["Diagonale, hauteur d'un triangle isocèle", "Diagonales d'un pavé, d'un cube, triangle équilatéral", "Pyramides et cônes (hauteur, apothème, génératrice)"],
pythrec: ["Tester si un triangle est rectangle", "Décimaux, repère, côté manquant", "Équerre, racines, contrôle d'un cadre"],
vol: ["Volume d'un pavé, d'un prisme, d'un cylindre", "Prisme à base trapèze, contenances", "Aires totales, cylindre creux"],
volcone: ["Volume d'une pyramide, d'un cône, d'une boule", "Diamètre, demi-boule, pyramide dans un cube", "Génératrice, aire de la sphère, variations"],
airepyr: ["Aire latérale et totale d'une pyramide", "Apothème avec Pythagore", "Problèmes : Louvre, toit, coût"],
volcomp: ["Solides composés simples", "Silo, gélule, cube percé", "Glace, découpe, tente"],
volmanq: ["Retrouver une hauteur, une longueur", "Rayon d'un cône, d'une boule ; hauteur d'une pyramide", "Problèmes avec conversions"],
});
})();

